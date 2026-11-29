# Brief: hasła PER-05 (Kliniczne badanie periodontologiczne) do atlasu Kurs na LDEK

Piszesz hasła encyklopedyczne dla studentów stomatologii uczących się do LDEK. Każde hasło to jeden plik Markdown z frontmatterem plus opcjonalny plik kart. Źródłem jest podręcznik: Górska R. (red.), Periodontologia, wyd. 3.1, rozdział 5 (s. 53–65). Zasada nadrzędna: nic z podręcznika nie pomijamy i niczego nie zmyślamy.

## 1. Co przeczytać najpierw (w tej kolejności)

1. `/mnt/user-data/outputs/koncept/04-KONTRAKT-TRESCI-HASEL.md` (format, pola, relacje).
2. Wzory gotowych haseł w `/mnt/user-data/outputs/koncept/hasla/`:
   - `per-bop.md` (pełne hasło), `per-sonda-who.md` (średnie), `per-szczelina-dziaslowa.md` (krótkie), `per-gi.md` (hasło spoza podręcznika),
   - `per-bop.karty.jsonl`, `per-sonda-who.karty.jsonl` (karty).
3. `/mnt/user-data/outputs/koncept/hasla/PER-05-lista-hasel.md` (lista 61 haseł ze stronami i uwagami).
4. Tekst rozdziału 5: plik na Dysku Google, id `1nx3cfM2DUeg-PHRqdADF9SzMrz7yTdYl`, narzędzie `mcp__Google_Drive__read_file_content` (jeśli schemat nie jest załadowany, użyj ToolSearch: `select:mcp__Google_Drive__read_file_content`). Znaczniki `[s.NN]` to numery stron. Ryciny są usunięte. Jeśli nie możesz odczytać pliku, przerwij i zgłoś to w raporcie; nie pisz haseł z pamięci.

## 2. Zasady treści

- Język polski, 2. osoba tam, gdzie zwracasz się do czytelnika, krótkie zdania, fachowe nazewnictwo. Bez lania wody, bez zwrotów typu „warto zauważyć", bez konstrukcji „to nie X, to Y", bez myślników wtrąceń. Wyliczenia zawsze w punktach albo tabeli.
- Część podręcznikowa: każda liczba, próg, definicja i strona muszą dać się wskazać w tekście rozdziału. Przy sekcji albo tabeli podaj stronę w formie `(s. 54)`.
- Wszystko spoza rozdziału 5 idzie do ramki `> [!POZA] Poza podręcznikiem` i musi być sprawdzone w wyszukiwarce (WebSearch). W „Uwagach redakcyjnych" napisz, w jakim źródle to sprawdziłeś. Czego nie potwierdzisz, tego nie piszesz.
- Gdy podręcznik rozmija się z piśmiennictwem, treść główna jest podręcznikowa, a rozbieżność opisujesz w ramce POZA.
- Ramki: `[!ZAPAMIETAJ]` obowiązkowa jako pierwsza (1–2 zdania, sedno), `[!PULAPKA]`, `[!SPRAWDZ]` i `[!ODPOWIEDZ]` obowiązkowe; `[!LANCUCH]` (przyczyna → skutek) i `[!ANALOGIA]` tylko tam, gdzie realnie pomagają. Łańcuch i analogia to warstwa redakcyjna: w „Uwagach redakcyjnych" zaznacz, że to Twoje objaśnienie.
- Pułapki bierz z wyjaśnień pytań (sekcja 5 tego briefu) i z miejsc, gdzie tekst łatwo pomylić.
- Długość dopasuj do materiału: hasło opisowe z jednego akapitu podręcznika ma być krótkie (jak `per-szczelina-dziaslowa.md`). Nie dopisuj treści, żeby hasło wyglądało poważniej.
- Nie podawaj nazwisk prowadzących, nazw sesji egzaminacyjnych ani lat egzaminów. Słowa „egzamin" i „pytanie egzaminacyjne" są w porządku.
- Bez emoji.

## 3. Frontmatter (dokładnie te pola, w tej kolejności)

