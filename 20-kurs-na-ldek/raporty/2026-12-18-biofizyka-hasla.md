# Biofizyka: hasła z fabryki (17–18.12.2026)

Konto: Darek / Claude Code (Opus 5.5 pisze, Sonnet recenzuje). Gałąź `biofizyka/hasla` (KursNaLDEK), ostatni commit 7aa1f8cd.

## Wynik
- 634 hasła `bfz-*` w 14 tematach (C1–C4, S1–S3, W1, W3, W4, W5, PET, CSM, TERMO), 887 kart `biof-<t>-kNNN`. Wszystkie hasła napisane (Opus), zrecenzowane niezależnie (Sonnet), zatwierdzone w fabryce 18.12.
- Audyty pokrycia (brief 4): S1, S2, S3, C1, C2, C3, C4, PET, W4, W5 – braki dopisane. W1, W3, CSM, TERMO bez audytu (oszczędność limitu).
- Bramki: `fabryka.py waliduj` 0 błędów we wszystkich tematach; `hasla:check` 0 błędów w biofizyce (immunologia z main ma ~540 błędów odwołań do rycin – poza zakresem); walidator rozdziałów ✔ 14/14; testy scripts/hasla, scripts/farma, lib/content: 63 pass.
- Rozdziały: atrybuty `hasla=` w sekcjach (przypisanie skryptem: nazwa + aliasy + słownictwo), poprawki merytoryczne po recenzjach (W3 znak f_d i Tyndall, W4 Z_eff i film, PET TOF/HMPAO/3D, TERMO Ca/Na i ciśnienia filtracyjne, S2 przypis Tyndalla, S3 tab. 7.2). Solver bez ponownego uruchomienia (zmiany to noty; usunięte zdanie o podwzgórzu nie dotyczy pytań odłożonych).

## Poprawki kodu (w PR)
- `scripts/hasla/lib/entrySchema.ts` i `scripts/farma/lib/subjectCards.ts`: regex tematu/bloku → wspólny `TOPIC_CODE_RE` z `lib/content/topicCode.ts` (stary wzorzec odrzucał BIOF-C1, BIOF-TERMO itd.).
- Lekcja: przy nowym formacie kodu tematu sprawdzić wszystkie kopie regexu (`grep -rn 'S\\d{1,2}|CX'`).

## Reguły treści, które wyszły w praniu
- Hasło nie może odwoływać się do numerów rycin i tabel cudzej książki w części publicznej (`hasla:check`) – fabryka.py tego nie sprawdza; skrypt `/home/claude/bf/fix_refs.py` zamienia je na „rycina u Kubisza” albo usuwa nawiasy z samymi odwołaniami.
- Mini-karta wymaga punktu listy ≤160 znaków (sekcja `## Najważniejsze`).
- Aliasy: bez jednoznakowych symboli (ε, τ, μ, R, T), bez nazw innych pojęć i urządzeń.
- Kolizja id: `bfz-glebokosc-wnikania` (S2, światło) ≠ wchłonięte hasło S3 o ultradźwiękach – `zastepuje` usunięte z `bfz-warstwa-polowiaca-usg`.

## Import na prod
SQL zbudowany oficjalnym kodem importu na atrapie klienta (`/home/claude/bf/import/hasla.ts`, `mockAdmin.ts`): karty (farma_import_apply bez dezaktywacji obcych kart), hasła (entries_import_apply), indeks kart i wyszukiwania (update z podzapytaniami po slug), publikacja (reviewed → published); potem rozdziały (chapters_import_apply) z concept_ids. Uruchamiane w edytorze SQL przez przeglądarkę Darka.

## Decyzje podjęte samodzielnie (zlecenie Darka 18.12)
- s2-159 (zakaz dopełniania mankietu): klucz zostaje (zgodny z dobrą praktyką i odstępem 1–2 min z wytycznych), hasło ma ramkę POZA, że wytyczne mówią tylko o odczekaniu; pytania nie zmieniano.
- w1-318: wyjaśnienie spójne (n−1 opisane), bez zmian.
- Wypełnienia metalowe w polu EM (Kubisz s. 248, poza zakresem tematów): na później, osobne hasło przy rozbudowie.
- Ryc. 13.5 Kubisza (zamienione podpisy FSWT/RSWT): nie używana w rozdziałach; opis w uwagach hasła litotrypsji.
- Sekcja 11.6 (plazmonika) i MTF/NPS/DQE: poza hasłami (decyzje 5 i 13 scalenia).
- Z_eff w W4: zostaje 13,8/7,4 (Kubisz s. 301, ten fragment), nota o 12/7 z innego miejsca Kubisza.
