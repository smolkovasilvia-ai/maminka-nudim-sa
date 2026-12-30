/* Hry, ktoré hrávali už rodičia: Lodičky, Zachráň Nudiho (šibenica), Pantomíma, Piškvorky, Čo zmizlo?
   Všetky patria medzi Overené klasiky, body a poukážky rieši bodovanie() v klasiky.js. */
const velkym=s=>s[0].toUpperCase()+s.slice(1),hraciV=()=>hraci().map(velkym);
const malym=n=>["Rodič","Dieťa","Súper"].includes(n)?n.toLowerCase():n;
/* základné písmeno bez dĺžňa a mäkčeňa */
const zakl=c=>c.normalize("NFD")[0].toUpperCase();
const casovac=()=>{const T=[];return {po:(f,ms)=>{const t=setTimeout(f,ms);T.push(()=>clearTimeout(t))},kazdych:(f,ms)=>{const t=setInterval(f,ms);T.push(()=>clearInterval(t));return ()=>clearInterval(t)},stop:()=>T.splice(0).forEach(f=>f())}};
/* výber náročnosti s menom dieťaťa, ktorému podľa veku sadne */
const urovne=(L,hr)=>{const deti=store.kids.map(k=>[menoD(k),hr.filter(h=>k.age>=h).length]);return `<div class="plev">${L.map((U,i)=>{const d=deti.filter(x=>x[1]===i).map(x=>esc(x[0])).join(", ");return `<button type="button" data-l="${i}"><b>${U[0]}</b><span>${U[1]}</span>${d?`<small class="kto">${d}</small>`:""}</button>`}).join("")}</div>`};
/* kto s kým, keď je hráčov viac ako dvaja */
const dvojica=(el,H,f)=>{if(H.length<3)return f([H[0],H[1]||"Súper"]);const P=H.flatMap((a,i)=>H.slice(i+1).map(b=>[a,b]));volba(el,"Kto bude hrať?",P.map(p=>["🤝",`${esc(p[0])} a ${esc(malym(p[1]))}`]),i=>f(P[i]))};
const NUDI_IK=`<svg class="nik" viewBox="-25 -27 50 50" aria-hidden="true">${IK_NUDI}</svg>`;
const nova=h=>{KLASIKY.push(h);KLASIKA_K[h.id]=h};

