const map = L.map('map', {zoomControl:true}).setView([-23.523,-46.190],13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
let markers=[], selectedId=null, allPlaces=[];
const $=id=>document.getElementById(id);
function color(level){return level==='alto'?'#d94d48':level==='moderado'?'#e98c45':'#e7bd56'}
function clearMarkers(){markers.forEach(m=>map.removeLayer(m));markers=[]}
function renderBars(items){
 if(!items.length)return '<div class="empty">Nenhum registro neste período.</div>';
 const max=Math.max(...items.map(x=>x.quantidade),1);
 return items.map(x=>`<div class="bar-row"><div class="bar-label"><span>${x.nome}</span><b>${x.quantidade}</b></div><div class="bar-track"><div class="bar-fill" style="width:${Math.max(4,x.quantidade/max*100)}%"></div></div></div>`).join('');
}
function renderTags(items,kind){
 if(!items.length)return '<div class="empty">Nenhum registro disponível.</div>';
 return '<div class="tag-list">'+items.map(x=>`<span class="tag ${kind}">${x.nome} · ${x.quantidade}</span>`).join('')+'</div>';
}
function selectPlace(p){
 selectedId=p.local_id;
 $('place-title').textContent=p.nome;
 $('count').textContent=p.pacientes_relacionados;
 $('status').textContent=p.nivel==='alto'?'ALTA CONCENTRAÇÃO':p.nivel==='moderado'?'MODERADA':'BAIXA';
 $('status').className='status '+(p.nivel==='alto'?'high':p.nivel==='moderado'?'mid':'');
 $('symptoms').innerHTML=renderBars(p.sintomas);
 $('confirmed').innerHTML=renderTags(p.confirmadas,'confirmed');
 $('suspected').innerHTML=renderTags(p.suspeitas,'suspected');
 $('interpretation').textContent=p.pacientes_relacionados>=18?'Há maior concentração de pacientes relacionados neste local no período selecionado. Isso é um sinal para análise, não evidência de transmissão.':p.pacientes_relacionados>=9?'Foi identificada concentração moderada de registros relacionados. Recomenda-se acompanhar a evolução temporal.':'A quantidade observada é menor neste período. A ausência de concentração não descarta ocorrência de casos.';
}
function draw(data){
 allPlaces=data; clearMarkers();
 data.forEach(p=>{
  const c=color(p.nivel), radius= Math.min(34,12+p.pacientes_relacionados*.65);
  // Camada difusa para simular névoa, sobreposta a um círculo clicável.
  const haze=L.circle([p.latitude,p.longitude],{radius:radius*17,stroke:false,fillColor:c,fillOpacity:.09,interactive:false}).addTo(map);
  const haze2=L.circle([p.latitude,p.longitude],{radius:radius*9,stroke:false,fillColor:c,fillOpacity:.13,interactive:false}).addTo(map);
  const marker=L.circleMarker([p.latitude,p.longitude],{radius:radius, color:c,weight:1.5,fillColor:c,fillOpacity:.38}).addTo(map);
  marker.bindTooltip(`${p.nome}<br>${p.pacientes_relacionados} pacientes relacionados`);
  marker.on('click',()=>selectPlace(p));
  markers.push(haze,haze2,marker);
 });
 $('places-count').textContent=data.length;
 if(selectedId){const current=data.find(p=>p.local_id===selectedId);if(current)selectPlace(current);else resetPanel();}
}
function resetPanel(){
 selectedId=null;$('place-title').textContent='Selecione um foco';$('count').textContent='—';$('status').textContent='AGUARDANDO';$('status').className='status';
 $('symptoms').innerHTML='Selecione uma névoa no mapa.';$('confirmed').innerHTML='Nenhum foco selecionado.';$('suspected').innerHTML='Nenhum foco selecionado.';
 $('interpretation').textContent='Clique em um dos círculos do mapa para consultar os dados agregados daquele local.';
}
async function load(){
 try{
  const days=$('period').value;
  const [places,resumo]=await Promise.all([fetch(`/api/locais?dias=${days}`).then(r=>r.json()),fetch(`/api/resumo?dias=${days}`).then(r=>r.json())]);
  draw(places);
 }catch(e){$('place-title').textContent='Falha ao carregar dados';$('interpretation').textContent='Verifique se o servidor Python está em execução.';console.error(e);}
}
$('period').addEventListener('change',load);
load();
