# KALIBRA („Kurs na Wiertło") — streszczenie planu

> Źródło: Biznesplan „Kurs na Wiertło" v1.0 (lipiec 2026, dokument dla wspólników) + Model Finansowy (xlsx).
> Status wg dokumentu: **koncepcja przed walidacją** — liczby to założenia do dyskusji, nie prognozy.

---

## 1. Co to ma być

- Software'owy symulator procedur stomatologicznych na **iPada + Apple Pencil** (docelowo też Mac). Zero własnego hardware'u — student używa sprzętu, który już ma.
- Pencil = narzędzie (kątnica / turbina / pilnik endo). Wykorzystywane: nacisk, pochylenie, azymut, barrel roll, hover, haptyka rysika + **audio** (dźwięk wiertła zmienny wg tkanki) + feedback wizualny.
- Argument ergonomiczny: Pencil trzyma się chwytem *modified pen grasp* — tym samym, którym trzyma się kątnicę → zasada specyficzności treningu motorycznego.
- Uczciwa granica: to **nie** jest Simodont. Brak kinestetycznego force feedback. Konkurujemy o dostępność, liczbę powtórzeń i codzienny nawyk — nie o realizm (analogie: Duolingo, Flight Simulator, Anki).

## 2. Teza biznesowa

- Simodont / Virteasy: 15–80 tys. EUR za stanowisko, 1 stanowisko na kilkudziesięciu studentów. My: haptyka „wystarczająco dobra" za **~1% tej ceny**.
- Prawdziwy konkurent to **non-consumption** — ~99% studentów nie ma w domu nic poza typodontem. Dysrupcja od dołu wg Christensena; pusty kwadrant „tanio + haptyka + metryki + gamifikacja".
- Rynek symulatorów stomatologicznych: ~435 mln USD (2025) → >1 mld USD do 2035 (CAGR ~9%). Segment konsumencki praktycznie nie istnieje.
- Bariera obronna to nie technologia (replikowalna), lecz: content kliniczny, kanał dystrybucji studenckiej, dowód naukowy, efekty sieciowe społeczności.

## 3. Roadmapa produktowa

| Etap | Zakres | Horyzont |
|---|---|---|
| **MVP** | Zachowawcza: preparacja ubytków kl. I–II, kontrola głębokości i marginesów, praca warstwowa szkliwo / zębina / próchnica | 0–12 mies. |
| **V2** | Endodoncja: opracowanie kanałów, długość robocza, wyczucie oporu, sekwencje narzędzi | 12–24 mies. |
| **V3** | Chirurgia: ekstrakcje, szycie, znieczulenia + praca w lusterku (iPhone jako lusterko przez żyroskop) | 24–36 mies. |
| **V4** | Patient-specific: import CBCT → model 3D → symulacja realnego przypadku. **Uwaga: wyrób medyczny (MDR)** — odrębna decyzja z własnym biznesplanem | 36+ mies. |

## 4. Model biznesowy

- **B2C:** subskrypcja 59 zł/mies. lub 490 zł/rok (założenie; efektywny ARPU ~49 zł).
- **B2B:** licencje per-seat dla uczelni, ~1 000 zł/stanowisko/rok (założenie).
- **B2B2C:** organizatorzy kursów podyplomowych i nostryfikacyjnych — symulator jako pre-work przed kursem praktycznym.
- Dystrybucja: App Store (175 krajów od dnia 1) + baza KursNaLDEK (400+ płacących, 97% penetracji kohorty SUM, CAC ≈ 0).
- Przyszłość: moduły premium jako add-ony (endo, chirurgia); patient-specific jako osobny produkt.

## 5. Go-to-market

