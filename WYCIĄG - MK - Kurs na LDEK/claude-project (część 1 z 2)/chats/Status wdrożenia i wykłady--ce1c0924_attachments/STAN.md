# STAN wdrożenia modułu Podręcznik

Aktualizowany po każdym kroku. Źródła: `docs/podrecznik/` (paczka), decyzje: `DECYZJE.md`.
Ostatnia aktualizacja: 2026-11-15 16:40 (E0.1).

## Tor kodu

| Krok | Gałąź | PR | Stan |
| --- | --- | --- | --- |
| E0.1 docs Next 16 + staging | podrecznik/e0.1 | — | w toku: staging odtworzony, docs gotowe |
| E0.2 edytor pytań nie kasuje haseł | podrecznik/e0.2 | — | czeka |
| E0.3 migracja e0 + importer „transfer” | podrecznik/e0.3 | — | czeka (staging → potem „Produkcja: …– tak?”) |
| E0.4 granice modułów + szkielet | podrecznik/e0.4 | — | czeka |
| E0.5 treść do repo (part*.mjs, subjects.ts, loadLectures) | podrecznik/e0.5 | — | czeka |
| E1.1 migracja schematu podręcznika | podrecznik/e1.1 | — | czeka (staging → produkcja za zgodą) |
| E1.2 rdzenie wyszukiwania | podrecznik/e1.2 | — | czeka |
| E1.3 importer haseł v2 (karta) | podrecznik/e1.3 | — | czeka |
| E1.4 parser zapytań + golden set | podrecznik/e1.4 | — | czeka |
| E1.5 searchCore + Route Handler | podrecznik/e1.5 | — | czeka |
| E1.6 UI v1 | podrecznik/e1.6 | — | czeka |
| E1.7 testy, pomiar, panel; rollout 10% (robi Miłosz) | podrecznik/e1.7 | — | czeka |
| E2.1–E2.7, E3.1–E3.6, E4.x | — | — | wg `docs/podrecznik/03-PROMPTY-CURSOR-E2-E4.md` |

## Tor treści (od E0.5)

Kolejność: zachowawcza + endodoncja → dziecięca → chirurgia → protetyka → perio + błona śluzowa →
ortodoncja → 4 części spoza kursu. Rozdziały: brak (start po E0.5).

## Produkcja: czeka na „tak”

- (nic)

## Blokery i braki

- `STAGING_SUPABASE_SERVICE_ROLE_KEY` niedostępny w środowisku agenta: `hasla:import` na stagingu
  i `npm run db:types` dla stagingu idą przez łącznik Supabase (SQL) zamiast skryptów.
- `OPENAI_API_KEY` brak: 535 zamówień rycin GPT nie są generowane (tor treści, raport).
- Staging ma status `MIGRATIONS_FAILED` w Supabase na stałe (patrz `docs/STAGING.md`); baza działa.

## Staging (slmeaosqkyqehcicwoja)

- public odtworzony 15.11.2026: 22 tabele, RLS i polityki jak na prod, RPC haseł.
- Dane: 2 przedmioty, 43 tematy, 16 bloków perio, 10 haseł perio (skrócone), 3 configi eksperymentów,
  profil admina `ufo-staging-admin@kursnaldek.local`.
- Migracje podręcznika na stagingu: brak (E0.3, E1.1).
