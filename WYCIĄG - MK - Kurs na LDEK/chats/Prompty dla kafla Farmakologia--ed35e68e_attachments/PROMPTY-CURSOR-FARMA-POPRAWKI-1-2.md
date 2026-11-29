# Farmakologia — audyt po pierwszej rundzie Cursora + prompty poprawkowe (10.10.2026, 23:30)

Źródła audytu: 21 screenów (`Desktop/Screeny platforma`), feedback Miłosza, odczyt bazy (Supabase, tylko SELECT). Kodu nie czytałem — wszystko, co dotyczy implementacji, jest wnioskiem z zachowania UI albo z danych.

---

## Audyt — co jest, czego brakuje, co jest źle

### Zrobione i działa (zgodnie z promptami)
- Hub z 4 sekcjami, pasek zakładek, liczniki z bazy.
- Karty: filtry (blok, [B], typ, rozmiar), faza wpisywania, faza porównania (twoja odpowiedź / wzorzec / elementy kluczowe / chip stron), 4 oceny z interwałami FSRS, sugerowana ocena w złotej ramce.
- Atlas: wyszukiwarka, Cel → leki, Leki A–Z z paskiem liter, karta leku z sekcjami i blokiem „W gabinecie stomatologicznym”, „Ucz się” z kartami i pytaniami.
- Mapa ciała (spoza promptów CZATU 1 — przyszła z CZATU 2): poziomy człowiek → narząd → tkanka, tryby Nauka / Lek / Quiz / Studio.
- Testy: dwa bloki z inteligentną sesją każdy.
- Notatki: lista z postępem i „Kontynuuj od”. Import 18 notatek w bazie jest poprawny (slugi `w01a…l06`, `subject_id = 'farmakologia'`, toc 12–19 wpisów, wszystkie opublikowane).

### Błędy (P0 = bezpieczeństwo, P1 = nie działa, P2 = źle działa)

| # | Prio | Co | Dowód |
|---|---|---|---|
| A1 | **P0** | **KROK 1B nie został zrobiony.** `source_exam`, `source_code`, `batch_label` nadal mają grant SELECT dla `authenticated` i `anon`. Każdy zalogowany student wyciąga z konsoli przeglądarki listę egzaminów, lat i terminów. | `information_schema.column_privileges` — 6 wierszy (3 kolumny × 2 role). Brak migracji 1B na liście migracji. |
| A2 | P1 | Klik w notatkę = 404 (vercelowe). | Feedback. W bazie notatki są poprawne → błąd jest w routingu albo w loaderze (patrz POPRAWKA 2). |
| A3 | P2 | **Chip „✓ H1” przy błędnej odpowiedzi.** Student napisał „receptory **H2**”, dostał zielone „H1”. Grupa kluczowa karty `farm-w02-k054` to `["H1","H₁","przeciwhistamin"]` — trafiło „przeciwhistaminowe”, a chip pokazuje pierwszą frazę grupy. Wygląda, jakby aplikacja uznała H2 za H1. | Screen 23.05.07 + `flashcards.keywords`. |
| A4 | P2 | Cztery różne liczby pytań farmakologii: kafel przedmiotu **2407**, hub **2423**, Testy „77 / **2407**”, blok autorski „**688** pytań” (autorskich aktywnych jest **685**), bank „**1722**” (jest **1738**). | Baza: aktywne 2423 (685 own + 1738 uczelnia). `topics.question_count` sumuje się do 2426 — liczy 3 nieaktywne. 688 = `question_count − question_count_ref` na nieświeżych licznikach. |
| A5 | P2 | W bloku „Pytania autorskie ZENIT” kafel tematu pokazuje „93 pytania”, a pasek postępu „5 / 204 pytań” — postęp liczony ze wszystkich źródeł. | Screen 23.10.05. Znika po POPRAWCE 4 (scalenie z filtrem jak w LDEW). |
| A6 | P2 | Spis treści notatek będzie pokazywał surowe `[B] (s. 46–48)` — tytuły w `notes.toc` mają te znaczniki. | `notes.toc` dla W02: „Histamina [B] (s. 46–48)”. |
| A7 | P2 | Wybór leku w trybie „Lek” mapy nie rusza mapy: przy mizoprostolu panel pokazuje 7 miejsc działania, a mapa dalej stoi na zębie. | Screen 23.08.38. |
| A8 | P2 | Leki A–Z: wyszarzone litery bez leków (Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ź) i dziwne „B” na końcu paska. | Screen 23.05.37. |
| A9 | dane | Duplikaty w danych atlasu: „tetracyklina” i „tetracykliny” jako dwa leki; donepezyl ma dwa prawie identyczne wskazania. | Screeny 23.06.36, 23.09.26. Do CZATU 4 (synchronizacja), nie do Cursora. |
| A10 | kosmetyka | Nagłówek grupy celów małą literą („enzym”); w quizie mapy „Nie tutaj. naczynia (…)”. | Screeny 23.05.28, 23.06.47. |

### Feedback Miłosza → poprawki

| Feedback | Poprawka |
|---|---|
| Testy jak w Kursie na LDEW, jeden zestaw tematów, filtr źródła | POPRAWKA 4 |
| Kafle sekcji jak kafle przedmiotów, alfabetycznie | POPRAWKA 3 |
| Notatki 404 + własna strona 404 | POPRAWKA 2 |
| Notatki w kolorystyce platformy, jasny/ciemny | POPRAWKA 5 |
| Bez podtytułów i kodów W02, zamiast tego słowa kluczowe | POPRAWKA 5 |
| Scalić wykłady z ćwiczeniami na liście notatek | POPRAWKA 5 |
| Klik w lek → skok do narządu na mapie | POPRAWKA 6 |
| Licencja na dole do usunięcia | POPRAWKA 6 — **z zastrzeżeniem, patrz niżej** |
| „Pytania z tym lekiem” bez nowej sesji do statystyk | POPRAWKA 7 |
| UX jak reszta platformy | POPRAWKI 3–5 + POPRAWKA 9 |

