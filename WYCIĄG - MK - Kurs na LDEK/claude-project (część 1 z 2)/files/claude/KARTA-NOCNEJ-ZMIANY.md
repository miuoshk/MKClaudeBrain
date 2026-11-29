# KARTA NOCNEJ ZMIANY — taśma bez człowieka w pętli

Protokół dla trybu, w którym Miłosz wrzuca kilka rozdziałów naraz i idzie spać.
Uzupełnia `KARTA-TURY.md` (reguły pisania zostają bez zmian) — tu jest wyłącznie
to, co zmienia się przy pracy autonomicznej.

## Architektura

**Jeden subagent na rozdział.** Każdy dostaje własny kontekst, własny slice
materiału i oddaje komplet. Główna sesja tylko rozdziela pracę i scala wyniki.
To realizuje regułę R6 z `WORKFLOW-LEAN` („nie ciągnij dwóch tur w jednej sesji")
w sytuacji, w której tur jest kilka — kontekst rozdziału 2 nie jest doliczany
do rozdziału 6.

Kolejność: **pisanie równolegle, rejestr sekwencyjnie.** `registry.py add`
wykonuje główna sesja, rozdział po rozdziale, po zakończeniu wszystkich — inaczej
dedup międzyrozdziałowy nie zadziała (agenci nie widzą swoich wpisów nawzajem).

## Bezpieczniki (nie są opcjonalne)

1. **Próg STOP: zgodność solvera < 90%.** Jeśli w którymkolwiek rozdziale ślepa
   recenzja spadnie poniżej 90%, taśma się zatrzymuje i czeka na Miłosza.
   Nie produkujemy kolejnych rozdziałów „na wszelki wypadek" — błąd systematyczny
   przy 6 rozdziałach kosztuje 6× więcej niż przy jednym.
2. **Zapis do Projektu po każdej porcji**, nie po rozdziale. Sandbox jest ulotny
   i już raz skasował 103 gotowe pytania (patrz `HANDOVER-NASTEPNE-OKNO.md`).
3. **Zakaz dotykania `/root/.claude/skills/`** w promptach wszystkich agentów.
   Bugi skryptów zgłaszamy w raporcie, nie poprawiamy — to read-only cache.
4. **Solver zawsze na słabszym modelu** (haiku) i zawsze z jawnym zakazem
   otwierania plików z kluczami (`*batch*`, `*final*`, katalog `robocze/`).

## Czego NIE robimy bez człowieka

- Nie rozstrzygamy rozbieżności solvera „na korzyść klucza". Rozbieżność trafia
  do raportu porannego z pełnym uzasadnieniem solvera i moją diagnozą, ale
  pytanie zostaje **oznaczone**, nie po cichu zatwierdzone.
- Nie dopisujemy do rejestru rozdziału, który nie przeszedł ślepej recenzji.
- Nie zmieniamy treści merytorycznej po recenzji — poprawki dotyczą wyłącznie
  konstrukcji (długości opcji, wata w dystraktorze, cue).

## Pułapka `coverage.py` — czytaj uważnie

**`coverage.py` mierzy pokrycie po LOKALIZATORACH, nie po faktach.** Wynik
„7/7 podrozdziałów, 100%" znaczy tylko tyle, że na każdej stronie źródła jest
przynajmniej kilka pytań. Nie mówi nic o tym, czy przerobiono każdy fakt.

Kontrola faktograficzna na PER-01 (30 pytań, `coverage.py` = 100%) dała
**48/55 faktów, czyli 87%**. Siedem dziur, w tym pojęcia realnie egzaminacyjne:
long junctional epithelium, kanały Haversa, >25 tys. włókien/mm², keratynizacja
nabłonka wewnętrznego po usunięciu czynnika zapalnego.

**Wniosek dla nocnej zmiany:** każdy agent turowy oddaje w raporcie **listę
faktów nietkniętych**, wypisaną ręcznie z materiału, a nie wynik `coverage.py`.
Bez tego rano nie da się zdecydować, czy rozdział jest domknięty.

Decyzja Miłosza z 2026-08-20: PER-01 zostaje na 30 pytaniach, dogrywki nie
robimy. Brakujące pojęcia w większości wrócą w późniejszych rozdziałach
(long junctional epithelium — PER-09 chirurgiczne leczenie).

## Co agent turowy oddaje

```
ROZDZIAŁ: PER-0X
Pytań: N   Klucze: a=.. b=.. c=.. d=.. e=..
Audyt: X błędów, Y ostrzeżeń
verify_source: N/N cytatów, Z% pokrycia
Ślepa recenzja: N/30 (P%)   rozbieżności: [lista z diagnozą]
Fakty nietknięte: [lista wypisana ręcznie]
Zamiany formy wobec planu: [lista]
Bugi skryptów napotkane: [lista, NIE poprawione]
Pliki w Projekcie: [ścieżki]
```

## Raport poranny (główna sesja scala)

Tabela zbiorcza wszystkich rozdziałów + osobna sekcja „**do rozstrzygnięcia
przez Miłosza**" z pytaniami, przy których solver się nie zgodził. Arkusze ślepe
i SQL-e dostarczone jako pliki. Rejestr dopisany dopiero po jego akceptacji.

## Format materiału wejściowego

Każdy rozdział jako osobny plik TXT, czysty tekst z lokalizatorami `[s.N]`,
nagłówkiem źródła i adnotacją o usuniętych rycinach — dokładnie tak jak
`1_Podstawy_anatomii_i_fizjologii_przyzebia_CZYSTY_TEKST.txt`.
`prep_source.py` musi zwrócić „Materiał nadaje się do weryfikacji cytatów"
zanim agent zacznie pisać. Plik, który tego nie przechodzi, jest pomijany
i raportowany, a nie naprawiany na siłę.
