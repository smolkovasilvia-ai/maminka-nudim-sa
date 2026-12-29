/* Čarovné vajíčka, nálepky a svety, ktoré si dieťa samo oblepí. */
const tree=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0h12v26h-12z" fill="#7a4a2b"/><path d="M0-78L34-28H18L42 6H-42L-18-28H-34z" fill="${c}"/><path d="M0-78L34-28H18L42 6H8z" fill="#0002"/></g>`;
const dot=(n,seed,h,f)=>Array.from({length:n},(_,i)=>{const x=(i*97+seed*31)%400,y=(i*61+seed*17)%h;return f(x,y,i)}).join("");
const stars=(n,h)=>dot(n,3,h,(x,y,i)=>`<circle class="tw" style="animation-delay:${i%7*.4}s" cx="${x}" cy="${y}" r="${1+i%3}" fill="#fff"/>`);
const grad=(id,a,b)=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
/* k, názov, farba vajíčka, odmena (farba Nudiho), nálepky [obrázok, názov]; posledná je zlatá */
const SVETY=[
{k:"les",n:"Šepkajúci les",c:["#7ccf5a","#ffe27a"],col:"zeleny",cn:"Zelený Nudi",f:523,st:[["🦊","Líška"],["🦉","Sova"],["🦔","Ježko"],["🍄","Muchotrávka"],["🐿️","Veverička"],["🦋","Motýľ"],["🐞","Lienka"],["🦌","Zlatý jeleň"]],
 bg:u=>grad(u,"#8fdcff","#f4fbd0")+`<circle cx="318" cy="72" r="34" fill="#ffe27a"/><path d="M0 230q90-70 200-20t200-30v220H0z" fill="#a6dd84"/>${[30,92,150,262,322,378].map((x,i)=>tree(x,232+i%2*14,.8+i%3*.18,"#4fa65a")).join("")}<path d="M0 290q120-60 230-10t170-20v140H0z" fill="#6cc35c"/>${tree(48,330,1.5,"#2f8a4c")}${tree(356,338,1.6,"#2f8a4c")}<path d="M160 400q10-60 60-90 40 34 30 90z" fill="#e9d6a0"/>`},
{k:"more",n:"Hlbina mora",c:["#4fc3f7","#ffb3c7"],col:"modry",cn:"Modrý Nudi",f:440,st:[["🐠","Rybka"],["🐙","Chobotnica"],["🐬","Delfín"],["🦀","Krab"],["🐢","Korytnačka"],["🐚","Mušľa"],["🐳","Veľryba"],["🧜‍♀️","Zlatá morská víla"]],
 bg:u=>grad(u,"#5ad1f5","#0b4f9c")+`<g fill="#fff" opacity=".16"><path d="M60 0h60L40 330H-60zM200 0h50l-30 360h-90zM330 0h50l40 340h-80z"/></g>${dot(16,5,330,(x,y,i)=>`<circle class="tw" style="animation-delay:${i%6*.5}s" cx="${x}" cy="${y}" r="${3+i%5}" fill="none" stroke="#fff" stroke-width="1.500" opacity=".7"/>`)}<path d="M0 340q100-34 210-6t190-10v76H0z" fill="#f3d79a"/><g fill="none" stroke-width="13" stroke-linecap="round"><path stroke="#ff7f8f" d="M52 364v-74M52 326l-24-30M52 312l24-34"/><path stroke="#37b889" d="M340 372q-22-34 0-64t0-66M366 374q18-30 0-56t2-50"/></g>`},
{k:"vesmir",n:"Hviezdny vesmír",c:["#6b4fd8","#ffd23f"],egg:["#ffd23f","#6b4fd8"],col:"fialovy",cn:"Fialový Nudi",f:659,st:[["🚀","Raketa"],["🛸","Lietajúci tanier"],["👽","Mimozemšťan"],["🪐","Planéta"],["🛰️","Družica"],["👩‍🚀","Kozmonautka"],["☄️","Kométa"],["🌟","Zlatá hviezda"]],
 bg:u=>grad(u,"#130b3b","#5a2f9e")+stars(60,390)+`<circle cx="86" cy="96" r="42" fill="#ff9f8e"/><path d="M58 65a42 42 0 1069 42 52 52 0 01-69-42z" fill="#d9655a"/><circle cx="324" cy="176" r="24" fill="#59d8d0"/><path d="M0 352q200-90 400 0v48H0z" fill="#cbbdf0"/><g fill="#a896dd"><ellipse cx="110" cy="352" rx="26" ry="8"/><ellipse cx="262" cy="344" rx="34" ry="10"/><ellipse cx="190" cy="380" rx="20" ry="6"/></g>`},
{k:"dzungla",n:"Divoká džungľa",c:["#ff9d3c","#3fae5a"],col:"oranzovy",cn:"Oranžový Nudi",f:392,st:[["🦁","Lev"],["🐘","Slon"],["🦒","Žirafa"],["🐒","Opička"],["🦜","Papagáj"],["🦓","Zebra"],["🐊","Krokodíl"],["🦚","Zlatý páv"]],
 bg:u=>grad(u,"#ffb75e","#fff0a8")+`<circle cx="200" cy="170" r="62" fill="#ff7a4d"/><path d="M0 250q110-50 210-14t190-20v184H0z" fill="#c8b545"/><path d="M0 308q140-44 400-4v96H0z" fill="#6da544"/><path d="M0 356q170-34 400 0v44H0z" fill="#53b9d8"/><g fill="#2f7d46"><path d="M0 0h130Q70 24 58 92 34 44 0 60zM400 0H262q66 20 76 100 22-54 62-44z"/><path d="M0 120q50 10 62 74-34-22-62-10zM400 130q-50 12-58 74 28-22 58-12z"/></g>`},
{k:"lad",n:"Ľadové kráľovstvo",c:["#bfe9ff","#8f7bff"],col:"ruzovy",cn:"Ružový Nudi",f:784,st:[["⛄","Snehuliak"],["🐧","Tučniak"],["🛷","Sánky"],["🐺","Vlk"],["⛸️","Korčule"],["🐋","Ľadová veľryba"],["❄️","Vločka"],["🦢","Zlatá labuť"]],
 bg:u=>grad(u,"#17255e","#8fc7ee")+stars(34,190)+`<g fill="none" stroke-width="26" opacity=".5" stroke-linecap="round"><path stroke="#5ff0b8" d="M-10 110q90-70 190-20t230-40"/><path stroke="#c58bff" d="M-10 146q110-60 200-14t220-40"/></g><path d="M0 300L80 176l54 74 66-112 84 126 46-58 70 94v100H0z" fill="#a9d3f2"/><path d="M200 138l84 126-46-20-26 26z" fill="#7fb2de"/><path d="M58 210l22-34 28 38-26-6zM174 182l26-44 30 45-30-10z" fill="#fff"/><path d="M0 304q130-36 400 0v96H0z" fill="#f4fbff"/><ellipse cx="236" cy="356" rx="112" ry="25" fill="#bfe4fa"/>`},
{k:"rozpravka",n:"Rozprávková ríša",c:["#ff9ccf","#ffe27a"],col:"duhovy",cn:"Dúhový Nudi",f:587,st:[["👸","Princezná"],["🤴","Princ"],["🐉","Drak"],["🧙","Čarodejník"],["🧚","Víla"],["👑","Koruna"],["🔮","Čarovná guľa"],["🦄","Zlatý jednorožec"]],
 bg:u=>grad(u,"#b79bff","#ffe0ee")+`<g fill="none" stroke-width="11">${["#ff6f7d","#ffb04d","#ffe45e","#6fd98a","#5cb8ff","#a77bff"].map((c,i)=>`<path stroke="${c}" d="M${20+i*11} 300a${180-i*11} ${180-i*11} 0 01${360-i*22} 0"/>`).join("")}</g><g fill="#fff4fb"><path d="M128 196h144v120H128z"/><path d="M112 156h40v160h-40zM248 156h40v160h-40zM178 128h44v100h-44z"/></g><g fill="#e85d9b"><path d="M104 158l28-56 28 56zM240 158l28-56 28 56zM170 130l30-66 30 66z"/></g><path d="M182 316v-44a18 18 0 0136 0v44z" fill="#8a4a77"/><path d="M0 310q120-40 230-10t170-12v112H0z" fill="#8fdc7c"/><path d="M160 400q8-50 26-86h28q18 40 34 86z" fill="#f7e3a6"/>`}
];
const NAL={};SVETY.forEach((w,wi)=>w.st.forEach((s,i)=>NAL[w.k+i]={id:w.k+i,w,wi,e:s[0],n:s[1],gold:i===7}));
const LIDS={"":["#6fdcc6","#2b8f86"],zeleny:["#97dc6f","#4d8f2b"],modry:["#6fa8e8","#2b5b9c"],fialovy:["#a98ae8","#5c3aa0"],oranzovy:["#f5ab69","#b0601a"],ruzovy:["#ee9cc4","#a83f73"],duhovy:["#86b6ee","#3b5aa0"]};
const have=w=>w.st.filter((_,i)=>store.got[w.k+i]).length;
const allDone=()=>SVETY.every(w=>have(w)===8);
const fits=()=>Object.keys(NAL).length-Object.keys(store.got).length;
/* pridá vajíčka; nikdy viac, než koľko nálepiek ešte chýba */
function addEggs(n){const a=Math.max(0,Math.min(n,fits()-store.eggs));store.eggs+=a;return a}
/* hry na obrazovke dajú najviac 3 vajíčka denne, hry naozaj vždy 2 */
function screenEgg(){const d=new Date().toDateString();if(store.day.d!==d)store.day={d,n:0};if(store.day.n>=3)return 0;const a=addEggs(1);store.day.n+=a;return a}
/* nálepka je vždy nová, z dvoch prvých nedokončených svetov; zlatá príde ako posledná */
function hatch(){
  const open=SVETY.filter(w=>have(w)<8).slice(0,2);if(!open.length)return null;
  const w=open.length>1&&Math.random()<.3?open[1]:open[0],free=w.st.map((_,i)=>i).filter(i=>!store.got[w.k+i]),nogold=free.filter(i=>i<7);
  return NAL[w.k+(nogold.length?nogold[rnd(nogold.length)]:7)];
}
/* každé vajíčko má vlastné id výplne: spoločné by si bralo z prvého na stránke a keď je to skryté, ostalo by priehľadné;
   w.egg = iné farby vajíčka, keď by farba sveta splynula s fialovým pozadím */
