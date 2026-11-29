const { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel,
        LevelFormat, BorderStyle, Table, TableRow, TableCell, WidthType, ShadingType } = require('docx');
const fs = require('fs');

const ADMIN = "Aleksandra Ziebart";
const ADDR = "ul. Sokoła 9b/1, 60-644 Poznań";
const MAIL = "info@zenitlabs.pl";
const SERVICE = "Kurs na LDEK";
const DOMAIN = "kursnaldek.pl";

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

function h1(t){return new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun(t)]});}
function h2(t){return new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun(t)]});}
function p(t){return new Paragraph({spacing:{after:120},children:[new TextRun(t)]});}
function pb(runs){return new Paragraph({spacing:{after:120},children:runs});}
function bullet(t){return new Paragraph({numbering:{reference:"b",level:0},spacing:{after:60},children:[new TextRun(t)]});}
function num(t){return new Paragraph({numbering:{reference:"n",level:0},spacing:{after:60},children:[new TextRun(t)]});}

function cell(text, w, head){
  return new TableCell({
    borders, width:{size:w,type:WidthType.DXA},
    shading: head ? {fill:"D5E8F0",type:ShadingType.CLEAR} : {fill:"FFFFFF",type:ShadingType.CLEAR},
    margins:{top:80,bottom:80,left:120,right:120},
    children:[new Paragraph({children:[new TextRun({text,bold:!!head})]})]
  });
}
function row(cells, w, head){
  return new TableRow({children: cells.map(c=>cell(c,w,head))});
}

// Processor table data
const procs = [
  ["Supabase","Baza danych, uwierzytelnianie, przechowywanie kont","UE / USA"],
  ["Vercel","Hosting i serwowanie aplikacji","USA"],
  ["Stripe","Obsługa płatności za dostęp płatny","USA"],
  ["Resend","Wysyłka wiadomości transakcyjnych (rejestracja, reset hasła)","UE (Irlandia)"],
  ["Anthropic","Generowanie wyjaśnień i treści edukacyjnych (Claude API)","USA"],
  ["Cohere","Przetwarzanie tekstu na potrzeby wyszukiwania semantycznego","USA"],
  ["Pinecone","Baza wektorowa wspierająca wyszukiwanie treści","USA"],
];

const colW = [2400, 4560, 2400];

