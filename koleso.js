/* Koleso výziev: čarovné koleso vyberie druh úlohy, postavička ju predvedie, za splnenie je hviezda.
   Úloha = pohyb | sekundy | kde | od veku | text.
   pohyb = kľúč z POHYBY (kreslená postavička) alebo =nálada; kde: P treba miesto na pohyb, H je to hlučné, D treba veci z domu. */
const VYZVY=[
{k:"pohyb",n:"Pohyb",c:["#ff9a6b","#e8542f"],i:'<circle cx="4" cy="-15" r="6"/><path d="M3-8l-4 12 9 6-2 10M-1 4l-7 5-8-1M2-5l-9 1-5 6M3-5l6 6 8-2"/>',u:`skok||P|2|Vyskoč päťkrát tak vysoko, ako vieš!
otoc||P|2|Zatoč sa trikrát dookola a nespadni!
drep||P|3|Urob päť drepov ako silák.
tlesk|||1|Zatlieskaj desaťkrát.
noha|10|P|4|Stoj na jednej nohe 10 sekúnd.
zaba||P|2|Preskáč miestnosť ako žaba.
kridla|10||2|Mávaj krídlami ako vtáčik.
svaly|||2|Ukáž svoje svaly a zatvár sa ako silák.
dupni||PH|2|Dupni desaťkrát ako dinosaurus.
hore|10||2|Natiahni ruky čo najvyššie a drž.
prsty||P|3|Dotkni sa prstami palcov na nohách, trikrát.
tucniak||P|2|Prejdi sa ako tučniak.
medved||P|2|Choď po štyroch ako medveď.
krab||P|4|Prejdi sa bokom ako krab.
cval||P|2|Cválaj ako koník.
spicky||P|3|Prejdi sa po špičkách tak ticho, že ťa nikto nepočuje.
tanec|15|P|1|Tancuj, kým sa neskončí čas!
mavaj|||1|Zamávaj oboma rukami naraz všetkým okolo.
brucho|10||5|Hladkaj si bruško a druhou rukou si klop po hlave.
box|10||3|Boxuj do vzduchu, ale nikoho sa nedotkni.
beh|15|P|3|Bež na mieste, kým sa neskončí čas.
natiahni||P|3|Natiahni sa ako mačka po spánku.
usi|||4|Chyť si pravé ucho ľavou rukou. A teraz naopak!
nos|||2|Zavri oči a traf prstom na svoj nos.
plavaj|10||3|Plávaj vo vzduchu ako rybka.`},
{k:"grimasa",n:"Grimasa",c:["#ffe066","#f0a800"],i:'<circle r="19"/><path d="M-13-8l8 4-8 4M13-8L5-4l8 4M-9 8h18M-3 8v5q4 7 8 0V8"/>',u:`tvar|||1|Urob najsmiešnejšiu grimasu, akú vieš.
oci|||2|Žmurkni najprv jedným okom, potom druhým.
jazyk|||3|Skús si jazykom dočiahnuť na nos.
=hnev|||2|Zatvár sa ako nahnevaný medveď.
=cud|||2|Zatvár sa, akoby ti práve priletel ufón.
pusa|||1|Pošli vzdušnú pusu niekomu v miestnosti alebo vedľa teba.
=sad|||2|Zatvár sa smutne ako psík, čo chce maškrtu.
slon|||2|Urob si z ruky chobot ako slon.
=nafuk|10||2|Nafúkni líca a vydrž, kým neskončí čas.
smiech|10||4|Pozeraj sa niekomu do očí a nezasmej sa!
=eat|||2|Zatvár sa ako pri najkyslejšom citróne na svete.
=sleepy|||2|Zatvár sa ako ospalá sova.
robot|||3|Rozprávaj a tvár sa ako robot.
=dance|||2|Usmej sa tak, aby ti bolo vidno všetky zuby.
tvar|||4|Sprav tri rôzne grimasy rýchlo za sebou.
tvar|||3|Sprav grimasu a ostatní ju musia zopakovať.
=hnev|||4|Zahraj tvárou: najprv hnev, potom smiech, potom prekvapenie.
usi|||2|Urob zo seba rukami opicu s veľkými ušami.
=smiech|||4|Skús rozosmiať niekoho bez jediného slova.
ticho|||3|Zatvár sa ako tajný agent.
=cud|||4|Zdvihni obočie hore a dole päťkrát.
pusa|||2|Urob ústa ako rybka a pohýb nimi.`},
{k:"zvuk",n:"Zvuk",c:["#8fe3c0","#1fa37a"],i:'<path d="M-16-6h7l10-9v30L-9 6h-7zM8-8q8 8 0 16M14-14q13 14 0 28"/>',u:`rev||H|1|Zarev ako lev!
slon||H|2|Zatrúb ako slon.
vlacik|||2|Sprav zvuk vlaku: šiši, šiši, húú!
sofer|||2|Bzuč ako auto, ktoré ide do kopca.
kridla|||1|Bzuč ako včielka.
plaz|||1|Syč ako had.
ticho|||3|Pošepkaj niekomu najtichšie slovo na svete.
spev|||2|Zaspievaj kúsok svojej obľúbenej pesničky. Môže byť aj potichučky.
smiech||H|2|Zasmej sa ako zlý čarodejník: Muhahaha!
robot|||3|Povedz svoje meno hlasom robota.
=sad|||2|Zamňaukaj ako hladné mačiatko.
=jump|||2|Zapíp ako kuriatko, čo sa práve vyliahlo.
tlesk|||4|Zatlieskaj rytmus a ostatní ho zopakujú.
jazyk|||3|Klopkaj jazykom ako koník.
fuka|||2|Fúkaj ako vietor, najprv slabo a potom silno.
gitara|||3|Zahraj ústami ako gitara.
=sleepy|||2|Zachráp ako obrovský medveď.
spev|||5|Povedz vetu tak, že ju celú zaspievaš.
rev||H|2|Zahraj sirénu hasičského auta.
umyva|||2|Sprav zvuk dažďa prstami na kolenách.
pusa|||2|Sprav päť mľaskavých pús do vzduchu.
=cud|||4|Vymysli zvuk zvieraťa, ktoré neexistuje.`},
{k:"hladacka",n:"Hľadačka",c:["#8fd0ff","#2f7fd6"],i:'<circle cx="-3" cy="-3" r="13"/><path d="M7 7l12 12M-10-5q2-6 8-6"/>',u:`oci|20||2|Nájdi očami tri červené veci.
oci|20||2|Nájdi niečo modré a ukáž na to.
oci|20||3|Nájdi niečo okrúhle.
oci|20||3|Nájdi niečo, čo má štyri rohy.
oci|30||5|Nájdi niečo, čo sa začína na písmeno M.
oci|30||5|Nájdi nejaké písmeno zo svojho mena.
oci|20||4|Nájdi číslo a povedz, aké je.
oci|20||2|Nájdi niečo mäkké a pohladkaj to.
oci|20||3|Nájdi niečo, čo svieti alebo sa leskne.
oci|20||4|Nájdi najmenšiu vec, akú vidíš.
oci|20||3|Nájdi niečo väčšie, ako si ty.
|30|D|2|Prines jednu ponožku. Akúkoľvek!
|30|D|3|Prines niečo, čo vydáva zvuk.
|30|D|3|Prines niečo, čo sa zmestí do dlane.
|30|D|2|Prines svoju najobľúbenejšiu hračku.
|40|D|4|Prines tri veci, ktoré majú rovnakú farbu.
|40|D|5|Prines niečo, čo je staršie ako ty.
|30|D|3|Nájdi doma niečo, čo pekne vonia.
nos|||2|Ukáž na svoj nos, lakeť a koleno. Čo najrýchlejšie!
oci|20||4|Nájdi niečo z dreva.
oci|20||3|Nájdi na sebe päť gombíkov, obrázkov alebo pásikov.
ticho|15||3|Zavri oči a nájdi ušami tri rôzne zvuky.`},
{k:"otazka",n:"Smiešna otázka",c:["#ffb3d6","#d64a93"],i:'<path d="M-18-16h36v24H0L-9 17V8h-9z"/><path d="M-5-9q1-5 6-4 6 2 3 7-4 2-4 5M0 4v.5"/>',u:`|||3|Čo by robil slon, keby prišiel k vám domov na obed?
|||3|Aké meno by mala tvoja ponožka, keby bola živá?
|||4|Máš na jeden deň neviditeľný plášť. Čo s ním spravíš?
|||3|Ktoré zviera by ti najviac pomohlo s upratovaním?
|||4|Z čoho by bol dom, keby ho staval cukrár?
|||3|Čo si asi hovoria dve zubné kefky v noci?
|||4|Akú superschopnosť by mala tvoja mama alebo tvoj ocko?
|||3|Čo by jedol drak na raňajky?
|||4|Celý svet ťa dnes počúva na slovo. Čo zakážeš?
|||4|Akú chuť by mala modrá farba?
|||3|Tvoja posteľ vie lietať. Kam poletíte?
|||4|Čo by povedala chladnička, keby vedela rozprávať?
|||5|Vymysli zviera, ktoré vznikne z ryby a žirafy. Ako sa volá?
|||3|Aký zvuk robí dúha?
|||4|Čo má mesiac vo vreckách?
|||4|Ktoré jedlo by malo byť veľké ako dom?
|||3|Prečo majú tučniaky frak?
|||5|Vonku pršia palacinky! Čo spravíš?
|||4|Kto by vyhral preteky: slimák na kolieskach, alebo korytnačka na skejtborde?
|||5|Povedz vtip. Ak žiadny nevieš, vymysli ho!
|||3|Čo robia hračky, keď sa nikto nepozerá?
|||5|Vymysli jeden zákon pre dospelých.`},
{k:"mila",n:"Milá vec",c:["#ff9f9f","#d9304f"],i:'<path d="M0 17C-30-2-16-20-6-15q4 2 6 7 2-5 6-7C16-20 30-2 0 17z"/>',u:`objatie||P|1|Daj niekomu veľké objatie.
pusa|||1|Pošli niekomu pusu.
|||3|Povedz niekomu, čo sa ti na ňom páči.
|||2|Povedz niekomu, že ho ľúbiš.
mavaj|||2|Usmej sa na niekoho a zamávaj mu.
tlesk|||3|Zatlieskaj niekomu za to, čo dnes urobil dobre.
|||4|Poďakuj niekomu za niečo, čo pre teba robí každý deň.
||D|3|Uprac jednu vec, ktorá nie je na svojom mieste.
||D|3|Prines niekomu pohár vody.
||D|4|Nakresli niekomu malé srdiečko na papier.
|||4|Spýtaj sa niekoho, čo ho dnes potešilo.
|||3|Pohlaď niekoho po ruke alebo po chrbte.
hore|||2|Daj niekomu päť!
|||5|Povedz tri veci, za ktoré ďakuješ.
|||4|Vymysli niekomu milú prezývku.
||D|2|Ulož svojho plyšáka do postieľky a prikry ho.
|||4|Povedz jednu vec, ktorá sa ti dnes podarila.
|||5|Spomeň si na niekoho, kto tu nie je. Čo pekné mu odkážeš?
objatie|||2|Objím aj seba. Poriadne!
|||3|Pomôž niekomu s jednou malou vecou.
|||4|Povedz niekomu, čo sa ti s ním najradšej robí.
spev|||4|Zaspievaj niekomu pesničku len preňho.`},
{k:"zmraz",n:"Zmrazenie",c:["#d3f1ff","#6fb6e8"],i:'<path d="M0-20v40M-17-10l34 20M17-10l-34 20M-5-17l5 5 5-5M-5 17l5-5 5 5M-18-3l7-2-2-7M18 3l-7 2 2 7M18-3l-7-2 2-7M-18 3l7 2-2 7"/>',u:`=freeze|10||2|Zamrzni a ani sa nepohni!
=freeze|15||4|Zamrzni a nesmieš sa ani usmiať.
noha|10|P|4|Zamrzni na jednej nohe ako plameniak.
hore|10||2|Zamrzni s rukami hore ako strom.
vojak|10||3|Zamrzni ako vojak na stráži.
svaly|10||2|Zamrzni ako socha siláka.
kridla|10||3|Zamrzni ako orol, keď letí.
tvar|10||3|Zamrzni so smiešnou grimasou.
zaba|10|P|3|Zamrzni ako žaba pred skokom.
foto|10||2|Zamrzni a usmievaj sa ako na fotke.
ticho|15||3|Zamrzni a buď ticho ako myška.
robot|10||3|Zamrzni ako robot, ktorému došli baterky.
hod|10|P|3|Zamrzni ako basketbalista pri hode.
kop|10|P|4|Zamrzni ako futbalista pri kope.
box|10||3|Zamrzni ako boxer.
spanok|15||2|Zamrzni a tvár sa, že spíš.
slon|10||2|Zamrzni ako slon s chobotom hore.
krab|10|P|4|Zamrzni ako krab.
objatie|10||2|Zamrzni v objatí. Sám, sama alebo s niekým.
=cud|10||3|Zamrzni ako niekto, kto uvidel obrovský darček.
=freeze|20||5|Dokážeš to 20 sekúnd? Zamrzni!
gitara|10||3|Zamrzni ako hviezda na koncerte.`},
{k:"prekvap",n:"Prekvapenie",c:["#c9a7ff","#7340d8"],i:'<path d="M-15-3h30v20h-30zM-18-11h36v8h-36zM0-11v28M0-11q-14-1-11-8 6-4 11 8 5-12 11-8 3 7-11 8"/>',u:`smiech|10||2|Všetci sa smejte, kým sa neskončí čas!
=toci|||2|Úlohu ti vymyslí najmladší člen rodiny.
=toci|||4|Vymysli úlohu pre rodiča. Musí ju splniť!
tanec|15|P|2|Všetci tancujte, aj dospelí!
svaly|||3|Rodič musí ukázať svoje svaly. Ty mu zatlieskaj.
tvar|||3|Rodič urobí grimasu a ty ju zopakuješ.
robot|20||3|Všetci sa hýbte ako roboty, kým sa neskončí čas.
ticho|20||3|Celých 20 sekúnd hovorte iba šepkom.
=dance|||2|Čarovný prach! Hviezdu máš len tak. Usmej sa!
spev|||3|Všetci spolu zaspievajte jednu pesničku.
rev||H|2|Všetci naraz zarevte ako levy!
=cud|||4|Zahrajte rozprávku za 30 sekúnd. Ty si hlavný hrdina.
mavaj|20||4|Celých 20 sekúnd rob všetko, čo robí niekto druhý. Buď zrkadlo!
hore|||3|Daj päť každému, kto je pri tebe.
usi|||5|Povedz celú vetu a vynechaj v nej písmeno A.
usi|||2|Všetci sa zmeňte na opice.
=kuk|||2|Zakry si tvár a povedz: Kuk! Niekoho tým rozosmej.
|||4|Povedz rodičovi, čo má robiť najbližších 20 sekúnd.
jazyk|||4|Povedz trikrát rýchlo: Šašo Sašo suší šošovicu.
objatie||P|1|Veľké rodinné objatie! Všetci naraz.
=jump|||4|Hádanka: mysli si zviera a ostatní sa pýtajú, kým ho neuhádnu.
kridla|10||3|Všetci odleťte na Mesiac. Tri, dva, jeden, štart!`}
].map(v=>({...v,u:v.u.split("\n").map(r=>{const[m,s,f,a,t]=r.split("|");return {t,m,s:+s,f,a:+a}})}));
/* kde sa čo hodí: v aute sa neskáče, u lekára sa nerevie */
const KOLKDE={P:["doma","energia","vonku","navsteva"],H:["doma","energia","vonku","auto"],D:["doma","energia"]};
const hodiSa=(u,vek,kde)=>u.a<=vek&&[...u.f].every(f=>KOLKDE[f].includes(kde));

