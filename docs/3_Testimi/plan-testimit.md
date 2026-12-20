# Plani i testimit

- **Qëllimi:** verifikimi i funksioneve kryesore dhe përdorshmërisë së aplikacionit.
- **Fushëveprimi:** formulari, validimi, CRUD, kërkimi, filtri, statistikat, ruajtja dhe pamja responsive.
- **Mjedisi:** Chrome/Edge aktual, Windows, Android/iOS browser; VS Code/Live Server; PHP 8+ dhe MySQL/MariaDB në XAMPP për API.
- **Të dhënat:** raportime testuese me kategori të ndryshme, lokacione valide/jo valide dhe përshkrime në kufijtë e gjatësisë.
- **Orari:** testim pas çdo ndryshimi; smoke test para dorëzimit; testim në telefon para publikimit.
- **Kriteret e përfundimit:** 10 test cases të ekzekutuara; të gjitha rastet kritike kalojnë; pa gabime kritike në console; layout pa dalje horizontale në ekran 360px; ruajtja pas refresh funksionon.
- **Përgjegjësi:** autori i projektit; mësimdhënësi mund të verifikojë rezultatet.

## Katër skenarë testimi
1. Banori plotëson formularin me të dhëna valide dhe dërgon raportim.
2. Banori lë një fushë bosh ose shkruan përshkrim shumë të shkurtër dhe merr mesazh gabimi.
3. Banori kërkon sipas një fjale dhe filtron sipas kategorisë.
4. Banori ndryshon ose fshin një raportim dhe verifikon listën/statistikat.

## Rreziku: gjasa × dëmi
Shkalla 1–5. Pikët më të larta kanë prioritet më të madh.

| Funksioni | Gjasa | Dëmi | Rezultati | Prioriteti |
|---|---:|---:|---:|---|
| Shtimi/validimi | 4 | 5 | 20 | 1 – i lartë |
| Ruajtja localStorage | 3 | 5 | 15 | 2 – i lartë |
| Ndryshimi/fshirja | 3 | 4 | 12 | 3 – mesatar |
| Kërkimi/filtrimi | 2 | 3 | 6 | 4 – mesatar |

## Smoke test (5–6 kontrolle)
Shih `smoke-test.md`.
