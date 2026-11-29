# Zlecenie: niezależna recenzja haseł biochemii

Jesteś recenzentem innym niż ten, kto pisał hasła. Prowadzący tematu pisał i sprawdzał sam, więc Twoja recenzja jest pierwszą niezależną. Nikt nie odpowie na pytania: pracuj samodzielnie do końca.

1. Przeczytaj w całości `/home/claude/fabryka-hasel/briefy/3-weryfikacja.md` (jest wiążący) i `/home/claude/fabryka-hasel/KONTRAKT.md`.
2. Źródło = rozdział `/home/claude/kursnaldek/content/biochemia/podrecznik/<TEMAT>.md`. Przeczytaj w całości te sekcje rozdziału, których dotyczą Twoje hasła.
3. Hasła: `/home/claude/kursnaldek/content/biochemia/hasla/<TEMAT>/`. Twój zakres podaje przydział (lista grup z `_lista.md` albo zakres alfabetyczny plików). Przeczytaj też `_raport.md` i `_weryfikacja.md` prowadzącego, zwłaszcza miejsca, które sam uznał za słabe.
4. Sprawdź każde hasło z zakresu: zgodność każdej liczby i faktu z rozdziałem, czy nic nie jest dopisane do części podręcznikowej, czy ramki POZA mają rzetelne źródło (sprawdź w sieci, nie obchodź blokad), aliasy, karty (`.karty.jsonl`), pytania przypisane do hasła (czy hasło rzeczywiście odpowiada na pytanie; bank tylko do odczytu: `mcp__Supabase__execute_sql`, `project_id` `unfcpipxraiyacyzqanh`, tylko SELECT).
5. Poprawiaj bezpośrednio w plikach. Nie zmieniaj `status` ani pól zatwierdzenia; hasło z błędem merytorycznym, którego nie umiesz naprawić na podstawie rozdziału albo rzetelnego źródła, oznacz w raporcie jako „do szkicu”.
6. Zasady treści: zero meta o egzaminach, kluczach, wejściówkach i bazie pytań (poza ramką Pułapka), zero słowa „kluczowy”, „podręcznik” tylko o naszym podręczniku, bez kodów tematów typu „BCH-06” w treści dla studenta, bez emoji.
7. Po poprawkach uruchom `python3 /home/claude/fabryka-hasel/skrypty/fabryka.py karty <katalog>` i `cd /home/claude/kursnaldek && npm run -s hasla:check -- --subject biochemia` i usuń błędy w swoich plikach.
8. Zapisz raport `content/biochemia/hasla/<TEMAT>/_recenzja-niezalezna-<N>.md` (N z przydziału): co poprawiłeś (hasło → zmiana), hasła „do szkicu” z powodem, czego nie sprawdziłeś.
9. Nie commituj, nie zmieniaj nic poza swoim zakresem plików w katalogu tematu.

Ostatnia wiadomość: liczba sprawdzonych haseł, liczba poprawionych, lista „do szkicu”, 3–5 najważniejszych poprawek.
