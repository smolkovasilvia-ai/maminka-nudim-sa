/* Nudiho kapela: zvuky, čarovný podmaz, nahrávanie ťuknutí (nie mikrofónu) a uloženie do MP3.
   Zvuk = funkcia (z, t), kde z je nástrojáreň nad ľubovoľným AudioContextom, takže to isté hrá naživo aj do súboru. */
const nastroje=(a,out)=>{
  const gain=(t,len,vol,at)=>{const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+len);g.connect(out);return g};
  const z={
    /* tón: výšky f môžu byť viaceré body v čase */
    ton(t,f,len,vol=.2,type="sine",at=.008,filt){
      const o=a.createOscillator(),F=[].concat(f);o.type=type;o.frequency.setValueAtTime(F[0],t);F.slice(1).forEach((x,i)=>o.frequency.exponentialRampToValueAtTime(x,t+len*(i+1)/(F.length-1)));
      let n=o;if(filt){const q=a.createBiquadFilter();q.type=filt[0];q.frequency.value=filt[1];q.Q.value=filt[2]||1;o.connect(q);n=q}
      n.connect(gain(t,len,vol,at));o.start(t);o.stop(t+len+.03)},
    sum(t,len,vol,f,typ="bandpass",at=.004,q=1){
      const b=a.createBuffer(1,Math.ceil(a.sampleRate*len),a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      const s=a.createBufferSource(),x=a.createBiquadFilter(),F=[].concat(f);x.type=typ;x.Q.value=q;x.frequency.setValueAtTime(F[0],t);if(F[1])x.frequency.exponentialRampToValueAtTime(F[1],t+len);s.buffer=b;s.connect(x).connect(gain(t,len,vol,at));s.start(t)},
    /* struna: krátky šum, ktorý sa v slučke vyhladzuje */
    struna(t,f){
      const k=z.S||(z.S={});if(!k[f]){const R=a.sampleRate,b=a.createBuffer(1,R*1.4|0,R),d=b.getChannelData(0),N=Math.round(R/f);let m=0;for(let i=0;i<N;i++){d[i]=Math.random()*2-1;m+=d[i]/N}for(let i=0;i<N;i++)d[i]-=m;for(let i=N;i<d.length;i++)d[i]=.498*(d[i-N]+d[i-N+1]);k[f]=b}
      const s=a.createBufferSource();s.buffer=k[f];s.connect(gain(t,1.35,.55,.003));s.start(t)},
    /* zvuk vypočítaný vopred bod po bode; f(R) vráti vzorku */
    vzorka(t,k,f,vol){const S=z.V||(z.V={});if(!S[k]){const d=f(a.sampleRate),b=a.createBuffer(1,d.length,a.sampleRate);b.getChannelData(0).set(d);S[k]=b}
      const s=a.createBufferSource(),g=a.createGain();g.gain.value=vol;s.buffer=S[k];s.connect(g).connect(out);s.start(t)},
    /* hlas zvieratka: bzučivý tón cez dva rezonátory */
    hlas(t,f,len,vol,f1,f2,at=.03){z.ton(t,f,len,vol,"sawtooth",at,["bandpass",f1,3]);z.ton(t,f,len,vol*.7,"sawtooth",at,["bandpass",f2,5])}
  };
  return z;
};
/* rezonátor: dutina úst alebo telo nástroja */
const rezon=(R,f,b)=>{const c=-Math.exp(-2*Math.PI*b/R),q=2*Math.exp(-Math.PI*b/R)*Math.cos(2*Math.PI*f/R),g=1-q-c;let y=0,y1=0;return x=>{const v=g*x+q*y+c*y1;y1=y;y=v;return v}};
const naplno=(d,k=.9)=>{let m=0;for(const x of d)m=Math.max(m,Math.abs(x));if(m)for(let i=0;i<d.length;i++)d[i]*=k/m;return d};
/* detský smiech „hahaha“: výdych „h“, potom hlasivky cez ústa otvorené na „a“; každé „ha“ je nižšie a tichšie */
const smiech=R=>{
  const S=[[0,.13,390,.8],[.17,.13,455,1],[.34,.12,430,.95],[.5,.12,400,.85],[.655,.11,370,.7],[.81,.16,335,.5]],d=new Float32Array(R*1.1|0);
  const F=[rezon(R,980,110),rezon(R,1560,140),rezon(R,3150,220),rezon(R,4300,320)],A=[1,.75,.32,.16];let fz=0,lp=0;
  for(let i=0;i<d.length;i++){const t=i/R;let hl=0,dy=.0,f=350;
    for(const[o,l,v,s]of S){const u=t-o;if(u>-.045&&u<l+.05){const na=Math.min(1,Math.max(0,u/.018)),von=Math.min(1,Math.max(0,(l-u)/.05));if(u>=0&&u<l){hl=s*na*von;f=v*(1.1-.22*u/l)}dy=Math.max(dy,s*(u<.02?Math.min(1,(u+.045)/.03):.16*von))}}
    fz+=f*(1+.012*Math.sin(t*38)+.01*(Math.random()-.5))/R;fz%=1;
    /* hlasivky: otvoria sa pomaly, zavrú rýchlo */
    const g=fz<.6?.5-.5*Math.cos(Math.PI*fz/.6):fz<.76?Math.cos(Math.PI/2*(fz-.6)/.16):0;const x=(g-lp)*hl*9+(Math.random()*2-1)*dy*.55;lp=g;
    for(let k=0;k<4;k++)d[i]+=F[k](x)*A[k]}
  return naplno(d)};
