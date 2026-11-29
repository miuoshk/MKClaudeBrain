# MANUAL OPERATORA — Fabryka pytań LDEK/LDEW

Dla człowieka, który zleca produkcję i odbiera batche. Bot ma swój osobny
manual (`MANUAL-DLA-BOTA.md`) — ten plik opisuje, **czego wymagać, co
sprawdzać i gdzie zwykle idzie coś nie tak**.

---

## 1. Twoja rola w pętli

Fabryka jest półautomatyczna. Bot pisze i sam się audytuje, ale **trzy decyzje
należą wyłącznie do Ciebie**:

1. **Podział materiału na tury** — bot zaproponuje, Ty zatwierdzasz.
2. **Ślepa recenzja** — uruchamiasz w osobnym oknie, wracasz z wynikiem.
3. **Zgoda na wpis do rejestru** — bot nie może tego zrobić bez Twojego „ok".

Poza tym: wgrywanie SQL do Supabase i decyzja o dobitce przy lukach w pokryciu.

---

## 2. Jak zlecić temat

Minimum, którego bot potrzebuje:

- plik `.txt` z materiałem (czysty tekst, może być z OCR)
- nazwa tematu (`ZAC-04`) i prefiks ID (`zac`)
- informacja, czy to kontynuacja (którą turę robimy)

Bot sam policzy słowa, zaproponuje liczbę pytań i podział na tury.
**Reguła: 1 pytanie / 110 słów.** Materiał >4000 słów idzie w turach po max 30.

Jeśli chcesz inny podział niż zaproponowany — powiedz od razu, bo plan
losowany przez `plan_batch.py` jest wiążący dla całej tury.

---

## 3. Ślepa recenzja — jak ją prowadzić

To najważniejsza kontrola jakości i tylko Ty możesz ją uruchomić.

**Procedura:**
1. Bierzesz od bota plik `arkusz.md` (pytania bez kluczy i wyjaśnień).
2. Otwierasz **osobne okno czatu** — czyste, bez historii tej produkcji.
3. Wklejasz arkusz + materiał źródłowy z lokalizatorami.
4. Prosisz o rozwiązanie z podaniem pewności.

**Nigdy nie dawaj solverowi pliku batcha** — zawiera klucze i wyjaśnienia.

**Format odpowiedzi, którego wymagaj:**
```
ZAC04-001 | c | 5 |
ZAC04-002 | d | 4 | DWIE: a i e — bo [uzasadnienie]
```
gdzie liczba to pewność 1–5.

**Na co patrzeć w wyniku:**

| Sygnał | Co znaczy | Co zrobić |
|---|---|---|
| 100% przy pewności 5 | batch zdrowy | akceptujesz |
| pewność <5 bez komentarza | pytanie niejasne | poproś bota o przegląd |
| komentarz „DWIE poprawne" | **realna wada konstrukcyjna** | bezwzględnie do naprawy |
| <90% zgodności | coś jest systemowo źle | nie akceptuj, żądaj analizy |

Ostatni wiersz tej tabeli to nie formalność. W tej sesji solver wychwycił
w ten sposób pytanie, w którym dystraktor „poniżej 45°" był logicznym
podzbiorem klucza „poniżej 90°" — czyli druga poprawna odpowiedź. **Audyt
automatyczny tego nie wykrywa.** Ślepa recenzja jest jedyną barierą.

---

## 4. Co sprawdzić przed wgraniem SQL

Zanim wgrasz cokolwiek do Supabase:

```bash
# 1. Zero meta-odwołań do materiału (MUSI zwrócić 0)
grep -ciE "zgodn\w+ z materia|w materiale|materiał (wprost |nie |)(wymienia|podaje|opisuje)" batch.sql

# 2. Składnia
python3 -c "import pglast; print(len(pglast.parse_sql(open('batch.sql').read())))"
```

Bot powinien to zrobić sam i pokazać wynik. Jeśli tego nie pokazał — zażądaj.

**Uruchamiaj SQL bez RLS** (Run without RLS w Supabase SQL Editor).

---

## 5. Pułapka przy poprawianiu wgranych pytań

`to_sql.py` numeruje ID jako `MAX(numer w temacie) + pozycja`. Konsekwencja:

> **Ponowne wgranie tego samego pliku po poprawkach NIE zaktualizuje pytań —
> stworzy komplet duplikatów.**

Bo `ON CONFLICT (id)` nie zadziała, gdy ID są nowe.

Do poprawek służy `narzedzia/make_update_sql.py`, który robi prawdziwy UPDATE,
dopasowując wiersze po pozycji porządkowej. **Przed uruchomieniem obowiązkowo:**

```sql
SELECT count(*) FROM public.questions WHERE topic_id = 'ZAC-01';
```

Musi zwrócić dokładnie tyle, ile jest pytań w batchu. Jeśli nie — **nie
uruchamiaj**, bo dopasowanie po pozycji się rozjedzie. Zgłoś to botowi.

