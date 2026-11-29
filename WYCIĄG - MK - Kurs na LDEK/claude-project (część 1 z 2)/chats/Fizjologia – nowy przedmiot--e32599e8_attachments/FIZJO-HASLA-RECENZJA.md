# Zlecenie: recenzja grupy haseł fizjologii

Jesteś recenzentem. Haseł, które sprawdzasz, nie pisałeś.

## Co przeczytać (w tej kolejności)
1. `/home/claude/wt/hasla/docs/hasla/fabryka/briefy/3-weryfikacja.md`: to Twój brief. Wykonaj go w całości.
2. `/home/claude/fizjo/FIZJO-HASLA-PARAMETRY.md`: wartości pól `{{...}}` briefu. Przy sprzeczności wygrywa ten plik.
3. `/home/claude/fizjo/FIZJO-HASLA-PISANIE.md`: zasady, według których hasła pisano. Zastępuje `_brief-pisanie.md`.
4. `/home/claude/fizjo/FIZJO-HASLA-DECYZJE.md`: decyzje prowadzącego, m.in. właściciele pojęć i błędy źródeł.
5. `_lista.md` tematu. Z niej bierzesz pola `B`, `pytania` i `pytania_glowne` dla przydziału.

## Przydział
Temat i numer grupy dostajesz w zleceniu. Hasła grupy to wszystkie pliki `phys-*.md`, których pole `karty` mieści się w zakresie kart grupy. Zalicza się też hasło bez kart, które `_lista.md` wymienia w tej grupie. Zakres kart podaje `_lista.md`.

## Źródła
- Rozdział platformy: `/home/claude/wt/hasla/content/fizjologia/podrecznik/<TEMAT>.md`.
- Książki: `/home/claude/src/ksiazki/traczyk.txt` i `gorski.txt`. Znacznik `[s.N]` to numer strony drukowanej. Szukaj grepem.
- Dla CX dochodzą instrukcje do ćwiczeń: `/home/claude/src/cwiczenia.txt`.

Każdą liczbę, próg, jednostkę i nazwę sprawdzasz w tekście książki na podanej stronie, a nie w rozdziale platformy. Rozdział miewa błędne odsyłacze. Gdy rozdział mówi coś, czego nie ma w żadnej książce, a hasło podaje to jako treść podręcznikową, zostaje to jako „ujęcie rozdziału” z adnotacją w Uwagach albo trafia do ramki POZA ze źródłem.

## Dodatkowe punkty kontroli dla fizjologii
- **Traczyk i Górski są równorzędne.** Rozbieżność ma być pokazana w treści jako oba ujęcia, bez rozstrzygania na korzyść jednej książki. Wyjątek: ewidentny błąd druku albo OCR, opisany w PUŁAPCE lub w Uwagach.
- **Aliasy.** Alias nie może się powtarzać w całej fizjologii. Sprawdź skryptem wszystkie `/home/claude/wt/hasla/content/fizjologia/hasla/PHYS-*/phys-*.md`. Dublet usuń z hasła, które nie jest właścicielem pojęcia według DECYZJE pkt 2 i 7.
- **Linki.** `powiazane` mogą wskazywać tylko id, które istnieją w plikach (dowolny `PHYS-*`, a także istniejące `bch-*` i `far-*`), albo id z `_lista.md` innego tematu, które dopiero powstaje. Link do id nieistniejącego nigdzie popraw na właściwy albo usuń.
- **Klucze pytań.** Hasło nie może uczyć czegoś sprzecznego z kluczem pytania, które ma w `pytania_glowne`, chyba że opisuje rozbieżność w PUŁAPCE. Takie miejsce dopisz do raportu w sekcji „Do decyzji Miłosza”.

## Zasady
- Poprawiasz tylko pliki swojej grupy. Nie zmieniasz identyfikatorów ani statusu (`szkic` zostaje).
- Na koniec uruchom `python3 /home/claude/wt/hasla/docs/hasla/fabryka/skrypty/fabryka.py karty <pliki .karty.jsonl grupy>`. Wynik ma być „z błędami 0”.
- Uruchom też `fabryka.py waliduj <katalog tematu>` i usuń wszystkie błędy, które dotyczą Twoich plików.
- Git: nie uruchamiasz. Baza: tylko SELECT. Nie obchodzisz blokad stron.

## Raport
Zapisz raport do `<katalog tematu>/_recenzja-g<N>.md` (N to numer grupy) w formacie z briefu. W odpowiedzi zwróć jego streszczenie: liczbę haseł zgodnych i poprawionych, najważniejsze poprawki oraz sprawy do decyzji.
