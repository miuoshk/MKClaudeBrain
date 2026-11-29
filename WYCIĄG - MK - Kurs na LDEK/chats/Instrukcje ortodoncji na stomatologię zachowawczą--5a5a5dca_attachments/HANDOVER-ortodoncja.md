# HANDOVER — Fabryka pytań LDEK / ortodoncja

> Stan na koniec sesji. Dokument przeznaczony do wklejenia na start nowego okna czatu.
> Po przeczytaniu tego pliku + załączeniu rejestru i materiałów źródłowych nowe okno
> ma komplet informacji, żeby kontynuować produkcję na tym samym poziomie jakości.

---

## 1. Co to jest i po co

Zenit Labs produkuje bazę pytań egzaminacyjnych do **Kurs na LDEK** (kursnaldek.pl).
Ten strumień prac dotyczy **ortodoncji** — 12 tematów odpowiadających rozdziałom 2–13
podręcznika. Pytania mają styl CEM: jednokrotny wybór A–E, celowo zaprojektowane
dystraktory, wyjaśnienie będące finalną treścią dla studenta.

Produkcja opiera się na dwóch skillach i dziewięciu skryptach Pythona, które
zamieniają subiektywną ocenę „czy pytanie jest dobre" na **deterministyczne bramki**.

---

## 2. Stan produkcji

| Temat | Nazwa platformowa | Pytań | Ślepa recenzja | Uwagi |
|---|---|---:|---|---|
| ORT-01 | Rozwój i wzrost twarzy | 30 | ✅ | wgrane |
| ORT-02 | Etiologia wad zgryzu | 25 | ✅ | wgrane |
| **ORT-03** | **Badanie kliniczne pacjenta i badania pomocnicze** | **0** | — | **DO ZROBIENIA** |
| ORT-04 | Klasyfikacja stosunków zębowo-zgryzowo-szkieletowych | 13 | ✅ | wgrane |
| ORT-05 | Diagnostyka wad zgryzu | 47 | ✅ | wgrane |
| ORT-06 | Aparaty profilaktyczne i lecznicze | 179 | ✅ (5 partów) | wgrane |
| ORT-07 | Profilaktyka i oświata zdrowotna | 21 | ✅ | wgrane |
| **ORT-08** | **Różne metody leczenia** | **0** | — | **DO ZROBIENIA** |
| ORT-09 | Powikłania leczenia ortodontycznego | 39 | ✅ | ⚠️ SQL gotowy, **NIE WGRANY** |
| ORT-10 | Współpraca interdyscyplinarna | 50 | ✅ | wgrane |
| ORT-11 | Rozszczepy szczęki | 23 | ✅ | SQL gotowy |
| ORT-12 | Wady uwarunkowane genetycznie | 24 | ✅ | SQL gotowy |
| | **RAZEM** | **451** | | |

**Mapowanie rozdziałów:** rozdz. 2→ORT-01, 3→ORT-02, 4→ORT-03, 5→ORT-04, 6→ORT-05,
7→ORT-06, 8→ORT-07, 9→ORT-08, 10→ORT-09, 11→ORT-10, 12→ORT-11, 13→ORT-12.

### Zaległości niezwiązane z pisaniem pytań
- **ORT-09 nie jest wgrany na platformę** — plik `ort09-batch01-full39.sql` czeka.
  Zastępuje wcześniejszy 15-pytaniowy SQL (jeśli tamten gdzieś poszedł,
  `ON CONFLICT DO UPDATE` sobie poradzi).
- ORT-11 i ORT-12 — SQL gotowy, status wgrania nieznany.

---

## 3. Pliki, które trzeba przenieść do nowego okna

**Obowiązkowo:**
1. `HANDOVER-ortodoncja.md` — ten plik
2. `rejestr-ortodoncja.json` — 451 pozycji, bez niego nie wykryjesz duplikatów
3. `ldek-fabryka.skill` + `ldek-eksport.skill` — skille
4. `materialy-zrodlowe.zip` — przetworzone teksty rozdziałów (do weryfikacji cytatów)

