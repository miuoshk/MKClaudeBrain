> **Zmiana 15.11.2026:** zdjęć klinicznych, RTG i zdjęć z zabiegów nie generujemy. Bierzemy je z otwartych licencji (`HARVEST/`). GPT robi anatomię, sprzęt i histologię. Style „kliniczne”, „rtg” i „technika” poniżej zostają tylko dla planu B (schemat zamiast zdjęcia).

# Wytyczne dla GPT: ryciny podręcznika Kurs na LDEK

Wersja 1.0 · 15.11.2026. Dotyczy wszystkich obrazów generowanych przez GPT (ChatGPT albo API `gpt-image`) do podręcznika. Krótka wersja do wklejenia w instrukcje projektu ChatGPT: `INSTRUKCJA-PROJEKTU-CHATGPT.md`.

## 1. Zasady, których nie łamiemy

1. **Wejście to tylko tekst** (prompt z zamówienia) albo plansza z domeny publicznej (ilustrator nie żyje od ponad 70 lat, np. Gray 1918 / H.V. Carter). **Nigdy** nie wklejamy do GPT ryciny ani zdjęcia z podręcznika (Neville, Rahnama, Górska, Netter, Lindhe…), także „jako inspiracji” albo „w innym stylu”.
2. **Na obrazie nie ma żadnego tekstu**: liter, cyfr, strzałek z podpisami, skal, nazw, dat, logo, znaków wodnych. Etykiety dokładamy sami jako warstwę.
3. **Zero osób rozpoznawalnych**: bez twarzy powyżej linii nosa, bez oczu, tatuaży, biżuterii, znamion, imion na opaskach. Zdjęcia kliniczne kadrujemy do jamy ustnej i warg.
4. **Bez imitacji znanych stylów** („w stylu Nettera”, „jak w Sobotcie”). Styl jest nasz: opisany niżej.
5. **Jedna rycina = jeden obraz.** Atlas z kilkoma zdjęciami to kilka zamówień, każde z osobnym id.
6. Obraz, który wygląda łudząco jak konkretna rycina z podręcznika (ten sam kadr, ta sama kompozycja), odrzucamy, nawet jeśli jest poprawny.

## 2. Plansza i paleta

