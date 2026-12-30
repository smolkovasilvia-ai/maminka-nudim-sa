/* Detské hry s Nudim. Každá dostane plochu (el), funkciu win() a vracia upratovanie. */
/* obrázok, zviera, čo robiť, krátky názov, pohyb z POHYBY (hybe.js); zvuk je v HLASY */
const ZV=[["🐻","Medveď","Choď po štyroch a hlasno mumli!","po štyroch","medved"],["🐸","Žaba","Skáč z drepu tak vysoko, ako vieš!","skok","zaba"],["🐍","Had","Plaz sa po bruchu a syč!","plazenie","plaz"],["🦩","Plameniak","Stoj na jednej nohe a nespadni!","jedna noha","noha"],["🐧","Tučniak","Kráčaj s nohami pri sebe a mávaj krídlami!","tučniačia chôdza","tucniak"],["🐘","Slon","Dupkaj a rukou urob chobot!","dupanie","slon"],["🦀","Krab","Choď bokom ako krab!","bokom","krab"],["🐱","Mačka","Natiahni sa a prejdi úplne potichu!","po špičkách","spicky"],["🐴","Kôň","Cválaj dookola a zaerdži!","cval","cval"],["🦅","Orol","Roztiahni krídla a leť po izbe!","let","kridla"]];
const FARBY=[["červené","#e5383b","#fff"],["modré","#2474d4","#fff"],["zelené","#2f9e4f","#fff"],["žlté","#ffd23f","#2b2140"],["oranžové","#ff8a1f","#2b2140"],["ružové","#ff8fb8","#2b2140"],["hnedé","#85522f","#fff"],["biele","#ffffff","#2b2140"],["čierne","#1b1b22","#fff"],["fialové","#7a4fd0","#fff"]];
/* obrázok, príkaz, pohyb z POHYBY (hybe.js), ktorý Nudi predvedie */
const POVELY=[["👃","Dotkni sa nosa!","nos"],["👏","Zatlieskaj trikrát!","tlesk"],["🦘","Skoč do výšky!","skok"],["🌀","Otoč sa dookola!","otoc"],["🦩","Stoj na jednej nohe!","noha"],["👋","Zamávaj!","mavaj"],["🐸","Urob drep!","drep"],["😋","Pohladkaj si brucho!","brucho"],["🦶","Dotkni sa prstov na nohách!","prsty"],["🦆","Zakývaj zadkom!","zadok"],["🤪","Urob smiešnu tvár!","tvar"],["😌","Zavri oči!","oci"],["🙌","Ruky hore!","hore"],["🤗","Objím sám seba!","objatie"],["😛","Vyplaz jazyk!","jazyk"],["🐻","Prejdi sa ako medveď!","medved"],["🦅","Mávaj rukami ako krídlami!","kridla"],["🐱","Natiahni sa ako mačka!","natiahni"],["🐘","Dupni päťkrát ako slon!","dupni"],["🤫","Buď ticho ako myška!","ticho"],["💪","Ukáž svaly!","svaly"],["🚂","Prejdi sa ako vláčik!","vlacik"],["🐍","Zasyč ako had!","syc"],["😂","Zasmej sa nahlas!","smiech"],["💃","Zatancuj!","tanec"],["🤖","Kráčaj ako robot!","robot"],["👂","Chyť sa za uši!","usi"],["🐧","Kráčaj ako tučniak!","tucniak"],["😘","Pošli niekomu pusu!","pusa"],["🦁","Zarev ako lev!","rev"],["🧍","Stoj rovno ako vojak!","vojak"]];
const tvar=(n,f)=>n===1?f[0]:n<5?f[1]:f[2];

/* bubliny: s, ds = veľkosť; U = úrovne: m = koľko praskať, t = trvanie letu, i = ako často pribúdajú, naraz = najviac na obrazovke, k = hojdanie v bodoch, z = zmenšenie,
   c = po koľkých sa mení farba, f = koľko farieb pláva, r = číselný rad, sk = ďalšie číslo treba uhádnuť, p = druhy príkladov */
