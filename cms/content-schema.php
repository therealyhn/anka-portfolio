<?php

declare(strict_types=1);

/*
 * Šema sadržaja sajta ljsc-design.com za Maestro CMS (ugovor 3.12 u maestro-cms, kartica MS.11a).
 *
 * Kopira se u `content-schema.php` instance (`MCMS_CONTENT_SCHEMA_FILE`); proverava je `provision`,
 * odnosno `php backend/bin/seed.php content`. Tipovi odgovaraju Sanity tipovima `heroSection`,
 * `servicesSection`, `aboutSection`, `footerSection` i `project`, a prenos sa Sanity-ja je u
 * `cms/sanity-map.json`. Sajt ima dva jezika u zasebnim poljima: `<ime>` je engleski tekst, a
 * `<ime>_sr` srpski, koji sajt prikazuje na srpskoj verziji kad nije prazan (Dopuna 3.12 od
 * 20.10.2026). Granice dužine i obavezna polja su kao u Sanity šemi sajta. Opis slike u unosu (`alt: true`,
 * ugovor 3.12, Dopuna 12.11.2026, kartica SN.06) imaju slika kartice i slike galerije projekta, kao podpolje
 * `alt` u Sanity-ju; granica opisa je 200 znakova iz ugovora, ne 120 iz Sanity-ja. Sajt ove podatke čita pri
 * izradi (`scripts/fetch-cms-content.mjs`), pa ključ tipa ili polja ne menjaj bez izmene `src/lib/cms.js`.
 *
 * Ekran unosa (maestro-cms, kartica DR.52, ugovor 3.12, Dopuna 26.12.2026): `sections`, `languages` i
 * `pagePath` menjaju samo ekran u CMS-u, a javni odgovor ostaje isti. Engleski tekst je osnova, pa
 * `translationOf` stoji na srpskom polju. `pagePath` zavisi od rute `/projects/:slug` u `src/App.jsx`: jezik
 * nije deo adrese, pa je putanja ista za oba jezika. U celini srpsko polje stoji pre engleskog, jer spisak na
 * telefonu prikazuje prvo popunjeno polje. `client_sr` namerno nema `translationOf`: ime klijenta je najčešće
 * isto na oba jezika, sajt tada prikazuje englesko, pa se prazno polje ne broji kao prevod koji nedostaje.
 */

// Jezici ekrana unosa: na ekranu je jedan jezik, a prvi je izabran kad se unos otvori.
$languages = [
    ['key' => 'sr', 'name' => 'Srpski'],
    ['key' => 'en', 'name' => 'Engleski'],
];

