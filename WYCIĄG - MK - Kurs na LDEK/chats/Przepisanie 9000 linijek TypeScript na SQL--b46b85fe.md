# Przepisanie 9000 linijek TypeScript na SQL

## Human

jak dlugo zajmie przepisanie 9000 linijek typescript z pytaniami z biofizyki na SQL? XD

## Assistant

_[Claude used project_knowledge_search]_

Heh, dobre pytanie, bo brzmi jak coś co zajmie dzień, a w rzeczywistości... no właśnie.

**Krótka odpowiedź: 45-90 minut, jeśli idzie gładko. Max 2-3h z corner case'ami.**

Bo Ty masz już do tego skrypt. `scripts/ts-to-sql.mjs` siedzi w repo i robi dokładnie to.

## Co realnie zajmuje czas

**Sam parsing + zapis SQL: ~30 sekund.** To eval() na tablicy, escape stringów, wypluwa `INSERT INTO questions ... VALUES`. Skrypt już ogarnia template literale, polskie znaki i apostrofy.

**Reszta to robota wokół:**

1. **Naprawa skryptu (5 min)** — `ts-to-sql.mjs` ma jeszcze `DEFAULT_DIFFICULTY = 'srednie'` i wstawia kolumnę `difficulty`. Trzeba to wyciąć, bo `difficulty` zostało zdjęte ze schematu. Inaczej każdy INSERT się wyłoży.

2. **Dorzucenie mapowań TOPIC_MAP dla biofizyki (10-15 min)** — w skrypcie masz mapowania dla BIO (biochemia), ANA, ale nie BIOF. Musisz wiedzieć:
   - jakie ID tematów biofizyki masz w starym TS (np. `BF1-OPT`, `BF2-AKUS`, cokolwiek tam jest)
   - jakie chcesz w Supabase (np. `BIOF-OPT`, `BIOF-AKUS`)
   - i czy te tematy w ogóle istnieją już w `topics` (jak nie, to seed `topics` najpierw, bo FK Cię zatrzyma)

3. **Sanity check outputu (15-20 min)** — odpalasz, otwierasz wygenerowany SQL, czytasz pierwsze 5 i ostatnie 5 INSERTów, szukasz `''` (puste stringi tam gdzie nie powinny być) i `\'` w explanation (bo to Ci rozwala parser markdown w E-stringu — pamiętasz tę pułapkę). Plus weryfikujesz że `correct_option_id` to literka, a nie indeks `0/1/2/3/4`.

4. **Upload do Supabase + obsługa błędów (10-15 min)** — wrzucasz do SQL Editora, prawie na pewno wywali Ci się pierwszy raz na czymś (duplikat ID, brakujący topic_id, niepoprawny JSONB w options). Iteracja 2-3 razy.

5. **Update `question_count` na `topics` (1 min)** — bo nie syncuje się sam. Jeden UPDATE z subquery na każdy topic_id z biofizyki.

## Ile to w ogóle pytań

9000 linii TS = grubo **300-600 pytań**, zależnie od długości `explanation`. Jak masz typowe 4-5 zdaniowe wyjaśnienia + 5 opcji + metadane, to wychodzi ~15-25 linii na pytanie. To jest sensowny zastrzyk contentu — biofizyka jako trzeci/czwarty przedmiot na launch.

## Co może rozjebać timing

- **Niestandardowy format TS** — jeśli ten plik biofizyki ma inną strukturę niż to co skrypt zakłada (np. zagnieżdżone obiekty z `meta`, `tags`, czy zamiast `correctOptionId` ma `correct: 'b'`), eval() pęknie i wracasz do regex extraction (skrypt ma fallback, ale ręcznej roboty więcej).
- **Markdown w explanation z `${}`** — skrypt wycina `${...}` z template literali. Jeśli w wyjaśnieniach masz wzory typu `${E_{kin}}` (energia kinetyczna, biofizyka, lol), to **wytnie Ci się też wzór**. Trzeba sprawdzić.
- **Nowe kolumny `theme_label`, `subtheme_label`, `batch_label`** — w starym TS ich nie ma, ale jeśli chcesz je wypełnić od razu (a powinieneś, bo to filtruje sesje), to robota ręczna lub półautomat z mapowania topic → theme.

## Moja rekomendacja

Zrób tak: daj mi 30 sekund podglądu na pierwsze 50 linii tego TS-a (struktura, czy `text` jest template literalem, jak nazywają się pola). Wtedy mówię konkretnie czy skrypt zżuje to as-is, czy trzeba mu dolepić obsługę Twojego formatu. Bez tego strzelam na ślepo i może wyjść że "45 min" zamieni się w "4h, bo template literale z `${}` zniszczyły 200 wzorów fizycznych".

Pokaż mi sample to powiem ile **dokładnie**.

## Human

