---
id: per-gi
nazwa: "Wskaźnik dziąsłowy GI"
aliasy: [GI, Gingival Index, wskaźnik dziąsłowy, wskaźnik Löego i Silnessa, wskaźnik Loe-Silness]
przedmiot: ldew-periodontologia
temat: PER-05
typ: wskaznik
B: false
strony: "56"
powiazane:
  - { id: per-bop, relacja: roznicuj, opis: "rozległość zamiast nasilenia" }
  - { id: per-pli, relacja: para, opis: "ten sam duet autorów, ocenia płytkę" }
  - { id: per-sbi, relacja: roznicuj, opis: "krwawienie ze szczeliny, skala 0–5" }
  - { id: per-api, relacja: zob, opis: "wskaźnik płytki, nie zapalenia" }
  - { id: per-zapalenie-dziasel, relacja: zob, opis: "rozpoznanie opiera się na BoP" }
pytania: [per-05-027, per-03-025]
karty: [per-05-k001, per-05-k002, per-05-k003]
status: szkic
wersja: "0.1"
---

> [!ZAPAMIETAJ] W jednym zdaniu
> GI ocenia **nasilenie** zapalenia dziąsła w skali 0–3 na podstawie barwy, obrzęku i krwawienia. Nie mierzy płytki ani utraty przyczepu.

## Skala

| Stopień | Obraz dziąsła | Krwawienie |
|---|---|---|
| 0 | prawidłowe | brak |
| 1 | łagodne zapalenie: niewielka zmiana barwy, niewielki obrzęk | brak przy sondowaniu |
| 2 | umiarkowane zapalenie: zaczerwienienie, obrzęk, połysk | przy sondowaniu |
| 3 | ciężkie zapalenie: znaczne zaczerwienienie i obrzęk, owrzodzenia | skłonność do samoistnego |

Granicą między 1 a 2 jest krwawienie przy sondowaniu. Miejsce z wynikiem 2 lub 3 to miejsce krwawiące.

## Jak się liczy

- Dziąsło przy zębie dzieli się na 4 okolice: brodawka dystalno-przedsionkowa, brzeg przedsionkowy, brodawka mezjalno-przedsionkowa, cały brzeg językowy.
- GI zęba to średnia z 4 okolic. GI pacjenta to średnia z badanych zębów.
- Bada się wszystkie zęby albo 6 wskaźnikowych: 16, 12, 24, 36, 32, 44.
- Średnia 0,1–1,0 to zapalenie łagodne, 1,1–2,0 umiarkowane, 2,1–3,0 ciężkie.

> [!LANCUCH] Dlaczego stopnie rosną właśnie tak
> Płytka przy brzegu dziąsła → odpowiedź zapalna w tkance łącznej → rozszerzenie naczyń i wzrost ich przepuszczalności → zaczerwienienie i obrzęk (GI 1) → mikroowrzodzenia nabłonka szczeliny → krwawienie po dotknięciu sondą (GI 2) → krwawienie samoistne i owrzodzenia (GI 3).

> [!ANALOGIA] Termometr i mapa
> GI działa jak termometr: mówi, jak mocno „grzeje" zapalenie w badanym miejscu. **BoP** działa jak mapa: mówi, w ilu miejscach w ogóle się pali.

> [!PULAPKA] Co łatwo pomylić
> - Nasilenie a rozległość. GI i **SBI** stopniują, jak ciężkie jest zapalenie. Rozległość mierzy **BoP** jako odsetek krwawiących miejsc.
> - Löe i Silness a Silness i Löe. GI (1963) ocenia dziąsło. **PlI** (1964) ocenia płytkę. Ta sama skala 0–3, te same nazwiska w odwrotnej kolejności.
> - Rozpoznanie. Klasyfikacja 2017 rozpoznaje zapalenie dziąseł po BoP ≥ 10% miejsc, a nie po wartości GI.
> - Palacze. Wskaźniki nasilenia zapalenia są u nich niższe niż u niepalących mimo większej destrukcji przyzębia, bo nikotyna maskuje krwawienie.

> [!SPRAWDZ]
> 1. Dziąsło jest zaczerwienione i obrzęknięte, przy sondowaniu nie krwawi. Jaki stopień GI?
> 2. Który wskaźnik powie Ci, czy zapalenie dziąseł jest zlokalizowane, czy uogólnione?

> [!ODPOWIEDZ]
> 1. GI 1. Stopień 2 wymaga krwawienia przy sondowaniu.
> 2. BoP: 10–30% miejsc to postać zlokalizowana, powyżej 30% uogólniona. GI opisuje nasilenie, nie zasięg.

## Źródła

- Górska R. (red.). Periodontologia. Podręcznik dla studentów i do LDEK. Wyd. 3.1. Edra Urban & Partner, Wrocław 2022. Rozdz. 5, s. 56.
- Löe H., Silness J. Periodontal disease in pregnancy I. Prevalence and severity. Acta Odontol Scand 1963;21:533–551.
- Löe H. The Gingival Index, the Plaque Index and the Retention Index Systems. J Periodontol 1967;38(6):610–616.

## Uwagi redakcyjne (nie do publikacji)

- Skalę 0–3 i miejsce w podręczniku wziąłem z prezentacji „Periodontologia 2" (slajd 33, s. 56 Górskiej). Sposób liczenia, zęby wskaźnikowe i progi średniej podaję za pracami Löego; do potwierdzenia, czy podręcznik podaje je tak samo.
- W banku pytań z periodontologii nie ma dziś pytania wprost o GI. Dwa podpięte pytania dotyczą różnicy nasilenie/rozległość (per-05-027) i wpływu palenia na wskaźniki zapalenia (per-03-025). To zlecenie dla fabryki pytań.
- Hasła `per-bop`, `per-pli`, `per-sbi`, `per-api`, `per-zapalenie-dziasel` jeszcze nie istnieją.
- Status: szkic, przed recenzją kliniczną.
