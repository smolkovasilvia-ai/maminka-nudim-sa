/* číslo verzie: rovnaké ako v sw.js a README.txt */
const VERZIA=43;
/* ---------- Uložené údaje ---------- */
const LS="mamiNudimSa.v1";
let store={fav:[],liked:{},last:null,hidden:{},kids:[],diary:[],games:{},stars:0,seen:{},wear:"",sound:true,eggs:null,got:{},pos:{},day:{},color:"",wheel:[]};
try{const s=JSON.parse(localStorage.getItem(LS));if(s&&typeof s==="object")store=Object.assign(store,s)}catch(e){}
/* verzia 39 mala Meno, mesto, zviera, vec dvakrát */
try{store.fav=[...new Set(store.fav.map(x=>x==="menomesto"?"mesto":x))];for(const k of["liked","hidden","seen"])if(store[k]&&"menomesto"in store[k]){store[k].mesto=store[k].mesto||store[k].menomesto;delete store[k].menomesto}store.diary.forEach(d=>{if(d.aid==="menomesto")d.aid="mesto"})}catch(e){}
for(const [k,v] of Object.entries({fav:[],liked:{},hidden:{},kids:[],diary:[],games:{},seen:{},got:{},pos:{},day:{},trb:{}}))if(!store[k]||typeof store[k]!=="object")store[k]=v;
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(store))}catch(e){toast("Zariadenie nemá miesto na uloženie.")}};
snd.on=store.sound!==false;
/* kto už zbieral hviezdy, dostane vajíčka ako darček */
if(typeof store.eggs!=="number"){store.eggs=0;addEggs(Math.max(1,Math.min(store.stars||0,8)))}

