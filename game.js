import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const $ = id => document.getElementById(id);
const SAVE_KEY = "kristalClickerSaveV2";
const state = {
  coins:0, totalEarned:0, taps:0, power:1, income:0,
  pickaxe:0, drill:0, laser:0, reputation:0, level:1,
  ownedAssets:[], prestige:0, lifetimeTaps:0, missionClaims:[]
};
const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
if(saved) Object.assign(state,saved);
const prices = {pickaxe:25,drill:100,laser:500};
const pickaxes = [
  {name:"Tahta Kazma",icon:"🪵",desc:"Maceranın başladığı yer",base:1},
  {name:"Taş Kazma",icon:"🪨",desc:"Daha sağlam, daha hızlı",base:2},
  {name:"Demir Kazma",icon:"⛏️",desc:"Gerçek madencilik başlıyor",base:5},
  {name:"Altın Kazma",icon:"🥇",desc:"Değerli kristalleri kolayca kırar",base:12},
  {name:"Elmas Kazma",icon:"💎",desc:"Usta madencilerin tercihi",base:30},
  {name:"Kristal Kazma",icon:"🔱",desc:"Neredeyse durdurulamaz güç",base:75},
  {name:"Kozmik Kazma",icon:"🌌",desc:"Efsanevi madenci ekipmanı",base:200}
];
const assets = [
  {id:"hut",name:"Dağ Kulübesi",icon:"🛖",kind:"Ev",price:1200,rep:25,desc:"Kendi küçük maden evin."},
  {id:"car1",name:"İlk Araban",icon:"🚗",kind:"Araba",price:3500,rep:55,desc:"Şehirde ilk turunu at."},
  {id:"house1",name:"Modern Ev",icon:"🏡",kind:"Ev",price:9000,rep:120,desc:"Konforlu bir yaşam alanı."},
  {id:"car2",name:"Spor Araba",icon:"🏎️",kind:"Araba",price:25000,rep:250,desc:"Hızın ve başarının simgesi."},
  {id:"villa",name:"Lüks Villa",icon:"🏰",kind:"Ev",price:80000,rep:650,desc:"Madencilik servetinin göstergesi."},
  {id:"car3",name:"Süper Araba",icon:"🚀",kind:"Araba",price:180000,rep:1200,desc:"Şehrin en prestijli aracı."},
  {id:"mansion",name:"Kristal Malikâne",icon:"💎",kind:"Ev",price:600000,rep:3500,desc:"En büyük madenci üssü."}
];
const missions = [
  {id:"tap50",type:"taps",target:50,reward:100,label:"50 kez kristale dokun"},
  {id:"earn500",type:"earned",target:500,reward:250,label:"Toplam 500 kristal kazan"}
];

