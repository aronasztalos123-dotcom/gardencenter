/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 4/5.  Photography.
  ════════════════════════════════════════════════════════════════════════════

  Minden kép a Garden Center saját munkafotója, a garden-center.hu galériáiból
  (wp-content/uploads/2020/09 és 2020/11), 1800px szélességre optimalizálva.

  Amit szándékosan NEM hoztunk át: a cég oldalán "Kertötletek" / "Ötlettár"
  címmel szereplő japánkert- és inspirációs fotók (gallery119–127,
  csobogoGallery105/110, valamint a 2020/11 alatti 1–23.jpg sorozat).
  Azok nem a cég kivitelezései, referenciaként megjelenítve félrevezetők
  lennének.

  A képaláírások azt írják le, ami a fotón látszik. Helyszínt egyik sem nevez
  meg, mert a cég publikus felületein nincs hozzárendelve település.
  // TODO(ügyfél): ha megvan, melyik munka hol készült, a képaláírásokba
  //   bekerülhet a település — ez a galéria legerősebb SEO-tartaléka.
*/

export type Kategoria = "kertepites" | "tavak" | "csobogok" | "ontozes";

export const kategoriaCimkek: Record<Kategoria, string> = {
  kertepites: "Kertépítés",
  tavak: "Kerti tavak",
  csobogok: "Csobogók",
  ontozes: "Öntözés",
};

export interface GaleriaElem {
  id: string;
  /** Lightbox caption. Say what the job was and where. */
  cimke: string;
  kategoria: Kategoria;
  /** e.g. "/munkak/munka-01.jpg". Undefined → labelled placeholder. */
  src?: string;
  alt?: string;
  /** The five strongest shots — these fill the hero contact sheet. */
  kiemelt?: boolean;
}