const rada=(od,krok,n=10)=>Array.from({length:n},(_,i)=>od+i*krok);
const BUBL=[{n:"Všetky bubliny",p:"Od 1 roka",s:120,ds:36,w:"Všetky bubliny sú prasknuté!",U:[
  {n:"Pokojné bubliny",m:8,t:8.5,i:800,naraz:5},{n:"Bublín je viac",m:10,t:8,i:560,naraz:7},{n:"Bubliny sa hojdajú",m:10,t:7.5,i:560,naraz:7,k:22},{n:"Menšie a rýchlejšie",m:12,t:6.5,i:500,naraz:8,k:22,z:.8},{n:"Bublinová búrka",m:15,t:5.5,i:380,naraz:9,k:34,z:.75}]},
{n:"Len správnu farbu",p:"Od 3 rokov",s:88,ds:26,w:"Farby poznáš výborne!",U:[
  {n:"Tri farby",m:8,t:7.5,i:640,naraz:7,c:4,f:3},{n:"Päť farieb",m:10,t:6.8,i:560,naraz:8,c:5,f:5},{n:"Bubliny sa hojdajú",m:10,t:6.5,i:540,naraz:8,c:5,f:5,k:26},{n:"Rýchlejšie bubliny",m:12,t:5.4,i:460,naraz:9,c:4,f:5,k:26},{n:"Farba sa mení stále",m:12,t:5,i:420,naraz:9,c:3,f:5,k:36,z:.9}]},
{n:"Čísla po poradí",p:"Od 6 rokov",s:80,ds:14,w:"Všetky čísla po poradí!",U:[
  {n:"Od 1 do 10",m:10,t:6.5,i:540,naraz:6,r:()=>rada(1,1)},{n:"Od 11 do 20",m:10,t:6,i:500,naraz:6,k:18,r:()=>rada(11,1)},{n:"Odzadu od 10",m:10,t:6,i:480,naraz:6,k:26,r:()=>rada(10,-1)},{n:"Po dvoch, uhádni ďalšie",m:10,t:6,i:480,naraz:6,k:26,sk:1,r:()=>rada(2,2)},{n:"Po piatich, uhádni ďalšie",m:10,t:5.2,i:440,naraz:7,k:34,sk:1,r:()=>rada(5,5)}]},
{n:"Výsledky príkladov",p:"Od 9 rokov",s:80,ds:14,w:"Dvadsať príkladov, si počtár!",U:[
  {n:"Plus a mínus do 50",m:4,t:8,i:560,naraz:5,p:["+","-"],d:50},{n:"Plus a mínus do 100",m:4,t:7.5,i:540,naraz:6,k:18,p:["+","-"],d:100},{n:"Násobilka",m:4,t:7,i:520,naraz:6,k:24,p:["x"]},{n:"Delenie",m:4,t:6.5,i:500,naraz:6,k:30,p:[":"]},{n:"Dva kroky naraz",m:4,t:7,i:480,naraz:7,k:34,p:["x+"]}]}];
