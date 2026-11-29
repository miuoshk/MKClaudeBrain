# RAPORT PORANNY — LDEW · Protetyka stomatologiczna (PRO-01…PRO-28)

**Tura:** 2026-08-22 · **Batch:** `e_pro_2026/1` · **Przedmiot:** `ldew-protetyka`
**Wynik: 1039 pytań, 28 tematów, 47 agentów turowych w 7 falach + 47 solverów + 2 rozjemców.**

---

## 1. Liczby

| | |
|---|---:|
| Rozdziałów podręcznika | 28 |
| Słów materiału | 173 908 |
| Sufit gęstości (słowa/110) | 1 580 |
| **Wygenerowanych pytań** | **1 039** |
| Udział sufitu | 65,8% (ważony gęstością, 55–70% per rozdział) |
| Agentów turowych | 47 |
| Cytatów dosłownych zweryfikowanych | 1 893 |
| Cytatów niepotwierdzonych | **0** |
| Zgodność ślepej recenzji | **97,7%** (1015/1039) |
| Błędnych kluczy po arbitrażu | **0** |

Bank po tej turze: perio 383 · śluzówka 232 · endodoncja 644 · pedodoncja 1060 · **protetyka 1039** = **3358 pytań**.

---

## 2. Budżet ważony gęstością — co zmieniliśmy wobec pedodoncji

Sufit `słowa/110` nie widzi gęstości faktów. Lekcja z endodoncji (37% pokrycia twardego
przy 57% sufitu, wobec 46% w śluzówce przy tym samym budżecie) mówi wprost: ten sam
procent kupuje różne pokrycie w różnych przedmiotach. Dlatego **procent ustawiliśmy
per rozdział**, a nie globalnie:

| % sufitu | Rozdziały | Charakter |
|---|---|---|
| 70% | PRO-03, 11, 13, 14, 15, 17, 26 | proceduralno-liczbowe (wymiary opracowania, Kennedy, protezy całkowite, implanty, materiały) |
| 66–68% | PRO-04, 05, 09, 12, 19, 20, 22, 28 | klasyfikacje + terminologia zwarciowa |
| 63% | PRO-02, 06, 10, 18, 21, 23, 27 | standard |
| 55–60% | PRO-01, 07, 08, 16, 24, 25 | narracyjne albo chude |

Skrypt: `narzedzia/podzial_wazony.py` (nowy, w paczce). Efekt: żaden agent nie musiał
dosypywać waty w chudych rozdziałach, a rozdziały gęste dostały o ~25% więcej pytań
niż przy budżecie jednolitym.

---

## 3. Bilans per rozdział

