# Pytania z txt na SQL w medycynie

## Human

hejka, bedziemy przerabiac pytania z txt na sql dla profesjonalizmu w medycynie. ogarnij handover najpierw

[attachment: prof-humanizm-gen-claude-handover.md]

## Assistant

Hej Miłosz! Handover ogarnięty. Zbieram to, co kluczowe, żeby było jasne że jesteśmy na tej samej stronie:

**Przedmiot:** `lek-prof-humanizm` (lekarski, rok 1) — i tylko ten subject, zero `stoma-socjologia` czy innych.

**Trzy tematy generowane** (każdy batch = jeden `topic_id`):

| Temat | `topic_id` | prefiks `id` | `batch_label` |
|-------|-----------|--------------|---------------|
| Psychologia i komunikacja | `PHUM-PSY-GEN` | `phum-psy-gen-` | `gen_phum_psy_2026` |
| Socjologia | `PHUM-SOC-GEN` | `phum-soc-gen-` | `gen_phum_soc_2026` |
| Profesjonalizm, stres i wypalenie | `PHUM-PRO-GEN` | `phum-pro-gen-` | `gen_phum_pro_2026` |

**Czego NIE ruszam:**
- `PHUM-ZAL` — to osobny worek na zaliczenie, generowane tam nie lecą
- żadnych `INSERT INTO subjects` ani `INSERT INTO topics` (tematy `-GEN` już są w bazie z seeda)
- `difficulty` nie istnieje w schemacie — nie tykam

**Co produkuję:** czysty SQL — `INSERT INTO public.questions` + `UPDATE public.topics` (licznik na końcu). Bez markdowna w treści pytań.

**Pola pytania:** 5 opcji `a`–`e` w JSONB (stała kolejność), `correct_option_id` litera, `explanation` 2–6 zdań po polsku, `theme_label`/`subtheme_label`/`learning_outcome` = `NULL`, apostrofy podwajane `''`.

Teraz dwie rzeczy zanim ruszymy:

1. **Który temat** robimy w tej partii — PSY, SOC czy PRO? (źródło pewnie podpowie, ale wolę usłyszeć od Ciebie)
2. **Numeracja `start_question_number`** — trzeba sprawdzić w bazie, czy w danym temacie coś już siedzi. Odpal jeden z SELECTów z §5 dla właściwego tematu i daj mi ostatnie `id` (albo „pusto"). Jak pusto → startujemy od `-001`.

Wrzucaj txt + powiedz który worek, to ogarniam inspekcję i lecimy. 🦷

## Human

pierwszy batch. psychologia.

[attachment: PSYHUM-b1.txt]

## Assistant

Lecimy. Czytam plik.

_[Claude used view]_

100 pytań w pliku. Zobaczę środek, żeby zinwentaryzować całość — slajdy, ewentualne markdowny w treści, dystraktory literowe.

_[Claude used view]_

Świetnie, struktura jest spójna i czysta. Mam pełen obraz. Zerknę jeszcze na kawałek między 251–373 i 500–1276, żeby wyłapać ewentualne pytania z opcjami kombinatorycznymi/literowymi (typu "A i B prawidłowe") i markdowny w treści.

_[Claude used view]_

Wszystko spójne. Teraz szybki skan reszty (500–1276), żeby wyłapać ewentualne markdowny w treści pytań i opcje literowe ("A i B prawidłowe") — wg pamięci takie opcje są dozwolone, ale chcę wiedzieć czy są w tym batchu.

_[Claude used bash_tool]_

Idealnie — 100 pytań, ciągła numeracja 1–100, rozkład odpowiedzi zrównoważony (A:20, B:16, C:24, D:20, E:20). Sprawdzam jeszcze opcje literowe/kombinatoryczne i ewentualne apostrofy/cudzysłowy do escapowania.

_[Claude used bash_tool]_

Czysto. Zero opcji literowych/kombinatorycznych (jedyny trafiony "prawidłowej" to po prostu "w prawidłowej kolejności" — nie odwołanie do liter). Zero apostrofów prostych w treści — escapowanie `''` praktycznie zbędne, ale i tak pilnuję. W treści pytań są cudzysłowy `"..."` (drukarskie, polskie „..." też) — to bezpieczne w SQL stringach.

Jeszcze sprawdzam markdowny (`**bold**`) — handover mówi "bez markdown w treści pytań", a w `explanation` źródło ma `**bold**`. Trzeba zdecydować.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Komplet. Mam pełną inwentaryzację. Oto raport:

## Raport inspekcji — PSYHUM-b1

**Liczba pytań:** 100 (ID 1–100, ciągłe, zero dziur)
**Kierunek/batch w źródle:** jednolicie `WSP` / `PSYHUM-b1`
**Rozkład poprawnych:** A:20, B:16, C:24, D:20, E:20 — równo, bez patologii
**Struktura:** każde pytanie ma 5 opcji A–E, `POPRAWNA`, `ŹRÓDŁO` (numery slajdów), `WYJAŚNIENIE`

**Treść pytań/opcji:**
- Zero markdownu `**` w `text`/opcjach ✅ (handover: bez markdown w treści)
- Zero opcji literowych/kombinatorycznych ("A i B prawidłowe") — tasowanie opcji bezpieczne
- Zero apostrofów prostych → escapowanie `''` praktycznie nie wchodzi w grę, ale pilnuję
- Cudzysłowy drukarskie `"..."` i polskie „..." w treści — bezpieczne w SQL stringu

**Wyjaśnienia:** wszystkie 100 ma `**bold**`.

**Zakres merytoryczny:** empatia (NURSE, Morse), aktywne słuchanie/parafraza/odzwierciedlanie, styl życia + postawa prozdrowotna, TTM (Prochaska/DiClemente), dialog motywujący (Miller/Rollnick, Rogers), stres (Selye, GAS, Lazarus), wypalenie (Maslach, Pines, APA), NVC (Rosenberg), rozwój dziecka. Czysta psychologia i komunikacja → pasuje 1:1 do **`PHUM-PSY-GEN`**.

---

## Jedna decyzja do podjęcia: markdown w `explanation`

Handover §4 mówi „Bez markdown w treści pytań" — i tego się trzymam, `text`/opcje będą czyste. Ale **wyjaśnienia w źródle mają `**bold**`** na kluczowych terminach (wszystkie 100). Handover wprost tego nie zakazuje dla `explanation` (mówi tylko o „treści pytań" i o „2–6 zdań po polsku").

Z Twojej generalnej zasady projektu: dla przedmiotów z RichContent zachowujemy Markdown. Pytanie czy frontend `lek-prof-humanizm` renderuje markdown w wyjaśnieniach.

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "Co robię z **bold** w wyjaśnieniach (źródło ma go we wszystkich 100)?",
      "options": [
        "Zostaw bold — frontend renderuje markdown",
        "Wytnij bold — czysty tekst",
        "Sprawdź w bazie jak robią inne PHUM"
      ]
    }
  ]
}
```

## Human

Q: Co robię z **bold** w wyjaśnieniach (źródło ma go we wszystkich 100)?
A: Zostaw bold — frontend renderuje markdown

## Assistant

Jasne — bold zostaje w wyjaśnieniach. Lecę z generacją.

Plan:
- 100 pytań → `PHUM-PSY-GEN`, prefiks `phum-psy-gen-`, numeracja `001`–`100`
- `batch_label = 'gen_phum_psy_2026'`
- Opcje JSONB `a`–`e` (lowercase), `correct_option_id` litera lowercase
- `text`/opcje czyste (bez markdown), `explanation` z `**bold**` zachowanym
- Apostrofy `''`, cudzysłowy zostają
- Na końcu `UPDATE public.topics` (licznik)

Generuję parser + SQL.

_[Claude used bash_tool]_

Wszystko przeszło. Szybki podgląd początku i końca pliku, żeby potwierdzić strukturę:

_[Claude used bash_tool]_

Gotowe. 100 rekordów, ostatni kończy się `);`, na końcu `UPDATE` licznika. Struktura czysta.

**Claude shared: gen_phum_psy_2026.sql**

_[Artifact: gen phum psy 2026]_

Masz cały batch w jednym pliku — **100 pytań**, `PHUM-PSY-GEN`, gotowe do wklejenia.

**Co jest w środku:**
- `phum-psy-gen-001` → `phum-psy-gen-100`, ciągła numeracja od 001
- 5 opcji `a`–`e` (lowercase) w JSONB, stała kolejność
- `text`/opcje czyste (zero markdownu), `explanation` z zachowanym `**bold**` w dollar-quote `$E$...$E$` (apostrofy i cudzysłowy w wyjaśnieniach lecą literalnie, bez kombinowania)
- `batch_label = 'gen_phum_psy_2026'`, brak `INSERT INTO subjects/topics`
- na końcu `UPDATE public.topics` synchronizujący licznik

**Zanim klikniesz Run** — drobiazg z handovera §5: zakładam że `PHUM-PSY-GEN` jest **pusty** (start od 001). Jeśli coś tam już siedzi, odpal najpierw:

```sql
SELECT id FROM public.questions
 WHERE topic_id = 'PHUM-PSY-GEN' ORDER BY id DESC LIMIT 1;
