# Dokumenty prawne dla sklepu online

## Human

Czego my potrzebujemy? Regulamin, polityka prywatności, rodo? Coś jeszcze?

## Assistant

Cześć Miłosz! Dobra, temat ważny i nudny jak flaki z olejem, ale lepiej ogarnąć to teraz niż dostać pismo z UODO tuż przed launchem we wrześniu. Lecimy.

Wyobraź sobie, że Kurs na LDEK to sklep. Zanim wpuścisz klientów, musisz na drzwiach powiesić kilka "regulaminów na ścianie", a w zapleczu mieć papiery, których klient nie widzi, ale kontrola owszem. Podzielę to na te dwie kupki.

## Co MUSI być widoczne dla użytkownika (na stronie)

**1. Regulamin (Terms of Service / Regulamin świadczenia usług drogą elektroniczną)**
To serce całości. Wymóg z ustawy o świadczeniu usług drogą elektroniczną. Musi opisywać: kto świadczy usługę (Zenit Labs sp. z o.o. — dane rejestrowe, NIP, KRS), czym jest usługa, jak działa subskrypcja, ceny, sposób płatności (Stripe), warunki techniczne (jaki browser itd.), reklamacje, no i **prawo odstąpienia od umowy**. Tu masz haczyk — o tym za chwilę.

**2. Polityka prywatności**
Wymóg z RODO (art. 13). To dokument, który mówi userowi: jakie dane zbieram, po co, na jakiej podstawie prawnej, komu je przekazuję (Supabase, Vercel, Stripe, Resend, Anthropic, Cohere, Pinecone — wszystkie jako *procesorzy/podprocesorzy*), jak długo trzymam, jakie ma prawa (dostęp, sprostowanie, usunięcie, przenoszenie). To jest must-have.

**3. Polityka cookies + baner zgody**
Osobno od polityki prywatności (choć często łączone). Jeśli masz analytics, piksele, cokolwiek nie-niezbędnego technicznie — potrzebujesz **aktywnej zgody** (baner z realnym "odrzuć", nie tylko "akceptuj wszystko"). Prawo telekomunikacyjne + RODO.

## Co MUSI być w zapleczu (dokumenty wewnętrzne / umowy)

**4. Umowy powierzenia przetwarzania danych (DPA)** z każdym dostawcą, który dotyka danych userów. Dobra wiadomość: Supabase, Vercel, Stripe, Anthropic, Resend mają gotowe DPA do podpisu/akceptacji online. Twoje zadanie to je **zaakceptować i zarchiwizować**, nie pisać od zera.

**5. Rejestr czynności przetwarzania (RCP, art. 30 RODO)**
Wewnętrzny excel/dokument: jakie procesy przetwarzają dane, na jakiej podstawie. Przy B2C z subskrypcjami formalnie jesteś zobowiązany. Brzmi groźnie, w praktyce to tabelka.

## Trzy rzeczy, które łatwo przeoczyć (a zabolą)

**A) Prawo odstąpienia vs treści cyfrowe.** Konsument ma 14 dni na odstąpienie od umowy zawartej online. ALE jeśli dajesz mu dostęp do treści cyfrowych od razu, możesz to prawo "wyłączyć" — pod warunkiem że user **świadomie zaznaczy checkbox** typu "wyrażam zgodę na rozpoczęcie świadczenia przed upływem 14 dni i przyjmuję do wiadomości, że tracę prawo odstąpienia". Bez tego checkboxa każdy może wziąć miesiąc, przerobić bazę pytań i poprosić o zwrot. Wbuduj to w flow Stripe checkout.

**B) Transfer danych poza EU.** Anthropic (Claude API) i część innych to USA. Musisz to ujawnić w polityce prywatności i oprzeć na odpowiednim mechanizmie (Standard Contractual Clauses / Data Privacy Framework). Resend masz na szczęście w EU/Irlandii, więc maile są czyste.

**C) Reklamacje + ODR.** Musisz podać procedurę reklamacyjną i link do platformy ODR (rozstrzyganie sporów konsumenckich online).

## Czego NIE potrzebujesz (na razie)

- **IOD (Inspektor Ochrony Danych)** — nie musisz, dopóki nie przetwarzasz danych na masową skalę albo wrażliwych (a uwaga: jeśli kiedyś zbierzesz dane zdrowotne userów, np. w kontekście OSCE/symulacji — to się zmienia).
- **DPIA (ocena skutków)** — przy zwykłej platformie e-learningowej raczej nie, chyba że ANTARES zacznie profilować mocno (scoring "exam readiness" może się ocierać o profilowanie — warto mieć z tyłu głowy).

---

Konkretny next step, żebyś nie utknął (klasyczny ADHD-trap "od czego zacząć"): zacznij od **Polityki Prywatności**, bo ona wymusza inwentaryzację wszystkich procesorów — a tę listę i tak musisz mieć do reszty dokumentów. Jak ją ogarniesz, regulamin i cookies pójdą szybciej, bo będą się do niej odwoływać.

Chcesz, żebym przygotował Ci szkielet (draft) Polityki Prywatności pod konkretnie Twój stack — z rozpisaną listą procesorów, podstawami prawnymi i miejscami transferu poza EU? Mogę zrobić to jako gotowy dokument do edycji.

## Human

Nie mamy zarejestrowanej działalności, osoba fizyczna tym operuje

## Assistant

Aha, to zmienia kilka rzeczy — ale spokojnie, nie wywraca wszystkiego do góry nogami. Rozłóżmy to na czynniki pierwsze, bo tu jest jedna pułapka prawna i jedna biznesowa.

## Najpierw brutalna prawda

To, że nie masz zarejestrowanej firmy, **nie znaczy, że nie prowadzisz działalności gospodarczej w oczach prawa**. W Polsce działalność to nie "papier z urzędu", tylko *faktyczne robienie czegoś* w sposób: zarobkowy + zorganizowany + ciągły. Sprzedaż subskrypcji przez Stripe, regularnie, z marką i zespołem — to spełnia wszystkie trzy przesłanki jak w podręczniku. Czyli z perspektywy prawa **operujesz biznesem, tylko bez rejestracji.**

To nie jest "szara strefa light", to jest niezarejestrowana działalność gospodarcza, a od momentu pierwszej płatności od klienta robi się z tego konkret podatkowy i prawny. Nie straszę — po prostu mówię prosto, jak dla kumpla: tak tego zostawić na launch we wrześniu się nie da.

## Dlaczego to musi być spółka (albo chociaż JDG), zanim ruszysz

Trzy twarde powody, ułożone w łańcuszek przyczynowo-skutkowy:

**1. Stripe i tak Cię zmusi.** Stripe przy aktywacji wypłat pyta o typ podmiotu, NIP/tax ID, dane do rozliczeń. Osoba fizyczna bez działalności w Polsce raczej nie przejdzie weryfikacji do regularnej sprzedaży subskrypcji — a jak przejdzie, to i tak generujesz przychód, który musi gdzieś wylądować podatkowo.

**2. Regulamin musi wskazać usługodawcę.** Konsument ma prawo wiedzieć, z kim zawiera umowę. "Miłosz Krysiak, osoba fizyczna" jako sprzedawca usługi cyfrowej za pieniądze = jesteś przedsiębiorcą wobec konsumenta z całą odpowiedzialnością (rękojmia, reklamacje, odstąpienia), ale **bez ograniczenia odpowiedzialności**, jakie daje sp. z o.o. Czyli odpowiadasz całym majątkiem prywatnym. Mieszkanie, oszczędności, wszystko.

**3. Twoja własna pamięć to potwierdza.** W notatkach masz przecież: *"sp. z o.o. (not JDG) required for most accelerator programs"* i wzmianki o Romualdzie jako 10% udziałowcu oraz CFO/CEO struktury. Czyli plan zawsze był spółkowy — tylko formalnie jeszcze nie wystartował. To moment, żeby to dopiąć.

## Co realnie masz do wyboru

**Opcja A — sp. z o.o.** To jest to, do czego i tak zmierzasz (udziałowcy, zespół, granty FENG, inwestor rodzinny). Chroni Twój majątek prywatny, wygląda poważnie dla inwestorów i akceleratorów, i Stripe ją kocha. Minus: koszt założenia, księgowość, ZUS od ewentualnego wynagrodzenia, podwójne opodatkowanie (CIT + dywidenda) — choć estoński CIT to mocno łagodzi.

**Opcja B — JDG (jednoosobowa działalność).** Tańsza, prostsza, szybka (rejestracja online w dzień). Ale: odpowiadasz całym majątkiem, nie spełnia wymogów większości akceleratorów, i kiepsko się w nią wpakuje udziałowców. Dla Ciebie to ślepa uliczka, bo masz Romualda z 10% i plany grantowe.

**Opcja C — działalność nierejestrowana.** Odpada. Limit przychodu to ułamek tego, co planujesz, nie wpuścisz wspólnika, i tak nie przejdziesz przez Stripe na poważnie. Wspominam tylko, żebyś wiedział, że to nie jest droga.

## Konkret, co bym zrobił na Twoim miejscu

Skoro i tak finalnie ma być sp. z o.o. (granty, udziałowcy, ochrona majątku) — **rejestruj spółkę przez S24** (system Ministerstwa Sprawiedliwości, online, wzorzec umowy, ~6000 zł kapitału + drobne opłaty, działa w dni, nie tygodnie). Dopiero mając KRS i NIP:

1. wpinasz dane spółki do Stripe,
2. dane spółki jako usługodawcy lecą do regulaminu,
3. spółka jest administratorem danych w polityce prywatności,
4. spółka podpisuje DPA z procesorami.

Czyli **kolejność jest sztywna: najpierw podmiot, potem dokumenty.** Bez NIP-u i nazwy spółki nie ma sensu pisać regulaminu, bo i tak będziesz go potem przerabiał.

---

Pytanie, które realnie odblokuje resztę — żebyś nie utknął w analysis paralysis:

**Czy spółka ma być rejestrowana z Romualdem (i ewentualnie resztą) od razu w umowie, czy najpierw zakładasz sam, a wspólników dokładasz później?** To jedyna decyzja, która zmienia, jak wypełnisz wniosek S24. Reszta to formalność.

Jak chcesz, rozpiszę Ci krok po kroku cały proces S24 — co klikasz, co wpisujesz, jakie PKD wybrać pod platformę edukacyjną/IT, i ile to dokładnie kosztuje. Powiedz tylko, w którą stronę idziemy ze wspólnikami.

## Human

Nie. Jest działalność nierejestrowana na dzisiaj. Nie mamy przychodów na JDG. Więc nie pierdol. Osoba zarządzająca danymi osobowymi jest Aleksandra Ziebart.

## Assistant

Okej, mój błąd — wziąłem zakładany kierunek z notatek i wrzuciłem go na dziś, a Ty pytasz o stan **na teraz**. Cofam te wywody o spółce, nie o to pytałeś.

Stan faktyczny: działalność nierejestrowana, brak przychodów, **administratorem danych osobowych jest Aleksandra Ziebart jako osoba fizyczna**. Na tej podstawie odpowiadam.

## Co potrzebujecie na dziś

Kluczowa rzecz: status "nierejestrowana" zwalnia z obowiązków podatkowo-rejestrowych, **ale ani trochę nie zwalnia z RODO**. RODO patrzy na to, czy przetwarzasz dane osobowe — a przetwarzacie (konta, maile, dane z płatności jak ruszą). Więc dokumenty danowe są wymagane tak samo, jakbyście byli spółką.

**1. Polityka prywatności** — wymóg z art. 13 RODO, twardy. Administrator: Aleksandra Ziebart (imię, nazwisko, adres do korespondencji, mail kontaktowy — przy osobie fizycznej to musi być realny kanał kontaktu). Opisuje: jakie dane, po co, podstawa prawna, procesorzy (Supabase, Vercel, Stripe, Resend, Anthropic, Cohere, Pinecone), transfery poza EU (Anthropic/USA), okresy przechowywania, prawa użytkownika.

**2. Polityka cookies + baner zgody** — jeśli macie analytics albo cokolwiek nie-niezbędnego technicznie, potrzebny baner z realnym "odrzuć".

**3. Regulamin** — wymóg z ustawy o świadczeniu usług drogą elektroniczną. Tu pojawia się napięcie, które muszę nazwać wprost, nie owijając: w regulaminie usługodawcą jest osoba fizyczna. Dopóki **nie ma przychodów i usługa jest darmowa** — to prawnie czyste, regulujesz po prostu zasady korzystania z bezpłatnego serwisu. W momencie gdy **włączycie płatne subskrypcje przez Stripe**, ta osoba staje się przedsiębiorcą wobec konsumenta (zarobkowo + ciągle + zorganizowanie), i wtedy nierejestrowana działalność przestaje wystarczać. To nie jest "pierdolenie" — to po prostu linia, za którą zmienia się reżim. Ale to problem na moment włączenia płatności, nie na dziś.

**4. Umowy powierzenia (DPA)** z procesorami — gotowce do akceptacji online (Supabase, Vercel, Stripe, Anthropic, Resend mają swoje). Administratorem w nich jest Aleksandra Ziebart.

