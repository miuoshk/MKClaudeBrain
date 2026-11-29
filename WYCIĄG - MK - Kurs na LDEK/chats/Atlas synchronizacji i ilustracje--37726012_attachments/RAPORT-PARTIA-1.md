# Mapa ciała: raport partii 1 (10.10.2026)

Artifact „Mapa ciała” (ten sam link co w partii 0), wersja 2. Komputer: `Claude outputs/mapa/`. Projekt: `claude/mapa/partia1/`.

## Co doszło (7 nowych węzłów, razem 13)
- **L2 `patogeny`**: siatka 9 medalionów Servier: bakteria ›, HIV ›, grypa, SARS-CoV-2 i wirusy RNA, herpeswirusy, wirusy hepatotropowe, grzyby, pierwotniaki, robaki. Każdy medalion ma listę celów z atlasu. Medalion „patogeny” na L1 otwiera teraz ten węzeł.
- **L3 `bakteria`** (Microbiology): ściana komórkowa (z maską: bez błony i cytoplazmy), błona cytoplazmatyczna, cytoplazma (foliany, prekursory peptydoglikanu), rybosomy 70S, nukleoid.
- **L3 `hiv`**: gp120 (CD4, CCR5), gp41 (fuzja), kapsyd i proteaza, RNA z RT i integrazą.
- **L2 `mozg`**: złożenie dwóch przekrojów (strzałkowy i czołowy). Hotspoty:
  - przekrój strzałkowy: kora ›, podwzgórze, przysadka, pień i rdzeń ›;
  - przekrój czołowy: jądra podstawy ›, wzgórze, hipokamp.
  - Hotspot L1 „mózg” otwiera ten węzeł.
- **L3 synapsy** (baza Servier Neural-cells z ikonami enzymów, transporterów, receptorów i kanałów z Receptors-channels):
  - `synapsa-dopaminergiczna`: TH, DDC, VMAT2, MAO-B, DAT, autoreceptor D₂, D₁, D₂/D₃, COMT;
  - `synapsa-serotoninergiczna`: TPH, AADC, VMAT2, MAO-A, SERT, autoreceptor 5-HT₁A, 5-HT₂A/₂C, 5-HT₁A/₄/₇, 5-HT₃ (kanał);
  - `synapsa-gaba`: GAD, kanał Na⁺ (filtr: leki przeciwpadaczkowe i ośrodkowe), kanał Ca²⁺ α₂δ, GABA-B (pre i post), SV2A, transaminaza GABA, GAT-1, GABA-A.
- **Narzędzia**:
  - `compbuild.py`: węzeł złożony z wielu ilustracji, kontrakt v1.1. Selektory działają na kawałek z jego transformacją; usuwa tło slajdów.
  - `nodebuild.finish()`: wspólne kotwice i podpisy.
  - Cele wirtualne `cel@filtr`:
    - `@oun`: bez leków działających tylko obwodowo;
    - `@agonisci`;
    - `@osrodkowe`;
    - `@lek1+lek2`: lista dozwolonych leków.

## Kontrola jakości
- Studio: 13/13 węzłów bez uwag. Sprawdzone: warstwy, literały kolorów, atrybucja, cele z lekami, nachodzenie podpisów, kotwica w kształcie, `data-otworz`, rodzic.
- Test nawigacji: Człowiek › Mózg › Synapsa DA oraz Człowiek › Patogeny › Bakteria.
- Telefon 380 px bez poziomego przewijania. Brak błędów JS.
- **Pokrycie leków [B] na schematach szczegółowych L2–L3: 390/556 (70%)**, w partii 0 było 205/556 (37%). Cel z handoffu to ≥85%.
- Rozmiar strony: 5,3 MB. Przed partią 2 trzeba przejść na osobne pliki SVG ładowane leniwie.

## Recenzja świeżego agenta (naniesione)
- **Kotwice i grafika**:
  - autoreceptory D₂, 5-HT₁A i GABA-B przeniesione na boczną błonę presynaptyczną (wcześniej wyglądały na postsynaptyczne);
  - kotwica gp41 na łodydze (nie na gp120), kapsyd na ścianie kapsydu;
  - ściana, cytoplazma i nukleoid bakterii;
  - jądra podstawy na skorupie;
  - rozplątane krzyżujące się linie (Na⁺/GAD, GABA-A/GABA-B, D₂/D₁).
- **Cele w węzłach**:
  - leki działające tylko obwodowo odfiltrowane w mózgu: H₁ (feksofenadyna, cetyryzyna…), M₁ (ipratropium, tiotropium…), μ (loperamid, metylnaltrekson…), AChE (neostygmina, pirydostygmina…);
  - przysadka dostała D₂ (agoniści: hiperprolaktynemia);
  - z wzgórza usunięty 5-HT₇;
  - w grzybach syntaza tymidylanowa pokazuje tylko flucytozynę.
- **Poprawki atlasu (republikacja, wersja 5)**:
  - dekstrometorfan bez receptora μ;
  - fenobarbital: NMDA → AMPA;
  - pregabalina bez GAD (zostaje α₂δ);
  - chlorchinaldol i kliochinol: z „redukcji grupy nitrowej” i LPS → denaturacja białek i błon;
  - dalbawancyna bez depolaryzacji błony;
  - prymachina i tafenochina na cytochromie bc1: działanie „inny” (nie inhibitor);
  - „nimezulid” → nimesulid;
  - DHPS bez notatki roboczej w nazwie;
  - nazwy „receptor GABA-A / GABA-B”.
- **Podpisy**: telotrystat, lewetyracetam/briwaracetam, kwas walproinowy, „MAO-B (głównie glej)”, „leki „Z””.
- **Zostaje jako uwaga**:
  - pirantel na cholinesterazie robaków (główny mechanizm to agonizm receptora nikotynowego);
  - amfetamina [B] na MAO-A;
  - ergotamina na 5-HT₂A (częściowy agonista);
  - kodeina „częściowy agonista” μ (lepiej: prolek morfiny);
  - pentazocyny brak na μ;
  - mykofenolan na IMPDH w medalionie wirusów;
  - „Inmazeb” to nazwa handlowa;
  - „tetracykliny” jako wpis klasy obok pojedynczych leków na 30S;
  - kotwice rybosomów i nukleoidu leżą blisko siebie.

## Następna partia
1. Przejście na leniwe ładowanie SVG (`files`).
2. Kolejne węzły według braków pokrycia: jelito (61 leków B), wątroba (53), naczynia: ściana tętnicy i śródbłonek (53), płuca/oskrzela (40), żołądek: komórka okładzinowa (40), krew: płytka i krzepnięcie (33).
3. Do dodania: synapsa cholinergiczna i NMJ (M₁, AChE, Nm), ślinianki, nadnercza.