const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);
camera.position.set(0,1.2,7.5);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
$("scene").appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xaecbff,0x15152d,2.1));
const keyLight=new THREE.PointLight(0x70eaff,45,20);keyLight.position.set(3,4,4);scene.add(keyLight);
const purpleLight=new THREE.PointLight(0x8d5cff,30,18);purpleLight.position.set(-3,1,2);scene.add(purpleLight);
const crystal=new THREE.Group();scene.add(crystal);
const gem=new THREE.Mesh(new THREE.OctahedronGeometry(1.35,0),new THREE.MeshPhysicalMaterial({color:0x53d9ff,metalness:.28,roughness:.12,transmission:.12,thickness:1.4,clearcoat:1,emissive:0x073c78,emissiveIntensity:.55}));gem.castShadow=true;crystal.add(gem);
const inner=new THREE.Mesh(new THREE.OctahedronGeometry(.78,0),new THREE.MeshBasicMaterial({color:0x9df5ff,wireframe:true,transparent:true,opacity:.35}));inner.rotation.set(.4,.5,.2);crystal.add(inner);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05,.018,8,100),new THREE.MeshBasicMaterial({color:0x7a9dff,transparent:true,opacity:.55}));ring.rotation.x=Math.PI/2.5;ring.position.y=-.45;crystal.add(ring);
const floor=new THREE.Mesh(new THREE.CircleGeometry(2.4,64),new THREE.MeshBasicMaterial({color:0x273b78,transparent:true,opacity:.22}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.75;scene.add(floor);
const stars=new THREE.Group();scene.add(stars);
for(let i=0;i<45;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(Math.random()*.025+.008,8,8),new THREE.MeshBasicMaterial({color:0x9ccaff,transparent:true,opacity:Math.random()*.7+.2}));s.position.set((Math.random()-.5)*8,(Math.random()-.5)*5,(Math.random()-.5)*2-1);stars.add(s);}
function resize(){const w=$("scene").clientWidth,h=$("scene").clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe($("scene"));resize();

const multiplier=()=>1+state.prestige*.25;
function fmt(n){return Math.floor(n).toLocaleString("tr-TR");}
function currentPickaxe(){return pickaxes[Math.min(state.pickaxe,pickaxes.length-1)];}
function update(){
 $("coins").textContent=fmt(state.coins);$("power").textContent=fmt(state.power*multiplier());
 $("income").textContent=fmt(state.income*multiplier());$("taps").textContent=fmt(state.taps);
 $("reputation").textContent=fmt(state.reputation);$("level").textContent=state.level;
 $("netWorth").textContent=fmt(state.totalEarned);
 $("pickaxeName").textContent=currentPickaxe().name;$("pickaxeArt").textContent=currentPickaxe().icon;
 $("pickaxeDesc").textContent=currentPickaxe().desc;$("hitValue").textContent=fmt(state.power*multiplier());
 $("pickaxePrice").textContent=fmt(prices.pickaxe);$("drillPrice").textContent=fmt(prices.drill);$("laserPrice").textContent=fmt(prices.laser);
 $("pickaxeUpgradeName").textContent=state.pickaxe>=pickaxes.length-1?"Kazma ustalığı":(pickaxes[state.pickaxe+1]?.name+" satın al");
 $("pickaxeUpgradeDesc").textContent=state.pickaxe>=pickaxes.length-1?"Vuruş gücünü artır":"Daha güçlü kazma, daha fazla kristal";
 $("pickaxe").disabled=state.coins<prices.pickaxe;
 $("drill").disabled=state.coins<prices.drill;$("laser").disabled=state.coins<prices.laser;
 $("prestigeDesc").textContent="Gereken itibar: "+(500+state.prestige*500);
 $("prestigeBonus").textContent="x"+multiplier().toFixed(2);
 $("prestige").disabled=state.reputation<(500+state.prestige*500);
 renderAssets();renderMissions();
 localStorage.setItem(SAVE_KEY,JSON.stringify(state));
}
function addCoins(amount){const gain=Math.floor(amount*multiplier());state.coins+=gain;state.totalEarned+=gain;return gain;}
function floatText(text){const el=document.createElement("div");el.className="float-text";el.textContent=text;$("floaters").appendChild(el);setTimeout(()=>el.remove(),850);}
function tap(){const gain=addCoins(state.power);state.taps++;state.lifetimeTaps++;gem.scale.setScalar(.88);floatText("+"+fmt(gain)+" ◆");update();}
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
renderer.domElement.addEventListener("pointerdown",e=>{const r=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width)*2-1;pointer.y=-((e.clientY-r.top)/r.height)*2+1;raycaster.setFromCamera(pointer,camera);if(raycaster.intersectObject(gem).length)tap();});

function buy(type){
 if(state.coins<prices[type])return;state.coins-=prices[type];
 if(type==="pickaxe"){
   if(state.pickaxe<pickaxes.length-1){state.pickaxe++;state.power=pickaxes[state.pickaxe].base;}
   else state.power=Math.ceil(state.power*1.35);
   prices.pickaxe=Math.ceil(prices.pickaxe*2.15);
 } else if(type==="drill"){state.drill++;state.income+=Math.max(1,Math.floor(state.power*.12));prices.drill=Math.ceil(prices.drill*1.8);}
 else {state.laser++;state.power+=Math.max(5,Math.floor(state.power*.6));prices.laser=Math.ceil(prices.laser*2.2);}
 update();
}
$("pickaxe").addEventListener("click",()=>buy("pickaxe"));
$("drill").addEventListener("click",()=>buy("drill"));
$("laser").addEventListener("click",()=>buy("laser"));

function renderAssets(){
 const root=$("assetsList");root.innerHTML="";
 for(const a of assets){
  const owned=state.ownedAssets.includes(a.id);
  const row=document.createElement("div");row.className="asset-row";
  row.innerHTML=`<span class="asset-icon">${a.icon}</span><span class="asset-copy"><b>${a.name}</b><small>${a.kind} · +${a.rep} itibar · ${a.desc}</small></span>`;
  if(owned){const tag=document.createElement("span");tag.className="asset-owned";tag.textContent="SATIN ALINDI";row.appendChild(tag);}
  else{const btn=document.createElement("button");btn.className="asset-buy";btn.textContent=fmt(a.price)+" ◆";btn.disabled=state.coins<a.price;btn.addEventListener("click",()=>{if(state.coins<a.price)return;state.coins-=a.price;state.ownedAssets.push(a.id);state.reputation+=a.rep;state.level=1+Math.floor(state.reputation/100);floatText("+"+a.rep+" İTİBAR");update();});row.appendChild(btn);}
  root.appendChild(row);
 }
}
function renderMissions(){
 missions.forEach(m=>{
  const claimed=state.missionClaims.includes(m.id);
  const progress=m.type==="taps"?state.lifetimeTaps:state.totalEarned;
  const pct=Math.min(100,progress/m.target*100);
  $(m.id==="tap50"?"tapMissionText":"earnMissionText").textContent=claimed?"Tamamlandı · ödül alındı":m.label+" ("+fmt(Math.min(progress,m.target))+"/"+fmt(m.target)+")";
  $(m.id==="tap50"?"tapProgress":"earnProgress").style.width=pct+"%";
  const rewardEl=$(m.id==="tap50"?"tapReward":"earnReward");
  rewardEl.textContent=claimed?"✓":("+"+m.reward);
  const card=$(m.id==="tap50"?"tapMission":"earnMission");
  card.style.cursor=(!claimed&&progress>=m.target)?"pointer":"default";
  card.onclick=()=>{if(!claimed&&progress>=m.target){state.missionClaims.push(m.id);addCoins(m.reward);floatText("Görev ödülü +"+m.reward);update();}};
 });
}
$("prestige").addEventListener("click",()=>{
 const needed=500+state.prestige*500;if(state.reputation<needed)return;
 state.prestige++;state.coins=0;state.totalEarned=0;state.taps=0;state.power=1;state.income=0;state.pickaxe=0;state.drill=0;state.laser=0;
 state.ownedAssets=[];state.reputation=0;state.level=1;state.missionClaims=[];prices.pickaxe=25;prices.drill=100;prices.laser=500;
 floatText("PRESTİJ! Kalıcı bonus kazandın");update();
});
let last=performance.now();
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.1);last=now;crystal.rotation.y+=dt*.42;crystal.rotation.x=Math.sin(now*.0005)*.08;gem.scale.lerp(new THREE.Vector3(1,1,1),.16);ring.rotation.z+=dt*.18;stars.rotation.y+=dt*.015;renderer.render(scene,camera);}
requestAnimationFrame(animate);
setInterval(()=>{if(state.income){addCoins(state.income);update();}},1000);
update();
