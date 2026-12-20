# 10 Test Cases

| ID | Parakushtet | Hapat | Të dhënat | Rezultati i pritur | Lloji |
|---|---|---|---|---|---|
| TC-01 | Faqja hapur | Plotëso të gjitha fushat dhe dërgo | Gropa; Rruga A; Përshkrim mbi 10 karaktere | Raportimi shfaqet në listë dhe numri rritet | Pozitiv |
| TC-02 | Faqja hapur | Dërgo formularin bosh | Bosh | Shfaqet mesazh gabimi; nuk shtohet raportim | Negativ |
| TC-03 | Faqja hapur | Plotëso lokacion të shkurtër | “AB” | Shfaqet mesazh për lokacionin | Negativ |
| TC-04 | Faqja hapur | Plotëso përshkrim 9 karaktere | “Problem!” | Shfaqet mesazh për përshkrimin | Kufitar |
| TC-05 | Ka raportime | Kërko tekst ekzistues | “shkollës” | Shfaqen vetëm raportimet që përputhen | Pozitiv |
| TC-06 | Ka kategori të ndryshme | Zgjidh filtrin “Mbeturina” | Mbeturina | Shfaqen vetëm raportimet e asaj kategorie | Pozitiv |
| TC-07 | Ka një raportim | Kliko Ndrysho, ndrysho lokacionin, ruaj | “Rruga B” | Kartela tregon lokacionin e ri | Pozitiv |
| TC-08 | Ka një raportim | Kliko Fshije dhe konfirmo | ID ekzistuese | Raportimi hiqet dhe statistika ulet | Pozitiv |
| TC-09 | Ka raportim të ruajtur | Rifresko faqen | localStorage ekzistues | Raportimi vazhdon të shfaqet | Pozitiv |
| TC-10 | Faqja hapur në ekran 360px | Hape menynë dhe formularin | Viewport 360×800 | Menyja punon; nuk ka scroll horizontal | Pozitiv |

## Klasa ekuivalence dhe vlera kufitare
Fusha `lokacioni`: klasë valide 3–120 karaktere; klasë jo valide 0–2 karaktere; klasë jo valide mbi 120 karaktere (HTML maxlength). Kufijtë: 2 (refuzohet), 3 (pranohet), 120 (pranohet), 121 (nuk mund të shkruhet).
Fusha `përshkrimi`: klasë valide 10–1000 karaktere; klasë jo valide 0–9; klasë jo valide mbi 1000 (maxlength). Kufijtë: 9 (refuzohet), 10 (pranohet), 1000 (pranohet), 1001 (nuk mund të shkruhet).
Kategoria: një nga katër vlerat e listës është valide; vlera bosh ose vlerë tjetër është jo valide.
