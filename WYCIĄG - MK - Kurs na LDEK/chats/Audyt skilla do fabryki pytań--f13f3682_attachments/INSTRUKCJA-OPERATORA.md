# Fabryka pytań — instrukcja obsługi

Jedna strona. Przeczytaj raz, potem trzymaj obok.

---

## Zanim zaczniesz: przygotuj materiał

Fabryka potrzebuje **pliku tekstowego**, nie PDF-a. Powód jest konkretny:
jedna z bramek sprawdza, czy każdy cytat w pytaniu naprawdę istnieje
w podręczniku. Bez pliku tekstowego ta bramka nie działa, a to jedyna
automatyczna ochrona przed zmyślonym cytatem.

**Jak przygotować:**

1. Wyeksportuj rozdział do `.txt`. Kolejność prób: `pdftotext -layout`,
   potem OCR (np. Adobe, ABBYY), na końcu przepisanie ręczne.
2. Dopisz na początku każdego akapitu znacznik strony: `[s.325]`.
   Bez tego nie sprawdzimy, czy numer strony w pytaniu się zgadza.
3. Sprawdź jakość: wklej plik do czatu i napisz *„sprawdź materiał"*.

**Uwaga na konwersję przez model.** Jeśli prosisz jakikolwiek model
o przerobienie PDF-a na tekst, napisz wprost: **„przepisz dosłownie, nie
streszczaj, nie poprawiaj, zachowaj wszystkie liczby"**. Modele domyślnie
skracają i parafrazują, a wtedy weryfikacja cytatów zaczyna odrzucać zdania
prawdziwe — bo w materiale nie ma ich już w tej postaci.

Materiał gotowy wygląda tak:

```
[s.325] Badania prowadzone techniką skanowania 3D wykazały, że podczas
oczyszczania szkliwa dochodzi do utraty jego powierzchownej warstwy
o grubości około 50 mikrometrów.
```

---

## Krok 1 — okno A: produkcja

Otwórz czat, załącz plik `.txt` i napisz:

> Zrób 15 pytań z tego materiału. Temat: ORTO-10, przedmiot ortodoncja.

To wszystko. Reszta dzieje się sama: losowanie planu, projektowanie
dystraktorów, pisanie, bramki. Dostaniesz plik `.txt` z pytaniami
i **arkusz do ślepej recenzji**.

**Ile pytań zamawiać:** rozdział na 15–20 stron unosi 15–25 sensownych
pytań. Jeśli poprosisz o więcej, niż materiał wytrzyma, fabryka to powie —
nie rozciągaj na siłę, bo nadmiar to śmieci, które psują cały batch.

**Jeśli to pierwszy batch z nowego materiału**, dostaniesz najpierw pilotaż
5 pytań do akceptacji. Obejrzyj, powiedz co poprawić, dopiero potem lecimy
z resztą.

---

## Krok 2 — okno B: ślepa recenzja

**To jest krok, którego nie wolno pominąć.** Bramki maszynowe sprawdzają
budowę pytania. Nie sprawdzają, czy klucz jest prawdziwy — tego nie da się
policzyć.

Otwórz **nowy, pusty czat**. Załącz:
- ten sam plik `.txt` z materiałem,
- **arkusz** z kroku 1.

Napisz:

> Rozwiąż ten arkusz wyłącznie na podstawie załączonego materiału.

Model zwróci tabelkę. Skopiuj ją i wróć do okna A.

### Czego absolutnie nie robić

**Nie wysyłaj do okna B pliku z pytaniami.** Zawiera klucze i wyjaśnienia.
Model, który widzi klucz, nie rozwiązuje pytania — potwierdza je, a cała
recenzja staje się bezwartościowa. Wysyłasz **wyłącznie arkusz**.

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
| Uwaga `SPRZECZNE` | Klucz kłóci się z materiałem — **sprawdź natychmiast**. |
| Trafił, ale pewność 1–2 | Mógł zgadnąć. Warto obejrzeć. |

**Zgodność 100% to nie jest dobry wynik.** Znaczy, że pytania są za łatwe.
Przy dobrym batchu z trudnego materiału spodziewaj się 80–90% i kilku
uzasadnionych zastrzeżeń.

Po naprawie napisz: *„zrób SQL"*. Dostaniesz plik gotowy do Supabase.

---

## Krok 4 — walidacja merytoryczna

Batch idzie do walidatora z wiedzą dziedzinową (Kasia). **Ślepa recenzja
tego nie zastępuje** — potwierdza tylko, że pytania są rozwiązywalne
z materiału i mają jedną obronną odpowiedź. Nie potwierdza, że są zgodne
z tym, czego uczy katedra.

Przekaż walidatorowi listę pytań zakwestionowanych w kroku 3 — to mu
oszczędzi czasu i pokaże, gdzie patrzeć najuważniej.

---

## Wgranie do bazy

Supabase → SQL Editor → wklej plik → **„Run without RLS"**.

Nigdy „Run and enable RLS". Batch kończy się aktualizacją licznika pytań —
nie usuwaj tej części, bo siatka przedmiotów pokaże złe liczby.

---

## Rejestr — żeby nie robić dwa razy tego samego

Fabryka widzi tylko batch, nad którym pracuje. Pytanie powtórzone
z materiału sprzed miesiąca przejdzie bez śladu.

Po zaakceptowaniu batcha napisz: *„dopisz do rejestru"* i zachowaj plik
`rejestr.json`. Przy każdym kolejnym batchu załącz go razem z materiałem —
fabryka sprawdzi kolizje, w tym pytania z przeformułowanym trzonem
i tym samym zestawem odpowiedzi.

---

## Najczęstsze błędy operatora

1. **Wysłanie batcha zamiast arkusza do okna B.** Unieważnia recenzję.
2. **Pominięcie kroku 2**, bo „bramki przeszły". Bramki nie sprawdzają
   prawdziwości klucza.
3. **Materiał ze streszczenia.** Weryfikacja cytatów zacznie odrzucać
   zdania prawdziwe i przestaniesz jej ufać.
4. **Zamawianie 40 pytań z 10 stron.** Dostaniesz 15 dobrych i 25 wypełniaczy,
   a wypełniacze psują cały batch.
5. **Traktowanie zielonego audytu jako gotowości.** Zielony audyt znaczy
   „poprawnie zbudowane", nie „prawdziwe".

---

## Skrót

```
materiał .txt ze znacznikami [s.NNN]
   ↓
okno A:  „Zrób 15 pytań. Temat: ORTO-10"        → batch + arkusz
   ↓
okno B:  arkusz + materiał, BEZ batcha           → tabelka odpowiedzi
   ↓
okno A:  „Porównaj ze ślepą recenzją"            → lista rozbieżności
   ↓
naprawa → „zrób SQL" → walidacja merytoryczna → Supabase
```
