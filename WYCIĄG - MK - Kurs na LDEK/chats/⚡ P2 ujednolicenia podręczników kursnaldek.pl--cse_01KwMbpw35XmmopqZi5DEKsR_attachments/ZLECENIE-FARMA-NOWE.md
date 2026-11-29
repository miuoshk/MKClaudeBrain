# Zlecenie: nowy rozdział farmakologii (FARM-18 albo FARM-19) i hasła

Temat nie ma notatki v1, więc najpierw piszesz rozdział, potem robisz hasła. Pracuj samodzielnie do końca, nikt nie odpowie na pytania ani nie zatwierdzi okienek zgody.

## Część 0: rozdział od zera

- Źródło (jedyna baza rozdziału): transkrypcje Olszaneckiego w `/home/claude/audit/farma/zrodla/` ze znacznikami stron `[s.N]`.
  - FARM-18 (Toksykologia): `44. Mechanizmy działania trucizn na organizm.txt`, `45. Zarys postępowania w zatruciach.txt`.
  - FARM-19 (Leki przeciwnowotworowe): `25. Farmakobiologia nowotworów.txt` … `32. Chemoprewencja.txt` (25–32).
  Przeczytaj je w całości (duże pliki czytaj w częściach do końca).
- Format: `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (przeczytaj w całości). Wzór stylu i gęstości: rozdziały farmakologii po konwersji, np. `content/farmakologia/podrecznik/FARM-03.md` (styl notatek: łańcuchy, analogie, pułapki, `[B]`, `(s. N)`), i `content/biochemia/podrecznik/BCH-16.md` (struktura v2).
- Plik: `content/farmakologia/podrecznik/<TEMAT>.md`. Frontmatter jak w szkicach FARM (`id: farm-farm-18` / `farm-farm-19`, `przedmiot: farmakologia`, `status: draft`, `recenzja: auto`, `zrodlo` z numerami rozdziałów i stron Olszaneckiego, `strony` = zakres stron, `source_hash` = sha256 połączonych plików źródłowych).
- Struktura: H1, `:::esencja`, 6–12 sekcji `::::sekcja{#kotwica waga strony hasla}`, każda z H2, `[!ZAPAMIETAJ]` i pytaniem. Ramki: `[!LANCUCH]`, `[!ANALOGIA]`, `[!PULAPKA]`, `[!POZA]`, `[!SPRAWDZ]`/`[!ODPOWIEDZ]`.
- Zasady treści: wszystko z rozdziałów źródła ma się znaleźć w rozdziale (nic nie wypada), nic spoza źródła poza `[!POZA]` z rzetelnym źródłem. `(s. N)` na końcu akapitu = strona Olszaneckiego. Wersaliki leków ze źródła zamień na zwykłą pisownię. Odwołań do tabel i rycin książki nie przenoś (`E-SRCREF`): treść tabel przepisz jako tabele markdown. Dawki tylko z ChPL z przypisem i datą albo z dopiskiem, że to wartość z Olszaneckiego. Druga osoba, krótkie zdania, zero meta o egzaminach poza Pułapką, zero słowa „kluczowy”.
- Jeśli masz narzędzie Agent: piszących sekcje uruchom równolegle (po 2–3 sekcje na osobę, ze wskazaniem stron źródła), potem **innego** agenta jako recenzenta całego rozdziału ze źródłem w ręku (zgodność każdej liczby i faktu, kompletność względem źródła). Popraw według recenzji.

## Części A i B

Potem wykonaj `/home/claude/fabryka-hasel/ZLECENIE-FARMA.md` dla tego tematu (część A pkt 1–11 dotyczy już Twojego rozdziału, część B bez zmian). Raport w `content/farmakologia/hasla/<TEMAT>/_raport.md` ma dodatkowo zawierać: listę sekcji ze stronami źródła i potwierdzenie recenzenta, że nic ze źródła nie wypadło.
