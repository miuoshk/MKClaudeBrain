# Prompt: pisarz UFO 3.0 — wyjaśnienia do nowych pytań

Wklej w oknie fabryki **po** kroku 4 (proza pytań gotowa, dystraktory zaprojektowane,
PROJEKT z `dowód:` i mutacjami). Załącz: `02-STANDARD-UFO-3.0.md`, batch.txt,
materiał źródłowy po `prep_source.py`.

```
Piszesz wyjaśnienia w standardzie UFO 3.0 do pytań z batch.txt. Standard jest
w załączniku — przeczytaj sekcje 1, 3, 6 i 7 przed pierwszym pytaniem.

Dla każdego pytania usuń stare pole WYJAŚNIENIE i wpisz pola UFO dokładnie
w formacie z README fabryki (sekcja 2): ZASADA, WYJAŚNIENIE (SBA), PIVOT,
DLACZEGO-NIE (SBA, komentarz do KAŻDEJ opcji poza kluczem), STWIERDZENIA
(zestawy), opcjonalnie PUŁAPKA i KONTRAST. PROJEKT zostaje bez zmian.

Kolejność pracy przy każdym pytaniu (nie skracaj):

1. PIVOT najpierw. Weź z PROJEKT mutacje dystraktorów i zdecyduj, który
   dystraktor jest najsilniejszy — ten, który wybierze student znający temat
   w 70%. Zapisz: litera | kryterium, które go odcina od klucza (≤ 120 znaków,
   język kliniczny, bez pełnego zdania). Przy zestawach: numer stwierdzenia,
   które najczęściej się pomyli.
2. WYJAŚNIENIE, akapit 1: dane z trzonu → kryterium z PIVOT → decyzja. Jeśli
   cecha jest wspólna dla klucza i pivot, NIE otwiera akapitu. Akapit 2:
   mechanizm ze strzałkami tylko przy przyczynowości. Akapit 3 tylko, jeśli
   jest wyjątek albo granica stosowania. Razem ≤ 70 słów, 1–3 boldy.
3. ZASADA: jedna linia ≤ 140 znaków, fiszka zrozumiała bez pytania. Bez boldów,
   bez wyliczanki 4+ elementów połączonych „+”.
4. DLACZEGO-NIE: każda opcja poza kluczem, jedno zdanie ≤ 22 słowa. Winieta:
   „co pasuje + co przeważa za kluczem”. Zachowaj kwalifikator opcji (zawsze,
   główne, bez, dopiero…) i obal zdanie z nim. Uzasadnij dokładnie ten element,
   przez który opcja jest fałszywa.
5. PUŁAPKA tylko, jeśli masz heurystykę przenośną na inne pytania z tematu,
   celowaną w PIVOT. Jeśli jedyne, co przychodzi do głowy, to Zasada od drugiej
   strony — pomiń pole.
6. KONTRAST tylko dla mylonej pary, z co najmniej jednym wierszem cechy, której
   nie ma w WYJAŚNIENIU.
7. Zestawy: STWIERDZENIA w formacie `n | P/F | etykieta | uzasadnienie | korekta`.
   Etykieta ≤ 60 znaków, rzeczownikowo. Korekta (jak brzmi prawda) dla każdego F.

Zakazy twarde (audyt odrzuci):
- litery opcji w treści, nagłówki #, emoji, prosty cudzysłów " (używaj „ ”),
- meta-odwołania: „zgodnie z materiałem”, „w tym podziale”, „według skryptu”,
  „materiał podaje”, „w prezentacji”,
- formy rodzajowe drugiej osoby (-łeś, -łaś, „pewny jesteś”) — piszesz o opcji,
  nie o osobie,
- tryb rozkazujący na początku komentarza („Usuń”, „Dodaj”, „Pamiętaj”),
- fakty spoza `dowód:`, treści pytania i opcji. Brakuje dowodu → dopisz w PROJEKT
  `dowód: DO WERYFIKACJI …` i nie używaj tego faktu jako jedynej podstawy.

Po każdych 10 pytaniach uruchom (masz narzędzia):
  python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch
  python3 scripts/ufo3_audit.py out/batch.full.jsonl
i napraw FAIL od razu. WARN popraw albo dopisz w PROJEKT `uwaga: E0x — dlaczego
zostaje`.

Na koniec pokaż: liczbę pytań, liczbę FAIL (musi być 0), listę WARN z
uzasadnieniami, 3 pytania, przy których wybór PIVOT był najmniej oczywisty
(do ślepej recenzji w pierwszej kolejności).
```

## Wzorce do pokazania pisarzowi

`wzorce/poprawki-chs-ufo3.txt` — trzy pytania: winieta z PIVOT opartym na
lokalizacji i wieku (chs-10-014), pytanie pamięciowe z akapitem 1 odcinającym
najbardziej „spektakularny” dystraktor (chs-11-011), zestaw stwierdzeń
z korektami (chs-11-027).
