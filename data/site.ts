/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 2/5.  Domain, SEO, navigation.
  ════════════════════════════════════════════════════════════════════════════
*/

export const site = {
  /** Drives metadataBase, sitemap.xml and robots.txt. Set it early. */
  domain: "https://garden-center.hu",
  /** Short name — used in the per-page title template. */
  nev: "Garden Center",
  /** Title tag. Names the trade AND the place. Under ~60 characters. */
  // TODO(ügyfél): a település/megye beírása ide a legerősebb SEO-lépés
  cim: "Kertépítés és öntözőrendszer | Garden Center",
  /** Meta description. Under ~155 characters, ends on a call to action. */
  leiras:
    "Kertépítés, öntözőrendszerek, kerti tavak és csobogók tíz éve, saját gépparkkal. Tereprendezéstől a kész gyepszőnyegig egy csapat. Kérjen díjmentes felmérést!",
  kulcsszavak: [
    "kertépítés",
    "öntözőrendszer telepítés",
    "kerti tó építés",
    "csobogó építés",
    "gyepszőnyeg telepítés",
    "térburkolás kertben",
    "parkosítás",
    "kertápolás",
  ],
  /*
    schema.org type. `LandscapingBusiness` a schema.org LocalBusiness fája alatt
    a kertépítés pontos típusa — pontosabb, mint a generikus fallback.
  */
  schemaType: "LandscapingBusiness",
} as const;

/* Keep to 4–5 entries. More than that and nothing gets clicked. */
export const menu = [
  { cimke: "Szolgáltatások", href: "/szolgaltatasok" },
  { cimke: "Munkáink", href: "/galeria" },
  { cimke: "Árkalkulátor", href: "/arkalkulator" },
  { cimke: "Kapcsolat", href: "/kapcsolat" },
] as const;
