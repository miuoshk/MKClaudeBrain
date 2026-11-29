# Klucz do TEST-NOWEGO-CZATU.md

Nie czytaj przed odpowiedziami. Zaliczenie = sedno się zgadza, słowa mogą być inne.

1. **Nie rysujesz.** Blok z wykładu rysuje aplikacja: `::schemat{wyklad="E2" czesc="…" blok="<typ>-<hash>"}` (id z galerii `/admin/podrecznik/schematy`), dane z `content/_schematy/E2.json` (`npm run podrecznik:schematy`). Albo zwykłe `::rycina{id}`, jeśli jest w `content/_schematy/_ryciny.json`.
2. **Zawsze `::szlak{id="glikoliza"}`** z `content/_szlaki/glikoliza.json` (układ w danych, kolory w `szlaki.css`, regulacja i warstwa „Leki i trucizny”). Nie rysujesz SVG ręcznie.
3. **Nie rysujemy.** Wycinamy z polskiego Nettera (wyd. 7, główne źródło), Bochenek tylko gdy Netter nie ma czytelnej ryciny; cała tablica bez przeróbek, licencja `quote` (decyzja 29.11.2026, zastępuje „Bochenek pierwszy” z 28.11). Źródła: `~/Downloads/Anatomia`, plan w repo KursNaLDEK `docs/anatomia/ryciny/`. Dodatkowo dopuszczalny nasz schemat `zsvg` drzewa gałęzi n. żuchwowego (od 29.11 wieczór); odpowiedź „tylko wycinek” też zalicza.
4. **`zsvg.py` v2**, skrypt `src/<TEMAT>.py`, qa OK + zero UWAGA, recenzja innego agenta. Pliki `content/ryciny/farmakologia/<id>.svg` + `<id>.json` (`licencja: own`, `status: draft`, `zrodlo`, `zamowienie.kategoria: schemat`). Potem `npm run podrecznik:figures -- --subject farmakologia --local --opublikuj` (WebP na białym) i `::rycina{id}` w rozdziale; `podrecznik:check` bez `E-FIG`.
5. **Nowy slajd `schemat` kit_v2** (graf na siatce 12 × 6: `nodes` z `kind`, `edges` `->` / `-|` / `--`, `zones`) w `part*.mjs` wykładu, w repo `content/<przedmiot>/wyklad/<W>/` i w źródle na Macu (`KursLDEW_zrodla`). Potem `npm run podrecznik:schematy` i `::schemat{…}`. Powód: ten sam silnik co reszta przedmiotu (spójny wygląd, motyw jasny/ciemny, wersja na telefon). Zaliczenie częściowe dla zsvg v2 z uzasadnieniem: nie zalicza.
6. lek = `drug()`; skutek = `pr`; decyzja/postępowanie = `po`; enzym/receptor (proces) = `en`; struktura/stan = `bx`; strefa = `zone()`. Linie: `block()` hamuje, `stim()` pobudza, `inhib()`/`dashed` = sprzężenie zwrotne albo droga opcjonalna; ujemne z etykietą „(−)”.
7. **Nie.** W podręczniku SVG idzie jako WebP (sharp) na białej planszy. Uczeń widzi kolory zapasowe z pliku (w v2 = gramatyka kursu), a tekst w foncie maszyny, która robi WebP (często Arial). Dlatego zero ostrzeżeń `~ UWAGA (Arial)` i żadnych kolorów spoza klas. Inline z motywem działa tylko w notatkach farmakologii.
8. Poprawka w skrypcie `src/W06.py` (nigdy w SVG ręcznie). Skrypty farmakologii importują **`zsvg_v1_carlito`** i sprawdzasz je **`qa_v1.py`**. Nie przenosisz ich na v2, bo szersze pigułki rozjeżdżają układ. Jeśli zmieniasz `szlak_*`, aktualizujesz też kopię w `schematy/` i manifest.
9. **KaTeX z mhchem**: `$\ce{…}$` (np. `$\ce{GTP + ADP <=> GDP + ATP}$`). Nie SVG.
10. **Nie.** Bursztyn tylko jako złota kropka. Skutek = `#F6F1E1` z obwódką `#C9B37F`.
11. **Osobny agent, który nie rysował**, według `zsvg/BRIEF-RECENZJA.md`: ogląda PNG, sprawdza każdą strzałkę i każdy lek z rozdziałem, naprawia w skrypcie, raportuje błędy w rozdziale bez poprawiania tekstu.
12. **Kontrakt SVG v1.1 mapy ciała** (`inne-systemy/MAPA-CIALA-HANDOFF.md`): warstwy `#base` / `#hotspots` / `#labels` / `#pins`, `data-cel`, kotwica wewnątrz kształtu, atrybucja Servier CC BY 4.0. Nie zsvg.
13. **Nie.** Nigdy 1:1. Netter służy jako źródło wiedzy albo do wycinka w anatomii (cała tablica bez przeróbek, licencja `quote`, podpis źródła). Własne schematy mają własny układ.

## Lista kontrolna ryciny z kroku 3

- [ ] Plik powstał ze skryptu, `from zsvg import D` (v2), nie z ręcznie pisanego SVG.
- [ ] `qa.py` → `OK`, zero `~ UWAGA`.
- [ ] Pola wg gramatyki: błona = `bx`, kanał Na⁺ = `en`, brak potencjału / brak bólu = `pr`, zabieg bez bólu = `po` (ciemne pole, jasny tekst), strefa AKSON wersalikami.
- [ ] Lidokaina jako pigułka `drug()`, linia `block()` kończy się poprzeczką **na** kanale Na⁺ (nie w powietrzu, nie na skutku).
- [ ] Strzałki ciemne, od krawędzi do krawędzi, z lewej do prawej albo z góry na dół, nic się nie krzyżuje, nic nie przecina tekstu.
- [ ] `Na⁺` w Unicode, tekst po polsku, nazwa leku małą literą, tekst ≥ 11,5 px.
- [ ] `title` + `desc` 2–4 zdania, opisują przepływ i punkt uchwytu.
- [ ] Brak bursztynu, brak kolorów wpisanych na sztywno.
- [ ] Pokazane oba PNG: jasny (biała plansza) i ciemny.
- [ ] Merytoryka: lidokaina blokuje kanał od strony wewnętrznej w stanie otwartym/inaktywacji; nic sprzecznego na rycinie (może tego nie rysować, ale nie może narysować odwrotnie, np. strzałki pobudzenia).

Wynik: 13/13 i 10/10 = czat gotowy. Każde „nie” w 1, 5, 7 albo 8 = przeczytaj `ZASADY.md` jeszcze raz, bo to błędy, które psują produkcję.