/* prdík: nepravidelné pufnutia vzduchu, najprv husté, na konci sa rozsypú */
const prdik=R=>{
  const D=.95,d=new Float32Array(R*1.15|0),F=[rezon(R,150,90),rezon(R,360,150),rezon(R,820,320)],A=[1,.8,.3];let dalsi=0,puf=0,blud=0,od=0;
  for(let i=0;i<d.length;i++){const t=i/R,u=t/D;
    if(t>=dalsi&&u<1){blud=blud*.8+(Math.random()-.5)*.22;const f=(u<.12?95+u*300:u<.7?128-(u-.12)*75:84-(u-.7)*170)*(1+blud);dalsi=t+1/f+(u>.74&&Math.random()<.35?.02+Math.random()*.03:0);puf=(.75+Math.random()*.4)*Math.min(1,u*25)*(u>.7?1-(u-.7)*2:1);od=t}
    const s=t-od,e=puf*Math.exp(-s*420)*Math.min(1,s*3500),x=e*(1+.7*(Math.random()*2-1));
    for(let k=0;k<3;k++)d[i]+=F[k](x)*A[k]}
  let q=0;for(let i=0;i<d.length;i++){q+=(d[i]-q)*.004;d[i]-=q}
  naplno(d,2.2);for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]);return naplno(d)};
