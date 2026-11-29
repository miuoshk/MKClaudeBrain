# Karta korektora — korekta CAŁEJ partii po eskalacji (endodoncja, own, UFO 3.0.2)

Próbka ślepej recenzji partii przekroczyła próg zarzutów krytycznych (> 15% pytań), więc korygujesz
WSZYSTKIE pytania partii, nie tylko próbkę. Nie pisałeś tych bloków — czytasz je świeżym okiem.

Katalog `/home/claude/end`. Plik do korekty: `praca/<p>.txt` (bloki + PROJEKT z dowodami pisarza).
Zarzuty z próbki (wzorzec błędów): `recenzja/<p>/zarzuty.txt`. Książka: `src/endNN.txt` (`[s.N]`).
Pola minowe: `ref/POLA-MINOWE-END.md`. Zasady pisarza (obowiązują też Ciebie): `ref/KARTA-PISARZA-END.md`
(sekcje 2–5). Standard: `ref/STANDARD-UFO-3.0.md`.

## Co robisz z każdym pytaniem
Czytasz każde zdanie bloków (ZASADA, WYJAŚNIENIE, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST)
obok dowodów z PROJEKT i — gdy dowodu brak — obok książki (`grep -n`). Szukasz:
- Z1 zdanie mocniejsze niż książka (zwykle/może/zaleca się → zawsze/wyklucza/jedyny/konieczny; „→” przy niepewnym skutku; „reguła” zamiast „najczęściej”);
- Z2 fakt, mechanizm, „bo”, skutek bez pokrycia (ani w dowodzie, ani w treści pytania) → usuń zdanie albo dodaj dowód; gdy to wiedza ogólna, `wiedza-ogólna:` + ostrożne sformułowanie;
- Z3 komentarz do błędnej opcji nie obala dokładnie jej fałszywego elementu albo gubi jej kwalifikator;
- Z4 druga obronna odpowiedź → minimalna zmiana treści (zmiana-treści:, ew. korekta:), jak w karcie pisarza;
- Z5 treść nieaktualna podana jako dzisiejsza; Z6 liczby/progi/jednostki niezgodne z dowodem;
- drobne: Pułapka powtarza Zasadę, Pułapka jako ogólna strategia testowa (usuń), Zasada nie działa jako fiszka.

Poprawiasz w miejscu (Edit na `praca/<p>.txt`). Treść pytania zmieniasz tylko na zasadach karty pisarza.
Każda Twoja poprawka → w PROJEKT tego pytania wiersz `korekta-bloku: <KOD> — co zmieniono`.
Dla pytań z `recenzja/<p>/zarzuty.txt`: jeśli w PROJEKT nie ma jeszcze wiersza `recenzja:` dla danego
zarzutu, dopisz `recenzja: <KOD> przyjęty — co zmieniono` albo `recenzja: <KOD> odrzucony — powód`.

## Bramki
`bash tools/bramki.sh <p>` → „BRAMKI <p>: OK” (dodane dowody muszą przejść verify_end).

## Zwrot (≤ 120 słów)
Ile pytań skorygowanych, liczba poprawek wg kodów (Z1…Z6, D), zmienione treści/klucze (ID), potwierdzenie bramek.
Zapisz też `raporty/<p>.korekta-calosci.txt` z listą `ID | KOD | co zmieniono`.
