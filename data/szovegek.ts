/*
  ════════════════════════════════════════════════════════════════════════════
  SZÖVEGEK — every heading, eyebrow and button label on the site.
  ════════════════════════════════════════════════════════════════════════════

  TWO AUTHORING MARKS work in any `cim` field (they go through <Display>):
    *emphasis*   the run jumps from light 300 to bold 800 inside the line
    |            a hard line break

  A magyar ragozás miatt a címsorokban nincs 14 karakternél hosszabb szó:
  a hero 84px-en 320px-es kijelzőn ennél hosszabb szónál kilógna.
*/

export const szovegek = {
  /* ── Kezdőlap ──────────────────────────────────────────────────────── */
  hero: {
    /* 6 szó. A súlyugrás a második felén: az ígéret a kiemelés, nem a szakma. */
    cim: "Megépítjük a kertet, *amit megálmodott*",
    lede: "Kertépítés, öntözőrendszerek, kerti tavak és csobogók egy csapattól. A tereprendezéstől a kész gyepszőnyegig ugyanaz a géppark és ugyanaz a brigád dolgozik a telken.",
    /* Path under /public/munkak/. A `video` is the scene when present; the
       `foto` stays as its poster and as the still for reduced-motion. */
    foto: "/munkak/to-fuzfa-tukorkep.jpg" as string | undefined,
    /* A saját oldaluk kertfilmje, feketesávok nélkül, varrat nélküli hurokra
       vágva. Szélesvásznú (2.57:1), ezért telefonon a `foto` marad. */
    video: "/munkak/hero-kert.mp4" as string | undefined,
    videoPoster: "/munkak/hero-kert-poster.jpg" as string | undefined,
    ctaElsodleges: "Kiszámolom az árat",
    /* Sits next to the counter in the glass plate. */
    tapasztalatCimke: "kertépítés és öntözéstechnika",
    teruletCimke: "Munkaterületünk",
  },

  /* ── Probléma → válasz ─────────────────────────────────────────────── */
  kockazat: {
    eyebrow: "Mielőtt kivitelezőt választ",
    cim: "Három dolog, amin *elcsúszik* egy kert",
  },

  /* ── Szolgáltatások ────────────────────────────────────────────────── */
  szolgaltatasok: {
    eyebrow: "Amit vállalunk",
    cim: "Négy szakterület,|egy *ütemterv*",
    /* The small link under each service band. */
    linkCimke: "Árat számolok",
  },

  /* ── Folyamat ──────────────────────────────────────────────────────── */
  folyamat: {
    eyebrow: "Így épül egy kert",
    cim: "A felméréstől *az átadásig*",
  },

  /* ── Galéria ───────────────────────────────────────────────────────── */
  galeria: {
    eyebrow: "Referenciák",
    cim: "Minden fotó *saját munka*",
    linkCimke: "Összes munka",
  },

  /* ── GYIK ──────────────────────────────────────────────────────────── */
  gyik: {
    eyebrow: "Gyakori kérdések",
    cim: "Amit a legtöbben *megkérdeznek*",
  },

  /* ── Záró CTA ──────────────────────────────────────────────────────── */
  zaras: {
    cim: "Mutassa meg a telket,|a *többit hozzuk*",
    lede: "A helyszíni felmérés díjmentes. Végigjárjuk a területet, felmérjük a vízvételt és a talajt, és ez alapján kap tételes, méterre bontott árajánlatot.",
    ctaElsodleges: "Kérek felmérést",
    ctaEmail: "E-mail küldése",
  },

  /* ── Aloldalak fejlécei ────────────────────────────────────────────── */
  oldalak: {
    szolgaltatasok: {
      eyebrow: "Szolgáltatások",
      /* Nem ismételheti a Services sávcímét, ami közvetlenül alatta jön. */
      cim: "Amit a telken *elvégzünk*",
      lede: "Tereprendezés, öntözés, gyep és vízfelület, abban a sorrendben, ahogy a munka a telken valóban halad.",
    },
    galeria: {
      eyebrow: "Referenciák",
      cim: "Elkészült *munkáinkból*",
      lede: "Családi házak kertjei, lakóparkok, iskolák és csarnokok parkosítása.",
    },
    arkalkulator: {
      eyebrow: "Árkalkulátor",
      cim: "Mennyibe kerül *a kert*?",
      lede: "Tájékoztató becslés publikus piaci árakból. A pontos ár a díjmentes helyszíni felmérés után derül ki.",
    },
    kapcsolat: {
      eyebrow: "Kapcsolat",
      cim: "Várjuk hívását,|vagy *üzenetét*",
      lede: "Írja meg, mekkora a terület és mit szeretne rajta látni. A többit megbeszéljük a helyszínen.",
    },
  },

  /* ── Lábléc ────────────────────────────────────────────────────────── */
  footer: {
    oldalakCim: "Oldalak",
    // TODO(ügyfél): amint megvan a munkaterület, ez visszaáll "Munkaterület"-re
    //   és a data/kontakt.ts megyek tömbje töltődik fel.
    teruletCim: "Nyitvatartás",
    /* Leave the AronDigital credit unless the client asks otherwise. */
    kredit: "Készítette az AronDigital",
  },
} as const;