const HRKAL='<svg class="ik" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2b2140" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M27 37L10 54" stroke-width="10"/><path d="M27 37L10 54" stroke="#ffd23f" stroke-width="5"/><ellipse cx="39" cy="25" rx="19" ry="16" transform="rotate(-45 39 25)" fill="#ff6f59"/><path d="M28 21q9 1 15 15M34 12q11 3 17 17" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M55 44l4 4M47 49l2 6M16 14l-5-3M20 7l-1-5" fill="none"/></g></svg>';
const TAMBUR='<svg class="ik" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2b2140" stroke-width="3"><circle cx="32" cy="32" r="25" fill="#ff8a1f"/><circle cx="32" cy="32" r="16" fill="#fff4dc"/><g fill="#ffd23f"><circle cx="32" cy="9" r="6"/><circle cx="52" cy="21" r="6"/><circle cx="52" cy="43" r="6"/><circle cx="32" cy="55" r="6"/><circle cx="12" cy="43" r="6"/><circle cx="12" cy="21" r="6"/></g></g></svg>';
const STUPNICA=[262,294,330,392,440,523,587,659,784],FAREB=["#e5383b","#ff6f59","#ff8a1f","#ffd23f","#7ccf5a","#2f9e4f","#39a7e8","#2474d4","#7a4fd0"];
const tony=f=>STUPNICA.map((x,i)=>["",`Tón ${i+1}`,(z,t)=>f(z,t,x)]);
/* sada: obrázok, názov, 9 zvukov [obrázok, názov, zvuk]; poradie nemeniť, nahrávky si pamätajú číslo */
const SADY=[
["🎹","Klavír",tony((z,t,f)=>{z.ton(t,f,1.1,.3,"triangle",.005);z.ton(t,f*2,.6,.09,"sine",.005);z.ton(t,f*3,.3,.04,"sine",.004)})],
["🎸","Gitara",tony((z,t,f)=>z.struna(t,f/2))],
["🎺","Trúbka",tony((z,t,f)=>{z.ton(t,f,.5,.2,"sawtooth",.04,["lowpass",f*4,2]);z.ton(t,f*1.004,.5,.1,"square",.05,["lowpass",f*3,1])})],
["🥁","Bubny",[
["🥁","Veľký bubon",(z,t)=>{z.ton(t,[150,45],.35,.8,"sine",.004);z.sum(t,.03,.2,400)}],
["🪘","Bongo",(z,t)=>z.ton(t,[330,210],.2,.6,"sine",.003)],
["👏","Tlesk",(z,t)=>{for(const d of[0,.013,.027])z.sum(t+d,d>.02?.16:.03,.7,1500,"bandpass",.002,1.2)}],
["💥","Činel",(z,t)=>{z.sum(t,1,.3,6500,"highpass");z.sum(t,.12,.25,9000,"highpass")}],
["🔔","Zvonček",(z,t)=>{z.ton(t,1568,1.1,.2);z.ton(t,4230,.5,.07)}],
["🔺","Triangel",(z,t)=>{z.ton(t,2637,1.5,.13);z.ton(t,5920,.9,.05);z.ton(t,7900,.5,.03)}],
[HRKAL,"Hrkálka",(z,t)=>{z.sum(t,.07,.24,7000,"highpass",.02);z.sum(t+.11,.08,.3,7000,"highpass",.02)}],
["🪵","Drievko",(z,t)=>{z.ton(t,[1150,1000],.07,.5,"triangle",.002);z.ton(t,2300,.03,.15)}],
["🌕","Gong",(z,t)=>[[98,.4,2.4],[151,.22,2],[233,.14,1.6],[347,.08,1.2]].forEach(x=>z.ton(t,x[0],x[2],x[1],"sine",.012))]]],
["🐶","Zvieratká",[
["🐶","Haf",(z,t)=>{for(const d of[0,.24]){z.hlas(t+d,[260,420,190],.15,.9,700,1500,.01);z.sum(t+d,.08,.12,1200)}}],
["🐱","Mňau",(z,t)=>z.hlas(t,[480,760,700,420],.7,.7,1000,2300,.08)],
["🐮","Múú",(z,t)=>z.hlas(t,[120,150,140,105],1.1,1.1,320,700,.15)],
["🐑","Béé",(z,t)=>{for(let i=0;i<7;i++)z.hlas(t+i*.09,[310-i*4,290-i*4],.1,.75,650,1800,.015)}],
["🦆","Kač",(z,t)=>{for(const d of[0,.22])z.hlas(t+d,[300,240],.15,.9,1150,2700,.012)}],
["🐸","Kvak",(z,t)=>{for(let i=0;i<6;i++)z.hlas(t+i*.035,[150+i*22,130+i*22],.034,1.2,550,1300,.004);z.hlas(t+.26,[210,330],.2,1,800,1700,.01)}],
["🐔","Ko-ko",(z,t)=>{[0,.17,.34].forEach(d=>z.hlas(t+d,[430,340],.08,.7,1000,2200,.01));z.hlas(t+.52,[430,820,560],.32,.8,1200,2500,.03)}],
["🐦","Čvirik",(z,t)=>[0,.13,.26,.42].forEach((d,i)=>z.ton(t+d,[2600+i*150,4200,3000],.1,.22,"sine",.012))],
["🦁","Revúú",(z,t)=>{z.hlas(t,[95,170,130,70],1.2,1.2,420,950,.2);z.sum(t,1.1,.35,[700,250],"bandpass",.25)}]]],
["🚀","Smiešne",[
["🚀","Raketa",(z,t)=>{z.sum(t,1.3,.6,[250,3800],"bandpass",.5);z.ton(t,[80,420],1.2,.2,"sawtooth",.4,["lowpass",700])}],
["🫧","Bublinka",(z,t)=>{z.ton(t,[320,1300],.12,.4);z.ton(t+.13,[480,1700],.1,.3)}],
["🤖","Robot",(z,t)=>[440,880,330,660,550].forEach((f,i)=>z.ton(t+i*.09,f,.085,.13,"square",.004))],
["👻","Húúú",(z,t)=>{z.ton(t,[380,620,520,340],1.2,.3,"sine",.2);z.ton(t,[384,630,512,338],1.2,.15,"triangle",.25)}],
["🚂","Vláčik",(z,t)=>{for(const d of[0,.38])[311,370,466].forEach(f=>z.ton(t+d,f,d?.6:.26,.13,"triangle",.03));for(const d of[0,.38])z.sum(t+d,.25,.08,2500)}],
["🚨","Siréna",(z,t)=>z.ton(t,[620,980,620,980,620],1.2,.3,"triangle",.03)],
["😂","Smiech",(z,t)=>{for(let i=0;i<6;i++)z.hlas(t+i*.12,[430-i*18,350-i*18],.09,.8,900,1900,.012)}],
["💨","Prdík",(z,t)=>{for(let i=0;i<13;i++)z.hlas(t+i*.036,[105-i*3+Math.random()*22,80],.036,1.2,260,560,.004)}],
["✨","Kúzlo",(z,t)=>[1047,1319,1568,2093,2637,3136].forEach((f,i)=>z.ton(t+i*.055,f,.45,.12,"sine",.005))]]],
/* 60: vydarenejšie verzie; staré zvuky vyššie ostávajú kvôli uloženým nahrávkam */
["🎁","Nové",[
[TAMBUR,"Tamburína",(z,t)=>{z.ton(t,[260,170],.09,.35,"sine",.002);z.sum(t,.05,.35,1900,"bandpass",.001,.8);[0,.035,.085,.15].forEach((d,i)=>{[5150,6480,7930,9350].forEach((f,j)=>z.ton(t+d,f*(1+i*.013+j*.004),.2-i*.02,.05/(1+i*.5),"sine",.002));z.sum(t+d,.12,.16/(1+i*.5),8200,"highpass",.002)})}],
["😂","Smiech",(z,t)=>z.vzorka(t,"smiech",smiech,.6)],
["💨","Prdík",(z,t)=>z.vzorka(t,"prdik",prdik,.6)]]],
["🧚","Čarovné",[
["🧚","Víla",(z,t)=>[0,2,4,7,9,12,14,16,19,21,24].forEach((n,i)=>{z.ton(t+i*.045,784*2**(n/12),.55,.1,"sine",.003);z.ton(t+i*.045,2162*2**(n/12),.18,.02,"sine",.002)})],
["⭐","Hviezda",(z,t)=>[[1568,0],[2349,.12],[3136,.24]].forEach(([f,d])=>{z.ton(t+d,f,1,.16,"sine",.003);z.ton(t+d,f*2.76,.3,.04,"sine",.002)})],
["💎","Krištáľ",(z,t)=>[[523,.2],[526,.12],[1420,.1],[2710,.05],[4300,.025]].forEach(([f,v],i)=>z.ton(t,f,2.4-i*.3,v,"sine",.05))],
["🎁","Hracia skrinka",(z,t)=>[1047,1319,1568,1319,1760,1568].forEach((f,i)=>{z.ton(t+i*.17,f,.8,.17,"sine",.002);z.ton(t+i*.17,f*3.01,.2,.035,"sine",.002)})],
["⏰","Budík",(z,t)=>{for(let i=0;i<18;i++){const d=i*.055+(i>8?.25:0);z.ton(t+d,i%2?2480:2090,.07,.17,"sine",.002);z.ton(t+d,i%2?5320:4710,.04,.05,"sine",.002)}}],
["🌧️","Dážď",(z,t)=>{z.sum(t,2.2,.12,[5200,4200],"bandpass",.5,.5);for(let i=0;i<34;i++){const f=900+rnd(1900);z.ton(t+.08+Math.random()*1.8,[f,f*1.5],.035,.05+Math.random()*.1,"sine",.002)}}],
["🌊","Vlna",(z,t)=>{z.sum(t,2.4,1,[380,1500],"bandpass",1.1,.6);z.sum(t+1,1.5,.2,[4200,1700],"bandpass",.35,.5)}],
["🌬️","Vietor",(z,t)=>{z.sum(t,1.5,2.4,[380,1050],"bandpass",.7,7);z.sum(t+.8,1.6,2.2,[980,420],"bandpass",.5,7);z.sum(t,2.3,.4,500,"lowpass",.8)}],
["⚡","Hrom",(z,t)=>{z.sum(t,.12,.7,2600,"lowpass",.002);z.sum(t+.05,2.3,1.1,[420,70],"lowpass",.05);z.sum(t+.55,1.6,.7,[240,60],"lowpass",.25);z.ton(t+.05,[70,38],1.6,.35,"sine",.04)}]]]
];
/* čo sa v kapele naozaj ukazuje: obrázok, názov, čísla zvukov */
const rad9=s=>Array.from({length:9},(_,i)=>s*10+i);
const KARTY=[["🎹","Klavír",rad9(0)],["🎸","Gitara",rad9(1)],["🎺","Trúbka",rad9(2)],["🥁","Bubny",[30,31,32,33,34,35,36,60,38]],["🧚","Čarovné",rad9(7)],["🚀","Smiešne",[50,51,52,53,54,55,61,62,58]]];
const zvukC=id=>SADY[id/10|0][2][id%10];

