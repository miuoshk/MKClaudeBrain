# Import: LDEP wrzesień 2008, stomatologia zachowawcza, pytania 1–10

**Pliki:** `cem-ldep08w.sql` (do wgrania) · `zach-ldep08w.txt` (źródło, format fabryki)
· `gen_cem_sql.py` (generator)

Walidator fabryki: **czysty** (10 pytań, rozkład kluczy b=1 c=3 d=3 e=3).
SQL przetestowany na PostgreSQL 16: wykonuje się, jest idempotentny,
JSONB ma klucze `a`–`e`, `reserve_bucket` liczy się sam.

---

## 1. ZNALEZISKO KRYTYCZNE — legenda ze strony 4 unieważnia nasze założenie

Strona z oznaczeniami mówi coś, czego nie dało się przewidzieć:

| kod w książce | co naprawdę znaczy | czy to CEM |
|---|---|---|
| `LEP` | Lekarski Egzamin Państwowy | **tak** |
| `LDEP` | Lekarsko-Dentystyczny Egzamin Państwowy | **tak** |
| `LDEKc` | Lekarsko-Dentystyczny Egzamin Końcowy udostępniony przez CEM | **tak** |
| `LEK` | **Learning Effective Knowledge** | **NIE — materiał autora** |
| `LDEK` | **Learning Digital Effective Knowledge** | **NIE — materiał autora** |

W tej książce `LDEK` **nie oznacza egzaminu państwowego**. To nazwa własna
zestawu autorskiego. Gdybyśmy zaimportowali pytania z kodem `LDEK-…`
jako `source = 'cem'`, produkt pokazywałby studentom **cudze pytania autorskie
pod etykietą „oficjalny arkusz CEM"**.

Dwie konsekwencje, obie poważne:

**Wiarygodność.** Cała wartość segmentu „CEM" polega na tym, że tam naprawdę
są pytania z egzaminu. Jedno pytanie autorskie z tą etykietą psuje to dla całej bazy.

**Prawa autorskie.** Pytania LEP/LDEP/LDEKc to zadania egzaminacyjne udostępniane
przez CEM. Pytania z kodem `LEK`/`LDEK` są własnością intelektualną autora książki
i przepisanie ich do komercyjnego kursu to zupełnie inna sytuacja prawna.
**Rekomendacja: importujemy wyłącznie `LEP`, `LDEP` i `LDEKc`.**

Do importera z KROKU 7 trzeba dopisać twardą regułę: kod z nagłówka zadania
decyduje o tym, czy pytanie w ogóle wchodzi, i mapuje się na sesję —
nie zgadujemy z samego słowa „LDEK".

---

## 2. Trzy rzeczy, które ta książka mówi o formacie

**Klucz może zawierać `X`.** Ze strony 4: *„Oznaczenie X w kluczu odpowiedzi
informuje, iż CEM nie wskazało prawidłowej odpowiedzi do danego zadania,
anulowało zadanie lub autor nie wskazuje dobrej odpowiedzi."*
Importer musi to obsłużyć — takie pytanie wchodzi z `is_active = false`
albo nie wchodzi wcale. Nigdy nie zgaduj klucza.

**Numeracja jest książkowa, nie arkuszowa.** Książka układa zadania po
przedmiotach i numeruje od 1 w każdym rozdziale. Numer pozycji w oryginalnym
arkuszu jest nieznany. Dlatego `question_number` ustawiam na `NULL`,
a numer książkowy ląduje w `source_code`.

**Konsekwencja dla Fazy 4:** z tego źródła **nie da się odtworzyć całego arkusza**.
Dostajesz bank pytań, nie egzamin. Sesja wchodzi więc z `is_published = false`
i „Egzaminy CEM" jej nie pokażą. Żeby mieć tryb „rozwiąż arkusz na czas",
potrzebujesz oryginalnych arkuszy CEM z ciągłą numeracją 1–200, nie tej książki.

---

## 3. Co robi wygenerowany SQL

1. Zakłada sesję `ldep-2008-w` (`product = 'ldew'`, `short_code = 'ldep08w'`,
   `is_published = false`).
