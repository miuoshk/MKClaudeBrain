# Mapa ciała: raport partii 2 (10.10.2026)

Artifact „Mapa ciała” (ten sam link), wersja 3. Komputer: `Claude outputs/mapa/`. Projekt: `claude/mapa/partia2/`.

## Leniwe ładowanie (zrobione przed nowymi węzłami)
- **Wersja online (artefakt)**:
  - Strona waży ok. 0,6 MB, a każdy schemat SVG to osobny plik `svg/<węzeł>.svg`.
  - Schemat pobiera się dopiero przy wejściu w węzeł.
  - Dzieci bieżącego węzła ładują się w tle (prefetch).
- **Wersja offline** (`mapa_ciala_offline.html`):
  - Jeden plik z osadzonymi SVG (ok. 9,7 MB).
  - Działa po dwukliku z dysku, bez serwera.
- Ten sam silnik obsługuje obie wersje: SVG osadzony ma pierwszeństwo, a gdy go brak, silnik pobiera plik.

## Co doszło (7 nowych węzłów, razem 20)
- **L2 `zoladek`** (Digestive 15), hotspoty:
  - powierzchnia śluzówki (zobojętnianie, osłona, bariera);
  - komórka śluzowa (PGE₂, COX-1);
  - komórka okładzinowa (H₂, M₃, M₁, EP₃);
  - kanaliki z pompą protonową;
  - komórka główna.
- **L2 `jelito`** (kosmki + odcinek perystaltyczny), hotspoty:
  - światło (osmotyczne, wiążące, orlistat);
  - rąbek szczoteczkowy (α-glukozydaza, NPC1L1, enkefalinaza, GC-C, ClC-2);
  - enterocyt (CYP3A4, P-gp, wchłanianie, GLP-2);
  - blaszka właściwa (NChZJ: 5-ASA, GKS, anty-TNF, tiopuryny, JAK, α4β7, IL-12/23);
  - perystaltyka (M₃, μ, δ, 5-HT₄, 5-HT₃, motylina, D₂, spazmolityki).
- **L2 `watroba`** (zrazik), hotspoty: hepatocyty ›, zatoki i żyła wrotna (LOLA, NTCP), drogi żółciowe (UDCA, FXR).
- **L3 `hepatocyt`** (komórka z organellami), hotspoty:
  - błona (insulina, glukagon, PCSK9);
  - jądro (PPAR-α, TR, PXR, FXR);
  - siateczka gładka (CYP, UGT, HMG-CoA);
  - siateczka szorstka (VKORC1, γ-karboksylacja, apoB, MTP);
  - mitochondria (metformina);
  - cytoplazma (glutation, NAPQI).
- **L2 `krzepniecie`** (Blood-immunology 29), hotspoty:
  - płytki (P2Y₁₂, GP IIb/IIIa, ASA, PAR-1, cylostazol, dipirydamol);
  - skrzep (Xa, IIa, antytrombina, plazminogen, odtrutki);
  - erytrocyty (żelazo, B₁₂, foliany, EPO);
  - ściana naczynia (etamsylat, desmopresyna/vWF).
- **L2 `sciana-naczynia`** (Arteries 13), hotspoty:
  - śródbłonek (ACE, bradykinina, NO, ETB);
  - błona wewnętrzna (miażdżyca, mTOR w stentach);
  - mięśnie gładkie (Ca²⁺ L, NO/sGC, PDE5, AT₁, ETA, α₁…);
  - przydanka › synapsa adrenergiczna.
- **L2 `pluca`** (Respiratory 7 + 11), hotspoty:
  - mięśniówka oskrzela (β₂, M₃, CysLT₁, teofilina);
  - nabłonek i śluz (mukolityki, CFTR);
  - zapalenie (GKS, anty-IgE, anty-IL-5, roflumilast);
  - pęcherzyki i włóknienie;
  - naczynia płucne (PAH).
- **L1**: narządy żołądek, jelito, wątroba, płuca, naczynia i medalion „krew” otwierają nowe węzły.
- **Synapsa adrenergiczna** ma teraz ścieżkę: Człowiek › Ściana naczynia › Synapsa.
- **Narzędzia**:
  - `bbox.py`: obwiednie ścieżek w układzie kawałka;
  - selektory `box=(…)`, `poly=`, `raw` (pierścienie);
  - `anchor_geo.py`: kotwica w kształcie według geometrii;
  - filtry tkankowe celów `cel@a+b` (tylko te leki) i `cel@-a+b` (bez tych leków). Nie dopisują nic do nazwy celu.

