# Garden Center — kertépítés

A [garden-center.hu](https://garden-center.hu/) újraépítése az AronDigital
demo-sablonból ("Munkaterület"), a cég saját tartalmával és saját fotóival.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

---

## Mi az egy mondatos érv a jelenlegi oldal ellen

A mostani oldalon 100+ saját munkafotó van, de mindegyik egy WordPress-galéria
belsejében ül, és a látogató sosem lát árat. Itt öt munka az első képernyőn van,
a négy szakterület mellett ott a `-tól` ár, és az árkalkulátorral két perc alatt
megkapja a saját becslését, mielőtt bárkit fel kellene hívnia.

## Ami a régi oldalról átjött

| | |
|---|---|
| Szövegek | A cég saját mondatai a kezdőlapról, a Rólunk-, a kertépítés-, tó-, csobogó-, öntözés- és növények-oldalról. Semmi nincs kitalálva. |
| Fotók | 46 db saját munkafotó, 1800px-re optimalizálva (`public/munkak/`) |
| Adatok | Telefon, e-mail, két kapcsolattartó, "több mint 10 éve" |
| Sorrend | A szolgáltatások a cég saját kertépítés-oldalának lépéssorrendjét követik: tereprendezés → öntözés → gyep és növény → vízfelület |

**Ami szándékosan NEM jött át:** a régi oldal "Kertötletek" és "Ötlettár"
blokkjaiban szereplő japánkert- és inspirációs fotók. Azok nem a cég munkái,
referenciaként megjelenítve félrevezetők lennének. Részletek:
`data/galeria.ts` fejléce.

## Árak

Az árkalkulátor és a `-tól` árak publikus 2026-os magyar árlistákból származnak
(joszaki.hu kertépítés / öntözőrendszer-telepítés / térkövezés / kerti tó
építés), tételesen kicitálva a `data/kalkulator.ts` fejlécében. Egyetlen szám
sem a cégtől való és egyetlen szám sem becslés.

Ellenőrzött számolás: 300 m² tereprendezés (1 700 + 300 + 200) + 300 m² öntözés
(1 250) + 300 m² gyepszőnyeg (1 800) = **1 575 000 Ft**.

**A bemutató után ezt a táblát a cég saját egységáraira kell cserélni.**

---

## Nyitott kérdések az ügyfél felé

Ezek egyike sem szerepel a cég publikus felületein, ezért egyik sincs kitalálva.
A kódban `// TODO(ügyfél)` jelöli mindet.

1. **Hol van a székhely, és melyik település a bázis?**
   Ez a legdrágább hiányzó adat: a hero eyebrow most `MAGYARORSZÁG`-ot ír
   `2010 ÓTA` mellé, a `<title>` sem tud helyet nevezni, és a JSON-LD sem ad
   címet. Egy településnév a legerősebb egyetlen SEO-lépés az oldalon.
   → `data/kontakt.ts` (`varos`, `cim`), `data/site.ts` (`cim`)
2. **Mekkora a munkaterület (megyék)?**
   Amíg üres, a hero "Munkaterületünk" sávja és a lábléc megye-sora nem jelenik
   meg, a lábléc harmadik oszlopa pedig `Nyitvatartás` címet visel.
   → `data/kontakt.ts` (`megyek`), `data/szovegek.ts` (`footer.teruletCim`)
3. **Adószám és cégjegyzékszám / nyilvántartási szám.**
   Ebben a szakmában ez bizalmi jel. Amíg üres, a blokk sem a láblécben, sem a
   kapcsolat-oldalon nem jelenik meg. → `data/kontakt.ts`
4. **Nyitvatartás.** Jelenleg `Hétköznap 8:00–17:00`, megerősítendő.
5. **Alapítás éve.** A "Több, mint 10 éve" mondat egy 2020-as oldalszövegből
   van, ezért a számláló 2010-ből indul (15 év). Pontosítandó.
6. **Van-e vektoros logójuk?** A navbar jele most a három levél újrarajzolva,
   laposan, egy színben. → `components/Navbar.tsx`, `app/icon.svg`
7. **Melyik munka hol készült?** A képaláírásokba beírt település a galéria
   legerősebb SEO-tartaléka. → `data/galeria.ts`
8. **Alanyi adómentes vagy áfás?** A kalkulátor most ÁFA nélkül számol.

## Amit a sablonon javítani kellett

Ezek nem ehhez az ügyfélhez kötődnek, hanem a `_TEMPLATE/starter`-ben maradt
hibák — érdemes ott is átvezetni őket, különben minden újraszínezés örökli.
Teljes lista és indoklás: `.tastemaker/style-lock.md`.

- Négy komponens bedrótozott `rgba(242,92,5,…)` narancsot használt token
  helyett, így a zöld oldalon narancs izzások maradtak volna
- A böngésző alapértelmezett kék `accent-color`-ja a kalkulátor jelölőnégyzetein
- Négy helyen 44px alatti tapintható méret (galéria-szűrők, kalkulátor
  kapcsolók, űrlapmezők, kapcsolat-oldali telefon/e-mail link)
- Üres cégadat-mezők üres feliratot rendereltek ("Adószám:" érték nélkül)

## Amit ellenőriztem, nem csak leírtam

- `npm run build` hibátlan, 10 route
- Mind a 8 route 200-at ad
- Nincs konzolhiba egyetlen oldalon sem
- Nincs vízszintes görgetés 320 / 390 / 1440 px-en
- Minden tapintható elem ≥44px (a `sr-only` skip link kivétel, fókuszra megnő)
- Kalkulátor: terület változtatása és tétel ki-be kapcsolása is átszámol,
  az összeg egyezik a kézzel számolt 1 575 000 Ft-tal
- Mobilmenü nyílik, linkre záródik, visszaadja a görgetést
- Lightbox: nyílik, nyilazható, Escape zárja, visszaadja a görgetést
- Skip link az első Tab-ra
- Az űrlap üres mezőknél validál, sikertelen küldésnél pedig a telefonszámot
  kínálja, nem hazudik sikert
- `ő` és `ű` a környező betűképpel azonos vágásban jelenik meg
  (`latin-ext` mindhárom fontnál)
- Kontrasztmátrix újraszámolva, `.tastemaker/style-lock.md`-ben rögzítve

## Még nincs meg

- Nincs deploy, így valódi telefonon még nem nézte meg senki
- Az árajánlat-űrlap e-mail kézbesítése nincs bekötve
  (`.env.example`: `RESEND_API_KEY`, `AJANLAT_CIMZETT`, `AJANLAT_FELADO`)
