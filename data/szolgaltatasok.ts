/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 3/5.  Services, process, FAQ.
  ════════════════════════════════════════════════════════════════════════════

  A sorrend nem esztétikai döntés: pontosan ez a sorrend, ahogy a munka a
  telken halad, és ahogy a cég a saját kertépítés-oldalán is leírja
  (garden-center.hu/portfolio-items/kertepites/):
  gépek és anyagok → tereprendezés → öntözőrendszer → gyepszőnyeg →
  növények → vízfelület.

  A "-tól" árak forrása azonos a data/kalkulator.ts fejlécében felsorolt
  publikus árlistákkal. Mindegyik munkadíj-jellegű, indikatív érték.
*/

export interface Szolgaltatas {
  slug: string;
  cim: string;
  /** One line for the eyebrow. Concrete, not adjectival. */
  rovid: string;
  /** Two or three sentences. Material, method, timeframe. */
  leiras: string;
  /** Exactly three. Each carries a number, a material or a timeframe. */
  pontok: readonly string[];
  /** Path under /public/munkak/. Leave undefined → labelled placeholder. */
  kep?: string;
  kepAlt: string;
  /** One real "-tól" figure beats "egyedi árajánlat alapján". Optional. */
  arTol?: string;
}

export const szolgaltatasok: Szolgaltatas[] = [
  {
    slug: "kertepites",
    cim: "Kertépítés, tereprendezés",
    rovid: "A telek szintezésétől az ágyásszegélyig, egy ütemtervben.",
    leiras:
      "Gépi tereprendezéssel kezdünk: elhordjuk a felesleget, kialakítjuk a lejtéseket, és a talajt rotálva, hengerelve adjuk át a következő munkanemnek. Innen a burkolat, az ágyásszegély és a támfal következik, még mielőtt bármi növény a földbe kerülne. Saját gépparkkal dolgozunk, így a földmunka nem egy alvállalkozó szabad kapacitásán múlik.",
    pontok: [
      "Gépi tereprendezés, tükörkészítés, talajlazítás és hengerlés",
      "Térburkolás kőzúzalékos alappal, folyókával, kerti lépcsővel",
      "Ágyásszegély, kavicságyás, támfal és sziklakert kialakítás",
    ],
    kep: "/munkak/kertepites-ives-setany.jpg",
    kepAlt: "Íves térkő sétány frissen telepített ágyásokkal és gyeppel",
    arTol: "1 700 Ft-tól/m²",
  },
  {
    slug: "ontozorendszer",
    cim: "Öntözőrendszerek",
    rovid: "Körökre osztva, az ágyások vízigényéhez külön szabályozva.",
    leiras:
      "Az öntözés a burkolat és a gyep előtt megy be, hogy semmit ne kelljen utólag visszabontani. A rendszert körökre osztjuk, így a kert egyes részei külön öntözhetők, a szórófejek szögtartománya pedig állítható. A telepítés után beállítjuk az öntözési képet, hogy a legeldugottabb sarok se maradjon ki, és a rendszer az esős napokhoz igazodva, beavatkozás nélkül üzemeljen.",
    pontok: [
      "Külön öntözőkörök az eltérő vízigényű ágyásokhoz és a gyephez",
      "Esőztető- és mikroszórófejek, csepegtető ág a sövény alá",
      "Szezonális indítás, őszi víztelenítés, hibaelhárítás",
    ],
    kep: "/munkak/ontozes-arokasas-kertben.jpg",
    kepAlt: "Öntözőrendszer árokásása egy már kialakított kertben",
    arTol: "1 250 Ft-tól/m²",
  },
  {
    slug: "gyep-novenytelepites",
    cim: "Gyepszőnyeg, növénytelepítés",
    rovid: "Faiskolában nevelt gyepszőnyeg, karakteres növénytársítás.",
    leiras:
      "A gyepszőnyeget faiskolában, több hónapig professzionális körülmények között nevelik: teljesen gyommentes, tömött szerkezetű, 90 százalékban begyökeresedett gyep kerül a helyére. A növénytelepítést a kert vázát adó örökzöldekkel kezdjük, ezek köré rendezzük a cserjéket és az évelőket. Kevesebb, de karakteres fajjal tervezünk, hogy a kert ne legyen túlzsúfolt.",
    pontok: [
      "Gyepszőnyeg gyepindító trágyázással, vakondháló terítéssel",
      "Örökzöld váz a takaráshoz, lombhullató cserje a nyári terekhez",
      "Télen is mutatós díszfüvek és évelők, hogy ne csak nyáron éljen",
    ],
    kep: "/munkak/kertepites-friss-gyep-tujasor.jpg",
    kepAlt: "Frissen fektetett gyepszőnyeg tujasorral és térkő sétánnyal",
    arTol: "1 800 Ft-tól/m²",
  },
  {
    slug: "tavak-csobogok",
    cim: "Kerti tavak, csobogók",
    rovid: "Ültetőpaddal, szigeteléssel, rejtett gépészettel.",
    leiras:
      "A tó ásásakor már a végleges formát és a mélységet alakítjuk ki, ültetőpadokkal a vízi növényeknek. A nagyobb sziklák elhelyezésével áll össze a tó karakterisztikája, a kábelek és a szivattyú ekkor kerülnek a helyükre. A csobogóknál a vizet lapos kövek hasadékából vezetjük ki, a szivattyúnak pedig rejtett, de karbantartható helyet keresünk.",
    pontok: [
      "Szigetelés geotextíliával és tófóliával, rejtett szivattyúaknával",
      "Vízi növények, amelyek a tó vizét is tisztán tartják",
      "Hangulatvilágítás, majd a halak betelepítése a biológiai egyensúly után",
    ],
    kep: "/munkak/to-koszikla-vizeses.jpg",
    kepAlt: "Kerti tó kősziklás vízeséssel, nádassal és fakerítéssel",
    arTol: "32 000 Ft-tól/m² vízfelület",
  },
];