return [
    [
        'key' => 'uvod',
        'name' => 'Uvod',
        'kind' => 'single',
        'icon' => 'house',
        'titleField' => 'title_line_one',
        'languages' => $languages,
        'fields' => [
            ['key' => 'title_line_one', 'type' => 'text', 'label' => 'Naslov, prvi red (engleski)', 'required' => true, 'maxLength' => 60, 'language' => 'en'],
            ['key' => 'title_line_one_sr', 'type' => 'text', 'label' => 'Naslov, prvi red (srpski)', 'maxLength' => 60, 'language' => 'sr', 'translationOf' => 'title_line_one'],
            ['key' => 'title_accent', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (engleski)', 'required' => true, 'maxLength' => 24, 'language' => 'en'],
            ['key' => 'title_accent_sr', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (srpski)', 'maxLength' => 24, 'language' => 'sr', 'translationOf' => 'title_accent'],
            ['key' => 'title_line_two', 'type' => 'text', 'label' => 'Naslov, drugi red (engleski)', 'required' => true, 'maxLength' => 40, 'language' => 'en'],
            ['key' => 'title_line_two_sr', 'type' => 'text', 'label' => 'Naslov, drugi red (srpski)', 'maxLength' => 40, 'language' => 'sr', 'translationOf' => 'title_line_two'],
            ['key' => 'description', 'type' => 'textarea', 'label' => 'Opis (engleski)', 'required' => true, 'maxLength' => 220, 'language' => 'en'],
            ['key' => 'description_sr', 'type' => 'textarea', 'label' => 'Opis (srpski)', 'maxLength' => 220, 'language' => 'sr', 'translationOf' => 'description'],
        ],
    ],

    [
        'key' => 'usluge',
        'name' => 'Usluge',
        'kind' => 'single',
        'icon' => 'briefcase',
        'titleField' => 'title_line_one',
        'languages' => $languages,
        'fields' => [
            ['key' => 'eyebrow_label', 'type' => 'text', 'label' => 'Natpis iznad naslova (engleski)', 'required' => true, 'maxLength' => 40, 'language' => 'en'],
            ['key' => 'eyebrow_label_sr', 'type' => 'text', 'label' => 'Natpis iznad naslova (srpski)', 'maxLength' => 40, 'language' => 'sr', 'translationOf' => 'eyebrow_label'],
            ['key' => 'title_line_one', 'type' => 'text', 'label' => 'Naslov, prvi red (engleski)', 'required' => true, 'maxLength' => 40, 'language' => 'en'],
            ['key' => 'title_line_one_sr', 'type' => 'text', 'label' => 'Naslov, prvi red (srpski)', 'maxLength' => 40, 'language' => 'sr', 'translationOf' => 'title_line_one'],
            ['key' => 'title_accent', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (engleski)', 'required' => true, 'maxLength' => 30, 'language' => 'en'],
            ['key' => 'title_accent_sr', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (srpski)', 'maxLength' => 30, 'language' => 'sr', 'translationOf' => 'title_accent'],
            ['key' => 'title_line_two', 'type' => 'text', 'label' => 'Naslov, drugi red (engleski)', 'required' => true, 'maxLength' => 60, 'language' => 'en'],
            ['key' => 'title_line_two_sr', 'type' => 'text', 'label' => 'Naslov, drugi red (srpski)', 'maxLength' => 60, 'language' => 'sr', 'translationOf' => 'title_line_two'],
            ['key' => 'description', 'type' => 'textarea', 'label' => 'Opis (engleski)', 'required' => true, 'maxLength' => 260, 'language' => 'en'],
            ['key' => 'description_sr', 'type' => 'textarea', 'label' => 'Opis (srpski)', 'maxLength' => 260, 'language' => 'sr', 'translationOf' => 'description'],
            [
                'key' => 'items',
                'type' => 'repeater',
                'label' => 'Usluge',
                'help' => 'Redosled na sajtu prati redosled u ovoj listi.',
                'required' => true,
                'min' => 1,
                'max' => 8,
                'fields' => [
                    ['key' => 'label', 'type' => 'text', 'label' => 'Naziv (engleski)', 'required' => true, 'maxLength' => 80, 'language' => 'en'],
                    ['key' => 'label_sr', 'type' => 'text', 'label' => 'Naziv (srpski)', 'maxLength' => 80, 'language' => 'sr', 'translationOf' => 'label'],
                    ['key' => 'hover_label', 'type' => 'text', 'label' => 'Tekst pri prelasku mišem (engleski)', 'required' => true, 'maxLength' => 120, 'language' => 'en'],
                    ['key' => 'hover_label_sr', 'type' => 'text', 'label' => 'Tekst pri prelasku mišem (srpski)', 'maxLength' => 120, 'language' => 'sr', 'translationOf' => 'hover_label'],
                    ['key' => 'description', 'type' => 'textarea', 'label' => 'Opis (engleski)', 'required' => true, 'maxLength' => 320, 'language' => 'en'],
                    ['key' => 'description_sr', 'type' => 'textarea', 'label' => 'Opis (srpski)', 'maxLength' => 320, 'language' => 'sr', 'translationOf' => 'description'],
                    ['key' => 'tags', 'type' => 'textarea', 'label' => 'Oznake (engleski)', 'help' => 'Jedna oznaka u redu.', 'language' => 'en'],
                    ['key' => 'tags_sr', 'type' => 'textarea', 'label' => 'Oznake (srpski)', 'help' => 'Jedna oznaka u redu.', 'language' => 'sr', 'translationOf' => 'tags'],
                    ['key' => 'preview_project', 'type' => 'reference', 'label' => 'Projekat za pregled', 'help' => 'Pregled prikazuje sliku kartice ovog projekta kad slika za pregled nije postavljena.', 'to' => 'projekti'],
                    ['key' => 'preview_image', 'type' => 'media', 'label' => 'Slika za pregled', 'help' => 'Ima prednost pred slikom projekta.', 'kinds' => ['image']],
                ],
            ],
        ],
    ],

    [
        'key' => 'o-meni',
        'name' => 'O meni',
        'kind' => 'single',
        'icon' => 'user-round',
        'titleField' => 'title_line_one',
        'languages' => $languages,
        'sections' => [
            ['key' => 'naslov', 'name' => 'naslov', 'fields' => ['eyebrow_label_sr', 'eyebrow_label', 'title_line_one_sr', 'title_line_one', 'title_accent_sr', 'title_accent', 'title_line_two_sr', 'title_line_two']],
            ['key' => 'opis', 'name' => 'opis i portret', 'fields' => ['description_sr', 'description', 'portrait_image']],
            ['key' => 'iskustvo', 'name' => 'iskustvo', 'fields' => ['experience_title_sr', 'experience_title', 'experience_text_sr', 'experience_text', 'years_value', 'years_label_sr', 'years_label', 'assets_value', 'assets_label_sr', 'assets_label']],
            ['key' => 'lokacija', 'name' => 'lokacija', 'fields' => ['earth_image', 'location_title_sr', 'location_title', 'location_status_sr', 'location_status']],
            ['key' => 'alati', 'name' => 'alati', 'fields' => ['tools']],
            ['key' => 'preporuke', 'name' => 'preporuke', 'fields' => ['testimonials']],
        ],
        'fields' => [
            ['key' => 'eyebrow_label', 'type' => 'text', 'label' => 'Natpis iznad naslova (engleski)', 'required' => true, 'maxLength' => 40, 'language' => 'en'],
            ['key' => 'eyebrow_label_sr', 'type' => 'text', 'label' => 'Natpis iznad naslova (srpski)', 'maxLength' => 40, 'language' => 'sr', 'translationOf' => 'eyebrow_label'],
            ['key' => 'title_line_one', 'type' => 'text', 'label' => 'Naslov, prvi red (engleski)', 'required' => true, 'maxLength' => 40, 'language' => 'en'],
            ['key' => 'title_line_one_sr', 'type' => 'text', 'label' => 'Naslov, prvi red (srpski)', 'maxLength' => 40, 'language' => 'sr', 'translationOf' => 'title_line_one'],
            ['key' => 'title_accent', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (engleski)', 'required' => true, 'maxLength' => 30, 'language' => 'en'],
            ['key' => 'title_accent_sr', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (srpski)', 'maxLength' => 30, 'language' => 'sr', 'translationOf' => 'title_accent'],
            ['key' => 'title_line_two', 'type' => 'text', 'label' => 'Naslov, drugi red (engleski)', 'required' => true, 'maxLength' => 40, 'language' => 'en'],
            ['key' => 'title_line_two_sr', 'type' => 'text', 'label' => 'Naslov, drugi red (srpski)', 'maxLength' => 40, 'language' => 'sr', 'translationOf' => 'title_line_two'],
            ['key' => 'description', 'type' => 'textarea', 'label' => 'Opis (engleski)', 'required' => true, 'maxLength' => 220, 'language' => 'en'],
            ['key' => 'description_sr', 'type' => 'textarea', 'label' => 'Opis (srpski)', 'maxLength' => 220, 'language' => 'sr', 'translationOf' => 'description'],
            ['key' => 'experience_title', 'type' => 'text', 'label' => 'Iskustvo, naslov (engleski)', 'required' => true, 'maxLength' => 80, 'language' => 'en'],
            ['key' => 'experience_title_sr', 'type' => 'text', 'label' => 'Iskustvo, naslov (srpski)', 'maxLength' => 80, 'language' => 'sr', 'translationOf' => 'experience_title'],
            ['key' => 'experience_text', 'type' => 'textarea', 'label' => 'Iskustvo, tekst (engleski)', 'required' => true, 'maxLength' => 600, 'language' => 'en'],
            ['key' => 'experience_text_sr', 'type' => 'textarea', 'label' => 'Iskustvo, tekst (srpski)', 'maxLength' => 600, 'language' => 'sr', 'translationOf' => 'experience_text'],
            ['key' => 'portrait_image', 'type' => 'media', 'label' => 'Portret', 'required' => true, 'kinds' => ['image']],
            ['key' => 'earth_image', 'type' => 'media', 'label' => 'Pozadina lokacije', 'required' => true, 'kinds' => ['image']],
            ['key' => 'location_title', 'type' => 'text', 'label' => 'Lokacija, naslov (engleski)', 'required' => true, 'maxLength' => 100, 'language' => 'en'],
            ['key' => 'location_title_sr', 'type' => 'text', 'label' => 'Lokacija, naslov (srpski)', 'maxLength' => 100, 'language' => 'sr', 'translationOf' => 'location_title'],
            ['key' => 'location_status', 'type' => 'text', 'label' => 'Lokacija, status (engleski)', 'required' => true, 'maxLength' => 60, 'language' => 'en'],
            ['key' => 'location_status_sr', 'type' => 'text', 'label' => 'Lokacija, status (srpski)', 'maxLength' => 60, 'language' => 'sr', 'translationOf' => 'location_status'],
            ['key' => 'years_value', 'type' => 'text', 'label' => 'Godine iskustva, broj', 'help' => 'Na primer: 2.5+', 'required' => true, 'maxLength' => 20],
            ['key' => 'years_label', 'type' => 'text', 'label' => 'Godine iskustva, opis (engleski)', 'required' => true, 'maxLength' => 120, 'language' => 'en'],
            ['key' => 'years_label_sr', 'type' => 'text', 'label' => 'Godine iskustva, opis (srpski)', 'maxLength' => 120, 'language' => 'sr', 'translationOf' => 'years_label'],
            ['key' => 'assets_value', 'type' => 'text', 'label' => 'Vrste radova, broj', 'help' => 'Na primer: 20+', 'required' => true, 'maxLength' => 20],
            ['key' => 'assets_label', 'type' => 'text', 'label' => 'Vrste radova, opis (engleski)', 'required' => true, 'maxLength' => 140, 'language' => 'en'],
            ['key' => 'assets_label_sr', 'type' => 'text', 'label' => 'Vrste radova, opis (srpski)', 'maxLength' => 140, 'language' => 'sr', 'translationOf' => 'assets_label'],
            [
                'key' => 'tools',
                'type' => 'repeater',
                'label' => 'Alati',
                'help' => 'Redosled na sajtu prati redosled u ovoj listi.',
                'required' => true,
                'min' => 1,
                'max' => 12,
                'fields' => [
                    ['key' => 'title', 'type' => 'text', 'label' => 'Naziv', 'required' => true, 'maxLength' => 60],
                    ['key' => 'description', 'type' => 'text', 'label' => 'Opis (engleski)', 'required' => true, 'maxLength' => 160, 'language' => 'en'],
                    ['key' => 'description_sr', 'type' => 'text', 'label' => 'Opis (srpski)', 'maxLength' => 160, 'language' => 'sr', 'translationOf' => 'description'],
                    ['key' => 'icon', 'type' => 'media', 'label' => 'Ikonica', 'required' => true, 'kinds' => ['image']],
                ],
            ],
            [
                'key' => 'testimonials',
                'type' => 'repeater',
                'label' => 'Preporuke',
                'help' => 'Svaka preporuka je jedan slajd u odeljku O meni.',
                'required' => true,
                'min' => 1,
                'max' => 20,
                'fields' => [
                    ['key' => 'quote_line_one', 'type' => 'textarea', 'label' => 'Citat, prvi deo (engleski)', 'required' => true, 'maxLength' => 260, 'language' => 'en'],
                    ['key' => 'quote_line_one_sr', 'type' => 'textarea', 'label' => 'Citat, prvi deo (srpski)', 'maxLength' => 260, 'language' => 'sr', 'translationOf' => 'quote_line_one'],
                    ['key' => 'quote_line_two', 'type' => 'textarea', 'label' => 'Citat, drugi deo (engleski)', 'maxLength' => 360, 'language' => 'en'],
                    ['key' => 'quote_line_two_sr', 'type' => 'textarea', 'label' => 'Citat, drugi deo (srpski)', 'maxLength' => 360, 'language' => 'sr', 'translationOf' => 'quote_line_two'],
                    ['key' => 'name', 'type' => 'text', 'label' => 'Ime autora', 'required' => true, 'maxLength' => 80],
                    ['key' => 'role', 'type' => 'text', 'label' => 'Uloga autora (engleski)', 'required' => true, 'maxLength' => 140, 'language' => 'en'],
                    ['key' => 'role_sr', 'type' => 'text', 'label' => 'Uloga autora (srpski)', 'maxLength' => 140, 'language' => 'sr', 'translationOf' => 'role'],
                    ['key' => 'avatar', 'type' => 'media', 'label' => 'Fotografija autora', 'required' => true, 'kinds' => ['image']],
                ],
            ],
        ],
    ],

    [
        'key' => 'podnozje',
        'name' => 'Podnožje',
        'kind' => 'single',
        'icon' => 'panel-bottom',
        'titleField' => 'title_line_one',
        'languages' => $languages,
        'sections' => [
            ['key' => 'poziv', 'name' => 'naslov i poziv', 'fields' => ['availability_label_sr', 'availability_label', 'title_line_one_sr', 'title_line_one', 'title_accent_sr', 'title_accent', 'description_sr', 'description', 'cta_label_sr', 'cta_label', 'cta_href']],
            ['key' => 'veze', 'name' => 'veze i prava', 'fields' => ['portfolio_label_sr', 'portfolio_label', 'privacy_label_sr', 'privacy_label', 'privacy_href', 'copyright_text']],
            ['key' => 'mreze', 'name' => 'društvene mreže', 'fields' => ['socials']],
        ],
        'fields' => [
            ['key' => 'availability_label', 'type' => 'text', 'label' => 'Natpis o dostupnosti (engleski)', 'required' => true, 'maxLength' => 60, 'language' => 'en'],
            ['key' => 'availability_label_sr', 'type' => 'text', 'label' => 'Natpis o dostupnosti (srpski)', 'maxLength' => 60, 'language' => 'sr', 'translationOf' => 'availability_label'],
            ['key' => 'title_line_one', 'type' => 'text', 'label' => 'Naslov, prvi red (engleski)', 'required' => true, 'maxLength' => 30, 'language' => 'en'],
            ['key' => 'title_line_one_sr', 'type' => 'text', 'label' => 'Naslov, prvi red (srpski)', 'maxLength' => 30, 'language' => 'sr', 'translationOf' => 'title_line_one'],
            ['key' => 'title_accent', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (engleski)', 'required' => true, 'maxLength' => 30, 'language' => 'en'],
            ['key' => 'title_accent_sr', 'type' => 'text', 'label' => 'Naslov, reč u kurzivu (srpski)', 'maxLength' => 30, 'language' => 'sr', 'translationOf' => 'title_accent'],
            ['key' => 'description', 'type' => 'textarea', 'label' => 'Opis (engleski)', 'required' => true, 'maxLength' => 220, 'language' => 'en'],
            ['key' => 'description_sr', 'type' => 'textarea', 'label' => 'Opis (srpski)', 'maxLength' => 220, 'language' => 'sr', 'translationOf' => 'description'],
            ['key' => 'cta_label', 'type' => 'text', 'label' => 'Dugme, tekst (engleski)', 'required' => true, 'maxLength' => 60, 'language' => 'en'],
            ['key' => 'cta_label_sr', 'type' => 'text', 'label' => 'Dugme, tekst (srpski)', 'maxLength' => 60, 'language' => 'sr', 'translationOf' => 'cta_label'],
            ['key' => 'cta_href', 'type' => 'text', 'label' => 'Dugme, adresa', 'help' => 'Odeljak na sajtu, na primer /#contact, ili puna adresa drugog sajta sa https://.', 'required' => true, 'maxLength' => 200],
            ['key' => 'copyright_text', 'type' => 'text', 'label' => 'Autorska prava', 'help' => 'Na primer: Anka Ljusic, 2026', 'required' => true, 'maxLength' => 120],
            ['key' => 'portfolio_label', 'type' => 'text', 'label' => 'Natpis portfolija (engleski)', 'required' => true, 'maxLength' => 80, 'language' => 'en'],
            ['key' => 'portfolio_label_sr', 'type' => 'text', 'label' => 'Natpis portfolija (srpski)', 'maxLength' => 80, 'language' => 'sr', 'translationOf' => 'portfolio_label'],
            ['key' => 'privacy_label', 'type' => 'text', 'label' => 'Politika privatnosti, tekst linka (engleski)', 'required' => true, 'maxLength' => 80, 'language' => 'en'],
            ['key' => 'privacy_label_sr', 'type' => 'text', 'label' => 'Politika privatnosti, tekst linka (srpski)', 'maxLength' => 80, 'language' => 'sr', 'translationOf' => 'privacy_label'],
            ['key' => 'privacy_href', 'type' => 'text', 'label' => 'Politika privatnosti, adresa', 'help' => 'Na primer: /privacy', 'required' => true, 'maxLength' => 200],
            [
                'key' => 'socials',
                'type' => 'repeater',
                'label' => 'Društvene mreže',
                'help' => 'Redosled na sajtu prati redosled u ovoj listi.',
                'required' => true,
                'min' => 1,
                'max' => 8,
                'fields' => [
                    [
                        'key' => 'platform',
                        'type' => 'select',
                        'label' => 'Mreža',
                        'required' => true,
                        'options' => [
                            ['value' => 'linkedin', 'label' => 'LinkedIn'],
                            ['value' => 'upwork', 'label' => 'Upwork'],
                            ['value' => 'fiverr', 'label' => 'Fiverr'],
                            ['value' => 'dribbble', 'label' => 'Dribbble'],
                            ['value' => 'instagram', 'label' => 'Instagram'],
                        ],
                    ],
                    ['key' => 'url', 'type' => 'url', 'label' => 'Adresa profila', 'required' => true, 'maxLength' => 300],
                ],
            ],
        ],
    ],

    [
        'key' => 'projekti',
        'name' => 'Projekti',
        'kind' => 'collection',
        'icon' => 'folder',
        'titleField' => 'title',
        'languages' => $languages,
        'pagePath' => '/projects/{slug}',
        'sections' => [
            ['key' => 'naziv', 'name' => 'naziv i opis', 'fields' => ['title_sr', 'title', 'overview_sr', 'overview', 'thumbnail', 'sort_order']],
            ['key' => 'podaci', 'name' => 'podaci o projektu', 'fields' => ['client_sr', 'client', 'role_sr', 'role', 'year', 'location_sr', 'location', 'duration_sr', 'duration']],
            ['key' => 'usluge', 'name' => 'usluge i alati', 'fields' => ['services_sr', 'services', 'stack_sr', 'stack']],
            ['key' => 'galerija', 'name' => 'galerija', 'fields' => ['gallery_images']],
        ],
        'fields' => [
            ['key' => 'title', 'type' => 'text', 'label' => 'Naslov (engleski)', 'required' => true, 'maxLength' => 80, 'language' => 'en'],
            ['key' => 'title_sr', 'type' => 'text', 'label' => 'Naslov (srpski)', 'maxLength' => 80, 'language' => 'sr', 'translationOf' => 'title'],
            ['key' => 'client', 'type' => 'text', 'label' => 'Klijent (engleski)', 'required' => true, 'maxLength' => 80, 'language' => 'en'],
            ['key' => 'client_sr', 'type' => 'text', 'label' => 'Klijent (srpski)', 'maxLength' => 80, 'language' => 'sr'],
            ['key' => 'role', 'type' => 'text', 'label' => 'Uloga (engleski)', 'maxLength' => 60, 'language' => 'en'],
            ['key' => 'role_sr', 'type' => 'text', 'label' => 'Uloga (srpski)', 'maxLength' => 60, 'language' => 'sr', 'translationOf' => 'role'],
            ['key' => 'thumbnail', 'type' => 'media', 'label' => 'Slika kartice', 'required' => true, 'kinds' => ['image'], 'alt' => true],
            ['key' => 'overview', 'type' => 'textarea', 'label' => 'Pregled (engleski)', 'maxLength' => 900, 'language' => 'en'],
            ['key' => 'overview_sr', 'type' => 'textarea', 'label' => 'Pregled (srpski)', 'maxLength' => 900, 'language' => 'sr', 'translationOf' => 'overview'],
            ['key' => 'year', 'type' => 'text', 'label' => 'Godina', 'maxLength' => 30],
            ['key' => 'location', 'type' => 'text', 'label' => 'Lokacija (engleski)', 'maxLength' => 80, 'language' => 'en'],
            ['key' => 'location_sr', 'type' => 'text', 'label' => 'Lokacija (srpski)', 'maxLength' => 80, 'language' => 'sr', 'translationOf' => 'location'],
            ['key' => 'duration', 'type' => 'text', 'label' => 'Trajanje (engleski)', 'maxLength' => 80, 'language' => 'en'],
            ['key' => 'duration_sr', 'type' => 'text', 'label' => 'Trajanje (srpski)', 'maxLength' => 80, 'language' => 'sr', 'translationOf' => 'duration'],
            ['key' => 'stack', 'type' => 'text', 'label' => 'Alati (engleski)', 'maxLength' => 120, 'language' => 'en'],
            ['key' => 'stack_sr', 'type' => 'text', 'label' => 'Alati (srpski)', 'maxLength' => 120, 'language' => 'sr', 'translationOf' => 'stack'],
            ['key' => 'services', 'type' => 'textarea', 'label' => 'Usluge (engleski)', 'help' => 'Jedna usluga u redu.', 'language' => 'en'],
            ['key' => 'services_sr', 'type' => 'textarea', 'label' => 'Usluge (srpski)', 'help' => 'Jedna usluga u redu.', 'language' => 'sr', 'translationOf' => 'services'],
            [
                'key' => 'gallery_images',
                'type' => 'repeater',
                'label' => 'Galerija',
                'help' => 'Slike na stranici projekta, istim redom.',
                'fields' => [
                    ['key' => 'image', 'type' => 'media', 'label' => 'Slika', 'required' => true, 'kinds' => ['image'], 'alt' => true],
                ],
            ],
            ['key' => 'sort_order', 'type' => 'number', 'label' => 'Redosled', 'help' => 'Manji broj je ranije u listi projekata.', 'min' => 0],
        ],
    ],
];
