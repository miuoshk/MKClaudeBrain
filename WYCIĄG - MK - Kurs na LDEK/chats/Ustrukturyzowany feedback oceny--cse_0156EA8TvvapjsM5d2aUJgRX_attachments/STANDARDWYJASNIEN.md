# STANDARD WYJAŚNIEŃ — Kurs na LDEK

**Wersja:** 1.0 · **Data:** 2026-08-25 · **Status:** obowiązujący dla nowych batchy i dla migracji istniejącej bazy **Zakres:** format i treść pola `WYJAŚNIENIE:` każdego pytania w aplikacji, zasady randomizacji wariantów pytań, komunikacja systemu wyjaśnień użytkownikowi, procedura migracji starych wyjaśnień.

---

## 0\. Zasada nadrzędna: gramatyka wizualna

Wartość tego standardu nie leży w estetyce, tylko w **przewidywalności**. Każde wyjaśnienie w aplikacji ma identyczną strukturę wizualną: werdykt zawsze na górze, mechanizm zawsze pod nim, dystraktory zawsze w liście z kursywą, pułapka i haczyk zawsze na dole w ramkach. Po kilkunastu pytaniach mózg użytkownika uczy się, **gdzie patrzeć** — przechodzi z czytania na skanowanie. Dla osób z deficytami uwagi to jest różnica między „przeczytam" a „przewinę".

Z tego wynika reguła żelazna: **markdown daje dużo opcji — my używamy małego, zamrożonego podzbioru, w którym każdy element ma dokładnie jedną funkcję.** Element użyty niezgodnie z funkcją to błąd audytu, nawet jeśli „ładnie wygląda". Kreatywność idzie w treść, nie w formatowanie.

Zamrożony podzbiór:

| Element markdown | Jedyna dozwolona funkcja | Zakazane użycia |
| :---- | :---- | :---- |
| `**bold**` | werdykt (etykieta szablonu) \+ 1–3 nośne terminy/wartości w prozie \+ pseudo-nagłówek sekcji dystraktorów | boldowanie całych zdań, emfaza „bo ważne" |
| `*kursywa*` | treść przywoływanego dystraktora | emfaza, tytuły, cokolwiek innego |
| `- lista` | wyłącznie sekcja „Dlaczego nie pozostałe?" | wyliczanie cech w mechanizmie |
| `> blockquote` | wyłącznie bloki Pułapka i Haczyk | cytaty, dygresje |
| `| tabela |` | wyłącznie kontrast mylonej pary (sekcja 1.4) | wyliczanie cech jednej jednostki |
| ✅ ⚠️ 💡 | kotwice wizualne: werdykt / Pułapka / Haczyk | jakiekolwiek inne emoji, dekoracja |
| `# nagłówki H1–H6` | **całkowicie zakazane** (rozbijają skalę typografii w rendererze mobilnym) | — |

---

## 1\. Szablon kanoniczny

Kolejność sekcji jest stała i niepodmienialna. Elementy 1.1–1.3 są obowiązkowe, 1.4–1.6 opcjonalne wg zasad niżej.

\*\*✅ Poprawna odpowiedź:\*\* \[treść klucza przywołana dosłownie\]

\[Mechanizm: 2–4 zdania prozy jako łańcuch przyczynowo-skutkowy.\]

\*\*Dlaczego nie pozostałe?\*\*

\- \*\[treść dystraktora\]\* — \[jedno zdanie: gdzie leży błąd tego rozumowania\]

\- \*\[treść dystraktora\]\* — \[jedno zdanie\]

\[opcjonalnie: tabela kontrastu mylonej pary\]

\> ⚠️ \*\*Pułapka:\*\* \[na czym łapie egzamin / co się z czym myli — 1–2 zdania\]

\> 💡 \*\*Haczyk:\*\* \[reguła kciuka, liczba progowa, skojarzenie do zabrania na egzamin — 1–2 zdania\]

### 1.1 Werdykt (obowiązkowy)

Jedna linia. Zawsze zaczyna się od `**✅ Poprawna odpowiedź:**`, po czym następuje **dosłowna treść klucza** — nigdy litera opcji, bo opcje są tasowane przez aplikację. Jeśli klucz jest długi (pełne zdanie), wolno go skrócić do frazy nośnej, ale bez okrajania nazw jednostek chorobowych i terminów łacińskich (spójne z regułą z KARTA-TURY).

