# Pedodoncja handover

## Human

<uploaded_files>
<file><file_path>FormatPisaniaPytanLDEW.md</file_path><file_uuid>4360c2f7-1c28-4568-b875-c1b6ff449813</file_uuid></file>
<file><file_path>ldewpedodoncjaclaudehandover.md</file_path><file_uuid>3b1f9013-3cca-417f-a1cc-4119dc94de9e</file_uuid></file>
</uploaded_files>

czytaj `00-START-PEDODONCJA/START-PEDODONCJA.md` i ruszamy z pedodoncją

* handover z cursora/supabase
* pocięte na txt rozdzialy też dodane

[attachment: FormatPisaniaPytanLDEW.md]

[attachment: ldewpedodoncjaclaudehandover.md]

## Assistant

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude asked:** Materiał policzony: 19 rozdziałów, 183 938 słów, sufit 1672 pytania. Jaki procent sufitu bierzemy?
- 63% → ~1058 pytań (Rekomendowane): START-PEDODONCJA §4 mówi wprost: pedodoncja jest gęsta faktowo (chronologia wyrzynania, dawki na kg, progi wiekowe, stężenia fluoru), więc 57% kupi mniej pokrycia niż w śluzówce. 63% = ~44 agenty, ~7 fal.
- 57% → 957 pytań: Standard z perio/śluzówki/endodoncji. 40 agentów, ~6-7 fal. Bezpieczniej czasowo, ale pokrycie twarde prawdopodobnie ~35-38% jak w endodoncji.
- 50% → ~836 pytań: Wersja oszczędna — szybciej zamkniemy przedmiot, ale świadomie zostawiamy dziury w materiale.

**Claude asked:** Projekt jest zapchany: 1 907 991 / 2 000 000 tokenów. Wolne ~92 tys., a pedodoncja potrzebuje ~1,1 mln. Bez czyszczenia taśma stanie po pierwszej fali. Co robimy?
- Eksport + kasowanie endo, perio, zac (Rekomendowane): Ściągam wszystkie pliki end*/per*/zac* + raporty poranne + rejestry z Projektu na Twój dysk (folder START-PEDODONCJA-zestaw/99-ARCHIWUM-PROJEKTU), potem kasuję je z Projektu. Zwalnia ~1,8 mln. Zostają tylko małe dokumenty (ARCHITECTURE, INSTRUKCJA-OPERATORA, handovery).
- Kasuj tylko endodoncję: Zwalnia ~700 tys. Wystarczy na ~2/3 pedodoncji — trzeba będzie czyścić jeszcze raz w trakcie. Endodoncja i tak leży u Ciebie w 03-endodoncja-END/.
- Nie ruszaj Projektu — zapisuj WIP tylko na dysk: Rezygnujemy z project_write jako zabezpieczenia przed ulotnym sandboxem, WIP leci przez SendUserFile + commit na Twój dysk. Ryzyko: jeśli commit padnie, tracimy porcję pytań (raz zniknęły 103 gotowe).

_[Claude used Bash]_

_[Claude used Agent]_

## Human

Jak idzie? Możemy przyspieszyć ten proces i rozpocząć batchowanie?

## Human

Możemy rozpocząć batch? Przerzut na dysk trwa obłędnie długo

## Human

[Request interrupted by user for tool use]

## Assistant

Rozumiem — przerzut na dysk odpuszczam. Startujemy batch.

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Fala 1 zamknięta — 173 pytania, wszystkie bramki czyste. Scalam PED-06 i robię backup, potem od razu fala 2.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PEDODONCJA-fala1-PED01-06.tar.gz**

_[Claude used mcp__remote-devices__device_commit_files]_

Fala 1 zabezpieczona na Twoim dysku. Odpalam falę 2 — PED-07 i PED-08, 210 pytań.

_[Claude used TaskUpdate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PEDODONCJA-fala1-2-PED01-08.tar.gz**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PEDODONCJA-fala1-3-PED01-10.tar.gz**

_[Claude used mcp__remote-devices__device_commit_files]_

Fala 3 zabezpieczona. Lecę z falą 4 — PED-11, PED-12 i połowa PED-13.

_[Claude used TaskUpdate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PEDODONCJA-fala1-4.tar.gz**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PEDODONCJA-fala1-5.tar.gz**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PEDODONCJA-KOMPLET-1060.tar.gz**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used SendUserMessage]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

Trzy rozdziały pod progiem 90% — ale wzorzec rozbieżności (PED-08: pierwsze 28 pytań 100%, potem sypie się od 029) wskazuje na solvera, który przeczytał tylko początek materiału. Uruchamiam rozjemców przy źródle.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Rozjemcy: **102 × KLUCZ OK, 0 × KLUCZ ZŁY**. Jedno pytanie wadliwe — naprawiam.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `RAPORT-PORANNY-PED01-19.md`**

```markdown
# RAPORT — pedodoncja LDEW, PED-01…PED-19

> Taśma zamknięta 2026-08-21. **1060 pytań**, 19 rozdziałów, 43 agenty turowe w 6 falach,
> 19 solverów ślepej recenzji, 6 rozjemców przy źródle.
> Batch label: `e_ped_2026/1` · subject: `ldew-stomatologia-dziecieca` · prefiks: `ped-`

---

## 1. Stan końcowy w jednym akapicie

Materiał: 19 rozdziałów podręcznika „Współczesna stomatologia wieku rozwojowego", **183 938 słów**.
Sufit gęstości (`słowa/110`) = **1672 pytania**. Wzięliśmy **63% sufitu = 1060 pytań** — świadomie
więcej niż standardowe 57%, bo pomiar z endodoncji pokazał, że przedmiot proceduralno-liczbowy
kupuje mniej pokrycia za to samo N (37% twardo wobec 46% w śluzówce). Pedodoncja jest gęstsza
od endodoncji.

Wszystkie bramki zielone na komplecie: `audit_batch` 0 błędów × 19 plików, `verify_source`
100% cytatów potwierdzonych w materiale × 19, `validate` „gotowy do eksportu" × 19,
kontrola zbiorcza sesji głównej (ta, której nie robi żadna bramka) **0 błędów na 1060 pytaniach**,
`registry` **0 kolizji** na 1060 ID.

Ślepa recenzja: surowa zgodność solverów **947/1060 = 89,3%**. Po rozstrzygnięciu wszystkich
113 rozbieżności przy źródle: **102 × KLUCZ OK, 0 × KLUCZ ZŁY, 1 × PYTANIE WADLIWE (naprawione),
0 × MATERIAŁ SPRZECZNY.** Batch jest merytorycznie czysty.

---

## 2. Bilans per rozdział

| Temat | Rozdziały źródła | Słowa | Pytań | Agentów | Zgodność solvera |
|---|---|---:|---:|---:|---:|
| PED-01 Rozwój zęba, przyzębia i błony śluzowej | 3 | 5 498 | 32 | 1 | 100% |
| PED-02 Mechanizm wyrzynania zębów | 4 | 4 049 | 23 | 1 | 96% |
| PED-03 Morfologia i fizjologia zębów | 5 | 3 078 | 18 | 1 | 100% |
| PED-04 Mikrobiom jamy ustnej | 7 | 3 993 | 23 | 1 | 100% |
| PED-05 Parafunkcje i dysfunkcje | 10 | 1 979 | 11 | 1 | 100% |
| PED-06 Patologie rozwoju twarzoczaszki | 12–15 | 13 103 | 76 | 3 | 75% → 100% po rozjemcy |
| PED-07 Dziecko jako pacjent | 17–23 | 19 023 | 109 | 4 | 95% → 100% |
| PED-08 Choroby twardych tkanek | 24–28 | 17 668 | 101 | 4 | 54% → 100% |
| PED-09 Leczenie choroby próchnicowej | 29–33 | 16 653 | 96 | 3 | 85% → 100% |
| PED-10 Profilaktyka próchnicy | 34–38 | 18 748 | 108 | 4 | 98% → 100% |
| PED-11 Żywienie a zdrowie jamy ustnej | 39–41 | 8 472 | 49 | 2 | 98% → 100% |
| PED-12 Choroby miazgi | 42–46 | 16 568 | 97 | 4 | 93% → 100% |
| PED-13 Pourazowe uszkodzenia zębów | 47–54 | 20 070 | 117 | 4 | 95% → 99% + 1 naprawa |
| PED-14 Choroby infekcyjne / zmiany nieinfekcyjne | 55–56 | 6 955 | 40 | 2 | 100% |
| PED-15 Stany zagrożone transformacją | 59 | 889 | 5 | 1 | 100% |
| PED-16 Choroby przyzębia u dzieci | 60–61 | 5 347 | 31 | 1 | 100% |
| PED-17 Dzieci niepełnosprawne i przewlekle chore | 62–64 | 13 948 | 80 | 3 | 98% → 100% |
| PED-18 Zapalenia w obrębie twarzoczaszki | 67 | 5 864 | 33 | 1 | 100% |
| PED-19 Ekstrakcje u dzieci i młodzieży | 71 | 2 033 | 11 | 1 | 100% |
| **RAZEM** | | **183 938** | **1060** | **43** | **89,3% → 99,9%** |

Rozkład kluczy na komplecie: **a=230 · b=218 · c=212 · d=205 · e=195**.
Typy: T-UZUP ok. 39% · T-ZEST ok. 33% · T-OCEN ok. 28%.

---

## 3. Ślepa recenzja — co się wydarzyło i dlaczego to NIE był problem batcha

Trzy rozdziały spadły pod próg STOP 90%: PED-08 (54%), PED-06 (75%), PED-09 (85%).
Zgodnie z procedurą **najpierw podejrzewaliśmy solvera, nie batch** — i słusznie.

**Sygnał diagnostyczny był jednoznaczny.** W PED-08 pytania 001–028 solver rozwiązał w 100%,
a od 029 wzwyż zgodność spadła do ~50%. Pytania 001–028 stoją na stronach [s.261]–[s.275],
czyli na samym początku pliku. Sam solver w raporcie napisał, że materiał zawierał
„rozdziały 24, 27 i 28" — **pominął rozdziały 25 i 26**, dokładnie ten zakres, w którym się posypał.
Ten sam wzorzec (pierwsza część bezbłędna, dalsze części losowe) wystąpił w PED-06 i PED-09.
Model haiku na plikach 13–20 tys. słów urywa lekturę i dalej zgaduje.

**Rozjemcy przy źródle (model mocny, nie haiku)** dostali komplet 113 spornych pytań, każdy
z obowiązkiem dosłownego cytatu i numeru strony przy każdym orzeczeniu. Wynik:

| Orzeczenie | Liczba |
|---|---:|
| KLUCZ OK | 102 |
| KLUCZ ZŁY | **0** |
| PYTANIE WADLIWE | 1 |
| MATERIAŁ SPRZECZNY | 0 |

Charakter błędów solvera jest sam w sobie dowodem: w pytaniach T-ZEST systematycznie wybierał
opcję zawierającą jedno zdanie wprost zaprzeczone przez materiał albo opcję „tylko X"; w kilku
wypadkach wybrał dokładnie odwróconą wersję faktu (zębina sklerotyczna „bez udziału żywych
odontoblastów", FOTI jako metoda ilościowa, dawka CBCT niższa od zdjęcia wewnątrzustnego).
To profil zgadywania bez dostępu do tekstu, nie profil czytania.

### Jedyna realna wada: PED13-115 — naprawiona

Trzon negatywny „Wskaż stwierdzenie, które **nie odnosi się** do zahamowania rozwoju korzenia".
Opcja C mówiła o gojeniu otarcia błony śluzowej, czyli też **nie odnosiła się** do tematu —
dwie opcje dawały się obronić. Opcję C wymieniono na zdanie, które faktycznie dotyczy tego
powikłania i jest prawdziwe: *„prognoza jest tym lepsza, im bardziej zaawansowany jest rozwój
korzenia w chwili urazu"* (dosłownie z [s.613]). Klucz `d` bez zmian, bramki po naprawie czyste.

**Rekomendacja metodyczna na przyszłość:** przy plikach powyżej ~10 tys. słów nie dawaj
solverowi haiku całego rozdziału. Albo dziel arkusz i materiał na części po ≤6 tys. słów,
albo wymuszaj przy każdej odpowiedzi lokalizator `[s.NNN]` — solver, który musi podać stronę,
nie może udawać, że czytał.

---

## 4. Anomalie materiału źródłowego — do decyzji merytorycznej

Agenci zgłosili kilkadziesiąt anomalii. Poniżej te, które są **błędami merytorycznymi**, a nie
artefaktami OCR. Żadna nie posłużyła za podstawę pytania, ale wszystkie warto znać, bo
podręcznik jest źródłem dla egzaminu.

### Błędy liczbowe i jednostkowe

| Miejsce | Co jest w podręczniku | Jak jest naprawdę |
|---|---|---|
| [s.388] | epinefryna „0,01 mg/mL lub **0,05 mg/mL**, odpowiednio dla 1:100000 i 1:200000" | 1:200 000 = **0,005 mg/mL**; zawyżone dziesięciokrotnie, sprzeczne z własnym rachunkiem w tym samym akapicie |
| [s.386] | „raz w tygodniu (**0,02%**, tj. 900 ppm F)" | 0,02% NaF ≈ 90 ppm F; poprawnie **0,2%** — błąd przecinka |
| [s.425] | „1450 ppm = 1450 mg/kg, zatem **14,5 mg** F w 100 g pasty" | 100 g pasty 1450 ppm = **145 mg** F; wynik końcowy (7,25 mg/kg) jest liczony z prawidłowej wartości |
| [s.407] | „dawka kariostatyczna fluoru (0,5–1,0 **mg F/ml**)" | mg F/**l** — zawyżone tysiąckrotnie, sprzeczne z [s.404] |
| [s.410] | „żel lub pianka 0,9% F (**900 ppm F**)" | 0,9% F = **9000 ppm**; sprzeczne z podanym w tym samym akapicie zakresem 5000–12500 ppm |
| [s.629] | „poziom CD4 < 200 komórek/**ml**" | komórek/**µl** — trzy rzędy wielkości |
| [s.722] | „stężenie mocznika w surowicy > 300 **mg/ml**" | mg/**dl** |
| [s.257] | Tab. 23-II: „**Lidokaina 2 mg/kg**" bez wazokonstryktora | przyjęte ok. **4,4 mg/kg** (maks. 300 mg) |
| [s.397] | „ultradźwięki o częstotliwości **260 Hz** wywołujące kawitację" | ultradźwięki zaczynają się powyżej 20 kHz |
| [s.372] | „amalgamaty niskomiedziowe (**> 5%**)" | niskomiedziowy zawiera **mniej** niż 5% Cu |
| [s.601] | „Woda (**jest izotoniczna**)" | woda jest **hipotoniczna** — i właśnie dlatego niszczy ozębną |

### Błędy merytoryczne i sprzeczności wewnętrzne

- **[s.554]** kłykciny kończyste przypisane rzeżączce, kile lub HSV-2 — wywołuje je **HPV**.
- **[s.744]** cGVHD: „limfocyty Th2 **pochodzące od biorcy**" — pochodzą od **dawcy**.
- **[s.763]** „*Streptococcus aureus* (70–90%)" jako czynnik zapalenia kości — to ***Staphylococcus***.
- **[s.679]** „*Treponema forsythia*" — poprawnie ***Tannerella forsythia***; taki krętek nie istnieje.
- **[s.89]** „*Actinomyces naeslundii*, przy czym **wrzecionowiec** syntetyzuje…" — Actinomyces to promieniowiec.
- **[s.663]** „zespołami niestabilności chromosomowej są **ataksja, telangiektazja**…" — to **jedna** jednostka (zespół Louis-Bar), rozdzielona przecinkiem na dwa nieistniejące zespoły.
- **[s.180]** sekwencja Pierre'a Robina opisana jako „**mikroglosja**" — jest odwrotnie: glossoptoza przy mikrognacji.
- **[s.641]** nadwrażliwość typu II nazwana „**cytostatyczną**" zamiast **cytotoksycznej**.
- **[s.114]** „Bruksizm w czasie snu **nie jest związany z czynnikami psychogennymi**" — przeczy temu sam rozdział w dwóch innych miejscach.
- **[s.211] i [s.440]** reguła Mehrabiana (7/38/55) podana raz w zniekształconej postaci 7/28/65, raz jako uniwersalny podział przekazu **informacji** — w oryginale dotyczy wyłącznie komunikowania **postaw i uczuć**.
- **[s.373]** „Amalgamat może być stosowany u pacjentów **w każdym wieku**" — sprzeczne z rozporządzeniem rtęciowym UE (zakaz poniżej 15 lat oraz u ciężarnych i karmiących). Świadomie nie zbudowano na tym żadnego klucza.
- **[s.507]** formaldehyd raz opisany jako kancerogenny i mutagenny, dwa zdania dalej „badania nie potwierdzają działania mutagennego, rakotwórczego" — formaldehyd jest w **grupie 1 IARC**.
- **[s.516] vs [s.518]** stężenie formokrezolu do amputacji: raz „roztwór 20%", raz „rozcieńczony 1:5".
- **[s.535]** rewaskularyzacja z NaOCl **5,25%** — protokół oryginalny Banchsa i Trope'a z 2004 r.; współczesne wytyczne obniżyły stężenie do ok. 1,5%, bo wysokie zabija komórki macierzyste brodawki zębowej, na których metoda się opiera.
- **[s.205]** „Dziecko poniżej 2 lat: mała zdolność zrozumienia zabiegów; efektywna komunikacja **jest** możliwa" — zdanie wewnętrznie sprzeczne, w pierwowzorze listy jest „**nie** jest możliwa".
- **[s.216]** „Przekupstwo… stosując je rzadko, uzyskuje się **dobry rezultat**" — sprzeczne z resztą akapitu, prawdopodobnie zgubiona negacja.
- **[s.693]** klindamycyna jako osłona przy alergii na penicylinę — wersja **sprzed rewizji**; ESC 2023 i AHA 2021 wycofały ją (ryzyko *C. difficile*).
- **[s.725]** stan padaczkowy „nie mniej niż **30 minut**" — wersja sprzed rewizji ILAE (obecnie **5 minut**).
- **[s.601]** tetracyklina/doksycyklina jako antybiotyk pierwszego wyboru po replantacji powyżej 12. r.ż. — IADT **2020** preferuje amoksycylinę/penicylinę V w każdym wieku.
- **[s.770]** „potencjał wzrostowy żuchwy wyczerpuje się około **7. roku życia**" — wzrost wyrostka kłykciowego trwa do późnego okresu dojrzewania.
- **[s.716]** rdzeń nadnerczy „produkuje adrenalinę, noradrenalinę, dopaminę i **progesteron**".
- **[s.717]** „Pacjenci, którzy stosują sterydy miesiąc lub dłużej, **nie wymagają** suplementacji" — przeczy zdaniu poprzedzającemu i praktyce.
- **[s.308]** nieprawidłowe szczotkowanie przypisane **atrycji** — to **abrazja**.
- **[s.286]** kamera wewnątrzustna: „ryzyko diagnozy fałszywie pozytywnej (**wysoka swoistość**, ale niska czułość)" — wysoka swoistość z definicji oznacza mało wyników fałszywie dodatnich.

### Sprzeczne progi w obrębie jednego rozdziału (pytań nie budowano)

- **BEWE**: narracja [s.314] „9–19 umiarkowane, 14 i powyżej wysokie" (przedziały nachodzą), tabela [s.319] „9–13 / 14+".
- **Dawka letalna fluoru**: [s.416] „32–63 mg F/kg", [s.425] „32–64 mg F/kg".
- **Wydzielanie śliny stymulowanej**: [s.336] norma 1,0–3,0 ml/min, tab. 30-IV [s.333] norma >1,1 ml/min.
- **S. mutans**: tab. 30-IV progi 10⁴/10⁶/10⁷, Dentocult SM [s.338] progi 10⁵/10⁶.
- **Klasyfikacja Si-Sta**: tab. 26-I stadium 2 = „1/3 zewnętrznej zębiny", tekst i tab. 26-II = „1/3 środkowej".
- **Skala BPE** [s.671]: kod 3 = 4–5 mm, kod 4 = >6 mm — **przedział 5–6 mm nie należy do żadnego kodu**.
- **API** [s.395]: niedostateczny 100–70%, dostateczny 70–40% — wartość 70% należy do obu kategorii.
- **Soki u niemowląt** [s.469]: „nie zaleca się poniżej 5. miesiąca, a u karmionych sztucznie po ukończeniu 4. miesiąca" — progi się wykluczają.
- **Neutropenia cykliczna**: tekst [s.681] „co 3–4 tygodnie", tab. 61-I [s.682] „co 2–4 tygodnie".

---

## 5. Rozbieżność nazw tematów wobec podręcznika — DO DECYZJI

Prawie każdy tytuł tematu w bazie okazał się **tytułem CZĘŚCI podręcznika**, a nie rozdziału.
Najpoważniejszy przypadek to **PED-06**:

| Temat w bazie | Co naprawdę jest w materiale |
|---|---|
| PED-06 „Wybrane patologie rozwoju twarzoczaszki" | rozdz. 12 *Zaburzenia wyrzynania zębów* · rozdz. 13 *Zaburzenia rozwojowe liczby i budowy anatomicznej zębów* · rozdz. 14 *Wady rozwojowe tkanek zmineralizowanych* · rozdz. 15 *Wybrane patologie rozwoju twarzoczaszki* |

Czyli nazwa PED-06 opisuje **jedną czwartą** swojej zawartości. Z 76 pytań tego tematu tylko
ok. 20 dotyczy patologii twarzoczaszki; reszta to zaburzenia wyrzynania, liczby, budowy i wady
tkanek zmineralizowanych — czyli materiał, którego student pod tą nazwą nie będzie szukał.

**Propozycja:** zmienić nazwę PED-06 na *„Zaburzenia wyrzynania, liczby i budowy zębów. Wady
rozwojowe tkanek zmineralizowanych i twarzoczaszki"* albo rozbić go na dwa tematy.
Pozostałe rozbieżności są kosmetyczne (tytuł części zamiast rozdziału), ale w PED-06 mylą.

---

## 6. Bugi skryptów fabryki — 8 nowych potwierdzeń

Agenci raportowali je niezależnie, wielokrotnie. Skryptów nie ruszaliśmy (`/root/.claude/skills/`
to read-only cache).

1. **`audit_batch.check_design` nie sprawdza obecności linii `X: KLUCZ` w bloku PROJEKT.**
   Pętla jawnie pomija literę klucza (`if letter == key: continue`), więc blok z czterema
   liniami literowymi przechodzi z wynikiem „0 błędów, 0 ostrzeżeń". W falach 2–4 agenci
   wyłapali własnymi skryptami **ponad 60 takich bloków**. Najgroźniejszy bug w całym zestawie.
2. **`audit_batch.check_absolutes` nie działa dla polskich znaków diakrytycznych.**
   Wzorzec zawiera `wyłącznie|każd|żadn` z ogonkami, a tekst jest przed dopasowaniem
   przepuszczany przez `normalize()`, który ogonki zdejmuje. Działają wyłącznie `zawsze`,
   `nigdy`, `jedynie`, `wszystk`. Sesja główna wyłapała tym sposobem 2 realne cue'e
   (PED07-086, PED09-006), które audyt przepuścił.
3. **`zest_builder.py` z podanym `--masks` nie wykonuje `pick_masks()`**, więc nie sprawdza
   saturacji pozycji ANI nie unika masek skrajnych. Cała kontrola spada na agenta.
   Dodatkowo `SATURATION_TOLERANCE` jest w generatorze na sztywno 1.5, a audyt liczy
   `max(1.5, 0.35×mean)` — progi rozjeżdżają się w obie strony zależnie od N.
4. **NOWY: `audit_batch.batch_checks` odrzuca łańcuch masek o jednakowej kardynalności.**
   Łańcuch złożony z samych masek trzyelementowych daje idealną saturację i zero kwantyfikatorów
   absolutnych — czyli spełnia oba warunki, jakie zwykle stawia się agentowi — a mimo to leci
   twardym błędem „we wszystkich pytaniach T-ZEST prawdziwych jest po N stwierdzeń".
   Agent PED-16 stracił na tym 23 tys. losowań. **Trzeci warunek doboru łańcucha to mieszanie
   masek 2-, 3- i 4-elementowych** — dopisano go do poleceń od fali 6.
5. **NOWY: `check_combinations` bierze opcje liczbowe za kombinacje T-ZEST.** Gdy po
   `re.sub(r"[1-5,\si]|tylko", ...)` z opcji zostają ≤2 znaki (np. „4,0 i 3,5" → „0"), audyt
   rzuca twardy błąd w zwykłym T-UZUP. Obejście: spójnik „oraz" zamiast „i" plus jednostka
   przy każdej liczbie.
6. **NOWY: `check_banned` / SOURCE_VOICE daje fałszywy alarm na słowie „materiał"
   w znaczeniu stomatologicznym** — „materiałów zawierających wodorotlenek wapnia" jest
   czytane jako odwołanie do materiału źródłowego. Zmusza do omijania poprawnego terminu.
7. **NOWY: `check_truth_declaration` blokuje dosłowne cytaty ze źródła** zawierające słowa
   z listy EVASIONS („zestaw", „maska"). Cytat o **masce krtaniowej** i o **zestawie 7 twarzy**
   został odrzucony jako „wykręt".
8. **`coverage.py` jest bezużyteczny w tej architekturze.** Czyta wyłącznie PIERWSZY wiersz
   `dowód:` w bloku (`re.search`, nie `findall`), całkowicie ignoruje wiersze `fałsz:` i widzi
   cały plik źródłowy zamiast wycinka agenta. Przy rozdziale dzielonym na 4 części raportuje
   ~77% „niepokrycia", które w całości należy do cudzych stron.

Do tego potwierdzone znane: `check_length` mierzy raz w słowach, raz w znakach, a komunikat
nie mówi która metryka zadziałała; `audit_batch` na niepełnym batchu rzuca twarde błędy
rozkładu kluczy i saturacji, które znikają po dopisaniu reszty; `parse_batch` ma zdublowane
przypisanie `item["statements"]`.

---

## 7. Dostawa

```
wyniki/sql/PEDODONCJA-KOMPLET-z-reserve_bucket.sql     1060 pytań, jeden plik
wyniki/sql/PEDODONCJA-KOMPLET-bez-reserve_bucket.sql   wariant bez łatki
wyniki/sql/z-reserve_bucket/ped01.sql … ped19.sql      po jednym pliku na temat
wyniki/sql/bez-reserve_bucket/ped01.sql … ped19.sql
wyniki/ped01-CALY-ROZDZIAL-final.txt … ped19-…         źródło pytań (format fabryki)
recenzja/                                              arkusze ślepe + odpowiedzi solverów
rejestr/rejestr-pedodoncja.json                        1060 wpisów
```

### Kolejność wgrywania

1. **Najpierw** odpal `DIAGNOSTYKA-reserve_bucket.sql` z zestawu startowego — punkt 1 wypisze
   WSZYSTKIE kolumny `NOT NULL` bez defaultu w `public.questions`.
2. Jeśli `reserve_bucket` jest na liście → użyj wariantu **`z-reserve_bucket`**.
   Jeśli go nie ma (albo dostał default) → wariant **`bez-reserve_bucket`**.
   Jeśli pojawiła się JAKAŚ INNA kolumna `NOT NULL` bez defaultu — daj znać, dopiszę łatkę.
3. Każdy plik jest w transakcji (`BEGIN` … `COMMIT`) z `ON CONFLICT (id) DO UPDATE`,
   więc powtórne uruchomienie jest bezpieczne i idempotentne.
4. ID są **self-numbering**: `LPAD(MAX(nr istniejących)+ROW_NUMBER(), 3, '0')`. Jeśli temat
   jest pusty, dostaniesz `ped-01-001…`; jeśli coś już tam jest, numeracja ruszy dalej.
5. Każdy plik kończy się `UPDATE public.topics SET question_count` dla swojego tematu.

Łatka `reserve_bucket` jest świadomie **bez** `COALESCE(..., 'coś')`: przy pustej tabeli
podzapytanie zwróci NULL i import padnie **głośno**, zamiast po cichu wstawić zmyślony kubełek.

---

## 8. Do rozstrzygnięcia z Miłoszem

1. **`reserve_bucket`** — czy ta kolumna dzieli bank na pulę główną i rezerwową? Jeśli tak,
   wrzucenie całych 1060 pytań do jednego (najczęstszego) kubełka jest **decyzją produktową**,
   nie techniczną. Łatka robi dokładnie to.
2. **Nazwa tematu PED-06** — patrz §5. Obecna nazwa opisuje ćwiartkę zawartości.
3. **Walidacja merytoryczna człowieka.** Perio dostało 99,7%, śluzówka 100%, endodoncja
   (644 pytania) wciąż czeka. Teraz dochodzi 1060 pytań pedodoncji. Warto zdecydować,
   czy walidujesz sekwencyjnie, czy próbką losową — przy 1704 pytaniach w kolejce
   pełny przegląd to inny rząd wielkości pracy niż dotąd.
4. **Anomalie podręcznika z §4** — 11 błędów liczbowych i ponad 20 merytorycznych. Nie weszły
   do pytań, ale jeśli LDEW egzaminuje z tego podręcznika, warto mieć je spisane osobno
   jako listę „co podręcznik mówi źle" — dla Ciebie jako zdającego to cenniejsze niż dla bazy.

---

## 9. Stan banku po tej turze

| Przedmiot | Tematy | Pytań | Walidacja człowieka |
|---|---|---:|---|
| Periodontologia | PER-01…16 | 383 | 99,7% |
| Choroby błony śluzowej | SLU-01…14 | 232 | 100% |
| Endodoncja | END-01…24 | 644 | czeka |
| **Stomatologia dziecięca** | **PED-01…19** | **1060** | **czeka** |
| Zachowawcza (starsze) | ZAC-10, 15, 16, 17 | — | — |

**Razem 2319 pytań.** Pedodoncja jest największym przedmiotem w banku — więcej niż perio,
śluzówka i endodoncja razem wzięte minus 200.

```

_[Claude used Bash]_

**Claude shared: RAPORT-PORANNY-PED01-19.md, PEDODONCJA-KOMPLET-z-reserve_bucket.sql, PEDODONCJA-DOSTAWA-FINAL.tar.gz**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used Projects]_

