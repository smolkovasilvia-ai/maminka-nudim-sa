/* Meno, mesto, zviera, vec: jeden mobil pre všetkých. Nahlas s nápovedami pre menších, na papier s časom a bodmi pre školákov.
   Každé písmeno: mená | mestá (mesto=nápoveda) | zvieratá | veci (obrázok a slovo). Slová sa začínajú presne týmto písmenom. */
const MMZV=Object.fromEntries(`A Adam,Anna,Andrej,Alica,Agáta|Atény=hlavné mesto Grécka,Amsterdam=hlavné mesto Holandska plné bicyklov,Ankara=hlavné mesto Turecka|🐊 aligátor,🐍 anakonda,🦜 andulka,🦌 antilopa|🚗 auto,🚌 autobus,🗺️ atlas,🍍 ananás
B Boris,Barbora,Beáta,Branislav,Bruno|Bratislava=hlavné mesto Slovenska,Banská Bystrica=mesto s Námestím SNP,Brezno=mesto na Horehroní,Budapešť=hlavné mesto Maďarska,Berlín=hlavné mesto Nemecka|🐏 baran,🐂 býk,🦋 babôčka|🎈 balón,🚲 bicykel,🥁 bubon,🍌 banán
C Cyril,Cecília,Ctibor|Cannes=francúzske mesto, kde býva filmový festival,Cardiff=hlavné mesto Walesu|🦗 cvrček,🐐 cap|🍬 cukrík,✏️ ceruzka,🍋 citrón,🧅 cibuľa
D Daniel,Dominik,Dorota,Diana,Dávid|Dunajská Streda=mesto na juhu Slovenska,Dolný Kubín=mesto na Orave,Detva=mesto pod Poľanou, známe folklórom,Dublin=hlavné mesto Írska|🐬 delfín,🐗 diviak,🦕 dinosaurus|☂️ dáždnik,🚪 dvere,🎁 darček,🏠 dom
E Ema,Eva,Erik,Emil,Eliška|Edinburgh=hlavné mesto Škótska,Eindhoven=mesto v Holandsku|🐦 emu,🐕 eskimácky pes|🚋 električka,📚 encyklopédia,📧 e-mail
F Filip,František,Filoména,Félix|Fiľakovo=mesto s hradom na juhu Slovenska,Florencia=mesto v Taliansku,Frankfurt=mesto v Nemecku|🦊 fenek,🐾 fretka|🖍️ farbička,💨 fén,📷 fotoaparát,⚽ futbalová lopta
G Gabriel,Gabriela,Gregor,Gréta|Galanta=mesto na západnom Slovensku,Gelnica=banícke mesto na Spiši,Glasgow=veľké mesto v Škótsku|🦍 gorila,🐆 gepard,🦎 gekón|🎸 gitara,🌍 glóbus,🔘 gombík,🎱 guľa
H Hana,Hugo,Helena,Henrich|Humenné=mesto na východe Slovenska,Hlohovec=mesto so zámkom pri Váhu,Handlová=banícke mesto,Helsinki=hlavné mesto Fínska|🐍 had,🦛 hroch,🕊️ holub,🐛 húsenica|🕰️ hodiny,🧸 hračka,🍐 hruška,🍲 hrniec
I Ivan,Ivana,Igor,Iveta,Izabela|Ilava=mesto na Považí,Istanbul=najväčšie mesto v Turecku,Innsbruck=mesto v rakúskych Alpách|🐦 ibis,🦌 impala|🧵 ihla,🛍️ igelitka,🛏️ izba
J Jakub,Jana,Ján,Júlia,Jozef|Jelšava=mesto na Gemeri,Jeruzalem=staré mesto v Izraeli|🦌 jeleň,🦔 jež,🦎 jašterica,🐑 jahňa|🍎 jablko,🍓 jahoda,🪀 jojo,🥛 jogurt
K Katarína,Karol,Klára,Kristián,Kamil|Košice=druhé najväčšie mesto Slovenska,Komárno=mesto pri Dunaji,Kežmarok=mesto s hradom pod Tatrami,Krakov=staré mesto v Poľsku|🐄 krava,🐴 kôň,🐐 koza,🐊 krokodíl|🔑 kľúč,📖 kniha,🥧 koláč,🔨 kladivo
L Lucia,Lukáš,Laura,Lenka,Leo|Levoča=mesto s obrovským dreveným oltárom,Levice=mesto na juhu Slovenska,Liptovský Mikuláš=mesto pri Liptovskej Mare,Londýn=hlavné mesto Anglicka|🦁 lev,🦊 líška,🐞 lienka,🦙 lama|💡 lampa,🚢 loď,⚽ lopta,🥄 lyžica
M Martin,Mária,Matej,Michal,Monika|Martin=mesto v Turci, má rovnaké meno ako chlapec,Michalovce=mesto pri Zemplínskej šírave,Malacky=mesto na Záhorí,Madrid=hlavné mesto Španielska|🐻 medveď,🐱 mačka,🐭 myš,🦋 motýľ|📱 mobil,🧼 mydlo,🧹 metla,🥕 mrkva
N Nina,Natália,Norbert,Nela|Nitra=mesto s hradom, volá sa ako rieka,Nové Zámky=mesto na juhu Slovenska,Námestovo=mesto pri Oravskej priehrade,New York=mesto so Sochou slobody|🦇 netopier,🦏 nosorožec|✂️ nožnice,👖 nohavice,📰 noviny
O Oliver,Oto,Olívia,Ondrej|Oslo=hlavné mesto Nórska,Ostrava=mesto v Česku,Oxford=mesto so slávnou univerzitou|🐒 opica,🦅 orol,🐑 ovca|👓 okuliare,🖼️ obraz,🌰 oriešok,✉️ obálka
P Peter,Patrícia,Pavol,Paula,Petra|Prešov=tretie najväčšie mesto Slovenska,Poprad=mesto pod Tatrami,Piešťany=mesto s kúpeľmi,Praha=hlavné mesto Česka,Paríž=mesto s Eiffelovou vežou|🐶 pes,🕷️ pavúk,🦜 papagáj,🐷 prasa|🖊️ pero,🛏️ posteľ,🧦 ponožka,🍕 pizza
R Richard,Róbert,Renáta,Romana|Ružomberok=mesto na Liptove,Rožňava=mesto na Gemeri,Revúca=mesto s prvým slovenským gymnáziom,Rím=hlavné mesto Talianska|🐟 ryba,🦞 rak,🐸 rosnička|🚀 raketa,🧤 rukavica,📻 rádio,🤖 robot
S Samuel,Sofia,Simona,Sára,Slavomír|Senica=mesto na Záhorí,Snina=mesto na východe Slovenska,Spišská Nová Ves=mesto na Spiši,Stará Ľubovňa=mesto s hradom a skanzenom|🐘 slon,🦉 sova,🐔 sliepka,🐌 slimák|🪑 stolička,🕯️ sviečka,🧀 syr,🛷 sánky
T Tomáš,Tereza,Tamara,Tibor,Teo|Trnava=mesto s mnohými kostolmi, prezývané malý Rím,Trenčín=mesto s hradom na skale,Topoľčany=mesto pri rieke Nitra,Tokio=hlavné mesto Japonska|🐯 tiger,🐧 tučniak,🕷️ tarantula|👜 taška,🎂 torta,☎️ telefón,👟 topánka
U Uršuľa,Urban,Ulrich|Užhorod=ukrajinské mesto hneď za našou hranicou,Uherské Hradiště=mesto na Morave,Utrecht=mesto v Holandsku|🐍 užovka,🐟 úhor|🥒 uhorka,📕 učebnica,🛁 uterák
V Viktor,Viktória,Veronika,Vladimír|Vranov nad Topľou=mesto na východe Slovenska,Vráble=mesto pri Nitre,Viedeň=hlavné mesto Rakúska,Varšava=hlavné mesto Poľska|🐺 vlk,🐿️ veverička,🐝 včela,🐳 veľryba|🚂 vlak,🥚 vajce,🏺 váza,🦺 vesta
Z Zuzana,Zoja,Zdenko,Zora|Zvolen=mesto so zámkom v strede Slovenska,Zlaté Moravce=mesto blízko Nitry,Záhreb=hlavné mesto Chorvátska,Zürich=veľké mesto vo Švajčiarsku|🦓 zebra,🐰 zajac,🐍 zmija|🔔 zvonček,🍦 zmrzlina,🔒 zámok,📓 zošit`.split("\n").map(r=>{
  const c=r[0],[a,b,z,v]=r.slice(2).split("|"),obr=t=>t.split(",").map(x=>{const i=x.indexOf(" ");return {s:x.slice(i+1),e:x.slice(0,i)}});
  /* nápoveda mesta môže obsahovať čiarku: nové mesto je až časť s = */
  const M=[];b.split(",").forEach(x=>{const i=x.indexOf("=");if(i<0)M[M.length-1].n+=","+x;else M.push({s:x.slice(0,i),n:x.slice(i+1)})});
  return [c,[a.split(",").map(s=>({s,n:`Skús meno na ${s.slice(0,2)}…`})),M,obr(z),obr(v)]]}));
