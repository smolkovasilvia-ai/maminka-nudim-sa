/* Bludisko: Nudi ide z bodu A do bodu B. Každé bludisko sa vygeneruje nanovo, jedna hra = tri bludiská.
   Úloha kola: w × h políčok, s = koľko slepých uličiek sa prepojí (0 = jediná cesta), z = koľko vecí pozbierať,
   k = kľúč a brána, v = čarovné víry, t = tma */
const BLUD=[
{n:"Ľahké",p:"Krátke cesty, nápoveda bez obmedzenia",h:1,U:[{w:4,h:5,s:.6},{w:5,h:6,s:.6},{w:5,h:7,s:.5,z:2}]},
{n:"Stredné",p:"Zbieranie pokladov, kľúč a brána",h:2,U:[{w:7,h:8,s:.35},{w:7,h:9,s:.25,z:3},{w:8,h:10,s:0,k:1}]},
{n:"Ťažké",p:"Veľké bludiská, víry a tma",h:3,U:[{w:9,h:12,s:0,k:1,z:2},{w:10,h:13,s:0,v:1},{w:10,h:12,s:.1,t:1}]},
{n:"Majstrovské",p:"Obrovské bludiská a všetko naraz",h:4,U:[{w:12,h:15,s:0,k:1,z:3},{w:12,h:16,s:0,v:1,z:3},{w:12,h:15,s:0,k:1,t:1}]}];
/* svety: podlaha, stena, vrch steny, cieľ, kam ide, čo sa zbiera, tmavá podlaha */
const BSVET=[
["#dff3bd","#2f7d3b","#5fb95e","🏠","domov","🍓","jahody"],
["#e6d9c6","#6a5341","#9b7d63","💰","k pokladu","💎","drahokamy"],
["#c9efff","#c9503f","#ff8d76","⛵","k lodi","🐚","mušle"],
["#2d2668","#5a48b8","#a08cff","🚀","k rakete","⭐","hviezdičky",1],
["#f2faff","#5b93c4","#9fd0f2","⛄","k snehuliakovi","🥕","mrkvy"],
["#fff2f8","#c74d86","#ff9cc7","🎂","k torte","🍬","cukríky"],
["#ece3fa","#574585","#8c76c4","🏰","do zámku","🔮","čarovné gule"]];

