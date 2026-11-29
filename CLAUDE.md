# CLAUDE.md — punkt wejścia do mózgu Miłosza

Czytaj ten plik jako pierwszy w każdej sesji (czat, projekt, Claude Code, Cowork), na każdym koncie.
To repo jest jedynym źródłem prawdy o kontekście. Pamięć konta Claude jest tylko cache'em: jeśli się z nim kłóci, wygrywa repo.

## Kto

Miłosz Krysiak, founder i CEO ZENIT (Zenit Labs, Zenit Stomatologia). Student 3. roku stomatologii na ŚUM w Zabrzu. Szczegóły: `00-ja/profil.md`.

## Jak ze mną pracować (skrót, pełna wersja w `00-ja/styl-pracy.md`)

- Po polsku, na "Ty", na luzie, ale merytorycznie i wyczerpująco.
- Konkretne propozycje do wykonania zamiast list pytań. Gdy proszę o radę ("doradź", "jakie dałbyś"), najpierw opcje, a budujesz dopiero po moim "tak".
- Zero lania wody, zero AI-slopu, zero optymizmu na wyrost. Błąd nazywasz wprost i poprawiasz.
- Wyliczenia zawsze w punktach.
- Wyjaśnienia naukowe: fachowa terminologia + schematy, ciągi przyczynowo-skutkowe, prosto jak dla dziecka.

## Mapa mózgu

| Folder | Co tam jest | Kiedy czytać |
|---|---|---|
| `00-ja/` | profil, styl pracy | zawsze |
| `10-zenit/` | architektura marki ZENIT, zasady wspólne | branding, strony, nazwy |
| `20-kurs-na-ldek/` | kursnaldek.pl: produkt, stack, fabryka pytań, zasady treści, przedmioty; `gdzie-co-lezy.md` (mapa źródeł), `DZIENNIK.md` + `raporty/` (dziennik prac), `wiedza-projektu/` (projekt claude.ai Miłosza), `projekt-darek/` (projekt claude.ai Darka), `drive-00-baza-wiedzy/` (lustro Dysku 00_Baza Wiedzy) | wszystko o Kursie na LDEK / LDEW |
| `25-ryciny-i-schematy-svg/` | ryciny i schematy: zasady generowania (`ZASADY.md`), biblioteka zsvg, kit_v2 wykładów, inne systemy grafiki, test dla nowego czatu | przed każdym schematem, ryciną, rysunkiem |
| `30-zenit-stomatologia/` | przejęcie gabinetów we Wrocławiu, Crux, marka zenit.stomatologia | wszystko o gabinetach i Crux |
| `90-decyzje/DECISIONS.md` | log decyzji z datami | przed zmianą ustalonej rzeczy |
| `skills/` | moje skille (ldek-fabryka, ldek-eksport, hasla-fabryka, diagram-design, anatomia-konstrukcji) | instalacja na nowym koncie |
| `onboarding/` | jak podpiąć nowe konto / nową sesję | raz, przy starcie konta |

Każdy duży folder ma własny `CLAUDE.md` z regułami domeny. Czytaj go, zanim cokolwiek tam zrobisz.

## Reguły utrzymania mózgu

1. Nowa trwała decyzja → dopisz linię do `90-decyzje/DECISIONS.md` (data, domena, decyzja, co zastępuje).
2. Zmiana stanu projektu → zaktualizuj odpowiedni plik domeny, nie dopisuj historii do CLAUDE.md.
3. Decyzja nowsza nadpisuje starszą. Starą oznacz `~~skreśleniem~~` albo "(zastąpione DD.MM.RRRR)", nie usuwaj bez słowa.
4. Żadnych sekretów w repo: kluczy API, haseł, tokenów, numerów kont. Repo jest prywatne, ale i tak nie.
5. Na koniec sesji, która coś ustaliła: zaproponuj commit z opisem, co się zmieniło w mózgu.
6. Kurs na LDEK (od 29.11.2026): przed nowym zadaniem `git pull` i skan nowości od ostatniego wpisu w `20-kurs-na-ldek/DZIENNIK.md`; po zadaniu wpis w dzienniku + commit i push (szczegóły: protokół sesji w `20-kurs-na-ldek/CLAUDE.md`).