```

Jak wyskoczy np. `phum-psy-gen-007`, to mamy kolizję kluczy i przenumeruję od 008. Jak pusto → wklejasz, **Run without RLS**, jedziemy dalej.

Po imporcie zweryfikuj kafelek:
```sql
SELECT id, name, question_count FROM public.topics
 WHERE id = 'PHUM-PSY-GEN';
```
Powinno pokazać `question_count = 100`. 🦷

Dawaj socjologię albo profesjonalizm jak będziesz gotów.

## Human

tu 3 batche, socjologia

[attachment: SOCLEK-b4.txt]

[attachment: SOCLEK-b3.txt]

[attachment: SOCLEK-b2.txt]

## Assistant

Trzy batche socjologii. Czytam wszystkie i robię inwentaryzację.

_[Claude used bash_tool]_

Razem 200 pytań (b2: 101–200, b3: 201–260, b4: 261–300), numeracja źródłowa ciągła. Sprawdzam strukturę, markdowny, opcje literowe, apostrofy w całości.

_[Claude used bash_tool]_

Rozkład idealnie równy (40/40/40/40/40), zero markdownu w treści. Awk się ucięło przez błąd składni — poprawiam i sprawdzam resztę.

_[Claude used bash_tool]_

Komplet, struktura idealna. Dwie rzeczy wyłapane — obie do obsłużenia automatycznie:

1. **Apostrofy proste** w 10 miejscach (`Antonovsky'ego`, `Beveridge'a`, `Ambroise'owi`, `Hooke'a`, `Locke'owi`) — escapuję `''` w `text`/opcjach. W wyjaśnieniach pewnie też są — dollar-quote `$E$` to ogarnie literalnie.

2. **Jedna opcja "Wszystkie powyższe..."** (`E: Wszystkie powyższe należą do trzech aspektów`) — to nie odwołanie do liter (A i B), tylko "wszystkie powyższe", więc tasowanie opcji jest tu lekko ryzykowne. Zerknę na to pytanie, żeby ocenić.

_[Claude used bash_tool]_

Pytanie jest typu "który NIE należy" z poprawną odpowiedzią A (sprawdzę za chwilę). Opcja E "Wszystkie powyższe należą..." odwołuje się semantycznie do pozostałych opcji — przy tasowaniu "powyższe" traci sens, ale ona sama jest **błędnym dystraktorem** (skoro A jest poprawne, to nie wszystkie należą). Frontend wg Twojej zasady wstrzymuje tasowanie przy odwołaniach do liter — ale tu nie ma liter, jest "powyższe". To borderline.

Najbezpieczniej: przeredaguję tę jedną opcję E na samodzielną semantycznie, niezależną od pozycji. Sprawdzę poprawną odpowiedź i dam Ci propozycję.

_[Claude used bash_tool]_