### 1.2 Mechanizm (obowiązkowy)

2–4 zdania ciągłej prozy. Konstrukcja: **łańcuch przyczynowo-skutkowy** („X → więc Y → więc Z"), nie definicja encyklopedyczna. Łańcuch daje pamięci drabinkę do rekonstrukcji — kto zapomni środek, wyprowadzi go z początku. Pierwsza fraza mechanizmu powinna wiązać dane z trzonu pytania (objawy, wartości, winietę) z rozpoznaniem lub decyzją — to jest moment „aha, po TYM to poznaję".

Język: **trudne słowa, proste zdania.** Pełna terminologia w rejestrze CEM (zasada specyficzności kodowania — uczymy języka, w którym użytkownik będzie egzaminowany), ale składnia krótka, bez zdań wielokrotnie złożonych i bez rozbiegówek typu „aby zrozumieć to zagadnienie, należy najpierw…". Werdykt i sedno są w pierwszych dwóch liniach wyjaśnienia — okno uwagi po udzieleniu odpowiedzi jest krótkie i nie wolno go marnować.

### 1.3 Dlaczego nie pozostałe? (obowiązkowa, 1–3 pozycje)

Pseudo-nagłówek dokładnie w brzmieniu `**Dlaczego nie pozostałe?**`, pod nim lista. Każda pozycja: *treść dystraktora kursywą* — półpauza — jedno zdanie wskazujące **błąd w rozumowaniu**, nie tylko fakt („nie, bo nie"). Dobre zdanie o dystraktorze mówi, DLA KOGO ta opcja była kusząca i gdzie to rozumowanie się wykoleja.

Obalamy **1–3 najbardziej kuszące dystraktory, nie wszystkie cztery**. Dystraktor, którego nikt nie wybiera, nie zasłużył na zdanie — a docelowo o kolejności i doborze decyduje statystyka klikalności z aplikacji (patrz sekcja 7.3). Przed listą obowiązkowa pusta linia (wymóg renderowania list w CommonMark i w aplikacji — spójny z regułą formatowania T-ZEST z KARTA-TURY).

Zakazy odziedziczone z KARTA-TURY, tu obowiązujące bez wyjątku: **zero liter opcji** („opcja B" nie istnieje — dystraktor przywołujemy treścią), zero „wszystkie/żadna z powyższych".

### 1.4 Tabela kontrastu (opcjonalna)

Wolno jej użyć **wyłącznie**, gdy pytanie dotyka mylonej pary lub trójki (odwracalne vs nieodwracalne, mucositis vs periimplantitis, przetoka vs ropień…). Limity twarde: **max 3 kolumny, max 4 wiersze danych** — szersze i dłuższe łamią się na telefonie. Pierwsza kolumna to cecha różnicująca, kolejne to porównywane jednostki. Tabela NIE zastępuje mechanizmu — uzupełnia go.

### 1.5 Blok ⚠️ Pułapka (opcjonalny, max 1\)

Blockquote. Funkcja: **ostrzeżenie egzaminacyjne** — na czym CEM łapie zdających w tym temacie: mylona para, odwrócony kierunek zależności, wyjątek od reguły, jednostki miary, „prawie dobra" odpowiedź. Pułapka odpowiada na pytanie „jak to pytanie będzie próbowało mnie oszukać następnym razem". 1–2 zdania.

### 1.6 Blok 💡 Haczyk (opcjonalny, max 1, zawsze ostatni)

Blockquote. Funkcja: **kotwica pamięciowa do zabrania na egzamin** — reguła kciuka, wartość progowa, kontrast w jednym zdaniu, skojarzenie, mnemonik. Haczyk stoi zawsze na samym końcu (efekt świeżości) i jest punktem wejścia przy powtórce: użytkownik wracający do pytania po tygodniach może odświeżyć esencję bez czytania całości.

**Rozróżnienie Pułapka vs Haczyk** (bo granica bywa cienka): Pułapka mówi „tu się przewrócisz", Haczyk mówi „tak to zapamiętasz". Pułapka jest defensywna, Haczyk ofensywny. Jeśli treść pasuje do obu — wybierz jeden blok; dwa bloki w jednym wyjaśnieniu są dozwolone tylko wtedy, gdy niosą RÓŻNE treści. Wyjaśnienie bez żadnego z bloków jest legalne, ale powinno być rzadkie (typowo przy pytaniach czysto pamięciowych o niskiej konfundowalności).

---

## 2\. Budżety i limity (twarde, audytowalne)

| Parametr | Limit |
| :---- | :---- |
| Bold w prozie (poza etykietami szablonu) | **max 3 wystąpienia** na wyjaśnienie |
| Zdania mechanizmu | 2–4 |
| Pozycje listy dystraktorów | 1–3, po jednym zdaniu każda |
| Bloki blockquote | max 2 (max 1 Pułapka \+ max 1 Haczyk), każdy 1–2 zdania |
| Tabela | max 1; max 3 kolumny × 4 wiersze danych |
| Długość całości (bez tabeli) | 60–200 słów |
| Nagłówki H1–H6 | 0 |
| Litery opcji (A–E) w treści | 0 |
| Emoji | tylko ✅ ⚠️ 💡, każde max 1 raz, tylko na pozycjach szablonu |

Uzasadnienie budżetu bolda: bold to wskaźnik laserowy — podświetlone wszystko znaczy podświetlone nic. Boldujemy nazwę jednostki chorobowej, wartość progową, ewentualnie lek pierwszego wyboru. Nigdy całe zdania. Etykiety szablonu (`**✅ Poprawna odpowiedź:**`, `**Dlaczego nie pozostałe?**`, `**Pułapka:**`, `**Haczyk:**`) nie wliczają się do budżetu — są stałym elementem gramatyki wizualnej.

Uzasadnienie limitu długości: uwaga poświęcana feedbackowi spada z długością szybciej niż krzywa zapominania. 3–5 zdań, które ktoś przeczyta, bije 12 zdań, które przewinie. Głębia nie znika — idzie do warstwy „rozwiń" (sekcja 6.2), jeśli aplikacja ją wdroży.

---

## 3\. Przykłady wzorcowe

### 3.1 Pełny (mechanizm \+ dystraktory \+ tabela \+ oba bloki)

\*\*✅ Poprawna odpowiedź:\*\* ekstyrpacja miazgi w znieczuleniu

Ból samoistny, nocny i przedłużona reakcja na zimno to obraz \*\*nieodwracalnego

zapalenia miazgi\*\* — proces zapalny w zamkniętej komorze podnosi ciśnienie,

prowadzi do niedokrwienia i martwicy, więc miazga nie ma już drogi powrotu

i jedynym postępowaniem przyczynowym jest jej usunięcie.

\*\*Dlaczego nie pozostałe?\*\*

\- \*Pokrycie pośrednie miazgi\* — zarezerwowane dla miazgi żywej bez objawów

  nieodwracalnych; tutaj jesteśmy o etap za późno.

\- \*Antybiotykoterapia ogólna\* — zapalenie miazgi to proces zamknięty w komorze

  o upośledzonym ukrwieniu; antybiotyk nie osiąga tam stężenia terapeutycznego

  i nie zastępuje leczenia przyczynowego.

| | Odwracalne | Nieodwracalne |

|---|---|---|

| Ból | sprowokowany, krótki | samoistny, nocny, długi |

| Reakcja na zimno | ustępuje po usunięciu bodźca | utrzymuje się po usunięciu bodźca |

| Postępowanie | zachowawcze | ekstyrpacja / leczenie kanałowe |

\> ⚠️ \*\*Pułapka:\*\* CEM lubi winietkę z bólem sprowokowanym, ale długo

\> utrzymującym się — czas trwania bólu po ustaniu bodźca waży więcej niż to,

\> czy bodziec w ogóle wystąpił.

\> 💡 \*\*Haczyk:\*\* ból sprowokowany i krótki → odwracalne, ratuj miazgę.

\> Ból samoistny, długi, nocny → nieodwracalne, miazga do usunięcia.

### 3.2 Minimalny (pytanie pamięciowe, niska konfundowalność)

\*\*✅ Poprawna odpowiedź:\*\* 4% roztwór artykainy z adrenaliną 1:100 000

Artykaina zawiera pierścień tiofenowy i dodatkowe wiązanie estrowe, dzięki

czemu lepiej penetruje tkankę kostną i jest metabolizowana także w osoczu —

stąd jej pozycja pierwszego wyboru w znieczuleniach nasiękowych szczęki

i żuchwy u dorosłych.

\*\*Dlaczego nie pozostałe?\*\*

\- \*Lidokaina 2% z adrenaliną\* — skuteczna, ale o słabszej penetracji kości;

  pozostaje standardem odniesienia, nie pierwszym wyborem w nasiękowym.

\> 💡 \*\*Haczyk:\*\* artykaina \= tiofen \+ ester → penetruje kość i znika z osocza

\> szybciej niż inne amidy.

### 3.3 Antyprzykład (każdy błąd audytu w jednym miejscu)

\#\# Wyjaśnienie                                   ← H2 zakazany

\*\*Odpowiedź B jest poprawna.\*\* ← litera opcji \+ brak szablonu werdyktu

\*\*Nieodwracalne zapalenie miazgi\*\* to \*\*poważny stan\*\*, w którym \*\*miazga

obumiera\*\*. \*\*Należy pamiętać\*\*, że jest to bardzo ważne zagadnienie…

← bold rozsypany po całym zdaniu (4+ wystąpienia), zdanie-wata bez treści

Opcja A jest błędna, opcja C jest błędna, opcja D też. ← litery, zero mechanizmu

\> Ciekawostka: Ebbinghaus badał zapominanie na sylabach bez sensu.

← blockquote użyty niezgodnie z funkcją (ani Pułapka, ani Haczyk)

---

## 4\. Randomizacja i warianty pytań (rodzeństwo)

### 4.1 Problem, który rozwiązujemy

Powtarzanie **identycznego** pytania w cyklu FSRS uczy z czasem układu pytania, nie wiedzy („aha, to to z długą winietką o pacjencie 45 l."). Efekt jest najsilniejszy przy pytaniach **mega rozbudowanych** — długa winietka kliniczna jest najbardziej charakterystyczna wizualnie, więc zapamiętuje się jako obrazek najszybciej. Wniosek projektowy: im bardziej rozbudowane pytanie, tym mocniej potrzebuje wariantów.

### 4.2 Model: koncept ⊃ warianty

- Jednostką planowania powtórek w FSRS jest **koncept** (`concept_id`), nie pojedyncze pytanie.  
- Koncept ma 2–3 **pytania-rodzeństwo**: warianty testujące tę samą wiedzę z innej strony.  
- Przy powtórce serwer losuje wariant, preferując najdawniej widziany / nigdy niewidziany.  
- Ocena użytkownika (wiedziałem / trochę / nie wiedziałem) i poprawność zasilają FSRS na poziomie konceptu.

### 4.3 Co wolno randomizować między wariantami, a czego nie

**Wolno (i należy) różnicować:**

- dane powierzchniowe winietki: wiek, płeć, numer zęba w obrębie tej samej klasy, wartości liczbowe **w obrębie tej samej kategorii decyzyjnej** (np. kieszonka 6 mm vs 7 mm, jeśli obie znaczą to samo klinicznie);  
- kierunek pytania: z objawów do rozpoznania ↔ z rozpoznania do postępowania ↔ „które stwierdzenie prawdziwe";  
- zestaw dystraktorów: przynajmniej częściowo inny w każdym wariancie;  
- rodzinę trzonu (spójnie z regułą różnorodności trzonów z KARTA-TURY).

**Nie wolno randomizować:**

- wartości, które przekraczają próg decyzyjny (zmiana 2 mm → 3 mm może zmienić poprawną odpowiedź — patrz przypadek PER09-003);  
- klucza merytorycznego konceptu;  
- niczego, co uczyniłoby dowód źródłowy (`dowód:` z cytatem) nieadekwatnym — każdy wariant ma własną linię dowodu.

### 4.4 Wyjaśnienia przy wariantach

Werdykt i sekcja „Dlaczego nie pozostałe?" są **per wariant** (bo odnoszą się do konkretnego zestawu opcji). Mechanizm, Pułapka i Haczyk opisują koncept, więc mogą być współdzielone treściowo między wariantami — celowo: użytkownik, który widzi ten sam Haczyk pod różnymi winietkami, uczy się rozpoznawać koncept pod różnymi przebraniami, a to jest dokładnie transfer, o który gramy na egzaminie.

### 4.5 Minimalny wymóg wdrożeniowy

Dopóki schemat bazy nie ma `concept_id`, standard obowiązuje w wersji miękkiej: fabryka pisząc pytanie rozbudowane (winietka \> 40 słów) produkuje od razu drugi wariant i oznacza parę wspólnym tagiem w `PROJEKT:` (`koncept: <slug>`), tak aby migracja do pełnego modelu była mechaniczna.

---

## 5\. Legenda dla użytkownika (tekst do wklejenia w aplikację)

Użytkownik musi wiedzieć, jak działa system wyjaśnień — inaczej gramatyka wizualna działa na pół gwizdka. Poniższy tekst jest gotowy do użycia jako ekran onboardingu / dymek „?" przy pierwszym wyjaśnieniu:

\*\*Jak czytać wyjaśnienia?\*\*

Każde wyjaśnienie w aplikacji ma ten sam układ — po kilku pytaniach będziesz

je skanować, nie czytać:

\*\*✅ Pierwsza linia\*\* — co było poprawne i dlaczego, w jednym zdaniu.

Potem krótki mechanizm: przyczyna → skutek, bez lania wody.

\*\*Dlaczego nie pozostałe?\*\* — najbardziej kuszące błędne odpowiedzi

(\*pisane kursywą\*) i to, gdzie dokładnie ich rozumowanie się łamie.

Jeśli którąś zaznaczasz — czytaj to najuważniej.

\> ⚠️ \*\*Pułapka\*\* — jak egzamin spróbuje Cię na tym złapać następnym razem.

\> 💡 \*\*Haczyk\*\* — jedna rzecz do zabrania na egzamin. Wracasz do pytania

\> po tygodniach? Zacznij od haczyka.

Pogrubienia wskazują terminy, które musisz znać w brzmieniu egzaminacyjnym —

jest ich mało, bo podświetlone wszystko znaczy podświetlone nic.

---

## 6\. Integracja z pipeline i aplikacją

### 6.1 Warunek zero: renderer

Standard wchodzi w życie dopiero, gdy frontend renderuje markdown w polu wyjaśnienia (bold, kursywa, lista, blockquote, tabela). Przed migracją bazy: test na jednym pytaniu wzorcowym (sekcja 3.1) na iOS \+ Android \+ web, w trybie jasnym i ciemnym. Jeśli którykolwiek element wyświetla się literalnie (gwiazdki w tekście) — stop, najpierw renderer.

### 6.2 Warstwa „rozwiń" (opcjonalne rozszerzenie produktowe)

Limit 200 słów jest limitem warstwy widocznej od razu. Docelowo pod wyjaśnieniem może istnieć rozwijana sekcja „Głębiej" (pełna patofizjologia, wyjątki, powiązane koncepty). Wymaga osobnego pola w bazie (`explanation_deep`) i zmiany w rendererze — decyzja produktowa poza tym standardem. Standard jest kompletny bez niej.

### 6.3 Zmiany w dokumentach pipeline'u

- **KARTA-TURY / KARTA-AGENTA:** reguła „WYJAŚNIENIE: zawsze jeden ciągły wiersz" zostaje **uchylona** i zastąpiona odwołaniem do tego standardu. Entery i puste linie wewnątrz `WYJAŚNIENIE:` są teraz znaczące — `batch_parser.py` przepuszcza je 1:1 do bazy, co dotąd było zagrożeniem, a teraz jest mechanizmem.  
- **Skill fabryki (ldek-fabryka):** sekcja o wyjaśnieniach wskazuje na szablon kanoniczny z sekcji 1\.  
- **Audyt:** do łańcucha bramek dochodzi `audyt_wyjasnien.py` (sekcja 8.2).  
- Pozostałe reguły KARTA-TURY (dowody, cytaty, zakazy językowe, tasowanie) obowiązują bez zmian.

---

## 7\. Pętle danych — wyjaśnienia jako system żywy

### 7.1 Mapowanie przycisków trybu inteligentnej nauki na FSRS

| Poprawność | Ocena użytkownika | Ocena FSRS | Uwagi |
| :---- | :---- | :---- | :---- |
| ✔ poprawna | wiedziałem na pewno | Easy/Good | szybki czas odpowiedzi → Easy |
| ✔ poprawna | trochę wiedziałem | Hard |  |
| ✔ poprawna | nie wiedziałem | **Again** | trafiony strzał ≠ wiedza; bez tego silnik zawyża stability |
| ✘ błędna | nie wiedziałem / trochę | Again |  |
| ✘ błędna | wiedziałem na pewno | Again \+ **kolejka hiperkorekcji** | błąd z wysoką pewnością → najlepiej zapamiętywany po korekcie; osobna playlista powtórkowa |

### 7.2 Kolejka hiperkorekcji

Pytania z ostatniego wiersza tabeli (pewny \+ błędny) trafiają do dedykowanej krótkiej sesji („Byłeś pewny — sprawdź się jeszcze raz"). Efekt hiperkorekcji sprawia, że to najbardziej opłacalne powtórki w całej aplikacji; sesja powinna być krótka (5–10 pytań) i serwowana z priorytetem.

### 7.3 Statystyka klikalności dystraktorów

Aplikacja zlicza, który dystraktor jest wybierany. Te dane zamykają pętlę treściową: sekcja „Dlaczego nie pozostałe?" powinna obalać dystraktory faktycznie klikane (próg: ≥15% wyborów błędnych), a dystraktor martwy (\<3%) jest kandydatem do wymiany przez fabrykę. Przegląd raz na kwartał albo po zebraniu ≥200 odpowiedzi na pytanie.

---

## 8\. Kontrola jakości

### 8.1 Checklist audytora (człowiek lub agent)

1. Pierwsza linia \= `**✅ Poprawna odpowiedź:**` \+ treść klucza zgodna z kluczem w bazie (nie litera).  
2. Mechanizm: 2–4 zdania, łańcuch przyczynowo-skutkowy, wiąże dane z trzonu z decyzją.  
3. Terminologia w rejestrze egzaminacyjnym; składnia prosta; zero rozbiegówek.  
4. Sekcja dystraktorów: 1–3 pozycje, każda \= *kursywa treści* \+ jedno zdanie o błędzie rozumowania; pusta linia przed listą.  
5. Zero liter opcji w całym tekście.  
6. Bold w prozie ≤ 3; kursywa tylko na dystraktorach; zero nagłówków.  
7. Blockquote tylko jako Pułapka/Haczyk; max po jednym; Haczyk ostatni; treści bloków nie dublują się.  
8. Tabela (jeśli jest): tylko mylona para, ≤3 kolumny, ≤4 wiersze.  
9. Długość 60–200 słów (bez tabeli).  
10. Wszystkie twierdzenia mają pokrycie w materiale źródłowym pytania — wyjaśnienie nie wprowadza faktów spoza dowodu.  
11. Przy wariantach: werdykt i dystraktory zgodne z TYM wariantem; Haczyk/Pułapka spójne w obrębie konceptu.

### 8.2 Bramka automatyczna `audyt_wyjasnien.py` (spec)

Wejście: plik batcha lub eksport z bazy. Sprawdzenia mechaniczne (regex/parser), wynik: PASS/FAIL per pytanie \+ raport zbiorczy:

- linia 1 pasuje do `^\*\*✅ Poprawna odpowiedź:\*\* .+`;  
- brak dopasowania do `(?i)opcj[aię]\s+[A-E]\b` oraz `^#{1,6}\s`;  
- liczba `**…**` poza etykietami szablonu ≤ 3;  
- liczba linii zaczynających się od `>`  grupuje się w ≤ 2 bloki; jeśli 2 — pierwszy zawiera `**Pułapka:**`, ostatni `**Haczyk:**`;  
- obecny pseudo-nagłówek `**Dlaczego nie pozostałe?**` z ≥1 pozycją listy pod spodem, poprzedzony pustą linią;  
- pozycje listy pasują do `^- \*.+\* — .+`;  
- emoji: ✅ ⚠️ 💡 każde ≤1, inne emoji \= FAIL;  
- tabela: ≤1, wymiary w limicie;  
- liczba słów poza tabelą w przedziale 60–200 (WARN poza, FAIL \<40 lub \>250).

Bramka nie ocenia merytoryki (punkt 10 checklisty zostaje przy audycie ludzkim/agentowym z materiałem źródłowym).

---

## 9\. Migracja istniejącej bazy — procedura i prompt

### 9.1 Zasady bezpieczeństwa (nienegocjowalne)

1. **Bot przebudowuje, nie dopisuje.** Wolno: przeorganizować, sformatować, skrócić watę, rozbić na sekcje szablonu. Nie wolno: dodać ani jednego twierdzenia merytorycznego, którego nie ma w starym wyjaśnieniu lub w treści pytania i opcji.  
2. Jeśli stare wyjaśnienie nie zawiera materiału na sekcję dystraktorów / Pułapkę / Haczyk — sekcja zostaje **pominięta**, a pytanie trafia do kolejki `DO-UZUPELNIENIA` (uzupełnia fabryka w reżimie cytatów i dowodów, nie bot migracyjny).  
3. Stara wersja zostaje w bazie w kolumnie `explanation_legacy` — rollback za darmo.  
4. Migracja idzie batchami po \~50; po każdym batchu `audyt_wyjasnien.py`; audyt ludzki losowej próbki 10% diffów przed zatwierdzeniem batcha.  
5. Pytania CEM bez wyjaśnienia (otwarty punkt z planu CEM) nie wchodzą do migracji — to osobny strumień produkcji, nie przebudowy.

### 9.2 Prompt migracyjny (do wklejenia botowi)

Przebudowujesz istniejące wyjaśnienia pytań egzaminacyjnych do nowego

standardu formatowania. NIE jesteś autorem treści merytorycznej.

WEJŚCIE (na jedno pytanie): treść pytania, opcje odpowiedzi, klucz,

stare wyjaśnienie.

WYJŚCIE: wyjaśnienie w dokładnie tym szablonie markdown:

\*\*✅ Poprawna odpowiedź:\*\* \[dosłowna treść klucza\]

\[2–4 zdania mechanizmu jako łańcuch przyczynowo-skutkowy, przebudowane

WYŁĄCZNIE z treści starego wyjaśnienia\]

\*\*Dlaczego nie pozostałe?\*\*

\- \*\[treść dystraktora\]\* — \[zdanie o błędzie, TYLKO jeśli stare wyjaśnienie

  zawiera materiał na ten temat\]

\> ⚠️ \*\*Pułapka:\*\* \[TYLKO jeśli stare wyjaśnienie opisuje mylenie pojęć

\> lub typowy błąd\]

\> 💡 \*\*Haczyk:\*\* \[TYLKO jeśli stare wyjaśnienie zawiera regułę kciuka,

\> próg liczbowy lub kontrast nadający się na jedno zdanie\]

REGUŁY TWARDE:

1\. ZAKAZ dodawania faktów. Każde twierdzenie w wyjściu musi mieć źródło

   w starym wyjaśnieniu, treści pytania lub opcjach. Wolno usuwać watę

   i przeformułowywać. Nie wolno uzupełniać wiedzą własną.

2\. Sekcje bez pokrycia w starym tekście POMIŃ i dopisz na końcu osobną

   linię: FLAGA: DO-UZUPELNIENIA \[które sekcje i czego brakuje\].

3\. Zero liter opcji (A–E) — dystraktory przywołuj treścią, kursywą.

4\. Bold w prozie: max 3 (nazwa jednostki, wartość progowa, lek).

5\. Zero nagłówków \#. Blockquote tylko Pułapka/Haczyk. Emoji tylko ✅ ⚠️ 💡.

6\. Długość: 60–200 słów bez tabeli. Tabela tylko dla mylonej pary,

   max 3 kolumny × 4 wiersze, TYLKO z danych obecnych w starym tekście.

7\. Jeśli stare wyjaśnienie jest merytorycznie sprzeczne z kluczem albo

   niezrozumiałe — NIE przebudowuj. Zwróć: FLAGA: KONFLIKT \[opis\].

8\. Terminologię medyczną zachowuj w brzmieniu oryginału. Nie „upraszczaj"

   nazw jednostek chorobowych ani terminów łacińskich.

Zwracasz WYŁĄCZNIE gotowe wyjaśnienie (plus ewentualne linie FLAGA:),

bez komentarzy.

### 9.3 Kolejność wdrożenia

1. Renderer markdown w aplikacji (6.1) → 2\. `audyt_wyjasnien.py` → 3\. aktualizacja KARTA-TURY i skilli fabryki (nowe batche od razu w standardzie) → 4\. migracja starych wyjaśnień batchami (9.1–9.2) → 5\. legenda w aplikacji (sekcja 5\) → 6\. pętle danych: mapowanie FSRS, hiperkorekcja, klikalność dystraktorów (7) → 7\. warianty/`concept_id` (4) i warstwa „rozwiń" (6.2) jako etapy produktowe.

---

*Dokument jest samowystarczalny: agent, który dostaje tylko ten plik plus pytanie z materiałem źródłowym, jest w stanie napisać lub przebudować wyjaśnienie zgodne ze standardem i zweryfikować je checklistą z sekcji 8\.*  