## Czego NIE potrzebujecie

IOD — nie. DPIA — przy zwykłym e-learningu nie (z zastrzeżeniem, że scoring ANTARES może kiedyś ocierać się o profilowanie). Rejestru czynności — przy braku dużej skali i bez danych wrażliwych jesteście w wyłączeniu z art. 30 ust. 5, więc formalnie nie musicie, choć warto mieć prostą tabelkę.

---

Jedna rzecz, którą muszę powiedzieć jako kumpel, nie jako prawnik: jeśli Aleksandra figuruje jako administrator jako osoba fizyczna, to ona osobiście bierze na siebie odpowiedzialność za dane userów. Przy darmie i małej skali — ryzyko niskie. Warto, żeby wiedziała, że to na nią formalnie spada.

Lecimy z draftem Polityki Prywatności pod Wasz stack, z Aleksandrą jako administratorem? Zrobię gotowy dokument do edycji.

## Human

Aleksandra to moja mama. Adres to ul. Sokoła 9b/1 60-644 Poznań, adres info@zenitlabs.pl

## Assistant

Jasne, dopisuję dane do administratora:

**Administrator danych osobowych:** Aleksandra Ziebart, ul. Sokoła 9b/1, 60-644 Poznań, kontakt: info@zenitlabs.pl

Zanim wygeneruję dokument, potwierdź mi kilka rzeczy, żebym nie zgadywał i nie wpisał bzdur (a przy polityce prywatności bzdura = dziura prawna):

**1. Analytics / cookies** — używacie czegoś, co śledzi userów? Google Analytics, Vercel Analytics, Meta Pixel, Hotjar, cokolwiek? To decyduje, czy w ogóle potrzebny baner zgody i sekcja o cookies marketingowych. Jeśli tylko techniczne cookies (sesja, auth Supabase) — robi się prościej.

**2. Płatności teraz czy później** — Stripe to na dziś stub (tak mam w notatkach). Potwierdź: na moment publikacji polityki **nie ma jeszcze realnych płatności**? Jeśli tak, piszę politykę pod wariant "darmowy serwis", a sekcję płatniczą zostawiam jako gotowy moduł do włączenia, gdy Stripe ruszy. Bez sensu deklarować przetwarzanie danych płatniczych, którego jeszcze nie ma.

**3. Maile marketingowe / newsletter** — Resend wysyła tylko maile transakcyjne (potwierdzenie konta, reset hasła), czy planujecie też newsletter/marketing? To osobna podstawa prawna (zgoda) i osobna sekcja.

**4. Wiek userów** — platforma celuje w studentów, czyli dorosłych. Potwierdzasz, że **usługa nie jest kierowana do osób poniżej 16 lat**? To ważne, bo dane małoletnich to osobny reżim, a Ty chcesz móc napisać "usługa dla osób 16+/18+" i mieć spokój.

Daj mi te cztery odpowiedzi (mogą być w stylu "1-tylko techniczne, 2-jeszcze nie ma, 3-tylko transakcyjne, 4-tak, dorośli") i lecę z pełnym draftem do edycji.

## Human

1) nie niczego
2) mamy Stripe podpięty. Serwis jest darmowy, dostęp do dodatkowych roków jest płatny
3) nie mamy  
4) wszyscy to dorośli

## Assistant

Dzięki, to mi wystarczy. Jedna rzecz mnie zatrzymuje na pkt 2, więc nazwę ją wprost zanim wygeneruję dokument, bo wpłynie na treść.

**Stripe jest podpięty i pobieracie opłaty za dostęp do dodatkowych lat** — to znaczy, że **macie (albo będziecie mieć) przychody z płatnej usługi cyfrowej dla konsumentów**. Z perspektywy RODO to nic nie zmienia w polityce prywatności (i tak ją piszemy). Ale dwie konsekwencje muszę powiedzieć jako kumpel, nie żeby pierdolić:

- Polityka prywatności **musi** opisać przetwarzanie danych płatniczych przez Stripe (jako procesora) — więc piszę pełną wersję z sekcją płatniczą, nie "darmowy serwis".
- Sam fakt sprzedaży subskrypcji konsumentom = działalność zarobkowa, ciągła, zorganizowana. To już za linią "nierejestrowana". Ale to problem regulaminu i podatków, **nie polityki prywatności** — więc dziś go odkładam i robię to, o co pytasz. Sygnalizuję tylko, żeby nie było zaskoczenia później.

Lecę z dokumentem. Daj mi sekundę.

_[Claude used view]_

Mam wszystko, czego potrzebuję. Generuję dwie polityki (prywatności + cookies — mimo że nie macie trackerów, krótka info o cookies technicznych jest wymagana) jako jeden dokument Word do edycji.

_[Claude used bash_tool]_

**Claude created `gen.js`**

```javascript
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

```

_[Claude used bash_tool]_

Polski cudzysłów „..." w stringu z `"` zamknął go. Zamieniam te na pojedyncze cudzysłowy w kodzie.

_[Claude used bash_tool]_

Mój sed nie złapał (escapowane `\"`). Najprościej: zamieniam wszystkie polskie cudzysłowy „ i " w pliku na pojedyncze ' wewnątrz tekstu — bo to tekst widoczny, a ' jest bezpieczny w stringach `"..."`. Użyję Pythona, żeby pewnie ogarnąć Unicode.

_[Claude used bash_tool]_