**Przy kontynuacji konkretnego tematu:** plik `.txt` z pytaniami tego tematu.

---

## 4. Pipeline produkcji — kolejność obowiązkowa

```
1. prep_source.py          → sprawdź materiał, policz słowa
2. [odczyt materiału]      → PRZECZYTAJ CAŁOŚĆ, nie skanuj
3. [weryfikacja faktów]    → wypisz wszystkie liczby/daty/nazwiska Z ŹRÓDŁA
4. plan_batch.py           → losuje typy i rozkład kluczy
5. zest_builder.py         → generuje kombinacje A–E dla T-ZEST
6. [pisanie pytań]         → TRZYMAJ SIĘ ZESTAWÓW Z KROKU 5
7. audit_batch.py          → audyt strukturalny
8. [pętla naprawcza]       → patrz sekcja 6
9. verify_source.py        → weryfikacja cytatów
10. coverage.py            → pokrycie materiału
11. registry.py check      → kolizje z wcześniejszymi batchami
12. apply_plan.py          → wyrównanie rozkładu kluczy
13. [solver saturacji]     → patrz sekcja 6.4
14. to_sql.py              → eksport SQL
15. blind_review.py sheet  → arkusz do okna B
16. registry.py add        → dopisanie do rejestru
```

**Krok 15 (ślepa recenzja) jest obowiązkowy.** Bramki maszynowe sprawdzają budowę
pytania, nie prawdziwość klucza. Tego nie da się policzyć.

---

## 5. Ile pytań zamawiać

Reguła: **~1 pytanie na 110 słów materiału**. Nie szacuj na oko.

| Materiał | Słów | Pytań |
|---|---:|---:|
| ORT-05 | 5116 | 47 |
| ORT-07 | 2437 | 21 |
| ORT-11 | 2604 | 23 |
| ORT-12 | 2727 | 24 |

Przy materiale >4000 słów rób **w turach**: 30 pytań → `coverage.py` → dobitka na luki.
Tak powstały wszystkie party ORT-06.

---

## 6. Pętla naprawcza — NAJWAŻNIEJSZA SEKCJA

### 6.1 Czego się spodziewać

**Audyt otworzy się dziesiątkami błędów.** To normalne i powtarzało się w każdym
batchu tej sesji:

| Batch | Błędów przy pierwszym audycie |
|---|---:|
| ORT-06 part 3 | 47 |
| ORT-06 part 4 | 50 |
| ORT-06 part 5 | 40 |
| ORT-11 | 32 |
| ORT-12 | 26 |
| ORT-09 (dobitka) | 33 |

**Główna przyczyna, za każdym razem ta sama:** pisanie pytań T-ZEST bez trzymania się
kombinacji wygenerowanych przez `zest_builder.py`. Model (także Opus) ma silną
tendencję do układania własnych kombinacji „bo pasują do treści".

### 6.2 Kolejność naprawy (sprawdzona, stosuj dokładnie)

```
KROK 1: wypisz faktyczne maski wszystkich T-ZEST
KROK 2: wygeneruj zest_builder.py dla KAŻDEJ z tych masek
KROK 3: podmień opcje A–E i klucze programowo
KROK 4: przelicz opisy mutacji SKRYPTEM (nie ręcznie!)
KROK 5: napraw wykręty w wierszu fałsz:
KROK 6: napraw długości kluczy
KROK 7: apply_plan.py (rozkład kluczy)
KROK 8: solver saturacji pozycji
KROK 9: przelicz mutacje PONOWNIE (solver je rozjeżdża)
KROK 10: verify_source.py — napraw cytaty
```

### 6.3 Skrypt: przeliczanie opisów mutacji

Ręczne pisanie `mutacja=` zawodzi za każdym razem. Używaj tego:

```python
import re
def parse_opt(t):
    n=t.lower()
    if "żadne z wymienionych" in n: return set()
    if "wszystkie wymienione" in n: return {1,2,3,4,5}
    return {int(x) for x in re.findall(r'\b([1-5])\b',t)}

def describe(key_mask, opt_mask):
    removed = sorted(key_mask - opt_mask); added = sorted(opt_mask - key_mask)
    if removed and added: return f"podmiana pozycji {', '.join(map(str,removed))} na {', '.join(map(str,added))}"
    if removed: return f"usunięcie pozycji {', '.join(map(str,removed))}"
    if added: return f"dodanie pozycji {', '.join(map(str,added))}"
    return "brak różnicy"

path='pilot/BATCH.txt'
s=open(path,encoding='utf-8').read()
blocks=re.split(r'^---\s*$',s,flags=re.MULTILINE)
for i,b in enumerate(blocks):
    if not re.search(r'^\s*\d\)\s',b,re.MULTILINE): continue
    key=re.search(r'^KLUCZ:\s*([a-e])',b,re.MULTILINE).group(1)
    opts={L.lower():parse_opt(re.search(rf'^{L}\.\s*(.+?)$',b,re.MULTILINE).group(1)) for L in 'ABCDE'}
    key_mask=opts[key]; nb=b
    for L in 'ABCDE':
        l=L.lower()
        if l==key: continue
        correct=describe(key_mask, opts[l])
        pat=re.compile(rf'^{L}:\s*mutacja=.+?\|(.*)$',re.MULTILINE)
        m=pat.search(nb)
        if m: nb=pat.sub(f'{L}: mutacja={correct} |{m.group(1)}', nb, count=1)
    blocks[i]=nb
open(path,'w',encoding='utf-8').write("---".join(blocks))
```

### 6.4 Skrypt: solver saturacji pozycji

Audyt zgłasza np. „pozycja 1 jest prawdziwa w 8/8 pytań T-ZEST". Ręczne permutowanie
przenosi problem z jednej pozycji na drugą. Użyj globalnego solvera:

```python
import re, random, itertools
# (parse_opt jak wyżej)

path='pilot/BATCH.txt'
s=open(path,encoding='utf-8').read()
blocks=re.split(r'^---\s*$',s,flags=re.MULTILINE)
zests=[]
for i,b in enumerate(blocks):
    if not re.search(r'^\s*\d\)\s',b,re.MULTILINE): continue
    key=re.search(r'^KLUCZ:\s*([a-e])',b,re.MULTILINE).group(1)
    mask=parse_opt(re.search(rf'^{key.upper()}\.\s*(.+?)$',b,re.MULTILINE).group(1))
    zests.append((i,mask))

ALL_PERMS=list(itertools.permutations(range(1,6))); random.seed(42)
def saturation(a):
    sat=[0]*6
    for (idx,mask),perm in zip(zests,a):
        pd=dict(zip(range(1,6),perm))
        for m in mask: sat[pd[m]]+=1
    return sat[1:]

best=None; best_score=1e9
for trial in range(400):
    a=[random.choice(ALL_PERMS) for _ in zests]
    for _ in range(200):
        sat=saturation(a); mean=sum(sat)/5
        score=sum((x-mean)**2 for x in sat)
        if score<1e-6: break
        j=random.randrange(len(a)); old=a[j]; a[j]=random.choice(ALL_PERMS)
        ns=saturation(a); nsc=sum((x-sum(ns)/5)**2 for x in ns)
        if nsc>score: a[j]=old
    sat=saturation(a); mean=sum(sat)/5
    score=sum((x-mean)**2 for x in sat)
    if score<best_score: best_score=score; best=a[:]
    if best_score<0.5: break
print("saturacja:", saturation(best), "score:", best_score)
# ... następnie zastosuj permutacje do stwierdzeń, opcji, prawda:, fałsz:
```

Pełna wersja z zastosowaniem permutacji — w transkrypcie sesji.
Wyniki: `[8,8,8,8,8]`, `[6,6,6,6,6]`, `[6,5,5,5,5]` — odchylenie <1 jest OK.