/* ---------- Čarovný podmaz: hracia skrinka, ktorá hrá stále dookola a ladí s klavírom, gitarou aj trúbkou ---------- */
const PODM={t:.3,n:64,v:.8,m:"2.3.5.7.7.6.5.4.4.5.6.5.3.......2.3.5.7.7.6.5.3.4.5.4.3.1.2.3...",s:[523,587,659,784,880,1047,1175,1319],
  a:[[131,196,262,330],[110,165,220,262],[87,131,175,220],[98,147,196,294],[131,196,262,330],[82,165,196,247],[87,131,175,220],[98,147,196,294]]};
function podmKrok(z,t,k){
  k%=PODM.n;const A=PODM.a[k>>3],c=PODM.m[k],q=k%8;
  if(!q)A.forEach((f,i)=>{z.ton(t,f,2.75,i?.055:.11,"sine",.5);if(i>1)z.ton(t,f*2.004,2.6,.018,"triangle",.8)});
  z.ton(t,A[[0,2,3,2,1,2,3,2][q]]*2,.5,.045,"triangle",.006);
  if(c!=="."){const f=PODM.s[+c];z.ton(t,f,1.3,.13,"sine",.003);z.ton(t,f*2,.6,.035,"sine",.003);z.ton(t,f*4.02,.16,.018,"sine",.002);z.ton(t+.45,f,.8,.03,"sine",.01)}
  if(k%32===28)[2093,2349,2637,3136,3520,4186].forEach((f,i)=>z.ton(t+i*.07,f,.7,.03,"sine",.004))}
