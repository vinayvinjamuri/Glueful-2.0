const BRANDFETCH_CLIENT_ID="1id_c53sjhZ8vJteGbe";
const brandCatalogue=[
{name:"AJP",mark:"A",domain:"ajpmotos.com",country:"Portugal",models:["PR7","SPR 310","SPR 240"]},
{name:"Aprilia",mark:"A",domain:"aprilia.com",country:"Italy",models:["RS 457","RS 660","Tuono 660","Tuareg 660"]},
{name:"Bajaj",mark:"B",domain:"bajajauto.com",country:"India",models:["Pulsar N125","Pulsar N160","Pulsar N250","Pulsar NS125","Pulsar NS160","Pulsar NS200","Pulsar NS400Z","Pulsar RS200","Pulsar 125","Pulsar 150","Pulsar 180","Pulsar 220F","Dominar 250","Dominar 400","Avenger 220 Cruise","Avenger 220 Street","Platina 100","Platina 110 Drum","CT 110X","Freedom 125 NG04"]},
{name:"Benelli",mark:"B",domain:"benelli.com",country:"Italy",models:["TRK 502","Leoncino 500","302S"]},
{name:"Bimota",mark:"B",domain:"bimota.it",country:"Italy",models:["KB4","Tesi H2"]},
{name:"BMW Motorrad",mark:"BMW",domain:"bmw-motorrad.com",country:"Germany",models:["G 310 R","G 310 GS","F 900 GS","R 1300 GS"]},
{name:"BSA",mark:"BSA",domain:"bsacompany.com",country:"United Kingdom",models:["Gold Star 650"]},
{name:"CFMOTO",mark:"CF",domain:"cfmoto.com",country:"China",models:["450SR","650MT","800MT","450MT"]},
{name:"Can-Am",mark:"CA",domain:"can-am.brp.com",country:"Canada",models:["Origin","Pulse","Spyder"]},
{name:"Ducati",mark:"D",domain:"ducati.com",country:"Italy",models:["Panigale V2","Monster","Multistrada V4","Scrambler"]},
{name:"Energica",mark:"E",domain:"energicamotor.com",country:"Italy",models:["Experia","Ego","EsseEsse9"]},
{name:"GasGas",mark:"G",domain:"gasgas.com",country:"Spain",models:["ES 700","EC 300","MC 450F"]},
{name:"Harley-Davidson",mark:"HD",domain:"harley-davidson.com",country:"United States",models:["X440","Nightster","Sportster S","Fat Boy"]},
{name:"Hero",mark:"H",domain:"heromotocorp.com",country:"India",models:["Splendor Plus","HF Deluxe","Xtreme 160R","Karizma XMR"]},
{name:"Honda",mark:"H",domain:"honda2wheelersindia.com",country:"Japan",models:["Shine 125","SP 125","Unicorn","CBR650R"]},
{name:"Husqvarna",mark:"H",domain:"husqvarna-motorcycles.com",country:"Sweden",models:["Svartpilen 401","Vitpilen 250","Norden 901"]},
{name:"Indian Motorcycle",mark:"IM",domain:"indianmotorcycle.com",country:"United States",models:["Scout","Chief","FTR","Chieftain"]},
{name:"Jawa",mark:"J",domain:"jawamotorcycles.com",country:"Czech Republic / India",models:["42","Perak","350"]},
{name:"Kawasaki",mark:"K",domain:"kawasaki.com",country:"Japan",models:["Ninja 300","Ninja 500","Z650","Versys 650"]},
{name:"Keeway",mark:"K",domain:"keeway.com",country:"Hungary",models:["K-Light 202","V302C","Vieste 300"]},
{name:"KTM",mark:"K",domain:"ktm.com",country:"Austria",models:["Duke 200","Duke 390","RC 390","Adventure 390"]},
{name:"Kymco",mark:"K",domain:"kymco.com",country:"Taiwan",models:["AK 550","Downtown 350","Like 150"]},
{name:"Lambretta",mark:"L",domain:"lambretta.com",country:"Italy",models:["X300","G350","V200"]},
{name:"Lifan",mark:"L",domain:"lifan.com",country:"China",models:["KPR 200","KPT 400","KP 150"]},
{name:"LiveWire",mark:"LW",domain:"livewire.com",country:"United States",models:["S2 Del Mar","S2 Mulholland","One"]},
{name:"Moto Guzzi",mark:"MG",domain:"motoguzzi.com",country:"Italy",models:["V7","V85 TT","Stelvio"]},
{name:"Moto Morini",mark:"MM",domain:"motomorini.eu",country:"Italy",models:["X-Cape 650","Seiemmezzo","Calibro"]},
{name:"MV Agusta",mark:"MV",domain:"mvagusta.com",country:"Italy",models:["Brutale","F3","Turismo Veloce"]},
{name:"Norton",mark:"N",domain:"nortonmotorcycles.com",country:"United Kingdom",models:["Commando 961","V4SV"]},
{name:"Piaggio",mark:"P",domain:"piaggio.com",country:"Italy",models:["Beverly","Liberty","MP3"]},
{name:"QJMotor",mark:"QJ",domain:"qjmotor.com",country:"China",models:["SRK 400","SRT 550","SRV 300"]},
{name:"Royal Enfield",mark:"RE",domain:"royalenfield.com",country:"India / United Kingdom",models:["Classic 350","Hunter 350","Meteor 350","Himalayan 450"]},
{name:"Suzuki",mark:"S",domain:"suzukimotorcycle.co.in",country:"Japan",models:["Gixxer 150","Gixxer SF 250","V-Strom SX","Hayabusa"]},
{name:"SYM",mark:"SYM",domain:"sym-global.com",country:"Taiwan",models:["Jet X","Maxsym TL","Cruisym"]},
{name:"Sherco",mark:"SH",domain:"sherco.com",country:"France",models:["SE 300","SEF 450","125 SE"]},
{name:"Stark Future",mark:"SF",domain:"starkfuture.com",country:"Spain",models:["VARG"]},
{name:"Super Soco",mark:"SS",domain:"vmotosoco.com",country:"China",models:["TC Max","TS Street Hunter","CPx"]},
{name:"SWM",mark:"SWM",domain:"swm-motorcycles.it",country:"Italy",models:["Superdual","Six Days","Outlaw"]},
{name:"TGB",mark:"TGB",domain:"tgb.com.tw",country:"Taiwan",models:["Blade","X-Motion"]},
{name:"Triumph",mark:"T",domain:"triumphmotorcycles.com",country:"United Kingdom",models:["Speed 400","Scrambler 400 X","Trident 660","Bonneville T100"]},
{name:"TVS",mark:"TVS",domain:"tvsmotor.com",country:"India",models:["Apache RTR 160","Apache RTR 200 4V","Ronin","Raider 125"]},
{name:"Ural",mark:"U",domain:"ural.com",country:"United States",models:["Gear Up","cT"]},
{name:"Vespa",mark:"V",domain:"vespa.com",country:"Italy",models:["Primavera","Sprint","GTS"]},
{name:"Yadea",mark:"Y",domain:"yadea.com",country:"China",models:["G5","C1S","Keeness"]},
{name:"Yamaha",mark:"Y",domain:"yamaha-motor.com",country:"Japan",models:["MT-15","R15 V4","FZ-S FI","Tenere 700"]},
{name:"Zero Motorcycles",mark:"Z",domain:"zeromotorcycles.com",country:"United States",models:["SR/F","DSR/X","FXE"]},
{name:"Zontes",mark:"Z",domain:"zontes.com",country:"China",models:["350T","350GK","703F"]}
];
const vehicles=["Bajaj Pulsar NS200","TVS Apache RTR 160","Hero Splendor Plus","Royal Enfield Classic 350"];
const repairs=[["Air filter replacement","▤"],["Engine oil replacement","◒"],["Chain cleaning & lubrication","⛓"],["Battery inspection","▣"]];
const parts=[["housing","Airbox housing","Main enclosure","The enclosure that holds the filter element."],["filter","Air filter","Filter element","The replaceable filter element inside the airbox."],["lid","Airbox cover","Protective cover","The removable cover that closes the airbox."],["gasket","Cover seal","Sealing interface","Inspect the seal for damage before refitting."],["screw-1","Cover screw 01","Individual fastener","Fastener 1. Dimensions and torque require verified model-specific data."],["screw-2","Cover screw 02","Individual fastener","Fastener 2. Keep it organised during removal."],["screw-3","Cover screw 03","Individual fastener","Fastener 3. Dimensions and torque require verified model-specific data."],["screw-4","Cover screw 04","Individual fastener","Fastener 4. Keep it organised during removal."]];
const steps=[["PREPARATION","Prepare your motorcycle","Switch off the engine, allow it to cool and secure the motorcycle on stable ground.","housing","Airbox housing"],["IDENTIFY","Locate the airbox","Find the air filter housing and identify the removable cover.","lid","Airbox cover"],["FASTENERS","Identify the cover screws","Inspect each fastener and confirm the correct tool and removal sequence from verified service information.","screw-1","Cover screw 01"],["OPEN","Remove the cover","After all retaining fasteners are removed, carefully release the cover without damaging the seal.","lid","Airbox cover"],["REPLACE","Replace the filter","Lift out the old filter. Inspect the housing and seat the correct replacement filter.","filter","Air filter"],["REASSEMBLE","Reassemble and inspect","Check the seal, refit the cover and tighten fasteners using verified model-specific specifications.","gasket","Cover seal"]];
const $=id=>document.getElementById(id),state={vehicle:vehicles[0],brand:"Bajaj",brandDomain:"bajajauto.com",brandModels:[],selected:"filter",step:0,exploded:true,done:new Set()};let api=null;
function go(id){const target=id==="home"&&window.matchMedia("(max-width: 760px)").matches?"mobile-home":id;document.querySelectorAll(".screen").forEach(x=>x.classList.toggle("active",x.id===target));document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("active",x.dataset.go===id));if(id==="workshop")initWorkshop();if(id==="repair-options")renderRepairOptions();if(id==="guide")renderGuide();window.scrollTo({top:0,behavior:"smooth"});}
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1900);}
function home(){ $("bike-name").textContent=state.vehicle;if($("mobile-bike-name"))$("mobile-bike-name").textContent=state.vehicle;if($("mobile-repairs")){$("mobile-repairs").innerHTML=repairs.map((r,i)=>'<button class="m-repair-card" '+(i?'disabled':'data-mobile-repair="air"')+'><span class="m-repair-symbol">'+r[1]+'</span><b>'+r[0]+'</b><small>'+(i?'Coming soon':'Explore repair →')+'</small></button>').join("");document.querySelectorAll("[data-mobile-repair]").forEach(b=>b.onclick=()=>{state.step=0;state.done.clear();go("workshop")});} $("repairs").innerHTML=repairs.map((r,i)=>'<button class="repair" '+(i?'disabled':'data-repair="air"')+'><i>'+r[1]+'</i><b>'+r[0]+'</b><small>'+(i?'Coming soon':'Explore repair ↗')+'</small></button>').join("");document.querySelectorAll("[data-repair]").forEach(b=>b.onclick=()=>{state.step=0;state.done.clear();go("workshop")});}
function escapeBrandText(value){return String(value??"").replace(/[&<>"\']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","\'":"&#39;"}[ch]));}
function brandLogo(domain){return "https://cdn.brandfetch.io/domain/"+encodeURIComponent(domain)+"/icon.png?c="+encodeURIComponent(BRANDFETCH_CLIENT_ID);}
function renderBrandCards(items){const host=$("mobile-brands");if(!host)return;host.innerHTML=items.map(b=>{const name=escapeBrandText(b.name),domain=escapeBrandText(b.domain||""),mark=escapeBrandText(b.mark||b.name.split(/\\s+/).map(x=>x[0]).join("").slice(0,3).toUpperCase());return '<button class="m-brand" data-brand="'+name+'" data-domain="'+domain+'"><span class="m-brand-logo"><b>'+mark+'</b>'+(domain?'<img src="'+brandLogo(domain)+'" alt="'+name+' logo" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" onerror="this.remove()">':"")+'</span><span class="m-brand-name">'+name+'</span><span class="m-brand-meta">'+(b.models&&b.models.length?b.models.length+" models":"MOTORCYCLE BRAND")+'</span></button>';}).join("");host.querySelectorAll("[data-brand]").forEach(el=>el.onclick=()=>{state.brand=el.dataset.brand;state.brandDomain=el.dataset.domain;state.brandModels=items.find(x=>x.name===state.brand)?.models||[];chooseVehicle();go("vehicles");});}
function cleanBrandDomain(value){return String(value||"").trim().replace("https://","").replace("http://","").replace("www.","").split("/")[0];}
function brandLogoUrl(brand){const domain=cleanBrandDomain(brand.domain);return domain?"https://cdn.brandfetch.io/domain/"+encodeURIComponent(domain)+"?c="+encodeURIComponent(BRANDFETCH_CLIENT_ID):"";}
let brandSearchRequest=0;
function brandCardMarkup(b){const logo=brandLogoUrl(b);return '<button class="m-brand" data-brand="'+b.name.replace(/"/g,"&quot;")+'" aria-label="Select '+b.name+'"><span class="m-brand-logo">'+(logo?'<img src="'+logo+'" alt="'+b.name+' logo" loading="lazy" referrerpolicy="origin" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\';">':'')+'<span class="m-brand-fallback" style="'+(logo?'display:none':'display:grid')+'">'+(b.mark||b.name.slice(0,2).toUpperCase())+'</span></span><span class="m-brand-name">'+b.name+'</span><span class="m-brand-meta">'+(b.country||b.domain||"Manufacturer")+'</span></button>';}
function bindBrandCards(){
 const host=$("mobile-brands");
 if(!host||host.dataset.clickBound==="1")return;
 host.dataset.clickBound="1";
 host.addEventListener("click",event=>{
  const card=event.target.closest("button.m-brand[data-brand]");
  if(!card||!host.contains(card))return;
  event.preventDefault();
  const name=card.getAttribute("data-brand");
  const brand=brandCatalogue.find(x=>x.name===name)||((window.__gluefulRemoteBrands||[]).find(x=>x.name===name));
  if(!brand){console.error("Glueful: manufacturer record not found",name);return;}
  state.brand=brand.name;
  state.brandDomain=brand.domain||"";
  try{
   chooseVehicle();
   go("vehicles");
  }catch(error){
   console.error("Glueful: could not open manufacturer catalogue",error);
   const list=$("vehicle-list");
   if(list)list.innerHTML='<div class="model-empty"><b>Could not open this manufacturer</b><p>Please try again.</p></div>';
   go("vehicles");
  }
 });
}
async function renderBrands(query=""){const host=$("mobile-brands");if(!host)return;const q=String(query||"").trim().toLowerCase();const local=brandCatalogue.filter(b=>!q||b.name.toLowerCase().includes(q)||b.country.toLowerCase().includes(q));host.innerHTML=local.map(brandCardMarkup).join("");bindBrandCards();if(q.length<2)return;const request=++brandSearchRequest;try{const response=await fetch("https://api.brandfetch.io/v2/search/"+encodeURIComponent(query.trim())+"?c="+encodeURIComponent(BRANDFETCH_CLIENT_ID),{headers:{Accept:"application/json"}});if(!response.ok)throw new Error("Brand Search HTTP "+response.status);const data=await response.json();const candidates=Array.isArray(data)?data:Array.isArray(data?.results)?data.results:Array.isArray(data?.data)?data.data:Array.isArray(data?.items)?data.items:data?[data]:[];const remote=candidates.map(x=>{const domain=cleanBrandDomain(x?.domain||x?.website||x?.url||x?.brand?.domain||"");return {name:String(x?.name||x?.brand?.name||domain||"").trim(),domain,mark:String(x?.name||domain||"?").slice(0,2).toUpperCase(),country:"Brand directory",models:[]};}).filter(x=>x.name&&x.domain);if(request!==brandSearchRequest)return;const seen=new Set(local.map(x=>x.domain));const additions=remote.filter(x=>!seen.has(x.domain)&&!local.some(y=>y.name.toLowerCase()===x.name.toLowerCase()));window.__gluefulRemoteBrands=additions;host.innerHTML=(local.concat(additions)).map(brandCardMarkup).join("")||'<p class="m-section-note">No matching manufacturer found. Try another spelling.</p>';bindBrandCards();}catch(error){console.warn("Brandfetch search unavailable",error);}}
function renderRepairOptions(){const label=$("repair-vehicle-label");if(label)label.textContent=state.vehicle.toUpperCase();const host=$("repair-options-list");if(!host)return;host.innerHTML=repairs.map((r,i)=>`<button class="m-repair-card" ${i? "disabled":""} data-repair-choice="${i}"><span class="m-repair-symbol">${r[1]}</span><b>${r[0]}</b><small>${i?"Coming soon":"Explore assembly →"}</small></button>`).join("");host.querySelectorAll("[data-repair-choice]").forEach(b=>b.onclick=()=>{state.step=0;state.done.clear();state.selected="filter";go("workshop");});}
const modelImageCatalogue={
 "Pulsar N125":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/pulasr-n125.webp",
 "Pulsar N160":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/n160.webp",
 "Pulsar N250":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/pulsar-n250.webp",
 "Pulsar NS125":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/pulsar-ns125.webp",
 "Pulsar NS160":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/pulsarns160.webp",
 "Pulsar NS200":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/ns200.webp",
 "Pulsar NS400Z":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/ns400z.webp",
 "Pulsar RS200":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/rs200.webp",
 "Pulsar 125":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/pulsar-125.webp",
 "Pulsar 150":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/pulsar-150.webp",
 "Pulsar 180":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/pulsar-180/header-navigation-image.webp",
 "Pulsar 220F":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/pulsar-200f.webp",
 "Dominar 250":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/dominar-250.webp",
 "Dominar 400":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/new-images/plp-pages/header-drop-down-mob/dominar-400.webp",
 "Avenger 220 Cruise":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/avenger-220-cruise.webp",
 "Avenger 220 Street":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/avenger-220-street.webp",
 "Platina 100":"https://cdn.bajajauto.com/-/media/assets/bajajauto/360degreeimages/bikes/platina-2026/platina-100/others/platina-100-small-card-1.webp",
 "Platina 110 Drum":"https://cdn.bajajauto.com/-/media/assets/bajajauto/360degreeimages/bikes/platina-2026/platina-110/other/platina-110-small-card.webp",
 "CT 110X":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/webp_images/ct/ct-110x/ct110x.webp",
 "Freedom 125 NG04":"https://cdn.bajajauto.com/-/media/images/bajajauto/bajaj-price-page/header-drop-down/webp/freedom-ng04-disc.webp"
};
const modelFamilies={
 "Pulsar N Series":["Pulsar N125","Pulsar N160","Pulsar N250"],
 "Pulsar NS Series":["Pulsar NS125","Pulsar NS160","Pulsar NS200","Pulsar NS400Z"],
 "Pulsar RS Series":["Pulsar RS200"],
 "Pulsar Classic Series":["Pulsar 125","Pulsar 150","Pulsar 180","Pulsar 220F"],
 "Dominar":["Dominar 250","Dominar 400"],
 "Avenger":["Avenger 220 Cruise","Avenger 220 Street"],
 "Platina":["Platina 100","Platina 110 Drum"],
 "CT":["CT 110X"],
 "Freedom":["Freedom 125 NG04"]
};
function chooseVehicle(){
 const brand=brandCatalogue.find(b=>b.name===state.brand)||window.__gluefulRemoteBrands?.find(b=>b.name===state.brand);
 const title=$("catalogue-title"),subtitle=$("catalogue-subtitle"),host=$("vehicle-list");
 if(!brand||!host)return;
 title.textContent=brand.name+" motorcycles";
 subtitle.textContent=brand.name==="Bajaj"
  ? "Browse the Bajaj range by family. Select your motorcycle; year and variant must be confirmed before repair instructions."
  : brand.models?.length
   ? "Choose a model to continue. Year and variant must be confirmed before using repair instructions."
   : "This manufacturer is listed, but its motorcycle model catalogue has not been added yet.";
 const models=Array.isArray(brand.models)?brand.models:[];
 if(brand.name==="Bajaj"){
  host.innerHTML=Object.entries(modelFamilies).map(([family,names])=>{
   const cards=names.filter(model=>models.includes(model)).map(model=>{
    const safe=String(model).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    const image=modelImageCatalogue[model];
    const visual=image
     ? '<span class="model-card-visual"><img src="'+image+'" alt="'+safe+' motorcycle" loading="lazy" onerror="this.parentElement.classList.add(\'image-unavailable\');this.remove()"></span>'
     : '<span class="model-card-visual image-unavailable" aria-hidden="true"><span class="model-visual-placeholder"></span></span>';
    return '<button class="vehicle-option model-card" type="button" data-model="'+safe.replace(/"/g,"&quot;")+'">'+visual+'<span class="model-card-copy"><b>'+safe+'</b><small>Bajaj</small></span></button>';
   }).join("");
   return cards?'<h3 class="model-family-heading">'+family+'</h3>'+cards:"";
  }).join("");
 }else{
  host.innerHTML=models.length?models.map(model=>{
   const safe=String(model).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
   const visual='<span class="model-card-visual image-unavailable" aria-hidden="true"><span class="model-visual-placeholder"></span></span>';
   return '<button class="vehicle-option model-card" type="button" data-model="'+safe.replace(/"/g,"&quot;")+'">'+visual+'<span class="model-card-copy"><b>'+safe+'</b><small>'+brand.name+'</small></span></button>';
  }).join(""):'<div class="model-empty"><b>Model catalogue not available yet</b><p>We have not added verified model entries for '+brand.name+'. Choose another manufacturer for now.</p></div>';
 }
 host.querySelectorAll("[data-model]").forEach(button=>button.addEventListener("click",()=>{
  state.vehicle=brand.name+" "+button.dataset.model;
  state.brand=brand.name;
  state.brandDomain=brand.domain||"";
  state.brandModels=models;
  go("repair-options");
 }));
}
function select(id){state.selected=id;renderParts();api?.select(id);$("selected-caption").textContent="Selected: "+(parts.find(p=>p[0]===id)?.[1]||id);}
function renderParts(){$("parts").innerHTML=parts.map(p=>'<button class="part '+(state.selected===p[0]?"active":"")+'" data-part="'+p[0]+'"><i>'+ (p[0].startsWith("screw")?"⊙":"◇")+'</i><b>'+p[1]+'</b></button>').join("");document.querySelectorAll("[data-part]").forEach(b=>b.onclick=()=>select(b.dataset.part));const p=parts.find(p=>p[0]===state.selected)||parts[1];$("part-name").textContent=p[1];$("part-desc").textContent=p[3];$("part-count").textContent=parts.length+" PARTS";}
function initWorkshop(){$("vehicle-label").textContent=state.vehicle.toUpperCase();renderParts();if(api)api.explode(true);else create3d();}
function renderGuide(){const s=steps[state.step];$("step-count").textContent="STEP "+String(state.step+1).padStart(2,"0")+" OF 06";$("step-percent").textContent=Math.round((state.step+1)/6*100)+"%";$("progress-fill").style.width=(state.step+1)/6*100+"%";$("step-kicker").textContent=s[0];$("step-title").textContent=s[1];$("step-desc").textContent=s[2];$("step-part").textContent=s[4];$("step-check").checked=state.done.has(state.step);$("previous").disabled=state.step===0;$("next").textContent=state.step===5?"Complete demo ✓":"Next step →";}
async function create3d(){const host=$("viewer");try{const T=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"),{OrbitControls}=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js");const scene=new T.Scene();scene.background=new T.Color(0x142231);const camera=new T.PerspectiveCamera(38,host.clientWidth/host.clientHeight,.1,100);camera.position.set(5,4,6);const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;host.prepend(renderer.domElement);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.075;controls.minDistance=2.5;controls.maxDistance=10;controls.target.set(0,.6,0);scene.add(new T.HemisphereLight(0xd8edff,0x263443,2));const light=new T.DirectionalLight(0xffffff,3);light.position.set(4,7,5);scene.add(light);const rim=new T.DirectionalLight(0x58bfff,2);rim.position.set(-5,2,-4);scene.add(rim);const floor=new T.Mesh(new T.CircleGeometry(5,48),new T.MeshStandardMaterial({color:0x1a2a39,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.48;scene.add(floor);const grid=new T.GridHelper(8,24,0x40586c,0x2b4052);grid.position.y=-.46;scene.add(grid);const root=new T.Group();scene.add(root);const mats={case:new T.MeshStandardMaterial({color:0x30495d,metalness:.35,roughness:.48}),lid:new T.MeshStandardMaterial({color:0x4389b5,metalness:.25,roughness:.32}),filter:new T.MeshStandardMaterial({color:0xc5a56b,roughness:.8}),rubber:new T.MeshStandardMaterial({color:0x101a23,roughness:.9}),metal:new T.MeshStandardMaterial({color:0xb6c4cf,metalness:.9,roughness:.2})},objects={};function add(id,g,m,pos){const mesh=new T.Mesh(g,m.clone());mesh.position.set(...pos);mesh.userData.id=id;root.add(mesh);(objects[id]??=[]).push(mesh);return mesh;}add("housing",new T.BoxGeometry(2.8,1.05,1.7),mats.case,[0,.4,0]);add("housing",new T.BoxGeometry(2.9,.08,1.8),mats.metal,[0,.95,0]);add("filter",new T.BoxGeometry(1.6,.28,1.05),mats.filter,[0,1.36,0]);for(let i=0;i<13;i++)add("filter",new T.BoxGeometry(.035,.3,1.08),mats.case,[-.72+i*.12,1.36,0]);add("gasket",new T.BoxGeometry(2.65,.07,1.55),mats.rubber,[0,1.75,0]);add("lid",new T.BoxGeometry(2.92,.18,1.8),mats.lid,[0,2.05,0]);const corners=[[-1.2,2.2,-.68],[1.2,2.2,-.68],[-1.2,2.2,.68],[1.2,2.2,.68]];corners.forEach((p,i)=>{const id="screw-"+(i+1),shaft=add(id,new T.CylinderGeometry(.05,.05,.3,16),mats.metal,[p[0],p[1]-.13,p[2]]);const head=add(id,new T.CylinderGeometry(.105,.105,.07,20),mats.metal,p);});const ray=new T.Raycaster(),pointer=new T.Vector2();function highlight(id){Object.entries(objects).forEach(([key,arr])=>arr.forEach(o=>{o.material.emissive.set(key===id?0x145071:0);o.material.emissiveIntensity=key===id?.9:0;}));}function pick(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(root.children);if(hits.length&&hits[0].object.userData.id)select(hits[0].object.userData.id);}let down=null;renderer.domElement.addEventListener("pointerdown",e=>down=[e.clientX,e.clientY]);renderer.domElement.addEventListener("pointerup",e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6)pick(e);down=null;});function explode(on){const positions=on?{lid:2.85,gasket:2.25,filter:1.68}:{lid:2.05,gasket:1.75,filter:1.36};["lid","gasket","filter"].forEach(id=>objects[id].forEach(o=>o.position.y=positions[id]));corners.forEach((p,i)=>objects["screw-"+(i+1)].forEach(o=>o.position.y=on?3.05:p[1]-.12));$("explode").classList.toggle("active",on);$("assemble").classList.toggle("active",!on);state.exploded=on;}let frame;function animate(){frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);}animate();const ro=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);});ro.observe(host);api={select:highlight,explode,focus(){const obj=objects[state.selected]?.[0];if(!obj)return;controls.target.copy(obj.position);camera.position.copy(obj.position.clone().add(new T.Vector3(2,1.5,2.4)));},reset(){camera.position.set(5,4,6);controls.target.set(0,.6,0);},};highlight(state.selected);explode(state.exploded);$("loading").style.display="none";}catch(err){console.warn("3D unavailable",err);$("loading").style.display="none";$("fallback").hidden=false;}}
$("change-bike").onclick=()=>{state.brand=brandCatalogue.find(b=>b.models.some(m=>state.vehicle.endsWith(m)))?.name||"Bajaj";chooseVehicle();go("vehicles")};document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));$("explode").onclick=()=>api?.explode(true);$("assemble").onclick=()=>api?.explode(false);$("focus").onclick=()=>api?.focus();$("reset-camera").onclick=()=>api?.reset();$("start-guide").onclick=()=>{state.step=0;go("guide")};$("show-part").onclick=()=>{state.selected=steps[state.step][3];go("workshop");api?.focus()};$("step-check").onchange=e=>{if(e.target.checked)state.done.add(state.step);else state.done.delete(state.step);};$("previous").onclick=()=>{state.step=Math.max(0,state.step-1);renderGuide()};$("next").onclick=()=>{if(state.step===5){$("done-bike").textContent=state.vehicle;$("done-count").textContent=state.done.size+" of 6";go("done")}else{state.step++;renderGuide()}};home();renderBrands();const brandSearch=$("brand-search");if(brandSearch)brandSearch.addEventListener("input",()=>renderBrands(brandSearch.value));go("home");if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));