/*
  How the job runs, start to finish.

  Forrás: a cég saját kertépítés- és tóépítés-oldalának lépéssorozata.
*/
export const folyamat = [
  {
    cim: "Helyszíni felmérés",
    leiras:
      "Végigjárjuk a telket, felmérjük a lejtéseket, a talajt és a vízvételi pontot, és megbeszéljük, milyen kertben szeretne élni.",
    ido: "0. nap",
  },
  {
    cim: "Terv és tételes árajánlat",
    leiras:
      "Megkapja a növénykiültetési tervet és a méterre bontott árajánlatot, munkanemenként külön sorokban.",
    ido: "Felmérés után",
  },
  {
    cim: "Tereprendezés, gépi földmunka",
    leiras:
      "A réginek mennie kell: elhordjuk a felesleget, kialakítjuk a szinteket, és előkészítjük a talajt a burkolatnak és az öntözésnek.",
    ido: "1. hét",
  },
  {
    cim: "Öntözőrendszer, burkolatok, szegélyek",
    leiras:
      "Az öntözőcső és a kábel megy be először, utána a térkő, a folyóka és az ágyásszegélyek, hogy semmit ne kelljen visszabontani.",
    ido: "2. hét",
  },
  {
    cim: "Gyep, növények, vízfelület",
    leiras:
      "Jön a gyepszőnyeg, a növénytelepítés, végül a tó vagy a csobogó. Az öntözési képet a kész kertre hangoljuk be.",
    ido: "3. hét",
  },
  {
    cim: "Átadás és karbantartás",
    leiras:
      "Megépítettük, karbantartjuk: tavaszi formába hozás, metszés, gyepszellőztetés és az öntözőrendszer szezonális karbantartása.",
    ido: "Átadás után",
  },
] as const;

/*
  A tényleges kérdések, amik miatt valaki nem hív fel egy kertépítőt.
  Az első az árról szól, mert a konkurencia ott is csak "egyedi árajánlatot" ír.
*/
export const gyik = [
  {
    kerdes: "Mennyibe kerül egy kert kialakítása?",
    valasz:
      "A területtől és a munkanemek számától függ. Publikus 2026-os piaci árakkal számolva a tereprendezés 1 700 Ft/m² körül, az automata öntözőrendszer 1 250 Ft/m² körül, a gyepszőnyeg fektetése 1 800 Ft/m² körül indul, a kerti tó pedig 32 000 Ft/m² vízfelülettől. Egy 300 m²-es kert tereprendezéssel, öntözéssel és gyepszőnyeggel így nagyságrendileg 1,4 millió Ft-nál kezdődik. Az árkalkulátorral percek alatt kap saját becslést, a pontos ár pedig a díjmentes helyszíni felmérés után derül ki.",
  },
  {
    kerdes: "Mennyi idő alatt kapok árajánlatot?",
    valasz:
      "A helyszíni felmérés után tételes, munkanemekre bontott ajánlatot küldünk, amiben minden sor mellett ott a mennyiség és az egységár. Így össze tudja hasonlítani más ajánlatokkal is.",
  },
  {
    kerdes: "Meddig tart egy átlagos kertépítés?",
    valasz:
      "Egy családi ház kertje tereprendezéssel, öntözéssel, burkolattal és gyepszőnyeggel jellemzően két-három hét. Tó vagy csobogó esetén ehhez jön a víz biológiai beállása, ami néhány hét, a halak csak ez után kerülhetnek be.",
  },
  {
    kerdes: "Meglévő kertbe is beépíthető az öntözőrendszer?",
    valasz:
      "Igen, egy kényelmes öntözőrendszer egy már létező kertbe is beépíthető. Ilyenkor a nyomvonalat a meglévő ágyások és burkolatok köré tervezzük, hogy a lehető legkevesebb bontással megússzuk.",
  },
  {
    kerdes: "Az öntözőrendszert télre le kell zárni?",
    valasz:
      "Igen, ősszel a rendszert víztelenteni kell, tavasszal pedig újraindítani és a szórófejeket beszabályozni. Ezt vállaljuk szezonális karbantartásként, alkalmanként 12 500 Ft körüli díjért.",
  },
  {
    kerdes: "Csak kertépítést vállalnak, vagy karbantartást is?",
    valasz:
      "Mindkettőt. A kert tavaszi formába hozásán és a metszésen kívül elvégezzük a gyepszellőztetést, az éves növényvédelmi munkákat és az öntözőrendszer karbantartását is.",
  },
  {
    kerdes: "Családi házon kívül mást is vállalnak?",
    valasz:
      "Igen. Évek óta foglalkozunk közterületek, települések, intézmények, üzemek, irodaházak és bevásárlóközpontok parkosításával, valamint sportpályák füvesítésével és öntözéstechnikájával. Lakóparkoknál teljes körű parkosítást adunk: tereprendezés, öntözőrendszer, térkövezés, dísztó, növényültetés, fásítás és füvesítés egyaránt.",
  },
  {
    kerdes: "Milyen stílusú kertet lehet kérni?",
    valasz:
      "Romantikusat nagy fejű rózsákkal és kovácsoltvas kerti bútorokkal, modernet szigorúan geometrikus vonalvezetéssel és formára nyírt növényekkel, vagy természetközelit, ahol minden sarok rejt valami felfedeznivalót. A növénytelepítési tervet ehhez igazítjuk.",
  },
] as const;