```
---
id: per-...
nazwa: "..."
aliasy: [..., ...]
przedmiot: ldew-periodontologia
temat: PER-05
typ: wskaznik | pomiar | klasyfikacja | objaw | struktura | pojecie | narzedzie | badanie | algorytm | jednostka | zabieg | material | lek | eponim
B: false
strony: "54"
poza_podrecznikiem: false
powiazane:
  - { id: per-..., relacja: roznicuj | para | leczenie | powiklanie | klasyfikacja | czesc | zob, opis: "krótko, po co ten link" }
pytania: [id, id]
pytania_glowne: [id]
karty: [per-05-kNNN]
status: szkic
wersja: "0.1"
---
```

- `id` i nazwa pliku: dokładnie jak w przydziale. Nie zmieniaj identyfikatorów.
- `aliasy`: skróty, nazwy angielskie i eponimy, po których student będzie szukał. Tylko takie, które występują w tekście rozdziału albo są powszechnie znane i sprawdzone.
- `B: true` tylko wtedy, gdy w przydziale napisano, że pojęcie występuje w pytaniu egzaminacyjnym.
- `powiazane`: wyłącznie identyfikatory z listy w sekcji 6. Nie linkuj hasła do samego siebie.
- `pytania` i `pytania_glowne`: dokładnie według przydziału. Puste listy zapisuj jako `[]`.
- `status: szkic`. Zatwierdza ktoś inny.
- Po treści dwie sekcje: `## Źródła` (podręcznik ze stronami, plus prace źródłowe dla ramki POZA) i `## Uwagi redakcyjne (nie do publikacji)` (co jest z tekstu, co jest Twoim objaśnieniem, czego nie było w rozdziale, jakie ryciny są usunięte).

## 4. Karty

- Plik `<id>.karty.jsonl`, jedna karta w wierszu, pola: `id`, `blok` ("PER-05"), `temat` ("PER-05"), `typ` (formatka | wymien | lancuch | porownanie), `czestosc` ("B" albo ""), `przod`, `tyl` (lista krótkich punktów), `kluczowe` (lista grup; grupa to lista równoważnych fraz), `strony`.
- Identyfikatory kart tylko z Twojego zakresu (podany w przydziale).
- Co najmniej jedna karta na hasło, które ma coś do zapamiętania (liczby, listy, definicje). Hasło czysto opisowe może nie mieć karty; wtedy `karty: []`.
- Frazy w `kluczowe` pisz małymi literami bez polskich znaków (rdzenie słów, np. `zbledni`). Liczby jako `0,25` albo `10-15`. Każda grupa musi trafiać w `tyl` i nie może występować w `przod`. Unikaj grup, które trafi dowolna odpowiedź.
- Każdą kartę wpisz do pola `karty` swojego hasła. Kartę porównawczą może wskazać kilka haseł.
- Sprawdź karty prawdziwą sprawdzarką z aplikacji i popraw, aż wszystko przejdzie:
  `cd /home/claude/kursnaldek && tsx /home/claude/work/check.ts /mnt/user-data/outputs/koncept/hasla/<plik>.karty.jsonl [kolejne pliki]`
  Wynik ma mieć „z bledami 0" i pustą adnotację „W PYTANIU".

## 5. Pytania z banku (do pułapek i do pola `pytania`)

