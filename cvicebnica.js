/* Cvičebnica: predmety, denná strana, pečiatky a prehľad pre rodiča. Samotné cvičenia sú v cviky.js a kresba.js.
   Nové cvičenie = cvTyp({k,n,s:predmet,e,c,U:[{n,p,od}],mk(l)}). mk vráti úlohu:
   s možnosťami {q otázka, v obrázok, L možnosti (html), ok index správnej, tr vzhľad, po vysvetlenie}
   alebo vlastnú {q, run(kam, api)}; api.ok(text) úlohu skončí, api.zle() zaráta chybu. Pole id bráni opakovaniu.
   Staršie hry patria do Cvičebnice vďaka tabuľke CVHRY. */
const PRED=[
{k:"ruka",n:"Ruka a kreslenie",e:"✏️",c:"#ffd0a8",t:"Šikovná ruka sa neskôr ľahšie učí písať."},
{k:"pism",n:"Písmenká a čítanie",e:"🔤",c:"#ffe08a",t:"Od prvého písmenka až po čítanie s porozumením."},
{k:"cisla",n:"Čísla a počítanie",e:"🔢",c:"#b9e4c9",t:"Počítanie, hodiny aj peniaze."},
{k:"logika",n:"Logika",e:"🧩",c:"#cdbdf3",t:"Hľadáme pravidlo a premýšľame, čo z čoho vyplýva."},
{k:"pozor",n:"Pozornosť a pamäť",e:"👀",c:"#a9d8ff",t:"Dobre sa pozerať a všimnúť si drobnosti."},
{k:"svet",n:"Svet okolo nás",e:"🌍",c:"#ffbccb",t:"Farby, zvieratá, príroda aj Slovensko."}];
const CVHRY={abeceda:"pism",pocty:"cisla",spajacka:"ruka",tiene:"pozor",rozdiely:"pozor",poradie:"pozor",votrelec:"logika"};
for(const h of HRY)if(CVHRY[h.k])h.cv=CVHRY[h.k];
const CVT=[];
const cvRok=n=>`od ${n} ${n===1?"roka":"rokov"}`;

/* ---------- kto cvičí a ako mu to ide ---------- */
const obj=v=>v&&typeof v==="object"&&!Array.isArray(v);
const cvS=()=>{if(!obj(store.cvic))store.cvic={};const S=store.cvic;for(const k of["d","v"])if(!obj(S[k]))S[k]={};return S};
const cvKto=()=>{const K=store.kids,S=cvS();if(!K.length)return{id:"-",age:Math.max(2,Math.min(12,+S.vek||5))};const k=K.find(x=>x.id===S.kto)||[...K].sort((a,b)=>b.age-a.age).find(x=>x.age<8)||K[0];return{id:k.id,age:k.age,m:menoD(k)}};
const cvRec=(k,id=cvKto().id)=>{const V=cvS().v;if(!obj(V[id]))V[id]={};if(!obj(V[id][k]))V[id][k]={};const r=V[id][k];if(typeof r.r!=="string")r.r="";r.l=+r.l||0;r.s=+r.s||0;return r};
/* úroveň podľa veku, posunutá podľa toho, ako sa dieťaťu darí; najviac o dva roky dopredu */
const cvUr=o=>{const{age}=cvKto(),z=Math.max(0,o.U.filter(u=>u.od<=age).length-1);let l=Math.max(0,Math.min(o.U.length-1,z+cvRec(o.k).l));while(l>z&&o.U[l].od>age+2)l--;return l};
/* 6 úloh po sebe na prvýkrát = ťažšie, aspoň 3 chyby v posledných štyroch = ľahšie */
const cvZapis=(o,l,ok)=>{const r=cvRec(o.k),moja=l===cvUr(o);r.r=(r.r+(ok?1:0)).slice(-12);if(moja){r.s++;const p=r.r.slice(-Math.min(r.s,12));if(p.length>=6&&!p.slice(-6).includes("0")&&l<o.U.length-1&&o.U[l+1].od<=cvKto().age+2){r.l++;r.s=0}else if(p.length>=4&&(p.slice(-4).match(/0/g)||[]).length>=3&&l>0){r.l--;r.s=0}}save()};

