# Korekta po ślepej recenzji — choroby błony śluzowej

Niezależny recenzent rozwiązał Twoje pytania bez klucza, a potem ocenił bloki. Jego wynik:
`/home/claude/slu-rev/<p>/recenzja.md` (tabela + ZARZUTY KRYTYCZNE z propozycjami) oraz
`/home/claude/slu-rev/<p>/porownanie.json` (jego odpowiedzi z etapu 1 vs klucz).

Zadanie: rozpatrzyć KAŻDY zarzut (krytyczny i niekrytyczny) i każdą rozbieżność klucza.

- Zarzut trafny → popraw: bloki w `praca/<p>.body.txt`, treść pytania w `praca/<p>.fix.jsonl`
  (nadpisz linię dla tego ID kompletną wersją — ostatnia linia dla ID wygrywa). Sprawdzaj w książce,
  nie z pamięci; nowy fakt = nowy `dowód:`.
- Zarzut chybiony → zostaw, ale dopisz w PROJEKT pytania `recenzja: odrzucona — <powód + [s.N]>`.
- Przyjęty → `recenzja: przyjęta — <co zmieniono>`.
- Rozbieżność klucza (recenzent wybrał inaczej) albo uwaga DWIE/SPRZECZNE → rozstrzygasz ostatecznie:
  albo klucz się broni i inna opcja jest jednoznacznie fałszywa (wtedy jeśli trzeba wyostrz tę opcję
  w fix.jsonl, żeby nikt kompetentny jej nie bronił), albo zmieniasz klucz/opcję. Pytanie ma wyjść
  z jednym obronnym kluczem. Nie zostawiasz sporów otwartych.

Przy okazji przejdź całą partię checklistą utwardzającą (każde zdanie bloków z dowodami obok):
1. Siła twierdzenia = siła źródła (zawsze/wyklucza/jedyny/→ tylko gdy źródło tak mówi).
2. Opinia/jedno badanie ≠ reguła ogólna w Zasadzie.
3. Zdanie bez pokrycia (dowód / trzon / opcje) → usuń albo udokumentuj.
4. Liczby i kierunki zależności zgodne z dowodem.
5. Komentarz do opcji obala dokładnie jej fałszywy element, z kwalifikatorem.
6. Zasada prawdziwa jako fiszka BEZ pytania (nie zawęża fałszywie, np. „tylko B12”).
7. Pułapka nie mówi mocniej niż książka; jeśli wątpliwa → usuń (`uwaga: Pułapka usunięta — …`).

Po zakończeniu uruchom pełne bramki z `KARTA-AGENTA-SLU.md` (kontrola_tresci, scal_body,
verify_source, build, audit --strict): wszystkie zielone, 0 WARN.
Dopisz do `raporty/<p>.md` sekcję „Po recenzji”: zarzutów rozpatrzonych / przyjętych / odrzuconych,
zmiany treści pytań po recenzji (ID — co), zmiany klucza.
Odpowiedź końcowa ≤ 150 słów: liczby + każda zmiana klucza albo treści pytania po recenzji (ID — 1 zdanie).
