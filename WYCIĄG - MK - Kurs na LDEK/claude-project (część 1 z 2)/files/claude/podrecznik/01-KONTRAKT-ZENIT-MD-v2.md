# Kontrakt formatu rozdziału: ZENIT-MD v2

Wersja 1.0 · 15.11.2026 · obowiązuje kod (renderer, kompilator, walidator, import) i treść (agenci, redakcja).

Ten dokument zastępuje pilotaż. Kod i treść ruszają równolegle od niego. Każde odstępstwo łapie walidator (`npm run podrecznik:check`), a importer nie przyjmie rozdziału z błędem.

Zmiana kontraktu = nowa wersja tego pliku + migracja walidatora + przebudowa wszystkich rozdziałów. Nie zmieniamy go „po cichu” w jednym rozdziale.

---

## 1. Gdzie leży rozdział i co jest źródłem prawdy

```
content/<przedmiot>/
  wyklad/                 part*.mjs + deck.json (kopie z KursLDEW_zrodla, źródło slajdów)
  podrecznik/
    <TEMAT>.md            rozdział, np. CHS-03.md  ← ŹRÓDŁO PRAWDY ROZDZIAŁU
  algorytmy/<id>.json     drzewa decyzji dla ::algorytm
  hasla/<TEMAT>/*.md      hasła (bez zmian względem 04-KONTRAKT-TRESCI-HASEL.md)
content/ryciny/<przedmiot>/<id>.webp + <id>.json   ryciny i ich warstwa etykiet
```

- `<przedmiot>`: krótki katalog (`chirurgia`, `zachowawcza`, `endodoncja`, `periodontologia`, `bloniaste`, `protetyka`, `ortodoncja`, `dziecieca`, `ratunkowa`, `bioetyka`, `zdrowie-publiczne`, `orzecznictwo`). Mapowanie na `subject_id` jest w `scripts/podrecznik/lib/subjects.ts`.
- **Kompilator (`podrecznik:compile`) uruchamiamy raz na rozdział**, żeby wygenerować szkic z `part*.mjs`. Od tej chwili źródłem prawdy jest plik `.md`, a redakcja i agenci pracują na nim.
- Kompilator zapisuje w frontmatterze `zrodla_slajdow` i `source_hash` (hash bloków `part*.mjs`). Gdy slajdy zmienią się później, walidator daje **ostrzeżenie** `W-SRC-DRIFT`, a nie nadpisuje rozdziału.
- Ponowna kompilacja na istniejący plik wymaga flagi `--force` i robi kopię `<TEMAT>.md.bak`.

## 2. Frontmatter (YAML, wymagany)

```yaml
---
id: chir-chs-03                 # notes.id: <prefiks przedmiotu>-<temat małymi literami>
temat: CHS-03                   # topics.id
przedmiot: ldew-chirurgia-stomatologiczna   # subject_id (kanoniczny ldew-*, dla 4 części LDEK: ldek-*)
tytul: Znieczulenie miejscowe w chirurgii stomatologicznej
slug: znieczulenie-miejscowe    # unikalny w przedmiocie, [a-z0-9-]
podtytul: Farmakologia, techniki, powikłania     # opcjonalnie
wersja: 1.0.0                   # semver; patch = poprawki, minor = nowa sekcja, major = przebudowa
status: draft                   # draft | reviewed | published
recenzja: auto                  # auto (bramki) | expert (zaakceptował lekarz)
recenzent: null                 # np. "lek. dent. A.B." przy recenzja: expert
zrodlo: "Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1"
strony: "98–131"
zrodla_slajdow: ["CHIR/C2/partAB.mjs#A", "CHIR/C2/partAB.mjs#B"]
source_hash: 3f1c…              # wpisuje kompilator
tagi: [znieczulenie, farmakologia]
---
```

Pola liczone przy imporcie (nie wpisuje się ich ręcznie): `content_hash`, `word_count`, `reading_minutes`, `toc`, `solver_score` (z bramki), `essence_md`.

## 3. Struktura rozdziału

