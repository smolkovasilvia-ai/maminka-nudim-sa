/* Detské hry s Nudim. Každá dostane plochu (el), funkciu win() a vracia upratovanie. */
const ZV=[["🐻","Medveď","Choď po štyroch a hlasno mumli!","po štyroch"],["🐸","Žaba","Skáč z drepu tak vysoko, ako vieš!","skok"],["🐍","Had","Plaz sa po bruchu a syč!","plazenie"],["🦩","Plameniak","Stoj na jednej nohe a nespadni!","jedna noha"],["🐧","Tučniak","Kráčaj s nohami pri sebe a mávaj krídlami!","tučniačia chôdza"],["🐘","Slon","Dupkaj a rukou urob chobot!","dupanie"],["🦀","Krab","Choď bokom ako krab!","bokom"],["🐱","Mačka","Natiahni sa a prejdi úplne potichu!","po špičkách"],["🐴","Kôň","Cválaj dookola a zaerdži!","cval"],["🦅","Orol","Roztiahni krídla a leť po izbe!","let"]];
const FARBY=[["červené","#e5383b","#fff"],["modré","#2474d4","#fff"],["zelené","#2f9e4f","#fff"],["žlté","#ffd23f","#2b2140"],["oranžové","#ff8a1f","#2b2140"],["ružové","#ff8fb8","#2b2140"],["hnedé","#85522f","#fff"],["biele","#ffffff","#2b2140"],["čierne","#1b1b22","#fff"],["fialové","#7a4fd0","#fff"]];
const POVELY=[["👃","Dotkni sa nosa!"],["👏","Zatlieskaj trikrát!"],["🦘","Skoč do výšky!"],["🌀","Otoč sa dookola!"],["🦩","Stoj na jednej nohe!"],["👋","Zamávaj!"],["🐸","Urob drep!"],["😋","Pohladkaj si brucho!"],["🦶","Dotkni sa prstov na nohách!"],["🦆","Zakývaj zadkom!"],["🤪","Urob smiešnu tvár!"],["😌","Zavri oči!"],["🙌","Ruky hore!"],["🤗","Objím sám seba!"],["😛","Vyplaz jazyk!"]];
const JEDLO=[["🍎",["jablko","jablká","jabĺk"]],["🍌",["banán","banány","banánov"]],["🍓",["jahodu","jahody","jahôd"]],["🥕",["mrkvu","mrkvy","mrkiev"]],["🍪",["koláčik","koláčiky","koláčikov"]],["🍐",["hrušku","hrušky","hrušiek"]]];
const tvar=(n,f)=>n===1?f[0]:n<5?f[1]:f[2];