export const galeriaElemek: GaleriaElem[] = [
  /* ── Az első öt a kezdőlap galéria-előnézetébe kerül: szándékosan
     mind a négy munkanemet lefedi, hogy ne egyetlen szolgáltatás
     rácsának tűnjön. ─────────────────────────────────────────────── */
  {
    id: "csobogo-sziklafal",
    cimke: "Sziklafalas csobogó a tó felett",
    kategoria: "csobogok",
    src: "/munkak/csobogo-sziklafal-to.jpg",
    alt: "Nagy terméskövekből rakott csobogó, alatta kerti tóval és kavicsos parttal",
  },
  {
    id: "kert-agyasok-gyep",
    cimke: "Évelő ágyások gyepbe vágva",
    kategoria: "kertepites",
    src: "/munkak/kertepites-agyasok-gyep.jpg",
    alt: "Íves évelő ágyások nyírt gyepbe vágva, díszfüvekkel és cserjékkel",
  },
  {
    id: "to-fasteg",
    cimke: "Kerti tó fastéggel és kősziklás vízeséssel",
    kategoria: "tavak",
    src: "/munkak/to-fasteg-koszikla.jpg",
    alt: "Nagyobb kerti tó fából épült stéggel, mögötte terméskövekből rakott vízesés",
  },
  {
    id: "ont-arokasas",
    cimke: "Öntözőárok ásása meglévő kertben",
    kategoria: "ontozes",
    src: "/munkak/ontozes-arokasas-kertben.jpg",
    alt: "Kiásott öntözőárok egy már beültetett kertben, a térkő sétány mellett",
  },
  {
    id: "kert-kerti-pavilon",
    cimke: "Zsindelyes pavilon futónövényes pergolával",
    kategoria: "kertepites",
    src: "/munkak/kertepites-kerti-pavilon.jpg",
    alt: "Zsindelytetős fa kerti pavilon asztallal, mellette futónövénnyel befuttatott pergola",
  },
  {
    id: "to-koi",
    cimke: "Koi pontyok a beállt tóban",
    kategoria: "tavak",
    src: "/munkak/to-koi-pontyok.jpg",
    alt: "Koi pontyok úsznak a tiszta vízben tavirózsalevelek között",
  },
  {
    id: "kert-friss-gyep",
    cimke: "Gyepszőnyeg és tujasor egy új ház kertjében",
    kategoria: "kertepites",
    src: "/munkak/kertepites-friss-gyep-tujasor.jpg",
    alt: "Frissen fektetett gyepszőnyeg, tujasor és térkő sétány egy új építésű ház kertjében",
  },
  {
    id: "kert-ives-setany",
    cimke: "Íves térkő sétány, mulcsozott ágyásokkal",
    kategoria: "kertepites",
    src: "/munkak/kertepites-ives-setany.jpg",
    alt: "Két íves térkő sétány között mulcsozott ágyások, frissen telepített cserjékkel és gyeppel",
    kiemelt: true,
  },
  {
    id: "kert-buxus-terko",
    cimke: "Buxusgömbök fehér kaviccsal, térkő szegéllyel",
    kategoria: "kertepites",
    src: "/munkak/kertepites-buxus-terko.jpg",
    alt: "Formára nyírt buxusgömbök fehér zúzalékos ágyásban, íves térkő szegéllyel",
    kiemelt: true,
  },
  {
    id: "kert-pavilon-gyep",
    cimke: "Fa kerti pavilon, gyeppel és örökzöld vázzal",
    kategoria: "kertepites",
    src: "/munkak/kertepites-pavilon-gyep.jpg",
    alt: "Faszerkezetes kerti pavilon nyírt gyepen, örökzöld cserjékkel körbeültetve",
  },
  {
    id: "kert-tujasor",
    cimke: "Tujasor telekhatár mentén, takarásnak",
    kategoria: "kertepites",
    src: "/munkak/kertepites-tujasor-kerites.jpg",
    alt: "Frissen ültetett tujasor a kerítés mentén, mulcsozott szegélyágyásban",
  },
  {
    id: "kert-sziklaagyas",
    cimke: "Sziklaágyás vörös mulccsal, ház mellett",
    kategoria: "kertepites",
    src: "/munkak/kertepites-sziklaagyas-mulcs.jpg",
    alt: "Ház fala mellett kialakított sziklaágyás vörös mulccsal, sziklákkal és fenyőkkel",
  },
  {
    id: "kert-kavicsagyas",
    cimke: "Kavicsmozaikos ágyás kőszegéllyel",
    kategoria: "kertepites",
    src: "/munkak/kertepites-kavicsagyas.jpg",
    alt: "Fehér kőszegéllyel kirakott, sötét kaviccsal töltött díszágyás gyepbe vágva",
  },
  {
    id: "kert-sziklakert-epul",
    cimke: "Sziklakert és kerti út építés közben",
    kategoria: "kertepites",
    src: "/munkak/kertepites-sziklakert-epul.jpg",
    alt: "Épülő sziklakert és lapkövekből rakott kerti út, még csupasz talajjal",
  },
  {
    id: "kert-fahid",
    cimke: "Vörösre pácolt fahíd a szárazpatak felett",
    kategoria: "kertepites",
    src: "/munkak/kertepites-fahid-patak.jpg",
    alt: "Vörösre pácolt, rácsos korlátú fa kerti híd kavicsos szárazpatak felett",
  },
  {
    id: "noveny-rozsaagyas",
    cimke: "Rózsaágyás kőfal előtt",
    kategoria: "kertepites",
    src: "/munkak/novenyek-rozsaagyas.jpg",
    alt: "Piros rózsákkal beültetett szegélyágyás terméskő fal előtt, gyep mellett",
  },
  {
    id: "noveny-szarazkofal",
    cimke: "Szárazkőfalas emelt ágyás, évelőkkel",
    kategoria: "kertepites",
    src: "/munkak/novenyek-szarazkofal-agyas.jpg",
    alt: "Szárazon rakott mészkőfallal megemelt ágyás, sárga virágú évelőkkel és mulccsal",
  },
  {
    id: "noveny-sziklakert",
    cimke: "Sziklakert törpefenyővel, vörös mulccsal",
    kategoria: "kertepites",
    src: "/munkak/novenyek-sziklakert-fenyo.jpg",
    alt: "Sziklakert törpefenyővel és nagy terméskövekkel, vörös mulcsba ágyazva",
  },
  {
    id: "to-koszikla-vizeses",
    cimke: "Terméskő vízesés a tó felett",
    kategoria: "tavak",
    src: "/munkak/to-koszikla-vizeses.jpg",
    alt: "Rétegesen rakott terméskő vízesés, alatta növényekkel telepített kerti tó",
    kiemelt: true,
  },
  {
    id: "to-kavicsos-part",
    cimke: "Kavicsos partszakasz, ültetőpaddal",
    kategoria: "tavak",
    src: "/munkak/to-kavicsos-partszakasz.jpg",
    alt: "Folyami kaviccsal fedett tópart, a víz szélén vízi növényekkel",
  },
  {
    id: "to-fuzfa",
    cimke: "Szomorúfűz tükröződése a tavon",
    kategoria: "tavak",
    src: "/munkak/to-fuzfa-tukorkep.jpg",
    alt: "Kerti tó tükrén szomorúfűz és örökzöldek tükröződnek, körben kavicsos part",
  },
  {
    id: "to-fahid",
    cimke: "Fahíd átkelő a tó felett",
    kategoria: "tavak",
    src: "/munkak/to-fahid-atkelo.jpg",
    alt: "Korlátos fa átkelő egy kerti tó felett, a parton évelőkkel és cserjékkel",
  },
  {
    id: "to-pavilon-steg",
    cimke: "Tópart pavilonnal és fa stéggel",
    kategoria: "tavak",
    src: "/munkak/to-pavilon-steg.jpg",
    alt: "Kerti tó partján fa pavilon és stég, körben nyírt gyep",
  },
  {
    id: "to-szokokut",
    cimke: "Szökőkút a tóban, cserepes növényekkel",
    kategoria: "tavak",
    src: "/munkak/to-szokokut-cserepek.jpg",
    alt: "Kerti tó vízsugaras szökőkúttal, a parton vörös cserepekben tartott növényekkel",
  },
  {
    id: "to-sziklakert-part",
    cimke: "Sziklakertes tópart, évelőkkel",
    kategoria: "tavak",
    src: "/munkak/to-sziklakert-part.jpg",
    alt: "Terméskövekkel szegélyezett tópart, sziklakerti évelőkkel és fenyőkkel",
  },
  {
    id: "to-kaktusz",
    cimke: "Sziklakert a tóparton, pozsgásokkal",
    kategoria: "tavak",
    src: "/munkak/to-sziklakert-kaktusz.jpg",
    alt: "Tópart menti sziklakert pozsgás növényekkel és formára nyírt örökzöldekkel",
  },
  {
    id: "to-tavirozsa",
    cimke: "Tavirózsás tó fahíddal",
    kategoria: "tavak",
    src: "/munkak/to-fahid-tavirozsa.jpg",
    alt: "Tavirózsákkal telepített kerti tó, fölötte fa átkelővel",
  },
  {
    id: "to-kavicsos-medence",
    cimke: "Kavicsos szegélyű tó, kialakítás után",
    kategoria: "tavak",
    src: "/munkak/to-kavicsos-medence.jpg",
    alt: "Frissen elkészült kerti tó fehér kavicsos szegéllyel és nádassal",
  },
  {
    id: "to-kis-kerti-to",
    cimke: "Kisebb kerti tó terméskő szegéllyel",
    kategoria: "tavak",
    src: "/munkak/to-kis-kerti-to.jpg",
    alt: "Kisebb kerti tó terméskő szegéllyel, körülötte nyírt gyeppel",
  },
  {
    id: "to-uj-to",
    cimke: "Új tómeder, közvetlenül a szigetelés után",
    kategoria: "tavak",
    src: "/munkak/to-epules-alatt-ujto.jpg",
    alt: "Frissen szigetelt és feltöltött tómeder, a parton még cserepes növényekkel",
  },
  {
    id: "csobogo-esti",
    cimke: "Csobogó esti hangulatvilágításban",
    kategoria: "csobogok",
    src: "/munkak/csobogo-esti-vilagitas.jpg",
    alt: "Terméskő csobogó éjszaka, hangulatvilágítással és gyertyákkal a fa teraszon",
    kiemelt: true,
  },
  {
    id: "csobogo-terasz",
    cimke: "Csobogó fa terasz mellett, lapköves úttal",
    kategoria: "csobogok",
    src: "/munkak/csobogo-fastegel-terasz.jpg",
    alt: "Vörösre pácolt fa terasz mellett kialakított csobogó, kerek lapkövekből rakott úttal",
  },
  {
    id: "csobogo-koedeny",
    cimke: "Kőedényes vízfelület kavicságyásban",
    kategoria: "csobogok",
    src: "/munkak/csobogo-koedeny-noveny.jpg",
    alt: "Kőedénybe süllyesztett kis vízfelület vízi növényekkel, kavicságyásban",
  },
  {
    id: "csobogo-szarazkofal",
    cimke: "Szárazkőfalas csobogó, rejtett gépészettel",
    kategoria: "csobogok",
    src: "/munkak/csobogo-szarazkofal.jpg",
    alt: "Rétegesen rakott terméskő csobogó fakerítés előtt, rejtett szivattyúval",
  },
  {
    id: "csobogo-lepcsos",
    cimke: "Lépcsős kőcsobogó, kavicsszegéllyel",
    kategoria: "csobogok",
    src: "/munkak/csobogo-lepcsos-koszikla.jpg",
    alt: "Lépcsőzetesen rakott kőcsobogó fehér kavicsszegéllyel, terméskő fal előtt",
  },
  {
    id: "csobogo-kofal",
    cimke: "Kőfalas vízesés a kert végében",
    kategoria: "csobogok",
    src: "/munkak/csobogo-kofal-vizeses.jpg",
    alt: "Kőfalból kivezetett vízesés a kert végében, alatta vízgyűjtő medencével",
  },
  {
    id: "csobogo-kolapok",
    cimke: "Kőlapos patak, tavirózsákkal",
    kategoria: "csobogok",
    src: "/munkak/csobogo-kolapok-patak.jpg",
    alt: "Lapos kövekből rakott csobogó patak, körülötte kaviccsal és vízi növényekkel",
  },
  {
    id: "csobogo-zold-kerites",
    cimke: "Csobogó zöld kerítés előtt, kavicsos úttal",
    kategoria: "csobogok",
    src: "/munkak/csobogo-koszikla-zold-kerites.jpg",
    alt: "Terméskő csobogó zöldre festett kerítés előtt, fehér kavicsos kerti úttal",
  },
  {
    id: "csobogo-vizjatek",
    cimke: "Kőelemes vízjáték a kertben",
    kategoria: "csobogok",
    src: "/munkak/csobogo-ko-vizjatek.jpg",
    alt: "Nagyobb kőelemekből épített vízjáték a kertben, körülötte örökzöldekkel",
  },
  {
    id: "ont-szorofej-mukodes",
    cimke: "Szórófej beszabályozás után, működés közben",
    kategoria: "ontozes",
    src: "/munkak/ontozes-szorofej-mukodesben.jpg",
    alt: "Kiemelkedő öntöző szórófej működés közben, a vízsugár a frissen elmunkált talajt teríti",
    kiemelt: true,
  },
  {
    id: "ont-szelepsor",
    cimke: "Szelepsor összeállítása telepítés előtt",
    kategoria: "ontozes",
    src: "/munkak/ontozes-szelepsor-osszeallitas.jpg",
    alt: "Előre összeszerelt öntözőszelep-sor a kertben, beépítés előtt lefektetve",
  },
  {
    id: "ont-szelepek",
    cimke: "Szelepek és vízbekötés az aknában",
    kategoria: "ontozes",
    src: "/munkak/ontozes-szelepek-akna.jpg",
    alt: "Öntözőrendszer szelepei és sárgaréz szerelvényei a földbe süllyesztett aknában",
  },
  {
    id: "ont-csofektetes",
    cimke: "Öntözőcsövek fektetése a ház mellett",
    kategoria: "ontozes",
    src: "/munkak/ontozes-csofektetes-haz-mellett.jpg",
    alt: "Kiásott árkokba fektetett öntözőcsövek a ház fala mellett, gyep és kerítés között",
  },
  {
    id: "ont-kavicskor",
    cimke: "Kavicsos díszkör, öntözőcsővel a burkolás előtt",
    kategoria: "ontozes",
    src: "/munkak/ontozes-kavicskor-csovezes.jpg",
    alt: "Kőszegéllyel osztott kavicsos díszkör a kertben, mellette a lefektetett öntözőcsővel",
  },
  {
    id: "ont-vezerlo",
    cimke: "Vezérlőegység a ház falán",
    kategoria: "ontozes",
    src: "/munkak/ontozes-vezerlo-egyseg.jpg",
    alt: "Öntözőrendszer programozható vezérlőegysége védőszekrényben, a ház falán",
  },
  {
    id: "ont-szorofej-terko",
    cimke: "Szórófej térkő mellé süllyesztve",
    kategoria: "ontozes",
    src: "/munkak/ontozes-szorofej-terko.jpg",
    alt: "Térkő burkolat szélére süllyesztett öntöző szórófej működés közben",
  },
  {
    id: "ont-akna-fedel",
    cimke: "Szelepakna zárt fedéllel, kész kertben",
    kategoria: "ontozes",
    src: "/munkak/ontozes-szelepakna-zold-fedel.jpg",
    alt: "Zöld fedelű szelepakna a talajszintbe süllyesztve, csatlakozó öntözőcsövekkel",
  },
];

/** The hero contact sheet takes these. Five is the right number. */
export const kiemeltMunkak = galeriaElemek.filter((e) => e.kiemelt).slice(0, 5);