OK, mam jasność. Poprawna to A, opcja E ("Wszystkie powyższe...") jest błędnym dystraktorem. Problem: przy tasowaniu opcji "Wszystkie powyższe" myli, bo nie wiadomo do czego się odnosi, a do tego pytanie typu "który NIE należy" w ogóle źle współgra z tasowaniem (samo "który z poniższych" zakłada listę).

Mam dwie opcje. Daj znać którą wolisz:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "options": [
        "Przerób opcję E na samodzielną („Wszystkie wymienione...” → konkretna treść)",
        "Zostaw 1:1 jak w źródle („Wszystkie powyższe...”)",
        "Wytnij to pytanie z batcha"
      ]
    }
  ]
}
```

## Human

jakie opcje xd

## Assistant

Ха, pytanie się wyświetliło bez treści — system zjadł `question`, zostały same przyciski. Mój błąd. Powtarzam po ludzku:

**Problem:** pytanie `SOCLEK-101` ("Który z poniższych NIE należy do trzech aspektów?") ma opcję **E: "Wszystkie powyższe należą do trzech aspektów"**. Słowo "powyższe" odnosi się do pozycji opcji na liście — a frontend tasuje opcje, więc po przetasowaniu "powyższe" wskazuje losowe rzeczy i traci sens.

**Trzy wyjścia:**

1. **Przerobić opcję E na samodzielną** — np. `"Wszystkie wymienione aspekty należą do tej triady"` zamiast "Wszystkie powyższe...". Sens ten sam (i dalej błędna, bo poprawna jest A), ale nie zależy od kolejności. Pytanie zostaje, baza pełna 200 szt.

2. **Zostawić 1:1 jak w źródle** — czyli "Wszystkie powyższe...". Ryzyko: po przetasowaniu opcja brzmi dziwnie, ale skoro to i tak błędny dystraktor, student raczej go nie wybierze. Mniej czysto.

3. **Wyciąć to jedno pytanie** — zostaje 199, bez kombinowania.

Moja rekomendacja: **opcja 1**. Najmniej inwazyjna, zachowuje pytanie, eliminuje problem z tasowaniem. Zmieniam tylko 4 słowa w jednym dystraktorze, reszta 1:1.

Którą wybierasz?

## Human

jak juz - to wszystkie wymienione

## Assistant

Jasne — opcja 1 dla wszystkich takich przypadków: "Wszystkie powyższe" → "Wszystkie wymienione". Sprawdzę najpierw czy w tych 3 batchach jest więcej takich "powyższe/poniższe" zależnych od pozycji, żeby ogarnąć je hurtem.

_[Claude used bash_tool]_

Tylko **jedna** opcja zależna od pozycji w całych 200 pytaniach — ta jedna `E: "Wszystkie powyższe..."`. Reszta to pytania typu "Które z poniższych NIE..." — ale tam "poniższe" jest w **treści pytania**, a poprawna odpowiedź to konkretna rzecz (nie opcja typu "wszystkie/żadne"), więc tasowanie opcji im nie szkodzi. Czysto.

Robię tylko tę jedną zmianę: `Wszystkie powyższe należą do trzech aspektów` → `Wszystkie wymienione aspekty należą do tej triady`. Generuję SQL dla całej socjologii (200 pytań).

_[Claude used bash_tool]_

Wszystko przeszło. Kontrola początku/końca i apostrofów w wygenerowanym SQL:

_[Claude used bash_tool]_

Wszystko czyste — apostrofy zescapowane (`Beveridge''a` itd., razem 10 trafień), fix opcji pozycyjnej na miejscu, 200 rekordów, ostatni domyka się `);` przed `UPDATE`.

**Claude shared: gen_phum_soc_2026.sql**

_[Artifact: gen phum soc 2026]_

Cała socjologia w jednym pliku — **200 pytań** (3 batche scalone), `PHUM-SOC-GEN`.

**Co w środku:**
- `phum-soc-gen-001` → `phum-soc-gen-200`, ciągła numeracja od 001 (źródłowe 101–300 przemapowane na 1–200 w kolejności)
- rozkład poprawnych: **40/40/40/40/40** — idealnie równo
- apostrofy zescapowane `''` (Beveridge'a, Antonovsky'ego, Hooke'a, Ambroise'owi, Locke'owi)
- 1 opcja przeredagowana: "Wszystkie powyższe" → "Wszystkie wymienione aspekty należą do tej triady" (odnotowane w komentarzu nagłówka pliku)
- `text`/opcje czyste, `explanation` z `**bold**` w `$E$...$E$`
- `batch_label = 'gen_phum_soc_2026'`, na końcu `UPDATE` licznika

**Przed Run** — to samo co przy psychologii, sprawdź czy `PHUM-SOC-GEN` jest pusty:

```sql
SELECT id FROM public.questions
 WHERE topic_id = 'PHUM-SOC-GEN' ORDER BY id DESC LIMIT 1;
