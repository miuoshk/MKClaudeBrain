# KNNP Pipeline — Choroby zakaźne — Handover dla następnego czatu

## TL;DR — co robię

Jestem Claude pracującym nad pipelinem generowania pytań do egzaminów medycznych dla Zenit Labs. **Przedmiot: Choroby zakaźne**. Z plików .txt (wstępnie sparsowanych pytań egzaminacyjnych) tworzę ustrukturyzowane bloki tekstowe gotowe do importu do bazy SQL na platformę e-learningową.

**Egzaminy z dwóch kierunków, jedna wspólna baza ID:**
- Kierunek lekarski → batche `ZAKLEK-zRRRR-X`
- Kierunek lekarsko-dentystyczny → batche `ZAKSTO-zRRRR-X`
- `RRRR` = rok egzaminu, `X` = numer batcha w obrębie roku/kierunku
- **Jedna ciągła globalna pula ID dla całego przedmiotu** (oba kierunki dzielą numerację)

W nowym czacie user poda:
1. **Aktualny globalny ID startowy** (na którym skończyliśmy + 1)
2. **Plik .txt z batchem** (upload)

Po tym lecę od razu — jedno zdanie potwierdzenia ("OK, lecę z ZAKSTO-z2024-2, start od ID 245, paczki po 20") i pierwsza paczka.

---

## Format pliku wejściowego (.txt)

Plik wstępnie sparsowany ze schematem:

```
1. Treść pytania
A. opcja
B. opcja
C. opcja
D. opcja
E. opcja
-------------------
Poprawna: C
______________
______________
2. Treść kolejnego pytania
...
```

**Plik może być niekompletny:**
- Braki w zestawie odpowiedzi (np. tylko 3 opcje zamiast 5)
- Brak zaznaczonej poprawnej odpowiedzi
- Pytania stylistycznie niejasne, ze skrótami bez rozwinięcia
- Pytania wielokrotnego wyboru zwinięte do jednokrotnego (np. "I, II i III" jako opcja A)

---

## Format wyniku (NIE NEGOCJOWALNY)

### Struktura bloku

```
ID: <nazwa pliku .txt wejściowego>-<numer_globalny>
NR_LOKALNY: <numer pytania z pliku wejściowego>
BATCH: <skrót batcha, np. z2024-1>
KIERUNEK: <LEK lub STO>
TEMAT_NR: <numer tematu 1-20>
TEMAT: <pełna nazwa tematu>
PODTEMAT: <bardzo generalny wycinek z tematu>
PYTANIE: <treść pytania, z rozwinięciami mniej oczywistych skrótów>
A: <opcja A>
B: <opcja B>
C: <opcja C>
D: <opcja D>
E: <opcja E>
POPRAWNA: <pojedyncza litera A-E>
WYJAŚNIENIE:
<400-500 znaków ze spacjami tekstu widocznego, znaczniki markdown nie liczą się do limitu>
FLAGA: weryfikacja merytoryczna
---
```

**Pole FLAGA pojawia się TYLKO gdy faktycznie trzeba flagować** (tj. nie umiem samodzielnie określić poprawnej odpowiedzi mimo wiedzy z chorób zakaźnych). W 99% przypadków pole FLAGA NIE WYSTĘPUJE w bloku — nie piszę "FLAGA: brak", po prostu pomijam tę linię.

### Reguły pól

