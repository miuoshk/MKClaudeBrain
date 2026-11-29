Kontynuujesz P2 ujednolicenia treści (Kurs na LDEK, kursnaldek.pl). Zgoda na wgrywanie zmian do bazy produkcyjnej przez connector Supabase jest udzielona, łatkami SQL ze strażnikami md5 przed i po.

STAN (25.11 rano)
- PR #255 (P1) i #256 (P2 część 1) zmergowane do main. Pracuj na nowej gałęzi od main: tresc/p2-integracja-2, osobny PR, merge squashem po zielonych `npm test` i `npm run test:content`. Na main od dawna czerwone i nie od nas: audyty ekranów, „Baza (migracje i testy SQL)”, orphanPl w Strażnikach.
- Zrobione w P2: hasła bez domu 3498 → 0; import ustawia dom każdemu slugowi z hasla=; pytania bez § 2855 → 1236; każdy przedmiot ≤ 10% poza biochemią (40,7%: 823 pytania z BCH-04, 06, 16, 17, 18, które nie mają haseł).
- Repo: github.com/miuoshk/KursNaLDEK. Supabase project_id: unfcpipxraiyacyzqanh. Dokument audytu: Claude Doc 8b5606b5-e562-4c22-a62b-d995b33c5db9, sekcja „Plan ujednolicenia”, lista P2 – odhaczaj z notą „Zrobione <data>: …”.
- Zasady treści: ulepszamy, nie piszemy od nowa; zero meta o egzaminach/kluczach/wejściówkach poza Pułapką; bez „kluczowy”; walidator `npm run podrecznik:check`.

ZADANIA, w tej kolejności
1. Hasła dla BCH-04, 06, 16, 17, 18 skillem hasla-fabryka (z rozdziałów; biochemia jest wspólna dla stomatologii i lekarskiego). Import na produkcję, dom dla każdego hasła, przelicz pytania bez §. Cel: biochemia ≤ 10%.
2. Hasła kanoniczne dla 55 duplikatów między przedmiotami i odsyłacze ZAC↔END, SLU↔PED, BCH↔FAR, CHS↔ORT/PRO.
3. Jedna tabela dawek (ChPL + data) i odwołania z CHS-05, END-08, PED-07, farmakologii W10.
4. Solver dla rozdziałów bez wyniku; poniżej 0,85 – lista do poprawy.
5. Farmakologia do zenit-md-2: najpierw tylko plan do akceptacji, bez wdrażania.

Po każdym etapie krótki raport: co weszło na produkcję, liczby przed/po. Decyzje nieodwracalne albo niejednoznaczne – zapytaj.
