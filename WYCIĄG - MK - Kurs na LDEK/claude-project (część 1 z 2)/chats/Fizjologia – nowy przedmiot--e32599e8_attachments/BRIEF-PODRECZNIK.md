# Brief — podręcznik Fizjologii (stomatologia), rozdział w zenit-md-2

Repo: `/home/claude/kursnaldek`. Pracujesz na gałęzi podanej w poleceniu (utwórz ją od aktualnego `main`: `git checkout -b <gałąź> origin/main`; jeśli istnieje — przełącz się). Commity lokalne z końcówką:
```
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01KwMbpyfPdoHyAcRLCdd7vU
```
Nie pushujesz, nie piszesz do bazy.

## Przeczytaj najpierw (w tej kolejności)
1. `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` — cały, a **§14 Kanon po audycie obowiązuje ponad resztą**.
2. `docs/podrecznik/04-FABRYKA-TRESCI.md`, `05-REDAKCJA-PREMIUM.md`, `PLAN-PRZEDMIOT-V2.md`.
3. Wzorzec rozdziału: `content/biochemia/podrecznik/BCH-08.md` i `BCH-13.md` (+ ich ryciny w `content/ryciny/biochemia/`).
4. `scripts/podrecznik/lib/subjects.ts` — jeśli nie ma wpisu dla fizjologii, dodaj: `{ folder: "fizjologia", subjectId: "fizjologia", prefix: "phys", sourceFolder: null }` (komentarz: przedmiot przedkliniczny; stoma r.2; lekarski później).
5. `supabase/migrations/20261117150000_figures_licencja_cytat.sql` — licencja `cytat` dla rycin ze skanów książek.

## Źródła treści
- Traczyk, *Fizjologia człowieka w zarysie*: PDF `/home/claude/src/ksiazki/traczyk.pdf`, tekst ze stronami `/home/claude/src/ksiazki/traczyk.txt` (`[s.N]` = numer drukowany).
- Górski, *Fizjologia człowieka*: PDF `/home/claude/src/ksiazki/gorski.pdf`, tekst `/home/claude/src/ksiazki/gorski.txt` (`[s.N]` = numer drukowany; strona PDF = N+1).
- Instrukcje do ćwiczeń: `/home/claude/src/cwiczenia.txt`.
- Pytania z bazy dla tematu (do wag sekcji i do pokrycia — co jest pytane): `/home/claude/fizjo/egzamin/out/<TEMAT>-*.txt` (egzamin, pole PYTANIE + PROJEKT dowód) i `/home/claude/fizjo/kolokwia/out/K-S-<n>-*.json` (kolokwia, stwierdzenia).
Traczyk i Górski są **równorzędni**. Gdy się różnią — tabela „Traczyk vs Górski” albo jedna ramka; nie wybieraj po cichu.

## Rozdział
- Plik: `content/fizjologia/podrecznik/<TEMAT>.md` (TEMAT z polecenia, np. `PHYS-S5`), frontmatter wg §2 kontraktu (status `draft`, `review_level: auto`).
- Kanon §14: 6–12 sekcji po 300–1200 słów, ≤ ~12 tys. słów; każda sekcja: ZAPAMIĘTAJ (bez tytułu) + haczyk kliniczny — dla stomatologii haczyk **stomatologiczny tam, gdzie się da** (np. ślina, odruchy jamy ustnej, ból zęba, znieczulenie, wpływ leków na układ krążenia w gabinecie, omdlenie w fotelu, hiperwentylacja); sekcje wagi 3 z łańcuchem przyczynowo-skutkowym albo analogią i „Wytłumacz prościej”; [B] 1–2 na 1k słów; ~13 słów/zdanie; zero głosu autora; nazwiska tylko przy prawach/metodach; zero słów egzamin/kolokwium/wejściówka/klucz/kluczowy w prozie (poza Pułapką); „(s. N)” na końcu akapitu **z oznaczeniem książki** („(Traczyk, s. 401)”, „(Górski, s. 178)”); bibliografia bez stron; wartości prawidłowe i wzory w tabelach; `:::roznicowanie` przy parach mylonych.
- Wagi sekcji: z liczby pytań (egzamin + kolokwia), które dotyczą sekcji — waga 3 maks. 40% sekcji.
- Odsyłacze: anatomia/biochemia/narząd żucia przez `:h{…}` tylko, jeśli hasło istnieje (sprawdź `content/*/hasla` i, jeśli trzeba, nie twórz martwych odsyłaczy).

## Ryciny — tniesz żywcem z Traczyka/Górskiego (decyzja Miłosza)
- Wybierz ryciny, które realnie uczą (schematy, wykresy, przebiegi), ok. 1 na sekcję wagi 2–3.
- Wytnij: `pdftoppm -r 200 -f P -l P -png <pdf> /tmp/x` → przytnij do samej ryciny (bez podpisu z książki, bez numeru ryciny) → `webp` (Pillow, jakość ~88) do `content/ryciny/fizjologia/phys-s5-NN.webp`. Sprawdź wynik wzrokiem (Read na png/webp).
- JSON obok wg §5 kontraktu: `licencja: "cytat"`, `pochodzenie.wejscie: "skan"` (albo pole wymagane przez migrację cytat — sprawdź), `podpis`: najpierw **co przedstawia**, potem źródło tylko jako książka („Źródło: W.Z. Traczyk, Fizjologia człowieka w zarysie”), bez stron i numerów rycin; `alt` opisowy; pinezki puste; `status: "draft"`.
- Osadzenie w rozdziale dyrektywą jak we wzorcu.

## Bramki
- `npm run podrecznik:check` (ew. tylko dla tego pliku) → 0 błędów E-*.
- Jeśli działa bez kluczy: `npm run podrecznik:solver` dla rozdziału (≥ 0,85). Jeśli wymaga klucza API — zapisz to w raporcie.
- Commit rozdziału, rycin, zmiany w subjects.ts.

## Raport
Ścieżki plików, spis sekcji z wagami i liczbą słów, liczba rycin (+ z których stron), wynik check/solver, rozbieżności T vs G, co zostało otwarte.
