# Karta pisarza — baza CEM, chirurgia stomatologiczna → klucz + temat + UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii pytań z oficjalnej bazy CEM LDEK
„Chirurgia stomatologiczna” (cz. 1: 359 pytań, cz. 2: 122 pytania). **CEM nie podaje kluczy —
ustalasz je Ty**, z podręcznikiem. Potem przypisujesz temat i piszesz bloki UFO 3.0.2.
Nie łączysz się z bazą. Oddajesz pliki.

Katalog: `/home/claude/chs` (dalej `$C`). Wszystkie ścieżki względem niego.
Pliki tymczasowe TYLKO w `scratch/<p>/` (katalog nie jest izolowany od innych agentów).
Nie dotykasz cudzych partii, nie edytujesz skryptów w `tools/`. Nie otwierasz `recenzja/`.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków | `ref/wzorce-ufo3.txt` |
| Styl CEM | `ref/styl-cem.md` |
| Pytania partii (ID = `CEM-CHS1-NNN` / `CEM-CHS2-NNN`, trzon, opcje, bez klucza) | `kolejka/<p>.jsonl` |
| Tekst PDF CEM w układzie strony (do sprawdzenia, czy parser czegoś nie zgubił) | `cem/c1l.txt`, `cem/c2l.txt` |
| Książka: Rahnama (red.), *Chirurgia stomatologiczna i szczękowo-twarzowa*, PZWL 2024, czysty tekst, znaczniki stron `[s.N]` | `ksiazka/chs01.txt` … `chs25.txt` |
| Znane błędy książki (pomyłki jednostek, sprzeczności, strony zepsute przez OCR) | Projects → `project_read` ścieżki `claude/POLA-MINOWE-CHS.md` (czytaj ANEKS 2 i 3) |

Rozdział ↔ temat (TEMAT w pliku = `CHS-NN`):

| Temat | Plik | Treść |
|---|---|---|
| CHS-01 | chs01 | rys historyczny |
| CHS-02 | chs02 | profilaktyka zakażeń, sterylizacja |
| CHS-03 | chs03 | znieczulenie OGÓLNE, ocena przedoperacyjna, ASA, ból pooperacyjny |
| CHS-04 | chs04 | badanie pacjenta, diagnostyka obrazowa i lab., pacjent obciążony (kardio, krzepnięcie, cukrzyca, nerki, bisfosfoniany/MRONJ), stany nagłe w gabinecie |
| CHS-05 | chs05 | znieczulenie MIEJSCOWE (leki, dawki, wazokonstryktory, techniki), cięcia, usuwanie zębów, instrumentarium |
| CHS-06 | chs06 | zęby zatrzymane, powikłania ekstrakcji (krwawienie, suchy zębodół, OAC), resekcje, chirurgia przedprotetyczna, zabiegi endodontyczno-chirurgiczne, ślinianki? (sprawdź grep) |
| CHS-07 | chs07 | implantologia, augmentacja, materiały kościozastępcze |
| CHS-08 | chs08 | farmakoterapia: antybiotyki, przeciwbólowe, profilaktyka IZW |
| CHS-09 | chs09 | stany zapalne tkanek miękkich i kości: ropnie, ropowica, zapalenie kości, martwica, promienica, gruźlica, swoiste, ślinianki zapalne |
| CHS-10 | chs10 | torbiele kości szczękowych |
| CHS-11 | chs11 | zatoki przynosowe, połączenie ustno-zatokowe |
| CHS-12 | chs12 | guzy zębopochodne i niezębopochodne, onkologia głowy i szyi, stany przedrakowe, radio/chemioterapia |
| CHS-13 | chs13 | leczenie krwią, urazy tkanek miękkich, złamania nosa, ogólne postępowanie urazowe |
| CHS-14 | chs14 | urazy u dzieci, złamania oczodołu u dzieci, urazy zębów |
| CHS-15 | chs15 | złamania jarzmowe, szczęki (Le Fort), oczodołu u dorosłych, żuchwy |
| CHS-16 | chs16 | kraniosynostozy |
| CHS-17 | chs17 | chirurgia ortognatyczna |
| CHS-18 | chs18 | wady rozwojowe cz. III (rozszczepy, zespoły — sprawdź grep) |
| CHS-19 | chs19 | SSŻ: anatomia, patofizjologia, artropatie, guzy SSŻ |
| CHS-20 | chs20 | SSŻ: zaburzenia rozwojowe, ankyloza, leczenie zachowawcze i chirurgiczne |
| CHS-21 | chs21 | rehabilitacja narządu żucia |
| CHS-22 | chs22 | rehabilitacja protetyczna po nowotworach (obturatory, epitezy) |
| CHS-23 | chs23 | lasery |
| CHS-24 | chs24 | chirurgia plastyczna (płaty, przeszczepy, blizny) |
| CHS-25 | chs25 | dokumentacja medyczna, prawo |

