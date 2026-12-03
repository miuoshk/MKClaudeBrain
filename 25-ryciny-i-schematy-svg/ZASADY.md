# Schematy w podręczniku i hasłach: standard (v2, 29.11.2026)

Czytaj, zanim narysujesz jakikolwiek schemat. Wszystko o rycinach i schematach leży w repo `miuoshk/MKClaudeBrain`, w folderze `25-ryciny-i-schematy-svg/`: ten plik, biblioteka `zsvg/` (`zsvg.py`, `qa.py`, briefy, wzorce), `kit-v2/` (jak powstały wykłady i ich schematy) i `inne-systemy/` (mapa ciała, ryciny GPT, ryciny marki). Jak powstały wykłady: `kit-v2/README.md`, źródła na Macu w `~/Downloads/Claude prezentacje/KursLDEW_zrodla/`.

## Jedna gramatyka w całym kursie

Wykłady (kit_v2), schematy w podręczniku (`::schemat`) i `zsvg.py` v2 używają tych samych rodzajów pól (INSTRUKCJA kursu §8):
- stan, struktura: białe pole, obwódka mgła (`bx`);
- proces (enzym, receptor, przemiana): szron, obwódka mech (`en`);
- skutek, objaw: ciepłe pole `#F6F1E1` (`pr`);
- lek, czynnik szkodliwy: pigułka `#F3D9D2` z tekstem `#8F2F22` (`drug()`);
- postępowanie, decyzja: butelka, tekst krem (`po`);
- strefa `#F1ECDD` z etykietą wersalikami (`zone`).

Strzałka ciągła = prowadzi do, kreska poprzeczna = lek albo czynnik hamuje, przerywana = sprzężenie zwrotne albo droga opcjonalna (ujemne sprzężenie / hamowanie fizjologiczne dostaje etykietę „(−)”). Bursztyn tylko jako złota kropka. Kontrakt formatu jest w repo KursNaLDEK: `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` §4.2, §5, §13.

## Najpierw sprawdź, czy w ogóle trzeba rysować SVG

1. Blok wizualny z wykładu (łańcuch, kroki, tabela, schemat z prezentacji): `::schemat{wyklad czesc blok}`. Rysuje go aplikacja z `content/_schematy/` (`npm run podrecznik:schematy`). Nie rysujesz go.
2. Szlak metaboliczny: zawsze `::szlak{id}` z `content/_szlaki/<id>.json`, także z lekami i truciznami (warstwa „Leki i trucizny”, efektory `grupa: lek|trucizna`). Układ jest w danych, kolory w `szlaki.css`. Brakujący szlak dopisujesz jako nowy JSON, nie jako SVG.
3. Drzewo decyzji: `::algorytm{id}` z `content/<przedmiot>/algorytmy/<id>.json`.
4. Wzór, reakcja: KaTeX z mhchem (`$\ce{…}$`), nie SVG.
5. Dopiero gdy nic z tego nie pasuje (mechanizm, punkt uchwytu leku, wykres, oś), rysujesz własny SVG i wstawiasz go przez `::rycina{id}`.

Nowy schemat w przedmiocie klinicznym: zawsze jako nowy slajd `schemat` (graf na siatce 12 × 6, `kit-v2/kit_v2/SCHEMA.md`) w `part*.mjs` wykładu. Dopisz go w repo `content/<przedmiot>/wyklad/<W>/` i w źródle na Macu, potem `npm run podrecznik:schematy` i `::schemat{wyklad czesc blok}`. Wtedy rysuje go ten sam silnik co resztę przedmiotu. Jedyny wyjątek w klinicznych: schemat, którego sednem są punkty uchwytu leków. `zsvg` służy więc do: farmakologii, biochemii poza szlakami (wykres, oś, mechanizm, którego nie da się zapisać jako szlak) i punktów uchwytu leków.

Wyjątki przedmiotowe:
- anatomia: ryciny topograficzne wycinamy z polskiego Nettera (wyd. 7, główne źródło), z Bochenka tylko wtedy, gdy Netter nie ma czytelnej ryciny; cała tablica bez przeróbek, licencja `quote` (decyzja 29.11.2026). Do tego nasze schematy SVG (`zsvg` v2) tam, gdzie schemat tłumaczy lepiej niż tablica: rozgałęzienia i składowe (splot ramienny, lędźwiowy, krzyżowy), drzewa gałęzi nerwów (V, VII) i naczyń, unerwienie mięśni, połączenia i drogi. Schemat to własny układ logiczny, nigdy przerysowana tablica (decyzja 29.11.2026, wieczór);
- fizjologia: stomatologia wycina z Traczyka albo Górskiego, lekarski z Konturka (wyd. 3, Edra 2019; wycinarka `scripts/ryciny/fizjologia/wytnij.py`, podgląd strony z siatką `strona.py`); cytat z błędem druku widocznym na obrazie wycofujemy (03.12.2026);
- immunologia: wycinamy z Gołąba (wyd. 8, licencja `quote`, limit startowy 120), a `zsvg` v2 tam, gdzie Gołąb nie ma ryciny (głównie immunodiagnostyka); eikozanoidy jako `::szlak` (29.11.2026);
- kliniczne: najpierw schematy i skany z prezentacji Miłosza, brakujący schemat jako slajd `schemat` (wyżej).

