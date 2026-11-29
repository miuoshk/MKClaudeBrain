# Checklista: podpięcie nowego konta Claude do mózgu

Czas: ~30–45 min. Kolejność ma znaczenie.

## 1. Pamięć konta (cache, nie źródło prawdy)
- [ ] Settings → Memory → "Start import" → wklej całą zawartość `pamiec-import.md`.
- [ ] Import jest eksperymentalny i może trwać do 24 h. Po dniu zapytaj: "Co wiesz o mnie i o Kursie na LDEK?" i sprawdź, czy się zgadza.

## 2. Preferencje (instrukcje dla Claude)
- [ ] Settings → Instructions for Claude → wklej sekcję "Preferencje" z `pamiec-import.md` (albo swój dotychczasowy tekst preferencji 1:1 ze starego konta).

## 3. Skille
Źródła skilli są już w `skills/` tego repo (`ldek-fabryka`, `ldek-eksport`, `hasla-fabryka`, `diagram-design`, `anatomia-konstrukcji`; zgodne 1:1 z kontem 1, stan 29.11.2026).
- [ ] Czat / projekty na claude.ai: spakuj folder skilla do .zip i wgraj na NOWYM koncie (Settings → Capabilities → Skills).
- [ ] Claude Code na Macu: nic nie wgrywasz, `onboarding/podepnij-mozg.sh` podpina skille z repo symlinkami (krok 6).

## 4. Konektory (każdy od zera, OAuth)
- [ ] GitHub (dostęp do `miuoshk/KursNaLDEK` i `MKClaudeBrain`)
- [ ] Supabase (org "Zenit Labs" i "Zenit Stomatologia")
- [ ] Vercel
- [ ] Google Drive (folder "Zenit Labs")
- [ ] Gmail, Resend, Stripe (wg potrzeb)

## 5. Projekty
- [ ] Utwórz projekt **"Kurs na LDEK"** → instrukcje projektu: wklej `instrukcje-projektu-LDEK.md`.
- [ ] Utwórz projekt **"Zenit Stomatologia"** → instrukcje: `instrukcje-projektu-ZS.md`.
- [ ] Do wiedzy każdego projektu wgraj pliki z odpowiedniego folderu repo (`20-…` / `30-…`) + `00-ja/` + `10-zenit/`. Limit wiedzy projektu to ~2 MB, więc `20-kurs-na-ldek/wiedza-projektu/` NIE wgrywaj w całości: Claude czyta ją z GitHuba. Wgraj co najwyżej `gdzie-co-lezy.md` i karty z `wiedza-projektu/ufo3/`.
- [ ] Ustaw pamięć projektu tak, żeby była połączona z ogólną (ustawienie na stronie projektu), chyba że chcesz je rozdzielić.

## 6. Desktop / Claude Code
- [ ] Zainstaluj aplikację desktop, zaloguj się NOWYM kontem, podłącz foldery na Macu (Desktop, Pobrane, Zenit Stomatologia).
- [ ] Uruchom raz w Terminalu: `bash ~/MKClaudeBrain/onboarding/podepnij-mozg.sh` (przy pierwszym razie skrypt sam klonuje repo do `~/MKClaudeBrain`, jeśli go nie ma, uruchom go z kopii). Efekt:
  - `~/.claude/CLAUDE.md` importuje `~/MKClaudeBrain/CLAUDE.md`, więc mózg widzi KAŻDA sesja Claude Code, w dowolnym folderze, na każdym koncie zalogowanym na tym Macu;
  - skille z `skills/` są podpięte symlinkami w `~/.claude/skills/`;
  - na starcie każdej sesji Code hook robi ciche `git pull` mózgu.
- [ ] Sprawdź: w trybie Code zapytaj "jakie pliki CLAUDE.md masz wczytane?" i czy widzi skille `ldek-*`.
- Uwaga: podfoldery (`20-kurs-na-ldek/CLAUDE.md` itd.) nie wczytują się same, główny `CLAUDE.md` każe je czytać przed pracą w domenie.

## 6b. Test zasad rycin
- [ ] Wklej do nowego czatu prompt z `25-ryciny-i-schematy-svg/TEST-NOWEGO-CZATU.md`. Wynik ma być 13/13 i 10/10; inaczej czat jeszcze raz czyta `ZASADY.md`.

## 7. Rytuał utrzymania (najważniejsze, bez tego mózgi się rozjadą)
- Koniec sesji z decyzjami → "zaktualizuj mózg" → Claude dopisuje do `DECISIONS.md` i plików domeny → commit.
- Raz w tygodniu: re-import pamięci na obu kontach z aktualnego `pamiec-import.md` (albo tylko nowych linii).
