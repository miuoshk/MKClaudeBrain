# Fabryka pytań — instrukcja ogólna

> Dla dowolnego przedmiotu, nie tylko ortodoncji.
> Czytasz raz, potem trzymasz obok.

---

## Zanim zaczniesz: przygotuj materiał

Fabryka potrzebuje **pliku tekstowego**, nie PDF-a. Powód jest konkretny: jedna
z bramek sprawdza, czy każdy cytat w pytaniu naprawdę istnieje w podręczniku.
Bez pliku tekstowego ta bramka nie działa, a to jedyna automatyczna ochrona
przed zmyślonym cytatem.

### Jak przygotować

1. Wyeksportuj rozdział do `.txt`. Kolejność prób: `pdftotext -layout`, potem OCR
   (Adobe, ABBYY), na końcu przepisanie ręczne.
2. Zachowaj **lokalizatory** — albo znaczniki stron `[s.325]`, albo numerację
   podrozdziałów (`10.4.`, `13.1.2.`). Bez nich nie sprawdzimy, czy cytat jest z tego
   miejsca, co deklarujesz.
3. Sprawdź jakość: wklej plik do czatu i napisz *„sprawdź materiał"*.

### Uwaga na konwersję przez model

Jeśli prosisz jakikolwiek model o przerobienie PDF-a na tekst, napisz wprost:
**„przepisz dosłownie, nie streszczaj, nie poprawiaj, zachowaj wszystkie liczby"**.
Modele domyślnie skracają i parafrazują, a wtedy weryfikacja cytatów zaczyna
odrzucać zdania prawdziwe — bo w materiale nie ma ich już w tej postaci.

**Nie poprawiaj literówek w źródle.** Jeśli podręcznik ma błąd drukarski, cytat
musi go zawierać. Inaczej bramka odrzuci prawidłowy cytat.

---

## Krok 1 — okno A: produkcja

Otwórz czat, załącz plik `.txt`, rejestr i skille, napisz:

> Zrób 25 pytań z tego materiału. Temat: ORT-03, przedmiot ortodoncja.

Reszta dzieje się sama: losowanie planu, projektowanie dystraktorów, pisanie,
bramki. Dostaniesz plik `.txt` z pytaniami i **arkusz do ślepej recenzji**.

### Ile pytań zamawiać

**Reguła: 1 pytanie na 110 słów materiału.** Rozdział 2500 słów → ~23 pytania.
Jeśli poprosisz o więcej, niż materiał wytrzyma, fabryka to powie — nie rozciągaj
na siłę, bo nadmiar to wypełniacze, które psują cały batch.

Przy materiale powyżej 4000 słów lepiej iść w turach: 30 pytań → sprawdzenie
pokrycia → dobitka na luki.

### Czego się spodziewać

**Pierwszy audyt pokaże dziesiątki błędów.** To normalne — w tej sesji było
od 26 do 50 błędów przy pierwszym przebiegu każdego batcha. Fabryka ma
wypracowaną pętlę naprawczą i doprowadza to do zera. Nie panikuj, gdy zobaczysz
taki komunikat w trakcie pracy.

---

## Krok 2 — okno B: ślepa recenzja

**To jest krok, którego nie wolno pominąć.** Bramki maszynowe sprawdzają budowę
pytania. Nie sprawdzają, czy klucz jest prawdziwy — tego nie da się policzyć.

Otwórz **nowy, pusty czat**. Załącz:
- ten sam plik `.txt` z materiałem,
- **arkusz** z kroku 1.

Napisz:

> Rozwiąż ten arkusz wyłącznie na podstawie załączonego materiału.

Model zwróci tabelkę. Skopiuj ją i wróć do okna A.

### Czego absolutnie nie robić

**Nie wysyłaj do okna B pliku z pytaniami.** Zawiera klucze i wyjaśnienia.
Model, który widzi klucz, nie rozwiązuje pytania — potwierdza je, a cała recenzja
staje się bezwartościowa. Wysyłasz **wyłącznie arkusz**.

To samo dotyczy zadawania pytań w tym samym oknie, w którym powstały.
Nie ma znaczenia, jak sformułujesz prośbę — klucz jest w kontekście.

---

## Krok 3 — powrót do okna A

Wklej odpowiedzi z okna B i napisz:

> Porównaj ze ślepą recenzją.

