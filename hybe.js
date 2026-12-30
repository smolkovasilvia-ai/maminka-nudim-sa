/* Pohyb a radosť: cvičiaci Nudi (ukazuje deťom, čo majú robiť), jeho reakcie, oslavy na konci hry a party v čarovných svetoch. */

/* ---------- Cvičiaci Nudi ----------
   Pohyb = zoznam póz, medzi ktorými sa plynulo prechádza dookola.
   Póza: L, P = ruky, l, p = nohy (ľavé a pravé na obrazovke) [x, y]; T = posun a otočenie trupu, H = posun a naklonenie hlavy,
   x, y, r = posun a náklon celého tela, s = šírka (−1 = otočený), b = ohnutie lakťov, m = ústa, o = oči, f = obrázok vedľa, d = trvanie v ms. */
const POZA={L:[-50,48],P:[50,48],l:[-17,96],p:[17,96],T:[0,0,0],H:[0,0,0],x:0,y:0,r:0,s:1,b:10,m:"smiech",o:"oci",f:null,d:420};
const STYRI={T:[14,22,-78],H:[-46,30,0],b:0},hr=(...a)=>a;
const POHYBY={
nos:hr({d:700},{P:[3,-33],b:26,d:350},{P:[3,-37],b:26,d:250},{P:[3,-33],b:26,d:900}),
tlesk:hr({L:[-40,6],P:[40,6],d:260},{L:[-5,12],P:[5,12],f:["✨",0,-6],d:200}),
skok:hr({T:[0,16,0],H:[0,18,0],L:[-44,64],P:[44,64],d:380},{y:-46,L:[-56,-52],P:[56,-52],l:[-22,88],p:[22,88],m:"hura",d:300},{T:[0,10,0],H:[0,12,0],d:240}),
otoc:hr({d:400},{s:.05,d:230},{s:-1,m:"nic",o:"nic",d:230},{s:-.05,m:"nic",o:"nic",d:230},{s:1,d:500}),
noha:hr({p:[24,66],L:[-66,4],P:[66,4],r:-3,d:600},{p:[24,66],L:[-66,-6],P:[66,14],r:4,m:"usta",d:600}),
mavaj:hr({P:[62,-44],d:240},{P:[42,-58],d:240}),
drep:hr({d:550},{T:[0,26,0],H:[0,28,0],l:[-26,96],p:[26,96],L:[-34,36],P:[34,36],d:750}),
brucho:hr({P:[-10,30],b:30,o:"zavrete",d:260},{P:[8,20],b:30,o:"zavrete",d:260},{P:[14,38],b:30,o:"zavrete",d:260},{P:[-2,46],b:30,o:"zavrete",d:260}),
prsty:hr({L:[-36,-70],P:[36,-70],d:700},{T:[0,14,0],H:[0,62,0],L:[-24,92],P:[24,92],d:900}),
zadok:hr({T:[-16,0,8],H:[8,0,5],L:[-44,30],P:[44,30],b:26,d:260},{T:[16,0,-8],H:[-8,0,-5],L:[-44,30],P:[44,30],b:26,d:260}),
tvar:hr({L:[-50,-66],P:[50,-66],m:"jazyk",o:"skulave",H:[0,0,-9],d:300},{L:[-58,-52],P:[58,-52],m:"jazyk",o:"skulave",H:[0,0,9],d:300}),
oci:hr({d:600},{o:"zavrete",H:[0,2,-5],d:900},{o:"zavrete",H:[0,2,5],d:900}),
hore:hr({d:500},{L:[-46,-88],P:[46,-88],m:"hura",d:420},{L:[-38,-94],P:[38,-94],m:"hura",d:420}),
objatie:hr({L:[-62,10],P:[62,10],d:550},{L:[20,24],P:[-20,30],b:24,o:"zavrete",H:[0,2,-6],f:["💛",52,-60],d:700},{L:[20,24],P:[-20,30],b:24,o:"zavrete",H:[0,2,6],f:["💛",52,-66],d:700}),
jazyk:hr({m:"usta",d:500},{m:"jazyk",d:800}),
medved:hr({...STYRI,x:-4,L:[-44,96],P:[-16,84],l:[30,96],p:[52,86],r:-3},{...STYRI,x:4,L:[-32,84],P:[-26,96],l:[40,86],p:[42,96],r:3,m:"hura"}),
kridla:hr({L:[-70,-34],P:[70,-34],d:300},{L:[-64,44],P:[64,44],y:-5,d:300}),
natiahni:hr({...STYRI,L:[-44,96],P:[-28,96],l:[36,96],p:[50,96],d:700},{T:[16,26,-62],H:[-52,58,-8],L:[-94,94],P:[-80,96],l:[34,96],p:[48,96],b:0,o:"zavrete",m:"hura",d:1100}),
dupni:hr({l:[-22,68],r:4,L:[-48,30],P:[48,30],d:320},{f:["💥",-46,92],d:170},{p:[22,68],r:-4,L:[-48,30],P:[48,30],d:320},{f:["💥",46,92],d:170}),
ticho:hr({P:[4,-16],b:26,m:"nic",o:"oci",l:[-17,96],p:[17,84],d:500},{P:[4,-16],b:26,m:"nic",H:[0,0,6],l:[-17,84],p:[17,96],d:500}),
svaly:hr({L:[-62,10],P:[62,10],d:450},{L:[-60,-34],P:[60,-34],b:38,m:"hura",d:380},{L:[-54,-42],P:[54,-42],b:44,m:"hura",d:420}),
vlacik:hr({L:[-46,20],P:[34,44],l:[-17,84],b:24,x:-5,f:["💨",58,-64],d:260},{L:[-34,44],P:[46,20],p:[17,84],b:24,x:5,m:"usta",d:260}),
syc:hr({H:[-10,4,-12],L:[-34,60],P:[34,60],m:"jazyk",d:380},{H:[10,4,12],L:[-34,60],P:[34,60],m:"nic",d:380}),
smiech:hr({L:[-14,34],P:[14,34],b:30,o:"zavrete",m:"hura",y:0,H:[0,0,-6],d:140},{L:[-14,34],P:[14,34],b:30,o:"zavrete",m:"hura",y:-5,H:[0,-3,6],f:["😂",56,-66],d:140}),
tanec:hr({x:-8,r:-7,L:[-48,-60],P:[44,40],p:[30,90],d:300},{y:-10,L:[-50,6],P:[50,6],m:"hura",d:230},{x:8,r:7,L:[-44,40],P:[48,-60],l:[-30,90],d:300},{y:-10,L:[-50,6],P:[50,6],m:"hura",d:230}),
robot:hr({L:[-46,-24],P:[46,60],l:[-17,82],b:26,m:"rovne",r:-3,d:430,k:1},{L:[-46,60],P:[46,-24],p:[17,82],b:26,m:"rovne",r:3,d:430,k:1}),
usi:hr({d:500},{L:[-46,-54],P:[46,-54],b:26,H:[0,0,-6],d:450},{L:[-46,-54],P:[46,-54],b:26,H:[0,0,6],d:450}),
tucniak:hr({r:-9,x:-5,L:[-48,52],P:[48,40],l:[-9,96],p:[9,88],d:300},{r:9,x:5,L:[-48,40],P:[48,52],l:[-9,88],p:[9,96],d:300}),
pusa:hr({P:[8,-14],b:26,m:"pusa",o:"zavrete",d:600},{P:[60,-20],f:["💋",76,-52],d:750}),
rev:hr({L:[-36,20],P:[36,20],m:"nic",d:500},{L:[-54,-34],P:[54,-34],b:26,m:"rev",H:[0,-4,0],d:300},{L:[-50,-40],P:[50,-40],b:26,m:"rev",H:[0,-4,5],d:500}),
vojak:hr({L:[-32,54],P:[32,54],l:[-10,96],p:[10,96],b:2,m:"rovne",d:900},{L:[-32,54],P:[26,-64],l:[-10,96],p:[10,96],b:24,m:"rovne",d:900}),
zaba:hr({T:[0,30,0],H:[0,34,0],L:[-20,94],P:[20,94],l:[-36,96],p:[36,96],b:4,d:480},{y:-44,L:[-50,-60],P:[50,-60],l:[-30,92],p:[30,92],m:"hura",d:320}),
plaz:hr({T:[16,50,-88],H:[-52,88,-8],L:[-70,96],P:[10,92],l:[82,92],p:[86,98],b:0,x:6,m:"jazyk",d:420},{T:[16,54,-94],H:[-56,84,8],L:[-20,96],P:[-60,94],l:[86,98],p:[80,92],b:0,x:-6,m:"nic",d:420}),
slon:hr({l:[-22,72],r:4,L:[0,-28],P:[52,-6],b:20,d:380},{L:[0,-28],P:[40,30],b:20,f:["💥",-46,92],d:260},{p:[22,72],r:-4,L:[0,-28],P:[56,-44],b:20,d:380},{L:[0,-28],P:[40,30],b:20,f:["💥",46,92],d:260}),
krab:hr({x:-26,T:[0,20,0],H:[0,22,0],l:[-34,96],p:[14,96],L:[-58,-6],P:[58,-14],b:26,d:260},{x:-8,T:[0,18,0],H:[0,20,0],l:[-14,96],p:[14,90],L:[-54,-14],P:[54,-6],b:26,d:260},{x:26,T:[0,20,0],H:[0,22,0],l:[-14,96],p:[34,96],L:[-58,-14],P:[58,-6],b:26,d:260},{x:8,T:[0,18,0],H:[0,20,0],l:[-14,90],p:[14,96],L:[-54,-6],P:[54,-14],b:26,d:260}),
spicky:hr({l:[-17,96],p:[20,74],L:[-34,10],P:[30,2],b:18,y:-4,m:"nic",r:-3,d:520},{l:[-20,74],p:[17,96],L:[-30,2],P:[34,10],b:18,y:-4,m:"nic",r:3,d:520}),
cval:hr({T:[0,8,0],H:[0,8,0],L:[-20,18],P:[14,4],l:[-22,96],p:[20,84],x:-8,d:200},{y:-24,L:[-14,4],P:[20,18],l:[-26,84],p:[24,92],x:8,m:"hura",d:240})
};
const RUKA=(a,b,c)=>`<path class="${a}" fill="none" stroke="#2b2140" stroke-width="20" stroke-linecap="round"/><path class="${a}" fill="none" stroke="${b}" stroke-width="14" stroke-linecap="round"/><circle class="${a}k" r="${c}" fill="${b}" stroke="#2b2140" stroke-width="3"/>`;
const USTA={smiech:'<path d="M-13 14q13 15 26 0" fill="none" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/>',hura:'<path d="M-15 11h30q-1 20-15 20T-15 11z" fill="#6b1524" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><path d="M-8 26q8-7 16 0-8 7-16 0z" fill="#ff7f8f"/>',usta:'<ellipse cy="19" rx="7" ry="8" fill="#6b1524" stroke="#2b2140" stroke-width="3"/>',jazyk:'<path d="M-15 12h30" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path d="M-8 13v14a8 8 0 0016 0V13z" fill="#ff7f8f" stroke="#2b2140" stroke-width="3"/>',nic:'<path d="M-6 17h12" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/>',rovne:'<path d="M-12 17h24" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/>',pusa:'<path d="M-6 13q8-3 8 3 0 2-4 2 5 0 5 3 0 6-8 3" fill="none" stroke="#d92d5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',rev:'<path d="M-19 9h38q2 27-19 27T-19 9z" fill="#6b1524" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><path d="M-13 10l4 8 4-8M5 10l4 8 4-8" fill="#fff"/>'};
const OCI={oci:'<g fill="#fff" stroke="#2b2140" stroke-width="3"><ellipse cx="-16" cy="-7" rx="11" ry="13"/><ellipse cx="16" cy="-7" rx="11" ry="13"/></g><g fill="#2b2140"><circle cx="-14" cy="-7" r="6"/><circle cx="14" cy="-7" r="6"/></g><g fill="#fff"><circle cx="-16" cy="-10" r="2"/><circle cx="12" cy="-10" r="2"/></g>',zavrete:'<path d="M-26-4q10-10 20 0M6-4q10-10 20 0" fill="none" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/>',skulave:'<g fill="#fff" stroke="#2b2140" stroke-width="3"><ellipse cx="-16" cy="-8" rx="13" ry="15"/><ellipse cx="16" cy="-5" rx="9" ry="10"/></g><g fill="#2b2140"><circle cx="-9" cy="-6" r="5"/><circle cx="11" cy="-4" r="4"/></g>',nic:""};
function cvik(el,k){
  const M=POHYBY[k].map(p=>({...POZA,...p})),c=(LIDS[store.color||""]||LIDS[""])[0];
  const pero=Array.from({length:15},(_,i)=>{const a=i/15*6.283;return `<circle cx="${(Math.cos(a)*35).toFixed(1)}" cy="${(Math.sin(a)*32).toFixed(1)}" r="9"/>`}).join("");
  el.innerHTML=`<svg class="cvik" viewBox="-104 -124 208 232" aria-hidden="true"><ellipse class="ct" cy="101" rx="40" ry="6" fill="#2b214022"/><g class="cw">${RUKA("cl",c,0)}${RUKA("cp",c,0)}<g fill="${c}" stroke="#2b2140" stroke-width="3"><ellipse class="clb" rx="13" ry="8"/><ellipse class="cpb" rx="13" ry="8"/></g><g class="cT"><ellipse rx="29" ry="33" fill="${c}" stroke="#2b2140" stroke-width="3"/><ellipse class="cbr" cy="6" rx="18" ry="19" fill="#fff" opacity=".45"/></g><g class="cH"><path d="M0-38q-2-14 8-20" fill="none" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path transform="translate(11 -64)" d="M0-13l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#fffbe0" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><g fill="${c}" stroke="#2b2140" stroke-width="6"><circle cx="-41" cy="-15" r="9"/><circle cx="41" cy="-15" r="9"/>${pero}</g><g fill="${c}">${pero}<ellipse rx="38" ry="35"/><circle cx="-41" cy="-15" r="8"/><circle cx="41" cy="-15" r="8"/></g>${jeOna()?'<path d="M24-38c-6-13-20-12-19 1 1 11 13 8 19-1zM24-38c6-13 20-12 19 1-1 11-13 8-19-1z" fill="#ff5d9e" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="-38" r="4" fill="#ffd23f" stroke="#2b2140" stroke-width="2.500"/>':""}<g class="ctv"><g fill="#ff9f8e"><circle cx="-29" cy="11" r="6"/><circle cx="29" cy="11" r="6"/></g><g class="co"></g>${jeOna()?'<path d="M-26-15l-7-5M-23-19l-4-6M26-15l7-5M23-19l4-6" stroke="#2b2140" stroke-width="3" stroke-linecap="round"/>':""}<ellipse class="cn" cy="6" rx="6" ry="4.500" fill="#ff7f6b" stroke="#2b2140" stroke-width="2.500"/><g class="cm"></g></g></g>${RUKA("cL",c,9)}${RUKA("cP",c,9)}</g><text class="cf" font-size="34" text-anchor="middle"></text></svg>`;
  const q=s=>el.querySelector("."+s),qa=s=>el.querySelectorAll("."+s),E={w:q("cw"),T:q("cT"),H:q("cH"),o:q("co"),m:q("cm"),n:q("cn"),f:q("cf"),t:q("ct"),lb:q("clb"),pb:q("cpb")},R={};
  for(const x of["cl","cp","cL","cP"])R[x]=[qa(x),q(x+"k")];
  const svg=el.firstChild,mix2=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):a+(b-a)*t;let tv="",oc="",fk="";
  const kon=(n,z,h,b,s)=>{const d=`M${z[0].toFixed(1)} ${z[1].toFixed(1)}Q${((z[0]+h[0])/2+s*b).toFixed(1)} ${((z[1]+h[1])/2+Math.abs(b)*.3).toFixed(1)} ${h[0].toFixed(1)} ${h[1].toFixed(1)}`;R[n][0].forEach(e=>e.setAttribute("d",d));R[n][1].setAttribute("cx",h[0]);R[n][1].setAttribute("cy",h[1])};
  const kresli=(A,B,t)=>{
    const g={};for(const n of["L","P","l","p","T","H","x","y","r","s","b"])g[n]=mix2(A[n],B[n],t);
    const N=t<.5?A:B,a=g.T[2]*Math.PI/180,C=[g.T[0],28+g.T[1]],bod=(x,y)=>[C[0]+x*Math.cos(a)-y*Math.sin(a),C[1]+x*Math.sin(a)+y*Math.cos(a)];
    E.w.setAttribute("transform",`translate(${g.x} ${g.y}) rotate(${g.r} 0 96) scale(${Math.abs(g.s)<.05?.05:g.s} 1)`);
    E.T.setAttribute("transform",`translate(${C}) rotate(${g.T[2]})`);E.H.setAttribute("transform",`translate(${g.H[0]} ${g.H[1]-38}) rotate(${g.H[2]})`);
    kon("cl",bod(-13,24),g.l,4,-1);kon("cp",bod(13,24),g.p,4,1);kon("cL",bod(-24,-14),g.L,g.b,-1);kon("cP",bod(24,-14),g.P,g.b,1);
    for(const[e,n,s]of[[E.lb,g.l,-3],[E.pb,g.p,3]]){e.setAttribute("cx",n[0]+s);e.setAttribute("cy",n[1])}
    E.t.setAttribute("rx",40+g.y*.4);E.t.setAttribute("cx",g.x);
    if(N.m!==tv){tv=N.m;E.m.innerHTML=N.o==="nic"?"":USTA[tv]}if(N.o!==oc){oc=N.o;E.o.innerHTML=OCI[oc];q("ctv").style.display=oc==="nic"?"none":""}
    const f=N.f?N.f.join():"";if(f!==fk){fk=f;E.f.textContent=N.f?N.f[0]:"";if(N.f){E.f.setAttribute("x",N.f[1]);E.f.setAttribute("y",N.f[2])}}
  };
  const cely=M.reduce((s,p)=>s+p.d,0),calm=calmMotion(),t0=performance.now();let id=0;
  const krok=()=>{if(!svg.isConnected)return;let t=(performance.now()-t0)*(calm?.45:1)%cely,i=0;while(t>=M[i].d){t-=M[i].d;i++}
    /* pokojný režim: bez kĺzania, len sa striedajú obrázky */
    const u=t/M[i].d,z=M[i].k?.6:.35,e=u<z?0:(u-z)/(1-z);kresli(M[i],M[(i+1)%M.length],calm?0:e*e*(3-2*e));id=requestAnimationFrame(krok)};
  krok();return()=>cancelAnimationFrame(id);
}

