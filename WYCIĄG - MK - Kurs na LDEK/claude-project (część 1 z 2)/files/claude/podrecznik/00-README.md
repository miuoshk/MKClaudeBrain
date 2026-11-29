# Paczka wdrożeniowa: moduł Podręcznik (Kurs na LDEK)

Przygotowana 15.11.2026 na podstawie repo `kursnaldek` @ `617b892`, bazy produkcyjnej (tylko odczyt), audytu 38 wykładów i dokumentacji Next 16.4.5 (`node_modules/next/dist/docs`).

## Co jest w paczce

| Plik | Do czego |
|---|---|
| `00-README.md` | ten plik: kolejność, architektura, decyzje |
| `01-KONTRAKT-ZENIT-MD-v2.md` | format rozdziału, dyrektywy, ryciny, bramki, payload importu, rozdział wzorcowy, mapowanie slajdów |
| `02-PROMPTY-CURSOR-E0-E1.md` | prompty do Cursora: porządki i wersja 1 (wyszukiwarka, karta, porównania) |
| `03-PROMPTY-CURSOR-E2-E4.md` | prompty: czytnik, ryciny, pętla z testami, narzędzia, asystent, audio, offline |
| `04-FABRYKA-TRESCI.md` | jak napełniamy podręcznik: kolejność, instrukcje dla agentów, ryciny, 4 części spoza kursu |
| `migracje/2026-11-16-podrecznik-e0.sql` (+down) | naprawa record_concept_attempt, hasła jako transfer |
| `migracje/2026-11-17-podrecznik.sql` (+down) | cały schemat podręcznika i RPC |
| `migracje/2027-01-xx-podrecznik-fiszki-wlasne.sql` (+down) | fiszki z zaznaczenia (E3) |
| `migracje/2026-12-xx-podrecznik-embeddings.sql` (+down) | pgvector dla „Zapytaj podręcznik” (E4) |
| `test/mock_schema.sql`, `test/test_rpc.sql` | lokalny test migracji (Postgres 16) |
| `ryciny/` | wytyczne dla GPT, instrukcja projektu ChatGPT, 2 809 zamówień z gotowymi promptami (8 plików wg przedmiotów), tracker CSV, plik JSONL dla API |
| `START-NOWY-CZAT.md` | instrukcja do wklejenia na początku nowej rozmowy z Claude |

**Stan testów migracji:** na lokalnym Postgresie 16 z repliką tabel produkcji przechodzi pełny cykl up → testy RPC (wyszukiwanie: alias, prefiks, literówka, pełny tekst, zakres przedmiotu, wstrzyknięcie znaków; import rozdziału, ponowny import ze znikającą sekcją i przekierowaniem; pytanie → sekcja; opanowanie sekcji; RLS zakreśleń i zgłoszeń; brak dostępu dla `authenticated` do RPC i tabel treści) → down → ponowny up. Migracja embeddings nie była testowana lokalnie (brak pgvector w środowisku testowym).

## Kolejność wdrożenia

```
E0  porządki (2–3 dni)
    E0.1 docs Next 16 + staging → E0.2 edytor pytań → E0.3 migracja e0 + importer → E0.4 granice → E0.5 treść do repo
E1  wersja 1 (ok. 11 dni)
    E1.1 migracja → E1.2 rdzenie → E1.3 importer v2 → E1.4 parser → E1.5 search core → E1.6 UI → E1.7 rollout 10%
E2  czytnik (ok. 15 dni)
    E2.1 renderer → E2.2 kompilator → E2.3 walidator/import → E2.4 czytnik → E2.5 rycina → E2.6 mapa → E2.7 redakcja
E3  pętla i narzędzia (ok. 12 dni)
    E3.1 UFO → § · E3.2 plan dnia · E3.3 zakreślenia/fiszki · E3.4 algorytmy/kalkulatory · E3.5 Etykieciarka · E3.6 pomiar
E4  asystent, audio, offline, diagnostyka (ok. 18 dni)
```

Tor treści (04-FABRYKA-TRESCI) rusza równolegle od E0.5: kompilator z E2.2 jest potrzebny do szkiców, ale redakcja może zacząć na plikach generowanych tymczasowym skryptem albo ręcznie od 4 części spoza kursu (pisane od zera).

**Co uruchamiasz Ty, nie Cursor:** każda migracja na produkcji (po stagingu), zmiana `rollout_percent`, akceptacja rozdziałów, wybór dostawcy TTS, rozstrzyganie pytań spornych.

