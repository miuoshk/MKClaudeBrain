# JAK NIE PRZEPALAĆ PIENIĘDZY

Fabryka nie musi chodzić przez czat. Poniżej: skąd biorą się koszty,
co da się uruchomić lokalnie za darmo i jak wygląda tania pętla produkcyjna.

---

## 1. Skąd biorą się pieniądze

**Główny koszt to nie pisanie pytań — to narastająca historia rozmowy.**

W czacie każde Twoje „dalej" wysyła do modelu **całą dotychczasową rozmowę**.
Po pięciu turach w jednej sesji to grubo ponad 150 000 tokenów, i tyle
przechodzi przez wejście przy **każdym** kolejnym wywołaniu. A wywołań na
jedną turę jest kilkanaście: napisanie batcha, każde uruchomienie audytu,
każda runda napraw, weryfikacja, eksport.

Samo napisanie 30 pytań to ~15 000 tokenów wyjścia. To jest tanie.
Drogie jest to, że towarzyszy mu piętnaście przebiegów po całej historii.

---

## 2. Co jest za darmo (i już masz)

**Wszystkie bramki fabryki to zwykłe skrypty Pythona.** Nie potrzebują modelu,
działają na Twoim komputerze, kosztują zero:

| Skrypt | Co robi |
|---|---|
| `prep_source.py` | sprawdza materiał, lokalizatory |
| `plan_batch.py` | losuje plan batcha |
| `zest_builder.py` | generuje kombinacje T-ZEST |
| `audit_batch.py` | ~20 reguł konstrukcyjnych |
| `verify_source.py` | weryfikacja cytatów wobec źródła |
| `coverage.py` | mapa luk tematycznych |
| `registry.py` | ochrona przed duplikatami |
| `apply_plan.py` | permutacja kluczy |
| `blind_review.py` | arkusz + porównanie odpowiedzi |
| `validate.py`, `to_sql.py` | walidacja i eksport SQL |

Model jest potrzebny **tylko w dwóch miejscach**: żeby napisać pytania
i żeby je ślepo rozwiązać. Cała reszta to matematyka i regexy.

---

## 3. Ile to realnie kosztuje

Jedna tura, 30 pytań, ceny Sonneta:

| Wariant | Koszt tury | Cały rozdział (5 tur) |
|---|---|---|
| **A.** Czat z narastającą historią | ~$7,10 | ~$36 |
| **B.** API, świeży prompt | ~$0,78 | ~$3,90 |
| **C.** API + caching + naprawa punktowa | **~$0,48** | **~$2,40** |

**15× taniej.** Trzy mechanizmy, które to dają:

1. **Brak historii.** Każde wywołanie dostaje tylko to, czego potrzebuje:
   reguły, plan, materiał. Nie zna poprzednich tur i nie musi.
2. **Prompt caching.** SKILL.md + referencje (~10 500 tokenów) są identyczne
   przy każdym wywołaniu. Zapisujesz je raz, potem płacisz 10% ceny odczytu.
3. **Naprawa punktowa.** Po audycie do modelu wracają **tylko wadliwe
   pytania**, nie cały batch. Przy 5 błędach z 30 pytań to ~2 500 zamiast
   ~20 000 tokenów na rundę.

---

## 4. Instalacja

```bash
# rozpakuj pakiet, wejdź do katalogu
pip install anthropic pglast
export ANTHROPIC_API_KEY="sk-ant-..."

mkdir -p materialy robocze wyniki
# materiały źródłowe (z lokalizatorami) wrzuć do materialy/
```

Struktura, której oczekuje runner:

```
fabryka.py
skills/ldek-fabryka/{SKILL.md,scripts/,references/}
skills/ldek-eksport/{SKILL.md,scripts/}
materialy/zac06.txt        ← nazwa = temat małymi literami bez myślnika
robocze/                   ← plany, batche w trakcie, log kosztów
wyniki/                    ← gotowe batche, SQL, arkusze
```

---

## 5. Pełna tura, komenda po komendzie

