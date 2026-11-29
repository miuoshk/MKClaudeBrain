# Rozstrzyganie rozbieżności: bank biochemii (Kurs na LDEK)

Niezależny solver rozwiązał pytania na ślepo. Dostajesz listę pytań, przy których jego odpowiedź różni się od klucza albo które oflagował (BRAK, DWIE, NIEJASNE, ZRODLO). Rozstrzygasz każde z nich według źródeł i przygotowujesz poprawkę. NICZEGO nie zapisujesz w bazie.

## Które pytania

Wejście: plik solvera `/home/claude/bch-audit/solve/<WYCINEK>.tsv` (kolumny: id, litera, pewność, flaga, uwaga). Porównaj go z kluczami jednym zapytaniem (np. VALUES z id i literą solvera złączone z `questions`). Rozstrzygasz każde pytanie, gdzie: litera solvera ≠ `correct_option_id`, ALBO flaga ≠ OK, ALBO pewność ≤ 3. Uwagę solvera traktuj jako wskazówkę, nie jako dowód.

## Dane

Supabase `execute_sql`, project_id `unfcpipxraiyacyzqanh`, tylko SELECT:
`select id, topic_id, text, options, correct_option_id, explanation_blocks from questions where id in (...)`

`explanation_blocks` (JSONB) to źródło wyjaśnienia widocznego dla studenta; kolumnę `explanation` baza generuje z niego sama. Pytania z numerowanymi zdaniami mają `questionType: "statement_set"`, listę `statements` (id, text, label, isTrue, number, rationale, opcjonalnie correction), `optionStatements` (które zdania tworzą każdą opcję), `correctReason`, `takeaway`, `trap`, `pivot`. Pytania zwykłe mają analogiczne pola dla opcji: zajrzyj do JSON-a, zanim zaproponujesz zmianę.

## Źródła (pierwsze, które się wypowiada, rozstrzyga)

1. Lippincott (PL): `/home/claude/bch-audit/zrodla/lippincott/*.txt`
2. Bańkowski: `/home/claude/bch-audit/zrodla/bankowski.txt`
3. Harper (EN): `/home/claude/bch-audit/zrodla/harper.txt`
4. Skrypt katedry ŚUM: `/home/claude/bch-audit/zrodla/skrypt.txt` (gdy książki milczą)

`grep -n -i` po słowach kluczowych. Każdą decyzję opierasz na cytowalnym miejscu w źródle (plik + fragment). Wiedza ogólna tylko wtedy, gdy wszystkie źródła milczą, i wtedy to zaznaczasz.

Konwencje, których NIE zmieniasz:
- bilans ATP katedry: NADH = 3, FADH₂ = 2, 12 ATP z acetylo-CoA;
- pytania „wskaż zestaw błędnych/fałszywych” zostają w brzmieniu katedry;
- treść zdań i polecenia zmieniasz tylko przy oczywistej literówce albo uszkodzeniu; merytoryczną wadę naprawiasz kluczem albo opcjami.

## Werdykty

- `KLUCZ_OK`: solver się pomylił, klucz i wyjaśnienie są dobre. Nic nie zmieniasz.
- `KLUCZ_OK_WYJASNIENIE`: klucz dobry, ale wyjaśnienie zawiera błąd albo nieprawdziwe uzasadnienie zdania. Poprawiasz explanation_blocks.
- `ZMIEN_KLUCZ`: poprawna jest inna istniejąca opcja.
- `POPRAW_OPCJE`: żadna opcja nie jest poprawna albo dwie są poprawne; podmieniasz jedną opcję-dystraktor (najmniej przydatną) na poprawną albo psujesz drugą poprawną. Zachowaj id opcji a–e.
- `LITEROWKA`: popraw tylko pisownię w treści/opcjach.
- `DEZAKTYWUJ`: pytanie jest nienaprawialne bez przepisania od zera (uszkodzone, sprzeczne wewnętrznie). Ostateczność.

Przy każdej zmianie klucza lub opcji aktualizujesz też explanation_blocks tak, żeby był spójny: isTrue i rationale zdań, optionStatements, correctReason, takeaway/trap/pivot jeśli dotyczą zmienionego zdania. Styl wyjaśnień: polski, rzeczowy, krótkie zdania, bez emoji, bez nazwisk wykładowców i bez nazw książek w tekście dla studenta.

## Wynik

1. `/home/claude/bch-audit/adjud/<WYCINEK>.md`: dla każdego pytania: id, werdykt, 1–3 zdania uzasadnienia ze źródłem (plik + krótki fragment).
2. `/home/claude/bch-audit/adjud/<WYCINEK>.sql`: gotowe instrukcje UPDATE tylko dla pytań wymagających zmian, jedna instrukcja na pytanie, każda zakończona `;`. Ustawiaj pełne wartości (`options = '...'::jsonb`, `correct_option_id = '...'`, `explanation_blocks = '...'::jsonb` w całości, nie jsonb_set), żeby dało się je przeczytać i sprawdzić. Zawsze `where id = '...'`. Dezaktywacja: `update questions set is_active = false where id = '...';`. JSON musi być poprawny (sprawdź `python3 -c 'import json; json.loads(...)'` przed zapisem, np. budując SQL skryptem Pythona).

Na końcu zwróć krótko: liczba pytań, rozkład werdyktów.
