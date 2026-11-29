# Zlecenie: rozdział podręcznika „Nerwy czaszkowe i zwoje głowy” (ANA-NER)

Piszesz jeden plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-NER.md` w formacie ZENIT-MD v2. To rozdział pilotażowy całej anatomii: Miłosz (student stomatologii, właściciel produktu) oceni go przed resztą serii.

## Przeczytaj najpierw (w całości)
1. `/home/claude/kursnaldek/docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`: format; **§14 „Kanon po audycie” obowiązuje i wygrywa** przy sprzeczności z wcześniejszymi punktami.
2. Wzorzec stylu: `/home/claude/kursnaldek/content/biochemia/podrecznik/BCH-08.md` (budowa sekcji, ZAPAMIĘTAJ, łańcuchy, analogie, wytłumacz, pułapki). **Uwaga: wzorzec ma „(s. N)” – my numerów stron NIE dajemy w ogóle.**
3. `/home/claude/hasla/NER.pack.json`: 8 sekcji w kolejności, przy każdej hasła (id, nazwa, aliasy, strony repetytorium do szukania) i pytania, na które sekcja ma odpowiadać (treść, opcje, klucz `k`, zasada `z`).

## Źródła
- **Główne:** `/home/claude/hasla/rep_NER.txt` (Repetytorium, nerwy czaszkowe i część autonomiczną; znaczniki `[s.N]` tylko do orientacji) oraz cały `/home/claude/hasla/repetytorium.txt` (grep po stronach z `strony_rep`).
- **Pomocnicze:** `/home/claude/hasla/boch_t5_NER.txt` (Bochenek t. 5: nerwy czaszkowe, część przywspółczulna i głowowa układu autonomicznego). Używasz go tylko tam, gdzie repetytorium jest za krótkie albo milczy (np. jądro Westphala-Edingera, porażenie ośrodkowe vs obwodowe n. VII, objawy porażeń).
- **Nic spoza tych dwóch książek.** Żadnych ramek `[!POZA]`/„Uzupełnienie”, żadnych `:przypis` do internetu, żadnej wiedzy „z pamięci”, która nie ma oparcia w tych tekstach. Jeśli pytanie z pakietu wymaga faktu, którego nie ma w żadnej z książek, napisz o tym w raporcie, nie w rozdziale.
- Repetytorium ma znane błędy: kąt żylny tworzy ż. (nie t.) podobojczykowa; włókna wydzielnicze dla gruczołu łzowego są przywspółczulne z n. VII (przez n. skalisty większy, zwój skrzydłowo-podniebienny, n. jarzmowy, n. łzowy), a nie „współczulne” (s. 652). Piszesz wersję poprawną, bez komentowania książki.

## Decyzje Miłosza (wiążące)
- **Zero numerów stron** w tekście: żadnych „(s. N)”. We frontmatterze `strony: "—"`.
- Jeden podręcznik dla stomatologii i lekarskiego. Haczyk kliniczny w sekcjach ma być **stomatologiczny**, gdy się da: znieczulenia przewodowe (V2, V3, IANB, n. językowy), szerzenie zakażeń, urazy, porażenie n. VII po znieczuleniu, ból odniesiony, odruchy. Bez wymyślania dawek.
- Eponimy tylko jako nazwy struktur (np. jądro Westphala-Edingera, splot Kiesselbacha nie dotyczy tego rozdziału).
- Głos podręcznika, druga osoba, czas teraźniejszy. Zero „autor podaje”, „według repetytorium”, „Bochenek pisze”.
- Zero słów: egzamin, kolokwium, wejściówka, klucz, dystraktor, „pytanie” w znaczeniu testu – poza ramką `[!PULAPKA]` (tam tylko „egzamin”, jeśli naprawdę trzeba). Zero „kluczowy/kluczowa/kluczowe”, „LDEW”, „zenit”, „audyt”, „baza pytań”. Zakazane też: „warto zauważyć”, „należy podkreślić”, „istotne jest”, „odgrywa ważną rolę”, myślniki jako wtrącenia (–) w środku zdania.

## Budowa (Kanon §14)
- Frontmatter:
```yaml
---
id: ana-ana-ner
temat: ANA-NER
przedmiot: anatomia
tytul: Nerwy czaszkowe i zwoje głowy
slug: nerwy-czaszkowe
podtytul: Jądra, przebieg, gałęzie i zwoje przywspółczulne
wersja: 1.0.0
status: draft
recenzja: auto
recenzent: null
zrodlo: "Anatomia człowieka. Repetytorium, PZWL 2014; Bochenek A., Reicher M., Anatomia człowieka, t. V"
strony: "—"
source_hash: "-"
tagi: [nerwy-czaszkowe, uklad-nerwowy-obwodowy, glowa-i-szyja]
przekierowania: []
---
```
- `# Nerwy czaszkowe i zwoje głowy`, potem `:::esencja` (4–8 punktów, łącznie ≤ 900 znaków, punkt ≤ 140 znaków).
- Zaraz po esencji dokładnie 2 × `::pytanie{id="…" rola="pretest"}`.
- 8 sekcji w kolejności z pakietu, kotwice = `anchor` z pakietu:
  `::::sekcja{#anchor waga=N hasla="id1,id2,…"}` … `::::`
  - **Wagi:** 3 dla `trojdzielny`, `bledny`, `dodatkowy-podjezykowy`; 2 dla pozostałych.
  - `hasla` = **wszystkie** id haseł tej sekcji z pakietu (to dom hasła; kolejność: najważniejsze najpierw). Nie wymyślaj nowych id.
  - Pierwszy element: `## Tytuł` (z pakietu, możesz wygładzić), potem `> [!ZAPAMIETAJ]` bez tytułu (1–3 zdania, ≤ 400 znaków), potem **haczyk kliniczny** w 1–2 zdaniach (nie powtarza ramki).
  - 300–1200 słów na sekcję, cały rozdział ≤ ok. 9000 słów. Średnio ~13 słów na zdanie, maks. 5% zdań > 25 słów, akapit ≤ 5 zdań.
  - Sekcje z wagą 3: co najmniej jeden `> [!LANCUCH] Tytuł` (lista numerowana, pełne zdania) albo `> [!ANALOGIA] Tytuł`, oraz co najmniej jeden `:::wytlumacz` … `:::`.
  - **Przebiegi, gałęzie, unerwienia, zawartość otworów i zwojów (korzenie: czuciowy, przywspółczulny, współczulny; włókna zazwojowe; narząd docelowy) – w tabelach GFM.** Proza tłumaczy logikę, tabela trzyma fakty.
  - `:::roznicowanie{a="slug" b="slug"} … :::` (3 kolumny: Cecha | A | B, gwiazdka ` *` przy cesze, o którą pytają) dla par mylonych, np. porażenie ośrodkowe vs obwodowe n. VII nie jest parą haseł, więc tam zwykła tabela; `:::roznicowanie` tylko między dwoma hasłami z pakietu (np. zwój skrzydłowo-podniebienny vs zwój uszny, n. krtaniowy górny vs n. krtaniowy wsteczny). Maks. 3 takie tabele w rozdziale.
  - `> [!PULAPKA]` (≤ 500 znaków) tylko przy realnej pomyłce widocznej w pytaniach pakietu (np. struna bębenkowa odchodzi w kanale, nie po wyjściu przez otwór rylcowo-sutkowy; lewy n. krtaniowy wsteczny owija łuk aorty, prawy t. podobojczykową).
  - `[B]` (złota kropka) przy 1–2 najważniejszych faktach na 1000 słów, na końcu akapitu.
  - H3 wolno, H4 nie. Bez pogrubionych pseudo-nagłówków. Pogrubienie tylko termin przy pierwszym użyciu, maks. 4 na sekcję.
  - Na końcu każdej sekcji 1 × `::pytanie{id="…" rola="sekcja"}` (id z pytań tej sekcji w pakiecie).