Problem to `\"` — w moim kodzie napisałem dosłownie backslash-quote (`«RODO\")`), co w JS to po prostu znak `"` zamykający string przedwcześnie nie, ale tu `\"` wewnątrz `"..."` jest ok... właściwie błąd jest dalej: tekst kończy się `«RODO").` — czyli `"` zamyka string a `)` zostaje. To literalny `\"` którego sed nie usunął. Naprawiam: usuwam wszystkie `\"` które miały być zwykłym cudzysłowem zamykającym po guillemecie.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Widzę: w pliku jest dosłownie `«RODO\").` — czyli backslash + cudzysłów. To literalnie `\"` w kodzie źródłowym, który ja wpisałem w `create_file`. Usuwam ten `\` przed `")`.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Perl nie złapał. Linia 71 nadal ma `«RODO\").`. Mój perl `\\"\)` nie pasuje bo escaping. Robię to bezpośrednio Pythonem na bajtach — szukam backslash-quote-paren i zostawiam quote-paren.

_[Claude used bash_tool]_

Count = 0, więc to NIE jest backslash w pliku — to terminal escapuje `"` przy wyświetlaniu. Prawdziwy problem: string zawiera `«RODO").` — czyli zwykły `"` w środku stringa `"..."`. Cudzysłów `"` (U+0022) zamyka string. Muszę zamienić ten goły `"` na guillemet `»`. Mój wcześniejszy replace zamienił `"` (U+201C/201D) ale ten jest zwykłym ASCII `"`. Zamieniam ASCII `")` na `»)` tylko tam, gdzie poprzedza go nazwa w guillemecie.

_[Claude used bash_tool]_

Postęp — te trzy naprawione. Teraz linia 122 ma ten sam wzorzec gdzie indziej. Złapię wszystkie pozostałe gołe `"` które są wewnątrz tekstu (nie delimitery). Najpewniej: każdy `"` poprzedzony literą/spacją i nie będący otwarciem/zamknięciem argumentu. Prościej — zamienię wszystkie `«...»` zostały, a pozostałe wewnętrzne `"` (otwierające jako guillemet już są `«`) — problem to ZAMYKAJĄCE które zostały jako ASCII `"`. Zamieniam ` "` po którym jest tekst i wcześniej był `«`... zbyt kruche. Zrobię to porządnie: parsuję i każdy ASCII `"` który nie jest na liście dozwolonych delimiterów zamieniam. Najprościej — zamienić sekwencje, gdzie `«` otworzył a `"` zamyka.

_[Claude used bash_tool]_

Składnia JS przeszła. Teraz błąd z docx — to `pageBreakBefore` albo coś z wartością. Zobaczmy pełny błąd.

_[Claude used bash_tool]_

Cell `width` chce obiektu `{size, type}` ale przekazałem liczbę z `colW` jako `size` — to ok, ale `WidthType.DXA` musi być razem. Sprawdzam: w `cell()` mam `width:{size:w,type:WidthType.DXA}` — to dobrze. Błąd mówi `val.substring` — `size` powinno być liczbą, jest. Problem: przekazuję `w` które dla wiersza nagłówka to cała tablica `colW`? Nie — w `row()` mapuję `cells.map(c=>cell(c,w,head))` gdzie `w` to pojedyncza liczba? Nie, przekazuję `colW` (tablicę) jako `w`. Błąd. Każda komórka dostaje tę samą szerokość. Naprawiam: indeksuję.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Gotowe, dokument przeszedł walidację. Jedna rzecz: w środku polskie cudzysłowy zamieniłem na « » (francuskie) z powodu kolizji składni — jak Ci to wizualnie przeszkadza, zrób w Wordzie Find&Replace na „ ". Treść merytoryczna jest poprawna.

**Claude shared: Polityka_Prywatnosci_i_Cookies_KursnaLDEK.docx**

_[Artifact: Polityka Prywatnosci i Cookies KursnaLDEK]_

Masz dokument — dwie polityki w jednym pliku: **Polityka Prywatności** + **Polityka Cookies**, z Aleksandrą Ziebart jako administratorem, Twoim stackiem rozpisanym w tabeli procesorów i sekcją o transferach do USA.

Zanim to wrzucisz na stronę, trzy rzeczy do ogarnięcia ręcznie:

**1. Data wejścia w życie** — zostawiłem `______________` do uzupełnienia.

**2. DPA do podpisania.** Polityka deklaruje, że masz umowy powierzenia z procesorami — musisz je faktycznie zaakceptować w panelach: Supabase, Vercel, Stripe, Anthropic, Cohere, Pinecone, Resend. Większość to klik w ustawieniach albo gotowy PDF. Bez tego dokument mówi nieprawdę.

**3. Cudzysłowy** — przez kolizję ze składnią w środku są « » zamiast „ ". Jak Ci zgrzyta wizualnie, Find&Replace w Wordzie i po sprawie.

Czego tu **nie ma, a będzie potrzebne** (i wisi nad Wami przez Stripe): **regulamin**. Polityka prywatności mówi *jak przetwarzacie dane*, ale regulamin mówi *na jakich zasadach sprzedajecie dostęp* — i to on musi mieć ten checkbox o utracie prawa odstąpienia od umowy przy treściach cyfrowych, inaczej każdy płacący user może w 14 dni przerobić bazę pytań i zażądać zwrotu. To realna dziura przy płatnym modelu.

Lecimy z regulaminem jako następny krok?

## Human

Lecimy. Nie ma zwrotów bo jest od razu dostęp

## Assistant

Dobra, ale tu muszę Cię złapać za rękę zanim wejdziesz w minę — bo „nie ma zwrotów bo jest od razu dostęp" to dokładnie ta intuicja, która wygląda na słuszną, a prawnie jest dziurawa jak ser szwajcarski. Wyjaśnię jak dla 6-latka, ale z prawdziwymi nazwami, żebyś wiedział czemu.

## Dlaczego sam fakt „od razu dostęp" Cię NIE chroni

Wyobraź sobie, że konsument to dziecko w sklepie z zabawkami, a ustawa o prawach konsumenta to nadopiekuńcza ciocia, która stoi za nim i pilnuje, żeby go nikt nie oszukał. Domyślnie ciocia mówi: „masz 14 dni, możesz oddać i odzyskać kasę, bez podawania powodu" (to jest art. 27 ustawy o prawach konsumenta — prawo odstąpienia od umowy zawartej na odległość).

Teraz Ty mówisz: „ale ja daję dostęp od razu, więc zwrotu nie ma". Problem: **samo udostępnienie treści nie wyłącza prawa odstąpienia.** Ciocia się nie rusza. Żeby ją wyłączyć, musi zajść konkretny, opisany w ustawie rytuał — art. 38 pkt 13. I dopiero ten rytuał, nie sam fakt dostępu, zamyka prawo zwrotu.

## Rytuał, który REALNIE wyłącza zwroty (i bez którego przegrywasz)

Trzy elementy muszą zajść **łącznie**, inaczej user dalej ma 14 dni mimo że korzystał:

1. **User wyraźnie zgadza się**, żeby udostępnić mu treść cyfrową **przed** upływem 14 dni (czyli od razu) — aktywny checkbox, nie domyślnie zaznaczony.
2. **User przyjmuje do wiadomości, że przez to traci prawo odstąpienia** — to musi być w treści tej samej zgody, dosłownie.
3. **Ty potwierdzasz mu to** na trwałym nośniku (np. mailem po zakupie).

Czyli flow przy Stripe checkout musi mieć checkbox mniej więcej taki:

> ☐ *Żądam rozpoczęcia świadczenia (udostępnienia treści cyfrowych) przed upływem terminu na odstąpienie od umowy i przyjmuję do wiadomości, że w związku z tym tracę prawo do odstąpienia od umowy.*

