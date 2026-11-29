# Zlecenie: ryciny i schematy SVG do Fizjologii (stomatologia), Kurs na LDEK

Pracujesz dla Miłosza (właściciel Kurs na LDEK, kursnaldek.pl). Zadanie jest autonomiczne: zrób wszystko od audytu do wdrożenia na produkcję, sprawdź wynik i zdaj raport. Pytaj tylko przy decyzji nieodwracalnej, której ten dokument nie rozstrzyga.

## 0. Zanim zaczniesz

1. Przeczytaj nasz wspólny kontekst z repo `miuoshk/MKClaudeBrain`: najpierw README albo indeks, potem wszystko o Kurs na LDEK i Fizjologii. Jeśli coś tam przeczy temu dokumentowi, wygrywa ten dokument (jest nowszy: 29.11.2026).
2. Repo aplikacji: `miuoshk/KursNaLDEK` (Next.js 16, Supabase). Lokalny klon jest na Macu Miłosza. Pracuj w nim, zrób `git pull` na `main`.
3. Przeczytaj w repo (w tej kolejności):
   - `AGENTS.md` / `CLAUDE.md`
   - `docs/fizjologia/STAN-FIZJOLOGIA.md` (stan przedmiotu)
   - `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`, sekcje 2–5 (dyrektywy, ryciny, walidator)
   - `scripts/podrecznik/import-figures.ts` (nagłówek z poleceniami) i `scripts/podrecznik/lib/localFigures.ts` (`uploadLiteratureFigures`, `figureCaption`)
   - `scripts/podrecznik/lib/quoteSources.ts` (podpisy źródeł dla cytatów)
   - wzorce: 3–4 pliki `content/ryciny/fizjologia/lit-phys-*.json` + `.webp` oraz własne schematy farmakologii `content/ryciny/farmakologia/farm-01-rycina-*.svg` + `.json`
4. Materiały źródłowe są na Macu w `~/Desktop/physio`: podręczniki (`gorski.pdf`, `traczyk.pdf`; jeśli nazwy są inne, znajdź je po treści), instrukcje do ćwiczeń stomatologii (`instrukcje do cw stoma`), kolokwia (`Kolosy zbiorcze`), pliki Valkyrii. Nic tam nie zmieniaj ani nie usuwaj.

## 1. Twarde zasady

- Klucze tylko przez `.env.local` (skrypty same je czytają). Nigdy nie wypisuj, nie loguj i nie commituj kluczy.
- Baza: zero DELETE, DROP, TRUNCATE. Wycofanie ryciny = `status` inny niż `published` albo usunięcie dyrektywy z treści, nie kasowanie wiersza.
- Nie obchodź blokad uprawnień ani stron. Jeśli coś jest zablokowane, zatrzymaj ten krok i opisz go w raporcie.
- Git: osobna gałąź, PR, CI zielone, squash merge. Bez `git reset --hard`, bez force-push na `main`.
- Treść publikowana: po polsku, bez emoji, bez nazwisk prowadzących, nazw sesji i lat egzaminów, bez słowa „klucz”.
- Nie zmieniaj merytoryki rozdziałów ani haseł poza wstawieniem dyrektyw rycin. Rozstrzygnięcia z 28.11.2026 (sekcja „Rozstrzygnięte” w STAN-FIZJOLOGIA) obowiązują także na rycinach i schematach: rycina nie może uczyć odwrotnie (np. komórki tuczne nie powstają z bazofilów; przekrój dróg oddechowych jest największy w strefie oddechowej; masaż zatoki szyjnej najwyżej 5–10 s).

## 2. Stan wyjściowy (sprawdzony 29.11.2026)

- Przedmiot: `subject_id = fizjologia`, folder `fizjologia`, prefiks `phys`. Na stomatologii widoczny jako `stoma-fizjologia`, rok 2.
- Tematy: `PHYS-S1` … `PHYS-S9`, `PHYS-CX` (zaliczenie ćwiczeń). Kolokwia `PHYS-SEM-S1…S9` nie mają rozdziałów.
- Rozdziały: `content/fizjologia/podrecznik/PHYS-*.md`, 10 sztuk, na produkcji opublikowane (solver S1–S9 1,0; CX 0,9). We frontmatterze mają jeszcze `status: draft`, co trzeba poprawić (punkt 6.1).
- Hasła: `content/fizjologia/hasla/PHYS-*/phys-*.md`, 539 opublikowanych.
- Ryciny: w `content/ryciny/fizjologia/` jest **107 wyciętych rycin z książek** (`lit-phys-<temat>-NN.webp` + `.json`, licencja `quote`; Górski 71, Traczyk 36). Wszystkie są osadzone: rozdziały mają 107 dyrektyw `::rycina`, a 142 hasła też je osadzają. **Żadnej nie ma jeszcze w bazie ani w storage**, więc sloty są dziś ukryte.
- Własnych schematów SVG fizjologia nie ma jeszcze wcale.

