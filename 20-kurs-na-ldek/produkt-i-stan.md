# Kurs na LDEK — produkt i stan

## Czym jest

- kursnaldek.pl: adaptacyjna platforma przygotowania do LDEK/LEK i egzaminów na studiach (stomatologia i lekarski). Dział "Teoria" Zenit Labs.
- Cel długoterminowy: CAŁA stomatologia w jednym miejscu. Miłosz buduje ją też dla siebie. Konkurent do pobicia: LEPoLEK (oceniany słabo).
- Kolejność ekspansji: LDEW → LDEK → LEW → LEK.
- Produkty: Kurs na LDEK (flagowy), Kurs na LDEW, Kurs na PNM (nauki podstawowe, lata 1–3), Kurs na OSCE (7 stacji wg dokumentu WNMZ ŚUM); przyszłość: Kurs na LEK, symulator 3D.
- Każdy przedmiot otwiera się na dwie karty: **Pytania** i **Podręcznik** (jeśli jednej brak, idziemy prosto do drugiej). Do podręcznika dochodzą **Hasła** (Atlas) i fiszki.

## Model sprzedaży i dostępu

- Każdy rok studiów to osobny zakup. Na przełomie października studenci przechodzą rok wyżej (stoma 1–5, lekarski 1–6) i kupują nowy rok.
- Użytkownicy LDEK/LDEW nie mają roku.
- Dokupione dni dostępu się sumują, opłacony czas nigdy nie przepada.
- Biochemia i farmakologia sprzedawane osobno.
- Ceny LDEK kopiują LDEW (na razie). LDEW: 399 zł/mies., 1499 zł/pół roku, 2699 zł/rok.
- Przedmioty uczelniane: zwykle przepustka ~45 dni (do egzaminu), 49,99 zł / 42 zł po rabacie.
- Strategia przychodu: główna sprzedaż z LDEW i LDEK; studenci = kieszonkowe + hodowla przyszłych roczników. Sprzedaż organiczna, model ambasadorski, bez budżetu reklamowego.
- Admini dostają wszystkie lata bez kupowania.
- Blokada zaznaczania tekstu (anty-kopiowanie) zostaje.
- Trakcja (sesja letnia 2026): 658 rejestracji, 477 płacących, ~4 mln odpowiedzi, ~20 tys. zł; skuteczność ~55% → >80%.

## Zespół

- Miłosz: CEO, produkt, dev lead.
- Dariusz Leszega (Darek, GitHub `dadik942-art`): CFO/HR/operacje; przygotowuje pliki źródłowe, otwiera PR-y (cennik/Stripe, regulamin).
- Marcin: IT/DevOps.
- Laura Szelest: Head of Design (logo, UI); obsługuje tickety (~5 zł/ticket).
- Romek (Romuald Krysiak): 10% udziałów, finansowanie pożyczką.
- Aleksandra Oleksy: admin platformy.
- Kasia Drobny już NIE pracuje w Zenit Labs, więc nie kieruj do niej walidacji. Kto robi przegląd merytoryczny: zapytaj Miłosza.

## Stan prac (aktualizuj przy każdej sesji, która coś zmienia)

### Pytania (stan z XI 2026, sprawdź w bazie przed działaniem)
- Zachowawcza ZAC-01–05: 181 pozycji w rejestrze. Otwarte: ZAC-04 batch 3 (32 pyt.) bez blind review; ZAC-05 batch 1 czeka na dogrywkę; pliki `NAPRAWA-*.sql` (ZAC-01/02/03, ZAC-04 b1) gotowe, niewykonane.
- Ortodoncja: ORT-06/09/11/12 gotowe i zrecenzowane; SQL ORT-09/11/12 niewgrane; ORT-03, ORT-08 niewyprodukowane.
- Chirurgia: niezrobiona (autorski bank z targetowanym blind review).
- Banki zaimportowane z TS: biofizyka 713, fizjologia 738, mikrobiologia 560.
- Biochemia lek: 1396 pytań `bchl-NNNN` (XI 2026), szczegóły w `przedmioty/biochemia.md`.

### Podręcznik / Hasła
- Podręcznik wdrożony na 100% użytkowników (16.11.2026), bez grupy kontrolnej, pełna wersja ("wdrażamy wszystko").
- Perio: pilot haseł, ~528 skróconych haseł (zostają).
- Trwa ujednolicenie post factum wszystkich podręczników i komponentów na bazie pełnego audytu (poprawiamy istniejące, nie piszemy od nowa).

### Platforma
- Sesje (03.12.2026, PR #366/#374/#375, raport `raporty/2026-12-03-sesje-kolos-rundy-start.md`): kolokwium zbiorcze startuje przez okno sesji (inteligentna/klasyczna/katalog, liczba pytań); duże sesje i katalog dociągają pytania porcjami (60 na start, potem po 100); „Zacznij od nowa” = miękki reset tematu i kolosa (tabela `user_progress_rounds`); start sesji z równoległymi zapytaniami i pomiarem `[startSession:timing]` w logach Vercela. Niezrobione: start sesji prosto z okna wyboru (bez `/sesja/new`) i wcześniejsze pobranie kodu widoku sesji.
- Czytnik i lektor (30.11.2026): naprawa i ulepszenia w 5 PR-ach w stosie (#349 → #350 → #353 → #355 → #356), wszystko na produkcji od 30.11.2026 (#350 i #353 weszły z #355). Raport: `raporty/2026-11-30-naprawa-czytnika-i-lektora.md`.
- Stripe, Resend (SPF/DKIM/DMARC), Supabase Auth, Vercel. Dokumenty prawne + checkbox odstąpienia (art. 38 pkt 13), zgoda logowana przed sesją Stripe.
- Nowy premium landing w budowie (H1: "Nauka zaczyna się od dobrego pytania").
- Skrzynka admina: zgłoszenia błędów, dyskusje i nowa poczta (info@zenitlabs.pl, Zimbra/OVH → zakładka Poczta) idą mailem do adminów; przekierowanie na iCloud Miłosza.
- Obsługa zgłoszeń (od 25.11.2026): Miłosz wkleja zgłoszenie z Skrzynki do czatu z Claude, Claude mówi, co zrobić. Autonomia w API odłożona.
- Usunięty /kalkulator (26.11.2026).
- Plan: ukryta trasa `/rota` (osobisty tracker ROTA, schemat Supabase zaprojektowany).

### Na horyzoncie
- Wykonać NAPRAWA SQL; dokończyć blind review ZAC; ORT-03/08, chirurgia; wgrać ORT-09/11/12.
- Zakładka egzaminów CEM per sesja (adnotacja "pojawiło się na LDEK 2025 wiosna").
- Granty: model B2C nie pasuje do akceleratorów wymagających OT; wrócić po przychodach (KIS 10: III.7, VII.1, VII.10).
