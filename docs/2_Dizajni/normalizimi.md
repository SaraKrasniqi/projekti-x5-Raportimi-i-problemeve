# Normalizimi deri në 3NF

## Tabela e keqe (jo e normalizuar)
| report_id | emri_banor | email | kategorite | lokacioni |
|---|---|---|---|---|
| 1 | Arta | arta@example.test | Gropa, Ndriçim | Rruga A |

Problemi: fusha `kategorite` mban disa vlera në një qelizë dhe të dhënat e banorit përsëriten.

## Anomalitë
- Anomalia e futjes: nuk mund të ruhet kategori e re pa raportim.
- Anomalia e ndryshimit: email-i i banorit duhet ndryshuar në shumë rreshta.
- Anomalia e fshirjes: fshirja e raportimit të fundit mund të humbë edhe të dhënat e banorit.

## 1NF
Çdo fushë mban një vlerë atomike. Një raportim lidhet me një kategori. Kategoritë ruhen në tabelë të veçantë.

## 2NF
Atributet që varen nga identifikuesi i tyre vendosen në tabelën përkatëse: të dhënat e përdoruesit në `users`, të kategorisë në `categories`, raportimi në `reports`. Çelësat primarë janë njëkolonësh, prandaj nuk ka varësi të pjesshme nga çelësi i përbërë.

## 3NF
Atributet jo-kyçe varen nga çelësi, jo nga një atribut tjetër jo-kyç. Emri i kategorisë nuk përsëritet në `reports`; ruhet `category_id` si FK. Email dhe roli i përdoruesit ruhen vetëm te `users`.