const ZVK={
  cink:i=>zahrajZvuk((z,t)=>{const f=[1568,1760,2093,2349][i%4];z.ton(t,f,.22,.13,"sine",.002);z.ton(t,f*2.7,.08,.04,"sine",.001)}),
  svist:()=>zahrajZvuk((z,t)=>{z.sum(t,1.1,.22,[400,3200],"bandpass",.3,1.2);[0,4,7,11,14,19].forEach((n,i)=>z.ton(t+i*.06,784*2**(n/12),.4,.07,"sine",.004))}),
  bubny:s=>zahrajZvuk((z,t)=>{const n=Math.floor(s/.055);for(let i=0;i<n;i++){z.sum(t+i*.055,.05,.05+.16*i/n,240,"lowpass",.003);z.ton(t+i*.055,118+rnd(8),.05,.05+.14*i/n,"triangle",.003)}}),
  caro:()=>zahrajZvuk((z,t)=>{z.ton(t,[90,45],.5,.6,"sine",.003);[0,4,7,12,16,19,24,28].forEach((n,i)=>{z.ton(t+.04+i*.055,523*2**(n/12),1.1,.12,"sine",.003);z.ton(t+.05+i*.055,1050*2**(n/12),.6,.035,"triangle",.003)});z.sum(t+.1,1.3,.09,[3000,9000],"bandpass",.2,1)}),
  gong:()=>zahrajZvuk((z,t)=>[1,2.76,5.4].forEach((q,i)=>z.ton(t,440*q,1.4-i*.4,[.35,.14,.06][i],"sine",.003)))
};
let kolRad=[];
function openWheel(){
  overBack=null;ac();if(tab!=="hryv"&&tab!=="kidsv")show("hryv");
  const dieta=()=>{const s=selKids();return s.length>1?s:store.kids.length>1&&!s.length?store.kids:s.length?s:store.kids};
  const menoD=(k,i)=>k.name||`Dieťa ${i+1}`;
  const D=dieta(),N=VYZVY.length,A=360/N,C=casovac();let rot=0,toci=false,raf=0,na=null,am=0,vak=[],stare=-1;
  const cista=(r,d)=>{const q=(d-90)*Math.PI/180;return [(200+r*Math.cos(q)).toFixed(1),(200+r*Math.sin(q)).toFixed(1)]};
  const dielik=(v,i)=>{const a=cista(176,i*A-A/2),b=cista(176,i*A+A/2);return `<g class="dlk" data-i="${i}"><path d="M200 200L${a}A176 176 0 0 1 ${b}z" fill="url(#kg${i})" stroke="#fff3c4" stroke-width="4" stroke-linejoin="round"/><g transform="rotate(${i*A} 200 200)"><g transform="translate(200 78) scale(1.25)" fill="#fff" stroke="#2b2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${["hladacka","pohyb","zmraz"].includes(v.k)?'fill-opacity=".4"':""}>${v.i}</g></g></g>`};
  openOver("kolv",`<div class="knebo" aria-hidden="true">${Array.from({length:26},(_,i)=>`<i style="left:${rnd(100)}%;top:${rnd(100)}%;--s:${2+rnd(4)}px;animation-delay:-${rnd(40)/10}s"></i>`).join("")}<b></b></div>
  <h2 class="big" id="kq">Koleso výziev</h2><p class="kradn" id="kr" hidden></p>
  <div id="ks"><div class="kolw" id="kw"><div class="kchv" aria-hidden="true"></div><div id="kk" role="img" aria-label="Koleso s druhmi výziev"><svg viewBox="0 0 400 400" aria-hidden="true"><defs>${VYZVY.map((v,i)=>`<radialGradient id="kg${i}" gradientUnits="userSpaceOnUse" cx="200" cy="200" r="180"><stop offset=".15" stop-color="#fff"/><stop offset=".5" stop-color="${v.c[0]}"/><stop offset="1" stop-color="${v.c[1]}"/></radialGradient>`).join("")}</defs>${VYZVY.map(dielik).join("")}</svg></div>
    <svg class="kram" viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="kzl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".35" stop-color="#ffc21a"/><stop offset=".6" stop-color="#b87400"/><stop offset="1" stop-color="#ffe27a"/></linearGradient></defs><circle cx="200" cy="200" r="186" fill="none" stroke="#7a4a00" stroke-width="26"/><circle cx="200" cy="200" r="186" fill="none" stroke="url(#kzl)" stroke-width="21"/>${Array.from({length:24},(_,i)=>{const p=cista(186,i*15+7.5);return `<circle class="zia" cx="${p[0]}" cy="${p[1]}" r="5.500" style="animation-delay:${i%3*.3}s"/>`}).join("")}<path d="M200 48l-19-36q19-14 38 0z" fill="#ff5d73" stroke="#7a1030" stroke-width="4" stroke-linejoin="round"/><path d="M200 2l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#fff" stroke="#d98f00" stroke-width="3" stroke-linejoin="round"/></svg>
    <div class="kgula" id="kg" aria-hidden="true"><span id="ke"></span></div></div>
  <div class="kdole"><div class="gn" id="kn" aria-hidden="true"></div><div><button type="button" class="cta" id="wGo">Zatočiť!</button><label class="kkde">Kde ste? <select id="kp">${PLACES.map(p=>`<option value="${p.k}" ${p.k===st.place?"selected":""}>${p.n}</option>`).join("")}</select></label><button type="button" class="act" id="wShake">Točiť zatrasením</button></div></div></div>
  <div id="kz" hidden></div><div class="kcesta" id="kc"></div>`,()=>{C.stop();cancelAnimationFrame(raf);removeEventListener("devicemotion",tras)},"Koleso výziev");
  const cesta=()=>{const n=(store.kol||0)%5;$("kc").innerHTML=`<span aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i<n?"on":""}">${i<n?"⭐":""}</i>`).join("")}<b>🥚</b></span><small>${n===4?"Ešte 1 výzva":`Ešte ${5-n} ${5-n===5?"výziev":"výzvy"}`} a máš čarovné vajíčko</small>`};
  const kuzelnik=()=>{const w=[...naSebe(store.wear).filter(o=>o.p!=="hlava"&&o.p!=="ruka").map(o=>o.k),"klobuk","palicka"].join(" ");mountNudi($("kn"),w)};
  const natoc=()=>$("kk").style.transform=`rotate(${rot}deg)`;
  /* kto je na rade: každé dieťa raz, potom znova dokola */
  const narade=()=>{
    if(D.length<2){na=D[0]||null;return}
    kolRad=kolRad.filter(id=>D.some(k=>k.id===id));if(!kolRad.length){kolRad=shuffle(D.map(k=>k.id));if(na&&kolRad[kolRad.length-1]===na.id)kolRad.reverse()}
    na=D.find(k=>k.id===kolRad[kolRad.length-1]);const M=D.map(menoD),kon=menoD(na,D.indexOf(na)),r=$("kr");r.hidden=false;$("wGo").disabled=true;
    const hotovo=()=>{r.innerHTML=`Na rade je <b>${esc(kon)}</b>`;r.classList.add("vyb");$("wGo").disabled=toci;sfx.magic()};r.classList.remove("vyb");
    if(calmMotion())return hotovo();let i=0;const s=C.kazdych(()=>{r.innerHTML=`Na rade je <b>${esc(M[i%M.length])}</b>`;sfx.tick();if(++i>11){s();hotovo()}},95);
  };
  const vek=()=>Math.max(2,na?na.age:store.kids.length?Math.min(...store.kids.map(k=>k.age)):5);
  const pool=v=>v.u.filter(u=>hodiSa(u,vek(),st.place));
  const uloha=v=>mechP("vyz:"+v.k,pool(v),u=>u.t)();
  const sviet=i=>$("kk").querySelectorAll(".dlk").forEach((g,j)=>{g.classList.toggle("vyhr",j===i);g.classList.toggle("tma",i>=0&&j!==i)});
  const tocit=(sila=1)=>{
    if(toci||!$("kz").hidden||$("wGo").disabled)return;ac();toci=true;$("wGo").disabled=true;sviet(-1);$("ke").innerHTML="";$("kg").classList.remove("svieti");
    vak=vak.filter(i=>pool(VYZVY[i]).length);if(!vak.length){vak=shuffle(VYZVY.map((_,i)=>i).filter(i=>pool(VYZVY[i]).length));if(vak[vak.length-1]===stare)vak.reverse()}
    const i=stare=vak.pop(),od=rot,ciel=((360-i*A-rot)%360+360)%360,smer=sila<0?-1:1;
    const dl=smer*360*(4+rnd(2))+(smer<0?ciel-360:ciel)+(Math.random()-.5)*A*.66,ms=calmMotion()?500:5600;
    $("kq").textContent="Čary-máry…";mood($("kn"),"dance");$("kw").classList.add("toci");ZVK.svist();C.po(()=>ZVK.bubny(1.7),Math.max(0,ms-2300));
    const t0=performance.now();let pos=Math.floor((od+A/2)/A),cas=0;
    const krok=t=>{const u=Math.min(1,Math.max(0,(t-t0)/ms)),e=1-(1-u)**3.6;rot=od+dl*e;natoc();const p=Math.floor((rot+A/2)/A);if(p!==pos){pos=p;if(t-cas>55){cas=t;ZVK.cink(Math.abs(p))}}
      if(u>.55)$("kw").classList.remove("toci");if(u<1)raf=requestAnimationFrame(krok);else dotoc(i)};raf=requestAnimationFrame(krok);
  };
  const dotoc=i=>{const v=VYZVY[i];toci=false;sviet(i);$("kq").textContent=v.n+"!";$("kg").classList.add("svieti");$("ke").innerHTML=ikona(v);ZVK.caro();mood($("kn"),"jump",700);
    const r=$("kg").getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,26);C.po(()=>zvitok(v),calmMotion()?500:1500)};
  const ikona=v=>`<svg viewBox="-24 -24 48 48" aria-hidden="true"><g fill="#fff" stroke="#2b2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${["hladacka","pohyb","zmraz"].includes(v.k)?'fill-opacity=".4"':""}>${v.i}</g></svg>`;
  const zvitok=v=>{
    const u=uloha(v),z=$("kz");C.stop();$("ks").hidden=true;$("kc").hidden=true;z.hidden=false;$("over").scrollTop=0;overBack=()=>spat();
    z.innerHTML=`<div class="zvit" style="--k:${v.c[1]};--kk:${v.c[0]}"><i class="zv"></i><div class="zvt"><p class="zvd">${ikona(v)}${v.n}</p><div class="cvikw" id="kf" aria-hidden="true"></div><p class="zvu" id="ku">${esc(u.t)}</p>${u.s?`<div class="kcas" id="kt" hidden><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="b" cx="50" cy="50" r="42" pathLength="100"/></svg><b id="kb">${u.s}</b></div><button type="button" class="act" id="ktb">Spustiť čas: ${u.s} sekúnd</button>`:""}</div><i class="zv"></i></div><div class="kvol"><button type="button" class="cta" id="kh">Splnené!</button><button type="button" class="act" id="ki">Iná úloha</button></div>`;
    ZVK.svist();const f=$("kf");if(u.m&&POHYBY[u.m])cvik(f,u.m);else{f.classList.add("gn");mountNudi(f,store.wear);mood(f,u.m[0]==="="?u.m.slice(1):"happy")}
    if(u.s)$("ktb").onclick=()=>{$("ktb").hidden=true;$("kt").hidden=false;let n=u.s;const kr=$("kt").querySelector(".b");kr.style.strokeDashoffset=0;ac();sfx.bell();
      const st0=C.kazdych(()=>{n--;$("kb").textContent=n;kr.style.strokeDashoffset=100-n/u.s*100;if(n>0&&n<=3)sfx.tick();if(!n){st0();ZVK.gong();$("kt").classList.add("je");$("kb").textContent="✓";$("kh").classList.add("puls")}},1000)};
    $("ki").onclick=()=>{sfx.pop();zvitok(v)};
    $("kh").onclick=()=>{C.stop();$("kh").disabled=$("ki").disabled=true;hotova()};$("kh").focus({preventScroll:true})};
  const hotova=()=>{
    store.kol=(store.kol||0)+1;const o=addStars(1),vaj=store.kol%5===0;if(vaj)store.eggs=(store.eggs||0)+1;save();if(D.length>1)kolRad.pop();sfx.win();confetti();
    $("kz").innerHTML=`<div class="gn khot" id="kf"></div><p class="big">${["Výborne!","Paráda!","To bolo super!","Kúzelné!"][rnd(4)]}</p><p class="plus">+1 hviezda</p>${vaj?eggBtn(1):""}${unlock(o)}<button type="button" class="cta" id="kd">Točíme ďalej!</button><button type="button" class="act" id="kx">Stačilo na dnes</button>`;
    mountNudi($("kf"),store.wear);mood($("kf"),"dance");bindUnlock(o,$("kf"));cesta();$("kc").hidden=false;$("over").scrollTop=0;$("kd").onclick=()=>spat(true);$("kx").onclick=closeOver;overBack=null};
  const spat=dalsi=>{C.stop();overBack=null;$("kz").hidden=true;$("kz").innerHTML="";$("ks").hidden=$("kc").hidden=false;sviet(-1);$("ke").innerHTML="";$("kg").classList.remove("svieti");$("kq").textContent="Koleso výziev";$("wGo").disabled=false;kuzelnik();if(dalsi)narade()};
  /* točenie prstom: koleso ide za prstom a po švihnutí sa roztočí tým smerom */
  let ch=null;const kut=e=>{const r=$("kw").getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
  $("kw").onpointerdown=e=>{if(toci||$("wGo").disabled)return;ac();ch={u:kut(e),d:0,id:e.pointerId};try{$("kw").setPointerCapture(e.pointerId)}catch(_){}};
  $("kw").onpointermove=e=>{if(!ch||ch.id!==e.pointerId)return;const u=kut(e);let d=u-ch.u;d=((d+540)%360)-180;ch.u=u;ch.d+=d;rot+=d;natoc()};
  $("kw").onpointerup=e=>{if(!ch||ch.id!==e.pointerId)return;const d=ch.d;ch=null;if(Math.abs(d)<3||Math.abs(d)>16)tocit(d<0?-1:1)};$("kw").onpointercancel=()=>ch=null;
  function tras(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;const m=Math.hypot(a.x,a.y,a.z);if(am&&Math.abs(m-am)>13)tocit();am=m}
  $("wGo").onclick=()=>tocit();$("kp").onchange=e=>{st.place=e.target.value;persist();sfx.tap()};
  const DM=window.DeviceMotionEvent;$("wShake").hidden=!DM||!matchMedia("(pointer:coarse)").matches;
  $("wShake").onclick=async()=>{try{if(DM.requestPermission&&await DM.requestPermission()!=="granted")throw 0;addEventListener("devicemotion",tras);$("wShake").hidden=true;toast("Teraz mobilom poriadne zatraste!")}catch(e){toast("Zatrasenie tu nie je povolené. Ťuknite na koleso.")}};
  kuzelnik();natoc();cesta();narade();
}
