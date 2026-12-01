import type { Lang } from "./dict";

export const legalLinks = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "cookies", href: "/cookies" },
  { key: "refund", href: "/refund" },
] as const;
export type LegalKey = (typeof legalLinks)[number]["key"];
type Page = { title: string; sections: { heading: string; text: string }[] };
type Copy = { navigation: string; home: string; contact: string; draft: string; pages: Record<LegalKey, Page> };
export const legalCopy: Record<Lang, Copy> = {
  sr: {
    navigation: "Pravne informacije", home: "Početna", contact: "Kontakt",
    draft: "Radna verzija: registrovano poslovno ime, PIB, matični broj i konačne procedure treba da potvrdi operater pre javnog objavljivanja.",
    pages: {
      privacy: { title: "Politika privatnosti", sections: [
        { heading: "Rukovalac i kontakt", text: "Ovaj informativni sajt predstavlja DOT Concept Bar. Kontakt lokala je naveden ispod. Identitet registrovanog rukovaoca i eventualnog lica za zaštitu podataka treba potvrditi pre objavljivanja." },
        { heading: "Podaci i svrhe", text: "Sajt nema naloge, obrasce, onlajn kupovinu ni bilten. Jezik i izgled čuvaju se lokalno uz saglasnost. Hosting može obrađivati IP adresu, vreme zahteva, tehničke podatke i evidenciju grešaka radi isporuke, bezbednosti i održavanja sajta. Ako nas kontaktirate telefonom ili e-poštom, podaci koje dostavite koriste se radi odgovora, postupanja po zahtevu ili zakonskoj obavezi. Ne šaljite nepotrebne ili osetljive podatke." },
        { heading: "Pravni osnov i čuvanje", text: "U zavisnosti od okolnosti, pravni osnov može biti izvršenje tražene usluge, legitimni interes za bezbednost i odgovore na upite ili zakonska obaveza. Podaci se čuvaju koliko je potrebno za navedene svrhe i zakonske rokove. Konkretne rokove čuvanja operater treba da potvrdi." },
        { heading: "Primaoci i prenosi", text: "Hosting pruža Vercel; postojeća adresa e-pošte koristi Yahoo. Ugovore, lokacije obrade, podizvođače i mere zaštite međunarodnih prenosa treba potvrditi pre objavljivanja. Google Maps i Instagram otvaraju se samo klikom na spoljnu vezu i primenjuju sopstvena pravila." },
        { heading: "Vaša prava", text: "U skladu sa Zakonom o zaštiti podataka o ličnosti možete tražiti pristup, ispravku, brisanje, ograničenje, uložiti prigovor i, kada je primenljivo, tražiti prenosivost ili povući saglasnost. Zahtev pošaljite na kontakt ispod. Pritužbu možete podneti Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti (poverenik.rs)." },
      ] },
      terms: { title: "Uslovi korišćenja", sections: [
        { heading: "Namena sajta", text: "Sajt pruža informacije o lokalu, meniju i kontaktu. Ne omogućava kupovinu, plaćanje ni sklapanje ugovora o rezervaciji. Cene, dostupnost i radno vreme mogu se menjati; aktuelne podatke proverite u lokalu. Ovo ne ograničava zakonska prava potrošača." },
        { heading: "Sadržaj i spoljne veze", text: "Nazivi, logotip i fotografije mogu biti zaštićeni pravima njihovih nosilaca. Fotografije u razvojnoj verziji čekaju potvrdu dozvole za objavljivanje. Spoljne usluge imaju sopstvene uslove. Alkohol se ne prodaje maloletnim licima." },
        { heading: "Primenljivo pravo", text: "Primenjuju se obavezni propisi Republike Srbije. Ništa u ovim uslovima ne isključuje prava koja se po zakonu ne mogu ograničiti." },
      ] },
      cookies: { title: "Politika kolačića", sections: [
        { heading: "Lokalna podešavanja", text: "Neophodni kolačić dot_consent_v2 pamti samo izbor saglasnosti do 180 dana. Jezik i izgled mogu se odobriti nezavisno: odgovarajući ključevi dot-lang i dot-theme u localStorage pamte samo odobrenu postavku do promene ili brisanja. Odbijanje ili povlačenje briše odgovarajući ključ; sajt ostaje dostupan. Izbor možete promeniti preko podešavanja kolačića u podnožju stranice." },
        { heading: "Saglasnost i praćenje", text: "Aplikacioni kod ne uključuje aktivne analitičke alate ili reklamne piksele. Podešavanja služe traženim funkcijama. Pre javnog objavljivanja treba proveriti stvarne kolačiće i mrežne zahteve hostinga. Ako se uvede neobavezno skladištenje ili praćenje, potrebna je prethodna saglasnost kada zakon to zahteva, uz jednako lako odbijanje i povlačenje." },
        { heading: "Spoljne usluge", text: "Mape i društvene mreže nisu automatski ugrađene; otvarate ih klikom na spoljnu vezu." },
      ] },
      refund: { title: "Reklamacije i povraćaj novca", sections: [
        { heading: "Nema onlajn naplate", text: "Na sajtu se ne zaključuju kupoprodajni ugovori i ne vrše plaćanja, pa nema posebnog onlajn postupka povraćaja novca." },
        { heading: "Kupovina u lokalu", text: "Za reklamaciju se obratite osoblju u lokalu ili putem kontakta ispod. Opišite problem i priložite račun ili drugi dokaz kupovine ako ga imate. Zahtevi se rešavaju prema važećim obaveznim propisima o zaštiti potrošača. Ne šaljite podatke platnih kartica. Ovim se ne ograničavaju prava na reklamaciju, povraćaj ili druga zakonska sredstva." },
      ] },
    },
  },
  hu: {
    navigation: "Jogi információk", home: "Főoldal", contact: "Kapcsolat",
    draft: "Fejlesztői változat: a bejegyzett cégnév, adószám (PIB), nyilvántartási szám és végleges eljárások közzététel előtt tulajdonosi megerősítésre várnak.",
    pages: {
      privacy: { title: "Adatkezelési tájékoztató", sections: [
        { heading: "Adatkezelő és elérhetőség", text: "Ez az információs weboldal a DOT Concept Bart mutatja be. A helyszín elérhetőségei alább találhatók. A bejegyzett adatkezelő és az esetleges adatvédelmi kapcsolattartó személye közzététel előtt megerősítendő." },
        { heading: "Adatok és célok", text: "Az oldalon nincs fiók, adatbekérő űrlap, online vásárlás vagy hírlevél. A nyelv és téma hozzájárulás esetén helyben tárolódik. A tárhelyszolgáltató IP-címet, kérési időpontot, műszaki adatokat és hibanaplókat kezelhet a kiszolgálás, biztonság és üzemeltetés érdekében. Telefonos vagy e-mailes megkereséskor a megadott adatok a válaszadáshoz, a kérés teljesítéséhez vagy jogi kötelezettséghez használhatók. Ne küldj szükségtelen vagy érzékeny adatot." },
        { heading: "Jogalap és megőrzés", text: "A körülményektől függően a jogalap a kért szolgáltatás teljesítésének szükségessége, a biztonsághoz és válaszadáshoz fűződő jogos érdek vagy jogi kötelezettség lehet. A megőrzés az adott célhoz és a kötelező jogszabályi időhöz igazodik; a konkrét időtartamokat az üzemeltetőnek meg kell erősítenie." },
        { heading: "Címzettek és adattovábbítás", text: "A tárhelyszolgáltató a Vercel, a kapcsolati e-mail-cím a Yahoo szolgáltatásához tartozik. A feldolgozás helyét, szerződéseket, alfeldolgozókat és nemzetközi adattovábbítás garanciáit közzététel előtt ellenőrizni kell. A Google Térkép és az Instagram külső link megnyitásával érhető el, saját adatkezelési szabályaik szerint." },
        { heading: "Érintetti jogok", text: "A szerb adatvédelmi törvény alapján kérhető hozzáférés, helyesbítés, törlés, korlátozás, tiltakozás, adott esetben adathordozhatóság és hozzájárulás visszavonása. Kérelem az alábbi elérhetőségen nyújtható be. Panasz a szerb adatvédelmi biztosnál tehető (poverenik.rs)." },
      ] },
      terms: { title: "Felhasználási feltételek", sections: [
        { heading: "A weboldal rendeltetése", text: "Az oldal a helyszínről, az itallapról és a kapcsolatfelvételről tájékoztat. Online vásárlás, fizetés vagy szerződéses asztalfoglalás nem lehetséges. Az árak, a kínálat és a nyitvatartás változhatnak; az aktuális adatokat a helyszínen ellenőrizheted. Ez nem korlátozza a törvényes fogyasztói jogokat." },
        { heading: "Tartalmak és külső hivatkozások", text: "A nevek, logó és képek jogvédelem alatt állhatnak. A fejlesztői változatban látható fotók közzétételi engedélye jóváhagyásra vár. A külső szolgáltatások saját feltételekkel működnek. Kiskorúaknak alkohol nem értékesíthető." },
        { heading: "Alkalmazandó jog", text: "A Szerb Köztársaság kötelező jogszabályai alkalmazandók. A feltételek nem vonják el a jogszabály alapján nem korlátozható jogokat." },
      ] },
      cookies: { title: "Cookie- és helyi tárolási tájékoztató", sections: [
        { heading: "Helyi beállítások", text: "A szükséges dot_consent_v2 cookie kizárólag a hozzájárulási választást tárolja legfeljebb 180 napig. A nyelv és a megjelenés egymástól függetlenül engedélyezhető: a dot-lang és dot-theme localStorage-kulcsok csak az engedélyezett beállítást jegyzik meg módosításig vagy törlésig. Elutasításkor vagy visszavonáskor az adott kulcs törlődik; az oldal használható marad. A láblécben található cookie-beállításoknál bármikor módosíthatod a választást." },
        { heading: "Hozzájárulás és követés", text: "Az alkalmazáskódban nincs aktív analitika vagy hirdetési pixel. A beállítások a felhasználó által kért funkciókat szolgálják. Közzététel előtt ellenőrizni kell a tárhely tényleges cookie-jait és hálózati kéréseit. Nem szükséges tárolás vagy követés bevezetésekor, ha a jogszabály előírja, előzetes hozzájárulást kell kérni, egyszerű elutasítási és visszavonási lehetőséggel." },
        { heading: "Külső szolgáltatások", text: "A térképet és közösségi oldalakat nem ágyazzuk be automatikusan; a külső linkre kattintva nyithatók meg." },
      ] },
      refund: { title: "Panaszkezelés és visszatérítés", sections: [
        { heading: "Nincs online fizetés", text: "A weboldalon nem jön létre adásvételi szerződés és nincs fizetés, ezért külön online visszatérítési folyamat sincs." },
        { heading: "Helyszíni vásárlás", text: "Termékkel vagy szolgáltatással kapcsolatos panasz esetén fordulj a személyzethez vagy az alábbi elérhetőséghez. Írd le a problémát, és ha rendelkezésre áll, mutasd be a nyugtát vagy más vásárlási igazolást. A panaszok elbírálására a hatályos kötelező fogyasztóvédelmi előírások vonatkoznak. Ne küldj bankkártyaadatokat. Ez nem korlátozza a panasz, visszatérítés vagy más törvényes jogorvoslat lehetőségét." },
      ] },
    },
  },
  en: {
    navigation: "Legal information", home: "Home", contact: "Contact",
    draft: "Development draft: the registered operator name, tax ID, registration number and final procedures require owner confirmation before public launch.",
    pages: {
      privacy: { title: "Privacy policy", sections: [
        { heading: "Controller and contact", text: "This informational website presents DOT Concept Bar. The venue's contact details are below. The registered controller and any applicable data protection contact must be confirmed before publication." },
        { heading: "Data and purposes", text: "This site has no accounts, submission forms, online checkout or newsletter. Language and appearance preferences are stored locally with consent. Hosting may process IP addresses, request times, technical details and error logs to deliver, secure and maintain the website. If you contact the venue by phone or email, information supplied may be processed to respond, fulfil your request or meet a legal obligation. Do not send unnecessary or sensitive information." },
        { heading: "Legal basis and retention", text: "Depending on circumstances, processing may rely on providing a requested service, legitimate interests in security and responding to enquiries, or legal obligations. Data is retained as necessary for these purposes and mandatory legal periods. Specific retention periods require operator confirmation." },
        { heading: "Recipients and transfers", text: "Vercel provides hosting and the contact email uses Yahoo. Processing locations, agreements, subprocessors and safeguards for international transfers must be confirmed before launch. Google Maps and Instagram open only when you follow external links and have their own privacy notices." },
        { heading: "Your rights", text: "Under Serbian data protection law you may request access, correction, erasure, restriction, object to processing and, where applicable, portability and withdrawal of consent. Use the contact below. You may complain to the Serbian Commissioner for Information of Public Importance and Personal Data Protection (poverenik.rs)." },
      ] },
      terms: { title: "Terms and conditions", sections: [
        { heading: "Website purpose", text: "The site provides venue, menu and contact information. It does not offer online purchases, payments or binding reservations. Prices, availability and opening hours may change; check current details at the venue. This does not restrict statutory consumer rights." },
        { heading: "Content and external links", text: "Names, logos and photographs may be protected by their respective rights holders. Photo publication permission is pending for the development preview. External services have their own terms. Alcohol is not for sale to minors." },
        { heading: "Applicable law", text: "Mandatory laws of the Republic of Serbia apply. Nothing in these terms removes rights that cannot lawfully be restricted." },
      ] },
      cookies: { title: "Cookie and local storage policy", sections: [
        { heading: "Local preferences", text: "The necessary dot_consent_v2 cookie stores only your consent choice for up to 180 days. Language and appearance can be authorized independently: the dot-lang and dot-theme localStorage keys remember only the permitted preference until changed or cleared. Refusal or withdrawal removes the corresponding key; the site remains usable. You can change your choice at any time using Cookie preferences in the footer." },
        { heading: "Consent and tracking", text: "The application code does not enable advertising pixels or analytics tools. Preferences serve functions requested by the visitor. Actual hosting cookies and network requests must be checked before launch. If optional storage or tracking is introduced, obtain prior consent where legally required and make refusal and withdrawal equally easy." },
        { heading: "External services", text: "Maps and social platforms are not automatically embedded; their websites open when you follow an external link." },
      ] },
      refund: { title: "Complaints and refund policy", sections: [
        { heading: "No online payment", text: "No purchases are concluded or payments taken through this site, so there is no separate online refund process." },
        { heading: "Purchases at the venue", text: "For a complaint about a service or product, contact staff at the venue or use the details below. Describe the issue and provide a receipt or other proof of purchase if available. Complaints are handled under applicable mandatory consumer protection law. Do not send payment card details. This notice does not restrict rights to complain, receive a refund or pursue other statutory remedies." },
      ] },
    },
  },
};