/* ---------- Zvuky navyše ---------- */
let hrajZ=null,hrajA=null;
/* zahrá zvuk zložený z nástrojov Nudiho kapely */
function zahrajZvuk(f){if(!snd.on)return;const a=ac();if(!a)return;if(hrajA!==a){hrajA=a;hrajZ=nastroje(a,mix(a))}f(hrajZ,a.currentTime+.02)}
const HLASY={
"Medveď":(z,t)=>{z.hlas(t,[80,130,95,70],1,1.3,300,700,.15);z.sum(t,.9,.2,[400,180],"bandpass",.2)},
"Žaba":(z,t)=>{for(const d of[0,.42]){for(let i=0;i<5;i++)z.hlas(t+d+i*.035,[150+i*22,130+i*22],.034,1.2,550,1300,.004);z.hlas(t+d+.2,[210,330],.17,1,800,1700,.01)}},
"Had":(z,t)=>{z.sum(t,.9,.5,6500,"highpass",.1);z.sum(t+1,.6,.4,7000,"highpass",.1)},
"Plameniak":(z,t)=>{for(const d of[0,.2,.4])z.hlas(t+d,[420,360],.13,.8,900,2000,.012)},
"Tučniak":(z,t)=>{for(const d of[0,.25,.5])z.hlas(t+d,[330,460,300],.2,.9,700,1700,.02)},
"Slon":(z,t)=>{z.ton(t,[330,760,620,900,540],1.1,.35,"sawtooth",.06,["bandpass",1300,1.5]);z.ton(t,[332,770,630,910,545],1.1,.2,"square",.08,["bandpass",800,1])},
"Krab":(z,t)=>{for(const d of[0,.12,.36,.48,.72,.84]){z.ton(t+d,[1500,900],.05,.5,"triangle",.002);z.sum(t+d,.03,.4,2600)}},
"Mačka":(z,t)=>z.hlas(t,[480,760,700,420],.7,.7,1000,2300,.08),
"Kôň":(z,t)=>{for(let i=0;i<9;i++)z.hlas(t+i*.085,[980-i*62,860-i*62],.09,.8,1100,2400,.012);z.sum(t+.85,.35,.35,900)},
"Orol":(z,t)=>{z.ton(t,[2100,2700,1500],.7,.2,"sine",.04);z.ton(t+.8,[2300,2800,1700],.6,.18,"sine",.04)}
};
sfx.grg=()=>zahrajZvuk((z,t)=>{for(let i=0;i<11;i++)z.hlas(t+i*.045,[92+i*4+rnd(26),76+i*3],.05,1.3,420+i*25,900,.005)});
sfx.skrc=()=>zahrajZvuk((z,t)=>{z.hlas(t,[70,115,80,140,75],1,.9,260,520,.1);z.ton(t+.75,[120,70,110],.5,.3,"sine",.05)});
sfx.chrum=()=>zahrajZvuk((z,t)=>{for(const d of[0,.07,.13])z.sum(t+d,.05,.5,1500+rnd(1200))});
sfx.haha=()=>zahrajZvuk((z,t)=>{for(let i=0;i<5;i++)z.hlas(t+i*.12,[430-i*18,350-i*18],.09,.8,900,1900,.012)});
sfx.jej=()=>tone(420,0,.4,"sine",.2,980);
sfx.hmf=()=>zahrajZvuk((z,t)=>{z.hlas(t,[190,130],.22,1,400,900,.01);z.hlas(t+.28,[170,110],.3,1,400,900,.01)});
sfx.chrr=()=>zahrajZvuk((z,t)=>{z.sum(t,.8,.4,[300,700],"bandpass",.3);z.ton(t+.85,[700,420],.6,.12,"sine",.1)});
sfx.sklo=()=>{noise(.12,.3,5200);[2100,2700,3300].forEach((f,i)=>tone(f+rnd(300),i*.03,.16,"triangle",.09))};

