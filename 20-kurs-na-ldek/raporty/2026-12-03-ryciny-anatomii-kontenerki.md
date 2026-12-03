# Ryciny anatomii: łaciński Netter i Bochenek z polskimi kontenerkami (02–03.12.2026)

Zlecenie Miłosza: wszystkie ryciny z polskiego Nettera zastąpić tablicami z *Atlas of Human Anatomy: Latin Terminology* (wyd. 7, Elsevier 2019), łacińskie nazwy przykryć estetycznymi kontenerkami z polskimi; na rycinach Bochenka przykryć łacinę, reszta bez zmian. Pilot (tabl. 59 + Bochenek ryc. 221) zaakceptowany, potem „zrób wszystko autonomicznie”.

## Wynik
- 106 tablic Nettera (115 rycin w katalogu; tabl. 114 obsługuje dwie ryciny) i 9 rycin Bochenka z kontenerkami. `lit-ana-rdz-droga-bolu` nie ma łaciny, zostaje. `lit-ana-jam-zeby` był tylko w wycinkach (nie ma go w katalogu ani w rozdziałach), wyrenderowany, nie wgrany.
- Repo: PR [#362](https://github.com/miuoshk/KursNaLDEK/pull/362): JSON-y rycin (źródło → wydanie łacińskie, strona, kadr 300 dpi), reguła `quoteSources` + testy, etykiety w `docs/anatomia/ryciny/kontenerki/`.
- Kontrole: `podrecznik:check` 0 błędów, `test:content` 19/19, spec `quoteSources` 6/6, wgranie na sucho: 115.
- **Wgrane na prod 03.12** po zgodzie Miłosza (pierwsza próba zablokowana przez tryb Auto). Kontrola w bazie: 106 podpisów „Latin Terminology…; polskie nazwy”, 9 Bochenka z dopiskiem, 0 starych z polskiego wydania, 116 published. Komenda: wgranie na prod (`npm run podrecznik:figures -- --subject anatomia --literatura ~/ryciny-anatomia-pl --opublikuj --prod`). W PR dodatkowo `ws` 8.22.0 → 8.23.1 w lockfile (nowe ostrzeżenie npm audit GHSA-37g9-w4hg-h9qr blokowało CI).

## Jak
1. Ekstrakcja: łacińskie napisy to warstwa tekstu PDF (Optima), rysunek to raster; dla każdej tablicy OCR polskiego wydania jako słownik nazw.
2. Tłumaczenie: 8 agentów, rycinami Bochenka zajmował się osobny agent. Zasady: mianownictwo polskiego Nettera i Bochenka, pełne słowa, bez łączenia różnych struktur w jeden kontenerek, bez nowych eponimów.
3. Renderer (`25-ryciny-i-schematy-svg/kontenerki/src/`) dopracowywany w trakcie na podstawie uwag agentów:
   - tryb zwarty w gęstych kolumnach;
   - łamanie na 2 linie i jawne łamanie `|`;
   - wiersz linii przy wielowierszowej łacinie;
   - przesuwanie do punktu styku i kropka w punkcie styku;
   - naprawa kolizji przez ponowne ułożenie sąsiadów;
   - usuwanie nagłówka i stopki strony;
   - grafika wektorowa w kadrze;
   - poprawny pomiar szerokości tekstu.
4. Niezależna recenzja (4 agentów, 116 rycin): kilkadziesiąt poprawek treści i położenia, m.in.:
   - „kulszowo-odbytniczy”, „chrząstka ziarnowata”, „obrąbek panewkowy” (Bochenek);
   - „splot szyjno-tętniczy” zamiast błędnego „splotu szyjnego”;
   - Th zamiast T;
   - udział niestały w splocie ramiennym w nawiasie kwadratowym zamiast czerwieni.

## Błędy łacińskiego wydania poprawione w polskich etykietach
- tabl. 290: „A. gastrica dextra” na górze → tętnica żołądkowa lewa;
- 234: A./V. brachiocephalica przy nerwie przeponowym → tętnica i żyła osierdziowo-przeponowa;
- 255: „m. obliqui externi does not split” → wewnętrznego;
- 520: drugi „Retinaculum fibulare superius” → dolny;
- 137: drugi „Ganglion superius n. vagi” → zwój dolny;
- 43: Concha/Meatus medius w widoku przez wziernik → dolne.

## Do decyzji Miłosza
- Formy skrócone w kilku miejscach, wymuszone przez miejsce:
  - „m. tarczowo-nalewkowy” (tabl. 91);
  - „m. prosty przyśrodkowy” (96);
  - „pęcherzyk Graafa” (355);
  - krótkie nazwy jąder móżdżku pod klamrą (126).
- Pozostałe drobiazgi z recenzji:
  - linie przechodzące pod szerszymi polskimi kontenerkami (412, 140, 66, 419);
  - kilka miejsc z linią 7–15 pt od kontenerka (355, 489, 490).
- Polskie podpisy w oryginale Bochenka (miednica żeńska) mają inny krój niż kontenerki; zgodnie z „reszta bez zmian” zostają.
