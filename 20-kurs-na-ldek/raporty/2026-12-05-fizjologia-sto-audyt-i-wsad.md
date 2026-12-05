# Fizjologia STO: audyt bazy wobec folderu Darka i wsad braków (04–05.12.2026)

Zlecenie Darka: porównać pytania stomatologii (PHYS-*, praca Miłosza) z uporządkowanym folderem `Fizjologia (STO)` (Egzaminy 18, Zbiorcze 41, Rozboje 1, Małe teorie 2; Inne tylko do kluczy), dorobić braki jak na LEK, kanon Górski + Traczyk (nie Konturek), UFO 3.0.

## Decyzje Darka (04.12.2026)
- Dopisujemy do PHYS-* (postęp studentów zostaje), nie budujemy od nowa.
- 9 osobnych bloków P/F zamiast 5 łączonych.
- Folder Inne pomijamy (tylko do kluczy).
- Nowe pytania od razu aktywne po pełnym audycie.

## Stan przed
- P/F: 386 (`physio-kol-001…386`, jedna paczka FIZJO-KOL-2024-25, bez lat), 5 bloków łączonych `fizjologia-stoma-k1…k5`.
- Egzamin PHYS-S1…S9 ok. 780 (głównie jeden rocznik), CX 402 aktywne. Brak MCQ `-m1`.

## Jak
1. Ekstrakcja 59 plików (16 agentów; tekst z oznaczeniami zaznaczeń z PDF: podświetlenia, pogrubienia, kolory + rendery skanów): 2144 pozycje (P/F 657, SBA 899, fragmenty 588).
2. Zrzut bazy PHYS-* (md5 zgodne) i dopasowanie: P/F zdanie po zdaniu (474 pokryte, 183 brakujące → 175 grup), SBA klastrowanie między latami (1487 → 1124 klastry; 129 pokrytych).
3. Pisanie (75 paczek): `briefs` w sesji — kanon Traczyk (`[TRACZYK s.N]`) i Górski (`[GORSKI s.N]`, OCR), klucz zawsze z książki, cytaty dosłowne, bramki: verify_quotes, check_sba/check_pf, ufo3_build + ufo3_audit 0 FAIL.
4. Ślepa recenzja 100% (24 recenzentów bez klucza): rozjazd SBA 0,4%, P/F 0,5% stwierdzeń; 211 flag → korekta (12 agentów): 4 zmiany prawdziwości podpunktów P/F, ok. 60 poprawek brzmienia usuwających drugą obronną odpowiedź.
5. Wgranie przez agentów-loaderów (execute_sql, pliki ≤ 24 KB), weryfikacja md5 per temat (treść, opcje, bloki) — zgodne; 1 literówka loadera i 54 wycieki notatek „uwaga: Pułapka pominięta…” do komentarzy dystraktorów wykryte i poprawione UPDATE-em, ponownie zweryfikowane.

## Wynik na produkcji (05.12.2026, aktywne)
- **559 nowych SBA** `physio-exam-608…1155` (PHYS-S1…S9) i `physio-cx-366…376` (PHYS-CX), batch `FIZSTO-2026-12`, `source=uczelnia`, UFO 3.0.
- **148 nowych zestawów P/F** `physio-kol-387…534` (PHYS-SEM-S1…S9), batch `FIZSTO-KOL-2026-12`.
- **523 MCQ `-m1`**: 376 do zestawów Miłosza + 147 do nowych (`physio-kol-NNN-m1`, PHYS-Sx), batch `FIZSTO-M1-2026-12`.
- **2035 wystąpień** `question_occurrences` (batch_label = nazwa pliku z folderu, np. `FIZSTO-e2025-1`; serie `FIZSTO-k<n>-<slug>`, `FIZSTO-egzamin`, `FIZSTO-rozboje`, `FIZSTO-male_teorie`; 1212 na istniejące pytania).
- **9 bloków** `fizjologia-sto-k1…k9` („Blok N: …”, topic_ids = PHYS-SEM-Sx, serie nowa + stara FIZJO-STOMA-K*, obie w restricted_series); stare `fizjologia-stoma-k1…k5` `is_active=false` (nie usunięte). Każdy blok obejmuje 100% P/F swojego tematu.
- `question_count` PHYS-* zaktualizowane: S1 195, S2 246, S3 218, S4 135, S5 104, S6 192, S7 161, S8 293, S9 306, CX 413; SEM 66/79/46/26/44/54/66/84/60.
- Odrzucone: 101 klastrów SBA (szczątki bez trzonu/odpowiedzi, fakty spoza kanonu), 6 grup P/F; 318 klastrów SBA i 21 grup P/F = duplikaty istniejących pytań (tylko wystąpienia).

## Do decyzji (nic nie zmienione w istniejących pytaniach)
Lista: `raporty/2026-12-05-fizjologia-sto-decyzje.md` — 39 istniejących pytań (59 pozycji): 24 z arbitrażu rozbieżności kluczy (zaznaczenia w plikach Darka vs baza; m.in. kol-086 M1/M4/M5 i M2/M3, kol-001c, kol-215c, kol-373b, kol-374e, 4 vs 5 smaków), 33 flagi pisarzy MCQ (np. „insuliny” zamiast „inuliny” w kol-231/237, pęczek Hisa 2,5–4 m/s w kol-166/167, Krause/Ruffini kol-114), exam-244 (karbaminohemoglobina 6% Traczyk vs 23% Górski), exam-107 i klasyfikacja ciśnienia ESC 2024, exam-537 (faza 1: Cl⁻ wg książek vs K⁺), exam-227 (16 vs 20 Hz).

## Otwarte
- Karta „Doczytaj w podręczniku” (`question_concepts`) i hasła dla nowych pytań — nie podpięte.
- Nowe pytania z `wiedza-ogólna` w PROJEKT (fakty spoza Traczyka/Górskiego) — warto przejrzeć klinicznie; lista w plikach roboczych sesji.
- Folder Inne nie użyty do pisania (zgodnie z decyzją).