/* vygeneruje bludisko; O[c] = kam sa dá z políčka prejsť */
function bludGen(U){
  const {w,h}=U,n=w*h,O=Array.from({length:n},()=>[]),sus=c=>[c%w?c-1:-1,c%w<w-1?c+1:-1,c-w,c+w].filter(x=>x>=0&&x<n);
  const spoj=(a,b)=>{O[a].push(b);O[b].push(a)},rozp=(a,b)=>{O[a]=O[a].filter(x=>x!==b);O[b]=O[b].filter(x=>x!==a)};
  const bol=new Set([rnd(n)]),Z=[...bol];
  while(Z.length){const c=Z[Z.length-1],V=sus(c).filter(x=>!bol.has(x));if(!V.length){Z.pop();continue}const x=V[rnd(V.length)];spoj(c,x);bol.add(x);Z.push(x)}
  if(U.s)for(let c=0;c<n;c++)if(O[c].length===1&&Math.random()<U.s){const V=sus(c).filter(x=>!O[c].includes(x));if(V.length)spoj(c,V[rnd(V.length)])}
  const M={w,h,n,O,A:[0,w-1,n-w,n-1][rnd(4)],B:0,brana:null,kluc:-1,V:[],Z:[]};
  /* cieľ je čo najďalej od začiatku */
  const D=bludDial(M,M.A);M.B=D.indexOf(Math.max(...D));const cesta=bludCesta(M,M.A,[M.B],0);
  const volne=new Set([...Array(n).keys()].filter(c=>c!==M.A&&c!==M.B)),slepe=(L)=>{const F=L.filter(c=>volne.has(c)),X=F.filter(c=>O[c].length===1);return shuffle(X.length?X:F)};
  const rez=(od,po)=>{const i=Math.max(1,Math.min(cesta.length-3,Math.floor(cesta.length*(od+Math.random()*(po-od)))));return [cesta[i],cesta[i+1]]};
  const strana=(a,b)=>{rozp(a,b);const D=bludDial(M,M.A),I=[],J=[];D.forEach((d,c)=>(d<0?J:I).push(c));return [I,J]};
  if(U.v){const [a,b]=rez(.35,.6),[I,J]=strana(a,b);const dl=(L,z)=>{const D=bludDial(M,z);return slepe(L).slice(0,4).sort((x,y)=>D[y]-D[x])[0]};M.V=[dl(I,M.A),dl(J,M.B)];M.V.forEach(c=>volne.delete(c))}
  if(U.k){const [a,b]=rez(.6,.85),[I]=strana(a,b);M.kluc=slepe(I)[0];volne.delete(M.kluc);spoj(a,b);M.brana=[a,b]}
  if(U.z){const L=slepe([...volne]),R=shuffle([...volne].filter(c=>!L.includes(c)));M.Z=[...L,...R].slice(0,U.z)}
  return M;
}
/* kroky z políčka: brána bez kľúča nepustí, vír prenesie do druhého víru */
const bludKam=(M,x)=>{const i=M.V.indexOf(x);return i<0?x:M.V[1-i]};
const jeBrana=(M,a,b)=>!!M.brana&&M.brana.includes(a)&&M.brana.includes(b);
function bludDial(M,z){const D=Array(M.n).fill(-1),Q=[z];D[z]=0;for(const c of Q)for(const x of M.O[c])if(D[x]<0){D[x]=D[c]+1;Q.push(x)}return D}
/* najkratšia cesta k najbližšiemu z cieľov, null = nedá sa */
function bludCesta(M,z,C,kluc,naj=1e9){
  const P=new Map([[z,-1]]),D=new Map([[z,0]]),Q=[z];
  for(const c of Q){if(C.includes(c)&&c!==z){const R=[];for(let x=c;x>=0;x=P.get(x))R.unshift(x);return R}if(D.get(c)>=naj)continue;
    for(const s of M.O[c]){if(!kluc&&jeBrana(M,c,s))continue;const x=bludKam(M,s);if(!P.has(x)){P.set(x,c);D.set(x,D.get(c)+1);Q.push(x)}}}
  return null;
}
/* ukončenie hry s Nudim pred koncom; X aj Koniec hru zavrú */
function rozlucka(el,text,dalej){
  const spat=overBack;overBack=null;el.className="stage";sfx.magic();
  el.innerHTML=`<div class="gn" id="gk0"></div><p class="big">Pekne ste si zahrali!</p><p class="ktip">${text}</p><button type="button" class="cta" id="ke">Koniec</button><button type="button" class="act" id="kn2">Predsa ešte hráme</button>`;
  mountNudi($("gk0"),store.wear);mood($("gk0"),"dance",1800);$("ke").onclick=closeOver;$("kn2").onclick=()=>{overBack=spat;dalej()};
}
sfx.krok=i=>tone(330+(i%5)*40,0,.05,"sine",.06);