## 3. Etap A: audyt (najpierw tylko czytasz)

Wynik zapisz w `docs/fizjologia/AUDYT-RYCIN.md` (tabela + wnioski), w punktach, bez prozy.

1. **107 istniejących rycin.** Dla każdej otwórz `.webp` i porównaj z PDF-em (`zrodlo.pdf`, `strona_pdf`, `bbox_px_200dpi`). Sprawdź:
   - kadr obejmuje całą rycinę z opisami, osiami i legendą; nic nie jest ucięte; nie ma kawałka tekstu strony, nagłówka ani numeru „Ryc. N.N”;
   - ostrość i czytelność (minimum 1000 px szerokości; jeśli skan słaby, wytnij ponownie z 300 dpi);
   - `opis` mówi po polsku, co rycina pokazuje, i zgadza się z obrazem; bez numerów rycin i stron;
   - `podpis` zawiera nazwisko autora książki, żeby `quoteSource()` je rozpoznał (wzorzec: `"Górski J. (red.), Fizjologia człowieka"` albo `"Traczyk W.Z., Fizjologia człowieka w zarysie"`);
   - `zamowienie.kategoria` jest z listy: `kliniczne, rtg, histologia, anatomia, technika, sprzet, schemat`. Jedna rycina ma dziś `wykres`, popraw ją na `schemat`;
   - rycina stoi w tym miejscu rozdziału i hasła, którego dotyczy (dyrektywa przy właściwym akapicie);
   - treść ryciny nie przeczy rozstrzygnięciom z punktu 1.
   Wynik dla każdej: `OK` / `popraw kadr` / `popraw opis` / `przenieś` / `wycofaj` (z powodem).
2. **Luki.** Przejdź każdy rozdział sekcja po sekcji (105 sekcji) i każde hasło, które nie ma ryciny, a uczy czegoś wizualnego (krzywa, cykl, przekrój, układ, zapis EKG/spirometrii, schemat regulacji). Dla każdej luki wpisz, skąd ją zapełnić:
   - **cytat z książki**, gdy w Górskim albo Traczyku jest rycina, która to pokazuje lepiej niż nasz schemat (anatomia, mikroskopia, rzeczywiste zapisy);
   - **własny schemat SVG**, gdy chodzi o mechanizm, łańcuch przyczynowy, porównanie, oś czasu albo wykres zależności, który da się narysować kodem.
3. **Limit cytatu.** Prawo cytatu (art. 29 pr. aut.) wymaga, żeby rycina służyła wyjaśnieniu naszego tekstu, a nie zastępowała książkę. Dlatego: rycina z książki tylko tam, gdzie nasz tekst ją omawia; w rozdziale średnio nie więcej niż ok. 15 cytowanych rycin; żadnych całych stron ani tabel przepisanych jako obraz.

Na końcu etapu A policz: ile rycin poprawiasz, ile nowych cytatów, ile własnych schematów. Działaj dalej bez czekania na akceptację.

## 4. Etap B: ryciny z książek (cytat)

1. Wycinanie: render strony PDF w 200 dpi (słabe skany 300 dpi), wycinek po `bbox`, zapis jako WebP (jakość ok. 90), białe tło. Bez znaku wodnego (import nie dodaje go cytatom i tak ma zostać).
2. Nazwy: `lit-phys-<temat małymi>-NN`, np. `lit-phys-s6-12`, `lit-phys-cx-14`. Numeracja kontynuuje istniejące numery w danym temacie; istniejących id nie zmieniaj.
3. Plik `.json` dokładnie w tym kształcie (jak istniejące):

```json
{
  "id": "lit-phys-s6-12",
  "plik": "lit-phys-s6-12.webp",
  "szerokosc": 1210,
  "wysokosc": 690,
  "opis": "Co pokazuje rycina, po polsku, jednym zdaniem albo dwoma, z kluczowymi wartościami",
  "alt": "to samo co opis",
  "podpis": "Górski J. (red.), Fizjologia człowieka",
  "pinezki": [],
  "nakladki": [],
  "licencja": "quote",
  "status": "draft",
  "zrodlo": { "wejscie": "skan", "pozycja": "Górski J. (red.), Fizjologia człowieka", "pdf": "gorski.pdf", "strona_pdf": 123, "bbox_px_200dpi": [190, 1240, 1400, 1930], "dpi": 200 },
  "zamowienie": { "kategoria": "schemat" }
}
```