| Temat | Pytań | Audyt | verify_source | Ślepa recenzja |
|---|---:|---|---|---:|
| PRO-01 Protetyka jako dziedzina | 6 | 0 bł / 0 ostrz | 11/11 | 100% |
| PRO-02 Układ stomatognatyczny | 24 | 0 / 0 | 36/36 | 100% |
| PRO-03 Anatomia i topografia US | 48 | 0 / 1 | 97/97 | 100% / 100% |
| PRO-04 Fizjologia jamy ustnej | 30 | 0 / 0 | 46/46 | 100% |
| PRO-05 Stany artykulacyjne żuchwy | 53 | 0 / 1 | 89/89 | 97% / 96% |
| PRO-06 Zmiany z wiekiem i utratą zębów | 23 | 0 / 0 | 40/40 | 91% |
| PRO-07 Estetyka twarzy | 16 | 0 / 0 | 26/26 | 94% |
| PRO-08 Aspekty psychologiczne | 21 | 0 / 0 | 36/36 | 100% |
| PRO-09 Diagnostyka i wskazania | 73 | 0 / 0 | 127/127 | 96% / 96% / 100% |
| PRO-10 Planowanie i przygotowanie | 36 | 0 / 0 | 63/63 | 100% / 100% |
| PRO-11 Wyciski, zwarcie, modele | 59 | 0 / 0 | 99/99 | 94% / 100% |
| PRO-12 Konstrukcje protetyczne | 35 | 0 / 0 | 60/60 | 100% / 100% |
| PRO-13 Procedury protez stałych | 24 | 0 / 0 | 42/42 | 100% |
| PRO-14 Protezy częściowe ruchome | 66 | 0 / 0 | 116/116 | 92% / 100% / 95% |
| PRO-15 Protezy całkowite | 59 | 0 / 0 | 99/99 | 97% / 100% |
| PRO-16 Wiek rozwojowy | 13 | 0 / 0 | 21/21 | 100% |
| PRO-17 Implantoprotetyka | 97 | 0 / 1 | 167/167 | 96% / 100% / 100% / 100% |
| PRO-18 Mikrobiologia i profilaktyka | 20 | 0 / 0 | 38/38 | 100% |
| PRO-19 Stomatopatie protetyczne | 30 | 0 / 1 | 53/53 | 100% |
| PRO-20 Patologiczne starcie zębów | 35 | 0 / 0 | 60/60 | 95% / 100% |
| PRO-21 Okluzja urazowa | 16 | 0 / 0 | 27/27 | 94% |
| PRO-22 Dysfunkcje US | 58 | 0 / 1 | 101/101 | 100% / 93% |
| PRO-23 Profilaktyka periodontologiczna | 26 | 0 / 0 | 44/44 | 96% |
| PRO-24 Współpraca zespołu | 7 | 0 / 0 | 11/11 | 100% |
| PRO-25 Pracownia i nowe technologie | 16 | 0 / 0 | 26/26 | 100% |
| PRO-26 Materiały protetyczne | 71 | 0 / 0 | 125/125 | 92% / 96% / 95% |
| PRO-27 Reaktywność tkankowa | 36 | 0 / 0 | 59/59 | 100% / 100% |
| PRO-28 Wykonawstwo laboratoryjne | 41 | 0 / 0 | 74/74 | 100% / 95% |
| **RAZEM** | **1039** | **0 błędów** | **1893/1893** | **97,7%** |

Rozkład kluczy w całym banku: a=228 · b=213 · c=206 · d=200 · e=192.
Pięć miękkich ostrzeżeń audytu to wyłącznie „maska prawdy powtórzona między pytaniami
T-ZEST" — powstaje na szwie scalanych części i nie jest wadą pytania.

---

## 4. Ślepa recenzja — potwierdzenie lekcji z pedodoncji

**Żaden rozdział nie spadł poniżej progu STOP 90%.** Najniższy wynik: PRO-06 (91%).
W pedodoncji trzy rozdziały spadły pod próg, jeden do 54%.

Różnica bierze się z jednej zmiany procedury: **solverom dano DOKŁADNIE ten sam wycinek
materiału co agentowi piszącemu** (47 wycinków, każdy ≤5,1 tys. słów) i wymagano
**lokalizatora `[s.NNN]` przy każdej odpowiedzi**. Haiku nie miał jak udawać, że czytał.
Największy wycinek miał 5067 słów, czyli połowę progu, przy którym haiku urywał lekturę
w pedodoncji.

### Arbitraż

24 rozbieżności + 1 flaga solvera → 2 rozjemców przy źródle, model mocny, każde
orzeczenie z dosłownym cytatem zweryfikowanym greppem.

| Orzeczenie | Liczba |
|---|---:|
| KLUCZ OK | **25** |
| KLUCZ ZŁY | **0** |
| PYTANIE WADLIWE | **0** |
| MATERIAŁ SPRZECZNY | **0** |

To trzecia tura z rzędu, w której rozjemcy nie znaleźli ani jednego błędnego klucza
(perio 4 pomyłki solvera, endodoncja 14, pedodoncja 113 rozbieżności i 0 złych kluczy).
W 9 z 13 przypadków grupy 1 solver pominął albo dołożył jedno stwierdzenie w pytaniu
T-ZEST — to typowy błąd pracy na wycinku, nie wada batcha.

Pełne orzeczenia: `recenzja/ORZECZENIA-KOMPLET.md`.

---

## 5. Usterki wyłapane i naprawione w trakcie taśmy

Wszystkie punktowo, przed eksportem, i wszystkie po ponownym przejściu bramek:

