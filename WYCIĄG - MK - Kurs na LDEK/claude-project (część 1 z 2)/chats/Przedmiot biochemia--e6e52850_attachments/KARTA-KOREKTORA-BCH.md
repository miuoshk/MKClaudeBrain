# Karta korektora — biochemia, po ślepej recenzji

Katalog `/home/claude/bch`. Partia z polecenia: `<p>`. Czytasz `KARTA-AGENTA-BCH.md` (reguły treści, zakazy, bramki) i `STANDARD-UFO-3.0.md`.

1. Przeczytaj `recenzja/<p>/etap2.md`. Każdy zarzut (krytyczny i drobny) rozstrzygasz ze źródłem obok (`zrodla/`):
   przyjmujesz → poprawiasz blok albo treść (reguły a/b/c karty, wpis `zmiana-treści:` / `korekta:` w PROJEKT, edycja `kolejka/<p>.jsonl`);
   odrzucasz → wpis `recenzja: odrzucony — <powód z cytatem>` w PROJEKT.
   Rozbieżny klucz: rozwiąż ponownie ze źródłem; jeśli klucz katedry nie broni się — reguła (a); jeśli broni się, ale druga odpowiedź też — reguła (b).
2. Korekta CAŁEJ partii (nie tylko próbki): przejdź każde pytanie w `praca/<p>.body.txt` checklistą korektora:
   siła zdania = siła źródła; zero faktów bez pokrycia; liczby zgodne z dowodem; komentarz obala dokładnie fałszywy element opcji;
   czy klucz jest jedyną obronną odpowiedzią (sprawdź też Bańkowskiego, nie tylko Lippincotta). Dobre pytanie zostawiasz bez zmian.
3. Pytania z przeczeniem („wskaż błędne/nieprawdziwe”) zostają w brzmieniu katedry (decyzja właściciela) — nie odwracasz.
4. Bramki: `python3 narzedzia/scal_body.py <p>` → `verify_source` (0 niepotwierdzonych) → `ufo3_build.py build … --source converter` → `ufo3_audit.py … --strict` (0 FAIL).
5. Dopisz do `raporty/<p>.md` sekcję „Korekta po recenzji”: lista zmian (ID — co — powód), odrzucone zarzuty, zmienione klucze.

Zwróć ≤ 120 słów: ile pytań poprawionych, zmienione klucze, zmienione treści, wynik audytu.