/* ---------- jedna úloha ---------- */
function cvUloha(el,T,q,N,C,done){
  C.stop();let chyb=0,koniec=false;$("over").scrollTop=0;el.className="stage abc cvs "+(T.cls||"");
  el.innerHTML=`<div class="dots">${Array.from({length:N},(_,i)=>`<i class="d ${i<q?"on":""}"></i>`).join("")}</div><div class="vhl"><div class="gn" id="gn"></div><p class="big" id="cvq" aria-live="polite">${T.q}</p></div><div class="cvb" id="cvb"></div>`;
  mountNudi($("gn"),store.wear);mood($("gn"),"happy");const B=$("cvb");
  const zle=()=>{chyb++;sfx.no();mood($("gn"),"sad",900)};
  const ok=(t,po)=>{if(koniec)return;koniec=true;sfx.pop();[659,880].forEach((f,i)=>tone(f,.08+i*.1,.25,"triangle",.15));mood($("gn"),"jump",700);const r=B.getBoundingClientRect();spark(r.left+r.width/2,r.top+Math.min(r.height,300)/2,16);if(t)$("cvq").innerHTML=t;
    if(po){B.insertAdjacentHTML("beforeend",`<div class="cvpo">${po}</div><button type="button" class="cta" id="cvn">Ďalej</button>`);$("cvn").onclick=()=>done(!chyb);const dole=$("cvn").getBoundingClientRect().bottom;if(dole>innerHeight)$("over").scrollTop+=dole-innerHeight+20}
    else C.po(()=>done(!chyb),1400)};
  if(T.run)return T.run(B,{C,ok,zle,q:t=>$("cvq").innerHTML=t});
  B.innerHTML=`${T.v?`<div class="cvo ${T.vtr||""}">${T.v}</div>`:""}<div class="abm ${T.tr||"pi"}" id="am">${T.L.map((v,i)=>`<button type="button" data-i="${i}" style="color:${PFAR[i%PFAR.length]}">${v}</button>`).join("")}</div>`;
  $("am").onclick=e=>{const b=e.target.closest("button");if(!b||koniec||b.disabled)return;
    if(+b.dataset.i===T.ok){b.classList.add("ok");b.classList.remove("rada");if($("cvz"))$("cvz").innerHTML=T.dopln||T.L[T.ok];return ok(T.hot,T.po&&!B.querySelector(".cvpo")?T.po:B.querySelector(".cvpo")?" ":"")}
    zle();b.disabled=true;
    if(chyb>1){$("am").querySelector(`[data-i="${T.ok}"]`).classList.add("rada");const po=T.poz||T.po;if(po&&!B.querySelector(".cvpo"))B.insertAdjacentHTML("beforeend",`<div class="cvpo">${po}</div>`)}};
}
/* úlohy bez opakovania */
const cvZdroj=o=>{const bolo=new Set();return l=>{let T,i=0;do T=o.mk(l);while(bolo.has(T.id||T.q+(T.v||""))&&++i<40);bolo.add(T.id||T.q+(T.v||""));return T}};
/* zamieša možnosti a zapamätá si správnu (prvú) */
const cvMoz=L=>{const M=shuffle(L.map((v,i)=>[v,i]));return{L:M.map(x=>x[0]),ok:M.findIndex(x=>x[1]===0)}};
const cvTyp=o=>{CVT.push(o);if(o.len)return;
  HRY.push({k:"cv_"+o.k,n:o.n,v:cvRok(o.U[0].od),od:o.U[0].od,c:o.c,e:o.e,cv:o.s,run(el,win){
    const C=casovac(),h=this,moje=cvUr(o),{m}=cvKto();
    const hraj=l=>{const N=o.N||5,zd=cvZdroj(o);let q=0,zle=0;overBack=()=>playGame(h);
      const dalej=()=>{if(q===N){const hz=Math.min(3,l+1);return win(o.w||"Výborná práca!",hz+(zle||!l?0:1),l?zle?"Bez chyby je hviezda navyše.":"Bez jedinej chyby! Hviezda navyše.":"")}
        cvUloha(el,zd(l),q++,N,C,ok=>{if(!ok)zle++;cvZapis(o,l,ok);dalej()})};dalej()};
    el.className="stage";el.innerHTML=`<p class="big">${o.n}</p><div class="detek"><div class="gn" id="gn"></div><span aria-hidden="true">${o.i||"✏️"}</span></div><p class="ktip">${o.t}</p><div class="plev">${o.U.map((u,i)=>`<button type="button" data-l="${i}"><b>${u.n}</b><span>${u.p}<br>${cvRok(u.od)}, ${i?`najviac ${Math.min(3,i+1)+1} ⭐`:"1 ⭐"}</span>${i===moje?`<small class="kto">${m?esc(m):"Pre teba"}</small>`:""}</button>`).join("")}</div>`;
    mountNudi($("gn"),store.wear);el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
    return()=>C.stop()}})};