```bash
# 1. Materiał — sprawdzenie (za darmo)
python3 fabryka.py prep materialy/zac06.txt
#    musi wypisać "Materiał nadaje się do weryfikacji cytatów"
#    jeśli nie: dopisz lokalizatory "N.N. Tytuł" i zamień listy "1." na "1)"

# 2. Plan i kombinacje (za darmo)
python3 fabryka.py plan ZAC-06 --n 30

# 3. Napisanie batcha — JEDNO wywołanie API (~$0,25)
python3 fabryka.py pisz ZAC-06 --zakres 1,120
#    --zakres to linie materiału dla tej tury; pomiń przy krótkim rozdziale

# 4. Pętla napraw — API tylko dla wadliwych pytań (~$0,15)
python3 fabryka.py napraw ZAC-06
#    powtarza audyt→naprawa aż do 0 błędów, max 4 rundy

# 5. Permutacja, walidacja, SQL, arkusz (za darmo)
python3 fabryka.py finish ZAC-06

# 6. Ślepa recenzja (~$0,08)
python3 fabryka.py recenzja ZAC-06 --zakres 1,120

# 7. Ile to kosztowało
python3 fabryka.py koszt
```

Po recenzji, jeśli wynik jest czysty:

```bash
python3 skills/ldek-fabryka/scripts/registry.py add wyniki/ZAC-06-final.txt \
  --registry rejestr/rejestr-zachowawcza.json --temat ZAC-06
```

---

## 6. Gdzie nadal potrzebujesz człowieka

Runner nie zastępuje Twojej roli w trzech miejscach:

- **Lokalizatory w nowym materiale.** Wstawienie `N.N. Tytuł` do świeżego
  pliku z OCR wymaga spojrzenia na strukturę rozdziału. Robi się to raz na
  temat, nie na turę.
- **Podział na tury.** Runner nie wie, gdzie przebiega granica tematyczna.
  Policz słowa w sekcjach i podaj `--zakres`.
- **Decyzja po recenzji.** Solver zgłasza zastrzeżenia („DWIE poprawne"),
  ale to Ty decydujesz, czy pytanie idzie do poprawy, czy do kosza.

---

## 7. Kiedy mimo wszystko warto użyć czatu

- **Pierwsza tura nowego rozdziału** — gdy nie wiadomo jeszcze, jak
  materiał jest zbudowany i gdzie przebiegają granice tematyczne.
- **Diagnoza dziwnego błędu** — gdy audyt zgłasza coś, czego nie rozumiesz.
- **Zmiana w samej fabryce** — nowa reguła w audycie, nowy typ pytania.

Do produkcji seryjnej: runner. Do myślenia o produkcji: czat.

---

## 8. Dalsze oszczędności, gdyby były potrzebne

- **Tańszy model do ślepej recenzji.** Solver tylko rozwiązuje test —
  zmień `MODEL_SOLVER` w `fabryka.py` na Haiku, spadek kosztu ~5×
  przy tym etapie.
- **Krótszy prompt systemowy.** Jeśli produkujesz jeden typ materiału,
  `dystraktory.md` i `audyt.md` można przyciąć do sekcji faktycznie
  używanych. Ale uwaga: to właśnie te pliki trzymają jakość.
- **Batch API.** Przy generacji wielu tur naraz, gdy nie zależy Ci na
  czasie odpowiedzi — 50% taniej, wynik w ciągu 24h.
- **Nie generuj ponownie tego, co masz.** Rejestr chroni przed duplikatami
  treści; sprawdzaj `registry.py check` **przed** pisaniem kolejnej tury
  na pokrewny temat, nie po.

---

## 9. Kontrola wydatków

Każde wywołanie API jest logowane do `robocze/koszty.jsonl` razem z liczbą
tokenów i przeliczeniem na dolary. `python3 fabryka.py koszt` daje
podsumowanie wg etapu — od razu widać, czy koszt rozjeżdża się na generacji,
czy na naprawach.

Jeśli naprawy kosztują więcej niż generacja, to sygnał, że batche wychodzą
wadliwe — wtedy taniej jest poprawić prompt albo `SKILL.md` niż płacić za
kolejne rundy.