**Licencja — nie da się jej po prostu usunąć.** Ilustracje mapy są z Servier Medical Art na licencji **CC BY 4.0**. Ta licencja pozwala używać ich komercyjnie i przerabiać, ale **warunkiem jest podanie autora i licencji**. Usunięcie atrybucji = korzystanie z ilustracji bez licencji. CC BY pozwala natomiast podać ją „w rozsądny sposób, stosowny do medium” — nie musi wisieć pod każdą mapą. POPRAWKA 6 przenosi ją do ikony „i” w pasku narzędzi mapy i do jednej strony „Źródła ilustracji”. Z ekranu znika, wymóg jest spełniony. (Nie jestem prawnikiem — to standardowa praktyka przy CC BY, ale przy wątpliwościach warto zapytać prawnika od regulaminu.)

**Nazwa banku:** w feedbacku napisałeś „Baza powtórkowa”, w UI i w promptach jest „Bank powtórkowy”. Prompty niżej zostawiają „Bank powtórkowy” — jeśli wolisz „Baza powtórkowa”, to jedna stała (`REFERENCE_LABEL`).

---

## Kolejność

| # | Co | Model | Uwagi |
|---|---|---|---|
| 1 | KROK 1B — zamknięcie kolumn źródła | Sonnet | **najpierw, dziś**. Prompt bez zmian z `PROMPTY-CURSOR-FARMA-KAFEL.md` |
| 2 | Notatki 404 + własna strona 404 | Sonnet | |
| 3 | Hub: kafle sekcji jak kafle przedmiotów | Opus | |
| 4 | Testy: układ z LDEW, jeden zestaw tematów, filtr | Opus | |
| 5 | Notatki: kolory platformy, słowa kluczowe, jedna lista | Opus | |
| 6 | Mapa: lek → narząd, atrybucja | Opus | |
| 7 | „Pytania z tym lekiem” bez sesji | Sonnet | |
| 8 | Karty: chip pokazuje trafioną frazę + liczniki | Sonnet | |
| 9 | Szlif UX | Opus | po 3–8 |
| 10 | Kontrola | Sonnet | |

---

## POPRAWKA 1 — KROK 1B (bez zmian)

Wklej Cursorowi KROK 1B z `PROMPTY-CURSOR-FARMA-KAFEL.md` (v1.1) w całości. Przed wklejeniem potwierdź, że KROK 1 (wycięcie `sourceCode` z selectów i payloadu) jest na produkcji — inaczej migracja wywali sesje.

---

## POPRAWKA 2 — notatki 404 + własna strona 404

```
Zadanie: (A) naprawić 404 po kliknięciu notatki, (B) własna strona 404
zamiast domyślnej Vercela/Next.

=== A. DIAGNOZA NAJPIERW, FIX POTEM ===
W bazie notatki są poprawne (sprawdzone): 18 wierszy, subject_id =
'farmakologia', slugi małymi literami: w01a, w01b, w02 … w12, l02 … l06,
is_published = true. Błąd jest w aplikacji.

Sprawdź po kolei i przy każdym punkcie napisz TAK/NIE + plik:linia:
1. Czy istnieje plik strony czytnika pod ścieżką, na którą prowadzi link
   z listy? Pokaż href linku z listy i ścieżkę pliku page.tsx czytnika.
2. Czy loader czytnika szuka notatki po contentSubjectId ('farmakologia'),
   czy po routeSubjectId ('stoma-farmakologia')? Po routeSubjectId
   znajdzie 0 wierszy → notFound().
3. Czy slug z URL jest porównywany case-insensitive? Link z „W02” na
   slug „w02” = brak trafienia.
4. Czy loader czyta klientem service role? Klientem użytkownika RLS
   zwróci 0 wierszy (tabela notes nie ma polityki SELECT dla studentów —
   tak zaprojektowane) → notFound().
5. Czy assertSubjectAccess dla tej ścieżki nie rzuca notFound() zamiast
   redirectu?
6. Czy pobranie ryciny (SVG z notes-assets) przy błędzie nie wywala całej
   strony do 404?
Dopiero gdy wiesz który — napraw TEN JEDEN. Wklej mi diagnozę przed fixem.

=== B. WŁASNA STRONA 404 ===
- app/not-found.tsx (globalna) + not-found.tsx w segmencie dashboardu,
  żeby 404 wewnątrz aplikacji renderowało się Z sidebarem i topbarem
- styl platformy: tło #002A27, nagłówek DM Serif Display, złoty akcent
  #C9A84C, ikona lucide (Compass albo MapPinOff, strokeWidth 1.5),
  bez emoji
- copy:
    nagłówek: „Tej strony tu nie ma”
    tekst:    „Link mógł się zmienić albo strona została przeniesiona.”
    przyciski: „Wróć do pulpitu” (główny, złoty) · „Moje przedmioty” (obrys)
- 404 dla zalogowanego i niezalogowanego (niezalogowany: przycisk
  „Strona główna” zamiast pulpitu)
- metadata: title „Nie znaleziono · Kurs na LDEK”, robots noindex

TEST: klik w każdą z 18 notatek z listy → czytnik (screen W02, L02).
/przedmioty/stoma-farmakologia/notatki/nie-ma-takiej → własna 404
z sidebarem. /cokolwiek bez logowania → własna 404 bez sidebara.
```

---

## POPRAWKA 3 — hub: kafle sekcji jak kafle przedmiotów