tak wygladaja np:
{
    id: 'biofiz-w5-160',
    text: 'W polarymetrze zgodnie z prawem Malusa jeżeli kąt pomiędzy polaryzatorem i analizatorem wynosi 0⁰, to natężenie światła wychodzącego z analizatora jest',
    options: [
      { id: 'A', text: 'równe zero' },
      { id: 'B', text: 'większe od natężenia światła wychodzącego z polaryzatora' },
      { id: 'C', text: 'większe od natężenia światła wchodzącego do polaryzatora' },
      { id: 'D', text: 'równe natężeniu światła wychodzącemu z polaryzatora' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Malusa: I = I_0*cos^2(alpha). Dla alpha = 0° (równoległe płaszczyzny): I = I_0 (pełne natężenie przechodzi).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-162',
    text: 'Wydajność serca oblicza się jako iloraz',
    options: [
      { id: 'A', text: 'pracy użytecznej do objętości pobranej krwi' },
      { id: 'B', text: 'objętości pobranej krwi do ilości pobranego tlenu' },
      { id: 'C', text: 'pracy użytecznej do ilości pobranego tlenu' },
      { id: 'D', text: 'pracy użytecznej do całkowitej pobranej energii' }
    ],
    correctOptionId: 'D',
    explanation: 'Wydajność serca = praca użyteczna / całkowita pobrana energia = W/E. Energia obliczana z pobranego tlenu.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-167',
    text: 'Refraktometrem Abbego można mierzyć współczynnik załamania światła danej substancji jeśli',
    options: [
      { id: 'A', text: 'pryzmat jest oświetlany światłem monochromatycznym' },
      { id: 'B', text: 'jest on większy od współczynnika załamania szkła pryzmatu' },
      { id: 'C', text: 'substancja jest optycznie czynna' },
      { id: 'D', text: 'jest on mniejszy od współczynnika załamania szkła pryzmatu' }
    ],
    correctOptionId: 'D',
    explanation: 'Refraktometr Abbego mierzy n substancji gdy n < n_pryzmatu. Wykorzystuje całkowite wewnętrzne odbicie na granicy.',
    topic: 'C-2',

## Assistant

OK, format jest **dużo lepszy** niż się obawiałem. Aktualizuję estymację w dół.

**Realnie: 30-45 minut. Z buforem na pierwszy upload-fail: 60 min max.**

## Dlaczego mniej

Trzy rzeczy z Twojego sample'a robią dużą różnicę:

1. **Brak template literali z `${}`** — to były zwykłe single-quote stringi. Czyli paranoja z poprzedniej odpowiedzi (że wzory `${E_{kin}}` zostaną wycięte przez skrypt) — nieaktualna. Wzory typu `I = I_0*cos^2(alpha)` przejdą jako plain text, bo nie są w backtickach. Eval() przepuści to bez ruszania.

2. **Krótkie explanationy (1-2 zdania)** — mniej miejsca na ukryty apostrof, niedomknięty cudzysłów czy markdown corner case.

3. **4 opcje zamiast 5** — schemat JSONB to przyjmie bez problemu (`options` to tablica, nie ma sztywnych 5 slotów).

## Co MUSISZ poprawić w skrypcie przed odpaleniem

**Sprawa 1: difficulty wylatuje.** W `ts-to-sql.mjs` jest jeszcze `DEFAULT_DIFFICULTY = 'srednie'` i ta kolumna idzie w INSERT. Wytnij `difficulty` z listy kolumn i z VALUES, inaczej każdy insert się wywali na "column difficulty does not exist".

**Sprawa 2: lowercase ID opcji.** Tu jest pułapka której wcześniej nie widziałem:

```
correctOptionId: 'D'                    ← wielkie
options: [{ id: 'A', text: '...' }, ...] ← wielkie
```

A schemat oczekuje **małych** liter (sprawdź `correct_option_id: 'c'` w przykładzie z `ARCHITECTURE.md`). Trzeba dodać normalizację w skrypcie:

```js
// w funkcji buildInsert czy gdzie tam mapujesz pole:
correctOptionId: q.correctOptionId.toLowerCase()
options: q.options.map(o => ({ id: o.id.toLowerCase(), text: o.text }))
```

Jeśli tego nie zrobisz, frontend Ci pęknie — bo zaznaczasz odpowiedź `'a'` a `correct_option_id` w bazie to `'A'` i porównanie `===` zwraca false. **Cała biofizyka byłaby niezdawalna.** Klasyk.

## Decyzja strategiczna: co z `topic: 'C-2'`

Tu jest pytanie biznesowe, nie techniczne. Wszystkie trzy pytania w sample'u mają `topic: 'C-2'`, a w `id` siedzi `-w5-` (Wykład 5: optyka + hemodynamika sercowa, sądząc po treści). Pytanie do Ciebie:

- **Wariant A (szybki):** Jeden topic_id, np. `BIOF-W5`, wszystkie pytania tam lądują. Dorzucasz jeden INSERT do `topics`, mapujesz `'C-2' → 'BIOF-W5'` w TOPIC_MAP, koniec. Wadą jest, że student będzie miał kilkaset pytań w jednym temacie bez podziału tematycznego — gorsza nawigacja, gorszy spaced repetition (FSRS bedzie tasować optykę z hemodynamiką).

- **Wariant B (jakościowy):** Rozbijasz `C-2` na podtematy: `BIOF-OPT` (optyka — Malus, Abbe), `BIOF-HEMO` (hemodynamika — wydajność serca), itd. Ale to wymaga **ręcznego ocechowania każdego pytania**, bo `topic: 'C-2'` nie niesie tej informacji. Tu już AI-asystowane tagowanie na podstawie `text` (czyli pętla "wrzuć pytanie do Claude API, niech zwróci topic z listy") — dodatkowe 2-3h roboty.

Moja rekomendacja: **Wariant A na launch, Wariant B jako post-launch refactor.** Wystarczy że je masz w produkcie, później przegrupujesz przez UPDATE'y. Dla LDEK i tak finalnie te pytania będą tagowane przez `theme_label` + `subtheme_label` (nowe kolumny z `FormatPisaniaPytan.md`), więc topic to nawet nie jest najważniejsza warstwa kategoryzacji.

## Jedna pułapka pod radarem

Patrz na to:

```
text: 'W polarymetrze zgodnie z prawem Malusa jeżeli kąt pomiędzy 
       polaryzatorem i analizatorem wynosi 0⁰, to natężenie...'
```

Znak `⁰` to **superscript zero** (Unicode U+2070), nie zwykłe `0`. PostgreSQL to przyjmie bez problemu (UTF-8 native), ale jeśli kiedykolwiek będziesz robił `text ILIKE '%0%'` to nie znajdzie tego pytania. Dla launchu pomijalne, ale warto wiedzieć że masz mix Unicode w treściach.

## Plan na teraz

1. Daj mi powiedzieć Composerowi (albo zrób ręcznie, 5 min roboty): wytnij `difficulty` ze skryptu, dodaj `.toLowerCase()` na option IDs.
2. Dorzuć do TOPIC_MAP: `'C-2': 'BIOF-W5'` (lub jak nazwiesz topic).
3. Wstaw `BIOF-W5` do `topics` w Supabase (musi być przed inserts pytań — FK).
4. Odpal skrypt, output do `.sql`, otwórz, sprawdź pierwsze i ostatnie 3 inserty.
5. Wklej do Supabase SQL Editor. Pierwszy run prawie na pewno wywali się na czymś (typowo: duplikat ID jeśli dwa razy odpalisz, albo brak topic). Iteracja.
6. `UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'BIOF-W5' AND is_active = true) WHERE id = 'BIOF-W5';`

Chcesz, żebym od razu wygenerował poprawiony `ts-to-sql.mjs` jako prompt do Composera? Wystarczy słowo.

## Human

to weź to przeanalizuj i przeczytaj, zaproponuj najlepsza opcje jak to ogarnac

[attachment: biofizyka_static.ts]

## Assistant

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used project_knowledge_search]_

OK, przeanalizowałem plik i mam jasny obraz sytuacji. **713 pytań w 9360 liniach**, 11 wykładów/seminariów/ćwiczeń (C-1 do C-4, S-1 do S-3, W-1, W-3, W-4, W-5). Zanim zaproponuję plan, sprawdzę jeszcze parę rzeczy i od razu zrobię proof-of-concept przerobki.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Teraz najważniejszy test — czy plik faktycznie da się zżuć. Spróbuję od razu odpalić to przez node i zobaczyć co wyjdzie.

_[Claude used bash_tool]_

**Claude created `extract.mjs`**

```javascript
// Wczytuje biofizyka_static.ts, zdejmuje TS-only składnię, eval'uje
// i wypluwa JSON z wszystkimi pytaniami.

import { readFileSync, writeFileSync } from 'fs';

let src = readFileSync('./source.ts', 'utf-8');

// 1. Wytnij import
src = src.replace(/^import\s+.*?;$/gm, '');

// 2. Wytnij adnotacje typów (": Question[]", ": Record<string, string>")
src = src.replace(/:\s*Question\[\]/g, '');
src = src.replace(/:\s*Record<[^>]+>/g, '');

// 3. Zostaw exporty jako zwykłe const, żeby wszystkie zmienne były w jednym scopie eval
src = src.replace(/^export\s+const/gm, 'const');

// 4. Dodaj na końcu eksport do JSON
src += '\n\nglobalThis.__OUT__ = ALL_BIOFIZ_QUESTIONS;\n';

// Odpal jako JS w bieżącym kontekście
const fn = new Function(src);
fn();

const questions = globalThis.__OUT__;
console.error(`Wyekstrahowano ${questions.length} pytań`);

// Walidacja
const missing = questions.filter(q => !q.id || !q.text || !q.options || !q.correctOptionId || !q.topic);
if (missing.length) {
  console.error(`UWAGA: ${missing.length} pytań ma braki w polach`);
  console.error(JSON.stringify(missing.slice(0, 3), null, 2));
}

// Rozkład po topic
const byTopic = {};
for (const q of questions) {
  byTopic[q.topic] = (byTopic[q.topic] || 0) + 1;
}
console.error('Rozkład po topic:', byTopic);

writeFileSync('./questions.json', JSON.stringify(questions, null, 2), 'utf-8');
console.error('Zapisano questions.json');

```

_[Claude used bash_tool]_

**ZADZIAŁAŁO za pierwszym razem.** 713 pytań, zero braków pól, dokładnie taki rozkład po topic jaki widziałem w grep'ie. Teraz generator SQL.

**Claude created `generate.mjs`**

```javascript
// Konwertuje questions.json → biofizyka.sql
// Zgodny ze schematem KNNP: bez difficulty, z question_type, lowercase IDs opcji.

import { readFileSync, writeFileSync } from 'fs';

const questions = JSON.parse(readFileSync('./questions.json', 'utf-8'));

// Mapowanie topic ze źródła → topic_id w Supabase
// Wszystkie z prefixem BIOF-, czytelne i krótkie.
const TOPIC_MAP = {
  'C-1': 'BIOF-C1',  // Biospektroskopia
  'C-2': 'BIOF-C2',  // Optyka cieczy
  'C-3': 'BIOF-C3',  // Bioreologia
  'C-4': 'BIOF-C4',  // Biomechanika
  'S-1': 'BIOF-S1',  // Promieniowanie jonizujące
  'S-2': 'BIOF-S2',  // Promieniowanie niejonizujące, lasery, RTG
  'S-3': 'BIOF-S3',  // Bioakustyka, USG
  'W-1': 'BIOF-W1',  // Błędy pomiarowe
  'W-3': 'BIOF-W3',  // Ultrasonografia (wykład)
  'W-4': 'BIOF-W4',  // CT
  'W-5': 'BIOF-W5',  // NMR/MRI
};

const TOPIC_NAMES = {
  'BIOF-C1': 'Biospektroskopia',
  'BIOF-C2': 'Optyka cieczy (refrakcja, polaryzacja)',
  'BIOF-C3': 'Bioreologia (lepkość, wiskozymetria)',
  'BIOF-C4': 'Biomechanika (sprężystość, dźwignie)',
  'BIOF-S1': 'Promieniowanie jonizujące, dozymetria',
  'BIOF-S2': 'Promieniowanie niejonizujące, lasery, RTG',
  'BIOF-S3': 'Bioakustyka, słuch, USG',
  'BIOF-W1': 'Błędy pomiarowe',
  'BIOF-W3': 'Ultrasonografia (wykład)',
  'BIOF-W4': 'Tomografia komputerowa (CT)',
  'BIOF-W5': 'Tomografia rezonansu magnetycznego (MRI/NMR)',
};

const SUBJECT_ID = 'biofizyka-1-stom';
const SUBJECT_NAME = 'Biofizyka';
const SUBJECT_SHORT = 'BIOF';

function escSQL(s) {
  if (s === null || s === undefined) return 'NULL';
  return "'" + String(s).replace(/'/g, "''") + "'";
}

// 1. SEED subject
let sql = '-- ============================================\n';
sql += '-- BIOFIZYKA - import 713 pytań\n';
sql += `-- Wygenerowano: ${new Date().toISOString()}\n`;
sql += '-- ============================================\n\n';

sql += '-- 1. Subject\n';
sql += `INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)\n`;
sql += `VALUES (${escSQL(SUBJECT_ID)}, ${escSQL(SUBJECT_NAME)}, ${escSQL(SUBJECT_SHORT)}, 'zap', 1, 'stomatologia', 'knnp', 10)\n`;
sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, short_name = EXCLUDED.short_name;\n\n`;

// 2. SEED topics
sql += '-- 2. Topics (11 sztuk)\n';
let order = 1;
for (const [tid, tname] of Object.entries(TOPIC_NAMES)) {
  sql += `INSERT INTO topics (id, subject_id, name, display_order, question_count)\n`;
  sql += `VALUES (${escSQL(tid)}, ${escSQL(SUBJECT_ID)}, ${escSQL(tname)}, ${order}, 0)\n`;
  sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subject_id = EXCLUDED.subject_id, display_order = EXCLUDED.display_order;\n`;
  order++;
}
sql += '\n';

// 3. INSERT pytań
sql += '-- 3. Pytania (713)\n';
sql += 'INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, question_type, is_active) VALUES\n';

const rows = [];
let skipped = 0;
for (const q of questions) {
  const topicId = TOPIC_MAP[q.topic];
  if (!topicId) {
    console.error(`Pomijam ${q.id} - nieznany topic: ${q.topic}`);
    skipped++;
    continue;
  }

  // Lowercase IDs opcji (schemat oczekuje a/b/c/d)
  const options = q.options.map(o => ({
    id: String(o.id).toLowerCase(),
    text: o.text,
  }));
  const correctId = String(q.correctOptionId).toLowerCase();

  // Walidacja: correctId musi być wśród opcji
  if (!options.find(o => o.id === correctId)) {
    console.error(`UWAGA ${q.id}: correctId="${correctId}" nie pasuje do żadnej opcji [${options.map(o => o.id).join(',')}]`);
  }

  const optionsJsonb = JSON.stringify(options);

  const row =
    '(' +
    [
      escSQL(q.id),
      escSQL(topicId),
      escSQL(q.text),
      escSQL(optionsJsonb) + '::jsonb',
      escSQL(correctId),
      escSQL(q.explanation),
      escSQL('single_choice'),
      'true',
    ].join(', ') +
    ')';
  rows.push(row);
}

sql += rows.join(',\n');
sql += '\nON CONFLICT (id) DO UPDATE SET\n';
sql += '  topic_id = EXCLUDED.topic_id,\n';
sql += '  text = EXCLUDED.text,\n';
sql += '  options = EXCLUDED.options,\n';
sql += '  correct_option_id = EXCLUDED.correct_option_id,\n';
sql += '  explanation = EXCLUDED.explanation;\n\n';

// 4. UPDATE question_count
sql += '-- 4. Synchronizacja liczników w topics\n';
for (const tid of Object.keys(TOPIC_NAMES)) {
  sql += `UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = ${escSQL(tid)} AND is_active = true) WHERE id = ${escSQL(tid)};\n`;
}

writeFileSync('./biofizyka.sql', sql, 'utf-8');
console.error(`\nWygenerowano biofizyka.sql`);
console.error(`Wstawiono: ${rows.length} pytań, pominięto: ${skipped}`);
console.error(`Rozmiar SQL: ${Math.round(sql.length / 1024)} KB`);

```

_[Claude used bash_tool]_

Zero błędów walidacji, `correctId` pasuje do opcji w każdym pytaniu. Sprawdzę sample SQL:

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK, mam dla Ciebie **konkretną odpowiedź zamiast estymacji** — wszystko już zrobione.

## Co wyszło

**713 pytań, 0 błędów walidacji, finalny plik SQL gotowy do wklejenia: 408 KB.**

Pipeline w 2 etapach:

1. **`extract.mjs`** — wczytuje `biofizyka_static.ts`, zdejmuje TS-only adnotacje (`: Question[]`), wycina import, łączy 11 osobnych tablic przez `ALL_BIOFIZ_QUESTIONS` i wypluwa JSON
2. **`generate.mjs`** — JSON → SQL z mappingiem topic, escape'em apostrofów, lowercase'em ID opcji, `ON CONFLICT DO UPDATE`, sync `question_count`

## Co ustaliłem (bez pytania Cię)

Decyzje które podjąłem bez konsultacji — możesz zmienić jednym `sed`'em w `generate.mjs` przed wygenerowaniem:

- **`subject_id = 'biofizyka-1-stom'`** — spójne z istniejącym `biochemia-1-stom`
- **`year = 1, track = 'stomatologia', product = 'knnp', icon = 'zap'`** — błyskawica bo biofizyka
- **`topic_id = 'BIOF-C1'` ... `'BIOF-W5'`** (11 tematów) — prefiks BIOF + oryginalny kod
- **Subject + topics seedowane w tym samym pliku SQL przed insertami pytań** — wszystko leci jednym wklejeniem do Supabase SQL Editor

## Rozkład pytań po tematach

```
BIOF-S2 (lasery, RTG)        200    <- gigant
BIOF-C3 (bioreologia)         91
BIOF-S1 (jonizujące)          78
BIOF-C4 (biomechanika)        62
BIOF-C2 (optyka cieczy)       55
BIOF-W5 (MRI)                 49
BIOF-W1 (błędy)               42
BIOF-C1 (biospektroskopia)    39
BIOF-S3 (USG)                 37
BIOF-W4 (CT)                  34
BIOF-W3 (USG-wykład)          26
```

S-2 ma 200 pytań — to ⅓ całego datasetu jednego tematu. Albo zostawiasz, albo na launchu warto rozważyć podział na subtematy (lasery / RTG / UV-IR osobno). Ale to **post-launch refactor** — teraz wpychasz jak jest, później bawisz się `theme_label`.

## Drobiazg który warto wiedzieć

W datasecie **263 pytań ma ID z prefixem `biofiz-w5-XXX` ale są przypisane do innego topica** (np. C-1, C-3 itd.). To nie jest bug w SQL — to inkonsystencja w źródłowym TS, prawdopodobnie po jakiejś restrukturyzacji. ID są nadal unikalne (sprawdziłem), więc baza to przyjmie bez problemu. Tylko gdybyś kiedyś chciał z ID wyciągać topic — to nie zadziała. Ale przecież masz osobne pole `topic_id`.

## Jak wdrożyć (literalnie 5 minut)

1. Otwórz `biofizyka.sql` w VS Code, ogarnij że wygląda OK
2. Skopiuj całość (Ctrl+A → Ctrl+C)
3. Supabase Dashboard → SQL Editor → New query → wklej → **Run**
4. Sprawdź w Table Editor → `topics` że masz 11 nowych z `question_count > 0`
5. Sprawdź w `questions` że `correct_option_id` to literki małe (`a`/`b`/`c`/`d`)

`ON CONFLICT DO UPDATE` znaczy że jak coś się sknoci i odpalisz drugi raz, **nadpisze a nie zduplikuje**. Bezpieczne.

## Daję Ci pliki

_[Claude used bash_tool]_

**Claude shared: biofizyka.sql, extract.mjs, generate.mjs, questions.json**

_[Artifact: biofizyka, extract, generate, questions]_

**`biofizyka.sql`** — to wklejasz do Supabase, nic więcej nie potrzebujesz.

Pozostałe dorzucam, gdybyś chciał:
- **`extract.mjs` + `generate.mjs`** — całe źródło pipeline'u, możesz wrzucić do `scripts/` w repo. Jak za miesiąc dorobisz nowy plik `biofizyka_static.ts` (bo Kasia / Laura dosypią pytań), regenerujesz SQL w 2 sekundy
- **`questions.json`** — intermediate format, gdybyś chciał coś z nim zrobić ręcznie (np. zbatchować do walidacji w Excelu albo wrzucić do ANTARES do generowania wyjaśnień)

## Realny czas

- Pisanie pipeline'u: zrobione (mam wynik)
- Wklejka do Supabase: **2 minuty**
- Weryfikacja w UI po wdrożeniu (klikasz w sesję biofizyki, sprawdzasz że pytania się ładują, że poprawna odpowiedź jest oznaczona dobrze): **5 minut**

**Łącznie: ~10 min od teraz do tego że biofizyka jest live na produkcji.**

Tak naprawdę szybciej napisałeś tę wiadomość niż my to wdrożyliśmy. XD

Jak wkleisz i Supabase coś wypluje (mało prawdopodobne, ale FK na `subjects.product` może się przyczepić, jeśli masz tam jakąś walidację) — wal screen błędu, rozjeb to w minutę.

## Human

powiedz mi jeszcze, które pytania były z obrazkiem zebym wiedział jak to zrobić XDDDDD

## Assistant

_[Claude used bash_tool]_

Kurwa, dobrze że pytasz, bo **przegapiłem** w generatorze. W danych jest pole `imageUrl` (14 pytań) i moja konwersja je **olała**. Bez Twojego pytania wleciałbyś z `image_url = NULL` dla wszystkich. Klasyczna sytuacja "dziękuję za review".

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**14 referencji, 13 unikalnych plików** (`krzywano.png` — krzywa naprężeniowo-odkształceniowa — używana przez 2 pytania). Decyzja jaka idzie do bazy:

**Moja rekomendacja: te 14 pytań wpychasz teraz z `image_url`, ale z `is_active = false`.**

Bo:
- Pliki PNG jeszcze nie istnieją w repo, więc `is_active = true` = broken image icon w UI = nieprofesjonalnie
- Jak będzie `is_active = false`, sesje pomijają te pytania, ale **rekordy istnieją** — jak wgrасz PNG-i do `public/images/biofizyka/`, jednym UPDATE'em włączasz
- Tracisz na starcie 14 pytań z 713 (1.9%), reszta i tak działa

Aktualizuję generator i regeneruję SQL.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Generuję jeszcze **checklistę 13 plików PNG do dorobienia** — bo z samych nazw plików nie wiesz co tam ma być.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude shared: biofizyka.sql, obrazki-do-dorobienia.md, generate.mjs**

_[Artifact: biofizyka, obrazki-do-dorobienia, generate]_

## Co się zmieniło w SQL

**Sekcja 3 (INSERT pytań)** — dodałem kolumnę `image_url`. Logika:
- Pytanie bez `imageUrl` → `image_url = NULL`, `is_active = true` (jak było)
- Pytanie z `imageUrl` → `image_url = '/images/biofizyka/...'`, **`is_active = false`** (czeka na plik)

**`ON CONFLICT DO UPDATE`** — celowo NIE nadpisuje `is_active`. Czyli jak za miesiąc dorobicie pytania z Kasią, regenerujesz SQL, wklejasz drugi raz — i te 14 pytań które już sobie ręcznie włączyłeś **zostają włączone**. Inaczej każdy reimport by je wyłączał.

**Nowa sekcja 5** (na końcu, w komentarzu blokowym `/* */`) — gotowy `UPDATE` z listą 14 ID. Workflow:
1. Wgraj 13 PNG do `public/images/biofizyka/` w repo
2. Commit + deploy na Vercel
3. Otwórz biofizyka.sql, odkomentuj sekcję 5, odpal w Supabase
4. Powtórz sekcję 4 (sync `question_count`)

## Lista 13 plików PNG do dorobienia

Pełna z opisami siedzi w `obrazki-do-dorobienia.md`. Najważniejsze rzeczy:

- 5 to **wykresy** (krzywa naprężenie-odkształcenie, rozpad promieniotwórczy, krzywe izofoniczne, zależność F(r) międzyatomowe, charakterystyka licznika Geigera-Müllera)
- 4 to **schematy** (refraktometr/polarymetr, licznik Geigera, źródła promieniowania)
- 2 to **wzory matematyczne** w formie obrazu (odchylenie standardowe, sumowanie pomiarów)
- 2 to **rysunki anatomiczne/identyfikacyjne** (dopasuj podpis do rysunku, schemat przemiany gazu)

**`krzywano.png` (krzywa naprężeniowo-odkształceniowa)** używany 2x — `biofiz-c4-001` i `biofiz-w5-047`. Robisz raz, włącza dwa pytania.

## Skąd je wziąć

Z PDFów źródłowych z których robiliście content. Workflow:
1. Otwórz PDF z którego pochodzi dane pytanie
2. Snipping tool / Cmd+Shift+4 na fragment z obrazem
3. Zapisz jako `[id-pytania].png` (lub `krzywano.png` dla wspólnego)
4. Wrzuć do `public/images/biofizyka/`

Albo — jak masz tylko PDF a obrazek jest brzydki/przekrzywiony — Claude ma vision. Wrzucisz mi PDF, ja Ci powiem co tam jest, i sam możesz w Figmie/Excalidraw przerysować na czysto. Zwłaszcza dla wykresów bym tak zrobił, bo PDFy egzaminacyjne są zwykle zeskanowane w niskiej jakości.

## Co warto naprawić w skrypcie na przyszłość

W `generate.mjs` brakowało linii w stylu:
```js
if (q.imageUrl) { /* obsługa */ }
```

Dorzuciłem. Jak następnym razem dostaniesz plik z innym subjectem (anatomia, histologia, fizjologia), **regeneruj questions.json przez extract.mjs, ale generate.mjs już ma wszystko**. Jedyne co zmieniasz to TOPIC_MAP i TOPIC_NAMES na górze.

Dzięki że zapytałeś — bez tego pytania, gdybyś dotykał obrazków za pół roku, wszystkie 14 byłoby z `image_url = NULL` w bazie i musiałbyś je ręcznie wszystkie UPDATE'ować jeden po drugim. Klasyczny silent fail.

## Human

a te fizjologie też ładnie dam się nam zeskryptować?

[attachment: PHYSIO_TEMPLATE.md]

[attachment: physiodb_static.ts]

[attachment: physiodb_valkyria.ts]

## Assistant

Dawaj sprawdzę. Format z TEMPLATE.md mówi że to **trudniejsze** niż biofizyka — są obrazki w opcjach i obrazki w wyjaśnieniach, plus dwa pliki źródłowe które mogą się zazębiać. Zobaczmy.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK, sytuacja **dużo bogatsza** niż biofizyka. Pozwól, że najpierw zrobię pełną analizę, potem zaproponuję strategię.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Tak, **da się przeskryptować** i nawet jest prościej niż się obawiałem — ale jest coś co trzeba ustalić zanim odpalę pipeline.

## Co tu mamy

**Dwa pliki, cztery oddzielne pule pytań:**

| Pula | Źródło | Lokalizacja | Liczba | Prefix ID | Topiki |
|---|---|---|---|---|---|
| EXAM | static.ts | linie 80-1118 | 69 | physio-exam-001..069 | S-1..S-9 |
| CLASS | static.ts | linie 1119-3063 | 138 | physio-cx-XXX | tylko CX |
| EXAM_EXTRA | static.ts | linie 3064-10835 | 351+180=531 | physio-exam-070..607 | S-1..S-9 |
| VALKYRIA | valkyria.ts | osobny plik | 200 | physio-valkyria-XXX | głównie S-8, S-9 |

**Razem max 938 pytań fizjologii.** Z czego EXAM + EXAM_EXTRA = 600 to "prawdziwe" pytania egzaminacyjne, CLASS = 138 to z ćwiczeń, a VALKYRIA = 200 to AI-generated z poprzedniej platformy.

## Co utrudnia (ale do ogarnięcia)

**1. Format topic to pełny opis, nie kod.** Pytania mają `topic: 'S-5: Układ oddechowy.'` zamiast `'S-5'`. Plus jest **niespójność** — w static `'S-9: ... rozrodczy.'` (z kropką), w valkyria `'S-9: ... rozrodczy'` (bez kropki). Trzeba parsować przez split na `:`, pierwszy fragment to kod.

**2. Mixed indentation w EXAM_EXTRA.** Część pytań ma indent 4-spacjowy (351 sztuk), część 2-spacjowy (180 sztuk). Ktoś dorzucił drugą partię w innym stylu. **Dla eval() bez znaczenia**, JS to przepuści, ale gdybyś kiedyś robił regex parsing, byłaby pułapka.

**3. 769 emoji do wyczyszczenia.** 436 w static (`🔴 ⚡ 📊 🧪 ❌ 🔄 🔬...`), 333 w valkyria. Z Twojego standardu "no emoji anywhere" wynika że trzeba je wyrzucić z explanationów. W generatorze biofizyki miałem już `cleanExplanation()` z regexem na emoji, więc włączę go tutaj.

**4. Jeden multi-line template literal** (linia 5572, explanation z bulletami `•` i kropli wody `💧`). Eval to obsłuży, SQL przyjmie newliny w `text` column. Niegroźne.

## Co NIE utrudnia (zaskakująco)

**Zero obrazków.** Mimo że TEMPLATE.md przewiduje `imageUrl` na pytaniu, w opcjach **i** w `explanationImageUrl` — żadne z 938 pytań tego nie używa. Czyli tych 13 ujebanych grafik z biofizyki Cię nie czeka.

**Apostrofy escape'owane standardowo** (`Bainbridge\'a`, `Duke\'a`) — `escSQL` obsłuży je automatycznie przez `''`.

## Moja rekomendacja

**Importuj EXAM + EXAM_EXTRA + CLASS = 738 pytań od razu**, w 10 topicach:

- `PHYS-S1` ... `PHYS-S9` (600 pytań egzaminacyjnych, podzielone według układu fizjologicznego)
- `PHYS-CX` (138 pytań z ćwiczeń, jeden topic-kombajn — bo CX to z definicji "zaliczenie ćwiczeń", treściowo wymieszane)

**Valkyrii (200 pytań) NIE importuj teraz.** Powody:
- To AI-generated z poprzedniej generacji platformy (tej która została wycofana przez "severe technical debt"). Nie wiesz, na jakim modelu była generowana ani z jakim promptem
- Skupia się tylko na S-8 (100) i S-9 (100) — czyli **niezbalansowane**, dorzuca tylko do dwóch tematów
- Lepiej dorzucić jak Kasia/Laura przejdą szybką walidacją sample'a (np. 20 sztuk) i ocenią jakość

Mogę wygenerować **drugi plik** `fizjologia-valkyria.sql` w którym wszystkie 200 pytań ma `is_active = false`, gotowe do późniejszego włączenia jednym UPDATE'em jak je przevalidujecie. Tak jak zrobiłem z obrazkowymi w biofizyce.

## Jedyna decyzja którą musisz podjąć

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "Co z 200 pytaniami z Valkyrii?",
      "options": [
        "Wedle rekomendacji — zrób osobny SQL z is_active=false do późniejszej walidacji",
        "Wciągnij wszystko razem, aktywne — ufam jakości",
        "Pomiń całkowicie — nie generuj nawet osobnego pliku"
      ],
      "type": "single_select"
    },
    {
      "question": "Co z 138 pytaniami CX (zaliczenie ćwiczeń)?",
      "options": [
        "Osobny topic PHYS-CX — łatwo wyłączyć jeśli mylą studentów",
        "Razem z egzaminem — rozdzielić po sub-topikach (S-1..S-9) jeśli się da",
        "Pomiń CX teraz — same EXAM (600 pytań)"
      ],
      "type": "single_select"
    }
  ]
}
```

Klikasz dwa razy i odpalam pipeline. **Realny czas po Twojej decyzji: 5 minut do gotowego SQL**, bo szkielet już mam z biofizyki — tylko TOPIC_MAP, parser pełnej formy topic, i włączenie czyszczenia emoji w `cleanExplanation`. Reszta to ten sam kod.

## Human

Q: Co z 200 pytaniami z Valkyrii?
A: Pomiń całkowicie — nie generuj nawet osobnego pliku

Q: Co z 138 pytaniami CX (zaliczenie ćwiczeń)?
A: Osobny topic PHYS-CX — łatwo wyłączyć jeśli mylą studentów

## Assistant

OK, lecę.

_[Claude used bash_tool]_

**Claude created `extract.mjs`**

```javascript
// Ekstrakcja pytań fizjologii z static.ts
// Łączy PHYSIO_EXAM_QUESTIONS + PHYSIO_EXAM_QUESTIONS_EXTRA + PHYSIO_CLASS_QUESTIONS
// VALKYRIA pomijamy zgodnie z decyzją.

