# -*- coding: utf-8 -*-
"""Storyboard decku: Aparaty profilaktyczne i lecznicze (ortodoncja, rozdz. 7).
Treść wyłącznie ze źródła. Każdy slajd = typ layoutu + zawartość."""
import json, os

S = []


def add(t, **kw):
    kw["type"] = t
    S.append(kw)
    return kw


# ═══════════════════════════════════════════════════ OTWARCIE
add("cover",
    kicker="ORTODONCJA · ROZDZIAŁ 7",
    title="Aparaty profilaktyczne\ni lecznicze",
    subtitle="Od płytki przedsionkowej do miniimplantu — 11 podrozdziałów, jedna logika",
    meta="Kurs na LDEK · materiał dla kursantów")

add("figure", accent="teal", kicker="MAPA ROZDZIAŁU",
    title="Dwie osie, na których leży każdy aparat",
    svg="mapa-aparatow.svg",
    note="Zanim zaczniesz się uczyć nazwisk — zbuduj sobie ten układ współrzędnych. Reszta rozdziału to wypełnianie kratek.")

add("trap", accent="orange", kicker="PUŁAPKA NR 1",
    title="„Czynny” to nie to samo co „czynnościowy”",
    body="Dwa słowa różniące się jedną sylabą oznaczają dwa przeciwstawne źródła siły — i to jest najczęstszy błąd na kolokwiach.",
    items=[("APARAT CZYNNY (mechaniczny)", "Siła powstaje W APARACIE: rozkręcana śruba, sprężysty drut, rozciągnięta guma. Pacjent nic nie musi robić poza noszeniem. Przykład: płyta aktywna Schwarza."),
           ("APARAT CZYNNOŚCIOWY", "Siła powstaje W PACJENCIE: mięśnie dążą do pozycji spoczynkowej, a aparat tylko przenosi i ukierunkowuje ich skurcz. Przykład: aktywator Andresena."),
           ("APARAT BIERNY", "Aparat nie generuje ani nie przenosi siły — tylko BLOKUJE ruch albo utrzymuje przestrzeń. Przykład: łuk językowy, utrzymywacz przestrzeni.")],
    foot="Trzeci typ — mechaniczno-czynnościowy — łączy oba mechanizmy (Twin Block, podwójne płyty, płyta Schwarza z wałem nagryzowym).")

# ═══════════════════════════════════════════════════ 7.1
add("chapter", accent="teal", num="7.1",
    title="Aparaty stosowane w uzębieniu\nmlecznym i mieszanym",
    items=["Płytka przedsionkowa", "Aparaty typu trainer", "Płytka podniebienna z wałem prostym i skośnym",
           "Równia pochyła — nakładkowa, skrzydełkowa, prosta", "Czepiec z procą bródkową"],
    foot="Autorki podrozdziału: Irena Karłowska, Joanna Janiszewska-Olszowska")

add("photo", accent="teal", kicker="7.1.1",
    title="Płytka przedsionkowa",
    lead="Najprostszy aparat w całym rozdziale. Zależnie od budowy i przeznaczenia bywa klasyfikowany jako BIERNY albo CZYNNOŚCIOWY.",
    placeholder="Płytka przedsionkowa standardowa poliamidowa w jamie ustnej — widok od przodu, warga odsunięta",
    points=[("Leczy", "tyłozgryzy, zgryzy otwarte"),
            ("Ćwiczy", "mięśnie warg i policzków"),
            ("Blokuje", "nawykowy ustny tor oddychania"),
            ("Po wmontowaniu zapory", "likwiduje nawyk wypychania języka między łuki")])

add("table", accent="teal", kicker="7.1.1.1 vs 7.1.1.2",
    title="Indywidualna akrylowa vs standardowa poliamidowa",
    headers=["", "INDYWIDUALNA AKRYLOWA", "STANDARDOWA POLIAMIDOWA"],
    rows=[["Autorzy i rok", "Hotz i Nord, 1949", "Schönherr, 1957"],
          ["Główne wskazanie", "tyłozgryz z wychyleniem górnych siekaczy", "ćwiczenia mięśniowe, tyłozgryzy, zgryzy otwarte"],
          ["Wykonanie", "na modelach w zgryzie konstrukcyjnym z wysunięciem żuchwy", "fabrycznie, w trzech rozmiarach"],
          ["Rozmiary", "—", "1: do 3 r.ż. · 2: 3–5 r.ż. · 3: 5–7 r.ż."],
          ["Zasięg akrylu", "pion: od sklepienia górnego do dolnego przedsionka (wędzidełka wolne)\npoziom: przykrywa drugie trzonowce mleczne", "—"],
          ["Aktywacja", "podkładanie masy szybko polimeryzującej", "termoplastycznie: woda 60–80 °C → formowanie palcami → strumień zimnej wody"]],
    foot="Obie mogą dostać zaporę (drucianą lub akrylową) dla języka — usuwaną w miarę zmniejszania się szpary niedogryzowej.")

add("compare", accent="green", kicker="7.1.2",
    title="Trainery — prefabrykat zamiast pracowni",
    lead="Standardowe aparaty z tworzyw elastycznych. Kanały na zęby obu łuków, elastyczne wały nagryzowe, skrzydełka odsuwające tkanki miękkie (zapora językowa + zderzak wargowy). Wymuszają pozycję siekaczy „brzeg na brzeg”.",
    cols=[("ZA", "green", ["nie wymagają pracowni technicznej — zero czasu na wykonanie",
                           "brak łuków, sprężyn i pelot → nic się nie łamie, brak reparacji",
                           "wymiana uzębienia i słaba współpraca nie psują dopasowania",
                           "brak śrub → pacjent nic nie aktywuje",
                           "EMG: istotny wzrost napięcia mięśnia okrężnego ust",
                           "cefalometria: ↓ kąta ANB, ↓ nagryzu poziomego"]),
          ("PRZECIW", "red", ["większy dyskomfort niż przy aparacie indywidualnym",
                              "silniejsze uczucie nacisku na zęby",
                              "większa wrażliwość zębów na nagryzanie",
                              "wyraźniejsze upośledzenie mowy niż przy aktywatorze",
                              "PRZECIWWSKAZANIE: przeszkody w drogach oddechowych — polipy, obrzęk alergiczny, skrzywiona przegroda"])],
    foot="Odmiany: T4K (for kids) · T4B (for braces — równolegle z aparatem stałym) · T4A (for alignment — elementy o działaniu łuku ortodontycznego).")

add("compare", accent="violet", kicker="7.1.3 vs 7.1.4",
    title="Płytka podniebienna: wał prosty czy skośny?",
    lead="Ta sama płyta akrylowa. O wskazaniu decyduje kształt jednego wałka biegnącego od kła do kła.",
    cols=[("WAŁ PROSTY", "teal", ["WSKAZANIE: pogłębiony nagryz zębów siecznych",
                                  "biegnie od kła do kła, potem do brzegów siecznych",
                                  "HAMUJE wyrastanie siekaczy",
                                  "akryl przylega powyżej największej wypukłości zębów bocznych → POZWALA im wyrastać",
                                  "efekt: różnica wysokości niweluje głęboki nagryz"]),
          ("WAŁ SKOŚNY", "orange", ["WSKAZANIE: tyłozgryz z przechyleniem górnych siekaczy",
                                    "skierowany od tyłu do przodu i ku górze",
                                    "opiera się na guzkach podniebiennych zębów przednich",
                                    "dolne siekacze ześlizgują się do przodu → WYSUWA ŻUCHWĘ i wychyla górne siekacze",
                                    "siła nagryzu przemieszcza płytkę → konieczne klamry"])],
    foot="Oba aparaty: noszenie przez całą dobę poza posiłkami. W uzębieniu mieszanym retencja na klamrach na pierwsze stałe trzonowce.")

add("figure", accent="orange", kicker="7.1.5",
    title="Równia pochyła — fizyka w jednym kawałku akrylu",
    svg="rownia-45.svg",
    note="Catalan opisał metalową równię już w 1808 roku. Dziś: akryl, metodą pośrednią w laboratorium albo bezpośrednio w ustach.")

add("flow", accent="orange", kicker="7.1.5.1–7.1.5.3",
    title="Trzy równie — dobierasz do wieku i głębokości nagryzu",
    steps=[("NAKŁADKOWA", "uzębienie MLECZNE", "wady doprzednie z PŁYTKIM odwrotnym nagryzem pionowym. Akryl pokrywa korony WSZYSTKICH zębów dolnych; nakładka na zęby boczne zapobiega ich wydłużaniu (inaczej powikłanie: zgryz otwarty)."),
           ("SKRZYDEŁKOWA", "uzębienie MLECZNE", "wady doprzednie z GŁĘBSZYM odwrotnym nagryzem. Akryl pokrywa tylko dolne zęby przednie; dwa skrzydełka na ścianach językowych trzonowców zapewniają utrzymanie."),
           ("PROSTA", "uzębienie MIESZANE i STAŁE", "ruchoma albo STAŁA po zacementowaniu. Cementuje się na 1 do kilku tygodni — im płytszy nagryz, tym krócej, w obawie przed zgryzem otwartym.")],
    foot="Kontrola CO TYDZIEŃ: usuwanie akrylu z miejsc kontaktu z przyzębiem. Grubość akrylu przy przyzębiu nie może przekraczać 0,5 mm.")

add("photo", accent="red", kicker="7.1.6",
    title="Czepiec z procą bródkową",
    lead="Aparat ZEWNĄTRZUSTNY i CZYNNY — siłę wywiązują rozciągnięte gumy. Stosowany w przodozgryzach i zgryzach otwartych całkowitych, w uzębieniu mlecznym, mieszanym i stałym.",
    placeholder="Pacjent w czepcu z procą bródkową — widok z profilu, widoczny przebieg gum powyżej stawów skroniowo-żuchwowych",
    points=[("Budowa", "czepiec z taśm · część obejmująca bródkę (dawniej akryl, dziś zszyte płótno) · gumy z pętelkami na guzikach"),
            ("Wariant rozbudowany", "4 gumy — dolne (kark) aktywne w przodozgryzach, górne (skronie) w zgryzach otwartych"),
            ("Korzyść", "zahamowanie doprzedniego wzrostu żuchwy i utrzymanie jej w pozycji dotylnej"),
            ("RYZYKO", "cofane głowy żuchwy uszkadzają staw → DYSKOPATIA z doprzednim przemieszczeniem krążka. Czas krótki, siły niewielkie!")])

add("quiz", accent="teal", kicker="SPRAWDŹ SIĘ · 1",
    question="U 6-letniego dziecka rozpoznano przodozgryz z odwrotnym nagryzem pionowym wynoszącym 1 mm. Test cofania żuchwy dodatni, w łuku górnym brak stłoczeń. Które postępowanie jest NAJMNIEJ właściwe?",
    options=[("A", "Zastosowanie równi pochyłej nakładkowej"),
             ("B", "Zastosowanie równi pochyłej prostej cementowanej na kilka tygodni"),
             ("C", "Zastosowanie aktywatora w zgryzie konstrukcyjnym z maksymalnym cofnięciem żuchwy"),
             ("D", "Zastosowanie czepca z procą bródkową jako aparatu wspomagającego"),
             ("E", "Szlifowanie zębów mlecznych z mioterapią")])