```
Zadanie: kafle sekcji w hubie przedmiotu (Karty, Mapa, Notatki, Testy)
wyglądają DOKŁADNIE jak kafle przedmiotów na /przedmioty (komponent
SubjectCard). Kolejność alfabetyczna.

1. Użyj SubjectCard (albo wyciągnij z niego wspólny komponent kafla do
   features/shared/components, jeśli SubjectCard jest związany z danymi
   przedmiotu). NIE kopiuj stylów ręcznie — jeden komponent, dwa użycia.
   Wzór z /przedmioty:
   - ikona w lewym górnym rogu
   - po prawej: duża liczba + podpis + złota linia (np. „74 powtórki”)
   - tytuł (DM Serif Display), pod nim linia metadanych
   - pasek postępu
   - „Ostatnio: …” + przycisk obrysowy „Otwórz”
   - grafika liniowa w tle (line-art, niskie krycie) — jak anatomia
     na kaflach przedmiotów

2. Kolejność ALFABETYCZNA (tak też pasek zakładek):
   Karty do nauki · Mapa i atlas · Notatki · Testy

3. Treść kafli:
   Karty do nauki — ikona Layers
     prawa strona: „{N}” + „do powtórki dziś” (złoto, gdy N > 0)
     metadane: „1388 kart · 17 bloków”
     pasek: karty widziane / wszystkie
     Ostatnio: ostatnia ocena karty
   Mapa i atlas — ikona Network
     prawa strona: „{liczba leków}” + „leków”
     metadane: „491 celów · 18 narządów”
     pasek: brak (nie ma sensownego postępu — nie wymyślaj)
     Ostatnio: — (albo ostatnio otwarty lek, jeśli łatwo)
   Notatki — ikona BookOpen
     prawa strona: „{X}%” + „przeczytane”
     metadane: „18 notatek”; jeśli jest postęp: „Kontynuuj: {tytuł}”
     pasek: przeczytane sekcje / wszystkie sekcje wszystkich notatek
     Ostatnio: z note_progress.updated_at
   Testy — ikona ListChecks
     prawa strona: „{X}%” + „Mistrzostwo” + złote „{N} powtórki”
       (te same liczby co dziś na kaflu przedmiotu)
     metadane: „{liczba pytań} pytań · 19 działów”
     pasek, Ostatnio — jak na kaflu przedmiotu
   Wszystkie liczby z serwera i z JEDNEGO źródła (POPRAWKA 8 pkt 2).

4. Grafiki tła kafli: jeśli w projekcie są line-arty kafli przedmiotów
   jako pliki — zapytaj mnie, które użyć; NIE generuj nowych SVG
   samodzielnie. Do czasu decyzji kafel bez grafiki tła, reszta 1:1.

5. Nagłówek hubu: jak nagłówek strony przedmiotu w LDEW (nazwa
   przedmiotu DM Serif, bez linii „18 notatek · 1388 kart…” — liczby
   są teraz na kaflach).

TEST: screen /przedmioty i hubu farmakologii obok siebie — kafle mają
być nieodróżnialne stylem. Mobile 375 px: jedna kolumna.
```

---

## POPRAWKA 4 — Testy: układ z Kursu na LDEW

```
Zadanie: sekcja Testy farmakologii = DOKŁADNIE układ strony przedmiotu
z Kursu na LDEW (np. /przedmioty/<ldew-protetyka>), z jednym zestawem
tematów i filtrem źródła. Rezygnujemy z dwóch osobnych bloków.

Wzór (z LDEW, kolejność od góry):
  1. „ŹRÓDŁO PYTAŃ” — pasek trzech segmentów z licznikami
  2. cztery karty statystyk: Opanowanie przedmiotu · Pytania rozwiązane ·
     Trafność odpowiedzi · Następna powtórka
  3. Gotowość egzaminacyjna
  4. Trafność według źródła
  5. Rozpocznij naukę: Inteligentna sesja (+ Zaplanowane powtórki),
     Nauka klasyczna, Katalog pytań
  6. Tematy — JEDNA siatka, kafle z postępem, „Sortuj według postępu”
Wszystkie liczby na stronie przeliczają się po zmianie segmentu —
tak jak w LDEW (stan w URL ?src=…, persist jak w LDEW).

1. Filtr źródła dla farmakologii.
   To jest istniejący mechanizm z LDEW. Rekonesans: dla knnp serwer już
   respektuje src w trybie inteligentnym i przeglądzie, UI jest wygaszone
   przez isSourceFilterLive('knnp') = false.
   - NIE dopisuj 'knnp' do SOURCE_FILTER_LIVE (to włączy filtr w całym KNNP)
   - dodaj włączenie PER PRZEDMIOT (po contentSubjectId):
       const SOURCE_FILTER_LIVE_SUBJECTS = ['farmakologia'];
     warunek renderu: isSourceFilterLive(product) || jest na tej liście
   - etykiety segmentów dla farmakologii:
       „Wszystkie {N}” · „Bank powtórkowy {N}” · „Autorskie {N}”
     („Bank powtórkowy” z REFERENCE_LABEL; NIE „CEM”, NIE „Z egzaminów”)
   - katalog pytań MUSI respektować filtr (rekonesans: dziś nie respektuje)

2. Trafność według źródła — dla farmakologii:
   „Bank powtórkowy  X%  a z b pytań” / „Autorskie  X%  a z b pytań”.
   BEZ linii „Pula CEM … chronionych” (rezerwa CEM nie dotyczy knnp).
   Podpis pod kartą dla farmakologii:
   „Trafność na Banku powtórkowym pokazuje, jak radzisz sobie z typem
   pytań, który pojawia się na zaliczeniach. Trafność na autorskich
   mierzy, ile już umiesz. Dlatego nie sumujemy ich w jedną liczbę.”
   Ten podpis NIE może zawierać słów „egzamin z lat”, „katedra”, roku.

3. Tematy przy filtrze, jak w LDEW: temat bez pytań w wybranym źródle =
   wyszarzony kafel „Brak pytań autorskich” / „Wkrótce” (FARM-18
   Toksykologia i FARM-19 Przeciwnowotworowe przy „Autorskie”).
   Postęp na kaflu („x / y pytań”) liczony W OBRĘBIE wybranego źródła.

4. Usuń komponenty dwóch bloków („Pytania autorskie ZENIT” / „Bank
   powtórkowy” jako osobne sekcje) i ich loadery, jeśli nic innego ich
   nie używa. Pigułka źródła przy pytaniu w sesji zostaje (KROK 1).

5. NIE wolno: segment „CEM”, licznik „chronionych”, sekcja Egzaminy CEM,
   jakakolwiek etykieta z source_exam.

TEST:
- screen Testów farmakologii obok screena LDEW-protetyka — ten sam układ
- przełącz segmenty: zmieniają się WSZYSTKIE liczby (karty statystyk,
  liczniki tematów, „Dostępnych pytań”, trafność)
- sesja z „Autorskie”: SELECT po session_answers — wszystkie source='own'
- katalog z „Bank powtórkowy” FARM-05: wszystkie source='uczelnia'
- anatomia (inny przedmiot KNNP) — bez segmentów, bez zmian. Screen.
```

