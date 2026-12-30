MAMI, NUDÍM SA (verzia 48)

Appka: https://smolkovasilvia-ai.github.io/maminka-nudim-sa/

index.html   kostra stránky
style.css    vzhľad
data.js      aktivity, miesta, vekové skupiny, krízové rady
nudi.js      postavička Nudi, oblečenie, zvuky, konfety
hybe.js      cvičiaci Nudi (POHYBY), jeho reakcie, oslavy, party vo svetoch, kúsky vajíčka
hry.js       detské minihry
nakrm.js     hra Nakŕm Nudiho (objednávky)
kapela.js    Nudiho kapela: zvuky, čarovný podmaz, nahrávanie, MP3
lame.min.js  prevod do MP3 (lamejs 1.2.1, licencia LGPL, lame-LICENSE.txt; súbor nemeniť)
klasiky.js   overené klasiky, hry hrané v mobile
mesto.js     hra Meno, mesto, zviera, vec (slová a nápovedy ku každému písmenu)
oldskul.js   Lodičky, Zachráň Nudiho, Pantomíma, Piškvorky, Čo zmizlo?
bludisko.js  hra Bludisko: generovanie bludísk, náročnosti BLUD, prostredia BSVET
hlavolamy.js Zapamätaj si poradie (vláčik) a Nájdi votrelca (skupiny VOTR, kreslené úlohy KRES)
rozdiely.js  Nájdi rozdiely: kreslené scény SCENY, náročnosti ROZD
reakcie.js   dotyky na postavičku: hladkanie, šteklenie, spánok a ich zvuky
satnik.js    šatník, farby (KOZE), vzory (VZORKY), oblečenie, kostýmy, výber Nudi / Nudinka
abeceda.js   hra AbECeDA: písmenká a čísla (ABC, CIF), ťahy na obťahovanie (TAH), slová SLOVA
spajacka.js  Spájačka: obrázky z bodov (SPOJ), náročnosti SPUR
tiene.js     Tieňohra: zvieratá TIEZ, veci TIEV, náročnosti TIUR
chyt.js      Chyť Nudiho: náročnosti CHYT
pocty.js     Učíme sa počítať: lekcie LEKC, slovné úlohy SLU
hladaj.js    Kde to je?: preplnené obrázky HLAD, náročnosti HLUR
cvicebnica.js  Cvičebnica: predmety PRED, denná strana, pečiatky, prehľad pre rodiča; návod na nové cvičenie je hore v súbore
cviky.js     úlohy do Cvičebnice: slabiky, čítanie, pravopis, hodiny, peniaze, rady, sudoku, detektív, príšerky, pamäť, farby, kvíz
kresba.js    Cvičebnica: čiary, dokresli polovicu, kreslíme krok za krokom
koleso.js    Koleso výziev: úlohy VYZVY
naradie.js   stopky, minútka a body v hrách
svety.js     čarovné vajíčka, nálepky a svety
app.js       výber nápadov, karty, koleso, režim hry, denník, menu, nastavenia a záloha
sw.js        fungovanie bez internetu; pri každej zmene zvýšte číslo v CACHE, v app.js (VERZIA) a tu hore
fonts/       písma Baloo 2 a Nunito (licencia SIL Open Font License)
fresh-start.html  záchranná stránka, ak mobil ukazuje starú verziu

Súbory HRY_*.json, QA_* a CONTENT_AUDIT* patria k augustovej verzii a appka ich nepoužíva.

Odznaky vznikajú samy zo zoznamov HRY (hry.js) a KLASIKY (klasiky.js): nová hra má hneď aj svoj odznak.

Texty s postavičkou píšte v oboch tvaroch: ‹Nudi¦Nudinka›, ‹Nudiho¦Nudinku›. Appka sama ukáže ten správny (nudi.js, nn).
Hry sa v zozname zoraďujú podľa veku z popisu v („od 3 rokov“), alebo podľa od (Bubliny).
Staršie hry, ktoré patria do Cvičebnice, sú v CVHRY (cvicebnica.js). Na stránke Hry sa už neukazujú.
Novinky na vyskúšanie sú v data.js v zozname V48 (NOVE): štyri do čakárne, štyri do vlaku, štyri na nákup.
Hra so skry:1 sa neponúka (‹Nudiho¦Nudinkine› príkazy). Kto má za ňu odznak, tomu ostáva.
Nahrávky kapely si pamätajú číslo zvuku: v SADY nič nemazať ani nepresúvať, čo sa ukazuje, určujú KARTY.