add("answer", accent="teal", correct="B",
    title="Odpowiedź: B",
    explanation="Równię pochyłą stosuje się przy odwrotnym nagryzie pionowym PRZEKRACZAJĄCYM 2 mm. Równia zawsze doprowadza do spłycenia nagryzu — przy nagryzie 1 mm ryzykujesz wytworzenie zgryzu otwartego. Im płytszy nagryz, tym krócej wolno ją stosować; przy 1 mm w ogóle nie jest to metoda z wyboru.",
    distractors=[("A", "Równia nakładkowa jest przeznaczona właśnie do PŁYTKIEGO odwrotnego nagryzu w uzębieniu mlecznym — kusi, ale w pytaniu chodzi o „najmniej właściwe”, a nakładka na zęby boczne dodatkowo zabezpiecza przed zgryzem otwartym."),
                 ("C", "Dodatni test cofania to warunek leczenia aktywatorem w przodozgryzie — postępowanie prawidłowe."),
                 ("D", "Proca bródkowa figuruje w źródle jako aparat wspomagający mioterapię i szlifowanie zębów mlecznych."),
                 ("E", "Szlifowanie zębów mlecznych i mioterapia to standardowe postępowanie w tym wieku.")])

# ═══════════════════════════════════════════════════ 7.2
add("chapter", accent="violet", num="7.2",
    title="Aparaty czynnościowe",
    items=["Aktywator Andresena i technika zgryzu konstrukcyjnego", "Otwarte aktywatory Klammta",
           "Bionatory Baltersa — trzy typy", "Wunderer · Metzelder · Ostrowski · Lehman",
           "Regulatory funkcji Fränkla Fr I–IV"],
    foot="Wspólny mianownik: siłę wytwarzają MIĘŚNIE pacjenta, a aparat jest tylko pośrednikiem.")

add("bignumber", accent="violet", kicker="POCZĄTEK ERY LECZENIA CZYNNOŚCIOWEGO",
    value="1927", label="Andresen opisuje aparat blokowy",
    body="Pierwszy aparat blokowy opisał jednak ROBIN w 1902 roku — bez elementów drucianych, ze śrubą na podniebieniu do adaptacyjnego poszerzania łuków. Andresen w 1927 r. przedstawił swój blok ze zgryzu konstrukcyjnego, z łukiem wargowym, początkowo do leczenia RETENCYJNEGO. Dopiero wersja lecznicza, nazwana AKTYWATOREM, otworzyła nową erę.",
    side=[("1902", "Robin — pierwszy aparat blokowy"), ("1927", "Andresen — wersja retencyjna"),
          ("potem", "Andresen — wersja lecznicza = aktywator")])

add("figure", accent="violet", kicker="7.2.1",
    title="Aktywator Andresena — anatomia aparatu",
    svg="aktywator-budowa.svg",
    note="Najbardziej fizjologiczny sposób leczenia: przebudowa powstaje dzięki mięśniom pacjenta, więc zwykle NIE WYMAGA leczenia retencyjnego.")

add("figure", accent="orange", kicker="7.2.1 · TECHNIKA",
    title="Zgryz konstrukcyjny — serce leczenia czynnościowego",
    svg="zgryz-konstrukcyjny.svg",
    note="Zakres wysunięcia żuchwy w pierwszym etapie: wg jednych autorów nie więcej niż 4 mm, wg innych do 7 mm.")

add("flow", accent="violet", kicker="7.2.1 · MECHANIKA",
    title="Płaszczyzny prowadzące — rzeźbisz akryl, sterujesz zębem",
    steps=[("CHCESZ COFAĆ ZĄB BOCZNY", "usuń akryl", "od TYLNEJ podniebiennej strony zęba — zwalniasz mu drogę do tyłu"),
           ("CHCESZ PRZESUWAĆ DO PRZODU", "usuń akryl", "od PRZEDNIEJ podniebiennej strony zęba"),
           ("CHCESZ SKRACAĆ ZĄB", "dodaj akryl", "pokryj powierzchnie żujące lub brzegi sieczne, resztę zębów uwolnij"),
           ("CHCESZ WYDŁUŻAĆ ZĄB BOCZNY", "zostaw tylko rąbek", "akryl przylega wyłącznie wzdłuż brzegu dziąsłowego, reszta korony wolna")],
    foot="Płaszczyzny prowadzące odnawia się masą szybko polimeryzującą zazwyczaj co CZTERY MIESIĄCE. Wizyty kontrolne: co 6 tygodni. Noszenie: 14 h efektywnego leczenia na dobę.")

add("table", accent="violet", kicker="7.2.1.1",
    title="Aktywator w pięciu wadach — ściąga do zgryzu konstrukcyjnego",
    headers=["WADA", "ZGRYZ KONSTRUKCYJNY", "ŁUK WARGOWY", "AKRYL / DETAL"],
    rows=[["Tyłozgryz", "oddalenie + wysunięcie zależne od rysów twarzy;\nw tyłożuchwiu czynnościowym dominuje WYSUNIĘCIE,\nw tyłozgryzie całkowitym — ODDALENIE", "GÓRNY", "przechylanie → łuk przy brzegu siecznym;\ncofanie → łuk przy szyjkach;\nczapeczki akrylowe na wydłużone dolne siekacze"],
          ["Przodozgryz", "MAKSYMALNE cofnięcie żuchwy;\nwysokość ≥ 4 mm na trzonowcach i o 1–2 mm większa\nniż odwrotny nagryz pionowy", "DOLNY", "test cofania musi być DODATNI;\ndoprzednia rozbudowa szczęki omegami\n(nie przy wychylonych siekaczach górnych)"],
          ["Zgryz otwarty", "mniejsze oddalenie, ale zawsze > szpara spoczynkowa", "GÓRNY", "akryl POKRYWA powierzchnie żujące zębów\ndochodzących do płaszczyzny zwarcia,\nUWALNIA te, które nie dochodzą"],
          ["Zgryz głęboki całkowity", "relatywnie WYSOKI — czasem do 10 mm\n(szpara spoczynkowa bywa 8 mm)", "GÓRNY", "zęby boczne uwolnione → wyrastają;\nczapeczka akrylowa na dolne siekacze → skracanie"],
          ["Protruzja dwuszczękowa", "oddalenie + nieznaczne wysunięcie kompensujące cofnięcie", "GÓRNY i DOLNY", "akryl nie przylega do zębów przednich\nani okolicy korzeniowej; śruba na podniebieniu"]])

add("compare", accent="teal", kicker="7.2.2 vs 7.2.3",
    title="Klammt vs Balters — dwie drogi odchudzania aktywatora",
    lead="Obaj autorzy zauważyli ten sam problem: klasyczny aktywator jest duży, przeszkadza w mówieniu i w oddychaniu. Rozwiązali go inaczej.",
    cols=[("OTWARTY AKTYWATOR KLAMMTA", "teal",
           ["usunięty akryl z PRZEDNIEJ części łuków → łatwiej mówić i w razie potrzeby oddychać ustami",
            "dwa łuki wargowe z drutu 0,9 mm do drugich przedtrzonowców + śruba",
            "ŁUKI PROTRUZJNE naciskają na guzki siekaczy — skracają je albo (przez zmianę miejsca nacisku) wysuwają",
            "wersja elastyczna: dwa skrzydełka + łuk podniebienny z drutu 1,2 mm otwarty z przodu",
            "najskuteczniejszy w uzębieniu mieszanym i wczesnym stałym; noszony całą dobę"]),
          ("BIONATOR BALTERSA (1960)", "violet",
           ["punkt wyjścia to „hipokinetoza” — najpierw wyrównać ogólną dynamikę organizmu i przywrócić nosowy tor oddychania",
            "TYP PODSTAWOWY — tyłozgryzy, zwężenia, zgryzy krzyżowe; łuk językowy 1,2 mm z pętlą OTWARTĄ Z PRZODU obniża i wysuwa język",
            "BIONATOR ZASŁONOWY — zgryzy otwarte; boczne powierzchnie nagryzowe, osłona akrylowa, niższy łuk wargowy wzdłuż szpary niedogryzowej",
            "BIONATOR ODWROTNY — przodozgryzy; pętla łuku językowego OTWARTA Z TYŁU, nacisk języka na przednie podniebienie",
            "Balters zaleca CZĘSTE MÓWIENIE w aparacie"])])

add("table", accent="gold", kicker="7.2.4–7.2.7",
    title="Cztery aparaty nazwiskowe — minimum, które musi zostać w głowie",
    headers=["APARAT", "ROK / AUTOR", "PRZEZNACZENIE", "CECHA ROZPOZNAWCZA"],
    rows=[["Wunderer", "1948, współpracownik Andresena", "przodożuchwie", "blok PRZECIĘTY wzdłuż płaszczyzny zgryzu + śruba Fischera-Wunera;\ndziś rzadko — zajmował miejsce dla końca języka"],
          ["Metzelder", "modyfikacja aktywatora", "tyłozgryz ze stłoczeniem dolnych siekaczy", "ODSŁONIĘTE PODNIEBIENIE; śruba zawsze ZA dolnymi siekaczami;\ndwa skrzydełka z płyty dolnej opierają się na zębach górnych"],
          ["Ostrowskiego", "modyfikacja aktywatora", "ZGRYZ PRZEWIESZONY", "boczna pętla z drutu 0,7 mm naciska od policzka;\nakryl usunięty od podniebiennej; przy zachodzeniu > 2 mm konieczne\nstałe podniesienie zwarcia (glasjonomer / kompozyt / korona)"],
          ["Lehmana", "1984", "klasa II/1 z dużym nagryzem poziomym i pionowym,\nprawidłowy łuk dolny bez wychylenia siekaczy", "TRZY CZĘŚCI: płyta górna + pelota żuchwowa + dwie sprężyny 1,1–1,2 mm;\nrurki do wyciągu zewnątrzustnego; 14 h/dobę"]],
    foot="Najlepszy moment dla aparatu Lehmana: późne uzębienie mieszane i wczesne stałe — skok wzrostowy.")

add("figure", accent="teal", kicker="7.2.8",
    title="Regulatory funkcji Fränkla",
    svg="frankel-przekroj.svg",
    note="Tarcze odsunięte od zębów i wyrostków o 2 mm. Pociąganie okostnej w sklepieniach przedsionka ma — wg Fränkla — rozbudowywać BAZY APIKALNE szczęk.")

add("split", accent="teal", kicker="7.2.8 · SZCZEGÓŁY",
    title="Fränkel — z czego to jest zbudowane",
    svg=None,
    lead="Poza dwiema tarczami przedsionkowymi aparat zawiera komplet elementów drucianych. Grubości drutów lubią wracać w pytaniach.",
    points=[("Peloty wargowe", "odsuwają wargę dolną (Fr I) lub górną (Fr III) — umożliwiają doprzedni wzrost odpowiedniej szczęki"),
            ("Łuk podniebienny", "drut 1,0–1,1 mm; w Fr I tworzy pętlę pośrodku podniebienia, której aktywacja rozsuwa tarcze"),
            ("Łuk językowy", "drut 0,8 mm — dwie pętle zmuszają do trzymania żuchwy w pozycji doprzedniej; cofnięcie boli, odruch wysuwa"),
            ("Łuki protruzjne", "drut 0,6–0,7 mm (z tarczy językowej: 0,5–0,6 mm)"),
            ("Ciernie druciane", "na powierzchniach żucia pierwszych trzonowców górnych — chronią przed obrotem tylnej części aparatu do góry"),
            ("Klamry na kły górne", "stabilizacja + korekta pozycji kłów")],
    foot="Fränkl zaleca noszenie 24 h/dobę poza jedzeniem i oczyszczaniem — po kilkudniowej adaptacji.")

add("trap", accent="red", kicker="PUŁAPKA NR 2",
    title="Fränkel: świetny mechanizm, wysoka cena wejścia",
    body="Niski zgryz konstrukcyjny i przeniesienie masy do przedsionka sprawiają, że pacjent adaptuje się łatwo — mówi i połyka w aparacie. Ale…",
    items=[("TRUDNE WYKONANIE", "Aparat jest skomplikowany technicznie i trudny w REPARACJI. To nie jest konstrukcja dla początkującej pracowni."),
           ("WYMAGA DYSCYPLINY", "Osiągnięcie pozytywnych wyników wymaga BARDZO DUŻEGO zdyscyplinowania pacjenta — 24 h/dobę."),
           ("MECHANIZM ≠ MAGIA", "Rozbudowa baz apikalnych przez pociąganie okostnej to koncepcja Fränkla; tam, gdzie nie jest potrzebna, tarcze celowo PRZYLEGAJĄ do podłoża dla lepszej stabilizacji.")],
    foot="Zapamiętaj kontrast: aktywator wypełnia jamę ustną, Fränkel ją opróżnia i wypełnia przedsionek.")

