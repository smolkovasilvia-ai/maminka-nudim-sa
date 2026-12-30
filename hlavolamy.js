/* Zapamätaj si poradie (Nudiho vláčik) a Nájdi votrelca */
const FARB=[["#e5392f","červená"],["#2474d4","modrá"],["#ffd23f","žltá"],["#2f9e4f","zelená"],["#7a4fd0","fialová"],["#ff8a1f","oranžová"],["#ff9ccb","ružová"],["#8b5a2b","hnedá"],["#2b2140","čierna"]];
const TVARY={kruh:'<circle cx="50" cy="50" r="38"/>',"štvorec":'<rect x="15" y="15" width="70" height="70" rx="5"/>',"trojuholník":'<path d="M50 11L91 84H9Z"/>',hviezda:'<path d="M50 7l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 39l31-4z"/>',srdce:'<path d="M50 88C-14 46 18 4 50 30 82 4 114 46 50 88z"/>',mesiac:'<path d="M66 10a42 42 0 100 80A50 50 0 0166 10z"/>',"kosoštvorec":'<path d="M50 6L84 50 50 94 16 50z"/>',"šesťuholník":'<path d="M28 13H72L94 50 72 87H28L6 50z"/>'};
const tvSvg=(t,f,o={})=>`<svg class="tv" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${o.r||0} 50 50) translate(${50-50*(o.m||1)} ${50-50*(o.m||1)}) scale(${o.m||1})" fill="${f}" stroke="#2b2140" stroke-width="5" stroke-linejoin="round">${TVARY[t]||t}</g>${o.x||""}</svg>`;
const emo=e=>`<span class="pe">${e}</span>`;

/* ================= Zapamätaj si poradie ================= */
/* kolo: n = vagónov, x = veci navyše, p = ukazuje sa po jednom, o = ukladá sa naopak */
const VLAK=[
{n:"Ľahké",p:"2 až 3 vagóny",h:1,cas:9,U:[{n:2},{n:3},{n:3},{n:3}]},
{n:"Stredné",p:"3 až 5 vagónov",h:2,cas:12,U:[{n:3},{n:4},{n:4,x:1},{n:5}]},
{n:"Ťažké",p:"4 až 6 vagónov, niečo je tam navyše",h:3,cas:14,U:[{n:4,p:1},{n:5,x:1},{n:5,p:1,x:1},{n:6,x:1}]},
{n:"Majstrovské",p:"5 až 7 vagónov, aj naopak",h:4,cas:15,U:[{n:5,p:1,x:2},{n:5,o:1,x:1},{n:6,p:1,x:2},{n:7,x:1}]}];
const LOKO=`<svg viewBox="0 0 120 110" aria-hidden="true"><g stroke="#2b2140" stroke-width="4" stroke-linejoin="round"><path d="M20 38V14H12V6H38V14H31V38Z" fill="#2b2140"/><rect x="8" y="38" width="66" height="44" rx="16" fill="#ff6f59"/><rect x="62" y="16" width="50" height="66" rx="8" fill="#ff6f59"/><rect x="56" y="8" width="62" height="13" rx="6" fill="#7a4fd0"/><rect x="69" y="28" width="36" height="32" rx="6" fill="#dff4ff"/><path d="M4 82H114V91H4z" fill="#ffd23f"/><circle cx="30" cy="92" r="14" fill="#fff"/><circle cx="62" cy="92" r="14" fill="#fff"/><circle cx="95" cy="92" r="14" fill="#fff"/></g><g fill="#2b2140"><circle cx="30" cy="92" r="4"/><circle cx="62" cy="92" r="4"/><circle cx="95" cy="92" r="4"/></g><circle cx="14" cy="56" r="6" fill="#ffd23f" stroke="#2b2140" stroke-width="3"/></svg>`;
sfx.tuuu=()=>{for(const t of[0,.32])[392,494,587].forEach(f=>tone(f,t,t?.55:.2,"triangle",.08))};
/* druhy vecí na zapamätanie: obrázky podľa témy, farby, tvary, farebné tvary (tie sú si podobné, len pre väčších) */
let vlakVeci=(d,n)=>{
  if(d==="farby")return shuffle(FARB).slice(0,n).map(f=>({h:tvSvg("kruh",f[0]),n:f[1]}));
  if(d==="tvary"){const F=shuffle(FARB.slice(0,7));return shuffle(Object.keys(TVARY)).slice(0,n).map((t,i)=>({h:tvSvg(t,F[i%7][0]),n:t}))}
  if(d==="mix"){const T=shuffle(["kruh","štvorec","trojuholník","hviezda","srdce"]).slice(0,3),F=shuffle(FARB.slice(0,5)).slice(0,3);return shuffle(T.flatMap(t=>F.map(f=>({h:tvSvg(t,f[0]),n:`${t}, ${f[1]}`})))).slice(0,n)}
  return shuffle(d.o).slice(0,n).map(x=>({h:emo(x[0]),n:x[1]}))};
