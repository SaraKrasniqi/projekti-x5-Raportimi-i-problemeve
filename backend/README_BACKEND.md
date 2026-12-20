# Backend PHP + MySQL (XAMPP)

Backend-i është i ndarë nga demonstrimi statik i GitHub Pages. Për ta provuar:
1. Nise Apache dhe MySQL në XAMPP.
2. Kopjo folderin `Lagjja_Ime` në `C:\xampp\htdocs\`.
3. Hape `http://localhost/phpmyadmin`.
4. Importo `database/schema.sql`, pastaj `database/seed.sql`.
5. Kontrollo `backend/config.php` dhe përshtati kredencialet lokale.
6. Hape `http://localhost/Lagjja_Ime/backend/api/reports.php`.
   Duhet të kthehet JSON me raportimet shembull.

API:
- `GET /backend/api/reports.php` – lexon raportimet.
- `POST /backend/api/reports.php` – shton raportim JSON me `category`, `location`, `description`.

Kujdes: ky backend është bazë demonstrimi shkollor. Para përdorimit real duhen autentikimi, autorizimi, CSRF protection, kufizim kërkesash, regjistrim auditimi dhe konfigurim i sigurt i serverit. Frontendi i GitHub Pages përdor localStorage dhe nuk lidhet automatikisht me PHP.
