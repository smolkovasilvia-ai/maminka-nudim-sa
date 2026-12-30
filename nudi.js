/* Nudi: živá postavička, zvuky a konfety. */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const calmMotion=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* Oblečenie: súradnice sú v sústave hlavy, stred medzi očami je 0,0 a oči sú na x = ±118. */
const OUTFITS=[
{k:"okuliare",n:"Slnečné okuliare",s:2,d:'<path d="M-200-20H200" stroke="#2b2140" stroke-width="16"/><rect x="-198" y="-62" width="160" height="124" rx="46" fill="#2b2140"/><rect x="38" y="-62" width="160" height="124" rx="46" fill="#2b2140"/><path d="M-170-34l46-10M66-34l46-10" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".55"/>'},
{k:"ciapka",n:"Párty čiapka",s:5,d:'<path d="M-95-205L10-420 105-205q-100 42-200 0z" fill="#ff6f59"/><path d="M-62-272q72 34 136-2M-30-338q38 18 74-2" stroke="#ffd23f" stroke-width="18" fill="none"/><circle cx="10" cy="-420" r="28" fill="#fff"/>'},
{k:"motylik",n:"Motýlik",s:9,d:'<g transform="translate(6 192)"><path d="M0 0L-92-48q-18 48 0 96zM0 0L92-48q18 48 0 96z" fill="#7a4fd0"/><circle r="24" fill="#5a35a8"/></g>'},
{k:"sluchadla",n:"Slúchadlá",s:14,d:'<path d="M-268 0C-262-330 262-330 268 0" fill="none" stroke="#2b2140" stroke-width="26"/><rect x="-302" y="-52" width="62" height="124" rx="28" fill="#ff6f59"/><rect x="240" y="-52" width="62" height="124" rx="28" fill="#ff6f59"/>'},
{k:"koruna",n:"Kráľovská koruna",s:20,d:'<path d="M-130-200l-22-150 76 66L0-392l76 108 76-66-22 150q-130 44-260 0z" fill="#ffc21a" stroke="#d98f00" stroke-width="8" stroke-linejoin="round"/><circle cy="-238" r="19" fill="#ff6f59"/><circle cx="-78" cy="-240" r="13" fill="#39a7e8"/><circle cx="78" cy="-240" r="13" fill="#39a7e8"/>'},
{k:"kuchar",n:"Kuchárska čiapka",s:27,d:'<path d="M-112-205v-90a68 68 0 01-8-132 88 88 0 01160-34 78 78 0 0186 132l-14 124q-112 40-224 0z" fill="#fff" stroke="#cfd5e4" stroke-width="7"/><path d="M-112-250q112 38 226 0" fill="none" stroke="#cfd5e4" stroke-width="7"/>'},
{k:"pirat",n:"Pirátska páska",s:35,d:'<path d="M-270-92L262 62" stroke="#2b2140" stroke-width="16"/><path d="M-198-58q80-34 160 8 4 118-84 122-84-20-76-130z" fill="#2b2140"/>'},
{k:"fuzy",n:"Fúzy",s:45,d:'<path d="M0 62c-34-30-78-22-96 8-14 22-40 22-56 6 6 44 104 62 152 12 48 50 146 32 152-12-16 16-42 16-56-6-18-30-62-38-96-8z" fill="#5b3420"/>'},
{k:"maska",n:"Superhrdina",s:60,d:'<path fill-rule="evenodd" d="M-222-62q110-52 222-10 112-42 222 10-6 142-122 134Q38 66 0 26q-38 40-100 46-116 8-122-134zM-118-62a62 64 0 100 128 62 64 0 100-128zM118-62a62 64 0 100 128 62 64 0 100-128z" fill="#e0372c"/>'},
{k:"klobuk",n:"Čarodejník",s:80,d:'<path d="M-104-216Q-40-360 66-448q-8 110 44 232z" fill="#5a35a8"/><ellipse cy="-212" rx="196" ry="38" fill="#7a4fd0"/><path d="M-10-300l8 18 20 2-15 13 5 19-18-10-17 10 4-19-15-13 20-2z" fill="#ffd23f"/>'}
];

