# Import haseł: staging i produkcja

Bez `--prod` każda komenda pisze na staging (`.env.staging`, branch `ufo-staging`).
`--prod` bierze `.env.local` i odmawia, jeśli URL nie wskazuje produkcji `unfcpipxraiyacyzqanh`.

Schemat (migracja `scripts/2026-11-13-entries.sql`) jest na stagingu i na produkcji od 13.11.2026.

## Kolejność

```
npm run hasla:check   -- --subject periodontologia

# 1. karty (tylko produkcja; staging nie ma tabeli flashcards)
npm run hasla:cards   -- --subject periodontologia --prod --dry-run
npm run hasla:cards   -- --subject periodontologia --prod

# 2. hasła (status reviewed, niewidoczne dla studenta)
npm run hasla:import  -- --subject periodontologia --prod --dry-run
npm run hasla:import  -- --subject periodontologia --prod

# 3. publikacja (reviewed → published), całość albo temat po temacie
npm run hasla:publish -- --subject periodontologia --prod --topic PER-05
npm run hasla:publish -- --subject periodontologia --prod
```

## Uwagi

- `hasla:cards` bierze tylko karty z pola `karty` haseł zatwierdzonych (`--with-drafts`: wszystkich).
  Karty nie mają kroku publikacji: po zapisie od razu są w Fiszkach przedmiotu.
- Karty idą przed hasłami, bo `concept_cards` ma klucz obcy do `flashcards`.
- Importer niczego nie kasuje. Hasło, którego nie ma w plikach, dostaje `is_active = false`.
- Szkice (`status: szkic`) nie wchodzą bez `--with-drafts`. Na produkcji `--with-drafts` nie używać.