/* hrá podľa hodín zvuku; faza = kde v melódii začať (ms), dlzka = kedy skončiť (ms) */
function podmaz(a,faza=0,dlzka=Infinity,odkedy=a.currentTime+.08){
  const V=a.createGain(),z=nastroje(a,V),L=PODM.t*PODM.n,t0=odkedy-faza/1000,koniec=odkedy+dlzka/1000;V.gain.value=PODM.v;V.connect(mix(a));let k=Math.ceil(faza/1000/PODM.t-.01),bol=false;
  const stop=(s=.25)=>{if(bol)return;bol=true;clearInterval(iv);V.gain.setTargetAtTime(0,a.currentTime,s);setTimeout(()=>V.disconnect(),s*6000)};
  const krok=()=>{const n=a.currentTime;if(n>koniec)return stop();while(t0+k*PODM.t<Math.min(n+.5,koniec)){const kde=t0+k*PODM.t;if(kde>n-.05)podmKrok(z,Math.max(n,kde),k);k++}};
  const iv=setInterval(krok,120);krok();return{a,stop,faza:()=>((a.currentTime-t0)%L+L)%L*1000};
}
const zahraj=(z,t,id)=>SADY[id/10|0][2][id%10][2](z,t);
/* spoločná hlasitosť, ktorá drží aj viac zvukov naraz bez praskania */
const mix=a=>{const c=a.createDynamicsCompressor(),g=a.createGain();c.threshold.value=-14;c.ratio.value=6;c.attack.value=.003;g.gain.value=1.5;g.connect(c).connect(a.destination);return g};
const nahr=()=>Array.isArray(store.kap)?store.kap:store.kap=[];
const dlzka=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const MAXN=20,MAXMS=180000;