let eggN=0;
const eggSVG=(w,cr=0)=>{const c=w.egg||w.c,g="eg"+(++eggN);return `<svg class="egg" viewBox="4 0 192 246" aria-hidden="true"><defs><radialGradient id="${g}" cx=".36" cy=".3" r=".85"><stop stop-color="#fff"/><stop offset=".32" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[0]}"/></radialGradient><clipPath id="c${g}"><path d="M100 8c50 0 88 82 88 138a88 92 0 01-176 0C12 90 50 8 100 8z"/></clipPath></defs><path d="M100 8c50 0 88 82 88 138a88 92 0 01-176 0C12 90 50 8 100 8z" fill="url(#${g})"/><g clip-path="url(#c${g})"><path d="M0 116q25-26 50 0t50 0 50 0 50 0v34q-25 26-50 0t-50 0-50 0-50 0z" fill="${c[1]}"/><circle cx="66" cy="72" r="10" fill="${c[1]}"/><circle cx="130" cy="60" r="13" fill="${c[1]}"/><circle cx="60" cy="198" r="12" fill="${c[1]}"/><circle cx="136" cy="196" r="9" fill="${c[1]}"/><path d="M190 60q14 150-90 180 120 20 110-90z" fill="#0002"/></g><path d="M100 8c50 0 88 82 88 138a88 92 0 01-176 0C12 90 50 8 100 8z" fill="none" stroke="#fff8e6" stroke-width="7"/><g fill="none" stroke="#2b2140" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${cr>0?'<path d="M96 60l14 22-18 16 20 20"/>':""}${cr>1?'<path d="M14 134l26-14 18 20 24-18 20 20 26-22 20 20 36-14"/>':""}</g></svg>`};

