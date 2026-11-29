# Zlecenie: interaktywne szlaki metaboliczne biochemii

Budujesz interaktywne szlaki (JSON) dla platformy Kurs na LDEK. Student klika enzym i widzi, co go hamuje, co aktywuje, jakie hormony go regulują, jakie leki i trucizny w niego trafiają, jakie koenzymy (witaminy) potrzebuje i jaka choroba wynika z jego niedoboru.

## Gdzie i co
- Repo: /home/claude/kursnaldek-szlaki (gałąź ustawiona przez koordynatora — nie commituj, nie zmieniaj gałęzi).
- Piszesz TYLKO pliki `content/_szlaki/<id>.json` dla szlaków z Twojego zlecenia. Nie ruszasz rozdziałów, haseł ani innych szlaków.
- Wzory: `content/_szlaki/glikoliza.json` (warstwa glukoneogenezy, kompartmenty, efektory z `metabolit`) i `content/_szlaki/cykl-krebsa.json`. Przeczytaj oba w całości przed pisaniem.
- Schemat: `features/shared/szlaki/lib/types.ts` (zod, `.strict()` — żadnych dodatkowych pól). Spójność: `features/shared/szlaki/lib/validate.ts`. Rysowanie: `features/shared/szlaki/components/PathwaySvg.tsx`, `lib/geometry.ts` (sprawdź, jak liczone są krawędzie i etykiety, żeby układ był czytelny).

## Treść
- Baza treści = rozdział platformy `content/biochemia/podrecznik/<TEMAT>.md` (podany w zleceniu). Na szlaku są metabolity, enzymy i reakcje z rozdziału; nic nie wymyślasz.
- Każdy enzym i każdy efektor/hormon/choroba ma `zrodlo` w formacie dokładnie „Lippincott s. 113”, „Bańkowski s. 97”, „Harper s. 171”, „Skrypt s. 54” (regex: `^[A-ZŁŚŻ][\p{L} .&-]+ s\. \d{1,4}(?:[–-]\d{1,4})?$`). Strony SPRAWDZASZ w transkrypcjach /home/claude/bch/zrodla/: lip*.txt (Lippincott PL, znaczniki [s.N] = druk), ban_Bankowski_Biochemia.txt ([s.N] = PDF; druk = N−14 — w `zrodlo` podajesz stronę DRUKU), har_Harper30_EN.txt (druk = N−4), skr_Skrypt_z_biochemii_SUM_2025.txt (druk). Hierarchia: Lippincott → Bańkowski → Harper → skrypt. Rozdział platformy podaje strony przy zdaniach — możesz z nich korzystać, ale potwierdź w transkrypcji (recenzenci znajdowali błędne odsyłacze rozdziałów).
- Efektor bez potwierdzenia w żadnej transkrypcji NIE wchodzi.
- Typy efektorów: allosteryczny, kompetycyjny, niekompetycyjny, nieodwracalny, modyfikacja-kowalencyjna, hormon, lek, trucizna. Leki/trucizny (statyny, fluorek, arszenin, malonian, aspiryna itp.) — z `grupa` gdy to ksenobiotyk o znanym mechanizmie. Bez dawek toksycznych.
- Konwencja ATP katedry: NADH = 3, FADH₂ = 2.
- `kluczowy: true` tylko dla enzymów regulacyjnych (punktów kontroli) wskazanych w rozdziale.
- `notka`: 1–3 zdania po polsku, prosto, w stylu rozdziału (forma „Ty”, bez żargonu bez wyjaśnienia). Bez emoji.
- Warstwy (`warstwy`) dla wariantów szlaku (np. ketogeneza przy β-oksydacji), jak glukoneogeneza w glikolizie.
- Kompartmenty: realne (cytozol, macierz mitochondrium, siateczka śródplazmatyczna, peroksysom…), metabolity muszą leżeć w swoich prostokątach.

## Układ
- Współrzędne ręcznie, czytelnie: odstęp pionowy ~110 px między kolejnymi metabolitami w osi, rozgałęzienia w bok, etykiety enzymów (`etykieta.dx/dy`) tak, żeby nie nachodziły na węzły ani na siebie. Cykle układaj na okręgu (jak cykl Krebsa). `wymiary` dopasuj do zawartości (szerokość ≈ 700).
- Po zapisaniu wyrenderuj rysunek i obejrzyj go (np. skrypt tsx renderujący `PathwaySvg` do statycznego SVG przez react-dom/server, potem konwersja do PNG, np. `rsvg-convert` lub `npx playwright`/`sharp` jeśli dostępne) i popraw nakładające się etykiety. Pliki pomocnicze trzymaj w /tmp/szlaki-<id>/, nie w repo.

## Bramki
- `cd /home/claude/kursnaldek-szlaki && npx tsx scripts/podrecznik/_szlak-check.tmp.ts content/_szlaki/<id>.json` → „OK”.
- `npx vitest run features/shared/szlaki` (lub odpowiednik z package.json) — zielone.

## Raport zwrotny (po polsku, zwięźle)
Dla każdego szlaku: id, liczba metabolitów/enzymów/reakcji/efektorów, warstwy, w którym rozdziale i pod którym nagłówkiem (`## …`) proponujesz wstawić `::szlak{id="…"}`, co pominąłeś z braku źródła, rozbieżności źródeł. Nie zadawaj pytań — nikt nie odpowie.
