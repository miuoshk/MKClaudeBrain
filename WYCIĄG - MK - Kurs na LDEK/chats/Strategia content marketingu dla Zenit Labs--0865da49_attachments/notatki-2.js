const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, ShadingType, LevelFormat
} = require('docx');
const fs = require('fs');

const B = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const BORDERS = { top: B, bottom: B, left: B, right: B };
const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS = { top: NB, bottom: NB, left: NB, right: NB };

function slide(n, title) {
  return [
    new Paragraph({
      spacing: { before: 560, after: 0 },
      children: [new TextRun({ text: `SLAJD ${n}`, bold: true, size: 18, color: "999999", font: "Arial" })]
    }),
    new Paragraph({
      spacing: { before: 40, after: 60 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: "1B6B5E", space: 1 } },
      children: [new TextRun({ text: title, bold: true, size: 30, color: "1A1A1A", font: "Arial" })]
    })
  ];
}

function section(label) {
  return new Paragraph({
    spacing: { before: 220, after: 60 },
    children: [new TextRun({ text: label, bold: true, size: 20, color: "1B6B5E", font: "Arial" })]
  });
}

function p(text) {
  return new Paragraph({
    spacing: { before: 40, after: 60 },
    children: [new TextRun({ text, size: 21, color: "333333", font: "Arial" })]
  });
}

function tip(text) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({ children: [new TableCell({
      borders: NO_BORDERS,
      width: { size: 9360, type: WidthType.DXA },
      shading: { fill: "FDF6E3", type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 180, right: 180 },
      children: [new Paragraph({ children: [
        new TextRun({ text: "💡  ", size: 20, font: "Arial" }),
        new TextRun({ text, size: 20, color: "7A5C1E", font: "Arial", italics: true })
      ]})]
    })}]})]
  });
}

function warn(text) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({ children: [new TableCell({
      borders: NO_BORDERS,
      width: { size: 9360, type: WidthType.DXA },
      shading: { fill: "FDECEA", type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 180, right: 180 },
      children: [new Paragraph({ children: [
        new TextRun({ text: "⚠️  ", size: 20, font: "Arial" }),
        new TextRun({ text, size: 20, color: "8B2A20", font: "Arial", italics: true })
      ]})]
    })}]})]
  });
}

function bull(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 21, color: "333333", font: "Arial" })]
  });
}