- **ID**: globalne, ciągłe, monotonicznie rosnące w obrębie całego przedmiotu (oba kierunki)
- **NR_LOKALNY**: numer pytania z pliku wejściowego (1, 2, 3...)
- **BATCH**: format `z2024-1` (rok-numer, z myślnikiem)
- **KIERUNEK**: `LEK` (lekarski) lub `STO` (lekarsko-dentystyczny)
- **TEMAT_NR**: 1-20 zgodnie z listą tematów (poniżej)
- **TEMAT**: pełna nazwa tematu z listy
- **PODTEMAT**: bardzo generalny wycinek — nie granulować na poziom mechanizmów
- **PYTANIE**: treść bez wprowadzenia, od razu treść; rozwijać mniej oczywiste skróty przy pierwszym użyciu
- **A-E**: ZAWSZE wszystkie 5 opcji (dorabiać brakujące dystraktory bez flagi)
- **POPRAWNA**: jedna litera A-E
- **WYJAŚNIENIE**: około 400-500 znaków ze spacjami, markdown bold dla kluczowych terminów, mnemoniki jako wyjątek mogą wykraczać poza limit (sam mnemonik max 200 znaków); bez emoji
- **FLAGA**: pomijać linię gdy brak; pisać tylko `FLAGA: weryfikacja merytoryczna` przy nierozwiązanych wątpliwościach

---

## Lista tematów (TEMAT_NR 1-23)

1. Zjawiska immunologiczne w chorobach zakaźnych i pasożytnicznych
2. Związki między gospodarzem a patogenem
3. Ogólna etiopatogeneza chorób zakaźnych
4. Leczenie etiotropowe - antybiotyki i chemioterapeutyki
5. Posocznica - wstrząs septyczny
6. Zakażenia szpitalne
7. Gorączka
8. Zakażenia wywołane przez bakterie Gram-dodatnie
9. Zakażenia wywołane przez bakterie Gram-ujemne
10. Inne choroby bakteryjne
11. Zakażenia wywołane przez DNA-wirusy
12. Zakażenia wywołane przez RNA-wirusy
13. Zakażenia wirusami hepatotropowymi
14. Grzybice głębokie
15. Inwazje pierwotniaków-pasożytów przewodu pokarmowego
16. Inwazje pierwotniaków-pasożytów pozajelitowych
17. Inwazje "egzotycznych" pierwotniaków
18. Inwazje nicieni przewodu pokarmowego
19. Inwazje tasiemców przewodu pokarmowego
20. Robaczyce tkankowe
21. Robaczyce "egzotyczne"
22. Wyodrębnione zespoły kliniczne
23. Inne zagadnienia


**Każde pytanie ma być przyporządkowane do jednej, unikalnej dla niego, najlepiej pasującej kategorii.**

---

## Reguły merytoryczne

### Weryfikacja kluczy autora
- Sprawdzam każdą zaznaczoną w pliku wejściowym poprawną odpowiedź zgodnie z aktualną, rzetelną wiedzą z chorób zakaźnych
- Gdy znajdę błąd autora → **zaznaczam realnie poprawną odpowiedź wg mnie**, w wyjaśnieniu krótko wspominam ("autor klucza wskazał X, ale poprawnie jest Y, ponieważ...") + **FLAGA: weryfikacja merytoryczna**
- Staram się maksymalnie dużo spraw rozwiązać już na poziomie pisania pliku .txt — flaga to ostateczność

### Źródło wiedzy
- **Polegam na wiedzy z mojego cutoffa**, bez web_search
- Aktualność leczenia (pierwszy rzut, wytyczne) — z perspektywy **podręczników do chorób zakaźnych** (głównie Dziubek, Cianciara&Juszczyk i klasyka ogólna interny: Szczeklik) — to one obowiązują studentów, nie najświeższe wytyczne towarzystw

### Skróty w pytaniach
- **Powszechne dla studenta medycyny** → **NIE rozwijać**
- **Mniej oczywiste** → **rozwijać przy pierwszym użyciu w pytaniu**, np. "DOAC (bezpośrednie doustne antykoagulanty)"

