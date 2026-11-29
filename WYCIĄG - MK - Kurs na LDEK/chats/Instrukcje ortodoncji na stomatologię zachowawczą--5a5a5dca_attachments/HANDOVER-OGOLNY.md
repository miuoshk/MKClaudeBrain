# HANDOVER OGÓLNY — projekt fabryki pytań

Dokument przekazania. Opisuje **kontekst, stan i otwarte sprawy** całego
przedsięwzięcia, niezależnie od konkretnego tematu.

---

## 1. Kontekst

**Właściciel:** Miłosz — założyciel ZENIT LABS, student stomatologii (SUM
Zabrze), wcześniej PM w korpo. Komunikacja „na Ty", preferuje brutalną
szczerość, myśli schematami i ciągami przyczynowo-skutkowymi, ma ADHD —
docenia konkret i mechanizm, nie ogólniki.

**Produkt:** kursnaldek.pl — adaptacyjna platforma przygotowująca do egzaminu
LDEK (lekarsko-dentystycznego). Rozwijana odnoga: **LDEW** — kurs
nostryfikacyjny dla dentystów z zagranicy (głównie z Ukrainy).

**Rola fabryki:** produkcja bazy pytań egzaminacyjnych z podręczników. To
rdzeń wartości produktu — jakość pytań decyduje o wyniku studenta na egzaminie
państwowym.

**Skala odniesienia:** sesja letnia 2026 — 658 zarejestrowanych, 477 płacących,
4 mln odpowiedzi, skuteczność użytkowników wzrosła z ~55% do >80%.

---

## 2. Co zawiera pakiet

```
skills/
  ldek-fabryka/     produkcja pytań (SKILL.md + 9 skryptów + 3 referencje)
  ldek-eksport/     wyjście do Supabase (SKILL.md + 3 skrypty + schemat)

dokumentacja/
  MANUAL-DLA-BOTA.md      ← nowy model czyta to PIERWSZE
  MANUAL-OPERATORA.md     ← dla człowieka
  FLOW-FABRYKI.md         ← architektura, mechanika, historia bugów
  HANDOVER-OGOLNY.md      ← ten plik
  HANDOVER-ZACHOWAWCZA.md ← stan konkretnego tematu

batche/           gotowe batche (.txt) + SQL + odpowiedzi ślepych recenzji
materialy/        materiały źródłowe Z LOKALIZATORAMI (gotowe do użycia)
rejestr/          rejestr-zachowawcza.json (131 pozycji)
narzedzia/        skrypty pomocnicze poza skillami
```

---

## 3. Stan produkcji

### Stomatologia zachowawcza (LDEW) — 131 pytań w rejestrze

| Temat | Pytań | Rejestr | Baza |
|---|---|---|---|
| ZAC-01 Postępowanie lekarsko-stomatologiczne | 12 | ✅ | ⚠️ stara treść |
| ZAC-02 Ergonomia pracy | 12 | ✅ | ⚠️ stara treść |
| ZAC-03 Komputer i internet | 12 | ✅ | ⚠️ stara treść |
| ZAC-04 Materiały (tury 1,2,4,5) | 95 | ✅ | częściowo |
| ZAC-04 tura 3 (kompozyty) | 32 | ❌ | ❌ |

Szczegóły w `HANDOVER-ZACHOWAWCZA.md`.

### Ortodoncja (LDEK) — poza tym pakietem

Wcześniejsza produkcja, osobny rejestr (`rejestr-ortodoncja.json`, ~731 pozycji
w momencie ostatniej pracy). **Prawdopodobnie zawiera te same wady „odwołań do
materiału"** co zachowawcza przed naprawą — do przeskanowania narzędziem
`narzedzia/skan_meta_odwolan.py`.

---

## 4. Dwie otwarte sprawy — priorytet

### A. Tura 3 ZAC-04 nie przeszła ślepej recenzji

32 pytania o kompozytach (ID `ZAC04B3-*`). Plik przeszedł audyt (0 błędów)
i weryfikację cytatów (0 niepotwierdzonych), ale **recenzja nigdy nie wróciła**
— rozmowa przeskoczyła do naprawy innego problemu i to się zgubiło.

**Do zrobienia:** ślepa recenzja arkusza → `registry.py add`.
Pliki: `batche/zac04-batch03.txt`, `batche/zac04-batch03.sql`.

### B. ZAC-01/02/03 w bazie mają starą treść

Te trzy tematy wgrano **przed** wykryciem i naprawą problemu z odwołaniami
do materiału źródłowego. W bazie siedzą więc pytania zawierające frazy typu
„zgodnie z materiałem", „materiał wymienia".