const STLPCE=[["Meno","🙂","#ff9f8e"],["Mesto","🏙️","#c7b8f5"],["Zviera","🐾","#b5d96a"],["Vec","🧸","#ffd23f"]];
/* pri mäkkých a dlhých písmenách sa uzná aj príbuzné */
const AJ={A:"Á",C:"Č",D:"Ď",E:"É",I:"Í",L:"Ľ",N:"Ň",O:"Ó",R:"Ŕ",S:"Š",T:"Ť",U:"Ú",Z:"Ž"};
const LAHKE=Object.keys(MMZV).filter(x=>!"CEFIU".includes(x));

KLASIKY.push({k:"kl_mmzv",id:"menomesto",n:"Meno, mesto, zviera, vec",v:"od 5 rokov",c:"#8fd0ff",
e:IK([["M","#ff9f8e",4,4],["M","#c7b8f5",34,4],["Z","#b5d96a",4,34],["V","#ffd23f",34,34]].map(([t,c,x,y],i)=>`<g transform="rotate(${i%3?4:-4} ${x+13} ${y+13})"><rect x="${x}" y="${y}" width="27" height="27" rx="7" fill="${c}" stroke="#2b2140" stroke-width="2.500"/><text x="${x+13.5}" y="${y+21}" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="21" text-anchor="middle" fill="#2b2140">${t}</text></g>`).join("")),
run(el,win){
  const B=bodovanie(el,win,this),h=this;let T=0,cas=0,kolo=0;
  const stop=()=>{clearInterval(T);clearInterval(cas)},hlavne=s=>s[0].toUpperCase()+s.slice(1);
  /* písmeno sa vytočí ako na automate */
  const toc=(tahaj,potom)=>{stop();const p=tahaj();
    el.innerHTML=`${B.cesta()}<p class="big" id="gq">Aké písmeno to bude?</p><div class="pism toc" id="gl" aria-live="polite"></div>`;
    let n=0;const L=Object.keys(MMZV),hot=()=>{clearInterval(T);const x=$("gl");x.textContent=p;x.classList.remove("toc");x.classList.add("je");$("gq").textContent=`Písmeno ${p}!`;sfx.win();const r=x.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,18);T=setTimeout(()=>potom(p),calmMotion()?0:1100)};
    if(calmMotion())return hot();$("gl").textContent=L[rnd(L.length)];T=setInterval(()=>{$("gl").textContent=L[rnd(L.length)];sfx.tick();if(++n>=16)hot()},85)};
  const aj=p=>AJ[p]?`<p class="ktip">Platí aj ${AJ[p]}.</p>`:"";

  /* ---------- nahlas: ťuknú na kartičku, keď to povedia ---------- */
  const nahlas=()=>{
    overBack=()=>playGame(h);const H=hraci(),tahaj=mechP("mmzvL",LAHKE,x=>x);
    const nove=()=>toc(tahaj,p=>{
      const S=MMZV[p].map(L=>({L:shuffle(L),i:0,n:0,ok:false})),kto=H[kolo++%H.length];
      el.innerHTML=`${B.cesta()}<div class="mhl"><div class="pism je mal" aria-hidden="true">${p}</div><div><p class="big">Všetko na ${p}!</p><p class="ktip">Začína ${esc(kto)}. Povedzte to nahlas a ťuknite na kartičku.</p>${aj(p)}</div></div><div class="mkar" id="gk"></div><button type="button" class="act" id="gi">Iné písmeno</button>`;
      const kresli=()=>$("gk").innerHTML=S.map((s,q)=>{const x=s.L[s.i],[n,e,c]=STLPCE[q];
        const nap=s.ok?"":s.n?`<span class="mnap">${s.n===1?x.e?`<i>${x.e}</i>`:esc(hlavne(x.n)):`${x.e?`<i>${x.e}</i>`:""}<b>${esc(x.s)}</b>`}</span>`:"";
        return `<div class="mk ${s.ok?"ok":""}" style="--c:${c}"><button type="button" class="mok" data-q="${q}" aria-pressed="${s.ok}"><span aria-hidden="true">${s.ok?"✅":e}</span><b>${n}</b></button>${nap}${s.ok?"":`<button type="button" class="mpo" data-n="${q}" aria-label="Nápoveda, ${n}">💡 ${["Pomôž mi","Prezraď","Iný nápad"][s.n]}</button>`}</div>`}).join("");
      kresli();$("gi").onclick=()=>{kolo--;nove()};
      $("gk").onclick=e=>{const b=e.target.closest("button");if(!b)return;
        if(b.dataset.n){const s=S[+b.dataset.n];if(s.n===2){s.i=(s.i+1)%s.L.length;s.n=1}else s.n++;sfx.pop();return kresli()}
        const s=S[+b.dataset.q];s.ok=!s.ok;kresli();const k=S.filter(x=>x.ok).length;if(s.ok)cink(Math.max(1,k),k===4);else sfx.tap();
        if(k===4){$("gk").style.pointerEvents="none";$("gi").disabled=true;const r=$("gk").getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,20);
          T=setTimeout(()=>B.bod(`<div class="pism je mal" aria-hidden="true">${p}</div><p class="big">Meno, mesto, zviera, vec. Všetko máte!</p>`,nove),900)}};
    });
    nove();
  };

  /* ---------- na papier: appka dá písmeno a čas, potom sa spočítajú body ---------- */
  const papier=()=>{
    overBack=()=>playGame(h);const H=hraci().map(hlavne),SUM=H.map(()=>0),tahaj=mechP("mmzvP",Object.keys(MMZV),x=>x);let sek=90;
    const uvod=()=>{
      el.innerHTML=`<p class="big">Nakreslite si tabuľku</p><div class="mtab" aria-hidden="true">${STLPCE.map(s=>`<b style="background:${s[2]}">${s[0]}</b>`).join("")}${"<i></i>".repeat(8)}</div><p class="ktip">Každý si vezme papier a pero. Appka dá písmeno a všetci píšu naraz.</p><p class="ktip"><b>Hrajú:</b> ${H.map(esc).join(", ")}</p>${H.length<6?'<button type="button" class="act" id="gh">+ Pridať hráča</button>':""}<div class="mcas" role="group" aria-label="Čas na písanie">${[[60,"1 minúta"],[90,"Minúta a pol"],[180,"3 minúty"]].map(x=>`<button type="button" class="act" data-s="${x[0]}" aria-pressed="${sek===x[0]}">${x[1]}</button>`).join("")}</div><button type="button" class="cta" id="gz">Začať!</button>`;
      if($("gh"))$("gh").onclick=()=>{let n=H.length+1;while(H.includes("Hráč "+n))n++;H.push("Hráč "+n);SUM.push(0);sfx.pop();uvod()};
      el.querySelector(".mcas").onclick=e=>{const b=e.target.closest("[data-s]");if(b){sek=+b.dataset.s;sfx.tap();uvod()}};
      $("gz").onclick=()=>{ac();nove()}};
    const nove=()=>toc(tahaj,p=>{
      el.innerHTML=`<p class="big">Píšte na písmeno</p><div class="pism je" aria-hidden="true">${p}</div>${aj(p)}<div class="ktime"><i id="gc"></i></div><p class="mzost" id="gt" role="timer"></p><p class="ktip">Kto má všetky štyri slová prvý, zakričí „Stop!“</p><button type="button" class="cta" id="gs">Stop!</button><button type="button" class="act" id="gi">Iné písmeno</button>`;
      const od=Date.now();let posl=-1;const tik=()=>{const z=Math.max(0,sek-(Date.now()-od)/1000),s=Math.ceil(z);if(!$("gc"))return clearInterval(cas);$("gc").style.width=z/sek*100+"%";if(s!==posl){posl=s;$("gt").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;if(s<=5&&s)sfx.tick()}if(!z){sfx.bell();boduj(p,"Čas vypršal!")}};
      cas=setInterval(tik,200);tik();$("gs").onclick=()=>{sfx.stop();boduj(p,"Stop! Perá dole!")};$("gi").onclick=nove});
    const boduj=(p,t)=>{stop();const V=H.map(()=>[0,0,0,0]),P=MMZV[p].map(L=>shuffle(L)[0]);
      el.innerHTML=`<p class="big">${t}</p><p class="ktip">Čítajte slová na ${p} a ťukajte do políčok:<br><b>10</b> = nemá to nikto iný, <b>5</b> = má to aj niekto ďalší.</p><div class="mbod" id="gb"></div><div class="khelp"><b>Dalo sa napísať aj</b><span>${P.map((x,i)=>`<span class="msl">${STLPCE[i][1]} ${esc(x.s)}</span>`).join(" ")}</span></div><button type="button" class="cta" id="gd">Spočítať body</button>`;
      const kresli=()=>$("gb").innerHTML=`<span></span>${STLPCE.map(s=>`<b style="background:${s[2]}"><span aria-hidden="true">${s[1]}</span><small>${s[0]}</small></b>`).join("")}`+H.map((m,i)=>`<em>${esc(m)}</em>${V[i].map((v,q)=>`<button type="button" class="v${v}" data-h="${i}" data-q="${q}" aria-label="${esc(m)}, ${STLPCE[q][0]}: ${v} bodov">${v||"–"}</button>`).join("")}`).join("");
      kresli();$("gb").onclick=e=>{const b=e.target.closest("[data-h]");if(!b)return;const r=V[+b.dataset.h],q=+b.dataset.q;r[q]=r[q]===0?10:r[q]===10?5:0;r[q]?sfx.pop():sfx.tap();kresli()};
      $("gd").onclick=()=>{V.forEach((r,i)=>SUM[i]+=r.reduce((a,x)=>a+x));const po=H.map((m,i)=>[m,SUM[i],V[i].reduce((a,x)=>a+x)]).sort((a,b)=>b[1]-a[1]),mx=po[0][1];
        B.bod(`<p class="big">Poradie</p><ol class="mpor">${po.map(x=>`<li><span>${mx&&x[1]===mx?"👑":""}</span><b>${esc(x[0])}</b><small>+${x[2]}</small><strong>${x[1]}</strong></li>`).join("")}</ol>`,nove)}};
    uvod();
  };
  volba(el,"Ako budete hrať?",[["🗣️","Nahlas","Od 5 rokov, bez času a s nápovedami"],["✏️","Na papier","Od 7 rokov, na čas a na body"]],i=>i?papier():nahlas());
  return stop;
}});
KLASIKA_K.menomesto=KLASIKY[KLASIKY.length-1];
