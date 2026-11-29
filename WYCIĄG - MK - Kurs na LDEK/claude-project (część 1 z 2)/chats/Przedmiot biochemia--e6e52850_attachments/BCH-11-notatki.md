# BCH-11 — notatki poprzedniego autora (źródła i pułapki)

## Klucze pytań (pytania-lek/BCH-11.json)
- bchl-0251: test paskowy — sam prążek kontrolny C = wynik dodatni; C+T = ujemny; brak C = nieważny; odczyt po ok. 5 min, po 15 min nieważny.
- bchl-0252: metanol → kwasica metaboliczna (↓HCO₃⁻, ↓pH).
- bchl-0496: prawdziwe tylko zdania 3 i 5; zdanie o „dehydrogenazie octowej” fałszywe (zła nazwa enzymu); iloraz mleczan/pirogronian ROŚNIE (tekst musi jasno podawać kierunek).
- bchl-0955: fałszywe tylko zdanie o NADP⁺; droga ADH daje więcej ATP niż MEOS; przewlekłe picie osłabia działanie leków metabolizowanych przez P450 (indukcja); kwasica mleczanowa → ↑kwas moczowy.
- Pozostałe: bchl-0478 e, bchl-0630 d, bchl-0997 c, bchl-1125 e — sprawdź treść w pliku.

## Źródła (strony druku)
- Lippincott: s. 363–365 (ADH z cynkiem, ALDH, disulfiram, hipoglikemia poalkoholowa, ketoza alkoholowa, stłuszczenie przy ograniczonym VLDL); s. 77–78 (etanol jako inhibitor kompetycyjny ADH w zatruciu glikolem; NAD⁺ jako koenzym); s. 144 (NADH → mleczan i jabłczan, spadek substratów glukoneogenezy); s. 121 (fermentacja u drożdży, brak dekarboksylazy pirogronianowej u ludzi); s. 346 (etanol a dna); s. 413 (alkohol 7 kcal/g); s. 436–442 (MCV, folian, tiamina, Wernicke-Korsakow); s. 297 (hiperamonemia); s. 324 (etanol indukuje CYP, napad porfirii).
- Bańkowski (druk): s. 245–249 (trzy drogi utleniania: ADH, MEOS, katalaza; Km ADH ≈1 mmol/l, kinetyka rzędu zerowego; bilans 16 ATP wg konwencji 3/2; indukcja MEOS; toksyczność aldehydu octowego — zasady Schiffa; ALDH2; etanol endogenny); s. 60 i 64 (izoenzymy ADH, cynk); s. 445–447 (hipoglikemia po alkoholu na czczo); s. 367–368 (etanol zwiększa wchłanianie żelaza); s. 346–349 (niedobory B₁, B₆, folianu).
- Harper (cytuj jako wiedza ogólna lub `(s. N; Harper)`): s. 261 (hiperlaktacydemia zmniejsza wydalanie kwasu moczowego; etanol hamuje metabolizm barbituranów), s. 585 (CYP2E1 indukowany etanolem, aktywacja prokancerogenów), s. 674 (CDT — transferyna uboga w sjalan, marker przewlekłego nadużywania).
- Skrypt ŚUM rozdz. 5 (s. 54–58): wchłanianie i wydalanie, objawy i powikłania, hiperurykemia przez hiperlaktacydemię, MEOS z NADPH i O₂, ALDH2; metanol: wolniej metabolizowany przez ADH do formaldehydu i kwasu mrówkowego → kwasica (oddech Kussmaula), uszkodzenie nerwu wzrokowego i siatkówki; leczenie przez kompetycyjne hamowanie ADH: etanol, fomepizol. (Nie podawaj dawek toksycznych ani śmiertelnych.)
- Skrypt ćw. 8 (s. 180–182): oznaczanie etanolu enzymatycznie (ADH + NAD⁺, odczyt NADH przy 340 nm, wiązanie aldehydu octowego dla jednokierunkowości reakcji); paskowy test narkotykowy — interpretacja jak wyżej.
- Markery: GGTP (skrypt s. 30), wskaźnik de Ritisa AST/ALT ≥2 w alkoholowym zapaleniu wątroby, MCV >100 fl (Lippincott s. 436), CDT (Harper).

## Rozbieżności (do [!POZA] lub raportu)
- Aktywacja octanu: Bańkowski GTP→GMP+PPi, inni ATP→AMP+PPi — koszt ten sam.
- Bilans ATP etanolu: 16 (konwencja 3/2, katedra) vs ok. 13 (2,5/1,5) — nowoczesna wartość w [!POZA].

## Reguły walidatora, które gryzą
- `strony` we frontmatterze musi obejmować każde `(s. N)` (E-PAGES).
- Zakazane słowa (E-WORDS): „kluczowy”, „audyt”, „LDEW”, „zenit”, „baza pytań”; „egzamin” tylko w [!PULAPKA].
- Bez odwołań „rycina 14.4 pokazuje…” (E-SRCREF); miejsca na ryciny tylko jako <!-- RYCINA: … -->.
- Każde id pytania tylko raz; dokładnie 2 pretest, 3–5 zamykających, ≥1 „sekcja” w każdej sekcji.