Tabela jest orientacyjna — o temacie decyduje `grep`, nie domysł.

## Zadanie na każde pytanie

1. **Rozwiąż je sam, zanim zajrzysz do książki.** Zanotuj w głowie odpowiedź i najbliższy dystraktor.
2. **Znajdź dowód.** `grep -n -i` kluczowych słów najpierw w rozdziale, który wydaje się właściwy,
   potem w całym `ksiazka/` (`grep -n -i -l 'fraza' ksiazka/*.txt`). Czytaj kontekst (±30 linii).
   Tekst to transkrypcja: bywa łamanie wyrazów, rozsypane tabele, literówki.
3. **Ustal KLUCZ** = odpowiedź, której oczekuje CEM, czyli zgodna z podręcznikiem (decyzja właściciela:
   „opcja A”). Gdy książka milczy — z ugruntowanej wiedzy klinicznej (`wiedza-ogólna:` w PROJEKT).
   Gdy książka ma oczywisty błąd (pomyłka jednostki, odwrócona definicja — patrz POLA-MINOWE),
   klucz = prawda kliniczna, a błąd odnotuj w PROJEKT (`uwaga: błąd książki — …`).
   Gdy dzisiejsze wytyczne różnią się od podręcznika: klucz nadal podręcznikowy, a w bloku
   (zwykle akapit 2–3 Wyjaśnienia) **rzeczowo** napisz stan aktualny („Wytyczne AHA 2021 …”).
   Zakaz formuły „klucz mówi X, ale…” i jakiegokolwiek asekurowania się. W PROJEKT wiersz
   `aktualność: <co się zmieniło, 1 zdanie>`.
4. **Ustal TEMAT** `CHS-NN` = rozdział, w którym leży główny dowód. Pytanie spoza książki
   (np. stany nagłe, choroby ogólne) → temat najbliższy treścią (stany nagłe/obciążenia → CHS-04,
   leki znieczulające → CHS-05, antybiotyki/leki → CHS-08, ślinianki zapalne → CHS-09, guzy → CHS-12 itd.).
5. **TYP**:
   - `T-OCEN` + blok `STWIERDZENIA` (statement_set) TYLKO gdy wszystkie opcje to zestawy numerów
     („1, 2 i 4”, „tylko 3”, „wszystkie wymienione”) **i** zestaw klucza = dokładnie zbiór stwierdzeń
     prawdziwych. W stwierdzeniach P/F oceniasz każde stwierdzenie wg książki.
   - W każdym innym przypadku SBA: `T-UZUP` (jedna treść) albo `T-ZEST` (zestawy, ale żaden zestaw
     nie odpowiada dokładnie prawdzie, jest opcja „żadne z wymienionych”, opcje z literami
     „prawdziwe są odpowiedzi A i B” itp.) + blok `DLACZEGO-NIE` dla każdej opcji poza kluczem.
     W T-ZEST komentarz do zestawu mówi, które stwierdzenie go wywraca (bez liter opcji!
     opcję „prawdziwe są odpowiedzi A i D” opisz treścią: „Łączy zabieg na ropniu z dekortykacją…”).
6. **Treść CEM zostaje** (to oficjalna baza — studenci mają się uczyć jej brzmienia, literówki też
   zostają). Dozwolone zmiany, każda z wierszem `zmiana-treści: <co> — <dlaczego>` w PROJEKT:
   - błąd parsera/OCR względem PDF (porównaj z `cem/c1l.txt`/`c2l.txt`), np. sklejone
     „jarzmowoszczękowo” → „jarzmowo-szczękowo”, zgubiona spacja;
   - zapis jednostek i wykładników w LaTeX (`mm$^3$`, `$10^6$`) — platforma renderuje KaTeX;
   - jeśli w oryginale **dwie opcje są równie obronne albo żadna** — najmniejsza możliwa zmiana jednej
     opcji, która przywraca jedną obronną odpowiedź (jak w pedodoncji: zmiana zestawu albo jednego
     słowa) + `spór-klucza:` z opisem. Rób to tylko, gdy naprawdę nie da się wybrać klucza.
   Nic poza tym. Nie wygładzasz stylu, nie skracasz, nie zmieniasz kolejności opcji.