import { readFileSync, writeFileSync } from 'fs';

let src = readFileSync('./source.ts', 'utf-8');

// 1. Wytnij importy
src = src.replace(/^import\s+.*?;$/gm, '');

// 2. Adnotacje typów
src = src.replace(/:\s*Question\[\]/g, '');
src = src.replace(/:\s*Record<[^>]+>/g, '');
src = src.replace(/\s+as\s+Subject/g, '');

// 3. Stub'y dla referencji do nieistniejących symboli
// PHYSIO_VALKYRIA_QUESTIONS jest w drugim pliku, my go nie ładujemy → stub
src = 'const PHYSIO_VALKYRIA_QUESTIONS = [];\n' + src;

// 4. Export const → const (żeby wszystko siedziało w jednym scope)
src = src.replace(/^export\s+const/gm, 'const');
src = src.replace(/^export\s+default\s+/gm, 'const __default__ = ');

// 5. Wytnij arrow function exports które mogą wywoływać błędy (getPhysioQuestionsByScope itp.)
// Nie potrzebujemy ich do ekstrakcji - tylko same tablice pytań.

// Dodaj na końcu eksport puli
src += '\n\nglobalThis.__OUT__ = {\n';
src += '  exam: PHYSIO_EXAM_QUESTIONS,\n';
src += '  examExtra: PHYSIO_EXAM_QUESTIONS_EXTRA,\n';
src += '  classQ: PHYSIO_CLASS_QUESTIONS,\n';
src += '};\n';

