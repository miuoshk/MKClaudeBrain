# Usunięcie kalkulatora rentowności

## Human

wypierdol w ogóle kalkulator rentownosci gabinetow chyba kursnaldek.pl/kalkulator z repo i z aplikacji. to martwy kod

## Assistant

Wywalam kalkulator rentowności gabinetów: najpierw znajdę repo i wszystkie miejsca, gdzie jest podpięty.

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Robię zmiany.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Kalkulator jest wywalony z kodu: **PR #149** → https://github.com/miuoshk/KursNaLDEK/pull/149 (branch `usun-kalkulator`). Jeszcze nie jest zmergowany. Na kursnaldek.pl zniknie dopiero po merge'u do `main`, kiedy Vercel zrobi deploy.

**Co poleciało (81 plików, −5575 linii):**
- `app/kalkulator/**`: `/kalkulator`, tryb kiosk `/kalkulator/log` i callback magic linka `/kalkulator/auth/callback`.
- Cały `features/kalkulator/**`: komponenty, hooki, lib, testy, motyw CSS.
- `scripts/2026-06-26-kalkulator-tdabc-schema.sql`.

**Co jeszcze zostało posprzątane:**
- `brand-lint.mjs` i skrypty w `scripts/rebrand/*.py`: usunięty wyjątek dla kalkulatora.
- `e2e/routes.ts`, `i18n-client-namespaces.spec.mjs`, `i18n/clientNamespaces.ts`: wyrzucone wpisy o kalkulatorze.
- Komentarz w `globals.css` i linijka w `PRODUKT-MATRYCA.md`.
- Mail z magic linkiem: wyciąłem zdanie „to samo konto działa w Kalkulatorze…”. Szablony przebudowałem przez `npm run email:build`. Sam szablon `magic_link` zostaje, bo Supabase go wymaga, a teraz nic w aplikacji go nie wysyła.

**Sprawdzone:**
- `tsc --noEmit` przechodzi bez błędów.
- Testy `authTemplates` (11) i `i18n-client-namespaces` (6) są zielone.
- `brand-lint` przechodzi.
- ESLint: 0 błędów, 3 ostrzeżenia.

**Czego nie ruszałem:**
- **Tabele kalkulatora w Supabase.** Siedzą w bazie dalej. Ich listę znajdziesz w usuniętym skrypcie schematu w historii gita. Kasowanie danych jest nieodwracalne, więc nie robiłem tego bez Ciebie. Jak chcesz, przygotuję migrację z `DROP TABLE`.
- **Szablony maili w panelu Supabase.** Przebudowane są tylko w repo. Do panelu trafią dopiero, gdy wkleisz je tak jak zwykle.
- **Historyczne audyty i doc o rebrandingu.** Wzmianki o `/kalkulator` w `docs/audyty/` i `docs/rebranding.md` zostawiłem, bo to zapis tego, co było.
