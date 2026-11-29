# Skanowanie książki z CEM

## Human

Rozpoczniemy skanowanie książki z bazą CEM. pytanie - jak to najlepiej robić? będą zdjęcia, żeby nie marnować tokenów -gpt bedzie to przetwarzal, w sensie zdjecia. i teraz na co, na tabelke? xd

## Assistant

_[Claude used Projects]_

_[Claude used Projects]_

Krótka odpowiedź: **nie na tabelkę**. Tabelka (arkusz/CSV) to najgorszy możliwy format na pytania testowe — treść ma przecinki, średniki, łamania linii, a przy 200 pytaniach na arkusz jedno źle uciekłe „;" rozjeżdża Ci kolumny i nie wiesz, gdzie. Cel jest już zdefiniowany: importer z KROKU 7 (PROMPTY-CURSOR-CEM-v2) bierze JSON w formacie `{number, question_text, options{a..e}, correct_option_id, explanation?}` plus metadane arkusza (`cem_session_id`, `short_code`, `subject_id`). Więc GPT ma produkować od razu to, tylko w wariancie **JSONL** — jeden obiekt na linię:

```json
{"number": 37, "session": "LDEK-2023-jesien", "page": 112, "question_text": "Do objawów...", "options": {"a": "...", "b": "...", "c": "...", "d": "...", "e": "..."}, "correct_option_id": "c", "flags": []}
```

Dlaczego JSONL, a nie zwykły JSON: każda strona z książki to kilka linii, które **dopisujesz** do jednego pliku; jak GPT zepsuje jedno pytanie, psuje jedną linię, a nie cały plik; a na końcu prosty skrypt składa z tego JSON dla importera. Pole `page` i `flags` to dodatki robocze, importer je zignoruje, ale Tobie pozwolą wrócić do zdjęcia przy weryfikacji (`flags` typu `["niepewny_klucz", "urwane_na_stronie"]`).

Sam proces w łańcuchu: **zdjęcie → transkrypcja (GPT) → walidacja (skrypt) → JSON → importer → poczekalnia → panel mapowania**. Trzy rzeczy w tym łańcuchu decydują, czy będzie bolało.

**Zdjęcia.** Nie rób fot telefonem „z ręki" — używaj trybu skanowania (Notatki na iPhonie albo dowolny scanner app), który prostuje stronę i wyrównuje kontrast. Jedna strona = jedno zdjęcie, nazwa pliku = numer strony (`s112.jpg`), bo za chwilę będziesz chciał wrócić do konkretnego pytania. I zanim wrzucisz sto stron do GPT, sprawdź jedną rzecz: **czy w ogóle potrzebujesz vision**. Jeśli książka jest czysto drukowana, OCR na macu (Podgląd zaznacza tekst Live Textem, albo `tesseract -l pol`) da Ci tekst za darmo, a GPT dostaje już tylko tekst do uporządkowania w JSONL — to jest 10–20× mniej tokenów niż obraz. Vision ma sens, gdy układ jest paskudny (dwie kolumny, opcje w jednej linii, ryciny). Przetestuj na 3 stronach oba warianty i policz błędy — to zajmie 15 minut i ustawi Ci cały projekt.

**Prompt do GPT.** Ma być sztywny i nudny: transkrybuj dosłownie, nie poprawiaj stylu, nie skracaj, opcje zawsze małe `a`–`e`, numeracja z książki (nie własna), pytanie urwane na końcu strony oznacz `flags: ["urwane"]` i nie zgaduj końcówki, każdy znak którego nie jesteś pewien zaznacz `[?]`. Zero komentarza, tylko JSONL. I wysyłaj strony **parami** (n, n+1), żeby pytania przechodzące przez granicę stron nie ginęły — to jest najczęstszy błąd w takich transkrypcjach.

**Walidacja przed importem.** Mały skrypt, który po każdej partii sprawdza: dokładnie 5 opcji, `correct_option_id` w a–e, numery ciągłe bez dziur i duplikatów w obrębie sesji, żadnego `[?]` ani `urwane` bez rozstrzygnięcia. Plus ręczna próbka: co dwudzieste pytanie porównujesz ze zdjęciem. Jeśli w próbce jest więcej niż 1–2% błędów, prompt albo zdjęcia są do poprawy, a nie dane do „jakoś się naprawi".

