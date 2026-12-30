/* Nakŕm Nudiho: Nudi si objedná, dieťa premyslí, čo patrí na tanier, a podá mu to.
   Jedlo: obrázok, tvary (1, 2–4, 5+), k = o ovocie / z zelenina / s sladkosť, c = farba (null = nejasná, v úlohách na farby sa nepoužije). */
const JEDLA=[["🍎",["jablko","jablká","jabĺk"],"o","červené"],["🍓",["jahodu","jahody","jahôd"],"o","červené"],["🍌",["banán","banány","banánov"],"o","žlté"],["🍋",["citrón","citróny","citrónov"],"o","žlté"],
["🍊",["pomaranč","pomaranče","pomarančov"],"o","oranžové"],["🍐",["hrušku","hrušky","hrušiek"],"o",null],["🥕",["mrkvu","mrkvy","mrkiev"],"z","oranžové"],["🥒",["uhorku","uhorky","uhoriek"],"z","zelené"],
["🥦",["brokolicu","brokolice","brokolíc"],"z","zelené"],["🌽",["kukuricu","kukurice","kukuríc"],"z",null],["🍪",["koláčik","koláčiky","koláčikov"],"s",null],["🍬",["cukrík","cukríky","cukríkov"],"s",null]].map(a=>({e:a[0],f:a[1],k:a[2],c:a[3]}));
const DRUH={o:"ovocia",z:"zeleniny",s:"sladkostí"};
const kolko=(n,x)=>n+" "+tvar(n,x.f),poctx=(p,x)=>p.filter(y=>y===x).length;
const nah=(n,f=()=>true)=>shuffle(JEDLA.filter(f)).slice(0,n);
const velke=s=>s[0].toUpperCase()+s.slice(1);
/* objednávka: t = text, r = jedno správne riešenie (aby bolo v ponuke), viac = lákadlá, zle(p) = čo nesedí, alebo "" */
const presne=(L,t,x={})=>({t,r:L.flatMap(([j,n])=>Array(n).fill(j)),viac:L.flatMap(([j])=>[j,j]),zle:p=>{
  const zly=p.find(y=>!L.some(l=>l[0]===y));if(zly)return `${zly.e} som ‹nechcel¦nechcela›.`;
  for(const[j,n]of L){const m=poctx(p,j);if(m<n)return `Ešte chýba ${j.e}!`;if(m>n)return `${j.e} je priveľa!`}return ""},...x});
const skupina=(n,f,t,rozne,x={})=>{const S=JEDLA.filter(f),r=rozne?shuffle(S).slice(0,n):Array.from({length:n},()=>S[rnd(S.length)]);return {t,r,viac:S,zle:p=>{
  const zly=p.find(y=>!f(y));if(zly)return `${zly.e} sem nepatrí.`;if(rozne&&new Set(p).size<p.length)return "Každý druh má byť iný.";
  return p.length<n?"Je toho málo!":p.length>n?"Je toho priveľa!":""},...x}};