/* ---------- Oslavy ---------- */
function platno(kresli,ms){
  const c=document.createElement("canvas");c.className="conf";document.body.append(c);
  const x=c.getContext("2d"),w=c.width=innerWidth,h=c.height=innerHeight,t0=performance.now();
  (function f(t){x.clearRect(0,0,w,h);kresli(x,w,h,t-t0);if(t-t0<ms)requestAnimationFrame(f);else c.remove()})(t0);
}
const VESELE=["#ffd23f","#ff6f59","#35c9b0","#7a4fd0","#39a7e8","#ff9ccf","#fff"];
function ohnostroj(){
  if(calmMotion())return;let P=[],n=0;
  platno((x,w,h,t)=>{
    if(n<7&&t>n*380){const X=w*(.15+Math.random()*.7),Y=h*(.12+Math.random()*.33),c=VESELE[rnd(7)],d=VESELE[rnd(7)];n++;noise(.16,.12,500);tone(900+rnd(500),.05,.25,"sine",.05,300);
      for(let i=0;i<34;i++){const a=i/34*6.283,v=2+Math.random()*3.4;P.push({x:X,y:Y,a:Math.cos(a)*v,b:Math.sin(a)*v,z:1,c:i%2?c:d})}}
    for(const p of P){p.x+=p.a;p.y+=p.b;p.b+=.045;p.a*=.985;p.z-=.014;if(p.z<=0)continue;x.globalAlpha=p.z;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2.5+p.z*4,0,7);x.fill()}x.globalAlpha=1;P=P.filter(p=>p.z>0)},4200);
}
/* balóny letia po krajoch, aby nezakryli tlačidlá, a dajú sa praskať */
function balony(){
  if(calmMotion())return;
  for(let i=0;i<10;i++)setTimeout(()=>{if($("over").hidden)return;
    const b=document.createElement("button"),c=VESELE[i%6];b.type="button";b.className="balon";b.tabIndex=-1;b.setAttribute("aria-hidden","true");
    b.style.cssText=`left:${i%2?74+rnd(10):1+rnd(8)}vw;--dx:${rnd(40)-20}px;animation-duration:${4.6+Math.random()*2}s`;
    b.innerHTML=`<svg viewBox="0 0 60 110"><path d="M30 72q-8 16 2 34" fill="none" stroke="#2b214066" stroke-width="2"/><path d="M30 4c16 0 26 13 26 29S42 70 30 70 4 49 4 33 14 4 30 4z" fill="${c}"/><path d="M25 74h10l-5-7z" fill="${c}"/><ellipse cx="20" cy="24" rx="5" ry="9" fill="#fff" opacity=".6" transform="rotate(20 20 24)"/></svg>`;
    b.onpointerdown=e=>{e.preventDefault();const r=b.getBoundingClientRect();b.remove();sfx.pop();noise(.06,.3,1800);spark(r.left+r.width/2,r.top+r.height/3,12)};
    b.onanimationend=()=>b.remove();document.body.append(b)},i*260);
}
let oslL=[],oslP=null;
function oslava(){if(!oslL.length){oslL=shuffle([confetti,ohnostroj,balony]);if(oslL[2]===oslP)oslL.reverse()}(oslP=oslL.pop())()}

