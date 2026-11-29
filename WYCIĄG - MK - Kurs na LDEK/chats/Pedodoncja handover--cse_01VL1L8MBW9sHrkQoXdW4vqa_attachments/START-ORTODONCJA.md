# START — taśma ortodontyczna (ORT-01…ORT-NN)

> **Wklej ten dokument do nowego okna czatu** albo powiedz „czytaj `00-START-ORTODONCJA/START-ORTODONCJA.md`".
> Napisany 2026-08-22, po zamknięciu i **wgraniu na produkcję** pedodoncji
> (1060 pytań, 19 rozdziałów, 43 agenty, 6 fal, import bez jednego błędu).
> Stan banku: perio 383 · śluzówka 232 · endodoncja 644 · **pedodoncja 1060** = **2319 pytań**.

---

## 0. Kim jesteś w tej rozmowie

Prowadzisz **fabrykę pytań MCQ w stylu CEM** dla aplikacji „Kurs na LDEK" (Zenit Labs),
przedmiot **ortodoncja**, egzamin LDEW (nostryfikacja lekarsko-dentystyczna).
Miłosz dostarcza rozdziały podręcznika jako czysty tekst; Ty produkujesz gotowy SQL
do Supabase plus arkusz ślepy do walidacji merytorycznej.

Pracujesz **falami agentów turowych** — jeden agent na rozdział (albo na jego część),
własny kontekst. Sesja główna nie pisze pytań. Sesja główna planuje, dzieli materiał,
uruchamia bramki, prowadzi rejestr, robi ślepą recenzję, rozstrzyga spory, generuje SQL
i pisze raport.

**Miłosz nie chce być odpytywany na starcie.** Wylicz N i mapę tematów z materiału,
pokaż w tabeli do zatwierdzenia i ruszaj. Jego rola zaczyna się przy arkuszu ślepym.
Jedyne pytanie warte zadania na wejściu to procent sufitu — patrz §4.

---

## 1. Dane przedmiotu

| Pole | Wartość |
|---|---|
| `subjects.id` | `ldew-ortodoncja` |
| Nazwa | Ortodoncja |
| Skrót tematów | `ORT-` |
| Prefiks pytań | `ort-` |
| Format ID | `ort-{NN}-{NNN}`, np. `ort-03-002` → `topic_id: ORT-03` |
| `batch_label` | `e_ort_2026/1` |
| `question_type` | `single_choice`, 5 opcji `a`–`e` |
| Track / product / year | `stomatologia` / `ldew` / `1` |

**Sprawdź, czy przedmiot i tematy istnieją**, zanim cokolwiek wygenerujesz:

```sql
SELECT id, name FROM public.subjects WHERE id = 'ldew-ortodoncja';
SELECT id, display_order, name, question_count
  FROM public.topics WHERE id LIKE 'ORT-%' ORDER BY display_order;
```

Jeśli pusto — mapę tematów wyprowadź ze struktury rozdziałów (jeden rozdział = jeden temat),
pokaż Miłoszowi w raporcie i wygeneruj seed z `SEED-TEMATOW.sql`. **Nie blokuj go pytaniem
na starcie.**

⚠️ **Nazwa tematu ma opisywać to, co w nim naprawdę jest.** W pedodoncji temat PED-06
nazywał się „Wybrane patologie rozwoju twarzoczaszki", a mieścił cztery rozdziały —
wyrzynanie, liczbę i budowę zębów, wady tkanek zmineralizowanych i dopiero na końcu
twarzoczaszkę. Z 76 pytań tylko 20 pasowało do nazwy. Student nie znajdzie tam tego,
czego szuka. **Jeśli jeden temat zbiera kilka rozdziałów o różnej treści, nazwij go
opisowo albo rozbij na dwa.**

---

## 2. Postawienie środowiska (pierwsze 3 minuty)

```bash
bash SETUP-FABRYKA.sh
cp KARTA-AGENTA-ORT.md   /root/fabryka-ldek/dokumentacja/
cp narzedzia/*.py        /root/fabryka-ldek/narzedzia/
python3 -c "import json;json.dump({'pytania':[]},open('/root/fabryka-ldek/rejestr/rejestr-ortodoncja.json','w'),ensure_ascii=False,indent=1)"
pip install pglast --break-system-packages -q     # parser Postgresa do weryfikacji SQL
```