try {
  const fn = new Function(src);
  fn();
} catch (e) {
  console.error('Błąd parsowania:', e.message);
  console.error('Linia w stack:', e.stack.split('\n').slice(0, 5).join('\n'));
  process.exit(1);
}

const { exam, examExtra, classQ } = globalThis.__OUT__;

console.error(`PHYSIO_EXAM_QUESTIONS: ${exam.length}`);
console.error(`PHYSIO_EXAM_QUESTIONS_EXTRA: ${examExtra.length}`);
console.error(`PHYSIO_CLASS_QUESTIONS: ${classQ.length}`);

// Połącz w jedną listę z meta-flagą pool (do statystyk, nie do bazy)
const all = [
  ...exam.map(q => ({ ...q, _pool: 'EXAM' })),
  ...examExtra.map(q => ({ ...q, _pool: 'EXAM_EXTRA' })),
  ...classQ.map(q => ({ ...q, _pool: 'CLASS' })),
];

console.error(`\nRazem: ${all.length} pytań`);

// Walidacja
const missing = all.filter(q => !q.id || !q.text || !q.options || !q.correctOptionId || !q.topic);
if (missing.length) {
  console.error(`UWAGA: ${missing.length} pytań ma braki w polach`);
  missing.slice(0, 3).forEach(q => console.error(' ', JSON.stringify(q).slice(0, 200)));
}