```

Pusto → wklejasz, **Run without RLS**. Coś już siedzi → daj znać, przenumeruję.

Po imporcie:
```sql
SELECT id, name, question_count FROM public.topics WHERE id = 'PHUM-SOC-GEN';
```
Ma pokazać `200`. 🦷

Zostaje profesjonalizm/stres/wypalenie (`PHUM-PRO-GEN`) — wrzucaj jak masz.

## Human

teraz to

[attachment: PSYCHTAR-b5.txt]

[attachment: PSYCHTAR-b6.txt]

[attachment: PSYCHTAR-b7.txt]

[attachment: PSYCHTAR-b8.txt]

## Assistant

Cztery batche. Najpierw wstępna inwentaryzacja — bo nazwa `PSYCHTAR` jest inna niż wcześniejsze, chcę wiedzieć co to za materiał i do którego worka pasuje.

_[Claude used bash_tool]_

Razem 200 pytań (301–500, ciągłe), kierunek `WSP` jak przy psychologii. Nazwa `PSYCHTAR` + numeracja kontynuująca PSYHUM (która szła 1–100) sugeruje, że to **dalszy ciąg psychologii**, nie profesjonalizm. Ale muszę zobaczyć zakres merytoryczny, żeby zdecydować czy to `PHUM-PSY-GEN`, `PHUM-PRO-GEN`, czy miks. Skanuję tematykę pytań.

_[Claude used bash_tool]_

To jest **miks**: profesjonalizm/etyka/wypalenie (`PHUM-PRO-GEN`) **plus** stres/trauma/PTSD/coping/mindfulness/koherencja (to bardziej `PHUM-PSY-GEN`). Handover mówi: jeden batch = jeden `topic_id`. Tu mam dwie domeny przemieszane w 4 plikach. Muszę pociąć po tematyce, nie po plikach.

Zobaczę pełną listę pytań z przypisaniem, żeby zrobić rozdzielenie. Wyciągam wszystkie treści z numerami.

_[Claude used bash_tool]_

Mam pełny obraz. To rozkłada się tematycznie tak:

- **301–367** (b5 + b6): profesjonalizm lekarski, etyka biomedyczna, mentoring, feedback, konflikty/mediacja, granice zawodowe, wypalenie, konflikt interesów → **`PHUM-PRO-GEN`**
- **368–500** (b7 + b8): stres (Selye, Lazarus, GAS), PTSD/C-PTSD/trauma, psychosomatyka, salutogeneza/koherencja, rezyliencja, coping, mindfulness → mieszanka stres+psychologia

Ale uwaga — w b5/b6 jest też empatia/komunikacja niewerbalna (316–322), a w b7/b8 stres należy częściowo do PRO ("stres i wypalenie" jest literalnie w nazwie `PHUM-PRO-GEN`). To wymaga decyzji, bo granica PSY/PRO nie jest oczywista. Zobaczę resztę (421–500) i policzę domeny.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK, teraz mam całość. Robi się jednoznacznie: cały blok 368–500 to **stres + wypalenie + analiza transakcyjna** — a "stres i wypalenie" jest literalnie w nazwie `PHUM-PRO-GEN` ("Profesjonalizm, stres i wypalenie"). Plus blok 301–367 to profesjonalizm/etyka. Czyli **całe 200 pytań naturalnie pasuje do `PHUM-PRO-GEN`**, nie do PSY.

Drobny zgrzyt: kilka pytań w 316–322 to empatia/komunikacja niewerbalna (raczej PSY-flavor), a 368–434 to czysty stres/trauma/PTSD. Ale skoro `PHUM-PRO-GEN` = "Profesjonalizm, **stres i wypalenie**", to stres tam siedzi z definicji. Empatia w kontekście profesjonalizmu/wypalenia (322 to wprost "empatia a wypalenie") też się broni.

Moja rekomendacja: **całe 200 → `PHUM-PRO-GEN`**, jeden batch `gen_phum_pro_2026`. Spójne z nazwą tematu, bez sztucznego cięcia. Zanim wygeneruję — potwierdź, bo to Twój podział merytoryczny:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "PSYCHTAR (301–500, 200 pytań) to profesjonalizm/etyka + stres/trauma/wypalenie/analiza transakcyjna. Gdzie lądują?",
      "options": [
        "Całość → PHUM-PRO-GEN (zgodnie z nazwą „profesjonalizm, stres i wypalenie”)",
        "Podział: etyka/prof → PRO, stres/trauma → PSY",
        "Coś innego — powiem"
      ]
    }
  ]
}
```

