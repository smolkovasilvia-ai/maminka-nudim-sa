/* Dotyky na postavičku: každé miesto na tele a každý druh dotyku má vlastnú reakciu aj zvuk, ktorý k nej patrí.
   Ťuk, hladkanie, podržanie, rýchle ťukanie; keď si ho nikto nevšíma, zadrieme a budí sa postupne. */
const RZV={
  /* chichot: krátke „hi“ slabiky, sila 1 až 3 = koľko ich je a ako vysoko vyletia */
  hihi:n=>zahrajZvuk((z,t)=>{let x=t;for(let i=0;i<3+n*2;i++){const f=350+n*35+i%3*28+rnd(24);z.hlas(x,[f*1.16,f],.085,.55+n*.08,480,2300,.014);z.sum(x,.05,.06,3200);x+=.115-n*.008}}),
  haha:()=>zahrajZvuk((z,t)=>{let x=t;for(let i=0;i<9;i++){const f=400-i*13+rnd(20);z.sum(x,.05,.13,1500);z.hlas(x+.02,[f*1.12,f*.92],.11,.95,820,1450,.012);x+=.125}z.hlas(x+.12,[250,420,300],.32,.6,700,1700,.09)}),
  chrap:()=>zahrajZvuk((z,t)=>{for(let i=0;i<15;i++){z.sum(t+i*.048,.045,.2+Math.sin(i/14*3.14)*.42,[250+i*14],"bandpass",.008,3);z.ton(t+i*.048,72+i,.042,.18,"triangle",.006)}z.sum(t+.95,.75,.13,[1100,500],"bandpass",.2,1.5);z.ton(t+1,[880,1050,760],.6,.05,"sine",.18)}),
  mrmle:()=>zahrajZvuk((z,t)=>{[[190,160],[175,185],[205,150]].forEach((f,i)=>z.hlas(t+i*.2,f,.19,.75,330,900,.03))}),
  ziv:()=>zahrajZvuk((z,t)=>{z.sum(t,.6,.16,[700,1900],"bandpass",.35);z.hlas(t+.35,[230,390,340,210,150],1.35,1,760,1250,.3);z.sum(t+1.45,.5,.14,[1500,600],"bandpass",.08)}),
  kych:()=>zahrajZvuk((z,t)=>{z.hlas(t,[290,340],.17,.55,750,1300,.06);z.sum(t,.2,.12,[900,2000],"bandpass",.1);z.hlas(t+.32,[320,410],.2,.65,750,1300,.06);z.sum(t+.32,.22,.14,[1000,2400],"bandpass",.1);z.sum(t+.72,.3,.85,[5200,1800],"bandpass",.004,.7);z.hlas(t+.74,[520,300],.24,1,380,2300,.008)}),
  prad:()=>zahrajZvuk((z,t)=>{for(let i=0;i<26;i++){const s=Math.sin(i/25*3.14);z.ton(t+i*.036,56+s*7,.034,.42*s+.05,"sawtooth",.007,["lowpass",420,1]);z.sum(t+i*.036,.03,.07*s+.01,420)}z.hlas(t+.95,[330,400,350],.35,.3,420,1300,.1)}),
  cink:()=>zahrajZvuk((z,t)=>[2093,2637,3136,4186].forEach((f,i)=>{z.ton(t+i*.07,f,.9-i*.1,.13,"sine",.003);z.ton(t+i*.07,f*2.76,.25,.03)})),
  pac:()=>zahrajZvuk((z,t)=>{z.sum(t,.012,.9,1900,"bandpass",.001,.8);z.sum(t+.01,.1,.75,1150,"bandpass",.002,.9);z.hlas(t+.16,[330,520,590],.38,.75,620,1900,.03)}),
  cmuk:()=>zahrajZvuk((z,t)=>{z.ton(t,[520,1500],.075,.4,"sine",.02);z.sum(t+.07,.025,.6,2600,"bandpass",.001,2);z.hlas(t+.26,[430,560,500],.34,.35,420,2200,.05)}),
  mnam:()=>zahrajZvuk((z,t)=>{for(const d of[0,.17,.34])z.sum(t+d,.05,.5,1300+rnd(900),"bandpass",.004,2);z.hlas(t+.55,[240,330,250],.45,.75,330,1000,.07)}),
  aha:()=>zahrajZvuk((z,t)=>{z.hlas(t,[250,230],.12,.7,800,1300,.02);z.hlas(t+.19,[300,470],.3,.85,800,1300,.03);z.ton(t+.5,1568,.9,.2);z.ton(t+.5,3136,.5,.07)}),
  boing:()=>zahrajZvuk((z,t)=>{for(const d of[0,.3])z.ton(t+d,[170,430,250,330],.26,.35,"triangle",.004);z.hlas(t+.62,[460,560],.12,.5,480,2200,.02)}),
  such:()=>zahrajZvuk((z,t)=>{for(const d of[0,.2,.4])z.sum(t+d,.17,.3,[2600,5200],"bandpass",.06,.7);z.hlas(t+.6,[380,520,440],.3,.45,480,2000,.05)}),
  au:()=>zahrajZvuk((z,t)=>{z.hlas(t,[430,540,380],.24,.8,780,1500,.012);z.hlas(t+.3,[330,300],.18,.5,400,1000,.03)}),
  nafuk:()=>zahrajZvuk((z,t)=>{z.sum(t,.75,.3,[600,2600],"bandpass",.3);z.ton(t,[150,330],.75,.14,"triangle",.2)}),
  pfff:()=>zahrajZvuk((z,t)=>{for(let i=0;i<16;i++)z.hlas(t+i*.042,[230-i*8+rnd(26),170-i*5],.042,.9-i*.035,500,1300,.004);z.sum(t,.7,.3,[3400,900],"bandpass",.01)}),
  gula:()=>zahrajZvuk((z,t)=>{z.ton(t,[700,180],.5,.18,"sine",.02);z.ton(t+.5,[120,50],.25,.7,"sine",.003);z.sum(t+.5,.07,.3,500)}),
  kuk:()=>zahrajZvuk((z,t)=>{z.ton(t,[500,1300],.2,.16,"sine",.03);z.hlas(t+.62,[560,540],.15,.8,380,1000,.02);z.hlas(t+.84,[440,425],.25,.8,380,1000,.02)}),
  spev:()=>zahrajZvuk((z,t)=>[0,4,7,12,7,9,12].forEach((n,i)=>{const f=294*2**(n/12);z.hlas(t+i*.2,[f*.97,f,f],i===6?.6:.2,.7,650+i%2*180,1500,.03)})),
  prd:()=>zahrajZvuk((z,t)=>{for(let i=0;i<11;i++)z.hlas(t+i*.036,[105-i*3+rnd(22),80],.036,1.1,260,560,.004);let x=t+.62;for(let i=0;i<5;i++){z.hlas(x,[430-i*10,370],.09,.6,480,2300,.012);x+=.11}}),
  rano:()=>zahrajZvuk((z,t)=>{z.hlas(t,[330,470,440],.34,.8,620,1900,.03);z.hlas(t+.4,[470,620],.24,.75,480,2200,.02)})
};
/* miesto na tele: [stred x, y, polomer] v súradniciach obrázka */
const TELO=[["hviezda",650,86,98],["ruka",131,456,100],["karta",640,612,112],["oko",331,367,68],["oko",560,422,68],["usta",424,500,82],["licko",268,447,52],["licko",572,512,48]];
/* reakcia: [nálada, ako dlho, zvuk, čo povie, čo vyletí] */
const DOTYK={
hviezda:[["hvd",1300,"cink","Cink! To je moja hviezdička!","⭐✨"],["toci",900,"cink","Zaželaj si niečo!","🌟✨"]],
ruka:[["tlap",800,"pac","Daj päť!","👋"],["tlap",800,"pac","Tľap! Sme tím!","✨"]],
karta:[["cud",1000,"aha","Aha! Mám nápad!","💡"],["jump",700,"aha","Poď, niečo vymyslíme!","💡🌈"]],
oko:[["zmurk",900,"au","Au, oko! Hihi, žmurk!",""],["zmurk",900,"cmuk","Žmurk, žmurk!","✨"]],
usta:[["eat",900,"mnam","Mňam! Čo mi dáš?","🍪"],["kych",1300,"kych","Ha… ha… hapčí!","💨"]],
licko:[["laska",1500,"cmuk","Cmuk! To bola pusinka.","💋💗"],["laska",1500,"prad","Mmm, líčko sa mi červená.","💗"]],
vlasy:[["strap",1000,"such","Učeš ma, som ‹strapatý¦strapatá›!","✨"],["strap",1000,"such","Pozor na môj účes!","💇"]],
nohy:[["jump",700,"boing","Hop! Moje nožičky!","💫"],["dance",1600,"boing","Nôžky chcú tancovať!","🎵"]],
brusko:[["smiech",1000,"hihi1","Hihi, to šteklí!",""],["smiech",1000,"hihi1","Nie na bruško, hihi!",""],["smiech",1000,"hihi1","Ešte, ešte!",""]]
};
const VZACNE=[["kuk",1500,"kuk","Kuk! Tu som!","✨"],["dance",1900,"spev","La la la, spievam si!","🎵🎶"],["cud",1500,"prd","Ups! To som ‹nebol¦nebola› ja!","💨"]];
const stavy=new WeakMap(),stavN=el=>stavy.get(el)||(stavy.set(el,{tuky:[],zas:{},faza:0}),stavy.get(el));
/* čo povie: v detskom svete do bubliny, inde sa bublina na chvíľu objaví nad ním */
function povie(el,t){
  if(el.id==="kidNudi"){$("kidHello").textContent=t;return}
  document.querySelectorAll(".rec").forEach(x=>x.remove());const r=el.getBoundingClientRect(),b=document.createElement("div");b.className="rec";b.setAttribute("role","status");b.textContent=nn(t);document.body.append(b);
  b.style.left=Math.max(8,Math.min(innerWidth-b.offsetWidth-8,r.left+r.width/2-b.offsetWidth/2))+"px";b.style.top=Math.max(8,r.top-b.offsetHeight+6)+"px";setTimeout(()=>b.remove(),2000);
}
function vyleti(el,co){
  if(calmMotion()||!co)return;const E=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter("sk",{granularity:"grapheme"}).segment(co)].map(x=>x.segment):co.match(/.\ufe0f?/gu),r=el.getBoundingClientRect();
  for(let i=0;i<6;i++){const s=document.createElement("i");s.className="vyl";s.setAttribute("aria-hidden","true");s.textContent=E[i%E.length];s.style.cssText=`left:${r.left+r.width*(.2+Math.random()*.6)}px;top:${r.top+r.height*(.25+Math.random()*.3)}px;--dx:${rnd(90)-45}px;animation-delay:${i*90}ms`;s.onanimationend=()=>s.remove();document.body.append(s);setTimeout(()=>s.remove(),2600)}
}
const zvukR=k=>{const m=k.match(/^(\D+)(\d?)$/);RZV[m[1]](+m[2]||1)};
function urob(el,r){ac();mood(el,r[0],r[1]);zvukR(r[2]);povie(el,r[3]);vyleti(el,r[4]);if(navigator.vibrate&&snd.on)try{navigator.vibrate(12)}catch(e){}}
const dalsia=(S,k,L)=>{if(!(S.zas[k]||[]).length)S.zas[k]=shuffle(L);return S.zas[k].pop()};
const spiN=el=>stavN(el).faza>0;
function zaspi(el){const S=stavN(el);S.faza=1;clearTimeout(S.T);el.dataset.base="happy";clearTimeout(el._t);mood(el,"sleepy");povie(el,"Zzz… zobuď ma!")}
/* budenie na tri razy: zamrmle, zívne a natiahne sa, vyskočí */
function budi(el){
  const S=stavN(el);ac();clearTimeout(S.T);
  if(S.faza===1){S.faza=2;clearTimeout(el._t);mood(el,"mrk");RZV.mrmle();povie(el,"Mmm… ešte päť minút…");S.T=setTimeout(()=>{if(el.isConnected&&S.faza===2){zaspi(el);RZV.chrap()}},6000)}
  else if(S.faza===2){S.faza=3;clearTimeout(el._t);mood(el,"ziva",1900);RZV.ziv();povie(el,"Uááá… naťahujem sa…");S.T=setTimeout(()=>{if(S.faza===3)rano(el)},2000)}
  else rano(el);
}
function rano(el){const S=stavN(el);S.faza=0;S.tuky=[];mood(el,"jump",700);RZV.rano();povie(el,["Dobré ráno! Poď sa hrať!","Som hore! Čo podnikneme?"][rnd(2)]);vyleti(el,"☀️✨")}
function kdeN(el,x,y){
  const s=el.querySelector("svg.nudi");if(!s||x==null)return "brusko";const m=s.getScreenCTM();if(!m)return "brusko";const p=new DOMPoint(x,y).matrixTransform(m.inverse());
  const t=TELO.find(q=>Math.hypot(p.x-q[1],p.y-q[2])<q[3]);return t?t[0]:p.y>722?"nohy":p.y<232?"vlasy":"brusko";
}
function tukniN(el,x,y){
  const S=stavN(el),t=Date.now();if(S.faza)return budi(el);if(S.stop>t)return;
  S.tuky=[...S.tuky.filter(q=>t-q<1900),t];const n=S.tuky.length;
  /* rýchle ťukanie: smiech silnie, až sa zvalí */
  if(n>=7){S.tuky=[];S.stop=t+1900;return urob(el,["valaj",1900,"haha","Hahaha! Dosť, vzdávam sa!","😂"])}
  if(n>=4)return urob(el,["smiech",1100,n>=6?"haha":"hihi"+(n-2),n>=6?"Hahaha, už nemôžem!":"Hihihi, prestaň! Nie, neprestaň!",""]);
  if(n===1&&Math.random()<.08)return urob(el,dalsia(S,"vzac",VZACNE));
  const k=kdeN(el,x,y);urob(el,dalsia(S,k,DOTYK[k]));
}
const HLADK=["Mmm, hladkaj ma ešte…","To je príjemné…","Som ako mačiatko, vrrr…"];
let dotN=null,dotKlik=0;const NA="#kidNudi,#homeNudi,#fn,.shead .gn,#bn";
document.addEventListener("pointerdown",e=>{
  const el=e.target.closest&&e.target.closest(NA);if(!el||e.button>0||dotN)return;
  dotN={el,id:e.pointerId,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,d:0,h:0,drz:0};
  dotN.T=setTimeout(()=>{if(!dotN||dotN.d>14||spiN(el))return;dotN.drz=1;clearTimeout(el._t);mood(el,"nafuk");ac();RZV.nafuk();povie(el,"Fúúúú, som balón!")},520);
},{passive:true});
document.addEventListener("pointermove",e=>{
  if(!dotN||dotN.id!==e.pointerId)return;dotN.d+=Math.hypot(e.clientX-dotN.px,e.clientY-dotN.py);dotN.px=e.clientX;dotN.py=e.clientY;
  if(dotN.drz||dotN.d<70)return;const t=Date.now();if(t-dotN.h<1250)return;dotN.h=t;
  if(spiN(dotN.el))return budi(dotN.el);urob(dotN.el,["laska",1500,"prad",HLADK[rnd(HLADK.length)],"💗"]);
},{passive:true});
const pustN=e=>{
  if(!dotN||dotN.id!==e.pointerId)return;const d=dotN;dotN=null;clearTimeout(d.T);dotKlik=Date.now();
  if(d.drz){mood(d.el,"sfuk",900);RZV.pfff();return povie(d.el,"Pffff! A zase som ‹malý¦malá›.")}
  if(e.type==="pointerup"&&!d.h&&d.d<24)tukniN(d.el,d.x,d.y);
};
document.addEventListener("pointerup",pustN);document.addEventListener("pointercancel",pustN);
/* podržanie na mobile nesmie otvoriť ponuku obrázka */
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest(NA))e.preventDefault()});
/* klávesnica a čítačka obrazovky */
document.addEventListener("click",e=>{const el=e.target.closest&&e.target.closest(NA);if(el&&Date.now()-dotKlik>500){dotKlik=Date.now();tukniN(el)}});
let kidT=0;
function sleepyLater(){clearTimeout(kidT);kidT=setTimeout(()=>{const el=$("kidNudi");if(!$("kidsv").hidden&&$("over").hidden&&!dotN&&!spiN(el))zaspi(el)},16000)}
for(const t of["pointerup","keyup"])$("kidNudi").addEventListener(t,sleepyLater);