**UWAGA:** solver permutuje numery stwierdzeń, więc **rozjeżdża opisy mutacji
i numery w wierszu `fałsz:`**. Po solverze zawsze przelicz mutacje ponownie.

---

## 7. Błędy autorskie — katalog

### 7.1 Wykręty w wierszu `fałsz:` (najczęstszy, 19 wystąpień w sesji)

Stwierdzenie jest prawdziwe wobec źródła, a autor zamiast poprawić maskę pisze wykręt.

**Formy złapane przez detektor:**
- „nie należy do zestawu", „poza zestawem", „jest prawdziwa"
- „przypisano go błędnie", „opis dotyczy"
- „dotyczy budowy, nie mechanizmu" (przekierowanie kategorii)
- „opisano zgodnie ze źródłem, lecz…"

**Reguła:** jeśli nie możesz znaleźć w źródle zdania, które **przeczy** stwierdzeniu,
to stwierdzenie jest prawdziwe i **maska jest zła**, a nie stwierdzenie do wyłączenia.

### 7.2 Klucz zawiera fałszywe stwierdzenie (3 wystąpienia)

Gorszy błąd niż wykręt: maska wskazuje pozycję, którą samemu opisało się
w wyjaśnieniu jako fałszywą. Bramki tego nie łapią — łapie tylko ślepa recenzja.

### 7.3 Niekompletna struktura pytania

W ORT-12 dwa pytania miały 4 stwierdzenia zamiast 5, a opcje odwoływały się
do nieistniejącej pozycji 5. **Dopisz brakujące stwierdzenie**, nie usuwaj opcji.

### 7.4 Cytat z własnym komentarzem

Bramka `verify_source.py` odrzuca cytat, jeśli dokleisz do niego swój komentarz:

```
ŹLE:  fałsz: 3 — [7.6] Translacja – centrum rotacji leży w nieskończoności — nie pokrywa się więc z centrum oporu
DOBRZE: fałsz: 3 — [7.6] Translacja – centrum rotacji leży w nieskończoności
```

To samo dotyczy `[…]` (ellipsis) i zmiany kolejności słów wobec źródła.

### 7.5 Cytat musi być DOSŁOWNY, łącznie z błędami źródła

ORT-06 part 5: materiał ma literówkę „nieostecointegracyjne". Cytat z poprawną
pisownią nie przechodzi. Cytuj to, co jest, nie to, co autor chciał napisać.

---

## 8. Bramki — co sprawdzają

| Skrypt | Co sprawdza | Kiedy |
|---|---|---|
| `prep_source.py` | jakość materiału, lokalizatory | przed pisaniem |
| `plan_batch.py` | losuje typy pytań i klucze | przed pisaniem |
| `zest_builder.py` | generuje kombinacje A–E dla T-ZEST | przed pisaniem |
| `audit_batch.py` | ~20 reguł strukturalnych | po napisaniu |
| `verify_source.py` | czy cytaty istnieją w źródle | po napisaniu |
| `coverage.py` | pokrycie materiału pytaniami | po napisaniu |
| `registry.py check` | duplikaty wobec wydanych | przed eksportem |
| `apply_plan.py` | wyrównanie rozkładu A–E | przed eksportem |
| `blind_review.py` | arkusz + porównanie z oknem B | po eksporcie |
| `to_sql.py` | eksport do Supabase | na końcu |

### Najważniejsze reguły audytu (twarde błędy)

1. **Klucz nie może być najdłuższą opcją** (słownie ani znakowo >1,15× mediany)
2. Rozkład kluczy 15–25% na literę (dla batchy ≥20 pytań)
3. Max 2 identyczne klucze pod rząd
4. T-ZEST: ≥3 kombinacje blisko klucza (różnica ≤2 pozycji)
5. T-ZEST: kardynalność klucza dzielona z ≥2 opcjami
6. Żadne stwierdzenie nie może występować we wszystkich opcjach
7. Opisy `mutacja=` muszą zgadzać się z rzeczywistą różnicą zbiorów
8. Każda pozycja fałszywa musi mieć uzasadnienie z cytatem
9. Cytat nie może powtarzać treści stwierdzenia (potwierdzać zamiast przeczyć)
10. Saturacja pozycji: żadna nie może być prawdziwa w ~wszystkich T-ZEST

