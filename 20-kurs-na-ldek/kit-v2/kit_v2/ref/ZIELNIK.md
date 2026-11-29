# Zielnik zenit.stomatologia · 42 tablice

Wersja 2.0 · 13 listopada 2026. Zastępuje zielnik 1.0 (10 roślin). Każda tablica to wektorowa rekonstrukcja ryciny z atlasu F. E. Köhlera „Medizinal-Pflanzen” (1887–1898, domena publiczna), narysowana od nowa linią i szrafurą, bez napisów, numerów i ramek. Audyt tablic z 12.11.2026: 39 zgodnych z listą gatunków, 3 to gatunek pokrewny (oznaczone w tabeli).

## Pliki

| Folder | Co w środku | Kiedy używać |
|---|---|---|
| `svg/` | 42 tablice, pełny detal, `fill="currentColor"`, tylko `viewBox` | aplikacje i strona: kolor nadaje CSS (`color: var(--zenit-mech)`); druk i PDF z własnym kolorem |
| `svg-48px/` | te same tablice uproszczone do małych rozmiarów (ikony 24–96 px) | ikona pustego stanu, lista, kafel, favicon zestawu |
| `svg-mech/`, `svg-krem/`, `svg-zielen/` | kolor wpisany w plik: mech `#5E7F6A`, krem `#EFE4C6`, zieleń `#2F5A33` | Canva, Word, PowerPoint, drukarnia, wszędzie tam, gdzie nie ma CSS |
| `przeglad.png` | wszystkie tablice z nazwami na jednej planszy | szybki wybór rośliny |
| `mapa.json` | slug, nazwy, status, proporcje każdej tablicy | skrypty, generatory |

Nazwa pliku to polska nazwa rodzajowa (`szalwia.svg`, `krasnodrzew.svg`). Gdy roślina ma dwie tablice, nazwa ma przyrostek organu (`granatowiec-kwiaty.svg`, `granatowiec-owoc.svg`, `kakaowiec-lisc.svg`, `kokos-palma.svg`). Pliki mają 50–250 kB; w aplikacji ładuj je leniwie i tylko tam, gdzie rycina jest widoczna.

## Zasady użycia (z księgi znaku, strona 17)

- Jeden kolor na rycinę: mech na jasnym tle, krem na butelce i zieleni. Zieleń tylko w druku jednobarwnym.
- Jedna roślina na nośnik. Dwie tablice tej samej rośliny mogą stać obok siebie (granatowiec, kakaowiec, kokos).
- Nie kolorujemy, nie dodajemy cieni ani konturów, nie kadrujemy więcej niż o jedną trzecią, nie łączymy z fotografią na jednej płaszczyźnie.
- W aplikacjach rycina pojawia się tylko w pustych stanach, na ekranie logowania i na stronie „O Crux” (rycina wydania). Nigdy w wykresach, tabelach ani obok liczb.
- Rycina nigdy nie jest logo ani jego częścią. Nie wchodzi w pole ochronne znaku.
- Nazwa rośliny w tekście: polska, a łacińska kursywą przy pierwszym wystąpieniu. Roślina „pokrewna” nie jest podpisywana nazwą gatunku z listy.

## Role stałe

| Rola | Roślina | Dlaczego |
|---|---|---|
| Kolornik Z1 · przegląd i plan leczenia | szałwia | płukanka pierwszej potrzeby, najmniejsza ingerencja |
| Kolornik Z2 · higienizacja | mięta | smak i świeżość past i płynów |
| Kolornik Z3 · wypełnienia | goździkowiec | eugenol w cementach i opatrunkach |
| Kolornik Z4 · leczenie kanałowe | eukaliptus | eukaliptol rozpuszcza gutaperkę przy powtórnym leczeniu |
| Kolornik Z5 · korony i licówki | mirra | nalewka na dziąsła, zabezpieczenie po szlifowaniu |
| Kolornik Z+ · ortodoncja nakładkowa | rumianek | łagodzi podrażnienia błony śluzowej |
| Wydanie Crux 1.0 | krasnodrzew | pierwsze znieczulenie miejscowe w stomatologii (1884); pierwszy krok sieci |
| Wydanie Crux 1.1 | ratania | korzeń w preparatach na dziąsła; kartoteka i terminarz to korzenie systemu |
| Wydanie Crux 2.0 | pięciornik | kłącze ściągające, polska tradycja (Tormentiol); plany leczenia i finanse |
| Wydanie Crux 2.1 | cynamonowiec | aromat, który czuć od progu; pulpity, recall i odprawa poranna |
| Wydanie Crux 3.0 | dąb | garbniki utrwalają; dokumentacja medyczna ma przetrwać 20 lat |
| Wydanie Crux 4.0 | gutaperkowiec | gutaperka widać na każdym zdjęciu RTG; obrazowanie |
| Wydanie Crux 5.0 | brzoza | gatunek pionierski, pierwszy zasiedla nowy teren; gabinety 03 i 04 |
| Logowanie i rezerwacja online | szałwia | jedyne miejsce w Crux z dużą ryciną |

