# Style lock — Garden Center

Örökölve: `../_TEMPLATE/.tastemaker/style-lock.md` ("Munkaterület" koncepció).
A struktúra, a tipográfia, a mozgás és a rácsok VÁLTOZATLANOK. Egyetlen dolog
tér el: az akcentus-család, a cég saját levélmárkájából mintavételezve.

## Miért maradt a "Munkaterület" koncepció

A kertépítés kültéri kivitelezői szakma: tereprendezés, gépi földmunka,
térburkolás, öntözőcső-fektetés, tóépítés. Ugyanaz a bizalmi kérdés dönt,
mint a tetőfedésnél ("mit néz ki a kész munka, és nem hagynak-e félbe"), és
ugyanaz a válasz működik: sötét szerkezeti keret, rá kifeszített munkafotók,
egyetlen akcentus ott, ahol cselekedni kell. A cégnek 100+ saját munkafotója
van, tehát a kontaktlap az első képernyőn valódi anyagból dolgozik.

Az ink `#12100E` meleg, barnás fekete: itt nem hoarding, hanem termőföld.
A csere ettől nem hexcsere lett, hanem jelentésváltás azonos szerkezeten.

## Akcentus — mintavétel

`logoKics-1.png` levélcsokra: árnyékzöld `#308040`, középzöld `#409040`,
csúcsfény `#80C040`–`#A0D040`. A háromsávos kontraktot ehhez igazítottuk.

Steel: a sablon acélkékje **vízkékre** hangolva. A cég munkájának fele víz
(kerti tó, csobogó, öntözés), tehát a másodlagos szín nem dekoráció.

| Token | Sablon | Garden Center | Szerep |
|---|---|---|---|
| flare | `#F25C05` | **`#48A026`** | ink feliratú kitöltés |
| flare-bright | `#FF7A2B` | **`#5CB436`** | hover ugyanezekre |
| flare-deep | `#A83D00` | **`#2C6B2E`** | fehér feliratú kitöltés + akcentus-szövegszín világoson |
| steel | `#5E9AC4` | **`#5EA8C4`** | eyebrow / ikon sötéten |
| steel-ink | `#3B6C8F` | **`#2F6E8C`** | link világoson |

Szerkezeti tokenek (ink, ink-raised, paper, surface, line, text, slate, mist)
érintetlenek.

## Kontrasztmátrix — újraszámolva

WCAG 2.x relatív luminancia, `#12100E` ink és `#FFFFFF` paper ellenében.

**Szövegbiztos (≥4.5:1)**
text/paper 17.85 · text/surface 15.97 · slate/paper 7.83 · slate/surface 7.01 ·
mist/ink 7.46 · flare/ink **5.72** · flare-bright/ink **7.27** ·
flare-deep/paper **6.46** · flare-deep/surface **5.78** ·
paper/flare-deep **6.46** · ink/flare **5.72** ·
steel/ink **7.12** · steel-ink/paper **5.63**

**Csak UI (3.0–4.5)** — flare/paper **3.32**

**TILOS**
- `flare` szövegként paper vagy surface felett (3.32) → `flare-deep`
- `steel-ink` ink felett (3.37) → `steel`

A profil sávonként megegyezik a sablonéval (5.70 → 5.72; 7.30 → 7.27;
6.30 → 6.46; 5.64 → 5.78; 5.63 → 5.63), tehát a sablon minden dokumentált
párosítása érvényben marad.

## Amit ezen felül hozzá kellett nyúlni

Nem tervezési változtatás, hanem a sablonban maradt hiba és hiányzó élettartam-kezelés:

1. **Bedrótozott narancs.** Négy komponens `rgba(242,92,5,…)` literált használt
   token helyett (`Hero`, `PageHero`, `CtaClose`, `PillButton` hover-árnyék).
   Ezek narancs maradtak volna a zöld oldalon. Átírva `rgba(72,160,38,…)`-ra.
   *Ezt a sablonban is javítani kell, különben minden újraszínezés örökli.*
2. **Rendszerkék jelölőnégyzet.** A böngésző alapértelmezett `accent-color`-ja
   a kalkulátorban a legláthatóbb palettatörés volt. Beállítva
   `flare-deep`-re, unlayered szabályként (mint a fókuszgyűrű).
3. **Tapintható méret 44px alatt.** Galéria-szűrőgombok 38px, kalkulátor
   "Kell" kapcsolók 20px, űrlapmezők 42px, kapcsolat-oldali telefon/e-mail
   link 20px. Mind `min-h-11`-re emelve. A sablon saját checklistje kéri.
4. **Hiányzó cégadatok kezelése.** Az adószám / cégjegyzékszám / székhely /
   megyék üresen "Adószám:" feliratot rendereltek érték nélkül. Most üres
   értéknél a sor, a blokk, illetve a hero munkaterület-sávja nem jelenik meg,
   és a JSON-LD sem ad ki üres mezőt.

## Logó

Az eredeti raszter jel (fényes 3D-s gradiens levelek + talpas kalligrafikus
felirat) nem fér meg a 2px-es sarokkal és a Bricolage Grotesque-kel. A motívum
maradt: három levél, laposra és geometrikusra átírva, egyetlen akcentusszínben,
`components/Navbar.tsx`-ben inline SVG-ként. Ugyanez a jel a favicon
(`app/icon.svg`).
// TODO(ügyfél): ha van vektoros logójuk, az kerül a helyére.
