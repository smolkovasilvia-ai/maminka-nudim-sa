/* Nudi: živá postavička, zvuky, hlas a konfety. */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const calmMotion=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* Oblečenie: súradnice sú v sústave hlavy, stred medzi očami je 0,0 a oči sú na x = ±118. */
const OUTFITS=[
{k:"okuliare",n:"Slnečné okuliare",s:2,d:'<path d="M-200-20H200" stroke="#2b2140" stroke-width="16"/><rect x="-198" y="-62" width="160" height="124" rx="46" fill="#2b2140"/><rect x="38" y="-62" width="160" height="124" rx="46" fill="#2b2140"/><path d="M-170-34l46-10M66-34l46-10" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".55"/>'},
{k:"ciapka",n:"Párty čiapka",s:5,d:'<path d="M-95-205L10-420 105-205q-100 42-200 0z" fill="#ff6f59"/><path d="M-62-272q72 34 136-2M-30-338q38 18 74-2" stroke="#ffd23f" stroke-width="18" fill="none"/><circle cx="10" cy="-420" r="28" fill="#fff"/>'},
{k:"motylik",n:"Motýlik",s:9,d:'<g transform="translate(6 192)"><path d="M0 0L-92-48q-18 48 0 96zM0 0L92-48q18 48 0 96z" fill="#7a4fd0"/><circle r="24" fill="#5a35a8"/></g>'},
{k:"sluchadla",n:"Slúchadlá",s:14,d:'<path d="M-268 0C-262-330 262-330 268 0" fill="none" stroke="#2b2140" stroke-width="26"/><rect x="-302" y="-52" width="62" height="124" rx="28" fill="#ff6f59"/><rect x="240" y="-52" width="62" height="124" rx="28" fill="#ff6f59"/>'},
{k:"koruna",n:"Kráľovská koruna",s:20,d:'<path d="M-130-200l-22-150 76 66L0-392l76 108 76-66-22 150q-130 44-260 0z" fill="#ffc21a" stroke="#d98f00" stroke-width="8" stroke-linejoin="round"/><circle cy="-238" r="19" fill="#ff6f59"/><circle cx="-78" cy="-240" r="13" fill="#39a7e8"/><circle cx="78" cy="-240" r="13" fill="#39a7e8"/>'},
{k:"kuchar",n:"Kuchárska čiapka",s:27,d:'<path d="M-112-205v-90a68 68 0 01-8-132 88 88 0 01160-34 78 78 0 0186 132l-14 124q-112 40-224 0z" fill="#fff" stroke="#cfd5e4" stroke-width="7"/><path d="M-112-250q112 38 226 0" fill="none" stroke="#cfd5e4" stroke-width="7"/>'},
{k:"pirat",n:"Pirátska páska",s:35,d:'<path d="M-270-92L262 62" stroke="#2b2140" stroke-width="16"/><path d="M-198-58q80-34 160 8 4 118-84 122-84-20-76-130z" fill="#2b2140"/>'},
{k:"fuzy",n:"Fúzy",s:45,d:'<path d="M0 62c-34-30-78-22-96 8-14 22-40 22-56 6 6 44 104 62 152 12 48 50 146 32 152-12-16 16-42 16-56-6-18-30-62-38-96-8z" fill="#5b3420"/>'},
{k:"maska",n:"Superhrdina",s:60,d:'<path fill-rule="evenodd" d="M-222-62q110-52 222-10 112-42 222 10-6 142-122 134Q38 66 0 26q-38 40-100 46-116 8-122-134zM-118-62a62 64 0 100 128 62 64 0 100-128zM118-62a62 64 0 100 128 62 64 0 100-128z" fill="#e0372c"/>'},
{k:"klobuk",n:"Čarodejník",s:80,d:'<path d="M-104-216Q-40-360 66-448q-8 110 44 232z" fill="#5a35a8"/><ellipse cy="-212" rx="196" ry="38" fill="#7a4fd0"/><path d="M-10-300l8 18 20 2-15 13 5 19-18-10-17 10 4-19-15-13 20-2z" fill="#ffd23f"/>'}
];