---

## POPRAWKA 5 — notatki: kolory platformy, słowa kluczowe, jedna lista

```
Zadanie: lista i czytnik notatek w stylu platformy. Wymaga POPRAWKI 2.

=== 1. MOTYW: kolory platformy, jasny / ciemny ===
Rezygnujemy z motywów „jasny/ziemny” z paczki W02. Czytnik używa
kolorów aplikacji:
- CIEMNY (domyślny): tło #002A27, karty/callouty #0a2322, tekst jak
  w aplikacji, złoto #C9A84C, szałwia #367368
- JASNY: jeśli aplikacja ma już motyw jasny (profiles.theme / data-theme)
  — użyj jego tokenów. Jeśli nie ma — zdefiniuj jasny wariant marki
  (ciepła biel tła, tekst #002A27, złoto i szałwia jako akcenty)
  i pokaż mi go screenem PRZED wdrożeniem.
- przełącznik Słońce/Księżyc w nagłówku czytnika; zapamiętany
  (profiles.theme jeśli istnieje, inaczej localStorage w try/catch)
- callouty w obu motywach — kolory z tokenów marki:
    Łańcuch: szałwia · Zapamiętaj: złoto · Pułapka: stonowana czerwień ·
    Analogia: neutralny jasny · Poza podręcznikiem: przerywana ramka ·
    Sprawdź się: neutralny · Odpowiedź: zwinięta
- RYCINY: zmienne --d-* (fill/stroke w SVG) MUSZĄ być zdefiniowane
  w obu motywach marki — inaczej ryciny W02 dostaną kolory fallback.
  Screen W02 w obu motywach, ryciny mają zmieniać kolory.
- fonty jak w aplikacji: DM Serif Display / DM Sans

=== 2. BEZ PODTYTUŁÓW I KODÓW, ZAMIAST TEGO SŁOWA KLUCZOWE ===
Podtytuły z frontmattera („Wejściówka W10, semestr zimowy 2026/2027”)
i kody bloków (W02, L03) to nasze oznaczenia wewnętrzne. Student ich
nie widzi — ani na liście, ani w czytniku.
- migracja: ALTER TABLE public.notes ADD COLUMN tags text[] NOT NULL DEFAULT '{}';
- importer liczy tags z notes.toc:
    a) weź tytuły z toc w kolejności
    b) pomiń ogólne: zaczynające się od „Jak się uczyć”, „Wielki obraz”,
       „Powtórka”, „Podsumowanie”, „Sprawdź się”
    c) z każdego usuń „[B]”, „(s. …)”, „*”, a jeśli jest dwukropek —
       weź część przed nim („Autakoidy gazowe: NO, CO, H₂S” → „Autakoidy gazowe”)
    d) pierwsze 5 → tags
  Oczekiwany wynik dla W02: Histamina · Serotonina · Leki w migrenie ·
  Bradykinina · Angiotensyna i układ RAA
  Dla L02: Podstawy · Środki odkażające · Pochodne chinoliny i nitrofuranu ·
  Pochodne nitroimidazolu · Sulfonamidy, trimetoprym, kotrymoksazol
  Tags zapisane w bazie, żebym mógł je potem ręcznie poprawić — importer
  NIE nadpisuje tags, które ktoś zmienił ręcznie (porównaj z ostatnim
  wyliczonym; prościej: kolumna tags_manual boolean DEFAULT false).
- na liście i w nagłówku czytnika: tytuł + tags jako chipy (szałwia,
  małe). subtitle i block_code NIE renderowane nigdzie u studenta.

=== 3. SPIS TREŚCI BEZ ZNACZNIKÓW ===
Tytuły w toc mają „[B] (s. 46–48)”. W spisie treści: usuń „(s. …)”,
„[B]” zamień na znaczek B (ten sam komponent Badge co w treści).
Nie zmieniaj slugów (kotwice muszą dalej pasować do rehype-slug).

=== 4. JEDNA LISTA ===
Bez podziału na „Wykłady i wejściówki (W)” i „Ćwiczenia (L)”. Jedna
lista w kolejności kursu (display_order). Wiersz w stylu kafla
platformy (jak kafle przedmiotów, wersja pozioma): tytuł (DM Serif),
chipy tags, pasek postępu, „Kontynuuj od: …” jeśli jest postęp,
po prawej „x / y sekcji”.

TEST: screen listy, screen czytnika W02 w obu motywach (ryciny!),
screen spisu treści. Na żadnym screenie nie ma „W02”, „L03”,
„Wejściówka”, „semestr”, „2026/2027”.
```

---

## POPRAWKA 6 — mapa: lek → narząd, atrybucja ilustracji

