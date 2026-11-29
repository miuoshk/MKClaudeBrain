# Cursor Composer Prompt — Repo Cleanup & Fixes

Wykonaj poniższe zadania **po kolei**, commitując po każdym kroku. Nie zmieniaj niczego poza tym co opisano.

---

## Krok 1: Usuń hardcoded credentials z `lib/testMode.ts`

Plik `lib/testMode.ts` zawiera hardcoded email, hasło i fallback secret. To publiczne repo — to jest krytyczny leak.

Zmień plik tak, żeby:
- `TEST_MODE_EMAIL` czytał z `process.env.TEST_MODE_EMAIL` z fallbackiem `"test@example.com"`
- `TEST_MODE_LOGIN_PASSWORD` czytał z `process.env.TEST_MODE_LOGIN_PASSWORD` z fallbackiem `"change-me-in-env"`
- `signingSecret()` **nie miał fallbacka** — jeśli `process.env.TEST_MODE_SECRET` jest undefined, rzuć `Error("TEST_MODE_SECRET env variable is required")`

Nie zmieniaj sygnatur eksportowanych funkcji ani logiki HMAC. Nie dodawaj nowych importów.

Commit: `fix: remove hardcoded test credentials from testMode.ts`

---

## Krok 2: Dodaj `.env.example`

Utwórz plik `.env.example` w rootcie projektu z następującą zawartością:

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Test mode (dev only)
TEST_MODE_EMAIL=test@example.com
TEST_MODE_LOGIN_PASSWORD=change-me
TEST_MODE_SECRET=generate-a-random-string-here
TEST_MODE_LOGIN_ENABLED=true

# Stripe (future)
# STRIPE_SECRET_KEY=sk_test_...
# STRIPE_WEBHOOK_SECRET=whsec_...
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

Commit: `chore: add .env.example for onboarding`

---

## Krok 3: Dodaj `error.tsx` do dashboardu

Utwórz plik `app/(dashboard)/error.tsx`:

- `"use client"` na górze
- Przyjmuje props `{ error, reset }` (standardowy Next.js error boundary)
- Renderuje pełnoekranowy centered div z:
  - Ikoną `AlertTriangle` z lucide-react, 48px, kolor `text-error` (#F87171)
  - Heading: `"Coś poszło nie tak"` w `font-heading text-heading-lg`
  - Paragraf z `error.message` w `text-body-sm text-secondary` (max 2 linie, overflow hidden)
  - Button "Spróbuj ponownie" który wywołuje `reset()` — styled: `bg-brand-sage text-white rounded-btn px-6 py-2.5 text-body-md hover:brightness-110 transition`
  - Link "Wróć do pulpitu" href="/pulpit" — styled: `text-brand-gold text-body-sm hover:underline`
- Tło: `bg-brand-bg`, cały layout wycentrowany flexem
- Zaloguj błąd: `useEffect(() => { console.error(error) }, [error])`

Nie dodawaj żadnych providerów ani contextu — error boundary musi działać standalone.

Commit: `feat: add dashboard error boundary`

---

## Krok 4: Zaktualizuj `.cursorrules`

W pliku `.cursorrules` zmień linię:
```
- Next.js 14 App Router, TypeScript strict mode
```
na:
```
- Next.js 16 App Router, TypeScript strict mode
```

Commit: `chore: update cursorrules to reflect Next.js 16`

---

## Krok 5: Zmień nazwę paczki w `package.json`

Zmień `"name": "temp-app"` na `"name": "kurs-na-ldek"`.

Nie zmieniaj niczego innego w package.json. Nie uruchamiaj npm install.

Commit: `chore: rename package to kurs-na-ldek`

---

## Krok 6: Dodaj seed-all script

Utwórz plik `scripts/seed-all.sh`:

```bash
#!/usr/bin/env bash
set -euo pipefail

# Uruchom wszystkie seed scripts w odpowiedniej kolejności
# Wymagane: SUPABASE_DB_URL ustawione w środowisku
# Użycie: ./scripts/seed-all.sh

DB_URL="${SUPABASE_DB_URL:?Ustaw SUPABASE_DB_URL}"

echo "▸ Applying main schema..."
psql "$DB_URL" -f supabase-schema.sql

echo "▸ Seeding content..."
psql "$DB_URL" -f scripts/seed-content.sql

echo "▸ Seeding achievements..."
psql "$DB_URL" -f scripts/seed-achievements.sql

echo "▸ Admin setup..."
psql "$DB_URL" -f scripts/admin-setup.sql

echo "▸ OSCE schemas..."
psql "$DB_URL" -f scripts/osce-simulation-schema.sql
psql "$DB_URL" -f scripts/osce-topic-session-schema.sql

echo "▸ Patches..."
psql "$DB_URL" -f scripts/patch-profiles-step8.sql
psql "$DB_URL" -f scripts/patch-session-step5.sql
psql "$DB_URL" -f scripts/osce-exam-tasks-jsonb-migrate.sql

echo "▸ Sync question counts..."
psql "$DB_URL" -f scripts/sync-topic-question-counts.sql

echo "✓ Done — all seeds applied."
```

Upewnij się, że plik ma uprawnienia wykonywalne (chmod +x).

Commit: `chore: add seed-all.sh for fresh DB setup`

---

Po wykonaniu wszystkich kroków **nie rób nic więcej**. Wylistuj commity które zrobiłeś.