poukStart();
const st={ages:[],place:"doma",time:null,mood:null,have:[],quiet:null,parent:null,kidSel:[]};
if(store.last)for(const k of Object.keys(st))if(store.last[k]!=null)st[k]=store.last[k];
if(!["spolu","samo"].includes(st.parent))st.parent=null;
if(st.place==="kaviaren")st.place="restauracia";
if(!PLACES.some(p=>p.k===st.place))st.place="doma";
st.kidSel=st.kidSel.filter(id=>store.kids.some(k=>k.id===id));
/* keď nie je vybraté žiadne dieťa, hľadáme pre všetky uložené deti */
const vyberVsetky=()=>{if(!st.kidSel.length)st.kidSel=store.kids.map(k=>k.id)};
vyberVsetky();
/* vek sa berie len z uložených detí */
if(!store.kids.length)st.ages=[];
const persist=()=>{store.last={...st};save()};
const byId=Object.fromEntries(ALL.map(x=>[x.id,x]));
const ill=x=>{const [c,d]=THEMES[THEME_OF[x.id]];return pic(c,d)};
const pic=(c,d)=>`<svg class="ill" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${c}"/><g fill="none" stroke="#2b2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
const plName=k=>(PLACES.find(p=>p.k===k)||{n:""}).n;

/* fotky do denníka: IndexedDB */
const foto={db:null,open(){return this.db||(this.db=new Promise((ok,no)=>{const r=indexedDB.open("nudi-foto",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}))},
  async run(m,fn){const d=await this.open();return new Promise((ok,no)=>{const r=fn(d.transaction("f",m).objectStore("f"));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})},
  put(k,v){return this.run("readwrite",s=>s.put(v,k))},get(k){return this.run("readonly",s=>s.get(k))},del(k){return this.run("readwrite",s=>s.delete(k))}};

/* ---------- Deti a vek ---------- */
const ageLabel=a=>a<1?"do 1 roka":a===1?"1 rok":a+(a<5?" roky":" rokov");
const groupOf=a=>a<1?0:a<3?1:a<6?2:a<9?3:4;
const ageOpts=v=>Array.from({length:13},(_,a)=>`<option value="${a}" ${a===v?"selected":""}>${ageLabel(a)}</option>`).join("");
/* staršie verzie ukladali dátum narodenia: necháme len vek a dátum zmažeme */
{let ch=false;for(const k of store.kids){if("born" in k){const b=new Date(k.born+"T12:00:00"),n=new Date();if(k.age==null)k.age=n.getFullYear()-b.getFullYear()-(n.getMonth()<b.getMonth()||(n.getMonth()===b.getMonth()&&n.getDate()<b.getDate())?1:0);delete k.born;ch=true}
  const a=Math.max(0,Math.min(12,Math.floor(+k.age)||0));if(a!==k.age){k.age=a;ch=true}}if(ch)save()}
$("kage").insertAdjacentHTML("beforeend",ageOpts(-1));
const selKids=()=>st.kidSel.map(id=>store.kids.find(k=>k.id===id)).filter(Boolean);
/* meno je nepovinné: dieťa bez mena voláme Dieťa, pri viacerých Dieťa 1, Dieťa 2 */
const menoD=k=>{if(k.name)return k.name;const b=store.kids.filter(z=>!z.name);return b.length>1?"Dieťa "+(b.indexOf(k)+1):"Dieťa"};
const names=()=>selKids().map(menoD);
const mena=()=>selKids().map(k=>k.name).filter(Boolean);
const joinA=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" a "+a[a.length-1];
function syncAges(){const s=selKids(),k=s.length?s:store.kids;if(k.length)st.ages=[...new Set(k.map(x=>groupOf(x.age)))].sort()}

/* ---------- Domov ---------- */
let allPlaces=false;
/* formulár dieťaťa: "" zatvorený, "new" nové dieťa, inak id upravovaného dieťaťa */
let kEdit="";
function openKid(id){
  const k=store.kids.find(k=>k.id===id);kEdit=k?id:"new";
  $("kname").value=k?k.name:"";$("kage").value=k?k.age:"";delete $("kdel").dataset.sure;
  renderHome();$("kform").scrollIntoView({behavior:"auto",block:"center"});$("kname").focus({preventScroll:true});
}
function saveKid(){
  const name=$("kname").value.trim(),v=$("kage").value;
  if(v===""){toast("Vyberte ešte vek dieťaťa.");$("kage").focus();return false}
  const k=store.kids.find(k=>k.id===kEdit);
  if(k){k.name=name;k.age=+v}
  else{const id="k"+Date.now().toString(36);store.kids.push({id,name,age:+v});st.kidSel.push(id)}
  kEdit="";$("kform").reset();renderHome();persist();mood($("homeNudi"),"jump",700);return true;
}
/* vyplnené, ale neuložené nové dieťa uložíme aj pri ťuknutí na hľadanie hry */
const dopisane=()=>(kEdit==="new"||!store.kids.length)&&$("kage").value!==""&&saveKid();
function renderDeti(){
  const K=store.kids,n=K.length;
  $("detiH").textContent=n?"Moje deti":"Kto sa nudí?";
  $("klist").innerHTML=K.map(k=>k.id===kEdit?"":`<div class="dieta"><p><b>${esc(menoD(k))}</b><span>${ageLabel(k.age)}</span></p><button type="button" class="act" data-editkid="${esc(k.id)}" aria-label="Upraviť: ${esc(menoD(k))}">Upraviť</button></div>`).join("");
  const uprava=n>0&&kEdit!=="new";
  $("kform").hidden=n>0&&!kEdit;$("kformH").hidden=!n;$("kformH").textContent=uprava?"Upraviť dieťa":"Ďalšie dieťa";
  $("ksave").textContent=uprava?"Uložiť zmeny":"Uložiť dieťa";$("kcancel").hidden=!n;$("kdel").hidden=!uprava;
  $("kdel").textContent=$("kdel").dataset.sure?"Naozaj vymazať?":"Vymazať";
  $("who").innerHTML=n&&!kEdit?`<button type="button" class="link" id="addKid">+ Pridať ďalšie dieťa</button>`:"";
  /* výber detí má zmysel až od dvoch */
  $("preKoho").hidden=n<2;
  $("kchk").innerHTML=n<2?"":`<label class="all"><input type="checkbox" value="" ${st.kidSel.length===n?"checked":""}><b>Všetky spolu</b></label>`+K.map(k=>`<label><input type="checkbox" value="${esc(k.id)}" ${st.kidSel.includes(k.id)?"checked":""}><p><b>${esc(menoD(k))}</b><span>${ageLabel(k.age)}</span></p></label>`).join("");
  if(n>1)$("kchk").querySelector("input").indeterminate=st.kidSel.length>0&&st.kidSel.length<n;
}
function renderHome(){
  syncAges();
  const n=mena();
  $("hello").textContent=n.length&&n.length===selKids().length?`${joinA(n)} sa ${n.length>1?"nudia":"nudí"}? Ja mám plán!`:st.ages.length?"Nuda? Ja mám plán!":"Ahoj, som Nudi! Kto sa u vás nudí?";
  renderDeti();
  const base=["doma","vonku","auto","energia","restauracia","spanie"];if(!base.includes(st.place))base[5]=st.place;
  const ps=allPlaces?PLACES:base.map(k=>PLACES.find(p=>p.k===k));
  $("places").innerHTML=ps.map(p=>`<button type="button" data-p="${p.k}" aria-pressed="${st.place===p.k}"><svg viewBox="0 0 24 24" aria-hidden="true">${p.i}</svg>${p.k==="energia"?"Vybiť energiu":p.n}</button>`).join("")+`<button type="button" class="moreP" id="moreP">${allPlaces?"Menej miest":"Ďalšie miesta"}</button>`;
  document.querySelectorAll("#more [data-f]").forEach(el=>{const f=el.dataset.f;el.innerHTML=F[f].map(([v,l])=>`<button type="button" class="chip" data-v="${v}" aria-pressed="${f==="have"?st.have.includes(v):st[f]===v}">${l}</button>`).join("")});
  $("ako").innerHTML=F.parent.map(([v,l,s])=>`<button type="button" data-v="${v}" aria-pressed="${(st.parent||"")===v}"><b>${l}</b><small>${s}</small></button>`).join("");
  const fn=[st.time,st.mood,st.quiet].filter(Boolean).length+(st.have.length?1:0);
  $("more").firstElementChild.textContent="Spresniť výber"+(fn?` (${fn})`:"");
  const se=INSEASON.filter(x=>!store.hidden[x.id]&&(!st.ages.length||st.ages.some(a=>x.a.includes(a))));
  $("season").innerHTML=se.length?`<h2>Sezónne aktivity: ${SEASON_NAME[MONTH]}</h2><p class="hint">Tieto nápady sa menia podľa ročného obdobia.</p><div class="sez">${se.map(x=>`<button type="button" data-sez="${x.id}">${ill(x)}<b>${x.n}</b></button>`).join("")}</div>`:"";
}
$("who").addEventListener("click",e=>{if(e.target.closest("#addKid"))openKid("new")});
$("klist").addEventListener("click",e=>{const b=e.target.closest("[data-editkid]");if(b)openKid(b.dataset.editkid)});
$("kform").addEventListener("submit",e=>{e.preventDefault();if(saveKid()){document.activeElement.blur();toast("Uložené.")}});
$("kcancel").addEventListener("click",()=>{kEdit="";$("kform").reset();renderHome()});
$("kdel").addEventListener("click",()=>{
  if(!$("kdel").dataset.sure){$("kdel").dataset.sure=1;return renderDeti()}
  store.kids=store.kids.filter(k=>k.id!==kEdit);st.kidSel=st.kidSel.filter(x=>x!==kEdit);vyberVsetky();if(!store.kids.length)st.ages=[];
  kEdit="";$("kform").reset();renderHome();persist();toast("Vymazané. Hviezdy a nálepky ostali.");
});
$("kchk").addEventListener("change",e=>{
  const id=e.target.value,all=store.kids.map(k=>k.id);
  st.kidSel=id?all.filter(x=>x===id?e.target.checked:st.kidSel.includes(x)):st.kidSel.length===all.length?[]:all;
  sfx.tap();mood($("homeNudi"),"jump",700);renderHome();persist();
  [...$("kchk").querySelectorAll("input")].find(i=>i.value===id).focus({preventScroll:true});
});
$("places").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.id==="moreP")allPlaces=!allPlaces;else{st.place=b.dataset.p;allPlaces=false;sfx.tap()}renderHome();persist()});
$("more").addEventListener("click",e=>{
  const b=e.target.closest(".chip");if(!b)return;const f=b.parentElement.dataset.f;let v=b.dataset.v;if(f==="time"||f==="quiet")v=+v;
  if(f==="have"){if(v==="nic")st.have=st.have.includes("nic")?[]:["nic"];else{st.have=st.have.filter(x=>x!=="nic");st.have=st.have.includes(v)?st.have.filter(x=>x!==v):[...st.have,v]}}else st[f]=st[f]===v?null:v;
  renderHome();persist();
});
$("ako").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;st.parent=b.dataset.v||null;sfx.tap();renderHome();persist();$("ako").querySelector("[aria-pressed=true]").focus({preventScroll:true})});
$("season").addEventListener("click",e=>{const b=e.target.closest("[data-sez]");if(b)openDeck([byId[b.dataset.sez],...shuffle(INSEASON.filter(x=>x.id!==b.dataset.sez&&!store.hidden[x.id]))],"")});
function needAge(){
  dopisane();
  const zle=store.kids.length?!st.kidSel.length:!st.ages.length;if(!zle)return false;
  toast(store.kids.length?"Zaškrtnite aspoň jedno dieťa.":"Najprv vyberte vek dieťaťa.");
  $(store.kids.length?"preKoho":"deti").scrollIntoView({behavior:calmMotion()?"auto":"smooth",block:"center"});return true;
}
$("go").addEventListener("click",()=>{if(needAge())return;ac();const r=pick({});openDeck(r.list,r.note)});


/* ---------- Výber nápadov ---------- */
const HOMEP=["doma","energia","chore","navsteva","spanie","kupanie"];
const bucket=t=>t<=7?5:t<=20?15:30;
function score(x){
  let s=Math.random()*2.4;
  if(st.time)s+=bucket(x.t)===st.time?2:bucket(x.t)<st.time?.8:-1.5;
  if(st.mood&&x.m===st.mood)s+=2.2;
  if(st.have.length){const need=x.g.filter(g=>g!=="nic"&&!(g==="dom"&&HOMEP.includes(st.place)));s+=need.every(g=>st.have.includes(g))?(need.length?1.5:2):-3}
  if(x.sez)s+=.8;
  s+=Math.max(-2,Math.min(store.liked[x.id]||0,3))*.4;
  const seen=store.seen[x.id];if(seen){const h=(Date.now()-seen)/36e5;s-=h<24?4:h<96?2:0}
  return s;
}
function pick(o){
  const base=POOL.filter(x=>!store.hidden[x.id]&&x.p.includes(st.place)),notes=[];
  let c=base.filter(x=>st.ages.every(a=>x.a.includes(a)));
  if(c.length<3&&st.ages.length>1){c=base.filter(x=>st.ages.some(a=>x.a.includes(a)));notes.push("Spoločných hier je tu málo, pridali sme aj hry pre jedno z detí.")}
  if(st.quiet){const q=c.filter(x=>x.q);if(q.length)c=q}
  /* spolu alebo samo: vhodné hry idú prvé; ak ich je málo, za nimi sú ostatné. Koleso ide zo všetkých. */
  let prve=()=>0;
  if(st.parent&&!o.vsetky){
    const samo=st.parent==="samo",baby=samo&&st.ages.includes(0),len=baby&&st.ages.length===1,q=c.filter(x=>len?x.m==="calm"||x.r==="samo":x.r===st.parent);
    if(baby)notes.push(len?"Bábätko potrebuje vašu blízkosť stále, preto sú tu pokojné hry, pri ktorých si aj vy oddýchnete.":"Bábätko potrebuje vašu blízkosť stále, aj keď sa staršie dieťa hrá samo.");
    if(q.length>=3)c=q;
    else{prve=x=>q.includes(x)?0:1;if(!len&&c.length>q.length)notes.push(samo?(q.length?"Hier, ktoré tu dieťa zvládne samo, je málo. Za nimi sú aj spoločné.":"Na tomto mieste nemáme hry, ktoré dieťa zvládne samo. Tu sú tie spoločné."):(q.length?"Spoločných hier je tu málo. Za nimi sú aj tie, ktoré dieťa zvládne samo.":"Na tomto mieste nemáme spoločné hry. Tu sú tie, ktoré dieťa zvládne samo."))}
    if(samo&&q.length>=3&&!baby)notes.push(st.ages.includes(1)?"Batoľa sa pri hrách zabaví popri vás. Majte ho stále na očiach.":"Dieťa sa zabaví samo, vy buďte v dosluchu.");
  }
  return {list:c.map(x=>({x,p:prve(x),s:score(x)})).sort((a,b)=>a.p-b.p||b.s-a.s).map(o=>o.x),note:notes.join(" ")};
}
/* starší text rozdelí na kroky po vetách, vety v úvodzovkách drží pokope */
function steps(x){
  if(x.k)return x.k;
  const out=[];let cur="",q=0;const h=x.how;
  for(let i=0;i<h.length;i++){const c=h[i];cur+=c;if(c==="„")q++;if(c==="“"||c==="”")q=Math.max(0,q-1);
    if(!q&&/[.!?…“]/.test(c)&&(c!=="“"||/[.!?…]/.test(h[i-1]))&&(i===h.length-1||(h[i+1]===" "&&/[A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ„]/.test(h[i+2]||"")))){out.push(cur.trim());cur=""}}
  if(cur.trim())out.push(cur.trim());
  const r=[];for(const s of out){if(r.length&&(s.length<34||r[r.length-1].length<34))r[r.length-1]+=" "+s;else r.push(s)}
  return r;
}
function own(t){const n=mena();return n.length?t.replace(/(^|[^\p{L}])(Ema|Lucka)(?!\p{L})/gu,(m,a)=>a+n[0]):t}
/* pozor pri hre + pozor pre zvolené miesto */
const pozor=x=>{const m=x.p.includes(st.place)&&MIESTO_POZOR[st.place];return [x.w,m&&!(x.w||"").includes(m)?m:""].filter(Boolean).join(" ")};
const plain=x=>`${x.n}\n\n${steps(x).map((s,i)=>`${i+1}. ${own(s)}`).join("\n")}\n\nPrečo to funguje: ${x.why}${x.v?`\n\nInak: ${x.v}`:""}${pozor(x)?`\n\nPozor: ${pozor(x)}`:""}`;
const tags=x=>`<div class="tags"><span>${x.t>=60?"hodina a viac":x.t+" min"}</span><span>${x.need==="nič"?"nič netreba":x.need}</span><span>${x.r==="spolu"?"hráte sa spolu":x.a[0]<2?"hrá sa popri vás":"zvládne samo"}</span>${x.od&&(st.ages.includes(0)||!st.ages.length)?`<span>bábätko: ${OD[x.od]}</span>`:""}</div>`;

/* ---------- Okno cez celú obrazovku ---------- */
let overEnd=null,overBack=null,lastFocus=null;
function openOver(cls,html,end,label){
  if(overEnd)overEnd();overEnd=end||null;
  if($("over").hidden)lastFocus=document.activeElement;
  $("over").hidden=false;$("over").className="over "+cls;$("over").setAttribute("aria-label",label||"Hra");$("overB").className="obody";$("overB").removeAttribute("style");$("overB").innerHTML=html;$("over").scrollTop=0;
  document.body.classList.add("lock");document.querySelector("main").inert=true;$("tabs").inert=true;$("overX").focus({preventScroll:true});
}
function closeOver(){
  if(overEnd)overEnd();overEnd=null;$("over").hidden=true;$("overB").innerHTML="";document.body.classList.remove("lock");document.querySelector("main").inert=false;$("tabs").inert=false;
  renderAll();if(lastFocus&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});
}
$("overX").addEventListener("click",()=>{if(overBack){const f=overBack;overBack=null;f()}else closeOver()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("over").hidden)$("overX").click()});

/* ---------- Kopa kariet ---------- */
let deck={list:[],i:0,note:""};
function openDeck(list,note){
  if(!list.length){toast("Pre túto kombináciu nemáme nápad. Skúste iné miesto.");return}
  deck={list,i:0,note};drawDeck();
}
function drawDeck(){
  overBack=null;const x=deck.list[deck.i];store.seen[x.id]=Date.now();save();
  const fav=store.fav.includes(x.id);
  openOver("deck",`${deck.note?`<p class="note">${esc(deck.note)}</p>`:""}
  <div class="pile"><article class="card" id="card"><div class="art" style="background:${THEMES[THEME_OF[x.id]][0]}">${ill(x)}<span class="stamp yes">Hráme!</span><span class="stamp nope">Iné</span></div>
  <div class="cbody"><h2>${x.n}</h2>${tags(x)}<p class="lead">${esc(own(steps(x)[0]))}</p>${pozor(x)?`<p class="warn">Pozor: ${pozor(x)}</p>`:""}
  <details><summary>Prečo to funguje</summary><p>${x.why}</p></details></div></article></div>
  <div class="dbtn"><button type="button" class="round" id="dNext"><svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 0112-5l2 2M19 4v5h-5M19 12a7 7 0 01-12 5l-2-2M5 20v-5h5"/></svg>Iné</button><button type="button" class="cta" id="dPlay">Hráme sa!</button><button type="button" class="round ${fav?"on":""}" id="dFav" aria-pressed="${fav}"><svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9.500A4.200 4.200 0 0112 7a4.200 4.200 0 018 2.500C20 15 12 20 12 20z"/></svg>Uložiť</button></div>
  <details class="opts"><summary>Ďalšie možnosti</summary><div class="chips"><button type="button" class="act" id="dPrev" ${deck.i?"":"disabled"}>Predošlá karta</button><button type="button" class="act" id="dCopy">Poslať alebo kopírovať</button><button type="button" class="act" data-hide="known">Už poznáme</button><button type="button" class="act" data-hide="bored">Nebaví nás</button></div></details>`,null,"Nápad na hru");
  const card=$("card");let sx=0,sy=0,dx=0,drag=false;
  card.onpointerdown=e=>{if(e.target.closest("summary,button"))return;sx=e.clientX;sy=e.clientY;dx=0;drag=true;card.style.transition="none"};
  card.onpointermove=e=>{if(!drag)return;dx=e.clientX-sx;if(Math.abs(dx)<8)return;if(!card.hasPointerCapture(e.pointerId))card.setPointerCapture(e.pointerId);card.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;card.style.setProperty("--y",Math.max(0,Math.min(1,dx/90)));card.style.setProperty("--n",Math.max(0,Math.min(1,-dx/90)))};
  const up=e=>{if(!drag)return;drag=false;card.style.transition="";if(e.type==="pointerup"&&dx>95)return startPlay(x);if(e.type==="pointerup"&&dx<-95)return next();card.style.transform="";card.style.setProperty("--y",0);card.style.setProperty("--n",0)};
  card.onpointerup=up;card.onpointercancel=up;
  let busy=false;
  const next=()=>{if(busy)return;busy=true;sfx.pop();card.style.transform="translateX(-130%) rotate(-18deg)";setTimeout(()=>{if($("card")!==card)return;if(++deck.i>=deck.list.length){deck.i=0;if(deck.list.length>1)toast("To boli všetky nápady, ideme od začiatku.")}drawDeck()},calmMotion()?0:190)};
  $("dNext").onclick=next;$("dPlay").onclick=()=>startPlay(x);
  $("dPrev").onclick=()=>{deck.i--;drawDeck()};
  $("dFav").onclick=()=>{const on=store.fav.includes(x.id);store.fav=on?store.fav.filter(z=>z!==x.id):[...store.fav,x.id];save();$("dFav").classList.toggle("on",!on);$("dFav").setAttribute("aria-pressed",!on);toast(on?"Odobraté z obľúbených.":"Uložené. Nájdete to v menu, Obľúbené hry.")};
  $("dCopy").onclick=()=>shareText(plain(x));
  $("overB").querySelectorAll("[data-hide]").forEach(b=>b.onclick=()=>{store.hidden[x.id]=b.dataset.hide;save();toast("Skryté. Vrátiť sa dá v menu, Skryté hry.");deck.list.splice(deck.i,1);if(!deck.list.length)return closeOver();deck.i%=deck.list.length;drawDeck()});
}
function shareText(t){
  t+="\n\nMami, nudím sa: https://smolkovasilvia-ai.github.io/maminka-nudim-sa/";
  const copy=()=>{try{navigator.clipboard.writeText(t).then(()=>toast("Skopírované. Vložte to do správy."),()=>toast("Kopírovanie tu nie je povolené."))}catch(e){toast("Kopírovanie tu nie je povolené.")}};
  if(navigator.share)navigator.share({text:t}).catch(e=>{if(e.name!=="AbortError")copy()});else copy();
}

/* ---------- Koleso šťastia ---------- */
const wheelOut=id=>{if(!store.wheel.includes(id))store.wheel.push(id)};
function openWheel(){
  overBack=null;
  let list=st.ages.length?pick({vsetky:true}).list:shuffle(POOL.filter(x=>x.p.includes(st.place)&&x.a.includes(2)&&!store.hidden[x.id]));
  if(!list.length){toast("Tu nemáme čo losovať. Skúste iné miesto.");return}
  /* vytočené a dohraté hry sa nevrátia, kým sa neminú všetky ostatné */
  const full=list;let left=full.filter(x=>!store.wheel.includes(x.id));
  const again=()=>{const s=new Set(full.map(x=>x.id));store.wheel=store.wheel.filter(k=>!s.has(k));save();left=full.slice();toast("Všetky hry ste už vytočili! Začíname odznova.")};
  if(!left.length)again();
  /* najprv rôzne druhy hier, aby bolo koleso pestré */
  const seen=new Set(),a=[],b=[];for(const x of left){const t=THEME_OF[x.id];(seen.has(t)?b:a).push(x);seen.add(t)}
  let it=[...a,...b].slice(0,8),n,A,won=-1;
  const pt=(r,d)=>{const q=(d-90)*Math.PI/180;return [200+r*Math.cos(q),200+r*Math.sin(q)]};
  const cols=["#ffd23f","#ff9f8e","#9fe3cc","#c7b8f5","#a9d8ff","#ffb86b","#f6a5c8","#c9e77f"];
  const slice=(x,i)=>{const [x1,y1]=pt(188,i*A-A/2),[x2,y2]=pt(188,i*A+A/2);return n===1?`<circle cx="200" cy="200" r="188" fill="${cols[0]}"/>`:`<path d="M200 200L${x1} ${y1}A188 188 0 0 1 ${x2} ${y2}z" fill="${cols[i]}" stroke="#fff" stroke-width="5"/>`};
  let spin=false,rot=0,T=0,last=0,am=0;
  openOver("wheelv",`<h2 class="big" id="wq">Zatoč kolesom!</h2><div class="wheelw"><i class="pin"></i><div id="wheel" role="img" aria-label="Koleso s hrami"></div><div class="hub" id="wHub"></div></div><button type="button" class="cta" id="wGo">Zatočiť</button><button type="button" class="act" id="wShake">Zapnúť zatrasenie mobilom</button><div id="wRes"></div>`,()=>{clearInterval(T);clearTimeout(last);removeEventListener("devicemotion",shake)},"Koleso šťastia");
  /* koleso sa točí, obrázky sa zároveň točia naopak, takže stoja stále rovno */
  const turn=ms=>{const t=ms?`transform ${ms}ms cubic-bezier(.12,.75,.12,1)`:"none";$("wheel").style.transition=t;$("wheel").style.transform=`rotate(${rot}deg)`;$("wheel").querySelectorAll("span").forEach(e=>{e.style.transition=t;e.style.transform=`translate(-50%,-50%) rotate(${-rot}deg)`})};
  const draw=()=>{n=it.length;A=360/n;$("wheel").innerHTML=`<svg viewBox="0 0 400 400" aria-hidden="true">${it.map(slice).join("")}</svg>`+it.map((x,i)=>{const [x1,y1]=pt(132,i*A);return `<span style="left:${x1/4}%;top:${y1/4}%">${EMO[x.id]}</span>`}).join("");turn(0)};
  draw();
  /* na miesto vytočenej hry príde nová; keď už nie je aká, koleso sa zmenší */
  const swap=()=>{
    if(won<0)return;
    const on=new Set(it.map(x=>x.id)),rest=left.filter(x=>!on.has(x.id)&&!store.wheel.includes(x.id));
    if(rest.length)it[won]=rest[0];else{it.splice(won,1);rot=0;if(!it.length){again();it=left.slice(0,8)}}
    won=-1;draw();
  };
  const go=()=>{
    if(spin)return;spin=true;ac();swap();void $("wheel").offsetWidth;$("wRes").innerHTML="";$("wHub").textContent="";$("wGo").disabled=true;$("wq").textContent="Točí sa…";
    const i=rnd(n),cur=((rot%360)+360)%360,goal=(360-i*A)%360;rot+=360*5+((goal-cur+360)%360)+(Math.random()-.5)*Math.min(A,60)*.5;
    const ms=calmMotion()?300:4200;turn(ms);
    T=setInterval(sfx.tick,160);setTimeout(()=>clearInterval(T),ms*.6);
    last=setTimeout(()=>{const x=it[i];won=i;wheelOut(x.id);save();spin=false;$("wGo").disabled=false;$("wGo").textContent="Zatočiť znova";$("wq").textContent=x.n+"!";$("wHub").textContent=EMO[x.id];sfx.win();confetti();
      $("wRes").innerHTML=`<div class="res"><span class="emo">${EMO[x.id]}</span><div><b>${x.n}</b>${tags(x)}</div><button type="button" class="cta" id="wPlay">Hráme sa!</button></div>`;$("wPlay").onclick=()=>startPlay(x);$("wPlay").scrollIntoView({behavior:"smooth",block:"nearest"})},ms+80);
  };
  function shake(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;const m=Math.hypot(a.x,a.y,a.z);if(am&&Math.abs(m-am)>13)go();am=m}
  $("wGo").onclick=go;$("wheel").onclick=go;
  const D=window.DeviceMotionEvent;$("wShake").hidden=!D||!matchMedia("(pointer:coarse)").matches;
  $("wShake").onclick=async()=>{try{if(D.requestPermission&&await D.requestPermission()!=="granted")throw 0;addEventListener("devicemotion",shake);$("wShake").hidden=true;toast("Teraz mobilom poriadne zatraste!")}catch(e){toast("Zatrasenie tu nie je povolené. Ťuknite na koleso.")}};
}

/* ---------- Režim hry krok za krokom ---------- */
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
function startPlay(x){
  const list=[...(x.need!=="nič"||pozor(x)?[{h:"Pripravte si",t:x.need==="nič"?"Nepotrebujete nič.":x.need[0].toUpperCase()+x.need.slice(1)+".",w:pozor(x)}]:[]),...steps(x).map((t,i)=>({h:"Krok "+(i+1),t:own(t)})),...(x.v?[{h:"A ešte inak",t:x.v}]:[])];
  let i=0,wake=null,stopTool=()=>{};
  try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(w=>{wake=w;if(gone)w.release()},()=>{})}catch(e){}
  let gone=false;
  const end=()=>{gone=true;stopTool();if(wake)wake.release().catch(()=>{});};
  openOver("play",`<div class="ptop"><div class="gn sm" id="pn"></div><h2>${x.n}</h2></div><div class="prog" id="pp"></div><div id="ps" aria-live="polite"></div>
  <div class="dbtn"><button type="button" class="act" id="pB">Späť</button><button type="button" class="cta" id="pF">Ďalej</button></div>
  ${KLASIKA_K[x.id]?`<button type="button" class="act on kmob" id="pK">${KLASIKA_K[x.id].e} Zahrať si celú verziu hry</button>`:""}${naradieHTML(x)}`,end,"Hráme: "+x.n);
  mountNudi($("pn"),store.wear);
  const draw=()=>{const s=list[i];$("pp").innerHTML=list.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("");
    $("ps").innerHTML=`<p class="sh">${s.h}</p><p class="st">${esc(s.t)}</p>${s.w?`<p class="warn">Pozor: ${s.w}</p>`:""}`;
    $("pB").style.visibility=i?"":"hidden";$("pF").textContent=i===list.length-1?"Dohrali sme!":"Ďalej"};
  $("pB").onclick=()=>{i--;draw()};
  $("pF").onclick=()=>{if(i===list.length-1)return finish(x);i++;sfx.tap();mood($("pn"),"jump",600);draw()};
  stopTool=naradie(x);if($("pK"))$("pK").onclick=()=>playGame(KLASIKA_K[x.id]);
  draw();
}
function addStars(n){
  const was=OUTFITS.filter(o=>o.s<=store.stars).length;store.stars+=n;
  const got=OUTFITS.filter(o=>o.s<=store.stars);return got.length>was?got[got.length-1]:null;
}
function finish(x){
  const id=Date.now().toString(36)+rnd(1e6).toString(36),entry={id,aid:x.id,ts:Date.now(),who:joinA(mena()),place:st.place,r:0,note:"",ph:false};
  store.diary.unshift(entry);wheelOut(x.id);const o=addStars(2),eg=addEggs(3);save();
  overBack=null;
  openOver("done",`<div class="gn" id="fn" data-base="happy"></div><h2 class="big">Hurá, dohrali ste!</h2><p class="plus">+2 hviezdy</p>${novyOdz(pocetNaozaj(kdeOdz(st.place)))}${eggBtn(eg)}${unlock(o)}
  <h3>Ako to dieťa bavilo?</h3><div class="react"><button type="button" data-r="3">Super!</button><button type="button" data-r="2">Dobré</button><button type="button" data-r="1">Nič moc</button></div>
  <label class="fl">Spomienka<input id="fNote" maxlength="140" placeholder="Čo vás rozosmialo?" autocomplete="off"></label>
  <label class="act file">Pridať fotku<input type="file" id="fPh" accept="image/*"></label><p class="hint" id="fMsg">Fotka ostane len v tomto zariadení.</p>
  <button type="button" class="cta" id="fEnd">Uložiť do denníka</button><button type="button" class="act" id="fMore">Ešte jednu hru</button>`,()=>{entry.note=$("fNote").value.trim();save()},"Hotovo");
  mountNudi($("fn"),store.wear);mood($("fn"),"dance",2600);bindUnlock(o,$("fn"));sfx.win();oslava();
  $("overB").querySelector(".react").onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;const r=+b.dataset.r,v=z=>z===3?1:z===1?-1:0;store.liked[x.id]=(store.liked[x.id]||0)-v(entry.r)+v(r);entry.r=r;save();b.parentElement.querySelectorAll("button").forEach(z=>z.setAttribute("aria-pressed",z===b));sfx.tap();mood($("fn"),r===1?"sleepy":"jump",900)};
  $("fPh").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=await shrink(f);await foto.put(id,b);entry.ph=true;save();$("fMsg").textContent="Fotka je v denníku."}catch(err){$("fMsg").textContent="Fotku sa nepodarilo uložiť."}};
  $("fEnd").onclick=()=>{closeOver();toast("Uložené v denníku.")};
  $("fMore").onclick=()=>{if(!st.ages.length)return openWheel();const r=pick({});openDeck(r.list,r.note)};
}
const eggText=e=>e===1?"Čaká na teba ešte 1 vajíčko!":e<5?`Čakajú na teba ešte ${e} vajíčka!`:`Čaká na teba ešte ${e} vajíčok!`;
const eggBtn=n=>store.eggs?`<button type="button" class="eggw" data-egg>${eggSVG(SVETY.find(w=>!cely(w))||SVETY[store.eggs%SVETY.length],0,store.eggs%6)}<b>${n>1?"Máš tri nové čarovné vajíčka!":n?"Máš čarovné vajíčko!":eggText(store.eggs)}<small>Ťukni a otvor</small></b></button>`:"";
for(const k of["overB","homeEgg","eggs"])$(k).addEventListener("click",e=>{if(e.target.closest("[data-egg]"))openEgg()});
const unlock=o=>o?`<div class="unl"><b>Nové oblečenie: ${o.n}</b><button type="button" class="act on" id="uW">Obliecť Nudiho</button></div>`:"";
function bindUnlock(o,el){if(o)$("uW").onclick=()=>{if(!naSebe(store.wear).includes(o))store.wear=oblec(store.wear,o.k);save();mountNudi(el,store.wear);mood(el,"jump",700);sfx.giggle();$("uW").textContent="Oblečené!"}}
function shrink(f){return new Promise((ok,no)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.8))};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u})}

/* ---------- Svet pre deti ---------- */
const HVIEZDA='<svg class="hvi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z" fill="#ffc21a" stroke="#d98f00" stroke-width="1.500" stroke-linejoin="round"/></svg>';
const hv=n=>n===1?"hviezda":n>1&&n<5?"hviezdy":"hviezd";
const SAYS=["Hihi, to šteklí!","Ešte, ešte!","Poď sa hrať!","Ja som Nudi!","Mám ťa rád!","Čo dnes vymyslíme?","Kto mi zjedol koláčik?","Hop!"];
let kidT=0;
function sleepyLater(){clearTimeout(kidT);kidT=setTimeout(()=>{if(!$("kidsv").hidden&&$("over").hidden){mood($("kidNudi"),"sleepy");$("kidHello").textContent="Zzz… zobuď ma!"}},16000)}
/* diamant: 0 bronzový, 1 strieborný, 2 zlatý; nezískaný je len obrys */
const diam=(i,ok)=>{const c=[["#d08a4e","#f0b985","#a3622b"],["#b4c0d3","#eef3fa","#8492ab"],["#ffc21a","#ffe98a","#d99400"]][i];return `<svg viewBox="0 0 24 22" aria-hidden="true" class="${ok?"ok":""}">${ok?`<path d="M6 1h12l5 7-11 13L1 8z" fill="${c[0]}"/><path d="M6 1l2 7h8l2-7zM8 8l4 13 4-13z" fill="${c[1]}"/>`:""}<path d="M6 1h12l5 7-11 13L1 8zM1 8h22" fill="none" stroke="${ok?c[2]:"currentColor"}" stroke-width="1.5" stroke-linejoin="round"/></svg>`};
/* odznaky: jeden za každú hru v mobile (berú sa zo zoznamov HRY a KLASIKY) a tri za hry naozaj podľa miesta */
const ODZ=[3,10,20],KOVY=["bronz","striebro","zlato"],KOVA=["Bronzový","Strieborný","Zlatý"];
const NAOZAJ=[{k:"doma",n:"Hry doma",e:"🏠",c:"#ffd9a0",kde:"doma",m:"doma"},{k:"vonku",n:"Hry vonku",e:"🌳",c:"#bfe8a8",kde:"vonku",m:"vonku",p:["vonku","more"]},{k:"cesty",n:"Hry na cestách",e:"🚗",c:"#b5d8ff",kde:"na cestách",m:"auto",p:["auto","vlak","lietadlo","restauracia","kaviaren","cakaren","obchod","lekar","rad"]}];
const kdeOdz=p=>(NAOZAJ.find(o=>o.p&&o.p.includes(p))||NAOZAJ[0]).k;
const pocetNaozaj=k=>store.diary.filter(d=>d.ts>(store.od||0)&&kdeOdz(d.place)===k).length;
const odznaky=()=>[["Hry naozaj",NAOZAJ.map(o=>({...o,r:1,x:pocetNaozaj(o.k)}))],["Hry s Nudim",HRY.map(h=>({...h,x:store.games[h.k]||0}))],["Overené klasiky",KLASIKY.map(h=>({...h,x:store.games[h.k]||0}))]];
const stupen=x=>ODZ.filter(m=>x>=m).length;
const dias=x=>`<span class="dia" aria-hidden="true">${ODZ.map((m,i)=>diam(i,x>=m)).join("")}</span>`;
const novyOdz=x=>{const i=ODZ.indexOf(x);return i<0?"":`<p class="ndia">${diam(i,1)} ${KOVA[i]} odznak!</p>`};
function openOdznak(o){
  overBack=null;ac();const s=stupen(o.x),z=ODZ[s]-o.x,kolko=z===1?"ešte raz":`ešte ${z}-krát`;
  openOver("magic odzv",`<p class="big">${o.n}</p><div class="odz s${s}"><span class="em" style="background:${o.c}" aria-hidden="true">${o.e}</span></div>${dias(o.x)}<p class="big">${s?`Máš ${KOVY[s-1]}!`:"Tento odznak ešte len čaká"}</p><p class="plus">${s===3?"Vyššie sa už nedá. Si majster!":o.r?`Dohraj hru ${o.kde} ${kolko} a získaš ${KOVY[s]}! Rátajú sa hry z Nápadov, ktoré hráte naozaj.`:`Zahraj túto hru ${kolko} a získaš ${KOVY[s]}!`}</p><button type="button" class="cta" id="oH">${o.r?"Vybrať hru":"Hrať"}</button>`,null,"Odznak: "+o.n);
  $("over").style.setProperty("--g",o.c);
  $("oH").onclick=()=>{if(!o.r)return playGame([...HRY,...KLASIKY].find(h=>h.k===o.k));if(kdeOdz(st.place)!==o.k){st.place=o.m;persist()}closeOver();show("ideas")};
}
/* stránka Hry: nová kategória = ďalší nadpis a .games v index.html a riadok tu */
function renderHry(){
  const dlazd=h=>`<button type="button" data-g="${h.k}" style="background:${h.c}"><span class="em" aria-hidden="true">${h.e}</span><b>${h.n}</b><small>${h.v}</small></button>`;
  $("games").innerHTML=HRY.map(dlazd).join("");$("klas").innerHTML=KLASIKY.map(dlazd).join("");
  $("hryStars").innerHTML=`${HVIEZDA}<b>${store.stars}</b> ${hv(store.stars)}`;
}
function renderKids(){
  mountNudi($("kidNudi"),store.wear);
  $("starN").textContent=store.stars;$("starN").nextSibling.textContent=" "+hv(store.stars);
  renderPouk();
  const nx=OUTFITS.find(o=>!o.w&&o.s>store.stars);
  $("wearHint").textContent=nx?`Ešte ${nx.s-store.stars} ${hv(nx.s-store.stars)} a Nudi dostane: ${nx.n.toLowerCase()}. Hra na obrazovke dáva aspoň 1 hviezdu, hra naozaj 2.`:"Nudi má všetko oblečenie za hviezdy. Ďalšie získaš v čarovných svetoch!";
  $("albLeg").innerHTML=["3 hry","10 hier","20 hier"].map((t,i)=>`<span>${diam(i,1)}${t}</span>`).join("");
  $("album").innerHTML=odznaky().map(([n,L])=>`<h3>${n}</h3><div class="album ${L[0].r?"naoz":""}">${L.map(o=>{const s=stupen(o.x),t=s===3?"Zlato!":`${o.x} z ${ODZ[s]}`;return `<button type="button" data-o="${o.k}" class="${s?"got "+["br","st","zl"][s-1]:""}"><span class="em" style="background:${o.c}" aria-hidden="true">${o.e}</span><small>${o.n}</small>${dias(o.x)}<small class="kol">${t}</small></button>`}).join("")}</div>`).join("");
  $("sound").checked=snd.on;renderMagic();sleepyLater();
}
$("kidNudi").addEventListener("click",()=>{ac();const r=reaguj($("kidNudi")),t=Math.random()<.6?r:SAYS[rnd(SAYS.length)];$("kidHello").textContent=t;sleepyLater()});
$("homeNudi").addEventListener("click",()=>{reaguj($("homeNudi"))});
$("album").addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(b){sfx.pop();openOdznak(odznaky().flatMap(g=>g[1]).find(o=>o.k===b.dataset.o))}});
$("hryWheel").addEventListener("click",()=>openWheel());
$("satBtn").addEventListener("click",()=>openSatnik());
$("worlds").addEventListener("click",e=>{const b=e.target.closest("[data-wk]");if(b)openWorld(SVETY.find(w=>w.k===b.dataset.wk))});
$("sound").addEventListener("change",e=>{snd.on=store.sound=e.target.checked;save()});
for(const g of["games","klas"])$(g).addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(b)playGame([...HRY,...KLASIKY].find(h=>h.k===b.dataset.g))});
$("pouk").addEventListener("click",e=>{
  if(e.target.closest("[data-ziskaj]")){show("hryv");return jump("klasiky")}
  const b=e.target.closest("[data-pk]"),x=b&&store.pouk.find(p=>p.id===b.dataset.pk);if(x){sfx.pop();openPouk(x)}
});
/* ---------- Šatník: Nudi je stále hore, oblečenie pod ním ---------- */
const SKRINA=[["Hlava","🎩",["hlava"]],["Oči","👓",["oci"]],["Tvár a uši","🎧",["brada","usi"]],["Krk","🧣",["krk"]],["Chrbát","🦸",["chrbat"]],["Bruško","🩳",["brucho"]],["Nohy","👟",["nohy"]],["Farba","🎨",[]]];
let skrT=0;
const maKus=o=>o.w?maOdmenu(SVETY.find(w=>w.k===o.w)):o.s<=store.stars;
function openSatnik(){
  overBack=null;ac();
  openOver("dress",`<div class="gn" id="sn"></div><div class="stabs" id="st" role="group" aria-label="Časti tela"></div><div class="wearg" id="sw"></div><div class="sbtn"><button type="button" class="act" id="s0">Vyzliecť</button><button type="button" class="act" id="sr">Prekvap ma</button><button type="button" class="act on" id="sd">Hotovo</button></div>`,()=>{if(!$("kidsv").hidden)renderKids();if(!$("ideas").hidden)mountNudi($("homeNudi"),store.wear)},"Nudiho šatník");
  const nudi=m=>{mountNudi($("sn"),store.wear);if(m)mood($("sn"),m,700)};
  let pt=-1;
  const panel=()=>{
    /* pás s oblečením ostane posunutý tam, kde bol */
    const sl=pt===skrT?$("sw").scrollLeft:-1;pt=skrT;
    const W=naSebe(store.wear),[,,P]=SKRINA[skrT];
    $("st").innerHTML=SKRINA.map((c,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===skrT}"><span aria-hidden="true">${c[1]}</span>${c[0]}${W.some(o=>c[2].includes(o.p))?'<i role="img" aria-label="oblečené"></i>':""}</button>`).join("");
    if(!P.length){$("sw").innerHTML=farby()||`<p class="hint">Novú farbu dostaneš, keď v čarovnom svete nazbieraš ${ODM} nálepiek z vajíčok.</p>`;$("sw").className="colors";return}
    $("sw").className="wearg";
    $("sw").innerHTML=OUTFITS.filter(o=>P.includes(o.p)).map(o=>{const ok=maKus(o);return `<button type="button" data-w="${o.k}" ${ok?"":"disabled"} aria-pressed="${W.includes(o)}"><svg viewBox="-310 -470 620 720" aria-hidden="true" fill="none">${o.d}</svg><small>${ok?o.n:o.w?"Svet: "+SVETY.find(w=>w.k===o.w).n:o.s+" "+hv(o.s)}</small></button>`}).join("");
    $("sw").querySelectorAll("svg").forEach(v=>{const b=v.getBBox();if(b.width)v.setAttribute("viewBox",`${b.x-14} ${b.y-14} ${b.width+28} ${b.height+28}`)});
    if(sl>=0)$("sw").scrollLeft=sl;else{const q=$("sw").querySelector("[aria-pressed=true]");if(q)$("sw").scrollLeft=q.offsetLeft-$("sw").offsetLeft-90}
  };
  const zmena=m=>{save();nudi(m);panel()};
  $("st").onclick=e=>{const b=e.target.closest("[data-i]");if(b){skrT=+b.dataset.i;sfx.tap();panel()}};
  $("sw").onclick=e=>{const b=e.target.closest("[data-w]"),c=e.target.closest("[data-col]");
    if(b){store.wear=oblec(store.wear,b.dataset.w);sfx.giggle();zmena("jump")}
    else if(c){store.color=c.dataset.col;sfx.magic();zmena("dance")}};
  $("s0").onclick=()=>{store.wear="";sfx.pop();zmena()};
  $("sr").onclick=()=>{const p=store.wear;for(let k=0;k<9&&(k===0||store.wear===p);k++)store.wear=VRSTVY.map(c=>{const L=OUTFITS.filter(o=>o.p===c&&maKus(o));return L.length&&Math.random()<.75?L[rnd(L.length)].k:""}).filter(Boolean).join(" ");sfx.magic();zmena("jump")};
  $("sd").onclick=closeOver;nudi();panel();
}
function playGame(h){
  overBack=null;ac();let stop=null,over=false;
  openOver("kid",`<div class="stage" id="stage"></div>`,()=>{if(stop)stop();stop=null},h.n);$("over").style.setProperty("--k",h.c);
  const win=(msg,hz=1,extra="")=>{
    if(over)return;over=true;overBack=null;if(stop)stop();stop=null;
    store.games[h.k]=(store.games[h.k]||0)+1;const o=addStars(hz),eg=screenEgg();save();
    $("stage").className="stage";$("stage").removeAttribute("style");
    $("stage").innerHTML=`<div class="gn" id="fn" data-base="happy"></div><p class="big">${esc(msg)}</p><p class="plus">+${hz} ${hv(hz)}</p>${novyOdz(store.games[h.k])}${extra?`<p>${esc(extra)}</p>`:""}${eggBtn(eg)}${unlock(o)}<button type="button" class="cta" id="wAgain">Ešte raz!</button><button type="button" class="act" id="wEnd">Iná hra</button>`;
    mountNudi($("fn"),store.wear);mood($("fn"),"dance",2500);bindUnlock(o,$("fn"));sfx.win();oslava();
    $("wAgain").onclick=()=>playGame(h);$("wEnd").onclick=closeOver;
  };
  stop=h.run($("stage"),win);
}

