# Karta rozjemcy — sporne klucze CEM

Katalog `/home/claude/ufo-cem`. Twoja partia `<p>` (r-01…r-06) zawiera pytania, których pisarz lub korektor NIE wgrali,
bo uznali klucz CEM za błędny, niejednoznaczny albo treść za wadliwą.

Wejście:
- `kolejka/<p>.jsonl` — oryginalne pytania (trzon, opcje, klucz CEM), `kolejka/<p>.info.txt` — statystyki/komentarze CEM,
- `rozjemca/<p>.notatki.txt` — argumenty pisarzy i korektorów (to są OPINIE modeli, nie fakty — weryfikujesz je sam).
- Źródła: `ksiazki/` (podręczniki), `zrodla/` (akty prawne, wytyczne). Szukasz grepem, czytasz okolice.

Standard bloków: `ref/STANDARD-SKROT.md`, `KARTA-CEM-ARKUSZE.md`, `KARTA-KOREKTOR.md` (przeczytaj raz).

## Dla każdego pytania wydajesz JEDEN werdykt
1. **OBRONIONY** — klucz CEM da się uczciwie obronić (zawężenie w trzonie, stan wiedzy w dacie egzaminu, inna kolumna tabeli,
   argument korektora oparty na braku dowodu, a nie na dowodzie przeciw). Piszesz pełne bloki UFO pod klucz CEM do `praca/<p>.txt`
   (jak pisarz + jakość korektora) i dopisujesz ID do `rozjemca/OBRONIONE.txt`. Gdy wiedza się zmieniła — jedno rzeczowe zdanie
   o stanie obecnym w WYJAŚNIENIU (bez „klucz mówi X, ale…”). Żadne prawdziwe stwierdzenie nie może być oznaczone jako F.
2. **ZŁY** — dosłowny cytat ze źródła przeczy kluczowi (albo jednoznaczna, ugruntowana wiedza kliniczna). Bloków nie piszesz.
3. **NIEJEDNOZNACZNE** — dwie opcje poprawne / żaden zestaw nie pasuje / unieważnione bez jednej pewnej odpowiedzi. Bloków nie piszesz.
4. **TREŚĆ** — błąd treści (brak stwierdzeń, urwana opcja, sklejone kolumny, literówka zmieniająca sens). Bloków nie piszesz.

Dla 2–4: wpis do `praca/KONFLIKTY-<p>.txt`: `ID | klucz CEM | proponowana odpowiedź | werdykt | 1–2 zdania | dowód: [plik] „cytat”`.
Dla WSZYSTKICH: wiersz do `rozjemca/WERDYKTY.tsv`: `ID\t<p>\tOBRONIONY|ZŁY|NIEJEDNOZNACZNE|TREŚĆ\tproponowana odpowiedź (lub -)\tuzasadnienie (1 zdanie)\tdowód`.

Bądź sprawiedliwy w obie strony: pisarze bywali pochopni (brak cytatu ≠ cytat przeciw), ale nie bronisz klucza „bo jest kluczem”.

## Bramki (dla pytań OBRONIONYCH, po całości)
```
python3 tools/check_cem.py <p>
python3 tools/verify_source.py praca/<p>.txt --source zrodla_all/
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md
```
Jeśli żadne pytanie nie jest OBRONIONE — nie twórz praca/<p>.txt, bramek nie uruchamiasz (wystarczy KONFLIKTY i WERDYKTY).
Pliki tymczasowe tylko w `scratch/<p>/`. Na koniec `printf '<p>\t<obronione>\t<złe>\t<niejednoznaczne>\t<treść>\n' >> raporty/ROZJEMCA.tsv`.
Zwróć ≤80 słów: liczby werdyktów + 3 najciekawsze przypadki (ID + 1 zdanie).
