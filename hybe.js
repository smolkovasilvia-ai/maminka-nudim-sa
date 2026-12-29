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
  el.innerHTML=`<svg class="cvik" viewBox="-104 -124 208 232" aria-hidden="true"><ellipse class="ct" cy="101" rx="40" ry="6" fill="#2b214022"/><g class="cw">${RUKA("cl",c,0)}${RUKA("cp",c,0)}<g fill="${c}" stroke="#2b2140" stroke-width="3"><ellipse class="clb" rx="13" ry="8"/><ellipse class="cpb" rx="13" ry="8"/></g><g class="cT"><ellipse rx="29" ry="33" fill="${c}" stroke="#2b2140" stroke-width="3"/><ellipse class="cbr" cy="6" rx="18" ry="19" fill="#fff" opacity=".45"/></g><g class="cH"><path d="M0-38q-2-14 8-20" fill="none" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><path transform="translate(11 -64)" d="M0-13l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#fffbe0" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/><g fill="${c}" stroke="#2b2140" stroke-width="6"><circle cx="-41" cy="-15" r="9"/><circle cx="41" cy="-15" r="9"/>${pero}</g><g fill="${c}">${pero}<ellipse rx="38" ry="35"/><circle cx="-41" cy="-15" r="8"/><circle cx="41" cy="-15" r="8"/></g><g class="ctv"><g fill="#ff9f8e"><circle cx="-29" cy="11" r="6"/><circle cx="29" cy="11" r="6"/></g><g class="co"></g><ellipse class="cn" cy="6" rx="6" ry="4.500" fill="#ff7f6b" stroke="#2b2140" stroke-width="2.500"/><g class="cm"></g></g></g>${RUKA("cL",c,9)}${RUKA("cP",c,9)}</g><text class="cf" font-size="34" text-anchor="middle"></text></svg>`;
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

/* ---------- Nudi reaguje zakaždým inak ---------- */
const REAKCIE=[["smiech",1500,sfx.haha,"Hahaha, to šteklí!"],["cud",1300,sfx.jej,"Ó! Čo to bolo?"],["hnev",1500,sfx.hmf,"Hmf! Spinkal som!"],["sleepy",2300,sfx.chrr,"Chrrr… ešte chvíľku…"],["dance",1600,()=>babble(6),"Poď tancovať!"],["jump",700,sfx.giggle,"Hop!"],["toci",900,sfx.magic,"Motá sa mi hlava!"]];
let reakL=[],reakP=null;
function reaguj(el){if(!reakL.length){reakL=shuffle(REAKCIE);if(reakL[reakL.length-1]===reakP)reakL.reverse()}const r=reakP=reakL.pop();ac();mood(el,r[0],r[1]);r[2]();return r[3]}
document.addEventListener("click",e=>{const g=e.target.closest&&e.target.closest("#fn,.shead .gn,#bn");if(g)reaguj(g)});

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
   t = dĺžka jednej doby, w = farba tónu, m = melódia (stupne stupnice, . = ticho), n = ako tancujú nálepky, b = čo robí pozadie, f = čo lieta, h = 1 letí hore */
const PARTY={
les:{t:170,w:"triangle",m:"0.24.421.35.531.",n:"skace",b:"stromy",f:"🍃🍂🌸",h:0},
more:{t:215,w:"sine",m:"0247.42.1358.53.",n:"plava",b:"vlni",f:"🫧🫧🐟",h:1},
vesmir:{t:230,w:"triangle",m:"0.4.7.4.2.5.8.5.",n:"vznas",b:"pulz",f:"⭐✨🌟",h:1},
dzungla:{t:145,w:"square",m:"00.3.35.44.2.21.",n:"skace",b:"hojda",f:"🍌🌺🍃",h:0},
lad:{t:200,w:"sine",m:"7.5.4.2.6.4.3.1.",n:"klze",b:"pulz",f:"❄️❄️✨",h:0},
rozpravka:{t:190,w:"triangle",m:"0.24.27.54.2.1.0",n:"toci",b:"pulz",f:"💖🌸✨",h:0},
dino:{t:220,w:"sawtooth",m:"0.0.3.2.0.0.4.3.",n:"dupe",b:"trasie",f:"🔥☁️🔥",h:1},
farma:{t:150,w:"square",m:"0024.4420113.331",n:"skace",b:"hojda",f:"🌾🌻🥚",h:0},
mesto:{t:155,w:"square",m:"0.7.0.7.2.5.4.2.",n:"klze",b:"trasie",f:"🎈🎈🚦",h:1},
cukor:{t:165,w:"triangle",m:"4.424.75.313.64.",n:"toci",b:"hojda",f:"🍬🍭🍬",h:0},
hrad:{t:215,w:"sawtooth",m:"0.3.2.0.5.4.3.1.",n:"vznas",b:"pulz",f:"🦇👻🦇",h:1},
pirat:{t:180,w:"square",m:"0.0.4.4.5.54.2.0",n:"klze",b:"vlni",f:"💰⭐💎",h:0}
};
const STUP=[1,1.125,1.25,1.333,1.5,1.667,1.875,2,2.25],MOLL=[1,1.125,1.2,1.333,1.5,1.6,1.8,2,2.25];
function party(sc,w,koniec){
  const P=PARTY[w.k]||PARTY.les,S=w.k==="hrad"||w.k==="dino"?MOLL:STUP,z=w.f/(w.f>560?2:1),F=P.f.match(/.\ufe0f?/gu);
  let k=0;sc.classList.remove("party");void sc.offsetWidth;sc.classList.add("party","p-"+P.n,"b-"+P.b);sc.style.setProperty("--tak",P.t*4+"ms");
  sc.insertAdjacentHTML("beforeend",'<div class="disko" aria-hidden="true"></div><div class="gn pnudi" data-base="dance" aria-hidden="true"></div>');
  const g=sc.querySelector(".pnudi"),D=sc.querySelector(".disko");mountNudi(g,store.wear);mood(g,"dance");sc.querySelectorAll(".pst").forEach((b,i)=>b.style.setProperty("--d",-(i*137%800)+"ms"));
  const lietaj=()=>{if(calmMotion())return;const s=document.createElement("i");s.className="lieta"+(P.h?" hore":"");s.textContent=F[rnd(F.length)];s.style.cssText=`left:${rnd(94)}%;font-size:${20+rnd(20)}px;--dx:${rnd(90)-45}px;animation-duration:${2.4+Math.random()*1.6}s`;s.onanimationend=()=>s.remove();sc.append(s)};
  const doba=()=>{const n=P.m[k%16],v=k%32>15?1:0;
    if(n!==".")tone(z*S[+n]*(v?2:1),0,P.t/600,P.w,P.w==="triangle"||P.w==="sine"?.15:.05);
    if(k%4===0){tone(120,0,.16,"sine",.34,48);tone(z/2*S[[0,0,3,4][(k>>3)%4]],0,.2,"triangle",.14)}
    if(k%4===2)noise(.07,.14,3800);if(k%2)noise(.025,.05,8000);
    if(k%3===0)lietaj();if(++k>=80)stop(true)};
  const iv=setInterval(doba,P.t);doba();
  function stop(sam){if(!iv||stop.bol)return;stop.bol=1;clearInterval(iv);sc.classList.remove("party","p-"+P.n,"b-"+P.b);g.remove();D.remove();sc.querySelectorAll(".lieta").forEach(x=>x.remove());if(sam&&koniec)koniec()}
  return()=>{stop(true)};
}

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
