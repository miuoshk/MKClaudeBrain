# Personalizowana nauka w aplikacji

## Human

Zastanawia mnie jedna rzecz. Mianowicie my uczymy ludzi w aplikacji pytaniami. Pytania + wyjaśnienia. Chciałbym, byśmy wykreowali wspólnie plan jak robić to najefektywniej, najbardziej spersonalizowanie pod użytkownika, pomyśleć o krzywej zapominania Ebbinghausa i ulepszyć obecne komponenty tak, by były jak najlepiej spersonalizowane pod uzytkownika. Aplikacja już się bawi w kontekście silnika FSRS. A do Ciebie pytanie odnośnie wyjaśnień - jak one powinny być napisane by były jak najefektywniejsze? Wiele mówi się o tym, że muszą być jak pisane językiem dla 6-latka by miały sens

## Assistant

_[Claude used Projects]_

Świetny temat — i dobra wiadomość: nauka o uczeniu się ma tu twarde, powtarzalne wyniki, więc nie musimy zgadywać. Zajrzałem też do naszych ustaleń w projekcie (KARTA-TURY mówi dziś: „wyjaśnienie 3–5 zdań o mechanizmie, nie o tym, która litera wygrała" — to dobry fundament, zaraz go rozbudujemy). Rozbiję to na trzy warstwy: jak pisać wyjaśnienia, co naprawdę wynika z Ebbinghausa przy FSRS, i co z tego zrobić w komponentach appki.

## 1. Wyjaśnienia — mit „języka 6-latka"

To hasło zawiera ziarno prawdy opakowane w bzdurę. Rozplączmy to.

**Ziarno prawdy:** chodzi o teorię obciążenia poznawczego (Sweller). Pamięć robocza ma ~4 sloty. Każde zdanie wielokrotnie złożone, każda dygresja, każdy ozdobnik zjada slot, który powinien pracować nad *treścią*. Technika Feynmana działa nie dlatego, że słownictwo jest dziecinne, tylko dlatego, że prostota **składni** zwalnia zasoby na przetworzenie **mechanizmu**.

**Bzdura:** wywalenie terminologii. Dla Was to byłoby wręcz szkodliwe, i to z konkretnego powodu — zasada specyficzności kodowania (Tulving): przypominanie działa najlepiej, gdy warunki nauki pasują do warunków testu. LDEK jest napisany żargonem CEM. Jeśli wyjaśnienie mówi „bakterie wchodzą do nerwu zęba", a egzamin pyta o „infekcję endodontyczną z zajęciem miazgi", to student uczył się innego języka, niż ten, w którym będzie odpytany. Terminologia **jest treścią**. 

Stąd złota reguła: **trudne słowa, proste zdania.** Fachowy termin + krótka, przyczynowo-skutkowa składnia wokół niego. Dokładnie to, co u Ciebie działa: „jak dla 6-latka, ale fachowo".

**Co literatura o feedbacku mówi wprost** (meta-analizy Hattie & Timperley 2007, Van der Kleij 2015):

1. **Elaborated feedback bije corrective feedback.** Samo „poprawna: C" daje minimalny efekt. Wyjaśnienie *dlaczego* — duży. To już macie.
2. **Werdykt na początek** (BLUF — bottom line up front). Pierwsze zdanie = odpowiedź + sedno mechanizmu. Mózg po błędzie jest w krótkim oknie podwyższonej uwagi — nie wolno go marnować na rozbieg typu „aby zrozumieć to zagadnienie, należy najpierw...". Dla ADHD to podwójnie ważne: jeśli sedno jest w zdaniu piątym, użytkownik już scrolluje dalej.
3. **Sekcja zwłok dystraktorów.** To największa luka w typowych wyjaśnieniach. Badania nad errorful learning (Metcalfe) pokazują: błąd + feedback to świetne uczenie, ale **misconception musi być jawnie nazwany i obalony**, inaczej przeżywa. Jeśli 40% ludzi klika dystraktor B, a wyjaśnienie mówi tylko, czemu klucz jest dobry, to te 40% dalej nie wie, co było nie tak z ich rozumowaniem. Minimum: obal 1–2 najbardziej kuszące dystraktory, po jednym zdaniu, bez liter („amoksycylina nie jest tu lekiem pierwszego wyboru, bo..." zamiast „opcja B jest błędna").
4. **Mechanizm jako łańcuch przyczynowo-skutkowy**, nie jako definicja. „X → więc Y → więc Z" koduje się lepiej niż „X charakteryzuje się Y i Z", bo daje strukturę do rekonstrukcji — jak zapomnisz środek, wyprowadzisz go z początku. (To zresztą Twój ulubiony format i nieprzypadkowo: łańcuchy dają pamięci „drabinkę" zamiast worka faktów.)
5. **Kontrast z mylonym sąsiadem.** Połowa błędów na egzaminach to mylenie par podobnych jednostek. Jedno zdanie „w odróżnieniu od..., gdzie..." robi robotę, której nie zrobi żadna definicja w izolacji.
6. **Zwięzłość to feature.** 3–5 zdań, które ktoś przeczyta, bije 12 zdań, które przewinie. Uwaga na feedback spada wykładniczo z długością — dokładnie jak krzywa zapominania, tylko szybciej.

**Szablon wyjaśnienia, który bym przyjął jako standard:**

Zdanie 1: werdykt + istota („Prawidłowa odpowiedź to trepanacja w trybie pilnym, ponieważ ropień podokostnowy…"). Zdania 2–3: łańcuch mechanizmu z pełną terminologią. Zdanie 4: obalenie najgroźniejszego dystraktora / kontrast z mylonym pojęciem. Zdanie 5 (opcjonalnie): hak — liczba progowa, skojarzenie, reguła kciuka, którą da się zabrać na egzamin.

Opcjonalna nadbudowa produktowa: wyjaśnienie warstwowe — te 3–5 zdań widoczne od razu, a pod spodem rozwijane „głębiej" (patofizjologia, wyjątki, powiązane pytania). Zwięzłość dla wszystkich, głębia dla chętnych, zero kompromisu.

## 2. Ebbinghaus i FSRS — co tu naprawdę jest do zrobienia

Ważna rzecz na start: **FSRS to już jest krzywa Ebbinghausa, tylko w wersji 2024.** Model DSR (Difficulty, Stability, Retrievability) wprost modeluje wykładniczy spadek retrievability w czasie i to, jak każde udane przypomnienie spłaszcza krzywą (rośnie stability). Nie trzeba dobudowywać „modułu Ebbinghausa" obok — trzeba **karmić FSRS lepszymi danymi i mądrzej używać jego wyjść**. Konkretnie:

**a) Desired retention jako suwak, nie stała.** FSRS pozwala wybrać docelową retencję (typowo 0,85–0,90). Niższa = mniej powtórek, ale więcej zapominania; wyższa = odwrotnie, koszt rośnie nieliniowo. Personalizacja, która się tu prosi: **rampa do daty egzaminu** — pół roku przed LDEK trzymamy 0,85 (efektywność), a w ostatnich 4–6 tygodniach podnosimy do 0,92–0,95 (bezpieczeństwo). Użytkownik podaje datę egzaminu, appka sama steruje suwakiem.

**b) Bogatszy sygnał wejściowy.** MCQ daje binarne dobrze/źle — to uboższy input niż anki-owe Again/Hard/Good/Easy. Dwa tanie wzbogacenia: czas odpowiedzi (odpowiedź poprawna po 40 s to nie to samo, co po 4 s — można mapować na Hard vs Easy) oraz **ocena pewności przed odsłonięciem odpowiedzi** (jeden tap: pewny / chyba / strzelam). To drugie to złoto z trzech powodów naraz: lepszy input dla FSRS, trening metapoznania (kalibracja „wiem vs wydaje mi się, że wiem" — u studentów notorycznie zawyżona), i dostęp do **efektu hiperkorekcji** (Butterfield & Metcalfe): błędy popełnione z wysoką pewnością są po feedbacku zapamiętywane *najlepiej ze wszystkich*. Kolejka „byłeś pewny i się myliłeś" to najcenniejsza playlista w całej aplikacji.

**c) Powtarzaj koncept, nie item.** Pułapka naiwnego SRS na pytaniach zamkniętych: za trzecim razem user pamięta *układ pytania*, nie wiedzę („aha, to to z długą opcją D"). Rozwiązanie: pytania-rodzeństwo — 2–3 warianty testujące ten sam koncept z innej strony (inna winietka, inny zestaw dystraktorów, czasem odwrócony kierunek: z objawów do diagnozy vs z diagnozy do postępowania). FSRS planuje **koncept**, a serwer rotuje warianty. Macie fabrykę pytań — jesteście chyba jedyną ekipą, dla której to jest tanie w produkcji.

**d) Interleaving.** Mieszanie tematów w sesji (zamiast bloków „30 pytań z endo") daje gorsze samopoczucie w trakcie, a lepsze wyniki na teście — to klasyczna desirable difficulty (Rohrer). Powtórki FSRS przeplatają się naturalnie po terminach, ale sesje z *nowym* materiałem warto celowo przeplatać, szczególnie parami mylonych kategorii.

**e) Reguła 85%.** Wilson i wsp. (2019) pokazali, że tempo uczenia jest maksymalne przy ~85% skuteczności. Poniżej 70% → frustracja i śmieciowy sygnał, powyżej 95% → nuda i zero postępu. Dobór trudności nowych pytań pod bieżącą skuteczność użytkownika w temacie to najprostsza forma adaptacyjności, a dla osoby z ADHD dodatkowo reguluje dopaminę: sukces jest częsty, ale nie darmowy.

## 3. Co bym zmienił w komponentach — szkic planu

Po stronie treści: standard wyjaśnień wg szablonu z pkt. 1 (werdykt → mechanizm → obalenie dystraktora → hak) i produkcja wariantów-rodzeństwa w fabryce. Po stronie appki: przycisk pewności przed odpowiedzią, zapis czasu odpowiedzi, rampa desired retention pod datę egzaminu, per-user optymalizacja parametrów FSRS (optimizer potrzebuje rzędu kilkuset review'ów — wcześniej defaulty), kolejka hiperkorekcji i panel „twoje mylone pary" z analityki błędów. Po stronie sesji: dzienny miks = powtórki due + nowe pytania dobrane pod ~85% + krótka wstawka z najsłabszego tematu.

Jedno zastrzeżenie techniczne: sekcja dystraktorów w wyjaśnieniu mieści się w obecnym formacie (proza, jeden wiersz), ale wersja warstwowa („głębiej") wymagałaby zmiany w rendererze i parserze — to decyzja produktowa, nie tylko treściowa.

Od czego chcesz zacząć? Mogę np. przekuć to w formalny dokument planu do projektu (z priorytetami i podziałem na „treść vs kod"), albo od razu zaktualizować standard wyjaśnień w KARTA-TURY i skillu fabryki, żeby nowe batche już szły w nowym szablonie.

## Human

w trybie inteligentnej nauki mamy wiedziałem na pewno trochę wiedziałem i nie wiedziałem. Co do wyjaśnień - jak powinno wyglądać to sformatowane w markdownie? Robiąc te wyjasnienia, chyba warto je ujednolicić wyglądowo oraz zlecić botowi ich przebudowanie. Markdown daje dużo różnych opcji fajnych.

## Assistant

Zanim markdown — jedna rzecz o tych trzech przyciskach, bo to się spina z FSRS mocniej, niż wygląda. „Wiedziałem na pewno / trochę / nie wiedziałem" to w praktyce Easy–Good/Hard–Again, ale kluczowy jest przypadek skrzyżowany: **odpowiedź poprawna + „nie wiedziałem"** (czyli trafiony strzał) powinna iść do FSRS jako Again, nie jako sukces — inaczej silnik zawyży stability karty, której user realnie nie umie. I lustrzanie: **odpowiedź błędna + „wiedziałem na pewno"** to kandydat do kolejki hiperkorekcji, o której pisałem. Te dwa skrzyżowania to najcenniejsze dane w całym trybie. Warto sprawdzić, czy backend je dziś rozróżnia, czy patrzy tylko na poprawność.

## Szablon wyjaśnienia w markdownie

Najważniejsza zasada jest meta: **wartość ujednolicenia nie siedzi w ładności, tylko w przewidywalności.** Jeśli każde wyjaśnienie ma identyczną gramatykę wizualną, mózg po 20 pytaniach uczy się, *gdzie patrzeć* — werdykt zawsze na górze, dystraktory zawsze w liście, hak zawsze na dole w ramce. Skanowanie zamiast czytania. Dla ADHD to jest różnica między „przeczytam" a „przewinę". Dlatego markdown daje dużo opcji, ale my celowo używamy **małego, zamrożonego podzbioru** — każdy element ma jedną funkcję i nie wolno go używać do niczego innego.

Szablon:

```markdown
**✅ Poprawna odpowiedź:** [treść klucza — dosłownie, żeby nie zależeć od tasowania liter]

[2–3 zdania mechanizmu jako łańcuch przyczynowo-skutkowy. Pełna terminologia,
proste zdania. **Bold** tylko na 1–3 nośnych terminach lub wartościach progowych.]

**Dlaczego nie pozostałe?**
- *[treść dystraktora nr 1]* — [jedno zdanie: gdzie leży błąd w tym rozumowaniu]
- *[treść dystraktora nr 2]* — [jedno zdanie]

> 💡 **Hak:** [reguła kciuka / kontrast / liczba do zabrania na egzamin — jedno, max dwa zdania]
```

I to samo wypełnione, żeby było czuć:

```markdown
**✅ Poprawna odpowiedź:** ekstyrpacja miazgi w znieczuleniu

Ból samoistny, nocny i przedłużona reakcja na zimno to obraz **nieodwracalnego
zapalenia miazgi** — proces zapalny w zamkniętej komorze podnosi ciśnienie,
dochodzi do niedokrwienia i martwicy, więc miazga nie ma już drogi powrotu
i jedynym postępowaniem przyczynowym jest jej usunięcie.

**Dlaczego nie pozostałe?**
- *Pokrycie pośrednie* — zarezerwowane dla miazgi żywej bez objawów
  nieodwracalnych; tutaj jesteśmy o etap za późno.
- *Antybiotykoterapia ogólna* — komora zęba to przestrzeń praktycznie
  beznaczyniowa w stanie zapalnym; antybiotyk nie osiąga tam stężenia
  terapeutycznego i niczego nie leczy przyczynowo.

> 💡 **Hak:** ból *sprowokowany i krótki* → odwracalne, ratuj miazgę.
> Ból *samoistny, długi, nocny* → nieodwracalne, miazga do usunięcia.
```

Do tego jeden element opcjonalny — **tabela kontrastu**, wyłącznie gdy pytanie dotyka mylonej pary (a to spora część błędów na LDEK):

```markdown
| | Odwracalne | Nieodwracalne |
|---|---|---|
| Ból | sprowokowany, krótki | samoistny, nocny, długi |
| Reakcja na zimno | ustępuje natychmiast | utrzymuje się >30 s |
| Postępowanie | zachowawcze | ekstyrpacja / RCT |
```

## Zamrożone zasady (to jest ważniejsze niż sam szablon)

**Budżet bolda: max 3 na wyjaśnienie.** Bold to wskaźnik laserowy — jak podświetlisz wszystko, nie podświetliłeś niczego. Boldujemy nazwę jednostki chorobowej, wartość progową, ewentualnie kluczowy lek. Nigdy całych zdań.

**Kursywa = treść dystraktora.** Tylko do tego. Dzięki temu oko od razu wie: pochyłe → „to była zła odpowiedź, którą omawiamy". I dalej obowiązuje Wasza zasada: zero liter opcji, bo opcje są tasowane — przywołujemy dystraktor treścią.

**Blockquote = hak, jeden na wyjaśnienie, zawsze ostatni.** To jest „to weź na egzamin" — pozycja na końcu wykorzystuje efekt świeżości i daje naturalny punkt wyjścia, gdy user wraca do pytania w powtórce i chce tylko odświeżyć esencję bez czytania całości.

**Zero nagłówków H1–H3.** W rendererach mobilnych wychodzą absurdalnie wielkie i rozwalają rytm. Pseudo-nagłówki boldem („**Dlaczego nie pozostałe?**") robią tę samą robotę w rozmiarze tekstu.

**Emoji: zamknięty zestaw dwóch — ✅ przy werdykcie, 💡 przy haku.** Funkcja kotwicy wizualnej, nie dekoracja. Alternatywnie zero emoji i czysta typografia — to kwestia charakteru appki, ale decyzja musi być globalna, nie per pytanie.

**Tabele: tylko dla mylonych par, max 3–4 wiersze, max 3 kolumny.** Szersze łamią się na telefonie. Nie do wyliczania cech jednej jednostki — od tego jest proza.

**Sekcja dystraktorów: 1–3 pozycje, nie wszystkie cztery.** Obalamy te kuszące (docelowo: te, które statystyka klikania w appce pokaże jako popularne — to piękna pętla danych). Dystraktor, którego nikt nie wybiera, nie zasłużył na zdanie.

## Przebudowa botem — dwie rafy

Pomysł jest dobry i to jest wręcz modelowe zadanie do zautomatyzowania, ale dwie rzeczy trzeba zabetonować.

**Rafa 1 — parser i renderer.** KARTA-TURY dziś mówi: wyjaśnienie to jeden ciągły wiersz prozy, a `batch_parser.py` przepuszcza entery 1:1 do bazy. Czyli technicznie markdown przejdzie przez pipeline bez zmian w parserze — ale (a) trzeba zaktualizować zasadę w karcie i skillach fabryki, żeby nowe batche od razu szły w szablonie, i (b) upewnić się, że frontend faktycznie renderuje markdown (react-markdown czy co tam macie), a nie wyświetla gwiazdek literalnie. To warunek zero.

**Rafa 2 — bot przy przebudowie nie ma prawa dodawać faktów.** Największe ryzyko masowej migracji to nie formatowanie, tylko cicha halucynacja: bot „uzupełnia" sekcję dystraktorów wiedzą spoza materiału źródłowego i nagle w bazie jest twierdzenie, którego nikt nie zweryfikował. Reguła dla bota: **przeorganizować i sformatować wolno, dopisać nową treść merytoryczną — nie**. Jeśli w starym wyjaśnieniu nie ma nic o dystraktorach, bot zostawia sekcję pustą albo flaguje pytanie do kolejki „wymaga dopisania przez fabrykę z materiałem źródłowym" — bo tam działa Wasz reżim cytatów i weryfikacji. Do tego: stara wersja zostaje w osobnej kolumnie (rollback za darmo) i audyt próbki ~10% diffów, zanim puścicie całość.

Chcesz, to złożę z tego dwa konkrety do projektu: `STANDARD-WYJASNIEN.md` (pełna specyfikacja szablonu z zasadami, do podpięcia pod fabrykę i KARTA-TURY) oraz gotowy prompt migracyjny dla bota z tymi bezpiecznikami. Wtedy nowe batche i przebudowa starych jadą po tym samym standardzie od jednego commita.

## Human

Okej, to by było super. Zamiast hak: Pułapka? albo haczyk? Pisząc ten dokument warto, by system umiał randomizować, szczególnie pytania, które są megz rozbudowane. Użytkownik musi wiedzieć, jak działa system wyjaśnień, a sam plik, który zbudujemy musi być zajebisty, bezblędny, uniwersalny i replikowalny

## Assistant

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

**Claude created `STANDARD-WYJASNIEN.md`**

```markdown
# STANDARD WYJAŚNIEŃ — Kurs na LDEK

**Wersja:** 1.0 · **Data:** 2026-08-25 · **Status:** obowiązujący dla nowych batchy i dla migracji istniejącej bazy
**Zakres:** format i treść pola `WYJAŚNIENIE:` każdego pytania w aplikacji, zasady randomizacji wariantów pytań, komunikacja systemu wyjaśnień użytkownikowi, procedura migracji starych wyjaśnień.

---

## 0. Zasada nadrzędna: gramatyka wizualna

Wartość tego standardu nie leży w estetyce, tylko w **przewidywalności**. Każde wyjaśnienie w aplikacji ma identyczną strukturę wizualną: werdykt zawsze na górze, mechanizm zawsze pod nim, dystraktory zawsze w liście z kursywą, pułapka i haczyk zawsze na dole w ramkach. Po kilkunastu pytaniach mózg użytkownika uczy się, **gdzie patrzeć** — przechodzi z czytania na skanowanie. Dla osób z deficytami uwagi to jest różnica między „przeczytam" a „przewinę".

Z tego wynika reguła żelazna: **markdown daje dużo opcji — my używamy małego, zamrożonego podzbioru, w którym każdy element ma dokładnie jedną funkcję.** Element użyty niezgodnie z funkcją to błąd audytu, nawet jeśli „ładnie wygląda". Kreatywność idzie w treść, nie w formatowanie.

Zamrożony podzbiór:

| Element markdown | Jedyna dozwolona funkcja | Zakazane użycia |
|---|---|---|
| `**bold**` | werdykt (etykieta szablonu) + 1–3 nośne terminy/wartości w prozie + pseudo-nagłówek sekcji dystraktorów | boldowanie całych zdań, emfaza „bo ważne" |
| `*kursywa*` | treść przywoływanego dystraktora | emfaza, tytuły, cokolwiek innego |
| `- lista` | wyłącznie sekcja „Dlaczego nie pozostałe?" | wyliczanie cech w mechanizmie |
| `> blockquote` | wyłącznie bloki Pułapka i Haczyk | cytaty, dygresje |
| `\| tabela \|` | wyłącznie kontrast mylonej pary (sekcja 4) | wyliczanie cech jednej jednostki |
| ✅ ⚠️ 💡 | kotwice wizualne: werdykt / Pułapka / Haczyk | jakiekolwiek inne emoji, dekoracja |
| `# nagłówki H1–H6` | **całkowicie zakazane** (rozbijają skalę typografii w rendererze mobilnym) | — |

---

## 1. Szablon kanoniczny

Kolejność sekcji jest stała i niepodmienialna. Sekcje 1–3 są obowiązkowe, 4–6 opcjonalne wg zasad niżej.

```markdown
**✅ Poprawna odpowiedź:** [treść klucza przywołana dosłownie]

[Mechanizm: 2–4 zdania prozy jako łańcuch przyczynowo-skutkowy.]

**Dlaczego nie pozostałe?**
- *[treść dystraktora]* — [jedno zdanie: gdzie leży błąd tego rozumowania]
- *[treść dystraktora]* — [jedno zdanie]

[opcjonalnie: tabela kontrastu mylonej pary]

> ⚠️ **Pułapka:** [na czym łapie egzamin / co się z czym myli — 1–2 zdania]

> 💡 **Haczyk:** [reguła kciuka, liczba progowa, skojarzenie do zabrania na egzamin — 1–2 zdania]
```

### 1.1 Werdykt (obowiązkowy)

Jedna linia. Zawsze zaczyna się od `**✅ Poprawna odpowiedź:**`, po czym następuje **dosłowna treść klucza** — nigdy litera opcji, bo opcje są tasowane przez aplikację. Jeśli klucz jest długi (pełne zdanie), wolno go skrócić do frazy nośnej, ale bez okrajania nazw jednostek chorobowych i terminów łacińskich (spójne z regułą z KARTA-TURY).

### 1.2 Mechanizm (obowiązkowy)

2–4 zdania ciągłej prozy. Konstrukcja: **łańcuch przyczynowo-skutkowy** („X → więc Y → więc Z"), nie definicja encyklopedyczna. Łańcuch daje pamięci drabinkę do rekonstrukcji — kto zapomni środek, wyprowadzi go z początku. Pierwsza fraza mechanizmu powinna wiązać dane z trzonu pytania (objawy, wartości, winietę) z rozpoznaniem lub decyzją — to jest moment „aha, po TYM to poznaję".

Język: **trudne słowa, proste zdania.** Pełna terminologia w rejestrze CEM (zasada specyficzności kodowania — uczymy języka, w którym użytkownik będzie egzaminowany), ale składnia krótka, bez zdań wielokrotnie złożonych i bez rozbiegówek typu „aby zrozumieć to zagadnienie, należy najpierw…". Werdykt i sedno są w pierwszych dwóch liniach wyjaśnienia — okno uwagi po udzieleniu odpowiedzi jest krótkie i nie wolno go marnować.

### 1.3 Dlaczego nie pozostałe? (obowiązkowa, 1–3 pozycje)

Pseudo-nagłówek dokładnie w brzmieniu `**Dlaczego nie pozostałe?**`, pod nim lista. Każda pozycja: *treść dystraktora kursywą* — półpauza — jedno zdanie wskazujące **błąd w rozumowaniu**, nie tylko fakt („nie, bo nie"). Dobre zdanie o dystraktorze mówi, DLA KOGO ta opcja była kusząca i gdzie to rozumowanie się wykoleja.

Obalamy **1–3 najbardziej kuszące dystraktory, nie wszystkie cztery**. Dystraktor, którego nikt nie wybiera, nie zasłużył na zdanie — a docelowo o kolejności i doborze decyduje statystyka klikalności z aplikacji (patrz sekcja 7.3). Przed pustą linią i po niej: pusta linia (wymóg renderowania list w CommonMark i w aplikacji — spójny z regułą formatowania T-ZEST z KARTA-TURY).

Zakazy odziedziczone z KARTA-TURY, tu obowiązujące bez wyjątku: **zero liter opcji** („opcja B" nie istnieje — dystraktor przywołujemy treścią), zero „wszystkie/żadna z powyższych".

### 1.4 Tabela kontrastu (opcjonalna)

Wolno jej użyć **wyłącznie**, gdy pytanie dotyka mylonej pary lub trójki (odwracalne vs nieodwracalne, mucositis vs periimplantitis, przetoka vs ropień…). Limity twarde: **max 3 kolumny, max 4 wiersze danych** — szersze i dłuższe łamią się na telefonie. Pierwsza kolumna to cecha różnicująca, kolejne to porównywane jednostki. Tabela NIE zastępuje mechanizmu — uzupełnia go.

### 1.5 Blok ⚠️ Pułapka (opcjonalny, max 1)

Blockquote. Funkcja: **ostrzeżenie egzaminacyjne** — na czym CEM łapie zdających w tym temacie: mylona para, odwrócony kierunek zależności, wyjątek od reguły, jednostki miary, „prawie dobra" odpowiedź. Pułapka odpowiada na pytanie „jak to pytanie będzie próbowało mnie oszukać następnym razem". 1–2 zdania.

### 1.6 Blok 💡 Haczyk (opcjonalny, max 1, zawsze ostatni)

Blockquote. Funkcja: **kotwica pamięciowa do zabrania na egzamin** — reguła kciuka, wartość progowa, kontrast w jednym zdaniu, skojarzenie, mnemonik. Haczyk stoi zawsze na samym końcu (efekt świeżości) i jest punktem wejścia przy powtórce: użytkownik wracający do pytania po tygodniach może odświeżyć esencję bez czytania całości.

**Rozróżnienie Pułapka vs Haczyk** (bo granica bywa cienka): Pułapka mówi „tu się przewrócisz", Haczyk mówi „tak to zapamiętasz". Pułapka jest defensywna, Haczyk ofensywny. Jeśli treść pasuje do obu — wybierz jeden blok; dwa bloki w jednym wyjaśnieniu są dozwolone tylko wtedy, gdy niosą RÓŻNE treści. Wyjaśnienie bez żadnego z bloków jest legalne, ale powinno być rzadkie (typowo przy pytaniach czysto pamięciowych o niskiej konfundowalności).

---

## 2. Budżety i limity (twarde, audytowalne)

| Parametr | Limit |
|---|---|
| Bold w prozie (poza etykietami szablonu) | **max 3 wystąpienia** na wyjaśnienie |
| Zdania mechanizmu | 2–4 |
| Pozycje listy dystraktorów | 1–3, po jednym zdaniu każda |
| Bloki blockquote | max 2 (max 1 Pułapka + max 1 Haczyk), każdy 1–2 zdania |
| Tabela | max 1; max 3 kolumny × 4 wiersze danych |
| Długość całości (bez tabeli) | 60–150 słów |
| Nagłówki H1–H6 | 0 |
| Litery opcji (A–E) w treści | 0 |
| Emoji | tylko ✅ ⚠️ 💡, każde max 1 raz, tylko na pozycjach szablonu |

Uzasadnienie budżetu bolda: bold to wskaźnik laserowy — podświetlone wszystko znaczy podświetlone nic. Boldujemy nazwę jednostki chorobowej, wartość progową, ewentualnie lek pierwszego wyboru. Nigdy całe zdania. Etykiety szablonu (`**✅ Poprawna odpowiedź:**`, `**Dlaczego nie pozostałe?**`, `**Pułapka:**`, `**Haczyk:**`) nie wliczają się do budżetu — są stałym elementem gramatyki wizualnej.

Uzasadnienie limitu długości: uwaga poświęcana feedbackowi spada z długością szybciej niż krzywa zapominania. 3–5 zdań, które ktoś przeczyta, bije 12 zdań, które przewinie. Głębia nie znika — idzie do warstwy „rozwiń" (sekcja 6.2), jeśli aplikacja ją wdroży.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude shared: STANDARD-WYJASNIEN.md**

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

Gotowe — plik `STANDARD-WYJASNIEN.md` masz w rozmowie i zapisany w projekcie „Kurs na LDEK" obok KARTA-TURY i reszty pipeline'u.

Co do Twojego pytania o nazwę: nie wybrałem między „Pułapką" a „Haczykiem", bo to są **dwie różne funkcje** i obie zasługują na blok. Pułapka (⚠️) jest defensywna — „na czym egzamin spróbuje Cię złapać następnym razem" (mylona para, odwrócony kierunek, wyjątek od reguły). Haczyk (💡) jest ofensywny — kotwica pamięciowa do zabrania na egzamin, zawsze na samym końcu wyjaśnienia. Standard dopuszcza max po jednym z każdego i tylko wtedy, gdy niosą różne treści — więc typowe wyjaśnienie ma jeden z nich, nie oba.

W dokumencie jest wszystko, o co prosiłeś: zamrożony podzbiór markdownu z tabelą „element → jedyna funkcja → zakazy", szablon kanoniczny z twardymi budżetami (bold ≤3, 60–150 słów, zero liter opcji, zero nagłówków), trzy przykłady wzorcowe plus antyprzykład z każdym błędem audytu, cała sekcja o randomizacji wariantów (koncept ⊃ rodzeństwo, z jasną granicą czego NIE wolno randomizować — ukłon w stronę przypadku PER09-003), gotowy tekst legendy do wklejenia w appkę, spec automatycznej bramki `audyt_wyjasnien.py` z regexami, oraz prompt migracyjny dla bota z bezpiecznikami (zakaz dodawania faktów, kolejka DO-UZUPELNIENIA, `explanation_legacy` na rollback, audyt 10% diffów). Na końcu kolejność wdrożenia — punkt zero to renderer markdown w aplikacji, bo bez niego całość to gwiazdki w tekście.

Dorzuciłem też sekcję 7 z mapowaniem Waszych trzech przycisków na oceny FSRS — w tym te dwa kluczowe skrzyżowania: „trafiłem, ale nie wiedziałem" → Again, i „byłem pewny, a się myliłem" → kolejka hiperkorekcji. Warto sprawdzić w kodzie, czy backend dziś to rozróżnia — jeśli nie, to jest chyba najtańsza duża wygrana w całym planie.

[attachment: STANDARD-WYJASNIEN.md]
