# Schematy SVG: pakiet dla każdego konta Claude

Stan na 29.11.2026. Wszystko, czego potrzeba, żeby narysować schemat do podręcznika albo hasła Kurs na LDEK tak samo jak poprzednie. Zasady: `../ZASADY.md` (kopia w Projekcie „Kurs na LDEK” jako `claude/SCHEMATY-SVG.md`).

## Zanim zaczniesz rysować

Przeczytaj `../ZASADY.md`. W skrócie: w podręczniku najpierw sprawdzasz `::schemat` (bloki z wykładów), `::szlak` (szlaki metaboliczne z JSON), `::algorytm` i KaTeX, a w anatomii i fizjologii wycinasz z książek. Własny SVG rysujesz tym pakietem tylko wtedy, gdy nic z tego nie pasuje.

## Trzy różne rzeczy nazywane „SVG”

1. **Schemat merytoryczny** (ten pakiet): pudełka, strzałki, pigułki leków, kolory przez `var(--d-*)` z zapasowymi z marki 1.0, żywy tekst. W podręczniku idzie jako WebP, w notatkach farmakologii inline.
2. **Węzeł mapy ciała** (farmakologia, `claude/MAPA-HANDOFF-ILUSTRACJE.md`, Kontrakt SVG v1.1): grafika Servier z warstwami `#base` / `#hotspots` / `#labels` / `#pins`. Nie używaj go do podręcznika.
3. **Rycina-maska** z systemu projektowego (komponent `Rycina`): jednobarwna tablica z domeny publicznej, kolor z tokenu `rycina-ink`, dekoracja i okładki. To nie jest schemat.

## Zawartość

```
README.md                ten plik
BRIEF-RYCINY.md          brief dla agenta, który rysuje (zasady twarde + QA)
BRIEF-RECENZJA.md        brief dla agenta, który sprawdza cudze ryciny
tools/zsvg.py            biblioteka v2 (marka 1.0)
tools/qa.py              render jasny + ciemny i kontrola geometrii, v2
tools/fonts/             Hanken Grotesk (OFL) do renderu i pomiaru
tools/zsvg_v1_carlito.py, qa_v1.py   v1 z 10.10.2026; tylko do przebudowy starych rycin farmakologii
wzorce/w02-farmakologia-v1/          wzorzec układu (stare kolory i Carlito)
wzorce/v2-przyklad/                  ten sam styl w marce 1.0 (nefron, jasny i ciemny)
src-farmakologia/                    17 skryptów, z których powstały 74 ryciny farmakologii
```

## Jak pracować

1. Ustaw katalog roboczy `W` (w chmurze `/home/claude/w`, na Macu np. `~/w`; `/home/claude` na macOS się nie da założyć) i skopiuj do niego `tools/`. Briefy piszą `$W`. Skrypty z `src-farmakologia/` mają `/home/claude/w` na sztywno: poza chmurą podmień ścieżkę (`sed -i '' "s#/home/claude/w#$W#g" src/*.py` na Macu). Potrzebne: Python 3, Playwright z Chromium. Na Macu nie ma `timeout`: pomiń albo `gtimeout`.
2. Przeczytaj w całości `BRIEF-RYCINY.md` i docstring `tools/zsvg.py`. Obejrzyj PNG z `wzorce/`.
3. Jeden skrypt `src/<TEMAT>.py` na rozdział generuje wszystkie jego ryciny. Źródłem prawdy jest skrypt; SVG nigdy nie edytujesz ręcznie.
4. `timeout 150 python3 tools/qa.py plik.svg`: ma być `OK` bez ostrzeżeń `~ UWAGA`. Potem oglądasz `plik.png` i `plik.ciemny.png` po każdej zmianie.
5. Treść musi zgadzać się z rozdziałem. Rycina nie dokłada faktów spoza niego. Błąd w rozdziale zgłaszasz, nie poprawiasz go w rycinie.
6. Recenzję robi agent, który nie rysował (`BRIEF-RECENZJA.md`). W farmakologii ten krok złapał ok. 25 błędów merytorycznych, których autor nie widział.
7. Wstawienie:
   - podręcznik: pliki `<id>.svg` i `<id>.json` w `content/ryciny/<przedmiot>/` repo KursNaLDEK (`licencja: own`), potem `npm run podrecznik:figures -- --subject <przedmiot> --local --opublikuj` (sharp robi z tego WebP na białym tle), w rozdziale `::rycina{id}`;
   - notatki farmakologii: `![podpis](plik.svg)` inline, tylko tam działa `var(--d-*)`.
   Podpis: najpierw co pokazuje. Rycina własna nie ma podpisu źródła.

## Co się zmieniło w v2 (29.11.2026)

- Kolory zapasowe = gramatyka schematów całego kursu (`../kit-v2/INSTRUKCJA-KURSU.md` §8, kit_v2 `KIND`), ta sama, którą aplikacja rysuje bloki `::schemat`:
  - `bx` = stan, struktura: białe pole, obwódka mgła `#CFDBD1`;
  - `en` = proces (enzym, receptor, przemiana): szron `#E4ECE5`, obwódka mech `#5E7F6A`;
  - `pr` = skutek, objaw: `#F6F1E1`, obwódka `#C9B37F`;
  - `drug()` = lek, czynnik: `#F3D9D2`, tekst `#8F2F22`;
  - `po` (nowe) = postępowanie, decyzja: butelka `#173A2A`, tekst krem;
  - `zone` = strefa `#F1ECDD`; tekst i strzałki butelka `#173A2A`, tekst drugi las `#4A6E52`.
  Wzór wszystkich pól: `wzorce/v2-przyklad/gram.png`.
- Krój: Hanken Grotesk (wcześniej Carlito). `tw()` ma nowe współczynniki z zapasem na Arial/Helvetica.
- `qa.py`: jasny render na białej planszy (token `paper`), ciemny na butelce. Wczytuje Hanken z `tools/fonts`. Drugi pomiar z Arialem pokazuje, co się rozjedzie w przeglądarce bez fontu marki.
- Stare skrypty farmakologii (`src-farmakologia/`) przebudowane biblioteką v2 dają błędy QA, bo szersze pigułki nachodzą na linie. Do zmian w starych rycinach używaj `zsvg_v1_carlito.py` i `qa_v1.py`, a v2 tylko do nowych.

## Znane uwagi

Cztery stare szlaki farmakologii mają drobne kolizje napisów, gdy przeglądarka nie ma Carlito/Calibri i rysuje Helvetiką (Mac, iPhone): `szlak_sciana_bakterii`, `szlak_synapsa_adrenergiczna`, `szlak_synapsa_dopaminowa`, `szlak_synapsa_serotoninowa`. Wyszło w pomiarze z Arialem 29.11.2026; nie poprawione.
