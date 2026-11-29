const { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel,
        LevelFormat, BorderStyle } = require('docx');
const fs = require('fs');

const ADMIN = "Aleksandra Ziebart";
const ADDR = "ul. Sokoła 9b/1, 60-644 Poznań";
const MAIL = "info@zenitlabs.pl";
const SERVICE = "Kurs na LDEK";
const DOMAIN = "kursnaldek.pl";
const DNI = "45";

function h1(t){return new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun(t)]});}
function p(t){return new Paragraph({spacing:{after:120},children:[new TextRun(t)]});}
function pb(runs){return new Paragraph({spacing:{after:120},children:runs});}
function li(t){return new Paragraph({numbering:{reference:"n",level:0},spacing:{after:60},children:[new TextRun(t)]});}
function lib(runs){return new Paragraph({numbering:{reference:"n",level:0},spacing:{after:60},children:runs});}
function bl(t){return new Paragraph({numbering:{reference:"b",level:0},spacing:{after:60},children:[new TextRun(t)]});}
function quote(t){return new Paragraph({spacing:{before:80,after:80},indent:{left:560},border:{left:{style:BorderStyle.SINGLE,size:18,color:"C9A84C",space:12}},children:[new TextRun({text:t,italics:true})]});}

const doc = new Document({
  styles:{
    default:{document:{run:{font:"Arial",size:22}}},
    paragraphStyles:[
      {id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,
        run:{size:26,bold:true,font:"Arial",color:"002A27"},
        paragraph:{spacing:{before:260,after:140},outlineLevel:0}},
    ]
  },
  numbering:{config:[
    {reference:"n",levels:[{level:0,format:LevelFormat.DECIMAL,text:"%1.",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:680,hanging:360}}}}]},
    {reference:"b",levels:[{level:0,format:LevelFormat.BULLET,text:"\u2022",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:680,hanging:360}}}}]},
  ]},
  sections:[{
    properties:{page:{size:{width:11906,height:16838},margin:{top:1440,right:1440,bottom:1440,left:1440}}},
    children:[
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:60},children:[new TextRun({text:"REGULAMIN SERWISU",bold:true,size:40,color:"002A27"})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:40},children:[new TextRun({text:`${SERVICE} (${DOMAIN})`,size:24,color:"367368"})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:280},children:[new TextRun({text:"Data wejścia w życie: ______________",italics:true,size:20})]}),

      h1("§1. Postanowienia ogólne"),
      li("Niniejszy Regulamin określa zasady korzystania z serwisu internetowego dostępnego pod adresem "+DOMAIN+" (dalej: «Serwis»), w tym zasady świadczenia usług drogą elektroniczną oraz zasady zawierania umów o dostarczanie treści cyfrowych."),
      lib([new TextRun("Usługodawcą oraz właścicielem Serwisu jest "),new TextRun({text:ADMIN,bold:true}),new TextRun(", "+ADDR+" (dalej: «Usługodawca»).")]),
      lib([new TextRun("Kontakt z Usługodawcą jest możliwy pod adresem e-mail: "),new TextRun({text:MAIL,bold:true}),new TextRun(".")]),
      li("Regulamin stanowi regulamin świadczenia usług drogą elektroniczną w rozumieniu ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną."),
      li("Korzystanie z Serwisu oznacza akceptację niniejszego Regulaminu."),

      h1("§2. Definicje"),
      bl("Użytkownik – osoba fizyczna posiadająca pełną zdolność do czynności prawnych, korzystająca z Serwisu."),
      bl("Konsument – Użytkownik będący konsumentem w rozumieniu art. 22[1] Kodeksu cywilnego."),
      bl("Konto – indywidualny panel Użytkownika w Serwisie, dostępny po rejestracji."),
      bl("Treści cyfrowe – materiały edukacyjne udostępniane w Serwisie, w tym baza pytań egzaminacyjnych, wyjaśnienia, moduły nauki oraz funkcje systemu adaptacyjnego."),
      bl("Dostęp Płatny – odpłatny, jednorazowy dostęp do rozszerzonych Treści cyfrowych udzielany na czas oznaczony."),
      bl("Operator Płatności – Stripe, podmiot obsługujący płatności w Serwisie."),

      h1("§3. Rodzaje i zakres usług"),
      li("Serwis jest platformą edukacyjną wspierającą przygotowanie do egzaminów lekarsko-dentystycznych i lekarskich (m.in. LDEK/LEK), wykorzystującą system powtórek rozłożonych w czasie oraz mechanizmy adaptacyjne."),
      li("W ramach Serwisu Usługodawca świadczy nieodpłatnie usługę prowadzenia Konta oraz dostęp do podstawowych Treści cyfrowych."),
      li("Dostęp do rozszerzonych Treści cyfrowych (dodatkowych lat / modułów) jest odpłatny i udzielany jako Dostęp Płatny."),

      h1("§4. Wymagania techniczne"),
      li("Do korzystania z Serwisu niezbędne jest: urządzenie z dostępem do Internetu, aktualna wersja przeglądarki internetowej obsługującej JavaScript i pliki cookies oraz aktywny adres e-mail."),
      li("Usługodawca nie ponosi odpowiedzialności za nieprawidłowe działanie Serwisu wynikające z niespełnienia powyższych wymagań po stronie Użytkownika."),

      h1("§5. Rejestracja i Konto"),
      li("Założenie Konta wymaga podania adresu e-mail oraz ustalenia hasła, a także akceptacji Regulaminu i Polityki Prywatności."),
      li("Użytkownik zobowiązany jest do podania prawdziwych danych oraz do nieudostępniania danych logowania osobom trzecim."),
      li("Użytkownik może w każdej chwili usunąć Konto, kontaktując się z Usługodawcą. Usunięcie Konta nie wpływa na ważność i wykonanie zawartych wcześniej umów o Dostęp Płatny."),

      h1("§6. Dostęp Płatny — zawarcie umowy i czas trwania"),
      lib([new TextRun("Dostęp Płatny jest dostępem "),new TextRun({text:"jednorazowym, udzielanym na czas oznaczony "+DNI+" dni",bold:true}),new TextRun(", liczony od momentu jego aktywacji (udostępnienia Treści cyfrowych).")]),
      li("Po upływie okresu, o którym mowa w ust. 1, Dostęp Płatny wygasa automatycznie. Dostęp nie odnawia się samoczynnie i nie wiąże się z żadnymi cyklicznymi opłatami."),
      li("Ceny prezentowane w Serwisie są cenami brutto, podanymi w złotych polskich."),
      li("Umowa o Dostęp Płatny zostaje zawarta z chwilą skutecznego dokonania płatności za pośrednictwem Operatora Płatności."),
      li("Płatności obsługiwane są przez Operatora Płatności. Usługodawca nie przechowuje danych kart płatniczych Użytkownika."),

      h1("§7. Rozpoczęcie świadczenia i utrata prawa odstąpienia"),
      li("Konsumentowi co do zasady przysługuje prawo do odstąpienia od umowy zawartej na odległość w terminie 14 dni od dnia jej zawarcia, bez podania przyczyny, zgodnie z art. 27 ustawy z dnia 30 maja 2014 r. o prawach konsumenta."),
      li("Z uwagi na charakter usługi (dostarczanie treści cyfrowych niezapisanych na nośniku materialnym, udostępnianych natychmiast po zakupie), prawo odstąpienia może zostać wyłączone na zasadach określonych w ust. 3."),
      li("Składając zamówienie na Dostęp Płatny, Konsument przed dokonaniem płatności składa wyraźne oświadczenie poprzez zaznaczenie odpowiedniego pola (checkbox) o treści:"),
      quote("«Żądam rozpoczęcia świadczenia (udostępnienia treści cyfrowych) przed upływem 14-dniowego terminu na odstąpienie od umowy i przyjmuję do wiadomości, że w związku z tym tracę prawo do odstąpienia od umowy.»"),
      lib([new TextRun("Złożenie powyższego oświadczenia oraz udostępnienie Treści cyfrowych skutkuje "),new TextRun({text:"utratą prawa do odstąpienia od umowy",bold:true}),new TextRun(" zgodnie z art. 38 pkt 13 ustawy o prawach konsumenta.")]),
      li("Usługodawca potwierdza Konsumentowi zawarcie umowy oraz złożone oświadczenie na trwałym nośniku (wiadomość e-mail) po dokonaniu zakupu."),
      li("W przypadku, gdy Konsument nie złoży oświadczenia, o którym mowa w ust. 3, zachowuje prawo do odstąpienia od umowy w terminie 14 dni; w takim przypadku dostęp do rozszerzonych Treści cyfrowych może nie zostać udostępniony przed upływem tego terminu."),

      h1("§8. Reklamacje"),
      li("Usługodawca zobowiązany jest dostarczyć Treści cyfrowe zgodne z umową."),
      lib([new TextRun("Reklamacje dotyczące funkcjonowania Serwisu lub niezgodności Treści cyfrowych z umową należy zgłaszać na adres e-mail: "),new TextRun({text:MAIL,bold:true}),new TextRun(".")]),
      li("Zgłoszenie reklamacyjne powinno zawierać opis problemu oraz dane umożliwiające kontakt i identyfikację Konta."),
      li("Usługodawca rozpatruje reklamację w terminie 14 dni od dnia jej otrzymania i informuje Użytkownika o sposobie jej rozpatrzenia na podany adres e-mail."),
      li("Uprawnienia Konsumenta z tytułu braku zgodności Treści cyfrowych z umową reguluje ustawa o prawach konsumenta. Uprawnienia te nie podlegają wyłączeniu i przysługują niezależnie od utraty prawa odstąpienia, o którym mowa w §7."),

      h1("§9. Zasady korzystania z Serwisu"),
      li("Użytkownik zobowiązany jest korzystać z Serwisu zgodnie z prawem, Regulaminem oraz dobrymi obyczajami."),
      li("Zakazane jest dostarczanie treści o charakterze bezprawnym."),
      lib([new TextRun({text:"Zabronione jest kopiowanie, zwielokrotnianie, rozpowszechnianie lub udostępnianie osobom trzecim Treści cyfrowych Serwisu poza zakresem dozwolonego użytku osobistego.",bold:false})]),
      li("Wszelkie Treści cyfrowe oraz elementy Serwisu (w tym baza pytań, wyjaśnienia, oprogramowanie, znaki towarowe) stanowią przedmiot praw własności intelektualnej i podlegają ochronie prawnej."),

      h1("§10. Odpowiedzialność"),
      li("Serwis ma charakter pomocniczy i edukacyjny. Usługodawca dokłada starań o aktualność i poprawność merytoryczną Treści cyfrowych, jednak nie gwarantuje uzyskania przez Użytkownika konkretnego wyniku egzaminu."),
      li("Usługodawca nie ponosi odpowiedzialności za przerwy w działaniu Serwisu wynikające z przyczyn niezależnych (siła wyższa, awarie dostawców usług technicznych, prace konserwacyjne), z zastrzeżeniem bezwzględnie obowiązujących przepisów dotyczących Konsumentów."),

      h1("§11. Dane osobowe"),
      li("Administratorem danych osobowych jest Usługodawca. Szczegółowe zasady przetwarzania danych określa Polityka Prywatności dostępna w Serwisie."),

      h1("§12. Pozasądowe rozwiązywanie sporów"),
      li("Konsument ma możliwość skorzystania z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń, m.in. przez wojewódzkie inspektoraty Inspekcji Handlowej oraz powiatowych (miejskich) rzeczników konsumentów."),
      li("Pod adresem https://ec.europa.eu/consumers/odr dostępna jest unijna platforma internetowego rozstrzygania sporów konsumenckich (platforma ODR)."),

      h1("§13. Postanowienia końcowe"),
      li("Usługodawca zastrzega sobie prawo do zmiany Regulaminu z ważnych przyczyn (np. zmiana przepisów, zmiana zakresu usług). O zmianach Użytkownicy zostaną poinformowani z odpowiednim wyprzedzeniem. Do umów zawartych przed zmianą stosuje się Regulamin w brzmieniu dotychczasowym."),
      li("W sprawach nieuregulowanych zastosowanie mają przepisy prawa polskiego, w szczególności Kodeksu cywilnego, ustawy o prawach konsumenta oraz ustawy o świadczeniu usług drogą elektroniczną."),
      li("Regulamin obowiązuje od daty wskazanej na wstępie."),

      new Paragraph({spacing:{before:400},alignment:AlignmentType.CENTER,children:[new TextRun({text:"— Koniec dokumentu —",italics:true,size:18,color:"888888"})]}),
    ]
  }]
});

Packer.toBuffer(doc).then(buf=>{fs.writeFileSync("/home/claude/regulamin.docx",buf);console.log("OK");});