2. Zakłada poczekalnię `INBOX--ldew-stomatologia-zachowawcza`, idempotentnie —
   działa nawet jeśli seed z KROKU 3b jeszcze nie wszedł.
3. Wstawia 10 pytań: `source = 'cem'`, `first_seen_session`, `tracks = {stomatologia}`,
   `explanation_status = 'draft'`, `batch_label = 'cem_ldep_2008w/1'`.
   `reserve_bucket` i `content_hash` **nie są wstawiane** — baza liczy je sama.
4. Dopisuje wystąpienia bez numeru.
5. Woła `refresh_topic_counts` i `refresh_cem_repeat_counts`.

Pytania 6, 9 i 10 mają `disable_option_shuffle = true`, bo ich opcje są listami
numerów stwierdzeń.

**Pytania trafiają do poczekalni, nie do tematów ZAC.** Nie znam Waszej mapy
tematów zachowawczej — to jest dokładnie zadanie dla panelu mapowania z KROKU 8.

---

## 4. Do Twojej walidacji merytorycznej

Wyjaśnienia napisałem ja, więc mają status `draft`. Trzy miejsca,
na które chcę zwrócić uwagę:

**Zadanie 1 (klindamycyna 600 mg).** Klucz odpowiada wytycznym AHA z czasu
powstania zadania. W wyjaśnieniu dopisałem, że w 2021 r. AHA wycofało
klindamycynę z profilaktyki IZW na rzecz cefaleksyny, azytromycyny,
klarytromycyny i doksycykliny. **Potwierdź tę datę i listę leków** — to jedyne
zdanie w całym batchu, którego nie da się wyprowadzić z samego pytania.

**Zadanie 10, stwierdzenie 3.** *„Podgrzane roztwory NaOCl zachowują przez
dłuższy czas trwałość i aktywność"* — jako zdanie o przechowywaniu jest
wątpliwe, bo podgrzewanie przyspiesza rozkład podchlorynu. Klucz traktuje je
jako prawdziwe w sensie klinicznym. Napisałem wyjaśnienie zgodnie z kluczem
i **oznaczyłem tę nieprecyzyjność wprost** — uznaj, czy zostawiamy tę uwagę
w produkcie, czy ją wycinamy.

**Zadanie 3, literówka w książce.** Wydrukowano *dilatatio sparii periodontii*.
Poprawiłem na *spatii*. Jeśli chcesz wierności oryginałowi co do znaku —
powiedz, zmienię z powrotem.

Poza tym wszystkie dziesięć kluczy zweryfikowałem merytorycznie względem
tabeli odpowiedzi ze zdjęcia i zgadzają się co do jednego.

---

## 5. Jak wgrać

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f cem-ldep08w.sql
```

Wymaga wdrożonych KROKÓW 2, 3 i 4B (kolumny `source`, `first_seen_session`,
`explanation_status`, tabele `cem_sessions` i `cem_question_occurrences`,
funkcje `refresh_*`). Bez 4B-B (`reserve_bucket` generowany) INSERT się wywali,
bo skrypt celowo tej kolumny nie podaje.

Po wgraniu:

```sql
SELECT count(*) FROM questions WHERE batch_label = 'cem_ldep_2008w/1';   -- 10
SELECT question_count, question_count_ref FROM topics
WHERE id = 'INBOX--ldew-stomatologia-zachowawcza';                        -- 10 / 10
```

---

## 6. Następny krok

`gen_cem_sql.py` to **miniatura importera z KROKU 7** — czyta format fabryki,
dokłada metadane CEM, generuje SQL deterministycznie. Cursor może go wziąć
jako punkt wyjścia zamiast pisać od zera.

Przy kolejnych partiach z tej książki potrzebuję od Ciebie trzech rzeczy:
kod z nagłówka każdego zadania (`LDEP-W-08` itd.), treści zadań i wycinek klucza.
Kod jest najważniejszy — to on decyduje, czy pytanie w ogóle wchodzi jako CEM.