## Human

Q: PSYCHTAR (301–500, 200 pytań) to profesjonalizm/etyka + stres/trauma/wypalenie/analiza transakcyjna. Gdzie lądują?
A: Całość → PHUM-PRO-GEN (zgodnie z nazwą „profesjonalizm, stres i wypalenie”)

## Assistant

Jasne — całe 200 → `PHUM-PRO-GEN`. Robię pełną inwentaryzację techniczną (rozkład, markdown, opcje pozycyjne, apostrofy) i generuję SQL.

_[Claude used bash_tool]_

Awk z błędem złapał exit 1, ale widać kluczowe: 200 pytań, struktura kompletna (5 opcji każde), zero markdownu w treści. Rozkład trochę mniej równy (A:42, B:46, C:40, D:40, E:32) — w normie, E lekko niżej ale bez patologii. Dokończę sprawdzenie wyjaśnień, opcji pozycyjnych i apostrofów.

_[Claude used bash_tool]_

Wszystkie 200 wyjaśnień z bold, apostrofy 4 (Hawthorne'a, Antonovsky'ego) — zescapuję. I znowu **jedna** opcja pozycyjna, tym razem gorsza:

`E: "Wszystkie powyższe poza D są wymienionymi mechanizmami"` — to odwołuje się **wprost do litery D** plus "powyższe". Po przetasowaniu kompletnie się rozjeżdża. Muszę zobaczyć całe pytanie, bo tu samo "Wszystkie wymienione" nie wystarczy — trzeba przeredagować z uwzględnieniem co to za D.

_[Claude used bash_tool]_

Aha — to pytanie "Który NIE jest jednym z mechanizmów" gdzie:
- A, B, C = prawdziwe mechanizmy
- **D = "Stres całkowicie eliminuje ryzyko" → poprawna odpowiedź** (to NIE jest mechanizm, jest fałszywe)
- E = "Wszystkie powyższe poza D są wymienionymi mechanizmami" → dystraktor odwołujący się do liter

Problem podwójny: opcja E odwołuje się do litery D, a sama poprawna to D. Po przetasowaniu obie się rozjeżdżają. Tu "Wszystkie wymienione" nie naprawia — opcja E semantycznie mówi "A,B,C są ok" co jest prawdą ale nie odpowiada na pytanie "który NIE jest". 

Najczyściej: przerobić opcję E na samodzielny, sensowny dystraktor niezwiązany z pozycją. Treść E powinna być **czwartym wiarygodnym mechanizmem-pułapką** albo innym fałszywym stwierdzeniem. Proponuję zamienić E na realistyczny dystraktor:

`E: "Stres modyfikuje zachowania zdrowotne sprzyjające chorobie"` — to brzmi jak prawdziwy mechanizm (czyli dobry dystraktor do "który NIE jest"), jest samodzielne, nie odwołuje się do pozycji. Poprawna zostaje D.

