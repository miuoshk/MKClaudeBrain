# Zlecenie: rozdział i hasła farmakologii dla jednego tematu (FARM-NN)

Prowadzisz jeden temat farmakologii (podany w przydziale) od szkicu rozdziału do zatwierdzonych haseł z kartami. Właściciel (Miłosz) dał zgodę i budżet na pełny przebieg. Nikt nie zatwierdzi okienek zgody i nikt nie odpowie na pytania: pracuj samodzielnie do końca. Decyzje redakcyjne podejmuj według instrukcji i opisuj w raporcie. Gdy jakieś okienko zgody utknie albo pobranie strony nie przejdzie, wybierz inną drogę (inne źródło, inne polecenie) zamiast czekać.

## Gdzie co leży

- Fabryka: `/home/claude/fabryka-hasel` (`ORKIESTRACJA.md`, `KONTRAKT.md`, `briefy/`, `wzory/`, `skrypty/fabryka.py`). To instrukcja części B, kroki 0–8.
- Repo: `/home/claude/kursnaldek`. Kontrakt rozdziału: `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (przeczytaj w całości przed częścią A).
- Rozdział (szkic z konwertera): `content/farmakologia/podrecznik/<TEMAT>.md`. Powstał mechanicznie z notatki v1 (`content/farmakologia/notatki/<blok>/`); treść jest przeniesiona w całości. Mapowanie temat → notatka: `docs/podrecznik/PLAN-FARMAKOLOGIA-ZENIT-MD-2.md`.
- Źródło książkowe (Olszanecki i wsp., Farmakologia, PZWL 2023, transkrypcje txt): `/home/claude/audit/farma/zrodla/` (lista: `_lista.tsv`). Używaj do sprawdzania faktów i stron.
- Wzór dobrze zrobionego tematu (rozdział + hasła): `content/biochemia/podrecznik/BCH-16.md` i `content/biochemia/hasla/BCH-16/` (`_raport.md`, `_lista.md`, kilka haseł).
- Bank pytań: tylko odczyt, `mcp__Supabase__execute_sql` (ToolSearch: `select:mcp__Supabase__execute_sql`), `project_id` = `unfcpipxraiyacyzqanh`, zapytania z `sql/pytania.sql` z `:PRZEDMIOT` = `'farmakologia'`, `:TEMAT` = Twój temat. Żadnych INSERT/UPDATE/DELETE. Duży wynik narzędzie zapisze do pliku: czytaj go Pythonem.
- Walidator rozdziału bez bazy (uruchamiaj z katalogu repo):
  ```
  cp /home/claude/audit/farma/tools/check-offline.ts scripts/podrecznik/.check-offline.ts
  node --import tsx --import ./scripts/test-setup.mjs scripts/podrecznik/.check-offline.ts farmakologia <TEMAT>
  ```
  Plik `.check-offline.ts` nie należy do repo: nie commituj go i nie zmieniaj (inni prowadzący używają go równolegle).

## Część A: dokończenie rozdziału

Rozdział jest bazą. **Nie wycinaj treści merytorycznej.** Poprawiasz strukturę i usuwasz rzeczy zakazane, nie skracasz.

1. `:::esencja`: w miejsce `TODO-ESENCJA` wpisz 4–8 punktów (razem ≤ 900 znaków) z treści rozdziału.
2. Każda sekcja zaczyna się od `[!ZAPAMIETAJ]` (1–3 zdania, ≤ 400 znaków). Tam, gdzie jest `TODO-ZAPAMIETAJ`, napisz go z treści sekcji. Tam, gdzie konwerter przeniósł na początek pierwszy ZAPAMIETAJ sekcji, usuń jego drugie, identyczne wystąpienie niżej w sekcji.
3. Tytuły sekcji złożonych z kilku dawnych H2 (z kropką „·” w tytule) zamień na jeden zwięzły tytuł. **Kotwic `#…` nie zmieniaj** (posłużą do przekierowań ze starych notatek).
4. `waga` sekcji: 3 = temat, z którego pytania padają regularnie (dużo pytań, [B]); 2 = pojawia się; 1 = tło. Ustal ją z przypisania pytań (część B, krok 2).
5. Pytania: 2 × `::pytanie{id rola="pretest"}` po esencji, co najmniej 1 × `rola="sekcja"` na sekcję (zastąp `id="TODO"`), 3–5 × `rola="zamykajacy"` na końcu rozdziału. Tylko aktywne pytania Twojego tematu, każde w jednej roli. Wybieraj pytania, na które sekcja rzeczywiście odpowiada.
6. Usuń zakazane (KONTRAKT §9 i lista `scripts/podrecznik/lib/forbidden.ts`). Meta o egzaminach, pytaniach, kluczach i wejściówkach poza `[!PULAPKA]` usuń: np. „Typowe pytania otwarte z tego bloku…”, „Na pytanie o… podawaj…”, „o które pytano”. Zdanie z treścią merytoryczną przeredaguj bez meta, nie kasuj go. Słowo „kluczowy” zastąp innym. „Podręcznik” tylko o naszym podręczniku; książkę nazywaj „Olszanecki”.
7. `E-SRCREF` (odwołania do tabel i rycin książki, np. „tab. 4.6”, „ryc. 4.21”): usuń samo odwołanie, treść zostaw.
8. Dawki: tylko z ChPL z przypisem i datą weryfikacji, jak w KONTRAKCIE. Dawkę z książki, której nie potwierdzisz w ChPL, zostaw z dopiskiem, że to wartość z Olszaneckiego, albo ujmij w `[!POZA]` z ChPL. Dawki leków znieczulenia miejscowego muszą się zgadzać z `content/_leki/dawki.json`.
9. Ryciny: konwerter zamienił obrazki na `::rycina{id}` i założył wpisy w `content/ryciny/farmakologia/`. Nie twórz nowych rycin.
10. `hasla=` każdej sekcji wypełniasz w części B (krok 7): pierwszy slug = dom hasła (sekcja, w której hasło jest omawiane najpełniej), potem pozostałe hasła sekcji. Każde hasło tematu ma dokładnie jeden dom.
11. Bramka części A: walidator offline bez błędów `E-*` poza `E-ENTRY` (te znikną po części B). `W-LENGTH` (długie sekcje) jest dopuszczalne: nie dziel treści na siłę.

