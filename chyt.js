/* Chyť Nudiho: vykúka z jamiek a treba ho rýchlo poštekliť.
   d = jamky, m = koľko chytiť, s = čas v sekundách, v = ako dlho vykúka (na začiatku, na konci), g = prestávka, na = koľkí naraz; podiely: k kaktus, z zlatá koruna, p prilba; f = chytá sa len jedna farba; hv = body na hviezdy */
const CHYT=[{n:"Pomalé jamky",p:"4 jamky, chyť ‹ho¦ju› 10-krát",h:1,d:4,m:10,v:[3600,2600],g:450,na:1},
{n:"Pozor, kaktus!",p:"6 jamiek, chyť ‹ho¦ju› 15-krát",h:2,d:6,m:15,v:[2400,1700],g:380,na:2,k:.2},
{n:"Rýchle jamky",p:"9 jamiek, 45 sekúnd",h:3,d:9,s:45,v:[1650,1050],g:330,na:2,k:.18,z:.09,p:.13,hv:[0,20,40]},
{n:"Len jedna farba",p:"9 jamiek, 60 sekúnd, farba sa mení",h:4,d:9,s:60,v:[1500,950],g:300,na:3,k:.08,z:.05,f:1,hv:[0,15,32,50]}];
const CFAR=[["zeleny","zeleného","zelenú","#58b33a"],["modry","modrého","modrú","#3b82d6"],["oranzovy","oranžového","oranžovú","#ee8a35"],["ruzovy","ružového","ružovú","#ec64ab"],["fialovy","fialového","fialovú","#8d5fe0"]];
const KAKT='<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#1c5c33" stroke-width="4" stroke-linejoin="round"><path d="M36 100V30a14 14 0 0128 0v70z" fill="#4fae5b"/><path d="M36 70H26a10 10 0 01-10-10V48a6 6 0 0112 0v8h8zM64 62h10a10 10 0 0010-10V40a6 6 0 00-12 0v8h-8z" fill="#4fae5b"/></g><path d="M44 30v60M56 30v60" stroke="#8fdc93" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="44" cy="42" r="4" fill="#17324a"/><circle cx="57" cy="42" r="4" fill="#17324a"/><path d="M44 53q6-6 13 0" fill="none" stroke="#17324a" stroke-width="3" stroke-linecap="round"/><path d="M50 16l-9-9 9 3 3-9 3 9 9-2-9 8z" fill="#ff5d9a"/></svg>';
const CHKOR='<svg class="cnav" viewBox="0 0 60 40" aria-hidden="true"><path d="M5 36L2 9l15 12L30 3l13 18L58 9l-3 27z" fill="#ffd23f" stroke="#a36a00" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="27" r="4" fill="#ff5d73"/></svg>',CHPRI='<svg class="cnav pri" viewBox="0 0 80 46" aria-hidden="true"><path d="M8 38a32 32 0 0164 0z" fill="#ff6f59" stroke="#7a1f14" stroke-width="3"/><path d="M34 8h12v30H34z" fill="#ffd23f"/><rect x="2" y="35" width="76" height="9" rx="4.500" fill="#c8372d" stroke="#7a1f14" stroke-width="3"/></svg>';
HRY.push({k:"chyt",n:"Chyť ‹Nudiho¦Nudinku›",v:"od 2 rokov",c:"#b5dd8c",
e:IK(`<ellipse cx="32" cy="50" rx="27" ry="10" fill="#7a4a22" stroke="#2b2140" stroke-width="2.500"/><g transform="translate(32 32) scale(1.050)">${IK_NUDI}</g><path d="M5 50a27 10 0 0054 0v8H5z" fill="#6dbb4a"/><path d="M5 50a27 10 0 0054 0" fill="none" stroke="#2b2140" stroke-width="2.500"/>`),
run(el,win){
  const C=casovac(),rek=()=>store.chyt&&typeof store.chyt==="object"&&!Array.isArray(store.chyt)?store.chyt:store.chyt={};
  const hraj=L=>{
    const U=CHYT[L],J=[];let body=0,mimo=0,t0=0,konec=false,far=null,posl=-1;overBack=()=>playGame(HRY.find(h=>h.k==="chyt"));C.stop();
    CFAR.forEach(f=>{if(U.f)new Image().src=`nudi-${f[0]}.webp`});
    el.className="stage chy";el.innerHTML=`<div class="chh"><p class="big" id="cq" aria-live="polite"></p><p class="bcnt"><b id="cb"></b>${U.s?'<span id="ct"></span>':""}</p>${U.s?'<div class="bar"><i id="cl"></i></div>':""}</div><div class="jamy j${U.d}" id="cj">${Array.from({length:U.d},(_,i)=>`<button type="button" class="jama" data-i="${i}" aria-label="Jamka ${i+1}"><span class="jdi"></span><span class="jok"><span class="jv"></span></span></button>`).join("")}</div>`;
    const cas=()=>performance.now()-t0,podiel=()=>U.s?Math.min(1,cas()/U.s/1000):Math.min(1,body/U.m),B=[...el.querySelectorAll(".jama")];
    const stav=()=>{$("cb").textContent=U.s?`Body: ${body}`:`${body} z ${U.m}`};
    const farba=()=>{let f;do f=CFAR[rnd(5)];while(f===far);far=f;el.style.setProperty("--cf",f[3]);el.style.setProperty("--ct",["modry","fialovy"].includes(f[0])?"#fff":"#2b2140");el.classList.add("sfar");$("cq").textContent=`Chytaj len ‹${f[1]}¦${f[2]}›!`;$("cq").classList.remove("puls2");void $("cq").offsetWidth;$("cq").classList.add("puls2");[523,784,1047].forEach((x,i)=>tone(x,i*.09,.2,"triangle",.14))};
    const schovaj=i=>{const j=J[i];if(!j)return;J[i]=null;B[i].classList.remove("hore")};
    const vykuk=()=>{
      if(konec)return;if(J.filter(Boolean).length>=U.na)return;const V=B.map((_,i)=>i).filter(i=>!J[i]&&!B[i].dataset.x&&i!==posl);if(!V.length)return;const i=posl=V[rnd(V.length)],v=B[i].querySelector(".jv");
      let r=Math.random(),t="n",col=null;for(const k of["k","z","p"]){if(U[k]&&r<U[k]){t=k;break}r-=U[k]||0}
      if(U.f&&t!=="k"){const ma=J.some(j=>j&&j.dob);const F=!ma||Math.random()<.45?far:CFAR[rnd(5)];col=F[0]}
      v.innerHTML=t==="k"?KAKT:nudiSVG("",col?{col}:{})+(t==="z"?CHKOR:t==="p"?CHPRI:"");v.className="jv t"+t;
      const j=J[i]={t,col,zivot:t==="p"?2:1,get dob(){return t!=="k"&&(!U.f||col===far[0])}};requestAnimationFrame(()=>B[i].classList.add("hore"));
      const d=U.v[0]+(U.v[1]-U.v[0])*podiel();C.po(()=>{if(J[i]===j)schovaj(i)},d*(t==="p"?1.35:1)*(.85+Math.random()*.3))};
    const plus=(b,t,zl)=>{const r=b.getBoundingClientRect(),s=document.createElement("span");s.className="cplus"+(zl?" zl":"");s.textContent=t;s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height*.25}px`;document.body.append(s);setTimeout(()=>s.remove(),800)};
    const zasah=i=>{const b=B[i],j=J[i];if(konec||!t0)return;if(!j){noise(.05,.1,500);return}
      if(!j.dob){sfx.no();mimo++;if(U.s){body=Math.max(0,body-1);plus(b,"−1",1)}b.classList.remove("nie");void b.offsetWidth;b.classList.add("nie");schovaj(i);return stav()}
      if(--j.zivot){sfx.boing&&sfx.boing();tone(900,0,.12,"square",.06);const p=b.querySelector(".cnav");if(p)p.classList.add("pada");return}
      const z=j.t==="z"?3:j.t==="p"?2:1;body+=z;J[i]=null;b.dataset.x=1;const v=b.querySelector(".jv");v.classList.add("chyt");if(z>1)sfx.gold?sfx.gold():sfx.win();else{sfx.pop();sfx.giggle()}
      const r=b.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height*.35,10);plus(b,U.s?"+"+z:["Hihi!","Mám ťa!","Haha!","Ešte!"][rnd(4)]);stav();
      C.po(()=>{b.classList.remove("hore");C.po(()=>delete b.dataset.x,260)},380);if(!U.s&&body>=U.m)koniec()};
    const koniec=()=>{if(konec)return;konec=true;B.forEach(b=>b.classList.remove("hore"));sfx.bell();
      C.po(()=>{if(!U.s)return win("‹Nudi je chytený! To bola¦Nudinka je chytená! To bola› naháňačka!",U.h+(L&&!mimo?1:0),L?mimo?"Bez kaktusu je hviezda navyše.":"Ani jeden kaktus! Hviezda navyše.":"");
        const h=Math.max(1,U.hv.filter(x=>body>=x).length),R=rek(),old=R[L]||0;if(body>old){R[L]=body;save()}
        const dal=U.hv.find(x=>x>body);win(`Máš ${body} ${body===1?"bod":body>1&&body<5?"body":"bodov"}!`,h,old&&body>old?`Nový rekord! Predtým ${old}.`:dal?`Na ďalšiu hviezdu treba ${dal} bodov.`:"Lepšie sa to už nedá!")},800)};
    $("cj").onpointerdown=e=>{const b=e.target.closest(".jama");if(b){e.preventDefault();zasah(+b.dataset.i)}};
    $("cj").onclick=e=>{if(e.detail===0){const b=e.target.closest(".jama");if(b)zasah(+b.dataset.i)}};
    stav();
    /* odpočítanie, aby sa dalo pripraviť */
    let k=3;const pocitaj=()=>{if(k){$("cq").textContent=k+"…";sfx.tick();tone(440,0,.12,"triangle",.14);k--;return C.po(pocitaj,650)}
      t0=performance.now();tone(880,0,.3,"triangle",.16);if(U.f){farba();C.kazdych(()=>{if(!konec&&cas()<U.s*1000-6000)farba()},12000)}else $("cq").textContent=L===1?"Chytaj, ale kaktusu sa nedotkni!":L===2?"Prilbu ťukni dvakrát!":"Chyť ‹Nudiho¦Nudinku›!";
      vykuk();C.kazdych(vykuk,U.g);if(U.s)C.kazdych(()=>{const z=Math.max(0,U.s-cas()/1000);$("ct").textContent=Math.ceil(z)+" s";$("cl").style.transform=`scaleX(${z/U.s})`;if(!z)koniec()},200)};
    pocitaj();
  };
  const R=rek();el.innerHTML=`<p class="big">Chyť ‹Nudiho¦Nudinku›!</p><div class="gn" id="gn"></div><p class="ktip">‹Nudi vykúka z jamiek. Ťukni naňho¦Nudinka vykúka z jamiek. Ťukni na ňu›, skôr ako sa schová!</p>${urovne(CHYT.map((b,i)=>[b.n,`${b.p}<br>${i===0?"1 ⭐":`najviac ${b.hv?b.hv.length:b.h+1} ⭐`}${R[i]?`, rekord ${R[i]}`:""}`]),[4,6,8])}`;
  mountNudi($("gn"),store.wear);el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  return()=>{C.stop();el.classList.remove("sfar");el.style.removeProperty("--cf")};
}});