Jedna rzecz, o której warto pamiętać przy książce: bierz z niej **pytania i klucz** (to treść publikowana przez CEM), a nie komentarze i wyjaśnienia wydawcy — te są jego, a nasze wyjaśnienia i tak piszemy fabryką. Nie jestem prawnikiem, ale nie budowałbym produktu na cudzych wyjaśnieniach.

I teraz pytanie, które realnie blokuje: **czy książka zachowuje sesję egzaminu i numer pytania w arkuszu**, czy grupuje pytania tematycznie bez tej informacji? Cały schemat ID (`cem-{short_code}-{numer}`), `first_seen_session` i `cem_question_occurrences` opiera się na tym, że wiemy, z jakiego arkusza i pod jakim numerem pytanie było. Jeśli książka to gubi, to nie jest koniec świata, ale trzeba to ustalić przed pierwszym zdjęciem, a nie po dwustu. Napisz jak jest — a ja Ci w międzyczasie mogę przygotować gotowy prompt do GPT, skrypt walidacyjny i konwerter JSONL → JSON pod importer, żeby to była jedna taśma, a nie ręczne składanie.

## Human

Tak wygląda pierwsza lepsza strona z pytań z zacho. Tu od razu zaznaczę, że chyba najlepiej będzie dawać naszym pytaniom odpowiednie id, czyli np. CEM-zach- temat etc. No bot już skanując musi umieć przypisać pytanie do tematu, chyba że to w drugim kroku?

[attachment: photo.jpeg]

## Assistant

Dobra, ta strona mówi więcej niż zdjęcie by sugerowało — i częściowo zmienia plan.

**Co widać na stronie.** Nagłówek „stomatologia zachowawcza", pytania numerowane 34, 35, 36... w obrębie przedmiotu. Czyli książka jest **pogrupowana przedmiotami, nie sesjami** — na stronie nie ma śladu, z którego LDEK jest pytanie 35. To znaczy, że `first_seen_session` z planu nie ma czym się karmić i schemat `cem-{short_code}-{numer}` musi dostać inny „arkusz". Na stronie nie ma też klucza (pewnie jest zbiorczo na końcu rozdziału) ani wyjaśnień. Poza tym pytanie 34 to klasyk CEM z listą „1)–6)" i odpowiedziami typu „A. 1,2,5" — transkrypcja musi wciągnąć listę do `question_text`, a te cyferki to najłatwiejsze miejsce na błąd OCR (1,3,6 kontra 1,5,6 na takim zdjęciu to jest rzut monetą).

**Zdjęcie — mówię wprost.** Takie fotki dadzą Ci błędy. Obrócone o 90°, ciemne, strona wygięta, cień po prawej, klawiatura w kadrze. Vision to przeczyta, ale przy „0,5-1 mm" vs „3-3,5 mm" i przy tych listach cyfr będziesz miał 2–5% cichych pomyłek, których nie zobaczysz do momentu, aż student napisze, że klucz jest zły. Tryb skanowania w Notatkach (prostowanie + kontrast), lampa z góry, książka dociśnięta — to 5 sekund więcej na stronę i różnica między bazą a szumem.

**ID: nie wkładaj tematu do identyfikatora.** Rozumiem odruch, bo pytania autorskie mają `ZAC15-001`, ale tam temat jest znany w momencie pisania i się nie zmienia. Tu jest odwrotnie: temat będzie **przypisywany** i będzie się zmieniał (panel mapowania, poprawki po pół roku), a ID w bazie jest nieśmiertelne — siedzi w FSRS, w statystykach, w `cem_question_occurrences`. ID z tematem, który potem przepniesz, kłamie na zawsze. ID ma kodować to, co jest **niezmienne i pozwala wrócić do źródła**: książka + rozdział + numer w książce, np. `cem-kz-zach-034` (kz = kod tej konkretnej książki). Temat idzie do `topic_id`, jak w planie. Dla importera „arkuszem" staje się rozdział książki: zakładamy pseudo-sesję w `cem_sessions` z etykietą typu „Zbiór CEM — zachowawcza (wyd. X)" i `is_published = false`, żeby nie wskoczyła na listę „Egzaminy CEM" jako arkusz do rozwiązania na czas. To jest decyzja do dopisania w planie, bo dotąd zakładaliśmy prawdziwe arkusze.

