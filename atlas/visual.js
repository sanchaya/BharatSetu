(async function(){
const el=id=>document.getElementById(id);
const status=el('visualStatus');
const files={ports:'ports',routes:'trade-routes',polities:'polities',learning:'learning-centres'};
const empty=()=>({type:'FeatureCollection',features:[]});
const colors=['match',['get','confidence'],'attested','#167b62','inferred','#b7791f','disputed','#b33d45','#64748b'];
try{
 if(!window.maplibregl || typeof maplibregl.Map !== 'function') throw Error('MapLibre unavailable');
 const load=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path+' unavailable');return r.json()};
 const [land,...datasets]=await Promise.all([load('data/geography/land.geojson'),...Object.values(files).map(f=>load('data/'+f+'.geojson'))]);
 const data=Object.fromEntries(Object.keys(files).map((k,i)=>[k,datasets[i]]));
 const map=new maplibregl.Map({container:'map',center:[65,22],zoom:2,style:{version:8,sources:{land:{type:'geojson',data:land}},layers:[{id:'ocean',type:'background',paint:{'background-color':'#dbeaf1'}},{id:'land',type:'fill',source:'land',paint:{'fill-color':'#e8e1cc','fill-outline-color':'#a9a28f'}}]}});
 map.addControl(new maplibregl.NavigationControl());
 map.on('error',()=>{status.textContent='Map rendering encountered an error. Use the stable atlas if needed.'});
 await new Promise(resolve=>map.once('load',resolve));
 function detail(f){const p=f.properties;el('visualDetail').replaceChildren();for(const line of [p.name||p.id,'Evidence status: '+p.confidence,p.location_uncertainty||p.geometry_kind||'',...(p.evidence||[]).map(e=>e.source_id+' — '+e.locator)]){const node=document.createElement('p');node.textContent=line;el('visualDetail').append(node)}}
 for(const k of Object.keys(files)){
  map.addSource(k,{type:'geojson',data:empty()});
  map.addLayer(k==='routes'?{id:k,type:'line',source:k,paint:{'line-color':colors,'line-width':3,'line-dasharray':[2,2]}}:{id:k,type:'circle',source:k,paint:{'circle-color':colors,'circle-radius':k==='polities'?9:k==='learning'?7:5,'circle-stroke-width':2,'circle-stroke-color':'#ffffff'}});
  map.on('click',k,e=>{const id=e.features[0].properties.id;const f=data[k].features.find(x=>x.properties.id===id);if(f)detail(f)});
 }
 function render(){
  const year=Number(el('visualYear').value);el('visualYearLabel').textContent=year<=0?(1-year)+' BCE':year+' CE';
  const enabled=new Set([...el('visualLayers').querySelectorAll('input:checked')].map(x=>x.value));
  let count=0;el('records').replaceChildren();el('visualDetail').textContent='Select a record.';
  for(const k of Object.keys(files)){
   const features=enabled.has(k)?data[k].features.filter(f=>Number.isFinite(f.properties.start)&&Number.isFinite(f.properties.end)&&(el('visualAll').checked||(f.properties.start<=year&&f.properties.end>=year))):[];
   map.getSource(k).setData({type:'FeatureCollection',features});count+=features.length;
   for(const f of features){const b=document.createElement('button');b.textContent=f.properties.name||f.properties.id;b.addEventListener('click',()=>{detail(f);if(f.geometry.type==='Point')map.easeTo({center:f.geometry.coordinates,zoom:Math.max(4,map.getZoom())})});el('records').append(b)}
  }
  status.textContent=count+' visible dated records';
 }
 for(const id of ['visualYear','visualAll','visualLayers'])el(id).addEventListener('input',render);
 el('appearance').addEventListener('change',()=>{const dark=el('appearance').value==='dark';document.documentElement.style.colorScheme=dark?'dark':'light';map.setPaintProperty('ocean','background-color',dark?'#172b3b':'#dbeaf1');map.setPaintProperty('land','fill-color',dark?'#41483f':'#e8e1cc')});
 document.documentElement.style.colorScheme='light';render();
}catch(e){status.textContent='Visual preview unavailable: '+e.message+'. Return to the stable atlas.'}
})();