/* jedlo alebo iný obrázok preletí z miesta na miesto */
function prelet(z,na,e,ms=420){
  if(calmMotion()||!z||!na)return;const a=z.getBoundingClientRect(),b=na.getBoundingClientRect(),s=document.createElement("span");s.className="prelet";s.textContent=e;s.setAttribute("aria-hidden","true");
  const x=a.left+a.width/2,y=a.top+a.height/2,X=b.left+b.width/2,Y=b.top+b.height/2;s.style.cssText=`left:${x}px;top:${y}px`;document.body.append(s);
  s.animate([{transform:"translate(-50%,-50%) scale(1.2)"},{transform:`translate(-50%,-50%) translate(${(X-x)/2}px,${Math.min(0,Y-y)/2-60}px) scale(1.3) rotate(120deg)`},{transform:`translate(-50%,-50%) translate(${X-x}px,${Y-y}px) scale(.7) rotate(300deg)`}],{duration:ms,easing:"ease-in-out"}).onfinish=()=>s.remove();setTimeout(()=>s.remove(),ms+300);
}

/* ---------- Party v čarovnom svete ----------
   Každý svet má vlastnú skladbu. v = hlasitosť, t = dĺžka jednej doby v ms, d = počet dôb v slučke, s = stupnica, m = melódia (stupne, a = 10, . = ticho),
   r = základné tóny basu po štyroch (v trojdobých po šiestich) dobách, h(z, t, k, T, M, B) = čo v dobe k zaznie: T = výška stupňa, M = tón melódie alebo null, B = tón basu,
   n = ako tancujú nálepky, b = čo robí pozadie, f = čo lieta, h1 = 1 letí hore. */