```
Zadanie: (A) wybór leku prowadzi mapę do miejsc jego działania,
(B) atrybucja ilustracji przeniesiona z ekranu do ikony i strony źródeł.

=== A. LEK → NARZĄD ===
Dziś: w trybie „Lek” wybór mizoprostolu wypełnia panel „Gdzie działa · 7”,
ale mapa dalej stoi tam, gdzie była (np. na zębie).

Ma być:
1. Wybór leku (tryb Lek, wyszukiwarka nad mapą, przycisk „Pokaż na mapie”
   z karty leku, klik w lek na liście leków narządu):
   - mapa wraca na poziom 1 (Człowiek)
   - narządy, w których lek działa, są podświetlone (złoty pierścień,
     etykieta w złocie); pozostałe przygaszone (opacity ~0.35)
   - jeśli lek działa w DOKŁADNIE jednym narządzie poziomu 1 — mapa od
     razu wchodzi do tego narządu (poziom 2) z podświetlonym celem
2. Klik w pozycję w panelu „Gdzie działa” → mapa przechodzi do tego
   miejsca (poziom 1 albo 2, zgodnie z pozycją) i podświetla je;
   breadcrumb aktualizuje się. Dziś te pozycje wyglądają na klikalne,
   a nic nie robią.
3. Na poziomie 2/3 przy wybranym leku: podświetlone tylko struktury,
   w których działa wybrany lek.
4. „Wyczyść lek” zdejmuje podświetlenie, mapa zostaje tam, gdzie jest.
5. URL: ?lek={drugId} (i poziom), żeby „Pokaż na mapie” z karty leku
   i linki z notatek otwierały mapę od razu na leku.
6. Animacja przejścia między poziomami: krótka (200–300 ms), za
   prefers-reduced-motion — bez animacji.

=== B. ATRYBUCJA ===
Ilustracje bazowe są z Servier Medical Art, licencja CC BY 4.0.
Licencja WYMAGA podania autora i licencji — nie usuwamy jej całkowicie,
przenosimy z ekranu.
- usuń stopkę „Ilustracja bazowa: Servier Medical Art…” spod każdej mapy
- w pasku narzędzi mapy (obok „Cały widok”) ikona Info (lucide,
  strokeWidth 1.5) → popover: „Ilustracje: Servier Medical Art (Servier),
  licencja CC BY 4.0. Zmodyfikowane: kadrowanie, kompozycja, warstwy
  interaktywne i podpisy.” z linkami do smart.servier.com i do treści
  licencji
- strona /zrodla-ilustracji (link w stopce aplikacji albo w Ustawieniach
  → „Informacje”) z tym samym tekstem
- nic więcej z licencją nie rób; jeśli gdzieś jeszcze jest stopka
  licencyjna — wypisz mi gdzie, nie usuwaj na własną rękę

=== C. DROBNE ===
- quiz: „Nie tutaj. naczynia (…)” → „Nie tutaj — to są naczynia (…)”
  albo lepiej: „Nie tutaj. Szukaj: naczynia (krwawienie po zabiegu)”
- Cel → leki: nagłówki grup z wielkiej litery („Enzym”, „Receptor GPCR”)
- Leki A–Z: w pasku liter tylko litery, które mają leki; leki zaczynające
  się od greckiej litery lub cyfry — jedna grupa „α–ω, 0–9” na końcu

TEST: mizoprostol → mapa na Człowieku, podświetlone: macica i jajniki,
naczynia, nerki, żołądek; klik „żołądek” w panelu → poziom 2 żołądka
z podświetloną komórką okładzinową i śluzową. Screeny. Popover
atrybucji — screen.
```

---

## POPRAWKA 6B — atlas według artefaktu (zastępuje obecny atlas Cursora)

> Wzorzec: artefakt „Atlas celów i leków” (wersja live po CZACIE 4). Przed tym krokiem podmień w repo `content/farmakologia/atlas.json` na plik z `Claude outputs/_repo_content/content/farmakologia/atlas.json` (wyeksportowany z artefaktu 10.10, 23:20: 17 bloków, 491 celów, 1488 leków, 1388 kart; leki mają `karty` i `wzmianki`, karty mają `leki` i `wzm`). Wrzuć też do repo `docs/atlas-wzorzec.html` — HTML artefaktu (pobierz z artefaktu albo poproś mnie o plik), żeby Cursor mógł podejrzeć zachowanie.

