# Grafika platformy — Kurs na LDEK

Marka 1.0 (od 15.11.2026): Hanken Grotesk, kość i butelka, bursztyn tylko jako „tu jesteś”, nagroda i słońce w znaku. Stary opis (DM Serif Display, DM Sans, złoto #C9A84C, zieleń #002A27) jest nieaktualny i nie wolno z niego budować.

Źródła prawdy:

- **Wartości:** `app/globals.css` (`@theme`, ciemny motyw) i `scripts/themes/light.mjs` (jasny motyw, domyślny). `app/themes.css` generuje `node scripts/themes/build.mjs`.
- **Zasady i decyzje rebrandingu:** `docs/rebranding.md`. Aktualne wartości ciemnego motywu są w sekcjach „Faza 2e” i „Faza 3”.
- **System projektowy dla ludzi i botów** (tokeny, komponenty, znaki, ryciny, copy, wzorce ekranów): artefakt „Kurs na LDEK” na claude.ai, https://claude.ai/artifact/88fehjM845vW114RJwz3nJ
- **Marka całej rodziny ZENIT:** folder „Materiały marki” (zenit 1.2, `GUIDELINE-APLIKACJI.md`).
- **Strażnik:** `node scripts/brand-lint.mjs` (dług marki może tylko spadać).