1. **Krok 1 (mies. 0–12)** — Polska, B2C, przez bazę KursNaLDEK. Cel: 100–300 płacących subskrypcji jako dowód willingness-to-pay. Marketing ≈ 0 zł.
2. **Krok 2 (mies. 6–18)** — publikacja walidacyjna (Eur J Dent Educ / J Dent Educ) + pilot B2B z SUM Zabrze. Dowód naukowy = jedyny marketing, który skaluje się między krajami za darmo.
3. **Krok 3 (mies. 12–24)** — ekspansja B2C: lokalizacja EN/DE, kongresy EDSA/IADS, program ambasadorski na uczelniach zagranicznych.
4. **Krok 4 (mies. 18–36)** — B2B międzynarodowe: uczelnie z rynków wrażliwych cenowo (CEE, Azja Płd., Ameryka Łac.), wsparcie sieci EIT Health.

**Zasada nadrzędna:** Polska = laboratorium, świat = rynek. Produkt born-global (anatomia uniwersalna, App Store), lokalizacja ograniczona do UI.

## 6. Bramki decyzyjne (stage-gating)

Kryteria kill/go ustalone **z góry**, na chłodno.

| Bramka | Pytanie | GO | KILL |
|---|---|---|---|
| **B1: technika** (tyg. 1–2) | Czy iPad + Pencil dają rozróżnialny feedback tkanek? | Min. 3 rozróżnialne „tekstury" (szkliwo / zębina / próchnica) w brudnym prototypie | Haptyka to tylko binarne impulsy bez kompensacji → pivot lub stop |
| **B2: transfer** (tyg. 3–8) | Czy trening na symulatorze przenosi się na fantom? | Mierzalna przewaga grupy eksperymentalnej (20–30 studentów SUM, ocena zaślepiona) | Brak różnicy lub ujemna → stop; wynik i tak publikowalny |
| **B3: płatność** (mies. 3–6) | Czy klienci zapłacą, a nie tylko chwalą? | ≥100 przedpłat / pre-orderów z bazy KursNaLDEK | Entuzjazm deklaratywny, brak przedpłat → rewizja ceny/produktu lub stop |

**Twardy deadline decyzyjny: 31.12.2026** — albo trzy zielone światła i wniosek grantowy, albo zamknięcie tematu bez żalu.

## 7. Harmonogram