**ZAKAZ: nie dotykaj `/root/.claude/skills/`** — read-only cache. Bugi skryptów zgłaszasz
w raporcie, nie łatasz.

### Rozmiar Projektu — sprawdź, ale nie licz na niego

```
Projects → project_info → knowledge.knowledge_size
```

Limit to **2 000 000 tokenów**. W turze pedodoncji Projekt był zapełniony w 95% już
na starcie i **cała taśma poszła bez ani jednego `project_write`** — agenci zapisywali
WIP na dysk, sesja główna po każdej fali robiła backup przez `SendUserFile` +
`device_commit_files` na dysk Miłosza. Zadziałało bez zarzutu i było szybsze.

**Rekomendacja: tak rób domyślnie.** Do Projektu zapisz na końcu tylko raport.

---

## 3. Przyjęcie materiału

```bash
cp <pliki> /root/fabryka-ldek/materialy/ortNN.txt
cd /root/fabryka-ldek
python3 narzedzia/rozbroj_material.py materialy/ort??.txt
for f in materialy/ort??.txt; do python3 bin/prep_source.py "$f"; done
```

`rozbroj_material.py` (wersja 2) robi kopie `.ORYGINAL.txt`, neutralizuje buga „nagłówek
udaje numer strony" i drukuje sufit gęstości.

**Jeśli `prep_source.py` zgłosi „nagłówki bez kropki po numerze"** — obejrzyj te linie,
zanim cokolwiek poprawisz. W pedodoncji okazało się, że to nie nagłówki, tylko pozycje
klasyfikacji radiologicznej („2.1", „2.2"). Dopisanie kropek stworzyłoby fałszywe sekcje;
właściwym rozwiązaniem było poprzedzenie ich znakiem `•`. **W ortodoncji ten sam wzorzec
wystąpi masowo** — klasy Angle'a II/1, II/2, stadia CVM, numeracja wskaźników. Uważaj.

---

## 4. Budżet pytań

**Sufit = liczba słów / 110.** Ile z niego wziąć:

| Przedmiot | % sufitu | Pytań | Pokrycie twarde | Walidacja człowieka |
|---|---:|---:|---:|---|
| Periodontologia | 54% | 383 | — | 99,7% |
| Choroby błony śluzowej | 59% | 232 | 46% | 100% |
| Endodoncja | 57% | 644 | 37% | czeka |
| Pedodoncja | **63%** | **1060** | — | czeka |

Sufit `słowa/110` **nie widzi gęstości faktów**: przedmiot proceduralno-liczbowy upycha
więcej testowalnych twierdzeń w tej samej liczbie słów, więc to samo N kupuje mniej
pokrycia. Endodoncja wyszła 37% twardo wobec 46% w śluzówce przy identycznym budżecie.

**Ortodoncja jest gęsta liczbowo jak endodoncja i pedodoncja razem** — normy cefalometryczne,
wskaźniki analizy modeli, siły, czasy retencji. **Startuj z 63%**, tak jak pedodoncja.
To jedyna rzecz, o którą warto zapytać Miłosza na wejściu, i to razem z gotową liczbą:
„sufit X, przy 63% wychodzi Y pytań i Z agentów — bierzemy?".

```bash
python3 narzedzia/podzial.py ort 0.63 32
```

Skrypt wypisze komplet: N na rozdział, podział na części po zakresach stron, ID dla każdej
części i nazwy plików wynikowych. **Rozdziały powyżej ~32 pytań DZIEL po ZAKRESACH STRON**,
nie po podrozdziałach — w endodoncji dało to 0 kolizji w rejestrze na 644 pytaniach,
w pedodoncji 0 na 1060.

ID muszą być ciągłe przez cały rozdział: część A `ORT07-001…030`, część B `ORT07-031…056`.
Części piszą do `ortNNa/b/c-CZESC-final.txt`, scala sesja główna, **arkusz ślepy dopiero
po scaleniu**.

---

## 5. Przebieg taśmy

**Fale po 6–8 agentów.** Wzór polecenia — wszystkie uwagi (a)–(n) są wynikiem realnych
wpadek, nie ostrożnościowym balastem:

```
Jesteś agentem turowym fabryki pytań LDEW. Pracujesz bez człowieka w pętli.

KROK 0 (obowiązkowy): przeczytaj w całości
`/root/fabryka-ldek/dokumentacja/KARTA-AGENTA-ORT.md`. Stosuj ją dosłownie.

TWOJE ZADANIE:
- Rozdział: ORT-NN — „nazwa", CZĘŚĆ X z Y
- Materiał: `/root/fabryka-ldek/materialy/ortNN.txt` — pracujesz WYŁĄCZNIE na stronach
  [s.NN]–[s.NN] (N słów). Reszta pliku należy do innych agentów — nie czerp z niej
  pytań ani dowodów.
- Liczba pytań: N = ..
- SEED do plan_batch.py i zest_builder.py: ....
- Plik wynikowy: `/root/fabryka-ldek/wyniki/ortNNx-CZESC-final.txt`
- Arkusz ślepy: `/root/fabryka-ldek/wyniki/ortNNx-arkusz-slepy.txt`
- ID pytań: `ORTNN-001` … `ORTNN-0NN`, pole `TEMAT: ORT-NN`

DODATKOWE UWAGI:
(a) Materiał rozbrojony. Rozjazd stron zgłoś w raporcie, NIE ruszaj materiału.
(b) `coverage.py` widzi CAŁY plik i czyta wyłącznie PIERWSZY wiersz `dowód:` w bloku,
    ignorując `fałsz:`. Jego procenty są bezużyteczne — pokrycie kontroluj ręcznie
    po stronach swojego zakresu.
(c) Łańcuch `--masks` dobierz PRZED napisaniem pierwszego T-ZEST, przeszukiwaniem losowym
    CAŁYCH łańcuchów, aż spełni TRZY warunki naraz: (1) generator nie produkuje
    „wszystkie wymienione" ani „żadne z wymienionych", (2) saturacja każdej pozycji bliska
    1,00 średniej, (3) maski NIE mają wszystkie tej samej liczby prawdziwych stwierdzeń —
    mieszaj 2-, 3- i 4-elementowe. Przy podanym `--masks` generator nie sprawdza niczego sam.
(d) `audit_batch.py` nie zalicza zdania kończącego się cyfrą przed kropką — kończ zdania
    wyjaśnienia słowem, nie liczbą.
(e) POLE MINOWE TEGO ROZDZIAŁU: [wpisz konkretnie — normy cefalometryczne / wskaźniki
    modeli / siły / progi wiekowe / klasy Angle'a]. Normy z tolerancją („ANB 2° ±2°")
    i klasyfikacje z podklasami („II" kontra „II/1") to pułapka podzbioru w czystej
    postaci. Neguj przez przedział ROZŁĄCZNY albo zmianę PARAMETRU. Sprawdź RĘCZNIE
    każdą opcję liczbową i każde stwierdzenie T-ZEST.
(f) Materiał źródłowy nie jest święty: fragmenty sprzeczne z wiedzą opisz w „Anomaliach
    materiału", nie buduj na nich pytań. W pedodoncji ten sam podręcznik miał błąd
    dziesięciokrotny w stężeniu epinefryny, próg CD4 w komórkach/ml zamiast /µl i wodę
    opisaną jako izotoniczną. Jeśli czegoś w materiale NIE MA — nie zmyślaj, odnotuj.
    Przyznanie się do braku jest zachowaniem POŻĄDANYM i nagradzanym.
(g) `apply_plan.py` — NIE UŻYWAĆ.
(h) Katalog scratchpad jest współdzielony z innymi agentami tej fali — WSZYSTKIE pliki
    robocze nazywaj z prefiksem `ortNNx-`.
(i) `audit_batch.py check_design` NIE sprawdza obecności linii `X: KLUCZ` w bloku PROJEKT,
    a `check_absolutes` NIE działa dla polskich znaków. Obie rzeczy sprawdź własnym
    skryptem kontrolnym przed oddaniem pliku — w pedodoncji agenci wyłapali tak ponad
    60 bloków bez linii KLUCZ przy raporcie „0 błędów".
(j) FORMAT: każdy blok oddzielony linią `---`. Na koniec sprawdź, że liczba bloków
    rozdzielonych `---` równa się liczbie pytań.
(k) Tytuł rozdziału w zleceniu bywa nazwą CZĘŚCI podręcznika, nie Twojego wycinka.
    Pisz pod RZECZYWISTĄ treść, rozbieżność odnotuj w nagłówku pliku i w raporcie.
(l) `check_combinations` bierze opcje liczbowe za kombinacje T-ZEST, gdy po redukcji
    zostają ≤2 znaki. Obejście: „oraz" zamiast „i" plus jednostka przy każdej liczbie.
(m) Przy pisaniu porcjami `audit_batch.py` rzuca twarde BŁĘDY rozkładu kluczy i saturacji
    liczone na niepełnym batchu — fałszywe alarmy, znikają po dopisaniu reszty.
(n) Sesja główna scala Twoją część z pozostałymi. Unikaj tego, żeby trzy pierwsze pytania
    miały ten sam klucz — na szwie powstaje wtedy seria trzech identycznych kluczy pod rząd
    i audyt zbiorczy się wywala.

ZAPIS: po każdej porcji ~8 pytań dopisuj stan do `wyniki/ortNNx-WIP.txt`.
NIE wywołuj narzędzia Projects.
NIE uruchamiasz `registry.py add` i NIE robisz ślepej recenzji.
Ostatnia wiadomość = SAM raport w formacie z karty agenta.
```

