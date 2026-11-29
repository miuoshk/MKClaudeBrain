# Brief — Zachowawcza, etap 2: brakujące pytania (nowe) + UFO 3.0

Katalog: `W=/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/zac`
Produkt premium Kurs na LDEW/LDEK, przedmiot `ldew-stomatologia-zachowawcza`. **Do bazy nic nie piszesz** (zero SQL; SELECT też niepotrzebny — wszystko masz w plikach).

## Twój rozdział
Dostajesz jeden temat `ZAC-NN`. Wejście:
- `W/ksiazka/ZNN.txt` — rozdział podręcznika „Stomatologia zachowawcza” (kanon). Przeczytaj go **w całości**.
- `W/etap2/istniejace/ZAC-NN.txt` — wszystkie pytania, które w temacie zostają aktywne (po etapie 1, już poprawione). Przeczytaj w całości.
- `W/etap2/wskazowki.md` — luki zgłoszone w etapie 1 (punkt wyjścia, nie lista zamknięta).
- `W/etap2/plan.json` → `"ZAC-NN"`: `N` (docelowa liczba nowych pytań), `ids` (ID do użycia po kolei — dokładnie te), `klucze_sba` (wiążący plan liter klucza dla pytań SBA, w kolejności pytań).
- Standard i format: `W/STANDARD-UFO-3.0.md` (sekcje 1, 3, 6, 7 — przeczytaj przed pierwszym pytaniem), `W/fab/README.md` sekcja 2 (format pól), `W/fab/wzorce/poprawki-chs-ufo3.txt` (wzorce), przykład gotowej partii z etapu 1 w tym temacie: dowolny `W/partie/zXX.txt` z Twoim TEMAT (zobacz `grep -l "TEMAT: ZAC-NN" W/partie/*.txt`).

## Krok 1 — mapa pokrycia (zanim napiszesz pytanie)
Przejdź rozdział podrozdział po podrozdziale. Wypisz (w pliku roboczym `W/etap2/partie/nNN.mapa.md`) egzaminowalne konstrukty: twierdzenie rozstrzygalne + testowana decyzja + błąd granicznego studenta (z czym myli). Oznacz każdy: POKRYTY (podaj id istniejącego pytania) / LUKA. Pomijaj ciekawostki, nazwiska bez znaczenia klinicznego, daty, liczby bez decyzji klinicznej, przestarzałe szczegóły technologiczne.
Wybierz `N` najważniejszych luk (egzamin LDEW/LDEK, kliniczne decyzje, klasyfikacje, wartości z konsekwencją). Jeśli rozdział realnie unosi mniej sensownych nowych pytań niż `N` — napisz mniej i uzasadnij w raporcie (lepiej 6 świetnych niż 10 z waty). Jeśli luk jest wyraźnie więcej i są ważne — możesz napisać do N+4 (dalsze ID dopisz sam, kolejne numery po ostatnim z `ids`). **Zero duplikatów** z istniejącymi pytaniami: nowe pytanie nie może testować tego samego faktu tą samą granicą decyzyjną.

## Krok 2 — projektuj dystraktory PRZED treścią
- Typ: mieszaj SBA (`T-UZUP`, w tym winiety kliniczne „Pacjent… Najbardziej prawdopodobne / postępowanie z wyboru”) i zestawy stwierdzeń (`T-ZEST`/`T-OCEN`). Ok. 60–70% SBA, reszta zestawy. Preferuj winiety i pytania decyzyjne nad suche definicje.
- Każde SBA: ≥ 2 dystraktory „w odległości jeden” od klucza (zmieniona dokładnie jedna cecha decydująca), każdy z kotwicą (dlaczego kusi) i granicą (dlaczego nie). Wszystkie A–E w tej samej przestrzeni odpowiedzi (ta sama kategoria, ta sama forma gramatyczna). Zero prawdziwych faktów o innej encji jako dystraktor bez granicy.
- **Klucz nigdy nie jest najdłuższą opcją**; nie jest też wyraźnie najkrótszy (> 25% poniżej mediany). Jeden długi dystraktor-pułapka dozwolony.
- **Zakaz par lustrzanych** (dystraktor = klucz z zamienionymi rolami / zaprzeczeniem).
- Plan kluczy SBA z `klucze_sba` jest wiążący: i-te pytanie SBA ma klucz z i-tej pozycji listy (dla zestawów lista nie obowiązuje — pomiń pozycję albo wykorzystaj ją, jak wolisz, byle rozkład SBA był zgodny z planem w kolejności).
- Zestawy: 5 stwierdzeń `1) …` (wprowadzenie, pusta linia, każde w osobnej linii, ≤ 200 znaków każde). Opcje w formacie bazy: „1, 3 i 5”, „tylko 2”, „wszystkie wymienione” (oszczędnie, nie jako klucz częściej niż losowo). **Nie używaj „żadne z wymienionych”.** Najpierw ustal prawdziwość każdego stwierdzenia wobec książki, potem ułóż opcje. Opcje: ≥ 3 różne liczności zestawów, liczność klucza dzielona z ≥ 2 innymi opcjami, liczba prawdziwych stwierdzeń 1–4 i zmienna między pytaniami, prawda nie zawsze na tych samych pozycjach. Fałszywe stwierdzenie ma być fałszywe klinicznie (nie „według podziału jednego autora”) i brzmieć wiarygodnie.
- Trzon samowystarczalny, pytanie wprost; bez „Zaznacz”, negacja małymi literami („nie jest”), bez odwołań do źródła („według podręcznika/autorów/tabeli”, „w rozdziale”…). Neutralność rodzajowa (zero -łeś/-łaś). Terminologia CEM/LDEK.
- **Siła twierdzenia = siła źródła**: książka mówi „zwykle/może/zaleca się” → nie pisz „zawsze/jedyny/konieczny”.