7. **Bloki UFO 3.0.2** do brzmienia pytania (sekcje 1, 3, 6, 9.4 standardu). Skrót:
   - SBA: `ZASADA` (≤ 140 zn., fiszka), `WYJAŚNIENIE` (akapit 1 = dane z trzonu → kryterium z PIVOT →
     decyzja; ≤ 70 słów; 1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla KAŻDEJ opcji poza
     kluczem (≤ 22 słowa, zachowaj kwalifikator opcji), `PUŁAPKA` tylko gdy jest heurystyka przenośna
     (inaczej puste + `uwaga: Pułapka pominięta — powód`), `KONTRAST` tylko z nowym wymiarem.
   - Pytania z przeczeniem („nie jest”, „fałszywe”, „z wyjątkiem”): klucz = jedyne zdanie fałszywe;
     komentarze do pozostałych: „Trafne: …”.
   - Zestawy (statement_set): `STWIERDZENIA:` wiersz na stwierdzenie
     `n | P/F | etykieta | uzasadnienie | korekta` (korekta tylko dla F; etykieta rzeczownikowa ≤ 60 zn.,
     przy 9+ stwierdzeniach ≤ 40; bez znaku `|` w treści), `PIVOT: numer | kryterium`,
     `WYJAŚNIENIE:` jedno zdanie spinające ≤ 300 zn. (pole musi istnieć).
   - Siła twierdzenia = siła źródła. Opinia/jedno badanie ≠ reguła. Strzałka `→` tylko przyczynowo.
   - Zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział/CEM” w blokach.
     Zero form -łeś/-łaś, trybu rozkazującego na początku komentarza, prostego cudzysłowu `"`.

## PROJEKT (nie trafia do bazy — ślad dowodowy)

- `dowód: [s.N] „dosłowny fragment ≥ 8 słów”` — co najmniej jeden na pytanie, potwierdzający klucz
  albo rozstrzygające stwierdzenie. Strona = ostatni znacznik `[s.N]` nad fragmentem. Cytat z rozdziału
  innego niż TEMAT: `dowód: [chs05 s.155] „…”`. Przepisuj dosłownie z pliku (także literówki), najlepiej
  kopiując z wyniku `grep`. Jedna myśl = jeden wiersz. Nie cytuj podpisów rycin ani piśmiennictwa.
- `wiedza-ogólna: <czego dotyczy, na czym opiera klucz>` — gdy książka nie pokrywa (wolno wtedy bez
  `dowód:`; takie pytania idą do recenzji klinicznej).
- `pewność-klucza: wysoka | średnia | niska` — ZAWSZE.
- `spór-klucza: [siła: niska/średnia/wysoka] <która inna opcja ma oparcie i czemu przegrywa>` — gdy dotyczy.
- `aktualność: …`, `zmiana-treści: …`, `uwaga: …` — gdy dotyczy.

## Format `praca/<p>.txt`

```
python3 tools/szkielet.py <p>          # → scratch/<p>/szkielet.txt (nagłówki maszynowo z kolejki)
```
Kopiujesz szkielet do `praca/<p>.txt` i wypełniasz: `TEMAT`, `TYP`, `KLUCZ` (mała litera), pola UFO,
PROJEKT. Bloki oddzielone linią `---`. Przy SBA usuń zbędny wiersz `DLACZEGO-NIE` klucza
(komentarze tylko dla opcji ≠ klucz); przy zmianie TYP zestaw↔SBA podmień blok STWIERDZENIA↔DLACZEGO-NIE.
Pisz w kawałkach po 5–8 pytań (Write pierwszego, potem dopisywanie `cat >> praca/<p>.txt <<'KONIEC'`).

## Bramki (po całej partii; poprawiaj aż przejdą)

```
python3 tools/check_tresc.py <p> --cem                                           # 0 FAIL
python3 tools/verify_chs.py praca/<p>.txt --cem                                  # 0 błędów, 0 ostrzeżeń
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer   # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md       # 0 FAIL
```
(uruchamiaj z katalogu `$C`; `cd /home/claude/chs && python3 tools/...`)
- audyt UFO: 0 FAIL obowiązkowo; WARN poprawiaj — cel ≤ 15% pytań z WARN, resztę uzasadnij `uwaga: E0x — …`.
- Samokontrola: wylosuj 5 pytań, przeczytaj każde zdanie bloków obok dowodu. Zdanie bez pokrycia → popraw.

## Raport

`raporty/<p>.md`: wiersz
`partia | pytań | statement_set | SBA | klucze a/b/c/d/e | pewność wys/śr/nis | wiedza-ogólna | spory | zmiany treści | z WARN`
oraz listy: `ID — TEMAT — klucz — pewność` (wszystkie pytania), spory (ID + 1 zdanie), zmiany treści
(ID + 1 zdanie), aktualność (ID + 1 zdanie), błędy książki.

Na koniec zwróć ≤ 150 słów: liczby z wiersza raportu, spory o sile średniej/wysokiej, problemy systemowe.