/* ---------- Iskričky ---------- */
let sparkT=0;
function spark(x,y,n=1){
  if(calmMotion())return;
  for(let i=0;i<n;i++){if(document.querySelectorAll(".spk").length>50)return;
    const s=document.createElement("i"),a=Math.random()*6.3,r=n>1?30+Math.random()*70:10+Math.random()*16;s.className="spk";
    s.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r+16}px;--c:${["#ffd23f","#fff","#ff9ccf","#8fe9ff"][rnd(4)]};--s:${10+rnd(14)}px`;
    document.body.append(s);setTimeout(()=>s.remove(),750)}
}
const magic=e=>e.target.closest&&e.target.closest("#kidsv .world,.over.magic");
addEventListener("pointerdown",e=>{if(magic(e))spark(e.clientX,e.clientY,7)},{passive:true});
addEventListener("pointermove",e=>{const n=performance.now();if(n-sparkT>45&&magic(e)){sparkT=n;spark(e.clientX,e.clientY)}},{passive:true});
sfx.crack=k=>{noise(.09,.35,1200+k*700);[0,1,2].forEach(i=>tone([392,494,587,784][k]*(1+i*.25),i*.05,.18,"triangle",.12))};
sfx.magic=()=>[523,659,784,988,1175,1319,1568,2093].forEach((f,i)=>{tone(f,i*.07,.5,"sine",.13);tone(f*2,i*.07+.03,.3,"triangle",.04)});
sfx.gold=()=>{sfx.magic();[523,659,784,1047].forEach(f=>tone(f,.65,1.3,"triangle",.1))};

/* ---------- Liahnutie ---------- */
function openEgg(){
  if(!store.eggs)return;const s=hatch();if(!s)return;overBack=null;ac();
  let k=0,busy=0,T=0;
  openOver("magic hatch",`<p class="big" id="eq">Ťukni na vajíčko!</p><button type="button" class="eggb" id="egg" aria-label="Čarovné vajíčko, ťukni trikrát">${eggSVG(s.w)}</button><div id="er" aria-live="polite"></div>`,()=>clearTimeout(T),"Čarovné vajíčko");
  $("over").style.setProperty("--g",s.w.c[0]);
  $("egg").onclick=()=>{
    if(busy)return;k++;sfx.crack(Math.min(k,3));
    const b=$("egg");b.classList.remove("sh");void b.offsetWidth;b.classList.add("sh");
    if(k<3){b.innerHTML=eggSVG(s.w,k);$("eq").textContent=k===1?"Niečo sa tam hýbe!":"Už to puká! Ešte raz!";return}
    busy=1;
    /* nálepka sa zapíše hneď, aby sa nestratila pri zavretí */
    store.got[s.id]=Date.now();store.eggs=Math.max(0,store.eggs-1);const full=have(s.w)===8;save();
    T=setTimeout(()=>{
      $("over").classList.add("lit");s.gold?sfx.gold():sfx.magic();confetti();const r=innerWidth/2;spark(r,innerHeight*.42,22);
      $("eq").textContent=s.gold?"Zlatá nálepka!":"Nová nálepka!";b.remove();
      $("er").innerHTML=`<div class="reveal ${s.gold?"gold":""}"><i class="rays"></i><span class="stk">${s.e}</span></div><p class="big">${s.n}</p><p class="plus">${s.w.n}: ${have(s.w)} z 8</p>${full?`<p class="plus">Celý svet je hotový! Získavaš: ${s.w.cn}!</p>`:""}<button type="button" class="cta" id="eS">Ukáž ju v jej svete!</button>${store.eggs?`<button type="button" class="act" id="eN">Ďalšie vajíčko (${store.eggs})</button>`:""}`;
      $("eS").onclick=()=>openWorld(s.w,s.id);if($("eN"))$("eN").onclick=openEgg;
    },calmMotion()?0:520);
  };
}

/* ---------- Svet s nálepkami ---------- */
function openWorld(w,fresh){
  overBack=null;ac();const n=have(w),full=n===8;let sel=null,T=0;
  openOver("magic worldv",`<h2 class="big">${w.n}</h2><p class="plus">${full?"Celý svet je hotový!":`Máš ${n} z 8 nálepiek`}</p><div class="scene ${full?"full":""}" id="sc"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${w.bg("g_"+w.k)}</svg></div>${eggBtn(0)}
  <div class="tools" id="tl" hidden><button type="button" data-z="1.2" >Väčšia</button><button type="button" data-z=".83" >Menšia</button><button type="button" data-flip >Otočiť</button></div><p class="plus" id="wh">${n?"Nálepky posúvaj prstom a ťukaj na ne.":"Tu budú bývať nálepky z vajíčok."}</p>
  <button type="button" class="cta" id="mg" ${n?"":"hidden"}>✨ Kúzlo!</button>`,()=>{clearTimeout(T);save()},w.n);
  $("over").style.setProperty("--g",w.c[0]);
  const sc=$("sc"),put=(el,p)=>{el.style.left=p.x*100+"%";el.style.top=p.y*100+"%";el.style.setProperty("--z",p.z||1);el.style.setProperty("--fx",p.f?-1:1)};
  const pick=el=>{sc.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));sel=el;if(el)el.classList.add("on");$("tl").hidden=!el;$("wh").hidden=!!el};
  const hop=(el,i)=>{el.classList.remove("hop");void el.offsetWidth;el.classList.add("hop");tone(w.f*[1,1.125,1.25,1.5,1.667,2,2.25,2.5][i%8],0,.35,"triangle",.2)};
  const add=id=>{
    const s=NAL[id],i=+id.slice(w.k.length),b=document.createElement("button");b.type="button";b.className="pst"+(s.gold?" gold":"");b.dataset.id=id;b.setAttribute("aria-label",s.n);b.innerHTML=`<span class="stk">${s.e}</span>`;put(b,store.pos[id]);
    let sx,sy,ox,oy,mv=false,down=false;
    b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);down=true;mv=false;sx=e.clientX;sy=e.clientY;ox=store.pos[id].x;oy=store.pos[id].y;sc.append(b);pick(b)};
    b.onpointermove=e=>{if(!down)return;const r=sc.getBoundingClientRect(),dx=e.clientX-sx,dy=e.clientY-sy;if(!mv&&Math.hypot(dx,dy)<6)return;mv=true;const p=store.pos[id];p.x=Math.max(.06,Math.min(.94,ox+dx/r.width));p.y=Math.max(.06,Math.min(.94,oy+dy/r.height));put(b,p)};
    b.onpointerup=()=>{if(!down)return;down=false;if(mv){sfx.pop();save()}else hop(b,i)};b.onpointercancel=()=>{down=false;save()};
    b.onclick=e=>{if(e.detail===0){pick(b);hop(b,i)}};
    b.onkeydown=e=>{const d={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.04],ArrowDown:[0,.04]}[e.key];if(!d)return;e.preventDefault();const p=store.pos[id];p.x=Math.max(.06,Math.min(.94,p.x+d[0]));p.y=Math.max(.06,Math.min(.94,p.y+d[1]));put(b,p)};
    sc.append(b);return b;
  };
  /* nová nálepka si sama nájde voľné miesto */
  const place=id=>{
    const o=w.st.map((_,i)=>store.pos[w.k+i]).filter(Boolean);let best,bd=-1;
    for(let i=0;i<40;i++){const x=.14+Math.random()*.72,y=.18+Math.random()*.68,d=Math.min(9,...o.map(p=>Math.hypot(p.x-x,p.y-y)));if(d>bd){bd=d;best={x,y,z:1}}}
    store.pos[id]=best;
  };
  w.st.forEach((_,i)=>{const id=w.k+i;if(!store.got[id])return;const neu=!store.pos[id]||id===fresh;if(!store.pos[id])place(id);const b=add(id);
    if(neu){b.classList.add("land");const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,14)}});
  if(fresh)sfx.pop();save();
  $("tl").onclick=e=>{const b=e.target.closest("button");if(!b||!sel)return;const id=sel.dataset.id,p=store.pos[id],d=b.dataset;
    if(d.z)p.z=Math.max(.5,Math.min(2.4,(p.z||1)*d.z));else p.f=!p.f;put(sel,p);sfx.tap();save()};
  sc.onpointerdown=e=>{if(!e.target.closest(".pst"))pick(null)};
  $("mg").onclick=()=>{
    pick(null);clearTimeout(T);sc.classList.remove("party");void sc.offsetWidth;sc.classList.add("party");full?sfx.gold():sfx.magic();if(full)confetti();
    const r=sc.getBoundingClientRect();for(let i=0;i<8;i++)setTimeout(()=>{if(sc.isConnected)spark(r.left+Math.random()*r.width,r.top+Math.random()*r.height,5)},i*220);
    sc.querySelectorAll(".pst").forEach((b,i)=>b.style.setProperty("--d",i*.09+"s"));T=setTimeout(()=>sc.classList.remove("party"),4200);
  };
}

/* ---------- Prehľad v časti Pre deti ---------- */
function renderMagic(){
  const h=new Date().getHours();document.querySelector("#kidsv .world").classList.toggle("night",h>=19||h<6);
  const cur=SVETY.find(w=>have(w)<8)||SVETY[0],e=store.eggs;
  $("eggs").innerHTML=allDone()?`<div class="eggt"><b>Všetky svety sú plné kúziel!</b><span>Si majster zberateľ.</span></div>`:
    `<button type="button" id="eggGo" class="${e?"ready":""}" ${e?"":"disabled"}>${eggSVG(cur)}${e?`<i>${e}</i>`:""}</button><div class="eggt"><b>${e?(e===1?"Čaká na teba vajíčko!":`${e<5?"Čakajú":"Čaká"} na teba ${e} ${e<5?"vajíčka":"vajíčok"}!`):"Kde je ďalšie vajíčko?"}</b><span>${e?"Ťukni a pozri, čo sa vyliahne.":store.day.d===new Date().toDateString()&&store.day.n>=3?"Dnes ho už získaš len hrou naozaj. Za jednu sú hneď dve!":"Dohraj hru. Za hru naozaj dostaneš hneď dve!"}</span></div>`;
  if($("eggGo"))$("eggGo").onclick=openEgg;
  let prev=true;
  $("worlds").innerHTML=SVETY.map((w,i)=>{const n=have(w),open=prev||n>0;prev=n===8||(i===0);return `<button type="button" data-wk="${w.k}" ${open?"":"disabled"} class="${n===8?"full":""}"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${w.bg("t_"+w.k)}</svg><span class="minis">${w.st.map((s,j)=>store.got[w.k+j]?`<span>${s[0]}</span>`:"").join("")}</span><b>${open?w.n:"Tajný svet"}</b><small>${open?n+" z 8":"Čoskoro sa otvorí"}</small></button>`}).join("");
  const cs=SVETY.filter(w=>have(w)===8);
  $("colors").innerHTML=cs.length?[["","Tyrkysový Nudi","#6fdcc6"],...cs.map(w=>[w.col,w.cn,w.col==="duhovy"?"conic-gradient(#ff6f7d,#ffe45e,#6fd98a,#5cb8ff,#a77bff,#ff6f7d)":LIDS[w.col][0]])].map(c=>`<button type="button" data-col="${c[0]}" aria-pressed="${(store.color||"")===c[0]}" aria-label="${c[1]}" style="background:${c[2]}"></button>`).join(""):"";
}
