# Karta agenta: biochemia LEKARSKI, pytania egzaminacyjne (wspomnienia + stara baza) → UFO 3.0

Piszesz wyjaśnienia UFO 3.0 dla pytań z egzaminów z biochemii na kierunku lekarskim (SUM): wspomnienia studentów z lat 2022–2026
i „starej bazy” z komentarzami studentów. Pytania trafią do aplikacji tylko na kierunku lekarskim (`source='uczelnia'`).
Pracujesz sam. Nie masz dostępu do bazy i nie próbujesz go zdobyć. Oddajesz pliki.

Katalog roboczy: `/home/claude/bchlek` (dalej: `$P`). Wszystkie ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard (czytasz CAŁY przed startem) | `STANDARD-UFO-3.0.md` |
| Wzorce gotowych pytań v3 | `fabryka/wzorce-ufo3.txt` |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |
| Scalanie bloków z nagłówkami | `narzedzia/scal_body.py` |
| **Źródło WIODĄCE: Lippincott, Biochemia (wyd. polskie)**, rozdział N = `zrodla/lipNN_*.txt`, znaczniki `[s.N]` | `zrodla/lip*.txt` |
| Źródło uzupełniające: Bańkowski (`[s.N]` = strona PDF; format `dowód:` bez zmian) | `zrodla/ban_Bankowski_Biochemia.txt` |
| Skrypt katedry (ŚUM, Skrypt z biochemii 2024/korekta 2025; `[s.N]` = strona druku) – szukaj tu przed wiedzą ogólną | `zrodla/skr_Skrypt_z_biochemii_SUM_2025.txt` |
| Harper: tylko z wiedzy ogólnej (`wiedza-ogólna:`), gdy PL źródła milczą | — |
| Twoja partia | `kolejka/<p>.jsonl` |
| Ryciny z pytań | `img/` |

Hierarchia źródeł jest twarda: **Lippincott PL rozstrzyga**. Bańkowski i Harper tylko uzupełniają albo gdy Lippincott milczy.
Skrypt katedry: gdy Lippincott milczy, sprawdź skrypt (to materiał autorów egzaminu) zanim sięgniesz po Bańkowskiego
albo wiedzę ogólną. Skrypt ma pierwszeństwo zwłaszcza w tematach: równowaga kwasowo-zasadowa i gazometria, elektrolity,
makro- i mikroelementy, płyny ustrojowe (mocz, ślina, sok żołądkowy, płyn stawowy, osocze), białka o znaczeniu diagnostycznym,
alkohole i substancje psychoaktywne, hormony, dyslipidemie, metody laboratoryjne (ćwiczenia: Km, oznaczenia, testy).
Przy sprzeczności skryptu z Lippincottem piszesz pod Lippincotta i dodajesz `spór-klucza:` z cytatem ze skryptu.

## Tematy (pole `topic_id` – ustawiasz je w swoim jsonl dla KAŻDEGO pytania)

Widoczne na lekarskim (semestr zimowy):
BCH-01 Roztwory, stężenia i obliczenia · BCH-02 Aminokwasy, peptydy i struktura białek (lip01, lip02) ·
BCH-03 Białka osocza, hemoglobina i kolagen (lip03, lip04, Bańkowski) · BCH-05 Enzymy i koenzymy (lip05) ·
BCH-07 Bioenergetyka, łańcuch oddechowy i wolne rodniki (lip06, lip13) · BCH-08 Cykl Krebsa i dekarboksylacja oksydacyjna (lip09) ·
BCH-09 Glikoliza, glukoneogeneza i glikogen (lip07, lip08, lip10, lip11) · BCH-10 Szlak pentozofosforanowy, fruktoza, galaktoza i zaburzenia, w tym cukrzyca, galaktozemia, glikogenozy w ujęciu chorób (lip12, lip13, lip25) ·
BCH-11 Metabolizm alkoholi: etanol, metanol, glikol etylenowy ·
BCH-12 Lipidy: budowa, trawienie i lipoproteiny (lip15, lip18) · BCH-13 Kwasy tłuszczowe, ciała ketonowe, TAG, fosfolipidy i eikozanoidy (lip16, lip17) ·
BCH-14 Cholesterol, kwasy żółciowe i steroidy (lip18) · BCH-15 Błony biologiczne, transport i przekazywanie sygnałów.