```
# <tytuł rozdziału>                       ← jeden H1, równy frontmatter.tytul

:::esencja                                 ← wymagane, 4–8 punktów, ≤ 900 znaków
- …
:::

::::sekcja{#anchor waga=1..3 strony="N–M" hasla="slug,slug"}
## <tytuł sekcji>                         ← jeden H2 na sekcję, pierwszy element sekcji
> [!ZAPAMIETAJ]                            ← wymagane, pierwszy blok po H2
> Jedno do trzech zdań.

…treść sekcji…

::pytanie{id="…" rola="sekcja"}           ← wymagane: co najmniej 1 na sekcję
::::
```

Zasady:

- **Rozdział = 6–12 sekcji.** Sekcja = 300–1 200 słów (bez bloków pogłębienia). Krótsze tematy łączymy w jedną sekcję, dłuższe dzielimy.
- **Kotwica** `#anchor`: `^[a-z0-9][a-z0-9-]{0,79}$`, unikalna w rozdziale, **stabilna między wersjami**. Zmiana kotwicy wymaga wpisu w `przekierowania` (§7) albo walidator zgłasza błąd `E-ANCHOR-CHANGED`.
- **`waga`**: 3 = temat, z którego pytania padają regularnie; 2 = pojawia się; 1 = tło. Kompilator proponuje wagę z liczby pytań CEM powiązanych z hasłami sekcji, redakcja może ją zmienić.
- **`hasla`**: lista slugów haseł omawianych w sekcji (z `content/<przedmiot>/hasla`). Na tej liście opiera się most „pytanie → pojęcie → §”. Pierwszy slug na liście w sekcji, w której hasło jest omawiane najpełniej, to **dom hasła** (karta odpowiedzi prowadzi tutaj). Hasło może mieć tylko jeden dom w całym przedmiocie.
- Podsekcje: H3 wewnątrz sekcji. H4 i głębiej są zabronione.
- Kolejność sekcji w pliku = kolejność w spisie.

## 4. Bloki treści

### 4.1 Callouty (składnia z ZENIT-MD v1, bez zmian)

| Callout | Kiedy | Limit |
|---|---|---|
| `> [!ZAPAMIETAJ]` | jedno zdanie, które ma zostać w głowie; pierwszy blok sekcji | ≤ 400 znaków |
| `> [!LANCUCH] Tytuł` | przyczyna → mechanizm → skutek; treść to lista numerowana, każdy punkt = krok | 3–8 kroków |
| `> [!PULAPKA]` | typowy błąd i dystraktor | ≤ 500 znaków |
| `> [!ANALOGIA]` | obraz „jak dla 6-latka” z fachowymi nazwami | ≤ 500 znaków |
| `> [!POZA]` | treść spoza podręcznika bazowego (wytyczne, nowsza literatura) z przypisem | — |
| `> [!SPRAWDZ]` / `> [!ODPOWIEDZ]` | pytanie otwarte i ukryta odpowiedź (jak w notatkach) | — |

Łańcuch z listą numerowaną renderuje się jako komponent krok po kroku (przycisk „Dalej”).

### 4.2 Dyrektywy (nowe w v2, parsowane przez `remark-directive`)

| Dyrektywa | Postać | Co robi |
|---|---|---|
| Esencja | `:::esencja` … `:::` | tryb Esencja; z niej powstaje `essence_md` i audio |
| Sekcja | `::::sekcja{#a waga=2 strony="1–2" hasla="x,y"}` … `::::` | patrz §3 |
| Wytłumacz prościej | `:::wytlumacz` … `:::` | wersja prostsza poprzedzającego akapitu; renderuje się za przełącznikiem |
| Pogłębienie | `:::poglebienie{tytul="…"}` … `:::` | widoczne tylko na poziomie „Pogłębienie” |
| Aktualizacja | `:::aktualizacja{zrodlo="ESE 2023" rok=2023}` … `:::` | pigułka „Aktualizacja”; wymaga `zrodlo` |
| Pułapka z pytaniami | `:::pulapka{pytania="id1,id2"}` … `:::` | jak `[!PULAPKA]` + link do pytań |
| Różnicowanie | `:::roznicowanie{a="slug" b="slug"}` + tabela GFM + `:::` | tabela X vs Y; zasila `concept_links.diff` (§6) |
| Rycina | `::rycina{id="chir-03-02" tryb="podpisy"}` | rycina warstwowa z katalogu; `tryb`: `podpisy` \| `odkrywaj` \| `test` (domyślny tryb startowy) |
| Wariant ryciny | `::rycina{id="chir-03-02" warianty="ok,back,low"}` | przełącznik nakładek (np. tor igły) z `overlays` ryciny |
| Pytanie | `::pytanie{id="cem-…" rola="pretest\|sekcja\|zamykajacy"}` | pytanie z bazy osadzone w tekście |
| Algorytm | `::algorytm{id="chir-ianb-niepowodzenie"}` | klikalne drzewo z `algorytmy/<id>.json` |
| Widget | `::widget{typ="dawka-max" preset="artykaina"}` | kalkulator; typy w `features/podrecznik/widgets/registry.ts` |
| Termin | `:h[języczek żuchwy]{slug="jezyczek-zuchwy"}` | jawny link do hasła (kompilator linkuje też automatycznie po aliasach) |
| Lek | `:lek[artykaina]{id="artykaina"}` | jawny link do karty leku |
| Przypis | `:przypis[ESE 2023]{url="https://…" dostep="2026-11-13"}` | przypis zewnętrzny |