const kusy=(n,k)=>k==="s"?`${n} ${n<5?"sladkosti":"sladkostí"}`:`${n} ${n<5?"kusy":"kusov"} ${DRUH[k]}`;
const OBJ={
  jedno(){const[a]=nah(1);return presne([[a,1]],`Prosím si ${a.f[0]}!`,{o:[a]})},
  rovnake(n){const[a]=nah(1);return presne([[a,n]],`Prosím si ${kolko(n,a)}!`,{o:Array(n).fill(a)})},
  par(){const[a,b]=nah(2);return presne([[a,1],[b,1]],`Prosím si ${a.f[0]} a ${b.f[0]}!`,{o:[a,b]})},
  dve(){const[a,b]=nah(2),n=2+rnd(3),m=1+rnd(3);return presne([[a,n],[b,m]],`Prosím si ${kolko(n,a)} a ${kolko(m,b)}.`)},
  druh(){const k="ozs"[rnd(3)],n=2+rnd(3);return skupina(n,x=>x.k===k,`Prosím si ${kusy(n,k)}.`)},
  farba(){const c=["červené","žlté","oranžové","zelené"][rnd(4)],n=2+rnd(3);return skupina(n,x=>x.c===c,`Dám si ${n} ${c} veci.`,false,{jasne:1})},
  rozne(){const k="oz"[rnd(2)],n=3;return skupina(n,x=>x.k===k,`Chcem ${n} rôzne druhy ${DRUH[k]}.`,true)},
  mix(){const[a]=nah(1,x=>x.k!=="s"),n=2+rnd(2);const S=x=>x.k==="s";return {t:`Prosím si ${kolko(n,a)} a 1 sladkosť.`,r:[...Array(n).fill(a),nah(1,S)[0]],viac:[a,a,...JEDLA.filter(S)],zle:p=>{
    const z=p.find(y=>y!==a&&!S(y)),m=poctx(p,a),s=p.filter(S).length;return z?`${z.e} som ‹nechcel¦nechcela›.`:m<n?`Ešte chýba ${a.e}!`:m>n?`${a.e} je priveľa!`:!s?"Chýba sladkosť!":s>1?"Len jednu sladkosť!":""}}},
  pamat(){const[a,b,c]=nah(3),n=[2+rnd(2),1+rnd(3),1+rnd(2)];return presne([[a,n[0]],[b,n[1]],[c,n[2]]],`${velke(kolko(n[0],a))}, ${kolko(n[1],b)} a ${kolko(n[2],c)}.`,{tajne:1})},
  okrem(){const n=3+rnd(3);return skupina(n,x=>x.k==="o"&&x.c!=="červené",`Dám si ${kusy(n,"o")}, ale nič červené!`,false,{lak:JEDLA.filter(x=>x.c==="červené")})},
  dokopy(){const[a]=nah(1,x=>x.k==="o"),n=1+rnd(3),d=n+2+rnd(2),Z=x=>x.k==="z";return {t:`Dokopy ${d} ${d<5?"veci":"vecí"}: ${kolko(n,a)} a zvyšok zelenina.`,r:[...Array(n).fill(a),...Array.from({length:d-n},()=>nah(1,Z)[0])],viac:[a,a,...JEDLA.filter(Z)],zle:p=>{
    const z=p.find(y=>y!==a&&!Z(y)),m=poctx(p,a);return z?`${z.e} som ‹nechcel¦nechcela›.`:m<n?`Ešte chýba ${a.e}!`:m>n?`${a.e} je priveľa!`:p.length<d?`Dokopy má byť ${d}. Je toho málo!`:p.length>d?`Dokopy má byť ${d}. Je toho priveľa!`:""}}},
  oviac(){const[a,b]=nah(2),n=1+rnd(2),o=1+rnd(2);return presne([[a,n],[b,n+o]],`${velke(kolko(n,a))} a o ${o} viac ${b.f[2]}.`)},
  polka(){const[a]=nah(1),n=2+rnd(3);return presne([[a,n]],`Polovicu ${n===4?"z":"zo"} ${n*2} ${a.f[2]}.`)},
  priklad(){const[a]=nah(1),n=2+rnd(4),b=2+rnd(7);return presne([[a,n]],`Toľko ${a.f[2]}, koľko je ${n+b} − ${b}.`)}
};
/* N = koľko jedla je v ponuke, cas = sekundy na objednávku, h = hviezdy, vek = od koľkých rokov */
const JEDALEN=[{n:"Ľahké",p:"Podaj, čo je na obrázku",vek:3,N:6,h:1},{n:"Stredné",p:"Počítaj a trieď: ovocie, farby",vek:5,N:12,h:2},{n:"Ťažké",p:"Pamäť, príklady a čas",vek:8,N:16,h:4,cas:35}];
const objednavky=L=>L===0?[OBJ.jedno(),OBJ.jedno(),OBJ.rovnake(2),OBJ.par(),OBJ.rovnake(3),OBJ.par()]
  :L===1?[OBJ.dve(),...shuffle([OBJ.druh(),OBJ.farba(),OBJ.rozne(),OBJ.mix(),OBJ.dve()])]
  :[OBJ.oviac(),...shuffle([OBJ.pamat(),OBJ.pamat(),...shuffle([OBJ.okrem(),OBJ.dokopy(),OBJ.polka(),OBJ.priklad()]).slice(0,3)])];
