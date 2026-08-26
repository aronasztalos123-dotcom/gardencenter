/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 5/5.  Árkalkulátor.
  ════════════════════════════════════════════════════════════════════════════

  FORRÁSOK — minden alábbi szám publikus, 2026-os magyar árlistából származik.
  Egyik sem becslés és egyik sem a cégtől kapott adat.

    [1] joszaki.hu/arak/kertepites
        Tereprendezés nm 1 400 / 1 700 / 2 000
        Talaj rotálása, előkészítése géppel nm 200 / 300 / 400
        Talaj finom tereprendezése, hengerelése nm 100 / 200 / 200
        Termőföld terítés nm 400 / 500 / 600
        Régi gyep eltávolítása nm 300 / 500 / 600
        Gyepszőnyeg rakása, gyepindító trágyázás nm 1 600 / 1 800 / 2 200
        Vakondháló leterítése, tüskézése nm 100 / 200 / 300
        Ágyás szegélyezés m 1 100 / 2 000 / 3 900
        Szegélyágyás kialakítása nm 4 300 / 4 800 / 5 600
        Támfal építés nm 9 000 / 11 200 / 14 600
        Évelők, egynyári virágok db 300 / 1 500 / 5 700
        Cserje, kisebb örökzöld db 700 / 3 100 / 9 900
        Örökzöld nagyobb cserje, kisebb fa db 3 400 / 3 900 / 4 500
        Nagyobb fa db 6 700 / 12 300 / 16 800

    [2] joszaki.hu/arak/ontozorendszer-telepites
        Esőztetőfejes rendszer telepítése 200 000 / 250 000 / 300 000 Ft / 200 m²
          → 1 000 / 1 250 / 1 500 Ft/m²
        Csepegtetőcsöves rendszer telepítése 250 000 / 275 000 / 350 000 Ft / 300 m²
          → 833 / 917 / 1 167 Ft/m², kerekítve 900 Ft/m²
        Öntözőrendszer karbantartás szezon előtt/után 10 000 / 12 500 / 15 000 Ft/alkalom
        MEGJEGYZÉS: ugyanezen az oldalon szerepel egy "5 000–8 000 Ft/m²" sor is
        (a daibau.hu/arak/ontozorendszer is ezt idézi), ami ellentmond a saját
        rendszer-soraiknak (700–1 800 Ft/m²). Az ellentmondás miatt a
        rendszer-sorokból számolt, alacsonyabb és jobban alátámasztott értéket
        használjuk.

    [3] joszaki.hu/arak/terkovezes
        Alapozás kőzúzalékkal, tömörítés 4 800 – 6 400 Ft/m² → 5 600
        Térkő lerakás, bevágás, fugázás, tömörítés 5 500 – 11 000 Ft/m² → 8 250
        Folyóka beépítés 2 000 – 6 000 Ft/m → 4 000
        Lépcsőépítés 19 500 – 27 000 Ft/db → 23 000
        Gyeprács beépítés 2 500 – 4 500 Ft/m² → 3 500
        A térkő ANYAGÁRA a választott terméktől függ (2 000 – 8 000 Ft/m² között
        szór a beton, műkő és természetes kő), ezért `ar: "sajat"`.

    [4] joszaki.hu/arak/kerti-to-epites
        Kerti tó építése (teljes munka) 32 000 / 35 000 / 42 000 Ft/m²
        Halastó építése (teljes munka) 37 500 Ft/m² → a különbözet 2 500 Ft/m²
        Szűrőrendszer 44 800 / 106 400 / 168 000 Ft
        Kerti tó tisztítása 73 872 / 98 496 / 123 120 Ft

  Minden érték munkadíj + a hozzá tartozó szokásos alapanyag, ÁFA nélkül
  értendő; a végösszeg tájékoztató, a pontos ár a díjmentes helyszíni felmérés
  után derül ki. Ez a keret az összegző panelben is ott van.

  // TODO(ügyfél): a saját egységáraikkal felülírni ezt a táblát, és ha
  //   alanyi adómentesek vagy áfásak, azt is tisztázni az összegzőben.
*/

export type Egyseg = "m2" | "fm" | "db" | "ora";

export const egysegCimke: Record<Egyseg, string> = {
  m2: "m²",
  fm: "fm",
  db: "db",
  ora: "óra",
};

export interface Tetel {
  id: string;
  cimke: string;
  /** One line saying what is included. Shown under the label. */
  sugo?: string;
  /** Ft per unit, or "sajat" when the customer supplies the material price. */
  ar: number | "sajat";
  /** Toggleable items default to `alapbolBe`; non-toggleable always count. */
  kapcsolhato?: boolean;
  alapbolBe?: boolean;
}

