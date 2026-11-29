# Audyt ręczny

Skrypt `scripts/audit_batch.py` łapie wzorce liczbowe i frazy. To, co poniżej,
wymaga czytania ze zrozumieniem — i to jest różnica między batchem poprawnym
formalnie a batchem dobrym.

Przejdź to **przed** oddaniem batcha, pytanie po pytaniu.

---

## Na poziomie pojedynczego pytania

### Jedna najlepsza odpowiedź

- [ ] Czy istnieje kontekst, w którym któryś dystraktor też byłby prawidłowy?
      Jeśli tak — dopisz do trzonu warunek, który to wyklucza, albo wymień opcję.
- [ ] Czy klucz jest **najlepszy**, czy tylko **poprawny**? Jeśli dwa warianty są
      poprawne, a klucz jest „bardziej", pytanie jest wadliwe — chyba że trzon
      jawnie pyta o postępowanie z wyboru.
- [ ] Czy da się odpowiedzieć bez czytania opcji? Jeśli tak — dobrze, to znak, że
      trzon jest kompletny.

### Przestrzeń odpowiedzi

- [ ] Wszystkie A–E dotyczą tej samej encji (jeśli trzon ją ustala)
- [ ] Wszystkie A–E należą do tej samej kategorii pojęciowej (leki vs zabiegi vs
      objawy — nie mieszaj)
- [ ] Żadne dwie opcje nie są synonimami ani nie zawierają się w sobie
- [ ] Wszystkie opcje są **niezależnie oceniane** — wybór jednej nie przesądza
      o innej

### Dystraktory — najczęstsze grzechy

- [ ] **Import prawdy z innej encji.** Czy któryś dystraktor to prawdziwy fakt,
      ale o innym leku / chorobie / materiale / narzędziu? To wygląda mądrze i
      jest bezwartościowe — student albo zna tamten fakt i się gubi bez powodu,
      albo nie zna i wybiera losowo.
- [ ] **Drugi ukryty błąd.** Czy któryś dystraktor ma dwie niezależne
      nieprawidłowości, gdy pozostałe mają po jednej? Wyróżnia się jako
      „najbardziej fałszywy" i pada pierwszy.
- [ ] **Wypełniacz.** Czy dla każdego dystraktora potrafisz jednym zdaniem
      powiedzieć, kto i dlaczego go wybierze? Jeśli nie — wymień.
- [ ] Czy co najmniej dwa dystraktory są w **odległości jeden** od klucza?
- [ ] Czy któryś dystraktor da się odrzucić samą logiką, bez wiedzy?

### Przeciek trzonu

- [ ] Czy jakieś słowo z trzonu powtarza się **tylko** w kluczu? To najbardziej
      podstępny cue, bo autor go nie widzi.
- [ ] Czy rodzaj/liczba/przypadek w trzonie pasuje do wszystkich pięciu opcji?
- [ ] Czy trzon nie zdradza odpowiedzi przez zakres („u dzieci w wieku 6–9 lat"
      przy jednej opcji pediatrycznej)?

### Wyjaśnienie

- [ ] **Zero liter.** Ani jednego „odpowiedź C", „wariant B", „opcja A".
- [ ] Zero odwołań do źródła („według skryptu", „w prezentacji").
- [ ] Zero notatek warsztatowych.
- [ ] Czy wyjaśnia **decydujące kryterium**, czy tylko powtarza treść klucza?
      Powtórzenie klucza innymi słowami to nie wyjaśnienie.
- [ ] Czy adresuje najsilniejszą pułapkę?
- [ ] 3–5 zdań. Krócej — nie uczy. Dłużej — nikt nie przeczyta.

---

## Na poziomie batcha

### Rozkład

- [ ] Klucze: przy 30 pytaniach dokładnie 6 na literę. Przy ≥20 — 15–25%.
- [ ] Nie więcej niż dwa te same klucze pod rząd.
- [ ] Typy pytań mniej więcej w proporcjach korpusu (T-UZUP ~36%, T-ZEST ~30%,
      T-OCEN ~25%, reszta formy pochodne) — chyba że użytkownik zamówił inaczej.

### Redundancja

- [ ] Czy dwa pytania testują tę samą granicę decyzyjną? Jeśli tak, jedno wypada
      — nawet jeśli brzmią różnie.
- [ ] Czy któreś pytanie zdradza odpowiedź na inne? (np. jedno pyta o klasyfikację,
      drugie ma tę klasyfikację w opcjach)
- [ ] Czy pokrycie materiału jest równomierne, czy trzy pytania siedzą na jednej
      stronie skryptu?

### Rytm

- [ ] Co najmniej cztery różne rodziny trzonów przy ≥10 pytaniach.
- [ ] Żadna rodzina otwarć nie przekracza 45%.
- [ ] Czy wyjaśnienia nie zaczynają się wszystkie tak samo?
- [ ] Czy profil długości opcji jest zróżnicowany między pytaniami?

### Autentyczność

- [ ] Czy któreś pytanie jest zbyt bliskie znanemu pytaniu CEM? Ta sama granica
      wyprowadzona niezależnie — OK. Ten sam zestaw opcji — nie.
- [ ] Czy batch nie „pachnie" generatorem? Przeczytaj pięć losowych pytań pod
      rząd na głos. Jeśli słychać szablon, wróć do rytmu.

---

## Kiedy wyrzucić pytanie

Nie polerować. Wyrzucić i wziąć inny konstrukt, jeśli:

- po jednej naprawie dalej ma fatalny problem
- trzeba dopisać trzy warunki do trzonu, żeby klucz był jednoznaczny
- dystraktory wymagają wiedzy spoza zakresu materiału
- pytanie jest poprawne, ale nie różnicuje (każdy przygotowany odpowie, każdy
  nieprzygotowany nie odpowie — to nie jest informacja)

Sklejaniec po trzech naprawach jest gorszy niż pytanie, którego nie ma.

---

## Co powiedzieć przy oddaniu

Bądź uczciwy co do statusu. Fabryka produkuje **szkic strukturalnie poprawny** —
nie zwalidowany merytorycznie. Napisz wprost:

> 30 pytań, szkic po audycie strukturalnym. Rozkład kluczy 6/6/6/6/6, cztery
> rodziny trzonów, zero fraz zakazanych. **Wymaga walidacji merytorycznej** —
> szczególnie [wskaż 2–3 pytania, co do których masz najmniejszą pewność].

Wskazanie własnych słabych punktów jest cenniejsze niż deklaracja, że wszystko
jest w porządku. Walidator wie wtedy, gdzie patrzeć najuważniej.
