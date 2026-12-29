/* Overené klasiky: hotové hry, ktoré sa hrajú s mobilom v ruke.
   Appka dáva nápady (obrázok aj slovo), ľudia hrajú spolu a zbierajú body.
   Kôl môže byť koľkokoľvek, preskočenie nič nestojí. 5 bodov = malá odmena, 10 = väčšia, 15 = najväčšia a koniec.
   Nová klasika = ďalší záznam v KLASIKY s funkciou run(el, win), ktorá vracia upratanie. */

/* balíček: názov, obrázok, nápady, pomocné otázky pre tých, čo hádajú */
const BALICKY=[
["Zvieratá","🐾",[["🐶", "pes"], ["🐱", "mačka"], ["🐭", "myš"], ["🐰", "zajac"], ["🦊", "líška"], ["🐻", "medveď"], ["🐼", "panda"], ["🐨", "koala"], ["🐯", "tiger"], ["🦁", "lev"], ["🐮", "krava"], ["🐷", "prasiatko"], ["🐸", "žaba"], ["🐵", "opica"], ["🐔", "sliepka"], ["🐧", "tučniak"], ["🦆", "kačka"], ["🦅", "orol"], ["🦉", "sova"], ["🦇", "netopier"], ["🐺", "vlk"], ["🐴", "kôň"], ["🐝", "včela"], ["🦋", "motýľ"], ["🐌", "slimák"], ["🐞", "lienka"], ["🐜", "mravec"], ["🕷️", "pavúk"], ["🐢", "korytnačka"], ["🐍", "had"], ["🦀", "krab"], ["🐠", "rybka"], ["🐬", "delfín"], ["🐳", "veľryba"], ["🦈", "žralok"], ["🐊", "krokodíl"], ["🦓", "zebra"], ["🐘", "slon"], ["🦒", "žirafa"], ["🦘", "klokan"], ["🐑", "ovca"], ["🐐", "koza"], ["🦌", "jeleň"], ["🦔", "ježko"], ["🐪", "ťava"], ["🦛", "hroch"], ["🦜", "papagáj"], ["🐿️", "veverička"]],["Má to srsť?","Vie to lietať?","Je to väčšie ako pes?","Žije to vo vode?"]],
["Jedlo","🍕",[["🍎","jablko"],["🍌","banán"],["🍓","jahoda"],["🥕","mrkva"],["🍕","pizza"],["🍦","zmrzlina"],["🧀","syr"],["🍞","chlieb"],["🥚","vajíčko"],["🍝","špagety"],["🍉","melón"],["🥔","zemiak"],["🍫","čokoláda"],["🍯","med"],["🥞","palacinky"],["🍿","pukance"],["🍋","citrón"],["🥒","uhorka"],["🍲","polievka"],["🎂","torta"]],["Je to sladké?", "Rastie to na strome?", "Je to studené?", "Jete to na raňajky?"]],
["Veci doma","🛋️",[["🛏️","posteľ"],["🪑","stolička"],["🥄","lyžica"],["🔑","kľúč"],["☂️","dáždnik"],["📖","kniha"],["⏰","budík"],["🪥","zubná kefka"],["🧸","plyšák"],["💡","lampa"],["✂️","nožnice"],["🧹","metla"],["🚪","dvere"],["🎈","balón"],["🧼","mydlo"],["📱","mobil"],["🪞","zrkadlo"],["🎒","školská taška"]],["Je to v kuchyni?", "Zmestí sa to do ruky?", "Je to mäkké?", "Používa sa to každý deň?"]],
["Povolania","👩‍🚒",[["👩‍🚒","hasička"],["👮","policajt"],["👩‍⚕️","lekárka"],["👨‍🍳","kuchár"],["👩‍🏫","učiteľka"],["👨‍🌾","farmár"],["👩‍🚀","kozmonautka"],["👨‍🎨","maliar"],["👷","stavbár"],["👩‍✈️","pilotka"],["💇","kaderník"],["👨‍🔧","automechanik"],["👩‍🎤","speváčka"],["🦷","zubár"],["📮","poštár"],["🚌","šofér autobusu"]],["Nosí uniformu?", "Pracuje vonku?", "Pomáha chorým?", "Potrebuje auto?"]],
["Rozprávky","🏰",[["👸","princezná"],["🤴","princ"],["🐉","drak"],["🧙","čarodejník"],["🧚","víla"],["🧜‍♀️","morská víla"],["🦄","jednorožec"],["👻","duch"],["🏴‍☠️","pirát"],["🧛","upír"],["🤖","robot"],["🎅","Mikuláš"],["⛄","snehuliak"],["🦸","superhrdina"],["👑","kráľ"],["🧞","džin"],["🐺","vlk z Červenej čiapočky"],["🐷","tri prasiatka"]],["Vie čarovať?", "Je to dobrá postava?", "Vie lietať?", "Nosí korunu?"]],
["Doprava","🚂",[["🚂", "vlak"], ["🚗", "auto"], ["🚌", "autobus"], ["🚋", "električka"], ["🚲", "bicykel"], ["🛴", "kolobežka"], ["🏍️", "motorka"], ["🚜", "traktor"], ["🚒", "hasičské auto"], ["🚑", "sanitka"], ["🚓", "policajné auto"], ["🚕", "taxík"], ["🚚", "nákladné auto"], ["✈️", "lietadlo"], ["🚁", "vrtuľník"], ["🚀", "raketa"], ["🚢", "loď"], ["🚠", "lanovka"]],["Jazdí to po ceste?", "Vie to lietať?", "Má to kolesá?", "Zmestí sa tam veľa ľudí?"]],
["Príroda a počasie","🌈",[["🌈", "dúha"], ["☀️", "slnko"], ["🌙", "mesiac"], ["⭐", "hviezda"], ["❄️", "snehová vločka"], ["🌧️", "dážď"], ["⛈️", "búrka"], ["☁️", "oblak"], ["🌬️", "vietor"], ["🌳", "strom"], ["🌷", "tulipán"], ["🍁", "list"], ["🍄", "muchotrávka"], ["⛰️", "hora"], ["🌊", "morská vlna"], ["🌋", "sopka"], ["🌵", "kaktus"], ["🏝️", "ostrov"], ["🔥", "oheň"]],["Je to na oblohe?", "Dá sa toho dotknúť?", "Je to studené?", "Vidíme to každý deň?"]],
["Hračky a hry","🧩",[["⚽", "lopta"], ["🎲", "hracia kocka"], ["🧩", "puzzle"], ["🪁", "šarkan"], ["🎠", "kolotoč"], ["🪀", "jojo"], ["🥁", "bubon"], ["🎸", "gitara"], ["🎹", "klavír"], ["🖍️", "pastelka"], ["🎨", "farby"], ["♟️", "šach"], ["🃏", "karty"], ["🎳", "kolky"], ["⛸️", "korčule"], ["🛷", "sánky"], ["🛹", "skejtbord"], ["🎯", "terč"]],["Hrá sa s tým vonku?", "Vydáva to zvuk?", "Potrebuješ na to kamaráta?", "Zmestí sa to do vrecka?"]],
["Oblečenie","👕",[["🧢", "šiltovka"], ["👒", "klobúk"], ["🧤", "rukavice"], ["🧣", "šál"], ["🧥", "kabát"], ["👕", "tričko"], ["👔", "košeľa"], ["👖", "nohavice"], ["🩳", "kraťasy"], ["👗", "šaty"], ["🩱", "plavky"], ["🧦", "ponožka"], ["👟", "tenisky"], ["👢", "čižmy"], ["👡", "sandále"], ["👓", "okuliare"], ["💍", "prsteň"], ["⌚", "hodinky"]],["Nosí sa to v zime?", "Dáva sa to na nohy?", "Nosí to aj ocko?", "Máš to dnes na sebe?"]]
];
/* dve stopy ku každému nápadu, tretia nápoveda je prvé písmeno */
const STOPY={"pes": ["Je to najlepší kamarát človeka.", "Vrtí chvostom a šteká."],
"mačka": ["Rada spí a umýva sa jazykom.", "Pradie a chytá myši."],
"myš": ["Je maličká a sivá.", "Má rada syr a bojí sa mačky."],
"zajac": ["Má dlhé uši.", "Skáče a chrúme mrkvu."],
"líška": ["Býva v lese a má huňatý chvost.", "V rozprávkach je prefíkaná."],
"medveď": ["Je veľký a chlpatý.", "V zime spí a má rád med."],
"panda": ["Je čierno-biela.", "Celý deň žuje bambus."],
"koala": ["Žije v Austrálii.", "Drží sa stromu a skoro stále spí."],
"tiger": ["Je to veľká divá mačka.", "Je oranžový a má čierne pruhy."],
"lev": ["Hovorí sa mu kráľ zvierat.", "Má veľkú hrivu a hlasno reve."],
"krava": ["Pasie sa na lúke.", "Dáva nám mlieko."],
"prasiatko": ["Býva na dvore a je ružové.", "Má zakrútený chvostík a ryje v blate."],
"žaba": ["Je zelená a býva pri rybníku.", "Skáče a kváka."],
"opica": ["Šplhá po stromoch.", "Má rada banány a robí grimasy."],
"sliepka": ["Behá po dvore a má perie.", "Znáša vajíčka."],
"tučniak": ["Je to vták, ale nelieta.", "Žije na ľade a vyzerá ako vo fraku."],
"kačka": ["Pláva po rybníku.", "Kolíše sa pri chôdzi a má plochý zobák."],
"orol": ["Je to veľký silný vták.", "Lieta vysoko nad horami."],
"sova": ["V noci nespí.", "Má veľké oči a húka."],
"netopier": ["Lieta, ale nie je to vták.", "Spí dolu hlavou."],
"vlk": ["Býva v lese a vyzerá ako pes.", "Vyje na mesiac."],
"kôň": ["Má hrivu a kopytá.", "Dá sa na ňom jazdiť."],
"včela": ["Je malá a bzučí.", "Robí med."],
"motýľ": ["Kedysi to bola húsenica.", "Má krásne farebné krídla."],
"slimák": ["Je veľmi pomalý.", "Nosí si domček na chrbte."],
"lienka": ["Je maličká a nosí šťastie.", "Je červená s čiernymi bodkami."],
"mravec": ["Je maličký, ale veľmi silný.", "Býva s ostatnými v kope z ihličia."],
"pavúk": ["Má osem nôh.", "Tká sieť."],
"korytnačka": ["Je pomalá a žije veľmi dlho.", "Schová sa do svojho panciera."],
"had": ["Nemá žiadne nohy.", "Plazí sa a syčí."],
"krab": ["Býva pri mori.", "Chodí bokom a má klepetá."],
"rybka": ["Žije vo vode.", "Má plutvy a je úplne ticho."],
"delfín": ["Žije v mori a je veľmi múdry.", "Vyskakuje nad vodu a kamaráti sa s ľuďmi."],
"veľryba": ["Žije v mori a je obrovská.", "Strieka vodu z chrbta."],
"žralok": ["Žije v mori a ľudia sa ho boja.", "Má veľa ostrých zubov a plutvu nad vodou."],
"krokodíl": ["Je zelený a leží pri rieke.", "Má dlhú papuľu plnú zubov."],
"zebra": ["Podobá sa na koňa.", "Je čierno-biela a volá sa tak aj priechod cez cestu."],
"slon": ["Je obrovský a sivý.", "Má chobot a veľké uši."],
"žirafa": ["Žije v Afrike a má škvrny.", "Má najdlhší krk na svete."],
"klokan": ["Žije v Austrálii.", "Skáče a mláďa nosí vo vrecku."],
"ovca": ["Pasie sa na lúke.", "Z jej vlny je teplý sveter."],
"koza": ["Býva na dvore a má bradu.", "Má rožky a hovorí „mé“."],
"jeleň": ["Býva v lese.", "Na hlave má veľké parohy."],
"ježko": ["Je malý a v noci dupoce po záhrade.", "Má pichliače."],
"ťava": ["Žije na púšti.", "Na chrbte má hrby."],
"hroch": ["Je tučný a veľký.", "Celý deň sa kúpe a má obrovské ústa."],
"papagáj": ["Je to veľmi farebný vták.", "Vie opakovať slová."],
"veverička": ["Skáče po stromoch.", "Je hrdzavá a zbiera oriešky."],
"jablko": ["Je to ovocie zo stromu.", "Je okrúhle, červené alebo zelené."],
"banán": ["Je to žlté ovocie.", "Treba ho ošúpať a majú ho rady opice."],
"jahoda": ["Je to malé sladké ovocie.", "Je červená s bodkami."],
"mrkva": ["Rastie v zemi.", "Je oranžová a chutí zajacom."],
"pizza": ["Je okrúhla a krája sa na trojuholníky.", "Je na nej syr a paradajková omáčka."],
"zmrzlina": ["Je sladká a studená.", "V lete sa líže z kornútka."],
"syr": ["Robí sa z mlieka.", "Niekedy má diery a chutí myšiam."],
"chlieb": ["Kupuje sa v pekárni.", "Natiera sa naň maslo."],
"vajíčko": ["Vnútri je biele a žlté.", "Znesie ho sliepka."],
"špagety": ["Jedia sa vidličkou a namotávajú sa.", "Sú dlhé a tenké."],
"melón": ["Je to veľké ovocie na leto.", "Vonku je zelený, vnútri červený."],
"zemiak": ["Vykopáva sa na poli.", "Robia sa z neho hranolčeky."],
"čokoláda": ["Je to hnedá sladkosť.", "Láme sa na kocky a topí sa v ruke."],
"med": ["Je veľmi sladký a lepkavý.", "Robia ho včely."],
"palacinky": ["Pečú sa na panvici.", "Sú tenké, okrúhle a dáva sa do nich džem."],
"pukance": ["Robia sa z kukurice a pri varení vyskakujú.", "Jedia sa v kine."],
"citrón": ["Je to žlté ovocie.", "Je veľmi kyslý."],
"uhorka": ["Je to dlhá zelená zelenina.", "Dáva sa do šalátu alebo sa zavára."],
"polievka": ["Je teplá a tekutá.", "Jeme ju lyžicou z hlbokého taniera."],
"torta": ["Je sladká a delí sa na kúsky.", "Na narodeniny má na sebe sviečky."],
"posteľ": ["Je mäkká a stojí v izbe.", "Spíš v nej."],
"stolička": ["Má štyri nohy, ale nechodí.", "Sedíš na nej, keď ješ."],
"lyžica": ["Je v kuchyni v zásuvke.", "Ješ ňou polievku."],
"kľúč": ["Je malý a z kovu.", "Otvoríš ním dvere."],
"dáždnik": ["Rozkladá sa a skladá.", "Nosíš ho, keď prší."],
"kniha": ["Má veľa strán.", "Čítajú sa z nej rozprávky."],
"budík": ["Ukazuje čas.", "Ráno ťa zobudí."],
"zubná kefka": ["Nájdeš ju v kúpeľni.", "Ráno a večer ňou čistíš niečo v ústach."],
"plyšák": ["Je mäkký.", "Tuliš sa k nemu, keď spíš."],
"lampa": ["Zapína sa vypínačom.", "Svieti."],
"nožnice": ["Majú dve ostré časti.", "Strihá sa nimi papier."],
"metla": ["Má dlhú rúčku.", "Zametá sa ňou a lieta na nej ježibaba."],
"dvere": ["Má ich každá izba.", "Otvárajú sa a zatvárajú, majú kľučku."],
"balón": ["Býva na oslave.", "Nafúkneš ho a môže prasknúť."],
"mydlo": ["Je v kúpeľni a šmýka sa.", "Umývaš si ním ruky."],
"mobil": ["Nosí sa vo vrecku.", "Dá sa ním volať a fotiť."],
"zrkadlo": ["Visí na stene.", "Keď sa doň pozrieš, uvidíš seba."],
"školská taška": ["Nosí sa na chrbte.", "Deti v nej majú peračník a zošity."],
"hasička": ["Nosí prilbu.", "Jazdí na červenom aute so sirénou."],
"policajt": ["Nosí uniformu.", "Stráži poriadok a chytá zlodejov."],
"lekárka": ["Nosí biely plášť.", "Lieči choré deti."],
"kuchár": ["Nosí vysokú bielu čiapku.", "Varí jedlo."],
"učiteľka": ["Pracuje s deťmi.", "Píše na tabuľu a dáva známky."],
"farmár": ["Pracuje vonku.", "Jazdí na traktore a stará sa o zvieratá."],
"kozmonautka": ["Nosí veľký biely oblek.", "Letí raketou do vesmíru."],
"maliar": ["Potrebuje farby.", "Drží štetec a tvorí obrazy."],
"stavbár": ["Nosí na hlave prilbu.", "Vďaka nemu máme domy."],
"pilotka": ["Pracuje vysoko nad zemou.", "Riadi lietadlo."],
"kaderník": ["Potrebuje hrebeň a nožnice.", "Strihá vlasy."],
"automechanik": ["Má často špinavé ruky.", "Opravuje autá."],
"speváčka": ["Stojí na pódiu.", "Drží mikrofón a spieva."],
"zubár": ["Máš pri ňom otvorené ústa.", "Opravuje zuby."],
"poštár": ["Chodí od domu k domu.", "Nosí listy a balíky."],
"šofér autobusu": ["Celý deň sedí a jazdí.", "Vozí veľa ľudí a stojí na zastávkach."],
"princezná": ["Býva na zámku.", "Nosí krásne šaty a korunku."],
"princ": ["Jazdí na bielom koni.", "V rozprávke bojuje s drakom."],
"drak": ["Je veľký a lieta.", "Chrlí oheň."],
"čarodejník": ["Má dlhú bradu a špicatý klobúk.", "Vie robiť kúzla."],
"víla": ["Je maličká a má krídla.", "Má čarovnú paličku."],
"morská víla": ["Žije v mori.", "Namiesto nôh má rybí chvost."],
"jednorožec": ["Vyzerá ako kôň.", "Na čele má dlhý čarovný roh."],
"duch": ["Je biely a lieta.", "Straší a robí „húúú“."],
"pirát": ["Plaví sa na lodi.", "Má pásku cez oko a hľadá poklad."],
"upír": ["Spí cez deň.", "Má dva dlhé zuby a čierny plášť."],
"robot": ["Je z kovu.", "Hovorí mechanicky a má v sebe batérie."],
"Mikuláš": ["Prichádza v zime.", "Dáva sladkosti do čižmičiek."],
"snehuliak": ["Vidíš ho len v zime.", "Má nos z mrkvy a na slnku sa roztopí."],
"superhrdina": ["Je veľmi silný.", "Má plášť a zachraňuje ľudí."],
"kráľ": ["Sedí na tróne.", "Vládne krajine a má korunu."],
"džin": ["Splní ti tri želania.", "Býva v čarovnej lampe."],
"vlk z Červenej čiapočky": ["Je to zlá postava z lesa.", "Preobliekol sa za starú mamu."],
"tri prasiatka": ["Sú to súrodenci.", "Každé si postavilo iný domček."],
"vlak": ["Jazdí po koľajniciach.", "Má veľa vagónov a zastavuje na stanici."],
"auto": ["Má štyri kolesá a volant.", "Vozí rodinu na výlet."],
"autobus": ["Je dlhý a vozí veľa ľudí.", "Zastavuje na zastávkach."],
"električka": ["Jazdí v meste.", "Ide po koľajniciach uprostred ulice."],
"bicykel": ["Má dve kolesá.", "Musíš šliapať do pedálov."],
"kolobežka": ["Stojíš na nej.", "Odrážaš sa jednou nohou."],
"motorka": ["Má dve kolesá a hlasný motor.", "Jazdec musí mať prilbu."],
"traktor": ["Má obrovské zadné kolesá.", "Pracuje na poli."],
"hasičské auto": ["Je červené a hlasno húka.", "Má na sebe rebrík a hadice."],
"sanitka": ["Húka a ponáhľa sa.", "Vezie chorých do nemocnice."],
"policajné auto": ["Má maják.", "Naháňa zlodejov."],
"taxík": ["Odvezie ťa, kam povieš.", "Vodičovi za cestu zaplatíš."],
"nákladné auto": ["Je veľké a silné.", "Vozí tovar do obchodov."],
"lietadlo": ["Má krídla, ale nie je to vták.", "Letí sa ním na dovolenku."],
"vrtuľník": ["Lieta, ale nemá krídla.", "Hore sa mu točí vrtuľa."],
"raketa": ["Letí veľmi, veľmi vysoko.", "Štartuje s ohňom a letí do vesmíru."],
"loď": ["Pohybuje sa po vode.", "Má kapitána a kotvu."],
"lanovka": ["Visí vo vzduchu.", "Vyvezie ťa na kopec."],
"dúha": ["Má veľa farieb.", "Ukáže sa, keď prší a svieti slnko."],
"slnko": ["Je na oblohe cez deň.", "Hreje a svieti."],
"mesiac": ["Je na oblohe v noci.", "Niekedy je okrúhly a niekedy ako rožok."],
"hviezda": ["V noci sa trbliece.", "Je ich na oblohe veľmi veľa."],
"snehová vločka": ["Padá v zime.", "Je biela, studená a na ruke sa roztopí."],
"dážď": ["Padá z oblohy.", "Robí mláky."],
"búrka": ["Je pri nej veľký hluk.", "Blýska sa a hrmí."],
"oblak": ["Pláva po oblohe.", "Vyzerá ako biela vata."],
"vietor": ["Nevidíš ho, ale cítiš ho.", "Fúka a rozstrapatí ti vlasy."],
"strom": ["Má korene a konáre.", "Rastú na ňom listy a dá sa naň liezť."],
"tulipán": ["Rastie v záhrade na jar.", "Je to kvet a vyzerá ako farebný pohárik."],
"list": ["Rastie na strome.", "Na jeseň sa zafarbí a spadne."],
"muchotrávka": ["Rastie v lese a nesmie sa jesť.", "Má červený klobúk s bielymi bodkami."],
"hora": ["Je veľmi vysoká.", "Dá sa na ňu vyliezť a navrchu býva sneh."],
"morská vlna": ["Uvidíš ju pri mori.", "Prichádza k brehu a zmočí ti nohy."],
"sopka": ["Je to kopec, ktorý vie byť nebezpečný.", "Vyteká z nej horúca láva."],
"kaktus": ["Rastie na púšti.", "Má pichliače."],
"ostrov": ["Okolo neho je všade voda.", "Rastú na ňom palmy a piráti tam skrývajú poklad."],
"oheň": ["Je horúci a svieti.", "Opeká sa na ňom slanina."],
"lopta": ["Je okrúhla.", "Kope sa do nej a strieľajú sa ňou góly."],
"hracia kocka": ["Má bodky na každej strane.", "Hodíš ju a vieš, o koľko políčok ideš."],
"puzzle": ["Má veľa malých dielikov.", "Keď ich poskladáš, vznikne obrázok."],
"šarkan": ["Lieta, keď fúka vietor.", "Držíš ho na dlhej šnúrke."],
"kolotoč": ["Točí sa dookola.", "Vozíš sa na ňom na koníkovi."],
"jojo": ["Je malé a má šnúrku.", "Púšťa sa dole a samo sa vráti hore."],
"bubon": ["Je to hudobný nástroj.", "Búcha sa doň paličkami."],
"gitara": ["Je to hudobný nástroj.", "Má struny a brnká sa na nej."],
"klavír": ["Je to hudobný nástroj.", "Má biele a čierne klávesy."],
"pastelka": ["Je dlhá a farebná.", "Kreslí sa ňou."],
"farby": ["Patrí k nim štetec a voda.", "Maľuje sa nimi."],
"šach": ["Hrajú ho dvaja a premýšľajú.", "Je v ňom kráľ, kráľovná aj koník."],
"karty": ["Držíš ich v ruke ako vejár.", "Hrá sa s nimi Čierny Peter."],
"kolky": ["Stoja vedľa seba a čakajú.", "Treba ich zhodiť guľou."],
"korčule": ["Obuješ si ich v zime.", "Šmýkaš sa na nich po ľade."],
"sánky": ["Vyťahujú sa, keď napadne sneh.", "Spúšťaš sa na nich z kopca."],
"skejtbord": ["Je to doska na kolieskach.", "Stojíš na nej a robíš triky."],
"terč": ["Má kruhy a stred.", "Hádžu sa doň šípky."],
"šiltovka": ["Dáva sa na hlavu.", "Vpredu má šilt, aby ti slnko nesvietilo do očí."],
"klobúk": ["Dáva sa na hlavu.", "Má okolo seba širokú strechu."],
"rukavice": ["Sú dve a nosia sa v zime.", "Hrejú ti prsty."],
"šál": ["Je dlhý a teplý.", "Omotá sa okolo krku."],
"kabát": ["Oblieka sa, keď je zima.", "Má dlhé rukávy, gombíky a siaha pod zadok."],
"tričko": ["Oblieka sa cez hlavu.", "Má krátke rukávy."],
"košeľa": ["Zapína sa na gombíky.", "Nosí sa ku nej kravata."],
"nohavice": ["Majú vrecká a zips.", "Každá noha má svoju dieru."],
"kraťasy": ["Nosia sa v lete.", "Vidno pri nich kolená."],
"šaty": ["Sú z jedného kusa.", "Princezná ich má dlhé až po zem."],
"plavky": ["Oblečieš si ich pri vode.", "Môžu sa namočiť."],
"ponožka": ["Nosí sa vždy v páre.", "Dáva sa na nohu do topánky."],
"tenisky": ["Obúvajú sa na nohy.", "Majú šnúrky a dobre sa v nich behá."],
"čižmy": ["Obúvajú sa na nohy.", "Sú vysoké až po koleno."],
"sandále": ["Obúvajú sa v lete.", "Vidno v nich prsty na nohách."],
"okuliare": ["Dávajú sa na nos.", "Niekto cez ne lepšie vidí."],
"prsteň": ["Je malý a leskne sa.", "Dáva sa na prst."],
"hodinky": ["Nosia sa na ruke.", "Ukazujú, koľko je hodín."]};
const stopa=(s,i)=>i<2?STOPY[s[1]][i]:`Začína sa na ${/^ch/i.test(s[1])?"CH":s[1][0].toUpperCase()}.`;
BALICKY.unshift(["Vyber za nás","🎲",BALICKY.flatMap(b=>b[2]),["Je to živé?","Dá sa to zjesť?","Máme to doma?","Je to väčšie ako ja?"]]);
/* témy Menovačky: obrázok, päť čoho, tri čo, 1 = ťažšia, len pri piatich */
const TEMY=[
["🐾", "zvierat", "zvieratá"],
["🍓", "druhov ovocia", "druhy ovocia"],
["🎨", "farieb", "farby"],
["🍳", "vecí v kuchyni", "veci v kuchyni"],
["🧸", "hračiek", "hračky"],
["💦", "vecí, ktoré sú mokré", "veci, ktoré sú mokré"],
["⚽", "vecí, ktoré sú okrúhle", "veci, ktoré sú okrúhle"],
["🥕", "druhov zeleniny", "druhy zeleniny"],
["🕊️", "vecí, ktoré lietajú", "veci, ktoré lietajú"],
["👕", "kusov oblečenia", "kusy oblečenia"],
["🛁", "vecí v kúpeľni", "veci v kúpeľni"],
["🚌", "dopravných prostriedkov", "dopravné prostriedky"],
["🌲", "zvierat z lesa", "zvieratá z lesa"],
["🌊", "zvierat z mora", "zvieratá z mora"],
["🍬", "sladkostí", "sladkosti"],
["👧", "mien dievčat", "mená dievčat"],
["👦", "mien chlapcov", "mená chlapcov"],
["🖐️", "častí tela", "časti tela"],
["❄️", "vecí, ktoré sú studené", "veci, ktoré sú studené"],
["💡", "vecí, ktoré svietia", "veci, ktoré svietia"],
["🌸", "vecí, ktoré voňajú", "veci, ktoré voňajú"],
["🏅", "športov", "športy"],
["📖", "rozprávok", "rozprávky"],
["👩‍🚒", "povolaní", "povolania"],
["🍎", "vecí, ktoré sú červené", "veci, ktoré sú červené"],
["🛴", "vecí, ktoré majú kolesá", "veci, ktoré majú kolesá"],
["🔔", "vecí, ktoré vydávajú zvuk", "veci, ktoré vydávajú zvuk"],
["🎒", "vecí v škole", "veci v škole"],
["🥤", "nápojov", "nápoje"],
["💛", "vecí, ktoré sa nedajú kúpiť", "veci, ktoré sa nedajú kúpiť", 1],
["🧶", "vecí, ktoré sú mäkké", "veci, ktoré sú mäkké"],
["🐕", "zvierat, ktoré majú srsť", "zvieratá, ktoré majú srsť"],
["🐮", "zvierat z dvora", "zvieratá z dvora"],
["🦁", "zvierat zo zoo", "zvieratá zo zoo"],
["🐦", "vtákov", "vtáky"],
["🦋", "zvierat, ktoré lietajú", "zvieratá, ktoré lietajú"],
["🐟", "zvierat, ktoré plávajú", "zvieratá, ktoré plávajú"],
["🐌", "zvierat, ktoré sú maličké", "zvieratá, ktoré sú maličké"],
["🐘", "zvierat, ktoré sú obrovské", "zvieratá, ktoré sú obrovské"],
["🌻", "kvetov", "kvety"],
["🌳", "stromov", "stromy"],
["🌼", "vecí, ktoré rastú v záhrade", "veci, ktoré rastú v záhrade"],
["🍌", "vecí, ktoré sú žlté", "veci, ktoré sú žlté"],
["🐸", "vecí, ktoré sú zelené", "veci, ktoré sú zelené"],
["🐳", "vecí, ktoré sú modré", "veci, ktoré sú modré"],
["⛄", "vecí, ktoré sú biele", "veci, ktoré sú biele"],
["🎩", "vecí, ktoré sú čierne", "veci, ktoré sú čierne"],
["🍊", "vecí, ktoré sú oranžové", "veci, ktoré sú oranžové"],
["🐷", "vecí, ktoré sú ružové", "veci, ktoré sú ružové"],
["🌈", "vecí, ktoré sú na oblohe", "veci, ktoré sú na oblohe"],
["🔥", "vecí, ktoré sú horúce", "veci, ktoré sú horúce"],
["🧱", "vecí, ktoré sú tvrdé", "veci, ktoré sú tvrdé"],
["🌵", "vecí, ktoré pichajú", "veci, ktoré pichajú"],
["✂️", "vecí, ktoré sú ostré", "veci, ktoré sú ostré"],
["🍯", "vecí, ktoré lepia", "veci, ktoré lepia"],
["🍭", "vecí, ktoré sú sladké", "veci, ktoré sú sladké"],
["🍋", "vecí, ktoré sú kyslé", "veci, ktoré sú kyslé"],
["🥨", "vecí, ktoré sú slané", "veci, ktoré sú slané"],
["🪑", "vecí z dreva", "veci z dreva"],
["🥄", "vecí z kovu", "veci z kovu"],
["📄", "vecí z papiera", "veci z papiera"],
["🥛", "vecí zo skla", "veci zo skla"],
["🐜", "vecí, ktoré sú malé", "veci, ktoré sú malé"],
["🏠", "vecí, ktoré sú väčšie ako ty", "veci, ktoré sú väčšie ako ty"],
["🛏️", "vecí v detskej izbe", "veci v detskej izbe"],
["🛋️", "vecí v obývačke", "veci v obývačke"],
["👜", "vecí, ktoré má mama v taške", "veci, ktoré má mama v taške"],
["🧊", "vecí, ktoré sú v chladničke", "veci, ktoré sú v chladničke"],
["🛒", "vecí, ktoré kúpime v obchode", "veci, ktoré kúpime v obchode"],
["🏖️", "vecí, ktoré si berieme k moru", "veci, ktoré si berieme k moru"],
["⛺", "vecí, ktoré si berieme na výlet", "veci, ktoré si berieme na výlet"],
["🎠", "vecí na ihrisku", "veci na ihrisku"],
["🚗", "vecí v aute", "veci v aute"],
["🚶", "vecí, ktoré stretneš na ulici", "veci, ktoré stretneš na ulici"],
["🏥", "vecí u lekára", "veci u lekára"],
["🌧️", "vecí, ktoré potrebuješ, keď prší", "veci, ktoré potrebuješ, keď prší"],
["🎄", "vecí, ktoré patria k Vianociam", "veci, ktoré patria k Vianociam"],
["🎂", "vecí, ktoré patria na oslavu", "veci, ktoré patria na oslavu"],
["🐣", "vecí, ktoré patria k Veľkej noci", "veci, ktoré patria k Veľkej noci", 1],
["☃️", "vecí, ktoré robíme v zime", "veci, ktoré robíme v zime"],
["☀️", "vecí, ktoré robíme v lete", "veci, ktoré robíme v lete"],
["🎸", "hudobných nástrojov", "hudobné nástroje"],
["🎵", "pesničiek", "pesničky"],
["👸", "rozprávkových postáv", "rozprávkové postavy"],
["🧚", "vecí, ktoré sú čarovné", "veci, ktoré sú čarovné"],
["🍲", "polievok", "polievky", 1],
["🥪", "vecí, ktoré sa dávajú na chlieb", "veci, ktoré sa dávajú na chlieb"],
["🥣", "vecí na raňajky", "veci na raňajky"],
["🍦", "príchutí zmrzliny", "príchute zmrzliny"],
["🥞", "jedál, ktoré ti chutia", "jedlá, ktoré ti chutia"],
["👟", "vecí, ktoré sa obúvajú", "veci, ktoré sa obúvajú"],
["🧢", "vecí, ktoré sa dávajú na hlavu", "veci, ktoré sa dávajú na hlavu"],
["🧤", "vecí, ktoré nosíme v zime", "veci, ktoré nosíme v zime"],
["🔘", "vecí, ktoré majú tlačidlá", "veci, ktoré majú tlačidlá"],
["🚪", "vecí, ktoré sa dajú otvoriť", "veci, ktoré sa dajú otvoriť"],
["🎈", "vecí, ktoré sa dajú nafúknuť", "veci, ktoré sa dajú nafúknuť", 1],
["🔋", "vecí, ktoré potrebujú elektrinu", "veci, ktoré potrebujú elektrinu"],
["⏩", "vecí, ktoré sú rýchle", "veci, ktoré sú rýchle"],
["🐢", "vecí, ktoré sú pomalé", "veci, ktoré sú pomalé"],
["🤫", "vecí, ktoré sú tiché", "veci, ktoré sú tiché"],
["📢", "vecí, ktoré sú hlasné", "veci, ktoré sú hlasné"],
["👯", "vecí, ktoré sú vždy dve", "veci, ktoré sú vždy dve", 1],
["🔤", "slov na písmeno M", "slová na písmeno M", 1],
["🅰️", "slov na písmeno A", "slová na písmeno A", 1],
["🐍", "slov na písmeno S", "slová na písmeno S", 1],
["🥁", "slov na písmeno B", "slová na písmeno B", 1],
["🦆", "slov na písmeno K", "slová na písmeno K", 1],
["🎶", "slov, ktoré sa rýmujú", "slová, ktoré sa rýmujú", 1],
["🏙️", "miest na Slovensku", "mestá na Slovensku", 1],
["🌍", "krajín", "krajiny", 1],
["⏰", "vecí, ktoré robíš každé ráno", "veci, ktoré robíš každé ráno"],
["🌙", "vecí, ktoré robíš pred spaním", "veci, ktoré robíš pred spaním"],
["🧹", "vecí, ktorými sa dá doma pomôcť", "veci, ktorými sa dá doma pomôcť"],
["😊", "vecí, z ktorých máš radosť", "veci, z ktorých máš radosť"],
["😱", "vecí, ktorých sa ľudia boja", "veci, ktorých sa ľudia boja"],
["🤝", "dobrých skutkov", "dobré skutky", 1],
["💃", "pohybov, ktoré vieš urobiť", "pohyby, ktoré vieš urobiť"],
["👶", "vecí, ktoré potrebuje bábätko", "veci, ktoré potrebuje bábätko"],
["🎁", "vecí, ktoré sa dávajú ako darček", "veci, ktoré sa dávajú ako darček"],
["🚿", "vecí, ktorými sa umývame", "veci, ktorými sa umývame"],
["🖍️", "vecí, ktorými sa dá kresliť", "veci, ktorými sa dá kresliť"],
["🧩", "hier, ktoré sa dajú hrať vonku", "hry, ktoré sa dajú hrať vonku"],
["🔧", "druhov náradia", "druhy náradia", 1]
];
/* vyberie z poľa a nezopakuje, kým sa neminú všetky */
const mech=a=>{let z=[];return()=>{if(!z.length)z=shuffle([...a]);return z.pop()}};
/* ako mech, ale pamätá si aj medzi hrami, čo už bolo: opakuje sa až po vyčerpaní všetkého */
const mechP=(k,a,id=x=>x[1])=>()=>{
  if(!store.bol||typeof store.bol!=="object"||Array.isArray(store.bol))store.bol={};
  let B=Array.isArray(store.bol[k])?store.bol[k]:[],z=a.filter(x=>!B.includes(id(x)));
  if(!z.length){const p=B[B.length-1],V=new Set(a.map(id));B=B.filter(x=>!V.has(x)||x===p);z=a.filter(x=>id(x)!==p)}
  const x=z[rnd(z.length)];B.push(id(x));store.bol[k]=B;save();return x};