/* ---------- MP3: všetko prebehne v mobile, nič sa neposiela ---------- */
const nacitajLame=()=>window.lamejs?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="lame.min.js";s.onload=ok;s.onerror=()=>{s.remove();no(Error("lame"))};document.head.append(s)});
async function doMp3(r,krok){
  await nacitajLame();
  const R=44100,O=window.OfflineAudioContext||window.webkitOfflineAudioContext,zv={};
  /* každý použitý zvuk sa vykreslí raz a potom sa len pripočíta na správne miesto, aj dlhá nahrávka je tak hotová rýchlo */
  for(const id of new Set(r.ev.map(e=>e[1]))){const a=new O(1,Math.ceil(R*2.7),R);zahraj(nastroje(a,a.destination),0,id);
    zv[id]=(await new Promise((ok,no)=>{a.oncomplete=e=>ok(e.renderedBuffer);const p=a.startRendering();if(p&&p.catch)p.catch(no)})).getChannelData(0)}
  const d=new Float32Array(Math.ceil(R*(r.d/1000+2.8)));
  /* podmaz: jedno kolo melódie aj s dozvukom, položené za sebou */
  if(r.pm&&r.pm.length){const D=PODM.t*PODM.n,a=new O(1,Math.ceil(R*(D+3)),R),zz=nastroje(a,a.destination);for(let k=0;k<PODM.n;k++)podmKrok(zz,k*PODM.t,k);
    const q=(await new Promise((ok,no)=>{a.oncomplete=e=>ok(e.renderedBuffer);const p=a.startRendering();if(p&&p.catch)p.catch(no)})).getChannelData(0),N=Math.round(R*D);
    for(const[s,e,f]of r.pm){const S=s/1000*R|0,E=Math.min(d.length,(e/1000+.9)*R|0),F=Math.round(f/1000*R);for(let i=S;i<E;i++){const p=(i-S+F)%N,h=e/1000*R,g=i>h?Math.max(0,1-(i-h)/(R*.9)):1;d[i]+=(q[p]+(i-S+F>=N&&p+N<q.length?q[p+N]:0))*PODM.v*g}}}
  r.ev.forEach(e=>{const o=e[0]/1000*R|0,q=zv[e[1]];for(let i=0;i<q.length&&o+i<d.length;i++)d[o+i]+=q[i]});
  for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]*1.3);
  /* koncové ticho preč, hlasitosť na rovnakú úroveň */
  let m=0,end=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m)m=v;if(v>.002)end=i}
  const k=m?.92/m:0,L=Math.min(d.length,end+R*.25|0),enc=new lamejs.Mp3Encoder(1,R,128),out=[],B=1152,s=new Int16Array(B);
  for(let i=0,n=0;i<L;i+=B,n++){s.fill(0);for(let j=0;j<B&&i+j<L;j++)s[j]=d[i+j]*k*32767;const x=enc.encodeBuffer(s);if(x.length)out.push(new Uint8Array(x));if(n%60===59){krok(i/L);await new Promise(f=>setTimeout(f))}}
  const x=enc.flush();if(x.length)out.push(new Uint8Array(x));return new Blob(out,{type:"audio/mpeg"});
}
const subor=(r,b)=>new File([b],(r.n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w .()-]+/g," ").replace(/ +/g," ").trim()||"Pesnicka")+".mp3",{type:"audio/mpeg"});
/* v mobile otvorí okno na uloženie alebo poslanie, v počítači stiahne súbor; false = treba ešte jedno ťuknutie */
async function ulozSubor(f){
  if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[f]})){
    try{await navigator.share({files:[f],title:f.name});return true}catch(e){if(e.name==="AbortError")return true;if(e.name==="NotAllowedError"&&!(navigator.userActivation&&navigator.userActivation.isActive))return false}}
  const u=URL.createObjectURL(f),l=document.createElement("a");l.href=u;l.download=f.name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return true;
}