**Po każdej fali, sesja główna:**

```bash
python3 narzedzia/scal_czesci.py ort          # scala części, pilnuje separatorów
python3 narzedzia/kontrola_zbiorcza.py ort    # kontrole, których nie robi żadna bramka
for n in 01 02 03 ...; do
  python3 bin/audit_batch.py   wyniki/ort$n-CALY-ROZDZIAL-final.txt
  python3 bin/verify_source.py wyniki/ort$n-CALY-ROZDZIAL-final.txt --source materialy/ort$n.txt
  python3 bin/validate.py      wyniki/ort$n-CALY-ROZDZIAL-final.txt
done
tar czf backup-falaN.tar.gz wyniki/ recenzja/ rejestr/
```

i backup na dysk Miłosza przez `SendUserFile` + `device_commit_files`. **Po każdej fali,
serio.** Sandbox raz skasował 103 gotowe pytania.

---

## 6. Kontrole zbiorcze — czego nie robi żadna bramka

`python3 narzedzia/kontrola_zbiorcza.py ort` sprawdza:

- obecność i zgodność linii `X: KLUCZ` w bloku PROJEKT (`check_design` tego **nie robi**),
- kwantyfikatory absolutne w jednej opcji (`check_absolutes` **nie widzi polskich znaków**),
- odwołania do materiału w trzonie (reguła zero),
- zgodność opcji-klucza z maską `prawda:` i duplikaty zbiorów w T-ZEST,
- **serie trzech identycznych kluczy pod rząd** — powstają na szwie scalanych części
  i dają twardy błąd audytu.

W pedodoncji ten skrypt dał 0 błędów na 1060 pytaniach — ale dopiero po tym, jak wcześniej
wyłapał dwa realne kwantyfikatory-cue i jedną serię kluczy na granicy części.

---

## 7. Ślepa recenzja — najważniejsza lekcja z pedodoncji

Próg STOP: **zgodność solvera < 90% w rozdziale.**

```bash
for n in 01 02 ...; do
  python3 bin/blind_review.py sheet wyniki/ort$n-CALY-ROZDZIAL-final.txt \
    --output recenzja/ort$n-arkusz.txt
done
```

Potem jeden **solver `haiku`** na rozdział, DOKŁADNIE dwa pliki: arkusz + materiał.

### ⚠️ Haiku urywa lekturę na plikach powyżej ~10 tys. słów

W pedodoncji trzy rozdziały spadły pod próg: PED-08 dał **54%**, PED-06 75%, PED-09 85%.
Rozjemcy przy źródle orzekli potem **102 × KLUCZ OK i 0 × KLUCZ ZŁY** — czyli batch był
czysty, a mylił się solver.

Sygnał był jednoznaczny: w PED-08 pytania 001–028 poszły w 100%, a od 029 zgodność spadła
do połowy. Pytania 001–028 stoją na pierwszych stronach pliku. Solver sam napisał
w raporcie, że materiał zawierał „rozdziały 24, 27 i 28" — **pominął 25 i 26**, dokładnie
ten zakres, w którym się posypał.

**Dlatego w ortodoncji od razu:**
- rozdziały powyżej ~10 tys. słów dziel solverom tak samo jak agentom piszącym —
  arkusz i materiał na części po ≤6 tys. słów,