HRY.push({k:"poradie",n:"Zapamätaj si poradie",v:"od 3 rokov",c:"#ffd98a",
e:IK(`<g stroke="#2b2140" stroke-width="2.500" stroke-linejoin="round"><path d="M3 45H61" stroke-width="3"/><rect x="4" y="24" width="17" height="17" rx="4" fill="#ff6f59"/><rect x="24" y="24" width="17" height="17" rx="4" fill="#8fd0ff"/><rect x="44" y="24" width="17" height="17" rx="4" fill="#b5d96a"/><g fill="#fff"><circle cx="12.500" cy="44" r="4"/><circle cx="32.500" cy="44" r="4"/><circle cx="52.500" cy="44" r="4"/></g></g><g font-family="'Baloo 2',sans-serif" font-weight="800" font-size="14" text-anchor="middle" fill="#2b2140"><text x="12.500" y="37.500">1</text><text x="32.500" y="37.500">2</text><text x="52.500" y="37.500">3</text></g><g transform="translate(32 13) scale(.44)">${IK_NUDI}</g>`),
run(el,win){
  const C=casovac(),TEM=PEXO.filter(x=>x.k!=="mix"&&x.k!=="zvuky");
  const hraj=L=>{
    const U=VLAK[L],tema=mechP("vlak",TEM,x=>x.k),druhy=shuffle(L>1?["farby","tvary","mix",0]:["farby","tvary",0,0]);let q=0,prve=0;overBack=()=>playGame(HRY.find(h=>h.k==="poradie"));
    const kolo=()=>{
      C.stop();const u=U.U[q],V=vlakVeci(druhy[q]||tema(),u.n+(u.x||0)).map((x,id)=>({...x,id})),rad=V.slice(0,u.n),ciel=u.o?[...rad].reverse():rad,vag=Array(u.n).fill(null),hot=Array(u.n).fill(false);let nast=[],chyb=0,ukaz=L?2:Infinity,stav="ukaz",vyb=null;
      el.className="stage vlk";
      el.innerHTML=`<div class="dots" id="vd">${U.U.map((_,i)=>`<i class="d ${i<q?"on":""}"></i>`).join("")}</div><p class="big" id="vq" aria-live="polite"></p><div class="vlak pride" id="vv"><div class="loko">${LOKO}<div class="gn" id="gn"></div><i class="dym"></i><i class="dym"></i></div>${vag.map((_,i)=>`<div class="vagon" data-v="${i}" style="--f:${["#8fd0ff","#b5d96a","#ffb3d1","#c7b8f5","#ffd23f","#9fe3cc","#ffb066"][i]}"><div class="korba" id="vk${i}"></div><b>${i+1}</b></div>`).join("")}</div><div class="nstp" id="vn"></div><div class="ktime" id="vt"><i id="vc"></i></div><div class="vtl" id="vb"></div><button type="button" class="act" id="vx">Ukončiť hru</button>`;
      mountNudi($("gn"),store.wear);sfx.tuuu();
      const text=t=>$("vq").innerHTML=t,vec=(x,c="")=>`<button type="button" class="pvec ${c}" data-x="${x.id}" aria-label="${x.n}" ${c==="ok"?"disabled":""}>${x.h}</button>`;
      const ZAD=u.o?"Teraz naopak! Posledný ide do vagóna 1.":"Kto kde sedel? Ulož ich späť!";
      const kresli=()=>{vag.forEach((x,i)=>{$("vk"+i).innerHTML=x?vec(x,hot[i]?"ok":vyb===x.id?"vyb":""):"";$("vk"+i).classList.toggle("prazd",!x)});$("vn").innerHTML=nast.map(x=>vec(x,vyb===x.id?"vyb":"")).join("");
        const pl=vag.every(Boolean);$("vb").innerHTML=stav==="hraj"?`${pl?'<button type="button" class="cta" id="vh">Odchod! 🚂</button>':""}<button type="button" class="act knap" id="vu" ${ukaz?"":"disabled"}>👀 Ukáž ešte raz${ukaz===Infinity?"":` (${ukaz})`}</button>`:"";
        if($("vh"))$("vh").onclick=over;if($("vu"))$("vu").onclick=()=>{if(!ukaz)return;ukaz--;chyb++;ukazka(true)}};
      /* ukážka: všetko naraz s časom, alebo po jednom */
      const ukazka=znova=>{stav="ukaz";vyb=null;const R=rad;$("vn").innerHTML="";$("vb").innerHTML="";$("vn").classList.remove("on");R.forEach((x,i)=>{$("vk"+i).innerHTML=u.p?"":vec(x);$("vk"+i).className="korba"+(u.p?" plach":"")});el.querySelectorAll(".vlak .pvec").forEach(b=>b.disabled=true);
        const koniec=()=>{C.stop();$("vt").classList.remove("on");R.forEach((_,i)=>$("vk"+i).className="korba plach");noise(.25,.14,800);C.po(()=>{stav="hraj";R.forEach((_,i)=>$("vk"+i).className="korba");if(!znova)nast=shuffle(V);$("vn").classList.add("on");text(ZAD);sfx.pop();kresli()},650)};
        if(u.p){text("Pozeraj, kto nastupuje!");const ms=L>2?950:1200;R.forEach((x,i)=>{C.po(()=>{$("vk"+i).className="korba";$("vk"+i).innerHTML=vec(x);tone(392+i*50,0,.16,"triangle",.16)},400+i*ms);C.po(()=>$("vk"+i).className="korba plach",400+i*ms+ms-130)});return C.po(koniec,500+R.length*ms)}
        text(R.length<4?"Zapamätaj si, kto kde sedí!":"Zapamätaj si poradie!");const cas=znova?4:U.cas,t0=Date.now();$("vt").classList.add("on");C.kazdych(()=>{const z=1-(Date.now()-t0)/1000/cas;$("vc").style.width=Math.max(0,z*100)+"%";if(z<=0)koniec()},100);
        $("vb").innerHTML='<button type="button" class="cta" id="vh">Pamätám si!</button>';$("vh").onclick=()=>{ac();koniec()}};
      /* presuny: i = vagón, -1 = nástupište */
      const daj=(id,i)=>{const x=V[id],od=vag.indexOf(x);if(i>=0&&hot[i]||od>=0&&hot[od])return;const tam=i>=0?vag[i]:null;if(tam===x)return;
        if(od>=0)vag[od]=null;else nast=nast.filter(y=>y!==x);if(i<0)nast.push(x);else{vag[i]=x;if(tam){if(od>=0)vag[od]=tam;else nast.push(tam)}}vyb=null;i<0?sfx.tap():tone(440+i*40,0,.14,"triangle",.18);kresli();if(vag.every(Boolean))mood($("gn"),"jump",700)};
      const over=()=>{const ok=vag.map((x,i)=>x===ciel[i]);if(ok.every(Boolean))return odchod();
        chyb++;ok.forEach((o,i)=>{if(o)hot[i]=true;else{nast.push(vag[i]);vag[i]=null}});sfx.no();mood($("gn"),"cud",900);const d=ok.filter(Boolean).length;text(d?`${d===1?"Jeden sedí správne":d<5?`${d} sedia správne`:`${d} sedí správne`}. Skús ostatných!`:"Pomiešali sa! Skús to znova.");kresli()};
      const odchod=()=>{stav="konec";hot.fill(true);nast=[];kresli();$("vn").classList.remove("on");if(!chyb)prve++;text(chyb?"Výborne, vláčik odchádza!":["Na prvýkrát! Tú-tú!","Pamäť ako slon! Tú-tú!","Presne tak! Tú-tú!"][rnd(3)]);sfx.tuuu();mood($("gn"),"dance");const r=$("vv").getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,16);C.po(()=>$("vv").classList.add("odide"),750);
        C.po(()=>{if(++q<U.U.length)return kolo();const a=U.U.length;win(prve===a?"Všetky vláčiky odišli na prvýkrát!":"Všetky vláčiky odišli!",U.h+(L&&prve===a?1:0),L?`Na prvýkrát: ${prve} z ${a}.${prve===a?" Hviezda navyše!":" Za všetky je hviezda navyše."}`:"")},calmMotion()?1100:2000)};
      /* ťahanie prstom; krátky ťuk pošle vec do prvého voľného vagóna alebo späť */
      let tah=null;const vagPod=(x,y)=>{const r=[...el.querySelectorAll(".vagon")].map(v=>[v.getBoundingClientRect(),+v.dataset.v]).filter(([r])=>x>r.left-8&&x<r.right+8&&y>r.top-12&&y<r.bottom+12).sort((a,b)=>Math.hypot(a[0].left+a[0].width/2-x,a[0].top+a[0].height/2-y)-Math.hypot(b[0].left+b[0].width/2-x,b[0].top+b[0].height/2-y));return r.length?r[0][1]:-1};
      const zrus=()=>{if(tah){tah.d&&tah.d.remove();tah.b.classList.remove("drz");tah=null}el.querySelectorAll(".vagon.nad").forEach(v=>v.classList.remove("nad"))};
      el.onpointerdown=e=>{const b=e.target.closest(".pvec");if(!b||b.disabled||stav!=="hraj"||tah)return;ac();tah={b,id:e.pointerId,x:e.clientX,y:e.clientY,d:null};try{b.setPointerCapture(e.pointerId)}catch(_){}};
      el.onpointermove=e=>{if(!tah||tah.id!==e.pointerId)return;if(!tah.d){if(Math.hypot(e.clientX-tah.x,e.clientY-tah.y)<8)return;const r=tah.b.getBoundingClientRect();tah.d=tah.b.cloneNode(true);tah.d.className="pvec let";tah.d.removeAttribute("data-x");tah.d.style.cssText=`width:${r.width}px;height:${r.height}px`;el.append(tah.d);tah.b.classList.add("drz");sfx.tap()}
        const s=el.getBoundingClientRect();tah.d.style.left=e.clientX-s.left+"px";tah.d.style.top=e.clientY-s.top+"px";const v=vagPod(e.clientX,e.clientY);el.querySelectorAll(".vagon").forEach(x=>x.classList.toggle("nad",+x.dataset.v===v&&!hot[v]))};
      let mimo=0;
      el.onpointerup=e=>{if(!tah||tah.id!==e.pointerId)return;const t=tah;zrus();mimo=Date.now();const id=+t.b.dataset.x;if(t.d){const v=vagPod(e.clientX,e.clientY);return daj(id,v)}tuk(id)};
      el.onpointercancel=e=>{if(tah&&tah.id===e.pointerId)zrus()};
      const tuk=id=>{const od=vag.indexOf(V[id]);if(od>=0)return daj(id,-1);const v=vag.findIndex(x=>!x);v<0?sfx.no():daj(id,v)};
      /* klávesnica a čítačka: klik bez dotyku */
      el.onclick=e=>{const b=e.target.closest(".pvec");if(b&&!b.disabled&&stav==="hraj"&&Date.now()-mimo>400)tuk(+b.dataset.x)};
      $("vx").onclick=()=>{C.stop();zrus();upr();rozlucka(el,q?`Odišlo vláčikov: ${q}. Hviezdu získaš, keď odídu všetky štyri.`:"‹Nudi¦Nudinka› sa teší na ďalší vláčik.",kolo)};
      text(u.o?"Pozor, dnes sa bude ukladať naopak!":"Vláčik prichádza!");C.po(()=>{if($("vv")){$("vv").classList.remove("pride");ukazka()}},calmMotion()?300:1150);
    };
    kolo();
  };
  const upr=()=>{el.onpointerdown=el.onpointermove=el.onpointerup=el.onpointercancel=el.onclick=null};
  el.innerHTML=`<p class="big">Zapamätaj si poradie</p><div class="lokuv">${LOKO}<div class="gn" id="gn"></div></div><p class="ktip">Pozri sa, kto sedí v ktorom vagóne. Keď vystúpia, ulož ich prstom späť.</p>${urovne(VLAK.map((b,i)=>[b.n,`${b.p}<br>${i?`najviac ${b.h+1} ⭐`:"1 ⭐"}`]),[5,7,9])}`;
  mountNudi($("gn"),store.wear);el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();el.querySelector(".plev").onclick=null;hraj(+b.dataset.l)}};
  return()=>{C.stop();upr();el.classList.remove("vlk")};
}});

