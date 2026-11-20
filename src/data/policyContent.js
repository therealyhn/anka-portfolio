// Privacy policy of the site in both languages, filled from the shared template (maestro-cms,
// docs/plans/politika-privatnosti). No imports: the template check tool loads this file from Node.
export const POLICY_CONTENT = {
  en: {
    title: 'Privacy Policy',
    updatedAt: 'Last updated: November 20, 2026.',
    tocHeading: 'Table of contents',
    tocAriaLabel: 'Privacy table of contents',
    sections: [
      {
        id: 'introduction',
        label: 'Introduction',
        blocks: [
          {
            type: 'p',
            text: 'This Privacy Policy explains how Anka Ljušić, a designer based in Belgrade, Serbia, processes personal data when you visit ljsc-design.com or submit the contact form. Processing is carried out under the Personal Data Protection Act of the Republic of Serbia (Official Gazette of the Republic of Serbia, No. 87/2018).',
          },
        ],
      },
      {
        id: 'data-controller',
        label: 'Data controller',
        heading: 'Data controller',
        blocks: [
          { type: 'p', text: 'The data controller is Anka Ljušić, Belgrade, Serbia.' },
          { type: 'p', text: 'For privacy questions and to exercise your rights, write to hello@ljsc-design.com.' },
          {
            type: 'p',
            text: 'The controller has not appointed a data protection officer, so the address above is used for all questions.',
          },
        ],
      },
      {
        id: 'personal-data',
        label: 'Data we process',
        heading: 'Data we process',
        blocks: [
          {
            type: 'p',
            text: 'When you submit the contact form, the following data is processed: selected services, budget, project description, name, email address, company name and phone number if you enter them.',
          },
          {
            type: 'p',
            text: 'When you use the website, hosting and connected technical services may automatically process limited technical data such as your IP address, device and browser type, request time and requested page to deliver content, maintain security and resolve errors.',
          },
          {
            type: 'p',
            text: "Do not send sensitive data or another person's data through the form unless it is needed to answer your inquiry.",
          },
        ],
      },
      {
        id: 'purpose',
        label: 'Purposes and legal bases',
        heading: 'Purposes and legal bases',
        blocks: [
          {
            type: 'p',
            text: 'Data is processed only for the purposes listed in this section. Form data is not used for newsletters or direct marketing without separate prior consent.',
          },
          {
            type: 'list',
            items: [
              'Responding to inquiries, preparing an offer and taking steps before a possible contract, at the request of the person who sends the inquiry.',
              "Maintaining business communication and protecting the website from misuse, based on the controller's legitimate interest in answering messages and preventing misuse of the form.",
              'Meeting legal obligations and establishing, exercising or defending legal claims, where applicable.',
            ],
          },
        ],
      },
      {
        id: 'data-sharing',
        label: 'Recipients and external services',
        heading: 'Recipients and external services',
        blocks: [
          {
            type: 'p',
            text: 'Personal data is not sold. It is available to technical service providers only to the extent needed to operate the website and process inquiries.',
          },
          {
            type: 'list',
            items: [
              "The site's server sends contact form messages through a mailbox on ljsc-design.com to hello@ljsc-design.com; the hosting and email provider is Hostinger. Messages are not stored on the website, only in the recipient's mailbox. To prevent abuse, the form keeps a hash of the IP address (not the address itself) for at most 24 hours.",
              "Maestro Solutions maintains the website's content management system and delivers the website's photos from its own server, which may receive technical data, including an IP address, when they load.",
              "Google Fonts delivers the website's fonts and may receive technical data, including an IP address, when they load.",
              'Upwork, LinkedIn, Fiverr, Dribbble and Instagram process data under their own rules when you open a profile from the website or communicate through their platform.',
              'Hosting and email providers process the data needed to deliver the website, keep security logs and support business communication.',
            ],
          },
        ],
      },
      {
        id: 'international-transfers',
        label: 'International transfers',
        heading: 'International transfers',
        blocks: [
          {
            type: 'p',
            text: 'Some service providers may process data outside Serbia. Where applicable, the transfer relies on an appropriate legal mechanism and on safeguards applied by the provider.',
          },
        ],
      },
      {
        id: 'retention',
        label: 'Retention',
        heading: 'Retention',
        blocks: [
          {
            type: 'p',
            text: 'Inquiries and related communication are kept for as long as needed to reply and continue the business relationship, generally up to 12 months after the last communication, unless longer retention is required for a contract, a legal obligation or a legal claim.',
          },
          {
            type: 'p',
            text: "Messages are kept in the recipient's mailbox for as long as needed to reply. Technical logs are kept under the provider's retention schedule.",
          },
        ],
      },
      {
        id: 'cookies',
        label: 'Cookies and similar technologies',
        heading: 'Cookies and similar technologies',
        blocks: [
          {
            type: 'p',
            text: 'The website has no user accounts and does not use analytics or marketing cookies. If such features are introduced, this policy will be updated and consent will be requested where required.',
          },
          {
            type: 'p',
            text: 'The website stores only technical settings in your browser, for example your selected language and a marker that the site was refreshed after a new version; this data stays on your device and is not used for tracking.',
          },
          {
            type: 'p',
            text: 'The external services listed in section 4 apply their own privacy rules when you load or visit them.',
          },
        ],
      },
      {
        id: 'rights',
        label: 'Your rights',
        heading: 'Your rights',
        blocks: [
          {
            type: 'p',
            text: 'Under the law you may request access to your data, correction, deletion, restriction of processing and data portability where applicable, and you may object to processing based on legitimate interest. Where processing relies on consent, you may withdraw it at any time.',
          },
          {
            type: 'p',
            text: 'Send your request to hello@ljsc-design.com. You may be asked to confirm your identity to protect your data. Requests are answered within 30 days at the latest; this period may be extended by a further 60 days when necessary, and you will be informed if that happens.',
          },
          {
            type: 'p',
            text: 'You have the right to lodge a complaint with the Commissioner for Information of Public Importance and Personal Data Protection of the Republic of Serbia (www.poverenik.rs).',
          },
        ],
      },
      {
        id: 'required-data',
        label: 'Required data and automated decisions',
        heading: 'Required data and automated decisions',
        blocks: [
          {
            type: 'p',
            text: 'Sending data through the form is voluntary and is not a legal or contractual obligation, but an inquiry cannot be answered without the fields marked as required.',
          },
          {
            type: 'p',
            text: 'No decisions are made solely by automated processing, including profiling, that would produce legal effects or similarly significantly affect you.',
          },
        ],
      },
      {
        id: 'security',
        label: 'Security and children',
        heading: 'Security and children',
        blocks: [
          {
            type: 'p',
            text: 'Reasonable technical and organizational safeguards are applied, but no internet transmission or storage system is entirely free of risk.',
          },
          {
            type: 'p',
            text: 'The website is not intended for children to submit data on their own. If you believe a minor has submitted data without appropriate consent, get in touch so it can be reviewed and deleted.',
          },
        ],
      },
      {
        id: 'changes',
        label: 'Changes to this policy',
        heading: 'Changes to this policy',
        blocks: [
          {
            type: 'p',
            text: 'This policy may change when website features, the services used or legal requirements change. The current version and the date of the last update are available on this page.',
          },
        ],
      },
    ],
  },
  sr: {
    title: 'Politika privatnosti',
    updatedAt: 'Poslednje ažuriranje: 20. novembar 2026.',
    tocHeading: 'Sadržaj',
    tocAriaLabel: 'Sadržaj politike privatnosti',
    sections: [
      {
        id: 'introduction',
        label: 'Uvod',
        blocks: [
          {
            type: 'p',
            text: 'Ova Politika privatnosti objašnjava kako Anka Ljušić, dizajnerka iz Beograda, Srbija, obrađuje podatke o ličnosti kada posećujete sajt ljsc-design.com ili pošaljete kontakt formu. Obrada se vrši u skladu sa Zakonom o zaštiti podataka o ličnosti („Službeni glasnik RS”, broj 87/2018).',
          },
        ],
      },
      {
        id: 'data-controller',
        label: 'Rukovalac podacima',
        heading: 'Rukovalac podacima',
        blocks: [
          { type: 'p', text: 'Rukovalac podacima je Anka Ljušić, Beograd, Srbija.' },
          { type: 'p', text: 'Za pitanja o privatnosti i za ostvarivanje prava pišite na hello@ljsc-design.com.' },
          {
            type: 'p',
            text: 'Rukovalac nije odredio lice za zaštitu podataka o ličnosti, pa se za sva pitanja koristi navedena adresa.',
          },
        ],
      },
      {
        id: 'personal-data',
        label: 'Podaci koje obrađujemo',
        heading: 'Podaci koje obrađujemo',
        blocks: [
          {
            type: 'p',
            text: 'Kada pošaljete kontakt formu, obrađuju se izabrane usluge, okvirni budžet, opis projekta, ime, email adresa, naziv kompanije i broj telefona ako ih unesete.',
          },
          {
            type: 'p',
            text: 'Pri korišćenju sajta hosting i povezani tehnički servisi mogu automatski obraditi ograničene tehničke podatke, kao što su IP adresa, tip uređaja i pregledača, vreme zahteva i tražena stranica, radi isporuke sadržaja, bezbednosti i otklanjanja grešaka.',
          },
          {
            type: 'p',
            text: 'Nemojte kroz formu slati osetljive podatke ni podatke drugih lica koji nisu potrebni za odgovor na upit.',
          },
        ],
      },
      {
        id: 'purpose',
        label: 'Svrhe i pravni osnov obrade',
        heading: 'Svrhe i pravni osnov obrade',
        blocks: [
          {
            type: 'p',
            text: 'Podaci se obrađuju samo u svrhe navedene u ovom odeljku. Podaci iz forme ne koriste se za newsletter ni za direktni marketing bez posebnog prethodnog pristanka.',
          },
          {
            type: 'list',
            items: [
              'Odgovaranje na upite, priprema ponude i preduzimanje radnji pre eventualnog zaključenja ugovora, na zahtev lica koje šalje upit.',
              'Vođenje poslovne komunikacije i zaštita sajta od zloupotrebe, na osnovu legitimnog interesa rukovaoca da odgovori na poruke i da spreči zloupotrebu forme.',
              'Ispunjavanje zakonskih obaveza i zaštita ili ostvarivanje pravnih zahteva, kada je primenljivo.',
            ],
          },
        ],
      },
      {
        id: 'data-sharing',
        label: 'Primaoci i spoljni servisi',
        heading: 'Primaoci i spoljni servisi',
        blocks: [
          {
            type: 'p',
            text: 'Podaci se ne prodaju. Dostupni su pružaocima tehničkih usluga samo u meri potrebnoj za rad sajta i obradu upita.',
          },
          {
            type: 'list',
            items: [
              'Poruku iz kontakt forme server ovog sajta šalje kroz sanduče na domenu ljsc-design.com na adresu hello@ljsc-design.com; pružalac hostinga i mejla je Hostinger. Poruka se ne čuva na sajtu, već samo u sandučetu primaoca. Radi zaštite od zloupotrebe forma čuva heš IP adrese (ne samu adresu) najduže 24 sata.',
              'Maestro Solutions održava sistem za uređivanje sadržaja sajta i isporučuje fotografije sajta sa svog servera, koji pri njihovom učitavanju može primiti tehničke podatke, uključujući IP adresu.',
              'Google Fonts isporučuje fontove sajta i pri njihovom učitavanju može primiti tehničke podatke, uključujući IP adresu.',
              'Upwork, LinkedIn, Fiverr, Dribbble i Instagram obrađuju podatke po svojim pravilima kada otvorite profil sa sajta ili komunicirate preko njihove platforme.',
              'Pružaoci hostinga i e-pošte obrađuju podatke potrebne za isporuku sajta, bezbednosne zapise i poslovnu komunikaciju.',
            ],
          },
        ],
      },
      {
        id: 'international-transfers',
        label: 'Prenos podataka u druge države',
        heading: 'Prenos podataka u druge države',
        blocks: [
          {
            type: 'p',
            text: 'Pojedini pružaoci usluga mogu obrađivati podatke izvan Srbije. Kada je primenljivo, prenos se zasniva na odgovarajućem pravnom mehanizmu i zaštitnim merama koje pružalac usluge primenjuje.',
          },
        ],
      },
      {
        id: 'retention',
        label: 'Rok čuvanja',
        heading: 'Rok čuvanja',
        blocks: [
          {
            type: 'p',
            text: 'Upiti i prateća komunikacija čuvaju se koliko je potrebno za odgovor i nastavak poslovnog odnosa, uobičajeno do 12 meseci od poslednje komunikacije, osim kada je duže čuvanje potrebno radi ugovora, zakonske obaveze ili pravnog zahteva.',
          },
          {
            type: 'p',
            text: 'Poruke se čuvaju u sandučetu primaoca dok su potrebne za odgovor. Tehnički zapisi čuvaju se prema rokovima pružaoca usluge.',
          },
        ],
      },
      {
        id: 'cookies',
        label: 'Kolačići i slične tehnologije',
        heading: 'Kolačići i slične tehnologije',
        blocks: [
          {
            type: 'p',
            text: 'Sajt ne koristi korisničke naloge, analitičke ni marketinške kolačiće. Ako se takve funkcije uvedu, ova politika će biti izmenjena i, kada je potrebno, biće zatražen pristanak.',
          },
          {
            type: 'p',
            text: 'Sajt u vašem pregledaču čuva samo tehnička podešavanja, na primer izabrani jezik i oznaku da je sajt osvežen posle nove verzije; ti podaci ostaju na vašem uređaju i ne služe za praćenje.',
          },
          {
            type: 'p',
            text: 'Spoljni servisi iz odeljka 4 primenjuju sopstvena pravila privatnosti kada ih učitate ili posetite.',
          },
        ],
      },
      {
        id: 'rights',
        label: 'Vaša prava',
        heading: 'Vaša prava',
        blocks: [
          {
            type: 'p',
            text: 'U skladu sa zakonom možete tražiti pristup svojim podacima, ispravku, brisanje, ograničenje obrade i prenosivost kada je primenljiva, i možete uložiti prigovor na obradu zasnovanu na legitimnom interesu. Kada se obrada zasniva na pristanku, pristanak možete povući u bilo kom trenutku.',
          },
          {
            type: 'p',
            text: 'Zahtev pošaljite na hello@ljsc-design.com. Radi zaštite podataka može biti potrebno da potvrdite identitet. Na zahtev se odgovara najkasnije u roku od 30 dana, a taj rok se može produžiti za još 60 dana kada je to neophodno, o čemu ćete biti obavešteni.',
          },
          {
            type: 'p',
            text: 'Imate pravo da podnesete pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti Republike Srbije (www.poverenik.rs).',
          },
        ],
      },
      {
        id: 'required-data',
        label: 'Obaveznost podataka i automatizovano odlučivanje',
        heading: 'Obaveznost podataka i automatizovano odlučivanje',
        blocks: [
          {
            type: 'p',
            text: 'Slanje podataka kroz formu je dobrovoljno i nije zakonska ni ugovorna obaveza, ali bez podataka označenih kao obavezni na upit nije moguće odgovoriti.',
          },
          {
            type: 'p',
            text: 'Odluke se ne donose isključivo automatizovanom obradom, uključujući profilisanje, koje bi proizvodile pravne posledice ili na sličan način značajno uticale na vas.',
          },
        ],
      },
      {
        id: 'security',
        label: 'Bezbednost i maloletnici',
        heading: 'Bezbednost i maloletnici',
        blocks: [
          {
            type: 'p',
            text: 'Primenjuju se razumne tehničke i organizacione mere zaštite, ali nijedan prenos preko interneta ni sistem čuvanja nije potpuno bez rizika.',
          },
          {
            type: 'p',
            text: 'Sajt nije namenjen tome da deca samostalno šalju podatke. Ako smatrate da je maloletno lice poslalo podatke bez odgovarajuće saglasnosti, javite se radi provere i brisanja.',
          },
        ],
      },
      {
        id: 'changes',
        label: 'Izmene politike',
        heading: 'Izmene politike',
        blocks: [
          {
            type: 'p',
            text: 'Ova politika može biti izmenjena kada se promene funkcije sajta, korišćeni servisi ili propisi. Važeća verzija i datum poslednjeg ažuriranja nalaze se na ovoj stranici.',
          },
        ],
      },
    ],
  },
}