// Duplikaty ID
const idCounts = {};
for (const q of all) idCounts[q.id] = (idCounts[q.id] || 0) + 1;
const dups = Object.entries(idCounts).filter(([_, n]) => n > 1);
if (dups.length) {
  console.error(`\nUWAGA: ${dups.length} duplikatów ID:`);
  dups.slice(0, 10).forEach(([id, n]) => console.error(`  ${id} x ${n}`));
}

// Rozkład po topic (po sparsowaniu pełnej formy)
const byTopic = {};
for (const q of all) {
  const code = q.topic.split(':')[0].trim(); // "S-5: Układ..." → "S-5"
  byTopic[code] = (byTopic[code] || 0) + 1;
}
console.error('\nRozkład po topic (sparsowane kody):');
Object.entries(byTopic).sort().forEach(([k, v]) => console.error(`  ${k}: ${v}`));

writeFileSync('./questions.json', JSON.stringify(all, null, 2), 'utf-8');
console.error('\nZapisano questions.json');

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

**Bingo. 738 pytań, zero duplikatów, zero braków pól.** Teraz generator SQL.

**Claude created `generate.mjs`**

```javascript
// JSON → SQL dla fizjologii
// 10 topicow: PHYS-S1..PHYS-S9 (egzamin) + PHYS-CX (ćwiczenia)
// Czyści emoji z explanationów (memory: "no emoji anywhere")

import { readFileSync, writeFileSync } from 'fs';

const questions = JSON.parse(readFileSync('./questions.json', 'utf-8'));

// Mapowanie kodu źródłowego → topic_id w Supabase
const TOPIC_MAP = {
  'S-1': 'PHYS-S1',
  'S-2': 'PHYS-S2',
  'S-3': 'PHYS-S3',
  'S-4': 'PHYS-S4',
  'S-5': 'PHYS-S5',
  'S-6': 'PHYS-S6',
  'S-7': 'PHYS-S7',
  'S-8': 'PHYS-S8',
  'S-9': 'PHYS-S9',
  'CX': 'PHYS-CX',
};

const TOPIC_NAMES = {
  'PHYS-S1': 'Pobudliwość i mięśnie',
  'PHYS-S2': 'Homeostaza i krew',
  'PHYS-S3': 'Układ nerwowy',
  'PHYS-S4': 'Receptory',
  'PHYS-S5': 'Układ oddechowy',
  'PHYS-S6': 'Układ krążenia',
  'PHYS-S7': 'Układ wydalniczy',
  'PHYS-S8': 'Układ pokarmowy',
  'PHYS-S9': 'Układ wewnątrzwydzielniczy i rozrodczy',
  'PHYS-CX': 'Zaliczenie ćwiczeń',
};

const SUBJECT_ID = 'fizjologia-2-stom';
const SUBJECT_NAME = 'Fizjologia';
const SUBJECT_SHORT = 'PHYS';

// ============================================
// CZYSZCZENIE EXPLANATION
// ============================================
function cleanText(text) {
  if (!text) return '';
  return text
    // Emoji ranges (Unicode planes z emoji)
    .replace(/[\u{1F300}-\u{1F9FF}]/gu, '')
    .replace(/[\u{2600}-\u{27BF}]/gu, '')
    .replace(/[\u{1F000}-\u{1F2FF}]/gu, '')
    .replace(/[\u{2190}-\u{21FF}]/gu, '')   // strzałki
    .replace(/[\u{2700}-\u{27BF}]/gu, '')   // dingbats
    // Variation selectors po emoji (np. ⚠️ to ⚠ + VS16)
    .replace(/[\u{FE00}-\u{FE0F}]/gu, '')
    // Wieloznaki ZWJ (used in emoji sequences)
    .replace(/\u{200D}/gu, '')
    // Markdown bold/italic
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    // Wielokrotne spacje w linii (ale zachowujemy newliny)
    .replace(/[ \t]+/g, ' ')
    // Wielokrotne newlines → max 2
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function escSQL(s) {
  if (s === null || s === undefined) return 'NULL';
  return "'" + String(s).replace(/'/g, "''") + "'";
}

// ============================================
// SQL
// ============================================
let sql = '-- ============================================\n';
sql += '-- FIZJOLOGIA - import 738 pytań\n';
sql += `-- Wygenerowano: ${new Date().toISOString()}\n`;
sql += '-- Źródło: physiodb_static.ts (EXAM + EXAM_EXTRA + CLASS)\n';
sql += '-- VALKYRIA pominięta zgodnie z decyzją\n';
sql += '-- ============================================\n\n';

// 1. SEED subject
sql += '-- 1. Subject\n';
sql += `INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)\n`;
sql += `VALUES (${escSQL(SUBJECT_ID)}, ${escSQL(SUBJECT_NAME)}, ${escSQL(SUBJECT_SHORT)}, 'activity', 2, 'stomatologia', 'knnp', 20)\n`;
sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, short_name = EXCLUDED.short_name;\n\n`;

// 2. SEED topics
sql += '-- 2. Topics (10 sztuk)\n';
let order = 1;
for (const [tid, tname] of Object.entries(TOPIC_NAMES)) {
  sql += `INSERT INTO topics (id, subject_id, name, display_order, question_count)\n`;
  sql += `VALUES (${escSQL(tid)}, ${escSQL(SUBJECT_ID)}, ${escSQL(tname)}, ${order}, 0)\n`;
  sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subject_id = EXCLUDED.subject_id, display_order = EXCLUDED.display_order;\n`;
  order++;
}
sql += '\n';

// 3. INSERT pytań
sql += '-- 3. Pytania (738)\n';
sql += 'INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, image_url, question_type, is_active) VALUES\n';

const rows = [];
let skipped = 0;
let emojiCleaned = 0;
const unknownTopics = new Set();

for (const q of questions) {
  // Parsuj kod topica z pełnej formy: "S-5: Układ oddechowy." → "S-5"
  const topicCode = q.topic.split(':')[0].trim();
  const topicId = TOPIC_MAP[topicCode];

  if (!topicId) {
    console.error(`Pomijam ${q.id} - nieznany topic: "${q.topic}" → kod "${topicCode}"`);
    unknownTopics.add(topicCode);
    skipped++;
    continue;
  }

  // Lowercase IDs opcji
  const options = q.options.map(o => ({
    id: String(o.id).toLowerCase(),
    text: o.text,
  }));
  const correctId = String(q.correctOptionId).toLowerCase();

  if (!options.find(o => o.id === correctId)) {
    console.error(`UWAGA ${q.id}: correctId="${correctId}" nie pasuje do opcji [${options.map(o => o.id).join(',')}]`);
  }

  // Czyszczenie explanation z emoji
  const cleanedExplanation = cleanText(q.explanation || '');
  if (cleanedExplanation !== (q.explanation || '').trim()) emojiCleaned++;

  const optionsJsonb = JSON.stringify(options);

  // Brak obrazków w fizjologii (sprawdzone)
  const imageUrlSql = q.imageUrl ? escSQL(q.imageUrl) : 'NULL';
  const isActive = q.imageUrl ? 'false' : 'true';

  const row =
    '(' +
    [
      escSQL(q.id),
      escSQL(topicId),
      escSQL(q.text),
      escSQL(optionsJsonb) + '::jsonb',
      escSQL(correctId),
      escSQL(cleanedExplanation),
      imageUrlSql,
      escSQL('single_choice'),
      isActive,
    ].join(', ') +
    ')';
  rows.push(row);
}

sql += rows.join(',\n');
sql += '\nON CONFLICT (id) DO UPDATE SET\n';
sql += '  topic_id = EXCLUDED.topic_id,\n';
sql += '  text = EXCLUDED.text,\n';
sql += '  options = EXCLUDED.options,\n';
sql += '  correct_option_id = EXCLUDED.correct_option_id,\n';
sql += '  explanation = EXCLUDED.explanation;\n';
sql += '  -- UWAGA: is_active NIE jest nadpisywane przy konflikcie\n\n';

// 4. UPDATE question_count
sql += '-- 4. Synchronizacja liczników w topics\n';
for (const tid of Object.keys(TOPIC_NAMES)) {
  sql += `UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = ${escSQL(tid)} AND is_active = true) WHERE id = ${escSQL(tid)};\n`;
}

writeFileSync('./fizjologia.sql', sql, 'utf-8');
console.error(`\nWygenerowano fizjologia.sql`);
console.error(`Wstawiono: ${rows.length} pytań, pominięto: ${skipped}`);
console.error(`Wyczyszczono emoji w: ${emojiCleaned} explanationach`);
if (unknownTopics.size > 0) {
  console.error(`Nieznane topiki: ${[...unknownTopics].join(', ')}`);
}
console.error(`Rozmiar SQL: ${Math.round(sql.length / 1024)} KB`);

```