4. Osadzanie: w rozdziale `::rycina{id="…"}` jako osobny akapit zaraz po akapicie, który rycinę omawia. W haśle tak samo, przy akapicie, którego dotyczy. Zero zdań typu „na rycinie 3.2”, „rycina z podręcznika” (walidator `E-SRCREF` to blokuje).
5. Ryciny oznaczone w audycie `wycofaj`: usuń dyrektywy z treści, plik i JSON zostaw, w JSON ustaw `"status": "ordered"`.

## 5. Etap C: własne schematy SVG

1. Wzorzec techniczny i wizualny to `content/ryciny/farmakologia/farm-01-rycina-*.svg`. Skopiuj z nich budowę:
   - `viewBox` (szerokość 800–1100), `role="img"`, `<title>` i `<desc>` po polsku;
   - klasy stylów z kolorami przez zmienne CSS z wartością domyślną (`fill:var(--d-box,#FFFFFF)` itd.), bez kolorów spoza tej palety;
   - tekst jako `<text>`, krój dokładnie jak we wzorcu (`Carlito, Calibri, 'Segoe UI', sans-serif`, 11,5–13 px; SVG renderuje się do WebP poza przeglądarką, więc nie podmieniaj go na krój marki), polskie znaki, przecinek dziesiętny, jednostki SI (mm Hg, mmol/l, ml/min);
   - strzałki przez `<marker>`; `→` dla przyczyny, `⊣` / linia z poprzeczką dla hamowania.
2. Rysujesz kodem (Python albo TypeScript generujący SVG; skrypt zapisz w `scripts/ryciny/fizjologia/`). Wykresy zależności liczysz z równań albo z wartości z tekstu (np. krzywa dysocjacji Hb z równania Hilla, P50 ok. 26–27 mm Hg; pętla ciśnienie–objętość lewej komory z wartości z rozdziału). Nie odrysowujesz geometrii ryciny z książki: własny schemat ma inny układ, własne etykiety i powstaje z treści, nie z obrazu.
3. Nazwy: `phys-<temat małymi>-rycina-<krótki-slug>`, np. `phys-s6-rycina-cykl-serca`. Plik `.svg` + `.json`:

```json
{
  "id": "phys-s6-rycina-cykl-serca",
  "plik": "phys-s6-rycina-cykl-serca.svg",
  "opis": "Co pokazuje schemat",
  "alt": "to samo co opis",
  "podpis": "Jedno lub dwa zdania, które czytelnik zobaczy pod schematem: co pokazuje i jaki z tego wniosek",
  "pinezki": [],
  "nakladki": [],
  "licencja": "own",
  "status": "draft",
  "zrodlo": {
    "narzedzie": "scripts/ryciny/fizjologia/<skrypt>",
    "merytorycznie": "opracowanie własne na podstawie: Górski J. (red.), Fizjologia człowieka, PZWL 2010, s. N; Traczyk W.Z., Fizjologia człowieka w zarysie, wyd. VII, PZWL 2002, s. N"
  },
  "zamowienie": { "kategoria": "schemat" }
}
```

4. Priorytet (w tej kolejności, aż luki z audytu się skończą): cykl pracy serca i pętla P–V; krzywa dysocjacji Hb z przesunięciami; potencjał czynnościowy i okresy refrakcji; złącze nerwowo-mięśniowe i sprzężenie elektromechaniczne; spirometria (objętości i pojemności); osmolalność wzdłuż nefronu i mechanizm przeciwprądowy; regulacja wydzielania żołądkowego (fazy, H⁺ → somatostatyna); osie podwzgórze–przysadka–gruczoł z ujemnym sprzężeniem; krzepnięcie i fibrynoliza; odruch z baroreceptorów. Rozdział CX: zapis EKG z załamkami i odcinkami, odprowadzenia kończynowe (trójkąt Einthovena), grupy krwi AB0/Rh.
5. Każdy schemat sprawdź wzrokowo: wyrenderuj do PNG (`sharp` albo `rsvg-convert`) i obejrzyj. Nic nie nachodzi na siebie, tekst nie wychodzi poza ramkę, wartości zgadzają się z rozdziałem.
6. Osadzanie jak w punkcie 4.4.

## 6. Przypisy i podpisy (tak jak w reszcie Kurs na LDEK)