/* ================= Lodičky (v mori sa schovávajú zvieratká) ================= */
/* zvieratko je kreslené po políčkach: každé políčko ukazuje svoj výrez, takže pri zásahu vykukne len kúsok */
const MORE=[{n:5,z:[3,2,2],t:"Malé more",p:"5 × 5, tri zvieratká"},{n:7,z:[4,3,3,2,2],t:"Veľké more",p:"7 × 7, päť zvieratiek"}];
const ZVMOR=[["#4d8fe0","#cfe4ff","veľryba"],["#8b97ab","#eef2f8","žralok"],["#46c3c9","#dcfafa","delfín"],["#ff8a3c","#ffe3cb","rybka"],["#d868c4","#ffdcf7","rybka"]];
/* podľa dĺžky vyberie druhy, aby v jednom mori neboli dve rovnaké */
const druhy=L=>{const p=L.length===3?[1,3,4]:[0,1,2,3,4];return L.map((d,i)=>({d,k:p[i]}))};
const zvSvg=(z,vb,zvis)=>{const w=z.d*40,[c,b]=ZVMOR[z.k];return `<svg viewBox="${vb}" aria-hidden="true"><g ${zvis?'transform="translate(40 0) rotate(90)"':""} stroke="#2b2140" stroke-width="2" stroke-linejoin="round"><path d="M${w-13} 20L${w-3} 7Q${w-9} 20 ${w-3} 33Z" fill="${c}"/>${z.k===1?`<path d="M${w/2-6} 10Q${w/2+2} 0 ${w/2+9} 1Q${w/2+6} 7 ${w/2+10} 11Z" fill="${c}"/>`:""}<path d="M4 21Q5 7 21 7H${w-30}Q${w-15} 9 ${w-10} 20Q${w-15} 31 ${w-30} 34H21Q6 34 4 21Z" fill="${c}"/><path d="M7 26Q${w/2-6} 29 ${w-20} 27Q${w-24} 33 ${w-31} 33H21Q10 33 7 26Z" fill="${b}" stroke="none"/>${z.k===3?`<path d="M31 8Q36 20 31 33M43 8Q48 20 43 33" fill="none" stroke="#fff" stroke-width="4"/>`:z.k===4?`<g fill="#fff" stroke="none" opacity=".75"><circle cx="34" cy="14" r="3"/><circle cx="45" cy="18" r="3"/><circle cx="54" cy="13" r="2.500"/></g>`:""}<circle cx="17" cy="16" r="4.500" fill="#fff" stroke-width="1.500"/><circle cx="16" cy="16.500" r="2.200" fill="#2b2140" stroke="none"/><path d="M8 24Q13 29 20 25" fill="none" stroke-width="2" stroke-linecap="round"/></g></svg>`};
const zvCele=z=>zvSvg(z,`0 0 ${z.d*40} 40`),zvKus=(z,q)=>z.v?zvSvg(z,`0 ${q*40} 40 40`,1):zvSvg(z,`${q*40} 0 40 40`);
const zvPol=(z,n)=>Array.from({length:z.d},(_,q)=>z.v?(z.y+q)*n+z.x:z.y*n+z.x+q);
/* náhodné more, zvieratká sa neprekrývajú */
function novMore(U){for(;;){const o=new Set(),Z=[];for(const z of druhy(U.z)){let ok=false;for(let p=0;p<80&&!ok;p++){const v=rnd(2),x=rnd(v?U.n:U.n-z.d+1),y=rnd(v?U.n-z.d+1:U.n),c={...z,v,x,y},L=zvPol(c,U.n);if(L.some(i=>o.has(i)))continue;L.forEach(i=>o.add(i));Z.push(c);ok=true}if(!ok)break}if(Z.length===U.z.length)return Z}}
/* kde hľadá Nudi. T: kde už bol (0 voda, 1 zásah), hotove: políčka celých nájdených zvieratiek; vidí len to, čo hráč */
function lodTah(T,n,hotove,naj,sikovny){
  const V=T.map((t,i)=>t===undefined?i:-1).filter(i=>i>=0),sus=i=>[i%n?i-1:-1,i%n<n-1?i+1:-1,i-n,i+n].filter(j=>j>=0&&j<n*n);
  const Z=T.map((t,i)=>t===1&&!hotove.has(i)?i:-1).filter(i=>i>=0);
  if(Z.length&&(sikovny||Math.random()<.7)){
    let K=[];if(sikovny)for(const a of Z)for(const b of sus(a))if(Z.includes(b)){const c=a+(a-b);if(sus(a).includes(c)&&T[c]===undefined)K.push(c)}
    if(!K.length)K=Z.flatMap(sus).filter(j=>T[j]===undefined);if(K.length)return K[rnd(K.length)]}
  if(!sikovny)return V[rnd(V.length)];
  /* kam sa ešte zmestí najväčšie nenájdené zvieratko */
  const s=new Map();for(let i=0;i<n*n;i++)for(const v of[0,1]){if((v?(i/n|0):i%n)+naj>n)continue;const L=Array.from({length:naj},(_,q)=>i+q*(v?n:1));if(L.every(j=>T[j]===undefined))L.forEach(j=>s.set(j,(s.get(j)||0)+1))}
  const m=Math.max(0,...s.values()),K=[...s].filter(x=>x[1]>=m-1).map(x=>x[0]);return K.length?K[rnd(K.length)]:V[rnd(V.length)];
}
sfx.clup=()=>{noise(.3,.22,900);tone(420,0,.16,"sine",.12,180)};
nova({k:"kl_lod",id:"lodicky",n:"Lodičky",v:"od 5 rokov",c:"#7fd3ee",
e:IK(`<circle cx="32" cy="32" r="27" fill="#2f8fd0" stroke="#2b2140" stroke-width="2.500"/><g transform="translate(9 13) scale(.92)" stroke="#2b2140" stroke-width="2.500" stroke-linejoin="round"><path d="M38 15q3-8 11-9-2 6 0 10z" fill="#ff8a3c"/><path d="M3 22Q5 7 20 7q16 0 23 13-7 13-23 13Q5 33 3 22z" fill="#ff8a3c"/><circle cx="14" cy="17" r="5" fill="#fff" stroke-width="2"/><circle cx="13" cy="17.500" r="2" fill="#2b2140" stroke="none"/></g><path d="M6 43q6-6 13 0t13 0 13 0 13 0q-5 16-26 16T6 43z" fill="#8fe0ff" stroke="#2b2140" stroke-width="2.500" stroke-linejoin="round"/>`),
run(el,win){
  const B=bodovanie(el,win,this),h=this,C=casovac(),H=hraciV();
  const hraj=(nudi,U,M)=>{
    C.stop();overBack=()=>playGame(h);const n=U.n,Mo=[null,null],T=[Array(n*n).fill(undefined),Array(n*n).fill(undefined)];
    const znova=()=>hraj(nudi,U,nudi?M:[M[1],M[0]]),hladam=(z,i)=>zvPol(z,n).indexOf(i);
    /* more hráča s: vsetko = ukáž aj nenájdené */
    const mriezka=(s,vsetko)=>Array.from({length:n*n},(_,i)=>{const t=T[s][i],z=Mo[s].find(z=>hladam(z,i)>=0),cel=z&&zvPol(z,n).every(j=>T[s][j]===1);return `<button type="button" data-i="${i}" class="${t===0?"voda":t===1?"zas":""} ${cel?"cele":""} ${vsetko&&z&&t!==1?"nenaj":""}" aria-label="Riadok ${(i/n|0)+1}, stĺpec ${i%n+1}${t===0?", voda":t===1?", zvieratko":""}">${z&&(t===1||vsetko)?zvKus(z,hladam(z,i)):t===0?"<i></i>":""}</button>`}).join("");
    const najdene=s=>Mo[s].filter(z=>zvPol(z,n).every(j=>T[s][j]===1));
    /* schovávanie: ťuk vyberie, druhý ťuk otočí, ťuk do vody presunie */
    const schovaj=(s,dalej)=>{let vyb=-1;Mo[s]=novMore(U);
      const L=()=>{$("lm").innerHTML=Array.from({length:n*n},(_,i)=>{const k=Mo[s].findIndex(z=>hladam(z,i)>=0);return `<button type="button" data-i="${i}" class="${k>=0&&k===vyb?"vyb":""}" aria-label="Riadok ${(i/n|0)+1}, stĺpec ${i%n+1}${k>=0?", "+ZVMOR[Mo[s][k].k][2]:""}">${k>=0?zvKus(Mo[s][k],hladam(Mo[s][k],i)):""}</button>`}).join("")};
      /* keď sa zvieratko na miesto nezmestí, posunie sa na najbližšie voľné, najviac o jeho dĺžku */
      const skus=c=>{const o=new Set(Mo[s].filter((_,q)=>q!==vyb).flatMap(z=>zvPol(z,n))),K=[];
        for(let y=0;y<=n-(c.v?c.d:1);y++)for(let x=0;x<=n-(c.v?1:c.d);x++){const z={...c,x,y},v=Math.abs(x-c.x)+Math.abs(y-c.y);if(v<=c.d&&!zvPol(z,n).some(i=>o.has(i)))K.push([v,z])}
        if(!K.length){sfx.no();$("lm").classList.remove("tras");void $("lm").offsetWidth;return $("lm").classList.add("tras")}
        Mo[s][vyb]=K.sort((a,b)=>a[0]-b[0])[0][1];sfx.pop();L()};
      el.innerHTML=`<p class="big">${nudi?"Schovaj zvieratká":`${esc(M[s])}, schovaj zvieratká`}</p><p class="ktip">${nudi?"":"Ostatní sa nepozerajú! "}Ťukni na zvieratko a potom do vody, kam má ísť. Ďalším ťuknutím naň ho otočíš.</p><div class="mor" id="lm" style="--n:${n}"></div><button type="button" class="act" id="ln">🎲 Schovať náhodne</button><button type="button" class="cta" id="lh">Hotovo!</button>`;L();
      $("lm").onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;const i=+b.dataset.i,k=Mo[s].findIndex(z=>hladam(z,i)>=0);
        if(k>=0&&k!==vyb){vyb=k;sfx.tap();return L()}if(k>=0)return skus({...Mo[s][k],v:Mo[s][k].v?0:1});if(vyb<0)return sfx.no();skus({...Mo[s][vyb],x:i%n,y:i/n|0})};
      $("ln").onclick=()=>{Mo[s]=novMore(U);vyb=-1;sfx.magic();L()};$("lh").onclick=()=>{ac();sfx.clup();dalej()}};
    /* na = kto hľadá, hľadá vždy v mori toho druhého */
    let na=0,stoj=false;
    const obraz=t=>{const c=nudi?1:1-na;
      el.innerHTML=`<p class="big lt" id="lt" aria-live="polite">${t}</p><div class="lzv" id="lz"></div><div class="mor" id="lm" style="--n:${n}"></div>${nudi?`<div class="lmoje"><div class="gn" id="gn"></div><div><b>Tvoje more</b><div class="mor mini" id="lj" style="--n:${n}"></div></div></div>`:""}<button type="button" class="act" id="lk">Ukončiť hru</button>`;
      if(nudi)mountNudi($("gn"),store.wear);kresli();
      $("lm").onclick=e=>{const b=e.target.closest("[data-i]");if(!b||stoj||nudi&&na)return;const i=+b.dataset.i;if(T[c][i]!==undefined)return sfx.no();pozri(c,i)};
      $("lk").onclick=()=>{C.stop();dohrat(-1)}};
    const kresli=(p=-1,s=-1)=>{const c=nudi?1:1-na,N=najdene(c);$("lm").innerHTML=mriezka(c);$("lm").classList.toggle("cak",stoj||!!(nudi&&na));
      $("lz").innerHTML=Mo[c].map(z=>`<span class="${N.includes(z)?"je":""}" style="--d:${z.d}">${zvCele(z)}</span>`).join("");if(nudi){$("lj").innerHTML=mriezka(0,true);$("lj").querySelectorAll("button").forEach(b=>{b.disabled=true;b.tabIndex=-1})}
      if(p>=0){const q=(nudi&&s===0?$("lj"):$("lm")).children[p];q.classList.add("nov");const r=q.getBoundingClientRect();if(T[s][p]===1)spark(r.left+r.width/2,r.top+r.height/2,10);else skrupiny(r.left+r.width/2,r.top+r.height/2,["#fff","#bdeeff"])}};
    const pozri=(s,i)=>{const z=Mo[s].find(z=>hladam(z,i)>=0);T[s][i]=z?1:0;const cel=z&&zvPol(z,n).every(j=>T[s][j]===1),vs=z&&najdene(s).length===Mo[s].length,ja=!nudi||!na;stoj=true;kresli(i,s);
      if(cel){ja?sfx.win():sfx.giggle()}else if(z){sfx.pop();tone(784,.05,.2,"triangle",.16)}else sfx.clup();
      $("lt").textContent=vs?"Všetky sú nájdené!":cel?`${ja?"Našli ste":"‹Nudi našiel¦Nudinka našla›"} zvieratko: ${ZVMOR[z.k][2]}!`:z?ja?"Niečo tam je! Hľadaj ďalej.":"‹Nudi niečo našiel¦Nudinka niečo našla›!":ja?"Čľup! Len voda.":"Čľup! ‹Nudi netrafil¦Nudinka netrafila›.";
      if(nudi)mood($("gn"),z?ja?"cud":"dance":ja?"smiech":"cud",900);
      if(vs)return C.po(()=>dohrat(na),1300);
      C.po(()=>{stoj=false;if(!z)na=1-na;tah(!z)},z?ja?350:950:1000)};
    const tah=zmena=>{if(!nudi){if(zmena)obraz(`Hľadá ${esc(malym(M[na]))}`);else kresli();return}
      kresli();if(!na){if(zmena)$("lt").textContent="Si na ťahu, ťukni do vody!";return}
      $("lt").textContent="‹Nudi¦Nudinka› hľadá v tvojom mori…";
      C.po(()=>{const hot=new Set(najdene(0).flatMap(z=>zvPol(z,n))),naj=Math.max(...Mo[0].filter(z=>!najdene(0).includes(z)).map(z=>z.d));pozri(0,lodTah(T[0],n,hot,naj,n>5&&Math.random()>.25))},650+rnd(400))};
    /* v = víťaz, -1 = ukončené skôr */
    const dohrat=v=>{C.stop();stoj=true;const poc=s=>najdene(1-s).length,ciel=U.z.length,prvy=nudi?"Ty":M[0];
      const t=`<p class="big">${v<0?"Koniec hry":nudi?v?"Tentoraz ‹vyhral Nudi¦vyhrala Nudinka›":"‹Nudi je porazený¦Nudinka je porazená›!":`Vyhráva ${esc(malym(M[v]))}!`}</p><ol class="mpor">${[0,1].map(s=>`<li><span>${v===s?"👑":""}</span><b>${esc(s?M[1]:prvy)}</b><strong>${poc(s)} z ${ciel}</strong></li>`).join("")}</ol>`;
      const odkryte=v<0||nudi&&v?`<p class="ktip">${nudi?"Tu sa schovávali ‹Nudiho¦Nudinkine› zvieratká:":`Tu sa schovávali (${esc(M[1])}):`}</p><div class="mor mini kon" style="--n:${n}">${mriezka(1,true)}</div>${v<0&&!nudi?`<p class="ktip">A tu (${esc(M[0])}):</p><div class="mor mini kon" style="--n:${n}">${mriezka(0,true)}</div>`:""}`:"";
      if(v>=0&&!(nudi&&v)){confetti();return B.bod(t,znova)}
      if(v>0)sfx.haha();el.innerHTML=`${t}${odkryte}${v<0?"":'<p class="ktip">Bod je za výhru. Skúste odvetu!</p>'}<button type="button" class="cta" id="kd">${v<0?"Nová hra":"Odveta!"}</button><button type="button" class="act" id="kz">Stačilo, končíme</button>`;$("kd").onclick=znova;$("kz").onclick=()=>koncime(el,B,znova)};
    const start=()=>{na=0;obraz(nudi?"Si na ťahu, ťukni do vody!":`Hľadá ${esc(malym(M[0]))}`)};
    if(nudi){Mo[1]=novMore(U);schovaj(0,start)}
    else schovaj(0,()=>{el.innerHTML=`<div class="kbig" aria-hidden="true">🤫</div><p class="big">Podajte mobil ďalej</p><p class="ktip">Teraz schováva ${esc(malym(M[1]))}. Ostatní sa nepozerajú!</p><button type="button" class="cta" id="lh">Som na rade</button>`;$("lh").onclick=()=>schovaj(1,start)});
  };
  volba(el,"S kým budete hrať?",[[NUDI_IK,"Proti ‹Nudimu¦Nudinke›","Hrať sa dá aj samostatne"],["🤝","Dvaja hráči","Na jednom mobile"]],d=>{overBack=()=>playGame(h);
    const more=M=>volba(el,"Aké more?",MORE.map((m,i)=>[i?"🌊":"💧",m.t,`${m.p}, ${i?"od 7 rokov":"od 5 rokov"}`]),i=>hraj(!d,MORE[i],M));
    d?dvojica(el,H,more):more(["Ty","‹Nudi¦Nudinka›"])});
  return()=>C.stop();
}});

