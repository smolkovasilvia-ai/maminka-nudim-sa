/* Cvičebnica, ruka a kreslenie: čiary, dokresli polovicu, kreslíme krok za krokom */
/* cesty v poli 300 × 220: [odkiaľ, kam, cesta] */
const CIARY=[
["🐝|🌼|M40 110H260","🌧️|🌱|M150 34V186","🐭|🧀|M44 40L256 180","🚗|🏠|M40 170H150V60H256","🐸|🍃|M40 160Q150 -20 260 160","⚽|🥅|M44 180L256 44","🚀|🌙|M150 186V36","🐌|🍓|M40 60H210V170","🐠|🐚|M40 60Q150 260 260 60","🐞|🍀|M44 180L150 50L256 180"],
["🐟|🐚|M36 110q28-70 56 0t56 0 56 0 56 0","🐇|🥕|M36 160q37-120 75 0q37-120 75 0q37-120 75 0","🐍|🥚|M40 40H210a35 35 0 0 1 0 70H90a35 35 0 0 0 0 70H260","🦖|🌋|M36 170L80 60L124 170L168 60L212 170L258 60","🚢|🏝️|M36 80q37 90 75 0q37 90 75 0q37 90 75 0","🎢|🎈|M36 170C90 170 90 40 150 40S210 170 262 170","🐦|🌳|M40 60C90 60 70 170 130 170S180 50 262 60","🧗|🏔️|M40 184V140H95V100H150V66H205V36H258"],
["✈️|☁️|M34 120H110A40 40 0 1 0 150 80A60 60 0 0 1 150 120H264","🐌|🏁|M150 112A14 14 0 0 1 178 112A30 30 0 0 1 118 112A46 46 0 0 1 210 112A62 62 0 0 1 86 112A78 78 0 0 1 242 112V190","🏰|👑|M34 150V80H76V150H118V80H160V150H202V80H244V150H270","🦋|🌸|M34 150C90 150 120 50 85 50S70 150 140 150S190 50 155 50S140 150 210 150S250 90 264 50","🐿️|🌰|M40 40H250V90H60V140H250V186H60","🎣|🐟|M50 34V140A45 45 0 0 0 140 140V90A40 40 0 0 1 220 90V184","⛸️|⭐|M150 60C70 -10 20 120 150 110C280 100 230 230 150 176C100 140 60 170 44 186","🐜|🍰|M36 60L70 30L104 60L70 90L104 120L138 90L172 120L138 150L172 180L262 180"]
].map(L=>L.map(x=>x.split("|")));
cvTyp({k:"ciary",n:"Čiary a vlnovky",s:"ruka",c:"#ffd0a8",i:"🖍️",N:4,do:7,w:"Ruka ti ide ako po masle!",t:"Choď prstom po ceste až do cieľa. Skús to bez zdvihnutia prsta.",
e:IK('<path d="M6 46q9-24 18 0t18 0 16-8" fill="none" stroke="#2b2140" stroke-width="9" stroke-linecap="round"/><path d="M6 46q9-24 18 0t18 0" fill="none" stroke="#ff6f59" stroke-width="5" stroke-linecap="round"/><path d="M34 34L52 8l8 6-18 25-9 4z" fill="#ffd23f" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/>'),
U:[{n:"Rovné cesty",p:"Čiary a oblúky",od:2},{n:"Vlny a zuby",p:"Cesta sa kľukatí",od:4},{n:"Slučky a špirály",p:"Skoro ako písanie",od:5}],
mk(l){const[a,b,d]=CIARY[l][rnd(CIARY[l].length)],sir=[34,28,22][l],F=PFAR[rnd(6)];return{id:d,q:`Choď prstom od <span class="hem">${a}</span> k <span class="hem">${b}</span>`,run(B,A){
  B.innerHTML=`<svg class="cvsv" id="ct" viewBox="0 0 300 220" role="img" aria-label="Cesta na obťahovanie"><path d="${d}" class="ccz" stroke-width="${sir+8}"/><path d="${d}" class="ccb" stroke-width="${sir}"/><path d="${d}" class="ccs"/><path d="${d}" id="cf" class="ccf" stroke="${F}" stroke-width="${sir-10}"/><text id="cc"></text><g id="cg"><circle r="19" class="ccp"/><text class="cct">${a}</text></g></svg><p>Polož prst na žltý krúžok.</p>`;
  const S=$("ct"),f=$("cf"),dl=f.getTotalLength(),n=Math.round(dl/6),P=Array.from({length:n+1},(_,i)=>f.getPointAtLength(dl*i/n));let i=0,drz=false,zdv=0,kon=false;
  const z=P[n];$("cc").textContent=b;$("cc").setAttribute("class","cct");$("cc").setAttribute("transform",`translate(${z.x} ${z.y})`);
  const kresli=()=>{f.style.strokeDasharray=`${dl*i/n} ${dl+9}`;f.style.opacity=i?1:0;$("cg").setAttribute("transform",`translate(${P[i].x} ${P[i].y})`)};
  const bod=e=>{const m=S.getScreenCTM();return{x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d}};
  const ide=ev=>{if(!drz||kon)return;const L=ev.getCoalescedEvents?ev.getCoalescedEvents():[];for(const w of L.length?L:[ev]){const b=bod(w);let d=true;while(d){d=false;for(let j=Math.min(n,i+5);j>i;j--)if(Math.hypot(P[j].x-b.x,P[j].y-b.y)<sir*.85){i=j;d=true;break}}}
    if(i>=n-1){i=n;kon=true;kresli();sfx.magic();if(zdv>5)A.zle();return A.ok("Dorazili sme do cieľa!")}kresli()};
  S.onpointerdown=ev=>{ev.preventDefault();const b=bod(ev);if(!kon&&Math.hypot(P[i].x-b.x,P[i].y-b.y)<36){drz=true;try{S.setPointerCapture(ev.pointerId)}catch(_){}ide(ev)}else if(!kon){const c=S.querySelector(".ccp");c.classList.remove("vol");void c.getBBox();c.classList.add("vol")}};
  S.onpointermove=ide;S.onpointerup=S.onpointercancel=()=>{if(drz&&!kon)zdv++;drz=false};kresli()}}}});

