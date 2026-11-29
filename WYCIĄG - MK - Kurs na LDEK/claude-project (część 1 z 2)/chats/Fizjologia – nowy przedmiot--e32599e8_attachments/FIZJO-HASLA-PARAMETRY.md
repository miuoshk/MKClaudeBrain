# Fabryka haseł — parametry dla Fizjologii (stomatologia)

Ten plik wypełnia pola `{{...}}` briefów fabryki (`/home/claude/wt/hasla/docs/hasla/fabryka/briefy/*.md`) dla fizjologii. Czytaj brief + ten plik razem; przy sprzeczności wygrywa ten plik.

## Wartości pól
- `{{FABRYKA}}` = `/home/claude/wt/hasla/docs/hasla/fabryka`
- `{{KATALOG}}` = `/home/claude/wt/hasla/content/fizjologia/hasla/<TEMAT>` (np. `.../PHYS-S5`) — katalog już istnieje.
- `{{TEMAT}}` = `PHYS-S1` … `PHYS-S9` albo `PHYS-CX`; `{{TEMAT_MALE}}` = `phys-s5` itd. Karty: `phys-s5-k010`.
- `{{PREFIKS}}` = `phys` (id haseł: `phys-<slug>`, np. `phys-surfaktant`). `{{PRZEDMIOT}}` = `fizjologia`.
- `{{TYTUL_TEMATU}}`: S1 Pobudliwość i mięśnie · S2 Homeostaza i krew · S3 Układ nerwowy · S4 Receptory · S5 Układ oddechowy · S6 Układ krążenia · S7 Układ wydalniczy · S8 Układ pokarmowy · S9 Układ wewnątrzwydzielniczy i rozrodczy · CX Zaliczenie ćwiczeń.

## Źródło (jak w biochemii: baza = rozdział platformy)
- **Baza** (`{{ZRODLO_OPIS}}`): rozdział podręcznika platformy `content/fizjologia/podrecznik/<TEMAT>.md` (w `/home/claude/wt/hasla`), napisany z dwóch równorzędnych podręczników: Traczyk W.Z., *Fizjologia człowieka w zarysie* (wyd. VII) i Górski J. (red.), *Fizjologia człowieka*. Dla PHYS-CX kanonem są instrukcje do ćwiczeń (`/home/claude/src/cwiczenia.txt`, nagłówki numerowane), książki uzupełniająco.
- **Do sprawdzania liczb i stron** (`{{JAK_ODCZYTAC_ZRODLO}}`): `/home/claude/src/ksiazki/traczyk.txt` i `/home/claude/src/ksiazki/gorski.txt` — znaczniki `[s.N]` to numery drukowane. Szukaj grepem. Rozdział platformy podaje strony przy cytatach („Traczyk, s. 405”, „Górski, s. 178”) — z nich wyznaczasz zakres.
- **Pole `strony`** w frontmatterze: tekst w postaci `"T 404–406; G 178"` (T = Traczyk, G = Górski; dla CX `"instr. 6.4; T 348"`). W treści odsyłacze `(Traczyk, s. N)` / `(Górski, s. N)` / `(instrukcja 6.4)`. Nie używaj gołego `(s. N)` — dwa podręczniki mają różną numerację.
- Rozbieżności Traczyk vs Górski: oba ujęcia w treści głównej (to dwa równorzędne źródła), opisane wprost; jeśli rozdział platformy już je ma w tabeli, trzymaj się jego ujęcia. POZA tylko dla treści spoza obu książek i rozdziału.
- Ryciny: rozdział ma ryciny `lit-phys-<sN>-NN` (`content/ryciny/fizjologia/`); hasło może je wskazać tak jak w biochemii (wzór `content/biochemia/hasla/BCH-08/`). Nie twórz nowych rycin.

## Pytania tematu
- Pula hasła = pytania **egzaminu** (`topic_id = '<TEMAT>'`) + **kolokwium** (`topic_id = 'PHYS-SEM-<SN>'`, typ `true_false_multi`: `options` to stwierdzenia z `is_true`). Dla PHYS-CX tylko `PHYS-CX`. Tylko `is_active`.
- `_pytania.json`: `[{"id":…, "cem": source_exam is not null}]` z obu pul (cem = kolokwium / pytania katedry z CX).
- Wyciąg do briefu pisania: dla egzaminu `explanation_blocks->>'takeaway'`, `->>'trap'`; dla kolokwium rdzeń + stwierdzenia z `is_true` (krótko).
- Supabase `unfcpipxraiyacyzqanh`, **tylko SELECT** (`mcp__Supabase__execute_sql`, ToolSearch `select:mcp__Supabase__execute_sql`).

## Wzory
- Wzory fabryki (`{{FABRYKA}}/wzory/`) + wzór przedklinicznego tematu z platformy: `content/biochemia/hasla/BCH-08/` (`_lista.md`, hasła, karty, `_raport.md`).

## Zasady środowiska
- Pracujesz tylko w swoim katalogu tematu. **Nie uruchamiasz git** (commit robi prowadzący). Pliki pomocnicze w `/tmp/hasla-<temat>/`.
- Nie pytasz, nie czekasz na zgody. Sieć: wyszukiwarka do ramek POZA; bez obchodzenia blokad.
- Nie zapisujesz nic do bazy.
