/* Čarovné vajíčka, nálepky a svety, ktoré si dieťa samo oblepí. */
const tree=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="kym"><path d="M-6 0h12v26h-12z" fill="#7a4a2b"/><path d="M0-78L34-28H18L42 6H-42L-18-28H-34z" fill="${c}"/><path d="M0-78L34-28H18L42 6H8z" fill="#0002"/></g></g>`;
const dot=(n,seed,h,f)=>Array.from({length:n},(_,i)=>{const x=(i*97+seed*31)%400,y=(i*61+seed*17)%h;return f(x,y,i)}).join("");
const stars=(n,h)=>dot(n,3,h,(x,y,i)=>`<circle class="tw" style="animation-delay:${i%7*.4}s" cx="${x}" cy="${y}" r="${1+i%3}" fill="#fff"/>`);
const grad=(id,a,b)=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
/* k, názov, farba vajíčka, odmena (farba Nudiho), nálepky [obrázok, názov]; posledná je zlatá */
const SVETY=[
{k:"les",n:"Šepkajúci les",c:["#7ccf5a","#ffe27a"],col:"zeleny",cn:"Zelený Nudi",f:523,st:[["🦊","Líška"],["🦉","Sova"],["🦔","Ježko"],["🍄","Muchotrávka"],["🐿️","Veverička"],["🦋","Motýľ"],["🐞","Lienka"],["🦌","Zlatý jeleň"],["🐻","Medveď"],["🐰","Zajačik"],["🦡","Jazvec"],["🌰","Gaštan"]],
 bg:u=>grad(u,"#8fdcff","#f4fbd0")+`<circle cx="318" cy="72" r="34" fill="#ffe27a"/><path d="M0 230q90-70 200-20t200-30v220H0z" fill="#a6dd84"/>${[30,92,150,262,322,378].map((x,i)=>tree(x,232+i%2*14,.8+i%3*.18,"#4fa65a")).join("")}<path d="M0 290q120-60 230-10t170-20v140H0z" fill="#6cc35c"/>${tree(48,330,1.5,"#2f8a4c")}${tree(356,338,1.6,"#2f8a4c")}<path d="M160 400q10-60 60-90 40 34 30 90z" fill="#e9d6a0"/>`},
{k:"more",n:"Hlbina mora",c:["#4fc3f7","#ffb3c7"],col:"modry",cn:"Modrý Nudi",f:440,st:[["🐠","Rybka"],["🐙","Chobotnica"],["🐬","Delfín"],["🦀","Krab"],["🐢","Korytnačka"],["🐚","Mušľa"],["🐳","Veľryba"],["🧜‍♀️","Zlatá morská víla"],["🦑","Kalmár"],["🦐","Kreveta"],["🐡","Nafúknutá rybka"],["🦞","Homár"]],
 bg:u=>grad(u,"#5ad1f5","#0b4f9c")+`<g fill="#fff" opacity=".16"><path d="M60 0h60L40 330H-60zM200 0h50l-30 360h-90zM330 0h50l40 340h-80z"/></g>${dot(16,5,330,(x,y,i)=>`<circle class="tw" style="animation-delay:${i%6*.5}s" cx="${x}" cy="${y}" r="${3+i%5}" fill="none" stroke="#fff" stroke-width="1.500" opacity=".7"/>`)}<path d="M0 340q100-34 210-6t190-10v76H0z" fill="#f3d79a"/><g fill="none" stroke-width="13" stroke-linecap="round"><path stroke="#ff7f8f" d="M52 364v-74M52 326l-24-30M52 312l24-34"/><path stroke="#37b889" d="M340 372q-22-34 0-64t0-66M366 374q18-30 0-56t2-50"/></g>`},
{k:"vesmir",n:"Hviezdny vesmír",c:["#6b4fd8","#ffd23f"],egg:["#ffd23f","#6b4fd8"],col:"fialovy",cn:"Fialový Nudi",f:659,st:[["🚀","Raketa"],["🛸","Lietajúci tanier"],["👽","Mimozemšťan"],["🪐","Planéta"],["🛰️","Družica"],["👩‍🚀","Kozmonautka"],["☄️","Kométa"],["🌟","Zlatá hviezda"],["🌙","Mesiac"],["🌍","Zemeguľa"],["🔭","Ďalekohľad"],["🤖","Robot"]],
 bg:u=>grad(u,"#130b3b","#5a2f9e")+stars(60,390)+`<circle cx="86" cy="96" r="42" fill="#ff9f8e"/><path d="M58 65a42 42 0 1069 42 52 52 0 01-69-42z" fill="#d9655a"/><circle cx="324" cy="176" r="24" fill="#59d8d0"/><path d="M0 352q200-90 400 0v48H0z" fill="#cbbdf0"/><g fill="#a896dd"><ellipse cx="110" cy="352" rx="26" ry="8"/><ellipse cx="262" cy="344" rx="34" ry="10"/><ellipse cx="190" cy="380" rx="20" ry="6"/></g>`},
{k:"dzungla",n:"Divoká džungľa",c:["#ff9d3c","#3fae5a"],col:"oranzovy",cn:"Oranžový Nudi",f:392,st:[["🦁","Lev"],["🐘","Slon"],["🦒","Žirafa"],["🐒","Opička"],["🦜","Papagáj"],["🦓","Zebra"],["🐊","Krokodíl"],["🦚","Zlatý páv"],["🐯","Tiger"],["🦛","Hroch"],["🦏","Nosorožec"],["🐍","Had"]],
 bg:u=>grad(u,"#ffb75e","#fff0a8")+`<circle cx="200" cy="170" r="62" fill="#ff7a4d"/><path d="M0 250q110-50 210-14t190-20v184H0z" fill="#c8b545"/><path d="M0 308q140-44 400-4v96H0z" fill="#6da544"/><path d="M0 356q170-34 400 0v44H0z" fill="#53b9d8"/><g fill="#2f7d46"><path d="M0 0h130Q70 24 58 92 34 44 0 60zM400 0H262q66 20 76 100 22-54 62-44z"/><path d="M0 120q50 10 62 74-34-22-62-10zM400 130q-50 12-58 74 28-22 58-12z"/></g>`},
{k:"lad",n:"Ľadové kráľovstvo",c:["#bfe9ff","#8f7bff"],col:"ruzovy",cn:"Ružový Nudi",f:784,st:[["⛄","Snehuliak"],["🐧","Tučniak"],["🛷","Sánky"],["🐺","Vlk"],["⛸️","Korčule"],["🐋","Ľadová veľryba"],["❄️","Vločka"],["🦢","Zlatá labuť"],["🎿","Lyže"],["🧤","Rukavice"],["🧣","Teplý šál"],["🏔️","Zasnežený vrch"]],
 bg:u=>grad(u,"#17255e","#8fc7ee")+stars(34,190)+`<g fill="none" stroke-width="26" opacity=".5" stroke-linecap="round"><path stroke="#5ff0b8" d="M-10 110q90-70 190-20t230-40"/><path stroke="#c58bff" d="M-10 146q110-60 200-14t220-40"/></g><path d="M0 300L80 176l54 74 66-112 84 126 46-58 70 94v100H0z" fill="#a9d3f2"/><path d="M200 138l84 126-46-20-26 26z" fill="#7fb2de"/><path d="M58 210l22-34 28 38-26-6zM174 182l26-44 30 45-30-10z" fill="#fff"/><path d="M0 304q130-36 400 0v96H0z" fill="#f4fbff"/><ellipse cx="236" cy="356" rx="112" ry="25" fill="#bfe4fa"/>`},
{k:"rozpravka",n:"Rozprávková ríša",c:["#ff9ccf","#ffe27a"],col:"duhovy",cn:"Dúhový Nudi",f:587,st:[["👸","Princezná"],["🤴","Princ"],["🐉","Drak"],["🧙","Čarodejník"],["🧚","Víla"],["👑","Koruna"],["🔮","Čarovná guľa"],["🦄","Zlatý jednorožec"],["🏰","Zámok"],["🧞","Džin"],["🐸","Žabí princ"],["👠","Stratená črievička"]],
 bg:u=>grad(u,"#b79bff","#ffe0ee")+`<g fill="none" stroke-width="11">${["#ff6f7d","#ffb04d","#ffe45e","#6fd98a","#5cb8ff","#a77bff"].map((c,i)=>`<path stroke="${c}" d="M${20+i*11} 300a${180-i*11} ${180-i*11} 0 01${360-i*22} 0"/>`).join("")}</g><g fill="#fff4fb"><path d="M128 196h144v120H128z"/><path d="M112 156h40v160h-40zM248 156h40v160h-40zM178 128h44v100h-44z"/></g><g fill="#e85d9b"><path d="M104 158l28-56 28 56zM240 158l28-56 28 56zM170 130l30-66 30 66z"/></g><path d="M182 316v-44a18 18 0 0136 0v44z" fill="#8a4a77"/><path d="M0 310q120-40 230-10t170-12v112H0z" fill="#8fdc7c"/><path d="M160 400q8-50 26-86h28q18 40 34 86z" fill="#f7e3a6"/>`},
{k:"dino",n:"Dinosaurí park",c:["#9ad14b","#ff8a5c"],wr:"dinochvost",f:349,st:[["🦕","Dlhokrký dinosaurus"],["🦖","Tyranosaurus"],["🦴","Kosť"],["🌋","Sopka"],["🥚","Dinosaurie vajce"],["🦎","Jašterička"],["🐾","Stopa"],["🐲","Zlatý drak"],["🌴","Palma"],["🌿","Papraď"],["🦷","Dinosaurí zub"],["⛏️","Krompáč"]],
 bg:u=>grad(u,"#ff9d6b","#ffe9a8")+`<circle cx="70" cy="80" r="34" fill="#fff3c4"/><path d="M190 250l66-150h44l70 150z" fill="#8a5a4a"/><path d="M256 100h44l10 22-18 14-16-10-14 14-14-16z" fill="#ff5a36"/><g fill="#ffffff88"><circle cx="270" cy="72" r="18"/><circle cx="296" cy="52" r="24"/><circle cx="326" cy="34" r="18"/></g><path d="M0 240q120-50 230-10t170-10v180H0z" fill="#9ccf62"/><path d="M0 312q140-40 400-6v94H0z" fill="#6fae48"/><g fill="#2f7d46"><path d="M40 330q-8-70 6-110l8 2q-8 50 0 108z"/><path d="M50 222q-44-20-60 14 34-14 60-10 30-14 62 14-12-40-62-18z"/></g><ellipse cx="270" cy="356" rx="80" ry="18" fill="#6cc6e8"/>`},
{k:"farma",n:"Gazdovský dvor",c:["#ffd23f","#e5533d"],wr:"slamak",f:494,st:[["🐮","Krava"],["🐷","Prasiatko"],["🐔","Sliepka"],["🐑","Ovečka"],["🐴","Koník"],["🚜","Traktor"],["🐥","Kuriatko"],["🐓","Zlatý kohút"],["🐶","Psík"],["🐱","Mačiatko"],["🦆","Kačka"],["🐐","Kozička"]],
 bg:u=>grad(u,"#8fd6ff","#fff7d6")+`<circle cx="330" cy="70" r="32" fill="#ffd23f"/><path d="M0 220q110-50 220-14t180-20v214H0z" fill="#b5e07a"/><g><path d="M56 170l64-46 64 46v96H56z" fill="#d9432f"/><path d="M46 176l74-54 74 54" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="M96 266v-54h48v54zM96 212l48 54M144 212l-48 54" fill="#a82d1d" stroke="#fff" stroke-width="5"/></g><path d="M0 290q160-40 400-6v116H0z" fill="#8bc653"/><g stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M220 300h180M220 324h180M240 284v58M290 284v58M340 284v58M390 284v58"/></g><g stroke="#e0b23c" stroke-width="5" opacity=".7"><path d="M20 370h110M30 386h130M10 354h80"/></g>`},
{k:"mesto",n:"Mesto strojov",c:["#ff6f59","#ffd23f"],wr:"prilba",f:415,st:[["🚒","Hasičské auto"],["🚓","Policajné auto"],["🚑","Sanitka"],["🚁","Vrtuľník"],["🚂","Vláčik"],["🚌","Autobus"],["🏗️","Žeriav"],["🏎️","Zlatá formula"],["🚕","Taxík"],["🚚","Nákladné auto"],["✈️","Lietadlo"],["🚲","Bicykel"]],
 bg:u=>grad(u,"#7cc4ff","#ffe6c7")+`<g fill="#ffffffb0"><ellipse cx="80" cy="66" rx="42" ry="15"/><ellipse cx="290" cy="46" rx="52" ry="17"/></g><g fill="#8ea6d8"><path d="M0 150h70v160H0zM150 110h66v200h-66zM300 130h60v180h-60z"/></g><g fill="#5f78b8"><path d="M60 180h96v130H60zM206 164h100v146H206zM350 176h50v134h-50z"/></g><g fill="#ffe27a">${dot(1,1,1,()=>"")}${[74,104,134,220,250,280,364].map((x,i)=>[196,226,256].map((y,j)=>(i+j)%3?`<path d="M${x} ${y}h14v16h-14z"/>`:"").join("")).join("")}</g><path d="M0 300h400v100H0z" fill="#5a5f73"/><path d="M0 296h400v10H0z" fill="#c9cede"/><path d="M10 352h50M100 352h50M190 352h50M280 352h50M370 352h30" stroke="#fff" stroke-width="8"/>`},
{k:"cukor",n:"Cukríková krajina",c:["#ffb3d9","#7ee0d0"],wr:"siska",f:622,st:[["🍭","Lízatko"],["🍩","Šiška"],["🧁","Mafin"],["🍦","Zmrzlina"],["🍪","Sušienka"],["🍫","Čokoláda"],["🍬","Cukrík"],["🎂","Zlatá torta"],["🍮","Puding"],["🍰","Zákusok"],["🍯","Med"],["🥧","Koláč"]],
 bg:u=>grad(u,"#ffd1ea","#fff6e0")+`<g fill="#fff" opacity=".85"><circle cx="70" cy="70" r="24"/><circle cx="100" cy="60" r="30"/><circle cx="134" cy="72" r="22"/><circle cx="300" cy="50" r="20"/><circle cx="326" cy="44" r="26"/></g><path d="M0 230q60-70 130-20t140-10 130 0v200H0z" fill="#ff9fcb"/><path d="M0 232q60-70 130-20t140-10 130 0v24q-20 26-40 0-20 30-44 2-22 30-46 0-24 30-48 0-22 28-46 2-24 28-48 0-24 28-46 2-20 22-46 0z" fill="#fff"/><path d="M0 316q150-44 400-4v88H0z" fill="#8a5a3c"/><g><path d="M52 330V214M348 330V204" stroke="#fff" stroke-width="10"/><circle cx="52" cy="200" r="32" fill="#7ee0d0"/><path d="M52 200a10 10 0 0110-10 20 20 0 01-10 34 24 24 0 01-20-30" fill="none" stroke="#fff" stroke-width="6"/><circle cx="348" cy="190" r="34" fill="#ffd23f"/><path d="M348 190a10 10 0 0110-10 20 20 0 01-10 34 24 24 0 01-22-30" fill="none" stroke="#fff" stroke-width="6"/></g>${dot(22,4,70,(x,y,i)=>`<circle cx="${x}" cy="${330+y}" r="5" fill="${["#ffd23f","#7ee0d0","#ff9fcb","#fff"][i%4]}"/>`)}`},
{k:"hrad",n:"Strašidelný hrad",c:["#ff9d3c","#7a4fd0"],wr:"netopier",f:370,st:[["👻","Duch"],["🎃","Tekvica"],["🦇","Netopier"],["🕷️","Pavúk"],["🧛","Upír"],["🐈‍⬛","Čierna mačka"],["🕯️","Sviečka"],["🗝️","Zlatý kľúč"],["🕸️","Pavučina"],["🧹","Lietajúca metla"],["🧪","Čarovný elixír"],["🐀","Potkan"]],
 bg:u=>grad(u,"#241447","#a8559c")+stars(30,180)+`<circle cx="310" cy="86" r="46" fill="#ffe9a8"/><path d="M110 300V150h26v-20h20v20h28v-50h32v50h28v-20h20v20h26v150z" fill="#1c1038"/><path d="M184 102l16-46 16 46zM110 150l14-40 14 40zM262 150l14-40 14 40z" fill="#3a2168"/><g fill="#ffd23f"><path d="M190 130h20v26h-20zM132 190h18v24h-18zM250 190h18v24h-18z"/></g><path d="M178 300v-40a22 22 0 0144 0v40z" fill="#5b3a8e"/><path d="M0 296q180-40 400 0v104H0z" fill="#3f2a63"/><path d="M0 350q160-30 400 0v50H0z" fill="#2c1b4a"/><g stroke="#140b2b" stroke-width="9" stroke-linecap="round" fill="none"><path d="M36 330V230M36 270l-26-26M36 256l28-30M364 334V240M364 280l24-26M364 262l-28-24"/></g>`},
{k:"pirat",n:"Pirátsky ostrov",c:["#2ec4c9","#ffd23f"],wr:"piratklobuk",f:466,st:[["🏴‍☠️","Pirátska vlajka"],["⛵","Loď"],["🏝️","Ostrov"],["🧭","Kompas"],["⚓","Kotva"],["🗺️","Mapa"],["🦈","Žralok"],["💰","Zlatý poklad"],["🥥","Kokos"],["🔱","Trojzubec"],["🛶","Čln"],["💎","Drahokam"]],
 bg:u=>grad(u,"#7fdcff","#fdf3c8")+`<circle cx="76" cy="76" r="34" fill="#ffd23f"/><path d="M0 190h400v210H0z" fill="#1fa3c4"/><path d="M0 200q25-16 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v24H0z" fill="#58c7dd"/><path d="M110 330q100-110 290-60v130H90z" fill="#f6dc9a"/><path d="M290 280q-4-90 26-130l12 6q-22 50-16 124z" fill="#a06b3c"/><g fill="#36a35a"><path d="M322 152q-60-34-84 14 44-22 84-10z"/><path d="M322 152q10-56 66-40-36 12-60 44z"/><path d="M322 152q50-8 62 44-28-32-62-36z"/><path d="M322 152q-44 10-46 54 20-34 48-46z"/></g><path d="M190 350l22 22M212 350l-22 22" stroke="#e0372c" stroke-width="9" stroke-linecap="round"/><path d="M130 372q20-10 44-12" stroke="#c79a52" stroke-width="5" stroke-dasharray="9 9" fill="none"/>`}
];
const NAL={};SVETY.forEach((w,wi)=>w.st.forEach((s,i)=>NAL[w.k+i]={id:w.k+i,w,wi,e:s[0],n:s[1],gold:i===7}));
const LIDS={"":["#6fdcc6","#2b8f86"],zeleny:["#97dc6f","#4d8f2b"],modry:["#6fa8e8","#2b5b9c"],fialovy:["#a98ae8","#5c3aa0"],oranzovy:["#f5ab69","#b0601a"],ruzovy:["#ee9cc4","#a83f73"],duhovy:["#86b6ee","#3b5aa0"]};
/* odmenu dostane dieťa už za 8 nálepiek, za všetky v jednom svete je veľká oslava; zlatá nálepka je vždy na 8. mieste */
const ODM=8,CELY=12,maOdmenu=w=>have(w)>=ODM,cely=w=>have(w)>=CELY;
const have=w=>w.st.filter((_,i)=>store.got[w.k+i]).length;
/* odmena za svet: farba Nudiho, alebo oblečenie, ktoré sa inak získať nedá */
const odmenaSveta=w=>w.cn||OUTFITS.find(o=>o.k===w.wr).n;
const vsetky=()=>Object.values(NAL),matt=()=>vsetky().filter(s=>store.got[s.id]);
function addEggs(n){store.eggs+=n;return n}
/* každá dohraná hra na obrazovke dá jedno vajíčko, hra naozaj tri; bez denného limitu */
const screenEgg=()=>addEggs(1);
/* svety sa otvárajú podľa všetkých nálepiek spolu: prvé tri hneď, potom ďalší za každých KROK; svet, kde už nálepka je, ostáva otvorený */
const KROK=6,otvorene=()=>Math.min(SVETY.length,3+Math.floor(matt().length/KROK)),jeOtv=(w,i)=>i<otvorene()||have(w)>0;
const prazdny=ex=>SVETY.find((w,i)=>i<otvorene()&&!have(w)&&!(ex&&NAL[ex].w===w));
/* nová nálepka: najprv jedna na privítanie do každého otvoreného prázdneho sveta, inak po poradí od prvého nedokončeného; zlatá príde v každom svete ako posledná */
function hatch(ex){
  const w=prazdny(ex)||SVETY.find(w=>w.st.some((_,i)=>!store.got[w.k+i]&&w.k+i!==ex));if(!w)return null;
  const free=w.st.map((_,i)=>i).filter(i=>!store.got[w.k+i]&&w.k+i!==ex),nogold=free.filter(i=>i!==7);
  if(!nogold.length&&ex&&NAL[ex].w===w&&have(w)<CELY-1)return null;
  return NAL[w.k+(nogold.length?nogold[rnd(nogold.length)]:7)];
}
/* druhá zbierka: každá získaná nálepka sa môže zmeniť na trblietavú */
const trblietava=()=>{const L=matt().filter(s=>!store.trb[s.id]);return L.length?L[rnd(L.length)]:null};
const POHYB=[["🐸","Zaskáč päťkrát ako žabka!","zaba"],["🦩","Stoj na jednej nohe a napočítaj do desať!","noha"],["🐻","Prejdi po izbe ako medveď!","medved"],["🌀","Otoč sa trikrát dookola!","otoc"],["🦅","Mávaj krídlami ako orol!","kridla"],["🤗","Utekaj niekoho silno objať!","objatie"],["🐧","Prejdi sa ako tučniak!","tucniak"],["💃","Zatancuj svoj najsmiešnejší tanec!","tanec"],["🐱","Natiahni sa ako mačka po spaní!","natiahni"],["👏","Zatlieskaj nad hlavou desaťkrát!","hore"]];
/* čo je vo vajíčku: s = nálepka, t = trblietavá, alebo prekvapenie p; po vyzbieraní všetkého chodia ďalej prekvapenia */
function prekvapenie(){const q=Math.random();if(q<.34){const m=POHYB[rnd(POHYB.length)];return {p:"pohyb",e:m[0],n:m[1],c:m[2],h:2}}if(q<.62)return {p:"hviezdy",h:2+rnd(4)};if(q<.84)return {p:"nudi",h:1};return {p:"vajcia",v:2}}
function obsah(){
  const n=matt().length,q=Math.random();
  if(prazdny())return {s:hatch()};
  if(n>=6&&q<.17)return prekvapenie();
  if(n>=8&&q<.29){const t=trblietava();if(t)return {t}}
  const s=hatch();if(s)return {s};
  const t=q<.8&&trblietava();return t?{t}:prekvapenie();
}
/* druhy vajíčok: v = ako často, t = počet ťuknutí */
const VAJCIA=[{k:"obyc",v:36,t:3,q:"Ťukni na vajíčko!"},{k:"vnutri",v:17,t:6,q:"Čo je v ňom? Ťukaj!"},{k:"obrie",v:15,t:8,q:"Obrovské vajce! Ťukaj!"},{k:"skak",v:14,t:4,q:"Chytíš ma?"},{k:"dvoj",v:10,t:3,q:"Niečo je v ňom dvakrát…"},{k:"zlate",v:8,t:4,q:"Zlaté vajíčko!"}];
function typVajca(){if(matt().length<2)return VAJCIA[0];let q=rnd(100);return VAJCIA.find(x=>(q-=x.v)<0)||VAJCIA[0]}
/* každé vajíčko má vlastné id výplne: spoločné by si bralo z prvého na stránke a keď je to skryté, ostalo by priehľadné;
   w.egg = iné farby vajíčka, keď by farba sveta splynula s fialovým pozadím */