/* ľavé polovice; pravú dieťa doplní ako v zrkadle. Písmeno = farba */
const POLF={r:"#e5483b",z:"#2fa56d",m:"#2474d4",h:"#5b4032",o:"#ff9130",y:"#ffcf33",c:"#d13c8f"};
const POLKY=[
["Srdce|r|.X./XXX/XXX/.XX/..X","Domček|o|..X/.XX/XXX/XXX/XX.","Stromček|z|..X/.XX/XXX/..X/..X","Raketa|m|..X/.XX/.XX/XXX/X..","Huba|r|.XX/XXX/XXX/..X/..X","Pohár|y|XXX/XXX/.XX/..X/.XX","Kotva|m|..X/.XX/..X/X.X/.XX","Mrak|m|..X/.XX/XXX/XXX"],
["Motýľ|c|XX..X/XXX.X/XXXXX/.XXXX/..XXX/.XXXX/XXX.X/XX..X","Robot|m|..X../..XXX/..X.X/..XXX/XXXXX/X.XXX/..XXX/..XX.","Mačka|o|X..../XX.../XXXXX/X.XXX/XXXXX/XXXX./.XXXX/..XXX","Koruna|y|X...X/XX..X/XX.XX/XXXXX/XXXXX/X.X.X/XXXXX","Tulipán|c|..X.X/..XXX/..XXX/...XX/....X/.XX.X/..XXX/....X","Krab|r|XX.../X..X./XX.XX/.XXXX/.XXXX/XXXXX/X.X.X"],
["Jahoda|*|...zz/.zzzz/.rrrr/rryrr/rrrry/.ryrr/..rrr/...rr","Raketa|*|....r/...rr/...mm/...my/...mm/..rmm/.rrmm/....o","Lienka|*|...hh/..hhh/.rrrh/rrhrh/rrrrh/rhrrh/.rrrh/..rrh","Sova|*|h..../hh.hh/hyyhh/hyhyo/hyyho/hhhhh/.hhhh/..o.o","Domček|*|....r/...rr/..rrr/.rrrr/.yyyy/.ymyy/.yyhh/.yyhh","Kvet|*|..cc./.cccc/.ccyy/.ccyy/..ccc/..c.z/.zz.z/..zzz"]
].map(L=>L.map(x=>{const[n,f,r]=x.split("|");return{n,f,R:r.split("/")}}));
cvTyp({k:"polka",n:"Dokresli polovicu",s:"ruka",c:"#ffc2a1",i:"🪞",N:3,w:"Obe polovice sedia ako v zrkadle!",t:"Jedna polovica obrázka chýba. Vyfarbi políčka tak, aby bola rovnaká ako v zrkadle.",
e:IK('<g stroke="#2b2140" stroke-width="3" stroke-linejoin="round"><path d="M32 54L9 30C2 18 16 5 32 18z" fill="#ff6f59"/><path d="M32 54l23-24C62 18 48 5 32 18z" fill="#fff" stroke-dasharray="4 4"/></g><path d="M32 6v52" stroke="#2474d4" stroke-width="3" stroke-dasharray="5 4"/>'),
U:[{n:"Malé obrázky",p:"Jedna farba, málo políčok",od:4},{n:"Väčšie obrázky",p:"Jedna farba, veľa políčok",od:6},{n:"Farebné obrázky",p:"Vyberáš aj farbu",od:8}],
mk(l){const o=POLKY[l][rnd(POLKY[l].length)],w=o.R[0].length;return{id:o.n+l,q:"Dokresli druhú polovicu",run(B,A){
  const far=c=>c==="."?"":POLF[c==="X"?o.f:c],Z=[...new Set(o.R.join("").replace(/\./g,""))].sort(),treba=o.R.join("").replace(/\./g,"").length;let vyb=Z[0],mam=0,kon=false;
  B.innerHTML=`<div class="cvz" id="cz" style="--w:${w*2};--h:${o.R.length}">${o.R.map((r,y)=>[...r].map(c=>`<i style="background:${far(c)}"></i>`).join("")+[...r].reverse().map((c,x)=>`<button type="button" data-c="${c}" class="${x?"":"os"}" aria-label="Riadok ${y+1}, políčko ${x+1}"></button>`).join("")).join("")}</div>${l>1?`<div class="cvf" id="cp">${Z.map(c=>`<button type="button" data-f="${c}" aria-pressed="${c===vyb}" aria-label="Farba" style="background:${far(c)}"></button>`).join("")}</div>`:""}`;
  if($("cp"))$("cp").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;vyb=b.dataset.f;sfx.tap();$("cp").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
  $("cz").onclick=e=>{const b=e.target.closest("button");if(!b||kon||b.classList.contains("on"))return;if(b.dataset.c!==vyb){b.classList.remove("nie");void b.offsetWidth;b.classList.add("nie");A.zle();return}
    b.classList.add("on");b.style.background=far(vyb);mam++;tone(392*2**(mam%13/12),0,.14,"triangle",.14);if(mam===treba){kon=true;$("cz").classList.add("hot");sfx.magic();A.ok(`Hotovo! ${o.n}!`)}}}}}});