/* bubliny: s, ds = veľkosť, t = trvanie letu, i = ako často pribúdajú, naraz = najviac na obrazovke */
const BUBL=[{n:"Všetky bubliny",p:"Od 1 roka",max:15,s:120,ds:36,t:8,i:750,naraz:6,w:"Všetky bubliny sú prasknuté!"},
{n:"Len správnu farbu",p:"Od 3 rokov",max:20,s:88,ds:26,t:6.5,i:560,naraz:8,w:"Farby poznáš výborne!"},
{n:"Čísla po poradí",p:"Od 6 rokov",max:20,s:80,ds:14,t:6,i:520,naraz:6,w:"Všetky čísla po poradí!"},
{n:"Výsledky príkladov",p:"Od 9 rokov",max:10,s:80,ds:14,t:7,i:560,naraz:6,w:"Desať príkladov, si počtár!"}];
const BFARBY=[["červené",2,"82% 58%/.92)"],["modré",212,"85% 56%/.92)"],["zelené",130,"50% 45%/.92)"],["žlté",48,"100% 58%/.95)"],["fialové",272,"60% 60%/.92)"]];
/* pexeso: p = počet dvojíc, c = hranice pokusov, h = hviezdy (do prvej hranice, do druhej, viac) */
const PEX=[{k:"l",n:"Ľahké",p:4,c:[7,10],h:[3,2,1]},{k:"s",n:"Stredné",p:6,c:[11,15],h:[4,3,2]},{k:"t",n:"Ťažké",p:10,c:[21,30],h:[5,4,3]}];
const pexStupen=(L,m)=>m<=L.c[0]?0:m<=L.c[1]?1:2;
const pokusov=n=>n+(n===1?" pokus":n<5?" pokusy":" pokusov");
const HRY=[
{k:"nakrm",n:"Nakŕm Nudiho",v:"od 2 rokov",c:"#ff9f8e",e:"🍓",run(el,win){
  let i=0,left=0,want=0,food;
  el.innerHTML=`<p class="big" id="gq"></p><div class="gn" id="gn" data-base="happy"></div><div class="dots" id="gd"></div><button type="button" class="food" id="gf"></button>`;
  mountNudi($("gn"),store.wear);
  let lock=false;
  const next=()=>{
    if(i===5)return win("Mňam! Nudi má plné bruško.");
    food=JEDLO[rnd(JEDLO.length)];want=left=Math.min(6,1+i+rnd(2));lock=false;
    const f=tvar(want,food[1]);$("gq").textContent=`Prosím si ${want} ${f}!`;
    $("gf").textContent=food[0];$("gf").setAttribute("aria-label","Daj Nudimu "+food[1][0]);draw();
    babble(6);
  };
  const draw=()=>$("gd").innerHTML=Array.from({length:want},(_,k)=>`<i class="${k<want-left?"on":""}">${food[0]}</i>`).join("");
  $("gf").onclick=()=>{
    if(lock)return;left--;draw();mood($("gn"),"eat",500);sfx.yum();
    const f=$("gf");if(f.animate&&!calmMotion())f.animate([{transform:"none"},{transform:"translateY(-170px) scale(.3)",opacity:.3},{transform:"none"}],{duration:380});
    if(!left){lock=true;i++;$("gq").textContent="Ďakujem, mňam!";setTimeout(()=>{if(!el.isConnected||!$("gn"))return;sfx.giggle();mood($("gn"),"jump",700);later(next,1300)},350)}
  };
  let T=[];const later=(f,ms)=>T.push(setTimeout(f,ms));
  next();return()=>T.forEach(clearTimeout);
}},
{k:"bubliny",n:"Bubliny",v:"od 1 roka",c:"#a9d8ff",e:"🫧",run(el,win){
  let t=0;
  const hraj=L=>{
    const U=BUBL[L];let n=0,zle=0,ciel=null,vys=0,X=null;const von=()=>[...el.querySelectorAll(".bub:not(.popd)")];
    el.classList.add("sea");el.innerHTML=`<div class="bhead"><p class="big" id="gq" aria-live="polite"></p><p class="bcnt"><b id="gc"></b><span id="gz"></span></p></div>`;
    const priklad=()=>{const k=rnd(3);if(k===0){const a=2+rnd(8),b=2+rnd(8);vys=a*b;return `${a} × ${b}`}const a=11+rnd(60),b=3+rnd(27);if(k===1){vys=a+b;return `${a} + ${b}`}vys=a;return `${a+b} − ${b}`};
    /* nová úloha: farba sa mení po piatich, príklad po každom */
    const uloha=()=>{
      if(L===0)$("gq").textContent="Praskni bubliny!";
      if(L===1&&n%5===0){let c;do c=BFARBY[rnd(BFARBY.length)];while(c===ciel);ciel=c;$("gq").innerHTML=`Praskaj ${c[0]}! <i class="bsw" style="background:hsl(${c[1]} ${c[2]}"></i>`}
      if(L===2)$("gq").textContent=`Praskni číslo ${n+1}!`;
      if(L===3){$("gq").textContent=priklad()+" = ?";von().forEach(b=>b.remove());X=null}
      $("gc").textContent=`${n} z ${U.max}`};
    const dobra=b=>L===0||(L===1?b.dataset.v===ciel[0]:L===2?+b.dataset.v===n+1:+b.dataset.v===vys);
    const add=()=>{
      const V=von();if(V.length>=U.naraz)return;
      const b=document.createElement("button"),s=U.s+rnd(U.ds);b.type="button";b.className="bub"+(L?" plna":"");let v="Bublina",f=rnd(360)+" 90% 82%/.55)";
      if(L===1){const c=!V.some(dobra)||Math.random()<.4?ciel:BFARBY[rnd(BFARBY.length)];v=c[0];f=c[1]+" "+c[2]}
      if(L===2){const m=V.map(x=>+x.dataset.v),w=[1,2,3,4,5].map(i=>n+i).filter(x=>x<=U.max&&!m.includes(x));if(!w.length)return;v=w[0]===n+1?w[0]:w[rnd(w.length)]}
      if(L===3){const m=V.map(x=>+x.dataset.v);if(!m.includes(vys)&&(V.length>1||Math.random()<.5))v=vys;else{do v=Math.max(1,vys+[-10,-3,-2,-1,1,2,3,10][rnd(8)]);while(v===vys);if(m.includes(v))return}}
      if(L>1)b.textContent=v;b.dataset.v=v;b.setAttribute("aria-label",v);
      /* vodorovne čo najďalej od poslednej, aby sa neprekrývali */
      let x;do x=2+Math.random()*(96-s/el.clientWidth*100);while(X!==null&&Math.abs(x-X)<22);X=x;
      b.style.cssText=`width:${s}px;height:${s}px;left:${x}%;--f:hsl(${f};animation-duration:${U.t+Math.random()*3}s`;
      b.onanimationend=e=>{if(e.animationName==="rise")b.remove()};
      const pop=()=>{if(b.dataset.x)return;
        b.dataset.x=1;
        /* nesprávna bublina praskne tiež, ale dá červený bodík */
        if(!dobra(b)){zle++;sfx.no();b.classList.add("popd","zla");setTimeout(()=>b.remove(),180);$("gz").innerHTML="<i></i>".repeat(Math.min(zle,10));$("gz").setAttribute("role","img");$("gz").setAttribute("aria-label","Červené bodíky: "+zle);return}
        sfx.pop();b.classList.add("popd");setTimeout(()=>b.remove(),180);n++;
        if(n===U.max){$("gc").textContent=`${n} z ${U.max}`;clearInterval(t);return win(U.w,L+1+(L&&!zle?1:0),L?zle?`Červené bodíky: ${zle}. Bez nich je hviezda navyše.`:"Ani jeden červený bodík! Hviezda navyše.":"")}uloha();if(L===3){add();add()}};
      b.onpointerdown=pop;b.onclick=pop;el.append(b);
    };
    uloha();t=setInterval(add,U.i);add();add();
  };
  const deti=store.kids.map(k=>[k.name,k.age<3?0:k.age<6?1:k.age<9?2:3]);
  el.innerHTML=`<p class="big">Čo budeme praskať?</p><div class="plev">${BUBL.map((U,i)=>{const d=deti.filter(x=>x[1]===i).map(x=>esc(x[0])).join(", ");return `<button type="button" data-l="${i}" class="${d?"moj":""}"><b>${U.n}</b><span>${U.p}, ${i?`najviac ${i+2}`:1} ⭐</span>${d?`<small>${d}</small>`:""}</button>`}).join("")}</div>`;
  el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  return()=>{clearInterval(t);el.classList.remove("sea")};
}},
{k:"zamrzni",n:"Tancuj a zamrzni",v:"od 2 rokov",c:"#c7b8f5",e:"🎵",run(el,win){
  let r=0,mus=0,T=0,step=0;
  el.innerHTML=`<p class="big" id="gq">Keď hrá hudba, tancuj. Keď stíchne, zamrzni!</p><div class="gn" id="gn"></div><button type="button" class="cta" id="gs">Hudba!</button>`;
  mountNudi($("gn"),store.wear);
  const N=[262,330,392,440,392,330,294,349,440,523,440,349,392,494,587,494];
  const beat=()=>{tone(N[step%16],0,.2,"triangle",.15);if(step%4===0)tone(110,0,.18,"sine",.28,55);if(step%4===2)noise(.05,.16,4500);step++};
  const dance=()=>{el.classList.remove("ice");$("gq").textContent="Tancuj!";mood($("gn"),"dance");mus=setInterval(beat,190);T=setTimeout(freeze,3800+rnd(4500))};
  const freeze=()=>{clearInterval(mus);el.classList.add("ice");$("gq").textContent="Zamrzni!";mood($("gn"),"freeze");sfx.stop();r++;T=setTimeout(()=>r===5?win("Ty si majster zamŕzania!"):dance(),3300)};
  $("gs").onclick=()=>{ac();$("gs").remove();dance()};
  
  return()=>{clearInterval(mus);clearTimeout(T);el.classList.remove("ice")};
}},
{k:"kaze",n:"Nudi káže",v:"od 3 rokov",c:"#ffd23f",e:"📣",run(el,win){
  let i=0,T=0;const cmds=shuffle(POVELY).slice(0,10),trap=new Set(shuffle([2,3,4,5,6,7,8,9]).slice(0,3));
  el.innerHTML=`<p class="big" id="gq">Poslúchni, len keď uvidíš 📣 Nudi káže!</p><div class="gn" id="gn"></div><div class="bar" id="gb"><i></i></div><button type="button" class="cta" id="gs">Začať!</button>`;
  mountNudi($("gn"),store.wear);
  const go=()=>{
    if(i===10)return win("Počúvaš na jednotku!");
    const t=trap.has(i),[pic,c]=cmds[i];i++;el.classList.remove("trap");
    $("gq").innerHTML=(t?"<small>&nbsp;</small>":"<small>📣 Nudi káže:</small>")+`<span class="em" aria-hidden="true">${pic}</span>`+esc(c);mood($("gn"),"jump",700);babble(t?3:7);
    const b=$("gb").firstElementChild;b.style.animation="none";void b.offsetWidth;b.style.animation="run 5s linear forwards";
    T=setTimeout(()=>{if(!t)return go();el.classList.add("trap");$("gq").textContent="Chyták! Nudi nekázal!";sfx.giggle();T=setTimeout(go,2600)},5000);
  };
  $("gs").onclick=()=>{$("gs").remove();go()};
  return()=>{clearTimeout(T);el.classList.remove("trap")};
}},
{k:"farby",n:"Lovec farieb",v:"od 2 rokov",c:"#9fe3cc",e:"🎨",run(el,win){
  let i=0;const t0=Date.now(),fs=shuffle(FARBY).slice(0,7);
  el.innerHTML=`<p class="big" id="gq"></p><p>Pobehni, dotkni sa toho a vráť sa.</p><button type="button" class="cta" id="gs">Mám to!</button><div class="dots" id="gd"></div>`;
  const next=()=>{
    if(i===fs.length){const s=Math.round((Date.now()-t0)/1000);return win(`Našli ste 7 farieb za ${s>=60?Math.floor(s/60)+" min ":""}${s%60} s!`)}
    const f=fs[i];el.style.background=f[1];el.style.color=f[2];$("gq").innerHTML=`<small>Nájdi niečo</small>${f[0]}`;
    $("gd").innerHTML=fs.map((x,k)=>`<i class="d ${k<i?"on":""}"></i>`).join("");
  };
  $("gs").onclick=()=>{sfx.win();i++;next()};next();
  return()=>{el.style.background=el.style.color=""};
}},
{k:"kocka",n:"Kocka zvierat",v:"od 2 rokov",c:"#ffd23f",e:"🎲",run(el,win){
  let n=0,busy=0,t=0,last=-1;
  el.innerHTML=`<p class="big" id="gq">Hoď kockou!</p><button type="button" class="die" id="gs" aria-label="Hodiť kockou">🎲</button><p id="gp">Ťukni na kocku.</p><div class="dots" id="gd"></div>`;
  const dots=()=>$("gd").innerHTML=Array.from({length:6},(_,k)=>`<i class="d ${k<n?"on":""}"></i>`).join("");dots();
  $("gs").onclick=()=>{
    if(busy)return;if(n===6)return win("Prešla tu celá zoo!");
    busy=1;$("gs").classList.add("roll");let c=0;
    t=setInterval(()=>{$("gs").textContent=ZV[rnd(ZV.length)][0];sfx.tick();if(++c<12)return;
      clearInterval(t);let z;do z=rnd(ZV.length);while(z===last);last=z;const a=ZV[z];
      $("gs").classList.remove("roll");$("gs").textContent=a[0];$("gq").textContent=a[1]+"!";$("gp").textContent=a[2];sfx.pop();n++;dots();busy=0;
      if(n===6)$("gp").textContent+=" Potom ťukni ešte raz.";
    },80);
  };
  return()=>clearInterval(t);
}},
{k:"pexeso",n:"Pexeso",v:"od 3 rokov",c:"#ff9f8e",e:"🃏",run(el,win){
  let T=0;const rek=()=>store.pex&&typeof store.pex==="object"?store.pex:{};
  const start=L=>{
    const p=L.p,cs=shuffle(shuffle(ZV).slice(0,p).flatMap(z=>[z,z]));let open=[],ok=0,moves=0;
    el.innerHTML=`<div class="phead"><b>${L.n}</b><span aria-live="polite">Pokusy: <b id="pp">0</b></span></div><div class="pciel" id="pc"></div><div class="pex" style="--c:${p===6?3:4}">${cs.map((z,i)=>`<button type="button" data-i="${i}" aria-label="Kartička ${i+1}"></button>`).join("")}</div>`;
    /* ktorá odmena je ešte v hre: počíta sa aj pokus, ktorý práve prebieha */
    const ciel=()=>{const t=pexStupen(L,moves+(ok<p?1:0));$("pp").textContent=moves;$("pc").innerHTML=[0,1,2].map(i=>`<span class="${i===t?"on":i<t?"off":""}">${i<2?"do "+L.c[i]:"viac"}<b>${L.h[i]} ⭐</b></span>`).join("")};ciel();
    el.querySelector(".pex").onclick=e=>{
      const b=e.target.closest("button");if(!b||b.classList.contains("up")||open.length===2)return;
      const z=cs[b.dataset.i];b.classList.add("up");b.textContent=z[0];b.setAttribute("aria-label",z[1]);sfx.tap();open.push([b,z]);
      if(open.length<2)return;moves++;const[a,c]=open;
      if(a[1]===c[1]){ok++;a[0].classList.add("ok");c[0].classList.add("ok");open=[];sfx.pop();
        if(ok===p)T=setTimeout(()=>{const R=rek(),old=R[L.k],t=pexStupen(L,moves);if(!old||moves<old){R[L.k]=moves;store.pex=R}
          win(`${["Výborná pamäť!","Pekne!","Všetko nájdené!"][t]} ${L.n} pexeso na ${pokusov(moves)}.`,L.h[t],old&&moves<old?`Nový rekord! Predtým ${pokusov(old)}.`:t?`Na ${L.h[0]} hviezd${L.h[0]<5?"y":""} treba najviac ${pokusov(L.c[0])}.`:"")},900)}
      else T=setTimeout(()=>{open.forEach(([b])=>{b.classList.remove("up");b.textContent="";b.setAttribute("aria-label","Kartička "+(+b.dataset.i+1))});open=[]},1000);
      ciel();
    };
  };
  el.innerHTML=`<p class="big">Aké ťažké pexeso?</p><div class="plev">${PEX.map((L,i)=>`<button type="button" data-p="${i}"><b>${L.n}</b><span>${L.p} ${L.p<5?"dvojice":"dvojíc"}, najviac ${L.h[0]} ⭐</span><small>${rek()[L.k]?`Rekord: ${pokusov(rek()[L.k])}`:`Skús to do ${L.c[0]} pokusov`}</small></button>`).join("")}</div>`;
  el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-p]");if(b)start(PEX[+b.dataset.p])};
  return()=>clearTimeout(T);
}}
];