Inline z v1 bez zmian: `**pogrubienie**`, `[B]` (złota kropka, maks. 30% sekcji w rozdziale), `(s. N)`, `(s. N–M)`, `(rozdz. 3, s. 27)`.

### 4.3 Rozmieszczenie pytań

- **Pretest:** dokładnie 2 × `rola="pretest"` w rozdziale, zaraz po Esencji.
- **Sekcja:** co najmniej 1 × `rola="sekcja"` na sekcję, na końcu sekcji.
- **Zamykający:** 3–5 × `rola="zamykajacy"`, na końcu rozdziału, poza sekcjami.
- Pytanie z `rola="pretest"` nie może się powtórzyć jako `sekcja` ani `zamykajacy`.
- **Odłożone dla bramki solvera:** pytania z tematu, które **nie** występują w rozdziale ani w pytaniach osadzonych; wybiera je skrypt bramki (§8).

## 5. Ryciny

Katalog: `content/ryciny/<przedmiot>/<id>.json` + plik obrazu. Import wypełnia tabelę `figures`.

```json
{
  "id": "chir-03-02",
  "plik": "chir-03-02.webp",
  "szerokosc": 1600, "wysokosc": 1000,
  "alt": "Przyśrodkowa powierzchnia prawej żuchwy z przebiegiem nerwów",
  "podpis": "Ryc. 3.2. Przyśrodkowa powierzchnia prawej żuchwy.",
  "pinezki": [
    { "id": "lingula", "x": 0.669, "y": 0.555, "etykieta": "Języczek żuchwy",
      "opis": "Blaszka kostna przed otworem żuchwy.", "haslo": "jezyczek-zuchwy",
      "etykieta_x": 0.644, "etykieta_y": 0.49, "kotwica": "end" }
  ],
  "nakladki": [
    { "id": "ok", "plik": "chir-03-02-ok.svg", "opis": "Prawidłowo: depozyt nad języczkiem." },
    { "id": "back", "plik": "chir-03-02-back.svg", "opis": "Za dotylnie: ślinianka przyuszna, niedowład n. VII." }
  ],
  "licencja": "own_ai",
  "pochodzenie": {
    "wejscie": "opis",                 // opis | domena_publiczna | cc
    "zrodlo_pd": null,                 // np. "Gray 1918, ryc. 1234 (H.V. Carter, zm. 1897)"
    "model": "gpt-image", "proby": 4, "prompt_ref": "prompts/chir-03-02.txt",
    "podobienstwo": { "sprawdzono": ["Netter Head & Neck", "Sobotta"], "wynik": "brak" },
    "recenzent": "lek. dent. A.B.", "data": "2027-01-14"
  },
  "status": "reviewed"
}
```

