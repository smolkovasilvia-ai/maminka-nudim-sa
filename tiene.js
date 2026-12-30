/* Tieňohra: tieň je ten istý obrázok, len celý čierny, takže vždy presne sedí */
const TIEZ="🐘 slon,🦒 žirafa,🐍 had,🐢 korytnačka,🦔 ježko,🐌 slimák,🦋 motýľ,🐟 ryba,🐙 chobotnica,🦀 krab,🐊 krokodíl,🐪 ťava,🐇 zajac,🐿️ veverička,🦆 kačka,🐓 kohút,🐄 krava,🐖 prasa,🐎 kôň,🦕 dinosaurus,🦂 škorpión,🦎 jašterica,🐧 tučniak,🦉 sova,🦇 netopier,🐁 myš,🐈 mačka,🐕 pes,🦢 labuť,🦚 páv,🐬 delfín,🦈 žralok,🦌 jeleň,🦘 klokan".split(",");
const TIEV="✂️ nožnice,🔑 kľúč,☂️ dáždnik,🚲 bicykel,✈️ lietadlo,🎸 gitara,🍌 banán,🍒 čerešne,🌵 kaktus,🌴 palma,🎈 balón,⚓ kotva,🔨 kladivo,🎺 trúbka,🚁 vrtuľník,🚀 raketa,🍄 huba,🍦 zmrzlina,🍓 jahoda,🥕 mrkva,👑 koruna,🔔 zvonček,🚗 auto,🚜 traktor,⛵ plachetnica,🏰 hrad,🌲 smrek,🎁 darček,☎️ telefón,🛴 kolobežka,👢 čižma,🧦 ponožky,🏆 pohár,🌙 mesiac".split(",");
const tieO=s=>{const i=s.indexOf(" ");return{e:s.slice(0,i),n:s.slice(i+1)}};
/* zvieratá, ktoré majú podobný tieň: pre staršie deti schválne spolu, pre malé nikdy */
const TIEP=["🐄🐎🐖🐕🐘🦌🐪","🐓🦆🦢🦚🐧🦉","🐟🐬🦈","🐇🐿️🐁🐈🦔","🐢🐌🦀","🐍🦎🐊🦕🦂","🍓🍒🥕","🚗🚜🚲🛴","🌲🌵🌴","🎈🌙","🔔🏆👑"];
const tiePar=(a,b)=>TIEP.some(s=>s.includes(a)&&s.includes(b));
const TIEH=["🎩","👑","🎀","🧢","👒"],TIED=["🎈","☂️","🎸","🌷","🔑","🍭"],TIEK=["🐰","🐱","🐻","🐸","🐭","🐷","🐮","🐵"];
const TIUR=[{n:"Nájdi tieň",p:"Ktorý tieň patrí obrázku?",h:1,N:6},{n:"Uhádni podľa tieňa",p:"Kto alebo čo sa skrýva?",h:2,N:7},{n:"Prezlečené zvieratká",p:"Tiene sa líšia len maličkosťou",h:3,N:6},{n:"Popletené tiene",p:"Viac vecí v jednom tieni",h:4,N:6}];
HRY.push({k:"tiene",n:"Tieňohra",v:"od 2 rokov",c:"#cdbdf2",
e:IK('<circle cx="24" cy="27" r="15" fill="#ffd23f" stroke="#2b2140" stroke-width="2.500"/><path d="M14 17l-3-9 10 4M34 17l3-9-10 4" fill="#ffd23f" stroke="#2b2140" stroke-width="2.500" stroke-linejoin="round"/><circle cx="19" cy="25" r="2" fill="#2b2140"/><circle cx="29" cy="25" r="2" fill="#2b2140"/><path d="M20 32q4 4 8 0" fill="none" stroke="#2b2140" stroke-width="2" stroke-linecap="round"/><g transform="translate(20 14)" fill="#3a2a63"><circle cx="24" cy="29" r="15"/><path d="M13 21l-3-13 13 6M35 21l3-13-13 6"/></g>'),
run(el,win){
  const C=casovac(),obl=o=>`<span class="tko"><i class="tkz">${o.k}</i><i class="tkh">${o.h}</i><i class="tkd">${o.d}</i></span>`;
  const hraj=L=>{
    const U=TIUR[L],VS=[...TIEZ,...TIEV].map(tieO),tah=mechP("tiene"+(L===1?1:0),VS,x=>x.n);let q=0,chyb=0;overBack=()=>playGame(HRY.find(h=>h.k==="tiene"));
    const kostra=(t,horny)=>{el.className="stage abc tie";el.innerHTML=`<div class="dots">${Array.from({length:U.N},(_,i)=>`<i class="d ${i<q?"on":""}"></i>`).join("")}</div><div class="vhl"><div class="gn" id="gn"></div><p class="big" id="tq" aria-live="polite">${t}</p></div><div class="tiv" id="tv">${horny}</div><div class="tim" id="tm"></div>`;mountNudi($("gn"),store.wear)};
    const dalej=()=>{C.stop();$("over").scrollTop=0;if(q===U.N)return win("Pred tebou sa žiadny tieň neschová!",U.h+(L&&!chyb?1:0),L?chyb?"Bez chyby je hviezda navyše.":"Bez jedinej chyby! Hviezda navyše.":"");kolo();q++};
    const dobre=(b,t)=>{sfx.pop();[659,880].forEach((f,i)=>tone(f,.08+i*.1,.25,"triangle",.15));const r=(b||$("tv")).getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,16);mood($("gn"),"jump",700);el.classList.add("svet");$("tq").textContent=t;C.po(dalej,1900)};
    const zle=b=>{chyb++;b.disabled=true;sfx.no();mood($("gn"),"sad",900)};
    const kolo=()=>{
      el.classList.remove("svet");
      if(L<2){const x=tah(),tazsie=q>2,n=L?tazsie?6:4:tazsie?4:3,zv=TIEZ.some(s=>s.startsWith(x.e+" ")),Z=shuffle(VS.filter(y=>y.e!==x.e&&(L?zv===TIEZ.some(s=>s.startsWith(y.e+" ")):true)));
        const pod=L&&tazsie?Z.filter(y=>tiePar(x.e,y.e)).slice(0,3):[],O=[x];for(const y of[...pod,...Z.filter(y=>!tiePar(x.e,y.e))])if(O.length<n&&!O.includes(y)&&(L||!O.some(o=>tiePar(o.e,y.e))))O.push(y);
        kostra(L?zv?"Ktoré zviera má tento tieň?":"Čo má takýto tieň?":"Ktorý tieň je môj?",`<span class="${L?"tien":""}">${x.e}</span>`);
        $("tm").innerHTML=shuffle(O).map(o=>`<button type="button" data-e="${o.e}" aria-label="${L?o.n:"Tieň"}"><span class="${L?"":"tien"}">${o.e}</span></button>`).join("");let hot=false;
        $("tm").onclick=e=>{const b=e.target.closest("button");if(!b||hot||b.disabled)return;if(b.dataset.e!==x.e)return zle(b);hot=true;b.classList.add("ok");dobre(b,velkym(x.n)+"!")}}
      else if(L===2){/* postavička v prezlečení: každý ďalší tieň má práve jednu vec inú */
        const o={k:TIEK[rnd(8)],h:TIEH[rnd(5)],d:TIED[rnd(6)]},klic=v=>v.k+v.h+v.d,O=[o],n=q>2?6:4;let i=0;while(O.length<n){const a=["k","h","d"][i++%3],Z={k:TIEK,h:TIEH,d:TIED}[a],v={...o,[a]:Z[rnd(Z.length)]};if(!O.some(w=>klic(w)===klic(v)))O.push(v)}
        kostra("Ktorý tieň je presne môj?",obl(o));$("tm").classList.add("tobl");$("tm").innerHTML=shuffle(O).map(v=>`<button type="button" data-e="${klic(v)}" aria-label="Tieň"><span class="tien">${obl(v)}</span></button>`).join("");let hot=false;
        $("tm").onclick=e=>{const b=e.target.closest("button");if(!b||hot||b.disabled)return;if(b.dataset.e!==klic(o))return zle(b);hot=true;b.classList.add("ok");dobre(b,"Áno, sedí klobúk aj ruka!")}}
      else{/* dva alebo tri obrázky cez seba */
        const n=q>2?3:2,m=q>2?8:6,O=shuffle(VS).slice(0,m),T=O.slice(0,n),mam=new Set(),P=n===2?[[-24,-6,-12],[24,8,14]]:[[-30,12,-10],[30,14,12],[0,-24,4]];
        kostra(`Ktoré ${n===2?"dve":"tri"} veci sú v tieni?`,`<span class="tien popl">${T.map((x,i)=>`<i style="--x:${P[i][0]}%;--y:${P[i][1]}%;--r:${P[i][2]}deg">${x.e}</i>`).join("")}</span>`);
        $("tm").classList.add("tstv");$("tm").innerHTML=shuffle(O).map(o=>`<button type="button" data-e="${o.e}" aria-label="${o.n}"><span>${o.e}</span></button>`).join("");
        $("tm").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled||mam.size===n)return;const x=T.find(t=>t.e===b.dataset.e);if(!x)return zle(b);if(mam.has(x.e))return;mam.add(x.e);b.classList.add("ok");tone(523*(1+mam.size*.2),0,.25,"triangle",.16);if(mam.size===n)dobre(null,T.map(t=>t.n).join(", ")+"!");else $("tq").textContent=n-mam.size===1?"Výborne! Ešte jedna.":"Výborne! Ešte dve."}}
    };
    dalej();
  };
  el.innerHTML=`<p class="big">Tieňohra</p><div class="detek"><div class="gn" id="gn"></div><span aria-hidden="true">🔦</span></div>${urovne(TIUR.map((b,i)=>[b.n,`${b.p}<br>${i?`najviac ${b.h+1} ⭐`:"1 ⭐"}`]),[3,5,7])}`;
  mountNudi($("gn"),store.wear);el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  return()=>{C.stop();el.classList.remove("svet")};
}});
