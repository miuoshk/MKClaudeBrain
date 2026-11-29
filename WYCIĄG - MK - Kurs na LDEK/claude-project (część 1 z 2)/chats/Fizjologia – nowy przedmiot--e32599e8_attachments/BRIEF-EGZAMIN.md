# Brief pisarza — Fizjologia (stomatologia), pytania egzaminacyjne → fabryka + UFO 3.0

Pracujesz autonomicznie. Nikogo nie pytasz, nic nie zapisujesz do bazy. Wynik to pliki na dysku.

## Wejście
- Paczka: `/home/claude/fizjo/egzamin/in/<PACZKA>.json` — lista pytań: `id`, `topic`, `mode` (UPDATE = pytanie już jest w bazie, INSERT = nowe), `text`, `options` [{id,text}], `key`, `old_explanation` (stare wyjaśnienie — tylko podpowiedź, bywa błędne, ma emoji i żargon korepetytora; NIE kopiuj stylu).
- Materiał (kanon): `/home/claude/fizjo/material.txt`. Zawiera dwa równorzędne podręczniki i instrukcje ćwiczeń:
  - `[s.N]` dla N < 1000 = Traczyk, *Fizjologia człowieka w zarysie* (strona N),
  - `[s.N]` dla N ≥ 1000 = Górski, *Fizjologia człowieka* (strona N−1000),
  - nagłówki `K.0.` / `K.P.` = instrukcje do ćwiczeń (dokument K, strona P).
  Szukaj w nim grepem (`grep -n -i "frank" material.txt`), czytaj okolice (`sed -n 'a,bp'`). Strona = najbliższy wyższy znacznik `[s.N]`.
- Skill fabryki (przeczytaj NAJPIERW SKILL.md w całości, potem `references/dystraktory.md`, `references/styl-cem.md`, `references/audyt.md`, `references/ufo3/STANDARD-UFO-3.0.md` sekcje 1, 3, 6, 7, 9.4, 11 i `references/ufo3/wzorce-ufo3.txt`):
  `/root/.claude/skills/synced/85800014-be64-4c67-91bf-58ec060c79fb_995b5add-f9c3-45cf-a419-b3615b139dc8/ldek-fabryka/`
  Nowszy standard UFO jest w repo: `/home/claude/kursnaldek/docs/UFO-3.0.md` — przy rozbieżności ma pierwszeństwo.

## Zadanie
Każde pytanie z paczki przerabiasz na pytanie zgodne z fabryką (SBA, 5 opcji a–e) z kompletnymi polami UFO 3.0.

1. **Ustal prawdę ze źródła.** Dla każdego pytania znajdź w materiale fragment, który rozstrzyga klucz. Jeśli stary klucz jest sprzeczny z oboma podręcznikami — popraw klucz/treść (pytanie ma być prawdziwe dziś). Jeśli podręczniki się różnią, wybierz wersję tego, który mówi o tym wprost, i zaznacz w PROJEKT `uwaga: Traczyk vs Górski — …`.
2. **Zachowaj konstrukt** (testowaną decyzję). Trzon i opcje możesz przepisać. Nie zamieniaj pytania w inne pytanie.
3. **Dystraktory według `references/dystraktory.md`**: ≥2 w odległości jeden od klucza, każdy z kotwicą i granicą, jedna przestrzeń odpowiedzi. Stare dystraktory-wypełniacze (np. absurdalne liczby) wymień.
4. Twarde reguły: klucz nigdy najdłuższy; zero „Zaznacz”; negacja małą literą; „wszystkie wymienione” zamiast „wszystkie powyższe”; typograficzne cudzysłowy „ ”; zero meta-odwołań do źródła; neutralność rodzajowa; zero emoji.
5. Pytania, które opierają się na odwołaniu pozycyjnym albo mają <5 opcji — dopisz brakujące / przepisz.
6. Pytania zestawieniowe (stem z „1) … 2) …”) — możesz zostawić jako T-ZEST, wtedy kombinacje TYLKO z `zest_builder.py`. Jeśli konstrukt da się uczciwie zadać jako SBA, wolisz SBA.
7. **Pytanie nie do uratowania** (fakt nieobecny w obu podręcznikach i niesprawdzalny, sprzeczne, trywialne) — nie wyrzucaj po cichu: wpisz do raportu jako `ODRZUĆ: id — powód`.

## Format wyjścia
Plik `/home/claude/fizjo/egzamin/out/<PACZKA>.txt` w formacie fabryki (SKILL.md → „Format wyjścia”), bloki rozdzielone `---`.
- `ID:` = dokładnie `id` z wejścia (np. `physio-exam-123`, `physio-valkyria-045`) — nie zmieniaj.
- `TEMAT:` = `topic` z wejścia (np. `PHYS-S5`).
- `POZIOM:` łatwe/średnie/trudne.
- W PROJEKT dodaj linie: `tryb: UPDATE|INSERT`, `stary-klucz: <litera>` oraz (jeśli zmieniłeś merytorycznie klucz) `zmiana-klucza: <powód jednym zdaniem>`.
- `dowód:` dosłownie z `material.txt` (≥8 słów, z lokalizatorem `[s.N]`), fakty spoza → `wiedza-ogólna:`.

## Bramki (uruchom, napraw, powtarzaj do zera)
Skrypty w `<skill>/scripts/`. Kolejność:
1. Po napisaniu całości: `python3 apply_plan.py out/<P>.txt --output out/<P>.txt --seed <P>` (rozkład kluczy; dopiero potem pola PIVOT/DLACZEGO-NIE — albo przepisz litery po permutacji).
2. `python3 audit_batch.py out/<P>.txt` → 0 BŁĄD.
3. `python3 ufo3_build.py build out/<P>.txt --out-prefix out/<P> --source writer` → wszystkie pytania zbudowane.
4. `python3 ufo3_audit.py out/<P>.full.jsonl --report out/<P>.audyt.md` → 0 FAIL, WARN ≤15%.
5. `python3 verify_source.py out/<P>.txt --source /home/claude/fizjo/material.txt` → wszystkie cytaty znalezione.
Uruchamiaj Pythona z `-I`.

## Raport końcowy (Twoja ostatnia wiadomość, krótko)
- liczba pytań wejście/wyjście, wynik każdej bramki (liczby),
- lista `zmiana-klucza` (id: stary→nowy, powód),
- lista `ODRZUĆ`,
- rozbieżności Traczyk vs Górski,
- wszystko, czego nie dało się domknąć.