## Krok 3 — pola UFO 3.0 (od razu, nie prozą)
Dokładnie jak w etapie 1: SBA → ZASADA, WYJAŚNIENIE (akapit 1 odcina PIVOT; ≤ 70 słów; 1–3 boldy), PIVOT `litera | kryterium`, DLACZEGO-NIE dla każdej opcji poza kluczem (≤ 22 słowa, zachowaj kwalifikator opcji), opcjonalnie PUŁAPKA/KONTRAST. Zestaw → ZASADA, WYJAŚNIENIE (1 zdanie ≤ 300 zn.), STWIERDZENIA `n | P/F | etykieta ≤60 | uzasadnienie ≤250 | korekta ≤160 (tylko F)`, PIVOT `n | kryterium`, opcjonalnie PUŁAPKA/KONTRAST. Twarde zakazy jak w etapie 1 (litery opcji w treści, #, emoji, prosty cudzysłów ", meta-odwołania, -łeś/-łaś, tryb rozkazujący na początku komentarza, „wszystkie/żadne z powyższych”, TODO, wata).

## Format pliku `W/etap2/partie/nNN.txt` (format fabryki, bloki rozdzielone `---`)
```
ID: <id z plan.json>
TEMAT: ZAC-NN
TYP: T-UZUP | T-ZEST | T-OCEN
POZIOM: łatwe | średnie | trudne

PYTANIE:
<trzon>

A. …
B. …
C. …
D. …
E. …

KLUCZ: c

WYJAŚNIENIE:
…
ZASADA: …
PIVOT: …
DLACZEGO-NIE:
a: …
…

PROJEKT:
nowe: luka — <konstrukt z mapy>
dowód: [ZNN] „dosłowny cytat ≥ 8 słów”   (≥ 1 na pytanie; każdy fakt z pól UFO spoza trzonu/opcji ma swój dowód)
prawda: 1, 3, 4                           (tylko zestawy)
fałsz: 2 — [ZNN] „cytat, który przeczy”; 5 — [ZNN] „…”   (tylko zestawy — każda pozycja F z cytatem)
A: mutacja=… | kotwica=… | granica=…      (SBA: dla każdego dystraktora; klucz: `C: KLUCZ`)
```
Cytaty `dowód:`/`fałsz:` kopiuj **dosłownie** z `ZNN.txt` (bez własnych dopisków, bez poprawiania literówek). Fakt bez pokrycia w rozdziale: `dowód: wiedza ogólna — …` (wyjątkowo, maks. 2 na partię). Jeśli cytat dla pozycji F nie istnieje — pozycja jest prawdziwa, zła jest maska.

## Pętla jakości (obowiązkowa)
Co ~5 pytań i na końcu:
```
cd W/fab/scripts && python3 ufo3_build.py build W/etap2/partie/nNN.txt --out-prefix W/etap2/out/nNN && python3 ufo3_audit.py W/etap2/out/nNN.full.jsonl --report W/etap2/out/nNN.audyt.md --strict
```
Cel: build bez błędów, **0 FAIL i 0 WARN** (`--strict`). Dodatkowo napisz i uruchom mały skrypt kontrolny (`W/etap2/partie/nNN_chk.py`), który sprawdza: (1) każdy cytat z `dowód: [ZNN] „…”` i `fałsz:` występuje dosłownie w `ZNN.txt` (po normalizacji białych znaków), (2) klucz nie jest najdłuższą opcją SBA, (3) opcje unikalne, (4) klucze SBA zgodne z planem, (5) ID zgodne z planem i bez powtórzeń, (6) brak „żadne z wymienionych”, (7) dla zestawów `prawda:` zgadza się z kluczem.
Na koniec przeczytaj każde pytanie jeszcze raz oczami studenta i oczami egzaminatora: czy jest dokładnie jedna obronna odpowiedź? czy klucz jest prawdziwy wobec książki? czy żaden dystraktor nie jest prawdziwy w innym ujęciu?

## Raport końcowy (krótko, po polsku)
Liczba nowych pytań (SBA / zestawy), rozkład POZIOM, lista: id — konstrukt (jedna linia), FAIL=0, WARN=0, lista `wiedza ogólna`, luki świadomie pominięte (i dlaczego), 2–3 pytania najbardziej ryzykowne do ślepej recenzji. Ścieżki plików.