/* ---------- Denník ---------- */
let dTab="mem",dSeq=0;
const RN={3:"Super!",2:"Dobré",1:"Nič moc"};
async function renderDiary(){
  const seq=++dSeq;document.querySelectorAll("#dtabs [data-d]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.d===dTab));
  const el=$("dbody");
  if(dTab==="mem"){
    const L=store.diary.filter(d=>byId[d.aid]),wk=L.filter(d=>Date.now()-d.ts<7*864e5).length;
    el.innerHTML=L.length?`<div class="nums"><p><b>${L.length}</b>${L.length===1?"odohraná hra":L.length<5?"odohrané hry":"odohraných hier"}</p><p><b>${wk}</b>za posledných 7 dní</p></div>`+L.slice(0,200).map(d=>`<article class="mem" data-id="${esc(d.id)}">${d.ph?`<img alt="Fotka z hry" data-ph="${esc(d.id)}">`:ill(byId[d.aid])}<div><b>${byId[d.aid].n}</b><small>${new Date(d.ts).toLocaleDateString("sk-SK",{weekday:"long",day:"numeric",month:"long"})}${d.who?", "+esc(d.who):""}${d.r?" · "+RN[d.r]:""}</small>${d.note?`<p>${esc(d.note)}</p>`:""}<button type="button" class="link" data-again="${d.aid}">Zahrať znova</button> <button type="button" class="link" data-del>Vymazať</button></div></article>`).join(""):`<div class="empty"><div class="gn" id="dn" data-mood="sleepy"></div><p>Denník ešte spí. Dohrajte prvú hru a objaví sa tu spomienka.</p></div>`;
    if($("dn"))mountNudi($("dn"),store.wear);
    for(const i of el.querySelectorAll("[data-ph]")){try{const s=await foto.get(i.dataset.ph);if(seq!==dSeq)return;if(s)i.src=s;else i.remove()}catch(e){i.remove()}}
  }else{
    const fav=dTab==="fav",L=(fav?store.fav:Object.keys(store.hidden)).filter(id=>byId[id]&&!byId[id].zrus);
    el.innerHTML=L.length?L.map(id=>`<article class="mem">${ill(byId[id])}<div><b>${byId[id].n}</b>${fav?tags(byId[id])+`<button type="button" class="link" data-again="${id}">Zahrať</button> <button type="button" class="link" data-unfav="${id}">Odobrať</button>`:`<small>${store.hidden[id]==="known"?"Už poznáme":"Nebaví nás"}</small><button type="button" class="link" data-unhide="${id}">Vrátiť medzi nápady</button>`}</div></article>`).join(""):`<p class="empty">${fav?"Pri hre ťuknite na srdiečko a nájdete ju tu.":"Nemáte skryté žiadne hry."}</p>`;
  }
}
$("dtabs").addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(b){dTab=b.dataset.d;renderDiary()}});
$("dbody").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.again)return startPlay(byId[d.again]);
  if(d.unfav)store.fav=store.fav.filter(x=>x!==d.unfav);
  else if(d.unhide)delete store.hidden[d.unhide];
  else if("del" in d){if(!d.sure){d.sure=1;b.textContent="Naozaj vymazať?";return}const id=b.closest(".mem").dataset.id;store.diary=store.diary.filter(x=>x.id!==id);foto.del(id).catch(()=>{})}
  save();renderDiary();
});