const LAD={dur:[0,2,4,5,7,9,11],moll:[0,2,3,5,7,8,10],penta:[0,2,4,7,9],dor:[0,2,3,5,7,9,10],harm:[0,2,3,5,7,8,11],lyd:[0,2,4,6,7,9,11]};
const BUB={
kopak:(z,t,v=1)=>{z.ton(t,[140,46],.26,.75*v,"sine",.003)},
hrk:(z,t,v=1)=>z.sum(t,.05,.13*v,7500,"highpass",.012),
tlesk:(z,t,v=1)=>{z.sum(t,.02,.4*v,1500);z.sum(t+.018,.12,.45*v,1400,"bandpass",.002,1.2)},
bongo:(z,t,f,v=1)=>z.ton(t,[f*1.5,f],.17,.5*v,"sine",.002),
drevo:(z,t,v=1)=>{z.ton(t,[1150,980],.06,.3*v,"triangle",.002)},
rolnicky:(z,t,v=1)=>{z.ton(t,3520,.12,.05*v);z.ton(t,4700,.1,.04*v);z.sum(t,.08,.07*v,8500,"highpass")},
dupot:(z,t,v=1)=>{z.ton(t,[86,34],.42,1*v,"sine",.003);z.sum(t,.12,.4*v,180,"lowpass")}
};
const PARTY={
/* flauta, brnkanie a kukučka */
les:{v:0.88,t:165,d:32,s:"dur",f0:392,m:"4.24.24.5.42....3.13.13.4.20....",r:"00334400",n:"skace",b:"stromy",f:"🍃🍂🌸",h1:0,h(z,t,k,T,M,B){
  if(M){z.ton(t,[M*.985,M,M],.34,.2,"sine",.035);z.ton(t,M*2,.2,.03,"sine",.04);z.sum(t,.12,.035,M*2,"bandpass",.02,4)}
  if(k%4===0)z.struna(t,B/2);if(k%4===2)z.struna(t,B);if(k%4===2)BUB.drevo(z,t,.7);if(k%2)BUB.hrk(z,t,.4);
  if(k%32===14)[0,.24].forEach((d,i)=>z.ton(t+d,i?622:784,.2,.12,"sine",.03));if(k%32===30)[0,.1,.2].forEach(d=>z.ton(t+d,[2700,3900,3100],.08,.07,"sine",.01))}},
/* harfa ako vlnky, šum mora a bublinky */
more:{v:0.74,t:225,d:32,s:"dur",f0:330,m:"0.2.4.7.9.7.4.2.3.5.7.a.9.7.5.3.",r:"00005533",n:"plava",b:"vlni",f:"🫧🫧🐟",h1:1,h(z,t,k,T,M,B){
  if(M)z.struna(t,M);if(k%8===4)z.ton(t,[T(9)*.97,T(9),T(8)],1.3,.09,"sine",.3);
  if(k%8===0){z.ton(t,B/2,1.6,.3,"sine",.12);z.sum(t,1.7,.13,[300,1500],"bandpass",.8,.7)}
  if(k%3===1)for(const d of[0,.09])z.ton(t+d,[380+rnd(500),1500+rnd(500)],.08,.09,"sine",.01)}},
/* syntetizátor s ozvenou, hlboký dron a vesmírne signály */
vesmir:{v:1.05,t:205,d:32,s:"lyd",f0:294,m:"0...4...6...5...2...4...8.7.....",r:"00001111",n:"vznas",b:"pulz",f:"⭐✨🌟",h1:1,h(z,t,k,T,M,B){
  if(M)[0,.31,.62].forEach((d,i)=>{z.ton(t+d,M,.5,.13/(1+i*1.4),"sawtooth",.02,["lowpass",1500-i*350,5]);z.ton(t+d,M*1.006,.5,.06/(1+i*1.4),"square",.03,["lowpass",900,3])});
  if(k%2===0)z.ton(t,T([0,4,7,4][k/2%4])*2,.12,.045,"triangle",.004);
  if(k%16===0)z.ton(t,[B/4,B/4*1.01],3.1,.4,"sawtooth",.5,["lowpass",240,2]);if(k%8===0)BUB.kopak(z,t,.7);
  if(k%16===11)z.ton(t,[2400,300],.3,.07,"square",.004,["lowpass",2200,2]);if(k%32===22)[0,.09,.18,.27].forEach((d,i)=>z.ton(t+d,[1200,1600,900,1900][i],.07,.06,"square",.003))}},
/* bubny, marimba a krik opice */
dzungla:{v:0.63,t:128,d:32,s:"penta",f0:262,m:"0.02.3.20.02.34.5.53.4.32.02.0..",r:"00002200",n:"skace",b:"hojda",f:"🍌🌺🍃",h1:0,h(z,t,k,T,M,B){
  if(M){z.ton(t,M*2,.2,.27,"triangle",.002);z.ton(t,M*8,.05,.06,"sine",.001)}
  const p="H.LhH.lhH.LhHhLl"[k%16];if(p!==".")BUB.bongo(z,t,{H:300,h:340,L:170,l:200}[p],p==="H"||p==="L"?1:.6);
  if(k%8===0)BUB.kopak(z,t,.9);if(k%8===6)z.ton(t,B/2,.22,.3,"triangle",.004);BUB.hrk(z,t,k%2?.5:.9);
  if(k%32===24)for(const d of[0,.13,.26,.39])z.hlas(t+d,[480+d*500,680+d*600],.1,.55,900,1900,.012)}},
/* zvonkohra, rolničky a vietor */
lad:{v:1.3,t:190,d:32,s:"dur",f0:523,m:"4.7.6.4.5...3...2.5.4.3.1...0...",r:"00331400",n:"klze",b:"pulz",f:"❄️❄️✨",h1:0,h(z,t,k,T,M,B){
  if(M){z.ton(t,M*2,1.1,.16,"sine",.002);z.ton(t,M*5.4,.35,.035,"sine",.001);z.ton(t+.19,M*2,.7,.05,"sine",.002)}
  if(k%2===0)BUB.rolnicky(z,t,k%4?.7:1.2);if(k%8===0){z.ton(t,B/2,1.3,.2,"triangle",.02);z.ton(t,B*1.5/2,1.2,.08,"sine",.05)}
  if(k%16===8)z.sum(t,1.9,.08,[500,1300],"bandpass",.9,5)}},
/* valčík: hracia skrinka, harfa a kúzelný prach */
rozpravka:{v:1,t:172,d:48,s:"dur",f0:440,m:"4..2.34..7..6..5.45..2..3..1.23..6..5..4.31..0..",r:"04413340",tri:1,n:"toci",b:"pulz",f:"💖🌸✨",h1:0,h(z,t,k,T,M,B){
  if(M){z.ton(t,M*2,.7,.17,"triangle",.002);z.ton(t,M*6,.2,.03,"sine",.001)}
  if(k%6===0)z.struna(t,B/2);if(k%6===2||k%6===4){z.struna(t,B);z.ton(t,B*1.5,.2,.05,"sine",.01)}
  if(k%24===21)[0,2,4,7,9].forEach((n,i)=>z.ton(t+i*.06,T(n)*4,.4,.06,"sine",.003))}},
/* ťažký krok, tuba a rev */
dino:{v:0.72,t:235,d:32,s:"moll",f0:147,m:"0...0.2.1...0...3...3.2.0.......",r:"00003400",n:"dupe",b:"trasie",f:"🔥☁️🔥",h1:1,h(z,t,k,T,M,B){
  if(M){z.ton(t,[M*.96,M],.42,.4,"sawtooth",.03,["lowpass",620,2]);z.ton(t,M*2,.34,.1,"square",.03,["lowpass",900,1])}
  if(k%4===0){BUB.dupot(z,t,k%8?.7:1);z.ton(t,B/2,.5,.3,"triangle",.01)}if(k%4===2)BUB.bongo(z,t,95,.8);if(k%8===7)BUB.bongo(z,t,120,.6);
  if(k%32===26){z.hlas(t,[90,165,130,66],1.1,1,400,900,.18);z.sum(t,1,.25,[650,220],"bandpass",.2)}}},
/* bendžo, kontrabas „um-ca“ a dvor plný zvierat */
farma:{v:0.78,t:138,d:32,s:"dur",f0:392,m:"0124542.2343.31.0124542.4321.0..",r:"04400440",n:"skace",b:"hojda",f:"🌾🌻🥚",h1:0,h(z,t,k,T,M,B){
  if(M)z.struna(t,M);else if(k%2)z.struna(t,T(4));
  if(k%4===0)z.ton(t,B/2,.24,.45,"triangle",.004);if(k%4===2){BUB.tlesk(z,t,.7);z.struna(t,B*1.25)}
  if(k%32===14)z.hlas(t,[120,150,105],.8,.75,320,700,.1);if(k%32===30)for(const d of[0,.13])z.hlas(t+d,[430,340],.08,.6,1000,2200,.01)}},
/* diskotéka v meste: funky bas, činely a klaksón */
mesto:{v:0.6,t:130,d:32,s:"dor",f0:294,m:"0.07..5.3.4.0...0.07..8.7.5.3...",r:"00003344",n:"klze",b:"trasie",f:"🎈🎈🚦",h1:1,h(z,t,k,T,M,B){
  if(M)z.ton(t,M*2,.15,.12,"square",.004,["lowpass",2600,3]);
  if("x.xx.xx."[k%8]==="x")z.ton(t,B/2*(k%8===3||k%8===6?2:1),.13,.32,"sawtooth",.004,["lowpass",520,6]);
  if(k%4===0)BUB.kopak(z,t);if(k%8===4)BUB.tlesk(z,t);BUB.hrk(z,t,k%4===2?1.6:.6);
  if(k%32===28)for(const d of[0,.17])[440,554].forEach(f=>z.ton(t+d,f,.12,.09,"square",.006,["lowpass",1800,1]))}},
/* skákavá hračková hudba s praskaním cukríkov */
cukor:{v:1.4,t:142,d:32,s:"dur",f0:523,m:"7.97.4.57.97.4..5.75.3.45.6.7...",r:"00443344",n:"toci",b:"hojda",f:"🍬🍭🍬",h1:0,h(z,t,k,T,M,B){
  if(M){z.ton(t,[M*1.03,M],.11,.12,"square",.003,["lowpass",3600,1]);z.ton(t+.07,M*2,.07,.05,"square",.003,["lowpass",4000,1])}
  if(k%4===0)z.ton(t,[B/2,B/2*.99],.13,.35,"triangle",.003);if(k%4===2)[1,1.25,1.5].forEach(q=>z.ton(t,B*q,.09,.07,"square",.003,["lowpass",2400,1]));
  if(k%4===2)BUB.tlesk(z,t,.4);if(k%2)z.ton(t,[700+rnd(700),2200],.045,.12,"sine",.002)}},
/* organ, tikanie hodín a duch */
hrad:{v:1.35,t:220,d:32,s:"harm",f0:220,m:"0.2.4.5.4.2.1...0.2.4.6.7.......",r:"00440044",n:"vznas",b:"pulz",f:"🦇👻🦇",h1:1,h(z,t,k,T,M,B){
  if(M)[1,2,3,4].forEach((q,i)=>z.ton(t,M*q*(1+i*.0015),.46,[.17,.1,.05,.035][i],i%2?"triangle":"sine",.03));
  if(k%8===0)[.5,1,1.5].forEach(q=>z.ton(t,B*q,1.65,.1,"triangle",.06));z.ton(t,k%2?1700:2100,.02,.07,"square",.001,["bandpass",2600,3]);
  if(k%32===20){z.ton(t,[380,620,520,340],1.6,.13,"sine",.3);z.ton(t,[384,630,512,338],1.6,.07,"triangle",.3)}if(k%32===30)z.ton(t,[220,196],1.2,.3,"sine",.004)}},
/* námornícka na šesť dôb: harmonika, dupot na palube a „hej!“ */
pirat:{v:0.98,t:158,d:48,s:"dor",f0:294,m:"0.00.12.22.34.34.54.2.0.7.77.65.54.33.21.20.....",r:"00440340",tri:1,n:"klze",b:"vlni",f:"💰⭐💎",h1:0,h(z,t,k,T,M,B){
  if(M)[1,1.007,2].forEach((q,i)=>z.ton(t,M*q,.25,[.12,.1,.04][i],"sawtooth",.025,["lowpass",2300,1]));
  if(k%6===0){z.ton(t,B/2,.3,.4,"triangle",.006);BUB.kopak(z,t,.8)}if(k%6===3){[1,1.5].forEach(q=>z.ton(t,B*q,.16,.09,"sawtooth",.02,["lowpass",1500,1]));BUB.drevo(z,t,1.3);BUB.bongo(z,t,110,.6)}
  if(k%24===21)for(const f of[190,240])z.hlas(t,[f*1.1,f],.2,.55,560,1800,.012);if(k%24===0)z.sum(t,2,.1,[300,1300],"bandpass",.9,.7)}}
};
const tonP=(P,n)=>{const L=LAD[P.s];return P.f0*2**((L[n%L.length]+12*Math.floor(n/L.length))/12)};
function party(sc,w,koniec){
  const P=PARTY[w.k]||PARTY.les,F=P.f.match(/.\ufe0f?/gu),dlz=Math.max(2*P.d,P.d*Math.ceil(13000/P.t/P.d));
  let k=0,T0=null,A=null,V=null,Z=null;sc.classList.remove("party");void sc.offsetWidth;sc.classList.add("party","p-"+P.n,"b-"+P.b);sc.style.setProperty("--tak",P.t*(P.tri?6:4)+"ms");
  sc.insertAdjacentHTML("beforeend",'<div class="disko" aria-hidden="true"></div><div class="gn pnudi" data-base="dance" aria-hidden="true"></div>');
  const g=sc.querySelector(".pnudi"),D=sc.querySelector(".disko");mountNudi(g,store.wear);mood(g,"dance");sc.querySelectorAll(".pst").forEach((b,i)=>b.style.setProperty("--d",-(i*137%800)+"ms"));
  const lietaj=()=>{if(calmMotion())return;const s=document.createElement("i");s.className="lieta"+(P.h1?" hore":"");s.textContent=F[rnd(F.length)];s.style.cssText=`left:${rnd(94)}%;font-size:${20+rnd(20)}px;--dx:${rnd(90)-45}px;animation-duration:${2.4+Math.random()*1.6}s`;s.onanimationend=()=>s.remove();sc.append(s)};
  /* tóny sa kladú podľa hodín zvuku, aby rytmus nekolísal */
  const doba=()=>{const q=k%P.d,c=P.m[q],na=P.tri?6:4,B=tonP(P,+P.r[Math.floor(q/na)%P.r.length])/2;
    const a=snd.on&&ac();if(a&&A!==a){A=a;T0=null;V=a.createGain();V.gain.value=P.v;V.connect(mix(a));Z=nastroje(a,V)}
    if(a)((z,t)=>{if(T0===null)T0=t+.05-k*P.t/1000;let kde=T0+k*P.t/1000;if(kde<t){kde=t;T0=t-k*P.t/1000}P.h(z,kde,k,n=>tonP(P,n),c==="."?null:tonP(P,parseInt(c,36)),B)})(Z,a.currentTime+.02);
    if(k%3===0)lietaj();if(++k>=dlz)stop(true)};
  const iv=setInterval(doba,P.t);doba();
  function stop(sam){if(!iv||stop.bol)return;stop.bol=1;clearInterval(iv);if(V)V.gain.setTargetAtTime(0,A.currentTime,sam?.5:.08);sc.classList.remove("party","p-"+P.n,"b-"+P.b);g.remove();D.remove();sc.querySelectorAll(".lieta").forEach(x=>x.remove());if(sam&&koniec)koniec()}
  return()=>{stop(true)};
}

