# FABRYKA W COWORKU — handover

Cały pipeline produkcji pytań przeniesiony do Claude Cowork.
Zweryfikowane wobec dokumentacji Anthropic, sierpień 2026.

---

## 1. Dlaczego Cowork zmienia zasady gry

W Coworku **nie potrzebujesz klucza API ani `fabryka.py`**. Cowork sam jest
agentem: czyta i zapisuje pliki w podłączonym folderze, uruchamia kod
w sandboxie i pisze pytania — wszystko w ramach subskrypcji.

| | Czat / API | **Cowork** |
|---|---|---|
| Kto pisze pytania | model przez API | Cowork |
| Kto uruchamia bramki | Ty w terminalu | Cowork sam |
| Pliki | wysyłasz ręcznie | folder na dysku |
| Płacisz | per token | subskrypcją |
| Klucz API | wymagany | **niepotrzebny** |

Cowork działa w izolowanym środowisku, sięga do Twojego komputera przez
aplikację desktopową i **tylko do folderów, które podłączysz**. Aplikacja musi
być otwarta przez czas pracy — jeśli ją zamkniesz, sesja traci dostęp do plików.

Jedno zastrzeżenie: **Cowork zużywa więcej limitu subskrypcji** niż zwykły czat,
bo zadania wieloetapowe są kosztowne obliczeniowo. Wniosek praktyczny: rób
całą turę w jednej sesji, nie rozbijaj na kilkanaście krótkich.

---

## 2. Instalacja — 10 minut

### 2.1 Aplikacja desktopowa

Pobierz z https://claude.ai/download (macOS/Windows/Linux). Wymaga płatnego
planu — Pro, Max, Team lub Enterprise.

### 2.2 Folder roboczy

Rozpakuj `folder-roboczy/` w wygodne miejsce, np. `~/Dokumenty/fabryka-ldek/`.
Struktura:

```
fabryka-ldek/
├── materialy/          ← materiały źródłowe z lokalizatorami (zac01–zac05)
├── robocze/            ← plany, batche w trakcie
├── wyniki/             ← gotowe batche, SQL, arkusze
├── rejestr/            ← rejestr-zachowawcza.json (181 pozycji)
├── gotowe-batche/      ← wszystko, co już wyprodukowane
├── narzedzia/          ← make_update_sql.py, skan_meta_odwolan.py
└── dokumentacja/       ← MANUAL-DLA-BOTA.md, HANDOVER-ZACHOWAWCZA.md
```

### 2.3 Skille

W Coworku: **Customize** (lewy pasek) → **Skills** → **+** → prześlij ZIP.
Zrób to dla obu plików z `skille-do-uploadu/`:

- `ldek-fabryka.zip` — produkcja pytań (9 skryptów + referencje)
- `ldek-eksport.zip` — walidacja i SQL

Skille działają zarówno w Chat, jak i w Cowork. W Coworku wpisz `/`, żeby
zobaczyć listę zainstalowanych.

### 2.4 Podłączenie folderu

W Coworku zaznacz **„Work in a Folder"** i wskaż `~/Dokumenty/fabryka-ldek/`.
Zatwierdź uprawnienia do odczytu i zapisu.

---

## 3. Pierwsza wiadomość w nowej sesji

Cowork nie pamięta poprzednich sesji tak jak Ty. Zacznij od tego (wklej):

> Pracujemy nad fabryką pytań egzaminacyjnych LDEK/LDEW.
> Przeczytaj `dokumentacja/MANUAL-DLA-BOTA.md` — to reguły wiążące, zwłaszcza
> **reguła zero: żadnych odwołań do materiału źródłowego** w treści pytania,
> opcjach ani wyjaśnieniu.
> Potem przeczytaj `dokumentacja/HANDOVER-ZACHOWAWCZA.md`, żeby wiedzieć,
> co już zrobione.
> Skille `ldek-fabryka` i `ldek-eksport` masz zainstalowane — używaj ich
> skryptów, nie pisz własnych zamienników.
> Mówimy sobie na Ty, wolę konkret od ogólników.

Cowork ma pamięć między sesjami, więc z czasem będziesz mógł to skracać.

---