/* ---------- Krízový režim ---------- */
let cSel=null,br=0;
function renderSos(){
  if(!$("brN").firstChild)mountNudi($("brN"),"");
  $("ctiles").innerHTML=CRISIS.map(c=>`<button type="button" data-c="${c.k}" aria-pressed="${cSel===c.k}"><b>${c.n}</b><small>${c.sub}</small></button>`).join("");
  const c=CRISIS.find(z=>z.k===cSel),li=a=>a.map(t=>`<li>${t}</li>`).join("");
  $("cpanel").innerHTML=c?`<h2>Hneď teraz</h2><ol class="now">${li(c.now)}</ol><h3>Krok za krokom</h3><ul>${li(c.steps)}</ul><h3>Čo nerobiť</h3><ul>${li(c.no)}</ul><details class="more"><summary>Prečo to funguje</summary><p>${c.why}</p></details>${c.help?`<p class="warn">${c.help}</p>`:""}<div class="chips"><button type="button" class="act" id="cC">Poslať alebo kopírovať</button></div>`:"";
  if(c){$("cC").onclick=()=>shareText(`${c.n}\n\nHneď teraz:\n- ${c.now.join("\n- ")}\n\nKrok za krokom:\n- ${c.steps.join("\n- ")}\n\nČo nerobiť:\n- ${c.no.join("\n- ")}`)}
}
$("ctiles").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;cSel=cSel===b.dataset.c?null:b.dataset.c;renderSos();if(cSel)$("cpanel").scrollIntoView({behavior:calmMotion()?"auto":"smooth"})});
function brStop(){clearTimeout(br);br=0;$("brN").className="brn";$("bText").textContent="Dýchajte s Nudim";$("bBtn").textContent="Začať dýchať"}
function brIn(){$("brN").className="brn in";$("bText").textContent="Nafúkni balón…";br=setTimeout(brOut,4000)}
function brOut(){$("brN").className="brn out";$("bText").textContent="Sfúkni sviečku…";br=setTimeout(brIn,6000)}
$("bBtn").addEventListener("click",()=>{if(br)brStop();else{$("bBtn").textContent="Zastaviť";brIn()}});