/* ================= Zachráň Nudiho (šibenica) ================= */
/* scéna: Nudi klesá k moru, žralok sa blíži */
const ZR_HORE=`<svg viewBox="0 0 120 150" aria-hidden="true"><g stroke="#2b2140" stroke-width="3" stroke-linejoin="round"><path d="M14 150Q2 88 24 44Q38 14 60 6Q82 14 96 44Q118 88 106 150Z" fill="#7d93ad"/><path d="M30 150Q22 104 34 74H86Q98 104 90 150Z" fill="#eef4fa" stroke="none"/><path d="M27 72Q28 34 60 30Q92 34 93 72Q60 108 27 72Z" fill="#8e2036"/><path d="M42 78Q60 60 78 78Q60 92 42 78Z" fill="#ff8d9c" stroke="none"/><path d="M29 60l8 13 6-19 8 16 7-20 7 20 8-16 6 19 10-15Q90 36 60 31 31 36 29 60z" fill="#fff" transform="translate(-1.500 -5)"/><path d="M29 74l9-9 6 14 8-10 8 14 8-14 8 10 6-14 9 9Q60 106 29 74z" fill="#fff"/><circle cx="19" cy="62" r="8" fill="#fff"/><circle cx="101" cy="62" r="8" fill="#fff"/><circle cx="21" cy="60" r="3.500" fill="#2b2140" stroke="none"/><circle cx="99" cy="60" r="3.500" fill="#2b2140" stroke="none"/></g></svg>`;
const ZR_BOK=`<svg viewBox="0 0 220 90" aria-hidden="true"><g stroke="#2b2140" stroke-width="3" stroke-linejoin="round"><path d="M182 50L214 18Q206 46 215 74Z" fill="#7d93ad"/><path d="M6 52Q22 20 84 20Q150 20 190 48Q150 78 84 78Q26 78 6 52Z" fill="#7d93ad"/><path d="M12 58Q50 62 96 60T176 55Q140 77 84 77Q32 77 12 58Z" fill="#eef4fa" stroke="none"/><path d="M138 26Q152 4 172 2Q160 18 166 34Z" fill="#7d93ad"/><circle cx="42" cy="40" r="7.500" fill="#fff"/><circle cx="40" cy="40" r="3.500" fill="#2b2140" stroke="none"/><path d="M16 56Q34 70 56 58" fill="none" stroke-linecap="round"/><path d="M27 61l4 6 4-4 4 5 4-5z" fill="#fff" stroke-width="1.500"/><circle cx="60" cy="52" r="5" fill="#ff9f8e" stroke="none"/></g></svg>`;
const VLNA=(c,k)=>`<svg class="vln ${k}" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14q12.500-14 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0V100H0z" fill="${c}"/></svg>`;
const ZIVOTY=6,BALF=["#ff6f59","#ffd23f","#7a4fd0","#2f9e4f","#ff8fb8","#ff8a1f"];
/* tri slová, za každé zachránenie hviezda */
HRY.push(KLASIKA_K.sibenica={k:"kl_siben",id:"sibenica",n:"Zachráň ‹Nudiho¦Nudinku›",v:"od 6 rokov",c:"#a9d8ff",
e:IK(`<g fill="none" stroke="#2b2140" stroke-width="2"><path d="M14 20L30 36M32 18V36M50 20L34 36"/></g><g stroke="#2b2140" stroke-width="2.500"><ellipse cx="14" cy="13" rx="9" ry="10.500" fill="#ff6f59"/><ellipse cx="50" cy="13" rx="9" ry="10.500" fill="#7a4fd0"/><ellipse cx="32" cy="11.500" rx="9" ry="10" fill="#ffd23f"/></g><g transform="translate(32 47) scale(.68)">${IK_NUDI}</g>`),
run(el,win){
  const h=this,SLOV=3,C=casovac(),vek=Math.min(...(st.kidSel.length?store.kids.filter(k=>st.kidSel.includes(k.id)):store.kids).map(k=>k.age),99);
  let lahsie=vek<8,kolk=0,zach=0;
  const koniec=()=>win(zach===SLOV?"Hurá, ‹Nudi je zachránený¦Nudinka je zachránená›!":zach?`Zachránené: ${zach} z ${SLOV}`:"Dnes vyhral žralok. Nabudúce to vyjde!",Math.max(1,zach)+(zach===SLOV?1:0),zach===SLOV?"Všetky tri slová! Hviezda navyše.":"");
  const stop=(dalej,w="")=>{C.stop();el.classList.remove("sibs");rozlucka(el,(w?`Slovo bolo: ${w}. `:"")+(kolk?`Hviezdy získaš, keď dohráš všetky ${SLOV} slová.`:"‹Nudi sa teší¦Nudinka sa teší› na ďalšie slovo."),dalej)};
  const BAL=BALICKY.slice(1).map(b=>["sib:"+b[0],b[1],b[2].filter(x=>/^\p{L}{3,10}$/u.test(x[1])),b[0]]),Z=[["sib:vsetko","🎲",[], "Vyber za nás"],...BAL];
  const uvod=()=>{C.stop();el.classList.remove("sibs");
    volba(el,"Aké slovo budete hádať?",[...Z.map(b=>[b[1],b[3]]),["✍️","Vlastné slovo"]],i=>i===Z.length?vlastne():(t=>{const L=()=>{const x=t();kolo({s:x[1],e:x[0],t:i?Z[i][3]:"Zo všetkého",st:STOPY[x[1]]||[]},L)};L()})(tahac(Z[i],Z)));
    el.insertAdjacentHTML("beforeend",`<label class="prep"><input type="checkbox" id="sl" ${lahsie?"checked":""}><span>Ľahšia hra: ukáž prvé písmeno</span></label><p class="ktip">Písmeno A odkryje aj Á a Ä, písmeno C aj Č.</p>`);$("sl").onchange=e=>{lahsie=e.target.checked;sfx.tap()}};
  const vlastne=()=>{overBack=()=>playGame(h);el.classList.remove("sibs");
    el.innerHTML=`<div class="kbig" aria-hidden="true">🤫</div><p class="big">Napíš tajné slovo</p><p class="ktip">Ostatní sa nepozerajú! Môžu to byť aj dve slová.</p><form id="sf"><input id="si" type="text" maxlength="18" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Tajné slovo"><p class="ktip" id="sm" aria-live="polite"></p><button type="submit" class="cta">Schovať a hrať</button></form>`;
    $("sf").onsubmit=e=>{e.preventDefault();const s=$("si").value.trim().replace(/\s+/g," ");
      if(!/^\p{L}+([ -]\p{L}+)*$/u.test(s)||s.replace(/[ -]/g,"").length<3)return $("sm").textContent="Napíš aspoň tri písmená, bez číslic a znakov.";
      if(s.split(/[ -]/).some(x=>x.length>12))return $("sm").textContent="Jedno slovo môže mať najviac 12 písmen.";
      $("si").blur();kolo({s,e:"",t:"Tajné slovo",st:[]},vlastne)};
    $("si").focus()};
  const kolo=(W,dalej)=>{C.stop();overBack=()=>playGame(h);
    const P=[...W.s.toUpperCase()],uk=P.map(c=>!/\p{L}/u.test(c)),hot=new Set();let ziv=ZIVOTY,nap=0,stoj=false;
    const poc=P.filter(c=>/\p{L}/u.test(c)).length,ABC="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(c=>!"QW".includes(c)||P.some(x=>zakl(x)===c));
    let ix=0;const slovo=W.s.split(" ").map(w=>`<span class="sw">${[...w].map(()=>`<i data-i="${ix++}"></i>`).join("")}</span>`+(ix++,"")).join("");
    el.classList.add("sibs");el.innerHTML=`<div class="nebo" id="sn" data-k="0"><i class="slnk"></i><i class="obl a"></i><i class="obl b"></i><i class="obl c"></i>${VLNA("#5bb8ea","zad")}<div class="plut"><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M4 44Q14 10 44 3Q36 22 48 44Z" fill="#7d93ad" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"/></svg></div><div class="vis" id="sv"><div class="kyv"><svg class="bals" viewBox="0 0 200 130" aria-hidden="true">${BALF.map((c,i)=>{const x=[30,58,86,114,142,170][i],y=[52,30,42,34,28,50][i];return `<g data-b="${i}"><path d="M${x} ${y+24}Q${(x+100)/2} ${y+50} 100 128" fill="none" stroke="#2b214088" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="${c}" stroke="#2b2140" stroke-width="2.500"/><ellipse cx="${x-6}" cy="${y-8}" rx="4" ry="7" fill="#fff" opacity=".65"/></g>`}).join("")}</svg><div class="gn" id="gn"></div></div></div><div class="zral">${ZR_HORE}</div>${VLNA("#2f93d6","pred")}<div class="bubl">${"<i></i>".repeat(7)}</div><div class="jazda"><div class="gn" id="gn2"></div>${ZR_BOK}</div></div><p class="ktip" id="st" aria-live="polite"></p><div class="slo" id="sw" style="--n:${Math.max(...W.s.split(" ").map(x=>x.length))}" aria-live="polite">${slovo}</div><div class="klav sib" id="sa" role="group" aria-label="Písmená">${ABC.map(x=>`<button type="button" data-p="${x}">${x}</button>`).join("")}</div><div class="srad"><button type="button" class="act knap" id="sp"></button><button type="button" class="act" id="sk">Ukončiť hru</button></div>`;
    mountNudi($("gn"),store.wear);$("sk").onclick=()=>stop(dalej,W.s);
    const kresli=()=>{P.forEach((c,i)=>{const q=$("sw").querySelector(`[data-i="${i}"]`);if(!q)return;if(uk[i]&&!q.textContent){q.textContent=c;q.classList.add(/\p{L}/u.test(c)?"je":"zn")}});$("sn").style.setProperty("--k",Math.min(5,ZIVOTY-ziv));$("sn").dataset.k=ZIVOTY-ziv;$("sa").querySelectorAll("button").forEach(b=>b.disabled=stoj||hot.has(b.dataset.p));
      const zv=W.st.length?3-nap:2-nap;$("sp").hidden=stoj||zv<=0;$("sp").textContent=`💡 Nápoveda (${zv})`};
    const popis=t=>$("st").innerHTML=t||`${esc(W.t)}, ${poc} ${poc<5?"písmená":"písmen"}`;
    const odkry=c=>{hot.add(c);let n=0;P.forEach((x,i)=>{if(!uk[i]&&zakl(x)===c){uk[i]=true;n++}});const b=$("sa").querySelector(`[data-p="${c}"]`);if(b)b.classList.add(n?"dob":"zle");return n};
    const vyhra=()=>{stoj=true;kresli();$("sn").classList.add("hore");mood($("gn"),"dance");sfx.magic();confetti();$("sw").classList.add("vlna");popis("Hurá, ‹Nudi je zachránený¦Nudinka je zachránená›!");
      kolk++;zach++;C.po(()=>{if(kolk>=SLOV)return koniec();el.classList.remove("sibs");el.innerHTML=`<div class="dots">${Array.from({length:SLOV},(_,i)=>`<i class="d ${i<kolk?"on":""}"></i>`).join("")}</div>`+`${W.e?karta([W.e,W.s]):`<p class="big">${esc(W.s)}</p>`}<p class="ktip">${ziv===ZIVOTY?"Ani jeden balón nepraskol!":`‹Nudimu¦Nudinke› ostalo balónov: ${ziv}.`}</p>`+'<button type="button" class="cta" id="kd">Ďalšie slovo</button><button type="button" class="act" id="kz">Ukončiť hru</button>';$("kd").onclick=dalej;$("kz").onclick=()=>stop(dalej)},2100)};
    /* pád: žralok Nudiho chytí, stiahne pod vodu a potom ho odvezie na chrbte */
    const cup=()=>{stoj=true;kresli();popis("Posledný balón praskol!");const s=$("sn");s.classList.add("pada");mood($("gn"),"cud");tone(700,0,.5,"sine",.2,140);const r=()=>s.getBoundingClientRect();
      C.po(()=>{s.classList.add("ham");sfx.chrum();noise(.5,.4,900);noise(.7,.25,2200);const q=r();skrupiny(q.left+q.width/2,q.bottom-q.height*.2,["#7fd0ff","#fff"]);popis("Ham!")},500);
      C.po(()=>{s.classList.add("podv");tone(300,0,.8,"sine",.14,70);[0,.25,.45,.7,.85].forEach((t,i)=>tone(260+i*70,t+.3,.09,"sine",.12,520+i*60));popis("Žralok ‹ho¦ju› stiahol pod vodu…")},1000);
      C.po(()=>{mountNudi($("gn2"),store.wear);s.classList.add("vezie");mood($("gn2"),"smiech");sfx.clup();sfx.haha();$("sw").querySelectorAll("i:empty").forEach(q=>q.classList.add("nev"));P.forEach((_,i)=>uk[i]=true);kresli();
        popis(`Žralok sa chcel len hrať! Bolo to: <b>${esc(W.s)}</b> ${W.e}`);$("sa").hidden=true;$("sp").hidden=true;kolk++;$("sk").onclick=()=>stop(dalej);$("sk").parentNode.insertAdjacentHTML("beforebegin",'<button type="button" class="cta" id="kd">'+(kolk>=SLOV?"Hotovo":"Ďalšie slovo")+'</button>');$("kd").onclick=()=>kolk>=SLOV?koniec():dalej()},2700)};
    const tuk=c=>{if(stoj||hot.has(c))return;const n=odkry(c);
      if(n){sfx.pop();tone(660,.05,.18,"triangle",.14);mood($("gn"),"jump",600);popis();if(uk.every(Boolean))return vyhra()}
      else{const g=$("sv").querySelector(`[data-b="${ZIVOTY-ziv}"]`),r=g.getBoundingClientRect();ziv--;noise(.09,.45,1500);tone(900,0,.08,"square",.05,200);spark(r.left+r.width/2,r.top+r.height/3,10);g.remove();$("gn").dataset.base=ziv<3?"sad":"happy";mood($("gn"),"cud",900);popis(`${c} tam nie je.${ziv===1?" Posledný balón!":""}`);if(!ziv)return cup();$("sv").classList.remove("trh");void $("sv").offsetWidth;$("sv").classList.add("trh");if(ziv<3)[0,.32].forEach((t,i)=>tone(i?87:82,.35+t,.24,"sawtooth",.1))}
      kresli()};
    $("sa").onclick=e=>{const b=e.target.closest("[data-p]");if(b&&!b.disabled)tuk(b.dataset.p)};
    $("sp").onclick=()=>{sfx.pop();const s=W.st[nap];nap++;if(s){popis("💡 "+esc(s));return kresli()}
      const z=[...new Set(P.filter((x,i)=>!uk[i]).map(zakl))];odkry(z[rnd(z.length)]);if(uk.every(Boolean))return vyhra();popis("💡 Jedno písmeno je tvoje.");kresli()};
    if(lahsie)odkry(zakl(P[0]));popis();kresli()};
  uvod();return()=>C.stop();
}});