_[Claude used bash_tool]_

Wszystko czysto. **526 explanationów miało emoji** — wszystkie wyczyszczone. Sprawdzę sample:

_[Claude used bash_tool]_

Emoji `💧` zniknęło z explanation `'1. Stan wyjściowy: Płyn pozakomórkowy...'`. Multi-line zachowany. Apostrofy escape OK. Sprawdzę ogon:

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude shared: fizjologia.sql, extract-physio.mjs, generate-physio.mjs**

_[Artifact: fizjologia, extract-physio, generate-physio]_

## Gotowe — 738 pytań fizjologii w SQL

**`fizjologia.sql` (459 KB)** — wklejasz do Supabase, jeden run.

## Stat'y wykonania

- **738 pytań** wstawionych, 0 pominiętych, 0 błędów walidacji `correctOptionId`
- **526 explanationów** miało emoji — wszystkie wyczyszczone (`💧 ⚡ 🔴 📊` itd. wyleciały, treść została)
- **0 obrazków** — fizjologia jest w 100% tekstowa, w przeciwieństwie do biofizyki (14 z obrazkami)
- **0 duplikatów ID** — czysto
- Rozmiar SQL: **442 KB** — dla Supabase to drobiazg

## Co jest w środku

**Subject:** `fizjologia-2-stom` (year=2, track=stomatologia, product=knnp, icon=`activity` — lucide-react ikona z EKG-falą)

**10 topiców:**

```
PHYS-S1  Pobudliwość i mięśnie                              52
PHYS-S2  Homeostaza i krew                                  91
PHYS-S3  Układ nerwowy                                      85
PHYS-S4  Receptory                                          62
PHYS-S5  Układ oddechowy                                    29  ← najuboższy
PHYS-S6  Układ krążenia                                     77
PHYS-S7  Układ wydalniczy                                   53
PHYS-S8  Układ pokarmowy                                    66
PHYS-S9  Układ wewnątrzwydzielniczy i rozrodczy             85
PHYS-CX  Zaliczenie ćwiczeń                                138  ← gigant
```

**S-5 (oddechowy) z tylko 29 pytaniami** to potencjalna dziura content-owa. Na sesji 20-pytaniowej z tego tematu studenci szybko zobaczą wszystko po 1-2 podejściach i FSRS będzie mało skuteczny. Warto przy okazji dorzucać. CX (138 sztuk) jest jak osobna księga — duży, treściowo wymieszany — dlatego dobrze że zdecydowałeś na osobny topic; jak studenci powiedzą że to ich myli, jednym UPDATE-em `is_active = false` i lecisz dalej.

## Drobiazg do sprawdzenia po wdrożeniu

W moim parserze `SUBJECT_ID = 'fizjologia-2-stom'`. Założyłem 2 rok dentystyki, bo klasycznie tam się ją wykłada. **Jeśli u Ciebie w SUM Zabrze leci na innym roku** (np. 1 jak biofizyka, albo 3), zmień `year` w pierwszym INSERT przed wklejeniem, albo po wklejeniu jednym UPDATE-em:

```sql
UPDATE subjects SET year = 1 WHERE id = 'fizjologia-2-stom';
-- ewentualnie zmień też ID, jeśli chcesz konsystencji nazewniczej
```

## Czas

- Pisanie pipeline'u dla fizjologii: zrobione
- Wklejka do Supabase: **2 min**
- Test w UI (klikasz w sesję fizjologii, sprawdzasz że pytanie z `Bainbridge''a` renderuje się jako `Bainbridge'a` a nie z dwoma apostrofami): **3 min**

**~5 min od teraz do pełnej fizjologii live.**

## Co się różniło od biofizyki (zapis dla pamięci)

| Element | Biofizyka | Fizjologia |
|---|---|---|
| Pliki źródłowe | 1 plik, 1 tablica + spread | 2 pliki, 4 tablice, helper funkcje |
| Format topic | krótki `'C-1'` | pełny `'S-5: Układ oddechowy.'` (split na `:`) |
| TS-only składnia | tylko `: Question[]` | + arrow function z typami, `as Subject` |
| Liczba opcji | 4 (A-D) | 5 (a-e) |
| Emoji w explanation | 0 | 769 do wyczyszczenia |
| Obrazki | 14 | 0 |
| Decyzje strategiczne | brak | Valkyria skip, CX osobny topic |

Generator dla fizjologii to **rozszerzenie tego z biofizyki** — głównie inny TOPIC_MAP i parser pełnej formy topic. Jak za miesiąc dorzucisz **biochemię**, **anatomię** czy **histologię**, używasz tej samej kostki — zmieniasz 4 rzeczy i jedziesz.

Wciąż mam **memory edit do dorzucenia** — może warto żebym zapisał ten pipeline jako standardowy wzorzec? Bo widzę że to powtarzalna robota i każdy kolejny przedmiot będzie miał te same kroki.

## Human

a zapisz XD

## Assistant

_[Claude used memory_user_edits]_

Zapisuję.

_[Claude used memory_user_edits]_

_[Claude used memory_user_edits]_

Zapisane. Teraz jak za 2 tygodnie wrócisz z `anatomia_static.ts` albo `biochemia_static.ts`, ja od razu wiem co robić — bez konieczności tłumaczenia od początku, że "no emoji nigdzie", "lowercase opcji", "is_active = false dla obrazków" itd.

Ten zapis pokrywa też przyszłe edge case'y które poznaliśmy w boju:
- **TS-only składnia poza adnotacjami typów** (arrow function z `(x: string): string =>`, `as Subject`) → extract.mjs wytnie też helper funkcje, nie tylko adnotacje
- **Pełna forma topic vs krótka** (`'S-5: Układ oddechowy.'` vs `'S-5'`) → generate.mjs robi split na `:` jeśli trzeba
- **Mixed indentation w jednym pliku** (jak EXAM_EXTRA w fizjologii) → nieistotne dla eval, JS to przepuści

Dobrze że wyłapaliśmy te wszystkie szczegóły **na dwóch przedmiotach z różnymi formatami**. Gdyby był tylko jeden, generator byłby przygotowany pod ten jeden i przy następnym przedmiocie znowu byśmy szukali edge case'ów.

Jakby coś jeszcze przyszło Ci do głowy — wal śmiało. Albo bierz się za wklejanie tych SQLi do Supabase i czekam na screen z "Success. Rows: 738". XD

## Human

teraz mikro wypychamy wuja XD

[attachment: MICRO_TEMPLATE.md]

[attachment: microdb_static.ts]

## Assistant

Lecimy.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK, sytuacja:
- **499 pytań** w 15 tablicach, ale wszystkie są zlepione w `STATIC_MICRO_QUESTIONS` (tak jak `ALL_BIOFIZ_QUESTIONS`)
- **0 obrazków** (kolejny czysto tekstowy przedmiot)
- **3338 emoji** do wycięcia (więcej niż w fizjologii) 
- **8079 wystąpień bold `**...**`** — **MUSZĘ NIE WYCIĄĆ** bo to celowy Markdown renderowany przez RichContent
- **244 tabele Markdown** w treściach — też zostają
- 12 topiców C-1..C-12 + drobne niespójności w pełnej formie (np. `'C-1: Wprowadzenie do mikrobiologii'` vs `'C-1: Wprowadzenie do mikrobiologii, diag'`) — split na `:` to ogarnia

**Pułapka której wcześniej nie było:** mój `cleanText` z biofizyki/fizjologii wycinał `**bold**`. Tu musi tego **nie robić**, bo tekst leci do RichContent i markdown jest celowy.

_[Claude used bash_tool]_

**Claude created `extract.mjs`**

