# Import arkuszy CEM — kolejność i co się dzieje

## Kroki

1. **Obrazki.** W Supabase → Storage → bucket `question-images` utwórz folder `cem` i wrzuć do niego całą zawartość `obrazki_cem/` (33 pliki). Nazwy plików muszą zostać bez zmian.
2. **Arkusze.** W SQL Editorze odpalaj pliki `01` → `27` po kolei, jeden na raz. Kolejność jest chronologiczna (LDEP 2008 → LDEK 2026 jesień), bo pierwsze wystąpienie pytania ustawia jego „pierwszą sesję”.
   - każdy plik to jedno wywołanie, trwa ~20–40 s
   - zwraca JSON z raportem: `nowe`, `powtorki_z_bazy_cem`, `warianty_scalone_auto`, `kandydaci_fuzzy`, `konflikty`
   - pliki są idempotentne, więc ponowne odpalenie niczego nie zdubluje
3. **Plik `28_obrazki_i_kontrola.sql`.** Odpal na końcu:
   - podpina obrazki pod pytania z banku, które ich nie miały
   - wypisuje 14 pytań, których obrazków CEM nie udostępnia (404)
   - pokazuje tabelę gotowości wszystkich sesji

Jeśli któryś plik zwróci błąd, nic z tej sesji się nie zapisze (każdy plik to jedna transakcja). Wklej mi treść błędu.

## Co robi import

- **Powtórka z banku CEM** (odcisk v3: ten sam rdzeń i te same opcje, także „1,2,5.” = „1, 2 i 5”) → podpięcie pod istniejące pytanie, klucz z arkusza przetłumaczony na litery w bazie
- **Wariant** (ten sam rdzeń, ta sama poprawna odpowiedź, ≥60% wspólnych opcji) → podpięcie automatyczne
- **Nowe pytanie** → do „Poczekalni CEM” przedmiotu, nieaktywne, `explanation_status = missing`
  - przedmiot rozpoznany po dopasowaniach na arkuszu i 7 najbliższych pytaniach z banku
  - wygładzony blokowo, bo arkusz jest ułożony blokami przedmiotów
- **Prawie-duplikat** → kolejka `cem_dedup_candidates` do decyzji „to samo / inne”
- **Statystyki CEM** (rozkład odpowiedzi, trudność, moc różnicująca, uwagi) → zapisane przy wystąpieniu, z literami przemapowanymi na pytanie w bazie
- **Klucz „X”** → pytanie unieważnione: nie liczy się do wyniku, ale zostaje na arkuszu

## Źródła

- **LDEK 2013–2015, 2021–2026:** crawler `cem_ldek_tools` (parser 0.3.0)
- **LDEP 2008–2012:** PDF-y (wersja I testu) i klucze CEM, sparsowane z układu strony
- **Obrazki LDEP:** wycięte z PDF, przypisane do pytań po pozycji na stronie
