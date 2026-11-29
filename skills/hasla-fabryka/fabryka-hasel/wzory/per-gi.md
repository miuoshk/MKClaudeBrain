---
id: per-gi
nazwa: "Wskaźnik dziąsłowy GI"
aliasy: [GI, Gingival Index, wskaźnik dziąsłowy, wskaźnik Löego i Silnessa, wskaźnik Loe-Silness]
przedmiot: ldew-periodontologia
temat: PER-05
typ: wskaznik
B: false
strony: ""
poza_podrecznikiem: true
powiazane:
  - { id: per-bop, relacja: roznicuj, opis: "rozległość zamiast nasilenia" }
  - { id: per-pli, relacja: para, opis: "ten sam duet autorów, ocenia płytkę" }
  - { id: per-sbi, relacja: roznicuj, opis: "stopniuje krwawienie ze szczeliny dziąsłowej" }
  - { id: per-api, relacja: zob, opis: "wskaźnik płytki, nie zapalenia" }
  - { id: per-zapalenie-dziasel, relacja: zob, opis: "rozpoznanie opiera się na BoP" }
pytania: [per-05-027, per-03-025, cem-p09s1-110]
pytania_glowne: []
karty: [per-05-k001, per-05-k002, per-05-k003]
status: zatwierdzone
zatwierdzil: Claude
zatwierdzono: "2026-11-13"
podstawa: "piśmiennictwo źródłowe (hasło spoza podręcznika)"
wersja: "1.0"
---

> [!ZAPAMIETAJ] W jednym zdaniu
> GI ocenia **nasilenie** zapalenia dziąsła w skali 0–3 na podstawie barwy, obrzęku i krwawienia. Nie mierzy płytki ani utraty przyczepu.

> [!POZA] Poza podręcznikiem
> Rozdział 5 podręcznika Górskiej (s. 53–65) nie opisuje GI. Wymienia PI, PCR, API i BoP. GI pochodzi z piśmiennictwa źródłowego.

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

- Löe H., Silness J. Periodontal disease in pregnancy I. Prevalence and severity. Acta Odontol Scand 1963;21:533–551.
- Löe H. The Gingival Index, the Plaque Index and the Retention Index Systems. J Periodontol 1967;38(6):610–616.
- Progi BoP do porównania: Górska R. (red.). Periodontologia. Podręcznik dla studentów i do LDEK. Wyd. 3.1. Edra Urban & Partner, Wrocław 2022. Rozdz. 5, s. 56.

## Uwagi redakcyjne (nie do publikacji)

- Sprawdzone z tekstem rozdziału 5 Górskiej: GI tam nie występuje. Pozostałych rozdziałów pod tym kątem nie przeszukałem.
- Skala 0–3 jest w prezentacji „Periodontologia 2" (slajd 33) z odwołaniem do Löego i Silnessa. Sposób liczenia, zęby wskaźnikowe i progi średniej podaję za pracami Löego.
- W banku pytań z periodontologii nie ma pytania wprost o GI, co zgadza się z tym, że nie ma go w rozdziale. Podpięte pytania dotyczą różnicy nasilenie/rozległość (per-05-027), wpływu palenia na wskaźniki zapalenia (per-03-025) oraz GI jako błędnej odpowiedzi w pytaniu o kryterium różnicujące zapalenie dziąseł i przyzębia (cem-p09s1-110).
- Hasła `per-bop`, `per-pli`, `per-sbi`, `per-api`, `per-zapalenie-dziasel` jeszcze nie istnieją.
- Sprawdzone 13.11.2026 w pracy Löego (1967) i źródłach wtórnych: kryteria 0–3, cztery okolice dziąsła, zęby 16, 12, 24, 36, 32, 44, progi średniej. Konsensus 2017 rzeczywiście zastąpił GI wskaźnikiem BoP jako kryterium rozpoznania zapalenia dziąseł.