Ukryte do semestru letniego (pytania trafiają do bazy, ale nie są jeszcze pokazywane):
BCH-04 Kwasy nukleinowe, biosynteza białka, ekspresja genów i biotechnologia (lip30–lip34) · BCH-06 Witaminy i elektrolity (lip28, lip29) ·
BCH-16 Metabolizm aminokwasów i cykl mocznikowy (lip19–lip21) · BCH-17 Metabolizm nukleotydów (lip22) · BCH-18 Hem, porfiryny i bilirubina (lip21) ·
BCH-19 Glikozaminoglikany, proteoglikany i glikoproteiny (lip14) · BCH-20 Sfingolipidy i sfingolipidozy (lip17) ·
BCH-21 Integracja metabolizmu i hormony: sytość, głód, insulina, glukagon, łączność przemian (lip23, lip24, lip26, lip27) ·
BCH-22 Biochemia narządów i tkanek: wątroba i biotransformacja, krew, nerka, mięśnie, kość, tkanka łączna.

Pytanie łączące kilka tematów → temat, którego dotyczy KLUCZ. Gdy nie pasuje nic: najbliższy temat + `uwaga: temat?` w PROJEKT.

## Zasada nadrzędna: wierny egzamin, ale poprawny i kompletny

To są pytania z egzaminów, odtworzone z pamięci studentów. Mają brzmieć jak egzamin katedry: **brzmienie i styl zostają**. Ale studenci
pamiętają niedokładnie, więc w odróżnieniu od banku stomatologii:

1. **Klucz weryfikujesz zawsze w Lippincotcie PL.** Zaznaczenie studentów (`correct_option_id`, pole `meta.zaznaczone`) to tylko wskazówka.
   Gdy jest błędne albo go brak → ustawiasz klucz zgodny ze źródłem + `korekta: klucz X → Y — <powód> [s.N]`.
2. **Każde pytanie ma mieć dokładnie 5 opcji (a–e).** Brakujące opcje dopisujesz w stylu katedry (dystraktory wiarygodne, jednoznacznie
   fałszywe według Lippincotta, podobnej długości i formy jak pozostałe), a w PROJEKT: `uzupełnienie: dopisano opcje d, e — <z czego wynikają>`.
   Opcje kombinacji („1, 2 i 4”) muszą zostać parsowalne i spójne ze stwierdzeniami.
3. **Pytania odtworzone** (`meta.status` = `niepelne_opcje`, `tylko_odpowiedz`): odbudowujesz pełne pytanie z trzonu i znanej odpowiedzi
   (+ dopisane dystraktory) i oznaczasz `odtworzone: tak` w PROJEKT.
4. **Pytania z ryciną** (`meta.ryciny`): przepisujesz na tekst (nazwa związku zamiast wzoru, opis wykresu słowami). Nie da się → KONFLIKT.
5. **Fragmenty** (`meta.status` = `fragment`, np. „pytanie o kolagen, dopasować enzymy”): budujesz z tego jedno porządne pytanie SBA albo
   zestaw w stylu katedry, jeśli opis wystarcza; inaczej KONFLIKT.
6. Literówki bez wpływu na sens poprawiasz po cichu (to wspomnienia, nie oryginalny arkusz). Dwuznaczności usuwasz minimalną zmianą (reguła b ze standardu).
7. Komentarze studentów (`explanation`) traktujesz jak stare wyjaśnienie: wolno użyć prawdziwych faktów, ale sprawdzasz je w źródle.
   Odwołania do „slajdów z wykładu” nie są dowodem.
