const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, LevelFormat, BorderStyle, WidthType,
  ShadingType, VerticalAlign
} = require('docx');
const fs = require('fs');

const TEAL = "1B6B5E";
const GOLD = "C9A84C";
const LIGHT_TEAL = "E8F4F1";
const LIGHT_GOLD = "FDF6E3";
const DARK = "1A1A1A";
const MID = "4A4A4A";
const LIGHT_GREY = "F4F4F4";

const BORDER = { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };
const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER };

function h1(text) {
  return new Paragraph({
    spacing: { before: 480, after: 160 },
    children: [new TextRun({ text, bold: true, size: 34, color: TEAL, font: "Arial" })]
  });
}

function slideNumber(n, total) {
  return new Paragraph({
    spacing: { before: 600, after: 0 },
    children: [
      new TextRun({ text: `SLAJD ${n} / ${total}`, bold: true, size: 18, color: "AAAAAA", font: "Arial" })
    ]
  });
}

function slideTitle(text) {
  return new Paragraph({
    spacing: { before: 60, after: 120 },
    children: [new TextRun({ text, bold: true, size: 30, color: DARK, font: "Arial" })]
  });
}

function label(text, color = TEAL) {
  return new Paragraph({
    spacing: { before: 160, after: 60 },
    children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 18, color, font: "Arial" })]
  });
}

function body(text) {
  return new Paragraph({
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 21, color: MID, font: "Arial" })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 21, color: MID, font: "Arial" })]
  });
}

function stock(query, description) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: { top: { style: BorderStyle.SINGLE, size: 2, color: GOLD }, bottom: BORDER, left: { style: BorderStyle.SINGLE, size: 2, color: GOLD }, right: BORDER },
            width: { size: 9360, type: WidthType.DXA },
            shading: { fill: "FFFDF4", type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 180, right: 180 },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: "📷  ZDJĘCIE STOCKOWE", bold: true, size: 18, color: GOLD, font: "Arial" }),
                  new TextRun({ text: "   |   Szukaj: ", size: 18, color: "999999", font: "Arial" }),
                  new TextRun({ text: `"${query}"`, bold: true, size: 18, color: DARK, font: "Arial" }),
                ]
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [new TextRun({ text: `Opis: ${description}`, size: 18, color: MID, font: "Arial", italics: true })]
              })
            ]
          })
        ]
      })
    ]
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 240, after: 0 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL, space: 1 } },
    children: []
  });
}

function spacer() {
  return new Paragraph({ spacing: { before: 80 } });
}

function contentBox(text, bg = LIGHT_TEAL, color = TEAL) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: NO_BORDERS,
            width: { size: 9360, type: WidthType.DXA },
            shading: { fill: bg, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 200, right: 200 },
            children: [new Paragraph({ children: [new TextRun({ text, size: 21, color, font: "Arial" })] })]
          })
        ]
      })
    ]
  });
}

const TOTAL = 14;