## Kontrola jakości
- Studio: 20/20 węzłów bez uwag.
- Nawigacja i tryb leku działają, brak błędów JS, telefon 380 px bez poziomego przewijania.
- Test działa przez lokalny serwer HTTP, czyli w tym samym trybie leniwym co artefakt.
- **Pokrycie leków [B] na schematach L2–L3: 508/555 (92%)**. Po partii 1 było 70%, cel z handoffu (≥85%) osiągnięty.

## Recenzja świeżego agenta (naniesione)
- **Filtry tkankowe**, żeby długie listy celów nie wciągały leków działających gdzie indziej:
  - M₃: w żołądku atropina i butylobromek hioscyny; w oskrzelu cholinolityki wziewne; w jelicie również betanechol;
  - α₁ w naczyniach: tylko leki wazoaktywne;
  - COX-1: w płytkach tylko ASA; w żołądku bez paracetamolu, metamizolu i omega-3;
  - PDE: w płytkach cylostazol i dipirydamol; w oskrzelu metyloksantyny;
  - sGC w naczyniach płucnych: riocyguat i NO wziewny;
  - V₂ bez waptanów;
  - GR w jelicie i płucach bez fludrokortyzonu, mifeprystonu i wamorolonu;
  - TNF-α w jelicie bez etanerceptu, benzydaminy i pentoksyfiliny;
  - μ w jelicie bez bupropionu z naltreksonem, samidorfanu, tianeptyny i olicerydyny;
  - 5-HT₃ bez mirtazapiny i wortioksetyny;
  - H₁ w śródbłonku: tylko histamina.
- **Przeniesienia celów**:
  - sukralfat i bariera ochronna na powierzchnię śluzówki;
  - roflumilast do zapalenia, drotaweryna, papaweryna i mebeweryna do perystaltyki;
  - laktuloza i laktitol w świetle jelita, ornityna w wątrobie;
  - ALDH do mitochondriów, GLP-2 do enterocytu;
  - usunięte trypsyna, DPP-4 z rąbka i ANGPTL3 z RER.
- **Dodane**: pirenzepina (M₁), D₂ prokinetyki, tiopuryny, inhibitory JAK.
- **Kotwice**:
  - rąbek, enterocyt, blaszka i perystaltyka;
  - zatoki;
  - ściana naczynia i erytrocyty;
  - błona wewnętrzna;
  - pierścienie oskrzela (mięśniówka, nabłonek);
  - błona hepatocytu (dwuwarstwa);
  - etykieta komórki okładzinowej.
- **Atlas (republikacja, wersja 6)**:
  - 14 działań „aktywator” → „induktor” (CYP, UGT, P-gp);
  - kodeina: „agonista (prolek morfiny)”; butorfanol i nalbufina: „agonista-antagonista”;
  - heparyny i fondaparynuks na Xa/IIa: „inhibitor pośredni (przez antytrombinę)”;
  - scalone duplikaty: patiromer, acetylocysteina, izoprenalina, hioscyna (skopolamina);
  - pisownia: wonoprazan, ginkgolidy, „cyklaza guanylanowa”.
- **Zostaje jako uwaga**:
  - Flagi [B] przy soraprazanie, darapladibie, apafancie i chromie pochodzą z danych o częstości pytań, więc ich nie ruszałem. Do decyzji, czy je zdjąć.
  - Brak w atlasie: diazoksyd, sok grejpfrutowy, bewacyzumab i aflibercept.
  - Izoniazyd jako modulator CYP2E1 nie ma tego celu w atlasie.
  - Gliptyny działają głównie na krążącą DPP-4 (cel zostanie przy trzustce).
  - Ewinakumab wiąże krążące ANGPTL3.

## Następna partia
- Do dopięcia: trzustka (wyspa: K-ATP, sulfonylomoczniki, GLP-1, DPP-4, SGLT2 w nerce), skóra, mięsień szkieletowy z płytką nerwowo-mięśniową (synapsa cholinergiczna), kość (osteoklast), oko, tarczyca, nadnercza, ślinianki, układ rozrodczy, limfocyt T.
- Do 100% brakuje 47 leków [B].
- Na koniec: aneks do `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` (sekcja 9).