/* ---------- denná strana ---------- */
const cvDen=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const cvDni=(id=cvKto().id)=>{const D=cvS().d;if(!obj(D[id]))D[id]={};return D[id]};
const PECIAT=["🦊","🐼","🦁","🐸","🦄","🐙","🦋","🐢","🚀","🌈","🍓","🍉","🌻","🐳","🦉","🐝","🍀","🎈","🐧","🦖","🍩","⚽","🎸","🐞","🌵","🦔","🍄","🐬","👑","💎"];
/* výzvy na papier: prst ceruzku nenahradí */
const PAPIER=[[2,"Nakresli na papier veľké slniečko.","Pokresli celý papier čiarami a kruhmi.","Nakresli dážď: veľa čiar zhora nadol.","Roztrhaj starý papier na kúsky a urob z nich snehovú vločku."],
[4,"Nakresli na papier dom, v ktorom bývaš.","Napíš na papier prvé písmenko svojho mena.","Nakresli dlhú vlnku, ktorá prejde cez celý papier.","Vystrihni z papiera kruh a nakresli mu tvár. Pri nožničkách nech je s tebou rodič.","Nakresli tri jablká a päť hrušiek.","Obkresli na papier svoju ruku."],
[6,"Napíš na papier tri slová, ktoré sa začínajú na M.","Napíš číslice od 0 do 9, každú trikrát.","Nakresli mapu svojej izby.","Napíš na papier mená všetkých, ktorí s tebou bývajú.","Nakresli hodiny, ktoré ukazujú čas, keď chodíš spať.","Napíš niekomu doma milý odkaz a schovaj mu ho pod vankúš."],
[8,"Napíš tri vety o tom, čo bolo dnes najlepšie.","Vymysli pre rodiča slovnú úlohu a skontroluj ho.","Napíš nákupný zoznam: päť vecí s y alebo ý.","Nakresli plán ihriska a popíš ho.","Napíš list Nudimu.","Zmeraj tri veci v izbe a zapíš si, koľko majú centimetrov."]];
const cvPlan=()=>{const{age}=cvKto(),vek=Math.max(2,age),dni=Object.keys(cvDni()).length,Z=CVT.filter(o=>o.den!==0&&o.U[0].od<=vek&&(!o.do||vek<=o.do)),P=[];
  const vyber=L=>{const M=shuffle(L).sort((a,b)=>(cvRec(a.k).p||0)-(cvRec(b.k).p||0));return M[0]};
  for(const s of["ruka","pism","cisla","logika",dni%2?"svet":"pozor"]){const o=vyber(Z.filter(x=>x.s===s&&!P.includes(x)));if(o)P.push(o)}
  while(P.length<5){const o=vyber(Z.filter(x=>!P.includes(x)))||Z[rnd(Z.length)];P.push(o)}return P};