/* p = časť tela; z jednej časti má Nudi najviac jednu vec, rôzne časti sa vrstvia v poradí VRSTVY.
   a:1 = súradnice celého obrázka (900 × 849) namiesto hlavy. */
const VRSTVY=["chrbat","nohy","brucho","krk","usi","brada","oci","hlava","ruka"];
const CASTI={okuliare:"oci",pirat:"oci",maska:"oci",ciapka:"hlava",koruna:"hlava",kuchar:"hlava",klobuk:"hlava",motylik:"krk",sluchadla:"usi",fuzy:"brada"};
OUTFITS.push(
{k:"sal",n:"Teplý šál",s:0,p:"krk",a:1,d:'<path d="M268 596l-34 158q34 22 74 12l26-150z" fill="#e0372c"/><path d="M238 734q36 18 74 10" stroke="#ffd23f" stroke-width="15"/><path d="M160 520q170 104 400 84v66q-250 22-392-78z" fill="#ff6f59"/><path d="M226 562l-10 62M306 592l-8 66M388 608l-4 68M470 612v68" stroke="#ffd23f" stroke-width="15"/>'},
{k:"gumaky",n:"Gumáky",s:3,p:"nohy",a:1,d:'<path d="M292 728h122v82q0 18-18 18H282q-26 0-24-28 4-26 34-36zM482 728h122v36q34 10 36 38 0 26-26 26H500q-18 0-18-18z" fill="#ffc21a" stroke="#d98f00" stroke-width="6" stroke-linejoin="round"/><path d="M286 728h134M476 728h134" stroke="#e0372c" stroke-width="20" stroke-linecap="round"/><path d="M262 818h148M486 818h150" stroke="#d98f00" stroke-width="12" stroke-linecap="round"/>'},
{k:"plast",n:"Hrdinský plášť",s:11,p:"chrbat",a:1,d:'<path d="M250 250Q90 470 34 800q60 34 118-4 58 40 120 4 60 36 120 0 62 36 122 0 60 36 122 0 60 36 122-2 54 34 108-6Q826 470 680 250z" fill="#e0372c"/><path d="M150 480Q92 640 84 780M762 480q50 160 66 298" stroke="#a81f17" stroke-width="14" stroke-linecap="round"/>'},
{k:"sortky",n:"Kvetované šortky",s:17,p:"brucho",a:1,d:'<path d="M192 648q190 74 470 40l-30 92-154 6-22-34h-24l-16 34-148-6q-62-60-76-132z" fill="#39a7e8"/><path d="M190 646q200 78 480 40" stroke="#1d6fb0" stroke-width="20" stroke-linecap="round"/><g fill="#fff"><circle cx="270" cy="712" r="13"/><circle cx="350" cy="748" r="13"/><circle cx="424" cy="722" r="13"/><circle cx="520" cy="752" r="13"/></g><g fill="#ffd23f"><circle cx="312" cy="722" r="9"/><circle cx="388" cy="758" r="9"/><circle cx="478" cy="730" r="9"/></g>'},
{k:"tenisky",n:"Rýchle tenisky",s:24,p:"nohy",a:1,d:'<path d="M298 758h112v58H264q-14-34 34-58zM486 758h112q48 24 34 58H486z" fill="#7a4fd0"/><path d="M256 816h158M482 816h158" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M302 776l36 14M330 766l32 14M594 776l-36 14M566 766l-32 14" stroke="#fff" stroke-width="9" stroke-linecap="round"/>'},
{k:"kridla",n:"Motýlie krídla",s:31,p:"chrbat",a:1,d:'<path d="M300 420C170 160-20 130 0 300c8 90 60 150 130 190C40 520 20 640 70 720c70 80 200 0 260-160zM600 420C730 160 920 130 900 300c-8 90-60 150-130 190 90 30 110 150 60 230-70 80-200 0-260-160z" fill="#ff9ccf" stroke="#d9589f" stroke-width="12"/><g fill="#ffe27a"><circle cx="66" cy="286" r="32"/><circle cx="834" cy="250" r="32"/><circle cx="104" cy="662" r="27"/><circle cx="800" cy="676" r="27"/></g>'},
{k:"sukna",n:"Tylová sukňa",s:40,p:"brucho",a:1,d:'<path d="M196 640q200 76 470 44l60 112q-46 24-84-6-40 32-82 2-40 30-80 0-42 30-82-2-42 28-82-4-42 24-80-10-42 14-76-18z" fill="#ff9ccf"/><path d="M196 640q-6 66-22 100M280 670l-26 96M370 686l-16 104M460 690v102M548 690l14 100" stroke="#ffd0e8" stroke-width="10" stroke-linecap="round"/><path d="M190 638q206 80 480 44" stroke="#d9589f" stroke-width="20" stroke-linecap="round"/>'});
/* oblečenie za plné čarovné svety (w), za hviezdy sa získať nedá */
const SV=1e9;OUTFITS.push(
{k:"dinochvost",n:"Dinosaurie ostne",s:SV,w:"dino",p:"chrbat",a:1,d:'<path d="M720 560q130 40 170 200 6 40-30 30-110-90-220-60z" fill="#7cc243"/><path d="M250 240l-70-90 116 26zM170 330l-104-50 74 110zM140 470L30 470l100 84zM150 610l-96 60 126 24zM640 210l40-100 40 124z" fill="#ff8a5c" stroke="#d9603a" stroke-width="8" stroke-linejoin="round"/><path d="M800 640l54-44 4 74zM846 716l56-20-18 62z" fill="#ff8a5c"/>'},
{k:"slamak",n:"Slamený klobúk",s:SV,w:"farma",p:"hlava",d:'<ellipse cy="-212" rx="236" ry="44" fill="#eac25a"/><path d="M-116-214q-6-150 116-150t116 150q-116 36-232 0z" fill="#f6d77a"/><path d="M-118-240q118 40 236 0v30q-118 38-236 0z" fill="#e5533d"/><path d="M-200-206q200 50 400 0M-70-340l-14 80M0-360v96M70-340l14 80" stroke="#cfa23a" stroke-width="7"/>'},
{k:"prilba",n:"Stavbárska prilba",s:SV,w:"mesto",p:"hlava",d:'<path d="M-150-206q0-170 150-170t150 170q-150 44-300 0z" fill="#ffc21a"/><path d="M-26-372h52v176h-52z" fill="#ffe27a"/><path d="M-186-206q186 60 372 0v24q-186 60-372 0z" fill="#e09a00"/>'},
{k:"siska",n:"Šiškové koleso",s:SV,w:"cukor",p:"brucho",a:1,d:'<path d="M150 610q250 110 520 40 60 60 10 110-270 80-520-10-60-70-10-140z" fill="#e8b27a"/><path d="M146 604q254 112 530 42 40 40 14 74-30 24-60 4-40 28-80 6-40 26-86 6-40 24-82 0-44 18-80-8-40 14-74-12-40 6-70-20-32-44-12-92z" fill="#ff8fc4"/><g stroke-width="12" stroke-linecap="round"><path stroke="#fff" d="M220 668l22 14M400 702l24-8M330 676l10 20"/><path stroke="#ffd23f" d="M280 700l22 6M460 684l20 12M190 634l10 18"/><path stroke="#5cd6c8" d="M360 706l-18 6M250 650l20-6M480 716l20-8"/></g>'},
{k:"netopier",n:"Netopierie krídla",s:SV,w:"hrad",p:"chrbat",a:1,d:'<path d="M260 420Q120 210-30 220q40 60 20 130 50-6 66 50 50-20 74 40 40-30 90 30zM640 420Q780 210 930 220q-40 60-20 130-50-6-66 50-50-20-74 40-40-30-90 30z" fill="#3a2168" stroke="#7a4fd0" stroke-width="12" stroke-linejoin="round"/><path d="M230 410Q130 290-20 232M230 410Q150 350 60 396M670 410Q770 290 920 232M670 410Q750 350 840 396" stroke="#7a4fd0" stroke-width="8"/>'},
{k:"piratklobuk",n:"Pirátsky klobúk",s:SV,w:"pirat",p:"hlava",d:'<path d="M-220-200q20-90 90-110 50-90 130-90t130 90q70 20 90 110-220 60-440 0z" fill="#2b2140"/><path d="M-216-204q216 62 432 0" stroke="#ffc21a" stroke-width="14"/><circle cy="-300" r="34" fill="#fff"/><path d="M-16-276h32v20h-32z" fill="#fff"/><circle cx="-13" cy="-302" r="8" fill="#2b2140"/><circle cx="13" cy="-302" r="8" fill="#2b2140"/><path d="M-54-262l108 20M54-262l-108 20" stroke="#fff" stroke-width="11" stroke-linecap="round"/>'});
OUTFITS.sort((a,b)=>a.s-b.s);OUTFITS.forEach(o=>o.p=o.p||CASTI[o.k]);
/* store.wear sú kľúče oddelené medzerou; starší zápis s jednou vecou platí tiež */
const naSebe=w=>(w||"").split(" ").map(k=>OUTFITS.find(o=>o.k===k)).filter(Boolean);
const oblec=(w,k)=>{const o=OUTFITS.find(x=>x.k===k),L=naSebe(w);return (L.includes(o)?L.filter(x=>x!==o):[...L.filter(x=>x.p!==o.p),o]).map(x=>x.k).join(" ")};