## Część B: hasła (fabryka, ORKIESTRACJA kroki 0–8)

Źródłem dla haseł jest **Twój rozdział** (po części A). Pole `strony` hasła = strony Olszaneckiego z rozdziału (`(s. N)`).

1. Identyfikatory haseł z prefiksem `far-`. Karty: `far-NN-kXXX` (NN = numer Twojego tematu). Katalog: `content/farmakologia/hasla/<TEMAT>/`.
2. Każde aktywne pytanie tematu ma 1–4 hasła i dokładnie jedno hasło główne (`pytania_glowne`). Cel: 100% pytań przypisanych.
3. W `_lista.md` kolumna `sekcja` z kotwicą sekcji rozdziału, w której hasło jest omawiane najpełniej.
4. Co jest hasłem: grupy leków, mechanizmy, receptory i cele, zjawiska farmakologiczne, działania niepożądane, interakcje, schematy leczenia. **Pojedynczy lek ma już stronę w atlasie leków** (`content/farmakologia/atlas.json`, w treści `:lek[nazwa]{id}`). Osobne hasło dla jednego leku zakładaj tylko wtedy, gdy lek jest wzorcem grupy, a pytania dotyczą go wielokrotnie (np. kwas acetylosalicylowy, morfina, warfaryna). W haśle grupy wymieniaj leki z `:lek`, jeśli lek jest w atlasie (sprawdź id w `atlas.json`).
5. Nie dubluj haseł innych przedmiotów ani innych tematów farmakologii. Przed nadaniem id sprawdź `content/*/hasla/*/` (zwłaszcza `content/biochemia/hasla/`: witaminy BCH-06, hem BCH-18, aminokwasy BCH-16, nukleotydy BCH-17, enzymy, receptory). Pojęcie biochemiczne, którego hasło już istnieje, łączysz przez `powiazane` (`relacja: zob`, opis „szerzej w biochemii”), a hasło farmakologiczne opisuje stronę leczniczą. Równolegle pracują prowadzący innych tematów FARM: nie twórz haseł, które oczywiście należą do ich tematu; powiąż je (ostrzeżenie o brakującym celu jest dopuszczalne).
6. Agenci: jeśli masz narzędzie Agent, uruchamiaj piszących równolegle (≤ 9 haseł na osobę) i recenzentów (inny agent niż piszący), dokładnie jak w ORKIESTRACJI. Jeśli nie masz, pracuj sekwencyjnie, recenzję rób w osobnym przebiegu z ponownym czytaniem źródła i napisz to w raporcie.
7. Wpisz `hasla=` do sekcji rozdziału (część A, pkt 10).
8. Zatwierdzasz skryptem `fabryka.py zatwierdz … --zrodlo "Kurs na LDEK, podręcznik farmakologii, <TEMAT> (Olszanecki)"`. Szkicem zostaje to, co każe ORKIESTRACJA.

## Bramki końcowe

- walidator offline rozdziału: 0 błędów `E-*`,
- `python3 /home/claude/fabryka-hasel/skrypty/fabryka.py waliduj <katalog>`: 0 błędów,
- `python3 /home/claude/fabryka-hasel/skrypty/fabryka.py karty <katalog>`: 0 błędów,
- `cd /home/claude/kursnaldek && npm run -s hasla:check -- --subject farmakologia`: bez błędów w Twoim temacie.

## Zasady

- Zero meta o egzaminach, kluczach, wejściówkach i bazie pytań (poza ramką Pułapka, i tam bez nazw sesji, lat, instytucji); zero słowa „kluczowy”; bez nazwisk prowadzących, bez emoji, bez kodów tematów („FARM-03”) w treści dla studenta. Polski, krótkie zdania.
- Treść spoza Olszaneckiego tylko w `[!POZA]`, z rzetelnym źródłem (ChPL, wytyczne towarzystw, przeglądy, podręczniki akademickie). Sprawdzaj w sieci, nie obchodź blokad.
- Nie commituj, nie pushuj, nie zapisuj nic do bazy. Zmieniasz tylko: `content/farmakologia/podrecznik/<TEMAT>.md`, `content/farmakologia/hasla/<TEMAT>/` i (w razie potrzeby) wpisy `content/ryciny/farmakologia/<temat>-*`.

## Co oddajesz (ostatnia wiadomość)

Krótko, w punktach: liczby (sekcje, hasła, karty, zatwierdzone, szkice, pytania przypisane / wszystkie), co zmieniłeś w rozdziale poza TODO (meta, SRCREF, dawki), najważniejsze poprawki recenzentów, otwarte sprawy, czy agenci byli niezależni. Raport szczegółowy zapisz w `content/farmakologia/hasla/<TEMAT>/_raport.md`.