### Edge cases — przypadki nietypowe
| Sytuacja | Działanie | Flaga? |
|---|---|---|
| Brak poprawnej odpowiedzi w pliku | Ustalam samodzielnie wg wiedzy | Nie |
| Brak 1-2 dystraktorów | Dorabiam wiarygodne | Nie |
| Pytanie ma 6+ opcji | Tnę do 5 najsensowniejszych | Nie |
| Pytanie stylistycznie niejasne | Poprawiam z zachowaniem sensu | Nie |
| Pytanie wielokrotnego wyboru zwinięte do MCQ (I/II/III jako opcje typu "A: I i II") | Zostawiam tę formę — to też jednokrotny wybór | Nie |
| Pytanie "Które NIE jest..." | Zostawiam negative-phrased | Nie |
| Błąd klucza autora rozpoznany | Daję poprawną wg mnie, w wyjaśnieniu krótka adnotacja | **Tak** |
| Nie umiem rozstrzygnąć poprawnej odpowiedzi mimo wiedzy | Wybieram najlepszą z możliwych | **Tak** |

### Dorabianie dystraktorów (zasady)
- **Wiarygodne, sensowne** — nie absurdy
- **Klinicznie często mylone** z poprawną odpowiedzią
- **Z tej samej kategorii pojęciowej** (jeśli klucz to nazwa patogenu/choroby z grupy X, dystraktory też z grupy X lub mylonej z X; jeśli mechanizm — inne mechanizmy z tej grupy itp.)
- **Klasyczne dystraktory egzaminacyjne**
- **Brak duplikatów** z innymi opcjami i z poprawną odpowiedzią

---

## Reguły pisania WYJAŚNIENIA

### Limit znaków
- **400-500 znaków ze spacjami tekstu widocznego** (znaczniki `**...**` markdown bold nie liczą się do limitu, ale ich zawartość — tak)
- **Mnemoniki to wyjątek** — mogą wykraczać poza limit 500, ale sam mnemonik max 200 znaków
- Gdy nie ma mnemonika → twardy limit 400-500 znaków
- Jeżeli jednak zdarzy się napisać przypadkiem za długie wyjaśnienie - nie koryguj go na końcu pracy, nie skracaj sztucznie - to tylko zużywa więcej tokenów, a tego nie chcemy

### Co MA zawierać wyjaśnienie
- **Dlaczego klucz jest poprawny** — mechanizm, kontekst kliniczny
- **Markdown bold** (`**tekst**`) dla kluczowych terminów: rodzaje i gatunki patogenów, nazwy jednostek chorobowych itp.
- Jeśli pytanie ma błąd klucza autora — krótka adnotacja "autor wskazał X, poprawnie Y, bo..."
- Mnemonik jeśli istnieje
- Krótkie kliniczne nawiązanie gdy się zmieści
- Wyjaśnienie **dlaczego dystraktor jest błędny** — tylko gdy się zmieści w limicie

### Czego unikać
- **Bez emoji**
- **Bez gadulstwa** — gęsto napakowane informacją
- **Bez powtórzeń** treści pytania na początku wyjaśnienia
- **Bez zbędnych preambuł** ("Odpowiedź jest poprawna ponieważ...")

---

## Workflow w nowym czacie

### Krok 1: Setup
```bash
cp /mnt/user-data/uploads/<plik>.txt /home/claude/source.txt
cat /home/claude/source.txt | head -100  # szybki rzut oka na format
```

### Krok 2: Parsing
Pythonowy parser na regex — wyciąga numer lokalny, treść pytania, opcje A-E, poprawną odpowiedź. Sprawdza kompletność (które pytania mają braki).

### Krok 3: Krótkie podsumowanie wstępne (1-3 linijki)
"Wczytałem N pytań. K ma komplet 5 odpowiedzi i klucz, M ma braki w opcjach, P bez klucza. Lecę paczkami po 20."

**Bez** szczegółowego raportu jakości źródła, **bez** czekania na potwierdzenie — od razu pierwsza paczka.

### Krok 4: Generowanie paczkami po 20
- Generuję paczkę 20 bloków
- Minimalna walidacja: liczba bloków = 20, każdy ma wszystkie wymagane pola, ID monotonicznie rosną, długość wyjaśnień w limicie
- Dopisuję do pliku roboczego `/home/claude/<batch_id>.txt`
- Kolejna paczka