/* obrázky po krokoch v poli 200 × 200 */
const KROKY=[[
{n:"Slniečko",K:["M100 60A40 40 0 1 0 100.1 60","M100 46V20M100 154V180M46 100H20M154 100H180","M62 62L44 44M138 62L156 44M62 138L44 156M138 138L156 156","M86 92V94M114 92V94M82 112Q100 130 118 112"]},
{n:"Rybka",K:["M36 100Q90 40 144 100Q90 160 36 100","M144 100L178 68V132L144 100","M64 90V93","M92 74Q106 100 92 126","M112 92Q124 100 112 108"]},
{n:"Domček",K:["M50 90H150V170H50Z","M40 90L100 36L160 90Z","M88 170V126H112V170","M62 104H80V122H62ZM120 104H138V122H120Z"]},
{n:"Kvietok",K:["M100 58A16 16 0 1 0 100.1 58","M100 58A17 17 0 1 1 101 58M116 74A17 17 0 1 1 116 75","M100 90A17 17 0 1 1 99 90M84 74A17 17 0 1 1 84 73","M100 124V184","M100 164Q70 160 66 134Q96 138 100 164"]},
{n:"Loďka",K:["M36 130H164L142 164H58Z","M100 130V40","M100 44L150 118H100","M90 60L58 118H90Z","M20 176Q40 164 60 176T100 176T140 176T180 176"]},
{n:"Balón",K:["M100 26C50 26 50 90 100 126C150 90 150 26 100 26","M92 134L100 126L108 134Z","M100 134Q80 152 100 166T96 190","M78 54Q82 44 92 42"]}],[
{n:"Mačka",K:["M100 60A46 42 0 1 0 100.1 60","M62 74L58 32L90 60M138 74L142 32L110 60","M82 94V98M118 94V98M94 112H106L100 119Z","M100 119Q92 130 84 122M100 119Q108 130 116 122","M70 110L38 104M70 118L38 122M130 110L162 104M130 118L162 122"]},
{n:"Auto",K:["M24 130V100H60L78 66H126L148 100H178V130Z","M56 114A18 18 0 1 0 56.1 114M146 114A18 18 0 1 0 146.1 114","M84 74H98V98H70ZM106 74H122L136 98H106Z","M56 126A6 6 0 1 0 56.1 126M146 126A6 6 0 1 0 146.1 126","M24 112H34M168 112H178M104 106V126"]},
{n:"Snehuliak",K:["M100 108A38 38 0 1 0 100.1 108","M100 54A28 28 0 1 0 100.1 54","M72 58H128M82 58V26H118V58","M92 76V78M108 76V78M100 84L122 90L100 94","M100 124V126M100 142V144M100 160V162","M64 130L30 104M136 130L170 104M40 112L28 118M160 112L172 118"]},
{n:"Zajac",K:["M100 84A34 34 0 1 0 100.1 84","M84 88Q60 20 82 18Q100 22 96 84","M116 88Q140 20 118 18Q100 22 104 84","M88 112V115M112 112V115M95 124H105L100 130Z","M100 130V138M92 138H108V148H92ZM100 138V148","M76 144Q50 190 100 190Q150 190 124 144"]},
{n:"Raketa",K:["M100 20Q136 60 128 140H72Q64 60 100 20","M100 68A14 14 0 1 0 100.1 68","M72 104L44 150L72 140M128 104L156 150L128 140","M86 140V152H114V140","M90 152L100 188L110 152","M75 60H125"]},
{n:"Dinosaurus",K:["M40 66Q40 40 66 42Q90 44 88 72L92 100Q140 76 160 124Q166 146 186 156","M40 66Q54 74 66 70L72 118Q74 138 86 144","M86 144V180H104V152H134V180H152V148Q170 156 186 156","M58 54V57","M92 96L100 82L108 92L118 80L126 90L138 84L144 98"]}]];
cvTyp({k:"krok",n:"Kreslíme krok za krokom",s:"ruka",c:"#ffe0b8",i:"🎨",N:1,w:"Z teba bude maliar aj maliarka!",t:"‹Nudi¦Nudinka› ti ukáže čiaru a ty ju prstom nakreslíš. Kúsok po kúsku vznikne obrázok.",
e:IK('<rect x="5" y="8" width="42" height="48" rx="5" fill="#fff" stroke="#2b2140" stroke-width="3"/><path d="M13 44V30l13-12 13 12v14z" fill="none" stroke="#ff6f59" stroke-width="4" stroke-linejoin="round"/><path d="M36 48L54 20l7 5-18 28-9 3z" fill="#8fd0ff" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/>'),
U:[{n:"Ľahké obrázky",p:"Slniečko, rybka, domček",od:4},{n:"Ťažšie obrázky",p:"Mačka, auto, dinosaurus",od:6}],
mk(l){const o=mechP("krok"+l,KROKY[l],x=>x.n)();return{id:o.n,q:"Nakresli oranžovú čiaru",run(B,A){let k=0,cie=[],F="#2b2140",drz=null;
  B.innerHTML=`<svg class="cvsv kr" id="ck" viewBox="0 0 200 200" role="img" aria-label="${o.n}"><g id="ch"></g><g id="cm"></g></svg><div class="cvf" id="cp">${["#2b2140",...PFAR.slice(0,4),"#ff9130"].map((c,i)=>`<button type="button" data-f="${c}" aria-label="Farba" aria-pressed="${!i}" style="background:${c}"></button>`).join("")}</div><div class="srad"><button type="button" class="act" id="cu">Zmazať krok</button><button type="button" class="cta" id="cd" disabled>Ďalej</button></div>`;
  const S=$("ck"),M=$("cm"),bod=e=>{const m=S.getScreenCTM();return[(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d].map(x=>+x.toFixed(1))},tah=()=>cie.filter(c=>c.k===k).reduce((s,c)=>s+c.dl,0);
  const krok=()=>{$("ch").innerHTML=`<path d="${o.K[k]}"/>`;const d=$("ch").firstChild.getTotalLength();A.treba=d*.35;$("cd").disabled=true;$("cd").textContent=k<o.K.length-1?"Ďalej":"Hotovo";A.q(`Krok ${k+1} z ${o.K.length}: nakresli oranžovú čiaru`)};
  S.onpointerdown=e=>{if(k>=o.K.length)return;e.preventDefault();try{S.setPointerCapture(e.pointerId)}catch(_){}const p=bod(e);M.insertAdjacentHTML("beforeend",`<path stroke="${F}" d="M${p}l.1 0"/>`);drz={k,el:M.lastChild,d:"M"+p,p,dl:3};cie.push(drz)};
  S.onpointermove=e=>{if(!drz)return;for(const w of(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])){const p=bod(w),d=Math.hypot(p[0]-drz.p[0],p[1]-drz.p[1]);if(d<1.5)continue;drz.dl+=d;drz.p=p;drz.d+="L"+p}drz.el.setAttribute("d",drz.d+"l.1 0");if(tah()>=A.treba)$("cd").disabled=false};
  S.onpointerup=S.onpointercancel=()=>{drz=null;if(tah()>=A.treba)$("cd").disabled=false};
  $("cp").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;F=b.dataset.f;sfx.tap();$("cp").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
  $("cu").onclick=()=>{cie=cie.filter(c=>{if(c.k===k)c.el.remove();return c.k!==k});$("cd").disabled=true;sfx.tap()};
  $("cd").onclick=()=>{k++;if(k<o.K.length){sfx.pop();return krok()}$("ch").innerHTML="";$("cp").remove();$("cu").parentNode.remove();sfx.magic();A.ok(`${o.n} od teba!`,"<b>Skús to aj na papier</b>Vezmi si ceruzku a nakresli obrázok ešte raz, tentoraz bez pomoci.")};krok()}}}});