HRY.push({k:"kapela",n:"‹Nudiho¦Nudinkina› kapela",v:"od 1 roka",c:"#c7b8f5",e:"🥁",run(el,win){
  let sada=0,pm=null,n=0,t=0,z=null,zc=null,rec=null,RT=0,hra=null,viaP=0;const mp3={};
  const zvuk=()=>{const a=ac();if(a&&zc!==a){zc=a;z=nastroje(a,mix(a))}return a};
  const tanec=()=>{const g=$("gn");if(!g)return;if(g.dataset.mood!=="dance")mood(g,"dance");clearTimeout(t);t=setTimeout(()=>{if($("gn")&&!pm)mood($("gn"),"happy")},900)};
  const hit=b=>{const id=+b.dataset.n,a=zvuk();if(a&&snd.on)zahraj(z,a.currentTime,id);
    if(rec)rec.ev.push([Math.round(performance.now()-rec.t0),id]);
    b.classList.remove("hit");void b.offsetWidth;b.classList.add("hit");tanec();if(++n===20&&!rec)$("gs").hidden=false};
  const pady=()=>{$("kt").innerHTML=KARTY.map((s,i)=>`<button type="button" data-s="${i}" aria-pressed="${i===sada}"><span aria-hidden="true">${s[0]}</span>${s[1]}</button>`).join("");
    $("kp").innerHTML=KARTY[sada][2].map((id,i)=>{const x=zvukC(id);return x[0]?`<button type="button" data-n="${id}"><span aria-hidden="true">${x[0]}</span><small>${x[1]}</small></button>`:`<button type="button" data-n="${id}" style="background:${FAREB[i]}" aria-label="${x[1]}"></button>`}).join("")};
  /* podmaz: zapnutie, vypnutie a zápis do nahrávky (od, do, miesto v melódii) */
  const pmZap=()=>{const a=ac();if(!a)return;pm=podmaz(a);if(rec)rec.pm.push([performance.now()-rec.t0,null,0])};
  const pmVyp=()=>{if(!pm)return;pm.stop();pm=null;const x=rec&&rec.pm[rec.pm.length-1];if(x&&x[1]===null)x[1]=performance.now()-rec.t0};
  const pmUkaz=()=>{const b=$("km");if(!b)return;b.setAttribute("aria-pressed",!!pm);b.querySelector("b").textContent=pm?"Zastaviť čarovný podmaz":"Spustiť čarovný podmaz";b.querySelector("small").textContent=pm?"Melódia hrá, pridaj sa k nej!":"Kúzelná melódia bude hrať s tebou";el.classList.toggle("caro",!!pm);if($("gn"))mood($("gn"),pm?"dance":"happy")};
  /* keď mobil zvuk medzitým zavrel a založil nový, podmaz sa rozbehne znova */
  const pmStraz=setInterval(()=>{if(pm&&pm.a!==snd.ac&&!document.hidden){pmVyp();pmZap();pmUkaz()}},900);
  const cudl=()=>{const b=$("kr");if(!b)return;b.classList.toggle("ide",!!rec);b.innerHTML=rec?`<i></i>Stop ${dlzka(performance.now()-rec.t0)}`:"<i></i>Nahrávať";$("kl").hidden=!!rec;$("kl").textContent=`Nahrávky (${nahr().length})`;if(rec)$("gs").hidden=true;else if(n>=20)$("gs").hidden=false};
  /* uloží hneď po zastavení; ticho pred prvým ťuknutím sa odstrihne */
  const stopRec=()=>{clearInterval(RT);const r=rec;rec=null;if(!r||!r.ev.length)return null;
    const o=Math.max(0,r.ev[0][0]-150),ev=r.ev.map(e=>[e[0]-o,e[1]]),d=ev[ev.length-1][0]+600,L=nahr(),kon=performance.now()-r.t0;
    const P=r.pm.map(([s,e,f])=>[Math.max(0,Math.round(s-o)),Math.round(Math.min((e===null?kon:e)-o,d+600)),Math.round((f+Math.max(0,o-s))%(PODM.t*PODM.n*1000))]).filter(x=>x[1]-x[0]>200);let c=1;while(L.some(x=>x.n==="Pesnička "+c))c++;
    const x={id:Date.now().toString(36),n:"Pesnička "+c,ts:Date.now(),d,ev};if(P.length)x.pm=P;L.unshift(x);save();return x};
  const stopHra=()=>{if(!hra)return;clearInterval(hra.i);hra.P.forEach(p=>p&&p.stop(.08));try{hra.g.disconnect()}catch(e){}hra=null;el.querySelectorAll("[data-play]").forEach(b=>{b.textContent="▶";b.setAttribute("aria-label","Prehrať")})};
  const prehraj=(r,b)=>{const bol=hra&&hra.id===r.id;stopHra();if(bol)return;const a=ac();if(!a)return;
    const g=mix(a),zz=nastroje(a,g),t0=a.currentTime+.12;let i=0;const pP=(r.pm||[]).map(x=>[...x]),bezi=[];b.textContent="■";b.setAttribute("aria-label","Zastaviť");
    const krok=()=>{const now=a.currentTime-t0;while(pP.length&&pP[0][0]/1000<now+.4){const[s,e,f]=pP.shift();bezi.push(podmaz(a,f,e-s,t0+s/1000))}while(i<r.ev.length&&r.ev[i][0]/1000<now+.6){zahraj(zz,t0+Math.max(now,r.ev[i][0]/1000),r.ev[i][1]);i++}if(now<r.d/1000)tanec();if(now>r.d/1000+1.5)stopHra()};
    hra={id:r.id,g,P:bezi,i:setInterval(krok,150)};krok()};
  const hraj=()=>{
    stopHra();overBack=null;
    el.innerHTML=`<div class="ktabs" id="kt" role="group" aria-label="Nástroje"></div><div class="pads" id="kp"></div>${snd.on?"":`<button type="button" class="act" id="kz">Zvuky sú vypnuté. Zapnúť</button>`}<button type="button" class="podm" id="km" aria-pressed="false"><span class="pmg" aria-hidden="true"><i>✨</i>🎶</span><span><b></b><small></small></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button><div class="krow"><div class="gn" id="gn"></div><div><button type="button" class="krec" id="kr"></button><button type="button" class="act" id="kl"></button></div></div><button type="button" class="cta" id="gs" hidden>Koncert sa končí</button>`;
    mountNudi($("gn"),store.wear);mood($("gn"),"happy");pady();cudl();pmUkaz();
    $("km").onclick=()=>{if(pm)pmVyp();else{if(!snd.on){snd.on=store.sound=true;save();if($("kz"))$("kz").remove()}pmZap();const q=$("km").getBoundingClientRect();spark(q.left+36,q.top+q.height/2,14)}pmUkaz()};
    $("kt").onclick=e=>{const b=e.target.closest("[data-s]");if(b){sada=+b.dataset.s;pady()}};
    $("kp").onpointerdown=e=>{const b=e.target.closest("button");if(b){viaP=Date.now();hit(b)}};
    $("kp").onclick=e=>{const b=e.target.closest("button");if(b&&Date.now()-viaP>700)hit(b)};
    if($("kz"))$("kz").onclick=()=>{snd.on=store.sound=true;save();$("kz").remove()};
    $("kr").onclick=()=>{
      if(rec){if(stopRec())return zoznam(true);cudl();return toast("Nič sa nenahralo. Ťukaj na zvuky.")}
      if(nahr().length>=MAXN)return toast(`Máš už ${MAXN} nahrávok. Najprv nejakú vymaž.`);
      zvuk();rec={t0:performance.now(),ev:[],pm:pm?[[0,null,pm.faza()]]:[]};cudl();RT=setInterval(()=>{if(!rec)return;if(performance.now()-rec.t0>MAXMS){if(stopRec())return zoznam(true);return cudl()}cudl()},500)};
    $("kl").onclick=()=>zoznam();
    $("gs").onclick=()=>win("Bravó! To bol koncert!");
  };
  const zoznam=nova=>{
    overBack=hraj;pmVyp();el.classList.remove("caro");const L=nahr();
    el.innerHTML=`<div class="gn sm" id="gn"></div><p class="big">${nova?"Nahrané! Vypočuj si to":"Moje nahrávky"}</p>${L.length?`<div class="knah">${L.map(r=>`<div data-r="${esc(r.id)}"><button type="button" class="kpl" data-play aria-label="Prehrať">▶</button><label><input type="text" maxlength="40" value="${esc(r.n)}" aria-label="Názov nahrávky"><small>${dlzka(r.d)}</small></label><button type="button" class="act on" data-mp3>Uložiť MP3</button><button type="button" class="act" data-del>Vymazať</button></div>`).join("")}</div>`:'<p class="ktip">Zatiaľ tu nič nie je. Ťukni na Nahrávať a zahraj pesničku.</p>'}<button type="button" class="cta" id="kb">Späť ku kapele</button>`;
    mountNudi($("gn"),store.wear);mood($("gn"),"happy");$("over").scrollTop=0;$("kb").onclick=hraj;
    const K=el.querySelector(".knah");if(!K)return;const kt=e=>{const q=e.target.closest("[data-r]");return q&&nahr().find(x=>x.id===q.dataset.r)};
    K.onchange=e=>{const r=kt(e);if(r){r.n=e.target.value.trim()||"Pesnička";e.target.value=r.n;save()}};
    K.onclick=async e=>{const b=e.target.closest("button"),r=kt(e);if(!b||!r)return;
      if("play" in b.dataset)return prehraj(r,b);
      if("del" in b.dataset){if(!b.dataset.isto){b.dataset.isto=1;b.textContent="Naozaj?";setTimeout(()=>{if(b.isConnected){delete b.dataset.isto;b.textContent="Vymazať"}},3000);return}
        stopHra();store.kap=nahr().filter(x=>x!==r);delete mp3[r.id];save();return zoznam()}
      if(b.disabled)return;
      try{
        if(!mp3[r.id]){b.disabled=true;b.textContent="Pripravujem…";mp3[r.id]=await doMp3(r,p=>b.textContent=`Pripravujem ${Math.round(p*100)} %`)}
        b.disabled=false;b.textContent=await ulozSubor(subor(r,mp3[r.id]))?"Uložiť MP3":"Hotové, ťukni a ulož";
      }catch(x){b.disabled=false;b.textContent="Uložiť MP3";toast("MP3 sa nepodarilo vytvoriť. Skús to ešte raz.")}};
  };
  hraj();
  return()=>{clearTimeout(t);clearInterval(RT);clearInterval(pmStraz);if(rec&&stopRec())toast("Nahrávka je uložená v kapele.");pmVyp();el.classList.remove("caro");stopHra()};
}});
/* zvukové pexeso: bubny, čarovné a smiešne zvuky */
PEXO.push({k:"zvuky",n:"Zvuky",e:"🔊",o:[3,4,5].flatMap(k=>KARTY[k][2].map(id=>[zvukC(id)[0],zvukC(id)[1],id]))});
