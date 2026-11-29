# Schematy w podręczniku i hasłach: standard (v2, 29.11.2026)

Czytaj, zanim narysujesz jakikolwiek schemat. Pełny pakiet (biblioteka `zsvg.py`, `qa.py`, briefy, wzorce) leży w repo `miuoshk/MKClaudeBrain`, w folderze `20-kurs-na-ldek/ryciny-svg/`. Kontrakt formatu jest w repo KursNaLDEK: `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` §4.2, §5, §13.

## Najpierw sprawdź, czy w ogóle trzeba rysować SVG

1. Blok wizualny z wykładu (łańcuch, kroki, tabela, schemat z prezentacji): `::schemat{wyklad czesc blok}`. Rysuje go aplikacja z `content/_schematy/` (`npm run podrecznik:schematy`). Nie rysujesz go.
2. Szlak metaboliczny: `::szlak{id}` z `content/_szlaki/<id>.json`. Układ jest w danych, kolory w `szlaki.css`.
3. Drzewo decyzji: `::algorytm{id}` z `content/<przedmiot>/algorytmy/<id>.json`.
4. Wzór, reakcja: KaTeX z mhchem (`$\ce{…}$`), nie SVG.
5. Dopiero gdy nic z tego nie pasuje (mechanizm, punkt uchwytu leku, wykres, oś), rysujesz własny SVG i wstawiasz go przez `::rycina{id}`.

Przedmioty, w których nic nie rysujemy:
- anatomia: wycinamy z Bochenka i polskiego Nettera;
- fizjologia: wycinamy z Traczyka albo Górskiego;
- kliniczne: najpierw schematy i skany z prezentacji Miłosza.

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

## Zasady rysowania (skrót; całość w BRIEF-RYCINY.md)

- Kolory tylko klasami `zsvg`, bez żadnego koloru wpisanego na sztywno i bez bursztynu. Biała plansza.
- Pudełka:
  - `bx`: struktura, substrat;
  - `en`: enzym, receptor, kanał;
  - `pr`: produkt, efekt;
  - `drug()`: lek.
- Strzałki:
  - ciemny grot: przemiana, przepływ;
  - czerwona poprzeczka: lek hamuje;
  - czerwony grot: lek pobudza;
  - linia przerywana z „(−)”: hamowanie fizjologiczne.
- Lek łączy się linią z dokładnym punktem uchwytu.
- Wymiary: viewBox szeroki na 780–820 px, siatka 8 px, tekst co najmniej 11,5 px, linie pod kątem prostym, grot na krawędzi pudełka.
- Język: polski, nazwy z książki bazowej, indeksy w Unicode. Każda rycina ma `title` i `desc` na 2–4 zdania.
- Treść musi zgadzać się z rozdziałem. Błąd w rozdziale zgłaszasz, nie poprawiasz go w rycinie.
- Recenzję robi agent, który nie rysował (BRIEF-RECENZJA.md).
- Podpis: najpierw co pokazuje. Własna rycina nie ma podpisu źródła.

## Czego nie brać za wzór

- 236 automatycznych schematów blokowych w Hanken (`content/ryciny/<kliniczne>/`, status draft) zdjęto 16.11 jako nieczytelne.
- Schematy biochemii (84) powstały innym skryptem, w DM Sans i starej palecie.
- Ryciny farmakologii (77) są w `zsvg` v1 (Carlito, stare kolory). Poprawiasz je tylko v1, a nowe rysujesz w v2.
- Węzły mapy ciała (Kontrakt SVG v1.1, Servier) i ryciny marki (potrace z domeny publicznej, `docs/ryciny/`, maska `rycina-ink`) to osobne systemy.