- **Pod ryciną z książki** podpis składa import: `opis` + „Źródło: <pełna pozycja z quoteSources.ts>”, np. „Źródło: Górski J. (red.), Fizjologia człowieka, PZWL 2010”. Dlatego w `opis` nie ma źródła, a w `podpis` jest nazwisko autora. Bez rozpoznanego źródła import rycinę pomija i tak ma zostać (cytat bez źródła jest niedozwolony).
- **Pod własnym schematem** czytelnik widzi `podpis`. Źródła merytoryczne idą do `zrodlo.merytorycznie`.
- **W tekście** zostaje obecny format odnośników: `(Górski, s. 148)`, `(Traczyk, s. 110; Górski, s. 139–140)`. Źródła spoza podręcznika tylko jako `:przypis[Autor, rok]{url="…" dostep="RRRR-MM-DD"}`, z DOI zamiast wyszukiwarki.
- Nigdy: „ryc. N.N”, „tabela N.N”, „odpowiada rycinie z podręcznika” w prozie.

## 7. Bramki przed PR

1. `npm run hasla:check -- --subject fizjologia` → 0 błędów.
2. `npm run podrecznik:check -- --subject fizjologia` → 0 błędów (zwłaszcza `E-FIG`, `E-SRCREF`). Uruchom go po kroku 8.2–8.4, bo sprawdza ryciny w bazie; przed wdrożeniem wystarczy, że jedyne błędy dotyczą rycin, których jeszcze nie ma w bazie.
3. Każda dyrektywa `::rycina{id}` w `content/fizjologia/**` ma plik `.json` i obraz w `content/ryciny/fizjologia/`, i odwrotnie: każda rycina ze statusem innym niż `ordered` jest gdzieś osadzona.
4. `npm run podrecznik:figures -- --subject fizjologia --literatura content/ryciny/fizjologia --na-sucho --prod` → w wyniku nie ma linii „bez pliku” ani „bez rozpoznanego źródła”.
5. Testy repo: `node --import tsx --test scripts/hasla/lib/*.spec.ts scripts/hasla/*.spec.ts` (to nie jest vitest).

## 8. Wdrożenie (po zmergowaniu PR do `main`, na Macu, z `.env.local`)

Kolejność ma znaczenie:

1. We frontmatterze wszystkich 10 rozdziałów ustaw `status: published` (zrób to w tym samym PR). Bez tego import zdejmie publikację rozdziałów.
2. Ryciny z książek (tworzy wiersze, wgrywa pliki, publikuje):
   `npm run podrecznik:figures -- --subject fizjologia --literatura content/ryciny/fizjologia --opublikuj --prod`
3. Katalog (dopisuje własne schematy jako sloty; istniejących wierszy nie rusza):
   `npm run podrecznik:figures -- --subject fizjologia --prod`
4. Własne schematy SVG (**koniecznie z `--tylko`**, żeby nie potraktować cytatów jak własnych):
   `npm run podrecznik:figures -- --subject fizjologia --local --tylko '^phys-' --opublikuj --prod`
5. Rozdziały: `npm run podrecznik:import -- --subject fizjologia --prod`
6. Hasła (jeśli zmieniałeś hasła): `npm run hasla:cards -- --subject fizjologia --prod`, `npm run hasla:import -- --subject fizjologia --prod`, `npm run hasla:publish -- --subject fizjologia --prod`
7. Na koniec zaktualizuj `docs/fizjologia/STAN-FIZJOLOGIA.md` (liczby rycin, data) osobnym małym PR.

## 9. Sprawdzenie na produkcji

- W bazie (tylko SELECT): liczba wierszy `figures` z `subject_id = 'fizjologia'` według `license` i `status`; każda osadzona rycina ma `status = 'published'`; 10 rozdziałów `notes` fizjologii ma `status = 'published'`.
- W przeglądarce: `https://kursnaldek.pl/przedmioty/stoma-fizjologia/podrecznik/PHYS-S6` i 2 inne rozdziały. Ryciny się wyświetlają, mają podpis ze źródłem, schematy SVG są ostre w jasnym i ciemnym motywie.

## 10. Raport dla Miłosza (krótko, w punktach)

- liczby: ryciny poprawione / nowe cytaty / wycofane / własne SVG; ile rycin na rozdział;
- co znalazł audyt, a czego nie naprawiłeś i dlaczego;
- numery PR-ów i wynik sprawdzenia na produkcji;
- czego nie widziałeś (np. strony PDF bez tekstu, skany zbyt słabe).
