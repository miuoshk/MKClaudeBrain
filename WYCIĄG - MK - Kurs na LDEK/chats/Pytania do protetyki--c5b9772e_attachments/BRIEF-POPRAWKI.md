# Runda poprawek po ślepej recenzji — Zachowawcza

Katalog: `W=/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/zac`. **Żadnych zapisów do bazy.** Edytujesz WYŁĄCZNIE pliki partii przydzielone Ci w poleceniu (inni agenci równolegle edytują inne pliki).

## Wejście
- Lista pytań do poprawy: `W/etap3/nie_ok.json` (klucz = pakiet rNN, wartości = [id, werdykt, plik partii]) — bierzesz tylko id ze swoich tematów.
- Uzasadnienia i proponowane brzmienia: `W/etap3/wyniki/rNN.recenzja.md` (tabela + sekcja poprawek pod tabelą).
- Książka: `W/ksiazka/ZNN.txt`. Standard: `W/STANDARD-UFO-3.0.md`, format pól: `W/fab/README.md` sekcja 2.

## Co robisz przy każdym id
1. Przeczytaj zarzut recenzenta i sprawdź go sam z rozdziałem (recenzent też się myli). Decyzja: PRZYJĘTE / PRZYJĘTE CZĘŚCIOWO / ODRZUCONE (z powodem).
2. Zasada nadrzędna: **pytanie i wyjaśnienie muszą być prawdziwe jednocześnie wobec książki i wobec aktualnej wiedzy klinicznej/prawnej**. Gdy książka jest nieaktualna (np. IADT 2020, AHA 2021, ESE 2019, zakaz amalgamatu w UE od 2025, prawa pacjenta), przeformułuj pytanie tak, żeby klucz był jedyną obronną odpowiedzią w obu ujęciach (zwykle: zmiana scenariusza albo wymiana stwierdzenia/dystraktora), a w blokach nie podawaj nieaktualnej reguły jako obowiązującej. Bez meta-odwołań typu „według podręcznika/rozdziału” w polach UFO (zakaz audytu) — pisz ostrożnie („zwykle”, „klasycznie”, „w dawnych zaleceniach…”).
3. POPRAW-PYTANIE → zmień trzon/opcje w polu PYTANIE (klucz najlepiej bez zmiany litery; jeśli musi się zmienić — dopuszczalne, zaznacz). Zachowaj żelazne reguły: klucz nie jest najdłuższą opcją, brak par lustrzanych, brak „żadne z wymienionych” jako nie-klucza, dystraktory bez zdradzających kwantyfikatorów absolutnych. Przepisz pola UFO odpowiednio (PIVOT/DLACZEGO-NIE/STWIERDZENIA).
4. POPRAW-BLOKI → popraw tylko pola UFO.
5. W PROJEKT dopisz linię `recenzja: <PRZYJĘTE|CZĘŚCIOWO|ODRZUCONE> — <co zmieniono / dlaczego nie>` i dla nowych faktów `dowód:`. Jeśli treść pytania z etapu 1 się zmieniła, a w PROJEKT było `merytoryka: OK`, zmień na `merytoryka: POPRAWIONE — <co>`.
6. **Błędy systemowe**: gdy zarzut dotyczy powtarzalnej tezy (np. „bakterie nie zakażają żywej miazgi”, „AH26 zawiera paraformaldehyd”, klindamycyna jako zalecana, „zawsze”/„wyłącznie” mocniejsze niż źródło, nieaktualne wytyczne), przeszukaj grepem WSZYSTKIE swoje pliki partii i popraw to samo w pozostałych pytaniach (także nierecenzowanych). Wypisz je w raporcie.

## Bramki (obowiązkowe, dla każdego Twojego pliku)
Dla `W/partie/zNN.txt`: `cd W/fab/scripts && python3 ufo3_build.py build W/partie/zNN.txt --out-prefix W/out/zNN && python3 ufo3_audit.py W/out/zNN.full.jsonl --report W/out/zNN.audyt.md --strict`
Dla `W/etap2/partie/nNN.txt`: analogicznie z `--out-prefix W/etap2/out/nNN`, raport `W/etap2/out/nNN.audyt.md`.
Wynik: build bez błędów, 0 FAIL, 0 WARN. Liczba pozycji w full.jsonl nie może spaść (nic nie znika po cichu). Dla partii etap2 uruchom też ich skrypt kontrolny `W/etap2/partie/nNN_chk.py`, jeśli istnieje (plan kluczy SBA może się rozjechać, jeśli zmieniłeś literę klucza — wtedy zignoruj tylko ten punkt i zgłoś).

## Raport (krótko)
Tabela: id | decyzja | co zmieniono (≤ 15 słów) | czy zmiana litery klucza. Lista poprawek systemowych poza listą recenzji. Wyniki bramek per plik. Kwestie do decyzji właściciela (jeśli są).