const BFARBY=[["červené",2,"82% 58%/.92)"],["modré",212,"85% 56%/.92)"],["zelené",130,"50% 45%/.92)"],["žlté",48,"100% 58%/.95)"],["fialové",272,"60% 60%/.92)"]];
/* pexeso: p = počet dvojíc, c = hranice pokusov, h = hviezdy (do prvej hranice, do druhej, viac) */
/* druhy obrázkov do pexesa, v každom 24; mix berie zo všetkých */
const PEXO=[["zviera","Zvieratká","🐶 pes,🐱 mačka,🐭 myš,🐰 zajac,🦊 líška,🐻 medveď,🐼 panda,🐨 koala,🐯 tiger,🦁 lev,🐮 krava,🐷 prasa,🐸 žaba,🐵 opica,🐔 sliepka,🐧 tučniak,🦉 sova,🐴 kôň,🦄 jednorožec,🐘 slon,🦒 žirafa,🐢 korytnačka,🐍 had,🦔 ježko"],
["jedlo","Dobroty","🍎 jablko,🍌 banán,🍓 jahoda,🍇 hrozno,🍉 melón,🍍 ananás,🍒 čerešne,🥝 kivi,🥕 mrkva,🌽 kukurica,🥦 brokolica,🍕 pizza,🍔 hamburger,🍟 hranolky,🥨 praclík,🧀 syr,🍦 zmrzlina,🍩 šiška,🍪 sušienka,🍭 lízatko,🎂 torta,🍿 pukance,🥞 lievance,🍝 špagety"],
["stroje","Autá a stroje","🚗 auto,🚒 hasiči,🚓 polícia,🚑 sanitka,🚌 autobus,🚜 traktor,🚂 vlak,🏎️ formula,🚁 vrtuľník,✈️ lietadlo,🚀 raketa,⛵ plachetnica,🚢 loď,🚲 bicykel,🛴 kolobežka,🛵 skúter,🛸 lietajúci tanier,🚚 nákladiak,🚤 čln,🚠 lanovka,🎈 balón,🚦 semafor,⚓ kotva,🛶 kanoe"],
["more","More","🐳 veľryba,🐬 delfín,🐙 chobotnica,🦀 krab,🐠 rybka,🦈 žralok,🐡 štvorzubec,🐚 mušľa,🦐 kreveta,🦞 homár,🦭 tuleň,🦑 kalamár,🏝️ ostrov,🌊 vlna,⛱️ slnečník,🤿 potápačská maska,🩱 plavky,🕶️ okuliare,🧜‍♀️ morská panna,🏴‍☠️ pirátska vlajka,🧭 kompas,🗺️ mapa,🎣 udica,🏄 surfista"],
["priroda","Príroda","🌈 dúha,☀️ slnko,🌙 mesiac,⭐ hviezda,⛄ snehuliak,❄️ vločka,⚡ blesk,☁️ oblak,🔥 oheň,🌵 kaktus,🌲 smrek,🌴 palma,🌻 slnečnica,🌹 ruža,🌷 tulipán,🍄 huba,🍀 štvorlístok,🍁 list,🐝 včela,🦋 motýľ,🐞 lienka,🐌 slimák,🐛 húsenica,🌋 sopka"],
["hracky","Hračky a šport","⚽ futbal,🏀 basketbal,🎾 tenis,🏈 rugby,🎳 kolky,🛹 skejt,⛸️ korčule,🥊 rukavica,🪁 šarkan,🪀 jojo,🧸 macko,🎲 kocka,🧩 puzzle,🎨 farby,🎸 gitara,🥁 bubon,🎺 trúbka,🎹 klavír,🎯 terč,🏆 pohár,🎁 darček,🤖 robot,🎠 kolotoč,🪆 matrioška"],
["carovne","Čarovné","👻 duch,🎃 tekvica,🐲 drak,🧚 víla,🧙 čarodejník,👑 koruna,🏰 hrad,💎 diamant,🔮 veštecká guľa,🪄 čarovný prútik,👽 mimozemšťan,👾 príšerka,🦖 tyranosaurus,🦕 dlhokrký dinosaurus,🧞 džin,🧛 upír,🦇 netopier,🕷️ pavúk,🗝️ kľúč,📜 zvitok,🎩 klobúk,🦸 superhrdina,🕯️ sviečka,🧪 elixír"]
].map(([k,n,t])=>({k,n,o:t.split(",").map(x=>{const i=x.indexOf(" ");return [x.slice(0,i),x.slice(i+1)]})}));
PEXO.unshift({k:"mix",n:"Zo všetkého",e:"🎲",o:PEXO.flatMap(x=>x.o)});
/* obrázky, ktoré boli naposledy, sa vynechajú, aby každá hra vyzerala inak */
function pexObrazky(K,n){const N=Array.isArray(store.pexv)?store.pexv:[],nove=shuffle(K.o.filter(x=>!N.includes(x[0]))).slice(0,n);store.pexv=[...nove.map(x=>x[0]),...N].slice(0,12);save();return nove}
const PEX=[{k:"l",n:"Ľahké",p:4,c:[7,10],h:[3,2,1]},{k:"s",n:"Stredné",p:6,c:[11,15],h:[4,3,2]},{k:"t",n:"Ťažké",p:10,c:[21,30],h:[5,4,3]}];
const pexStupen=(L,m)=>m<=L.c[0]?0:m<=L.c[1]?1:2;
const pokusov=n=>n+(n===1?" pokus":n<5?" pokusy":" pokusov");
const HRY=[
{k:"bubliny",n:"Bubliny",v:"pre všetky vekové kategórie",od:1,c:"#a9d8ff",e:"🫧",run(el,win){
  let t=0,ts=0,T=[];const po=(f,ms)=>T.push(setTimeout(f,ms)),stoj=()=>{clearInterval(t);clearInterval(ts);T.splice(0).forEach(clearTimeout)};
  const hraj=L=>{
    const B=BUBL[L];let ur=0,zle=0;overBack=()=>playGame(HRY.find(h=>h.k==="bubliny"));
    const hviezdy=n=>Math.min(L+1,n)+(n===B.U.length?1+(L&&!zle?1:0):0);
    const koniec=n=>win(n===B.U.length?B.w:`Zvládnuté úrovne: ${n} z ${B.U.length}!`,hviezdy(n),n<B.U.length?"Keď prejdeš všetky úrovne, hviezd bude viac.":L?zle?`Červené bodíky: ${zle}. Bez nich je hviezda navyše.`:"Ani jeden červený bodík! Hviezda navyše.":"");
    const uroven=()=>{
      stoj();const U=B.U[ur],R=U.r?U.r():null,FF=shuffle(BFARBY).slice(0,U.f||5);let n=0,ciel=null,vys=0,X=null,pauza=false;const von=()=>[...el.querySelectorAll(".bub:not(.popd):not(.spec)")];
      el.classList.add("sea");el.classList.remove("pauza");el.style.setProperty("--hl",ur);el.style.removeProperty("--cf");
      el.innerHTML=`<div class="bhead"><p class="bur">Úroveň ${ur+1} z ${B.U.length}: ${U.n}</p><p class="big" id="gq" aria-live="polite"></p><p class="bcnt"><b id="gc"></b><span id="gz"></span></p></div>`;
      const bodky=()=>{$("gz").innerHTML="<i></i>".repeat(Math.min(zle,10));$("gz").setAttribute("role","img");$("gz").setAttribute("aria-label","Červené bodíky: "+zle)};if(zle)bodky();
      const priklad=()=>{const k=U.p[rnd(U.p.length)],a=2+rnd(8),b=2+rnd(8);
        if(k==="x"){vys=a*b;return `${a} × ${b}`}if(k===":"){vys=a;return `${a*b} : ${b}`}
        if(k==="x+"){const c=2+rnd(9);if(rnd(2)&&a*b-c>1){vys=a*b-c;return `${a} × ${b} − ${c}`}vys=a*b+c;return `${a} × ${b} + ${c}`}
        const c=11+rnd(U.d-30),d=3+rnd(Math.min(27,U.d-c-3));if(k==="+"){vys=c+d;return `${c} + ${d}`}vys=c;return `${c+d} − ${d}`};
      /* nová farba: bubliny na chvíľu zastanú, farba vyskočí cez celú obrazovku a potom ostane hore aj po okrajoch */
      const nova=prva=>{const f=`hsl(${ciel[1]} ${ciel[2].replace(/\/.*\)/,")")}`,tm=["žlté","zelené"].includes(ciel[0])?"#2b2140":"#fff";pauza=true;el.classList.add("pauza","farba");el.style.setProperty("--cf",f);el.style.setProperty("--ct",tm);
        const d=document.createElement("div");d.className="bnova";d.innerHTML=`<div><small>${prva?"Praskaj":"Pozor, zmena! Teraz"}</small>${ciel[0]}!</div>`;el.append(d);
        [523,784,1047].forEach((x,i)=>tone(x,i*.1,.25,"triangle",.17));po(()=>{d.remove();el.classList.remove("pauza");pauza=false},prva?1300:1700)};
      const uloha=()=>{
        if(L===0)$("gq").textContent="Praskni bubliny!";
        if(L===1&&n%U.c===0){let c;do c=FF[rnd(FF.length)];while(c===ciel);ciel=c;$("gq").textContent=`Praskaj ${c[0]}!`;nova(!n)}
        if(L===2)$("gq").textContent=U.sk&&n>1?`${R[n-2]}, ${R[n-1]}, ?`:`Praskni číslo ${R[n]}!`;
        if(L===3){$("gq").textContent=priklad()+" = ?";von().forEach(b=>b.remove());X=null}
        $("gc").textContent=`${n} z ${U.m}`};
      const dobra=b=>L===0||(L===1?b.dataset.v===ciel[0]:L===2?+b.dataset.v===R[n]:+b.dataset.v===vys);
      /* bublina praskne tam, kde práve je */
      const praskni=b=>{const c=getComputedStyle(b);b.style.transform=c.transform;b.style.translate=c.translate;b.classList.add("popd");setTimeout(()=>b.remove(),180)};
      const umiestni=(b,s,f,t)=>{const W=el.clientWidth||360,k=Math.min(U.k||0,(W-s)/4),od=k+6,sir=Math.max(1,W-s-2*od);let x,i=0;
        /* vodorovne čo najďalej od poslednej, aby sa neprekrývali */
        do x=od+Math.random()*sir;while(X!==null&&Math.abs(x-X)<W*.22&&++i<20);X=x;
        b.style.cssText=`width:${s}px;height:${s}px;left:${x}px;--f:${f};--k:${rnd(2)?k:-k}px;animation-duration:${t}s,${1+Math.random()*.7}s`;b.onanimationend=e=>{if(e.animationName==="rise")b.remove()}};
      const add=()=>{
        const V=von();if(pauza||n>=U.m||V.length>=U.naraz)return;
        const b=document.createElement("button"),s=Math.round((B.s+rnd(B.ds))*(U.z||1));b.type="button";b.className="bub"+(L?" plna":"")+(U.k?" hojd":"");let v="Bublina",f=rnd(360)+" 90% 82%/.55)";
        if(L===1){const c=!V.some(dobra)||Math.random()<.4?ciel:FF[rnd(FF.length)];v=c[0];f=c[1]+" "+c[2]}
        if(L===2){const m=V.map(x=>+x.dataset.v),d=R[n];let w=R.slice(n,n+5);if(U.sk)w=[d,d-1,d+1,d+2,R[n+1]||d+3];w=w.filter(x=>x>0&&!m.includes(x));if(!w.length)return;v=!m.includes(d)&&(V.length>1||Math.random()<.5)?d:w[rnd(w.length)]}
        if(L===3){const m=V.map(x=>+x.dataset.v);if(!m.includes(vys)&&(V.length>1||Math.random()<.5))v=vys;else{do v=Math.max(1,vys+[-10,-3,-2,-1,1,2,3,10][rnd(8)]);while(v===vys);if(m.includes(v))return}}
        if(L>1)b.textContent=v;b.dataset.v=v;b.setAttribute("aria-label",v);umiestni(b,s,`hsl(${f}`,U.t+Math.random()*2);
        const pop=b.pop=()=>{if(pauza||b.dataset.x||n>=U.m)return;
          b.dataset.x=1;
          /* nesprávna bublina praskne tiež, ale dá červený bodík */
          if(!dobra(b)){zle++;sfx.no();b.classList.add("zla");praskni(b);bodky();return}
          sfx.pop();praskni(b);n++;
          if(n===U.m){$("gc").textContent=`${n} z ${U.m}`;clearInterval(t);clearInterval(ts);return po(hotova,350)}
          uloha();if(L===3){add();add()}};
        b.onpointerdown=pop;b.onclick=pop;el.append(b);
      };
      /* občas pripláva niečo zvláštne: dúhová bublina praskne všetky správne naraz, z rybacej vypláva zvieratko; nikdy sa za ne nič neberie */
      let sp=0;const zvlastna=()=>{
        if(pauza||n>=U.m||el.querySelector(".spec"))return;const duha=L<2&&sp++%2===0,b=document.createElement("button"),s=L?96:130;b.type="button";b.className="bub spec "+(duha?"duha":"ryba");
        const z=["🐠","🐙","🐢","🦀","🐬"][rnd(5)];b.textContent=duha?"":z;b.setAttribute("aria-label",duha?"Dúhová bublina":"Bublina s prekvapením");umiestni(b,s,"#ffffff55",U.t+1);
        const pop=()=>{if(pauza||b.dataset.x)return;b.dataset.x=1;const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;spark(x,y,18);praskni(b);
          if(duha){sfx.magic();von().forEach((q,i)=>po(()=>{if(pauza||!q.isConnected||q.dataset.x||n>=U.m)return;if(dobra(q))q.pop();else{q.dataset.x=1;praskni(q)}},i*90))}
          else{sfx.jej();if(!calmMotion()){const f=document.createElement("span");f.className="prelet";f.textContent=z;f.style.cssText=`left:${x}px;top:${y}px;font-size:70px`;document.body.append(f);f.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-50%) translate(-70px,-50px) rotate(-12deg)"},{transform:"translate(-50%,-50%) translate(110vw,-120px)"}],{duration:1500,easing:"ease-in"}).onfinish=()=>f.remove();setTimeout(()=>f.remove(),1700)}}};
        b.onpointerdown=pop;b.onclick=pop;el.append(b)};
      ts=setInterval(zvlastna,6500);uloha();t=setInterval(add,U.i);add();add();
    };
    /* medzi úrovňami: pokračovať, alebo si hviezdy zobrať hneď */
    const hotova=()=>{
      stoj();ur++;if(ur===B.U.length)return koniec(ur);
      el.classList.remove("farba","pauza");const h=hviezdy(ur);
      el.innerHTML=`<div class="gn" id="gn"></div><p class="big">Úroveň ${ur} hotová!</p><div class="bkro" role="img" aria-label="${ur} z ${B.U.length}">${B.U.map((_,i)=>`<i class="${i<ur?"on":""}">${i<ur?"★":i+1}</i>`).join("")}</div><p class="bdal"><small>Ďalej ťa čaká</small>${B.U[ur].n}</p><button type="button" class="cta" id="bd">Ďalšia úroveň</button><button type="button" class="act" id="bk">Skončiť a zobrať ${h} ⭐</button>`;
      mountNudi($("gn"),store.wear);mood($("gn"),"dance",2500);sfx.win();
      /* chvíľu počká, aby rýchle ťukanie po bublinách nestlačilo tlačidlo */
      el.querySelectorAll("button").forEach(b=>{b.disabled=true;po(()=>b.disabled=false,700)});
      $("bd").onclick=uroven;$("bk").onclick=()=>koniec(ur)};
    uroven();
  };
  const deti=store.kids.map(k=>[menoD(k),k.age<3?0:k.age<6?1:k.age<9?2:3]);
  el.innerHTML=`<p class="big">Čo budeme praskať?</p><div class="plev">${BUBL.map((U,i)=>{const d=deti.filter(x=>x[1]===i).map(x=>esc(x[0])).join(", ");return `<button type="button" data-l="${i}" ><b>${U.n}</b><span>${U.p}, 5 úrovní, najviac ${i?i+3:2} ⭐</span>${d?`<small class="kto">${d}</small>`:""}</button>`}).join("")}</div>`;
  el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  return()=>{stoj();el.classList.remove("sea","farba","pauza")};
}},
{k:"zamrzni",n:"Tancuj a zamrzni",v:"od 2 rokov",c:"#c7b8f5",e:"🎵",run(el,win){
  let r=0,mus=0,T=0,step=0,P=null,L=[],K=0;
  /* t = dĺžka doby, w = farba tónu, m = melódia, d = ako k tomu tancuje Nudi */
  const PES=[{n:"Rýchla pesnička!",t:165,w:"triangle",v:.15,m:[262,330,392,440,392,330,294,349,440,523,440,349,392,494,587,494],d:".6s"},
    {n:"Pomalá pesnička…",t:330,w:"sine",v:.2,m:[392,0,330,0,349,392,330,0,294,0,349,0,330,294,262,0],d:"1.5s"},
    {n:"Smiešna pesnička!",t:205,w:"square",v:.05,m:[196,392,185,370,196,392,247,0,220,440,208,415,220,196,165,0],d:".9s",s:1}];
  el.innerHTML=`<p class="big" id="gq">Keď hrá hudba, tancuj. Keď stíchne, zamrzni!</p><div class="ladw"><div class="gn" id="gn"></div></div><button type="button" class="cta" id="gs">Hudba!</button><div class="dots" id="gd"></div>`;
  mountNudi($("gn"),store.wear);
  const dots=()=>$("gd").innerHTML=Array.from({length:5},(_,k)=>`<i class="d ${k<r?"on":""}"></i>`).join("");dots();
  const beat=()=>{const f=P.m[step%16];if(f)tone(f,0,P.t/900,P.w,P.v,P.s&&step%4===3?f*1.6:0);if(step%4===0)tone(110,0,.18,"sine",.28,55);if(step%4===2)noise(.05,.16,4500);step++};
  const dance=()=>{if(!L.length)L=shuffle(PES);if(L[L.length-1]===P)L.reverse();P=L.pop();step=0;el.classList.remove("ice");$("gq").textContent=P.n;$("gn").style.setProperty("--dt",P.d);mood($("gn"),"dance");mus=setInterval(beat,P.t);T=setTimeout(freeze,3800+rnd(4500))};
  const freeze=()=>{clearInterval(mus);el.classList.add("ice");$("gq").textContent="Zamrzni!";mood($("gn"),"freeze");sfx.stop();T=setTimeout(lad,3000)};
  /* Nudi ostal v ľade: vyťukať ho treba štyrikrát, inak sa po chvíli roztopí sám */
  const lad=()=>{K=0;$("gq").textContent="‹Nudi primrzol¦Nudinka primrzla›! Vyťukaj ‹ho¦ju› z ľadu!";const b=document.createElement("button");b.type="button";b.className="kocka";b.setAttribute("aria-label","Rozbiť ľad");b.innerHTML=LAD(0);el.querySelector(".ladw").append(b);b.onclick=()=>{K++;sfx.sklo();const q=b.getBoundingClientRect();spark(q.left+q.width/2,q.top+q.height/2,8);if(K>=4)return von();b.innerHTML=LAD(K);b.classList.remove("nie");void b.offsetWidth;b.classList.add("nie")};T=setTimeout(von,9000)};
  const LAD=k=>`<svg viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M22 14L176 8l16 172-172 12z" fill="#d9f4ffb0" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M40 34l34-4M38 56l16-2M160 150l-4 24" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g fill="none" stroke="#2474d4" stroke-width="3" stroke-linejoin="round">${["","M100 8l-14 40 22 20-12 34","M192 90l-44 8-14 24-40-6M96 102l-30 26 8 32","M20 130l40-10 14 24M108 68l40-22M74 160l-10 32"].slice(1,k+1).map(d=>`<path d="${d}"/>`).join("")}</g></svg>`;
  const von=()=>{clearTimeout(T);const b=el.querySelector(".kocka");if(b){const q=b.getBoundingClientRect();skrupiny(q.left+q.width/2,q.top+q.height/2,["#d9f4ff","#8fd8ff"]);b.remove()}el.classList.remove("ice");r++;dots();sfx.sklo();mood($("gn"),"jump",700);$("gq").textContent="Hurá, som voľný!";T=setTimeout(()=>r===5?win("Ty si majster zamŕzania!"):dance(),1100)};
  $("gs").onclick=()=>{ac();$("gs").remove();dance()};
  return()=>{clearInterval(mus);clearTimeout(T);el.classList.remove("ice")};
}},
/* skry: hra sa neponúka; kto má za ňu odznak, tomu ostáva */
{k:"kaze",skry:1,n:"‹Nudiho¦Nudinkine› príkazy",v:"od 2 rokov",c:"#ffd23f",e:"📣",run(el,win){
  const cmds=shuffle(POVELY).slice(0,10);let i=0,T=0,stopC=()=>{};
  const go=()=>{
    const [pic,c,k]=cmds[i];stopC();
    el.innerHTML=`<p>Príkaz ${i+1} z ${cmds.length}</p><div class="cvikw" id="gc"></div><p class="big">${esc(c)} <span aria-hidden="true">${pic}</span></p><p class="ktip">Rob to, čo ‹Nudi¦Nudinka›!</p><button type="button" class="cta kzel" id="gs">Splnené!</button><button type="button" class="act" id="gi">Iný príkaz</button>`;
    stopC=cvik($("gc"),k);babble(6);
    $("gi").onclick=()=>{const L=POVELY.filter(x=>!cmds.includes(x));cmds[i]=L[rnd(L.length)];go()};
    $("gs").onclick=()=>{$("gs").disabled=$("gi").disabled=true;const r=$("gs").getBoundingClientRect();spark(r.left+r.width/2,r.top,18);sfx.magic();stopC();stopC=cvik($("gc"),"tanec");T=setTimeout(()=>++i===cmds.length?win("Všetky príkazy splnené!"):go(),1100)};
  };
  el.innerHTML=`<div class="gn" id="gn"></div><p class="big">‹Nudi¦Nudinka› rozkazuje, ty plníš!</p><button type="button" class="cta" id="gz">Začať!</button>`;
  mountNudi($("gn"),store.wear);$("gz").onclick=()=>{ac();go()};
  return()=>{clearTimeout(T);stopC()};
}},
{k:"farby",n:"Lovec farieb",v:"od 2 rokov",c:"#9fe3cc",e:"🎨",run(el,win){
  /* každá farba príde raz, v náhodnom poradí, a vyfarbí svoj pás dúhy */
  let i=0,T=0;const t0=Date.now(),fs=shuffle(FARBY),PAS=["červené","oranžové","žlté","zelené","modré","fialové","ružové","hnedé","čierne","biele"];
  const obluk=(k,c,t="")=>{const r=150-k*11;return `<path d="M${160-r} 162a${r} ${r} 0 01${2*r} 0" fill="none" stroke="${c}" stroke-width="${t?11:9}" ${t}/>`};
  el.innerHTML=`<p class="big" id="gq"></p><svg class="duhaw" viewBox="0 0 320 182" role="img" aria-label="Dúha"><rect width="320" height="182" rx="30" fill="#e3f5ff"/>${PAS.map((_,k)=>obluk(k,"#c3d3e2")).join("")}<g id="gp"></g><g fill="#fff" stroke="#c3d3e2" stroke-width="2"><path d="M4 172a16 16 0 014-31 20 20 0 0138-6 18 18 0 0124 14 13 13 0 01-2 23z"/><path d="M252 172a14 14 0 01-2-23 18 18 0 0124-14 20 20 0 0138 6 16 16 0 014 31z"/></g></svg><p id="gt">Pobehni, dotkni sa toho a vráť sa.</p><button type="button" class="cta" id="gs">Mám to!</button><p class="cnt2" id="gd"></p>`;
  const next=()=>{const f=fs[i];el.style.background=f[1];el.style.color=f[2];$("gq").innerHTML=`<small>Nájdi niečo</small>${f[0]}`;$("gd").textContent=`${i} z ${fs.length}`;$("gs").disabled=false};
  $("gs").onclick=()=>{const f=fs[i],k=PAS.indexOf(f[0]),N=[262,294,330,349,392,440,494,523,587,659];$("gs").disabled=true;i++;$("gd").textContent=`${i} z ${fs.length}`;
    $("gp").insertAdjacentHTML("beforeend",(f[0]==="biele"?obluk(k,"#8fa6ba",'class="pas" pathLength="1"').replace('stroke-width="11"','stroke-width="13"'):"")+obluk(k,f[1],'class="pas" pathLength="1"'));
    [0,1,2].forEach(q=>tone(N[i-1]*[1,1.25,1.5][q],q*.1,.35,"triangle",.16));
    T=setTimeout(()=>{if(i<fs.length)return next();el.style.background="#8fdcff";el.style.color="#2b2140";$("gq").textContent="Dúha je hotová!";$("gt").textContent="";$("gs").hidden=true;sfx.magic();const r=el.querySelector(".duhaw").getBoundingClientRect();for(let q=0;q<5;q++)spark(r.left+r.width*(q+.5)/5,r.top+r.height/2,8);
      const s=Math.round((Date.now()-t0)/1000);T=setTimeout(()=>win(`Celá dúha! ${fs.length} farieb za ${s>=60?Math.floor(s/60)+" min ":""}${s%60} s!`),1900)},1000)};
  next();return()=>{clearTimeout(T);el.style.background=el.style.color=""};
}},
{k:"kocka",n:"Kocka zvierat",v:"od 2 rokov",c:"#ffd23f",e:"🎲",run(el,win){
  let n=0,busy=0,t=0,last=-1,stopC=()=>{};
  el.innerHTML=`<p class="big" id="gq">Hoď kockou!</p><button type="button" class="die" id="gs" aria-label="Hodiť kockou">🎲</button><div class="cvikw" id="gc" hidden></div><p id="gp">Ťukni na kocku.</p><div class="dots" id="gd"></div>`;
  const dots=()=>$("gd").innerHTML=Array.from({length:6},(_,k)=>`<i class="d ${k<n?"on":""}"></i>`).join("");dots();
  $("gs").onclick=()=>{
    if(busy)return;if(n===6)return win("Prešla tu celá zoo!");
    busy=1;stopC();$("gc").hidden=true;$("gs").classList.remove("mala");$("gs").classList.add("roll");let c=0;
    t=setInterval(()=>{$("gs").textContent=ZV[rnd(ZV.length)][0];sfx.tick();if(++c<12)return;
      clearInterval(t);let z;do z=rnd(ZV.length);while(z===last);last=z;const a=ZV[z];
      $("gs").classList.remove("roll");$("gs").textContent=a[0];$("gq").textContent=a[1]+"!";$("gp").textContent=a[2];$("gs").classList.add("mala");$("gc").hidden=false;stopC=cvik($("gc"),a[4]);zahrajZvuk(HLASY[a[1]]);n++;dots();busy=0;
      if(n===6)$("gp").textContent+=" Potom ťukni ešte raz.";
    },80);
  };
  return()=>{clearInterval(t);stopC()};
}},
{k:"pexeso",n:"Pexeso",v:"od 3 rokov",c:"#ff9f8e",e:"🃏",run(el,win){
  let T=0;const druh=()=>PEXO.find(x=>x.k===store.pexk)||PEXO[0],rek=()=>store.pex&&typeof store.pex==="object"?store.pex:{};
  const start=L=>{
    const zv=druh().k==="zvuky",rk=(zv?"z":"")+L.k,p=L.p,cs=shuffle(pexObrazky(druh(),p).flatMap(z=>[z,z]));let open=[],ok=0,moves=0;
    el.innerHTML=`<div class="phead"><b>${L.n}</b><span aria-live="polite">Pokusy: <b id="pp">0</b></span></div><div class="pciel" id="pc"></div><div class="pex" style="--c:${p===6?3:4}">${cs.map((z,i)=>`<button type="button" data-i="${i}" aria-label="Kartička ${i+1}"></button>`).join("")}</div>`;
    /* ktorá odmena je ešte v hre: počíta sa aj pokus, ktorý práve prebieha */
    const ciel=()=>{const t=pexStupen(L,moves+(ok<p?1:0));$("pp").textContent=moves;$("pc").innerHTML=[0,1,2].map(i=>`<span class="${i===t?"on":i<t?"off":""}">${i<2?"do "+L.c[i]:"viac"}<b>${L.h[i]} ⭐</b></span>`).join("")};ciel();
    el.querySelector(".pex").onclick=e=>{
      const b=e.target.closest("button");if(!b||b.classList.contains("up")||open.length===2)return;
      const z=cs[b.dataset.i];b.classList.add("up");b.textContent=zv?"🔊":z[0];b.setAttribute("aria-label",zv?"Zvuk":z[1]);if(zv)zahrajZvuk((n,t)=>zahraj(n,t,z[2]));else sfx.tap();open.push([b,z]);
      if(open.length<2)return;moves++;const[a,c]=open;
      if(a[1]===c[1]){ok++;for(const q of[a,c]){q[0].innerHTML=q[1][0];q[0].setAttribute("aria-label",q[1][1]);q[0].classList.add("ok")}open=[];if(!zv)sfx.pop();[659,880].forEach((f,i)=>tone(f,.1+i*.12,.25,"triangle",.14));
        if(ok===p)T=setTimeout(()=>{const R=rek(),old=R[rk],t=pexStupen(L,moves);if(!old||moves<old){R[rk]=moves;store.pex=R}
          win(`${["Výborná pamäť!","Pekne!","Všetko nájdené!"][t]} ${L.n} pexeso na ${pokusov(moves)}.`,L.h[t],old&&moves<old?`Nový rekord! Predtým ${pokusov(old)}.`:t?`Na ${L.h[0]} hviezd${L.h[0]<5?"y":""} treba najviac ${pokusov(L.c[0])}.`:"")},1500)}
      else T=setTimeout(()=>{open.forEach(([b])=>{b.classList.remove("up");b.textContent="";b.setAttribute("aria-label","Kartička "+(+b.dataset.i+1))});open=[]},zv?1600:1000);
      ciel();
    };
  };
  el.innerHTML=`<p class="big">Vyber si obrázky</p><div class="pdr">${PEXO.map(x=>`<button type="button" data-o="${x.k}" aria-pressed="${x===druh()}"><span aria-hidden="true">${x.e||x.o[0][0]}</span>${x.n}</button>`).join("")}</div><button type="button" class="act" id="gz" hidden>Zvuky sú vypnuté. Zapnúť</button><p class="pot">Ťukni na úroveň a hráš!</p><div class="plev">${PEX.map((L,i)=>`<button type="button" data-p="${i}"><b>${L.n}</b><span>${L.p} ${L.p<5?"dvojice":"dvojíc"}, najviac ${L.h[0]} ⭐</span><small>${rek()[L.k]?`Rekord: ${pokusov(rek()[L.k])}`:`Skús to do ${L.c[0]} pokusov`}</small></button>`).join("")}</div>`;
  el.querySelector(".pdr").onclick=e=>{const b=e.target.closest("[data-o]");if(!b)return;store.pexk=b.dataset.o;save();sfx.tap();zvuky();el.querySelectorAll("[data-o]").forEach(x=>x.setAttribute("aria-pressed",x===b))};
  el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-p]");if(b)start(PEX[+b.dataset.p])};
  /* zvukové pexeso potrebuje zapnutý zvuk a má vlastné rekordy */
  const zvuky=()=>{const z=druh().k==="zvuky";$("gz").hidden=!z||snd.on;el.querySelectorAll("[data-p]").forEach(b=>{const L=PEX[+b.dataset.p],r=rek()[(z?"z":"")+L.k];b.querySelector("small").textContent=r?`Rekord: ${pokusov(r)}`:`Skús to do ${L.c[0]} pokusov`})};
  $("gz").onclick=()=>{snd.on=store.sound=true;save();$("gz").hidden=true;sfx.pop()};zvuky();
  return()=>clearTimeout(T);
}}
];