/* ---------- Trhanie papiera ----------
   Papier praská v drobných zrnkách: najprv riedko, potom rýchlo za sebou, na konci sa lístok odtrhne. Dĺžka sedí s animáciou lístka. */
function papier(R,sek){
  const N=Math.ceil(R*(sek+.16)),d=new Float32Array(N);let i=0,sila=0;
  while(i<R*sek){const u=i/R/sek,trh=.5+.5*Math.sin(u*31)*Math.sin(u*13+1);/* prsty ťahajú nerovnomerne */
    sila=(.25+.75*u)*(.35+.65*trh)*(.3+.7*Math.random());const L=Math.floor(R*(.0012+Math.random()*.0045));
    for(let j=0;j<L*3&&i+j<N;j++)d[i+j]+=(Math.random()*2-1)*sila*Math.exp(-j/L);
    i+=Math.max(8,Math.floor(R*(-Math.log(1-Math.random()*.98))/(130+260*u)))}
  for(let j=0;j<R*sek;j++){const u=j/R/sek;d[j]+=(Math.random()*2-1)*.075*Math.min(1,u*8)*(.5+.5*Math.sin(u*31)*Math.sin(u*13+1))}
  const k=Math.floor(R*sek);for(let j=0;k+j<N;j++)d[k+j]+=(Math.random()*2-1)*.95*Math.exp(-j/(R*.012));
  return d;
}
sfx.trhanie=(sek=.62)=>{if(!snd.on)return;const a=ac();if(!a)return;const D=papier(a.sampleRate,sek),b=a.createBuffer(1,D.length,a.sampleRate);b.getChannelData(0).set(D);
  const s=a.createBufferSource(),h=a.createBiquadFilter(),p=a.createBiquadFilter(),v=a.createBiquadFilter(),g=a.createGain();s.buffer=b;h.type="highpass";h.frequency.value=750;p.type="peaking";p.frequency.setValueAtTime(2300,a.currentTime);p.frequency.linearRampToValueAtTime(4200,a.currentTime+sek);p.gain.value=9;p.Q.value=.8;v.type="lowpass";v.frequency.value=9500;g.gain.value=.55;
  s.connect(h).connect(p).connect(v).connect(g).connect(a.destination);s.start()};