/* ponuka: riešenie, pár lákadiel a zvyšok náhodne */
function ponuka(o,N){
  const p=[...o.r],ok=x=>!o.jasne||x.c;
  shuffle(o.lak||[]).slice(0,3).forEach(x=>p.push(x));
  shuffle(o.viac).slice(0,Math.max(1,Math.floor((N-p.length)/3))).forEach(x=>p.length<N-1&&p.push(x));
  while(p.length<N)p.push(nah(1,ok)[0]);return shuffle(p);
}

HRY.unshift({k:"nakrm",n:"Nakŕm ‹Nudiho¦Nudinku›",v:"od 3 rokov",c:"#ff9f8e",e:"🍽️",run(el,win){
  let T=[],iv=0;const later=(f,ms)=>T.push(setTimeout(f,ms));
  const hraj=L=>{
    const U=JEDALEN[L],O=objednavky(L);let i=0,zle=0,dobre=0,o,menu,tan,stoj=true,plny=0;
    el.classList.add("jed");
    el.innerHTML=`<div class="jh"><div class="gn" id="gn" data-base="happy"></div><div class="jb" id="gb" aria-live="polite"></div></div><p class="jc"><b id="gd"></b><span id="gz" class="cbod"></span></p>${U.cas?'<div class="ktime"><i id="gc"></i></div>':""}<div class="stol"><div class="jt" id="gp" role="group" aria-label="Tanier"></div></div><div class="jm" id="gt" style="--c:${L?4:3}" role="group" aria-label="Ponuka jedla"></div>${L?'<button type="button" class="cta kzel" id="gk">Podávať!</button>':""}`;
    mountNudi($("gn"),store.wear);
    const bub=(a,b="")=>$("gb").innerHTML=`<b>${a}</b>${b}`;
    const obr=()=>o.o?`<span class="jo" aria-hidden="true">${o.o.map(x=>x.e).join("")}</span>`:"";
    const bodik=()=>{zle++;$("gz").innerHTML="<i></i>".repeat(Math.min(8,zle));$("gz").setAttribute("role","img");$("gz").setAttribute("aria-label","Červené bodíky: "+zle)};
    const kresli=()=>{
      $("gd").textContent=`Objednávka ${i+1} z ${O.length}`;
      $("gp").innerHTML=tan.length?tan.map((q,k)=>`<button type="button" data-t="${k}" aria-label="Vrátiť ${menu[q].f[0]}">${menu[q].e}</button>`).join(""):`<span class="sr">Tanier je prázdny</span>`;
      $("gt").querySelectorAll("button").forEach((b,k)=>b.disabled=tan.includes(k));
      if($("gk"))$("gk").disabled=!tan.length};
    /* pamäťová objednávka sa po chvíli schová */
    const ukaz=ms=>{bub(o.t,obr());if(o.tajne){const moja=o;$("gb").insertAdjacentHTML("beforeend","<small>Zapamätaj si to!</small>");later(()=>{if(o===moja&&!stoj&&$("gb"))bub("Pamätáš si, čo som chcel?")},ms)}};
    const cas=()=>{clearInterval(iv);if(!U.cas)return;const t0=Date.now();iv=setInterval(()=>{if(!$("gc"))return clearInterval(iv);const z=1-(Date.now()-t0)/1000/U.cas;$("gc").style.width=Math.max(0,z*100)+"%";
      if(z<=0){clearInterval(iv);stoj=true;bodik();sfx.bell();bub("Čas vypršal!",`<small>‹Chcel¦Chcela› som: ${o.t}</small>`);mood($("gn"),"sleepy");later(dalej,2600)}},100)};
    const nova=()=>{o=O[i];menu=ponuka(o,U.N);tan=[];stoj=false;
      $("gt").innerHTML=menu.map((x,k)=>`<button type="button" data-m="${k}" aria-label="${x.f[0]}">${x.e}</button>`).join("");kresli();ukaz(5000);babble(5);cas()};
    const dalej=()=>{if(!$("gn"))return;i++;if(i<O.length){mood($("gn"),"happy");return nova()}
      if(!L)return win("Mňam! ‹Nudi¦Nudinka› má plné bruško.",U.h);
      win(dobre===O.length?"Mňam! Najlepší čašník na svete!":`Mňam! Splnené objednávky: ${dobre} z ${O.length}.`,Math.max(1,U.h-(O.length-dobre)+(zle?0:1)),zle?`Červené bodíky: ${zle}. Bez nich je hviezda navyše.`:"Ani jeden červený bodík! Hviezda navyše.")};
    /* Nudi zje jedlo po jednom a rastie mu bruško */
    const hotovo=()=>{stoj=true;clearInterval(iv);dobre++;bub(["Ďakujem, mňam!","Presne toto som chcel!","To je dobrota!"][rnd(3)]);
      const J=[...$("gp").querySelectorAll("button")],k=Math.min(330,1500/J.length);
      J.forEach((b,q)=>later(()=>{if(!$("gn"))return;prelet(b,$("gn"),b.textContent,k+120);b.style.visibility="hidden";later(()=>{if($("gn")){mood($("gn"),"eat");sfx.chrum()}},k+60)},300+q*k));
      later(()=>{if(!$("gn"))return;tan=[];$("gp").innerHTML="";$("gn").style.setProperty("--plny",++plny);sfx.magic();mood($("gn"),"jump",700);
        if(i<O.length-1)return later(dalej,900);
        later(()=>{if(!$("gn"))return;bub("Grrrg! Ojoj, prepáčte!","<small>Bruško mám plné až po uši.</small>");mood($("gn"),"cud",1500);sfx.grg();later(()=>{if($("gn")){mood($("gn"),"smiech");sfx.haha()}},1100);later(dalej,2300)},800)},300+J.length*k+350)};
    const podaj=()=>{const z=o.zle(tan.map(q=>menu[q]));if(!z)return hotovo();bodik();sfx.no();
      bub(z,o.tajne?"":`<small>${o.t}</small>`);if(o.tajne){const moja=o;later(()=>{if(o===moja&&!stoj)ukaz(3000)},1500)}};
    $("gt").onclick=e=>{const b=e.target.closest("[data-m]");if(!b||stoj)return;const q=+b.dataset.m,x=menu[q];
      if(!L){/* najmenší: nesprávne sa na tanier nedá a nič sa netrestá */
        if(poctx(tan.map(t=>menu[t]),x)>=poctx(o.o,x)){sfx.no();b.classList.remove("nie");void b.offsetWidth;b.classList.add("nie");return}}
      if(tan.length>=9)return toast("Viac sa na tanier nezmestí.");
      tan.push(q);sfx.pop();kresli();const nove=$("gp").lastElementChild;if(!calmMotion()&&nove){nove.classList.add("pada");prelet(b,nove,x.e,300)}if(!L&&!o.zle(tan.map(t=>menu[t])))hotovo()};
    $("gp").onclick=e=>{const b=e.target.closest("[data-t]");if(!b||stoj||!L)return;tan.splice(+b.dataset.t,1);sfx.tap();kresli()};
    if($("gk"))$("gk").onclick=()=>{if(!stoj&&tan.length)podaj()};
    nova();
  };
  const deti=store.kids.map(k=>[menoD(k),k.age<5?0:k.age<8?1:2]);
  el.innerHTML=`<p class="big">‹Nudi je hladný¦Nudinka je hladná›!</p><div class="hlad"><div class="gn" id="gn" data-base="sad"></div><span class="mysli" aria-hidden="true"><i>🍎</i><i>🍪</i><i>🥕</i></span></div><div class="plev">${JEDALEN.map((U,i)=>{const d=deti.filter(x=>x[1]===i).map(x=>esc(x[0])).join(", ");return `<button type="button" data-l="${i}" ><b>${U.n}</b><span>${U.p}</span><small>Od ${U.vek} rokov, ${i?`najviac ${U.h+1}`:1} ⭐</small>${d?`<br><small class="kto">${d}</small>`:""}</button>`}).join("")}</div>`;
  el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  mountNudi($("gn"),store.wear);mood($("gn"),"sad");sfx.skrc();$("gn").onclick=()=>{sfx.skrc();mood($("gn"),"sad")};
  return()=>{T.forEach(clearTimeout);clearInterval(iv);el.classList.remove("jed")};
}});
