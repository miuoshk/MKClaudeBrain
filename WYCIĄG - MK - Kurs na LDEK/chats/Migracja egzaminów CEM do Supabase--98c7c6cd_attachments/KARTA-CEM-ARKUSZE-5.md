# Karta pisarza — pytania z arkuszy CEM (LDEK/LDEP) → temat + bloki UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii (`<p>`, np. `zac-07`). Katalog: `/home/claude/ufo-cem` (ścieżki względem niego).
Nie łączysz się z bazą. Oddajesz pliki.

## Przed startem przeczytaj (raz)
- `ref/STANDARD-SKROT.md` — standard UFO 3.0.2 (sekcje 1–4, 6, 7, 9). Obowiązuje w całości.
- `ref/wzorce-ufo3.txt` — wzorcowe bloki.
- `ref/tematy.md` — lista tematów.
Nie czytaj całych książek. Szukasz `grep -rn -i` po słowach kluczowych i czytasz okolice (`sed -n 'A,Bp'`).

## Wejście
- `kolejka/<p>.jsonl` — pytania (trzon, opcje, klucz CEM).
- `kolejka/<p>.info.txt` — w jakich sesjach padło, **rozkład odpowiedzi zdających (%)**, komentarze CEM, rycina.
- Źródło merytoryczne: patrz tabela niżej (`SRC`).

| prefiks partii | SRC |
|---|---|
| zac | `ksiazki/zachowawcza/` + `ksiazki/endodoncja/` |
| ped | `ksiazki/dziecieca/` |
| chs | `ksiazki/chirurgia/` |
| pro | `ksiazki/protetyka/` |
| ort | `ksiazki/ortodoncja/` |
| per | `ksiazki/periodontologia/` |
| slu | `ksiazki/sluzowka/` |
| zpu, mra, orz, bip | `zrodla/<p>/` — budujesz sam (patrz „Przedmioty bez książki”) |

## Zasady treści (to są oryginalne pytania egzaminacyjne CEM)
1. **Trzonu, opcji i klucza NIE zmieniasz.** Klucz = klucz CEM z arkusza. Treść jest taka, jaką widział zdający.
   Wyjątek: oczywisty błąd techniczny parsowania (urwane słowo, sklejone opcje, śmieć z PDF) →
   popraw minimalnie + w PROJEKT `zmiana-treści: <co> — <dlaczego>`.
   NIGDY nie skracaj ani nie przeredagowuj treści pod limity kontraktu. Stwierdzenie > 200 znaków, przeczenie
   w zestawie („fałszywe”), opcje nieparsowalne → piszesz pytanie jako SBA (DLACZEGO-NIE), treść zostaje oryginalna.
2. **Pytanie unieważnione** (`klucz X` w info): ustal najlepszą odpowiedź z książki, wpisz jako KLUCZ,
   w PROJEKT `klucz-unieważnione: <litera> — <dlaczego>`. Bloki piszesz pod tę odpowiedź.
3. **Klucz CEM sprzeczny z książką / aktualną wiedzą:**
   - jeśli książka (albo stan wiedzy w dacie egzaminu) potwierdza klucz CEM, a później wiedza się zmieniła →
     bloki pod klucz CEM + jedno rzeczowe zdanie o stanie obecnym w WYJAŚNIENIU (bez „klucz mówi X, ale…”);
   - jeśli klucz CEM jest Twoim zdaniem po prostu błędny (książka wprost mówi co innego) → NIE piszesz bloków.
     Do `praca/KONFLIKTY-<p>.txt`: `ID | klucz CEM | Twoja odpowiedź | 1–2 zdania | dowód: [plik:linia] „cytat”`.
4. Rozkład odpowiedzi zdających to złoto: **najczęściej wybierany dystraktor to kandydat na PIVOT**.
   Dystraktor, który wybrało >25%, zasługuje na najstaranniejszy komentarz w DLACZEGO-NIE.
5. Rycina w info → jeśli pytania nie da się rozstrzygnąć bez obrazka, opisz w blokach to, co wynika z trzonu
   i opcji, a w PROJEKT `uwaga: rycina`.

## Bloki (UFO 3.0.2, skrót — wiąże pełny standard)
- **TEMAT**: kod z `ref/tematy.md` zgodny z treścią pytania. Przedmiot w kolejce bywa błędny (bloki arkuszy się przesuwają):
  pytanie ewidentnie z innego przedmiotu → TEMAT tego przedmiotu + `uwaga: przedmiot`, a dowodu szukasz w książce TEGO
  przedmiotu (`grep -rn -i … ksiazki/` przeszukuje wszystkie). Poczekalnia zachowawczej może iść do END-xx.
- **TYP**: `T-UZUP` (SBA), `T-OCEN`/`T-ZEST` (zestaw). Zestaw zapisujesz jako `STWIERDZENIA` tylko, gdy KAŻDA opcja to zestaw
  numerów (`1, 2 i 4`, `tylko 3`, `wszystkie wymienione`) — jeśli jest opcja „żadne…”, „inna kombinacja” albo inna
  nieparsowalna, piszesz jak SBA (DLACZEGO-NIE dla każdej opcji poza kluczem).