| Pytanie | Usterka | Naprawa |
|---|---|---|
| PRO09-021 | kwantyfikatory „zawsze" (opcja B) i „jedynie" (opcja E) występujące tylko w jednej opcji — cue | usunięte, sens opcji zachowany |
| PRO09-027/028/029 | seria trzech kluczy „c" pod rząd na szwie części A/B | zamiana opcji A↔C w PRO09-028, klucz `c` → `a` |
| PRO12-013 | „zawsze" ×2 w opcji C, „jedynie" w opcji E | przeformułowane bez kwantyfikatorów |
| PRO11-051 | „każdego" tylko w opcji C | „osobno dla trzech położeń" |
| PRO03-016, PRO05-004, PRO09-017 | „tylko" jako jedyny kwantyfikator w jednej opcji (T-UZUP/T-OCEN) | usunięte |

Po naprawach: `kontrola_zbiorcza.py` — **0 błędów na 1039 pytaniach**.

---

## 6. Nowe bugi bramek — do zgłoszenia, NIE naprawiane w skillu

Potwierdzone w tej turze, poza znaną listą z pedodoncji i endodoncji:

1. **`audit_batch.check_truth_declaration` porównuje listę EVASIONS zwykłym `in`,
   bez granic wyrazu.** Dosłowny cytat „zapewnie**nie warunków**…" zawiera podciąg
   „nie warunkow" i zostaje odrzucony jako wykręt. Bramka blokuje więc poprawne,
   dosłowne cytaty ze źródła. To ten sam rodzaj usterki co znany fałszywy alarm na
   słowie „zestaw".
2. **`audit_batch` bierze literę terminu za literę opcji.** „Punkt A" (kontakty
   okluzyjne ABC, s.60) w wyjaśnieniu daje twardy BŁĄD „wyjaśnienie odwołuje się do
   litery". **Skutek merytoryczny: kontaktów ABC nie da się w tej bramce opisać
   w wyjaśnieniu** — gotowe pytanie trzeba było wycofać, zagadnienie zostaje w PRO-05
   nietknięte.
