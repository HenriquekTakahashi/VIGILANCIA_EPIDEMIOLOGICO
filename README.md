# MVP — Sistema de Vigilância Epidemiológica

Protótipo demonstrativo com mapa de concentração por locais frequentados, painel lateral e dados sintéticos em CSV.

## Linguagens e tecnologias
- **Python**: API e agregação dos dados.
- **HTML**: estrutura da interface.
- **CSS**: layout e aparência.
- **JavaScript**: mapa interativo e atualização do painel.
- **SQL não é necessário nesta versão**: os dados demonstrativos são lidos diretamente dos CSVs.
- **FastAPI**: servidor HTTP.
- **Leaflet + OpenStreetMap**: mapa.

## Requisitos
- Python 3.10 ou superior
- VS Code
- Extensão Python do VS Code (recomendado)
- Internet para carregar os mapas do OpenStreetMap e a biblioteca Leaflet via CDN.

## Como executar no VS Code

1. Extraia o ZIP.
2. Abra a pasta `mvp_vigilancia_epidemiologica` no VS Code.
3. Abra o terminal integrado (**Terminal > Novo Terminal**).
4. Crie um ambiente virtual:

   **Windows (PowerShell):**
   ```powershell
   py -m venv .venv
   .venv\Scripts\Activate.ps1
   ```

   **macOS / Linux:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

5. Instale as dependências:
   ```bash
   pip install -r requirements.txt
   ```

6. Inicie o servidor:
   ```bash
   uvicorn app.main:app --reload
   ```

7. Abra no navegador:
   **http://127.0.0.1:8000**

   Documentação interativa da API:
   **http://127.0.0.1:8000/docs**

Para parar o servidor, pressione `Ctrl + C` no terminal.

## Arquivos CSV
- `data/locais.csv`: locais fictícios e coordenadas aproximadas.
- `data/pacientes.csv`: identificadores fictícios, idade e sexo.
- `data/frequencia_locais.csv`: locais e datas de visita fictícios.
- `data/sintomas.csv`: sintomas associados aos pacientes fictícios.
- `data/diagnosticos.csv`: diagnósticos fictícios, separados em confirmado e suspeito.

## Limitações importantes
- Todos os dados são sintéticos; não representam pessoas ou ocorrências reais.
- A associação entre paciente e local frequentado é apenas um dado de demonstração. Não comprova exposição, contágio ou causalidade.
- A contagem exibida é de pacientes únicos associados ao local no período, não uma estimativa clínica de infectados.
- As hipóteses não são diagnósticos médicos. A validação epidemiológica deve ser feita por profissionais.
- O protótipo não implementa autenticação, integração com hospitais, LGPD em produção, nem banco de dados persistente.
- A janela temporal usa a data atual do servidor e os eventos CSV foram gerados para novembro de 2026.