/* Texty sú pre Nudiho aj Nudinku: ‹Nudi¦Nudinka›. Strážca stránky vyberie správny tvar skôr, než ho vidno,
   a pri prepnutí postavičky prepíše aj to, čo už na stránke je. */
const nn=t=>String(t).replace(/‹([^¦›]*)¦([^›]*)›/g,(_,a,b)=>store.kto==="ona"?b:a);
const NNT=new Map();
function nnUzol(n){const t=n.data;if(t.includes("¦")){const v=nn(t);NNT.set(n,[t,v]);n.data=v}else if(NNT.has(n)&&NNT.get(n)[1]!==t)NNT.delete(n)}
function nnPopis(e){for(const a of["aria-label","placeholder"]){const t=e.getAttribute(a);if(t&&t.includes("¦")){e.setAttribute("data-nn-"+a,t);e.setAttribute(a,nn(t))}}}
function nnStrom(e){
  if(e.nodeType===3)return nnUzol(e);if(e.nodeType!==1)return;nnPopis(e);if(!e.firstChild||!e.innerHTML.includes("¦"))return;
  const w=document.createTreeWalker(e,5);let n;while(n=w.nextNode())n.nodeType===3?nnUzol(n):nnPopis(n);
}
function prekto(){for(const[n,[t]]of[...NNT]){if(!n.isConnected){NNT.delete(n);continue}const v=nn(t);NNT.set(n,[t,v]);n.data=v}
  for(const a of["aria-label","placeholder"])document.querySelectorAll(`[data-nn-${a}]`).forEach(e=>e.setAttribute(a,nn(e.getAttribute("data-nn-"+a))))}
