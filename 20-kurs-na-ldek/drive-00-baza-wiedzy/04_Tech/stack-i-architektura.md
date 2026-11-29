# Stack i architektura — kursnaldek.pl

Stan: 2026-10-21. Schemat bazy: `schemat-bazy.md` (przegląd) i `schemat-bazy-kolumny.md` (kolumny).

## Stack

- **Frontend / aplikacja:** Next.js (App Router), TypeScript, Tailwind CSS v4, Radix UI, Framer Motion, Recharts, Zustand, Zod
- **Nauka:** ts-fsrs (powtórki rozłożone w czasie, FSRS)
- **Baza i auth:** Supabase (PostgreSQL 17 + Auth + RLS), projekt `unfcpipxraiyacyzqanh`, region eu-central-1
- **Hosting:** Vercel, domena kursnaldek.pl
- **Płatności:** Stripe (działa na produkcji)
- **E-mail:** Resend (SMTP, region EU, SPF/DKIM/DMARC skonfigurowane)
- **AI:** Anthropic Claude API; Cohere (wielojęzyczne embeddingi); Pinecone (baza wektorowa)
- **Repo:** `github.com/miuoshk/KursNaLDEK`

## Silnik ANTARES

Adaptacyjny silnik nauki: Claude API + embeddingi Cohere + Pinecone + algorytm FSRS. Zaimplementowany w sześciu warstwach. W bazie widać go w tabelach `fsrs_parameter_sets`, `user_question_memory_v2`, `session_answer_memory_projections`, `concepts` / `question_concepts` / `user_concept_state` oraz w tabelach eksperymentów (`learning_experiment_*`).

## UFO — ustrukturyzowany feedback oceny

- Wyjaśnienia pytań jako bloki (`explanation_blocks`), nie proza. Aktualny kontrakt: **UFO 3.0** (wersja bloków 3).
- Trigger w bazie renderuje `explanation` z bloków; constraint odrzuca bloki niezgodne z kontraktem v3. Pytanie nigdy nie jest widoczne bez wyjaśnienia v3.
- Lokalna kopia kontraktu: `ufo3_contract.py` (w `05_Skills`), port 1:1 do Zod i SQL. Szablony tekstów zestawów: `ufo3_templates.py` ↔ `features/shared/lib/ufo/copy.ts` — zmiana zawsze w obu miejscach + selftest w obu.
- Historia: UFO v2 (schemat v2, trigger renderujący, batch RPC, FeedbackPanel v2, pewność przed werdyktem, telemetria) na produkcji od 2026-09-06; UFO 3.0 od początku października 2026.

## Konwencje kodu

- Struktura feature-folder: `features/{feature}/components|server|hooks|lib|api`. Zero importów między featurami, poza `features/shared/`.
- Maks. 150 linii na plik. Atomowe commity.
- Narzędzie implementacyjne: Cursor Composer — Opus do zadań wieloplikowych i złożonych, Sonnet do atomowych, jednoplikowych.
- Prace na bazie: SQL Editor w Supabase.

## Platforma — stan

- Stripe, domena, Resend, redirect URL-e Supabase Auth: gotowe.
- Dokumenty prawne (Polityka prywatności, Regulamin, RODO). Przy płatności wymagany checkbox rezygnacji z prawa odstąpienia (art. 38 pkt 13); zgoda logowana do `consent_log` przed utworzeniem sesji Stripe.
- Moduł OSCE: 7 stacji; schemat rozszerzony o `exam_tasks`, `knowledge_card` i nowe typy pytań.
- Kolumna `questions.source_exam` niewidoczna dla `authenticated`/`anon` (grant kolumnowy od 2026-10-10) — czytać przez service role.

## Planowane

- ROTA: osobisty tracker jako ukryta trasa `/rota` w kursnaldek.pl; schemat zaprojektowany (`rota_tasks`, `rota_chain`, `rota_pillars`, `rota_milestones`), prompty Cursor do Fazy 1 jeszcze nienapisane.
- Kafel „Farmakologia” z 4 sekcjami: karty do wpisywania (active recall), mapa i atlas, testy (rdzeń), notatki.
