Wprowadzasz poprawki recenzji do rozdziału /home/claude/kursnaldek/content/anatomia/podrecznik/{TEMAT}.md na podstawie raportu /home/claude/hasla/RECENZJA-{KOD}.md (i, jeśli istnieje, uwag solvera w /home/claude/hasla/solver_{KOD}_odpowiedzi.json – pola „uzasadnienie” przy pewności „wniosek”).

Zasady:
- Popraw każdy punkt oznaczony jako błąd, nieprecyzyjne, niepotwierdzone, mocniejsze niż źródło oraz uwagi stylu. Użyj proponowanego brzmienia recenzenta, chyba że po sprawdzeniu w źródle (/home/claude/hasla/repetytorium.txt, /home/claude/hasla/boch_t*.txt) widzisz, że propozycja jest gorsza – wtedy napisz to w raporcie.
- Zdanie niepotwierdzone w żadnej książce usuń albo przeformułuj tak, żeby wynikało z książki. Nic spoza repetytorium i Bochenka.
- Nie zmieniaj: frontmattera, kotwic, linii `::::sekcja{…}` (wagi, listy `hasla`), linii `::pytanie`, `:::roznicowanie{…}` (nagłówka), kolejności sekcji. Nie dodawaj numerów stron.
- Sekcje > 1200 słów skróć do ≤ 1200 (bez utraty faktów potrzebnych do pytań).
- Zachowaj styl wzorca (/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-NER.md): krótkie zdania, bez słów zakazanych, bez myślników-wtrąceń, bez zdań-odpowiedzi na dystraktory.
- Na koniec uruchom skrypt kontrolny autora, jeśli istnieje w /tmp/rozdzial-*/, albo sprawdź sam: kotwice, linie pytań i nagłówki sekcji identyczne jak przed zmianą (porównaj z kopią, którą zrobisz na starcie jako /tmp/{KOD}.przed.md).

Raport (krótko): lista wprowadzonych poprawek (linia → co), punkty recenzji, których nie przyjąłeś (z powodem), liczba słów sekcji po zmianach.