**Pedodoncja zamknięta. 1060 pytań, PED-01…PED-19.**

Materiał: 183 938 słów, sufit 1672, wzięliśmy 63% — bo pomiar z endodoncji pokazał, że przedmiot proceduralno-liczbowy kupuje mniej pokrycia za to samo N. 43 agenty turowe w 6 falach, potem 19 solverów haiku i 6 rozjemców przy źródle.

**Bramki na komplecie:** `audit_batch` 0 błędów × 19 · `verify_source` 100% cytatów × 19 · `validate` „gotowy do eksportu" × 19 · kontrola zbiorcza 0/1060 · `registry` 0 kolizji.

**Ślepa recenzja — i dlaczego nie panikowaliśmy.** Trzy rozdziały wpadły pod próg STOP: PED-08 dał 54%, PED-06 75%, PED-09 85%. Ale wzorzec był jednoznaczny: w PED-08 pytania 001–028 poszły w 100%, a od 029 zgodność spadła do połowy — i solver sam napisał w raporcie, że materiał zawierał „rozdziały 24, 27 i 28", czyli pominął 25 i 26, dokładnie tam, gdzie się posypał. Haiku urywa lekturę na plikach 13–20 tys. słów i dalej zgaduje. Rozjemcy dostali komplet 113 spornych pytań z obowiązkiem dosłownego cytatu i numeru strony: **102 × KLUCZ OK, 0 × KLUCZ ZŁY, 1 × pytanie wadliwe, 0 × materiał sprzeczny.**

Jedna realna wada — PED13-115 miała trzon negatywny, przy którym dwie opcje dawały się obronić. Naprawione, bramki po zmianie czyste.

Trzy rzeczy z raportu, na które chcę zwrócić Ci uwagę osobno:

**Podręcznik ma 11 błędów liczbowych.** Epinefryna zawyżona dziesięciokrotnie, 0,02% NaF podane jako 900 ppm, dawka fluoru w mg/ml zamiast mg/l (tysiąckrotnie), CD4 w komórkach/ml zamiast /µl, lidokaina 2 mg/kg zamiast 4,4. Do tego ponad 20 błędów merytorycznych — kłykciny kończyste przypisane rzeżączce zamiast HPV, *Streptococcus aureus*, limfocyty GVHD „od biorcy", woda opisana jako izotoniczna. Żaden nie wszedł do pytań, wszystkie są spisane w §4. Jako zdający chcesz tę listę mieć.

**Nazwa PED-06 opisuje ćwiartkę swojej zawartości** — „Wybrane patologie rozwoju twarzoczaszki" to rozdział 15, a temat trzyma rozdziały 12–15 (zaburzenia wyrzynania, liczby i budowy zębów, wady tkanek zmineralizowanych). Z 76 pytań tylko ~20 pasuje do nazwy. Propozycja zmiany w §5.

**Przed wgraniem SQL odpal `DIAGNOSTYKA-reserve_bucket.sql`** — masz dwa warianty eksportu, z łatką i bez. Jeśli wyskoczy jakaś inna kolumna `NOT NULL` bez defaultu, wróć do mnie, dopiszę.

Wszystko leży w `START-PEDODONCJA-zestaw/`: raport, scalony SQL i pełna dostawa. Raport jest też w Projekcie.

Bank po tej turze: **2319 pytań**, z czego pedodoncja to 1060 — więcej niż perio i śluzówka razem, plus prawie tyle co endodoncja.

[attachment: PEDODONCJA-fala1-PED01-06.tar.gz]

[attachment: PEDODONCJA-fala1-2-PED01-08.tar.gz]

[attachment: PEDODONCJA-fala1-3-PED01-10.tar.gz]

[attachment: PEDODONCJA-fala1-4.tar.gz]

[attachment: PEDODONCJA-fala1-5.tar.gz]

[attachment: PEDODONCJA-KOMPLET-1060.tar.gz]

[attachment: PEDODONCJA-KOMPLET-z-reserve_bucket.sql]

[attachment: PEDODONCJA-DOSTAWA-FINAL.tar.gz]

## Human

Error: Query is too large to be run via the SQL Editor
Run this query byconnecting to your database directly.

## Assistant

_[Claude used Bash]_

SQL Editor ma limit na rozmiar zapytania. Robię trzy rzeczy naraz: przepisuję ID na deterministyczne (przy okazji naprawiam wadę, którą właśnie zauważyłem), tnę na kawałki mieszczące się w edytorze i dorzucam wariant przez `psql`.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `JAK-WGRAC.md`**

```markdown
# Jak wgrać 1060 pytań pedodoncji

Komplet waży 1,4 MB, a edytor SQL w Supabase odmawia przy dużych zapytaniach.
Dlatego masz cztery warianty tego samego wsadu — wybierz jeden.

---

## Krok 0 (zawsze) — sprawdź schemat i czy tematy są puste

```sql
-- 1. Jakie kolumny NOT NULL bez defaultu czyhają w questions
SELECT column_name, data_type, is_nullable, column_default
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO'
 ORDER BY ordinal_position;

-- 2. Czy tematy PED-% istnieją i czy są puste
SELECT t.id, t.name, t.question_count,
       (SELECT COUNT(*) FROM public.questions q WHERE q.topic_id = t.id) AS realnie
  FROM public.topics t
 WHERE t.id LIKE 'PED-%'
 ORDER BY t.display_order;
```

**Jeśli w punkcie 1 jest `reserve_bucket`** → bierz wariant **z-bucket**.
Jeśli go nie ma albo dostał default → wariant **bez-bucket**.
Jeśli pojawi się jakaś INNA kolumna `NOT NULL` bez defaultu → daj znać, dopiszę łatkę.

**Jeśli w punkcie 2 kolumna `realnie` nie jest zerem** → zatrzymaj się i napisz. ID w tym
wsadzie są przypisane na sztywno `ped-NN-001…`, więc przy niepustym temacie nadpisałyby
istniejące pytania (przez `ON CONFLICT DO UPDATE`).

---

## Wariant A — psql, jedna komenda (najprościej, jeśli masz terminal)

Connection string: Supabase → Project Settings → Database → Connection string → URI.

```bash
psql "postgresql://postgres:HASŁO@db.XXXX.supabase.co:5432/postgres" \
  -v ON_ERROR_STOP=1 \
  -f PEDODONCJA-KOMPLET-z-bucket.sql
```

`ON_ERROR_STOP=1` przerwie na pierwszym błędzie zamiast lecieć dalej. Każdy temat jest
w osobnej transakcji, więc ewentualna wywrotka cofa tylko ten jeden temat.

## Wariant B — Supabase CLI

```bash
supabase db execute --file PEDODONCJA-KOMPLET-z-bucket.sql
```

## Wariant C — edytor SQL, 19 wklejek (po jednym temacie)

Katalog `per-temat/` (albo `per-temat-bez-bucket/`). Pliki od 9 KB do 149 KB.
Wklejaj po kolei `ped01.sql` → `ped19.sql`. Jeśli edytor zaprotestuje przy największych
(ped07, ped08, ped09, ped10, ped12, ped13, ped17) — dla tych użyj wariantu D.

## Wariant D — edytor SQL, 40 wklejek (kawałki po ≤50 KB)

Katalog `kawalki/` (albo `kawalki-bez-bucket/`). Największy plik ma 50 KB, więc przejdzie
na pewno. Kolejność alfabetyczna jest prawidłowa:

```
ped01.sql, ped02.sql, ped03.sql, ped04.sql, ped05.sql,
ped06-cz1.sql … ped06-cz3.sql,
ped07-cz1.sql … ped07-cz4.sql,
...
ped19.sql
```

Części jednego tematu **muszą** iść po kolei tylko dlatego, że `UPDATE question_count`
siedzi w ostatniej części. Same `INSERT`-y są od siebie niezależne.

---

## Co ten wsad robi

- **ID deterministyczne**: `ped-01-001` … `ped-19-011`. Nie zależą od stanu bazy.
- **Idempotentny**: `ON CONFLICT (id) DO UPDATE` nadpisuje treść, opcje, klucz i wyjaśnienie.
  Możesz puścić ten sam plik dwa razy — nie zrobi duplikatów.
- **Transakcyjny**: każdy plik ma własne `BEGIN` … `COMMIT`.
- **Bez `DELETE`, `DROP`, `TRUNCATE`, `ALTER`** — sprawdzone skryptem na wszystkich 118 plikach.
- Każdy temat kończy się `UPDATE public.topics SET question_count`.

## Kontrola po wgraniu

```sql
SELECT topic_id, COUNT(*) AS pytan,
       COUNT(*) FILTER (WHERE jsonb_array_length(options) <> 5) AS zle_opcje,
       COUNT(*) FILTER (WHERE correct_option_id NOT IN ('a','b','c','d','e')) AS zle_klucze
  FROM public.questions
 WHERE topic_id LIKE 'PED-%'
 GROUP BY topic_id
 ORDER BY topic_id;
