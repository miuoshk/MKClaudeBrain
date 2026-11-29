# WORKFLOW LEAN — batch po batchu, bez wożenia całego kontekstu

Cel: ta sama jakość pytań, 3–5× mniejszy przerób tokenów na turę.

---

## 1. Gdzie naprawdę uciekają pieniądze

Zmierzone na realnych plikach fabryki (2026-08-13):

| co model wczytuje | rozmiar | ~tokeny |
|---|---|---|
| CLAUDE.md | 5,3 KB | 1 300 |
| MANUAL-DLA-BOTA.md | 17,2 KB | 4 300 |
| SKILL.md (ldek-fabryka) | 35,1 KB | 8 800 |
| references/dystraktory.md | 13,9 KB | 3 500 |
| references/styl-cem.md | 6,1 KB | 1 500 |
| references/audyt.md | 5,3 KB | 1 300 |
| SKILL.md (ldek-eksport) | 5,6 KB | 1 400 |
| materiał zac04.txt (cały) | 116,5 KB | 38 800 |
| **razem, zanim padnie pierwsze pytanie** | | **~61 000** |

A batch `zac04-batch03.txt` to 72,5 KB, czyli **~24 000 tokenów wyjścia**.

### Zabójca: pętla poprawek

Audyt na 30-pytaniowym batchu zgłasza 15–30 błędów w pierwszym przebiegu —
to norma, tak pisze MANUAL. Jeśli po każdym przebiegu model **czyta cały plik
i przepisuje go w całości**, jedna tura wygląda tak:

| | naiwnie | lean |
|---|---|---|
| start (reguły + materiał) | 61 000 in | 22 000 in |
| pierwsze napisanie batcha | 24 000 out | 24 000 out |
| 3 pętle poprawek — wejście | 72 000 in | 1 000 in |
| 3 pętle poprawek — wyjście | 72 000 out | 6 000 out |
| **razem** | **133 k in / 96 k out** | **23 k in / 30 k out** |

**Największy pojedynczy lever to nie model i nie materiał — to przepisywanie
batcha w pętli poprawek.** Wyjście jest droższe od wejścia, a naiwna pętla
generuje go czterokrotnie.

I to działa **multiplikatywnie z wyborem modelu**. Lean workflow na Sonnecie
to nie jest wybór „taniej albo lepiej" — to obie rzeczy naraz.

---

## 2. Siedem reguł loopa

### R1. Slice materiału, nie cały plik

Turę pisze się z jednego zakresu podrozdziałów, nie z całego rozdziału.
Przed pisaniem:

```bash
sed -n '340,520p' materialy/zac04.txt > robocze/tura3-slice.txt
wc -w robocze/tura3-slice.txt      # kontrola: ~110 słów na pytanie
```

Model czyta **wyłącznie slice**. Bramki (`verify_source.py`, `coverage.py`)
dostają pełny `--source` — one parsują plik same, poza kontekstem, więc
weryfikacja cytatów nie traci ani grama dokładności.

Oszczędność na zac04: 38 800 → ~9 700 tokenów.

### R2. Karta tury zamiast trzech manuali

`CLAUDE.md` + `MANUAL-DLA-BOTA.md` + `references/` to razem ~12 000 tokenów,
z czego reguł operacyjnych jest może 15%. Reszta to uzasadnienia, historia
wpadek i lekcje — bezcenne dla człowieka, kosztowne dla modelu **w każdej turze**.

Rozwiązanie: `dokumentacja/KARTA-TURY.md`, ~800 tokenów, wyłącznie reguły
egzekwowalne podczas pisania. Manuale zostają nietknięte i czyta się je tylko
wtedy, gdy coś się psuje i trzeba zrozumieć dlaczego.

### R3. Batch pisany porcjami po 8–10 pytań

Nie 30 naraz. Powody, w kolejności ważności:

1. Poprawka dotyka porcji, nie całego pliku.
2. Audyt można puścić po każdej porcji — błędy systematyczne (np. „pozycja 3
   prawie zawsze prawdziwa") wychodzą po porcji pierwszej, a nie po trzydziestym
   pytaniu, gdy naprawa kosztuje 30× więcej.
3. Jakość nie zjeżdża pod koniec batcha. Model pisze 8 pytań tak samo dobrze
   jak pierwsze 8; przy trzydziestce z rzędu — niekoniecznie.

Zapis przyrostowy: porcja 1 do pliku, porcja 2 dopisana na koniec, i tak dalej.

### R4. Poprawki przez Edit, nigdy przez przepisanie pliku

To jest ta reguła, która daje największą oszczędność.

Audyt wypluwa raport w formacie `ID — [BŁĄD] opis`. To kilkanaście linii,
~300 tokenów. Model **nie czyta batcha** — czyta raport, po czym robi
punktowy `Edit` na każdym zgłoszonym bloku: stary fragment → nowy fragment.
Osiem poprawek to ~2 000 tokenów wyjścia zamiast 24 000.

Twarda zasada: **jeśli model chce przepisać cały plik batcha, coś jest nie tak.**
Przepisanie w całości jest uzasadnione tylko przy przebudowie kombinacji T-ZEST,
i wtedy dotyczy jednego bloku, nie pliku.

### R5. Bramki nie kosztują kontekstu — pilnuj, żeby tak zostało

`audit_batch.py`, `verify_source.py`, `validate.py`, `to_sql.py`,
`registry.py` czytają pliki **same**. Do kontekstu wraca tylko podsumowanie.
Tura z dziesięcioma przebiegami bramek kosztuje mniej niż jedno wczytanie
batcha Readem.

Czego nie robić: `Read` na pliku batcha „żeby zobaczyć, co tam jest".
Jak trzeba zajrzeć w konkretne pytanie — `grep -A 30 "ID: ZAC04B3-017"`.

### R6. Jedna sesja = jedna tura

W obrębie sesji kontekst siedzi w cache'u (TTL 1 h), więc dziesiąty przebieg
audytu jest niemal darmowy. Rozbicie tury na pięć sesji = pięciokrotny narzut
startowy: karta, slice, plan, kombinacje T-ZEST — wszystko od nowa.

Odwrotnie też: **nie ciągnij dwóch tur w jednej sesji.** Kontekst tury pierwszej
wisi i jest doliczany do każdego wywołania w turze drugiej.

### R7. Handover jednolinijkowy, nie re-lektura historii

Po zamknięciu tury: jeden wpis do `dokumentacja/DZIENNIK.md` — data, temat,
zakres linii, liczba pytań, wynik ślepej recenzji, stan rejestru. Cztery linie.

Następna sesja czyta **dziennik**, nie pięć handoverów. Historia zostaje
dostępna, ale przestaje być opłacana co turę.

---

## 3. Podział modeli

| krok | model | dlaczego |
|---|---|---|
| lokalizatory, podział na tury, slice | tańszy | mechanika, zero osądu |
| plan + kombinacje T-ZEST | dowolny | skrypt jest deterministyczny |
| **pisanie batcha** | tańszy, ale mierzony | tu powstaje merytoryka — patrz §4 |
| pętla audytu i poprawek | tańszy | naprawa wg raportu, wąskie zadanie |
| **ślepa recenzja (solver)** | **celowo tańszy** | ma udawać zdającego, nie eksperta |
| diagnoza błędu po 2 nieudanych poprawkach | mocniejszy | eskalacja, nie domyślny tryb |
| rozstrzyganie zastrzeżeń solvera | mocniejszy | jedyne miejsce, gdzie mylny osąd wchodzi do bazy |

Solver **musi** być słabszy — model zbyt mocny naprawia wadliwe pytanie
we własnej głowie, odpowiada poprawnie i przepuszcza bubla. Bariera działa
lepiej, gdy nie jest nadinteligentna.

Eskalacja do mocniejszego modelu jest **wyjątkiem wyzwalanym zdarzeniem**
(dwie nieudane poprawki, zastrzeżenie solvera), nie ustawieniem domyślnym.

---

## 4. Bramka, bez której to nie zadziała

Cztery reguły psuły batche najczęściej. Trzy łapie `audit_batch.py`. Czwarta —
**dystraktor będący podzbiorem klucza** — ma w `CLAUDE.md` dopisek
*„audyt tego nie wykrywa"*.

Ale przy progach liczbowych to nie jest kwestia osądu klinicznego, tylko
relacji porządku: klucz „poniżej 90°" + dystraktor „poniżej 45°" = każda
wartość spełniająca drugi warunek spełnia też pierwszy. Da się to sparsować:
operator (`poniżej`, `powyżej`, `co najmniej`, `do`, `ponad`) + wartość +
jednostka, a potem sprawdzić zawieranie się przedziałów.

To domyka jedyną klasę błędów, w której tańszy model jest realnie słabszy —
i dopiero z nią zejście na tańszy model przestaje być kompromisem jakościowym.

**Warunek konieczny: test negatywny.** Lista przypadków, które nie mogą się
zapalić — zakresy fizjologiczne (`37–40 °C`), wartości równe progowi, progi
dotyczące różnych wielkości (`poniżej 90 °` vs `poniżej 90 s`), opcje
z przedziałem obustronnym. Bez tego reguła zablokuje normalny żargon i będzie
gorsza niż jej brak.

---

## 5. Prompt otwierający turę

Zastępuje ~40-linijkowy blok z `PROMPTY.md`:

```
Tura N, TEMAT, linie A–B, X pytań.
Karta: dokumentacja/KARTA-TURY.md. Slice: robocze/turaN-slice.txt.
Skille ldek-fabryka i ldek-eksport — używaj bin/, nie pisz zamienników.
Piszesz porcjami po 8. Poprawki tylko Editem, nie przepisuj pliku.
Do rejestru nie dopisujesz — czekamy na ślepą recenzję.
```

Manuale są w folderze i sięgasz po nie, gdy coś się psuje. Nie co turę.

---

## 6. Czego ten workflow NIE zmienia

Kolejność 17 kroków z MANUAL-a zostaje bez zmian — łącznie z krokiem 9
(powtórny audyt po permutacji) i 15 (STOP przed rejestrem). Optymalizujemy
**sposób przewożenia kontekstu**, nie bramki. Żadna kontrola nie znika.

---

## 7. Kolejność wdrożenia

1. Podłączyć folder na dysku — bez tego każda sesja płaci za upload i rozpakowanie.
2. Napisać `KARTA-TURY.md` (destylat reguł, ~800 tok).
3. Dopisać bramkę podzbiorową do `audit_batch.py` **z testem negatywnym**.
4. Pierwsza tura na nowym loopie tańszym modelem, z pomiarem:
   przebiegi audytu do zera, niepotwierdzone cytaty, % zgodności recenzji.
5. Porównać z historycznym punktem odniesienia (ZAC-04: 75% uzysku)
   i dopiero wtedy zdecydować, czy tańszy model zostaje na stałe.

Punkty 2 i 3 to jednorazowa robota. Zwracają się na pierwszej turze.