/* ---------- Čo spraví nálepka, keď na ňu dieťa ťukne ---------- */
const REAK={let:"🦉🦋🐞🚀🛸☄️🛰️🦜🦚🐉🧚🦇👻🧹✈️🚁🐲🦢",jazda:"🚒🚓🚑🚂🚌🏎️🚕🚚🚲🚜⛵🛷🛶",plav:"🐠🐙🐬🐢🐳🦑🦐🐡🐋🦈🦆🧜‍♀️🐊",toc:"🌟🌙🌍🪐❄️🧭🍭🍩🔮👑💎🍪🌰🎃🍬⚓",rast:"🍄🐻🐘🦛🦏🦕🦖🌋🎂🏰🦁🐯🥚🧁🍰",tras:"🤖👽🧞🧪🕯️🦴🦷🐍🕷️🦔🍮🐴🐺"};
const REAKA={
let:[{translate:"0 0"},{translate:"40px -60px",rotate:"-12deg",offset:.15},{translate:"420px -330px",rotate:"14deg",offset:.45},{translate:"420px -330px",opacity:0,offset:.46},{translate:"-420px -260px",opacity:0,offset:.52},{translate:"-420px -260px",opacity:1,offset:.53},{translate:"0 0"}],
jazda:[{translate:"0 0"},{translate:"-24px 0",offset:.12},{translate:"460px 0",offset:.45},{translate:"460px 0",opacity:0,offset:.46},{translate:"-460px 0",opacity:0,offset:.52},{translate:"-460px 0",opacity:1,offset:.53},{translate:"14px 0",offset:.92},{translate:"0 0"}],
plav:[{translate:"0 0"},{translate:"-46px -18px",rotate:"-14deg"},{translate:"0 14px"},{translate:"46px -18px",rotate:"14deg"},{translate:"0 0"}],
toc:[{rotate:"0deg"},{rotate:"400deg",scale:"1.4",offset:.6},{rotate:"720deg"}],
rast:[{scale:"1"},{scale:".7",offset:.2},{scale:"2",offset:.55},{scale:"1.8",rotate:"6deg",offset:.7},{scale:"1"}],
tras:[{rotate:"0deg"},{rotate:"-16deg"},{rotate:"16deg"},{rotate:"-14deg"},{rotate:"14deg"},{rotate:"-8deg"},{rotate:"0deg"}],
hop:[{translate:"0 0"},{translate:"0 -58px",rotate:"-12deg"},{translate:"0 0",scale:"1.2 .8"},{translate:"0 -30px",rotate:"10deg"},{translate:"0 0"}]
};
function nalepkaOziv(stk,e){
  const k=Object.keys(REAK).find(x=>REAK[x].includes(e))||"hop";
  if(k==="let")tone(300,0,.6,"sine",.12,1500);if(k==="jazda")[0,.18].forEach(t=>tone(440,t,.14,"square",.05));
  if(!calmMotion()&&stk.animate){stk.getAnimations().forEach(a=>{if(!a.animationName)a.cancel()});stk.animate(REAKA[k],{duration:{let:1900,jazda:1700,plav:1300,toc:900,rast:900,tras:600,hop:800}[k],easing:"ease-in-out"})}
}