---

## 9. Ślepa recenzja (okno B) — procedura

1. `blind_review.py sheet BATCH.txt --output arkusz.md`
2. Otwórz **NOWY, PUSTY czat**
3. Załącz: **arkusz** + **materiał źródłowy .txt**
4. **NIE ZAŁĄCZAJ pliku batcha** — zawiera klucze i wyjaśnienia
5. Napisz: „Rozwiąż ten arkusz wyłącznie na podstawie załączonego materiału"
6. Skopiuj tabelkę odpowiedzi, wróć do okna A
7. `blind_review.py compare BATCH.txt --answers odp.txt`

### Jak czytać wynik

| Sytuacja | Znaczenie |
|---|---|
| Inna litera, bez uwagi | prawdopodobnie **błąd klucza** |
| `DWIE` | pytanie ma dwie obronne odpowiedzi — **do przerobienia** |
| `NIEJASNE` | trzon nie zawiera danych do decyzji |
| `BRAK` | żadna opcja nie oddaje prawidłowego zestawu (T-ZEST) |
| `SPRZECZNE` | klucz kłóci się z materiałem |

**100% zgodności to sygnał ostrzegawczy przy trudnym materiale** — może znaczyć,
że pytania są rozstrzygalne przez samo odnalezienie zdania. Przy gęstym materiale
liczbowym (biomechanika, dawki) 100% jest jednak normalne i akceptowalne.

### Wyniki tej sesji

| Batch | T-ZEST | Zastrzeżeń |
|---|---:|---:|
| ORT-06 p1 | ~10 | 1 |
| ORT-06 p2 | 12 | 6 |
| ORT-06 p3 | 11 | 0 |
| ORT-06 p4 | 13 | 0 |
| ORT-06 p5 | 10 | 0 |
| ORT-11 | 8 | 0 |
| ORT-12 | 9 | 0 |
| ORT-09 | 12 | 0 |

**Obserwacja:** batche, w których pętla naprawcza była najdłuższa, miały zero
zastrzeżeń w recenzji. Im więcej pracy przed wysłaniem, tym mniej błędów po.

---

## 10. Eksport SQL i wgranie

```bash
python3 to_sql.py BATCH.txt \
  --topic-id ORT-XX --id-prefix ort --schema ldew \
  --batch-label "e_ort_2026/N" --output ortXX-batchNN.sql
```

**Schemat LDEW (Supabase):**
- tabela `public.questions`, kolumna `text` (nie `question_text`)
- `options` jako JSONB `[{"id":"a","text":"…"}]`, małe litery a–e
- `correct_option_id` = litera, nie pozycja (frontend tasuje)
- ID w formacie `ort-06-001` — **self-numbering CTE**, nigdy hardcode
- `ON CONFLICT (id) DO UPDATE` — nie nadpisuje `is_active`
- kończy `UPDATE topics SET question_count = …`

**Wgranie:** Supabase → SQL Editor → wklej → **„Run without RLS"**.
Nigdy „Run and enable RLS".

---

## 11. Rejestr

```bash
python3 registry.py check BATCH.txt --registry rejestr-ortodoncja.json   # przed
python3 registry.py add   BATCH.txt --registry rejestr-ortodoncja.json --temat ORT-XX  # po akceptacji
```

**Uwaga przy dobitkach do istniejącego tematu:** jeśli scalasz stary batch z nowym,
do rejestru dopisuj **tylko nowe pytania**. Inaczej rejestr zgłosi stare jako
duplikaty samych siebie (tak było przy ORT-09: wyodrębniłem 24 nowe z pliku 39).

---

## 12. Znane fałszywe alarmy narzędzi

