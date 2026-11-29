# -*- coding: utf-8 -*-
# CHS-02 — zestawienia (statement_set). Źródło: Rahnama T. 1, rozdz. 2, s. 7–28.
# statements: (numer, isTrue, rationale, correction|None). Tekst stwierdzenia bierze builder z trzonu 1:1.

SS = {
"chs-02-003": dict(
  statements=[
    (1, True,  "Podręcznik definiuje inokulację jako wstrzyknięcie.", None),
    (2, True,  "Inhalacja obejmuje drogę kropelkową lub przez aerozol.", None),
    (3, True,  "W tabeli dróg przenoszenia HBV, HCV i HDV mają wpisaną inokulację.", None),
    (4, False, "Wirus grypy ma w tabeli wpisaną inhalację, nie inokulację.", "Zakażenie wirusem grypy szerzy się w gabinecie drogą inhalacji."),
    (5, False, "Kontakt oznacza dotykanie zanieczyszczonych powierzchni; wstrzyknięcie to inokulacja.", "Kontakt jako droga szerzenia oznacza dotykanie zanieczyszczonych powierzchni."),
  ],
  takeaway="Trzy drogi w gabinecie: inhalacja (kropelki i aerozol), inokulacja (wstrzyknięcie), kontakt (dotyk powierzchni); wirusy zapalenia wątroby przez inokulację, grypa przez inhalację.",
  trap="Inokulacja i kontakt różnią się mechanizmem: wstrzyknięcie przez skórę kontra dotknięcie zanieczyszczonej powierzchni.",
  evidence=[(11,"inhalacja (droga kropelkowa lub przez aerozol), - inokulacja (wstrzyknięcie), - kontakt (dotykanie powierzchni)."),
            (10,"HBV, HCV, HDV | Zapalenie wątroby | Inokulacja / Wirus grypy | Grypa | Inhalacja")],
),
"chs-02-010": dict(
  statements=[
    (1, False, "Nieprawidłowe stężenie może sprawić, że środek nie będzie skuteczny biobójczo.", "Nieprawidłowe przygotowanie stężenia roztworu roboczego może pozbawić preparat skuteczności biobójczej."),
    (2, False, "UV odkaża tylko niewielką objętość powietrza i powierzchnie oświetlone bezpośrednio; całą kubaturę obejmuje jedynie zamgławianie.", "Odkażanie powietrza promieniowaniem ultrafioletowym obejmuje tylko niewielką objętość powietrza i powierzchnie oświetlone bezpośrednio."),
    (3, True,  "Tabela środków dezynfekcyjnych podaje dla alkoholi stężenie 60–80%.", None),
    (4, True,  "Metody dezynfekcji mają być skuteczne, czyli cechować się dużą zdolnością penetracji, i nie zwiększać chropowatości powierzchni.", None),
    (5, False, "Chemicznie odkaża się najczęściej powierzchnie; powietrze odkaża się zwykle metodą fizyczną, promieniowaniem UV.", "W gabinetach opieki ambulatoryjnej powietrze odkaża się zwykle metodą fizyczną, promieniowaniem ultrafioletowym."),
  ],
  takeaway="Powierzchnie odkaża się chemicznie (alkohole 60–80%, chlorowce, czwartorzędowe sole amoniowe), powietrze fizycznie UV; całą kubaturę naraz obejmuje tylko zamgławianie.",
  trap="UV działa miejscowo; jedyną metodą na całą kubaturę pomieszczenia jest fumigacja, np. nadtlenkiem wodoru.",
  evidence=[(13,"Metody dezynfekcji należy dobierać w taki sposób, aby były skuteczne, czyli charakteryzowały się dużą zdolnością penetracji. [...] W gabinetach opieki ambulatoryjnej najczęściej stosuje się chemiczne metody odkażania powierzchni [...] Nieprawidłowe przygotowanie stężeń może powodować, że środek nie będzie skuteczny biobójczo. Powietrze jest zwykle odkażane metodą fizyczną przy użyciu promieniowania ultrafioletowego, ale UV pozwala tylko na miejscowe odkażanie niewielkiej objętości powietrza i małych powierzchni, na które promieniowanie pada bezpośrednio. Jednoczesne odkażanie powierzchni, wyposażenia i powietrza w całej kubaturze pomieszczenia jest możliwe jedynie przy zastosowaniu metod fumigacji"),
            (14,"Stężenie | 60–80% | 0,5–4% | Różne, w zależności od preparatu")],
),
"chs-02-013": dict(
  statements=[
    (1, True,  "Kropelki powyżej 100 μm szybko osadzają się pod wpływem własnego ciężaru i od razu zanieczyszczają powierzchnie.", None),
    (2, False, "Cząstki poniżej 100 μm unoszą się i pozostają w powietrzu wiele godzin, nie minut.", "Cząstki o średnicy mniejszej niż 100 μm unoszą się w powietrzu wiele godzin."),
    (3, False, "Dla cząstek powyżej 100 μm wnikanie drogą oddechową jest mało prawdopodobne; możliwe jest dla cząstek poniżej 100 μm.", "Wnikanie drogą oddechową cząstek o średnicy większej niż 100 μm jest mało prawdopodobne."),
    (4, True,  "Najczęściej groźny aerozol tworzy się podczas pracy ze skalerem ultradźwiękowym.", None),
    (5, True,  "Sprawna wentylacja mechaniczna usuwa cząstki zakaźne z gabinetu.", None),
  ],
  takeaway="Granica 100 μm: większe kropelki opadają w minuty i zanieczyszczają powierzchnie, mniejsze unoszą się godzinami i mogą być wdychane.",
  evidence=[(12,"Kropelki, które mają średnicę większą od 100 μm, szybko osadzają się na powierzchniach pod wpływem własnego ciężaru i natychmiast je zanieczyszczają. Natomiast cząstki o wielkości mniejszej niż 100 μm unoszą się i pozostają w powietrzu wiele godzin [...] Najczęściej groźny aerozol tworzy się podczas pracy ze skalerem ultradźwiękowym. Z uwagi na to bardzo ważne jest, aby w gabinecie sprawnie działała wentylacja mechaniczna, która usuwa cząstki zakaźne."),
            (12,"Wnikanie drogą oddechową | Mało prawdopodobne | Możliwe")],
),
"chs-02-014": dict(
  statements=[
    (1, False, "Procedura sprzątania wymaga odrębnego sprzętu do pomieszczeń zabiegowych i pozostałych.", "Do sprzątania pomieszczeń zabiegowych i pozostałych używa się odrębnego sprzętu."),
    (2, True,  "Kolejność mycia pomieszczeń jest nadrzędną zasadą procedury sprzątania.", None),
    (3, False, "Nadzór nad sterylizatorami obejmuje przeglądy techniczne oraz regularną konserwację.", "Nadzór nad sterylizatorami obejmuje przeglądy techniczne oraz regularną konserwację."),
    (4, True,  "Kompleksową dezynfekcję przez zamgławianie wykonuje się minimum raz dziennie i koniecznie na koniec dnia pracy.", None),
    (5, False, "Zakres kontroli wewnętrznej ma odpowiadać charakterowi udzielanych świadczeń zdrowotnych.", "Zakres kontroli wewnętrznej powinien odpowiadać charakterowi udzielanych świadczeń zdrowotnych."),
  ],
  takeaway="Osobny sprzęt i kolejność mycia, przeglądy i konserwacja sterylizatorów, zamgławianie na koniec dnia, kontrola wewnętrzna dopasowana do świadczeń.",
  evidence=[(13,"opracowanie wykazu urządzeń specjalistycznych (w tym sterylizatorów) i zgodny z prawem nadzór nad nimi, w szczególności realizacja przeglądów technicznych oraz regularna konserwacja [...] opracowanie procedury sprzątania, która zawiera nadrzędną zasadę kolejności mycia pomieszczeń za pomocą odrębnego sprzętu do pomieszczeń zabiegowych i pozostałych [...] zamgławianie minimum jeden raz dziennie oraz koniecznie na koniec dnia pracy [...] Ich zakres powinien odpowiadać charakterowi udzielanych świadczeń zdrowotnych")],
),
"chs-02-016": dict(
  statements=[
    (1, True,  "Waporyzowany nadtlenek wodoru działa wiruso-, bakterio-, grzybo- i sporobójczo.", None),
    (2, True,  "Nadtlenek wodoru rozkłada się na tlen i parę wodną.", None),
    (3, True,  "W optymalnych dawkach i czasie narażenia VHP oddziałuje głównie z mikroorganizmami i nie powoduje chropowacenia powierzchni.", None),
    (4, False, "Zamgławianie nadtlenkiem wodoru jest szybkie i przyjazne dla środowiska oraz ludzi, bo produkty rozkładu to tlen i para wodna.", "Zamgławianie nadtlenkiem wodoru jest metodą przyjazną dla środowiska i dla ludzi."),
    (5, True,  "Legionella pneumophila jest wymieniona wśród bakterii wysoce wrażliwych na dekontaminację VHP.", None),
  ],
  takeaway="Waporyzowany nadtlenek wodoru: pełne spektrum łącznie z zarodnikami, nie chropowaci powierzchni, rozkłada się na tlen i wodę, obejmuje całą kubaturę.",
  evidence=[(13,"Metoda ta jest szybka i jednocześnie przyjazna dla środowiska oraz ludzi, ponieważ nadtlenek rozkłada się na tlen i parę wodną."),
            (14,"Waporyzowany nadtlenek wodoru (Vaporized Hydrogen Peroxide — VHP) wykazuje szerokie spektrum działania wiruso-, bakterio-, grzybo- i sporobójczego [...] nie niszczy odkażanej powierzchni, tj. nie powoduje, że staje się ona bardziej chropowata. Wysoką wrażliwość na dekontaminację VHP wykazują gatunki patogennych bakterii, takie jak: Bacillus anthracis, Enterococcus faecium, Escherichia coli, Legionella pneumophila")],
),
"chs-02-020": dict(
  statements=[
    (1, False, "Spluwaczkę dezynfekuje się przez aspirowanie preparatu biobójczego; spryskiwania powierzchni podręcznik nie zaleca.", "Spluwaczkę dezynfekuje się przez aspirowanie preparatu biobójczego."),
    (2, False, "Kubki i chusteczki przy unicie opadają cząstki bioaerozolu, dlatego chusteczki podaje pacjentowi personel medyczny.", "Chusteczki higieniczne podaje pacjentowi personel medyczny."),
    (3, True,  "Przyrządy jednokrotnego użycia po wizycie trafiają do pojemnika na odpady medyczne.", None),
    (4, True,  "Po wizycie dezynfekuje się także klamki, fotele zabiegowe, sprzęt medyczny i inne miejsca, których dotykał pacjent.", None),
    (5, True,  "Cały gabinet myje się i dezynfekuje, najlepiej przez zamgławianie, raz dziennie.", None),
  ],
  takeaway="Spluwaczka przez aspirację preparatu, chusteczki z ręki personelu, jednorazówki do odpadów medycznych, dezynfekcja wszystkiego, czego dotykał pacjent, zamgławianie raz dziennie.",
  evidence=[(15,"Spluwaczka powinna być dezynfekowana poprzez aspirowanie preparatu biobójczego. Częstym źródłem zakażeń są jednorazowe kubki do płukania jamy ustnej oraz papierowe chusteczki higieniczne [...] Chusteczki powinny być podawane pacjentowi przez personel medyczny."),
            (15,"przyrządy jednokrotnego użycia powinny być wrzucone do pojemnika przeznaczonego na odpady medyczne. [...] Ważne jest, aby równocześnie dezynfekować także klamki, fotele zabiegowe, sprzęt medyczny i pozostałe miejsca, których dotykał pacjent. Nie zaleca się spryskiwania powierzchni [...] cały gabinet należy umyć i zdezynfekować najlepiej przez zamgławianie raz dziennie.")],
),
"chs-02-021": dict(
  statements=[
    (1, False, "Rękawice nie zastępują higieny rąk; dezynfekcja rąk obowiązuje niezależnie od nich.", "Rękawice nie zastępują higieny rąk personelu."),
    (2, True,  "Po kontakcie z pacjentem lub jego otoczeniem drobnoustroje żyją na rękach personelu od 2 do 60 minut.", None),
    (3, False, "Jałowe rękawice zakłada się po ubraniu jałowego fartucha chirurgicznego, a przed nimi wykonuje się chirurgiczne przygotowanie rąk.", "Jałowe rękawice chirurgiczne zakłada się po ubraniu jałowego fartucha chirurgicznego."),
    (4, False, "Ręce lub rękawice personelu mogą ulec skażeniu nawet podczas dotykania skóry pacjenta lub wykonywania „czystych” procedur.", "Ręce lub rękawice personelu mogą ulec skażeniu nawet podczas dotykania skóry pacjenta lub wykonywania „czystych” procedur."),
    (5, True,  "Rękawice zmienia się za każdym razem, kiedy lekarz odchodzi od unitu i pacjenta.", None),
  ],
  takeaway="Rękawice nie zastępują dezynfekcji rąk; drobnoustroje żyją na rękach 2–60 minut; kolejność: przygotowanie rąk, fartuch, rękawice.",
  evidence=[(16,"Na rękach personelu, po kontakcie z pacjentem lub jego otoczeniem, drobnoustroje żyją od 2 do 60 minut. [...] ręce lub rękawice personelu pracowników ochrony zdrowia mogą być skażone nawet podczas dotykania skóry pacjentów lub wykonywania „czystych” medycznych procedur."),
            (16,"Zakładanie rękawic chirurgicznych jałowych musi być poprzedzone chirurgicznym przygotowaniem rąk. Rękawice powinny być zakładane po ubraniu jałowego chirurgicznego fartucha. Należy pamiętać, że rękawice nie zastąpią higieny rąk."),
            (19,"Rękawice należy zmieniać za każdym razem, kiedy lekarz odchodzi od unitu i pacjenta.")],
),
"chs-02-026": dict(
  statements=[
    (1, True,  "Narzędzia sterylizuje się w opakowaniach ułatwiających zachowanie jałowości (pakiet).", None),
    (2, True,  "Proces sterylizacji kontroluje się wskaźnikami chemicznymi i biologicznymi.", None),
    (3, False, "Opakowania ze sterylnymi narzędziami układa się tak, aby nie leżały warstwowo.", "Pakiety z jałowymi narzędziami układa się tak, aby nie leżały warstwowo."),
    (4, True,  "Sterylne narzędzia przechowuje się w zamkniętych pojemnikach lub szufladach na wysokości nie mniejszej niż 30 cm od podłogi.", None),
    (5, True,  "Na pakietach umieszcza się datę sterylizacji lub datę ważności.", None),
  ],
  takeaway="Sterylne pakiety: kontrola wskaźnikami chemicznymi i biologicznymi, zamknięte pojemniki minimum 30 cm nad podłogą, bez układania warstwowego, z datą.",
  evidence=[(20,"Narzędzia trzeba sterylizować w opakowaniach ułatwiających zachowanie jałowości (pakiet). Proces sterylizacji należy kontrolować za pomocą wskaźników chemicznych i biologicznych. [...] najlepiej w zamkniętych pojemnikach lub szufladach na wysokości nie mniejszej niż 30 cm od podłogi. Opakowania ze sterylnymi narzędziami trzeba układać w taki sposób, aby nie leżały warstwowo. Na pakietach umieszcza się datę sterylizacji lub datę ważności.")],
),
"chs-02-028": dict(
  statements=[
    (1, False, "Odpady zakaźne (18 01 02, 18 01 03) gromadzi się w workach koloru czerwonego; żółte są dla chemikaliów niebezpiecznych i cytostatyków.", "Odpady zakaźne gromadzi się w workach z folii polietylenowej koloru czerwonego."),
    (2, False, "Worki na odpady zakaźne mają być nieprzezroczyste.", "Worki na odpady zakaźne mają być nieprzezroczyste."),
    (3, True,  "Wypełniony i zamknięty worek na odpady zakaźne umieszcza się w drugim worku spełniającym te same wymagania.", None),
    (4, False, "Chemikalia zawierające substancje niebezpieczne (18 01 06) gromadzi się w workach koloru żółtego.", "Chemikalia zawierające substancje niebezpieczne gromadzi się w workach koloru żółtego."),
    (5, True,  "Odpady inne niż niebezpieczne gromadzi się w workach innego koloru niż żółty i czerwony.", None),
  ],
  takeaway="Czerwony = zakaźne (nieprzezroczysty, podwójny worek), żółty = niebezpieczne chemikalia i cytostatyki, inny kolor = odpady inne niż niebezpieczne.",
  evidence=[(21,"18 01 03 | [...] Odpady zakaźne [...] | Worki jednorazowego użycia z folii polietylenowej koloru czerwonego, nieprzezroczyste, z możliwością jednokrotnego zamknięcia, które po wypełnieniu i zamknięciu są umieszczane w drugim worku spełniającym te same wymagania"),
            (21,"18 01 06 | Chemikalia, w tym odczynniki chemiczne zawierające substancje niebezpieczne | [...] | Worki jednorazowego użycia z folii polietylenowej koloru żółtego, nieprzezroczyste"),
            (21,"18 01 04 | Inne odpady niż wymienione w 18 01 03 | Odpady inne niż niebezpieczne [...] | Worki jednorazowego użycia z folii polietylenowej innego koloru niż żółty i czerwony")],
),
"chs-02-030": dict(
  statements=[
    (1, True,  "Personel nie nosi biżuterii, paznokcie mają być czyste i obcięte, bez lakieru i tipsów.", None),
    (2, True,  "Odzież ochronna chirurga i asysty to fartuch jednorazowy, maseczka, okulary ochronne i rękawice jednorazowe.", None),
    (3, False, "Fartuchy wielorazowego użycia pierze się w specjalnie przeznaczonej do tego pralni.", "Fartuchy wielorazowego użycia pierze się w specjalnie przeznaczonej do tego pralni."),
    (4, True,  "Zdarzenia niepożądane dokumentuje się w książce zakłuć i zranień w celu przedstawienia Inspekcji Sanitarnej.", None),
    (5, False, "Jednorazowe środki ochrony osobistej usuwa się zgodnie z przepisami dla odpadów medycznych.", "Jednorazowe środki ochrony osobistej usuwa się zgodnie z przepisami dla odpadów medycznych."),
  ],
  takeaway="Bez biżuterii i tipsów; fartuch, maseczka, okulary, rękawice; wielorazowe do specjalnej pralni, jednorazowe do odpadów medycznych; zdarzenia do książki zakłuć.",
  evidence=[(19,"W pracy personel medyczny nie powinien nosić biżuterii, paznokcie powinny być czyste i obcięte (bez lakieru oraz tipsów). Chirurg wraz z osobami asystującymi w trakcie zabiegów powinni mieć na sobie odzież ochronną (fartuch jednorazowy, maseczkę, okulary ochronne i rękawice jednorazowe). [...] Fartuchy wielorazowego użycia powinny być prane w specjalnie przeznaczonej do tego celu pralni. Jednorazowe środki ochrony osobistej należy usunąć zgodnie z przepisami prawnymi obowiązującymi dla odpadów medycznych."),
            (19,"Wszystkie zdarzenia niepożądane dokumentuje się w książce zakłóć i zranień w celu przedstawienia Inspekcji Sanitarnej")],
),
"chs-02-033": dict(
  statements=[
    (1, True,  "Na pojemniku umieszcza się znak ostrzegający przed zagrożeniem biologicznym i napis „materiał zakaźny dla ludzi”.", None),
    (2, True,  "Numer księgi rejestrowej wytwórcy odpadów jest jednym z wymaganych elementów oznakowania.", None),
    (3, False, "Odnotowuje się zarówno datę i godzinę otwarcia, jak i datę i godzinę zamknięcia worka lub pojemnika.", "Odnotowuje się datę i godzinę otwarcia oraz datę i godzinę zamknięcia pojemnika."),
    (4, False, "Wytwórcę identyfikuje numer REGON, nie NIP.", "Wytwórcę odpadów medycznych identyfikuje się numerem REGON."),
    (5, True,  "Nazwa wytwórcy odpadów medycznych należy do wymaganych elementów oznakowania.", None),
  ],
  takeaway="Oznakowanie: znak zagrożenia biologicznego z napisem, kod odpadu, nazwa, REGON i numer księgi rejestrowej wytwórcy, data i godzina otwarcia oraz zamknięcia.",
  evidence=[(22,"znak ostrzegający przed zagrożeniem biologicznym i poniżej umieszczony napis: „materiał zakaźny dla ludzi”, - kod odpadów medycznych w nim przechowywanych, - nazwa wytwórcy odpadów medycznych, - numer REGON wytwórcy odpadów medycznych, - numer księgi rejestrowej wytwórcy odpadów medycznych, - data i godzina otwarcia (rozpoczęcia użytkowania), - data i godzina zamknięcia worka, pojemnika.")],
),
"chs-02-036": dict(
  statements=[
    (1, False, "Wstępna ocena nie pozwala zidentyfikować bezobjawowych nosicieli; służy wykryciu osób z objawami lub kontaktem.", "Wstępna ocena stanu zdrowia nie pozwala zidentyfikować bezobjawowych nosicieli wirusa."),
    (2, False, "Pacjentów z podejrzeniem COVID-19 nie kohortuje się z potencjalnie zdrowymi.", "Pacjentów z podejrzeniem zakażenia nie kohortuje się z osobami potencjalnie zdrowymi."),
    (3, False, "Osoby z podejrzeniem lub potwierdzeniem zakażenia umieszcza się, jeśli to możliwe, na końcu listy zabiegów danego dnia.", "Osoby z podejrzeniem lub potwierdzeniem zakażenia umieszcza się na końcu listy zabiegów chirurgicznych danego dnia."),
    (4, True,  "Kontrola epidemiologiczna w izolowanym pomieszczeniu to bezdotykowy pomiar temperatury i obowiązkowa deklaracja epidemiologiczna.", None),
    (5, True,  "Przy wątpliwościach wizytę odracza się o 14 dni; wyjątkiem jest stan bezpośredniego zagrożenia zdrowia lub życia.", None),
  ],
  takeaway="Kontrola: temperatura bezdotykowo i deklaracja; wątpliwość = odroczenie o 14 dni poza stanem zagrożenia; podejrzani na koniec listy, bez kohortowania.",
  evidence=[(24,"Wstępna ocena nie pozwala na zidentyfikowanie osób, które są bezobjawowymi nosicielami wirusa. [...] Pacjenci, co do których istnieją podejrzenia, że są chorzy na COVID-19, nie powinni być kohortowani z potencjalnie zdrowymi. Osoby z podejrzeniem lub potwierdzeniem COVID-19, jeśli jest to możliwe, należy umieścić na końcu listy zabiegów chirurgicznych wykonywanych danego dnia. [...] Kontrola składa się z dwóch elementów: bezdotykowego pomiaru temperatury ciała i wypełnienia obowiązkowej deklaracji epidemiologicznej (wywiad). W przypadku pojawienia się wątpliwości dotyczących wyników powyższej kontroli, wizytę należy odroczyć na 14 dni. Wyjątek stanowi stan bezpośredniego zagrożenia zdrowia lub życia pacjenta.")],
),
"chs-02-037": dict(
  statements=[
    (1, True,  "Wentylacja ma umożliwiać kilkakrotną wymianę powietrza w ciągu godziny.", None),
    (2, True,  "Powietrze wymienia się podczas wizyty i po opuszczeniu gabinetu przez pacjenta.", None),
    (3, True,  "Po wyjściu pacjenta wymienia się na sterylne końcówki do turbiny, mikrosilnika, skalera i dmuchawki wodno-powietrznej.", None),
    (4, True,  "ECDC rekomenduje widoczne ostrzeżenia o noszeniu masek, dezynfekcji rąk i dystansie minimum 1,5 m.", None),
    (5, False, "Wyłączenie wentylacji powoduje stagnację powietrza; miejscowe rozrzedzanie zapewnia wentylacja włączona.", "Włączona wentylacja zapewnia miejscowe rozrzedzanie powietrza, a jej wyłączenie powoduje stagnację."),
  ],
  takeaway="Wentylacja włączona (kilka wymian na godzinę, w trakcie i po wizycie), sterylne końcówki po każdym pacjencie, ostrzeżenia o maskach, rękach i 1,5 m.",
  evidence=[(24,"ECDC rekomenduje, aby w pomieszczeniach placówek służby zdrowia umieścić w widocznym miejscu ostrzeżenia informujące o konieczności noszenia masek, dezynfekcji rąk i zachowania dystansu minimum 1,5 m od drugiej osoby. [...] W pomieszczeniach niezbędna jest sprawna wentylacja, która umożliwia kilkakrotną wymianę powietrza w ciągu godziny. Jeśli wentylacja pozostanie włączona, zapewnia miejscowe rozrzedzanie powietrza. Powietrze powinno się wymieniać zarówno podczas wizyty, jak i po opuszczeniu gabinetu przez pacjenta. Wyłączenie wentylacji w sali zabiegowej powoduje stagnację powietrza. [...] Koniecznie należy wymienić na sterylne końcówki do turbiny, mikrosilnika, skalera i dmuchawki wodno-powietrznej.")],
),
"chs-02-041": dict(
  statements=[
    (1, True,  "Przy zapobieganiu zakażeniu SARS-CoV-2 istotna jest wystarczająca skuteczność wirusobójcza preparatu wobec wirusów osłonkowych.", None),
    (2, False, "WHO rekomenduje do dezynfekcji rąk preparaty zawierające minimum 70% alkoholu, nie 40%.", "Do dezynfekcji powierzchni rąk zaleca się preparaty zawierające minimum 70% alkoholu."),
    (3, True,  "WHO wskazuje jako alternatywę częste mycie rąk wodą z detergentem.", None),
    (4, False, "Urządzenia do dezynfekcji fumigacyjnej rozpylają środek przy dużej prędkości turbiny, co daje małe cząstki aerozolu.", "Urządzenia do dezynfekcji fumigacyjnej rozpylają środek biobójczy przy dużej prędkości turbiny, wytwarzając małe cząstki aerozolu."),
    (5, False, "Klinikom dentystycznym poleca się zwłaszcza nadtlenek wodoru i podchloryn.", "Klinikom dentystycznym poleca się zwłaszcza nadtlenek wodoru i podchloryn."),
  ],
  takeaway="Ręce: minimum 70% alkohol lub mycie z detergentem; preparat musi działać na wirusy osłonkowe; fumigacja drobnym aerozolem, nadtlenek wodoru i podchloryn.",
  evidence=[(26,"Światowa Organizacja Zdrowia (WHO) do dezynfekcji powierzchni rąk rekomenduje preparaty zawierające minimum 70% alkohol lub ich częste mycie wodą z detergentem. W przypadku zapobiegania zakażeniu SARS-CoV-2 istotne jest określenie, czy dany preparat ma wystarczającą skuteczność wirusobójczą skierowaną przeciw wirusom osłonkowym. Do dekontaminacji powietrza i powierzchni zaleca się stosowanie specjalnych urządzeń do automatycznej dezynfekcji fumigacyjnej, które rozpylają środek biobójczy przy dużej prędkości turbiny, co pozwala na wytwarzanie małych cząstek aerozolu. Klinikom dentystycznym poleca się zwłaszcza substancje biobójcze w postaci nadtlenku wodoru i podchlorynu.")],
),
}