/* nápady z balíčka; Vyber za nás strieda témy, aby nešli dve rovnaké po sebe */
function tahac(b,z=BALICKY){
  if(b!==z[0])return mechP(b[0],b[2]);
  const T=z.slice(1).map(x=>mechP(x[0],x[2]));let r=[],posl=-1;
  return()=>{if(!r.length){r=shuffle(T.map((_,i)=>i));if(r[r.length-1]===posl)r.reverse()}posl=r.pop();return T[posl]()};
}
/* pri Kto som? by oblečenie bolo priťažké */
const BAL_KTO=BALICKY.filter(b=>b[0]!=="Oblečenie");

/* každá ďalšia vec znie o tón vyššie, posledná zahrá celý akord */
const cink=(p,vse)=>{const N=[523,587,659,784,880];tone(N[p-1],0,.28,"triangle",.28);tone(N[p-1]*2,.05,.22,"sine",.12);if(vse)[784,1047,1319].forEach((f,i)=>tone(f,.16+i*.1,.4,"triangle",.24))};
const volba=(el,q,L,f)=>{el.innerHTML=`<p class="big">${q}</p><div class="kmode">${L.map((m,i)=>`<button type="button" data-i="${i}"><span aria-hidden="true">${m[0]}</span><b>${m[1]}</b>${m[2]?`<small>${m[2]}</small>`:""}</button>`).join("")}</div>`;el.querySelector(".kmode").onclick=e=>{const b=e.target.closest("[data-i]");if(b){sfx.pop();f(+b.dataset.i)}}};


