# ZENITLABS-STRONA-COPY-v2 — wizytówka studia (zenitlabs.pl)

> Dotyczy zenitlabs.pl (strona STUDIA), nie kursnaldek.pl (strona produktu — patrz STRONA-COPY.md).
> Wzorzec tonu i układu: anthropic.com / openai.com. Plik HTML z pełną implementacją: `zenitlabs-v2.html` (wysłany w czacie 2026-09-06).

## Diagnoza wersji 1 (rework bota) — dlaczego wyglądało jak gówno

1. Nagłówek był etykietą kategorii („Innowacje w stomatologii i MedEdTech"), nie stanowiskiem. Anthropic/OpenAI mówią, CO robią i PO CO — jednym zdaniem, w które można nie wierzyć. Etykiety nikt nie kwestionuje, więc nikt ich nie zapamiętuje. Do tego „innowacje" jest na naszej liście słów zakazanych.
2. Trzy kolumny „Innowacje / Rozwiązania / MedEdTech" = słowa z briefu wklejone jako nagłówki. Brief to instrukcja dla piszącego, nie treść dla czytającego.
3. Nawigacja „Praca" — kalka z angielskiego „Work" (portfolio). Po polsku „Praca" = oferty pracy. Błąd, który od razu zdradza tłumaczenie.
4. Sekcja „Jak to zbudowaliśmy" z listą Next.js / RLS / Vercel — to pozycjonuje jako software house na zlecenie, nie studio z własnymi produktami. Anthropic nie pisze na home, w czym ma frontend.
5. Półfinał EEC jako pierwsza linijka hero + cała złota sekcja. Top 80 to fakt do paska faktów, nie oś tożsamości. Nadmiar ekspozycji małego wyróżnienia czyta się jako niepewność.
6. „ma dziś płacących użytkowników" 2×, „od pierwszego pytania do rozliczenia w Stripe" — argumenty dla inwestora na slajdzie tractionu, nie dla odwiedzającego premium studio.
7. Kolokwializmy niszczące ton: „Siedzi w nim zespół", „co jeszcze siada", „piszecie na maila i opowiadacie, o co chodzi", „wieczór przed terminem", „zwykłego pytania".
8. Zdanie z brakującym słowem: „Nauka idzie za pamięcią, kalendarzem" (brak „nie").
9. Brak produktów jako bytów. Studio premium prezentuje NAZWANE rzeczy (Antares, Kalibra, Kurs na LDEK) — u bota Antares był akapitem, Kalibry nie było wcale.
10. Wizualnie: jeden font (DM Sans 300) na wszystkim, orby gradientowe z szablonu SaaS 2022, zero obrazu produktu, ściana lewostronnego tekstu bez rytmu. Premium bierze się z typografii, powietrza i jednego mocnego wizualu — nie z ciemnego tła.

## Zasady copy (obowiązują przy każdej edycji zenitlabs.pl)