/* ================= Pantomíma ================= */
/* pohyby navyše, ktoré Nudi predvádza len tu */
Object.assign(POHYBY,{
plavaj:hr({L:[-44,-78],P:[52,34],r:-7,m:"usta",f:["💦",74,-40],d:380},{L:[-74,-14],P:[30,50],r:-3,d:260},{L:[-52,34],P:[44,-78],r:7,m:"usta",f:["💦",-74,-40],d:380},{L:[-30,50],P:[74,-14],r:3,d:260}),
zuby:hr({P:[14,-12],b:26,m:"hura",f:["✨",44,-52],d:180},{P:[30,-12],b:26,m:"hura",d:180}),
sofer:hr({L:[-26,24],P:[26,4],b:20,r:-5,f:["💨",-74,60],d:420},{L:[-26,4],P:[26,24],b:20,r:5,f:["💨",-80,56],d:420}),
jedlo:hr({L:[-24,44],P:[20,40],m:"nic",f:["🥣",0,52],d:600},{L:[-24,44],P:[10,-8],b:26,m:"jazyk",f:["🥄",12,-14],d:420}),
telefon:hr({P:[42,-32],b:28,m:"usta",H:[0,0,7],f:["📱",50,-36],d:420},{P:[42,-32],b:28,m:"nic",H:[0,0,9],f:["📱",50,-36],d:480}),
umyva:hr({L:[-10,24],P:[10,12],b:20,f:["💧",0,46],d:240},{L:[-10,12],P:[10,24],b:20,f:["💧",0,58],d:240}),
fuka:hr({L:[-52,-14],P:[52,-14],m:"nic",H:[0,-4,-4],d:650},{L:[-34,26],P:[34,26],m:"pusa",H:[0,5,4],f:["💨",48,-6],d:700}),
maluj:hr({P:[64,-62],f:["🖌️",74,-72],d:420},{P:[72,-8],f:["🖌️",82,-18],d:420},{P:[56,28],f:["🖌️",66,18],d:420}),
foto:hr({L:[-26,-26],P:[26,-26],b:26,f:["📷",0,-28],d:900},{L:[-26,-26],P:[26,-26],b:26,f:["💥",0,-28],d:180}),
box:hr({L:[-76,-16],P:[20,4],b:20,r:-6,m:"rovne",f:["🥊",-84,-18],d:260},{L:[-20,4],P:[76,-16],b:20,r:6,m:"rovne",f:["🥊",84,-18],d:260}),
cinky:hr({L:[-48,22],P:[48,22],b:22,m:"rovne",T:[0,10,0],H:[0,12,0],d:650},{L:[-48,-86],P:[48,-86],m:"hura",d:750}),
beh:hr({L:[-46,-14],P:[42,44],l:[-26,66],p:[22,96],b:22,y:-3,m:"usta",d:220},{L:[-42,44],P:[46,-14],l:[-22,96],p:[26,66],b:22,y:-3,m:"usta",d:220}),
hod:hr({L:[-40,20],P:[60,-52],r:7,f:["🏀",66,-66],d:600},{L:[-48,10],P:[62,-86],r:-3,m:"hura",f:["🏀",92,-104],d:420}),
tenis:hr({L:[-40,20],P:[62,-46],r:6,f:["🎾",84,-84],d:480},{L:[-48,10],P:[44,34],r:-6,m:"hura",f:["🎾",90,-20],d:380}),
kop:hr({L:[-52,4],P:[50,30],p:[28,92],r:4,f:["⚽",58,92],d:520},{L:[-56,-24],P:[48,34],p:[62,64],r:-7,m:"hura",f:["⚽",92,40],d:380}),
gitara:hr({L:[-52,2],P:[22,34],b:20,r:-3,f:["🎸",0,34],d:230},{L:[-52,2],P:[26,50],b:20,r:3,m:"hura",f:["🎸",0,34],d:230}),
spanok:hr({L:[30,-4],P:[38,-10],b:24,o:"zavrete",m:"nic",H:[0,4,12],f:["💤",58,-66],d:900},{L:[30,-2],P:[38,-8],b:24,o:"zavrete",m:"usta",H:[0,7,13],f:["💤",64,-80],d:900}),
spev:hr({L:[-56,-30],P:[14,2],b:26,m:"hura",r:-4,f:["🎤",12,-2],d:460},{L:[-62,-4],P:[14,2],b:26,m:"usta",r:4,f:["🎤",12,-2],d:460})
});
/* obrázok, čo predviesť, pohyb cvičiaceho Nudiho, ak ho vie ukázať */
const PANTO=[
["Zvieratá","🐾","🐸 žaba zaba,🐍 had plaz,🐻 medveď medved,🐧 tučniak tucniak,🐘 slon slon,🦀 krab krab,🐴 kôň cval,🦅 orol kridla,🦁 lev rev,🐱 mačka, ktorá sa naťahuje natiahni,🦩 plameniak noha,🐰 zajac skok,🐵 opica tanec,🐶 pes, ktorý vrtí chvostom zadok,🐔 sliepka,🦋 motýľ kridla,🐢 korytnačka medved,🐌 slimák plaz,🦘 klokan skok,🐟 ryba plavaj,🦆 kačka zadok,🐝 včela kridla,🕷️ pavúk,🦒 žirafa,🐊 krokodíl,🐭 myš spicky,🐺 vlk, ktorý vyje rev,🦖 dinosaurus rev"],
["Čo robíme","🧹","😴 spíš spanok,🦷 umývaš si zuby zuby,🚗 šoféruješ auto sofer,🥄 ješ polievku jedlo,📞 telefonuješ telefon,🧼 umývaš si ruky umyva,🎂 sfukuješ sviečky fuka,🎨 maľuješ obraz maluj,📷 fotíš foto,🚿 sprchuješ sa,🧹 zametáš,👖 obliekaš si nohavice,👟 zaväzuješ si šnúrky prsty,📖 čítaš knihu,🍦 lížeš zmrzlinu jazyk,🎁 rozbaľuješ darček,🥶 je ti strašná zima objatie,🥵 je ti horúco,🤧 kýchaš,☂️ nesieš dáždnik vo vetre,🍌 šúpeš banán,🧦 hľadáš ponožku,💇 češeš si vlasy usi,🥱 zívaš hore,🎣 chytáš rybu,🧺 vešiaš prádlo hore,🍕 krájaš pizzu,🚪 zaklopeš na dvere,🌱 sadíš kvietok drep,🎈 nafukuješ balón fuka"],
["Šport","⚽","⚽ futbal kop,🏊 plávanie plavaj,🥊 box box,🏋️ vzpieranie cinky,🏃 beh beh,🎾 tenis tenis,🏀 basketbal hod,🚴 bicyklovanie,⛸️ korčuľovanie beh,🎿 lyžovanie,🐎 jazda na koni cval,🤸 cvičenie drep,🏹 streľba z luku,🏐 volejbal hore,🎳 kolky,🧘 joga noha,🏒 hokej,🛹 skejtbord,🏓 stolný tenis,🧗 lezenie po skale hore,💃 tanec tanec,🥋 karate noha,⛷️ skok na lyžiach skok,🏄 surfovanie"],
["Povolania","👩‍🚒","👨‍🍳 kuchár jedlo,👮 policajt, ktorý riadi dopravu mavaj,👩‍🚒 hasička, ktorá hasí,👨‍⚕️ lekár,💇 kaderníčka,🎤 speváčka spev,🎸 gitarista gitara,🥁 bubeník,🎻 huslista,👨‍🌾 farmár,👷 murár,👨‍🎨 maliar maluj,👩‍🚀 kozmonautka vojak,📷 fotograf foto,👩‍✈️ pilotka sofer,🚌 šofér autobusu sofer,🦷 zubár,📮 poštár,👩‍🏫 učiteľka,🤹 žonglér v cirkuse,🎩 kúzelník,💂 vojak vojak,🎼 dirigent hore,🧹 upratovačka"],
["Rozprávky","🏰","🧙 čarodejník čaruje,🧚 víla lieta kridla,👸 princezná spí spanok,🐉 drak chrlí oheň rev,👻 duch straší rev,🤖 robot robot,🧜‍♀️ morská víla pláva plavaj,🏴‍☠️ pirát hľadá poklad,🦸 superhrdina letí hore,🧛 upír sa zakráda spicky,👑 kráľ na tróne,🤴 princ na koni cval,⛄ snehuliak sa topí,🐺 vlk fúka na domček fuka,🧹 ježibaba na metle,🐸 žabí princ zaba,👠 Popoluška stratila črievičku,🐷 prasiatko stavia dom,🧞 džin vychádza z lampy hore,🌱 mrkva, ktorá sa nedá vytiahnuť"]
].map(([n,e,t])=>[n,e,t.split(/,(?=\p{Extended_Pictographic})/u).map(x=>{const i=x.indexOf(" ");let s=x.slice(i+1),c="";const m=s.match(/ ([a-z]+)$/);if(m&&POHYBY[m[1]]){c=m[1];s=s.slice(0,-c.length-1)}return [x.slice(0,i),s,c]})]);
PANTO.unshift(["Vyber za nás","🎲",[]]);
nova({k:"kl_panto",id:"pantomima",n:"Pantomíma",v:"od 4 rokov",c:"#ffb3d1",
e:IK(`<path d="M12 40Q2 30 8 20M52 40Q62 30 56 20" fill="none" stroke="#2b2140" stroke-width="9" stroke-linecap="round"/><path d="M12 40Q2 30 8 20M52 40Q62 30 56 20" fill="none" stroke="#5fd3bd" stroke-width="5" stroke-linecap="round"/><g transform="translate(32 38) scale(1.02)">${IK_NUDI}</g><g fill="none" stroke="#7a4fd0" stroke-width="3" stroke-linecap="round"><path d="M32 4v7M18 7l3 6M46 7l-3 6"/></g>`),
run(el,win){
  const B=bodovanie(el,win,this),h=this,C=casovac(),H=hraci(),SUM=H.map(()=>0);let kolo=0,stopC=()=>{};
  const hraj=(b,sek)=>{
    overBack=()=>playGame(h);const tahaj=tahac(PANTO[b],PANTO),KARTY=5;
    const tah=()=>{C.stop();stopC();const i=kolo++%H.length,kto=esc(H[i]),uh=[];let s=tahaj(),n=0,t0=0,beh=()=>{},kon=false;
      el.innerHTML=`${B.cesta()}<p class="big">Predvádza ${kto}</p><div class="kbig" aria-hidden="true">🎭</div><p class="ktip">Mobil si vezme ${kto} a ostatní sa nepozerajú. Predvádza sa <b>bez slov a bez zvukov</b>, ostatní hádajú.</p><button type="button" class="cta" id="pv">Ukáž mi kartičku</button><button type="button" class="act" id="pn">Predvádza niekto iný</button>`;
      $("pn").onclick=tah;$("pv").onclick=()=>{ac();if(sek){t0=Date.now();let v=0;beh=C.kazdych(()=>{const z=sek-(Date.now()-t0)/1000,s=Math.ceil(z);if($("pc"))$("pc").style.width=Math.max(0,z/sek*100)+"%";if($("pz"))$("pz").textContent=s>0?s+" s":"";if(s<=5&&s>0&&s!==v){v=s;sfx.tick()}if(z<=0)koniec()},200)}karta1()};
      const lista=()=>`${sek?`<div class="ktime"><i id="pc" style="width:${Math.max(0,100-(Date.now()-t0)/sek/10)}%"></i></div>`:""}<p class="pstav"><span>Uhádnuté: <b>${uh.length}</b></span>${sek?'<span id="pz"></span>':`<span>Kartička ${n+1} z ${KARTY}</span>`}</p>`;
      /* kartička je len pre toho, kto predvádza; kým predvádza, obrazovka nič neprezradí */
      const karta1=()=>{stopC();sfx.pop();
        el.innerHTML=`${lista()}<div class="kcard pkar"><span aria-hidden="true" id="po">${s[0]}</span><div class="cvikw" id="pf" hidden></div><b>${esc(s[1])}</b></div>${s[2]?'<button type="button" class="act knap" id="pu">🕺 Ukáž mi, ako na to</button>':""}<button type="button" class="cta" id="ph">Mám, idem na to!</button><div class="srad"><button type="button" class="act" id="pi">Iná kartička</button><button type="button" class="act" id="pk">Ukončiť kolo</button></div>`;$("pk").onclick=()=>koniec();
        if($("pu"))$("pu").onclick=()=>{$("po").hidden=true;$("pf").hidden=false;stopC();stopC=cvik($("pf"),s[2]);$("pu").remove();sfx.pop()};
        $("ph").onclick=skry;$("pi").onclick=()=>{s=tahaj();karta1()}};
      const skry=()=>{stopC();sfx.tap();
        el.innerHTML=`${lista()}<p class="big">Hádajte, čo to je!</p><div class="gn" id="gn"></div><div class="kans"><button type="button" class="ka" id="k1">Uhádli!</button><button type="button" class="kn" id="k0">Nevedia</button></div><div class="srad"><button type="button" class="act" id="pz2">Pozrieť kartičku</button><button type="button" class="act" id="pk">Ukončiť kolo</button></div>`;$("pk").onclick=()=>koniec();
        mountNudi($("gn"),store.wear);$("pz2").onclick=karta1;
        $("k1").onclick=()=>{uh.push(s);sfx.win();const r=$("gn").getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,14);dalsia()};$("k0").onclick=()=>{sfx.tap();dalsia()}};
      const dalsia=()=>{if(kon)return;n++;if(!sek&&n>=KARTY)return koniec();s=tahaj();karta1()};
      const koniec=()=>{if(kon)return;kon=true;beh();stopC();C.stop();if(sek)sfx.bell();SUM[i]+=uh.length;
        const po=H.map((m,q)=>[velkym(m),SUM[q]]).sort((a,b)=>b[1]-a[1]),x=uh.length,v=`<p class="big">${x?`${velkym(kto)}: ${x} ${x===1?"uhádnutá":x<5?"uhádnuté":"uhádnutých"}!`:"Tentoraz ani jedna"}</p>${x?`<p class="puh">${uh.map(u=>`<span>${u[0]} ${esc(u[1])}</span>`).join("")}</p>`:""}${H.length>1?`<ol class="mpor">${po.map(q=>`<li><span>${q[1]&&q[1]===po[0][1]?"👑":""}</span><b>${esc(q[0])}</b><strong>${q[1]}</strong></li>`).join("")}</ol>`:""}`;
        if(x)return B.bod(v,tah);el.innerHTML=`${v}<p class="ktip">Nevadí, body vám ostávajú.</p><button type="button" class="cta" id="kd">Ďalší na rade</button><button type="button" class="act" id="kz">Stačilo, končíme</button>`;$("kd").onclick=tah;$("kz").onclick=()=>koncime(el,B,tah)}};
    tah();
  };
  volba(el,"Čo budete predvádzať?",PANTO.map(p=>[p[1],p[0]]),b=>volba(el,"Koľko času?",[["🐢","Bez času","Päť kartičiek"],["⏱️","1 minúta","Čo najviac kartičiek"],["⏳","2 minúty","Pokojnejšie tempo"]],t=>hraj(b,[0,60,120][t])));
  return()=>{C.stop();stopC()};
}});