add("mnemonic", accent="violet", kicker="SKOJARZENIE",
    title="Fr I–IV bez wkuwania",
    lead="Numeracja Fränkla idzie „od najczęstszego do najrzadszego” problemu przednio-tylnego, a czwórka to worek na wady pionowe.",
    items=[("Fr I", "„I jak Iniciacja”", "zwężenia + tyłozgryzy z I lub II klasą (podgrupa 1) — wersja bazowa, od której wszystko się wywodzi"),
           ("Fr II", "„II jak dwa problemy naraz”", "tyłozgryzy z PRZECHYLENIEM siekaczy lub z NADZGRYZEM — różni się protruzjnymi łukami górnymi 0,6–0,7 mm i łukiem podniebiennym BEZ pętli"),
           ("Fr III", "„III jak III klasa”", "przodozgryzy — dolny łuk wargowy, GÓRNE peloty wargowe, górne sprężyny protruzjne"),
           ("Fr IV", "„IV jak w pionie”", "zgryzy otwarte i protruzja dwuszczękowa — cztery okluzyjne ciernie stabilizują aparat PIONOWO")],
    foot="Klucz: peloty zawsze odsuwają wargę po stronie tej szczęki, którą chcesz rozbudować doprzednio.")

# ═══════════════════════════════════════════════════ 7.3
add("chapter", accent="green", num="7.3",
    title="Aparaty sprężynowe\n(elastyczne)",
    items=["Aparaty Bimlera — typy A, B, C", "Kinetor Stockfischa", "Aparaty Karłowskiej — typy A i B"],
    foot="Schwarz nazwał leczenie tymi aparatami DYNAMICZNO-CZYNNOŚCIOWYM.")

add("split", accent="green", kicker="7.3 · IDEA",
    title="Co odróżnia sprężynowy od aktywatora",
    svg=None,
    lead="Też opierają się na zgryzie konstrukcyjnym. Ale górną i dolną część łączy SPRĘŻYSTY DRUT, a nie sztywny blok akrylu.",
    points=[("Większy zakres ruchów żuchwy", "wykorzystujesz pracę WSZYSTKICH mięśni, nie tylko tych, które reagują na jedno wymuszone położenie"),
            ("Małe rozmiary", "w porównaniu z aktywatorem — łatwiejsza adaptacja"),
            ("Sprężystość jako bodziec", "dostarcza zakończeniom czuciowym jamy ustnej podniet wywołujących MIMOWOLNE ruchy nagryzania"),
            ("Wada nr 1", "druty łatwo PĘKAJĄ i odkształcają się — reparacje i wymiany są częste"),
            ("Ograniczenie kliniczne", "wielu autorów: nadają się głównie do wad NIEPOWIKŁANYCH innymi nieprawidłowościami")],
    foot="Pierwsze aparaty Bimlera przedstawiono na zjeździe ortopedów szczękowych w 1949 roku.")

add("table", accent="green", kicker="7.3.1–7.3.3",
    title="Trzy rodziny aparatów sprężynowych",
    headers=["APARAT", "TYPY", "PRZEZNACZENIE", "MECHANIZM / DETAL"],
    rows=[["Bimlera", "A · B · C", "A — tyłozgryzy\nB — zgryzy głębokie z zachowaną I klasą trzonowcową\nC — przodozgryzy", "„zestawiaj elementy jak receptę”;\naktywacja przez przeginanie TYLNYCH PĘTLI\nłączących obie części — ostrożnie, drut się męczy"],
          ["Kinetor Stockfischa (1953)", "—", "różne wady, zależnie od doboru elementów", "płyty połączone szerokimi pętlami z drutu 1 mm,\n2 mm od zębów bocznych; z płyty dolnej wychodzą\npoziome pętle z GUMOWYMI WĘŻYKAMI pobudzającymi\ndo nagryzania. Masywny — trudniejsza adaptacja, utrudnia mowę"],
          ["Karłowskiej (1959)", "A · B", "A — tyłozgryz i tyłożuchwie\nB — przodozgryz i przodożuchwie", "płyty połączone dwiema sprężynami w kształcie SINUSOIDY,\nnachylonymi ~40° do płaszczyzny zgryzu;\nA: od przodu-dołu ku tyłowi-górze → ćwiczy WYSUWANIE\nB: sprężyny odwrotnie → ćwiczy COFANIE żuchwy"]],
    foot="Mechanika Karłowskiej: ściśnięta sprężyna daje siłę F (prawo Hooke’a) rozkładającą się na F1 — dociskającą aparat do podłoża — i F2, działającą w szczęce doprzednio, a w żuchwie cofająco.")

# ═══════════════════════════════════════════════════ 7.4
add("chapter", accent="orange", num="7.4",
    title="Aparaty mechaniczne",
    items=["Płyta aktywna Schwarza", "Krótka płyta aktywna dolna", "Płyta górna z łukiem zstępującym",
           "Aparat Crozata", "Podwójne płyty i Twin Block", "Śruby ortodontyczne"],
    foot="Tu siła pochodzi z materiału aparatu — śruby, drutu, sprężyny.")

add("split", accent="orange", kicker="7.4.1",
    title="Płyta aktywna Schwarza — elementy",
    svg=None,
    lead="Udoskonalona płytka Norda (1929). Najczęściej stosowany aparat ruchomy w ogóle: łatwy w adaptacji, nie utrudnia higieny.",
    points=[("KLAMRA GROTOWA — znak firmowy Schwarza", "drut 0,7 mm; groty wchodzą w podcięte przestrzenie międzyzębowe. Liczba grotów w klamrze: 1–3, najczęściej DWA."),
            ("Półgroty", "gdy planujesz przesuwanie zębów bocznych — wygięciem skierowane w stronę przesuwanych zębów"),
            ("Klamry Adamsa", "w uzębieniu mieszanym: 0,7 mm na zęby stałe, 0,6 mm na mleczne (i na kły stałe, gdy trzeba)"),
            ("Łuk wargowy", "drut 0,6 lub 0,7 mm — przy brzegu siecznym = przechylanie; przy dziąśle = cofanie (ale nie urażaj brodawek)"),
            ("Sprężyny", "omegi zamknięte (oba końce w akrylu) 0,5–0,6 mm; sprężyny otwarte, tzw. międzyzębowe, 0,5–0,7 mm do pojedynczych zębów"),
            ("UWAGA na łuk bierny", "każde rozkręcenie śruby AKTYWUJE łuk wargowy i zwiększa nacisk na zęby przednie")])

add("figure", accent="orange", kicker="7.4.6",
    title="Śruba ortodontyczna — liczby, które trzeba znać",
    svg="sruba-fischera.svg",
    note="Śruba działa z JEDNAKOWĄ siłą w obu kierunkach. Chcesz większego nacisku na jedną powierzchnię? Zrób ją MNIEJSZĄ od tej, w której zatopiona jest druga część śruby.")

add("compare", accent="violet", kicker="7.4.1 · WAŁY NAGRYZOWE",
    title="Dodaj wał — i płyta Schwarza staje się mechaniczno-czynnościowa",
    lead="Trzy kształty wału, trzy różne zadania. Wał zmienia klasyfikację aparatu, bo zaczyna wykorzystywać siłę nagryzu.",
    cols=[("WAŁY BOCZNE", "teal", ["pokrywają powierzchnie żucia przedtrzonowców i trzonowców GÓRNYCH",
                                   "cel 1: rozklinowanie guzków w leczeniu zgryzów krzyżowych",
                                   "cel 2: skracanie zębów bocznych w leczeniu zgryzów otwartych"]),
          ("WAŁ PROSTY", "orange", ["biegnie od kła do kła, sięga brzegów siecznych",
                                    "rozklinowuje łuki zębowe",
                                    "SKRACA dolne zęby sieczne"]),
          ("WAŁ SKOŚNY", "violet", ["najczęściej stosowany — od linii kłów ukosem do guzków górnych zębów przednich",
                                    "SPŁYCA nagryz sieczny",
                                    "CHRONI PRZED COFNIĘCIEM ŻUCHWY",
                                    "Hotz: modeluj bezpośrednio w ustach pacjenta"])],
    foot="ZASADA BEZPIECZEŃSTWA: lecząc płytą górną zwężenie szczęki z NAJMNIEJSZĄ NAWET tendencją do tyłozgryzu — zawsze wykonaj przedni skośny wał nagryzowy.")

add("trap", accent="red", kicker="PUŁAPKA NR 3",
    title="Płyta dolna Schwarza — „wyniki iluzoryczne”",
    body="Klasyczna płyta dolna do rozbudowy dolnego łuku po prostu nie działa tak, jak się wydaje. Hotz, Weise i Burwikow są zgodni.",
    items=[("DLACZEGO NIE DZIAŁA", "Długie ramiona dźwigni działające na śrubę odkształcają aparat, a nieraz go łamią. Po zlikwidowaniu podcieni kontakt aparatu z polem naciskanym redukuje się do wąskiego paska."),
           ("PRÓBY RATUNKU", "Dwie śruby w bocznych odcinkach paraboli, śruby kabłąkowe, śruby na wygiętych drucianych wodzidłach — półśrodki."),
           ("ROZWIĄZANIE — Karłowska, 1980", "KRÓTKA PŁYTA AKTYWNA DOLNA: ramiona skrócone do przedniej ściany pierwszych trzonowców, BEZ łuku wargowego (nie hamuje śruby), utrzymanie na 4 klamrach Adamsa. Nie odkształca się, nie pęka, nie przeszkadza w mówieniu.")],
    foot="U starszych pacjentów: lepiej rozkręcać 2× w tygodniu po 1/8 skoku (45°) niż raz po 1/4. Wskazania krótkiej płyty: tyłozgryz częściowy ze stłoczeniem dolnych siekaczy, zgryz przewieszony ze zwężenia łuku dolnego.")

add("compare", accent="teal", kicker="7.4.3 · 7.4.4",
    title="Dwa aparaty niszowe, o które i tak zapytają",
    cols=[("PŁYTA GÓRNA Z ŁUKIEM ZSTĘPUJĄCYM", "teal",
           ["WSKAZANIE: zgryz krzyżowy przedni lub przodozgryz częściowy z PŁYTKIM nagryzem siecznym",
            "szczególnie wtedy, gdy po leczeniu równią uzyskano UJEMNY nagryz na zębach wychylanych",
            "łuk wychodzi między kłem a siekaczem bocznym, tworzy ciasną pętlę i schodzi w dół",
            "zagina się w POŁOWIE WYSOKOŚCI dolnych zębów przednich ustawionych w zgryzie prostym",
            "łuk chroni aparat przed spadaniem podczas nagryzu — to jego przewaga nad podobnym aparatem Bimlera",
            "korzystne równoczesne wały nagryzowe boczne"]),
          ("APARAT CROZATA (1919)", "gold",
           ["zbudowany z LUTOWANYCH stalowych drutów — pierwotnie ze złotoplatyny",
            "Crozat, podobnie jak Angle, był PRZECIWNIKIEM usuwania zębów",
            "łuk podniebienny/językowy 1,3 mm · ramiona językowe 1,0 mm · zmodyfikowane klamry Jacksona 0,7 mm",
            "pazur z drutu 1,0 mm na powierzchni żucia szóstek zapobiega uciskowi aparatu na przyzębie",
            "z dodatkowymi elementami leczy prawie wszystkie wady POZA zgryzem otwartym",
            "trudny technicznie i trudny do aktywacji — tylko dla doświadczonych"])])