3. **Przyczyna buga `check_absolutes` ustalona:** wzorzec zawiera polskie znaki
   („wyłącznie", „każd…", „żadn…") i jest dopasowywany do tekstu **po** `normalize()`,
   które zdejmuje diakrytyki. Te trzy tokeny nie mogą zadziałać NIGDY. Działają tylko
   „zawsze", „nigdy", „jedynie", „wszystk…". Dodatkowo bramka nie obejmuje słowa
   „tylko", mimo że `zest_builder.py` sam je generuje, i daje fałszywy alarm na zwrocie
   „przede wszystkim".
4. **`audit_batch` mierzy długość opcji raz w SŁOWACH, raz w ZNAKACH**, a komunikat nie
   mówi która metryka zadziałała. Skutek: czysto liczbowy klucz dwucyfrowy („10,1 cm")
   jest zawsze „najdłuższy" wobec jednocyfrowych dystraktorów i wywala twardy błąd.
5. **Katalog scratchpad NIE jest izolowany między agentami tej samej fali.** Agent
   pro05a miał plik `scratchpad/zest_out.txt` nadpisany wynikiem innego agenta
   (seed 3107) między zapisem a skopiowaniem. Wykrył to przy weryfikacji i wygenerował
   ponownie. **Wniosek do karty agenta: wyjście `zest_builder.py` i `plan_batch.py`
   zapisuj WYŁĄCZNIE do `robocze/<ID-części>-*.txt`.**
6. **`rozbroj_material.py` v2 nadal nie rozbraja nagłówków pierwszego poziomu z kropką**
   („6.1.", „12.1.", „13.1.", „14.1.", „16.1.", „23.1.", „25.1."). `verify_source`
   i `coverage.py` biorą taki wiersz za lokalizator i przejmują nim całą stronę.
   Efekt: 11 fałszywych ostrzeżeń „potwierdzony, ale nie w [s.NNN] — faktycznie [N.1]"
   w całej turze. Cytaty są dosłowne i potwierdzone; **to wada rozbrojenia, nie batcha.**
   Obejście zastosowane przez agentów: lokalizator `[N.1]` zamiast `[s.NNN]` dla
   pierwszej strony takiego rozdziału. Poprawka do skryptu: rozszerzyć wzorzec
   z `i >= 12` na cały plik dla nagłówków dwuczłonowych.

Znane i ponownie potwierdzone: `check_design` nie sprawdza obecności linii `X: KLUCZ`
(w tej turze wyłapano tak co najmniej 12 bloków przy raporcie „0 błędów"),
`coverage.py` czyta tylko pierwszy `dowód:` i widzi cały plik zamiast wycinka,
`zest_builder.py` zależy od całego łańcucha `--masks` i przy podanym `--masks` nie
sprawdza saturacji, `check_banned` daje fałszywy alarm na słowie „materiał".

---

## 7. Nowe narzędzia z tej tury (w paczce, `narzedzia/`)

| Skrypt | Do czego |
|---|---|
| `podzial_wazony.py` | budżet z procentem sufitu ustawianym PER ROZDZIAŁ, po gęstości faktograficznej; zapisuje plan do JSON |
| `kontrola_czesci.py` | ta sama kontrola co `kontrola_zbiorcza.py`, ale na JEDNYM pliku — agent uruchamia ją sam jako bramkę 3a, przed oddaniem. Wyłapała 6 realnych cue'ów kwantyfikatorowych, których `check_absolutes` nie widzi |
| `wytnij_zakres.py` | wycina z materiału zakres `[s.A]–[s.B]` do osobnego pliku dla solvera — to jest ta zmiana, która utrzymała ślepą recenzję powyżej 90% we WSZYSTKICH rozdziałach |

Do `kontrola_zbiorcza.py` i `kontrola_czesci.py` dołożono formy odmienione
(„każdego", „każdych", „żadnego", „żadnych", „żadnej") — bez nich cue w dopełniaczu
przechodzi obie bramki.

**Pule masek T-ZEST** (nowość tej tury): każda część rozdziału dostaje rozłączną pulę
masek, dzięki czemu po scaleniu nie powstają powtórzenia. Pule mają 7–9 masek,
a plan przy N≈30 żąda 10 T-ZEST — przy wyczerpaniu puli dopuszczono powtórzenie jednej
maski wewnątrz części (miękkie ostrzeżenie) zamiast zamiany typu pytania.
**Do następnej tury: rozszerzyć pule do 12 masek każda.**

---

## 8. Anomalie materiału — podręcznik Majewskiego

Agenci zgłosili **ponad 130 anomalii** w 28 rozdziałach. Żadna nie stała się kluczem
ani stwierdzeniem T-ZEST. Najważniejsze kategorie:

**Sprzeczności wewnętrzne i wartości niewiarygodne**
- **PRO-05:** poślizg centralny podany trzykrotnie różnie — „do ok. 1,0 mm (norma)"
  i „ponad 1,0 mm (objaw zaburzenia)" [s.56], „ok. 0,5–1,0 mm" [s.59], „przeciętnie
  1,5 mm" [s.60]. Podręcznik podaje jako normę statystyczną liczbę, którą kilka stron
  wcześniej uznaje za objaw patologiczny.
- **PRO-05:** statystyka maksymalnego odwodzenia [s.55] — u mężczyzn średnia 58,0 mm
  przy maksimum 60,0 i minimum 40,0 mm. Średnia 2 mm pod górną granicą tak szerokiego
  przedziału jest statystycznie nieprawdopodobna.
- **PRO-05 (część B):** zakres obowiązywania kryteriów Kleinroka — dwa akapity na tej
  samej stronie [s.67] mówią rzeczy wprost przeciwne.
- **PRO-05 (część B):** okluzja nawykowa raz utożsamiona z okluzją centralną [s.64],
  kilka akapitów dalej wprost od niej odróżniona.
- **PRO-09:** dawki promieniowania podane jako „12 pSv" i „1000 pSv" [s.104] —
  **jednostki błędne o sześć rzędów wielkości.**
- **PRO-26:** parametry stopów chromoniklowych [s.379] — wytrzymałość na rozerwanie
  60–190 MPa, ciągliwość 40–60%, twardość 160 MPa identyczna ze stalą Wipla.
  Wewnętrznie sprzeczne i niewiarygodne. To samo dla Co-Cr [s.380].
- **PRO-20:** wskaźnik TWI podany jako skala 0–3 z progiem 50% zamiast oryginalnych 0–4;
  do tego „zawsze obniżenie wysokości zwarciowej" [s.307] kontra kompensacja
  zębowo-wyrostkowa bez utraty wysokości [s.309].
- **PRO-22:** „pięć przyczyn" z czterema wypunktowanymi pozycjami [s.323];
  odwrócone drogi alfa [s.330]; skurcz izotoniczny opisany jako izometryczny [s.331].
- **PRO-27:** [s.393] „195 próbek" przy sumie 25+85=110.
- **PRO-03:** Tabela I, wiersz „skrzydłowy boczny górny" — czynność główna „unosi
  żuchwę" i dodatkowa „bierze udział w opuszczaniu żuchwy". Wiersz „żwacz" — nawias
  „(w stronę antagonisty)" przy przesunięciu „w stronę kurczącego się mięśnia".
- **PRO-02:** jądro czuciowe nerwu trójdzielnego umiejscowione „w rdzeniu przedłużonym"
  [s.9] — w moście leży jądro czuciowe główne.
- **PRO-03 (część B):** mięsień podniebienno-językowy opisany jako biegnący „od linii
  żuchwowo-gnykowej do języka" [s.40] — to opis m. mylohyoideus/genioglossus.

**Braki wobec zakresu tytułowego** (zgłoszone, niczego nie dopisywano)
- **Klasyfikacja Kennedy'ego NIE WYSTĘPUJE w całym pliku PRO-14** (0 trafień w greppie),
  ani w PRO-09. To najbardziej egzaminacyjne zagadnienie protetyki i podręcznik go
  nie zawiera. **Do decyzji: dopisać z innego źródła osobnym batchem.**
- **Prawo Ante i wskaźnik korona–korzeń** nie występują nigdzie w PRO-09 ani PRO-12.
- **Mucositis** — 0 wystąpień w całym PRO-17; brak też kryteriów powodzenia Albrektssona.
- **PRO-18** nie podaje ŻADNYCH parametrów sterylizacji ani dezynfekcji (temperatura,
  ciśnienie, czas, stężenie).
- **PRO-04** nie podaje żadnych parametrów wydzielania śliny (ml/min, pH, objętość dobowa).
- **PRO-19** nie zawiera stopni I–III klasyfikacji Newtona (wymienia ją, by odrzucić).
- **PRO-21** nie zawiera terminów „interferencja" ani „strona pracująca/niepracująca".
- **PRO-25** nie zawiera ani słowa o druku 3D i spiekaniu laserowym.
- **PRO-16** nie zawiera utrzymywaczy przestrzeni ani dysplazji ektodermalnej.

**Artefakty OCR** — kilkadziesiąt, reprodukowane znak w znak tam, gdzie trafiły do
cytatu: „tuber aboeolare maxillae", „dentes incisioi", „frenulum lobii superioris",
„crista bucćinatoria", „Neisseria catarhalis", „heilitis angularis", „Narząd żuda",
„kośd", „śdęgnistej".

Pełne listy: `wyniki/ANEKS-RAPORTY-AGENTOW.md` (531 KB, 40 raportów agentów).

---

## 9. Wsad SQL — trzy warianty dostawy

Diagnostyka schematu (`DIAGNOSTYKA-schematu.sql`) była odpalana w turze pedodoncji;
stan na 2026-08-22: kolumny do wypełnienia to `id, text, options, correct_option_id,
explanation`; `content_hash` i `reserve_bucket` są **GENERATED ALWAYS** i we wsadzie
ich nie ma. **Odpal diagnostykę ponownie przed importem**, gdyby schemat się zmienił.

| Wariant | Ścieżka | Do czego |
|---|---|---|
| Komplet | `sql/PROTETYKA-KOMPLET.sql` (1,5 MB) | `psql -f` — jednym strzałem |
| Per temat | `sql/per-temat/` — 28 plików, największy 135 KB | import rozdziałami |
| Kawałki | `sql/kawalki/` — 52 pliki, największy **44 KB** | edytor SQL Supabase (limit rozmiaru) |

Wszystkie trzy warianty:
- ID **deterministyczne** (`pro-01-001`…), więc wsad jest **idempotentny** — drugie
  uruchomienie trafia w `ON CONFLICT (id) DO UPDATE`, nie tworzy duplikatów
- każdy plik zamknięty w `BEGIN; … COMMIT;`
- każdy kończy się `UPDATE public.topics SET question_count`
- teksty w dollar-quotingu `$S$…$S$` / `$E$…$E$` — problem podwajania apostrofów
  i buga `normalize_quotes` w ogóle nie występuje
- **0 znaków `"` w całym banku** (sprawdzone greppem)
- `weryfikuj_sql.py`: składnia przez parser Postgresa (pglast) OK, zgodność znak w znak
  z plikami fabryki OK, 1039 = 1039, duplikatów 0, **0 błędów**

**WARUNEK IMPORTU: tematy `PRO-01…PRO-28` muszą być PUSTE.** Przy ID deterministycznych
import nadpisze pytania o tych samych ID, gdyby ktoś już coś tam wgrał. Sprawdź:
```sql
SELECT t.id, t.question_count,
       (SELECT COUNT(*) FROM public.questions q WHERE q.topic_id = t.id) AS realnie
  FROM public.topics t WHERE t.id LIKE 'PRO-%' ORDER BY t.display_order;
```

### Import
```bash
./wgraj-przedmiot.sh "postgresql://…pooler.supabase.com:5432/postgres" PRO \
   sql/PROTETYKA-KOMPLET.sql
```
Adres bierz z **poolera**, nie `db.xxx.supabase.co` (ten drugi bywa dostępny tylko po IPv6).

---

## 10. Do rozstrzygnięcia z Miłoszem

1. **`explanation_status` ma default `'reviewed'`** — świeży batch wchodzi oznaczony jako
   zrecenzowany, mimo że walidacja merytoryczna człowieka jest dopiero przed nami.
   Jeśli ta kolumna czymkolwiek steruje w aplikacji:
   ```sql
   UPDATE public.questions SET explanation_status = 'draft'
    WHERE batch_label = 'e_pro_2026/1';
   ```
2. **Klasyfikacja Kennedy'ego nie istnieje w tym podręczniku.** To zagadnienie pojawia się
   na LDEW praktycznie zawsze. Rekomendacja: osobny mini-batch (12–15 pytań) z innego
   źródła, dopisany do PRO-14 od numeru `pro-14-067`.
   To samo dotyczy prawa Ante i wskaźnika korona–korzeń.
3. **Kontakty okluzyjne ABC (PRO-05)** zostały bez pytania z powodu buga bramki
   (punkt 6.2 wyżej). Do dopisania ręcznie albo po poprawce skryptu.
4. **Arkusze ślepe** (47 plików, `recenzja/*-arkusz.txt`) są gotowe do Twojej walidacji
   merytorycznej — to ten sam materiał, który dostał solver, bez kluczy.

---

## 11. Co warto przenieść do następnej tury

1. **Budżet ważony gęstością** zamiast jednolitego procentu sufitu — `podzial_wazony.py`.
2. **Solverom dawać ten sam wycinek co agentom piszącym i wymagać lokalizatora
   `[s.NNN]`.** To jedna zmiana, która podniosła najniższy wynik ślepej recenzji
   z 54% (pedodoncja) do 91%.
3. **`kontrola_czesci.py` jako bramka agenta, nie tylko sesji głównej.** Kwantyfikatory
   z polskimi znakami nie są łapane przez `check_absolutes` w ogóle — to jedyna bramka,
   która je widzi.
4. **Pule masek T-ZEST rozłączne per część** — ale rozszerzone do 12 masek.
5. **Krótki raport agenta do sesji głównej (15 linii), pełny raport na dysk.**
   47 pełnych raportów nie mieści się w kontekście sesji głównej; 47 krótkich mieści się
   z zapasem, a szczegóły i tak są w `wyniki/*-RAPORT.md`.
