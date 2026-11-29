# Pakiet dla Darka — produkcja pytań Kurs na LDEK

Stan na 21.10.2026. Wszystko tu to najnowsze wersje z projektu: **standard UFO 3.0.2**, **fabryka pytań v4** i **eksport v2**.

## TL;DR — co robisz

- Bierzesz materiał źródłowy (PDF/skrypt katedry → tekst z `[s.N]`).
- W Claude z wgranym skillem `ldek-fabryka` produkujesz batch pytań w formacie `.txt` z polami UFO 3.0.
- Puszczasz bramki (skrypty), robisz ślepą recenzję w osobnym oknie.
- Oddajesz Miłoszowi paczkę: `batch.txt` + `out/batch.full.jsonl` + raport audytu + wynik ślepej recenzji.
- **Do bazy nic nie wgrywasz sam.** SQL i wsad do Supabase robi Miłosz (skill `ldek-eksport`).

## Co jest w paczce

| Plik / folder | Do czego |
|---|---|
| `00-START-TUTAJ.md` | ten plik |
| `01-STANDARD-UFO-3.0.md` | standard wyjaśnień — przeczytaj sekcje 1, 3, 6, 7, 9.4, 11 przed pierwszym pytaniem |
| `skille/ldek-fabryka.zip` | skill do wgrania w Claude — generowanie pytań (v4, pisze od razu w UFO 3.0) |
| `skille/ldek-eksport.zip` | skill eksportu do SQL — potrzebny tylko, jeśli chcesz sam sprawdzić batch technicznie (`validate.py`) |
| `skille/ldek-fabryka/`, `skille/ldek-eksport/` | to samo rozpakowane, do podejrzenia |
| `prompty/PISARZ-NOWE-PYTANIA.md` | prompt do pisania pól UFO, gdyby skill ich nie dopisał |
| `prompty/RECENZJA-SLEPA.md` | prompt do ślepej recenzji w osobnym oknie |
| `prompty/KARTA-KOREKTORA-UTWARDZANIE.md` | checklista 8 punktów do czytania gotowych wyjaśnień ze źródłem obok (ścieżki w niej są z protetyki — checklista jest uniwersalna) |
| `wzorce/poprawki-chs-ufo3.txt` | 3 wzorcowe pytania: winieta, pamięciowe, zestaw stwierdzeń. Wzór dla **pól UFO** — ich PROJEKT jest skrócony (przepisane z bazy, bez cytatów `dowód:` / `fałsz:`), więc `audit_batch.py` zgłosi na nich brak cytatów. Twój batch ma mieć PROJEKT pełny, jak w przykładzie w SKILL.md |

## Instalacja (raz)

1. Wgraj oba pliki `.zip` z folderu `skille/` jako własne skille w ustawieniach Claude.
2. Jeśli masz już starą fabrykę (bez UFO) — podmień ją, nie trzymaj dwóch.
3. Sprawdź, czy działa: w nowym czacie wgraj `wzorce/poprawki-chs-ufo3.txt` i poproś Claude o `ufo3_build.py build` + `ufo3_audit.py` na tym pliku. Ma wyjść **3 pozycje · 0 FAIL · 0 WARN**.

## Przepływ batcha — krok po kroku

1. **Materiał.** PDF → tekst (`pdftotext -layout`), znaczniki stron `[s.N]`, nagłówki z kropką (`1.4.1. Tytuł`), listy w treści jako `1)`, nie `1.` → `prep_source.py` musi być na zielono.
2. **Ustal z Miłoszem:** przedmiot, `TEMAT` (topic_id, np. `CHS-10`), ile pytań. `topic_id` nie zgadujesz.
3. **Pilotaż 5 pytań** z nowego materiału → pokaż Miłoszowi → dopiero potem pełny batch (20–30).
4. Fabryka sama prowadzi: plan losowany (`plan_batch.py`) → dystraktory → trzon i opcje → `apply_plan.py` (litery ostateczne) → pola UFO → `verify_source.py` → `audit_batch.py` → `ufo3_build.py` + `ufo3_audit.py`.
5. **Cel na oddanie:** `ufo3_audit.py` → **0 FAIL**, WARN najwyżej w 15% pytań (każdy zostawiony WARN uzasadniony w PROJEKT: `uwaga: E05 — …`). `verify_source.py` → 0 niepotwierdzonych cytatów.
6. **Ślepa recenzja** w osobnym oknie (`prompty/RECENZJA-SLEPA.md`). Okno recenzenta nie widzi kluczy ani PROJEKT. Każda rozbieżność = błąd klucza albo pytanie dwuznaczne → poprawiasz z materiałem w ręku.
7. **Twoja kontrola merytoryczna:** przejdź checklistę z `KARTA-KOREKTORA-UTWARDZANIE.md` (siła twierdzeń, liczby, komentarze do opcji, PIVOT). Fabryka daje szkic strukturalnie poprawny, nie zwalidowany.
8. **Oddajesz:** `batch.txt`, `out/batch.full.jsonl`, `out/batch.audyt.md`, odpowiedzi ślepej recenzji z rozstrzygnięciami, plik materiału źródłowego, którego użyłeś.

## 12 rzeczy, które psują batch najczęściej

- Klucz **nigdy** nie jest najdłuższą opcją.
- Zero odwołań do źródła w pytaniu i wyjaśnieniu („zgodnie z materiałem”, „podręcznik podaje”) — piszesz z pozycji wiedzy klinicznej.
- Zero liter opcji w wyjaśnieniach („odpowiedź B”) — opcje są tasowane.
- Kombinacje w pytaniach zestawieniowych **tylko** z `zest_builder.py`, nigdy ręcznie.
- W zestawach najpierw ustalasz prawda/fałsz każdego stwierdzenia wobec źródła, dopiero potem maskę.
- Każda fałszywa pozycja ma cytat w wierszu `fałsz:` — jak nie umiesz jej obalić cytatem, to ona jest prawdziwa.
- Cytat w `dowód:` przepisany **dosłownie**, z literówkami źródła, bez dopisków.
- Siła twierdzenia = siła źródła: „zwykle” nie staje się „zawsze”.
- PIVOT najpierw: najsilniejszy dystraktor, a akapit 1 Wyjaśnienia go odcina.
- Pułapka tylko, gdy jest uczciwa (ok. 60% pytań) — wymuszona jest gorsza niż żadna.
- Zero form „-łeś/-łaś”, zero trybu rozkazującego w komentarzach, zero prostego cudzysłowu `"` (tylko „ ”).
- „Wszystkie wymienione”, nigdy „wszystkie powyższe”.

## Pytania z banku uczelni

Jeśli dostaniesz pytania katedry (`source='uczelnia'`), **treści pytań, opcji i kluczy nie ruszasz** — studenci mają się uczyć sformułowań katedry. Poprawiasz wyłącznie wyjaśnienia. Gdy klucz jest nieaktualny, poprawia się pytanie tak, żeby było prawdziwe dziś — bez formułek typu „klucz mówi X, ale obecnie Y”. Takie przypadki zgłaszasz Miłoszowi.

## Znane braki

- SKILL fabryki odsyła do `HANDOVER-ortodoncja.md` (skrypt przeliczania mutacji i solver saturacji) oraz `fix_meta.py` i `make_update_sql.py` — nie ma ich w paczce. Przy normalnym batchu nie są potrzebne; gdy pętla naprawcza zestawów się zapętli, pisz do Miłosza.
- `ldek-eksport` i SQL są w paczce dla kompletności. Dostęp do bazy ma tylko Miłosz.