**Temat: drugi krok, ale z podpowiedzią.** Transkrypcja ma być głupia i dosłowna — jedna robota na przebieg. Jak każesz botowi jednocześnie czytać krzywe zdjęcie i klasyfikować do 17 tematów, to pogarszasz obie rzeczy naraz, a w dodatku musisz pchać listę tematów w każdym prompcie ze zdjęciem. Zamiast tego: po transkrypcji osobny, **tekstowy** przebieg — bot dostaje JSONL z 50 pytaniami plus listę tematów zachowawczej (kod + nazwa + dwa zdania z `knowledge_card`) i dopisuje `topic_suggestion` z krótkim uzasadnieniem. To kosztuje grosze, bo to sam tekst. Panel z KROKU 8 pokazuje tę sugestię jako pierwszą, Ty klepiesz `1` + Enter i jedziesz dalej — z „20 minut na 200 pytań" robi się 5, a jednocześnie każde przypisanie przeszło przez człowieka. Nic w importerze się nie zmienia: pytanie i tak ląduje w poczekalni, sugestia to tylko pole pomocnicze.

**Klucz.** Skoro nie ma go przy pytaniu, to jest osobny skan (strona z kluczem) i osobne złączenie po numerze. Walidator musi krzyczeć o każdym pytaniu bez `correct_option_id` — pytanie CEM bez klucza jest bezwartościowe, a łatwo o przesunięcie o jeden numer, jeśli w rozdziale brakuje któregoś pytania.

Dwie rzeczy do ustalenia, zanim ruszysz: **co to za książka** (tytuł, rok, ile sesji obejmuje — od tego zależy kod `kz` i etykieta pseudo-sesji, a także to, czy da się odzyskać sesję skądinąd) i **czy chcesz, żebym przygotował od razu paczkę**: prompt transkrypcyjny, prompt do sugestii tematów, walidator z kontrolą klucza i konwerter do formatu importera. Wtedy pierwsze 20 stron przetestujemy na żywo i dopiero skalujemy.

## Human

To nie są pytania z LDEKu. Będziemy mieli 3 bazy kanoniczne:
- autorskie pytania
- baza CEM
- pytania z poprzednich LDEKów i LDEPów jeszcze 

Workflow wydaje się chyba bardziej naturalny: bot transkrybuje na pierwszego SQLa, drugi bot czyta transkrypt całości rozdziału (pytań jest 476, poradzi sobie, dużo nie ma) i na podstawie dostarczonego materiału źródłowego w txt porządkuje odpowiednio pytania - rozrzuca po działach, pisze odpowiedzi zgodnie z nowym standardem wyjaśnień. Co sądzisz?

## Assistant

Ok, to jest ważna korekta i zmienia model danych, więc najpierw to, potem workflow.

**Trzy źródła, nie dwa.** Dzisiejszy `source` ma `own / uczelnia / cem`, gdzie `cem` w praktyce znaczyło „z arkusza LDEK". Teraz pod „CEM" siedzą dwie różne rzeczy: **baza opublikowana** (pula, z której idzie egzamin — dla studenta to jest właściwie najcenniejszy zbiór na platformie) i **arkusze z poprzednich LDEK/LDEP** (konkretna sesja, konkretny numer). Nie rozbijałbym tego na dwa `source` — dla studenta w filtrze „CEM" ma znaczyć „oficjalne CEM" i tyle. Rozróżnienie idzie o poziom niżej: `cem_sessions.kind = 'baza' | 'egzamin'`. Rozdział bazy to pseudo-sesja z `kind='baza'`, `is_published=false`, etykieta w stylu „Baza CEM 2026 — zachowawcza"; sekcja „Egzaminy CEM" (arkusze na czas) filtruje po `kind='egzamin'`, więc baza nigdy tam nie wskoczy. I tu jest bonus, którego chyba nie widzisz jeszcze: skoro egzamin jest losowany z bazy, to **to samo pytanie będzie miało występowanie w bazie i w arkuszu LDEK 2025**. Model `cem_question_occurrences` już to obsługuje bez zmian — jeden wiersz pytania, dwa wystąpienia, a `repeat_count` zamienia się z ciekawostki w sygnał: „to pytanie z bazy realnie padło na egzaminie". To jest feature, nie tylko deduplikacja. ID: `cem-b26-zach-034`, gdzie `b26` to edycja bazy, bo CEM będzie ją aktualizował i numeracja może się przesunąć — numer bez edycji za rok nic nie znaczy.