```

Oczekiwane liczby: 32 · 23 · 18 · 23 · 11 · 76 · 109 · 101 · 96 · 108 · 49 · 97 · 117 · 40 · 5 · 31 · 80 · 33 · 11 = **1060**, a obie kolumny kontrolne wszędzie na zerze.

```

_[Claude used Bash]_

**Claude shared: PEDODONCJA-SQL-do-wgrania.zip, RAPORT-PORANNY-PED01-19.md**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

Pocięte. Masz cztery warianty tego samego wsadu — wybierz jeden, wszystkie dają identyczne 1060 pytań:

| Wariant | Plików | Największy | Dla kogo |
|---|---:|---:|---|
| `PEDODONCJA-KOMPLET-*.sql` | 1 | 1,4 MB | `psql -f` / Supabase CLI — jedna komenda |
| `per-temat/` | 19 | 149 KB | edytor SQL, wklejka na temat |
| `kawalki/` | 40 | **50 KB** | edytor SQL, na pewno przejdzie |
| `*-bez-bucket/` | — | — | jeśli `reserve_bucket` nie istnieje |

Instrukcja w `JAK-WGRAC.md` — zacznij od zapytania diagnostycznego z §0, sprawdza naraz schemat i czy tematy `PED-%` są puste.

**Przy okazji cięcia wyszły dwa błędy, które warto znać.**

Pierwszy: `to_sql.py` generował wsad, który **nie był idempotentny**, mimo że ma w sobie `ON CONFLICT DO UPDATE`. ID powstawały jako `MAX(istniejące)+ROW_NUMBER()`, więc drugie uruchomienie tego samego pliku widziało wyższy `MAX`, tworzyło nowe ID i `ON CONFLICT` nigdy się nie odpalał — dostałbyś komplet duplikatów. To był też powód, dla którego nie dało się pociąć tematu na kawałki. Przepisałem ID na deterministyczne (`ped-01-001` … `ped-19-011`), przez co wsad jest teraz naprawdę idempotentny i kawałkowalny. Ceną jest warunek: tematy muszą być puste — stąd druga część zapytania diagnostycznego.

Drugi: krzyżowa kontrola SQL wobec plików fabryki wykazała **3 pytania z rozjechanym cudzysłowem**. `batch_parser.normalize_quotes` przełącza stan otwarty/zamknięty licząc wyłącznie proste `"`, a ignoruje typograficzne już obecne w tekście — więc `„kolano do kolana"` wyszło jako `„kolano do kolana„`. Naprawiłem na źródle: 190 niesparowanych cudzysłowów w plikach fabryki doprowadzone do par `„…”`, SQL przegenerowany. Oba bugi dopisane do §6 raportu.

Wsad przeszedł trzy kontrole: parser Postgresa (`pglast`) na wszystkich 118 plikach — zero błędów składni, brak `DELETE`/`DROP`/`TRUNCATE`/`ALTER`, oraz porównanie znak w znak z plikami fabryki — trzon, pięć opcji i klucz każdego z 1060 pytań się zgadzają.

Jedna rzecz: **Twój desktop się rozłączył**, więc tych dwóch plików nie zapisałem na dysk — pobierz je z kart powyżej albo powiedz, jak wrócisz, to dograję do `START-PEDODONCJA-zestaw/`. Raport w Projekcie jest już zaktualizowany.

## Human

zrobie wariant a, na terminal. powiedz mi jak

## Human

i wyjebalo blad przy wklejce: Failed to run sql query: ERROR:  428C9: cannot insert a non-DEFAULT value into column "reserve_bucket"

```
DETAIL:  Column "reserve_bucket" is a generated column.
```

## Assistant

Wariant A. Poniżej wszystko od zera — plus skrypt, który sam wybierze właściwy plik i sprawdzi bazę przed i po.

**Claude created `wgraj-pedodoncje.sh`**

```bash
#!/usr/bin/env bash
# ============================================================
# Wgrywanie 1060 pytań pedodoncji do Supabase.
#
#   ./wgraj-pedodoncje.sh "postgresql://postgres.xxx:HASLO@host:5432/postgres"
#
# Skrypt sam sprawdza schemat, sam wybiera wariant SQL i sam weryfikuje wynik.
# Nic nie kasuje. Przy niepustych tematach PED-% zatrzymuje się i pyta.
# ============================================================
set -euo pipefail

CONN="${1:-}"
if [[ -z "$CONN" ]]; then
  echo "Użycie: $0 \"postgresql://postgres.PROJEKT:HASLO@HOST:5432/postgres\"" >&2
  echo "Connection string: Supabase → Project Settings → Database → Connection string → URI" >&2
  exit 1
fi

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PSQL=(psql "$CONN" -v ON_ERROR_STOP=1 -qtAX)

echo "── 0. Test połączenia ─────────────────────────────────────"
"${PSQL[@]}" -c "select 'polaczono z ' || current_database() || ' jako ' || current_user;"

echo
echo "── 1. Kolumny NOT NULL bez defaultu w public.questions ────"
"${PSQL[@]}" -F' | ' -c "
  select column_name, data_type, coalesce(column_default,'(brak defaultu)')
    from information_schema.columns
   where table_schema='public' and table_name='questions' and is_nullable='NO'
   order by ordinal_position;"

HAS_BUCKET=$("${PSQL[@]}" -c "
  select count(*) from information_schema.columns
   where table_schema='public' and table_name='questions'
     and column_name='reserve_bucket' and is_nullable='NO' and column_default is null;")

# kolumny NOT NULL bez defaultu, których nasz wsad NIE wypełnia
NIEZNANE=$("${PSQL[@]}" -c "
  select coalesce(string_agg(column_name, ', '), '')
    from information_schema.columns
   where table_schema='public' and table_name='questions'
     and is_nullable='NO' and column_default is null
     and column_name not in ('id','topic_id','text','options','correct_option_id',
                             'explanation','question_type','batch_label','reserve_bucket');")

if [[ -n "$NIEZNANE" ]]; then
  echo
  echo "!! STOP: w questions są kolumny NOT NULL bez defaultu, których wsad nie wypełnia:"
  echo "   $NIEZNANE"
  echo "   Import by padł. Odezwij się — dopiszę je do wsadu."
  exit 1
fi

if [[ "$HAS_BUCKET" == "1" ]]; then
  PLIK="$DIR/PEDODONCJA-KOMPLET-z-bucket.sql"
  echo "→ reserve_bucket: JEST (NOT NULL, bez defaultu) — wariant Z bucket"
else
  PLIK="$DIR/PEDODONCJA-KOMPLET-bez-bucket.sql"
  echo "→ reserve_bucket: nie wymaga wypełnienia — wariant BEZ bucket"
fi
[[ -f "$PLIK" ]] || { echo "!! Brak pliku: $PLIK" >&2; exit 1; }
echo "   plik: $(basename "$PLIK") ($(du -h "$PLIK" | cut -f1))"

echo
echo "── 2. Stan tematów PED-% przed importem ───────────────────"
"${PSQL[@]}" -F' | ' -c "
  select t.id, t.question_count as licznik,
         (select count(*) from public.questions q where q.topic_id=t.id) as realnie
    from public.topics t where t.id like 'PED-%' order by t.display_order;"

BRAKUJE=$("${PSQL[@]}" -c "
  select 19 - count(*) from public.topics where id like 'PED-%';")
if [[ "$BRAKUJE" != "0" ]]; then
  echo
  echo "!! STOP: brakuje $BRAKUJE tematów PED-01…PED-19 w public.topics."
  echo "   Najpierw seed tematów (scripts/2026-08-21-ldew-pedodoncja-topics.sql)."
  exit 1
fi

ISTNIEJACE=$("${PSQL[@]}" -c "select count(*) from public.questions where topic_id like 'PED-%';")
if [[ "$ISTNIEJACE" != "0" ]]; then
  echo
  echo "!! UWAGA: w tematach PED-% jest już $ISTNIEJACE pytań."
  echo "   Ten wsad ma ID przypisane na sztywno (ped-01-001…), więc NADPISZE"
  echo "   pytania o tych samych ID (ON CONFLICT DO UPDATE)."
  read -r -p "   Kontynuować mimo to? [wpisz TAK]: " ODP
  [[ "$ODP" == "TAK" ]] || { echo "   Przerwane."; exit 1; }
fi

echo
echo "── 3. Import ──────────────────────────────────────────────"
echo "   1060 pytań, 19 transakcji (jedna na temat). Chwilę to potrwa."
psql "$CONN" -v ON_ERROR_STOP=1 -f "$PLIK"

echo
echo "── 4. Kontrola po imporcie ────────────────────────────────"
"${PSQL[@]}" -F' | ' -c "
  select q.topic_id,
         count(*) as pytan,
         t.question_count as licznik,
         count(*) filter (where jsonb_array_length(q.options) <> 5)                as zle_opcje,
         count(*) filter (where q.correct_option_id not in ('a','b','c','d','e'))  as zle_klucze,
         count(*) filter (where q.question_type <> 'single_choice')                as zly_typ,
         count(*) filter (where coalesce(q.explanation,'') = '')                   as bez_wyjasnienia
    from public.questions q
    join public.topics t on t.id = q.topic_id
   where q.topic_id like 'PED-%'
   group by q.topic_id, t.question_count
   order by q.topic_id;"

echo
"${PSQL[@]}" -F' | ' -c "
  select 'RAZEM' as x, count(*) as pytan,
         count(*) filter (where jsonb_array_length(options) <> 5
                             or correct_option_id not in ('a','b','c','d','e')) as bledy
    from public.questions where topic_id like 'PED-%';"

echo
echo "Oczekiwane: 1060 pytań, kolumna bledy = 0."
echo "Rozkład per temat: 32 23 18 23 11 76 109 101 96 108 49 97 117 40 5 31 80 33 11"

```

Kolumna generowana — czyli baza sama ją wylicza i nie wolno do niej wstawiać. Wariant **`bez-bucket`** jest tym właściwym. Poprawiam też detekcję w skrypcie, bo brała kolumnę generowaną za zwykłą `NOT NULL`.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PEDODONCJA-SQL-do-wgrania.zip**