**Do zrobienia:** uruchomić `batche/NAPRAWA-zac01.sql`, `NAPRAWA-zac02.sql`,
`NAPRAWA-zac03.sql`, `NAPRAWA-zac04-batch01.sql`.

⚠️ **Przed uruchomieniem przeczytaj sekcję 5 w `MANUAL-OPERATORA.md`** —
zwykły `to_sql.py` stworzyłby duplikaty zamiast aktualizacji. Pliki `NAPRAWA-*`
robią prawdziwy UPDATE, ale wymagają kontroli liczby wierszy przed startem.

---

## 5. Najważniejsza lekcja tego projektu

**Problem odwołań do materiału źródłowego** kosztował 67 pytań w produkcji
i pełną sesję naprawczą.

Mechanizm: pisząc pytanie z podręcznika, autor naturalnie formułuje wyjaśnienia
z perspektywy tekstu („materiał wymienia wśród zalet…"). Dla autora to brzmi
neutralnie. Dla studenta, który nigdy nie widział tego podręcznika, to
odesłanie donikąd — a pytanie ma sprawdzać wiedzę o rzeczywistości klinicznej,
nie znajomość konkretnego rozdziału.

**Wada jest niewidoczna dla ślepej recenzji**, bo pytania pozostają
rozwiązywalne. Wykrywa ją tylko dedykowana bramka w audycie.

To jest **reguła zero** w `MANUAL-DLA-BOTA.md`. Jeśli nowy bot ma zapamiętać
jedną rzecz z całego pakietu — to tę.

---

## 6. Druga lekcja: regex do wykrywania, nie do naprawiania

Próba masowej naprawy 67 pytań podmianą regexem zepsuła polszczyznę w ~40
zdaniach („Znane są wprost, że wiertarka turbinowa osiąga obroty…", osierocone
przecinki, urwane zdania). Naprawa musiała być ręczna, zdanie po zdaniu.

Po każdej naprawie tekstu obowiązkowy skan osieroconej interpunkcji i urwanych
zdań (komendy w `MANUAL-DLA-BOTA.md`, sekcja 13).

---

## 7. Trzecia lekcja: bramka jest warta tyle, ile jej lista wariantów

`SOURCE_VOICE` w pierwszej wersji miał 5 wzorców i przepuszczał najczęstszą
w praktyce formę — „zgodnie z materiałem". Po przepisaniu ma 16 rodzin
wzorców, przetestowanych na 21 przypadkach pozytywnych i 10 negatywnych.

**Przy dopisywaniu każdej reguły językowej rób test negatywny.** Bez niego
albo przepuścisz połowę przypadków, albo zablokujesz normalny żargon
dziedzinowy (tu: słowo „materiał" w znaczeniu stomatologicznym).

---

## 8. Konwencje, o których łatwo zapomnieć

- **ID w kolejnych turach:** `ZAC04-001`, potem `ZAC04B2-001`, `ZAC04B3-001`.
- **Lokalizatory wstawia się raz na temat**, nie na turę.
- **SQL uruchamiać bez RLS** w Supabase.
- **`--schema ldew`** dla tego projektu (nie `knnp`).
- **`--batch-label "e_zac_2026/1"`** — etykieta sesji.
- Opcje z listami liczb **zawsze z „i"** przed ostatnią (`1, 2 i 4`) — inaczej
  parser audytu się rozjeżdża.

---

## 9. Gdzie szukać czego

| Pytanie | Plik |
|---|---|
| Jak napisać pytanie? | `MANUAL-DLA-BOTA.md` sekcje 2–3, 8 |
| Jaka jest kolejność kroków? | `MANUAL-DLA-BOTA.md` sekcja 4 |
| Co robi konkretny skrypt? | `FLOW-FABRYKI.md` |
| Jak prowadzić ślepą recenzję? | `MANUAL-OPERATORA.md` sekcja 3 |
| Jak poprawić pytania w bazie? | `MANUAL-OPERATORA.md` sekcja 5 |
| Co jest zrobione w zachowawczej? | `HANDOVER-ZACHOWAWCZA.md` |
| Jakie błędy już popełniono? | `FLOW-FABRYKI.md` (tabela bugów) + `SKILL.md` (changelogi) |
| Pełne reguły stylu CEM | `skills/ldek-fabryka/references/styl-cem.md` |
| Katalog rodzin dystraktorów | `skills/ldek-fabryka/references/dystraktory.md` |
| Reguły audytu | `skills/ldek-fabryka/references/audyt.md` |
| Schemat bazy | `skills/ldek-eksport/references/schemat.md` |
