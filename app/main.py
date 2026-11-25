from pathlib import Path
from datetime import date, datetime
import csv
from collections import defaultdict, Counter
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

BASE = Path(__file__).resolve().parent.parent
DATA = BASE / "data"
app = FastAPI(title="MVP Vigilância Epidemiológica", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

def read_csv(name):
    with open(DATA / name, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))

@app.get("/api/health")
def health():
    return {"status": "ok", "message": "API operacional"}

@app.get("/api/locais")
def locais(dias: int = Query(7, ge=1, le=90)):
    cutoff = (date.today() - __import__("datetime").timedelta(days=dias)).isoformat()
    places = read_csv("locais.csv")
    events = [e for e in read_csv("frequencia_locais.csv") if e["data_visita"] >= cutoff]
    symptoms = read_csv("sintomas.csv")
    diagnoses = read_csv("diagnosticos.csv")
    by_patient_sym = defaultdict(list)
    for row in symptoms: by_patient_sym[row["paciente_id"]].append(row["sintoma"])
    by_patient_diag = defaultdict(list)
    for row in diagnoses: by_patient_diag[row["paciente_id"]].append(row)
    patients_by_place = defaultdict(set)
    for e in events: patients_by_place[e["local_id"]].add(e["paciente_id"])
    output=[]
    for p in places:
        ids=patients_by_place[p["local_id"]]
        sym=Counter(s for pid in ids for s in by_patient_sym[pid])
        confirmed=Counter(d["doenca"] for pid in ids for d in by_patient_diag[pid] if d["status"]=="Confirmado")
        suspected=Counter(d["doenca"] for pid in ids for d in by_patient_diag[pid] if d["status"]=="Suspeito")
        output.append({
            "local_id":p["local_id"],"nome":p["nome"],"tipo":p["tipo"],
            "latitude":float(p["latitude"]),"longitude":float(p["longitude"]),
            "pacientes_relacionados":len(ids),
            "sintomas":[{"nome":k,"quantidade":v} for k,v in sym.most_common(6)],
            "confirmadas":[{"nome":k,"quantidade":v} for k,v in confirmed.most_common()],
            "suspeitas":[{"nome":k,"quantidade":v} for k,v in suspected.most_common()],
            "nivel":"alto" if len(ids)>=18 else "moderado" if len(ids)>=9 else "baixo"
        })
    return sorted(output,key=lambda x:x["pacientes_relacionados"],reverse=True)

@app.get("/api/resumo")
def resumo(dias: int = Query(7, ge=1, le=90)):
    places=locais(dias)
    return {
      "locais_monitorados":len(places),
      "pacientes_relacionados":sum(p["pacientes_relacionados"] for p in places),
      "focos_atencao":sum(1 for p in places if p["nivel"]=="alto"),
      "periodo_dias":dias
    }

app.mount("/", StaticFiles(directory=BASE/"frontend", html=True), name="frontend")