```
Zadanie: przebudować sekcję Atlas farmakologii według wzorca z artefaktu
(docs/atlas-wzorzec.html). Obecny atlas (zakładki Szukaj / Cel → leki /
Leki A–Z, osobna strona leku) jest za ubogi. Logikę dostępu, loadery
service role i assertSubjectAccess zostawiasz — zmienia się prezentacja
i dochodzą wzmianki.

=== 0. DANE: WZMIANKI ===
Artefakt rozróżnia dwa powiązania lek–karta:
  karta „o leku” (lek jest tematem karty)       — leki[].karty, karty[].leki
  wzmianka (lek wymieniony tylko w odpowiedzi)  — leki[].wzmianki, karty[].wzm
W bazie jest dziś tylko pierwsze (drug_cards: 1145 wierszy). Wzmianek
jest 7817.
- migracja: ALTER TABLE public.drug_cards ADD COLUMN kind text NOT NULL
  DEFAULT 'karta' CHECK (kind IN ('karta','wzmianka'));
  PK zmień na (drug_id, card_id) bez kind — jeśli para jest i jako karta,
  i jako wzmianka, zostaje 'karta'
- importer atlasu: karty → kind 'karta', wzmianki → kind 'wzmianka'
  (pomiń wzmiankę, gdy ta sama para już jest jako 'karta')
- importer atlasu z nowego atlas.json: leki i cele, których nie ma w pliku,
  dostają is_active = false (w bazie jest dziś 1502 leków i 492 cele przy
  1488 / 491 w pliku — nadmiar to pozostałości po starym imporcie)
- raport: drug_cards karta = 1145, wzmianka = 7817 minus duplikaty par

=== 1. UKŁAD ===
Dwie kolumny (desktop ≥ 900 px):
  lewa  — treść widoku (min 0, 1fr)
  prawa — panel szczegółów, szerokość do 440 px, sticky pod paskiem narzędzi,
          własny scroll
Na telefonie (< 900 px) panel szczegółów otwiera się jako arkusz na cały
ekran z przyciskiem „Zamknij”; gdy nic nie jest wybrane — panel ukryty.
Strona leku jako osobny route ZNIKA z nawigacji: /atlas?lek={id},
/atlas?cel={id}, /atlas?karta={id} otwierają atlas z panelem na tym
obiekcie. Stary route /atlas/lek/[id] robi redirect na ?lek= (linki
z notatek i z mapy ciała dalej działają).

=== 2. PASEK NARZĘDZI (sticky) ===
- Wyszukiwarka z rozwijaną listą wyników (nie osobny widok):
  indeks: leki (nazwa + grupa), cele (nazwa), karty (przód)
  dopasowanie przez normalizePl, od 2 znaków, max 40 wyników
  sortowanie: karty na końcu → trafienie od początku nazwy → cele przed
  lekami → alfabetycznie (localeCompare 'pl')
  wiersz wyniku: etykieta typu (LEK / CEL / KARTA, małe kapitaliki,
  szara, stała szerokość), nazwa (przód karty ucięty do ~110 znaków),
  znaczek B
  klawiatura: strzałki, Enter, Escape; klik poza zamyka
- Przełącznik widoków (segmented control): Mapa celów · Leki A–Z · Karty ·
  Mapa ciała (ta ostatnia = istniejąca mapa z CZATU 2, bez zmian w środku)
- Select bloku: „Wszystkie bloki” + TYTUŁY bloków (bez kodów W/L —
  decyzja: kody są wewnętrzne)
- Przełącznik „B · bardzo często pytane”
- Legenda rodzajów celów z kolorowymi kwadracikami (pod paskiem)
Stan (widok, blok, B, typ karty) zapamiętany w localStorage (try/catch)
i w URL.

=== 3. WIDOK „MAPA CELÓW” (domyślny) ===
Ściana kafli celów pogrupowana po rodzaju, w tej kolejności:
  Receptory GPCR · Receptory jonotropowe · Receptory jądrowe ·
  Receptory kinazowe · Kanały jonowe · Transportery i pompy · Enzymy ·
  Struktury drobnoustrojów · Inne cele · Procesy (bez jednego celu)
Nagłówek grupy: kwadracik koloru + nazwa (kapitaliki) + liczba celów.
Kafel: lewa krawędź 4 px w kolorze rodzaju, nazwa celu, pod nią
„N leków” (polska odmiana: 1 lek / 2–4 leki / 5+ leków, z wyjątkiem
12–14 → leków). Liczba leków UWZGLĘDNIA filtry (blok, B); cel z 0 leków
po filtrach znika.
ROZMIAR KAFLA = obłożenie celu: ≥ 15 leków → kafel 2 kolumny, nazwa
DM Serif ~1.3rem; 6–14 → 2 kolumny, DM Serif ~1.05rem; < 6 → 1 kolumna.
Siatka: repeat(auto-fill, minmax(150px, 1fr)), gap 6px,
grid-auto-flow: dense. W grupie sortowanie: liczba leków malejąco,
potem nazwa. Kafel wybrany: obrys w kolorze rodzaju.

=== 4. WIDOK „LEKI A–Z” ===
Lista wierszy: nazwa (pogrubiona) + znaczek B + w drugiej linii grupa
(szara). Nagłówki liter złote, DM Serif (litera z normalizePl(nazwa)[0]).
Bez paska liter po prawej (dotychczasowy pasek z wyszarzonymi Ą, Ć…
usuń). Filtry blok i B działają.

=== 5. WIDOK „KARTY” ===
Chipy typu: wszystkie · lek · formatka · łańcuch · wymień · porównanie,
licznik „N kart”, karty pogrupowane po bloku (nagłówek: tytuł bloku,
złoty DM Serif). Karta:
  meta: znaczek B, typ, strony („s. 149”)
  przód (pogrubiony)
  „Pokaż odpowiedź” → rozwija listę punktów tyłu na miejscu
  pod spodem chipy leków: lek karty — pełna ramka; wzmianka — przerywana
  ramka, szary tekst, tooltip „lek wymieniony w odpowiedzi”; max 14 chipów,
  reszta jako „+N”
  klik w chip leku → panel szczegółów leku
Ten widok to przeglądanie, nie nauka: bez FSRS, bez zapisu. Obok licznika
link „Ucz się tych kart” → sekcja Karty z tym samym filtrem.

=== 6. PANEL — NIC NIE WYBRANO ===
„Jak czytać” + tytuł „Cel → leki → efekt” + 4 krótkie akapity (wzór
w artefakcie; usuń zdanie o kodach bloków) + sekcja „Najbardziej
obłożone cele” (6 celów z największą liczbą leków, jako przyciski
z kolorową krawędzią i liczbą).

=== 7. PANEL — CEL ===
- etykieta rodzaju w kolorze rodzaju (kapitaliki)
- nazwa celu (DM Serif ~1.5rem)
- chipy bloków (tytuły)
- fakty (lista dt/dd): Gdzie · Sygnał · Efekt pobudzenia · Ligand
  (pomiń puste)
- „Leki działające na ten cel”, pogrupowane po działaniu w kolejności:
  Agoniści · Częściowi agoniści · Aktywatory i induktory · Otwieracze ·
  Modulatory allosteryczne (+) · Modulatory allosteryczne (−) ·
  Antagoniści · Odwrotni agoniści · Blokery · Inhibitory ·
  Substraty i prekursory · Inne działanie
  nagłówek grupy: kropka w kolorze działania + nazwa + liczba
  w grupie: B najpierw, potem alfabetycznie; wiersz leku: nazwa + B +
  pod spodem efekt (albo grupa, gdy brak efektu)

=== 8. PANEL — LEK ===
- etykieta: grupa leku; nazwa (DM Serif) + B; chipy bloków + strony
- „Cele”: przyciski z kolorową krawędzią rodzaju celu, w środku pigułka
  działania w kolorze działania + nazwa celu; klik → panel celu
- „Mechanizm → efekt”: mechanizm (większy tekst) + efekt (szary)
- Wskazania · Działania niepożądane · Przeciwwskazania · Interakcje
- „W gabinecie” — blok w szałwii (tło stoma, ramka #367368)
- „Ten sam cel, to samo działanie”: do 14 leków z pierwszego celu
  z identycznym działaniem, jako małe przyciski
- „Sprawdź się · N kart”: karty o leku inline, z „Pokaż odpowiedź”
- „Lek pojawia się też w N kartach” (zwijane; rozwinięte, gdy nie ma
  kart o leku): wzmianki inline
- na dole dwa przyciski (z POPRAWEK 6 i 7):
  „Pokaż na mapie ciała” → widok Mapa ciała z ?lek=
  „Pytania z tym lekiem (N)” → katalog bez sesji
- przy przejściach w panelu: historia i przycisk „← Wstecz”
  (cel → lek → cel …), „Zamknij” na telefonie

=== 9. KOLORY (oba motywy) ===
Przenieś z wzorca tokeny rodzajów celów (--t-gpcr, --t-jono, --t-jadr,
--t-kin, --t-enz, --t-kanal, --t-trans, --t-mikro, --t-proc, --t-inny)
i działań (--a-ago, --a-anta, --a-inh, --a-mod, --a-sub) — wartości dla
motywu ciemnego i jasnego są w docs/atlas-wzorzec.html w :root i
:root[data-theme="dark"]. Ciemny = kolory aplikacji (#002A27, #0A2322,
złoto #C9A84C), jasny = paleta jasna z wzorca (#F4F0E8 tło, #002A27
tekst). Ten sam jasny wariant stosujesz w czytniku notatek (POPRAWKA 5),
żeby jasny motyw był jeden w całej farmakologii.
Atlas NIE ma własnego przycisku motywu — używa motywu aplikacji.

=== 10. CZEGO NIE ROBISZ ===
- nie kopiujesz HTML/JS artefaktu 1:1 — przepisujesz na komponenty React
  w features/atlas (max 150 linii na plik), dane z loaderów
- nie pokazujesz kodów bloków W/L
- nie ładujesz pełnych opisów 1488 leków do klienta: indeks lekki
  (id, nazwa, grupa, B, bloki, cele z działaniem), szczegóły leku/celu
  dociągane przy otwarciu panelu (server action albo route handler,
  z cache)

TEST:
- screen „Mapa celów” obok screena artefaktu — ten sam charakter
  (ściana kafli różnej wielkości, kolory rodzajów, legenda)
- receptor dopaminowy D₂: panel z lekami w grupach (Agoniści, Antagoniści…)
  z kolorowymi kropkami
- metronidazol: cele z pigułkami działania, „Ten sam cel…”, karty inline,
  wzmianki zwinięte
- widok Karty, filtr „łańcuch” + B: chipy leków z pełną i przerywaną ramką
- filtr bloku „Autonomiczny układ nerwowy”: kafle przeliczone, liczby
  leków na kaflach się zmieniają
- wyszukiwarka „d2” i „metro” z nawigacją strzałkami
- telefon 375 px: panel jako arkusz, „Zamknij” wraca do listy
- link z notatki (**metronidazol**) i /atlas/lek/metronidazol → atlas
  z otwartym panelem leku
- SELECT kind, count(*) FROM drug_cards GROUP BY 1;
```

