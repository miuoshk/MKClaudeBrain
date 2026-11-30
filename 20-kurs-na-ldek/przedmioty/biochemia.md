# Biochemia (stoma + lekarski)

- Jeden wspólny podręcznik; lekarski ma dodatkowe sekcje widoczne tylko dla lek. Na razie lek = zakres semestru zimowego; rozpiska letnia dołoży resztę.
- Hierarchia źródeł (ŚCISŁA): polski Lippincott → Bańkowski → Harper (EN) → skrypt katedry. Rozstrzyga pierwsze źródło, które się wypowiada. Skrypt katedry ("Skrypt z biochemii-korekta2025") używany tam, gdzie Lippincott milczy (kwasowo-zasadowa, elektrolity, płyny, hormony).
- Pliki: `~/Desktop/Biochemia/` (książki, "Rozpiska stoma", "Rozpiska lek zima", `Egzaminy/`).
- Nikt nie recenzuje banków ręcznie: spory rozstrzyga hierarchia, pytania idą na produkcję.
- Propagacja: stoma → lekarski zawsze; lek → stoma tylko case by case.
- Dedup: wyłączamy tylko kopie z identycznymi opcjami.
- Katedra pyta o zestaw BŁĘDNYCH zdań ("wskaż zestaw błędnych"). Nigdy nie odwracamy na "prawidłowe"; wchodzą jako zwykłe jednokrotnego wyboru, nie statement_set.
- Bilans ATP: klucz wg katedry/Lippincotta (NADH 3, FADH₂ 2, 12 ATP/acetylo-CoA); wyjaśnienie dodaje jedno zdanie o wartościach współczesnych (2,5 / 1,5 / 10).
- Pytania z Valkyrii: "biochem static" = pytania katedry (Bank powtórkowy) → UFO + szybki check klucza; "biochem_valkyria" + cluster1/2 = AI-autorskie → przerobić do standardu LDEK tylko jeśli się nadają.
- Bank lek (21.11.2026): 1396 pytań `bchl-NNNN` (1374 aktywne), tracks ['lekarski'], batch_label BIOCHEM-LEK-2026-11; 22 identyczne ze stoma `bch-*` nieaktywne (duplicate_of). Tematy BCH-04/06/16–18 (tylko stoma) i BCH-19–22 (tracks ['lekarski-lato']) ukrywają 581 pytań do semestru letniego. Log dla botów: `~/Desktop/Biochemia/LOG-BAZA-BIOCHEMIA-LEK.md`.
- Podręcznik lek wzorowany na zachowawczej LDEK. Chce interaktywnych szlaków (który enzym hamowany/aktywowany czym), potem atlasu haseł ze schematami, linkowanego z rozdziałów. Renderowanie reakcji jak w KaTeX.
- Ryciny: szlaki i cykle rysowane u nas po polsku; wzory strukturalne jako niezmienione wycinki z Bańkowskiego (lub Harpera z polską legendą w podpisie), źródło pod każdą.
- Książki w `~/Desktop/Biochemia/Książki/`: Bańkowski i Harper mają warstwę tekstu, Lippincott PL to skan (czytać jako obraz). Na sprawdzonych stronach strona PDF = drukowana +2 (Lippincott), +14 (Bańkowski), +4 (Harper).
- Import (stan 30.11.2026):
  - `podrecznik:import` zeruje `notes.solver_score`, gdy brak `.solver/<TEMAT>.json` (biochemia nie ma tych plików). Zapisz wartość przed importem i przywróć ją po nim.
  - `hasla:import --topic` dla BCH-08 i BCH-13 pokazuje do aktualizacji wszystkie 82 hasła, choć ich treść w bazie była identyczna z repo. Różnią się hashe, a pełny import nadpisuje powiązania z pytaniami. Zawsze najpierw `--prod --dry-run`. Przy pojedynczych poprawkach aktualizuj tylko zmienione hasła (`md`, `card`, `search_text`).
  - Walidator rozdziałów czyta hasła stronami od PR #354. Wcześniej limit 1000 wierszy dawał fałszywe `E-ENTRY` (biochemia ma 1128 haseł).