Nigdy nie przerysowujemy ryciny z książki 1:1 i nie generujemy zdjęć klinicznych.

## Własny SVG (`::rycina`), krok po kroku

1. Skrypt `src/<TEMAT>.py` z `zsvg.py` v2. Źródłem prawdy jest skrypt, SVG nie edytujesz ręcznie.
2. `qa.py`: `OK` i zero ostrzeżeń `~ UWAGA (Arial)`. Potem trzeba obejrzeć PNG po każdej zmianie.
3. Do `content/ryciny/<przedmiot>/` trafiają dwa pliki:
   - `<id>.svg`;
   - `<id>.json` z polami: `id`, `plik`, `opis`, `alt`, `podpis`, `pinezki: []`, `nakladki: []`, `licencja: "own"`, `status: "draft"`, `zrodlo: {narzedzie, merytorycznie}`, `zamowienie: {kategoria: "schemat"}`. Wzór: `content/ryciny/biochemia/bch-01-schemat-davenport.json`.
4. `npm run podrecznik:figures -- --subject <przedmiot> --local --opublikuj`. Skrypt rasteryzuje SVG przez sharp do WebP 1x/2x na białym tle.
5. W rozdziale `::rycina{id="…"}` jako osobny akapit, potem `npm run podrecznik:check` bez `E-FIG`.

**Ważne:** w podręczniku SVG jest obrazkiem, a nie wstawką inline. Motyw `var(--d-*)` tam nie działa, więc uczeń widzi kolory zapasowe z pliku (w v2 są z marki 1.0). Tekst renderuje się fontem z maszyny, na której działa skrypt. Jeśli nie ma tam Hanken Grotesk, będzie to Arial albo podobny font, dlatego ostrzeżenia `~ UWAGA (Arial)` muszą zejść do zera. Inline z `var(--d-*)` działa tylko w notatkach farmakologii (`![podpis](plik.svg)`).

## Zasady rysowania (skrót; całość w `zsvg/BRIEF-RYCINY.md`)

- Kolory tylko klasami `zsvg` (wyżej: gramatyka), bez żadnego koloru wpisanego na sztywno i bez bursztynu. Biała plansza.
- Strzałki:
  - ciemny grot: przemiana, przepływ;
  - czerwona poprzeczka: lek hamuje;
  - czerwony grot: lek pobudza;
  - linia przerywana: sprzężenie zwrotne albo droga opcjonalna; ujemne sprzężenie / hamowanie fizjologiczne z etykietą „(−)”.
- Lek łączy się linią z dokładnym punktem uchwytu.
- Wymiary: viewBox szeroki na 780–820 px, siatka 8 px, tekst co najmniej 11,5 px, linie pod kątem prostym, grot na krawędzi pudełka.
- Język: polski, nazwy z książki bazowej, indeksy w Unicode. Każda rycina ma `title` i `desc` na 2–4 zdania.
- Treść musi zgadzać się z rozdziałem. Błąd w rozdziale zgłaszasz, nie poprawiasz go w rycinie.
- Recenzję robi agent, który nie rysował (`zsvg/BRIEF-RECENZJA.md`).
- Podpis: najpierw co pokazuje. Własna rycina nie ma podpisu źródła.

## Czego nie brać za wzór

- 236 automatycznych schematów blokowych w Hanken (`content/ryciny/<kliniczne>/`, status draft) zdjęto 16.11 jako nieczytelne.
- Schematy biochemii (84) powstały innym skryptem, w DM Sans i starej palecie.
- Ryciny farmakologii (77) są w `zsvg` v1 (Carlito, stare kolory). Poprawiasz je tylko v1, a nowe rysujesz w v2.
- Węzły mapy ciała (Kontrakt SVG v1.1, Servier: `inne-systemy/MAPA-CIALA-HANDOFF.md`), ryciny zamawiane u GPT (`inne-systemy/WYTYCZNE-GPT-RYCINY.md`) i ryciny marki (potrace z domeny publicznej, `inne-systemy/RYCINY-MARKI-POTRACE-README.md`, maska `rycina-ink`) to osobne systemy.