- Po ostatniej sekcji 4 × `::pytanie{id="…" rola="zamykajacy"}` (z różnych sekcji, inne niż pretest i sekcyjne).
- **Pozostałych pytań nie osadzaj** – są odłożone dla bramki solvera. Ale treść rozdziału **musi pozwalać odpowiedzieć na każde pytanie z pakietu** (bramka: model z samym rozdziałem ma trafić ≥ 85%). Przejdź pytania sekcji jedno po drugim i upewnij się, że rozstrzygający fakt jest w tekście albo tabeli.
- Przypisów i sekcji „Źródła” nie dodawaj (bibliografię składa aplikacja z frontmattera).
- Ryciny: nie wstawiaj `::rycina`. W raporcie zaproponuj listę 6–10 rycin (co, skąd: Netter / Bochenek t. V / repetytorium ryc. N, do której sekcji).

## Kontrola przed oddaniem (skrypt python, popraw aż przejdzie)
- frontmatter jak wyżej; jeden H1 = `tytul`; esencja 4–8 punktów ≤ 900 znaków;
- 8 sekcji, kotwice z pakietu, każda: H2 → ZAPAMIETAJ → … → `::pytanie rola="sekcja"`; brak H4;
- każde id z `hasla` istnieje w pakiecie, każde hasło pakietu jest w `hasla` swojej sekcji;
- 2 pretest, 4 zamykające, bez powtórzeń ról; wszystkie id pytań z pakietu;
- słowa sekcji 300–1200; brak „(s. ”; brak słów zakazanych (case-insensitive, odmiana);
- średnia długość zdania i % zdań > 25 słów (wypisz);
- zero znaków „–” użytych jako wtrącenie w środku zdania (zakresy liczbowe jak „C1–C4” są w porządku).

## Raport (krótko)
Liczba słów (rozdział i sekcje), średnia długość zdania, liczba łańcuchów/analogii/wytłumacz/tabel/pułapek, lista pytań z pakietu, na które tekst NIE daje jednoznacznej odpowiedzi (z powodem), miejsca, gdzie sięgnąłeś do Bochenka, propozycja rycin.