Rośliny kolornika nie dostają wydań Crux. Pozostałe 25 tablic jest wolnych: na nośniki druku, social media, pustych stanów i kolejnych wydań.

## Katalog z zastosowaniem w stomatologii

Siła dowodów: **standard** (praktyka kliniczna lub mocne badania), **umiarkowane** (badania kliniczne o mieszanych wynikach), **badania** (in vitro albo pilotażowe), **historia** (znaczenie historyczne), **uwaga** (działanie niepożądane lub interakcja, o którą pytamy w wywiadzie).

| Plik | Roślina | Nazwa łacińska na tablicy | Związek aktywny i zastosowanie | Dowody |
|---|---|---|---|---|
| `sosna-zwyczajna` | Sosna zwyczajna | *Pinus sylvestris* | kalafonia (kolofonia): nośnik w lakierach fluorkowych, np. Duraphat; uczulenie na kalafonię to przeciwwskazanie do tych lakierów | standard |
| `sosna-czarna` | Sosna czarna | *Pinus nigra* subsp. *laricio* | druga tablica sosny; to samo zastosowanie co wyżej | standard |
| `pokrzyk` | Pokrzyk wilcza jagoda | *Atropa belladonna* | atropina, antagonista receptorów muskarynowych: zmniejsza wydzielanie śliny; dziś rzadko stosowana | historia |
| `arnika` | Arnika górska | *Arnica montana* | helenalina: obrzęki i krwiaki po zabiegach; doustnie toksyczna, silnie alergizuje; składnik Dentoseptu | badania · uwaga |
| `tatarak` | Tatarak zwyczajny | *Acorus calamus* | składnik mieszanek do płukania (Dentosept); β-azaron jest genotoksyczny | uwaga |
| `dab` | Dąb szypułkowy | *Quercus robur* | kora, garbniki: działa ściągająco i przeciwkrwotocznie przy krwawiących dziąsłach; składnik Dentoseptu | umiarkowane |
| `mak` | Mak lekarski | *Papaver somniferum* | kodeina i morfina: silniejsza analgezja po zabiegach, np. kodeina z paracetamolem | standard |
| `szalwia` | Szałwia lekarska | *Salvia officinalis* | tujon, cyneol, kamfora, kwas rozmarynowy, garbniki: działa antyseptycznie i ściągająco; płukanki przy zapaleniu dziąseł i gardła; składnik Dentoseptu | umiarkowane |
| `kozlek` | Kozłek lekarski | *Valeriana officinalis* | łagodna sedacja przed zabiegiem; dowody słabe | badania |
| `tymianek` | Tymianek pospolity | *Thymus vulgaris* | tymol: składnik Listerine i lakieru Cervitec Plus (1% chlorheksydyny + 1% tymolu) na próchnicę korzenia i przy aparatach ortodontycznych; składnik Ankaferd Blood Stopper | standard |
| `lawenda` | Lawenda wąskolistna | *Lavandula angustifolia* | linalol: aromaterapia w poczekalni zmniejsza lęk przed leczeniem (Kritsidima i in., 2010) | umiarkowane |
| `rumianek` | Rumianek pospolity | *Matricaria chamomilla* | α-bisabolol, chamazulen, apigenina: hamują COX/LOX; płukanki po zabiegach i przy zapaleniu dziąseł (Azulan, Parodontax ziołowy, Dentosept) | umiarkowane |
| `melisa` | Melisa lekarska | *Melissa officinalis* | łagodna sedacja przed zabiegiem; dowody słabe | badania |
| `mieta` | Mięta pieprzowa | *Mentha × piperita* | mentol pobudza receptor TRPM8 (uczucie chłodu): smak i łagodne działanie antyseptyczne w pastach i płukankach; składnik Dentoseptu | standard |
| `jaborandi` | Jaborandi | *Pilocarpus pinnatifolius* | pilokarpina, agonista receptora M3: leczenie kserostomii po radioterapii głowy i szyi oraz w zespole Sjögrena. **Tablica pokrewna:** lista mówi o *P. jaborandi*; obie rośliny noszą nazwę zwyczajową jaborandi | standard |
| `cynamonowiec-cassia` | Cynamonowiec wonny | *Cinnamomum cassia* | cynamaldehyd w gumach i pastach wywołuje kontaktowe zapalenie jamy ustnej i plazmocytarne zapalenie dziąseł | uwaga |
| `cynamonowiec` | Cynamonowiec cejloński | *Cinnamomum verum* | aromat w środkach do higieny jamy ustnej; to samo ostrzeżenie co wyżej | uwaga |
| `krasnodrzew` | Krasnodrzew pospolity | *Erythroxylum coca* | kokaina, pierwszy anestetyk miejscowy: w 1884 r. Halsted wykonał nią blokadę nerwu zębodołowego dolnego; od niej wyprowadzono chemię „-kain” | historia |
| `pieciornik` | Pięciornik kurze ziele | *Potentilla erecta* | kłącze (Tormentillae rhizoma) z dużą ilością garbników: działa ściągająco; polska tradycja (Tormentiol) | umiarkowane |
| `granatowiec-kwiaty` | Granatowiec właściwy, kwiaty | *Punica granatum* | punikalagina i kwas elagowy: zmniejszają ilość płytki i zapalenie dziąseł | umiarkowane |
| `granatowiec-owoc` | Granatowiec właściwy, owoc | *Punica granatum* | druga tablica granatowca | umiarkowane |
| `gozdzikowiec` | Goździkowiec korzenny | *Syzygium aromaticum* | eugenol: blokuje kanały Na⁺ i hamuje syntezę prostaglandyn, działa przeciwbólowo i kojąco na miazgę; w cemencie ZOE, Alvogylu na suchy zębodół i opatrunkach tymczasowych. Hamuje polimeryzację kompozytów (pod kompozyt nie zakłada się ZOE), jest cytotoksyczny przy kontakcie z miazgą i może uczulać | standard · uwaga |
| `papryka` | Papryka roczna | *Capsicum annuum* | kapsaicyna odczula receptor TRPV1: łagodzi zespół pieczenia jamy ustnej (BMS); płukanki i tabletki do ssania | umiarkowane |
| `lukrecja` | Lukrecja gładka | *Glycyrrhiza glabra* | glicyryzyna, licorycydyna, glabrydyna: działają przeciw *S. mutans* i *P. gingivalis*; enoksolon (kwas glicyretynowy) w płukankach na afty; składnik Ankaferd Blood Stopper. Przewlekle doustnie: rzekomy hiperaldosteronizm | umiarkowane · uwaga |
| `herbata` | Herbata chińska | *Camellia sinensis* | katechiny, zwłaszcza EGCG: hamują *S. mutans* i jego glukozylotransferazę oraz MMP (badany stabilizator warstwy hybrydowej w stomatologii adhezyjnej); herbata zawiera naturalnie fluor | umiarkowane · badania |
| `kajeput` | Kajeput | *Melaleuca leucadendron* | **Tablica pokrewna** drzewa herbacianego (*M. alternifolia*), którego terpinen-4-ol działa przeciwbakteryjnie i przeciwgrzybiczo na *Candida*; stosowany przy zapaleniu dziąseł i stomatopatii protetycznej | umiarkowane |
| `aloes` | Aloes sokotrzański | *Aloe socotrina* | **Tablica pokrewna** aloesu zwyczajnego (*A. barbadensis*): acemannan wspomaga gojenie, afty, liszaj płaski jamy ustnej; badany jako materiał do pokrycia miazgi | umiarkowane · badania |
| `kakaowiec-lisc` | Kakaowiec właściwy, liść | *Theobroma cacao* | teobromina w pastach, badana pod kątem remineralizacji | badania |
| `kakaowiec-owoc` | Kakaowiec właściwy, owoc | *Theobroma cacao* | druga tablica kakaowca | badania |
| `ratania` | Ratania | *Krameria lappacea* | garbniki korzenia: działa ściągająco; składnik ziołowego Parodontaxu | umiarkowane |
| `imbir` | Imbir lekarski | *Zingiber officinale* | zwiększa ryzyko krwawienia (reguła 4×G: miłorząb, czosnek, imbir, żeń-szeń); pytanie w wywiadzie przed zabiegiem chirurgicznym | uwaga |
| `kurkuma` | Ostryż długi (kurkuma) | *Curcuma longa* | kurkumina, inhibitor NF-κB: żele w periodontologii, włóknienie podśluzówkowe (OSMF), leukoplakia, fotouczulacz w terapii fotodynamicznej (aPDT) | umiarkowane · badania |
| `mirra` | Balsamowiec mirra | *Commiphora myrrha* | żywica: działa ściągająco i antyseptycznie; składnik ziołowego Parodontaxu | umiarkowane |
| `gutaperkowiec` | Gutaperkowiec | *Palaquium gutta* | gutaperka (trans-poliizopren): materiał do wypełniania kanałów; ćwiek to ok. 20% gutaperki i 60–75% tlenku cynku | standard |
| `papaja` | Melonowiec właściwy (papaja) | *Carica papaya* | papaina: żel Papacárie do chemomechanicznego usuwania próchnicy, rozkłada zdenaturowany kolagen zębiny i oszczędza zdrową tkankę; przydatny u dzieci | umiarkowane |
| `oczar` | Oczar wirginijski | *Hamamelis virginiana* | garbniki: działa ściągająco | badania |
| `eukaliptus` | Eukaliptus gałkowy | *Eucalyptus globulus* | eukaliptol (1,8-cyneol): składnik Listerine; olejek eukaliptusowy rozpuszcza gutaperkę przy powtórnym leczeniu kanałowym | standard |
| `sezam` | Sezam indyjski | *Sesamum indicum* | olej do „oil pulling”; bardzo słabe dowody, nie zastępuje szczoteczki | badania |
| `nagietek` | Nagietek lekarski | *Calendula officinalis* | saponiny triterpenowe i flawonoidy: wspomaga ziarninowanie i gojenie ran | umiarkowane |
| `brzoza` | Brzoza cukrowa | *Betula lenta* | ksylitol (z brzozy lub kukurydzy): niefermentowalny cukier alkoholowy, hamuje metabolizm *S. mutans*; profilaktyka próchnicy | standard · umiarkowane |
| `kokos-kwiatostan` | Palma kokosowa, kwiatostan | *Cocos nucifera* | olej kokosowy do „oil pulling”; bardzo słabe dowody | badania |
| `kokos-palma` | Palma kokosowa | *Cocos nucifera* | druga tablica kokosa | badania |

