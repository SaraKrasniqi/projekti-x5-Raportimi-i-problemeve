# Lagjja Ime – Raportimi i Problemeve në Lagje

Projekt edukativ web për raportimin dhe menaxhimin e problemeve në komunitet: gropa në rrugë, ndriçim publik, mbeturina dhe kategori të tjera.

## 1. Përshkrimi dhe përdoruesit
Aplikacioni ndihmon banorët të regjistrojnë një problem duke zgjedhur kategorinë, lokacionin dhe përshkrimin. Versioni demonstrues është aplikacion web statik. Përdoruesit kryesorë janë banorët; administratori është rol i paraparë në modelin e databazës.

## 2. Funksionet
- Shtim i raportimit me validim.
- Shfaqje e raportimeve me datë dhe orë.
- Ndryshim dhe fshirje e raportimit.
- Kërkim sipas kategorisë, lokacionit dhe përshkrimit.
- Filtrim sipas kategorisë.
- Statistika të numrit të raportimeve sipas kategorive.
- Ruajtje në `localStorage`, kështu të dhënat mbesin pas rifreskimit në të njëjtin shfletues.
- Layout responsive për telefon, tablet dhe kompjuter.

## 3. Teknologjitë
HTML5 semantik, CSS3 responsive, JavaScript (DOM, `textContent`, `localStorage`), PHP 8+ dhe MySQL/MariaDB për demonstrimin e backend-it. XAMPP përdoret për mjedisin lokal PHP/MySQL.

## 4. Si të hapet
### Versioni frontend
1. Shkarko ose klono repository.
2. Hape folderin `Lagjja_Ime` në Visual Studio Code.
3. Hape `index.html` në shfletues ose përdor Live Server.
4. Provo formularin, kërkimin, filtrin, ndryshimin dhe fshirjen.

### Versioni PHP/MySQL
Ndiq `backend/README_BACKEND.md`. Importo `database/schema.sql` dhe `database/seed.sql` në phpMyAdmin dhe hape endpoint-in në localhost.

## 5. Struktura
```text
Lagjja_Ime/
├── index.html
├── css/style.css
├── js/app.js
├── assets/images/
├── backend/
│   ├── config.php
│   └── api/reports.php
├── database/
│   ├── schema.sql
│   └── seed.sql
├── docs/
│   ├── 1_Bazat/
│   ├── 2_Dizajni/
│   ├── 3_Testimi/
│   └── 4_Publikimi/
├── tests/
├── README.md
├── LICENSE
└── .gitignore
```

## 6. Publikimi
GitHub → repository publik → Settings → Pages → Deploy from a branch → `main` / `(root)` → Save. Prit publikimin dhe testo URL-në e dhënë nga GitHub Pages. GitHub Pages publikon frontend-in statik; PHP/MySQL kërkon server të veçantë.

## 7. Foto ekrani
Shto fotografitë reale të aplikacionit në `docs/screenshots/` (desktop, telefon, formular dhe raportime) dhe vendos lidhjet këtu:
- Desktop: `docs/screenshots/desktop.png`
- Telefon: `docs/screenshots/mobile.png`
- Formulari: `docs/screenshots/form.png`

## 8. Lidhja e Pages
Vendose URL-në reale të GitHub Pages këtu pas publikimit: `https://USERNAME.github.io/REPOSITORY/`.

## 9. Përdorimi i IA-së
IA u përdor si ndihmë për strukturimin e projektit, ide për dokumentacionin dhe rishikimin e kodit. Kodi duhet të testohet dhe kuptohet nga autori para dorëzimit.

## 10. Autori dhe licenca
Autori: ____________________ (plotëso emrin).
Licenca e projektit: MIT. Shih `LICENSE`.
Materialet vizuale të përfshira janë ilustrime SVG origjinale të krijuara për këtë projekt; nuk ka varësi nga foto ose ikona të jashtme. Fontet Google Fonts janë opsionale; nëse përdoren, shërbimi ofrohet nga Google Fonts sipas kushteve të tyre. Fallback: Arial.

## 11. Smoke test
Shih `docs/3_Testimi/smoke-test.md` për kontrollet bazë pas instalimit/publikimit.