/* ---------- Menu ---------- */
const TABS=[["ideas","Nápady",'<path d="M9 18h6M10 21h4M8 14a6 6 0 118 0c-1 1-1 2-1 2H9s0-1-1-2z"/>'],["kidsv","Pre deti",'<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500a4.500 4.500 0 007 0M9 9.500h.01M15 9.500h.01"/>'],["hryv","Hry",'<path d="M8 7h8a5 5 0 015 5.500c0 3-1 5.500-3 5.500-1.500 0-2.500-2.500-4-2.500h-4C8.500 15.500 7.500 18 6 18c-2 0-3-2.500-3-5.500A5 5 0 018 7zM8 10v3M6.500 11.500h3M15.500 10.500h.01M17.500 12.500h.01"/>'],["sos","Krízový",'<path d="M12 20S4 15 4 9.500A4.200 4.200 0 0112 7a4.200 4.200 0 018 2.500C20 15 12 20 12 20z"/>']];
let tab="ideas";
$("tabs").innerHTML=TABS.map(t=>`<button type="button" data-t="${t[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${t[2]}</svg>${t[1]}</button>`).join("");
function renderAll(){
  $("homeEgg").innerHTML=eggBtn(0);
  const kb=$("tabs").querySelector("[data-t=kidsv]");kb.dataset.n=store.eggs||"";kb.setAttribute("aria-label","Pre deti"+(store.eggs?`, vajíčka na otvorenie: ${store.eggs}`:""));
  if(tab==="ideas"){renderHome();mountNudi($("homeNudi"),store.wear)}if(tab==="kidsv")renderKids();if(tab==="hryv")renderHry();if(tab==="diary")renderDiary();if(tab==="sos")renderSos()}
