# PER-05 Kliniczne badanie periodontologiczne: raport zamknięcia

Stan na 13.11.2026.

## Wynik

- 58 haseł, 73 karty.
- 57 haseł zatwierdzonych, 1 w statusie „szkic" (`per-algorytmy-efp`).
- Wszystkie 42 pytania tematu są podpięte do haseł; każde ma dokładnie jedno hasło główne.
- 23 hasła nie mają żadnego pytania w banku (lista w `hasla/PER-05-lista-hasel.md`, sekcja C).
- 50 haseł pochodzi z rozdziału 5 Górskiej (s. 53–65), 8 jest spoza podręcznika (GI, PlI, SBI, PBI, GBI, skala Millera, Hamp i Glickman, fenotyp dziąsła).

## Jak to powstało

1. Hasła 1–21 napisałem sam z tekstu rozdziału i wyjaśnień pytań.
2. Hasła 22–58 napisało pięciu agentów według wspólnego briefu, każdy na innym zakresie stron.
3. Każdą grupę sprawdził osobny agent-recenzent, który nie brał udziału w pisaniu: porównał część podręcznikową z tekstem rozdziału, a ramki „Poza podręcznikiem" ze źródłami.
4. Szósty agent zrobił audyt pokrycia: przeszedł rozdział zdanie po zdaniu i szukał informacji bez hasła.
5. Na końcu kontrola mechaniczna całego zestawu i sprawdzarka kart z repo (`matchAnswer`).

Raporty recenzentów i audyt są w `raporty-per-05/`.

## Co wykryły recenzje

- Grupa 1: z haseł usunięto zdania, których w podręczniku nie ma; w haśle o gingivosis wypadł fragment oparty tylko na tytułach rekordów.
- Grupa 2: z hasła o starciu patologicznym usunięto treść z Wikipedii; w teście pociągania poprawiono zadanie, w którym „wynik dodatni" opisywały dwa z trzech objawów triady.
- Grupa 3: z hasła o Perioteście usunięto źródła branżowe, zakresy pomiarowe są za dokumentacją producenta; alias „Periotron" usunięty.
- Grupa 4: tabela 5.1 sprawdzona z oryginalnymi tabelami konsensusu 2017; ustalono dokładnie, które komórki są niezgodne.
- Grupa 5: skala Millera miała błędnie opisany stopień 3; przy Hampie usunięto twierdzenie o progu, którego nie dało się potwierdzić w pracy źródłowej.
- Audyt pokrycia: 62 z 67 fragmentów rozdziału pokryte w całości; braki (m.in. zdanie o włóknach kolagenowych ozębnej, odsyłacz do rozdziału 10, wzmianki o rycinach 5.1–5.3, zdanie o biofilmie ze s. 56) zostały dopisane.

## Kontrola końcowa

- 58 plików, identyfikatory zgodne z nazwami, typy i relacje z list zamkniętych.
- Każda karta przechodzi sprawdzarkę, żadna grupa słów kluczowych nie występuje w treści pytania, każda karta jest wskazana przez hasło.
- Jedyny cel powiązania, który jeszcze nie istnieje: `per-zapalenie-dziasel` (powstanie w PER-04).

## Otwarte sprawy

1. **`per-algorytmy-efp` zostaje szkicem.** Treść algorytmów pochodzi z tekstu ciągłego; rycin 5.11–5.14 w plikach txt nie ma. Potrzebne porównanie z PDF rozdziału.
2. **Stillman i McCall.** Część piśmiennictwa opisuje ich etiologię odwrotnie niż Górska. Hasła trzymają wersję podręcznikową (tak pytają pytania z banku), rozbieżność jest w ramce „Poza podręcznikiem".
3. **Hamp, granica między stopniem I a II.** Opracowania podają 3 mm albo 1/3 szerokości zęba. Pracy z 1975 r. nie udało się otworzyć; hasło podaje oba zapisy.
4. **„Sonza" zamiast Sanz (s. 62).** Nie wiadomo, czy to błąd druku, czy transkrypcji txt.
5. **Autorzy rozdziału.** „Źródła" cytują tylko redaktora tomu. Autorów rozdziału nie dopisałem ze względu na zasadę „bez nazwisk prowadzących"; do Twojej decyzji.
6. **Ryciny.** Żadne hasło nie ma jeszcze ryciny autorskiej.
7. **Źródła wtórne.** Kilku prac źródłowych (Hamp, Miller, Glickman, Ainamo i Bay, Mühlemann) nikt nie widział w pełnym tekście; kryteria są potwierdzone w co najmniej dwóch niezależnych opracowaniach. Szczegóły w uwagach redakcyjnych haseł.

## Co dalej

- Kolejność tematów z planu: PER-04 → PER-08 → PER-02.
- Ten sam tryb pracy (brief, piszący, recenzent, audyt pokrycia) można puścić na cały rozdział naraz; oba briefy (pisanie i weryfikacja) są w `raporty-per-05/` i można je przenieść do repo jako `docs/hasla/`.