## 4. Prowadzenie tury — gotowe prompty

### Krok 1: nowy materiał (raz na rozdział)

Wrzuć plik do `materialy/` i napisz:

> Wstaw lokalizatory do `materialy/zac06.txt`: numery `N.N. Tytuł` do nagłówków
> podrozdziałów (kropka po numerze obowiązkowa) i zamień numerację list
> śródtekstowych z `1.` na `1)`.
> **Nie zmieniaj ani jednego słowa oryginału.** Po operacji sprawdź grepem
> kilka nagłówków — zdarzało się sklejenie nagłówka z akapitem.
> Potem uruchom `prep_source.py` i pokaż wynik.

Następnie:

> Policz słowa w sekcjach i zaproponuj podział na tury: 1 pytanie na 110 słów,
> max 30 pytań na turę, granice po podrozdziałach — nigdy w połowie zagadnienia.
> Podaj numery linii dla każdej tury.

### Krok 2: produkcja tury

> Zrób turę 1 dla ZAC-06, linie 1–120, 30 pytań.
> Przebieg:
> 1. `plan_batch.py 30 --seed ZAC06B1` — plan wiążący
> 2. `zest_builder.py` z kluczami T-ZEST z planu — kombinacje kopiuj dosłownie
> 3. napisz batch do `robocze/zac06-batch01.txt`
> 4. `audit_batch.py` — popraw do 0 błędów twardych
> 5. `verify_source.py --source materialy/zac06.txt` — 0 niepotwierdzonych
> 6. `registry.py check --registry rejestr/rejestr-zachowawcza.json`
> 7. `apply_plan.py --seed ZAC06B1-keys` → `wyniki/zac06-batch01-final.txt`
> 8. audyt i weryfikacja **ponownie** po permutacji
> 9. `validate.py`, `to_sql.py --topic-id ZAC-06 --id-prefix zac --schema ldew --batch-label "e_zac_2026/1"`
> 10. `blind_review.py sheet` → `wyniki/zac06-arkusz-b1.md`
>
> Na koniec pokaż raport: liczba pytań, rozkład kluczy, błędy, cytaty.
> **Nie dopisuj do rejestru** — czekamy na ślepą recenzję.

To jedno zadanie na całą turę. Cowork wykona je autonomicznie, pokazując
plan przed wykonaniem.

### Krok 3: ślepa recenzja

Arkusz **musi rozwiązać ktoś, kto nie zna kluczy** — nie ta sama sesja Cowork,
która pisała pytania. Otwórz **osobny czat** (zakładka Chat albo claude.ai)
i wklej arkusz + materiał:

> Rozwiąż ten test wyłącznie na podstawie materiału.
> Format: `ID | litera | pewność 1-5 | uwagi`
> W uwagach zgłoś, jeśli dwie odpowiedzi są poprawne, żadna nie jest poprawna
> albo pytanie jest niejednoznaczne.

Wynik wklej z powrotem do sesji Cowork:

> Oto odpowiedzi ze ślepej recenzji: [wklej]
> Uruchom `blind_review.py compare`. Zastrzeżenia solvera potraktuj poważnie —
> to jedyna bariera, która wyłapuje dystraktory będące podzbiorem klucza.

### Krok 4: zamknięcie

Po czystej recenzji:

> Dopisz batch do rejestru: `registry.py add wyniki/zac06-batch01-final.txt
> --registry rejestr/rejestr-zachowawcza.json --temat ZAC-06`
> Pokaż stan rejestru po dopisaniu.

SQL z `wyniki/` wklejasz do Supabase, uruchamiasz **bez RLS**.

---

## 5. Czego pilnować

**Cowork pokazuje plan przed wykonaniem — czytaj go.** Zwłaszcza przy
operacjach na `materialy/` (nadpisanie materiału źródłowego) i `rejestr/`
(wpis bez recenzji).

**Trzymaj kopię zapasową folderu.** Cowork ma prawo zapisu — pomyłka
w promptcie może nadpisać materiał z lokalizatorami, którego przygotowanie
zajęło godzinę.