/* ---------- Kúsky čarovného vajíčka: pri každom ťuknutí iný ---------- */
const KUSKY={
beh:{q:["Utekám, chyť ma!","Tu som! A teraz tam!"],ms:1700,a:(X,Y)=>[[0,0,0],[-X,-Y*.5,-40],[X,-Y,60],[X*.8,Y,-30],[-X*.9,Y*.7,50],[0,0,0]].map(p=>({transform:`translate(${p[0]}px,${p[1]}px) rotate(${p[2]}deg)`}))},
kotul:{q:["Kotúľam sa!"],ms:1400,a:X=>[0,-X,X,0].map((x,i)=>({transform:`translate(${x}px,0) rotate(${[0,-360,360,0][i]}deg)`}))},
male:{q:["Kde som? Som maličké!"],ms:1500,a:()=>[1,.2,.2,1.25,1].map(s=>({transform:`scale(${s})`}))},
velke:{q:["Pozor, rastiem!"],ms:1400,a:()=>[1,1.5,1.35,1.6,.85,1].map((s,i)=>({transform:`scale(${s}) rotate(${i%2?5:-5}deg)`}))},
skoky:{q:["Hop, hop, hop!"],ms:1300,a:(X,Y)=>[["0","1.15,.85"],[`${-Y}px`,".9,1.12"],["0","1.2,.8"],[`${-Y*.6}px`,".95,1.06"],["0","1.12,.88"],["0","1"]].map(p=>({transform:`translateY(${p[0]}) scale(${p[1]})`}))},
vir:{q:["Uíííí, točím sa!"],ms:1200,a:()=>[{transform:"rotate(0)"},{transform:"rotate(1080deg) scale(1.15)",offset:.8},{transform:"rotate(1080deg)"}]},
guma:{q:["Som z gumy!"],ms:1100,a:()=>["1","1.4,.6",".7,1.35","1.25,.8",".9,1.1","1"].map(s=>({transform:`scale(${s})`}))},
farba:{q:["Hľa, mám iný kabátik!","A zase iná farba!"],ms:600,a:()=>[1,1.15,.94,1].map((s,i)=>({transform:`scale(${s}) rotate(${i*8-12}deg)`}))}
};
const bezKuskov={vnutri:["farba","male"],obrie:["farba","male"],zlate:["farba"],skak:["farba"]};
let kusP="";
function kusok(typ){const L=Object.keys(KUSKY).filter(k=>k!==kusP&&!(bezKuskov[typ]||[]).includes(k));return kusP=L[rnd(L.length)]}
function zahrajKusok(b,k){const e=b.querySelector(".egg"),K=KUSKY[k];if(calmMotion()||!e||!e.animate)return;const r=b.getBoundingClientRect(),X=Math.max(20,(innerWidth-r.width)/2-6),Y=Math.min(130,Math.max(30,r.top-70));
  e.animate(K.a(X,Y),{duration:K.ms,easing:"ease-in-out"});if(k==="beh"||k==="skoky")[0,.25,.5,.75].forEach(t=>tone(500+t*500,t,.1,"sine",.13,900));else if(k==="vir"||k==="kotul")tone(300,0,.7,"triangle",.12,1100);else if(k==="male")tone(1200,0,.4,"sine",.12,2200);else if(k==="velke")tone(260,0,.6,"triangle",.16,90);else tone(400,0,.3,"triangle",.13,800)}
/* škrupina sa rozletí na kúsky */
function skrupiny(x,y,c){
  if(calmMotion())return;
  for(let i=0;i<14;i++){const s=document.createElement("i"),a=i/14*6.283+Math.random()*.4,r=110+Math.random()*130;s.className="skr";s.style.cssText=`left:${x}px;top:${y}px;background:${c[i%2]};clip-path:polygon(${rnd(30)}% 0,100% ${20+rnd(30)}%,${60+rnd(40)}% 100%,0 ${50+rnd(40)}%)`;document.body.append(s);
    s.animate([{transform:"translate(-50%,-50%)"},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r-60}px) rotate(${rnd(500)}deg)`,offset:.5,opacity:1},{transform:`translate(${Math.cos(a)*r*1.25}px,${Math.sin(a)*r+260}px) rotate(${rnd(900)}deg)`,opacity:0}],{duration:1100,easing:"cubic-bezier(.2,.7,.6,1)"}).onfinish=()=>s.remove();setTimeout(()=>s.remove(),1500)}
}