/* ================= Nájdi votrelca ================= */
/* pravidlo platí pre všetko okrem votrelca: [úroveň, "Všetko ostatné …", skupina, votrelci] */
const VOTR=`0|sú zvieratká|🐶 pes,🐱 mačka,🐰 zajac,🐻 medveď,🐸 žaba,🐷 prasa,🐮 krava,🐔 sliepka|🚗 auto,🍎 jablko,⚽ lopta,👟 topánka,🌷 tulipán
0|je ovocie|🍎 jablko,🍌 banán,🍓 jahoda,🍇 hrozno,🍐 hruška,🍉 melón,🍒 čerešne|🐶 pes,🚗 auto,🧦 ponožka,🔑 kľúč
0|jazdí po ceste|🚗 auto,🚌 autobus,🚒 hasičské auto,🚜 traktor,🚑 sanitka,🚓 policajné auto|🐱 mačka,🍌 banán,🌷 tulipán,🧸 macko
0|je oblečenie|👕 tričko,👖 nohavice,👗 šaty,🧦 ponožky,🧥 kabát,🧤 rukavice|🍕 pizza,🐸 žaba,🚗 auto,⭐ hviezda
0|sú kvety|🌷 tulipán,🌻 slnečnica,🌹 ruža,🌺 ibištek,🌸 sakura|🚲 bicykel,🥄 lyžica,🐟 ryba,👟 topánka
0|sú hračky|🧸 macko,⚽ lopta,🪁 šarkan,🧩 puzzle,🪀 jojo,🎲 kocka|🥕 mrkva,🐔 sliepka,🌳 strom,🍞 chlieb
0|sa dá jesť|🍕 pizza,🍞 chlieb,🧀 syr,🍌 banán,🥕 mrkva,🍪 koláčik|🔑 kľúč,🚗 auto,📚 knihy,👓 okuliare
1|je zelenina|🥕 mrkva,🥦 brokolica,🌽 kukurica,🥒 uhorka,🧅 cibuľa,🥔 zemiak|🍓 jahoda,🍌 banán,🍰 torta,🍇 hrozno
1|je ovocie|🍎 jablko,🍌 banán,🍓 jahoda,🍇 hrozno,🍐 hruška,🍍 ananás,🍒 čerešne|🥕 mrkva,🥦 brokolica,🧀 syr,🍞 chlieb
1|sú sladkosti|🍬 cukrík,🍭 lízatko,🍫 čokoláda,🍩 šiška,🍪 koláčik,🧁 muffin|🥒 uhorka,🧀 syr,🥔 zemiak,🍗 kuracie stehno
1|sú hudobné nástroje|🎸 gitara,🎺 trúbka,🎻 husle,🥁 bubon,🎹 klavír,🎷 saxofón|🔨 kladivo,☂️ dáždnik,🎨 farby,🏀 lopta
1|žije vo vode|🐟 ryba,🐙 chobotnica,🐳 veľryba,🐬 delfín,🦈 žralok,🦑 kalmár|🐔 sliepka,🐱 mačka,🐘 slon,🦊 líška
1|sú vtáky|🐔 sliepka,🦉 sova,🦆 kačka,🦅 orol,🐧 tučniak,🦜 papagáj|🐰 zajac,🐻 medveď,🐸 žaba,🐟 ryba
1|má kolesá|🚗 auto,🚌 autobus,🚲 bicykel,🛴 kolobežka,🚜 traktor,🛹 skejtbord|⛵ plachetnica,🎈 balón,🐴 kôň,⛸️ korčuľa
1|patrí k zime|⛄ snehuliak,❄️ vločka,🎿 lyže,🛷 sánky,🧤 rukavice,🧣 šál|🌻 slnečnica,🏖️ pláž,🍉 melón,👙 plavky
1|patrí do školskej tašky|✏️ ceruzka,📏 pravítko,📕 učebnica,🖍️ pastelka,📓 zošit,✂️ nožnice|🍳 panvica,🔨 kladivo,🛏️ posteľ,🧹 metla
1|je zvieratko z farmy|🐮 krava,🐷 prasa,🐔 sliepka,🐴 kôň,🐑 ovca,🐐 koza|🦁 lev,🐘 slon,🐧 tučniak,🦒 žirafa
2|vie lietať|🦅 orol,✈️ lietadlo,🚁 vrtuľník,🦋 motýľ,🐝 včela,🚀 raketa|🐘 slon,🚂 vlak,🐢 korytnačka,🐧 tučniak
2|sú vtáky|🐔 sliepka,🦉 sova,🦆 kačka,🦅 orol,🐧 tučniak,🦜 papagáj,🦢 labuť|🦋 motýľ,🐝 včela,🦇 netopier
2|je studené|❄️ vločka,🍦 zmrzlina,⛄ snehuliak,🧊 ľad,🏔️ zasnežená hora|☕ čaj,🔥 oheň,🌋 sopka,🍲 polievka
2|býva do páru|🧦 ponožky,🧤 rukavice,👟 topánky,👂 uši,⛸️ korčule,👢 čižmy|🎩 klobúk,👃 nos,🎒 taška,🧣 šál
2|je guľaté|⚽ futbalová lopta,🏀 basketbalová lopta,🌍 zemeguľa,🎾 tenisová loptička,🌕 mesiac v splne,🎱 biliardová guľa|📦 krabica,📏 pravítko,🎲 kocka,🔺 trojuholník
2|svieti|☀️ slnko,💡 žiarovka,🔦 baterka,🕯️ sviečka,⭐ hviezda,🚦 semafor|🥄 lyžica,🧦 ponožka,🌳 strom,🪑 stolička
2|pláva po vode|⛵ plachetnica,🚢 loď,🚤 čln,🛶 kanoe,🦆 kačka,🦢 labuť|🚲 bicykel,🚌 autobus,🐔 sliepka
2|patrí do kuchyne|🍴 príbor,🥄 lyžica,🍳 panvica,🔪 nôž,🍽️ tanier,🥣 miska|🔨 kladivo,🧸 macko,🛏️ posteľ,🎸 gitara
2|sú domy a stavby|🏠 dom,🏰 hrad,🏫 škola,⛪ kostol,🏢 činžiak,🏥 nemocnica|🚌 autobus,🌳 strom
2|je zviera, ktoré sa liahne z vajca|🐔 sliepka,🦆 kačka,🐢 korytnačka,🐍 had,🐊 krokodíl,🦉 sova|🐱 mačka,🐮 krava,🐶 pes,🐰 zajac
2|ukazuje alebo meria čas|⏰ budík,⌚ hodinky,⏳ presýpacie hodiny,🕰️ hodiny,📅 kalendár|📏 pravítko,🔑 kľúč,📞 telefón,🧭 kompas
3|sú cicavce|🐶 pes,🐱 mačka,🐘 slon,🐳 veľryba,🦇 netopier,🐬 delfín,🐻 medveď|🐧 tučniak,🦈 žralok,🐊 krokodíl,🐢 korytnačka
3|je hmyz so šiestimi nohami|🐝 včela,🐞 lienka,🦋 motýľ,🐜 mravec,🦗 cvrček|🕷️ pavúk,🐌 slimák,🦂 škorpión
3|rastie na strome|🍎 jablko,🍐 hruška,🍒 čerešne,🍑 broskyňa,🍋 citrón,🌰 gaštan|🍓 jahoda,🍉 melón,🥕 mrkva,🌽 kukurica
3|rastie pod zemou|🥕 mrkva,🥔 zemiak,🧅 cibuľa,🧄 cesnak,🥜 arašidy|🍎 jablko,🌽 kukurica,🍇 hrozno,🥒 uhorka
3|potrebuje elektrinu alebo batériu|📱 mobil,💻 počítač,📺 televízor,💡 žiarovka,🔦 baterka,📻 rádio|📖 kniha,🕯️ sviečka,🥁 bubon,🚲 bicykel
3|je hudobný nástroj, do ktorého sa nefúka|🎸 gitara,🎻 husle,🥁 bubon,🎹 klavír,🪕 bendžo|🎺 trúbka,🎷 saxofón
3|je bylinožravec|🐮 krava,🐴 kôň,🐘 slon,🦒 žirafa,🐑 ovca,🐰 zajac,🦓 zebra|🦁 lev,🐺 vlk,🐊 krokodíl,🐯 tiger
3|je z mlieka|🧀 syr,🍦 zmrzlina,🥛 mlieko,🧈 maslo,🍫 mliečna čokoláda|🍯 med,🥚 vajce,🍞 chlieb,🍅 paradajka`.split("\n").map((r,i)=>{const [l,p,g,v]=r.split("|"),o=t=>t.split(",").map(x=>{const j=x.indexOf(" ");return {h:emo(x.slice(0,j)),n:x.slice(j+1),e:x.slice(0,j)}});return {id:"k"+i,l:+l,p,g:o(g),v:o(v)}});
/* úlohy, ktoré sa kreslia: vráti {p: pravidlo, g: skupina, v: votrelec} pre n obrázkov */
const jfar=()=>FARB[rnd(7)],rozne=(L,n)=>{const S=shuffle(L),o=[];while(o.length<n)o.push(S[o.length%S.length]);return o};
const cisl=(p,L,v)=>n=>({p,g:shuffle(L).slice(0,n-1).map(x=>({h:`<span class="cis">${x}</span>`,n:""+x})),v:{h:`<span class="cis">${v()}</span>`,n:""}});
const zcis=o=>{o.v.n=o.v.h.replace(/<[^>]+>/g,"");return o};
const L4=['<rect x="15" y="15" width="70" height="70"/>','<rect x="5" y="26" width="90" height="48"/>','<path d="M50 6L84 50 50 94 16 50z"/>','<path d="M28 22H72L94 80H6z"/>','<path d="M30 24H95L70 78H5z"/>','<rect x="28" y="6" width="44" height="88"/>'];
const KRES=[
{id:"t0",l:0,f:n=>{const f=rozne(FARB.slice(0,7),n);return {p:"sú tvary",g:shuffle(["kruh","štvorec","trojuholník","hviezda","srdce"]).slice(0,n-1).map((t,i)=>({h:tvSvg(t,f[i][0]),n:t})),v:rnd(2)?{h:emo("👣"),n:"stopy nôh"}:{h:emo("🐾"),n:"stopa labky"}}}},
{id:"r0",l:0,f:n=>{const Z=shuffle(PEXO.find(x=>x.k==="zviera").o),a={h:emo(Z[0][0]),n:Z[0][1]};return {p:"je rovnaké",g:Array(n-1).fill(a),v:{h:emo(Z[1][0]),n:Z[1][1]}}}},
{id:"r1",l:0,f:n=>{const F=shuffle(FARB.slice(0,5)),t=Object.keys(TVARY)[rnd(5)];return {p:"má rovnakú farbu",g:Array(n-1).fill({h:tvSvg(t,F[0][0]),n:F[0][1]}),v:{h:tvSvg(t,F[1][0]),n:F[1][1]+" farba"}}}},
{id:"r2",l:0,f:n=>{const f=jfar(),T=shuffle(["kruh","štvorec","trojuholník","hviezda","srdce"]);return {p:"má rovnaký tvar",g:Array(n-1).fill({h:tvSvg(T[0],f[0]),n:T[0]}),v:{h:tvSvg(T[1],f[0]),n:T[1]}}}},
{id:"t1",l:1,f:n=>{const f=rozne(FARB.slice(0,7),n),V=[["👣","stopy nôh"],["✋","ruka"],["🔑","kľúč"],["🍌","banán"]][rnd(4)];return {p:"sú tvary",g:shuffle(Object.keys(TVARY)).slice(0,n-1).map((t,i)=>({h:tvSvg(t,f[i][0]),n:t})),v:{h:emo(V[0]),n:V[1]}}}},
{id:"f1",l:1,f:n=>{const F=shuffle(FARB.slice(0,5)),T=shuffle(Object.keys(TVARY));return {p:"má rovnakú farbu",g:T.slice(0,n-1).map(t=>({h:tvSvg(t,F[0][0]),n:`${t}, ${F[0][1]}`})),v:{h:tvSvg(T[n-1],F[1][0]),n:`${T[n-1]}, ${F[1][1]} farba`}}}},
{id:"v1",l:1,f:n=>{const T=shuffle(["kruh","štvorec","trojuholník","hviezda","srdce"]),F=rozne(FARB.slice(0,7),n);return {p:"má rovnaký tvar",g:F.slice(1).map(f=>({h:tvSvg(T[0],f[0]),n:T[0]})),v:{h:tvSvg(T[1],F[0][0]),n:T[1]}}}},
{id:"m1",l:1,f:n=>{const Z=PEXO.find(x=>x.k==="zviera").o,z=Z[rnd(Z.length)];return {p:"je veľké",g:Array(n-1).fill({h:emo(z[0]),n:z[1]}),v:{h:`<span class="pe mal2">${z[0]}</span>`,n:`malý obrázok (${z[1]})`}}}},
{id:"s2",l:2,f:n=>{const a=rnd(4)*90,f=jfar()[0],s='<path d="M50 8L90 52H66V92H34V52H10z"/>';return {p:"ukazuje rovnakým smerom",g:Array(n-1).fill({h:tvSvg(s,f,{r:a}),n:"šípka"}),v:{h:tvSvg(s,f,{r:a+[90,180,270][rnd(3)]}),n:"šípka otočená inam"}}}},
{id:"b2",l:2,f:n=>{const T=rozne(Object.keys(TVARY).filter(t=>t!=="mesiac"&&t!=="trojuholník"),n),F=rozne([0,1,3,4,5].map(i=>FARB[i]),n),b='<circle cx="50" cy="51" r="11" fill="#fff" stroke="#2b2140" stroke-width="4"/>';return {p:"má v strede biely krúžok",g:T.slice(1).map((t,i)=>({h:tvSvg(t,F[i][0],{x:b}),n:t+" s krúžkom"})),v:{h:tvSvg(T[0],F[n-1][0]),n:T[0]+" bez krúžka"}}}},
{id:"h2",l:2,f:n=>{const F=rozne(FARB.slice(0,7),n),q=rnd(2);return {p:"má štyri rohy",g:shuffle(L4).slice(0,n-1).map((s,i)=>({h:tvSvg(s,F[i][0]),n:"štvoruholník"})),v:{h:tvSvg(q?"trojuholník":"šesťuholník",F[n-1][0]),n:q?"trojuholník":"šesťuholník"}}}},
{id:"p2",l:2,f:n=>{const k=3+rnd(3),v=k+(rnd(2)?1:-1),B=(m,f)=>tvSvg('<rect x="6" y="6" width="88" height="88" rx="18"/>',f[0],{x:shuffle([[28,28],[72,28],[28,72],[72,72],[50,50],[28,50],[72,50],[50,26],[50,74]]).slice(0,m).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8.500" fill="#fff" stroke="#2b2140" stroke-width="2.500"/>`).join("")}),F=rozne([0,1,3,4,5].map(i=>FARB[i]),n);return {p:`má ${k} ${k<5?"bodky":"bodiek"}`,g:Array.from({length:n-1},(_,i)=>({h:B(k,F[i]),n:`${k} bodky`})),v:{h:B(v,F[n-1]),n:`kartička, ktorá má ${v} ${v<5?"bodky":"bodiek"}`}}}},
{id:"c2",l:2,f:n=>zcis(cisl("sú čísla",[1,2,3,4,5,6,7,8,9],()=>"ABDEGKMR"[rnd(8)])(n))},
{id:"z3",l:3,f:n=>{const f=jfar()[0],s='<path d="M28 8H52V68H82V92H28z"/>',z='<path d="M72 8H48V68H18V92H72z"/>',R=()=>rnd(8)*45,q=rnd(2);return {p:"je ten istý tvar, len otočený",g:Array.from({length:n-1},()=>({h:tvSvg(q?z:s,f,{r:R(),m:.88}),n:"otočený tvar"})),v:{h:tvSvg(q?s:z,f,{r:R(),m:.88}),n:"tvar ako v zrkadle"}}}},
{id:"d3",l:3,f:n=>zcis(cisl("sú párne čísla",[2,4,6,8,10,12,14,16,18,20],()=>[3,5,7,9,11,13,15,17][rnd(8)])(n))},
{id:"n3",l:3,f:n=>zcis(cisl("sú nepárne čísla",[1,3,5,7,9,11,13,15,17,19],()=>[4,6,8,10,12,14,16][rnd(7)])(n))},
{id:"p3",l:3,f:n=>zcis(cisl("je násobok piatich",[5,10,15,20,25,30,35,40,45,50],()=>[12,18,23,27,34,41][rnd(6)])(n))},
{id:"a3",l:3,f:n=>zcis(cisl("sú samohlásky",["A","E","I","O","U","Y"],()=>"BDKLMRST"[rnd(8)])(n))},
{id:"x3",l:3,f:n=>{const s=7+rnd(6),P=q=>{const a=1+rnd(q-1);return `${a}+${q-a}`},O=new Set();while(O.size<n-1)O.add(P(s));const v=P(s+(rnd(2)?1:-1));return zcis({p:`má výsledok ${s}`,g:[...O].map(x=>({h:`<span class="cis pr">${x}</span>`,n:x})),v:{h:`<span class="cis pr">${v}</span>`,n:""}})}},
{id:"w3",l:3,f:n=>{const S=k=>[...MMZV[k][2],...MMZV[k][3]].filter(x=>x.s.length<10&&!x.s.includes(" ")),K=shuffle(Object.keys(MMZV).filter(k=>S(k).length>=n-1&&k!=="C")),a=S(K[0]),v=S(K[1]),t=x=>({h:`${emo(x.e)}<small>${x.s}</small>`,n:x.s});return {p:`sa začína na ${K[0]}`,g:shuffle(a).slice(0,n-1).map(t),v:t(v[rnd(v.length)])}}}];
const VOL=[{n:"Ľahké",p:"Zvieratká, ovocie, farby",h:1,m:4,N:6},{n:"Stredné",p:"Čo k čomu patrí",h:2,m:5,N:8},{n:"Ťažké",p:"Treba prísť na to, čo majú spoločné",h:3,m:6,N:8},{n:"Majstrovské",p:"Čísla, písmená a záludnosti",h:4,m:6,N:10}];
/* jedna úloha: miešajú sa obrázkové a kreslené, neopakujú sa, kým sa neminú */
let votrUloha=(z,m)=>{if(z.f)return z.f(m);return {p:z.p,g:shuffle(z.g).slice(0,m-1),v:z.v[rnd(z.v.length)]}};
HRY.push({k:"votrelec",n:"Nájdi votrelca",v:"od 3 rokov",c:"#c7b8f5",
e:IK(`<g stroke="#2b2140" stroke-width="2.500" stroke-linejoin="round"><circle cx="15" cy="16" r="10" fill="#ff6f59"/><rect x="34" y="6" width="19" height="19" rx="3" fill="#ffd23f"/><path d="M15 37l11 19H4z" fill="#8fd0ff"/><path d="M45 44L58 59" stroke-width="7" stroke-linecap="round"/><path d="M45 44L58 59" stroke="#ff8a1f" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="39" r="12.500" fill="#fff"/></g><g fill="#5fd3bd" stroke="#2b2140" stroke-width="1.500"><ellipse cx="40" cy="43" rx="5.500" ry="4.500"/><circle cx="33.500" cy="38" r="2.300"/><circle cx="38" cy="34" r="2.300"/><circle cx="43" cy="34" r="2.300"/><circle cx="47" cy="38" r="2.300"/></g>`),
run(el,win){
  const C=casovac();
  const hraj=L=>{
    const U=VOL[L],kat=mechP("votk"+L,VOTR.filter(x=>x.l===L),x=>x.id),kre=mechP("votr"+L,KRES.filter(x=>x.l===L),x=>x.id);let q=0,prve=0;overBack=()=>playGame(HRY.find(h=>h.k==="votrelec"));
    const kolo=()=>{
      C.stop();const z=votrUloha((q%2?kre:kat)(),U.m),T=shuffle([...z.g.map(x=>({...x})),{...z.v,v:1}]);let zle=0,pom=0,hot=false;
      el.className="stage vot";
      el.innerHTML=`<div class="dots">${Array.from({length:U.N},(_,i)=>`<i class="d ${i<q?"on":""}"></i>`).join("")}</div><div class="vhl"><div class="gn" id="gn"></div><p class="big" id="oq" aria-live="polite">Kto sem nepatrí?</p></div><div class="vkar ${U.m<5?"dva":""}" id="ok">${T.map((x,i)=>`<button type="button" class="vot1" data-i="${i}" aria-label="${x.n}" style="--d:${i*60}ms">${x.h}</button>`).join("")}</div><div class="vdol" id="od"><button type="button" class="act knap" id="oh">💡 Pomôž mi</button><button type="button" class="act" id="ox">Ukončiť hru</button></div>`;
      mountNudi($("gn"),store.wear);const B=[...$("ok").children];
      const dalej=()=>{C.stop();if(++q<U.N)return kolo();win(prve===U.N?"Všetci votrelci chytení na prvýkrát!":`Chytených votrelcov: ${U.N}`,U.h+(L&&prve===U.N?1:0),L?`Na prvýkrát: ${prve} z ${U.N}.${prve===U.N?" Hviezda navyše!":" Za všetkých je hviezda navyše."}`:"")};
      $("ok").onclick=e=>{const b=e.target.closest("[data-i]");if(!b||hot||b.disabled)return;const x=T[+b.dataset.i];
        if(!x.v){zle++;b.disabled=true;b.classList.add("nie");sfx.no();mood($("gn"),"cud",800);$("oq").textContent=zle>1?`Pozri: všetko ostatné ${z.p}.`:"Tento sem patrí. Hľadaj ďalej!";return}
        hot=true;if(!zle&&!pom)prve++;b.classList.add("mam");B.forEach(y=>{y.disabled=true;if(y!==b){y.classList.remove("nie");y.classList.add("spolu")}});sfx.win();mood($("gn"),"dance");const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,16);
        $("oq").textContent=["Prichytený!","Mám ťa, votrelec!","Detektív ako hrom!"][rnd(3)];$("od").innerHTML=`<p class="khelp"><span>Votrelec: <b>${esc(x.n)}</b>.<br>Všetko ostatné ${esc(z.p)}.</span></p><button type="button" class="cta" id="on">Ďalej</button>`;$("on").onclick=dalej;if(L<2)C.po(dalej,3600)};
      /* pomoc: prezradí pravidlo a dve veci, ktoré do skupiny patria, zhasnú */
      $("oh").onclick=()=>{pom=1;sfx.magic();$("oh").disabled=true;$("oq").textContent=`Všetko ostatné ${z.p}.`;shuffle(B.filter(b=>!T[+b.dataset.i].v&&!b.disabled)).slice(0,L?2:1).forEach(b=>{b.disabled=true;b.classList.add("nie")})};
      $("ox").onclick=()=>{C.stop();rozlucka(el,q?`Chytených votrelcov: ${q}. Hviezdu získaš, keď ich chytíš ${U.N}.`:"‹Nudi detektív¦Nudinka detektívka› sa teší na ďalší prípad.",kolo)};
    };
    kolo();
  };
  el.innerHTML=`<p class="big">Nájdi votrelca</p><div class="detek"><div class="gn" id="gn"></div><span aria-hidden="true">🔍</span></div><p class="ktip">Všetky obrázky majú niečo spoločné. Iba jeden sem nepatrí. Nájdeš ho?</p>${urovne(VOL.map((b,i)=>[b.n,`${b.p}<br>${i?`najviac ${b.h+1} ⭐`:"1 ⭐"}`]),[5,7,9])}`;
  mountNudi($("gn"),store.wear);el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  return()=>{C.stop();el.classList.remove("vot")};
}});