const cvTyzden=(nova)=>{const D=cvDni(),L=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);L.push([["Ne","Po","Ut","St","Št","Pi","So"][d.getDay()],D[cvDen(d)],!i])}return `<div class="cvt" role="img" aria-label="Pečiatky za posledných 7 dní: ${L.filter(x=>x[1]).length}">${L.map(([n,p,dnes])=>`<div class="${dnes?"dnes":""}"><i class="${p?"ma":""} ${dnes&&nova?"nova":""}">${p?esc(String(p)):""}</i><small>${dnes?"dnes":n}</small></div>`).join("")}</div>`};
HRY.push({k:"strana",n:"Denná strana",v:"od 2 rokov",c:"#ffe08a",cv:"den",e:"📖",run(el,win){
  const C=casovac(),P=cvPlan(),prva=!cvDni()[cvDen()];let q=0,chyb=0;
  const koniec=()=>{C.stop();const D=cvDni();if(prva){const B=Object.values(D).slice(-20);D[cvDen()]=shuffle(PECIAT.filter(p=>!B.includes(p)))[0];save()}
    const n=Object.keys(D).length,{age}=cvKto(),Q=PAPIER.filter(p=>p[0]<=Math.max(2,age)).pop(),kn=mechP("papier"+Q[0],Q.slice(1),x=>x)();
    el.className="stage abc cvs cvkon";el.innerHTML=`<div class="gn" id="gn"></div><p class="big">${prva?"Pečiatka za dnešok!":"Ďalšia strana je hotová!"}</p><div class="cvpc">${esc(String(D[cvDen()]))}</div>${cvTyzden(prva)}<p>${n===1?"Toto je tvoja prvá pečiatka!":`Máš už ${n} ${n<5?"pečiatky":"pečiatok"}.`}</p><div class="cvpap"><b>A teraz s ceruzkou</b>${kn}</div><button type="button" class="cta" id="cvh">Super!</button>`;
    mountNudi($("gn"),store.wear);mood($("gn"),"dance",2000);sfx.magic();$("over").scrollTop=0;$("cvh").onclick=()=>win(prva?"Dnešná strana je hotová!":"Aj táto strana je hotová!",prva?3:1,chyb?"":"Všetko na prvýkrát, to je paráda!")};
  const cast=()=>{if(q===5)return koniec();const o=P[q],l=cvUr(o),n=o.dvakrat?2:1,zd=cvZdroj(o);let i=0;const r=cvRec(o.k);r.p=Date.now();
    const dalej=()=>{if(i++===n){q++;return cast()}cvUloha(el,zd(l),q,5,C,ok=>{if(!ok)chyb++;cvZapis(o,l,ok);dalej()})};dalej()};
  cast();return()=>C.stop()}});

