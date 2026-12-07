const candidates=[["Lothal",22.52,72.25,["indus"]],["Bharuch",21.70,72.99,["ancient","medieval","early-modern"]],["Muziris (candidate area)",10.15,76.21,["ancient"]],["Arikamedu",11.90,79.82,["ancient"]],["Poompuhar",11.14,79.85,["ancient"]],["Nagapattinam",10.76,79.84,["medieval","early-modern"]],["Tamralipta (candidate area)",22.30,87.92,["ancient","medieval"]],["Calicut",11.25,75.77,["medieval","early-modern"]],["Surat",21.17,72.83,["early-modern"]],["Masulipatnam",16.19,81.14,["early-modern"]]];const map=L.map("map").setView([19,78],5);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);const layer=L.layerGroup().addTo(map);const list=document.getElementById("ports"),detail=document.getElementById("detail"),period=document.getElementById("period");function show(p){detail.textContent=p[0]+" — candidate; coordinates and period tags require source review. No claim-level citation has been verified.";map.setView([p[1],p[2]],8)}function render(){layer.clearLayers();list.replaceChildren();detail.textContent="Select a port to explore its research status.";for(const p of candidates){if(period.value!=="all"&&!p[3].includes(period.value))continue;L.circleMarker([p[1],p[2]],{radius:7,color:"#95621d",fillOpacity:.8}).addTo(layer).bindTooltip(p[0]).on("click",()=>show(p));const b=document.createElement("button");b.textContent=p[0];b.onclick=()=>show(p);list.append(b)}}period.addEventListener("change",render);render();
const historical=L.layerGroup().addTo(map);
const controls=L.control.layers({},{"Text-attested locations and schematic links":historical}).addTo(map);
let historicalData=null;
function renderHistorical(){
 historical.clearLayers();
 if(!historicalData || !["all","ancient"].includes(period.value))return;
 const [places,routes,sources]=historicalData;
 const byId=new Map(sources.map(s=>[s.id,s]));
 function evidencePanel(p){
 detail.replaceChildren();
 const heading=document.createElement("strong");heading.textContent=p.name||p.origin_id+" — "+p.destination_id;detail.append(heading);
 const note=document.createElement("p");note.textContent=(p.location_uncertainty||"Schematic commercial connection; not an exact voyage track.")+" Textual attestation does not verify coordinates.";detail.append(note);
 for(const e of p.evidence){const s=byId.get(e.source_id);const line=document.createElement("p");line.textContent=(s?.title||e.source_id)+" "+e.locator; if(s?.url&&/^https:\/\//.test(s.url)){const a=document.createElement("a");a.href=s.url;a.textContent=" Read source";a.target="_blank";a.rel="noopener noreferrer";line.append(a)}detail.append(line)}
 }
 L.geoJSON(routes,{style:{color:"#166b72",weight:3,dashArray:"7 6"},onEachFeature:(f,l)=>l.on("click",()=>evidencePanel(f.properties))}).addTo(historical);
 L.geoJSON(places,{pointToLayer:(f,ll)=>L.circleMarker(ll,{radius:9,color:"#166b72",fillOpacity:.9}),onEachFeature:(f,l)=>{l.bindTooltip(f.properties.name);l.on("click",()=>evidencePanel(f.properties))}}).addTo(historical);
}
Promise.all(["data/ports.geojson","data/trade-routes.geojson","research/sources.json"].map(async path=>{const response=await fetch(path);if(!response.ok)throw Error(path);return response.json()})).then(data=>{historicalData=data;renderHistorical()}).catch(()=>{const p=document.createElement("p");p.textContent="Historical evidence layer unavailable; candidate map only.";detail.parentNode.append(p)});
period.addEventListener("change",renderHistorical);