/* Postavička = pôvodný obrázok + kreslené oči, viečka a oblečenie. */
let nudiN=0;
function nudiSVG(wear){
  const u="n"+(++nudiN),o=OUTFITS.find(x=>x.k===wear);
  const eye=(cx,cy,ix,iy,k)=>`<g clip-path="url(#${u+k})"><ellipse cx="${cx}" cy="${cy}" rx="66" ry="70" fill="#fdf8f1"/><g class="iris"><circle cx="${ix}" cy="${iy}" r="48" fill="#0b7f94"/><path d="M${ix-40} ${iy+22}a48 48 0 0080 0 60 60 0 01-80 0z" fill="#25d3d0"/><circle cx="${ix}" cy="${iy-3}" r="35" fill="#081425"/><circle cx="${ix-14}" cy="${iy-26}" r="15" fill="#fff"/><circle cx="${ix+22}" cy="${iy+4}" r="7" fill="#fff"/></g><rect class="lid" x="${cx-80}" y="${cy-230}" width="160" height="152" fill="#6fdcc6" stroke="#2b8f86" stroke-width="7"/></g>`;
  return `<svg class="nudi" viewBox="0 -70 900 920" role="img" aria-label="Nudi"><defs><clipPath id="${u}a"><ellipse cx="331" cy="367" rx="63" ry="68" transform="rotate(8 331 367)"/></clipPath><clipPath id="${u}b"><ellipse cx="560" cy="422" rx="66" ry="68" transform="rotate(8 560 422)"/></clipPath></defs><g class="body"><image href="nudi.webp" width="900" height="849"/>${eye(331,367,338,376,"a")}${eye(560,422,552,428,"b")}${o?`<g class="wear" fill="none" transform="translate(445 395) rotate(13.4)">${o.d}</g>`:""}</g></svg>`;
}
function mountNudi(el,wear){el.innerHTML=nudiSVG(wear)}
/* nálady: happy, sleepy, think, dance, jump, freeze, eat */
function mood(el,m,ms){
  if(!el)return;el.dataset.mood="";void el.offsetWidth;el.dataset.mood=m;clearTimeout(el._t);
  if(ms)el._t=setTimeout(()=>el.dataset.mood=el.dataset.base||"happy",ms);
}
addEventListener("pointermove",look,{passive:true});addEventListener("pointerdown",look,{passive:true});
let lookT=0;
function look(e){
  const n=performance.now();if(n-lookT<40)return;lookT=n;
  document.querySelectorAll(".nudi").forEach(s=>{
    const r=s.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
    const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.47),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/120)*15;
    s.style.setProperty("--ex",dx/d*k+"px");s.style.setProperty("--ey",dy/d*k+"px");
  });
}

/* ---------- Zvuky (všetko sa skladá v prehliadači, bez súborov) ---------- */
const snd={ac:null,on:true};
function ac(){try{if(!snd.ac)snd.ac=new (window.AudioContext||window.webkitAudioContext)();if(snd.ac.state!=="running")snd.ac.resume().catch(()=>{});return snd.ac}catch(e){return null}}
function tone(f,at=0,len=.2,type="sine",vol=.18,to){
  if(!snd.on)return;const a=ac();if(!a)return;
  const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(a.destination);o.start(t);o.stop(t+len+.03);
}
function noise(len=.12,vol=.2,freq=1500){
  if(!snd.on)return;const a=ac();if(!a)return;
  const b=a.createBuffer(1,a.sampleRate*len,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type="bandpass";f.frequency.value=freq;g.gain.value=vol;s.buffer=b;s.connect(f).connect(g).connect(a.destination);s.start();
}
const sfx={
  tap:()=>tone(520,0,.08,"triangle",.1),
  pop:()=>tone(420+rnd(300),0,.11,"sine",.22,1300),
  giggle:()=>[0,.09,.18,.29].forEach((t,i)=>tone([620,760,680,880][i],t,.09,"triangle",.14)),
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.32,"triangle",.17)),
  no:()=>tone(240,0,.28,"triangle",.16,150),
  tick:()=>tone(1100,0,.035,"square",.05),
  yum:()=>{noise(.08,.25,900);setTimeout(()=>noise(.08,.25,700),130)},
  bell:()=>[0,.35,.7].forEach(t=>tone(880,t,.3,"sine",.2))
};

/* ---------- Hlas ---------- */
let speakBtn=null;
function say(text,o={}){
  if(!snd.on&&!o.force)return false;
  if(!("speechSynthesis" in window))return false;
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text),vs=speechSynthesis.getVoices();
    u.lang="sk-SK";u.rate=o.rate||1;u.pitch=o.pitch||1.25;
    const v=vs.find(v=>/^sk/i.test(v.lang))||vs.find(v=>/^cs/i.test(v.lang));if(v)u.voice=v;
    if(o.end)u.onend=u.onerror=o.end;
    speechSynthesis.speak(u);return true;
  }catch(e){return false}
}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
function readAloud(text,btn){
  const idle=()=>{if(speakBtn){speakBtn.textContent=speakBtn.dataset.l;speakBtn=null}};
  if(speakBtn){const same=speakBtn===btn;hush();idle();if(same)return}
  btn.dataset.l=btn.textContent;
  if(!say(text,{force:true,pitch:1,rate:.95,end:()=>{if(speakBtn===btn)idle()}})){toast("Tento prehliadač nevie čítať nahlas.");return}
  speakBtn=btn;btn.textContent="Zastaviť čítanie";
}

/* ---------- Konfety ---------- */
function confetti(){
  if(calmMotion())return;
  const c=document.createElement("canvas");c.className="conf";document.body.append(c);
  const x=c.getContext("2d"),w=c.width=innerWidth,h=c.height=innerHeight,col=["#ffd23f","#ff6f59","#35c9b0","#7a4fd0","#39a7e8","#fff"];
  const ps=Array.from({length:120},()=>({x:w/2+(Math.random()-.5)*w*.4,y:h*.45,vx:(Math.random()-.5)*15,vy:-7-Math.random()*13,r:4+Math.random()*6,a:Math.random()*6,c:col[rnd(col.length)]}));
  const t0=performance.now();
  (function f(t){x.clearRect(0,0,w,h);for(const p of ps){p.vy+=.4;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.a+=.16;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r,-p.r/2,p.r*2,p.r*(.4+.6*Math.abs(Math.cos(p.a))));x.restore()}
  if(t-t0<2600)requestAnimationFrame(f);else c.remove()})(t0);
}
let toastT=0;
function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3200)}
