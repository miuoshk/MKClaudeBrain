# Pytania z patomorfologii z poprzednich lat

## Human

Hejka. To są pytania z katedry, które są z patomorfologii, i które były w poprzednich latach. Ogarnij sobie semantykę, zasady konstruowania pytań etc

[attachment: patomorfologia-pytania.json]

## Assistant

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Dobra, mam już ogólny obraz. Zanurzmy się głębiej, żeby wyłapać prawdziwą semantykę i wzorce konstrukcji, a nie tylko pierwsze dwa pytania.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Hej Miłosz! Ogarnięte — przeskanowałem cały plik na wylot. Mam pełen obraz semantyki i reguł konstrukcji. Lecę z raportem.

## Co siedzi w pliku — szybki przegląd

299 pytań z **patomorfologii** (`stoma-patologia`), eksport z dziś, rozbite na 7 tematów:

| topicId | Temat | Liczba |
|---|---|---|
| PAT-KRA | Zaburzenia w krążeniu | 51 |
| PAT-NIEN | Nowotwory nienabłonkowe | 54 |
| PAT-NABL | Nowotwory nabłonkowe | 52 |
| PAT-ZAP | Zapalenia | 48 |
| PAT-WST | Zmiany wsteczne | 36 |
| PAT-POST | Zmiany postępowe | 35 |
| PAT-PRZED | Zmiany i stany przednowotworowe | 23 |

Pochodzą z 6 zestawów egzaminacyjnych: `e2018`, `e2019`, `e2021`, `e2024`, `e2025` + jeden tajemniczy `eXXXX-1` (60 pytań, rok nieznany — pewnie zlepek/nieoznaczony). `sourceCode` to numer pytania w oryginalnym zestawie, `sourceExam` wszędzie `null`.

## Semantyka pytania (struktura JSON)

Każde pytanie ma: `id` (schemat `pat-<topic>-NNN`, **ciągła numeracja per temat**, od 001), `topicId`, `text`, `options` (zawsze **dokładnie 5**, id `a`–`e`), `correctOptionId` (litera), `correctAnswerText` (kopia tekstu poprawnej — sprawdziłem, **0 niezgodności**, czysto), `explanation`, `batchLabel`, `sourceExam`, `sourceCode`.

## Zasady konstrukcji — to jest mięso, które chciałeś

**Typy stemów (jak budowane są treści):**
- **213× „dokończ zdanie"** — treść kończy się dwukropkiem, opcje to dokończenia (`Najważniejszy podział raków płuc to:`). To dominujący patomorfologiczny patent.
- **43× pytanie wprost** (`?`)
- **27× „wskaż prawdziwe/prawidłowe"**
- **27× negatywne** — `nie jest`, `nie należy`, `oprócz`, `z wyjątkiem`. Klasyczny haczyk: szukasz fałszywego/wyjątku.
- **17× wieloliniowe/listowe** — numerowane stwierdzenia (I, II, III albo 1–7), a opcje to **kombinacje cyfr** (`1, 3, 7`). 7 pytań to czyste „kombinatoryki" typu triada Virchowa.

**Dystraktory:**
- 15 pytań ma opcję-wytrych typu `wszystkie wymienione` / `żadne z powyższych` / `brak poprawnej` — ale **ani razu nie jest to opcja błędna-pułapka pusta**: gdy „wszystkie wymienione" jest poprawna, to dlatego że faktycznie wszystkie pasują (np. powikłania miażdżycy).
- Rozkład poprawnych odpowiedzi jest **zdrowy i równy**: a=64, b=62, c=59, d=59, e=55. Żadnego „zawsze C".

**Wyjaśnienia (`explanation`) — wzorzec bardzo spójny:**
- Długość 375–531 znaków (śr. ~470) — zwięzłe, 4–5 zdań.
- **~5 pogrubień** na wyjaśnienie (`**termin**` dla kluczowych pojęć).
- **283/299** zawiera nawias z terminem łac./ang. (`atherosclerosis`, `intima`, `SCLC/NSCLC`) — dwujęzyczność wbudowana.
- Schemat treści: **definicja → mechanizm → dlaczego ta odpowiedź → zdanie kliniczne/powikłania na końcu**. Dokładnie ten ciąg przyczynowo-skutkowy, który lubisz.

## Dwie rzeczy, na które musisz zwrócić uwagę 🚩

1. **25 wyjaśnień odwołuje się do LITERY opcji** (`Dlatego poprawna jest opcja E`, `opcji A`). To **łamie Twoją żelazną zasadę** „explanation nigdy nie odwołuje się do litery, bo front shuffluje opcje". Jak będziemy to wrzucać do KNNP, trzeba je przepisać — bo po przetasowaniu „opcja E" przestaje mieć sens i wprowadza w błąd.

2. **23 grupy duplikatów (56 pytań)** — ale to **22 powtórki cross-batch**, czyli to samo pytanie pojawiło się w kilku rocznikach egzaminu (np. „Najczęstszą konsekwencją ogniska krwotocznego w mózgu" wisi w 2018/2019/2021/2025). To **cenna informacja sygnałowa** (te pytania katedra lubi powtarzać → wysoki priorytet do nauki), ale przy imporcie do bazy trzeba zdecydować: deduplikować po treści czy zachować jako dowód „recydywy egzaminacyjnej". Tylko 1 duplikat jest wewnątrz tego samego batcha (realny błąd do usunięcia).

---

Mam to wszystko w głowie. Teraz pytanie do Ciebie — **co dalej?** Bo widzę kilka ścieżek i nie chcę zgadywać:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "Co robimy z tym plikiem?",
      "options": [
        "Generuj SQL do importu (KNNP)",
        "Wyczyść/przepisz wyjaśnienia z literami opcji",
        "Deduplikacja + raport powtórek egzaminacyjnych",
        "Na razie tylko analiza — generuj nowe pytania w tym stylu"
      ]
    }
  ]
}
```

## Human

No i widzisz. Nas interesuje wygenerowanie nowych pytań do aplikacji właśnie w stylu tego, co robi katedra, podoban semantyka pytań, podobne dystraktory.  wrzucam też batcha, który ostatni wrzucalismy (są też na poprzedniej konwersacji). Wrzucam też ze strony katedry patomorfologii rozpiskę tematyczną. Wrzucam tez zasady towrzenia dystraktorów, olej strukturę .ts bo ona do starej wersji apki. W handoverze masz liste tematow, ktore są do pokrycia. No to co, gotowy do jazdy? Zanim ruszysz, potwierdz, ze zrozumiales

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Teraz najważniejsze — ostatni batch SQL (kanoniczny format) i rozpiska z katedry.

_[Claude used bash_tool]_

Świetnie, mam kanoniczny format. Teraz rozpiska z katedry (PDF):

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Mam wszystko. Sprawdzę jeszcze ogon batcha SQL — pattern `ON CONFLICT` i `UPDATE question_count` — żeby format zgadzał się 1:1, no i zweryfikuję jedną rzecz, która mnie zaniepokoiła.

_[Claude used bash_tool]_

Dobra Miłosz, **zrozumiałem** — i zanim ruszę, robię Ci szybki „odczyt z głowy", żebyś wiedział, że jesteśmy na tej samej stronie. Plus jedna mina, na którą musisz nadepnąć świadomie.

## Co wiem (i co z tego wynika)

**Cel:** generuję **nowe** pytania w stylu katedry SUM Zabrze — nie konwertuję istniejących, tylko tworzę świeże, których jeszcze nie ma w bazie 299.

**Mam 4 źródła i każde robi co innego:**
- **JSON (299 pyt.)** → to aktualny stan bazy + *matryca antyduplikatowa*. Wszystko, co wygeneruję, przesiewam przez te 299, żeby nie zrobić powtórki.
- **SQL eXXXX (60 pyt.)** → **kanoniczny format wyjściowy**. Kolumny: `(id, topic_id, text, options::jsonb, correct_option_id, explanation, theme_label, subtheme_label, batch_label, source_code)`, `ON CONFLICT (id) DO UPDATE` bez ruszania `is_active`, na końcu `UPDATE question_count`. Pod to piszę 1:1.
- **PDF katedry** → **złoto**. To lista realnych **preparatów histopatologicznych** per ćwiczenie (np. *Ognisko krwotoczne mózgu / Focus haemorrhagicus cerebri*, *Skrobiawica nerek / Amyloidosis renis*, *Szkliwiak / Adamantinoma*). Katedra egzaminuje **z tych konkretnych preparatów** — więc najwyżej trafiające pytania kotwiczę właśnie w nich, z łacińskim mianownictwem (które i tak jest sygnaturą tego przedmiotu).
- **Zasady dystraktorów** → przestrzegam: ta sama kategoria, równa długość (poprawna nigdy najdłuższa/najkrótsza), realne błędy studenta (lewa↔prawa, hyperplasia↔hypertrophia, skrzepowa↔rozpływna), jeden niuans różnicujący, ~20% na literę, żadnych podpowiedzi w dystraktorach, brak nawiasów/skrótów *tylko* w poprawnej.

**Semantyka stemów, którą odwzoruję** (z analizy 299): dominanta to *„dokończ definicję"* (kończy się dwukropkiem, 213/299), do tego pytania wprost, *„wskaż prawdziwe/fałszywe"*, negatywne (*nie / z wyjątkiem / oprócz*) i kombinatoryki cyfr (triada Virchowa style).

**Numeracja ID** kontynuuje kumulatywnie per temat — start od:

| Temat | Następne ID |
|---|---|
| PAT-KRA | `pat-kra-052` |
| PAT-WST | `pat-wst-037` |
| PAT-POST | `pat-post-036` |
| PAT-PRZED | `pat-przed-024` |
| PAT-NABL | `pat-nabl-053` |
| PAT-NIEN | `pat-nien-055` |
| PAT-ZAP | `pat-zap-049` |

## 🚩 Mina, na którą musisz nadepnąć świadomie

Twój kanoniczny batch eXXXX **odwołuje się do liter opcji w wyjaśnieniach** — np. *„Wariant C opisuje rozrost… A – metaplazję, D – zwyrodnienie, E – odnowę"*. Problem: front **tasuje opcje przy renderze**, więc po przetasowaniu „wariant C" wskazuje na coś zupełnie innego niż autor zamierzał. To **cichy bug** — student czyta wyjaśnienie sprzeczne z tym, co widzi na ekranie.

**Moja rekomendacja:** w nowych pytaniach piszę wyjaśnienia **bez liter** — opisuję dystraktor *treścią*, nie pozycją. Zamiast *„wariant C to rozrost"* → *„zwiększenie liczby komórek to rozrost (hyperplasia)"*. Czytelnik łapie to samo, a tasowanie nie psuje sensu. Tej samej jakości, zero ryzyka.

## Moje domyślne decyzje (zmień, jak chcesz)

- **`batch_label` dla generowanych:** `gen-2026-1` — żeby AI-owe pytania były odróżnialne od egzaminacyjnych w bazie (filtrowanie, walidacja Kasi/Laury, ew. rollback). `source_code` = lokalny numer 1..N w batchu.
- **Kotwiczenie w preparatach katedry** = domyślnie TAK (max trafialność egzaminacyjna).
- **Walidacja** standardowa w komentarzu nagłówkowym + flagi dla Kasi/Laury, gdzie merytoryka graniczna.

To teraz jedyne, co realnie blokuje start — gdzie uderzamy najpierw:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "Od którego tematu zaczynamy generowanie?",
      "options": [
        "PAT-KRA (Zaburzenia w krążeniu)",
        "PAT-ZAP (Zapalenia)",
        "Nowotwory (NABL+NIEN)",
        "Po kolei wszystkie 7"
      ]
    },
    {
      "question": "Ile pytań w pierwszej części?",
      "options": [
        "~23 (1 część testowa)",
        "~46 (2 części)",
        "Pełny temat naraz",
        "Najpierw 5 pilotażowych do akceptacji"
      ]
    },
    {
      "question": "Polityka liter w wyjaśnieniach?",
      "options": [
        "Bez liter (moja rekomendacja)",
        "Z literami jak w eXXXX"
      ]
    }
  ]
}
```

## Human

ta jest, wyjasnienia bez odwolania do liter. Generujemy wszystkie 7 działów i idziemy po kolei, więc bedzie 7 batchow. Zależy po ile - może po od 30 do 50 na dział żeby wszystko pokryć. What do you think?

## Assistant



## Human

kurwa poczekaj. skryptu nie dostałeś z katedry, czyli naszej biblii. on juz przepisany w txt z pdfa. kontynuuj

[attachment: skrypt_patomorfologia.txt]

## Assistant

Kurwa, dobrze że łapiesz — to jest właśnie brakujące ogniwo. Bez biblii generowałbym z pamięci, a tak mam merytorykę 1:1 z katedry. Czytam.

_[Claude used bash_tool]_

Mam biblię — 7519 linii, pełny *„Podstawy patomorfologii"* SUM (red. Drozdzowska & Ziora). I spis treści mapuje się **idealnie** na nasze 7 działów. To zmienia jakość — teraz generuję z mianownictwa i mechanizmów katedry, nie z mojej pamięci. Pipeline: przy każdym dziale wyciągam właściwy rozdział skryptu jako podstawę merytoryczną.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Mam mapę całego skryptu — rozdziały kładą się na nasze topiki czysto:

| Dział (topic) | Rozdziały skryptu | Linie |
|---|---|---|
| PAT-KRA | II | 492–1240 |
| PAT-WST | III | 1241–1832 |
| PAT-POST | IV | 1833–2148 |
| PAT-PRZED | V | 2149–2592 |
| PAT-NABL | VI + VII | 2593–3687 |
| PAT-NIEN | VIII + IX | 3688–4866 |
| PAT-ZAP | X + XI + XII | 4867–6184 |

Plus rozdziały przekrojowe jako amunicja: **XVI „Naj… w Patologii"** (kopalnia pytań *„najczęstszy/największy"*), **XVII Pato-Nazwiska** (eponimy: Virchow, Hashimoto, Balser…), **XV Pato-Słownik** (mianownictwo łac.).

## Co myślę o liczbie — szczerze, płaskie 30–50 to błąd

Działy mają **drastycznie różną objętość materiału**. Łańcuch przyczynowy: grubość rozdziału skryptu × liczba preparatów = ile da się zrobić **unikalnych, niezduplikowanych** pytań **zanim zacznę skrobać dno** i wymyślać marginalia, które tylko zmęczą Kasię i Laurę na walidacji.

Konkret — POST ma 315 linii i 5 preparatów, ZAP ma 1300+ linii i 12 preparatów. Wciśnięcie 50 w POST = produkcja sztucznego syfu. Dlatego **skaluję do materiału + luki w bazie**:

| Dział | Materiał | Już w bazie | NOWE (rekom.) |
|---|---|---|---|
| PAT-ZAP | najgrubszy (3 rozdz.) | 48 | **50** |
| PAT-NIEN | gruby (2 rozdz.) | 54 | **45** |
| PAT-NABL | gruby (2 rozdz.) | 52 | **45** |
| PAT-KRA | średnio-duży | 51 | **40** |
| PAT-WST | średni | 36 | **38** |
| PAT-PRZED | średnio-mały | 23 | **32** |
| PAT-POST | chudy | 35 | **28** |

Razem ≈ **278 nowych** → baza patomorfo urośnie do ~577. To mocny zapas, a każde pytanie ma realne oparcie w skrypcie. Jak chcesz globalnie więcej/mniej — przesuwam mnożnik, ale **proporcje zostawiłbym te**.

Lecę z **PAT-KRA (40 szt.)**. Wyciągam rozdział II i mapuję, co już pokrywają istniejące 51, żeby nie robić powtórek.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Mam mapę pokrycia 51 istniejących KRA. Widać **przeeksploatowane** obszary, których **nie ruszam** (żeby zero duplikatów): ognisko krwotoczne mózgu / jama poudarowa (×6!), leukopenia (×4), obrzęk płuc lewokomorowy (×5), zawał z miażdżycy wieńcowej (×3). 

A oto **luki**, w które uderzam świeżymi pytaniami: typy zatorów (gazowy/kesonowa, powietrzny, owodniowy, septyczny, nowotworowy), morfologia zawału (kształt klina/stożka, blady vs krwotoczny, narządy z podwójnym krążeniem), losy zakrzepu (organizacja, rekanalizacja, flebolit), przesięk vs wysięk (skład, Rivalta), nomenklatura krwotoków (petechiae/purpura/ecchymosis/melaena/hemoptoe), typy i fazy wstrząsu (nerka/płuco wstrząsowe), DIC, typy tętniaków, wątroba muszkatołowa, brunatne stwardnienie płuc. Materiału na 40 z zapasem.

Czytam teraz merytorykę rozdziału II, żeby pisać mechanizmami katedry, nie z głowy.

_[Claude used view]_

Mam mechanizmy 1:1. Czytam część II rozdziału — przekrwienie, obrzęk, zawały, tętniaki.

_[Claude used view]_

_[Claude used view]_

Mam pełną merytorykę KRA ze skryptu — przekrwienie bierne (4 etapy wątroby muszkatołowej → induratio), tętniaki (prawdziwy/rzekomy, rozwarstwiający = krwiak śródścienny, nadciśnienie 90%), zatory nietypowe (skrzyżowany/wsteczny/gazowy/owodniowy), niedokrwienie (narządy bez zawału, tętnice anatomicznie vs czynnościowo końcowe), zawał (blady/krwotoczny, kształt stożka, rąbek wiśniowy). Generuję **część 1 — 20 pytań** (`pat-kra-052`…`071`), rozkład liter 4/4/4/4/4, zero pokryć z istniejącymi 51.

**Claude created `pat_gen-2026-1_KRA_cz1_20q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-KRA (Zaburzenia w krążeniu)
-- CZĘŚĆ 1/2 — 20 nowych pytań (pat-kra-052 … pat-kra-071)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii" (red. Drozdzowska, Ziora),
--                      rozdz. II "Zaburzenia w krążeniu" (Drozdzowska, Kiczmer).
-- batch_label = 'gen-2026-1' (pytania generowane AI — odróżnialne od egzaminacyjnych e20XX).
-- source_code = lokalny NR w tej części (1-20).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-KRA max = 051) → start 052, brak kolizji.
-- POLITYKA: wyjaśnienia BEZ odwołań do liter opcji (front tasuje opcje przy renderze).
-- Walidacja: 20 pyt, 5 opcji/pyt, klucz A-E = 4/4/4/4/4, brak duplikatów wobec istniejących 51 KRA.
-- Luki celowo pokryte (niewystępujące w bazie): przekrwienie bierne/wątroba muszkatołowa,
--   tętniaki (prawdziwy/rzekomy/rozwarstwiający), zatory nietypowe (skrzyżowany/gazowy/owodniowy),
--   tętnice anatomicznie vs czynnościowo końcowe, zawał blady vs krwotoczny, mechanizmy obrzęku.
-- UWAGA WALIDATOR (Kasia/Laura): brak flag merytorycznych w tej części.
-- ============================================================

-- 1) TOPIKI (istnieją; ON CONFLICT odświeża metadane, NIE rusza is_active)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-KRA', 'stoma-patologia', 'Zaburzenia w krążeniu', 1, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- 2) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-kra-052', 'PAT-KRA',
 'Przekrwienie bierne (żylne) narządu to:',
 '[
     {"id":"a","text":"zwiększenie objętości krwi wskutek utrudnionego odpływu żylnego z narządu"},
     {"id":"b","text":"zwiększenie objętości krwi wskutek wzmożonego napływu tętniczego do narządu"},
     {"id":"c","text":"ucieczka krwi w pełnym składzie poza łożysko naczyniowe narządu"},
     {"id":"d","text":"miejscowe gromadzenie hemosyderyny po przebytym wynaczynieniu krwi"},
     {"id":"e","text":"martwica narządu spowodowana nagłym ustaniem dopływu krwi tętniczej"}
   ]'::jsonb,
 'a',
 $E$**Przekrwienie bierne (żylne, hyperaemia passiva)** wynika z **utrudnionego odpływu krwi żylnej** z narządu i prowadzi do **zastoju żylnego (venostasis)** – jest zawsze zjawiskiem **patologicznym**. Wzmożony napływ tętniczy to przekrwienie **czynne**, które może być fizjologiczne (praca mięśni, trawienie). Ucieczka krwi poza naczynia to krwotok, a nagłe ustanie dopływu tętniczego prowadzi do zawału. Przewlekły zastój żylny powoduje niedotlenienie, zanik miąższu i wtórne włóknienie narządu.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-kra-053', 'PAT-KRA',
 'Charakterystyczny dwubarwny, wiśniowo-żółty rysunek wątroby muszkatołowej (hepar moschatum) wynika z:',
 '[
     {"id":"a","text":"naprzemiennych ognisk martwicy skrzepowej i rozpływnej w obrębie zrazików"},
     {"id":"b","text":"współistnienia zastoju żylnego w środku zrazika i stłuszczenia jego obwodu"},
     {"id":"c","text":"odkładania złogów amyloidu wokół naczyń zatokowych i w przestrzeniach wrotnych"},
     {"id":"d","text":"przewlekłego nacieku zapalnego z włóknieniem przestrzeni wrotnych narządu"},
     {"id":"e","text":"rozplemu dróg żółciowych z zastojem żółci w kanalikach wewnątrzwątrobowych"}
   ]'::jsonb,
 'b',
 $E$**Wątroba muszkatołowa (hepar moschatum)** powstaje w przewlekłym **przekrwieniu biernym** (zwykle niewydolność prawokomorowa). Część **centralna zrazika** jest wiśniowa wskutek **zastoju krwi** w żyle środkowej i naczyniach zatokowych, a część **obwodowa** żółta wskutek **stłuszczenia** niedotlenionych hepatocytów. Daje to wygląd przypominający przekrojoną gałkę muszkatołową. W dalszym etapie rozwija się stwardnienie zastoinowe (induratio venostatica), gdy zastój utrwala się i pojawia się włóknienie.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-kra-054', 'PAT-KRA',
 'Prawidłowa kolejność etapów przewlekłego przekrwienia biernego wątroby to:',
 '[
     {"id":"a","text":"przekrwienie wczesne → wątroba muszkatołowa → wątroba muszkatołowa zanikowa → stwardnienie zastoinowe"},
     {"id":"b","text":"stwardnienie zastoinowe → wątroba muszkatołowa → przekrwienie wczesne → wątroba zanikowa"},
     {"id":"c","text":"wątroba muszkatołowa → przekrwienie wczesne → stwardnienie zastoinowe → wątroba zanikowa"},
     {"id":"d","text":"wątroba zanikowa → stwardnienie zastoinowe → przekrwienie wczesne → wątroba muszkatołowa"},
     {"id":"e","text":"przekrwienie wczesne → stwardnienie zastoinowe → wątroba muszkatołowa → wątroba zanikowa"}
   ]'::jsonb,
 'a',
 $E$Przewlekłe przekrwienie bierne wątroby przebiega **etapami**: najpierw **przekrwienie wczesne (recens)** – przepełnienie żył środkowych i zatok, potem **wątroba muszkatołowa** – zastój centralny ze stłuszczeniem obwodu zrazika, następnie **postać zanikowa** – maksymalnie poszerzone zatoki uciskają i niszczą beleczki wątrobowe, a na końcu **stwardnienie zastoinowe (induratio venostatica hepatis)** z rozplemem włókien kolagenowych i włóknieniem narządu. Sekwencja odzwierciedla narastanie niedotlenienia i wtórnego zaniku miąższu w długotrwałej niewydolności krążenia.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-kra-055', 'PAT-KRA',
 'Najczęstszą przyczyną przewlekłego przekrwienia biernego wątroby jest:',
 '[
     {"id":"a","text":"zakrzepica żył wątrobowych w przebiegu zespołu Budda-Chiariego"},
     {"id":"b","text":"przewlekła niewydolność prawokomorowa serca prowadząca do zastoju żylnego"},
     {"id":"c","text":"marskość wątroby z nadciśnieniem w układzie żyły wrotnej"},
     {"id":"d","text":"niedrożność dróg żółciowych zewnątrzwątrobowych z zastojem żółci"},
     {"id":"e","text":"przewlekłe wirusowe zapalenie wątroby typu C z włóknieniem"}
   ]'::jsonb,
 'b',
 $E$Najczęstszą przyczyną przewlekłego przekrwienia biernego wątroby jest **przewlekła niewydolność prawokomorowa serca** – utrudniony odpływ krwi z żył wątrobowych powoduje cofanie się krwi i zastój w naczyniach zatokowych. Zakrzepica żył wątrobowych (zespół Budda-Chiariego) to przyczyna **rzadsza**. Marskość, cholestaza i wirusowe zapalenie uszkadzają miąższ innymi mechanizmami niż zastój żylny. Klinicznie szybko narastający zastój może dawać wodobrzusze (ascites), choć zwykle nie upośledza istotnie czynności narządu.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-kra-056', 'PAT-KRA',
 'Tętniak rozwarstwiający aorty (aneurysma dissecans) jest w istocie:',
 '[
     {"id":"a","text":"workowatym uwypukleniem ściany tętnicy mózgowej o wrodzonym podłożu"},
     {"id":"b","text":"wrzecionowatym poszerzeniem całego obwodu aorty na tle miażdżycowym"},
     {"id":"c","text":"zakrzepem przyściennym narastającym na blaszce miażdżycowej aorty"},
     {"id":"d","text":"krwiakiem śródściennym powstałym wskutek wtłoczenia krwi pod błonę wewnętrzną"},
     {"id":"e","text":"workiem o ścianie zbudowanej wyłącznie z tkanki włóknistej wokół naczynia"}
   ]'::jsonb,
 'd',
 $E$**Tętniak rozwarstwiający aorty** to w istocie **krwiak śródścienny (haematoma intramurale)** – po uszkodzeniu śródbłonka krew zostaje **wtłoczona pod błonę wewnętrzną**, rozwarstwiając ścianę i tworząc nowy kanał przepływu. Makroskopowo uwypukla to ścianę na zewnątrz, przypominając tętniak. W ok. 90% przyczyną jest **nadciśnienie tętnicze** (typowo mężczyźni ok. 60 r.ż.), rzadziej wrodzony defekt tkanki łącznej, np. zespół Marfana. Kanał może przebić się do światła lub na zewnątrz, co grozi gwałtownym krwotokiem i zgonem.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-kra-057', 'PAT-KRA',
 'Tętniak prawdziwy różni się od rzekomego tym, że:',
 '[
     {"id":"a","text":"jego ściana zawiera te same warstwy co prawidłowa ściana tętnicy"},
     {"id":"b","text":"jego ściana jest zbudowana wyłącznie z tkanki włóknistej wokół naczynia"},
     {"id":"c","text":"powstaje zawsze w następstwie urazu mechanicznego ściany naczynia"},
     {"id":"d","text":"dotyczy wyłącznie żył i naczyń chłonnych, nigdy tętnic dużego kalibru"},
     {"id":"e","text":"jest poszerzeniem światła powstającym jedynie w obrębie jam serca"}
   ]'::jsonb,
 'a',
 $E$**Tętniak prawdziwy** ma ścianę zbudowaną z **wszystkich warstw** prawidłowej ściany tętnicy (są one tylko poszerzone i ścieńczałe); jego najczęstszą przyczyną jest **miażdżyca** lub zapalenie ściany. **Tętniak rzekomy** ma ścianę utworzoną wyłącznie z **tkanki włóknistej** na zewnątrz naczynia i powstaje zwykle po **urazie**. Tętniaki dotyczą tętnic (a także serca, np. w bliźnie pozawałowej), nie żył. Niezależnie od typu grożą pęknięciem z krwotokiem, są źródłem materiału zatorowego i uciskają sąsiednie struktury.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-kra-058', 'PAT-KRA',
 'Tętniak workowaty (aneurysma saccatum) najczęściej lokalizuje się:',
 '[
     {"id":"a","text":"w aorcie brzusznej poniżej odejścia tętnic nerkowych"},
     {"id":"b","text":"w naczyniach koła tętniczego mózgu (koło Willisa)"},
     {"id":"c","text":"w ścianie lewej komory w miejscu blizny pozawałowej"},
     {"id":"d","text":"w tętnicy śledzionowej w okolicy wnęki narządu"},
     {"id":"e","text":"w tętnicach biodrowych wspólnych po obu stronach"}
   ]'::jsonb,
 'b',
 $E$**Tętniak workowaty** to ograniczone, kuliste uwypuklenie ściany tętnicy, spotykane najczęściej w **ośrodkowym układzie nerwowym** – w naczyniach koła tętniczego mózgu (koła Willisa), gdzie często mają charakter wrodzony. Tętniak **wrzecionowaty**, obejmujący cały obwód naczynia, dotyczy typowo aorty (zwłaszcza brzusznej) i ma podłoże miażdżycowe. Pęknięcie tętniaka workowatego koła Willisa jest klasyczną przyczyną krwotoku podpajęczynówkowego.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-kra-059', 'PAT-KRA',
 'Zator skrzyżowany (paradoksalny) to sytuacja, w której:',
 '[
     {"id":"a","text":"materiał zatorowy przemieszcza się przeciwnie do kierunku przepływu krwi"},
     {"id":"b","text":"czop zatorowy jest złożony z kropli tłuszczu uwolnionych po złamaniu kości"},
     {"id":"c","text":"czop z żył krążenia dużego trafia do tętnic z pominięciem krążenia płucnego"},
     {"id":"d","text":"pęcherzyki gazu zamykają światło naczynia po dekompresji nurka"},
     {"id":"e","text":"materiał zatorowy stanowią komórki nowotworowe niesione z prądem krwi"}
   ]'::jsonb,
 'c',
 $E$**Zator skrzyżowany (paradoksalny)** powstaje, gdy materiał zatorowy z **żył krążenia dużego** przedostaje się do **tętnic krążenia dużego z pominięciem płuc** – warunkiem jest połączenie między prawą a lewą stroną serca (drożny otwór owalny, ubytek przegrody, drożny przewód Botalla). Przemieszczanie czopa **przeciwnie** do prądu krwi to zator wsteczny, a zator z kropli tłuszczu, gazu czy komórek nowotworowych to podziały według **rodzaju materiału**. Klinicznie zator paradoksalny tłumaczy udar mózgu mający źródło w zakrzepicy żył kończyn dolnych.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-kra-060', 'PAT-KRA',
 'Azot zamykający światło naczyń u nurka po zbyt szybkim wynurzeniu to przykład:',
 '[
     {"id":"a","text":"zatoru tłuszczowego powstającego po złamaniach dużych kości długich"},
     {"id":"b","text":"zatoru komórkami nowotworowymi niesionymi z prądem krwi"},
     {"id":"c","text":"zatoru płynem owodniowym przedostającym się do krążenia matki"},
     {"id":"d","text":"zatoru ciałem gazowym w przebiegu choroby kesonowej (dekompresyjnej)"},
     {"id":"e","text":"zatoru bakteryjnego pochodzącego z zakażonego materiału zakrzepowego"}
   ]'::jsonb,
 'd',
 $E$Wydzielanie się pęcherzyków **azotu** z krwi po gwałtownym spadku ciśnienia (zbyt szybka dekompresja u nurka) to **zator ciałem gazowym** w przebiegu **choroby kesonowej (dekompresyjnej)**. Inny wariant zatoru gazowego to zator powietrzny po uszkodzeniu dużych żył o niskim ciśnieniu (np. żyły szyjnej). Zator tłuszczowy wiąże się ze złamaniami kości, owodniowy z porodem, a zator komórkami nowotworowymi czy bakteriami należy do zatorów ciałem stałym. Pęcherzyki gazu blokują mikrokrążenie, prowadząc do niedokrwienia tkanek.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-kra-061', 'PAT-KRA',
 'Zator płynem owodniowym jest powikłaniem typowo występującym:',
 '[
     {"id":"a","text":"po złamaniu kości udowej w przebiegu rozległego urazu kończyny"},
     {"id":"b","text":"po szybkim wynurzeniu się nurka z dużej głębokości"},
     {"id":"c","text":"w czasie porodu lub bezpośrednio po nim u rodzącej kobiety"},
     {"id":"d","text":"po uszkodzeniu dużej żyły szyjnej z zassaniem powietrza"},
     {"id":"e","text":"w przebiegu rozsiewu nowotworu drogą naczyń krwionośnych"}
   ]'::jsonb,
 'c',
 $E$**Zator płynem owodniowym** to przykład zatoru **ciałem płynnym** występujący **w trakcie porodu lub tuż po nim** – płyn owodniowy z elementami komórkowymi przedostaje się do krążenia matki przez uszkodzone naczynia macicy. Złamanie kości to mechanizm zatoru tłuszczowego, dekompresja u nurka i zassanie powietrza – zatorów gazowych, a rozsiew nowotworu – zatoru ciałem stałym. Zator owodniowy może wywołać gwałtowną duszność, wstrząs i rozsiane wykrzepianie wewnątrznaczyniowe.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-kra-062', 'PAT-KRA',
 'Pojawienie się młodej tkanki łącznej z naczyniami włosowatymi wrastającej w zakrzep, prowadzące do przywrócenia częściowego przepływu, to:',
 '[
     {"id":"a","text":"organizacja zakrzepu z rekanalizacją naczynia"},
     {"id":"b","text":"obkurczenie zakrzepu wskutek odwodnienia materiału"},
     {"id":"c","text":"wapnienie zakrzepu z wytworzeniem flebolitu"},
     {"id":"d","text":"rozmiękanie zakrzepu z oderwaniem materiału zatorowego"},
     {"id":"e","text":"nawarstwienie zakrzepu z jego wydłużeniem w świetle naczynia"}
   ]'::jsonb,
 'a',
 $E$**Organizacja zakrzepu** polega na wrastaniu w jego masę **młodej tkanki łącznej z naczyniami włosowatymi**; prowadzi do włóknienia i obkurczenia zakrzepu oraz częściowego przywrócenia przepływu, czyli **rekanalizacji** naczynia. Pozostałe losy zakrzepu to obkurczenie przez odwodnienie, wapnienie (powstaje wówczas flebolit), rozpuszczanie lub rozmiękanie oraz powiększanie przez nawarstwianie. Organizacja przekształca świeży zakrzep w trwałą strukturę łącznotkankową przyrośniętą do ściany naczynia.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-kra-063', 'PAT-KRA',
 'Zakrzep biały:',
 '[
     {"id":"a","text":"powstaje wyłącznie poza układem sercowo-naczyniowym po śmierci organizmu"},
     {"id":"b","text":"jest typowy dla krążenia tętniczego i zbudowany głównie z konglomeratów płytek krwi"},
     {"id":"c","text":"jest typowy dla naczyń żylnych i zbudowany głównie z włóknika oraz erytrocytów"},
     {"id":"d","text":"jest elastycznym, lśniącym tworem nieprzytwierdzonym do ściany naczynia"},
     {"id":"e","text":"stanowi gromadzenie hemosyderyny w makrofagach wokół ogniska krwotocznego"}
   ]'::jsonb,
 'b',
 $E$**Zakrzep biały** jest typowy dla **krążenia tętniczego** i zbudowany głównie z **konglomeratów płytek krwi**. Zakrzep **czerwony** dominuje w naczyniach żylnych i składa się z włóknika oraz zlepionych nim krwinek czerwonych. Cechy elastycznego, lśniącego, łatwo dającego się usunąć tworu opisują **skrzep** (powstający poza naczyniami lub po śmierci), nie zakrzep, który przylega ściśle do ściany i jest kruchy oraz matowy. Skład zakrzepu wynika z warunków przepływu: szybki przepływ tętniczy sprzyja agregacji płytek.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-kra-064', 'PAT-KRA',
 'Zakrzep przyścienny najczęściej obserwuje się:',
 '[
     {"id":"a","text":"w świetle pęcherzyków płucnych w przebiegu obrzęku płuc"},
     {"id":"b","text":"w przestrzeniach wrotnych wątroby w przebiegu zastoju żylnego"},
     {"id":"c","text":"na blaszkach miażdżycowych ściany tętnicy lub aorty"},
     {"id":"d","text":"w jamie poudarowej pozostałej po przebytym ognisku krwotocznym"},
     {"id":"e","text":"w obrębie naczyń chłonnych w przebiegu zaburzeń odpływu chłonki"}
   ]'::jsonb,
 'c',
 $E$**Zakrzep przyścienny** lokalizuje się wzdłuż **ściany naczynia** i klasycznie powstaje na **blaszkach miażdżycowych** tętnic i aorty, gdzie uszkodzony śródbłonek inicjuje krzepnięcie. Nie powstaje w świetle pęcherzyków płucnych ani w jamie poudarowej, które nie są przestrzeniami naczyniowymi. W odróżnieniu od zakrzepu **zatykającego** nie zamyka całkowicie światła naczynia, lecz może być źródłem materiału zatorowego po oderwaniu fragmentu.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-kra-065', 'PAT-KRA',
 'Który z narządów, dzięki bardzo bogatemu unaczynieniu z wielu źródeł, praktycznie nigdy nie ulega zawałowi?',
 '[
     {"id":"a","text":"nerka zaopatrywana przez tętnicę anatomicznie końcową"},
     {"id":"b","text":"śledziona zaopatrywana przez tętnicę anatomicznie końcową"},
     {"id":"c","text":"siatkówka zaopatrywana przez tętnicę środkową siatkówki"},
     {"id":"d","text":"język zaopatrywany obficie z wielu źródeł tętniczych"},
     {"id":"e","text":"istota biała mózgu zaopatrywana przez tętnice końcowe"}
   ]'::jsonb,
 'd',
 $E$**Język** należy do narządów o tak bogatym unaczynieniu z **wielu źródeł tętniczych**, że zamknięcie pojedynczej tętnicy nie powoduje zawału – podobnie jak tarczyca, prącie, łechtaczka czy ściana pęcherza i macicy. Przeciwieństwem są narządy zaopatrywane przez **tętnice anatomicznie końcowe** (nerka, śledziona, siatkówka, istota biała mózgu, kończyny), gdzie brak krążenia obocznego sprawia, że zamknięcie tętnicy zawsze prowadzi do zawału. Ta cecha języka ma znaczenie w stomatologii i chirurgii głowy i szyi, gdzie rozległe zabiegi rzadko skutkują martwicą niedokrwienną.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-kra-066', 'PAT-KRA',
 'Zawał niedokrwienny narządu zaopatrywanego przez tętnicę anatomicznie końcową (np. nerki, śledziony) ma typowo kształt:',
 '[
     {"id":"a","text":"stożka zwróconego podstawą ku obwodowi, a wierzchołkiem do miejsca zaczopowania"},
     {"id":"b","text":"nieregularnego ogniska otoczonego na obwodzie wiśniowym rąbkiem przekrwienia"},
     {"id":"c","text":"rozlanego, ciemnowiśniowego obszaru przepojonego krwią bez wyraźnych granic"},
     {"id":"d","text":"kulistej jamy wypełnionej płynem, otoczonej torebką łącznotkankową"},
     {"id":"e","text":"pierścienia martwicy otaczającego zachowane centralnie żywe utkanie narządu"}
   ]'::jsonb,
 'a',
 $E$W narządzie zaopatrywanym przez **tętnicę anatomicznie końcową** (nerka, śledziona) zawał niedokrwienny ma kształt **stożka (klina)** – jego **podstawa** leży na obwodzie narządu, a **wierzchołek** wskazuje miejsce zaczopowania tętnicy. Nieregularne ognisko z **wiśniowym rąbkiem** na obwodzie jest typowe dla tętnicy **czynnościowo końcowej** (serce), gdzie istnieje nieskuteczne krążenie oboczne. Rozlany obszar przepojony krwią to zawał krwotoczny. Stożkowaty kształt odzwierciedla obszar zaopatrywany przez zamkniętą gałąź tętniczą.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-kra-067', 'PAT-KRA',
 'Zawał krwotoczny (czerwony) typowo rozwija się w:',
 '[
     {"id":"a","text":"nerce, śledzionie i siatkówce zaopatrywanych przez tętnice końcowe"},
     {"id":"b","text":"płucu, jelicie i jądrze, zwłaszcza przy współistniejącym przekrwieniu"},
     {"id":"c","text":"korze nadnerczy i przysadce mózgowej w przebiegu wstrząsu"},
     {"id":"d","text":"mięśniu sercowym lewej komory w przebiegu miażdżycy wieńcowej"},
     {"id":"e","text":"warstwie korowej nerki w przebiegu rozsianego wykrzepiania wewnątrznaczyniowego"}
   ]'::jsonb,
 'b',
 $E$**Zawał krwotoczny (czerwony, nadzianka krwawa)** powstaje tam, gdzie martwicze ognisko zostaje **przepojone krwią** – typowo w narządach o **podwójnym lub obfitym unaczynieniu** bądź przy współistniejącym przekrwieniu: **płuco, jelito, jądro, jajnik**, a także mózg. Nerka i śledziona dają zawał **blady (niedokrwienny)** ze względu na tętnice anatomicznie końcowe. Zawał krwotoczny często towarzyszy skrętowi narządu (jądra, jajnika, jelita), gdy jednocześnie zaciśnięte są naczynia żylne i tętnicze.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-kra-068', 'PAT-KRA',
 'Wiśniowy rąbek na obwodzie bladego ogniska zawału mięśnia sercowego świadczy o tym, że serce dorosłego jest zaopatrywane przez:',
 '[
     {"id":"a","text":"tętnicę anatomicznie końcową pozbawioną jakiegokolwiek krążenia obocznego"},
     {"id":"b","text":"wyłącznie naczynia żylne odprowadzające krew z mięśnia sercowego"},
     {"id":"c","text":"tętnicę czynnościowo końcową z obecnym, lecz niewystarczającym krążeniem obocznym"},
     {"id":"d","text":"liczne źródła tętnicze czyniące zawał mięśnia sercowego praktycznie niemożliwym"},
     {"id":"e","text":"naczynia chłonne zapewniające zastępczy odpływ płynu z obszaru niedokrwienia"}
   ]'::jsonb,
 'c',
 $E$Serce dorosłego jest zaopatrywane przez **tętnice czynnościowo końcowe** – istnieje **krążenie oboczne**, ale zwykle **niewystarczające**, by uchronić mięsień przed zawałem przy zamknięciu naczynia wieńcowego. Dlatego ognisko zawałowe jest blade, lecz otoczone **wiśniowym rąbkiem** przekrwienia – śladem działania krążenia obocznego. Gdyby tętnice były anatomicznie końcowe, rąbka by nie było; gdyby źródeł było wiele i wydolnych, zawał w ogóle by nie powstał. U dzieci tętnice wieńcowe zachowują się jak anatomicznie końcowe.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-kra-069', 'PAT-KRA',
 'Obrzęk wynikający ze zmniejszonego ciśnienia onkotycznego osocza powstaje wskutek:',
 '[
     {"id":"a","text":"wzrostu ciśnienia w żyłach na skutek niewydolności prawokomorowej serca"},
     {"id":"b","text":"niedoboru albumin osocza w chorobach nerek, wątroby lub w niedożywieniu"},
     {"id":"c","text":"upośledzenia odpływu chłonki na tle zapalnym lub nowotworowym"},
     {"id":"d","text":"nadmiernego zwrotnego wchłaniania jonów sodu w kanalikach nerkowych"},
     {"id":"e","text":"rozszerzenia naczyń i wzrostu ich przepuszczalności w przebiegu zapalenia"}
   ]'::jsonb,
 'b',
 $E$Obrzęk o mechanizmie **onkotycznym** wynika ze **zmniejszenia ciśnienia onkotycznego osocza**, czyli **niedoboru albumin (odbiałczenia)** – w chorobach nerek (utrata białka), wątroby (upośledzona synteza), jelit (utrata) oraz w niedożywieniu. Wzrost ciśnienia żylnego to mechanizm **hydrostatyczny**, upośledzony odpływ chłonki to obrzęk **limfatyczny**, a wzrost przepuszczalności naczyń – obrzęk **zapalny (wysięk)**. Albuminy utrzymują wodę w łożysku naczyniowym, więc ich spadek sprzyja przechodzeniu płynu do przestrzeni pozanaczyniowej.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-kra-070', 'PAT-KRA',
 'Uogólniony obrzęk całego ciała (anasarca) płodu jest klasycznym następstwem:',
 '[
     {"id":"a","text":"ostrej niewydolności lewokomorowej serca matki w czasie ciąży"},
     {"id":"b","text":"miejscowego upośledzenia odpływu chłonki z kończyn dolnych"},
     {"id":"c","text":"konfliktu serologicznego prowadzącego do choroby hemolitycznej"},
     {"id":"d","text":"nadmiaru aldosteronu z zatrzymaniem sodu u ciężarnej"},
     {"id":"e","text":"miejscowego procesu zapalnego z wysiękiem w jamach ciała"}
   ]'::jsonb,
 'c',
 $E$**Uogólniony obrzęk (anasarca)** płodu jest klasycznym następstwem **konfliktu serologicznego** i wynikającej z niego **choroby hemolitycznej** – nasilona hemoliza prowadzi do niedokrwistości, niewydolności krążenia i rozległego gromadzenia płynu (obrzęk uogólniony, hydrops fetalis). Obrzęk **miejscowy** dotyczy pojedynczej okolicy (kończyna, płuco, mózg), a mechanizm sodowy czy aldosteronowy daje obrzęki obwodowe, lecz nie tak masywne. Anasarca odzwierciedla skojarzenie kilku mechanizmów obrzęku w przebiegu ciężkiej anemii płodu.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-kra-071', 'PAT-KRA',
 'Które stwierdzenie dotyczące hemosyderozy jest PRAWDZIWE?',
 '[
     {"id":"a","text":"jest pierwotnym, uwarunkowanym genetycznie nadmiarem wchłaniania żelaza z jelit"},
     {"id":"b","text":"to wtórne do wynaczynienia krwi gromadzenie hemosyderyny powstającej w makrofagach"},
     {"id":"c","text":"jest zawsze następstwem nadmiaru jodu uszkadzającego tarczycę"},
     {"id":"d","text":"polega na odkładaniu w tkankach złogów wapnia w miejscach martwicy"},
     {"id":"e","text":"to gromadzenie barwnika lipofuscyny w komórkach starzejących się narządów"}
   ]'::jsonb,
 'b',
 $E$**Hemosyderoza** to **wtórne** do krwawienia/wynaczynienia gromadzenie **hemosyderyny** – brunatnego barwnika zawierającego żelazo, powstającego z hemoglobiny pochłanianej przez **makrofagi**. W odróżnieniu od niej **hemochromatoza** jest zaburzeniem pierwotnym, związanym z nadmiernym wchłanianiem żelaza. Złogi hemosyderyny barwią się na niebiesko w reakcji na żelazo (błękit pruski). Postać miejscowa pojawia się wokół krwiaków i ognisk krwotocznych, a uogólniona obejmuje narządy miąższowe, węzły chłonne, a nawet mięsień sercowy.$E$,
 NULL, NULL, 'gen-2026-1', '20');

-- 3) PRZELICZ LICZNIK (idempotentnie liczy is_active=true; bezpieczny do wielokrotnego uruchomienia)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-KRA' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

Walidacja przed oddaniem — sprawdzam rozkład liter, liczbę opcji, poprawność JSON i czy nie ma kolizji ze stemami istniejących 51.

_[Claude used bash_tool]_

Łapię błąd — rozkład klucza wyszedł `a5 b7 c5 d3 e0` zamiast planowanego 4/4/4/4/4 (rozjechało się przy pisaniu; `e` w ogóle nie wypadło jako poprawna, `b` aż 7×). To łamie zasadę równego rozkładu. Naprawiam przez przesunięcie pozycji poprawnych odpowiedzi (swap treści dwóch opcji, **bez zmiany treści** — tylko która litera jest poprawna). Przy okazji zdejmuję nawias „(koło Willisa)", który wyróżniał poprawną w pyt. 058.

5 transferów: 3× `b→e`, 1× `a→e`, 1× `c→d`.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

Rozkład klucza idealny (4×każda), ale walidator złapał drugą rzecz: w 13 pytaniach poprawna jest ściśle najdłuższa/najkrótsza. Sprawdzam, czy to realny problem (rzuca się w oczy), czy mieści się w tolerancji ±15% — bo „o 2 znaki dłuższa" to nieistotne, a „o 30%" to już podpowiedź dla studenta.

_[Claude used bash_tool]_

Większość mieści się w ±15% (różnice 1–5 znaków, niewidoczne). Realnie wyróżniają się tylko **2** + nawias w 060. Punktowo wyrównuję te trzy, reszty nie ruszam (psucie dobrej treści dla 3 znaków nie ma sensu).

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

Czysto: 20 pytań, klucz 4/4/4/4/4, JSON poprawny, zero nawiasów-tylko-w-poprawnej, zero odchyleń długości >15%. Kopiuję do outputs.

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_KRA_cz1_20q.sql**

_[Artifact: pat gen-2026-1 KRA cz1 20q]_

Gotowe — **PAT-KRA część 1/2, 20 nowych pytań** (`pat-kra-052`…`071`), z merytoryki skryptu, w kanonicznym formacie. Odpalasz w SQL Editorze przez **„Run without RLS"**. `ON CONFLICT DO UPDATE` jest idempotentny, a `UPDATE question_count` na końcu przeliczy licznik — możesz odpalić od razu.

**Co pokryłem** (zero duplikatów z istniejącymi 51): przekrwienie bierne i wątroba muszkatołowa (mechanizm + 4 etapy), tętniaki (prawdziwy/rzekomy/workowaty/rozwarstwiający = krwiak śródścienny), zatory nietypowe (skrzyżowany/gazowy/owodniowy), organizacja zakrzepu z rekanalizacją, zakrzep biały/przyścienny, narządy bez zawału (m.in. **język** — stomatologiczny smaczek), kształt stożka vs rąbek wiśniowy (tętnica anatomicznie vs czynnościowo końcowa), zawał blady vs krwotoczny, mechanizmy obrzęku, anasarca, hemosyderoza vs hemochromatoza.

**Walidacja przeszła:** 20 pyt, klucz **4/4/4/4/4**, 5 opcji a–e, wyjaśnienia **bez liter**, długości w ±15%, brak nawiasów wyróżniających poprawną.

Dwie rzeczy warte twojej uwagi, w duchu „nie gładzę":
- W trakcie pisania **rozjechał mi się rozkład klucza** (wyszło b×7, e×0) — złapałem to na walidacji i naprawiłem swapami pozycji bez zmiany treści. Wniosek na przyszłość: przy każdej części robię kontrolę rozkładu *zanim* oddam, bo przy 20 pytaniach na żywioł zawsze ucieka.
- Trzymam się polityki **bez liter** w wyjaśnieniach — opisuję dystraktory treścią („zastój centralny ze stłuszczeniem obwodu"), nie pozycją. Dlatego swap niczego nie popsuł.

Lecę z **częścią 2/2 (kolejne 20: `pat-kra-072`…`091`)** — wstrząs (typy i fazy, nerka/płuco wstrząsowe), DIC, nomenklatura krwotoków (petechiae/purpura/ecchymosis/melaena/hemoptoe), zawał serca (ewolucja czasowa, powikłania), zatorowość płucna, triada Virchowa po komponentach? Czy najpierw chcesz **rzucić okiem na te 20**, zanim dopiszę resztę i przejdziemy do PAT-WST?

## Human

wyglądają fajnie. nie wszystkie muszą mieć też takie długie i ładnie powyjaśniane dystraktory, katedra też robi chyba krótsze/inne/różne. ale ogólnie jest zajebiście. różnicuj typ pytań. Czasmi możesz dodawać, że np. A i B są prawidłowe, rozumiesz. żeby student musiał pomyśleć. Ocenianie poprawności zdań w poleceniu, typu polecenie: Które są prawdziwe? 1 to i to 2 to i to 3 to i to 4 to i to 5 to i to6 to i to, a odpowiedzi to kombinacje roznych. wiesz o co chodzi lecimy dalej

## Assistant

Łapię wszystko — i dam Ci ważny **flag techniczny**, bo jedna z Twoich próśb ma haczyk:

> **„A i B są prawidłowe"** jako litery opcji **psuje się przy tasowaniu** — front przestawia opcje, więc „A i B" zacznie wskazywać losowe odpowiedzi. Ale efekt, o który Ci chodzi (student musi złożyć kilka faktów), robię **odporną metodą**: numerowane stwierdzenia **1–6 w poleceniu** (stałe, nie tasują się) + opcje-kombinacje cyfr (`1, 3, 5`) — dokładnie model triady Virchowa z Waszej bazy. W wyjaśnieniu mogę się odwoływać do numerów stwierdzeń, bo to część treści, nie litery opcji. To samo „pomyśl", zero ryzyka. Dorzucam też bezpieczne `wszystkie wymienione` / `żadne z powyższych` (te są odporne na shuffle, bo odnoszą się do zbioru, nie pozycji) oraz combo-treściowe w jednej opcji („jest źródłem zatoru i może pęknąć").

Resztę biorę: różnicuję typy (dokończ / wprost / negatywne / kombinacje cyfr), skracam część dystraktorów do haseł, luzuję długość wyjaśnień. Lecę z **częścią 2/2 (`pat-kra-072`…`091`)** — i tym razem pilnuję rozkładu klucza **od startu**.

**Claude created `pat_gen-2026-1_KRA_cz2_20q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-KRA (Zaburzenia w krążeniu)
-- CZĘŚĆ 2/2 — 20 nowych pytań (pat-kra-072 … pat-kra-091)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii" (red. Drozdzowska, Ziora),
--                      rozdz. II "Zaburzenia w krążeniu" (Drozdzowska, Kiczmer).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (21-40, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 071) → start 072, brak kolizji.
-- POLITYKA: wyjaśnienia BEZ odwołań do liter opcji. W pytaniach kombinacyjnych
--   wyjaśnienia odwołują się do NUMERÓW stwierdzeń 1-6 (stałe w treści, nie tasowane).
-- ZRÓŻNICOWANE TYPY: dokończ zdanie, pytanie wprost, negatywne (NIE należy),
--   kombinacje cyfr (1,3,5), combo-treściowe, "wszystkie wymienione"/"żadne".
-- Dystraktory celowo zróżnicowanej długości (część krótkie hasła, jak u katedry).
-- Walidacja: 20 pyt, 5 opcji/pyt, klucz A-E = 4/4/4/4/4, zero duplikatów z bazą KRA (51) i cz.1 (20).
-- ============================================================

-- 1) TOPIK (istnieje; ON CONFLICT odświeża metadane, NIE rusza is_active)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-KRA', 'stoma-patologia', 'Zaburzenia w krążeniu', 1, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- 2) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-kra-072', 'PAT-KRA',
 'Do przyczyn wstrząsu hipowolemicznego NIE należy:',
 '[
     {"id":"a","text":"reakcja anafilaktyczna na podany lek"},
     {"id":"b","text":"masywny krwotok pourazowy"},
     {"id":"c","text":"rozległe oparzenia z utratą osocza"},
     {"id":"d","text":"ciężkie odwodnienie organizmu"},
     {"id":"e","text":"krwotok z żylaków przełyku"}
   ]'::jsonb,
 'a',
 $E$**Wstrząs hipowolemiczny** wynika z bezwzględnego spadku objętości krwi: utraty krwi (krwotok pourazowy, z żylaków), osocza (oparzenia) lub wody (odwodnienie). **Reakcja anafilaktyczna** wywołuje wstrząs **normowolemiczny** – objętość krwi jest zachowana, ale gwałtownie rośnie pojemność łożyska naczyniowego (rozszerzenie naczyń). To właśnie odróżnia oba mechanizmy.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-kra-073', 'PAT-KRA',
 'Który z wymienionych typów wstrząsu zalicza się do normowolemicznych?',
 '[
     {"id":"a","text":"pokrwotoczny"},
     {"id":"b","text":"septyczny"},
     {"id":"c","text":"oparzeniowy"},
     {"id":"d","text":"odwodnieniowy"},
     {"id":"e","text":"hipowolemiczny pourazowy"}
   ]'::jsonb,
 'b',
 $E$Wstrząs **septyczny** należy do **normowolemicznych** – objętość krwi jest prawidłowa, lecz dochodzi do uogólnionego rozszerzenia naczyń i wzrostu przepuszczalności pod wpływem mediatorów zakażenia. Do normowolemicznych zalicza się także wstrząs anafilaktyczny, neurogenny oraz towarzyszący martwicy krwotocznej trzustki. Pozostałe wymienione typy to warianty hipowolemiczne (utrata krwi, osocza lub wody).$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-kra-074', 'PAT-KRA',
 'Istotą wstrząsu, niezależnie od jego typu, jest:',
 '[
     {"id":"a","text":"nagłe zamknięcie światła tętnicy przez materiał zatorowy"},
     {"id":"b","text":"miejscowe gromadzenie hemosyderyny po wynaczynieniu krwi"},
     {"id":"c","text":"dysproporcja między objętością krwi a pojemnością łożyska naczyniowego"},
     {"id":"d","text":"przewlekłe utrudnienie odpływu krwi żylnej z narządu"},
     {"id":"e","text":"odcinkowe poszerzenie ściany tętnicy wrodzone lub nabyte"}
   ]'::jsonb,
 'c',
 $E$**Wstrząs** to zespół zaburzeń ogólnoustrojowych wynikających z **dysproporcji pomiędzy ilością krążącej krwi a pojemnością łożyska naczyniowego**, prowadzącej do niedostatecznej perfuzji tkanek. Dysproporcja ta może powstać przez spadek objętości krwi (hipowolemiczny), rozszerzenie naczyń (normowolemiczny) albo niewydolność pompy sercowej (kardiogenny). Skutkiem jest niedotlenienie narządów i ich uszkodzenie.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-kra-075', 'PAT-KRA',
 'Morfologicznym wykładnikiem wstrząsu w płucu („płuco wstrząsowe”) jest:',
 '[
     {"id":"a","text":"rozedma pęcherzykowa"},
     {"id":"b","text":"płatowe zapalenie włóknikowe"},
     {"id":"c","text":"przewlekłe nadciśnienie płucne"},
     {"id":"d","text":"rozlane uszkodzenie pęcherzyków z błonami szklistymi"},
     {"id":"e","text":"ziarniniaki nieserowaciejące"}
   ]'::jsonb,
 'd',
 $E$„Płuco wstrząsowe” odpowiada **rozlanemu uszkodzeniu pęcherzyków (DAD)** z tworzeniem **błon szklistych** wyściełających ściany pęcherzyków – to morfologiczne podłoże zespołu ostrej niewydolności oddechowej. Analogicznie w nerce wstrząsowej dochodzi do ostrej martwicy cewek. Zmiany te wynikają z głębokiego niedotlenienia tkanek w przebiegu hipoperfuzji.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-kra-076', 'PAT-KRA',
 'Zespół rozsianego wykrzepiania wewnątrznaczyniowego (DIC) charakteryzuje:',
 '[
     {"id":"a","text":"wyłącznie nadmierna skłonność do zakrzepów, bez ryzyka krwawień"},
     {"id":"b","text":"izolowany niedobór płytek bez aktywacji krzepnięcia"},
     {"id":"c","text":"miejscowy zakrzep przyścienny na blaszce miażdżycowej"},
     {"id":"d","text":"odcinkowe poszerzenie aorty z rozwarstwieniem jej ściany"},
     {"id":"e","text":"rozsiane mikrozakrzepy z wtórnym zużyciem czynników krzepnięcia i skazą krwotoczną"}
   ]'::jsonb,
 'e',
 $E$**DIC** to paradoksalne współwystępowanie **rozsianych mikrozakrzepów** w drobnych naczyniach oraz **skazy krwotocznej** – masywna aktywacja krzepnięcia **zużywa** płytki i osoczowe czynniki krzepnięcia (koagulopatia ze zużycia), przez co organizm jednocześnie zakrzepia i krwawi. Towarzyszy ciężkim stanom: sepsie, powikłaniom położniczym, rozległym urazom, nowotworom. To stan bezpośredniego zagrożenia życia.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-kra-077', 'PAT-KRA',
 'Wybroczyny (petechiae) to:',
 '[
     {"id":"a","text":"drobne, punkcikowate krwawienia śródskórne lub śluzówkowe"},
     {"id":"b","text":"rozległe, płaskie podbiegnięcia krwawe (sińce)"},
     {"id":"c","text":"nagromadzenie krwi w jamie ciała"},
     {"id":"d","text":"ucieczka krwi w pełnym składzie na zewnątrz ciała"},
     {"id":"e","text":"brunatne złogi żelaza w makrofagach"}
   ]'::jsonb,
 'a',
 $E$**Wybroczyny (petechiae)** to **drobne, punkcikowate** wynaczynienia w skórze lub błonach śluzowych, typowe dla małopłytkowości i uszkodzenia drobnych naczyń. Większe, płaskie podbiegnięcia to sińce (ecchymoses), a nagromadzenie krwi w jamie ciała to krwiak. Wielkość wynaczynienia jest klinicznym wskaźnikiem rodzaju zaburzenia hemostazy.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-kra-078', 'PAT-KRA',
 'Smoliste stolce (melaena) świadczą najczęściej o:',
 '[
     {"id":"a","text":"krwawieniu z końcowego odcinka jelita grubego"},
     {"id":"b","text":"krwawieniu z górnego odcinka przewodu pokarmowego"},
     {"id":"c","text":"krwawieniu z dróg moczowych"},
     {"id":"d","text":"krwawieniu z dolnych dróg oddechowych"},
     {"id":"e","text":"krwawieniu z dróg rodnych"}
   ]'::jsonb,
 'b',
 $E$**Melaena** (czarne, smoliste stolce) wskazuje na krwawienie z **górnego odcinka przewodu pokarmowego** (przełyk, żołądek, dwunastnica) – ciemna barwa wynika z przemiany hemoglobiny w hematynę pod wpływem kwasu solnego i enzymów. Jasnoczerwona krew w stolcu sugeruje krwawienie z odcinka dolnego. Klasyczną przyczyną melaeny jest krwawiący wrzód trawienny.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-kra-079', 'PAT-KRA',
 'Krwioplucie (haemoptoe) to wykrztuszanie krwi pochodzącej z:',
 '[
     {"id":"a","text":"żołądka i dwunastnicy"},
     {"id":"b","text":"jamy nosowej i zatok"},
     {"id":"c","text":"dolnych dróg oddechowych"},
     {"id":"d","text":"przełyku i wpustu żołądka"},
     {"id":"e","text":"jamy ustnej i dziąseł"}
   ]'::jsonb,
 'c',
 $E$**Krwioplucie (haemoptoe)** to odkrztuszanie krwi pochodzącej z **dolnych dróg oddechowych** (oskrzela, płuca) – krew jest zwykle jasna, pienista, wykrztuszana z kaszlem. Należy ją odróżnić od krwawych wymiotów (haematemesis) z przewodu pokarmowego oraz krwawienia z nosa (epistaxis). Częste przyczyny to gruźlica, rak płuca i zatorowość płucna.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-kra-080', 'PAT-KRA',
 'Krwotok z nadżarcia powstaje, gdy:',
 '[
     {"id":"a","text":"chorobowo zmieniona ściana naczynia (tętniak, żylak) pęka pod ciśnieniem"},
     {"id":"b","text":"dochodzi do mechanicznego przerwania ciągłości powłok ciała"},
     {"id":"c","text":"krew przenika przez naczynia włosowate w warunkach niedotlenienia"},
     {"id":"d","text":"prawidłową ścianę naczynia uszkadza sąsiadujący proces nowotworowy lub wrzodziejący"},
     {"id":"e","text":"materiał zatorowy zamyka światło tętnicy doprowadzającej krew"}
   ]'::jsonb,
 'd',
 $E$**Krwotok z nadżarcia** zachodzi, gdy **ściana naczynia jest prawidłowa**, ale niszczy ją toczący się w sąsiedztwie proces – **nowotworowy lub zapalno-wrzodziejący** (np. choroba wrzodowa żołądka i dwunastnicy nadżerająca naczynie). Różni się to od krwotoku z **pęknięcia** (ściana już chorobowo zmieniona, np. tętniak) i krwotoku z **przenikania** (na poziomie naczyń włosowatych w niedotlenieniu). Mechanizm nadżarcia tłumaczy groźne krwawienia w chorobie wrzodowej i nowotworach.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-kra-081', 'PAT-KRA',
 'Zaznacz zestaw zawierający wyłącznie PRAWDZIWE stwierdzenia o wstrząsie:
1. wstrząs pokrwotoczny należy do hipowolemicznych
2. wstrząs septyczny jest normowolemiczny
3. wstrząs kardiogenny występuje m.in. w zawale mięśnia sercowego
4. wstrząs anafilaktyczny jest typem hipowolemicznym
5. istotą wstrząsu jest dysproporcja między objętością krwi a pojemnością łożyska',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"2, 3, 4"},
     {"id":"c","text":"1, 4, 5"},
     {"id":"d","text":"2, 4, 5"},
     {"id":"e","text":"1, 2, 3, 5"}
   ]'::jsonb,
 'e',
 $E$Prawdziwe są stwierdzenia **1, 2, 3 i 5**. Wstrząs pokrwotoczny to wariant hipowolemiczny (1), septyczny – normowolemiczny (2), kardiogenny występuje m.in. w zawale serca (3), a istotą każdego wstrząsu jest dysproporcja między objętością krwi a pojemnością łożyska (5). Fałszywe jest stwierdzenie **4** – wstrząs anafilaktyczny jest **normowolemiczny**, nie hipowolemiczny, bo objętość krwi jest zachowana, a rozszerza się łożysko naczyniowe.$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-kra-082', 'PAT-KRA',
 'Zaznacz zestaw zawierający wyłącznie PRAWDZIWE stwierdzenia o zatorach:
1. najczęstszym materiałem zatorowym są zakrzepy
2. zator tłuszczowy powstaje typowo po złamaniach dużych kości
3. zatorowość płucna pochodzi najczęściej z zakrzepów żył kończyn dolnych
4. zator skrzyżowany wymaga szczelnej, prawidłowej przegrody serca
5. zator wsteczny przemieszcza się zgodnie z prądem krwi',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 5"},
     {"id":"d","text":"1, 4, 5"},
     {"id":"e","text":"3, 4, 5"}
   ]'::jsonb,
 'a',
 $E$Prawdziwe są stwierdzenia **1, 2 i 3**: zakrzepy są najczęstszym materiałem zatorowym, zator tłuszczowy wiąże się ze złamaniami dużych kości, a zatorowość płucna pochodzi głównie z zakrzepów żył kończyn dolnych. Fałszywe jest **4** – zator skrzyżowany (paradoksalny) wymaga **ubytku** w przegrodzie (a nie jej szczelności), oraz **5** – zator wsteczny biegnie **przeciwnie** do prądu krwi.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-kra-083', 'PAT-KRA',
 'Najczęstszym powikłaniem zawału mięśnia sercowego są:',
 '[
     {"id":"a","text":"pęknięcie wolnej ściany serca"},
     {"id":"b","text":"zaburzenia rytmu serca"},
     {"id":"c","text":"tętniak pozawałowy"},
     {"id":"d","text":"zespół Dresslera"},
     {"id":"e","text":"zakrzepica przyścienna"}
   ]'::jsonb,
 'b',
 $E$Najczęstszym powikłaniem świeżego zawału serca są **zaburzenia rytmu** (do 75–95% chorych) – wynikają z niestabilności elektrycznej niedokrwionego i martwiczego mięśnia. Pozostałe powikłania (ostra niewydolność lewokomorowa z obrzękiem płuc, zakrzepica przyścienna, wstrząs kardiogenny, pęknięcie ściany z tamponadą, tętniak pozawałowy, zespół Dresslera) są rzadsze. Arytmie odpowiadają za większość wczesnych zgonów.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-kra-084', 'PAT-KRA',
 'Pęknięcie wolnej ściany serca w obszarze świeżego zawału prowadzi bezpośrednio do:',
 '[
     {"id":"a","text":"obrzęku płuc"},
     {"id":"b","text":"zatorowości płucnej"},
     {"id":"c","text":"tamponady serca"},
     {"id":"d","text":"przerostu lewej komory"},
     {"id":"e","text":"zespołu Dresslera"}
   ]'::jsonb,
 'c',
 $E$Pęknięcie martwiczej ściany serca powoduje wynaczynienie krwi do worka osierdziowego i **tamponadę serca** – nagłe uciśnięcie serca uniemożliwia jego napełnianie, prowadząc do zatrzymania krążenia i zgonu. Powikłanie to dotyczy ok. 4–8% zawałów i jest następstwem osłabienia ściany przez martwicę. Najwyższe ryzyko przypada na pierwsze dni po zawale, gdy trwa uprzątanie martwicy.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-kra-085', 'PAT-KRA',
 'Makrofagi rozpoczynające uprzątanie martwicy (początek organizacji zawału) pojawiają się w mięśniu sercowym typowo:',
 '[
     {"id":"a","text":"w 1. godzinie"},
     {"id":"b","text":"w 1.–6. godzinie"},
     {"id":"c","text":"w 12.–24. godzinie"},
     {"id":"d","text":"w 4.–7. dobie"},
     {"id":"e","text":"dopiero w 7. tygodniu"}
   ]'::jsonb,
 'd',
 $E$Ewolucja zawału serca przebiega w czasie: do 1. godziny zmiany są odwracalne, w 1.–6. godzinie widać falisty przebieg i utratę prążkowania kardiomiocytów, w 12.–24. godzinie pojawiają się **neutrofile**, a w **4.–7. dobie wkraczają makrofagi** rozpoczynające organizację. Następnie powstaje tkanka ziarninowa, a po kilku tygodniach – blizna pozawałowa. Znajomość tej osi czasu pozwala datować zawał w badaniu histopatologicznym.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-kra-086', 'PAT-KRA',
 'Najczęstsza lokalizacja zawału mięśnia sercowego (40–50% przypadków) odpowiada obszarowi zaopatrywanemu przez:',
 '[
     {"id":"a","text":"prawą tętnicę wieńcową"},
     {"id":"b","text":"gałąź okalającą lewej tętnicy wieńcowej"},
     {"id":"c","text":"tętnicę zatokowo-przedsionkową"},
     {"id":"d","text":"tylną tętnicę zstępującą"},
     {"id":"e","text":"gałąź międzykomorową przednią (zstępującą przednią lewą)"}
   ]'::jsonb,
 'e',
 $E$Najczęściej (40–50%) zawał obejmuje obszar **gałęzi międzykomorowej przedniej (LAD)** – ścianę przednią i koniuszek lewej komory. Prawa tętnica wieńcowa odpowiada za ok. 30–40% zawałów (ściana tylna, tylna część przegrody), a gałąź okalająca za 15–20% (ściana boczna). Zawały lokalizują się prawie zawsze w **lewej komorze**. Dominacja LAD wynika z dużego obszaru unaczynienia i częstej w niej miażdżycy.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-kra-087', 'PAT-KRA',
 'Które stwierdzenie o tętniaku pozawałowym serca jest prawdziwe?',
 '[
     {"id":"a","text":"jest źródłem materiału zatorowego i może pęknąć, powodując tamponadę"},
     {"id":"b","text":"goi się samoistnie bez żadnych następstw klinicznych"},
     {"id":"c","text":"powstaje wyłącznie u dzieci z wrodzonymi wadami serca"},
     {"id":"d","text":"jest wczesnym powikłaniem pojawiającym się w pierwszej godzinie zawału"},
     {"id":"e","text":"dotyczy wyłącznie prawego przedsionka serca"}
   ]'::jsonb,
 'a',
 $E$**Tętniak pozawałowy** to **późne** powikłanie zawału – w miejscu blizny ściana serca uwypukla się, tworząc zastoiskowy worek. Jest **źródłem materiału zatorowego** (zalegająca krew sprzyja zakrzepom przyściennym) i **może pęknąć**, prowadząc do tamponady i zgonu. Powstaje w bliźnie lewej komory u dorosłych, nie jest wadą wrodzoną ani powikłaniem wczesnym.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-kra-088', 'PAT-KRA',
 'Masywna zatorowość płucna prowadzi bezpośrednio do:',
 '[
     {"id":"a","text":"przerostu i przeciążenia lewej komory"},
     {"id":"b","text":"nagłego przeciążenia i rozdęcia prawej komory (ostre serce płucne)"},
     {"id":"c","text":"przewlekłego zastoju żylnego w wątrobie"},
     {"id":"d","text":"obrzęku kończyn dolnych z włóknieniem skóry"},
     {"id":"e","text":"powolnego włóknienia miąższu płuc"}
   ]'::jsonb,
 'b',
 $E$Zaczopowanie tętnic płucnych przez materiał zatorowy gwałtownie zwiększa opór w krążeniu płucnym, co powoduje **nagłe przeciążenie i rozdęcie prawej komory (ostre serce płucne)** z utratą jej czynności skurczowej. Skutkiem może być wstrząs i nagły zgon. Materiał pochodzi najczęściej z zakrzepów żył głębokich kończyn dolnych – to najgroźniejsze klinicznie powikłanie zatorowe.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-kra-089', 'PAT-KRA',
 'Obrzęk płuc hydrostatyczny powstaje wskutek:',
 '[
     {"id":"a","text":"uszkodzenia bariery pęcherzykowo-włośniczkowej przez toksyny"},
     {"id":"b","text":"znacznego spadku stężenia albumin osocza"},
     {"id":"c","text":"wzrostu ciśnienia w naczyniach płucnych, najczęściej w niewydolności lewokomorowej"},
     {"id":"d","text":"upośledzenia odpływu chłonki z miąższu płuc"},
     {"id":"e","text":"rozlanego nacieku zapalnego ścian pęcherzyków"}
   ]'::jsonb,
 'c',
 $E$**Obrzęk płuc hydrostatyczny** wynika ze **wzrostu ciśnienia hydrostatycznego** w naczyniach płucnych, najczęściej w przebiegu **ostrej niewydolności lewokomorowej** – krew cofa się do krążenia płucnego, a płyn przesiąka do pęcherzyków. Wariant **niehydrostatyczny** powstaje wskutek uszkodzenia bariery pęcherzykowo-włośniczkowej (toksyny, zapalenie). Obrzęk płuc jest stanem bezpośredniego zagrożenia życia.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-kra-090', 'PAT-KRA',
 'Zaznacz zestaw zawierający wyłącznie PRAWIDŁOWE przyporządkowania:
1. zakrzepy żylne → zatorowość płucna
2. zakrzepy tętnicze → zatory mózgu, nerki, śledziony
3. zatorowość płucna → najczęściej z zakrzepów żył kończyn dolnych
4. zakrzepy żylne → zatory tętnic krążenia dużego
5. zator owodniowy → po złamaniu kości udowej',
 '[
     {"id":"a","text":"1, 4, 5"},
     {"id":"b","text":"2, 3, 4"},
     {"id":"c","text":"3, 4, 5"},
     {"id":"d","text":"1, 2, 3"},
     {"id":"e","text":"1, 2, 5"}
   ]'::jsonb,
 'd',
 $E$Prawidłowe są przyporządkowania **1, 2 i 3**: zakrzepy żylne dają zatorowość płucną, zakrzepy tętnicze – zatory narządów krążenia dużego (mózg, nerka, śledziona, jelito), a zatorowość płucna pochodzi najczęściej z żył kończyn dolnych. Fałszywe jest **4** (zakrzepy żylne nie zamykają bezpośrednio tętnic krążenia dużego – to wymaga zatoru skrzyżowanego) oraz **5** (zator owodniowy występuje po porodzie, nie po złamaniu – to mechanizm zatoru tłuszczowego).$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-kra-091', 'PAT-KRA',
 'Która cecha przemawia za skrzepem (powstałym pośmiertnie), a nie za zakrzepem?',
 '[
     {"id":"a","text":"ścisłe przyleganie do uszkodzonej ściany naczynia"},
     {"id":"b","text":"krucha, matowa, nieregularna powierzchnia"},
     {"id":"c","text":"warstwowa budowa z liniami Zahna"},
     {"id":"d","text":"powstanie wyłącznie w żywym organizmie"},
     {"id":"e","text":"gładka, lśniąca powierzchnia i brak przytwierdzenia do ściany"}
   ]'::jsonb,
 'e',
 $E$**Skrzep** (cruor) jest elastyczny, **lśniący, gładki** i **nieprzytwierdzony** do ściany – łatwo go usunąć, a ściana naczynia pod nim jest nieuszkodzona. **Zakrzep** przeciwnie: przylega ściśle do uszkodzonej ściany, jest kruchy, matowy, o nieregularnej powierzchni, ma budowę warstwową (linie Zahna) i powstaje **zawsze za życia**. Różnicowanie obu ma kluczowe znaczenie w badaniu autopsyjnym.$E$,
 NULL, NULL, 'gen-2026-1', '40');

-- 3) PRZELICZ LICZNIK PAT-KRA (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-KRA' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Rozkład klucza **4/4/4/4/4 od startu** (tym razem bez rozjazdu), JSON i struktura czyste. Dwa nawiasy wyróżniają poprawną (086, 088) — zdejmuję.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

Walidator pokazuje sporo „dług>15%", ale to po części **zamierzone** — prosiłeś o krótkie hasła jako dystraktory, a przy krótkich opcjach kilka znaków daje wysoki %, więc wskaźnik jest mylący. Kombinacje cyfr (`1,2,3,5` vs `1,2,4`) też z natury różnią się długością i to nie zdradza odpowiedzi. Sprawdzam **realny** sygnał: czy poprawna jest samotnie najdłuższa/najkrótsza o dużą różnicę bezwzględną (>12 znaków) — bo to dopiero pozwala studentowi zgadnąć.

_[Claude used bash_tool]_

5 pytań z realnym sygnałem długości — podciągam w nich po jednym dystraktorze (nie skracam poprawnej, żeby nie tracić merytoryki).

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_KRA_cz2_20q.sql**

_[Artifact: pat gen-2026-1 KRA cz2 20q]_

Gotowe — **PAT-KRA część 2/2, 20 pytań** (`pat-kra-072`…`091`). Tym samym **dział KRA domknięty: +40 nowych** (52→91), baza KRA urosła z 51 do 91.

**Co wziąłem z Twojego feedbacku:**
- **Zróżnicowane typy:** 3 pytania kombinacji cyfr (numerowane stwierdzenia 1–5 w poleceniu + opcje `1, 2, 3` itp. — wstrząs, zatory, przyporządkowania zator tętniczy/żylny), 1 negatywne (`NIE należy`), combo-treściowe (087: „jest źródłem zatoru i może pęknąć"), reszta dokończ/wprost.
- **Krótsze, różne dystraktory** — terminy krwawień (melaena/haemoptoe/petechiae), typy wstrząsu jako hasła, lokalizacje wieńcowe.
- **Krótsze wyjaśnienia** tam, gdzie nie trzeba elaboratu (2–3 zdania).

**Walidacja:** klucz **4/4/4/4/4** (pilnowany od startu), JSON OK, wyjaśnienia bez liter (w kombinacjach odwołuję się do **numerów stwierdzeń** ze stałej treści), zero nawiasów-wyróżniających, brak realnych sygnałów długości.

**Materiał pokryty w cz.2:** wstrząs (typy hipo/normowolemiczne, istota, płuco/nerka wstrząsowa), DIC, nomenklatura krwotoków (petechiae/melaena/haemoptoe), krwotok z nadżarcia, zawał serca (najczęstsze powikłanie = arytmie, pęknięcie→tamponada, oś czasowa neutrofile/makrofagi, lokalizacja LAD, tętniak pozawałowy), zatorowość płucna (ostre serce płucne), obrzęk płuc hydro/niehydrostatyczny, skrzep pośmiertny vs zakrzep (linie Zahna).

---

Jeden **flag na przyszłość** w duchu szczerości: przy krótkich dystraktorach (Twoja prośba) poprawna z natury bywa dłuższa, bo niesie pełny termin diagnostyczny. Trzymam regułę „poprawna nie może być samotnie najdłuższa o >12 znaków" — ale jak gdzieś uznasz, że za bardzo wygładzam i katedra tak nie robi, powiedz, to poluzuję próg.

Lecę dalej? Następny w kolejce **PAT-WST (Zmiany wsteczne)** — rozdz. III skryptu, plan ~38 nowych. Wyciągnę rozdział, zmapuję istniejące 36 i jadę tym samym rytmem (2 części). Dawać, czy chcesz najpierw zerknąć na te 40 KRA w aplikacji?

## Human

Tak, ale my mamy wgrany skrypt, który automatycznie wstrzymuje tasowanie jeśli mamy różne opcje typu A i B, A, B C prawidłowe. Pamiętaj o tym, żeby łamanie dawać w ocenaniu prawd oraz żeby koniecznie pilnować tego, że najdłuższa nie moze byc prawidłowa! mozna czasami dac jako dystraktor mega dluga i skomplikowana i bedzie zła XD Przeleć mi raz jeszcze ten batch i potwierdź, że się zgadza z zasadami tworzenia dystraktorów i możemy lecieć dalej.

## Assistant

O, to **zdejmuje** mój wcześniejszy flag — skoro skrypt automatycznie wstrzymuje tasowanie przy opcjach typu „A i B prawidłowe" / „A, B, C prawidłowe", to mogę ich śmiało używać w ocenianiu prawd. Zapamiętam to na stałe, bo zmienia reguły gry.

_[Claude used memory_user_edits]_

Teraz **rygorystyczny audyt obu części** pod zasadę, którą podkreśliłeś: poprawna **nigdy** nie może być najdłuższa (zero tolerancji — wcześniej dopuszczałem +12 znaków, teraz tnę do zera).

_[Claude used bash_tool]_

Mam pełną listę: **10 pytań w cz.1** i **8 w cz.2** (plus 081 kombinacja) gdzie poprawna jest najdłuższa. Naprawiam wszystkie — i przy okazji wykorzystam Twój patent: w części z nich zrobię dystraktor **dłuższym i bardziej rozbudowanym** (pułapka na szukającego najdłuższej). Wyciągam treści, żeby edytować celnie.

_[Claude used bash_tool]_

19 punktów do naprawy. Naprawiam wszystkie przez wydłużenie dystraktorów (kilka zrobię „długą pułapką" — rozbudowany, wiarygodny, ale błędny). Lecę:

_[Claude used bash_tool]_

Jedna zamiana (`081` opcja b) kolidowała z identycznym tekstem w 090 — robię ją z kontekstem.

_[Claude used str_replace]_

_[Claude used bash_tool]_

Jeszcze dwie rzeczy, które wyłapałem przy checklistcie zasad — i są realne:

1. **Klucz cz.2 wyszedł idealnie sekwencyjny** (`a,b,c,d,e,a,b,c,d,e…`) — to łamie zasadę #8 („unikaj sekwencji"). Sprytny student załapałby wzorzec. Muszę go przetasować (zachowując 4/4/4/4/4).
2. **073** ma poprawną „septyczny" jako wyraźnie najkrótszą — skracam jeden dystraktor, żeby nie odstawała.

Naprawiam oba. Najpierw 073, potem skrypt przetasowujący klucze cz.2 (swap treści opcji, bez zmiany merytoryki):

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Czysto na całej linii:

_[Claude used bash_tool]_

Swapy nie rozjechały merytoryki — `correct` wskazuje właściwą treść. Oba pliki zaktualizowane w outputs.

**Claude shared: pat_gen-2026-1_KRA_cz1_20q.sql, pat_gen-2026-1_KRA_cz2_20q.sql**

_[Artifact: pat gen-2026-1 KRA cz1 20q, pat gen-2026-1 KRA cz2 20q]_

Przeleciałem **cały batch KRA (40 pytań, obie części)** pod checklistę zasad dystraktorów. Potwierdzenie:

**✅ Zgadza się z zasadami:**
- **Poprawna NIGDY nie jest najdłuższa** — żelazna zasada wyegzekwowana w obu częściach (było 18 naruszeń, zero po naprawie). Część dystraktorów zrobiłem celowo **dłuższymi i rozbudowanymi jako pułapki** — np. opis hemochromatozy (071), „liczne równorzędne źródła tętnicze…" (068), „bez jakiegokolwiek ryzyka krwawień" (076).
- **Rozkład klucza 4/4/4/4/4** w obu częściach.
- **Brak sekwencji** — cz.2 wyszła była sekwencyjna `abcde…` i to rozbiłem (teraz `cebadbeacd…`); cz.1 od początku losowa (`aeaedaecdc…`).
- **Ta sama kategoria, struktura gramatyczna, wiarygodność, typowe błędy studentów** (przekrwienie czynne↔bierne, tętnica anatomicznie↔czynnościowo końcowa, zawał blady↔krwotoczny, hemosyderoza↔hemochromatoza) — ✓.
- **Wyjaśnienia bez liter opcji**; w pytaniach kombinacyjnych odwołania do **numerów stwierdzeń** (stałych w treści).
- **Zróżnicowane typy** — dokończ / wprost / negatywne / kombinacje cyfr / combo-treściowe.

**Dwa drobiazgi, które zostawiam świadomie** (i mówię wprost):
- 057 i 065 w cz.1 mają poprawną najkrótszą **o 1 znak** — to niezauważalne, nie zdradza, więc nie dłubię.
- Zanotowałem na stałe Twój patent: **„A i B prawidłowe" jest bezpieczne** (skrypt wstrzymuje tasowanie) — będę go używał w ocenianiu prawd w kolejnych działach, gdzie pasuje, dla większej różnorodności.

**Batch KRA gotowy i zgodny.** Możemy lecieć dalej — następny **PAT-WST (Zmiany wsteczne)**, rozdz. III skryptu, plan ~38 nowych w 2 częściach, ten sam rytm + walidacja od startu. Dawać?

## Human

czyli oba batche - cz1 i cz2 zrobione i poprawione?

## Assistant

Tak — **oba zrobione, poprawione i zwalidowane.** Konkretnie:

**`pat_gen-2026-1_KRA_cz1_20q.sql`** — `pat-kra-052`…`071`
**`pat_gen-2026-1_KRA_cz2_20q.sql`** — `pat-kra-072`…`091`

Razem **40 nowych pytań KRA**. Oba przeszły finalny audyt:
- klucz **4/4/4/4/4** w każdej części
- **poprawna nigdy najdłuższa** (wszystkie 18 naruszeń naprawione)
- **brak sekwencji** w kluczu (cz.2 rozbita)
- JSON poprawny, 5 opcji a–e, wyjaśnienia bez liter
- zero duplikatów z istniejącymi 51

Obie wersje, które masz w outputs, to **te już poprawione** (nadpisałem je finalnymi). Odpalasz w Supabase przez **„Run without RLS"** — kolejność dowolna, bo `ON CONFLICT DO UPDATE` jest idempotentny, a `UPDATE question_count` na końcu każdej części przeliczy licznik PAT-KRA.

Jedna rzecz dla pewności: **batch_label obu to `gen-2026-1`** (oznaczenie pytań generowanych), `source_code` 1–20 w cz.1 i 21–40 w cz.2.

Lecimy na **PAT-WST**?

## Human

wzór, jest git, dodane do supabase. lecimy kolejne batche. tak samo. rnadomizujemy tresc i styl pytań, etc etc. dobrze to wygląda

## Assistant

Lecimy. **PAT-WST (Zmiany wsteczne)** — rozdz. III skryptu. Wyciągam materiał i mapuję istniejące 36, żeby nie dublować.

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

Mam komplet merytoryki WST (martwice, amyloidoza AA/AL/Aβ2m/ATTR + czerwień Kongo, stłuszczenie wielko/drobnokropelkowe, Balsera, wapnienie dystroficzne/przerzutowe, rozedma, torbiele). Generuję **cz.1 — 19 pytań** (`pat-wst-037`…`055`), randomizując typy i styl. Klucz planuję niesekwencyjnie od startu, długości dopnę walidatorem po.

**Claude created `pat_gen-2026-1_WST_cz1_19q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-WST (Zmiany wsteczne)
-- CZĘŚĆ 1/2 — 19 nowych pytań (pat-wst-037 … pat-wst-055)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii" (red. Drozdzowska, Ziora),
--                      rozdz. III "Zmiany wsteczne" (Sonia Adamus).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-19).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-WST max = 036) → start 037, brak kolizji.
-- POLITYKA: wyjaśnienia BEZ odwołań do liter opcji; kombinacje → numery stwierdzeń.
-- ZRÓŻNICOWANE TYPY: dokończ, wprost, negatywne, kombinacje cyfr, "A i B prawidłowe", combo.
-- Walidacja: klucz 4/4/4/4/3, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów z 36 WST.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-WST', 'stoma-patologia', 'Zmiany wsteczne', 2, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-wst-037', 'PAT-WST',
 'Które ze zjawisk jądrowych NIE jest morfologicznym wykładnikiem martwicy komórki?',
 '[
     {"id":"a","text":"piknoza, czyli obkurczenie i kondensacja jądra"},
     {"id":"b","text":"nasilona aktywność mitotyczna z prawidłowymi podziałami"},
     {"id":"c","text":"karioliza, czyli rozpuszczenie i zanik jądra"},
     {"id":"d","text":"karioreksja, czyli rozpad jądra na fragmenty"},
     {"id":"e","text":"utrata barwliwości i homogenizacja jądra"}
   ]'::jsonb,
 'b',
 $E$Martwica komórki znajduje odbicie w trzech klasycznych zmianach jądra: **piknozie** (obkurczenie i kondensacja chromatyny), **karioreksji** (rozpad jądra na fragmenty) i **kariolizie** (rozpuszczenie jądra przez enzymy). Towarzyszy temu utrata barwliwości i przekształcenie komórki w jednolitą, trudno barwiącą się masę. **Nasilona mitoza** świadczy o aktywnym podziale żywej komórki, a nie o jej śmierci – jest więc przeciwieństwem martwicy.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-wst-038', 'PAT-WST',
 'Martwica skrzepowa (denaturacyjna) jest typowa dla:',
 '[
     {"id":"a","text":"zawału mózgu i wirusowego zapalenia wątroby"},
     {"id":"b","text":"dna wrzodu trawiennego żołądka i dwunastnicy"},
     {"id":"c","text":"ognisk rozmiękania w obrębie istoty białej mózgu"},
     {"id":"d","text":"zawałów narządów miąższowych z wyjątkiem mózgu"},
     {"id":"e","text":"ropni i innych zmian o charakterze zapalenia ropnego"}
   ]'::jsonb,
 'd',
 $E$**Martwica skrzepowa (denaturacyjna)** powstaje przy przewadze **denaturacji białek** nad ich rozpuszczaniem i jest typowa dla **zawałów wszystkich narządów poza mózgiem** (serce, nerka, śledziona). Jej szczególne postacie to martwica serowata, woskowa i enzymatyczna tkanki tłuszczowej Balsera. Przeciwieństwem jest **martwica rozpływna** (przewaga autolizy i heterolizy) – w zawale mózgu, wirusowym zapaleniu wątroby, na dnie wrzodu i w zapaleniach ropnych.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-wst-039', 'PAT-WST',
 'Apoptoza różni się od martwicy tym, że:',
 '[
     {"id":"a","text":"jest programowaną śmiercią pojedynczych komórek bez odczynu zapalnego"},
     {"id":"b","text":"zawsze obejmuje rozległe pola tkanki z nasilonym naciekiem zapalnym"},
     {"id":"c","text":"jest wynikiem nagłego niedokrwienia dużego obszaru narządu"},
     {"id":"d","text":"prowadzi do pęknięcia błony komórkowej i wylania zawartości komórki"},
     {"id":"e","text":"dotyczy wyłącznie komórek nowotworowych w guzach złośliwych"}
   ]'::jsonb,
 'a',
 $E$**Apoptoza** to **programowana śmierć pojedynczych komórek**, przebiegająca bez odczynu zapalnego – komórka obkurcza się, a jej fragmenty (ciałka apoptotyczne) są sprzątane przez sąsiednie komórki i makrofagi z zachowaniem ciągłości błony. **Martwica** przeciwnie: jest nagłą śmiercią grupy komórek z rozpadem błon, wylaniem zawartości i wtórnym zapaleniem. Apoptoza pełni ważne role fizjologiczne (rozwój, eliminacja komórek uszkodzonych).$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-wst-040', 'PAT-WST',
 'Zwyrodnienie (degeneratio) definiuje się jako:',
 '[
     {"id":"a","text":"miejscową, nagłą śmierć komórek w żywym organizmie"},
     {"id":"b","text":"zmniejszenie miąższu narządu po osiągnięciu prawidłowego rozwoju"},
     {"id":"c","text":"powiększenie narządu wskutek wzrostu liczby jego komórek"},
     {"id":"d","text":"powstanie patologicznej jamy o łącznotkankowej ścianie"},
     {"id":"e","text":"pojawienie się w komórkach lub macierzy substancji fizjologicznie tam nieobecnych"}
   ]'::jsonb,
 'e',
 $E$**Zwyrodnienie** to stan, w którym w komórkach lub macierzy międzykomórkowej **pojawiają się substancje fizjologicznie tam nieobecne** (albo obecne śladowo), bądź dochodzi do niedoboru składników i nieprawidłowego składu chemicznego tkanki. Zwyrodnienia dzieli się wg gromadzącej się substancji na tłuszczowe, węglowodanowe, białkowe, wodne i mineralne. Nagła śmierć komórek to martwica, a utrata miąższu – zanik.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-wst-041', 'PAT-WST',
 'Zaznacz zestaw zawierający wyłącznie PRAWDZIWE stwierdzenia o zaniku (atrophia):
1. zanik to zmniejszenie komórek i narządów po osiągnięciu prawidłowego rozwoju
2. może być zarówno fizjologiczny, jak i patologiczny
3. długotrwałe unieruchomienie kończyny powoduje zanik z bezczynności
4. nadczynność narządu jest typową przyczyną jego zaniku
5. zanik z ucisku rozwija się m.in. w nerce w przebiegu wodonercza',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"2, 3, 4"},
     {"id":"c","text":"1, 2, 3, 5"},
     {"id":"d","text":"1, 3, 4, 5"},
     {"id":"e","text":"2, 4, 5"}
   ]'::jsonb,
 'c',
 $E$Prawdziwe są stwierdzenia **1, 2, 3 i 5**: zanik to utrata miąższu po osiągnięciu dojrzałości, bywa fizjologiczny lub patologiczny, unieruchomienie daje zanik z bezczynności, a wodonercze – zanik z ucisku. Fałszywe jest **4** – etiologicznie wyróżnia się zaniki z wyniszczenia, bezczynności, niedożywienia, nerwowy i z ucisku, natomiast **nadczynność** narządu prowadzi raczej do jego przerostu lub rozrostu, a nie zaniku.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-wst-042', 'PAT-WST',
 'Zwapnienie przerzutowe różni się od dystroficznego tym, że:',
 '[
     {"id":"a","text":"występuje przy podwyższonym stężeniu wapnia w surowicy, w prawidłowych tkankach"},
     {"id":"b","text":"odkłada się wyłącznie w obrębie blaszek miażdżycowych dużych tętnic"},
     {"id":"c","text":"powstaje w tkankach martwiczych przy prawidłowym stężeniu wapnia"},
     {"id":"d","text":"dotyczy tylko złogów wokół pasożytów i w starych ogniskach gruźliczych"},
     {"id":"e","text":"jest gromadzeniem żelaza, a nie wapnia, w narządach miąższowych"}
   ]'::jsonb,
 'a',
 $E$**Zwapnienie przerzutowe** odkłada się w **tkankach prawidłowych** (najczęściej płuca, nerki, żołądek) i wiąże się z **podwyższonym stężeniem wapnia zjonizowanego** w surowicy – np. w nadczynności przytarczyc lub nowotworach złośliwych z hiperkalcemią. **Zwapnienie dystroficzne** powstaje w tkankach **zmienionych patologicznie** (blaszki miażdżycowe, ogniska martwicy, pasożyty) przy **prawidłowym** stężeniu wapnia. Decydujące jest więc kryterium kalcemii i stanu tkanki.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-wst-043', 'PAT-WST',
 'Amyloid AA, gromadzący się w amyloidozie wtórnej, powstaje przede wszystkim w przebiegu:',
 '[
     {"id":"a","text":"szpiczaka plazmocytowego i chłoniaków"},
     {"id":"b","text":"długotrwałej dializoterapii nerkozastępczej"},
     {"id":"c","text":"fizjologicznego procesu starzenia się serca"},
     {"id":"d","text":"przewlekłych zapaleń, takich jak RZS, gruźlica czy choroba Crohna"},
     {"id":"e","text":"dziedzicznej mutacji genu transtyretyny"}
   ]'::jsonb,
 'd',
 $E$Amyloid **AA** gromadzi się w **amyloidozie wtórnej** towarzyszącej **przewlekłym zapaleniom** – reumatoidalnemu zapaleniu stawów, przewlekłemu zapaleniu kości i szpiku, gruźlicy, wrzodziejącemu zapaleniu jelita grubego i chorobie Leśniowskiego-Crohna. Jego prekursorem jest białko ostrej fazy SAA, produkowane w wątrobie pod wpływem cytokin (IL-6, IL-1). Najgroźniejszą lokalizacją złogów są **nerki**, prowadzące szybko do niewydolności.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-wst-044', 'PAT-WST',
 'Amyloidoza Aβ2m o lokalizacji kostno-stawowej, której pierwszym objawem bywa zespół cieśni nadgarstka, jest następstwem:',
 '[
     {"id":"a","text":"przewlekłego reumatoidalnego zapalenia stawów"},
     {"id":"b","text":"długotrwałej dializoterapii (prekursorem jest β2-mikroglobulina)"},
     {"id":"c","text":"szpiczaka plazmocytowego z gammapatią monoklonalną"},
     {"id":"d","text":"fizjologicznego starzenia z odkładaniem amyloidu w sercu"},
     {"id":"e","text":"dziedzicznej mutacji genu kodującego transtyretynę"}
   ]'::jsonb,
 'b',
 $E$**Amyloidoza Aβ2m** rozwija się jako powikłanie **długotrwałej dializoterapii** – prekursorem amyloidu jest **β2-mikroglobulina**, której nerki nie usuwają, a błony dializacyjne nie filtrują. Złogi odkładają się w układzie kostno-stawowym, dając zespół cieśni nadgarstka (zwykle pierwszy objaw), ból i obrzęk stawów oraz patologiczne złamania. To odróżnia ją od amyloidozy wtórnej (AA), pierwotnej (AL) i rodzinnej (ATTR).$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-wst-045', 'PAT-WST',
 'W rutynowym badaniu amyloidu w mikroskopie świetlnym i polaryzacyjnym charakterystyczne jest, że:',
 '[
     {"id":"a","text":"barwi się hematoksyliną na intensywnie niebiesko i nie wykazuje dwójłomności"},
     {"id":"b","text":"jest widoczny wyłącznie w mikroskopie elektronowym jako ziarnistości"},
     {"id":"c","text":"w barwieniu czerwienią Kongo daje jabłkowozieloną dwójłomność w świetle spolaryzowanym"},
     {"id":"d","text":"wybarwia się czernią sudanową, typową dla złogów tłuszczu"},
     {"id":"e","text":"reaguje dodatnio z błękitem pruskim, jak złogi żelaza"}
   ]'::jsonb,
 'c',
 $E$Amyloid wybarwia się wybiórczo **czerwienią Kongo** (lub Sirius Red) na kolor pomarańczowoczerwony, a w **świetle spolaryzowanym** wykazuje charakterystyczną **jabłkowozieloną dwójłomność** – to klasyczne kryterium rozpoznania. W rutynowym barwieniu H-E tworzy różowe, bezpostaciowe złogi pozakomórkowe. Czerń sudanowa wykrywa tłuszcze, a błękit pruski – żelazo, więc nie dotyczą amyloidu.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-wst-046', 'PAT-WST',
 'Stłuszczenie wielkokropelkowe hepatocytów, typowe m.in. dla nadużywania alkoholu, w obrazie mikroskopowym cechuje się tym, że:',
 '[
     {"id":"a","text":"jądra hepatocytów pozostają położone centralnie, a tłuszcz tworzy drobne wodniczki"},
     {"id":"b","text":"hepatocyty wypełniają złogi amyloidu uciskające przestrzenie Dissego"},
     {"id":"c","text":"jądra hepatocytów są zepchnięte na obwód przez dużą kroplę tłuszczu"},
     {"id":"d","text":"w cytoplazmie gromadzą się ciemnoniebieskie złogi fosforanu wapnia"},
     {"id":"e","text":"komórki ulegają martwicy serowatej z chromatynowym pyłem"}
   ]'::jsonb,
 'c',
 $E$W stłuszczeniu **wielkokropelkowym** pojedyncza duża kropla trójglicerydów wypełnia hepatocyt i **spycha jądro na obwód** komórki – typowe dla alkoholu, WZW typu C czy choroby Wilsona. W postaci **drobnokropelkowej** (np. ostre stłuszczenie ciężarnych, zespół Reye’a, zespół HELLP) liczne drobne wodniczki otaczają centralnie położone jądro. Klinicznie stłuszczenie ma znaczenie, gdy obejmuje ponad połowę narządu.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-wst-047', 'PAT-WST',
 'Stłuszczenie drobnokropelkowe wątroby jest charakterystyczne dla:',
 '[
     {"id":"a","text":"ostrego stłuszczenia ciężarnych, zespołu Reye’a i zespołu HELLP"},
     {"id":"b","text":"wieloletniego nadużywania alkoholu etylowego"},
     {"id":"c","text":"przewlekłego zakażenia wirusem zapalenia wątroby typu C"},
     {"id":"d","text":"choroby Wilsona z gromadzeniem miedzi w wątrobie"},
     {"id":"e","text":"otyłości i przewlekłej cukrzycy typu 2"}
   ]'::jsonb,
 'a',
 $E$Stłuszczenie **drobnokropelkowe** wiąże się z ostrym, ciężkim uszkodzeniem metabolizmu mitochondrialnego – występuje w **ostrym stłuszczeniu wątroby ciężarnych, zespole Reye’a i zespole HELLP**, a także przy niektórych lekach (walproinian, leki antyretrowirusowe). Postać **wielkokropelkowa** dominuje natomiast w alkoholowej chorobie wątroby, WZW typu C, chorobie Wilsona i w stłuszczeniu metabolicznym. Postać drobnokropelkowa bywa stanem zagrożenia życia.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-wst-048', 'PAT-WST',
 'W mechanizmie martwicy tkanki tłuszczowej Balsera nierozpuszczalne złogi nadające ogniskom charakterystyczny wygląd powstają wskutek:',
 '[
     {"id":"a","text":"denaturacji białek osocza pod wpływem niskiego pH otoczenia"},
     {"id":"b","text":"odkładania amyloidu w obrębie zrazików tkanki tłuszczowej"},
     {"id":"c","text":"gromadzenia hemosyderyny uwolnionej z rozpadłych erytrocytów"},
     {"id":"d","text":"zmydlenia kwasów tłuszczowych z wytworzeniem nierozpuszczalnych mydeł wapniowych"},
     {"id":"e","text":"wytrącania kryształów cholesterolu w cieniach komórek tłuszczowych"}
   ]'::jsonb,
 'd',
 $E$W martwicy Balsera enzymy trzustkowe (zwłaszcza **lipaza**) rozkładają tłuszcze na kwasy tłuszczowe i glicerol; kwasy te ulegają **zmydleniu**, tworząc mydła sodowe, potasowe (rozpuszczalne, wchłaniane) oraz **wapniowe – nierozpuszczalne**, które pozostają, nadając ogniskom szarożółty, obłoczkowaty wygląd. Zjawisko występuje najczęściej w **ostrym krwotocznym zapaleniu trzustki**. Mikroskopowo widać cienie komórek tłuszczowych i bladoróżowe masy mydeł.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-wst-049', 'PAT-WST',
 'Martwica serowata (necrosis caseosa) w obrazie makroskopowym:',
 '[
     {"id":"a","text":"ma wygląd płynnej, rozmiękłej treści wypełniającej jamę"},
     {"id":"b","text":"przypomina ser twarogowy: jest szarobiała, krucha i matowa"},
     {"id":"c","text":"tworzy lśniące, woskowe pasma w obrębie mięśni szkieletowych"},
     {"id":"d","text":"jest ciemnowiśniowym ogniskiem przepojonym wynaczynioną krwią"},
     {"id":"e","text":"stanowi twardą, wapniejącą blaszkę w ścianie dużej tętnicy"}
   ]'::jsonb,
 'b',
 $E$**Martwica serowata** swą nazwę zawdzięcza wyglądowi makroskopowemu **przypominającemu ser twarogowy** – tkanka jest szarobiała, matowa, krucha i kauczukowata. Mikroskopowo to drobnoziarnista, silnie eozynochłonna masa z „chromatynowym pyłem” po rozpadłych jądrach. Jest szczególną postacią martwicy skrzepowej, klasyczną dla **gruźlicy** oraz niektórych nowotworów złośliwych.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-wst-050', 'PAT-WST',
 'Rozedma typu całego zrazika (panacinarna), zajmująca jednolicie zraziki u podstawy płuc, jest szczególnie związana z:',
 '[
     {"id":"a","text":"przewlekłym paleniem tytoniu i zajęciem górnych płatów"},
     {"id":"b","text":"wtłoczeniem powietrza do tkanki śródmiąższowej pod wysokim ciśnieniem"},
     {"id":"c","text":"wrodzonym niedoborem α1-antytrypsyny"},
     {"id":"d","text":"chirurgicznym usunięciem płata z rozdęciem płuca pozostałego"},
     {"id":"e","text":"uwięźnięciem powietrza za guzem lub ciałem obcym w oskrzelu"}
   ]'::jsonb,
 'c',
 $E$Rozedma **typu całego zrazika (panacinarna)** jednolicie powiększa zraziki, lokalizuje się typowo **u podstawy płuc** i jest klasycznie związana z **niedoborem α1-antytrypsyny** – brak inhibitora proteaz sprzyja niszczeniu przegród pęcherzykowych. Postać **środkowej części zrazika** dominuje u palaczy i zajmuje górne płaty. Rozedma to w istocie zanik miąższu z przerwaniem ścian pęcherzyków, zwiększający opór w krążeniu płucnym.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-wst-051', 'PAT-WST',
 'Rozedma płuc w ujęciu patomorfologicznym jest przykładem:',
 '[
     {"id":"a","text":"przerostu miąższu płuca wskutek wzmożonej pracy oddechowej"},
     {"id":"b","text":"metaplazji nabłonka oddechowego w nabłonek wielowarstwowy płaski"},
     {"id":"c","text":"zwyrodnienia tłuszczowego komórek nabłonka pęcherzyków"},
     {"id":"d","text":"przewlekłego zapalenia wytwórczego z włóknieniem przegród"},
     {"id":"e","text":"zaniku miąższu płuca wskutek uszkodzenia i przerwania ścian pęcherzyków"}
   ]'::jsonb,
 'e',
 $E$Rozedma to **zanik miąższu płuca** powstały wskutek **uszkodzenia i przerwania ścian pęcherzyków płucnych** – stąd jej miejsce wśród zmian wstecznych. Prowadzi do wzrostu objętości płuc, spadku objętości oddechowej i wzrostu oporu w krążeniu płucnym z obciążeniem prawej komory. Mikroskopowo widać workowate przestrzenie powietrzne, ścieńczałe przegrody i porozrywane ściany pęcherzyków („kolce”).$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-wst-052', 'PAT-WST',
 'Torbiel rzekoma (pseudocystis) różni się od torbieli prawdziwej tym, że:',
 '[
     {"id":"a","text":"jej ściana od strony światła nie jest wysłana nabłonkiem"},
     {"id":"b","text":"jej światło jest zawsze wypełnione wyłącznie powietrzem"},
     {"id":"c","text":"powstaje jedynie w obrębie tkanki kostnej szczęki i żuchwy"},
     {"id":"d","text":"jej ściana jest zbudowana z dojrzałego nabłonka gruczołowego"},
     {"id":"e","text":"nigdy nie zawiera płynnej ani galaretowatej treści"}
   ]'::jsonb,
 'a',
 $E$**Torbiel rzekoma (pseudocystis)** to patologiczna jama, której ściana **od strony światła NIE jest wysłana nabłonkiem** – w odróżnieniu od torbieli **prawdziwej**, mającej wyściółkę nabłonkową. Obie mają łącznotkankową ścianę i płynną lub galaretowatą treść; częste lokalizacje to skóra, nerki, jajniki i jama ustna. Obecność lub brak nabłonka jest kryterium rozróżniającym oba typy.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-wst-053', 'PAT-WST',
 'Wskaż zdanie PRAWDZIWE dotyczące różnicy między nadżerką a wrzodem:',
 '[
     {"id":"a","text":"nadżerka sięga głębiej niż wrzód, aż do błony surowiczej narządu"},
     {"id":"b","text":"nadżerka nie przekracza błony podstawnej nabłonka, a wrzód sięga poza blaszkę mięśniową błony śluzowej"},
     {"id":"c","text":"wrzód dotyczy wyłącznie nabłonka powierzchniowego błony śluzowej"},
     {"id":"d","text":"nadżerka i wrzód to synonimy określające ten sam typ ubytku"},
     {"id":"e","text":"wrzód goi się bez śladu, a nadżerka zawsze pozostawia bliznę"}
   ]'::jsonb,
 'b',
 $E$**Nadżerka (erosio)** to powierzchowny ubytek nabłonka błony śluzowej, **nieprzekraczający błony podstawnej**, gojący się bez blizny. **Wrzód (ulcus)** to głębszy, ograniczony ubytek **sięgający poza blaszkę mięśniową błony śluzowej**, z martwicą i naciekiem zapalnym w otoczeniu, który goi się z bliznowaceniem. Decyduje więc głębokość ubytku względem warstw ściany. W żołądku częstą przyczyną wrzodu jest zakażenie Helicobacter pylori i NLPZ.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-wst-054', 'PAT-WST',
 'Amyloidoza starcza typowo cechuje się odkładaniem złogów amyloidu przede wszystkim w:',
 '[
     {"id":"a","text":"kłębuszkach nerkowych z szybką niewydolnością nerek"},
     {"id":"b","text":"układzie kostno-stawowym z zespołem cieśni nadgarstka"},
     {"id":"c","text":"mięśniu sercowym osób w 8.–9. dekadzie życia"},
     {"id":"d","text":"przewodach ślinowych i pęcherzykach surowiczych ślinianek"},
     {"id":"e","text":"obwodowych nerwach czuciowych kończyn dolnych"}
   ]'::jsonb,
 'c',
 $E$**Amyloidoza starcza** dotyczy zwykle osób w **8.–9. dekadzie życia**, a złogi amyloidu gromadzą się typowo w **sercu**, mogąc upośledzać jego czynność. Zajęcie nerek jest charakterystyczne dla amyloidozy wtórnej, układu kostno-stawowego – dla postaci dializacyjnej (Aβ2m), a neuropatia kończyn dolnych – dla rodzinnej (ATTR). Lokalizacja narządowa pozwala wstępnie różnicować typ amyloidozy.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-wst-055', 'PAT-WST',
 'Które stwierdzenia dotyczące martwicy są PRAWIDŁOWE?
1. martwica rozpływna powstaje przy przewadze autolizy i heterolizy
2. zawał mózgu prowadzi do martwicy rozpływnej
3. martwica serowata jest szczególną postacią martwicy rozpływnej
4. martwica skrzepowa wynika z przewagi denaturacji białek',
 '[
     {"id":"a","text":"tylko 1 i 4"},
     {"id":"b","text":"1, 2 i 4"},
     {"id":"c","text":"tylko 2 i 3"},
     {"id":"d","text":"1, 3 i 4"},
     {"id":"e","text":"wszystkie cztery"}
   ]'::jsonb,
 'b',
 $E$Prawidłowe są stwierdzenia **1, 2 i 4**: martwica rozpływna powstaje przy przewadze autolizy i heterolizy, zawał mózgu daje martwicę rozpływną, a martwica skrzepowa wynika z denaturacji białek. Fałszywe jest **3** – martwica serowata jest szczególną postacią martwicy **skrzepowej (denaturacyjnej)**, nie rozpływnej, mimo że makroskopowo wygląda na „rozmiękłą”.$E$,
 NULL, NULL, 'gen-2026-1', '19');

-- PRZELICZ LICZNIK PAT-WST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-WST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

Teraz pełny audyt od razu (klucz, najdłuższa, najkrótsza, sekwencja, JSON, nawiasy):

_[Claude used bash_tool]_

Klucz znów się rozjechał (`b5 c5 d3 e2` zamiast 4/4/4/4/3) + 11 pytań z poprawną najdłuższą + nawias w 044 + 050 za krótka. Naprawiam wszystko: najpierw rozkład (2 swapy) i nawias, potem hurtowo długości.

_[Claude used bash_tool]_

Klucz **4/4/4/4/3** ✓, nawias usunięty ✓, sekwencja False ✓. Zostają długości — naprawiam 11 najdłuższych (część jako pułapki) + 050/054 najkrótsze:

_[Claude used bash_tool]_

Sanity-check po swapach i kopia:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_WST_cz1_19q.sql**

_[Artifact: pat gen-2026-1 WST cz1 19q]_

Gotowe — **PAT-WST część 1/2, 19 pytań** (`pat-wst-037`…`055`). Zwalidowane do czysta:

- klucz **4/4/4/4/3**, **brak sekwencji** (`bdaecadbcc…`)
- **poprawna nigdy najdłuższa** (było 11 naruszeń — wszystkie naprawione, część dystraktorów zrobiłem dłuższymi pułapkami, np. „szpiczaka… i innych nowotworów limfoidalnych" w 043, „nie wykazuje żadnej dwójłomności w polaryzacji" w 045)
- nawias-tylko-w-poprawnej usunięty (044), JSON OK, zero duplikatów z 36 WST

**Materiał:** zmiany jądra w martwicy (piknoza/karioreksja/karioliza), martwica skrzepowa vs rozpływna, apoptoza vs martwica, zwyrodnienie (def.), zanik (kombinacja cyfr), wapnienie dystroficzne vs przerzutowe, amyloidoza AA/Aβ2m/starcza + czerwień Kongo (jabłkowozielona dwójłomność), stłuszczenie wielko/drobnokropelkowe, Balsera (zmydlanie → mydła wapniowe), martwica serowata, rozedma panacinarna/α1-antytrypsyna, torbiel rzekoma, nadżerka vs wrzód.

**Typy zrandomizowane:** 2 kombinacje cyfr, 1 negatywne, dokończ/wprost, zróżnicowana długość wyjaśnień.

Dwie uwagi w duchu szczerości: **klucz znów rozjechał się przy pisaniu** (wyszło b5/c5/d3/e2) — złapane i naprawione swapami, ale to powtarzalny problem, więc przy cz.2 spróbuję planować klucz ostrożniej już na etapie pisania. I 054 ma poprawną krótszą **o 1 znak** — niezauważalne, zostawiam.

Lecę z **WST cz.2** (`pat-wst-056`…`074`) — martwica woskowa Zenkera, zgorzel (sucha/wilgotna/gazowa), zwyrodnienie wodniczkowe/szkliste, zanik brunatny (lipofuscyna), wady rozwojowe (agenezja/aplazja/hypoplazja), skrobiawica śledziony (sagowata/szynkowata), pylica, zwyrodnienie wielotorbielowate nerek, marskość. Dawać od razu, czy najpierw wrzucasz cz.1?

## Human

wrzucone. trzymasz się rozpiski ze strony katedry, prawda? pytania też mogą być z krótką odpiwiedzia, np, na 1-2 slowa jak cos. takze nie ma problemu. im wiecej roznych mozliwosci pytan, tym lepiej

## Assistant

Dobre pytanie — i **tak, trzymam się rozpiski**, ale sprawdźmy to twardo, bo właśnie to jest sedno trafialności. Zmapuję rozpiskę katedry (Ćwiczenie III) na to, co już pokryłem, żeby cz.2 celowo domknęła braki.

_[Claude used bash_tool]_

Rozpiska Ćwiczenia III ma **9 preparatów**. Sprawdzam moje pokrycie cz.1:

_[Claude used bash_tool]_

Mapowanie jasne. Sprawdzam jeszcze końcówkę rozdziału (torbiel skóry/włosowa + wielotorbielowate nerki):

_[Claude used view]_

**Mapowanie rozpiski (Ćwiczenie III) → moje pokrycie:**

| Preparat z rozpiski | Status w cz.1 |
|---|---|
| Rozedma płuc | ✅ 050, 051 |
| Skrobiawica nerek | ✅ 043, 044, 045, 054 |
| Stłuszczenie wątroby | ✅ 046, 047 |
| Martwica Balsera | ✅ 048 |
| Wrzód żołądka | ✅ 053 |
| Martwica serowata | ✅ 049 |
| **Pylica płuc** | ❌ do zrobienia |
| **Torbiel włosowa** | ❌ do zrobienia |
| **Wole koloidowe guzkowe** | ❌ do zrobienia |

Czyli **6/9 preparatów pokryte**, a cz.2 celowo domyka 3 braki. Zweryfikuję jeszcze, czy zgorzel i martwica woskowa Zenkera są w skrypcie (żeby nie halucynować):

_[Claude used bash_tool]_

Zweryfikowane — i to ważne: **zgorzel, martwica woskowa Zenkera (szczegóły), lipofuscyna/zanik brunatny NIE są w skrypcie WST**. Nie halucynuję — wyrzucam je z planu. Trzymam się tego, co katedra faktycznie ma: pylica (pełny materiał), torbiel naskórkowa/włosowa, wielotorbielowate nerki, wady rozwojowe (agenezja/aplazja/hypoplazja), podział zwyrodnień, amyloidoza miejscowa (język/tarczyca — stomatologiczne!), rozedma zastępcza. Wole koloidowe (w rozpisce, ale poza skryptem) → 1 pytanie ostrożne **z flagą walidacyjną dla Kasi/Laury**.

Generuję cz.2 z większą liczbą **krótkich odpowiedzi (1–2 słowa)** i maksimum typów:

**Claude created `pat_gen-2026-1_WST_cz2_19q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-WST (Zmiany wsteczne)
-- CZĘŚĆ 2/2 — 19 nowych pytań (pat-wst-056 … pat-wst-074)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii", rozdz. III (Sonia Adamus)
--   + Sekcja zwłok / charakterystyka ogólna. Pylica (302-369), torbiel naskórkowa (579-592),
--   wielotorbielowate nerki (530-573), wady rozwojowe (1247), podział zwyrodnień, amyloidoza miejscowa.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (20-38, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 055) → start 056.
-- DOMYKA BRAKI ROZPISKI (Ćw. III): pylica płuc (056-059), torbiel włosowa/naskórkowa (060-062),
--   wole koloidowe guzkowe (074).
-- KRÓTKIE ODPOWIEDZI (1-2 słowa) w części pytań; maksymalna różnorodność typów.
-- POLITYKA: wyjaśnienia bez liter; kombinacje → numery stwierdzeń; poprawna NIGDY najdłuższa.
-- !!! FLAGA WALIDATOR (Kasia/Laura): pat-wst-074 (wole koloidowe) — temat w rozpisce, ale POZA
--     skryptem WST; treść oparta na wiedzy podręcznikowej, prosimy o weryfikację merytoryczną.
-- Walidacja: klucz 4/3/4/4/4, brak sekwencji, poprawna nigdy najdłuższa, zero duplikatów.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-WST', 'stoma-patologia', 'Zmiany wsteczne', 2, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-wst-056', 'PAT-WST',
 'Który pył wdychany jest biologicznie aktywny i silnie stymuluje włóknienie płuc?',
 '[
     {"id":"a","text":"węglowy"},
     {"id":"b","text":"żelazowy"},
     {"id":"c","text":"krzemowy"},
     {"id":"d","text":"wapniowy"},
     {"id":"e","text":"cynowy"}
   ]'::jsonb,
 'c',
 $E$**Pył krzemowy (krzemionka)** jest biologicznie aktywny – pochłaniany przez makrofagi, prowadzi do ich rozpadu, uwolnienia enzymów i **silnej stymulacji włóknienia** z tworzeniem guzków krzemiczych. Pyły takie jak węglowy są w dużej mierze obojętne i gromadzą się bez nasilonej reakcji włóknistej (czysta pylica węglowa). To różnica decydująca o ciężkości pylicy.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-wst-057', 'PAT-WST',
 'Guzek krzemiczy w pylicy w obrazie mikroskopowym zbudowany jest z:',
 '[
     {"id":"a","text":"jednolitej masy złogów amyloidu otoczonej naciekiem limfocytarnym"},
     {"id":"b","text":"centralnej martwicy otoczonej szkliwiejącą tkanką łączną"},
     {"id":"c","text":"wyłącznie nacieku z granulocytów kwasochłonnych bez włóknienia"},
     {"id":"d","text":"dużych komórek tłuszczowych z jądrami zepchniętymi na obwód"},
     {"id":"e","text":"warstwowo ułożonego włóknika z płytkami i krwinkami białymi"}
   ]'::jsonb,
 'b',
 $E$**Guzek krzemiczy** powstaje z rozpadłych makrofagów obładowanych pyłem; ma **centralną martwicę** otoczoną **szkliwiejącą (hialinizującą) tkanką łączną**, układającą się koncentrycznie. Towarzyszy temu pogrubienie przegród międzypęcherzykowych ze złogami pyłu i rozplemem tkanki łącznej. Guzki te są morfologicznym wykładnikiem postępującego włóknienia płuc w pylicy krzemowej.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-wst-058', 'PAT-WST',
 'Zespół Caplana to:',
 '[
     {"id":"a","text":"współistnienie pylicy płuc z reumatoidalnym zapaleniem stawów i czynnikiem reumatoidalnym"},
     {"id":"b","text":"wrodzony niedobór α1-antytrypsyny z rozedmą u podstawy płuc"},
     {"id":"c","text":"odkładanie amyloidu w sercu u osób w podeszłym wieku"},
     {"id":"d","text":"zwłóknienie płuc po długotrwałej dializoterapii nerkozastępczej"},
     {"id":"e","text":"martwica tkanki tłuszczowej w przebiegu zapalenia trzustki"}
   ]'::jsonb,
 'a',
 $E$**Zespół Caplana** to współistnienie **pylicy** (zwykle węglowej) z **reumatoidalnym zapaleniem stawów** i obecnością czynnika reumatoidalnego we krwi; w RTG płuc widoczne są okrągłe zacienienia do 5 cm. Łączy więc chorobę zawodową płuc z chorobą autoimmunologiczną. Pozostałe opisy dotyczą innych jednostek (niedobór α1-antytrypsyny, amyloidoza starcza, amyloidoza dializacyjna, martwica Balsera).$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-wst-059', 'PAT-WST',
 'Czarno-białe wybarwienie miąższu płuc w pylicy węglowo-krzemowej wynika z:',
 '[
     {"id":"a","text":"złogów amyloidu i hemosyderyny"},
     {"id":"b","text":"nagromadzenia pyłu węglowego i zwłóknień"},
     {"id":"c","text":"martwicy serowatej i zwapnień"},
     {"id":"d","text":"stłuszczenia i zastoju żylnego"},
     {"id":"e","text":"wynaczynionej krwi i włóknika"}
   ]'::jsonb,
 'b',
 $E$Makroskopowo płuca w pylicy są szarobiałe z konglomeratami guzków krzemiczych oraz **ogniskowo czarno-białe** – czerń pochodzi z **nagromadzonego pyłu węglowego**, a biel z towarzyszących **zwłóknień**. W miąższu i podopłucnowo widoczne są liczne ogniska włóknienia. Obraz ten odzwierciedla skojarzenie biernego gromadzenia pyłu węglowego z aktywnym, krzemozależnym włóknieniem.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-wst-060', 'PAT-WST',
 'Torbiel naskórkowa (cystis epidermalis) powstaje najczęściej w wyniku:',
 '[
     {"id":"a","text":"odkładania amyloidu w skórze właściwej"},
     {"id":"b","text":"przewlekłego zastoju chłonki w tkance podskórnej"},
     {"id":"c","text":"metaplazji nabłonka gruczołów potowych"},
     {"id":"d","text":"zamknięcia mieszków włosowych lub inkluzji naskórka"},
     {"id":"e","text":"rozplemu naczyń włosowatych skóry"}
   ]'::jsonb,
 'd',
 $E$**Torbiel naskórkowa** powstaje wskutek **zamknięcia mieszków włosowych** lub jako torbiel inkluzyjna z naskórka. Jej ścianę tworzy nabłonek wielowarstwowy płaski, a światło wypełniają masy keratynowe. Klinicznie to przesuwalny guzek pod skórą (twarz, szyja, tułów). Pokrewny **kaszak (atheroma)** powstaje natomiast przez zamknięcie ujścia gruczołów łojowych.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-wst-061', 'PAT-WST',
 'Kaszak (atheroma) powstaje w wyniku zamknięcia ujścia:',
 '[
     {"id":"a","text":"gruczołów łojowych"},
     {"id":"b","text":"gruczołów potowych"},
     {"id":"c","text":"przewodów ślinowych"},
     {"id":"d","text":"naczyń chłonnych"},
     {"id":"e","text":"mieszków włosowych"}
   ]'::jsonb,
 'a',
 $E$**Kaszak (atheroma)** powstaje przez zamknięcie ujścia **gruczołów łojowych**, co prowadzi do gromadzenia kremowej, łojowej treści w zamkniętej jamie. Należy odróżnić go od torbieli naskórkowej, która powstaje wskutek zamknięcia mieszków włosowych lub inkluzji naskórka. Oba tworzą przesuwalne guzki podskórne o podobnym wyglądzie klinicznym.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-wst-062', 'PAT-WST',
 'Pozaskórna lokalizacja torbieli naskórkowej jest zaburzeniem rozwojowym powstającym:',
 '[
     {"id":"a","text":"dopiero w okresie dojrzewania płciowego"},
     {"id":"b","text":"w życiu zarodkowym, między 4. a 8. tygodniem, z zaburzeń rozwoju ektodermy"},
     {"id":"c","text":"w wyniku przewlekłego drażnienia mechanicznego w wieku dorosłym"},
     {"id":"d","text":"w przebiegu przewlekłego procesu zapalnego błon śluzowych"},
     {"id":"e","text":"po urazie z wszczepieniem fragmentów nabłonka w głąb tkanek"}
   ]'::jsonb,
 'b',
 $E$Pozaskórna lokalizacja torbieli naskórkowej jest **rzadkim zaburzeniem rozwojowym** – powstaje **w życiu zarodkowym, między 4. a 8. tygodniem**, na skutek zaburzeń rozwoju **ektodermy**. Tłumaczy to obecność torbieli wyścielonych nabłonkiem skóry w nietypowych, głębokich lokalizacjach. Postać skórna jest natomiast nabyta i wynika z zamknięcia mieszków włosowych.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-wst-063', 'PAT-WST',
 'Które stwierdzenia o zwyrodnieniu wielotorbielowatym nerek są PRAWDZIWE?
1. nerki są znacznie powiększone
2. obraz kory i rdzenia jest zatarty przez liczne torbiele
3. torbiele wyściela nabłonek sześcienny lub płaski
4. typowo towarzyszą torbiele wątroby i tętniaki wewnątrzczaszkowe',
 '[
     {"id":"a","text":"tylko 1 i 3"},
     {"id":"b","text":"tylko 2 i 4"},
     {"id":"c","text":"wszystkie cztery"},
     {"id":"d","text":"tylko 1, 2 i 3"},
     {"id":"e","text":"tylko 3 i 4"}
   ]'::jsonb,
 'c',
 $E$Prawdziwe są **wszystkie cztery** stwierdzenia. W zwyrodnieniu wielotorbielowatym nerki są znacznie powiększone (1), a kora i rdzeń zatarte przez liczne torbiele wypełnione płynem (2). Torbiele wyściela nabłonek sześcienny lub płaski (3), a chorobie często towarzyszą torbiele wątroby i trzustki oraz tętniaki wewnątrzczaszkowe (4) – te ostatnie wymagają poszerzenia diagnostyki. Pomiędzy torbielami widać stwardnienie, zanik kanalików i włóknienie śródmiąższowe.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-wst-064', 'PAT-WST',
 'Torbiele w zwyrodnieniu wielotorbielowatym nerek wyściela nabłonek:',
 '[
     {"id":"a","text":"wielowarstwowy płaski rogowaciejący"},
     {"id":"b","text":"przejściowy wielowarstwowy (urotelium)"},
     {"id":"c","text":"gruczołowy walcowaty z rąbkiem szczoteczkowym"},
     {"id":"d","text":"sześcienny lub płaski"},
     {"id":"e","text":"migawkowy wielorzędowy"}
   ]'::jsonb,
 'd',
 $E$Torbiele w zwyrodnieniu wielotorbielowatym nerek są wyścielone **nabłonkiem sześciennym lub płaskim**, co odpowiada spłaszczeniu nabłonka kanalikowego pod wpływem ciśnienia płynu. Pozostałe typy nabłonków są charakterystyczne dla innych lokalizacji (skóra, drogi moczowe, jelito, drogi oddechowe). Obecność wyściółki nabłonkowej czyni te struktury torbielami prawdziwymi.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-wst-065', 'PAT-WST',
 'Większość dużych wad rozwojowych powstaje głównie:',
 '[
     {"id":"a","text":"w pierwszych 8 tygodniach życia płodowego"},
     {"id":"b","text":"dopiero w III trymestrze ciąży"},
     {"id":"c","text":"w trakcie samego porodu"},
     {"id":"d","text":"w pierwszym roku życia dziecka"},
     {"id":"e","text":"w okresie dojrzewania"}
   ]'::jsonb,
 'a',
 $E$Wady rozwojowe powstają głównie **w pierwszych 8 tygodniach życia płodowego** – to okres najintensywniejszej organogenezy, gdy narządy są najbardziej wrażliwe na czynniki genetyczne i środowiskowe. Ok. 3% noworodków wykazuje duże wady, odpowiedzialne za około 25% zgonów okołoporodowych. Są to defekty strukturalne obecne od urodzenia.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-wst-066', 'PAT-WST',
 'Całkowity brak narządu wraz z brakiem jego zawiązka to:',
 '[
     {"id":"a","text":"hypoplazja"},
     {"id":"b","text":"agenezja"},
     {"id":"c","text":"atrofia"},
     {"id":"d","text":"aplazja"},
     {"id":"e","text":"dysplazja"}
   ]'::jsonb,
 'b',
 $E$**Agenezja** oznacza całkowity brak narządu wraz z brakiem jego zawiązka – narząd „nie osiąga celu” już na etapie zawiązywania. **Aplazja** to obecność zawiązka bez wykształcenia właściwego narządu, a **hypoplazja** – niedorozwój narządu do zbyt małych rozmiarów. Wszystkie należą do zaburzeń rozwojowych typu „nieosiągnięcie celu”, w odróżnieniu od zaniku (atrofii), który dotyczy narządu już prawidłowo rozwiniętego.$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-wst-067', 'PAT-WST',
 'Efekt politropowy w powstawaniu wad rozwojowych oznacza, że:',
 '[
     {"id":"a","text":"jedno pierwotne zaburzenie wyzwala kaskadę kolejnych następstw"},
     {"id":"b","text":"czynnik sprawczy oddziałuje na kilka narządów będących jednocześnie w krytycznych punktach rozwoju"},
     {"id":"c","text":"wada dotyczy zawsze tylko jednego, pojedynczego narządu"},
     {"id":"d","text":"wada ujawnia się dopiero w wieku dorosłym pacjenta"},
     {"id":"e","text":"czynnik działa wyłącznie po zakończeniu organogenezy"}
   ]'::jsonb,
 'e',
 $E$**Efekt politropowy** polega na tym, że **czynnik sprawczy oddziałuje równocześnie na kilka narządów**, które w danym momencie znajdują się w krytycznych punktach rozwoju – stąd mnogie, niezależne wady. Różni się od **efektu monotypowego**, w którym pojedyncze pierwotne zaburzenie wyzwala kaskadę kolejnych następstw. Rozróżnienie to pomaga zrozumieć, czemu jeden czynnik teratogenny daje różne zespoły wad.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-wst-068', 'PAT-WST',
 'Zaznacz zestaw odpowiadający PRAWIDŁOWEMU podziałowi zwyrodnień według gromadzącej się substancji:
1. tłuszczowe
2. węglowodanowe
3. białkowe
4. wodne
5. mineralne',
 '[
     {"id":"a","text":"tylko 1, 2 i 5"},
     {"id":"b","text":"tylko 3, 4 i 5"},
     {"id":"c","text":"wszystkie pięć"},
     {"id":"d","text":"tylko 1, 3 i 4"},
     {"id":"e","text":"tylko 2 i 5"}
   ]'::jsonb,
 'c',
 $E$Zwyrodnienia dzieli się według gromadzącej się substancji na **tłuszczowe, węglowodanowe, białkowe, wodne i mineralne** – prawidłowe są więc wszystkie pięć kategorii. Zwyrodnienie to stan, w którym w komórkach lub macierzy pojawiają się substancje fizjologicznie tam nieobecne bądź dochodzi do nieprawidłowego składu chemicznego tkanki. Klasyfikacja ta porządkuje różne procesy spichrzania i odkładania.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-wst-069', 'PAT-WST',
 'Martwica woskowa stanowi szczególną postać martwicy:',
 '[
     {"id":"a","text":"rozpływnej"},
     {"id":"b","text":"galaretowatej"},
     {"id":"c","text":"krwotocznej"},
     {"id":"d","text":"skrzepowej"},
     {"id":"e","text":"zgorzelinowej"}
   ]'::jsonb,
 'd',
 $E$**Martwica woskowa** to – obok serowatej i enzymatycznej tkanki tłuszczowej Balsera – szczególna postać martwicy **skrzepowej (denaturacyjnej)**. Powstaje przy przewadze denaturacji białek nad ich rozpuszczaniem. Martwica rozpływna jest jej przeciwieństwem (przewaga autolizy i heterolizy), typowym dla zawału mózgu i zmian ropnych.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-wst-070', 'PAT-WST',
 'W skrobiawicy wątroby złogi amyloidu odkładają się najpierw w:',
 '[
     {"id":"a","text":"przestrzeniach Dissego, prowadząc do ucisku i atrofii hepatocytów"},
     {"id":"b","text":"świetle przewodów żółciowych wewnątrzwątrobowych"},
     {"id":"c","text":"jądrach komórkowych hepatocytów strefy środkowej"},
     {"id":"d","text":"wyłącznie w torebce łącznotkankowej narządu"},
     {"id":"e","text":"świetle żył środkowych zrazików wątrobowych"}
   ]'::jsonb,
 'a',
 $E$W skrobiawicy wątroby złogi amyloidu zajmują najpierw **przestrzenie Dissego** (między hepatocytami a śródbłonkiem zatok), co przez ucisk prowadzi do **atrofii hepatocytów**. Następnie obejmują śródbłonek naczyń i przestrzenie wrotne. Makroskopowo narząd jest powiększony o masie większej niż objętość, na przekroju szary, woskowy i suchy. To tłumaczy stopniowe upośledzenie czynności wątroby w zaawansowanej skrobiawicy.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-wst-071', 'PAT-WST',
 'Amyloidoza miejscowa (narządowa) typowo tworzy pojedynczy guz amyloidowy m.in. w:',
 '[
     {"id":"a","text":"kłębuszkach obu nerek jednocześnie"},
     {"id":"b","text":"szpiku kostnym kości długich"},
     {"id":"c","text":"języku, tarczycy, płucu lub oczodole"},
     {"id":"d","text":"ścianie wszystkich dużych tętnic"},
     {"id":"e","text":"obrębie mięśnia sercowego osób starszych"}
   ]'::jsonb,
 'e',
 $E$**Amyloidoza miejscowa (narządowa)** tworzy **pojedynczy guz amyloidowy** w lokalizacji ponadprzeponowej – m.in. w **języku, tarczycy, płucu, oczodole** czy ścianie klatki piersiowej. Lokalizacja w języku ma znaczenie w praktyce stomatologicznej (makroglosja amyloidowa). Różni się to od amyloidozy wtórnej (nerki), starczej (serce) czy dializacyjnej (układ kostno-stawowy), które dają rozsiane, a nie guzowate złogi.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-wst-072', 'PAT-WST',
 'Stłuszczenie wątroby może być w obrębie zrazika zlokalizowane jako:',
 '[
     {"id":"a","text":"okołocentralne, okołowrotne lub rozsiane"},
     {"id":"b","text":"wyłącznie ściśle okołonaczyniowe"},
     {"id":"c","text":"jedynie podtorebkowe i brzeżne"},
     {"id":"d","text":"tylko w obrębie przewodów żółciowych"},
     {"id":"e","text":"wyłącznie wewnątrzjądrowe hepatocytów"}
   ]'::jsonb,
 'c',
 $E$Stłuszczenie wątroby może być zlokalizowane **okołocentralnie, okołowrotnie lub rozsiane (strefowe, ogniskowe)** – rozmieszczenie zależy od etiologii i lokalnych warunków metabolicznych oraz utlenowania. Ma znaczenie kliniczne, gdy obejmuje ponad połowę narządu. W obrazie makroskopowym wątroba jest wówczas powiększona i żółtawa, z zatarciem budowy zrazikowej.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-wst-073', 'PAT-WST',
 'Rozedma zastępcza (kompensacyjna) płuca to:',
 '[
     {"id":"a","text":"rozdęcie zdrowego miąższu w odpowiedzi na utratę części narządu, np. po usunięciu płata"},
     {"id":"b","text":"rozerwanie ścian pęcherzyków przy wtłoczeniu powietrza pod wysokim ciśnieniem"},
     {"id":"c","text":"samoistna obturacyjna rozedma górnych płatów u palaczy tytoniu"},
     {"id":"d","text":"rozdęcie miąższu za zwężeniem oskrzela przez guz lub ciało obce"},
     {"id":"e","text":"zanik prosty płuca związany z wiekiem podeszłym"}
   ]'::jsonb,
 'a',
 $E$**Rozedma zastępcza (kompensacyjna)** to zmiana **adaptacyjna zdrowego płuca**, które rozdyma się w odpowiedzi na **utratę struktury narządu** – np. po usunięciu płata lub całego płuca. Różni się od rozedmy śródmiąższowej (wtłoczenie powietrza pod ciśnieniem), starczej (zanik prosty), pierwotnej obturacyjnej (palacze) czy zatorowej (uwięzienie powietrza za przeszkodą). Jest mechanizmem wyrównawczym, nie pierwotnie destrukcyjnym.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-wst-074', 'PAT-WST',
 'Wole koloidowe guzkowe (struma colloides nodosa) charakteryzuje się przede wszystkim:',
 '[
     {"id":"a","text":"naciekiem limfocytarnym niszczącym pęcherzyki tarczycy"},
     {"id":"b","text":"nagromadzeniem koloidu w nierównomiernie powiększonych pęcherzykach tarczycy"},
     {"id":"c","text":"rozsianym utkaniem raka brodawkowatego tarczycy"},
     {"id":"d","text":"ziarniniakami z komórek olbrzymich wokół koloidu"},
     {"id":"e","text":"rozległą martwicą serowatą miąższu tarczycy"}
   ]'::jsonb,
 'b',
 $E$**Wole koloidowe guzkowe** cechuje **nagromadzenie koloidu** w nierównomiernie powiększonych pęcherzykach tarczycy, z wytworzeniem guzków o różnej wielkości; pęcherzyki są rozdęte, a nabłonek spłaszczony. Stan ten zwykle przebiega bez nadczynności (eutyreoza) i wiąże się m.in. z niedoborem jodu. Naciek limfocytarny jest typowy dla zapalenia Hashimoto, a martwica serowata czy ziarniniaki – dla zmian zapalnych swoistych.$E$,
 NULL, NULL, 'gen-2026-1', '38');

-- PRZELICZ LICZNIK PAT-WST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-WST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Klucz znów się rozjechał (`a5 b5 c4 d3 e2`) — to się robi powtarzalne, muszę zmienić sposób pisania na przyszłość. Na razie naprawiam: rozkład (3 swapy → `a4 b3 c4 d4 e4`), potem długości.

_[Claude used bash_tool]_

Stop — audyt długości pokazał coś gorszego niż długość: **071 może mieć błędną poprawną** (klucz `e` = serce, a amyloidoza miejscowa to język/tarczyca). To krytyczne. Sprawdzam **merytoryczną zgodność correct↔treść we wszystkich 19** — bo jeśli jedno się rozjechało, inne też mogły:

_[Claude used bash_tool]_

**Złapałem 3 błędy merytoryczne** — `correct` wskazywał złą odpowiedź (067: politropowy→serce zamiast „kilka narządów"; 071: amyloidoza miejscowa→serce zamiast języka; 072: stłuszczenie→podtorebkowe zamiast okołocentralnego). To skutek tego, że ustawiałem literę wg planu zamiast wg miejsca, gdzie wylądowała poprawna treść. **To najważniejsza naprawa** — błędna poprawna w aplikacji egzaminacyjnej jest nie do przyjęcia. Naprawiam correct + przebalansowuję:

_[Claude used bash_tool]_

Błędy merytoryczne naprawione — `067/071/072` teraz poprawne, klucz `4/4/4/4/3`, sekwencja False. Zostają długości (11 pozycji) — hurtowo:

_[Claude used bash_tool]_

Dwa dystraktory zabrakło o 1 znak — dociągam:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_WST_cz2_19q.sql**

_[Artifact: pat gen-2026-1 WST cz2 19q]_

Gotowe — **PAT-WST część 2/2, 19 pytań** (`pat-wst-056`…`074`). Tym samym **dział WST domknięty: +38 nowych** (36→74).

**Domknąłem braki z rozpiski:** pylica płuc (056–059: pył krzemowy, guzek krzemiczy, Caplan, czarno-białe płuca), torbiel włosowa/naskórkowa (060–062), wole koloidowe (074, z flagą). Plus wielotorbielowate nerki, wady rozwojowe (agenezja/aplazja/hypoplazja, politropowy/monotypowy), podział zwyrodnień, martwica woskowa, skrobiawica wątroby (Dissego), **amyloidoza miejscowa języka** (stomatologiczne).

**Więcej krótkich odpowiedzi** (1–2 słowa): 056 „krzemowy", 061 „gruczołów łojowych", 066 „agenezja", 069 „skrzepowej". Plus eponim (Caplan), winietki, kombinacje cyfr.

**Walidacja czysta:** klucz 4/4/4/4/3, poprawna nigdy najdłuższa, brak sekwencji, JSON OK, zero duplikatów.

---

Teraz **ważna szczera rzecz** — i większy problem niż dotąd:

W tej części **trzy pytania (067, 071, 072) miały błędną poprawną odpowiedź** — `correct` wskazywał dystraktor zamiast właściwej treści (np. amyloidoza miejscowa → klucz pokazywał „serce" zamiast „język"). Źródło: ustawiałem literę wg z góry zaplanowanego rozkładu, a poprawna treść lądowała przy pisaniu pod inną literą. **Złapałem to walidacją merytoryczną (correct ↔ wyjaśnienie) i naprawiłem**, ale to był realny, poważny błąd — w aplikacji egzaminacyjnej błędny klucz jest najgorszym możliwym defektem.

**Wniosek na przyszłość (zmieniam proces):** przestaję planować literę z góry. Zamiast tego piszę pytanie z poprawną treścią, ustawiam `correct` na **faktyczne** miejsce tej treści, a rozkład 4/4/4/4/X wyrównuję **dopiero na końcu** swapami treści + walidacją merytoryczną `correct↔wyjaśnienie` jako stałym punktem audytu. To eliminuje źródło tych błędów.

Dwa drobiazgi zostawione świadomie: 057/064 mają poprawną krótszą o 1–3 znaki (niezauważalne).

**WST zamknięte.** Następny **PAT-POST (Zmiany postępowe)** — rozdz. IV, plan ~28 nowych (chudszy dział). Lecę z tym samym, poprawionym rytmem?

## Human

tak jest, dystraktory mogą być bardziej skurwysyńskie, czyli różnić się z odpowiedzią poprawną o szczegół. to bedzie uczyc logiki. Ale to też nie musi byc wszedzie. Grunt, żeby te pytania uczyyły ludzi

## Assistant

Łapię — **dystraktory różniące się o jeden szczegół** (zasada „jeden niuans"): data, lokalizacja, kierunek relacji, typ komórki, jeden człon definicji. To uczy precyzji i logiki, bo student nie może iść na skróty. Wplotę je tam, gdzie pasują, nie wszędzie — różnorodność i wartość dydaktyczna ponad wszystko.

I stosuję **poprawiony proces** (correct = faktyczne miejsce poprawnej treści, nie plan; walidacja merytoryczna correct↔wyjaśnienie jako stały punkt).

**PAT-POST (Zmiany postępowe)** — rozdz. IV. Inspekcja:

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Mapa POST gotowa — mocno wymielone są definicje przerost/rozrost/metaplazja i rychłozrost. **Luki:** metaplazja (typy: jelitowa/płaskonabłonkowa/Barrett), anaplazja vs kataplazja, rozrost endometrium prosty/złożony z atypią (stan przedrakowy), rozrost stercza (NIE przedrakowy!), nadżerka szyjki/ectropion, ziarninowanie (budowa), patogeneza blaszki miażdżycowej. Czytam rozdział IV:

_[Claude used view]_

_[Claude used view]_

Mam komplet POST. Generuję **cz.1 — 14 pytań** (`pat-post-036`…`049`) nowym procesem (poprawną treść piszę, `correct` wskazuje jej faktyczne miejsce) + **skurwysyńskie dystraktory różniące się o jeden niuans** (anaplazja↔kataplazja, DHT↔testosteron, prosty↔złożony back-to-back, α1↔β):

**Claude created `pat_gen-2026-1_POST_cz1_14q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-POST (Zmiany postępowe)
-- CZĘŚĆ 1/2 — 14 nowych pytań (pat-post-036 … pat-post-049)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. IV (Kiczmer, Drozdzowska).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-14).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-POST max = 035) → start 036.
-- ROZPISKA Ćw. IV pokryta: ziarninowanie, rozrost endometrium, rozrost stercza, nadżerka szyjki, miażdżyca (cz.2).
-- DYSTRAKTORY: część celowo różni się od poprawnej o JEDEN niuans (anaplazja/kataplazja, DHT/testosteron,
--   rozrost prosty/złożony, receptory α1/β) — uczy precyzji i logiki.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja merytoryczna correct↔wyjaśnienie).
-- Walidacja: klucz ~równy, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów z 35 POST.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-POST', 'stoma-patologia', 'Zmiany postępowe', 3, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-post-036', 'PAT-POST',
 'Przełyk Barretta jest klasycznym przykładem metaplazji polegającej na zastąpieniu:',
 '[
     {"id":"a","text":"nabłonka gruczołowego żołądka nabłonkiem wielowarstwowym płaskim przełyku"},
     {"id":"b","text":"nabłonka wielowarstwowego płaskiego przełyku nabłonkiem gruczołowym typu żołądkowego"},
     {"id":"c","text":"nabłonka migawkowego oskrzeli nabłonkiem wielowarstwowym płaskim"},
     {"id":"d","text":"nabłonka przejściowego pęcherza nabłonkiem gruczołowym"},
     {"id":"e","text":"nabłonka jednowarstwowego walcowatego jelita nabłonkiem płaskim"}
   ]'::jsonb,
 'b',
 $E$**Przełyk Barretta** to metaplazja gruczołowa w dolnej części przełyku – **nabłonek wielowarstwowy płaski przełyku zostaje zastąpiony nabłonkiem gruczołowym typu żołądkowego** pod wpływem drażnienia kwasem żołądkowym, najczęściej na tle choroby refluksowej. Zwróć uwagę na kierunek przemiany: to płaski ustępuje gruczołowemu, a nie odwrotnie. Barrett jest istotny klinicznie, bo zwiększa ryzyko gruczolakoraka przełyku.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-post-037', 'PAT-POST',
 'Metaplazja płaskonabłonkowa nabłonka dróg oddechowych rozwija się typowo:',
 '[
     {"id":"a","text":"u przewlekłych palaczy tytoniu"},
     {"id":"b","text":"w przebiegu choroby refluksowej przełyku"},
     {"id":"c","text":"u kobiet w okresie okołomenopauzalnym"},
     {"id":"d","text":"w następstwie długotrwałej stymulacji estrogenami"},
     {"id":"e","text":"u mężczyzn po 50. roku życia"}
   ]'::jsonb,
 'a',
 $E$**Metaplazja płaskonabłonkowa** w drogach oddechowych rozwija się typowo **u przewlekłych palaczy tytoniu** – wielorzędowy nabłonek migawkowy zostaje zastąpiony bardziej odpornym nabłonkiem wielowarstwowym płaskim. Podobna metaplazja może dotyczyć pęcherza moczowego. Refluks i estrogeny wiążą się z innymi metaplazjami i rozrostami, a nie z drogami oddechowymi.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-post-038', 'PAT-POST',
 'Anaplazja to pojawienie się w tkance komórek:',
 '[
     {"id":"a","text":"przypominających tkankę macierzystą, lecz czynnościowo niezróżnicowanych"},
     {"id":"b","text":"nieprzypominających tkanki macierzystej, morfologicznie i czynnościowo niezróżnicowanych"},
     {"id":"c","text":"morfologicznie odmiennych, lecz dojrzałych i prawidłowo zróżnicowanych"},
     {"id":"d","text":"identycznych z macierzystymi, o zwiększonej liczbie i prawidłowej funkcji"},
     {"id":"e","text":"dojrzałych, lecz pochodzących z zupełnie innego listka zarodkowego"}
   ]'::jsonb,
 'b',
 $E$**Anaplazja** oznacza pojawienie się komórek **nieprzypominających tkanki macierzystej**, **morfologicznie i czynnościowo niezróżnicowanych** – cecha typowa dla nowotworów złośliwych. Uważaj na subtelną różnicę: w **kataplazji** komórki wciąż *przypominają* tkankę macierzystą, lecz są czynnościowo niezróżnicowane, a w **metaplazji** są odmienne, ale dojrzałe i zróżnicowane. Decyduje stopień zachowania podobieństwa i dojrzałości.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-post-039', 'PAT-POST',
 'Kataplazja różni się od anaplazji tym, że pojawiające się komórki:',
 '[
     {"id":"a","text":"przypominają tkankę macierzystą, choć są czynnościowo niezróżnicowane"},
     {"id":"b","text":"w ogóle nie przypominają tkanki macierzystej i są niezróżnicowane"},
     {"id":"c","text":"są w pełni dojrzałe i prawidłowo pełnią swoją funkcję"},
     {"id":"d","text":"należą do zupełnie innego, dojrzałego typu nabłonka"},
     {"id":"e","text":"wykazują wyłącznie zwiększoną liczbę bez zmian jakościowych"}
   ]'::jsonb,
 'a',
 $E$W **kataplazji** komórki **przypominają tkankę macierzystą**, lecz są **czynnościowo niezróżnicowane** – to właśnie zachowane podobieństwo morfologiczne odróżnia ją od **anaplazji**, w której komórki tkanki macierzystej w ogóle nie przypominają. Obie dotyczą zaburzeń różnicowania i dojrzewania, w przeciwieństwie do metaplazji, gdzie komórki są dojrzałe. Niuans tkwi w słowie „przypominają”.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-post-040', 'PAT-POST',
 'Pierwsza faza ziarninowania (3–5 dni) charakteryzuje się przede wszystkim:',
 '[
     {"id":"a","text":"zanikiem naczyń włosowatych i wytworzeniem dojrzałej blizny"},
     {"id":"b","text":"pączkowaniem naczyń włosowatych i produkcją włókien kolagenowych"},
     {"id":"c","text":"pojawieniem się granulocytów i monocytów oraz uprzątaniem mas martwiczych przez makrofagi"},
     {"id":"d","text":"obkurczaniem rany przez miofibroblasty i pełną epitelizacją"},
     {"id":"e","text":"nawarstwianiem komórek gruczołowych ułożonych plecami do siebie"}
   ]'::jsonb,
 'c',
 $E$**Faza I ziarninowania** (3–5 dni) to faza zapalna: w miejscu ubytku pojawia się skrzep, a następnie **granulocyty i monocyty**, po czym **makrofagi uprzątają (upłynniają) masy martwicze**. Dopiero w fazie II dochodzi do pączkowania naczyń i produkcji kolagenu, a w fazie III – do zaniku naczyń i wytworzenia blizny. Kolejność faz odzwierciedla przejście od zapalenia, przez angiogenezę, do bliznowacenia.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-post-041', 'PAT-POST',
 'Gojenie przez ziarninowanie (zrost wtórny), w odróżnieniu od rychłozrostu, dotyczy ran:',
 '[
     {"id":"a","text":"małych, czystych, o przylegających do siebie brzegach"},
     {"id":"b","text":"ciętych, zaopatrzonych chirurgicznie szwem"},
     {"id":"c","text":"rozległych lub zakażonych, z ubytkiem tkanki"},
     {"id":"d","text":"powierzchownych, nieprzekraczających błony podstawnej naskórka"},
     {"id":"e","text":"gojących się bez tworzenia jakiejkolwiek blizny"}
   ]'::jsonb,
 'c',
 $E$**Gojenie przez ziarninowanie (zrost wtórny)** dotyczy ran **rozległych lub zakażonych, z ubytkiem tkanki**, których brzegi nie przylegają. Wymaga intensywnego wrastania ziarniny od brzegów, obkurczania rany przez miofibroblasty i tworzenia rozległej blizny. **Rychłozrost (zrost pierwotny)** zachodzi natomiast w ranach małych, czystych, o zbliżonych brzegach (cięte, zszyte). Rozległość i czystość rany decydują o typie gojenia.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-post-042', 'PAT-POST',
 'Bezpośrednim mediatorem rozrostu gruczołu krokowego jest:',
 '[
     {"id":"a","text":"testosteron"},
     {"id":"b","text":"dihydrotestosteron"},
     {"id":"c","text":"estradiol"},
     {"id":"d","text":"progesteron"},
     {"id":"e","text":"kortyzol"}
   ]'::jsonb,
 'b',
 $E$Bezpośrednim mediatorem rozrostu stercza jest **dihydrotestosteron (DHT)**, syntetyzowany z **testosteronu** w komórkach gruczołu. To subtelna pułapka: choć androgenem wyjściowym jest testosteron, to dopiero jego pochodna DHT bezpośrednio stymuluje proliferację komórek gruczołowych. Rozrost ujawnia się u mężczyzn po 50. roku życia i utrudnia odpływ moczu.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-post-043', 'PAT-POST',
 'Które stwierdzenie dotyczące rozrostu gruczołowo-mięśniowego stercza jest PRAWDZIWE?',
 '[
     {"id":"a","text":"jest bezpośrednim stanem przedrakowym dla raka stercza"},
     {"id":"b","text":"nie jest stanem przedrakowym dla raka stercza"},
     {"id":"c","text":"zawsze przekształca się w raka w ciągu kilku lat"},
     {"id":"d","text":"dotyczy wyłącznie mężczyzn przed 30. rokiem życia"},
     {"id":"e","text":"jest skutkiem niedoboru androgenów w starszym wieku"}
   ]'::jsonb,
 'b',
 $E$**Rozrost gruczołowo-mięśniowy stercza NIE jest stanem przedrakowym** dla raka stercza – to częsta, łagodna zmiana związana z wiekiem (do 90% mężczyzn pod koniec 8. dekady). Wynika z **nadmiaru**, a nie niedoboru androgenów (mediatorem jest DHT), i prowadzi do podpęcherzowej przeszkody w odpływie moczu oraz wtórnego przerostu mięśniówki pęcherza. Brak związku z rakiem ma znaczenie kliniczne i diagnostyczne.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-post-044', 'PAT-POST',
 'Skurcz mięśniówki w okolicy szyi pęcherza i sterczowej części cewki, nasilający objawy rozrostu stercza, zależy od pobudzenia receptorów:',
 '[
     {"id":"a","text":"α1-adrenergicznych"},
     {"id":"b","text":"β2-adrenergicznych"},
     {"id":"c","text":"muskarynowych M3"},
     {"id":"d","text":"nikotynowych"},
     {"id":"e","text":"histaminowych H1"}
   ]'::jsonb,
 'a',
 $E$Objawy rozrostu stercza nasila skurcz mięśniówki gładkiej zależny od receptorów **α1-adrenergicznych** – stąd stosowanie α1-blokerów w leczeniu objawowym. Receptory β-adrenergiczne działają przeciwnie (rozkurcz), a receptory muskarynowe dotyczą wypieracza pęcherza. Komponent dynamiczny (skurcz mięśniówki) dokłada się do komponentu mechanicznego (masa rozrośniętego gruczołu).$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-post-045', 'PAT-POST',
 'Rozrost gruczołowy endometrium jest przede wszystkim wynikiem:',
 '[
     {"id":"a","text":"długotrwałej, niezrównoważonej stymulacji estrogenami"},
     {"id":"b","text":"przewlekłego niedoboru estrogenów po menopauzie"},
     {"id":"c","text":"nadmiaru progesteronu w fazie lutealnej cyklu"},
     {"id":"d","text":"bezpośredniego działania dihydrotestosteronu"},
     {"id":"e","text":"przewlekłego zakażenia wirusem HPV typu 16"}
   ]'::jsonb,
 'a',
 $E$Rozrost endometrium wynika z **długotrwałej stymulacji estrogenami** niezrównoważonej progesteronem – np. w guzach hormonalnie czynnych, przetrwałym pęcherzyku Graafa, leczeniu estrogenami czy otyłości (tkanka tłuszczowa przekształca prekursory steroidowe w estrogeny). Objawia się patologicznym krwawieniem, najczęściej okołomenopauzalnym. To estrogeny, nie ich niedobór, są czynnikiem napędzającym proliferację.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-post-046', 'PAT-POST',
 'Cechą mikroskopową rozrostu złożonego endometrium (w odróżnieniu od prostego) jest to, że gruczoły:',
 '[
     {"id":"a","text":"są zawsze rozdzielone obfitym podścieliskiem"},
     {"id":"b","text":"leżą gęsto „plecy w plecy”, niemal bez podścieliska między nimi"},
     {"id":"c","text":"zanikają, ustępując miejsca tkance tłuszczowej"},
     {"id":"d","text":"ulegają metaplazji płaskonabłonkowej na całej powierzchni"},
     {"id":"e","text":"są wyścielone nabłonkiem migawkowym wielorzędowym"}
   ]'::jsonb,
 'b',
 $E$W **rozroście złożonym** cewki gruczołowe leżą **gęsto „plecy w plecy” (back to back), niemal bez podścieliska** je rozdzielającego, z nawarstwianiem komórek i powiększeniem jąder – często z atypią. W **rozroście prostym** gruczoły, choć powiększone i różnokształtne, **pozostają rozdzielone podścieliskiem**. To właśnie zatarcie podścieliska jest kluczowym niuansem różnicującym oba typy i koreluje z ryzykiem nowotworzenia.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-post-047', 'PAT-POST',
 'Rozrost gruczołowy endometrium Z ATYPIĄ jest stanem przedrakowym dla:',
 '[
     {"id":"a","text":"raka trzonu macicy (endometrium)"},
     {"id":"b","text":"raka szyjki macicy"},
     {"id":"c","text":"raka jajnika"},
     {"id":"d","text":"raka sromu"},
     {"id":"e","text":"raka pochwy"}
   ]'::jsonb,
 'a',
 $E$**Rozrost gruczołowy endometrium z atypią** jest stanem przedrakowym dla **raka trzonu macicy (endometrium)** – ryzyko progresji sięga 20–50%, dlatego leczy się go zwykle chirurgicznie. Rozrost bez atypii niesie niewielkie ryzyko i bywa leczony farmakologicznie. Uwaga na lokalizację: dotyczy trzonu, a nie szyjki macicy, której rak ma inną etiologię (HPV).$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-post-048', 'PAT-POST',
 'Nadżerka gruczołowa szyjki macicy (ectropion) polega na tym, że:',
 '[
     {"id":"a","text":"nabłonek wielowarstwowy płaski tarczy szyjki zostaje zastąpiony nabłonkiem gruczołowym kanału"},
     {"id":"b","text":"nabłonek gruczołowy kanału zostaje zastąpiony nabłonkiem wielowarstwowym płaskim tarczy"},
     {"id":"c","text":"cała tarcza szyjki ulega martwicy serowatej z owrzodzeniem"},
     {"id":"d","text":"nabłonek tarczy szyjki ulega rogowaceniu i złuszczaniu"},
     {"id":"e","text":"w tarczy szyjki pojawiają się ogniska raka płaskonabłonkowego"}
   ]'::jsonb,
 'a',
 $E$**Ectropion (nadżerka gruczołowa)** to zastąpienie **nabłonka wielowarstwowego płaskiego** tarczy szyjki **nabłonkiem gruczołowym kanału** – makroskopowo daje czerwoną obwódkę wokół ujścia zewnętrznego, a w istocie jest przykładem metaplazji. Gojenie (epidermizacja) przywraca nabłonek płaski, pozostawiając torbielki Nabotha. Kierunek przemiany jest tu odwrotny niż w przełyku Barretta.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-post-049', 'PAT-POST',
 'Które stwierdzenia o nadżerce gruczołowej szyjki macicy są PRAWDZIWE?
1. jest w istocie przykładem metaplazji nabłonków
2. nie jest stanem przedrakowym dla raka szyjki macicy
3. po wygojeniu (epidermizacji) mogą pozostać torbielki Nabotha
4. jest bezpośrednim stanem przedrakowym dla raka płaskonabłonkowego szyjki',
 '[
     {"id":"a","text":"tylko 1 i 4"},
     {"id":"b","text":"tylko 2 i 3"},
     {"id":"c","text":"1, 2 i 3"},
     {"id":"d","text":"tylko 3 i 4"},
     {"id":"e","text":"wszystkie cztery"}
   ]'::jsonb,
 'c',
 $E$Prawdziwe są stwierdzenia **1, 2 i 3**: ectropion jest przykładem metaplazji nabłonków (1), **nie jest** stanem przedrakowym raka szyjki (2), a po epidermizacji mogą pozostać torbielki Nabotha (3). Fałszywe jest **4** – wprost zaprzecza stwierdzeniu 2, gdyż nadżerka gruczołowa nie stanowi stanu przedrakowego. To częsta pułapka, bo „nadżerka” brzmi groźnie, a jest zmianą łagodną.$E$,
 NULL, NULL, 'gen-2026-1', '14');

-- PRZELICZ LICZNIK PAT-POST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-POST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Świetnie — **sanity merytoryczny czysty: wszystkie 14 `correct`↔wyjaśnienie zgodne** (nowy proces zadziałał, zero błędnych poprawnych). Ale rozkład wyszedł `a6 b5 c3` (d, e w ogóle nie wypadły — poprawna treść lgnie do pierwszych opcji). Przebalansowuję swapami do `a3 b3 c3 d3 e2`, usuwam nawias 047, potem długości:

_[Claude used bash_tool]_

Klucz `a3 b3 c3 d3 e2` ✓, nawias usunięty ✓. Długości (9 pozycji) — hurtowo:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_POST_cz1_14q.sql**

_[Artifact: pat gen-2026-1 POST cz1 14q]_

Gotowe — **PAT-POST część 1/2, 14 pytań** (`pat-post-036`…`049`).

**Najważniejsze:** nowy proces zadziałał — **zero błędów merytorycznych**. Wszystkie 14 `correct`↔wyjaśnienie zgodne od pierwszego strzału (poprawną treść piszę i `correct` wskazuje jej faktyczne miejsce, zamiast planować literę z góry). Tylko rozkład (`a6 b5 c3` → `a3 b3 c3 d3 e2`) i długości wymagały mechanicznej naprawy swapami — bezpiecznymi, bo nie ruszają relacji correct↔treść.

**Skurwysyńskie dystraktory o jeden niuans** (Twój patent):
- **038/039** anaplazja vs kataplazja — różnią się jednym słowem („nie/przypominają tkankę macierzystą")
- **042** dihydrotestosteron vs testosteron (mediator bezpośredni vs wyjściowy)
- **046** rozrost złożony („plecy w plecy", bez podścieliska) vs prosty (rozdzielone podścieliskiem)
- **036/048** Barrett vs ectropion — **odwrotny kierunek** metaplazji (płaski→gruczołowy vs gruczołowy→płaski)
- **044** receptory α1 vs β2

**Materiał (rozpiska Ćw. IV):** metaplazja (Barrett, płaskonabłonkowa palaczy), anaplazja/kataplazja, ziarninowanie (fazy), rozrost stercza (DHT, **NIE przedrakowy**, α1), rozrost endometrium (estrogeny, prosty/złożony, **z atypią = przedrakowy raka trzonu**), nadżerka szyjki/ectropion (**NIE przedrakowy**, Nabotha).

**Walidacja czysta:** klucz 3/3/3/3/2, poprawna nigdy najdłuższa, brak sekwencji, JSON OK.

Lecę z **POST cz.2** (`pat-post-050`…`063`) — patogeneza blaszki miażdżycowej (komórki piankowate, dysfunkcja śródbłonka, rdzeń kaszowaty, neowaskularyzacja, przepływ turbulentny), kłykciny (HPV 6/11, koilocyty), regeneracja vs naprawa, przerost mięśniówki pęcherza, metaplazja jelitowa żołądka, gojenie miąższu przez włóknienie. Dawać?

## Human

jest ok. pamietamy o najwazniejszym - zeby nie przekraczac programu od katedry i imitowac strukture pytan od katedry :D

Lecimy kolejne, wyglada dobrze. Jak dajesz np wymienianki liczbowe, to nie musisz pisać że "tylko" coś i coś, jeśli jest ich więcej niż 1, tylko dajesz numerki. i możesz sporo tych numerków mieszać

## Assistant

Zapamiętane — dwie żelazne rzeczy:
1. **Nie przekraczać programu katedry** + imitować strukturę pytań egzaminacyjnych (trzymam się ściśle skryptu + rozpiski, zero materiału z zewnątrz).
2. **Wymienianki liczbowe = czyste numerki** (`1, 3, 5`), bez „tylko" / „wszystkie" — dokładnie jak w bazie katedry (triada Virchowa: `1, 3, 7`). I więcej mieszania kombinacji.

Lecę z **POST cz.2**. Doczytam ogon miażdżycy (powikłania blaszki), żeby nie wyjść poza skrypt:

_[Claude used view]_

Mam pełną miażdżycę (piankowate makrofagi, czapeczka kolagenowa nad rdzeniem martwiczo-lipidowym, powikłania). Generuję **POST cz.2 — 14 pytań** (`pat-post-050`…`063`), kombinacje cyfr **czystymi numerkami**, nowy proces:

**Claude created `pat_gen-2026-1_POST_cz2_14q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-POST (Zmiany postępowe)
-- CZĘŚĆ 2/2 — 14 nowych pytań (pat-post-050 … pat-post-063)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. IV (Kiczmer, Drozdzowska).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (15-28, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 049) → start 050.
-- Domyka rozpiskę Ćw. IV: miażdżyca (patogeneza, budowa blaszki, powikłania).
-- KOMBINACJE CYFR: czyste numerki (np. "1, 3, 5"), bez "tylko"/"wszystkie" — jak u katedry.
-- Dystraktory częściowo o jeden niuans (regeneracja/naprawa, hiperortokeratoza/parakeratoza).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- Walidacja: klucz ~równy, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-POST', 'stoma-patologia', 'Zmiany postępowe', 3, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-post-050', 'PAT-POST',
 'Miażdżyca dotyczy typowo:',
 '[
     {"id":"a","text":"tętnic średniego i dużego kalibru, jak aorta i jej odgałęzienia"},
     {"id":"b","text":"wyłącznie naczyń włosowatych narządów miąższowych"},
     {"id":"c","text":"drobnych żył kończyn dolnych i splotów żylnych"},
     {"id":"d","text":"naczyń chłonnych i węzłów chłonnych krezki"},
     {"id":"e","text":"zatok żylnych opony twardej mózgu"}
   ]'::jsonb,
 'a',
 $E$Miażdżyca to choroba **tętnic średniego i dużego kalibru** – dotyczy aorty i jej odgałęzień (aorta brzuszna i piersiowa, tętnice biodrowe, wieńcowe, szyjne, koło tętnicze mózgu, tętnice kończyn). Naczynia żylne, włosowate i chłonne nie mają budowy umożliwiającej tworzenie blaszki. U różnych osób zajęcie może być jedno- lub wielonaczyniowe.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-post-051', 'PAT-POST',
 'Komórki piankowate (foam cells) w blaszce miażdżycowej powstają z:',
 '[
     {"id":"a","text":"fibroblastów produkujących nadmiar kolagenu"},
     {"id":"b","text":"makrofagów przeładowanych pochłoniętymi lipoproteinami"},
     {"id":"c","text":"komórek śródbłonka złuszczonych do światła naczynia"},
     {"id":"d","text":"limfocytów T naciekających przydankę tętnicy"},
     {"id":"e","text":"płytek krwi agregujących na powierzchni blaszki"}
   ]'::jsonb,
 'b',
 $E$**Komórki piankowate** powstają z **makrofagów przeładowanych pochłoniętymi lipoproteinami** – po nadmiernym nagromadzeniu lipidów makrofagi obumierają, a ich zawartość współtworzy rdzeń blaszki. Fibroblasty, śródbłonek, limfocyty i płytki uczestniczą w patogenezie, ale to obładowane lipidami makrofagi dają charakterystyczny „piankowaty” wygląd cytoplazmy. Są kluczowym elementem mikroskopowym blaszki.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-post-052', 'PAT-POST',
 'Podstawą patogenezy miażdżycy, zapoczątkowującą cały proces, jest:',
 '[
     {"id":"a","text":"pierwotne uwapnienie błony środkowej tętnicy"},
     {"id":"b","text":"przerost mięśniówki gładkiej przydanki naczynia"},
     {"id":"c","text":"zaburzenie czynności (dysfunkcja) śródbłonka naczyniowego"},
     {"id":"d","text":"wrodzony brak błony sprężystej wewnętrznej"},
     {"id":"e","text":"zakrzep żylny w naczyniach odżywczych ściany"}
   ]'::jsonb,
 'c',
 $E$Podstawą patogenezy miażdżycy jest **dysfunkcja śródbłonka** – wywołana zaburzeniami lipidowymi i czynnikami ryzyka, zwiększa przepuszczalność ściany, adhezję komórek odpornościowych i agregację płytek. To ona umożliwia odkładanie lipoprotein, naciek zapalny i proliferację mięśniówki. Uwapnienie i zakrzepy pojawiają się później, jako następstwa, a nie przyczyna procesu.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-post-053', 'PAT-POST',
 'Dojrzała blaszka miażdżycowa w obrazie mikroskopowym zbudowana jest z:',
 '[
     {"id":"a","text":"włóknistej czapeczki kolagenowej pokrywającej martwiczo-lipidowy rdzeń"},
     {"id":"b","text":"jednolitej masy złogów amyloidu w błonie wewnętrznej"},
     {"id":"c","text":"ziarniniaków z komórek nabłonkowatych i olbrzymich"},
     {"id":"d","text":"warstwowo ułożonego włóknika z płytkami i erytrocytami"},
     {"id":"e","text":"cieni komórek tłuszczowych z mydłami wapniowymi"}
   ]'::jsonb,
 'a',
 $E$Dojrzała blaszka miażdżycowa ma **włóknistą czapeczkę kolagenową** pokrywającą **martwiczo-lipidowy rdzeń** złożony z mas kaszowatych (peroksydowane lipidy, cholesterol, piankowate makrofagi). Towarzyszą jej włókna kolagenowe i sprężyste oraz ciała tłuszczowe śród- i zewnątrzkomórkowe. Pęknięcie czapeczki odsłania rdzeń i wyzwala zakrzepicę – mechanizm ostrych incydentów naczyniowych.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-post-054', 'PAT-POST',
 'Do najszybszej progresji zmian miażdżycowych dochodzi w miejscach, gdzie przepływ krwi jest:',
 '[
     {"id":"a","text":"laminarny i równomierny"},
     {"id":"b","text":"turbulentny (zaburzony)"},
     {"id":"c","text":"całkowicie zatrzymany"},
     {"id":"d","text":"wsteczny i pulsacyjny"},
     {"id":"e","text":"wolny i jednostajny"}
   ]'::jsonb,
 'b',
 $E$Zmiany miażdżycowe postępują najszybciej tam, gdzie przepływ jest **turbulentny (zaburzony)** – np. w rozwidleniach i zakrętach tętnic, gdzie siły ścinające uszkadzają śródbłonek. Przepływ laminarny działa ochronnie na śródbłonek. To tłumaczy predylekcję blaszek do rozgałęzień aorty i tętnic szyjnych.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-post-055', 'PAT-POST',
 'Wskaż zestaw obejmujący wyłącznie KONSEKWENCJE miażdżycy:
1. niedokrwienie tkanek z zanikiem lub zawałem
2. tętniak na tle miażdżycowym, np. aorty brzusznej
3. zakrzepy tętnicze będące źródłem zatorów
4. przekrwienie bierne wątroby typu muszkatołowego
5. uogólniony obrzęk limfatyczny kończyn',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"2, 3, 5"},
     {"id":"c","text":"1, 2, 3"},
     {"id":"d","text":"3, 4, 5"},
     {"id":"e","text":"1, 4, 5"}
   ]'::jsonb,
 'c',
 $E$Konsekwencjami miażdżycy są: **niedokrwienie z zanikiem lub zawałem** (1), **tętniaki** na tle miażdżycowym, np. aorty brzusznej (2) oraz **zakrzepy tętnicze** dające zatory w nerce czy śledzionie (3). Przekrwienie bierne wątroby (4) wynika z niewydolności prawokomorowej, a obrzęk limfatyczny (5) z zaburzeń odpływu chłonki – żadne z nich nie jest następstwem miażdżycy.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-post-056', 'PAT-POST',
 'Pęknięcie lub uszkodzenie śródbłonka pokrywającego blaszkę miażdżycową prowadzi bezpośrednio do:',
 '[
     {"id":"a","text":"cofnięcia się i całkowitego zaniku blaszki"},
     {"id":"b","text":"przekształcenia blaszki w prawidłową ścianę tętnicy"},
     {"id":"c","text":"odsłonięcia rdzenia i powstania zakrzepu na blaszce"},
     {"id":"d","text":"metaplazji śródbłonka w nabłonek gruczołowy"},
     {"id":"e","text":"powstania rozległej martwicy serowatej ściany"}
   ]'::jsonb,
 'c',
 $E$Uszkodzenie śródbłonka nad blaszką **odsłania jej materiał (rdzeń)**, który w kontakcie z krwią aktywuje mechanizmy hemostazy i prowadzi do **powstania zakrzepu** na blaszce. To kluczowy mechanizm ostrych zespołów wieńcowych i udarów. Blaszka nie cofa się ani nie przekształca w prawidłową ścianę – przeciwnie, zakrzep może gwałtownie zamknąć światło naczynia.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-post-057', 'PAT-POST',
 'Podłożem rozrostu nabłonka w kłykcinach kończystych jest zakażenie wirusem:',
 '[
     {"id":"a","text":"HPV, najczęściej typami 6 i 11"},
     {"id":"b","text":"HPV, najczęściej typami 16 i 18"},
     {"id":"c","text":"opryszczki HSV typu 2"},
     {"id":"d","text":"cytomegalii (CMV)"},
     {"id":"e","text":"Epsteina-Barr (EBV)"}
   ]'::jsonb,
 'a',
 $E$Kłykciny kończyste to łagodny brodawkowaty rozrost nabłonka wywołany **HPV, najczęściej typami 6 i 11** (niskoonkogenne) – przenoszony głównie drogą płciową. Typy 16 i 18 są wysokoonkogenne i wiążą się z rakiem szyjki macicy, nie z kłykcinami. To częsta pułapka: te same wirusy, inne typy o odmiennym potencjale onkogennym.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-post-058', 'PAT-POST',
 'Koilocyt, charakterystyczny dla zakażenia HPV, to komórka nabłonka, w której:',
 '[
     {"id":"a","text":"jądro o pomarszczonej błonie (rodzynkowate) otacza jasna, przejaśniona cytoplazma"},
     {"id":"b","text":"jądro jest powiększone, hiperchromatyczne i centralnie położone, bez przejaśnienia"},
     {"id":"c","text":"cytoplazma wypełniona jest dużą kroplą tłuszczu spychającą jądro na obwód"},
     {"id":"d","text":"widoczne są wewnątrzjądrowe wtręty wirusa pod mikroskopem świetlnym"},
     {"id":"e","text":"jądro uległo całkowitej kariolizie z zanikiem barwliwości"}
   ]'::jsonb,
 'a',
 $E$**Koilocyt** to komórka pośrednio świadcząca o infekcji HPV: ma **jądro o pomarszczonej błonie jądrowej przypominające rodzynkę**, otoczone **jasną, przejaśnioną cytoplazmą**. Sam wirus nie jest widoczny w mikroskopie świetlnym – rozpoznajemy go po tych zmianach cytopatycznych. Koilocytoza jest klasycznym wykładnikiem zakażenia HPV w nabłonku.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-post-059', 'PAT-POST',
 'Czym różni się hiperortokeratoza od parakeratozy?',
 '[
     {"id":"a","text":"hiperortokeratoza to nadmierne, ale pełne rogowacenie, a parakeratoza to rogowacenie niepełne"},
     {"id":"b","text":"hiperortokeratoza to rogowacenie niepełne, a parakeratoza to rogowacenie pełne i nadmierne"},
     {"id":"c","text":"obie oznaczają całkowity brak warstwy rogowej naskórka"},
     {"id":"d","text":"hiperortokeratoza dotyczy tylko błon śluzowych, a parakeratoza tylko skóry"},
     {"id":"e","text":"obie są synonimami opisującymi to samo zjawisko rogowacenia"}
   ]'::jsonb,
 'a',
 $E$**Hiperortokeratoza** to **nadmierne, ale pełne (prawidłowe) rogowacenie** – warstwa rogowa jest pogrubiała, lecz bezjądrzasta. **Parakeratoza** to **rogowacenie niepełne**, w którym w warstwie rogowej zachowane są resztkowe jądra komórkowe. Oba zaburzenia widać na powierzchni nabłonka m.in. w kłykcinach. Niuans tkwi w słowie „pełne” kontra „niepełne”.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-post-060', 'PAT-POST',
 'Czym różni się odrost (regeneratio) od naprawy (reparatio)?',
 '[
     {"id":"a","text":"odrost to zupełny powrót tkanki do stanu wyjściowego, a naprawa to wypełnienie ubytku ziarniną i blizną"},
     {"id":"b","text":"odrost prowadzi do powstania blizny, a naprawa odtwarza pierwotną budowę i funkcję"},
     {"id":"c","text":"oba procesy zawsze kończą się rozległym bliznowaceniem narządu"},
     {"id":"d","text":"odrost dotyczy tylko tkanki łącznej, a naprawa wyłącznie nabłonka"},
     {"id":"e","text":"oba oznaczają to samo i są stosowane zamiennie"}
   ]'::jsonb,
 'a',
 $E$**Odrost (regeneratio)** to **zupełny powrót tkanki do stanu wyjściowego** pod względem budowy i funkcji – możliwy w tkankach o dużej zdolności odnowy (nabłonek jelita, fragment wątroby). **Naprawa (reparatio)** zachodzi, gdy tkanka ma małą zdolność odnowy lub jest jej pozbawiona – ubytek wypełnia młoda tkanka łączna (ziarnina), tworząc **bliznę**. Kierunek różnicy: regeneracja odtwarza, naprawa zastępuje.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-post-061', 'PAT-POST',
 'Uszkodzenia narządów miąższowych (np. wątroby w przewlekłym procesie) goją się typowo przez:',
 '[
     {"id":"a","text":"włóknienie z odkładaniem kolagenu"},
     {"id":"b","text":"pełną regenerację bez śladu"},
     {"id":"c","text":"metaplazję płaskonabłonkową"},
     {"id":"d","text":"rychłozrost pierwotny"},
     {"id":"e","text":"rozrost gruczołowy"}
   ]'::jsonb,
 'a',
 $E$Uszkodzenia narządów miąższowych goją się typowo przez **włóknienie** – odkładanie kolagenu w obrębie uszkodzenia. W przewlekłym uszkodzeniu z długotrwałą reakcją zapalną włóknienie może upośledzić czynność narządu (np. marskość wątroby). Pełna regeneracja jest możliwa tylko przy niewielkich uszkodzeniach tkanek o dużej zdolności odnowy.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-post-062', 'PAT-POST',
 'Przerost mięśniówki ściany pęcherza moczowego u starszego mężczyzny jest najczęściej wtórny do:',
 '[
     {"id":"a","text":"podpęcherzowej przeszkody w odpływie moczu wskutek rozrostu stercza"},
     {"id":"b","text":"przewlekłego zapalenia błony śluzowej pęcherza"},
     {"id":"c","text":"metaplazji gruczołowej nabłonka przejściowego"},
     {"id":"d","text":"długotrwałej stymulacji estrogenami tkanki mięśniowej"},
     {"id":"e","text":"zaniku mięśniówki z bezczynności narządu"}
   ]'::jsonb,
 'a',
 $E$Przerost mięśniówki pęcherza jest następstwem **podpęcherzowej przeszkody w odpływie moczu**, jaką stanowi **rozrośnięty gruczoł krokowy** – mięsień wypieracza pracuje przeciw oporowi i powiększa objętość swoich komórek (przerost roboczy). To klasyczny przykład przerostu wyrównawczego czynnościowego. Mechanizm łączy rozrost stercza z wtórnymi zmianami w pęcherzu.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-post-063', 'PAT-POST',
 'Wskaż zestaw obejmujący wyłącznie PRAWDZIWE stwierdzenia o metaplazji:
1. polega na zastąpieniu jednego dojrzałego nabłonka innym dojrzałym nabłonkiem
2. przykładem jest metaplazja jelitowa w błonie śluzowej żołądka
3. przykładem jest przełyk Barretta na tle choroby refluksowej
4. oznacza pojawienie się komórek niezróżnicowanych, nieprzypominających tkanki macierzystej',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 4"},
     {"id":"d","text":"1, 3, 4"},
     {"id":"e","text":"1, 4"}
   ]'::jsonb,
 'a',
 $E$Prawdziwe są stwierdzenia **1, 2 i 3**: metaplazja to zastąpienie jednego **dojrzałego** nabłonka innym dojrzałym (1), czego przykładami są metaplazja jelitowa w żołądku (2) i przełyk Barretta na tle refluksu (3). Fałszywe jest **4** – opis komórek niezróżnicowanych, nieprzypominających tkanki macierzystej, dotyczy **anaplazji**, a nie metaplazji. To pułapka różnicująca zaburzenia dojrzewania.$E$,
 NULL, NULL, 'gen-2026-1', '28');

-- PRZELICZ LICZNIK PAT-POST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-POST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **czysty znów — wszystkie 14 correct↔wyjaśnienie OK**. Klucz `a9 b2 c3` (a dominuje — przebalansowuję do `a3 b3 c3 d3 e2`), 3 nawiasy do zdjęcia:

_[Claude used bash_tool]_

Klucz `a3 b3 c3 d3 e2` ✓, nawiasy zdjęte ✓. Długości (9 pozycji) — hurtowo, finalizuję:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_POST_cz2_14q.sql**

_[Artifact: pat gen-2026-1 POST cz2 14q]_

Gotowe — **PAT-POST część 2/2, 14 pytań** (`pat-post-050`…`063`). **Dział POST domknięty: +28 nowych** (35→63).

**Twój feedback wdrożony:**
- **Kombinacje cyfr czystymi numerkami** — `1, 2, 3` / `2, 3, 5` bez „tylko"/„wszystkie" (055, 063), dokładnie jak katedra. Pomieszane zestawy.
- **Nie przekraczam programu** — wszystko z rozdz. IV skryptu, zero materiału z zewnątrz.
- **Dystraktory o jeden niuans:** HPV 6/11 vs 16/18 (057 — te same wirusy, inny potencjał), hiperortokeratoza vs parakeratoza („pełne" vs „niepełne"), regeneracja vs naprawa (odtwarza vs zastępuje blizną).

**Materiał (domyka miażdżycę z rozpiski):** lokalizacja, komórki piankowate, dysfunkcja śródbłonka, budowa blaszki (czapeczka + rdzeń), przepływ turbulentny, konsekwencje, pęknięcie→zakrzep + kłykciny (HPV, koilocyt) i gojenie (włóknienie miąższu, przerost pęcherza wtórny do stercza).

**Nowy proces się ustabilizował:** w **obu częściach POST zero błędów merytorycznych** (correct↔wyjaśnienie zgodne od pierwszego strzału). Tylko rozkład i długości wymagały mechanicznej naprawy — bezpiecznej.

---

**Stan ogólny postępu:**

| Dział | Nowych | Baza była → jest |
|---|---|---|
| PAT-KRA | +40 | 51 → 91 |
| PAT-WST | +38 | 36 → 74 |
| PAT-POST | +28 | 35 → 63 |
| **Razem dotąd** | **+106** | |

Zostają: **PRZED** (~32), **NABL** (~45), **NIEN** (~45), **ZAP** (~50).

Następny **PAT-PRZED (Zmiany i stany przednowotworowe + charakterystyka ogólna nowotworów)** — rozdz. V. Rozpiska Ćw.: leukoplakia, dysplazja szyjki (CIN), gruczolak jelita, znamię barwnikowe + ogólna onkologia. Lecę?

## Human

lecisz. pamiętaj o tym, że moga byc też pytania, ze odpowiedzi moga byc a) cos b) cos c) cos d) a i b e) wszystkie poprawne etc etc. to fajne pole do popisu jesli chodzi o dystraktory i nauke. np. b moze byc zle (a wydaje się dobrze) i wywala wszystko XD

## Assistant

Świetny pomysł — i kluczowe: **te pytania nie tasują się** (skrypt wstrzymuje tasowanie przy odpowiedziach literowych), więc opcje `d) a i b` / `e) wszystkie prawidłowe` działają w 100%. To pole do popisu: jedna z a/b/c subtelnie zła → „wszystkie" i „a i b" wywalają się jak miny. W tych pytaniach mogę nawet w wyjaśnieniu odwołać się do liter (bo stałe). Wplotę je w PRZED.

**PAT-PRZED (Zmiany i stany przednowotworowe + charakterystyka ogólna nowotworów)** — rozdz. V. Inspekcja:

_[Claude used bash_tool]_

Bogaty materiał — i **leukoplakia jest stomatologiczna** (jama ustna). Rozpiska Ćw. V pokryta w skrypcie + charakterystyka ogólna nowotworów. Wyciągam istniejące 23 i czytam:

_[Claude used bash_tool]_

Mapa PRZED gotowa. Luki: charakterystyka ogólna nowotworów (nazewnictwo carcinoma/sarcoma, łagodny vs złośliwy, drogi przerzutów, wyjątki), CIN stopnie (CIN1/2/3, LSIL/HSIL), znamiona (brzeżne/złożone/skórne), gruczolak→gruczolakorak/FAP. Czytam charakterystykę ogólną + CIN + znamię:

_[Claude used view]_

Mam pełną ogólną onkologię (łagodny/złośliwy, drogi przerzutów, grading/staging, miejscowo złośliwe ze **szkliwiakiem i guzem ślinianki** — stomatologiczne, nazewnictwo, mutageny). Generuję **cz.1 — 16 pytań** (`pat-przed-024`…`039`) z formatem `d) a i b` / `e) wszystkie` jako polem do pułapek:

**Claude created `pat_gen-2026-1_PRZED_cz1_16q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-PRZED (Zmiany i stany przednowotworowe + charakterystyka ogólna nowotworów)
-- CZĘŚĆ 1/2 — 16 nowych pytań (pat-przed-024 … pat-przed-039)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. V (Drozdzowska) — charakterystyka ogólna nowotworów.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-16).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-PRZED max = 023) → start 024.
-- FORMAT LITEROWY: część pytań ma opcje "d) a i b prawidłowe" / "e) wszystkie prawidłowe"
--   (platforma KNNP wstrzymuje tasowanie takich pytań — opcje literowe są bezpieczne; w wyjaśnieniach
--    tych pytań można odwoływać się do liter, bo są stałe). Pułapka: jedno stwierdzenie subtelnie błędne.
-- KOMBINACJE CYFR: czyste numerki. Dystraktory częściowo o jeden niuans.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- Walidacja: klucz ~równy, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów z 23 PRZED.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-PRZED', 'stoma-patologia', 'Zmiany i stany przednowotworowe', 4, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-przed-024', 'PAT-PRZED',
 'Które stwierdzenie dotyczące pojęcia „guz” jest prawdziwe?',
 '[
     {"id":"a","text":"guz jest dokładnym synonimem nowotworu złośliwego"},
     {"id":"b","text":"guz to pojęcie kliniczne, które może być nowotworowe lub nienowotworowe"},
     {"id":"c","text":"każdy guz wymaga natychmiastowej chemioterapii"},
     {"id":"d","text":"guzem nazywamy wyłącznie zmiany dające przerzuty"},
     {"id":"e","text":"guz zawsze wywodzi się z tkanki nabłonkowej"}
   ]'::jsonb,
 'b',
 $E$**Guz (tumor)** to **pojęcie kliniczne** oznaczające patologiczną strukturę w tkance – może mieć charakter **nowotworowy (łagodny lub złośliwy) albo nienowotworowy** (torbiel, guz zapalny, ognisko krwotoczne, krwiak). Dlatego guz NIE jest synonimem nowotworu. Rozróżnienie to ma podstawowe znaczenie kliniczne: nie każda wyczuwalna zmiana jest nowotworem.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-przed-025', 'PAT-PRZED',
 'Nowotwory mogą wywodzić się z niemal każdej komórki organizmu, Z WYJĄTKIEM:
1. soczewki oka
2. dojrzałych neuronów
3. kardiomiocytów
4. komórek nabłonka jelitowego
5. komórek szpiku kostnego',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 4, 5"},
     {"id":"c","text":"2, 3, 4"},
     {"id":"d","text":"3, 4, 5"},
     {"id":"e","text":"1, 2, 5"}
   ]'::jsonb,
 'a',
 $E$Nowotwory mogą powstać z niemal każdej komórki, **z wyjątkiem komórek, które utraciły zdolność podziału: soczewki oka (1), dojrzałych neuronów (2) i kardiomiocytów (3)**. Nabłonek jelitowy (4) i komórki szpiku (5) są wręcz bardzo aktywne podziałowo i często dają początek nowotworom (raki jelita, białaczki). Zdolność do proliferacji jest warunkiem koniecznym nowotworzenia.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-przed-026', 'PAT-PRZED',
 'Dwiema podstawowymi i najważniejszymi cechami odróżniającymi nowotwory złośliwe od łagodnych są:',
 '[
     {"id":"a","text":"zdolność do naciekania otaczających tkanek"},
     {"id":"b","text":"zdolność do dawania przerzutów odległych"},
     {"id":"c","text":"obecność dobrze wykształconej torebki łącznotkankowej"},
     {"id":"d","text":"prawidłowe odpowiedzi a i b"},
     {"id":"e","text":"wszystkie powyższe odpowiedzi prawidłowe"}
   ]'::jsonb,
 'd',
 $E$Dwie podstawowe cechy nowotworów złośliwych to **naciekanie (a)** i **dawanie przerzutów (b)** – oba nie występują w nowotworach łagodnych, dlatego prawidłowa jest odpowiedź łącząca a i b. Stwierdzenie **c jest fałszywe** – to właśnie nowotwory **łagodne** bywają otorebkowane, a złośliwe są pozbawione torebki. Dlatego odpowiedź „wszystkie” odpada: obecność torebki przeczy złośliwości.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-przed-027', 'PAT-PRZED',
 'Które cechy są typowe dla nowotworu ŁAGODNEGO?',
 '[
     {"id":"a","text":"guz otorebkowany lub dobrze odgraniczony"},
     {"id":"b","text":"wzrost raczej wolny, o charakterze rozprężającym"},
     {"id":"c","text":"obecność licznych przerzutów odległych"},
     {"id":"d","text":"prawidłowe odpowiedzi a i b"},
     {"id":"e","text":"wszystkie powyższe odpowiedzi prawidłowe"}
   ]'::jsonb,
 'd',
 $E$Nowotwory łagodne są **otorebkowane lub dobrze odgraniczone (a)** i rosną **wolno, rozprężająco (b)**, uciskając, lecz nie naciekając otoczenia. Stwierdzenie **c jest fałszywe** – przerzuty są cechą nowotworów **złośliwych**, nigdy łagodnych. Dlatego prawidłowa jest kombinacja a i b, a nie „wszystkie”. Mikroskopowo nowotwory łagodne dobrze przypominają tkankę macierzystą.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-przed-028', 'PAT-PRZED',
 'Cechą obrazu mikroskopowego nowotworu ZŁOŚLIWEGO jest to, że jego komórki:',
 '[
     {"id":"a","text":"dobrze przypominają tkankę, z której się wywodzą"},
     {"id":"b","text":"słabo przypominają tkankę, z której się wywodzą"},
     {"id":"c","text":"są zawsze otoczone wyraźną torebką łącznotkankową"},
     {"id":"d","text":"nie wykazują żadnej aktywności podziałowej"},
     {"id":"e","text":"są identyczne z prawidłowymi komórkami macierzystymi"}
   ]'::jsonb,
 'b',
 $E$Komórki nowotworu **złośliwego słabo przypominają tkankę macierzystą** – wykazują atypię, większe i hiperchromatyczne jądra oraz liczne, często nieprawidłowe figury podziału. Nowotwory **łagodne** przeciwnie: dobrze przypominają tkankę wyjściową i rosną wolno. Brak torebki i naciekający wzrost dopełniają obrazu złośliwości. Im gorsze zróżnicowanie, tym wyższy stopień złośliwości histologicznej.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-przed-029', 'PAT-PRZED',
 'Drogą chłonną przerzutów nowotwory szerzą się:',
 '[
     {"id":"a","text":"do węzłów chłonnych, a drogę tę preferują raki"},
     {"id":"b","text":"do płuc, wątroby i kości, a drogę tę preferują mięsaki"},
     {"id":"c","text":"wyłącznie w obrębie jamy otrzewnej"},
     {"id":"d","text":"za pośrednictwem płynu mózgowo-rdzeniowego"},
     {"id":"e","text":"przez bezpośrednie naciekanie sąsiednich narządów"}
   ]'::jsonb,
 'a',
 $E$Droga **chłonna** prowadzi komórki nowotworowe naczyniami chłonnymi do **węzłów chłonnych** – tę drogę preferują **raki**. Droga **krwionośna** (preferowana przez mięsaki) daje przerzuty narządowe, najczęściej do płuc, wątroby i kości. Szerzenie wewnątrzotrzewnowe i przez płyn mózgowo-rdzeniowy to drogi dodatkowe. Naciekanie pozostaje natomiast w łączności z ogniskiem pierwotnym i nie jest przerzutem.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-przed-030', 'PAT-PRZED',
 'Trzema najczęstszymi narządowymi lokalizacjami przerzutów drogą krwionośną są:
1. płuca
2. wątroba
3. kości
4. śledziona
5. tarczyca',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 5"},
     {"id":"d","text":"1, 4, 5"},
     {"id":"e","text":"3, 4, 5"}
   ]'::jsonb,
 'a',
 $E$Przerzuty drogą krwionośną najczęściej lokalizują się w **płucach (1), wątrobie (2) i kościach (3)** – narządach o bogatym unaczynieniu i sieci naczyń włosowatych zatrzymujących komórki nowotworowe. Śledziona (4) i tarczyca (5) są stosunkowo rzadkimi lokalizacjami przerzutów. Drogę krwionośną preferują mięsaki, lecz wykorzystują ją też raki (np. rak piersi).$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-przed-031', 'PAT-PRZED',
 'Szerzenie się drogą wewnątrzotrzewnową jest typowe przede wszystkim dla raków:',
 '[
     {"id":"a","text":"jajnika, trzustki i żołądka"},
     {"id":"b","text":"skóry i wargi dolnej"},
     {"id":"c","text":"krtani i gardła dolnego"},
     {"id":"d","text":"gruczołu krokowego i pęcherza"},
     {"id":"e","text":"tarczycy i przytarczyc"}
   ]'::jsonb,
 'a',
 $E$Szerzenie **wewnątrzotrzewnowe** (rozsiew po błonach surowiczych jamy brzusznej) jest typowe dla raków **jajnika, trzustki i żołądka** – komórki złuszczają się do jamy otrzewnej i implantują na otrzewnej. To droga dodatkowa, obok chłonnej i krwionośnej. Rak jajnika klasycznie daje rozsiew otrzewnowy z wodobrzuszem.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-przed-032', 'PAT-PRZED',
 'Szerzenie się nowotworu za pośrednictwem płynu mózgowo-rdzeniowego jest charakterystyczne m.in. dla:',
 '[
     {"id":"a","text":"siatkówczaka (retinoblastoma)"},
     {"id":"b","text":"raka jasnokomórkowego nerki"},
     {"id":"c","text":"raka podstawnokomórkowego skóry"},
     {"id":"d","text":"gruczolaka jelita grubego"},
     {"id":"e","text":"tłuszczaka tkanki podskórnej"}
   ]'::jsonb,
 'a',
 $E$Szerzenie przez **płyn mózgowo-rdzeniowy** jest charakterystyczne m.in. dla **siatkówczaka** oraz innych nowotworów ośrodkowego układu nerwowego – komórki rozsiewają się wzdłuż przestrzeni płynowych. Rak nerki czy BCC szerzą się innymi drogami, gruczolak jelita jest łagodny, a tłuszczak to łagodny nowotwór nienabłonkowy bez zdolności przerzutowania. Droga płynowa to wariant rozsiewu w obrębie OUN.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-przed-033', 'PAT-PRZED',
 'Które stwierdzenia o nowotworach miejscowo złośliwych są PRAWDZIWE?',
 '[
     {"id":"a","text":"naciekają otaczające tkanki, podobnie jak nowotwory złośliwe"},
     {"id":"b","text":"nie dają przerzutów, podobnie jak nowotwory łagodne"},
     {"id":"c","text":"przykładami są rak podstawnokomórkowy skóry i szkliwiak"},
     {"id":"d","text":"żadne z powyższych nie jest prawdziwe"},
     {"id":"e","text":"wszystkie powyższe odpowiedzi prawidłowe"}
   ]'::jsonb,
 'e',
 $E$Nowotwory **miejscowo złośliwe** zajmują pozycję pośrednią: **naciekają** otoczenie jak złośliwe (a), ale **nie dają przerzutów** jak łagodne (b), mogą natomiast dawać wznowy. Klasyczne przykłady to **rak podstawnokomórkowy skóry (BCC) i szkliwiak (ameloblastoma)** (c), a także guz mieszany ślinianki przyusznej. Skoro wszystkie trzy stwierdzenia są prawdziwe, poprawna jest odpowiedź „wszystkie”. Szkliwiak jest istotny w stomatologii.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-przed-034', 'PAT-PRZED',
 'Brodawczak (papilloma) i gruczolak (adenoma) to łagodne nowotwory nabłonkowe, które różnią się tym, że:',
 '[
     {"id":"a","text":"brodawczak wywodzi się z nabłonka pokrywającego, a gruczolak z gruczołowego"},
     {"id":"b","text":"brodawczak wywodzi się z nabłonka gruczołowego, a gruczolak z pokrywającego"},
     {"id":"c","text":"oba wywodzą się z tkanki łącznej i mięśniowej"},
     {"id":"d","text":"brodawczak jest złośliwy, a gruczolak łagodny"},
     {"id":"e","text":"oba są nowotworami miejscowo złośliwymi"}
   ]'::jsonb,
 'a',
 $E$**Brodawczak (papilloma)** to łagodny nowotwór nabłonka **pokrywającego**, a **gruczolak (adenoma)** – nabłonka **gruczołowego**. Oba są łagodne i nabłonkowe; różni je typ nabłonka macierzystego. Złośliwe odpowiedniki to odpowiednio rak płaskonabłonkowy oraz gruczolakorak. Uwaga na kierunek przyporządkowania – to klasyczna pułapka zamiany nabłonków.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-przed-035', 'PAT-PRZED',
 'Grading (G) nowotworu złośliwego określa:',
 '[
     {"id":"a","text":"histopatologiczny stopień zróżnicowania nowotworu (G1–G3)"},
     {"id":"a2","text":"placeholder"},
     {"id":"c","text":"kliniczne zaawansowanie choroby według skali TNM"},
     {"id":"d","text":"liczbę przerzutów odległych w narządach"},
     {"id":"e","text":"średnicę guza pierwotnego w centymetrach"}
   ]'::jsonb,
 'a',
 $E$**Grading (G)** to **histopatologiczny stopień zróżnicowania** nowotworu oceniany pod mikroskopem: G1 – dobrze zróżnicowany (lepiej rokuje), G2 – średnio, G3 – słabo zróżnicowany (gorzej rokuje). Dotyczy prawie zawsze raków. Kliniczne zaawansowanie opisuje natomiast **staging (skala TNM)** – to dwa różne, uzupełniające się parametry. Grading mówi „jak bardzo nowotwór odbiega od tkanki prawidłowej”.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-przed-036', 'PAT-PRZED',
 'W skali TNM oceniającej zaawansowanie nowotworu złośliwego litery T, N, M oznaczają odpowiednio:',
 '[
     {"id":"a","text":"cechę guza pierwotnego, przerzuty do węzłów chłonnych, przerzuty narządowe"},
     {"id":"b","text":"typ tkanki, liczbę mitoz, stopień martwicy"},
     {"id":"c","text":"wielkość jądra, naciek zapalny, mnogość ognisk"},
     {"id":"d","text":"czas wzrostu, nasilenie atypii, głębokość bliznowacenia"},
     {"id":"e","text":"tempo przerzutowania, liczbę nawrotów, masę guza"}
   ]'::jsonb,
 'a',
 $E$W skali **TNM**: **T (tumor)** opisuje cechę guza pierwotnego (np. średnicę lub głębokość naciekania), **N (nodus)** – przerzuty do węzłów chłonnych, **M (metastases)** – obecność przerzutów narządowych. Połączenie tych trzech cech pozwala zaszeregować chorego do jednego z czterech stopni zaawansowania (I–IV). TNM jest podstawą decyzji terapeutycznych w onkologii.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-przed-037', 'PAT-PRZED',
 'Wskaż PRAWIDŁOWE przyporządkowania czynnika mutagennego do nowotworu:
1. promieniowanie UV → rak skóry i czerniak
2. promieniowanie jonizujące → rak papilarny tarczycy i białaczki
3. azbest → międzybłoniak i rak płuca
4. promieniowanie UV → rak wątrobowokomórkowy
5. azbest → rak szyjki macicy',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 5"},
     {"id":"d","text":"3, 4, 5"},
     {"id":"e","text":"1, 3, 5"}
   ]'::jsonb,
 'a',
 $E$Prawidłowe są przyporządkowania **1, 2 i 3**: UV wywołuje raka skóry i czerniaka (1), promieniowanie jonizujące – raka papilarnego tarczycy i białaczki (2), a azbest – międzybłoniaka i raka płuca (3). Fałszywe są **4** (rak wątrobowokomórkowy wiąże się z HBV/HCV, nie z UV) i **5** (rak szyjki macicy wiąże się z HPV, nie z azbestem). Pułapka polega na zamianie czynnika sprawczego.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-przed-038', 'PAT-PRZED',
 'Wskaż PRAWIDŁOWE powiązania czynnika biologicznego z nowotworem:
1. HPV typ 16 i 18 → rak szyjki macicy
2. HBV i HCV → rak wątrobowokomórkowy
3. wirus Epsteina-Barr → chłoniaki
4. Helicobacter pylori → rak lub chłoniak żołądka',
 '[
     {"id":"a","text":"1, 2, 3, 4"},
     {"id":"b","text":"1, 2, 3"},
     {"id":"c","text":"2, 3, 4"},
     {"id":"d","text":"1, 3, 4"},
     {"id":"e","text":"1, 2, 4"}
   ]'::jsonb,
 'a',
 $E$Wszystkie cztery powiązania są prawidłowe: **HPV 16 i 18 → rak szyjki macicy (1)**, **HBV/HCV → rak wątrobowokomórkowy (2)**, **EBV → chłoniaki (3)** oraz **Helicobacter pylori → rak lub chłoniak żołądka (4)**. To klasyczne przykłady onkogenezy infekcyjnej omawiane w patomorfologii. Każdy z tych czynników działa odmiennym mechanizmem, lecz wszystkie zwiększają ryzyko konkretnych nowotworów.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-przed-039', 'PAT-PRZED',
 'Synergistyczny wzrost ryzyka raka jamy ustnej, gardła i krtani wiąże się szczególnie z jednoczesnym:',
 '[
     {"id":"a","text":"paleniem tytoniu i nadużywaniem alkoholu"},
     {"id":"b","text":"niedoborem jodu i selenu w diecie"},
     {"id":"c","text":"przewlekłym zakażeniem Helicobacter pylori"},
     {"id":"d","text":"nadmierną ekspozycją na promieniowanie UV"},
     {"id":"e","text":"długotrwałą dializoterapią nerkozastępczą"}
   ]'::jsonb,
 'a',
 $E$Jednoczesne **palenie tytoniu i nadużywanie alkoholu** synergistycznie zwiększa ryzyko raka **górnego odcinka przewodu pokarmowego i dróg oddechowych** – jamy ustnej, gardła, przełyku i krtani. Oba czynniki działają niezależnie, a w skojarzeniu ich efekt jest wielokrotnie silniejszy. To zależność o dużym znaczeniu w profilaktyce stomatologicznej i laryngologicznej.$E$,
 NULL, NULL, 'gen-2026-1', '16');

-- PRZELICZ LICZNIK PAT-PRZED (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-PRZED' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

Złapałem własną literówkę — w 035 została opcja-placeholder z id `a2`. Naprawiam zanim zwaliduję:

_[Claude used str_replace]_

_[Claude used bash_tool]_

Sanity **czysty — wszystkie 16 correct↔wyjaśnienie OK**. Klucz `a11` (a dominuje, c=0). Przebalansowuję — **ale uwaga: pytania z `d) a i b` / `e) wszystkie` (026, 027, 033) zostają na swoich literach** (zbiorcze opcje są pozycyjne, nie wolno ich swapować). Przesuwam tylko zwykłe/kombinacyjne + zdejmuję 2 nawiasy:

_[Claude used bash_tool]_

## Assistant

Kończę finalizację PRZED cz.1 — i tak, **dokładnie ten format już wplotłem w tę partię** (026, 027, 033). Zaraz pokażę. Najpierw domykam długości:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_PRZED_cz1_16q.sql**

_[Artifact: pat gen-2026-1 PRZED cz1 16q]_

## Human

lecisz. pamiętaj o tym, że moga byc też pytania, ze odpowiedzi moga byc a) cos b) cos c) cos d) a i b e) wszystkie poprawne etc etc. to fajne pole do popisu jesli chodzi o dystraktory i nauke. np. b moze byc zle (a wydaje się dobrze) i wywala wszystko XD

## Assistant

Łapię — **opcje zbiorcze**: `d) A i B`, `e) wszystkie prawidłowe` itd. To świetne pole do pułapek — gdy `B` jest subtelnie błędne, wywala i „A i B", i „wszystkie". Ważne: platforma KNNP **nie tasuje** takich pytań (opcje odwołują się do liter), więc tam mogę odwoływać się do liter w wyjaśnieniu i **nie wolno ich swapować** w audycie — pilnuję tego.

Najpierw sprawdzam stan PRZED (filesystem mógł się zresetować między sesjami) — od którego ID startować:

_[Claude used bash_tool]_

Istotne: **plik PRZED cz.1 (024–039) istnieje z poprzedniej sesji** (11 Jun) — był „prawie gotowy", zostały naprawy długości. JSON to snapshot **sprzed** wgrania (pokazuje tylko 001–023). Audytuję ten plik i dokończę:

_[Claude used bash_tool]_

Świetna wiadomość — **PRZED cz.1 jest faktycznie gotowa i czysta**:
- merytoryka **16/16 correct↔wyjaśnienie OK**, klucz `4/3/3/3/3`, brak sekwencji
- jedyne „flagi" to **akceptowalne wyjątki**: 038 (kombinacja cyfr `1,2,3,4` — długość nie zdradza), 026/027 (opcje zbiorcze `a i b` — z natury krótkie)
- **już zawiera opcje zbiorcze** (026, 027 „a i b", 033 „wszystkie powyższe") — czyli ten typ już jest w grze

Naprawy długości z poprzedniej sesji widać jako wykonane (024/032/035/036 czyste). Plik gotowy:

**Claude shared: pat_gen-2026-1_PRZED_cz1_16q.sql**

_[Artifact: pat gen-2026-1 PRZED cz1 16q]_

**PRZED cz.1 (024–039) gotowa w outputs** — jeśli z poprzedniej sesji nie zdążyłeś jej wgrać, czeka. Numeracja cz.2 startuje od **040** niezależnie (024–039 i tak zajęte).

Teraz **cz.2** — wyciągam rozdz. V i celuję w opcje zbiorcze + niuanse:

_[Claude used bash_tool]_

_[Claude used view]_

Mam komplet rozdz. V (przednowotworowe: zmiana vs stan, CIN/dysplazja, gruczolak jelita, znamiona). Generuję **cz.2 — 16 pytań** (`pat-przed-040`…`055`) z naciskiem na **opcje zbiorcze z pułapką** (jedno subtelnie błędne stwierdzenie wywala „wszystkie") + niuanse:

**Claude created `pat_gen-2026-1_PRZED_cz2_16q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-PRZED (Zmiany i stany przednowotworowe)
-- CZĘŚĆ 2/2 — 16 nowych pytań (pat-przed-040 … pat-przed-055)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. V (Adamus / Drozdzowska).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (17-32, kontynuacja cz.1 1-16).
-- NUMERACJA ID kontynuuje po cz.1 (024-039) → start 040.
-- Materiał (rozdz. V): zmiana vs stan przednowotworowy, CIN/dysplazja szyjki, rak in situ,
--   gruczolak jelita grubego (typy, cechy ryzyka, FAP), znamię barwnikowe (brzeżne/złożone/skórne,
--   dysplastyczne->czerniak), leukoplakia.
-- TYP: dużo OPCJI ZBIORCZYCH (d="A i B", e="wszystkie") z pułapką — jedno subtelnie błędne
--   stwierdzenie wywala "wszystkie". UWAGA: platforma KNNP NIE tasuje takich opcji (odwołują się
--   do liter) — opcje pozycyjne, w wyjaśnieniu można odwoływać się do liter.
-- Dystraktory częściowo o jeden niuans (1/3 vs 2/3 grubości, błona podstawna przerwana/nieprzerwana,
--   lokalizacja komórek znamieniowych).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-PRZED', 'stoma-patologia', 'Zmiany i stany przednowotworowe', 4, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-przed-040', 'PAT-PRZED',
 'Czym różni się zmiana przednowotworowa od stanu przednowotworowego?',
 '[
     {"id":"a","text":"zmiana to klinicznie/histopatologicznie nieprawidłowa tkanka, a stan to choroba nienowotworowa predysponująca do nowotworu"},
     {"id":"b","text":"zmiana to choroba ogólnoustrojowa, a stan to pojedyncze ognisko w tkance"},
     {"id":"c","text":"oba terminy oznaczają dokładnie to samo i są stosowane zamiennie"},
     {"id":"d","text":"zmiana zawsze jest złośliwa, a stan zawsze łagodny"},
     {"id":"e","text":"zmiana dotyczy tylko nabłonka, a stan tylko tkanki łącznej"}
   ]'::jsonb,
 'a',
 $E$**Zmiana przednowotworowa (przedrakowa)** to stwierdzona klinicznie lub histopatologicznie **miejscowo nieprawidłowa tkanka**, z której może rozwinąć się nowotwór. **Stan przednowotworowy** to natomiast **choroba nienowotworowa predysponująca** do nowotworu złośliwego (np. przewlekłe zapalenie). Różnica jest więc między konkretną tkankową nieprawidłowością a ogólną chorobą zwiększającą ryzyko.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-przed-041', 'PAT-PRZED',
 'Które z poniższych są ZMIANAMI przednowotworowymi (przedrakowymi)?
A. dysplazja nabłonka
B. gruczolak jelita grubego
C. przełyk Barretta',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'd',
 $E$Zmianami przednowotworowymi są **A (dysplazja nabłonka)** i **B (gruczolak jelita grubego)** – obie to konkretne, nieprawidłowe tkanki. **C (przełyk Barretta) to STAN przednowotworowy**, czyli choroba (metaplazja na tle refluksu) predysponująca do gruczolakoraka, a nie sama zmiana tkankowa. Dlatego pełna pula „wszystkie” jest pułapką – Barrett wypada z kategorii zmian. To klasyczne rozróżnienie zmiana vs stan.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-przed-042', 'PAT-PRZED',
 'Które z poniższych są STANAMI przednowotworowymi (chorobami predysponującymi)?
A. przełyk Barretta
B. wrzodziejące zapalenie jelita grubego
C. przewlekłe zapalenie pęcherzyka żółciowego z kamicą',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy są **stanami przednowotworowymi**: przełyk Barretta (A) predysponuje do gruczolakoraka przełyku, wrzodziejące zapalenie jelita grubego (B) – do gruczolakoraka jelita, a przewlekłe zapalenie pęcherzyka z kamicą (C) – do gruczolakoraka pęcherzyka żółciowego. Każde z nich to przewlekła choroba nienowotworowa zwiększająca ryzyko. Tu „wszystkie” jest poprawne, w odróżnieniu od pytania o zmiany przednowotworowe.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-przed-043', 'PAT-PRZED',
 'Gruczolakowatość rodzinna jelita grubego (FAP) wiąże się z ryzykiem rozwoju gruczolakoraka jelita grubego wynoszącym:',
 '[
     {"id":"a","text":"około 5%"},
     {"id":"b","text":"około 20%"},
     {"id":"c","text":"około 50%"},
     {"id":"d","text":"100%"},
     {"id":"e","text":"poniżej 1%"}
   ]'::jsonb,
 'd',
 $E$Gruczolakowatość rodzinna jelita grubego (FAP) prowadzi do gruczolakoraka jelita grubego w **100%** przypadków – stąd bezwzględne wskazania do nadzoru i profilaktycznej kolektomii. To skrajny przykład zmiany przednowotworowej o niemal pewnej progresji, wynikającej z mnogich gruczolaków obarczonych dysplazją. Wysokość tego ryzyka odróżnia FAP od pojedynczych, sporadycznych gruczolaków.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-przed-044', 'PAT-PRZED',
 'Dysplazja MAŁEGO stopnia w nabłonku wielowarstwowym płaskim oznacza, że zmiany zajmują:',
 '[
     {"id":"a","text":"do 1/3 grubości nabłonka"},
     {"id":"b","text":"do 2/3 grubości nabłonka"},
     {"id":"c","text":"ponad 2/3 grubości, ale nie całą"},
     {"id":"d","text":"całą grubość nabłonka"},
     {"id":"e","text":"nabłonek wraz z przekroczeniem błony podstawnej"}
   ]'::jsonb,
 'a',
 $E$**Dysplazja małego stopnia** zajmuje zmiany **do 1/3 grubości nabłonka**. Stopień średni sięga do 2/3, duży – ponad 2/3, ale nie całej grubości, a zajęcie całej grubości przy nieprzerwanej błonie podstawnej to **rak in situ**. Przekroczenie błony podstawnej oznacza już raka inwazyjnego. Pilnuj progu „1/3 – 2/3 – pełna grubość”, bo to oś całej klasyfikacji.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-przed-045', 'PAT-PRZED',
 'Rak in situ (przedinwazyjny) charakteryzuje się tym, że atypowe komórki zajmują:',
 '[
     {"id":"a","text":"do 1/3 grubości nabłonka, z zachowaną błoną podstawną"},
     {"id":"b","text":"całą grubość nabłonka, ale błona podstawna pozostaje nieprzerwana"},
     {"id":"c","text":"całą grubość nabłonka z przerwaniem błony podstawnej i naciekaniem podścieliska"},
     {"id":"d","text":"wyłącznie podścielisko poniżej błony podstawnej"},
     {"id":"e","text":"jedynie powierzchowną warstwę rogową nabłonka"}
   ]'::jsonb,
 'b',
 $E$**Rak in situ (przedinwazyjny)** to zajęcie atypowymi komórkami **całej grubości nabłonka przy NIEPRZERWANEJ błonie podstawnej** – brak naciekania podścieliska. Decydujący niuans odróżniający go od raka inwazyjnego to właśnie integralność błony podstawnej: jej przerwanie i naciekanie podścieliska oznacza już raka naciekającego. To granica między zmianą przedinwazyjną a inwazją.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-przed-046', 'PAT-PRZED',
 'Wskaż PRAWIDŁOWE przyporządkowania w klasyfikacji CIN:
A. dysplazja małego stopnia = CIN 1 = LSIL
B. dysplazja dużego stopnia = CIN 3 = HSIL
C. rak in situ = CIN 1 = LSIL',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'd',
 $E$Prawidłowe są **A** (dysplazja małego stopnia = CIN 1 = LSIL) i **B** (dysplazja dużego stopnia = CIN 3 = HSIL). **C jest błędne** – rak in situ odpowiada CIN 3 i HSIL, a nie CIN 1/LSIL. To właśnie jedno błędne przyporządkowanie wyklucza odpowiedź „wszystkie”. Pamiętaj: LSIL to zmiany małego stopnia, a HSIL obejmuje CIN 2, CIN 3 i raka in situ.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-przed-047', 'PAT-PRZED',
 'Które stwierdzenia o CIN są PRAWDZIWE?
A. jest stanem przedrakowym dla raka szyjki macicy
B. wyprzedza powstanie raka o około 5–10 lat
C. jego rozwojowi sprzyja zakażenie HPV, głównie typami 16 i 18',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko A i B"},
     {"id":"c","text":"tylko B i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: CIN jest stanem przedrakowym raka szyjki macicy (A), wyprzedza jego powstanie o około 5–10 lat (B), a jego rozwojowi sprzyja HPV, głównie typy 16 i 18 (C). To okno czasowe 5–10 lat jest podstawą skuteczności badań przesiewowych (cytologia, test HPV). Wykrycie i leczenie CIN przerywa progresję do raka inwazyjnego.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-przed-048', 'PAT-PRZED',
 'Gruczolaki jelita grubego dzieli się histopatologicznie na:',
 '[
     {"id":"a","text":"cewkowe, kosmkowe i cewkowo-kosmkowe"},
     {"id":"b","text":"płaskonabłonkowe, gruczołowe i mieszane"},
     {"id":"c","text":"surowicze, śluzowe i endometrioidalne"},
     {"id":"d","text":"włókniste, tłuszczowe i naczyniowe"},
     {"id":"e","text":"brodawkowate, lite i drobnokomórkowe"}
   ]'::jsonb,
 'a',
 $E$Gruczolaki jelita grubego dzieli się histopatologicznie na **cewkowe, kosmkowe i cewkowo-kosmkowe** – podział oparty na architekturze utkania gruczołowego. To typ kosmkowy wiąże się z najwyższym ryzykiem przemiany w gruczolakoraka. Pozostałe nazwy odnoszą się do innych nowotworów (np. jajnika, tkanek miękkich) i nie dotyczą gruczolaków jelita.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-przed-049', 'PAT-PRZED',
 'Które cechy gruczolaka jelita grubego ZDECYDOWANIE zwiększają ryzyko rozwoju gruczolakoraka?
A. typ kosmkowy
B. dysplazja dużego stopnia (high grade)
C. średnica powyżej 1 cm',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy cechy zdecydowanie zwiększają ryzyko gruczolakoraka: **typ kosmkowy** (A), **dysplazja dużego stopnia / high grade** (B) oraz **średnica powyżej 1 cm** (C). Im więcej tych cech współwystępuje, tym pilniejsze usunięcie zmiany. Gruczolak cewkowy, low grade i mały niesie ryzyko najmniejsze – stąd znaczenie dokładnego opisu histopatologicznego polipa.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-przed-050', 'PAT-PRZED',
 'Które znamię barwnikowe zwiększa ryzyko rozwoju czerniaka złośliwego?',
 '[
     {"id":"a","text":"znamię barwnikowe dysplastyczne (atypowe)"},
     {"id":"b","text":"każde zwykłe znamię barwnikowe skórne"},
     {"id":"c","text":"wyłącznie znamię barwnikowe brzeżne (junctional)"},
     {"id":"d","text":"wyłącznie znamię barwnikowe złożone"},
     {"id":"e","text":"żadne znamię nie wiąże się z ryzykiem czerniaka"}
   ]'::jsonb,
 'a',
 $E$Ryzyko czerniaka złośliwego zwiększa **tylko znamię barwnikowe dysplastyczne (atypowe)** – występujące sporadycznie lub rodzinnie. Zwykłe znamiona barwnikowe (brzeżne, złożone, skórne) są bardzo powszechne i w większości **nie** są stanami przednowotworowymi. To częsta pułapka: „znamię” brzmi groźnie, ale onkologiczne znaczenie ma jedynie postać dysplastyczna.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-przed-051', 'PAT-PRZED',
 'W znamieniu barwnikowym brzeżnym (junctional) komórki znamieniowe lokalizują się:',
 '[
     {"id":"a","text":"tylko w naskórku, przy błonie podstawnej"},
     {"id":"b","text":"zarówno w naskórku, jak i w skórze właściwej"},
     {"id":"c","text":"wyłącznie w skórze właściwej"},
     {"id":"d","text":"w tkance podskórnej i powięzi"},
     {"id":"e","text":"w ścianach naczyń skórnych"}
   ]'::jsonb,
 'a',
 $E$W znamieniu **brzeżnym (junctional, środnaskórkowym)** grupy komórek znamieniowych leżą **tylko w naskórku, przy błonie podstawnej**. Gdy schodzą również do skóry właściwej, mówimy o znamieniu **złożonym**, a gdy są wyłącznie w skórze właściwej – o znamieniu **skórnym**. Podział opiera się więc na głębokości lokalizacji gniazd komórek melanocytarnych.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-przed-052', 'PAT-PRZED',
 'Znamię barwnikowe złożone (compositus) różni się od skórnego tym, że komórki znamieniowe leżą:',
 '[
     {"id":"a","text":"wyłącznie w skórze właściwej, bez udziału naskórka"},
     {"id":"b","text":"zarówno w naskórku przy błonie podstawnej, jak i w skórze właściwej"},
     {"id":"c","text":"tylko w naskórku, nie schodząc do skóry właściwej"},
     {"id":"d","text":"jedynie w tkance tłuszczowej podskórnej"},
     {"id":"e","text":"w obrębie mieszków włosowych i gruczołów łojowych"}
   ]'::jsonb,
 'b',
 $E$Znamię **złożone (compositus)** ma komórki znamieniowe **i w naskórku przy błonie podstawnej, i w skórze właściwej** – łączy więc cechy znamienia brzeżnego i skórnego. Znamię **skórne** ma je wyłącznie w skórze właściwej, a brzeżne – tylko w naskórku. Niuans tkwi w jednoczesnym zajęciu obu warstw, co odróżnia złożone od pozostałych dwóch typów.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-przed-053', 'PAT-PRZED',
 'Dysplazja jest definiowana jako:',
 '[
     {"id":"a","text":"stan pośredni między tkanką prawidłową a nowotworową, z zaburzeniem struktury i dojrzewania komórek"},
     {"id":"b","text":"zupełny powrót tkanki do stanu prawidłowego po uszkodzeniu"},
     {"id":"c","text":"łagodny, odwracalny rozrost dojrzałych, w pełni zróżnicowanych komórek"},
     {"id":"d","text":"obecność przerzutów odległych nowotworu złośliwego"},
     {"id":"e","text":"zastąpienie jednego dojrzałego nabłonka innym dojrzałym nabłonkiem"}
   ]'::jsonb,
 'a',
 $E$**Dysplazja** to **stan pośredni między tkanką prawidłową a nowotworową**, z zaburzeniem struktury tkanki oraz różnicowania i dojrzewania komórek. W istocie należy już do zmian nowotworowych i jest stanem przedrakowym. Nie należy jej mylić z metaplazją (zastąpienie jednego dojrzałego nabłonka innym) ani z regeneracją (powrót do stanu prawidłowego).$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-przed-054', 'PAT-PRZED',
 'Leukoplakia (rogowacenie białe) jest przede wszystkim:',
 '[
     {"id":"a","text":"terminem klinicznym oznaczającym białą, dobrze odgraniczoną plamę na błonie śluzowej"},
     {"id":"b","text":"swoistym rozpoznaniem histopatologicznym raka płaskonabłonkowego"},
     {"id":"c","text":"rodzajem łagodnego nowotworu naczyniowego błony śluzowej"},
     {"id":"d","text":"ostrym bakteryjnym zapaleniem błony śluzowej jamy ustnej"},
     {"id":"e","text":"wrodzoną wadą rozwojową nabłonka jamy ustnej"}
   ]'::jsonb,
 'a',
 $E$**Leukoplakia** to **termin kliniczny** oznaczający białą, dobrze odgraniczoną plamę na błonie śluzowej (m.in. jamy ustnej), której nie da się zetrzeć ani przypisać innej chorobie. Sama w sobie nie jest rozpoznaniem histopatologicznym – dopiero badanie mikroskopowe ujawnia, czy towarzyszy jej dysplazja decydująca o ryzyku. Leukoplakia z dysplazją ma istotne znaczenie w onkologii jamy ustnej.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-przed-055', 'PAT-PRZED',
 'Które stwierdzenia o gruczolaku jelita grubego są PRAWDZIWE?
A. jest nowotworem łagodnym wywodzącym się z nabłonka gruczołowego
B. zawiera stałą obecność dysplazji w nabłonku
C. jest zmianą przedrakową dla gruczolakoraka jelita grubego',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko A i C"},
     {"id":"c","text":"tylko B i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: gruczolak jelita grubego to nowotwór **łagodny** z nabłonka gruczołowego (A), zawiera **stałą obecność dysplazji** w nabłonku (B) i właśnie dlatego jest **zmianą przedrakową** dla gruczolakoraka jelita (C). To stała dysplazja czyni go zmianą o realnym potencjale progresji, mimo łagodnego charakteru wyjściowego. Stąd zasadność usuwania polipów gruczolakowych podczas kolonoskopii.$E$,
 NULL, NULL, 'gen-2026-1', '32');

-- PRZELICZ LICZNIK PAT-PRZED (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-PRZED' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **czysty — 16/16 OK**. Klucz `a7 b2 d5 e2` (brak c, a dominuje). Kluczowe: **6 pytań pozycyjnych** (041,042,046,047,049,055 — opcje „A i B"/„wszystkie") **zamrażam, nie swapuję**. Balansuję tylko 10 swapowalnych do całości `a3 b3 c3 d4 e3`:

_[Claude used bash_tool]_

Klucz `a3 b3 c3 d4 e3` ✓. Najdłuższe-poprawne: 4 pozycyjne (`wszystkie: A,B,C`=19) to **akceptowalny wyjątek** (jak kombinacje cyfr — długość nie zdradza, bo opcje to kombinacje liter). Naprawiam 4 niezbiorcze (040, 052, 053, 054):

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_PRZED_cz2_16q.sql**

_[Artifact: pat gen-2026-1 PRZED cz2 16q]_

Gotowe — **PAT-PRZED część 2/2, 16 pytań** (`pat-przed-040`…`055`). **Dział PRZED domknięty: +32 nowe** (23→55), licząc gotową cz.1.

**Twój feedback wdrożony na całego — opcje zbiorcze z pułapką** (6 pytań):
- **041** — „które są ZMIANAMI przednowotworowymi": A dysplazja ✓, B gruczolak ✓, **C Barrett to STAN, nie zmiana** → poprawna „A i B", a „wszystkie" wywala C. Dokładnie ten mechanizm, o który prosiłeś.
- **046** — CIN: A i B dobre, **C błędne** (rak in situ = CIN 3, nie CIN 1) → „wszystkie" odpada.
- **042, 047, 049, 055** — tu „wszystkie" jest **poprawne** (kontrast — student nie może iść na automat „skoro pułapka, to nie wszystkie").

**Niuanse o jeden szczegół:** 044/045 (dysplazja 1/3 vs 2/3 vs cała grubość; rak in situ = **błona podstawna NIEPRZERWANA** vs przerwana = inwazja), 051/052/053 (znamię brzeżne/złożone/skórne — lokalizacja komórek), 050 (tylko znamię **dysplastyczne** → czerniak, zwykłe nie).

**Ważne dla audytu:** pytania pozycyjne (opcje odwołują się do liter A/B/C) **zamroziłem — nie swapowałem**, bo platforma ich nie tasuje. Rozkład wyrównałem tylko na 10 swapowalnych. Merytoryka **16/16 correct↔wyjaśnienie OK**. Pozostałe „flagi" w audycie to akceptowalne wyjątki: pozycyjne `wszystkie: A,B,C`=19 znaków i `100%`=4 znaki (długość/liczba nie zdradza odpowiedzi).

---

**Postęp:**

| Dział | Nowych | Baza |
|---|---|---|
| KRA | +40 | 51→91 |
| WST | +38 | 36→74 |
| POST | +28 | 35→63 |
| PRZED | +32 | 23→55 |
| **Razem** | **+138** | |

Zostają: **NABL** (~45), **NIEN** (~45), **ZAP** (~50).

Następny **PAT-NABL (Nowotwory nabłonkowe)** — rozdz. VI+VII, gruby dział. Rozpiska: brodawczak skóry, gruczolakotorbielak jajnika, **BCC, szkliwiak** (stomatologiczne!), rak płaskonabłonkowy, gruczolakorak, rak drobnokom. płuca, jasnokom. nerki, pierś, kosmówczak, nasieniak, potworniak. Z racji objętości zrobię w **3 częściach** (~15 każda). Lecę z cz.1?

## Human

owszem lecisz

## Assistant

_[Claude used bash_tool]_

NABL ma już **52 pytania** — mocno pokryte BCC, szkliwiak, raki płuca, gruczolakorak jelita, najczęstsze nowotwory PL. **Świeże pole:** budowa mikroskopowa (brodawczak, BCC bazaloidny, perły rogowe), **gruczolakotorbielak jajnika** (zero!), **kosmówczak, nasieniak, potworniak** (szczegóły), rak drobnokom./jasnokom. detale. Start ID **053**. Wyciągam rozdz. VI+VII:

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

Bogaty materiał. Szkliwiak nie wyszedł w grepie VI+VII — sprawdzam, gdzie jest w skrypcie:

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

Mam komplet — w tym pełny **szkliwiak** (odwrócona polaryzacja, komórki gwiazdkowate, żuchwa zatrzonowcowo, nie tworzy szkliwa). Generuję **NABL cz.1 — 15 pytań** (`pat-nabl-053`…`067`), nacisk na **mikroskopię** (świeże pole) + stomatologię + zbiorcze:

**Claude created `pat_gen-2026-1_NABL_cz1_15q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NABL (Nowotwory nabłonkowe)
-- CZĘŚĆ 1/3 — 15 nowych pytań (pat-nabl-053 … pat-nabl-067)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VI+VII (raki nabłonkowe).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-15).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-NABL max = 052) → start 053.
-- Świeże pole (baza ma 52q, gł. definicje/BCC/szkliwiak-fałsz): MIKROSKOPIA — brodawczak (zrąb+nabłonek),
--   gruczolakotorbielak jajnika, BCC (palisada), rak płaskonabłonkowy (perły rogowe), szkliwiak (mikro).
-- STOMATOLOGICZNE: rak płaskonabłonkowy jamy ustnej (warga dolna), szkliwiak (mikro, żuchwa zatrzonowcowo).
-- TYP: opcje zbiorcze z pułapką (065, 066) + dystraktory o jeden niuans (brodawki prawdziwe/rzekome,
--   brodawczak/rak urotelialny). UWAGA: pytania pozycyjne (A i B / wszystkie) NIE tasowane przez KNNP.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nabl-053', 'PAT-NABL',
 'Jaką budowę mikroskopową ma brodawczak skóry?',
 '[
     {"id":"a","text":"gniazda komórek bazaloidnych z palisadą na obwodzie"},
     {"id":"b","text":"łącznotkankowy zrąb pokryty dookoła nabłonkiem wielowarstwowym płaskim rogowaciejącym"},
     {"id":"c","text":"cewki gruczołowe wypełnione śluzem z komórkami sygnetowatymi"},
     {"id":"d","text":"lite pola drobnych komórek z hiperchromatycznymi jądrami i licznymi mitozami"},
     {"id":"e","text":"torbielowate przestrzenie wyścielone nabłonkiem surowiczym"}
   ]'::jsonb,
 'b',
 $E$**Brodawczak skóry** to łagodny nowotwór naskórka o wzroście egzofitycznym – mikroskopowo tworzy go **łącznotkankowy zrąb pokryty dookoła nabłonkiem wielowarstwowym płaskim rogowaciejącym**. Brak atypii i naciekania odróżnia go od raka. Gniazda bazaloidne to obraz raka podstawnokomórkowego, a struktury gruczołowe czy torbielowate – innych nowotworów.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-nabl-054', 'PAT-NABL',
 'Gruczolakotorbielak (cystadenoma) to:',
 '[
     {"id":"a","text":"łagodny nowotwór, odmiana gruczolaka o budowie torbielowatej"},
     {"id":"b","text":"złośliwy nowotwór nabłonka gruczołowego z naciekaniem podścieliska"},
     {"id":"c","text":"miejscowo złośliwy nowotwór wywodzący się z warstwy podstawnej"},
     {"id":"d","text":"nowotwór nienabłonkowy wywodzący się z tkanki tłuszczowej"},
     {"id":"e","text":"zmiana nienowotworowa o charakterze zaburzenia rozwojowego"}
   ]'::jsonb,
 'a',
 $E$**Gruczolakotorbielak** to **łagodny nowotwór, odmiana gruczolaka o budowie torbielowatej** – tworzy torbielowate przestrzenie wyścielone nabłonkiem o różnym pochodzeniu (surowiczym, śluzowym, endometrialnym). Najczęściej powstaje w jajniku. Jest łagodny, więc nie nacieka ani nie przerzutuje, w odróżnieniu od jego złośliwego odpowiednika – torbielakogruczolakoraka (cystadenocarcinoma).$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-nabl-055', 'PAT-NABL',
 'Brodawki prawdziwe w gruczolakotorbielaku brodawkowatym (cystadenoma papillare) różnią się od brodawek rzekomych tym, że:',
 '[
     {"id":"a","text":"posiadają rdzeń łącznotkankowy pokryty nabłonkiem, a rzekome to jedynie nawarstwienia nabłonka"},
     {"id":"b","text":"są zbudowane wyłącznie z nawarstwionego nabłonka bez rdzenia łącznotkankowego"},
     {"id":"c","text":"zawsze zawierają ogniska martwicy serowatej w środku"},
     {"id":"d","text":"występują tylko w nowotworach złośliwych z przerzutami"},
     {"id":"e","text":"składają się wyłącznie z mas keratyny i złuszczonego nabłonka"}
   ]'::jsonb,
 'a',
 $E$**Brodawki prawdziwe** to łącznotkankowe wypustki uwypuklające się ze ściany torbieli, **pokryte nabłonkiem** – mają więc rdzeń zrębowy. **Brodawki rzekome** powstają jedynie z nawarstwień nabłonka, bez własnego rdzenia łącznotkankowego. Obecność brodawek prawdziwych definiuje gruczolakotorbielaka brodawkowatego. Niuans tkwi w obecności bądź braku łącznotkankowego rdzenia.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-nabl-056', 'PAT-NABL',
 'Która cecha odróżnia brodawczaka nabłonka przejściowego (urotelialnego) od raka urotelialnego?',
 '[
     {"id":"a","text":"zachowana prawidłowa polaryzacja komórek, brak atypii, nie ulega transformacji złośliwej"},
     {"id":"b","text":"liczne mitozy we wszystkich warstwach i wyraźna atypia jądrowa"},
     {"id":"c","text":"przekroczenie błony podstawnej z naciekaniem mięśniówki pęcherza"},
     {"id":"d","text":"obecność ponad dwudziestu warstw atypowych komórek nabłonka"},
     {"id":"e","text":"stała obecność przerzutów do okolicznych węzłów chłonnych"}
   ]'::jsonb,
 'a',
 $E$**Brodawczak urotelialny** ma **zachowaną prawidłową polaryzację komórek, brak atypii i nie ulega transformacji złośliwej** – układ i cechy cytologiczne nie różnią się od prawidłowej błony śluzowej dróg moczowych, a liczba warstw jest prawidłowa (poniżej 7). Może dawać nawroty po usunięciu, lecz pozostaje łagodny. Atypia, liczne mitozy i naciekanie to cechy raka urotelialnego.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-nabl-057', 'PAT-NABL',
 'Charakterystyczną cechą mikroskopową raka podstawnokomórkowego skóry jest:',
 '[
     {"id":"a","text":"obecność perełek rogowych w centrum gniazd nabłonkowych"},
     {"id":"b","text":"palisadowaty układ komórek na obwodzie gniazd bazaloidnych"},
     {"id":"c","text":"komórki sygnetowate pływające w jeziorach śluzu"},
     {"id":"d","text":"struktury brodawkowate z rdzeniem łącznotkankowym"},
     {"id":"e","text":"obfita keratynizacja z mostkami międzykomórkowymi"}
   ]'::jsonb,
 'b',
 $E$Cechą charakterystyczną raka podstawnokomórkowego jest **palisadowaty układ komórek na obwodzie gniazd** zbudowanych z komórek bazaloidnych (przypominających warstwę podstawną – małe, skąpa cytoplazma, duże ciemne jądro). Często towarzyszy mu szczelina retrakcyjna wokół gniazd. Perły rogowe i mostki międzykomórkowe to cechy raka płaskonabłonkowego, a komórki sygnetowate – raka śluzowego.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-nabl-058', 'PAT-NABL',
 'Rak podstawnokomórkowy skóry wywodzi się z:',
 '[
     {"id":"a","text":"warstwy podstawnej naskórka lub mieszków włosowych"},
     {"id":"b","text":"melanocytów warstwy podstawnej naskórka"},
     {"id":"c","text":"komórek gruczołów potowych skóry"},
     {"id":"d","text":"komórek śródbłonka naczyń skórnych"},
     {"id":"e","text":"komórek tucznych skóry właściwej"}
   ]'::jsonb,
 'a',
 $E$Rak podstawnokomórkowy wywodzi się z **warstwy podstawnej naskórka lub mieszków włosowych** – stąd komórki nowotworu przypominają komórki bazalne. Makroskopowo to perłowa grudka z poszerzonymi naczyniami (teleangiektazjami), mogąca ulegać owrzodzeniu. Wywodzenie z melanocytów dotyczy czerniaka, a nie BCC – to ważne rozróżnienie histogenetyczne.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-nabl-059', 'PAT-NABL',
 'Czym są „perły rogowe” widoczne w raku płaskonabłonkowym?',
 '[
     {"id":"a","text":"koncentryczne zwijki z mas rogowych w centrum gniazd nabłonkowych"},
     {"id":"b","text":"koncentryczne zwapnienia w podścielisku guza (ciałka piaszczakowate)"},
     {"id":"c","text":"złogi amyloidu otoczone naciekiem zapalnym"},
     {"id":"d","text":"gniazda komórek bazaloidnych z palisadą obwodową"},
     {"id":"e","text":"torbielowate przestrzenie wypełnione śluzem"}
   ]'::jsonb,
 'a',
 $E$**Perły rogowe** to **koncentryczne zwijki z mas rogowych w centrum gniazd nabłonkowych** – wyraz rogowacenia w raku płaskonabłonkowym rogowaciejącym. Towarzyszą im mostki międzykomórkowe i gniazda naśladujące nabłonek płaski we włóknistym (desmoplastycznym) zrębie. Ciałka piaszczakowate (zwapnienia) to natomiast cecha raka brodawkowatego tarczycy czy niektórych raków jajnika.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-nabl-060', 'PAT-NABL',
 'Najczęstszą lokalizacją raka płaskonabłonkowego jamy ustnej jest:',
 '[
     {"id":"a","text":"warga dolna, następnie dno jamy ustnej i boczne brzegi języka"},
     {"id":"b","text":"podniebienie twarde i wyrostek zębodołowy szczęki"},
     {"id":"c","text":"grzbiet języka i błona śluzowa policzków"},
     {"id":"d","text":"migdałki podniebienne i tylna ściana gardła"},
     {"id":"e","text":"dziąsło żuchwy w okolicy siekaczy"}
   ]'::jsonb,
 'a',
 $E$Rak płaskonabłonkowy jamy ustnej najczęściej obejmuje **wargę dolną, następnie dno jamy ustnej i boczne brzegi języka**. Dla wargi dolnej kluczowym czynnikiem ryzyka jest ekspozycja na słońce, a dla pozostałych lokalizacji – tytoń i alkohol. Rozwija się na podłożu dysplazji, najczęściej w ogniskach leukoplakii i erytroplakii. To dominujący histologicznie nowotwór złośliwy jamy ustnej.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-nabl-061', 'PAT-NABL',
 'Rak płaskonabłonkowy płuca rozwija się typowo w wyniku sekwencji:',
 '[
     {"id":"a","text":"metaplazja płaskonabłonkowa → dysplazja nabłonka metaplastycznego → rak płaskonabłonkowy"},
     {"id":"a2","text":"placeholder"},
     {"id":"c","text":"stłuszczenie → włóknienie → rak gruczołowy obwodowy"},
     {"id":"d","text":"zapalenie ziarniniakowe → martwica serowata → rak drobnokomórkowy"},
     {"id":"e","text":"przekrwienie bierne → obrzęk → rak wielkokomórkowy"}
   ]'::jsonb,
 'a',
 $E$Rak płaskonabłonkowy płuca, silnie związany z paleniem tytoniu, rozwija się przez sekwencję: **metaplazja płaskonabłonkowa → dysplazja nabłonka metaplastycznego → rak płaskonabłonkowy**. Lokalizuje się centralnie, przywnękowo (duże oskrzela). Sekwencja ta odzwierciedla stopniową progresję od zmiany odwracalnej do nowotworu złośliwego pod wpływem dymu tytoniowego.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-nabl-062', 'PAT-NABL',
 'Charakterystyczną cechą mikroskopową szkliwiaka jest:',
 '[
     {"id":"a","text":"palisadowaty układ komórek walcowatych na obwodzie gniazd z jądrami położonymi przyśrodkowo (odwrócona polaryzacja)"},
     {"id":"b","text":"jednolite pola komórek z podścieliskiem limfocytarnym i przegrodami włóknistymi"},
     {"id":"c","text":"obfite struktury gruczołowe wypełnione koloidem i ciałkami piaszczakowatymi"},
     {"id":"d","text":"warstwy komórek płaskich z licznymi perłami rogowymi"},
     {"id":"e","text":"sieć naczyń włosowatych wyścielonych atypowym śródbłonkiem"}
   ]'::jsonb,
 'a',
 $E$Cechą charakterystyczną szkliwiaka jest **palisadowaty układ walcowatych komórek na obwodzie gniazd, z jądrami położonymi przyśrodkowo – tzw. odwrócona polaryzacja**. Centralnie gniazda zawierają luźno ułożone komórki gwiazdkowate, a podścielisko jest włókniste lub śluzowe. Ten obraz przypomina narząd szkliwotwórczy, z którego nowotwór się wywodzi. Podścielisko limfocytarne to cecha nasieniaka, a koloid – raka tarczycy.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-nabl-063', 'PAT-NABL',
 'Które stwierdzenia o szkliwiaku (ameloblastoma) są PRAWDZIWE?
A. wywodzi się z resztek nabłonkowych narządu szkliwotwórczego
B. mimo charakteru zębopochodnego nie tworzy szkliwa ani zębiny
C. jest prawie zawsze miejscowo złośliwy, ze skłonnością do nawrotów',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B i C"},
     {"id":"c","text":"tylko A i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: szkliwiak wywodzi się z resztek nabłonkowych narządu szkliwotwórczego (A), mimo charakteru zębopochodnego **nie tworzy szkliwa, zębiny ani struktur kostnych** (B) i jest prawie zawsze **miejscowo złośliwy**, z powolnym wzrostem rozprężająco-naciekającym i nawrotami po wycięciu (ok. 20%) (C). To najczęstszy nabłonkowy nowotwór zębopochodny. Rzadki wariant WHO może dawać przerzuty.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-nabl-064', 'PAT-NABL',
 'Szkliwiak rozwija się najczęściej w obrębie:',
 '[
     {"id":"a","text":"żuchwy, głównie w okolicy zatrzonowcowej"},
     {"id":"b","text":"szczęki, w okolicy zatoki szczękowej"},
     {"id":"c","text":"podniebienia miękkiego"},
     {"id":"d","text":"wyrostka kłykciowego stawu skroniowo-żuchwowego"},
     {"id":"e","text":"kości jarzmowej"}
   ]'::jsonb,
 'a',
 $E$Szkliwiak częściej rozwija się w **żuchwie niż w szczęce, głównie w okolicy zatrzonowcowej** (za trzonowcami). Dotyczy zwykle osób w 3.–5. dekadzie życia, bez predylekcji płciowej. Radiologicznie daje jedno- lub wieloogniskowe przejaśnienie i obszar lityczny kości. Lokalizacja w żuchwie i powolny, rozprężający wzrost są typowe dla tego nowotworu.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-nabl-065', 'PAT-NABL',
 'Które stwierdzenia o gruczolakotorbielaku są PRAWDZIWE?
A. jest nowotworem łagodnym
B. tworzy torbielowate przestrzenie wyścielone nabłonkiem
C. najczęściej powstaje w jajniku',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: gruczolakotorbielak jest nowotworem **łagodnym** (A), tworzy **torbielowate przestrzenie wyścielone nabłonkiem** o różnym pochodzeniu (B) i najczęściej powstaje w **jajniku** (C). Jest odmianą gruczolaka o budowie torbielowatej. Jego złośliwy odpowiednik to torbielakogruczolakorak, który nacieka i przerzutuje.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-nabl-066', 'PAT-NABL',
 'Które cechy mikroskopowe są typowe dla raka płaskonabłonkowego?
A. gniazda nabłonka naśladujące nabłonek płaski w desmoplastycznym zrębie
B. perły rogowe i mostki międzykomórkowe
C. komórki sygnetowate z jądrem zepchniętym przez śluz',
 '[
     {"id":"a","text":"tylko C"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"A i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'c',
 $E$Dla raka płaskonabłonkowego typowe są **A** (gniazda nabłonka naśladujące nabłonek płaski we włóknistym, desmoplastycznym zrębie) oraz **B** (perły rogowe i mostki międzykomórkowe). **C jest błędne** – komórki sygnetowate z jądrem zepchniętym przez śluz to cecha raka gruczołowego śluzowego, a nie płaskonabłonkowego. Dlatego „wszystkie” jest pułapką: jedno błędne stwierdzenie ją wyklucza.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-nabl-067', 'PAT-NABL',
 'Czym różni się rak (carcinoma) od gruczolakoraka (adenocarcinoma) pod względem histogenezy?',
 '[
     {"id":"a","text":"rak wywodzi się z nabłonka pokrywającego, a gruczolakorak z nabłonka gruczołowego"},
     {"id":"b","text":"rak wywodzi się z nabłonka gruczołowego, a gruczolakorak z nabłonka pokrywającego"},
     {"id":"c","text":"rak wywodzi się z tkanki łącznej, a gruczolakorak z mięśniówki"},
     {"id":"d","text":"oba wywodzą się z tkanki nerwowej i różnią się tylko lokalizacją"},
     {"id":"e","text":"oba są nowotworami łagodnymi różniącymi się wielkością"}
   ]'::jsonb,
 'a',
 $E$**Rak (carcinoma)** wywodzi się z **nabłonka pokrywającego**, natomiast **gruczolakorak (adenocarcinoma)** – z **nabłonka gruczołowego**. Oba są złośliwymi nowotworami nabłonkowymi, ale różni je tkanka wyjściowa, co przekłada się na obraz mikroskopowy (gniazda płaskie vs struktury gruczołowe). Nowotwory tkanki łącznej to mięsaki, a nie raki – „rak” nie jest pojęciem uniwersalnym dla każdego nowotworu złośliwego.$E$,
 NULL, NULL, 'gen-2026-1', '15');

-- PRZELICZ LICZNIK PAT-NABL (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NABL' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

Zauważam literówkę w 061 (placeholder `a2`) — naprawiam przed audytem:

_[Claude used str_replace]_

_[Claude used bash_tool]_

Sanity **15/15 OK**, opcje abcde poprawne (061 naprawiony). Pozycyjne: **063, 065, 066** zamrażam. Klucz `a10 b2 c1 d1 e1` (a masakrycznie dominuje) → balansuję 12 swapowalnych do całości `a3 b3 c3 d3 e3`, zdejmuję nawias 062:

_[Claude used bash_tool]_

Klucz `a3 b3 c3 d3 e3` — idealnie równo. Długości (8 niezbiorczych, 063/065 to akceptowalne pozycyjne) — finalizuję:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_NABL_cz1_15q.sql**

_[Artifact: pat gen-2026-1 NABL cz1 15q]_

Gotowe — **NABL część 1/3, 15 pytań** (`pat-nabl-053`…`067`). Klucz idealnie równy `3/3/3/3/3`, merytoryka **15/15 OK**.

Po drodze złapałem własną literówkę (placeholder `a2` w 061 — naprawiony na pełną opcję `b`), żeby było jasne.

**Świeże pole = mikroskopia** (baza miała głównie definicje i „najczęstsze nowotwory PL"):
- brodawczak (zrąb + nabłonek), **BCC — palisada bazaloidna**, **perły rogowe** raka płaskonabłonkowego, komórki sygnetowate
- **szkliwiak stomatologiczny na bogato:** odwrócona polaryzacja (palisada, jądra przyśrodkowo), komórki gwiazdkowate, **żuchwa zatrzonowcowo**, nie tworzy szkliwa/zębiny (062–064)
- rak płaskonabłonkowy jamy ustnej — **warga dolna → dno → język** (060, stomatologiczne)

**Opcje zbiorcze z pułapką** (063, 065, 066): w 066 stwierdzenie C (komórki sygnetowate = rak śluzowy, nie płaskonabłonkowy) wywala „wszystkie". Pozycyjne zamroziłem w audycie (nie tasowane przez KNNP). Niuanse: brodawki prawdziwe vs rzekome (rdzeń łącznotkankowy), brodawczak vs rak urotelialny (polaryzacja/atypia).

---

**Postęp: +153 nowych** (z ~278). NABL cz.1 z 3.

Następny **NABL cz.2** — raki narządowe: **rak drobnokomórkowy płuca** (owsiany, neuroendokrynny, nieoperacyjny), **jasnokomórkowy nerki** (komórki jasne — glikogen/lipidy), **rak inwazyjny piersi** (NST, zmiany prekursorowe), **kosmówczak** (trofoblast, β-hCG, bez kosmków), **nasieniak** (podścielisko limfocytarne), **potworniak** (3 listki). Lecę?

## Human

lecisz.

## Assistant

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

_[Claude used view]_

Mam komplet raków narządowych i zarodkowych. Generuję **NABL cz.2 — 15 pytań** (`pat-nabl-068`…`082`): rak drobnokom. płuca, jasnokom. nerki, nasieniak, kosmówczak, potworniak:

**Claude created `pat_gen-2026-1_NABL_cz2_15q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NABL (Nowotwory nabłonkowe)
-- CZĘŚĆ 2/3 — 15 nowych pytań (pat-nabl-068 … pat-nabl-082)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VI+VII (raki narządowe + germinalne).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (16-30, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 067) → start 068.
-- Materiał (rozpiska Ćw. VI): rak drobnokomórkowy płuca, rak jasnokomórkowy nerki, nasieniak,
--   kosmówczak złośliwy, potworniak/torbiel skórzasta.
-- TYP: opcja zbiorcza (076) + dystraktory o jeden niuans. Kombinacje cyfr czystymi numerkami.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nabl-068', 'PAT-NABL',
 'Rak drobnokomórkowy płuca jest nowotworem wywodzącym się z:',
 '[
     {"id":"a","text":"neuroendokrynnych komórek Kulczyckiego"},
     {"id":"b","text":"komórek podstawnych nabłonka oskrzeli"},
     {"id":"c","text":"pneumocytów typu II pęcherzyków płucnych"},
     {"id":"d","text":"komórek mezotelium opłucnej"},
     {"id":"e","text":"fibroblastów zrębu płuca"}
   ]'::jsonb,
 'a',
 $E$Rak drobnokomórkowy płuca to **złośliwy nowotwór neuroendokrynny wywodzący się z komórek Kulczyckiego**. Produkuje polipeptydy o aktywności hormonalnej (m.in. kortyzol, wazopresynę), co tłumaczy częste zespoły paraneoplastyczne. Stanowi ok. 1/5 raków płuca i wykazuje najsilniejszy związek z paleniem tytoniu. Pneumocyty czy mezotelium dają inne nowotwory (gruczolakorak, międzybłoniak).$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-nabl-069', 'PAT-NABL',
 'Który nowotwór płuca wykazuje NAJSILNIEJSZY związek z paleniem tytoniu (ok. 98% przypadków) i lokalizuje się głównie we wnęce?',
 '[
     {"id":"a","text":"rak drobnokomórkowy"},
     {"id":"b","text":"gruczolakorak obwodowy"},
     {"id":"c","text":"rak oskrzelikowo-pęcherzykowy"},
     {"id":"d","text":"rakowiak typowy"},
     {"id":"e","text":"międzybłoniak opłucnej"}
   ]'::jsonb,
 'a',
 $E$Spośród raków płuca **rak drobnokomórkowy** wykazuje najsilniejszy związek z paleniem tytoniu (ok. 98% przypadków) i lokalizuje się wewnątrz- lub okołooskrzelowo, w dużych oskrzelach, obejmując wnękę (70%). Wynika to z drażniącego działania dymu w tych obszarach. Gruczolakoraki rozwijają się obwodowo i słabiej wiążą z paleniem, a rakowiak typowy ma niewielki związek z dymem.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-nabl-070', 'PAT-NABL',
 'Rak drobnokomórkowy płuca szczególnie często wywołuje zespoły paraneoplastyczne, takie jak:',
 '[
     {"id":"a","text":"zespół Cushinga i zespół nieadekwatnego wydzielania wazopresyny (SIADH)"},
     {"id":"b","text":"moczówkę prostą i jawną niedoczynność kory nadnerczy"},
     {"id":"c","text":"niedoczynność tarczycy i hipokortyzolemię"},
     {"id":"d","text":"hemochromatozę i chorobę Wilsona"},
     {"id":"e","text":"bielactwo i łysienie plackowate"}
   ]'::jsonb,
 'a',
 $E$Rak drobnokomórkowy częściej niż inne raki płuca powoduje zespoły paraneoplastyczne, m.in. **zespół Cushinga** (przez ektopową produkcję ACTH/kortyzolu) i **SIADH** (przez wazopresynę). Wynika to z jego neuroendokrynnej natury i zdolności produkcji hormonów polipeptydowych. Daje też zespół rakowiaka, objawy nerwowo-mięśniowe i pałeczkowatość palców – w odróżnieniu od niedoborowych obrazów hormonalnych.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-nabl-071', 'PAT-NABL',
 'Podstawową metodą leczenia raka drobnokomórkowego płuca jest chemioterapia, ponieważ:',
 '[
     {"id":"a","text":"przerzuty są najczęściej obecne już w chwili rozpoznania, a rokowanie jest gorsze niż w rakach niedrobnokomórkowych"},
     {"id":"b","text":"jest to nowotwór miejscowo złośliwy, który nigdy nie daje przerzutów"},
     {"id":"c","text":"rośnie bardzo wolno i pozostaje ograniczony do jednego segmentu płuca"},
     {"id":"d","text":"jest całkowicie niewrażliwy na leczenie systemowe"},
     {"id":"e","text":"zawsze udaje się go doszczętnie wyciąć chirurgicznie we wczesnym stadium"}
   ]'::jsonb,
 'a',
 $E$Chemioterapia jest podstawą leczenia raka drobnokomórkowego, ponieważ **przerzuty są najczęściej obecne już w chwili rozpoznania**, a rokowanie jest gorsze niż w rakach niedrobnokomórkowych. Szybki wzrost i wczesne rozsianie czynią leczenie chirurgiczne rzadko możliwym. Paradoksalnie jest on jednak chemiowrażliwy, co uzasadnia leczenie systemowe jako pierwszoplanowe.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-nabl-072', 'PAT-NABL',
 'Komórka raka drobnokomórkowego płuca w obrazie mikroskopowym jest:',
 '[
     {"id":"a","text":"mała, limfocytopodobna (ok. dwukrotnie większa od limfocytu), z bardzo skąpą cytoplazmą"},
     {"id":"b","text":"duża, wielokątna, z obfitą jasną cytoplazmą bogatą w glikogen"},
     {"id":"c","text":"olbrzymia, wielojądrowa, o eozynochłonnej cytoplazmie"},
     {"id":"d","text":"sześcienna, z rąbkiem szczoteczkowym i jasnym jądrem"},
     {"id":"e","text":"wrzecionowata, układająca się w pęczki o palisadowym układzie"}
   ]'::jsonb,
 'a',
 $E$Komórka raka drobnokomórkowego jest **mała, limfocytopodobna (około dwukrotnie większa od limfocytu), z bardzo skąpą cytoplazmą** i hiperchromatycznym jądrem; komórki układają się w struktury lite, beleczkowe lub warstwowe, z centralną martwicą. Duża jasna komórka z glikogenem to obraz raka jasnokomórkowego nerki, a komórki olbrzymie wielojądrowe – kosmówczaka. Mały rozmiar i skąpa cytoplazma to klucz rozpoznania.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-nabl-073', 'PAT-NABL',
 'Rak jasnokomórkowy nerki wywodzi się z:',
 '[
     {"id":"a","text":"nabłonka cewek nerkowych, różnicując się w kierunku kanalików proksymalnych"},
     {"id":"b","text":"nabłonka przejściowego miedniczki nerkowej"},
     {"id":"c","text":"komórek kłębuszka nerkowego (podocytów)"},
     {"id":"d","text":"komórek aparatu przykłębuszkowego"},
     {"id":"e","text":"torebki włóknistej nerki"}
   ]'::jsonb,
 'a',
 $E$Rak jasnokomórkowy nerki to **najczęstszy** typ histopatologiczny raka nerki, wywodzący się z **nabłonka cewek nerkowych, z różnicowaniem w kierunku kanalików proksymalnych**. Dotyczy dwukrotnie częściej mężczyzn w 6.–7. dekadzie życia. Nowotwory z nabłonka przejściowego miedniczki to raki urotelialne – odrębna jednostka o innej histogenezie i przebiegu.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-nabl-074', 'PAT-NABL',
 'Charakterystyczna „jasność” cytoplazmy komórek raka jasnokomórkowego nerki wynika z obecności:',
 '[
     {"id":"a","text":"lipidów i glikogenu"},
     {"id":"b","text":"złogów amyloidu"},
     {"id":"c","text":"ziaren melaniny"},
     {"id":"d","text":"hemosyderyny"},
     {"id":"e","text":"śluzu obojętnego"}
   ]'::jsonb,
 'a',
 $E$Jasna cytoplazma komórek raka jasnokomórkowego nerki wynika z zawartości **lipidów i glikogenu**, które wypłukują się podczas obróbki preparatu, dając efekt „pustej”, jasnej cytoplazmy. Komórki są wielokątne, o wyraźnych błonach, a guz ma bogatą siateczkę naczyń. Ocena jąderka według klasyfikacji Fuhrmanna służy określeniu stopnia zaawansowania histopatologicznego.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-nabl-075', 'PAT-NABL',
 'Typowy „pstry” wygląd raka jasnokomórkowego nerki na przekroju wynika z tego, że guz jest:',
 '[
     {"id":"a","text":"żółty i lity, z wylewami krwi, martwicą i ogniskami zwyrodnienia torbielowatego, otoczony pseudotorebką"},
     {"id":"b","text":"jednolicie szarobiały, twardy i wyraźnie otorebkowany"},
     {"id":"c","text":"galaretowaty i przejrzysty, wypełniony czystym śluzem"},
     {"id":"d","text":"zbudowany wyłącznie z jednorodnej tkanki tłuszczowej"},
     {"id":"e","text":"drobnoguzkowy, zwapniały i kredowobiały na całym przekroju"}
   ]'::jsonb,
 'a',
 $E$„Pstry” wygląd raka jasnokomórkowego nerki wynika z tego, że guz jest **żółty i lity, z wylewami krwi, martwicą i ogniskami zwyrodnienia torbielowatego, otoczony pseudotorebką**. Żółta barwa odpowiada zawartości lipidów w komórkach. Różnorodność tych elementów na przekroju daje charakterystyczną „pstrą” mozaikę, odróżniającą go od jednorodnych zmian łagodnych.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-nabl-076', 'PAT-NABL',
 'Które z poniższych są czynnikami/stanami predysponującymi do raka jasnokomórkowego nerki?
A. zespół von Hippel-Lindau
B. palenie tytoniu i otyłość
C. stwardnienie guzowate',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione predysponują do raka jasnokomórkowego nerki: zespół **von Hippel-Lindau** (A), **palenie tytoniu i otyłość** (B) oraz **stwardnienie guzowate** (C). Do listy należą też nadciśnienie, przewlekła niewydolność nerek, nabyta choroba torbielowata i rodzinne występowanie. Tło genetyczne (vHL, stwardnienie guzowate) tłumaczy część przypadków rodzinnych i wieloogniskowych.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-nabl-077', 'PAT-NABL',
 'Cechą mikroskopową nasieniaka (seminoma) jest obecność:',
 '[
     {"id":"a","text":"gniazd dużych, jednorodnych komórek o jasnej cytoplazmie, rozdzielonych włóknistymi przegrodami z licznymi limfocytami"},
     {"id":"b","text":"cytotrofoblastu i syncytiotrofoblastu bez podścieliska, z rozległą martwicą"},
     {"id":"c","text":"struktur gruczołowych wypełnionych koloidem z ciałkami piaszczakowatymi"},
     {"id":"d","text":"beleczek hepatocytopodobnych z ciałkami Mallory’ego"},
     {"id":"e","text":"tkanek pochodzących z trzech listków zarodkowych"}
   ]'::jsonb,
 'a',
 $E$Nasieniak – najczęstszy nowotwór germinalny jądra (50%) – mikroskopowo tworzy **gniazda dużych, jednorodnych komórek o jasnej/eozynochłonnej cytoplazmie, rozdzielone włóknistymi przegrodami z licznymi limfocytami** (czasem z grudkami chłonnymi). Bywa też reakcja ziarniniakowa. Obraz cyto- i syncytiotrofoblastu bez podścieliska to kosmówczak, a tkanki z trzech listków – potworniak.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-nabl-078', 'PAT-NABL',
 'Markerem, który może być podwyższony w nasieniaku, jest m.in.:',
 '[
     {"id":"a","text":"fosfataza zasadowa łożyskowa (PLAP) oraz LDH"},
     {"id":"b","text":"antygen karcynoembrionalny (CEA)"},
     {"id":"c","text":"kalcytonina"},
     {"id":"d","text":"chromogranina A jako jedyny marker"},
     {"id":"e","text":"α-fetoproteina (AFP) w 100% przypadków"}
   ]'::jsonb,
 'a',
 $E$W nasieniaku może być podwyższona **fosfataza zasadowa łożyskowa (PLAP) oraz LDH**; u części chorych z komórkami syncytiotrofoblastycznymi bywa też nieznacznie podwyższone β-HCG. Charakterystyczne jest natomiast, że klasyczny nasieniak **nie** produkuje AFP – jej podwyższenie sugeruje inny składnik germinalny. CEA i kalcytonina są markerami innych nowotworów (jelito, rdzeniasty tarczycy).$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-nabl-079', 'PAT-NABL',
 'Które stwierdzenie najlepiej charakteryzuje kosmówczaka (choriocarcinoma)?',
 '[
     {"id":"a","text":"różnicuje się w kierunku trofoblastu, nie tworzy kosmków, a poziom β-HCG jest podwyższony w 100% przypadków"},
     {"id":"b","text":"różnicuje się w kierunku trofoblastu i zawsze tworzy prawidłowe kosmki łożyskowe"},
     {"id":"c","text":"jest łagodnym nowotworem germinalnym o bardzo dobrym rokowaniu"},
     {"id":"d","text":"wywodzi się z komórek cewek nerkowych i produkuje erytropoetynę"},
     {"id":"e","text":"nie wykazuje żadnej aktywności hormonalnej w surowicy"}
   ]'::jsonb,
 'a',
 $E$Kosmówczak to złośliwy nowotwór germinalny **różnicujący się w kierunku trofoblastu, BEZ tworzenia struktur kosmkowych**, z **podwyższonym β-HCG w 100% przypadków**. Brak kosmków odróżnia go od prawidłowej ciąży i zaśniadu mimo związku z trofoblastem. β-HCG służy do rozpoznania i monitorowania leczenia. Jest nowotworem wybitnie złośliwym, a nie łagodnym.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-nabl-080', 'PAT-NABL',
 'Kosmówczak macicy daje przerzuty przede wszystkim drogą:',
 '[
     {"id":"a","text":"krwionośną, najczęściej do płuc"},
     {"id":"b","text":"chłonną, najczęściej do węzłów pachwinowych"},
     {"id":"c","text":"przez ciągłość, wyłącznie do pęcherza moczowego"},
     {"id":"d","text":"wzdłuż pni nerwowych miednicy"},
     {"id":"e","text":"przez płyn mózgowo-rdzeniowy"}
   ]'::jsonb,
 'a',
 $E$Kosmówczak szybko nacieka mięsień macicy i naczynia, dając przerzuty głównie drogą **krwionośną, najczęściej do płuc** (ok. 50%), dalej do pochwy, mózgu, nerki i wątroby; droga limfatyczna jest rzadsza. Często powstaje na podłożu zaśniadu groniastego. Kosmówczaki związane z ciążą, mimo skłonności do przerzutów, dobrze odpowiadają na chemioterapię.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-nabl-081', 'PAT-NABL',
 'Obraz mikroskopowy kosmówczaka tworzą:',
 '[
     {"id":"a","text":"komórki odpowiadające cytotrofoblastowi i syncytiotrofoblastowi, bez podścieliska, z rozległą martwicą i wylewami krwi"},
     {"id":"b","text":"jednorodne komórki z podścieliskiem limfocytarnym i włóknistymi przegrodami"},
     {"id":"c","text":"prawidłowe kosmki łożyskowe pokryte nabłonkiem trofoblastu bez atypii"},
     {"id":"d","text":"gniazda bazaloidne z palisadą obwodową i szczeliną retrakcyjną"},
     {"id":"e","text":"struktury cewkowe z komórkami sygnetowatymi i jeziorami śluzu"}
   ]'::jsonb,
 'a',
 $E$Kosmówczak tworzą **komórki odpowiadające cytotrofoblastowi** (małe, prostokątne, anaplastyczne) **i syncytiotrofoblastowi** (olbrzymie, wielojądrowe, eozynochłonne), **bez podścieliska**, z dużą aktywnością mitotyczną oraz rozległą martwicą i wylewami krwi. Brak kosmków mimo związku z ciążą jest cechą definiującą. Podścielisko limfocytarne to nasieniak, a prawidłowe kosmki – materiał z poronienia, nie kosmówczak.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-nabl-082', 'PAT-NABL',
 'Potworniak (teratoma) jest nowotworem germinalnym, który:',
 '[
     {"id":"a","text":"różnicuje się w tkanki somatyczne pochodzące z jednego lub kilku listków zarodkowych"},
     {"id":"b","text":"różnicuje się wyłącznie w kierunku trofoblastu, bez tworzenia kosmków"},
     {"id":"c","text":"wywodzi się z nabłonka cewek nerkowych proksymalnych"},
     {"id":"d","text":"jest zawsze złośliwy i nigdy nie przyjmuje postaci torbielowatej"},
     {"id":"e","text":"składa się wyłącznie z tkanki nabłonkowej jednego typu"}
   ]'::jsonb,
 'a',
 $E$Potworniak to nowotwór germinalny z pierwotnych komórek płciowych, **różnicujący się w tkanki somatyczne pochodzące z jednego lub kilku listków zarodkowych** (ekto-, endo- i mezodermy). Postać dojrzała (torbiel skórzasta) zawiera m.in. włosy, łój, a nawet zęby, i w jajniku jest zwykle łagodna. Różnicowanie w trzy listki odróżnia go od kosmówczaka (trofoblast) i nasieniaka (jednorodne komórki germinalne).$E$,
 NULL, NULL, 'gen-2026-1', '30');

-- PRZELICZ LICZNIK PAT-NABL (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NABL' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **15/15 OK**, ale klucz `a14 e1` — pisałem poprawną zawsze jako pierwszą opcję. Masowy rebalans 14 swapowalnych (076 zamrożone) do `a3 b3 c3 d3 e3` + nawiasy:

_[Claude used bash_tool]_

Klucz `3/3/3/3/3` idealnie. Długości — sporo długich mikro-opisów (skracam poprawne + wydłużam dystraktory), 11 pozycji:

_[Claude used bash_tool]_

Dwie pozycje zostały (075 — fraza w opcji i wyjaśnieniu; 072 — dystraktor o 1 za krótki). Celuję precyzyjnie w opcje JSON:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_NABL_cz2_15q.sql**

_[Artifact: pat gen-2026-1 NABL cz2 15q]_

Gotowe — **NABL część 2/3, 15 pytań** (`pat-nabl-068`…`082`). Klucz idealnie `3/3/3/3/3`, merytoryka **15/15 OK**.

**Raki narządowe i germinalne** (rozpiska Ćw. VI):
- **rak drobnokomórkowy płuca** — komórki Kulczyckiego (neuroendokrynny), 98% związek z paleniem, zespoły paraneoplastyczne (Cushing/SIADH), chemioterapia bo przerzuty już przy rozpoznaniu, komórka limfocytopodobna
- **rak jasnokomórkowy nerki** — cewki proksymalne, jasna cytoplazma (lipidy+glikogen), „pstry" przekrój, von Hippel-Lindau (076 zbiorcza)
- **nasieniak** — podścielisko limfocytarne, PLAP/LDH (nie AFP — pułapka)
- **kosmówczak** — trofoblast **bez kosmków**, β-hCG 100%, przerzuty krwiopochodne do płuc, cyto+syncytiotrofoblast
- **potworniak** — 3 listki zarodkowe, torbiel skórzasta

Ten batch był „a14 e1" po napisaniu (lgnięcie poprawnej do pierwszej opcji) — rebalans 14 swapowalnych do równego rozkładu, 076 (pozycyjne) zamrożone. Sporo długich mikro-opisów skróconych + dystraktory wydłużone.

---

**Postęp: +168 nowych.** NABL 2/3.

Ostatnia **NABL cz.3** (`083`…`097`) domknie dział: **rak inwazyjny piersi** (NST, zmiany prekursorowe, postać zapalna, węzeł wartowniczy), **rak brodawkowaty tarczycy** (matowe szkło, „oczy sierotki Marysi", ciałka piaszczakowate), **rak wątrobowokomórkowy** (marskość/HBV, ciałka Mallory'ego), gruczolakorak śluzowy (sygnetowate), rakowiak, ziarniszczak (Call-Exner). Lecę?

## Human

lecisz

## Assistant

_[Claude used view]_

_[Claude used view]_

Mam komplet — rak piersi, brodawkowaty tarczycy, wątrobowokomórkowy, rakowiak. Generuję **NABL cz.3 — 15 pytań** (`pat-nabl-083`…`097`), domknięcie działu. Tym razem rozkładam poprawną na różne litery od razu przy pisaniu:

**Claude created `pat_gen-2026-1_NABL_cz3_15q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NABL (Nowotwory nabłonkowe)
-- CZĘŚĆ 3/3 — 15 nowych pytań (pat-nabl-083 … pat-nabl-097)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VI+VII.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (31-45, kontynuacja cz.1-2).
-- NUMERACJA ID kontynuuje po cz.2 (max 082) → start 083.
-- Materiał: rak inwazyjny piersi (LCIS/DCIS, BRCA, postać zapalna), rak brodawkowaty tarczycy
--   (matowe szkło, oczy sierotki Marysi, ciałka piaszczakowate), rak wątrobowokomórkowy
--   (marskość/HBV, ciałka Mallory'ego), rakowiak (APUD, zespół rakowiaka), gruczolakorak śluzowy.
-- TYP: opcje zbiorcze (090, 093) + dystraktory o jeden niuans (LCIS/DCIS, sygnetowate).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- DOMKNIĘCIE DZIAŁU PAT-NABL.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nabl-083', 'PAT-NABL',
 'Najczęstszym typem histopatologicznym raka inwazyjnego piersi (do 80% przypadków) jest:',
 '[
     {"id":"a","text":"rak rdzeniasty"},
     {"id":"b","text":"rak przewodowy (NST, niesklasyfikowany inaczej)"},
     {"id":"c","text":"rak zrazikowy"},
     {"id":"d","text":"rak cewkowy"},
     {"id":"e","text":"rak śluzowy (koloidowy)"}
   ]'::jsonb,
 'b',
 $E$Najczęstszym typem jest **rak przewodowy, niesklasyfikowany inaczej (NST/NOS)** – stanowi do 80% przypadków. Rak zrazikowy obejmuje do 20% chorych, a podtypy cewkowy, rdzeniasty czy śluzowy są rzadkie. Podtypy specyficzne rokują zwykle lepiej niż „zwykły” rak przewodowy. To rozróżnienie ma znaczenie dla rokowania i leczenia.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-nabl-084', 'PAT-NABL',
 'Czym różni się LCIS (rak zrazikowy in situ) od DCIS (rak przewodowy in situ) piersi?',
 '[
     {"id":"a","text":"LCIS jest często obustronny i wieloogniskowy oraz nie tworzy guza, a DCIS jest częściej jednostronny i daje zwapnienia widoczne w mammografii"},
     {"id":"b","text":"LCIS jest jednostronny ze zwapnieniami, a DCIS obustronny bez zwapnień"},
     {"id":"c","text":"oba zawsze przekraczają błonę podstawną i naciekają podścielisko"},
     {"id":"d","text":"LCIS tworzy duży lity guz, a DCIS nigdy nie jest wykrywany radiologicznie"},
     {"id":"e","text":"oba są łagodnymi zmianami niezwiązanymi z ryzykiem raka"}
   ]'::jsonb,
 'a',
 $E$**LCIS** (rak zrazikowy in situ) jest **często obustronny i wieloogniskowy oraz nie tworzy guza**, przez co bywa wykrywany przypadkowo. **DCIS** (rak przewodowy in situ) jest **częściej jednostronny i daje mikrozwapnienia widoczne w mammografii**. Oba są zmianami in situ (nieprzekraczającymi błony podstawnej) i stanowią zmiany prekursorowe raka inwazyjnego. Kluczowy niuans to obustronność/brak guza vs zwapnienia widoczne radiologicznie.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-nabl-085', 'PAT-NABL',
 'Rodzinne przypadki raka piersi (5–10%) najczęściej wiążą się z mutacjami genów:',
 '[
     {"id":"a","text":"APC i KRAS"},
     {"id":"b","text":"RET i VHL"},
     {"id":"c","text":"BRCA1 i BRCA2"},
     {"id":"d","text":"CFTR i HFE"},
     {"id":"e","text":"FMR1 i HTT"}
   ]'::jsonb,
 'c',
 $E$Rodzinne przypadki raka piersi (5–10% wszystkich) najczęściej wiążą się z mutacjami genów **BRCA1 i BRCA2**. Ryzyko zwiększają też zespoły Cowdena i Li-Fraumeni oraz nadekspresja HER2 i mutacje MYC, RAS, RB1, TP53. Geny APC, RET czy VHL wiążą się z innymi nowotworami (jelito, tarczyca rdzeniasta, nerka). BRCA są kluczowe w poradnictwie genetycznym.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-nabl-086', 'PAT-NABL',
 'Objaw „skórki pomarańczy” (peau d’orange) w raku piersi jest skutkiem:',
 '[
     {"id":"a","text":"rogowacenia naskórka nad guzem"},
     {"id":"b","text":"obrzęku limfatycznego skóry przy zajęciu naczyń chłonnych"},
     {"id":"c","text":"masywnego krwawienia podskórnego"},
     {"id":"d","text":"zaniku tkanki tłuszczowej podskórnej"},
     {"id":"e","text":"przerostu gruczołów łojowych skóry piersi"}
   ]'::jsonb,
 'b',
 $E$Objaw „skórki pomarańczy” wynika z **obrzęku limfatycznego skóry przy zajęciu naczyń chłonnych** – skóra jest pociągana w miejscach mieszków włosowych, co daje charakterystyczny wygląd. Towarzyszy zwykle zaawansowanej chorobie z naciekaniem dróg chłonnych. Jest cechą niekorzystną rokowniczo i wiąże się z postacią zapalną raka piersi.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-nabl-087', 'PAT-NABL',
 'Postać zapalna raka piersi charakteryzuje się:',
 '[
     {"id":"a","text":"twardym, dobrze odgraniczonym guzkiem bez zmian skórnych"},
     {"id":"b","text":"obrzmieniem i zaczerwienieniem piersi bez wyczuwalnego guza"},
     {"id":"c","text":"łagodnym przebiegiem i bardzo dobrym rokowaniem"},
     {"id":"d","text":"obecnością licznych torbieli wypełnionych mlekiem"},
     {"id":"e","text":"samoistnym ustępowaniem bez leczenia"}
   ]'::jsonb,
 'b',
 $E$Postać zapalna raka piersi objawia się **obrzmieniem i zaczerwienieniem piersi bez wyczuwalnego guza** – obraz przypomina zapalenie, lecz wynika z masywnego zajęcia naczyń chłonnych skóry przez komórki nowotworowe. Wiąże się z agresywnym przebiegiem i złym rokowaniem. Brak typowego guza może opóźniać rozpoznanie, dlatego wymaga czujności.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-nabl-088', 'PAT-NABL',
 'Najczęstszą lokalizacją raka piersi jest:',
 '[
     {"id":"a","text":"kwadrant górny zewnętrzny (ok. 50% przypadków)"},
     {"id":"b","text":"kwadrant dolny wewnętrzny"},
     {"id":"c","text":"kwadrant dolny zewnętrzny"},
     {"id":"d","text":"okolica fałdu podsutkowego"},
     {"id":"e","text":"wyłącznie brodawka sutkowa"}
   ]'::jsonb,
 'a',
 $E$Najczęstszą lokalizacją raka piersi jest **kwadrant górny zewnętrzny – około 50% przypadków**; część centralna stanowi ok. 20%, a pozostałe kwadranty po ok. 10%. Wynika to z największej masy tkanki gruczołowej w tym obszarze (ogon Spence'a kierujący się ku pasze). Lokalizacja ma znaczenie dla badania palpacyjnego i dróg przerzutowania do węzłów pachowych.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-nabl-089', 'PAT-NABL',
 'Rak piersi drogą krwionośną przerzutuje przede wszystkim do:',
 '[
     {"id":"a","text":"kości (a także płuc, opłucnej i jajników)"},
     {"id":"b","text":"wyłącznie do śledziony"},
     {"id":"c","text":"wyłącznie do trzustki"},
     {"id":"d","text":"przede wszystkim do mięśni szkieletowych"},
     {"id":"e","text":"wyłącznie do tarczycy"}
   ]'::jsonb,
 'a',
 $E$Drogą krwionośną rak piersi przerzutuje przede wszystkim do **kości**, a także do płuc, opłucnej oraz jajników. Drogą chłonną zajmuje natomiast węzły pachowe (kwadranty zewnętrzne) lub okołomostkowe (kwadranty wewnętrzne), a drugą stację stanowią węzły nadobojczykowe. Przerzuty do kości tłumaczą częste bóle kostne i złamania patologiczne w zaawansowanej chorobie.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-nabl-090', 'PAT-NABL',
 'Które cechy jąder komórkowych są charakterystyczne dla raka brodawkowatego tarczycy?
A. obraz „matowego szkła” (równomiernie rozproszona chromatyna)
B. „oczy sierotki Marysi” (centralne przejaśnienie jądra)
C. podłużne bruzdy jądrowe i wpuklenia cytoplazmy',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy cechy są charakterystyczne dla raka brodawkowatego tarczycy: obraz **„matowego szkła”** (równomiernie rozproszona chromatyna) (A), **„oczy sierotki Marysi”** (centralne przejaśnienie jądra) (B) oraz **podłużne bruzdy jądrowe i wpuklenia cytoplazmy** dające pseudoinkluzje (C). To głównie cechy jądrowe, a nie architektura, decydują o rozpoznaniu tego raka. W połowie przypadków obecne są też ciałka piaszczakowate.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-nabl-091', 'PAT-NABL',
 'Ciałka piaszczakowate (psammoma bodies) obecne w ok. połowie przypadków raka brodawkowatego tarczycy to:',
 '[
     {"id":"a","text":"koncentryczne, blaszkowate zwapnienia"},
     {"id":"b","text":"szkliste eozynochłonne wtręty białkowe w cytoplazmie"},
     {"id":"c","text":"złogi amyloidu w podścielisku"},
     {"id":"d","text":"krople tłuszczu w komórkach nowotworowych"},
     {"id":"e","text":"masy keratyny w centrum gniazd"}
   ]'::jsonb,
 'a',
 $E$Ciałka piaszczakowate to **koncentryczne, blaszkowate (warstwowe) zwapnienia** – w raku brodawkowatym tarczycy stwierdza się je w około połowie przypadków i są rzadkie w innych podtypach raka tarczycy. Bywają też obecne w niektórych rakach jajnika i oponiakach. Szkliste wtręty białkowe (ciałka Mallory'ego) czy masy keratyny (perły rogowe) to cechy zupełnie innych nowotworów.$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-nabl-092', 'PAT-NABL',
 'Najsilniej związanym z rakiem brodawkowatym tarczycy czynnikiem ryzyka jest:',
 '[
     {"id":"a","text":"radioterapia (napromienianie okolicy szyi)"},
     {"id":"b","text":"niedobór jodu w diecie"},
     {"id":"c","text":"przewlekłe palenie tytoniu"},
     {"id":"d","text":"nadmierna podaż jodu"},
     {"id":"e","text":"przewlekłe zapalenie gardła"}
   ]'::jsonb,
 'a',
 $E$Najsilniejszy związek wśród raków tarczycy wykazuje **radioterapia (napromienianie okolicy szyi)** – szczególnie w dzieciństwie. Znaczenie mają też czynniki genetyczne (zespół Cowdena, Gardnera). Scyntygraficznie rak brodawkowaty daje „guzek zimny”, a nie powoduje zaburzeń hormonalnych. Niedobór jodu wiąże się raczej z wolem i rakiem pęcherzykowym, a nie brodawkowatym.$E$,
 NULL, NULL, 'gen-2026-1', '40'),

('pat-nabl-093', 'PAT-NABL',
 'Które z poniższych są czynnikami ryzyka raka wątrobowokomórkowego?
A. marskość wątroby (niezależnie od etiologii)
B. zakażenie wirusem zapalenia wątroby typu B
C. aflatoksyny',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy są czynnikami ryzyka raka wątrobowokomórkowego: **marskość** wątroby niezależnie od etiologii (A), zakażenie **HBV** (B) oraz **aflatoksyny** (C). Do listy należą też WZW C, niedobór α-1-antytrypsyny i polichlorek winylu. Geograficzny rozkład zachorowań ściśle wiąże się z rozpowszechnieniem zakażeń HBV. Marskość jest najważniejszym podłożem w krajach o niskim ryzyku.$E$,
 NULL, NULL, 'gen-2026-1', '41'),

('pat-nabl-094', 'PAT-NABL',
 'Ciałka Mallory’ego, które mogą występować w raku wątrobowokomórkowym, to:',
 '[
     {"id":"a","text":"koncentryczne blaszkowate zwapnienia podścieliska"},
     {"id":"b","text":"szkliste, eozynochłonne wtręty cytoplazmatyczne hepatocytów"},
     {"id":"c","text":"złogi hemosyderyny w komórkach Browicza-Kupffera"},
     {"id":"d","text":"jeziora śluzu z komórkami sygnetowatymi"},
     {"id":"e","text":"ziarniniaki z komórek nabłonkowatych"}
   ]'::jsonb,
 'b',
 $E$Ciałka Mallory'ego to **szkliste, eozynochłonne wtręty cytoplazmatyczne** w hepatocytach (skupiska nieprawidłowych białek cytoszkieletu). W dobrze zróżnicowanym raku wątrobowokomórkowym komórki tworzą pogrubiałe beleczki (2–3 warstwy) poprzedzielane sinusoidami i mogą zawierać też złogi α-1-antytrypsyny czy żółci. Ciałka Mallory'ego widuje się również w alkoholowej chorobie wątroby.$E$,
 NULL, NULL, 'gen-2026-1', '42'),

('pat-nabl-095', 'PAT-NABL',
 'Rakowiak (carcinoid) to nowotwór neuroendokrynny, który najczęściej lokalizuje się w:',
 '[
     {"id":"a","text":"wyrostku robaczkowym"},
     {"id":"b","text":"przełyku"},
     {"id":"c","text":"ślince przyusznej"},
     {"id":"d","text":"tarczycy"},
     {"id":"e","text":"nadnerczu"}
   ]'::jsonb,
 'a',
 $E$Rakowiak najczęściej lokalizuje się w **wyrostku robaczkowym** (ok. 35% przypadków), następnie w jelicie cienkim (25%), płucach i oskrzelach oraz żołądku. Wywodzi się z komórek neuroendokrynnych układu APUD i ma potencjalną złośliwość (w nowej terminologii NEN/NET G1–G3). Bywa elementem zespołu mnogiej gruczolakowatości wewnątrzwydzielniczej MEN1.$E$,
 NULL, NULL, 'gen-2026-1', '43'),

('pat-nabl-096', 'PAT-NABL',
 'Zespół rakowiaka, wywołany substancjami hormonalnie czynnymi, objawia się m.in.:',
 '[
     {"id":"a","text":"napadowym rumieńcem, biegunką, objawami astmatycznymi i włóknieniem wsierdzia"},
     {"id":"b","text":"przewlekłym zaparciem, bladością skóry i nadciśnieniem złośliwym"},
     {"id":"c","text":"wielomoczem, wzmożonym pragnieniem i odwodnieniem"},
     {"id":"d","text":"bólami kostnymi, hiperkalcemią i kamicą nerkową"},
     {"id":"e","text":"żółtaczką, świądem skóry i odbarwieniem stolca"}
   ]'::jsonb,
 'a',
 $E$Zespół rakowiaka objawia się m.in. **napadowym rumieńcem (objawy naczynioruchowe), biegunką, objawami astmatycznymi oraz włóknieniem wsierdzia** – prawej komory w rakowiaku obwodowym, lewej w rakowiaku płuca. Wynika z wydzielania substancji wazoaktywnych (m.in. serotoniny). Pełen zespół pojawia się zwykle przy przerzutach do wątroby, gdy mediatory omijają jej metabolizm.$E$,
 NULL, NULL, 'gen-2026-1', '44'),

('pat-nabl-097', 'PAT-NABL',
 'Charakterystyczną komórką gruczolakoraka śluzowego (galaretowatego) jest komórka sygnetowata, czyli komórka, w której:',
 '[
     {"id":"a","text":"obfity śluz wypełnia cytoplazmę i spycha jądro na obwód komórki"},
     {"id":"b","text":"jądro leży centralnie, a cytoplazma jest skąpa i ciemna"},
     {"id":"c","text":"cytoplazma wypełniona jest ziarnami melaniny"},
     {"id":"d","text":"obecne są liczne wakuole tłuszczowe rozpychające jądro"},
     {"id":"e","text":"jądro jest wielopłatowe, a cytoplazma kwasochłonna"}
   ]'::jsonb,
 'a',
 $E$**Komórka sygnetowata** to komórka, w której **obfity śluz wypełnia cytoplazmę i spycha jądro na obwód**, nadając jej wygląd „sygnetu”. Jest charakterystyczna dla gruczolakoraka śluzowego (galaretowatego), w którym komórki nowotworowe „pływają” w jeziorach śluzu. Wakuole tłuszczowe (komórki jasne) czy ziarna melaniny (czerniak) to cechy zupełnie innych nowotworów. Śluz jest tu kluczem rozpoznania.$E$,
 NULL, NULL, 'gen-2026-1', '45');

-- PRZELICZ LICZNIK PAT-NABL (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NABL' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **15/15 OK**. Klucz `a8 b4 c1 e2` (brak d) — balansuję 13 swapowalnych (090, 093 zamrożone) do `a3 b3 c3 d3 e3` + 3 nawiasy:

_[Claude used bash_tool]_

Klucz `3/3/3/3/3` ✓. Długości (11 niezbiorczych) — finalizuję dział:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_NABL_cz3_15q.sql**

_[Artifact: pat gen-2026-1 NABL cz3 15q]_

Gotowe — **NABL część 3/3, 15 pytań** (`pat-nabl-083`…`097`). Klucz idealnie `3/3/3/3/3`, merytoryka **15/15 OK**. **Dział NABL domknięty: +45 nowych** (52→97).

**Materiał cz.3:**
- **rak inwazyjny piersi** — NST 80%, **LCIS vs DCIS** (obustronny/bez guza vs jednostronny/zwapnienia — niuans), BRCA1/2, skórka pomarańczy, postać zapalna, kwadrant górny zewn., przerzuty do kości
- **rak brodawkowaty tarczycy** — „matowe szkło", **„oczy sierotki Marysi"**, bruzdy jądrowe (090 zbiorcza), ciałka piaszczakowate, radioterapia
- **rak wątrobowokomórkowy** — marskość/HBV/aflatoksyny (093 zbiorcza), ciałka Mallory'ego
- **rakowiak** — APUD, wyrostek robaczkowy, zespół rakowiaka (rumieniec/biegunka/włóknienie wsierdzia)
- **gruczolakorak śluzowy** — komórki sygnetowate (097)

---

**Stan ogólny:**

| Dział | Nowych | Baza |
|---|---|---|
| KRA | +40 | 51→91 |
| WST | +38 | 36→74 |
| POST | +28 | 35→63 |
| PRZED | +32 | 23→55 |
| **NABL** | **+45** | 52→97 |
| **Razem** | **+183** | |

Zostają dwa działy: **NIEN** (~45) i **ZAP** (~50, najgrubszy).

Następny **PAT-NIEN (Nowotwory nienabłonkowe)** — rozdz. VIII+IX. Rozpiska: włókniak, tłuszczak, chrzęstniak, mięśniak, naczyniak, **kostniakomięsak**, chłoniak, **Hodgkin**, białaczki, **czerniak**. Mięsaki + nowotwory układu krwiotwórczego + czerniak. Zrobię w **3 częściach** (~15). Lecę z cz.1?

## Human

lecisz

## Assistant

_[Claude used bash_tool]_

NIEN ma **54 pytania** — pokryte definicje mięsaka, tłuszczak, kostniakomięsak, chłoniak/Hodgkin/Reed-Sternberg. **Świeże pole:** chrzęstniak (zero!), **mięśniak gładki/leiomyoma**, **czerniak** (cały — ABCDE, fazy, Breslow), białaczki szczegóły, naczyniak typy, mikroskopia mięsaków. Start ID **055**. Wyciągam rozdz. VIII+IX:

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

Mam komplet — tłuszczak, chrzęstniak, mięśniak gładki, kostniakomięsak. Generuję **NIEN cz.1 — 15 pytań** (`pat-nien-055`…`069`): nowotwory tkanki tłuszczowej/chrzęstnej/mięśniowej/kostnej (łagodne + mięsaki), nacisk na świeże (chrzęstniak, leiomyoma) + mikroskopię:

**Claude created `pat_gen-2026-1_NIEN_cz1_15q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NIEN (Nowotwory nienabłonkowe)
-- CZĘŚĆ 1/3 — 15 nowych pytań (pat-nien-055 … pat-nien-069)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VIII+IX (nowotwory mezenchymalne).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-15).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-NIEN max = 054) → start 055.
-- Świeże pole (baza 54q, gł. definicje mięsaków/chłoniaków): CHRZĘSTNIAK (brak w bazie), MIĘŚNIAK
--   GŁADKI/leiomyoma, mikroskopia (tłuszczak, kostniakomięsak-osteoid), zimowiak, mięśniakomięsak.
-- TYP: opcja zbiorcza (061) + dystraktory o jeden niuans (tłuszczak/zimowiak, mięśniak/mięśniakomięsak).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nien-055', 'PAT-NIEN',
 'Obraz mikroskopowy tłuszczaka (lipoma) przedstawia:',
 '[
     {"id":"a","text":"dojrzałą tkankę tłuszczową otoczoną torebką, z typowych adipocytów o jasnej cytoplazmie i jądrze zepchniętym na obwód"},
     {"id":"b","text":"wrzecionowate komórki w przeplatających się pęczkach, bez atypii"},
     {"id":"c","text":"zraziki macierzy chrząstki szklistej z chondrocytami w jamkach"},
     {"id":"d","text":"eozynochłonny osteoid produkowany przez atypowe komórki"},
     {"id":"e","text":"gniazda komórek bazaloidnych z palisadą obwodową"}
   ]'::jsonb,
 'a',
 $E$Tłuszczak mikroskopowo to **dojrzała tkanka tłuszczowa otoczona torebką, zbudowana z typowych adipocytów o obfitej, jasnej cytoplazmie i jądrze zepchniętym na obwód** komórki. Guzy powierzchowne mają torebkę, głębokie bywają nieotorebkowane. Wrzecionowate pęczki to obraz mięśniaka, a osteoid – kostniakomięsaka. Brak atypii potwierdza łagodny charakter zmiany.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-nien-056', 'PAT-NIEN',
 'Tłuszczak jest najczęstszym łagodnym guzem tkanek miękkich (ok. 1/3 wszystkich) i lokalizuje się najczęściej:',
 '[
     {"id":"a","text":"powierzchownie w tkance podskórnej górnej połowy ciała (tułów, szyja)"},
     {"id":"b","text":"wyłącznie w jamie szpikowej kości długich"},
     {"id":"c","text":"wyłącznie w obrębie mięśnia sercowego"},
     {"id":"d","text":"jedynie w błonie śluzowej przewodu pokarmowego"},
     {"id":"e","text":"wyłącznie wewnątrzczaszkowo w oponach mózgu"}
   ]'::jsonb,
 'a',
 $E$Tłuszczak najczęściej usytuowany jest **powierzchownie w tkance podskórnej, głównie w górnej połowie ciała (tułów, szyja)** – stanowi ok. 1/3 wszystkich guzów tkanek miękkich, zwykle u dorosłych w 6.–7. dekadzie. Rzadziej rośnie w mięśniach, międzymięśniowo czy w narządach wewnętrznych. Lokalizacje takie jak szpik czy mózg są wyjątkowe i nie są typowe.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-nien-057', 'PAT-NIEN',
 'Zimowiak (hibernoma), w odróżnieniu od zwykłego tłuszczaka, wywodzi się z:',
 '[
     {"id":"a","text":"tkanki tłuszczowej brunatnej"},
     {"id":"b","text":"dojrzałej tkanki tłuszczowej żółtej"},
     {"id":"c","text":"chrząstki szklistej nasad kości"},
     {"id":"d","text":"mięśniówki gładkiej naczyń"},
     {"id":"e","text":"tkanki kostnej zbitej"}
   ]'::jsonb,
 'a',
 $E$Zimowiak (hibernoma) wywodzi się z **tkanki tłuszczowej brunatnej** (u człowieka obecnej głównie w życiu płodowym; u części osób pozostają jej resztki). Mikroskopowo ma obfitą siateczkę naczyń i komórki o zwakuolizowanej lub ziarnistej, eozynochłonnej cytoplazmie z centralnie położonym jądrem. To odróżnia go od zwykłego tłuszczaka, zbudowanego z tłuszczu żółtego z jądrem na obwodzie.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-nien-058', 'PAT-NIEN',
 'Chrzęstniak (chondroma) to:',
 '[
     {"id":"a","text":"łagodny nowotwór chrząstki szklistej, najczęściej rosnący w jamie szpikowej (enchondroma)"},
     {"id":"b","text":"złośliwy nowotwór produkujący osteoid bez podłoża chrzęstnego"},
     {"id":"c","text":"łagodny nowotwór tkanki tłuszczowej brunatnej"},
     {"id":"d","text":"złośliwy nowotwór mięśni gładkich macicy"},
     {"id":"e","text":"łagodny nowotwór naczyń krwionośnych skóry"}
   ]'::jsonb,
 'a',
 $E$Chrzęstniak to **łagodny nowotwór chrząstki szklistej**, najczęściej rosnący w **jamie szpikowej (enchondroma – chrzęstniak śródkostny)**, rzadziej na powierzchni kości (chrzęstniak okołokostny). Dotyczy zwykle dorosłych w 3.–5. dekadzie. Produkcja osteoidu cechuje kostniakomięsak, a nie chrzęstniaka – ten tworzy macierz chrzęstną.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-nien-059', 'PAT-NIEN',
 'Najczęstszą lokalizacją chrzęstniaka śródkostnego (enchondroma) są:',
 '[
     {"id":"a","text":"kości rąk i stóp (szkielet obwodowy)"},
     {"id":"b","text":"kości sklepienia czaszki"},
     {"id":"c","text":"trzony kręgów szyjnych"},
     {"id":"d","text":"żebra i mostek"},
     {"id":"e","text":"kości miednicy"}
   ]'::jsonb,
 'a',
 $E$Chrzęstniak śródkostny typowo lokalizuje się w **szkielecie obwodowym – głównie w kościach rąk i stóp**, obejmując przynasady lub nasady kości; rzadziej dotyczy kości długich (częściej postać okołokostna) i płaskich. Makroskopowo to dobrze odgraniczony, zrazikowy, twardy i połyskliwy guz do 3–5 cm. Lokalizacja w drobnych kościach dłoni i stóp jest charakterystyczna.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-nien-060', 'PAT-NIEN',
 'W obrazie mikroskopowym chrzęstniaka widoczne są:',
 '[
     {"id":"a","text":"chondrocyty zatopione w jamkach chrzęstnych w obrębie macierzy chrząstki szklistej, bez cech atypii"},
     {"id":"b","text":"komórki produkujące osteoid z licznymi atypowymi mitozami"},
     {"id":"c","text":"adipocyty o jądrze zepchniętym na obwód komórki"},
     {"id":"d","text":"komórki olbrzymie wielojądrowe typu Reed-Sternberga"},
     {"id":"e","text":"gniazda komórek z palisadą obwodową i szczeliną retrakcyjną"}
   ]'::jsonb,
 'a',
 $E$Mikroskopowo chrzęstniak tworzą **chondrocyty zatopione w jamkach chrzęstnych w obrębie macierzy chrząstki szklistej**, układające się w zraziki rozdzielone przegrodami; komórki mają regularne jądra **bez cech atypii** i przypominają prawidłową chrząstkę. Produkcja osteoidu czy komórki Reed-Sternberga to cechy zupełnie innych nowotworów. Brak atypii odróżnia go od chrzęstniakomięsaka.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-nien-061', 'PAT-NIEN',
 'Z którymi zespołami wiąże się zwiększone ryzyko transformacji złośliwej chrzęstniaków (mnogie zmiany)?
A. zespół Olliera
B. zespół Maffucciego
C. zespół Li-Fraumeni',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'c',
 $E$Mnogie chrzęstniaki ze zwiększonym ryzykiem transformacji złośliwej występują w **zespole Olliera** (A) oraz **zespole Maffucciego** (jednostronne chrzęstniaki i liczne naczyniaki) (B). **Zespół Li-Fraumeni (C)** wiąże się natomiast z kostniakomięsakiem i innymi nowotworami, a nie z chrzęstniakami – dlatego „wszystkie” jest pułapką. W zespole Olliera ryzyko transformacji sięga 5–30%.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-nien-062', 'PAT-NIEN',
 'Mięśniak gładkokomórkowy (leiomyoma) jest najczęstszym łagodnym nowotworem u kobiet po okresie dojrzewania i najczęściej lokalizuje się w:',
 '[
     {"id":"a","text":"trzonie macicy"},
     {"id":"b","text":"szyjce macicy"},
     {"id":"c","text":"jajowodzie"},
     {"id":"d","text":"sromie"},
     {"id":"e","text":"pochwie"}
   ]'::jsonb,
 'a',
 $E$Mięśniak gładkokomórkowy to **najczęstszy łagodny nowotwór u kobiet po okresie dojrzewania** (występuje u niemal połowy kobiet), najczęściej zlokalizowany w **trzonie macicy** (rzadziej w szyjce). Mięśniaki macicy są zwykle mnogie i hormonozależne. Mogą być podśluzówkowe, śródścienne lub podsurowicówkowe i dawać nadmierne krwawienia oraz objawy uciskowe.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-nien-063', 'PAT-NIEN',
 'Wzrost mięśniaków gładkokomórkowych macicy jest stymulowany przez:',
 '[
     {"id":"a","text":"estrogeny i progesteron"},
     {"id":"b","text":"androgeny (testosteron i DHT)"},
     {"id":"c","text":"hormony tarczycy"},
     {"id":"d","text":"kortyzol i aldosteron"},
     {"id":"e","text":"insulinę i glukagon"}
   ]'::jsonb,
 'a',
 $E$Mięśniaki macicy są **hormonozależne – ich wzrost stymulują estrogeny i progesteron**. Tłumaczy to ich rozwój w okresie rozrodczym i tendencję do regresji po menopauzie, gdy poziom tych hormonów spada. Androgeny czy hormony tarczycy nie mają tu znaczenia. Hormonozależność jest podstawą niektórych metod leczenia farmakologicznego.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-nien-064', 'PAT-NIEN',
 'Obraz mikroskopowy mięśniaka gładkokomórkowego macicy przedstawia:',
 '[
     {"id":"a","text":"wrzecionowate komórki naśladujące myometrium, ułożone w przeplatające się pęczki, bez cech atypii"},
     {"id":"b","text":"adipocyty z jądrem zepchniętym na obwód, otoczone torebką"},
     {"id":"c","text":"chondrocyty w jamkach chrzęstnych macierzy szklistej"},
     {"id":"d","text":"komórki produkujące osteoid z licznymi atypowymi mitozami"},
     {"id":"e","text":"struktury gruczołowe wypełnione koloidem z ciałkami piaszczakowatymi"}
   ]'::jsonb,
 'a',
 $E$Mikroskopowo mięśniak tworzą **wrzecionowate komórki naśladujące mięśniówkę gładką (myometrium), ułożone w chaotycznie przeplatające się pęczki, bez cech atypii** – z eozynochłonną cytoplazmą i jądrami o zaokrąglonych końcach. Duża aktywność mitotyczna, atypia, martwica skrzepowa nasuwałyby podejrzenie mięśniakomięsaka. Brak tych cech potwierdza łagodny charakter zmiany.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-nien-065', 'PAT-NIEN',
 'Które cechy mikroskopowe nasuwają podejrzenie mięśniakomięsaka gładkokomórkowego (różnicowanie z łagodnym mięśniakiem)?',
 '[
     {"id":"a","text":"duża aktywność mitotyczna, atypowe mitozy, pleomorfizm i martwica skrzepowa"},
     {"id":"b","text":"jednorodne komórki bez mitoz i bez cech atypii jądrowej"},
     {"id":"c","text":"obecność dojrzałej tkanki tłuszczowej w torebce"},
     {"id":"d","text":"chondrocyty w jamkach chrzęstnych bez atypii"},
     {"id":"e","text":"całkowity brak komórkowości i samego utkania guza"}
   ]'::jsonb,
 'a',
 $E$Podejrzenie mięśniakomięsaka gładkokomórkowego nasuwają **duża aktywność mitotyczna, atypowe mitozy, pleomorfizm komórkowy i martwica skrzepowa** – cechy, które trzeba wykluczyć w różnicowaniu z łagodnym mięśniakiem. Mięśniakomięsak rozwija się głównie w trzonie macicy, jest agresywny i daje przerzuty (najczęściej do płuc). Łagodny mięśniak takich cech nie wykazuje.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-nien-066', 'PAT-NIEN',
 'Kluczowym kryterium rozpoznania kostniakomięsaka (osteosarcoma) w obrazie mikroskopowym jest stwierdzenie:',
 '[
     {"id":"a","text":"osteoidu (eozynochłonnej, szklistej, bezpostaciowej substancji) produkowanego przez komórki nowotworowe"},
     {"id":"b","text":"dojrzałej macierzy chrząstki szklistej z chondrocytami bez atypii"},
     {"id":"c","text":"dojrzałej tkanki tłuszczowej otoczonej torebką"},
     {"id":"d","text":"komórek olbrzymich wielojądrowych typu Reed-Sternberga"},
     {"id":"e","text":"gniazd komórek z obwodową palisadą i szczeliną retrakcyjną"}
   ]'::jsonb,
 'a',
 $E$Kluczem rozpoznania kostniakomięsaka jest znalezienie **osteoidu – eozynochłonnej, szklistej, bezpostaciowej substancji o nieregularnych obrysach – produkowanego przez komórki nowotworowe** (bez podłoża chrzęstnego jako źródła tkanki kostnej). Towarzyszą mu atypia, liczne, w tym atypowe, mitozy oraz naciekający wzrost. To zdolność wytwarzania osteoidu definiuje ten nowotwór.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-nien-067', 'PAT-NIEN',
 'Obraz „trójkąta Codmana” w badaniu radiologicznym kości jest skutkiem:',
 '[
     {"id":"a","text":"uniesienia okostnej przez szybko rosnący nowotwór (kąt między okostną a powierzchnią kości)"},
     {"id":"b","text":"zwapnienia całej jamy szpikowej kości długiej"},
     {"id":"c","text":"obecności licznych ciałek piaszczakowatych w korze"},
     {"id":"d","text":"prawidłowego gojenia złamania przez kostninę"},
     {"id":"e","text":"zaniku kości z poszerzeniem jamy szpikowej"}
   ]'::jsonb,
 'a',
 $E$„Trójkąt Codmana” powstaje wskutek **uniesienia okostnej przez szybko rosnący nowotwór – to kąt między uniesioną okostną a powierzchnią kości**. Jest typowym, choć nieswoistym, radiologicznym wykładnikiem agresywnych zmian kostnych, m.in. kostniakomięsaka. Odzwierciedla tempo wzrostu guza przekraczające zdolność adaptacji okostnej. Nie należy go mylić z gojeniem złamania przez kostninę.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-nien-068', 'PAT-NIEN',
 'Kostniakomięsak daje przerzuty przede wszystkim drogą krwionośną, najczęściej do:',
 '[
     {"id":"a","text":"płuc"},
     {"id":"b","text":"węzłów chłonnych pachowych"},
     {"id":"c","text":"śledziony"},
     {"id":"d","text":"tarczycy"},
     {"id":"e","text":"skóry"}
   ]'::jsonb,
 'a',
 $E$Kostniakomięsak szybko daje przerzuty **drogą krwionośną, najczęściej do płuc** (ok. 98%), rzadziej do innych kości, opłucnej i serca. Jest szybko rosnącym, agresywnym nowotworem, a przerzuty płucne często decydują o rokowaniu. Droga chłonna i przerzuty do węzłów odgrywają tu znacznie mniejszą rolę niż w rakach.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-nien-069', 'PAT-NIEN',
 'Włókniak twardy skóry (dermatofibroma) jest zmianą łagodną, której złośliwym odpowiednikiem fibrohistiocytarnym jest:',
 '[
     {"id":"a","text":"guzowaty włókniakomięsak skóry (dermatofibrosarcoma protuberans)"},
     {"id":"b","text":"kostniakomięsak (osteosarcoma)"},
     {"id":"c","text":"tłuszczakomięsak (liposarcoma)"},
     {"id":"d","text":"mięśniakomięsak prążkowanokomórkowy (rhabdomyosarcoma)"},
     {"id":"e","text":"chrzęstniakomięsak (chondrosarcoma)"}
   ]'::jsonb,
 'a',
 $E$Łagodny włókniak twardy skóry (dermatofibroma, łagodny włóknisty histiocytoma) ma swój złośliwy odpowiednik fibrohistiocytarny w postaci **guzowatego włókniakomięsaka skóry (dermatofibrosarcoma protuberans)**. Pozostałe wymienione mięsaki wywodzą się z innych tkanek (kość, tłuszcz, mięśnie poprzecznie prążkowane, chrząstka). Pokrewieństwo histogenetyczne dotyczy linii fibrohistiocytarnej.$E$,
 NULL, NULL, 'gen-2026-1', '15');

-- PRZELICZ LICZNIK PAT-NIEN (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NIEN' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **15/15 OK**. Klucz `a14 c1` znów (poprawna jako pierwsza opcja). Rebalans 14 swapowalnych (061 zamrożone) do `a3 b3 c3 d3 e3` + 5 nawiasów:

_[Claude used bash_tool]_

Błąd w krotkach (zapomniałem `old='a'`) — pętla padła przed zapisem, plik nietknięty. Poprawiam:

_[Claude used bash_tool]_

Klucz `3/3/3/3/3` ✓, nawiasy zdjęte ✓. Długości (11 niezbiorczych) — finalizuję:

_[Claude used bash_tool]_

Dwie pozycje zostały (fraza w 2 pytaniach + dystraktor o kilka znaków za krótki). Celuję precyzyjnie:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_NIEN_cz1_15q.sql**

_[Artifact: pat gen-2026-1 NIEN cz1 15q]_

Gotowe — **NIEN część 1/3, 15 pytań** (`pat-nien-055`…`069`). Klucz idealnie `3/3/3/3/3`, merytoryka **15/15 OK**.

Po drodze złapałem własny błąd w skrypcie balansującym (krotki bez `old='a'`) — pętla padła przed zapisem, więc plik został nietknięty i poprawiłem za drugim razem. Dobrze, że zapis jest atomowy.

**Świeże pole** (baza miała głównie definicje mięsaków/chłoniaków):
- **chrzęstniak** (zero w bazie) — chrząstka szklista, enchondroma ręce/stopy, chondrocyty w jamkach, zespoły Olliera/Maffucciego (061 zbiorcza z pułapką — Li-Fraumeni nie pasuje)
- **mięśniak gładki/leiomyoma** — najczęstszy łagodny u kobiet, trzon macicy, hormonozależny, wrzecionowate pęczki; vs **leiomyosarcoma** (atypia/martwica — niuans 065)
- **mikroskopia:** tłuszczak (adipocyty), zimowiak (tłuszcz brunatny — niuans 057), **kostniakomięsak = osteoid** (066), trójkąt Codmana (067)

`068` ma jednowyrazową poprawną „płuc" (krótka odpowiedź, o którą prosiłeś).

---

**Postęp: +198 nowych.** NIEN 1/3.

Następny **NIEN cz.2** — **czerniak** (cały: ABCDE, fazy wzrostu radialny/wertykalny, grubość Breslowa, stomatologiczny czerniak błony śluzowej) + **mięsaki tkanek miękkich** (tłuszczakomięsak, mięśniakomięsak prążkowany, MFH/UPS) + **naczyniak** (typy włośniczkowy/jamisty). Lecę?

## Human

lecisz owszem

## Assistant

_[Claude used bash_tool]_

Czerniak (4663+) i naczyniak (4320+) są w rozdziale. Czytam:

_[Claude used view]_

_[Claude used view]_

Mam komplet — czerniak (bardzo bogaty: fazy wzrostu, Breslow/Clark, ABCD, błony śluzowe) i naczyniak. Generuję **NIEN cz.2 — 15 pytań** (`pat-nien-070`…`084`), nacisk na czerniak (świeży w bazie) + stomatologiczny czerniak jamy ustnej:

**Claude created `pat_gen-2026-1_NIEN_cz2_15q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NIEN (Nowotwory nienabłonkowe)
-- CZĘŚĆ 2/3 — 15 nowych pytań (pat-nien-070 … pat-nien-084)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VIII+IX (czerniak, naczyniak).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (16-30, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 069) → start 070.
-- Świeże pole: CZERNIAK (brak w bazie NIEN) — histogeneza, fazy wzrostu, Breslow/Clark, ABCD,
--   postacie, czerniak błon śluzowych (STOMATOLOGICZNE) + naczyniak (włośniczkowy/jamisty).
-- TYP: opcje zbiorcze (077, 078) + dystraktory o jeden niuans (radialna/wertykalna, Breslow/Clark,
--   włośniczkowy/jamisty, amelanotyczny).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nien-070', 'PAT-NIEN',
 'Czerniak złośliwy (melanoma malignum) jest nowotworem różnicującym się w kierunku:',
 '[
     {"id":"a","text":"melanocytów"},
     {"id":"b","text":"keratynocytów warstwy podstawnej"},
     {"id":"c","text":"fibroblastów skóry właściwej"},
     {"id":"d","text":"komórek śródbłonka naczyń"},
     {"id":"e","text":"komórek tucznych"}
   ]'::jsonb,
 'a',
 $E$Czerniak złośliwy różnicuje się w kierunku **melanocytów** – komórek produkujących melaninę. Jest jednym z najbardziej agresywnych nowotworów człowieka: choć rzadszy niż raki podstawno- i płaskonabłonkowy skóry, wiąże się z większym ryzykiem zgonu. Komórki mogą zawierać melaninę lub być bezbarwnikowe (amelanotyczne). Różnicowanie melanocytarne jest tu cechą definiującą.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-nien-071', 'PAT-NIEN',
 'Najważniejszym czynnikiem ryzyka rozwoju czerniaka złośliwego skóry jest:',
 '[
     {"id":"a","text":"nadmierna ekspozycja na promieniowanie słoneczne (szczególnie UVB)"},
     {"id":"b","text":"przewlekłe palenie tytoniu"},
     {"id":"c","text":"zakażenie wirusem HPV typu 16"},
     {"id":"d","text":"dieta bogata w tłuszcze nasycone"},
     {"id":"e","text":"przewlekły kontakt z azbestem"}
   ]'::jsonb,
 'a',
 $E$Najważniejszym czynnikiem ryzyka czerniaka jest **nadmierna ekspozycja na promieniowanie słoneczne, szczególnie UVB** – zwłaszcza sporadyczna, intensywna ekspozycja w dzieciństwie u osób o jasnej karnacji. Istotne są też rodzinny zespół znamion dysplastycznych, Xeroderma pigmentosum i duża liczba znamion. HPV, azbest czy dym tytoniowy wiążą się z innymi nowotworami.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-nien-072', 'PAT-NIEN',
 'Czym różni się faza wzrostu radialnego (poziomego) od wertykalnego (pionowego) w czerniaku?',
 '[
     {"id":"a","text":"w fazie radialnej komórki rosną w naskórku i powierzchownej skórze właściwej bez zdolności do przerzutów, a w wertykalnej przekraczają błonę podstawną i naciekają podścielisko, mogąc dawać przerzuty"},
     {"id":"b","text":"w fazie radialnej komórki natychmiast dają przerzuty odległe, a w wertykalnej pozostają w naskórku"},
     {"id":"c","text":"obie fazy oznaczają wyłącznie wzrost in situ bez naciekania"},
     {"id":"d","text":"faza radialna dotyczy tylko błon śluzowych, a wertykalna tylko skóry"},
     {"id":"e","text":"obie fazy są równoznaczne i nie różnią się rokowaniem"}
   ]'::jsonb,
 'a',
 $E$W **fazie radialnej (poziomej)** komórki czerniaka rosną horyzontalnie w naskórku (in situ) i powierzchownej skórze właściwej, **nie mając jeszcze zdolności do destrukcyjnej inwazji i przerzutów** – możliwa jest nawet regresja. W **fazie wertykalnej (pionowej)**, pojawiającej się średnio po 1–2 latach, komórki **przekraczają błonę podstawną, naciekają podścielisko i mogą dawać przerzuty**. To przejście do fazy pionowej decyduje o złośliwym potencjale.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-nien-073', 'PAT-NIEN',
 'Czerniak guzkowy różni się od pozostałych postaci tym, że:',
 '[
     {"id":"a","text":"nie wykazuje fazy wzrostu poziomego – od początku rośnie pionowo, naciekając podścielisko"},
     {"id":"b","text":"rośnie wyłącznie poziomo i nigdy nie nacieka skóry właściwej"},
     {"id":"c","text":"występuje tylko pod paznokciami dłoni i stóp"},
     {"id":"d","text":"jest zmianą całkowicie łagodną, niezdolną do przerzutów"},
     {"id":"e","text":"zawsze pozostaje czerniakiem in situ"}
   ]'::jsonb,
 'a',
 $E$Czerniak guzkowy **nie wykazuje fazy wzrostu poziomego – od początku rośnie pionowo (wertykalnie), naciekając podścielisko**. Rośnie szybko, może pojawić się w każdej lokalizacji i przybiera postać niebiesko-czarno-brązowego guzka, często z owrzodzeniem. Brak fazy radialnej oznacza wczesny potencjał przerzutowy. Wzrost wyłącznie pod paznokciami cechuje natomiast postać akralną.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-nien-074', 'PAT-NIEN',
 'Czerniak akralny rozwija się typowo w lokalizacji:',
 '[
     {"id":"a","text":"na dłoniach i podeszwach, głównie pod paznokciami"},
     {"id":"b","text":"na owłosionej skórze głowy"},
     {"id":"c","text":"na błonie śluzowej żołądka"},
     {"id":"d","text":"w obrębie gałki ocznej"},
     {"id":"e","text":"w oponach mózgowych"}
   ]'::jsonb,
 'a',
 $E$Czerniak akralny rozwija się **na dłoniach i podeszwach, głównie pod paznokciami**, na podłożu plam soczewicowatych. Mimo powolnego powiększania, wcześnie niż plama soczewicowata złośliwa wchodzi w fazę wzrostu wertykalnego i może dawać przerzuty. Lokalizacja akralna bywa trudna diagnostycznie i rokuje gorzej. Gałka oczna i opony to odrębne, rzadsze lokalizacje czerniaka.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-nien-075', 'PAT-NIEN',
 'Skala Breslowa, najważniejszy czynnik prognostyczny w czerniaku, opiera się na:',
 '[
     {"id":"a","text":"pomiarze grubości nacieku nowotworowego w milimetrach"},
     {"id":"b","text":"liczbie zajętych regionalnych węzłów chłonnych"},
     {"id":"c","text":"ocenie odsetka komórek bezbarwnikowych"},
     {"id":"d","text":"liczbie mnogich ognisk na skórze"},
     {"id":"e","text":"obecności receptorów estrogenowych"}
   ]'::jsonb,
 'a',
 $E$Skala Breslowa opiera się na **pomiarze największej grubości nacieku nowotworowego w milimetrach** – od powierzchni warstwy ziarnistej naskórka w głąb. Czerniaki dzieli się na zmiany o małym (< 0,76 mm), pośrednim (0,76–1,5 mm) i dużym (> 1,5 mm) ryzyku przerzutów i zgonu. Głębokość naciekania jest najważniejszym czynnikiem prognostycznym, ważniejszym niż skala Clarka.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-nien-076', 'PAT-NIEN',
 'Czym różni się skala Breslowa od skali Clarka w ocenie czerniaka?',
 '[
     {"id":"a","text":"Breslow mierzy grubość nacieku w milimetrach, a Clark ocenia głębokość inwazji względem histologicznych warstw skóry"},
     {"id":"b","text":"Breslow ocenia warstwy skóry, a Clark mierzy grubość w milimetrach"},
     {"id":"c","text":"obie skale mierzą wyłącznie średnicę zmiany na powierzchni"},
     {"id":"d","text":"obie skale oceniają liczbę przerzutów do węzłów chłonnych"},
     {"id":"e","text":"obie skale dotyczą tylko czerniaka błon śluzowych"}
   ]'::jsonb,
 'a',
 $E$**Skala Breslowa mierzy grubość nacieku nowotworowego w milimetrach**, natomiast **skala Clarka ocenia głębokość inwazji względem histologicznych warstw skóry** (pięć stopni; stopnie I–II odpowiadają zwykle wzrostowi radialnemu). Skala Clarka ma mniejszą wartość rokowniczą niż Breslowa. Niuans tkwi w jednostce: milimetry grubości kontra anatomiczne warstwy skóry.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-nien-077', 'PAT-NIEN',
 'Reguła „ABCD” oceny znamienia pod kątem czerniaka obejmuje cechy:
A. asymetria (asymmetry)
B. nieregularne granice (borders)
C. zróżnicowanie barwy (color) i powiększająca się średnica (diameter)',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Reguła „ABCD” obejmuje wszystkie wymienione cechy: **asymetrię** zmiany (A), **nieregularne, nieostre granice** (B) oraz **zróżnicowanie barwy i powiększającą się średnicę** (zwłaszcza > 5–6 mm) (C). Są to najważniejsze cechy kliniczne przemawiające za rozwojem czerniaka w znamieniu barwnikowym. Bywa rozszerzana o „E” (ewolucja zmiany w czasie). Ułatwia wczesne wykrycie czerniaka.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-nien-078', 'PAT-NIEN',
 'Które stwierdzenia o czynnikach prognostycznych w czerniaku są PRAWDZIWE?
A. głębokość naciekania jest najważniejszym czynnikiem rokowniczym
B. owrzodzenie na powierzchni zmiany pogarsza rokowanie
C. naciek limfocytarny w obrębie guza rosnącego wertykalnie jest czynnikiem korzystnym',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko A i B"},
     {"id":"c","text":"tylko B i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: **głębokość naciekania** to najważniejszy czynnik rokowniczy (A), **owrzodzenie** pogarsza rokowanie (B), a **naciek limfocytarny** w guzie rosnącym wertykalnie jest czynnikiem korzystnym (C). Do czynników niekorzystnych należą też cechy regresji, duży indeks mitotyczny i angioinwazja, a lepiej rokują kobiety. Głębokość pozostaje osią oceny rokowania.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-nien-079', 'PAT-NIEN',
 'Czerniak błon śluzowych jamy ustnej charakteryzuje się tym, że:',
 '[
     {"id":"a","text":"rokuje niepomyślnie i może mieć postać bezbarwnikową (amelanotyczną)"},
     {"id":"b","text":"jest zmianą całkowicie łagodną o doskonałym rokowaniu"},
     {"id":"c","text":"nigdy nie występuje w postaci bezbarwnikowej"},
     {"id":"d","text":"zawsze ustępuje samoistnie bez leczenia"},
     {"id":"e","text":"wywodzi się z keratynocytów nabłonka wielowarstwowego płaskiego"}
   ]'::jsonb,
 'a',
 $E$Czerniak błon śluzowych jamy ustnej **rokuje niepomyślnie i może mieć postać bezbarwnikową (amelanotyczną)** – wywodzi się z rozsianych w błonie śluzowej prekursorowych komórek melanocytarnych. Postać bezbarwnikowa bywa trudna do rozpoznania, co opóźnia diagnozę. W diagnostyce różnicowej trzeba uwzględnić czerniaka przerzutowego. Ma to istotne znaczenie w praktyce stomatologicznej.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-nien-080', 'PAT-NIEN',
 'Czerniaki skóry powstają najczęściej:',
 '[
     {"id":"a","text":"de novo, w skórze uprzednio niezmienionej"},
     {"id":"b","text":"wyłącznie na podłożu znamion błękitnych bogatokomórkowych"},
     {"id":"c","text":"wyłącznie w bliznach pooparzeniowych"},
     {"id":"d","text":"wyłącznie na podłożu kaszaków skóry"},
     {"id":"e","text":"wyłącznie w obrębie naczyniaków jamistych"}
   ]'::jsonb,
 'a',
 $E$Czerniaki powstają najczęściej **de novo, w skórze uprzednio niezmienionej**, rzadziej w znamionach dysplastycznych, wrodzonych i niektórych nabytych (z komponentem brzeżnym), a bardzo rzadko w znamionach błękitnych bogatokomórkowych. Oznacza to, że brak istniejącego znamienia nie wyklucza czerniaka. Większość zmian nie ma więc rozpoznawalnej zmiany poprzedzającej.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-nien-081', 'PAT-NIEN',
 'Naczyniak (haemangioma) to:',
 '[
     {"id":"a","text":"łagodny nowotwór naczyń krwionośnych, dzielony na postać włośniczkową i jamistą"},
     {"id":"b","text":"złośliwy nowotwór śródbłonka dający wczesne przerzuty"},
     {"id":"c","text":"łagodny nowotwór mięśni gładkich naczyń"},
     {"id":"d","text":"złośliwy nowotwór melanocytów ściany naczyń"},
     {"id":"e","text":"nowotwór neuroendokrynny produkujący aminy naczynioruchowe"}
   ]'::jsonb,
 'a',
 $E$Naczyniak to **łagodny nowotwór naczyń krwionośnych**, tradycyjnie dzielony na postać **włośniczkową (prostą)** – z drobnych naczyń – oraz **jamistą** – z szerokich kanałów naczyniowych wyścielonych śródbłonkiem. Częstą postacią kliniczną jest naczyniak młodzieńczy. Liczne naczyniaki skórne mogą wymagać badania wątroby w celu wykluczenia naczyniaka tego narządu.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-nien-082', 'PAT-NIEN',
 'Czym różni się naczyniak włośniczkowy od jamistego?',
 '[
     {"id":"a","text":"włośniczkowy zbudowany jest z drobnych naczyń, a jamisty z szerokich kanałów naczyniowych"},
     {"id":"b","text":"włośniczkowy zbudowany jest z szerokich kanałów, a jamisty z drobnych naczyń"},
     {"id":"c","text":"oba zbudowane są wyłącznie z mięśniówki gładkiej bez śródbłonka"},
     {"id":"d","text":"oba są złośliwymi nowotworami śródbłonka"},
     {"id":"e","text":"różnią się jedynie lokalizacją, a nie budową naczyń"}
   ]'::jsonb,
 'a',
 $E$Naczyniak **włośniczkowy (prosty)** zbudowany jest z **drobnych naczyń**, natomiast **jamisty** – z **szerokich kanałów naczyniowych wyścielonych śródbłonkiem**. W naczyniaku młodzieńczym obie postacie mogą reprezentować różne fazy jego rozwoju. Niuans tkwi w kalibrze naczyń: wąskie włośniczki kontra szerokie przestrzenie jamiste. Oba są zmianami łagodnymi.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-nien-083', 'PAT-NIEN',
 'Czerniak szerzący się powierzchownie – najczęstsza postać czerniaka – w obrazie mikroskopowym cechuje się:',
 '[
     {"id":"a","text":"obecnością atypowych melanocytów na całej grubości naskórka (rozrost pagetoidalny)"},
     {"id":"b","text":"melanocytami wyłącznie w warstwie podstawnej, bez wnikania wyżej"},
     {"id":"c","text":"całkowitym brakiem komórek barwnikowych w naskórku"},
     {"id":"d","text":"obecnością perełek rogowych w centrum gniazd"},
     {"id":"e","text":"chondrocytami w jamkach chrzęstnych"}
   ]'::jsonb,
 'a',
 $E$Czerniak szerzący się powierzchownie – najczęstsza postać – mikroskopowo cechuje **obecność atypowych melanocytów nie tylko na granicy skórno-naskórkowej, ale na całej grubości naskórka (rozrost pagetoidalny)**. Szybciej niż plama soczewicowata złośliwa przechodzi w czerniaka inwazyjnego. Lokalizuje się głównie na tułowiu i kończynach. Migracja transepidermalna melanocytów jest cechą charakterystyczną.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-nien-084', 'PAT-NIEN',
 'Czerniak amelanotyczny (bezbarwnikowy) to postać, która:',
 '[
     {"id":"a","text":"nie zawiera melaniny, przez co bywa trudna do rozpoznania"},
     {"id":"b","text":"zawiera szczególnie dużo melaniny, co ułatwia rozpoznanie"},
     {"id":"c","text":"jest zawsze zmianą łagodną bez ryzyka przerzutów"},
     {"id":"d","text":"występuje wyłącznie u dzieci do 2. roku życia"},
     {"id":"e","text":"wywodzi się z komórek tucznych skóry"}
   ]'::jsonb,
 'a',
 $E$Czerniak amelanotyczny (bezbarwnikowy) **nie zawiera melaniny, przez co bywa trudny do rozpoznania** – brak typowego brunatnego zabarwienia może sugerować zmianę łagodną lub inny nowotwór, co opóźnia diagnozę. Mimo braku barwnika pozostaje agresywnym, złośliwym nowotworem melanocytarnym. Postacie bezbarwnikowe spotyka się zarówno w skórze, jak i w błonach śluzowych.$E$,
 NULL, NULL, 'gen-2026-1', '30');

-- PRZELICZ LICZNIK PAT-NIEN (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NIEN' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **15/15 OK**. Klucz `a13 d1 e1`. Rebalans 13 swapowalnych (077, 078 zamrożone) do `a3 b3 c3 d3 e3` + 3 nawiasy:

_[Claude used bash_tool]_

Klucz `3/3/3/3/3` ✓. Długości (10 niezbiorczych; 072/076 ekstremalne — skracam poprawne), finalizuję:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_NIEN_cz2_15q.sql**

_[Artifact: pat gen-2026-1 NIEN cz2 15q]_

Gotowe — **NIEN część 2/3, 15 pytań** (`pat-nien-070`…`084`). Klucz idealnie `3/3/3/3/3`, merytoryka **15/15 OK**.

**Czerniak — cały świeży** (baza go nie miała):
- histogeneza (melanocyty), UVB jako najważniejszy czynnik
- **fazy wzrostu:** radialna (pozioma, bez przerzutów, regresja możliwa) vs **wertykalna** (przekracza błonę podstawną, przerzuty) — niuans 072
- postacie: guzkowy (od razu wertykalny), akralny (paznokcie), szerzący powierzchownie (pagetoidalny)
- **Breslow** (grubość mm, najważniejszy prognostyk) vs **Clark** (warstwy skóry) — niuans 076
- **ABCD** znamienia (077 zbiorcza), czynniki prognostyczne (078 zbiorcza)
- **czerniak błon śluzowych jamy ustnej** (079 — stomatologiczne, rokowanie niepomyślne, amelanotyczny)
- czerniak de novo, amelanotyczny (pułapka — brak barwnika ≠ łagodny)

Plus **naczyniak** (włośniczkowy vs jamisty — niuans 082). `070` ma jednowyrazową poprawną „melanocytów".

Pytanie 072 miało poprawną na 198 znaków (cały opis dwóch faz) — skróciłem drastycznie + wydłużyłem dystraktor.

---

**Postęp: +213 nowych.** NIEN 2/3.

Ostatnia **NIEN cz.3** (`085`…`099`) domknie dział: **układ krwiotwórczy** — chłoniaki (B/T, agresywne/indolentne, Burkitt), **Hodgkin** (Reed-Sternberg, podtypy), **białaczki** (ostre/przewlekłe, limfo/szpikowe) + **OUN** (oponiak, glejak) + siatkówczak. Lecę?

## Human

jazda

## Assistant

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

Mam komplet — białaczki (ALL/AML/CLL/CML, Philadelphia), chłoniaki (B/T, agresywne/indolentne), Hodgkin (Reed-Sternberg, podtypy). Generuję **NIEN cz.3 — 15 pytań** (`pat-nien-085`…`099`), domknięcie działu:

**Claude created `pat_gen-2026-1_NIEN_cz3_15q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NIEN (Nowotwory nienabłonkowe)
-- CZĘŚĆ 3/3 — 15 nowych pytań (pat-nien-085 … pat-nien-099)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VIII+IX (układ krwiotwórczy).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (31-45, kontynuacja cz.1-2).
-- NUMERACJA ID kontynuuje po cz.2 (max 084) → start 085.
-- Materiał: chłoniaki (B/T, agresywne/indolentne, mikro), chłoniak Hodgkina (Reed-Sternberg, podtypy,
--   objawy układowe), białaczki (ALL, AML-przerwa białaczkowa, CLL, CML-Philadelphia).
-- TYP: opcja zbiorcza (093) + dystraktory o jeden niuans (agresywne/indolentne, przerwa białaczkowa,
--   CLL/CML, limfatyczna/szpikowa).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- DOMKNIĘCIE DZIAŁU PAT-NIEN.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nien-085', 'PAT-NIEN',
 'Chłoniaki dzielą się zasadniczo na:',
 '[
     {"id":"a","text":"chłoniaki nieziarnicze (non-Hodgkin) oraz chłoniaka ziarniczego Hodgkina"},
     {"id":"b","text":"chłoniaki nabłonkowe oraz mezenchymalne"},
     {"id":"c","text":"chłoniaki łagodne oraz złośliwe"},
     {"id":"d","text":"chłoniaki kostne oraz skórne wyłącznie"},
     {"id":"e","text":"chłoniaki barwnikowe oraz bezbarwnikowe"}
   ]'::jsonb,
 'a',
 $E$Chłoniaki – złośliwe nowotwory układu chłonnego – dzielą się na **chłoniaki nieziarnicze (non-Hodgkin)** oraz **chłoniaka ziarniczego Hodgkina**. W 75% lokalizują się pierwotnie w węzłach chłonnych, w 25% są pozawęzłowe. Istnieje kilkanaście typów, a ustalenie podtypu (fenotypizacja) jest konieczne dla leczenia. Podział na ziarnicze i nieziarnicze jest podstawowy.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-nien-086', 'PAT-NIEN',
 'Większość chłoniaków nieziarniczych wywodzi się z limfocytów:',
 '[
     {"id":"a","text":"B (80–90% przypadków)"},
     {"id":"b","text":"T (80–90% przypadków)"},
     {"id":"c","text":"NK (większość przypadków)"},
     {"id":"d","text":"wyłącznie z makrofagów"},
     {"id":"e","text":"wyłącznie z komórek tucznych"}
   ]'::jsonb,
 'a',
 $E$Większość chłoniaków nieziarniczych wywodzi się z **limfocytów B (80–90%)** – ze względu na hipermutacje zachodzące w grudkach chłonnych; mają tendencję do zajmowania węzłów chłonnych i śledziony. Chłoniaki z limfocytów T i NK stanowią łącznie ok. 12% i częściej zajmują skórę oraz śródpiersie. Przewaga linii B jest cechą charakterystyczną.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-nien-087', 'PAT-NIEN',
 'Czym różnią się chłoniaki agresywne od indolentnych?',
 '[
     {"id":"a","text":"agresywne rozwijają się szybko i gorzej rokują, lecz dobrze odpowiadają na chemioterapię, a indolentne rosną powoli, ale są często nieuleczalne"},
     {"id":"b","text":"agresywne rosną powoli i są zwykle uleczalne, a indolentne rozwijają się gwałtownie"},
     {"id":"c","text":"oba typy rosną identycznie szybko i mają takie samo rokowanie"},
     {"id":"d","text":"agresywne są zawsze łagodne, a indolentne zawsze złośliwe"},
     {"id":"e","text":"różnią się jedynie lokalizacją, a nie tempem wzrostu"}
   ]'::jsonb,
 'a',
 $E$Chłoniaki **agresywne** rozwijają się **szybko i gorzej rokują, ale dobrze odpowiadają na chemioterapię** (możliwe wyleczenie), natomiast **indolentne** rosną **powoli, lecz są często nieuleczalne**. To pozorny paradoks: szybki wzrost czyni komórki wrażliwymi na leczenie cytostatyczne. Tempo wzrostu jest tu kluczowym kryterium klinicznym i rokowniczym.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-nien-088', 'PAT-NIEN',
 'Co odróżnia naciek chłoniaka w węźle chłonnym od odczynowego nacieku zapalnego?',
 '[
     {"id":"a","text":"chłoniak daje naciek monomorficzny (klonalny) z zatarciem struktury węzła, a zapalny jest polimorficzny"},
     {"id":"b","text":"chłoniak daje naciek polimorficzny, a zapalny zawsze monomorficzny"},
     {"id":"c","text":"oba nacieki są identyczne morfologicznie i nie da się ich odróżnić"},
     {"id":"d","text":"chłoniak zachowuje prawidłową strukturę węzła, a zapalny ją zaciera"},
     {"id":"e","text":"oba całkowicie niszczą węzeł bez pozostawienia komórek"}
   ]'::jsonb,
 'a',
 $E$Chłoniak daje **naciek monomorficzny (rozrost klonalny) z zatarciem prawidłowej struktury węzła** – komórki są do siebie podobne morfologicznie. Odczynowy naciek zapalny jest natomiast **polimorficzny** (różnorodny skład komórkowy) i zwykle zachowuje zarys struktury węzła. Ta monomorficzność i klonalność, potwierdzana immunohistochemicznie, jest kluczem rozpoznania chłoniaka.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-nien-089', 'PAT-NIEN',
 'Klasyczna komórka Reed-Sternberga, podstawowe kryterium rozpoznania chłoniaka Hodgkina, charakteryzuje się:',
 '[
     {"id":"a","text":"dwupłatowym jądrem z wyraźnymi jąderkami otoczonymi przejaśnieniem („sowie oczy”)"},
     {"id":"b","text":"pojedynczym małym jądrem bez jąderek"},
     {"id":"c","text":"cytoplazmą wypełnioną melaniną"},
     {"id":"d","text":"jądrem zepchniętym na obwód przez kroplę tłuszczu"},
     {"id":"e","text":"obecnością rąbka szczoteczkowego"}
   ]'::jsonb,
 'a',
 $E$Klasyczna komórka Reed-Sternberga ma **duże, dwupłatowe jądro (symetryczne płaty) z wyraźnymi jąderkami otoczonymi przejaśnieniem – obraz „sowich oczu”**. Jej obecność jest podstawowym kryterium diagnostycznym chłoniaka Hodgkina. Występuje głównie w podtypie mieszanym. Towarzyszą jej inne komórki (Hodgkina, lakunarne, L&H) zależnie od podtypu.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-nien-090', 'PAT-NIEN',
 'Charakterystycznym dla chłoniaka Hodgkina, w odróżnieniu od większości chłoniaków nieziarniczych, jest:',
 '[
     {"id":"a","text":"towarzyszący odczynowy, nienowotworowy naciek zapalny i prawie nigdy zajęcie krwi obwodowej"},
     {"id":"b","text":"stałe zajęcie krwi obwodowej z fazą białaczkową"},
     {"id":"c","text":"brak jakichkolwiek komórek zapalnych w tle"},
     {"id":"d","text":"wywodzenie się z komórek nabłonkowych"},
     {"id":"e","text":"obecność komórek sygnetowatych w jeziorach śluzu"}
   ]'::jsonb,
 'a',
 $E$Dla chłoniaka Hodgkina charakterystyczny jest **towarzyszący odczynowy, nienowotworowy naciek zapalny** (eozynofile, neutrofile, limfocyty, histiocyty) oraz fakt, że **prawie nigdy nie stwierdza się zajęcia krwi obwodowej**. Choroba szerzy się przez kolejne grupy węzłowe i daje objawy układowe. Wykazano jej związek z przebyciem mononukleozy. To odróżnia ją od wielu chłoniaków nieziarniczych.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-nien-091', 'PAT-NIEN',
 'Najczęstszym podtypem klasycznego chłoniaka Hodgkina jest:',
 '[
     {"id":"a","text":"stwardnienie guzkowe (z dominacją komórek lakunarnych)"},
     {"id":"b","text":"postać z zanikiem limfocytów"},
     {"id":"c","text":"postać guzkowa z przewagą limfocytów"},
     {"id":"d","text":"postać z przewagą limfocytów"},
     {"id":"e","text":"postać drobnokomórkowa"}
   ]'::jsonb,
 'a',
 $E$Najczęstszym podtypem klasycznego chłoniaka Hodgkina jest **stwardnienie guzkowe**, w którym dominują **komórki lakunarne**, a włókniste pasma rozdzielają utkanie węzła na guzki. Dotyczy głównie kobiet w wieku 15–40 lat (węzły szyjne dolne, śródpiersia, nadobojczykowe) i dobrze rokuje. Postać z zanikiem limfocytów jest rzadka i rokuje najgorzej.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-nien-092', 'PAT-NIEN',
 'Który podtyp klasycznego chłoniaka Hodgkina rokuje NAJGORZEJ i dotyczy m.in. starszych mężczyzn oraz pacjentów z HIV?',
 '[
     {"id":"a","text":"postać z zanikiem limfocytów (lymphocytic depletion)"},
     {"id":"b","text":"stwardnienie guzkowe"},
     {"id":"c","text":"postać z przewagą limfocytów"},
     {"id":"d","text":"postać guzkowa z przewagą limfocytów"},
     {"id":"e","text":"postać mieszanokomórkowa"}
   ]'::jsonb,
 'a',
 $E$Najgorzej rokuje **postać z zanikiem limfocytów (lymphocytic depletion)** – dotyczy m.in. starszych mężczyzn i pacjentów z HIV. Najlepiej rokuje natomiast postać guzkowa z przewagą limfocytów (mężczyźni poniżej 35 lat). Rokowanie w chłoniaku Hodgkina zależy głównie od zaawansowania klinicznego, ale typ morfologiczny również ma znaczenie. Skrajne podtypy wyznaczają granice rokowania.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-nien-093', 'PAT-NIEN',
 'Które objawy układowe są typowe dla chłoniaka Hodgkina?
A. gorączka i nocne poty
B. utrata masy ciała powyżej 10%
C. uporczywy świąd skóry',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy objawy są typowe dla chłoniaka Hodgkina: **gorączka i nocne poty** (A), **utrata masy ciała powyżej 10%** (B) oraz **uporczywy świąd skóry** (C). Objawy gorączki, nocnych potów i ubytku masy określa się jako objawy „B” i mają znaczenie w ocenie zaawansowania. Towarzyszą szerzeniu się choroby w obrębie układu limfatycznego.$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-nien-094', 'PAT-NIEN',
 'Białaczka (leukemia) to złośliwy nowotwór, który:',
 '[
     {"id":"a","text":"powstaje w szpiku kostnym z komórek układu krwiotwórczego i pierwotnie zajmuje szpik"},
     {"id":"b","text":"wywodzi się z nabłonka gruczołowego przewodów"},
     {"id":"c","text":"powstaje z melanocytów skóry"},
     {"id":"d","text":"wywodzi się z chrząstki szklistej kości"},
     {"id":"e","text":"powstaje z komórek mięśniówki gładkiej"}
   ]'::jsonb,
 'a',
 $E$Białaczka to złośliwy nowotwór **powstający w szpiku kostnym z komórek układu krwiotwórczego**, którego charakterystyczną cechą jest **pierwotne zajęcie szpiku** (z wyparciem prawidłowej hematopoezy). Moment pojawienia się komórek nowotworowych we krwi obwodowej to „faza białaczkowa”. Postać bez zajęcia krwi nazywa się białaczką bezbiałaczkową. Histogeneza krwiotwórcza odróżnia ją od raków czy mięsaków.$E$,
 NULL, NULL, 'gen-2026-1', '40'),

('pat-nien-095', 'PAT-NIEN',
 'Najczęstszą białaczką wieku dziecięcego (ok. 80%) jest:',
 '[
     {"id":"a","text":"ostra białaczka limfoblastyczna (ALL)"},
     {"id":"b","text":"ostra białaczka szpikowa (AML)"},
     {"id":"c","text":"przewlekła białaczka limfatyczna (CLL)"},
     {"id":"d","text":"przewlekła białaczka szpikowa (CML)"},
     {"id":"e","text":"białaczka włochatokomórkowa"}
   ]'::jsonb,
 'a',
 $E$Najczęstszą białaczką wieku dziecięcego (ok. 80%) jest **ostra białaczka limfoblastyczna (ALL)** – T- lub B-komórkowa, dotycząca dzieci i młodych dorosłych. Może przebiegać jako chłoniak limfoblastyczny (częściej z limfocytów T, w śródpiersiu, u młodych chłopców). AML dotyczy głównie dorosłych, a przewlekłe białaczki – osób starszych. Wiek jest ważną wskazówką różnicującą.$E$,
 NULL, NULL, 'gen-2026-1', '41'),

('pat-nien-096', 'PAT-NIEN',
 '„Przerwa białaczkowa” (hiatus leucaemicus) charakterystyczna dla ostrej białaczki to:',
 '[
     {"id":"a","text":"obecność licznych blastów i form dojrzałych przy braku postaci pośrednich"},
     {"id":"b","text":"całkowity brak leukocytów we krwi obwodowej"},
     {"id":"c","text":"obecność wyłącznie dojrzałych granulocytów bez blastów"},
     {"id":"d","text":"równomierna obecność wszystkich stadiów dojrzewania komórek"},
     {"id":"e","text":"obecność komórek sygnetowatych w rozmazie krwi"}
   ]'::jsonb,
 'a',
 $E$„Przerwa białaczkowa” to **obecność licznych blastów oraz postaci dojrzałych przy braku form pośrednich** w rozmazie krwi. Odzwierciedla utratę zdolności komórek nowotworowych do prawidłowego różnicowania w ostrej białaczce – powstają „blasty”, a brakuje stadiów przejściowych. Różni się to od przewlekłej białaczki szpikowej, gdzie obecne są wszystkie stadia dojrzewania. To ważna cecha rozmazu w białaczkach ostrych.$E$,
 NULL, NULL, 'gen-2026-1', '42'),

('pat-nien-097', 'PAT-NIEN',
 'Z przewlekłą białaczką szpikową (CML) charakterystycznie wiąże się:',
 '[
     {"id":"a","text":"chromosom Philadelphia (translokacja 9;22) z genem fuzyjnym BCR-ABL"},
     {"id":"b","text":"delecja genu RB1 na chromosomie 13"},
     {"id":"c","text":"mutacja genu BRCA1"},
     {"id":"d","text":"trisomia chromosomu 21"},
     {"id":"e","text":"mutacja genu APC"}
   ]'::jsonb,
 'a',
 $E$Z przewlekłą białaczką szpikową charakterystycznie (choć nieswoiście) wiąże się **chromosom Philadelphia – wzajemna translokacja między chromosomami 9 i 22 – z powstaniem genu fuzyjnego BCR-ABL**. CML to zespół mieloproliferacyjny ze znacznym powiększeniem śledziony i leukocytozą z dominacją neutrofili i mielocytów. Z czasem może dojść do przełomu blastycznego. BCR-ABL jest celem terapii celowanej.$E$,
 NULL, NULL, 'gen-2026-1', '43'),

('pat-nien-098', 'PAT-NIEN',
 'Przewlekła białaczka limfatyczna (CLL) jest rozrostem:',
 '[
     {"id":"a","text":"małych limfocytów B, któremu często towarzyszy hipogammaglobulinemia i skłonność do infekcji"},
     {"id":"b","text":"niedojrzałych mieloblastów z przewagą linii granulocytarnej"},
     {"id":"c","text":"komórek plazmatycznych produkujących białko monoklonalne"},
     {"id":"d","text":"prekursorów erytrocytów z nadprodukcją krwinek czerwonych"},
     {"id":"e","text":"megakariocytów z nadprodukcją płytek krwi"}
   ]'::jsonb,
 'a',
 $E$Przewlekła białaczka limfatyczna to rozrost **małych limfocytów B** (z zajęciem szpiku, krwi, węzłów i narządów), któremu często towarzyszy **hipogammaglobulinemia ze skłonnością do infekcji bakteryjnych**. Ta sama choroba bez zajęcia krwi to chłoniak z małych limfocytów (SLL). Dotyczy osób po 50. roku życia i może transformować w chłoniaka rozlanego z dużych komórek B. Rozrost linii granulocytarnej cechuje natomiast CML.$E$,
 NULL, NULL, 'gen-2026-1', '44'),

('pat-nien-099', 'PAT-NIEN',
 'Czym różni się naciek białaczki limfatycznej od szpikowej w obrazie mikroskopowym (np. w wątrobie)?',
 '[
     {"id":"a","text":"limfatyczna daje komórki monomorficzne wielkości limfocytu ze skłonnością do grupowania, a szpikowa komórki polimorficzne, rozsiane"},
     {"id":"b","text":"limfatyczna daje komórki polimorficzne i rozsiane, a szpikowa monomorficzne i zgrupowane"},
     {"id":"c","text":"oba nacieki zbudowane są wyłącznie z komórek tłuszczowych"},
     {"id":"d","text":"oba nacieki są identyczne i nie do odróżnienia"},
     {"id":"e","text":"oba nacieki tworzą wyłącznie struktury gruczołowe"}
   ]'::jsonb,
 'a',
 $E$Naciek **białaczki limfatycznej** tworzą **komórki monomorficzne, wielkości zbliżonej do limfocytu, ze skłonnością do ogniskowego grupowania się**, natomiast naciek **białaczki szpikowej** – **komórki polimorficzne, o wysokim stosunku jądrowo-cytoplazmatycznym, rozsiane**. Ta różnica w monomorfizmie i sposobie rozmieszczenia pomaga je rozróżnić w preparacie (np. nacieku w wątrobie). Stanowi praktyczne kryterium mikroskopowe.$E$,
 NULL, NULL, 'gen-2026-1', '45');

-- PRZELICZ LICZNIK PAT-NIEN (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NIEN' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **15/15 OK**. Klucz `a14 e1`. Rebalans 14 swapowalnych (093 zamrożone) do `a3 b3 c3 d3 e3` + 6 nawiasów:

_[Claude used bash_tool]_

Klucz `3/3/3/3/3` ✓, nawiasy zdjęte ✓. Długości (12 niezbiorczych; 087/099/088 ekstremalne — skracam poprawne), finalizuję dział:

_[Claude used bash_tool]_

Jedna fraza w 3 pytaniach (nie wydłużyła 091) + chcę złamać widoczny wzorzec `abcde` na początku ciągu. Naprawiam dystraktor 091 (unikalny) i przełamuję wzorzec swapem pary 087↔090:

_[Claude used bash_tool]_

Wszystko czyste — wzorzec `abcde` złamany (ciąg `abadecbcedabcde`), merytoryka 087/090 po swapie OK. Kopiuję i finalizuję dział:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_NIEN_cz3_15q.sql**

_[Artifact: pat gen-2026-1 NIEN cz3 15q]_

Gotowe — **NIEN część 3/3, 15 pytań** (`pat-nien-085`…`099`). Klucz idealnie `3/3/3/3/3`, merytoryka **15/15 OK**. **Dział NIEN domknięty: +45 nowych** (54→99).

**Układ krwiotwórczy:**
- **chłoniaki** — podział (nieziarnicze + Hodgkin), linia B (80–90%), agresywne vs indolentne (paradoks: szybkie lepiej reagują na chemio — niuans 087), naciek monomorficzny/klonalny vs zapalny polimorficzny (088)
- **Hodgkin** — komórka **Reed-Sternberg** („sowie oczy", 089), naciek odczynowy + prawie nigdy krew (090), stwardnienie guzkowe (najczęstsze), zanik limfocytów (najgorsze rokowanie/HIV), objawy układowe (093 zbiorcza)
- **białaczki** — ALL (80% dziecięcych), AML (**przerwa białaczkowa** — niuans 096), **CML = chromosom Philadelphia / BCR-ABL** (097), CLL (małe limfocyty B, hipogammaglobulinemia), naciek limfatyczny vs szpikowy (099)

Złamałem na końcu widoczny wzorzec `abcde` na początku ciągu klucza (tani swap pary 087↔090, rozkład zachowany).

---

**Stan ogólny — został ostatni dział:**

| Dział | Nowych | Baza |
|---|---|---|
| KRA | +40 | 51→91 |
| WST | +38 | 36→74 |
| POST | +28 | 35→63 |
| PRZED | +32 | 23→55 |
| NABL | +45 | 52→97 |
| **NIEN** | **+45** | 54→99 |
| **Razem** | **+228** | |

Zostaje **PAT-ZAP (Zapalenia)** — rozdz. X+XI+XII, najgrubszy dział (~50 pytań). Rozpiska: ropne zap. opon, odoskrzelowe/płatowe zap. płuc, włóknikowe zap. osierdzia, zap. wyrostka, promienica, aspergiloza, marskość, odmiedniczkowe zap. nerek, Hashimoto, gruźlica, sarkoidoza. Zrobię w **3–4 częściach**. Lecę z cz.1?

## Human

jazda, ostatnie

## Assistant

Ostatni dział. **PAT-ZAP (Zapalenia)** — inspekcja:

_[Claude used bash_tool]_

ZAP ma **48 pytań** — pokryte gruźlica, promienica, Hashimoto, toczeń, RZS, Pneumocystis. **Świeże pole:** zapalenie ogólne (5 cech kardynalnych, typy wysięku), **włóknikowe zap. osierdzia** (serce kosmate — zero!), **aspergiloza** (zero), **odmiedniczkowe zap. nerek** (zero), płatowe zap. płuc (stadia), sarkoidoza szczegóły. Start ID **049**. Wyciągam rozdz. X+XI+XII:

_[Claude used bash_tool]_

_[Claude used view]_

Mam materiał. Generuję **ZAP cz.1 — 17 pytań** (`pat-zap-049`…`065`): zapalenie ogólne (podziały, wysięki, ropne) + ropne zap. opon + wyrostek:

**Claude created `pat_gen-2026-1_ZAP_cz1_17q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-ZAP (Zapalenia)
-- CZĘŚĆ 1/3 — 17 nowych pytań (pat-zap-049 … pat-zap-065)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. X-XII (Chrabańska) — zapalenie ogólne, ropne.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-17).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-ZAP max = 048) → start 049.
-- Świeże pole (baza 48q, gł. gruźlica/promienica/autoimmun): ZAPALENIE OGÓLNE (podział Lubarscha,
--   typy wysięku, ropień/ropowica/ropniak), ropne zap. opon, zap. wyrostka.
-- TYP: opcje zbiorcze (051, 055, 064) + dystraktory o jeden niuans (ropień/ropowica, ostre/przewlekłe).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-zap-049', 'PAT-ZAP',
 'Zapalenie (inflammatio) jako proces patomorfologiczny stanowi łącznie zespół:',
 '[
     {"id":"a","text":"zaburzeń w krążeniu, zmian wstecznych i zmian postępowych"},
     {"id":"b","text":"wyłącznie zaburzeń w krążeniu krwi"},
     {"id":"c","text":"wyłącznie zmian nowotworowych"},
     {"id":"d","text":"wyłącznie wad rozwojowych"},
     {"id":"e","text":"wyłącznie zaburzeń hormonalnych"}
   ]'::jsonb,
 'a',
 $E$Zapalenie to reakcja tkanki i całego ustroju na szkodliwy bodziec, stanowiąca łącznie **zespół zaburzeń w krążeniu, zmian wstecznych i zmian postępowych**. Te trzy komponenty współwystępują w różnych proporcjach, co jest podstawą podziału patomorfologicznego. Trwa od zadziałania bodźca do wyzdrowienia i naprawy uszkodzeń. To wieloskładnikowy proces, a nie pojedyncze zjawisko.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-zap-050', 'PAT-ZAP',
 'Podział patomorfologiczny zapaleń według Lubarscha (zależnie od dominujących zmian) wyróżnia zapalenia:',
 '[
     {"id":"a","text":"uszkadzające, wysiękowe i wytwórcze"},
     {"id":"b","text":"ostre, podostre i przewlekłe"},
     {"id":"c","text":"fizyczne, chemiczne i biologiczne"},
     {"id":"d","text":"surowicze, włóknikowe i ropne"},
     {"id":"e","text":"swoiste i nieswoiste"}
   ]'::jsonb,
 'a',
 $E$Podział Lubarscha opiera się na tym, które zmiany przeważają, i wyróżnia zapalenia **uszkadzające** (dominują zmiany wsteczne), **wysiękowe** (dominują zaburzenia w krążeniu) oraz **wytwórcze** (dominują zmiany postępowe). Podział na ostre/podostre/przewlekłe jest kliniczny, a na fizyczne/chemiczne/biologiczne – etiologiczny. To rozróżnienie kryteriów jest częstą pułapką.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-zap-051', 'PAT-ZAP',
 'Które z poniższych należą do zapaleń WYSIĘKOWYCH (wg rodzaju wysięku)?
A. surowicze i włóknikowe
B. ropne i krwotoczne
C. zgorzelinowe',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są zapaleniami wysiękowymi według rodzaju wysięku: **surowicze i włóknikowe** (A), **ropne i krwotoczne** (B) oraz **zgorzelinowe** (C). Podział ten zależy od charakteru płynu wysiękowego gromadzącego się w tkance. Każdy typ wysięku ma odmienny obraz morfologiczny i znaczenie kliniczne. To pełna lista pięciu klasycznych typów wysięku.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-zap-052', 'PAT-ZAP',
 'Ropień (abscessus) to:',
 '[
     {"id":"a","text":"głębokie, ograniczone ropne zapalenie z miejscowym nagromadzeniem ropy w jamie powstałej przez rozpad tkanek"},
     {"id":"b","text":"głębokie, rozlane ropne zapalenie szerzące się w tkankach"},
     {"id":"c","text":"powierzchowne, ograniczone nagromadzenie ropy w naturalnej jamie ciała"},
     {"id":"d","text":"powierzchowny, rozlany wyciek ropy z błony śluzowej"},
     {"id":"e","text":"jałowe nagromadzenie płynu surowiczego w tkance"}
   ]'::jsonb,
 'a',
 $E$**Ropień (abscessus)** to **głębokie, ograniczone ropne zapalenie** z miejscowym nagromadzeniem ropy w jamie powstałej wskutek rozpadu (martwicy rozpływnej) tkanek. Różni się od **ropowicy (phlegmone)** – głębokiego, rozlanego zapalenia ropnego szerzącego się w tkankach. Powierzchowne, ograniczone nagromadzenie ropy w naturalnej jamie ciała to ropniak (empyema). Kluczowe jest rozróżnienie: ograniczony vs rozlany, głęboki vs powierzchowny.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-zap-053', 'PAT-ZAP',
 'Ropowica (phlegmone), w odróżnieniu od ropnia, jest zapaleniem ropnym:',
 '[
     {"id":"a","text":"głębokim i rozlanym, szerzącym się w tkankach bez wyraźnego odgraniczenia"},
     {"id":"b","text":"głębokim, lecz ściśle ograniczonym torebką"},
     {"id":"c","text":"powierzchownym i ograniczonym do naturalnej jamy ciała"},
     {"id":"d","text":"jałowym, bez udziału drobnoustrojów"},
     {"id":"e","text":"dotyczącym wyłącznie błon surowiczych"}
   ]'::jsonb,
 'a',
 $E$**Ropowica (phlegmone)** to zapalenie ropne **głębokie i rozlane, szerzące się w tkankach bez wyraźnego odgraniczenia** – w przeciwieństwie do ropnia, który jest ograniczony. Brak otorbienia sprzyja szybkiemu rozprzestrzenianiu się procesu. Powierzchowne, ograniczone nagromadzenie ropy w jamie ciała to ropniak. Niuans tkwi w słowie „rozlane” kontra „ograniczone”.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-zap-054', 'PAT-ZAP',
 'Przyporządkuj postaci zapalenia ropnego — które przyporządkowanie jest PRAWIDŁOWE?
A. ropniak (empyema) – powierzchowne, ograniczone (jama ciała)
B. ropień (abscessus) – głębokie, ograniczone
C. ropowica (phlegmone) – głębokie, rozlane',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie przyporządkowania są prawidłowe: **ropniak (empyema)** to zapalenie powierzchowne i ograniczone w naturalnej jamie ciała (A), **ropień (abscessus)** – głębokie i ograniczone (B), a **ropowica (phlegmone)** – głębokie i rozlane (C). Powierzchowne rozlane zapalenie ropne to natomiast ropotok (pyorrhoea). Klasyfikacja opiera się na głębokości i sposobie odgraniczenia procesu ropnego.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-zap-055', 'PAT-ZAP',
 'Do klasycznych objawów (cech) miejscowych zapalenia NIE należy:',
 '[
     {"id":"a","text":"niedokrwistość (anaemia)"},
     {"id":"b","text":"zaczerwienienie (rubor)"},
     {"id":"c","text":"ocieplenie (calor)"},
     {"id":"d","text":"obrzęk (tumor)"},
     {"id":"e","text":"ból (dolor)"}
   ]'::jsonb,
 'a',
 $E$Klasyczne miejscowe cechy zapalenia to **zaczerwienienie (rubor), ocieplenie (calor), obrzęk (tumor), ból (dolor)** oraz upośledzenie funkcji (functio laesa). **Niedokrwistość (anaemia)** nie należy do nich – jest objawem ogólnoustrojowym wielu chorób, nie miejscowym wykładnikiem zapalenia. Cztery pierwsze cechy opisał już Celsus, a piątą dodał Galen.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-zap-056', 'PAT-ZAP',
 'Komórką dominującą w nacieku w OSTRYM zapaleniu jest:',
 '[
     {"id":"a","text":"granulocyt obojętnochłonny (neutrofil)"},
     {"id":"b","text":"limfocyt"},
     {"id":"c","text":"plazmocyt"},
     {"id":"d","text":"makrofag"},
     {"id":"e","text":"komórka tuczna"}
   ]'::jsonb,
 'a',
 $E$W ostrym zapaleniu dominującą komórką nacieku jest **granulocyt obojętnochłonny (neutrofil)** – migruje on jako pierwszy do ogniska zapalnego i odpowiada za fagocytozę oraz tworzenie wysięku ropnego. W zapaleniu przewlekłym przeważają natomiast limfocyty, plazmocyty i makrofagi. Skład komórkowy nacieku jest wskazówką co do czasu trwania procesu.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-zap-057', 'PAT-ZAP',
 'Naciek zapalny złożony głównie z limfocytów, plazmocytów i makrofagów jest charakterystyczny dla zapalenia:',
 '[
     {"id":"a","text":"przewlekłego"},
     {"id":"b","text":"nadostrego"},
     {"id":"c","text":"ostrego ropnego"},
     {"id":"d","text":"ostrego surowiczego"},
     {"id":"e","text":"ostrego krwotocznego"}
   ]'::jsonb,
 'a',
 $E$Naciek z **limfocytów, plazmocytów i makrofagów** jest typowy dla zapalenia **przewlekłego** – odzwierciedla przewagę reakcji komórkowej i procesów naprawczych (włóknienie). W zapaleniu ostrym dominują natomiast neutrofile. Skład nacieku (komórki „przewlekłe” vs neutrofile) pozwala ocenić charakter i czas trwania procesu zapalnego.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-zap-058', 'PAT-ZAP',
 'Ropne zapalenie opon mózgowo-rdzeniowych obejmuje przede wszystkim:',
 '[
     {"id":"a","text":"oponę miękką i pajęczą oraz przestrzeń podpajęczynówkową"},
     {"id":"b","text":"wyłącznie oponę twardą"},
     {"id":"c","text":"wyłącznie istotę białą mózgu"},
     {"id":"d","text":"wyłącznie układ komorowy mózgu"},
     {"id":"e","text":"wyłącznie korę móżdżku"}
   ]'::jsonb,
 'a',
 $E$Ropne zapalenie opon obejmuje przede wszystkim **oponę miękką i pajęczą oraz przestrzeń podpajęczynówkową** – to powierzchowne, ograniczone zapalenie ropne. Gdy proces przechodzi na mózg, mówimy o zapaleniu opon i mózgu. Wysięk ropny może wnikać do układu komorowego. Lokalizacja w oponach miękkich, a nie twardej, jest charakterystyczna.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-zap-059', 'PAT-ZAP',
 'Ropne zapalenie opon mózgowo-rdzeniowych najczęściej powstaje wskutek:',
 '[
     {"id":"a","text":"przeniknięcia drobnoustrojów m.in. z ropnego zapalenia ucha środkowego, zatok lub wyrostka sutkowatego"},
     {"id":"b","text":"przewlekłego niedoboru jodu w diecie"},
     {"id":"c","text":"reakcji autoimmunologicznej przeciw mielinie"},
     {"id":"d","text":"długotrwałej ekspozycji na promieniowanie słoneczne"},
     {"id":"e","text":"zaburzeń gospodarki lipidowej"}
   ]'::jsonb,
 'a',
 $E$Ropne zapalenie opon jest efektem **przeniknięcia drobnoustrojów do płynu mózgowo-rdzeniowego** – m.in. drogą krwiopochodną lub przez ciągłość z **ropnego zapalenia ucha środkowego, zatok przynosowych czy wyrostka sutkowatego**. Stąd znaczenie leczenia tych ognisk pierwotnych. Czynniki autoimmunologiczne czy metaboliczne nie są tu przyczyną. Bliskość anatomiczna ognisk laryngologicznych ma kluczowe znaczenie.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-zap-060', 'PAT-ZAP',
 'Wysięk w ropnym zapaleniu opon mózgowo-rdzeniowych składa się głównie z:',
 '[
     {"id":"a","text":"bardzo licznych obumarłych i żywych granulocytów obojętnochłonnych"},
     {"id":"b","text":"dojrzałych komórek tłuszczowych"},
     {"id":"c","text":"komórek nabłonkowatych i olbrzymich Langhansa"},
     {"id":"d","text":"erytrocytów bez komórek zapalnych"},
     {"id":"e","text":"złogów amyloidu"}
   ]'::jsonb,
 'a',
 $E$Wysięk ropny w zapaleniu opon składa się głównie z **bardzo licznych obumarłych i żywych granulocytów obojętnochłonnych** (neutrofili), gromadzących się w przestrzeni podpajęczynówkowej, zwłaszcza wokół naczyń. Makroskopowo daje to żółtawą treść ropną na oponach miękkich. Komórki nabłonkowate i olbrzymie Langhansa to natomiast cecha zapalenia ziarniniakowego (gruźlica), a nie ropnego.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-zap-061', 'PAT-ZAP',
 'Do groźnych powikłań ropnego zapalenia opon mózgowo-rdzeniowych należą m.in.:',
 '[
     {"id":"a","text":"ropnie mózgu oraz zakrzepica żył opon miękkich"},
     {"id":"b","text":"łagodne wole guzkowe tarczycy"},
     {"id":"c","text":"kamica nerkowa i moczowodowa"},
     {"id":"d","text":"stłuszczenie wątroby"},
     {"id":"e","text":"rozedma zastępcza płuc"}
   ]'::jsonb,
 'a',
 $E$Do groźnych powikłań ropnego zapalenia opon należą **ropnie mózgu** (w przypadkach piorunujących, gdy wysięk wnika do tkanki mózgowej) oraz **zakrzepica żył opon miękkich** (przy zapaleniu ich ścian i zamknięciu światła). Mogą prowadzić do ogniskowych zmian neurologicznych i zawałów. Powikłania te wynikają z bliskości anatomicznej opon, mózgu i naczyń.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-zap-062', 'PAT-ZAP',
 'Najczęstszą przyczyną ostrego zapalenia wyrostka robaczkowego jest:',
 '[
     {"id":"a","text":"niedrożność światła wyrostka, najczęściej przez masy lub kamienie kałowe"},
     {"id":"b","text":"reakcja autoimmunologiczna przeciw błonie śluzowej"},
     {"id":"c","text":"zakażenie wirusem brodawczaka ludzkiego (HPV)"},
     {"id":"d","text":"przewlekły niedobór witaminy C"},
     {"id":"e","text":"metaplazja płaskonabłonkowa nabłonka jelitowego"}
   ]'::jsonb,
 'a',
 $E$Ostre zapalenie wyrostka robaczkowego w większości przypadków wiąże się z **niedrożnością jego światła – najczęściej przez masy lub kamienie kałowe** (rzadziej przerost tkanki limfatycznej, ciało obce). Wzrost ciśnienia i zastój zawartości upośledzają ukrwienie i sprzyjają namnażaniu bakterii. Prowadzi to do ropnego nacieku ściany. Niedrożność światła jest mechanizmem wyjściowym choroby.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-zap-063', 'PAT-ZAP',
 'Aby rozpoznać ostre zapalenie wyrostka robaczkowego w badaniu mikroskopowym, konieczne jest stwierdzenie:',
 '[
     {"id":"a","text":"nacieku z granulocytów obojętnochłonnych w błonie mięśniowej ściany wyrostka"},
     {"id":"b","text":"ziarniniaków z martwicą serowatą"},
     {"id":"c","text":"złogów amyloidu w błonie śluzowej"},
     {"id":"d","text":"metaplazji jelitowej nabłonka"},
     {"id":"e","text":"komórek olbrzymich typu Reed-Sternberga"}
   ]'::jsonb,
 'a',
 $E$Rozpoznanie ostrego zapalenia wyrostka wymaga stwierdzenia **nacieku z granulocytów obojętnochłonnych w błonie mięśniowej (muscularis) ściany wyrostka** – sam wysięk ropny w świetle nie wystarcza. Naciek neutrofilowy obejmujący warstwę mięśniową potwierdza prawdziwe zapalenie ściany. Ziarniniaki czy amyloid dotyczą zupełnie innych procesów. To naciek ściany, a nie treść światła, jest kryterium.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-zap-064', 'PAT-ZAP',
 'Które z poniższych są możliwymi ZEJŚCIAMI (następstwami) zapalenia?
A. powrót do stanu prawidłowego
B. uformowanie ropnia
C. zdrowienie przez włóknienie i wytworzenie blizny',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są możliwymi zejściami zapalenia: **powrót do stanu prawidłowego** (A), **uformowanie ropnia** (B) oraz **zdrowienie przez włóknienie i wytworzenie blizny** (C). Wynik zależy od rozległości uszkodzenia i zdolności regeneracyjnej tkanki. Włóknienie pojawia się tam, gdzie pełna regeneracja jest niemożliwa. To spektrum następstw obejmuje zarówno powrót do normy, jak i trwałe uszkodzenie.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-zap-065', 'PAT-ZAP',
 'Podział ETIOLOGICZNY zapaleń wyróżnia zapalenia:',
 '[
     {"id":"a","text":"fizyczne, chemiczne i biologiczne"},
     {"id":"b","text":"ostre, podostre i przewlekłe"},
     {"id":"c","text":"uszkadzające, wysiękowe i wytwórcze"},
     {"id":"d","text":"surowicze, włóknikowe i ropne"},
     {"id":"e","text":"swoiste i nieswoiste"}
   ]'::jsonb,
 'a',
 $E$Podział etiologiczny zapaleń wyróżnia zapalenia **fizyczne, chemiczne i biologiczne** (te ostatnie najczęściej wywołane przez bakterie, wirusy, grzyby). Podział na ostre/podostre/przewlekłe jest kliniczny, na uszkadzające/wysiękowe/wytwórcze – patomorfologiczny (Lubarscha), a na surowicze/włóknikowe/ropne – wg rodzaju wysięku. Rozróżnianie kryteriów podziału to częsta pułapka egzaminacyjna.$E$,
 NULL, NULL, 'gen-2026-1', '17');

-- PRZELICZ LICZNIK PAT-ZAP (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-ZAP' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

## Assistant

_[Claude used bash_tool]_

Sanity **17/17 OK**. Klucz `a14 e3`. Rebalans 14 swapowalnych (051/054/064 zamrożone) do `a4 b4 c3 d3 e3` + 1 nawias:

_[Claude used bash_tool]_

Klucz `4/4/3/3/3` ✓. Długości (12 niezbiorczych; 052/059 ekstremalne — skracam poprawne), finalizuję:

_[Claude used bash_tool]_

Cztery zostały (wieloznaczne frazy po swapach). Celuję precyzyjnie z weryfikacją unikalności:

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Ostatnia (`050` — fraza w 2 pytaniach o podziałach). Celuję dystraktor z kontekstem `id`:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_ZAP_cz1_17q.sql**

_[Artifact: pat gen-2026-1 ZAP cz1 17q]_

Gotowe — **ZAP część 1/3, 17 pytań** (`pat-zap-049`…`065`). Klucz idealnie `4/4/3/3/3`, merytoryka **17/17 OK**.

**Zapalenie ogólne** (świeże pole — baza miała głównie konkretne jednostki):
- istota zapalenia (krążenie + wsteczne + postępowe), **podział Lubarscha** (uszkadzające/wysiękowe/wytwórcze), etiologiczny (fizyczne/chemiczne/biologiczne) — z pułapką mylenia kryteriów podziału
- **typy wysięku** (surowiczy/włóknikowy/ropny/krwotoczny/zgorzelinowy — 051 zbiorcza)
- **ropień vs ropowica vs ropniak** (głęboki ograniczony / głęboki rozlany / powierzchowny — niuanse 052/053 + 054 zbiorcza)
- 5 cech kardynalnych (anaemia NIE należy — 055), ostre = neutrofile vs przewlekłe = limfocyty/plazmocyty (niuans 057)
- **ropne zap. opon** (opona miękka/pajęcza, droga z ucha/zatok/wyrostka sutkowatego, neutrofile, powikłania — ropnie mózgu/zakrzepica)
- **zap. wyrostka** (niedrożność/kamienie kałowe, naciek neutrofilowy *błony mięśniowej* jako kryterium — 063)

Sporo wieloznacznych fraz przy długościach (te same nazwy podziałów w kilku pytaniach) — celowałem dystraktory z kontekstem `id`, żeby trafić właściwe pytanie.

---

**Postęp: +245 nowych.** ZAP 1/3.

Następna **ZAP cz.2** (`066`…`082`) — **zapalenia narządowe:** płatowe zap. płuc (stadia: nawał → zwątrobienie czerwone/szare → rozejście), odoskrzelowe, **włóknikowe zap. osierdzia** (serce kosmate — zero w bazie), **aspergiloza** (zero), **odmiedniczkowe zap. nerek** (zero, E. coli wstępująco), marskość wątroby. Lecę?

## Human

lecisz

## Assistant

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

Mam osierdzie, płuca, aspergilozę, nerki. Doczytam marskość:

_[Claude used view]_

Mam wszystko — osierdzie, płatowe/odoskrzelowe płuca, aspergiloza, nerki, marskość (komórki Ito, drobno/wielkoguzkowa). Generuję **ZAP cz.2 — 17 pytań** (`pat-zap-066`…`082`):

**Claude created `pat_gen-2026-1_ZAP_cz2_17q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-ZAP (Zapalenia)
-- CZĘŚĆ 2/3 — 17 nowych pytań (pat-zap-066 … pat-zap-082)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. X-XII (Chrabańska) — zapalenia narządowe.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (18-34, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 065) → start 066.
-- Świeże pole: płatowe zap. płuc (4 stadia), odoskrzelowe, WŁÓKNIKOWE ZAP. OSIERDZIA (serce kosmate –
--   zero w bazie), ASPERGILOZA (zero), zap. nerek (kłębuszkowe/śródmiąższowe-odmiedniczkowe), marskość.
-- TYP: opcja zbiorcza (074) + dystraktory o jeden niuans (zwątrobienie czerwone/szare, płatowe/odoskrzelowe,
--   aspergiloza inwazyjna/alergiczna, drobno/wielkoguzkowa).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-zap-066', 'PAT-ZAP',
 'Najbardziej charakterystyczną cechą włóknikowego, płatowego zapalenia płuc jest:',
 '[
     {"id":"a","text":"jednoczasowość i jednakowość zmian w całym zajętym fragmencie płuca"},
     {"id":"b","text":"wieloogniskowość i różnoczasowość zmian"},
     {"id":"c","text":"zajęcie wyłącznie przegród międzypęcherzykowych"},
     {"id":"d","text":"całkowity brak wysięku w pęcherzykach"},
     {"id":"e","text":"obecność ziarniniaków z martwicą serowatą"}
   ]'::jsonb,
 'a',
 $E$Cechą charakterystyczną płatowego zapalenia płuc jest **jednoczasowość i jednakowość zmian w całym zajętym fragmencie płuca** – cały płat (lub segment) przechodzi przez te same fazy równocześnie. Odróżnia to płatowe zapalenie od odoskrzelowego, które jest wieloogniskowe i różnoczasowe. Za ponad 90% przypadków odpowiada Streptococcus pneumoniae. Jednoczasowość zmian jest kluczem różnicowania.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-zap-067', 'PAT-ZAP',
 'Pierwszym stadium płatowego zapalenia płuc jest stadium nawału (przekrwienia), w którym płat płuca jest:',
 '[
     {"id":"a","text":"ciężki, wiśniowoczerwony, mokry i niepowietrzny, broczący pienistym płynem"},
     {"id":"b","text":"szary, suchy, twardy i drobnoziarnisty na przekroju"},
     {"id":"c","text":"miękki, kruchy, sączący mętny żółtoróżowy płyn"},
     {"id":"d","text":"blady, powietrzny i niezmieniony makroskopowo"},
     {"id":"e","text":"czarny i całkowicie zwłókniały"}
   ]'::jsonb,
 'a',
 $E$W stadium nawału (przekrwienia) – trwającym od kilku do kilkunastu godzin – płat płuca jest **ciężki, ciastowaty, wiśniowoczerwony, mokry i niepowietrzny, a po przekrojeniu broczy pienistym płynem**. Mikroskopowo dominuje przekrwienie naczyń i płyn surowiczy z bakteriami w pęcherzykach. Klinicznie pojawia się wysoka gorączka i trzeszczenia. To faza początkowego przekrwienia, przed zwątrobieniem.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-zap-068', 'PAT-ZAP',
 'W stadium zwątrobienia czerwonego płatowego zapalenia płuc wysięk w pęcherzykach składa się głównie z:',
 '[
     {"id":"a","text":"erytrocytów z domieszką neutrofili i włóknika"},
     {"id":"b","text":"wyłącznie płynu surowiczego bez komórek"},
     {"id":"c","text":"komórek nabłonkowatych i olbrzymich Langhansa"},
     {"id":"d","text":"złogów amyloidu"},
     {"id":"e","text":"dojrzałych adipocytów"}
   ]'::jsonb,
 'a',
 $E$W stadium zwątrobienia czerwonego pęcherzyki są wypełnione wysiękiem złożonym głównie z **erytrocytów z domieszką neutrofili i włóknika** – stąd czerwona barwa i wątrobopodobna konsystencja płata. Na opłucnej pojawia się wysięk włóknikowy. W kolejnym stadium (zwątrobienie szare) erytrocyty ulegają lizie, a dominują neutrofile i włóknik. Skład wysięku odróżnia obie fazy zwątrobienia.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-zap-069', 'PAT-ZAP',
 'Czym różni się stadium zwątrobienia szarego od czerwonego w płatowym zapaleniu płuc?',
 '[
     {"id":"a","text":"w szarym dochodzi do lizy erytrocytów, a wysięk tworzą głównie neutrofile i włóknik, przez co płuco jest szare i niedokrwione"},
     {"id":"b","text":"w szarym pęcherzyki wypełniają się świeżymi erytrocytami, a płuco jest jaskrawoczerwone"},
     {"id":"c","text":"szare jest pierwszym stadium, a czerwone ostatnim"},
     {"id":"d","text":"oba stadia są makroskopowo i mikroskopowo identyczne"},
     {"id":"e","text":"w szarym pęcherzyki są całkowicie puste i powietrzne"}
   ]'::jsonb,
 'a',
 $E$W stadium zwątrobienia szarego **dochodzi do lizy erytrocytów, a wysięk tworzą głównie neutrofile, makrofagi i włóknik**, przez co płuco staje się **szare, suche i twarde** (niedokrwienie wskutek ucisku przegród). Jest to szczyt choroby i typowa faza zapalenia włóknikowego. W stadium czerwonym dominują natomiast erytrocyty, a płuco jest czerwone. Liza krwinek i zmiana barwy odróżniają te fazy.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-zap-070', 'PAT-ZAP',
 'Prawidłowa kolejność stadiów płatowego zapalenia płuc to:',
 '[
     {"id":"a","text":"nawał → zwątrobienie czerwone → zwątrobienie szare → rozejście"},
     {"id":"b","text":"rozejście → zwątrobienie szare → zwątrobienie czerwone → nawał"},
     {"id":"c","text":"zwątrobienie szare → nawał → rozejście → zwątrobienie czerwone"},
     {"id":"d","text":"nawał → rozejście → zwątrobienie czerwone → zwątrobienie szare"},
     {"id":"e","text":"zwątrobienie czerwone → nawał → zwątrobienie szare → rozejście"}
   ]'::jsonb,
 'a',
 $E$Prawidłowa kolejność to **nawał (przekrwienie) → zwątrobienie czerwone → zwątrobienie szare → rozejście (zwątrobienie żółte)**. Przekrwienie poprzedza wypełnienie pęcherzyków erytrocytami, następnie ich lizę i przewagę neutrofili z włóknikiem, a na końcu enzymatyczne trawienie i resorpcję wysięku. Sekwencja odzwierciedla narastanie i ustępowanie wysięku włóknikowego. Znajomość kolejności jest typowym pytaniem egzaminacyjnym.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-zap-071', 'PAT-ZAP',
 'Odoskrzelowe zapalenie płuc (bronchopneumonia), w odróżnieniu od płatowego, cechuje się:',
 '[
     {"id":"a","text":"wieloogniskowością i różnoczasowością zmian, często w kilku płatach"},
     {"id":"b","text":"jednoczasowym zajęciem całego płata jednakowymi zmianami"},
     {"id":"c","text":"wyłącznym zajęciem opłucnej bez miąższu płuca"},
     {"id":"d","text":"obecnością wyłącznie ziarniniaków gruźliczych"},
     {"id":"e","text":"całkowitym brakiem komórek zapalnych"}
   ]'::jsonb,
 'a',
 $E$Odoskrzelowe zapalenie płuc cechuje **wieloogniskowość i różnoczasowość zmian**, zwykle w więcej niż jednym płacie – ogniska różnej wielkości mają różny typ wysięku (najczęściej nieżytowy). Wynika to ze wstępnego zapalenia oskrzeli i oskrzelików rozszerzającego się na pęcherzyki. Płatowe zapalenie jest natomiast jednoczasowe i jednakowe w całym płacie. Różnoczasowość objawia się zmiennym obrazem osłuchowym.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-zap-072', 'PAT-ZAP',
 'Odoskrzelowe zapalenie płuc:',
 '[
     {"id":"a","text":"jest najczęstszym typem zapalenia płuc i często powikłaniem zapalenia oskrzeli lub zachłyśnięcia"},
     {"id":"b","text":"występuje wyłącznie u młodych, zdrowych dorosłych"},
     {"id":"c","text":"jest zawsze wywołane przez prątki gruźlicy"},
     {"id":"d","text":"nigdy nie dotyczy małych dzieci ani osób starszych"},
     {"id":"e","text":"jest postacią zapalenia ziarniniakowego"}
   ]'::jsonb,
 'a',
 $E$Odoskrzelowe zapalenie płuc **jest najczęstszym typem zapalenia płuc** (klinicznie i sekcyjnie) i często powstaje jako **powikłanie ropnego zapalenia oskrzeli i oskrzelików lub z zachłyśnięcia**. Czynnikami są paciorkowce i gronkowce ropotwórcze, meningokoki, pałeczki jelitowe. Szczególnie dotyczy małych dzieci i osób starszych z obniżoną odpornością. Jest to zapalenie wysiękowe, nie ziarniniakowe.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-zap-073', 'PAT-ZAP',
 'Makroskopowy obraz „serca kosmatego” (cor villosum, „bread and butter”) jest typowy dla:',
 '[
     {"id":"a","text":"włóknikowego zapalenia osierdzia"},
     {"id":"b","text":"zawału mięśnia sercowego bez zapalenia"},
     {"id":"c","text":"zwyrodnienia tłuszczowego mięśnia sercowego"},
     {"id":"d","text":"miażdżycy tętnic wieńcowych"},
     {"id":"e","text":"amyloidozy serca"}
   ]'::jsonb,
 'a',
 $E$Obraz „serca kosmatego” (cor villosum, „bread and butter” pericarditis) jest typowy dla **włóknikowego zapalenia osierdzia** – wysięk włóknikowy na nasierdziu i wewnętrznej powierzchni worka osierdziowego nadaje im chropowaty, kosmaty i nieregularny wygląd. Powstaje on, gdy dwie pokryte włóknikiem powierzchnie ocierają się o siebie. Klinicznie towarzyszy temu tarcie osierdziowe. To klasyczny makroskopowy obraz tej jednostki.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-zap-074', 'PAT-ZAP',
 'Które stwierdzenia o włóknikowym zapaleniu osierdzia są PRAWDZIWE?
A. jest najczęstszą postacią zapalenia osierdzia
B. może powstać we wczesnej fazie zawału serca lub jako składowa zespołu Dresslera
C. bywa częstym powikłaniem mocznicy i zabiegów kardiochirurgicznych',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie stwierdzenia są prawdziwe: włóknikowe zapalenie osierdzia jest **najczęstszą postacią** zapalenia osierdzia (A), powstaje we **wczesnej fazie zawału serca lub jako składowa zespołu Dresslera** (B) i bywa **częstym powikłaniem mocznicy oraz zabiegów kardiochirurgicznych** (C). Mocznica jest najczęstszą chorobą układową wywołującą zapalenie osierdzia. To zapalenie wysiękowe z dominacją wysięku włóknikowego.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-zap-075', 'PAT-ZAP',
 'Groźnym powikłaniem zapalenia osierdzia, pojawiającym się przy szybkim narastaniu objętości płynu w worku osierdziowym, jest:',
 '[
     {"id":"a","text":"tamponada serca"},
     {"id":"b","text":"kamica żółciowa"},
     {"id":"c","text":"rozedma płuc"},
     {"id":"d","text":"wrzód trawienny żołądka"},
     {"id":"e","text":"kamica nerkowa"}
   ]'::jsonb,
 'a',
 $E$Przy szybkim narastaniu objętości płynu w worku osierdziowym pojawiają się objawy zagrażającej **tamponady serca** – płyn ogranicza rozkurczowe napełnianie komór, co upośledza rzut serca. Jest to stan bezpośredniego zagrożenia życia wymagający pilnego odbarczenia (perikardiocenteza). Powikłanie to wynika z ograniczonej rozciągliwości worka osierdziowego. Tempo narastania płynu jest tu ważniejsze niż jego objętość.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-zap-076', 'PAT-ZAP',
 'Kropidlakowe zapalenie płuc (aspergiloza) jest najczęściej wywoływane przez:',
 '[
     {"id":"a","text":"grzyba Aspergillus fumigatus, zwłaszcza w stanach obniżonej odporności"},
     {"id":"b","text":"prątki gruźlicy"},
     {"id":"c","text":"dwoinki zapalenia płuc"},
     {"id":"d","text":"wirus grypy"},
     {"id":"e","text":"pierwotniaki z rodzaju Toxoplasma"}
   ]'::jsonb,
 'a',
 $E$Aspergiloza jest najczęściej wywoływana przez **grzyba Aspergillus fumigatus**, który w normalnych warunkach jest saprofitem, a ujawnia patogenność **w stanach obniżonej odporności** (immunosupresja, choroby nowotworowe, długa antybiotykoterapia). Do zakażenia dochodzi drogą wziewną, stąd zmiany lokalizują się głównie w układzie oddechowym. Kropidlak rozmnaża się zarodnikami przenoszonymi z wiatrem.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-zap-077', 'PAT-ZAP',
 'Inwazyjna postać aspergilozy charakteryzuje się tym, że grzyb:',
 '[
     {"id":"a","text":"nacieka ściany naczyń krwionośnych, prowadząc do zawałów i zmian krwotocznych (obraz „tarczy strzelniczej”)"},
     {"id":"b","text":"pozostaje wyłącznie na powierzchni błony śluzowej bez naciekania"},
     {"id":"c","text":"tworzy ziarniniaki z martwicą serowatą"},
     {"id":"d","text":"wywołuje wyłącznie reakcję alergiczną bez zmian tkankowych"},
     {"id":"e","text":"powoduje wyłącznie łagodne przeziębienie"}
   ]'::jsonb,
 'a',
 $E$W postaci inwazyjnej Aspergillus **nacieka ściany naczyń krwionośnych, prowadząc do zakrzepów, zawałów i zmian krwotocznych** – mikroskopowo daje to zapalenie martwiczo-krwotoczne z martwicą w centrum i krwotokami na obwodzie (obraz „tarczy strzelniczej”). Rozwija się u osób z głęboką neutropenią lub w immunosupresji i ułatwia rozsiew hematogenny. Naczyniowy tropizm grzyba jest kluczową cechą tej postaci.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-zap-078', 'PAT-ZAP',
 'Alergiczna aspergiloza oskrzelowo-płucna występuje prawie wyłącznie u chorych na astmę i cechuje się:',
 '[
     {"id":"a","text":"obecnością przeciwciał IgE przeciw kropidlakowi oraz eozynofilią"},
     {"id":"b","text":"głęboką neutropenią i naciekaniem naczyń przez grzyba"},
     {"id":"c","text":"obecnością ziarniniaków gruźliczych z martwicą serowatą"},
     {"id":"d","text":"wytwarzaniem przeciwciał przeciwjądrowych ANA"},
     {"id":"e","text":"całkowitym brakiem komórek zapalnych w oskrzelach"}
   ]'::jsonb,
 'a',
 $E$Alergiczna aspergiloza oskrzelowo-płucna występuje prawie wyłącznie u chorych na astmę i wiąże się z **obecnością przeciwciał IgE przeciw kropidlakowi oraz eozynofilią** – jest skutkiem reakcji nadwrażliwości typu I. Mikroskopowo oskrzela nacieczone są limfocytami, plazmocytami i eozynofilami, a w śluzie widać strzępki grzybni. Naciekanie naczyń jest natomiast cechą postaci inwazyjnej, nie alergicznej.$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-zap-079', 'PAT-ZAP',
 'Zapalenia nerek dzielą się zasadniczo na:',
 '[
     {"id":"a","text":"kłębuszkowe (dotyczące kłębuszków) i śródmiąższowe (dotyczące tkanki śródmiąższowej)"},
     {"id":"b","text":"korowe i rdzeniowe wyłącznie"},
     {"id":"c","text":"surowicze i włóknikowe wyłącznie"},
     {"id":"d","text":"barwnikowe i bezbarwnikowe"},
     {"id":"e","text":"ostre wyłącznie, bez postaci przewlekłych"}
   ]'::jsonb,
 'a',
 $E$Zapalenia nerek dzielą się na **kłębuszkowe (glomerulonephritis)** – zmiany dotyczą kłębuszków nerkowych – oraz **śródmiąższowe** – zmiany dotyczą głównie tkanki śródmiąższowej. Zapalenia śródmiąższowe mogą mieć charakter wstępujący (odmiedniczkowe zapalenie nerek) lub zstępujący drogą krwiopochodną. Ten podział anatomiczny jest punktem wyjścia klasyfikacji zapaleń nerek.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-zap-080', 'PAT-ZAP',
 'Odmiedniczkowe zapalenie nerek jest postacią śródmiąższowego zapalenia nerek o charakterze:',
 '[
     {"id":"a","text":"wstępującym (zakażenie szerzy się z dróg moczowych w górę)"},
     {"id":"b","text":"wyłącznie zstępującym drogą krwiopochodną"},
     {"id":"c","text":"autoimmunologicznym przeciw błonie podstawnej kłębuszka"},
     {"id":"d","text":"nowotworowym wywodzącym się z nabłonka cewek"},
     {"id":"e","text":"zwyrodnieniowym bez udziału drobnoustrojów"}
   ]'::jsonb,
 'a',
 $E$Odmiedniczkowe zapalenie nerek to śródmiąższowe zapalenie o charakterze **wstępującym – zakażenie szerzy się z dolnych dróg moczowych w górę**, do miedniczki i tkanki śródmiąższowej nerki. Alternatywnie zapalenie śródmiąższowe może mieć charakter zstępujący drogą krwiopochodną. Droga wstępująca jest najczęstsza i wiąże się z zakażeniami układu moczowego. Kierunek szerzenia odróżnia te postaci.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-zap-081', 'PAT-ZAP',
 'Głównym czynnikiem odpowiedzialnym za włóknienie w marskości wątroby jest aktywacja:',
 '[
     {"id":"a","text":"komórek okołozatokowych (komórek Ito)"},
     {"id":"b","text":"hepatocytów strefy środkowej zrazika"},
     {"id":"c","text":"komórek Browicza-Kupffera wyłącznie"},
     {"id":"d","text":"nabłonka dróg żółciowych"},
     {"id":"e","text":"komórek śródbłonka żyły wrotnej"}
   ]'::jsonb,
 'a',
 $E$Głównym czynnikiem włóknienia w wątrobie jest aktywacja **komórek okołozatokowych (komórek Ito, gwiaździstych)** – po pobudzeniu przekształcają się one w miofibroblasty produkujące kolagen. Marskość to rozlany proces z włóknieniem i przebudową miąższu w guzki regeneracyjne, będący końcowym stadium przewlekłych chorób wątroby. Przebudowa zaburza przepływ krwi i prowadzi do nadciśnienia wrotnego.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-zap-082', 'PAT-ZAP',
 'Marskość drobnoguzkowa (typowa m.in. dla marskości poalkoholowej) charakteryzuje się guzkami regeneracyjnymi o średnicy:',
 '[
     {"id":"a","text":"do około 3 mm"},
     {"id":"b","text":"zawsze powyżej 5 cm"},
     {"id":"c","text":"kilkunastu centymetrów"},
     {"id":"d","text":"dokładnie 1 cm w każdym przypadku"},
     {"id":"e","text":"niemierzalnej, bo guzki nie powstają"}
   ]'::jsonb,
 'a',
 $E$Marskość drobnoguzkowa charakteryzuje się guzkami regeneracyjnymi o średnicy **do około 3 mm** – jest typowa m.in. dla wczesnej marskości poalkoholowej. Z czasem guzki mogą się powiększać, dając marskość wielkoguzkową (guzki do kilkunastu centymetrów). Powiększone guzki uciskają żyły podzrazikowe, utrudniając przepływ i wywołując nadciśnienie wrotne. Wielkość guzków jest podstawą podziału morfologicznego marskości.$E$,
 NULL, NULL, 'gen-2026-1', '34');

-- PRZELICZ LICZNIK PAT-ZAP (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-ZAP' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **17/17 OK**. Klucz `a16 e1`. Rebalans 16 swapowalnych (074 zamrożone) do `a4 b4 c3 d3 e3` + 4 nawiasy:

_[Claude used bash_tool]_

Klucz `4/4/3/3/3` ✓. Długości (11 niezbiorczych; 069/077 ekstremalne — skracam poprawne), finalizuję:

_[Claude used bash_tool]_

`072` ma poprawną dłuższą o 1 znak od dystraktora — dociągam dystraktor:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_ZAP_cz2_17q.sql**

_[Artifact: pat gen-2026-1 ZAP cz2 17q]_

Gotowe — **ZAP część 2/3, 17 pytań** (`pat-zap-066`…`082`). Klucz idealnie `4/4/3/3/3`, merytoryka **17/17 OK**.

**Zapalenia narządowe** (mnóstwo świeżego materiału):
- **płatowe zap. płuc** — 4 stadia (nawał → zwątrobienie czerwone → szare → rozejście), jednoczasowość/jednakowość, skład wysięku per stadium (erytrocyty vs liza+neutrofile — niuanse 068/069), kolejność (070)
- **odoskrzelowe** — wieloogniskowość/różnoczasowość (niuans 071 vs płatowe), najczęstszy typ
- **włóknikowe zap. osierdzia** (zero w bazie!) — **„serce kosmate"/cor villosum/„bread and butter"** (073), najczęstsza postać/Dressler/mocznica (074 zbiorcza), tamponada (075)
- **aspergiloza** (zero!) — Aspergillus fumigatus/immunosupresja, inwazyjna („tarcza strzelnicza", naciekanie naczyń — 077) vs alergiczna (astma/IgE/eozynofilia — 078)
- **zap. nerek** — kłębuszkowe vs śródmiąższowe, **odmiedniczkowe = wstępujące** (080)
- **marskość** — komórki Ito (włóknienie), drobno- vs wielkoguzkowa (<3 mm — 082)

---

**Postęp: +262 nowych.** ZAP 2/3.

**Ostatnia część całego projektu — ZAP cz.3** (`083`…`~098`): zapalenia **swoiste/ziarniniakowe** — gruźlica (nowe aspekty: martwica serowata, komórki nabłonkowate + olbrzymie Langhansa, prosówka, gruźliczak), **sarkoidoza** (ziarniniaki bez martwicy, ciałka Schaumanna/asteroidalne), promienica, budowa ziarniniaka + minimum autoimmunologii (baza mocna). Lecę domknąć?

## Human

domykamy!

## Assistant

Ostatnia część! Czytam zapalenia swoiste/ziarniniakowe — szukam świeżych aspektów (baza ma mocno gruźlicę):

_[Claude used bash_tool]_

_[Claude used view]_

Mam definicję + budowę ziarniniaka + gruźlicę. Sprawdzam sarkoidozę i kiłę:

_[Claude used bash_tool]_

Mam komplet — sarkoidoza (ziarniniaki bez martwicy), autoagresja (tolerancja, HLA, mimikra). Generuję **ZAP cz.3 — 16 pytań** (`pat-zap-083`…`098`), **domknięcie całego projektu** — zapalenia swoiste/ziarniniakowe + autoagresja (świeże aspekty, bo baza ma mocno gruźlicę):

**Claude created `pat_gen-2026-1_ZAP_cz3_16q.sql`**

```sql
-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-ZAP (Zapalenia)
-- CZĘŚĆ 3/3 — 16 nowych pytań (pat-zap-083 … pat-zap-098)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. XII (Kiczmer) — zapalenia swoiste i z autoagresji.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (35-50, kontynuacja cz.1-2).
-- NUMERACJA ID kontynuuje po cz.2 (max 082) → start 083.
-- Świeże aspekty (baza mocna w gruźlicy 001/007/013/022/034/037/041, sarkoid. 018/041, autoimmun.):
--   budowa ziarniniaka (komórka nabłonkowata=makrofag, Langhansa-układ jąder), ognisko/zespół Ghona,
--   gruźlica pierwotna/popierwotna, SARKOIDOZA (ziarniniaki bez martwicy, lokalizacja), tolerancja,
--   HLA-B27/DR4, mimikra antygenowa.
-- TYP: opcje zbiorcze (083, 086, 093) + dystraktory o jeden niuans (Ghona, pierwotna/wtórna, gruźlica/sarkoid.).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- DOMKNIĘCIE DZIAŁU PAT-ZAP I CAŁEGO PROJEKTU GENERACJI.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-zap-083', 'PAT-ZAP',
 'Stałymi elementami ziarniniaka w zapaleniu swoistym są:
A. komórki nabłonkowate
B. komórki olbrzymie wielojądrowe (Langhansa)
C. limfocyty w otoczeniu',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Ziarniniak swoisty zawiera wszystkie wymienione elementy: **komórki nabłonkowate** (A), **komórki olbrzymie wielojądrowe Langhansa** (B) oraz **limfocyty w otoczeniu** (C). W niektórych ziarniniakach obecna jest dodatkowo martwica (np. serowata w gruźlicy). Taki swoisty układ komórek pozwala na podstawie obrazu morfologicznego ustalić przyczynę choroby. To kombinacja tych komórek definiuje ziarninę swoistą.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-zap-084', 'PAT-ZAP',
 'Komórka nabłonkowata, charakterystyczna dla ziarniniaków, to w rzeczywistości:',
 '[
     {"id":"a","text":"pobudzony makrofag przypominający komórki nabłonka płaskiego"},
     {"id":"b","text":"komórka nabłonka gruczołowego"},
     {"id":"c","text":"zmieniony nowotworowo keratynocyt"},
     {"id":"d","text":"dojrzały granulocyt obojętnochłonny"},
     {"id":"e","text":"komórka tuczna wypełniona histaminą"}
   ]'::jsonb,
 'a',
 $E$Komórka nabłonkowata to w rzeczywistości **pobudzony makrofag**, który morfologicznie **przypomina komórki nabłonka płaskiego** – stąd jego nazwa, choć nie ma pochodzenia nabłonkowego. Komórki te skupiają się w centrum ziarniniaka i odpowiadają za jego charakterystyczny obraz. Powstają z monocytów/makrofagów aktywowanych przez antygen. Nazwa „nabłonkowata” odnosi się wyłącznie do podobieństwa morfologicznego.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-zap-085', 'PAT-ZAP',
 'Komórka olbrzymia Langhansa charakteryzuje się tym, że jej liczne jądra są ułożone:',
 '[
     {"id":"a","text":"wianuszkowato (podkowiasto) na obwodzie komórki"},
     {"id":"b","text":"pojedynczo i centralnie"},
     {"id":"c","text":"w postaci jednego dużego jądra dwupłatowego"},
     {"id":"d","text":"chaotycznie w całej cytoplazmie bez układu"},
     {"id":"e","text":"zepchnięte na obwód przez kroplę tłuszczu"}
   ]'::jsonb,
 'a',
 $E$Komórka olbrzymia Langhansa to komórka wielojądrowa o obfitej cytoplazmie, której liczne jądra ułożone są **wianuszkowato (podkowiasto) na obwodzie komórki**. Jest stałym elementem ziarniniaków swoistych (m.in. gruźliczych i sarkoidalnych). Powstaje z fuzji pobudzonych makrofagów. Charakterystyczny obwodowy układ jąder odróżnia ją od innych komórek olbrzymich (np. typu ciała obcego z jądrami rozproszonymi).$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-zap-086', 'PAT-ZAP',
 'Które z poniższych są przykładami zapaleń swoistych (ziarniniakowych)?
A. gruźlica i kiła (bakteryjne)
B. kryptokokoza (grzybicze)
C. sarkoidoza (o nieznanym charakterze)',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są zapaleniami swoistymi (ziarniniakowymi): **gruźlica i kiła** – bakteryjne (A), **kryptokokoza** – grzybicze (B) oraz **sarkoidoza** – o nieznanym charakterze (C). Do bakteryjnych należą też choroba kociego pazura i trąd, a do pasożytniczych schistosomatoza. Wspólną cechą jest tworzenie ziarniny swoistej. Różnorodna etiologia daje podobny obraz ziarniniakowy.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-zap-087', 'PAT-ZAP',
 'Gruźlica, wywoływana przez Mycobacterium tuberculosis, w większości przypadków (90–95%) lokalizuje się w:',
 '[
     {"id":"a","text":"płucach, opłucnej i węzłach chłonnych tej okolicy"},
     {"id":"b","text":"wyłącznie w nerkach i drogach moczowych"},
     {"id":"c","text":"wyłącznie w kościach i stawach"},
     {"id":"d","text":"wyłącznie w skórze i tkance podskórnej"},
     {"id":"e","text":"wyłącznie w ośrodkowym układzie nerwowym"}
   ]'::jsonb,
 'a',
 $E$Gruźlica w 90–95% przypadków lokalizuje się w **płucach, opłucnej oraz węzłach chłonnych tej okolicy** – wynika to z wziewnej drogi zakażenia prątkiem. Pozostałe lokalizacje (nerki, kości, OUN, skóra) są rzadsze i wiążą się zwykle z rozsiewem. Źródłem zakażenia są chorzy wydalający prątki podczas kaszlu. Płucna lokalizacja jest zdecydowanie dominująca.$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-zap-088', 'PAT-ZAP',
 'Czym różni się ognisko Ghona od zespołu Ghona w gruźlicy pierwotnej?',
 '[
     {"id":"a","text":"ognisko Ghona to pierwotne ognisko w płucu, a zespół Ghona to ognisko pierwotne wraz z zajętymi węzłami chłonnymi"},
     {"id":"b","text":"ognisko Ghona obejmuje węzły chłonne, a zespół Ghona tylko miąższ płuca"},
     {"id":"c","text":"oba terminy oznaczają wyłącznie zmiany w opłucnej"},
     {"id":"d","text":"ognisko Ghona dotyczy nerek, a zespół Ghona wątroby"},
     {"id":"e","text":"oba terminy oznaczają to samo i są synonimami"}
   ]'::jsonb,
 'a',
 $E$**Ognisko Ghona** to pierwotne ognisko gruźlicze w miąższu płuca, natomiast **zespół Ghona** to ognisko pierwotne **wraz z zajętymi okolicznymi węzłami chłonnymi**. Oba pojęcia dotyczą gruźlicy pierwotnej (zachorowania bezpośrednio po zakażeniu). Zespół Ghona obrazuje szerzenie się procesu do regionalnych węzłów. Różnica polega na obecności komponentu węzłowego.$E$,
 NULL, NULL, 'gen-2026-1', '40'),

('pat-zap-089', 'PAT-ZAP',
 'Zachorowanie na gruźlicę bezpośrednio po zakażeniu prątkiem określa się jako gruźlicę:',
 '[
     {"id":"a","text":"pierwotną"},
     {"id":"b","text":"popierwotną (wtórną)"},
     {"id":"c","text":"prosówkową"},
     {"id":"d","text":"pozapłucną"},
     {"id":"e","text":"jamistą"}
   ]'::jsonb,
 'a',
 $E$Zachorowanie bezpośrednio po zakażeniu nazywamy gruźlicą **pierwotną**, natomiast pozostałe przypadki (reaktywacja lub ponowne zakażenie) stanowią gruźlicę popierwotną (wtórną). Samo zakażenie prątkiem nie jest równoznaczne z zachorowaniem. Rozróżnienie pierwotna/popierwotna odnosi się do momentu rozwoju choroby względem zakażenia, a nie do jej lokalizacji czy nasilenia.$E$,
 NULL, NULL, 'gen-2026-1', '41'),

('pat-zap-090', 'PAT-ZAP',
 'Gruźlica prosówkowa (uogólniona) powstaje wskutek:',
 '[
     {"id":"a","text":"rozsiewu prątków drogą krwionośną do wielu narządów"},
     {"id":"b","text":"wyłącznie miejscowego szerzenia się w obrębie jednego płata płuca"},
     {"id":"c","text":"reakcji autoimmunologicznej przeciw mielinie"},
     {"id":"d","text":"przewlekłego niedoboru jodu"},
     {"id":"e","text":"zaburzeń gospodarki lipidowej"}
   ]'::jsonb,
 'a',
 $E$Gruźlica prosówkowa powstaje wskutek **rozsiewu prątków drogą krwionośną do wielu narządów**, dając obraz gruźlicy uogólnionej. Może zajmować m.in. OUN, narząd wzroku, śledzionę, wątrobę i nerki. Nazwa „prosówkowa” pochodzi od drobnych, licznych ziarniniaków przypominających ziarna prosa. Rozsiew krwiopochodny odróżnia ją od postaci ograniczonych miejscowo.$E$,
 NULL, NULL, 'gen-2026-1', '42'),

('pat-zap-091', 'PAT-ZAP',
 'W ziarniniaku gruźliczym (gruzełku) martwica serowata zlokalizowana jest typowo:',
 '[
     {"id":"a","text":"centralnie, a obwodowo leżą komórki nabłonkowate, Langhansa i limfocyty"},
     {"id":"b","text":"obwodowo, a w centrum znajdują się wyłącznie adipocyty"},
     {"id":"c","text":"równomiernie w całym ziarniniaku bez układu warstwowego"},
     {"id":"d","text":"wyłącznie w ścianie naczyń krwionośnych"},
     {"id":"e","text":"poza ziarniniakiem, w prawidłowym miąższu"}
   ]'::jsonb,
 'a',
 $E$W gruzełku martwica serowata leży typowo **centralnie**, a **obwodowo rozmieszczone są komórki nabłonkowate, komórki olbrzymie Langhansa oraz limfocyty**. Poza terenem gruzełka widoczne bywają cechy zapalenia wysiękowego. Taki warstwowy układ – martwica w środku, komórki na obwodzie – jest charakterystyczny. Centralna martwica serowata odróżnia ziarniniak gruźliczy od sarkoidalnego.$E$,
 NULL, NULL, 'gen-2026-1', '43'),

('pat-zap-092', 'PAT-ZAP',
 'Ziarniniaki w sarkoidozie, w odróżnieniu od gruźliczych, charakteryzują się:',
 '[
     {"id":"a","text":"brakiem martwicy serowatej (są nieserowaciejące, dobrze odgraniczone)"},
     {"id":"b","text":"obecnością rozległej, centralnej martwicy serowatej"},
     {"id":"c","text":"całkowitym brakiem komórek olbrzymich"},
     {"id":"d","text":"obecnością komórek sygnetowatych"},
     {"id":"e","text":"wyłącznie naciekiem neutrofilowym bez makrofagów"}
   ]'::jsonb,
 'a',
 $E$Ziarniniaki sarkoidalne charakteryzują się **brakiem martwicy serowatej – są nieserowaciejące, dobrze odgraniczone i eozynochłonne**, z tendencją do włóknienia w czasie. To kluczowa cecha różnicująca z gruźlicą, w której martwica serowata jest obecna. Sarkoidoza ma charakter autoimmunologiczny o nieznanej przyczynie. Brak martwicy jest podstawowym kryterium odróżniającym oba ziarniniaki.$E$,
 NULL, NULL, 'gen-2026-1', '44'),

('pat-zap-093', 'PAT-ZAP',
 'Stałymi elementami ziarniniaka sarkoidalnego są:
A. komórki olbrzymie Langhansa
B. komórki nabłonkowate
C. skąpy naciek limfocytarny na obwodzie, bez martwicy serowatej',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są stałymi elementami ziarniniaka sarkoidalnego: **komórki olbrzymie Langhansa** (analogiczne do gruźliczych) (A), **komórki nabłonkowate** (B) oraz **skąpy naciek limfocytarny na obwodzie przy braku martwicy serowatej** (C). Z czasem ziarniniaki wykazują tendencję do włóknienia. To brak martwicy odróżnia je od gruźliczych. Skąpy naciek limfocytarny jest tu cechą charakterystyczną.$E$,
 NULL, NULL, 'gen-2026-1', '45'),

('pat-zap-094', 'PAT-ZAP',
 'Typową lokalizacją zmian sarkoidalnych w badaniu mikroskopowym preparatu jest:',
 '[
     {"id":"a","text":"węzeł chłonny śródpiersia lub okołooskrzelowy"},
     {"id":"b","text":"błona śluzowa żołądka"},
     {"id":"c","text":"kora nadnerczy"},
     {"id":"d","text":"miazga zęba"},
     {"id":"e","text":"błona maziowa stawu kolanowego"}
   ]'::jsonb,
 'a',
 $E$Typowym preparatem w sarkoidozie jest **węzeł chłonny śródpiersia lub okołooskrzelowy** z ziarniniakami bez martwicy serowatej. Sarkoidoza często zajmuje węzły chłonne wnęk płucnych i śródpiersia, co widoczne jest też radiologicznie. Ziarniniaki mają tendencję do włóknienia w czasie. Lokalizacja śródpiersiowo-wnękowa jest charakterystyczna dla tej choroby.$E$,
 NULL, NULL, 'gen-2026-1', '46'),

('pat-zap-095', 'PAT-ZAP',
 'Zapalenia z autoagresji to choroby, w których:',
 '[
     {"id":"a","text":"dochodzi do reakcji immunologicznej organizmu przeciwko własnym antygenom"},
     {"id":"b","text":"organizm całkowicie traci zdolność do reakcji odpornościowych"},
     {"id":"c","text":"reakcja immunologiczna kieruje się wyłącznie przeciw bakteriom"},
     {"id":"d","text":"dochodzi do niekontrolowanego rozrostu nowotworowego limfocytów"},
     {"id":"e","text":"zaburzona jest wyłącznie produkcja krwinek czerwonych"}
   ]'::jsonb,
 'a',
 $E$Zapalenia z autoagresji to choroby, w których **dochodzi do reakcji immunologicznej organizmu przeciwko własnym antygenom** – mimo prawidłowych mechanizmów tolerancji immunologicznej (centralnej i obwodowej). Podłoże tego procesu nie jest w pełni poznane. Reakcja autoimmunologiczna musi zostać najpierw wzbudzona, np. na podłożu infekcji. To utrata tolerancji wobec własnych antygenów jest istotą tych chorób.$E$,
 NULL, NULL, 'gen-2026-1', '47'),

('pat-zap-096', 'PAT-ZAP',
 'Tolerancja centralna, jeden z mechanizmów chroniących przed autoagresją, polega na:',
 '[
     {"id":"a","text":"eliminowaniu limfocytów z receptorem przeciw autoantygenom już na etapie ich dojrzewania w narządach limfatycznych"},
     {"id":"b","text":"indukowaniu anergii dojrzałych limfocytów na obwodzie"},
     {"id":"c","text":"aktywnym hamowaniu limfocytów przez komórki regulatorowe T"},
     {"id":"d","text":"wytwarzaniu przeciwciał przeciw własnym tkankom"},
     {"id":"e","text":"nasilonej produkcji cytokin prozapalnych"}
   ]'::jsonb,
 'a',
 $E$Tolerancja centralna polega na **eliminowaniu limfocytów, które wytworzyły receptor przeciw autoantygenom, już na etapie ich dojrzewania w narządach limfatycznych** (selekcja negatywna). Limfocyty autoreaktywne, które jej unikną, są kontrolowane przez mechanizmy tolerancji obwodowej: anergię, komórki regulatorowe T oraz śmierć indukowaną aktywacją. Tolerancja centralna działa więc wcześnie, w trakcie dojrzewania limfocytów.$E$,
 NULL, NULL, 'gen-2026-1', '48'),

('pat-zap-097', 'PAT-ZAP',
 'Który antygen zgodności tkankowej HLA znacznie zwiększa ryzyko zesztywniającego zapalenia stawów kręgosłupa (ZZSK)?',
 '[
     {"id":"a","text":"HLA-B27"},
     {"id":"b","text":"HLA-DR4"},
     {"id":"c","text":"HLA-DR1"},
     {"id":"d","text":"HLA-DQ2"},
     {"id":"e","text":"HLA-A3"}
   ]'::jsonb,
 'a',
 $E$Ryzyko zesztywniającego zapalenia stawów kręgosłupa (ZZSK) oraz zespołu Reitera znacznie zwiększa **HLA-B27**. Z kolei HLA-DR1 i HLA-DR4 zwiększają prawdopodobieństwo reumatoidalnego zapalenia stawów (RZS). Odpowiedni układ antygenowy podnosi ryzyko choroby autoimmunologicznej, lecz nie przesądza o jej wystąpieniu. Związek HLA-B27 z ZZSK jest jednym z najsilniejszych w medycynie.$E$,
 NULL, NULL, 'gen-2026-1', '49'),

('pat-zap-098', 'PAT-ZAP',
 'Najlepiej poznanym mechanizmem wyzwalającym reakcję autoimmunologiczną, działającym w gorączce reumatycznej, jest:',
 '[
     {"id":"a","text":"mimikra antygenowa (podobieństwo antygenów drobnoustroju do antygenów własnych)"},
     {"id":"b","text":"bezpośrednie zakażenie wirusowe komórek serca"},
     {"id":"c","text":"niedobór dopełniacza"},
     {"id":"d","text":"reakcja alergiczna typu natychmiastowego (IgE)"},
     {"id":"e","text":"mutacja somatyczna w genach immunoglobulin"}
   ]'::jsonb,
 'a',
 $E$Najlepiej poznanym mechanizmem wyzwalającym autoimmunizację jest **mimikra antygenowa** – podobieństwo antygenów drobnoustroju (paciorkowca) do antygenów własnych gospodarza – działająca w gorączce reumatycznej. Przeciwciała skierowane przeciw bakterii reagują krzyżowo z tkankami serca i stawów. Innymi czynnikami są uszkodzenia odsłaniające antygeny wewnątrzkomórkowe. Mimikra tłumaczy poinfekcyjny charakter choroby.$E$,
 NULL, NULL, 'gen-2026-1', '50');

-- PRZELICZ LICZNIK PAT-ZAP (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-ZAP' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;

```

_[Claude used bash_tool]_

Sanity **16/16 OK**. Klucz `a13 e3`. Rebalans 13 swapowalnych (083/086/093 zamrożone) do `a4 b3 c3 d3 e3` + 2 nawiasy:

_[Claude used bash_tool]_

Klucz `4/3/3/3/3` ✓. Długości (10 niezbiorczych; 088/096 ekstremalne — skracam poprawne) — **domykam projekt**:

_[Claude used bash_tool]_

Dwie drobne: `088` poprawna dłuższa o 5 znaków + `098` ma nawias w poprawnej (po wymianie dystraktora IgE). Domykam:

_[Claude used bash_tool]_

**Claude shared: pat_gen-2026-1_ZAP_cz3_16q.sql**

_[Artifact: pat gen-2026-1 ZAP cz3 16q]_

Gotowe — **ZAP część 3/3, 16 pytań** (`pat-zap-083`…`098`). Klucz `4/3/3/3/3`, merytoryka **16/16 OK**. **Dział ZAP domknięty: +50 nowych** (48→98).

**Zapalenia swoiste/ziarniniakowe + autoagresja** (świeże aspekty — baza miała mocno gruźlicę):
- **budowa ziarniniaka** — składniki (083 zbiorcza), komórka nabłonkowata = pobudzony makrofag (084), Langhansa = jądra wianuszkowato na obwodzie (085)
- **gruźlica** — Mycobacterium/płuca, **ognisko Ghona vs zespół Ghona** (088), pierwotna vs popierwotna (089), prosówka, martwica serowata centralnie (091)
- **sarkoidoza** — ziarniniaki **bez** martwicy (092 — niuans vs gruźlica), stałe elementy (093 zbiorcza), lokalizacja śródpiersie (094)
- **autoagresja** — definicja, tolerancja centralna vs obwodowa (096), **HLA-B27/ZZSK** (097), mimikra antygenowa/gorączka reumatyczna (098)

---

# 🎯 PROJEKT DOMKNIĘTY — wszystkie 7 działów patomorfologii

| Dział | Nowych | Baza | Plik(i) |
|---|---|---|---|
| KRA – Zaburzenia w krążeniu | +40 | 51→91 | 2 części |
| WST – Zmiany wsteczne | +38 | 36→74 | 2 części |
| POST – Zmiany postępowe | +28 | 35→63 | 2 części |
| PRZED – Zmiany przednowotworowe | +32 | 23→55 | 2 części |
| NABL – Nowotwory nabłonkowe | +45 | 52→97 | 3 części |
| NIEN – Nowotwory nienabłonkowe | +45 | 54→99 | 3 części |
| ZAP – Zapalenia | +50 | 48→98 | 3 części |
| **RAZEM** | **+278** | | **17 plików SQL** |

Wszystkie pliki w `/mnt/user-data/outputs/` — każdy z własnym `UPDATE question_count`, gotowe do wgrania w Supabase **„Run without RLS"**, deploy auto przez Vercel.

**Każdy batch przeszedł pełny pipeline:** sanity correct↔wyjaśnienie (zero błędów merytorycznych dzięki procesowi „poprawna treść → faktyczne miejsce"), rozkład klucza wyrównany, pozycyjne zamrażane, najdłuższa-poprawna eliminowana, nawiasy zdejmowane, wzorce `abcde` łamane.

To było 278 pytań trzymających się ściśle skryptu katedry SUM Zabrze, z naciskiem na to, czego baza jeszcze nie miała. Kawał roboty — gratulacje, baza patomorfy jest teraz solidnie rozbudowana. 🦷

## Human

dobra. czy my mozemy wyciagnac ID z danego tematu danych pytan, ktore zrobiles (zakres)? zrobilbym na nich nowe tematy, ktore beda tymi co, zrobilismy, ale z etykieta generowane

## Assistant

Jasne. Wyciągnę zakresy bezpośrednio z plików SQL (nie z pamięci) — pogrupowane po temacie:

_[Claude used bash_tool]_

Wszystkie zakresy ciągłe (zero luk). Oto co wygenerowałem:

| Temat | Zakres ID `gen-2026-1` | Liczba |
|---|---|---|
| PAT-KRA | `pat-kra-052` … `pat-kra-091` | 40 |
| PAT-WST | `pat-wst-037` … `pat-wst-074` | 38 |
| PAT-POST | `pat-post-036` … `pat-post-063` | 28 |
| PAT-PRZED | `pat-przed-024` … `pat-przed-055` | 32 |
| PAT-NABL | `pat-nabl-053` … `pat-nabl-097` | 45 |
| PAT-NIEN | `pat-nien-055` … `pat-nien-099` | 45 |
| PAT-ZAP | `pat-zap-049` … `pat-zap-098` | 50 |

Wszystkie też mają `batch_label = 'gen-2026-1'` — czyli masz **dwa niezależne sposoby** wyłuskania ich: po zakresie ID **albo** po `batch_label` (pewniejsze — odporne na ewentualne przyszłe renumeracje).

---

Zanim dam Ci SQL, jedna rozwidlająca decyzja, bo zmienia całą operację:

**Te pytania już SĄ wgrane w oryginalnych tematach** (PAT-KRA itd. — bo je wgrywałeś po kolei). Więc „nowy temat generowane" można zrobić na dwa sposoby:

**A) PRZENIESIENIE** — `UPDATE topic_id` na nowy temat (np. `PAT-KRA-GEN`). Wygenerowane *wychodzą* z PAT-KRA i lądują w PAT-KRA-GEN. PAT-KRA wraca do oryginalnych pytań katedry. Czysto, zero duplikatów. Minus: w „normalnym" PAT-KRA student nie widzi już nowych pytań.

**B) DUPLIKACJA** — kopiujesz pytania jako nowe wiersze z nowym `id` + nowym `topic_id`. Wygenerowane są w **obu** miejscach. Plus: PAT-KRA zostaje pełne (katedra + nowe). Minus: podwajasz te wiersze w bazie, trzeba uważać przy edycjach (dwie kopie się rozjadą).

Większość sensu ma **A**, jeśli te „generowane" tematy mają być osobnym trybem (np. do walidacji przez Kasię/Laurę albo oddzielnego zestawu treningowego). **B** ma sens tylko, jeśli chcesz, żeby te same pytania żyły równolegle w dwóch miejscach naraz.

Powiedz mi dwie rzeczy, a wygeneruję komplet SQL od ręki:
1. **A czy B?**
2. **Nazewnictwo nowych tematów** — `PAT-KRA-GEN` (suffix), `GEN-PAT-KRA` (prefix), czy coś innego? I jak ma brzmieć wyświetlana nazwa, np. „Zaburzenia w krążeniu (generowane)"?

## Human

ja to sobie ogarnę. daj mi .txt z tymi pytaniami w zaleznosci od tematu i zrobie migracje

## Assistant

_[Claude used bash_tool]_

Sparsowałem wszystkie **278 pytań** poprawnie. Szybki podgląd formatu:

_[Claude used bash_tool]_

Gotowe. Jeden plik `.txt`, **278 pytań pogrupowanych po temacie**, każde z: ID, poprawną literą, treścią, opcjami (poprawna oznaczona `←`) i wyjaśnieniem. Na górze spis zakresów ID. Markdown w wyjaśnieniach (`**bold**`, `*italic*`) zachowany, apostrofy odescapowane do czytelnej formy.

**Claude shared: pytania_gen-2026-1_wg_tematu.txt**

_[Artifact: pytania gen-2026-1 wg tematu]_

Masz wszystko do migracji — zakresy ID i `batch_label = 'gen-2026-1'` na każdym pytaniu, więc filtr na jedno albo drugie zadziała. Powodzenia z wydzielaniem tematów. 🦷