/* ================= Piškvorky ================= */
const PLOCHY=[{n:3,k:3,t:"3 × 3",p:"tri v rade"},{n:6,k:4,t:"6 × 6",p:"štyri v rade"},{n:8,k:5,t:"8 × 8",p:"päť v rade"}];
const SMERY=[[1,0],[0,1],[1,1],[1,-1]];
/* nájde výherný rad, inak null */
function pisRad(P,n,k){for(let i=0;i<n*n;i++){const c=P[i];if(c===null)continue;const x=i%n,y=i/n|0;for(const[dx,dy]of SMERY){const X=x+dx*(k-1),Y=y+dy*(k-1);if(X<0||X>=n||Y<0||Y>=n)continue;const L=Array.from({length:k},(_,q)=>(y+dy*q)*n+x+dx*q);if(L.every(q=>P[q]===c))return L}}return null}
/* ťah Nudiho: u = 0 hravý, 1 šikovný, 2 majster */
function pisTah(P,n,k,ja,u){
  const V=P.map((c,i)=>c===null?i:-1).filter(i=>i>=0),on=1-ja,skus=(i,c)=>{P[i]=c;const r=pisRad(P,n,k);P[i]=null;return r};
  if(V.length===n*n)return n===3&&u<2?V[rnd(V.length)]:(n>>1)*n+(n>>1);
  const vyhra=V.find(i=>skus(i,ja)),obrana=V.find(i=>skus(i,on));
  if(vyhra!==undefined&&(u||Math.random()<.6))return vyhra;
  if(obrana!==undefined&&(u||Math.random()<.45))return obrana;
  const blizko=V.filter(i=>P.some((c,j)=>c!==null&&Math.max(Math.abs(i%n-j%n),Math.abs((i/n|0)-(j/n|0)))<=1)),K=blizko.length?blizko:V;
  if(!u||(u===1&&Math.random()<.18))return K[rnd(K.length)];
  if(n===3&&u===2){/* na malej ploche sa dá prepočítať všetko */
    const mm=(t,h)=>{const r=pisRad(P,3,3);if(r)return P[r[0]]===ja?10-h:h-10;const W=P.map((c,i)=>c===null?i:-1).filter(i=>i>=0);if(!W.length)return 0;const S=W.map(i=>{P[i]=t;const s=mm(1-t,h+1);P[i]=null;return s});return t===ja?Math.max(...S):Math.min(...S)};
    const S=V.map(i=>{P[i]=ja;const s=mm(on,1);P[i]=null;return s}),m=Math.max(...S),N=V.filter((_,q)=>S[q]===m);return N[rnd(N.length)]}
  /* väčšia plocha: hodnotí všetky rady, ktoré cez políčko idú */
  const body=(i,c)=>{let s=0;const x=i%n,y=i/n|0;for(const[dx,dy]of SMERY){let otv=0;for(let o=0;o<k;o++){const X=x-dx*o,Y=y-dy*o,X2=X+dx*(k-1),Y2=Y+dy*(k-1);if(Math.min(X,Y,X2,Y2)<0||Math.max(X,Y,X2,Y2)>=n)continue;let m=0,z=0;for(let q=0;q<k;q++){const v=P[(Y+dy*q)*n+X+dx*q];if(v===c)m++;else if(v!==null)z++}if(!z){s+=[1,8,60,500,9000][m];if(m===k-2)otv++}}/* dve možnosti dokončiť ten istý rad = nebezpečná vidlička */if(otv>1)s+=1500}return s};
  const S=K.map(i=>body(i,ja)*1.1+body(i,on)+Math.random()),m=Math.max(...S);return K[S.indexOf(m)];
}
nova({k:"kl_pisk",id:"piskvorky",n:"Piškvorky",v:"od 5 rokov",c:"#ffd98a",
e:IK(`<rect x="5" y="5" width="54" height="54" rx="12" fill="#fff" stroke="#2b2140" stroke-width="2.500"/><path d="M23 9v46M41 9v46M9 23h46M9 41h46" stroke="#c9bfe0" stroke-width="2.500"/><g fill="none" stroke-width="4.500" stroke-linecap="round"><path d="M10.500 10.500l8 8M18.500 10.500l-8 8M28 28l8 8M36 28l-8 8M45.500 45.500l8 8M53.500 45.500l-8 8" stroke="#e0402e"/><circle cx="49.500" cy="14.500" r="4.500" stroke="#2474d4"/><circle cx="14.500" cy="49.500" r="4.500" stroke="#2474d4"/></g>`),
run(el,win){
  const B=bodovanie(el,win,this),h=this,C=casovac(),H=hraciV(),ZAKLF=["🦊","🐸","🚀","⭐","🐱","🦄","⚽","🍓"];
  const FIG=[...new Set([...matt().sort((a,b)=>store.got[b.id]-store.got[a.id]).map(s=>s.e).slice(0,16),...ZAKLF])];
  const N={s:0,p:0,u:0,f:0,...(store.pis&&typeof store.pis==="object"?store.pis:{})};N.a=FIG.includes(N.a)?N.a:FIG[0];N.b=FIG.includes(N.b)&&N.b!==N.a?N.b:FIG.find(x=>x!==N.a);
  const S=[0,0];let zac=0,dvo=[H[0],H[1]||"Súper"];
  const uvod=()=>{C.stop();store.pis={s:N.s,p:N.p,u:N.u,a:N.a,b:N.b};save();
    const ch=(k,L)=>`<div class="pch" role="group">${L.map((x,i)=>`<button type="button" data-k="${k}" data-v="${i}" aria-pressed="${N[k]===i}">${x}</button>`).join("")}</div>`,fg=(k,ine)=>`<div class="pfig" role="group">${FIG.map(x=>`<button type="button" data-k="${k}" data-v="${x}" aria-pressed="${N[k]===x}" ${x===ine?"disabled":""}>${x}</button>`).join("")}</div>`;
    el.innerHTML=`<p class="big">Piškvorky</p><div class="pnas"><b>Kto hrá</b>${ch("s",["Ja a ‹Nudi¦Nudinka›","Dvaja hráči"])}<b>Plocha</b>${ch("p",PLOCHY.map(x=>`${x.t}<small>${x.p}</small>`))}${N.s?"":`<b>Ako hrá ‹Nudi¦Nudinka›</b>${ch("u",["🐣 Hravo","🦊 Šikovne","🧠 Majstrovsky"])}`}<b>${N.s?"Figúrka prvého hráča":"Moja figúrka"}</b>${fg("a",N.s?N.b:"")}${N.s?`<b>Figúrka druhého hráča</b>${fg("b",N.a)}`:""}</div><button type="button" class="cta" id="pz">Hrať!</button>`;
    el.querySelector(".pnas").onclick=e=>{const b=e.target.closest("[data-k]");if(!b||b.disabled)return;const k=b.dataset.k;N[k]=k==="a"||k==="b"?b.dataset.v:+b.dataset.v;if(N.b===N.a)N.b=FIG.find(x=>x!==N.a);sfx.tap();const y=$("over").scrollTop,sc=[...el.querySelectorAll(".pfig")].map(q=>q.scrollLeft);uvod();$("over").scrollTop=y;el.querySelectorAll(".pfig").forEach((q,i)=>q.scrollLeft=sc[i]||0)};
    $("pz").onclick=()=>{ac();S[0]=S[1]=0;zac=0;if(!N.s)return hra();overBack=()=>{overBack=null;uvod()};dvojica(el,H,d=>{dvo=d;hra()})}};
  const hra=()=>{C.stop();overBack=()=>{overBack=null;uvod()};
    const {n,k,p}=PLOCHY[N.p],nudi=!N.s,P=Array(n*n).fill(null),M=nudi?[H.find(x=>x!=="Rodič")||H[0],"‹Nudi¦Nudinka›"]:dvo,F=[N.a,nudi?NUDI_IK:N.b];let na=zac,stoj=false;zac=1-zac;
    el.innerHTML=`<div class="fsk" id="fs"></div>${nudi?'<div class="gn sm" id="gn"></div>':""}<p class="big" id="pt" aria-live="polite"></p><div class="pis n${n}" id="pp" style="--n:${n}">${P.map((_,i)=>`<button type="button" data-i="${i}" aria-label="Riadok ${(i/n|0)+1}, stĺpec ${i%n+1}, voľné"></button>`).join("")}</div><p class="ktip">Vyhráva ${p}, aj šikmo.</p><button type="button" class="act" id="pk">Ukončiť hru</button>`;$("pk").onclick=()=>{C.stop();koncime(el,B,hra,`<p class="fvys">${S[0]} : ${S[1]}</p><p class="ktip">${esc(M[0])} : ${esc(M[1])}</p>`)};
    if(nudi)mountNudi($("gn"),store.wear);
    const stav=t=>{$("fs").innerHTML=[0,1].map(i=>`<b class="${na===i&&!stoj?"ide":""}"><span aria-hidden="true">${F[i]}</span> ${esc(M[i])}</b>`).join(`<strong>${S[0]} : ${S[1]}</strong>`);$("pt").textContent=t||(nudi?na?"‹Nudi¦Nudinka› rozmýšľa…":"Si na ťahu!":`Na ťahu: ${malym(M[na])}`)};
    const poloz=i=>{P[i]=na;const b=$("pp").children[i];b.innerHTML=`<span>${F[na]}</span>`;b.classList.add("h"+na);b.setAttribute("aria-label",`Riadok ${(i/n|0)+1}, stĺpec ${i%n+1}, ${M[na]}`);tone(na?392:523,0,.14,"triangle",.2);
      const r=pisRad(P,n,k);if(r)return koniec(na,r);if(P.every(c=>c!==null))return koniec(-1);na=1-na;stav();if(nudi&&na===1)C.po(()=>poloz(pisTah(P,n,k,1,N.u)),650+rnd(500))};
    const koniec=(v,r)=>{stoj=true;if(v>=0){S[v]++;r.forEach((i,q)=>{const b=$("pp").children[i];b.style.setProperty("--d",q*90+"ms");b.classList.add("vyh")})}
      const mr=v<0&&nudi&&N.u===2&&n===3,bod=v>=0&&(!nudi||!v)||mr;stav(v<0?"Remíza!":nudi?v?"‹Nudi¦Nudinka› má rad!":"Máš to!":`Vyhráva ${malym(M[v])}!`);
      if(v>=0&&!(nudi&&v)){sfx.win();confetti()}else v<0?sfx.pop():sfx.giggle();if(nudi)mood($("gn"),v<0?"cud":v?"dance":"cud");
      C.po(()=>{const t=`<div class="pvys"><span aria-hidden="true">${v<0?"🤝":F[v]}</span></div><p class="big">${v<0?mr?"Remíza s majstrom! To sa ráta.":"Remíza!":nudi?v?"Tentoraz ‹vyhral Nudi¦vyhrala Nudinka›":"Porazili ste ‹Nudiho¦Nudinku›!":`Vyhráva ${esc(malym(M[v]))}!`}</p><p class="fvys">${S[0]} : ${S[1]}</p>`;
        const znova=()=>hra();if(bod)B.bod(t,znova);else{el.innerHTML=`${t}<p class="ktip">Bod je za výhru. Skúste to ešte raz!</p><button type="button" class="cta" id="kd">Odveta!</button><button type="button" class="act" id="ki">Zmeniť hru</button><button type="button" class="act" id="kz">Stačilo, končíme</button>`;$("kz").onclick=()=>koncime(el,B,znova);$("kd").onclick=znova;$("ki").onclick=uvod}},v<0?1300:2100)};
    $("pp").onclick=e=>{const b=e.target.closest("[data-i]");if(!b||stoj||nudi&&na===1)return;const i=+b.dataset.i;if(P[i]!==null)return sfx.no();poloz(i)};
    stav();if(nudi&&na===1)C.po(()=>poloz(pisTah(P,n,k,1,N.u)),900)};
  uvod();return()=>C.stop();
}});