| Objaw | Przyczyna | Co zrobić |
|---|---|---|
| `coverage.py` pokazuje 0% pokrycia mimo cytatów | stary batch cytuje strony `[s.325]`, nowy materiał ma `[10.4]` | zweryfikuj ręcznie |
| „luki" w sekcjach z numerowaną listą | punkty `1.`, `2.` w tekście mylone z nagłówkami | sprawdź `grep -c "\[sekcja\]"` |
| cytat 3-słowowy „nie występuje w źródle" | okno n-gramów za duże | naprawione, ale sprawdź |
| detektor wykrętów na poprawnym obaleniu | wysoka zbieżność przy różnicy jednego słowa | naprawione (word_diff) |

---

## 13. Konwencje pisania pytań

### Typy i proporcje (korpus CEM)
- **T-UZUP** (uzupełnianie zdania) — 36%
- **T-ZEST** (ocena zestawu stwierdzeń) — 30%
- **T-OCEN** (która ocena jest prawidłowa) — 25%

### Zasady
- „Zaznacz" nie pojawia się w CEM ani razu — nie używaj
- Negacja nigdy kapitalikami
- Winietki kliniczne: celuj w ~20% batcha, oznaczaj `POZIOM: bardzo trudne`
- Wyjaśnienie 3–5 zdań, pogrubienia kluczowych terminów
- **Wyjaśnienie to finalna treść dla studenta** — zero notatek backstage
  („klucz to…", „wg skryptu", „do weryfikacji")
- Dystraktory: prawdziwa wartość przypisana niewłaściwemu obiektowi jest
  najsilniejszą pułapką (np. data innego aparatu, wartość innej fazy)

### Blok PROJEKT (obowiązkowy)
```
PROJEKT:
encja: [czego dotyczy pytanie]
prawda: 1, 3, 4                    ← tylko T-ZEST
fałsz: 2 — [lok] dosłowny cytat    ← tylko T-ZEST, cytat obowiązkowy
dowód: [lok] dosłowny cytat
A: mutacja=… | kotwica=… | granica=…
B: KLUCZ
```

---

## 14. Komunikacja z Miłoszem

- Polski, forma „Ty", bezpośrednio
- **Zero optymistycznego glossowania** — jeśli coś nie przeszło, powiedz wprost
- Weryfikuj empirycznie zamiast deklarować („sprawdziłem" > „powinno działać")
- Flaguj własne błędy explicite, gdy je złapiesz w trakcie
- Krótko i konkretnie, bez rozwlekłych wstępów
- Kasia Drobny **już nie pracuje** w Zenit Labs — nie proponuj przekazywania
  batchy do jej walidacji

---

## 15. Pierwsze kroki w nowym oknie

```bash
# 1. Rozpakuj skille
mkdir -p /home/claude/build && cd /home/claude/build
unzip -q /mnt/user-data/uploads/ldek-fabryka.skill
unzip -q /mnt/user-data/uploads/ldek-eksport.skill

# 2. Rozpakuj materiały
mkdir -p /home/claude/src && cd /home/claude/src
unzip -q /mnt/user-data/uploads/materialy-zrodlowe.zip

# 3. Skopiuj rejestr
cp /mnt/user-data/uploads/rejestr-ortodoncja.json /home/claude/src/
# uwaga: materiały lądują w /home/claude/src/materialy/

# 4. Sprawdź, czy działa
cd /home/claude
python3 build/ldek-fabryka/scripts/audit_batch.py --help
python3 -c "
import json
r=json.load(open('src/rejestr-ortodoncja.json'))
print('rejestr:', len(r['pytania']), 'pozycji')"
```

Potem: wgraj nowy rozdział → `prep_source.py` → czytaj → pisz → bramki.

---

## 16. Następne zadania

1. **ORT-03** — Badanie kliniczne pacjenta i badania pomocnicze (rozdz. 4)
2. **ORT-08** — Różne metody leczenia (rozdz. 9)
3. Wgranie ORT-09 (`ort09-batch01-full39.sql`), ORT-11, ORT-12 do Supabase
4. Ustalenie z Miłoszem, kto przejmuje walidację merytoryczną po Kasi