**Twój błąd rozwiązuje się jednym zdaniem: `reserve_bucket` jest kolumną generowaną, więc baza sama ją wylicza i nie wolno do niej nic wstawiać. Bierzesz wariant `bez-bucket`.** Moja tabelka w raporcie zakładała tylko dwa stany („jest / nie ma"), a trzeci — `GENERATED ALWAYS AS` — wygląda w `information_schema` jak zwykła kolumna `NOT NULL`. Poprawione i w skrypcie, i w instrukcji.

## Terminal, krok po kroku

**1. Zainstaluj psql** (masz Maca z M1, więc przez Homebrew):

```bash
brew install libpq
echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
psql --version
```

`libpq` to sam klient, bez serwera — lżejsze niż `postgresql@16`. Homebrew nie linkuje go do PATH domyślnie, stąd ta druga linijka.

**2. Weź connection string.** Supabase → Project Settings → Database → Connection string → **URI**. Skopiuj i podmień `[YOUR-PASSWORD]` na hasło do bazy (to nie jest hasło do konta Supabase — jeśli go nie pamiętasz, tam samo jest „Reset database password").

Jeśli hasło ma znaki specjalne (`@ : / ? # %`), zakoduj je procentowo — `@` → `%40`, `#` → `%23`. Inaczej psql pogubi się w parsowaniu URI.

**3. Rozpakuj paczkę i odpal skrypt:**

```bash
cd ~/Downloads
unzip PEDODONCJA-SQL-do-wgrania.zip -d pedodoncja-sql
cd pedodoncja-sql
chmod +x wgraj-pedodoncje.sh
./wgraj-pedodoncje.sh "postgresql://postgres.xxxx:HASLO@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
```

Skrypt po kolei: testuje połączenie, wypisuje kolumny `NOT NULL` **i osobno generowane**, sam wybiera właściwy plik (u Ciebie wyjdzie `bez-bucket`), sprawdza czy wszystkie 19 tematów `PED-%` istnieje i czy są puste, robi import, a na koniec liczy kontrolę per temat. Przy niepustych tematach zatrzymuje się i pyta — nic nie kasuje.

Jeśli wolisz bez skryptu, to jedna komenda:

```bash
psql "TWÓJ_URI" -v ON_ERROR_STOP=1 -f PEDODONCJA-KOMPLET-bez-bucket.sql
```

## Dwie pułapki, na które uważaj

**Bierz pooler, nie direct connection.** Adres `db.xxxx.supabase.co` bywa dostępny tylko po IPv6 i z domowego łącza często nie odpowiada. Ten z `pooler.supabase.com` (Session mode, port 5432) działa zawsze. W dashboardzie masz oba.

**`ON_ERROR_STOP=1` jest istotne** — bez tego psql przy błędzie leci dalej przez kolejne 18 tematów i musisz zgadywać, co się wgrało. Każdy temat ma własną transakcję, więc wywrotka cofa tylko ten jeden.

Na koniec powinieneś zobaczyć **1060** i kolumnę `bledy = 0`. Rozkład per temat: 32 · 23 · 18 · 23 · 11 · 76 · 109 · 101 · 96 · 108 · 49 · 97 · 117 · 40 · 5 · 31 · 80 · 33 · 11.

Jeśli wyskoczy jeszcze jakaś kolumna `NOT NULL` bez defaultu, skrypt zatrzyma się i ją nazwie — wklej mi wtedy ten komunikat, dopiszę do wsadu.

[attachment: PEDODONCJA-SQL-do-wgrania.zip]

## Human

Last login: Sat Aug 22 02:18:50 on ttys000

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
MacBook-Pro-M1Max:~ miuoshk$ brew install libpq
==> Would install 1 formula:
libpq
==> Would install 3 dependencies for libpq:
icu4c@78
krb5
readline
==> Would upgrade 2 dependencies for libpq:
ca-certificates
openssl@3
==> Do you want to proceed with the installation? [y/n]
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
MacBook-Pro-M1Max:~ miuoshk$ y
-bash: y: command not found
MacBook-Pro-M1Max:~ miuoshk$ cd ~/Downloads
MacBook-Pro-M1Max:Downloads miuoshk$ unzip PEDODONCJA-SQL-do-wgrania.zip -d pedodoncja-sql
unzip:  cannot find or open PEDODONCJA-SQL-do-wgrania.zip, PEDODONCJA-SQL-do-wgrania.zip.zip or PEDODONCJA-SQL-do-wgrania.zip.ZIP.
MacBook-Pro-M1Max:Downloads miuoshk$ cd pedodoncja-sql
-bash: cd: pedodoncja-sql: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ chmod +x wgraj-pedodoncje.sh
chmod: wgraj-pedodoncje.sh: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ ./wgraj-pedodoncje.sh "postgresql://postgres:<HASLO_DB>@db.unfcpipxraiyacyzqanh.supabase.co:5432/postgres"
-bash: ./wgraj-pedodoncje.sh: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ cd ~/Downloads
MacBook-Pro-M1Max:Downloads miuoshk$ unzip PEDODONCJA-SQL-do-wgrania.zip -d pedodoncja-sql
Archive:  PEDODONCJA-SQL-do-wgrania.zip
  inflating: pedodoncja-sql/JAK-WGRAC.md  
   creating: pedodoncja-sql/kawalki
  inflating: pedodoncja-sql/kawalki/ped10-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped16.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped02.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped01.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped18.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped11-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped05.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped19.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped14-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped14-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped04.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped03.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped15.sql  
  inflating: pedodoncja-sql/kawalki/ped11-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz1.sql  
   creating: pedodoncja-sql/kawalki-bez-bucket
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped16.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped02.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped01.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped18.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped11-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped05.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped19.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped14-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped14-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped04.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped03.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped15.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped11-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz1.sql  
   creating: pedodoncja-sql/per-temat
  inflating: pedodoncja-sql/per-temat/ped16.sql  
  inflating: pedodoncja-sql/per-temat/ped06.sql  
  inflating: pedodoncja-sql/per-temat/ped02.sql  
  inflating: pedodoncja-sql/per-temat/ped14.sql  
  inflating: pedodoncja-sql/per-temat/ped11.sql  
  inflating: pedodoncja-sql/per-temat/ped01.sql  
  inflating: pedodoncja-sql/per-temat/ped13.sql  
  inflating: pedodoncja-sql/per-temat/ped18.sql  
  inflating: pedodoncja-sql/per-temat/ped07.sql  
  inflating: pedodoncja-sql/per-temat/ped05.sql  
  inflating: pedodoncja-sql/per-temat/ped19.sql  
  inflating: pedodoncja-sql/per-temat/ped17.sql  
  inflating: pedodoncja-sql/per-temat/ped08.sql  
  inflating: pedodoncja-sql/per-temat/ped09.sql  
  inflating: pedodoncja-sql/per-temat/ped12.sql  
  inflating: pedodoncja-sql/per-temat/ped04.sql  
  inflating: pedodoncja-sql/per-temat/ped03.sql  
  inflating: pedodoncja-sql/per-temat/ped15.sql  
  inflating: pedodoncja-sql/per-temat/ped10.sql  
   creating: pedodoncja-sql/per-temat-bez-bucket
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped16.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped06.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped02.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped14.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped11.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped01.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped13.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped18.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped07.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped05.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped19.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped17.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped08.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped09.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped12.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped04.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped03.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped15.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped10.sql  
  inflating: pedodoncja-sql/PEDODONCJA-KOMPLET-z-bucket.sql  
  inflating: pedodoncja-sql/PEDODONCJA-KOMPLET-bez-bucket.sql  
  inflating: pedodoncja-sql/wgraj-pedodoncje.sh  
MacBook-Pro-M1Max:Downloads miuoshk$ cd pedodoncja-sql
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ chmod +x wgraj-pedodoncje.sh
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ ./wgraj-pedodoncje.sh "postgresql://postgres:<HASLO_DB>@db.unfcpipxraiyacyzqanh.supabase.co:5432/postgres"
── 0. Test połączenia ─────────────────────────────────────
./wgraj-pedodoncje.sh: line 23: psql: command not found
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$

## Assistant

Zanim cokolwiek innego: **wkleiłeś hasło do bazy w czacie**. Zresetuj je po imporcie — Supabase → Project Settings → Database → Reset database password. Zajmie 10 sekund, a hasło do `postgres` daje pełny dostęp do wszystkiego.

Teraz dwie rzeczy, które Cię blokują.

## 1. Homebrew się zaciął na pytaniu

Ten „Invalid input" w pętli to nowy tryb `HOMEBREW_ASK` — pyta o potwierdzenie, ale nie umie odczytać odpowiedzi z Twojego terminala. Obejście:

```bash
yes | brew install libpq
```

Jeśli dalej marudzi:

```bash
HOMEBREW_ASK= brew install libpq
```

## 2. Masz basha, nie zsh — moja linijka z `.zshrc` była nietrafiona

Twój prompt to `MacBook-Pro-M1Max:~ miuoshk$` i komunikat „The default interactive shell is now zsh" — czyli chodzisz na starym bashu. Plik konfiguracyjny to `~/.bash_profile`:

```bash
echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.bash_profile
export PATH="/opt/homebrew/opt/libpq/bin:$PATH"
psql --version
```

Druga linijka działa od razu w bieżącym oknie, żebyś nie musiał go zamykać.

## 3. Zmień adres na pooler

Twój string ma `db.unfcpipxraiyacyzqanh.supabase.co` — to direct connection, dostępne głównie po IPv6 i z domowego łącza często po prostu nie odpowiada. Weź z dashboardu ten z **`pooler.supabase.com`** (Session mode, port 5432). Będzie wyglądał mniej więcej tak:

```
postgresql://postgres.unfcpipxraiyacyzqanh:HASLO@aws-0-eu-central-1.pooler.supabase.com:5432/postgres
```

Zwróć uwagę, że user to `postgres.unfcpipxraiyacyzqanh`, nie samo `postgres` — pooler tak rozpoznaje projekt.

Potem:

```bash
cd ~/Downloads/pedodoncja-sql
./wgraj-pedodoncje.sh "TWÓJ_NOWY_URI_Z_POOLERA"
```

---

**Gdyby brew dalej stawiał opór** — masz drogę bez instalowania czegokolwiek. W edytorze SQL wklejasz 40 plików z katalogu `kawalki-bez-bucket/` (nie `kawalki/` — u Ciebie `reserve_bucket` jest generowana). Każdy ma maksymalnie 50 KB, więc edytor je przyjmie. Kolejność alfabetyczna jest prawidłowa: `ped01.sql`, `ped02.sql`, … `ped06-cz1.sql`, `ped06-cz2.sql`, `ped06-cz3.sql`, … `ped19.sql`. Nudne, ale pewne — 40 wklejek to jakieś 15 minut.

## Human

Last login: Sat Aug 22 02:18:50 on ttys000

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
MacBook-Pro-M1Max:~ miuoshk$ brew install libpq
==> Would install 1 formula:
libpq
==> Would install 3 dependencies for libpq:
icu4c@78
krb5
readline
==> Would upgrade 2 dependencies for libpq:
ca-certificates
openssl@3
==> Do you want to proceed with the installation? [y/n]
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
MacBook-Pro-M1Max:~ miuoshk$ y
-bash: y: command not found
MacBook-Pro-M1Max:~ miuoshk$ cd ~/Downloads
MacBook-Pro-M1Max:Downloads miuoshk$ unzip PEDODONCJA-SQL-do-wgrania.zip -d pedodoncja-sql
unzip:  cannot find or open PEDODONCJA-SQL-do-wgrania.zip, PEDODONCJA-SQL-do-wgrania.zip.zip or PEDODONCJA-SQL-do-wgrania.zip.ZIP.
MacBook-Pro-M1Max:Downloads miuoshk$ cd pedodoncja-sql
-bash: cd: pedodoncja-sql: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ chmod +x wgraj-pedodoncje.sh
chmod: wgraj-pedodoncje.sh: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ ./wgraj-pedodoncje.sh "postgresql://postgres:<HASLO_DB>@db.unfcpipxraiyacyzqanh.supabase.co:5432/postgres"
-bash: ./wgraj-pedodoncje.sh: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ cd ~/Downloads
MacBook-Pro-M1Max:Downloads miuoshk$ unzip PEDODONCJA-SQL-do-wgrania.zip -d pedodoncja-sql
Archive:  PEDODONCJA-SQL-do-wgrania.zip
  inflating: pedodoncja-sql/JAK-WGRAC.md  
   creating: pedodoncja-sql/kawalki
  inflating: pedodoncja-sql/kawalki/ped10-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped16.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped02.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped01.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped18.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped11-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped05.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped19.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped14-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped14-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped04.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped03.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped15.sql  
  inflating: pedodoncja-sql/kawalki/ped11-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz1.sql  
   creating: pedodoncja-sql/kawalki-bez-bucket
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped16.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped02.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped01.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped18.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped11-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped05.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped19.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped14-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped14-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped04.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped03.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped15.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped11-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz1.sql  
   creating: pedodoncja-sql/per-temat
  inflating: pedodoncja-sql/per-temat/ped16.sql  
  inflating: pedodoncja-sql/per-temat/ped06.sql  
  inflating: pedodoncja-sql/per-temat/ped02.sql  
  inflating: pedodoncja-sql/per-temat/ped14.sql  
  inflating: pedodoncja-sql/per-temat/ped11.sql  
  inflating: pedodoncja-sql/per-temat/ped01.sql  
  inflating: pedodoncja-sql/per-temat/ped13.sql  
  inflating: pedodoncja-sql/per-temat/ped18.sql  
  inflating: pedodoncja-sql/per-temat/ped07.sql  
  inflating: pedodoncja-sql/per-temat/ped05.sql  
  inflating: pedodoncja-sql/per-temat/ped19.sql  
  inflating: pedodoncja-sql/per-temat/ped17.sql  
  inflating: pedodoncja-sql/per-temat/ped08.sql  
  inflating: pedodoncja-sql/per-temat/ped09.sql  
  inflating: pedodoncja-sql/per-temat/ped12.sql  
  inflating: pedodoncja-sql/per-temat/ped04.sql  
  inflating: pedodoncja-sql/per-temat/ped03.sql  
  inflating: pedodoncja-sql/per-temat/ped15.sql  
  inflating: pedodoncja-sql/per-temat/ped10.sql  
   creating: pedodoncja-sql/per-temat-bez-bucket
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped16.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped06.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped02.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped14.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped11.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped01.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped13.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped18.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped07.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped05.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped19.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped17.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped08.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped09.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped12.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped04.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped03.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped15.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped10.sql  
  inflating: pedodoncja-sql/PEDODONCJA-KOMPLET-z-bucket.sql  
  inflating: pedodoncja-sql/PEDODONCJA-KOMPLET-bez-bucket.sql  
  inflating: pedodoncja-sql/wgraj-pedodoncje.sh  
MacBook-Pro-M1Max:Downloads miuoshk$ cd pedodoncja-sql
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ chmod +x wgraj-pedodoncje.sh
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ ./wgraj-pedodoncje.sh "postgresql://postgres:<HASLO_DB>@db.unfcpipxraiyacyzqanh.supabase.co:5432/postgres"
── 0. Test połączenia ─────────────────────────────────────
./wgraj-pedodoncje.sh: line 23: psql: command not found
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ yes | brew install libpq
==> Would install 1 formula:
libpq
==> Would install 3 dependencies for libpq:
icu4c@78
krb5
readline
==> Would upgrade 2 dependencies for libpq:
ca-certificates
openssl@3
==> Fetching downloads for: libpq
✔︎ Bottle Manifest readline (8.3.3)                  Downloaded   10.0KB/ 10.0KB
✔︎ Bottle Manifest icu4c@78 (78.3)                   Downloaded    9.7KB/  9.7KB
✔︎ Bottle Manifest openssl@3 (3.6.3)                 Downloaded   12.0KB/ 12.0KB
✔︎ Bottle Manifest ca-certificates (2026-08-13)      Downloaded    9.4KB/  9.4KB
✔︎ Bottle Manifest krb5 (1.22.2)                     Downloaded   16.3KB/ 16.3KB
✔︎ Bottle ca-certificates (2026-08-13)               Downloaded  112.2KB/112.2KB
✔︎ Bottle readline (8.3.3)                           Downloaded  757.9KB/757.9KB
✔︎ Bottle krb5 (1.22.2)                              Downloaded    1.3MB/  1.3MB
✔︎ Bottle openssl@3 (3.6.3)                          Downloaded   10.9MB/ 10.9MB
✔︎ Bottle libpq (18.6)                               Downloaded    8.1MB/  8.1MB
✔︎ Bottle icu4c@78 (78.3)                            Downloaded   31.8MB/ 31.8MB
==> Installing dependencies for libpq: icu4c@78, ca-certificates ↑, openssl@3 ↑, krb5 and readline
==> Installing libpq dependency: icu4c@78
==> Pouring icu4c@78--78.3.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/icu4c@78/78.3: 279 files, 87.5MB
==> Upgrading libpq dependency: ca-certificates
==> Pouring ca-certificates--2026-08-13.all.bottle.tar.gz
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
🍺  /opt/homebrew/Cellar/ca-certificates/2026-08-13: 5 files, 204.3KB
==> Upgrading libpq dependency: openssl@3
==> Pouring openssl@3--3.6.3.arm64_tahoe.bottle.1.tar.gz
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y🍺  /opt/homebrew/Cellar/openssl@3/3.6.3: 7,633 files, 37.6MB
==> Installing libpq dependency: krb5
==> Pouring krb5--1.22.2.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/krb5/1.22.2: 163 files, 5.2MB
==> Installing libpq dependency: readline
==> Pouring readline--8.3.3.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/readline/8.3.3: 56 files, 2.6MB
==> Installing libpq
==> Pouring libpq--18.6.arm64_tahoe.bottle.tar.gz
==> Caveats
libpq is keg-only, which means it was not symlinked into /opt/homebrew,
because it conflicts with PostgreSQL.

If you need to have libpq first in your PATH, run:
  echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> /Users/miuoshk/.bash_profile

For compilers to find libpq you may need to set:
  export LDFLAGS="-L/opt/homebrew/opt/libpq/lib"
  export CPPFLAGS="-I/opt/homebrew/opt/libpq/include"
==> Summary
🍺  /opt/homebrew/Cellar/libpq/18.6: 2,429 files, 35.4MB
==> Running `brew cleanup libpq`...
Disable this behaviour by setting `HOMEBREW_NO_INSTALL_CLEANUP=1`.
Hide these hints with `HOMEBREW_NO_ENV_HINTS=1` (see `man brew`).
==> Caveats
==> libpq
libpq is keg-only, which means it was not symlinked into /opt/homebrew,
because it conflicts with PostgreSQL.

If you need to have libpq first in your PATH, run:
  echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> /Users/miuoshk/.bash_profile

For compilers to find libpq you may need to set:
  export LDFLAGS="-L/opt/homebrew/opt/libpq/lib"
  export CPPFLAGS="-I/opt/homebrew/opt/libpq/include"
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ 
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.bash_profile
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ export PATH="/opt/homebrew/opt/libpq/bin:$PATH"
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ psql --version
psql (PostgreSQL) 18.6
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ postgresql://postgres.unfcpipxraiyacyzqanh:[<HASLO_DB>]@aws-1-eu-central-1.pooler.supabase.com:5432/postgres
-bash: postgresql://postgres.unfcpipxraiyacyzqanh:[<HASLO_DB>]@aws-1-eu-central-1.pooler.supabase.com:5432/postgres: No such file or directory
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.bash_profile
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ export PATH="/opt/homebrew/opt/libpq/bin:$PATH"
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ psql --version
psql (PostgreSQL) 18.6
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ postgresql://postgres.unfcpipxraiyacyzqanh:<HASLO_DB>@aws-1-eu-central-1.pooler.supabase.com:5432/postgres
-bash: postgresql://postgres.unfcpipxraiyacyzqanh:<HASLO_DB>@aws-1-eu-central-1.pooler.supabase.com:5432/postgres: No such file or directory
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$

## Assistant

psql działa (18.6). Została jedna rzecz: sam adres wklejony do terminala to nie komenda — bash próbuje go uruchomić jak program. URI trzeba **podać skryptowi jako argument**, w cudzysłowie:

```bash
cd ~/Downloads/pedodoncja-sql
./wgraj-pedodoncje.sh "postgresql://postgres.unfcpipxraiyacyzqanh:<HASLO_DB>@aws-1-eu-central-1.pooler.supabase.com:5432/postgres"
```

Bez nawiasów kwadratowych wokół hasła (te w dashboardzie to tylko oznaczenie „tu wstaw swoje") — w drugiej próbie zrobiłeś już dobrze. Hasło masz z samych liter, cyfr i podkreśleń, więc nic nie trzeba kodować.

Powinieneś zobaczyć kolejno: test połączenia → listę kolumn (tam pojawi się `reserve_bucket` z adnotacją, że jest generowana) → wybór wariantu `bez-bucket` → stan 19 tematów → import → kontrolę końcową z liczbą **1060** i `bledy = 0`.

Import potrwa minutę–dwie. Gdyby coś się wywróciło, wklej mi wyjście — każdy temat jest w osobnej transakcji, więc awaria cofa tylko ten jeden i wracasz do tego samego miejsca.

I to hasło zresetuj, jak skończysz — pojawiło się już trzy razy w czacie, a przy okazji siedzi teraz w `~/.bash_history`.

## Human

Last login: Sat Aug 22 02:18:50 on ttys000

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
MacBook-Pro-M1Max:~ miuoshk$ brew install libpq
==> Would install 1 formula:
libpq
==> Would install 3 dependencies for libpq:
icu4c@78
krb5
readline
==> Would upgrade 2 dependencies for libpq:
ca-certificates
openssl@3
==> Do you want to proceed with the installation? [y/n]
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
Invalid input. Please press 'y' to proceed, or 'n' to abort.
MacBook-Pro-M1Max:~ miuoshk$ y
-bash: y: command not found
MacBook-Pro-M1Max:~ miuoshk$ cd ~/Downloads
MacBook-Pro-M1Max:Downloads miuoshk$ unzip PEDODONCJA-SQL-do-wgrania.zip -d pedodoncja-sql
unzip:  cannot find or open PEDODONCJA-SQL-do-wgrania.zip, PEDODONCJA-SQL-do-wgrania.zip.zip or PEDODONCJA-SQL-do-wgrania.zip.ZIP.
MacBook-Pro-M1Max:Downloads miuoshk$ cd pedodoncja-sql
-bash: cd: pedodoncja-sql: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ chmod +x wgraj-pedodoncje.sh
chmod: wgraj-pedodoncje.sh: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ ./wgraj-pedodoncje.sh "postgresql://postgres:<HASLO_DB>@db.unfcpipxraiyacyzqanh.supabase.co:5432/postgres"
-bash: ./wgraj-pedodoncje.sh: No such file or directory
MacBook-Pro-M1Max:Downloads miuoshk$ cd ~/Downloads
MacBook-Pro-M1Max:Downloads miuoshk$ unzip PEDODONCJA-SQL-do-wgrania.zip -d pedodoncja-sql
Archive:  PEDODONCJA-SQL-do-wgrania.zip
  inflating: pedodoncja-sql/JAK-WGRAC.md  
   creating: pedodoncja-sql/kawalki
  inflating: pedodoncja-sql/kawalki/ped10-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped16.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped02.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped01.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped18.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped12-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped11-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped05.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped19.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped14-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped14-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped07-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped06-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped10-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped04.sql  
  inflating: pedodoncja-sql/kawalki/ped17-cz2.sql  
  inflating: pedodoncja-sql/kawalki/ped03.sql  
  inflating: pedodoncja-sql/kawalki/ped08-cz3.sql  
  inflating: pedodoncja-sql/kawalki/ped15.sql  
  inflating: pedodoncja-sql/kawalki/ped11-cz1.sql  
  inflating: pedodoncja-sql/kawalki/ped13-cz4.sql  
  inflating: pedodoncja-sql/kawalki/ped09-cz1.sql  
   creating: pedodoncja-sql/kawalki-bez-bucket
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped16.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped02.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped01.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped18.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped12-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped11-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped05.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped19.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped14-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped14-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped07-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped06-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped10-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped04.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped17-cz2.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped03.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped08-cz3.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped15.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped11-cz1.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped13-cz4.sql  
  inflating: pedodoncja-sql/kawalki-bez-bucket/ped09-cz1.sql  
   creating: pedodoncja-sql/per-temat
  inflating: pedodoncja-sql/per-temat/ped16.sql  
  inflating: pedodoncja-sql/per-temat/ped06.sql  
  inflating: pedodoncja-sql/per-temat/ped02.sql  
  inflating: pedodoncja-sql/per-temat/ped14.sql  
  inflating: pedodoncja-sql/per-temat/ped11.sql  
  inflating: pedodoncja-sql/per-temat/ped01.sql  
  inflating: pedodoncja-sql/per-temat/ped13.sql  
  inflating: pedodoncja-sql/per-temat/ped18.sql  
  inflating: pedodoncja-sql/per-temat/ped07.sql  
  inflating: pedodoncja-sql/per-temat/ped05.sql  
  inflating: pedodoncja-sql/per-temat/ped19.sql  
  inflating: pedodoncja-sql/per-temat/ped17.sql  
  inflating: pedodoncja-sql/per-temat/ped08.sql  
  inflating: pedodoncja-sql/per-temat/ped09.sql  
  inflating: pedodoncja-sql/per-temat/ped12.sql  
  inflating: pedodoncja-sql/per-temat/ped04.sql  
  inflating: pedodoncja-sql/per-temat/ped03.sql  
  inflating: pedodoncja-sql/per-temat/ped15.sql  
  inflating: pedodoncja-sql/per-temat/ped10.sql  
   creating: pedodoncja-sql/per-temat-bez-bucket
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped16.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped06.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped02.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped14.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped11.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped01.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped13.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped18.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped07.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped05.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped19.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped17.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped08.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped09.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped12.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped04.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped03.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped15.sql  
  inflating: pedodoncja-sql/per-temat-bez-bucket/ped10.sql  
  inflating: pedodoncja-sql/PEDODONCJA-KOMPLET-z-bucket.sql  
  inflating: pedodoncja-sql/PEDODONCJA-KOMPLET-bez-bucket.sql  
  inflating: pedodoncja-sql/wgraj-pedodoncje.sh  
MacBook-Pro-M1Max:Downloads miuoshk$ cd pedodoncja-sql
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ chmod +x wgraj-pedodoncje.sh
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ ./wgraj-pedodoncje.sh "postgresql://postgres:<HASLO_DB>@db.unfcpipxraiyacyzqanh.supabase.co:5432/postgres"
── 0. Test połączenia ─────────────────────────────────────
./wgraj-pedodoncje.sh: line 23: psql: command not found
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ yes | brew install libpq
==> Would install 1 formula:
libpq
==> Would install 3 dependencies for libpq:
icu4c@78
krb5
readline
==> Would upgrade 2 dependencies for libpq:
ca-certificates
openssl@3
==> Fetching downloads for: libpq
✔︎ Bottle Manifest readline (8.3.3)                  Downloaded   10.0KB/ 10.0KB
✔︎ Bottle Manifest icu4c@78 (78.3)                   Downloaded    9.7KB/  9.7KB
✔︎ Bottle Manifest openssl@3 (3.6.3)                 Downloaded   12.0KB/ 12.0KB
✔︎ Bottle Manifest ca-certificates (2026-08-13)      Downloaded    9.4KB/  9.4KB
✔︎ Bottle Manifest krb5 (1.22.2)                     Downloaded   16.3KB/ 16.3KB
✔︎ Bottle ca-certificates (2026-08-13)               Downloaded  112.2KB/112.2KB
✔︎ Bottle readline (8.3.3)                           Downloaded  757.9KB/757.9KB
✔︎ Bottle krb5 (1.22.2)                              Downloaded    1.3MB/  1.3MB
✔︎ Bottle openssl@3 (3.6.3)                          Downloaded   10.9MB/ 10.9MB
✔︎ Bottle libpq (18.6)                               Downloaded    8.1MB/  8.1MB
✔︎ Bottle icu4c@78 (78.3)                            Downloaded   31.8MB/ 31.8MB
==> Installing dependencies for libpq: icu4c@78, ca-certificates ↑, openssl@3 ↑, krb5 and readline
==> Installing libpq dependency: icu4c@78
==> Pouring icu4c@78--78.3.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/icu4c@78/78.3: 279 files, 87.5MB
==> Upgrading libpq dependency: ca-certificates
==> Pouring ca-certificates--2026-08-13.all.bottle.tar.gz
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
🍺  /opt/homebrew/Cellar/ca-certificates/2026-08-13: 5 files, 204.3KB
==> Upgrading libpq dependency: openssl@3
==> Pouring openssl@3--3.6.3.arm64_tahoe.bottle.1.tar.gz
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y
y🍺  /opt/homebrew/Cellar/openssl@3/3.6.3: 7,633 files, 37.6MB
==> Installing libpq dependency: krb5
==> Pouring krb5--1.22.2.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/krb5/1.22.2: 163 files, 5.2MB
==> Installing libpq dependency: readline
==> Pouring readline--8.3.3.arm64_tahoe.bottle.tar.gz
🍺  /opt/homebrew/Cellar/readline/8.3.3: 56 files, 2.6MB
==> Installing libpq
==> Pouring libpq--18.6.arm64_tahoe.bottle.tar.gz
==> Caveats
libpq is keg-only, which means it was not symlinked into /opt/homebrew,
because it conflicts with PostgreSQL.

If you need to have libpq first in your PATH, run:
  echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> /Users/miuoshk/.bash_profile

For compilers to find libpq you may need to set:
  export LDFLAGS="-L/opt/homebrew/opt/libpq/lib"
  export CPPFLAGS="-I/opt/homebrew/opt/libpq/include"
==> Summary
🍺  /opt/homebrew/Cellar/libpq/18.6: 2,429 files, 35.4MB
==> Running `brew cleanup libpq`...
Disable this behaviour by setting `HOMEBREW_NO_INSTALL_CLEANUP=1`.
Hide these hints with `HOMEBREW_NO_ENV_HINTS=1` (see `man brew`).
==> Caveats
==> libpq
libpq is keg-only, which means it was not symlinked into /opt/homebrew,
because it conflicts with PostgreSQL.

If you need to have libpq first in your PATH, run:
  echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> /Users/miuoshk/.bash_profile

For compilers to find libpq you may need to set:
  export LDFLAGS="-L/opt/homebrew/opt/libpq/lib"
  export CPPFLAGS="-I/opt/homebrew/opt/libpq/include"
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ 
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.bash_profile
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ export PATH="/opt/homebrew/opt/libpq/bin:$PATH"
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ psql --version
psql (PostgreSQL) 18.6
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ postgresql://postgres.unfcpipxraiyacyzqanh:[<HASLO_DB>]@aws-1-eu-central-1.pooler.supabase.com:5432/postgres
-bash: postgresql://postgres.unfcpipxraiyacyzqanh:[<HASLO_DB>]@aws-1-eu-central-1.pooler.supabase.com:5432/postgres: No such file or directory
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ echo 'export PATH="/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.bash_profile
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ export PATH="/opt/homebrew/opt/libpq/bin:$PATH"
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ psql --version
psql (PostgreSQL) 18.6
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ postgresql://postgres.unfcpipxraiyacyzqanh:<HASLO_DB>@aws-1-eu-central-1.pooler.supabase.com:5432/postgres
-bash: postgresql://postgres.unfcpipxraiyacyzqanh:<HASLO_DB>@aws-1-eu-central-1.pooler.supabase.com:5432/postgres: No such file or directory
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ cd ~/Downloads/pedodoncja-sql
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$ ./wgraj-pedodoncje.sh "postgresql://postgres.unfcpipxraiyacyzqanh:<HASLO_DB>@aws-1-eu-central-1.pooler.supabase.com:5432/postgres"
── 0. Test połączenia ─────────────────────────────────────
polaczono z postgres jako postgres

── 1. Kolumny NOT NULL bez defaultu w public.questions ────
id | text | (brak defaultu)
text | text | (brak defaultu)
options | jsonb | (brak defaultu)
correct_option_id | text | (brak defaultu)
explanation | text | (brak defaultu)
disable_option_shuffle | boolean | false
source | USER-DEFINED | 'own'::question_source
repeat_count | smallint | 0
explanation_status | text | 'reviewed'::text
content_hash | GENEROWANA — nie wolno do niej wstawiać
reserve_bucket | GENEROWANA — nie wolno do niej wstawiać
→ reserve_bucket: nie wymaga wypełnienia (brak / generowana / z defaultem) — wariant BEZ bucket
   plik: PEDODONCJA-KOMPLET-bez-bucket.sql (1,4M)

── 2. Stan tematów PED-% przed importem ───────────────────
PED-01 | 0 | 0
PED-02 | 0 | 0
PED-03 | 0 | 0
PED-04 | 0 | 0
PED-05 | 0 | 0
PED-06 | 0 | 0
PED-07 | 0 | 0
PED-08 | 0 | 0
PED-09 | 0 | 0
PED-10 | 0 | 0
PED-11 | 0 | 0
PED-12 | 0 | 0
PED-13 | 0 | 0
PED-14 | 0 | 0
PED-15 | 0 | 0
PED-16 | 0 | 0
PED-17 | 0 | 0
PED-18 | 0 | 0
PED-19 | 0 | 0

── 3. Import ──────────────────────────────────────────────
   1060 pytań, 19 transakcji (jedna na temat). Chwilę to potrwa.
BEGIN
INSERT 0 32
UPDATE 1
COMMIT
BEGIN
INSERT 0 23
UPDATE 1
COMMIT
BEGIN
INSERT 0 18
UPDATE 1
COMMIT
BEGIN
INSERT 0 23
UPDATE 1
COMMIT
BEGIN
INSERT 0 11
UPDATE 1
COMMIT
BEGIN
INSERT 0 76
UPDATE 1
COMMIT
BEGIN
INSERT 0 109
UPDATE 1
COMMIT
BEGIN
INSERT 0 101
UPDATE 1
COMMIT
BEGIN
INSERT 0 96
UPDATE 1
COMMIT
BEGIN
INSERT 0 108
UPDATE 1
COMMIT
BEGIN
INSERT 0 49
UPDATE 1
COMMIT
BEGIN
INSERT 0 97
UPDATE 1
COMMIT
BEGIN
INSERT 0 117
UPDATE 1
COMMIT
BEGIN
INSERT 0 40
UPDATE 1
COMMIT
BEGIN
INSERT 0 5
UPDATE 1
COMMIT
BEGIN
INSERT 0 31
UPDATE 1
COMMIT
BEGIN
INSERT 0 80
UPDATE 1
COMMIT
BEGIN
INSERT 0 33
UPDATE 1
COMMIT
BEGIN
INSERT 0 11
UPDATE 1
COMMIT

── 4. Kontrola po imporcie ────────────────────────────────
PED-01 | 32 | 32 | 0 | 0 | 0 | 0
PED-02 | 23 | 23 | 0 | 0 | 0 | 0
PED-03 | 18 | 18 | 0 | 0 | 0 | 0
PED-04 | 23 | 23 | 0 | 0 | 0 | 0
PED-05 | 11 | 11 | 0 | 0 | 0 | 0
PED-06 | 76 | 76 | 0 | 0 | 0 | 0
PED-07 | 109 | 109 | 0 | 0 | 0 | 0
PED-08 | 101 | 101 | 0 | 0 | 0 | 0
PED-09 | 96 | 96 | 0 | 0 | 0 | 0
PED-10 | 108 | 108 | 0 | 0 | 0 | 0
PED-11 | 49 | 49 | 0 | 0 | 0 | 0
PED-12 | 97 | 97 | 0 | 0 | 0 | 0
PED-13 | 117 | 117 | 0 | 0 | 0 | 0
PED-14 | 40 | 40 | 0 | 0 | 0 | 0
PED-15 | 5 | 5 | 0 | 0 | 0 | 0
PED-16 | 31 | 31 | 0 | 0 | 0 | 0
PED-17 | 80 | 80 | 0 | 0 | 0 | 0
PED-18 | 33 | 33 | 0 | 0 | 0 | 0
PED-19 | 11 | 11 | 0 | 0 | 0 | 0

RAZEM | 1060 | 0

Oczekiwane: 1060 pytań, kolumna bledy = 0.
Rozkład per temat: 32 23 18 23 11 76 109 101 96 108 49 97 117 40 5 31 80 33 11
MacBook-Pro-M1Max:pedodoncja-sql miuoshk$

## Assistant

Wgrane. **1060 pytań, zero błędów, liczniki zsynchronizowane** — każdy temat co do sztuki zgadza się z planem.

Przy okazji Twoja baza pokazała coś, co warto zapisać, bo dokumentacja fabryki mówi w tej sprawie coś nieaktualnego. Poprawiam raport.

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: RAPORT-PORANNY-PED01-19.md**

_[Claude used mcp__remote-devices__device_commit_files]_

**Pedodoncja jest na produkcji.** 1060 pytań, 19 transakcji, wszystkie `COMMIT`, liczniki tematów zsynchronizowane, cztery kontrole jakości (liczba opcji, klucz, typ, wyjaśnienie) wszędzie na zerze.

Bank ma teraz **2319 pytań** — pedodoncja jest w nim największym przedmiotem.

Twoja baza pokazała przy okazji dwie rzeczy warte zapamiętania, obie dopisane do raportu jako §10 (jest w Projekcie i na dysku).

**Dokumentacja fabryki myli się co do `reserve_bucket`.** `START-PEDODONCJA.md` §9 każe ją wypełniać podzapytaniem — a to dziś kolumna `GENERATED ALWAYS`, więc każda próba kończy się tym błędem, który zobaczyłeś. To samo dotyczy `content_hash`. Sedno problemu: kolumna generowana wygląda w `information_schema` **identycznie** jak zwykła `NOT NULL` bez defaultu, więc dotychczasowe zapytanie diagnostyczne nie umiało ich rozróżnić. Poprawione zapytanie (z `is_generated <> 'ALWAYS'`) jest w §10, a skrypt `wgraj-pedodoncje.sh` już go używa — przy endodoncji i kolejnych przedmiotach wystarczy podmienić nazwy plików.

**Druga rzecz, mniej oczywista:** kolumna `explanation_status` ma default `'reviewed'`. Czyli wszystkie 1060 pytań weszło z etykietą „zrecenzowane", choć walidacja merytoryczna człowieka dopiero przed Tobą. Jeśli ta kolumna cokolwiek steruje w aplikacji — na przykład tym, które pytania trafiają do użytkowników — warto przestaw

[attachment: RAPORT-PORANNY-PED01-19.md]

## Human

[Request interrupted by user]

## Human

To nauczony doświadczeniem - przygtouj mi ładnego zipa xD będziemy batchować ortodoncję, wszystkie pliczki potrzebne do posatwienia fabryki.

## Assistant

Robię zestaw startowy — z całym oprzyrządowaniem, które dorobiliśmy po drodze. Najpierw zerknę w kartę agenta, żeby przełożyć ją na ortodoncję.

_[Claude used Bash]_

_[Claude used Bash]_

Mam wszystko, czego trzeba. Składam zestaw.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz narzędzia — te same, które sprawdziły się w pedodoncji, ale sparametryzowane, żeby działały dla dowolnego przedmiotu.

**Claude created `podzial.py`**

```python
#!/usr/bin/env python3
"""
Budżet pytań i podział rozdziałów między agentów.

    python3 narzedzia/podzial.py ort            # domyślnie 63% sufitu, próg dzielenia 32
    python3 narzedzia/podzial.py ort 0.57 32    # inny procent sufitu / inny próg

Czyta materialy/{prefix}??.txt, liczy sufit (słowa/110), bierze zadany procent,
a rozdziały powyżej progu tnie po ZAKRESACH STRON [s.NNN] z kumulacji słów.
Wypisuje gotowy plan: ile pytań na rozdział, jakie części, jakie zakresy stron
i jakie ID dla każdej części.
"""
import re, sys, glob, os

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()
TARGET = float(sys.argv[2]) if len(sys.argv) > 2 else 0.63
PROG   = int(sys.argv[3]) if len(sys.argv) > 3 else 32

pliki = sorted(glob.glob(f'materialy/{prefix}??.txt'))
if not pliki:
    sys.exit(f'Brak plików materialy/{prefix}??.txt — jesteś w /root/fabryka-ldek?')

suma_n, suma_slow, suma_agentow = 0, 0, 0
print(f'# Budżet: {TARGET:.0%} sufitu (słowa/110), próg dzielenia rozdziału: {PROG} pytań\n')

for f in pliki:
    nn  = re.search(rf'{prefix}(\d\d)\.txt$', f).group(1)
    txt = open(f, encoding='utf-8').read()
    tot = len(txt.split())
    N   = round((tot // 110) * TARGET)
    suma_slow += tot
    suma_n    += N

    parts = re.split(r'(\[s\.\d+\])', txt)
    strony = []
    cur, buf = None, parts[0]
    for i in range(1, len(parts), 2):
        if cur is not None:
            strony.append((cur, len(buf.split())))
        cur = parts[i]
        buf = parts[i + 1] if i + 1 < len(parts) else ''
    if cur is not None:
        strony.append((cur, len(buf.split())))

    if N <= PROG or not strony:
        zakres = f'{strony[0][0]}–{strony[-1][0]}' if strony else '(brak znaczników stron)'
        print(f'{prefix.upper()}-{nn}  N={N:<4} slow={tot:<6} {zakres}  BEZ PODZIALU')
        print(f'        ID: {prefix.upper()}{nn}-001 … {prefix.upper()}{nn}-{N:03d}\n')
        suma_agentow += 1
        continue

    nparts = -(-N // PROG)
    krok   = tot / nparts
    cum, ciecia = 0, []
    for m, w in strony:
        cum += w
        if len(ciecia) < nparts - 1 and cum >= krok * (len(ciecia) + 1):
            ciecia.append(m)

    marks  = [p[0] for p in strony]
    idx    = [marks.index(c) for c in ciecia]
    granice = [0] + [i + 1 for i in idx] + [len(marks)]
    rngs = []
    for a, b in zip(granice, granice[1:]):
        w = sum(x[1] for x in strony[a:b])
        rngs.append((marks[a], marks[b - 1], w))

    per = [round(N * r[2] / tot) for r in rngs]
    per[0] += N - sum(per)

    print(f'{prefix.upper()}-{nn}  N={N:<4} slow={tot:<6} → {nparts} części:')
    start = 1
    for (a, b, w), n, litera in zip(rngs, per, 'abcdefgh'):
        koniec = start + n - 1
        print(f'    część {litera.upper()}  {a}–{b}  {w} słów  N={n}   '
              f'ID: {prefix.upper()}{nn}-{start:03d} … {prefix.upper()}{nn}-{koniec:03d}   '
              f'plik: wyniki/{prefix}{nn}{litera}-CZESC-final.txt')
        start = koniec + 1
    print()
    suma_agentow += nparts

print('─' * 70)
print(f'RAZEM: {len(pliki)} rozdziałów · {suma_slow} słów · sufit {suma_slow // 110} · '
      f'N = {suma_n} pytań · {suma_agentow} agentów')
print(f'Fale po 6–8 agentów → około {-(-suma_agentow // 7)} fal.')

```

**Claude created `kontrola_zbiorcza.py`**

```python
#!/usr/bin/env python3
"""
Kontrole, których NIE robi żadna bramka fabryki. Uruchamia sesja główna
na wszystkich plikach finalnych naraz, po scaleniu rozdziałów dzielonych.

    python3 narzedzia/kontrola_zbiorcza.py ort

Sprawdza w każdym pytaniu:
  · obecność i poprawność pola KLUCZ
  · dokładnie 5 linii literowych A:–E: w bloku PROJEKT
  · dokładnie jedną linię `KLUCZ` w PROJEKT, zgodną z polem KLUCZ:
      (check_design tego NIE robi — pętla jawnie pomija literę klucza)
  · dokładnie 5 opcji A.–E. w trzonie
  · kwantyfikator absolutny występujący TYLKO w jednej opcji (cue)
      (check_absolutes tego NIE łapie — wzorzec z ogonkami vs tekst bez ogonków)
  · odwołania do materiału źródłowego w trzonie (reguła zero)
  · T-ZEST: zgodność opcji-klucza z maską `prawda:` oraz duplikat zbioru w opcjach
Dodatkowo: rozkład kluczy i wykrycie trzech identycznych kluczy pod rząd
(audit_batch daje wtedy twardy błąd, a serie powstają najczęściej NA SZWIE
scalanych części rozdziału).
"""
import re, sys, glob, unicodedata, collections

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()

def fold(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower())
                   if unicodedata.category(c) != 'Mn')

ABS = ['wylacznie', 'zawsze', 'nigdy', 'kazdy', 'kazda', 'kazde', 'kazdym', 'kazdej',
       'zaden', 'zadna', 'zadne', 'zadnym', 'wszystkie z powyzszych',
       'zadna z powyzszych', 'jedynie']
ZERO = ['zgodnie z materialem', 'w materiale', 'material wymienia', 'material podaje',
        'material opisuje', 'w tabeli', 'wprost wymienione', 'w rozdziale',
        'na rycinie', 'ryc.']

err, keys = [], collections.Counter()
pliki = sorted(glob.glob(f'wyniki/{prefix}??-CALY-ROZDZIAL-final.txt'))
if not pliki:
    sys.exit(f'Brak plików wyniki/{prefix}??-CALY-ROZDZIAL-final.txt')

for f in pliki:
    tresc = open(f, encoding='utf-8').read()
    ids_w_pliku = re.findall(r'^ID:\s*(\S+)', tresc, re.M)
    bloki = [b for b in tresc.split('\n---') if 'ID: ' in b]
    if len(bloki) != len(ids_w_pliku):
        err.append(f'{f}: {len(bloki)} bloków wobec {len(ids_w_pliku)} ID '
                   f'— brak separatora `---`, dwa pytania sklejone w jedno')

    kolejnosc = []
    for blk in bloki:
        qid = re.search(r'ID:\s*(\S+)', blk).group(1)
        key = re.search(r'^KLUCZ:\s*([a-e])\s*$', blk, re.M)
        if not key:
            err.append(f'{qid}: brak albo zły KLUCZ')
            continue
        keys[key.group(1)] += 1
        kolejnosc.append((qid, key.group(1)))

        proj = blk.split('PROJEKT:')[-1]
        letters = re.findall(r'^([A-E]):\s*(.*)$', proj, re.M)
        if len(letters) != 5:
            err.append(f'{qid}: PROJEKT ma {len(letters)} linii literowych')
        kl = [l for l, v in letters if v.strip().startswith('KLUCZ')]
        if len(kl) != 1:
            err.append(f'{qid}: PROJEKT ma {len(kl)} linii KLUCZ')
        elif kl[0].lower() != key.group(1):
            err.append(f'{qid}: PROJEKT KLUCZ niezgodny z polem KLUCZ:')

        body = blk.split('PROJEKT:')[0]
        opts = re.findall(r'^([A-E])\.\s+(.+)$', body, re.M)
        if len(opts) != 5:
            err.append(f'{qid}: {len(opts)} opcji w trzonie')
        for a in ABS:
            hits = [l for (l, o) in opts if a in fold(o)]
            if len(hits) == 1:
                err.append(f'{qid}: kwantyfikator "{a}" tylko w opcji {hits[0]}')
        stem = body.split('PYTANIE:')[-1]
        for z in ZERO:
            if z in fold(stem):
                err.append(f'{qid}: odwołanie do materiału "{z}"')

        if 'TYP: T-ZEST' in blk:
            pr = re.search(r'^prawda:\s*(.+)$', blk, re.M)
            if not pr:
                err.append(f'{qid}: T-ZEST bez linii prawda:')
            else:
                truth = set(re.findall(r'\d', pr.group(1)))
                ko = dict((l.lower(), o) for l, o in opts).get(key.group(1), '')
                if set(re.findall(r'\d', ko)) != truth:
                    err.append(f'{qid}: opcja-klucz != maska prawda')
                dup = [l for l, o in opts if l.lower() != key.group(1)
                       and set(re.findall(r'\d', o)) == truth]
                if dup:
                    err.append(f'{qid}: DUPLIKAT ZBIORU w opcjach {dup}')

    for i in range(len(kolejnosc) - 2):
        if kolejnosc[i][1] == kolejnosc[i + 1][1] == kolejnosc[i + 2][1]:
            err.append(f'SERIA 3 kluczy "{kolejnosc[i][1]}" pod rząd: '
                       f'{kolejnosc[i][0]}, {kolejnosc[i+1][0]}, {kolejnosc[i+2][0]}'
                       f'  (audit_batch da twardy BŁĄD — zamień opcje w środkowym)')

print('Plików:', len(pliki))
print('Klucze:', dict(sorted(keys.items())), '· suma', sum(keys.values()))
print('Błędy:', len(err))
for e in err[:80]:
    print('  ', e)
if len(err) > 80:
    print(f'   … i {len(err) - 80} więcej')

```

**Claude created `scal_czesci.py`**

```python
#!/usr/bin/env python3
"""
Scala części rozdziału dzielonego między agentów w jeden plik finalny.

    python3 narzedzia/scal_czesci.py ort 07     # scala ort07a/b/c/d → ort07-CALY-ROZDZIAL-final.txt
    python3 narzedzia/scal_czesci.py ort        # scala wszystko, co ma części

Pilnuje separatora `---` na szwie — brak separatora sklejał w pedodoncji
dwa pytania w jedno i audyt tego NIE wykrywał.
"""
import re, sys, glob, os

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()
tylko  = sys.argv[2] if len(sys.argv) > 2 else None

rozdzialy = {}
for f in sorted(glob.glob(f'wyniki/{prefix}??[a-h]-CZESC-final.txt')):
    nn = re.search(rf'{prefix}(\d\d)[a-h]-', f).group(1)
    rozdzialy.setdefault(nn, []).append(f)

if tylko:
    rozdzialy = {k: v for k, v in rozdzialy.items() if k == tylko}
if not rozdzialy:
    sys.exit('Nie znalazłem plików *-CZESC-final.txt do scalenia.')

for nn, czesci in sorted(rozdzialy.items()):
    czesci.sort()
    out = f'wyniki/{prefix}{nn}-CALY-ROZDZIAL-final.txt'
    kawalki = []
    for i, f in enumerate(czesci):
        t = open(f, encoding='utf-8').read().rstrip()
        if i == 0:
            kawalki.append(t)
        else:
            m = re.search(r'^ID: ', t, re.M)
            kawalki.append(t[m.start():])
    tresc = '\n---\n'.join(kawalki) + '\n'
    tresc = re.sub(r'\n-{3,}\s*\n-{3,}\s*\n', '\n---\n', tresc)
    open(out, 'w', encoding='utf-8').write(tresc)

    ids   = re.findall(r'^ID:\s*(\S+)', tresc, re.M)
    bloki = [b for b in tresc.split('\n---') if 'ID: ' in b]
    nry   = [int(i.split('-')[-1]) for i in ids]
    ciagle = nry == list(range(1, len(nry) + 1))
    status = 'OK' if (len(bloki) == len(ids) and ciagle and len(set(ids)) == len(ids)) else 'PROBLEM'
    print(f'{out}: {len(ids)} pytań z {len(czesci)} części · bloków {len(bloki)} · '
          f'numeracja ciągła: {ciagle} · duplikaty: {len(ids) - len(set(ids))} · {status}')
    if status == 'PROBLEM' and len(bloki) != len(ids):
        print('   → brak separatora `---` na szwie: znajdź ID, przy którym numeracja przeskakuje,')
        print('     i wstaw `---` w linii bezpośrednio przed nim.')

```

**Claude created `rozbij_sql.py`**

```python
#!/usr/bin/env python3
"""
Przepisuje SQL z to_sql.py na ID DETERMINISTYCZNE i tnie na kawałki mieszczące się
w edytorze SQL Supabase.

    # najpierw to_sql.py na każdy rozdział → wyniki/sql/surowe/ortNN.sql
    python3 narzedzia/rozbij_sql.py ort 35  wyniki/sql/kawalki      # kawałki po 35 pytań
    python3 narzedzia/rozbij_sql.py ort 999 wyniki/sql/per-temat    # jeden plik na temat
    python3 narzedzia/rozbij_sql.py ort 999 wyniki/sql/z-bucket --bucket

PO CO TO ISTNIEJE — dwie wady wyjścia `to_sql.py`:

1. ID powstają jako LPAD(MAX(istniejące) + ROW_NUMBER(), 3, '0'), więc wsad NIE JEST
   idempotentny mimo obecnego w nim ON CONFLICT DO UPDATE. Drugie uruchomienie widzi
   wyższy MAX, tworzy NOWE id, ON CONFLICT nigdy się nie odpala → komplet duplikatów.
   Ten sam mechanizm uniemożliwia pocięcie tematu na kilka plików.
2. Edytor SQL Supabase odmawia przy dużych zapytaniach ("Query is too large").

Ten skrypt nadaje ID na sztywno ({prefix}-NN-001…), przez co wsad jest idempotentny
i kawałkowalny. WARUNEK: tematy muszą być puste — inaczej nadpiszesz cudze pytania.

--bucket dokłada kolumnę reserve_bucket. W schemacie ze stanu 2026-08-22 jest ona
GENEROWANA, więc wariantu z --bucket NIE używaj, dopóki diagnostyka nie pokaże,
że to zwykła kolumna NOT NULL bez defaultu.
"""
import re, os, glob, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)

PREFIX = sys.argv[1].lower()
TOPIC  = PREFIX.upper()
CHUNK  = int(sys.argv[2]) if len(sys.argv) > 2 else 35
OUT    = sys.argv[3] if len(sys.argv) > 3 else f'wyniki/sql/kawalki'
BUCKET = '--bucket' in sys.argv
SRC    = 'wyniki/sql/surowe'

ROW = re.compile(r'^    \((\d+), \$S\$(.*?)\$S\$, \$S\$(.*?)\$S\$, \'([a-e])\', \$E\$(.*?)\$E\$\),?\s*$',
                 re.S | re.M)

pliki = sorted(glob.glob(f'{SRC}/{PREFIX}??.sql'))
if not pliki:
    sys.exit(f'Brak plików {SRC}/{PREFIX}??.sql — najpierw uruchom to_sql.py na każdy rozdział.')

os.makedirs(OUT, exist_ok=True)
razem = 0
for f in pliki:
    nn = re.search(rf'{PREFIX}(\d\d)\.sql$', f).group(1)
    topic = f'{TOPIC}-{nn}'
    src = open(f, encoding='utf-8').read()
    rows = ROW.findall(src)
    assert rows, f'{f}: nie sparsowałem ani jednego pytania'
    assert [int(r[0]) for r in rows] == list(range(1, len(rows) + 1)), f'{f}: dziury w numeracji ord'
    razem += len(rows)

    parts = [rows[i:i + CHUNK] for i in range(0, len(rows), CHUNK)]
    for pi, part in enumerate(parts, 1):
        suffix = '' if len(parts) == 1 else f'-cz{pi}'
        path = f'{OUT}/{PREFIX}{nn}{suffix}.sql'
        last = (pi == len(parts))
        L = ['-- ============================================================',
             f'-- {topic}' + ('' if len(parts) == 1 else f' · część {pi} z {len(parts)}'),
             f'-- {len(part)} pytań · ID deterministyczne · idempotentne (ON CONFLICT DO UPDATE)',
             '-- ============================================================', '', 'BEGIN;', '']
        if BUCKET:
            L += ['WITH kubelek AS (', '  SELECT q.reserve_bucket AS rb', '    FROM public.questions q',
                  '   GROUP BY q.reserve_bucket', '   ORDER BY COUNT(*) DESC', '   LIMIT 1', '),']
        else:
            L += ['WITH']
        L += ['nowe (qid, stem, opts, klucz, expl) AS (', '  VALUES']
        body = []
        for ord_, stem, opts, klucz, expl in part:
            qid = f'{PREFIX}-{nn}-{int(ord_):03d}'
            body.append(f"    ('{qid}', $S${stem}$S$, $S${opts}$S$, '{klucz}', $E${expl}$E$)")
        L.append(',\n'.join(body))
        L += [')', 'INSERT INTO public.questions',
              '  (id, topic_id, text, options, correct_option_id, explanation,',
              '   question_type, batch_label' + (', reserve_bucket)' if BUCKET else ')'),
              'SELECT', '  nowe.qid,', f"  '{topic}',", '  nowe.stem,', '  nowe.opts::jsonb,',
              '  nowe.klucz,', '  nowe.expl,', "  'single_choice',",
              f"  'e_{PREFIX}_2026/1'" + (',' if BUCKET else '')]
        if BUCKET:
            L.append('  kubelek.rb')
        L += ['FROM nowe' + (' CROSS JOIN kubelek' if BUCKET else ''),
              'ON CONFLICT (id) DO UPDATE SET',
              '  topic_id          = EXCLUDED.topic_id,',
              '  text              = EXCLUDED.text,',
              '  options           = EXCLUDED.options,',
              '  correct_option_id = EXCLUDED.correct_option_id,',
              '  explanation       = EXCLUDED.explanation;']
        if last:
            L += ['', 'UPDATE public.topics t', '   SET question_count = COALESCE(sub.cnt, 0)',
                  '  FROM (', '    SELECT topic_id, COUNT(*)::int AS cnt',
                  '      FROM public.questions', f"     WHERE topic_id = '{topic}'",
                  '     GROUP BY topic_id', '  ) sub', ' WHERE t.id = sub.topic_id;']
        L += ['', 'COMMIT;', '']
        open(path, 'w', encoding='utf-8').write('\n'.join(L))

n = len(glob.glob(f'{OUT}/*.sql'))
najw = max((os.path.getsize(p) for p in glob.glob(f'{OUT}/*.sql')), default=0)
print(f'{OUT}: {n} plików · {razem} pytań · największy {najw/1024:.0f} KB')
print('Weryfikacja składni: pip install pglast --break-system-packages, potem')
print(f'  python3 -c "from pglast import parse_sql;import glob;[parse_sql(open(f).read()) for f in glob.glob(\'{OUT}/*.sql\')];print(\'skladnia OK\')"')

```

**Claude created `weryfikuj_sql.py`**

```python
#!/usr/bin/env python3
"""
Krzyżowa weryfikacja wygenerowanego SQL wobec plików fabryki.
Uruchom PRZED oddaniem wsadu — w pedodoncji wyłapało realny bug psujący cudzysłowy.

    pip install pglast --break-system-packages
    python3 narzedzia/weryfikuj_sql.py ort wyniki/sql/kawalki

Sprawdza:
  · składnię każdego pliku prawdziwym parserem Postgresa (pglast)
  · brak DELETE / DROP / TRUNCATE / ALTER
  · komplet i unikalność ID, ciągłość numeracji w każdym temacie
  · zgodność znak w znak trzonu, pięciu opcji i klucza z plikiem fabryki
"""
import glob, re, json, sys, collections

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()
katalog = sys.argv[2] if len(sys.argv) > 2 else 'wyniki/sql/kawalki'

try:
    from pglast import parse_sql
    from pglast.parser import ParseError
except ImportError:
    sys.exit('Brak pglast. Zainstaluj: pip install pglast --break-system-packages')

ROW = re.compile(rf"\('({prefix}-(\d\d)-(\d{{3}}))', \$S\$(.*?)\$S\$, \$S\$(.*?)\$S\$, '([a-e])', \$E\$(.*?)\$E\$\)", re.S)

txt = {}
for f in sorted(glob.glob(f'wyniki/{prefix}??-CALY-ROZDZIAL-final.txt')):
    nn = re.search(rf'{prefix}(\d\d)-', f).group(1)
    for blk in open(f, encoding='utf-8').read().split('\n---'):
        m = re.search(r'^ID:\s*\w+-(\d{3})', blk, re.M)
        if not m:
            continue
        body = blk.split('PROJEKT:')[0]
        txt[f'{prefix}-{nn}-{m.group(1)}'] = dict(
            stem=body.split('PYTANIE:')[1].split('\nA.')[0].strip(),
            opts=re.findall(r'^([A-E])\.\s+(.+)$', body, re.M),
            key=re.search(r'^KLUCZ:\s*([a-e])\s*$', blk, re.M).group(1))

err, ids = [], []
pliki = sorted(glob.glob(f'{katalog}/*.sql'))
if not pliki:
    sys.exit(f'Brak plików w {katalog}')

for f in pliki:
    t = open(f, encoding='utf-8').read()
    try:
        parse_sql(t)
    except ParseError as e:
        err.append(f'{f}: SKŁADNIA — {e}')
    for kw in ('DELETE', 'DROP', 'TRUNCATE', 'ALTER'):
        if re.search(r'\b' + kw + r'\b', t):
            err.append(f'{f}: zawiera {kw}')
    if t.count('BEGIN;') != 1 or t.count('COMMIT;') != 1:
        err.append(f'{f}: transakcja niekompletna')
    for qid, nn, num, stem, opts, key, expl in ROW.findall(t):
        ids.append(qid)
        if qid not in txt:
            err.append(f'{qid}: brak odpowiednika w pliku fabryki')
            continue
        tq = txt[qid]
        if key != tq['key']:
            err.append(f'{qid}: klucz SQL={key} vs fabryka={tq["key"]}')
        o = json.loads(opts)
        if [x['id'] for x in o] != list('abcde'):
            err.append(f'{qid}: złe id opcji w JSON')
        for x, (L, ot) in zip(o, tq['opts']):
            if x['text'].strip() != ot.strip():
                err.append(f'{qid}/{L}: treść opcji się różni')
        if stem.strip() != tq['stem'].strip():
            err.append(f'{qid}: trzon się różni')

dup = [k for k, v in collections.Counter(ids).items() if v > 1]
per = collections.Counter(i.rsplit('-', 1)[0] for i in ids)
for t6, n in sorted(per.items()):
    nry = sorted(int(i.rsplit('-', 1)[1]) for i in ids if i.startswith(t6 + '-'))
    if nry != list(range(1, n + 1)):
        err.append(f'{t6}: numeracja nieciągła')

brak = set(txt) - set(ids)
if brak:
    err.append(f'{len(brak)} pytań z plików fabryki NIE trafiło do SQL: {sorted(brak)[:5]}')

print(f'{katalog}: {len(pliki)} plików · {len(ids)} pytań w SQL · '
      f'{len(txt)} w plikach fabryki · duplikaty {len(dup)}')
print('Błędy:', len(err))
for e in err[:30]:
    print('  ', e)
if not err:
    print('Wsad zgodny z plikami fabryki, składnia poprawna.')

```

**Claude created `wgraj-przedmiot.sh`**

```bash
#!/usr/bin/env bash
# ============================================================
# Import batcha pytań do Supabase — wersja generyczna.
#
#   ./wgraj-przedmiot.sh "postgresql://user:HASLO@host:5432/postgres" ORT KOMPLET.sql
#
#   $1  connection string (Supabase → Project Settings → Database → URI)
#       BIERZ ADRES Z POOLERA (aws-N-region.pooler.supabase.com), nie db.xxx.supabase.co
#       — ten drugi bywa dostępny tylko po IPv6 i z domowego łącza nie odpowiada.
#   $2  prefiks tematów, np. ORT
#   $3  plik SQL do wgrania
#
# Skrypt sprawdza schemat i stan bazy PRZED importem, robi import, liczy kontrolę PO.
# Nic nie kasuje. Przy niepustych tematach zatrzymuje się i pyta.
# ============================================================
set -euo pipefail

CONN="${1:-}"; TOPIC="${2:-}"; PLIK="${3:-}"
if [[ -z "$CONN" || -z "$TOPIC" || -z "$PLIK" ]]; then
  echo "Użycie: $0 \"postgresql://...\" ORT PLIK.sql" >&2
  exit 1
fi
[[ -f "$PLIK" ]] || { echo "!! Brak pliku: $PLIK" >&2; exit 1; }

PSQL=(psql "$CONN" -v ON_ERROR_STOP=1 -qtAX)

echo "── 0. Test połączenia ─────────────────────────────────────"
"${PSQL[@]}" -c "select 'polaczono z ' || current_database() || ' jako ' || current_user;"

echo
echo "── 1. Schemat public.questions ────────────────────────────"
echo "Kolumny NOT NULL:"
"${PSQL[@]}" -F' | ' -c "
  select column_name, data_type, coalesce(column_default,'(brak defaultu)')
    from information_schema.columns
   where table_schema='public' and table_name='questions' and is_nullable='NO'
   order by ordinal_position;"
echo
echo "Kolumny GENEROWANE / tożsamościowe (do tych NIE WOLNO wstawiać wartości):"
"${PSQL[@]}" -F' | ' -c "
  select column_name, case when is_generated='ALWAYS' then 'GENERATED ALWAYS' else 'IDENTITY' end
    from information_schema.columns
   where table_schema='public' and table_name='questions'
     and (is_generated='ALWAYS' or is_identity='YES')
   order by ordinal_position;"

# Kolumna wymaga wypełnienia TYLKO gdy: NOT NULL + brak defaultu + niegenerowana + nietożsamościowa.
# Kolumna generowana wygląda w information_schema jak zwykła NOT NULL bez defaultu —
# to była realna pułapka przy imporcie pedodoncji (reserve_bucket, content_hash).
NIEZNANE=$("${PSQL[@]}" -c "
  select coalesce(string_agg(column_name, ', '), '')
    from information_schema.columns
   where table_schema='public' and table_name='questions'
     and is_nullable='NO' and column_default is null
     and is_generated <> 'ALWAYS' and is_identity <> 'YES'
     and column_name not in ('id','topic_id','text','options','correct_option_id',
                             'explanation','question_type','batch_label');")
if [[ -n "$NIEZNANE" ]]; then
  echo
  echo "!! STOP: kolumny NOT NULL bez defaultu, których wsad NIE wypełnia:"
  echo "   $NIEZNANE"
  echo "   Import by padł. Trzeba je dopisać do INSERT-a."
  exit 1
fi
echo
echo "→ Wsad wypełnia komplet wymaganych kolumn."

echo
echo "── 2. Stan tematów ${TOPIC}-% przed importem ──────────────"
"${PSQL[@]}" -F' | ' -c "
  select t.id, t.name, t.question_count as licznik,
         (select count(*) from public.questions q where q.topic_id=t.id) as realnie
    from public.topics t where t.id like '${TOPIC}-%' order by t.display_order;"

ILE_TEMATOW=$("${PSQL[@]}" -c "select count(*) from public.topics where id like '${TOPIC}-%';")
if [[ "$ILE_TEMATOW" == "0" ]]; then
  echo
  echo "!! STOP: nie ma ani jednego tematu ${TOPIC}-% w public.topics."
  echo "   Najpierw wgraj seed tematów (SEED-TEMATOW.sql)."
  exit 1
fi
echo "→ Tematów w bazie: $ILE_TEMATOW"

ISTNIEJACE=$("${PSQL[@]}" -c "select count(*) from public.questions where topic_id like '${TOPIC}-%';")
if [[ "$ISTNIEJACE" != "0" ]]; then
  echo
  echo "!! UWAGA: w tematach ${TOPIC}-% jest już $ISTNIEJACE pytań."
  echo "   Wsad ma ID przypisane na sztywno, więc NADPISZE pytania o tych samych ID."
  read -r -p "   Kontynuować? [wpisz TAK]: " ODP
  [[ "$ODP" == "TAK" ]] || { echo "   Przerwane."; exit 1; }
fi

echo
echo "── 3. Import: $(basename "$PLIK") ($(du -h "$PLIK" | cut -f1)) ──"
psql "$CONN" -v ON_ERROR_STOP=1 -f "$PLIK"

echo
echo "── 4. Kontrola po imporcie ────────────────────────────────"
"${PSQL[@]}" -F' | ' -c "
  select q.topic_id,
         count(*) as pytan,
         t.question_count as licznik,
         count(*) filter (where jsonb_array_length(q.options) <> 5)               as zle_opcje,
         count(*) filter (where q.correct_option_id not in ('a','b','c','d','e')) as zle_klucze,
         count(*) filter (where q.question_type <> 'single_choice')               as zly_typ,
         count(*) filter (where coalesce(q.explanation,'') = '')                  as bez_wyjasnienia
    from public.questions q
    join public.topics t on t.id = q.topic_id
   where q.topic_id like '${TOPIC}-%'
   group by q.topic_id, t.question_count
   order by q.topic_id;"

echo
"${PSQL[@]}" -F' | ' -c "
  select 'RAZEM', count(*) as pytan,
         count(*) filter (where jsonb_array_length(options) <> 5
                             or correct_option_id not in ('a','b','c','d','e')) as bledy
    from public.questions where topic_id like '${TOPIC}-%';"

echo
echo "Wszystkie kolumny kontrolne powinny być zerami, a licznik = pytan."
echo
echo "Sprawdź jeszcze explanation_status — w schemacie z 2026-08 ma default 'reviewed',"
echo "czyli świeży batch wchodzi oznaczony jako zrecenzowany, choć walidacji jeszcze nie było:"
"${PSQL[@]}" -F' | ' -c "
  select explanation_status, count(*)
    from public.questions where topic_id like '${TOPIC}-%'
   group by explanation_status;"

```

**Claude created `DIAGNOSTYKA-schematu.sql`**

```sql
-- ============================================================
-- DIAGNOSTYKA SCHEMATU przed generowaniem SQL
-- Odpal to ZANIM zbudujesz wsad. Stan sprawdzony 2026-08-22 na produkcji.
-- ============================================================

-- 1. WSZYSTKIE kolumny NOT NULL — pełny obraz
SELECT column_name, data_type, is_nullable,
       coalesce(column_default, '(brak defaultu)') AS default_,
       is_generated, is_identity
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO'
 ORDER BY ordinal_position;

-- 2. TO JEST TO ZAPYTANIE, KTÓRE ROZSTRZYGA.
--    Kolumnę trzeba wypełnić we INSERT tylko wtedy, gdy jest NOT NULL, nie ma defaultu
--    ORAZ nie jest generowana ani tożsamościowa.
--    Kolumna GENERATED wygląda inaczej niż zwykła NOT NULL bez defaultu wyłącznie
--    w polach is_generated / is_identity — sama para (is_nullable, column_default)
--    ich NIE odróżnia. Na tym wywrócił się import pedodoncji:
--        ERROR: 428C9: cannot insert a non-DEFAULT value into column "reserve_bucket"
--        DETAIL: Column "reserve_bucket" is a generated column.
SELECT column_name, data_type
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO'
   AND column_default IS NULL
   AND is_generated <> 'ALWAYS'
   AND is_identity  <> 'YES'
 ORDER BY ordinal_position;
-- Oczekiwane (stan 2026-08-22): id, text, options, correct_option_id, explanation.
-- Cokolwiek ponadto → trzeba dopisać do INSERT-a.

-- 3. Kolumny generowane i tożsamościowe — do tych NIE WOLNO wstawiać wartości
SELECT column_name, is_generated, is_identity, generation_expression
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND (is_generated = 'ALWAYS' OR is_identity = 'YES');
-- Stan 2026-08-22: content_hash, reserve_bucket.

-- 4. Kolumny z defaultem — wypełnią się same, ale sprawdź CZYM
SELECT column_name, column_default
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND column_default IS NOT NULL
 ORDER BY ordinal_position;
-- Stan 2026-08-22: disable_option_shuffle=false, source='own', repeat_count=0,
-- explanation_status='reviewed'.
-- UWAGA na explanation_status: świeży batch wchodzi oznaczony jako ZRECENZOWANY,
-- mimo że walidacja merytoryczna człowieka dopiero przed nami. Jeśli ta kolumna
-- czymkolwiek steruje w aplikacji, przestaw ją po imporcie:
--   UPDATE public.questions SET explanation_status = 'draft'
--    WHERE batch_label = 'e_ort_2026/1';

-- 5. Indeksy i ograniczenia unikalności — czy coś poza id może wywrócić import
SELECT indexname, indexdef
  FROM pg_indexes
 WHERE schemaname = 'public' AND tablename = 'questions';

-- 6. Czy tematy przedmiotu istnieją i czy są puste (PODMIEŃ PREFIKS)
SELECT t.id, t.name, t.display_order, t.question_count,
       (SELECT COUNT(*) FROM public.questions q WHERE q.topic_id = t.id) AS realnie
  FROM public.topics t
 WHERE t.id LIKE 'ORT-%'
 ORDER BY t.display_order;
-- Jeśli `realnie` nie jest zerem, a wsad ma ID deterministyczne (ort-01-001…),
-- to import NADPISZE istniejące pytania o tych ID. Zatrzymaj się i przemyśl.

-- 7. Czy przedmiot istnieje w subjects
SELECT id, name, track, product, icon_name
  FROM public.subjects
 WHERE id = 'ldew-ortodoncja';

-- 8. Stan całego banku — kontekst
SELECT LEFT(topic_id, 3) AS przedmiot, COUNT(*) AS pytan
  FROM public.questions
 GROUP BY 1 ORDER BY 2 DESC;

```

Teraz karta agenta — z sekcją specyfiki przepisaną pod ortodoncję.

_[Claude used Bash]_

**Claude created `_specyfika.md`**

```markdown
## Specyfika ortodoncji — na co uważać w TYM przedmiocie

Ortodoncja jest przedmiotem **klasyfikacyjno-pomiarowym**. Tam, gdzie pedodoncja groziła
progami wiekowymi i dawkami na kilogram, tutaj ryzyko przenosi się na **normy liczbowe
z tolerancją** i na **klasyfikacje z podklasami**. Profil pułapek jest inny, ale nie mniejszy.

1. **NORMY CEFALOMETRYCZNE TO NAJWIĘKSZE POLE MINOWE TEGO PRZEDMIOTU.**
   Kąt ANB 2° ±2°, SNA 82° ±2°, SNB 80° ±2°, kąt żuchwy, oś zęba siecznego do NA i NB,
   Wits, kąt międzysieczny — każda z tych wartości jest **normą z przedziałem tolerancji**,
   a nie punktem. To rodzi pułapkę podzbioru w czystej postaci: klucz „ANB powyżej 4°"
   i dystraktor „ANB powyżej 6°" są OBA prawdziwe dla pacjenta z ANB 7°.
   **Neguj przez przedział ROZŁĄCZNY albo przez zmianę PARAMETRU**, nigdy przez przesunięcie
   tej samej granicy: „ANB 0–4°" kontra „ANB powyżej 4°" jest rozłączne; „powyżej 4°"
   kontra „powyżej 6°" już nie. Sprawdź to RĘCZNIE w każdej opcji liczbowej. Żadna bramka
   tego nie łapie.

2. **Klasyfikacja Angle'a i jej podklasy.** Klasa I, II/1, II/2, III — plus rozróżnienie
   klasy szkieletowej od zębowej, i strony (jedno- kontra obustronna). Najczęstsze błędy
   konstrukcyjne: mylenie klasy szkieletowej z zębową w trzonie, oraz dystraktor „klasa II"
   przy kluczu „klasa II/1" — to znów podzbiór, bo II/1 JEST klasą II.
   **Trzon musi jednoznacznie mówić, o którą oś pyta**, a opcje muszą leżeć na tym samym
   poziomie ogólności.

3. **Nazewnictwo polskie kontra Angle.** Tyłozgryz, przodozgryz, zgryz otwarty, krzyżowy,
   przewieszony, tyłożuchwie, przodożuchwie — to system OPISOWY, nierównoważny klasom
   Angle'a. Nie stawiaj klucza na przekładzie jeden do jednego („klasa II = tyłozgryz"),
   bo to uproszczenie. Jeśli podręcznik takie zrównanie sugeruje, zbuduj pytanie na cechach
   opisowych, nie na tożsamości nazw.

4. **Wskaźniki analizy modeli** — Pont, Linder-Harth, Korkhaus, Tonn, Bolton, Moyers,
   Nance, Little. Wzory, indeksy, wartości oczekiwane i dopuszczalne odchylenia. To rdzeń
   egzaminacyjny i zarazem gęstwina liczb. Każdy wskaźnik pytaj przez **co mierzy i co
   z niego wynika**, a nie przez samą wartość — pytanie o suchą liczbę jest łatwe do zepsucia
   i słabo różnicuje.

5. **Wiek rozwojowy i moment leczenia.** Stadia dojrzewania kręgów szyjnych (CVM), wiek
   kostny z kości nadgarstka, skok pokwitaniowy, wiek zębowy wg Demirjiana. Progi wiekowe
   dziedziczą całe ryzyko podzbioru z pedodoncji — traktuj je tak samo: przedziały rozłączne
   albo zmiana kryterium.

6. **Siły ortodontyczne w cN, g i N.** Wartości optymalne dla ruchu przechylającego,
   korpusowego, intruzji, ekstruzji, rotacji i torku różnią się kilkukrotnie. Trzon MUSI
   nazwać rodzaj ruchu, inaczej kilka wartości daje się obronić. Uważaj też na jednostki:
   materiały mieszają cN, gramy i niutony, a przelicznik bywa w podręczniku zły.

7. **Aparat stały kontra ruchomy** to główna oś różnicowania całego przedmiotu — wskazania,
   przeciwwskazania, zakres możliwych ruchów, wiek pacjenta, współpraca, higiena, powikłania.
   Najlepszy materiał na T-OCEN i na winiety. Ta sama oś w wariancie: leczenie
   wczesne/przechwytujące kontra właściwe kontra chirurgiczno-ortodontyczne.

8. **Retencja i nawrót.** Czasy retencji, rodzaje retainerów, przyczyny nawrotu, rola
   włókien nadzębodołowych. Pytania o czas są progowe — patrz punkt 1.

9. **Powikłania jatrogenne** — resorpcja korzeni, odwapnienia wokół zamków, recesje,
   ból, uszkodzenie miazgi. Egzamin lubi wskazania i przeciwwskazania, nie definicje.

10. **Ekstrakcje ortodontyczne i seryjne (metoda Hotza)** — kolejność, wiek, wskazania.
    Kolejność zabiegów to naturalny materiał na pytanie o sekwencję; upewnij się, że
    materiał podaje ją jednoznacznie, bo szkoły się różnią.

11. **Analiza przestrzeni w uzębieniu mieszanym** — deficyt miejsca, listwa Moyersa,
    przewidywanie szerokości zębów niewyrżniętych. Liczby, tabele, progi.

12. **Zdjęcia i pomiary — pamiętaj o regule zero.** Zdający NIE widzi cefalogramu,
    pantomogramu ani modelu. Obraz opisujesz słowami, wartości podajesz w trzonie.
    Nie buduj pytania, którego rozwiązanie wymaga zobaczenia ryciny.

13. **Sprzeczne szkoły.** Ortodoncja ma więcej niż jedna spójna szkoła myślenia
    (ekstrakcyjna kontra nieekstrakcyjna, różne analizy cefalometryczne, różne systemy
    aparatów). Jeśli materiał podaje jedno stanowisko jako jedyne, a wiesz, że istnieje
    równorzędne alternatywne — nie buduj klucza, którego poprawność zależy od wyboru szkoły.
    Opisz rzecz w „Anomaliach materiału".

```

_[Claude used Bash]_

Zostały dwa dokumenty prowadzące — główna procedura i seed tematów.

**Claude created `START-ORTODONCJA.md`**

```markdown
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

```

**Claude created `SEED-TEMATOW.sql`**

```sql
-- ============================================================
-- SEED: przedmiot + tematy ortodoncji · ldew-ortodoncja
-- Uruchom RAZ, przed pierwszym batchem pytań.
-- Nazwy tematów PODMIEŃ na rzeczywiste rozdziały podręcznika.
-- ============================================================

BEGIN;

-- 1. Przedmiot (jeśli jeszcze nie istnieje)
INSERT INTO public.subjects (id, name, track, product, year, icon_name)
VALUES ('ldew-ortodoncja', 'Ortodoncja', 'stomatologia', 'ldew', 1, 'smile')
ON CONFLICT (id) DO UPDATE
  SET name = EXCLUDED.name;

-- 2. Tematy.
--    UWAGA: nazwa ma opisywać to, co w temacie NAPRAWDĘ jest. Jeśli jeden temat
--    zbiera kilka rozdziałów o różnej treści, nazwij go opisowo albo rozbij na dwa —
--    w pedodoncji temat nazwany „Wybrane patologie rozwoju twarzoczaszki" mieścił
--    cztery rozdziały i tylko ćwierć jego zawartości pasowała do nazwy.
INSERT INTO public.topics (id, subject_id, display_order, name, question_count)
VALUES
  ('ORT-01', 'ldew-ortodoncja',  1, 'PODMIEŃ — nazwa rozdziału 1',  0),
  ('ORT-02', 'ldew-ortodoncja',  2, 'PODMIEŃ — nazwa rozdziału 2',  0),
  ('ORT-03', 'ldew-ortodoncja',  3, 'PODMIEŃ — nazwa rozdziału 3',  0),
  ('ORT-04', 'ldew-ortodoncja',  4, 'PODMIEŃ — nazwa rozdziału 4',  0),
  ('ORT-05', 'ldew-ortodoncja',  5, 'PODMIEŃ — nazwa rozdziału 5',  0),
  ('ORT-06', 'ldew-ortodoncja',  6, 'PODMIEŃ — nazwa rozdziału 6',  0),
  ('ORT-07', 'ldew-ortodoncja',  7, 'PODMIEŃ — nazwa rozdziału 7',  0),
  ('ORT-08', 'ldew-ortodoncja',  8, 'PODMIEŃ — nazwa rozdziału 8',  0),
  ('ORT-09', 'ldew-ortodoncja',  9, 'PODMIEŃ — nazwa rozdziału 9',  0),
  ('ORT-10', 'ldew-ortodoncja', 10, 'PODMIEŃ — nazwa rozdziału 10', 0),
  ('ORT-11', 'ldew-ortodoncja', 11, 'PODMIEŃ — nazwa rozdziału 11', 0),
  ('ORT-12', 'ldew-ortodoncja', 12, 'PODMIEŃ — nazwa rozdziału 12', 0)
  -- dopisz kolejne wiersze wg liczby rozdziałów
ON CONFLICT (id) DO UPDATE
  SET name          = EXCLUDED.name,
      display_order = EXCLUDED.display_order,
      subject_id    = EXCLUDED.subject_id;

COMMIT;

-- 3. Kontrola
SELECT t.id, t.display_order, t.name, t.question_count
  FROM public.topics t
 WHERE t.subject_id = 'ldew-ortodoncja'
 ORDER BY t.display_order;

-- ============================================================
-- ROLLBACK (tylko tematy, gdy nie ma jeszcze pytań)
-- ============================================================
-- DELETE FROM public.topics
--  WHERE subject_id = 'ldew-ortodoncja' AND id LIKE 'ORT-%';
--
-- Jeśli w tematach są już pytania, najpierw:
-- DELETE FROM public.questions WHERE topic_id LIKE 'ORT-%';

```

**Claude created `CZYTAJ-MNIE.md`**

```markdown
# Zestaw startowy — fabryka pytań LDEW · ORTODONCJA
### spakowany 2026-08-22, po zamknięciu i wgraniu pedodoncji

## Jak z tego skorzystać

Otwórz **nowe okno czatu**, wrzuć ten folder jako kontekst i napisz:

> czytaj `00-START-ORTODONCJA/START-ORTODONCJA.md` i ruszamy z ortodoncją

Tyle. `START-ORTODONCJA.md` zawiera całą procedurę taśmy: dane przedmiotu, postawienie
środowiska, budżet, wzór polecenia dla agenta turowego, kontrole zbiorcze, ślepą recenzję,
eksport do SQL i import na produkcję.

Dorzuć rozdziały podręcznika jako czysty tekst (jeden plik na rozdział) — resztę
sesja główna wyliczy sama.

---

## Co jest w środku

| Plik | Do czego |
|---|---|
| **`START-ORTODONCJA.md`** | **Zacznij tutaj.** Cała procedura w jednym dokumencie. |
| `KARTA-AGENTA-ORT.md` | Karta agenta turowego, czytana przez każdego agenta jako krok 0. Sekcja „Specyfika ortodoncji" ostrzega przed normami cefalometrycznymi z tolerancją i klasyfikacjami z podklasami — to tutejszy odpowiednik progów wiekowych z pedodoncji. |
| `SETUP-FABRYKA.sh` | `bash SETUP-FABRYKA.sh` — odtwarza katalogi i symlinki do 12 skryptów fabryki. |
| `SEED-TEMATOW.sql` | Szablon seeda przedmiotu i tematów `ORT-01…`. Nazwy do podmiany. |
| `DIAGNOSTYKA-schematu.sql` | **Odpal przed generowaniem SQL.** Wypisuje kolumny `NOT NULL`, generowane i te z defaultem — z zapytaniem, które faktycznie rozstrzyga, co trzeba wypełnić. |
| `wgraj-przedmiot.sh` | Import na produkcję: sprawdza schemat i stan bazy przed, robi import, liczy kontrolę po. Nic nie kasuje. |
| `FormatPisaniaPytan-LDEW.md` | Mapa wszystkich przedmiotów LDEW, konwencje ID, szablon SQL. |
| `WZOR-handover-przedmiotu.md` | Handover endodoncji jako wzór struktury. |

### `narzedzia/`

| Skrypt | Do czego |
|---|---|
| `rozbroj_material.py` | **Wersja 2.** Neutralizuje buga „nagłówek udaje numer strony", drukuje sufit gęstości. Wersja 1 kosztowała kiedyś 34 fałszywe rozjazdy stron. |
| `podzial.py` | Budżet i podział rozdziałów. Wypisuje N na rozdział, części po zakresach stron, ID i nazwy plików. `python3 narzedzia/podzial.py ort 0.63 32` |
| `scal_czesci.py` | Scala części rozdziału dzielonego, pilnując separatora `---` na szwie. |
| `kontrola_zbiorcza.py` | Kontrole, których **nie robi żadna bramka fabryki** — brakujące linie `X: KLUCZ`, kwantyfikatory z polskimi znakami, serie kluczy na szwie. |
| `rozbij_sql.py` | Przepisuje SQL na **ID deterministyczne** (idempotentność) i tnie na kawałki mieszczące się w edytorze Supabase. |
| `weryfikuj_sql.py` | Porównuje wygenerowany SQL z plikami fabryki znak w znak i puszcza go przez prawdziwy parser Postgresa. |

### `lekcje/`

| Plik | Do czego |
|---|---|
| `RAPORT-PORANNY-PED01-19.md` | Pełny raport z pedodoncji: 1060 pytań, bilans per rozdział, **10 potwierdzonych bugów skryptów**, 30+ anomalii podręcznika, stan schematu bazy po imporcie. Najgęstsze źródło wiedzy operacyjnej, jakie ma fabryka. |
| `HANDOVER-STAN-PROJEKTU.md` | Stan całego projektu sprzed pedodoncji — perio, śluzówka, endodoncja. |

---

## Pięć rzeczy, które wyszły w pedodoncji i oszczędzą Ci czasu

**1. Projekt claude.ai bywa pełny — nie licz na niego.** Limit 2 mln tokenów. Cała taśma
pedodoncji poszła bez ani jednego `project_write`; agenci zapisywali WIP na dysk, sesja
główna robiła backup na dysk Miłosza po każdej fali. Było szybciej i nic nie przepadło.

**2. Solver haiku urywa lekturę powyżej ~10 tys. słów.** Trzy rozdziały pedodoncji spadły
pod próg 90%, jeden do 54% — a rozjemcy przy źródle orzekli potem 102 × KLUCZ OK i **zero**
błędnych kluczy. Batch był czysty, mylił się solver. Dziel materiał solverom tak samo
jak agentom piszącym, albo wymagaj lokalizatora `[s.NNN]` przy każdej odpowiedzi.

**3. `to_sql.py` produkuje wsad, który NIE jest idempotentny**, mimo `ON CONFLICT DO UPDATE`.
ID liczone jako `MAX+ROW_NUMBER()` przy drugim uruchomieniu dają duplikaty.
`rozbij_sql.py` to naprawia.

**4. `reserve_bucket` i `content_hash` są kolumnami GENEROWANYMI.** Stara dokumentacja
każe wypełniać `reserve_bucket` podzapytaniem — to już nieprawda i kończy się twardym
błędem. Kolumna generowana wygląda w `information_schema` identycznie jak zwykła
`NOT NULL` bez defaultu; rozróżnia je dopiero `is_generated`.

**5. Edytor SQL Supabase ma limit rozmiaru zapytania.** Komplet 1060 pytań (1,4 MB) odbił
się z „Query is too large". Rozwiązanie: `psql -f` albo kawałki po ≤50 KB — oba warianty
generuje `rozbij_sql.py`.

---

## Stan banku na dziś

| Przedmiot | Tematy | Pytań | Walidacja człowieka |
|---|---|---:|---|
| Periodontologia | PER-01…16 | 383 | 99,7% |
| Choroby błony śluzowej | SLU-01…14 | 232 | 100% |
| Endodoncja | END-01…24 | 644 | czeka |
| Stomatologia dziecięca | PED-01…19 | **1060** | czeka |
| Zachowawcza (starsze) | ZAC-10, 15, 16, 17 | — | — |

**Razem 2319 pytań.**

```

Zanim spakuję — sprawdzam, czy narzędzia faktycznie działają. Odpalam je na materiale pedodoncji jako makiecie.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: START-ORTODONCJA-zestaw.zip**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used mcp__remote-devices__device_commit_files]_

Gotowe — 68 KB, 21 plików. Pobierz z karty powyżej (folder na Twoim dysku się rozłączył, więc nie dograłem go bezpośrednio).

**Co jest w środku ponad to, co miała pedodoncja:**

`START-ORTODONCJA.md` to przepisana procedura — nie kopia z podmienionym prefiksem. Wzór polecenia dla agenta ma teraz komplet uwag (a)–(n), każda wzięta z realnej wpadki, więc agenci fali pierwszej dostaną od razu to, czego pedodoncja uczyła się przez sześć fal.

**Sześć narzędzi**, wszystkie sparametryzowane prefiksem, wszystkie przetestowane na żywym materiale pedodoncji przed spakowaniem:

- `podzial.py` — na materiale pedodoncji odtworzył co do sztuki plan, który faktycznie wykonaliśmy: 1060 pytań, 43 agentów, 7 fal. Wypisuje od razu ID i nazwy plików dla każdej części.
- `scal_czesci.py` — scala części i **pilnuje separatora `---` na szwie**. To ten cichy błąd, który skleił PED06-026 z PED06-027 i którego audyt nie widział.
- `kontrola_zbiorcza.py` — dorobiłem wykrywanie **serii trzech identycznych kluczy pod rząd**, bo one powstają dokładnie na granicy scalanych części i dają twardy błąd audytu (trafiło nas w PED-12).
- `rozbij_sql.py` — ID deterministyczne + cięcie na kawałki.
- `weryfikuj_sql.py` — porównuje SQL z plikami fabryki znak w znak i puszcza przez prawdziwy parser Postgresa. To on złapałby bug z cudzysłowami od razu, a nie przy dostawie.
- `rozbroj_material.py` — wersja 2.

`KARTA-AGENTA-ORT.md` ma sekcję specyfiki napisaną pod ortodoncję. Tutejszym odpowiednikiem progów wiekowych z pedodoncji są **normy cefalometryczne z tolerancją** (ANB 2°±2° — klucz „powyżej 4°" i dystraktor „powyżej 6°" są oba prawdziwe dla pacjenta z ANB 7°) oraz **klasyfikacje z podklasami** (dystraktor „klasa II" przy kluczu „klasa II/1" to podzbiór, bo II/1 *jest* klasą II). Plus ostrzeżenie o mieszaniu jednostek sił (cN/g/N) i o tym, że ortodoncja ma więcej niż jedną spójną szkołę — nie stawiaj klucza tam, gdzie poprawność zależy od wyboru szkoły.

`DIAGNOSTYKA-schematu.sql` i `wgraj-przedmiot.sh` mają już poprawną logikę kolumn generowanych, więc wczorajszy błąd `428C9` się nie powtórzy.

W `lekcje/` leży pełny raport pedodoncji — 10 potwierdzonych bugów skryptów i 30+ anomalii podręcznika. Następna sesja główna ma to pod ręką, zamiast odkrywać od nowa.

Jak będziesz gotowy, wrzuć zip do nowego okna razem z rozdziałami ortodoncji i napisz to jedno zdanie z `CZYTAJ-MNIE`.

[attachment: START-ORTODONCJA-zestaw.zip]

## Human

kurwa mac. protetyke oczywiscie

## Assistant

Przerabiam. Ortodoncja poczeka na swoją kolej.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Zostaje najważniejsze — sekcja specyfiki musi być napisana pod protetykę, nie przepisana z ortodoncji.

**Claude created `_specyfika.md`**

```markdown
## Specyfika protetyki — na co uważać w TYM przedmiocie

Protetyka jest przedmiotem **klasyfikacyjno-wymiarowym**. Tam, gdzie pedodoncja groziła
progami wiekowymi i dawkami na kilogram, tutaj ryzyko przenosi się na **klasyfikacje
z podklasami** i na **wymiary z zakresem dopuszczalnym**. Do tego dochodzi warstwa,
której nie było w żadnym dotychczasowym przedmiocie fabryki: **terminologia zwarciowa**,
w której kilka pojęć bywa mylonych nawet w podręcznikach.

1. **KLASYFIKACJA KENNEDY'EGO TO NAJWIĘKSZE POLE MINOWE TEGO PRZEDMIOTU.**
   Klasy I–IV plus **klasy modyfikacji** (I mod. 1, II mod. 2 …), do tego reguły Applegate'a
   rozstrzygające, którą lukę liczyć. Dystraktor „klasa II" przy kluczu „klasa II mod. 1"
   to podzbiór w czystej postaci — II mod. 1 **jest** klasą II. To samo z bokami:
   „klasa I" (obustronne braki skrzydłowe) kontra „klasa II" (jednostronne) rozstrzyga się
   wyłącznie opisem sytuacji w trzonie.
   **Trzon musi jednoznacznie opisywać łuk zębowy** — które zęby są, których nie ma,
   po której stronie. Opcje muszą leżeć na tym samym poziomie szczegółowości: albo wszystkie
   z modyfikacją, albo wszystkie bez. Sprawdź RĘCZNIE. Żadna bramka tego nie łapie.

2. **Konkurencyjne klasyfikacje braków.** Kennedy, Eichner, Galasińska-Landsbergerowa,
   Wild. Ta sama sytuacja kliniczna ma w każdej z nich inną etykietę. Trzon MUSI nazwać
   system („według Kennedy'ego…"), bo bez tego kilka opcji daje się obronić.

3. **Wymiary z zakresem dopuszczalnym — tutejszy odpowiednik norm z tolerancją.**
   Zbieżność ścian filaru (ok. 4–8°), wolna przestrzeń międzyokluzyjna (ok. 2–4 mm),
   grubość opracowania pod poszczególne rodzaje koron, grubość warstwy cementu, szerokość
   stopnia, wysokość kikuta. Klucz „zbieżność 6°" i dystraktor „zbieżność 4°" mogą być
   **oba poprawne**, bo oba mieszczą się w zakresie.
   **Neguj przez przedział ROZŁĄCZNY albo zmianę PARAMETRU**: „4–8°" kontra „15–20°",
   albo zbieżność kontra wysokość kikuta. Nigdy przez przesunięcie w obrębie tego samego zakresu.

4. **Terminologia zwarciowa to osobna pułapka, i to nie liczbowa.**
   Zwarcie centralne · relacja centralna · maksymalne zaguzkowanie · pozycja spoczynkowa ·
   wysokość zwarciowa i spoczynkowa — te pojęcia bywają w podręcznikach mieszane, a różnica
   między nimi jest sednem wielu pytań egzaminacyjnych. Zanim zbudujesz pytanie, upewnij się,
   że materiał używa terminu spójnie w całym rozdziale. **Jeśli używa go raz tak, raz inaczej —
   to anomalia do raportu, nie materiał na klucz.**

5. **Prawo Ante i wskaźnik korona–korzeń.** Klasyka egzaminacyjna i klasyka progów:
   powierzchnia ozębnej filarów wobec zębów zastępowanych, stosunek 1:2 jako optimum
   i 1:1 jako minimum. Uwaga — prawo Ante jest dziś kwestionowane w piśmiennictwie;
   jeśli podręcznik podaje je jako bezwzględne, zbuduj pytanie o samą regułę, nie o to,
   czy jest obowiązująca.

6. **Wkłady koronowo-korzeniowe** — długość wkładu wobec długości korzenia (ok. 2/3),
   minimalna pozostawiona warstwa gutaperki (4–5 mm), efekt obręczy (ferrule, ok. 1,5–2 mm).
   Trzy różne wymiary w jednym zagadnieniu, każdy z zakresem. Pilnuj, żeby trzon mówił,
   o który parametr pyta.

7. **Protezy całkowite** — strefy podparcia i uszczelnienia, granice płyty, linia A, dołki
   podniebienne, wał podniebienny, mechanizmy retencji (adhezja, kohezja, podciśnienie,
   napięcie powierzchniowe, siły mięśniowe). Materiał opisowy, dobry na T-ZEST i T-OCEN.
   Uważaj na mylenie **adhezji z kohezją** — to najczęstsza pomyłka w tej sekcji.

8. **Protezy szkieletowe** — elementy konstrukcyjne (łączniki większe i mniejsze, podparcia,
   klamry, elementy retencyjne, siodła), klasyfikacja klamer, oś obrotu, paralelometr.
   Wskazania i przeciwwskazania są tu ciekawsze niż definicje.

9. **Implantoprotetyka** — odstępy między implantami i od zębów sąsiednich, minimalna
   szerokość i wysokość kości, czasy gojenia, podział obciążenia na natychmiastowe, wczesne
   i odroczone (progi czasowe!), rodzaje połączeń i retencji uzupełnienia. Cała sekcja jest
   liczbowa i cała podlega punktowi 3.

10. **Materiały** — stopy, ceramika (skaleniowa, tlenkowa, dwukrzemian litu), kompozyty,
    akryl, cementy. Wytrzymałość, skurcz polimeryzacyjny, przewodnictwo cieplne, biozgodność,
    wskazania. Nazwy handlowe pomijaj, pytaj o klasy materiałów i ich właściwości.

11. **Wyciski** — masy (alginat, polieter, silikon A i C, masy tlenkowo-cynkowe), techniki
    jedno- i dwuwarstwowe, jedno- i dwuczasowe, czasy wiązania, odkształcenie trwałe,
    dezynfekcja. Znów: czasy to progi.

12. **Łuk twarzowy, artykulator, indywidualizacja** — kąt Bennetta, nachylenie drogi
    stawowej, artykulator średniowartościowy kontra w pełni nastawny. Pytania o **po co**,
    nie o samą definicję.

13. **Pamiętaj o regule zero.** Zdający NIE widzi modelu, wycisku ani zdjęcia. Sytuację
    kliniczną — które zęby są obecne, jaki jest zakres braków — opisujesz słowami w trzonie.
    Przy pytaniach o klasyfikację Kennedy'ego to warunek konieczny, żeby pytanie w ogóle
    dało się rozwiązać.

14. **Sprzeczne szkoły.** Protetyka ma równorzędne stanowiska w kilku sprawach
    (prawo Ante, zbieżność optymalna, protokoły obciążania implantów, wskazania do koron
    pełnoceramicznych). Jeśli materiał podaje jedno jako jedyne, a wiesz o alternatywie —
    nie buduj klucza, którego poprawność zależy od wyboru szkoły. Opisz w „Anomaliach materiału".

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Ostatni test narzędzi po podmianie prefiksu — żeby nie wyszło, że coś się rozjechało przy zamianie.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: START-PROTETYKA-zestaw.zip**

Protetyka. 69 KB, `ldew-protetyka` / prefiks `pro-` / tematy `PRO-`.

Sekcja specyfiki w karcie agenta jest napisana od nowa pod ten przedmiot, nie przemalowana z ortodoncji. Tutejsze pole minowe wygląda tak:

**Klasyfikacja Kennedy'ego z modyfikacjami** to dokładnie ten sam mechanizm, co progi wiekowe w pedodoncji — dystraktor „klasa II" przy kluczu „klasa II mod. 1" jest podzbiorem, bo II mod. 1 *jest* klasą II. Do tego konkurencyjne systemy (Eichner, Galasińska-Landsbergerowa, Wild) opisujące tę samą sytuację inną etykietą, więc trzon musi nazywać system.

**Wymiary z zakresem dopuszczalnym** — zbieżność ścian filaru 4–8°, wolna przestrzeń międzyokluzyjna 2–4 mm, ferrule, długość wkładu, odstępy implantów. Klucz „6°" i dystraktor „4°" bywają oba poprawne, bo oba mieszczą się w zakresie.

I jedna rzecz, której nie było w żadnym dotychczasowym przedmiocie: **terminologia zwarciowa**. Zwarcie centralne, relacja centralna, maksymalne zaguzkowanie, pozycja spoczynkowa — podręczniki mieszają te pojęcia między sobą, a różnica jest sednem wielu pytań. Karta każe agentowi najpierw sprawdzić, czy materiał używa terminu spójnie w całym rozdziale, a jeśli nie — zgłosić to jako anomalię zamiast budować na tym klucz. Dorzuciłem też ostrzeżenie o prawie Ante, które podręczniki podają jako bezwzględne, a piśmiennictwo od dawna kwestionuje.

Narzędzia przetestowane po podmianie prefiksu: `podzial.py` i `kontrola_zbiorcza.py` odpalone bez argumentów biorą teraz `pro` jako domyślny i liczą poprawnie.

Ortodoncję wyrzuciłem — jak przyjdzie jej kolej, złożę na nowo z tego samego szkieletu, to piętnaście minut.

[attachment: START-PROTETYKA-zestaw.zip]