## Architektura (skrót)

- **Rozdział = wiersz `notes` z `kind='chapter'`**, 1:1 z tematem (`topic_id`), format `zenit-md-2`. Postęp w `note_progress`. Sekcje w `chapter_sections` z listą pojęć (`concept_ids`), co daje most pytanie → pojęcie → § bez ręcznego linkowania pytań.
- **Wyszukiwanie** = jedno RPC `podrecznik_search` (alias → prefiks → trigram → pełny tekst na rdzeniach) + ranking (częstość, CEM, słabe miejsce). Parser intencji w TS. Karta odpowiedzi prekompilowana w imporcie (`concept_entries.card`). Route Handler GET z debounce po stronie klienta. Cel p95 ≤ 150 ms.
- **Cache:** model bez `cacheComponents` (zgodny z repo): `unstable_cache` z tagami `chapter:<id>`, `entry:<subject>:<slug>`, `scope:<user>`; unieważnianie `revalidateTag(tag, "max")` z Route Handlera admina. Personalizacja zawsze poza cache, w `<Suspense>`.
- **Odczyt treści** tylko przez service role po `assertSubjectAccess` (jak hasła i notatki). Dane użytkownika (`user_highlights`, `content_reports`) z RLS „własne wiersze”.
- **Ryciny:** obraz (raster) + warstwa pinezek i nakładek (JSON) + rejestr pochodzenia + licencja; statusy `ordered → draft → reviewed → published`. Slot `ordered` jest w rozdziale niewidoczny; baza nie pozwala opublikować ryciny bez licencji ani bez pliku (`figures_publishable_chk`).
- **Jakość:** walidator z kodami błędów, bramka solvera ≥ 0,85, golden set wyszukiwania ≥ 90% top-1, Playwright + axe, Lighthouse, guardraile rolloutu.
- **Struktura kodu:** `features/podrecznik/{lib,server,api,components,hooks,widgets}`, wspólne rzeczy w `features/shared/{concepts,zenit}`, skrypty w `scripts/podrecznik/`, treść w `content/<przedmiot>/{wyklad,podrecznik,algorytmy,hasla}` i `content/ryciny/`.

## Decyzje przyjęte w tej paczce (zmień przed startem, jeśli się nie zgadzasz)

1. **Hasła w `question_concepts` jako `transfer`** (migracja e0). Cofa ją plik down.
2. **Plik `.md` rozdziału jest źródłem prawdy po pierwszej kompilacji**, a `part*.mjs` źródłem slajdów. Zmiany slajdów po kompilacji dają ostrzeżenie, nie nadpisują rozdziału.
3. **Publikacja „wersja robocza”:** rozdział po bramkach może wyjść z `recenzja: auto`; Ty akceptujesz sekcje z wagą 3. Jeśli wolisz pełną akceptację każdego rozdziału, w imporcie wymagamy `recenzja: expert` (jedna linia w E2.3).
4. **Bez `cacheComponents`** w Next 16 na razie. Przejście to osobny projekt po E2.
5. **pgvector zamiast Pinecone** dla podręcznika (E4).
6. **Fiszki własne** jako wiersze `flashcards` z `owner_id` (działa istniejący FSRS).
7. **Ryciny jako ukryte sloty:** rozdział wychodzi bez rycin, których jeszcze nie ma; slot jest niewidoczny, a opublikowana rycina sama pojawia się w sekcji (KONTRAKT §5.1). Ryciny z podręczników nigdy nie trafiają do czytelnika.
8. **GPT generuje także zdjęcia kliniczne, RTG i histologię** jako ilustracje (podpis „Ilustracja”, obowiązkowa recenzja lekarza).

## Ryzyka, które ta paczka zostawia otwarte

- Staging trzeba naprawić (E0.1) zanim cokolwiek pójdzie na produkcję.
- `getClaims()` w zainstalowanej wersji `@supabase/supabase-js`: Cursor sprawdza w E1.5; jeśli brak, zostaje `getUser()` i cel 150 ms może wymagać dodatkowego cache sesji.
- Komponenty pytań z `features/session` mogą wymagać przeniesienia do `features/shared` (E1.6, E2.4).
- Mapowanie temat → bloki wykładów (`MAP.json`) trzeba raz ręcznie sprawdzić po wygenerowaniu z `SPEC.md`.
- Dawki w kalkulatorze: dane tylko z ChPL, wypełnia redakcja; do tego czasu widget pokazuje „dane w weryfikacji”.