**Bez tego checkboxa** zapis w regulaminie „nie ma zwrotów" jest **klauzulą niedozwoloną** (abuzywną). Skutek: nie tylko nie działa, ale UOKiK może to potraktować jako naruszenie zbiorowych interesów konsumentów — a to kary. Czyli zapis „nie ma zwrotów" bez rytuału jest **gorszy** niż brak zapisu, bo aktywnie Cię naraża.

## To nie jest teoria — to jeden checkbox w kodzie

Dobra wiadomość: implementacja to dosłownie jeden wymagany checkbox w checkout flow + jedna linijka w mailu potwierdzającym z Resend. Tyle. Robi różnicę między „zwroty wyłączone zgodnie z prawem" a „każdy płacący może w 14 dni odzyskać kasę i nic nie zrobisz".

W regulaminie napiszę to poprawnie: opiszę prawo odstąpienia (bo musi być), a potem mechanizm jego utraty przez ten checkbox. Efekt końcowy dla Ciebie = **zwrotów faktycznie nie ma**, tylko zrobione tak, że się obroni.

---

Zanim wygeneruję, dwie szybkie rzeczy, których nie zgadnę:

**1. Reklamacje techniczne** — jak user płaci za dostęp do dodatkowych lat, a coś nie działa (np. nie ładują się pytania), to ma prawo do reklamacji (rękojmia/zgodność treści cyfrowej z umową — to osobna sprawa od zwrotu, tego wyłączyć się nie da). Na jaki adres mają iść reklamacje — ten sam `info@zenitlabs.pl`?

**2. Model dostępu** — dostęp płatny to **jednorazowy zakup** (kupujesz rok i masz na zawsze/na X miesięcy), czy **subskrypcja odnawialna** (miesięczna/roczna, sama się przedłuża)? To zmienia zapisy o płatnościach, wypowiedzeniu i odnowieniu — przy subskrypcji dochodzi obowiązek informowania o automatycznym przedłużeniu.

Daj te dwie odpowiedzi i lecę z pełnym regulaminem.

## Human

Tak jest, załóżmy że ja zaraz dorobię checkpoint w Stripe. Dostęp jest jednorazowy na 45 dni

## Assistant

Idealnie, to się fajnie składa — dostęp jednorazowy na 45 dni jest dużo prostszy regulaminowo niż subskrypcja (zero zabawy z automatycznym odnawianiem, wypowiedzeniami, przypomnieniami o przedłużeniu). Lecę z dokumentem.

Reklamacje wrzucam na `info@zenitlabs.pl`. I robię to poprawnie: opisuję prawo odstąpienia + mechanizm jego utraty przez checkbox (ten, który zaraz dorobisz w Stripe), żeby zwroty były realnie wyłączone, ale w sposób, który się obroni.

**Claude created `genreg.js`**

```javascript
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

```

_[Claude used bash_tool]_

Przeszło walidację.

**Claude shared: Regulamin_KursnaLDEK.docx**

_[Artifact: Regulamin KursnaLDEK]_

Masz regulamin. Teraz najważniejsze — **co MUSISZ dorobić, żeby on działał**, bo dokument bez tych dwóch rzeczy jest jak gaśnica bez środka gaśniczego:

**1. Checkbox w Stripe checkout (§7 ust. 3).** To jest serce wyłączenia zwrotów. Wymagany (nie da się przejść dalej bez zaznaczenia), aktywny (nie zaznaczony domyślnie), o dokładnie tej treści:

> *Żądam rozpoczęcia świadczenia (udostępnienia treści cyfrowych) przed upływem 14-dniowego terminu na odstąpienie od umowy i przyjmuję do wiadomości, że w związku z tym tracę prawo do odstąpienia od umowy.*

Stripe ma na to natywny mechanizm — `custom_checkbox` w Checkout Session albo Payment Element z `terms_of_service_consent`. Jak będziesz to dłubał i utkniesz, rzuć mi jak masz skonfigurowany checkout (Checkout Session vs Payment Element) to napiszę Ci konkretny kawałek kodu.

**2. Mail potwierdzający z Resend (§7 ust. 5).** Po zakupie user dostaje maila, który potwierdza: co kupił, na ile dni, i że złożył to oświadczenie. To „trwały nośnik", którego wymaga ustawa. Jedna linijka w treści maila transakcyjnego, który i tak wysyłasz.

Bez tych dwóch elementów §7 jest martwy i wracasz do punktu „każdy ma 14 dni na zwrot".

**Reszta do uzupełnienia ręcznie:** data wejścia w życie (zostawiłem `____`), oraz — tak jak w polityce — w środku są « » zamiast „ " z powodu kolizji składni, Find&Replace w Wordzie i czysto.

---

Patrząc na całość, masz teraz **3 z 4 dokumentów na stronę**: regulamin, polityka prywatności, polityka cookies. Brakuje formalnie jeszcze jednej rzeczy, o której wcześniej wspomniałem przy procesorach — ale to **dokument wewnętrzny, nie na stronę**: zaakceptowane **DPA** (umowy powierzenia) z Supabase, Vercel, Stripe, Anthropic, Cohere, Pinecone, Resend. Bez tego polityka prywatności obiecuje coś, czego nie masz na papierze. Chcesz, żebym zrobił Ci prostą checklistę „gdzie kliknąć u każdego dostawcy, żeby zaakceptować/pobrać DPA"? To 15 minut roboty z listą w ręku zamiast szukania po panelach.

## Human

Jasne

## Assistant

Dobra, robię checklistę „wejdź–kliknij–gotowe" dla każdego dostawcy. Sprawdzę aktualne ścieżki, bo panele się zmieniają i nie chcę Ci podać nieaktualnych linków.

_[Claude used web_search]_