Dostaniesz listę rozbieżności. Jak je czytać:

| Sytuacja | Co to znaczy |
|---|---|
| Solver wybrał inną literę, bez uwagi | Prawdopodobnie **błąd klucza**. Sprawdź w materiale. |
| Uwaga `DWIE` | Pytanie ma dwie obronne odpowiedzi — **do przerobienia**. |
| Uwaga `NIEJASNE` | Trzon nie zawiera danych do decyzji — **do przerobienia**. |
| Uwaga `BRAK` | Żadna opcja nie oddaje prawidłowego zestawu — **zła maska**. |
| Uwaga `SPRZECZNE` | Klucz kłóci się z materiałem — **sprawdź natychmiast**. |
| Trafił, ale pewność 1–2 | Mógł zgadnąć. Warto obejrzeć. |

### Jak interpretować 100% zgodności

Zależy od materiału:

- **Materiał opisowy, koncepcyjny** → 100% to sygnał ostrzegawczy. Pytania mogą być
  rozstrzygalne przez samo odnalezienie zdania. Celuj w 85–90%.
- **Materiał gęsty liczbowo** (dawki, wymiary, daty, klasyfikacje) → 100% jest
  normalne. Tu naprawdę jest jedna prawidłowa liczba.

Po naprawie napisz: *„zrób SQL"*.

---

## Krok 4 — walidacja merytoryczna

Batch powinien trafić do walidatora z wiedzą dziedzinową. **Ślepa recenzja tego
nie zastępuje** — potwierdza tylko, że pytania są rozwiązywalne z materiału
i mają jedną obronną odpowiedź. Nie potwierdza, że są zgodne z tym, czego uczy katedra.

Przekaż walidatorowi listę pytań zakwestionowanych w kroku 3 — to mu oszczędzi
czasu i pokaże, gdzie patrzeć najuważniej.

---

## Wgranie do bazy

Supabase → SQL Editor → wklej plik → **„Run without RLS"**.

Nigdy „Run and enable RLS". Batch kończy się aktualizacją licznika pytań —
nie usuwaj tej części, bo siatka przedmiotów pokaże złe liczby.

---

## Rejestr — żeby nie robić dwa razy tego samego

Fabryka widzi tylko batch, nad którym pracuje. Pytanie powtórzone z materiału
sprzed miesiąca przejdzie bez śladu.

Po zaakceptowaniu batcha napisz: *„dopisz do rejestru"* i zachowaj plik
`rejestr.json`. Przy każdym kolejnym batchu załącz go razem z materiałem —
fabryka sprawdzi kolizje, w tym pytania z przeformułowanym trzonem i tym samym
zestawem odpowiedzi.

**Przy dobitce do istniejącego tematu:** jeśli scalasz stary batch z nowym,
do rejestru idą **tylko nowe pytania**. Inaczej rejestr zgłosi stare jako
duplikaty samych siebie.

---

## Najczęstsze błędy operatora

1. **Wysłanie batcha zamiast arkusza do okna B.** Unieważnia recenzję.
2. **Pominięcie kroku 2**, bo „bramki przeszły". Bramki nie sprawdzają
   prawdziwości klucza.
3. **Materiał ze streszczenia.** Weryfikacja cytatów zacznie odrzucać zdania
   prawdziwe i przestaniesz jej ufać.
4. **Poprawianie literówek w źródle.** Cytat musi pasować do tego, co jest.
5. **Zamawianie 40 pytań z 10 stron.** Dostaniesz 15 dobrych i 25 wypełniaczy.
6. **Traktowanie zielonego audytu jako gotowości.** Zielony audyt znaczy
   „poprawnie zbudowane", nie „prawdziwe".
7. **Panika przy 40 błędach w pierwszym audycie.** To normalny etap pracy.

---

## Skrót

```
materiał .txt z lokalizatorami
   ↓
okno A:  „Zrób 25 pytań. Temat: ORT-03"       → batch + arkusz
   ↓
okno B:  arkusz + materiał, BEZ batcha         → tabelka odpowiedzi
   ↓
okno A:  „Porównaj ze ślepą recenzją"          → lista rozbieżności
   ↓
naprawa → „zrób SQL" → walidacja merytoryczna → Supabase
   ↓
„dopisz do rejestru" → zachowaj rejestr.json
```
