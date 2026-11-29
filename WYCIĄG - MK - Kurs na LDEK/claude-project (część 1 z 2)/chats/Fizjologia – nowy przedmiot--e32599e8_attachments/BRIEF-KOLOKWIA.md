# Brief — Fizjologia (stomatologia), pytania kolokwiowe (wielokrotne P/F)

Pracujesz autonomicznie, nic nie zapisujesz do bazy. Wynik: plik JSON na dysku.

## Kontekst
Na kolokwiach z fizjologii (ŚUM, stomatologia) każde pytanie = rdzeń + 5 stwierdzeń. Student zaznacza stwierdzenia, które pasują do polecenia; za każde stwierdzenie dobrze ocenione 1 pkt (max 5). Stwierdzenia katedra bierze **żywcem** z dwóch równorzędnych podręczników: Traczyk (*Fizjologia człowieka w zarysie*) i Górski (*Fizjologia człowieka*). Między latami katedra zmienia kolejność i czasem odwraca stwierdzenie (fałsz↔prawda).

## Wejście
- Paczka `/home/claude/fizjo/kolokwia/in/<PACZKA>.json`: warianty pytań: `tmp_id`, `topic` (S-1…S-9), `stem`, `neg_stem` (rdzeń przeczący), `statements[{text,key_hint,note}]`, `key_src` (`P/F table` / `highlight` = pewniejsze, `highlight (notatki)` = notatki studentów, `null` = brak klucza), `key_votes` (klucze z różnych źródeł — mogą się różnić), `sources`.
  `key_hint` to podpowiedź, NIE prawda. `note` = dopisek studenta (np. właściwa wartość).
- Materiał: `/home/claude/fizjo/material.txt`: `[s.N]` N<1000 = Traczyk s. N; N≥1000 = Górski s. N−1000; nagłówki `K.0.`/`K.P.` = instrukcje do ćwiczeń. Szukaj grepem, czytaj kontekst (`sed -n`).
- Standard wyjaśnień: `/home/claude/kursnaldek/docs/UFO-3.0.md` (zasady nadrzędne, sekcja o zestawach stwierdzeń: etykieta, uzasadnienie, korekta) — przeczytaj sekcje 1–3 i część o `statement_set`.

## Zadanie dla każdego wariantu
1. **Treść zostaje** (to pytania katedry — studenci mają się uczyć jej sformułowań). Wolno poprawić tylko literówki i ewidentne błędy OCR/przepisywania (np. „Dokomprkowym” → „Dokomórkowym”), ujednolicić pierwszą literę stwierdzenia (mała) i interpunkcję. Odnotuj każdą poprawkę inną niż literówka.
2. **Ustal klucz każdego stwierdzenia ze źródła.** Znajdź w materiale zdanie, z którego stwierdzenie pochodzi (zwykle prawie dosłownie) albo które mu przeczy. `mark` = czy stwierdzenie należy zaznaczyć zgodnie z poleceniem:
   - zwykły rdzeń („charakterystyczne cechy…”, „do czynników… należą”) → `mark = true` ⇔ stwierdzenie prawdziwe;
   - `neg_stem` / polecenie „wskaż błędne/nieprawdziwe” → `mark = true` ⇔ stwierdzenie fałszywe.
   Zapisz osobno `is_fact` (czy zdanie jest prawdziwe merytorycznie).
3. Gdy źródło nie rozstrzyga (brak w obu książkach) → `is_fact` z ogólnej wiedzy fizjologicznej i `dowod: "wiedza-ogólna: …"`. Gdy Traczyk i Górski się różnią → klucz według książki, z której zdanie pochodzi (ta, w której brzmi najbliżej), i `uwaga`.
4. Gdy `key_hint` / `key_votes` są sprzeczne z Twoim ustaleniem → ustalenie ze źródła wygrywa; dopisz do `zmiany_klucza`.
5. **Wyjaśnienie stwierdzenia** (`explanation`, ≤ 220 znaków, 1–2 zdania): dlaczego prawda/fałsz, element, który przesądza; przy fałszu druga część zaczyna się od „Prawidłowo: …” i mówi, jak brzmi prawda. Styl UFO 3.0: zero meta-odwołań do źródła („według podręcznika”, „w książce”), zero emoji, neutralność rodzajowa, terminologia fachowa, krótkie zdania, typograficzne cudzysłowy „ ”. Bez numerów stron w wyjaśnieniu.
6. `summary` (≤ 300 znaków): jedno-dwa zdania spinające temat pytania (do pola `explanation` pytania).
7. Wariant bez sensu (rdzeń z notatki „czy się napinają czy się wydłuża…”, mniej niż 4 sensowne stwierdzenia, stwierdzenia urwane) → `odrzuc: "<powód>"` zamiast naprawiania na siłę. Jeśli brakuje 1 stwierdzenia do 5, a da się je wiernie uzupełnić z tego samego miejsca w książce — uzupełnij i oznacz `dopisane: true`.

## Wyjście
`/home/claude/fizjo/kolokwia/out/<PACZKA>.json` — lista obiektów:
```json
{
  "tmp_id": "K-S-6-1-03",
  "topic": "S-6",
  "stem": "…",
  "neg_stem": false,
  "statements": [
    {"text": "…", "is_fact": true, "mark": true, "explanation": "…", "dowod": "[s.1123] dosłowny fragment ≥8 słów", "ksiazka": "G", "dopisane": false}
  ],
  "summary": "…",
  "zmiany_klucza": ["stwierdzenie 2: hint=false → mark=true — powód"],
  "poprawki_tekstu": ["…"],
  "uwaga": "…",
  "odrzuc": null
}
```
`dowod` dosłownie z `material.txt` (sprawdź grepem, że ciąg istnieje — przepisuj znaki tak, jak są, łącznie z łamaniem słów z dywizem usuniętym). `ksiazka`: `T`, `G`, `C` (ćwiczenia) albo `W` (wiedza ogólna).

## Kontrola przed oddaniem
- Każde stwierdzenie ma `mark`, `is_fact`, `explanation`, `dowod`.
- Sprawdź skryptem, że każdy `dowod` z lokalizatorem `[s.N]` występuje w `material.txt` (normalizacja białych znaków; wystarczy, że ≥80% 4-gramów cytatu się znajdzie).
- Raport końcowy (ostatnia wiadomość, krótko): liczba wariantów / odrzuconych, liczba zmian klucza względem `key_hint`, ile stwierdzeń na wiedzy ogólnej, rozbieżności T vs G.