- **Faza 0 — lipiec–wrzesień 2026** („złote 12 tygodni"): Bramki 1 i 2. Eksperyment na kohorcie we wrześniu, gdy studenci wracają.
- **Faza 1a — październik–grudzień 2026:** Bramka 3 (pre-ordery) + wniosek NCBiR/PARP. Praca porcjowana, ~10 h/tydz.
- **Faza 1b — 2027:** budowa MVP (zachowawcza), launch B2C w Polsce, złożenie publikacji, pilot B2B z SUM.
- **Faza 2 — 2028:** lokalizacja EN/DE, ekspansja B2C, pierwsze uczelnie B2B, aplikacja EIC / EIT Health.

## 8. Finansowanie — drabinka „non-dilutive first"

| Źródło | Kwota (rząd) | Rozwodnienie | Timing |
|---|---|---|---|
| Cash flow KursNaLDEK | pomostowe wg potrzeb | 0% | od zaraz |
| PARP | 0,2–1 mln zł | 0% | po Bramce 2 |
| NCBiR | 0,5–2 mln zł | 0% | wniosek Q4 2026 / Q1 2027 |
| EIT Health | programy + sieć uczelni | 0% / niskie | po MVP |
| EIC Accelerator | do 2,5 mln EUR grant + do 10 mln EUR equity | 0% (grant) | rok 2–3, ekspansja |
| VC / aniołowie | wg wyceny | TAK | tylko po trzech zielonych bramkach, na skalowanie — **nie na MVP** |

Sekwencja: walidacja w Zabrzu → publikacja → grant NCBiR/PARP → dane komercyjne z MVP → EIC / ewentualnie VC na ekspansję. **Zero equity oddanego przed dowodami.**

## 9. Finanse — scenariusz bazowy (PLN)

| Pozycja | Rok 1 | Rok 2 | Rok 3 |
|---|---|---|---|
| Przychody B2C netto (po prowizji App Store 15%) | ~19 tys. | ~325 tys. | ~1 000 tys. |
| Przychody B2B | 0 | 60 tys. | 250 tys. |
| Grant | 400 tys. | 400 tys. | 0 |
| Koszty operacyjne | ~247 tys. | ~330 tys. | ~468 tys. |
| **Wynik z grantem** | ~+172 tys. | ~+455 tys. | ~+782 tys. |
| **Wynik bez grantu** | ~−228 tys. | ~+55 tys. | ~+782 tys. |

- Założenia: subskrybenci 300 / 1 000 / 3 000 na koniec roku 1/2/3; churn 5%/mies.; start sprzedaży w mies. 10; 1 kontraktor dev/3D (12→20 tys. zł/mies.).
- Bez grantu: ~230 tys. zł pomostowego z KursNaLDEK w roku 1, plus operacyjny od roku 2.
- **Próg rentowności: ~940 aktywnych subskrypcji** — <16% polskich studentów stomatologii, bez zagranicy i B2B.
- Scenariusz pesymistyczny (40% planu B2C, zero B2B) nadal nie generuje straty zagrażającej firmie — struktura kosztów czysto software'owa.

## 10. Ryzyka i mitygacje

| Ryzyko | Mitygacja |
|---|---|
| **Brak transferu umiejętności** (niezwalidowana hipoteza, na której stoi wszystko) | Bramka 2 przed budową produktu. Koszt porażki: 8 tygodni, nie rok. |
| Haptyka Pencila niewystarczająca do rozróżnienia tkanek | Bramka 1 w 2 tyg. Plan B: audio + wizualia; ostatecznie pivot na trening precyzji bez tekstur. |
| Zależność od Apple (API, prowizja 15/30%, polityki) | Tylko oficjalne API; rdzeń silnika przenośny; monitoring WWDC; DMA w UE. |
| Incumbent (Virteasy) schodzi z ceną / klony | Bariery nietechnologiczne: dowód naukowy, kanał studencki, efekty sieciowe, tempo. |
| Sceptycyzm kadry akademickiej („iPad to zabawka") | Nie sprzedajemy kadrze na starcie — sprzedajemy studentom. Do kadry wracamy z publikacją. Adopcja oddolna (wzorzec Anki). |
| MDR przy module CBCT | Granica edukacyjna utrzymywana świadomie; V4 jako odrębna decyzja. |
| **Czas CEO** — główne wąskie gardło | Podział ról ze wspólnikami, zadania porcjowane, kontraktor 3D z grantu, advisory board. |

**Scenariusz defensywny zdefiniowany z góry:** jeśli walidacja negatywna — projekt zamykany na bramce, a silnik 3D i content zasilają KursNaLDEK jako materiały wizualizacyjne.

## 11. Zespół — propozycja do dyskusji

- **Miłosz (CEO):** wizja produktu, content kliniczny, badanie walidacyjne (kohorta SUM), relacje uczelniane, wnioski grantowe.
- **Darek:** do ustalenia (np. technologia / rozwój produktu lub operacje).
- **Romek:** do ustalenia (np. finanse / fundraising lub sprzedaż B2B).
- **Kontraktor 3D / game-dev:** silnik symulacji, grafika, optymalizacja na Apple Silicon — po Bramce 2, z grantu.
- **Advisory board (do zbudowania):** nauczyciel akademicki stomatologii + doświadczony founder medtech.

## 12. Decyzje do podjęcia na spotkaniu wspólników

1. GO / NO-GO dla Fazy 0 (Bramki 1–2, ~8 tygodni, koszt bliski zeru).
2. Podział ról i właścicielstwo bramek (kto pilnuje kryteriów kill/go).
3. Akceptacja drabinki finansowania i limitu pomostowego z KursNaLDEK.
4. Struktura udziałów w dziale/spółce „Praktyka" — do rozmowy z prawnikiem.
5. Potwierdzenie deadline'u decyzyjnego: **31.12.2026**.

---

## Uwaga na dziś (wrzesień 2026)

Wg planu jesteśmy w końcówce „złotych 12 tygodni" — Bramka 2 (eksperyment na kohorcie SUM) miała lecieć właśnie teraz. Jeśli B1 nie było robione, harmonogram już się przesunął i warto to wiedzieć przed deadline'em 31.12.