function show(v){
  document.body.dataset.v=v;
  tab=v;if(br)brStop();clearTimeout(kidT);
  document.querySelectorAll(".view").forEach(s=>s.hidden=s.id!==v);
  $("tabs").querySelectorAll("button").forEach(b=>b.dataset.t===v?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  renderAll();scrollTo(0,0);
}
$("tabs").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b){show(b.dataset.t);if(b.dataset.t==="kidsv"){$("kidHello").textContent="Ahoj! Ťukni na mňa!";mood($("kidNudi"),"jump",700)}}});
/* ---------- Bočné menu ---------- */
const I={wheel:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600L5.600 18.400"/>',kid:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7"/>',wear:'<path d="M4 18l-1-10 5 4 4-7 4 7 5-4-1 10z"/>',alb:'<path d="M12 3l2.700 5.800 6.300.7-4.700 4.200 1.300 6.300-5.600-3.200L6.400 20l1.300-6.300L3 9.500l6.300-.7z"/>',fav:TABS[3][2],hid:'<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6zM4 20L20 4"/>',sos:'<path d="M12 3l10 18H2zM12 10v5M12 18h.01"/>',nast:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',send:'<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'};
const theme=()=>{const d=document.documentElement;if(store.theme)d.dataset.theme=store.theme;else if(d.dataset.theme)delete d.dataset.theme};
if(store.theme)theme();
/* farba appky: samotné farby sú v style.css pri data-skin */
const SKINY=[["","Slniečko","#ffd23f","#ff6f59"],["jahodka","Jahôdka","#ffa8b8","#ff5d73"],["ocean","Oceán","#8fd0ff","#46a3f5"],["dzungla","Džungľa","#b5d96a","#c98f55"]];
const skin=()=>{const s=SKINY.find(x=>x[0]===store.skin)||SKINY[0],d=document.documentElement;if(s[0])d.dataset.skin=s[0];else delete d.dataset.skin;document.querySelector("meta[name=theme-color]").content=s[2]};
skin();
/* ---------- Záloha ---------- */
const ZTYP={fav:[],kids:[],diary:[],wheel:[],pouk:[],adults:[],liked:{},hidden:{},games:{},seen:{},got:{},pos:{},day:{},trb:{},klas:{},klasN:{},klasO:{},last:{},stars:0,eggs:0,od:0,wear:"",color:"",theme:"",skin:"",sound:true};
const druh=v=>Array.isArray(v)?"pole":v===null?"nic":typeof v;
async function ulozZalohu(){
  const d=new Date(),meno=`nudi-zaloha-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}.json`,f=new File([JSON.stringify({appka:"mami-nudim-sa",verzia:VERZIA,udaje:store})],meno,{type:"application/json"});
  /* iPhone a iPad ukladajú súbory cez zdieľanie */
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  if(ios&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return "Záloha je pripravená."}catch(e){if(e.name==="AbortError")return ""}}
  const a=document.createElement("a"),u=URL.createObjectURL(f);a.href=u;a.download=meno;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);return "Záloha je uložená medzi stiahnutými súbormi.";
}
/* zo súboru berieme len známe údaje správneho druhu */
function citajZalohu(t){
  const z=JSON.parse(t);if(!z||z.appka!=="mami-nudim-sa"||druh(z.udaje)!=="object")throw 0;
  const o={};for(const[k,v]of Object.entries(z.udaje)){if(k in ZTYP?druh(v)===druh(ZTYP[k])&&(typeof v!=="number"||(v>=0&&Number.isFinite(v))):/^(kap|pex|pexk|pexv)$/.test(k))o[k]=v}
  o.kids=(o.kids||[]).filter(k=>k&&typeof k.id==="string").map(k=>({id:k.id,name:String(k.name||"").slice(0,20),age:k.age}));
  for(const k of["diary","pouk"])if(o[k])o[k]=o[k].filter(x=>x&&typeof x.id==="string");
  if(!Object.keys(LIDS).includes(o.color))o.color="";return o;
}
const nanovo=(d,m)=>{store=d;save();try{sessionStorage.setItem("nudi-sprava",m)}catch(e){}location.reload()};
/* odznaky za hry naozaj sa počítajú z denníka, preto si pamätáme, odkedy */
function odznova(){const d={...store,stars:0,eggs:null,got:{},pos:{},day:{},trb:{},games:{},wear:"",color:"",wheel:[],od:Date.now()};for(const k of["pouk","bol","klas","klasN","klasO","pex","pexk","pexv"])delete d[k];nanovo(d,"Začíname odznova. Nech sa darí!")}
let zData=null;
const jump=id=>$(id).scrollIntoView({behavior:"auto",block:"start"});
const diaryTab=t=>{dTab=t;show("diary")};
const MENU=[["Hrať sa",[["ideas","Nápady na hry",TABS[0][2],()=>show("ideas")],["wheel","Koleso šťastia",I.wheel,()=>openWheel()],["hryv","Hry s Nudim",TABS[2][2],()=>show("hryv")],["klas","Overené klasiky",'<path d="M12 3l2.700 5.800 6.300.7-4.700 4.200 1.300 6.300-5.600-3.200L6.400 20l1.300-6.300L3 9.500l6.300-.7z"/>',()=>{show("hryv");jump("klasiky")}]]],
["Pre deti",[["kidsv","Nudiho svet",TABS[1][2],()=>show("kidsv")],["pouk","Moje poukážky",'<path d="M3 7h18v4a2 2 0 000 4v3H3v-3a2 2 0 000-4zM14 7v11"/>',()=>{show("kidsv");jump("poukazky")}],["wear","Nudiho šatník",I.wear,()=>openSatnik()],["svet","Čarovné svety",'<path d="M12 3c4 0 7 6 7 11a7 7 0 01-14 0c0-5 3-11 7-11zM5 13l3-2 3 3 3-3 2 2 3-1"/>',()=>{show("kidsv");jump("svety")}],["alb","Odznaky",I.alb,()=>{show("kidsv");jump("nalepky")}]]],
["Pre rodiča",[["mem","Spomienky",'<path d="M6 4h12v16H6zM10 4v16"/>',()=>diaryTab("mem")],["fav","Obľúbené hry",I.fav,()=>diaryTab("fav")],["hid","Skryté hry",I.hid,()=>diaryTab("hid")],["sos","Krízový režim",I.sos,()=>show("sos")],["kid","Moje deti",I.kid,()=>{show("ideas");$("deti").scrollIntoView({block:"center"})}]]],
["Appka",[["send","Poslať kamarátke",I.send,()=>shareText("Skús túto appku, keď sa deti nudia:")],["about","O appke",I.info,()=>show("about")]]]];
function openSide(){
  const cur=tab==="diary"?dTab:tab,nf=store.fav.length;
  $("side").innerHTML=`<div class="shead"><div class="gn"></div><div><b>Mami, nudím sa</b><span class="shv">${HVIEZDA}${store.stars} ${hv(store.stars)}</span></div><button type="button" class="x" id="sideX" aria-label="Zavrieť menu">×</button></div>`+
  MENU.map(([h,it])=>`<h2>${h}</h2>${it.map(m=>`<button type="button" class="mi" data-m="${m[0]}" ${m[0]===cur?'aria-current="page"':""}><svg viewBox="0 0 24 24" aria-hidden="true">${m[2]}</svg>${m[1]}${m[0]==="fav"&&nf?`<small>${nf}</small>`:""}</button>`).join("")}`).join("")+
  `<details class="nast"><summary class="mi"><svg viewBox="0 0 24 24" aria-hidden="true">${I.nast}</svg>Nastavenia</summary>
  <label class="switch"><input type="checkbox" id="sSound" ${snd.on?"checked":""}> Zvuky</label>
  <div class="nbt"><button type="button" class="act" id="zSkus">Vyskúšať zvuk</button><p class="hint" id="zvMsg" role="status"></p></div>
  <h3>Vzhľad</h3><div class="seg" role="group" aria-label="Vzhľad">${[["","Automaticky"],["light","Svetlý"],["dark","Tmavý"]].map(([k,l])=>`<button type="button" data-th="${k}" aria-pressed="${(store.theme||"")===k}">${l}</button>`).join("")}</div>
  <h3>Farba appky</h3><div class="skiny" role="group" aria-label="Farba appky">${SKINY.map(([k,l,a,b])=>`<button type="button" data-skin="${k}" aria-pressed="${(store.skin||"")===k}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${l}</button>`).join("")}</div>
  <h3>Záloha</h3><p class="hint">Hviezdy, nálepky aj mená detí si uložíte do súboru, napríklad pred výmenou mobilu. Fotky v zálohe nie sú.</p>
  <div class="nbt"><button type="button" class="act" id="zUloz">Uložiť zálohu</button><label class="act file">Obnoviť zo zálohy<input type="file" id="zObnov" accept=".json,application/json"></label><button type="button" class="act on" id="zAno" hidden>Áno, nahradiť</button><p class="hint" id="zMsg" role="status"></p></div>
  <h3>Začať odznova</h3><p class="hint">Vymaže hviezdy, nálepky, vajíčka, oblečenie, odznaky a poukážky. Deti, denník a obľúbené hry ostanú.</p><div class="nbt"><button type="button" class="act" id="zNula">Začať odznova</button></div>
  <p class="hint verz">Verzia ${VERZIA}</p></details>`;
  mountNudi($("side").querySelector(".gn"),store.wear);
  $("side").hidden=$("shade").hidden=false;$("side").scrollTop=0;document.body.classList.add("lock");document.querySelector("main").inert=$("tabs").inert=$("burger").inert=true;$("burger").setAttribute("aria-expanded",true);$("sideX").focus({preventScroll:true});
}
function closeSide(){
  $("side").hidden=$("shade").hidden=true;document.body.classList.remove("lock");document.querySelector("main").inert=$("tabs").inert=$("burger").inert=false;$("burger").setAttribute("aria-expanded",false);$("burger").focus({preventScroll:true});
}
$("burger").addEventListener("click",openSide);$("shade").addEventListener("click",closeSide);
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("side").hidden)closeSide()});
$("side").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.id==="sideX")return closeSide();
  if("th" in b.dataset){store.theme=b.dataset.th;save();theme();$("side").querySelectorAll("[data-th]").forEach(z=>z.setAttribute("aria-pressed",z===b));return}
  if("skin" in b.dataset){store.skin=b.dataset.skin;save();skin();sfx.tap();$("side").querySelectorAll("[data-skin]").forEach(z=>z.setAttribute("aria-pressed",z===b));return}
  if(b.id==="zSkus"){snd.on=store.sound=true;save();$("sSound").checked=$("sound").checked=true;sfx.win();return setTimeout(()=>{if($("zvMsg"))$("zvMsg").textContent=snd.ac&&snd.ac.state==="running"?"Práve hrala melódia. Ak ste ju nepočuli, pridajte hlasitosť bočným tlačidlom hneď po ťuknutí a pozrite, či mobil nie je spojený so slúchadlami alebo reproduktorom cez Bluetooth.":"Mobil zvuk nepustil. Ťuknite ešte raz. Ak to nepomôže, appku úplne zavrite a otvorte znova."},600)}
  if(b.id==="zUloz")return ulozZalohu().then(m=>{if($("zMsg"))$("zMsg").textContent=m});
  if(b.id==="zAno")return zData&&nanovo(zData,"Záloha je obnovená.");
  if(b.id==="zNula"){if(b.dataset.sure)return odznova();b.dataset.sure=1;b.classList.add("on");b.textContent="Naozaj všetko vymazať?";return}
  const m=MENU.flatMap(g=>g[1]).find(z=>z[0]===b.dataset.m);if(m){closeSide();m[3]()}
});
$("side").addEventListener("change",async e=>{
  if(e.target.id==="zObnov"){
    const f=e.target.files[0];e.target.value="";if(!f)return;zData=null;$("zAno").hidden=true;
    try{zData=citajZalohu(await f.text());$("zAno").hidden=false;$("zMsg").textContent=`V zálohe: ${zData.kids.length?"deti "+zData.kids.map(k=>k.name||"bez mena").join(", ")+", ":""}${zData.stars||0} ${hv(zData.stars||0)}. Nahradí to, čo je v appke teraz.`}
    catch(err){$("zMsg").textContent="Tento súbor nie je záloha z tejto appky."}
    return;
  }
  if(e.target.id==="sSound"){snd.on=store.sound=e.target.checked;if(snd.on)sfx.giggle();save();$("sound").checked=snd.on}});
let sideX0=null;
$("side").addEventListener("touchstart",e=>{sideX0=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
$("side").addEventListener("touchend",e=>{if(!sideX0)return;const t=e.changedTouches[0],dx=t.clientX-sideX0[0],dy=t.clientY-sideX0[1];sideX0=null;if(dx<-70&&Math.abs(dx)>Math.abs(dy)*1.500)closeSide()});

$("aboutBtn").addEventListener("click",()=>show("about"));$("aboutBack").addEventListener("click",()=>show("ideas"));
show("ideas");
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
try{const m=sessionStorage.getItem("nudi-sprava");if(m){sessionStorage.removeItem("nudi-sprava");toast(m)}}catch(e){}
