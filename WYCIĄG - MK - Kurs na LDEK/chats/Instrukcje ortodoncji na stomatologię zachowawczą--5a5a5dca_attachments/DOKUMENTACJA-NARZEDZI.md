# Dokumentacja techniczna — skrypty fabryki

> Referencja wszystkich narzędzi. Kolejność jak w pipeline produkcji.

---

## Instalacja w nowym oknie

```bash
mkdir -p /home/claude/build && cd /home/claude/build
unzip -q /mnt/user-data/uploads/ldek-fabryka.skill
unzip -q /mnt/user-data/uploads/ldek-eksport.skill

mkdir -p /home/claude/src && cd /home/claude/src
unzip -q /mnt/user-data/uploads/materialy-zrodlowe.zip   # → src/materialy/*.txt
cp /mnt/user-data/uploads/rejestr-ortodoncja.json .

mkdir -p /home/claude/pilot
```

Test poprawności instalacji:
```bash
cd /home/claude
for f in build/*/scripts/*.py; do python3 "$f" --help >/dev/null 2>&1 || echo "BŁĄD: $f"; done
```

---

## 1. `prep_source.py` — kontrola materiału

```bash
python3 build/ldek-fabryka/scripts/prep_source.py src/ort03.txt
```

Sprawdza: liczbę znaków i słów, udział znaków drukowalnych, udział polskich znaków,
liczbę wykrytych lokalizatorów.

**Interpretacja:**
- znaki drukowalne <99% → problem z kodowaniem
- polskie znaki <4% → prawdopodobnie tekst po złym OCR
- lokalizatory 0 → weryfikacja cytatów nie zadziała, dodaj nagłówki sekcji

---

## 2. `plan_batch.py` — losowanie planu

```bash
python3 build/ldek-fabryka/scripts/plan_batch.py 25 --seed ORT03
python3 build/ldek-fabryka/scripts/plan_batch.py 25 --seed ORT03 --json
```

Losuje dla każdego pytania: typ (T-UZUP / T-ZEST / T-OCEN) i literę klucza,
zachowując proporcje korpusu CEM i rozkład kluczy 15–25% na literę.

**Zawsze podawaj `--seed`** — inaczej nie odtworzysz planu przy naprawie.

Wyciągnięcie kluczy T-ZEST do dalszego użycia:
```bash
K=$(python3 build/ldek-fabryka/scripts/plan_batch.py 25 --seed ORT03 --json | \
    python3 -c "import json,sys;p=json.load(sys.stdin);print(','.join(i['klucz'] for i in p['pytania'] if i['typ']=='T-ZEST'))")
```

---

## 3. `zest_builder.py` — kombinacje dla T-ZEST

```bash
# tryb podstawowy: N pytań, klucze z planu
python3 build/ldek-fabryka/scripts/zest_builder.py 8 --seed ORT03 --keys "$K"

# tryb naprawczy: wymuszone maski
python3 build/ldek-fabryka/scripts/zest_builder.py 1 --seed fix1 --masks "1,3,5"
python3 build/ldek-fabryka/scripts/zest_builder.py 2 --seed fix2 --masks "2,4|1,2,3,5"
```

Generuje zestawy opcji A–E spełniające reguły: ≥3 kombinacje blisko klucza,
kardynalność dzielona z ≥2 opcjami, żadne stwierdzenie nie występuje we wszystkich.

**To jest najważniejsze narzędzie profilaktyczne.** Trzymanie się jego wyjścia
przy pisaniu oszczędza kilkanaście rund naprawczych. Główna przyczyna
wszystkich lawin błędów w tej sesji to ignorowanie tego kroku.

---

## 4. `audit_batch.py` — audyt strukturalny

```bash
python3 build/ldek-fabryka/scripts/audit_batch.py pilot/batch.txt
python3 build/ldek-fabryka/scripts/audit_batch.py pilot/batch.txt --json
```

Sprawdza ~20 reguł. Wyjście: nagłówek z rozkładem kluczy, lista BŁĘDÓW (twarde)
i OSTRZEŻEŃ (do przejrzenia).

### Twarde błędy — pełna lista

**Poziom batcha:**
- rozkład klucza poza 15–25% (dla ≥20 pytań)
- >2 identyczne klucze pod rząd
- saturacja pozycji w T-ZEST (pozycja prawdziwa w ~wszystkich pytaniach)

