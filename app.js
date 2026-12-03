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
const carBrandCatalogue=[{"name":"Acura","domain":"acura.com","country":"Japan","models":["Integra","TLX","MDX"],"mark":"A"},{"name":"Alfa Romeo","domain":"alfaromeo.com","country":"Italy","models":["Giulia","Stelvio","Tonale"],"mark":"AR"},{"name":"Aston Martin","domain":"astonmartin.com","country":"United Kingdom","models":["Vantage","DB12","DBX"],"mark":"AM"},{"name":"Audi","domain":"audi.com","country":"Germany","models":["A3","A4","Q5","Q7"],"mark":"A"},{"name":"Bentley","domain":"bentleymotors.com","country":"United Kingdom","models":["Continental GT","Flying Spur","Bentayga"],"mark":"B"},{"name":"BMW","domain":"bmw.com","country":"Germany","models":["3 Series","5 Series","X3","X5"],"mark":"B"},{"name":"BYD","domain":"byd.com","country":"China","models":["Atto 3","Seal","Dolphin"],"mark":"B"},{"name":"Bugatti","domain":"bugatti.com","country":"France","models":["Chiron","Tourbillon"],"mark":"B"},{"name":"Buick","domain":"buick.com","country":"United States","models":["Envision","Enclave"],"mark":"B"},{"name":"Cadillac","domain":"cadillac.com","country":"United States","models":["CT5","Escalade","Lyriq"],"mark":"C"},{"name":"Chevrolet","domain":"chevrolet.com","country":"United States","models":["Camaro","Corvette","Equinox","Tahoe"],"mark":"C"},{"name":"Chrysler","domain":"chrysler.com","country":"United States","models":["300","Pacifica"],"mark":"C"},{"name":"Citroën","domain":"citroen.com","country":"France","models":["C3","C4","C5 Aircross"],"mark":"C"},{"name":"Dacia","domain":"dacia.com","country":"Romania","models":["Duster","Sandero","Jogger"],"mark":"D"},{"name":"Dodge","domain":"dodge.com","country":"United States","models":["Charger","Durango","Hornet"],"mark":"D"},{"name":"Ferrari","domain":"ferrari.com","country":"Italy","models":["296 GTB","Roma","Purosangue"],"mark":"F"},{"name":"Fiat","domain":"fiat.com","country":"Italy","models":["500","Panda","Tipo"],"mark":"F"},{"name":"Ford","domain":"ford.com","country":"United States","models":["Mustang","F-150","Explorer","Bronco"],"mark":"F"},{"name":"Genesis","domain":"genesis.com","country":"South Korea","models":["G70","G80","GV80"],"mark":"G"},{"name":"GMC","domain":"gmc.com","country":"United States","models":["Sierra","Terrain","Yukon"],"mark":"G"},{"name":"Honda","domain":"honda.com","country":"Japan","models":["Civic","Accord","CR-V","City"],"mark":"H"},{"name":"Hyundai","domain":"hyundai.com","country":"South Korea","models":["i20","Creta","Tucson","Ioniq 5"],"mark":"H"},{"name":"Infiniti","domain":"infiniti.com","country":"Japan","models":["Q50","QX60","QX80"],"mark":"I"},{"name":"Isuzu","domain":"isuzu.com","country":"Japan","models":["D-Max","MU-X"],"mark":"I"},{"name":"Jaguar","domain":"jaguar.com","country":"United Kingdom","models":["F-Pace","F-Type","I-Pace"],"mark":"J"},{"name":"Jeep","domain":"jeep.com","country":"United States","models":["Wrangler","Compass","Grand Cherokee"],"mark":"J"},{"name":"Kia","domain":"kia.com","country":"South Korea","models":["Seltos","Sportage","EV6","Carnival"],"mark":"K"},{"name":"Lamborghini","domain":"lamborghini.com","country":"Italy","models":["Huracán","Revuelto","Urus"],"mark":"L"},{"name":"Land Rover","domain":"landrover.com","country":"United Kingdom","models":["Defender","Discovery","Range Rover"],"mark":"LR"},{"name":"Lexus","domain":"lexus.com","country":"Japan","models":["ES","RX","NX","LX"],"mark":"L"},{"name":"Lotus","domain":"lotuscars.com","country":"United Kingdom","models":["Emira","Eletre","Evija"],"mark":"L"},{"name":"Lucid","domain":"lucidmotors.com","country":"United States","models":["Air","Gravity"],"mark":"L"},{"name":"Mahindra","domain":"mahindra.com","country":"India","models":["Thar","Scorpio-N","XUV700","BE 6"],"mark":"M"},{"name":"Maserati","domain":"maserati.com","country":"Italy","models":["Grecale","GranTurismo","MC20"],"mark":"M"},{"name":"Mazda","domain":"mazda.com","country":"Japan","models":["Mazda 3","CX-5","MX-5"],"mark":"M"},{"name":"McLaren","domain":"mclaren.com","country":"United Kingdom","models":["Artura","750S","GTS"],"mark":"M"},{"name":"Mercedes-Benz","domain":"mercedes-benz.com","country":"Germany","models":["C-Class","E-Class","GLC","GLE"],"mark":"MB"},{"name":"MG","domain":"mgmotor.com","country":"United Kingdom / China","models":["Comet EV","Hector","ZS EV"],"mark":"M"},{"name":"MINI","domain":"mini.com","country":"United Kingdom","models":["Cooper","Countryman"],"mark":"M"},{"name":"Mitsubishi","domain":"mitsubishi-motors.com","country":"Japan","models":["Outlander","Triton","Pajero Sport"],"mark":"M"},{"name":"Nissan","domain":"nissan-global.com","country":"Japan","models":["Altima","X-Trail","Patrol","Magnite"],"mark":"N"},{"name":"Peugeot","domain":"peugeot.com","country":"France","models":["208","3008","5008"],"mark":"P"},{"name":"Porsche","domain":"porsche.com","country":"Germany","models":["911","Cayenne","Macan","Taycan"],"mark":"P"},{"name":"Ram","domain":"ramtrucks.com","country":"United States","models":["1500","2500"],"mark":"R"},{"name":"Renault","domain":"renault.com","country":"France","models":["Kwid","Duster","Kiger"],"mark":"R"},{"name":"Rivian","domain":"rivian.com","country":"United States","models":["R1T","R1S"],"mark":"R"},{"name":"Škoda","domain":"skoda-auto.com","country":"Czech Republic","models":["Octavia","Superb","Kushaq","Kodiaq"],"mark":"Š"},{"name":"Subaru","domain":"subaru.com","country":"Japan","models":["Crosstrek","Forester","Outback"],"mark":"S"},{"name":"Suzuki","domain":"globalsuzuki.com","country":"Japan","models":["Swift","Jimny","Grand Vitara"],"mark":"S"},{"name":"Tata","domain":"tatamotors.com","country":"India","models":["Nexon","Punch","Harrier","Safari"],"mark":"T"},{"name":"Tesla","domain":"tesla.com","country":"United States","models":["Model 3","Model Y","Model S","Model X"],"mark":"T"},{"name":"Toyota","domain":"toyota.com","country":"Japan","models":["Corolla","Camry","Fortuner","Land Cruiser"],"mark":"T"},{"name":"Volkswagen","domain":"volkswagen.com","country":"Germany","models":["Golf","Tiguan","Taigun","Polo"],"mark":"V"},{"name":"Volvo","domain":"volvocars.com","country":"Sweden","models":["XC40","XC60","XC90","EX30"],"mark":"V"},{"name":"XPeng","domain":"xpeng.com","country":"China","models":["G6","G9","P7"],"mark":"X"}];
const vehicles=["Bajaj Pulsar NS200","TVS Apache RTR 160","Hero Splendor Plus","Royal Enfield Classic 350"];
const repairs=[["Air filter replacement","▤"],["Engine oil replacement","◒"],["Chain cleaning & lubrication","⛓"],["Battery inspection","▣"]];
const parts=[["housing","Airbox housing","Main enclosure","The enclosure that holds the filter element."],["filter","Air filter","Filter element","The replaceable filter element inside the airbox."],["lid","Airbox cover","Protective cover","The removable cover that closes the airbox."],["gasket","Cover seal","Sealing interface","Inspect the seal for damage before refitting."],["screw-1","Cover screw 01","Individual fastener","Fastener 1. Dimensions and torque require verified model-specific data."],["screw-2","Cover screw 02","Individual fastener","Fastener 2. Keep it organised during removal."],["screw-3","Cover screw 03","Individual fastener","Fastener 3. Dimensions and torque require verified model-specific data."],["screw-4","Cover screw 04","Individual fastener","Fastener 4. Keep it organised during removal."]];
const steps=[["PREPARATION","Prepare your motorcycle","Switch off the engine, allow it to cool and secure the motorcycle on stable ground.","housing","Airbox housing"],["IDENTIFY","Locate the airbox","Find the air filter housing and identify the removable cover.","lid","Airbox cover"],["FASTENERS","Identify the cover screws","Inspect each fastener and confirm the correct tool and removal sequence from verified service information.","screw-1","Cover screw 01"],["OPEN","Remove the cover","After all retaining fasteners are removed, carefully release the cover without damaging the seal.","lid","Airbox cover"],["REPLACE","Replace the filter","Lift out the old filter. Inspect the housing and seat the correct replacement filter.","filter","Air filter"],["REASSEMBLE","Reassemble and inspect","Check the seal, refit the cover and tighten fasteners using verified model-specific specifications.","gasket","Cover seal"]];
const $=id=>document.getElementById(id),state={vehicleType:"motorcycle",vehicle:vehicles[0],brand:"Bajaj",brandDomain:"bajajauto.com",brandModels:[],selected:"filter",step:0,exploded:true,done:new Set()};let api=null,workshopVehicle=null;
function go(id){const target=id==="home"&&window.matchMedia("(max-width: 760px)").matches?"mobile-home":id;document.body.classList.toggle("cad-mode",target==="vehicle-viewer");document.querySelectorAll(".screen").forEach(x=>x.classList.toggle("active",x.id===target));document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("active",x.dataset.go===id));if(id==="workshop")initWorkshop();if(id==="repair-options")renderRepairOptions();if(id==="vehicle-viewer")initVehicleViewer();if(id==="guide")renderGuide();window.scrollTo({top:0,behavior:"smooth"});}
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
  const catalogue=state.vehicleType==="car"?carBrandCatalogue:brandCatalogue;const brand=catalogue.find(x=>x.name===name)||((window.__gluefulRemoteBrands||[]).find(x=>x.name===name));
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
async function renderBrands(query=""){const host=$("mobile-brands");if(!host)return;const q=String(query||"").trim().toLowerCase();const catalogue=state.vehicleType==="car"?carBrandCatalogue:brandCatalogue;const local=catalogue.filter(b=>!q||b.name.toLowerCase().includes(q)||b.country.toLowerCase().includes(q));host.innerHTML=local.map(brandCardMarkup).join("");bindBrandCards();if(q.length<2)return;const request=++brandSearchRequest;try{const response=await fetch("https://api.brandfetch.io/v2/search/"+encodeURIComponent(query.trim())+"?c="+encodeURIComponent(BRANDFETCH_CLIENT_ID),{headers:{Accept:"application/json"}});if(!response.ok)throw new Error("Brand Search HTTP "+response.status);const data=await response.json();const candidates=Array.isArray(data)?data:Array.isArray(data?.results)?data.results:Array.isArray(data?.data)?data.data:Array.isArray(data?.items)?data.items:data?[data]:[];const remote=candidates.map(x=>{const domain=cleanBrandDomain(x?.domain||x?.website||x?.url||x?.brand?.domain||"");return {name:String(x?.name||x?.brand?.name||domain||"").trim(),domain,mark:String(x?.name||domain||"?").slice(0,2).toUpperCase(),country:"Brand directory",models:[]};}).filter(x=>x.name&&x.domain);if(request!==brandSearchRequest)return;const seen=new Set(local.map(x=>x.domain));const additions=remote.filter(x=>!seen.has(x.domain)&&!local.some(y=>y.name.toLowerCase()===x.name.toLowerCase()));window.__gluefulRemoteBrands=additions;host.innerHTML=(local.concat(additions)).map(brandCardMarkup).join("")||'<p class="m-section-note">No matching manufacturer found. Try another spelling.</p>';bindBrandCards();}catch(error){console.warn("Brandfetch search unavailable",error);}}
function renderRepairOptions(){const label=$("repair-vehicle-label");if(label)label.textContent=state.vehicle.toUpperCase();const host=$("repair-options-list");if(!host)return;host.innerHTML=repairs.map((r,i)=>`<button class="m-repair-card" ${i? "disabled":""} data-repair-choice="${i}"><span class="m-repair-symbol">${r[1]}</span><b>${r[0]}</b><small>${i?"Coming soon":"Explore assembly →"}</small></button>`).join("");host.querySelectorAll("[data-repair-choice]").forEach(b=>b.onclick=()=>{state.step=0;state.done.clear();state.selected="filter";go("workshop");});}
const modelImageCatalogue={
 "Pulsar N125":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/pulsar-k-2024/360-images/mid-variants/caribbean-blue-for-n125/00.png",
 "Pulsar N160":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-112496-ss-usd-split-seat-black-01",
 "Pulsar N250":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-188515-n250ss-pearl-metallic-white-01",
 "Pulsar NS125":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-136063-ns125-led-bt-abs-orange-01",
 "Pulsar NS160":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-139602-ns160-dc-usd-white-01",
 "Pulsar NS200":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-188056-ns200-premium-nardo-grey-01",
 "Pulsar NS400Z":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-140493-ns400z-red-01",
 "Pulsar RS200":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-139901-pulsar-rs200-black-01",
 "Pulsar 125":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-144205-pulsar-125-grey-01",
 "Pulsar 150":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-156092-pulsar-150-sd-red01",
 "Pulsar 180":"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/pulsar-180/motorcycles-navigation.webp",
 "Pulsar 220F":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-145790-pulsar-220f-black-gold-01",
 "Dominar 250":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-146715-dominar-250-citrus-01",
 "Dominar 400":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-147113-dominar-400-black-01",
 "Avenger 220 Cruise":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-141752-avenger-220-cruise-black-01",
 "Avenger 220 Street":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-141534-avenger-220-street-red-01",
 "Platina 100":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-169911-platina-100-red-01",
 "Platina 110 Drum":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-169633-platina-110-blue-01",
 "CT 110X":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-140718-ct-110x-green-01",
 "Freedom 125 NG04":"https://bau-p-001.sitecorecontenthub.cloud/api/public/content/prod-154558-freedom-disc-led-grey-01"
};
const modelImageBounds={
  "Pulsar N125":[
  0.0899,
  0.0724,
  0.8462,
  0.8397
 ],
  "Pulsar N160":[
  0.1694,
  0.0544,
  0.7612,
  0.9722
 ],
  "Pulsar N250":[
  0.1706,
  0.0633,
  0.7875,
  0.9756
 ],
  "Pulsar NS125":[
  0.16,
  0.0778,
  0.7456,
  0.9544
 ],
  "Pulsar NS160":[
  0.1275,
  0.05,
  0.7538,
  0.9411
 ],
  "Pulsar NS200":[
  0.1856,
  0.06,
  0.76,
  0.9556
 ],
  "Pulsar NS400Z":[
  0.2225,
  0.0633,
  0.7394,
  0.9522
 ],
  "Pulsar RS200":[
  0.2344,
  0.0644,
  0.7406,
  0.9467
 ],
  "Pulsar 125":[
  0.2313,
  0.0611,
  0.7562,
  0.9522
 ],
  "Pulsar 150":[
  0.2213,
  0.06,
  0.7462,
  0.9544
 ],
  "Pulsar 220F":[
  0.1694,
  0.0611,
  0.7956,
  0.9711
 ],
  "Dominar 250":[
  0.1363,
  0.06,
  0.7844,
  0.9644
 ],
  "Dominar 400":[
  0.145,
  0.0778,
  0.775,
  0.9556
 ],
  "Avenger 220 Cruise":[
  0.2206,
  0.0556,
  0.7725,
  0.9456
 ],
  "Avenger 220 Street":[
  0.1931,
  0.0744,
  0.7781,
  0.9556
 ],
  "Platina 100":[
  0.1812,
  0.0789,
  0.7944,
  0.9589
 ],
  "Platina 110 Drum":[
  0.1656,
  0.0778,
  0.7669,
  0.9367
 ],
  "CT 110X":[
  0.2269,
  0.0633,
  0.76,
  0.9567
 ],
  "Freedom 125 NG04":[
  0.2387,
  0.0911,
  0.7325,
  0.9556
 ]
};
function fitModelPhoto(img){
 const model=img.closest("[data-model]")?.dataset.model;
 const box=modelImageBounds[model];
 if(!box)return;
 const frame=img.parentElement;
 const apply=()=>{
  const w=frame.clientWidth,h=frame.clientHeight;
  if(!w||!h||!img.naturalWidth||!img.naturalHeight)return;
  const [x0,y0,x1,y1]=box;
  const visibleW=x1-x0,visibleH=y1-y0;
  const aspect=img.naturalWidth/img.naturalHeight;
  const scale=Math.min(.86/visibleH,.92*(w/h)/(aspect*visibleW));
  img.style.setProperty("--bike-fit-scale",scale.toFixed(4));
  img.style.setProperty("--bike-x-offset",((.5-(x0+x1)/2)*100).toFixed(2)+"%");
  img.style.setProperty("--bike-y-offset",((.5-(y0+y1)/2)*100).toFixed(2)+"%");
 };
 if(img.complete)apply();else img.addEventListener("load",apply,{once:true});
 if("ResizeObserver" in window){const observer=new ResizeObserver(apply);observer.observe(frame);}
}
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
let activeModelFamily="All models";
function applyVehicleFilters(){
 const query=String($("vehicle-search")?.value||"").trim().toLowerCase();
 const cards=[...document.querySelectorAll("#vehicle-list .model-card")];let visible=0;
 cards.forEach(card=>{const matchName=card.dataset.model.toLowerCase().includes(query);const matchFamily=activeModelFamily==="All models"||card.dataset.family===activeModelFamily;const show=matchName&&matchFamily;card.hidden=!show;if(show)visible++;});
 document.querySelectorAll("#vehicle-list .model-family-heading").forEach(heading=>{let next=heading.nextElementSibling,hasVisible=false;while(next&&!next.classList.contains("model-family-heading")){if(next.classList.contains("model-card")&&!next.hidden)hasVisible=true;next=next.nextElementSibling;}heading.hidden=!hasVisible;});
 const count=$("catalogue-count");if(count)count.textContent=visible+" "+(visible===1?"MODEL":"MODELS")+(query?" MATCHING":" AVAILABLE");
 document.querySelectorAll("[data-filter-family]").forEach(button=>button.classList.toggle("active",button.dataset.filterFamily===activeModelFamily));
}
function setupVehicleFilters(brand){
 const filters=$("vehicle-family-filters"),search=$("vehicle-search");activeModelFamily="All models";
 if(filters){const families=brand.name==="Bajaj"&&state.vehicleType==="motorcycle"?Object.keys(modelFamilies):[];filters.innerHTML=["All models",...families].map(name=>'<button type="button" class="family-chip" data-filter-family="'+name.replace(/"/g,"&quot;")+'">'+name+'</button>').join("");filters.hidden=!families.length;filters.querySelectorAll("[data-filter-family]").forEach(button=>button.onclick=()=>{activeModelFamily=button.dataset.filterFamily;applyVehicleFilters();});}
 if(search){search.value="";search.oninput=applyVehicleFilters;}
 applyVehicleFilters();
}
function chooseVehicle(){
 const catalogue=state.vehicleType==="car"?carBrandCatalogue:brandCatalogue;const brand=catalogue.find(b=>b.name===state.brand)||window.__gluefulRemoteBrands?.find(b=>b.name===state.brand);
 const title=$("catalogue-title"),subtitle=$("catalogue-subtitle"),host=$("vehicle-list");
 if(!brand||!host)return;
 title.textContent=brand.name+" "+(state.vehicleType==="car"?"cars":"motorcycles");
 subtitle.textContent=state.vehicleType==="car"?"Choose a car model. Confirm model year and trim before using repair information.":brand.name==="Bajaj"?"Browse the Bajaj range by family. Select your motorcycle; year and variant must be confirmed before repair instructions.":brand.models?.length?"Choose a model to continue. Year and variant must be confirmed before using repair instructions.":"This manufacturer is listed, but its motorcycle model catalogue has not been added yet.";
 const models=Array.isArray(brand.models)?brand.models:[];
 if(brand.name==="Bajaj"&&state.vehicleType==="motorcycle"){
  host.innerHTML=Object.entries(modelFamilies).map(([family,names])=>{
   const cards=names.filter(model=>models.includes(model)).map(model=>{
    const safe=String(model).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    const image=modelImageCatalogue[model];
    const visual=image
     ? '<span class="model-card-visual"><img src="'+image+'" alt="'+safe+' motorcycle" loading="lazy" onerror="this.parentElement.classList.add(\'image-unavailable\');this.remove()"></span>'
     : '<span class="model-card-visual image-unavailable" aria-hidden="true"><span class="model-visual-placeholder"></span></span>';
    return '<button class="vehicle-option model-card" type="button" data-family="'+family.replace(/"/g,"&quot;")+'" data-model="'+safe.replace(/"/g,"&quot;")+'">'+visual+'<span class="model-card-copy"><b>'+safe+'</b><small>Bajaj</small></span></button>';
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
 setupVehicleFilters(brand);
 host.querySelectorAll(".model-card-visual img").forEach(fitModelPhoto);
 host.querySelectorAll("[data-model]").forEach(button=>button.addEventListener("click",()=>{
  state.vehicle=brand.name+" "+button.dataset.model;
  state.brand=brand.name;
  state.brandDomain=brand.domain||"";
  state.brandModels=models;
  go("vehicle-viewer");
 }));
}

const n250AbsParts=[
{n:1,part:"JR131809 / JR131898 / JR131980",name:"ABS hydraulic control unit",qty:"1",note:"JR131898 is twin-channel ABS; JR131980 is the wet ABS unit from Feb 2024. Confirm variant."},
{n:2,part:"36JR0035",name:"Front master-cylinder to ABS hose",qty:"1",note:"Front hydraulic line."},
{n:3,part:"36JR0034 / 36JR0085 / 36JR0218",name:"Front caliper to ABS hose",qty:"1",note:"36JR0085 is listed for twin-channel ABS; 36JR0218 from Feb 2024."},
{n:4,part:"JR113800",name:"ABS unit bracket",qty:"2",note:"Catalogue quantity shown for N250."},
{n:5,part:"JR131851",name:"Clamp assembly",qty:"1",note:"Hose / line retaining clamp."},
{n:6,part:"KAED0608",name:"Small flanged bolt",qty:"2",note:"Fastener."},
{n:7,part:"LAE00021",name:"M6×1 flanged bolt",qty:"4",note:"Fastener."},
{n:8,part:"JR131852",name:"Hook",qty:"1",note:"Retaining hook."},
{n:9,part:"JR113859",name:"ABS unit case",qty:"1",note:"Protective case."},
{n:10,part:"DH161377",name:"M6×1 stepped flanged bolt",qty:"2",note:"Fastener."},
{n:11,part:"GL131827",name:"Banjo bolt",qty:"4",note:"Hydraulic hose connection fastener."},
{n:12,part:"DJ191026",name:"Copper washer",qty:"4",note:"Sealing washer."},
{n:13,part:"36JR0086",name:"ABS unit to rear master-cylinder hose",qty:"1",note:"Twin-channel ABS only."},
{n:14,part:"36JR0087",name:"ABS unit to rear caliper hose",qty:"1",note:"Twin-channel ABS only."},
{n:15,part:"36JR0088",name:"Rear master-cylinder push-rod kit",qty:"1",note:"Twin-channel ABS only."},
{n:16,part:"36JR0089",name:"Rear reservoir assembly kit",qty:"1",note:"Twin-channel ABS only."},
{n:17,part:"JR121136",name:"Brake hose clamp",qty:"1",note:"From Feb 2024."}
];
let n250SelectedPart=1;
function renderN250AbsExplorer(){
 const host=$("n250-assembly-viewer"),list=$("n250-abs-parts");
 if(!host||!list)return;
 const part=n250AbsParts.find(x=>x.n===n250SelectedPart)||n250AbsParts[0];
 const diagram=host.querySelectorAll("[data-abs-part]");
 diagram.forEach(el=>{const active=Number(el.dataset.absPart)===n250SelectedPart;el.classList.toggle("selected",active);el.setAttribute("aria-pressed",String(active));el.onclick=()=>{n250SelectedPart=Number(el.dataset.absPart);renderN250AbsExplorer();};el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();el.click();}};});
 list.innerHTML=n250AbsParts.map(x=>'<button class="n250-part-row '+(x.n===n250SelectedPart?'active':'')+'" data-n250-part="'+x.n+'"><span class="n250-part-no">'+x.n+'</span><span><b>'+x.name+'</b><small>'+x.part+'</small></span><em>×'+x.qty+'</em></button>').join("");
 list.querySelectorAll("[data-n250-part]").forEach(b=>b.onclick=()=>{n250SelectedPart=Number(b.dataset.n250Part);renderN250AbsExplorer();});
 $("n250-part-detail").innerHTML='<small>SELECTED CATALOGUE ITEM · FIG. '+part.n+'</small><h3>'+part.name+'</h3><b class="n250-oem">'+part.part+'</b><p>'+part.note+'</p><p class="n250-detail-meta">N250 quantity: '+part.qty+' · Plate 37 · Printed page 84</p>';
}
let vehicleViewerInstance=null;
let n250SceneApi=null;
async function buildN250Reconstruction(){
 const host=$("vehicle-3d-viewer");
 const T=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
 const {OrbitControls}=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js");
 host.hidden=false;host.innerHTML="";
 const scene=new T.Scene();scene.background=new T.Color(0xe9e5dc);
 const camera=new T.PerspectiveCamera(38,host.clientWidth/Math.max(host.clientHeight,1),.01,100);
 camera.position.set(2.6,1.7,3.2);
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(host.clientWidth,host.clientHeight);
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;host.append(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.target.set(0,.68,0);controls.minDistance=1.2;controls.maxDistance=7;
 scene.add(new T.HemisphereLight(0xffffff,0x77716a,2.1));
 const key=new T.DirectionalLight(0xffffff,3.2);key.position.set(3,5,4);scene.add(key);
 const fill=new T.DirectionalLight(0xffffff,1.7);fill.position.set(-4,2,-3);scene.add(fill);
 const root=new T.Group();scene.add(root);
 const mat=(color,metalness=0,roughness=.55)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const M={rubber:mat(0x17191b,0,.92),black:mat(0x25292c,.18,.5),frame:mat(0x3a4146,.72,.36),alloy:mat(0xaeb6b9,.82,.28),disc:mat(0xb9c0c2,.88,.28),gold:mat(0xb58a45,.72,.3),red:mat(0x9c3028,.25,.38),tank:mat(0x9c332a,.24,.3),seat:mat(0x17191c,0,.84),glass:mat(0x202a30,.15,.22),lamp:mat(0xf2e8c9,.1,.18),dark:mat(0x111719,.3,.55)};
 const groups={wheels:new T.Group(),front:new T.Group(),body:new T.Group(),engine:new T.Group(),rear:new T.Group(),abs:new T.Group()};
 Object.values(groups).forEach(g=>root.add(g));
 const meshes=[];
 function mesh(g,m,p,group,id){const o=new T.Mesh(g,m);o.position.set(...p);o.userData.part=id;groups[group].add(o);meshes.push(o);return o;}
 function tube(a,b,r,m,group,id){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=new T.Vector3().subVectors(B,A);const o=mesh(new T.CylinderGeometry(r,r,d.length(),12),m,A.clone().add(B).multiplyScalar(.5).toArray(),group,id);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
 function box(w,h,d,m,p,group,id){return mesh(new T.BoxGeometry(w,h,d),m,p,group,id);}
 function ell(x,y,z,sx,sy,sz,m,group,id){const o=mesh(new T.SphereGeometry(1,28,18),m,[x,y,z],group,id);o.scale.set(sx,sy,sz);return o;}
 function wheel(x,id){const z=0;mesh(new T.TorusGeometry(.302,.052,16,56),M.rubber,[x,.31,z],"wheels",id).rotation.y=Math.PI/2;mesh(new T.CylinderGeometry(.225,.225,.09,40),M.alloy,[x,.31,z],"wheels",id).rotation.x=Math.PI/2;mesh(new T.TorusGeometry(.205,.009,8,48),M.disc,[x,.31,.052],"wheels",id).rotation.y=Math.PI/2;mesh(new T.CylinderGeometry(.052,.052,.13,24),M.alloy,[x,.31,0],"wheels",id).rotation.x=Math.PI/2;
  for(let i=0;i<10;i++){const a=i*Math.PI/5;const y=.31+Math.cos(a)*.19,z2=Math.sin(a)*.19;tube([x,.31,0],[x,y,z2],.006,M.alloy,"wheels",id);}
 }
 wheel(-.675,"rear-wheel");wheel(.675,"front-wheel");
 // Twin disc brakes, hubs and sprocket details.
 for(const x of [-.675,.675]){mesh(new T.TorusGeometry(.16,.012,8,48),M.disc,[x,.31,.061],"wheels",x>0?"front-disc":"rear-disc").rotation.y=Math.PI/2;}
// Selectable brake hardware and ABS routing; visual reference only.
 mesh(new T.CylinderGeometry(.045,.045,.11,24),M.black,[.68,.34,.115],"front","front-caliper").rotation.x=Math.PI/2;
 box(.11,.075,.13,M.gold,[.68,.34,.17],"front","front-caliper-body");
 mesh(new T.CylinderGeometry(.038,.038,.1,20),M.black,[-.675,.34,.12],"rear","rear-caliper").rotation.x=Math.PI/2;
 box(.09,.065,.11,M.gold,[-.675,.34,.17],"rear","rear-caliper-body");
 box(.15,.19,.12,M.alloy,[-.12,.76,-.25],"abs","abs-modulator");
 box(.19,.035,.15,M.frame,[-.12,.64,-.25],"abs","abs-bracket");
 tube([-.12,.83,-.25],[.38,1.04,-.15],.009,M.black,"abs","abs-front-line");
 tube([-.12,.72,-.25],[-.42,.5,-.15],.009,M.black,"abs","abs-rear-line");
 ell(.675,.31,.19,.025,.025,.025,M.red,"abs","front-wheel-speed-sensor");
 ell(-.675,.31,.19,.025,.025,.025,M.red,"abs","rear-wheel-speed-sensor");
 // Rear swingarm, chain, sprocket and shock.
 tube([-.68,.34,-.12],[-.08,.62,-.12],.045,M.frame,"rear","swingarm");tube([-.68,.34,.12],[-.08,.62,.12],.045,M.frame,"rear","swingarm");
 tube([-.18,.56,-.12],[-.43,.93,-.12],.025,M.gold,"rear","rear-shock");tube([-.18,.56,.12],[-.43,.93,.12],.025,M.gold,"rear","rear-shock");
 // Main trellis/perimeter frame and subframe.
 [[[-.1,.56,-.15],[.23,.83,-.15]],[[-.1,.56,.15],[.23,.83,.15]],[[-.1,.56,-.15],[.26,.46,-.15]],[[-.1,.56,.15],[.26,.46,.15]],[[.26,.46,-.15],[.23,.83,-.15]],[[.26,.46,.15],[.23,.83,.15]],[[-.12,.78,-.13],[-.46,1.02,-.13]],[[-.12,.78,.13],[-.46,1.02,.13]]].forEach(v=>tube(v[0],v[1],.022,M.frame,"body","chassis"));
 // Engine block, cylinder head, covers and exhaust.
 ell(.08,.56,0,.28,.28,.23,M.frame,"engine","engine-block");ell(.13,.81,0,.22,.12,.20,M.alloy,"engine","cylinder-head");ell(.07,.39,.205,.18,.15,.035,M.alloy,"engine","clutch-cover");ell(.07,.39,-.205,.16,.14,.035,M.alloy,"engine","magneto-cover");
 box(.27,.12,.32,M.dark,[.08,.28,0],"engine","oil-sump");
 tube([.2,.67,.18],[.42,.56,.18],.045,M.alloy,"engine","exhaust-header");tube([.42,.56,.18],[.55,.38,.18],.04,M.alloy,"engine","exhaust-header");ell(-.25,.42,.2,.35,.09,.11,M.black,"engine","silencer");
 // Fuel tank, side shrouds, seat and tail.
 ell(.12,1.03,0,.39,.19,.245,M.tank,"body","fuel-tank");ell(.38,.99,0,.18,.12,.21,M.tank,"body","tank-shroud");
 ell(-.31,1.04,0,.33,.105,.22,M.seat,"body","seat");ell(-.61,.99,0,.22,.09,.17,M.red,"body","tail-cowl");
 // Front forks, triple clamp, handlebars and front cowl.
 tube([.68,.32,-.13],[.43,1.08,-.13],.035,M.gold,"front","front-fork");tube([.68,.32,.13],[.43,1.08,.13],.035,M.gold,"front","front-fork");
 tube([.4,1.09,-.25],[.4,1.09,.25],.03,M.frame,"front","handlebar");tube([.4,1.09,.0],[.48,1.27,0],.035,M.frame,"front","headlight-stay");
 ell(.49,1.22,0,.16,.16,.19,M.black,"front","headlamp-cowl");ell(.56,1.22,.015,.115,.105,.17,M.lamp,"front","headlamp");
 ell(.62,1.08,0,.16,.06,.16,M.glass,"front","instrument-cluster");
 // Mudguards, mirrors, indicators, footrests.
 ell(.68,.63,0,.34,.045,.17,M.black,"front","front-mudguard");
 ell(-.68,.59,0,.31,.04,.16,M.black,"rear","rear-mudguard");
 tube([.36,1.1,-.23],[.28,1.34,-.32],.012,M.frame,"front","mirror");tube([.36,1.1,.23],[.28,1.34,.32],.012,M.frame,"front","mirror");
 ell(.25,.91,.22,.055,.035,.04,M.lamp,"front","indicator");ell(.25,.91,-.22,.055,.035,.04,M.lamp,"front","indicator");
 tube([-.02,.42,-.27],[-.02,.42,-.43],.018,M.frame,"rear","footpeg");tube([-.02,.42,.27],[-.02,.42,.43],.018,M.frame,"rear","footpeg");
 // Ground reference only; no scenery.
 const floor=new T.Mesh(new T.CircleGeometry(1.65,64),new T.MeshStandardMaterial({color:0xd7d2c9,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.025;scene.add(floor);
 let selected="fuel-tank",activeAssembly="full",isExploded=false;
 function setAssembly(mode){activeAssembly=mode;const visible={full:["wheels","front","body","engine","rear","abs"],engine:["engine"],frontBrake:["wheels","front","abs"],rearBrake:["wheels","rear","abs"],abs:["abs","front","rear"]}[mode]||["wheels","front","body","engine","rear","abs"];Object.entries(groups).forEach(([key,g])=>g.visible=visible.includes(key));document.querySelectorAll("[data-n250-assembly]").forEach(b=>b.classList.toggle("active",b.dataset.n250Assembly===mode));const label=$("n250-assembly-label");if(label)label.textContent=({full:"Full motorcycle",engine:"Engine assembly · illustrative",frontBrake:"Front brake assembly · illustrative",rearBrake:"Rear brake assembly · illustrative",abs:"ABS routing and modulator · illustrative"})[mode]||"Full motorcycle";}
 function toggleExplode(){isExploded=!isExploded;groups.engine.position.set(0,isExploded?.22:0,isExploded?.1:0);groups.abs.position.set(0,isExploded?.35:0,isExploded?.32:0);groups.front.position.set(isExploded?.12:0,0,0);groups.rear.position.set(isExploded?-.12:0,0,0);const b=$("n250-explode");if(b)b.textContent=isExploded?"Assemble parts":"Explode view";}
 function selectPart(id){selected=id;meshes.forEach(o=>{const active=o.userData.part===id;o.material.emissive=active?new T.Color(0x3b2412):new T.Color(0x000000);o.material.emissiveIntensity=active?.42:0;});const label=$("n250-model-selection");if(label)label.textContent="Selected: "+id.replace(/-/g," ").toUpperCase();}
 const ray=new T.Raycaster(),pointer=new T.Vector2();
 function onPick(e){const r=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width)*2-1;pointer.y=-((e.clientY-r.top)/r.height)*2+1;ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(meshes,false)[0];if(hit)selectPart(hit.object.userData.part);}
 renderer.domElement.addEventListener("pointerup",onPick);
 let frame;const animate=()=>{frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);};animate();
 const resize=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);});resize.observe(host);
 selectPart(selected);setAssembly("full");
 n250SceneApi={select:selectPart,setAssembly,toggleExplode,reset(){camera.position.set(2.6,1.7,3.2);controls.target.set(0,.68,0);controls.update();},dispose(){cancelAnimationFrame(frame);resize.disconnect();renderer.domElement.removeEventListener("pointerup",onPick);renderer.dispose();controls.dispose();}};
 return n250SceneApi;
}
async function initVehicleViewer(){
 const host=$("vehicle-3d-viewer"),search=$("cad-search"),status=$("vehicle-asset-status"),explodeButton=$("cad-explode"),resetButton=$("cad-reset");
 if(!host||!search||!status)return;
 if(vehicleViewerInstance){vehicleViewerInstance.dispose();vehicleViewerInstance=null;}
 host.innerHTML="";host.hidden=false;status.textContent="";status.hidden=true;
 search.value="";explodeButton.hidden=true;
 const slug=state.vehicle.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const assetUrl="./models/"+slug+"/vehicle.glb";
 try{
  const T=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
  const {OrbitControls}=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js");
  const {GLTFLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js");
  const gltf=await new GLTFLoader().loadAsync(assetUrl);
  if(!$("vehicle-viewer")?.classList.contains("active"))return;
  const scene=new T.Scene();scene.background=new T.Color(0xf1f0ec);
  const camera=new T.PerspectiveCamera(38,host.clientWidth/Math.max(host.clientHeight,1),.001,10000);
  const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;host.append(renderer.domElement);
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
  scene.add(new T.HemisphereLight(0xffffff,0x7a7a7a,2));
  const key=new T.DirectionalLight(0xffffff,3);key.position.set(4,8,6);scene.add(key);
  const fill=new T.DirectionalLight(0xffffff,1.5);fill.position.set(-5,3,-4);scene.add(fill);
  const model=gltf.scene;scene.add(model);
  const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
  const scale=4/(Math.max(size.x,size.y,size.z)||1);model.scale.setScalar(scale);model.position.sub(center.multiplyScalar(scale));
  const fitted=new T.Box3().setFromObject(model),fittedSize=fitted.getSize(new T.Vector3()),target=fitted.getCenter(new T.Vector3());
  controls.target.copy(target);const distance=Math.max(fittedSize.x,fittedSize.y,fittedSize.z)*1.65;
  camera.position.copy(target.clone().add(new T.Vector3(distance*.9,distance*.55,distance*1.25)));camera.near=Math.max(.001,distance/1000);camera.far=distance*100;camera.updateProjectionMatrix();controls.minDistance=distance*.2;controls.maxDistance=distance*8;
  const nodes=[],meshes=[];
  model.traverse(node=>{nodes.push(node);if(node.isMesh){node.userData.gluefulOriginalPosition=node.position.clone();node.userData.gluefulOriginalVisible=node.visible;meshes.push(node);}});
  let activeMeshes=[],exploded=false,frame=0,originalCamera=camera.position.clone(),originalTarget=controls.target.clone();
  const materialCache=new Map();
  function resetExplode(){for(const mesh of meshes){if(mesh.userData.gluefulOriginalPosition)mesh.position.copy(mesh.userData.gluefulOriginalPosition);}exploded=false;explodeButton.textContent="Explode"; }
  function searchAssembly(value){
   resetExplode();const q=value.trim().toLowerCase();
   if(!q){for(const mesh of meshes)mesh.visible=mesh.userData.gluefulOriginalVisible;activeMeshes=[];explodeButton.hidden=true;return;}
   const roots=nodes.filter(node=>node.name&&node.name.toLowerCase().includes(q)&&node!==model);
   let matched=[];
   for(const root of roots){root.traverse(node=>{if(node.isMesh&&!matched.includes(node))matched.push(node);});}
   if(!matched.length)matched=meshes.filter(mesh=>mesh.name.toLowerCase().includes(q));
   if(!matched.length){for(const mesh of meshes)mesh.visible=false;activeMeshes=[];explodeButton.hidden=true;status.hidden=false;status.textContent="No matching CAD component";return;}
   status.hidden=true;const set=new Set(matched);for(const mesh of meshes)mesh.visible=set.has(mesh);
   activeMeshes=matched;explodeButton.hidden=matched.length<2;
   const box=new T.Box3();matched.forEach(mesh=>box.expandByObject(mesh));const c=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3()),d=Math.max(s.x,s.y,s.z)*2.2;
   controls.target.copy(c);camera.position.copy(c.clone().add(new T.Vector3(d*.9,d*.6,d*1.3)));camera.near=Math.max(.001,d/1000);camera.far=d*100;camera.updateProjectionMatrix();controls.update();
  }
  function toggleExplode(){
   if(!activeMeshes.length)return;
   exploded=!exploded;
   if(!exploded){resetExplode();return;}
   const box=new T.Box3();activeMeshes.forEach(mesh=>box.expandByObject(mesh));const center=box.getCenter(new T.Vector3());
   const plans=activeMeshes.map(mesh=>{mesh.updateWorldMatrix(true,false);const world=mesh.getWorldPosition(new T.Vector3()),dir=world.sub(center);if(dir.lengthSq()<1e-8)dir.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);dir.normalize();const parent=mesh.parent;const origin=parent.worldToLocal(mesh.getWorldPosition(new T.Vector3()));const shifted=parent.worldToLocal(mesh.getWorldPosition(new T.Vector3()).add(dir.multiplyScalar(Math.max(box.getSize(new T.Vector3()).length()*.16,.08))));return {mesh,offset:shifted.sub(origin)};});
   plans.forEach(({mesh,offset})=>mesh.position.copy(mesh.userData.gluefulOriginalPosition).add(offset));
   explodeButton.textContent="Assemble";
  }
  search.oninput=()=>searchAssembly(search.value);
  explodeButton.onclick=toggleExplode;
  resetButton.onclick=()=>{resetExplode();search.value="";searchAssembly("");camera.position.copy(originalCamera);controls.target.copy(originalTarget);controls.update();};
  const animate=()=>{frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);};animate();
  const resize=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);});resize.observe(host);
  vehicleViewerInstance={dispose(){cancelAnimationFrame(frame);resize.disconnect();renderer.dispose();controls.dispose();}};
 }catch(error){
  host.hidden=true;status.hidden=false;status.textContent="3D CAD FILE NOT AVAILABLE FOR THIS MODEL";
  console.info("No licensed model-specific CAD asset found:",assetUrl,error);
 }
}
function select(id){state.selected=id;renderParts();api?.select(id);$("selected-caption").textContent="Selected: "+(parts.find(p=>p[0]===id)?.[1]||id);}
function renderParts(){const query=String($("part-search")?.value||"").trim().toLowerCase();const visibleParts=parts.filter(p=>p.slice(1).join(" ").toLowerCase().includes(query));$("parts").innerHTML=visibleParts.map(p=>'<button class="part '+(state.selected===p[0]?"active":"")+'" data-part="'+p[0]+'"><i>'+ (p[0].startsWith("screw")?"⊙":"◇")+'</i><b>'+p[1]+'</b></button>').join("");document.querySelectorAll("[data-part]").forEach(b=>b.onclick=()=>select(b.dataset.part));const p=parts.find(p=>p[0]===state.selected)||parts[1];$("part-name").textContent=p[1];$("part-desc").textContent=p[3];$("part-count").textContent=visibleParts.length+" / "+parts.length+" PARTS";}
function initWorkshop(){
 $("vehicle-label").textContent=state.vehicle.toUpperCase();
 renderParts();
 if(api&&workshopVehicle!==state.vehicle){api.dispose?.();api=null;}
 if(api)api.explode(true);else create3d();
}
function renderGuide(){const s=steps[state.step];$("step-count").textContent="STEP "+String(state.step+1).padStart(2,"0")+" OF 06";$("step-percent").textContent=Math.round((state.step+1)/6*100)+"%";$("progress-fill").style.width=(state.step+1)/6*100+"%";$("step-kicker").textContent=s[0];$("step-title").textContent=s[1];$("step-desc").textContent=s[2];$("step-part").textContent=s[4];$("step-check").checked=state.done.has(state.step);$("previous").disabled=state.step===0;$("next").textContent=state.step===5?"Complete demo ✓":"Next step →";}
async function create3d(){
 const host=$("viewer");
 try{
  const T=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
  const {OrbitControls}=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js");
  const {GLTFLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js");
  const scene=new T.Scene();scene.background=new T.Color(0x142231);
  const camera=new T.PerspectiveCamera(38,host.clientWidth/host.clientHeight,.1,100);camera.position.set(5,4,6);
  const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(host.clientWidth,host.clientHeight);
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;host.prepend(renderer.domElement);
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.075;controls.minDistance=2.5;controls.maxDistance=10;controls.target.set(0,.6,0);
  scene.add(new T.HemisphereLight(0xd8edff,0x263443,2));
  const light=new T.DirectionalLight(0xffffff,3);light.position.set(4,7,5);scene.add(light);
  const rim=new T.DirectionalLight(0x58bfff,2);rim.position.set(-5,2,-4);scene.add(rim);
  const floor=new T.Mesh(new T.CircleGeometry(5,48),new T.MeshStandardMaterial({color:0x1a2a39,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.48;scene.add(floor);
  const grid=new T.GridHelper(8,24,0x40586c,0x2b4052);grid.position.y=-.46;scene.add(grid);
  const root=new T.Group();scene.add(root);
  const mats={case:new T.MeshStandardMaterial({color:0x30495d,metalness:.35,roughness:.48}),lid:new T.MeshStandardMaterial({color:0x4389b5,metalness:.25,roughness:.32}),filter:new T.MeshStandardMaterial({color:0xc5a56b,roughness:.8}),rubber:new T.MeshStandardMaterial({color:0x101a23,roughness:.9}),metal:new T.MeshStandardMaterial({color:0xb6c4cf,metalness:.9,roughness:.2})},objects={};
  function add(id,g,m,pos){const mesh=new T.Mesh(g,m.clone());mesh.position.set(...pos);mesh.userData.id=id;root.add(mesh);(objects[id]??=[]).push(mesh);return mesh;}
  const slug=state.vehicle.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const assetUrl="./models/"+slug+"/air-filter.glb";
  let loadedOemAsset=false;
  try{
   const gltf=await new GLTFLoader().loadAsync(assetUrl);
   const asset=gltf.scene;asset.name=asset.name||state.vehicle+" air filter assembly";
   asset.traverse(node=>{
    if(!node.isMesh)return;
    const raw=String(node.userData.gluefulPartId||node.name||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const aliases={housing:["housing","airbox","airbox-housing"],filter:["filter","air-filter","filter-element"],gasket:["gasket","seal"],lid:["lid","airbox-lid"]};
    let id=Object.keys(aliases).find(key=>aliases[key].includes(raw));
    const screw=raw.match(/^(?:screw|bolt|fastener)-?(\\d+)$/);if(screw)id="screw-"+screw[1];
    if(id){
     node.userData.id=id;
     (objects[id]??=[]).push(node);
     node.userData.gluefulAssembledPosition=node.position.toArray();
     if(Array.isArray(node.userData.gluefulExplodedPosition))node.userData.gluefulExplodedPosition=node.userData.gluefulExplodedPosition.slice(0,3);
     if(Array.isArray(node.userData.gluefulAssembledPosition))node.userData.gluefulAssembledPosition=node.userData.gluefulAssembledPosition.slice(0,3);
     if(Array.isArray(node.material))node.material=node.material.map(m=>m.clone());else if(node.material)node.material=node.material.clone();
    }
   });
   const bounds=new T.Box3().setFromObject(asset),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
   const maxAxis=Math.max(size.x,size.y,size.z)||1;asset.scale.multiplyScalar(3.6/maxAxis);asset.position.sub(center.multiplyScalar(3.6/maxAxis));asset.position.y-=new T.Box3().setFromObject(asset).min.y+.45;
   root.add(asset);loadedOemAsset=true;
   $("viewer-model-status").textContent="MODEL ASSET · "+state.vehicle.toUpperCase();
  }catch(assetError){
   console.info("No model-specific GLB found at",assetUrl,"— using labelled concept geometry.");
   $("viewer-model-status").textContent="CONCEPT GEOMETRY · NOT OEM CAD";
  }
  if(!loadedOemAsset){
   add("housing",new T.BoxGeometry(2.8,1.05,1.7),mats.case,[0,.4,0]);
   add("housing",new T.BoxGeometry(2.9,.08,1.8),mats.metal,[0,.95,0]);
   add("filter",new T.BoxGeometry(1.6,.28,1.05),mats.filter,[0,1.36,0]);
   for(let i=0;i<13;i++)add("filter",new T.BoxGeometry(.035,.3,1.08),mats.case,[-.72+i*.12,1.36,0]);
   add("gasket",new T.BoxGeometry(2.65,.07,1.55),mats.rubber,[0,1.75,0]);
   add("lid",new T.BoxGeometry(2.92,.18,1.8),mats.lid,[0,2.05,0]);
   const corners=[[-1.2,2.2,-.68],[1.2,2.2,-.68],[-1.2,2.2,.68],[1.2,2.2,.68]];
   corners.forEach((p,i)=>{const id="screw-"+(i+1);add(id,new T.CylinderGeometry(.05,.05,.3,16),mats.metal,[p[0],p[1]-.13,p[2]]);add(id,new T.CylinderGeometry(.105,.105,.07,20),mats.metal,p);});
  }
  const ray=new T.Raycaster(),pointer=new T.Vector2();
  function highlight(id){Object.entries(objects).forEach(([key,arr])=>arr.forEach(o=>{const materials=Array.isArray(o.material)?o.material:[o.material];materials.forEach(m=>{if(m?.emissive){m.emissive.set(key===id?0x145071:0);m.emissiveIntensity=key===id?.9:0;}});}));}
  function pick(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(root.children,true);if(hits.length&&hits[0].object.userData.id)select(hits[0].object.userData.id);}
  let down=null;renderer.domElement.addEventListener("pointerdown",e=>down=[e.clientX,e.clientY]);renderer.domElement.addEventListener("pointerup",e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6)pick(e);down=null;});
  function explode(on){
   if(loadedOemAsset){
    Object.values(objects).flat().forEach(o=>{const target=on?o.userData.gluefulExplodedPosition:o.userData.gluefulAssembledPosition;if(Array.isArray(target)&&target.length===3)o.position.set(...target);});
   }else{
    const positions=on?{lid:2.85,gasket:2.25,filter:1.68}:{lid:2.05,gasket:1.75,filter:1.36};
    ["lid","gasket","filter"].forEach(id=>objects[id].forEach(o=>o.position.y=positions[id]));
    for(let i=1;i<=4;i++)objects["screw-"+i]?.forEach(o=>o.position.y=on?3.05:2.08);
   }
   $("explode").classList.toggle("active",on);$("assemble").classList.toggle("active",!on);state.exploded=on;
  }
  let frame;function animate(){frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);}animate();
  const ro=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);});ro.observe(host);
  api={select:highlight,explode,dispose(){cancelAnimationFrame(frame);ro.disconnect();renderer.dispose();renderer.domElement.remove();},focus(){const obj=objects[state.selected]?.[0];if(!obj)return;const point=new T.Box3().setFromObject(obj).getCenter(new T.Vector3());controls.target.copy(point);camera.position.copy(point.clone().add(new T.Vector3(2,1.5,2.4)));},reset(){camera.position.set(5,4,6);controls.target.set(0,.6,0);}};
  workshopVehicle=state.vehicle;
  highlight(state.selected);explode(state.exploded);$("loading").style.display="none";
 }catch(err){console.warn("3D unavailable",err);$("loading").style.display="none";$("fallback").hidden=false;}
}
const openRepairsButton=$("open-repairs");if(openRepairsButton)openRepairsButton.onclick=()=>go("repair-options");
const catalogueSource="https://ajayenterprisesindia.com/wp-content/uploads/2025/06/Pulsar_F250___N250.pdf";
function initPartsCatalogue(){
 const isN250=state.brand==="Bajaj"&&state.vehicle.toLowerCase().includes("n250");
 $("catalogue-source-note").textContent=isN250?"Exploded diagrams from the Bajaj Pulsar F250 / N250 BS VI spare-parts catalogue (Rev. 08 Apr 2024).":"This catalogue is specifically for Bajaj Pulsar F250 / N250 BS VI. Do not use it as a parts reference for "+state.vehicle+".";
 document.querySelectorAll("#catalogue-assembly-list button").forEach(button=>button.disabled=!isN250);
 $("catalogue-pdf").hidden=!isN250;
 if(!isN250){$("catalogue-pdf").removeAttribute("src");$("catalogue-assembly-title").textContent="No verified catalogue for this model";$("catalogue-open-source").hidden=true;return;}
 $("catalogue-open-source").hidden=false;
}
const openCatalogueButton=$("open-2d-catalogue");if(openCatalogueButton)openCatalogueButton.onclick=()=>{initPartsCatalogue();go("parts-catalogue")};
document.querySelectorAll("#catalogue-assembly-list button").forEach(button=>button.onclick=()=>{
 const page=button.dataset.page,title=button.dataset.title;
 document.querySelectorAll("#catalogue-assembly-list button").forEach(x=>x.classList.toggle("active",x===button));
 $("catalogue-assembly-title").textContent=title;
 $("catalogue-pdf").src=catalogueSource+"#page="+page+"&view=FitH";
 $("catalogue-open-source").href=catalogueSource+"#page="+page;
});
$("change-bike").onclick=()=>{state.brand=brandCatalogue.find(b=>b.models.some(m=>state.vehicle.endsWith(m)))?.name||"Bajaj";chooseVehicle();go("vehicles")};document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));$("explode").onclick=()=>api?.explode(true);$("assemble").onclick=()=>api?.explode(false);$("focus").onclick=()=>api?.focus();$("reset-camera").onclick=()=>api?.reset();$("start-guide").onclick=()=>{state.step=0;go("guide")};$("show-part").onclick=()=>{state.selected=steps[state.step][3];go("workshop");api?.focus()};$("step-check").onchange=e=>{if(e.target.checked)state.done.add(state.step);else state.done.delete(state.step);};$("previous").onclick=()=>{state.step=Math.max(0,state.step-1);renderGuide()};$("next").onclick=()=>{if(state.step===5){$("done-bike").textContent=state.vehicle;$("done-count").textContent=state.done.size+" of 6";go("done")}else{state.step++;renderGuide()}};home();renderBrands();const partSearch=$("part-search");if(partSearch)partSearch.addEventListener("input",renderParts);const brandSearch=$("brand-search");if(brandSearch)brandSearch.addEventListener("input",()=>renderBrands(brandSearch.value));document.querySelectorAll("[data-vehicle-type]").forEach(button=>button.addEventListener("click",()=>{state.vehicleType=button.dataset.vehicleType;document.querySelectorAll("[data-vehicle-type]").forEach(x=>x.classList.toggle("active",x===button));const input=$("brand-search");if(input){input.value="";input.placeholder=state.vehicleType==="car"?"Search any car manufacturer…":"Search any motorcycle manufacturer…";}const title=document.querySelector(".m-section-heading h2");if(title)title.innerHTML=state.vehicleType==="car"?"Choose a <i>car manufacturer.</i>":"Choose a <i>motorcycle manufacturer.</i>";const note=document.querySelector(".m-section-note");if(note)note.textContent=state.vehicleType==="car"?"Browse popular car makers or search the global directory.":"Browse popular motorcycle makers or search the global directory.";renderBrands("");}));go("home");if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));