add("table", accent="violet", kicker="7.4.5",
    title="Podwójne płyty (PPW) i Twin Block — mechaniczno-czynnościowe",
    headers=["", "PPW wg SCHWARZA / MÜLLERA / SANDERA", "TWIN BLOCK (Clark, lata 80.)"],
    rows=[["Zasada", "dwie płyty prowadzone WODZIDŁAMI do pożądanej pozycji żuchwy", "dwa bloki na wysokości powierzchni żujących,\nkontaktujące się skośną powierzchnią prowadzącą"],
          ["Kąt prowadzenia", "wodzidła i płaszczyzny nachylone 60–70° do płaszczyzny okluzji (Sander)", "powierzchnia skośna dolna nachylona 70° do płaszczyzny zgryzu"],
          ["Utrzymanie", "MINIMUM 4 elementy: 2 klamry na trzonowcach + 2 na przedtrzonowcach.\nStosować, gdy wymiana w strefach podparcia jest już (prawie) zakończona", "klamry Adamsa na pierwszych przedtrzonowcach\n+ pierwotnie klamry kulkowe między siekaczami"],
          ["Zgryz konstrukcyjny", "wysunięcie maks. o szerokość przedtrzonowca (do 7 mm);\nkły do 2 mm w okluzji mezjalnej; siekacze brzeg na brzeg;\nlinie pośrodkowe zgodne (korekta ok. 2 mm, w tym 1 mm przekorygowania)", "siekacze brzegami siecznymi, OJ nie przekracza 6–7 mm;\nrozklinowanie 2 mm na siekaczach\ni 5–7 mm na przedtrzonowcach"],
          ["Noszenie", "pierwszy tydzień tylko w dzień, potem 12–14 h/dobę", "CAŁODOBOWO — by wykorzystać siły żucia"],
          ["Czas / retencja", "okres retencji RÓWNY okresowi leczenia aktywnego", "korekta strzałkowa ~6 mies., pionowa ~9 mies.;\nśredni czas leczenia 8–16 miesięcy"]],
    foot="Baccetti i wsp. (2000): największe zmiany szkieletowe — przyrost trzonu (Go-Pg), gałęzi (Co-Go) i całkowitej długości żuchwy (Co-Pg) — gdy leczenie zaczyna się W SZCZYCIE lub krótko po szczycie wzrostu pokwitaniowego.")

add("list", accent="orange", kicker="7.4.6",
    title="Katalog śrub — po co komu tyle rodzajów",
    lead="Śruba to gwintowany trzpień + wodzidła + obudowa. Gwint może być trójkątny, trapezowy lub okrągły; prawy lub lewy. W śrubie Fischera („rzymskiej”) z jednej strony jest prawy, z drugiej lewy — stąd równomierne rozsuwanie.",
    items=[("Bertoniego", "trójkierunkowe — poszerzenie szczęki w TRZECH kierunkach"),
           ("Beuchelspacher", "wielosekcyjne — do płyt dolnych przy stłoczeniach siekaczy, jeżeli nie ma ich protruzji"),
           ("Wachlarzowa (Przyłipiaka)", "jedno- lub dwuelementowa; rozbudowa PRZEDNIEJ, rzadziej tylnej części łuku"),
           ("Zawiasowa", "do wychylania przechylonych dojęzykowo dolnych trzonowców"),
           ("Teleskopowa", "dla pojedynczych zębów — łączy działanie sprężyny i śruby → siła CIĄGŁA"),
           ("Z „pamięcią”", "rozwinięcie teleskopowej: sprężyna ze stali zastąpiona drutem SUPERSPRĘŻYSTYM → stała siła w granicach biologicznej odporności")],
    foot="Skok gwintu podaje producent; najczęściej 0,3–0,9 mm. Długość gwintu określa maksymalne rozkręcenie.")

# ═══════════════════════════════════════════════════ 7.5
add("chapter", accent="teal", num="7.5",
    title="Aparaty stałe czynnościowe",
    items=["Aparat Herbsta i jego modyfikacje", "Stała płaszczyzna nagryzowa", "Korona z dolewaną płaszczyzną kierunkową"],
    foot="Zaleta wspólna: działają 24 h/dobę i nie zależą od współpracy pacjenta.")

add("figure", accent="teal", kicker="7.5.1",
    title="Aparat Herbsta",
    svg="herbst-teleskop.svg",
    note="Nie ma żadnych dowodów na uszkadzający wpływ aparatu na staw skroniowo-żuchwowy. Zaburzenia czynnościowe są rzadkie i występują głównie w pierwszych trzech miesiącach.")

add("compare", accent="violet", kicker="7.5.2 vs 7.5.3",
    title="Dwa aparaty na siłę nagryzu",
    lead="W obu elementem czynnym jest po prostu to, że pacjent zagryza. Różni je to, co robią z tą siłą.",
    cols=[("STAŁA PŁASZCZYZNA NAGRYZOWA (Karłowska, 1973)", "teal",
           ["WSKAZANIE: NADZGRYZ we wczesnym uzębieniu stałym",
            "najlepszy moment: bezpośrednio po wyrznięciu stałych kłów",
            "PRZECIWWSKAZANIE: stłoczenia górnych zębów przednich — najpierw je wylecz",
            "budowa: stalowe korony na kły górne + przęsło w okolicy guzków siekaczy + akrylowa powierzchnia nagryzowa",
            "spłycenie nagryzu przez: wychylenie i nieznaczne wtłoczenie siekaczy + wydłużenie trzonowców",
            "EFEKT: 5–7 mm spłycenia w ciągu 3 MIESIĘCY",
            "potem płyta retencyjna ze skośnym wałem — 14 h/dobę przez ROK"]),
          ("KORONA Z DOLEWANĄ PŁASZCZYZNĄ (Kuligowski, 1967)", "orange",
           ["WSKAZANIE: zgryz przewieszony",
            "siła nagryzu WYCHYLA ząb dolny i PRZECHYLA górny",
            "równocześnie podnosi zwarcie → zapobiega mikronawrotom podczas jedzenia",
            "jako jedyny aparat tylko wtedy, gdy przewieszenie dotyczy POJEDYNCZEGO zęba stałego bez stłoczeń",
            "najczęściej używana jako element leczenia innym aparatem — wtedy trzeba wyciąć w nim łożysko",
            "płaszczyzna kierunkowa musi podchodzić pod ścianę językową zęba dolnego BEZ kontaktu z przyzębiem"])],
    foot="Zabezpiecz podniebienną stronę górnych siekaczy lakierem — oczyszczanie styku akrylu ze szkliwem jest trudne, a odwapnienia realne.")

add("quiz", accent="violet", kicker="SPRAWDŹ SIĘ · 2",
    question="14-letni pacjent z klasą II/1, retrognatyczną żuchwą, po szczycie wzrostu pokwitaniowego, z zakończoną wymianą w strefach podparcia. Rodzice deklarują bardzo słabą współpracę dziecka. Który aparat będzie najskuteczniejszy?",
    options=[("A", "Aktywator Andresena"),
             ("B", "Regulator funkcji Fränkla typu II"),
             ("C", "Aparat Herbsta"),
             ("D", "Aparat Lehmana z wyciągiem zewnątrzustnym"),
             ("E", "Trainer T4K")])

add("answer", accent="violet", correct="C",
    title="Odpowiedź: C",
    explanation="Aparat Herbsta jest STAŁY — działa 24 godziny na dobę niezależnie od woli pacjenta. Wskazanie główne to dokładnie klasa II/1 z retrognatyczną pozycją żuchwy, a najlepsze rezultaty daje w okresie maksimum wzrostu pokwitaniowego LUB KRÓTKO PO JEGO PRZEKROCZENIU. Warunek „zakończona wymiana w strefach podparcia” również jest spełniony. Czas leczenia: 6–8 miesięcy.",
    distractors=[("A", "Aktywator wymaga 14 h efektywnego noszenia na dobę — przy zadeklarowanej słabej współpracy to fikcja. (Świetnie sprawdzi się natomiast jako RETAINER po Herbście.)"),
                 ("B", "Fränkel wymaga BARDZO DUŻEGO zdyscyplinowania pacjenta — 24 h/dobę poza jedzeniem."),
                 ("D", "Lehman to aparat zdejmowany, 14 h/dobę, w tym część z wyciągiem zewnątrzustnym — jeszcze więcej współpracy."),
                 ("E", "Trainer jest przeznaczony do uzębienia MIESZANEGO i daje większy dyskomfort niż aktywator.")])

# ═══════════════════════════════════════════════════ 7.6
add("chapter", accent="violet", num="7.6",
    title="Biomechanika ruchu zębów",
    items=["Siła jako wektor — i co z tego wynika", "Centrum oporu i centrum rotacji",
           "Cztery kombinacje M/F", "Zakotwienie i III prawo Newtona",
           "Optymalne siły i cztery stopnie Schwarza", "Strefy nacisku i ciągnienia · resorpcja"],
    foot="Autor podrozdziału: Zygmunt Ziemba. To jest najbardziej „egzaminowa” część rozdziału.")

add("definition", accent="violet", kicker="7.6 · PODSTAWY",
    term="SIŁA",
    body="Oddziaływanie między ciałami, opisywane WEKTOREM. Ma punkt przyłożenia, wartość, kierunek i zwrot. W ortodoncji dochodzą jeszcze trzy rzeczy, o których fizyka nie mówi: CZAS DZIAŁANIA, DYSTANS i PUNKT PRZYŁOŻENIA.",
    formulas=[("1 N ≈ 100 g", "jednostką jest niuton, ale dla wygody liczymy w gramach"),
              ("F = Fx + Fy", "każdą siłę rozkładasz na składowe (reguła równoległoboku)"),
              ("Fx = F · cos α    Fy = F · sin α", "składowe decydują o skutkach ubocznych"),
              ("M = F · r · sin α  [N·m]", "moment siły: r = ramię działania, α = kąt między wektorem a ramieniem")],
    foot="Źródła siły w aparatach: sprężystość drutu · śruba · elastyczne gumki · MIĘŚNIE. Ząb nie ulegnie rotacji, gdy SUMA MOMENTÓW SIŁ wynosi zero.")

add("figure", accent="violet", kicker="7.6 · GEOMETRIA",
    title="Centrum oporu — gdzie ono właściwie jest",
    svg="centrum-oporu.svg",
    note="Położenie CR zmienia się nie tylko z anatomią zęba, ale też gdy rozpatrujesz GRUPĘ zębów jako jeden blok.")

add("figure", accent="orange", kicker="7.6 · KLUCZOWE",
    title="Cztery kombinacje M/F",
    svg="mf-ratio.svg",
    note="Bezpośrednie przyłożenie siły na poziomie środka ciężkości rzadko bywa możliwe — dlatego tork wprowadza się drutem CZWOROKĄTNYM w aparacie stałym.")

add("list", accent="teal", kicker="7.6 · RUCHY",
    title="Sześć ruchów zęba i kontakt, którego wymagają",
    lead="Reguła nadrzędna: efekt INTRUZYJNY lub EKSTRUZYJNY osiągniesz kontaktem JEDNOPUNKTOWYM. Kontrolowana rotacja i prowadzenie równoległe wymagają kontaktu DWUPUNKTOWEGO i pary sił.",
    items=[("TRANSLACJA", "równoległe przemieszczenie zęba — wymaga dodatkowego momentu prostującego, czyli kontaktu dwupunktowego"),
           ("EKSTRUZJA", "wzdłuż osi długiej w kierunku płaszczyzny zgryzu. Siła DOKŁADNIE na osi → czysta ekstruzja; siła obwodowo (prawie zawsze w aparatach stałych) → dodatkowo nachylenie"),
           ("INTRUZJA", "wzdłuż osi długiej w kierunku podstawy kostnej. Trudno uniknąć nachylenia, szczególnie w obrębie siekaczy"),
           ("PRZECHYLENIE / WYCHYLENIE", "oś podłużna przed i po leczeniu tworzy kąt; oś obrotu znajduje się W KORZENIU"),
           ("TORK (torque)", "przemieszczenie KORZENIA względem korony w kierunku policzkowo-językowym. Wymaga kontaktu DWUPUNKTOWEGO"),
           ("ROTACJA", "obrót wokół osi długiej. Bez przeciwmomentu każda siła obok CR wywołuje ruch obrotowy")],
    foot="Prowadzenie równoległe może przebiegać dwuetapowo: najpierw nachyla się KORONA (kontakt jednopunktowy), potem prostuje KORZEŃ (kontakt dwupunktowy).")

