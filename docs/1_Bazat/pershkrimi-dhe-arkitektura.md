# Bazat e zhvillimit të aplikacioneve

## Përshkrimi i aplikacionit
Lagjja Ime është aplikacion web që zgjidh problemin e raportimit joformal të problemeve në lagje. Banorët mund të regjistrojnë dëmtime të rrugëve, probleme të ndriçimit dhe mbeturina. Qëllimi është që informacioni të mblidhet në një format të qartë e të organizuar. Lloji: aplikacion web responsive.

## Arkitektura
```mermaid
flowchart LR
  U[Përdoruesi] --> F[Frontend: HTML CSS JavaScript]
  F --> L[(localStorage - demo)]
  F -. versioni server .-> API[Backend PHP API]
  API --> DB[(MySQL)]
```
Versioni publik statik përdor localStorage. Backend-i PHP/MySQL është i përfshirë për ekzekutim lokal në XAMPP dhe nuk aktivizohet nga GitHub Pages.

## Fazat e SDLC
1. Planifikimi – identifikimi i problemit, qëllimit dhe kufizimeve.
2. Analiza – përcaktimi i përdoruesve dhe kërkesave.
3. Dizajnimi – skicimi i ndërfaqes, arkitekturës dhe databazës.
4. Zhvillimi – krijimi i HTML, CSS, JavaScript, PHP dhe SQL.
5. Testimi – kontrolli i funksioneve, validimit dhe pamjes responsive.
6. Publikimi – vendosja e frontend-it në GitHub Pages.
7. Mirëmbajtja – korrigjimi i gabimeve dhe përmirësimi i funksioneve.

## Përdorimi i teknologjive
- HTML: strukturon përmbajtjen me header, nav, main, section, form dhe footer.
- CSS: stilizon faqen, ngjyrat, layout-in dhe përshtatjen për ekrane të vogla.
- JavaScript: validon formularin, menaxhon CRUD, kërkimin, filtrimin, statistikat dhe localStorage.
- SQL: krijon tabelat, lidhjet, kufizimet dhe të dhënat fillestare.
- PHP: ofron endpoint demonstrues për lexim dhe shtim në MySQL.

## Tabela e ruajtjes së të dhënave
| Të dhënat | Ku ruhen | Pse |
|---|---|---|
| Raportimet në demo | localStorage | Ruajtje pas rifreskimit në të njëjtin browser |
| Kategoritë | MySQL `categories` | Lista e kategorive |
| Përdoruesit | MySQL `users` | Model për identifikim/role në zgjerim |
| Raportimet server | MySQL `reports` | Ruajtje relacionale |

## Flowchart i funksionit “Shto raportim”
```mermaid
flowchart TD
 A([Fillimi]) --> B[Plotëso formularin]
 B --> C{Fushat valide?}
 C -- Jo --> D[Shfaq mesazh gabimi]
 D --> B
 C -- Po --> E{Në ndryshim?}
 E -- Po --> F[Përditëso raportimin]
 E -- Jo --> G[Krijo raportim të ri]
 F --> H[Ruaje në localStorage]
 G --> H
 H --> I[Rifresko listën dhe statistikat]
 I --> J([Fundi])
```

## Pseudokodi
```text
LEXO kategorinë, lokacionin, përshkrimin
NËSE ndonjë fushë është bosh
    SHFAQ gabim
PËRNDRYSHE NËSE lokacioni < 3 ose përshkrimi < 10 karaktere
    SHFAQ gabim
PËRNDRYSHE
    NËSE ekziston ID në ndryshim
        PËRDITËSO raportimin
    PËRNDRYSHE
        KRIJO raportim të ri
    RUAJ listën në localStorage
    SHFAQ raportimet dhe statistikat
FUND
```

## Licenca dhe materialet
Projekti përdor MIT License. Ilustrimet SVG janë origjinale të krijuara për këtë projekt. Nuk janë përfshirë foto të palëve të treta. Google Fonts është opsional dhe duhet të respektohen kushtet e Google Fonts; sistemi ka font fallback.

## Llogaritja e kostos (shembull edukativ)
Supozim: 12 orë punë × 5 €/orë + 0 € materiale + 0 € hosting statik GitHub Pages = 60 €. Fitimi nuk llogaritet për projekt shkollor, prandaj 0 €. Shuma është vlerësim ilustrues, jo ofertë tregtare.