Daj akcept albo rzuć własną treść:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "options": [
        "Tak — E: „Stres modyfikuje zachowania zdrowotne sprzyjające chorobie”",
        "Wytnij to jedno pytanie (zostaje 199)",
        "Dam własną treść opcji E"
      ],
      "question": "Pyt. 407 (mechanizmy stres→soma): opcja E odwołuje się do litery D. Przerobić E na samodzielny dystraktor?"
    }
  ]
}
```

## Human

Q: Pyt. 407 (mechanizmy stres→soma): opcja E odwołuje się do litery D. Przerobić E na samodzielny dystraktor?
A: Wytnij to jedno pytanie (zostaje 199)

## Assistant

Jasne — wycinam pyt. 407, zostaje 199. Generuję SQL dla całego `PHUM-PRO-GEN`.

_[Claude used bash_tool]_

Mój błąd — to pytanie miało źródłowy numer **406**, nie 407 (pomyliłem się przy wcześniejszym odczycie, ID 407 to "Model salutogenezy", a opcja D-zależna jest w 406). Walidacja słusznie złapała. Poprawiam numer i lecę znowu.

_[Claude used bash_tool]_

Teraz przeszło — wycięte pyt. 406 (to z opcją odwołującą się do D), walidacja czysta. Sprawdzam jeszcze nagłówek pliku, żeby komentarz mówił poprawny numer, i finalna kontrola SQL.

_[Claude used bash_tool]_

Wszystko się zgadza — nagłówek mówi poprawnie 406, 199 rekordów (001–199), apostrofy zescapowane, wycięte pytanie nieobecne. Exit 1 to tylko `grep -c` zwracający 0 (czyli to czego chcieliśmy).

**Claude shared: gen_phum_pro_2026.sql**

_[Artifact: gen phum pro 2026]_

Cały profesjonalizm/stres/wypalenie — **199 pytań** (4 batche scalone), `PHUM-PRO-GEN`.

**Co w środku:**
- `phum-pro-gen-001` → `phum-pro-gen-199`, ciągła numeracja od 001 (źródłowe 301–500 minus wycięte 406)
- rozkład poprawnych: A:42, B:46, C:40, D:39, E:32 — w normie (E lekko niżej, bez patologii)
- 1 pytanie wycięte (źródł. 406 — opcja E odwoływała się wprost do litery D, nie da się pogodzić z tasowaniem; odnotowane w nagłówku)
- apostrofy zescapowane: Antonovsky'ego, Hawthorne'a
- `text`/opcje czyste, `explanation` z `**bold**` w `$E$...$E$`
- `batch_label = 'gen_phum_pro_2026'`, na końcu `UPDATE` licznika

**Przed Run** — sprawdź czy `PHUM-PRO-GEN` pusty:
```sql
SELECT id FROM public.questions
 WHERE topic_id = 'PHUM-PRO-GEN' ORDER BY id DESC LIMIT 1;
```
Pusto → wklejasz, **Run without RLS**. Coś siedzi → przenumeruję.

Po imporcie:
```sql
SELECT id, name, question_count FROM public.topics WHERE id = 'PHUM-PRO-GEN';
```
Ma pokazać `199`.

---

**Podsumowanie całej sesji** — masz teraz trzy pliki gotowe do wklejenia:

| Plik | Temat | Pytań |
|------|-------|-------|
| `gen_phum_psy_2026.sql` | `PHUM-PSY-GEN` | 100 |
| `gen_phum_soc_2026.sql` | `PHUM-SOC-GEN` | 200 |
| `gen_phum_pro_2026.sql` | `PHUM-PRO-GEN` | 199 |

Razem **499 pytań** generowanych dla `lek-prof-humanizm`. Po wgraniu wszystkich trzech finalna weryfikacja kafelków:

```sql
SELECT id, name, question_count, display_order
  FROM public.topics
 WHERE subject_id = 'lek-prof-humanizm'
 ORDER BY display_order;
```

Powinny być 4 kafelki (`PHUM-ZAL` + 3× `-GEN`), liczniki 100/200/199 dla generowanych. Dawaj znać jak pójdzie import. 🦷