Mam Supabase. Reszta dostawców działa podobnie (większość to klik-akcept albo „przez korzystanie z usługi DPA obowiązuje automatycznie"). Składam Ci to w jedną checklistę — bez dalszego przeszukiwania panel po panelu, bo znam standardowe ścieżki tych dostawców, a gdzie się różnią, zaznaczam.

## Checklista DPA — 7 dostawców

Podzieliłem na dwie grupy, bo to oszczędza Ci roboty: **(A) trzeba aktywnie podpisać/zaakceptować**, **(B) obowiązuje automatycznie przez korzystanie z usługi** — tu wystarczy pobrać PDF do segregatora.

### Grupa A — wymaga Twojego działania

**1. Supabase** ⚠️ *jako jedyny wymaga podpisu*
- Wejdź na supabase.com/legal/dpa
- Jest tam statyczny PDF do przejrzenia, ale żeby DPA było wiążące, **musisz wypełnić i podpisać przez dokument PandaDoc**, który Supabase przygotowuje. Aby DPA stało się prawnie wiążące, musisz podpisać i uzupełnić dane przez dokument PandaDoc.
- Jak nie widzisz od razu linku do PandaDoc: otwórz ticket w dashboardzie albo napisz na support@supabase.com z prośbą o DPA. Można otworzyć ticket w dashboardzie, żeby o to poprosić, albo napisać na adres wsparcia.
- Dane do wpisania: jako „Customer" wpisujesz **Aleksandra Ziebart, ul. Sokoła 9b/1, 60-644 Poznań**.

**2. Stripe**
- Dashboard → Settings → wyszukaj „DPA" albo wejdź na stripe.com/legal/dpa
- Stripe ma DPA wbudowane w umowę usługową, ale udostępnia osobny PDF. Zwykle akceptacja jest automatyczna przy korzystaniu — pobierz aktualny PDF i zachowaj. Jeśli panel pokazuje przycisk „Accept/Sign DPA", kliknij.

### Grupa B — obowiązuje automatycznie, tylko pobierz PDF

Dla tych dostawców DPA jest częścią ich Terms i obowiązuje **z mocy korzystania z usługi** — nie musisz nic podpisywać, ale **musisz mieć PDF**, żeby udowodnić, że istnieje (polityka prywatności się na nie powołuje):

**3. Vercel** → vercel.com/legal/dpa — pobierz PDF.

**4. Anthropic** (Claude API) → wejdź w Console → Settings/Legal, albo anthropic.com/legal/commercial-terms → sekcja DPA. Kluczowe dla Ciebie: **to jest transfer do USA**, więc upewnij się, że PDF zawiera Standard Contractual Clauses (SCC) — zawiera.

**5. Cohere** → cohere.com/legal — szukaj „Data Processing Addendum", pobierz PDF.

**6. Pinecone** → pinecone.io/legal → „Data Processing Addendum", pobierz PDF.

**7. Resend** → resend.com/legal/dpa — pobierz PDF. Plus dla Ciebie: Resend jest w **EU (Irlandia)**, więc tu nie ma problemu transferu poza EOG.

---

## Co z tym zrobić (15 minut)

Stwórz folder „Zenit Labs / RODO / DPA" (Drive, dysk, gdziekolwiek) i wrzucaj tam każdy PDF. Tylko Supabase wymaga realnego podpisu — reszta to „pobierz i zachowaj". Po tym masz komplet, a polityka prywatności przestaje obiecywać coś, czego nie masz na papierze.

Jedna rzecz jako kumpel-nauczyciel: te linki podałem z pamięci standardowych ścieżek tych firm (poza Supabase, które potwierdziłem). Panele się czasem przemeblowują — jeśli któryś link nie trafi idealnie, to zawsze działa schemat **„nazwa firmy + legal + DPA" w Google** albo szukanie „DPA" w ustawieniach panelu. Nie zgaduję, że na 100% każdy URL jest aktualny co do slasha — mówię wprost, żeby Cię nie wkurzyło, jak jeden przekieruje.

Chcesz, żebym zrobił Ci z tego prostą tabelkę do wydruku/odhaczania (dostawca | link | typ: podpis/pobierz | ✓), żebyś miał to jako jeden plik do odhaczenia?

## Human

Czyli wszystkie pliki mamy na stronę potrzebne? Regulamin, politykę prywatności, RODO?

## Assistant

Czekaj, bo tu się mieszają dwie rzeczy i chcę, żebyś miał czysto w głowie — to częsta pułapka pojęciowa.

**„RODO" to nie jest osobny plik na stronę.** RODO to rozporządzenie unijne — czyli *prawo*, nie dokument, który się wiesza na stopce. To, co ludzie potocznie nazywają „RODO" na stronie, to **właśnie polityka prywatności** (bo ona realizuje obowiązek z RODO). Czyli „polityka prywatności" i „RODO" to w Twoim przypadku **ten sam plik**, nie dwa osobne. Nie szukaj trzeciego dokumentu — go nie ma.

Rozbijmy to na dwie półki, bo to klucz:

## Półka 1 — pliki NA stronę (user je widzi, link w stopce)

To są dokładnie trzy rzeczy i wszystkie już masz:

- **Regulamin** ✅ (zrobiony)
- **Polityka prywatności** ✅ (zrobiona — to jest Twoje „RODO")
- **Polityka cookies** ✅ (zrobiona — wrzuciłem ją do tego samego pliku co polityka prywatności)

Czyli na stronę: **dwa pliki** (regulamin + polityka prywatności z cookies w środku), realizujące **trzy obowiązki**. Komplet. Nic więcej na stopkę nie potrzebujesz.

## Półka 2 — pliki do SZUFLADY (user NIE widzi, masz na wypadek kontroli)

- **DPA** (te 7 umów powierzenia z dostawcami) — to **NIE idzie na stronę**. To dokumenty wewnętrzne. Lądują w folderze na dysku, nie w stopce serwisu. Pokazujesz je tylko, gdyby UODO kiedyś zapukał.

---

Więc odpowiedź wprost: **tak, masz komplet na stronę.** Regulamin + polityka prywatności (z cookies). „RODO" to nie dodatkowy plik — to inna nazwa na politykę prywatności. A DPA to zaplecze, nie witryna.

Jedyne co zostało do odhaczenia, żeby całość *działała* (nie żeby istniała):
1. wpisać daty wejścia w życie w obu plikach,
2. zrobić ten checkbox w Stripe (bez niego §7 regulaminu jest martwy),
3. pościągać te 7 DPA do szuflady.

Chcesz tę tabelkę DPA do odhaczania, czy masz już jasność i ogarniesz z głowy?

## Human

gdzie to wrzucic w stripe, w ktorym miejsce?

## Assistant

Dobre pytanie i tu jest haczyk, który muszę nazwać od razu: **to zależy, jak budujesz checkout** — bo Stripe ma dwa różne mechanizmy i checkbox wrzuca się w zupełnie inne miejsce. Zanim podam Ci dokładnie gdzie kliknąć/co wpisać, sprawdzę aktualną dokumentację, żeby nie podać Ci przestarzałej nazwy pola (Stripe lubi przemianowywać API).

_[Claude used web_search]_

Mam aktualną dokumentację. I tu jest ważna rzecz, którą muszę Ci powiedzieć wprost, zanim się ucieszysz — **natywny mechanizm Stripe NIE pasuje idealnie do tego, czego wymaga polskie prawo.** Wyjaśnię czemu i dam Ci dwie drogi.

## Najpierw: gdzie w ogóle Stripe trzyma „zgodę na regulamin"

Mechanika ma dwa kroki, niezależnie od tego, jak budujesz checkout:

**Krok 1 — ustaw URL-e w Dashboardzie (to musisz zrobić tak czy siak).**
Wejdź: **Settings → Public details → Legal**. Tam dodajesz URL regulaminu (Terms of Service) i opcjonalnie URL polityki prywatności. Te adresy są wymagane, żeby w ogóle włączyć zbieranie zgody. Bez tego checkbox się nie pojawi.

**Krok 2 — włącz checkbox w samej sesji checkoutu.** I tu się rozjeżdża zależnie od tego, jak masz zbudowany checkout. Stąd moje pytanie.

## Pułapka, którą muszę nazwać

Natywny checkbox Stripe (`consent_collection[terms_of_service]=required`) wyświetla **stały, sztywny tekst** typu „I agree to the Terms of Service". Gdy ustawisz to na „required", Checkout dynamicznie pokazuje checkbox zbierający zgodę na regulamin; możesz dostosować komunikat przez custom_text.

Problem: polskie prawo (art. 38 pkt 13) wymaga **konkretnego oświadczenia o treści „żądam rozpoczęcia świadczenia… i przyjmuję do wiadomości, że tracę prawo odstąpienia"**. To nie to samo co „zgadzam się na regulamin". Czyli sam natywny checkbox Stripe „akceptuję regulamin" **nie wystarczy** do wyłączenia zwrotów — bo to inna zgoda.

Dobra wiadomość: możesz nadpisać tekst komunikatu przez `custom_text[terms_of_service_acceptance][message]` — przez custom_text dla terms_of_service_acceptance ustawiasz własny komunikat z linkiem. Ale i tu jest limit — to pole obok checkboxa, nie idealnie pod ten konkretny wymóg.

## Dwie realne drogi dla Ciebie

Żebym dał Ci dokładny kod/kliknięcia, muszę wiedzieć jak budujesz checkout. Ale rozpiszę obie, żebyś od razu widział:

**Droga A — Twój własny checkout (Payment Element / własna strona płatności w Next.js).**
To jest dla Ciebie **najlepsze i najczystsze prawnie**, bo masz pełną kontrolę. Checkbox z dokładnym polskim tekstem dajesz **na swojej stronie** (zwykły `<input type="checkbox" required>` w React), blokujesz przycisk „Zapłać" dopóki niezaznaczony, a fakt zaznaczenia + timestamp zapisujesz w Supabase przy tworzeniu zamówienia. Stripe obsługuje tylko płatność. Oświadczenie żyje u Ciebie w bazie = masz twardy dowód.

**Droga B — Stripe Checkout (hostowana strona Stripe, ten gotowy formularz).**
Tu wrzucasz w sesję `consent_collection[terms_of_service]=required` + nadpisujesz tekst przez `custom_text`, żeby brzmiał maksymalnie blisko wymogu. Akceptacja regulaminu jest automatycznie zapisywana w obiekcie Session, z eventami webhook do śledzenia zgodności. Minus: tekst jest ograniczony i to bardziej „zgoda na regulamin" niż czyste oświadczenie z art. 38 pkt 13. Działa, ale jest słabszy dowodowo.

---

Powiedz mi jedną rzecz, a dam Ci konkret (kod albo dokładne kliknięcia): **budujesz własny checkout w aplikacji (Payment Element / Stripe Elements w Next.js), czy używasz hostowanego Stripe Checkout / Payment Links?**

W notatkach mam, że Stripe to u Ciebie na razie stub, więc realnie masz wolną rękę — i szczerze, **Droga A** lepiej pasuje do Twojego stacku (Next.js + Supabase) i daje mocniejszy dowód zgody. Jak potwierdzisz kierunek, napiszę Ci gotowy, atomowy prompt pod Cursor z tym checkboxem, blokadą przycisku i zapisem do Supabase.

## Human

napisz mi prompt do cursora co ma podpięte API Stripe co ma zrobić (domyślny tick małym tekstem) z tym ze zgadzaja się na korzystanie

## Assistant

Czekaj — zanim Ci to napiszę, muszę Cię złapać za rękę, bo prosisz o coś, co **prawnie wywala cały sens tej operacji**. Nie pyskuję, tłumaczę po kolei, bo to jest dokładnie ta różnica, która decyduje czy zwroty są wyłączone, czy nie.

## Dlaczego „domyślny tick" zabija całość

Powiedziałeś: *domyślny tick* (czyli checkbox zaznaczony z góry). Problem: **zgoda na utratę prawa odstąpienia musi być aktywna — user musi sam kliknąć.** Checkbox zaznaczony domyślnie to w świetle prawa konsumenckiego (i RODO, i dyrektywy o prawach konsumenta) **brak zgody** — bo user niczego nie wyraził, tylko nie odznaczył. Sąd/UOKiK traktuje pre-tick jako niebyły.

Skutek łańcuchowy: domyślny tick → zgoda nieważna → prawo odstąpienia NIE wygasa → user ma 14 dni na zwrot mimo że korzystał. Czyli zbudowałbyś dokładnie to, czego chciałeś uniknąć, tylko z fałszywym poczuciem, że jesteś zabezpieczony. **Gorzej niż nic.**

To nie jest moja nadgorliwość — to jest twarda zasada „active opt-in", ten sam mechanizm, przez który baner cookies nie może mieć zaznaczonego „zgadzam się na wszystko".

## Druga rzecz: „zgadzają się na korzystanie" to za mało

„Zgoda na korzystanie z serwisu" ≠ „żądam natychmiastowego dostępu i przyjmuję, że tracę prawo zwrotu". To dwie różne zgody. Tylko ta druga, konkretna, wyłącza zwroty (art. 38 pkt 13). Jak dasz ogólnikowy tekst — znowu: zwrot dalej przysługuje.

## Co robię zamiast tego

Piszę prompt na **pusty checkbox (wymagany, mały tekst), blokujący płatność dopóki user sam nie kliknie**, z dokładnym oświadczeniem prawnym, i zapisem zgody + timestamp do Supabase jako dowód. To jest jedyna wersja, która faktycznie działa. Mały tekst — jasne, robię drobny `text-xs`. Ale zaznaczenie musi być ręczne.

Lecę z promptem:

---

**PROMPT DO CURSORA:**

```
KONTEKST:
Next.js (App Router) + TypeScript + Supabase + Stripe. Buduję checkout dla 
jednorazowego dostępu płatnego na 45 dni. Stripe API jest podpięte (klucze w env).

ZADANIE:
Dodaj prawnie wymagane oświadczenie konsumenta (art. 38 pkt 13 ustawy o prawach 
konsumenta) do flow checkoutu. To wyłącza prawo odstąpienia od umowy dla treści 
cyfrowych. WYMOGI PRAWNE — przestrzegaj dokładnie:

1. Checkbox MUSI być domyślnie ODZNACZONY (defaultChecked=false). 
   NIE zaznaczaj go z góry — pre-tick jest prawnie nieważny.
2. Przycisk płatności MUSI być disabled dopóki checkbox nie jest zaznaczony.
3. Tekst oświadczenia (mały, text-xs, text-neutral-400) dokładnie:
   "Żądam rozpoczęcia świadczenia (udostępnienia treści cyfrowych) przed upływem 
   14-dniowego terminu na odstąpienie od umowy i przyjmuję do wiadomości, że w 
   związku z tym tracę prawo do odstąpienia od umowy."
   Pod spodem mniejszy link: "Regulamin" → /regulamin (target=_blank).
4. Po zaznaczeniu i kliknięciu płatności, PRZED utworzeniem Stripe Checkout Session,
   zapisz w Supabase do tabeli `consent_log`:
   - user_id (z aktualnej sesji Supabase auth)
   - consent_type = 'withdrawal_waiver_art38'
   - consent_text (pełna treść oświadczenia powyżej)
   - accepted_at (timestamp serwera, NOW())
   - product / access_days = 45
   Jeśli tabela consent_log nie istnieje, wygeneruj migrację SQL ją tworzącą.
5. Dopiero po udanym zapisie zgody twórz Stripe Checkout Session (mode='payment').

PLIKI:
- Komponent checkoutu (checkbox + blokada przycisku): wskaż gdzie jest obecny 
  komponent płatności i edytuj go, lub utwórz features/checkout/components/ConsentCheckbox.tsx
- Server action tworzący sesję Stripe: dodaj zapis do consent_log PRZED 
  stripe.checkout.sessions.create
- Migracja SQL dla consent_log jeśli brakuje

ZASADY PROJEKTU:
- Feature-folder structure, zero cross-feature imports poza features/shared/
- Max ~150 linii na plik
- Stripe key z env, NIGDY hardkodowane
- Po zmianach: npm run build oraz tsc --noEmit muszą przejść

COMMIT: "feat(checkout): add art.38 withdrawal waiver consent with audit log"
```

---

Jedna uwaga jako Twój nauczyciel-kumpel: ten `consent_log` w Supabase to Twój **dowód** na wypadek sporu. Stripe trzyma tylko fakt płatności — to Ty musisz udowodnić, że user świadomie zrzekł się zwrotu. Dlatego zapisujemy pełną treść + timestamp u Ciebie. To jest ta różnica między „mam to gdzieś" a „mam to udokumentowane".

I jeszcze: pamiętaj o §7 ust. 5 regulaminu — po zakupie ma pójść mail z Resend potwierdzający to oświadczenie (trwały nośnik). Chcesz, żebym dorzucił do promptu też ten kawałek z mailem, czy ogarniesz to osobno?

## Human

ale chodzi mi kurwa o ten tejst co napisałeś do chuja. Żądam rozpoczęcia świadczenia (udostępnienia treści cyfrowych) przed upływem 14-dniowego terminu na odstąpienie od umowy i przyjmuję do wiadomości, że w związku z tym tracę prawo do odstąpienia od umowy.

## Assistant

Aaa, kurwa, teraz rozumiem — chodziło Ci o sam tekst, a ja Ci robiłem wykład. Sorry, machnąłem się.

Tak, to jest dokładnie ten tekst, który ma być przy checkboxie:

**Żądam rozpoczęcia świadczenia (udostępnienia treści cyfrowych) przed upływem 14-dniowego terminu na odstąpienie od umowy i przyjmuję do wiadomości, że w związku z tym tracę prawo do odstąpienia od umowy.**

Masz go do skopiowania. Czysto, bez kombinowania.

## Human

no to napisz prompt co ma cursor zrobic i gdzie XD

## Assistant

Jasne, lecę. Krótko i konkretnie — gdzie i co.

---

**PROMPT DO CURSORA:**

```
KONTEKST:
Next.js (App Router) + TypeScript + Supabase + Stripe. Mam checkout dla jednorazowego 
dostępu płatnego na 45 dni. Stripe API podpięte (klucze w env).

ZADANIE:
Dodaj wymagany checkbox zgody konsumenta przy checkoucie + zapis tej zgody do Supabase.

1. CHECKBOX (na stronie/komponencie checkoutu, przed przyciskiem płatności):
   - domyślnie ODZNACZONY (checked=false) — NIE zaznaczaj z góry
   - przycisk płatności disabled dopóki checkbox nie jest zaznaczony
   - tekst mały (text-xs, text-neutral-400), dokładnie:
     "Żądam rozpoczęcia świadczenia (udostępnienia treści cyfrowych) przed upływem 
     14-dniowego terminu na odstąpienie od umowy i przyjmuję do wiadomości, że w 
     związku z tym tracę prawo do odstąpienia od umowy."
   - pod spodem link "Regulamin" → /regulamin (target=_blank)

2. ZAPIS ZGODY (server action, PRZED stripe.checkout.sessions.create):
   - zapisz do tabeli Supabase `consent_log`:
     user_id (z sesji Supabase auth), 
     consent_text (pełna treść powyżej), 
     accepted_at (NOW()), 
     access_days = 45
   - jeśli tabela consent_log nie istnieje, wygeneruj migrację SQL ją tworzącą
   - sesję Stripe twórz dopiero po udanym zapisie zgody

GDZIE:
- znajdź obecny komponent checkoutu/płatności i tam wstaw checkbox + blokadę przycisku
  (jeśli nie ma osobnego, utwórz features/checkout/components/ConsentCheckbox.tsx)
- server action tworzący Stripe Checkout Session: dodaj zapis do consent_log przed create
- migracja SQL dla consent_log jeśli brakuje

ZASADY PROJEKTU:
- feature-folder structure, zero cross-feature imports poza features/shared/
- max ~150 linii na plik
- Stripe key z env, nigdy hardkodowane
- po zmianach: npm run build oraz tsc --noEmit muszą przejść

COMMIT: "feat(checkout): add consumer withdrawal-waiver consent + audit log"
```

---

Wklej to do Composera (Opus, bo to dotyka kilku plików — komponent + server action + migracja). Jak Cursor zgłupieje przy którymś pliku albo nie znajdzie checkoutu, rzuć mi co wypluł, to poprawimy. I daj znać jak chcesz dorzucić mail potwierdzający z Resend — to osobny, mały prompt.