/* odmeny: hviezdy a vajíčko v appke + poukážka, ktorá nič nestojí */
const ODMENY={
5:{n:"Malá odmena",s:1,v:0,
  t:[["🎁", "Darčeková krabica"], ["🧸", "Plyšový kamarát"], ["🎈", "Vzdušný balón"], ["🍭", "Čarovné lízatko"], ["🐚", "Morská mušľa"], ["🪁", "Lietajúci šarkan"]],
  p:["Veľké medvedie objatie", "Tľapnutie a víťazný tanec", "Rodič urobí najsmiešnejšiu grimasu", "Tajný rodinný pozdrav, ktorý si teraz vymyslíte", "Desať bozkov na líčko", "Rodič ti povie, čo sa mu na tebe najviac páči", "Rodič zakikiríka ako kohút", "Rodič sa ti pokloní ako kráľovi", "Jemné škrabkanie na chrbte", "Rodič ti povie najlepší vtip, aký pozná", "Potlesk v stoji od celej rodiny", "Rodič sa ti ozve hlasom zvieratka, ktoré vyberieš"]},
10:{n:"Väčšia odmena",s:2,v:1,
  t:[["💎", "Žiarivý diamant"], ["🔮", "Čarovná guľa"], ["🚀", "Vesmírna raketa"], ["🦄", "Jednorožec"], ["🗝️", "Tajný kľúč"], ["🎠", "Kúzelný kolotoč"]],
  p:["Rodič splní jeden smiešny povel", "Vyberáš pesničku, na ktorú si všetci zatancujú", "Vyberáš, čo sa budeme hrať potom", "Rodič bude minútu hovoriť ako robot", "Rodič ti porozpráva, čo vyviedol, keď bol malý", "Rodič nakreslí, čo mu povieš", "Masáž chrbta: pečieme pizzu", "Bitka s ponožkami", "Rodič si dá na hlavu, čo mu vyberieš", "Vyberáš, kde budeme dnes sedieť pri večeri", "Spoločná vtipná fotka", "Päť minút skrývačky, rodič hľadá"]},
15:{n:"Najväčšia odmena",s:5,v:1,
  t:[["👑", "Kráľovská koruna"], ["🏆", "Zlatý pohár"], ["🏰", "Rozprávkový zámok"], ["🐉", "Dračí poklad"], ["🌈", "Dúhový poklad"], ["🎆", "Veľký ohňostroj"]],
  p:["Vyberáš rozprávku na dobrú noc", "Vyberáš, čo bude zajtra na raňajky", "Štvrťhodina hry s rodičom, pravidlá určuješ ty", "Dnes spolu postavíte pevnosť z diek", "Piknik na deke v obývačke", "Rodinná diskotéka, hudbu vyberáš ty", "O jednu rozprávku pred spaním viac", "Vyberáš, kam pôjdeme na prechádzku", "Spolu upečieme alebo uvaríme, čo vyberieš", "Večer príbehov s baterkou pod dekou", "Rodinné kino s tvojím filmom", "Hodinu si kráľom alebo kráľovnou dňa"]}};