- per-05-009: kieszonki 6 mm przy trzonowcach u 46-latka → leczenie u periodontologa. Badanie ogólnostomatologiczne ma ustalić, czy pacjent może być leczony na miejscu (stadium I–II), czy wymaga specjalisty.
- per-05-019 (stwierdzenia): uraz pierwotny to siły nadmierne na zdrowe przyzębie; wtórny to siły fizjologiczne na zredukowane przyzębie; przy siłach ortodontycznych strefa kompresji i rozciągania w ozębnej. Pułapka: odwrócona definicja pierwotnego; ruchomość nie jest rozstrzygającym objawem choroby.
- per-05-020: niemodyfikowalne czynniki ryzyka to wiek, płeć, rasa, czynnik genetyczny. Pułapka: status społeczny i wieloletni nałóg są modyfikowalne, nawet jeśli trudno je zmienić.
- per-05-021: utrata kości: stadium I do 15%, stadium II od 15% do 1/3 dokoronowej długości korzenia, stadia III i IV powyżej 1/3. Liczy się procentowo od CEJ dowierzchołkowo, dla każdego zęba wartość maksymalna.
- per-05-022: BL[%]/wiek: poniżej 0,25 stopień A, 0,25–1,0 stopień B, powyżej 1,0 stopień C. Ta sama utrata u młodszego daje wyższy iloraz.
- per-05-023: zdrowe przyzębie w RTG: AC–CEJ średnio 2 mm (1–3 mm), nienaruszona blaszka zbita; do analizy przyzębia status 10–14 zdjęć.
- per-05-024 (stwierdzenia): Placek wyróżnił 4 typy przyczepu wędzidełek, w tym penetrujący brodawkę; test pociągania i triada objawów; szczelina Stillmana po powtarzanym urazie mechanicznym; feston MacCalla z przeciążenia zęba. Pułapka: zamiana przyczyn Stillmana i MacCalla; feston to pogrubiały fałd z recesją, szczelina to linijne pęknięcie.
- per-05-025 (stwierdzenia): algorytmy EFP mają formę drzew decyzyjnych; start od radiologicznej oceny utraty kości; BoP powyżej 10% to stan zapalny; postać uogólniona powyżej 30% zębów; najpierw zasięg i stadium, potem stopień.
- per-05-027: rozległość zapalenia dziąseł mierzy BoP; wskaźnik krwawienia z brodawek wg Mühlemanna (PBI) stopniuje nasilenie; CPI i Periotest to błędne odpowiedzi.
- per-05-030 i cem-p09s1-118: klasyfikacja Hampa: I do 3 mm poziomo, II ponad 3 mm bez przejścia, III na wylot. Pionowo mierzą Tarnow i Fletcher.
- per-05-032: szczelina Stillmana to wynabłonkowane linijne pęknięcie dziąsła wzdłuż długiej osi zęba, zwykle po powtarzającym się urazie mechanicznym (np. nieprawidłowe szczotkowanie). Feston MacCalla to recesja ograniczona pogrubiałym fałdem, z resorpcją blaszki przedsionkowej, zwykle z przeciążenia.
- per-05-033: AC–CEJ średnio 2 mm; 3 mm to górna granica wahań, nie średnia.
- per-05-035: Periotest mierzy elektronicznie ruchomość zębów i pierwotną stabilizację implantów. Periotron mierzy objętość płynu szczeliny dziąsłowej (sprawdzone w piśmiennictwie).

## 6. Wszystkie identyfikatory haseł PER-05 (tylko do nich wolno linkować)

Już napisane: per-api, per-bop, per-cal, per-cpitn-psr, per-furkacja, per-furkacja-tarnow, per-gi, per-kieszonka-przyzebna, per-kieszonka-rzekoma, per-miejsca-pomiarowe, per-pcr, per-ppd, per-recesja, per-recesje-cairo, per-ruchomosc, per-ruchomosc-zaadaptowana, per-sila-sondowania, per-sonda-kalibrowana, per-sonda-who, per-sondowanie-implantow, per-szczelina-dziaslowa.

Do napisania teraz: per-zdrowe-przyzebie, per-objawy-destrukcji, per-badanie-struktura, per-badanie-ogolnostom, per-czynniki-ryzyka, per-amp, per-wezly-chlonne, per-gingivosis, per-wykwity-opis, per-szczelina-stillmana, per-feston-mccalla, per-wedzidelka-placek, per-test-pociagania, per-palpacja-dna, per-starcie-patologiczne, per-parafunkcje, per-czynniki-retencyjne, per-uklad-stomatognatyczny, per-pi, per-wybarwianie, per-krwawienie-objaw, per-badanie-okluzji, per-uraz-zgryzowy, per-karta-perio, per-periotest, per-rtg-zdrowe, per-bl, per-bl-wiek, per-algorytmy-efp, per-pli, per-sbi, per-pbi, per-gbi, per-bop-predykcja, per-ruchomosc-miller, per-furkacja-hamp-glickman, per-fenotyp-dziasla.

## 7. Czego nie robisz

- Nie zmieniasz ani nie usuwasz istniejących plików. Tworzysz tylko pliki swoich haseł w `/mnt/user-data/outputs/koncept/hasla/`.
- Nie zapisujesz niczego do bazy danych ani na Dysk. Baza i Dysk tylko do odczytu.
- Nie piszesz haseł spoza swojego przydziału.

## 8. Raport końcowy (krótko)

- lista utworzonych plików,
- dla każdego hasła: strony, liczba kart, wynik sprawdzarki kart,
- wszystko, czego nie udało się potwierdzić w tekście albo w źródłach,
- miejsca, w których podręcznik jest niejasny albo sprzeczny.
