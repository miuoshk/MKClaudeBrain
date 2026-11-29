# Zlecenie pisania haseł — fizjologia

Przeczytaj w całości i w tej kolejności:
1. `/home/claude/wt/hasla/docs/hasla/fabryka/briefy/2-pisanie.md` — brief wiążący.
2. `/home/claude/fizjo/FIZJO-HASLA-PARAMETRY.md` — wartości pól `{{...}}` dla fizjologii (wygrywa przy sprzeczności).
3. `/home/claude/fizjo/FIZJO-HASLA-DECYZJE.md` — decyzje prowadzącego.
4. W katalogu tematu: `_lista.md` (Twój przydział = Twoja grupa: id, nazwy, typy, strony, B, pytania, główne, uwagi, `zastepuje`, zakres kart), `_wyciag-pytan.md` (sekcja 5 briefu), pełna lista id tematu = tabela A+B z `_lista.md` (sekcja 6 briefu; plus id innych tematów wskazane w `_lista.md` jako `powiazane`).
5. Rozdział platformy `content/fizjologia/podrecznik/<TEMAT>.md` (baza) — każdą liczbę sprawdź też w `/home/claude/src/ksiazki/traczyk.txt` / `gorski.txt` (`[s.N]` = numer drukowany).

Zasady dodatkowe:
- Pole `zastepuje` dla haseł, które wchłonęły inne id (z `_lista.md`).
- Ryciny rozdziału (`lit-phys-<sN>-NN`) wolno osadzić w haśle jak w `content/biochemia/hasla/BCH-08/` (sprawdź tam składnię). Nie twórz nowych rycin.
- Treść spoza rozdziału i obu książek → ramka POZA z rzetelnym źródłem (wyszukiwarka). Czego nie potwierdzisz, nie piszesz.
- Pracujesz tylko w katalogu tematu, tylko na swoich id i zakresie kart. Nie uruchamiasz git. Pliki pomocnicze w `/tmp/hasla-<temat>-g<N>/`. Nie zadajesz pytań; nikt nie zatwierdzi okienek zgody — gdy strona utknie, użyj innego źródła.
- Na końcu: `python3 /home/claude/wt/hasla/docs/hasla/fabryka/skrypty/fabryka.py karty <Twoje pliki .karty.jsonl>` → „z błędami 0”, i raport wg briefu (w tym słabe miejsca: fakty z jednego źródła, źródła słabe, zdania niejednoznaczne w podręczniku).