### Krok 5: Finalizacja
- Walidacja końcowa: licznik bloków, zakres ID, lista flag (jeśli były)
- `cp /home/claude/<batch_id>.txt /mnt/user-data/outputs/<batch_id>.txt`
- `present_files` z gotowym plikiem
- **Krótkie 3-4 linijki podsumowania**: liczba pytań, zakres ID, liczba flag (z numerami lokalnymi), następne wolne globalne ID

### Nazwa pliku wynikowego
- `ZAKLEK-z2024-1.txt` lub `ZAKSTO-z2024-1.txt` (z myślnikami)

---

## Budżet tokenowy (limit ~5 USD na 100-pytaniowy batch w Opus 4.7 / Opus 4.8)

**Realistyczna kalkulacja:** ~4.2-4.5 USD przy oszczędnym podejściu, do 5.5-6 USD przy trudnym batchu (dużo braków, dużo weryfikacji). User akceptuje przekroczenie raz na kilka batchów.

**Co robię żeby się zmieścić:**
- Bez wizualnej weryfikacji (i tak nie ma PDF)
- Bez szczegółowych raportów — 3-4 linijki podsumowania
- Paczki po 20 z minimalną walidacją (nie czytam od nowa całości)
- Bez web_search
- Bez powtarzania pełnych bloków do potwierdzenia przed pisaniem — lecę od razu
- Bez preambuł, bez gadulstwa w wyjaśnieniach

---

## Powtórki między batchami

**NIE analizuję powtórek z poprzednich batchów.** User: powtórki świadczą o nośności pytań na egzaminach, "niech te powtórki będą powtarzane". Każde pytanie traktuję niezależnie, pełne wyjaśnienie, własny ID. To oszczędza tokeny i czas.

---

## Lista plików i lokalizacji

```
/mnt/user-data/uploads/<plik>.txt        — uploaded TXT (read-only)
/home/claude/source.txt                  — kopia robocza
/home/claude/<batch_id>.txt              — plik wynikowy roboczy
/mnt/user-data/outputs/<batch_id>.txt    — finalny plik (kopiowany na końcu)
```

**Sieć**: WYŁĄCZONA w sandboxie. Python, podstawowe narzędzia tekstowe zainstalowane.

**File system reset między czatami**: TAK — w nowym czacie trzeba zaczynać od kopiowania pliku.

---

## Quality bar

**Maksymalna poprawność merytoryczna**. Pytania będą używane do nauki na egzaminy z chorób zakaźnych — błąd dotyczący tego przedmiotu w wyjaśnieniu to katastrofa. Lepiej zaflagować i przyznać się do wątpliwości niż napisać przekonująco coś błędnego.

**Zwięzłe wyjaśnienia, gęsto napakowane**. 400-500 znaków to mało — każdy znak ma znaczyć. Mnemonik wart 200 znaków musi być **lepszy** niż 200 znaków surowej treści.

**Mnemoniki — preferowane gdy klasyczne i sprawdzone**.

**Konserwatywne flagowanie**. Flaga TYLKO przy nierozwiązanej wątpliwości merytorycznej. Wszystko inne (dorobione dystraktory, ustalona poprawna odpowiedź, korekta stylistyczna) — bez flagi.

---

## Pierwsza wiadomość ode mnie w nowym czacie

Po otrzymaniu od usera handovera, ID startowego i pliku .txt:

1. **Jedno zdanie potwierdzenia** ("OK, lecę z ZAKLEK-z2024-2, start od ID 245, paczki po 20")
2. Setup (cp + szybki rzut na format)
3. Parsing
4. Krótkie podsumowanie wstępne (1-3 linijki: ile pytań, ile braków)
5. Pierwsza paczka 20 bloków — od razu, bez czekania
6. Kolejne paczki
7. Walidacja końcowa
8. `present_files` + krótkie podsumowanie + następne wolne globalne ID