**Poziom pytania:**
- klucz najdłuższą opcją (słownie lub znakowo >1,15× mediany)
- klucz unikalnie najkrótszy
- T-ZEST: <3 kombinacje blisko klucza (różnica ≤2 pozycji)
- T-ZEST: kardynalność klucza dzielona z <2 opcjami
- T-ZEST: stwierdzenie występujące we wszystkich opcjach
- T-ZEST: powtórzona kombinacja w obrębie pytania
- maska klucza niezgodna z deklaracją `prawda:`
- pozycja fałszywa bez uzasadnienia w `fałsz:`
- uzasadnienie fałszywości zawierające wykręt
- cytat w `fałsz:` powtarzający treść stwierdzenia
- opis `mutacja=` niezgodny z rzeczywistą różnicą zbiorów

### Typowe przebiegi naprawy

```bash
# ile błędów zostało
python3 .../audit_batch.py pilot/batch.txt 2>/dev/null | grep -E "Błędy:|BŁĄD"

# które pytania mają dany problem
python3 .../audit_batch.py pilot/batch.txt 2>/dev/null | grep -B3 "najdłuższ" | grep ORT
```

---

## 5. `verify_source.py` — weryfikacja cytatów

```bash
python3 build/ldek-fabryka/scripts/verify_source.py pilot/batch.txt --source src/ort03.txt
python3 build/ldek-fabryka/scripts/verify_source.py pilot/batch.txt --source src/  # katalog
```

Sprawdza wiersze `dowód:` **oraz** `fałsz:` — czy cytaty faktycznie występują
w materiale. Działa na n-gramach z tolerancją na normalizację.

**Debugowanie pojedynczego cytatu:**
```python
import sys; sys.path.insert(0,'build/ldek-fabryka/scripts')
import verify_source as vs
raw=open('src/ort03.txt',encoding='utf-8').read()
sg=vs.ngrams(raw)|vs.ngrams(raw,size=2)|vs.ngrams(raw,size=3)
print(f"{vs.coverage('twój cytat tutaj', sg):.0%}")
```

**Najczęstsze przyczyny odrzucenia:**
- doklejony własny komentarz po myślniku
- `[…]` zamiast pełnego tekstu
- zmieniona kolejność słów wobec źródła
- poprawiona literówka źródła

---

## 6. `coverage.py` — pokrycie materiału

```bash
python3 build/ldek-fabryka/scripts/coverage.py pilot/batch.txt --source src/ort03.txt
python3 build/ldek-fabryka/scripts/coverage.py pilot/batch.txt --source src/ort03.txt --min 2
```

Zestawia lokalizatory z cytatów ze strukturą materiału. Pokazuje, które
podrozdziały nie mają pytań albo są niedoreprezentowane.

**Znane fałszywe alarmy:**
- numerowane listy w tekście (`1.`, `2.`) mylone z nagłówkami sekcji
- mieszane formaty cytatów (`[s.325]` vs `[10.4]`) w jednym batchu

Weryfikacja ręczna: `grep -c "\[10.4\]" pilot/batch.txt`

---

## 7. `registry.py` — rejestr wydanych pytań

```bash
# przed eksportem
python3 build/ldek-fabryka/scripts/registry.py check pilot/batch.txt \
  --registry src/rejestr-ortodoncja.json

# po akceptacji
python3 build/ldek-fabryka/scripts/registry.py add pilot/batch.txt \
  --registry src/rejestr-ortodoncja.json --temat ORT-03
```

Wykrywa: identyczne pytania, ten sam zestaw opcji przy przeformułowanym trzonie,
wysokie pokrycie słów.

Dla pytań kombinatorycznych (T-ZEST) odcisk opcji jest pomijany — `1, 2, 3 i 5`
wygląda tak samo niezależnie od treści stwierdzeń.

---

## 8. `apply_plan.py` — wyrównanie rozkładu kluczy

```bash
python3 build/ldek-fabryka/scripts/apply_plan.py pilot/batch.txt --seed ORT03-keys
python3 build/ldek-fabryka/scripts/apply_plan.py pilot/batch.txt --seed X --dry-run
```

Permutuje opcje w pytaniach nie-T-ZEST, żeby wyrównać rozkład A–E.
T-ZEST pomija (ich klucze wynikają z kombinacji).