add("figure", accent="teal", kicker="7.6 · DAWKOWANIE",
    title="Cztery stopnie działania biologicznego",
    svg="schwarz-stopnie.svg",
    note="Siła ciągła = aparaty stałe. Siła przerywana (fazy obciążenia i odpoczynku) = aparaty czynnościowe; przy sile przerywanej dochodzi do OPÓŹNIONEJ przebudowy.")

add("figure", accent="green", kicker="7.6 · TABELA SIŁ",
    title="Optymalne siły — liczby do wykucia",
    svg="sily-optymalne.svg",
    note="Ogólna granica: siły nie powinny przekraczać 50 g na 1 cm² powierzchni korzenia. Siła przyłożona na ząb musi być WIĘKSZA od siły tarcia, żeby w ogóle doszło do przemieszczenia.")

add("figure", accent="red", kicker="7.6 · BIOLOGIA",
    title="Co dzieje się w ozębnej",
    svg="strefy-nacisku.svg",
    note="Lecznicze przesuwanie i fizjologiczna „wędrówka” zębów mają tę samą podstawę: odnowa kości (osteoklasty, osteoblasty, osteocyty), przemiana ozębnej i apozycyjny przyrost cementu korzeniowego.")

add("figure", accent="orange", kicker="7.6 · CZAS",
    title="Resorpcja bezpośrednia vs pośrednia",
    svg="resorpcja-os-czasu.svg",
    note="Melsen: proces zachodzący przy rozciągnięciu włókien ozębnej to REMODELOWANIE kości zębodołu; remodelowanie bezpośrednie = sterylny stan zapalny usuwający niedotlenioną kość.")

add("list", accent="violet", kicker="7.6 · ZAKOTWIENIE",
    title="Zakotwienie — czyli III prawo Newtona w ustach",
    lead="Przy każdej sile działa równocześnie siła tej samej wielkości, przeciwnie skierowana. Zakotwienie to OPÓR stawiany przez ząb, grupę zębów, jednostkę anatomiczną lub kotwicę przeciw przesunięciu, gdy zostają włączone jako nośnik siły poruszającej inne zęby.",
    items=[("WZAJEMNE", "opór jednostki kotwiącej JEST IDENTYCZNY z oporem jednostki przesuwanej — np. zamykanie diastemy"),
           ("STACJONARNE", "jednostka kotwiąca stawia WIELKI opór jednostce przesuwanej"),
           ("Podziały dodatkowe", "wewnątrz- i zewnątrzustne · jedno- i międzyszczękowe · maksymalne, umiarkowane, minimalne"),
           ("Zakotwienie maksymalne ZĘBOWE", "przykład ekstremalny: ząb w ANKYLOZIE"),
           ("Zakotwienie maksymalne POZAZĘBOWE", "implant, miniśruba, miniimplant ortodontyczny — przeniesienie sił reakcji na połączenie elementu kotwiącego z kością")],
    foot="Tarcie to siła oporu przeszkadzająca ruchowi zęba; zależy od siły nacisku i współczynnika tarcia, czyli od właściwości powierzchni trących.")

# ═══════════════════════════════════════════════════ 7.7
add("chapter", accent="gold", num="7.7",
    title="Miniimplanty ortodontyczne",
    items=["Po co — problem zakotwienia maksymalnego", "Charakterystyka i klasyfikacja", "Wskazania i zasady umieszczania"],
    foot="Autor: Zygmunt Ziemba. Synonimy w piśmiennictwie: ortoimplant · MIA · TAD · mikroimplant · miniśruba.")

add("split", accent="gold", kicker="7.7 · CHARAKTERYSTYKA",
    title="Sześć cech, które zrobiły miniimplantom karierę",
    svg=None,
    lead="Problem: u dorosłych z brakami w strefach podparcia albo zredukowanym przyzębiem trudno o zakotwienie maksymalne — takie, w którym zespół kotwiący NIE ULEGA żadnemu przemieszczeniu.",
    points=[("Biokompatybilny materiał", "stal chirurgiczna, stop tytanowo-wanadowy, stopy tytanu"),
            ("Małe wymiary", "duża swoboda umiejscowienia w szczęce i żuchwie"),
            ("Łatwe wprowadzenie i usunięcie", "bez pozostawienia ubytku w tkance kostnej"),
            ("Prosta procedura", "nie wymaga skomplikowanych zabiegów chirurgicznych"),
            ("Natychmiastowe obciążenie", "brak konieczności czekania na osteointegrację"),
            ("Adaptowalność", "układ sił zakotwienia można zmienić wraz ze zmianą potrzeb leczenia")],
    foot="Zysk dodatkowy: skrócenie całkowitego czasu leczenia dzięki stałym i ciągłym siłom oraz kierunki sił nieosiągalne innymi metodami.")

add("table", accent="gold", kicker="7.7 · KLASYFIKACJA",
    title="Implanty ortodontyczne i sposoby ich wprowadzania",
    headers=["OSTEOINTEGRACYJNE — obciążenie PO osteointegracji", "NIEOSTEOINTEGRACYJNE — obciążenie NATYCHMIASTOWE"],
    rows=[["implanty podniebienne", "minipłytki"],
          ["implanty okolicy zatrzonowcowej", "miniimplanty, ortoimplanty"],
          ["onplanty", "miniśruby"],
          ["implanty ortodontyczne", "—"]],
    extra_title="TRZY METODY WPROWADZANIA",
    extra=[("Wstępne gwintowanie", "nawiercanie → gwintowanie → wkręcanie (większość implantów protetycznych)"),
           ("Samowkręcające", "większość miniimplantów ortodontycznych — jedno- lub dwuetapowo, z zaznaczeniem miejsca"),
           ("Samogwintujące", "zaznaczenie → nawiercenie → wprowadzenie; dwuetapowo przy bardzo grubej warstwie korowej")],
    foot="MIEJSCA: w szczęce — podniebienie, trzon w okolicy podjarzmowej, kolec nosowy przedni. W żuchwie — obszar zatrzonowcowy, wyrostek zębodołowy, spojenie żuchwy.")

add("list", accent="gold", kicker="7.7 · KLINIKA",
    title="Kiedy sięgasz po miniimplant",
    lead="Wspólny mianownik wskazań: brak tylnego zakotwienia albo potrzeba ruchu, którego nie da się wykonać bez punktu podparcia niezależnego od zębów.",
    items=[("Ruchy segmentu przedniego", "cofnięcie i/lub intruzja zębów przednich · retrakcja „en masse” · wychylenie dolnych siekaczy przy braku zębów bocznych"),
           ("Ruchy trzonowców", "intruzja trzonowców bez antagonistów · dystalizacja w szczęce i żuchwie · wyprostowanie trzonowców · doprzednie przemieszczenie bez cofania zębów przednich"),
           ("Przestrzenie", "zamknięcie przestrzeni przy CAŁKOWITYM braku zakotwienia · zamykanie przestrzeni w klasie I · mechanika ślizgowa w klasie II"),
           ("Asymetrie", "asymetryczne przesunięcie dla korekty linii pośrodkowej · asymetryczna jednostronna klasa II · korekta skośnej płaszczyzny zgryzowej"),
           ("ZASADA MECHANICZNA", "Linia działania siły MUSI przebiegać przez oś długą miniimplantu. Momenty wokół głównej osi MI (ruch wkręcający/wykręcający) nie są dobrze tolerowane"),
           ("Źródło siły", "sprężynki NiTi działające z siłą 50–150 g jako łącznik między MI a przemieszczanymi zębami")],
    foot="OSTROŻNIE: nie uszkodź korzeni. Pacjenci z wieloletnimi brakami mogą mieć kość zbyt cienką do umieszczenia MI. Zaprojektuj aparat PRZED wprowadzeniem miniimplantu.")

# ═══════════════════════════════════════════════════ 7.8
add("chapter", accent="teal", num="7.8",
    title="Aparaty stałe grubołukowe",
    items=["Łuk W, Bi-Helix, Quad-Helix", "Łuk podniebienny Goshgariana", "Aparat Nance i Jones-Jig",
           "Lip-bumper", "Łuk językowy · łuk EK · utrzymywacze przestrzeni", "Rozsuwanie szwu podniebiennego"],
    foot="Nazwa od drutów ze stali nierdzewnej o przekroju okrągłym i średnicy 0,8–1,1 mm.")

add("figure", accent="teal", kicker="7.8.1 · 7.8.2 · 7.8.4",
    title="Cztery konstrukcje na jednym podniebieniu",
    svg="luki-podniebienne.svg",
    note="Łuk W opisał Ricketts — polecany szczególnie u pacjentów z rozszczepem szczęki do poszerzania PRZEDNIEJ części łuku. Z niego powstały Bi-Helix i Quad-Helix.")

add("list", accent="violet", kicker="7.8.2",
    title="Łuk Goshgariana — sześć rzeczy, które umie jeden drut",
    lead="Drut okrągły 0,9 mm, przebieg zgodny z wypukłością podniebienia, w linii pośrodkowej wygięcie w kształcie U OTWARTE DO TYŁU. Jeden z najczęściej używanych aparatów grubołukowych — przede wszystkim do zwiększenia stabilizacji trzonowców.",
    items=[("Poszerzenie łuku", "na wysokości pierwszych / drugich trzonowców"),
           ("Zwężenie łuku", "na tej samej wysokości — ta sama konstrukcja, odwrotna aktywacja"),
           ("Rotacja trzonowców", "pierwszych i/lub drugich"),
           ("Policzkowe torkowanie korzeni trzonowców", "→ tym samym WZMOCNIENIE ZAKOTWIENIA"),
           ("Tork jednostronny", "wywołuje ruch zęba przeciwstawnego w płaszczyźnie PIONOWEJ"),
           ("Rotacja jednostronna", "wywołuje ruch zęba przeciwstawnego w płaszczyźnie STRZAŁKOWEJ")],
    foot="Modyfikacja do zgryzu przewieszonego: dłuższe ramię powrotne zakończone TRZEMA pętelkami w kształcie trójkąta; ostatnie ramię odgięte pod kątem 60°. Ligatura przez pętle wprowadza ząb do łuku.")

add("figure", accent="green", kicker="7.8.6",
    title="Lip-bumper — trzy poziomy Greenfielda",
    svg="lipbumper-poziomy.svg",
    note="Przebieg standardowy (= poziom I): w odcinku przednim 1,5–2 mm od powierzchni wargowych i 3–6 mm poniżej brzegu siecznego; dalej ~3 mm (w późniejszych aktywacjach do 4 mm) od powierzchni policzkowych zębów bocznych.")