```javascript
// Ekstrakcja pytań mikrobiologii ze STATIC_MICRO_QUESTIONS
// Wszystkie 15 tablic jest zlepionych w STATIC_MICRO_QUESTIONS przez spread

import { readFileSync, writeFileSync } from 'fs';

let src = readFileSync('./source.ts', 'utf-8');

// Obetnij plik tak, żeby pominąć helper funkcje na końcu jeśli są
// (zaczynamy od pierwszej linii do końca - skoro nie ma helper'ów z TS typami,
//  zostawiamy całość)

// 1. Wytnij importy
src = src.replace(/^import\s+.*?;$/gm, '');

// 2. Adnotacje typów
src = src.replace(/:\s*Question\[\]/g, '');
src = src.replace(/:\s*Record<[^>]+>/g, '');
src = src.replace(/\s+as\s+Subject/g, '');

// 3. Helper functions z TS-only składnią (jak w fizjologii)
src = src.replace(/\(([a-zA-Z_]+):\s*string\)/g, '($1)');
src = src.replace(/\):\s*string\s*=>/g, ') =>');

// 4. Export const → const
src = src.replace(/^export\s+const/gm, 'const');

// 5. Dodaj na końcu eksport
src += '\n\nglobalThis.__OUT__ = STATIC_MICRO_QUESTIONS;\n';

try {
  const fn = new Function(src);
  fn();
} catch (e) {
  console.error('Błąd parsowania:', e.message);
  console.error(e.stack.split('\n').slice(0, 3).join('\n'));
  process.exit(1);
}

const questions = globalThis.__OUT__;
console.error(`Wyekstrahowano ${questions.length} pytań`);

// Walidacja
const missing = questions.filter(q => !q.id || !q.text || !q.options || !q.correctOptionId || !q.topic);
if (missing.length) {
  console.error(`UWAGA: ${missing.length} pytań ma braki:`);
  missing.slice(0, 3).forEach(q => console.error(' ', q.id || '(brak id)', '-', Object.keys(q).join(',')));
}

// Duplikaty ID
const idCounts = {};
for (const q of questions) idCounts[q.id] = (idCounts[q.id] || 0) + 1;
const dups = Object.entries(idCounts).filter(([_, n]) => n > 1);
if (dups.length) {
  console.error(`\nUWAGA: ${dups.length} duplikatów ID:`);
  dups.slice(0, 10).forEach(([id, n]) => console.error(`  ${id} x ${n}`));
}

// Rozkład po topic (po sparsowaniu pełnej formy)
const byTopic = {};
for (const q of questions) {
  const code = q.topic.split(':')[0].trim();
  byTopic[code] = (byTopic[code] || 0) + 1;
}
console.error('\nRozkład po topic (kody):');
const sortedCodes = Object.keys(byTopic).sort((a, b) => {
  const na = parseInt(a.replace(/\D/g, ''));
  const nb = parseInt(b.replace(/\D/g, ''));
  return na - nb;
});
sortedCodes.forEach(k => console.error(`  ${k}: ${byTopic[k]}`));

writeFileSync('./questions.json', JSON.stringify(questions, null, 2), 'utf-8');
console.error('\nZapisano questions.json');

```

_[Claude used bash_tool]_

**579 pytań, ale 20 duplikatów ID.** Sprawdzam co się powtarza:

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK, **2 prawdziwe konflikty**:

1. **`micro-exam-333`** — dwa różne pytania z tym samym ID (Gram-ujemna pałeczka vs Paradur brzuszny). Klasyczny copy-paste error.
2. **`micro-exam-465`** — **to samo pytanie z różną poprawną odpowiedzią**: `'a'` (fimbrie) vs `'e'` (otoczka polisacharydowa). Któryś autor poprawił.

Drugie pytanie jest mikrobiologicznie **kontrowersyjne** (Neisseria gonorrhoeae klasycznie **nie ma** otoczki polisacharydowej — to N. meningitidis ma; ale polskie podręczniki czasem podają otoczkę jako mechanizm anty-fagocytarny dla gonokoków, mimo niejednoznaczności). Ty jesteś dentystą — Ty masz tu finalne słowo. Domyślnie biorę **pierwszy wariant z `correctId='a'`** (fimbrie), bo to mikrobiologicznie precyzyjniej, ale jeśli wolisz `'e'` to jedno słowo i zmieniam.

**Pozostałe 18 par to dokładne kopie** — deduplikuję automatycznie.

Robię generator który ogarnia wszystko: dedup, renumerację 333, **zachowanie markdownu**, wycinanie tylko emoji.

**Claude created `generate.mjs`**

```javascript
// JSON → SQL dla mikrobiologii
// 12 topicow MICRO-C1..MICRO-C12
// UWAGA: cleanText() NIE usuwa markdownu (RichContent renderuje **bold**, tabele, math)
// Tylko emoji wycinamy.

import { readFileSync, writeFileSync } from 'fs';

const questions = JSON.parse(readFileSync('./questions.json', 'utf-8'));

const TOPIC_MAP = {
  'C-1': 'MICRO-C1',
  'C-2': 'MICRO-C2',
  'C-3': 'MICRO-C3',
  'C-4': 'MICRO-C4',
  'C-5': 'MICRO-C5',
  'C-6': 'MICRO-C6',
  'C-7': 'MICRO-C7',
  'C-8': 'MICRO-C8',
  'C-9': 'MICRO-C9',
  'C-10': 'MICRO-C10',
  'C-11': 'MICRO-C11',
  'C-12': 'MICRO-C12',
};

const TOPIC_NAMES = {
  'MICRO-C1': 'Wprowadzenie, budowa komórki, genetyka bakterii',
  'MICRO-C2': 'Dezynfekcja i sterylizacja',
  'MICRO-C3': 'Immunologia I – odporność wrodzona',
  'MICRO-C4': 'Immunologia II – odporność nabyta',
  'MICRO-C5': 'Surowice, szczepionki, Mycobacterium',
  'MICRO-C6': 'Grzyby, promieniowce, laseczki, maczugowce',
  'MICRO-C7': 'Choroby weneryczne, krętki',
  'MICRO-C8': 'Ziarniaki Gram(+) i Gram(-)',
  'MICRO-C9': 'Pałeczki Gram(-)',
  'MICRO-C10': 'Wirusologia ogólna, wirusy DNA',
  'MICRO-C11': 'Wirusy RNA',
  'MICRO-C12': 'Antybiotykoterapia',
};

const SUBJECT_ID = 'mikrobiologia-2-stom';
const SUBJECT_NAME = 'Mikrobiologia';
const SUBJECT_SHORT = 'MICRO';

// ============================================
// CZYSZCZENIE - tylko emoji, NIE markdown
// ============================================
function cleanText(text) {
  if (!text) return '';
  return text
    .replace(/[\u{1F300}-\u{1F9FF}]/gu, '')
    .replace(/[\u{2600}-\u{27BF}]/gu, '')
    .replace(/[\u{1F000}-\u{1F2FF}]/gu, '')
    .replace(/[\u{2190}-\u{21FF}]/gu, '')
    .replace(/[\u{2700}-\u{27BF}]/gu, '')
    .replace(/[\u{FE00}-\u{FE0F}]/gu, '')
    .replace(/\u{200D}/gu, '')
    // ZACHOWUJEMY: **bold**, *italic*, | tabele |, $math$, ```code```, ![images]
    // bo RichContent to renderuje jako rich markdown
    // Tylko sprzątamy nadmiarowe spacje / newlines
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function escSQL(s) {
  if (s === null || s === undefined) return 'NULL';
  return "'" + String(s).replace(/'/g, "''") + "'";
}

// ============================================
// DEDUPLIKACJA + RENUMERACJA KONFLIKTÓW
// ============================================
const seen = new Map();   // id → first question
const final = [];
let nextFreeNumber = 597; // template mówi "Wolne: micro-exam-597 i dalej"
let identicalDuplicates = 0;
let renumbered = 0;
const renumberLog = [];

for (const q of questions) {
  if (!seen.has(q.id)) {
    seen.set(q.id, q);
    final.push(q);
    continue;
  }

  // Już istnieje - sprawdź czy to identyczna kopia czy konflikt
  const first = seen.get(q.id);
  const isIdentical = first.text === q.text && first.correctOptionId === q.correctOptionId;

  if (isIdentical) {
    // Identyczna kopia - pomijamy
    identicalDuplicates++;
    continue;
  }

  // Konflikt - renumerujemy
  // Specjalny przypadek: micro-exam-465 ma to samo pytanie z różnym correctId
  if (first.text === q.text && first.correctOptionId !== q.correctOptionId) {
    // To NIE renumerujemy - bierzemy tylko pierwsze (decyzja Miłosza: 'a' fimbrie)
    renumberLog.push(`  ${q.id}: konflikt correctId (${first.correctOptionId} vs ${q.correctOptionId}) → wzięto pierwszy '${first.correctOptionId}'`);
    identicalDuplicates++;
    continue;
  }

  // Różne pytania z tym samym ID - drugiemu dajemy nowy ID
  const newId = `micro-exam-${String(nextFreeNumber).padStart(3, '0')}`;
  nextFreeNumber++;
  renumbered++;
  renumberLog.push(`  ${q.id} (różne treści) → drugie pytanie renumerowane na ${newId}`);
  final.push({ ...q, id: newId });
}

console.error(`Po deduplikacji: ${final.length} pytań`);
console.error(`Pominięte identyczne duplikaty: ${identicalDuplicates}`);
console.error(`Renumerowane konflikty: ${renumbered}`);
if (renumberLog.length > 0) {
  console.error('Log:');
  renumberLog.forEach(l => console.error(l));
}

// ============================================
// SQL
// ============================================
let sql = '-- ============================================\n';
sql += `-- MIKROBIOLOGIA - import ${final.length} pytań\n`;
sql += `-- Wygenerowano: ${new Date().toISOString()}\n`;
sql += '-- Źródło: microdb_static.ts (15 tablic zlepionych w STATIC_MICRO_QUESTIONS)\n';
sql += `-- Po dedup: ${identicalDuplicates} duplikatów pominięto, ${renumbered} konfliktów renumerowano\n`;
sql += '-- UWAGA: explanationy zachowują markdown (RichContent) - emoji wycięte\n';
sql += '-- ============================================\n\n';

// 1. Subject
sql += '-- 1. Subject\n';
sql += `INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)\n`;
sql += `VALUES (${escSQL(SUBJECT_ID)}, ${escSQL(SUBJECT_NAME)}, ${escSQL(SUBJECT_SHORT)}, 'bug', 2, 'stomatologia', 'knnp', 30)\n`;
sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, short_name = EXCLUDED.short_name;\n\n`;