/* ================= Čo zmizlo? ================= */
/* z = jedna vec zmizne, d = zmiznú dve, p = jedna pribudne; N = koľko vecí je na podnose, cas = sekundy na zapamätanie */
const ZMIZ=[{N:[3,3,4,4,5],t:"zzzzz",cas:10,o:3},{N:[5,5,6,6,7],t:"zzpzp",cas:10,o:4},{N:[7,7,8,8,9],t:"zdpdd",cas:9,o:6}];
nova({k:"kl_zmiz",id:"zmizlo",n:"Čo zmizlo?",v:"od 3 rokov",c:"#c9b6ff",
e:IK(`<ellipse cx="32" cy="50" rx="28" ry="8" fill="#e0a869" stroke="#2b2140" stroke-width="2.500"/><path d="M10 49C10 24 20 14 32 14s22 10 22 35q-5 5-11 1-5 5-11 1-6 4-11-1-6 4-11-1z" fill="#ff6f8a" stroke="#2b2140" stroke-width="2.500" stroke-linejoin="round"/><g fill="#fff" opacity=".6"><circle cx="20" cy="34" r="2.500"/><circle cx="45" cy="36" r="2.500"/><circle cx="26" cy="22" r="2"/></g><g transform="translate(32 34) scale(1.15)"><path d="M-4.500-4.500a4.700 4.700 0 119 1.500q-1.500 2-4 3.500v2.500" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><circle cx=".4" cy="8.500" r="2.200" fill="#fff"/></g>`),
run(el,win){
  const B=bodovanie(el,win,this),h=this,C=casovac();
  const hraj=L=>{
    const U=ZMIZ[L],DR=PEXO.filter(x=>x.k!=="mix"&&x.k!=="zvuky"),drt=mech(DR);let q=0,prve=0;overBack=()=>playGame(h);
    const uloha=()=>{C.stop();
      const n=U.N[q],t=U.t[q],Z=shuffle(drt().o),ma=Z.slice(0,n),ine=Z.slice(n),zm=t==="p"?[]:shuffle(ma).slice(0,t==="d"?2:1),pr=t==="p"?ine[0]:null;let chyba=false;
      const vec=x=>`<button type="button" class="vec" data-e="${x[0]}" aria-label="${x[1]}">${x[0]}</button>`;
      el.innerHTML=`<div class="dots" id="zd">${U.N.map((_,i)=>`<i class="d ${i<q?"on":""}"></i>`).join("")}</div><p class="big" id="zq" aria-live="polite">Dobre sa pozeraj!</p><div class="podn" id="zp"><div class="veci" id="zv" style="--s:${n<5?2:3}">${ma.map(vec).join("")}</div><div class="obrus" id="zo" aria-hidden="true"></div><div class="gn" id="gn"></div></div><div class="ktime" id="zt"><i id="zc"></i></div><div class="moz" id="zm"></div><button type="button" class="cta" id="zk">Zapamätané!</button><button type="button" class="act" id="zu">Ukončiť hru</button>`;$("zu").onclick=()=>{C.stop();koncime(el,B,()=>hraj(L))};
      mountNudi($("gn"),store.wear);$("zv").querySelectorAll("button").forEach((b,i)=>{b.style.setProperty("--d",i*70+"ms")});
      const zakry=()=>{if(!$("zk"))return;C.stop();$("zk").remove();$("zt").style.visibility="hidden";$("zv").querySelectorAll("button").forEach(b=>b.disabled=true);$("zo").classList.add("dole");noise(.3,.18,700);$("zq").textContent="Nepozeraj sa, čarujem!";
        C.po(()=>{$("zp").classList.add("nud");mood($("gn"),"jump",700);babble(5)},520);
        C.po(()=>{if(t==="p"){sfx.magic();mood($("gn"),"dance")}else{mood($("gn"),"eat");sfx.chrum();C.po(()=>{mood($("gn"),"eat");sfx.chrum()},330)}},1150);
        C.po(()=>{const po=shuffle([...ma.filter(x=>!zm.includes(x)),...(pr?[pr]:[])]);$("zv").innerHTML=po.map(vec).join("");$("zv").style.setProperty("--s",po.length<5?2:3)},1700);
        C.po(()=>{if(!pr){mood($("gn"),"smiech",1200);sfx.haha()}$("zo").classList.remove("dole");$("zp").classList.add("po");noise(.25,.14,1200);pytaj()},2100)};
      const pytaj=()=>{let ost=t==="d"?2:1;
        $("zq").textContent=t==="p"?"Čo pribudlo? Ťukni na to!":t==="d"?"Zmizli dve veci! Ktoré?":"Čo zmizlo?";
        const spravne=(b,x)=>{b.disabled=true;b.classList.add("ano");tone(784,0,.2,"triangle",.18);tone(1047,.1,.3,"triangle",.18);const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,12);
          if(t!=="p"){prelet(b,$("zv"),x[0],420);$("zv").insertAdjacentHTML("beforeend",vec(x));$("zv").lastElementChild.disabled=true;$("zv").style.setProperty("--s",$("zv").children.length<5?2:3)}
          if(--ost)return $("zq").textContent="Áno! A čo ešte?";
          if(!chyba)prve++;for(const g of["zv","zm"])$(g).querySelectorAll("button").forEach(b=>b.disabled=true);$("zq").textContent=["Áno, prichytili ste ma!","Výborne!","Máš oči ako rys!"][rnd(3)];mood($("gn"),"dance");C.po(()=>{if(++q<U.N.length)return uloha();hotovo()},1500)};
        const zle=b=>{chyba=true;b.disabled=true;b.classList.add("nie","nieje");sfx.no();mood($("gn"),"cud",800)};
        if(t==="p"){$("zv").onclick=e=>{const b=e.target.closest("[data-e]");if(!b||b.disabled)return;b.dataset.e===pr[0]?spravne(b,pr):zle(b)};return}
        $("zv").querySelectorAll("button").forEach(b=>b.disabled=true);
        const M=shuffle([...zm,...ine.slice(0,U.o-zm.length)]);$("zm").innerHTML=M.map(vec).join("");$("zm").style.setProperty("--s",U.o===4?4:3);
        $("zm").onclick=e=>{const b=e.target.closest("[data-e]");if(!b||b.disabled)return;const x=zm.find(x=>x[0]===b.dataset.e);x?spravne(b,x):zle(b)}};
      const t0=Date.now();C.kazdych(()=>{const z=1-(Date.now()-t0)/1000/U.cas;if($("zc"))$("zc").style.width=Math.max(0,z*100)+"%";if(z<=0)zakry()},100);$("zk").onclick=()=>{ac();zakry()}};
    const hotovo=()=>B.bod(`<p class="big">Kolo hotové!</p><p class="ktip">Na prvýkrát: ${prve} z ${U.N.length}.${prve===U.N.length?" Máš pamäť ako slon!":""}</p>`,()=>{if(prve<U.N.length)ser=0;hraj(prve===U.N.length&&L<2&&nabid()?L+1:L)});
    uloha()};
  /* keď ide všetko na prvýkrát dve kolá po sebe, hra sama pritvrdí */
  let ser=0;const nabid=()=>++ser>=2&&!(ser=0);
  el.innerHTML=`<p class="big">Čo zmizlo?</p><div class="gn" id="gn"></div><p class="ktip">Zapamätaj si, čo je na podnose. ‹Nudi¦Nudinka› potom niečo zje!</p>${urovne([["Ľahké","3 až 5 obrázkov"],["Stredné","5 až 7 obrázkov, niečo aj pribudne"],["Ťažké","7 až 9 obrázkov, zmiznú aj dva"]],[5,8])}`;
  mountNudi($("gn"),store.wear);el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  return()=>C.stop();
}});