const doc = new Document({
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } }
      }]
    }]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 21 } } }
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1200, right: 1200, bottom: 1200, left: 1200 }
      }
    },
    children: [

      // NAGŁÓWEK DOKUMENTU
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 80 },
        children: [new TextRun({ text: "ZENIT LABS / KURS NA LDEK", bold: true, size: 40, color: TEAL, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 60 },
        children: [new TextRun({ text: "Konspekt prezentacji — Przedsiębiorczość Internetowa", size: 22, color: MID, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 40 },
        children: [new TextRun({ text: "Miłosz Krysiak, Alan Bojarski, Nicole Trzcińska | ALK 2026", size: 20, color: "AAAAAA", font: "Arial" })]
      }),
      contentBox(
        "Instrukcja obsługi: każdy slajd zawiera (1) TYTUŁ SLAJDU do wklejenia, " +
        "(2) TREŚĆ — gotowe punkty/tekst do wklejenia w pole tekstowe, " +
        "(3) ZDJĘCIE STOCKOWE — konkretna fraza do wpisania w Adobe Stock / Unsplash / Pexels. " +
        "Kolejność slajdów = gotowy flow prezentacji. Nie myśl, wklejaj.",
        LIGHT_TEAL, TEAL
      ),
      divider(),

      // ============ SLAJD 1 ============
      slideNumber(1, TOTAL),
      slideTitle("Kurs na LDEK — Crafting Competent Clinicians for Polish Dentistry"),
      label("TYTUŁ SLAJDU"),
      body("Kurs na LDEK"),
      label("PODTYTUŁ"),
      body("Crafting competent clinicians for Polish dentistry."),
      label("ELEMENT DODATKOWY"),
      body("Logo Zenit Labs | Imiona zespołu | ALK 2026"),
      label("NOTATKI"),
      body("Slajd tytułowy. Minimalistyczny — ciemne tło, złoty akcent, jedno zdanie. Niech oddycha."),
      spacer(),
      stock("dental student studying modern", "Student stomatologii przy laptopie lub symulatorze — autentyczny, nie stockowy uśmiech. Klimat: skupienie, ambicja."),
      divider(),

      // ============ SLAJD 2 ============
      slideNumber(2, TOTAL),
      slideTitle("Problem: system edukacji, który nie przygotowuje do egzaminu"),
      label("TYTUŁ SLAJDU"),
      body("Stare narzędzia. Nowe zasady egzaminu."),
      label("TREŚĆ — 3 bullet points"),
      bullet("Polski system kształcenia stomatologów opiera się na memoryzacji ścian tekstu i bezmyślnym \"tłuczeniu pytań z bazy\""),
      bullet("Projekt UD384: od 2026 roku LDEK składa się w 100% z pytań tajnych — strategia \"baza na pamięć\" przestaje działać"),
      bullet("Duzi gracze MedEdTech (np. Więcej Niż Lek) skupiają budżety na medycynie. Stomatologia jest traktowana marginalnie."),
      label("CTA / PUNCH LINE"),
      body("To nie kryzys. To okienko rynkowe."),
      spacer(),
      stock("frustrated medical student textbooks", "Student zmęczony grubymi podręcznikami, masa tekstu, przytłoczenie — kontrast do rozwiązania na kolejnym slajdzie."),
      divider(),

      // ============ SLAJD 3 ============
      slideNumber(3, TOTAL),
      slideTitle("Rynek: błękitny ocean w polskim MedEdTech"),
      label("TYTUŁ SLAJDU"),
      body("Rynek: 3 500 absolwentów stomatologii rocznie. Zero inteligentnej platformy."),
      label("TREŚĆ — dane i struktura"),
      bullet("~3 500 studentów 5. roku stomatologii / stażystów rocznie → bezpośrednia grupa docelowa LDEK"),
      bullet("Każdy musi zdać LDEK, żeby uzyskać Pełne Prawo Wykonywania Zawodu (PWZ)"),
      bullet("Model subskrypcyjny: 249 PLN/mies. → LTV przy 6-mies. subskrypcji = 1 494 PLN/użytkownik"),
      bullet("B2C pierwsza faza → B2G: sprzedaż pakietów uczelnianych jako dźwignia skalowania"),
      bullet("Brak bezpośredniej konkurencji: istniejące aplikacje są przestarzałe, niedopasowane, nieaktualizowane"),
      label("NOTATKI"),
      body("Tu można dodać prosty wykres kołowy: rynek lekarski vs stomatologiczny — proporcja uwagi MedEdTech. Robi wrażenie."),
      spacer(),
      stock("dental clinic Poland modern", "Nowoczesna klinika stomatologiczna — symbol zawodu i docelowego środowiska klienta."),
      divider(),

      // ============ SLAJD 4 ============
      slideNumber(4, TOTAL),
      slideTitle("Segmentacja: dwa typy studentów, jedna platforma"),
      label("TYTUŁ SLAJDU"),
      body("Kto kupuje? Dwie twarze naszego klienta."),
      label("TREŚĆ — dwie kolumny (lub dwa bloki)"),
      label("BLOK LEWY: High-achievers", TEAL),
      bullet("Cel: specjalizacja prestiżowa (ortodoncja, chirurgia szczęk.), wynik >85%"),
      bullet("Motywacja: każdy punkt się liczy — gotowi zapłacić za przewagę"),
      bullet("Content, który rezonuje: mechanizmy kliniczne, dane, dowody naukowe"),
      label("BLOK PRAWY: Pragmatycy", "A07A2A"),
      bullet("Cel: zdać LDEK, uzyskać PWZ, wejść na rynek prywatny"),
      bullet("Motywacja: efektywność, oszczędność czasu"),
      bullet("Content, który rezonuje: lifehacki, Pareto 80/20, konkretne narzędzia"),
      label("NOTATKI"),
      body("Segmentacja behawioralna i celowa — nie demograficzna. Obydwa segmenty to ta sama uczelnia i rocznik. Różni ich ambicja, nie wiek."),
      spacer(),
      stock("two dental students collaboration", "Dwoje studentów razem — jeden bardziej skoncentrowany/ambitny, drugi bardziej zrelaksowany. Symbolizuje dwa archetypy."),
      divider(),

      // ============ SLAJD 5 ============
      slideNumber(5, TOTAL),
      slideTitle("Produkt: jak działa Kurs na LDEK?"),
      label("TYTUŁ SLAJDU"),
      body("Kurs na LDEK: inteligentna platforma adaptacyjna"),
      label("TREŚĆ — 4 filary produktu"),
      bullet("Algorytm FSRS (Spaced Repetition): system sam zarządza harmonogramem powtórek — przypomina materiał dokładnie wtedy, gdy zaczyna \"ulatywać\" z pamięci"),
      bullet("Zasada Pareto 80/20: najpierw key pointy odpowiadające za 80% pytań LDEK, dopiero potem szczegóły dla walczących o specjalizację"),
      bullet("Moduł analityczny: diagnozuje słabe punkty w czasie rzeczywistym — student wie, gdzie ma braki, zamiast uczyć się w ciemno"),
      bullet("Interfejs ADHD-friendly: zamiast ścian tekstu — schematy, ciągi przyczynowo-skutkowe, krótkie wyjaśnienia z mechaniką kliniczną"),
      label("NOTATKI"),
      body("Tu warto wrzucić screenshot dashboardu platformy zamiast zdjęcia stockowego."),
      spacer(),
      stock("adaptive learning algorithm dashboard", "Ekran z dashboardem analitycznym / aplikacja do nauki — czytelne wykresy, postęp, UI. Ewentualnie: screenshot własnego dashboardu."),
      divider(),

      // ============ SLAJD 6 ============
      slideNumber(6, TOTAL),
      slideTitle("Traction: liczby, które mówią same za siebie"),
      label("TYTUŁ SLAJDU"),
      body("Trakcja: wdrożenie pilotażowe na SUM Katowice"),
      label("TREŚĆ — dane ilościowe (duże cyfry na slajdzie)"),
      bullet("444 aktywnych użytkowników — studenci kierunku lekarskiego i lekarsko-dentystycznego SUM"),
      bullet("790 169 udzielonych odpowiedzi | 28 507 ukończonych testów | 8 967 h łącznego czasu nauki"),
      bullet("Średnia poprawność: 80% (Stoma Rok 1: 77%, Stoma Rok 2: 80%, Lek Rok 1: 84%)"),
      bullet("236 zakończonych płatności (z 246 transakcji) — wczesna walidacja skłonności do płacenia"),
      bullet("Peak hour: 22:00 — studenci uczą się późno wieczorem, po zajęciach"),
      label("NOTATKI"),
      body("Te cyfry to już wdrożony produkt, nie teoria. Szczególnie mocne: 790K odpowiedzi to dowód na zaangażowanie, a nie tylko rejestrację."),
      spacer(),
      stock("data dashboard analytics growth", "Wykresy rosnące, dashboard z metrykami — symbolizuje wzrost i walidację. Ewentualnie: screenshot statystyk z platformy."),
      divider(),

      // ============ SLAJD 7 ============
      slideNumber(7, TOTAL),
      slideTitle("Model biznesowy: subskrypcja + ekspansja"),
      label("TYTUŁ SLAJDU"),
      body("Model biznesowy: subskrypcja SaaS z drogą do B2G"),
      label("TREŚĆ — struktura modelu"),
      bullet("Faza 1 — B2C: abonament miesięczny odnawialny (249 PLN/mies.) lub pakiet półroczny do sesji LDEK"),
      bullet("Faza 2 — B2G: sprzedaż licencji uczelnianych — pakiety dla wydziałów stomatologii jako narzędzie dydaktyczne"),
      bullet("Upsell: moduł premium dla High-achievers (głębsza analityka, treści do specjalizacji)"),
      bullet("Roadmapa produktowa: Kurs na PNM (nauki podstawowe, lata 1–3) → Kurs na OSCE → Kurs na LEK"),
      bullet("Stripe już skonfigurowany — infrastruktura płatności gotowa do launchu"),
      label("NOTATKI"),
      body("Kluczowy argument dla inwestorów: model subskrypcyjny = przewidywalny MRR. B2G = skalowanie przez jeden kontrakt zamiast tysięcy indywidualnych użytkowników."),
      spacer(),
      stock("SaaS subscription model business", "Ikony subskrypcji, recurring revenue, model chmurowy — schematyczna ilustracja modelu SaaS."),
      divider(),

      // ============ SLAJD 8 ============
      slideNumber(8, TOTAL),
      slideTitle("Technologia: architektura, która nie powtórzy błędów przeszłości"),
      label("TYTUŁ SLAJDU"),
      body("Stack technologiczny: zbudowany żeby skalować"),
      label("TREŚĆ"),
      bullet("Next.js 14 App Router + TypeScript — nowoczesny, wydajny frontend"),
      bullet("Supabase (PostgreSQL + RLS) — baza danych z row-level security i real-time"),
      bullet("Algorytm FSRS (Free Spaced Repetition Scheduler) — najnowocześniejszy algorytm powtórek, zastępujący SM-2/Anki"),
      bullet("Vercel — automatyczny CI/CD pipeline: git push → deploy → live"),
      bullet("Tailwind CSS + Radix UI + Framer Motion — design system premium, ciemna estetyka"),
      label("WAŻNA NOTA"),
      body("Poprzednia platforma (Valkyria) została zdeprecjonowana przez dług techniczny. Nowa architektura feature-folder jest zaprojektowana tak, żeby ten błąd się nie powtórzył."),
      spacer(),
      stock("modern web development code dark screen", "Developer przy nowoczesnym setupie z ciemnym ekranem kodu — techniczny klimat, premium feel."),
      divider(),

      // ============ SLAJD 9 ============
      slideNumber(9, TOTAL),
      slideTitle("Strategia go-to-market: od SUM do całej Polski"),
      label("TYTUŁ SLAJDU"),
      body("Go-to-market: od jednej uczelni do krajowego standardu"),
      label("TREŚĆ — fazy"),
      bullet("Faza 0 (done): pilotaż SUM Katowice — 444 użytkowników, walidacja produktu i skłonności do płacenia"),
      bullet("Faza 1 (Q3 2026): launch komercyjny Kurs na LDEK — docelowo studenci 5. roku stomatologii w całej Polsce (~3 500 osób/rok)"),
      bullet("Faza 2 (2027): ekspansja produktowa — Kurs na PNM dla lat 1–3, Kurs na OSCE, Kurs na LEK"),
      bullet("Faza 3: B2G — negocjacje z wydziałami stomatologii, integracja jako narzędzie dydaktyczne uczelni"),
      bullet("Katalizator: projekt UD384 i likwidacja jawnej bazy pytań tworzą okienko czasowe — konkurencja musi przebudować swój model, my już go mamy"),
      spacer(),
      stock("map Poland startup growth expansion", "Mapa Polski z punktami wzrostu / ekspansja geograficzna — symbolizuje skalowanie od jednej uczelni do całego kraju."),
      divider(),

      // ============ SLAJD 10 ============
      slideNumber(10, TOTAL),
      slideTitle("Przewagi konkurencyjne: dlaczego Kurs na LDEK wygra?"),
      label("TYTUŁ SLAJDU"),
      body("Dlaczego Kurs na LDEK? 5 przewag, których nie da się łatwo skopiować"),
      label("TREŚĆ"),
      bullet("1. Timing: projekt UD384 unieważnia strategie konkurencji opartej na jawnej bazie pytań — my jesteśmy gotowi"),
      bullet("2. Niche focus: jedyna platforma zbudowana wyłącznie dla stomatologów, nie \"medycyna + stomatologia jako afterthought\""),
      bullet("3. Algorytm FSRS: przewaga technologiczna — najlepszy dostępny algorytm powtórek, wdrożony zanim konkurencja to zrozumie"),
      bullet("4. Founder credibility: twórca = student SUM w Zabrzu, który sam zdaje te egzaminy — unikalny kredyt wiarygodności"),
      bullet("5. Dane z pilotażu: 790K odpowiedzi, 444 userów, 236 płatności — produkt już działa, nie jest teorią"),
      spacer(),
      stock("competitive advantage chess strategy", "Szachy lub strategiczna gra planszowa — symbolizuje przewagę strategiczną i myślenie kilka ruchów do przodu."),
      divider(),

      // ============ SLAJD 11 ============
      slideNumber(11, TOTAL),
      slideTitle("Marka i komunikacja: ekspert, nie sprzedawca"),
      label("TYTUŁ SLAJDU"),
      body("Strategia marki: budujemy autorytet, nie zasięg"),
      label("TREŚĆ — filary content marketingu"),
      bullet("Platforma: Instagram (hero channel) + TikTok (repurposing) + Facebook Grupy (intent-based) + LinkedIn (B2G) + Newsletter (retencja)"),
      bullet("5 filarów tematycznych: edukacja kliniczna / taktyka egzaminacyjna / dowód społeczny / founder story / kontekst rynkowy"),
      bullet("Framework MWF: 1 godzina tygodniowo = 1 Reel → TikTok → karuzela → Stories → newsletter. Zero tworzenia od zera."),
      bullet("Lejek: wiem → lubię → ufam (wg Marka Jankowskiego, MWF odc. 538)"),
      bullet("Tagline: \"Crafting competent clinicians for Polish dentistry\""),
      label("NOTATKI"),
      body("Tu można pokazać przykładowy post z IG lub mockup karuzeli. Wizualizacja strategii działa lepiej niż opis."),
      spacer(),
      stock("social media content strategy dental", "Telefon z Instagramem / content plan na tablicy — planowanie komunikacji, tworzenie treści."),
      divider(),

      // ============ SLAJD 12 ============
      slideNumber(12, TOTAL),
      slideTitle("Harmonogram i roadmapa Q2–Q4 2026"),
      label("TYTUŁ SLAJDU"),
      body("Roadmapa 2026: od buildu do launchu"),
      label("TREŚĆ — oś czasu"),
      bullet("Q2 2026 (kwiecień–czerwiec): budowa nowej platformy KNNP — architektura, baza danych Supabase, UI komponentów, system sesji"),
      bullet("Q3 2026 lipiec: świadomość — Instagram, TikTok, FB grupy, budowa listy mailowej przez lead magnet"),
      bullet("Q3 2026 sierpień: zaangażowanie — aktywacja newslettera, pierwsze wzmianki o launchu"),
      bullet("Q3 2026 wrzesień: LAUNCH — komercyjny start Kurs na LDEK w cenie 249 PLN/mies."),
      bullet("Q4 2026: skalowanie B2C + pierwsze rozmowy B2G z wydziałami stomatologii"),
      bullet("2027+: Kurs na OSCE, Kurs na LEK, ekspansja na inne kierunki medyczne"),
      spacer(),
      stock("roadmap timeline startup milestones", "Oś czasu / roadmapa projektu — jasne etapy, milestone'y, strzałki. Symbolizuje planowanie i egzekucję."),
      divider(),

      // ============ SLAJD 13 ============
      slideNumber(13, TOTAL),
      slideTitle("Zespół i ekosystem"),
      label("TYTUŁ SLAJDU"),
      body("Zespół: ekspertyza medyczna + technologia + biznes"),
      label("TREŚĆ"),
      bullet("Miłosz Krysiak (CEO/Founder): student 2. roku stomatologii SUM, były Project Manager (BMW/Audi, projekty cloudowe), twórca platformy"),
      bullet("Dariusz Leszega (CFO/HR): zarządzanie finansami i zasobami ludzkimi"),
      bullet("Katarzyna Drobny (Content Validator): walidacja merytoryczna treści klinicznych"),
      bullet("Laura Szelest (UI/UX + Validation): design systemu, walidacja doświadczeń użytkownika"),
      bullet("Akceleracja: Zenit Labs aplikował do AccelBoost 7. Edycja przez Aigorithmics Sp. z o.o."),
      bullet("Osiągnięcia: Top 16 B2C — EEC Startup Challenge"),
      spacer(),
      stock("diverse startup team collaboration office", "Mały, zgrany zespół startupowy — laptop, whiteboard, dyskusja. Nie korporacja — energia foundera."),
      divider(),

      // ============ SLAJD 14 ============
      slideNumber(14, TOTAL),
      slideTitle("Slajd zamykający: wezwanie do działania"),
      label("TYTUŁ SLAJDU"),
      body("Kurs na LDEK — wrzesień 2026"),
      label("TREŚĆ — finalne przesłanie"),
      body("Okienko rynkowe jest teraz. Likwidacja jawnej bazy pytań LDEK wywraca do góry nogami model działania całej branży MedEdTech. Kurs na LDEK jest gotowy."),
      spacer(),
      bullet("444 użytkowników. 790 169 odpowiedzi. 236 transakcji. To nie pitch — to dowód."),
      bullet("Launch: wrzesień 2026 | Cena: 249 PLN/mies."),
      bullet("Kontakt: [adres email / landing page kurs-na-ldek.pl]"),
      label("OPCJA A — dla prezentacji inwestorskiej"),
      body("\"Szukamy [X PLN] na skalowanie. Chcesz być częścią tego, co zmienia polską edukację medyczną?\""),
      label("OPCJA B — dla prezentacji uczelnianej (Koźmin)"),
      body("\"Kurs na LDEK — case study przedsiębiorczości internetowej: problem → walidacja → produkt → launch.\""),
      spacer(),
      stock("dental student success confident smile", "Student lub absolwent stomatologii — pewny siebie, spełniony, profesjonalny klimat. Symbolizuje outcome: zdany egzamin, spełniony cel."),

    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/konspekt_prezentacja.docx", buf);
  console.log("OK");
});