- SBA: `ZASADA` (≤140 zn., fiszka: JEDNA reguła, którą da się zapamiętać — nie wyliczanka i nie streszczenie klucza), `WYJAŚNIENIE` (akapit 1: dane z trzonu → kryterium z PIVOT → decyzja; ≤70 słów;
  1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla każdej opcji poza kluczem (≤22 słowa, co dokładnie się
  myli; zachowaj kwalifikator opcji: zawsze, nigdy, wyłącznie, tylko…), `PUŁAPKA` tylko gdy jest przenośna heurystyka,
  `KONTRAST` tylko z nowym wymiarem.
- Przeczenie w trzonie („nie jest”, „z wyjątkiem”): klucz = jedyne zdanie fałszywe; komentarze pozostałych: „Trafne: …”.
- Zestaw: `STWIERDZENIA:` wiersz `n | P/F | etykieta ≤60 zn. | uzasadnienie | korekta (tylko F)`, `PIVOT: numer | kryterium`,
  `WYJAŚNIENIE:` jedno zdanie spinające ≤300 zn.
- Zakazy (bramka): litery opcji w blokach, słowa książka/podręcznik/źródło/materiał/rozdział/autor, nazwiska autorów
  podręcznika, formy -łeś/-łaś, tryb rozkazujący, prosty cudzysłów `"`, „w tym podziale”, „Usuń/dodaj”.
- Siła twierdzenia = siła źródła. Strzałka `→` tylko przyczynowo.

## PROJEKT (ślad dowodowy, nie idzie do bazy)
- min. jeden `dowód: [plik.txt] „dosłowny fragment ≥ 8 słów”` potwierdzający klucz lub rozstrzygające stwierdzenie.
  Kopiuj z wyniku grep (także literówki OCR). Lokalizator = nazwa pliku z SRC.
- `wiedza-ogólna: <czego dotyczy>` — gdy książka nie pokrywa (oszczędnie, ale lepiej to niż zmyślony cytat).
- `źródło-www: <URL> „fragment”` — tylko przedmioty bez książki (nie jest weryfikowane automatycznie — wolisz `dowód:` z pliku w zrodla/).
- `zmiana-treści:`, `klucz-unieważnione:`, `uwaga:`.

## Przedmioty bez książki (zpu, mra, orz, bip)
Źródła: akty prawne (ISAP / API Sejmu, teksty jednolite), KEL (nil.org.pl), wytyczne ERC/PRC, ZUS, NFZ, PZH, WHO.
Teksty do `zrodla/<p>/` zapisuj WYŁĄCZNIE narzędziem, nigdy ręcznie: `curl -sL <url> -o …` (+ `pdftotext`/konwersja HTML→tekst
skryptem). API Sejmu (api.sejm.gov.pl) i część stron działa przez curl. WebFetch zwraca streszczenie — NIE zapisuj
jego wyniku do zrodla/ i nie cytuj go w `dowód:`; jeśli tylko WebFetch dał treść, użyj `źródło-www: <URL>` albo
`wiedza-ogólna:`. Ręcznie wpisany plik w zrodla/ = sfałszowany dowód. Klucz CEM obowiązuje w dacie egzaminu — gdy prawo zmieniło się później, zdanie o stanie
obecnym w WYJAŚNIENIU. Dowód: `dowód: [nazwa.txt] „…”` z tych plików albo `źródło-www:`; resztę `wiedza-ogólna:`.

## Pętla (lean)
1. `python3 tools/ufo3_build.py export kolejka/<p>.jsonl --out scratch/<p>.export.txt` → szkielet.
2. Pisz `praca/<p>.txt` porcjami po 8 pytań (Write pierwszej porcji, potem `cat >> praca/<p>.txt <<'KONIEC'`).
   Bloki oddzielone linią `---`. Format = szkielet z wypełnionymi polami + PROJEKT. Usuń wiersz „źródło: eksport z bazy”.
3. Bramki (po całości; poprawiaj **Editem punktowo**, nigdy nie przepisuj pliku):
```
python3 tools/check_cem.py <p>                                                          # 0 FAIL
python3 tools/verify_source.py praca/<p>.txt --source ksiazki/    # (zpu/mra/orz/bip: --source zrodla/<p>/)  0 niepotwierdzonych
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer     # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md        # 0 FAIL
```
   WARN audytu: popraw albo `uwaga: E0x — <uzasadnienie>`; cel ≤15% pytań z WARN.
4. Samokontrola: 5 losowych pytań — każde zdanie bloków obok dowodu. Zdanie bez pokrycia → popraw.

## Raport
Dopisz jedną linię do `raporty/POSTEP.tsv` (utwórz, jeśli brak):
`<p>\t<pytań w kolejce>\t<z blokami>\t<konflikty>\t<unieważnione rozstrzygnięte>\t<zmiany treści>\t<z WARN>\t<wiedza-ogólna>\t<uwagi krótko>`

Zwróć ≤120 słów: liczby z linii, ID konfliktów z 1 zdaniem, wady systemowe, jeśli są.
