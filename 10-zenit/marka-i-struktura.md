# ZENIT — struktura i marka (wspólne dla wszystkich spółek)

## Architektura marki (stan XI 2026)

- **Zenit Holding**: marka-matka.
- **Zenit Labs** (zenit.labs): studio technologiczne, czyli aplikacje webowe, symulatory, software. Kontakt: info@zenitlabs.pl.
  - **Kurs na LDEK** (Teoria): platforma kursnaldek.pl → `20-kurs-na-ldek/`
  - **Kurs na LDEW**: gałąź dla dentystów spoza UE (kursnaldew.pl)
  - **KALIBRA** (Praktyka): haptyczny symulator stomatologiczny (robocza nazwa "Kurs na Wiertło")
  - **ANTARES**: silnik AI / adaptacyjny ("model myślący")
- **Zenit Stomatologia** (zenit.stomatologia): gabinety → `30-zenit-stomatologia/`
  - **Crux**: wewnętrzny system zarządzania gabinetami
- Konwencja nazw: nawigacja astronomiczna (zenit, Antares, Crux, Kalibra).
- Plan na przyszłość: zenit.estetyka itd.

## Hierarchia wizualna

- Marką-matką wizualnie jest **zenit.stomatologia**. Od 13.11.2026 Kurs na LDEK i reszta Zenit Labs mogą wchodzić pod ten system.
- Wzorem wdrożenia na webie jest **Kurs na LDEK** (26.11.2026): wygląd kursnaldek.pl (landing, aplikacja, admin) jest bliski finalnego i służy jako szablon dla botów budujących inne strony ZENIT.
  - Artefakt Design System "Kurs na LDEK": claude.ai/artifact/88fehjM845vW114RJwz3nJ
  - Wytyczne webowe dla całej rodziny: folder `Zenit Stomatologia/Materialy marki/strony-www/` na Macu.
- Brand 1.0: Hanken Grotesk, kość/butelka, bursztyn (amber). Stara paleta (#002A27, złoto #C9A84C, szałwia #367368) i DM Serif/DM Sans są **zastąpione**.

## Znaki

- **zenit.** (stomatologia): znak "D3" — anatomiczny łuk zębowy z 16 kropek (8 na stronę z ósemkami), równe odstępy, bursztynowe "słońce" 12 mm (zenit) nad siekaczami; wordmark "zenit." małymi literami z bursztynową kropką.
- **zenit.labs**: kierunek B "bordiura": kolba kulowa koncentryczna z tarczą, otwarta szyjka ze słońcem; słońce wyśrodkowane w pierścieniu, dotyka górnej krawędzi tarczy; stała szerokość szczeliny (słońce–szyjka = ciecz–bańka); "LABS" bez rozstrzelenia do szerokości "zenit.". Pliki: `Documents/_Zenit Labs/Brandbook` + "Materialy marki".
- **Kurs na LDEK**: tarcza z zębem i kanałami; wordmark rodziny B1 (małe lekkie "kurs na" nad dużym ciężkim "LDEK", oba wiersze tej samej szerokości), wielkie K. Ząb w kolorze tła, kanały w kolorze tekstu; zieleń zenitu nie wchodzi do znaku; na ciemnym tle słońce wariant 1 (bursztyn).
- **Crux**: Krzyż Południa z 5 głównych gwiazd (bez kropek łączących), Ginan w złocie.

## Zasady UI wspólne

- Zero emoji w UI. Ikony wyłącznie Lucide, kreska 1.5 px. Interfejs po polsku.
- Marker "ważne / high-yield": duża złota kropka (~10 px) zamiast starej litery "B".
- Grafiki: ryciny (styl rytu) z domeny publicznej (Gray 1918, G.V. Black, Köhler Medizinal-Pflanzen itd.) przekolorowane do palety; nie generyczne wyglądy.
- Wizualne deliverable'y (tablice, diagramy, mockupy) zawsze w pełnym brandingu, nigdy w domyślnym wyglądzie.
