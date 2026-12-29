/* Pomôcky priamo v hre: stopky, minútka, body hráčov a vyhlásenie víťazov.
   t: "up" = stopky, číslo = minútka v sekundách; z: časy sa zapisujú hráčom;
   p: čo sa počíta; k: po koľko sa pridáva; low: vyhráva najmenej; solo: jedno spoločné počítadlo; h: návod */
const NARADIE={
olympiada:{t:"up",z:1,p:"Medaily",h:"Odmerajte disciplínu a ťuknite na meno toho, komu čas patrí. Kto disciplínu vyhrá, dostane medailu."},
draha:{t:"up",z:1,h:"Odmerajte, ako rýchlo kto prejde dráhu, a ťuknite na jeho meno."},
ninja:{t:"up",z:1,h:"Odmerajte, ako rýchlo kto prejde cez lasery, a ťuknite na jeho meno."},
ladvana:{t:"up",h:"Zapnite stopky, keď kocku pustíte do vody. Zastavte ich, keď sa roztopí."},
rad:{t:"up",h:"Odmerajte, ako dlho trvá jeden človek v rade."},
hubka:{t:"up",z:1,h:"Odmerajte, ako rýchlo kto naplní vedierko, a ťuknite na jeho meno."},
patveci:{t:10,p:"Body",h:"Na päť vecí je 10 sekúnd. Kto to stihne, dostane bod."},
mesto:{t:60,p:"Body",k:[1,2],h:"Na jedno písmeno je minúta. Originálna odpoveď má 2 body, rovnaká 1 bod."},
futbal:{t:5,p:"Góly",low:1,h:"Na slovo je 5 sekúnd. Kto ho nestihne, dostane gól. Vyhráva ten, kto má gólov najmenej."},
upratovanie:{t:180,h:"Jedno kolo trvá 3 minúty. Keď zazvoní, spočítajte veci v škatuli."},
trener:{t:600,h:"Celý tréning trvá 10 minút."},
farba:{p:"Autá",h:"Za každé auto svojej farby ťuknite na +1. Kto má prvý 10, vyhráva."},
basket:{p:"Body",k:[1,2,3],h:"Pridajte toľko bodov, z ktorej čiary bol kôš. Kto má prvý 21, vyhráva."},
abeceda:{p:"Slová",h:"Kto nájde slovo, dostane +1."},
bodky:{p:"Štvorčeky",h:"Za každý uzavretý štvorček +1."},
cena:{p:"Body",h:"Kto bol najbližšie, dostane bod."},
odhadvoda:{p:"Body",h:"Kto bol najbližšie, dostane bod."},
dvepravdy:{p:"Body",h:"Kto odhalí lož, dostane bod."},
ktosom:{p:"Body",h:"Kto uhádne, kým je, dostane bod."},
kapitan:{p:"Body",h:"Koho kapitán nenachytá, dostane bod."},
vajicka:{p:"Vajíčka",h:"Za každé nájdené vajíčko +1."},
golf:{p:"Hody",low:1,h:"Za každý hod +1. Vyhráva ten, kto má hodov najmenej."},
balon:{p:"Dotyky",solo:1,h:"Koľkokrát sa balóna dotknete, kým spadne?"},
sto:{p:"Súčet",solo:1,k:[1,5,10],h:"Pripočítajte, koľko opakovaní ste spravili. Cieľ je 100."}
};
const cas=ms=>{const d=Math.floor(ms/100);return `${Math.floor(d/600)}:${String(Math.floor(d/10)%60).padStart(2,"0")},${d%10}`};
const naradieHTML=x=>{
  const c=NARADIE[x.id]||{t:180},nm=[c.t==="up"?"Stopky":c.t?"Minútka":"",c.p||""].filter(Boolean).join(" a ").replace(/ a (.)/,(_,l)=>" a "+l.toLowerCase());
  return `<details class="opts" ${NARADIE[x.id]?"open":""}><summary>${nm}</summary><div class="tool" id="tool">${c.h?`<p class="hint">${c.h}</p>`:""}
  ${c.t?`<div class="tdisp" id="tD"></div>${c.t==="up"?"":`<div class="chips" id="tM">${[...new Set([c.t,60,180,300,600])].sort((a,b)=>a-b).map(m=>`<button type="button" class="chip" data-m="${m}">${m<60?m+" s":m/60+" min"}</button>`).join("")}</div>`}<div class="tbtn"><button type="button" class="cta" id="tG">Štart</button><button type="button" class="act" id="tR">Vynulovať</button></div>`:""}
  <div id="tW" aria-live="polite"></div><div id="tB"></div></div></details>`;
};
/* oživí pomôcky, vráti funkciu na upratanie */
function naradie(x){
  const c=NARADIE[x.id]||{t:180},up=c.t==="up",board=(c.p&&!c.solo)||c.z,box=$("tool");
  let run=0,from=0,acc=0,set=up?0:c.t*1000,wait=0,edit=false,rang=false;
  const kids=st.kidSel.length?names():store.kids.map(k=>k.name);
  if(!Array.isArray(store.adults))store.adults=["Rodič"];
  const P=c.solo?[{n:"Spolu",v:0,z:[]}]:[...(kids.length?kids:["Dieťa"]).map(n=>({n,v:0,z:[]})),...store.adults.map(n=>({n,v:0,z:[],ad:1}))];
  const now=()=>acc+(run?Date.now()-from:0);
  const show=()=>{
    if(!c.t)return;
    if(up)$("tD").textContent=cas(now());
    else{const l=Math.max(0,set-now());$("tD").textContent=l?fmt(Math.ceil(l/1000)):"Čas!";$("tM").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.m*1000===set))}
    $("tG").textContent=run?(up?"Stop":"Pauza"):up?"Štart":now()>=set?"Znova":now()?"Pokračovať":"Štart";$("tR").disabled=!run&&!now();
  };
  const halt=()=>{if(!run)return;acc=now();clearInterval(run);run=0};
  const ask=()=>{$("tW").innerHTML=wait?`<div class="who"><b>Komu patrí čas ${cas(wait)}?</b><div class="chips">${P.map((p,i)=>`<button type="button" class="chip" data-to="${i}">${esc(p.n)}</button>`).join("")}<button type="button" class="chip" data-to="x">Nezapísať</button></div></div>`:""};
  const start=()=>{ac();if(up){acc=0;wait=0;ask()}else if(now()>=set)acc=0;from=Date.now();run=setInterval(()=>{if(!up&&now()>=set){halt();acc=set;sfx.bell();mood($("pn"),"jump",600)}show()},up?70:200)};
  const sum=()=>P.some(p=>p.v>0);
  const list=()=>{
    if(!board&&!c.solo){$("tB").innerHTML="";return}
    $("tB").innerHTML=`${P.map((p,i)=>`<div class="pl"><div class="pn"><b>${esc(p.n)}</b>${p.z.length?`<small>${p.z.map(cas).join(" · ")}</small>`:""}</div>${edit?`<button type="button" class="act" data-del="${i}" ${P.length<2?"disabled":""}>Odobrať</button>`:c.p?`<button type="button" class="act" data-p="${i}" data-v="-1" aria-label="${esc(p.n)}: ubrať" ${p.v?"":"disabled"}>−</button><output>${p.v}</output>${(c.k||[1]).map(k=>`<button type="button" class="act on" data-p="${i}" data-v="${k}" aria-label="${esc(p.n)}: pridať ${k}">+${k}</button>`).join("")}`:""}</div>`).join("")}
    ${c.solo?"":edit?`<form id="tF"><input id="tN" maxlength="16" placeholder="Meno, napríklad babka" aria-label="Meno hráča"><button class="act on">Pridať</button></form><button type="button" class="act" data-edit>Hotovo</button>`:`<div class="tbtn"><button type="button" class="act" data-edit>Zmeniť hráčov</button>${c.p&&P.length>1&&sum()?`<button type="button" class="act on" data-win>Vyhlásiť víťazov</button>`:""}</div>`}<div id="tP"></div>`;
    if($("tF"))$("tF").onsubmit=e=>{e.preventDefault();const n=$("tN").value.trim();if(!n||P.length>=8)return;P.push({n,v:0,z:[],ad:1});keep();list();ask();$("tN").focus()};
  };
  const keep=()=>{store.adults=P.filter(p=>p.ad).map(p=>p.n);save()};
  const podium=()=>{
    const s=[...P].sort((a,b)=>c.low?a.v-b.v:b.v-a.v);
    $("tP").innerHTML=`<ol class="pod">${s.map(p=>{const r=s.findIndex(q=>q.v===p.v);return `<li class="r${Math.min(r,3)}"><span>${(c.low||p.v)&&["🥇","🥈","🥉"][r]||"👏"}</span><b>${esc(p.n)}</b><em>${c.p}: ${p.v}</em></li>`}).join("")}</ol>`;
    sfx.gold();confetti();mood($("pn"),"dance",2000);$("tP").scrollIntoView({behavior:calmMotion()?"auto":"smooth",block:"center"});
  };
  box.onclick=e=>{
    const b=e.target.closest("button");if(!b||b.form)return;const d=b.dataset;
    if(b.id==="tG"){if(run){halt();sfx.tap();if(up&&c.z){wait=acc;ask()}}else start();show()}
    else if(b.id==="tR"){halt();acc=0;wait=0;ask();show()}
    else if(d.m){halt();acc=0;set=d.m*1000;show()}
    else if(d.to){if(d.to!=="x"){P[d.to].z.push(wait);sfx.pop()}wait=0;acc=0;ask();list();show()}
    else if(d.v){const p=P[d.p];p.v=Math.max(0,p.v+ +d.v);sfx.tap();list()}
    else if(d.del){P.splice(+d.del,1);keep();list();ask()}
    else if("edit" in d){edit=!edit;list()}
    else if("win" in d)podium();
  };
  show();list();
  return ()=>{clearInterval(run);run=0};
}
