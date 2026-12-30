/* AbECeDA: písmenká a čísla. Obťahovanie prstom, hľadanie, prvé písmenko, skladanie slov, počítanie. */
/* ťahy v poli 100 × 120, v poradí a smere, ako sa píšu */
const MAKC="M38 4L50 15L62 4";
const TAH={A:["M50 22L18 108","M50 22L82 108","M30 78H70"],B:["M24 22V108","M24 22H48A21 21 0 0 1 48 64H24","M24 64H52A22 22 0 0 1 52 108H24"],C:["M80 38A36 43 0 1 0 80 92"],"Č":["M80 38A36 43 0 1 0 80 92",MAKC],D:["M24 22V108","M24 22H40A43 43 0 0 1 40 108H24"],E:["M26 22V108","M26 22H76","M26 64H68","M26 108H76"],F:["M26 22V108","M26 22H76","M26 64H68"],G:["M80 38A36 43 0 1 0 82 88V68H56"],H:["M22 22V108","M78 22V108","M22 65H78"],CH:["M44 40A20 42 0 1 0 44 90","M58 22V108","M92 22V108","M58 65H92"],I:["M50 22V108"],J:["M64 22V84A20 22 0 0 1 24 86"],K:["M26 22V108","M76 22L26 70","M42 56L78 108"],L:["M28 22V108H76"],M:["M18 108V22L50 76L82 22V108"],N:["M22 108V22L78 108V22"],O:["M50 22A36 43 0 1 0 50.1 22"],P:["M26 22V108","M26 22H52A23 23 0 0 1 52 68H26"],Q:["M50 22A36 43 0 1 0 50.1 22","M58 84L84 110"],R:["M26 22V108","M26 22H52A23 23 0 0 1 52 68H26","M48 68L78 108"],S:["M76 36C68 18 26 16 26 42C26 68 78 58 78 86C78 114 30 114 22 92"],"Š":["M76 36C68 18 26 16 26 42C26 68 78 58 78 86C78 114 30 114 22 92",MAKC],T:["M50 22V108","M16 22H84"],U:["M22 22V76A28 32 0 0 0 78 76V22"],V:["M18 22L50 108L82 22"],W:["M10 22L30 108L50 40L70 108L90 22"],X:["M20 22L80 108","M80 22L20 108"],Y:["M18 22L50 66","M82 22L50 66V108"],Z:["M20 22H80L20 108H80"],"Ž":["M20 22H80L20 108H80",MAKC],
0:["M50 22A30 43 0 1 0 50.1 22"],1:["M28 44L54 22V108"],2:["M24 46C24 14 78 14 76 48C74 70 40 88 22 108H80"],3:["M26 32C40 14 76 18 74 42C73 58 60 62 46 62C64 62 80 70 78 88C74 114 34 112 22 94"],4:["M62 22L18 80H84","M62 48V108"],5:["M34 22L28 60C46 48 78 56 78 82C78 112 36 114 22 96","M34 22H74"],6:["M70 24C40 34 24 60 24 82C24 114 76 116 76 82C76 54 34 54 25 80"],7:["M20 22H80L42 108"],8:["M50 62C18 52 22 22 50 22C78 22 82 52 50 62C14 74 18 108 50 108C82 108 86 74 50 62"],9:["M76 48C76 14 26 14 26 48C26 76 72 76 76 48C78 80 66 100 44 108"]};
const IGLU='<svg class="ik" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2b2140" stroke-width="3" stroke-linejoin="round"><path d="M4 52a26 30 0 0152 0z" fill="#e6f7ff"/><path d="M9 36H51M18 25H42M30 22v14M20 36v16M42 25l-4 11" fill="none" stroke="#7cb8dc"/><path d="M4 52a26 30 0 0152 0z" fill="none"/><path d="M36 52V44a11 11 0 0124 0v8z" fill="#fff"/><path d="M42 52v-7a6 6 0 0112 0v7z" fill="#2b2140"/></g></svg>';
/* písmenko a jeho slová; posledné štyri slovenské slová nezačínajú, preto sú len na obťahovanie a hľadanie */
const ABC="A:🚗 auto,🍍 ananás|B:🍌 banán,🥁 bubon|C:🍋 citrón,🧅 cibuľa|Č:🍒 čerešne,🍫 čokoláda|D:🌈 dúha,🏠 dom,🐬 delfín|E:🧝 elf|F:🎨 farby,🏎️ formula|G:🎸 gitara,🦍 gorila|H:🐍 had,⭐ hviezda,🍇 hrozno|CH:🐙 chobotnica,🍞 chlieb|I:# iglu|J:🍎 jablko,🍓 jahoda,🦄 jednorožec|K:🐴 kôň,🔑 kľúč,🌵 kaktus|L:🦁 lev,🦊 líška,✈️ lietadlo|M:🐱 mačka,🐻 medveď,🥕 mrkva|N:👃 nos,✂️ nožnice|O:🐑 ovca,🐵 opica,🔥 oheň|P:🐶 pes,🐼 panda,🐷 prasa|R:🚀 raketa,🌹 ruža,🐟 ryba|S:☀️ slnko,🐘 slon,🦉 sova|Š:🍩 šiška,🪁 šarkan|T:🐯 tiger,🎂 torta,🚜 traktor|U:👂 ucho|V:🚂 vlak,🐝 včela,🐺 vlk|Z:🐰 zajac,🦷 zub,🦓 zebra|Ž:🦒 žirafa,🐸 žaba,🦈 žralok|Q:🏊 aquapark|W:📶 wifi|X:🚕 taxi|Y:🐭 myš".split("|").map(r=>{const[p,s]=r.split(":");return{p,s:s.split(",").map(x=>{const i=x.indexOf(" ");return[x.slice(0,i).replace("#",IGLU),x.slice(i+1)]})}});
const CIF=Array.from({length:10},(_,i)=>({p:String(i)}));
/* slová na skladanie: od najkratších */
const SLOVA=["🐶 PES,🏠 DOM,🦁 LEV,👃 NOS,🐍 HAD,🦷 ZUB,🧀 SYR,👁️ OKO,🐺 VLK","🚗 AUTO,🐘 SLON,🐟 RYBA,🚂 VLAK,🐸 ŽABA,🦉 SOVA,🌹 RUŽA,🐑 OVCA,🍄 HUBA,🐲 DRAK","🐱 MAČKA,🤖 ROBOT,🎂 TORTA,☀️ SLNKO,🥕 MRKVA,🐵 OPICA,🐯 TIGER,🐝 VČELA"].map(r=>r.split(",").map(x=>x.split(" ")));
/* písmenká, ktoré sa deťom pletú: nikdy nie sú spolu v jednej úlohe */
const PLETU=["CČG","SŠ","ZŽ","HCH","ILJT","OQ","UVY","VW","MNW","EF","PR","CCH"];
const pletie=(a,b)=>a!==b&&PLETU.some(s=>s.includes(a)&&s.includes(b));
const PFAR=["#d92d20","#1f62b8","#1d7a4e","#6a3cc0","#b3470a","#b0246e"];
const POCITAJ=["🍎","🍓","⭐","🐞","🎈","🍪","🐟","🌼","🚗","🐥"];
const ABUR={
pis:[{n:"Obtiahni písmenko",p:"Od 3 rokov",h:2},{n:"Nájdi písmenko",p:"Od 4 rokov",h:1},{n:"Čím sa začína?",p:"Od 5 rokov",h:2},{n:"Poskladaj slovo",p:"Od 6 rokov",h:3}],
cis:[{n:"Obtiahni číslo",p:"Od 3 rokov",h:2},{n:"Koľko ich je?",p:"Od 4 rokov",h:1},{n:"Ktoré číslo chýba?",p:"Od 5 rokov",h:2},{n:"Spočítaj to",p:"Od 6 rokov",h:3}]};
let abDruh="pis";
HRY.push({k:"abeceda",n:"AbECeDA",v:"od 3 rokov",c:"#ffd98a",
e:IK('<g stroke="#2b2140" stroke-width="2.500"><rect x="5" y="31" width="27" height="27" rx="6" fill="#8fd0ff"/><rect x="33" y="31" width="27" height="27" rx="6" fill="#b5d96a"/><rect x="19" y="4" width="27" height="27" rx="6" fill="#ff9f8e"/></g><g font-family="\'Baloo 2\',sans-serif" font-weight="800" font-size="23" text-anchor="middle" fill="#2b2140"><text x="32.500" y="25.500">A</text><text x="18.500" y="52.500">B</text><text x="46.500" y="52.500">1</text></g>'),
run(el,win){
  const C=casovac(),moje=()=>store.abc,hra=()=>playGame(HRY.find(h=>h.k==="abeceda"));
  if(!store.abc||typeof store.abc!=="object"||Array.isArray(store.abc))store.abc={};
  const nauc=p=>{if(moje()[p])return;moje()[p]=1;save()};
  const iskry=(b,n=10)=>{if(!b)return;const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,n)};
  const slovoS=(s,p)=>{const i=s.toLowerCase().indexOf(p.toLowerCase());return i<0?s:`${s.slice(0,i)}<u>${s.slice(i,i+p.length)}</u>${s.slice(i+p.length)}`};
  const vela=(e,n)=>`<span class="abv" role="img" aria-label="${n}">${`<i>${e}</i>`.repeat(n)}</span>`;
  /* kostra kola: bodky, postavička, úloha a miesto na hranie */
  const kostra=(q,N,text,telo)=>{el.className="stage abc";el.innerHTML=`<div class="dots">${Array.from({length:N},(_,i)=>`<i class="d ${i<q?"on":""}"></i>`).join("")}</div><div class="vhl"><div class="gn" id="gn"></div><p class="big" id="aq" aria-live="polite">${text}</p></div>${telo}`;mountNudi($("gn"),store.wear);mood($("gn"),"happy")};
  const hop=()=>mood($("gn"),"jump",700);

  /* ---------- obťahovanie ---------- */
  const obtiahni=(x,q,N,dalej)=>{
    const cislo=/\d/.test(x.p),e=x.s?x.s[rnd(x.s.length)]:null,o=POCITAJ[rnd(POCITAJ.length)],F=PFAR[rnd(PFAR.length)];let ti=0,idx=0,drz=false;
    kostra(q,N,cislo?`Obtiahni prstom číslo ${x.p}`:`Obtiahni prstom písmenko ${x.p}`,`<svg class="tah" id="at" viewBox="0 -6 100 126" role="img" aria-label="${x.p}">${TAH[x.p].map(d=>`<path class="tz" d="${d}"/>`).join("")}${TAH[x.p].map(d=>`<path class="tb" d="${d}"/>`).join("")}<g id="af"></g><g id="ab"></g></svg><div class="abd" id="ad"><p>Začni na žltej bodke a choď po ceste.</p></div>`);
    const S=$("at");let P=[],cesta=null,dl=0;
    /* ťah sa rozdelí na body; prst ich musí prejsť po poradí, ale nemusí ísť presne */
    const tah=()=>{$("af").insertAdjacentHTML("beforeend",`<path class="tf" d="${TAH[x.p][ti]}" stroke="${F}"/>`);cesta=$("af").lastChild;dl=cesta.getTotalLength();const n=Math.max(4,Math.round(dl/3));P=Array.from({length:n+1},(_,i)=>cesta.getPointAtLength(dl*i/n));idx=0;kresli()};
    const kresli=()=>{const u=dl*idx/(P.length-1);cesta.style.strokeDasharray=`${u} ${dl+9}`;cesta.style.opacity=idx?1:0;const b=P[idx],c=P[Math.min(P.length-1,idx+3)],uh=Math.atan2(c.y-b.y,c.x-b.x)*180/Math.PI;
      $("ab").innerHTML=`<g transform="translate(${b.x} ${b.y})"><circle class="tp" r="9"/><circle r="8" fill="#ffd23f" stroke="#2b2140" stroke-width="1.600"/><path transform="rotate(${uh})" d="M-3.500-3.500L2.500 0L-3.500 3.500" fill="none" stroke="#2b2140" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></g>`};
    const bod=ev=>{const m=S.getScreenCTM();return{x:(ev.clientX-m.e)/m.a,y:(ev.clientY-m.f)/m.d}};
    const posun=ev=>{if(!drz||ti>=TAH[x.p].length)return;
      const L=ev.getCoalescedEvents?ev.getCoalescedEvents():[];for(const w of L.length?L:[ev]){const b=bod(w);let ide=true;
        while(ide){ide=false;for(let j=Math.min(P.length-1,idx+4);j>idx;j--)if(Math.hypot(P[j].x-b.x,P[j].y-b.y)<11){idx=j;ide=true;break}}
        if(idx>=P.length-1)return hotovy()}
      kresli()};
    const hotovy=()=>{idx=P.length-1;kresli();tone(523*[1,1.125,1.25,1.5][ti%4],0,.25,"triangle",.17);ti++;if(ti<TAH[x.p].length){drz=false;return tah()}
      $("ab").innerHTML="";S.classList.add("hot");nauc(x.p);sfx.magic();iskry(S,24);hop();
      const n=+x.p;$("aq").textContent=cislo?(n?`Číslo ${x.p} je hotové!`:"Nula znamená, že tu nič nie je!"):`Písmenko ${x.p} je hotové!`;
      $("ad").innerHTML=(cislo?(n?vela(o,n):'<span class="abv"><i>🫙</i></span>'):`<span class="abo">${e[0]}</span><b>${slovoS(e[1],x.p)}</b>`)+`<button type="button" class="cta" id="an">Ďalej</button>`;$("an").onclick=dalej};
    S.onpointerdown=ev=>{ev.preventDefault();const b=bod(ev),p=P[idx];if(ti<TAH[x.p].length&&p&&Math.hypot(p.x-b.x,p.y-b.y)<19){drz=true;try{S.setPointerCapture(ev.pointerId)}catch(_){}posun(ev)}else if(ti<TAH[x.p].length){const c=S.querySelector(".tp");if(c){c.classList.remove("vol");void c.getBBox();c.classList.add("vol")}}};
    S.onpointermove=posun;S.onpointerup=S.onpointercancel=()=>drz=false;tah();
  };

  /* ---------- spoločné vyberanie odpovede ---------- */
  let chyb=0;
  const odpovede=(L,ok,trieda,hotovo)=>{let zle=0,koniec=false;const M=$("am");
    M.className="abm "+trieda;M.innerHTML=L.map((v,i)=>`<button type="button" data-v="${v}" style="color:${PFAR[i%PFAR.length]}">${v}</button>`).join("");
    M.onclick=e=>{const b=e.target.closest("button");if(!b||koniec||b.disabled)return;
      if(b.dataset.v===String(ok)){koniec=true;b.classList.add("ok");sfx.pop();[659,880].forEach((f,i)=>tone(f,.08+i*.1,.25,"triangle",.15));iskry(b,14);hop();return hotovo()}
      chyb++;zle++;sfx.no();b.disabled=true;mood($("gn"),"sad",900);if(zle>1)M.querySelectorAll("button").forEach(x=>x.classList.toggle("rada",x.dataset.v===String(ok)))}};
  const ine=(p,n,zoz=ABC.slice(0,-4))=>{const V=[];for(const x of shuffle(zoz)){if(V.length===n)break;if(x.p!==p&&!pletie(x.p,p))V.push(x.p)}return V};

  const KOLA={
    pis:[
      {N:4,mk:()=>{const t=shuffle(ABC.filter(x=>!moje()[x.p])).concat(shuffle(ABC));let i=0;return(q,N,d)=>obtiahni(t[i++],q,N,d)}},
      /* nájdi všetky tri; od štvrtého kola aj malé písmenká */
      {N:6,mk:()=>{const t=shuffle(ABC);return(q,N,d)=>{const x=t[q],m=q>2,e=x.s[rnd(x.s.length)];let zv=3,zle=0;const V=ine(x.p,6,ABC),D=shuffle([...Array(3).fill(x.p),...V]).map(v=>[v,m&&rnd(2)?v.toLowerCase():v]);
        kostra(q,N,`Nájdi všetky <b class="abp">${x.p}${m?` ${x.p.toLowerCase()}`:""}</b>`,`<div class="abm mr" id="am">${D.map(([v,z],i)=>`<button type="button" data-v="${v}" style="color:${PFAR[i%6]};--r:${rnd(17)-8}deg">${z}</button>`).join("")}</div><div class="abd" id="ad"><p>Sú tu tri.</p></div>`);
        $("am").onclick=ev=>{const b=ev.target.closest("button");if(!b||b.disabled||!zv)return;b.disabled=true;
          if(b.dataset.v!==x.p){chyb++;zle++;sfx.no();mood($("gn"),"sad",900);if(zle>1)$("am").querySelectorAll("button:not(:disabled)").forEach(k=>k.classList.toggle("rada",k.dataset.v===x.p));return}
          zv--;b.classList.add("ok");b.classList.remove("rada");tone([784,659,523][zv],0,.25,"triangle",.17);iskry(b,8);if(zv){$("ad").innerHTML=`<p>${zv===1?"Ešte jedno!":"Ešte dve!"}</p>`;return}
          nauc(x.p);hop();$("ad").innerHTML=`<span class="abo">${e[0]}</span><b>${slovoS(e[1],x.p)}</b>`;C.po(d,1900)}}}},
      {N:6,mk:()=>{const t=shuffle(ABC.slice(0,-4));return(q,N,d)=>{const x=t[q],e=x.s[rnd(x.s.length)],z=e[1].slice(x.p.length);
        kostra(q,N,"Čím sa začína?",`<div class="abd" id="ad"><span class="abo velke">${e[0]}</span><b><u id="ap">?</u>${z}</b></div><div id="am"></div>`);
        odpovede(shuffle([x.p,...ine(x.p,q>2?3:2)]),x.p,"pi",()=>{$("ap").textContent=e[1].slice(0,x.p.length);nauc(x.p);C.po(d,1500)})}}},
      {N:5,mk:()=>{const t=[...shuffle(SLOVA[0]).slice(0,2),...shuffle(SLOVA[1]).slice(0,2),shuffle(SLOVA[2])[0]];return(q,N,d)=>{const[e,w]=t[q];let i=0,zle=0,P;do P=shuffle([...w]);while(P.join("")===w);
        kostra(q,N,"Poskladaj slovo",`<div class="abd"><span class="abo velke">${e}</span></div><div class="abs" id="as" aria-label="Slovo">${[...w].map(()=>"<i></i>").join("")}</div><div class="abm pi" id="am">${P.map((v,k)=>`<button type="button" data-v="${v}" style="color:${PFAR[k]}">${v}</button>`).join("")}</div>`);
        const ukaz=()=>$("as").children[i]&&$("as").children[i].classList.add("ide");ukaz();
        $("am").onclick=ev=>{const b=ev.target.closest("button");if(!b||b.disabled||i>=w.length)return;
          if(b.dataset.v!==w[i]){chyb++;zle++;sfx.no();b.classList.remove("nie");void b.offsetWidth;b.classList.add("nie");if(zle>1){const r=[...$("am").querySelectorAll("button:not(:disabled)")].find(k=>k.dataset.v===w[i]);if(r)r.classList.add("rada")}return}
          const s=$("as").children[i];s.textContent=w[i];s.className="on";b.disabled=true;b.classList.add("prec");$("am").querySelectorAll(".rada").forEach(k=>k.classList.remove("rada"));zle=0;tone(523*2**([0,2,4,7,9][i]/12),0,.25,"triangle",.17);i++;ukaz();
          if(i===w.length){hop();iskry($("as"),20);sfx.magic();$("aq").textContent=`${w}! Správne!`;C.po(d,1700)}}}}}],
    cis:[
      {N:4,mk:()=>{const t=shuffle(CIF.filter(x=>!moje()[x.p])).concat(shuffle(CIF));let i=0;return(q,N,d)=>obtiahni(t[i++],q,N,d)}},
      /* pri ťukaní sa obrázky číslujú, takže dieťa počíta prstom */
      {N:6,mk:()=>{let pred=0;return(q,N,d)=>{let n;do n=q<3?1+rnd(5):4+rnd(7);while(n===pred);pred=n;const o=POCITAJ[rnd(POCITAJ.length)];let k=0;
        kostra(q,N,"Koľko ich je?",`<div class="abp2" id="ao">${Array.from({length:n},(_,i)=>`<button type="button" aria-label="Obrázok ${i+1}">${o}<b></b></button>`).join("")}</div><div class="abd"><p>Ťukaj na obrázky a počítaj.</p></div><div id="am"></div>`);
        $("ao").onclick=e=>{const b=e.target.closest("button");if(!b||b.classList.contains("on"))return;b.classList.add("on");b.querySelector("b").textContent=++k;tone(392*2**(k/12),0,.16,"triangle",.16)};
        const Z=shuffle([n-2,n-1,n+1,n+2].filter(x=>x>0)).slice(0,2);odpovede([n,...Z].sort((a,b)=>a-b),n,"pi",()=>{if(n<10)nauc(String(n));$("ao").querySelectorAll("button").forEach((b,i)=>{b.classList.add("on");b.querySelector("b").textContent=i+1});C.po(d,1600)})}}},
      {N:6,mk:()=>(q,N,d)=>{const od=1+rnd(q<3?6:15),L=[0,1,2,3,4].map(i=>od+i),i=1+rnd(q<3?3:4),n=L[i];
        kostra(q,N,"Ktoré číslo chýba?",`<div class="abs vag" id="as">${L.map((v,j)=>`<i class="${j===i?"ide":"on"}">${j===i?"?":v}</i>`).join("")}</div><div id="am"></div>`);
        odpovede(shuffle([n,...shuffle([n-1,n+1,n+2,n+10,n-2].filter(x=>x>0&&!L.includes(x)).concat([L[4]+1,L[4]+3])).filter((x,j,A)=>A.indexOf(x)===j).slice(0,3)]),n,"pi",()=>{const s=$("as").children[i];s.textContent=n;s.className="on";if(n<10)nauc(String(n));C.po(d,1500)})}},
      {N:6,mk:()=>(q,N,d)=>{const m=q>2,o=POCITAJ[rnd(POCITAJ.length)],a=m?4+rnd(6):1+rnd(5),b=m?1+rnd(Math.min(4,a-1)):1+rnd(5),n=m?a-b:a+b;
        kostra(q,N,`${a} ${m?"−":"+"} ${b} = <span id="ar">?</span>`,`<div class="abr">${m?`<span class="abv">${Array.from({length:a},(_,i)=>`<i class="${i>=a-b?"prec":""}">${o}</i>`).join("")}</span>`:`${vela(o,a)}<b>+</b>${vela(o,b)}`}</div><div id="am"></div>`);
        const Z=shuffle([n-2,n-1,n+1,n+2].filter(x=>x>=0)).slice(0,3);odpovede([n,...Z].sort((x,y)=>x-y),n,"pi",()=>{$("ar").textContent=n;C.po(d,1600)})}}]
  };
  const hraj=i=>{const D=abDruh,K=KOLA[D][i],U=ABUR[D][i],kolo=K.mk();let q=0;chyb=0;overBack=hra;
    const dalej=()=>{C.stop();$("over").scrollTop=0;if(q===K.N)return win(D==="pis"?"Písmenká poznáš čoraz lepšie!":"S číslami ti to ide výborne!",U.h+(i&&!chyb?1:0),i?chyb?"Bez chyby je hviezda navyše.":"Bez jedinej chyby! Hviezda navyše.":"");kolo(q++,K.N,dalej)};dalej()};
  const deti=store.kids.map(k=>[menoD(k),k.age<4?0:k.age<5?1:k.age<6?2:3]);
  const menu=()=>{C.stop();el.className="stage abm0";const Z=abDruh==="pis"?ABC:CIF,ma=Z.filter(x=>moje()[x.p]).length;
    el.innerHTML=`<p class="big">Písmenká alebo čísla?</p><div class="abt" role="group"><button type="button" data-d="pis" aria-pressed="${abDruh==="pis"}">ABC<small>Písmenká</small></button><button type="button" data-d="cis" aria-pressed="${abDruh==="cis"}">123<small>Čísla</small></button></div>
    <div class="plev">${ABUR[abDruh].map((U,i)=>{const d=deti.filter(x=>x[1]===i).map(x=>esc(x[0])).join(", ");return `<button type="button" data-l="${i}"><b>${U.n}</b><span>${U.p}, najviac ${U.h+(i?1:0)} ⭐</span>${d?`<small class="kto">${d}</small>`:""}</button>`}).join("")}</div>
    <div class="abz"><b>${abDruh==="pis"?"Moje písmenká":"Moje čísla"}: ${ma} z ${Z.length}</b><div>${Z.map(x=>`<button type="button" data-p="${x.p}" class="${moje()[x.p]?"on":""}" aria-label="${x.p}${moje()[x.p]?", už poznám":""}">${x.p}</button>`).join("")}</div><small>Ťukni na ${abDruh==="pis"?"písmenko":"číslo"} a obtiahni si ho.</small></div><p class="ktip">Pre rodiča: povedzte ${abDruh==="pis"?"písmenko":"číslo"} nahlas a dieťa ho zopakuje.</p>`;
    el.onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;if(!d.d&&!d.l&&!d.p)return;el.onclick=null;ac();
      if(d.d){abDruh=d.d;sfx.tap();return menu()}
      if(d.l)return hraj(+d.l);
      overBack=hra;obtiahni((abDruh==="pis"?ABC:CIF).find(x=>x.p===d.p),0,1,()=>{overBack=null;menu();$("over").scrollTop=0})}};
  menu();
  return()=>{C.stop();el.onclick=null};
}});
