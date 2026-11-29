# Mapa ciała: raport partii 3 (10.10.2026)

Artifact „Mapa ciała” (ten sam link), wersja 4. Atlas: wersja 7. Komputer: `Claude outputs/mapa/`. Projekt: `claude/mapa/partia3/`.

## Co doszło (6 nowych węzłów, razem 26)
- **L2 `trzustka`** (Endocrinology 12):
  - komórki β: K-ATP (tylko sulfonylomoczniki i glinidy), GLP-1R, GIP, SST;
  - naczynia wyspy: DPP-4;
  - pęcherzyki zewnątrzwydzielnicze: enzymy, orlistat, CFTR.
- **L2 `plytka-nm`** (Neural-cells 20, mięśnie na L1):
  - zakończenie nerwowe: SNAP-25, VAMP, amifamprydyna;
  - pęcherzyki ACh;
  - szczelina: AChE bez leków ośrodkowych; pralidoksym i obidoksym jako reaktywatory;
  - receptor Nm: zwiotczające i sugammadeks;
  - włókno mięśniowe: RyR1, czyli dantrolen.
- **L2 `skora`** (Blood-immunology 29, panel 1, plus bazofil jako mastocyt):
  - naskórek: retinoidy, kalcypotriol, BRAF, antyseptyki;
  - skóra właściwa: GKS miejscowe, IL-23, IL-4/13, apremilast;
  - mastocyt: tylko leki przeciwhistaminowe H₁ (filtr grupy), degranulacja;
  - naczynia: HCA₂, DP1;
  - tkanka podskórna: pioglitazon, rozyglitazon, insulina.
- **L2 `odpornosc`**:
  - komórka macierzysta: CXCR4, BCR-ABL, JAK2, TPO, GM-CSF;
  - neutrofil: G-CSF, kolchicyna;
  - makrofag: anty-TNF, IL-1, IL-6, IL-12/23, NLRP3, chlorochina;
  - limfocyt T: kalcyneuryna, mTOR, CD3, CD25, CD52, α4, S1P₁, MMF, metotreksat, JAK1/3, GKS ogólne;
  - limfocyt B: CD20, FcRn, SYK, cereblon;
  - komórka dendrytyczna: TLR7, CD80/86.
- **L2 `oko`** (gałka oczna + odcinek przedni z Glaucoma):
  - siatkówka;
  - tęczówka: M₃, α₁;
  - ciało rzęskowe: β-blokery, α₂, inhibitory anhydrazy węglanowej;
  - odpływ cieczy: FP, EP₂, pilokarpina.
- **L2 `kosc`** (Bones 29: staw zdrowy i RZS):
  - kość, resorpcja (bisfosfoniany, denozumab, MRONJ);
  - kość, tworzenie (teryparatyd, romosozumab, wit. D);
  - chrząstka (doksycyklina na MMP, wosorytyd);
  - jama stawowa (dna);
  - błona maziowa w RZS.
- **L1**: trzustka, mięśnie, skóra, odporność, oko i kości otwierają nowe węzły.
- **Narzędzia**:
  - `compbuild`: przycinanie kawałka (`clip`);
  - `resolve` pomija tła slajdów (w > 900);
  - filtr `@antyhistaminowe` (grupa leku zawiera „H₁”/„antyhistamin”).

## Kontrola jakości
- Studio: 26/26 węzłów bez uwag. Nawigacja działa, brak błędów JS, telefon 380 px bez poziomego przewijania.
- **Pokrycie leków [B] na schematach L2–L3: 540/555 (97%)**. Po partii 2 było 92%.
- **Zostało 15 leków [B]**, wszystkie zaplanowane na partię 4:
  - nadnercza: metyrapon, aminoglutetymid;
  - układ rozrodczy: anastrozol, letrozol, eksemestan, fulwestrant, uliprystal, finasteryd;
  - tarczyca: jodek potasu;
  - doczepki: aliskiren, gwajafenezyna, lewodropropizyna, tiamina, nikotynamid, trymetazydyna.

## Recenzja świeżego agenta (naniesione)
- **Atlas (wersja 7)**:
  - kwas nikotynowy bez PPAR-γ; scalony duplikat „niacyna” → „kwas nikotynowy”;
  - setmelanotyd bez MC1 (cel MC1 zostaje bez leku, więc zniknął z mapy);
  - pralidoksym i obidoksym: „reaktywator”;
  - fingolimod: „modulator (funkcjonalny antagonista)”;
  - doksycyklina: MMP (dawka subantymikrobowa, periodontologia);
  - pisownia: „omidenepag izopropylu”, „lipaza żołądkowa i trzustkowa”, „hydroksylaza prolilowa i lizylowa”.
- **Filtry w węzłach**:
  - laktaza i krofelemer usunięte z trzustki;
  - z płytki n-m usunięte BChE (rywastygmina) i famprydyna;
  - w skórze: paracetamol poza TRPV1, metenamina i jodofory poza „denaturacją”, pitrakinra usunięta, GKS tylko miejscowe i ogólne;
  - w limfocycie T: rybawiryna poza IMPDH, stenty poza mTOR, usunięte NOS-2, cel „kinazy JAK” i S1P₅;
  - tofacytynib poza JAK2;
  - CD20 w RZS tylko rytuksymab, DHODH tylko leflunomid;
  - topiramat, zonisamid i mafenid poza ciałem rzęskowym.
- **Podpisy**: sugammadeks przy receptorze Nm (nie AChE); „sulfonylomoczniki” zamiast „SM”; „zaczerwienienie” zamiast „flush”; MRONJ przy resorpcji.
- **Kotwice**: komórki β, naczynia wyspy, pęcherzyki trzustki, pęcherzyki ACh, szczelina (tylko ACh w szczelinie), receptor Nm, skóra właściwa, siatkówka, odpływ, RZS, jama stawowa. Rozplątane linie w płytce n-m i skórze.
- **Zostaje jako uwaga** (brak w atlasie): afamelanotyd, sekukinumab/iksekizumab, guselkumab, ruksolitynib, imatynib przy BCR-ABL, inhibitory punktów kontrolnych, anty-VEGF w oku, netarsudil, wezamikol, diazoksyd, klobetazol. Brak też COX-1/COX-2 i GKS dostawowych w stawie. Do decyzji, czy dopisywać do atlasu.

## Następnie
Partia 4 (nadnercza, układ rozrodczy, tarczyca, ślinianki i doczepki do istniejących węzłów), potem aneks do `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` (sekcja 9).