const doc = new Document({
  numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 600, hanging: 300 } } } }] }] },
  styles: { default: { document: { run: { font: "Arial", size: 21 } } } },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1200, right: 1200, bottom: 1200, left: 1200 } } },
    children: [
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 }, children: [new TextRun({ text: "NOTATKI PREZENTERA", bold: true, size: 36, color: "1B6B5E", font: "Arial" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: "Zenit Labs / Kurs na LDEK — prezentacja ALK 2026", size: 22, color: "777777", font: "Arial" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: "Krysiak, Bojarski, Trzcińska, Poremba", size: 20, color: "AAAAAA", font: "Arial" })] }),

      ...slide(1, "Slajd tytułowy — Zenit Labs"),
      section("Co mówić:"),
      p("Krótkie, pewne otwarcie — bez wstępnych przeprosin, bez \"dzień dobry, chcielibyśmy państwu przedstawić...\". Zacznij od stwierdzenia faktu albo od pytania retorycznego, które od razu wciągnie w temat."),
      p("Propozycja otwarcia: \"Za pięć miesięcy w Polsce zmienia się zasady gry dla kilku tysięcy osób. Lekarze dentyści, którzy chcą legalnie pracować w zawodzie, będą musieli zdać egzamin, który przestaje być przewidywalny. Istniejące narzędzia są do tego bezużyteczne. My jesteśmy gotowi z rozwiązaniem.\""),
      p("Potem: krótkie przedstawienie siebie i platformy. Nie więcej niż 20 sekund."),
      section("Ciekawostka do wtrącenia:"),
      p("Tagline \"Kształcimy kompetentne kadry dla polskiej stomatologii\" celowo brzmi instytucjonalnie — to nie przypadek. Zenit Labs pozycjonuje się jako partner systemowy dla polskiej stomatologii, nie jako zwykła apka do nauki. To ważne przy późniejszym wejściu B2G."),
      tip("Ton: spokojny, pewny, bez ekscytacji startupera. To nie pitch na Dragons Den — to prezentacja dojrzałego projektu z traction."),

      ...slide(2, "Stare narzędzia. Nowe zasady egzaminu."),
      section("Co mówić:"),
      p("Tu budujesz problem. Trzy punkty na slajdzie to trzy warstwy problemu, które nakładają się na siebie — opowiedz o nich jak o układance."),
      p("Warstwa 1 — system edukacji: polska stomatologia uczy metodą \"zakuj, zdaj, zapomnij\". To nie opinia — to strukturalna rzeczywistość. Każdy student wie, że testy na uczelni wyglądają inaczej niż LDEK, a przygotowanie do jednego nie przekłada się na drugie."),
      p("Warstwa 2 — zmiana reguł gry (UD384): projekt ustawy UD384 wprowadza 100% tajnych pytań na LDEK i LEK. To nie plotka — to oficjalny projekt legislacyjny. Skutek: wszystkie istniejące aplikacje oparte na bazie pytań stają się bezużyteczne dosłownie z dnia na dzień."),
      p("Warstwa 3 — niszka bez właściciela: Więcej Niż Lek, Mediq, inne duże platformy inwestują w kierunek lekarski, bo jest większy. Stomatologia jest dla nich dodatkiem, nie priorytetem. To znaczy, że nikt nie reaguje na tę zmianę w sposób dedykowany stomatologom."),
      section("Ciekawostka do wtrącenia:"),
      p("Projekt UD384 pojawił się w wykazie prac legislacyjnych Rady Ministrów. Planowany termin wejścia w życie to 2026 rok. Co ciekawe, ta zmiana była dyskutowana w środowisku od lat — branża wiedziała, że to nastąpi. Mimo to żaden z dużych graczy nie zareagował z produktem dedykowanym stomatologom."),
      warn("Nie wchodź za głęboko w szczegóły UD384 jeśli nie masz pewności co do aktualnego statusu legislacyjnego — powiedz ogólnie o kierunku zmian."),

      ...slide(3, "Rynek: 3 500 absolwentów rocznie. Żadnej inteligentnej platformy."),
      section("Co mówić:"),
      p("Slajd o rynku. Kluczowe jest pokazanie, że rynek jest konkretny, policzalny i bez właściwej obsługi."),
      p("3 500 osób rocznie to nie abstrakcja — to wszyscy studenci 5. roku stomatologii i stażyści podyplomowi w całej Polsce w danym roku. Każda z tych osób MUSI zdać LDEK żeby legalnie pracować. To nie jest rynek \"może ktoś chce\", to rynek \"wszyscy muszą\"."),
      p("Model subskrypcyjny: 249 PLN/mies. to cena jednej wizyty stomatologicznej — dla kogoś, kto zaraz będzie zarabiał 8–15 tys. PLN miesięcznie jako lekarz dentysta, to nie jest bariera wejścia."),
      p("LTV: jeśli student korzysta przez 6 miesięcy przed LDEK — to 1 494 PLN przychodu z jednego użytkownika. Przy 3 500 potencjalnych użytkownikach rocznie i 10% penetracji mamy 350 klientów × 1 494 PLN = ponad 520 000 PLN przychodu w pierwszym roku."),
      section("Ciekawostka do wtrącenia:"),
      p("Dla porównania: kurs Więcej Niż Lek na LEK kosztuje ponad 1 000 PLN za dostęp. Mimo tego mają tysiące użytkowników — bo medycy dobrze zarabiają i wiedzą, że inwestycja w zdany egzamin się zwraca wielokrotnie. Stomatologia to identyczna psychografia kupującego. Cena 249 PLN/mies. jest rozsądnie konserwatywna."),
      tip("Możesz tu wspomnieć, że B2G (sprzedaż uczelniom) to dźwignia — jeden kontrakt z wydziałem stomatologii to potencjalnie kilkaset użytkowników z jednego podpisanego PDFa."),

      ...slide(4, "Kto kupuje? Dwie twarze naszego klienta."),
      section("Co mówić:"),
      p("To slajd o segmentacji. Ważne jest żeby zaznaczyć, że te dwa segmenty to nie dwie różne aplikacje — to ta sama platforma, tylko dwa różne powody, dla których ludzie po nią sięgają."),
      p("High-achievers: wyobraź sobie studenta, który chce być ortodontą. Specjalizacji z ortodoncji jest kilkadziesiąt rocznie w całej Polsce. Żeby się dostać, potrzebuje wyniku LDEK powyżej 85–90%. Dla tej osoby platforma to nie koszt — to inwestycja w karierę, która będzie zarabiać 20–30 tys. PLN miesięcznie."),
      p("Pragmatycy: to większość rynku. Osoba, która chce po prostu zdać, dostać PWZ i zacząć przyjmować pacjentów. Dla niej liczy się czas i efektywność — nie chce siedzieć 8 godzin nad podręcznikiem, chce wiedzieć co jest ważne i skupić się tylko na tym."),
      section("Ciekawostka do wtrącenia:"),
      p("Badania z psychologii edukacji pokazują, że ludzie z wysoką motywacją zewnętrzną (dostać się na specjalizację) i wewnętrzną (rozumieć medycynę) uczą się inaczej. High-achieverzy naturalnie szukają głębszego wyjaśnienia mechanizmów — dlatego format \"dlaczego tak, a nie inaczej\" działa na nich lepiej niż suche Q&A z bazy pytań."),
      tip("Można zadać pytanie do sali: \"Gdybyście musieli zdać egzamin za 3 miesiące i mieliście 2 godziny dziennie — co byście wybrali: losowe pytania z bazy czy system który mówi wam co jest ważne i kiedy się powtórzyć?\" — to intuicyjnie pokazuje wartość produktu."),

      ...slide(5, "Kurs na LDEK: inteligentna platforma adaptacyjna"),
      section("Co mówić:"),
      p("To slajd produktowy — ale nie gadżeciarski. Cztery punkty to cztery odpowiedzi na cztery konkretne bóle studenta."),
      p("FSRS (Spaced Repetition): zamiast wkuwać wszystko naraz, system mówi ci dokładnie co powtórzyć i kiedy. Opiera się na krzywej zapominania Ebbinghausa — im dłużej pamiętasz coś poprawnie, tym rzadziej platforma ci to przypomina. To znaczy, że im dłużej korzystasz, tym mniej czasu poświęcasz na powtórki, bo system jest coraz skuteczniejszy."),
      p("Pareto 80/20: LDEK ma setki zagadnień, ale pewne tematy wracają wielokrotnie. System najpierw forsuje te najważniejsze — to jak egzamin wstępny przed egzaminem. Dopiero po opanowaniu rdzenia odblokowuje szczegóły."),
      p("Moduł analityczny: widzisz na ekranie radar chart — to wizualizacja tego, w których dziedzinach klinicznych masz braki. Zamiast uczyć się losowo, student wie: \"tu mam 34% w anestezjologii miejscowej, tu mam 80% w endodoncji — czas skupić się na anestezji\"."),
      p("ADHD-friendly: to nie tylko feature dla osób z ADHD. Wszyscy studenci po 6 godzinach zajęć mają problem z koncentracją. Krótkie schematy, ciągi przyczynowo-skutkowe i grafiki działają lepiej niż ściana tekstu dla każdego."),
      section("Ciekawostka do wtrącenia:"),
      p("Algorytm FSRS (Free Spaced Repetition Scheduler) jest nowszy i dokładniejszy niż SM-2 używany przez Anki — popularne narzędzie do nauki. Różnica polega na tym, że FSRS uwzględnia nie tylko odstęp między powtórkami, ale też to jak pewnie odpowiedziałeś. Kurs na LDEK używa trójstopniowej skali pewności: \"nie wiedziałem / trochę / na pewno\" — co daje systemowi więcej danych do optymalizacji."),
      tip("Na tym slajdzie warto pokazać lub opisać screenshot dashboardu widoczny po prawej stronie — radar chart dziedzin klinicznych to konkretna, wizualna i natychmiastowo zrozumiała wartość produktu."),

      ...slide(6, "Trakcja: wdrożenie pilotażowe na ŚUM"),
      section("Co mówić:"),
      p("Slajd najważniejszy dla wiarygodności. To nie teoria, nie mockup, nie plan — to dane z działającego produktu."),
      p("444 użytkowników to prawdziwi studenci ŚUM w Katowicach. Nie zaproszeni znajomi, nie beta-testerzy z forum — studenci, którzy sami znaleźli platformę lub dowiedzieli się o niej od kolegów."),
      p("790 169 odpowiedzi to liczba, która mówi o zaangażowaniu. Łatwo założyć konto — trudno zmusić kogoś żeby odpowiedział prawie 800 tysięcy pytań. Średnio to prawie 1 800 odpowiedzi na użytkownika. To nie jest porzucona apka."),
      p("236 zakończonych płatności z 246 transakcji: wskaźnik sukcesu 96%. I ważniejsze — ludzie płacili dobrowolnie, bez przymusu instytucjonalnego. To jest dowód na skłonność do płacenia, o który pyta każdy inwestor."),
      p("Peak hour 22:00: to detal, który mówi dużo o zachowaniu użytkownika. Studenci uczą się wieczorami, po zajęciach i po pracy. Platforma musi działać sprawnie i nie wymagać skupienia z rana — musi być dostępna wtedy, kiedy użytkownik ma chwilę oddechu."),
      section("Ciekawostka do wtrącenia:"),
      p("8 967 godzin łącznego czasu nauki to ponad 373 dni ciągłej nauki. Gdyby jeden człowiek uczył się bez przerwy, dzień i noc — musiałby siedzieć rok. To liczba, która daje wyobrażenie o skali zaangażowania społeczności."),
      warn("Nie obiecuj konkretnych wyników pass rate bez zastrzeżenia o korelacji vs przyczynowości — mówisz o zaangażowaniu i poprawności odpowiedzi, nie o gwarantowanym zdawalności."),

      ...slide(7, "Model biznesowy: subskrypcja SaaS z drogą do B2G"),
      section("Co mówić:"),
      p("Prosty, przewidywalny model. Dla słuchaczy z ALK warto zaznaczyć, dlaczego subskrypcja jest lepsza od jednorazowej opłaty."),
      p("Subskrypcja = MRR (Monthly Recurring Revenue). Firma wie co miesiąc ile zarobi. Inwestor wie co miesiąc ile firma zarobi. To nie jest e-commerce, gdzie przychód skacze losowo — to stabilny, rosnący strumień."),
      p("Dwie ścieżki cenowe: miesięczna (249 PLN) daje elastyczność — student może wejść na 2 miesiące przed LDEK i wyjść po egzaminie. Pakiet półroczny (zakładamy zniżkę) motywuje do dłuższego zaangażowania i obniża churn."),
      p("B2G jako dźwignia: jeden kontrakt z wydziałem stomatologii = kilkaset licencji z jednej negocjacji. Zamiast pozyskiwać 300 studentów po 1 PLN CAC każdy, pozyskujesz jeden wydział za cenę jednego lunchu z dziekanem. Żartobliwie — ale mniej więcej tak to działa."),
      p("Roadmapa: LDEK to punkt wejścia. Prawdziwa skala jest w Kurs na PNM (lata 1–3) i Kurs na LEK. To trzy różne grupy docelowe, trzy różne cykle zakupowe — ale ta sama platforma technologiczna i ten sam model biznesowy."),
      section("Ciekawostka do wtrącenia:"),
      p("Stripe — system płatności — jest już skonfigurowany od poprzedniej wersji platformy (Valkyria). To znaczy, że infrastruktura płatnicza jest gotowa. W startupie technologicznym to nie jest mała sprawa — integracja Stripe z subskrypcjami, obsługa zwrotów i webhooków to kilka tygodni pracy. To już za nami."),

      ...slide(8, "Go-to-market: od jednej uczelni do krajowego standardu"),
      section("Co mówić:"),
      p("To slajd strategiczny — pokazuje, że wiemy jak wejść na rynek i jak rosnąć. Kluczowe jest podkreślenie, że faza 0 jest już za nami. To nie jest plan — to częściowo historia."),
      p("Faza 0 (done): ŚUM Katowice to był świadomy wybór pierwszej uczelni. Miłosz studiuje tam stomatologię — dostęp do pierwszych użytkowników był naturalny i bezkosztowy. 444 userów, 236 płatności. Walidacja zrobiona."),
      p("Faza 1: launch komercyjny we wrześniu 2026. Cena pilotażowa 149 PLN pozwoli zgromadzić pierwszą kohortę zewnętrznych użytkowników z całej Polski. Po walidacji przejście na 249 PLN."),
      p("Katalizator: projekt UD384 to zewnętrzny driver, na który nie mamy wpływu — ale który działa na naszą korzyść. Konkurencja musi przebudować swój model. My zbudowaliśmy swój z myślą o nowym modelu od początku."),
      section("Ciekawostka do wtrącenia:"),
      p("Strategia wejścia przez jedną uczelnię to podejście stosowane przez wiele udanych SaaS-ów edukacyjnych. Notion, Slack, a nawet Facebook — wszystkie zaczęły od jednej, konkretnej społeczności zanim wyszły na szeroki rynek. Kontrolowane środowisko daje lepszy feedback, niższy CAC i wyższy NPS."),
      tip("Możesz tu zaznaczyć, że EEC Startup Challenge (Top 16 B2C) to zewnętrzna walidacja, że model jest oceniany pozytywnie nie tylko przez użytkowników, ale też przez ekspertów rynkowych."),

      ...slide(9, "Plan operacyjny"),
      section("Co mówić:"),
      p("To slajd z osią czasu — nie czytaj każdego punktu. Skup się na narracji: gdzie jesteśmy teraz i dokąd zmierzamy."),
      p("Punkt 1 i 2 (IV–VI 2026): jesteśmy w tej chwili między punktem 1 a 2. Budujemy nową platformę od zera — po tym, jak poprzednia wersja (Valkyria) nagromadziła dług techniczny. Nowa architektura jest czysta, skalowalna, gotowa na wzrost."),
      p("Punkt 3 (VIII 2026): onboarding i przedsprzedaż. Tu wchodzi strategia contentowa — Instagram, TikTok, FB grupy, newsletter budują bazę użytkowników zanim platforma oficjalnie ruszy."),
      p("Punkt 4 (IX 2026): launch. Cena pilota 149 PLN. Cel: 6% penetracji rynku docelowego w pierwszym sezonie LDEK."),
      p("Punkt 5–6 (2027): cena docelowa 249 PLN, 50% penetracji rynku, 900 klientów. Wejście w research dla Kurs na LEK i B2G."),
      section("Ciekawostka do wtrącenia:"),
      p("6% penetracji rynku to bardzo konserwatywne założenie — ale realne przy launchowaniu nowego produktu bez płatnych reklam. Dla porównania: jeśli 10% studentów stomatologii w Polsce zobaczy jednego dobrze zrobionego Reela na Instagramie i 60% z nich trafi na stronę — przy standardowej konwersji landing page 3–5% mamy już kilkadziesiąt płatnych klientów z jednego posta."),

      ...slide(10, "Dlaczego Kurs na LDEK? 5 przewag, których nie da się łatwo skopiować"),
      section("Co mówić:"),
      p("To slajd z positioning statement. Każda z 5 przewag to nie tylko cecha — to bariera wejścia dla potencjalnej konkurencji."),
      p("Timing: przewaga czasowa. Projekt UD384 wyznacza okienko rynkowe. Kto wejdzie pierwszy z odpowiednim produktem, zyska efekt sieciowy i dane użytkowników zanim pojawi się ktokolwiek inny."),
      p("Niche focus: to nie jest platforma, która \"też ma coś dla stomatologów\". Całość — pytania, treści, analityka, gamifikacja — jest zaprojektowana z myślą o egzaminie dentystycznym. To znaczy, że stomatolog czuje się obsłużony, nie tolerowany."),
      p("FSRS: technologia, której nikt w polskim MedEdTech nie wdrożył jeszcze na tym poziomie. Koszt skopiowania: kilka miesięcy pracy senior dewelopera i pełna baza pytań LDEK. Nie jest niemożliwe — ale nie jest proste."),
      p("Founder credibility: Miłosz jest studentem SUM. Zdaje te same egzaminy. Rozumie ból użytkownika nie z badania fokusowego, ale z własnego doświadczenia. To trudno sfałszować i łatwo wyczuć."),
      p("Dane z pilotażu: 790K odpowiedzi, 236 płatności. Każda inna platforma startuje od zera. My mamy rok danych o zachowaniu użytkownika — to informs każdą decyzję produktową."),
      tip("Możesz tu zapytać retorycznie: \"Co musiałby zrobić nowy konkurent żeby to powtórzyć?\" — i sam odpowiedzieć: zbudować produkt, zebrać pytania, zdobyć użytkowników, zebrać dane i zrozumieć rynek. To 12–18 miesięcy pracy. Tyle czasu mamy na zbudowanie przewagi."),

      ...slide(11, "Strategia marki: budujemy autorytet, nie zasięg"),
      section("Co mówić:"),
      p("To slajd z Task 3 — strategia content marketingowa oparta na frameworku Marka Jankowskiego z podcastu Mała Wielka Firma (odcinek 538)."),
      p("Kluczowe przesłanie odcinka: marka eksperta buduje się przez konsekwencję i jeden silny kanał główny — nie przez chaotyczną obecność na wszystkich platformach naraz. Dlatego Instagram jest hero channel. Wszystko inne to dystrybucja tego samego contentu w różnych formatach."),
      p("Lejek wiem → lubię → ufam: najpierw użytkownik widzi wartościowy post kliniczny (wie że istniejemy). Potem widzi founder story i rozumie kto za tym stoi (lubi nas). Potem widzi statystyki i testimoniale (ufa na tyle, żeby zapłacić). Każdy filar tematyczny służy innemu etapowi lejka."),
      p("5 filarów tematycznych: edukacja kliniczna (co rezonuje z obydwoma segmentami), taktyka egzaminacyjna (Pragmatycy), dowód społeczny (konwersja), founder story (buduje \"lubię\"), kontekst rynkowy (buduje autorytet, przyciąga B2G)."),
      p("1 godzina tygodniowo: 1 Reel nagrany i zmontowany → wrzucony na TikToka z 24h opóźnieniem → kluczowy punkt z Reela rozwinięty w karuzelę → cytat z karuzeli w Stories → akapit do newslettera. To nie pięć treści — to jedna treść w pięciu opakowaniach."),
      section("Ciekawostka do wtrącenia:"),
      p("Odcinek 538 MWF ukazał się 16 marca 2026 roku i trwa 23 minuty. Marek Jankowski prowadzi podcast od 2009 roku — to prawdopodobnie najdłużej nieprzerwanie nadawany polski podcast biznesowy, z ponad 13 milionami odsłuchań. Jeśli ktokolwiek w Polsce wie jak budować markę eksperta z ograniczonym budżetem czasu — to on."),
      tip("Możesz tu dodać: newslettery i listy mailingowe to jedyny kanał, gdzie marka mówi do użytkownika bezpośrednio, bez algorytmu pośrodku. Dlatego budowanie listy jest strategicznie ważniejsze niż liczba followersów na Instagramie."),

      ...slide(12, "Dziękujemy za uwagę"),
      section("Co mówić:"),
      p("Nie kończ na \"dziękujemy\". To strata 30 sekund. Zostaw audytorium z jednym zdaniem, które będą pamiętać."),
      p("Propozycja zamknięcia: \"Kurs na LDEK nie jest projektem akademickim. Jest produktem, który już działa, ma płacących użytkowników i okienko rynkowe, które się właśnie otwiera. Jedyne pytanie to: kto je wypełni pierwszy.\""),
      p("Następnie: otwórz na pytania naturalnie — \"Chętnie odpowiemy na pytania\" — i bądź gotowy na trzy najczęstsze:"),
      bull("Jak planujecie pozyskać użytkowników poza ŚUM? → odpowiedź: content marketing opisany na slajdzie 11 + rekomendacje peer-to-peer (studenci polecają sobie narzędzia)."),
      bull("Co jeśli zmiana prawa (UD384) nie wejdzie w życie? → odpowiedź: nawet bez zmiany, platformy oparte wyłącznie na bazie pytań są nieefektywne. Trend w edukacji medycznej to rozumienie, nie memoryzacja — niezależnie od legislacji."),
      bull("Kiedy planujecie być rentowni? → odpowiedź: plan operacyjny zakłada 410 płacących klientów przy cenie 249 PLN do II 2027. To ~100k PLN MRR — przy kosztach operacyjnych startupu technologicznego jest to próg rentowności."),
      tip("Bądźcie gotowi żeby nie wiedzieć odpowiedzi na jakieś pytanie. Lepiej powiedzieć \"to jest coś, co aktualnie weryfikujemy\" niż improwizować i powiedzieć coś niespójnego."),
    ]
  }]
});

Packer.toBuffer(doc).then(buf => { fs.writeFileSync("/home/claude/notatki_prezentera.docx", buf); console.log("OK"); });