add("compare", accent="orange", kicker="7.8.7 · 7.8.4 · 7.8.9",
    title="Trzy sposoby na utrzymanie przestrzeni",
    cols=[("ŁUK JĘZYKOWY", "teal",
           ["drut 0,9 mm, na pierścieniach na dolnych szóstkach (czasem na drugich trzonowcach mlecznych)",
            "w segmencie bocznym 1,0–1,5 mm od szyjek — żeby nie zaburzać wyrzynania przedtrzonowców",
            "z przodu opiera się na guzkach zębowych stałych siekaczy",
            "GŁÓWNE WSKAZANIE: utrzymanie przestrzeni po utracie mlecznych trzonowców",
            "hamuje doprzedni ruch trzonowców i dotylny ruch zębów przednich",
            "PRZECIWWSKAZANIE w szczęce: kontakt dolnych siekaczy z łukiem na podniebiennej"]),
          ("PŁYTA NANCE", "orange",
           ["drut 0,9 mm + akrylowa płytka w kształcie MOTYLA na fałdach podniebiennych",
            "łuk biegnie 1,5–3,5 mm od zębów bocznych",
            "płytka NIE MOŻE kontaktować się z dziąsłem brzeżnym ani brodawką przysieczną",
            "wersja LUTOWANA jest polecana — większa sztywność",
            "wzmocnienie zakotwienia trzonowców w szczęce",
            "składowa aparatu JONES-JIG do dystalizacji (sprężyna NiTi otwarta, ślizg po łuku policzkowym)"]),
          ("STAŁY UTRZYMYWACZ PRZESTRZENI", "violet",
           ["aparat JEDNOSTRONNY: pierścień + pętla",
            "drut okrągły 0,8–0,9 mm; pętla otwarta lub zamknięta",
            "musi być szeroka policzkowo-językowo, by przedtrzonowiec mógł się wyrznąć BEZ zdejmowania aparatu",
            "biegnie 1,5 mm od wyrostka zębodołowego",
            "dogięta do wypukłości stycznej ściany zęba POWYŻEJ największego obwodu — inaczej obsunie się pod siłami żucia"])],
    foot="Bonus: ŁUK EK (wzorowany na łuku E Angle’a) — drut 1,1 mm, biegnie w przedsionku jak wewnętrzny łuk Headgeara; do ekspansji lub kompresji poprzecznej. Hasund (1975) wykonał go z drutu 0,9 mm z pętlami stop.")

add("figure", accent="orange", kicker="7.8.10",
    title="Rozsuwanie szwu podniebiennego — RPE vs SPE",
    svg="rpe-spe.svg",
    note="Ekspansja postępuje szybciej i w większym wymiarze w PRZEDNIEJ części podniebienia — z powodu innych szwów szczęki z tyłu (jarzmowo-szczękowy, skrzydłowo-podniebienny, podniebienno-szczękowy).")

add("table", accent="orange", kicker="7.8.10",
    title="Cztery aparaty do rozsuwania szwu — i czym się różnią",
    headers=["APARAT", "AUTOR", "KONSTRUKCJA / ŚRUBA"],
    rows=[["Derichsweilera", "Derichsweiler", "druciane uszka dolutowane do pierścieni, zatopione w płycie akrylowej obejmującej\npodniebienne powierzchnie wszystkich zębów POZA siecznymi.\nModyfikacja Karłowskiej (1969): rurki + sprężyny agrafkowe umożliwiają „odpinanie” płyty do higieny"],
          ["Haasa", "Haas", "drut 1,15 mm dolutowany podniebiennie; końce wchodzą w akrylowe skrzydełka ze śrubą.\nCzęści akrylowe ograniczone — nie kontaktują się z zębami ani pierścieniami"],
          ["Isaacsona", "Isaacson", "pierścienie połączone grubym drutem, do którego dolutowana jest śruba aktywowana\nsprężyną DOZUJĄCĄ SIŁĘ — tzw. MINNE EXPANDER"],
          ["Biedermanna", "Biedermann", "śruba HYRAX, zakres poszerzenia 7–15 mm; po dwa ramiona z drutu 1,5 mm z każdej strony,\ndolutowane do pierścieni; dodatkowo drut 0,7–0,9 mm łączący pierścienie podniebiennie"]],
    foot="Retencja po zakończonej ekspansji: 3–6 miesięcy z nieaktywnym aparatem w ustach (wg B. Ludwiga nawet do roku). Diastema zamyka się SAMOISTNIE dzięki ciągnięciu włókien dziąsłowych nadprzegrodowych. Efekt uboczny korzystny: poszerzenie nosowego odcinka dróg oddechowych, poprawa niedosłuchu przewodzeniowego, zmniejszenie migdałków, prostowanie przegrody (Kamińska, 2008).")

# ═══════════════════════════════════════════════════ 7.9
add("chapter", accent="ink", num="7.9",
    title="Aparaty stałe cienkołukowe",
    items=["Elementy mocujące — pierścienie, zaczepy, zamki, druty", "Materiały: SS · CrCo · TMA · NiTi",
           "Technika Edgewise i pięć faz leczenia", "Straight-wire · bioprogresywna · niskie tarcie",
           "Protokół montażu aparatu", "Technika językowa"],
    foot="Autorzy: Izabella Doniec-Zawidzka, Zygmunt Ziemba, Beata Rucińska-Grygiel.")

add("bignumber", accent="ink", kicker="NARODZINY APARATU WIELOPIERŚCIENIOWEGO",
    value="1906", label="Edward Angle rozwija system multiband",
    body="Angle skonstruował pionowy ŁUK TAŚMOWY (ribbon-arch), w którym po raz pierwszy zintegrowano zamki utrzymujące łuk. Drut złoto-platynowy 0,22 × 0,28\" leżał w POZIOMEJ szczelinie zamka. Tak powstał mechanizm krawędziowy — nazwany później EDGEWISE.",
    side=[("1906", "Angle — multiband, ribbon-arch"), ("1917", "Mershon — łuk językowy z przylutowanymi sprężynami"),
          ("1963", "Jarabak — pierwsze zamki z torkiem i angulacją"), ("1970", "Andrews — technika łuku prostego")])

add("split", accent="ink", kicker="7.9.1",
    title="Cztery grupy elementów techniki Edgewise",
    svg=None,
    lead="Głównymi elementami są druty CZWOROKĄTNE, elementy mocujące i tzw. elementy dodatkowe.",
    points=[("PIERŚCIENIE", "fabryczne obrączki ze stali chromoniklowej, grubość 0,1 mm, z dospawanym zaczepem. Najczęściej na pierwsze i drugie trzonowce. W szczęce zwykle rurki POTRÓJNE, w żuchwie PODWÓJNE"),
            ("ZACZEPY", "metalowe paski, haczyki, uszka mocowane od strony JĘZYKOWEJ"),
            ("ZAMKI — szczelina szeroka poprzecznie", "zamki EDGEWISE: 0,018\" lub 0,022\" szerokości, 0,028\" głębokości"),
            ("ZAMKI — szczelina wąska poprzecznie", "zamki BEGGA"),
            ("MATERIAŁY ZAMKÓW", "stal, tytan, tworzywa sztuczne, porcelana"),
            ("DRUTY — element czynny", "stal nierdzewna, chromokobaltowa, β-tytan, NiTi. Dostarczane jako pręty, rolki lub wstępnie uformowane łuki")],
    foot="Producenci oferują też łuki częściowe, sprężyny prostujące i torkujące, łuki utility oraz różne systemy pętli.")

add("figure", accent="teal", kicker="7.9.2",
    title="Stopy — właściwości i wskazania",
    svg="druty-stopy.svg",
    note="Moduł sprężystości: im większy, tym drut TRUDNIEJ się odkształca i tym WIĘKSZE są działające siły. Obróbka cieplna (260–460 °C, 0,5–0,75 min) likwiduje napięcia wewnętrzne i podnosi sprężystość — dotyczy stali chromokobaltowej.")

add("split", accent="violet", kicker="7.9.2 · NiTi",
    title="Dwa rodzaje NiTi — i dlaczego to nie to samo",
    svg=None,
    lead="Na rynku funkcjonują dwie zupełnie różne rodziny stopów niklowo-tytanowych. Różnią się KSZTAŁTEM krzywej siła–odkształcenie.",
    points=[("MARTENZYT — np. Nitinol", "zachowuje się jak stopy konwencjonalne: LINIOWA zmiana sprężystości, bardzo niski moduł sprężystości, duża podatność na ugięcie"),
            ("PSEUDOSUPERSPRĘŻYSTY — np. Sentaloy", "przy zginaniu siła rośnie do pewnego momentu, a potem POZOSTAJE STAŁA. Przy odginaniu nieco spada i znów jest stała — to jest pseudosprężystość"),
            ("Z pamięcią kształtu", "sprężystość zależna od temperatury — w temperaturze jamy ustnej łuk wraca do pierwotnego kształtu"),
            ("UWAGA techniczna", "NiTi nie da się lutować ani spawać; zagięcia tylko do 90°, potem drut pęka. Łuki NiTi zaginaj ZA rurkami — łatwo się wyślizgują i ranią tkanki miękkie")],
    foot="Koncepcja łuku idealnego: kształt narzucony przez naturę (elipsoidalny, paraboliczny, U, V) + wielkość + symetria + harmonia. Segmenty łuku: sieczny · kłowy · przedtrzonowcowy · trzonowcowy.")

add("figure", accent="violet", kicker="7.9.3 · 7.9.4",
    title="Elementy 1°, 2°, 3° — od zagięcia do zamka",
    svg="zamek-elementy.svg",
    note="Zaletą straight-wire jest znaczne skrócenie czasu leczenia i wizyt — nie wykonujesz ŻADNYCH zagięć na łuku. Niebezpieczeństwo: skuteczność wysoce sprężystych łuków czworokątnych zależy przede wszystkim od DOBREGO ZAKOTWIENIA.")

add("figure", accent="teal", kicker="7.9.3 · 7.9.7",
    title="Pięć faz leczenia aparatem stałym",
    svg="fazy-edgewise.svg",
    note="O zakończeniu celów leczniczych informuje ocena zmian w telerentgenogramie bocznym czaszki, zdjęcia pantomograficznego oraz indywidualna analiza funkcjonalna (prowadzenie sieczne, ruchy boczne żuchwy).")

add("flow", accent="orange", kicker="7.9.7 · PROTOKÓŁ",
    title="Od separacji do założonego łuku",
    steps=[("1. SEPARACJA", "min. 24 h", "gumki separacyjne zakładane specjalnymi kleszczami (połowa poniżej punktu stycznego) · drut mosiężny 0,6 mm, ok. 2 cm, zgięty w półkole · gotowe sprężyny separacyjne NiTi. NIE zaleca się lateksowych pasków — traumatyzują brodawkę."),
           ("2. DOBÓR I OSADZENIE PIERŚCIENI", "na modelach + w ustach", "pierścień ma ŚCIŚLE przylegać — unikasz nadmiaru cementu. Konturowanie i zakładanie: dźwignia Mershona. Cementy: glasjonomerowe (Ketac-Cem), fosforanowe z fluorem, polikarboksylowe."),
           ("3. KLEJENIE ZAMKÓW", "bezpośrednio lub pośrednio", "wytrawienie kwasem fosforowym → wypłukanie → osuszenie. Dobrze wytrawione szkliwo jest KREDOWOBIAŁE. Mało materiału — nie może wydostawać się spod podstawy zamka."),
           ("4. FAZA NIWELIZACJI", "2–4 miesiące", "łuki o dużej sprężystości, ligatury gumowe lub druciane. Comiesięczne wizyty — łuk się zdejmuje, pacjent dokładnie czyści zęby, potem NOWE ligatury.")],
    foot="POZYCJONOWANIE ZAMKÓW indywidualizujesz: w zgryzie OTWARTYM klejisz bliżej brzegu DZIĄSŁOWEGO, w pogłębionym nagryzie — bliżej brzegu SIECZNEGO.")

