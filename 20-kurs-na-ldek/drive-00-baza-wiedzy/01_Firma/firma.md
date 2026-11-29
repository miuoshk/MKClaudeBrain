# Zenit Labs — firma

Stan wiedzy: 2026-10-21. Dokument żywy: przy każdej zmianie aktualizuj sekcję i dopisz linię do changelogu w `00_START_TUTAJ.md`.

## Czym jesteśmy

Zenit Labs to startup MedEdTech. Budujemy narzędzia do nauki dla studentów stomatologii i medycyny: od adaptacyjnej platformy egzaminacyjnej po symulator manualny. CEO i założyciel: Miłosz Krysiak.

Pozycjonowanie (zenitlabs.pl): studio rozwiązań i innowacji dla stomatologii i MedEdTech, a nie landing jednego produktu. Punkty odniesienia dla tonu i designu: strony Anthropic i OpenAI. Kontakt: info@zenitlabs.pl.

## Architektura marki

- **Zenit Holding** — marka nadrzędna
- **Zenit Labs** — budujemy aplikacje webowe, symulatory, oprogramowanie
- **Zenit Stomatologia** — gabinety stomatologiczne
- **Antares** — „myślący” silnik AI (wyjaśnienia, adaptacja)
- **Kalibra** — symulatory
- Konwencja nazewnictwa: nawigacja astronomiczna. Mniejsze aplikacje (np. czytnik Markdown) czekają na własną rodzinę nazw.
- Historia: platforma przemianowana z Valkyria na ZENIT z silnikiem ANTARES.

## Dywizje i produkty

| Dywizja | Produkt | Status |
|---|---|---|
| Teoria | **Kurs na LDEK** (kursnaldek.pl) — adaptacyjna platforma do LDEK | na produkcji, płacący użytkownicy |
| Teoria | **Kurs na LDEW** — nostryfikacja dla lekarzy dentystów z Ukrainy | kursy działają i zarabiają; gałąź na silniku kursnaldek planowana |
| Teoria | **Kurs na Nauki Podstawowe / PNM** — lata 1–3 (m.in. farmakologia 2026/27) | w budowie |
| Teoria | Kurs na OSCE — przedkliniczny egzamin praktyczny | 7 stacji w bazie (zgodnie z dokumentem WNMZ ŚUM) |
| Praktyka | **KALIBRA** („Kurs na Wiertło”) — symulator manualny iPad + Apple Pencil | koncepcja przed walidacją, decyzja do 31.12.2026 |

Kolejność ekspansji: LDEW → LDEK → LEW → LEK. Później: symulator 3D, rynki CEE.

## Model biznesowy i liczby

- Sprzedaż: jednorazowy dostęp (zwykle 45 dni, do egzaminu) za 49,99 zł, 42 zł po zniżce; kupują studenci stomatologii i medycyny.
- Polityka dostępu: każdy rok studiów to osobny zakup. Przy październikowym przejściu roku studenci przesuwani są o rok (stoma 1–5, lekarski 1–6) i kupują nowy rok. Administratorzy mają wszystkie lata bez zakupu.
- Strategia przychodowa (wrzesień 2026): główny przychód ma iść z LDEW i LDEK. Zwykli studenci to „kieszonkowe” i wychowywanie przyszłych roczników. Kierunek: sprzedaż organiczna.
- LDEW cennik: 399 zł/mies., 1499 zł/pół roku, 2699 zł/rok.
- Sesja letnia 2026: 658 zarejestrowanych, 477 płacących, ok. 4 mln odpowiedzi, ok. 20 tys. zł przychodu; trafność studentów wzrosła z ok. 55% do ponad 80%.
- Pilotaż na ŚUM szedł na modelu ambasadorskim, bez budżetu reklamowego.
- Wiatr w żagle: UD384 wprowadza 100% tajnych pytań na LDEK/LEK i skraca staż do 6 miesięcy.

## Zespół i routing spraw

| Osoba | Rola | Co do niej trafia |
|---|---|---|
| Miłosz Krysiak | CEO, produkt, lead dev | decyzje produktowe, priorytety |
| Dariusz (Darek) Leszega | CFO / HR / operacje | przygotowuje pliki źródłowe z pytaniami egzaminacyjnymi |
| Marcin | IT / DevOps | infrastruktura |
| Laura Szelest | Head of Design | logo i pliki UI idą przez Laurę |
| Romek (Romuald Bernard Krysiak) | udziałowiec 10%, finansowanie pożyczką | sprawy właścicielskie |
| Walidatorzy | recenzja merytoryczna | kto obecnie — ustalić z Miłoszem (Kasia Drobny już nie pracuje w Zenit Labs) |

## Granty i finansowanie

- Drabina finansowania: najpierw niedylucyjne (cash flow z kursnaldek → PARP/NCBiR → EIT Health/EIC), VC dopiero na skalowanie.
- Model B2C nie pasuje do akceleratorów wymagających odbiorcy technologii (model AccelBoost). Strategię grantową wracamy po przychodach i mocniejszych metrykach.
- Klasyfikacja do przyszłych wniosków: KIS 10 (podkategorie III.7, VII.1, VII.10).
- Top 80 (półfinał) EEC Startup Challenge.

## Plany poboczne pod marką Zenit

- Własny system do zarządzania gabinetem (PMS) — obecne (Pro Dentis, IQ Dental, FELG) uznajemy za słabe i drogie. Zalążek tabel `practices`, `procedures`, `material_catalog` jest już w bazie.
- Przebudowa zenitlabs.pl jako wizytówki studia (Cursor).