Schemat, który porządkuje całą tabelę: fenole i olejki eteryczne (eugenol, tymol, eukaliptol, mentol) działają antyseptycznie i przeciwbólowo; garbniki (dąb, pięciornik, ratania, oczar, szałwia) ściągają i tamują krwawienie; flawonoidy i polifenole (rumianek, kurkuma, herbata, granatowiec) gaszą stan zapalny; śluzy (aloes) osłaniają; alkaloidy (kokaina, pilokarpina, atropina, morfina) to klasyczna farmakologia; enzymy (papaina) trawią białka.

## Czego w zielniku nie ma

Z roboczej listy roślin stosowanych w stomatologii nie mają jeszcze tablicy: wierzba biała, lebiodka (oregano), żurawina, czosnek, jeżówka, babka lancetowata, ananas, Triphala (*Terminalia chebula*, *T. bellirica*, amla), noni, stewia, miswak, miodla indyjska (neem), sanguinaria kanadyjska, miłorząb, żeń-szeń, dziurawiec. Dopóki roślina nie ma tablicy w tym folderze, nie używamy jej w materiałach marki. Nową tablicę dodaje się w tym samym stylu (rekonstrukcja z Köhlera, `currentColor`, komplet wariantów) razem z wierszem w tej tabeli.

## Źródło i prawa

Atlas Köhlera jest w domenie publicznej (Wikimedia Commons, Biodiversity Heritage Library). Tablice w tym folderze są nowymi rysunkami wektorowymi wykonanymi na podstawie atlasu; przy użyciu do identyfikacji botanicznej potrzebna jest niezależna recenzja. Audyt tablica po tablicy z 12.11.2026 jest w folderze źródłowym `FINAL FINAL ryciny-botaniczne-po-audycie/`.
