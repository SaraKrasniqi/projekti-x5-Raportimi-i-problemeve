# Dizajni i aplikacionit

## Palët e interesit
- Banori: raporton dhe kërkon probleme.
- Administratori (rol i paraparë): shqyrton raportimet në një version të ardhshëm.
- Mësimdhënësi: vlerëson funksionalitetin, dokumentacionin dhe testimin.

## Kërkesat funksionale
| ID | Kërkesa |
|---|---|
| FR-01 | Përdoruesi mund të shtojë raportim me kategori, lokacion dhe përshkrim. |
| FR-02 | Sistemi kontrollon fushat e detyrueshme dhe gjatësinë minimale. |
| FR-03 | Sistemi shfaq listën e raportimeve me datë dhe orë. |
| FR-04 | Përdoruesi mund të ndryshojë raportimin. |
| FR-05 | Përdoruesi mund të fshijë raportimin pas konfirmimit. |
| FR-06 | Përdoruesi mund të kërkojë dhe filtrojë raportimet. |

## Kërkesat jofunksionale
| ID | Kërkesa |
|---|---|
| NFR-01 | Faqja përshtatet në telefon, tablet dhe kompjuter. |
| NFR-02 | Ndërfaqja përdor kontrast të lexueshëm dhe etiketa të qarta. |
| NFR-03 | Të dhënat e demonstrimit ruhen pas rifreskimit në të njëjtin shfletues. |
| NFR-04 | Teksti i përdoruesit shfaqet me textContent për të shmangur interpretimin si HTML. |
| NFR-05 | Formulari jep mesazhe gabimi dhe suksesi. |
| NFR-06 | Projekti ka dokumentacion për instalim, publikim dhe testim. |

## Dy kërkesa të paqarta dhe riformulimi
1. “Faqja të jetë e shpejtë.” → “Faqja kryesore duhet të shfaqet pa gabime dhe pa varësi të rënda; elementet lokale duhet të ngarkohen nga skedarët e projektit.”
2. “Raportimi të jetë i sigurt.” → “Fushat valide kontrollohen në frontend; teksti shfaqet si tekst i thjeshtë. Në versionin real me llogari duhen autentikimi, autorizimi dhe mbrojtja CSRF në server.”

## Pesë user stories
1. Si banor, dua të shtoj një raportim, që problemi të regjistrohet.
2. Si banor, dua të shoh raportimet, që të kuptoj çfarë është raportuar.
3. Si banor, dua të kërkoj sipas lokacionit, që të gjej një raportim.
4. Si autor i raportimit, dua ta ndryshoj, që të korrigjoj informacionin.
5. Si përdorues, dua ta fshij një raportim të pasaktë, që lista të jetë e rregullt.

## Skica e ekranit
```text
+------------------------------------------------------+
| Logo LagjjaIme    Ballina  Si funksionon  Raporto    |
+------------------------------------------------------+
| Një lagje më e mirë fillon me ty.    [Ilustrim]      |
| [Raporto një problem]                                |
+------------------------------------------------------+
| Statistika: Gjithsej | Rrugë | Ndriçim | Mbeturina   |
+------------------------------------------------------+
| Formulari: Kategoria / Lokacioni / Përshkrimi        |
| [Dërgo raportimin]                                   |
+------------------------------------------------------+
| Raportimet: [Kërko...] [Filtro...]                   |
| Kartela raportimesh + Ndrysho / Fshije               |
+------------------------------------------------------+
```

## Tabela e entiteteve
| Entiteti | Atributi | Tipi | Rregulla |
|---|---|---|---|
| users | id | INT | PK, AUTO_INCREMENT |
| users | full_name | VARCHAR(100) | NOT NULL |
| users | email | VARCHAR(190) | NOT NULL, UNIQUE |
| users | role | ENUM | NOT NULL, DEFAULT resident |
| categories | id | TINYINT | PK |
| categories | name | VARCHAR(60) | NOT NULL, UNIQUE |
| reports | id | INT | PK |
| reports | user_id | INT | FK, NULL lejohet |
| reports | category_id | TINYINT | FK, NOT NULL |
| reports | location | VARCHAR(120) | NOT NULL, CHECK >= 3 |
| reports | description | TEXT | NOT NULL, CHECK >= 10 |
| reports | status | ENUM | DEFAULT new |

## Matrica CRUD sipas roleve
| Roli | Create | Read | Update | Delete |
|---|---:|---:|---:|---:|
| Vizitor/banor në demo | Po | Po | Po | Po |
| Administrator (model i ardhshëm) | Po | Po | Po | Po |
| Vizitor anonim në backend aktual | Po (POST) | Po (GET) | Jo | Jo |

## ERD
Shiko `erd.svg` dhe `erd.png` në këtë folder.
