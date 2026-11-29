const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, AlignmentType,
  HeadingLevel, LevelFormat, BorderStyle, TabStopType, TabStopPosition,
  PageOrientation,
} = require('docx');

// =============== HELPERS ===============
const p = (children, opts = {}) => new Paragraph({
  children: Array.isArray(children) ? children : [children],
  spacing: { after: 120, ...(opts.spacing || {}) },
  alignment: opts.alignment,
  heading: opts.heading,
  numbering: opts.numbering,
  indent: opts.indent,
  ...opts.extra,
});

const t = (text, opts = {}) => new TextRun({ text, ...opts });
const tBold = (text) => t(text, { bold: true });
const tItalic = (text) => t(text, { italics: true });
const empty = () => new Paragraph({ children: [], spacing: { after: 120 } });

// =============== CONTENT ===============
const children = [];

// TITLE
children.push(new Paragraph({
  children: [t("UMOWA POŻYCZKI", { bold: true, size: 32 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 120 },
}));

children.push(new Paragraph({
  children: [t("(konsolidacja zobowiązań)", { italics: true, size: 22, color: "666666" })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 360 },
}));

// PREAMBUŁA
children.push(p([
  t("zawarta w dniu "),
  tBold("[___] maja 2026 r."),
  t(" w "),
  tBold("[___]"),
  t(" pomiędzy:"),
]));

empty();

children.push(p([tBold("POŻYCZKODAWCĄ:")], { spacing: { after: 60 } }));

children.push(p([
  tBold("Romualdem Bernardem Krysiakiem"),
  t(", zamieszkałym w "),
  tBold("[___]"),
  t(", legitymującym się dowodem osobistym serii "),
  tBold("[___]"),
  t(" nr "),
  tBold("[___]"),
  t(", PESEL: "),
  tBold("[___]"),
  t(",  zwanym dalej „Pożyczkodawcą",
    { font: "Arial" }),
  t("\u201D,"),
]));

empty();

children.push(p([t("a")], { alignment: AlignmentType.CENTER, spacing: { after: 60 } }));

empty();

children.push(p([tBold("POŻYCZKOBIORCĄ:")], { spacing: { after: 60 } }));

children.push(p([
  tBold("Miłoszem Krug"),
  t(", zamieszkałym w "),
  tBold("[___]"),
  t(", legitymującym się dowodem osobistym serii "),
  tBold("[___]"),
  t(" nr "),
  tBold("[___]"),
  t(", PESEL: "),
  tBold("[___]"),
  t(", działającym jako założyciel podmiotu pod firmą Zenit Labs (w trakcie rejestracji jako spółka z ograniczoną odpowiedzialnością), zwanym dalej „Pożyczkobiorcą\u201D,"),
]));

empty();

children.push(p([
  t("dalej łącznie zwanymi „Stronami\u201D, a każda z osobna „Stroną\u201D."),
]));

empty();

children.push(p([t("o następującej treści:")], { alignment: AlignmentType.CENTER }));

empty();

// PREAMBUŁA OŚWIADCZENIA
children.push(new Paragraph({
  children: [t("PREAMBUŁA", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 180 },
}));

children.push(p([
  t("1. Pożyczkodawca jest udziałowcem (10% udziałów) w przyszłej spółce Zenit Labs sp. z o.o. (w trakcie rejestracji), prowadzącej projekt edukacyjnej platformy adaptacyjnej „Kurs na LDEK\u201D dla studentów stomatologii oraz medycyny."),
]));

children.push(p([
  t("2. Pożyczkodawca w przeszłości udzielił Pożyczkobiorcy pożyczki w kwocie "),
  tBold("8 000,00 PLN"),
  t(" (słownie: osiem tysięcy złotych 00/100), która do dnia zawarcia niniejszej umowy nie została zwrócona. Strony zgodnie potwierdzają istnienie tego zobowiązania."),
]));

children.push(p([
  t("3. W związku z bieżącymi potrzebami operacyjnymi projektu Zenit Labs, Pożyczkobiorca zwrócił się do Pożyczkodawcy o udzielenie dodatkowej pożyczki w kwocie "),
  tBold("22 500,00 PLN"),
  t(" (słownie: dwadzieścia dwa tysiące pięćset złotych 00/100)."),
]));

children.push(p([
  t("4. Strony postanawiają niniejszą umową skonsolidować dotychczasowe zobowiązanie z nową pożyczką, ustalając jednolite warunki spłaty łącznej kwoty "),
  tBold("30 500,00 PLN"),
  t(" (słownie: trzydzieści tysięcy pięćset złotych 00/100)."),
]));

empty();

// § 1 PRZEDMIOT UMOWY
children.push(new Paragraph({
  children: [t("§ 1", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Przedmiot umowy", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Pożyczkodawca udziela Pożyczkobiorcy pożyczki w łącznej kwocie "),
  tBold("30 500,00 PLN"),
  t(" (słownie: trzydzieści tysięcy pięćset złotych 00/100), na którą składają się:"),
]));

children.push(p([
  t("    a) "),
  tBold("8 000,00 PLN"),
  t(" tytułem konsolidacji zobowiązania, o którym mowa w pkt 2 Preambuły (saldo otwierające);"),
], { indent: { left: 360 } }));

children.push(p([
  t("    b) "),
  tBold("22 500,00 PLN"),
  t(" tytułem nowej pożyczki, przekazanej Pożyczkobiorcy w sposób określony w § 2."),
], { indent: { left: 360 } }));

children.push(p([
  t("2. Pożyczka udzielana jest na cele związane z finansowaniem operacyjnym projektu Zenit Labs w okresie kwiecień–sierpień 2026 r., w szczególności na pokrycie wynagrodzeń zespołu, kosztów infrastruktury chmurowej, narzędzi deweloperskich oraz silnika AI ANTARES."),
]));

children.push(p([
  t("3. Pożyczka jest "),
  tBold("nieoprocentowana"),
  t(". Wynagrodzenie Pożyczkodawcy z tytułu udzielenia pożyczki regulują postanowienia § 5 niniejszej umowy."),
]));

empty();

// § 2 PRZEKAZANIE KWOTY
children.push(new Paragraph({
  children: [t("§ 2", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Przekazanie kwoty pożyczki", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Kwota nowej pożyczki w wysokości 22 500,00 PLN zostanie przekazana Pożyczkobiorcy w terminie "),
  tBold("7 dni"),
  t(" od dnia podpisania niniejszej umowy, przelewem na rachunek bankowy Pożyczkobiorcy o numerze:"),
]));

children.push(p([
  tBold("[___-____-____-____-____-____-____]"),
], { indent: { left: 360 }, alignment: AlignmentType.CENTER }));

children.push(p([
  t("2. Za dzień przekazania pożyczki uważa się dzień uznania rachunku bankowego Pożyczkobiorcy."),
]));

children.push(p([
  t("3. Saldo otwierające w wysokości 8 000,00 PLN nie podlega ponownemu przekazaniu — zostaje uznane przez Strony jako kwota wcześniej przekazana i obecnie konsolidowana."),
]));

empty();

// § 3 WARUNKI ZWROTU
children.push(new Paragraph({
  children: [t("§ 3", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Warunki zwrotu pożyczki", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("Pożyczkobiorca zobowiązuje się do zwrotu kwoty pożyczki w jednym z poniższych scenariuszy, w zależności od zaistniałych okoliczności:"),
]));

empty();

children.push(p([tBold("Scenariusz A — Otrzymanie grantu AccelBoost"),]));

children.push(p([
  t("1. W przypadku otrzymania przez Pożyczkobiorcę (lub założoną przez niego spółkę Zenit Labs sp. z o.o.) grantu AccelBoost (Runda 7) w jakiejkolwiek kwocie, "),
  tBold("Pożyczkobiorca zobowiązuje się do zwrotu pełnej kwoty 30 500,00 PLN"),
  t(" w terminie "),
  tBold("14 dni"),
  t(" od dnia uznania rachunku bankowego Pożyczkobiorcy lub spółki kwotą pierwszej transzy grantu."),
]));

empty();

children.push(p([tBold("Scenariusz B — Brak grantu AccelBoost"),]));

children.push(p([
  t("2. W przypadku nieotrzymania grantu AccelBoost (Runda 7), zwrot kwoty pożyczki następować będzie w sposób ratalny z bieżących przychodów projektu Zenit Labs, według następujących zasad:"),
]));

children.push(p([
  t("    a) "),
  t("Pożyczkobiorca zobowiązuje się przekazywać Pożyczkodawcy "),
  tBold("50% (pięćdziesiąt procent) zysku netto"),
  t(" wygenerowanego przez projekt Zenit Labs w danym miesiącu kalendarzowym;"),
], { indent: { left: 360 } }));

children.push(p([
  t("    b) "),
  t("Pierwsza rata płatna jest na koniec miesiąca następującego po sesji egzaminacyjnej LDEK (wrzesień 2026 r.);"),
], { indent: { left: 360 } }));

children.push(p([
  t("    c) "),
  t("Kolejne raty płatne są w terminach miesięcznych do 15. dnia każdego kolejnego miesiąca;"),
], { indent: { left: 360 } }));

children.push(p([
  t("    d) "),
  t("Spłata trwa do momentu pełnego uregulowania kwoty pożyczki (30 500,00 PLN);"),
], { indent: { left: 360 } }));

children.push(p([
  t("    e) "),
  t("Pożyczkobiorca może w dowolnym momencie dokonać spłaty wcześniejszej (w całości lub w części) bez jakichkolwiek dodatkowych opłat."),
], { indent: { left: 360 } }));

empty();

children.push(p([
  t("3. Definicję pojęcia „zysk netto\u201D określa § 6 niniejszej umowy."),
]));

empty();

// § 4 KOLEJNOŚĆ ZALICZANIA
children.push(new Paragraph({
  children: [t("§ 4", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Kolejność zaliczania wpłat", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("Wpłaty dokonywane przez Pożyczkobiorcę zaliczane są w pierwszej kolejności na poczet kwoty głównej pożyczki, w drugiej kolejności na poczet ewentualnych kosztów dochodzenia roszczeń, w trzeciej kolejności na poczet wynagrodzenia Pożyczkodawcy określonego w § 5."),
]));

empty();

// § 5 BONUS LOJALNOŚCIOWY
children.push(new Paragraph({
  children: [t("§ 5", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Wynagrodzenie Pożyczkodawcy (bonus lojalnościowy)", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Tytułem wynagrodzenia za udzielenie pożyczki oraz wsparcie projektu w okresie krytycznym, Pożyczkobiorca zobowiązuje się przekazywać Pożyczkodawcy "),
  tBold("10% (dziesięć procent) zysku netto"),
  t(" projektu Zenit Labs miesięcznie, przez okres "),
  tBold("24 (dwudziestu czterech) miesięcy"),
  t(", liczony od dnia pełnego zwrotu kwoty pożyczki."),
]));

children.push(p([
  t("2. Wynagrodzenie, o którym mowa w ust. 1, jest niezależne od scenariusza zwrotu pożyczki (Scenariusz A lub B z § 3) i przysługuje Pożyczkodawcy w obu przypadkach."),
]));

children.push(p([
  t("3. Wynagrodzenie wypłacane jest w terminie do 15. dnia miesiąca następującego po miesiącu rozliczeniowym, na rachunek bankowy wskazany przez Pożyczkodawcę."),
]));

children.push(p([
  t("4. Wynagrodzenie określone w niniejszym paragrafie jest "),
  tBold("niezależne"),
  t(" od dywidendy przysługującej Pożyczkodawcy z tytułu posiadanych udziałów (10%) w spółce Zenit Labs sp. z o.o. i nie podlega zaliczeniu na poczet jakichkolwiek innych zobowiązań spółki wobec Pożyczkodawcy."),
]));

empty();

// § 6 DEFINICJA ZYSKU NETTO
children.push(new Paragraph({
  children: [t("§ 6", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Definicja zysku netto", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Przez „"),
  tBold("zysk netto"),
  t("\u201D Strony rozumieją kwotę przychodów projektu Zenit Labs (w szczególności z subskrypcji platformy Kurs na LDEK i produktów powiązanych) pomniejszoną o "),
  tBold("wszystkie udokumentowane koszty operacyjne"),
  t(", obejmujące w szczególności:"),
]));

const zyskBullets = [
  "wynagrodzenia członków zespołu i walidatorów merytorycznych;",
  "koszty infrastruktury chmurowej (Supabase, Vercel, hosting);",
  "koszty narzędzi deweloperskich (Cursor, Claude.ai, GitHub i inne);",
  "koszty silnika AI ANTARES (Claude API, Cohere, Pinecone);",
  "koszty marketingu, w tym programu ambasadorskiego i kampanii reklamowych;",
  "koszty obsługi prawnej i księgowej;",
  "koszty obsługi płatności (prowizje Stripe i analogiczne);",
  "podatki, składki ZUS i inne należności publicznoprawne;",
  "uzasadnione koszty rozwoju produktu i utrzymania platformy.",
];

zyskBullets.forEach(b => {
  children.push(new Paragraph({
    children: [t(b)],
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60 },
  }));
});

children.push(p([
  t("2. Pożyczkodawca ma prawo do "),
  tBold("wglądu w dokumentację finansową"),
  t(" projektu Zenit Labs (faktury, wyciągi bankowe, ewidencja przychodów i kosztów) raz na kwartał, w terminie uzgodnionym ze Stronami, w celu weryfikacji prawidłowości obliczenia zysku netto."),
]));

children.push(p([
  t("3. Pożyczkobiorca zobowiązuje się prowadzić rzetelną dokumentację finansową projektu i przekazywać Pożyczkodawcy comiesięczne zestawienie przychodów i kosztów wraz z kalkulacją zysku netto, najpóźniej do 10. dnia miesiąca następującego po miesiącu rozliczeniowym."),
]));

empty();

// § 7 ZABEZPIECZENIE I CESJA
children.push(new Paragraph({
  children: [t("§ 7", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Cesja zobowiązań na spółkę i zabezpieczenie", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Strony zgodnie postanawiają, że z chwilą rejestracji spółki "),
  tBold("Zenit Labs sp. z o.o."),
  t(" w Krajowym Rejestrze Sądowym, wszelkie zobowiązania Pożyczkobiorcy wynikające z niniejszej umowy "),
  tBold("przechodzą na spółkę"),
  t(" (przejęcie długu w trybie art. 519 Kodeksu cywilnego), na co Pożyczkodawca wyraża niniejszym zgodę."),
]));

children.push(p([
  t("2. Niezależnie od cesji, o której mowa w ust. 1, Pożyczkobiorca pozostaje "),
  tBold("solidarnie odpowiedzialny"),
  t(" za zobowiązania ze spółką do czasu pełnej spłaty pożyczki."),
]));

children.push(p([
  t("3. Strony potwierdzają, że Pożyczkodawca obejmie w spółce Zenit Labs sp. z o.o. "),
  tBold("10% (dziesięć procent) udziałów"),
  t(", co stanowi odrębne ustalenie pomiędzy Stronami i nie jest przedmiotem niniejszej umowy pożyczki."),
]));

empty();

// § 8 PCC
children.push(new Paragraph({
  children: [t("§ 8", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Podatek od czynności cywilnoprawnych", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Strony oświadczają, że są świadome obowiązków podatkowych wynikających z ustawy z dnia 9 września 2000 r. o podatku od czynności cywilnoprawnych (Dz.U. z 2024 r. poz. 295 z późn. zm.)."),
]));

children.push(p([
  t("2. Pożyczkobiorca zobowiązuje się złożyć deklarację PCC-3 we właściwym urzędzie skarbowym oraz uiścić należny podatek (0,5% kwoty pożyczki) w terminie 14 dni od dnia zawarcia umowy, "),
  tItalic("o ile pożyczka nie podlega zwolnieniu ustawowemu"),
  t(" — w szczególności na podstawie art. 9 pkt 10 lit. b) lub d) ustawy o PCC, jeżeli takie zwolnienie znajdzie zastosowanie ze względu na pokrewieństwo Stron lub cel pożyczki."),
]));

children.push(p([
  tItalic("[Uwaga praktyczna: do uzupełnienia po konsultacji z księgowym Romka — w zależności od stopnia pokrewieństwa zwolnienie może wynikać z innej podstawy prawnej.]"),
]));

empty();

// § 9 ROZWIĄZANIE
children.push(new Paragraph({
  children: [t("§ 9", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Rozwiązanie umowy i wypowiedzenie", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Pożyczkodawca może wypowiedzieć niniejszą umowę z zachowaniem "),
  tBold("3-miesięcznego okresu wypowiedzenia"),
  t(", w przypadku rażącego naruszenia jej postanowień przez Pożyczkobiorcę, w szczególności:"),
]));

const wypowBullets = [
  "zaprzestania prowadzenia projektu Zenit Labs przez okres dłuższy niż 3 miesiące;",
  "naruszenia obowiązków informacyjnych określonych w § 6;",
  "podejmowania działań mających na celu obejście postanowień § 5 lub § 6 umowy.",
];

wypowBullets.forEach(b => {
  children.push(new Paragraph({
    children: [t(b)],
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60 },
  }));
});

children.push(p([
  t("2. W przypadku wypowiedzenia umowy, Pożyczkobiorca zobowiązuje się do zwrotu pozostałej do spłaty kwoty pożyczki w terminie 6 miesięcy od dnia upływu okresu wypowiedzenia."),
]));

empty();

// § 10 POSTANOWIENIA KOŃCOWE
children.push(new Paragraph({
  children: [t("§ 10", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Postanowienia końcowe", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Wszelkie zmiany niniejszej umowy wymagają formy pisemnej pod rygorem nieważności."),
]));

children.push(p([
  t("2. W sprawach nieuregulowanych niniejszą umową zastosowanie znajdują przepisy Kodeksu cywilnego, w szczególności art. 720–724."),
]));

children.push(p([
  t("3. Ewentualne spory wynikłe z niniejszej umowy Strony zobowiązują się rozstrzygać polubownie. W przypadku braku porozumienia, sądem właściwym do rozstrzygania sporów będzie sąd powszechny właściwy miejscowo dla siedziby Pożyczkobiorcy (lub spółki Zenit Labs sp. z o.o. po cesji zobowiązań)."),
]));

children.push(p([
  t("4. Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze Stron."),
]));

children.push(p([
  t("5. Umowa wchodzi w życie z dniem jej podpisania przez obie Strony."),
]));

empty();
empty();

// PODPISY
children.push(p([
  t("…………………………………                                  …………………………………"),
], { alignment: AlignmentType.CENTER, spacing: { before: 600, after: 60 } }));

children.push(p([
  tBold("        Pożyczkodawca                                                Pożyczkobiorca        "),
], { alignment: AlignmentType.CENTER, spacing: { after: 60 } }));

children.push(p([
  tItalic("       (Romuald B. Krysiak)                                              (Miłosz Krug)            "),
], { alignment: AlignmentType.CENTER }));

empty();
empty();

// FOOTER NOTE
children.push(new Paragraph({
  children: [
    t("DRAFT — DO KONSULTACJI Z PRAWNIKIEM PRZED PODPISANIEM", { bold: true, size: 18, color: "AA0000" })
  ],
  alignment: AlignmentType.CENTER,
  spacing: { before: 360, after: 120 },
  border: {
    top: { style: BorderStyle.SINGLE, size: 6, color: "AA0000", space: 6 },
    bottom: { style: BorderStyle.SINGLE, size: 6, color: "AA0000", space: 6 },
  },
}));

children.push(new Paragraph({
  children: [
    t("Dokument przygotowany jako szablon roboczy. Przed podpisaniem zalecana konsultacja z prawnikiem ", { italics: true, size: 18, color: "666666" }),
    t("specjalizującym się w prawie cywilnym i podatkowym, w szczególności w zakresie:", { italics: true, size: 18, color: "666666" }),
  ],
  alignment: AlignmentType.CENTER,
  spacing: { after: 60 },
}));

const disclaimers = [
  "weryfikacji zwolnienia z PCC w kontekście pokrewieństwa Stron;",
  "skutków podatkowych wynagrodzenia z § 5 (10% zysku netto);",
  "klauzuli cesji zobowiązań na spółkę z § 7 ust. 1;",
  "ewentualnego doprecyzowania definicji zysku netto z § 6.",
];

disclaimers.forEach(d => {
  children.push(new Paragraph({
    children: [t(d, { italics: true, size: 18, color: "666666" })],
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 40 },
  }));
});

// =============== DOC ===============
const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Arial", size: 22 } } // 11pt
    },
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: "\u2022",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 }, // A4
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    children,
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/claude/Umowa_Pozyczki_Romek_Milosz.docx", buffer);
  console.log("OK: file written");
});