**Jeśli odmówi wyrównania** („zestawieniowe już przekraczają docelowy udział") —
za dużo T-ZEST ma tę samą literę. Przestaw ręcznie klucze w 1–2 pytaniach T-ZEST
przez permutację opcji w obrębie pytania.

---

## 9. `blind_review.py` — ślepa recenzja

```bash
# generowanie arkusza dla okna B
python3 build/ldek-fabryka/scripts/blind_review.py sheet pilot/batch.txt \
  --output arkusz.md

# porównanie po powrocie z okna B
python3 build/ldek-fabryka/scripts/blind_review.py compare pilot/batch.txt \
  --answers odpowiedzi.txt
```

Format pliku odpowiedzi (jedna linia na pytanie):
```
ORT03-001 | c | 5 |
ORT03-002 | a | 3 | DWIE: A i C — materiał podaje oba
```

Kolumny: ID | litera | pewność 1–5 | opcjonalna uwaga.

---

## 10. `validate.py` + `to_sql.py` — eksport

```bash
python3 build/ldek-eksport/scripts/validate.py pilot/batch.txt

python3 build/ldek-eksport/scripts/to_sql.py pilot/batch.txt \
  --topic-id ORT-03 --id-prefix ort --schema ldew \
  --batch-label "e_ort_2026/1" --output ort03-batch01.sql
```

Weryfikacja składni SQL przed wysłaniem:
```bash
python3 -c "import pglast;pglast.parse_sql(open('ort03-batch01.sql').read());print('SQL OK')"
```

**Profile schematu:**
- `--schema ldew` — kolumna `text`, `options` jako JSONB, `batch_label`
- `--schema knnp` — starszy profil dla modułu KNNP

---

## Skrypty pomocnicze (nie w skillu, wklejaj do bash_tool)

### Przeliczanie opisów mutacji
Patrz `HANDOVER-ortodoncja.md`, sekcja 6.3. Uruchamiaj po każdej zmianie
opcji lub numeracji stwierdzeń.

### Solver saturacji pozycji
Patrz `HANDOVER-ortodoncja.md`, sekcja 6.4. Po nim **zawsze** przelicz mutacje.

### Wypisanie faktycznych masek T-ZEST
```python
import re
def parse(t):
    n=t.lower()
    if "żadne z wymienionych" in n: return set()
    if "wszystkie wymienione" in n: return {1,2,3,4,5}
    return {int(x) for x in re.findall(r'\b([1-5])\b',t)}
s=open('pilot/batch.txt',encoding='utf-8').read()
for b in re.split(r'^---\s*$',s,flags=re.MULTILINE):
    if not re.search(r'^\s*\d\)\s',b,re.MULTILINE): continue
    qid=re.search(r'^ID:\s*(\S+)',b,re.MULTILINE).group(1)
    key=re.search(r'^KLUCZ:\s*([a-e])',b,re.MULTILINE).group(1)
    mask=parse(re.search(rf'^{key.upper()}\.\s*(.+?)$',b,re.MULTILINE).group(1))
    print(qid, key, sorted(mask))
```

### Sprawdzenie długości opcji w pytaniu
```bash
awk '/^ID: ORT03-005$/,/^KLUCZ:/' pilot/batch.txt | grep -E "^[A-E]\." | awk '{print NF-1, length($0), $0}'
```

---

## Format pliku batcha

```
ID: ORT03-001
TEMAT: ORT-03
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących X:

1) stwierdzenie pierwsze
2) stwierdzenie drugie
3) stwierdzenie trzecie
4) stwierdzenie czwarte
5) stwierdzenie piąte

A. 1, 2 i 4
B. tylko 3
C. 1, 3, 4 i 5
D. 2 i 5
E. wszystkie wymienione

KLUCZ: c

WYJAŚNIENIE:
Trzy do pięciu zdań. **Pogrubienia** kluczowych terminów. To finalna treść
dla studenta — zero notatek backstage.

PROJEKT:
encja: czego dotyczy pytanie
prawda: 1, 3, 4, 5
fałsz: 2 — [10.4] dosłowny cytat obalający stwierdzenie
dowód: [10.4] dosłowny cytat potwierdzający klucz
A: mutacja=usunięcie pozycji 3, 5 | kotwica=… | granica=…
B: mutacja=podmiana pozycji 1, 4, 5 na 3 | kotwica=… | granica=…
C: KLUCZ
D: mutacja=podmiana pozycji 1, 3, 4 na 2 | kotwica=… | granica=…
E: mutacja=dodanie pozycji 2 | kotwica=… | granica=…

---
```

Bloki oddzielone linią `---`. Dla T-UZUP i T-OCEN brak wierszy `prawda:`/`fałsz:`
i brak numerowanych stwierdzeń.
