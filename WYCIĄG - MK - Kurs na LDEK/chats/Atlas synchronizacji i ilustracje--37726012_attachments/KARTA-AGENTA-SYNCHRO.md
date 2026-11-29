# Karta agenta: synchronizacja atlasu leków z notatką bloku

Atlas celów i leków (kurs farmakologii dla studentów stomatologii, podręcznik Olszanecki/Wołkow/Jawień, PZWL 2023) powstał z wcześniejszych, utraconych wersji notatek. Teraz istnieje **nowa, zweryfikowana merytorycznie notatka** bloku. Notatka jest **źródłem prawdy**. Twoje zadanie: porównać każdy wpis leku i celu z bloku z notatką i zwrócić listę poprawek.

## Wejście
- Notatka(-i) bloku: podane w poleceniu (`/home/claude/atlas/notatki/<KLUCZ>.md`). Przeczytaj CAŁĄ (czytaj w kawałkach, jeśli trzeba). Ramki `[!POZA]` (poza podręcznikiem: stan aktualny / korekta podręcznika) też są źródłem prawdy.
- Wpisy leków: `/home/claude/atlas/in/<BLOK>_leki.jsonl` — pola: id, nazwa, grupa, cele[{cel,dzialanie}], mechanizm, efekt, wskazania[], dn[], przeciwwskazania[], interakcje[], stomatologia, B, strony, bloki[].
- Wpisy celów: `/home/claude/atlas/in/<BLOK>_cele.jsonl` — pola: id, nazwa, rodzaj, lokalizacja, sygnal, efekt, ligand.
- Lista wszystkich id celów: `/home/claude/atlas/in/cele_wszystkie.json`.

## Co sprawdzasz (dla każdego leku)
1. **Błędy merytoryczne** względem notatki: mechanizm (kierunek działania, receptor, enzym, prolek/aktywacja), cele i rodzaj działania, wskazania, DN, przeciwwskazania, interakcje, gabinet stomatologiczny. To jest priorytet.
2. **Sprzeczności liczbowe**: dawki, stężenia, odsetki, czasy, strony.
3. **Nazwa** w formie z podręcznika (tak jak w notatce), np. simwastatyna, tykagrelor, haloperydol, sytagliptyna, denozumab, karwedylol, torazemid, rozuwastatyna, tiamazol, tetrakaina. Jeśli atlas ma inną formę niż notatka → popraw `nazwa` (id NIE zmieniaj).
4. **B** (bardzo często pytane): jeśli notatka oznacza lek/zagadnienie [B], a atlas ma `false` (lub odwrotnie, gdy notatka wyraźnie nie daje B lekowi, który w atlasie ma B) → zaproponuj zmianę. Przy wątpliwości nie zmieniaj.
5. **Braki ważne**: jeśli notatka podaje kluczową cechę leku (zwłaszcza [B]), której nie ma we wpisie (np. charakterystyczne DN, przeciwwskazanie, interakcja, znaczenie w stomatologii) → dopisz (zwróć pełną nową listę).
6. **Strony**: jeśli notatka przy leku podaje (s. N) wyraźnie inne niż `strony` → popraw.

Nie poprawiasz stylu ani długości, jeśli treść jest zgodna z notatką. Nie zmieniasz treści na podstawie własnej wiedzy, jeśli notatka mówi coś innego — ale jeśli wpis atlasu zawiera fakt, którego notatka nie zawiera, a jest oczywiście błędny (wg aktualnej wiedzy), zgłoś go jako poprawkę z `waga:"powazna"` i uzasadnieniem.
Lek z atlasu, którego notatka w ogóle nie omawia (należy głównie do innego bloku) → sprawdź tylko to, co notatka o nim mówi; jeśli nic — pomiń.

## Cele (lżej)
Sprawdź cele bloku: nazwa, lokalizacja, sygnał, efekt, ligand — tylko rażące błędy względem notatki.

## Leki brakujące
Jeśli notatka omawia lek oznaczony [B], którego nie ma w atlasie (sprawdź po nazwie i synonimach w CAŁYM atlasie: `grep -i` w `/home/claude/atlas/in/*_leki.jsonl`), zwróć pełny nowy wpis (`op:"nowy"`). Tylko [B] albo leki wyraźnie ważne w notatce; maksymalnie 15.

## Wyjście
Zapisz JSONL do `/home/claude/atlas/out/<BLOK>.jsonl` (zapisuj partiami, dopisuj w trakcie — nie trzymaj wszystkiego na koniec). Jeden rekord = jedna poprawka:

```json
{"op":"popraw","typ":"lek","id":"klopidogrel","pole":"mechanizm","stara":"<dokładna stara wartość>","nowa":"<nowa pełna wartość pola: string / lista / bool>","powod":"notatka s. 380: CYP2C19 aktywuje prolek (nie inaktywuje)","waga":"powazna"}
{"op":"popraw","typ":"cel","id":"cox-1","pole":"efekt","stara":"…","nowa":"…","powod":"…","waga":"drobna"}
{"op":"nowy","typ":"lek","id":"<id-ascii-z-myslnikami>","nowa":{pełny obiekt leku jak w wejściu, bez karty},"powod":"notatka [B] s. …","waga":"powazna"}
{"op":"uwaga","typ":"lek","id":"…","pole":"…","powod":"niepewne – do decyzji człowieka: …"}
```

Zasady pól:
- `nowa` to **pełna** nowa wartość pola (dla list: cała lista, nie tylko dopisek).
- `cele`: `[{"cel":"<id z cele_wszystkie.json>","dzialanie":"<jedno z: agonista, częściowy agonista, aktywator, otwieracz, modulator allosteryczny (+), modulator allosteryczny (−), antagonista, odwrotny agonista, bloker, inhibitor, substrat/prekursor, inny>"}]`. Nie wymyślaj nowych id celów; jeśli brakuje celu, użyj `op:"uwaga"`.
- `waga`: `powazna` = błąd merytoryczny, który mógłby kosztować punkt na egzaminie / sprzeczność z notatką; `drobna` = uzupełnienie, nazwa, strona, B.
- Styl: polski, zwięźle, jak we wpisach atlasu. Strzałki → ↑ ↓ dozwolone. Zero nazwisk prowadzących, zero emoji.
- Nazwy leków w formie z podręcznika/notatki.

Na końcu sprawdź plik: `python3 -c "import json;[json.loads(l) for l in open('/home/claude/atlas/out/<BLOK>.jsonl')]"`.

## Odpowiedź końcowa (krótko, max 15 linii)
Liczba sprawdzonych leków, liczba poprawek (powazna/drobna), liczba nowych, liczba uwag, 5 najważniejszych poprawek jednym zdaniem każda.