/* v každej novej hre do 15 sú na ceste iné poklady */
const poklady=(b,k)=>{const o=ODMENY[b],n=((store.klasN||{})[k]||0)+KLASIKY.findIndex(h=>h.k===k)*2+b/5-1;const t=o.t[n%o.t.length];return {...o,e:t[0],t:t[1]}};

/* poukážky: sľub rodiča, ktorý si dieťa vyberie hneď alebo neskôr */
/* poradie: najprv poukážky, ktoré ešte neboli, potom najdávnejšie */
const poradie=b=>{const k=t=>{const i=store.pouk.findIndex(x=>x.t===t);return i<0?1e9:i};return shuffle(ODMENY[b].p).sort((a,c)=>k(c)-k(a))};
function novaPouk(b,e){const x={id:Date.now().toString(36)+rnd(1e6).toString(36),t:poradie(b)[0],b,e,ts:Date.now(),used:0};store.pouk.unshift(x);return x}
/* kto body získal skôr, ako sa poukážky ukladali, dostane ich dodatočne */
function poukStart(){if(Array.isArray(store.pouk))return;store.pouk=[];for(const b of Object.values(store.klas||{}))for(const o of [5,10])if(b>=o)store.pouk.unshift({id:"s"+o+rnd(1e6),t:ODMENY[o].p[0],b:o,ts:Date.now(),used:0});save()}
const TIKN={5:"Bronzová",10:"Strieborná",15:"Zlatá"};
const pkE=x=>esc(x.e||(ODMENY[x.b]||ODMENY[5]).t[0][0]),pkB=x=>ODMENY[x.b]?x.b:5;
function renderPouk(){
  const L=[...store.pouk].sort((a,b)=>b.ts-a.ts),N=L.filter(x=>!x.used),U=L.filter(x=>x.used).sort((a,b)=>b.used-a.used);
  $("poukHint").textContent=N.length?"Lístok je sľub od rodiča. Ťukni naň a ukáž mu ho!":"Hraj Overené klasiky, zbieraj body a získaš lístok na niečo pekné od rodiča.";
  $("pouk").innerHTML=(N.length?N.map(x=>`<button type="button" class="tik b${pkB(x)}" data-pk="${esc(x.id)}"><span class="tike" aria-hidden="true">${pkE(x)}</span><span class="tikt"><small>${TIKN[pkB(x)]} poukážka</small><b>${esc(x.t)}</b></span></button>`).join("")
    :[5,10,15].map(b=>`<div class="tik zam b${b}"><span class="tike" aria-hidden="true">🔒</span><span class="tikt"><small>${TIKN[b]} poukážka</small><b>Za ${b} bodov</b></span></div>`).join(""))+
    `<button type="button" class="act ${N.length?"":"on"}" data-ziskaj>${N.length?"Získať ďalšie lístky":"Hrať a získať lístok"}</button>`+
    (U.length?`<details class="more tikalb"><summary>Splnené poukážky (${U.length})</summary><div>${U.slice(0,60).map(x=>`<button type="button" data-pk="${esc(x.id)}"><span aria-hidden="true">${pkE(x)}</span><b>${esc(x.t)}</b><i>Splnené!</i></button>`).join("")}</div></details>`:"");
}
/* lístok na celú obrazovku: dieťa ho ukáže rodičovi, pri použití sa odtrhne a dostane pečiatku */
function openPouk(x){
  overBack=null;ac();const b=pkB(x);
  openOver("magic tikv",`<p class="big" id="tkh"></p><div class="gn" id="tkn"></div><div class="tikb b${b} ${x.used?"pouz":""}" id="tkb"><div class="tikm"><small>${TIKN[b]} poukážka</small><span aria-hidden="true">${pkE(x)}</span><b>${esc(x.t)}</b><i class="pec">Splnené!</i></div><div class="tiku" aria-hidden="true">Sľub od rodiča</div></div><button type="button" class="cta" id="tkg"></button><button type="button" class="act" id="tkz"></button>`,null,"Poukážka");
  $("over").style.setProperty("--g",{5:"#f0b985",10:"#cfdcf0",15:"#ffd23f"}[b]);mountNudi($("tkn"),store.wear);
  const t=()=>{$("tkh").textContent=x.used?"Sľub je splnený!":"Ukáž lístok rodičovi!";$("tkg").textContent=x.used?"Hotovo":"Použiť teraz";$("tkz").textContent=x.used?"Vrátiť medzi nepoužité":"Nechať na neskôr"};t();
  $("tkg").onclick=()=>{
    if(x.used)return closeOver();
    x.used=Date.now();save();t();$("tkb").classList.add("trh");noise(.25,.3,2600);
    setTimeout(()=>{if(!$("tkb"))return;sfx.magic();confetti();mood($("tkn"),"dance",2200)},calmMotion()?0:450);
  };
  $("tkz").onclick=()=>{if(x.used){x.used=0;save();sfx.pop();openPouk(x)}else closeOver()};
}
/* rozlúčka: hru možno kedykoľvek ukončiť, body ostávajú */
function koncime(el,B,dalej,navyse=""){
  const spat=overBack;overBack=null;el.className="stage";const b=B.mam();sfx.magic();
  el.innerHTML=`<div class="gn" id="gk0"></div><p class="big">Pekne ste si zahrali!</p>${navyse}<p class="ktip">${b?"Body vám ostávajú, nabudúce pokračujete:":"Nabudúce získate prvý bod."}</p>${B.cesta()}<button type="button" class="cta" id="ke">Koniec</button><button type="button" class="act" id="kn2">Predsa ešte hráme</button>`;
  mountNudi($("gk0"),store.wear);mood($("gk0"),"dance",1800);$("ke").onclick=closeOver;$("kn2").onclick=()=>{overBack=spat;dalej()};
}
/* spoločné body jednej hry; rozohratá hra sa dá dokončiť aj neskôr */
function bodovanie(el,win,h){
  if(!store.klas)store.klas={};
  let PO=null;const mam=()=>store.klas[h.k]||0;
  const cesta=()=>{const b=mam(),d=[5,10,15].find(x=>x>b)||15;return `<div class="kpath" role="img" aria-label="Body: ${b} z 15">${Array.from({length:15},(_,i)=>{const n=i+1,o=ODMENY[n]&&poklady(n,h.k);return `<i class="${n<=b?"on":""} ${o?"od":""} ${n===b?"now":""}">${o?o.e:""}</i>`}).join("")}</div><p class="ktip">${b<15?`Ešte ${d-b} ${d-b===1?"bod":d-b<5?"body":"bodov"} a je tu ${ODMENY[d].n.toLowerCase()}`:"Všetkých 15!"}</p>`};
  const poklad=(b,dalej)=>{
    const o=PO||poklady(b,h.k);sfx.pop();
    el.innerHTML=`<p class="ktip">${b} bodov!</p><p class="big">${o.n}</p><button type="button" class="kchest c${b}" id="kt" aria-label="Otvoriť: ${o.t}"><span aria-hidden="true">${o.e}</span></button><p class="big" id="ko">Ťukni a otvor</p>`;
    $("kt").onclick=()=>{
      /* odmena sa zapísala už pri zisku bodu, tu sa len ukáže */
      const z=store.klasO||{s:o.s,v:0};b===15?sfx.gold():sfx.magic();confetti();spark(innerWidth/2,innerHeight*.4,b===15?30:16);
      const P=store.pouk.find(x=>x.id===z.p)||novaPouk(b,o.e),L=[P.t,...poradie(b).filter(t=>t!==P.t)];let i=0;
      el.innerHTML=`<div class="kchest c${b} open" aria-hidden="true"><i class="rays"></i><span>${o.e}</span></div><p class="big">${o.t}</p><p class="plus">+${z.s} ${hv(z.s)}${z.v?" a čarovné vajíčko 🥚":""}</p><div class="kpou b${b}"><small>Poukážka od rodiča</small><b id="kpt"></b><span>Vyber si ju hneď alebo neskôr. Nájdeš ju v časti Pre deti, Moje poukážky.</span></div><button type="button" class="act" id="kpi">Iná poukážka</button><button type="button" class="cta" id="kd">${b===15?"Dokončiť hru":"Hráme ďalej!"}</button>${b<15?`<button type="button" class="act" id="kk">Dnes stačí</button>`:""}`;
      const u=()=>{P.t=L[(i+L.length)%L.length];$("kpt").textContent=P.t;save()};u();$("kpi").onclick=()=>{i++;sfx.tap();u()};
      $("kd").onclick=dalej;if($("kk"))$("kk").onclick=closeOver;
    };
  };
  /* pripíše bod, ukáže cestu a pri 5, 10 a 15 otvorí poklad */
  const bod=(nadpis,dalej)=>{
    const b=mam()+1,o=ODMENY[b]&&poklady(b,h.k);PO=o;
    if(o){addStars(o.s);store.klasO={s:o.s,v:o.v?screenEgg():0,p:novaPouk(b,o.e).id}}
    store.klas[h.k]=b>=15?0:b;save();
    const koniec=()=>win("Zvládli ste všetkých 15! Ste majstri: "+h.n);
    if(o){sfx.win();confetti()}else{sfx.magic();spark(innerWidth/2,innerHeight*.35,14)}
    const zobraz=()=>{const x=store.klas[h.k];store.klas[h.k]=b;const c=cesta();store.klas[h.k]=x;return c};
    el.classList.remove("sibs");el.innerHTML=`${nadpis}<p class="kplus">+1 bod</p>${zobraz()}<button type="button" class="cta" id="kd">${o?"Otvoriť odmenu!":"Ďalšie kolo"}</button>${o?"":'<button type="button" class="act" id="kz">Stačilo, končíme</button>'}`;if(!o)$("kz").onclick=()=>koncime(el,R,dalej);
    if(b>=15){store.klasN=store.klasN||{};store.klasN[h.k]=(store.klasN[h.k]||0)+1;save()}
    $("kd").onclick=()=>o?poklad(b,b===15?koniec:dalej):dalej();
  };
  const R={bod,cesta,mam};return R;
}
/* kto je na rade: deti a dospelí sa striedajú */
const hraci=()=>{const d=st.kidSel.length?names():store.kids.map(menoD),a=Array.isArray(store.adults)&&store.adults.length?store.adults:["Rodič"],D=d.length?d:["Dieťa"],o=[];for(let i=0;i<Math.max(D.length,a.length);i++){if(a[i])o.push(a[i]);if(D[i])o.push(D[i])}return o.map(n=>n==="Rodič"||n==="Dieťa"?n.toLowerCase():n)};
const karta=s=>`<div class="kcard"><span aria-hidden="true">${s[0]}</span><b>${esc(s[1])}</b></div>`;