const doc = new Document({
  styles:{
    default:{document:{run:{font:"Arial",size:22}}},
    paragraphStyles:[
      {id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,
        run:{size:30,bold:true,font:"Arial",color:"002A27"},
        paragraph:{spacing:{before:280,after:160},outlineLevel:0}},
      {id:"Heading2",name:"Heading 2",basedOn:"Normal",next:"Normal",quickFormat:true,
        run:{size:25,bold:true,font:"Arial",color:"367368"},
        paragraph:{spacing:{before:200,after:120},outlineLevel:1}},
    ]
  },
  numbering:{config:[
    {reference:"b",levels:[{level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:720,hanging:360}}}}]},
    {reference:"n",levels:[{level:0,format:LevelFormat.DECIMAL,text:"%1.",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:720,hanging:360}}}}]},
  ]},
  sections:[{
    properties:{page:{size:{width:11906,height:16838},margin:{top:1440,right:1440,bottom:1440,left:1440}}},
    children:[
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:60},children:[new TextRun({text:"POLITYKA PRYWATNOŚCI",bold:true,size:40,color:"002A27"})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:40},children:[new TextRun({text:`Serwis ${SERVICE} (${DOMAIN})`,size:24,color:"367368"})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:280},children:[new TextRun({text:"Data wejścia w życie: ______________",italics:true,size:20})]}),

      h1("1. Postanowienia ogólne"),
      pb([new TextRun("Niniejsza Polityka Prywatności określa zasady przetwarzania danych osobowych użytkowników serwisu "),new TextRun({text:SERVICE,bold:true}),new TextRun(`, dostępnego pod adresem ${DOMAIN} (dalej: „Serwis").`)]),
      p("Dokument ma charakter informacyjny i stanowi realizację obowiązku informacyjnego wynikającego z art. 13 Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych (dalej: „RODO")."),
      p("Korzystając z Serwisu, użytkownik akceptuje zasady opisane w niniejszej Polityce. Polityka nie ogranicza praw użytkownika wynikających z przepisów prawa."),

      h1("2. Administrator danych osobowych"),
      pb([new TextRun("Administratorem danych osobowych jest "),new TextRun({text:ADMIN,bold:true}),new TextRun(`, ${ADDR} (dalej: „Administrator").`)]),
      pb([new TextRun("Kontakt z Administratorem we wszelkich sprawach dotyczących przetwarzania danych osobowych jest możliwy pod adresem e-mail: "),new TextRun({text:MAIL,bold:true}),new TextRun(".")]),

      h1("3. Zakres i cele przetwarzania danych"),
      p("Administrator przetwarza dane osobowe w następujących celach i zakresie:"),
      h2("3.1. Założenie i prowadzenie konta użytkownika"),
      p("Zakres: adres e-mail, hasło (przechowywane w postaci zaszyfrowanej), data utworzenia konta oraz dane związane z aktywnością na koncie."),
      pb([new TextRun({text:"Podstawa prawna: ",bold:true}),new TextRun("art. 6 ust. 1 lit. b RODO – niezbędność do wykonania umowy o świadczenie usług drogą elektroniczną.")]),
      h2("3.2. Świadczenie usług edukacyjnych"),
      p("Zakres: dane o postępach w nauce, wynikach, sesjach nauki oraz preferencjach generowanych przez system adaptacyjny ANTARES, służące personalizacji procesu nauki (np. powtórki rozłożone w czasie, dobór trudności)."),
      pb([new TextRun({text:"Podstawa prawna: ",bold:true}),new TextRun("art. 6 ust. 1 lit. b RODO – niezbędność do wykonania umowy.")]),
      h2("3.3. Obsługa płatności za dostęp płatny"),
      p("Dostęp do treści podstawowych Serwisu jest bezpłatny. Dostęp do treści rozszerzonych (dodatkowych lat / modułów) jest płatny. Płatności obsługuje zewnętrzny operator – Stripe."),
      p("Zakres: dane niezbędne do realizacji płatności oraz potwierdzenia transakcji. Administrator nie przechowuje pełnych danych kart płatniczych – są one przetwarzane bezpośrednio przez operatora płatności."),
      pb([new TextRun({text:"Podstawa prawna: ",bold:true}),new TextRun("art. 6 ust. 1 lit. b RODO (wykonanie umowy) oraz art. 6 ust. 1 lit. c RODO (obowiązki prawne, w tym rozliczeniowo-księgowe).")]),
      h2("3.4. Obsługa korespondencji i zapytań"),
      p("Zakres: dane podane w wiadomości kierowanej do Administratora (np. adres e-mail, treść zapytania)."),
      pb([new TextRun({text:"Podstawa prawna: ",bold:true}),new TextRun("art. 6 ust. 1 lit. f RODO – prawnie uzasadniony interes Administratora polegający na udzielaniu odpowiedzi na zapytania.")]),
      h2("3.5. Ustalenie, dochodzenie lub obrona roszczeń"),
      pb([new TextRun({text:"Podstawa prawna: ",bold:true}),new TextRun("art. 6 ust. 1 lit. f RODO – prawnie uzasadniony interes Administratora.")]),

      h1("4. Odbiorcy danych (podmioty przetwarzające)"),
      p("Dane osobowe mogą być powierzane do przetwarzania zaufanym podmiotom (procesorom), które świadczą na rzecz Administratora usługi techniczne niezbędne do działania Serwisu. Podmioty te przetwarzają dane wyłącznie na udokumentowane polecenie Administratora, na podstawie zawartych umów powierzenia przetwarzania:"),
      new Table({
        width:{size:9360,type:WidthType.DXA},
        columnWidths:colW,
        rows:[
          row(["Podmiot","Cel przetwarzania","Lokalizacja"],colW,true),
          ...procs.map(r=>row(r,colW,false)),
        ]
      }),
      new Paragraph({spacing:{after:120},children:[]}),

      h1("5. Przekazywanie danych poza Europejski Obszar Gospodarczy (EOG)"),
      p("Część podmiotów przetwarzających (m.in. Vercel, Stripe, Anthropic, Cohere, Pinecone) ma siedzibę lub przetwarza dane na terytorium Stanów Zjednoczonych, czyli poza EOG."),
      p("W takich przypadkach przekazanie danych odbywa się na podstawie odpowiednich mechanizmów zabezpieczających przewidzianych w RODO, w szczególności standardowych klauzul umownych zatwierdzonych przez Komisję Europejską (art. 46 RODO) oraz – tam gdzie ma to zastosowanie – w oparciu o decyzję Komisji Europejskiej w sprawie ram ochrony danych UE–USA (Data Privacy Framework)."),
      p("Użytkownik ma prawo uzyskać kopię stosowanych zabezpieczeń, kontaktując się z Administratorem."),

      h1("6. Okres przechowywania danych"),
      bullet("Dane związane z kontem użytkownika – przez okres posiadania konta, a po jego usunięciu przez czas niezbędny do rozliczenia usługi oraz przedawnienia ewentualnych roszczeń."),
      bullet("Dane rozliczeniowe i księgowe – przez okres wymagany przepisami prawa podatkowego i rachunkowego."),
      bullet("Dane przetwarzane w celu obsługi korespondencji – przez czas niezbędny do udzielenia odpowiedzi, a następnie do upływu okresu przedawnienia roszczeń."),

      h1("7. Prawa użytkownika"),
      p("W związku z przetwarzaniem danych osobowych użytkownikowi przysługują następujące prawa:"),
      bullet("prawo dostępu do swoich danych oraz otrzymania ich kopii (art. 15 RODO),"),
      bullet("prawo do sprostowania (poprawiania) danych (art. 16 RODO),"),
      bullet("prawo do usunięcia danych – „prawo do bycia zapomnianym" (art. 17 RODO),"),
      bullet("prawo do ograniczenia przetwarzania (art. 18 RODO),"),
      bullet("prawo do przenoszenia danych (art. 20 RODO),"),
      bullet("prawo do wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21 RODO),"),
      bullet("prawo do wniesienia skargi do organu nadzorczego – Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa)."),
      pb([new TextRun("W celu realizacji powyższych praw należy skontaktować się z Administratorem pod adresem: "),new TextRun({text:MAIL,bold:true}),new TextRun(".")]),

      h1("8. Dobrowolność podania danych"),
      p("Podanie danych osobowych jest dobrowolne, jednak niezbędne do założenia konta oraz korzystania z usług Serwisu. Brak podania wymaganych danych uniemożliwia zawarcie i wykonanie umowy o świadczenie usług drogą elektroniczną."),

      h1("9. Profilowanie i decyzje zautomatyzowane"),
      p("System adaptacyjny Serwisu (ANTARES) dostosowuje treści i tempo nauki do aktywności i wyników użytkownika. Działania te służą wyłącznie personalizacji procesu edukacyjnego i nie wywołują wobec użytkownika skutków prawnych ani nie wpływają na niego w podobnie istotny sposób w rozumieniu art. 22 RODO."),

      h1("10. Wiek użytkowników"),
      p("Serwis jest przeznaczony dla osób pełnoletnich (studentów oraz absolwentów kierunków medycznych i lekarsko-dentystycznych). Administrator nie kieruje usług do osób, które nie ukończyły 18. roku życia, i nie przetwarza świadomie danych takich osób."),

      h1("11. Zmiany Polityki Prywatności"),
      p("Administrator zastrzega sobie prawo do wprowadzania zmian w niniejszej Polityce. O istotnych zmianach użytkownicy zostaną poinformowani poprzez Serwis lub wiadomość e-mail. Aktualna wersja Polityki jest zawsze dostępna w Serwisie."),

      // ===== COOKIES =====
      new Paragraph({pageBreakBefore:true,alignment:AlignmentType.CENTER,spacing:{after:60},children:[new TextRun({text:"POLITYKA COOKIES",bold:true,size:40,color:"002A27"})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:280},children:[new TextRun({text:`Serwis ${SERVICE} (${DOMAIN})`,size:24,color:"367368"})]}),

      h1("1. Czym są pliki cookies"),
      p("Pliki cookies to niewielkie pliki tekstowe zapisywane na urządzeniu użytkownika podczas korzystania z Serwisu. Umożliwiają one prawidłowe działanie strony oraz utrzymanie sesji zalogowanego użytkownika."),

      h1("2. Rodzaje wykorzystywanych cookies"),
      p("Serwis wykorzystuje wyłącznie pliki cookies niezbędne do jego prawidłowego funkcjonowania (tzw. cookies techniczne / niezbędne), w szczególności:"),
      bullet("cookies sesyjne oraz uwierzytelniające – umożliwiające zalogowanie się i utrzymanie sesji użytkownika (obsługiwane m.in. przez mechanizm uwierzytelniania Supabase),"),
      bullet("cookies zapewniające bezpieczeństwo i poprawne działanie Serwisu."),
      p("Serwis NIE wykorzystuje plików cookies o charakterze analitycznym, statystycznym ani marketingowym (np. Google Analytics, piksele reklamowe, narzędzia śledzące)."),

      h1("3. Podstawa prawna"),
      p("Pliki cookies niezbędne do świadczenia usługi żądanej przez użytkownika nie wymagają uzyskania odrębnej zgody. Ich stosowanie odbywa się na podstawie art. 173 ust. 3 ustawy Prawo telekomunikacyjne (cookies konieczne do realizacji usługi)."),
      p("Z uwagi na brak stosowania cookies analitycznych i marketingowych, Serwis nie wymaga wyświetlania banera zgody na cookies w zakresie wykraczającym poza informację o cookies niezbędnych."),

      h1("4. Zarządzanie plikami cookies"),
      p("Użytkownik może w każdej chwili zmienić ustawienia dotyczące plików cookies w swojej przeglądarce internetowej, w tym je zablokować lub usunąć. Należy jednak pamiętać, że ograniczenie cookies niezbędnych może uniemożliwić poprawne działanie Serwisu, w tym logowanie."),

      h1("5. Zmiany"),
      p("W przypadku wdrożenia w przyszłości narzędzi analitycznych lub marketingowych, niniejsza Polityka zostanie zaktualizowana, a użytkownikom zostanie udostępniony mechanizm zarządzania zgodami (baner cookies)."),

      new Paragraph({spacing:{before:400},alignment:AlignmentType.CENTER,children:[new TextRun({text:"— Koniec dokumentu —",italics:true,size:18,color:"888888"})]}),
    ]
  }]
});

Packer.toBuffer(doc).then(buf=>{
  fs.writeFileSync("/home/claude/polityka.docx",buf);
  console.log("OK");
});