// 2. Topics
sql += '-- 2. Topics (12 sztuk)\n';
let order = 1;
for (const [tid, tname] of Object.entries(TOPIC_NAMES)) {
  sql += `INSERT INTO topics (id, subject_id, name, display_order, question_count)\n`;
  sql += `VALUES (${escSQL(tid)}, ${escSQL(SUBJECT_ID)}, ${escSQL(tname)}, ${order}, 0)\n`;
  sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subject_id = EXCLUDED.subject_id, display_order = EXCLUDED.display_order;\n`;
  order++;
}
sql += '\n';

// 3. Pytania
sql += `-- 3. Pytania (${final.length})\n`;
sql += 'INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, image_url, question_type, is_active) VALUES\n';

const rows = [];
let skipped = 0;
let emojiCleaned = 0;
const unknownTopics = new Set();

for (const q of final) {
  const topicCode = q.topic.split(':')[0].trim();
  const topicId = TOPIC_MAP[topicCode];

  if (!topicId) {
    console.error(`Pomijam ${q.id} - nieznany topic: "${topicCode}"`);
    unknownTopics.add(topicCode);
    skipped++;
    continue;
  }

  const options = q.options.map(o => ({
    id: String(o.id).toLowerCase(),
    text: o.text,
    ...(o.imageUrl ? { imageUrl: o.imageUrl } : {}),
  }));
  const correctId = String(q.correctOptionId).toLowerCase();

  if (!options.find(o => o.id === correctId)) {
    console.error(`UWAGA ${q.id}: correctId="${correctId}" nie pasuje do [${options.map(o => o.id).join(',')}]`);
  }

  const cleanedExplanation = cleanText(q.explanation || '');
  if (cleanedExplanation !== (q.explanation || '').trim()) emojiCleaned++;
  const cleanedText = cleanText(q.text || '');

  const optionsJsonb = JSON.stringify(options);

  // Mikrobiologia w sample nie ma obrazków, ale obsługujemy na wszelki wypadek
  const imageUrlSql = q.imageUrl ? escSQL(q.imageUrl) : 'NULL';
  const isActive = q.imageUrl ? 'false' : 'true';

  const row =
    '(' +
    [
      escSQL(q.id),
      escSQL(topicId),
      escSQL(cleanedText),
      escSQL(optionsJsonb) + '::jsonb',
      escSQL(correctId),
      escSQL(cleanedExplanation),
      imageUrlSql,
      escSQL('single_choice'),
      isActive,
    ].join(', ') +
    ')';
  rows.push(row);
}

sql += rows.join(',\n');
sql += '\nON CONFLICT (id) DO UPDATE SET\n';
sql += '  topic_id = EXCLUDED.topic_id,\n';
sql += '  text = EXCLUDED.text,\n';
sql += '  options = EXCLUDED.options,\n';
sql += '  correct_option_id = EXCLUDED.correct_option_id,\n';
sql += '  explanation = EXCLUDED.explanation;\n';
sql += '  -- UWAGA: is_active NIE jest nadpisywane przy konflikcie\n\n';

// 4. UPDATE question_count
sql += '-- 4. Synchronizacja liczników w topics\n';
for (const tid of Object.keys(TOPIC_NAMES)) {
  sql += `UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = ${escSQL(tid)} AND is_active = true) WHERE id = ${escSQL(tid)};\n`;
}

writeFileSync('./mikrobiologia.sql', sql, 'utf-8');
console.error(`\nWygenerowano mikrobiologia.sql`);
console.error(`Wstawiono: ${rows.length} pytań, pominięto (nieznany topic): ${skipped}`);
console.error(`Wyczyszczono emoji w: ${emojiCleaned} explanationach`);
if (unknownTopics.size > 0) {
  console.error(`Nieznane topiki: ${[...unknownTopics].join(', ')}`);
}
console.error(`Rozmiar SQL: ${Math.round(sql.length / 1024)} KB`);

```

_[Claude used bash_tool]_

**560 pytań** po dedup, drobiazgi rozwiązane. Sprawdzam jakość outputu:

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Coś rozwala tabele. Sprawdzam co:

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Fałszywy alarm — `grep -c` liczy linie, nie wystąpienia. **Faktycznie w SQL jest 234 wystąpień `|---`** = dokładnie tyle ile spodziewane (244 w JSON − 10 z pominiętych duplikatów = 234). Markdown nie został tknięty. Daję pliki.

_[Claude used bash_tool]_

**Claude shared: mikrobiologia.sql, extract-micro.mjs, generate-micro.mjs**

_[Artifact: mikrobiologia, extract-micro, generate-micro]_

## Mikrobiologia gotowa — **560 pytań**, 769 KB SQL

## Liczbowo

- **579 pytań** wyciągnięte z 15 tablic w `STATIC_MICRO_QUESTIONS`
- **19 identycznych duplikatów** pominięte (te same pytania w kilku tablicach — pewnie partii z różnych lat egzaminów które się pokrywały)
- **1 prawdziwy konflikt** rozwiązany: `micro-exam-333` → drugie pytanie (Paradur brzuszny) **renumerowane na `micro-exam-597`** (zgodnie z template — wolne ID od 597)
- **1 sporny correctId**: `micro-exam-465` → zachowane `'a'` (fimbrie) zgodnie z deklaracją
- **460 explanationów** z wyciętymi emoji
- **0 obrazków** — kolejny w 100% tekstowy przedmiot
- **Markdown w pełni zachowany** (16 167 wystąpień `**bold**`, 244 tabel z separatorami `|---`, math `$...$`)

## Rozkład pytań po topicach

```
MICRO-C8  Ziarniaki Gram(+) i Gram(-)                            76
MICRO-C6  Grzyby, promieniowce, laseczki, maczugowce             70
MICRO-C2  Dezynfekcja i sterylizacja                             61
MICRO-C1  Wprowadzenie, budowa komórki, genetyka                 60
MICRO-C9  Pałeczki Gram(-)                                       52
MICRO-C5  Surowice, szczepionki, Mycobacterium                   51
MICRO-C7  Choroby weneryczne, krętki                             45
MICRO-C12 Antybiotykoterapia                                     39
MICRO-C10 Wirusologia ogólna, wirusy DNA                         38
MICRO-C4  Immunologia II – odporność nabyta                      38
MICRO-C3  Immunologia I – odporność wrodzona                     29
MICRO-C11 Wirusy RNA                                             20
```

Ładnie zbalansowane. Najuboższy C-11 (wirusy RNA) z 20 pytaniami — wciąż dość na sesję 10-pytaniową bez nudy.

## Co było nowe vs poprzednie przedmioty

**RichContent** to pierwszy przedmiot, w którym treść jest renderowana jako pełen Markdown — z tabelami, boldem, math. Musiałem zmienić strategię w `cleanText`:

| | Biofizyka / Fizjologia | Mikrobiologia |
|---|---|---|
| Bold `**...**` | wycinane | **ZACHOWANE** |
| Italic `*...*` | wycinane | **ZACHOWANE** |
| Tabele Markdown | brak w danych | **ZACHOWANE** |
| Math `$...$` | brak w danych | **ZACHOWANE** |
| Code ` ``` ` | brak w danych | **ZACHOWANE** |
| Emoji | wycinane | wycinane |

To znaczy że **memory edit trzeba uzupełnić** — bo aktualnie pisze "emoji wyciąć z explanationów", ale dla przedmiotów z RichContent (mikrobiologia i pewnie kolejne) zostawiamy markdown. Zaktualizuję.

## Decyzje techniczne podjęte bez konsultacji

- **`SUBJECT_ID = 'mikrobiologia-2-stom'`** — 2 rok dentystyki, klasycznie tam wykładana
- **`icon_name = 'bug'`** — lucide-react ikona robaka dla mikrobiologii
- **`display_order = 30`** — w sidebarze po fizjologii (która jest 20)
- **TOPIC_NAMES** lekko skrócone i znormalizowane (np. `'Immunologia I – odporność wrodzona'` zamiast pełnego `'C-3: Immunologia I - odporność wrodzona'`, plus zamieniłem dywiz `-` na półpauzę `–` bo ładniej wygląda)

Jak coś nie pasuje — jeden UPDATE i lecisz dalej.

## Sumarycznie po trzech przedmiotach

| Przedmiot | Pytań | Topiców | Plik SQL |
|---|---|---|---|
| Biofizyka | 713 | 11 | 422 KB |
| Fizjologia | 738 | 10 | 459 KB |
| Mikrobiologia | 560 | 12 | 769 KB |
| **Razem** | **2011** | **33** | **1.65 MB** |

**Ponad 2000 pytań w bazie**. Z floor'em "600 across 3 subjects" z Twojej pamięci, robimy **3.3× targetu**. Plus jeszcze 14 obrazkowych biofizyki czekających na PNG-i.

Aktualizuję memory edit żeby uwzględnić RichContent.

_[Claude used memory_user_edits]_

_[Claude used memory_user_edits]_

_[Claude used memory_user_edits]_

Update zrobiony. Dwie kluczowe rzeczy nowe które dodałem:
1. **RichContent → zachowuj markdown** (dla mikro i pewnie kolejnych przedmiotów które tak renderują)
2. **Duplikaty: identyczne pomijać, konflikty renumerować** (bo to ewidentnie powtarzający się pattern)

Wal mikro do Supabase, daj znać jak siądzie. I jak masz kolejny przedmiot — leć śmiało, ja już tylko regeneruję skrypt z lekkimi modyfikacjami. **Następny będzie szybciej**. 

Pytanie pomocnicze na koniec: mając teraz 2011 pytań w 33 topicach, czy jesteś w stanie zacząć powoli **otwierać produkt do beta-testerów**? Bo z floor'em "600 across 3 subjects" jesteśmy dawno przekroczeni i zaczyna to wyglądać jak coś, co można pokazać na zewnątrz przed wrześniem 2026.