Rycina zawsze stoi na **białej planszy** (#FFFFFF), także w ciemnym motywie aplikacji. Paleta z brandbooka (tokeny planszy):

| Rola | Kolor | Uwagi |
|---|---|---|
| tło planszy | #FFFFFF | czysta biel, bez winiety |
| kontur główny | #002A27 | `plate-ink`, linie 2–3 px przy 1536 px szerokości |
| linie drugoplanowe | #367368 | `plate-ink-2`, struktury w tle, linie pomocnicze |
| kość | #F1E6D6, cień #E6D6BE | ciepły krem |
| szkliwo | #FFFFFF z konturem #002A27 | lekki połysk dozwolony |
| zębina | #EFDDA9 | |
| miazga, tkanka bogata w naczynia | #D9663F | stonowany, nie jaskrawy |
| dziąsło, błona śluzowa | #E7A992, ciemniejsza #D98C76 | jedyny „różowy” w rysunkach |
| tętnica | #B03A2E | |
| żyła | #1F5F8B | |
| nerw | #C9A84C | złoto marki, kontur #8A6A1C |
| gruczoł, tkanka miękka głęboka | #E4EEEA, #F2F7F5 | |
| podświetlenie (miejsce zabiegu, zmiana) | #C9A84C, krycie ok. 35% | jedno miejsce na rycinę |

Zakazane: gradienty dekoracyjne, neon, fiolet i niebieski jako akcent (poza żyłą), cienie rzucane na tło, efekty 3D „plastikowe”.

## 3. Sześć stylów (pole `kategoria` w zamówieniu)

### A. `anatomia` · rysunek anatomiczny
Płaska ilustracja medyczna w stylu edukacyjnym, czyste kontury #002A27, wypełnienia z palety, cieniowanie jednym stopniem (cel-shading), bez tekstur. Widok podany w zamówieniu (przyśrodkowy, boczny, przekrój strzałkowy, okluzyjny). Proporcje anatomiczne dorosłego, chyba że zamówienie mówi o dziecku. **15% pustego marginesu po prawej i u dołu** na etykiety.

### B. `technika` · etap zabiegu
Styl jak A. Jeden etap na obraz (sekwencja = kilka zamówień). Narzędzia uproszczone, bez marek. Ręce operatora w rękawiczkach w kolorze #E4EEEA, bez twarzy i zegarków. Podświetlenie złotem miejsca działania.

### C. `kliniczne` · zdjęcie kliniczne (ilustracyjne)
Fotorealistyczne zdjęcie wewnątrzustne albo okolicy ust, makro, lampa pierścieniowa, neutralny balans bieli, retraktory albo lusterko jeśli naturalne dla ujęcia, ślina i drobne niedoskonałości dozwolone (realizm). Kadr: zęby, dziąsła, błona śluzowa, wargi; bez oczu i nosa. Tło poza jamą ustną neutralne. **Podpis w aplikacji zawsze zawiera „Ilustracja, nie zdjęcie pacjenta”** (dodajemy sami).

### D. `rtg` · obraz radiologiczny (ilustracyjny)
Skala szarości, konwencja radiologiczna (struktury cieniujące jasne, przejaśnienia ciemne), typ podany w zamówieniu: zdjęcie wewnątrzustne zębowe, skrzydłowo-zgryzowe, pantomogram, cefalogram boczny, przekrój CBCT. Bez znaczników L/P, bez dat, nazwisk, linijek. Szum i ziarno jak w prawdziwym detektorze, bez przesadnej ostrości.

### E. `histologia` · obraz mikroskopowy (ilustracyjny)
Preparat w mikroskopie świetlnym, barwienie HE (różowa eozyna, fioletowa hematoksylina), chyba że zamówienie mówi inaczej (np. PAS, srebrzenie). Powiększenie z zamówienia (×40, ×100, ×400). Architektura tkanki zgodna z opisem: warstwy nabłonka, granica nabłonek–blaszka właściwa, komórki naciekowe. Bez paska skali i tekstu. Okrągłe pole widzenia **nie**: pełny prostokątny kadr.

### F. `sprzet` · narzędzie, materiał, aparat
Zdjęcie produktowe albo render na białym tle bez cienia rzucanego, światło studyjne, jedno narzędzie albo zestaw podany w zamówieniu, **bez nazw producentów i logo**, bez opakowań z napisami. Aparaty ortodontyczne i protezy na modelu gipsowym albo samodzielnie, zgodnie z zamówieniem.

### Schematy (`schemat`)
**Nie zamawiamy u GPT.** Wykresy, klasyfikacje, tabele i łańcuchy rysuje kod (SVG z danych slajdu). W zamówieniach mają oznaczenie „kod, nie GPT”.

## 4. Format pliku

- Rozmiar z zamówienia: `1536x1024` (domyślnie), `1024x1024` (sprzęt), `1024x1536` (pion, jeśli zamówienie tak mówi).
- PNG, sRGB, bez przezroczystości (biała plansza).
- **Nazwa pliku = id zamówienia**, np. `chir-c2-005.png`. Wariant poprawiony: `chir-c2-005-v2.png` (importer bierze najwyższy).
- Obok pliku opcjonalnie `chir-c2-005.provenance.json`: `{"model":"gpt-image-…","proby":3,"wejscie":"opis","uwagi":"…"}`.

## 5. Jak budować prompt z zamówienia

Każde zamówienie w `ZAMOWIENIA/*.md` ma gotowy prompt. Jeśli piszesz własny, kolejność jest stała:

```
Rycina <id>. Styl: <kategoria wg wytycznych Kurs na LDEK>.
Przedstaw: <co dokładnie, jeden obiekt albo jedna scena>.
Widok i kadr: <widok, kadr, proporcje>.
Szczegóły merytoryczne: <3–6 faktów, które muszą być widoczne>.
Czego ma nie być: tekst, cyfry, strzałki, logo, twarz, znak wodny.
Format: <rozmiar>, biała plansza.
```

## 6. Kontrola po wygenerowaniu (zanim plik trafi do importu)

- [ ] zgodność merytoryczna z promptem (struktury, strona, ząb wg FDI, stadium),
- [ ] brak tekstu i znaków (powiększ narożniki),
- [ ] brak rozpoznawalnej osoby,
- [ ] paleta i biała plansza (rysunki), realistyczne barwy (zdjęcia, RTG, histologia),
- [ ] nie przypomina konkretnej ryciny z podręcznika,
- [ ] nazwa pliku = id.

Akceptację merytoryczną robi lekarz albo Miłosz w panelu redakcji. Zdjęcia kliniczne, RTG i histologia wygenerowane przez AI są ilustracjami: w podpisie zawsze „Ilustracja”, nigdy „przypadek pacjenta”.

## 7. Uwaga merytoryczna (do świadomej decyzji)

Generowane zdjęcia kliniczne, RTG i preparaty histologiczne wyglądają wiarygodnie, ale model potrafi dodać szczegół, którego w danej chorobie nie ma (np. zły wzór naciekania w preparacie, nierealny obraz kostny). Dlatego: akceptacja przez lekarza dla kategorii `kliniczne`, `rtg`, `histologia` jest obowiązkowa, a obraz z wątpliwością idzie do poprawki, nie do publikacji. Dawniejsza zasada z fabryki prezentacji („obrazy medyczne z AI zakazane”) została zmieniona decyzją z 15.11.2026: wolno, pod warunkiem oznaczenia jako ilustracja i recenzji.