**Workflow — co sądzę.** Kierunek dobry, dwa błędy w środku.

Pierwszy: **transkrypcja „na pierwszego SQLa"**. SQL to format wyjściowy, nie roboczy. Jeśli bot 1 pisze SQL, bot 2 poprawia SQL, fabryka dopisuje wyjaśnienia do SQL, to masz trzy generacje jednego pliku i za każdym razem ryzyko, że ktoś ucieknie apostrof albo zgubi wiersz — a błędów w SQL-u nie widać gołym okiem. Gorzej: ręczny SQL omija importer z KROKU 7, czyli omija `content_hash` i raport kolizji. A kolizje tu będą na pewno — część naszych autorskich pytań z zachowawczej była pisana z myślą o tej samej materii i przy 476 pytaniach bazy trafisz na bliźniaki. Więc: jeden plik źródłowy (JSONL), na końcu **jedno** przejście przez `ldek-eksport` albo bezpośrednio przez importer. Prawda leży w JSONL, SQL jest pochodną.

Drugi: **bot 2 robi trzy rzeczy naraz** — czyta 476 pytań, sortuje po tematach i pisze 476 wyjaśnień z materiału źródłowego. Policz to: pytania to ~70k tokenów wejścia, materiał w txt to drugie tyle albo więcej, a 476 wyjaśnień po standardzie to ~150k tokenów **wyjścia**. Żaden model nie wypluje tego w jednej odpowiedzi, a nawet w kawałkach jakość wyjaśnienia nr 400 będzie gorsza od nr 10 — to jest znany efekt długiej generacji, i akurat fabryka ma standard, który tego nie wybaczy. Poza tym sortowanie i wyjaśnianie to zupełnie inne zadania: pierwsze jest tanie i idzie hurtem, drugie jest drogie i idzie per temat.

Więc rozdziel to tak:

1. **Transkrypcja** (vision albo OCR + porządkowanie) → JSONL, dosłownie, bez myślenia. Osobny skan klucza, złączenie po numerze, walidator.
2. **Przypisanie tematów, hurtem, tekstowo.** Bot dostaje 476 pytań i listę ZAC01–ZAC17 z `knowledge_card`, oddaje `(id, topic, pewność)`. Tu **nie potrzebujesz podręcznika w txt** — lista tematów wystarczy, a materiał tylko zaśmieca kontekst. Ty przeglądasz tylko te z niską pewnością (będzie ich może 30–50), reszta idzie z automatu.
3. **Import do bazy z `explanation_status='missing'`.** Pytania z poprawnym kluczem mogą już być serwowane z adnotacją „wyjaśnienie w przygotowaniu" — przy bazie, z której losowany jest egzamin, każdy tydzień zwłoki to realna strata dla studenta, a klucz jest oficjalny, więc ryzyka merytorycznego nie ma.
4. **Wyjaśnienia — fabryką, per temat, w paczkach po 15–25.** Dopiero tu wchodzi materiał źródłowy, ale tylko ten dla danego tematu (ZAC07 dostaje rozdział o ZAC07, nie cały podręcznik). To jest dokładnie ta sama taśma, co dla pytań autorskich — te same STAN-ZACxx, ta sama recenzja. Zmienia się tylko to, że pytanie i klucz są dane, a nie generowane. Po recenzji `explanation_status → reviewed`.

Sortowanie jest tym, co czyni wyjaśnianie wykonalnym: dopóki pytanie nie ma tematu, nie wiesz, który fragment materiału mu podać.

Jedna rzecz do potwierdzenia, zanim spiszę to jako plan pod Cursora: **klucz w tej książce jest, tak?** Bo jeśli to przedruk bazy CEM bez odpowiedzi, to klucz trzeba brać z oryginalnej publikacji CEM i to zmienia krok 1. I powiedz, która to edycja bazy, żebym dobrze ustawił `b26` i etykietę.