---

## POPRAWKA 7 — „Pytania z tym lekiem” bez nowej sesji

```
Zadanie: przycisk „Pytania z tym lekiem (N)” na karcie leku nie może
tworzyć sesji nauki, nie może liczyć się do statystyk ani zmieniać FSRS.

Rozwiązanie: otwiera Katalog pytań (tryb 'katalog' — rekonesans: ten
tryb NIE tworzy wiersza w study_sessions) z jawną listą questionIds
z drug_question_links. W katalogu student widzi pytania i wyjaśnienia,
może zaznaczyć odpowiedź, ale:
- brak INSERT do study_sessions, session_answers, learning_events
- brak zapisu do user_question_progress / user_question_memory_v2
- brak XP, streaka, wpływu na mastery
- nagłówek katalogu: „Pytania z lekiem: {nazwa}” + link powrotu do karty leku
- jeśli katalog nie obsługuje jawnej listy questionIds — dodaj ten
  parametr (walidacja Zod: max 200 id, wszystkie z drug_question_links
  tego leku — serwer odrzuca id spoza tej listy)
- etykiety źródła: tylko publicSource (KROK 1)

TEST: otwórz „Pytania z tym lekiem” dla donepezylu, odpowiedz na 3.
Pokaż zapytaniami, że study_sessions, session_answers,
user_question_memory_v2 i profiles.xp dla Twojego usera się NIE zmieniły
(count przed/po).
```

---

## POPRAWKA 8 — karty: chip pokazuje trafioną frazę + jedno źródło liczb

