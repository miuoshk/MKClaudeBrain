# Zasoby i połączenia projektu Kurs na LDEK

Stan na 21.11.2026. Gdzie co jest i jak się do tego dostać w nowej rozmowie.

## GitHub — kod aplikacji
- Repozytorium: `miuoshk/KursNaLDEK` (prywatne), https://github.com/miuoshk/KursNaLDEK
- Aplikacja Next.js (nowa wersja z niestandardowymi API; repo ma `AGENTS.md` z ostrzeżeniem, żeby przed pisaniem kodu czytać dokumentację z `node_modules/next/dist/docs/`).
- Dostęp jest per rozmowa: w każdej nowej sesji trzeba poprosić Claude o dołączenie repo (narzędzie add_repo), potem jest klonowane do sesji. Mamy prawo zapisu (push).

## Supabase — baza danych
- Projekt: **Kurs na LDEK**
- Ref / ID: `unfcpipxraiyacyzqanh`
- Region: eu-central-1, Postgres 17
- Host DB: `db.unfcpipxraiyacyzqanh.supabase.co`
- Dostępny przez połączenie Supabase na koncie (działa w każdej rozmowie). Zasady pracy z bazą: skill `zenit-labs-project`.

## Stripe — płatności
- Konto: **Zenit Labs**, `acct_1SnTOvPnh9Lxezti`
- Tryb: **LIVE (produkcyjny)** — prawdziwe płatności. Żadnych zmian zapisu (produkty, ceny, zwroty, subskrypcje) bez wyraźnej zgody właściciela.
- Dostępny przez połączenie Stripe na koncie (działa w każdej rozmowie).
