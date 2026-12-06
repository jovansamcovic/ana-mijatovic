# psihoterapija-kg.rs

Sajt dr Ane Mijatović, psihoterapeutkinje iz Kragujevca. Napravljen na osnovi projekta
[pixel-by-pixel](https://github.com/jovansamcovic/pixel-by-pixel): isti stek i iste konvencije.

- **Next.js 16** (App Router, `proxy.ts` umesto `middleware.ts`)
- **React 19**, **TypeScript**
- **next-intl 4**: srpski (podrazumevano) i engleski, rute `/sr/` i `/en/`
- **Tailwind CSS 4**: boje i fontovi su definisani kao teme u `app/globals.css`
- **Fontovi**: Instrument Serif (naslovi) i Jost (tekst), hostovani lokalno u `app/fonts` preko `next/font/local` (bez zahteva ka Google-u)

## Pokretanje

```bash
npm install
npm run dev     # http://localhost:3000 → preusmerava na /sr/
npm run build
npm run lint
```

## Promenljive okruženja

| Promenljiva | Opis |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Pun URL sajta, za kanonske linkove, sitemap i deljenje. Podrazumevano `https://www.psihoterapija-kg.rs`. |
| `NEXT_PUBLIC_BOOKING_URL` | Link ka online zakazivanju. Kad je postavljen, u odeljku „Prvi razgovor" pojavljuje se dugme „Zakaži online" i napomena da je termin zahtev koji se potvrđuje. |

### Online zakazivanje sa odobravanjem, bez backenda

Preporuka je **Cal.com**: napraviti tip termina „Prvi razgovor" i u *Advanced* uključiti
**Requires confirmation** (opcija *Always*). Zahtevi tada čekaju na odobrenje, terapeutkinja ih
potvrđuje ili odbija, a prihvaćen termin ulazi u njen kalendar. Link tog događaja upisati u
`NEXT_PUBLIC_BOOKING_URL`.

Privatnost: u formi za zakazivanje tražiti samo ime i kontakt, ne i razlog dolaska.

## Struktura (FSD, kao u pixel-by-pixel)

```
app/
  [locale]/layout.tsx     fontovi, metadata, JSON-LD (lokalni biznis), i18n provider
  [locale]/page.tsx
  robots.ts, sitemap.ts
proxy.ts                  next-intl rutiranje jezika
messages/sr.json, en.json SAV tekst sajta
src/
  2-pages/home            sastavlja stranicu
  3-widgets/hero          „Kako vam je?"
  2-pages/privacy         politika privatnosti (/sr/privatnost/)
  3-widgets/feelings      interaktivne rečenice sa odgovorima (client component)
  4-features/header       logo, navigacija, CTA, izbor jezika, „pređi na sadržaj"
  4-features/about-ana    „Upoznajte Anu": portret, biografija, kvalifikacije
  4-features/process      „Kako radimo zajedno" u četiri koraka
  4-features/you-and-me   „Vi" / „Ja" sa znakom na šavu
  4-features/relationship-band
  4-features/method       O.L.I. pristup razumljivim jezikom
  4-features/office       fotografije ordinacije (prikazuje se kad ih dodate)
  4-features/faq          pitanja, uključujući cenu, online seanse i sa kim radi
  4-features/first-session  cena, trajanje, format, kontakt i mapa
  4-features/footer       veliki broj telefona
  5-entities/feeling      tip rečenice
  6-shared/config/site.ts kontakt podaci, SITE_URL, BOOKING_URL
  6-shared/ui/brand-mark  logo kao React komponenta (boje i debljina kao props)
  6-shared/ui/pill-link   dugmad
public/                   portret, logo.svg, favicon, apple-touch-icon, og-image.png
```

Kontakt podaci su na jednom mestu: `src/6-shared/config/site.ts`.

## Pre objavljivanja: šta treba da potvrdi dr Ana

Cena (4.000 din), trajanje (60 min) i format (uživo u Kragujevcu ili online) su potvrđeni.
Tekst u `messages/*.json` je i dalje predlog; ovo treba proveriti:

- [ ] **Lična priča** u sekciji „Upoznajte Anu“: 2–3 rečenice njenim rečima, zašto psihoterapija.
      Upisuje se u `About.story` (dok je prazno, ne prikazuje se).
- [ ] **Edukacija i status:** O.L.I. Centar, Beograd. Dodati godinu, status (završena edukacija ili pod supervizijom)
      i akreditacije, ako ih ima (`About.facts`).
- [ ] **Ista cena uživo i online** (`Faq.items[1]`).
- [ ] **Diskrecija:** da ordinacija nema čekaonicu i da se klijenti ne sreću (`Faq.items[4]`).
- [ ] **Rad sa adolescentima i roditeljima** (`Faq.items[3]`).
- [ ] **Viber i WhatsApp** na istom broju (`063 386 497`).
- [ ] **„Kao lekar, prvo proveravam medicinski razlog“** (`Feelings.items[1]`, `YouAndMe.points[0]`).
- [ ] **Svih šest odgovora** u odeljku sa rečenicama, da budu njenim rečima.
- [ ] **Opis O.L.I. metode** (`Method`), napisan po sajtu olicentar.rs.
- [ ] **Politika privatnosti** (`Privacy`): da je pregleda neko ko poznaje Zakon o zaštiti podataka o ličnosti.
- [ ] **Fotografije ordinacije:** staviti u `public/ordinacija/` i upisati u `OFFICE_PHOTOS`
      (`src/6-shared/config/site.ts`), pa se sekcija „Ordinacija“ sama pojavljuje.
- [ ] **Rok potvrde online zahteva** („najkasnije narednog radnog dana“), ako se uključi Cal.com.
- [ ] **Engleski prevod** (`messages/en.json`).