```
Zadanie: dwie poprawki zaufania do liczb i do porównywania.

=== 1. CHIP POKAZUJE, CO NAPRAWDĘ TRAFIŁO ===
Błąd: karta farm-w02-k054 (cetyryzyna), grupa ["H1","H₁","przeciwhistamin"].
Student napisał „receptory H2” i „przeciwhistaminowe”. Grupa zaliczona
przez „przeciwhistamin”, a chip pokazuje „✓ H1” — wygląda, jakby
aplikacja uznała H2 za H1.

Zmiana:
- matchAnswer zwraca dla każdej grupy matchedPhrase (pierwszą frazę,
  która trafiła). Zmień phraseHits/groupHits tak, żeby zwracały frazę,
  nie tylko boolean. Testy z KROKU 10 muszą dalej przechodzić.
- chip trafiony: etykieta = matchedPhrase (np. „✓ przeciwhistamin”),
  tooltip: „Zaliczone przez: przeciwhistamin. Inne poprawne: H1, H₁”
- chip nietrafiony: etykieta = pierwsza fraza grupy (jak dziś),
  tooltip: „Oczekiwane jedno z: H1, H₁, przeciwhistamin”
- w odpowiedzi studenta podświetl (subtelne podkreślenie szałwią)
  fragmenty, które trafiły — student widzi, za co dostał punkt
- matched_groups w flashcard_review_log bez zmian

=== 2. JEDNO ŹRÓDŁO LICZB ===
Dziś ta sama farmakologia ma cztery liczby pytań: 2407 (kafel przedmiotu,
Testy), 2423 (hub), 688 autorskich (jest 685), 1722 w banku (jest 1738).
W bazie: aktywnych 2423 = 685 own + 1738 uczelnia; topics.question_count
sumuje się do 2426 (liczy 3 nieaktywne → liczniki nieświeże).

- odpal SELECT refresh_topic_counts(ARRAY(SELECT id FROM topics WHERE
  subject_id='farmakologia')); i pokaż sumy przed/po
- sprawdź, czy trigger questions_refresh_topic_count łapie zmianę
  is_active (zaległość z planu CEM, KROK 4B-C) — 3 nieaktywne pytania
  dalej siedzą w question_count, więc najpewniej nie łapie
- wszystkie widoki (kafel przedmiotu, hub, Testy, segmenty filtra)
  biorą liczby z jednej funkcji serwerowej; „autorskie” = count
  source='own' AND is_active, nie różnica liczników
- 2407 vs 2423: znajdź, skąd 16 różnicy (filtr tracks? ukryty kafelek
  rocznika? theme_label?) i napisz mi — nie zgaduj

TEST: kafel przedmiotu, hub, Testy (Wszystkie / Bank / Autorskie) —
screen z liczbami, wszystkie zgodne z:
  SELECT source, count(*) FROM questions q JOIN topics t ON t.id=q.topic_id
  WHERE t.subject_id='farmakologia' AND q.is_active GROUP BY 1;
```

---

## POPRAWKA 9 — szlif UX w stylu platformy

```
Zadanie: farmakologia ma wyglądać jak reszta platformy (pulpit, Kurs
na LDEW). Wzorce: pulpit (karty z tłem-grafiką, sekcje „Rozpocznij naukę”,
„Twoja aktywność”), /przedmioty (kafle z line-artem), strona przedmiotu
LDEW (karty statystyk, gotowość, Rozpocznij naukę).

Konkretnie, bez wymyślania nowych wzorców:
1. Karty — ekran startowy: zamiast gołych chipów na pustym tle —
   górny rząd kart statystyk jak w Testach (Do powtórki dziś · Nowe dziś ·
   Opanowane karty · Następna powtórka), pod nimi karta „Rozpocznij naukę”
   z przyciskiem i rozmiarem sesji, filtry (blok, [B], typ) w zwijanej
   karcie „Zawęź”. Chipy bloków BEZ kodów W/L — nazwy bloków z
   study_blocks.title („Autakoidy”, „Hormony”); kod tylko w tooltipie
   dla admina.
2. Karty — ekran nauki: przód karty w karcie z tłem #0a2322 i delikatną
   ramką; po sprawdzeniu wynik „2 z 7” jako pasek postępu (szałwia →
   złoto przy ≥ 85%).
3. Atlas — Szukaj: pod pustym polem pokaż od razu treść zamiast pustki:
   „Najczęściej pytane” (8 leków [B] z największą liczbą pytań)
   i „Ostatnio oglądane” (localStorage, try/catch).
4. Karta leku: nagłówek strony z nazwą przedmiotu i breadcrumbem
   (Farmakologia › Atlas › donepezyl) — dziś znika tytuł przedmiotu.
   Kody bloków (W04, W09) zamień na nazwy bloków.
5. Kody bloków W/L nie pojawiają się nigdzie u studenta (karty, atlas,
   notatki, filtry). Zostają tylko w panelu admina.
6. Puste stany wszędzie w stylu platformy (ikona + jedno zdanie + akcja),
   nigdy pusty ekran.

Nie zmieniaj logiki, tylko warstwę prezentacji. Screeny przed/po każdego
ekranu.
```

---

## POPRAWKA 10 — kontrola

```
Zadanie kontrolne. Dowody, nie opis.

1. Konsola jako student:
   (await supabase.from('questions').select('source_exam').limit(1)).error → błąd
2. Każda z 18 notatek otwiera się; własna 404 dla złego sluga.
3. Nigdzie u studenta: „W02”, „L03”, „Wejściówka”, „semestr”, „2026/2027”,
   „CEM”, „Z egzaminów”, „FARMA SUM”, „termin”.
4. Liczby pytań farmakologii identyczne na kaflu, w hubie i w Testach.
5. Mizoprostol na mapie: podświetlenie 4 narządów, klik w panelu prowadzi
   do narządu.
6. „Pytania z tym lekiem”: zero nowych wierszy w study_sessions.
7. Chip karty cetyryzyny przy odpowiedzi „H2, przeciwhistaminowe”:
   „✓ przeciwhistamin”, nie „✓ H1”.
8. Atrybucja Servier dostępna z ikony Info na mapie i na stronie źródeł.
9. Anatomia (inny przedmiot) — bez zmian. Screen.
```

---

## Dane do CZATU 4 (nie dla Cursora)

- Duplikaty leków: „tetracyklina” / „tetracykliny” (i podobne liczba pojedyncza / mnoga).
- Prawie identyczne wpisy w polach list (donepezyl → wskazania).
- Grupy kluczowe kart mieszające konkretny element z ogólnym synonimem (jak `["H1","H₁","przeciwhistamin"]`) — po POPRAWCE 8 chip będzie uczciwy, ale merytorycznie to dwa różne elementy (grupa leków vs typ receptora) i warto je rozdzielić.
