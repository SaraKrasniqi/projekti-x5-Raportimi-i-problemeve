USE lagjja_ime;
INSERT INTO users (full_name,email,role) VALUES
('Banor Shembull','banor@example.test','resident'),
('Administrator Shembull','admin@example.test','admin');

INSERT INTO reports (user_id,category_id,location,description,status) VALUES
(1,1,'Rruga kryesore, pranë shkollës','Ka një gropë në asfalt që vështirëson kalimin e automjeteve.','new'),
(1,2,'Rruga e parkut','Dy llamba publike nuk ndizen gjatë natës.','in_progress'),
(1,3,'Afër kontejnerëve të lagjes','Mbeturinat janë grumbulluar dhe duhet të pastrohet hapësira.','new'),
(1,4,'Trotuari pranë qendrës','Një pjesë e trotuarit është dëmtuar.','resolved'),
(2,1,'Rruga e poshtme','Ka dëmtim të asfaltit në afërsi të kthesës.','new');
