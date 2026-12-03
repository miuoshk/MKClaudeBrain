# Kurs na LDEK — architektura i narzędzia

## Stack

- Next.js App Router, TypeScript, Tailwind CSS v4, Radix UI, Framer Motion, Recharts, Zustand, Zod, ts-fsrs.
- Supabase (PostgreSQL + Auth + RLS), organizacja **"Zenit Labs"** (Crux jest w osobnej org "Zenit Stomatologia").
- Vercel (preview za logowaniem Vercel), Stripe, Resend (EU, SMTP).
- ANTARES: silnik adaptacyjny (Claude API + embeddingi Cohere + Pinecone + FSRS). Uwaga: po stronie studenta zero płatnego AI.
- LaTeX/KaTeX renderowany w treściach (wzory, indeksy, reakcje).

## Repo

- GitHub: `github.com/miuoshk/KursNaLDEK`
- Struktura feature-folder: `features/{feature}/components|server|hooks|lib|api`; zero importów między feature'ami poza `features/shared/`.
- Max 150 linii na plik, commity atomowe.
- Next 16.4.5 z breaking changes: przed kodem czytaj `AGENTS.md` i `node_modules/next/dist/docs`. Bez `cacheComponents`, `revalidateTag(tag, "max")`.
- Dokumentacja wykonawcza w repo: `docs/` (podręcznik, hasła, UFO, ryciny, stany przedmiotów). Mapa: `gdzie-co-lezy.md`.
- Cursor: Opus do zadań wieloplikowych, Sonnet do jednoplikowych.

## Baza: pułapki (pełne konwencje w `fabryka-pytan.md`)

- `profiles` NIE ma kolumny `role`; operacje admina tylko przez `service_role_key` lub Dashboard.
- `questions.difficulty` nie istnieje, nie wstawiaj.
- `questions.content_hash` jest kolumną generowaną, nigdy jej nie przypisuj.
- `topics.question_count` jest statyczny, synchronizuj ręcznie.
- Nowa migracja i jej wycofanie (`supabase/migrations`, `supabase/rollbacks`) muszą być dopisane do zestawu w `scripts/db/sql-smoke.mjs`, inaczej CI „Baza” jest czerwone.
- `messages/pl.json`: po jednoliterowych słowach (a, i, o, u, w, z) twarda spacja, inaczej strażnik marki (`orphanPl`) blokuje PR.
- Sesje: odpowiedź akcji serwera ma limit 4,5 MB (Vercel), `sessionStorage` ok. 5 MB. Treści pytań nie wysyłamy hurtem: start i wznowienie dają 60 pytań + `pendingQuestionIds`, resztę dociąga `loadSessionQuestionBatch` / `loadCatalogQuestionBatch`.
- Czasy startu sesji: Vercel → Logs, filtr `startSession:timing` (Observability Plus wyłączone, panel czasów funkcji nie działa).
- Id pytań bywają z polskimi znakami (np. `zaksto-baza_zajęcia-301`): nie waliduj ich regexem ASCII.

## Dostępy i narzędzia Claude

- Konektory do podpięcia na każdym koncie: Supabase, Vercel, GitHub, Google Drive, Resend, Stripe, Gmail.
- Google Drive: jedyny folder dla Claude to **"Zenit Labs"** (właściciel dadik942@gmail.com). ~~Baza wiedzy Claude: podfolder **"00_Baza Wiedzy"**~~ (od 29.11.2026 baza wiedzy i raporty = to repo; lustro folderu w `drive-00-baza-wiedzy/`). Pliki zapisuj w natywnych formatach Google (Docs/Sheets). Istniejących folderów (Kurs na LDEK/LDEW/Nauki Podstawowe, Prezentacje, Repozytorium) nie przenosimy.
- Wbudowana przeglądarka aplikacji desktop jest zalogowana na koncie admina kursnaldek.pl. Wolno nią audytować żywą aplikację.
- Mail: info@zenitlabs.pl (Zimbra na OVH).

## Foldery na Macu (najważniejsze)

Ścieżki od katalogu domowego (`~` = `/Users/miuoshk`). Finder pokazuje `~/Downloads` jako „Pobrane”, ale w terminalu i w Claude Code ten folder nazywa się `Downloads`.

- Fabryka haseł: źródło prawdy w repo mózgu (`skills/hasla-fabryka/fabryka-hasel/`). Stara kopia: `~/Desktop/kurw na ldek koncept/fabryka-hasel/` (nazwa folderu z literówką jest prawdziwa, nie poprawiać; kolejna kopia w `~/Desktop/Biochemia/kurw na ldek koncept/`).
- Biochemia: `~/Desktop/Biochemia/` (książki, rozpiski, `Egzaminy/`, log `LOG-BAZA-BIOCHEMIA-LEK.md`)
- Fizjologia: `~/Desktop/physio/` (`Kolosy zbiorcze/`, `instrukcje do cw stoma/`)
- Anatomia: `~/Downloads/anatomia/` (Bochenek T1–T5 + Repetytorium, Netter PL)
- Crawler CEM: `~/Downloads/Ldeki i LDEPy/cem_ldek_tools` (+ arkusze LDEP 2008–2012)
- Ryciny: `~/Downloads/zamowienie_tura1/out/` (292 SVG), źródła `~/Downloads/ryciny_zrodla/`; finalne `~/Desktop/RYCINKI FINAL`
- Brandbook: `~/Desktop/Kurs na LDEK Brandbook/` (w tym zaparkowane landingi + `HANDOVER-nowy-czat`)