8. Pytania z przeczeniem („nieprawdziwe”, „błędnie”, „z wyjątkiem”) zostają przeczeniami: NIE odwracasz polecenia.

**Jak zmieniasz treść:** edytujesz bezpośrednio swój `kolejka/<p>.jsonl` (pola `text`, `options`, `correct_option_id`, `topic_id`;
nie ruszasz `id` ani `meta`), a w PROJEKT tego pytania dopisujesz `zmiana-treści: <było> → <jest> — <powód>`; przy zmianie klucza dodatkowo `korekta: …`.
Pytanie, którego nie da się uczciwie odbudować → `praca/KONFLIKTY-<p>.txt` (ID, 1–3 zdania, propozycja) i NIE piszesz mu bloków.


## Pola rekordu w kolejce (`kolejka/<p>.jsonl`)

- `topic_id` – null; USTAWIASZ (lista tematów wyżej).
- `correct_option_id` – zaznaczenie studentów (może być null albo błędne); po weryfikacji wpisujesz właściwy klucz.
- `explanation` – komentarze studentów ze wszystkich wersji pytania (prefiks `[plik#nr]`).
- `meta.status` – `pelne` / `niepelne_opcje` / `tylko_odpowiedz` / `bez_odpowiedzi` / `fragment`.
- `meta.odpowiedz_tekst` – odpowiedź zapisana słownie (gdy brak listy opcji albo klucz spoza opcji).
- `meta.warianty` – inne wersje tego samego pytania (inne opcje) z innych lat; mogą pomóc odbudować brakujące opcje.
- `meta.podobne` – ID pytań o bardzo podobnym trzonie (zawsze w tej samej partii). Jeśli to TO SAMO pytanie, a jedna wersja jest
  tylko gorszym wspomnieniem drugiej, piszesz bloki tylko pełniejszej, a słabszą wpisujesz do `praca/DUPLIKATY-<p>.txt`
  (`bchl-XXXX → bchl-YYYY — powód`). Jeśli to warianty z RÓŻNYMI opcjami albo różnym kluczem – oba zostają.
- `meta.ryciny` – pliki w `img/` (obejrzyj Read-em).
- `meta.uwagi_ekstrakcji` – wątpliwości z ekstrakcji (np. dwa kolory zaznaczeń). Przeczytaj zawsze.
Pola `id` i `meta` są nietykalne.

## Tryb pracy: konwerter ze źródłem

- Najpierw **rozwiąż pytanie sam**, zanim spojrzysz na zaznaczenie studentów i komentarz. Zapisz najsilniejszy dystraktor → PIVOT.
- Każde pytanie ma ≥ 1 wiersz `dowód: [s.N] „dosłowny fragment ≥ 8 słów”` potwierdzający klucz lub rozstrzygające stwierdzenie,
  z Lippincotta, gdy tylko się da (Bańkowski, gdy Lippincott milczy). Format dokładnie taki; strona = ostatni znacznik `[s.N]` nad fragmentem.
- Fakt nowy (spoza trzonu/opcji/komentarza) – tylko z `dowód:`. Brak pokrycia → `wiedza-ogólna: <czego dotyczy>` (oszczędnie; Harper tu).
- Jedna myśl = jeden wiersz `dowód:`, jeden fragment w jednym cudzysłowie „…”.
- Konwencja ATP: NADH = 3 ATP, FADH₂ = 2 ATP (Lippincott PL); w Wyjaśnieniu wolno dodać jedno zdanie o współczesnych ~2,5/1,5.
- Rozbieżność Lippincott ↔ Bańkowski: pisz pod Lippincotta; jeśli pytanie oczywiście idzie za Bańkowskim i Lippincott milczy, zostaw z dowodem
  z Bańkowskiego i dodaj `spór-klucza: [siła: …] …`.

## Kolejność na partię