Skrypt działa w transakcji (`BEGIN ... COMMIT`), więc w razie wątpliwości
możesz zrobić `ROLLBACK`.

---

## 6. Rejestr — czemu jest ważny

`rejestr-zachowawcza.json` to jedyna ochrona przed powtórzeniem tego samego
pytania w kolejnym batchu. Zawiera ID, temat i odcisk treściowy każdego
wydanego pytania.

**Zasada: wpis dopiero po potwierdzonej ślepej recenzji.** Jeśli bot dopisze
batch, który potem odrzucisz, rejestr będzie kłamał i przy następnej turze
`registry.py check` przepuści duplikat.

Sprawdzenie stanu:
```bash
python3 -c "
import json; from collections import Counter
r=json.load(open('rejestr-zachowawcza.json'))['pytania']
print(len(r),'pozycji'); print(Counter(p['temat'] for p in r))"
```

---

## 7. Kontrola jakości starych batchy

Jeśli podejrzewasz, że w bazie siedzą pytania z wadami (np. odwołania do
materiału), użyj `narzedzia/skan_meta_odwolan.py`:

```bash
pip install supabase
export SUPABASE_URL="https://twój-projekt.supabase.co"
export SUPABASE_KEY="service_role_key"   # nie anon!
python3 skan_meta_odwolan.py --topic-prefix ORT --csv wyniki.csv
```

Skrypt **tylko czyta i raportuje** — nie modyfikuje bazy. Zwraca ranking
tematów wg liczby trafień i listę `ID + pole + wykryta fraza`.

Wykrywa dwie klasy wad:
- `SOURCE_VOICE` — odwołania do materiału źródłowego
- `LETTER_REF` — odwołania do liter opcji („opcja B", „stwierdzenie D")

Jeśli kolumny w Twojej bazie nazywają się inaczej niż `text/options/explanation`,
popraw listę w wywołaniu `.select(...)` w skrypcie.

---

## 8. Typowy harmonogram tury (30 pytań)

Orientacyjnie, ile trwa i gdzie są wąskie gardła:

| Etap | Kto | Uwagi |
|---|---|---|
| Przygotowanie materiału | bot | najdłuższy przy pierwszej turze tematu, potem 0 |
| Plan + kombinacje | bot | minuty |
| Pisanie batcha | bot | główny koszt |
| Audyt + naprawy | bot | 15–30 błędów w pierwszym przebiegu to norma |
| Weryfikacja cytatów | bot | szybka, chyba że cytaty są niedbałe |
| Permutacja + re-audyt | bot | |
| **Ślepa recenzja** | **Ty** | osobne okno, zwykle najdłuższa przerwa |
| Rejestr + SQL | bot | po Twoim ok |

Lokalizatory w materiale wstawia się **raz na temat**, nie na turę — kolejne
tury startują od razu od `plan_batch.py`.

---

## 9. Sygnały, że coś idzie źle

- **Bot pokazuje batch bez wyniku audytu** → zażądaj `audit_batch.py`.
- **Audyt pokazuje 0 błędów przy pierwszym przebiegu** → podejrzane, każ
  sprawdzić, czy plik się w ogóle sparsował (`Pytań: N` w nagłówku audytu).
- **Bot dopisał do rejestru bez Twojej zgody** → sprawdź rejestr, ewentualnie
  cofnij (filtr po ID w JSON-ie).
- **Bot proponuje „jeden ostatni batch" na >4000 słów** → to za dużo, każ
  podzielić.
- **Wyjaśnienia zaczynają brzmieć jak streszczenie podręcznika** → prawdopodobnie
  wróciły odwołania do materiału, uruchom grep.

---

## 10. Stan projektu na moment przekazania

**Temat: stomatologia zachowawcza (LDEW)**

| Temat | Pytań | Status |
|---|---|---|
| ZAC-01 Postępowanie lekarsko-stomatologiczne | 12 | w rejestrze, wgrane |
| ZAC-02 Ergonomia pracy | 12 | w rejestrze, wgrane |
| ZAC-03 Komputer i internet w ergonomii | 12 | w rejestrze, wgrane |
| ZAC-04 Materiały (5 tur) | 95 + **32 czekające** | patrz niżej |

**Rejestr: 131 pozycji.**

⚠️ **Otwarta sprawa:** tura 3 ZAC-04 (kompozyty, 32 pytania, ID `ZAC04B3-*`)
przeszła audyt i weryfikację, ale **nigdy nie przeszła ślepej recenzji** i nie
jest w rejestrze. Plik `batche/zac04-batch03.txt` + `arkusz` są gotowe.
Do zrobienia: ślepa recenzja → `registry.py add`.

⚠️ **Druga otwarta sprawa:** ZAC-01, ZAC-02, ZAC-03 są w bazie **ze starą
treścią** (przed naprawą odwołań do materiału). Pliki `NAPRAWA-zac0*.sql`
w katalogu `batche/` robią UPDATE — patrz sekcja 5 przed uruchomieniem.

Po zamknięciu obu spraw: ZAC-04 = 127 pytań, rejestr = 163 pozycje.
