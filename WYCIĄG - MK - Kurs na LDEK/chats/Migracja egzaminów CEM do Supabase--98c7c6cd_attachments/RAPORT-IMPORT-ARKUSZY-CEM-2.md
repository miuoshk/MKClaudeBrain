# Import arkuszy CEM: stan po imporcie (2026-11-06)

## Liczby
- 27 arkuszy po 200 pytań (LDEP 2008 jesień → LDEK 2026 jesień) = 5400 wystąpień z numerem; wszystkie sesje `is_published = false`
- dodatkowo ~850 starych adnotacji bez numeru (2017–2020, 2023-s3 itd.) — widok je chowa, gdy sesja ma pełny arkusz
- statystyki CEM (rozkład %, rpbi, trudność, moc różnicująca) ma 3558 z 3600 wystąpień LDEK; LDEP nie ma statystyk (PDF-y ich nie dają)
- 3298 nowych pytań: nieaktywne, w poczekalniach `INBOX--…`, `explanation_status = missing`
- 282 kandydatów do decyzji „to samo / inne” w `cem_dedup_candidates` (111 z podobieństwem ≥ 0,9)
- 33 obrazki w `question-images/cem/`

## Kolejka UFO (nowe pytania wg przedmiotu)
| Przedmiot | Nowe |
|---|---|
| Stomatologia zachowawcza (+ endo) | 885 (+1) |
| Stomatologia dziecięca | 461 |
| Chirurgia stomatologiczna | 451 |
| Protetyka | 447 |
| Ortodoncja | 306 |
| Bioetyka i prawo medyczne | 159 |
| Medycyna ratunkowa | 140 |
| Orzecznictwo | 133 |
| Choroby błony śluzowej | 125 |
| Periodontologia | 112 |
| Zdrowie publiczne | 78 |

Uwaga: ZAC i END na arkuszu to jeden blok (1–46), więc endodoncja wylądowała w zachowawczej. Rozdział przy UFO.

## Poprawka po imporcie
- pytania „wskaż kolejność” (opcje typu `3,2,1,5,4`) były sklejane, bo kanon sortował cyfry → teraz zachowuje kolejność; 3 klucze przestawione na właściwe (pro-26-086, mra-03-026 ×2)
- 10 pytań LDEP źle sparsowanych z PDF (skróty bakterii, ucięte opcje, tekst instrukcji w opcji) — treść podmieniona
- `cem-p10s1-100` (płynotok, Le Fort) przywrócone do chirurgii

## Klucze do przejrzenia przez redakcję (48 pytań, 66 wystąpień)
Klucz CEM z arkusza ≠ klucz w naszym banku. Tryb egzaminu liczy wynik **wg klucza CEM z danego arkusza**, a wyjaśnienie z banku opisuje **nasz** klucz, więc student zobaczy sprzeczność. Każde trzeba rozstrzygnąć.

### A. Prawdopodobnie błąd w naszym banku (CEM ≥ 55% trafień, nasz klucz mało wybierany) — 21
| ID | Sesje | CEM | nasz | % CEM | % nasz |
|---|---|---|---|---|---|
| chs-05-207 | 2022-s1, 2026-s1, 2026-s2 | b | e | 98,8 | 1,5 |
| chs-05-228 | 2022-s2 | d | b | 93,4 | 2,2 |
| chs-04-193 | 2021-s1, 2021-s2 | e | d | 93,3 | 6,3 |
| zac-17-17-232 | 2021-s2 … 2026-s2 (6×) | b | c | 91,0 | 21,6 |
| slu-05-019 | 2023-s1 | c | d | 89,6 | 4,6 |
| chs-05-243 | 2023-s1 | c | e | 85,4 | 8,7 |
| mra-04-023 | 2023-s2, 2026-s1 | e | b | 84,9 | 28,6 |
| slu-08-059 | 2025-s1 | a | b | 81,3 | 10,1 |
| chs-12-157 | 2021-s1, 2021-s2, 2025-s1, 2026-s2 | b | a | 81,1 | 15,1 |
| ort-03-213 | 2023-s1, 2023-s2, 2024-s2, 2026-s1 | e | c | 80,9 | 60,2 |
| zac-14-14-218 | 2024-s1 | a | b | 73,5 | 16,5 |
| chs-11-034 | 2025-s1 | b | d | 72,2 | 14,9 |
| chs-12-265 | 2024-s2 | e | c | 71,5 | 10,9 |
| chs-09-216 | 2022-s2 | c | e | 70,2 | 9,8 |
| chs-10-050 | 2024-s2 | d | c | 66,1 | 12,1 |
| pro-13-029 | 2021-s1, 2021-s2 | c | a | 65,4 | 19,0 |
| pro-12-041 | 2024-s2 | c | a | 63,2 | 7,7 |
| chs-04-221 | 2024-s2 | c | d | 61,7 | 12,4 |
| chs-05-257 | 2025-s1 | d | c | 59,8 | 21,1 |
| chs-05-208 | 2026-s1 | a | e | 59,6 | 18,2 |
| chs-12-212 | 2022-s2 | d | c | 57,3 | 10,3 |

### B. Niejasne (oba klucze słabo wybierane albo podobnie) — 12
chs-04-209 (CEM b / nasz d), ped-13-134 (a/c), ped-06-109 (a/d), zac-04-242 (d/b), chs-12-219 (e/b), chs-04-206 (c/e), ort-05-078 (e/a), ort-08-104 (b/c), pro-03-056 (b/a), chs-07-127 (a/c), chs-12-220 (a/e), cem-p10s1-119 (LDEP 2010-s1 e, LDEP 2011-s2 b — CEM sam niespójny)

### C. Zdający wybierali nasz klucz, CEM ma inny (zmiana klucza po odwołaniach / pytanie de facto unieważnione) — 15
pro-20-036 (CEM a / nasz c, nasz 74,6%), ped-14-052 (c/d), pro-11-066 (c/a), chs-12-221 (b/c, moc różn. 0), chs-12-217 (c/d), end-21-013 (d/a), ped-07-123 (a/b), slu-08-044 (d/b), zac-04-234 (c/e, moc różn. 0), zac-16-16-141 (c/d), chs-12-206 (c/a), chs-12-273 (b/c, nasz 83%), chs-12-214 (b/d), cem-d21s2-056 (2021-s2 b, 2023-s1 d — CEM niespójny), ped-07-113 (b/e, trudność i moc różn. = 0 → najpewniej unieważnione; do oznaczenia jako `is_voided`)

## Co dalej
1. Redakcja: A → poprawić klucz + wyjaśnienie w banku; C → zostawić nasz, w UFO dopisać „klucz CEM w sesji X: …”; ewentualnie oznaczyć jako unieważnione
2. Dedup: 282 kandydatów (`cem_resolve_dedup`)
3. UFO dla 3298 nowych → przeniesienie z poczekalni do tematów (`cem_classify_question`) → aktywacja
4. Publikacja sesji (`cem_set_session_published`), gdy `cem_session_readiness` pokaże komplet