- Współrzędne pinezek: ułamek szerokości i wysokości (0–1), żeby rycina skalowała się bez przeliczeń.
- **Na obrazie nie ma tekstu.** Etykiety są tylko w `pinezki`.
- Znak wodny `© Kurs na LDEK` jest wtapiany w obraz przy imporcie (`scripts/ryciny/watermark.ts`), w prawym dolnym rogu, 35% krycia. Ryciny zawsze na białej planszy (`plate` #FFFFFF), także w ciemnym motywie (brandbook, zasada 5).
### 5.1 Ukryte sloty rycin (zamówienia dla GPT)

Każda rycina, której jeszcze nie mamy, istnieje w rozdziale jako **slot**: dyrektywa `::rycina{id="…"}` + wpis w katalogu ze `status: ordered` i specyfikacją zamówienia (`zamowienie`: kategoria, rozmiar, prompt). Slot jest **niewidoczny dla czytelnika**: renderer nie rysuje ramki ani opisu, tekst płynie dalej bez przerwy, a walidator nie blokuje publikacji rozdziału.

Cykl życia ryciny:

| Status | Co widzi czytelnik | Kto zmienia |
|---|---|---|
| `ordered` | nic (slot ukryty) | kompilator tworzy slot z zamówienia |
| `draft` | nic | import pliku od GPT (`podrecznik:figures`) |
| `reviewed` | nic | akceptacja merytoryczna + pinezki w Etykieciarce |
| `published` | rycinę w miejscu slotu, z etykietą „Nowa” przez 14 dni | `podrecznik:figures --publish` |

Publikacja ryciny **nie zmienia wersji rozdziału**. Skrypt publikacji szuka rozdziałów, które osadzają rycinę (`notes.md` zawiera `::rycina{id="<id>"`), i unieważnia ich cache (`revalidateTag("chapter:<id rozdziału>", "max")`). Przy następnym wejściu sekcja „otwiera się” z nową ryciną; dziennik zmian rozdziału dostaje wpis „Nowa rycina w § X”.

- `licencja: unlicensed` z `status: published` jest niemożliwe (constraint w bazie). Rycina z podręcznika nigdy nie wychodzi do czytelnika: jej slot czeka na wersję od GPT albo z domeny publicznej.
- Opcjonalny tekst `zastepcza="…"` w dyrektywie służy tylko redakcji (podgląd w panelu), czytelnik go nie widzi.
- Lista zamówień: `content/ryciny/ZAMOWIENIA.csv` (generowana z `_ryciny_wszystkie.json`), identyfikator ryciny = identyfikator zamówienia = nazwa pliku od GPT.

## 6. Tabela różnicowania → `concept_links.diff`

```markdown
:::roznicowanie{a="artykaina" b="lidokaina"}
| Cecha | Artykaina 4% | Lidokaina 2% |
|---|---|---|
| Grupa chemiczna * | Amid z pierścieniem tiofenowym i wiązaniem estrowym | Amid |
| Okres półtrwania | ok. 20–30 min | ok. 90 min |
:::
```

- 3 kolumny: cecha, `a`, `b`. Gwiazdka ` *` na końcu nazwy cechy = „pytają o to” (`exam: true`).
- Import zapisuje `diff = [{"cecha","a","b","exam"}]` na relacji `roznicuj` w **obu** kierunkach (dla b→a kolumny zamienione).
- Relacja `roznicuj` między hasłami musi istnieć w hasłach (`powiazane`), inaczej `E-DIFF-NOLINK`.

## 7. Przekierowania kotwic

Na końcu frontmatteru:

```yaml
przekierowania:
  - { stara: blokada-ianb, nowa: ianb }
```

Walidator porównuje kotwice z poprzednią opublikowaną wersją (z bazy albo z `git show HEAD:`). Kotwica, która znikła bez przekierowania, to błąd `E-ANCHOR-CHANGED`.

## 8. Bramki jakości (kolejność w `podrecznik:check`)

| Kod | Poziom | Reguła |
|---|---|---|
| `E-FM` | błąd | frontmatter niekompletny albo niezgodny z bazą (temat nie należy do przedmiotu) |
| `E-STRUCT` | błąd | brak H1, brak esencji, sekcja bez H2/ZAPAMIETAJ/pytania, H4+ |
| `E-ANCHOR` | błąd | kotwica niepoprawna albo zdublowana |
| `E-ANCHOR-CHANGED` | błąd | kotwica znikła bez przekierowania |
| `E-ENTRY` | błąd | slug w `hasla` nie istnieje albo hasło ma dwa domy |
| `E-QUESTION` | błąd | `::pytanie` nie istnieje, nieaktywne, z innego przedmiotu albo zdublowane między rolami |
| `E-FIG` | błąd | rycina z dyrektywy nie istnieje w katalogu (slot `ordered` jest poprawny) |
| `E-ALGO` | błąd | algorytm: brak pliku, głębokość > 4, liść bez `a` |
| `E-WIDGET` | błąd | nieznany typ albo preset widgetu |
| `E-DIFF` / `E-DIFF-NOLINK` | błąd | tabela różnicowania ≠ 3 kolumny / brak relacji `roznicuj` |
| `E-WORDS` | błąd | słowo z listy zakazanej w prozie (§9) |
| `E-PAGES` | błąd | `(s. N)` poza zakresem `strony` rozdziału |
| `W-LENGTH` | ostrzeżenie | sekcja < 300 albo > 1 200 słów |
| `W-DOTS` | ostrzeżenie | złote kropki > 30% akapitów |
| `W-SRC-DRIFT` | ostrzeżenie | `source_hash` ≠ aktualny hash slajdów |
| `W-ENTRY-HOMELESS` | ostrzeżenie | hasło tematu bez domu w żadnej sekcji |
| `G-SOLVER` | bramka | `solver_score ≥ 0,85` wymagane do `status: published` przy `recenzja: auto` |

**Bramka solvera** (`podrecznik:solver --topic CHS-03`): model dostaje wyłącznie tekst rozdziału i odpowiada na 20 odłożonych pytań CEM z tematu (albo na wszystkie, jeśli jest ich mniej niż 20; minimum 8, inaczej bramka = „nie dotyczy” i decyduje recenzent). Wynik trafia do `solver_score` i raportu pytań, na które rozdział nie odpowiada.

## 9. Język i styl prozy

- Druga osoba, czas teraźniejszy: „celujesz”, „podajesz”, „rozpoznajesz”.
- Fachowa nazwa zawsze, przy pierwszym użyciu w sekcji z wyjaśnieniem w nawiasie albo w `[!ANALOGIA]`.
- Zdania do ok. 25 słów. Akapit do 6 zdań.
- Mechanizm jako łańcuch, nie jako lista luźnych faktów.
- **Zakazane w prozie** (`E-WORDS`, lista w `scripts/podrecznik/lib/forbidden.ts`): „LDEW”, „zenit”, „audyt”, „baza pytań”, „kluczowy/kluczowa/kluczowe”, odwołania do konkretnych pytań testowych („w pytaniu nr…”). Słowo „egzamin” wolno tylko w `:::pulapka` i `[!PULAPKA]`.
- Źródła książkowe Górskiej cytujemy wyłącznie jako „Górska R. (red.)”, bez nazwisk autorów rozdziałów.
- Dawki i wartości liczbowe leków: tylko z ChPL, z przypisem i datą weryfikacji.

## 10. Payload importu (`chapters_import_apply`)

```json
{
  "chapters": [{
    "id": "chir-chs-03", "subject_id": "ldew-chirurgia-stomatologiczna", "topic_id": "CHS-03",
    "slug": "znieczulenie-miejscowe", "title": "…", "subtitle": null, "source_ref": "…", "pages": "98–131",
    "version": "1.0.0", "md": "<pełny ZENIT-MD v2>", "toc": [{"slug":"…","title":"…","depth":2}],
    "word_count": 8400, "content_hash": "<sha256 md>", "source_hash": "<hash slajdów>",
    "essence_md": "<markdown esencji>", "status": "published", "review_level": "auto",
    "reading_minutes": 34, "solver_score": 0.9, "display_order": 3, "tags": ["…"],
    "reviewed_at": null, "reviewed_by_label": null,
    "sections": [{
      "anchor": "ianb", "ord": 3, "title": "Blokada nerwu zębodołowego dolnego",
      "depth": 2, "parent_anchor": null, "page_from": 112, "page_to": 118,
      "reading_seconds": 540, "weight": 3,
      "concept_slugs": ["ianb", "jezyczek-zuchwy"], "question_ids": ["cem-…"],
      "content_hash": "<sha256 sekcji>"
    }],
    "entry_homes": [{ "slug": "ianb", "anchor": "ianb" }],
    "anchor_redirects": [{ "old": "blokada-ianb", "new": "ianb" }]
  }]
}
```

`entry_homes` wysyłamy **zawsze w całości** dla rozdziału. Importer czyści dom haseł, których sekcja zniknęła.

## 11. Karta odpowiedzi hasła (`concept_entries.card`)

Liczona w `hasla:import` z pliku hasła i rozdziału:

```json
{
  "oneLiner": "Jedno zdanie odpowiedzi (≤ 220 znaków), z [!ZAPAMIETAJ] hasła.",
  "points": ["3–5 punktów, każdy ≤ 160 znaków"],
  "chain": ["krok", "krok", "krok"],
  "simpler": "Wersja prostsza z [!ANALOGIA] hasła albo null",
  "pages": "112–118",
  "sectionNoteSlug": "znieczulenie-miejscowe",
  "sectionAnchor": "ianb",
  "checkQuestionId": "cem-…",
  "related": [{ "slug": "artykaina", "name": "Artykaina", "relation": "zob" }]
}
```

`checkQuestionId` = pierwsze z `pytania_glowne` hasła, które jest aktywne. Brak = karta bez „Sprawdź się”.

---

## 12. Rozdział wzorcowy (fragment do testów kompilatora, renderera i walidatora)

Plik testowy: `scripts/podrecznik/fixtures/CHS-03.md`. Dawki w przykładzie są przykładowe; w produkcji pochodzą z ChPL.

```markdown
---
id: chir-chs-03
temat: CHS-03
przedmiot: ldew-chirurgia-stomatologiczna
tytul: Znieczulenie miejscowe w chirurgii stomatologicznej
slug: znieczulenie-miejscowe
wersja: 1.0.0
status: draft
recenzja: auto
recenzent: null
zrodlo: "Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1"
strony: "98–131"
zrodla_slajdow: ["CHIR/C2/partAB.mjs#A", "CHIR/C2/partAB.mjs#B"]
source_hash: 0000
tagi: [znieczulenie]
przekierowania: []
---

# Znieczulenie miejscowe w chirurgii stomatologicznej

:::esencja
- Amidy rozkłada wątroba, artykainę głównie esterazy osocza.
- Blokada IANB nie obejmuje n. policzkowego.
- Drętwienie wargi potwierdza blokadę nerwu, nie znieczulenie miazgi.
- Igła za dotylnie: ślinianka przyuszna i przemijający niedowład n. VII.
:::

::pytanie{id="cem-chir-0101" rola="pretest"}
::pytanie{id="cem-chir-0144" rola="pretest"}

::::sekcja{#ianb waga=3 strony="112–118" hasla="ianb,jezyczek-zuchwy,nerw-jezykowy"}
## Blokada nerwu zębodołowego dolnego

> [!ZAPAMIETAJ]
> Roztwór deponujesz w przestrzeni skrzydłowo-żuchwowej tuż nad :h[języczkiem żuchwy]{slug="jezyczek-zuchwy"}, a nie w samym otworze żuchwy.

Nerw zębodołowy dolny wchodzi do kanału żuchwy przez otwór żuchwy na przyśrodkowej powierzchni gałęzi (s. 112). Tuż przed nim biegnie nerw językowy, dlatego zwykle znieczulasz go przy okazji. [B]

:::wytlumacz
Nerw wchodzi do żuchwy przez „dziurkę od klucza” po wewnętrznej stronie gałęzi. Lek zostawiasz tuż przed dziurką, a on sam wsiąka do nerwu.
:::

::rycina{id="chir-03-02" tryb="podpisy" warianty="ok,back,low"}

> [!LANCUCH] Igła za dotylnie
> 1. Igła mija tylny brzeg gałęzi żuchwy.
> 2. Koniec igły trafia do torebki ślinianki przyusznej.
> 3. Roztwór obmywa gałęzie nerwu twarzowego.
> 4. Pacjent nie domyka oka, opada kącik ust.
> 5. Niedowład ustępuje razem z działaniem środka.

:::pulapka{pytania="cem-chir-0151,cem-chir-0188"}
N. bródkowy drętwieje razem z n. zębodołowym dolnym, bo jest jego przedłużeniem. Poza zasięgiem blokady zostaje n. policzkowy.
:::

::algorytm{id="chir-ianb-niepowodzenie"}

:::poglebienie{tytul="Dlaczego IANB zawodzi"}
W stanie zapalnym tkanka jest kwaśna, więc więcej leku pozostaje w formie zjonizowanej, która gorzej przechodzi przez osłonkę nerwu.
:::

::pytanie{id="cem-chir-0160" rola="sekcja"}
::::

::::sekcja{#dawki waga=3 strony="102–104" hasla="dawka-maksymalna,artykaina,lidokaina"}
## Dawki maksymalne

> [!ZAPAMIETAJ]
> Dawkę maksymalną liczysz z masy ciała, a potem przeliczasz na ampułki: 1% to 10 mg w 1 ml.

::widget{typ="dawka-max" preset="artykaina"}

:::roznicowanie{a="artykaina" b="lidokaina"}
| Cecha | Artykaina 4% | Lidokaina 2% |
|---|---|---|
| Metabolizm * | głównie esterazy osocza | wątroba |
| Dzieci * | nie poniżej 4. roku życia | dawka z masy ciała |
:::

::pytanie{id="cem-chir-0203" rola="sekcja"}
::::

::pytanie{id="cem-chir-0212" rola="zamykajacy"}
::pytanie{id="cem-chir-0230" rola="zamykajacy"}
::pytanie{id="cem-chir-0241" rola="zamykajacy"}
```

## 13. Mapowanie slajdów `part*.mjs` → ZENIT-MD v2 (kompilator)

| Typ slajdu (kit_v2) | Wynik w rozdziale |
|---|---|
| blok `k`, `title`, `lead` | sekcja `::::sekcja{#<slug tytułu bloku>}` + H2; `lead` → pierwszy akapit |
| `podsumowanie` | punkty → kandydaci do `:::esencja` (redakcja wybiera 4–8) |
| `punkty`, `punktyKarta` | akapit prozy z notatki + lista; `card` → `[!PULAPKA]` gdy nagłówek to wyjątki/przeciwwskazania, inaczej H3 + lista |
| `definicja` | `[!ZAPAMIETAJ]` z `def` + lista `parts` |
| `kolumny2`, `kolumny3`, `kafle`, `liczby` | H3 + lista albo tabela GFM |
| `tabela` | tabela GFM; `dots` → `[B]` w komórce cechy |
| `roznicowanie` | `:::roznicowanie` gdy kolumny odpowiadają dwóm hasłom, inaczej tabela; `keyRow` → ` *` |
| `macierz`, `kryteria` | tabela GFM + zdanie wyniku |
| `lancuch` | `[!LANCUCH]` z listą numerowaną `nodes` |
| `algorytm` | `::algorytm{id}` + plik JSON z `root` |
| `osCzasu`, `kroki`, `skala`, `przekroj`, `cykl` | lista numerowana z H3; `kroki.img` → `::rycina` |
| `schemat` | `::rycina{id}` z ryciną SVG generowaną z węzłów (nasza, licencja `own`) |
| `rycina`, `rycinaSzeroka`, `ryciny2`, `atlas`, `rycinaOznaczenia`, `rtg`, `przypadek` | `::rycina{id}` z id z `_ryciny_wszystkie.json` (pole `src_file` → `id`); obraz z podręcznika → slot `status: ordered` ze specyfikacją zamówienia |
| `omowienie` | H3 „Omówienie” + rozpoznanie, przesłanki, różnicowanie, postępowanie |
| `kartaLeku` | `:lek[nazwa]` + tabela pól |
| `note` (notatka) | **proza sekcji**: kompilator wkleja surowo z oznaczeniem `<!-- NOTATKA -->`, agent redaktor przerabia na prozę i usuwa znacznik (`E-STRUCT`, gdy znacznik zostanie) |
| `ref` | `(s. N)` w ostatnim zdaniu akapitu albo `:przypis[]` dla URL |
| `pill: 'Aktualizacja'` | `:::aktualizacja{zrodlo=…}` |
| `pill: 'Rozszerzenie'`, `annex: true` | `:::poglebienie` |
| `dot: true` | `[B]` |