export interface Kiegeszito {
  id: string;
  cimke: string;
  egyseg: Egyseg;
  ar: number;
  sugo?: string;
}

export interface Blokk {
  kulcs: string;
  /** "01", "02" — zero-padded, shown as a numeral. */
  sorszam: string;
  cim: string;
  osszefoglalo: string;
  /** What the line items multiply by, e.g. "Tetőfelület". */
  teruletCimke: string;
  teruletSugo?: string;
  alapbolBe?: boolean;
  tetelek: Tetel[];
  kiegeszitok: Kiegeszito[];
}

export const kalkulatorBevezeto = {
  cim: "Állítsa össze a kertet",
  leiras:
    "Kapcsolja be azokat a munkanemeket, amikre szüksége van, és írja be a hozzájuk tartozó területet. Az egységárak a joszaki.hu 2026-os, nyilvános kertépítés-, öntözőrendszer-, térkövezés- és kerti tó-árlistáiból származnak, ÁFA nélkül.",
} as const;

export const blokkok: Blokk[] = [
  {
    kulcs: "tereprendezes",
    sorszam: "01",
    cim: "Tereprendezés, talaj-előkészítés",
    osszefoglalo:
      "Szintezés, talajlazítás és hengerlés. Ezzel indul minden kert, még az öntözés előtt.",
    teruletCimke: "Rendezendő terület",
    teruletSugo:
      "A teljes kertterület, amin a gép dolgozik. Épület és burkolat nélkül.",
    alapbolBe: true,
    tetelek: [
      {
        id: "ter-t1",
        cimke: "Gépi tereprendezés, szintezés",
        sugo: "Felesleg elhordása, lejtések kialakítása.",
        ar: 1700,
      },
      {
        id: "ter-t2",
        cimke: "Talaj rotálása, lazítása géppel",
        sugo: "A tömörödött talaj átforgatása ültetés előtt.",
        ar: 300,
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "ter-t3",
        cimke: "Finom elmunkálás, hengerlés",
        sugo: "A gyepszőnyeg alá sík, tömör felület kell.",
        ar: 200,
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "ter-t4",
        cimke: "Termőföld terítése",
        sugo: "Szegény vagy építkezés után visszamaradt talajnál.",
        ar: 500,
        kapcsolhato: true,
        alapbolBe: false,
      },
      {
        id: "ter-t5",
        cimke: "Régi gyep eltávolítása",
        sugo: "Meglévő kert átépítésénél.",
        ar: 500,
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "ter-k1",
        cimke: "Ágyásszegély kialakítása",
        egyseg: "fm",
        ar: 2000,
        sugo: "Futóméterben, az ágyások kerülete mentén.",
      },
      {
        id: "ter-k2",
        cimke: "Támfal építése",
        egyseg: "m2",
        ar: 11200,
        sugo: "Lejtős telken, szintkülönbség megfogására.",
      },
    ],
  },
  {
    kulcs: "ontozes",
    sorszam: "02",
    cim: "Automata öntözőrendszer",
    osszefoglalo:
      "Körökre osztva, esőztetőfejekkel. A burkolat és a gyep előtt megy be, hogy semmit ne kelljen visszabontani.",
    teruletCimke: "Öntözni kívánt terület",
    teruletSugo: "A gyep és az ágyások együttes területe.",
    alapbolBe: true,
    tetelek: [
      {
        id: "ont-t1",
        cimke: "Esőztetőfejes rendszer, anyaggal",
        sugo: "Cső, szórófejek, szelepek, vezérlés és beszabályozás.",
        ar: 1250,
      },
      {
        id: "ont-t2",
        cimke: "Csepegtető ág az ágyásokhoz",
        sugo: "Sűrűn beültetett, ágyásdomináns kertekhez.",
        ar: 900,
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "ont-k1",
        cimke: "Szezonális karbantartás (1 alkalom)",
        egyseg: "db",
        ar: 12500,
        sugo: "Tavaszi indítás vagy őszi víztelenítés.",
      },
    ],
  },
  {
    kulcs: "gyep",
    sorszam: "03",
    cim: "Gyepszőnyeg, növénytelepítés",
    osszefoglalo:
      "Faiskolában nevelt gyepszőnyeg, gyepindító trágyázással. A növények darabra jönnek hozzá.",
    teruletCimke: "Gyepfelület",
    teruletSugo: "Csak a füvesítendő rész, ágyások és burkolat nélkül.",
    alapbolBe: true,
    tetelek: [
      {
        id: "gyep-t1",
        cimke: "Gyepszőnyeg fektetése, trágyázással",
        sugo: "Gyommentes, 90%-ban begyökeresedett gyep.",
        ar: 1800,
      },
      {
        id: "gyep-t2",
        cimke: "Vakondháló terítése, tüskézése",
        sugo: "A gyep alá, ahol a vakond visszatérő gond.",
        ar: 200,
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "gyep-k1",
        cimke: "Szegélyágyás kialakítása",
        egyseg: "m2",
        ar: 4800,
        sugo: "Ágyás négyzetmétere, talajcserével és mulcsozással.",
      },
      {
        id: "gyep-k2",
        cimke: "Évelők, egynyári virágok",
        egyseg: "db",
        ar: 1500,
        sugo: "Növénnyel együtt, ültetve.",
      },
      {
        id: "gyep-k3",
        cimke: "Cserje, kisebb örökzöld",
        egyseg: "db",
        ar: 3100,
        sugo: "Növénnyel együtt, ültetve.",
      },
      {
        id: "gyep-k4",
        cimke: "Nagyobb örökzöld, kisebb fa",
        egyseg: "db",
        ar: 3900,
        sugo: "A kert vázát adó növények.",
      },
      {
        id: "gyep-k5",
        cimke: "Nagyobb fa telepítése",
        egyseg: "db",
        ar: 12300,
        sugo: "Kiültetve, karózva, beöntözve.",
      },
    ],
  },
  {
    kulcs: "terburkolas",
    sorszam: "04",
    cim: "Térburkolás",
    osszefoglalo:
      "Sétányok, terek, kocsibeálló. Kőzúzalékos alappal, fugázva, tömörítve.",
    teruletCimke: "Burkolandó felület",
    teruletSugo: "Sétányok, terasz és kocsibeálló együtt.",
    alapbolBe: false,
    tetelek: [
      {
        id: "burk-t1",
        cimke: "Alapozás kőzúzalékkal, tömörítés",
        sugo: "Tükörkészítés, zúzalékterítés, vibrálás.",
        ar: 5600,
      },
      {
        id: "burk-t2",
        cimke: "Térkő lerakása, bevágás, fugázás",
        sugo: "Munkadíj, a térkő anyagára nélkül.",
        ar: 8250,
      },
      {
        id: "burk-t3",
        cimke: "Térkő anyagára",
        sugo: "A választott terméktől függ: beton 2 000, műkő 3 500, természetes kő 5 000 Ft/m² körül.",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: true,
      },
    ],
    kiegeszitok: [
      {
        id: "burk-k1",
        cimke: "Folyóka beépítése",
        egyseg: "fm",
        ar: 4000,
        sugo: "Ahol a burkolatról el kell vezetni a csapadékot.",
      },
      {
        id: "burk-k2",
        cimke: "Kerti lépcsőfok építése",
        egyseg: "db",
        ar: 23000,
        sugo: "Fokonként, szintkülönbség áthidalására.",
      },
      {
        id: "burk-k3",
        cimke: "Gyeprács beépítése",
        egyseg: "m2",
        ar: 3500,
        sugo: "Kocsibeállóhoz, ahol a gyep megmaradna.",
      },
    ],
  },
  {
    kulcs: "kerti-to",
    sorszam: "05",
    cim: "Kerti tó",
    osszefoglalo:
      "Földmunka, ültetőpadok, geotextília és tófólia, rejtett szivattyúaknával.",
    teruletCimke: "Tervezett vízfelület",
    teruletSugo: "A víztükör területe négyzetméterben, nem a tó térfogata.",
    alapbolBe: false,
    tetelek: [
      {
        id: "to-t1",
        cimke: "Tó kivitelezése, szigeteléssel",
        sugo: "Ásás, formakialakítás, geotextília, fólia, gépészet.",
        ar: 35000,
      },
      {
        id: "to-t2",
        cimke: "Halastó kialakítás, nagyobb mélységgel",
        sugo: "A halastó és a dísztó közötti különbözet.",
        ar: 2500,
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "to-k1",
        cimke: "Szűrőrendszer halállományhoz",
        egyseg: "db",
        ar: 106400,
        sugo: "Nagyobb halállomány esetén szükséges.",
      },
      {
        id: "to-k2",
        cimke: "Tótisztítás (1 alkalom)",
        egyseg: "db",
        ar: 98500,
        sugo: "Szezonális karbantartás, vízcserével.",
      },
    ],
  },
];