/* ---------- stránka ---------- */
let cvP="";
const cvVsetky=s=>podlaVeku(HRY.filter(h=>vidno(h)&&h.cv===s));
const cvHod=s=>{const V=cvS().v[cvKto().id]||{},R=CVT.filter(o=>o.s===s&&V[o.k]&&typeof V[o.k].r==="string").map(o=>[o,V[o.k].r]),z=R.map(x=>x[1]).join(""),p=z.length?(z.match(/1/g)||[]).length/z.length:0;return{n:z.length,p,R}};
const cvSlovo=({n,p})=>n<4?["ešte málo úloh",""]:p>=.85?["ide výborne","vyb"]:p>=.6?["darí sa","dob"]:["treba precvičiť","tre"];
function renderCvic(){
  const K=store.kids,k=cvKto(),S=cvS(),hot=cvDni()[cvDen()],vek=Math.max(2,k.age);
  $("cvStars").innerHTML=`${HVIEZDA}<b>${store.stars}</b> ${hv(store.stars)}`;
  $("cvKto").innerHTML=K.length>1?`<h2>Kto dnes cvičí?</h2><div class="chips">${K.map(x=>`<button type="button" class="chip" data-kto="${esc(x.id)}" aria-pressed="${x.id===k.id}">${esc(menoD(x))}</button>`).join("")}</div>`:K.length?"":`<h2>Koľko má dieťa rokov?</h2><div class="chips">${[2,3,4,5,6,7,8,9,10].map(v=>`<button type="button" class="chip" data-vek="${v}" aria-pressed="${v===k.age}">${v}${v===10?"+":""}</button>`).join("")}</div>`;
  $("cvDen").innerHTML=`<div class="cvd ${hot?"hot":""}"><div class="cvdt"><h2>Dnešná strana</h2><p>${hot?"Na dnes hotovo! Môžeš si dať ešte jednu.":`Päť krátkych úloh${k.m?`. Cvičí ${esc(k.m)}`:""}.`}</p>${vek<7?'<p class="cvrd">Zadania dieťaťu prečítajte nahlas.</p>':""}</div><div class="gn" id="cvn0"></div>${cvTyzden()}<button type="button" class="cta" data-g="strana">${hot?"Ešte jednu stranu":"Začať"}</button></div>`;
  mountNudi($("cvn0"),store.wear);
  if(!PRED.some(p=>p.k===cvP))cvP=vek<4?"svet":"ruka";const P=PRED.find(p=>p.k===cvP);
  $("cvPred").innerHTML=PRED.map(p=>`<button type="button" data-p="${p.k}" aria-pressed="${p.k===cvP}" style="--c:${p.c}"><span aria-hidden="true">${p.e}</span><b>${p.n}</b></button>`).join("");
  const riadok=h=>`<button type="button" data-g="${h.k}" style="--c:${h.c}"><span class="em" aria-hidden="true">${h.e}</span><b>${h.n}<small>${h.v}</small></b>${dias(store.games[h.k]||0)}</button>`;
  const L=cvVsetky(cvP),od=h=>h.od||+(h.v.match(/\d+/)||[0])[0],A=L.filter(h=>od(h)<=vek),N=L.filter(h=>od(h)>vek);
  $("cvZoz").style.setProperty("--c",P.c);$("cvZoz").innerHTML=`<h3>${P.n}</h3><p>${P.t}</p>${A.map(riadok).join("")}${N.length?`<h4>${A.length?"Na neskôr":"Toto je pre väčšie deti"}</h4>${N.map(riadok).join("")}`:""}`;
  /* prehľad pre rodiča: podiel úloh vyriešených na prvýkrát */
  const H=PRED.map(P=>({P,...cvHod(P.k)})),slab=H.filter(h=>h.n>=4&&h.p<.85).sort((a,b)=>a.p-b.p)[0],nov=H.filter(h=>h.n<4).map(h=>h.P.n),s=slab&&[...slab.R].sort((a,b)=>b[1].split("0").length/b[1].length-a[1].split("0").length/a[1].length)[0][0],sh=s&&(s.hra||"cv_"+s.k);
  const pis=obj(store.abc)?ABC.filter(x=>store.abc[x.p]).length:0,lek=obj(store.poc)?LEKC.filter((_,i)=>store.poc[i]).length:0,pec=Object.keys(cvDni()).length;
  $("cvRod").innerHTML=`<summary>Pre rodiča: ako to ide${k.m?` (${esc(k.m)})`:""}</summary><div class="cvh">${H.map(h=>{const[t,c]=cvSlovo(h);return `<div class="${c}"><b>${h.P.n}</b><em>${t}</em><i><u style="width:${h.n<4?0:Math.max(6,Math.round(h.p*100))}%"></u></i></div>`}).join("")}</div>
  ${s?`<p>Najviac pomôže precvičiť: <button type="button" class="act on" data-g="${sh}">${HRY.find(h=>h.k===sh).n}</button></p>`:nov.length===PRED.length?"<p>Prehľad sa naplní, keď dieťa vyrieši prvé úlohy.</p>":nov.length?"":"<p>Vo všetkom sa darí. Úlohy budú postupne ťažšie.</p>"}
  <p class="hint">Čiara ukazuje, koľko z posledných úloh zvládlo dieťa na prvýkrát. Úlohy na dennej strane sa podľa toho samy zľahčia alebo sťažia.</p><p class="hint">Pečiatky: ${pec}. ${K.length>1?"Spolu za všetky deti: ":"Hry AbECeDA a Učíme sa počítať: "}písmenká ${pis} z ${ABC.length}, lekcie počítania ${lek} z ${LEKC.length}.</p><p class="hint">Písanie prstom ceruzku nenahradí. Preto na konci strany nájdete aj malú úlohu na papier.</p>`;
}