**Nie pozwól Coworkowi pisać własnych zamienników skryptów.** Jeśli zobaczysz,
że tworzy własny „audyt", zatrzymaj: bramki są przetestowane i mają
za sobą historię siedmiu naprawionych bugów.

**Recenzja z osobnej sesji.** Sesja, która napisała pytania, zna klucze —
jej „rozwiązanie" testu jest bezwartościowe.

---

## 6. Reguły, które psują batche najczęściej

Pełna lista w `MANUAL-DLA-BOTA.md`. Cztery, które w tej produkcji wracały:

1. **Odwołania do materiału.** „Zgodnie z materiałem", „materiał wymienia" —
   67 pytań musiało zostać wycofanych. Audyt to teraz łapie, ale lepiej
   nie generować.
2. **Ignorowanie `zest_builder.py`.** Kombinacje T-ZEST są wiążące. Ręcznie
   pisane zestawy łamią własności matematyczne (kardynalność, sąsiedztwo).
3. **Klucz jako najdłuższa opcja.** Skracaj usuwając słowa poboczne —
   **nigdy nie okrajaj nazw jednostek chorobowych**. Zdarzyło się
   „dysplazja obojczykowo-czaszkowa" → „dysplazja obojczykowa".
4. **Dystraktor będący podzbiorem klucza.** Klucz „poniżej 90°" + dystraktor
   „poniżej 45°" = dwie poprawne odpowiedzi. Audyt tego nie wykrywa.

---

## 7. Stan produkcji

Rejestr: **181 pozycji**.

| Temat | Pytań | Uwagi |
|---|---|---|
| ZAC-01 Postępowanie lekarsko-stomatologiczne | 12 | w bazie, do podmiany |
| ZAC-02 Ergonomia pracy | 12 | w bazie, do podmiany |
| ZAC-03 Komputer i internet | 12 | w bazie, do podmiany |
| ZAC-04 Materiały (5 tur) | 95 | + 32 czekające |
| ZAC-05 Nieprawidłowości rozwojowe (3 tury) | 50 | + 23 czekające |

**Dwie sprawy otwarte:**

1. **ZAC-04 tura 3** (32 pytania o kompozytach, `ZAC04B3-*`) — przeszła audyt
   i weryfikację, **nie przeszła ślepej recenzji**. Plik w `gotowe-batche/`.
2. **ZAC-05 tura 1** (23 pytania) — 20 pytań potwierdzonych, 3 poprawione
   po zastrzeżeniach solvera czekają na dogrywkę.

Osobno: **ZAC-01/02/03 są w bazie ze starą treścią** (sprzed naprawy odwołań
do materiału). Pliki `NAPRAWA-*.sql` w `gotowe-batche/` to naprawiają —
ale przeczytaj ostrzeżenie w sekcji 8.

---

## 8. Pułapka przy poprawianiu bazy

`to_sql.py` nadaje ID jako `MAX(numer w temacie) + pozycja`. Ponowne wgranie
tego samego pliku **nie zaktualizuje pytań — stworzy duplikaty**.

Do poprawek: `narzedzia/make_update_sql.py`. Przed uruchomieniem sprawdź:

```sql
SELECT count(*) FROM public.questions WHERE topic_id = 'ZAC-01';
```

Liczba musi się zgadzać z liczbą pytań w batchu. Jeśli nie — zatrzymaj się.

---

## 9. Co dalej

Rozdziały 1–5 wyczerpane. Kolejne tematy: próchnica, endodoncja, choroby
miazgi, znieczulenie, izolacja pola zabiegowego, wybielanie.

Procedura nowego rozdziału: materiał do `materialy/` → lokalizatory (krok 1)
→ podział na tury → produkcja. Rejestr jest wspólny dla całej zachowawczej.

---

## 10. Kiedy wyjść z Coworka

- **Zmiana w samej fabryce** (nowa reguła w audycie, nowy typ pytania) —
  do czatu, tam warto mieć pełen kontekst dyskusji.
- **Praca seryjna nocą, bez nadzoru** — `fabryka.py` przez API, opisany
  w `OPTYMALIZACJA-KOSZTOW.md`; nadaje się też do `/schedule`.
- **Ślepa recenzja** — zawsze osobna sesja bez dostępu do kluczy.