let eggN=0;
/* vzory škrupiny */
const VZORY=[c=>`<path d="M0 116q25-26 50 0t50 0 50 0 50 0v34q-25 26-50 0t-50 0-50 0-50 0z" fill="${c}"/><circle cx="66" cy="72" r="10" fill="${c}"/><circle cx="130" cy="60" r="13" fill="${c}"/><circle cx="60" cy="198" r="12" fill="${c}"/><circle cx="136" cy="196" r="9" fill="${c}"/>`,
c=>`<path d="M0 62h200v24H0zM0 116h200v32H0zM0 180h200v24H0z" fill="${c}"/>`,
c=>[[62,78,1],[128,62,.8],[98,136,1.300],[44,164,.8],[152,150,.9],[84,206,.9],[134,210,.7]].map(a=>`<path transform="translate(${a[0]} ${a[1]}) scale(${a[2]})" d="M0-20l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="${c}"/>`).join(""),
c=>[[66,84,1],[132,70,.9],[100,146,1.400],[42,156,.8],[158,158,.9],[74,212,.9],[132,212,.8]].map(a=>`<path transform="translate(${a[0]} ${a[1]}) scale(${a[2]})" d="M0 16C-34-6-14-26 0-10 14-26 34-6 0 16z" fill="${c}"/>`).join(""),
c=>`<path d="M0 90l25-24 25 24 25-24 25 24 25-24 25 24 25-24 25 24v22l-25-24-25 24-25-24-25 24-25-24-25 24-25-24-25 24zM0 170l25-24 25 24 25-24 25 24 25-24 25 24 25-24 25 24v26l-25-24-25 24-25-24-25 24-25-24-25 24-25-24-25 24z" fill="${c}"/>`,
c=>[[60,86,22],[134,70,17],[104,140,27],[36,160,16],[166,144,19],[76,208,20],[140,204,15]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${c}"/>`).join("")];
const ZLATE={egg:["#ffc21a","#fff3b0"]};
const eggSVG=(w,cr=0,vz=0)=>{const c=w.egg||w.c,g="eg"+(++eggN);return `<svg class="egg" viewBox="4 0 192 246" aria-hidden="true"><defs><radialGradient id="${g}" cx=".36" cy=".3" r=".85"><stop stop-color="#fff"/><stop offset=".32" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[0]}"/></radialGradient><clipPath id="c${g}"><path d="M100 8c50 0 88 82 88 138a88 92 0 01-176 0C12 90 50 8 100 8z"/></clipPath></defs><path d="M100 8c50 0 88 82 88 138a88 92 0 01-176 0C12 90 50 8 100 8z" fill="url(#${g})"/><g clip-path="url(#c${g})">${VZORY[vz%6](c[1])}<path d="M190 60q14 150-90 180 120 20 110-90z" fill="#0002"/></g><path d="M100 8c50 0 88 82 88 138a88 92 0 01-176 0C12 90 50 8 100 8z" fill="none" stroke="#fff8e6" stroke-width="7"/><g fill="none" stroke="#2b2140" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${cr>0?'<path d="M96 60l14 22-18 16 20 20"/>':""}${cr>1?'<path d="M14 134l26-14 18 20 24-18 20 20 26-22 20 20 36-14"/>':""}</g></svg>`};

/* ---------- Iskričky ---------- */
let sparkT=0;
function spark(x,y,n=1){
  if(calmMotion())return;
  for(let i=0;i<n;i++){if(document.querySelectorAll(".spk").length>50)return;
    const s=document.createElement("i"),a=Math.random()*6.3,r=n>1?30+Math.random()*70:10+Math.random()*16;s.className="spk";
    s.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r+16}px;--c:${["#ffd23f","#fff","#ff9ccf","#8fe9ff"][rnd(4)]};--s:${10+rnd(14)}px`;
    document.body.append(s);setTimeout(()=>s.remove(),750)}
}
const magic=e=>e.target.closest&&e.target.closest("#kidsv .world,.over.magic");
addEventListener("pointerdown",e=>{if(magic(e))spark(e.clientX,e.clientY,7)},{passive:true});
addEventListener("pointermove",e=>{const n=performance.now();if(n-sparkT>45&&magic(e)){sparkT=n;spark(e.clientX,e.clientY)}},{passive:true});
sfx.crack=k=>{noise(.09,.35,1200+k*700);[0,1,2].forEach(i=>tone([392,494,587,784][k]*(1+i*.25),i*.05,.18,"triangle",.12))};
sfx.magic=()=>[523,659,784,988,1175,1319,1568,2093].forEach((f,i)=>{tone(f,i*.07,.5,"sine",.13);tone(f*2,i*.07+.03,.3,"triangle",.04)});
sfx.gold=()=>{sfx.magic();[523,659,784,1047].forEach(f=>tone(f,.65,1.3,"triangle",.1))};

/* ---------- Liahnutie ---------- */
function openEgg(){
  if(!store.eggs)return;overBack=null;ac();
  const typ=typVajca(),vz=store.eggs%6;let vzF=vz;let O=[obsah()];
  if(typ.k==="dvoj"){const d=O[0].s&&hatch(O[0].s.id);O=[O[0],d?{s:d}:{p:"hviezdy",h:2}]}
  const w=typ.k==="zlate"?ZLATE:(O[0].s||O[0].t||{w:SVETY.find(w=>!cely(w))||SVETY[rnd(SVETY.length)]}).w;
  let k=0,busy=0,T=0,F=null;
  openOver("magic hatch",`<p class="big" id="eq">${typ.q}</p><button type="button" class="eggb v-${typ.k}" id="egg" aria-label="Čarovné vajíčko, ťukaj">${eggSVG(w,0,vz)}</button><div id="er" aria-live="polite"></div>`,()=>clearTimeout(T),"Čarovné vajíčko");
  $("over").style.setProperty("--g",(w.egg||w.c)[0]);
  $("egg").onclick=()=>{
    if(busy)return;k++;const b=$("egg"),zv=typ.t-k;sfx.crack(Math.max(1,Math.min(3,Math.ceil(k/typ.t*3))));
    b.classList.remove("sh");void b.offsetWidth;b.classList.add("sh");
    if(zv>0){
      let v=F||w,cr=k/typ.t<.4?1:2,q=zv===1?"Už to puká! Ešte raz!":"Niečo sa tam hýbe!",z=vz;const ku=kusok(typ.k);if(typ.k!=="vnutri"&&typ.k!=="skak"&&(typ.k!=="obrie"||k%2))q=KUSKY[ku].q[rnd(KUSKY[ku].q.length)]+(zv===1?" Ešte raz!":"");
      if(ku==="farba"){do F=SVETY[rnd(SVETY.length)];while(F===v);v=F;vzF=rnd(6)}z=vzF;
      if(typ.k==="vnutri"){const u=k>>1;cr=k%2;z=vz+u;v=u?SVETY[(SVETY.indexOf(w)+u*2)%SVETY.length]:w;b.style.setProperty("--vz",1-u*.24);if(!cr){q=u===1?"Vnútri je ďalšie vajíčko!":"A ešte jedno!";const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,14);sfx.pop()}else q="Praská!"}
      if(typ.k==="obrie"){b.style.setProperty("--vz",1+k*.035);q=k<3?"To je ale tvrdé!":k<6?"Ťukaj, ťukaj!":"Už, už, už!"}
      if(typ.k==="skak"){b.style.translate=`${(k%2?1:-1)*(8+rnd(8))}vw ${rnd(14)-4}vh`;q=["Hop! Som tu!","Hihi, tu som!","Ešte raz!"][k-1];tone(500+k*120,.08,.12,"sine",.15,900)}
      b.innerHTML=eggSVG(v,cr,z);$("eq").textContent=q;zahrajKusok(b,ku);return}
    busy=1;b.innerHTML=eggSVG(F||w,2,vzF);b.classList.add("puka");
    /* všetko sa zapíše hneď, aby sa nestratilo pri zavretí */
    store.eggs=Math.max(0,store.eggs-1);let hz=typ.k==="zlate"?3:0;const plne=[],hotove=[],bolo=SVETY.map(jeOtv);
    for(const o of O){if(o.s){store.got[o.s.id]=Date.now();if(have(o.s.w)===ODM)plne.push(o.s.w);if(have(o.s.w)===CELY){hotove.push(o.s.w);hz+=10}}if(o.t)store.trb[o.t.id]=1;if(o.h&&o.p!=="pohyb")hz+=o.h;if(o.v)store.eggs+=o.v}
    const nove=hz?addStars(hz):null,novyS=SVETY.filter((w,i)=>jeOtv(w,i)&&!bolo[i]);save();
    T=setTimeout(()=>{
      const N=O.filter(o=>o.s||o.t).map(o=>({s:o.s||o.t,tr:!!o.t})),g=N.some(x=>x.s.gold),P=O.find(o=>o.p&&!(N.length&&o.p==="hviezdy")),hl=N[0];
      $("over").classList.add("lit");g||hotove.length||typ.k==="zlate"?sfx.gold():sfx.magic();confetti();{const r=b.getBoundingClientRect();skrupiny(r.left+r.width/2,r.top+r.height/2,(F||w).egg||(F||w).c)}spark(innerWidth/2,innerHeight*.42,22);b.remove();if(hotove.length)[700,1500,2300].forEach(t=>setTimeout(()=>{if(!$("over").hidden)confetti()},t));
      $("eq").textContent=hotove.length?"Hurá! Celý svet je plný!":N.length>1?"Dvojičky! Dve nálepky!":hl?(hl.tr?"Trblietavá nálepka!":hl.s.gold?"Zlatá nálepka!":"Nová nálepka!"):P.p==="pohyb"?"Vyliahla sa úloha!":P.p==="hviezdy"?"Hviezdičkový dážď!":P.p==="nudi"?"Baf! To som ja!":"Vo vajíčku sú ďalšie vajíčka!";
      let h="";
      if(N.length)h=`<div class="dvo">${N.map(x=>`<div><div class="reveal ${x.s.gold?"gold":""}"><i class="rays"></i><span class="stk ${x.tr?"tr":""}">${x.s.e}</span></div><p class="big">${x.s.n}</p><p class="plus">${x.tr?"Už ju máš, teraz sa bude trblietať!":`${x.s.w.n}: ${have(x.s.w)} z ${CELY}`}</p></div>`).join("")}</div>`;
      else if(P.p==="nudi")h='<div class="gn" id="bn" data-base="dance"></div>';
      else if(P.c)h=`<div class="cvikw" id="ec"></div><p class="big">${P.n}</p>`;
      else h=`<div class="reveal"><i class="rays"></i><span class="stk">${P.e||(P.p==="hviezdy"?"🌟":"🥚🥚")}</span></div>${P.n?`<p class="big">${P.n}</p>`:""}`;
      h+=hz?`<p class="plus">+${hz} ${hv(hz)}</p>`:"";h+=plne.map(x=>`<p class="plus">Máš už ${ODM} nálepiek! Získavaš: ${odmenaSveta(x)}!</p>`).join("");h+=novyS.map(x=>`<p class="plus novys">🔓 Otvoril sa nový svet: ${x.n}!</p>`).join("");h+=nove?`<p class="plus">Nové oblečenie v šatníku: ${nove.n}</p>`:"";
      const dal=store.eggs?`Ďalšie vajíčko (${store.eggs})`:"";
      h+=hl?`<button type="button" class="cta" id="eS">Ukáž ju v jej svete!</button>${dal?`<button type="button" class="act" id="eN">${dal}</button>`:""}`
        :P.p==="pohyb"?`<button type="button" class="cta" id="eP">Splnené!</button>${dal?`<button type="button" class="act" id="eN">Preskočiť</button>`:""}`
        :`<button type="button" class="cta" id="${dal?"eN":"eZ"}">${dal||"Super!"}</button>`;
      $("er").innerHTML=h;if($("ec"))cvik($("ec"),P.c);
      if($("bn")){mountNudi($("bn"),VRSTVY.map(c=>{const L=OUTFITS.filter(o=>o.p===c);return Math.random()<.5?L[rnd(L.length)].k:""}).join(" "));mood($("bn"),"dance");babble(6)}
      if($("eS"))$("eS").onclick=()=>openWorld(hl.s.w,hl.s.id);if($("eN"))$("eN").onclick=openEgg;if($("eZ"))$("eZ").onclick=closeOver;
      if($("eP"))$("eP").onclick=()=>{addStars(P.h);save();sfx.win();confetti();$("eq").textContent="Paráda!";$("er").innerHTML=`<div class="reveal"><i class="rays"></i><span class="stk">${P.e}</span></div><p class="plus">+${P.h} ${hv(P.h)}</p><button type="button" class="cta" id="eZ">${dal||"Super!"}</button>`;$("eZ").onclick=store.eggs?openEgg:closeOver};
    },calmMotion()?0:760);
  };
}

/* ---------- Svet s nálepkami ---------- */
function openWorld(w,fresh){
  overBack=null;ac();const n=have(w),full=cely(w);let sel=null,T=null;
  openOver("magic worldv",`<h2 class="big">${w.n}</h2><p class="plus">${full?"Celý svet je hotový!":`Máš ${n} z ${CELY} nálepiek`+(n<ODM?`<br><small>Za ${ODM} získaš: ${odmenaSveta(w)}</small>`:"")}</p><div class="scene ${full?"full":""}" id="sc"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${w.bg("g_"+w.k)}</svg></div>${eggBtn(0)}
  <div class="tools" id="tl" hidden><button type="button" data-z="1.2" >Väčšia</button><button type="button" data-z=".83" >Menšia</button><button type="button" data-flip >Otočiť</button></div><p class="plus" id="wh">${n?"Nálepky posúvaj prstom a ťukaj na ne.":"Tu budú bývať nálepky z vajíčok."}</p>
  <button type="button" class="cta" id="mg" ${n?"":"hidden"}>🎉 Roztancovať svet</button>`,()=>{if(T)T();save()},w.n);
  $("over").style.setProperty("--g",w.c[0]);
  const sc=$("sc"),put=(el,p)=>{el.style.left=p.x*100+"%";el.style.top=p.y*100+"%";el.style.setProperty("--z",p.z||1);el.style.setProperty("--fx",p.f?-1:1)};
  const pick=el=>{sc.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));sel=el;if(el)el.classList.add("on");$("tl").hidden=!el;$("wh").hidden=!!el};
  const hop=(el,i)=>{nalepkaOziv(el.querySelector(".stk"),NAL[el.dataset.id].e);tone(w.f*[1,1.125,1.25,1.5,1.667,2,2.25,2.5][i%8],0,.35,"triangle",.2)};
  const add=id=>{
    const s=NAL[id],i=+id.slice(w.k.length),b=document.createElement("button");b.type="button";b.className="pst"+(s.gold?" gold":"")+(store.trb[id]?" trb":"");b.dataset.id=id;b.setAttribute("aria-label",s.n);b.innerHTML=`<span class="stk ${store.trb[id]?"tr":""}">${s.e}</span>`;put(b,store.pos[id]);
    let sx,sy,ox,oy,mv=false,down=false;
    b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);down=true;mv=false;sx=e.clientX;sy=e.clientY;ox=store.pos[id].x;oy=store.pos[id].y;sc.append(b);pick(b)};
    b.onpointermove=e=>{if(!down)return;const r=sc.getBoundingClientRect(),dx=e.clientX-sx,dy=e.clientY-sy;if(!mv&&Math.hypot(dx,dy)<6)return;mv=true;const p=store.pos[id];p.x=Math.max(.06,Math.min(.94,ox+dx/r.width));p.y=Math.max(.06,Math.min(.94,oy+dy/r.height));put(b,p)};
    b.onpointerup=()=>{if(!down)return;down=false;if(mv){sfx.pop();save()}else hop(b,i)};b.onpointercancel=()=>{down=false;save()};
    b.onclick=e=>{if(e.detail===0){pick(b);hop(b,i)}};
    b.onkeydown=e=>{const d={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.04],ArrowDown:[0,.04]}[e.key];if(!d)return;e.preventDefault();const p=store.pos[id];p.x=Math.max(.06,Math.min(.94,p.x+d[0]));p.y=Math.max(.06,Math.min(.94,p.y+d[1]));put(b,p)};
    sc.append(b);return b;
  };
  /* nová nálepka si sama nájde voľné miesto */
  const place=id=>{
    const o=w.st.map((_,i)=>store.pos[w.k+i]).filter(Boolean);let best,bd=-1;
    for(let i=0;i<40;i++){const x=.14+Math.random()*.72,y=.18+Math.random()*.68,d=Math.min(9,...o.map(p=>Math.hypot(p.x-x,p.y-y)));if(d>bd){bd=d;best={x,y,z:1}}}
    store.pos[id]=best;
  };
  w.st.forEach((_,i)=>{const id=w.k+i;if(!store.got[id])return;const neu=!store.pos[id]||id===fresh;if(!store.pos[id])place(id);const b=add(id);
    if(neu){b.classList.add("land");const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,14)}});
  if(fresh)sfx.pop();save();
  $("tl").onclick=e=>{const b=e.target.closest("button");if(!b||!sel)return;const id=sel.dataset.id,p=store.pos[id],d=b.dataset;
    if(d.z)p.z=Math.max(.5,Math.min(2.4,(p.z||1)*d.z));else p.f=!p.f;put(sel,p);sfx.tap();save()};
  sc.onpointerdown=e=>{if(!e.target.closest(".pst"))pick(null)};
  $("mg").onclick=()=>{
    if(T)return T();pick(null);if(full){sfx.gold();confetti()}
    $("mg").textContent="Stačí, oddych!";T=party(sc,w,()=>{T=null;if($("mg"))$("mg").textContent="🎉 Roztancovať svet"});
  };
}

/* ---------- Prehľad v časti Pre deti ---------- */
function farby(){const cs=SVETY.filter(w=>w.col&&maOdmenu(w));return cs.length?[["","Tyrkysový Nudi","#6fdcc6"],...cs.map(w=>[w.col,w.cn,w.col==="duhovy"?"conic-gradient(#ff6f7d,#ffe45e,#6fd98a,#5cb8ff,#a77bff,#ff6f7d)":LIDS[w.col][0]])].map(c=>`<button type="button" data-col="${c[0]}" aria-pressed="${(store.color||"")===c[0]}" aria-label="${c[1]}" style="background:${c[2]}"></button>`).join(""):"";}
function renderMagic(){
  const h=new Date().getHours();document.querySelector("#kidsv .world").classList.toggle("night",h>=19||h<6);
  const nz=matt().length,nt=matt().filter(x=>store.trb[x.id]).length,NZ=vsetky().length;
  $("zbier").textContent=`Nálepky ${nz} z ${NZ}`+(nt?`, trblietavé ${nt} z ${NZ}.`:".");
  $("eggs").innerHTML=eggBtn(0);
  $("worlds").innerHTML=SVETY.map((w,i)=>{const n=have(w),open=jeOtv(w,i),z=(i-2)*KROK-matt().length;return `<button type="button" data-wk="${w.k}" ${open?"":"disabled"} class="${cely(w)?"full":""}"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${w.bg("t_"+w.k)}</svg><span class="minis">${w.st.map((s,j)=>store.got[w.k+j]?`<span>${s[0]}</span>`:"").join("")}</span><b>${open?w.n:"Tajný svet"}</b><small>${open?n+" z "+CELY+(n>=ODM?" 🎁":"")+(w.st.some((_,j)=>store.trb[w.k+j])?" ✨"+w.st.filter((_,j)=>store.trb[w.k+j]).length:""):`Ešte ${z} ${z===1?"nálepka":z<5?"nálepky":"nálepiek"}`}</small></button>`}).join("");
}
