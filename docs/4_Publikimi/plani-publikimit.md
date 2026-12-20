# Plani i publikimit

## Mjedisi
Frontend statik në GitHub Pages; backend PHP/MySQL në XAMPP vetëm për demonstrim lokal ose në një host që mbështet PHP.

## Hapat
1. Kontrollo kodin dhe dokumentacionin.
2. Kryej smoke test dhe testet responsive.
3. Krijo repository publik në GitHub.
4. Ngarko strukturën e projektit në branch `main`.
5. Hape Settings → Pages.
6. Te Build and deployment zgjidh Deploy from a branch, branch `main`, folder `/ (root)`, pastaj Save.
7. Prit URL-në që jep GitHub Pages dhe hape në kompjuter e telefon.
8. Vendose URL-në reale në README.

## Komponentët e serverit
- GitHub Pages: HTML, CSS, JavaScript dhe SVG.
- XAMPP: Apache, PHP dhe MySQL për backend lokal.
- Browser: ekzekuton frontend-in dhe localStorage.

## Siguria
Mos publiko fjalëkalime ose të dhëna reale. Përdor prepared statements në PHP. Para përdorimit real shto autentikim, autorizim, CSRF, rate limiting, validim server-side dhe HTTPS.

## Rollback
Nëse versioni i ri ka defekt, kthe branch-in te commit-i i fundit stabil përmes Git revert ose rivendos versionin e mëparshëm, pastaj kontrollo Pages. Ruaj kopje të databazës para ndryshimeve në schema.