- Nagłówki = tezy, nie kategorie. Test: czy ktoś mógłby się z tym nie zgodzić? Jeśli nie — to etykieta.
- Produkty jako nazwane byty ze statusem (Dostępny / W produktach / W rozwoju).
- Zero stacku technologicznego na stronie głównej. Zero „płacących użytkowników" jako argumentu.
- Wyróżnienia: jedna linijka w pasku faktów + jedno zdanie w sekcji Firma. Koniec.
- Słowa zakazane: innowacyjny, rewolucyjny, lider, już dziś, MedEdTech jako słowo na stronie (żargon wewnętrzny — piszemy „edukacja medyczna").
- Nawigacja: Produkty · Podejście · Firma · Kontakt.
- Serif w nagłówkach (Newsreader), sans w treści (Inter). Hero i kontakt ciemne (navy), środek na kości słoniowej (#F3EFE3) — jaśniejsza siostra brandu, jak u Anthropic.

## Copy v2

**Meta title:** Zenit Labs — oprogramowanie dla stomatologii
**Meta description:** Zenit Labs to studio produktowe budujące oprogramowanie dla stomatologii i edukacji medycznej: Kurs na LDEK, silnik wyjaśnień Antares, symulator Kalibra.

### Hero
Eyebrow: STUDIO PRODUKTOWE · ZABRZE
**H1:** Oprogramowanie, na którym stomatologia się uczy i pracuje.
**Lead:** Zenit Labs projektuje i rozwija narzędzia dla studentów, lekarzy dentystów i praktyk stomatologicznych — od nauki do egzaminu po codzienną pracę przy fotelu.
**CTA:** Zobacz, co budujemy → · Kurs na LDEK
Wizual: prawdziwy zrzut sesji z kursnaldek.pl w ciemnej ramce (w HTML jest makieta-placeholder).

### Pasek faktów
Stomatologia — jedna dziedzina, cała głębokość · Kurs na LDEK — platforma dostępna publicznie, z płacącymi użytkownikami · Antares — własny silnik wyjaśnień · EEC 2026 — półfinalista Startup Challenge

### Produkty
**H2:** Trzy narzędzia. Jedna droga: od pierwszego egzaminu do własnego gabinetu.
**Lead:** Każdy produkt Zenit Labs rozwiązuje jeden konkretny problem stomatologii — i korzysta z tej samej wiedzy, którą budujemy od lat.

01 **Kurs na LDEK** — Platforma adaptacyjnej nauki do egzaminów stomatologicznych. [Dostępny]
Pytania w formacie Lekarsko-Dentystycznego Egzaminu Końcowego, wyjaśnienie do każdej odpowiedzi i harmonogram powtórek liczony od daty egzaminu. Platforma mierzy, co student umie, i mówi mu, na ile jest gotowy. → kursnaldek.pl

02 **Antares** — Silnik wyjaśnień. [W produktach]
Antares nie podaje poprawnej odpowiedzi. Tłumaczy mechanizm, który do niej prowadzi, i wskazuje, dlaczego pozostałe warianty są błędne — tak, żeby przy kolejnym podobnym pytaniu decyzja była już własna. Pracuje we wszystkich produktach Zenit Labs.

03 **Kalibra** — Symulator haptyczny procedur stomatologicznych. [W rozwoju]
Ręka uczy się inaczej niż głowa. Kalibra przenosi metody, które sprawdziły się w nauce teorii, na trening manualny: opór tkanki, kąt narzędzia, powtarzalność ruchu — mierzone, nie oceniane na oko.
[DO POTWIERDZENIA: czy Kalibra ma być publicznie ogłoszona na stronie. Jeśli nie — usunąć rząd 03 i zmienić H2 na „Dwa narzędzia…" albo „Narzędzia na całą drogę…"]

### Manifest (pełnoekranowe zdanie)
Stomatologia to zbyt precyzyjna dziedzina, żeby uczyć jej narzędziami *zrobionymi dla wszystkich*.

### Podejście
**H2:** Jak pracujemy.
I **Jedna dziedzina. Cała jej głębokość.** Nie budujemy oprogramowania „dla medycyny". Budujemy je dla stomatologii — dlatego znamy przedmioty, format egzaminów i rytm pracy przy fotelu od środka, a nie z briefu.
II **Nauka oparta na dowodach.** Aktywne przypominanie i rozłożone w czasie powtórki to najlepiej przebadane metody uczenia się, jakie zna psychologia poznawcza. Nasze produkty są zbudowane wokół nich — nie wokół kolejnych odznak.
III **Własna technologia, od silnika po produkt.** Silnik wyjaśnień, baza wiedzy, logika powtórek i interfejs powstają w jednym zespole. Kiedy zmienia się wiedza, zmienia się produkt — bez pośredników i bez kompromisów po drodze.

### Firma
**H2:** Zbudowane w środowisku, dla którego powstaje.
Zenit Labs powstało w Zabrzu, w otoczeniu Śląskiego Uniwersytetu Medycznego. Zespół łączy doświadczenie z dwóch stron stołu: studiów stomatologicznych i pracy przy dużych projektach technologicznych.
Pierwszy produkt, Kurs na LDEK, trafił do studentów w modelu ambasadorskim — bez budżetu reklamowego. Dziś jest platformą, za którą użytkownicy płacą. W 2026 roku Zenit Labs znalazło się w półfinale EEC Startup Challenge — ścieżki startupowej Europejskiego Kongresu Gospodarczego w Katowicach.
Meta: Siedziba — Zabrze, Polska · Forma — Zenit Labs Sp. z o.o. · Obszar — Stomatologia · edukacja medyczna · Kontakt — info@zenitlabs.pl
[DO POTWIERDZENIA: forma prawna „Sp. z o.o." i czy wspominamy Zenit Stomatologia jako spółkę siostrzaną — celowo pominięte do zamknięcia dealu]

### Kontakt
Eyebrow: KONTAKT
**info@zenitlabs.pl**
Pracujemy z uczelniami, praktykami i zespołami, które budują w stomatologii. Jeśli macie problem, którego nie rozwiązuje żadne istniejące narzędzie — chętnie o nim porozmawiamy.

### Footer
© 2026 Zenit Labs Sp. z o.o. · Kurs na LDEK · Regulamin · Polityka prywatności

## Co jeszcze zrobić przed publikacją
- Podmienić makietę w hero na prawdziwy zrzut sesji (ciemna ramka, 4:3).
- Potwierdzić Kalibrę i formę prawną (patrz flagi wyżej).
- Rozważyć jedno prawdziwe zdjęcie w sekcji Firma (zespół / biurko / fantom) — brak zdjęcia jest lepszy niż stock.