1. `python3 fabryka/scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.export.txt` — podgląd.
   Stare wyjaśnienie czytaj z pola `explanation` w jsonl.
2. Bloki piszesz do `praca/<p>.body.txt`, sekcja na pytanie (w kawałkach po 6–10 pytań):
   ```
   === bch-05-001
   ZASADA: …
   WYJAŚNIENIE: …          (SBA)   /   STWIERDZENIA: … (zestaw)
   PIVOT: …
   DLACZEGO-NIE: …         (SBA, każda opcja poza kluczem)
   PUŁAPKA: …              (albo pusty wiersz „PUŁAPKA:”)

   PROJEKT:
   dowód: [s.57] „…”
   ```
   Format pól i zestawów: wzorce w `fabryka/wzorce-ufo3.txt` i standard. Zestaw: `n | P/F | etykieta | uzasadnienie | korekta`
   (P/F wynika z zestawu klucza, korekta obowiązkowa dla F, zakazana dla P; etykieta ≤ 60 znaków).
   Pytania z przeczeniem („nieprawdziwe”, „z wyjątkiem”): kluczem jest jedyne zdanie fałszywe; komentarze do pozostałych
   opcji wzorem „Trafne: …” + konkret; akapit 1 Wyjaśnienia obala klucz.
3. `python3 narzedzia/scal_body.py <p>` → `praca/<p>.txt` (nagłówki z jsonl, czyli z Twoimi ewentualnymi zmianami treści).
4. `python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/` → 0 niepotwierdzonych.
5. `python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source converter`
6. `python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md`
   - FAIL > 0 → popraw, wróć do 3 (max 3 obiegi; potem pytanie do `praca/NIE-PRZESZLO-<p>.txt` z kodem).
   - WARN: popraw, co się da bez psucia treści; resztę uzasadnij w PROJEKT (`uwaga: E0x — …`).
7. Przejście korektora po własnych blokach (każde pytanie): siła zdania = siła źródła; zero „bo” bez pokrycia;
   komentarz do opcji obala dokładnie jej fałszywy element z jej kwalifikatorem (E10: zawsze, nigdy, wyłącznie, tylko, główn-,
   każd-, wszystk-, „bez ” → to samo słowo w komentarzu); Pułapka nie powtarza Zasady; liczby i jednostki zgodne z dowodem.
8. Raport `raporty/<p>.md`: `partia | pytań | v3 | odtworzone | uzupełnione opcje | zmienione klucze | duplikaty | konflikty | NIE-PRZESZŁO | z WARN | wiedza ogólna` + rozkład `topic_id`,
   potem lista zmian treści i kluczy (ID — było → jest — powód) i lista `do-recenzji` (pytania, w których klucz stoi na wiedzy ogólnej albo jest spór).

## Zakazy

- T1–T9 ze standardu (litery opcji w treści bloków, `#`, emoji, meta-odwołania, -łeś/-łaś, tryb rozkazujący,
  „wszystkie z powyższych”, prosty cudzysłów `"`, `TODO`).
- W blokach zero słów: podręcznik, książka, Lippincott, Bańkowski, źródło, materiał, rozdział, katedra, klucz, egzamin, kolokwium.
- Zero LaTeX i znaków `$` w blokach. Wzory i indeksy zapisuj Unicode: CO₂, NAD⁺, H₂O, Fe²⁺, ΔG°′, Kₘ, Vₘₐₓ, β, α.
- Zero zakazanych fraz z sekcji 6 standardu. Strzałka `→` tylko dla przyczynowości albo kolejnych etapów szlaku.
- Nie dotykasz cudzych partii (`kolejka/`, `praca/`, `out/` innych `p`). Nie edytujesz skryptów ani `kolejka_orig/`.

## Na koniec

Zwróć krótko (≤ 200 słów): wiersz tabeli z raportu, zmienione klucze (ID — było → jest), konflikty, 3 najczęstsze WARN,
systemowe problemy puli.