/* kreslené ikonky klasík */
const IK=b=>`<svg class="ik" viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`;
const IK_NUDI='<path d="M0-21q4-5 7 1 7-3 8 4 7 1 5 8 6 4 2 9 4 6-2 9 0 7-7 7-3 6-9 3-4 4-8 0-6 3-9-3-7 0-7-7-6-3-2-9-4-5 2-9-2-7 5-8 1-7 8-4 3-6 7-1z" fill="#5fd3bd" stroke="#2b2140" stroke-width="2.500" stroke-linejoin="round"/><g fill="#fff" stroke="#2b2140" stroke-width="1.800"><ellipse cx="-7" cy="-2" rx="5.500" ry="6.500"/><ellipse cx="7" cy="-2" rx="5.500" ry="6.500"/></g><g fill="#2b2140"><circle cx="-5.500" cy="-3" r="3"/><circle cx="8.500" cy="-3" r="3"/></g><path d="M-5 9q5 5 10 0" fill="none" stroke="#2b2140" stroke-width="2.500" stroke-linecap="round"/><g fill="#ff9f8e"><circle cx="-13" cy="6" r="2.500"/><circle cx="13" cy="6" r="2.500"/></g>';
const IK_OT='<path d="M-4.500-4.500a4.700 4.700 0 119 1.500q-1.500 2-4 3.500v2.500" fill="none" stroke="#5a35a8" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/><circle cx=".4" cy="8.500" r="2.200" fill="#5a35a8"/>';
const IK_PRST=[[10,30,-34,15,"#ff9f8e"],[21,17,-14,19,"#ffd23f"],[33,13,0,21,"#8fd0ff"],[45,18,14,19,"#b5d96a"],[55,29,30,15,"#c7b8f5"]];
const IKONY={
  hadaj:IK(`<g transform="translate(23 41)">${IK_NUDI}</g><g fill="#fff" stroke="#2b2140" stroke-width="2.500"><circle cx="39" cy="26" r="2.500"/><path d="M35 14a8 8 0 0110-9 9 9 0 0114 3 8 8 0 010 14 9 9 0 01-14 2 8 8 0 01-10-10z" stroke-linejoin="round"/></g><g transform="translate(48 13) scale(.8)">${IK_OT}</g>`),
  ktosom:IK(`<g transform="translate(32 41)">${IK_NUDI}</g><g transform="translate(32 17) rotate(-6)"><rect x="-13" y="-14" width="26" height="28" rx="5" fill="#fff" stroke="#2b2140" stroke-width="2.500"/><g transform="scale(1.15)">${IK_OT}</g></g>`),
  patveci:IK(`<g stroke="#2b2140" stroke-width="2.500">${IK_PRST.map(([x,y,r,h,c])=>`<rect x="-5.500" y="-6" width="11" height="${h+12}" rx="5.500" fill="${c}" transform="translate(${x} ${y}) rotate(${r})"/>`).join("")}<path d="M15 42q17-12 34 0 2 18-17 19-19-1-17-19z" fill="#ffe8b8"/></g><g fill="#2b2140" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="10" text-anchor="middle">${IK_PRST.map(([x,y],i)=>`<text x="${x}" y="${y+4}">${i+1}</text>`).join("")}</g>`)
};
const KLASIKY=[
{k:"kl_hadaj",id:"hadaj",n:"Hádaj, na čo myslím",v:"od 4 rokov",c:"#c7b8f5",e:IKONY.hadaj,run(el,win){
  const B=bodovanie(el,win,this),H=hraci();let kolo=0;
  volba(el,"Na čo budete myslieť?",BALICKY.map(b=>[b[1],b[0]]),i=>{
    overBack=()=>playGame(KLASIKY[0]);const [,,,Q]=BALICKY[i],tahaj=tahac(BALICKY[i]);let s,kto,nap=0;
    const nove=()=>{kto=H[kolo++%H.length];s=tahaj();nap=0;
      el.innerHTML=`${B.cesta()}<p class="big">Myslí ${esc(kto)}</p><div class="kbig" aria-hidden="true">🤫</div><p class="ktip">Mobil si vezme ${esc(kto)}. Ostatní sa nepozerajú!</p><button type="button" class="cta" id="kv">Ukáž mi nápad</button><button type="button" class="act" id="kn">Myslí niekto iný</button>`;
      $("kv").onclick=ukaz;$("kn").onclick=nove};
    const ukaz=()=>{sfx.pop();
      el.innerHTML=`<p class="big">Mysli na toto</p>${karta(s)}<button type="button" class="cta" id="kh">Mám, skryť</button><button type="button" class="act" id="ki">Iný nápad</button>`;
      $("kh").onclick=hadaj;$("ki").onclick=()=>{s=tahaj();nap=0;ukaz()}};
    const hadaj=()=>{sfx.tap();
      el.innerHTML=`<p class="big">Pýtajte sa a hádajte!</p><p class="ktip">Odpovedá ${esc(kto)}, a to len áno alebo nie.</p><div class="khelp" aria-live="polite">${nap?`<b>Nápoveda</b>${Array.from({length:nap},(_,i)=>`<span class="nap">${stopa(s,i)}</span>`).join("")}`:`<b>Neviete, čo sa spýtať?</b>${Q.map(q=>`<span>${q}</span>`).join("")}`}</div>${nap<3?`<button type="button" class="act knap" id="kp">💡 ${nap?"Ďalšia nápoveda":"Nápoveda"} (${3-nap})</button>`:""}<button type="button" class="cta kzel" id="ku">Uhádnuté!</button><button type="button" class="act kspat" id="kv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></svg>Otočiť kartičku späť</button><button type="button" class="act kcer" id="kx">Nevieme, prezraď</button>`;
      if($("kp"))$("kp").onclick=()=>{nap++;hadaj()};
      $("ku").onclick=()=>B.bod(karta(s),nove);$("kv").onclick=()=>{ukaz();el.querySelector(".kcard").classList.add("otoc")};
      $("kx").onclick=()=>{sfx.pop();el.innerHTML=`<p class="big">Bolo to toto</p>${karta(s)}<p class="ktip">Nevadí, body vám ostávajú.</p><button type="button" class="cta" id="kd">Ďalšie kolo</button>`;$("kd").onclick=nove}};
    nove();
  });
  return()=>{};
}},
{k:"kl_ktosom",id:"ktosom",n:"Kto som?",v:"od 5 rokov",c:"#ffb86b",e:IKONY.ktosom,run(el,win){
  const B=bodovanie(el,win,this),H=hraci().reverse();let kolo=0,T=0;
  volba(el,"Čím budete?",BAL_KTO.map(b=>[b[1],b[0]]),i=>{
    overBack=()=>playGame(KLASIKY[1]);const tahaj=tahac(BAL_KTO[i],BAL_KTO);
    const nove=()=>{const kto=H[kolo++%H.length];
      el.innerHTML=`${B.cesta()}<p class="big">Háda ${esc(kto)}</p><div class="kbig" aria-hidden="true">🤳</div><p class="ktip">Prilož si mobil na čelo, obrazovkou k ostatným. Pýtaj sa: „Som veľký? Dá sa ma zjesť?“</p><button type="button" class="cta" id="ks">Mám ho na čele</button><button type="button" class="act" id="kn">Háda niekto iný</button>`;
      $("kn").onclick=nove;$("ks").onclick=()=>{ac();let k=3;const t=()=>{if(!k)return ukaz();el.innerHTML=`<p class="kcount">${k--}</p>`;sfx.tick();T=setTimeout(t,700)};t()}};
    const ukaz=()=>{const s=tahaj();sfx.pop();
      el.innerHTML=`<div class="kwho"><span aria-hidden="true">${s[0]}</span><b>${esc(s[1])}</b></div><p class="ktip">Ostatní odpovedajú len áno alebo nie a ťuknú sem:</p><div class="kans"><button type="button" class="ka" id="k1">Uhádnuté!</button><button type="button" class="kn" id="k0">Iný nápad</button></div>`;
      $("k1").onclick=()=>B.bod(karta(s),nove);$("k0").onclick=ukaz};
    nove();
  });
  return()=>clearTimeout(T);
}},
{k:"kl_pat",id:"patveci",n:"Menovačka",v:"od 3 rokov",c:"#9fe3cc",e:IKONY.patveci,run(el,win){
  let R=0;const B=bodovanie(el,win,this);
  volba(el,"Koľko vecí stihneš?",[["3️⃣","Tri veci","Pre menších, bez času"],["5️⃣","Päť vecí","Za 10 sekúnd"]],m=>{
    overBack=()=>playGame(KLASIKY[2]);const ciel=m?5:3,slovo=m?"päť":"tri",tahaj=mechP("men",m?TEMY:TEMY.filter(t=>!t[3]));
    const kolo=()=>{
      clearInterval(R);
      const t=tahaj();
      el.innerHTML=`${B.cesta()}<div class="kbig" aria-hidden="true">${t[0]}</div><p class="big">Povedz ${slovo} ${t[m?1:2]}!</p>${m?`<button type="button" class="cta" id="ks">Štart</button>`:""}<div id="kr"></div><button type="button" class="act" id="ki">Iná téma</button>`;
      $("ki").onclick=()=>{clearInterval(R);kolo()};if(m)$("ks").onclick=hraj;else hraj();
    };
    const hraj=()=>{
      let p=0,left=100;if($("ks"))$("ks").remove();ac();
      $("kr").innerHTML=`${m?`<div class="ktime"><i id="kt"></i></div>`:""}<button type="button" class="kpalce" id="kf" aria-label="Pridať jednu vec"></button><p class="ktip">Za každú povedanú vec ťuknite sem.</p>`;
      const pal=()=>{$("kf").innerHTML=Array.from({length:ciel},(_,k)=>`<i class="${k<p?"on":""} ${k===p-1?"nov":""} ${p===ciel?"vsetky":""}" style="--i:${k}">${p===ciel?"✓":k+1}</i>`).join("")};pal();
      const koniec=y=>{clearInterval(R);$("kf").disabled=true;if(y){R=0;if($("ki"))$("ki").disabled=true;return setTimeout(()=>{if($("kf"))B.bod(`<p class="big">Super, máš to!</p>`,kolo)},1000)}sfx.bell();
        el.insertAdjacentHTML("beforeend",`<p class="big" aria-live="polite">Čas! Skoro.</p><button type="button" class="cta" id="kd">Ďalšia téma</button>`);$("ki").remove();$("kd").onclick=kolo;$("kd").scrollIntoView({block:"nearest"})};
      $("kf").onclick=()=>{if(p>=ciel)return;p++;pal();const q=el.querySelector(".kpalce .nov").getBoundingClientRect();spark(q.left+q.width/2,q.top+q.height/2,p===ciel?22:10);cink(p,p===ciel);if(p===ciel)koniec(true)};
      if(m){const od=Date.now();R=setInterval(()=>{if(!$("kt"))return clearInterval(R);left=100-(Date.now()-od)/100;$("kt").style.width=Math.max(0,left)+"%";if(left<=0)koniec(false)},100)}
    };
    kolo();
  });
  return()=>{clearInterval(R)};
}}
];
const KLASIKA_K=Object.fromEntries(KLASIKY.map(h=>[h.id,h]));