new MutationObserver(L=>{for(const m of L){if(m.type==="characterData")nnUzol(m.target);else if(m.type==="attributes")nnPopis(m.target);else m.addedNodes.forEach(nnStrom)}if(NNT.size>600)for(const n of NNT.keys())if(!n.isConnected)NNT.delete(n)}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["aria-label","placeholder"]});

/* Postavička = pôvodný obrázok + kreslené oči, viečka a oblečenie. */
let nudiN=0;
/* farba kožúška okolo úst a obočia, aby sa dala nakresliť iná tvár: ústa vľavo, vpravo, obočie vľavo, vpravo */
const KOZUCH={"":["#86ebd1","#7de7cc","#8af0d5","#6ae2ce"],zeleny:["#a6ec87","#9fe77e","#b0f292","#8ae168"],modry:["#79b6ec","#6fafe6","#84bff2","#599be0"],fialovy:["#af87eb","#a87ee7","#b692f0","#9f6ae0"],oranzovy:["#f3a371","#f09c69","#faac7f","#ea8f50"],ruzovy:["#f693ca","#f28bc4","#fb9ed2","#ec75b2"],duhovy:["#7cbcf3","#af72ed","#8af9cc","#8359e8"]};
function vyrazy(col,u){
  const K=KOZUCH[col],zap=(x,y,rx,ry,a,b,i)=>`<g mask="url(#${u}m${i})"><rect x="${x-rx}" y="${y-ry}" width="${rx*2}" height="${ry*2}" fill="url(#${u}g${i})"/></g><defs><linearGradient id="${u}g${i}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="${u}r${i}"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="${u}m${i}" maskUnits="userSpaceOnUse" x="${x-rx}" y="${y-ry}" width="${rx*2}" height="${ry*2}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${u}r${i})"/></mask></defs>`;
  const na=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(13)" fill="none" stroke="#17324a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">${t}</g>`,ob=(a,b)=>na(357,248,`<path d="${a}"/>`)+na(595,306,`<path d="${b}"/>`);
  return `<g class="vy v-zap">${zap(424,500,88,72,K[0],K[1],1)}${zap(357,247,50,34,K[2],K[2],2)}${zap(595,307,50,34,K[3],K[3],3)}</g>
  <g class="vy v-sad">${ob("M-32 14Q-4-14 30-18","M-30-18Q4-14 32 14")}${na(424,510,'<path d="M-42 20Q0-30 42 20" stroke="#6b1524"/>')}<path class="slza" d="M286 436q-20 28-1 42 22-10 1-42z" fill="#7fd6ff" stroke="#fff" stroke-width="4"/></g>
  <g class="vy v-hnev">${ob("M-32-14L30 14","M-30 14L32-14")}${na(424,504,'<path d="M-44 6q11-18 22 0t22 0 22 0 22 0" stroke="#6b1524"/>')}</g>
  <g class="vy v-cud">${ob("M-28-14Q0-40 28-14","M-28-14Q0-40 28-14")}${na(424,504,'<ellipse rx="25" ry="33" fill="#6b1524" stroke="none"/><ellipse cy="17" rx="15" ry="11" fill="#ff7f8f" stroke="none"/>')}</g>
  <g class="vy v-smiech">${na(331,372,'<path d="M-40 16Q0-40 40 16"/>')}${na(560,426,'<path d="M-40 16Q0-40 40 16"/>')}</g>
  <g class="vy v-spi" fill="#5a35a8" stroke="#fff" stroke-width="8" paint-order="stroke" font-family="'Baloo 2',sans-serif" font-weight="800"><text class="z1" x="690" y="250" font-size="90">z</text><text class="z2" x="750" y="160" font-size="120">z</text></g>`;
}
/* o = iná farba, vzor alebo postavička, než má dieťa práve zvolenú (ukážky v šatníku) */
function nudiSVG(wear,o={}){
  const c0="col"in o?o.col:store.color,col=c0&&LIDS[c0]?c0:"",vz="vz"in o?o.vz:store.vzor,ona=(o.kto||store.kto)==="ona",obr=`nudi${col?"-"+col:""}.webp`,L=LIDS[col],u="n"+(++nudiN),W=naSebe(wear).sort((a,b)=>VRSTVY.indexOf(a.p)-VRSTVY.indexOf(b.p));
  const kus=o=>o.a?`<g fill="none" ${o.p==="chrbat"||o.p==="ruka"||o.vz?"":`clip-path="url(#${u}k)"`}>${o.d}</g>`:`<g class="wear" fill="none" transform="translate(445 395) rotate(13.4)">${o.d}</g>`;
  const eye=(cx,cy,ix,iy,k)=>`<g clip-path="url(#${u+k})"><ellipse cx="${cx}" cy="${cy}" rx="66" ry="70" fill="#fdf8f1"/><g class="iris"><circle cx="${ix}" cy="${iy}" r="48" fill="#0b7f94"/><path d="M${ix-40} ${iy+22}a48 48 0 0080 0 60 60 0 01-80 0z" fill="#25d3d0"/><circle cx="${ix}" cy="${iy-3}" r="35" fill="#081425"/><circle cx="${ix-14}" cy="${iy-26}" r="15" fill="#fff"/><circle cx="${ix+22}" cy="${iy+4}" r="7" fill="#fff"/></g><rect class="lid" x="${cx-80}" y="${cy-230}" width="160" height="152" fill="${L[0]}" stroke="${L[1]}" stroke-width="7"/></g>`;
  return `<svg class="nudi" viewBox="0 -70 900 920" role="img" aria-label="${ona?"Nudinka":"Nudi"}"><defs><clipPath id="${u}a"><ellipse cx="331" cy="367" rx="63" ry="68" transform="rotate(8 331 367)"/></clipPath><clipPath id="${u}b"><ellipse cx="560" cy="422" rx="66" ry="68" transform="rotate(8 560 422)"/></clipPath><clipPath id="${u}k"><path d="M-200-200H1100V440H640L616 482 501 682Q500 694 512 702L634 766 1100 900V1100H-200z"/></clipPath>${W.some(o=>o.p==="ruka")?`<clipPath id="${u}r"><path d="M52 398L150 384 214 420 236 560H60z"/></clipPath>`:""}</defs><g class="body">${W.filter(o=>o.p==="chrbat").map(kus).join("")}${ona?onaVzadu(col):""}<image href="${obr}" width="900" height="849"/>${vz&&VZORKY.some(v=>v[0]===vz)?`<image href="vzor-${vz}.webp" width="900" height="849"/>`:""}${eye(331,367,338,376,"a")}${eye(560,422,552,428,"b")}${vyrazy(col,u)}${ona?onaVpredu():""}${W.filter(o=>o.p!=="chrbat").map(kus).join("")}${W.some(o=>o.p==="ruka")?`<g clip-path="url(#${u}r)"><image href="${obr}" width="900" height="849"/>${vz&&VZORKY.some(v=>v[0]===vz)?`<image href="vzor-${vz}.webp" width="900" height="849"/>`:""}</g>`:""}</g></svg>`;
}
function mountNudi(el,wear){el.innerHTML=nudiSVG(wear)}
/* nálady: happy, sleepy, dance, jump, freeze, eat, sad, hnev, cud, smiech, toci */
function mood(el,m,ms){
  if(!el)return;el.dataset.mood="";void el.offsetWidth;el.dataset.mood=m;clearTimeout(el._t);
  if(ms)el._t=setTimeout(()=>el.dataset.mood=el.dataset.base||"happy",ms);
}
addEventListener("pointermove",look,{passive:true});addEventListener("pointerdown",look,{passive:true});
let lookT=0;
function look(e){
  const n=performance.now();if(n-lookT<40)return;lookT=n;
  document.querySelectorAll(".nudi").forEach(s=>{
    const r=s.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
    const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.47),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/120)*15;
    s.style.setProperty("--ex",dx/d*k+"px");s.style.setProperty("--ey",dy/d*k+"px");
  });
}