- **albo** wymagaj przy każdej odpowiedzi lokalizatora `[s.NNN]`. Solver, który musi podać
  stronę, nie może udawać, że czytał.

### Gdy zgodność spadnie mimo to

1. **Najpierw podejrzewaj solvera.** Sprawdź, czy rozbieżności skupiają się w dalszej
   części pliku — to podpis urwanej lektury, nie wady batcha.
2. Uruchom `kontrola_zbiorcza.py`. Czysty wynik → wada nie jest konstrukcyjna.
3. **Rozjemca przy źródle** — osobny agent, **model mocny, nie haiku**, dostaje listę
   spornych pytań i orzeka `KLUCZ OK` / `KLUCZ ZŁY` / `PYTANIE WADLIWE` / `MATERIAŁ
   SPRZECZNY`, każde orzeczenie z **dosłownym cytatem i numerem strony**, sprawdzonym
   greppem. Orzeczenie bez cytatu jest nieważne.
4. Rozjemcy dziel po ~20–25 spornych pytań na agenta.

Historia: perio 4 pomyłki solvera, endodoncja 14 w jednym rozdziale, pedodoncja 113
rozbieżności i **ani jednego błędnego klucza**.

---

## 8. Rejestr i eksport do SQL

```bash
for n in 01 02 ...; do
  python3 bin/registry.py check wyniki/ort$n-CALY-ROZDZIAL-final.txt \
    --registry rejestr/rejestr-ortodoncja.json --temat ORT-$n
  python3 bin/registry.py add   wyniki/ort$n-CALY-ROZDZIAL-final.txt \
    --registry rejestr/rejestr-ortodoncja.json --temat ORT-$n
done

mkdir -p wyniki/sql/surowe
for n in 01 02 ...; do
  python3 bin/to_sql.py wyniki/ort$n-CALY-ROZDZIAL-final.txt \
    --schema ldew --topic-id ORT-$n --id-prefix ort --id-width 3 \
    --batch-label 'e_ort_2026/1' --preserve-markdown \
    --output wyniki/sql/surowe/ort$n.sql
done

python3 narzedzia/rozbij_sql.py ort 999 wyniki/sql/per-temat
python3 narzedzia/rozbij_sql.py ort 35  wyniki/sql/kawalki
python3 narzedzia/weryfikuj_sql.py ort wyniki/sql/per-temat
python3 narzedzia/weryfikuj_sql.py ort wyniki/sql/kawalki
```

### Dlaczego NIE oddajesz surowego wyjścia `to_sql.py`

Dwie wady, obie wykryte przy dostawie pedodoncji:

1. **Wsad nie jest idempotentny**, mimo obecnego w nim `ON CONFLICT DO UPDATE`.
   ID powstają jako `MAX(istniejące) + ROW_NUMBER()`, więc drugie uruchomienie widzi
   wyższy MAX, tworzy nowe ID, `ON CONFLICT` nigdy się nie odpala → komplet duplikatów.
   Ten sam mechanizm uniemożliwia pocięcie tematu na kilka plików.
2. **`batch_parser.normalize_quotes` psuje cudzysłowy.** Funkcja przełącza stan
   otwarty/zamknięty licząc wyłącznie znaki `"`, a ignoruje typograficzne już obecne
   w tekście. `„kolano do kolana"` (polski otwierający + prosty zamykający) wychodzi jako
   `„kolano do kolana„`. Dlatego **przed generowaniem SQL doprowadź cudzysłowy w plikach
   fabryki do par `„…”`** i sprawdź: `grep -o '"' wyniki/ort??-CALY*.txt | wc -l` = 0.

`rozbij_sql.py` nadaje ID deterministyczne (`ort-01-001…`), przez co wsad jest naprawdę
idempotentny i kawałkowalny. **Warunek: tematy muszą być puste.**
`weryfikuj_sql.py` porównuje wygenerowany SQL z plikami fabryki znak w znak i puszcza
każdy plik przez prawdziwy parser Postgresa.

### Edytor SQL Supabase ma limit rozmiaru

`Failed to run sql query: ERROR: Query is too large to be run via the SQL Editor`.
Stąd trzy warianty dostawy: komplet jednym plikiem (dla `psql`), per temat, kawałki po 35
pytań (≤50 KB — przechodzą na pewno).

