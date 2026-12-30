/* Učíme sa počítať: 14 lekcií od počítania po jednom až po slovné úlohy.
   Každá lekcia má ukážku krok za krokom a potom päť úloh. Tá istá ukážka sa dá vyvolať aj pri úlohe a príde sama po dvoch chybách.
   Lekcia: mk(q, fix) vráti úlohu {q otázka, v obrázok k nej, ok, L možnosti, K kroky vysvetlenia [text, obrázok]} */
const PIK=["🍎","🍓","⭐","🐞","🎈","🍪","🐟","🌼","🚗","🐥"],pik=()=>PIK[rnd(PIK.length)];
const nahod=(a,b)=>a+rnd(b-a+1);
/* obrázky vedľa seba; t(i) = trieda, c(i) = číslo pod obrázkom */
const pVeci=(e,n,t=()=>"",c=()=>"")=>`<div class="pv">${Array.from({length:n},(_,i)=>`<i class="${t(i)}">${e}${c(i)?`<b>${c(i)}</b>`:""}</i>`).join("")}</div>`;
/* desiatkové rámiky: a = modré, b = červené, x = ubraté, prázdne = bodkované */
const pRam=s=>{const L=s.match(/.{1,10}/g)||[""];return `<div class="prs">${L.map(r=>`<div class="pr">${r.padEnd(10,".").split("").map(c=>`<i class="${c==="."?"":"r"+c}"></i>`).join("")}</div>`).join("")}</div>`};
/* desiatky ako tyčky, jednotky ako kocky */
const pDes=(...C)=>`<div class="pds">${C.map(([n,t])=>`<div class="pd ${t||""}">${"<u></u>".repeat(n/10|0)}<span>${"<i></i>".repeat(n%10)}</span></div>`).join("")}</div>`;
/* skoky po číselnej osi */
const pOsa=(od,S)=>{const B=[od];S.forEach(s=>B.push(B[B.length-1]+s));const mn=Math.min(...B),mx=Math.max(...B),X=v=>22+(v-mn)/((mx-mn)||1)*276;return `<svg class="pos" viewBox="0 0 320 112" aria-hidden="true"><path d="M8 78H312" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/>${S.map((s,i)=>{const a=X(B[i]),b=X(B[i+1]),h=Math.max(20,64-Math.abs(b-a)*.32);return `<path d="M${a} 74Q${(a+b)/2} ${h-30} ${b} 74" fill="none" stroke="${s>0?"#1d7a4e":"#c8372d"}" stroke-width="4"/><text x="${(a+b)/2}" y="${(74+h-30)/2-5}" fill="${s>0?"#1d7a4e":"#c8372d"}">${s>0?"+":"−"}${Math.abs(s)}</text>`}).join("")}${B.map(v=>`<circle cx="${X(v)}" cy="78" r="7" fill="#ffd23f" stroke="#2b2140" stroke-width="3"/><text x="${X(v)}" y="106" fill="#2b2140">${v}</text>`).join("")}</svg>`};
const pTanier=(e,k,n)=>`<div class="ptn">${Array.from({length:k},()=>`<div>${`<i>${e}</i>`.repeat(n)}</div>`).join("")}</div>`;
const pPr=t=>`<p class="ppr">${t}</p>`;
/* možnosti: správna a tri blízke */
const pMoz=(ok,D=[-2,-1,1,2],mn=0)=>{const L=[ok];for(const d of shuffle(D)){const v=ok+d;if(L.length<4&&v>=mn&&!L.includes(v))L.push(v)}for(let v=ok+3;L.length<4;v++)if(!L.includes(v))L.push(v);return L.sort((a,b)=>a-b)};
/* vysvetlenia, ktoré používa viac lekcií */
const kPlus=(a,b,e)=>[[`Máme ${a}.`,pVeci(e,a)],[`Plus znamená <b>pridať</b>. Pridáme ${b}.`,pVeci(e,a+b,i=>i<a?"":"novy")],[`Spočítame všetky: je ich ${a+b}.`,pVeci(e,a+b,i=>i<a?"":"novy bez",i=>i+1)+pPr(`${a} + ${b} = ${a+b}`)]];
const kMinus=(a,b,e)=>[[`Máme ${a}.`,pVeci(e,a)],[`Mínus znamená <b>ubrať</b>. Uberieme ${b}.`,pVeci(e,a,i=>i>=a-b?"prec":"")],[`Spočítame, čo ostalo: ${a-b}.`,pVeci(e,a,i=>i>=a-b?"prec":"",i=>i<a-b?i+1:"")+pPr(`${a} − ${b} = ${a-b}`)]];
const kCez=(a,b)=>{const d=10-a;return[[`Máme ${a} a pridáme ${b}.`,pRam("a".repeat(a))+pRam("b".repeat(b))],[`Najprv doplníme do desať. K číslu ${a} chýba ${d}, vezmeme ${d} z červených.`,pRam("a".repeat(a)+"b".repeat(d))+pPr(`${a} + ${d} = 10`)],[`Z ${b} ostalo ešte ${b-d}. Pridáme aj to.`,pRam("a".repeat(a)+"b".repeat(b))+pPr(`10 + ${b-d} = ${a+b}`)]]};
const kCezM=(a,b)=>{const j=a-10,z=b-j;return[[`Máme ${a}. To je 10 a ešte ${j}.`,pRam("a".repeat(a))],[`Uberáme ${b}. Najprv uberieme ${j}, aby ostala rovná desiatka.`,pRam("a".repeat(10)+"x".repeat(j))+pPr(`${a} − ${j} = 10`)],[`Z ${b} treba ubrať ešte ${z}.`,pRam("a".repeat(10-z)+"x".repeat(z))+pPr(`10 − ${z} = ${a-b}`)]]};
const kKrat=(a,b,e)=>[[`${a} × ${b} znamená: ${a}-krát po ${b}. Na každom tanieri je ${b}.`,pTanier(e,a,b)],[`Pripočítavame stále po ${b}.`,pTanier(e,a,b)+pPr(Array(a).fill(b).join(" + "))],[`Spolu je to ${a*b}.`,pPr(Array.from({length:a},(_,i)=>(i+1)*b).join(", "))+pPr(`${a} × ${b} = ${a*b}`)]];
const kDel=(s,k,e)=>{const n=s/k;return[[`Máme ${s}. Rozdelíme ich <b>rovnako</b> na ${k} ${k<5?"taniere":"tanierov"}.`,pVeci(e,s)],[`Dávame po jednom na každý tanier, až kým sa neminú.`,pTanier(e,k,n)],[`Na každom je ${n}. Skúška: ${k} × ${n} = ${s}.`,pTanier(e,k,n)+pPr(`${s} : ${k} = ${n}`)]]};
/* skoky do 100: najprv desiatky, potom jednotky, prípadne cez celú desiatku */
const kSto=(a,b,zn)=>{const D=(b/10|0)*10,j=b%10,z=a+zn*D,k=zn>0?(10-z%10)%10:z%10,S=[],T=[];
  if(D){S.push(zn*D);T.push([`Rozdelíme ${b} na ${D}${j?` a ${j}`:""}. Najprv ${zn>0?"pridáme":"uberieme"} desiatky.`,pOsa(a,[...S])+pPr(`${a} ${zn>0?"+":"−"} ${D} = ${z}`)])}
  if(j){if(k&&j>k){S.push(zn*k);T.push([`Teraz ideme k rovnej desiatke: ${zn>0?"pridáme":"uberieme"} ${k}.`,pOsa(a,[...S])+pPr(`${z} ${zn>0?"+":"−"} ${k} = ${z+zn*k}`)]);S.push(zn*(j-k));T.push([`A zvyšok, ešte ${j-k}.`,pOsa(a,[...S])+pPr(`${z+zn*k} ${zn>0?"+":"−"} ${j-k} = ${a+zn*b}`)])}
    else{S.push(zn*j);T.push([`Potom ${zn>0?"pridáme":"uberieme"} jednotky: ${j}.`,pOsa(a,[...S])+pPr(`${z} ${zn>0?"+":"−"} ${j} = ${a+zn*b}`)])}}
  return T};
/* slovné úlohy: čísla sú vždy aspoň 5, aby sedel tvar slova */
const SLU=[(a,b)=>[`Na strome sedelo ${a} vtákov a priletelo ďalších ${b}. Koľko ich je spolu?`,a+b,`Prileteli ďalšie, takže <b>pridávame</b>. ${a} + ${b}`,"+"],
(a,b)=>[`‹Nudi zjedol¦Nudinka zjedla› ráno ${a} jahôd a večer ${b} jahôd. Koľko jahôd to bolo spolu?`,a+b,`Spolu znamená <b>plus</b>. ${a} + ${b}`,"+"],
(a,b)=>[`V miske bolo ${a+b} sušienok. Deti zjedli ${b} sušienok. Koľko ich ostalo?`,a,`Sušienok ubudlo, takže <b>uberáme</b>. ${a+b} − ${b}`,"-"],
(a,b)=>[`Ema má ${a+b} nálepiek, Leo má ${b} nálepiek. O koľko viac ich má Ema?`,a,`„O koľko viac“ zistíme tak, že od väčšieho čísla <b>odčítame</b> menšie. ${a+b} − ${b}`,"-"],
(a,b)=>[`V autobuse bolo ${a+b} ľudí a ${b} ľudí vystúpilo. Koľko ľudí ide ďalej?`,a,`Ľudia vystúpili, takže <b>uberáme</b>. ${a+b} − ${b}`,"-"],
(a,b)=>[`V záhrade kvitne ${a} tulipánov a ${b} ruží. Koľko kvetov tam kvitne?`,a+b,`Tulipány aj ruže sú kvety, počítame ich spolu. ${a} + ${b}`,"+"]];
const LEKC=[
{s:"Začíname",od:4,n:"Počítame po jednom",e:"👆",mk:(q,f)=>{const n=f?4:q<2?nahod(2,5):nahod(4,10),e=pik();return{q:"Koľko ich je?",v:pVeci(e,n),ok:n,L:pMoz(n,[-2,-1,1,2],1),K:[["Ukazuj prstom a pri každom povedz jedno číslo.",pVeci(e,n,i=>i?"slabo":"",i=>i?"":1)],["Na žiadny nezabudni a žiadny nepočítaj dvakrát.",pVeci(e,n,()=>"",i=>i+1)],[`Posledné číslo povie, koľko ich je: ${n}.`,pVeci(e,n,i=>i===n-1?"novy":"",i=>i+1)]]}}},
{s:"Začíname",od:4,n:"Čoho je viac?",e:"⚖️",mk:(q,f)=>{let a=f?5:nahod(2,7),b=f?3:nahod(2,7);if(!f&&q!==2)while(b===a)b=nahod(2,7);if(!f&&q===2)b=a;const E=shuffle(PIK).slice(0,2),ok=a>b?E[0]:b>a?E[1]:"Rovnako",par=(z)=>pVeci(E[0],a,i=>z&&i>=b?"novy":"")+pVeci(E[1],b,i=>z&&i>=a?"novy":"");return{q:"Čoho je viac?",v:pVeci(E[0],a)+pVeci(E[1],b),ok,L:[E[0],E[1],"Rovnako"],K:[["Uložíme ich pekne pod seba, každý má svojho kamaráta.",par()],a===b?["Každý má kamaráta a nikto neostal sám.",par()]:["Tí označení ostali bez kamaráta.",par(1)],[a===b?`Je ich rovnako: ${a} a ${b}.`:`Viac je teda ${ok}, lebo ${Math.max(a,b)} je viac ako ${Math.min(a,b)}.`,par(1)]]}}},
{s:"Začíname",od:4,n:"Čo je plus?",e:"➕",mk:(q,f)=>{const a=f?3:nahod(1,3+(q>2)),b=f?2:nahod(1,q>2?3:2),e=pik();return{q:`${a} + ${b}`,v:`<div class="pvm">${pVeci(e,a)}<b>+</b>${pVeci(e,b)}</div>`,ok:a+b,L:pMoz(a+b,undefined,1),K:kPlus(a,b,e)}}},
{s:"Začíname",od:4,n:"Čo je mínus?",e:"➖",mk:(q,f)=>{const a=f?5:nahod(3,q>2?7:5),b=f?2:nahod(1,Math.min(3,a-1)),e=pik();return{q:`${a} − ${b}`,v:pVeci(e,a,i=>i>=a-b?"prec":""),ok:a-b,L:pMoz(a-b),K:kMinus(a,b,e)}}},
{s:"Plus a mínus",od:6,n:"Počítame do 10",e:"🔟",mk:(q,f)=>{const e=pik();if(f||q%2===0){const a=f?4:nahod(2,7),b=f?5:nahod(1,10-a);return{q:`${a} + ${b}`,v:"",ok:a+b,L:pMoz(a+b),K:kPlus(a,b,e)}}const a=nahod(5,10),b=nahod(1,a-1);return{q:`${a} − ${b}`,v:"",ok:a-b,L:pMoz(a-b),K:kMinus(a,b,e)}}},
{s:"Plus a mínus",od:6,n:"Kamaráti desiatky",e:"🤝",mk:(q,f)=>{const a=f?7:[9,5,8,6,3,4,2,7][(q*3+rnd(3))%8],b=10-a;return{q:`${a} + ? = 10`,v:pRam("a".repeat(a)),ok:b,L:pMoz(b,[-2,-1,1,2],1),K:[["Rámik má 10 okienok. Keď je plný, je to desať.",pRam("a".repeat(10))],[`Plných je ${a}. Koľko okienok je prázdnych?`,pRam("a".repeat(a))],[`Chýba ${b}. ${a} a ${b} sú kamaráti, spolu dajú 10.`,pRam("a".repeat(a)+"b".repeat(b))+pPr(`${a} + ${b} = 10`)]]}}},
{s:"Plus a mínus",od:6,n:"Plus cez desiatku",e:"🌉",mk:(q,f)=>{const a=f?8:nahod(6,9),b=f?5:nahod(11-a,9);return{q:`${a} + ${b}`,v:"",ok:a+b,L:pMoz(a+b,[-2,-1,1,2,-10]),K:kCez(a,b)}}},
{s:"Plus a mínus",od:6,n:"Mínus cez desiatku",e:"🛝",mk:(q,f)=>{const a=f?13:nahod(11,17),b=f?5:nahod(a-9,9);return{q:`${a} − ${b}`,v:"",ok:a-b,L:pMoz(a-b,[-2,-1,1,2,10]),K:kCezM(a,b)}}},
{s:"Veľké čísla",od:7,n:"Desiatky a jednotky",e:"🧱",mk:(q,f)=>{const m=!f&&q%2===1,x=f?3:nahod(2,5),y=f?4:nahod(3,6),p=f?2:nahod(1,m?x-1:4),r=f?5:nahod(1,m?y:9-y),a=x*10+y,b=p*10+r,v=m?a-b:a+b,z=m?"−":"+";return{q:`${a} ${z} ${b}`,v:"",ok:v,L:pMoz(v,[-10,10,-1,1,2],0),K:[["Tyčka je desať, kocka je jeden. Takto vyzerajú obe čísla.",pDes([a,""],[b,"c"])],[`Desiatky k desiatkam: ${x*10} ${z} ${p*10} = ${m?(x-p)*10:(x+p)*10}.`,pDes([x*10,""],[p*10,"c"])],[`Jednotky k jednotkám: ${y} ${z} ${r} = ${m?y-r:y+r}.`,pDes([y,""],[r,"c"])],["A dáme to dokopy.",pDes([v,""])+pPr(`${a} ${z} ${b} = ${v}`)]]}}},
{s:"Veľké čísla",od:7,n:"Skoky do 100",e:"🦘",mk:(q,f)=>{const m=!f&&q%2===1;let a,b;if(f){a=47;b=25}else if(m){do{a=nahod(31,95);b=nahod(12,a-11)}while(b%10<=a%10)}else do{a=nahod(15,68);b=nahod(12,94-a)}while(a%10+b%10<11);const v=m?a-b:a+b;return{q:`${a} ${m?"−":"+"} ${b}`,v:"",ok:v,L:pMoz(v,[-10,10,-1,1,-2]),K:kSto(a,b,m?-1:1)}}},
{s:"Krát a delenie",od:8,n:"Čo je krát?",e:"✖️",mk:(q,f)=>{const a=f?3:nahod(2,q>2?5:4),b=f?4:nahod(2,q>2?6:5),e=pik();return{q:`${a} × ${b}`,v:q<2||f?pTanier(e,a,b):"",ok:a*b,L:pMoz(a*b,[-b,b,-1,1,a],1),K:kKrat(a,b,e)}}},
{s:"Krát a delenie",od:8,n:"Čo je delenie?",e:"🍰",mk:(q,f)=>{const k=f?3:nahod(2,4),n=f?4:nahod(2,q>2?6:4),e=pik();return{q:`${k*n} : ${k}`,v:q<2?pVeci(e,k*n):"",ok:n,L:pMoz(n,[-2,-1,1,2],1),K:kDel(k*n,k,e)}}},
{s:"Krát a delenie",od:8,n:"Najprv krát, potom plus",e:"🚦",mk:(q,f)=>{const a=f?3:nahod(2,5),b=f?4:nahod(2,6),c=f?2:nahod(2,9),m=!f&&q%2===1&&a*b>c,k=a*b,v=m?k-c:k+c,t=m?`${a} × ${b} − ${c}`:`${c} + ${a} × ${b}`;return{q:t,v:"",ok:v,L:pMoz(v,[(m?(b-c)*a:(c+a)*b)-v,-1,1,2,-2,10],0),K:[["Krát má prednosť, ako auto na hlavnej ceste.",pPr(m?`<mark>${a} × ${b}</mark> − ${c}`:`${c} + <mark>${a} × ${b}</mark>`)],[`Najprv teda vypočítame ${a} × ${b} = ${k}.`,pTanier("🔵",a,b)],[`Až potom ${m?"uberieme":"pridáme"} ${c}.`,pPr(m?`${k} − ${c} = ${v}`:`${c} + ${k} = ${v}`)]]}}},
{s:"Krát a delenie",od:8,n:"Slovné úlohy",e:"📖",mk:(q,f)=>{const a=f?8:nahod(5,9),b=f?6:nahod(5,9),[t,ok,vys,z]=SLU[f?0:(q+pocZac)%SLU.length](a,b);return{q:t,slov:1,v:"",ok,L:pMoz(ok,[-2,-1,1,2,10]),K:[[vys+".",pPr(z==="+"?`${a} + ${b} = ?`:`${a+b} − ${b} = ?`)],...(z==="+"?kCez(a,b).slice(a+b>10?1:0,3):a+b>10&&b>a+b-10?kCezM(a+b,b).slice(1):[[`Uberieme ${b}.`,pRam("a".repeat(a)+"x".repeat(b))+pPr(`${a+b} − ${b} = ${a}`)]])]}}}];
let pocZac=0;
HRY.push({k:"pocty",n:"Učíme sa počítať",v:"od 4 rokov",c:"#b9e4c9",
e:IK('<rect x="5" y="9" width="54" height="38" rx="6" fill="#2f7d57" stroke="#7a4a22" stroke-width="4"/><g font-family="\'Baloo 2\',sans-serif" font-weight="800" font-size="19" text-anchor="middle" fill="#fff"><text x="32" y="34.500">1+2=</text></g><path d="M18 58l5-10M46 58l-5-10" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/>'),
run(el,win){
  const C=casovac(),hot=()=>store.poc&&typeof store.poc==="object"&&!Array.isArray(store.poc)?store.poc:store.poc={},SK=[...new Set(LEKC.map(l=>l.s))];
  const hlava=(q,N,t)=>`<div class="dots">${Array.from({length:N},(_,i)=>`<i class="d ${i<q?"on":""}"></i>`).join("")}</div><div class="vhl"><div class="gn" id="gn"></div><p class="big" id="pq" aria-live="polite">${t}</p></div>`;
  /* ukážka krok za krokom; dá sa vrátiť aj späť */
  const ukazka=(P,nadpis,konT,kon)=>{let i=0;const kresli=()=>{C.stop();el.className="stage abc poc";el.innerHTML=`${hlava(i+1,P.K.length,P.K[i][0])}<p class="ppr pul">${nadpis}</p><div class="pobr">${P.K[i][1]}</div><div class="srad">${i?'<button type="button" class="act" id="pspat">Späť</button>':""}<button type="button" class="cta" id="pdal">${i<P.K.length-1?"Ďalej":konT}</button></div>`;mountNudi($("gn"),store.wear);mood($("gn"),"happy");sfx.tap();$("over").scrollTop=0;
    $("pdal").onclick=()=>++i<P.K.length?kresli():kon();if($("pspat"))$("pspat").onclick=()=>{i--;kresli()}};kresli()};
  const lekcia=l=>{const Z=LEKC[l],h=[1,2,3,3][SK.indexOf(Z.s)],N=5;let q=0,chyb=0;const bolo=new Set();pocZac=rnd(6);overBack=menu;
    const uloha=(P,vyr=new Set(),pomoc=false)=>{C.stop();let zle=0,koniec=false;el.className="stage abc poc";
      el.innerHTML=`${hlava(q,N,P.slov?"Čítaj a počítaj":/\?/.test(P.q)?P.q.replace("?",'<u id="pu">?</u>'):`${P.q} = <u id="pu">?</u>`)}${P.slov?`<p class="pslo">${P.q}</p>`:""}${P.v?`<div class="pobr">${P.v}</div>`:""}<div class="abm pi" id="am">${P.L.map((v,i)=>`<button type="button" data-v="${v}" style="color:${PFAR[i]}" class="${v==="Rovnako"?"slo":""}" ${vyr.has(String(v))?"disabled":""}>${v}</button>`).join("")}</div><button type="button" class="act knap" id="ph">💡 Ukáž mi ako</button>`;
      if(P.q.endsWith("?")&&!P.slov)$("pq").textContent=P.q;mountNudi($("gn"),store.wear);mood($("gn"),"happy");
      const vysvetli=()=>ukazka(P,P.slov?"Takto na to:":/\?/.test(P.q)?P.q:`${P.q} = ?`,"Už to viem!",()=>uloha(P,vyr,true));
      $("ph").onclick=()=>{if(koniec)return;chyb++;vysvetli()};
      $("am").onclick=e=>{const b=e.target.closest("button");if(!b||koniec||b.disabled)return;
        if(b.dataset.v===String(P.ok)){koniec=true;b.classList.add("ok");if($("pu"))$("pu").textContent=P.ok;sfx.pop();[659,880].forEach((f,i)=>tone(f,.08+i*.1,.25,"triangle",.15));const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,14);mood($("gn"),"jump",700);q++;return C.po(dalej,1500)}
        chyb++;zle++;b.disabled=true;vyr.add(b.dataset.v);sfx.no();mood($("gn"),"sad",900);
        if(zle>1&&!pomoc){koniec=true;$("pq").textContent="Nevadí, ukážem ti to.";C.po(vysvetli,1100)}}};
    const dalej=()=>{if(q===N){hot()[l]=Math.max(hot()[l]||0,chyb?1:2);save();return win(l<LEKC.length-1?`Lekcia ${l+1} je hotová!`:"Hurá, aj posledná lekcia je hotová!",h+(chyb?0:1),chyb?"Bez pomoci a bez chyby je hviezda navyše.":"Bez jedinej chyby! Hviezda navyše.")}
      let P,i=0;do P=Z.mk(q);while(bolo.has(P.q+P.v.length)&&++i<25);bolo.add(P.q+P.v.length);uloha(P)};
    const D=Z.mk(0,1);ukazka(D,D.slov?D.q:/\?/.test(D.q)?D.q:`${D.q} = ?`,"Skúsim to!",dalej)};
  const menu=()=>{C.stop();overBack=null;el.className="stage pocm";const H=hot(),nove=LEKC.findIndex((_,i)=>!H[i]);
    el.innerHTML=`<p class="big">Učíme sa počítať</p><div class="detek"><div class="gn" id="gn"></div><span aria-hidden="true">🧮</span></div><p class="ktip">‹Nudi¦Nudinka› ti všetko najprv ukáže a potom to skúsiš ty.</p>${SK.map(s=>{const L=LEKC.map((l,i)=>({...l,i})).filter(l=>l.s===s);return `<div class="psk"><b>${s}<small>od ${L[0].od} rokov</small></b>${L.map(l=>`<button type="button" data-l="${l.i}" class="${H[l.i]?"hot":""} ${l.i===nove?"nova":""}"><span aria-hidden="true">${l.e}</span><b>${l.i+1}. ${l.n}</b><em>${H[l.i]===2?"🏅":H[l.i]?"✓":l.i===nove?"Teraz":""}</em></button>`).join("")}</div>`}).join("")}`;
    mountNudi($("gn"),store.wear);el.onclick=e=>{const b=e.target.closest("[data-l]");if(b){el.onclick=null;ac();lekcia(+b.dataset.l)}}};
  menu();return()=>{C.stop();el.onclick=null};
}});