add("compare", accent="green", kicker="7.9.7",
    title="Klejenie bezpośrednie vs pośrednie",
    cols=[("BEZPOŚREDNIE", "teal",
           ["zamek przykładany pęsetą wprost na ząb",
            "kleje chemo- lub światłoutwardzalne",
            "pozycja wg odległości od brzegu siecznego, osi długiej zęba i rodzaju wady",
            "pomocne narzędzie: bracket pozycjoner",
            "szybkie, ale precyzja zależy wprost od ręki lekarza"]),
          ("POŚREDNIE", "violet",
           ["zamki pozycjonowane na modelu gipsowym, przenoszone SZYNAMI TRANSFEROWYMI",
            "dziś zwykle podwójna szyna termoformowalna: miękka warstwa wewnętrzna + twarda zewnętrzna",
            "ZALETA: dokładne umiejscowienie zamka → mniej dogięć kompensacyjnych, krótsze wizyty, krótsza faza aktywna",
            "badania nie wykazały jednoznacznych różnic w dokładności ani sile wiązania — ale MNIEJ BŁĘDÓW obserwowano przy metodzie pośredniej",
            "nie jest „złotym standardem” — zbyt wiele zmiennych etapów do kontroli"])],
    foot="Wzmocnienie zakotwienia w fazie niwelizacji (szczególnie w przypadkach ekstrakcyjnych): mobilny łuk Goshgariana · przylutowany łuk podniebienny · Quad-Helix · płyta Nance · łuk językowy · miniimplanty.")

add("compare", accent="violet", kicker="7.9.4 · 7.9.5 · 7.9.6",
    title="Trzy filozofie po Edgewise",
    cols=[("STRAIGHT-WIRE", "teal",
           ["Andrews, 1970",
            "elementy 1°, 2° i 3° WBUDOWANE w zamki",
            "1°: różna grubość podstawy zamka",
            "2°: nachylenie szczeliny mezjodystalnie",
            "3°: nachylenie szczeliny (tork w slocie) lub całego zamka (tork w podstawie)",
            "zamki ekstrakcyjne z elementami antyrotacyjnymi",
            "RYZYKO: nieodpowiednie zakotwienie"]),
          ("BIOPROGRESYWNA (Ricketts)", "orange",
           ["lata 60., rozwinięta w 70. przez Benseka, Hilgero i Gugino",
            "light square progressive segmented technique",
            "planowanie od VTO — visual treatment objective na telerentgenogramie",
            "ŁUK UTILITY: 4 siekacze → omija kły i przedtrzonowce → rurka przydziąsłowa na trzonowcu",
            "drut: niebieski Elgiloy 0,016 × 0,016\"",
            "łuki sekcyjne z licznymi pętlami = małe siły ciągłe",
            "zakotwienie trzonowców w warstwie ZBITEJ kości"]),
          ("NISKIE TARCIE / SELF-LIGATING", "violet",
           ["SmartClip, H4, Damon, In-Ovation, Speed",
            "pasywna mechanika w fazie początkowej + superelastyczne łuki NiTi",
            "łuki bywają pokrywane jonami metali szlachetnych — jeszcze mniejsze tarcie w slocie",
            "system ewoluuje: pasywny → interaktywny → aktywny wraz ze wzrostem wymiaru łuku",
            "OGRANICZENIE: nie sprawdza się tam, gdzie potrzebna jest precyzyjna kontrola nachyleń, torku lub pełna kontrola 3D",
            "SLIDE — próba połączenia zalet obu podejść"])])

add("split", accent="gold", kicker="7.9.9",
    title="Technika językowa — estetyka za cenę biomechaniki",
    svg=None,
    lead="Kurz (Beverly Hills, 1973) zaczął modyfikować wargowe zamki Edgewise dla powierzchni językowych. 1979: prototyp Ormco; w tym samym roku Fujita w Japonii opisuje ŁUK GRZYBOWATY (mushroom arch), stosowany do dziś.",
    points=[("ZALETY", "pełna niewidoczność · brak białych plam odwapnienia na powierzchniach wargowych · brak widocznych przerostów dziąsła · szybkie spłycenie nagryzu w zgryzach głębokich · redukcja bruksizmu · lepsza współpraca"),
            ("ODMIENNOŚĆ BIOMECHANIKI", "Językowy punkt przyłożenia siły pionowej leży BLIŻEJ osi przez CR — korzystnie przy intruzji zębów przednich, bo nie ma niepożądanego dowargowego torku koron"),
            ("PROBLEM", "Przy retrakcji z intruzją wypadkowa NIE przechodzi przez CR → dojęzykowe przechylenie koron. Rozwiązanie: retrakcja „en masse” + większy dojęzykowy tork korzeni"),
            ("KONSEKWENCJA", "Zaleca się objęcie aparatem także DRUGICH trzonowców — utrzymuje kształt łuku, redukuje interferencje i wzmacnia zakotwienie"),
            ("OGRANICZENIA", "Wysokość powierzchni podniebiennej mniejsza o ~30% → zamki blisko dziąsła (pożądane min. 1,5 mm) · trudne dogięcia in-out · gorsze oświetlenie i pozycja lekarza · droższe · przejściowe trudności w mówieniu"),
            ("PRZECIWWSKAZANIA", "dysfunkcje SSŻ · rozległe braki · duży kąt międzyszczękowy · krótkie korony kliniczne · krytyczne warunki zakotwienia · nasilona klasa II · zła higiena lub zaostrzona choroba przyzębia")],
    foot="Zamki: Ormco VII generacji (slot 0,018\" lub 0,022\", powierzchnie nagryzowe w zamkach przednich górnych) · STb Scuzzo-Takemoto (mniejsze, bez powierzchni nagryzowych) · Incognito (odlewane ze stopu złota indywidualnie).")

add("table", accent="gold", kicker="7.9.9 · TABELA 7.2",
    title="Tork i angulacja: aparat językowy vs wargowy",
    headers=["ZĄB", "JĘZYKOWY (Kurz)\ntork", "angulacja", "WARGOWY (Roth diamond)\ntork", "angulacja"],
    rows=[["SZCZĘKA — siekacz przyśrodkowy", "+68", "+5", "+14", "+5"],
          ["siekacz boczny", "+58", "+9", "+7", "+8"],
          ["kieł", "+55", "+12", "0", "+10"],
          ["ząb przedtrzonowy", "+17", "0", "−7", "0"],
          ["ząb trzonowy", "+8", "0", "−10", "0"],
          ["ŻUCHWA — ząb sieczny", "+46", "0", "−1", "0"],
          ["kieł", "+40", "+9", "−11", "+6"],
          ["pierwszy przedtrzonowy", "+9", "0", "−17", "0"],
          ["drugi przedtrzonowy", "+4", "0", "−22", "0"],
          ["ząb trzonowy", "−8", "0", "−27", "0"]],
    foot="Tork (+): im większa wartość, tym bardziej DOJĘZYKOWO położony korzeń. Tork (−): im większa wartość, tym bardziej DOPOLICZKOWO. Angulacja (+): korzeń bardziej DYSTALNIE; (−): bardziej MEZJALNIE.")

# ═══════════════════════════════════════════════════ 7.10
add("chapter", accent="orange", num="7.10",
    title="Inne aparaty",
    items=["Headgear — wyciąg zewnątrzustny", "Maska twarzowa Delaire’a (reverse Headgear)",
           "Płytki termoformowalne", "Systemy szyn: Invisalign, Clear Aligner, AccuSmile"],
    foot="Autorzy: Hanna Bielawska-Victorini, Zygmunt Ziemba, Irena Karłowska, Joanna Janiszewska-Olszowska.")

add("figure", accent="orange", kicker="7.10.1",
    title="Headgear — trzy ciągi, trzy skutki",
    svg="headgear-ciagi.svg",
    note="Budowa: łuk wewnętrzny 1,15 mm biegnący 3–4 mm od powierzchni wargowych (z przodu o 1–2 mm więcej) + łuk zewnętrzny 1,5 mm, lutowany lub punktowany laserowo w linii pośrodkowej. Przy swobodnych wargach wyciąg ma leżeć DOKŁADNIE w środku szpary ustnej.")

add("split", accent="violet", kicker="7.10.2",
    title="Maska twarzowa — Headgear na odwrót",
    svg=None,
    lead="Zaprojektowana przez Delaire’a. Podpórka bródkowa + nakładka czołowa połączone pionową drucianą ramką, w której na wysokości szpary ust biegnie pozioma poprzeczka do zaczepiania wyciągów elastycznych.",
    points=[("CEL", "sterowany DOPRZEDNI wzrost szczęki — niedorozwój szczęki, przodozgryzy rzekome, rozszczepy, tendencja do III klasy"),
            ("NAJLEPSZY MOMENT", "wczesne uzębienie mieszane"),
            ("SIŁY", "do 400 g na stronę przy działaniu tylko na zęby · do 800 g na stronę przy naciągu rozłożonym na całą szczękę"),
            ("CZAS", "jak najdłużej — nawet 12–14 h/dobę"),
            ("ZACZEPIA SIĘ DO", "płyty aktywnej górnej · Quad-Helix · aparatu do rozszerzania szwu podniebiennego · aparatu stałego"),
            ("MODYFIKACJE", "PETIT — wodzidło w podpórce bródkowej: lepsze dopasowanie, dynamiczny ruch żuchwy, zmiana kąta przyłożenia siły. GRUMMONS — maska SUBORBITALNA: podpórka na łukach jarzmowych zamiast na bródce")],
    foot="UWAGA: oparcie na bródce działa jak proca bródkowa — hamuje doprzedni wzrost żuchwy, a zbyt duża i zbyt długo działająca siła jest TRAUMATYCZNA dla stawów skroniowo-żuchwowych.")

add("list", accent="teal", kicker="7.10.3",
    title="Płytki termoformowalne — trzy nazwiska i trzy warunki",
    lead="Dann Schwartz (Raintree Essix, 1993–1994) — pierwszy termoformowalny plastik. Jack Sheridan — całościowa metoda wykonania i leczenia. Keith Hillard (2000) — kleszcze do aktywacji bez wymiany aparatu.",
    items=[("ZALETY wg Sheridana", "praktycznie niewidoczne · małe · tanie · wytrzymałe · nie przeszkadzają w mowie i funkcjach · trzymają się BEZ klamer"),
           ("TRZY WARUNKI LECZENIA", "MIEJSCE · SIŁA · CZAS. Miejsce uzyskujesz m.in. strippingiem"),
           ("Jak wywołać ruch — metoda 1", "wycięcie OKIENKA w tworzywie + dołek 1 mm w modelu w miejscu wymaganego nacisku"),
           ("Jak wywołać ruch — metoda 2", "przyklejenie do zęba 1 mm warstwy kompozytu, która spycha ząb we właściwe miejsce"),
           ("Jak wywołać ruch — metoda 3", "kleszcze Hillarda: rozgrzane czubki formują małe fałdki bez wymiany aparatu"),
           ("TECHNIKA", "wyciski masami SILIKONOWYMI (alginat trzeba odlewać natychmiast) · model obcięty 5 mm pod brzegiem dziąsła, nie wyższy niż 2 cm, bez podcięć · termoformowanie ciśnieniowe (Biostar, Ministar) lub próżniowe")],
    foot="Czas noszenia jednego aparatu: do 6 miesięcy. Retainer Sheridana po zdjęciu aparatu stałego: całą dobę, po 2–3 dniach 8 h — najlepiej w nocy.")