/* ---------- Zvuky (všetko sa skladá v prehliadači, bez súborov) ---------- */
const snd={ac:null,on:true};
/* iPhone: "playback" hrá aj vtedy, keď je telefón prepnutý na tichý režim (vypínač zvuku je v appke) */
function ac(){try{if(!snd.ac){try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(_){}snd.ac=new (window.AudioContext||window.webkitAudioContext)()}if(snd.ac.state!=="running")snd.ac.resume().catch(()=>{});return snd.ac}catch(e){return null}}
/* mobil púšťa zvuk až po zdvihnutí prsta a po návrate z inej appky ho nechá stáť: každý ťuk ho zobudí, a keď aj tak stojí, založí sa nový */
function zobudZvuk(){
  const a=snd.ac;if(!a||!snd.on)return;const t=a.currentTime;if(a.state!=="running")a.resume().catch(()=>{});
  clearTimeout(snd.T);snd.T=setTimeout(()=>{if(snd.ac===a&&!document.hidden&&a.currentTime===t){snd.ac=null;a.close().catch(()=>{})}},700);
}
/* staršie iPhony nepoznajú audioSession: tichá nahrávka v slučke prepne telefón na „prehrávanie“, takže appku počuť aj pri vypnutom zvonení */
let tichoA=null;
function tichoIOS(){
  if(navigator.audioSession||!snd.on||!(/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1))return;
  if(!tichoA){const N=4000,b=new Uint8Array(44+N).fill(128),v=new DataView(b.buffer),w=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,"RIFF");v.setUint32(4,36+N,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,"data");v.setUint32(40,N,true);
    tichoA=new Audio(URL.createObjectURL(new Blob([b],{type:"audio/wav"})));tichoA.loop=true;tichoA.setAttribute("playsinline","");tichoA.setAttribute("x-webkit-airplay","deny")}
  if(tichoA.paused)tichoA.play().catch(()=>{});
}
["touchend","click"].forEach(e=>addEventListener(e,tichoIOS,{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{if(document.hidden&&tichoA)tichoA.pause()});
["touchend","click","keydown"].forEach(e=>addEventListener(e,zobudZvuk,{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{const a=snd.ac;if(!a)return;if(document.hidden){clearTimeout(snd.T);a.suspend().catch(()=>{})}else if(snd.on)a.resume().catch(()=>{})});
function tone(f,at=0,len=.2,type="sine",vol=.18,to){
  if(!snd.on)return;const a=ac();if(!a)return;
  const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(a.destination);o.start(t);o.stop(t+len+.03);
}
function noise(len=.12,vol=.2,freq=1500){
  if(!snd.on)return;const a=ac();if(!a)return;
  const b=a.createBuffer(1,a.sampleRate*len,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type="bandpass";f.frequency.value=freq;g.gain.value=vol;s.buffer=b;s.connect(f).connect(g).connect(a.destination);s.start();
}
const sfx={
  tap:()=>tone(520,0,.08,"triangle",.1),
  pop:()=>tone(420+rnd(300),0,.11,"sine",.22,1300),
  giggle:()=>[0,.09,.18,.29].forEach((t,i)=>tone([620,760,680,880][i],t,.09,"triangle",.14)),
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.32,"triangle",.17)),
  no:()=>tone(240,0,.28,"triangle",.16,150),
  stop:()=>{tone(700,0,.3,"triangle",.2,180);tone(180,.28,.3,"sine",.25,90)},
  tick:()=>tone(1100,0,.035,"square",.05),
  yum:()=>{noise(.08,.25,900);setTimeout(()=>noise(.08,.25,700),130)},
  bell:()=>[0,.35,.7].forEach(t=>tone(880,t,.3,"sine",.2))
};

/* ---------- Nudiho reč: veselé slabiky bez slov ---------- */
function babble(n=5){
  if(!snd.on)return;const a=ac();if(!a)return;
  let t=a.currentTime+.02;
  for(let i=0;i<n;i++){
    const len=.09+Math.random()*.07,f=300+Math.random()*190,up=i===n-1?1.45:.8+Math.random()*.5;
    const o=a.createOscillator(),q=a.createBiquadFilter(),g=a.createGain();
    o.type="sawtooth";o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*up,t+len);
    q.type="bandpass";q.Q.value=3;q.frequency.setValueAtTime(600+Math.random()*500,t);q.frequency.exponentialRampToValueAtTime(1100+Math.random()*1100,t+len*.6);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+len);
    o.connect(q).connect(g).connect(a.destination);o.start(t);o.stop(t+len+.02);t+=len+.03;
  }
}

/* ---------- Konfety ---------- */
function confetti(){
  if(calmMotion())return;
  const c=document.createElement("canvas");c.className="conf";document.body.append(c);
  const x=c.getContext("2d"),w=c.width=innerWidth,h=c.height=innerHeight,col=["#ffd23f","#ff6f59","#35c9b0","#7a4fd0","#39a7e8","#fff"];
  const ps=Array.from({length:120},()=>({x:w/2+(Math.random()-.5)*w*.4,y:h*.45,vx:(Math.random()-.5)*15,vy:-7-Math.random()*13,r:4+Math.random()*6,a:Math.random()*6,c:col[rnd(col.length)]}));
  const t0=performance.now();
  (function f(t){x.clearRect(0,0,w,h);for(const p of ps){p.vy+=.4;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.a+=.16;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r,-p.r/2,p.r*2,p.r*(.4+.6*Math.abs(Math.cos(p.a))));x.restore()}
  if(t-t0<2600)requestAnimationFrame(f);else c.remove()})(t0);
}
let toastT=0;
function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3200)}
