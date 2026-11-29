# Checklista: podpięcie nowego konta Claude do mózgu

Czas: ~30–45 min. Kolejność ma znaczenie.

## 1. Pamięć konta (cache, nie źródło prawdy)
- [ ] Settings → Memory → "Start import" → wklej całą zawartość `pamiec-import.md`.
- [ ] Import jest eksperymentalny i może trwać do 24 h. Po dniu zapytaj: "Co wiesz o mnie i o Kursie na LDEK?" i sprawdź, czy się zgadza.

## 2. Preferencje (instrukcje dla Claude)
- [ ] Settings → Instructions for Claude → wklej sekcję "Preferencje" z `pamiec-import.md` (albo swój dotychczasowy tekst preferencji 1:1 ze starego konta).

## 3. Skille
- [ ] Na STARYM koncie pobierz paczki: `ldek-fabryka`, `ldek-eksport`, `hasla-fabryka` (Settings → Capabilities/Skills → pobierz).
- [ ] Wrzuć je do `skills/` w tym repo (to staje się źródłem prawdy).
- [ ] Na NOWYM koncie: wgraj każdy skill.

## 4. Konektory (każdy od zera, OAuth)
- [ ] GitHub (dostęp do `miuoshk/KursNaLDEK` i `MKClaudeBrain`)
- [ ] Supabase (org "Zenit Labs" i "Zenit Stomatologia")
- [ ] Vercel
- [ ] Google Drive (folder "Zenit Labs")
- [ ] Gmail, Resend, Stripe (wg potrzeb)

## 5. Projekty
- [ ] Utwórz projekt **"Kurs na LDEK"** → instrukcje projektu: wklej `instrukcje-projektu-LDEK.md`.
- [ ] Utwórz projekt **"Zenit Stomatologia"** → instrukcje: `instrukcje-projektu-ZS.md`.
- [ ] Do wiedzy każdego projektu wgraj pliki z odpowiedniego folderu repo (`20-…` / `30-…`) + `00-ja/` + `10-zenit/`.
- [ ] Ustaw pamięć projektu tak, żeby była połączona z ogólną (ustawienie na stronie projektu), chyba że chcesz je rozdzielić.

## 6. Desktop / Claude Code
- [ ] Zainstaluj aplikację desktop, zaloguj się NOWYM kontem, podłącz foldery na Macu (Desktop, Pobrane, Zenit Stomatologia).
- [ ] Sklonuj `MKClaudeBrain` lokalnie (np. `~/MKClaudeBrain`). Claude Code czyta `CLAUDE.md` automatycznie, gdy pracuje w tym folderze.

## 7. Rytuał utrzymania (najważniejsze, bez tego mózgi się rozjadą)
- Koniec sesji z decyzjami → "zaktualizuj mózg" → Claude dopisuje do `DECISIONS.md` i plików domeny → commit.
- Raz w tygodniu: re-import pamięci na obu kontach z aktualnego `pamiec-import.md` (albo tylko nowych linii).