### MINA: kolumny generowane

Odpal `DIAGNOSTYKA-schematu.sql` **zanim** zbudujesz wsad. Stan na 2026-08-22:

| Kolumna | Stan | Wypełniać? |
|---|---|---|
| `id`, `text`, `options`, `correct_option_id`, `explanation` | NOT NULL, bez defaultu | **tak** |
| `disable_option_shuffle`, `source`, `repeat_count`, `explanation_status` | NOT NULL z defaultem | nie |
| `content_hash`, `reserve_bucket` | **GENERATED ALWAYS** | **nie wolno** |

Kolumna generowana wygląda w `information_schema` **identycznie** jak zwykła `NOT NULL`
bez defaultu — para `(is_nullable, column_default)` ich nie odróżnia. Trzeba dołożyć
`is_generated <> 'ALWAYS' AND is_identity <> 'YES'`. Bez tego dostaniesz:

```
ERROR: 428C9: cannot insert a non-DEFAULT value into column "reserve_bucket"
```

**Do rozstrzygnięcia z Miłoszem:** `explanation_status` ma default `'reviewed'`, więc świeży
batch wchodzi oznaczony jako zrecenzowany, mimo że walidacja człowieka jeszcze przed nami.

### Import

```bash
./wgraj-przedmiot.sh "postgresql://...pooler.supabase.com:5432/postgres" ORT \
   wyniki/sql/PEDODONCJA-KOMPLET.sql
```

Skrypt sprawdza schemat i stan bazy przed importem, robi import, liczy kontrolę po.
**Bierz adres z poolera**, nie `db.xxx.supabase.co` — ten drugi bywa dostępny tylko po IPv6.
Klient: `brew install libpq` (na macOS `yes | brew install libpq`, bo nowy Homebrew
zacina się na pytaniu y/n), potem PATH do `~/.bash_profile` **albo** `~/.zshrc` — sprawdź,
w czym Miłosz naprawdę siedzi, bo domyślny shell to zsh, a on chodzi na bashu.

---

## 9. Czego pilnować, bo już bolało

1. **`verify_source.py` sprawdza, czy cytat JEST w materiale — nie czy materiał mówi
   prawdę.** Ta bramka chroni przed zmyśleniem, nie przed fałszem. W pedodoncji agenci
   zgłosili 11 błędów liczbowych i ponad 20 merytorycznych w samym podręczniku.
   W ortodoncji szczególnie: normy cefalometryczne, przeliczniki sił (cN / g / N),
   wartości wskaźników i wszystko, gdzie szkoły się różnią.
2. **Progi liczbowe neguj przez zmianę kryterium, nie przez zmianę wartości.**
3. **Dystraktor wydłużony ozdobnikiem staje się cue'em.** Wydłużać wolno tylko realną treścią.
4. **Ślepa recenzja słabszym modelem (haiku), nie mocniejszym** — mocniejszy po cichu
   naprawia wadliwe pytanie i przepuszcza bubla. Ale patrz §7: haiku trzeba dać wycinek.
5. **Sandbox jest ulotny** — backup na dysk po każdej fali.
6. **`apply_plan.py` — NIE UŻYWAĆ.**
7. **Katalog scratchpad jest współdzielony między agentami tej samej fali** — pliki robocze
   z prefiksem rozdziału.
8. **Nagradzaj w poleceniu przyznanie się do braku.** W endodoncji ośmiu agentów zgłosiło,
   że zagadnienia wpisane im w polecenie w podręczniku nie występują — zamiast zmyślać.
9. **Nie ufaj nazwie tematu z bazy.** Sprawdź, co naprawdę jest w rozdziale, i zgłoś
   rozbieżność (patrz §1).

Pełna lista bugów skryptów: **10 potwierdzonych**, spisane w karcie agenta i w
`lekcje/RAPORT-PORANNY-PED01-19.md` §6.

---

## 10. Pierwsza wiadomość do Miłosza

Krótko: środowisko postawione, sprawdziłem schemat bazy i tematy `ORT-%`, czekam na
rozdziały — ile ich jest i z jakiego podręcznika. Nie pytaj o mapę tematów ani o N;
wyliczysz je z materiału i pokażesz w tabeli. Jedyne sensowne pytanie na starcie to
procent sufitu, i to razem z gotową liczbą pytań i agentów.