add("compare", accent="green", kicker="7.10.3.1",
    title="Systemy szyn — i gdzie leży ich granica",
    lead="Kesling zastosował stopniową zmianę pozycji zębów termoplastycznymi pozycjonerami już w 1964 roku. W 1997 Align Technology połączyła tę metodę z technologiami cyfrowymi.",
    cols=[("JAK TO DZIAŁA", "teal",
           ["zęby przesunięte na modelu o ok. 0,2 mm",
            "cienka szyna 0,4–1,0 mm daje się założyć i wywiera siły ortodontyczne",
            "kolejna szyna = kolejna zmiana pozycji",
            "PACJENT MUSI NOSIĆ ok. 22 h/dobę — zdejmować tylko do posiłków i mycia zębów"]),
          ("SYSTEMY", "violet",
           ["INVISALIGN — skan 3D, przestawianie cyfrowe, projektowanie zaczepów, stereolitografia; nakładki na CAŁY przebieg leczenia od razu",
            "CLEAR ALIGNER — pomiary i przestawianie na modelach GIPSOWYCH; po wyczerpaniu zakresu nowe wyciski",
            "ACCUSMILE — skan 3D wycisku lub skan wewnątrzustny, powtarzany przy każdej szynie",
            "FANTASMINO (Włochy) — PCV + sprężyny z β-tytanu lub drutu australijskiego, łuk wargowy, haczyki"]),
          ("GRANICE METODY", "red",
           ["EKSTRUZJĘ, INTRUZJĘ i ROTACJĘ niezwykle trudno uzyskać bez zaczepów kompozytowych",
            "nawet z zaczepami bardzo trudno o przesunięcie OSIOWE (równoległe)",
            "korekta przebiegu osi długiej KORZENIA — niemal niemożliwa",
            "zaczepy Invisalign: elipsoidalne, czworokątne lub skośnie ścięte — projektowane wg szerokości, osi i kształtu zęba"])],
    foot="Plan leczenia — z uwzględnieniem etiologii, wieku, potencjału wzrostowego, stanu zębów i przyzębia oraz budowy twarzoczaszki — jest ZAWSZE rolą lekarza, nie technika i nie oprogramowania.")

# ═══════════════════════════════════════════════════ 7.11
add("chapter", accent="red", num="7.11",
    title="Retencja wyników leczenia",
    items=["Skala problemu", "Czas trwania retencji", "Dwanaście kryteriów rozpoczęcia",
           "Czynniki zapobiegające nawrotowi", "Aparaty retencyjne"],
    foot="Autorka: Beata Rucińska-Grygiel. „Ostatnia faza postępowania — i ta, która sprawia najwięcej problemów klinicznych”.")

add("bignumber", accent="red", kicker="UNIWERSYTET IM. WASZYNGTONA W SEATTLE",
    value="30%", label="tylko tyle pacjentów miało zadowalające ustawienie zębów",
    body="Badano osoby leczone w ciągu 35 lat przez asystentów Departamentu Ortodoncji, ocenione 10 LAT po zakończeniu fazy retencyjnej. W pozostałych przypadkach doszło do nawrotów o różnym stopniu nasilenia.",
    side=[("20–24 tyg.", "porządkuje się kolagen włókien więzadeł zębodołowych"),
          ("do 12 mies.", "włókna ELASTYCZNE mogą pozostawać niestabilne"),
          ("≥ 1/2 leczenia", "minimalny czas retencji"),
          ("1–2 lata", "typowy zalecany okres retencji")])

add("list", accent="red", kicker="7.11 · CHECKLISTA",
    title="Dwanaście kryteriów, które muszą być spełnione PRZED retencją",
    lead="Jeśli któregoś brakuje — nie zaczynasz retencji, tylko wracasz do leczenia aktywnego. Ta lista bywa pytana wprost.",
    numbered=["I klasa kłowa",
              "uzyskanie triad czynnościowych",
              "prawidłowy overbite i overjet",
              "zachowana INDYWIDUALNA szerokość międzykłowa",
              "kąt międzysieczny bliski normy",
              "właściwy tork i angulacja",
              "prawidłowe zachodzenie zębów bocznych górnych na dolne",
              "wypoziomowany łuk szczęki i żuchwy — właściwa korekta krzywej Spee",
              "prawidłowe kontakty styczne: zamknięte wszystkie luki, skorygowane obroty",
              "zachowana równoległość korzeni zębów",
              "zgodność relacji centralnej ze zwarciem centralnym",
              "prawidłowy okluzjogram"],
    foot="Liczby do zapamiętania: szerokość międzykłowa w żuchwie po 11.–13. r.ż. jest STAŁA i wynosi średnio 24–26 mm. Docelowy kąt międzysieczny: 140°.")

add("trap", accent="red", kicker="PUŁAPKA NR 4",
    title="Trzy najczęstsze przyczyny nawrotu — i jak ich uniknąć",
    body="Nawrót nie bierze się znikąd. Trzy mechanizmy odpowiadają za większość niepowodzeń, a wszystkie trzy da się przewidzieć na etapie PLANOWANIA.",
    items=[("EKSPANSJA SZEROKOŚCI MIĘDZYKŁOWEJ", "Jej powiększenie podczas leczenia powoduje nawrót po zakończeniu retencji. Zamiast nadmiernej ekspansji łuku zaplanuj EKSTRAKCJE albo stripping. Odległość międzykłowa i tak zmniejsza się w kolejnych dekadach życia."),
           ("NIEDOKOREGOWANA ROTACJA", "Nawet minimalne niedokorygowanie obrotu z załamaniem punktu kontaktu szybko powoduje nawrót — zwłaszcza w dolnych siekaczach. Derotacja rozciąga włókna przyzębia, które ciągną ząb z powrotem. U dorosłych nie licz na pełną reorganizację włókien → RETENCJA STAŁA. Metoda wspomagająca: fiberotomia włókien okrężnych ozębnej (CSF) wg Edwardsa."),
           ("NIEWYELIMINOWANA DYSFUNKCJA", "Zgryz otwarty z dysfunkcji języka leczysz dopóty, dopóki nie wyeliminujesz nawyku. Nawrót nawyku = nawrót zgryzu otwartego. Przy zgryzie otwartym i protruzji dwuszczękowej rozważ rozmiary języka.")],
    foot="Zachrisson: wykonuj plan leczenia w 11/10 albo 12/10 — NIGDY nie pozwalaj sobie na wykonanie go tylko w 9/10.")

add("list", accent="teal", kicker="7.11.1",
    title="Aparaty retencyjne — od Hawleya do FSWR",
    items=[("Aparaty czynnościowe", "użytkowane jako BIERNE, bez dalszej aktywacji; stopniowo zmniejszasz liczbę godzin na dobę"),
           ("PŁYTA HAWLEYA", "minimalna liczba klamer (by umożliwić adaptację czynnościową) · łuk wargowy o kształcie łuku IDEALNEGO z twardego drutu 0,8 mm z zapasowymi pętlami U · łuk NIE jest wpuszczany w akryl, tylko LUTOWANY do klamer Adamsa"),
           ("PŁYTY RETENCYJNE SCHWARZA", "łuk wargowy WPUSZCZONY w płytę za kłami lub siekaczami bocznymi; oddawane pacjentowi NATYCHMIAST po zdjęciu aparatu stałego. Jeśli po przerwie aparat wchodzi ciasno — zwiększ liczbę godzin"),
           ("POZYCJONER", "dwuszczękowy, silikonowy, obejmuje oba łuki od strony językowej i wargowej wraz z częścią wyrostka. Pozwala na ostateczną korektę DO 2 mm. Chętnie stosowany w retencji zgryzu otwartego"),
           ("RETAINER FSWR — najpopularniejszy", "flexible spiral wire retainer: drut pleciony z 3–8 drutów. Klejony do KAŻDEGO zęba osobno, kompozyt NIE pokrywa drutu w przestrzeniach międzyzębowych (zostawiasz fizjologiczną ruchomość). W łuku dolnym ~2 mm poniżej brzegu siecznego; w górnym POZA zwarciem; w obu unikaj kontaktu z dziąsłem brzeżnym"),
           ("Szyny termoformowalne i uzupełnienia protetyczne", "szyna = retainer ruchomy, estetyczny. Uzupełnienia stałe lub ruchome mogą PRZEJĄĆ funkcję aparatu retencyjnego")],
    foot="Retainery 3–3 i 4–4 stosuje się w przednim odcinku obu łuków. Wskazania szczególne: po leczeniu diastemy, u dorosłych z zanikami przyzębia — tam nawet retencja PERMANENTNA.")

# ═══════════════════════════════════════════════════ ZAMKNIĘCIE
add("quiz", accent="orange", kicker="SPRAWDŹ SIĘ · 3",
    question="Planujesz translację górnego siekacza przyśrodkowego. Który układ mechaniczny jest prawidłowy?",
    options=[("A", "Stosunek M/F = 0:1, siła 20–30 g, kontakt jednopunktowy"),
             ("B", "Stosunek M/F = 4:1, siła 100–150 g, kontakt jednopunktowy"),
             ("C", "Stosunek M/F = 10:1, siła 40–50 g, kontakt dwupunktowy"),
             ("D", "Stosunek M/F = 12:1, siła 15–25 g, kontakt dwupunktowy"),
             ("E", "Stosunek M/F = 7:1, siła 50–75 g, kontakt jednopunktowy")])

add("answer", accent="orange", correct="C",
    title="Odpowiedź: C",
    explanation="Translacja wymaga M/F = 10:1. Siekacz przyśrodkowy to „mały ząb”, więc optymalna siła translacji wynosi 40–50 g. Prowadzenie równoległe wymaga dodatkowego momentu prostującego, a ten można uzyskać wyłącznie przez kontakt DWUPUNKTOWY — praktycznie: drut czworokątny w slocie zamka.",
    distractors=[("A", "M/F = 0:1 to nachylenie NIEKONTROLOWANE — dokładnie ten efekt uboczny, którego chcesz uniknąć."),
                 ("B", "M/F = 4:1 daje nachylenie kontrolowane (centrum rotacji przy wierzchołku), a 100–150 g to siła dla translacji DUŻYCH zębów."),
                 ("D", "M/F ≥ 12:1 to tork — ruch samego korzenia. 15–25 g to siła intruzyjna."),
                 ("E", "M/F = 7:1 mieści się jeszcze w przedziale nachylenia kontrolowanego (4–7:1), a nie translacji.")])

add("takehome", accent="teal", kicker="NA KONIEC",
    title="Pięć rzeczy, z którymi wychodzisz z tego rozdziału",
    points=[("Trzy pytania zamiast trzydziestu nazwisk",
             "Skąd siła? O co się opiera? Co przesuwa — koronę, korzeń czy podstawę kostną? Każdy aparat z tego rozdziału da się opisać tą trójką."),
            ("M/F to jedna liczba, która rządzi wszystkim",
             "0:1 przechylenie niekontrolowane · 4–7:1 kontrolowane · 10:1 translacja · ≥12:1 tork. Zapamiętasz to raz i będzie działać przez całe studia."),
            ("Mocniej ≠ szybciej",
             "Siła powyżej IV stopnia Schwarza daje martwicę ozębnej po 2 godzinach i przez 1–2 tygodnie ZEROWY ruch zęba. Pracujesz wyłącznie na II i III stopniu, 15–50 g/cm²."),
            ("Zgryz konstrukcyjny to nie formalność",
             "Odwrotna proporcja Andresena: im większe wysunięcie, tym niższy zgryz. Przekroczysz tolerancję mięśniową — dziecko wypluje aparat przez sen i nie dowiesz się dlaczego."),
            ("Retencję planujesz na etapie DIAGNOZY",
             "Nie po zdjęciu aparatu. 30% stabilnych wyników po 10 latach w Seattle to nie ciekawostka, tylko argument, żeby nie rozpychać łuku ponad indywidualną szerokość międzykłową.")],
    foot="Materiał opracowany na podstawie rozdziału 7 „Aparaty profilaktyczne i lecznicze”. Wszystkie liczby, nazwiska i daty pochodzą ze źródła.")


if __name__ == "__main__":
    out = os.path.join(os.path.dirname(__file__), "..", "storyboard.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"slides": S}, f, ensure_ascii=False, indent=1)
    from collections import Counter
    c = Counter(x["type"] for x in S)
    print(f"Slajdów: {len(S)}")
    for k, v in c.most_common():
        print(f"  {k:12s} {v}")