HRY.push({k:"bludisko",n:"Bludisko",v:"od 3 rokov",c:"#b9e58c",
e:IK(`<rect x="5" y="5" width="54" height="54" rx="11" fill="#dff3bd" stroke="#2b2140" stroke-width="2.500"/><path d="M18 6v14h12M42 58V46H30M6 32h12v14M58 32H46V18" fill="none" stroke="#2f7d3b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 13q0 13 14 13t12 12q0 14 13 14" fill="none" stroke="#ff6f59" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><g transform="translate(32 32) scale(.42)">${IK_NUDI}</g>`),
run(el,win){
  const C=casovac(),R=store.blud&&typeof store.blud==="object"?store.blud:store.blud={},cas=s=>`${s>=60?Math.floor(s/60)+" min ":""}${s%60} s`;let naKlav=null;
  const klav=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d&&naKlav){e.preventDefault();naKlav(d)}};
  addEventListener("keydown",klav);
  const hraj=L=>{
    const U=BLUD[L],svet=mech(BSVET);let q=0,spolu=0,pom=0;overBack=()=>playGame(HRY.find(h=>h.k==="bludisko"));
    const kolo=()=>{
      C.stop();const u=U.U[q],M=bludGen(u),W=svet(),[pod,st,vr,ciel,kam,vec,veci,tmavy]=W,{w,h}=M;
      const cs=Math.floor(Math.min((Math.min(innerWidth,520)-28)/w,(innerHeight-182)/h,84)),X=c=>(c%w+.5)*cs,Y=c=>((c/w|0)+.5)*cs,sw=Math.max(5,cs*.17);
      let poz=M.A,kluc=0,zb=new Set(),stopa=[M.A],fr=[],koniec=false,krokov=0,nap=L?3:Infinity,t0=0,narazil=-1;
      const uloha=()=>{const z=M.Z.length-zb.size;return z?`Pozbieraj ${vec} a doveď ‹Nudiho¦Nudinku› ${kam}!`:u.k&&!kluc?"Nájdi 🔑 kľúč a odomkni bránu!":`Doveď ‹Nudiho¦Nudinku› ${kam}! ${ciel}`};
      /* steny: každá medzi políčkami raz, okraj dookola */
      let d=`M0 0H${w*cs}V${h*cs}H0Z`;for(let c=0;c<M.n;c++){const x=c%w*cs,y=(c/w|0)*cs;if(c%w<w-1&&!M.O[c].includes(c+1))d+=`M${x+cs} ${y}v${cs}`;if(c+w<M.n&&!M.O[c].includes(c+w))d+=`M${x} ${y+cs}h${cs}`}
      const znak=(c,t,k,id="")=>`<span class="bz ${k}" ${id} style="left:${X(c)}px;top:${Y(c)}px" aria-hidden="true">${t}</span>`;
      const br=M.brana&&(()=>{const [a,b]=M.brana;return `<span class="bbr ${Math.abs(a-b)===1?"zvis":""}" id="bb" style="left:${(X(a)+X(b))/2}px;top:${(Y(a)+Y(b))/2}px" aria-hidden="true">🔒</span>`})();
      el.className="stage blud";
      el.innerHTML=`<div class="bhl"><p class="big" id="bq" aria-live="polite"></p><p class="bst"><span>${U.n} ${q+1} z ${U.U.length}</span><span id="bs"></span></p></div>
      <div class="bpl ${tmavy?"tmv":""}" id="bp" role="application" aria-label="Bludisko. Ťahaj ‹Nudiho¦Nudinku› prstom alebo použi šípky." style="--c:${cs}px;width:${w*cs}px;height:${h*cs}px;background:${pod}"><svg width="${w*cs}" height="${h*cs}" aria-hidden="true"><path class="bstopa" id="bt" fill="none" stroke-width="${Math.max(3,cs*.11)}" stroke-dasharray="0.1 ${Math.max(7,cs*.25)}" stroke-linecap="round"/><path d="${d}" transform="translate(0 ${sw*.28})" fill="none" stroke="${st}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${vr}" stroke-width="${sw*.72}" stroke-linecap="round" stroke-linejoin="round"/></svg>
      ${znak(M.A,"A","ba")}${M.V.map(c=>znak(c,"🌀","bv")).join("")}${M.Z.map(c=>znak(c,vec,"bi",`data-z="${c}"`)).join("")}${M.kluc>=0?znak(M.kluc,"🔑","bk",'id="bk"'):""}${br||""}<div id="bn2"></div>
      ${u.t?'<div class="btma" id="bm"></div>':""}${znak(M.B,`${ciel}<b>B</b>`,"bc",'id="bc"')}<div class="bnu" id="bn"><div class="gn" id="gn"></div></div>${q||L>1?"":`<span class="bruka" id="br" aria-hidden="true">👆</span>`}</div>
      <div class="srad"><button type="button" class="act knap" id="bh"></button><button type="button" class="act" id="bx">Ukončiť hru</button></div>`;
      mountNudi($("gn"),store.wear);
      const bp=$("bp");
      const stav=t=>{$("bq").innerHTML=t||uloha();$("bs").textContent=[M.Z.length?`${vec} ${zb.size}/${M.Z.length}`:"",u.k&&kluc?"🔑":""].filter(Boolean).join("  ");$("bh").textContent=nap===Infinity?"💡 Ukáž cestu":`💡 Ukáž cestu (${nap})`;$("bh").disabled=!nap||koniec};
      const poloz=()=>{const t=`translate(${X(poz)}px,${Y(poz)}px)`;$("bn").style.transform=t;if($("bm"))$("bm").style.transform=t;if($("br"))$("br").style.transform=t};
      const kresliStopu=()=>{let s="",n=1;for(const c of stopa){if(c<0){n=1;continue}s+=(n?"M":"L")+X(c)+" "+Y(c);n=0}$("bt").setAttribute("d",s)};
      const buch=(x,t)=>{if(narazil===x)return;narazil=x;sfx.tap();const g=$("gn");g.classList.remove("buch");void g.offsetWidth;g.classList.add("buch");if(t)stav(t)};
      const zamknuta=()=>{if(narazil===-9)return;narazil=-9;sfx.no();stav("🔒 Brána je zamknutá, nájdi 🔑 kľúč!");const b=$("bb");b.classList.remove("tras2");void b.offsetWidth;b.classList.add("tras2")};
      /* jeden krok na susedné políčko */
      const krok=x=>{
        if(jeBrana(M,poz,x)&&$("bb")){sfx.magic();const r=$("bb").getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,12);$("bb").remove();stav("Brána je otvorená!");kluc=1}
        if(!t0)t0=Date.now();if($("br"))$("br").remove();narazil=-1;krokov++;
        const c=bludKam(M,x);$("bn").classList.toggle("vlavo",x%w<poz%w);
        if(c!==x){/* vír */fr=[];tah=null;poz=x;poloz();stopa.push(x);koniec=true;C.po(()=>{sfx.magic();$("bn").classList.add("vir");C.po(()=>{poz=c;stopa.push(-1,c);poloz();kresliStopu();$("bn").classList.remove("vir");koniec=false;stav("🌀 Hop! ‹Nudi¦Nudinka› je inde.")},calmMotion()?30:380)},90);return kresliStopu()}
        if(stopa[stopa.length-2]===c)stopa.pop();else stopa.push(c);poz=c;poloz();kresliStopu();sfx.krok(krokov);
        if(M.Z.includes(c)&&!zb.has(c)){zb.add(c);const z=bp.querySelector(`[data-z="${c}"]`),r=z.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,8);z.remove();sfx.pop();tone(784,.04,.18,"triangle",.16);const zv=M.Z.length-zb.size;stav(zv?`Mňam! Ešte ${zv}× ${vec}`.replace("Mňam",vec==="🍓"||vec==="🍬"||vec==="🥕"?"Mňam":"Super"):`Máš všetky ${veci}! Teraz ${kam} ${ciel}`)}
        if(c===M.kluc&&!kluc){kluc=1;$("bk").remove();sfx.win();stav("Máš 🔑 kľúč! Utekaj k bráne 🔒")}
        if(c===M.B){if(zb.size<M.Z.length){fr=[];stav(`Ešte chýba ${M.Z.length-zb.size}× ${vec}`);sfx.no()}else hotovo()}
      };
      C.kazdych(()=>{/* keď je prst ďaleko vpredu, Nudi pridá */for(let i=1+Math.floor(fr.length/4);i>0&&fr.length&&!koniec;i--)krok(fr.shift())},70);
      /* kľúč sa ráta, už keď je na naplánovanej ceste, aby rýchly prst neostal stáť pred bránou */
      const maKluc=()=>kluc||fr.includes(M.kluc);
      const zaklad=()=>fr.length?fr[fr.length-1]:poz;
      /* pridá do frontu cestu k políčku pod prstom, ak naň vedie krátka chodba */
      const k=(x,naj)=>{const z=zaklad();if(x===z||koniec)return true;
        if(M.V.includes(z)&&fr.length)return true;
        const mk=maKluc();if(!mk&&jeBrana(M,z,x)){zamknuta();return false}
        /* vír je vždy len koniec cesty */
        const P=new Map([[z,-1]]),D=new Map([[z,0]]),Q=[z];for(const c of Q){if(c===x)break;if(D.get(c)>=naj||c!==z&&M.V.includes(c))continue;for(const s of M.O[c])if(!P.has(s)&&(mk||!jeBrana(M,c,s))){P.set(s,c);D.set(s,D.get(c)+1);Q.push(s)}}
        if(!P.has(x))return false;const T=[];for(let c=x;c!==z;c=P.get(c))T.unshift(c);fr.push(...T);return true};
      /* rozbehne sa rovno po najbližšiu križovatku */
      const bez=([dx,dy],naj=99)=>{if(koniec)return;fr=[];let c=poz;for(let i=0;i<naj;i++){const x=c%w+dx,y=(c/w|0)+dy,s=y*w+x;if(x<0||x>=w||y<0||y>=h||!M.O[c].includes(s)){if(!i)buch(s);break}if(!kluc&&jeBrana(M,c,s)){if(!i)zamknuta();break}fr.push(s);c=s;if(M.O[c].length>2||M.V.includes(c)||c===M.B||c===M.kluc)break}};
      naKlav=d=>bez(d,1);
      /* ťahanie za Nudiho, potiahnutie kdekoľvek alebo ťuk na políčko */
      let tah=null;const bod=e=>{const r=bp.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]},pol=(x,y)=>Math.min(h-1,Math.max(0,Math.floor(y/cs)))*w+Math.min(w-1,Math.max(0,Math.floor(x/cs)));
      bp.onpointerdown=e=>{if(tah&&tah.id!==e.pointerId)return;ac();const [x,y]=bod(e);tah={id:e.pointerId,x,y,drzi:Math.hypot(x-X(poz),y-Y(poz))<Math.max(cs*.95,30),pohol:false};narazil=-1;try{bp.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()};
      bp.onpointermove=e=>{if(!tah||tah.id!==e.pointerId)return;const [x,y]=bod(e),dx=x-tah.x,dy=y-tah.y,v=Math.hypot(dx,dy);
        if(tah.drzi){const n=Math.max(1,Math.ceil(v/(cs*.4)));for(let i=1;i<=n;i++){const p=pol(tah.x+dx*i/n,tah.y+dy*i/n);if(!k(p,3)&&narazil!==-9&&Math.hypot(X(p)-X(zaklad()),Y(p)-Y(zaklad()))<cs*1.100)buch(p);if(!tah)return}tah.x=x;tah.y=y;tah.pohol=true}
        else if(v>26){tah.x=x;tah.y=y;tah.pohol=true;bez(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)])}};
      const pusti=e=>{if(!tah||tah.id!==e.pointerId)return;const t=tah;tah=null;if(e.type==="pointerup"&&!t.pohol&&!t.drzi){fr=[];if(!k(pol(t.x,t.y),6)&&narazil!==-9){stav("Chyť ‹Nudiho¦Nudinku› a ťahaj ‹ho¦ju› chodbou.");mood($("gn"),"jump",700)}}};
      bp.onpointerup=bp.onpointercancel=pusti;
      /* nápoveda: pár krokov k najbližšiemu cieľu */
      $("bh").onclick=()=>{if(koniec||!nap)return;fr=[];const CI=M.Z.filter(z=>!zb.has(z));if(u.k&&!kluc)CI.push(M.kluc);const P=(CI.length&&bludCesta(M,poz,CI,kluc))||bludCesta(M,poz,[M.B],kluc);if(!P)return;if(L){nap--;pom++}sfx.magic();
        $("bn2").innerHTML=P.slice(1,L?9:7).map((c,i)=>`<i class="bnap" style="left:${X(c)}px;top:${Y(c)}px;--d:${i*110}ms"></i>`).join("");stav();C.po(()=>{if($("bn2"))$("bn2").innerHTML=""},4200)};
      $("bx").onclick=()=>{C.stop();naKlav=null;rozlucka(el,q?`‹Nudi prešiel¦Nudinka prešla› ${q===1?"jedno bludisko":"dve bludiská"}. Hviezdu získate, keď prejde všetky tri.`:"‹Nudi¦Nudinka› sa teší na ďalšie bludisko.",kolo)};
      const hotovo=()=>{koniec=true;fr=[];tah=null;naKlav=null;spolu+=Math.round((Date.now()-t0)/1000);bp.classList.add("svetlo");$("bc").classList.add("je");stav(["Výborne!","‹Nudi to našiel¦Nudinka to našla›!","Super cesta!"][rnd(3)]);mood($("gn"),"dance");sfx.win();const r=$("bn").getBoundingClientRect();spark(r.left,r.top,20);confetti();
        C.po(()=>{if(++q<U.U.length)return kolo();const s=Math.max(1,spolu),st=R[L],rek=st&&s<st;if(!st||rek){R[L]=s;save()}
          win(`‹Nudi prešiel¦Nudinka prešla› všetky tri bludiská za ${cas(s)}!`,U.h+(L&&!pom?1:0),[rek?`Nový rekord! Predtým ${cas(st)}.`:st?`Rekord: ${cas(st)}.`:"",L?pom?"Bez nápovedy je hviezda navyše.":"Bez nápovedy! Hviezda navyše.":""].filter(Boolean).join(" "))},calmMotion()?900:2000)};
      stav();poloz();kresliStopu();
    };
    kolo();
  };
  el.innerHTML=`<p class="big">Bludisko</p><div class="gn" id="gn"></div><p class="ktip">Chyť ‹Nudiho¦Nudinku› prstom a preveď ‹ho¦ju› z bodu A do bodu B.</p>${urovne(BLUD.map((b,i)=>[b.n,`${b.p}<br>${i?`najviac ${b.h+1} ⭐`:"1 ⭐"}${R[i]?`, rekord ${cas(R[i])}`:""}`]),[5,7,9])}`;
  mountNudi($("gn"),store.wear);el.querySelector(".plev").onclick=e=>{const b=e.target.closest("[data-l]");if(b){ac();hraj(+b.dataset.l)}};
  return()=>{C.stop();naKlav=null;removeEventListener("keydown",klav);el.classList.remove("blud")};
}});
