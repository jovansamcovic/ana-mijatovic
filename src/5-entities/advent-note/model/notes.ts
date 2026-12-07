import type { AdventNote, AdventNoteKind, AdventWeek } from "./types";

export const NOTE_KIND_LABEL: Record<AdventNoteKind, string> = {
  gratitude: "Zahvalnost",
  body: "Telo i dah",
  connect: "Povezivanje",
  message: "Poruka",
  task: "Mini zadatak",
  gift: "Poklon",
};

export const ADVENT_WEEKS: AdventWeek[] = [
  { name: "Uspori", sub: "Manje žurbe, više daha.", from: 1, to: 7 },
  { name: "Poveži se", sub: "Male stvari koje nas približavaju drugima.", from: 8, to: 14 },
  { name: "Budi blag/a prema sebi", sub: "Razgovaraj sa sobom kao sa prijateljem.", from: 15, to: 21 },
  { name: "Praznici kakvi jesu", sub: "I lepi i teški trenuci imaju svoje mesto.", from: 22, to: 28 },
  { name: "Ulaz u 2027.", sub: "Osvrni se, pa kreni dalje.", from: 29, to: 31 },
];

type Row = [AdventNoteKind, boolean, number, string, string, string];

// [vrsta, treba olovka, minuta, naslov, tekst, zašto pomaže]
const ROWS: Row[] = [
  ["task", true, 2, "Kakav decembar želiš?", "Zapiši tri reči koje opisuju kako želiš da se osećaš ovog meseca. Na primer: mirno, povezano, odmorno.", "Namera daje pravac, a ne pravi još jednu listu obaveza."],
  ["body", false, 3, "Duži izdah", "Udahni kroz nos dok brojiš do 4, pa izdahni polako do 6. Ponovi deset puta.", "Kada je izdah duži od udaha, telo lakše prelazi u stanje smirenja."],
  ["gratitude", true, 3, "Tri dobre stvari", "Večeras zapiši tri stvari koje su danas bile dobre, i zašto su se desile.", "Pažnja se pomera ka onome što je dobro, i ka onome što ga je omogućilo."],
  ["body", false, 10, "Šetnja bez slušalica", "Prošetaj deset minuta bez telefona. Usput primeti pet stvari koje inače ne bi primetio/la.", "Kretanje i boravak napolju su jedan od najjednostavnijih načina da se raspoloženje podigne."],
  ["message", false, 1, "Odmor nije nagrada", "Ne moraš prvo da zaslužiš odmor. Odmor je deo brige o sebi, a ne nagrada za dobro obavljen posao.", ""],
  ["task", false, 5, "Telefon spava u drugoj sobi", "Sat pre spavanja ostavi telefon van spavaće sobe. Ujutru primeti kako si spavao/la.", "San i raspoloženje su tesno povezani, a ekrani pred spavanje remete san."],
  ["task", true, 2, "Šta mi je prijalo?", "Pogledaj prvu nedelju. Koji dan ti je najviše prijao? Ponovi ga danas.", "Vredi ponavljati ono što deluje, umesto da stalno tražimo nešto novo."],
  ["connect", false, 2, "Poruka bez razloga", "Pošalji nekome poruku samo da mu kažeš da misliš na njega. Bez pitanja i bez povoda.", "Mali znaci pažnje čuvaju bliskost više nego retki veliki gestovi."],
  ["gratitude", true, 10, "Pismo zahvalnosti", "Napiši kratko pismo osobi kojoj se nisi dovoljno zahvalio/la. Pošalji ga, ili joj ga pročitaj.", "Izrečena zahvalnost greje i onoga ko je daje i onoga ko je prima."],
  ["connect", false, 30, "Kafa uživo", "Dogovori kafu ili šetnju sa nekim koga dugo nisi video/la.", "Razgovor uživo daje ono što poruke ne mogu: ton, pogled, smeh."],
  ["message", false, 1, "Ne moraš sam/a", "Traženje pomoći nije slabost. To je veština koju svi učimo celog života.", ""],
  ["connect", false, 2, "Konkretna pohvala", "Reci danas nekome tačno šta ceniš kod njega. Ne samo „super si“, nego i zašto.", "Konkretna pohvala se pamti, jer pokazuje da smo drugog zaista primetili."],
  ["connect", false, 10, "Samo slušaj", "U jednom razgovoru danas samo slušaj. Bez saveta, bez upadanja, bez telefona.", "Biti saslušan je jedan od najjačih oblika podrške."],
  ["gratitude", true, 3, "Moji ljudi", "Zapiši imena troje ljudi uz koje se osećaš kao kod kuće. Šta ti svako od njih daje?", "Kada znamo ko nam je oslonac, lakše im se i obratimo."],
  ["task", false, 3, "Šta bih rekao/la prijatelju?", "Kada te danas uhvati samokritika, zastani i zapitaj se: šta bih u ovoj situaciji rekao/la prijatelju?", "Prema prijateljima smo obično blaži nego prema sebi. Ovo pitanje vraća tu blagost i nama."],
  ["body", false, 2, "Ruka na srcu", "Stavi ruku na grudi i oseti njenu toplinu. Reci sebi: ovo je težak trenutak i nisam jedini/a koji/a ga prolazi.", "Nežan dodir i blage reči pomažu telu da se smiri. Vežba je inspirisana radom Kristin Nef."],
  ["message", false, 1, "Dovoljno dobro", "Praznici ne moraju da budu savršeni. Dovoljno dobro je sasvim dovoljno.", ""],
  ["task", true, 10, "Lista malih radosti", "Napiši deset malih stvari koje te raduju i zalepi listu na frižider.", "Kada je teško, ne moramo da smišljamo šta pomaže. Lista nas podseti."],
  ["gratitude", true, 3, "Hvala, telo", "Zapiši tri stvari koje ti je telo omogućilo ove godine.", "Zahvalnost telu menja ton kojim mu se obraćamo."],
  ["task", false, 5, "Jedno ljubazno „ne“", "Izaberi jednu obavezu ili poziv koji ti ne prija i ljubazno ga odbij.", "Svako „ne“ nečemu je „da“ nečemu drugom, često odmoru."],
  ["task", true, 15, "Najduža noć u godini", "Upali sveću. Zapiši šta želiš da ostaviš u 2026., a šta da poneseš dalje. Od sutra dani postaju duži.", "Mali rituali pomažu da zatvorimo jedno poglavlje."],
  ["message", false, 1, "I jedno i drugo", "Praznici mogu da budu i radosni i teški. Oba osećanja smeju da postoje u isto vreme.", ""],
  ["task", true, 5, "Plan za okupljanje", "Pre porodičnog okupljanja odluči: koliko ostaješ, gde možeš da se povučeš na pet minuta i ko ti je tamo podrška.", "Kada unapred znamo svoje granice, lakše ih čuvamo."],
  ["body", false, 2, "5-4-3-2-1", "Nabroj 5 stvari koje vidiš, 4 koje čuješ, 3 koje dodiruješ, 2 koje mirišeš i 1 ukus.", "Uzemljenje vraća pažnju u sadašnji trenutak kada misli jure."],
  ["connect", false, 10, "Pokloni dalje", "Izdvoji jednu stvar koja ti ne treba i pokloni je nekome kome će koristiti.", "Davanje je jedan od pouzdanih načina da se i sami osećamo bolje."],
  ["message", false, 1, "Tuga ima mesto za stolom", "Ako ti neko nedostaje ovih dana, ostavi mu mesto u mislima. Tuga je samo drugi oblik ljubavi.", ""],
  ["task", false, 30, "Pola sata ničega", "Odvoj pola sata u kom ništa ne moraš. Bez ekrana i bez osećaja krivice.", "U miru i dokolici se zaista odmaramo."],
  ["gratitude", true, 5, "Šta sam naučio/la", "Zapiši tri stvari koje si ove godine naučio/la o sebi.", "Kada imenujemo šta smo naučili, iskustvo postaje znanje."],
  ["task", true, 15, "Godina u pet slika", "Prelistaj fotografije iz 2026. i izdvoji pet koje je najbolje opisuju.", "Slike vraćaju trenutke koje bismo inače zaboravili."],
  ["task", true, 15, "Pismo sebi za 2027.", "Napiši pismo sebi koje ćeš otvoriti sledećeg decembra. Šta želiš da mu poručiš?", "Pismo budućem sebi je način da budemo nežni prema osobi koju tek upoznajemo."],
  ["gift", false, 5, "Srećna 2027.", "Hvala ti što si ovog decembra svaki dan odvojio/la trenutak za sebe. Ponesi tu naviku i u novu godinu: malo daha, malo zahvalnosti, puno blagosti prema sebi.", ""],
];

/** Tekst za 31. decembar kada je postavljen PDF poklon (ADVENT.giftPdfUrl). */
export const GIFT_TEXT_WITH_PDF =
  "Tvoj poklon za kraj godine: Mala sveska za prelaz u 2027. Osvrt na godinu, 21 dan zahvalnosti i pismo sebi.";

export const ADVENT_NOTES: AdventNote[] = ROWS.map(([kind, pen, minutes, title, text, why], i) => ({
  day: i + 1,
  kind,
  pen,
  minutes,
  title,
  text,
  why,
  special: i + 1 === 21 || i + 1 === 31,
}));
