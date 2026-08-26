/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 1/5.  Garden Center — kertépítés
  ════════════════════════════════════════════════════════════════════════════

  Forrás minden értékhez:
    · garden-center.hu/ (telefon, e-mail, szolgáltatások)
    · garden-center.hu/about/ ("Több, mint 10 éve…", Bartha Aurél, Bartha Péter)
    · garden-center.hu/contact-us/ (kapcsolattartók)

  A cég publikus felületein NEM szerepel székhely, adószám, cégjegyzékszám,
  nyitvatartás és munkaterület. Ezek alább TODO-val vannak jelölve — a
  bemutatón ezek a kérdések.
*/

export const kontakt = {
  /** Contact person. Appears on the contact page. */
  nev: "Bartha Aurél kertészmérnök",
  /** Legal name exactly as in the cégjegyzék. Navbar, footer, contact card. */
  ceg: "Garden Center",
  /** The trade, two words. Sits under the wordmark and in the hero eyebrow. */
  szakma: "Kertépítés · Öntözéstechnika",

  /** Display form — formatted, with spaces. */
  telefon: "+36 70 366 0629",
  /** The link. No spaces, ever. */
  telefonHref: "tel:+36703660629",
  email: "gardencenter@gardencenter.hu",
  emailHref: "mailto:gardencenter@gardencenter.hu",

  /* Üres string = a mező sehol nem jelenik meg (footer, kapcsolat, JSON-LD).
     Inkább hiányozzon, mint hogy kitalált legyen. */
  /** Székhely. */
  // TODO(ügyfél): a székhely sehol nem szerepel a jelenlegi oldalon — bekérni
  cim: "",
  /** Town only — used in the hero eyebrow next to the founding year. */
  // TODO(ügyfél): melyik település a bázis? A hero eyebrow ezt írja ki.
  varos: "Magyarország",
  /* Cégadatok are the trust signal in this market — do not omit them. */
  // TODO(ügyfél): adószám és cégjegyzékszám / nyilvántartási szám bekérése
  adoszam: "",
  cegjegyzekszam: "",

  // TODO(ügyfél): nyitvatartás megerősítése
  nyitvatartas: "Hétköznap 8:00–17:00",
  /** Named counties — bare county names; the JSON-LD appends " megye". */
  // TODO(ügyfél): a tényleges munkaterület bekérése — addig üres, a hero
  // "Munkaterületünk" sávja és a footer megye-sora ilyenkor nem jelenik meg.
  megyek: [] as readonly string[],

  /** Numbers, not strings — the hero counter animates `tapasztalatEv`. */
  /* A "Több, mint 10 éve" mondat 2020-as oldalszövegből származik, ezért az
     alapítás legkésőbb 2010. A számláló innen indul, felfelé nem kerekítve. */
  alapitas: 2010,
  tapasztalatEv: 15,
} as const;

/*
  The four hero trust stats.

  Csak olyan érték szerepel, ami visszavezethető a cég saját szövegére.
  Nincs kitalált ügyfélszám, nincs kitalált garanciaidő.
*/
export const bizalom = [
  { ertek: "10+", cimke: "éve kertépítéssel" },
  { ertek: "2 fő", cimke: "diplomás szakember" },
  { ertek: "Saját", cimke: "géppark" },
  { ertek: "Ingyenes", cimke: "helyszíni felmérés" },
] as const;

/*
  A problémabeat. Amit a megrendelő valóban megél, ha rosszul választ
  kivitelezőt. Konkrét, nem riogat.
*/
export const kockazatok = [
  {
    cim: "A kert szép lesz, aztán kisül",
    leiras:
      "Az ültetés utáni első nyár dönt el mindent. Öntözőrendszer nélkül, vagy rosszul beállított szórásképpel a frissen telepített gyep és a sövény egy hőhullám alatt elmegy, az anyagköltség pedig már ki van fizetve.",
  },
  {
    cim: "Utólag kell felszedni, amit már leraktak",
    leiras:
      "Ha a térkő és a gyep előbb készül el, mint az öntözőcső és a kábelezés, a nyomvonalat vissza kell bontani. A sorrend nem stílus kérdése: rossz sorrendben kétszer fizeti ki ugyanazt a méteres szakaszt.",
  },
  {
    cim: "Az átadás után nincs kihez fordulni",
    leiras:
      "Egy kert nem készül el az átadással: metszeni, gyepszellőztetni, a szórófejeket télre víztelenteni kell. Aki nem vállalja a karbantartást, annak az átadás a végállomás, Önnek viszont onnan indul a következő tíz év.",
  },
] as const;

/*
  A válaszok — sorrendben az egyes kockázatokra.
*/
export const igeretek = [
  {
    cim: "Előbb a víz, utána a növény",
    leiras:
      "Minden kertnél az öntözőrendszer megy be először, körökre osztva, a különböző vízigényű ágyásokhoz külön szabályozva. A telepítés után finomhangoljuk az öntözési képet, hogy egyetlen sarok se maradjon ki.",
  },
  {
    cim: "Egy csapat, egy ütemterv",
    leiras:
      "Tereprendezés, öntözés, térburkolás, gyepszőnyeg, növénytelepítés és tóépítés ugyanattól a csapattól, egy sorrendben végigvezetve. Nem kell alvállalkozókat összehangolnia, és nem kell kétszer megbontani a kész felületet.",
  },
  {
    cim: "Megépítettük, karbantartjuk",
    leiras:
      "Vállaljuk a kert tavaszi formába hozását, a metszést, a gyepszellőztetést, az éves növényvédelmi munkákat és az öntözőrendszer karbantartását is. Ugyanaz a csapat jön vissza, amelyik megépítette.",
  },
] as const;
