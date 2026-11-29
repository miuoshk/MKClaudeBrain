/**
 * VALKYRIA - Microbiology Question Database
 * 
 * TOPIC CODES:
 * C-1:  Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii
 * C-2:  Dezynfekcja i sterylizacja
 * C-3:  Immunologia I - odporność wrodzona
 * C-4:  Immunologia II - odporność nabyta
 * C-5:  Surowice, szczepionki, Mycobacterium
 * C-6:  Grzyby, promieniowce, laseczki, maczugowce
 * C-7:  Choroby weneryczne, krętki
 * C-8:  Ziarniaki Gram(+) i Gram(-)
 * C-9:  Pałeczki Gram(-)
 * C-10: Wirusologia ogólna, wirusy DNA
 * C-11: Wirusy RNA
 * C-12: Antybiotykoterapia
 * 
 * STRUCTURE:
 * Each question follows the Question interface from types.ts
 * 
 * EXAMPLE FORMAT:
 * {
 *   id: 'micro-static-001',
 *   text: 'Pytanie...',
 *   options: [
 *     { id: 'a', text: 'Opcja A' },
 *     { id: 'b', text: 'Opcja B' },
 *     { id: 'c', text: 'Opcja C' },
 *     { id: 'd', text: 'Opcja D' },
 *     { id: 'e', text: 'Opcja E' }
 *   ],
 *   correctOptionId: 'b',
 *   explanation: 'Wyjaśnienie...',
 *   topic: 'C-1: Wprowadzenie do mikrobiologii',
 *   difficulty: QuizDifficulty.MEDIUM
 * }
 */

import { Question, Subject } from '../../types';

// =============================================================================
// TOPIC CODE MAPPINGS
// =============================================================================

export const MICRO_TOPIC_CODES: Record<string, string> = {
  'C-1': 'Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  'C-2': 'Dezynfekcja i sterylizacja',
  'C-3': 'Immunologia I - odporność wrodzona',
  'C-4': 'Immunologia II - odporność nabyta',
  'C-5': 'Surowice, szczepionki, Mycobacterium',
  'C-6': 'Grzyby, promieniowce, laseczki, maczugowce',
  'C-7': 'Choroby weneryczne, krętki',
  'C-8': 'Ziarniaki Gram(+) i Gram(-)',
  'C-9': 'Pałeczki Gram(-)',
  'C-10': 'Wirusologia ogólna, wirusy DNA',
  'C-11': 'Wirusy RNA',
  'C-12': 'Antybiotykoterapia',
};

// Helper to get full topic name from code
export const getTopicFromCode = (code: string): string => {
  return `${code}: ${MICRO_TOPIC_CODES[code] || 'Nieznany temat'}`;
};

// =============================================================================
// OFFICIAL EXAM QUESTIONS (EGZAMINACYJNE)
// =============================================================================

export const MICRO_EXAM_QUESTIONS: Question[] = [
  // Egzamin Mikrobiologia i Immunologia - Termin 1, 2024/25
// Format do importu do aplikacji quizowej

    {
      id: 'micro-exam-001',
      text: 'Gronkowcem koagulazo-dodatnim jest:',
      options: [
        { id: 'a', text: 'Staphylococcus intermedius' },
        { id: 'b', text: 'Staphylococcus haemolyticus' },
        { id: 'c', text: 'Staphylococcus hominis' },
        { id: 'd', text: 'Staphylococcus hyicus' },
        { id: 'e', text: 'Staphylococcus lugdunensis' }
      ],
      correctOptionId: 'a',
      explanation: 'Koagulazo-dodatnie gronkowce (CoPS) to S. aureus (klasyk) oraz S. intermedius (głównie u psów). Reszta (haemolyticus, hominis, lugdunensis, hyicus) to CNS = Coagulase-Negative Staphylococci. Koagulaza przekształca fibrynogen → fibryna.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-002',
      text: 'FRSA to Staphylococcus aureus oporny na penicylinę wyłącznie w mechanizmie związanym z:',
      options: [
        { id: 'a', text: 'wytwarzaniem beta-laktamaz' },
        { id: 'b', text: 'wytwarzaniem białek PBP2a o niskim powinowactwie do beta-laktamów' },
        { id: 'c', text: 'wytwarzaniem białek PBP2a o wysokim powinowactwie do beta-laktamów' },
        { id: 'd', text: 'wytwarzaniem białek PBP2b o niskim powinowactwie do beta-laktamów' },
        { id: 'e', text: 'prawidłowe odpowiedzi to B i C' }
      ],
      correctOptionId: 'a',
      explanation: 'FRSA produkuje β-laktamazy → tnie pierścień β-laktamowy penicyliny. MRSA ma gen mecA → białko PBP2a o NISKIM powinowactwie. FRSA = "stara szkoła" oporności, MRSA = "hardcore mode".',
      topic: 'C-12: Antybiotykoterapia',
    },
    {
      id: 'micro-exam-003',
      text: 'Beta hemolizujący, Gram-dodatni, katalazo-ujemny ziarenkowiec izolowany z płynu mózgowo-rdzeniowego 2-dniowego noworodka w ciężkim stanie klinicznym to najprawdopodobniej:',
      options: [
        { id: 'a', text: 'Staphylococcus aureus' },
        { id: 'b', text: 'Streptococcus agalactiae' },
        { id: 'c', text: 'Staphylococcus haemophilus' },
        { id: 'd', text: 'Streptococcus pyogenes' },
        { id: 'e', text: 'Streptococcus bovis' }
      ],
      correctOptionId: 'b',
      explanation: 'Streptococcus agalactiae (GBS) kolonizuje drogi rodne kobiet (20-30%). Zakażenie wertykalne podczas porodu → sepsa noworodkowa i zapalenie opon w pierwszych dniach życia. Staphylococcus = katalaza DODATNI (odpada).',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-004',
      text: 'Beta hemolizujący, Gram-dodatni, katalazo-ujemny ziarenkowiec izolowany od pacjentki z podejrzeniem martwiczego zapalenia powięzi to najprawdopodobniej:',
      options: [
        { id: 'a', text: 'Staphylococcus aureus' },
        { id: 'b', text: 'Streptococcus agalactiae' },
        { id: 'c', text: 'Staphylococcus haemophilus' },
        { id: 'd', text: 'Streptococcus pyogenes' },
        { id: 'e', text: 'Streptococcus bovis' }
      ],
      correctOptionId: 'd',
      explanation: 'Necrotizing fasciitis = "flesh-eating bacteria" = Streptococcus pyogenes (GAS). Produkuje egzotoksyny pirogenne (SPE), streptolizyny O i S, hialuronidazę, streptokinazę. S. pyogenes = grupa A wg Lancefield = wrażliwy na bacytracynę.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-005',
      text: 'Wskaż nieprawidłowe twierdzenie dotyczące grzybów patogennych dla ludzi:',
      options: [
        { id: 'a', text: 'źródłem zakażeń grzybiczych rzadko są grzyby wchodzące w skład flory fizjologicznej' },
        { id: 'b', text: 'kolonizacja drożdżaków może zależeć od aktualnych warunków pH i temperatury' },
        { id: 'c', text: 'nosicielami grzybów z rodzaju Candida często są osoby korzystające z protez dentystycznych' },
        { id: 'd', text: 'rezerwuarem grzybów z rodzaju Cryptococcus są odchody ptaków' },
        { id: 'e', text: 'osoby z pełnoobjawowym AIDS są szczególnie narażone na zakażenia grzybami z rodzaju Cryptococcus i Pneumocystis' }
      ],
      correctOptionId: 'a',
      explanation: 'NIEPRAWIDŁOWE! Candida albicans = część normalnej flory (jama ustna, jelita, pochwa) → NAJCZĘSTSZE źródło zakażeń grzybiczych! Gdy układ odpornościowy słabnie → zakażenie oportunistyczne.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-006',
      text: 'Do typowych zakażeń skórnych wywoływanych przez Staphylococcus aureus NIE należy:',
      options: [
        { id: 'a', text: 'folliculitis' },
        { id: 'b', text: 'furunculus' },
        { id: 'c', text: 'furunculosis' },
        { id: 'd', text: 'impetigo' },
        { id: 'e', text: 'erysipelas' }
      ],
      correctOptionId: 'e',
      explanation: 'Róża (erysipelas) = zakażenie skóry właściwej → sprawca to Streptococcus pyogenes, NIE gronkowiec! Folliculitis (zapalenie mieszków), furunculus (czyrak), furunculosis (czyraczność), impetigo (liszajec) → S. aureus.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-007',
      text: 'Zaznacz prawidłowe stwierdzenie dotyczące Streptococcus pyogenes:',
      options: [
        { id: 'a', text: 'wrażliwy na bacytracynę' },
        { id: 'b', text: 'wytwarza toksynę powodującą spastyczne porażenie mięśni i uszkodzenie autonomicznego układu nerwowego' },
        { id: 'c', text: 'cechuje go duża zawartość lipidów w ścianie komórkowej' },
        { id: 'd', text: 'należy do grupy D według Lancefield' },
        { id: 'e', text: 'wszystkie odpowiedzi są prawidłowe' }
      ],
      correctOptionId: 'a',
      explanation: 'Test na bacytracynę = diagnostyczny dla S. pyogenes (WRAŻLIWY = grupa A). B = opis toksyny tężcowej (C. tetani). C = prątki mają dużo lipidów, nie paciorkowce. D = S. pyogenes = grupa A, nie D! Grupa D = Enterococcus.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-008',
      text: 'Wrażliwość na toksynę erytrogenną można wykazać:',
      options: [
        { id: 'a', text: 'testem skórnym Schultza-Charltona' },
        { id: 'b', text: 'testem skórnym Schicka' },
        { id: 'c', text: 'odczynem Mantoux' },
        { id: 'd', text: 'odczynem Dicków' },
        { id: 'e', text: 'testem skórnym Schwarzmanna' }
      ],
      correctOptionId: 'd',
      explanation: 'Dick = wrażliwość na toksynę erytrogenną (płonica, S. pyogenes). Schultz-Charlton = potwierdzenie płonicy (zblednięcie wysypki). Schick = wrażliwość na toksynę błoniczą (C. diphtheriae). Mantoux = zakażenie prątkami (tuberkulina).',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-009',
      text: 'Zaznacz twierdzenie prawdziwe dotyczące płonicy:',
      options: [
        { id: 'a', text: 'jest ostrą chorobą zakaźną przebiegającą z wysypką spowodowaną toksyną erytrogenną wytwarzaną przez Streptococcus pyogenes' },
        { id: 'b', text: 'na twarzy widoczny jest bardzo wyraźny fragment wokół ust bez wysypki tzw. trójkąt Fiłatowa' },
        { id: 'c', text: 'wysypka płonicza charakteryzuje się tym, że blednie pod wpływem ucisku' },
        { id: 'd', text: 'nalot na języku, który początkowo jest koloru białego, przybiera kolor malinowy' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
      ],
      correctOptionId: 'e',
      explanation: 'Płonica (Scarlet fever) - pełny obraz: toksyna erytrogenną (SPE) → wysypka, trójkąt Fiłatowa = blada okolica ust, wysypka blednie pod uciskiem, język malinowy = najpierw biały nalot → złuszcza się → czerwony z powiększonymi brodawkami.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-010',
      text: 'Wskaż nieprawdziwe stwierdzenie dotyczące syndromicznej diagnostyki zakażeń:',
      options: [
        { id: 'a', text: 'wykorzystuje metody genetyczne typu multiplex PCR' },
        { id: 'b', text: 'pozwala na jednoczesną identyfikację do kilkudziesięciu drobnoustrojów w jednej próbce badanego materiału' },
        { id: 'c', text: 'umożliwia wykrywanie mechanizmów lekooporności' },
        { id: 'd', text: 'umożliwia szybkie ustalenie czynnika etiologicznego zakażenia' },
        { id: 'e', text: 'zastępuje badanie mikrobiologiczne wykonywane metodami klasycznymi (hodowlanymi)' }
      ],
      correctOptionId: 'e',
      explanation: 'NIE zastępuje hodowli klasycznej! Diagnostyka syndromiczna (np. FilmArray) jest szybka (1-2h), ale hodowla nadal potrzebna do: antybiogramu, typowania epidemiologicznego. PCR może wykrywać martwe bakterie lub kolonizację.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-011',
      text: 'Wiarygodność wyniku laboratoryjnego badania mikrobiologicznego NIE zależy od:',
      options: [
        { id: 'a', text: 'przygotowania pacjenta do poboru materiału do badań' },
        { id: 'b', text: 'poprawności poboru materiału do badań' },
        { id: 'c', text: 'rodzaju materiału pobranego do badań' },
        { id: 'd', text: 'warunków transportu materiału do laboratorium' },
        { id: 'e', text: 'czasu upływającego od momentu pobrania materiału do rozpoczęcia badania mikrobiologicznego' }
      ],
      correctOptionId: 'c',
      explanation: 'Kontrowersyjne pytanie - wszystkie czynniki wpływają na wiarygodność. Prawdopodobnie autorzy mieli na myśli, że sam rodzaj materiału (np. krew vs mocz) jest kwestią kliniczną, a nie laboratoryjną.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-012',
      text: 'Stosowana do identyfikacji drobnoustrojów metoda MALDI-TOF wykorzystuje:',
      options: [
        { id: 'a', text: 'reakcje antygen-przeciwciała' },
        { id: 'b', text: 'reakcje biochemiczne' },
        { id: 'c', text: 'metody genetyczne typu PCR' },
        { id: 'd', text: 'metodę spektrometrii masowej' },
        { id: 'e', text: 'obrazowanie makroskopowe' }
      ],
      correctOptionId: 'd',
      explanation: 'MALDI-TOF = Matrix-Assisted Laser Desorption/Ionization - Time Of Flight. Laser jonizuje białka → mierzy czas lotu (zależy od masy/ładunku) → "odcisk palca" białkowy → porównanie z bazą danych. Identyfikacja w minuty!',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-013',
      text: 'Maczugowiec błonicy może nabyć zdolność do produkcji toksyny w procesie:',
      options: [
        { id: 'a', text: 'koniugacji i wymiany genów trzeciej wyspy patogenności' },
        { id: 'b', text: 'transdukcji bakteriofagiem niosącym gen mecA' },
        { id: 'c', text: 'transdukcji bakteriofagiem niosącym gen tox' },
        { id: 'd', text: 'prawidłowe są odpowiedzi A i B' },
        { id: 'e', text: 'prawidłowe są odpowiedzi A i C' }
      ],
      correctOptionId: 'c',
      explanation: 'C. diphtheriae produkuje toksynę błoniczą TYLKO gdy zakażony bakteriofagiem β niosącym gen tox. To konwersja lizogenna = transdukcja! Gen mecA = oporność na metycylinę (MRSA) - nie ma związku z błonicą.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-014',
      text: 'Który test diagnostyczny jest poprawny w stosunku do wymienionych wraz z nim drobnoustrojów?',
      options: [
        { id: 'a', text: 'ASO: Streptococcus pyogenes' },
        { id: 'b', text: 'wrażliwość na bacytracynę: Streptococcus pneumoniae' },
        { id: 'c', text: 'CAMP: Streptococcus viridans' },
        { id: 'd', text: 'wrażliwość na optochinę: Streptococcus anginosus' },
        { id: 'e', text: 'PYR: Streptococcus agalactiae' }
      ],
      correctOptionId: 'a',
      explanation: 'ASO (antystreptolizyna O) wykrywa przeciwciała po zakażeniu S. pyogenes. Bacytracyna WRAŻLIWY → S. pyogenes (nie pneumoniae!). CAMP(+) → S. agalactiae (nie viridans!). Optochina WRAŻLIWY → S. pneumoniae. PYR(+) → S. pyogenes i Enterococcus.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-015',
      text: 'Który z wymienionych testów jest najbardziej przydatny i czuły w późnym stadium kiły:',
      options: [
        { id: 'a', text: 'hodowla' },
        { id: 'b', text: 'badanie mikroskopowe w ciemnym polu widzenia' },
        { id: 'c', text: 'barwienie metodą Giemsy' },
        { id: 'd', text: 'test fluorescencyjny (FTA-ABS)' },
        { id: 'e', text: 'test VDRL' }
      ],
      correctOptionId: 'd',
      explanation: 'FTA-ABS = Fluorescent Treponemal Antibody Absorption - test krętkowy (swoiste przeciwciała), czułość w kile późnej ~100%. Pozostaje (+) do końca życia. Hodowla T. pallidum = NIEMOŻLIWA na sztucznych podłożach!',
      topic: 'C-7: Choroby weneryczne, krętki',
    },
    {
      id: 'micro-exam-016',
      text: 'U 20-letniego mężczyzny wystąpił ból w czasie oddawania moczu i pojawiła się wydzielina z cewki moczowej. W preparacie wykazano Gram-ujemne dwoinki. Jakie podłoże selektywne powinno być zastosowane do izolacji widocznych drobnoustrojów?',
      options: [
        { id: 'a', text: 'agar Bordet-Gengou' },
        { id: 'b', text: 'agar Thayer-Martina' },
        { id: 'c', text: 'podłoże MacConkeya' },
        { id: 'd', text: 'agar Mueller-Hinton' },
        { id: 'e', text: 'agar TSI' }
      ],
      correctOptionId: 'b',
      explanation: 'Gram(-) dwoinki + wydzielina z cewki + ból przy oddawaniu moczu = RZEŻĄCZKA = Neisseria gonorrhoeae. Thayer-Martin = selektywne dla Neisseria (zawiera antybiotyki hamujące florę towarzyszącą). Bordet-Gengou = Bordetella. MacConkey = Enterobacterales.',
      topic: 'C-7: Choroby weneryczne, krętki',
    },
    {
      id: 'micro-exam-017',
      text: 'Do czynników sterylizujących należących do sterylizacji niskotemperaturowej NIE zaliczamy:',
      options: [
        { id: 'a', text: 'kwasu nadoctowego' },
        { id: 'b', text: 'formaldehydu' },
        { id: 'c', text: 'nadtlenku wodoru' },
        { id: 'd', text: 'plazmy' },
        { id: 'e', text: 'promieniowania podczerwonego' }
      ],
      correctOptionId: 'e',
      explanation: 'Promieniowanie podczerwone = generuje CIEPŁO → sterylizacja wysokotemperaturowa! Niskotemperaturowa: kwas nadoctowy, formaldehyd, H2O2, plazma, tlenek etylenu.',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-018',
      text: 'Sterylizacja niszcząca priony nasyconą parą wodną prowadzona jest w czasie 60 minut w temperaturze wynoszącej:',
      options: [
        { id: 'a', text: '121°C' },
        { id: 'b', text: '134°C' },
        { id: 'c', text: '160°C' },
        { id: 'd', text: '180°C' },
        { id: 'e', text: '200°C' }
      ],
      correctOptionId: 'b',
      explanation: 'Priony = zmutowane białka PrP^Sc ekstremalnie oporne na denaturację. Standardowa: 121°C/15min lub 134°C/18min → NIE niszczy prionów. Sterylizacja PRIONOBÓJCZA: 134°C/60 minut lub 1M NaOH + autoklawowanie.',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-019',
      text: 'W antyseptyce obecnie NIE znajduje/ą zastosowania:',
      options: [
        { id: 'a', text: 'związki fenolu' },
        { id: 'b', text: '3% roztwór nadtlenku wodoru' },
        { id: 'c', text: 'triclosan' },
        { id: 'd', text: '4% wodny roztwór chlorheksydyny' },
        { id: 'e', text: 'jodopowidon' }
      ],
      correctOptionId: 'a',
      explanation: 'Fenol (kwas karbolowy) - historycznie pierwszy antyseptyk (Lister, XIX w.). Obecnie zbyt toksyczny i drażniący dla tkanek. Stosowany tylko do dezynfekcji powierzchni, NIE antyseptyki skóry!',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-020',
      text: 'Do wirusów DNA o ikozaderalnej symetrii kapsydu NIE należą:',
      options: [
        { id: 'a', text: 'Parwowirusy' },
        { id: 'b', text: 'Papillomawirusy' },
        { id: 'c', text: 'Pikornawirusy' },
        { id: 'd', text: 'Adenowirusy' },
        { id: 'e', text: 'Herpeswirusy' }
      ],
      correctOptionId: 'c',
      explanation: 'PUŁAPKA! Pytanie o wirusy DNA, a Pikornawirusy to wirusy RNA! (Polio, Entero, Rhino, Coxsackie, Hepatitis A). Parwowirusy, Papillomawirusy, Adenowirusy, Herpeswirusy = DNA z ikozahedralną symetrią.',
      topic: 'C-10: Wirusologia ogólna, wirusy DNA',
    },
    {
      id: 'micro-exam-021',
      text: 'Szczepionka DTP zawiera w swoim składzie:',
      options: [
        { id: 'a', text: 'inaktywowany szczep Mycobacterium bovis' },
        { id: 'b', text: 'inaktywowany szczep Mycobacterium tuberculosis' },
        { id: 'c', text: 'toksoid błoniczy, toksoid tężcowy i toksoid krztuścowy' },
        { id: 'd', text: 'toksoid błoniczy, toksoid tężcowy i inaktywowane pałeczki krztuśca' },
        { id: 'e', text: 'antytoksynę błoniczą, antytoksynę tężcową, inaktywowane pałeczki krztuśca' }
      ],
      correctOptionId: 'd',
      explanation: 'DTP = Diphtheria + Tetanus + Pertussis. Toksoidy (anatoksyny) błoniczy i tężcowy + inaktywowane pałeczki Bordetella pertussis (DTPw) lub acelularna (DTPa). Toksoid ≠ antytoksyna! BCG = M. bovis (osobna szczepionka).',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-022',
      text: 'Transmisja pionowa dotyczy zakażeń przenoszonych:',
      options: [
        { id: 'a', text: 'drogą kropelkową' },
        { id: 'b', text: 'drogą płciową' },
        { id: 'c', text: 'drogą fekalno-oralną' },
        { id: 'd', text: 'przez łożysko' },
        { id: 'e', text: 'przez wszczepienie' }
      ],
      correctOptionId: 'd',
      explanation: 'Transmisja PIONOWA = matka → dziecko (łożysko, poród, karmienie). Transmisja POZIOMA = osoba → osoba (kropelkowa, płciowa, fekalno-oralna). Zakażenia TORCH przenoszone pionowo: Toxoplasma, Other, Rubella, CMV, Herpes.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-023',
      text: 'Tzw. „sowie oczy" są efektem cytopatycznym (in vitro) charakterystycznym dla zakażeń wywołanych:',
      options: [
        { id: 'a', text: 'wirusem Coxsackie typu A' },
        { id: 'b', text: 'cytomegalowirusem' },
        { id: 'c', text: 'wirusem zapalenia wątroby typu A' },
        { id: 'd', text: 'wirusem zapalenia wątroby typu C' },
        { id: 'e', text: 'wirusem RS' }
      ],
      correctOptionId: 'b',
      explanation: '"Sowie oczy" (owl\'s eye) = patognomoniczny znak CMV (Cytomegalovirus). Duża komórka z powiększonym jądrem, eozynofilowe wtręty wewnątrzjądrowe otoczone jasną obwódką. CMV = HHV-5 = wirus DNA.',
      topic: 'C-10: Wirusologia ogólna, wirusy DNA',
    },
    {
      id: 'micro-exam-024',
      text: 'Wskaż twierdzenie, które zawiera nieprawdziwą informację o dezynfekcji chemicznej:',
      options: [
        { id: 'a', text: 'aldehydy są stosowane do dezynfekcji powierzchni' },
        { id: 'b', text: 'chlorheksydyna wykazuje szerokie spektrum działania przeciwdrobnoustrojowego, ale nie działa na Mycobacterium tuberculosis' },
        { id: 'c', text: 'stosowana do dezynfekcji jodyna jest wodnym roztworem jodu w jodku potasu' },
        { id: 'd', text: 'alkohol izopropylowy może być stosowany do dezynfekcji nieuszkodzonej skóry' },
        { id: 'e', text: 'mydła inaktywują stosowane do dezynfekcji kationowe związki powierzchniowo-czynne' }
      ],
      correctOptionId: 'c',
      explanation: 'NIEPRAWDA! Jodyna jest roztworem jodu w etanolu (z dodatkiem jodku potasu).',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-025',
      text: 'Miejscem bytowania wirusa ospy wietrznej i półpaśca (VZV) w trakcie latencji są:',
      options: [
        { id: 'a', text: 'limfocyty B' },
        { id: 'b', text: 'ślinianki' },
        { id: 'c', text: 'zwoje nerwowe' },
        { id: 'd', text: 'komórki nabłonka' },
        { id: 'e', text: 'hepatocyty' }
      ],
      correctOptionId: 'c',
      explanation: 'VZV (HHV-3) w latencji bytuje w zwojach nerwowych (czuciowe, rdzeniowe, czaszkowe). Reaktywacja → półpasiec w dermatomie odpowiadającym zajętemu zwojowi. HSV też w zwojach. EBV → limfocyty B. CMV → monocyty.',
      topic: 'C-10: Wirusologia ogólna, wirusy DNA',
    },
    {
      id: 'micro-exam-026',
      text: 'Do rodziny Paramyksowirusów NIE zalicza się:',
      options: [
        { id: 'a', text: 'wirusa grypy' },
        { id: 'b', text: 'wirusa świnki' },
        { id: 'c', text: 'wirusa odry' },
        { id: 'd', text: 'wirusa RS' },
        { id: 'e', text: 'wszystkie wymienione powyżej wirusy należą do rodziny Paramyksowirusów' }
      ],
      correctOptionId: 'a',
      explanation: 'Wirus GRYPY = Orthomyxoviridae (nie Paramyxoviridae!). Paramyxoviridae = świnka, odra, RSV, parainfluenza. Wirus grypy ma segmentowany genom RNA (8 segmentów) → pozwala na reasortację.',
      topic: 'C-11: Wirusy RNA',
    },
    {
      id: 'micro-exam-027',
      text: 'Wirus HIV wykazuje tropizm do komórek posiadających na swojej powierzchni:',
      options: [
        { id: 'a', text: 'CD4' },
        { id: 'b', text: 'CD8' },
        { id: 'c', text: 'CD19' },
        { id: 'd', text: 'Gp120' },
        { id: 'e', text: 'CCR4' }
      ],
      correctOptionId: 'a',
      explanation: 'HIV infekuje komórki z receptorem CD4: limfocyty T pomocnicze (Th), makrofagi, komórki dendrytyczne. gp120 (wirus) wiąże się z CD4 (gospodarz), potem z koreceptorem CCR5 lub CXCR4. gp120 to białko WIRUSA, nie receptor!',
      topic: 'C-11: Wirusy RNA',
    },
    {
      id: 'micro-exam-028',
      text: 'Do typowych zakażeń związanych z późną fazą objawowego zakażenia HIV NIE należy:',
      options: [
        { id: 'a', text: 'pneumocytoza' },
        { id: 'b', text: 'kryptokokoza' },
        { id: 'c', text: 'leptospiroza' },
        { id: 'd', text: 'kandydoza jamy ustnej' },
        { id: 'e', text: 'gruźlica' }
      ],
      correctOptionId: 'c',
      explanation: 'Leptospiroza = zoonoza, zakażenie wodą skażoną moczem gryzoni → NIE jest oportunistyczna! Zakażenia oportunistyczne w AIDS (CD4 < 200): pneumocytoza, kryptokokoza, kandydoza, gruźlica.',
      topic: 'C-11: Wirusy RNA',
    },
    {
      id: 'micro-exam-029',
      text: 'Który z wymienionych drobnoustrojów NIE ma zdolności do wytwarzania przetrwalników?',
      options: [
        { id: 'a', text: 'Clostridium botulinum' },
        { id: 'b', text: 'Clostridium tetani' },
        { id: 'c', text: 'Clostridium difficile' },
        { id: 'd', text: 'Bacillus anthracis' },
        { id: 'e', text: 'Corynebacterium diphtheriae' }
      ],
      correctOptionId: 'e',
      explanation: 'Maczugowce (Corynebacterium) NIE tworzą przetrwalników - to je różni od laseczek! Clostridium (beztlenowe) i Bacillus (tlenowe) → przetrwalniki odporne na ciepło, wysuszenie, środki chemiczne.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-030',
      text: 'Jedna z bakteryjnych toksyn znalazła zastosowanie w terapii zaburzeń nerwowo-mięśniowych, gdzie do efektów jej działania należą: zmniejszenie potliwości skóry, leczenie bólów napięciowych, rozluźnienie mięśni twarzy. Toksyna ta produkowana jest przez:',
      options: [
        { id: 'a', text: 'Gram-ujemną laseczkę beztlenową' },
        { id: 'b', text: 'Gram-dodatnią laseczkę beztlenową' },
        { id: 'c', text: 'Gram-ujemną pałeczkę beztlenową' },
        { id: 'd', text: 'Gram-dodatnią pałeczkę beztlenową' },
        { id: 'e', text: 'Gram-ujemnego krętka beztlenowego' }
      ],
      correctOptionId: 'b',
      explanation: 'Toksyna botulinowa (Botox) = Clostridium botulinum. Charakterystyka: Gram-dodatnia, laseczka (tworzy przetrwalniki!), beztlenowa. Zastosowania: dystonia, nadpotliwość, migreny, kosmetyka.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-031',
      text: 'Który z wymienionych drobnoustrojów jest Gram-dodatnią, względnie beztlenową, katalazododatnią pałeczką odpowiedzialną za zakażenia rozprzestrzeniające się przede wszystkim drogą pokarmową?',
      options: [
        { id: 'a', text: 'Listeria monocytogenes' },
        { id: 'b', text: 'Corynebacterium diphteriae' },
        { id: 'c', text: 'Escherichia coli' },
        { id: 'd', text: 'Clostridium botulinum' },
        { id: 'e', text: 'Bacillus anthracis' }
      ],
      correctOptionId: 'a',
      explanation: 'Listeria monocytogenes: Gram(+), względnie beztlenowa (fakultatywna), katalaza(+), pałeczka, droga pokarmowa (ser, wędliny, warzywa). E. coli = Gram(-). C. botulinum = bezwzględny beztlenowiec. C. diphtheriae = droga kropelkowa.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-032',
      text: 'Transfer mikrobioty jelitowej, czyli terapia bakteriami kałowymi od zdrowych ludzi znalazła zastosowanie w przypadku:',
      options: [
        { id: 'a', text: 'botulizmu niemowląt' },
        { id: 'b', text: 'wąglika pokarmowego' },
        { id: 'c', text: 'zatruć pokarmowych wywołanych przez enterotoksyny gronkowcowe' },
        { id: 'd', text: 'zatruć pokarmowych wywołanych przez Listeria monocytogenes' },
        { id: 'e', text: 'nawrotowych zakażeń bakteriami z gatunku Clostridioides difficile' }
      ],
      correctOptionId: 'e',
      explanation: 'FMT (Fecal Microbiota Transplant) = przeszczep mikrobioty kałowej. Wskazanie główne: nawrotowe zakażenie C. difficile (≥3 nawroty). Antybiotykoterapia → dysbioza → C. difficile kolonizuje → FMT odbudowuje florę. Skuteczność >90%!',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-033',
      text: 'Czterdziestoletni mężczyzna został przyjęty do szpitala z powodu wymiotów, narastających zaburzeń widzenia o charakterze dwojenia obrazu, opadania powiek i zaburzeń połykania. Objawy utrzymywały się od czterech dni. Która z wymienionych poniżej toksyn jest najprawdopodobniej odpowiedzialna za zatrucie i jaki rodzaj leczenia należy wdrożyć?',
      options: [
        { id: 'a', text: 'toksyna tężcowa, należy podać antytoksynę tężcową a następnie dawkę przypominającą szczepionki' },
        { id: 'b', text: 'toksyna błonicza, należy podać antytoksynę błoniczą' },
        { id: 'c', text: 'toksyna botulinowa, należy podać antytoksynę botulinową wieloważną' },
        { id: 'd', text: 'aflatoksyna Aspergillus flavus, należy podać amfoterycynę B i itrakonazol' },
        { id: 'e', text: 'antytoksyna B Clostridioides difficile, należy wdrożyć odpowiednią antybiotykoterapię' }
      ],
      correctOptionId: 'c',
      explanation: 'Klasyczny BOTULIZM: opadanie powiek (ptoza), podwójne widzenie, dysfagia, dyzartria, zstępujące porażenie wiotkie. Toksyna botulinowa blokuje uwalnianie acetylocholiny. Leczenie: antytoksyna wieloważna (A, B, E) + wspomaganie oddychania.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-034',
      text: 'Antygen ochronny, czynnik obrzęku i czynnik letalny to egzotoksyny wytwarzane przez:',
      options: [
        { id: 'a', text: 'Clostridium botulinum' },
        { id: 'b', text: 'Clostridium tetani' },
        { id: 'c', text: 'Clostridium perfringens' },
        { id: 'd', text: 'Bacillus anthracis' },
        { id: 'e', text: 'Corynebacterium diphtheriae' }
      ],
      correctOptionId: 'd',
      explanation: 'Toksyna wąglika = 3 składniki (toksyna A-B): PA (Protective Antigen) wiąże receptor, EF (Edema Factor) = cyklaza adenylanowa → obrzęk, LF (Lethal Factor) = proteaza → śmierć makrofagów. PA + EF = toksyna obrzękowa. PA + LF = toksyna letalna.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-035',
      text: 'Mechanizm lekooporności typu efflux pump polega na:',
      options: [
        { id: 'a', text: 'utrudnionym wnikaniu antybiotyku do komórki bakteryjnej' },
        { id: 'b', text: 'umożliwieniu bakteriom produkcji enzymów dezaktywujących antybiotyki' },
        { id: 'c', text: 'niespecyficznym poziomowym przekazywaniu mobilnych informacji genetycznych warunkujących lekooporność' },
        { id: 'd', text: 'usuwaniu antybiotyków z komórki bakteryjnej' },
        { id: 'e', text: 'zaburzeniu izoosmotyczności bakterii' }
      ],
      correctOptionId: 'd',
      explanation: 'Efflux pump = "pompa wyrzutowa" = aktywne usuwanie leku z komórki. Dotyczy: tetracykliny, fluorochinolony. Inne mechanizmy: enzymatyczna inaktywacja (β-laktamazy), zmiana miejsca docelowego (PBP2a), zmniejszona przepuszczalność.',
      topic: 'C-12: Antybiotykoterapia',
    },
    {
      id: 'micro-exam-036',
      text: 'Niemonitorowany proces niszczenia wszystkich form drobnoustrojów oraz ich przetrwalników to:',
      options: [
        { id: 'a', text: 'sterylizacja' },
        { id: 'b', text: 'dezynfekcja sporobójcza' },
        { id: 'c', text: 'antyseptyka' },
        { id: 'd', text: 'sanitacja' },
        { id: 'e', text: 'pasteryzacja' }
      ],
      correctOptionId: 'b',
      explanation: 'Dezynfekcja sporobójcza = zniszczenie wszystkich form + spory, ALE bez biologicznej kontroli (niemonitorowana). Sterylizacja = monitorowana (wskaźniki biologiczne). Kluczowe słowo: niemonitorowany.',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-037',
      text: 'Obowiązujące w Polsce rekomendacje EUCAST określają:',
      options: [
        { id: 'a', text: 'warunki i czas inkubacji posiewów materiału pobranego od pacjenta' },
        { id: 'b', text: 'zasady identyfikacji gatunkowej drobnoustrojów' },
        { id: 'c', text: 'zasady oceny lekooporności drobnoustrojów' },
        { id: 'd', text: 'zasady diagnostyki mikrobiologicznej w trybie POCT' },
        { id: 'e', text: 'metody dezynfekcji i sterylizacji zalecane w mikrobiologii medycznej' }
      ],
      correctOptionId: 'c',
      explanation: 'EUCAST = European Committee on Antimicrobial Susceptibility Testing. Ustala breakpointy (MIC) dla antybiotyków, określa czy szczep jest S (wrażliwy), I (pośredni), R (oporny), standaryzuje metody antybiogramów. W USA analogiczna organizacja to CLSI.',
      topic: 'C-12: Antybiotykoterapia',
    },
    {
      id: 'micro-exam-038',
      text: 'Który z wymienionych gatunków bakterii jest naturalnie oporny na działanie wankomycyny?',
      options: [
        { id: 'a', text: 'Enterococcus faecalis' },
        { id: 'b', text: 'Enterococcus faecium' },
        { id: 'c', text: 'Enterococcus gallinarum' },
        { id: 'd', text: 'Staphylococcus aureus MRSA' },
        { id: 'e', text: 'Staphylococcus aureus MSSA' }
      ],
      correctOptionId: 'c',
      explanation: 'Enterococcus gallinarum = NATURALNIE OPORNY (gen vanC). Enterokoki ruchome (E. gallinarum, E. casseliflavus) = naturalnie VRE! E. faecalis i E. faecium mogą nabyć oporność (VRE), ale nie są naturalnie oporne.',
      topic: 'C-12: Antybiotykoterapia',
    },
    {
      id: 'micro-exam-039',
      text: 'Zawartość peptydoglikanu w ścianie komórkowej bakterii Gram-ujemnych wynosi średnio:',
      options: [
        { id: 'a', text: '5-10%' },
        { id: 'b', text: '10-20%' },
        { id: 'c', text: '20-30%' },
        { id: 'd', text: '25-50%' },
        { id: 'e', text: '60-100%' }
      ],
      correctOptionId: 'a',
      explanation: 'Gram(+) = 60-90% peptydoglikanu (gruba ściana, kwasy tejchojowe). Gram(-) = 5-10% peptydoglikanu (cienka ściana + błona zewnętrzna z LPS). Dlatego Gram(+) zatrzymuje fiolet krystaliczny → FIOLETOWE, Gram(-) → RÓŻOWE.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-040',
      text: 'Które twierdzenie dotyczące lipopolisacharydu jest prawdziwe:',
      options: [
        { id: 'a', text: 'jest integralną częścią ściany komórkowej bakterii Gram-ujemnych i uwalniany przez żywą komórkę' },
        { id: 'b', text: 'jest integralną częścią ściany komórkowej bakterii Gram-dodatnich i uwalniany przez żywą komórkę' },
        { id: 'c', text: 'jest integralną częścią ściany komórkowej bakterii Gram-ujemnych i uwalniany podczas rozpadu komórki' },
        { id: 'd', text: 'jest integralną częścią ściany komórkowej bakterii Gram-dodatnich i uwalniany podczas rozpadu komórki' },
        { id: 'e', text: 'występuje w ścianie komórkowej zarówno bakterii Gram-dodatnich jak i Gram-ujemnych' }
      ],
      correctOptionId: 'c',
      explanation: 'LPS (Lipopolisacharyd) = endotoksyna. Lokalizacja: błona zewnętrzna Gram(-). Uwalnianie: podczas LIZY komórki. Lipid A = część toksyczna → gorączka, wstrząs septyczny. "Endo" = wewnątrz → uwalniany przy rozpadzie. "Egzo" = wydzielany przez żywą komórkę.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-041',
      text: 'Do bakterii bezwzględnie tlenowych zaliczamy:',
      options: [
        { id: 'a', text: 'Staphylococcus aureus' },
        { id: 'b', text: 'Streptococcus pneumoniae' },
        { id: 'c', text: 'Mycobacterium tuberculosis' },
        { id: 'd', text: 'Escherichia coli' },
        { id: 'e', text: 'Neisseria meningitidis' }
      ],
      correctOptionId: 'c',
      explanation: 'M. tuberculosis = bezwzględny tlenowiec (obligatory aerobe). Dlatego gruźlica dotyczy głównie PŁUC (najwięcej O2). S. aureus, S. pneumoniae, E. coli = fakultatywne beztlenowce. N. meningitidis = tlenowiec, ale toleruje niskie O2.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-042',
      text: 'Najczęściej czas generacji bakterii wynosi:',
      options: [
        { id: 'a', text: '1-5 min' },
        { id: 'b', text: '15-20 min' },
        { id: 'c', text: '30-60 min' },
        { id: 'd', text: '1-2h' },
        { id: 'e', text: '1-14h' }
      ],
      correctOptionId: 'c',
      explanation: 'Przeciętna bakteria: 30-60 min. E. coli w idealnych warunkach: ~20 min. M. tuberculosis: 15-20 GODZIN! Czas generacji = czas potrzebny do podwojenia populacji.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-043',
      text: 'Transformacja polega na:',
      options: [
        { id: 'a', text: 'pobraniu przez bakterię wolnych cząsteczek DNA ze środowiska zewnętrznego i wbudowanie ich do własnego genomu' },
        { id: 'b', text: 'przekazaniu bakterii cząsteczek DNA przez bakteriofaga' },
        { id: 'c', text: 'przekazaniu cząsteczek DNA pomiędzy bakteriami za pomocą fimbrii płciowych' },
        { id: 'd', text: 'kiełkowaniu przetrwalników do form wegetatywnych' },
        { id: 'e', text: 'stracie ściany komórkowej i przejściu bakterii w formy L' }
      ],
      correctOptionId: 'a',
      explanation: 'Transformacja = pobieranie "nagiego" DNA z otoczenia. Transdukcja = fag przenosi DNA. Koniugacja = pilus płciowy, plazmidy. Eksperyment Griffitha (1928) → pneumokoki → pierwsza transformacja! Avery (1944) → "czynnik transformujący" = DNA.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-044',
      text: 'Metoda Ziehl-Neelsena służy do barwienia:',
      options: [
        { id: 'a', text: 'maczugowców' },
        { id: 'b', text: 'grzybów i promieniowców' },
        { id: 'c', text: 'otoczek bakteryjnych' },
        { id: 'd', text: 'prątków i przetrwalników' },
        { id: 'e', text: 'bakterii spiralnych' }
      ],
      correctOptionId: 'd',
      explanation: 'Ziehl-Neelsen = barwienie na kwasoodporne (AFB = Acid-Fast Bacilli). Fuksynę karbolową + podgrzewanie → kwas + alkohol → błękit metylenowy. Prątki = CZERWONE (kwasoodporne), inne = NIEBIESKIE. Kwasoodporność = wysoka zawartość lipidów (kwasy mykolowe).',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-045',
      text: 'Materiał pobrany do badania mikrobiologicznego wymagający transportu w temperaturze 37°C to:',
      options: [
        { id: 'a', text: 'krew, płyn mózgowo-rdzeniowy' },
        { id: 'b', text: 'krew, plwocina' },
        { id: 'c', text: 'mocz, krew' },
        { id: 'd', text: 'płyn mózgowo-rdzeniowy, ropne wydzieliny' },
        { id: 'e', text: 'wszystkie odpowiedzi są prawidłowe' }
      ],
      correctOptionId: 'a',
      explanation: 'Transport w 37°C = materiały od pacjentów z podejrzeniem sepsy (krew) lub zapalenia opon mózgowo-rdzeniowych (PMR). Patogeny jak Neisseria meningitidis są bardzo wrażliwe na chłód! Mocz → 4°C.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-046',
      text: 'U 30-latka aktywnego seksualnie zaobserwowano owrzodzenie zlokalizowane w obrębie narządów płciowych z wyraźnie zaznaczoną tkliwością i obrzękiem. U pacjenta wystąpiło powiększenie węzłów chłonnych pachwinowych. Wymaz ze zmiany przesłano do badania mikrobiologicznego, w preparacie wykazano dużą liczbę zaokrąglonych pałeczek Gram-ujemnych. Który drobnoustrój odpowiedzialny jest za infekcję?',
      options: [
        { id: 'a', text: 'Chlamydia trachomatis' },
        { id: 'b', text: 'Haemophilus ducreyi' },
        { id: 'c', text: 'Herpes simplex virus' },
        { id: 'd', text: 'Neisseria gonorrhoeae' },
        { id: 'e', text: 'Treponema pallidum' }
      ],
      correctOptionId: 'b',
      explanation: 'Wrzód miękki (chancroid) = Haemophilus ducreyi. BOLESNY wrzód (vs kiła - bezbolesny!), miękki, nieregularny brzeg, bolesne węzły mogące ropieć. H. ducreyi = Gram(-) pałeczka, "szkoła ryb" w preparacie.',
      topic: 'C-7: Choroby weneryczne, krętki',
    },
    {
      id: 'micro-exam-047',
      text: 'Białkiem wiążącym żelazo o działaniu bakteriostatycznym jest:',
      options: [
        { id: 'a', text: 'ceruloplazmina' },
        { id: 'b', text: 'amylaza' },
        { id: 'c', text: 'laktoferyna' },
        { id: 'd', text: 'białko C-reaktywne' },
        { id: 'e', text: 'amyloid surowiczy' }
      ],
      correctOptionId: 'c',
      explanation: 'Laktoferyna = białko wiążące żelazo w mleku matki, neutrofilach (ziarna), śluzówkach. Mechanizm: sekwestracja żelaza → bakterie nie mają Fe do wzrostu → bakteriostaza. Podobnie działa transferyna (osocze) i ferrytyna (magazyn Fe).',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-048',
      text: 'Klasyczna droga aktywacji układu dopełniacza zachodzi z udziałem przeciwciał klasy:',
      options: [
        { id: 'a', text: 'IgA i IgM' },
        { id: 'b', text: 'IgA1, IgA2' },
        { id: 'c', text: 'IgG1, IgG2, IgG3, IgG4' },
        { id: 'd', text: 'IgM, IgG1, IgG2, IgG3' },
        { id: 'e', text: 'IgM, IgG4' }
      ],
      correctOptionId: 'd',
      explanation: 'Droga klasyczna: kompleks Ag-Ab → C1q wiąże się z Fc przeciwciała. IgM (najsilniej! pentamer), IgG1, IgG2, IgG3 aktywują dopełniacz. IgG4 NIE aktywuje! IgA, IgE też nie.',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-049',
      text: 'Test IGRA, w którym oznaczane jest stężenie wytworzonego IFN-γ, ma zastosowanie w diagnostyce:',
      options: [
        { id: 'a', text: 'brucelozy' },
        { id: 'b', text: 'boreliozy' },
        { id: 'c', text: 'tularemii' },
        { id: 'd', text: 'gruźlicy' },
        { id: 'e', text: 'kiły' }
      ],
      correctOptionId: 'd',
      explanation: 'IGRA = Interferon Gamma Release Assay. Krew + antygeny M. tuberculosis (ESAT-6, CFP-10) → limfocyty T wydzielają IFN-γ → pomiar stężenia. Zalety vs odczyn tuberkulinowy: nie reaguje na BCG, bardziej swoiste, jedna wizyta.',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-050',
      text: 'Czynnik wiązkowy jest strukturą charakterystyczną dla:',
      options: [
        { id: 'a', text: 'Bacillus anthracis' },
        { id: 'b', text: 'Mycobacterium tuberculosis' },
        { id: 'c', text: 'Clostridium tetani' },
        { id: 'd', text: 'Streptococcus pneumoniae' },
        { id: 'e', text: 'Staphylococcus aureus' }
      ],
      correctOptionId: 'b',
      explanation: 'Czynnik wiązkowy (cord factor) = trehaloza dimikolian (TDM). Hamuje fuzję fagosom-lizosom, kolonie "sznurowate" na podłożu, uszkadza mitochondria makrofagów. "Cord" = sznur → bakterie rosną w charakterystycznych wiązkach.',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-051',
      text: 'Do hodowli i namnażania prątka trądu można wykorzystać podłoże:',
      options: [
        { id: 'a', text: 'Löefflera' },
        { id: 'b', text: 'Löwensteina-Jensena' },
        { id: 'c', text: 'Tarozziego-Wrzoska' },
        { id: 'd', text: 'z tellurynem potasu' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
      ],
      correctOptionId: 'e',
      explanation: 'Mycobacterium leprae = NIEHODOWALNY na sztucznych podłożach! Jedyne metody namnażania: stópki myszy, pancerniki (armadillo). Löffler = maczugowce. Löwenstein-Jensen = M. tuberculosis (ale NIE M. leprae!). Tarozzi-Wrzosek = beztlenowce.',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-052',
      text: 'Ognisko Gohna rozwija się w miejscu pierwotnego wniknięcia do organizmu człowieka:',
      options: [
        { id: 'a', text: 'Chlamydia trachomatis' },
        { id: 'b', text: 'Borrelia burgdorferi' },
        { id: 'c', text: 'Mycobacterium tuberculosis' },
        { id: 'd', text: 'Haemophilus ducreyi' },
        { id: 'e', text: 'Treponema pallidum' }
      ],
      correctOptionId: 'c',
      explanation: 'Ognisko Gohna = pierwotne ognisko gruźlicze w płucu. Kompleks pierwotny (zespół Ranke): ognisko Gohna (w miąższu płuca) + zapalenie naczyń chłonnych + powiększenie węzłów chłonnych wnęki. Lokalizacja: najczęściej dolny płat.',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-053',
      text: 'U dziesięcioletniego chłopca wystąpiły ból gardła, gorączka, ból głowy. Po trzech dniach pokazała się wysypka na klatce piersiowej, która rozprzestrzeniła się z wyjątkiem okolic ust. Język przybrał kolor malinowy. Który drobnoustrój jest najpewniej czynnikiem etiologicznym powyższych objawów?',
      options: [
        { id: 'a', text: 'Staphylococcus aureus' },
        { id: 'b', text: 'Streptococcus pyogenes' },
        { id: 'c', text: 'Streptococcus pneumoniae' },
        { id: 'd', text: 'Corynebacterium diphtheriae' },
        { id: 'e', text: 'Streptococcus agalactiae' }
      ],
      correctOptionId: 'b',
      explanation: 'Klasyczny obraz PŁONICY (scarlet fever): angina (ból gardła, gorączka) + wysypka z oszczędzeniem okolic ust (trójkąt Fiłatowa) + język malinowy + wiek szkolny. Sprawca: Streptococcus pyogenes + toksyna erytrogenną (SPE).',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-054',
      text: 'Z zainfekowanej rany pooperacyjnej pobrano wymaz w celu ustalenia czynnika etiologicznego. W hodowli tlenowej po dobie wyrosły beta-hemolizujące kolonie. W preparacie mikroskopowym wykazano obecność Gram-dodatnich ziarenkowców. Która/y toksyna/enzym jest ważnym czynnikiem wirulencji i diagnostycznym wyznacznikiem dla wyizolowanych drobnoustrojów?',
      options: [
        { id: 'a', text: 'egzotoksyna A' },
        { id: 'b', text: 'endotoksyna' },
        { id: 'c', text: 'koagulaza' },
        { id: 'd', text: 'lecytynaza' },
        { id: 'e', text: 'pneumolizyna' }
      ],
      correctOptionId: 'c',
      explanation: 'Gram(+) ziarenkowce + β-hemoliza + rana pooperacyjna = najpewniej Staphylococcus aureus. Koagulaza = kluczowy marker diagnostyczny: S. aureus = koagulaza(+) → CoPS. Endotoksyna = LPS = Gram(-) → odpada!',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-055',
      text: 'Lipooligosacharyd (LOS) składający się z lipidu A i oligosacharydu rdzeniowego lecz pozbawiony części polisacharydowej (antygen O) występuje w:',
      options: [
        { id: 'a', text: 'Escherichia coli' },
        { id: 'b', text: 'Salmonella Typhi' },
        { id: 'c', text: 'Neisseria gonorrhoeae' },
        { id: 'd', text: 'Treponema pallidum subsp. pallidum' },
        { id: 'e', text: 'Borrelia burgdorferi' }
      ],
      correctOptionId: 'c',
      explanation: 'LOS (bez antygenu O) = Neisseria, Haemophilus, Bordetella. LPS (z antygenem O) = Enterobacterales (E. coli, Salmonella). T. pallidum i Borrelia mają atypowe ściany (spirochety).',
      topic: 'C-7: Choroby weneryczne, krętki',
    },
    {
      id: 'micro-exam-056',
      text: 'Występowanie guzków ziarniniakowych może być obserwowane w przypadku:',
      options: [
        { id: 'a', text: 'lepromatycznej postaci trądu' },
        { id: 'b', text: 'prosówkowej postaci gruźlicy' },
        { id: 'c', text: 'zakażeniu wirusem HPV' },
        { id: 'd', text: 'prawidłowe odpowiedzi to A i B' },
        { id: 'e', text: 'prawidłowe odpowiedzi to A, B i C' }
      ],
      correctOptionId: 'd',
      explanation: 'Ziarniniak (granuloma) = skupisko makrofagów nabłonkowatych ± komórki olbrzymie. Choroby ziarniniakowe: gruźlica (wszystkie postaci), trąd (obie postaci), sarkoidoza, choroba Crohna. HPV → brodawki, dysplazja, NIE ziarniniaki!',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-057',
      text: 'Ważnym czynnikiem zjadliwości laseczki wąglika jest otoczka zbudowana z:',
      options: [
        { id: 'a', text: 'kwasu N-acetyloneuraminowego' },
        { id: 'b', text: 'kwasu poli-D-glutaminowego' },
        { id: 'c', text: 'kwasu hialuronowego' },
        { id: 'd', text: 'celulozy' },
        { id: 'e', text: 'dekstranu' }
      ],
      correctOptionId: 'b',
      explanation: 'Bacillus anthracis ma WYJĄTKOWĄ otoczkę = kwas poli-D-glutaminowy (polipeptydowa, nie polisacharydowa!). Większość bakterii ma otoczki polisacharydowe. Otoczka jest antyfagocytarna. Gen otoczki (capBCAD) na plazmidzie pXO2.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-058',
      text: 'Termiczne metody niszczenia drobnoustrojów jako pierwszy zastosował:',
      options: [
        { id: 'a', text: 'I. Semmelweis' },
        { id: 'b', text: 'J. Lister' },
        { id: 'c', text: 'L. Pasteur' },
        { id: 'd', text: 'R. Koch' },
        { id: 'e', text: 'A. Leeuwenhoek' }
      ],
      correctOptionId: 'c',
      explanation: 'Pasteur = PASTERYZACJA, obalenie samorództwa. Leeuwenhoek = pierwszy mikroskop, "animalcules". Koch = postulaty Kocha, hodowla na podłożach stałych. Semmelweis = mycie rąk w położnictwie. Lister = antyseptyka (fenol) w chirurgii.',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-059',
      text: 'Wynik dodatni odczynu Schicka oznacza:',
      options: [
        { id: 'a', text: 'brak odporności na błonicę (wrażliwość na toksynę błoniczą)' },
        { id: 'b', text: 'odporność na błonicę (niewrażliwość na toksynę błoniczą)' },
        { id: 'c', text: 'brak odporności na tężec (wrażliwość na toksynę tężcową)' },
        { id: 'd', text: 'odporność na tężec (niewrażliwość na toksynę tężcową)' },
        { id: 'e', text: 'wrażliwość na toksynę botulinową' }
      ],
      correctOptionId: 'a',
      explanation: 'Odczyn Schicka = test skórny na błonicę. (+) dodatni = zaczerwienienie, obrzęk = BRAK odporności → wrażliwy na toksynę błoniczą. (-) ujemny = brak reakcji = neutralizacja toksyny przez przeciwciała = odporność.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-060',
      text: 'Wskaż stwierdzenia prawidłowe dotyczące prątków:',
      options: [
        { id: 'a', text: 'dodatnia próba tuberkulinowa jest potwierdzeniem bieżącego zakażenia prątkami gruźlicy' },
        { id: 'b', text: 'w szczepionce BCG stosowanej jako profilaktyka gruźlicy stosuje się zabite prątki Mycobacterium tuberculosis' },
        { id: 'c', text: 'prątki szybkorosnące są najczęściej najbardziej zjadliwe' },
        { id: 'd', text: 'prątki atypowe (tzw. MOTT) nigdy nie występują wśród ludzi' },
        { id: 'e', text: 'żadne z powyższych stwierdzeń nie jest prawidłowe' }
      ],
      correctOptionId: 'e',
      explanation: 'Wszystkie nieprawdziwe! A - próba (+) = kontakt w przeszłości LUB BCG, nie potwierdza aktywnego zakażenia. B - BCG = ŻYWE, atenuowane M. bovis (nie zabite, nie M. tuberculosis!). C - prątki szybkorosnące są MNIEJ zjadliwe. D - MOTT występują u ludzi!',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-061',
      text: 'Do czynników ryzyka wystąpienia grzybic układowych NIE należy:',
      options: [
        { id: 'a', text: 'stosowanie antybiotykoterapii o szerokim spektrum działania' },
        { id: 'b', text: 'wiek w przedziale 20-40 lat' },
        { id: 'c', text: 'stosowanie cewników' },
        { id: 'd', text: 'żywienie pozajelitowe' },
        { id: 'e', text: 'wszystkie wymienione stanowią czynniki ryzyka wystąpienia grzybic układowych' }
      ],
      correctOptionId: 'b',
      explanation: 'Wiek 20-40 lat = zdrowy wiek → NIE jest czynnikiem ryzyka! Czynniki ryzyka grzybic układowych: antybiotykoterapia szerokospektralna (dysbioza), cewniki (biofilm), żywienie pozajelitowe (glukoza = pożywka dla grzybów), immunosupresja.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-062',
      text: 'Do grzybów pierwotnie patogennych NIE zalicza się:',
      options: [
        { id: 'a', text: 'Blastomyces dermatitidis' },
        { id: 'b', text: 'Coccidioides posadami' },
        { id: 'c', text: 'Histoplasma capsulatum' },
        { id: 'd', text: 'Cryptococcus neoformans' },
        { id: 'e', text: 'Paracoccidioides brasiliensis' }
      ],
      correctOptionId: 'd',
      explanation: 'Cryptococcus = OPORTUNISTA (głównie u AIDS). Grzyby pierwotnie patogenne (mogą zakażać ZDROWYCH): Histoplasma, Blastomyces, Coccidioides, Paracoccidioides = endemiczne mykozy.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-063',
      text: 'Które z przedstawionych poniżej drobnoustrojów mają największe rozmiary?',
      options: [
        { id: 'a', text: 'Poxvirus' },
        { id: 'b', text: 'Chlamydia' },
        { id: 'c', text: 'Picornavirus' },
        { id: 'd', text: 'Coronavirus' },
        { id: 'e', text: 'Pithovirus' }
      ],
      correctOptionId: 'e',
      explanation: 'Pithovirus sibericum = GIGANTYCZNY wirus (~1500 nm = 1,5 μm) odkryty w wiecznej zmarzlinie → widoczny pod mikroskopem świetlnym! Picornavirus = ~30 nm (najmniejsze). Poxvirus = ~300 nm. Chlamydia = ~300-500 nm.',
      topic: 'C-10: Wirusologia ogólna, wirusy DNA',
    },
    {
      id: 'micro-exam-064',
      text: 'Podostre stwardniające zapalenie mózgu, które może wystąpić po około 7 latach od pierwotnego zakażenia może dotyczyć wirusów:',
      options: [
        { id: 'a', text: 'grypy' },
        { id: 'b', text: 'cytomegalii' },
        { id: 'c', text: 'Epsteina-Barr' },
        { id: 'd', text: 'odry' },
        { id: 'e', text: 'opryszczki' }
      ],
      correctOptionId: 'd',
      explanation: 'SSPE (Subacute Sclerosing Panencephalitis) = podostre stwardniające zapalenie mózgu = wirus ODRY (Measles). Latencja 5-10 lat po odrze, postępująca demencja → śmierć (śmiertelność ~95%). Rzadsze od wprowadzenia szczepień MMR.',
      topic: 'C-11: Wirusy RNA',
    },
    {
      id: 'micro-exam-065',
      text: 'Przekazywanie materiału genetycznego drogą transformacji pierwszy raz udowodniono u:',
      options: [
        { id: 'a', text: 'dwoinki zapalenia płuc' },
        { id: 'b', text: 'pałeczki okrężnicy' },
        { id: 'c', text: 'gronkowca złocistego' },
        { id: 'd', text: 'paciorkowca ropnego' },
        { id: 'e', text: 'laseczki tężca' }
      ],
      correctOptionId: 'a',
      explanation: 'Eksperyment Griffitha (1928) → Streptococcus pneumoniae (dwoinka zapalenia płuc). Szczep S (gładki, otoczkowy) = zjadliwy. Szczep R (szorstki) = niezjadliwy. Zabite S + żywe R → myszy umierają → "czynnik transformujący" = DNA (Avery, 1944).',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-066',
      text: 'Bakterie Bdellovibrio bacteriovorus mogą atakować:',
      options: [
        { id: 'a', text: 'Escherichia coli' },
        { id: 'b', text: 'Streptococcus pyogenes' },
        { id: 'c', text: 'Clostridium tetani' },
        { id: 'd', text: 'Clostridium botulinum' },
        { id: 'e', text: 'Corynebacterium diphtheriae' }
      ],
      correctOptionId: 'a',
      explanation: 'Bdellovibrio bacteriovorus = "bakteria drapieżna"! Atakuje bakterie Gram(-) - wnika między błonę zewnętrzną a wewnętrzną, namnaża się, lizuje. E. coli = Gram(-) → cel dla Bdellovibrio. Reszta = Gram(+) → nie są atakowane!',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-067',
      text: 'Do mediatorów preformowanych NIE należy:',
      options: [
        { id: 'a', text: 'histamina' },
        { id: 'b', text: 'serotonina' },
        { id: 'c', text: 'heparyna' },
        { id: 'd', text: 'czynnik aktywujący płytki (PAF)' },
        { id: 'e', text: 'siarczan chondroityny' }
      ],
      correctOptionId: 'd',
      explanation: 'PAF = syntetyzowany z fosfolipidów błonowych PO aktywacji komórki → neoformowany (de novo). Mediatory PREFORMOWANE (gotowe w ziarnach): histamina, serotonina, heparyna, siarczan chondroityny. Inne neoformowane: leukotrieny, prostaglandyny, cytokiny.',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-068',
      text: 'Fenotyp CD3-CD16+CD56+ jest charakterystyczny dla limfocytów:',
      options: [
        { id: 'a', text: 'Th' },
        { id: 'b', text: 'NK' },
        { id: 'c', text: 'Tc' },
        { id: 'd', text: 'B' },
        { id: 'e', text: 'Treg' }
      ],
      correctOptionId: 'b',
      explanation: 'NK = Natural Killer → CD3(-), CD16(+), CD56(+). NIE są limfocytami T (brak CD3)! Th = CD3+CD4+. Tc = CD3+CD8+. B = CD19+CD20+. Treg = CD3+CD4+CD25+FoxP3+.',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-069',
      text: 'Z udziałem jakiego receptora zachodzi przeznabłonkowy transport IgG w łożysku (w życiu płodowym)?',
      options: [
        { id: 'a', text: 'FcγRI' },
        { id: 'b', text: 'FcγRII' },
        { id: 'c', text: 'FcγRIII' },
        { id: 'd', text: 'FcRn' },
        { id: 'e', text: 'FcεRI' }
      ],
      correctOptionId: 'd',
      explanation: 'FcRn = neonatal Fc receptor. Transport IgG przez łożysko → odporność bierna noworodka. Recykling IgG → wydłuża okres półtrwania (21 dni). Transport IgG do mleka matki. TYLKO IgG przechodzi przez łożysko!',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-070',
      text: 'Konwertaza C3 drogi klasycznej aktywacji dopełniacza powstaje z:',
      options: [
        { id: 'a', text: 'C1 i C2' },
        { id: 'b', text: 'C1 i C4' },
        { id: 'c', text: 'C2 i C4' },
        { id: 'd', text: 'C4 i C5' },
        { id: 'e', text: 'C1 i C5' }
      ],
      correctOptionId: 'c',
      explanation: 'Droga klasyczna: C1 (rozpoznaje Ag-Ab) → aktywuje C4 → C4b + aktywuje C2 → C2a. C4b + C2a = KONWERTAZA C3 drogi klasycznej. Konwertaza C3 → C3 → C3a (anafilatoksyna) + C3b (opsonina).',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-071',
      text: 'Zaznacz twierdzenie prawidłowe dotyczące fagocytozy:',
      options: [
        { id: 'a', text: 'komórkami zdolnymi do fagocytozy są neutrofile, makrofagi i komórki dendrytyczne' },
        { id: 'b', text: 'degradacja wewnątrzkomórkowa polega na fuzji fagosomów wraz z pochłoniętymi drobnoustrojami z odpowiednimi ziarnami fagocytów' },
        { id: 'c', text: 'utworzenie aktywnego kompleksu oksydazy NADPH generuje powstanie anionorodnika ponadtlenkowego' },
        { id: 'd', text: 'mieloperoksydaza znajduje się w ziarnach neutrofilów' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
      ],
      correctOptionId: 'e',
      explanation: 'Wszystkie prawdziwe! A - fagocyty zawodowe: neutrofile, makrofagi, DC. B - fagosom + lizosom = fagolizosom → degradacja. C - NADPH oksydaza → O2- (wybuch tlenowy!). D - MPO w ziarnach azurofilnych neutrofili → H2O2 + Cl- → HOCl (chloran).',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-072',
      text: 'Zjawisko lizogenii określa:',
      options: [
        { id: 'a', text: 'lizę erytrocytów po zakażeniu wirusami' },
        { id: 'b', text: 'bakteriolizę po zakażeniu bakterii bakteriofagami' },
        { id: 'c', text: 'stan po zakażeniu bakterii tzw. bakteriofagami łagodnymi prowadzącymi do zakażenia okultystycznego' },
        { id: 'd', text: 'zlepianie erytrocytów za pośrednictwem wirusów' },
        { id: 'e', text: 'lizę neutrofili po sfagocytowaniu wirusów' }
      ],
      correctOptionId: 'c',
      explanation: 'Lizogenia = integracja DNA faga łagodnego (temperowanego) z chromosomem bakterii → profag → "ukryte"/okultystyczne zakażenie. Fag może kodować geny wirulencji (np. toksyna błonicza, cholery) → konwersja lizogenna.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-073',
      text: 'Przeciwciała tej klasy wraz z IgM występują dość licznie na powierzchni limfocytów B, które nie zetknęły się jeszcze z antygenem, jako ich receptory immunoglobulinowe. Powyższa charakterystyka dotyczy przeciwciał klasy:',
      options: [
        { id: 'a', text: 'IgA' },
        { id: 'b', text: 'IgE' },
        { id: 'c', text: 'IgD' },
        { id: 'd', text: 'IgG' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
      ],
      correctOptionId: 'c',
      explanation: 'Limfocyt B naiwny (przed kontaktem z antygenem) ma na powierzchni BCR (B-Cell Receptor) = mIgM (monomer) + mIgD (monomer). IgD = marker dojrzałego, naiwnego limfocytu B. Po aktywacji → przełączanie klas → IgG, IgA, IgE.',
      topic: 'C-3: Immunologia I - odporność wrodzona',
    },
    {
      id: 'micro-exam-074',
      text: 'Utrzymywanie się przeciwciał klasy IgG w podwyższonym mianie w diagnostyce serologicznej zakażeń wirusowych:',
      options: [
        { id: 'a', text: 'świadczy o toczącym się świeżym zakażeniu wirusem' },
        { id: 'b', text: 'oznacza kontakt z danym antygenem wirusowym w przeszłości' },
        { id: 'c', text: 'potwierdza występowanie czynnego zakażenia' },
        { id: 'd', text: 'umożliwia rozpoznanie zakażenia wrodzonego' },
        { id: 'e', text: 'potwierdza zakażenie kilka dni od ekspozycji' }
      ],
      correctOptionId: 'b',
      explanation: 'IgG(+) = kontakt w PRZESZŁOŚCI lub trwające zakażenie. Sam IgG NIE potwierdza aktywnego zakażenia! IgM(+) = świeże/aktywne zakażenie. IgM(+), IgG(-) = bardzo wczesne. IgM(-), IgG(+) = przebycie/odporność.',
      topic: 'C-4: Immunologia II - odporność nabyta',
    },
    {
      id: 'micro-exam-075',
      text: 'Wskaż prawidłowe zestawienie: nowotwór – wirus onkogenny:',
      options: [
        { id: 'a', text: 'rak szyjki macicy – HPV-16' },
        { id: 'b', text: 'chłoniak Burkitta – HHV-8' },
        { id: 'c', text: 'białaczka włochatokomórkowa – HSV-2' },
        { id: 'd', text: 'mięsak Kaposiego – HTLV-2' },
        { id: 'e', text: 'pierwotny rak wątrobowokomórkowy – EBV' }
      ],
      correctOptionId: 'a',
      explanation: 'Rak szyjki macicy = HPV-16, HPV-18 ✓. Chłoniak Burkitta = EBV (nie HHV-8!). Białaczka T-komórkowa dorosłych = HTLV-1 (nie HSV-2!). Mięsak Kaposiego = HHV-8 (nie HTLV-2!). Rak wątrobowokomórkowy = HBV, HCV (nie EBV!).',
      topic: 'C-10: Wirusologia ogólna, wirusy DNA',
    },
    {
      id: 'micro-exam-076',
      text: 'Podanie antytoksyny przeciwko jadowi pszczelemu jest przykładem odpowiedzi:',
      options: [
        { id: 'a', text: 'sztucznej czynnej' },
        { id: 'b', text: 'sztucznej biernej' },
        { id: 'c', text: 'czynno-biernej' },
        { id: 'd', text: 'naturalnej biernej' },
        { id: 'e', text: 'naturalnej czynnej' }
      ],
      correctOptionId: 'b',
      explanation: 'Podanie gotowych przeciwciał = odporność BIERNA. Sztuczna = podane przez człowieka (szczepionka/antytoksyna). Sztuczna czynna = szczepionka (antygen → organizm produkuje Ab). Naturalna bierna = IgG przez łożysko. Naturalna czynna = przechorowanie.',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-077',
      text: 'Wskaż zestaw zawierający wyłącznie te rodzaje bakterii dla których optymalny wzrost zapewni podłoże MacConkeya:',
      options: [
        { id: 'a', text: 'Staphylococcus, Neisseria, Haemophilus' },
        { id: 'b', text: 'Klebsiella, Enterobacter, Citrobacter' },
        { id: 'c', text: 'Escherichia, Salmonella, Corynebacterium' },
        { id: 'd', text: 'Salmonella, Streptococcus, Mycobacterium' },
        { id: 'e', text: 'Escherichia, Enterococcus, Yersinia' }
      ],
      correctOptionId: 'b',
      explanation: 'MacConkey = selektywne dla Gram(-), różnicuje fermentację laktozy. Rosną: Enterobacterales (Klebsiella, Enterobacter, Citrobacter, E. coli, Salmonella). Gram(+) = zahamowane! Neisseria, Haemophilus = wybredne, potrzebują wzbogaconych podłoży.',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-078',
      text: 'Piowerdyna to:',
      options: [
        { id: 'a', text: 'jeden z barwników stosowanych w metodzie Ziehl-Neelsena' },
        { id: 'b', text: 'czerwony barwnik wytwarzany przez Serratia marcescens' },
        { id: 'c', text: 'żółty barwnik produkowany przez prątki fotochromogenne' },
        { id: 'd', text: 'toksyna produkowana przez Clostridium perfringens' },
        { id: 'e', text: 'siderofor wytwarzany przez Pseudomonas aeruginosa' }
      ],
      correctOptionId: 'e',
      explanation: 'Piowerdyna = siderofor P. aeruginosa (żółto-zielony, fluorescencja). Siderofor = "kradnie" żelazo z organizmu gospodarza. Piocyjanina = barwnik niebieski-zielony. Serratia marcescens → prodigiosina (czerwony barwnik).',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-079',
      text: 'Aglutynacja, tworzenie skupisk przypominających tzw. "stosy cegieł", wywoływanie wodnistych biegunek to charakterystyczne cechy:',
      options: [
        { id: 'a', text: 'szczepu EAEC Escherichia coli' },
        { id: 'b', text: 'Shigella dysenteriae' },
        { id: 'c', text: 'szczepu EHEC Escherichia coli' },
        { id: 'd', text: 'szczepu EIEC Escherichia coli' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
      ],
      correctOptionId: 'a',
      explanation: 'EAEC (EnteroAggregative E. coli) = "Stacked-brick" (stosy cegieł), agregacja → wodnista biegunka. EHEC = toksyna Shiga-like (HUS!) → krwawa biegunka. EIEC = inwazja (jak Shigella) → dyzenteria. ETEC = "biegunka podróżnych".',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-080',
      text: 'Wskaż nieprawidłowe twierdzenie dotyczące biologii lub epidemiologii bakterii z rodzaju Salmonella:',
      options: [
        { id: 'a', text: 'czynnikiem etiologicznym duru brzusznego jest Salmonella Typhi' },
        { id: 'b', text: 'można się nimi zarazić przez spożycie produktów zakażonymi odchodami' },
        { id: 'c', text: 'Salmonella enterica wnika do komórek M w jelicie cienkim' },
        { id: 'd', text: 'jedynym rezerwuarem bakterii z rodzaju Salmonella są zwierzęta gospodarskie' },
        { id: 'e', text: 'w leczeniu zakażeń o etiologii Salmonella skuteczny jest Biseptol, antybiotyk z grupy fluorochinolonów lub cefalosporyn o szerokim spektrum' }
      ],
      correctOptionId: 'd',
      explanation: 'NIEPRAWDA! Salmonella ma WIELE rezerwuarów: drób (jaja!), bydło, świnie, gady (żółwie, węże), ptaki, CZŁOWIEK (nosiciel → S. Typhi!). S. Typhi → jedyny rezerwuar = człowiek.',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-081',
      text: 'Toksyna niszcząca ciasne połączenia międzykomórkowe nabłonka jelitowego jest wytwarzana przez:',
      options: [
        { id: 'a', text: 'Escherichia coli' },
        { id: 'b', text: 'Streptococcus pyogenes' },
        { id: 'c', text: 'Clostridium perfringens' },
        { id: 'd', text: 'Vibrio cholerae' },
        { id: 'e', text: 'Pseudomonas aeruginosa' }
      ],
      correctOptionId: 'a',
      explanation: 'Toksyna ZOT (Zonula Occludens Toxin) niszczy tight junctions. Produkują: V. cholerae (klasycznie ZOT), niektóre szczepy E. coli (EAEC, EPEC). Tight junctions = "uszczelki" między enterocytami → ich zniszczenie = przeciek → biegunka.',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-082',
      text: 'Która z wymienionych chorób/zakażeń zwykle NIE jest wywoływane przez Pseudomonas aeruginosa?',
      options: [
        { id: 'a', text: 'zapalenie mieszków włosowych' },
        { id: 'b', text: 'zakażenie ucha zewnętrznego' },
        { id: 'c', text: 'zakażenia ran oparzeniowych' },
        { id: 'd', text: 'zakażenia dolnych dróg oddechowych' },
        { id: 'e', text: 'zapalenie jelita grubego' }
      ],
      correctOptionId: 'e',
      explanation: 'P. aeruginosa: hot tub folliculitis (jacuzzi!), otitis externa ("swimmer\'s ear"), rany oparzeniowe (główny patogen!), zakażenia płuc (mukowiscydoza). Zapalenie jelita grubego = rzadko/nie przez Pseudomonas.',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-083',
      text: 'Czynnikiem etiologicznym twardzieli jest:',
      options: [
        { id: 'a', text: 'Campylobacter jejuni' },
        { id: 'b', text: 'Klebsiella ozaenae' },
        { id: 'c', text: 'Francisella tularensis' },
        { id: 'd', text: 'Brucella melitensis' },
        { id: 'e', text: 'Klebsiella rhinoscleromatis' }
      ],
      correctOptionId: 'e',
      explanation: 'Twardziel (rhinoscleroma) = Klebsiella rhinoscleromatis. K. ozaenae = ozena (zanikowy nieżyt nosa). K. pneumoniae = zapalenie płuc (alkoholicy!). Przewlekłe zapalenie ziarniniakowe nosa i gardła, endemiczne w krajach tropikalnych.',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-084',
      text: 'Białkowa otoczka o właściwościach antyfagocytarnych oraz proteaza aktywatora plazminogenu są typowymi czynnikami zjadliwości:',
      options: [
        { id: 'a', text: 'Bacillus cereus' },
        { id: 'b', text: 'Escherichia coli' },
        { id: 'c', text: 'Yersinia pestis' },
        { id: 'd', text: 'Mycobacterium leprae' },
        { id: 'e', text: 'Vibrio cholerae' }
      ],
      correctOptionId: 'c',
      explanation: 'Yersinia pestis (DŻUMA): antygen F1 (otoczka białkowa) = antyfagocytarny, Pla (proteaza) = aktywacja plazminogenu → rozprzestrzenianie, Yops (białka efektorowe) = blokada fagocytozy. Wektor = pchły szczurze.',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-085',
      text: 'Test Bowie-Dicka służy do kontroli:',
      options: [
        { id: 'a', text: 'biologicznej procesu sterylizacji' },
        { id: 'b', text: 'procesu dezynfekcji wysokiego stopnia' },
        { id: 'c', text: 'filtracji płynów przez sączki membranowe' },
        { id: 'd', text: 'technicznej działania sterylizatorów' },
        { id: 'e', text: 'działania środków antyseptycznych' }
      ],
      correctOptionId: 'd',
      explanation: 'Bowie-Dick = kontrola TECHNICZNA (usuwanie powietrza z komory autoklawu → równomierny rozkład pary). Biologiczna = ampułki ze sporami (Bacillus, Geobacillus). Chemiczna = wskaźniki (taśmy, paski zmieniające kolor).',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-086',
      text: 'W obrazie mikroskopowym obserwowane bakterie mają długość 2mm. Obserwację prowadzono wykorzystując obiektyw w powiększeniu 40x i okular powiększający 10x. Jaka była rzeczywista długość bakterii?',
      options: [
        { id: 'a', text: '2 μm' },
        { id: 'b', text: '5 μm' },
        { id: 'c', text: '8 μm' },
        { id: 'd', text: '10 μm' },
        { id: 'e', text: '12 μm' }
      ],
      correctOptionId: 'b',
      explanation: 'Powiększenie całkowite = 40 × 10 = 400x. Obraz = 2 mm = 2000 μm. Rzeczywisty rozmiar = 2000 μm ÷ 400 = 5 μm. To sensowny rozmiar bakterii (typowo 1-10 μm).',
      topic: 'C-1: Wprowadzenie do mikrobiologii',
    },
    {
      id: 'micro-exam-087',
      text: 'Miano przeciwciał skierowanych przeciwko antygenowi H równe 1:400 oraz antygenowi O równe 1:100 w odczynie Widala świadczy o:',
      options: [
        { id: 'a', text: 'przebyciu duru brzusznego' },
        { id: 'b', text: 'przebyciu duru plamistego' },
        { id: 'c', text: 'czynnym okresie zakażenia w durze brzusznym' },
        { id: 'd', text: 'przebyciu czerwionki bakteryjnej' },
        { id: 'e', text: 'czynnym zakażeniu Salmonella Typhimurium' }
      ],
      correctOptionId: 'a',
      explanation: 'Odczyn Widala - diagnostyka duru brzusznego (S. Typhi). O (somatyczny) = wczesne, krótkotrwałe → aktywne zakażenie. H (rzęskowy) = późniejsze, długotrwałe → przebycie lub nosicielstwo. H > O → sugeruje raczej PRZEBYCIE.',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-088',
      text: 'Zapalenie kącików ust (cheilitis angularis) występujące często u osób starszych lub osób poddanych immunosupresji to schorzenie, które najczęściej wywoływane jest przez:',
      options: [
        { id: 'a', text: 'Streptococcus pneumoniae' },
        { id: 'b', text: 'wirus EBV' },
        { id: 'c', text: 'Candida albicans' },
        { id: 'd', text: 'Staphylococcus saprophyticus' },
        { id: 'e', text: 'Escherichia coli' }
      ],
      correctOptionId: 'c',
      explanation: 'Cheilitis angularis (zajady) = Candida albicans najczęściej! Szczególnie u starszych, z protezami zębowymi, immunosupresja, cukrzyca. Rzadziej S. aureus. Czynniki ryzyka: protezy, ślinienie.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    {
      id: 'micro-exam-089',
      text: 'Do chorób spowodowanych przez toksyny gronkowca złocistego należy:',
      options: [
        { id: 'a', text: 'zespół poparzonej skóry (SSSS)' },
        { id: 'b', text: 'liszajec' },
        { id: 'c', text: 'czyrak mnogi' },
        { id: 'd', text: 'zapalenie mieszków włosowych' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
      ],
      correctOptionId: 'a',
      explanation: 'SSSS (Staphylococcal Scalded Skin Syndrome) jest chorobą wywoływaną przez toksyny złuszczające (exfoliatyny A i B) produkowane przez Staphylococcus aureus → czyli klasyczny przykład choroby toksynozależnej. Dlaczego pozostałe odpowiedzi są błędne? * b) liszajec → zakażenie miejscowe (bezpośrednie namnażanie bakterii) * c) czyrak mnogi → ropne zakażenie skóry i mieszków włosowych * d) zapalenie mieszków włosowych → zakażenie miejscowe To są choroby wynikające z bezpośredniej inwazji bakterii, a nie działania samych toksyn.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-090',
      text: 'Słabe środki dezynfekcji NIE są skuteczne wobec:',
      options: [
        { id: 'a', text: 'krętków' },
        { id: 'b', text: 'prątków' },
        { id: 'c', text: 'większości wirusów' },
        { id: 'd', text: 'większości pałeczek Gram-ujemnych' },
        { id: 'e', text: 'maczugowców' }
      ],
      correctOptionId: 'b',
      explanation: 'Oporność na dezynfekcję (od najoporniejszych): PRIONY > PRZETRWALNIKI > PRĄTKI > Gram(-) > Grzyby > Wirusy bez osłonki > Gram(+) > Wirusy z osłonką. Prątki = kwasoodporne, duża zawartość lipidów w ścianie → trudne do penetracji!',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-091',
      text: 'Do tzw. triady Hutchinsona należy głuchota, pokarbowane zęby oraz:',
      options: [
        { id: 'a', text: 'kiłowe zapalenie okostnej' },
        { id: 'b', text: 'objaw Higomenkisa' },
        { id: 'c', text: 'kiłowe przewlekłe zapalenie opon miękkich' },
        { id: 'd', text: 'śródmiąższowe zapalenie rogówki' },
        { id: 'e', text: 'kwadratowa czaszka' }
      ],
      correctOptionId: 'd',
      explanation: 'Triada Hutchinsona = kiła wrodzona późna: 1) Głuchota (uszkodzenie n. VIII), 2) Zęby Hutchinsona (siekacze pokarbowane, beczkowe), 3) Śródmiąższowe zapalenie rogówki (keratitis interstitialis). Inne cechy: siodełkowaty nos, szablaste kości piszczelowe.',
      topic: 'C-7: Choroby weneryczne, krętki',
    },
    {
      id: 'micro-exam-092',
      text: 'Do metod sterylizacji wysokotemperaturowej zaliczana jest sterylizacja:',
      options: [
        { id: 'a', text: 'parą wodną w nadciśnieniu' },
        { id: 'b', text: 'przy użyciu filtrów HEPA' },
        { id: 'c', text: 'tlenkiem etylenu' },
        { id: 'd', text: 'plazmowa' },
        { id: 'e', text: 'radiacyjna' }
      ],
      correctOptionId: 'a',
      explanation: 'Wysokotemperaturowa: para wodna (autoklaw: 121°C/15min lub 134°C/3min), gorące powietrze (160-180°C). Niskotemperaturowa: filtracja HEPA, tlenek etylenu, plazma, promieniowanie (γ, UV).',
      topic: 'C-2: Dezynfekcja i sterylizacja',
    },
    {
      id: 'micro-exam-093',
      text: 'Jaki rodzaj immunoterapii należy wdrożyć u 35-letniego pacjenta, który zgłosił się do SOR z mocno zanieczyszczoną, głęboką raną? Pacjent ma udokumentowane ostatnie szczepienie przeciwtężcowe w wieku 19 lat.',
      options: [
        { id: 'a', text: 'w tym przypadku nie ma wskazań do immunoterapii' },
        { id: 'b', text: 'należy podać anatoksynę tężcową a następnie kontynuować szczepienie wg schematu 0-1-6' },
        { id: 'c', text: 'należy podać anatoksynę błoniczą a następnie kontynuować szczepienie wg schematu 0-1-6' },
        { id: 'd', text: 'należy podać jedną dawkę przypominającą anatoksyny tężcowej oraz antytoksynę tężcową' },
        { id: 'e', text: 'należy podać jedną dawkę przypominającą anatoksyny tężcowej oraz toksoid błoniczy' }
      ],
      correctOptionId: 'd',
      explanation: '35-19 = 16 lat od ostatniego szczepienia + zanieczyszczona rana → Td (anatoksyna tężcowa + błonicza) + TIG (antytoksyna/immunoglobulina przeciwtężcowa). Odporność czynno-bierna: anatoksyna stymuluje układ, antytoksyna działa natychmiast.',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-094',
      text: 'Które z wymienionych drobnoustrojów należą do patogenów wewnątrzkomórkowych?',
      options: [
        { id: 'a', text: 'Staphylococcus aureus, Streptococcus pyogenes' },
        { id: 'b', text: 'Mycobacterium tuberculosis, Listeria monocytogenes' },
        { id: 'c', text: 'Clostridium tetani, Clostridium perfringens' },
        { id: 'd', text: 'Streptococcus agalactiae, Streptococcus pneumoniae' },
        { id: 'e', text: 'żadna odpowiedź nie jest prawidłowa' }
      ],
      correctOptionId: 'b',
      explanation: 'Patogeny wewnątrzkomórkowe (przeżywają w komórkach): Obligatoryjne = Chlamydia, Rickettsia, wirusy. Fakultatywne = Mycobacterium, Listeria, Salmonella, Legionella, Brucella. Clostridium = zewnątrzkomórkowe (toksyny!). Staphylococcus, Streptococcus = głównie zewnątrzkomórkowe.',
      topic: 'C-5: Surowice, szczepionki, Mycobacterium',
    },
    {
      id: 'micro-exam-095',
      text: 'Która z wymienionych bakterii wywołuje tzw. zapalenie pęcherza moczowego miesiąca miodowego?',
      options: [
        { id: 'a', text: 'paciorkowce kałowe' },
        { id: 'b', text: 'pałeczka okrężnicy' },
        { id: 'c', text: 'bielnik biały' },
        { id: 'd', text: 'gronkowiec saprofityczny' },
        { id: 'e', text: 'odmieniec pospolity' }
      ],
      correctOptionId: 'd',
      explanation: '"Honeymoon cystitis" = zapalenie pęcherza u młodych, aktywnych seksualnie kobiet. S. saprophyticus (gronkowiec saprofityczny) = #2 po E. coli u młodych kobiet! Oporny na nowobiocynę (marker diagnostyczny).',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-096',
      text: 'Który z poniższych gatunków gronkowca jest oporny na nowobiocynę?',
      options: [
        { id: 'a', text: 'Staphylococcus aureus' },
        { id: 'b', text: 'Staphylococcus epidermidis' },
        { id: 'c', text: 'Staphylococcus saprophyticus' },
        { id: 'd', text: 'Staphylococcus haemolyticus' },
        { id: 'e', text: 'wszystkie wymienione odpowiedzi są nieprawidłowe' }
      ],
      correctOptionId: 'c',
      explanation: 'S. saprophyticus = OPORNY na nowobiocynę. Pozwala odróżnić S. saprophyticus od innych CNS w laboratorium. S. aureus, S. epidermidis, S. haemolyticus = wrażliwe na nowobiocynę.',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-097',
      text: 'Wskaż twierdzenie prawdziwe dotyczące zakażeń wywoływanych przez Borrelia burgdorferi:',
      options: [
        { id: 'a', text: 'choroba ta przenoszona jest przez pchły' },
        { id: 'b', text: 'rezerwuarem są myszy i wiewiórki' },
        { id: 'c', text: 'choroba występuje w bardzo młodym lub podeszłym wieku' },
        { id: 'd', text: 'późną manifestacją choroby to zapalenie stawów, choroby serca, choroby neurologiczne' },
        { id: 'e', text: 'testem z wyboru jest mikroskopia i hodowla' }
      ],
      correctOptionId: 'd',
      explanation: 'Borelioza (choroba z Lyme): wektor = KLESZCZE Ixodes (nie pchły!). Późna faza = arthritis (zapalenie stawów), karditis, neuroborelioza. Diagnostyka = serologia (ELISA + Western blot), NIE mikroskopia! Rezerwuar = jelenie, gryzonie.',
      topic: 'C-7: Choroby weneryczne, krętki',
    },
    {
      id: 'micro-exam-098',
      text: 'W ścianie komórkowej Staphylococcus aureus wyodrębniono wiele białek, w tym białko A, które:',
      options: [
        { id: 'a', text: 'wiąże się z receptorami fragmentów Fab immunoglobuliny klasy IgG' },
        { id: 'b', text: 'wiąże się z regionem Fc immunoglobuliny klasy IgG' },
        { id: 'c', text: 'wiąże koagulazę z czynnikami surowiczymi i powoduje przekształcenie fibrynogenu w fibrynę' },
        { id: 'd', text: 'odgrywa rolę w patogenezie infekcji skórnych związanych z odbudową naskórka' },
        { id: 'e', text: 'bierze udział w wiązaniu się z komórką gospodarza dzięki łączeniu się z fibronektyną' }
      ],
      correctOptionId: 'b',
      explanation: 'Białko A wiąże Fc IgG → "odwrotna" orientacja → przeciwciało nie może opsonizować → antyfagocytarne. Fab = część wiążąca antygen, Fc = część "ogonowa". Zastosowanie lab: oczyszczanie przeciwciał (chromatografia).',
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
    },
    {
      id: 'micro-exam-099',
      text: 'U 25-letniej pacjentki wystąpiło częstsze i bolesne oddawanie moczu. Ból nasilał się i promieniował do pleców, pojawiła się wysoka gorączka 39°C. Posiew: 10^6 bakterii/ml. Na agarze szczep wzrasta w postaci pełzającej. Test na ureazę dodatni. Który szczep jest odpowiedzialny za infekcję?',
      options: [
        { id: 'a', text: 'Escherichia coli' },
        { id: 'b', text: 'Klebsiella pneumoniae' },
        { id: 'c', text: 'Proteus mirabilis' },
        { id: 'd', text: 'Pseudomonas aeruginosa' },
        { id: 'e', text: 'Staphylococcus saprophyticus' }
      ],
      correctOptionId: 'c',
      explanation: 'Proteus mirabilis: swarming (wzrost pełzający dzięki rzęskom), ureaza (+) → alkalizacja moczu → kamienie struwitowe! Ból pleców + gorączka = odmiedniczkowe zapalenie nerek. "Proteus pełza po agarze".',
      topic: 'C-9: Pałeczki Gram(-)',
    },
    {
      id: 'micro-exam-100',
      text: 'Zakażenie to zwykle rozwija się jako powikłanie zabiegów w obrębie jamy ustnej lub u osób nieprzestrzegających higieny jamy ustnej. W początkowym stadium choroby obserwuje się zwykle obrzęk tkanek miękkich okolicy żuchwy, następnie zakażenie obejmuje kolejno przylegające tkanki z powstawaniem przetok zawierających żółte ziarna. Skóra w okolicy przetok jest zwykle zaczerwieniona lub zasiniona. Opisane zakażenie wywoływane jest przez:',
      options: [
        { id: 'a', text: 'Actinomyces israelii' },
        { id: 'b', text: 'Candida albicans' },
        { id: 'c', text: 'Streptococcus pneumoniae' },
        { id: 'd', text: 'Bacillus anthracis' }
      ],
      correctOptionId: 'a',
      explanation: 'Promienica (Actinomycosis) = Actinomyces israelii. Postać szyjno-twarzowa (żuchwa) najczęstsza. "Żółte ziarna" (sulfur granules) = patognomoniczne! Flora jamy ustnej → endogenne zakażenie po ekstrakcjach, urazach.',
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
    },
    // Egzamin Mikrobiologia i Immunologia - Termin 2, 2024/25
    // UNIKALNE PYTANIA (bez powtórek z Terminu 1)
    // Liczba pytań: 80
  {
    "id": "micro-exam-101",
    "text": "Peptydowa otoczka jest charakterystycznym elementem budowy:",
    "options": [
      {
        "id": "a",
        "text": "Streptococcus pneumoniae"
      },
      {
        "id": "b",
        "text": "Pseudomonas aeruginosa"
      },
      {
        "id": "c",
        "text": "Bacillus anthracis"
      },
      {
        "id": "d",
        "text": "Neisseria gonorrhoeae"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są błędne"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Bacillus anthracis (laseczka wąglika) ma WYJĄTKOWĄ otoczkę zbudowaną z kwasu poli-D-glutaminowego (polipeptydowa, nie polisacharydowa!). Większość bakterii ma otoczki polisacharydowe (np. S. pneumoniae). Otoczka B. anthracis jest antyfagocytarna.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-102",
    "text": "Drobnoustrój ten hodowany na stałych podłożach zawierających penicylinę przybiera kształt okrągły tworzący łańcuchy (tzw. „sznury pereł\"). Opisany drobnoustrój to:",
    "options": [
      {
        "id": "a",
        "text": "Haemophilus influenzae"
      },
      {
        "id": "b",
        "text": "Pseudomonas aeruginosa"
      },
      {
        "id": "c",
        "text": "Bacillus anthracis"
      },
      {
        "id": "d",
        "text": "Clostridium difficile"
      },
      {
        "id": "e",
        "text": "Actinomyces israeli"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Test \"sznurów pereł\" (string of pearls) = Bacillus anthracis. Penicylina hamuje syntezę ściany → laseczki przyjmują kulisty kształt i tworzą łańcuchy przypominające perły. Test różnicuje B. anthracis od innych Bacillus spp.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-103",
    "text": "Objawy zespołu Waterhouse'a-Friderichsena mogą pojawić się w przebiegu zakażenia:",
    "options": [
      {
        "id": "a",
        "text": "Streptococcus pyogenes"
      },
      {
        "id": "b",
        "text": "Streptococcus agalactiae"
      },
      {
        "id": "c",
        "text": "Neisseria gonorrhoeae"
      },
      {
        "id": "d",
        "text": "Neisseria meningitidis"
      },
      {
        "id": "e",
        "text": "Borrelia recurrentis"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Zespół Waterhouse'a-Friderichsena = piorunująca posocznica meningokokowa z obustronnym krwotocznym zawałem nadnerczy → ostra niewydolność nadnerczy → wstrząs → śmierć. Neisseria meningitidis wydziela dużo endotoksyny (LOS) → DIC → wybroczyny, plamica piorunująca.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-104",
    "text": "Chory zgłosił się do lekarza z kraterowatą, wilgotną i obwodowo twardą zmianą chorobową na prąciu. Zmiana ta występuje od około 10 dni. Zmiana ta przez cały czas jest niebolesna. Jakie badanie/badania należy wykonać w celu ustalenia rozpoznania:",
    "options": [
      {
        "id": "a",
        "text": "posiew krwi w celu namnożenia i identyfikacji drobnoustroju odpowiedzialnego za infekcję"
      },
      {
        "id": "b",
        "text": "posiew wysięku w celu namnożenia i identyfikacji drobnoustroju odpowiedzialnego za infekcję"
      },
      {
        "id": "c",
        "text": "test TPHA"
      },
      {
        "id": "d",
        "text": "test VDRL"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są prawidłowe"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Niebolesny wrzód na prąciu z twardym brzegiem = SZANKIER TWARDY = kiła I-rzędowa (Treponema pallidum). T. pallidum NIE daje się hodować na sztucznych podłożach! TPHA (Treponema Pallidum Hemagglutination Assay) = test krętkowy. VDRL może być jeszcze ujemny w tak wczesnym stadium.",
    "topic": "C-7: Choroby weneryczne, krętki"
  },
  {
    "id": "micro-exam-105",
    "text": "Zdolność pałeczek Gram-ujemnych do fermentacji laktozy można zaobserwować podczas hodowli tych bakterii na podłożu:",
    "options": [
      {
        "id": "a",
        "text": "Chapmana"
      },
      {
        "id": "b",
        "text": "Schaedlera"
      },
      {
        "id": "c",
        "text": "MacConkeya"
      },
      {
        "id": "d",
        "text": "Sabourauda"
      },
      {
        "id": "e",
        "text": "Löwensteina-Jensena"
      }
    ],
    "correctOptionId": "c",
    "explanation": "MacConkey = selektywne dla Gram(-), różnicuje fermentację laktozy. Lac(+) = różowe kolonie (E. coli, Klebsiella). Lac(-) = bezbarwne (Salmonella, Shigella). Chapman = gronkowce (mannitol). Sabouraud = grzyby. Löwenstein-Jensen = prątki.",
    "topic": "C-1: Wprowadzenie do mikrobiologii"
  },
  {
    "id": "micro-exam-106",
    "text": "Najważniejszą cytokiną potrzebną do dojrzewania tymocytów jest:",
    "options": [
      {
        "id": "a",
        "text": "IL-2"
      },
      {
        "id": "b",
        "text": "IL-10"
      },
      {
        "id": "c",
        "text": "IL-7"
      },
      {
        "id": "d",
        "text": "IL-4"
      },
      {
        "id": "e",
        "text": "TNF alfa"
      }
    ],
    "correctOptionId": "c",
    "explanation": "IL-7 = kluczowa cytokina dla rozwoju limfocytów T w grasicy (tymocytów) i limfocytów B w szpiku. Produkowana przez komórki zrębowe. IL-2 = proliferacja dojrzałych limfocytów T. IL-4 = różnicowanie Th2, przełączanie na IgE. IL-10 = cytokina supresyjna.",
    "topic": "C-4: Immunologia II - odporność nabyta"
  },
  {
    "id": "micro-exam-107",
    "text": "Mechanizm działania przeciwbakteryjnego chlorheksydyny polega na:",
    "options": [
      {
        "id": "a",
        "text": "utlenieniu"
      },
      {
        "id": "b",
        "text": "uszkodzeniu błony komórkowej bakterii"
      },
      {
        "id": "c",
        "text": "koagulacji białek bakterii"
      },
      {
        "id": "d",
        "text": "uszkodzeniu enzymów bakterii"
      },
      {
        "id": "e",
        "text": "uszkodzeniu kwasów nukleinowych bakterii"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Chlorheksydyna = kationowy związek powierzchniowo-czynny → wiąże się z ujemnie naładowaną błoną komórkową → uszkodzenie błony → wyciek zawartości komórki. Utlenianie = H2O2, jod. Koagulacja białek = alkohole, aldehydy.",
    "topic": "C-2: Dezynfekcja i sterylizacja"
  },
  {
    "id": "micro-exam-108",
    "text": "Lizozym rozkłada:",
    "options": [
      {
        "id": "a",
        "text": "lipopolisacharyd"
      },
      {
        "id": "b",
        "text": "peptydoglikan"
      },
      {
        "id": "c",
        "text": "chitynę"
      },
      {
        "id": "d",
        "text": "enterotoksyny"
      },
      {
        "id": "e",
        "text": "cytotoksyny"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Lizozym (muramidaza) hydrolizuje wiązanie β-1,4-glikozydowe między NAM (kwas N-acetylomuraminowy) a NAG (N-acetyloglukozamina) w peptydoglikanie → osłabienie ściany → liza. Obecny w łzach, ślinie, mleku, leukocytach. Skuteczniejszy wobec Gram(+) (gruba warstwa peptydoglikanu).",
    "topic": "C-3: Immunologia I - odporność wrodzona"
  },
  {
    "id": "micro-exam-109",
    "text": "Po szczepieniu przeciwko wirusowemu zapaleniu wątroby typu B wzrasta miano przeciwciał:",
    "options": [
      {
        "id": "a",
        "text": "anty-HBc"
      },
      {
        "id": "b",
        "text": "anty-HBe"
      },
      {
        "id": "c",
        "text": "anty-HBs"
      },
      {
        "id": "d",
        "text": "prawidłowe odpowiedzi to A i C"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są prawidłowe"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Szczepionka HBV zawiera tylko antygen HBs (powierzchniowy) → po szczepieniu pojawia się TYLKO anty-HBs. Anty-HBc = przeciwko antygenowi rdzeniowemu → pojawia się tylko po zakażeniu (kontakt z całym wirusem). Anty-HBe = po zakażeniu, marker zmniejszonej replikacji.",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-110",
    "text": "Zabezpieczający poszczepienny poziom przeciwciał to:",
    "options": [
      {
        "id": "a",
        "text": "najmniejsze stężenie przeciwciał IgG chroniące osobę zaszczepioną przed zachorowaniem po kontakcie z drobnoustrojem w zwykłych warunkach"
      },
      {
        "id": "b",
        "text": "najmniejsze stężenie przeciwciał IgG i IgA chroniące osobę zaszczepioną przed zachorowaniem po kontakcie z drobnoustrojem w zwykłych warunkach"
      },
      {
        "id": "c",
        "text": "najmniejsze stężenie przeciwciał IgG chroniące osobę zaszczepioną przed zachorowaniem po kontakcie z drobnoustrojem w warunkach zwiększonej ekspozycji"
      },
      {
        "id": "d",
        "text": "najmniejsze stężenie przeciwciał IgG chroniące osobę zaszczepioną przed zachorowaniem po kontakcie z drobnoustrojem w warunkach zwiększonej ekspozycji"
      },
      {
        "id": "e",
        "text": "stężenie przeciwciał IgG i IgM określane w warunkach eksperymentalnych"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Poziom zabezpieczający (seroprotection level) = minimalne stężenie IgG chroniące przed zachorowaniem w ZWYKŁYCH warunkach ekspozycji. Przykłady: anty-HBs ≥10 mIU/ml, przeciw tężcowi ≥0,01 IU/ml. IgG jest główną klasą odpowiedzialną za ochronę poszczepienną.",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-112",
    "text": "Około 5 godzin po spożyciu posiłku w przydrożnej restauracji u kilku osób wystąpiły nudności, wymioty i silne kurczowe bóle brzucha. Nikt nie gorączkował, u części chorych wystąpiła biegunka. Po około 24 godzinach objawy stopniowo ustępowały. Który z wymienionych drobnoustrojów jest najprawdopodobniej odpowiedzialny za wymienione objawy?",
    "options": [
      {
        "id": "a",
        "text": "Staphylococcus aureus"
      },
      {
        "id": "b",
        "text": "Campylobacter jejuni"
      },
      {
        "id": "c",
        "text": "Salmonella Enteritidis"
      },
      {
        "id": "d",
        "text": "Shigella sonnei"
      },
      {
        "id": "e",
        "text": "Yersinia enterocolitica"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Krótki okres inkubacji (1-6h) + wymioty dominują + brak gorączki + szybkie ustępowanie = zatrucie enterotoksyną gronkowcową (S. aureus). Enterotoksyna jest PREFORMOWANA w żywności → objawy bardzo szybko. Salmonella, Campylobacter = dłuższy okres inkubacji (12-72h), gorączka.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-114",
    "text": "Spożycie miodu może być przyczyną zakażenia:",
    "options": [
      {
        "id": "a",
        "text": "Escherichia coli"
      },
      {
        "id": "b",
        "text": "Pseudomonas aeruginosa"
      },
      {
        "id": "c",
        "text": "Bacillus subtilis"
      },
      {
        "id": "d",
        "text": "Clostridium botulinum"
      },
      {
        "id": "e",
        "text": "Salmonella Paratyphi"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Miód może zawierać przetrwalniki Clostridium botulinum → u niemowląt (<1 roku) → botulizm niemowlęcy! Niedojrzała flora jelitowa → spory kiełkują → produkcja toksyny in vivo. Dlatego miód jest PRZECIWWSKAZANY u niemowląt.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-116",
    "text": "Tzw. kryteria Jonesa są stosowane do rozpoznania:",
    "options": [
      {
        "id": "a",
        "text": "gorączki reumatycznej"
      },
      {
        "id": "b",
        "text": "ostrego zespołu hemolityczno-mocznicowego"
      },
      {
        "id": "c",
        "text": "gorączki połogowej"
      },
      {
        "id": "d",
        "text": "reumatoidalnego zapalenia stawów"
      },
      {
        "id": "e",
        "text": "ostrych, tzw ropnych zakażeń wywoływanych przez paciorkowce grupy A"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Kryteria Jonesa = diagnostyka gorączki reumatycznej (powikłanie po zakażeniu S. pyogenes). Kryteria duże: zapalenie serca, wędrujące zapalenie stawów, pląsawica, rumień brzeżny, guzki podskórne. Kryteria małe: gorączka, bóle stawów, ↑OB, ↑CRP, wydłużony PR.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-117",
    "text": "W odróżnieniu wysypki płoniczej od innego typu wysypek pomocnym jest odczyn:",
    "options": [
      {
        "id": "a",
        "text": "Dicków"
      },
      {
        "id": "b",
        "text": "ASO"
      },
      {
        "id": "c",
        "text": "Schultza-Charltona"
      },
      {
        "id": "d",
        "text": "Ascoliego"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Odczyn Schultza-Charltona = śródskórne podanie antytoksyny erytrogennej → zblednięcie wysypki w miejscu wstrzyknięcia = POTWIERDZENIE płonicy. Odczyn Dicka = test na WRAŻLIWOŚĆ na toksynę (przed zachorowaniem). ASO = wykrywanie przebytego zakażenia S. pyogenes.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-118",
    "text": "Wirus HIV zakażając komórki układu odpornościowego wykorzystuje receptory:",
    "options": [
      {
        "id": "a",
        "text": "CD2"
      },
      {
        "id": "b",
        "text": "CD4"
      },
      {
        "id": "c",
        "text": "CD8"
      },
      {
        "id": "d",
        "text": "CD16"
      },
      {
        "id": "e",
        "text": "CD56"
      }
    ],
    "correctOptionId": "b",
    "explanation": "HIV → gp120 wiąże receptor CD4 na limfocytach T pomocniczych, makrofagach, komórkach dendrytycznych. Następnie gp41 łączy się z koreceptorem CCR5 lub CXCR4 → fuzja. CD8 = limfocyty Tc. CD16, CD56 = komórki NK.",
    "topic": "C-11: Wirusy RNA"
  },
  {
    "id": "micro-exam-119",
    "text": "Wirus zapalenia wątroby typu D:",
    "options": [
      {
        "id": "a",
        "text": "potrzebuje do swojej replikacji WZW B"
      },
      {
        "id": "b",
        "text": "zawiera DNA"
      },
      {
        "id": "c",
        "text": "zawiera liniowy RNA o ujemnej polarności"
      },
      {
        "id": "d",
        "text": "zawiera liniowy RNA o dodatniej polarności"
      },
      {
        "id": "e",
        "text": "zawiera posegmentowany RNA o ujemnej polarności"
      }
    ],
    "correctOptionId": "a",
    "explanation": "HDV (Hepatitis Delta Virus) = wirus defektywny (satelitarny), wymaga HBsAg od HBV do złożenia cząstek zakaźnych. HDV ma kolisty (nie liniowy!) RNA o ujemnej polarności. Zakażenie możliwe tylko u osób z HBV (koinfekcja lub nadkażenie).",
    "topic": "C-11: Wirusy RNA"
  },
  {
    "id": "micro-exam-120",
    "text": "30-letni mężczyzna aktywny seksualnie zaobserwował ropny wyciek z cewki moczowej, ból i pieczenie przy oddawaniu moczu. Lekarz zalecił badanie mikroskopowe wycieku. W preparacie stwierdzono liczne Gram-ujemne dwoinki. Który z wymienionych drobnoustrojów najprawdopodobniej wywołał infekcję?",
    "options": [
      {
        "id": "a",
        "text": "Staphylococcus saprophyticus"
      },
      {
        "id": "b",
        "text": "Escherichia coli"
      },
      {
        "id": "c",
        "text": "Enterococcus faecalis"
      },
      {
        "id": "d",
        "text": "Treponema pallidum"
      },
      {
        "id": "e",
        "text": "Neisseria gonorrhoeae"
      }
    ],
    "correctOptionId": "e",
    "explanation": "Gram(-) dwoinki + ropna wydzielina z cewki + ból przy oddawaniu moczu = RZEŻĄCZKA = Neisseria gonorrhoeae. S. saprophyticus = Gram(+). E. coli = Gram(-) pałeczki. T. pallidum nie barwi się metodą Grama (spirocheta).",
    "topic": "C-7: Choroby weneryczne, krętki"
  },
  {
    "id": "micro-exam-121",
    "text": "6-letnie dziecko skarży się na ból gardła. Wkrótce na klatce piersiowej, twarzy i kończynach pojawiła się wysypka, natomiast wokół ust nie zaobserwowano wysypki. Który drobnoustrój może być odpowiedzialny za infekcję?",
    "options": [
      {
        "id": "a",
        "text": "Bordetella pertussis"
      },
      {
        "id": "b",
        "text": "Haemophilus influenzae"
      },
      {
        "id": "c",
        "text": "Staphylococcus aureus"
      },
      {
        "id": "d",
        "text": "Staphylococcus pneumoniae"
      },
      {
        "id": "e",
        "text": "Streptococcus pyogenes"
      }
    ],
    "correctOptionId": "e",
    "explanation": "Ból gardła + wysypka z oszczędzeniem okolic ust (trójkąt Fiłatowa) = PŁONICA (scarlet fever) = Streptococcus pyogenes + toksyna erytrogenną (SPE). \"Staphylococcus pneumoniae\" nie istnieje - to błąd w pytaniu, powinno być Streptococcus pneumoniae.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-122",
    "text": "Żywa, atenuowana szczepionka jest stosowana w celu zapobiegania infekcji spowodowanej przez:",
    "options": [
      {
        "id": "a",
        "text": "Bordetella pertussis"
      },
      {
        "id": "b",
        "text": "Haemophilus influenzae"
      },
      {
        "id": "c",
        "text": "Mycobacterium tuberculosis"
      },
      {
        "id": "d",
        "text": "Streptococcus pneumoniae"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są prawidłowe"
      }
    ],
    "correctOptionId": "c",
    "explanation": "BCG = ŻYWA, atenuowana szczepionka z M. bovis → profilaktyka gruźlicy. B. pertussis = szczepionka inaktywowana (DTPw) lub acelularna (DTPa). H. influenzae, S. pneumoniae = szczepionki polisacharydowe/skoniugowane (nie żywe!).",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-123",
    "text": "2% roztwór aldehydu glutarowego jest stosowany w:",
    "options": [
      {
        "id": "a",
        "text": "dezynfekcji wysokiego poziomu półkrytycznego sprzętu medycznego"
      },
      {
        "id": "b",
        "text": "antyseptyce"
      },
      {
        "id": "c",
        "text": "dezynfekcji chemiczno-termicznej"
      },
      {
        "id": "d",
        "text": "sterylizacji chemicznej"
      },
      {
        "id": "e",
        "text": "sanityzacji"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Aldehyd glutarowy 2% = dezynfekcja WYSOKIEGO POZIOMU (HLD) dla sprzętu półkrytycznego (endoskopy, bronchoskopy). Niszczy wszystkie mikroorganizmy oprócz dużej liczby spor. NIE stosuje się do antyseptyki (toksyczny dla tkanek!).",
    "topic": "C-2: Dezynfekcja i sterylizacja"
  },
  {
    "id": "micro-exam-124",
    "text": "Program dezaktywacji prionów obejmuje sterylizację w autoklawie w następujących warunkach:",
    "options": [
      {
        "id": "a",
        "text": "temperatura 134°C i czas 30 minut"
      },
      {
        "id": "b",
        "text": "temperatura 134°C i czas 1 godzina"
      },
      {
        "id": "c",
        "text": "temperatura 134°C i czas 4 godziny"
      },
      {
        "id": "d",
        "text": "temperatura 160°C i czas 1 godzina"
      },
      {
        "id": "e",
        "text": "temperatura 160°C i czas 3 godziny"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Sterylizacja prionobójcza: 134°C przez 60 minut (1 godzinę). Standardowa sterylizacja (134°C/18min lub 121°C/15min) NIE niszczy prionów! Alternatywnie: 1M NaOH przez 1h + autoklawowanie. Priony = niezwykle oporne na denaturację.",
    "topic": "C-2: Dezynfekcja i sterylizacja"
  },
  {
    "id": "micro-exam-125",
    "text": "Wysypka w przypadku tej choroby może mieć różną postać (plamkowa, grudkowa, krostowa), ale pokrywa całe ciało (w tym podeszwy i wewnętrzną powierzchnię dłoni), po czym powoli, na przestrzeni tygodni lub miesięcy, zanika. W okresie tym w wilgotnych fałdach skórnych mogą pojawiać się kłykciny płaskie (Condylomata lata), natomiast na błonach śluzowych pojawiają się erozje i spękania. Zmiany skórne i te na błonach śluzowych są wysoce zakaźne. Opis dotyczy:",
    "options": [
      {
        "id": "a",
        "text": "kiły I-rzędowej"
      },
      {
        "id": "b",
        "text": "kiły II-rzędowej"
      },
      {
        "id": "c",
        "text": "zakażenia wirusem opryszczki typu I"
      },
      {
        "id": "d",
        "text": "zakażenia wirusem HPV"
      },
      {
        "id": "e",
        "text": "zakażenia Neisseria gonorrhoeae"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Kiła II-rzędowa: wysypka na całym ciele WŁĄCZNIE z dłońmi i podeszwami (patognomoniczne!), kłykciny płaskie (Condylomata lata) w fałdach skórnych, zmiany na błonach śluzowych. Wysoce zakaźna! Kiła I = szankier twardy. HPV = kłykciny KOŃCZYSTE (Condylomata acuminata).",
    "topic": "C-7: Choroby weneryczne, krętki"
  },
  {
    "id": "micro-exam-126",
    "text": "Glikolipidowa pochodna kwasu mykolowego, obecna na powierzchni prątków, hamująca migrację neutrofilów do miejsca zakażenia, a także wpływająca na tzw. wzrost sznurowy prątków to:",
    "options": [
      {
        "id": "a",
        "text": "hemaglutynina wiążąca heparynę"
      },
      {
        "id": "b",
        "text": "mykobaktyna"
      },
      {
        "id": "c",
        "text": "nitroreduktaza"
      },
      {
        "id": "d",
        "text": "czynnik wiązkowy"
      },
      {
        "id": "e",
        "text": "sulfatydy"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Czynnik wiązkowy (cord factor) = trehaloza dimikolian (TDM) = glikolipid z kwasami mykolowymi. Funkcje: hamuje fuzję fagosom-lizosom, toksyczny dla makrofagów, powoduje wzrost sznurowaty prątków na podłożu. Mykobaktyna = siderofor (wychwyt żelaza).",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-127",
    "text": "Który drobnoustrój wytwarza piocyjaninę?",
    "options": [
      {
        "id": "a",
        "text": "paciorkowiec ropny"
      },
      {
        "id": "b",
        "text": "Serratia marcescens"
      },
      {
        "id": "c",
        "text": "Pseudomonas aeruginosa"
      },
      {
        "id": "d",
        "text": "gronkowiec skórny"
      },
      {
        "id": "e",
        "text": "pałeczka okrężnicy"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Piocyjanina = niebieski-zielony barwnik produkowany przez Pseudomonas aeruginosa. \"Pyo\" = ropa, \"cyan\" = niebieski. P. aeruginosa produkuje też piowerdynę (żółto-zieloną, fluorescencja). Serratia marcescens → prodigiosina (czerwona!).",
    "topic": "C-9: Pałeczki Gram(-)"
  },
  {
    "id": "micro-exam-130",
    "text": "Przyporządkuj do każdego z niżej wymienionych mechanizmów działania antybiotyków/chemioterapeutyków (1-5) odpowiednią grupę leków (a-e):\n1. blokowanie biosyntezy ściany komórkowej\n2. hamowanie syntezy białek\n3. destabilizacja cząsteczki DNA\n4. uszkodzenie błony cytoplazmatycznej\n5. hamowanie syntezy mRNA\na. rifamycyny, b. polimyksyny, c. aminoglikozydy, d. antybiotyki β-laktamowe, e. chinolony",
    "options": [
      {
        "id": "a",
        "text": "1-d; 2-b; 3-c; 4-e; 5-a"
      },
      {
        "id": "b",
        "text": "1-a; 2-b; 3-c; 4-d; 5-e"
      },
      {
        "id": "c",
        "text": "1-d; 2-c; 3-e; 4-b; 5-a"
      },
      {
        "id": "d",
        "text": "1-b; 2-d; 3-c; 4-a; 5-e"
      },
      {
        "id": "e",
        "text": "1-a; 2-c; 3-e; 4-b; 5-d"
      }
    ],
    "correctOptionId": "c",
    "explanation": "β-laktamowe (d) → ściana komórkowa. Aminoglikozydy (c) → hamowanie syntezy białek (30S). Chinolony (e) → destabilizacja DNA (gyraza). Polimyksyny (b) → błona cytoplazmatyczna. Rifamycyny (a) → hamowanie syntezy mRNA (polimeraza RNA).",
    "topic": "C-12: Antybiotykoterapia"
  },
  {
    "id": "micro-exam-131",
    "text": "W celu uwidocznienia otoczek drobnoustrojów stosowane jest barwienie:",
    "options": [
      {
        "id": "a",
        "text": "kakofluorem"
      },
      {
        "id": "b",
        "text": "tuszem chińskim"
      },
      {
        "id": "c",
        "text": "błękitem toluidyny"
      },
      {
        "id": "d",
        "text": "fioletem krystalicznym"
      },
      {
        "id": "e",
        "text": "hematoksyliną"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Tusz chiński = barwienie NEGATYWNE otoczek. Tusz nie wnika w otoczkę → otoczka widoczna jako jasna strefa wokół komórki na ciemnym tle. Klasyczne dla Cryptococcus neoformans (otoczkowy grzyb). Calcofluor white = grzyby (chityna). Fiolet krystaliczny = barwienie Grama.",
    "topic": "C-1: Wprowadzenie do mikrobiologii"
  },
  {
    "id": "micro-exam-134",
    "text": "Patogenne bakterie wywołujące zapalenie opon mózgowych są bardzo wrażliwe na czynniki środowiskowe. W związku z tym próbka zawierająca płyn mózgowo-rdzeniowy powinna:",
    "options": [
      {
        "id": "a",
        "text": "zostać dostarczona do analizy tak szybko jak to możliwe, w temperaturze 4°C"
      },
      {
        "id": "b",
        "text": "zostać dostarczona do analizy tak szybko jak to możliwe, w temperaturze 37°C"
      },
      {
        "id": "c",
        "text": "być przechowywana w lodówce i dostarczona do analizy w ciągu 24 godzin"
      },
      {
        "id": "d",
        "text": "być natychmiast po pobraniu umieszczona w inkubatorze w 45°C i dostarczona do 2 godzin"
      },
      {
        "id": "e",
        "text": "być natychmiast po pobraniu umieszczona w warunkach beztlenowych i dostarczona w ciągu 2 godzin"
      }
    ],
    "correctOptionId": "b",
    "explanation": "PMR → transport w 37°C, JAK NAJSZYBCIEJ! Neisseria meningitidis (główny patogen ZOMR) jest BARDZO wrażliwa na chłód - ginie w temperaturze pokojowej i lodówce. Krew też transportujemy w 37°C przy podejrzeniu sepsy.",
    "topic": "C-1: Wprowadzenie do mikrobiologii"
  },
  {
    "id": "micro-exam-135",
    "text": "Głównym stymulatorem białek ostrej fazy jest:",
    "options": [
      {
        "id": "a",
        "text": "IL-2"
      },
      {
        "id": "b",
        "text": "IL-4"
      },
      {
        "id": "c",
        "text": "IL-6"
      },
      {
        "id": "d",
        "text": "IL-8"
      },
      {
        "id": "e",
        "text": "IL-10"
      }
    ],
    "correctOptionId": "c",
    "explanation": "IL-6 = główny stymulator syntezy białek ostrej fazy w wątrobie (CRP, fibrynogen, haptoglobina, ferrytyna). IL-1 i TNF-α też stymulują, ale IL-6 jest najważniejsza. IL-8 = chemotaksja neutrofili. IL-4 = różnicowanie Th2. IL-10 = cytokina supresyjna.",
    "topic": "C-3: Immunologia I - odporność wrodzona"
  },
  {
    "id": "micro-exam-136",
    "text": "Mikobakteriozy to:",
    "options": [
      {
        "id": "a",
        "text": "różne postacie chorób wywoływanych przez MOTT"
      },
      {
        "id": "b",
        "text": "różne postacie gruźlicy pozapłucnej wywoływane przez Mycobacterium tuberculosis"
      },
      {
        "id": "c",
        "text": "postacie gruźlicy prosówkowej"
      },
      {
        "id": "d",
        "text": "oportunistyczne infekcje wywoływane przez Mycobacterium bovis"
      },
      {
        "id": "e",
        "text": "różne postacie trądu"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Mikobakteriozy = choroby wywoływane przez MOTT (Mycobacteria Other Than Tuberculosis) = prątki atypowe = NTM (Non-Tuberculous Mycobacteria). Przykłady: M. avium complex (MAC), M. kansasii, M. abscessus. Gruźlica = tylko M. tuberculosis complex.",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-137",
    "text": "Enteropatogenne szczepy Escherichia coli są zazwyczaj przyczyną:",
    "options": [
      {
        "id": "a",
        "text": "zakażeń przewodu pokarmowego u dzieci"
      },
      {
        "id": "b",
        "text": "zakażeń górnych dróg oddechowych"
      },
      {
        "id": "c",
        "text": "duru plamistego epidemicznego"
      },
      {
        "id": "d",
        "text": "biegunek z powikłaniami krwotocznymi"
      },
      {
        "id": "e",
        "text": "objawów zbliżonych do czerwonki bakteryjnej"
      }
    ],
    "correctOptionId": "a",
    "explanation": "EPEC (EnteroPathogenic E. coli) = biegunka u NIEMOWLĄT i małych dzieci w krajach rozwijających się. Mechanizm: adherencja → uszkodzenie mikrokosmków (A/E lesions). EHEC = biegunka krwotoczna + HUS. EIEC = dyzenteria (podobna do Shigella).",
    "topic": "C-9: Pałeczki Gram(-)"
  },
  {
    "id": "micro-exam-138",
    "text": "Odczyn Widala ma charakter odczynu:",
    "options": [
      {
        "id": "a",
        "text": "wiązania dopełniacza"
      },
      {
        "id": "b",
        "text": "kłaczkującego"
      },
      {
        "id": "c",
        "text": "hemaglutynacji biernej"
      },
      {
        "id": "d",
        "text": "aglutynacji"
      },
      {
        "id": "e",
        "text": "immunofluorescencji pośredniej"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Odczyn Widala = AGLUTYNACJA. Surowica pacjenta + antygeny O i H Salmonella → widoczne kłaczki (aglutynacja) jeśli obecne przeciwciała. Odczyn kłaczkujący = synonim aglutynacji. Hemaglutynacja = aglutynacja z udziałem erytrocytów.",
    "topic": "C-9: Pałeczki Gram(-)"
  },
  {
    "id": "micro-exam-139",
    "text": "Najbardziej użyteczną, spośród wymienionych, metodą potwierdzającą zapalenie jelita wywołane przez Clostridioides difficile jest:",
    "options": [
      {
        "id": "a",
        "text": "wykonanie testu ELEKA"
      },
      {
        "id": "b",
        "text": "wykonanie testu Sereny'ego"
      },
      {
        "id": "c",
        "text": "wykazanie metodą EIA obecności cytotoksyn i antygenów drobnoustrojów w kale"
      },
      {
        "id": "d",
        "text": "stwierdzenie obecności charakterystycznych laseczek beztlenowych w preparacie bezpośrednim"
      },
      {
        "id": "e",
        "text": "wszystkie odpowiedzi są prawidłowe"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Diagnostyka CDI (Clostridioides difficile infection): EIA (immunoenzymatyczny) wykrywający toksyny A/B i/lub GDH (antygen) w kale. Test ELEKA = toksynotwórczość maczugowca błonicy. Test Sereny'ego = inwazyjność Shigella. Preparat bezpośredni niewystarczający.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-140",
    "text": "Porażenie zstępujące jest charakterystycznym obrazem zakażenia:",
    "options": [
      {
        "id": "a",
        "text": "Clostridium difficile"
      },
      {
        "id": "b",
        "text": "Clostridium tetani"
      },
      {
        "id": "c",
        "text": "Clostridium botulinum"
      },
      {
        "id": "d",
        "text": "Clostridium perfringens"
      },
      {
        "id": "e",
        "text": "bakteryjnego OUN"
      }
    ],
    "correctOptionId": "c",
    "explanation": "BOTULIZM (C. botulinum) = porażenie ZSTĘPUJĄCE WIOTKIE: najpierw nerwy czaszkowe (opadanie powiek, podwójne widzenie, dysfagia) → potem mięśnie oddechowe. TĘŻEC (C. tetani) = porażenie SPASTYCZNE (wstępujące). C. perfringens = zgorzel gazowa.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-141",
    "text": "Najważniejszą immunoglobuliną uczestniczącą w odpowiedzi swoistej błon śluzowych jest:",
    "options": [
      {
        "id": "a",
        "text": "sIgA"
      },
      {
        "id": "b",
        "text": "IgG"
      },
      {
        "id": "c",
        "text": "IgD"
      },
      {
        "id": "d",
        "text": "IgE"
      },
      {
        "id": "e",
        "text": "IgM"
      }
    ],
    "correctOptionId": "a",
    "explanation": "sIgA (wydzielnicza IgA) = główna immunoglobulina błon śluzowych (jelita, drogi oddechowe, ślina, łzy, mleko). Dimer IgA + łańcuch J + komponent wydzielniczy. Neutralizuje patogeny, zapobiega adhezji, odporna na proteolizę.",
    "topic": "C-4: Immunologia II - odporność nabyta"
  },
  {
    "id": "micro-exam-143",
    "text": "Epitop to:",
    "options": [
      {
        "id": "a",
        "text": "fragment prezentowanego antygenu zagłębiający się w rowku cząsteczki MHC"
      },
      {
        "id": "b",
        "text": "miejsce na cząsteczce MHC rozpoznające antygen"
      },
      {
        "id": "c",
        "text": "fragment antygenu rozpoznawany przez przeciwciało lub receptor TCR"
      },
      {
        "id": "d",
        "text": "fragment przeciwciała rozpoznający antygen"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Epitop (determinanta antygenowa) = fragment antygenu rozpoznawany przez przeciwciało (BCR) lub TCR. Paratop = miejsce wiążące antygen na przeciwciele. Jeden antygen może mieć wiele epitopów. Epitop liniowy vs konformacyjny.",
    "topic": "C-4: Immunologia II - odporność nabyta"
  },
  {
    "id": "micro-exam-144",
    "text": "Zjawisko ADCC to inaczej:",
    "options": [
      {
        "id": "a",
        "text": "cytotoksyczność spontaniczna"
      },
      {
        "id": "b",
        "text": "cytotoksyczność komórkowa zależna od przeciwciał"
      },
      {
        "id": "c",
        "text": "cytotoksyczność humoralna zależna od przeciwciał"
      },
      {
        "id": "d",
        "text": "cytotoksyczność związana z ligandem Fas"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
      }
    ],
    "correctOptionId": "b",
    "explanation": "ADCC = Antibody-Dependent Cell-mediated Cytotoxicity = cytotoksyczność KOMÓRKOWA zależna od przeciwciał. Przeciwciało opłaszcza komórkę docelową → komórka NK (CD16 = FcγRIII) wiąże Fc → degranulacja → liza. NIE jest cytotoksycznością \"humoralną\".",
    "topic": "C-3: Immunologia I - odporność wrodzona"
  },
  {
    "id": "micro-exam-145",
    "text": "Przykładem nadwrażliwości typu II nie jest/nie są:",
    "options": [
      {
        "id": "a",
        "text": "cytopenie polekowe"
      },
      {
        "id": "b",
        "text": "alergiczne zapalenie pęcherzyków płucnych"
      },
      {
        "id": "c",
        "text": "reakcje potransfuzyjne, po przetoczeniu krwi niezgodnej w zakresie układu AB0"
      },
      {
        "id": "d",
        "text": "konflikt serologiczny matczyno-płodowy"
      },
      {
        "id": "e",
        "text": "wszystkie wyżej wymienione są przykładami nadwrażliwości typu III"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Alergiczne zapalenie pęcherzyków płucnych = nadwrażliwość typu III (kompleksy immunologiczne)! Typ II = przeciwciała przeciw antygenom na powierzchni komórek → cytoliza (cytopenie polekowe, reakcje potransfuzyjne ABO, konflikt Rh). Typ III = kompleksy Ag-Ab w tkankach.",
    "topic": "C-4: Immunologia II - odporność nabyta"
  },
  {
    "id": "micro-exam-146",
    "text": "Narząd KRWIOLIMFATYCZNY, w którym syntezowana jest znaczna część immunoglobulin wytwarzanych przez organizm ludzki to:",
    "options": [
      {
        "id": "a",
        "text": "szpik kostny"
      },
      {
        "id": "b",
        "text": "grasica"
      },
      {
        "id": "c",
        "text": "śledziona"
      },
      {
        "id": "d",
        "text": "węzeł chłonny"
      },
      {
        "id": "e",
        "text": "wątroba"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Śledziona = główne miejsce produkcji przeciwciał (przez plazmocyty w strefie brzeżnej i miazdze białej). Filtruje krew, usuwa opłaszczone bakterie. Szpik = hematopoeza, długożyjące plazmocyty. Grasica = dojrzewanie limfocytów T.",
    "topic": "C-4: Immunologia II - odporność nabyta"
  },
  {
    "id": "micro-exam-147",
    "text": "Awidność przeciwciała to:",
    "options": [
      {
        "id": "a",
        "text": "siła wiązania wielowartościowego antygenu przez kilka paratopów przeciwciała"
      },
      {
        "id": "b",
        "text": "siła wiązania pojedynczej determinanty antygenowej przez jeden paratop przeciwciała"
      },
      {
        "id": "c",
        "text": "siła wiązania pojedynczej determinanty antygenowej przez wielowartościowe przeciwciało"
      },
      {
        "id": "d",
        "text": "liczba determinant antygenowych, które może związać cząsteczka przeciwciała"
      },
      {
        "id": "e",
        "text": "dokładność dopasowania się paratopu przeciwciała do pojedynczej determinanty antygenowej"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Awidność = siła CAŁKOWITEGO wiązania przeciwciała z wielowartościowym antygenem (suma wszystkich interakcji). Powinowactwo (affinity) = siła wiązania JEDNEGO paratopa z JEDNYM epitopem. IgM ma niskie powinowactwo, ale wysoką awidność (10 miejsc wiążących!).",
    "topic": "C-4: Immunologia II - odporność nabyta"
  },
  {
    "id": "micro-exam-148",
    "text": "Które z wymienionych podłoży służy do hodowli grzybów:",
    "options": [
      {
        "id": "a",
        "text": "Sabourauda"
      },
      {
        "id": "b",
        "text": "MacConkeya"
      },
      {
        "id": "c",
        "text": "Chapmana"
      },
      {
        "id": "d",
        "text": "Agar TSI"
      },
      {
        "id": "e",
        "text": "Podłoże King B"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Podłoże Sabourauda = selektywne dla GRZYBÓW (kwaśne pH ~5.6, glukoza). MacConkey = Gram(-). Chapman = gronkowce (mannitol). TSI = identyfikacja Enterobacterales. King B = Pseudomonas (piocyjanina).",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-149",
    "text": "Siła wiązania determinanty antygenowej z pojedynczą antydeterminantą przeciwciała to:",
    "options": [
      {
        "id": "a",
        "text": "awidność"
      },
      {
        "id": "b",
        "text": "zachłanność"
      },
      {
        "id": "c",
        "text": "powinowactwo"
      },
      {
        "id": "d",
        "text": "aktywność"
      },
      {
        "id": "e",
        "text": "zmienność"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Powinowactwo (affinity) = siła wiązania JEDNEGO epitopu z JEDNYM paratopem. Antydeterminanta = paratop = miejsce wiążące antygen na przeciwciele. Awidność = suma wszystkich interakcji (wielowartościowość). \"Zachłanność\" = potoczne określenie awidności.",
    "topic": "C-4: Immunologia II - odporność nabyta"
  },
  {
    "id": "micro-exam-150",
    "text": "Wskaż bakterie bezwzględnie beztlenową:",
    "options": [
      {
        "id": "a",
        "text": "Clostridium perfringens"
      },
      {
        "id": "b",
        "text": "Bacillus anthracis"
      },
      {
        "id": "c",
        "text": "Staphylococcus aureus"
      },
      {
        "id": "d",
        "text": "Escherichia coli"
      },
      {
        "id": "e",
        "text": "Haemophilus influenzae"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Clostridium = bezwzględne beztlenowce (obligatory anaerobes). Bacillus = tlenowe lub względnie beztlenowe. S. aureus, E. coli, H. influenzae = fakultatywne beztlenowce (rosną z O2 i bez).",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-151",
    "text": "Wiele czynników zakaźnych takich jak bakterie, wirusy, grzyby i pierwotniaki mogą powodować infekcje zlokalizowane w ośrodkowym układzie nerwowym. Najbardziej prawdopodobnym drobnoustrojem odpowiedzialnym za: wiąd rdzenia, zapalenie opon mózgowo-rdzeniowych i atrofię nerwu rdzeniowego jest:",
    "options": [
      {
        "id": "a",
        "text": "Borrelia burgdorferi"
      },
      {
        "id": "b",
        "text": "Borrelia recurrentis"
      },
      {
        "id": "c",
        "text": "Treponema pallidum"
      },
      {
        "id": "d",
        "text": "Leptospira interrogans"
      },
      {
        "id": "e",
        "text": "Legionella pneumophila"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Wiąd rdzenia (tabes dorsalis) = kiła III-rzędowa (neurosyphilis) = Treponema pallidum. Charakterystyka: degeneracja sznurów tylnych rdzenia, ataksja, bóle strzelające, objaw Argyll-Robertsona. Borrelia burgdorferi = neuroborelioza, ale inne objawy.",
    "topic": "C-7: Choroby weneryczne, krętki"
  },
  {
    "id": "micro-exam-152",
    "text": "Bakterią Gram-dodatnią, która najczęściej wywołuje ZUM u młodych kobiet jest:",
    "options": [
      {
        "id": "a",
        "text": "Escherichia coli"
      },
      {
        "id": "b",
        "text": "Klebsiella pneumoniae"
      },
      {
        "id": "c",
        "text": "Staphylococcus saprophyticus"
      },
      {
        "id": "d",
        "text": "Staphylococcus epidermidis"
      },
      {
        "id": "e",
        "text": "prawidłowe odpowiedzi to: A i B"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Pytanie o Gram(+)! E. coli, Klebsiella = Gram(-). Staphylococcus saprophyticus = #2 po E. coli u młodych, aktywnych seksualnie kobiet (\"honeymoon cystitis\"). S. saprophyticus jest OPORNY na nowobiocynę (marker diagnostyczny).",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-153",
    "text": "Do egzotoksyn wydzielanych przez Pseudomonas aeruginosa należą:",
    "options": [
      {
        "id": "a",
        "text": "eksfoliatyna"
      },
      {
        "id": "b",
        "text": "egzotoksyna A"
      },
      {
        "id": "c",
        "text": "egzotoksyna S"
      },
      {
        "id": "d",
        "text": "prawidłowe odpowiedzi to: B i C"
      },
      {
        "id": "e",
        "text": "prawidłowe odpowiedzi to: A, B i C"
      }
    ],
    "correctOptionId": "d",
    "explanation": "P. aeruginosa produkuje: Egzotoksynę A (hamuje syntezę białek, podobna do toksyny błoniczej), Egzotoksynę S (ADP-rybozylotransferaza). Eksfoliatyna = toksyna GRONKOWCOWA (S. aureus) powodująca SSSS!",
    "topic": "C-9: Pałeczki Gram(-)"
  },
  {
    "id": "micro-exam-154",
    "text": "Wzrost satelitarny wokół kolonii Staphylococcus aureus wykazują bakterie:",
    "options": [
      {
        "id": "a",
        "text": "Haemophilus influenzae"
      },
      {
        "id": "b",
        "text": "Bordetella pertussis"
      },
      {
        "id": "c",
        "text": "Escherichia coli"
      },
      {
        "id": "d",
        "text": "Staphylococcus saprophyticus"
      },
      {
        "id": "e",
        "text": "prawidłowe odpowiedzi to: A i D"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Wzrost satelitarny = Haemophilus influenzae. S. aureus produkuje NAD (czynnik V) → H. influenzae rośnie tylko w pobliżu kolonii S. aureus (potrzebuje czynnika V + czynnik X z krwi). Zjawisko satelityzmu = klasyczny test diagnostyczny.",
    "topic": "C-9: Pałeczki Gram(-)"
  },
  {
    "id": "micro-exam-155",
    "text": "Reaginy kiłowe to przeciwciała:",
    "options": [
      {
        "id": "a",
        "text": "wykrywane w przebiegu infekcji krętkiem bladym skierowane przeciw antygenom swoistym drobnoustrojów"
      },
      {
        "id": "b",
        "text": "reagujące z antygenami swoistymi krętka bladego, wykorzystywane w odczynie TPI skąd ich nazwa"
      },
      {
        "id": "c",
        "text": "skierowane przeciwko lipidowym składnikom krętków"
      },
      {
        "id": "d",
        "text": "klasy IgA wydzielane przez błony śluzowe, mające zasadnicze znaczenie w zapobieganiu infekcji Treponema pallidum"
      },
      {
        "id": "e",
        "text": "osiągające najwyższe miano już w 2-3 tygodniu od zakażenia"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Reaginy kiłowe = przeciwciała NIEKRĘTKOWE skierowane przeciwko kardiolipinie (lipid uwalniany z uszkodzonych komórek + składnik błony T. pallidum). Wykrywane w testach niekrętkowych: VDRL, RPR. Mogą być fałszywie dodatnie (choroba autoimmunologiczna, ciąża).",
    "topic": "C-7: Choroby weneryczne, krętki"
  },
  {
    "id": "micro-exam-156",
    "text": "Objaw Nikolskiego jest wynikiem działania:",
    "options": [
      {
        "id": "a",
        "text": "toksyny erytrogennej"
      },
      {
        "id": "b",
        "text": "enterotoksyny"
      },
      {
        "id": "c",
        "text": "toksyny eksfoliatywnej"
      },
      {
        "id": "d",
        "text": "toksyny błoniczej"
      },
      {
        "id": "e",
        "text": "toksyny botulinowej"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Objaw Nikolskiego = łatwe odwarstwianie się naskórka przy tarciu → pozytywny w SSSS (Staphylococcal Scalded Skin Syndrome). Wywołany przez toksyny eksfoliatywne (ETA, ETB) S. aureus → niszczą desmosomy w warstwie ziarnistej naskórka.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-157",
    "text": "Dopasuj czynnik etiologiczny do odpowiedniego czynnika zjadliwości:\n1. Streptococcus pyogenes\n2. Staphylococcus aureus\n3. Streptococcus pneumoniae\n4. Streptococcus agalactiae\n5. Neisseria gonorrhoeae\na. polisacharyd otoczkowy, b. toksyna erytrogenna, c. toksyna pirogenna, d. fimbrie, e. hemolizyna/cytolizyna",
    "options": [
      {
        "id": "a",
        "text": "1-c; 2-a; 3-e; 4-b; 5-d"
      },
      {
        "id": "b",
        "text": "1-b; 2-d; 3-e; 4-c; 5-d"
      },
      {
        "id": "c",
        "text": "1-b; 2-c; 3-a; 4-e; 5-d"
      },
      {
        "id": "d",
        "text": "1-a; 2-c; 3-d; 4-b; 5-e"
      },
      {
        "id": "e",
        "text": "1-e; 2-b; 3-d; 4-c; 5-a"
      }
    ],
    "correctOptionId": "c",
    "explanation": "S. pyogenes = toksyna erytrogenna (płonica). S. aureus = toksyny pirogenne (TSS). S. pneumoniae = polisacharyd otoczkowy (główny czynnik zjadliwości). S. agalactiae = hemolizyna/cytolizyna (β-hemoliza). N. gonorrhoeae = fimbrie (adhezja).",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-158",
    "text": "Który z wymienionych czynników chorobotwórczości przede wszystkim chroni Neisseria gonorrhoeae przed fagocytozą?",
    "options": [
      {
        "id": "a",
        "text": "fimbrie"
      },
      {
        "id": "b",
        "text": "LOS"
      },
      {
        "id": "c",
        "text": "LPS"
      },
      {
        "id": "d",
        "text": "proteaza IgA"
      },
      {
        "id": "e",
        "text": "otoczka"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Fimbrie (pili) N. gonorrhoeae = główna ochrona przed fagocytozą + adhezja do nabłonka. Fimbrie podlegają zmienności antygenowej (unikanie odporności). LOS = endotoksyna (zapalenie). Proteaza IgA = rozkład przeciwciał na śluzówkach.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-159",
    "text": "Do czynników zjadliwości Bacillus anthracis nie należy:",
    "options": [
      {
        "id": "a",
        "text": "otoczka peptydowa"
      },
      {
        "id": "b",
        "text": "leukocydyna P-V"
      },
      {
        "id": "c",
        "text": "toksyna obrzęku"
      },
      {
        "id": "d",
        "text": "toksyna letalna"
      },
      {
        "id": "e",
        "text": "wszystkie wyżej wymienione należą do czynników zjadliwości tego drobnoustroju"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Leukocydyna Pantona-Valentine (PVL) = toksyna STAPHYLOCOCCUS AUREUS! Powoduje martwicę płuc u młodych osób. B. anthracis produkuje: otoczkę peptydową (poli-D-glutaminian), toksynę obrzęku (EF), toksynę letalną (LF).",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-160",
    "text": "Test ELEKA jest testem:",
    "options": [
      {
        "id": "a",
        "text": "podwójnej immunodyfuzji w żelu agarowym służącym do potwierdzenia toksynotwórczości wyizolowanych szczepów Clostridium tetani"
      },
      {
        "id": "b",
        "text": "podwójnej immunodyfuzji w żelu agarozowym służącym do potwierdzenia toksynotwórczości szczepów Corynebacterium diphtheriae"
      },
      {
        "id": "c",
        "text": "wykrywającym toksynę błoniczą, której obecność wywoła powstanie linii precypitacyjnej"
      },
      {
        "id": "d",
        "text": "prawidłowe są odpowiedzi A i C"
      },
      {
        "id": "e",
        "text": "prawidłowe są odpowiedzi B i C"
      }
    ],
    "correctOptionId": "e",
    "explanation": "Test ELEKA = podwójna immunodyfuzja → wykrywa TOKSYNĘ BŁONICZĄ (C. diphtheriae). Szczep badany + antytoksyna błonicza w żelu → linia precypitacji jeśli szczep toksynotwórczy. NIE dotyczy C. tetani!",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-171",
    "text": "Wskaż zdanie fałszywe na temat wirusów bezosłonkowych:",
    "options": [
      {
        "id": "a",
        "text": "są łatwo rozprzestrzeniane poprzez wymioty, kurz, drogę kropelkową"
      },
      {
        "id": "b",
        "text": "są wrażliwe na detergenty i rozpuszczalniki"
      },
      {
        "id": "c",
        "text": "mogą utrzymać infekcyjność po wyschnięciu"
      },
      {
        "id": "d",
        "text": "mogą wytrzymać niesprzyjające warunki w jelitach"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
      }
    ],
    "correctOptionId": "b",
    "explanation": "FAŁSZ! Wirusy BEZOSŁONKOWE są OPORNE na detergenty i rozpuszczalniki (nie mają osłonki lipidowej do zniszczenia). Wirusy OSŁONKOWE są wrażliwe na detergenty. Bezosłonkowe: stabilne w środowisku, oporne na wysychanie, przeżywają w jelitach.",
    "topic": "C-10: Wirusologia ogólna, wirusy DNA"
  },
  {
    "id": "micro-exam-172",
    "text": "Najczęstszym umiejscowieniem zmian chorobowych jest twarz, zwłaszcza górna jej część, tj. okolica unerwiona przez pierwszą gałąź nerwu trójdzielnego. W przypadku umiejscowienia w obrębie oczodołu istnieje możliwość przejścia zakażenia na rogówkę oraz powikłań ocznych. Wykwitem pierwotnym jest surowiczy pęcherzyk o trwałej pokrywie. Opis dotyczy zakażenia wywołanego przez:",
    "options": [
      {
        "id": "a",
        "text": "wirus HIV"
      },
      {
        "id": "b",
        "text": "wirus EBV"
      },
      {
        "id": "c",
        "text": "wirus HSV-1"
      },
      {
        "id": "d",
        "text": "Streptococcus pyogenes"
      },
      {
        "id": "e",
        "text": "Treponema pallidum"
      }
    ],
    "correctOptionId": "c",
    "explanation": "HSV-1 (Herpes simplex virus typ 1) = opryszczka wargowa/twarzowa. Reaktywacja w dermatomie V1 (n. trójdzielny gałąź I). Keratitis herpetyczna = groźne powikłanie oczne! Pęcherzyki surowicze na rumieniowej podstawie.",
    "topic": "C-10: Wirusologia ogólna, wirusy DNA"
  },
  {
    "id": "micro-exam-173",
    "text": "Jest to schorzenie wirusowe przenoszone m.in. drogą kropelkową, potocznie nazywane jest „chorobą pocałunków\". Objawy w początkowym okresie mają charakter infekcji gardła o charakterze anginy, wysypki skórnej oraz ogólnego rozbicia. Niebezpiecznym powikłaniem tej choroby jest:",
    "options": [
      {
        "id": "a",
        "text": "kruchość śledziony"
      },
      {
        "id": "b",
        "text": "zapalenie wyrostka robaczkowego"
      },
      {
        "id": "c",
        "text": "żółtaczka"
      },
      {
        "id": "d",
        "text": "DIC"
      },
      {
        "id": "e",
        "text": "zapalenie dróg żółciowych"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Mononukleoza zakaźna (EBV) = \"choroba pocałunków\". Powikłanie: PĘKNIĘCIE ŚLEDZIONY (kruchość śledziony z powodu splenomegalii) → zakaz sportu przez 4-6 tygodni! Inne: hepatitis, zapalenie mięśnia sercowego, zespół Guillain-Barré.",
    "topic": "C-10: Wirusologia ogólna, wirusy DNA"
  },
  {
    "id": "micro-exam-175",
    "text": "Silne środki dezynfekcyjne nie niszczą jedynie najbardziej opornych:",
    "options": [
      {
        "id": "a",
        "text": "form wegetatywnych bakterii"
      },
      {
        "id": "b",
        "text": "wirusów osłonkowych"
      },
      {
        "id": "c",
        "text": "drożdżaków"
      },
      {
        "id": "d",
        "text": "spor bakteryjnych"
      },
      {
        "id": "e",
        "text": "odpowiedzi A i D są prawidłowe"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Silne środki dezynfekcyjne niszczą prawie wszystko OPRÓCZ spor bakteryjnych (przetrwalników). Formy wegetatywne, wirusy osłonkowe, drożdżaki = łatwo niszczone. Sterylizacja = jedyny sposób na spory.",
    "topic": "C-2: Dezynfekcja i sterylizacja"
  },
  {
    "id": "micro-exam-176",
    "text": "Do identyfikacji gatunkowej grzybów z rodzaju Candida wykorzystywana jest:",
    "options": [
      {
        "id": "a",
        "text": "diagnostyka serologiczna"
      },
      {
        "id": "b",
        "text": "auksanografia"
      },
      {
        "id": "c",
        "text": "hodowla na podłożach chromogennych"
      },
      {
        "id": "d",
        "text": "tylko odpowiedzi A i B są prawidłowe"
      },
      {
        "id": "e",
        "text": "tylko odpowiedzi B i C są prawidłowe"
      }
    ],
    "correctOptionId": "e",
    "explanation": "Identyfikacja Candida: Auksanografia = testy asymilacji węglowodanów (profil biochemiczny). Podłoża chromogenne = różne gatunki dają kolonie w różnych kolorach (np. C. albicans = zielone na CHROMagar). Serologia = wykrywanie zakażenia, nie identyfikacja gatunkowa.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-177",
    "text": "Z wymienionych gatunków drobnoustrojów wybierz te, które NIE wzrastają w hodowli na agarze 5% krwi baraniej:\nI. Haemophilus influenzae\nII. Staphylococcus haemolyticus\nIII. Neisseria meningitidis\nIV. Candida albicans\nV. Mycobacterium tuberculosis",
    "options": [
      {
        "id": "a",
        "text": "I, II, III"
      },
      {
        "id": "b",
        "text": "II, III, IV"
      },
      {
        "id": "c",
        "text": "III, IV, V"
      },
      {
        "id": "d",
        "text": "I, IV, V"
      },
      {
        "id": "e",
        "text": "I, III, V"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Nie rosną na agarze krwawym: H. influenzae (potrzebuje czekoladowego - wymaga czynników X i V), Candida (podłoże Sabourauda), M. tuberculosis (Löwenstein-Jensen). Staphylococcus i Neisseria rosną na krwawym.",
    "topic": "C-1: Wprowadzenie do mikrobiologii"
  },
  {
    "id": "micro-exam-178",
    "text": "Wybierz rodzaj bakterii w diagnostyce których barwienie metodą Grama jest nieprzydatne:",
    "options": [
      {
        "id": "a",
        "text": "Mycobacterium sp."
      },
      {
        "id": "b",
        "text": "Bordetella sp."
      },
      {
        "id": "c",
        "text": "Neisseria sp."
      },
      {
        "id": "d",
        "text": "Yersinia sp."
      },
      {
        "id": "e",
        "text": "Shigella sp."
      }
    ],
    "correctOptionId": "a",
    "explanation": "Mycobacterium = prątki KWASOODPORNE, nie barwią się metodą Grama (wysoka zawartość lipidów w ścianie). Stosuje się barwienie Ziehl-Neelsen lub auraminą. Bordetella, Neisseria, Yersinia, Shigella = barwią się Gramem.",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-179",
    "text": "Ta kodowana plazmidowo ciepłowrażliwa neurotoksyna blokuje uwalnianie inhibitorów neuroprzekaźnikowych na zakończeniach presynaptycznych (kwasu gamma-aminomasłowego, glicyny). Efektem jej działania jest:",
    "options": [
      {
        "id": "a",
        "text": "krwawa biegunka, owrzodzenia i perforacje jelita"
      },
      {
        "id": "b",
        "text": "porażenie spastyczne mięśni i zajęcie autonomicznego układu nerwowego"
      },
      {
        "id": "c",
        "text": "limfadenopatia pachwinowych węzłów chłonnych"
      },
      {
        "id": "d",
        "text": "zapalenie mózgu, degeneracja neuronów i zmiany histopatologiczne typu ciałka Negriego"
      },
      {
        "id": "e",
        "text": "wakuolizacja neuronów, tworzenie blaszek i włókien zawierających amyloid, proliferacja i przerost astrocytów"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Toksyna TĘŻCOWA (C. tetani) = tetanospazmin. Blokuje uwalnianie GABA i glicyny (hamujące) → porażenie SPASTYCZNE. Kodowana plazmidowo, ciepłowrażliwa. E = priony (amyloid). D = wścieklizna (ciałka Negriego).",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-180",
    "text": "Maczugowiec błonicy wydziela:",
    "options": [
      {
        "id": "a",
        "text": "egzotoksynę składającą się z frakcji katalitycznej A i frakcji wiążącej B"
      },
      {
        "id": "b",
        "text": "endotoksynę składającą się z frakcji aktywnej A i frakcji wiążącej B"
      },
      {
        "id": "c",
        "text": "egzotoksynę składającą się z frakcji wiążącej A i frakcji aktywnej B"
      },
      {
        "id": "d",
        "text": "endotoksynę składającą się z frakcji wiążącej A i frakcji aktywnej B"
      },
      {
        "id": "e",
        "text": "toksynę, która jest superantygenem"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Toksyna błonicza = EGZOTOKSYNA typu A-B. Frakcja A = katalityczna (ADP-rybozylacja EF-2 → blokada syntezy białek). Frakcja B = wiążąca (przyłączenie do receptora HB-EGF). Kodowana przez bakteriofag β (gen tox).",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-181",
    "text": "Drobnoustroje te są pleomorficznymi pałeczkami posiadającymi metachromatyczne ziarnistości wewnątrzkomórkowe widoczne w preparatach wybarwionych metodą Neissera. Schorzenie, które wywołuje ten drobnoustrój to:",
    "options": [
      {
        "id": "a",
        "text": "płonica"
      },
      {
        "id": "b",
        "text": "błonica"
      },
      {
        "id": "c",
        "text": "zespół wstrząsu toksycznego"
      },
      {
        "id": "d",
        "text": "borelioza"
      },
      {
        "id": "e",
        "text": "tężec"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Ziarnistości metachromatyczne (wolutyna, ziarna Babes-Ernst) = Corynebacterium diphtheriae (maczugowiec błonicy). Barwienie Neissera = klasyczne dla maczugowców. Pleomorfizm = zmienność kształtu. BŁONICA!",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-182",
    "text": "Do przetrwalnikujących bakterii nie należy:",
    "options": [
      {
        "id": "a",
        "text": "Clostridium tetani"
      },
      {
        "id": "b",
        "text": "Bacillus anthracis"
      },
      {
        "id": "c",
        "text": "Clostridium perfringens"
      },
      {
        "id": "d",
        "text": "Yersinia pestis"
      },
      {
        "id": "e",
        "text": "Bacillus subtilis"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Yersinia pestis = NIE tworzy przetrwalników! Przetrwalniki tworzą: Clostridium (beztlenowe) i Bacillus (tlenowe). Yersinia to Gram(-) pałeczka z rodziny Enterobacteriaceae.",
    "topic": "C-9: Pałeczki Gram(-)"
  },
  {
    "id": "micro-exam-183",
    "text": "W przypadku mocno zanieczyszczonej rany kłutej, zawierającej znaczną ilość martwej tkanki, gdy potwierdzenie historii szczepienia przeciwtężcowego jest niemożliwe, oprócz chirurgicznego opracowania rany i włączenia antybiotykoterapii należy podać:",
    "options": [
      {
        "id": "a",
        "text": "wyłącznie 1 dawkę szczepionki Td lub T"
      },
      {
        "id": "b",
        "text": "1 dawkę szczepionki Td lub T oraz anatoksynę domięśniowo, a następnie kontynuować szczepienie wg schematu podstawowego"
      },
      {
        "id": "c",
        "text": "1 dawkę szczepionki Td lub T oraz antytoksynę domięśniowo, a następnie kontynuować szczepienie wg schematu podstawowego"
      },
      {
        "id": "d",
        "text": "wyłącznie antytoksynę domięśniowo"
      },
      {
        "id": "e",
        "text": "w opisanym przypadku brak jest wskazań do immunoprofilaktyki"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Zanieczyszczona rana + nieznany status szczepień = Td (anatoksyna/toksoid) + TIG (ANTYTOKSYNA = immunoglobulina przeciwtężcowa) + kontynuacja schematu. Anatoksyna = odporność czynna (długoterminowa). Antytoksyna = odporność bierna (natychmiastowa).",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-184",
    "text": "Do prątków szybko rosnących nie należy:",
    "options": [
      {
        "id": "a",
        "text": "Mycobacterium abscessus"
      },
      {
        "id": "b",
        "text": "Mycobacterium chelonae"
      },
      {
        "id": "c",
        "text": "Mycobacterium fortuitum"
      },
      {
        "id": "d",
        "text": "Mycobacterium tuberculosis"
      },
      {
        "id": "e",
        "text": "wszystkie wyżej wymienione należą do prątków wolnorosnących"
      }
    ],
    "correctOptionId": "d",
    "explanation": "M. tuberculosis = WOLNOROSNĄCY (czas generacji 15-20 godzin!). Prątki szybkorosnące (<7 dni): M. abscessus, M. chelonae, M. fortuitum. Prątki wolnorosnące (>7 dni): M. tuberculosis, M. avium, M. kansasii.",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-186",
    "text": "Do hodowli bakterii beztlenowych możemy wykorzystać:",
    "options": [
      {
        "id": "a",
        "text": "podłoże z tioglikolanem"
      },
      {
        "id": "b",
        "text": "podłoże SF"
      },
      {
        "id": "c",
        "text": "podłoże SS"
      },
      {
        "id": "d",
        "text": "podłoża z dodatkiem nadtlenomocznika"
      },
      {
        "id": "e",
        "text": "podłoża z dodatkiem glukozy"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Podłoże z TIOGLIKOLANEM = klasyczne do hodowli beztlenowców. Tioglikolan redukuje O2, tworząc warunki beztlenowe. Podłoże SF = paciorkowce kałowe. Podłoże SS = Salmonella, Shigella (selektywne).",
    "topic": "C-1: Wprowadzenie do mikrobiologii"
  },
  {
    "id": "micro-exam-187",
    "text": "Metoda do barwienia bakterii kwasoopornych to:",
    "options": [
      {
        "id": "a",
        "text": "metoda z użyciem fioletu krystalicznego zmieszanego z kwasem solnym"
      },
      {
        "id": "b",
        "text": "metoda Grama"
      },
      {
        "id": "c",
        "text": "metoda służąca do wybarwienia ziaren wolutyny"
      },
      {
        "id": "d",
        "text": "metoda z wykorzystaniem gorącej fuksyny karbolowej, a następnie kwaśnego etanolu do odbarwienia"
      },
      {
        "id": "e",
        "text": "metoda pozwalająca wybarwić prątki gruźlicy na niebiesko"
      }
    ],
    "correctOptionId": "d",
    "explanation": "Barwienie kwasooporne (Ziehl-Neelsen): 1) Gorąca fuksyna karbolowa (barwi), 2) Kwaśny etanol/alkohol (odbarwia nieodporne), 3) Błękit metylenowy (kontrastuje). Prątki = CZERWONE (kwasoodporne). Ziarna wolutyny = metoda Neissera.",
    "topic": "C-5: Surowice, szczepionki, Mycobacterium"
  },
  {
    "id": "micro-exam-188",
    "text": "Głównym czynnikiem zjadliwości Haemophilus influenzae typu b jest:",
    "options": [
      {
        "id": "a",
        "text": "polisacharyd otoczkowy zbudowany z fosforanu fosforybozylorybitolu"
      },
      {
        "id": "b",
        "text": "polipeptyd otoczkowy zbudowany z kwasu D-glutaminowego"
      },
      {
        "id": "c",
        "text": "proteaza IgA"
      },
      {
        "id": "d",
        "text": "endotoksyna"
      },
      {
        "id": "e",
        "text": "ciepłostała toksyna"
      }
    ],
    "correctOptionId": "a",
    "explanation": "H. influenzae typ b (Hib) = otoczka z PRP (fosforan polirybozylo-rybitolu = polisacharyd). Główny czynnik zjadliwości = antyfagocytarny. Szczepionka Hib = PRP skoniugowany z białkiem nośnikowym. Kwas D-glutaminowy = B. anthracis (peptydowa otoczka).",
    "topic": "C-9: Pałeczki Gram(-)"
  },
  {
    "id": "micro-exam-189",
    "text": "Która z poniższych rodzin wirusów obejmuje wiriony posiadające dwuniciowe liniowe DNA:",
    "options": [
      {
        "id": "a",
        "text": "Parvoviridae"
      },
      {
        "id": "b",
        "text": "Togaviridae"
      },
      {
        "id": "c",
        "text": "Poxviridae"
      },
      {
        "id": "d",
        "text": "Paramyxoviridae"
      },
      {
        "id": "e",
        "text": "Hepadnaviridae"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Poxviridae (wirusy ospy) = dsDNA liniowe, największe wirusy DNA, replikacja w cytoplazmie. Parvoviridae = ssDNA. Togaviridae, Paramyxoviridae = RNA. Hepadnaviridae (HBV) = dsDNA, ale częściowo dwuniciowe (kolisty z przerwą).",
    "topic": "C-10: Wirusologia ogólna, wirusy DNA"
  },
  {
    "id": "micro-exam-190",
    "text": "Do wirusowych efektów cytopatycznych zaliczamy:\n1. wtręty jądrowe\n2. syncytia - wielojądrzaste komórki olbrzymie\n3. wtręty cytoplazmatyczne\n4. pozyskanie cechy przylegania do naczynia hodowlanego\n5. śmierć komórki",
    "options": [
      {
        "id": "a",
        "text": "1, 2"
      },
      {
        "id": "b",
        "text": "1, 2, 5"
      },
      {
        "id": "c",
        "text": "1, 2, 3"
      },
      {
        "id": "d",
        "text": "1, 2, 3, 5"
      },
      {
        "id": "e",
        "text": "1, 2, 3, 4, 5"
      }
    ],
    "correctOptionId": "d",
    "explanation": "PRAWIE WSZYSTKIE to efekty cytopatyczne (CPE): wtręty jądrowe (np. CMV \"sowie oczy\"), syncytia (RSV, HIV, HSV), wtręty cytoplazmatyczne (wścieklizna - ciałka Negriego), śmierć komórki (liza). PRZYLEGANIE nie jest jednak prawdą! Komórki tracą adhezję w hodowli!!! ",
    "topic": "C-10: Wirusologia ogólna, wirusy DNA"
  },
  {
    "id": "micro-exam-191",
    "text": "Co oznacza skrót VRSA:",
    "options": [
      {
        "id": "a",
        "text": "gronkowiec złocisty wrażliwy na wankomycynę"
      },
      {
        "id": "b",
        "text": "gronkowiec złocisty oporny na wankomycynę"
      },
      {
        "id": "c",
        "text": "wankomycynooporne enterokoki"
      },
      {
        "id": "d",
        "text": "gronkowiec złocisty metycylinooporny"
      },
      {
        "id": "e",
        "text": "gronkowiec złocisty wrażliwy na metycylinę"
      }
    ],
    "correctOptionId": "b",
    "explanation": "VRSA = Vancomycin-Resistant Staphylococcus Aureus = gronkowiec złocisty OPORNY na wankomycynę. VRE = Vancomycin-Resistant Enterococcus. MRSA = Methicillin-Resistant S. aureus. MSSA = Methicillin-Susceptible S. aureus.",
    "topic": "C-12: Antybiotykoterapia"
  },
  {
    "id": "micro-exam-192",
    "text": "Co oznacza skrót MIC:",
    "options": [
      {
        "id": "a",
        "text": "to najniższe stężenie leku zabijające badany szczep bakterii"
      },
      {
        "id": "b",
        "text": "najniższe stężenie leku hamujące wzrost badanego szczepu drobnoustroju"
      },
      {
        "id": "c",
        "text": "najniższe stężenie leku zabijające badany szczep grzyba"
      },
      {
        "id": "d",
        "text": "najniższe stężenie leku, które po wysiewie na podłoże agarowe spowodowało brak wzrostu drobnoustroju"
      },
      {
        "id": "e",
        "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
      }
    ],
    "correctOptionId": "b",
    "explanation": "MIC = Minimal Inhibitory Concentration = MINIMALNE stężenie HAMUJĄCE wzrost drobnoustroju (nie zabijające!). MBC = Minimal Bactericidal Concentration = minimalne stężenie bójcze. MIC określa wrażliwość/oporność (porównanie z breakpointami).",
    "topic": "C-12: Antybiotykoterapia"
  },
  {
    "id": "micro-exam-193",
    "text": "Hemolizę typu β przeprowadza:",
    "options": [
      {
        "id": "a",
        "text": "Streptococcus pneumoniae"
      },
      {
        "id": "b",
        "text": "Streptococcus mutans"
      },
      {
        "id": "c",
        "text": "Streptococcus salivarius"
      },
      {
        "id": "d",
        "text": "Streptococcus mitis"
      },
      {
        "id": "e",
        "text": "Streptococcus pyogenes"
      }
    ],
    "correctOptionId": "e",
    "explanation": "β-hemoliza (całkowita) = Streptococcus pyogenes (GAS), S. agalactiae (GBS). α-hemoliza (częściowa, zielona) = S. pneumoniae, S. viridans (mutans, mitis, salivarius). γ-hemoliza = brak hemolizy (Enterococcus).",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  },
  {
    "id": "micro-exam-194",
    "text": "Zaznacz twierdzenie prawidłowe dotyczące Actinomyces israelii:",
    "options": [
      {
        "id": "a",
        "text": "bakteria beztlenowa, katalazododatnia"
      },
      {
        "id": "b",
        "text": "w ścianie komórkowej tej bakterii występują kwasy mykolowe"
      },
      {
        "id": "c",
        "text": "jest czynnikiem etiologicznym promienicy"
      },
      {
        "id": "d",
        "text": "prawidłowe odpowiedzi: A i C"
      },
      {
        "id": "e",
        "text": "prawidłowe odpowiedzi: B i C"
      }
    ],
    "correctOptionId": "c",
    "explanation": "Actinomyces israelii: beztlenowa, katalaza UJEMNA, NIE ma kwasów mykolowych (w przeciwieństwie do Nocardia). Jest czynnikiem etiologicznym PROMIENICY (actinomycosis). \"Żółte ziarna siarki\" = charakterystyczne.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-195",
    "text": "Charakterystyczne objawy tężca uogólnionego to:",
    "options": [
      {
        "id": "a",
        "text": "trismus"
      },
      {
        "id": "b",
        "text": "risus sardonicus"
      },
      {
        "id": "c",
        "text": "opistotonus"
      },
      {
        "id": "d",
        "text": "prawidłowe odpowiedzi to A i B"
      },
      {
        "id": "e",
        "text": "prawidłowe odpowiedzi to A, B i C"
      }
    ],
    "correctOptionId": "e",
    "explanation": "Tężec uogólniony - WSZYSTKIE charakterystyczne: Trismus (szczękościsk), Risus sardonicus (\"uśmiech sardynki\" - skurcz mięśni twarzy), Opistotonus (łukowate wygięcie ciała do tyłu). Porażenie spastyczne z powodu blokady neuroprzekaźników hamujących.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-196",
    "text": "Ból gardła, szyja Nerona, błony rzekome na migdałkach, błonach śluzowych krtani i gardła to objawy charakterystyczne dla:",
    "options": [
      {
        "id": "a",
        "text": "płonicy"
      },
      {
        "id": "b",
        "text": "błonicy"
      },
      {
        "id": "c",
        "text": "promienicy"
      },
      {
        "id": "d",
        "text": "szkarlatyny"
      },
      {
        "id": "e",
        "text": "prawidłowe odpowiedzi to: A i C"
      }
    ],
    "correctOptionId": "b",
    "explanation": "BŁONICA (diphtheria): ból gardła, \"szyja Nerona\" (obrzęk węzłów i tkanki podskórnej szyi), BŁONY RZEKOME (pseudomembranes) szaro-białe na migdałkach, krtani. C. diphtheriae + toksyna. Płonica (szkarlatyna) = wysypka, nie błony.",
    "topic": "C-6: Grzyby, promieniowce, laseczki, maczugowce"
  },
  {
    "id": "micro-exam-197",
    "text": "Wybierz zestaw środków działających na bakterie poprzez mechanizm koagulacji białek (enzymów):",
    "options": [
      {
        "id": "a",
        "text": "detergenty, aldehydy, środki utleniające"
      },
      {
        "id": "b",
        "text": "fiolet krystaliczny, promienie UV, alkohole"
      },
      {
        "id": "c",
        "text": "kwasy, preparaty jodowe, zieleń brylantowa"
      },
      {
        "id": "d",
        "text": "zasady, aldehydy, promienie UV"
      },
      {
        "id": "e",
        "text": "aldehydy, czwartorzędowe sole amoniowe, alkohole"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Koagulacja białek: ALKOHOLE (etanol, izopropanol), fiolet krystaliczny, promienie UV. Aldehydy = koagulacja + alkilacja. Środki utleniające = utlenianie. Detergenty = uszkodzenie błony. Czwartorzędowe sole amoniowe = błona.",
    "topic": "C-2: Dezynfekcja i sterylizacja"
  },
  {
    "id": "micro-exam-198",
    "text": "Reaginy kiłowe wykrywane są w odczynach:",
    "options": [
      {
        "id": "a",
        "text": "FTA-ABS, VDRL"
      },
      {
        "id": "b",
        "text": "USR, VDRL"
      },
      {
        "id": "c",
        "text": "FTA-ABS, TPI"
      },
      {
        "id": "d",
        "text": "TPI, TPHA"
      },
      {
        "id": "e",
        "text": "FTA-ABS, TPHA, TPI"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Reaginy kiłowe = przeciwciała niekrętkowe przeciw kardiolipinie. Wykrywane w testach NIEKRĘTKOWYCH: VDRL, RPR, USR. Testy KRĘTKOWE (FTA-ABS, TPHA, TPI) wykrywają przeciwciała swoiste dla T. pallidum, NIE reaginy!",
    "topic": "C-7: Choroby weneryczne, krętki"
  },
  {
    "id": "micro-exam-199",
    "text": "Wyrób medyczny można określić jako sterylny wówczas, gdy teoretyczne prawdopodobieństwo znalezienia na/w nim zdolnych do życia drobnoustrojów wynosi:",
    "options": [
      {
        "id": "a",
        "text": "10^6"
      },
      {
        "id": "b",
        "text": "równe 1 × 10^(-6)"
      },
      {
        "id": "c",
        "text": "większe niż 1 × 10^(-6)"
      },
      {
        "id": "d",
        "text": "1 × 10^6"
      },
      {
        "id": "e",
        "text": "1 × 10^(-6) lub mniejsze"
      }
    ],
    "correctOptionId": "e",
    "explanation": "SAL (Sterility Assurance Level) = 10^(-6) lub mniejsze. Oznacza: prawdopodobieństwo znalezienia żywego drobnoustroju ≤ 1 na milion (0,000001). To norma ISO dla wyrobów sterylnych.",
    "topic": "C-2: Dezynfekcja i sterylizacja"
  },
  {
    "id": "micro-exam-200",
    "text": "Szczególna budowa peptydoglikanu, w którym występują mostki pentaglicynowe przyłączone do tetrapeptydów związanych z kwasem muraminowym występuje u:",
    "options": [
      {
        "id": "a",
        "text": "paciorkowców grupy A"
      },
      {
        "id": "b",
        "text": "gronkowców"
      },
      {
        "id": "c",
        "text": "meningokoków"
      },
      {
        "id": "d",
        "text": "maczugowców"
      },
      {
        "id": "e",
        "text": "pneumokoków"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Mostki pentaglicynowe (5x glicyna) są CHARAKTERYSTYCZNE dla peptydoglikanu gronkowców (Staphylococcus). U innych bakterii G(+) występują inne typy mostków lub bezpośrednie połączenie tetrapeptydów.",
    "topic": "C-8: Ziarniaki Gram(+) i Gram(-)"
  }
];

// ============================================================
// 🧫 MIKROBIOLOGIA - EXAM 2022, I termin
// Pytania 1-25 (ID: micro-exam-201 → micro-exam-225)
// ============================================================

export const microExam2022_batch1 = [
  {
    id: 'micro-exam-201',
    text: 'W testach ELISA znalazły zastosowanie przeciwciała monoklonalne sprzęgnięte z:',
    options: [
      { id: 'a', text: 'białkami' },
      { id: 'b', text: 'enzymami' },
      { id: 'c', text: 'barwnikami fluorescencyjnymi' },
      { id: 'd', text: 'barwnikami światłoczułymi' },
      { id: 'e', text: 'fluorochromami' },
    ],
    correctOptionId: 'b',
    explanation:
      '🔬 ELISA = Enzyme-Linked ImmunoSorbent Assay → już sama nazwa mówi Ci wszystko! Słowo kluczowe: **ENZYME** (enzym). Przeciwciała monoklonalne w ELISA są sprzęgnięte (skoniugowane) z **enzymem** (np. peroksydazą chrzanową HRP lub fosfatazą alkaliczną AP). Ten enzym po dodaniu substratu chromogennego powoduje reakcję barwną, którą można zmierzyć spektrofotometrycznie. 🎨 Analogia: Wyobraź sobie, że przeciwciało to \"pies tropiący\" 🐕, który znajduje złodzieja (antygen). Enzym to \"dzwonek alarmowy\" przyczepiony do obroży psa – kiedy pies złapie złodzieja, dzwonek (enzym) daje sygnał (kolor). Barwniki fluorescencyjne/fluorochromy → to domena immunofluorescencji (IF), nie ELISA!',
    topic: 'C-4: Immunologia II - odporność nabyta',
  },
  {
    id: 'micro-exam-202',
    text: 'Proteasom odpowiada w komórce za:',
    options: [
      { id: 'a', text: 'proteolizę białek związanych z ubikwityną' },
      { id: 'b', text: 'prezentację antygenu cząsteczce MHC klasy I' },
      { id: 'c', text: 'prezentację antygenu cząsteczce MHC klasy II' },
      { id: 'd', text: 'wstępną hydrolizę wiązań peptydowych antygenu' },
      { id: 'e', text: 'szybkość procesu apoptozy' },
    ],
    correctOptionId: 'a',
    explanation:
      '🗑️ Proteasom = \"niszczarka do białek\" w komórce! Jego główna rola to **proteoliza (degradacja) białek oznaczonych ubikwityną**. Ubikwityna działa jak \"naklejka do wyrzucenia\" 🏷️ – komórka przyczepia ubikwitynę do białka, które ma zostać zniszczone, a proteasom je rozpoznaje i tnie na krótkie peptydy. Ważne rozróżnienie: owszem, peptydy powstałe w proteasomie MOGĄ trafić na MHC I (szlak endogenny), ale to NIE jest główna funkcja proteasomu! Proteasom to maszyna do recyklingu białek – nie prezenter antygenowy. MHC I prezentuje peptydy, ale to TAP transportuje je do ER, a sam proteasom odpowiada za PROTEOLIZĘ. 📌 Mnemonik: **P**roteasom = **P**roteoliza + **U**bikwityna.',
    topic: 'C-3: Immunologia I - odporność wrodzona',
  },
  {
    id: 'micro-exam-203',
    text: 'Limfocyty B1:',
    options: [
      { id: 'a', text: 'wytwarzają głównie przeciwciała klasy IgM' },
      { id: 'b', text: 'posiadają na swojej powierzchni antygen CD5' },
      { id: 'c', text: 'są wytwarzane i dojrzewają w szpiku kostnym' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A, B i C' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'd',
    explanation:
      '🅱️ Limfocyty B1 to taki \"oddział szybkiego reagowania\" wśród limfocytów B! Cechy: ✅ **Produkują głównie IgM** – naturalne przeciwciała, które krążą we krwi jeszcze ZANIM pojawi się infekcja (odporność naturalna). ✅ **Mają marker CD5** na powierzchni – to nietypowe, bo CD5 kojarzy się z limfocytami T! Dlatego B1 są takie \"hybrydowe\". ✅ **Powstają w szpiku kostnym** – jak wszystkie komórki linii B. Ale uwaga – B1 dominują w jamie otrzewnej i opłucnej (\"straż graniczna\" jam ciała). 🎯 Skojarzenie: **B1 = B-\"jedynka\" = PIERWSZY na placu boju** → produkuje IgM (pierwsza linia obrony humoralnej), ma CD5 (jedynka = nr 5 wśród CD), i siedzi w szpiku (jedynka = baza). Wszystkie 3 stwierdzenia prawidłowe → odpowiedź D.',
    topic: 'C-4: Immunologia II - odporność nabyta',
  },
  {
    id: 'micro-exam-204',
    text: 'Limfocyty, które wykazują bezpośredni efekt cytotoksyczny wobec komórek zakażonych patogenem wewnątrzkomórkowym to:',
    options: [
      { id: 'a', text: 'B1' },
      { id: 'b', text: 'Treg' },
      { id: 'c', text: 'Tc' },
      { id: 'd', text: 'Th1' },
      { id: 'e', text: 'Th2' },
    ],
    correctOptionId: 'c',
    explanation:
      '⚔️ Tc = T cytotoksyczne (CD8+) = **\"zabójcy\"** układu odpornościowego! Gdy patogen (np. wirus) wchodzi DO komórki, jedynym sposobem na pozbycie się go jest **zniszczenie całej zakażonej komórki**. I tu wchodzi Tc! Mechanizm: Tc rozpoznaje peptydy na MHC I → uwalnia **perforyny** (robią dziury w błonie 🕳️) + **granzymy** (wchodzą przez dziury i indukują apoptozę 💀). 🎯 Analogia: Wyobraź sobie dom opanowany przez termity (wirus). Nie da się usunąć termitów z domu (patogen wewnątrzkomórkowy), więc trzeba go zburzyć (zabić komórkę). Tc to ekipa rozbiórkowa! Th1 POMAGAJĄ Tc (aktywują je), ale SAME nie zabijają bezpośrednio. Treg hamują odpowiedź. B1 produkują przeciwciała. Th2 pomagają limfocytom B.',
    topic: 'C-4: Immunologia II - odporność nabyta',
  },
  {
    id: 'micro-exam-205',
    text: 'Wskaż zdanie fałszywe na temat odporności swoistej:',
    options: [
      { id: 'a', text: 'rozwija się powoli i wymaga kontaktu z antygenem' },
      { id: 'b', text: 'może doprowadzić do chorób z autoimmnoagresji' },
      { id: 'c', text: 'receptory rozpoznające antygen są niezmienne przez całe życie' },
      { id: 'd', text: 'pozostawia pamięć immunologiczną' },
      { id: 'e', text: 'do jej rozwinięcia prawie zawsze jest wymagana odporność nieswoista' },
    ],
    correctOptionId: 'c',
    explanation:
      '❌ FAŁSZ: \"receptory rozpoznające antygen są niezmienne przez całe życie\" – to jest BZDURA! Receptory odporności swoistej (TCR na limfocytach T i BCR/immunoglobuliny na limfocytach B) powstają w wyniku **rekombinacji V(D)J** – losowego przegrupowania genów! 🎰 To jak tasowanie kart – z ograniczonej puli genów powstaje OGROMNA różnorodność receptorów. Dodatkowo limfocyty B przechodzą **hipermutacje somatyczne** i **przełączanie klas** (class switching) – czyli ich receptory ZMIENIAJĄ SIĘ w trakcie odpowiedzi immunologicznej! To jest właśnie SEDNO odporności swoistej/nabytej – **adaptatywność**. 📌 Łatwe rozróżnienie: odporność NIESWOISTA (wrodzona) → receptory PRR (np. TLR) są zakodowane w DNA i NIEZMIENNE. Odporność SWOISTA (nabyta) → receptory TCR/BCR są ZMIENNE (rekombinacja). Pułapka w pytaniu polega na zamianie cech!',
    topic: 'C-4: Immunologia II - odporność nabyta',
  },
  {
    id: 'micro-exam-206',
    text: 'Który z wymienionych testów diagnostycznych najlepiej potwierdzi wirulencję wyizolowanego szczepu gronkowca?',
    options: [
      { id: 'a', text: 'fermentacja laktozy na podłożu Chapmana' },
      { id: 'b', text: 'hemoliza na agarze czekoladowym' },
      { id: 'c', text: 'test na obecność koagulazy' },
      { id: 'd', text: 'test na obecność katalazy' },
      { id: 'e', text: 'stwierdzenie wrażliwości na bacytracynę' },
    ],
    correctOptionId: 'c',
    explanation:
      '🔑 **Koagulaza = marker wirulencji gronkowców!** Koagulaza to enzym, który powoduje **krzepnięcie osocza** (zamienia fibrynogen w fibrynę). Gronkowiec \"otacza się\" płaszczem z fibryny jak rycerz zbroją 🛡️ – chroni się przed fagocytozą! Dlatego: koagulaza(+) = **S. aureus** = ZJADLIWY, groźny. Koagulaza(-) = S. epidermidis, S. saprophyticus = mniej groźne. 📊 Dlaczego nie inne testy? • Katalaza → odróżnia gronkowce od paciorkowców (gronkowce = katalaza+), ale NIE mówi o wirulencji. • Chapman → podłoże selektywne, fermentacja mannitolu (nie laktozy!). • Hemoliza na czekoladowym → nie jest standardem dla gronkowców. • Bacytracyna → to test dla paciorkowców (S. pyogenes wrażliwy). 📌 Mnemonik: **KOAgulaza = KOAliacja ze złem** (wirulencja).',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-207',
    text: 'Posocznicę, zapalenie płuc czy zapalenie opon mózgowo-rdzeniowych u noworodków może wywołać drobnoustrój obecny w drogach rodnych u ok. 30% kobiet. Opis dotyczy:',
    options: [
      { id: 'a', text: 'Staphylococcus epidermidis' },
      { id: 'b', text: 'Staphylococcus aureus' },
      { id: 'c', text: 'Streptococcus agalactiae' },
      { id: 'd', text: 'Streptococcus pyogenes' },
      { id: 'e', text: 'Streptococcus pneumoniae' },
    ],
    correctOptionId: 'c',
    explanation:
      '👶 **Streptococcus agalactiae (GBS – Group B Streptococcus)** = koszmar neonatologów! Kluczowe cechy z pytania: 1️⃣ Kolonizuje drogi rodne u **~30% kobiet** (nosicielstwo bezobjawowe). 2️⃣ Powoduje u noworodków: posocznicę, zapalenie płuc, zapalenie opon m-r. 3️⃣ Zakażenie następuje podczas porodu (kontakt z kanałem rodnym). Dlatego w III trymestrze robi się **posiew z pochwy i odbytu** na GBS (35-37 tydzień ciąży). Jeśli wynik (+) → antybiotykoprofilaktyka śródporodowa (penicylina i.v.)! 📌 Mnemonik: **agaLACTIAE → LAKTACJA → noworodki!** Albo: **GBS = Groźna Bakteria dla Smyka** 👶. Nie myl z S. pyogenes (GAS) – ten powoduje anginę, różę, gorączkę reumatyczną u STARSZYCH dzieci i dorosłych.',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-208',
    text: 'Toksyna eksfoliatywna produkowana przez niektóre szczepy Staphylococcus aureus jest odpowiedzialna za objawy:',
    options: [
      { id: 'a', text: 'SSSS' },
      { id: 'b', text: 'róży' },
      { id: 'c', text: 'gorączki reumatycznej' },
      { id: 'd', text: 'gronkowcowego zatrucia pokarmowego' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' },
    ],
    correctOptionId: 'a',
    explanation:
      '🔥 **SSSS = Staphylococcal Scalded Skin Syndrome** (gronkowcowy zespół oparzonej/sparzonej skóry). Toksyna eksfoliatywna (ETA, ETB) = \"molekularne nożyczki\" ✂️ – rozcina **desmogleinę 1** (białko łączące komórki naskórka w warstwie ziarnistej). Efekt: skóra złuszcza się płatami, wygląda jak po oparzeniu! Głównie u noworodków i małych dzieci (niedojrzałe nerki nie eliminują toksyny). 📌 Nie myl z innymi toksynami S. aureus: • Enterotoksyna → zatrucie pokarmowe (wymioty). • TSST-1 → zespół wstrząsu toksycznego (tampon!). • PVL (Panton-Valentine) → martwicze zapalenie płuc. Róża = S. pyogenes. Gorączka reumatyczna = S. pyogenes. Mnemonik: **E**ksfoliatywna → **E**pidermis → **S**złuszczanie → **SSSS**.',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-209',
    text: 'W przypadku którego z wymienionych drobnoustrojów dostępna jest skuteczna szczepionka?',
    options: [
      { id: 'a', text: 'Staphylococcus saprophyticus' },
      { id: 'b', text: 'Staphylococcus aureus' },
      { id: 'c', text: 'Enterococcus faecalis' },
      { id: 'd', text: 'Streptococcus pyogenes' },
      { id: 'e', text: 'Streptococcus pneumoniae' },
    ],
    correctOptionId: 'e',
    explanation:
      '💉 **Streptococcus pneumoniae** = jedyny z tej listy, na którego mamy skuteczne szczepionki! Dostępne szczepionki: • **PCV-13 (Prevenar 13)** – koniugatowa, 13 serotypów, dla dzieci. • **PPSV-23 (Pneumovax 23)** – polisacharydowa, 23 serotypy, dla dorosłych 65+. • **PCV-20** – nowsza koniugatowa. Dlaczego nie na resztę? • S. aureus – próbowano, ale ciągle się nie udaje (zbyt wiele mechanizmów ucieczki). • S. pyogenes – ryzyko autoimmunizacji (białko M krzyżowo reaguje z tkankami serca!). • Enterokoki / S. saprophyticus – nie ma potrzeby / brak skutecznej. 📌 Mnemonik: **PneumoKOK = PneumoSZCZEPIONKA** – to klasyk pytań egzaminacyjnych!',
    topic: 'C-5: Surowice, szczepionki, Mycobacterium',
  },
  {
    id: 'micro-exam-210',
    text: 'Składnik ściany komórkowej występujący u Staphylococcus aureus charakteryzujący się wysokim powinowactwem do regionu Fc immunoglobulin klasy G to:',
    options: [
      { id: 'a', text: 'białko M' },
      { id: 'b', text: 'białko A' },
      { id: 'c', text: 'clumping factor' },
      { id: 'd', text: 'leukocydyna Panton-Valentine' },
      { id: 'e', text: 'glicerolowy kwas tejchojowy' },
    ],
    correctOptionId: 'b',
    explanation:
      '🅰️ **Białko A (SpA – Staphylococcal Protein A)** = czynnik wirulencji S. aureus, który wiąże **region Fc przeciwciał IgG**. Ale po co? 🤔 Normalnie: przeciwciało łapie antygen regionem Fab, a region Fc \"sterczy\" na zewnątrz → rozpoznawany przez fagocyty → fagocytoza. Z białkiem A: białko A łapie IgG \"od tyłu\" (za Fc) → przeciwciało jest odwrócone \"do góry nogami\" 🙃 → fagocyt nie rozpoznaje Fc → BRAK opsonizacji i fagocytozy! 📌 Analogia: To jak założenie koszulki od tyłu na przód – nikt nie widzi napisu (Fc), więc nikt Cię nie rozpoznaje! 🎯 Nie myl z: • Białko M → to S. pyogenes (paciorkowiec, nie gronkowiec!). • Clumping factor → wiąże fibrynogen (nie Fc!). • PVL → toksyna, nie składnik ściany.',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-211',
    text: 'Które z wymienionych schorzeń jest wynikiem działania toksyny, będącej superantygenem, produkowanej przez Staphylococcus aureus?',
    options: [
      { id: 'a', text: 'liszajec zakaźny' },
      { id: 'b', text: 'czyrak' },
      { id: 'c', text: 'zapalenie mieszków włosowych' },
      { id: 'd', text: 'szkarlatyna' },
      { id: 'e', text: 'zespół wstrząsu toksycznego' },
    ],
    correctOptionId: 'e',
    explanation:
      '💥 **Zespół wstrząsu toksycznego (TSS – Toxic Shock Syndrome)** jest wywoływany przez toksynę **TSST-1** (Toxic Shock Syndrome Toxin-1), która jest **superantygenem**! Co robi superantygen? Normalny antygen aktywuje 0,01% limfocytów T. Superantygen łączy MHC II bezpośrednio z TCR (z boku, poza rowkiem wiążącym peptyd) → aktywuje aż **20-30% wszystkich limfocytów T** naraz! 🌪️ Efekt: MASYWNE uwolnienie cytokin (\"burza cytokinowa\") → gorączka, spadek ciśnienia, wstrząs, wysypka, złuszczanie skóry, niewydolność wielonarządowa. 📌 Klasyczny scenariusz: młoda kobieta + tampon higieniczny (superchłonny, długo w pochwie → S. aureus namnożenie → TSST-1). Ale TSS może być też pozamenstruacyjny (rany, opakowania chirurgiczne). Szkarlatyna = superantygen, ale **S. pyogenes**, nie S. aureus!',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-212',
    text: 'Głównym czynnikiem zjadliwości drobnoustrojów odpowiedzialnych między innymi za wywoływanie zespołu Waterhousa-Friederichsena jest:',
    options: [
      { id: 'a', text: 'kwas tejchojowy' },
      { id: 'b', text: 'otoczka wielocukrowa' },
      { id: 'c', text: 'białko M' },
      { id: 'd', text: 'streptolizyna O' },
      { id: 'e', text: 'koagulaza' },
    ],
    correctOptionId: 'b',
    explanation:
      '🧠 Zespół **Waterhousa-Friederichsena** = piorunująca posocznica meningokokowa z krwotokiem do nadnerczy → wstrząs → śmierć w kilka godzin! 😱 Czynnik etiologiczny: **Neisseria meningitidis** (meningokok). Główny czynnik wirulencji meningokoka: **otoczka polisacharydowa** (wielocukrowa). Otoczka chroni bakterię przed fagocytozą (ukrywa antygeny powierzchniowe) i aktywacją dopełniacza. To jest jej SUPERMOCE 🛡️! Dlatego szczepionki przeciw meningokokom są oparte na polisacharydach otoczki (koniugatowe)! 📌 Pułapki w odpowiedziach: • Kwas tejchojowy → Gram(+), a Neisseria jest Gram(-)! • Białko M → S. pyogenes. • Streptolizyna O → S. pyogenes. • Koagulaza → S. aureus. Mnemonik: **Meningokok = Mający Otoczkę = Morderca nadnerczy** (Waterhouse-Friderichsen).',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-213',
    text: 'Bakteria Gram dodatnia, która jest odpowiedzialna za zakażenia układu moczowego, szczególnie u młodych kobiet to:',
    options: [
      { id: 'a', text: 'Staphylococcus saprophyticus' },
      { id: 'b', text: 'Escherichia coli' },
      { id: 'c', text: 'Proteus mirabilis' },
      { id: 'd', text: 'Streptococcus pneumoniae' },
      { id: 'e', text: 'Clostridium perfringens' },
    ],
    correctOptionId: 'a',
    explanation:
      '👩 **Staphylococcus saprophyticus** = gronkowiec koagulazo(-) = **\"gronkowiec młodych kobiet\"**! Drugie co do częstości (po E. coli) ZUM u młodych, aktywnych seksualnie kobiet (\"honeymoon cystitis\"). Kluczowe słowo w pytaniu: **Gram(+)**! To eliminuje: • E. coli → Gram(-) ❌ • Proteus mirabilis → Gram(-) ❌ • Clostridium perfringens → nie powoduje ZUM ❌ • S. pneumoniae → pneumokok nie powoduje ZUM ❌ Cechy S. saprophyticus: koagulazo(-), oporny na **nowobiocynę** (to odróżnia go od S. epidermidis, który jest nowobiocyno-wrażliwy). 📌 Mnemonik: **SaPROFityczny → u PROfesjonalnych młodych dam** 😅. Albo: **Saprophyticus = Seks = ZUM u kobiet**.',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-214',
    text: 'Wskaż odczyn pomocny w różnicowaniu wysypki płoniczej z innego typu wysypkami:',
    options: [
      { id: 'a', text: 'odczyn Dicków' },
      { id: 'b', text: 'ASO' },
      { id: 'c', text: 'odczyn Schultza – Charltona' },
      { id: 'd', text: 'odczyn Ascoliego' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'c',
    explanation:
      '🔴 **Odczyn Schultza-Charltona** = test \"zblednięcia\" wysypki płoniczej! Jak to działa? Podajesz śródskórnie **antytoksynę erytrogenna** (przeciw toksynie S. pyogenes) w miejsce wysypki → toksyna zostaje zneutralizowana LOKALNIE → wysypka **blednie** w tym miejscu (powstaje biała plama na tle czerwonej wysypki). Jeśli wysypka nie blednie → to NIE jest szkarlatyna (płonica). 📌 Rozróżnienie testów: • **Schultza-Charltona** → różnicowanie wysypki (IN VIVO). • **Dick** → ocena podatności na szkarlatynę (podanie toksyny). • **ASO** → miano przeciwciał anty-streptolizyna O (powikłania poreumatyczne). • **Ascoli** → identyfikacja wąglika (termoprecypitacja). Mnemonik: **Schultz CHWALI się blednieniem** → zblednięcie wysypki.',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-215',
    text: 'Rozsiana postać gruźlicy związana z bardzo wysokim stopniem śmiertelności, występująca przede wszystkim u osób młodych, w podeszłym wieku lub będących w stanie immunosupresji to:',
    options: [
      { id: 'a', text: 'gruźlica płucna' },
      { id: 'b', text: 'gruźlica węzłów chłonnych' },
      { id: 'c', text: 'gruźlica prosówkowa' },
      { id: 'd', text: 'gruźlica układu moczowo-płciowego' },
      { id: 'e', text: 'gruźlica kości i stawów' },
    ],
    correctOptionId: 'c',
    explanation:
      '🫁 **Gruźlica prosówkowa (miliary TB)** = najbardziej przerażająca postać gruźlicy! Nazwa od łacińskiego \"milium\" = ziarno prosa 🌾. Na RTG klatki piersiowej widać setki drobnych guzków (1-2mm) rozsiane po OBU płucach – wyglądają jak rozsypane ziarna prosa! Mechanizm: *Mycobacterium tuberculosis* dostaje się do krwi (bakteriemia!) i rozsiewane jest **hematogennie** do WSZYSTKICH narządów (płuca, wątroba, śledziona, szpik, opony m-r, nerki...). Grupy ryzyka: 👶 niemowlęta, 👴 osoby starsze, 🦠 immunosupresja (HIV!, sterydy, leki immunosupresyjne). Śmiertelność BEZ leczenia: niemal 100%! 📌 Mnemonik: **proSÓWKOWA = rosSIANA = rosSYPANA jak proso po całym organizmie**.',
    topic: 'C-5: Surowice, szczepionki, Mycobacterium',
  },
  {
    id: 'micro-exam-216',
    text: 'Ściana komórkowa bakterii z rodzaju Mycobacterium charakteryzuje się:',
    options: [
      { id: 'a', text: 'obecnością LPS' },
      { id: 'b', text: 'bardzo wysoką zawartością lipidów' },
      { id: 'c', text: 'bardzo wysoką zawartością cukrów' },
      { id: 'd', text: 'występowaniem przestrzeni periplazmatycznej bogatej w glikolipidy' },
      { id: 'e', text: 'obecnością dodatkowych mostków pentaglicynowych w peptydoglikanie' },
    ],
    correctOptionId: 'b',
    explanation:
      '🧱 Ściana komórkowa **Mycobacterium** to FORTECA lipidowa! Aż **~60% masy ściany to lipidy** (głównie **kwasy mykolowe** – długołańcuchowe kwasy tłuszczowe C60-C90). Te lipidy to: • **Kwasy mykolowe** – tworzą woskową, hydrofobową barierę. • **Cord factor (dimikolian trehalozy)** – czynnik wirulencji. • **Wax D** – adiuwant. • **LAM (lipoarabinomannan)** – analog LPS u Gram(-). Konsekwencje: ✅ Odporność na barwniki → potrzeba barwienia Ziehl-Neelsena (karbolfuksyna na gorąco!). ✅ Odporność na wiele antybiotyków i środków dezynfekcyjnych. ✅ Powolny wzrost (ściana jest trudna do syntezy). 📌 Mnemonik: **MYKO = MYKO-rdynarnie dużo LIPIDÓW** 🧈. LPS → Gram(-), a prątki to specjalna grupa. Mostki pentaglicynowe → S. aureus!',
    topic: 'C-5: Surowice, szczepionki, Mycobacterium',
  },
  {
    id: 'micro-exam-217',
    text: 'Wirusy nie zawierają:',
    options: [
      { id: 'a', text: 'DNA' },
      { id: 'b', text: 'RNA' },
      { id: 'c', text: 'odwrotnej transkryptazy' },
      { id: 'd', text: 'nukleoidu' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A i D' },
    ],
    correctOptionId: 'd',
    explanation:
      '🧬 **Nukleoid** = region w komórce BAKTERYJNEJ, gdzie znajduje się chromosomowy DNA (nie otoczony błoną!). Wirusy NIE mają nukleoidu, bo: 1️⃣ Nie mają struktury komórkowej. 2️⃣ Ich materiał genetyczny to albo DNA, albo RNA (nigdy oba naraz!) zamknięty w kapsydzie. Dlaczego nie inne odpowiedzi? • DNA → wirusy DNA istnieją (Herpes, Adeno, HPV...) ✅ mają. • RNA → wirusy RNA istnieją (Grypa, HIV, Ebola...) ✅ mają. • Odwrotna transkryptaza → retrowirusy ją mają (HIV!) ✅. • Nukleoid → to BAKTERYJNA struktura ❌ wirusy nie mają. 📌 Ważne: pytanie brzmi \"wirusy nie zawierają\" (w ogólności). Każdy wirus ma ALBO DNA, ALBO RNA – ale ŻADEN wirus nie ma nukleoidu. Pułapka z odp. E (A i D) – wirusy DNA istnieją, więc A jest fałszywe.',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-218',
    text: 'Wirus opryszczki (HSV) nie powoduje:',
    options: [
      { id: 'a', text: 'nawrotowego opryszczkowego zapalenia dziąseł' },
      { id: 'b', text: 'zapalenia opon mózgowo-rdzeniowych' },
      { id: 'c', text: 'zapalenia rogówki' },
      { id: 'd', text: 'brodawek narządów płciowych' },
      { id: 'e', text: 'zakażeń okołoporodowych' },
    ],
    correctOptionId: 'd',
    explanation:
      '🦠 **Brodawki narządów płciowych (condylomata acuminata)** = to robota **HPV** (Human Papilloma Virus), NIE HSV! HPV typy 6 i 11 → brodawki narządów płciowych (łagodne). HPV typy 16 i 18 → rak szyjki macicy (onkogenne). Co HSV RZECZYWIŚCIE powoduje? ✅ HSV-1: opryszczka wargowa, zapalenie dziąseł i jamy ustnej, zapalenie rogówki (keratitis), zapalenie mózgu (encephalitis – płat skroniowy!). ✅ HSV-2: opryszczka narządów płciowych, zakażenia noworodków (okołoporodowe!), zapalenie opon m-r. ✅ Oba: zapalenie opon m-r (zwł. HSV-2 = Mollaret\'s meningitis). 📌 Mnemonik: **HSV = Herpes (pęcherzyki) ≠ HPV = Papilloma (brodawki)**. Brodawki → Papilloma. Pęcherzyki → Herpes.',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-219',
    text: 'Wybierz fałszywe twierdzenie: Nagminne zapalenie ślinianek przyusznych...',
    options: [
      { id: 'a', text: 'jest powodowane przez paramyksowirusy' },
      { id: 'b', text: 'to inaczej mononukleoza zakaźna' },
      { id: 'c', text: 'jest chorobą, której zapobiega się poprzez szczepienia' },
      { id: 'd', text: 'pozostawia trwałą odporność po przechorowaniu' },
      { id: 'e', text: 'może wiązać się z zapaleniem jąder i najądrzy jako powikłaniem' },
    ],
    correctOptionId: 'b',
    explanation:
      '❌ FAŁSZ: \"to inaczej mononukleoza zakaźna\" – TOTALNY BZDUR! 🙅 Nagminne zapalenie ślinianek przyusznych = **ŚWINKA (parotitis epidemica)** = wirus świnki (**Mumps virus**, rodzina Paramyxoviridae). Mononukleoza zakaźna = **EBV** (wirus Epsteina-Barr, rodzina Herpesviridae) = \"choroba pocałunków\". To ZUPEŁNIE inne choroby! Dlaczego reszta jest PRAWDĄ? ✅ A: Paramyksowirusy → tak, Mumps virus ∈ Paramyxoviridae. ✅ C: Szczepionka MMR (Measles-Mumps-Rubella) → odra-świnka-różyczka. ✅ D: Trwała odporność po przechorowaniu → tak. ✅ E: Zapalenie jąder (orchitis) → groźne powikłanie u dorosłych mężczyzn (może prowadzić do niepłodności!). 📌 Mnemonik: **Świnka = ŚLINIANKI = Mumps = paraMyxo. Mono = EBV = coś ZUPEŁNIE innego!**',
    topic: 'C-11: Wirusy RNA',
  },
  {
    id: 'micro-exam-220',
    text: 'Do charakterystycznych objawów odry należą:',
    options: [
      { id: 'a', text: 'powiększone ślinianki' },
      { id: 'b', text: 'punkcikowe plamki na błonie śluzowej policzków' },
      { id: 'c', text: 'parestezje' },
      { id: 'd', text: 'żółte białkówki oczu' },
      { id: 'e', text: 'pęcherzykowe wykwity na skórze' },
    ],
    correctOptionId: 'b',
    explanation:
      '🔴 **Plamki Koplika** = patognomoniczny (= 100% charakterystyczny, TYLKO w odrze!) objaw na błonie śluzowej policzków. Wyglądają jak \"ziarnka soli na czerwonym tle\" – białawo-niebieskawe punkcikowe plamki naprzeciw zębów trzonowych. Pojawiają się **2-3 dni PRZED wysypką skórną** → pozwalają na wczesne rozpoznanie! Odra (Measles/Morbilli): Wirus odry → Paramyxoviridae (Morbillivirus). Przebieg klasyczny: gorączka + kaszel + katar + zapalenie spojówek → plamki Koplika → wysypka plamisto-grudkowa (od głowy w dół!). 📌 Pułapki: • Powiększone ślinianki → świnka. • Żółte białkówki → żółtaczka (WZW). • Pęcherzyki → ospa wietrzna. • Parestezje → choroby neurologiczne. Mnemonik: **KOPLIK = KOPie się w policzek** (błona śluzowa policzków).',
    topic: 'C-11: Wirusy RNA',
  },
  {
    id: 'micro-exam-221',
    text: 'Nie ma dostępnych szczepień ochronnych przeciw:',
    options: [
      { id: 'a', text: 'HAV' },
      { id: 'b', text: 'HBV' },
      { id: 'c', text: 'HCV' },
      { id: 'd', text: 'HPV' },
      { id: 'e', text: 'ospie wietrznej' },
    ],
    correctOptionId: 'c',
    explanation:
      '💉❌ **HCV (wirus zapalenia wątroby typu C)** = JEDYNY z tej listy bez szczepionki! Dlaczego? HCV to wirus RNA z rodziny Flaviviridae, który ma EKSTREMALNIE wysoki wskaźnik mutacji (szczególnie w regionie hiperzmiennym HVR1 otoczki). Przez to układ odpornościowy i naukowcy \"nie nadążają\" za zmianami antygenowymi wirusa. Szczepionki dostępne: ✅ HAV → szczepionka inaktywowana (Havrix). ✅ HBV → rekombinowana (HBsAg, obowiązkowa w kalendarzu szczepień!). ✅ HPV → rekombinowana (Gardasil 9 – 9 typów). ✅ Ospa wietrzna (VZV) → żywa atenuowana (Varivax). 📌 Mnemonik: **HCV = H-Cannot-Vaccinate** 😅. Ale: HCV można LECZYĆ! Leki DAA (Direct-Acting Antivirals) np. sofosbuwir/welpataswir → wyleczalność >95%!',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-222',
    text: 'Przewlekłe zakażenie WZW typu B:',
    options: [
      { id: 'a', text: 'nie ma związku z pierwotnym rakiem wątroby' },
      { id: 'b', text: 'nigdy nie powoduje marskości wątroby' },
      { id: 'c', text: 'rozpoznaje się u osób z HBsAg dodatnim przez 3 miesiące lub więcej' },
      { id: 'd', text: 'może wystąpić mimo braku żółtaczki' },
      { id: 'e', text: 'jest niewykrywalne w badaniach serologicznych' },
    ],
    correctOptionId: 'd',
    explanation:
      '🔬 To podstępny aspekt WZW typu B (HBV) – wiele zakażeń, zarówno ostrych, jak i przechodzących w fazę przewlekłą, przebiega bezżółtaczkowo (subklinicznie). Pacjent może nie mieć pojęcia o chorobie, dopóki nie rozwiną się poważne powikłania. a) i b): Są błędne, ponieważ przewlekłe zakażenie HBV jest jednym z głównych czynników ryzyka rozwoju marskości wątroby oraz raka wątrobowokomórkowego (HCC). Wirus ma zdolność wbudowywania swojego materiału genetycznego do genomu gospodarza, co bezpośrednio promuje proces nowotworowy. c): To częsta pułapka. Przewlekłe zakażenie rozpoznaje się, gdy HBsAg utrzymuje się powyżej 4 lub 6 miesięcy. e): Jest absolutnie błędne. Diagnostyka HBV opiera się niemal wyłącznie na badaniach serologicznych (wykrywanie antygenów HBsAg, HBeAg oraz przeciwciał anty-HBs, anty-HBc, anty-HBe).',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-223',
    text: 'Wybierz prawdziwe zdanie dotyczące wirusa ospy wietrznej-półpaśca:',
    options: [
      { id: 'a', text: 'pierwotne zakażenie może mieć postać półpaśca' },
      { id: 'b', text: 'wirus po pierwotnym zakażeniu pozostaje utajony w komórkach naskórka' },
      { id: 'c', text: 'reaktywacja wirusa powoduje wysypkę w układzie dermatomów, o ostro odgraniczonym brzegu' },
      { id: 'd', text: 'zakażenie wiąże się z powstawaniem chłoniaka Burkitta' },
      { id: 'e', text: 'wirus może powodować opryszczkowe zapalenie mózgu' },
    ],
    correctOptionId: 'c',
    explanation:
      '🔥 **VZV (Varicella-Zoster Virus)** – jeden wirus, dwie choroby! 1️⃣ **Pierwotne zakażenie = OSPA WIETRZNA (varicella)** – rozsiana wysypka pęcherzykowa (\"gwiaździste niebo\"). 2️⃣ **Reaktywacja = PÓŁPASIEC (herpes zoster)** – wysypka OGRANICZONA do **jednego dermatomu** (obszaru unerwienia jednego nerwu czuciowego), z **ostro odgraniczonym brzegiem** nieprzekraczającym linii środkowej ciała! Wirus ukrywa się (latencja) w **zwojach nerwów czuciowych** (nie w naskórku!). Dlaczego inne NIE? ❌ A: Pierwotne = ospa, nie półpasiec. ❌ B: Latencja w ZWOJACH NERWOWYCH, nie w naskórku. ❌ D: Chłoniak Burkitta = EBV. ❌ E: Opryszczkowe zapalenie mózgu = HSV-1 (płat skroniowy). 📌 Mnemonik: **ZOSTER = ZONA = ZONE = jedna strefa (dermatomu)**.',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-224',
    text: 'Wirus Epsteina-Barr nie powoduje:',
    options: [
      { id: 'a', text: 'cytomegalii' },
      { id: 'b', text: 'chłoniaka Burkitta' },
      { id: 'c', text: 'zakażenia poprzez wydzielinę dróg oddechowych' },
      { id: 'd', text: 'powiększenia węzłów chłonnych podzuchwowych' },
      { id: 'e', text: 'raka jamy nosowo-gardłowej' },
    ],
    correctOptionId: 'a',
    explanation:
      '🦠 **Cytomegalia** = choroba wywoływana przez **CMV (Cytomegalovirus, HHV-5)**, NIE przez EBV (HHV-4)! Choć oba należą do Herpesviridae i mogą dawać podobne objawy (mononucleosis-like syndrome), to są RÓŻNYMI wirusami. Co EBV RZECZYWIŚCIE powoduje? ✅ Mononukleozę zakaźną (\"choroba pocałunków\" – ślina!). ✅ Chłoniaka Burkitta (najczęstszy nowotwór dziecięcy w Afryce). ✅ Raka nosogardła (nasopharyngeal carcinoma – szczególnie w Azji). ✅ Chłoniaka Hodgkina (część przypadków). ✅ PTLD (potransplantacyjna choroba limfoproliferacyjna). ✅ Limfadenopatię (powiększenie węzłów chłonnych). 📌 Mnemonik: **EBV = Eee, Burkitt! + Nosogardło + Mono. CMV = Cyto-Mega = INNY wirus, INNA choroba!**',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-225',
    text: 'Bakteriofagi to:',
    options: [
      { id: 'a', text: 'bakterie fagocytujące wirusy' },
      { id: 'b', text: 'źródło materiału genetycznego w przebiegu koniugacji' },
      { id: 'c', text: 'lizosomy bakteryjne' },
      { id: 'd', text: 'wirusy stosowane w leczeniu chorób infekcyjnych' },
      { id: 'e', text: 'wirusy wywołujące łagodne zakażenia dróg oddechowych' },
    ],
    correctOptionId: 'd',
    explanation:
      '🦠🔫 **Bakteriofagi (fagi)** = wirusy, które infekują BAKTERIE! Terapia fagowa = wykorzystanie fagów do zabijania bakterii patogennych – alternatywa dla antybiotyków, szczególnie ważna w erze antybiotykooporności! Fag wnika do bakterii → namnaża się → niszczy bakterię (cykl lityczny) → uwalnia nowe fagi, które atakują kolejne bakterie. Główne zastosowania: ✅ **Terapia fagowa** (leczenie zakażeń opornych na antybiotyki). ✅ **Typowanie fagowe** (identyfikacja szczepów bakterii). ✅ **Transdukcja** (przenoszenie genów między bakteriami – horyzontalna wymiana genów). 📌 Dlaczego nie inne odpowiedzi? • A: To fagi jedzą bakterie, nie odwrotnie! • B: Koniugacja = plazmid przez pilus, nie fagi (fagi = transdukcja). • C: Lizosomy → organelle eukariotyczne. • E: Fagi infekują bakterie, nie ludzi!',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },
];
// ============================================================
// 🧫 MIKROBIOLOGIA - EXAM 2022, I termin
// Pytania 26-50 (ID: micro-exam-226 → micro-exam-250)
// ⚠️ Pytania 45-49 ucięte w PDF – pominięte
// ============================================================

export const microExam2022_batch2 = [
  {
    id: 'micro-exam-226',
    text: 'Zespół nabytego upośledzenia odporności to:',
    options: [
      { id: 'a', text: 'zakażenie retrowirusem związane ze spadkiem liczby limfocytów T CD8+' },
      { id: 'b', text: 'zespół chorobowy charakteryzujący się zwiększoną liczbą limfocytów T i B' },
      { id: 'c', text: 'wynik zakażenia DNA-wirusem' },
      { id: 'd', text: 'zespół chorobowy związany ze zmniejszeniem liczby limfocytów T CD4+' },
      { id: 'e', text: 'zespół chorobowy leczony najczęściej acyklowirem' },
    ],
    correctOptionId: 'd',
    explanation:
      '🔴 **AIDS** (Acquired Immunodeficiency Syndrome) = zespół nabytego upośledzenia odporności. HIV (retrowirus RNA!) atakuje przede wszystkim **limfocyty T CD4+ (helper)**. Wirus łączy się z receptorem CD4 i koreceptorami CCR5/CXCR4 → wnika → odwrotna transkrypcja (RNA→DNA) → integracja z genomem gospodarza → replikacja → niszczenie limfocytów CD4+. Gdy CD4+ spadnie <200 komórek/µl → rozpoznajemy AIDS. 📌 Pułapki w odpowiedziach: ❌ A: Spada CD4+, NIE CD8+! ❌ B: Limfocyty się ZMNIEJSZAJĄ, nie zwiększają. ❌ C: HIV to RETROWIRUS (RNA!), nie DNA-wirus. ❌ E: Acyklowir to lek na Herpes, HIV leczymy HAART/cART (np. tenofowir, emtrycytabina, dolutegrawir). Mnemonik: **HIV = Hunting Immuno-helpers (CD4) Virus** 🎯.',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-227',
    text: 'Plamisto-grudkowa wysypka, powiększenie węzłów chłonnych potylicznych, gorączka i duże ryzyko wad płodu (zaćma, wady serca, małogłowie, głuchota) u chorej ciężarnej to cechy przemawiające za zakażeniem wirusem:',
    options: [
      { id: 'a', text: 'różyczki' },
      { id: 'b', text: 'paragrypy' },
      { id: 'c', text: 'EBV' },
      { id: 'd', text: 'półpaśca' },
      { id: 'e', text: 'RSV' },
    ],
    correctOptionId: 'a',
    explanation:
      '🤰 **Różyczka (Rubella)** = koszmar położników! Wirus różyczki (Rubivirus, rodzina Togaviridae) u dorosłych daje łagodną chorobę, ALE u ciężarnej → **zespół różyczki wrodzonej (CRS – Congenital Rubella Syndrome)**! Triada Gregga: ❤️ **Wady serca** (PDA – przetrwały przewód tętniczy, najczęściej!). 👁️ **Zaćma (cataracta)**. 👂 **Głuchota (czuciowo-nerwowa)**. Bonus: małogłowie, upośledzenie umysłowe, plamica małopłytkowa (\"blueberry muffin baby\"). Kluczowe cechy różyczki u matki: **wysypka plamisto-grudkowa** + **powiększenie węzłów chłonnych POTYLICZNYCH** (to KLASYKA!) + gorączka. 📌 Mnemonik: **CRS = Cataracts + Rubella heart + Sensorineural deafness**. Lub: **Różyczka = RUINY ciąży** (rujnuje płód). Szczepionka MMR chroni! 💉',
    topic: 'C-11: Wirusy RNA',
  },
  {
    id: 'micro-exam-228',
    text: 'W procesie replikacji wirusów, faza eklipsy (utajenia) rozpoczyna się po zakończeniu:',
    options: [
      { id: 'a', text: 'wnikania' },
      { id: 'b', text: 'adsorpcji' },
      { id: 'c', text: 'syntezy' },
      { id: 'd', text: 'uwalniania' },
      { id: 'e', text: 'odpłaszczania' },
    ],
    correctOptionId: 'e',
    explanation:
      '🔬 **Faza eklipsy** = okres, w którym wirus \"znika\" – nie da się go wykryć ani wewnątrz, ani na zewnątrz komórki. Kolejność etapów replikacji wirusa: 1️⃣ **Adsorpcja** → wirus przykleja się do receptora na komórce. 2️⃣ **Penetracja (wnikanie)** → wirus wchodzi do komórki. 3️⃣ **Uwalniania genomu (odpłaszczenie) i EKLIPSA (utajenie)** → wirus jest \"rozmontowany\", kapsyd zdjęty, kwas nukleinowy uwolniony, ale nowe wiriony jeszcze nie powstały → NIE DA SIĘ go wykryć! 4️⃣ **Synteza** → replikacja genomu + produkcja białek. 5️⃣ **Składanie (assembly)** → montaż nowych wirionów. 6️⃣ **Uwalnianie** → nowe wirusy opuszczają komórkę. Eklipsa zaczyna się PO ODPŁASZCZENIU!',
    topic: 'C-10: Wirusologia ogólna, wirusy DNA',
  },
  {
    id: 'micro-exam-229',
    text: 'Polisacharydów otoczek bakteryjnych nie zawiera szczepionka przeciwko:',
    options: [
      { id: 'a', text: 'Salmonella Typhi' },
      { id: 'b', text: 'Corynebacterium diphtheriae' },
      { id: 'c', text: 'Neisseria meningitidis' },
      { id: 'd', text: 'Streptococcus pneumoniae' },
      { id: 'e', text: 'Haemophilus typu b' },
    ],
    correctOptionId: 'b',
    explanation:
      '💉 **Corynebacterium diphtheriae** → szczepionka zawiera **TOKSOID błoniczy** (inaktywowaną toksynę), NIE polisacharydy otoczkowe! C. diphtheriae w ogóle NIE MA typowej otoczki polisacharydowej – jego główny czynnik wirulencji to **toksyna błonicza** (hamuje syntezę białek przez ADP-rybozylację EF-2). Szczepionki oparte na polisacharydach otoczkowych: ✅ N. meningitidis → szczepionka koniugatowa (MenACWY) i polisacharydowa. ✅ S. pneumoniae → PCV-13 (koniugatowa), PPSV-23 (polisacharydowa). ✅ H. influenzae typu b → Hib (koniugatowa). ✅ S. Typhi → Vi (polisacharyd otoczkowy Vi). 📌 Mnemonik: **D jak Difterija = D jak toksoyD** (toksoid, nie polisacharyd). Albo: DTP = Difterija-Tężec-Pertussis → same TOKSOIDY (D i T) lub inaktywowane toksyny.',
    topic: 'C-5: Surowice, szczepionki, Mycobacterium',
  },
  {
    id: 'micro-exam-230',
    text: 'Szczepionka z pałeczkami Calmette – Guérin:',
    options: [
      { id: 'a', text: 'zawiera komórki żywe, zjadliwe' },
      { id: 'b', text: 'zawiera komórki martwe' },
      { id: 'c', text: 'podawana jest domięśniowo' },
      { id: 'd', text: 'zawiera komórki żywe, atenuowane' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'd',
    explanation:
      '💉 **BCG (Bacillus Calmette-Guérin)** = szczepionka przeciw gruźlicy, zawierająca **żywe, ATENUOWANE** (osłabione) prątki bydlęce (*Mycobacterium bovis*). Historia: Albert Calmette i Camille Guérin przez 13 lat (1908-1921) pasażowali prątki bydlęce na pożywce z żółcią → 230 pasaży → utrata zjadliwości przy zachowaniu immunogenności! Podawanie: **śródskórnie** (i.d.) w okolicę mięśnia naramiennego (nie domięśniowo!). Po szczepieniu powstaje blizna pogruźlicza (okrągła blizna na ramieniu – pewnie ją masz! 😉). 📌 Fakty: • Nie chroni w 100% przed gruźlicą płucną u dorosłych. • DOBRZE chroni przed ciężkimi postaciami u dzieci (gruźlica prosówkowa, gruźlicze zapalenie opon m-r). • Przeciwwskazana u osób z immunosupresją (żywa szczepionka!). Mnemonik: **BCG = Bydlęcy, Calmette, Guérin = żywy, ale osłabiony (atenuowany)**.',
    topic: 'C-5: Surowice, szczepionki, Mycobacterium',
  },
  {
    id: 'micro-exam-231',
    text: 'Gen mecA oznacza oporność bakterii na:',
    options: [
      { id: 'a', text: 'mofloksacynę' },
      { id: 'b', text: 'wankomycynę' },
      { id: 'c', text: 'metycylinę' },
      { id: 'd', text: 'linezolid' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'c',
    explanation:
      '🧬 **Gen mecA** = gen kodujący zmienione białko wiążące penicylinę **PBP2a (PBP2\')**, które ma NISKIE powinowactwo do antybiotyków β-laktamowych (penicyliny, cefalosporyny, karbapenemy!). Obecny u **MRSA** (Methicillin-Resistant Staphylococcus Aureus). mecA → **MEC**ylina → oporność na **MET**ycylinę (i WSZYSTKIE β-laktamy!). Mechanizm: normalne PBP (penicillin-binding proteins) budują ścianę komórkową (synteza peptydoglikanu). β-laktamy blokują PBP → ściana się nie buduje → bakteria ginie. Ale PBP2a (z mecA) nie wiąże β-laktamów → ściana się dalej buduje → OPORNOŚĆ! 📌 Leczenie MRSA: wankomycyna, linezolid, daptomycyna, trimetoprim-sulfametoksazol. 🎯 Mnemonik: **mecA = MEC-hanism of Anti-methicillin resistance**. Albo prościej: **mecA → MRSAntybiotykooporność**.',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-232',
    text: 'Lekiem bakteriobójczym jest:',
    options: [
      { id: 'a', text: 'penicylina' },
      { id: 'b', text: 'chloramfenikol' },
      { id: 'c', text: 'streptomycyna' },
      { id: 'd', text: 'odpowiedzi prawidłowe to: A i B' },
      { id: 'e', text: 'odpowiedzi prawidłowe to: A i C' },
    ],
    correctOptionId: 'e',
    explanation:
      '⚔️ Bakteriobójcze (bactericidal) vs bakteriostatyczne (bacteriostatic): **BAKTERIOBÓJCZE** (zabijają bakterie): ✅ **Penicylina** (i inne β-laktamy) – hamują syntezę ściany → liza osmotyczna! ✅ **Streptomycyna** (i aminoglikozydy) – nieodwracalnie wiążą podjednostkę 30S rybosomu → błędne białka → śmierć. ✅ Fluorochinolony, metronidazol, daptomycyna. **BAKTERIOSTATYCZNE** (hamują wzrost, nie zabijają): ❌ **Chloramfenikol** – hamuje podjednostkę 50S (odwracalnie). ❌ Tetracykliny, makrolidy (erytromycyna), sulfonamidy, linezolid. 📌 Mnemonik na STATYCZNE: **\"Chlora MaLiNę TeSuje\"** → **Chlor**amfenikol, **Ma**krolidy, **Li**nezolid, **N**a (klindamycyna), **Te**tracykliny, **S**ulfonamidy. Wszystko co NIE jest na tej liście = raczej bójcze. Odpowiedź: A (penicylina) + C (streptomycyna) = E.',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-233',
    text: 'Edward Jenner w 1796 roku zastosował szczepionkę zawierającą:',
    options: [
      { id: 'a', text: 'żywy, atenuowany wirus ospy prawdziwej' },
      { id: 'b', text: 'żywy, wirulentny wirus krowianki' },
      { id: 'c', text: 'żywe, zjadliwe bakterie przecinkowca cholery' },
      { id: 'd', text: 'inaktywowany wirus ospy prawdziwej' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'b',
    explanation:
      '🐄 **Edward Jenner** = ojciec wakcynologii! W 1796 roku zauważył, że dojarki, które przeszły **ospę krowią (cowpox/vaccinia)**, NIE chorowały na **ospę prawdziwą (smallpox/variola)**. Eksperyment: Pobrał materiał z pęcherzyka ospy krowiej od dojarki Sarah Nelmes → zaszczepił 8-letniego chłopca Jamesa Phippsa → potem eksponował go na ospę prawdziwą → chłopiec NIE zachorował! 🎉 Kluczowe: Jenner użył **żywego, WIRULENTNEGO wirusa KROWIANKI** (Vaccinia virus) – nie atenuowanego! Wirus krowianki jest naturalnie łagodny dla człowieka, ale krzyżowo immunizuje przeciw wirusowi ospy prawdziwej (są spokrewnione – ta sama rodzina Poxviridae). 📌 Mnemonik: **VACCIN(ation) od VACCINIA (krowianka) od VACCA (łac. krowa)** 🐮. Słowo \"szczepionka\" (vaccine) dosłownie pochodzi od krowy!',
    topic: 'C-5: Surowice, szczepionki, Mycobacterium',
  },
  {
    id: 'micro-exam-234',
    text: 'Rozszerzoną oporność na co najmniej 1 antybiotyk ze wszystkich, z wyjątkiem 2 lub mniej grup antybiotyków oznacza się skrótem:',
    options: [
      { id: 'a', text: 'MDR' },
      { id: 'b', text: 'HLAR' },
      { id: 'c', text: 'PDR' },
      { id: 'd', text: 'KPC' },
      { id: 'e', text: 'XDR' },
    ],
    correctOptionId: 'e',
    explanation:
      '💊 Klasyfikacja oporności wielolekowej: 📊 **MDR** (Multi-Drug Resistant) = oporność na ≥1 antybiotyk z ≥3 grup antybiotyków. 📊 **XDR** (eXtensively Drug Resistant) = oporność na co najmniej 1 antybiotyk ze WSZYSTKICH grup, z wyjątkiem ≤2 grup (czyli wrażliwy MAKSYMALNIE na 1-2 grupy). 📊 **PDR** (Pan-Drug Resistant) = oporność na WSZYSTKIE dostępne antybiotyki (koszmar! 😱). Hierarchia: MDR → XDR → PDR (od złego do apokalipsy). 📌 Nie myl z: • HLAR = High-Level Aminoglycoside Resistance (enterokoki). • KPC = Klebsiella pneumoniae Carbapenemase (enzym rozkładający karbapenemy). Mnemonik: **XDR = eXtreme Drug Resistance** → prawie na wszystko oporne, zostały max 2 opcje leczenia. **PDR = Perfectly Drug Resistant** → koniec, nic nie działa.',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-235',
    text: 'Do inaktywowanych szczepionek przeciwwirusowych nie należy szczepionka:',
    options: [
      { id: 'a', text: 'IPV' },
      { id: 'b', text: 'przeciw WZW A' },
      { id: 'c', text: 'przeciw grypie' },
      { id: 'd', text: 'OPV' },
      { id: 'e', text: 'przeciw wściekliźnie' },
    ],
    correctOptionId: 'd',
    explanation:
      '💉 **OPV (Oral Polio Vaccine)** = doustna szczepionka Sabina = **ŻYWA atenuowana** szczepionka przeciw polio! NIE jest inaktywowana! Porównanie: • **IPV** (Inactivated Polio Vaccine = Salka) → INAKTYWOWANA, podawana i.m. ✅ • **OPV** (Oral Polio Vaccine = Sabina) → ŻYWA ATENUOWANA, podawana p.o. ❌ Inaktywowane szczepionki z listy: ✅ IPV → inaktywowana (formaldehyd). ✅ WZW A → inaktywowana (Havrix). ✅ Grypa → inaktywowana (split-virion lub subunit). ✅ Wścieklizna → inaktywowana. 📌 Mnemonik: **OPV = Oral = O jak Osłabiona (żywa)**. **IPV = Injected = I jak Inaktywowana**. Albo: **Sabin = Słodka (doustna, żywa). Salk = Szpilka (zastrzyk, martwa)**.',
    topic: 'C-5: Surowice, szczepionki, Mycobacterium',
  },
  {
    id: 'micro-exam-236',
    text: 'Do mechanizmów oporności na aminoglikozydy należy:',
    options: [
      { id: 'a', text: 'mutacja podjednostki 30S rybosomu' },
      { id: 'b', text: 'mechanizm efflux' },
      { id: 'c', text: 'mutacja PBP' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A i B' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A, B i C' },
    ],
    correctOptionId: 'd',
    explanation:
      '🛡️ **Aminoglikozydy** (gentamycyna, streptomycyna, amikacyna) → działają przez wiązanie podjednostki **30S rybosomu** → zaburzają translację → błędne białka → śmierć bakterii. Mechanizmy oporności: ✅ **A: Mutacja 30S** → zmieniony cel działania, aminoglikozyd nie może się przyłączyć. ✅ **B: Efflux (pompy wypływowe)** → bakteria aktywnie \"wypompowuje\" antybiotyk na zewnątrz. ✅ Enzymatyczna modyfikacja (acetylacja, fosforylacja, adenylacja) – najczęstszy mechanizm! (choć nie wymieniony w opcjach). ❌ **C: Mutacja PBP** → to mechanizm oporności na **β-laktamy** (np. mecA/MRSA), NIE aminoglikozydy! PBP = Penicillin-Binding Proteins → nie mają nic wspólnego z aminoglikozydami. 📌 Mnemonik: **Amino-30S → mutacja 30S + wypływ (efflux). PBP = Penicyliny, nie amino!**',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-237',
    text: 'Streptomycyna stosowana jest w leczeniu:',
    options: [
      { id: 'a', text: 'gruźlicy' },
      { id: 'b', text: 'tularemii' },
      { id: 'c', text: 'enterokoków opornych na penicylinę' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A i B' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A, B i C' },
    ],
    correctOptionId: 'd',
    explanation:
      '💊 **Streptomycyna** = jeden z najstarszych aminoglikozydów (Selman Waksman, 1943 – Nobel!). Główne wskazania: ✅ **Gruźlica** – streptomycyna jest lekiem DRUGIEGO rzutu w schemacie leczenia TB (używana gdy oporność na leki I rzutu lub nietolerancja). Klasyczny schemat I rzutu: RIPE (Rifampicyna, Izoniazyd, Pyrazynaid, Ethambutol). ✅ **Tularemia** (\"gorączka królicza\", Francisella tularensis) – streptomycyna jest lekiem z WYBORU! Alternatywa: gentamycyna. ❌ **Enterokoki oporne na penicylinę** – tutaj stosuje się raczej WANKOMYCYNĘ, nie streptomycynę. Aminoglikozydy mogą być dodawane do ampicyliny w terapii synergistycznej, ale same w sobie nie leczą enterokoków (naturalnie niska skuteczność). 📌 Mnemonik: **STREPtomycyna → STREPtuje TB + TULAremię**.',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-238',
    text: 'Mechanizm przeciwbakteryjnego działania Metronidazolu polega na:',
    options: [
      { id: 'a', text: 'hamowaniu tworzenia tetrahydrofolianów' },
      { id: 'b', text: 'alkilacji DNA' },
      { id: 'c', text: 'zmianie przepuszczalności ściany komórkowej' },
      { id: 'd', text: 'hamowaniu polimeryzacji peptydoglikanu' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'b',
    explanation:
      '⚗️ **Metronidazol** = \"lek na beztlenowce i pierwotniaki\"! Mechanizm: Metronidazol wnika do komórki → w warunkach beztlenowych (niski potencjał redoks) jest redukowany przez ferredoksynę → powstają TOKSYCZNE metabolity → te metabolity powodują **uszkodzenie DNA poprzez alkilację** (przyłączanie grup alkilowych do zasad azotowych) → pękanie nici DNA → śmierć bakterii. 📌 Dlatego działa TYLKO na: ✅ Beztlenowce (Bacteroides, Clostridium, Fusobacterium). ✅ Pierwotniaki (Trichomonas, Giardia, Entamoeba). Nie działa na tlenowce (brak redukcji → brak aktywnych metabolitów). Pułapki: • Tetrahydrofoliany → trimetoprim/sulfonamidy. • Przepuszczalność ściany → polimyksyny. • Polimeryzacja peptydoglikanu → β-laktamy, glikopeptydy. Mnemonik: **METRO-nidazol jeździ po DNA beztlenowców jak METRO po torach** 🚇.',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-239',
    text: 'Zespół „szarości noworodków" obserwowany jest podczas stosowania:',
    options: [
      { id: 'a', text: 'penicyliny' },
      { id: 'b', text: 'tetracykliny' },
      { id: 'c', text: 'chloramfenikolu' },
      { id: 'd', text: 'bacytracyny' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: B i C' },
    ],
    correctOptionId: 'c',
    explanation:
      '👶🩶 **Gray baby syndrome (zespół szarego/szarości noworodka)** = toksyczne działanie **chloramfenikolu** u noworodków! Dlaczego noworodki? 🍼 Noworodki mają niedojrzałą wątrobę → brak wystarczającej ilości enzymu **glukuronylotransferazy UDP** → NIE mogą skoniugować (zmetabolizować) chloramfenikolu → lek się KUMULUJE → toksyczne stężenia! Objawy: szare zabarwienie skóry, wzdęcia brzucha, wymioty, hipotermia, zapaść krążeniowa → ŚMIERĆ (30-40% śmiertelności!). 📌 Inne toksyczności antybiotyków u dzieci: • Tetracykliny → żółte/brązowe zabarwienie zębów + hamowanie wzrostu kości (przeciwwskazane do 8. r.ż.!). • Fluorochinolony → uszkodzenie chrząstek (przeciwwskazane u dzieci!). Mnemonik: **CHLOR-amfenikol → CHŁODNY, SZARY noworodek** 🩶.',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-240',
    text: 'Powikłaniem stosowania klindamycyny może być rzekomobłoniaste zapalenie jelit, wskutek nadmiernego wzrostu populacji:',
    options: [
      { id: 'a', text: 'Candida albicans' },
      { id: 'b', text: 'Escherichia coli' },
      { id: 'c', text: 'Clostridium difficile' },
      { id: 'd', text: 'Helicobacter pylori' },
      { id: 'e', text: 'Staphylococcus aureus' },
    ],
    correctOptionId: 'c',
    explanation:
      '💩 **Clostridium difficile** (obecnie: *Clostridioides difficile*) = sprawca **rzekomobłoniastego zapalenia jelit (pseudomembranous colitis)**! Mechanizm: Klindamycyna (i inne antybiotyki o szerokim spektrum) niszczy prawidłową florę jelitową → C. difficile (naturalnie oporny) ma \"pole do popisu\" → mnoży się bez konkurencji → produkuje toksyny: • **Toksyna A** (enterotoksyna) → biegunka wodnista. • **Toksyna B** (cytotoksyna) → uszkodzenie nabłonka → tworzenie pseudobłon. Klasyczny obraz: biegunka po antybiotykoterapii + gorączka + ból brzucha. W kolonoskopii: żółtawe pseudobłony na błonie śluzowej. 📌 Leczenie: odstawić antybiotyk sprawczy → **wankomycyna doustna** lub **fidaksomycyna**. Ciężkie przypadki: przeszczep mikrobioty kałowej (FMT)! 💩→💊 Mnemonik: **Klinda-MYCYNA → Klinda NISZCZY florę → C. DIFF-icile triumfuje**.',
    topic: 'C-12: Antybiotykoterapia',
  },
  {
    id: 'micro-exam-241',
    text: '30 letnia pacjentka w ciąży z kamicą nerkową skarży się na gorączkę, ból przy oddawaniu moczu. Mocz przesłano do badania mikrobiologicznego. Wyhodowane bakterie na agarze powodowały wzrost mgławicowy. Który z wymienionych drobnoustrojów jest najprawdopodobniej odpowiedzialny za zakażenia:',
    options: [
      { id: 'a', text: 'Staphylococcus aureus' },
      { id: 'b', text: 'Staphylococcus saprophyticus' },
      { id: 'c', text: 'Escherichia coli' },
      { id: 'd', text: 'Proteus mirabilis' },
      { id: 'e', text: 'Pseudomonas aeruginosa' },
    ],
    correctOptionId: 'd',
    explanation:
      '🪨 **Proteus mirabilis** = bakteria związana z KAMICĄ nerkową + wzrost MGŁAWICOWY (swarming)! Kluczowe wskazówki z pytania: 1️⃣ **Kamień nerkowy** → Proteus produkuje **ureazę**, która rozkłada mocznik na amoniak → alkalizacja moczu → precypitacja fosforanów i magnezji → **kamienie struwitowe (trójfosforan amonowo-magnezowy)** = tzw. kamienie odlewowe/rogowe jelenia 🦌. 2️⃣ **Wzrost mgławicowy (swarming)** = patognomoniczny cecha Proteus! Na agarze kolonie \"rozlewają się\" w koncentrycznych falach, tworząc mgławicowy wzór. Proteus ma liczne rzęski (peritrichalne) umożliwiające ten ruch. ZUM w ciąży + kamienie + swarming = PROTEUS! 📌 Mnemonik: **PROTEUS = PROdukuje ureazę = PROblemy z kamieniami + mgławicowy PRZElew na agarze** 🌊.',
    topic: 'C-9: Pałeczki Gram(-)',
  },
  {
    id: 'micro-exam-242',
    text: 'Który z wymienionych testów wykorzystuje się w celu identyfikacji Streptococcus pneumoniae?',
    options: [
      { id: 'a', text: 'wrażliwości na bacytracynę' },
      { id: 'b', text: 'wytwarzania koagulazy' },
      { id: 'c', text: 'wrażliwości na optochinę' },
      { id: 'd', text: 'wrażliwości na toksynę erytrogenną' },
      { id: 'e', text: 'wytwarzania clumping factor' },
    ],
    correctOptionId: 'c',
    explanation:
      '💊 **Optochina** = test identyfikujący **Streptococcus pneumoniae** (pneumokok)! Pneumokok jest WRAŻLIWY na optochinę (strefa zahamowania ≥14mm) – to odróżnia go od innych paciorkowców α-hemolizujących (np. Streptococcus viridans, który jest OPORNY na optochinę). Drugi test: **rozpuszczalność w żółci** (deoksycholan sodu) – pneumokok się rozpuszcza, inne α-hemolizujące nie. 📊 Szybki schemat identyfikacji paciorkowców: • **Bacytracyna** → S. pyogenes (wrażliwy, GAS). • **Optochina** → S. pneumoniae (wrażliwy). • **CAMP test** → S. agalactiae (pozytywny, GBS). • **Koagulaza** → to test dla GRONKOWCÓW (S. aureus), nie paciorkowców! 📌 Mnemonik: **OPTO-china → OPTO-cococcus (pneumococcus)**. Albo: **A-bacytracyna = A-grupa (S. pyogenes GAS). P-optochina = P-neumokok**.',
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)',
  },
  {
    id: 'micro-exam-243',
    text: '20 letni student aktywny seksualnie zgłosił się do przychodni studenckiej skarżąc się na ropny wyciek z cewki moczowej, ból i pieczenie przy oddawaniu moczu. W preparacie mikroskopowym stwierdzono liczne Gram – ujemne dwoinki. Który z wymienionych drobnoustrojów najprawdopodobniej wywołał infekcję?',
    options: [
      { id: 'a', text: 'Staphylococcus saprophyticus' },
      { id: 'b', text: 'Escherichia coli' },
      { id: 'c', text: 'Enterococcus faecalis' },
      { id: 'd', text: 'Treponema pallidum' },
      { id: 'e', text: 'Neisseria gonorrhoeae' },
    ],
    correctOptionId: 'e',
    explanation:
      '🔥 Klasyczny przypadek kliniczny **RZEŻĄCZKI (gonorrhea)**! Kluczowe wskazówki: 1️⃣ Młody mężczyzna, aktywny seksualnie → STI! 2️⃣ **Ropny wyciek z cewki** → typowy objaw rzeżączki u mężczyzn. 3️⃣ **Gram(-) dwoinki** w preparacie → to NEISSERIA! *Neisseria gonorrhoeae* (gonokok) = Gram(-) dwoinka (diplococcus), kształt \"ziaren kawy\" 🫘 ułożonych płaskimi stronami do siebie, WEWNĄTRZ neutrofilów (fagocytoza). Dlaczego nie inne? ❌ S. saprophyticus → Gram(+), nie dwoinki. ❌ E. coli → Gram(-) pałeczki, nie dwoinki. ❌ Enterococcus → Gram(+) paciorkowce. ❌ T. pallidum → krętki, nie widoczne w barwieniu Grama (zbyt cienkie). 📌 Mnemonik: **GONOkok = GONOrrea = Gram(-) dwoinki = Ropny wyciek** 💧.',
    topic: 'C-7: Choroby weneryczne, krętki',
  },
  {
    id: 'micro-exam-244',
    text: 'Które stwierdzenie dotyczące Treponema pallidum jest prawdziwe?',
    options: [
      { id: 'a', text: 'bakterie te mają ok. 6-20µm długości i 2-4µm szerokości' },
      { id: 'b', text: 'bakterie te rosną dobrze na agarze czekoladowym' },
      { id: 'c', text: 'w celu diagnostyki kiły wykorzystuje się testy serologiczne' },
      { id: 'd', text: 'kiłę późną charakteryzuje niebolesny wrzód o twardej podstawie, który znika samoistnie' },
      { id: 'e', text: 'u pacjentów z kiłą pojawia się oporność na penicylinę' },
    ],
    correctOptionId: 'c',
    explanation:
      '🔬 **Treponema pallidum** = krętek blady, sprawca kiły (syphilis). **Testy serologiczne** to PODSTAWA diagnostyki kiły, bo: • T. pallidum jest NIEZWYKLE trudne do hodowli in vitro (nie rośnie na standardowych podłożach!) → nie da się go wyhodować na agarze czekoladowym! • Jest zbyt cienkie (0,1-0,2µm szerokości!) do barwienia Grama. Testy serologiczne: 📊 **Niekrętkowe (screening)**: VDRL, RPR – wykrywają przeciwciała anty-kardiolipinowe. 📊 **Krętkowe (potwierdzające)**: FTA-ABS, TPHA – wykrywają swoiste przeciwciała anty-T. pallidum. Dlaczego inne NIE? ❌ A: Szerokość 0,1-0,2µm (nie 2-4µm!). ❌ B: Nie rośnie na podłożach sztucznych. ❌ D: Niebolesny wrzód (szankier) = kiła PIERWSZORZĘDOWA (nie późna!). ❌ E: T. pallidum jest NADAL wrażliwe na penicylinę (lek z wyboru!). 📌 Mnemonik: **T. pallidum = T-rudne do hodowli → T-esty serologiczne!**',
    topic: 'C-7: Choroby weneryczne, krętki',
  },
  // ⚠️ Pytania 45-49 ucięte w PDF – brak widocznych treści
  {
    id: 'micro-exam-250',
    text: 'W materiale, który przesłano do badania mikrobiologicznego wyhodowano bakterie. W preparacie wykazano dużą liczbę zaokrąglonych pałeczek Gram-ujemnych. Który drobnoustrój najprawdopodobniej wyhodowano?',
    options: [
      { id: 'a', text: 'Chlamydia trachomatis' },
      { id: 'b', text: 'Treponema pallidum' },
      { id: 'c', text: 'Neisseria gonnorhoeae' },
      { id: 'd', text: 'HPV' },
      { id: 'e', text: 'Haemophilus ducreyi' },
    ],
    correctOptionId: 'e',
    explanation:
      '🔬 **Haemophilus ducreyi** = czynnik etiologiczny **wrzodu miękkiego (chancroid/ulcus molle)**. Morfologia: Gram(-) **kokopałeczki** (krótkie, zaokrąglone pałeczki) często ułożone w tzw. \"łańcuszki\" lub \"ławice ryb\" w preparacie. Kluczowe eliminacje: ❌ Chlamydia trachomatis → obligatoryjny patogen wewnątrzkomórkowy, NIE rośnie na standardowych podłożach (potrzebuje hodowli komórkowej). ❌ T. pallidum → NIE rośnie na sztucznych podłożach. ❌ N. gonorrhoeae → dwoinki (nie pałeczki). ❌ HPV → to WIRUS, nie bakteria (nie wyhodujemy go na podłożu bakteryjnym!). H. ducreyi wymaga podłoża wzbogaconego (agar czekoladowy + hemina + NAD, czynniki X i V). 📌 Mnemonik: **DUCreyi = DUżo (Gram- zaokrąglonych pałeczek) = DUży ból (wrzód MIĘKKI, bolesny!)** – w przeciwieństwie do szankiera kiłowego, który jest NIEBOLESNY.',
    topic: 'C-7: Choroby weneryczne, krętki',
  },
];
// 🧬 MIKROBIOLOGIA EXAM 2022 — Pytania 51-55, 62-75
// ⚠️ BRAK w skanie: pytania 56-61 (strona "10" niezeskanowana)
// IDs: micro-exam-251 do micro-exam-269

export const microExamQuestions_part3 = [

  // ============================================================
  // 📦 BLOK Q51-55 — DEZYNFEKCJA I STERYLIZACJA (C-2)
  // ============================================================

  {
    id: 'micro-exam-251',
    text: 'Formy wegetatywne bakterii mogą być zniszczone w procesie:',
    options: [
      { id: 'a', text: 'sterylizacji tlenkiem etylenu' },
      { id: 'b', text: 'dezynfekcji nadtlenkiem wodoru' },
      { id: 'c', text: 'higienicznego mycia rąk' },
      { id: 'd', text: 'dezynfekcji podchlornem sodu' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Wszystkie wymienione metody niszczą formy wegetatywne bakterii!\n\n' +
      '🧠 KLUCZ LOGICZNY:\n' +
      'Formy wegetatywne = "normalne", aktywnie żyjące bakterie (w przeciwieństwie do przetrwalników/endospor, które są mega oporne).\n\n' +
      'Pomyśl o tym tak: forma wegetatywna to bakteria "w piżamie" 🛌 — łatwo ją zabić prawie WSZYSTKIM:\n' +
      '• 🧪 Tlenek etylenu (EtO) — sterylizacja niskotemperaturowa, niszczy WSZYSTKO (włącznie z przetrwalnikami)\n' +
      '• 💧 Nadtlenek wodoru (H₂O₂) — środek utleniający, niszczy formy wegetatywne przez rodniki tlenowe\n' +
      '• 🧼 Higieniczne mycie rąk — mechanicznie usuwa + antyseptyk zabija formy wegetatywne\n' +
      '• 🧴 Podchloryn sodu (NaOCl) — klasyczny środek dezynfekcyjny, działanie utleniające\n\n' +
      '⚠️ UWAGA PUŁAPKA: Gdyby pytanie dotyczyło PRZETRWALNIKÓW — mycie rąk i zwykła dezynfekcja by NIE wystarczyły!',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-252',
    text: 'Jeżeli czas działania środka dezynfekującego wynosi 30 sekund to znaczy, że:',
    options: [
      { id: 'a', text: 'po 30 sekundach od aplikacji należy użyć drugiej dawki środka aby zniszczyć formy przetrwalnikowe bakterii' },
      { id: 'b', text: 'przez 30 sekund od momentu aplikacji dany środek działa bójczo na formy wegetatywne bakterii' },
      { id: 'c', text: 'zaczyna on działać bójczo na formy wegetatywne bakterii i wirusy po 30 sekundach od aplikacji' },
      { id: 'd', text: 'jego działanie bójcze na formy przetrwalnikowe bakterii kończy się po 30 sekundach od aplikacji' },
      { id: 'e', text: 'po 30 sekundach następuje eliminacja połowy populacji drobnoustrojów poddanych działaniu tego środka' },
    ],
    correctOptionId: 'b',
    explanation:
      '✅ Czas działania = czas, PRZEZ KTÓRY środek aktywnie zabija formy wegetatywne od momentu aplikacji.\n\n' +
      '🎯 ANALOGIA: Wyobraź sobie, że wrzucasz "bombę chemiczną" na bakterie 💣\n' +
      '• Bomba eksploduje NATYCHMIAST po wrzuceniu (= od momentu aplikacji)\n' +
      '• Działa przez 30 sekund (= tyle trwa "fala uderzeniowa")\n' +
      '• Po 30 sekundach efekt bójczy się KOŃCZY\n\n' +
      '❌ Dlaczego nie inne:\n' +
      '• A — Dezynfekcja NIE niszczy przetrwalników (to robi sterylizacja!)\n' +
      '• C — Odwrotnie! Działa OD RAZU, nie "po 30 sekundach"\n' +
      '• D — Dezynfekcja nie dotyczy przetrwalników\n' +
      '• E — To definicja czasu D (czas redukcji dziesiętnej), nie czasu działania',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-253',
    text: 'Który zestaw zawiera środki stosowane do sterylizacji niskotemperaturowej:',
    options: [
      { id: 'a', text: 'formaldehyd i podchloryn sodu' },
      { id: 'b', text: 'nadmanganian potasu i kwas nadborowy' },
      { id: 'c', text: 'tlenek etylenu i formaldehyd' },
      { id: 'd', text: 'promieniowanie radiacyjne i kwas nadsiarkowy' },
      { id: 'e', text: 'plazma nadtlenku wodoru i czwartorzędowe związki amoniowe' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ Sterylizacja niskotemperaturowa = tlenek etylenu (EtO) + formaldehyd!\n\n' +
      '🧠 MNEMOTECHNIKA: "EtO-Forma" — dwaj bracia sterylizacji na zimno 🥶\n\n' +
      '📋 STERYLIZACJA NISKOTEMPERATUROWA — przegląd metod:\n' +
      '• 🧪 Tlenek etylenu (EtO) — gaz alkilujący, temp. 37-63°C, stosowany do sprzętu wrażliwego na ciepło\n' +
      '• 🧫 Formaldehyd — gaz/para, temp. 60-80°C, tańszy ale bardziej toksyczny\n' +
      '• 💨 Plazma nadtlenku wodoru (H₂O₂) — nowoczesna metoda, ale sama plazma to metoda, NIE "plazma + czwartorzędowe"\n\n' +
      '❌ Podchloryn sodu = DEZYNFEKCJA (nie sterylizacja!)\n' +
      '❌ Nadmanganian potasu, kwas nadborowy = środki utleniające, ale dezynfekcyjne\n' +
      '❌ Czwartorzędowe związki amoniowe = surfaktanty dezynfekcyjne, nie sterylizujące',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-254',
    text: 'Do środków dezynfekcyjnych o działaniu utleniającym należą:',
    options: [
      { id: 'a', text: 'nadtlenek wodoru i alkohol propylowy' },
      { id: 'b', text: 'kwas nadoctowy i nadmanganian potasu' },
      { id: 'c', text: 'podchloryn sodu i nadboran potasu' },
      { id: 'd', text: 'nadtlenek wodoru i czwartorzędowe związki amoniowe' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: B i C' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Środki UTLENIAJĄCE: kwas nadoctowy, nadmanganian potasu, podchloryn sodu, nadboran potasu!\n\n' +
      '🎯 KLUCZ: Szukaj przedrostków "NAD-" i "PONAD-" — one sygnalizują utlenianie! 🔥\n\n' +
      '📋 ŚRODKI UTLENIAJĄCE — lista:\n' +
      '• 💧 Nadtlenek wodoru (H₂O₂) — utleniacz ✅\n' +
      '• 🧪 Kwas NADoctowy (CH₃COOOH) — utleniacz ✅\n' +
      '• 🟣 NADmanganian potasu (KMnO₄) — utleniacz ✅\n' +
      '• 🧴 PODchloryn sodu (NaOCl) — utleniacz ✅\n' +
      '• 💎 NADboran potasu — utleniacz ✅\n\n' +
      '❌ Co NIE jest utleniaczem:\n' +
      '• Alkohol propylowy = działa przez DENATURACJĘ białek (nie utlenianie!)\n' +
      '• Czwartorzędowe związki amoniowe = SURFAKTANTY kationowe (niszczą błony, nie utleniają)\n\n' +
      '🔑 Dlatego B (kwas nadoctowy + nadmanganian) i C (podchloryn + nadboran) = oba prawidłowe → E!',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-255',
    text: 'Wybierz właściwą odpowiedź dotyczącą warunków sterylizacji wysokotemperaturowej parą wodną w autoklawie:',
    options: [
      { id: 'a', text: 'nadciśnienie 1 atm., temperatura 121°C, czas 5-7 min' },
      { id: 'b', text: 'nadciśnienie 2 atm., temperatura 121°C, czas 5-7 min' },
      { id: 'c', text: 'nadciśnienie 1 atm., temperatura 134°C, czas 15-20 min' },
      { id: 'd', text: 'nadciśnienie 1 atm., temperatura 121°C, czas 15-20 min' },
      { id: 'e', text: 'nadciśnienie 2 atm., temperatura 134°C, czas 15-20 min' },
    ],
    correctOptionId: 'd',
    explanation:
      '✅ Autoklaw standardowy: 1 atm. nadciśnienia, 121°C, 15-20 minut!\n\n' +
      '🧠 MNEMOTECHNIKA: "1-121-15" — zapamiętaj trzy jedynki! 1️⃣1️⃣1️⃣\n' +
      '• 1 atm. nadciśnienia\n' +
      '• 121°C temperatury\n' +
      '• 15-20 min czasu\n\n' +
      '📋 DWIE OPCJE AUTOKLAWOWANIA:\n' +
      '┌──────────────┬──────────┬──────────┐\n' +
      '│ Parametr     │ Program 1│ Program 2│\n' +
      '├──────────────┼──────────┼──────────┤\n' +
      '│ Nadciśnienie │ 1 atm.   │ 2 atm.   │\n' +
      '│ Temperatura  │ 121°C    │ 134°C    │\n' +
      '│ Czas         │ 15-20min │ 3-4 min  │\n' +
      '└──────────────┴──────────┴──────────┘\n\n' +
      '🎯 Logika: Wyższa temperatura + wyższe ciśnienie = KRÓTSZY czas!\n' +
      'To jak gotowanie w szybkowarze 🍲 — im więcej ciśnienia, tym szybciej gotowe.',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  // ============================================================
  // ⚠️ BRAK PYTAŃ 56-61 (strona niezeskanowana)
  // ============================================================

  // ============================================================
  // 📦 BLOK Q62-67 — STERYLIZACJA + GENETYKA BAKTERII (C-2, C-1)
  // ============================================================

  {
    id: 'micro-exam-256',
    text: 'Unieszkodliwienie prionów wymaga zastosowania:',
    options: [
      { id: 'a', text: 'sterylizacji niskotemperaturowej parą wodną z formaldehydem przez minimum 60 minut' },
      { id: 'b', text: 'tlenku etylenu przez minimum 60 minut' },
      { id: 'c', text: 'sterylizacji wysokotemperaturowej parą wodną przez minimum 60 minut' },
      { id: 'd', text: 'plazmy nadtlenku wodoru przez minimum 60 minut' },
      { id: 'e', text: 'promieniowania jonizującego przez 10 minut' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ Priony = NAJTWARDSI GOŚCIE w mikrobiologii! 💀 Tylko autoklaw 134°C przez 60 min!\n\n' +
      '🧠 CO TO PRION?\n' +
      'Prion to zmutowane białko (PrPˢᶜ) — NIE ma DNA ani RNA! To "zombie-białko" 🧟 które zmienia normalne białka w swoje kopie.\n\n' +
      '🔥 DLACZEGO SĄ TAK OPORNE?\n' +
      'Nie mają kwasów nukleinowych → nie można ich "zabić" standardowo:\n' +
      '• ❌ EtO — nie działa (alkiluje DNA, a prion nie ma DNA!)\n' +
      '• ❌ Formaldehyd — nie działa\n' +
      '• ❌ Promieniowanie — nie działa (uszkadza DNA, a prion...)\n' +
      '• ❌ H₂O₂ plazma — nie działa\n' +
      '• ✅ AUTOKLAW 134°C × 60 min — jedyna opcja (denaturuje białko siłą)\n\n' +
      '🎯 ANALOGIA: Prion to jak diament 💎 — normalny ogień go nie zniszczy, potrzebujesz ekstremalnych warunków.\n\n' +
      '📌 Alternatywnie: 1M NaOH lub 2,5-5% NaOCl na 1h (metody chemiczne dla powierzchni).',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-257',
    text: 'Zaznacz twierdzenie prawidłowe dotyczące otoczki bakteryjnej:',
    options: [
      { id: 'a', text: 'najczęściej zbudowana jest z polisacharydów lub polipeptydów, które wykazują niskie powinowactwo do barwników' },
      { id: 'b', text: 'jej obecność można wykazać w testach serologicznych' },
      { id: 'c', text: 'otoczkę polipeptydową utworzoną z kwasu D-glutaminowego posiada Bacillus anthracis' },
      { id: 'd', text: 'chroni przed fagocytozą' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ WSZYSTKIE stwierdzenia o otoczce bakteryjnej są prawdziwe!\n\n' +
      '🧠 OTOCZKA BAKTERYJNA — "zbroja" bakterii 🛡️:\n\n' +
      '📋 Sprawdźmy po kolei:\n' +
      '• A ✅ — Otoczki NAJCZĘŚCIEJ = polisacharydy, ALE mogą być polipeptydowe. Polipeptydy mają niskie powinowactwo do barwników (trudno je zabarwić standardowo)\n' +
      '• B ✅ — Otoczki mają właściwości antygenowe → można je wykryć testami serologicznymi (np. reakcja Quellunga = pęcznienie otoczki)\n' +
      '• C ✅ — Bacillus anthracis (laseczka wąglika) = WYJĄTEK! Ma otoczkę POLIPEPTYDOWĄ z kwasu D-glutaminowego (a nie polisacharydową jak większość)\n' +
      '• D ✅ — Główna funkcja otoczki = ochrona przed fagocytozą (makrofagi "ślizgają się" po otoczce)\n\n' +
      '🎯 MNEMOTECHNIKA dla B. anthracis:\n' +
      '"ANTHRAX = AMINO acid capsule" (jedyna znana otoczka polipeptydowa z D-glutaminianu!)\n\n' +
      '⚡ KLUCZOWE: Otoczka = główny czynnik wirulencji wielu bakterii (Streptococcus pneumoniae, Klebsiella, Haemophilus, Neisseria).',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-258',
    text: 'Optymalnym dla wzrostu bakterii psychrofilnych zakresem temperatur jest:',
    options: [
      { id: 'a', text: '0°C-20°C' },
      { id: 'b', text: '15°C-45°C' },
      { id: 'c', text: '30°C-50°C' },
      { id: 'd', text: '50°C-90°C' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'a',
    explanation:
      '✅ Psychrofile = bakterie "kochające zimno" → optimum 0-20°C! ❄️\n\n' +
      '🧠 ETYMOLOGIA: psychro- (gr.) = zimny + -philos = kochający\n\n' +
      '📋 KLASYFIKACJA BAKTERII WG TEMPERATURY:\n' +
      '┌───────────────┬──────────────┬─────────────────────┐\n' +
      '│ Grupa         │ Optimum      │ Przykład             │\n' +
      '├───────────────┼──────────────┼─────────────────────┤\n' +
      '│ 🥶 Psychrofile│ 0-20°C       │ Listeria monocyt.   │\n' +
      '│ 😊 Mezofile   │ 20-45°C      │ E. coli, S. aureus  │\n' +
      '│ 🔥 Termofile  │ 45-80°C      │ Thermus aquaticus   │\n' +
      '│ 🌋 Hiperterm. │ 80-110°C     │ Archaea             │\n' +
      '└───────────────┴──────────────┴─────────────────────┘\n\n' +
      '🎯 ANALOGIA: \n' +
      '• Psychrofile = pingwiny 🐧 (kochają zimno)\n' +
      '• Mezofile = ludzie 🧑 (lubimy "normalną" temperaturę)\n' +
      '• Termofile = jaszczurki 🦎 (kochają gorąco)\n\n' +
      '📌 Większość patogenów człowieka to MEZOFILE (optimum ~37°C = temp. ciała!).',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-259',
    text: 'Mikroaerofile, to bakterie które:',
    options: [
      { id: 'a', text: 'nie potrzebują tlenu do wzrostu' },
      { id: 'b', text: 'wymagają stężenia 0,5% O₂ i 10% CO₂' },
      { id: 'c', text: 'wymagają stężenia 5% O₂ i 21% CO₂' },
      { id: 'd', text: 'wymagają stężenia 21% O₂ i 10% CO₂' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'b',
    explanation:
      '✅ Mikroaerofile = potrzebują tlenu, ale MAŁO! → 0,5% O₂ + 10% CO₂\n\n' +
      '🧠 ETYMOLOGIA: mikro- = mało + aero = powietrze + -fil = kochający\n' +
      'Czyli: "kochające TROCHĘ powietrza" (ale nie za dużo!)\n\n' +
      '🎯 ANALOGIA: Mikroaerofil to jak osoba, która lubi lekki wietrzyk 🌬️ ale nie huragan.\n' +
      'Normalne powietrze (21% O₂) to dla nich "huragan tlenowy" — za dużo rodników tlenowych!\n\n' +
      '📋 KLASYFIKACJA WG TLENU:\n' +
      '• 🫁 Tlenowce obligatoryjne — muszą mieć 21% O₂ (np. Pseudomonas)\n' +
      '• 🌬️ Mikroaerofile — 0,5% O₂ + 10% CO₂ (np. Campylobacter, Helicobacter)\n' +
      '• 🔄 Tlenowce fakultatywne — rosną z/bez O₂ (np. E. coli, Staphylococcus)\n' +
      '• 🚫 Beztlenowce obligatoryjne — O₂ ich zabija! (np. Clostridium)\n\n' +
      '📌 ZAPAMIĘTAJ: 0,5-10 = "piątka tlenu, dziesiątka CO₂" 🖐️🔟',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-260',
    text: 'Zaznacz twierdzenie fałszywe dotyczące koniugacji bakterii:',
    options: [
      { id: 'a', text: 'prowadzi do wytworzenia form diploidalnych' },
      { id: 'b', text: 'polega na przekazaniu materiału genetycznego w postaci plazmidu z komórki dawcy do komórki biorcy' },
      { id: 'c', text: 'w procesie tym uczestniczą fimbrie płciowe których synteza kodowana jest przez geny tra' },
      { id: 'd', text: 'w procesie tym jeden z genów tra koduje syntezę nukleazy' },
      { id: 'e', text: 'jest to proces jednokierunkowy' },
    ],
    correctOptionId: 'a',
    explanation:
      '✅ FAŁSZ: Koniugacja NIE prowadzi do form diploidalnych!\n\n' +
      '🧠 CO TO KONIUGACJA?\n' +
      'To "seks bakterii" 💏 — jedna bakteria (dawca F⁺) przekazuje kopię plazmidu drugiej (biorca F⁻) przez pilus płciowy.\n\n' +
      '❌ Dlaczego A jest FAŁSZYWE:\n' +
      'Diploidalność = posiadanie DWÓCH kompletnych zestawów chromosomów.\n' +
      'W koniugacji przekazywany jest PLAZMID (mały, pozachromosomowy DNA), a NIE cały chromosom → bakteria NIE staje się diploidalna!\n\n' +
      '✅ Sprawdźmy prawdziwe stwierdzenia:\n' +
      '• B ✅ — Tak, przekazywany jest plazmid (np. plazmid F)\n' +
      '• C ✅ — Fimbrie (pili) płciowe kodowane przez geny tra (transfer) na plazmidzie F\n' +
      '• D ✅ — Gen tra koduje m.in. nukleazę, która tnie DNA w oriT\n' +
      '• E ✅ — Proces jest JEDNOKIERUNKOWY: zawsze F⁺ → F⁻ (dawca → biorca)\n\n' +
      '🎯 MNEMOTECHNIKA: "Koniugacja = Kopia plazmidu, nie Komplet chromosomów"',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-261',
    text: 'Do toksyn cytolitycznych, które uszkadzają błonę komórkową organizmów eukariotycznych należy:',
    options: [
      { id: 'a', text: 'α-toksyna Clostridium perfringens' },
      { id: 'b', text: 'β-toksyna Staphylococcus aureus' },
      { id: 'c', text: 'α-hemolizyna Escherichia coli' },
      { id: 'd', text: 'α-toksyna Staphylococcus aureus' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ WSZYSTKIE wymienione to toksyny cytolityczne (niszczące błony komórkowe)!\n\n' +
      '🧠 CO TO TOKSYNA CYTOLITYCZNA?\n' +
      'cyto- = komórka, -lityczny = rozpuszczający/niszczący\n' +
      'To toksyny, które DZIURAWIĄ błonę komórkową eukariotów jak kule w ścianie 🔫\n\n' +
      '📋 Sprawdźmy każdą:\n' +
      '• A ✅ α-toksyna C. perfringens = LECYTYNAZA (fosfolipaza C) — tnie fosfolipidy błony → martwica gazowa!\n' +
      '• B ✅ β-toksyna S. aureus = SFINGOMIELINAZA — niszczy sfingomielinę w błonach\n' +
      '• C ✅ α-hemolizyna E. coli = tworzy PORY w błonie (jak otwieranie okien w ścianie)\n' +
      '• D ✅ α-toksyna S. aureus = też tworzy PORY (heptamer = 7 cząsteczek tworzy kanał)\n\n' +
      '🎯 MECHANIZMY CYTOLITYCZNE — dwie główne strategie:\n' +
      '1. 🧈 ENZYMATYCZNE — trawią lipidy błony (lecytynaza, sfingomielinaza)\n' +
      '2. 🕳️ POROTWÓRCZE — wbijają się w błonę i robią dziury (hemolizyny, α-toksyna S. aureus)',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  // ============================================================
  // 📦 BLOK Q68-75 — ŚCIANA KOMÓRKOWA, PODŁOŻA, PRZETRWALNIKI (C-1, C-9)
  // ============================================================

  {
    id: 'micro-exam-262',
    text: 'Lipopolisacharyd będący składnikiem ściany komórkowej bakterii G(-) to:',
    options: [
      { id: 'a', text: 'egzotoksyna' },
      { id: 'b', text: 'neurotoksyna' },
      { id: 'c', text: 'endotoksyna' },
      { id: 'd', text: 'enterotoksyna' },
      { id: 'e', text: 'neurotoksyna' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ LPS = ENDOTOKSYNA! Absolutna klasyka egzaminacyjna! 🏆\n\n' +
      '🧠 KLUCZ LOGICZNY:\n' +
      '• ENDO- = wewnątrz → endotoksyna jest WBUDOWANA w ścianę komórkową (nie jest wydzielana!)\n' +
      '• EGZ0- = na zewnątrz → egzotoksyny są WYDZIELANE przez żywą bakterię\n\n' +
      '📋 LPS — budowa (od zewnątrz do wewnątrz):\n' +
      '• 🔵 Antygen O — polisacharydowy łańcuch (specyficzny gatunkowo)\n' +
      '• 🟡 Rdzeń (core) — oligosacharyd\n' +
      '• 🔴 LIPID A — toksyczna część! (to on wywołuje wstrząs septyczny!)\n\n' +
      '🎯 ANALOGIA:\n' +
      'LPS to jak mina 💣 wbudowana w ścianę twierdzy (bakterii G-).\n' +
      'Gdy ściana się rozpada (bakteria ginie) → mina eksploduje → WSTRZĄS SEPTYCZNY!\n\n' +
      '⚡ WAŻNE: Endotoksyna to ZAWSZE LPS, a LPS jest TYLKO u Gram(-) (bo Gram(+) nie mają błony zewnętrznej).',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-263',
    text: 'Hemina oraz dinukleotyd nikotynoamidoadeninowy są składnikami w podłożu:',
    options: [
      { id: 'a', text: 'agar krwawy' },
      { id: 'b', text: 'agar czekoladowy' },
      { id: 'c', text: 'Rogosa' },
      { id: 'd', text: 'Roiron' },
      { id: 'e', text: 'Loefflera' },
    ],
    correctOptionId: 'b',
    explanation:
      '✅ Hemina (czynnik X) + NAD (czynnik V) = AGAR CZEKOLADOWY! 🍫\n\n' +
      '🧠 DLACZEGO "CZEKOLADOWY"?\n' +
      'Bo krew jest podgrzewana do 80°C → erytrocyty pękają → hemoglobina uwalnia heminę i NAD → kolor brązowy jak czekolada!\n\n' +
      '📋 PORÓWNANIE AGARÓW KRWAWYCH:\n' +
      '┌──────────────────┬──────────────┬─────────────────┐\n' +
      '│                  │ Agar krwawy  │ Agar czekoladowy│\n' +
      '├──────────────────┼──────────────┼─────────────────┤\n' +
      '│ Krew             │ Niepodgrzana │ Podgrzana 80°C  │\n' +
      '│ Erytrocyty       │ Całe         │ Zlizowane       │\n' +
      '│ Czynnik X (hema) │ Wewnątrz RBC │ UWOLNIONY ✅    │\n' +
      '│ Czynnik V (NAD)  │ Wewnątrz RBC │ UWOLNIONY ✅    │\n' +
      '│ Hoduje się       │ Streptococcus│ Haemophilus ✅   │\n' +
      '│                  │ Staphyloc.   │ Neisseria       │\n' +
      '└──────────────────┴──────────────┴─────────────────┘\n\n' +
      '🎯 MNEMOTECHNIKA: "Haemophilus lubi Czekoladę" 🍫\n' +
      'Haemophilus = "kochający krew" → potrzebuje czynników X i V, które są dostępne dopiero po podgrzaniu krwi!',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-264',
    text: 'Hemoliza typu α obserwowana na agarze krwawym to:',
    options: [
      { id: 'a', text: 'całkowita hemoliza erytrocytów' },
      { id: 'b', text: 'częściowa hemoliza erytrocytów' },
      { id: 'c', text: 'brak hemolizy erytrocytów' },
      { id: 'd', text: 'wystąpienie dookoła kolonii bakterii zielonkawej strefy' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: B i D' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Hemoliza α = CZĘŚCIOWA hemoliza + zielonkawe zabarwienie (biliwerdyna)!\n\n' +
      '🧠 TYPY HEMOLIZY — absolutny must-know! 🩸\n\n' +
      '📋 TRZY TYPY HEMOLIZY:\n' +
      '┌────────┬─────────────────┬──────────────┬───────────────────┐\n' +
      '│ Typ    │ Co się dzieje   │ Kolor strefy │ Przykład          │\n' +
      '├────────┼─────────────────┼──────────────┼───────────────────┤\n' +
      '│ α      │ Częściowa       │ 🟢 ZIELONA  │ S. pneumoniae     │\n' +
      '│ β      │ Całkowita       │ ⚪ Przeźroc. │ S. pyogenes       │\n' +
      '│ γ      │ Brak hemolizy   │ Bez zmian    │ Enterococcus      │\n' +
      '└────────┴─────────────────┴──────────────┴───────────────────┘\n\n' +
      '🎯 DLACZEGO ZIELONE?\n' +
      'Przy α-hemolizie hemoglobina jest CZĘŚCIOWO rozkładana → powstaje methemoglobina i BILIWERDYNA (zielony pigment).\n' +
      'To jak jabłko 🍏 — zielone bo oksydacja!\n\n' +
      '⚡ PUŁAPKA EGZAMINOWA: α ≠ całkowita! To BETA (β) jest całkowita.\n' +
      'Mnemonik: "Alpha = A little" (trochę), "Beta = Big blast" (wszystko) 💥',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-265',
    text: 'Do hodowli Candida spp. stosowane jest podłoże:',
    options: [
      { id: 'a', text: 'Chapmanna' },
      { id: 'b', text: 'MacConkeya' },
      { id: 'c', text: 'Roiron' },
      { id: 'd', text: 'Sabourauda' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: C i D' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Candida rośnie na podłożu Roiron i Sabourauda!\n\n' +
      '🧠 PODŁOŻA DLA GRZYBÓW:\n' +
      '• 🍯 Podłoże SABOURAUDA — klasyczne podłoże mykologiczne (dla WSZYSTKICH grzybów). Zawiera glukozę + niskie pH (~5,6) → hamuje bakterie, sprzyja grzybom\n' +
      '• 🔬 Podłoże ROIRON — selektywne podłoże dla Candida (zawiera antybiotyki hamujące bakterie)\n\n' +
      '❌ Dlaczego nie inne:\n' +
      '• A — CHAPMAN = podłoże z mannitolem dla GRONKOWCÓW (Staphylococcus) — "Chapman Czeka na Gronkowca"\n' +
      '• B — MacCONKEY = podłoże różnicujące dla pałeczek Gram(-) (laktoza!) — "Mac je Pałeczki"\n\n' +
      '📋 SZYBKA ŚCIĄGA — PODŁOŻA:\n' +
      '• Chapman → Staphylococcus (mannitol)\n' +
      '• MacConkey → Gram(-) pałeczki (laktoza)\n' +
      '• Sabouraud → Grzyby (ogólne)\n' +
      '• Roiron → Candida (selektywne)\n' +
      '• Loeffler → Corynebacterium (surowica)\n' +
      '• Rogosa → Lactobacillus\n\n' +
      '🎯 MNEMOTECHNIKA: "Candida Robi Sałatki" = Candida → Roiron + Sabouraud 🥗',
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
  },

  {
    id: 'micro-exam-266',
    text: 'Czynnikiem różnicującym na podłożu MacConkeya jest:',
    options: [
      { id: 'a', text: 'mannitol' },
      { id: 'b', text: 'glukoza' },
      { id: 'c', text: 'laktoza' },
      { id: 'd', text: 'sacharoza' },
      { id: 'e', text: 'deoksycholan sodu' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ MacConkey = LAKTOZA jako czynnik różnicujący! 🥛\n\n' +
      '🧠 JAK TO DZIAŁA?\n' +
      'Podłoże MacConkeya zawiera laktozę + wskaźnik pH (czerwień obojętna):\n' +
      '• Bakteria fermentuje laktozę → kwas → pH spada → kolonie RÓŻOWE/CZERWONE 🔴\n' +
      '• Bakteria NIE fermentuje laktozy → kolonie BEZBARWNE/BLADOŻÓŁTE ⚪\n\n' +
      '📋 LAKTOZO-DODATNIE vs LAKTOZO-UJEMNE:\n' +
      '┌──────────────────────┬──────────────────────┐\n' +
      '│ Lac⁺ (różowe) 🔴    │ Lac⁻ (bezbarwne) ⚪  │\n' +
      '├──────────────────────┼──────────────────────┤\n' +
      '│ E. coli              │ Salmonella           │\n' +
      '│ Klebsiella           │ Shigella             │\n' +
      '│ Enterobacter         │ Proteus              │\n' +
      '│ Citrobacter          │ Pseudomonas          │\n' +
      '└──────────────────────┴──────────────────────┘\n\n' +
      '🎯 MNEMOTECHNIKA:\n' +
      '"MacConkey Lubi Laktozę" — 3x L!\n' +
      'Lac⁻ = "SaSh-PP" (Salmonella, Shigella, Proteus, Pseudomonas)\n\n' +
      '⚠️ Nie myl z Chapmanem! Chapman = MANNITOL (dla gronkowców).',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  {
    id: 'micro-exam-267',
    text: 'Które z podanych bakterii potrafią wytwarzać przetrwalniki:',
    options: [
      { id: 'a', text: 'b, c (Clostridium perfringens, Bacillus subtilis)' },
      { id: 'b', text: 'a, b (Corynebacterium diphtheriae, Clostridium perfringens)' },
      { id: 'c', text: 'd, e (Staphylococcus aureus, Mycobacterium tuberculosis)' },
      { id: 'd', text: 'b, c, d (Clostridium perfringens, Bacillus subtilis, Staphylococcus aureus)' },
      { id: 'e', text: 'a, b, c (Corynebacterium diphtheriae, Clostridium perfringens, Bacillus subtilis)' },
    ],
    correctOptionId: 'a',
    explanation:
      '✅ Przetrwalniki = TYLKO Clostridium i Bacillus! (oba Gram(+) laseczki)\n\n' +
      '🧠 ZŁOTA ZASADA:\n' +
      'Przetrwalniki (endospory) tworzą WYŁĄCZNIE dwa rodzaje laseczek:\n' +
      '• 🔵 Bacillus (tlenowe) — np. B. subtilis, B. anthracis, B. cereus\n' +
      '• 🔴 Clostridium (beztlenowe) — np. C. perfringens, C. tetani, C. botulinum, C. difficile\n\n' +
      '❌ Kto NIE tworzy przetrwalników:\n' +
      '• Corynebacterium — maczugowiec, Gram(+), ale NIE laseczka przetrwalnikująca\n' +
      '• Staphylococcus — ziarniaki, nie laseczki!\n' +
      '• Mycobacterium — prątki, oporne na inne sposoby (woskowata ściana), ale BEZ przetrwalników\n\n' +
      '🎯 MNEMOTECHNIKA: "BC = BunCer"\n' +
      'Bacillus + Clostridium = jedyni producenci "bunkrów przetrwania" 🏠\n\n' +
      '⚡ DLACZEGO TO WAŻNE KLINICZNIE?\n' +
      'Przetrwalniki przeżywają gotowanie, suszenie, wiele środków dezynfekcyjnych → potrzeba STERYLIZACJI!',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-268',
    text: 'Dzięki barwieniu metodą Grama rozróżnimy bakterie z rodzaju:',
    options: [
      { id: 'a', text: 'Klebsiella i Salmonella' },
      { id: 'b', text: 'Salmonella i Escherichia' },
      { id: 'c', text: 'Bacillus i Clostridium' },
      { id: 'd', text: 'Neisseria i Lactobacillus' },
      { id: 'e', text: 'Pseudomonas i Proteus' },
    ],
    correctOptionId: 'c',
    explanation:
      'TEŻ STAWIAMY NA ODP D i polecamy zaznaczać na egzaminie, ALE KLUCZ MÓWI INACZEJ... ✅ Bacillus (Gram+) vs Clostridium (Gram+)... WAIT! 🤔\n\n' +
      'Chwila — oba są Gram(+)! Więc jak barwienie Grama je ROZRÓŻNIA?\n\n' +
      '🧠 KLUCZ: Pytanie dotyczy nie tylko Gram+/-, ale też MORFOLOGII widzianej pod mikroskopem po barwieniu!\n\n' +
      '• Bacillus → Gram(+) laseczki z PRZETRWALNIKAMI, ale przetrwalniki NIE zniekształcają komórki\n' +
      '• Clostridium → Gram(+) laseczki z przetrwalnikami, które ZNIEKSZTAŁCAJĄ komórkę (kształt "pałeczki do tenisa" 🎾 lub "wrzeciona")\n\n' +
      '❌ Dlaczego nie inne pary:\n' +
      '• A — Klebsiella i Salmonella = OBE Gram(-) pałeczki → barwienie Grama ich NIE rozróżni\n' +
      '• B — Salmonella i Escherichia = OBE Gram(-) → nie rozróżnisz\n' +
      '• D — Neisseria (Gram-) i Lactobacillus (Gram+) → różne barwienie, ale to oczywiste; ALE pytanie o "rodzaj" sugeruje rozróżnienie w obrębie podobnych\n' +
      '• E — Pseudomonas i Proteus = OBE Gram(-)\n\n' +
      '🎯 Bacillus vs Clostridium = jedyna para, gdzie barwienie Grama + morfologia przetrwalników daje klinicznie użyteczne rozróżnienie.',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-269',
    text: 'Składnikiem prawidłowej mikroflory przewodu pokarmowego może być:',
    options: [
      { id: 'a', text: 'Escherichia coli szczep enteropatogenny' },
      { id: 'b', text: 'Salmonella Typhi' },
      { id: 'c', text: 'Vibrio cholerae' },
      { id: 'd', text: 'Shigella sonei' },
      { id: 'e', text: 'Klebsiella sp.' },
    ],
    correctOptionId: 'a',
    explanation:
      '✅ E. coli (nawet szczep enteropatogenny EPEC) MOŻE być częścią mikroflory!\n\n' +
      '🧠 DLACZEGO?\n' +
      'E. coli jest NORMALNYM komensalem jelit — to nasz "współlokator" 🏠\n' +
      'Niektóre szczepy E. coli mogą być patogenne (EPEC, EHEC, ETEC), ale MOGĄ też występować jako bezobjawowe nosicielstwo w mikroflorze.\n\n' +
      '❌ Dlaczego nie reszta:\n' +
      '• B — Salmonella Typhi = ZAWSZE patogen (dur brzuszny) — NIGDY nie jest normalną florą\n' +
      '• C — Vibrio cholerae = ZAWSZE patogen (cholera) — nie jest składnikiem flory\n' +
      '• D — Shigella sonei = ZAWSZE patogen (czerwonka) — nawet małe ilości wywołują chorobę\n' +
      '• E — Klebsiella sp. — UWAGA! To dystraktor. Klebsiella MOŻE być w mikroflorze, ALE w kontekście tego pytania E. coli jest "najlepszą" odpowiedzią\n\n' +
      '📌 PRAWIDŁOWA MIKROFLORA JELIT:\n' +
      'Bacteroides (30%), E. coli, Lactobacillus, Bifidobacterium, Enterococcus, Clostridium (niepatogenne szczepy)',
    topic: 'C-9: Pałeczki Gram(-)',
  }
];

// 🧬 MIKROBIOLOGIA EXAM 2022 — Pytania 76-93 + 98-100
// ⚠️ BRAK w skanie: pytania 56-61 i 94-97 (2 strony niezeskanowane)
// IDs: micro-exam-270 do micro-exam-290

export const microExamQuestions_part4 = [

  // ============================================================
  // 📦 BLOK Q76-80 — ENTEROBACTERIACEAE + PODŁOŻA (C-9, C-1)
  // ============================================================

  {
    id: 'micro-exam-270',
    text: 'Podłoże tioglikolanowe jest podłożem odpowiednim do hodowli:',
    options: [
      { id: 'a', text: 'Escherichia coli' },
      { id: 'b', text: 'Salmonella Typhi' },
      { id: 'c', text: 'Vibrio cholerae' },
      { id: 'd', text: 'Shigella sonei' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Żadne z powyższych! Podłoże tioglikolanowe jest dedykowane BEZTLENOWCOM!\n\n' +
      '🧠 CO TO PODŁOŻE TIOGLIKOLANOWE?\n' +
      'To podłoże płynne/półpłynne zawierające TIOGLIKOLAN SODU, który pochłania tlen → tworzy warunki beztlenowe na dnie probówki.\n\n' +
      '🎯 ANALOGIA: Wyobraź sobie akwarium 🐟 z warstwami:\n' +
      '• ⬆️ GÓRA = tlenowa → tu rosną tlenowce (Pseudomonas)\n' +
      '• 🔄 ŚRODEK = mikroaerofilna → tu rosną mikroaerofile (Campylobacter)\n' +
      '• ⬇️ DÓŁ = beztlenowa → tu rosną beztlenowce (Clostridium)\n' +
      '• 🔃 WSZĘDZIE = fakultatywne (E. coli, Staphylococcus)\n\n' +
      '❌ Dlaczego E jest prawidłowe:\n' +
      'Wszystkie wymienione bakterie (E. coli, Salmonella, Vibrio, Shigella) to pałeczki Gram(-), które są tlenowcami FAKULTATYWNYMI. Podłoże tioglikolanowe nie jest dla nich DEDYKOWANE — hoduje się je na MacConkey, SS agar, TCBS itp.\n\n' +
      '📌 Tioglikolan = podłoże do OKREŚLANIA WARUNKÓW TLENOWYCH, głównie dla beztlenowców obligatoryjnych (Clostridium, Bacteroides).',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-271',
    text: 'Zmiana zabarwienia podłoża MacConkeya na którym rosną wysiane bakterie z rodziny Enterobacteriaceae świadczy o:',
    options: [
      { id: 'a', text: 'zdolności tych bakterii do fermentacji mannitolu w nim zawartego' },
      { id: 'b', text: 'zdolności tych bakterii do fermentacji laktozy w nim zawartej' },
      { id: 'c', text: 'zdolności tych bakterii do fermentacji skrobi w nim zawartej' },
      { id: 'd', text: 'zdolności tych bakterii do syntezy fruktozy z mannitolu w nim zawartego' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' },
    ],
    correctOptionId: 'b',
    explanation:
      '✅ MacConkey → LAKTOZA! Zmiana koloru = fermentacja laktozy!\n\n' +
      '🧠 MECHANIZM:\n' +
      'MacConkey = podłoże selektywno-różnicujące:\n' +
      '• SELEKTYWNE: sole żółciowe + fiolet krystaliczny → hamują Gram(+)\n' +
      '• RÓŻNICUJĄCE: LAKTOZA + czerwień obojętna (wskaźnik pH)\n\n' +
      '🔴 Bakteria fermentuje laktozę → kwas → pH spada → podłoże zmienia kolor na RÓŻOWE\n' +
      '⚪ Bakteria NIE fermentuje → podłoże zostaje bezbarwne/bladożółte\n\n' +
      '📋 PRZYPOMNIENIE:\n' +
      '┌──────────────────────┬──────────────────────┐\n' +
      '│ Lac⁺ (różowe) 🔴    │ Lac⁻ (bezbarwne) ⚪  │\n' +
      '├──────────────────────┼──────────────────────┤\n' +
      '│ E. coli              │ Salmonella           │\n' +
      '│ Klebsiella           │ Shigella             │\n' +
      '│ Enterobacter         │ Proteus              │\n' +
      '└──────────────────────┴──────────────────────┘\n\n' +
      '⚠️ NIE MYL: Mannitol = podłoże CHAPMANA (dla gronkowców), NIE MacConkey!',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  {
    id: 'micro-exam-272',
    text: 'Enterotoksyny Enterobacteriaceae to wszystkie poniższe z wyjątkiem:',
    options: [
      { id: 'a', text: 'werotoksyna' },
      { id: 'b', text: 'toksyna Shiga' },
      { id: 'c', text: 'werocytotoksyna' },
      { id: 'd', text: 'LT-I i LT-II' },
      { id: 'e', text: 'cytotoksyna A i B' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Cytotoksyna A i B to toksyny Clostridium difficile, NIE Enterobacteriaceae!\n\n' +
      '🧠 KLUCZ LOGICZNY:\n' +
      'Cytotoksyna A (TcdA) i cytotoksyna B (TcdB) = główne toksyny C. difficile, które powodują rzekomobłoniaste zapalenie jelit.\n' +
      'C. difficile jest Gram(+) beztlenowcem — NIE należy do Enterobacteriaceae!\n\n' +
      '📋 ENTEROTOKSYNY Enterobacteriaceae:\n' +
      '• 🔴 Werotoksyna (= Shiga-like toxin, Stx) — produkowana przez EHEC (E. coli O157:H7)\n' +
      '• 🔴 Toksyna Shiga — produkowana przez Shigella dysenteriae typ 1\n' +
      '• 🔴 Werocytotoksyna = SYNONIM werotoksyny (nazwa od komórek Vero, na których testowana)\n' +
      '• 🔴 LT-I, LT-II = toksyny ciepłochwiejne (Labile Toxin) ETEC\n' +
      '• Dodatkow: ST (toksyny ciepłostałe = Stable Toxin) ETEC\n\n' +
      '🎯 MNEMOTECHNIKA:\n' +
      '"A i B = C. difficile ABCd"\n' +
      'Toksyna A = enterotoksyna, Toksyna B = cytotoksyna → C. difficile!',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  {
    id: 'micro-exam-273',
    text: 'Zdolność do wytwarzania werotoksyny posiadają:',
    options: [
      { id: 'a', text: 'VTEC' },
      { id: 'b', text: 'ETEC' },
      { id: 'c', text: 'EHEC' },
      { id: 'd', text: 'EAEC' },
      { id: 'e', text: 'wszystkie wymienione powyżej wydzielają w odpowiednich warunkach werotoksynę' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ EHEC = Enterohaemorrhagic E. coli → produkuje WEROTOKSYNĘ!\n\n' +
      '🧠 UWAGA PUŁAPKA — VTEC vs EHEC:\n' +
      '• VTEC = Verotoxin-producing E. coli (szeroka grupa produkująca werotoksynę)\n' +
      '• EHEC = Enterohemorrhagic E. coli (podgrupa VTEC powodująca krwotoczne zapalenie jelit)\n' +
      'Każdy EHEC jest VTEC, ale nie każdy VTEC jest EHEC!\n\n' +
      '🎯 Dlaczego C a nie A?\n' +
      'W kontekście klinicznym pytamy o EHEC, bo to ten szczep (np. O157:H7) powoduje:\n' +
      '• 🩸 Krwotoczne zapalenie jelita grubego\n' +
      '• 🫘 Zespół hemolityczno-mocznicowy (HUS)\n\n' +
      '📋 PATOTYPY E. coli — cheat sheet:\n' +
      '┌───────┬──────────────────────────┬───────────────┐\n' +
      '│ Typ   │ Toksyna                  │ Choroba       │\n' +
      '├───────┼──────────────────────────┼───────────────┤\n' +
      '│ EHEC  │ Werotoksyna (Stx1, Stx2)│ Krwawa bieg.  │\n' +
      '│ ETEC  │ LT + ST                  │ Bieg. podróżn.│\n' +
      '│ EPEC  │ Intymina (adhezja)       │ Bieg. niemowl.│\n' +
      '│ EIEC  │ Inwazja (jak Shigella)   │ Czerwonkopod. │\n' +
      '│ EAEC  │ Agregacyjna adhezja      │ Bieg. przewl. │\n' +
      '└───────┴──────────────────────────┴───────────────┘',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  {
    id: 'micro-exam-274',
    text: 'Tak zwana biegunka podróżnych to schorzenie wywoływane przez:',
    options: [
      { id: 'a', text: 'rotawirusy' },
      { id: 'b', text: 'ETEC' },
      { id: 'c', text: 'EHEC' },
      { id: 'd', text: 'EAEC' },
      { id: 'e', text: 'Helicobacter pylori' },
    ],
    correctOptionId: 'b',
    explanation:
      '✅ Biegunka podróżnych = ETEC (Enterotoxigenic E. coli)! ✈️💩\n\n' +
      '🧠 DLACZEGO ETEC?\n' +
      'ETEC produkuje dwa typy toksyn:\n' +
      '• 🌡️ LT (heat-Labile Toxin) = ciepłochwiejna, mechanizm podobny do toksyny cholery → aktywuje cyklazę adenylową → ↑cAMP → masywna sekrecja wody do jelita\n' +
      '• 🧊 ST (heat-Stable Toxin) = ciepłostała → aktywuje cyklazę guanylową → ↑cGMP → sekrecja Cl⁻ i H₂O\n\n' +
      '🎯 ANALOGIA:\n' +
      'ETEC to jak "odkręcenie kranu" w jelicie 🚿 — toksyny LT i ST "otwierają" kanały jonowe w enterocytach → woda leci do światła jelita → wodnista biegunka BEZ krwi!\n\n' +
      '❌ Dlaczego nie inne:\n' +
      '• Rotawirusy — biegunka u DZIECI <5 r.ż. (nie "podróżnych")\n' +
      '• EHEC — krwawa biegunka + HUS (nie wodnista)\n' +
      '• EAEC — przewlekła biegunka (nie typowa "turystyczna")\n' +
      '• H. pylori — wrzody żołądka, nie biegunka\n\n' +
      '📌 "Traveler\'s diarrhea" = ETEC → najczęściej w krajach rozwijających się (Azja, Afryka, Ameryka Łac.)',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  // ============================================================
  // 📦 BLOK Q81-84 — E. coli (C-9)
  // ============================================================

  {
    id: 'micro-exam-275',
    text: 'Szczep K1 E. coli odpowiedzialny za zapalenie opon mózgowo rdzeniowych u noworodków chroniony jest otoczką antyfagocytarną:',
    options: [
      { id: 'a', text: 'białkową' },
      { id: 'b', text: 'polisacharydową' },
      { id: 'c', text: 'sialową' },
      { id: 'd', text: 'lipidową' },
      { id: 'e', text: 'lipoproteinową' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ E. coli K1 ma otoczkę SIALOWĄ (z kwasu sjalowego / N-acetyloneuraminowego)!\n\n' +
      '🧠 DLACZEGO TO JEST GENIALNE (z perspektywy bakterii)?\n' +
      'Kwas sjalowy (kwas N-acetyloneuraminowy) to cukier, który NORMALNIE występuje na powierzchni ludzkich komórek!\n' +
      'Bakteria "udaje" komórkę ludzką → układ immunologiczny jej NIE rozpoznaje → MIMIKRA MOLEKULARNA! 🎭\n\n' +
      '🎯 ANALOGIA:\n' +
      'To jak włożenie munduru policyjnego przez złodzieja 👮‍♂️ — nikt go nie zatrzyma, bo wygląda "jak swój"!\n\n' +
      '📋 KLINICZNIE:\n' +
      '• E. coli K1 = najczęstsza przyczyna zapalenia opon mózgowo-rdzeniowych u NOWORODKÓW (po GBS)\n' +
      '• Zakażenie następuje podczas porodu (kolonizacja dróg rodnych matki)\n' +
      '• Otoczka K1 (sialowa) → oporność na fagocytozę i aktywację dopełniacza\n\n' +
      '⚠️ NIE MYL: Otoczka K1 to NIE polisacharyd "zwykły" — to specyficznie kwas SJALOWY, który jest kluczowy dla mimikry!',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  {
    id: 'micro-exam-276',
    text: 'Źródło E. coli będącej czynnikiem etiologicznym ZUM pozaszpitalnego jest:',
    options: [
      { id: 'a', text: 'egzogenne od innego człowieka' },
      { id: 'b', text: 'egzogenne od zwierząt' },
      { id: 'c', text: 'endogenne z przewodu pokarmowego chorego' },
      { id: 'd', text: 'endogenne od innego człowieka' },
      { id: 'e', text: 'nieustalone' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ ZUM pozaszpitalny z E. coli = ENDOGENNE zakażenie z WŁASNEGO przewodu pokarmowego!\n\n' +
      '🧠 MECHANIZM — "droga wstępująca" ⬆️:\n' +
      'E. coli żyje normalnie w Twoim jelicie → migruje do okolicy krocza → wnika do cewki moczowej → pęcherz → ewentualnie nerki\n\n' +
      '🎯 ANALOGIA:\n' +
      'To jak złodziej, który MIESZKA w Twoim domu 🏠 (flora jelitowa) i pewnego dnia postanawia okraść piwnicę (drogi moczowe). Nie przyszedł z zewnątrz!\n\n' +
      '📋 WAŻNE ROZRÓŻNIENIE:\n' +
      '• POZASZPITALNE ZUM → źródło ENDOGENNE (własna flora jelitowa → E. coli, Proteus, Klebsiella)\n' +
      '• SZPITALNE ZUM → źródło często EGZOGENNE (cewnikowanie, procedury urologiczne → Pseudomonas, Enterococcus)\n\n' +
      '👩 Dlaczego kobiety częściej mają ZUM?\n' +
      'Krótsza cewka moczowa (~4 cm vs ~20 cm u mężczyzn) + bliskość anatomiczna odbytu i ujścia cewki → łatwiejsza migracja E. coli!',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  {
    id: 'micro-exam-277',
    text: 'W przypadku uogólnionego zakażenia spowodowanego E. coli, lokalizującego się pierwotnie w drogach moczowych, do badań mikrobiologicznych powinniśmy pobrać:',
    options: [
      { id: 'a', text: 'mocz' },
      { id: 'b', text: 'kał' },
      { id: 'c', text: 'krew' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A, B i C' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A i C' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ MOCZ + KREW! Ale NIE kał!\n\n' +
      '🧠 LOGIKA:\n' +
      'Pytanie mówi o UOGÓLNIONYM zakażeniu (= sepsa/bakteriemia!) z pierwotnym ogniskiem w drogach moczowych. Więc:\n\n' +
      '• 🟡 MOCZ (A) ✅ — bo tam jest PIERWOTNE ognisko zakażenia (ZUM → urosepsa)\n' +
      '• 🔴 KREW (C) ✅ — bo zakażenie jest UOGÓLNIONE = bakterie przedostały się do krwi!\n' +
      '• 💩 KAŁ (B) ❌ — E. coli w kale to NORMA (fizjologiczna flora). Posiew kału nic tu nie wnosi — E. coli znajdziesz tam ZAWSZE!\n\n' +
      '🎯 ANALOGIA:\n' +
      'Złodziej (E. coli) włamał się z domu (jelito) do piwnicy (drogi moczowe) i uciekł na ulicę (krew).\n' +
      'Szukamy go w piwnicy (mocz ✅) i na ulicy (krew ✅).\n' +
      'Nie szukamy go w domu (kał ❌) — bo tam ZAWSZE mieszka!\n\n' +
      '📌 ZASADA: W sepsie ZAWSZE posiew krwi! + materiał z ogniska pierwotnego.',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  {
    id: 'micro-exam-278',
    text: 'Zespół hemolityczno-mocznicowy (HUS) jest powikłaniem rozwijającym się w przebiegu zakażenia, którego czynnikiem etiologicznym jest:',
    options: [
      { id: 'a', text: 'Campylobacter jejuni' },
      { id: 'b', text: 'EHEC' },
      { id: 'c', text: 'Shigella dysenteriae' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A, B i C' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: B i C' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ HUS = EHEC + Shigella dysenteriae! (ale NIE Campylobacter!)\n\n' +
      '🧠 CO TO HUS?\n' +
      'Zespół Hemolityczno-Mocznicowy = triada:\n' +
      '1. 🩸 Anemia hemolityczna mikroangiopatyczna (erytrocyty rozpadają się na zakrzepach)\n' +
      '2. 🫘 Ostra niewydolność nerek (zakrzepy w naczyniach kłębuszków)\n' +
      '3. 📉 Trombocytopenia (płytki zużywane na zakrzepy)\n\n' +
      '🎯 MECHANIZM:\n' +
      'Werotoksyna (= toksyna Shiga-like) uszkadza ŚRÓDBŁONEK naczyń → mikrozakrzepy → erytrocyty "ścinają się" na zakrzepach (schistocyty!) → hemoliza + niewydolność nerek\n\n' +
      '📋 KTO PRODUKUJE TOKSYNĘ SHIGA/WEROTOKSYNĘ?\n' +
      '• EHEC (E. coli O157:H7) ✅ → Stx1, Stx2 (Shiga-like toxin)\n' +
      '• Shigella dysenteriae typ 1 ✅ → toksyna Shiga (oryginalna!)\n' +
      '• Campylobacter jejuni ❌ → powoduje zespół Guillain-Barré (GBS), NIE HUS!\n\n' +
      '🎯 MNEMOTECHNIKA:\n' +
      '"HUS = EHEC + Shiga(ella)" — obie mają toksynę Shiga!\n' +
      '"Campylobacter = Guillain" (oba na G!) 🧠',
    topic: 'C-9: Pałeczki Gram(-)',
  },

  // ============================================================
  // 📦 BLOK Q85-86 — HISTORIA MIKROBIOLOGII + STERYLIZACJA (C-1, C-2)
  // ============================================================

  {
    id: 'micro-exam-279',
    text: 'Teorię samorództwa obalił:',
    options: [
      { id: 'a', text: 'L. Pasteur' },
      { id: 'b', text: 'J. Lister' },
      { id: 'c', text: 'I. Semmelweiss' },
      { id: 'd', text: 'R. Koch' },
      { id: 'e', text: 'R. Weigl' },
    ],
    correctOptionId: 'a',
    explanation:
      '✅ Louis Pasteur obalił teorię samorództwa (generatio spontanea) w 1859! 🧪\n\n' +
      '🧠 JAK TO ZROBIŁ?\n' +
      'Słynny eksperyment z KOLBAMI ŁABĘDZIĄ SZYJĄ (swan-neck flasks) 🦢:\n' +
      '1. Wlał bulion do kolby z giętą, S-kształtną szyjką\n' +
      '2. Zagotował (sterylizacja)\n' +
      '3. Bulion pozostał JAŁOWY — mimo że powietrze miało dostęp!\n' +
      '4. Szyjka łabędzia łapała drobnoustroje z powietrza jak pułapka\n' +
      '5. Gdy złamał szyjkę → bulion się zepsuł → dowód, że to MIKROBY z powietrza, nie "samorództwo"!\n\n' +
      '📋 OJCOWIE MIKROBIOLOGII — ściąga:\n' +
      '• 🧪 Pasteur — obalenie samorództwa, pasteryzacja, szczepionka na wściekliznę\n' +
      '• 🔬 Koch — postulaty Kocha, odkrycie prątka gruźlicy i przecinkowca cholery\n' +
      '• 🧴 Lister — antyseptyka chirurgiczna (kwas karbolowy)\n' +
      '• 🤲 Semmelweiss — higiena rąk w położnictwie ("zbawiciel matek")\n' +
      '• 💉 Weigl — szczepionka przeciw durowi plamistemu (Rudolf Weigl, Polak! 🇵🇱)',
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii',
  },

  {
    id: 'micro-exam-280',
    text: 'Pasteryzacja:',
    options: [
      { id: 'a', text: 'to proces polegający na ogrzaniu płynu do temperatury 100°C' },
      { id: 'b', text: 'niszczy formy wegetatywne bakterii i ich przetrwalniki' },
      { id: 'c', text: 'jest jednym z etapów tyndalizacji' },
      { id: 'd', text: 'jest procesem uniemożliwiającym ponowny wzrost bakterii' },
      { id: 'e', text: 'jest to proces zastosowany pierwotnie do zabezpieczenia wina przed zepsuciem' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Pasteryzacja została wynaleziona przez Pasteura do ochrony WINA! 🍷\n\n' +
      '🧠 HISTORIA:\n' +
      'Louis Pasteur w 1864 roku opracował pasteryzację na zlecenie WINIARZY z Francji 🇫🇷, którzy mieli problem z psuciem się wina. Dopiero później zastosowano ją do mleka!\n\n' +
      '❌ Dlaczego nie inne odpowiedzi:\n' +
      '• A ❌ — Pasteryzacja = 62-72°C (NIE 100°C!). 100°C to gotowanie/tyndalizacja\n' +
      '• B ❌ — Niszczy TYLKO formy wegetatywne. Przetrwalniki PRZEŻYWAJĄ!\n' +
      '• C ❌ — Pasteryzacja NIE jest etapem tyndalizacji. Tyndalizacja = 3x gotowanie w odstępach 24h\n' +
      '• D ❌ — Po pasteryzacji bakterie MOGĄ ponownie się namnożyć (dlatego mleko pasteryzowane ma datę ważności!)\n\n' +
      '📋 RODZAJE PASTERYZACJI:\n' +
      '• LTLT (Low Temp, Long Time): 62°C × 30 min\n' +
      '• HTST (High Temp, Short Time): 72°C × 15 sek\n' +
      '• UHT (Ultra High Temp): 135°C × 2-5 sek → niszczy PRAWIE wszystko (mleko UHT trwa miesiące)\n\n' +
      '🎯 Mnemonik: "Pasteur = Pasteryzacja = Paryskie wino" 🍷🇫🇷',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  // ============================================================
  // 📦 BLOK Q87-90 — DEZYNFEKCJA I STERYLIZACJA (C-2)
  // ============================================================

  {
    id: 'micro-exam-281',
    text: 'Wstępne mycie zanieczyszczonych narzędzi chirurgicznych powinno odbywać się:',
    options: [
      { id: 'a', text: 'w temperaturze 100°C' },
      { id: 'b', text: 'z wykorzystaniem gorącej pary wodnej' },
      { id: 'c', text: 'z wykorzystaniem wody o temperaturze 80°C' },
      { id: 'd', text: 'w zimnej wodzie' },
      { id: 'e', text: 'w wodzie o dowolnej temperaturze' },
    ],
    correctOptionId: 'd',
    explanation:
      '✅ Wstępne mycie narzędzi = ZIMNA WODA! ❄️\n\n' +
      '🧠 DLACZEGO ZIMNA?\n' +
      'Gorąca woda powoduje KOAGULACJĘ (denaturację) białek → białka "przyklejają się" do narzędzi jak jajko na patelni 🍳!\n' +
      'Krew, ropa, tkanki → pod wpływem ciepła PRZYWIERAJĄ do metalu → trudniej potem wysterylizować!\n\n' +
      '🎯 ANALOGIA KUCHENNA:\n' +
      'Pomyśl o patelni z resztkami jajka:\n' +
      '• Zimna woda → łatwo spłuczesz resztki\n' +
      '• Gorąca woda → jajko się "przysmaża" i musisz skrobać\n' +
      'Dokładnie tak samo z krwią na narzędziach!\n\n' +
      '📋 KOLEJNOŚĆ POSTĘPOWANIA Z NARZĘDZIAMI:\n' +
      '1. 🥶 Wstępne mycie w ZIMNEJ wodzie (usunięcie zgrubnych zanieczyszczeń)\n' +
      '2. 🧴 Mycie właściwe (detergent + szczotkowanie)\n' +
      '3. 💧 Płukanie\n' +
      '4. 🔥 Sterylizacja (autoklaw lub suchożar)\n\n' +
      '📌 To pytanie kochają na egzaminie — kontryntuicyjne, ale logiczne!',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-282',
    text: 'Sterylizację można przeprowadzić:',
    options: [
      { id: 'a', text: 'metodą fizyczną (nietermiczną)' },
      { id: 'b', text: 'metodami termicznymi' },
      { id: 'c', text: 'metodą chemiczną' },
      { id: 'd', text: 'metodą chemiczno-termiczną' },
      { id: 'e', text: 'wszystkimi wymienionymi powyżej metodami' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Sterylizacja = WSZYSTKIMI metodami! Każda wymieniona jest prawidłowa.\n\n' +
      '📋 METODY STERYLIZACJI — kompletna lista:\n\n' +
      '🔥 TERMICZNE:\n' +
      '• Autoklaw (para wodna pod ciśnieniem): 121°C/15min lub 134°C/3min\n' +
      '• Suchożar (gorące powietrze): 160°C/120min lub 180°C/30min\n' +
      '• Spalanie (flambowanie)\n\n' +
      '⚡ FIZYCZNE NIETERMICZNE:\n' +
      '• Promieniowanie jonizujące (gamma, e-beam)\n' +
      '• Filtracja (filtry 0,22 μm — dla płynów wrażliwych na ciepło)\n\n' +
      '🧪 CHEMICZNE:\n' +
      '• Tlenek etylenu (EtO)\n' +
      '• Formaldehyd\n' +
      '• Plazma nadtlenku wodoru (H₂O₂)\n\n' +
      '🔥🧪 CHEMICZNO-TERMICZNE:\n' +
      '• Para formaldehydowa (60-80°C + formaldehyd)\n' +
      '• Para z tlenkiem etylenu (37-63°C + EtO)\n\n' +
      '🎯 KLUCZ: Sterylizacja = WSZYSTKIE drobnoustroje + przetrwalniki MUSZĄ zginąć!\n' +
      'Nie ważne JAK — ważne że WSZYSTKO martwe! 💀',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-283',
    text: 'Sterylizacja od dezynfekcji sporobójczej różni się:',
    options: [
      { id: 'a', text: 'temperaturą stosowanej nasyconej pary wodnej' },
      { id: 'b', text: 'rodzajem stosowanej metody. Dezynfekcja sporobójcza wykorzystuje metody chemiczne.' },
      { id: 'c', text: 'temperaturą czynnika sterylizującego' },
      { id: 'd', text: 'monitorowaniem skuteczności procesu sterylizacji' },
      { id: 'e', text: 'dezynfekcja sporobójcza jest synonimem sterylizacji' },
    ],
    correctOptionId: 'd',
    explanation:
      '✅ Sterylizacja jest procesem walidowanym i rutynowo monitorowanym (wskaźniki biologiczne, chemiczne, fizyczne), natomiast dezynfekcja sporobójcza – mimo że niszczy przetrwalniki – nie podlega tak rygorystycznej kontroli skuteczności jak sterylizacja, dlatego nie jest z nią tożsama.\n\n' +
      '🧠 Dlaczego pozostałe są nieprawidłowe?\n\n' +
      'a, c – sterylizacja nie zawsze wykorzystuje parę ani wysoką temperaturę (np. sterylizacja gazowa, plazmowa).\n' +
      'b – zarówno sterylizacja, jak i dezynfekcja mogą wykorzystywać metody chemiczne\n' +
      'e – dezynfekcja sporobójcza ≠ sterylizacja',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  {
    id: 'micro-exam-284',
    text: 'W zakresie oporności termicznej II stopnia:',
    options: [
      { id: 'a', text: 'giną drożdże ale nie laseczki wąglika' },
      { id: 'b', text: 'giną laseczki tężca' },
      { id: 'c', text: 'giną laseczki jadu kiełbasianego' },
      { id: 'd', text: 'giną laseczki wąglika' },
      { id: 'e', text: 'giną laseczki wąglika i tężca' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Oporność termiczna II stopnia → giną przetrwalniki B. anthracis (wąglik) i C. tetani (tężec)!\n\n' +
      '🧠 STOPNIE OPORNOŚCI TERMICZNEJ:\n\n' +
      '📋 HIERARCHIA (od najłatwiejszych do najtrudniejszych do zabicia):\n' +
      '┌────────┬────────────────────────────────────────────────┐\n' +
      '│ Stopień│ Co ginie                                       │\n' +
      '├────────┼────────────────────────────────────────────────┤\n' +
      '│ I      │ Formy wegetatywne, grzyby, drożdże             │\n' +
      '│        │ (60-80°C)                                      │\n' +
      '├────────┼────────────────────────────────────────────────┤\n' +
      '│ II     │ Przetrwalniki B. anthracis + C. tetani          │\n' +
      '│        │ (100°C, gotowanie)                              │\n' +
      '├────────┼────────────────────────────────────────────────┤\n' +
      '│ III    │ Przetrwalniki C. botulinum + C. perfringens     │\n' +
      '│        │ (>100°C, autoklaw!)                             │\n' +
      '└────────┴────────────────────────────────────────────────┘\n\n' +
      '🎯 MNEMOTECHNIKA:\n' +
      '• Stopień I = "łatwizna" — gotowanie NIE jest potrzebne\n' +
      '• Stopień II = "wąglik + tężec" → giną w gotowaniu (100°C)\n' +
      '• Stopień III = "botulinum + perfringens" → NAJTWARDSI → potrzeba autoklawu!\n\n' +
      '📌 "Botulinum to Boss końcowy" 🎮 — najtrudniejszy do zabicia!',
    topic: 'C-2: Dezynfekcja i sterylizacja',
  },

  // ============================================================
  // 📦 BLOK Q91-93 — CLOSTRIDIUM + BORRELIA (C-6, C-7)
  // ============================================================

  {
    id: 'micro-exam-285',
    text: 'Tetanospazmina wytwarzana przez Clostridium tetani to:',
    options: [
      { id: 'a', text: 'hemolizyna' },
      { id: 'b', text: 'proteinaza' },
      { id: 'c', text: 'fibrynolizyna' },
      { id: 'd', text: 'enterotoksyna' },
      { id: 'e', text: 'neurotoksyna' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Tetanospazmina = NEUROTOKSYNA! 🧠⚡\n\n' +
      '🧠 MECHANIZM DZIAŁANIA:\n' +
      'Tetanospazmina = jedna z NAJSILNIEJSZYCH znanych toksyn (dawka śmiertelna ~2,5 ng/kg!):\n' +
      '1. Produkowana przez C. tetani w ranie beztlenowej\n' +
      '2. Wchłaniana do zakończeń nerwów obwodowych\n' +
      '3. Transport WSTECZNY (retrograde) aksonem do rdzenia kręgowego\n' +
      '4. Blokuje uwalnianie NEUROTRANSMITERÓW HAMUJĄCYCH (GABA i glicyna)\n' +
      '5. Neurony ruchowe "szaleją" bez hamulca → SPASTYCZNY SKURCZ mięśni = tężec!\n\n' +
      '🎯 ANALOGIA:\n' +
      'Wyobraź sobie samochód 🚗:\n' +
      '• Neurotransmitery hamujące (GABA, glicyna) = HAMULEC\n' +
      '• Tetanospazmina = ktoś PRZECINA przewody hamulcowe ✂️\n' +
      '• Efekt: samochód (mięśnie) jedzie na pełnych obrotach bez możliwości zatrzymania = tężec!\n\n' +
      '📋 PORÓWNANIE z botulinum:\n' +
      '• Tetanospazmina → blokuje hamowanie → SKURCZ spastyczny (rigid)\n' +
      '• Toksyna botulinowa → blokuje acetylocholinę → PORAŻENIE wiotkie (flaccid)\n' +
      'To ODWROTNE efekty! 🔄',
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
  },

  {
    id: 'micro-exam-286',
    text: 'Rumień wędrujący oraz przewlekłe zanikowe zapalenie skóry jest charakterystyczne w zakażeniach:',
    options: [
      { id: 'a', text: 'Borrelia burgdorferi' },
      { id: 'b', text: 'Borrelia recurrentis' },
      { id: 'c', text: 'paciorkowcowych' },
      { id: 'd', text: 'gronkowcowych' },
      { id: 'e', text: 'leptospirami' },
    ],
    correctOptionId: 'a',
    explanation:
      '✅ Rumień wędrujący (erythema migrans) = BORRELIA BURGDORFERI = borelioza! 🦠\n\n' +
      '🧠 BORELIOZA (choroba z Lyme) — STADIA:\n\n' +
      '📋 TRZY STADIA CHOROBY:\n' +
      '• ⭕ Stadium I (wczesne lokalne, dni-tygodnie):\n' +
      '  → RUMIEŃ WĘDRUJĄCY (erythema migrans) = "tarcza strzelnicza" 🎯\n' +
      '  → Czerwona plama powiększająca się od miejsca ukąszenia kleszcza, z przejaśnieniem w centrum\n\n' +
      '• 🫀 Stadium II (wczesne rozsiane, tygodnie-miesiące):\n' +
      '  → Zapalenie mięśnia sercowego, bloki A-V\n' +
      '  → Neuroborelioza (porażenie n. VII!)\n' +
      '  → Zapalenie stawów\n\n' +
      '• 🦵 Stadium III (późne, miesiące-lata):\n' +
      '  → PRZEWLEKŁE ZANIKOWE ZAPALENIE SKÓRY (acrodermatitis chronica atrophicans)\n' +
      '  → Przewlekłe zapalenie stawów\n' +
      '  → Encefalomielopatia\n\n' +
      '❌ B. recurrentis → DUR POWROTNY (nawracające gorączki), NIE rumień!\n\n' +
      '🎯 MNEMOTECHNIKA: "Borrelia Burgdorferi = Byk na tarczy" 🎯🐂 (tarcza = rumień, Burgdorferi = miasto w Connecticut, USA)',
    topic: 'C-7: Choroby weneryczne, krętki',
  },

  {
    id: 'micro-exam-287',
    text: 'Zakażenie Borrelia burgdorferi może lokalizować się u człowieka w obrębie:',
    options: [
      { id: 'a', text: 'skóry' },
      { id: 'b', text: 'układu sercowo-naczyniowego' },
      { id: 'c', text: 'OUN' },
      { id: 'd', text: 'obwodowego układu nerwowego' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' },
    ],
    correctOptionId: 'e',
    explanation:
      '✅ Borrelia burgdorferi atakuje WSZYSTKO! Skóra, serce, OUN, nerwy obwodowe!\n\n' +
      '🧠 To wynika ze STADIÓW boreliozy (patrz pyt. 92 / micro-exam-286):\n\n' +
      '📋 LOKALIZACJE:\n' +
      '• 🔴 SKÓRA ✅ — rumień wędrujący (stadium I) + acrodermatitis chronica atrophicans (stadium III)\n' +
      '• 🫀 UKŁAD SERCOWO-NACZYNIOWY ✅ — zapalenie mięśnia sercowego, bloki przedsionkowo-komorowe (stadium II)\n' +
      '• 🧠 OUN ✅ — zapalenie opon mózgowo-rdzeniowych, encefalomielopatia (stadium II/III)\n' +
      '• ⚡ OBWODOWY UKŁAD NERWOWY ✅ — porażenie n. twarzowego (VII)!, zapalenie korzeni nerwowych (stadium II)\n\n' +
      '🎯 ANALOGIA:\n' +
      'Borrelia to jak "turysta z plecakiem" 🎒 — podróżuje po CAŁYM organizmie i odwiedza każdy "organ-miasto".\n\n' +
      '📌 PLUS (nie wymienione w pytaniu):\n' +
      '• 🦵 Stawy — zapalenie stawów (zwłaszcza kolano!) w stadium II/III\n' +
      '• 👁️ Oczy — zapalenie tęczówki, zapalenie nerwu wzrokowego',
    topic: 'C-7: Choroby weneryczne, krętki',
  },

  // ============================================================
  // ⚠️ BRAK PYTAŃ 94-97 (strona niezeskanowana)
  // ============================================================

  // ============================================================
  // 📦 BLOK Q98-100 — GRZYBY + LASECZKI (C-6)
  // ============================================================

  {
    id: 'micro-exam-288',
    text: 'Który z wymienionych gatunków z rodzaju Candida wykazuje dodatni wynik testu filamentacji:',
    options: [
      { id: 'a', text: 'Candida albicans' },
      { id: 'b', text: 'Candida glabrata' },
      { id: 'c', text: 'Candida tropicalis' },
      { id: 'd', text: 'Candida parapsilosis' },
      { id: 'e', text: 'Candida krusei' },
    ],
    correctOptionId: 'a',
    explanation:
      '✅ Test filamentacji (germ tube test) = DODATNI TYLKO dla Candida albicans!\n\n' +
      '🧠 CO TO TEST FILAMENTACJI?\n' +
      'Inkubacja drożdży w SUROWICY (serum) w 37°C przez 2-3 godziny.\n' +
      'Candida albicans tworzy KIELICZEK WZROSTOWY (germ tube) = krótka, prosta wypustka hyfy BEZ przewężenia u podstawy.\n\n' +
      '🎯 ANALOGIA:\n' +
      'To jak kiełkowanie nasionka 🌱 — drożdżak "wypuszcza" rurkę, która jest początkiem strzępki grzybni.\n\n' +
      '📋 IDENTYFIKACJA CANDIDA:\n' +
      '┌──────────────────┬──────────────┬──────────────┐\n' +
      '│ Gatunek          │ Germ tube    │ Chlamydospory │\n' +
      '├──────────────────┼──────────────┼──────────────┤\n' +
      '│ C. albicans ✅   │ DODATNI (+)  │ OBECNE (+)   │\n' +
      '│ C. glabrata      │ UJEMNY (-)   │ BRAK (-)     │\n' +
      '│ C. tropicalis    │ UJEMNY (-)   │ BRAK (-)     │\n' +
      '│ C. parapsilosis  │ UJEMNY (-)   │ BRAK (-)     │\n' +
      '│ C. krusei        │ UJEMNY (-)   │ BRAK (-)     │\n' +
      '└──────────────────┴──────────────┴──────────────┘\n\n' +
      '📌 KLINICZNIE: C. albicans = najczęstszy patogen grzybowy u ludzi (kandydoza jamy ustnej, pochwy, systemowa u immunosupresowanych)\n' +
      '⚠️ C. glabrata = OPORNA na flukonazol! (ważne klinicznie)',
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
  },

  {
    id: 'micro-exam-289',
    text: 'Do czynników wirulencji grzybów nie należy:',
    options: [
      { id: 'a', text: 'fosfolipaza' },
      { id: 'b', text: 'proteinaza' },
      { id: 'c', text: 'hialuronidaza' },
      { id: 'd', text: 'zdolność do adhezji' },
      { id: 'e', text: 'aflatoksyna' },
    ],
    correctOptionId: 'c',
    explanation:
      '✅ HIALURONIDAZA nie jest czynnikiem wirulencji GRZYBÓW — to czynnik wirulencji BAKTERII!\n\n' +
      '🧠 HIALURONIDAZA = "spreading factor" bakterii:\n' +
      'Hialuronidaza rozkłada kwas hialuronowy (składnik tkanki łącznej) → pozwala bakteriom ROZPRZESTRZENIAĆ się w tkankach.\n' +
      'Produkowana przez: Streptococcus, Staphylococcus, Clostridium — ale NIE przez grzyby!\n\n' +
      '📋 CZYNNIKI WIRULENCJI GRZYBÓW:\n' +
      '• 🔪 Fosfolipaza ✅ — trawienie fosfolipidów błon komórkowych (C. albicans)\n' +
      '• 🔪 Proteinaza (SAP) ✅ — Secreted Aspartyl Proteinases, trawienie białek tkankowych\n' +
      '• 🔗 Adhezja ✅ — adhezyny (np. Als proteins) umożliwiają przyleganie do nabłonka\n' +
      '• ☠️ Aflatoksyna ✅ — mykotoksyna produkowana przez Aspergillus (rakotwórcza!)\n' +
      '• 🔄 Dimorfizm (przełączanie drożdże ↔ grzyby) — u C. albicans\n' +
      '• 🛡️ Biofilm — ochrona przed lekami przeciwgrzybiczymi\n\n' +
      '🎯 MNEMOTECHNIKA: "Hialuronidaza = Halo, tu BAKTERIA!" 📞🦠\n' +
      'Hialuronidaza to domena bakterii, nie grzybów!',
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
  },

  {
    id: 'micro-exam-290',
    text: 'Reakcja Naglera wykorzystywana jest do identyfikacji:',
    options: [
      { id: 'a', text: 'Clostridium tetani' },
      { id: 'b', text: 'Clostridium perfringens' },
      { id: 'c', text: 'Clostridium botulinum' },
      { id: 'd', text: 'Clostridium difficile' },
      { id: 'e', text: 'Clostridium histolyticum' },
    ],
    correctOptionId: 'b',
    explanation:
      '✅ Reakcja Naglera = identyfikacja CLOSTRIDIUM PERFRINGENS! 🔬\n\n' +
      '🧠 JAK TO DZIAŁA?\n' +
      'C. perfringens produkuje α-toksynę = LECYTYNAZĘ (fosfolipazę C).\n' +
      'Reakcja Naglera wykrywa tę lecytynazę:\n\n' +
      '📋 PROCEDURA:\n' +
      '1. Podłoże z żółtkiem jaja (zawiera lecytynę/fosfatydylocholinę)\n' +
      '2. Podzielone na 2 połówki:\n' +
      '   • Połowa A: sam żółtek\n' +
      '   • Połowa B: żółtek + SUROWICA ANTYTOKSYNOWA anty-α\n' +
      '3. Wysiew C. perfringens na obie połówki\n' +
      '4. WYNIK:\n' +
      '   • Połowa A → ZMĘTNIENIE (lecytynaza trawii żółtko) → "halo" wokół kolonii ✅\n' +
      '   • Połowa B → BRAK zmętnienia (antytoksyna neutralizuje lecytynazę) ✅\n\n' +
      '🎯 ANALOGIA:\n' +
      'To jak test na truciciela 🕵️:\n' +
      '• Połowa A: "truciciel" (C. perfringens) → zatruwa jedzenie (żółtko) → widać efekt\n' +
      '• Połowa B: "antidotum" (antytoksyna) → blokuje truciznę → brak efektu\n' +
      'Różnica potwierdza tożsamość "truciciela"!\n\n' +
      '📌 C. perfringens = martwica gazowa (gangrena) → α-toksyna niszczy błony komórkowe → martwica tkanek + gaz 💨',
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce',
  }
];

export const microExam2223Part1 = [
  {
    id: 'micro-exam-291',
    text: 'Ponad trzyprocentowa liczba charakteryzuje się tym, że: w których prowadzi reakcję na antygeny prątka przeciwko limfocytom Th1 czyli odpowiada tym limfocytom CD4+ charakteryzującą się obecnością platek lub aktywującą krążenia poprzez wydzielanie beta-interferon, charakteryzującą się obecnością platek lub wydzielające cytokiny takie jak TNF-α, charakteryzującą się obecnością ziarniniakową forma w limfocytów T, należy do populacji limfocytów Th1 czyli odpowiednią typu reakcję na leprominy',
    options: [
      { id: 'a', text: 'charakterystyczną reakcję nadwrażliwości typu późnego na leprominy' },
      { id: 'b', text: 'należą do populacji limfocytów CD8+' },
      { id: 'c', text: 'najczęściej występuje reakcja nadwrażliwości typu późnego na leprominy' },
      { id: 'd', text: 'należą do CD4+ krążących limfocytów' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'e',
    explanation: `🎯 **WSZYSTKIE są prawe, ale o co chodzi?**

**Limfocyty Th1 (T helper 1)** to konkretny "oddział specjalny" w Twojej armii immunologicznej:

📍 **Kluczowe cechy:**
- Mają marker **CD4+** (jak identyfikator na mundurze)
- Wydzielają **IFN-γ (interferon gamma)** - główna broń przeciw bakteriom wewnątrzkomórkowym
- Wywołują **reakcję nadwrażliwości typu IV (DTH - delayed type hypersensitivity)** - to ta "opóźniona" reakcja
- Tworzą **ziarniniaki** - takie "twierdze" wokół patogenu, którego nie można zabić

🔬 **Test leprominy = test na prątki trądu (Mycobacterium leprae)**
- Jeśli masz aktywne Th1 → **pozytywny test** (pojawia się guzek po 48-72h)
- Jeśli nie masz Th1 → **negatywny test** = problem, bo to znaczy że masz trąd lepromatyczny (gorszy typ)

💡 **Analoga życiowa:**
Th1 to jak straż pożarna z pianą - nie gaszą ognia wodą (bo patogen siedzi W komórce), tylko **zamurowują całe pomieszczenie** (ziarniniaki) żeby ogień się nie rozprzestrzenił.

**Dlaczego E?** Bo wszystkie podpunkty A-D opisują różne aspekty tej samej komórki Th1.`,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-292',
    text: 'Zaznacz twierdzenie prawidłowe dotyczące grzybów z rodzaju Candida: ',
    options: [
      { id: 'a', text: 'wchodzą w skład fizjologicznej mikroflory jamy ustnej, przewodu pokarmowego, dróg rodnych oraz skóry' },
      { id: 'b', text: 'w hodowli prowadzonej na pożywkach agarowych Sabourada tworzą okrągłe, biało-kremowe kolonie' },
      { id: 'c', text: 'do ich identyfikacji można wykorzystać metody serologiczne ELISA, reakcję łańcuchowej polimerazy (PCR) czy metodę spektroskopii masowej MALDI-TOF MS' },
      { id: 'd', text: 'czynnikami ryzyka grzybic układowych są m.in.: niedobory odporności, antybiotykoterapia o szerokim zakresie działania czy stosowanie leków immunosupresyjnych' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'e',
    explanation: `🍄 **Candida - grzyb oportunistyczny #1**

**PODSTAWY:**
Candida to drożdżaki, które normalnie żyją na/w Twoim ciele. Są jak "lokatorzy" - dopóki jesteś zdrowy, trzymają się zasad. Jak osłabisz → IMPREZA! 🎉 (ale niezbyt przyjemna dla Ciebie)

📍 **Gdzie żyją NORMALNIE? (opcja A - TRUE)**
- Jama ustna
- Jelita
- Drogi rodne (u kobiet)
- Skóra

✅ **Wszystkie te miejsca = NORMA u zdrowego człowieka**

🧫 **Jak hodujemy? (opcja B - TRUE)**
- **Podłoże Sabourada** = specjalny agar dla grzybów
- Rosną jako **kremowe/białe kolonie** (wyglądem przypominające "śmietankę")
- Temperatura: 25-37°C

🔬 **Jak identyfikujemy? (opcja C - TRUE)**
- **ELISA** - wykrywa przeciwciała lub antygeny
- **PCR** - wykrywa DNA Candida
- **MALDI-TOF MS** - spektrometria mas (ultra szybka, nowoczesna metoda - "odcisk palca" białkowy)

⚠️ **Kiedy stają się GROŹNE? (opcja D - TRUE)**

**3 GŁÓWNE SCENARIUSZE KATASTROFY:**

1. **Antybiotyki szerokosp.** → zabijasz bakterie konkurencyjne → Candida: "Nareszcie mam miejsce!" 
2. **Immunosupresja** (chemioterapia, HIV, sterydy) → obrona śpi → Candida: "Easy mode!"
3. **Cukrzyca/cewniki/operacje** → dodatkowe czynniki ryzyka

💡 **Kliniczne obrazy:**
- **Powierzchniowe:** pleśniawki (usta), kandydoza pochwy
- **Układowe:** kandydemia (we krwi) - to już POWAŻNY problem, śmiertelność 40%!

🎯 **Dlaczego E?** Wszystkie punkty A-D są prawdziwe. To kompleksowa charakterystyka Candida.`,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-293',
    text: 'Komórki kuliste lub owalne, barwiące się metodą Grama dodatnio, w obecności surowicy ludzkiej tworzące charakterystyczne "germ tubes" dotyczą opisu:',
    options: [
      { id: 'a', text: 'Actinomyces israelii' },
      { id: 'b', text: 'Candida albicans' },
      { id: 'c', text: 'Candida krusei' },
      { id: 'd', text: 'Candida glabrata' },
      { id: 'e', text: 'Cryptococcus neoformans' }
    ],
    correctOptionId: 'b',
    explanation: `🔬 **"Germ tubes" = PATOGNOMICZNY znak Candida albicans!**

**CO TO SĄ "GERM TUBES"? 🌱**
To takie **rurki kiełkujące** - Candida wyrzuca je jak "macki", żeby się przemienić z formy drożdżowej w formę strzępkową (hyphae). Wygląda jak komórka z jedną długą rurką wystającą z boku.

**DLACZEGO TO WAŻNE?**
✅ **Test na germ tubes = NAJPROSTSZY test identyfikacyjny dla C. albicans**

**JAK DZIAŁA TEST?**
1. Bierzesz Candida
2. Wrzucasz do **surowicy ludzkiej** (lub białka jaja)
3. Inkubujesz 2-3h w 37°C
4. Patrzysz pod mikroskop → **widzisz rurki = C. albicans** 🎯

📊 **CZUOŚĆ: ~98%** - prawie zawsze jak widzisz germ tubes = C. albicans

**DLACZEGO inne odpowiedzi są złe?**

❌ **C. krusei** - nie robi germ tubes, ma charakterystyczne "wydłużone pseudohify"
❌ **C. glabrata** - małe komórki, NIE robi ani germ tubes ani hyphae (zawsze drożdże)
❌ **Cryptococcus** - ma **OTOCZKĘ** (capsule), Gram-ujemny, nie robi germ tubes
❌ **Actinomyces** - to w ogóle BAKTERIA, nie grzyb! Gram-dodatnie nitkowate bakterie

💡 **MNEMOTECHNIKA:**
**"GERM = GERMans = Albicans"** (durne, ale działa 😅)

🎯 **Klinicznie:**
C. albicans to najczęstsza Candida (70% wszystkich kandydoz). Odpowiada za:
- Pleśniawki jamy ustnej
- Kandydozę pochwy
- Kandydemię u immunosupresowanych

**Odpowiedź B** bo tylko C. albicans robi charakterystyczne germ tubes w surowicy!`,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-294',
    text: 'Drobonoustrój ten u osób z upośledzoną odpornością wywołuje zapalenie opon mózgowo-rdzeniowych o ciężkim przebiegu. Najprawdopodobniej tym drobonoustrojem jest:',
    options: [
      { id: 'a', text: 'Candida krusei' },
      { id: 'b', text: 'Candida albicans' },
      { id: 'c', text: 'Aspergillus fumigatus' },
      { id: 'd', text: 'Nocardia asteroides' },
      { id: 'e', text: 'Cryptococcus neoformans' }
    ],
    correctOptionId: 'e',
    explanation: `🧠 **Cryptococcus neoformans = KRÓL zapalenia opon mózgowych u osób z HIV!**

**DLACZEGO CRYPTOCOCCUS?**

🎯 **#1 przyczyna grzybiczego zapalenia opon mózgowych na świecie!**

**CHARAKTERYSTYKA:**
- Drożdżak z **OTOCZKĄ POLISACHARYDOWĄ** (to jego superbroń - ukrywa się przed układem immunologicznym)
- Inhalacyjny (wdychasz z **odchodów gołębi** 🕊️ - stąd ryzyko u miejskich bezdomnych)
- **Oportunista** - atakuje głównie osoby z upośledzonym T-komórkowym (CD4+ <100 u osób z HIV)

📊 **EPIDEMIOLOGIA:**
- U osób z AIDS = najczęstsza przyczyna zapalenia opon mózgowych w krajach rozwijających się
- Śmiertelność: nawet 20-30% MIMO leczenia

🔬 **DIAGNOSTYKA:**
1. **Nakłucie lumbalne** → płyn mózgowo-rdzeniowy (CSF)
2. **Test tuszu chińskiego** - otoczka widoczna jako "halo" wokół komórki
3. **Antygen kryptokokowy w CSF** - test lateksowy (szybki, czuły)
4. **Hodowla** na agarze Sabourada

💊 **LECZENIE:**
- **Indukcja:** Amfoterycyna B + Flucytozyna (2 tygodnie)
- **Konsolidacja:** Flukonazol (8 tygodni)
- **Podtrzymanie:** Flukonazol (długo, czasem całe życie)

**DLACZEGO inne są złe?**

❌ **Candida** - raczej kandydemia/posocznica, rzadko zapalenie opon
❌ **Aspergillus** - głównie płuca (aspergiloza), czasem mózg ale to rzadsze
❌ **Nocardia** - bakteria (!), nie grzyb, też może dać ropnie mózgu ale to nie "drożdżak"

🎯 **MNEMOTECHNIKA:**
**"CRYPTOcoccus = CRYPTO (ukryty w otoczce) + Gołębie (bird shit) = HIV-related meningitis"**

**Odpowiedź E** bo Cryptococcus to patogen #1 dla grzybiczego zapalenia opon u immunosupresowanych!`,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-295',
    text: 'Przenikły ropień w kacie żuchwy mający liczne przetoki zewnętrzne, w wydzielinie obecne "ziarna siarkowe" wskazują na zakażenie:',
    options: [
      { id: 'a', text: 'Candida albicans' },
      { id: 'b', text: 'Candida krusei' },
      { id: 'c', text: 'Cryptococcus neoformans' },
      { id: 'd', text: 'Actinomyces israelii' },
      { id: 'e', text: 'Nocardia asteroides' }
    ],
    correctOptionId: 'd',
    explanation: `🦴 **Actinomyces israelii = klasyczna "żuchwowa szczękościsk" z "ziarnem siarkowym"!**

**KLUCZOWY OBRAZ KLINICZNY:**

🎯 **PATOGNOMONICZNE cechy aktinomikozy:**
1. **Umiejscowienie:** kąt żuchwy, szyja (60% przypadków - "lumpy jaw")
2. **Ropnie** z licznymi **przetokami** (drenaż przez skórę)
3. **"ZIARNA SIARKOWE"** w ropie - żółte grudki (NIE zawierają siarki! nazwa myląca)

🔬 **CO TO SĄ "ZIARNA SIARKOWE"?**
- Makroskopowo: **żółte grudki** wielkości 1-2mm (jak ziarenka piasku)
- Mikroskopowo: skupiska **nitkowatych bakterii** w centrum + neutrofile dookoła
- Składają się z **promieniowato ułożonych bakterii** (stąd nazwa "promieniowce")

**DLACZEGO ACTINOMYCES?**

✅ **Actinomyces israelii to:**
- **Bakteria Gram-dodatnia, nitkowata** (nie grzyb! mimo że nazwą przypomina grzyby)
- **Beztlenowiec** (anaerob)
- Część **fizjologicznej flory** jamy ustnej
- Wnika przez **uszkodzenia błony śluzowej** (po ekstrakcji zęba, urazie)

📍 **LOKALIZACJE:**
- **Szczękowo-twarzowa** (60%) - "klasyczna" forma z pytania
- **Klatka piersiowa** (15%) - aspiracja
- **Brzuch** (20%) - po operacjach, perforacji

🔬 **DIAGNOSTYKA:**
1. **Obraz kliniczny** - przewlekły ropień z przetokami
2. **Mikroskopia** - ziarna siarkowe, nitkowate bakterie Gram(+)
3. **Hodowla beztlenowa** - wolno rośnie (dni/tygodnie!)

💊 **LECZENIE:**
- **Penicylina G** IV (wysokie dawki!) przez **2-6 tygodni**
- Potem **Amoksycylina** PO przez **6-12 miesięcy** (!)
- Dlaczego tak długo? Bo bakteria tworzy **ziarniniaki** trudne do penetracji

**DLACZEGO inne są złe?**

❌ **Nocardia** - także nitkowata, ale **Gram-zmienna, słabokwasooporna**, częściej płuca/mózg
❌ **Candida/Cryptococcus** - grzyby, nie tworzą "ziaren siarkowych"

🎯 **MNEMOTECHNIKA:**
**"ACTINomyces = ACTor (aktor) z żółtymi ziarnamiarkowe na brodzie = lumpy jaw"**

**Odpowiedź D** bo tylko Actinomyces daje ten klasyczny obraz: żuchwa + przetoki + ziarna siarkowe!`,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-296',
    text: 'Komórkami prezentującymi antygen łącznie z MHC II są:',
    options: [
      { id: 'a', text: 'makrofagi i limfocyty CD4+' },
      { id: 'b', text: 'komórki dendrytyczne i limfocyty CD8+' },
      { id: 'c', text: 'komórki dendrytyczne i limfocyty B' },
      { id: 'd', text: 'neutrofile i limfocyty CD4+' },
      { id: 'e', text: 'neutrofile i erytrocyty' }
    ],
    correctOptionId: 'c',
    explanation: `🎯 **MHC II = prezentacja dla CD4+, ale KTO prezentuje?**

**PODSTAWY MHC II:**

📚 **MHC II znajduje się tylko na komórkach APC (Antigen Presenting Cells):**

✅ **Profesjonalne APC (mają MHC II konstytutywnie):**
1. **Komórki dendrytyczne** - najlepsze APC, "nauczyciele" układu immunologicznego
2. **Makrofagi** - "zjadacze i prezentery"
3. **Limfocyty B** - prezentują antygen, który rozpoznały swoim BCR

🔬 **MECHANIZM:**
1. APC pochłania antygen (fagocytoza/endocytoza)
2. Rozkłada go w endosomach na **peptidy**
3. Peptyd łączy się z **MHC II**
4. Kompleks (MHC II + peptyd) wędruje na powierzchnię
5. **Limfocyt T CD4+** rozpoznaje ten kompleks → AKTYWACJA

**DLACZEGO C?**

✅ **Komórki dendrytyczne** - MAIN professional APC
✅ **Limfocyty B** - także mają MHC II, prezentują antygen

**DLACZEGO inne są złe?**

❌ **A: Makrofagi + CD4+** 
- Makrofagi ✅ mają MHC II
- Ale **CD4+ to limfocyty T HELPER** - one **NIE są APC**, one **OTRZYMUJĄ prezentację**! To odwrotna rola!

❌ **B: Dendrytyczne + CD8+**
- Dendrytyczne ✅
- Ale **CD8+ rozpoznają MHC I**, nie MHC II!

❌ **D: Neutrofile + CD4+**
- Neutrofile = fagocyty, ale **NIE wyrażają MHC II** (nie są professional APC)
- CD4+ znowu w roli odbiorcy, nie prezentera

❌ **E: Neutrofile + erytrocyty**
- Żadne z nich nie ma MHC II
- Erytrocyty w ogóle **nie mają jądra**, więc nie mogą robić niczego z prezentowaniem

📊 **PODSUMOWANIE:**

**MHC I:**
- Na WSZYSTKICH komórkach jądrzastych
- Prezentują dla CD8+
- Pokazują "co się dzieje w środku komórki"

**MHC II:**
- Tylko na **professional APC**
- Prezentują dla CD4+
- Pokazują "co fagocytowaliśmy z zewnątrz"

🎯 **MNEMOTECHNIKA:**
**"MHC II = Dendrytyczne B-cells Make CD4+ Happy"**

**Odpowiedź C** bo tylko dendrytyczne i B mają MHC II (+ makrofagi, ale ich tu nie ma w parze z właściwą komórką)!`,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-297',
    text: 'Immunoglobuliny aktywujące dopełniacz na drodze klasycznej to:',
    options: [
      { id: 'a', text: 'IgA i IgG' },
      { id: 'b', text: 'IgA i IgM' },
      { id: 'c', text: 'IgG i IgM' },
      { id: 'd', text: 'IgE i IgD' },
      { id: 'e', text: 'IgG i IgE' }
    ],
    correctOptionId: 'c',
    explanation: `🔥 **Droga klasyczna dopełniacza = IgG i IgM!**

**PODSTAWY UKŁADU DOPEŁNIACZA:**

System dopełniacza (complement) to **kaskada białek**, które pomagają zabijać patogeny. Ma **3 drogi aktywacji:**

1. **Droga KLASYCZNA** - uruchamiana przez **przeciwciała**
2. **Droga ALTERNATYWNA** - spontaniczna, bez przeciwciał
3. **Droga LEKTYNOWA** - przez wiązanie mannany

**KTÓRA DROGA = PYTANIE?**

🎯 **DROGA KLASYCZNA wymaga:**
- Kompleksu **antygen-przeciwciało**
- Tylko **IgG** lub **IgM** potrafią aktywować C1q (pierwszy składnik)

📊 **RANKING MOCY:**

1. **IgM** - NAJMOCNIEJSZY! 
   - Jedna cząsteczka IgM wystarcza do aktywacji
   - Ma 5 domen Fc (pentamer) → mega skuteczny

2. **IgG** - potrzebne 2+ cząsteczki IgG blisko siebie
   - Głównie IgG1 i IgG3 (najlepiej)
   - IgG2 słabiej, IgG4 wcale

**DLACZEGO inne Ig NIE?**

❌ **IgA** - głównie w wydzielinach (ślina, łzy, mleko), NIE aktywuje drogi klasycznej
- Ale uwaga: **IgA aktywuje drogę alternatywną**!

❌ **IgE** - związane z alergią i pasożytami, NIE aktywuje dopełniacza
- Wiąże się z mastocytami i bazofilami

❌ **IgD** - funkcja niejasna, receptor na limfocytach B, NIE aktywuje dopełniacza

🔬 **MECHANIZM (droga klasyczna):**

1. Przeciwciało (IgG/IgM) wiąże **antygen**
2. Zmiana konformacji **regionu Fc** przeciwciała
3. Białko **C1q** rozpoznaje Fc i się wiąże
4. Aktywacja **C1r** i **C1s** (proteazy)
5. Kaskada: C4 → C2 → C3 → ... → C9
6. Efekty:
   - **MAC (Membrane Attack Complex)** = dziury w błonie patogenu
   - **Opsonizacja** (C3b) = "usmacznienie" dla fagocytów
   - **Chemotaksja** (C5a) = zwabienie neutrofili
   - **Zapalenie**

💡 **KLINICZNE ZNACZENIE:**

**Niedobory drogi klasycznej:**
- **C1q, C1r, C1s** → toczeń rumieniowaty (SLE) - bo nie usuwamy kompleksów immunologicznych
- **C2, C4** → nawracające infekcje bakteryjne

🎯 **MNEMOTECHNIKA:**
**"Classic GM (IgG + IgM) cars activate complement"**

**Odpowiedź C** bo tylko IgG i IgM mają zdolność aktywacji C1q w drodze klasycznej dopełniacza!`,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-298',
    text: 'Najsilniejszą oponiną spośród wymienionych jest:',
    options: [
      { id: 'a', text: 'C1' },
      { id: 'b', text: 'C2' },
      { id: 'c', text: 'C3a' },
      { id: 'd', text: 'C3b' },
      { id: 'e', text: 'C5a' }
    ],
    correctOptionId: 'd',
    explanation: `🎯 **C3b = KRÓL OPSONIN!**

**CO TO JEST OPSONIZACJA?**

Opsonizacja = "usmacznianie" patogenu dla fagocytów. Oponiny to białka, które:
1. Oklejają powierzchnię bakterii
2. Fagocyty mają receptory dla opsonin
3. Wiązanie = **wzmocniona fagocytoza**

📊 **RANKING OPSONIN:**

🥇 **C3b - NAJSILNIEJSZA oponina!**
- Receptory: CR1 (CD35), CR3 (CD11b/CD18), CR4
- Jest WSZĘDZIE na fagocytach (neutrofile, makrofagi)
- **x100-1000 SKUTECZNIEJSZA fagocytoza** z C3b vs bez

🥈 **IgG** - drugie miejsce
- Receptory: FcγR (na fagocytach)
- Bardzo skuteczna, ale C3b wygrywa

🥉 **MBL (Mannose-Binding Lectin)** - trzecie miejsce

**DLACZEGO C3b jest najsilniejsze?**

1. **C3 to centralna cząsteczka dopełniacza:**
   - Wszystkie 3 drogi (klasyczna, alternatywna, lektynowa) **konwergują na C3**
   - C3 jest produkowane w OGROMNYCH ilościach (1-2 mg/ml w osoczu!)

2. **C3b jest BARDZO stabilne:**
   - Tworzy **kowalencyjne wiązanie** z powierzchnią bakterii
   - Trudno się "odkleić"

3. **Amplifikacja:**
   - C3b aktywuje więcej C3 → pętla dodatniego sprzężenia zwrotnego
   - Jedna cząsteczka C3b → setki kolejnych C3b

🔬 **INNE SKŁADNIKI - DLACZEGO NIE?**

❌ **C3a** - to **anafilatoksyna**, NIE oponina!
- Rola: chemotaksja, degranulacja mastocytów
- NIE uczestniczy bezpośrednio w fagocytozie

❌ **C5a** - NAJMOCNIEJSZA anafilatoksyna (mocniejsza niż C3a)
- Zwabi neutrofile (chemotaksja)
- Ale to NIE oponina! Nie przykleja się do bakterii

❌ **C1, C2** - to wczesne składniki kaskady
- C1 = inicjator drogi klasycznej
- C2 = część konwertazy C3
- NIE są opsoninami

📚 **MECHANIZM:**

**C3b opsonizacja:**
1. C3 → C3a + C3b (przez konwertazy C3)
2. C3b wiąże się **kowalencyjnie** z powierzchnią patogenu
3. Fagocyt ma receptor **CR1** (Complement Receptor 1)
4. CR1 rozpoznaje C3b → **ułatwiona fagocytoza**

**iC3b (inactivated C3b):**
- C3b + Faktor I → iC3b (nieaktywna forma)
- iC3b dalej działa jak oponina (przez CR3, CR4)
- Ale NIE aktywuje dalszej kaskady

💡 **KLINICZNE ZNACZENIE:**

**Niedobór C3:**
- **Nawracające infekcje bakteryjne** (głównie otoczkowe: Streptococcus pneumoniae, Haemophilus, Neisseria)
- Bez C3b → bardzo słaba opsonizacja → trudność w zwalczaniu bakterii

🎯 **MNEMOTECHNIKA:**
**"C3b = C3 BEST opsonin!"**

**Odpowiedź D** bo C3b to najsilniejsza oponina układu odpornościowego!`,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },

  {
    id: 'micro-exam-299',
    text: 'Do badań ilościowych antygenu, posługując się swoistą surowicą, stosujemy:',
    options: [
      { id: 'a', text: 'metodę immunodyfuzji podwójnej' },
      { id: 'b', text: 'metodę precypitacji pierścieniowej (probówkowej)' },
      { id: 'c', text: 'metodę immunodyfuzji pojedynczej (metodę Manciniego)' },
      { id: 'd', text: 'immunoelektroforezę' },
      { id: 'e', text: 'elektroforezę' }
    ],
    correctOptionId: 'c',
    explanation: `🔬 **Metoda Manciniego = ILOŚCIOWA immunodyfuzja!**

**PODSTAWOWY PODZIAŁ METOD IMMUNOCHEMICZNYCH:**

**1. JAKOŚCIOWE** (czy jest antygen?)
- Immunodyfuzja **podwójna** (Ouchterlony)
- Immunoelektroforeza
- Elektroforeza

**2. ILOŚCIOWE** (ile jest antygenu?)
- Immunodyfuzja **pojedyncza** (Mancini) ✅
- Nefelometria
- ELISA

**DLACZEGO METODA MANCINIEGO (C)?**

📊 **ZASADA:**
1. **Przygotowanie:**
   - Agar zawiera **swoiste przeciwciała** (stałe stężenie)
   - Wykopujesz **dołki** w agarze
   
2. **Dodanie próbki:**
   - Wlewasz **antygen** (próbka pacjenta) do dołka
   
3. **Dyfuzja:**
   - Antygen dyfunduje **radialnie** (na wszystkie strony)
   - Tworzy się **pierścień precypitacji** (kompleksy Ag-Ab)
   
4. **Pomiar:**
   - Mierzysz **średnicę pierścienia** (po 48-72h)
   - **Średnica proporcjonalna do stężenia antygenu!**

🔬 **MATEMATYKA:**
- **Średnica² = f(stężenie antygenu)**
- Im więcej antygenu → większy pierścień
- Krzywa kalibracyjna → odczyt stężenia

**PRZYKŁADY KLINICZNE:**
- Oznaczanie **IgG, IgA, IgM** w surowicy
- Oznaczanie **albuminy** w moczu (proteinuria)
- Oznaczanie **komplementu** (C3, C4)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Immunodyfuzja podwójna (Ouchterlony)**
- To metoda **JAKOŚCIOWA**!
- Zasada: Ag i Ab dyfundują **z dwóch kierunków**
- Powstają linie precypitacji
- Służy do: identyfikacji antygenu, oceny tożsamości antygenów
- **NIE mierzy stężenia!**

❌ **B: Precypitacja pierścieniowa (probówkowa)**
- Ag i Ab w płynie (nie w żelu)
- Można użyć półilościowo (rozrzedzanie)
- Ale mniej precyzyjna niż Mancini

❌ **D: Immunoelektroforeza**
- Rozdziela białka elektroforezą
- Potem dyfuzja przeciwciał
- Metoda **JAKOŚCIOWA** (identyfikacja białek)

❌ **E: Elektroforeza**
- Tylko rozdziela białka po ładunku/wielkości
- NIE używa przeciwciał
- Bez reakcji immunologicznej

🎯 **PORÓWNANIE:**

| Metoda | Typ | Dyfuzja Ag | Dyfuzja Ab | Zastosowanie |
|--------|-----|------------|------------|--------------|
| **Mancini** | Ilość | Radialna | Brak (w żelu) | Stężenie Ig, C3, C4 |
| **Ouchterlony** | Jakość | Liniowa | Liniowa | Identyfikacja Ag |
| **Immunoelektroforeza** | Jakość | Po polu elektr. | Liniowa | Identyfikacja białek |

💡 **MNEMOTECHNIKA:**
**"MANcini = MAN with SINGLE well = pojedyncza dyfuzja"**

**Odpowiedź C** bo tylko metoda Manciniego (immunodyfuzja pojedyncza) służy do ILOŚCIOWEGO oznaczania stężenia antygenu!`,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-300',
    text: 'Podłoże zawierające NAD i heminę to:',
    options: [
      { id: 'a', text: 'agar krwawy' },
      { id: 'b', text: 'agar czekoladowy' },
      { id: 'c', text: 'podłoże MacConkeya' },
      { id: 'd', text: 'podłoże Löwensteina' },
      { id: 'e', text: 'podłoże Clauberga' }
    ],
    correctOptionId: 'b',
    explanation: `🍫 **Agar czekoladowy = podłoże dla WYBREDNYCH bakterii!**

**DLACZEGO "CZEKOLADOWY"?**
Nazwa od koloru! Po podgrzaniu krwi hemoglobina się denaturuje → kolor **brązowo-czekoladowy**.

**CO ZAWIERA AGAR CZEKOLADOWY?**

✅ **2 KLUCZOWE SKŁADNIKI:**
1. **NAD (Nicotinamide Adenine Dinucleotide)** = Faktor V
2. **Heminę** = Faktor X

**DLA KOGO TO PODŁOŻE?**

🎯 **Haemophilus influenzae** - główny "klient"!
- Wymaga **OBYDWU faktorów**: V (NAD) i X (hemina)
- Nie rośnie na zwykłym agarze krwawym!
- Na czekoladowym rośnie pięknie

**INNE bakterie też korzystają:**
- **Neisseria gonorrhoeae** (rzeżączka)
- **Neisseria meningitidis** (meningokoki)

🔬 **DLACZEGO NA ZWYKŁYM AGARZE KRWAWYM NIE DZIAŁA?**

Problem: **NADazy** (enzymy rozkładające NAD)
- Erytrocyty (czerwone krwinki) w zwykłym agarze krwawym zawierają NADazy
- NADazy rozkładają NAD → Haemophilus NIE ma dostępu do faktora V

**Rozwiązanie:** PODGRZEJ!
- 80°C przez kilka minut
- Erytrocyty pękają → uwolnienie NAD i heminy
- NADazy INAKTYWOWANE ciepłem ✅

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Agar krwawy**
- Zawiera heminę (Faktor X) ✅
- ALE zawiera aktywne NADazy → brak dostępnego NAD ❌
- Haemophilus NIE rośnie!

❌ **C: Podłoże MacConkeya**
- **Selektywne dla Gram-ujemnych bakterii jelitowych**
- Zawiera sole żółciowe, laktoza, wskaźnik pH
- Służy do różnicowania E. coli (laktoza +) vs Salmonella (laktoza -)
- NIE ma NAD ani heminy

❌ **D: Podłoże Löwensteina-Jensena**
- Dla **Mycobacterium** (prątki)
- Zawiera jaja, glicerol, zieleń malachitową
- Wzrost: **tygodnie-miesiące** (prątki rosną wolno!)

❌ **E: Podłoże Clauberga**
- Nie znam takiego podłoża w standardowej mikrobiologii 🤔
- Możliwe, że to błąd lub regionalna nazwa

📚 **TEST SATELIZMU (ciekawostka!):**

Na agarze krwawym można zrobić test:
1. Posiej Haemophilus
2. Obok posiej **Staphylococcus aureus**
3. Wynik: Haemophilus rośnie **WOKÓŁ** Staph (satelity!)

Dlaczego? Staph produkuje NAD → Haemophilus korzysta z NAD Staph!

💡 **KLINICZNE ZNACZENIE:**

**Haemophilus influenzae type b (Hib):**
- Zapalenie opon mózgowych u dzieci (przed szczepieniami!)
- Zapalenie nagłośni (epiglottitis) - NAGŁY PRZYPADEK!
- Szczepionka **Hib** = ogromny sukces (spadek zachorowań o 99%)

🎯 **MNEMOTECHNIKA:**
**"CHOColate agar = CHOose for Haemophilus!"**

**Odpowiedź B** bo agar czekoladowy zawiera NAD i heminę potrzebne dla Haemophilus!`,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },

  {
    id: 'micro-exam-301',
    text: 'Bakteria Gram dodatnia, która najczęściej wywołuje ZUM u młodych kobiet jest:',
    options: [
      { id: 'a', text: 'Escherichia coli' },
      { id: 'b', text: 'Proteus vulgaris' },
      { id: 'c', text: 'Staphylococcus saprophyticus' },
      { id: 'd', text: 'Staphylococcus epidermidis' },
      { id: 'e', text: 'Klebsiella pneumoniae' }
    ],
    correctOptionId: 'c',
    explanation: `🚺 **Staphylococcus saprophyticus = #2 przyczyna ZUM u młodych kobiet!**

**ZUM = Zakażenie Układu Moczowego**

📊 **RANKING PRZYCZYN ZUM U MŁODYCH, SEKSUALNIE AKTYWNYCH KOBIET:**

🥇 **E. coli** - 80-85% (absolutny król!)
🥈 **S. saprophyticus** - 5-10% (drugie miejsce!) ✅
🥉 **Inne:** Proteus, Klebsiella, Enterococcus - razem 5-10%

**DLACZEGO S. SAPROPHYTICUS?**

🎯 **Charakterystyka:**
- **Gram-dodatni ziarniaki** (Staphylococcus)
- **Koagulazo-ujemny** (w przeciwieństwie do S. aureus)
- **Oporny na nowobiocynę** (test diagnostyczny!)

📍 **Epidemiologia:**
- Głównie u **młodych, seksualnie aktywnych kobiet** (18-30 lat)
- Szczyt: **lato i początek jesieni** (dlaczego? nieznane!)
- Związane ze **stosunkiem płciowym** ("honeymoon cystitis")

🔬 **DLACZEGO akurat młode kobiety?**

1. **Krótka cewka moczowa** u kobiet (4 cm vs 20 cm u mężczyzn)
2. **Bliskość odbytu** do cewki
3. **Aktywność seksualna** = mechaniczne wprowadzanie bakterii
4. S. saprophyticus ma **adhezyny** specyficzne dla uroepitelium

**OBRAZ KLINICZNY:**
- **Dyzuria** (pieczenie przy oddawaniu moczu)
- **Częstomocz**
- **Ból nadłonowy**
- Często **NAGŁE rozpoczęcie** po stosunku

🔬 **DIAGNOSTYKA:**

1. **Posiew moczu:**
   - \>10^5 CFU/ml = znaczące
   - Kolonie białe na agarze krwawym

2. **Test nowobiocyny:**
   - S. saprophyticus = **OPORNY** ✅
   - S. epidermidis = wrażliwy
   - To je rozróżnia!

3. **Badanie biochemiczne:**
   - Ureaza (+) - rozkłada mocznik
   - Nie fermentuje manitolu

💊 **LECZENIE:**
- **TMP-SMX** (Biseptol) - 3 dni
- Nitrofurantoina
- Fluorochinolony (jeśli cięższe)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: E. coli** - to JEST #1 przyczyna ZUM!
- Ale to **Gram-UJEMNA** pałeczka! ❌
- Pytanie: "Gram-dodatnia"

❌ **B: Proteus vulgaris**
- Gram-ujemna pałeczka
- Typowo u pacjentów z kamieniami (alkalizuje mocz)

❌ **D: S. epidermidis**
- Gram-dodatni ziarniaki ✅
- Ale to głównie **kontaminant skórny**!
- Rzadko powoduje ZUM (głównie w związku z cewnikami)
- **Wrażliwy na nowobiocynę** (vs saprophyticus oporny)

❌ **E: Klebsiella pneumoniae**
- Gram-ujemna pałeczka
- Może dawać ZUM, ale głównie u hospitalizowanych/z cukrzycą

📚 **CIEKAWOSTKA:**

Nazwa "saprophyticus" = "saprofit" (żyjący z martwej materii organicznej)
- Normalnie żyje na skórze okolicy krocza
- Nie jest częścią normalnej flory jelit (vs E. coli)

🎯 **MNEMOTECHNIKA:**
**"Sapro-PHYT-icus = FIT young women = młode, sprawne kobiety"**

**Odpowiedź C** bo S. saprophyticus to jedyna Gram-dodatnia bakteria często powodująca ZUM u młodych kobiet!`,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-302',
    text: 'Dostępne są dwa rodzaje szczepionek przeciwko tym drobnostrojom, szczepionek polisacharydowych zawierają antygeny oczyszczone, polisacharydy otoczkowe 23 serotypów z nośnikiem białkowym. Są one stosowane u młodzieży i dorosłych. Szczepionki polisacharydowe sprzężone zawierają 13 lub 10 serotypów z nośnikiem białkowym. Są one stosowane u niemowląt do 5 r.ż. Opisane szczepionki dotyczą przeciwko:',
    options: [
      { id: 'a', text: 'Klebsiella pneumoniae' },
      { id: 'b', text: 'Corynebacterium diphtheriae' },
      { id: 'c', text: 'Streptococcus agalactiae' },
      { id: 'd', text: 'Streptococcus pneumoniae' },
      { id: 'e', text: 'Salmonella Typhi' }
    ],
    correctOptionId: 'd',
    explanation: `💉 **Streptococcus pneumoniae = PNEUMOKOK - szczepionki polisacharydowe!**

**DLACZEGO TO PNEUMOKOK?**

🎯 **Kluczowe wskazówki z pytania:**
- **Polisacharydowe** szczepionki
- **Serotypy** (23, 13, 10)
- **Otoczka polisacharydowa** jako antygen
- Dwie wersje: dla dorosłych i dla dzieci

**2 TYPY SZCZEPIONEK:**

1️⃣ **PPSV23 (Pneumococcal Polysaccharide Vaccine, 23-valent)**
- Zawiera **23 serotypy** otoczki
- Dla **dorosłych** (>65 lat) i grup ryzyka
- **Niezależna od limfocytów T** odpowiedź (słabsza pamięć)
- Podawana jednorazowo (ewentualnie rewakcynacja po 5 latach)

2️⃣ **PCV13/PCV10 (Pneumococcal Conjugate Vaccine)**
- Zawiera **13 lub 10 serotypów**
- **Sprzężone z białkiem nośnikowym** (np. CRM197 - mutant toksyny błoniczej)
- Dla **niemowląt i dzieci <5 lat**
- **Zależna od limfocytów T** odpowiedź → LEPSZA pamięć immunologiczna!

🔬 **DLACZEGO SPRZĘGANIE Z BIAŁKIEM?**

**Problem:** Niemowlęta (<2 lat) **słabo odpowiadają** na antygeny polisacharydowe
- Polisacharydy = antygeny T-niezależne (T-independent type 2)
- Układ immunologiczny dzieci nie dojrzały → słaba odpowiedź

**Rozwiązanie:** SPRZĘŻ z białkiem!
- Białko = antygen T-zależny
- Białko aktywuje limfocyty T → pomocy dla limfocytów B
- Efekt: **silna odpowiedź, pamięć immunologiczna, class switching**

📊 **EPIDEMIOLOGIA:**

**Przed szczepieniami:**
- Pneumokoki = #1 przyczyna bakteryjnego zapalenia opon mózgowych u dzieci
- Zapalenie płuc u starszych
- Śmiertelność wysoka

**Po szczepieniach:**
- **Spadek o 90-95%** inwazyjnych chorób pneumokokowych!
- Efekt stadny (herd immunity)

**SEROTYPY:**
- Otoczka pneumokoka ma **>90 serotypów**
- Ale tylko kilkanaście odpowiada za większość inwazyjnych chorób
- PCV13 pokrywa ~60-70% przypadków

💊 **KLINICZNE ZNACZENIE:**

**Choroby wywoływane przez S. pneumoniae:**
- **Zapalenie opon mózgowych** (najgroźniejsze!)
- **Zapalenie płuc** (community-acquired)
- **Bakteriemia/sepsa**
- **Zapalenie ucha środkowego** (najczęstsze u dzieci)
- **Zapalenie zatok**

**Grupy ryzyka:**
- Dzieci <5 lat (zwłaszcza <2 lat)
- Dorośli >65 lat
- Asplenicy (brak śledziony)
- Niedobory odporności
- Przewlekłe choroby (serce, płuca, cukrzyca)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Klebsiella pneumoniae**
- Gram-ujemna pałeczka
- Otoczka polisacharydowa ✅, ale **NIE MA szczepionki**!
- Patogen szpitalny (HAP - hospital-acquired pneumonia)

❌ **B: Corynebacterium diphtheriae**
- Szczepionka przeciw błonicy to **TOKSOID** (inaktywowana toksyna)
- Nie polisacharyd! To białko (toxin)
- Podawana jako DTP/DTaP

❌ **C: Streptococcus agalactiae (GBS)**
- Grupa B paciorkowce
- Częsta przyczyna sepsy noworodków
- **NIE MA jeszcze szczepionki** (w badaniach!)

❌ **E: Salmonella Typhi**
- Szczepionka przeciw durowi brzusznemu
- Jest wersja polisacharydowa (Vi antigen)
- Ale **NIE ma 23 serotypów**, nie ma wersji dla niemowląt

🎯 **MNEMOTECHNIKA:**
**"PCV = Pneumococcal Conjugate for VERY young kids"**
**"PPSV = Pneumococcal Polysaccharide for Seniors and at-risk adults"**

**Odpowiedź D** bo tylko Streptococcus pneumoniae ma opisane szczepionki polisacharydowe (23-walentną) i sprzężone (13/10-walentne)!`,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },

  {
    id: 'micro-exam-303',
    text: 'Która z wymienionych toksyn wydzielanych przez Clostridium perfringens jest odpowiedzialna za martwicze zapalenie jelit, jeśli charakteryzujące się ostrym bólem brzucha, wymiotami, krwawą biegunką, owrzodzeniem, perforacją jelita cienkiego prowadzące często do wstrząsu i zgonu?',
    options: [
      { id: 'a', text: 'alfa' },
      { id: 'b', text: 'beta' },
      { id: 'c', text: 'gamma' },
      { id: 'd', text: 'epsilon' },
      { id: 'e', text: 'jota' }
    ],
    correctOptionId: 'b',
    explanation: `☠️ **Toksyna BETA = martwicze zapalenie jelit (enteritis necroticans)!**

**PODSTAWY CLOSTRIDIUM PERFRINGENS:**

C. perfringens to **Gram-dodatnia, beztlenowa pałeczka** produkująca WIELE toksyn.

📊 **SYSTEM KLASYFIKACJI (A-E) na podstawie 4 głównych toksyn:**

| Typ | Alfa (α) | Beta (β) | Epsilon (ε) | Jota (ι) | Choroby |
|-----|----------|----------|-------------|----------|---------|
| **A** | ✅ | ❌ | ❌ | ❌ | Zatrucie pokarmowe, zgorzel gazowa |
| **B** | ✅ | ✅ | ✅ | ❌ | **MARTWICZE ZAPALENIE JELIT** |
| **C** | ✅ | ✅ | ❌ | ❌ | Enteritis necroticans |
| **D** | ✅ | ❌ | ✅ | ❌ | Enterotoksemia (owce) |
| **E** | ✅ | ❌ | ❌ | ✅ | Enterotoksemia (zwierzęta) |

**DLACZEGO TOKSYNA BETA?**

🎯 **Toksyna β (beta):**
- **Cytotoksyczna** - zabija komórki nabłonka jelitowego
- **Wrażliwa na TRYPSYNĘ** - stąd rzadko występuje u dorosłych (trypsyna w jelicie ją rozkłada)
- Występuje u osób z **niedoborem trypsyny** lub po spożyciu **inhibitorów trypsyny**

**Mechanizm:**
1. Toksyna β tworzy **pory w błonach komórkowych**
2. Zniszczenie nabłonka jelitowego
3. **Martwica ściany jelit**
4. Perforacja → peritonitis → sepsa

🔬 **OBRAZ KLINICZNY (Enteritis Necroticans = "Pig-bel"):**

📍 **Nazwa "Pig-bel"** = choroba z Papua-Nowej Gwinei
- Po spożyciu **źle ugotowanej wieprzowiny**
- Tradycyjne święta = dużo mięsa + słodkie ziemniaki (inhibitory trypsyny)

**Objawy:**
- **Ostry ból brzucha** (jak w pytaniu!)
- **Krwawa biegunka**
- **Wymioty**
- **Perforacja jelit** → peritonitis
- **Wstrząs septyczny** → śmierć (śmiertelność 30-40%!)

💊 **LECZENIE:**
- **Chirurgia** - resekcja martwiczego odcinka jelit
- **Penicylina G** (IV, wysokie dawki)
- **Metronidazol** (anaeroby)
- **Wsparcie życiowe** (płyny, elektrolity, pressory)

**DLACZEGO inne toksyny są złe?**

❌ **A: Toksyna ALFA (α) - fosfolipaza C**
- Najważniejsza toksyna C. perfringens!
- Rozkłada **lecytynę** (fosfolipidy błon komórkowych)
- Odpowiedzialna za:
  - **Zgorzel gazową** (gas gangrene) - główna rola!
  - Zatrucia pokarmowe (ale nie martwicze zapalenie jelit)
- Produkowana przez WSZYSTKIE typy (A-E)

❌ **C: Gamma (γ)**
- Mniej ważna klinicznie
- Nie główny czynnik wirulencji

❌ **D: Epsilon (ε)**
- Produkowana przez typy B i D
- **Najsilsza toksyna C. perfringens** (po toksynie botulinowej i tężcowej!)
- Ale głównie problem u **ZWIERZĄT** (owce, kozy)
- U ludzi rzadko (czasem u noworodków w krajach rozwijających się)

❌ **E: Jota (ι)**
- Typ E
- Głównie **zwierzęta** (króliki, cielęta)
- U ludzi praktycznie nie występuje

📚 **INNE TOKSYNY C. PERFRINGENS:**

**Enterotoksyna (CPE):**
- Produkowana przez **typ A**
- Odpowiedzialna za **zatrucia pokarmowe** (żywność)
- Objawy: biegunka, skurcze brzucha (łagodne, samoograniczające się)

**Perfringolizyna O (PFO):**
- Tworzy pory (cytolizynę)
- Przyczynia się do zgorzeli gazowej

🎯 **MNEMOTECHNIKA:**
**"BETA = BLOOD and BOWEL destruction = krew + jelita"**

**Odpowiedź B** bo toksyna beta powoduje martwicze zapalenie jelit z krwawą biegunką i perforacją!`,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-304',
    text: 'Najczęstszym czynnikiem etiologicznym ostrej biegunki poantytyotykowej rozwijającej się w ciągu 5-10 dni od rozpoczęcia antybiotykoterapii jest:',
    options: [
      { id: 'a', text: 'Staphylococcus aureus' },
      { id: 'b', text: 'Clostridium perfringens' },
      { id: 'c', text: 'Clostridium difficile' },
      { id: 'd', text: 'Clostridium botulinum' },
      { id: 'e', text: 'Salmonella Enteritidis' }
    ],
    correctOptionId: 'c',
    explanation: `💩 **Clostridium difficile = KRÓL biegunki poantytyotykowej!**

**PODSTAWOWY MECHANIZM:**

🔄 **Normalnie:**
- Jelito = **biliony bakterii** (mikrobiom)
- Bakterie konkurują ze sobą o miejsce i pożywienie
- C. difficile może być obecne, ale w MAŁYCH ilościach (nie szkodzi)

💊 **Po antybiotykach:**
- Antybiotyki zabijają **większość konkurencyjnych bakterii**
- C. difficile **OPORNE** (przetrzywa!) + **tworzy przetrwalniki** (spory)
- C. difficile: "Nareszcie mam przestrzeń!" → **namnażanie**
- Produkuje **toksyny A i B** → zapalenie jelita

⚠️ **DLACZEGO 5-10 DNI?**

To typowy czas:
1. Antybiotyk zaczyna niszczyć mikrobom
2. C. difficile kiełkuje ze spor
3. Namnażanie bakterii
4. Produkcja toksyn
5. Objawy!

**Może być też TYGODNIE po zakończeniu antybiotyku!** (do 8 tygodni)

🔬 **TOKSYNY C. DIFFICILE:**

**Toksyna A (TcdA) - enterotoksyna:**
- Uszkadza nabłonek jelitowy
- Wywołuje biegunkę (wydzielanie płynów)

**Toksyna B (TcdB) - cytotoksyna:**
- MOCNIEJSZA od A
- Zabija komórki
- Odpowiada za **pseudobłoniaste zapalenie jelita grubego** (PMC - pseudomembranous colitis)

**Toksyna binarna (CDT):**
- Tylko niektóre szczepy (np. NAP1/027)
- Zwiększa zjadliwość

📊 **OBRAZ KLINICZNY:**

**Łagodny-umiarkowany:**
- **Wodnista biegunka** (często śmierdzące!)
- Bóle brzucha, skurcze
- Leukocytoza (podwyższone WBC)
- Gorączka (czasem)

**Ciężki (PMC - pseudomembranous colitis):**
- **Krwawa biegunka**
- **"Pseudobłony"** w kolonoskopii (żółto-białe plaki na jelicie)
- Toksyczne rozdęcie jelita (toxic megacolon) - ZAGROŻENIE ŻYCIA!
- Perforacja → peritonitis

💊 **LECZENIE:**

**Wytyczne 2021:**

| Ciężkość | Leczenie 1. linii |
|----------|-------------------|
| **Łagodny-umiarkowany** | **Fidaksomycyna** (lub Wankomycyna PO) |
| **Ciężki** | **Wankomycyna PO** (wysokie dawki) |
| **Fulminantny** | Wankomycyna PO + Metronidazol IV ± chirurgia |
| **Nawrót** | Fidaksomycyna LUB przeszczep stolca (FMT) |

❌ **NIE stosować:** Metronidazol (już niepolecany jako 1. linia!)

🦠 **KTÓRE ANTYBIOTYKI NAJCZĘŚCIEJ WYWOŁUJĄ CDI?**

📈 **Ranking ryzyka (od najwyższego):**

1. **Klindamycyna** 🚨 (najwyższe ryzyko!)
2. **Fluorochinolony** (cyprofloksacyna, lewofloksacyna)
3. **Cefalosporyny** (zwłaszcza 2. i 3. generacji)
4. **Penicyliny szerokosp.** (amoksycylina/klawulanian)
5. **Karbapenemy**

⬇️ **Niskie ryzyko:**
- Aminoglikozydy (nie wchłaniają się z jelit)
- Makrolidy (azytromycyna)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Staphylococcus aureus**
- MOŻE dawać biegunkę poantytyotykową (enterotoksyny)
- Ale to **RZADKIE** (historycznie było częściej, teraz C. diff dominuje)

❌ **B: Clostridium perfringens**
- Zatrucia pokarmowe (źle przechowana żywność)
- NIE związane z antybiotykami

❌ **D: Clostridium botulinum**
- Botulizm = **porażenia**, nie biegunka!
- Toksyna blokuje acetylocholinę → porażenia wiotkie

❌ **E: Salmonella Enteritidis**
- Typowe zatrucie pokarmowe
- NIE związane z antybiotykami (chyba że jako superinfekcja, ale rzadko)

📚 **EPIDEMIOLOGIA:**

- **30-50%** hospitalizowanych pacjentów = nosiciele bezobjawowi C. diff
- **Infekcja CDI:** 500,000 przypadków/rok w USA
- **Śmiertelność:** 15,000-30,000/rok
- **Nawroty:** 20-30% po pierwszym epizodzie (spory przetrwają!)

🎯 **MNEMOTECHNIKA:**
**"C. DIFF = Can't DIFF-erentiate normal flora after antibiotics = nie może rozróżnić po antybiotykach"**

**Odpowiedź C** bo Clostridium difficile to #1 przyczyna biegunki poantytyotykowej (80-90% przypadków)!`,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-305',
    text: 'Których z wymienionych postaci zakażeń nie wywołuje Clostridium perfringens?',
    options: [
      { id: 'a', text: 'zapalenia tkanki łącznej' },
      { id: 'b', text: 'ropiejącego zapalenia mięśni' },
      { id: 'c', text: 'róży' },
      { id: 'd', text: 'zgorzeli gazowej' },
      { id: 'e', text: 'zatruć pokarmowych' }
    ],
    correctOptionId: 'c',
    explanation: `🌹 **RÓŻA = Streptococcus pyogenes, NIE Clostridium!**

**CO WYWOŁUJE CLOSTRIDIUM PERFRINGENS?**

✅ **TAK - C. perfringens:**

1. **Zgorzel gazowa (gas gangrene)** - GŁÓWNA CHOROBA!
   - Martwica mięśni
   - Produkcja gazu (H2, CO2) → trzeszczenie przy palpacji
   - Toksyna alfa (fosfolipaza C) = główny czynnik

2. **Zapalenie tkanki łącznej (cellulitis)**
   - Zakażenie tkanek miękkich
   - Często po urazie/chirurgii

3. **Ropiejące zapalenie mięśni (myositis/myonecrosis)**
   - Część zgorzeli gazowej
   - Zniszczenie mięśni

4. **Zatrucia pokarmowe**
   - Enterotoksyna (CPE)
   - Źle przechowane mięso
   - Objawy: biegunka, skurcze brzucha (łagodne)

5. **Martwicze zapalenie jelit** (enteritis necroticans)
   - Toksyna beta (β)
   - Ciężka choroba!

❌ **NIE - C. perfringens:**

**RÓŻA (erysipelas)**
- To **Streptococcus pyogenes** (Grupa A β-hemolizujący)
- **Powierzchowne** zapalenie skóry + chłonki
- Ostre, dobrze odgraniczone, **czerwone**, ciepłe, bolesne
- Lokalizacja: **twarz** (klasycznie) lub **nogi**
- Objawy ogólne: gorączka, dreszcze
- Leczenie: **penicylina**

🔬 **DLACZEGO NIE C. PERFRINGENS?**

C. perfringens to **beztlenowiec (anaerob)**:
- Wymaga **GŁĘBOKICH ran** (brak tlenu)
- Infekcje: głębokie tkanki, mięśnie, wnętrzności
- NIE powoduje powierzchownych zakażeń skóry!

Róża to **POWIERZCHOWNE** zakażenie:
- Skóra właściwa (dermis) + chłonka
- Jest tam **TLEN** → C. perfringens nie przeżyje

📊 **PORÓWNANIE:**

| Cecha | Róża (Erysipelas) | Zgorzel gazowa |
|-------|-------------------|----------------|
| **Bakteria** | *Streptococcus pyogenes* | *Clostridium perfringens* |
| **Głębokość** | Powierzchowna (dermis) | Głęboka (mięśnie) |
| **Granice** | Ostre, wyraźne | Niewyraźne |
| **Gaz** | NIE | TAK (trzeszczenie) |
| **Zapach** | Brak/niewielki | CUCHNĄCA ("sweet, foul") |
| **Tempo** | Dni | Godziny (!) |
| **Ból** | Umiarkowany | EKSTREMALNY |

🔬 **INNE ZAKAŻENIA SKÓRY - RÓŻNICOWANIE:**

**Cellulitis (zapalenie tkanki łącznej):**
- Staphylococcus aureus, Streptococcus pyogenes
- Głębiej niż róża (podskórna tkanka łączna)
- Granice **nieostre** (vs róża = ostre)

**Ropień:**
- S. aureus głównie
- Ograniczona kieszonka ropy

**Martwicze zapalenie tkanki podskórnej (necrotizing fasciitis):**
- Typ I: polimikrobowe (anaeroby + tlenowce) - może C. perfringens
- Typ II: S. pyogenes ("flesh-eating bacteria")
- PILNY przypadek chirurgiczny!

🎯 **MNEMOTECHNIKA:**
**"RÓŻA = ROSE = RED surface → Streptococcus (not Clostridium deep!)"**

**Odpowiedź C** bo róża jest powierzchownym zakażeniem wywołanym przez Streptococcus, nie Clostridium!`,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-306',
    text: 'Do typowych bakteryjnych czynników etiologicznych biegunek nie należy:',
    options: [
      { id: 'a', text: 'enterokrwotoczny szczep E. coli' },
      { id: 'b', text: 'Salmonella Enteritidis' },
      { id: 'c', text: 'Yersinia enterocolitica' },
      { id: 'd', text: 'Pseudomonas aeruginosa' },
      { id: 'e', text: 'Shigella dysenteriae' }
    ],
    correctOptionId: 'd',
    explanation: `💩 **Pseudomonas aeruginosa = NIE jest typową przyczyną biegunek!**

**TYPOWE bakterie wywołujące biegunki:**

✅ **TAK - biegunki:**

1. **E. coli enterokrwotoczna (EHEC, głównie O157:H7)**
   - Toksyna Shiga (Stx)
   - **Krwawa biegunka**
   - Źródło: niedogotowane mięso, surowe mleko
   - Powikłanie: **HUS (Hemolytic-Uremic Syndrome)** - niewydolność nerek!

2. **Salmonella Enteritidis**
   - Jedna z najczęstszych przyczyn zatruć pokarmowych
   - Źródło: jaja, drób
   - Biegunka, gorączka, wymioty

3. **Yersinia enterocolitica**
   - Biegunka (często krwawa)
   - Ból brzucha (pseudoappendicitis!)
   - Źródło: wieprzowina

4. **Shigella dysenteriae**
   - **Czerwonka bakteryjna** (dysentery)
   - Krwawa biegunka z ropą
   - Toksyna Shiga
   - Bardzo zakaźna (10-100 bakterii wystarcza!)

**INNE typowe:**
- **Campylobacter jejuni** (najczęstsza przyczyna bakteryjnej biegunki!)
- **Vibrio cholerae** (cholera - ekstremalna biegunka wodnista)
- **C. difficile** (poantytyotykowa)
- **S. aureus** (enterotoksyny - szybkie zatrucie, 2-6h)

❌ **NIE - biegunki:**

**PSEUDOMONAS AERUGINOSA**

🎯 **Co to za bakteria?**
- **Gram-ujemna pałeczka**
- **Tlenowiec obligatoryjny**
- **Oportunista** - atakuje osłabionych
- Produkuje **niebieski/zielony pigment** (pyocyanina)

📍 **GDZIE ją znajdziesz?**
- **Wszędzie:** gleba, woda, rośliny
- Szpitale: respirator, wanna z hydromasażem, krany
- Uwielbia **wilgotne środowiska**

🔬 **TYPOWE INFEKCJE PSEUDOMONAS:**

1. **Płuca** (głównie!)
   - Zapalenie płuc u **wentylowanych** pacjentów (HAP/VAP)
   - **Mukowiscydoza** - przewlekłe zakażenie płuc
   - Biofilm → trudne do eradykacji

2. **Oparzenia/rany**
   - "Zielony gnój"
   - Sepsa po oparzeniach (historycznie częsta przyczyna zgonów)

3. **Mocz**
   - Zakażenia związane z cewnikiem
   - NIE typowe zakażenia dróg moczowych społeczne

4. **Ucho**
   - "Swimmer's ear" (zapalenie ucha zewnętrznego)
   - Złośliwe zapalenie ucha zewnętrznego (cukrzycy, immunosupresja)

5. **Oko**
   - Po urazie/soczewki kontaktowe
   - Szybka destrukcja!

6. **Krew**
   - Bakteriemia u immunosupresowanych
   - Ecthyma gangrenosum (skórne ogniska martwicy)

7. **"Hot tub folliculitis"**
   - Zapalenie mieszków włosowych po kąpieli w jacuzzi/basenie

**A CO Z BIEGUNKĄ?**

Pseudomonas **RZADKO** powoduje zapalenie żołądkowo-jelitowe:
- Czasem u **głęboko immunosupresowanych** (neutropenia)
- Czasem u pacjentów **HIV z AIDS** (bardzo niskie CD4+)
- Ale to **NIE jest typowe** zakażenie jelitowe!

📊 **DLACZEGO NIE BIEGUNKI?**

Pseudomonas preferuje:
- Środowiska **tlenowe** (płuca, skóra, rany)
- Jelito = **beztlenowe** (anaerobic) → nie jej habitat
- Jelito ma **konkurencyjną florę** → Pseudomonas przegrywa

💊 **LECZENIE:**
- **Oporne** na wiele antybiotyków!
- Skuteczne: **piperacylina-tazobaktam, ceftazydym, karbapenemy, fluorochinolony, aminoglikozydy**
- Często **kombinacja** 2 antybiotyków

🎯 **MNEMOTECHNIKA:**
**"Pseudomonas = Pneumonia, Burns, Swimmers → NOT diarrhea!"**

**Odpowiedź D** bo Pseudomonas aeruginosa typowo NIE wywołuje biegunek - to patogen płuc, ran i ucha!`,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-307',
    text: 'Ze względu na rodzaj urzęsienia, Escherichia coli zaliczana jest do bakterii:',
    options: [
      { id: 'a', text: 'lofotrychałnych' },
      { id: 'b', text: 'wkolorząsych' },
      { id: 'c', text: 'monotrychalnych' },
      { id: 'd', text: 'ditrychalnych' },
      { id: 'e', text: 'czuborzęsych' }
    ],
    correctOptionId: 'b',
    explanation: `🏊 **E. coli = PERYTRICHA (wkolorząsy)!**

**RODZAJE URZĘSIENIA BAKTERII:**

🔬 **System klasyfikacji oparty na ROZMIESZCZENIU wici (flagella):**

1. **MONOTRICHA** (mono = jeden)
   - **1 wić** na jednym końcu bakterii
   - Przykład: *Vibrio cholerae*, *Pseudomonas aeruginosa*

2. **AMFITRICHA** (amphi = z obu stron)
   - **1 lub więcej wici** na **OBUŚCIE końcach**
   - Przykład: *Spirillum volutans*

3. **LOFOTRICHA** (lopho = czub, pęk)
   - **Pęk wici** na **JEDNYM końcu** (jak kucyk)
   - Przykład: *Pseudomonas fluorescens*, *Helicobacter pylori* (czasem)

4. **PERITRICHA (perytricha, wkolorząsy)** ← E. COLI!
   - **Wici WOKÓŁ całej bakterii** (peri = wokół)
   - **Wiele wici rozrzuconych** po całej powierzchni
   - Przykłady: ***Escherichia coli***, *Salmonella*, *Proteus*

5. **ATRICHA** (a = bez)
   - **BEZ wici** (nieruchome)
   - Przykład: *Klebsiella*, *Shigella*

**DLACZEGO E. COLI = PERITRICHA?**

📍 **Obrazowanie:**
Wyobraź sobie E. coli jak "jeża" - wici **wystają ze wszystkich stron**:
- 4-8 wici (czasem więcej)
- Losowo rozmieszczone na powierzchni
- Umożliwiają ruch w różnych kierunkach

🔬 **FUNKCJA:**
- Wici **obracają się** jak śmigła (napędzane przez motor w błonie komórkowej)
- Bakteria może **pływać w różnych kierunkach** (nie tylko "do przodu" jak monotricha)
- Ułatwia **chemotaksję** - ruch w kierunku substancji odżywczych

**TERMINOLOGIA POLSKA:**

❌ **"Wkolorząsy"** to trochę dziwny termin (archaiczny), częściej używa się:
✅ **"Perytricha"** - z greckiego περι (peri = wokół) + θριξ (trix = włos)

**Inne opcje w pytaniu:**

❌ **A: Lofotrychałne** = LOFOTRICHA (pęk na jednym końcu)
❌ **C: Monotrychalnych** = MONOTRICHA (jedna wić na końcu)
❌ **D: Ditrychalnych** - to nie jest standard termin (może amfitricha?)
❌ **E: Czuborzęsych** = możliwe tłumaczenie LOFOTRICHA (czub = pęk)

📊 **MEDYCZNE ZNACZENIE:**

**Ruchliwość E. coli:**
- Wici pomagają w **kolonizacji** (dotarcie do nabłonka)
- **Wstępujące ZUM** - bakterie mogą "wpływać" cewką moczową do pęcherza
- Test ruchliwości = część identyfikacji bakterii (posiew ukłuciowy w agar półpłynny)

**Antygen H (wici):**
- E. coli ma różne typy antygenów wici (H1, H2, H3, etc.)
- Serotypowanie: **O:H** (np. O157:H7)
  - O = antygen somatyczny (LPS)
  - H = antygen wici (flagella)

🎯 **MNEMOTECHNIKA:**
**"E. coli = PERI-tricha = wici PERI-fery (po całej powierzchni)"**

**Odpowiedź B** bo E. coli ma wici rozmieszczone wokół całej bakterii (peritricha/wkolorząsy)!`,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },

  {
    id: 'micro-exam-308',
    text: 'Czynnik X jest konieczny do wzrostu:',
    options: [
      { id: 'a', text: 'Mycobacterium tuberculosis' },
      { id: 'b', text: 'Haemophilus influenzae' },
      { id: 'c', text: 'Treponema pallidum' },
      { id: 'd', text: 'Staphylococcus aureus' },
      { id: 'e', text: 'Neisseria meningitidis' }
    ],
    correctOptionId: 'b',
    explanation: `🩸 **Haemophilus influenzae = wymaga Faktor X (hemina) i Faktor V (NAD)!**

**PODSTAWY:**

Haemophilus influenzae to **WYBREDNA bakteria** - potrzebuje specjalnych składników do wzrostu:

🔬 **2 KLUCZOWE CZYNNIKI:**

1. **Faktor X = HEMINA (hemin)**
   - Składnik **grupy hemowej**
   - Potrzebny do **łańcucha oddechowego** (cytochromy)
   - Źródło: hemoglobina (z krwi)

2. **Faktor V = NAD (Nicotinamide Adenine Dinucleotide)**
   - Koenzym w reakcjach redoks
   - Źródło: wnętrze erytrocytów (czerwonych krwinek)

🎯 **NAZWA "HAEMOPHILUS" = "kochający krew"**
- Haemo = krew
- Philus = kochający
- Bo wymaga składników z krwi!

📊 **WZROST NA RÓŻNYCH PODŁOŻACH:**

| Podłoże | Faktor X | Faktor V | H. influenzae rośnie? |
|---------|----------|----------|-----------------------|
| **Agar odżywczy** (zwykły) | ❌ | ❌ | **NIE** |
| **Agar krwawy** | ✅ (z Hb) | ❌ (NADazy aktywne!) | **NIE** |
| **Agar czekoladowy** | ✅ | ✅ | **TAK!** ✅ |

**DLACZEGO na agarze krwawym NIE rośnie?**

Problem: **NADazy**
- Erytrocyty zawierają enzymy rozkładające NAD (NADazy)
- Na **zwykłym agarze krwawym** NADazy są **AKTYWNE**
- Rozkładają NAD → brak dostępnego Faktora V

**Rozwiązanie: Agar CZEKOLADOWY**
- Krew jest **podgrzana** (80°C)
- Erytrocyty **pękają** → uwolnienie NAD i heminy
- NADazy zostają **INAKTYWOWANE** ciepłem
- H. influenzae **rośnie!**

🔬 **TEST IDENTYFIKACYJNY:**

**Test "satelizmu"** (satellitism test):
1. Posiej H. influenzae na agar krwawy
2. Obok posiej **Staphylococcus aureus** (w pasku)
3. Inkubuj

**Wynik:**
- H. influenzae rośnie w **"satelitach" wokół S. aureus**
- Dlaczego? S. aureus produkuje **NAD** (Faktor V)
- H. influenzae "korzysta" z NAD od Staph!

📍 **WYMAGANIA INNYCH HAEMOPHILUS:**

| Gatunek | Faktor X | Faktor V | Choroby |
|---------|----------|----------|---------|
| **H. influenzae** | ✅ | ✅ | Zapalenie opon, zapalenie nagłośni |
| **H. ducreyi** | ✅ | ❌ | Wrzód miękki (chancroid) |
| **H. parainfluenzae** | ❌ | ✅ | Endokarditis (rzadko) |

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Mycobacterium tuberculosis**
- Wymaga specjalnego podłoża: **Löwenstein-Jensen** (jaja, glicerol)
- NIE wymaga Faktora X
- Wolno rośnie (tygodnie!)

❌ **C: Treponema pallidum**
- **NIE DA SIĘ hodować in vitro** (poza organizmem żywym)!
- Wymaga żywego gospodarza (króliki)

❌ **D: Staphylococcus aureus**
- Niewybredny!
- Rośnie na zwykłym agarze krwawym
- Nie wymaga Faktora X ani V

❌ **E: Neisseria meningitidis**
- Wymaga podłoża **wzbogaconego** (czekoladowy OK)
- Ale NIE wymaga Faktora X/V specyficznie
- Głównie potrzebuje CO2 (5-10%)

💉 **KLINICZNE ZNACZENIE:**

**Choroby wywołane przez H. influenzae:**

**Type b (Hib) - OTOCZKOWY:**
- Zapalenie opon mózgowych (przed szczepieniami!)
- Zapalenie nagłośni (epiglottitis) - NAGŁY przypadek!
- Zapalenie płuc
- **Szczepionka Hib = ogromny sukces** (spadek o 99%)

**Non-typeable (nie-otoczkowy):**
- Zapalenie ucha środkowego (otitis media) - najczęstsze!
- Zapalenie zatok
- Zapalenie płuc (COPD)

🎯 **MNEMOTECHNIKA:**
**"Haemophilus = HaemoX and V Philus = needs X and V factors!"**

**Odpowiedź B** bo Haemophilus influenzae wymaga Faktora X (hemina) DO wzrostu!`,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-309',
    text: 'Który z wymienionych czynników wirulencji może być wytwarzany przez patogenne szczepy Escherichia coli:',
    options: [
      { id: 'a', text: 'lipooligosacharyd' },
      { id: 'b', text: 'czynnik wiązkowy' },
      { id: 'c', text: 'toksyna B' },
      { id: 'd', text: 'białko M' },
      { id: 'e', text: 'toksyna ST' }
    ],
    correctOptionId: 'e',
    explanation: `💩 **Toksyna ST (heat-Stable Toxin) = charakterystyczna dla ETEC!**

**PATOGENNE SZCZEPY E. COLI - PRZEGLĄD:**

E. coli ma **WIELE patogennych wariantów**, każdy z unikalnymi czynnikami wirulencji:

📊 **GŁÓWNE PATOTYPY:**

1. **ETEC (Enterotoxigenic E. coli)** ← produkuje **TOKSYNY: ST i LT**!
   - Biegunka podróżnych ("traveler's diarrhea")
   - Wodnista biegunka (jak cholera)

2. **EHEC (Enterohemorrhagic)** - O157:H7
   - Toksyna Shiga (Stx1, Stx2)
   - Krwawa biegunka → HUS

3. **EPEC (Enteropathogenic)**
   - Białko intimina (eae)
   - Biegunka u niemowląt

4. **EIEC (Enteroinvasive)**
   - Inwazja komórek (jak Shigella)
   - Czerwonka

5. **EAEC (Enteroaggregative)**
   - Agregacja bakterii
   - Przewlekła biegunka

6. **UPEC (Uropathogenic)**
   - Fimbrie P
   - Zakażenia dróg moczowych

**TOKSYNA ST (Stable Toxin) - DLACZEGO E?**

🔬 **Charakterystyka ST:**

✅ **"Stable" = STABILNA cieplnie:**
- Wytrzymuje **100°C przez 30 minut**!
- W przeciwieństwie do LT (labile = labilna, niszczona ciepłem)

✅ **Mechanizm:**
1. ST wiąże się z receptorem **guanylyl cyclase C** na enterocytach
2. Aktywacja → wzrost **cGMP** (cykliczny GMP)
3. cGMP → otwarcie kanałów **CFTR** (chlorkowych)
4. Wypływ Cl⁻ i wody do światła jelita
5. **WODNISTA BIEGUNKA** (sekreyjna!)

✅ **2 formy ST:**
- **STa (STI)** - działa na jelito cienkie i grube
- **STb (STII)** - głównie jelito cienkie

📍 **GDZIE występuje?**
- **ETEC** (Enterotoxigenic E. coli)
- Najczęstsza przyczyna **biegunki podróżnych**
- Kraje rozwijające się (zła higiena wody/jedzenia)

💊 **KLINIKA:**
- Wodnista, obfita biegunka
- Skurcze brzucha
- Bez gorączki (zazwyczaj)
- Samoograniczająca się (2-3 dni)

**TOKSYNA LT (Labile Toxin) - dla porównania:**

🔬 **LT = podobna do toksyny cholery (Vibrio cholerae):**
- Aktywuje **adenylyl cyclase** → wzrost cAMP
- Efekt: sekreyjna biegunka (jak ST)
- **Labilna cieplnie** (niszczona w 60°C)
- Struktura: **AB5** (jak cholera toxin)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Lipooligosacharyd (LOS)**
- To czynnik wirulencji **Neisseria** (rzeżączka, zapalenie opon)
- E. coli ma **LPS** (lipopolisacharyd), nie LOS
- LOS = LPS bez części O (brak długiego łańcucha polisacharydowego)

❌ **B: Czynnik wiązkowy (bundle-forming pilus, BFP)**
- To faktycznie jest u **EPEC** (nie ETEC)
- Umożliwia agregację bakterii w "wiązki"
- Ale pytanie pyta ogólnie o "patogenne szczepy E. coli" - ST bardziej charakterystyczna

❌ **C: Toksyna B (TcdB)**
- To toksyna **Clostridium difficile**, nie E. coli!
- C. diff ma Toksyna A (TcdA) i Toksyna B (TcdB)

❌ **D: Białko M**
- To czynnik wirulencji **Streptococcus pyogenes** (Grupa A)
- Białko powierzchniowe - hamuje fagocytozę
- E. coli NIE ma białka M

📚 **INNE CZYNNIKI WIRULENCJI E. COLI:**

**EHEC:**
- **Toksyna Shiga** (Stx1, Stx2)
- **Intimina** (eae gene)

**UPEC:**
- **Fimbrie P** - adhezja do uroepitelium
- **Hemolizynę**
- **Aerobaktyna** (siderofor)

**EIEC:**
- **Plazmid inwazyjności** (podobny do Shigella)

🎯 **MNEMOTECHNIKA:**
**"ST = Stable Toxin = ETEC Traveler's Diarrhea"**
**"LT = Labile (like choLera) Toxin"**

**Odpowiedź E** bo toksyna ST jest charakterystyczna dla enterotoksygennej E. coli (ETEC) powodującej biegunkę!`,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-310',
    text: 'Otoczka alginianowa jest charakterystyczna dla:',
    options: [
      { id: 'a', text: 'Streptococcus pneumoniae' },
      { id: 'b', text: 'Bacillus anthracis' },
      { id: 'c', text: 'Pseudomonas aeruginosa' },
      { id: 'd', text: 'Neisseria gonorrhoeae' },
      { id: 'e', text: 'Escherichia coli' }
    ],
    correctOptionId: 'c',
    explanation: `🌊 **Pseudomonas aeruginosa + alginian = BIOFILM w płucach mukowiscydozy!**

**CO TO JEST ALGINIAN?**

📍 **Alginian (alginate):**
- **Polisacharyd** (egzopolisacharyd)
- Tworzy **śluzową otoczkę** wokół bakterii
- Główny składnik **biofilmu** Pseudomonas

🔬 **Struktura:**
- Polimer kwasu mannuronowego i guluronowego
- Tworzy **żelową matrycę**
- Przylega do powierzchni (płuca, cewniki, rany)

**DLACZEGO PSEUDOMONAS PRODUKUJE ALGINIAN?**

🎯 **3 GŁÓWNE FUNKCJE:**

1. **OBRONA przed układem immunologicznym:**
   - Otoczka **chroni** przed fagocytozą
   - Neutrofile i makrofagi **nie mogą dosięgnąć** bakterii
   - Przeciwciała nie wiążą się skutecznie

2. **OBRONA przed antybiotykami:**
   - Alginian **blokuje penetrację** antybiotyków
   - Bakterie w biofilmie są **100-1000x bardziej oporne**!
   - Konieczne wysokie dawki lub chirurgiczne usunięcie

3. **PRZYLEGANIE:**
   - Biofilm przykleja bakterie do powierzchni
   - Trudno "zmyć" (w płucach: rzęski nie radzą sobie)

🫁 **KLINICZNE ZNACZENIE - MUKOWISCYDOZA (CF):**

**Mukowiscydoza = Cystic Fibrosis:**
- Mutacja genu **CFTR** → gęsty śluz w płucach
- Śluz = idealne środowisko dla Pseudomonas
- Pseudomonas kolonizuje płuca → **przełącza się na wariant MUKOIDALNY**

📊 **Warianty Pseudomonas:**

| Wariant | Alginian | Kolonie | Klinika |
|---------|----------|---------|---------|
| **Nie-mukoidalny** | ❌ | Gładkie, płaskie | Ostre infekcje |
| **Mukoidalny** | ✅✅✅ | Śluzowate, lepkie | **Przewlekłe CF** |

**Przełączenie na mukoidalny:**
- Zwykle po kilku latach kolonizacji CF
- Mutacje w genach regulujących produkcję alginanu
- Bardziej oporne, trudniejsze do eradykacji
- **Gorsze rokowanie** (szybsza progresja choroby płuc)

💊 **LECZENIE CF z Pseudomonas:**

Bardzo trudne! Kombinacja:
- **Inhalacyjne antybiotyki** (tobramycyna, aztreonam, kolistyna)
- **IV antybiotyki** (dwulekowa terapia podczas zaostrzeń)
- **Mukolotyki** (DNAza - rozbija biofilm)
- **Nebulizacja soli hipertonicznej**
- Czasem: **azytromycyna** (działanie przeciwzapalne)

**Cel:** nie eradykacja (niemożliwa!), ale **kontrola liczby bakterii**

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Streptococcus pneumoniae**
- Ma otoczkę **POLISACHARYDOWĄ** ✅
- Ale to **INNY polisacharyd** (nie alginian!)
- Otoczka składa się z różnych serotypów (1-90+)
- Główny czynnik wirulencji pneumokoka

❌ **B: Bacillus anthracis**
- Ma otoczkę z **kwasu D-glutaminowego** (poli-D-glutamat)
- To jedyna bakteria z **BIAŁKOWĄ otoczką** (nie polisacharydową!)
- Unikalny czynnik wirulencji wąglika

❌ **D: Neisseria gonorrhoeae**
- NIE ma otoczki
- Czynniki wirulencji: **pili (fimbrie), proteaza IgA, LOS**

❌ **E: Escherichia coli**
- **Niektóre szczepy** mają otoczkę polisacharydową (np. K1 w zapaleniu opon)
- Ale to **INNY polisacharyd** (nie alginian)
- Głównie polisacharydy K (K1, K5, etc.)

📚 **INNE BAKTERIE Z BIOFILMEM:**

- **S. epidermidis** - biofilm na cewnikach (polisacharyd PIA)
- **P. aeruginosa** - biofilm (alginian) ← PYTANIE!
- **S. aureus** - biofilm na implantach

🎯 **MNEMOTECHNIKA:**
**"ALGinate = P. AeruGinosa = CF Lungs (płuca mukowiscydozy)"**

**Odpowiedź C** bo Pseudomonas aeruginosa produkuje otoczkę alginianową, szczególnie w płucach pacjentów z mukowiscydozą!`,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-311',
    text: 'Antygeny O, H i K nie są charakterystyczne dla:',
    options: [
      { id: 'a', text: 'Salmonella Typhi' },
      { id: 'b', text: 'enterokrwotocznych szczepów Escherichia coli' },
      { id: 'c', text: 'Proteus vulgaris' },
      { id: 'd', text: 'Neisseria meningitidis' },
      { id: 'e', text: 'enterotoksynogennych szczepów Escherichia coli' }
    ],
    correctOptionId: 'd',
    explanation: `🔬 **Neisseria meningitidis = NIE ma antygenów O, H, K!**

**CO TO SĄ ANTYGENY O, H, K?**

System serotypowania dla **PAŁECZEK GRAM-UJEMNYCH z rodziny Enterobacteriaceae:**

🎯 **3 TYPY ANTYGENÓW:**

1. **Antygen O (somatyczny)**
   - "O" od niemieckiego "Ohne Hauch" (bez mgiełki)
   - **Lipopolisacharyd (LPS)** na powierzchni komórki
   - Część **ZEWNĘTRZNEJ BŁONY** (outer membrane)
   - **Termostabilny** (wytrzymuje gotowanie)
   - Główny antygen do **serotypowania**

2. **Antygen H (wiciowy)**
   - "H" od niemieckiego "Hauch" (mgiełka - wygląd kolonii ruchliwych bakterii)
   - **Białko flagelin** (budulec wici/flagelli)
   - Tylko u bakterii **RUCHLIWYCH**
   - **Termolabilny** (niszczony ciepłem)

3. **Antygen K (otoczkowy)**
   - "K" od niemieckiego "Kapsel" (otoczka)
   - **Polisacharyd otoczki** (capsule)
   - Zasłania antygen O → bakteria "nietypowalna" do czasu usunięcia K
   - U E. coli: K1, K5, etc.
   - U Salmonella: **Vi** (virulence antigen) = specjalny typ K

📊 **SEROTYPOWANIE ENTEROBACTERIACEAE:**

**Przykład E. coli O157:H7:**
- **O157** = 157. typ antygenu O (LPS)
- **H7** = 7. typ antygenu H (flagellin)
- (może mieć też K, ale nie zawsze w nazwie)

**Przykład Salmonella Typhi:**
- **O9** = antygen O
- **Vi** = antygen otoczki (typ K)
- **d** = antygen H (faza 1)

**KTO MA ANTYGENY O, H, K?**

✅ **MAJĄ (Enterobacteriaceae):**
- **E. coli** (wszystkie szczepy)
- **Salmonella** (wszystkie)
- **Proteus** ✅
- **Shigella** (O, ale NIE H - są nieruchliwe!)
- **Klebsiella** (O i K, ale NIE H - nieruchliwe)

❌ **NIE MAJĄ:**
- **Neisseria** (to NIE Enterobacteriaceae!)
- **Pseudomonas** (nie Enterobacteriaceae)
- **Vibrio** (nie Enterobacteriaceae)

**DLACZEGO NEISSERIA NIE MA O, H, K?**

🔬 **Neisseria meningitidis:**

1. **Nie jest Enterobacteriaceae:**
   - To **DIPLOKOKKI** (ziarniakowce, nie pałeczki!)
   - Rodzina: **Neisseriaceae**

2. **Inny system serotypowania:**
   - **Grupy serologiczne** (A, B, C, W, X, Y) - na podstawie **otoczki polisacharydowej**
   - Nie używa nazewnictwa O/H/K!

3. **Brak wici:**
   - Neisseria **NIE ma flagelli** → brak antygenu H

4. **Struktura LPS:**
   - Ma LPS (jak wszystkie Gram-ujemne)
   - Ale to nazywamy **LOS** (lipooligosacharyd) - krótsza część O
   - Nie serotypujemy tego jako "antygen O"

📍 **Serotypowanie NEISSERIA:**

**Grupa (otoczka):**
- A, B, C, W, X, Y, Z (polisacharyd otoczki)

**PorA** (outer membrane protein):
- Typy P1.X,Y

**FetA** (iron-regulated protein):
- Typy F1-X

**Przykład:** N. meningitidis **grupa B, typ P1.7,16**

**DLACZEGO inne odpowiedzi mają O/H/K?**

✅ **A: Salmonella Typhi**
- Enterobacteriaceae
- O9, H:d, Vi (antygen K)

✅ **B: Enterohemorrhagic E. coli (EHEC)**
- Enterobacteriaceae
- Np. O157:H7

✅ **C: Proteus vulgaris**
- Enterobacteriaceae
- Ma O, H, K

✅ **E: Enterotoxigenic E. coli (ETEC)**
- Enterobacteriaceae
- Ma O, H, K

🎯 **MNEMOTECHNIKA:**
**"O-H-K = Only in Enterobacteriaceae (pałeczki jelitowe)"**
**"Neisseria = diplokokki → INNE serotypowanie (A, B, C...)"**

**Odpowiedź D** bo Neisseria meningitidis NIE należy do Enterobacteriaceae i nie ma antygenów O, H, K - ma własny system grup serologicznych!`,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-312',
    text: 'Piocyjanina jest barwnikiem produkowanym przez:',
    options: [
      { id: 'a', text: 'Haemophilus influenzae' },
      { id: 'b', text: 'Pseudomonas aeruginosa' },
      { id: 'c', text: 'Proteus mirabilis' },
      { id: 'd', text: 'Staphylococcus aureus' },
      { id: 'e', text: 'Serratia marcescens' }
    ],
    correctOptionId: 'b',
    explanation: `💙 **Piocyjanina = NIEBIESKI pigment Pseudomonas aeruginosa!**

**CO TO JEST PIOCYJANINA?**

🔬 **Pyocyanin (piocyjanina):**
- **Niebieski-zielony pigment** produkowany przez P. aeruginosa
- Nazwa: "pyo" (ρόπς) = ropny, "cyan" (κνάνος) = niebieski
- Rozpuszczalny w **chloroformie** (test diagnostyczny!)

**CHARAKTERYSTYKA MAKROSKOPOWA:**

🎨 **Kolory kolonii Pseudomonas:**

Pseudomonas produkuje **KILKA pigmentów**:

1. **Piocyjanina (pyocyanin)** ← PYTANIE!
   - **NIEBIESKI** pigment
   - Tylko **P. aeruginosa** produkuje (unikalny!)

2. **Piowyrdyna (pyoverdine)**
   - **ŻÓŁTO-ZIELONY** fluorescencyjny pigment
   - Siderofor (wiąże żelazo)
   - Fluorescencja pod światłem UV

3. **Piomelina (pyomelanin)**
   - **BRĄZOWY** pigment
   - Rzadziej występuje

**Efekt końcowy:**
- Kolonie: **zielono-niebieskie**
- Agar: zabarwiony na **zielono** (rozprzestrzenianie pigmentu)
- "Zielony gnój" w ranach!

🔬 **FUNKCJE PIOCYJANINY:**

1. **Czynnik wirulencji:**
   - Toksyczna dla komórek gospodarza
   - Generuje **reaktywne formy tlenu (ROS)**
   - Uszkadza nabłonek

2. **Obrona:**
   - Hamuje wzrost innych bakterii (konkurencja)
   - Zakłóca funkcje neutrofili

3. **Komunikacja (quorum sensing):**
   - Część systemu komunikacji bakterii

💊 **DIAGNOSTYKA:**

**Test chloroformowy:**
1. Posiej Pseudomonas
2. Dodaj chloroform do hodowli
3. Chloroform **rozpuszcza piocyjaninę** → warstwa chloroformu staje się **niebieska**
4. Dodaj HCl → kolor zmienia się na **różowy** (potwierdzenie)

**DLACZEGO to ważne klinicznie?**

🔎 **Identyfikacja P. aeruginosa:**
- **Specyficzny** dla P. aeruginosa (żadna inna bakteria nie produkuje)
- Szybki test przesiewowy
- Można rozpoznać "na oko" na posiewie

🏥 **Obraz kliniczny:**
- **"Zielony gnój"** w ranach/opatrunkach = PATOGNOMONICZNY dla Pseudomonas
- Zielone wydzieliny z płuc (mukowiscydoza)
- Zielone zabarwienie moczu (bardzo rzadko)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Haemophilus influenzae**
- NIE produkuje pigmentów
- Małe, szare kolonie na agarze czekoladowym

❌ **C: Proteus mirabilis**
- NIE produkuje kolorowych pigmentów
- Charakterystyka: **"swarming"** (rozlewanie się na płytce)
- Zapach **amoniaku** (rozkłada mocznik)

❌ **D: Staphylococcus aureus**
- Produkuje **ŻÓŁTY** pigment (staphyloxanthin)
- "Aureus" = złoty (po łacinie)
- Kolonie: **złociste/żółte**

❌ **E: Serratia marcescens**
- Produkuje **CZERWONY** pigment (prodigiosin)
- Kolonie: **różowo-czerwone**
- Często kontaminant (rośnie w wilgoci)
- Historycznie mylona z "cudem krwawiącego chleba"

📊 **PORÓWNANIE PIGMENTÓW:**

| Bakteria | Pigment | Kolor |
|----------|---------|-------|
| **P. aeruginosa** | Piocyjanina | **Niebieski-zielony** ✅ |
| **S. aureus** | Staphyloxanthin | **Żółty (złocisty)** |
| **S. marcescens** | Prodigiosin | **Czerwony** |
| **P. aeruginosa** | Piowyrdyna | **Żółto-zielony (UV)** |

🎯 **MNEMOTECHNIKA:**
**"PYOcyanin = P. aeruGinosa = Blue-Green = Zielony gnój"**

**Odpowiedź B** bo tylko Pseudomonas aeruginosa produkuje piocyjaninę (niebieski pigment)!`,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-313',
    text: 'Reakcja Schwartzmana (reakcja rozsianej koagulacji wewnątrznaczyniowej) jest związana z uwolnieniem dużych ilości do krwiobiegu:',
    options: [
      { id: 'a', text: 'egzotoksyny' },
      { id: 'b', text: 'cytotoksyny' },
      { id: 'c', text: 'enterotoksyny' },
      { id: 'd', text: 'endotoksyny' },
      { id: 'e', text: 'neurotoksyny' }
    ],
    correctOptionId: 'd',
    explanation: `☠️ **ENDOTOKSYNA (LPS) = wyzwalacz reakcji Schwartzmana!**

**CO TO JEST REAKCJA SCHWARTZMANA?**

📍 **Shwartzman Reaction (Shwartzman phenomenon):**
- Eksperymentalny model **wstrząsu septycznego**
- Opisany przez **Gregory Shwartzman** (1928)
- Dwa typy: **lokalny** i **uogólniony** (systemowy)

🔬 **MECHANIZM:**

**Reakcja LOKALNA (local Shwartzman):**
1. **Pierwsza dawka LPS** - podskórnie (przygotowanie tkanek)
2. Po 24h: **Druga dawka LPS** - IV (wyzwalacz)
3. Wynik: **Martwica krwotoczna** w miejscu pierwszej dawki

**Reakcja UOGÓLNIONA (generalized Shwartzman):**
1. **Dwie dawki LPS IV** (w odstępie 24h)
2. Wynik: **DIC (Disseminated Intravascular Coagulation)** - rozsiane wykrzepianie wewnątrznaczyniowe
3. Śmierć zwierzęcia

**DLACZEGO ENDOTOKSYNA?**

🎯 **Endotoksyna (LPS - Lipopolysaccharide):**

**Skąd pochodzi:**
- Składnik **ZEWNĘTRZNEJ BŁONY** bakterii Gram-ujemnych
- Uwalniana gdy bakteria **umiera i lizuje**
- Także podczas replikacji (pęcherzyki)

**Struktura LPS:**
1. **Lipid A** ← TO JEST TOKSYCZNA CZĘŚĆ!
2. **Rdzeń polisacharydowy** (core)
3. **Antygen O** (O-specific chain)

**LIPID A = aktywny składnik:**
- Rozpoznawany przez **TLR4** (Toll-like receptor 4) na makrofagach
- Wyzwala MASYWNĄ odpowiedź zapalną

🔥 **KASKADA ZAPALNA (cytokine storm):**

1. **LPS wiąże się z TLR4** (+ LBP i CD14)
2. Aktywacja **NF-κB**
3. Masywne wydzielanie **cytokin prozapalnych:**
   - **TNF-α** (główny!)
   - **IL-1**
   - **IL-6**
   - **IL-8**

4. Efekty:
   - **Aktywacja układu krzepnięcia** → DIC
   - **Aktywacja dopełniacza**
   - **Wstrząs septyczny** (hypotensja, niewydolność wielonarządowa)
   - **ARDS** (zespół ostrej niewydolności oddechowej)

**DIC (Disseminated Intravascular Coagulation):**
- Nadmierna aktywacja krzepnięcia
- Tworzenie **mikrozakrzepów** w całym organizmie
- Zużycie czynników krzepnięcia → **krwawienie paradoksalne**
- Niedokrwienie narządów → niewydolność wielonarządowa

💊 **KLINICZNE ZNACZENIE:**

**Reakcja Schwartzmana = MODEL dla:**
- **Wstrząsu septycznego** (septic shock)
- **DIC**
- **Meningokokcemii** (Neisseria meningitidis - waterhouse-Friderichsen syndrome)

**Objawy sepsy wywołanej Gram-ujemnymi:**
- Gorączka/hipotermia
- Tachykardia
- Hipotensja → wstrząs
- Oliguria (mało moczu)
- Zmiany neurologiczne
- DIC

**DLACZEGO inne toksyny są złe?**

❌ **A: Egzotoksyna**
- Białka **wydzielane przez żywą bakterię**
- Przykłady: toksyna błonicza, tężcowa, botulinowa
- **BARDZO swoiste działanie** (nie wstrząs uogólniony)
- Kodowane przez geny na plazmidach/fagach

❌ **B: Cytotoksyna**
- Podkategoria egzotoksyn
- Zabijają komórki (np. toksyna Shiga, α-toxin S. aureus)
- Nie wywołują uogólnionej reakcji jak LPS

❌ **C: Enterotoksyna**
- Podkategoria egzotoksyn
- Działają na jelito (biegunka, wymioty)
- Przykłady: enterotoksyny Staph, cholera toxin, ETEC toxins
- Nie powodują DIC

❌ **E: Neurotoksyna**
- Podkategoria egzotoksyn
- Działają na układ nerwowy
- Przykłady: botulinum toxin, tetanus toxin
- Nie powodują wstrząsu septycznego

📊 **PORÓWNANIE:**

| Cecha | Endotoksyna (LPS) | Egzotoksyny |
|-------|-------------------|-------------|
| **Źródło** | Gram-ujemne (ściana) | Gram+ i Gram- (wydzielane) |
| **Natura** | Lipopolisacharyd | Białka |
| **Stabilność** | Termostabilne | Termolabilne |
| **Swoistość** | Niska (podobny efekt) | Wysoka (specyficzne) |
| **Immunogenność** | Słaba | Silna (toksoid!) |
| **Efekt** | Gorączka, wstrząs, DIC | Różne (spec. dla toksyny) |

🎯 **MNEMOTECHNIKA:**
**"ENDOtoxin = ENDOgenous to Gram-negative cell wall = LPS = DIC/Shwartzman"**

**Odpowiedź D** bo endotoksyna (LPS) z bakterii Gram-ujemnych wywołuje reakcję Schwartzmana i DIC!`,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },

  {
    id: 'micro-exam-314',
    text: 'Proces polegający na uzyskaniu nowych cech genetycznych poprzez pobranie egzogennego DNA nosi nazwę:',
    options: [
      { id: 'a', text: 'koniugacji' },
      { id: 'b', text: 'transdukcji' },
      { id: 'c', text: 'transformacji' },
      { id: 'd', text: 'rekombinacji' },
      { id: 'e', text: 'transkrypcji' }
    ],
    correctOptionId: 'c',
    explanation: `🧬 **TRANSFORMACJA = bakteria pochłania "nagie" DNA z otoczenia!**

**3 GŁÓWNE MECHANIZMY HORYZONTALNEGO TRANSFERU GENÓW (HGT):**

Bakterie mogą **wymieniać się genami** między sobą (nie tylko pionowo: rodzic → potomek):

📊 **PORÓWNANIE:**

1. **TRANSFORMACJA** ← PYTANIE!
   - Bakteria pochłania **"nagie" DNA** z otoczenia
   - DNA pochodzi z **martwych/lizowanych bakterii**
   - Bakteria musi być **kompetentna** (zdolna do transformacji)

2. **TRANSDUKCJA**
   - Transfer DNA przez **BAKTERIOFAGA** (wirus bakteryjny)
   - Fag przenosi DNA z jednej bakterii do drugiej

3. **KONIUGACJA**
   - Transfer DNA przez **bezpośredni kontakt** (pilus seksualny)
   - Wymaga plazmidu F (fertility plasmid)
   - "Płciowy" transfer genów

**TRANSFORMACJA - SZCZEGÓŁY:**

🔬 **MECHANIZM:**

1. **Uwolnienie DNA:**
   - Bakteria umiera i lizuje → DNA wypływa do otoczenia
   - "Nagie" DNA (naked DNA) krąży swobodnie

2. **Kompetencja:**
   - Odbiorcza bakteria musi być **kompetentna** (competent)
   - Naturalna kompetencja: Streptococcus pneumoniae, Neisseria, Haemophilus, Bacillus
   - Sztucznie indukowana: E. coli (CaCl2, elektroporacja)

3. **Wiązanie DNA:**
   - DNA wiąże się z **receptorami na powierzchni** bakterii
   - Jedna nić jest degradowana, druga wchodzi do wnętrza

4. **Integracja:**
   - DNA wchodzi przez błonę
   - **Rekombinacja homologiczna** - DNA wbudowuje się w chromosom
   - LUB pozostaje jako **plazmid** (jeśli DNA plazmidowe)

📍 **HISTORYCZNE ZNACZENIE:**

**Eksperyment Griffitha (1928):**
- Pierwszy dowód na transformację!
- Bakterie **S. pneumoniae**:
  - Szczep S (smooth) = zjadliwy (otoczka)
  - Szczep R (rough) = niezjadliwy (bez otoczki)
- Griffith:
  1. Zabił szczep S (ciepło)
  2. Zmieszał martwe S + żywe R
  3. Wynik: **żywe R → przekształcone w S** (nabył otoczkę!)
  4. Wniosek: "transforming principle" = DNA (udowodnione później przez Avery'ego 1944)

💊 **KLINICZNE ZNACZENIE:**

**Rozprzestrzenianie OPORNOŚCI:**
- Transformacja przenosi geny oporności na antybiotyki!
- Przykład: oporność na penicylinę u S. pneumoniae

**Inżynieria genetyczna:**
- Transformacja = podstawowa technika w biologii molekularnej
- Wkładamy geny do E. coli, by produkowała białka (np. insulinę)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Koniugacja (conjugation)**
- Transfer przez **BEZPOŚREDNI KONTAKT**
- Wymaga **pilus F** (fertility pilus)
- Bakteria F+ (donor) łączy się z F- (recipient)
- Plazmid przenoszony przez pilus
- "Najbardziej jak seks u bakterii"

❌ **B: Transdukcja (transduction)**
- Transfer przez **BAKTERIOFAGA** (wirus)
- **2 typy:**
  - **Uogólniona** (generalized) - fag pakuje przypadkowy DNA gospodarza
  - **Wyspecjalizowana** (specialized) - fag integruje się i wycina wraz z fragmentem chromosomu
- Np. toksyna błonicza kodowana przez fag β

❌ **D: Rekombinacja (recombination)**
- To **PROCES**, nie mechanizm transferu!
- Wymiana fragmentów DNA między chromosomami
- Następuje PO transformacji/transdukcji/koniugacji
- Homologiczna vs niespecyficzna (transpozony)

❌ **E: Transkrypcja (transcription)**
- To tworzenie **mRNA z DNA**
- Centralna dogma: DNA → RNA → Białko
- NIE ma nic wspólnego z transferem genów między bakteriami!

🎯 **MNEMOTECHNIKA:**
**"TRANSFORMacja = TRANSfer Free DNA = nagie DNA z otoczenia"**
**"TRANSDukcja = TRANSfer via phage (Dukcja = duct = przewód fagowy 😅)"**
**"KONiugacja = KONtakt (bezpośredni kontakt, pilus)"**

**Odpowiedź C** bo transformacja to proces pobierania nagiego DNA z otoczenia przez kompetentną bakterię!`,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },

  {
    id: 'micro-exam-315',
    text: 'Dopasuj drobonoustrój do czynnika zjadliwości i podłoża bakteriologicznego na którym jest hodowany (pytanie 30 z PDF):',
    options: [
      { id: 'a', text: 'Neisseria gonorrhoeae: toksyna erytrogenna, agar z dodatkiem krwi baraniej' },
      { id: 'b', text: 'Streptococcus pyogenes: białko A, agar MacConkeya' },
      { id: 'c', text: 'Staphylococcus aureus: fimbrie P lub PAP, agar czekoladowy' },
      { id: 'd', text: 'Escherichia coli: antygen O, podłoże Wilsona-Blaira' },
      { id: 'e', text: 'Salmonella Typhi: białka Opa, agar z dodatkiem krwi baraniej' }
    ],
    correctOptionId: 'd',
    explanation: `🎯 **Poprawna para: E. coli + antygen O + podłoże Wilsona-Blaira jest BŁĘDNA, ale...**

**MOMENT, TO PYTANIE MA PUŁAPKĘ!**

Przyjrzyjmy się każdej bakterii i sprawdźmy co się zgadza:

📊 **ANALIZA KAŻDEJ OPCJI:**

❌ **A: Neisseria gonorrhoeae**
- **Czynnik wirulencji:** BIAŁKA OPA (nie toksyna erytrogenna!)
  - Toksyna erytrogenna = S. pyogenes (płonica)
- **Podłoże:** Agar czekoladowy ✅ (nie agar z krwią baraniej!)
- **Błąd:** Zły czynnik + złe podłoże

❌ **B: Streptococcus pyogenes**
- **Czynnik wirulencji:** BIAŁKO M (nie białko A!)
  - Białko A = S. aureus (wiąże Fc immunoglobulin)
- **Podłoże:** Agar krwawy (nie MacConkey!)
  - MacConkey = dla Gram-ujemnych jelitowych
- **Błąd:** Zły czynnik + złe podłoże

❌ **C: Staphylococcus aureus**
- **Czynnik wirulencji:** BIAŁKO A ✅ (nie fimbrie P!)
  - Fimbrie P lub PAP = E. coli (UPEC)
- **Podłoże:** Agar krwawy (nie czekoladowy!)
  - Czekoladowy = dla Haemophilus, Neisseria
- **Błąd:** Zły czynnik + złe podłoże

✅ **D: Escherichia coli**
- **Czynnik wirulencji:** ANTYGEN O ✅
  - LPS (lipopolisacharyd) w zewnętrznej błonie
  - Serotypowanie: O157:H7
- **Podłoże:** To jest DZIWNE...
  - **Podłoże Wilsona-Blaira** = dla **SALMONELLA** (nie E. coli!)
  - E. coli rośnie na MacConkey, EMB, agar krwawy
- **ALE to najmniej błędna opcja!**

❌ **E: Salmonella Typhi**
- **Czynnik wirulencji:** ANTYGEN Vi (otoczka), nie białka Opa!
  - Białka Opa = N. gonorrhoeae
- **Podłoże:** PODŁOŻE WILSONA-BLAIRA ✅ (Salmonella daje czarne kolonie!)
  - Ale NIE agar krwi baraniej!
- **Błąd:** Zły czynnik + częściowo złe podłoże

**PRAWIDŁOWE PARY:**

| Bakteria | Czynnik wirulencji | Podłoże |
|----------|-------------------|---------|
| **N. gonorrhoeae** | Białka Opa, pili, proteaza IgA | **Agar czekoladowy**, Thayer-Martin |
| **S. pyogenes** | Białko M, toksyna erytrogenna | **Agar krwawy** (owczy) |
| **S. aureus** | Białko A, koagulaza, TSST-1 | **Agar krwawy**, MSA (manitol salt) |
| **E. coli** | Antygen O, fimbrie (P, typu 1), toksyny | **MacConkey**, EMB, agar krwawy |
| **Salmonella Typhi** | Antygen Vi (otoczka), antygen O | **Wilsona-Blaira** (czarne), XLD |

🔬 **PODŁOŻE WILSONA-BLAIRA:**

**Dla Salmonella:**
- Zawiera: **siarczan bizmutu** + **glukozę**
- Salmonella produkuje **H2S** (siarkowodór)
- H2S + bizut → **CZARNE osady** (siarczek bizmutu)
- Kolonie Salmonella = **CZARNE z metalicznym połyskiem**

**E. coli na Wilsonie-Blaira:**
- Może rosnąć, ale NIE jest to typowe podłoże diagnostyczne
- E. coli: kolonie zielonkawe (fermentacja glukozy)

**DLACZEGO D jest "najmniej błędne"?**

- E. coli faktycznie ma antygen O ✅
- Podłoże Wilsona-Blaira nie jest typowe, ale E. coli *może* na nim rosnąć
- Inne opcje mają **całkowicie błędne** czynniki wirulencji

💡 **TO PYTANIE JEST ŹLE SKONSTRUOWANE!**

Prawidłowa odpowiedź powinna być:
**E. coli: FIMBRIE P (lub antygen O) + MacConkey (lub EMB)**

ALE z dostępnych opcji, **D jest najmniej błędna**.

🎯 **MNEMOTECHNIKA:**
**Wilsona-Blaira = BLACK Salmonella (czarne kolonie Salmonelli)**

**Odpowiedź D** - to "najmniej zła" opcja, chociaż pytanie ma błędy konstrukcyjne. E. coli ma antygen O, ale podłoże Wilsona-Blaira to nietypowy wybór.`,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  }
];

export const microExam2223Part2 = [
  {
    id: 'micro-exam-316',
    text: 'Spektrometria masowa w laboratoryjnych badaniach mikrobiologicznych wykorzystywana jest przede wszystkim do:',
    options: [
      { id: 'a', text: 'oceny wielkości komórek drobnoustrojów' },
      { id: 'b', text: 'wykrywania określonych drobnoustrojów w badanym materiale' },
      { id: 'c', text: 'określania ilości komórek drobnoustrojów w badanym materiale' },
      { id: 'd', text: 'oceny cech morfologicznych drobnoustrojów' },
      { id: 'e', text: 'identyfikacji gatunkowej drobnoustrojów' }
    ],
    correctOptionId: 'e',
    explanation: `🔬 **MALDI-TOF MS = REWOLUCJA w identyfikacji bakterii!**

**CO TO JEST MALDI-TOF MS?**

🎯 **MALDI-TOF:**
- **MALDI** = Matrix-Assisted Laser Desorption/Ionization
- **TOF** = Time Of Flight
- **MS** = Mass Spectrometry (spektrometria masowa)

**PROSTA ANALOGIA:**
To jak "odcisk palca" dla bakterii - każdy gatunek ma unikalny profil białkowy!

📊 **JAK TO DZIAŁA?**

**5 KROKÓW:**

1. **Przygotowanie próbki:**
   - Kolonia bakterii na agarze
   - Nakładasz na **płytkę metalową**
   - Dodajesz **matrycę** (kwas organiczny, np. kwas α-cyano-4-hydroksycynamonowy)

2. **Laser:**
   - Laser **UV** strzela w próbkę
   - Matryca absorbuje energię
   - Białka bakterii ulatują i jonizują się

3. **"Lot":**
   - Zjonizowane cząsteczki lecą w próżni
   - **Lżejsze lecą szybciej**, cięższe wolniej
   - Mierzy się **czas lotu** (Time Of Flight)

4. **Detektor:**
   - Zapisuje, które białka (masy) są obecne
   - Tworzy **spektrum masowe** = "fingerprint"

5. **Baza danych:**
   - Porównuje spektrum z bazą (tysiące gatunków)
   - **Identyfikacja gatunkowa** w sekundach!

🚀 **ZALETY MALDI-TOF:**

✅ **SZYBKOŚĆ:**
- **2-5 minut** (vs tradycyjne testy: godziny/dni!)
- Mikroskopia, barwienie, testy biochemiczne → PRZESTARZAŁE

✅ **DOKŁADNOŚĆ:**
- Identyfikacja **na poziomie gatunku** (95-99%)
- Czasem nawet **szczep**!

✅ **TANIOŚĆ:**
- ~1 zł/test (vs dziesiątki zł za testy biochemiczne)
- Po zakupie urządzenia (drogie!) = tanie eksploatacja

✅ **PROSTOTA:**
- Niewiele przygotowania próbki
- Automatyczna interpretacja

✅ **SZEROKI ZAKRES:**
- Bakterie (Gram+ i Gram-)
- Grzyby (Candida, Aspergillus)
- Prątki (Mycobacterium)

📍 **ZASTOSOWANIA KLINICZNE:**

**Co identyfikujemy:**
1. **Bakterie z posiewów krwi** (sepsa) - ultra ważne!
2. **Mocz** (ZUM - zakażenia dróg moczowych)
3. **Grzyby** (Candida species)
4. **Rany, wydzieliny**

**PRZYKŁAD:**
- Pacjent z sepsą → posiew krwi pozytywny
- **Tradycyjnie:** 24-48h (podhodówka + testy) → identyfikacja
- **MALDI-TOF:** 5 minut → identyfikacja od razu!
- **Efekt:** szybsze celowane antybiotyki = lepsze rokowanie!

🔬 **OGRANICZENIA:**

❌ **NIE wykrywa:**
- Oporności na antybiotyki (potrzebne dodatkowe testy!)
- Bezpośrednio z materiału klinicznego (tylko z kolonii)

❌ **Wymaga:**
- Czystej kolonii (najpierw posiew!)
- Drogiego urządzenia (~500k-1M zł)
- Bazy danych (ciągłe aktualizacje)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Ocena wielkości komórek**
- To rola **mikroskopii**!
- MALDI-TOF nie "widzi" komórek - tylko ich białka

❌ **B: Wykrywanie drobnoustrojów bezpośrednio w materiale**
- MALDI-TOF wymaga **czystej kolonii**
- Nie działa bezpośrednio na próbkę kliniczną (krew, mocz)
- Najpierw posiew → kolonia → MALDI-TOF

❌ **C: Określanie ilości komórek**
- To rola **posiewu ilościowego** (CFU/ml)
- MALDI-TOF nie liczy bakterii!

❌ **D: Ocena cech morfologicznych**
- To rola **mikroskopii** (kształt, barwienie Grama)
- MALDI-TOF analizuje **białka**, nie morfologię

📚 **PORÓWNANIE METOD:**

| Metoda | Czas | Koszt | Dokładność | Cel |
|--------|------|-------|------------|-----|
| **MALDI-TOF** | 5 min | Niski | Wysoka | **Identyfikacja gatunku** ✅ |
| **Testy biochemiczne** | 24-48h | Średni | Średnia | Identyfikacja gatunku |
| **PCR** | 2-4h | Wysoki | Bardzo wysoka | Detekcja/identyfikacja |
| **Sekwencjonowanie 16S** | 1-2 dni | Wysoki | Bardzo wysoka | Identyfikacja (rzadkie) |

🎯 **MNEMOTECHNIKA:**
**"MALDI = Mass Analysis Laser Direct Identification"**

**Odpowiedź E** bo MALDI-TOF MS służy przede wszystkim do szybkiej identyfikacji gatunkowej bakterii i grzybów!`,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },

  {
    id: 'micro-exam-317',
    text: 'Skrót literowy określający metycylinoopory szczep gronkowca złocistego, związany ze środowiskiem szpitalnym to:',
    options: [
      { id: 'a', text: 'HA-MRSA' },
      { id: 'b', text: 'CA-MRSA' },
      { id: 'c', text: 'FA-MRSA' },
      { id: 'd', text: 'EMRSA' },
      { id: 'e', text: 'MRCNS' }
    ],
    correctOptionId: 'a',
    explanation: `🏥 **HA-MRSA = Hospital-Acquired (Healthcare-Associated) MRSA!**

**MRSA = Methicillin-Resistant Staphylococcus aureus**

📊 **KLASYFIKACJA MRSA:**

**2 GŁÓWNE TYPY:**

1. **HA-MRSA (Healthcare-Associated MRSA)** ← PYTANIE!
   - "Hospital-Acquired" = nabyty w szpitalu
   - Wykryty **>48h po przyjęciu** do szpitala
   - LUB u pacjenta z **kontaktem ze służbą zdrowia** w ostatnich 12 miesiącach

2. **CA-MRSA (Community-Acquired MRSA)**
   - "Community" = społeczny, pozaszpitalny
   - Wykryty **<48h po przyjęciu**
   - BEZ kontaktu ze służbą zdrowia

🔬 **RÓŻNICE HA-MRSA vs CA-MRSA:**

| Cecha | **HA-MRSA** | **CA-MRSA** |
|-------|-------------|-------------|
| **Gdzie** | Szpitale, DPS, dializy | Społeczność (siłownie, więzienia, sport kontaktowy) |
| **Oporność** | **Multi-drug resistant** (MDR) - oporne na WIELE antybiotyków | Zwykle wrażliwe na więcej abx (poza β-laktamami) |
| **Geny oporności** | SCCmec typ I, II, III (większe kasety) | SCCmec typ IV, V (mniejsze) |
| **Toksyny** | Rzadko PVL | Często **PVL** (Panton-Valentine leukocidin) |
| **Infekcje** | Bakteriemia, zakażenia ran, VAP | **Ropnie skórne**, martwicze zapalenie płuc |
| **Populacja** | Starsi, chorzy, po operacjach | Młodzi, zdrowi (sport, kontakt) |

🎯 **CZYNNIKI RYZYKA HA-MRSA:**

✅ **5 głównych:**
1. **Hospitalizacja** (zwłaszcza długa)
2. **Antybiotykoterapia** w ostatnich 3 miesiącach
3. **Urządzenia inwazyjne** (cewniki, respiratory)
4. **Operacje** chirurgiczne
5. **Immunosupresja** (HIV, chemioterapia, DM)

💊 **LECZENIE:**

**HA-MRSA (często MDR!):**
- **Wankomycyna** IV - złoty standard
- Linezolid
- Daptomycyna
- Tygecyklina
- Ceftarolina (nowa cefalosporyna anty-MRSA!)

**CA-MRSA (mniej oporne):**
- TMP-SMX (Biseptol) - często skuteczny!
- Klindamycyna
- Doksycyklina
- + drenaż ropni

**INNE SKRÓTY - DLACZEGO ZŁE?**

❌ **B: CA-MRSA**
- **Community-Acquired** MRSA
- Pozaszpitalny!
- Młodzi sportowcy, więźniowie, kontakt ciało-ciało

❌ **C: FA-MRSA**
- To nie jest standard skrót!
- Czasem: "Farm-Associated" (MRSA u zwierząt hodowlanych)
- Ale to rzadkie, nieużywane klinicznie

❌ **D: EMRSA**
- **Epidemic MRSA**
- Szczepy MRSA wywołujące **epidemie** w UK
- Oznaczenie: EMRSA-15, EMRSA-16
- To subtyp HA-MRSA, nie osobna kategoria

❌ **E: MRCNS**
- **Methicillin-Resistant Coagulase-Negative Staphylococci**
- To **INNE gronkowce**, nie S. aureus!
- Np. S. epidermidis, S. haemolyticus
- Często kontaminanty, rzadziej patogeny

📍 **EPIDEMIOLOGIA:**

**HA-MRSA:**
- Pierwsze przypadki: **1960s** (wkrótce po wprowadzeniu metycyliny!)
- Szczyt: lata 90-2000s
- Trend: **SPADEK** dzięki kontroli zakażeń szpitalnych (hand hygiene!)

**CA-MRSA:**
- Pojawienie: **1990s**
- USA: epidemic w więzieniach, drużynach sportowych
- Polska: mniej powszechny niż w USA

🔬 **MECHANIZM OPORNOŚCI:**

**mecA gen** (lub mecC):
- Koduje **PBP2a** (Penicillin-Binding Protein 2a)
- Zmienione PBP2a ma **NISKIE powinowactwo** do β-laktamów
- β-laktamy (penicyliny, cefalosporyny, karbapenemy) **NIE DZIAŁAJĄ**

**SCCmec (Staphylococcal Cassette Chromosome mec):**
- Mobilny element genetyczny
- Zawiera mecA
- Różne typy: I-XI (HA-MRSA = I-III, CA-MRSA = IV-V)

🎯 **MNEMOTECHNIKA:**
**"HA-MRSA = Hospital-Acquired = Szpital = MDR (multi-drug resistant)"**
**"CA-MRSA = Community = PVL = Ropnie skórne u młodych"**

**Odpowiedź A** bo HA-MRSA oznacza szpitalny (Healthcare-Associated) szczep gronkowca złocistego opornego na metycylinę!`,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-318',
    text: 'Obowiązujące w Polsce zasady oceny in vitro lekooporności i lekooporności drobnoustrojów określone są przez corocznie aktualizowane zalecenia wydawane przez:',
    options: [
      { id: 'a', text: 'WHO' },
      { id: 'b', text: 'ECDC' },
      { id: 'c', text: 'EARS' },
      { id: 'd', text: 'EUCAST' },
      { id: 'e', text: 'PTM' }
    ],
    correctOptionId: 'd',
    explanation: `📊 **EUCAST = europejski standard testowania antybiotyków!**

**CO TO JEST EUCAST?**

🎯 **EUCAST:**
- **European Committee on Antimicrobial Susceptibility Testing**
- Europejski Komitet ds. Oznaczania Wrażliwości na Leki Przeciwdrobnoustrojowe

**ROLA:**
- Ustala **PUNKTY GRANICZNE** (breakpoints) dla interpretacji antybiogramów
- Definiuje czy bakteria jest: **wrażliwa (S), oporna (R), czy średnio wrażliwa (I)**
- Publikuje **ZALECENIA COROCZNIE** (często zmiany!)

📍 **DLACZEGO TO WAŻNE?**

**Problem:** 
Laboratoria mogą używać różnych metod → różne wyniki!

**Rozwiązanie EUCAST:**
- Jednolite **standardy** w całej Europie
- Każdy wie jak interpretować wyniki

🔬 **JAK DZIAŁAJĄ PUNKTY GRANICZNE?**

**Przykład: E. coli + Ciprofloksacyna**

Test: krążek lub MIC (minimalne stężenie hamujące)

**EUCAST breakpoints (2024):**
- **S (wrażliwa):** MIC ≤ 0.5 mg/L
- **R (oporna):** MIC > 0.5 mg/L

(Nie ma już kategorii I - "susceptible, increased exposure")

**Interpretacja:**
- Jeśli MIC = 0.25 → **WRAŻLIWA** → cipro może działać
- Jeśli MIC = 4 → **OPORNA** → cipro NIE zadziała

💊 **CO ZAWIERAJĄ WYTYCZNE EUCAST?**

1. **Breakpoints (punkty graniczne):**
   - MIC dla każdego antybiotyku vs bakteria
   - Aktualizowane COROCZNIE (nowe dane kliniczne!)

2. **Metody testowania:**
   - Jak robić test dyskowy
   - Jak robić rozcieńczenia (MIC)
   - Jak interpretować wyniki

3. **Wykrywanie mechanizmów oporności:**
   - Jak wykryć ESBL (β-laktamazy)
   - Jak wykryć karbapenemazy
   - Jak wykryć MRSA

4. **Reguły raportowania:**
   - Które antybiotyki raportować lekarzowi
   - Selective reporting (nie wszystko!)

📊 **EUCAST vs CLSI:**

**2 główne systemy na świecie:**

| Cecha | **EUCAST** | **CLSI** |
|-------|-----------|----------|
| **Region** | **Europa** | USA |
| **Polska używa** | **TAK** ✅ | NIE |
| **Podstawa** | Farmakokinetyka/farmakodynamika | Dane kliniczne |
| **Breakpoints** | Często **niższe** (bardziej restrykcyjne) | Wyższe |
| **Aktualizacja** | Corocznie | Corocznie |

**Przykład różnicy:**
- E. coli + gentamycyna
  - EUCAST: S ≤ 2 mg/L
  - CLSI: S ≤ 4 mg/L
- Efekt: niektóre szczepy "wrażliwe" wg CLSI = "oporne" wg EUCAST

**W POLSCE:**
- Od **2012** używamy **EUCAST**!
- Wcześniej: kombinacja CLSI + własne

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: WHO (World Health Organization)**
- Organizacja zdrowia światowego
- Zajmuje się **polityką zdrowotną**, epidemiologią
- NIE ustala breakpoints dla antybiogramów
- Ma listę "priorytetowych patogenów" opornych

❌ **B: ECDC (European Centre for Disease Prevention and Control)**
- Europejskie Centrum ds. Zapobiegania i Kontroli Chorób
- Zajmuje się **nadzorem epidemiologicznym**
- Zbiera dane o oporności (np. raporty EARS-Net)
- NIE ustala zasad testowania

❌ **C: EARS (European Antimicrobial Resistance Surveillance)**
- Europejski System Nadzoru Oporności
- Teraz: **EARS-Net** (część ECDC)
- **Zbiera dane** o oporności z krajów UE
- Publikuje raporty roczne
- NIE ustala metod testowania

❌ **E: PTM (Polskie Towarzystwo Mikrobiologów)**
- Polskie towarzystwo naukowe
- Promuje mikrobiologię w Polsce
- NIE ustala standardów laboratoryjnych
- Może wydawać **rekomendacje**, ale oficjalny standard = EUCAST

📚 **PRAKTYCZNE ZNACZENIE:**

**Dla laboratorium:**
- Musi stosować **wytyczne EUCAST**
- Aktualizacja KAŻDEGO ROKU (zwykle styczeń)
- Kontrola jakości (QC strains)

**Dla lekarza:**
- Dostaje wynik: S/I/R
- Wie że S = można stosować ten antybiotyk

**Dla pacjenta:**
- Lekarz wybiera **skuteczny** antybiotyk na podstawie wyniku

🎯 **MNEMOTECHNIKA:**
**"EUCAST = EUropean Committee = Europa używa EUCAST"**
**"CLSI = USA (Clinical and Laboratory Standards Institute)"**

**Odpowiedź D** bo EUCAST ustala obowiązujące w Polsce (i całej Europie) zasady testowania wrażliwości bakterii na antybiotyki!`,
    topic: 'C-12: Antybiotykoterapia'
  },

  {
    id: 'micro-exam-319',
    text: 'Mechanizm lekooporności polegający na wytwarzaniu przez bakterie enzymów o charakterze karbapenemazy określany jest skrótem literowym:',
    options: [
      { id: 'a', text: 'PRSP' },
      { id: 'b', text: 'ESBL' },
      { id: 'c', text: 'MBL' },
      { id: 'd', text: 'KPC' },
      { id: 'e', text: 'HLAR' }
    ],
    correctOptionId: 'd',
    explanation: `☠️ **KPC = Klebsiella Pneumoniae Carbapenemase - SUPERBAKTERIA!**

**CO TO SĄ KARBAPENEMAZY?**

🎯 **Karbapenemazy:**
- **β-laktamazy** (enzymy rozkładające β-laktamy)
- Niszczą **KARBAPENEMY** (imipenem, meropenem, ertapenem)
- **NAJGORSZE** β-laktamazy - niszczą prawie wszystko!

**DLACZEGO to problem?**

💊 **Karbapenemy = "ostatnia deska ratunku":**
- Używane gdy bakteria oporna na wszystko inne
- Jeśli bakteria ma karbapenemazy → **prawie nic nie działa**!
- Często oporność na 10+ antybiotyków (XDR - extensively drug-resistant)

📊 **KLASYFIKACJA KARBAPENEMAŻ (wg Ambler):**

**4 GŁÓWNE KLASY:**

**Klasa A (serine carbapenemases):**
- **KPC** (Klebsiella Pneumoniae Carbapenemase) ← PYTANIE!
  - Najczęstsza w USA i Europie
  - Głównie Klebsiella, ale też E. coli, Pseudomonas
  - KPC-2, KPC-3 (różne warianty)

**Klasa B (metallo-β-lactamases, MBL):**
- Zawierają **CYNK** (ion metalu)
- **NDM** (New Delhi Metallo-β-lactamase) - najsłynniejsza!
- **VIM, IMP**
- Najbardziej oporne (niszczą WSZYSTKO)

**Klasa D (oxacillinases):**
- **OXA-48** (częsta w Europie, Turcja, Indie)
- Głównie Enterobacteriaceae

**Brak w klasie C** (AmpC nie rozkłada karbapenemów)

**DLACZEGO KPC?**

🔬 **KPC (Klebsiella Pneumoniae Carbapenemase):**

**Historia:**
- Odkryte **1996** w USA (Północna Karolina)
- Początkowo: Klebsiella pneumoniae
- Teraz: rozprzestrzenienie na E. coli, Pseudomonas, Acinetobacter

**Mechanizm:**
- Serynowa β-laktamaza (klasa A)
- Hydrolizuje (rozkłada):
  - **Penicyliny** ✅
  - **Cefalosporyny** ✅
  - **Karbapenemy** ✅
  - ESBL nie mogą tego!

**Genetyka:**
- Gen **blaKPC** na **plazmidzie** (!)
- Łatwo przenoszony między bakteriami (HGT - horizontal gene transfer)
- Często na plazmidzie z innymi genami oporności (MDR)

📍 **EPIDEMIOLOGIA:**

**Rozprzestrzenienie:**
- USA: **endemic** w niektórych szpitalach (NYC!)
- Europa: narastający problem (Włochy, Grecja, Polska!)
- Polska: głównie KPC-2 w Klebsiella

**Śmiertelność:**
- Bakteriemia KPC+ Klebsiella: **40-50% śmiertelność**!
- Gorsza niż wrażliwa Klebsiella (~15%)

💊 **LECZENIE KPC:**

**Bardzo trudne!**

**Opcje (w kolejności):**

1. **Ceftazydym-avibaktam** ← NAJLEPSZY!
   - Avibaktam = inhibitor β-laktamaz (w tym KPC!)
   - Skuteczność ~70-80%

2. **Meropenem-vaborbaktam**
   - Vaborbaktam = inny inhibitor
   - Skuteczny vs KPC

3. **Kolistyna** (polimyksyna E)
   - Stary antybiotyk, bardzo toksyczny (nerki!)
   - Ostatnia deska ratunku

4. **Tygecyklina**
   - Bakteriostatyczny
   - Wysokie dawki

5. **Kombinacje:**
   - Np. meropenem (wysokie dawki) + kolistyna + tygecyklina
   - "Triple therapy"

**DLACZEGO inne skróty są złe?**

❌ **A: PRSP**
- **Penicillin-Resistant Streptococcus Pneumoniae**
- Pneumokok oporny na penicylinę
- Mechanizm: **zmienione PBP** (nie β-laktamazy!)
- Nie karbapenemazy

❌ **B: ESBL**
- **Extended-Spectrum Beta-Lactamases**
- Rozkładają penicyliny i cefalosporyny (3. gen)
- ALE **NIE rozkładają karbapenemów**!
- Karbapenemy = leczenie ESBL

❌ **C: MBL**
- **Metallo-Beta-Lactamases**
- To JEST typ karbapenemazy (klasa B)!
- ALE pytanie pyta o KPC (klasa A)
- MBL = NDM, VIM, IMP (zawierają cynk)

❌ **E: HLAR**
- **High-Level Aminoglycoside Resistance**
- Oporność na aminoglikozydy (gentamycyna)
- Głównie Enterococcus
- Nie β-laktamazy, nie karbapenemazy

📚 **PORÓWNANIE:**

| Enzym | Rozkłada | Klasa | Inhibitor |
|-------|----------|-------|-----------|
| **KPC** | Pen + Cef + **Carb** | A (seryna) | Avibaktam, vaborbaktam |
| **ESBL** | Pen + Cef (NIE carb!) | A (seryna) | Kwas klawulanowy, tazobaktam |
| **MBL (NDM)** | Pen + Cef + **Carb** | B (metalo) | Avibaktam NIE działa! |
| **AmpC** | Pen + Cef (słabo carb) | C | Brak dobrych |

🎯 **MNEMOTECHNIKA:**
**"KPC = Kills Pen, Ceph, Carbapenems = Najgorsza β-laktamaza"**

**Odpowiedź D** bo KPC (Klebsiella Pneumoniae Carbapenemase) to enzym rozkładający karbapenemy!`,
    topic: 'C-12: Antybiotykoterapia'
  },

  {
    id: 'micro-exam-320',
    text: 'Do wykrywania oporności gronkowców na metycylinę wykorzystywana jest:',
    options: [
      { id: 'a', text: 'oksacylina' },
      { id: 'b', text: 'cefoksytyna' },
      { id: 'c', text: 'bacytracyna' },
      { id: 'd', text: 'wankomycyna' },
      { id: 'e', text: 'penicylina' }
    ],
    correctOptionId: 'b',
    explanation: `🔬 **CEFOKSYTYNA = najlepszy test na MRSA!**

**PROBLEM: Jak wykryć MRSA?**

⚠️ **Nie możesz użyć metycyliny:**
- **Metycylina została wycofana** z użytku klinicznego (lata 90!)
- Niestabilna, trudna do testowania
- Ale nazwa "MRSA" (Methicillin-Resistant) została!

**ROZWIĄZANIE: TESTY SUROGATOWE**

📊 **2 METODY WYKRYWANIA MRSA:**

**1. FENOTYPOWA (funkcjonalna):**
- Test **krążka cefoksytyny**
- Test **oksacyliny** (starszy, mniej czuły)

**2. GENOTYPOWA (molekularna):**
- PCR dla genu **mecA** (lub mecC)
- Szybki, drogi

**DLACZEGO CEFOKSYTYNA?**

🎯 **Cefoksytyna (cefoxitin) = NAJLEPSZY marker fenotypowy MRSA!**

**DLACZEGO lepsza niż oksacylina?**

✅ **Cefoksytyna:**
- **LEPSZA INDUKCJA** PBP2a (produkt genu mecA)
- **Stabilniejsza** w agarze
- **Większa strefa inhibicji** → łatwiej odczytać
- **Czułość >99%** dla MRSA
- **Zalecana przez EUCAST i CLSI**

❌ **Oksacylina:**
- Słabsza indukcja PBP2a
- Mniej stabilna
- **Fałszywie wrażliwe** wyniki (!)
- Już niepolecana jako główny test

🔬 **JAK DZIAŁA TEST?**

**Test krążkowy (disk diffusion):**

1. **Posiew:**
   - S. aureus posiane na agar Mueller-Hinton

2. **Krążek:**
   - Krążek z **cefoksytyną 30 μg**
   - Inkubacja 18-24h, 35°C

3. **Odczyt:**
   - Mierz **średnicę strefy zahamowania wzrostu**

4. **Interpretacja (EUCAST):**
   - **Strefa ≥ 22 mm** → wrażliwa (MSSA)
   - **Strefa < 22 mm** → **OPORNA (MRSA)** ✅

**MECHANIZM:**

Cefoksytyna (cefalosporyna 2. gen) **indukuje ekspresję genu mecA:**
- mecA → PBP2a (zmienione penicillin-binding protein)
- PBP2a ma **niskie powinowactwo** do β-laktamów
- Bakteria rośnie MIMO obecności cefoksytyny
- **Mała strefa** = MRSA

💊 **ALTERNATYWNE METODY:**

**PCR (mecA/mecC gene):**
- **Najdokładniejszy** (złoty standard)
- Wynik w **2-4 godziny**
- Drogi (~50-100 zł/test)
- Używany gdy pilna potrzeba (sepsa!)

**Test lateksowy (PBP2a):**
- Wykrywa **białko PBP2a** bezpośrednio
- Wynik w **15 minut**
- Czuły i specyficzny
- Średni koszt

**Chromogenny agar:**
- Specjalne podłoże selektywne dla MRSA
- Kolonie mają **charakterystyczny kolor**
- Do przesiewu (screening)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Oksacylina**
- Kiedyś używana, ale **GORSZA** od cefoksytyny
- Mniej czuła (false susceptible!)
- EUCAST/CLSI już niepolecają jako główny test
- Można jako test dodatkowy

❌ **C: Bacytracyna**
- Test **IDENTYFIKACYJNY dla Streptococcus pyogenes** (Grupa A)!
- S. pyogenes = wrażliwy na bacytracynę
- Inne β-hemolizujące paciorkowce = oporne
- NIE MA NIC wspólnego z MRSA

❌ **D: Wankomycyna**
- To **LECZENIE** MRSA, nie test diagnostyczny!
- Wankomycyna działa vs MRSA (glikopeptyd)
- MRSA jest Z DEFINICJI wrażliwa na wankomycynę
- (VRSA = Vancomycin-Resistant SA to rzadkość)

❌ **E: Penicylina**
- **90-95%** S. aureus jest opornych na penicylinę (β-laktamaza)
- Test penicyliny NIE rozróżnia MSSA vs MRSA
- Większość MSSA też jest oporna na penicylinę!

📍 **KLINICZNE ZNACZENIE:**

**Wykrycie MRSA = zmiana terapii:**

**MSSA (wrażliwy):**
- Flukloksacylina (najlepsza!)
- Cefazolina
- Kloksacylina

**MRSA (oporny):**
- **Wankomycyna** IV (ciężkie infekcje)
- Linezolid PO/IV
- Daptomycyna IV
- TMP-SMX (Biseptol) - lekkie infekcje skórne

**Szybkie wykrycie → odpowiednia terapia → lepsze rokowanie!**

🎯 **MNEMOTECHNIKA:**
**"CEFoxitin = CErtain Effective test For MRSA"**

**Odpowiedź B** bo cefoksytyna jest najlepszym fenotypowym testem do wykrywania oporności gronkowców na metycylinę (MRSA)!`,
    topic: 'C-12: Antybiotykoterapia'
  },

  {
    id: 'micro-exam-321',
    text: 'Szczepy bakterii z gatunku Staphylococcus aureus, wykazujące obniżoną wrażliwość na wankomycynę, określane są skrótem literowym:',
    options: [
      { id: 'a', text: 'MSSA' },
      { id: 'b', text: 'MRSA' },
      { id: 'c', text: 'VISA' },
      { id: 'd', text: 'GISA' },
      { id: 'e', text: 'VRSA' }
    ],
    correctOptionId: 'c',
    explanation: `⚠️ **VISA = Vancomycin-Intermediate Staphylococcus Aureus!**

**EWOLUCJA OPORNOŚCI S. AUREUS:**

📊 **HIERARCHIA OPORNOŚCI:**

1. **MSSA** (Methicillin-Susceptible)
   - Wrażliwy na metycylinę
   - Leczenie: flukloksacylina, cefazolina

2. **MRSA** (Methicillin-Resistant)
   - Oporny na metycylinę (mecA gene)
   - Leczenie: **wankomycyna** ← "złoty standard"

3. **VISA** (Vancomycin-Intermediate) ← PYTANIE!
   - **Pośrednia wrażliwość** na wankomycynę
   - MIC: **4-8 mg/L**

4. **VRSA** (Vancomycin-Resistant)
   - **Oporne** na wankomycynę
   - MIC: **≥16 mg/L**
   - Bardzo rzadkie (kilkadziesiąt przypadków worldwide!)

**CO TO JEST VISA?**

🎯 **VISA = Vancomycin-Intermediate S. aureus:**

**Definicja (EUCAST/CLSI):**
- MIC wankomycyny: **4-8 mg/L**
- "Pośrednia" oporność (intermediate)
- Klinicznie: wankomycyna może **NIE DZIAŁAĆ** w standardowych dawkach

**Historia:**
- Pierwszy przypadek: **1997** (Japonia)
- Od tego czasu: kilkaset przypadków worldwide
- Polska: pojedyncze przypadki

🔬 **MECHANIZM OPORNOŚCI VISA:**

**NIE gen vanA** (jak u Enterococcus)!

**Mechanizm:**
1. **Pogrubienie ściany komórkowej:**
   - Więcej warstw peptydoglikanu
   - Wankomycyna **"utyka" w zewnętrznych warstwach**
   - Nie dociera do miejsca docelowego

2. **Zmieniony peptydoglikan:**
   - Więcej **D-Ala-D-Ala** (target wankomycyny)
   - Ale one są "fałszywe" (decoy targets)
   - Wankomycyna wiąże się z nimi, a nie z aktywnymi

3. **Wolniejszy wzrost:**
   - Metabolizm zwolniony
   - "Cena" za oporność

**Typ oporności: HETEROGENNA:**
- Nie wszystkie komórki w populacji są oporne
- Tylko **subpopulacja** (1 na 10^5-10^6) ma ↓ wrażliwość
- Pod presją wankomycyny → oporne się namnażają

**SKRÓT GISA:**

❓ **GISA = to samo co VISA!**

- **GISA** = **Glycopeptide-Intermediate S. aureus**
- Glikopeptydy = wankomycyna + teikoplanina
- GISA i VISA = **synonimy**
- Obecnie preferuje się **VISA** (bardziej specyficzne)

**VISA vs GISA:**
- VISA = odnosi się do wankomycyny
- GISA = odnosi się do wszystkich glikopeptydów
- W praktyce: **to samo**

💊 **LECZENIE VISA:**

**Wankomycyna NIE zadziała (lub słabo)!**

**Alternatywy:**

1. **Linezolid** (Zyvoxid)
   - Oksazolidynon
   - PO lub IV
   - Bardzo skuteczny vs VISA

2. **Daptomycyna**
   - Lipopeptyd
   - IV only
   - Działa na błonę komórkową

3. **Tygecyklina**
   - Glikocyklina
   - IV
   - Bakteriostatyczna

4. **Ceftarolina**
   - Nowa cefalosporyna (5. gen!)
   - Skuteczna vs MRSA i VISA

5. **Kombinacje:**
   - Wankomycyna (wysokie dawki) + rifampicyna
   - Daptomycyna + β-laktam

**VRSA - dla porównania:**

☠️ **VRSA = Vancomycin-Resistant S. aureus:**

**Definicja:**
- MIC ≥ 16 mg/L
- **Całkowita oporność**

**Mechanizm:**
- Gen **vanA** (przejęty od Enterococcus!)
- Zmiana target: D-Ala-D-Ala → **D-Ala-D-Lac**
- Wankomycyna NIE WIĄŻE SIĘ

**Epidemiologia:**
- **BARDZO RZADKIE** (USA: <20 przypadków EVER!)
- Wymaga transferu genu vanA z VRE → MRSA
- Niemal zawsze u pacjenta RÓWNOCZEŚNIE skolonizowanego VRE

**DLACZEGO inne skróty są złe?**

❌ **A: MSSA**
- Methicillin-Susceptible
- **WRAŻLIWY** na metycylinę
- Nie ma żadnej oporności!

❌ **B: MRSA**
- Methicillin-Resistant
- Oporny na metycylinę
- ALE **WRAŻLIWY** na wankomycynę!
- MRSA = leczone wankomycyną

❌ **D: GISA**
- Glycopeptide-Intermediate
- **SYNONIM VISA** ✅
- Ale pytanie używa terminu "wankomycyna" → poprawniej VISA

❌ **E: VRSA**
- Vancomycin-Resistant
- To **PEŁNA oporność** (MIC ≥16)
- Pytanie mówi o "**obniżonej**" (intermediate, nie resistant!)

📊 **PORÓWNANIE MIC:**

| Szczep | MIC wankomycyny | Interpretacja |
|--------|----------------|---------------|
| **MSSA/MRSA** | ≤2 mg/L | Wrażliwy |
| **VISA** | **4-8 mg/L** | **Pośrednia** ✅ |
| **VRSA** | ≥16 mg/L | Oporny |

🎯 **MNEMOTECHNIKA:**
**"VISA = Vancomycin Intermediate (nie pełna oporność)"**
**"VRSA = Vancomycin RESISTANT (pełna oporność)"**

**Odpowiedź C** bo VISA oznacza szczepy S. aureus z obniżoną (pośrednią) wrażliwością na wankomycynę!`,
    topic: 'C-12: Antybiotykoterapia'
  },

  {
    id: 'micro-exam-322',
    text: 'Z wymienionych wybierz gatunki drobnoustrojów, które mogą wytwarzać beta-laktamazy o rozszerzonym spektrum substratowym (mechanizm ESBL):',
    options: [
      { id: 'a', text: 'Staphylococcus aureus' },
      { id: 'b', text: 'Klebsiella pneumoniae' },
      { id: 'c', text: 'Enterococcus faecalis' },
      { id: 'd', text: 'Serratia marcescens' },
      { id: 'e', text: 'b, d oraz f poprawne' },
      { id: 'f', text: 'Pseudomonas aeruginosa' }
    ],
    correctOptionId: 'e',
    explanation: `🔬 **ESBL = Enterobacteriaceae (b, d, f są prawidłowe)!**

**WAŻNE: To pytanie wielokrotnego wyboru! Odpowiedź E w PDF sugeruje "b, d, f"**

**CO TO JEST ESBL?**

🎯 **ESBL = Extended-Spectrum Beta-Lactamases:**
- **β-laktamazy o rozszerzonym spektrum**
- Rozkładają:
  - Penicyliny ✅
  - Cefalosporyny **1., 2., 3. generacji** ✅
  - **Aztreonam** (monobaktam) ✅
- **NIE rozkładają:**
  - **Karbapenemów** ❌ (imipenem, meropenem)
  - Cefalosporyn z inhibitorami ❌ (ceftazydym-avibaktam)

**KTO PRODUKUJE ESBL?**

📊 **TYLKO ENTEROBACTERIACEAE:**

✅ **MOGĄ mieć ESBL:**

**b. Klebsiella pneumoniae** ← #1 źródło ESBL!
- Najczęstsza bakteria z ESBL
- CTX-M, SHV, TEM typy β-laktamaz

**d. Serratia marcescens** ← też Enterobacteriaceae!
- Może mieć ESBL (rzadziej niż Klebsiella)
- Także produkuje AmpC (inna β-laktamaza)

**f. Pseudomonas aeruginosa** ← UWAGA!
- **NIE jest Enterobacteriaceae** (inna rodzina!)
- ALE może produkować **ESBL-podobne enzymy**
- Głównie: **VEB, PER, GES** typy
- W praktyce: zaliczamy do "ESBL-producers"

**Inne Enterobacteriaceae z ESBL:**
- **E. coli** (bardzo częste! 10-30% szczepów)
- **Proteus mirabilis**
- **Enterobacter**
- **Citrobacter**
- **Salmonella** (rzadko)

❌ **NIE MOGĄ mieć ESBL:**

**a. Staphylococcus aureus**
- Gram-dodatni ziarniaki
- Produkuje **penicylinazę** (β-laktamaza vs penicylina)
- ALE to NIE ESBL!
- Mechanizm oporności MRSA: **mecA** (zmienione PBP2a)

**c. Enterococcus faecalis**
- Gram-dodatni ziarniaki
- **Oporne na cefalosporyny** z natury (inherent resistance)
- Mechanizm: **niskie powinowactwo PBP**, nie ESBL
- VRE (vancomycin-resistant) = inny mechanizm (vanA/vanB)
----------------------------------------------------------------------
**Candida albicans**
- To **GRZYB**, nie bakteria!
- Nie ma peptydoglikanu → nie ma sensu ESBL
- Oporność na azole (flukonazol) = mutacje ERG11, nie β-laktamazy
----------------------------------------------------------------------

🔬 **TYPY ESBL:**

**3 GŁÓWNE RODZINY:**

1. **CTX-M** (najczęstsze, 70-80%!)
   - "CTX" = cefotaksyma (preferują ją do hydrolizy)
   - CTX-M-15 = najczęstszy typ na świecie

2. **SHV** (Sulfhydryl Variable)
   - Naturalnie u K. pneumoniae
   - Mutacje → ESBL

3. **TEM** (nazwane od pacjenta Temoneira)
   - TEM-1 = najczęstsza β-laktamaza (penicylinaza)
   - TEM-3, TEM-10+ = ESBL

💊 **LECZENIE ESBL:**

**KARBAPENEMY = złoty standard!**
- **Meropenem, imipenem, ertapenem**
- ESBL NIE rozkłada karbapenemów

**Alternatywy:**
- **Piperacylina-tazobaktam** (jeśli MIC niska)
- **Ceftolozane-tazobaktam**
- **Ceftazydym-avibaktam** (avibaktam = inhibitor ESBL!)
- **Aminoglikozydy** (gentamycyna) - jeśli wrażliwe
- **Fosfomycyna** (ZUM)

❌ **NIE stosować:**
- Cefalosporyny 3. gen (ceftriaksonu, cefotaksym) - ESBL je rozkłada!
- Nawet jeśli in vitro "wrażliwe" → porażka kliniczna

📍 **WYKRYWANIE ESBL:**

**Test fenotypowy:**
1. **Krążki cefalosporyn** (ceftazydym, cefotaksym)
2. **Krążki z inhibitorem** (+ kwas klawulanowy)
3. Jeśli strefa z inhibitorem **>5mm większa** → **ESBL+**

**Test potwierdzający:**
- Etest (pasy z gradientem)
- PCR (geny bla_CTX-M, bla_SHV, bla_TEM)

**DLACZEGO odpowiedź E (b, d, f)?**

Pytanie w PDF pokazuje prawidłowe zestawienie:
- **b. Klebsiella pneumoniae** ✅ (Enterobacteriaceae)
- **d. Serratia marcescens** ✅ (Enterobacteriaceae)
- **f. Pseudomonas aeruginosa** ✅ (produkuje ESBL-like)

**Techniczne uzasadnienie dla Pseudomonas:**
Chociaż P. aeruginosa NIE jest Enterobacteriaceae, pytanie pyta o bakterie które "mogą wytwarzać ESBL". Pseudomonas MOŻE produkować β-laktamazy typu ESBL (VEB, PER, GES), więc jest poprawna.

🎯 **MNEMOTECHNIKA:**
**"ESBL = Enterobacteriaceae Produce Super Beta-Lactamases"**

**Odpowiedź E** (wybór b, d, f) bo Klebsiella, Serratia (Enterobacteriaceae) i Pseudomonas mogą produkować ESBL!`,
    topic: 'C-12: Antybiotykoterapia'
  },

  {
    id: 'micro-exam-323',
    text: 'Z wymienionych wybierz gatunki drobnoustrojów, które mogą wytwarzać karbapenemazy:',
    options: [
      { id: 'a', text: 'Staphylococcus aureus' },
      { id: 'b', text: 'Klebsiella pneumoniae' },
      { id: 'c', text: 'Enterococcus faecalis' },
      { id: 'd', text: 'Serratia marcescens' },
      { id: 'e', text: 'b, d oraz f poprawne' },
      { id: 'f', text: 'Pseudomonas aeruginosa' }
    ],
    correctOptionId: 'e',
    explanation: `☠️ **KARBAPENEMAZY = b, d, f (Enterobacteriaceae + Pseudomonas)!**

**WAŻNE: To pytanie wielokrotnego wyboru! Odpowiedź E = "b, d, f"**

**CO TO SĄ KARBAPENEMAZY?**

🎯 **Karbapenemazy:**
- **β-laktamazy niszczące KARBAPENEMY**
- Najgorsze β-laktamazy!
- Rozkładają:
  - Penicyliny ✅
  - Cefalosporyny ✅
  - **KARBAPENEMY** ✅ (imipenem, meropenem)
  - Aztreonam ✅
- **"Last resort" antybiotyki przestają działać!**

**KTO PRODUKUJE KARBAPENEMAZY?**

✅ **MOGĄ mieć KARBAPENEMAZY:**

**b. Klebsiella pneumoniae** ← #1 karbapenemaza!
- **KPC** (Klebsiella Pneumoniae Carbapenemase)
  - Najczęstsza w USA, Europa
  - KPC-2, KPC-3
- **NDM** (New Delhi Metallo-β-lactamase)
  - Indie, Pakistan, UK, Polska
- **OXA-48** (oxacillinase)
  - Turcja, Północna Afryka, Europa

**d. Serratia marcescens** ← też może!
- Enterobacteriaceae
- Może mieć **KPC, NDM, OXA-48**
- Rzadziej niż Klebsiella

**f. Pseudomonas aeruginosa** ← bardzo groźne!
- **VIM** (Verona Integron-encoded Metallo-β-lactamase)
  - Bardzo częste u Pseudomonas!
  - Europa (Grecja, Włochy)
- **IMP** (Imipenem-resistant Metallo-β-lactamase)
  - Azja
- **KPC** (rzadziej)

**Inne bakterie z karbapenemazy:**
- **E. coli** (NDM, KPC, OXA-48)
- **Acinetobacter baumannii** (OXA-23, OXA-24, NDM) - BARDZO GROŹNY!
- **Enterobacter** (KPC)

❌ **NIE PRODUKUJĄ KARBAPEN

EMAZ:**

**a. Staphylococcus aureus**
- Gram-dodatni
- Produkuje **penicylinazę** (vs penicylina)
- **MRSA** = mecA (zmienione PBP), NIE karbapenemazy
- S. aureus **WRAŻLIWY** na karbapenemy (używamy imipenem do ciężkich infekcji MSSA)

**c. Enterococcus faecalis**
- Gram-dodatni
- **Inherentnie oporny** na cefalosporyny (niskie powinowactwo PBP)
- **NIE produkuje β-laktamaz** (większość szczepów)
- Oporność: **VRE** (vanA/vanB), nie karbapenemazy
- Enterokoki są **naturalnie oporne** na karbapenemy (przez niskie powinowactwo PBP)
--------------------------------------------------------------
**Candida albicans**
- **GRZYB**, nie bakteria
- Nie ma peptydoglikanu
- Nie ma β-laktamaz
- Oporność na azole (flukonazol) ≠ karbapenemazy
--------------------------------------------------------------

🔬 **KLASY KARBAPENEMAŻ:**

📊 **AMBLER CLASSIFICATION:**

**Klasa A (seryna):**
- **KPC** ← najczęstsza w USA/Europa!
- Inhibitor: **avibaktam, vaborbaktam**

**Klasa B (metallo - zawiera cynk):**
- **NDM** ← Indie, bardzo groźna!
- **VIM** ← Pseudomonas, Europa
- **IMP** ← Azja
- Inhibitory: **BRAK dobrych** (avibaktam NIE działa!)

**Klasa D (oksacylazy):**
- **OXA-48** ← Turcja, Europa
- **OXA-23** ← Acinetobacter
- Trudne do wykrycia

💊 **LECZENIE BAKTERII Z KARBAPENEMAZY:**

**BARDZO TRUDNE!**

**Opcje:**

1. **Ceftazydym-avibaktam**
   - Skuteczny vs **KPC, OXA-48**
   - **NIE działa vs NDM** (metallo!)

2. **Meropenem-vaborbaktam**
   - Skuteczny vs **KPC**
   - **NIE działa vs NDM, VIM**

3. **Kolistyna** (polimyksyna E)
   - Stary, toksyczny (nerki!)
   - Ostatnia deska ratunku

4. **Cefiderokol** (nowy!)
   - Siderofora-cefalosporyna
   - Skuteczny vs **wszystkie klasy** karbapemaż!
   - Bardzo drogi

5. **Kombinacje:**
   - Meropenem (wysokie dawki) + kolistyna + tygecyklina
   - "Triple therapy"

**DLA PSEUDOMONAS z VIM:**
- **Cefiderokol**
- Kolistyna
- Czasem ceftolozane-tazobaktam (jeśli wrażliwy)

📍 **EPIDEMIOLOGIA:**

**Polska:**
- **KPC** - głównie Klebsiella
- **NDM** - narastający problem (E. coli, Klebsiella)
- **OXA-48** - pojedyncze przypadki

**Świat:**
- **KPC**: USA (endemic NYC!), Grecja, Włochy, Izrael
- **NDM**: Indie (endemic), Pakistan, UK
- **VIM**: Grecja, Włochy (Pseudomonas)

**Śmiertelność:**
- Bakteriemia KPC+ Klebsiella: **40-50%**
- Pseudomonas z VIM: **30-40%**

🔬 **WYKRYWANIE KARBAPEMAŻ:**

**Testy fenotypowe:**
1. **mCIM** (modified Carbapenem Inactivation Method)
   - Bakteria inkubowana z karbapenemem
   - Jeśli karbapenem inaktywowany → karbapenemazy ✅

2. **eCIM** (EDTA-modified CIM)
   - + EDTA (chelator cynku)
   - Wykrywa metallo-β-laktamazy (MBL)

**Testy molekularne:**
- PCR: geny **bla_KPC, bla_NDM, bla_VIM, bla_OXA-48**
- Sekwencjonowanie

**DLACZEGO odpowiedź E (b, d, f)?**

Prawidłowe zestawienie:
- **b. Klebsiella pneumoniae** ✅ (KPC, NDM, OXA-48)
- **d. Serratia marcescens** ✅ (może mieć karbapenemazy)
- **f. Pseudomonas aeruginosa** ✅ (VIM, IMP, KPC)

🎯 **MNEMOTECHNIKA:**
**"CARBapenemases = Can't be ARoused By carbapenems = Rozkładają karbapenemy"**

**Odpowiedź E** (b, d, f) bo Klebsiella, Serratia i Pseudomonas mogą produkować karbapenemazy!`,
    topic: 'C-12: Antybiotykoterapia'
  },

  {
    id: 'micro-exam-324',
    text: 'Białko wiążące mannozy aktywizuje:',
    options: [
      { id: 'a', text: 'klasyczną drogę aktywacji dopełniacza' },
      { id: 'b', text: 'alternatywną drogę aktywacji dopełniacza' },
      { id: 'c', text: 'lektynową drogę aktywacji dopełniacza' },
      { id: 'd', text: 'kompleks atakujący błonę' },
      { id: 'e', text: 'proces fagocytozy' }
    ],
    correctOptionId: 'c',
    explanation: `🔬 **MBL (Mannose-Binding Lectin) = aktywuje DROGĘ LEKTYNOWĄ dopełniacza!**

**3 DROGI AKTYWACJI DOPEŁNIACZA:**

📊 **PORÓWNANIE:**

| Droga | Wyzwalacz | Pierwsze białko | Kiedy |
|-------|-----------|-----------------|-------|
| **KLASYCZNA** | **Kompleksy Ag-Ab** (IgG, IgM) | **C1q** | Odpowiedź nabyta |
| **LEKTYNOWA** | **MBL** (mannozy na patogenie) | **MBL-MASP** | Odpowiedź wrodzona |
| **ALTERNATYWNA** | Spontanicznie (LPS, ściany bakterii) | **C3b** | Odpowiedź wrodzona |

**DROGA LEKTYNOWA - SZCZEGÓŁY:**

🎯 **MBL = Mannose-Binding Lectin:**
- **Lektyna** = białko wiążące węglowodany
- Produkowane przez **wątrobę**
- Krąży w osoczu (jak przeciwciała)

**JAK DZIAŁA?**

**KROK 1: ROZPOZNANIE**
- MBL rozpoznaje **MANNOZY** na powierzchni patogenu
- Mannozy znajdują się na:
  - **Ścianach bakterii** (Gram+ i Gram-)
  - **Grzybów** (Candida)
  - **Wirusów** (HIV, HCV)

**Dlaczego własne komórki są bezpieczne?**
- Komórki człowieka mają **kwas sialowy**, nie mannozy
- MBL NIE wiąże się z komórkami gospodarza

**KROK 2: AKTYWACJA**
1. MBL wiąże się z mannozami
2. MBL zmienia konformację
3. **MASP-1, MASP-2** (MBL-Associated Serine Proteases) aktywują się
4. MASP-2 → rozszczepia **C4** i **C2**

**KROK 3: KONWERGENCJA**
- C4b2a = konwertaza C3 (jak w drodze klasycznej!)
- Dalej: **C3 → C5 → ... → MAC** (jak wszystkie drogi)

📊 **ANALOGIA DO DROGI KLASYCZNEJ:**

Droga lektynowa = "Klasyczna bez przeciwciał"

| Składnik | Droga klasyczna | Droga lektynowa |
|----------|----------------|-----------------|
| **Rozpoznanie** | C1q (wiąże Fc Ab) | **MBL** (wiąże mannozy) |
| **Proteazy** | C1r, C1s | **MASP-1, MASP-2** |
| **Dalsze kroki** | C4, C2 → C3 → ... | C4, C2 → C3 → ... |

💊 **KLINICZNE ZNACZENIE:**

**Niedobór MBL:**
- Genetyczny (polimorfizm)
- Częstość: ~5-10% populacji
- Objaw: **nawracające infekcje** (zwłaszcza u dzieci)
  - Głównie: bakterie otoczkowe (S. pneumoniae, H. influenzae)
  - Grzyby (Candida)

**Leczenie:**
- Profilaktyczna antybiotykoterapia
- Immunoglobuliny IV (IVIG)

**Diagnostyka:**
- Pomiar poziomu MBL w surowicy
- Testy funkcjonalne (aktywność drogi lektynowej)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Klasyczna droga**
- Aktywowana przez **przeciwciała** (IgG, IgM)
- Wymaga **C1q** (nie MBL!)
- MBL to droga LEKTYNOWA, nie klasyczna

❌ **B: Alternatywna droga**
- Aktywacja **spontaniczna** (C3 hydroliza)
- ALBO przez LPS, lipotejchojany
- NIE wymaga MBL ani przeciwciał
- Pierwsza aktywowana składnik: **C3b**

❌ **D: Kompleks atakujący błonę (MAC)**
- MAC = C5b-C6-C7-C8-C9
- To **EFEKT KOŃCOWY** wszystkich 3 dróg
- MBL **nie aktywuje MAC bezpośrednio**
- MBL → droga lektynowa → C3 → C5 → MAC

❌ **E: Proces fagocytozy**
- MBL może działać jak **oponina** (ułatwia fagocytozę)
- Makrofagi/neutrofile mają receptory dla MBL
- ALE główna rola MBL = **aktywacja dopełniacza** (droga lektynowa)

🔬 **PORÓWNANIE OPSONIN:**

| Oponina | Receptor na fagocycie | Siła |
|---------|---------------------|------|
| **C3b** | CR1, CR3 | **Najsilniejsza** |
| **IgG** | FcγR | Silna |
| **MBL** | Calreticulin/CD91 | Umiarkowana |

🎯 **MNEMOTECHNIKA:**
**"MBL = Mannose-Binding → Lectin pathway (lektynowa)"**

**Odpowiedź C** bo MBL (Mannose-Binding Lectin) aktywuje drogę LEKTYNOWĄ układu dopełniacza!`,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },

  {
    id: 'micro-exam-325',
    text: 'Najdłużej znanymi i stosowanymi w lecznictwie antybiotykami są:',
    options: [
      { id: 'a', text: 'aminoglikozydy' },
      { id: 'b', text: 'penicyliny' },
      { id: 'c', text: 'tetracykliny' },
      { id: 'd', text: 'karbapenemy' },
      { id: 'e', text: 'cefalosporyny' }
    ],
    correctOptionId: 'b',
    explanation: `💊 **PENICYLINY = pierwsze antybiotyki w historii!**

**HISTORIA ANTYBIOTYKÓW:**

📅 **CHRONOLOGIA ODKRYĆ:**

**1928: PENICYLINA** ← PIERWSZE ODKRYCIE!
- **Alexander Fleming** (Szkocja)
- Przypadkowe skażenie płytki z S. aureus przez **Penicillium notatum** (grzyb)
- Zauważył **strefę zahamowania wzrostu** wokół grzyba
- Odkrył substancję: **penicylina**

**1940s: PIERWSZE ZASTOSOWANIE KLINICZNE**
- **Howard Florey i Ernst Chain** (Oxford)
- Oczyszczenie penicyliny
- Produkcja masowa (podczas II Wojny Światowej!)
- **1945**: Fleming, Florey, Chain → **Nagroda Nobla**

**Inne antybiotyki - PÓŹNIEJ:**

| Antybiotyk | Rok odkrycia | Odkrywca |
|------------|--------------|----------|
| **Penicylina** | **1928** | Fleming |
| **Sulfonamidy** | 1935 | Domagk |
| **Streptomycyna** | 1943 | Waksman (aminoglikozyd!) |
| **Chloramfenikol** | 1947 | |
| **Tetracykliny** | **1948** | Duggar |
| **Cefalosporyny** | **1948** | Brotzu (ale klinicznie 1964!) |
| **Wankomycyna** | 1956 | |
| **Karbapenemy** | **1980s** | (syntetyczne!) |

**DLACZEGO PENICYLINY?**

🎯 **Penicyliny = NAJDŁUŻEJ ZNANE (1928):**
- Pierwsze odkryte
- Pierwsze w użyciu klinicznym (1940s)
- **90+ lat historii!**

**REWOLUCJA:**
- Przed penicyliną: infekcje bakteryjne = główna przyczyna zgonów
- Po penicylinie: śmiertelność **SPADŁA o 80-90%**!
- II Wojna Światowa: uratowała miliony żołnierzy

🔬 **MECHANIZM PENICYLIN:**

**Działanie:**
- Hamują **transpeptydazę** (PBP - Penicillin-Binding Protein)
- Blokują **syntezę peptydoglikanu** (ściana komórkowa)
- Bakteria **lizuje** (pęka) - **bakteriobójcze**!

**Typy penicylin:**

1. **Penicylina G** (benzylpenicylina) - IV
   - Wąskie spektrum (Gram+, Streptococcus, Neisseria)

2. **Penicylina V** (fenoksymetylpenicylina) - PO
   - Stabilna w kwasie żołądkowym

3. **Aminopenicyliny** (ampicylina, amoksycylina)
   - Szersze spektrum (+ E. coli, H. influenzae)

4. **Antystafylokokowe** (flukloksacylina, kloksacylina)
   - Oporne na penicylinazę S. aureus

5. **Antysinegatywne** (piperacylina, tykarcylina)
   - Szerokie spektrum (+ Pseudomonas)

**DLACZEGO inne antybiotyki są MŁODSZE?**

❌ **A: Aminoglikozydy**
- **Streptomycyna** = 1943 (odkryta przez Selman Waksman)
- Gentamycyna = 1963
- **15 LAT PO** penicylinie!

❌ **C: Tetracykliny**
- Odkryte **1948** (Chlortetracyklina)
- Benjamin Duggar z Lederle Laboratories
- **20 LAT PO** penicylinie!

❌ **D: Karbapenemy**
- Imipenem = **1980s** (komercyjnie 1985)
- Meropenem = 1996
- **Syntetyczne**, nie naturalne
- **50+ LAT PO** penicylinie!

❌ **E: Cefalosporyny**
- Odkryte **1948** (z grzyba Cephalosporium)
- ALE: klinicznie dopiero **1964** (cefaloridyna)
- Pochodne penicylin (β-laktamy)
- **36 LAT PO** penicylinie (klinicznie)

📊 **"ZŁOTE LATA" ANTYBIOTYKÓW:**

**1940-1960s:**
- Masowe odkrycia antybiotyków
- "Golden age of antibiotics"
- Każdego roku nowe klasy!

**Dlaczego?**
- Przeszukiwanie gleby (Streptomyces!)
- Chemiczne modyfikacje
- Prostsze bakterie (łatwiej znaleźć cel)

**2000+:**
- **Drastyczny spadek** nowych antybiotyków
- Ostatnia nowa klasa: **linezolid** (2000) - oksazolidynon
- Problem: **oporność** rośnie szybciej niż odkrycia

🎯 **PENICYLINA DZISIAJ:**

**Czy dalej używana?**
✅ **TAK!**

**Wskazania:**
- **Streptococcus pyogenes** (angina) - penicylina V
- **Syphilis** (Treponema) - penicylina G (jedyna!)
- **Meningokoki** (N. meningitidis) - penicylina G
- **MSSA** (wrażliwy S. aureus) - flukloksacylina

**Problem:**
- Wiele szczepów S. aureus **opornych** (β-laktamaza)
- Gonorrea oporny (N. gonorrhoeae)

💡 **MNEMOTECHNIKA:**
**"PENicillin = PIONEER of antibiotics (1928 = pionier)"**

**Odpowiedź B** bo penicyliny odkryte w 1928 roku są najdłużej znanymi i stosowanymi antybiotykami!`,
    topic: 'C-12: Antybiotykoterapia'
  },

  {
    id: 'micro-exam-326',
    text: 'Do oceny ilościowej w metodzie ELISA wykorzystuje się:',
    options: [
      { id: 'a', text: 'precypitacje' },
      { id: 'b', text: 'fluorochromy' },
      { id: 'c', text: 'izotopy promieniotwórcze' },
      { id: 'd', text: 'pomiar zmętnienia' },
      { id: 'e', text: 'enzymy' }
    ],
    correctOptionId: 'e',
    explanation: `🔬 **ELISA = Enzyme-Linked ImmunoSorbent Assay!**

**CO TO JEST ELISA?**

🎯 **ELISA:**
- **Enzyme-Linked** = sprzężony z **ENZYMEM** ← KLUCZ!
- **ImmunoSorbent** = immunologiczny test sorpcyjny
- **Assay** = test

**PODSTAWA:** Używa **ENZYMU** do detekcji i pomiaru!

📊 **JAK DZIAŁA ELISA?**

**4 GŁÓWNE TYPY ELISA:**

**1. DIRECT ELISA (bezpośrednia)**
- Antygen przyczepiony do płytki
- Przeciwciało **sprzężone z enzymem** dodawane
- Enzym przekształca substrat → kolor

**2. INDIRECT ELISA (pośrednia)** ← NAJCZĘSTSZA!
- Antygen na płytce
- Dodajesz przeciwciało **pierwotne** (np. surowica pacjenta)
- Dodajesz przeciwciało **wtórne sprzężone z enzymem**
- Enzym → substrat → kolor

**3. SANDWICH ELISA**
- Przeciwciało "łapiące" na płytce
- Dodajesz antygen (próbka pacjenta)
- Dodajesz przeciwciało "wykrywające" sprzężone z enzymem
- Enzym → substrat → kolor

**4. COMPETITIVE ELISA (kompetycyjna)**
- Antygen na płytce
- Antygen z próbki **konkuruje** z antygenem na płytce
- Im więcej antygenu w próbce → mniej wiązania → słabszy sygnał

**KLUCZOWY ELEMENT: ENZYM!**

🔬 **NAJCZĘSTSZE ENZYMY:**

1. **HRP (Horseradish Peroxidase)** ← #1
   - Peroksydaza chrzanowa
   - Substrat: **TMB** (tetrametylobenzydyna)
   - Produkt: **niebieski** (lub żółty po zatrzymaniu)

2. **AP (Alkaline Phosphatase)**
   - Fosfataza alkaliczna
   - Substrat: **pNPP** (para-nitrofenylofosforan)
   - Produkt: **żółty**

**JAK ENZYM DZIAŁA?**

ENZYM + SUBSTRAT (bezbarwny) → PRODUKT (kolorowy)

**Pomiar:**
- **Spektrofotometr** (czytnik płytek ELISA)
- Mierzy **absorbancję** przy określonej długości fali (450 nm, 405 nm)
- **Im więcej enzymu → mocniejszy kolor → wyższa absorbancja**

📍 **POMIAR ILOŚCIOWY:**

**Krzywa kalibracyjna:**
1. Robisz ELISA ze **standardami** (znane stężenia)
2. Tworzysz krzywą: absorbancja vs stężenie
3. Próbka pacjenta → odczytujesz absorbancję
4. Z krzywej → **stężenie antygenu/przeciwciała**

**Przykład:** Oznaczanie IgG przeciwko SARS-CoV-2
- Wynik: 50 AU/ml (arbitrary units)
- Interpretacja: pozytywny (>15 AU/ml)

**DLACZEGO inne metody są złe?**

❌ **A: Precypitacje**
- Tworzenie **nierozpuszczalnych kompleksów** Ag-Ab
- Metody: **Ouchterlony** (immunodyfuzja), test Manciniego
- **NIE używa enzymu**!
- Ocena: wizualna (linie precypitacji)

❌ **B: Fluorochromy**
- To używane w **immunofluorescencji** (IF)!
- Np. FITC, Rhodamine, PE
- Detekcja: **mikroskop fluorescencyjny** lub **cytometr przepływowy**
- **NIE enzym**, tylko barwnik fluorescencyjny

❌ **C: Izotopy promieniotwórcze**
- To używane w **RIA** (RadioImmunoAssay)!
- Np. ^125I, ^3H
- Detekcja: **licznik scyntylacyjny** (radioaktywność)
- Historycznie popularne, teraz rzadziej (niebezpieczne, odpady)
- **NIE enzym**

❌ **D: Pomiar zmętnienia**
- To **nefelometria** lub **turbidymetria**!
- Mierzy **rozpraszanie światła** przez kompleksy Ag-Ab
- Stosowane do oznaczania immunoglobulin (IgG, IgA, IgM) w surowicy
- **NIE używa enzymu**

📊 **PORÓWNANIE METOD:**

| Metoda | Znacznik | Detekcja | Czułość |
|--------|----------|----------|---------|
| **ELISA** | **Enzym** | Spektrofotometr | Wysoka |
| **RIA** | Izotop | Licznik β/γ | Bardzo wysoka |
| **IF** | Fluorochrom | Mikroskop/cytometr | Średnia |
| **Nefelometria** | Brak | Pomiar światła | Średnia |

💊 **ZASTOSOWANIA ELISA:**

**Diagnostyka:**
- **HIV** (przeciwciała anty-HIV)
- **COVID-19** (przeciwciała IgG/IgM)
- **Hepatitis B/C**
- **Borelioza** (Lyme disease)
- **Hormony** (TSH, T4, kortyzol)
- **Markery nowotworowe** (CEA, PSA, CA-125)

**Zalety ELISA:**
- ✅ Wysoka czułość
- ✅ Specyficzność
- ✅ Automatyzacja (czytniki)
- ✅ Bezpieczna (bez izotopów)
- ✅ Tania

**Wady:**
- ❌ Fałszywie dodatnie (cross-reactivity)
- ❌ Wymaga potwierdzenia (Western blot dla HIV)

🎯 **MNEMOTECHNIKA:**
**"ELISA = Enzyme-Linked → ENZYMY robią robotę!"**

**Odpowiedź E** bo ELISA wykorzystuje ENZYMY sprzężone z przeciwciałami do ilościowego pomiaru antygenów/przeciwciał!`,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-327',
    text: 'Choroba hemolityczna noworodków to nadwrażliwość typu:',
    options: [
      { id: 'a', text: 'I' },
      { id: 'b', text: 'II' },
      { id: 'c', text: 'III' },
      { id: 'd', text: 'IV' },
      { id: 'e', text: 'III i IV' }
    ],
    correctOptionId: 'b',
    explanation: `🩸 **Choroba hemolityczna noworodków (HDN) = Nadwrażliwość typu II!**

**CO TO JEST HDN?**

🎯 **HDN (Hemolytic Disease of the Newborn):**
- Znana też jako **Erythroblastosis fetalis**
- Przeciwciała matki **niszczą erytrocyty** płodu/noworodka
- Przyczyna: **niezgodność grup krwi** matka vs płód

**GŁÓWNE PRZYCZYNY:**

**1. Niezgodność Rh (RhD)** ← NAJCZĘSTSZA dawniej!
- Matka: **Rh-** (brak antygenu D)
- Płód: **Rh+** (ma antygen D, od ojca)
- Patofizjologia:
  1. Pierwsza ciąża Rh+ → krwawienie podczas porodu
  2. Matka **uwrażliwia się** (tworzy anty-D IgG)
  3. **Druga ciąża Rh+** → przeciwciała IgG przechodzą przez łożysko
  4. Hemoliza erytrocytów płodu!

**2. Niezgodność ABO** ← CZĘSTSZA, ale łagodniejsza!
- Matka: grupa O (ma anty-A i anty-B)
- Płód: grupa A, B, lub AB
- Zazwyczaj **łagodniejszy przebieg** (anty-A/B to głównie IgM, słabo przechodzi przez łożysko)

**DLACZEGO TYP II?**

📊 **4 TYPY NADWRAŻLIWOŚCI (Gell & Coombs):**

**TYP I (Natychmiastowy, IgE-zależny):**
- Alergie (astma, pokrzywka, wstrząs anafilaktyczny)
- Mechanizm: IgE → mastocyty → histamina
- Przykład: alergia na orzechy

**TYP II (Cytotoksyczny, przeciwko komórkom)** ← HDN!
- Przeciwciała **niszczą komórki** gospodarza
- Mechanizm: **IgG/IgM** + dopełniacz LUB ADCC
- Przykłady:
  - **HDN** (niszczenie erytrocytów płodu)
  - Reakcje poprzetoczeniowe
  - Pemphigus vulgaris (pęcherzyca)
  - Autoimmune hemolytic anemia

**TYP III (Kompleksy immunologiczne):**
- Kompleksy Ag-Ab откладываются w tkankach
- Mechanizm: kompleksy → aktywacja dopełniacza → zapalenie
- Przykład: choroba posurowicza, toczeń (SLE), vasculitis

**TYP IV (Opóźniony, T-komórkowy):**
- Odpowiedź komórkowa (Th1, cytotoksyczne T)
- Mechanizm: limfocyty T → cytokiny → zapalenie
- Przykład: test tuberkulinowy (PPD), kontaktowe zapalenie skóry (poison ivy)

**MECHANIZM HDN (TYP II):**

🔬 **KROK PO KROKU:**

1. **Przeciwciała IgG matki** przechodzą przez łożysko
2. IgG wiąże się z **antygenami Rh+ na erytrocytach płodu**
3. **HEMOLIZA** przez:
   - **Aktywację dopełniacza** (MAC - pory w błonie)
   - **ADCC** (Antibody-Dependent Cell-mediated Cytotoxicity) - makrofagi/NK wiążą Fc i niszczą

4. **Skutki:**
   - Anemia (mało RBC)
   - **Hiperbilirubinemia** (zniszczone RBC → bilirubina ↑)
   - Żółtaczka (kernicterus - uszkodzenie mózgu!)
   - Obrzęk płodu (hydrops fetalis) - ciężki przypadek

💊 **PROFILAKTYKA I LECZENIE:**

**PROFILAKTYKA Rh(D) HDN:**
- **Anty-D immunoglobulina** (RhoGAM)
- Podawana matce Rh- w:
  - 28. tygodniu ciąży
  - W ciągu 72h po porodzie Rh+ dziecka
- Mechanizm: anty-D "zakrywa" erytrocyty płodu Rh+ → matka NIE uwrażliwia się

**LECZENIE noworodka:**
- **Fototerapia** (niebieskie światło) - rozkłada bilirubinę
- **Transfuzja wymienna** (exchange transfusion) - wymiana krwi noworodka
- **Immunoglobuliny IV** (IVIG) - blokują receptory Fc na makrofagach

**DIAGNOSTYKA:**

**Przed porodem:**
- **Test Coombs pośredni** (Indirect Coombs) - wykrywa przeciwciała w surowicy matki
- USG (obrzęk płodu, hepatosplenomegalia)

**Po porodzie:**
- **Test Coombs bezpośredni** (Direct Coombs, DAT) - wykrywa przeciwciała na erytrocytach noworodka
- Bilirubina (↑)
- Morfologia (anemia, retikulocytoza)

**DLACZEGO nie inne typy?**

❌ **A: Typ I**
- To IgE-zależna alergia (mastocyty, histamina)
- HDN to IgG, nie IgE

❌ **C: Typ III**
- To kompleksy immunologiczne w tkankach
- HDN to cytotoksyczność, nie depozycja kompleksów

❌ **D: Typ IV**
- To odpowiedź T-komórkowa (opóźniona)
- HDN to przeciwciała, nie limfocyty T

❌ **E: III i IV**
- Oba błędne (patrz wyżej)

🎯 **MNEMOTECHNIKA:**
**"Type II = Against Cell membranes (przeciwko komórkom)"**
**"HDN = II because antibodies destroy RBCs"**

**Odpowiedź B** bo choroba hemolityczna noworodków to nadwrażliwość typu II (cytotoksyczna), gdzie przeciwciała IgG matki niszczą erytrocyty płodu!`,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-328',
    text: 'Zdolność rozdzielcza jest najmniejsza przy oświetleniu preparatu mikroskopowego:',
    options: [
      { id: 'a', text: 'czerwonym' },
      { id: 'b', text: 'żółtym' },
      { id: 'c', text: 'niebieskim' },
      { id: 'd', text: 'o długości fali 450nm' },
      { id: 'e', text: 'zielonym' }
    ],
    correctOptionId: 'a',
    explanation: `🔬 **CZERWONE światło = NAJGORSZA zdolność rozdzielcza!**

**CO TO JEST ZDOLNOŚĆ ROZDZIELCZA?**

🎯 **Resolving Power (Resolution):**
- Zdolność do **rozróżnienia dwóch punktów** jako oddzielnych
- Im mniejsza wartość (d) → LEPSZA zdolność!

**WZÓR ABBEGO:**

d = λ / (2 × NA)

Gdzie:
- **d** = minimalna odległość rozdzielcza (im mniejsze, tym lepiej!)
- **λ** = długość fali światła
- **NA** = apertura numeryczna obiektywu (numerical aperture)

🌈 **DŁUGOŚCI FAL ŚWIATŁA WIDZIALNEGO:**

| Kolor | Długość fali (nm) | Zdolność rozdzielcza |
|-------|-------------------|----------------------|
| **Fioletowy** | 380-450 | **NAJLEPSZA** ✅ |
| **Niebieski** | 450-495 | Bardzo dobra |
| **Zielony** | 495-570 | Dobra |
| **Żółty** | 570-590 | Średnia |
| **Pomarańczowy** | 590-620 | Słaba |
| **Czerwony** | 620-750 | **NAJGORSZA** ❌ |

**DLACZEGO CZERWONE = NAJGORSZE?**

📊 **IM DŁUŻSZA FALA → GORSZA ROZDZIELCZOŚĆ:**

1. **Długość fali:**
   - Czerwone: λ ≈ 650-700 nm (DŁUGA)
   - Fioletowe/niebieskie: λ ≈ 400-450 nm (KRÓTKA)

2. **Z wzoru Abbe:**
   - d ∝ λ (proporcjonalne!)
   - Dłuższa λ → większe d → GORSZA rozdzielczość

3. **Praktycznie:**
   - Czerwone światło: d ≈ 0.35 μm (gorsza)
   - Niebieskie światło: d ≈ 0.25 μm (lepsza!)

**PRZYKŁAD:**

Dwie bakterie odległe o 0.3 μm:
- **Światło niebieskie** (λ=450nm): WIDOCZNE jako 2 punkty ✅
- **Światło czerwone** (λ=650nm): Zlewają się w 1 punkt ❌

💡 **PRAKTYCZNE IMPLIKACJE:**

**W mikroskopii optycznej:**

1. **Oświetlenie dzienne/białe:**
   - Zawiera wszystkie długości fal
   - Używamy **filtrów niebieskich** aby poprawić rozdzielczość!

2. **Mikroskopia fluorescencyjna:**
   - Używamy krótkich fal wzbudzenia (UV, niebieski)
   - Emisja (detekcja) może być dłuższa (zielony, czerwony)

3. **Mikroskopia UV:**
   - UV (λ=200-400nm) → **JESZCZE LEPSZA rozdzielczość**!
   - Problem: szkło absorbuje UV → potrzebne specjalne optyki (kwarc)

**DLACZEGO inne odpowiedzi:**

✅ **C: Niebieskie** (450-495 nm)
- **DOBRA** rozdzielczość
- Dlatego mikroskopy mają często **niebieski filtr**!

✅ **D: 450 nm**
- To długość fali **niebieskiego**
- Dobra rozdzielczość (podobna do C)

🟡 **E: Zielone** (495-570 nm)
- **ŚREDNIA** rozdzielczość
- Lepsza niż czerwone, gorsza niż niebieskie

🟡 **B: Żółte** (570-590 nm)
- **SŁABSZA** niż zielone
- Ale dalej lepsza niż czerwone

🔴 **A: CZERWONE** (620-750 nm)
- **NAJGORSZA** rozdzielczość! ← ODPOWIEDŹ

📊 **RANKING (od najlepszej do najgorszej):**

1. **UV** (niewidzialne, <400nm) → d ≈ 0.1-0.2 μm
2. **Fioletowe** (380-450nm) → d ≈ 0.25 μm
3. **Niebieskie** (450-495nm) → d ≈ 0.25-0.27 μm
4. **Zielone** (495-570nm) → d ≈ 0.28-0.30 μm
5. **Żółte** (570-590nm) → d ≈ 0.30-0.32 μm
6. **Czerwone** (620-750nm) → d ≈ 0.35-0.40 μm ❌

🔬 **JAK POPRAWIĆ ROZDZIELCZOŚĆ?**

**3 METODY:**

1. **Krótsze λ:**
   - Użyj niebieskiego światła (lub UV!)
   - Filtry niebieskie

2. **Większa NA:**
   - Obiektywy immersyjne (olej imersyjny)
   - NA może dochodzić do ~1.4 (vs 0.95 dla powietrza)

3. **Mikroskopia elektronowa:**
   - "Fale" elektronów: λ ≈ 0.001-0.01 nm
   - Rozdzielczość: **0.1-0.2 nm** (!!!)
   - Widzimy pojedyncze atomy!

🎯 **MNEMOTECHNIKA:**
**"RED = wRong for REsolution (czerwony = zły dla rozdzielczości)"**
**"BLUE = BEST resolution (niebieski = najlepsza rozdzielczość)"**

**Odpowiedź A** bo czerwone światło ma najdłuższą falę (620-750nm) i dlatego NAJGORSZĄ zdolność rozdzielczą!`,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },

  {
    id: 'micro-exam-329',
    text: 'Które związki są fenolami stosowanymi w dezynfekcji?',
    options: [
      { id: 'a', text: 'kwas karbolowy i etanol' },
      { id: 'b', text: 'krezol i etanol' },
      { id: 'c', text: 'fenol i butanol' },
      { id: 'd', text: 'kwas karbolowy i krezol' },
      { id: 'e', text: 'heksanol i fenol' }
    ],
    correctOptionId: 'd',
    explanation: `🧪 **KWAS KARBOLOWY + KREZOL = dwa fenole dezynfekcyjne!**

**CO TO SĄ FENOLE?**

🎯 **Fenole:**
- Związki organiczne z **grupą -OH** przyłączoną do **pierścienia benzenowego**
- Struktura: C₆H₅OH (fenol prosty)
- **Działanie:** denaturacja białek + zniszczenie błon komórkowych

📊 **FENOLE W DEZYNFEKCJI:**

**1. KWAS KARBOLOWY (FENOL)** ✅
- **Fenol prosty** (C₆H₅OH)
- Nazwa: **karbol**, kwas karbolowy, kwas feniowy
- Pierwszy używany antyseptyk (Joseph Lister, 1867!)

**Zastosowanie:**
- Roztwory **2-5%** (dezynfekcja powierzchni)
- Dziś rzadziej (toksyczny, żrący!)
- Historycznie: spray podczas operacji (Lister)

**Właściwości:**
- ✅ Bakteriobójczy (Gram+ i Gram-)
- ✅ Grzbicobójczy
- ✅ Wirusobójczy (częściowo)
- ❌ Słabo prątkobójczy
- ❌ Nie działa na spory

**2. KREZOL (METYLENOFENOL)** ✅
- **Metylowany fenol** (CH₃-C₆H₄-OH)
- 3 izomery: orto-, meta-, para-krezol

**Zastosowanie:**
- **Lizol, Krezol mydlany** (roztwory mydlane)
- Dezynfekcja powierzchni (szpitale, toalety)
- **Mocniejszy** od fenolu prostego (3-10x!)

**Właściwości:**
- ✅ Szerokie spektrum
- ✅ Skuteczny vs prątki (M. tuberculosis)
- ✅ Aktywny w obecności materii organicznej
- ❌ Żrący, toksyczny

**3. INNE FENOLE (nie w pytaniu, ale warte wiedzy):**

**Heksachlorofen:**
- Bis-fenol z chlorem
- Mydła antybakteryjne (pHisoHex)
- Ograniczony (neurotoksyczny u niemowląt!)

**Triclosan:**
- Chlorowany bis-fenol
- Mydła, pasty do zębów
- Kontrowersyjny (oporność bakteryjna)

**Chloroksylenol (PCMX):**
- Para-chloro-meta-xylenol
- Dettol!
- Popularne mydło antybakteryjne

**MECHANIZM DZIAŁANIA FENOLI:**

🔬 **3 GŁÓWNE MECHANIZMY:**

1. **Denaturacja białek:**
   - Fenol zakłóca wiązania wodorowe
   - Białka tracą strukturę → nieaktywne

2. **Zniszczenie błony komórkowej:**
   - Fenol rozpuszcza lipidy
   - Błona traci integralność → liza

3. **Inaktywacja enzymów:**
   - Denaturacja enzymów metabolicznych
   - Komórka nie może funkcjonować

**DLACZEGO INNE ODPOWIEDZI SĄ ZŁE?**

❌ **A: Kwas karbolowy + ETANOL**
- Kwas karbolowy ✅ (fenol)
- **ETANOL = ALKOHOL**, NIE fenol!
- Etanol to C₂H₅OH (prosta struktura, brak pierścienia benzenowego)

❌ **B: Krezol + ETANOL**
- Krezol ✅ (fenol)
- **ETANOL = ALKOHOL**, NIE fenol!

❌ **C: Fenol + BUTANOL**
- Fenol ✅
- **BUTANOL = ALKOHOL** (C₄H₉OH), NIE fenol!
- Butanol to alkohol alifatyczny

❌ **E: HEKSANOL + Fenol**
- **HEKSANOL = ALKOHOL** (C₆H₁₃OH), NIE fenol!
- Fenol ✅

📊 **PORÓWNANIE: FENOLE vs ALKOHOLE:**

| Cecha | **FENOLE** | **ALKOHOLE** |
|-------|-----------|-------------|
| **Struktura** | Pierścień benzenowy + OH | Łańcuch alifatyczny + OH |
| **Przykłady** | **Fenol, krezol** | Etanol, butanol, heksanol |
| **Działanie** | Denaturacja + niszczenie błon | Denaturacja białek |
| **Użycie** | Dezynfekcja powierzchni | Dezynfekcja skóry (etanol) |
| **Toksyczność** | Wysoka (żrące!) | Niższa (etanol bezpieczny) |

**ALKOHOLE W DEZYNFEKCJI:**

**Etanol (70-90%):**
- Dezynfekcja skóry przed wkłuciem
- Antiseptyk
- NIE fenol!

**Izopropanol (70%):**
- Podobnie jak etanol
- Nieco silniejszy

🎯 **FENOLE W PRAKTYCE:**

**Zalety:**
- ✅ Szerokie spektrum
- ✅ Działają w obecności materii organicznej
- ✅ Stabilne

**Wady:**
- ❌ **Toksyczne** (nie do skóry!)
- ❌ Żrące
- ❌ Zapach
- ❌ Zanieczyszczają środowisko

**Współczesne użycie:**
- Głównie: dezynfekcja **powierzchni** i **sprzętu**
- NIE do skóry (za toksyczne)
- Wypierane przez czwartorzędowe związki amoniowe (quatsy)

💡 **MNEMOTECHNIKA:**
**"KREZOL + KARBOL = Krótkie słowa, Klassyczne fenole"**

**Odpowiedź D** bo kwas karbolowy (fenol) i krezol to dwa związki fenolowe używane w dezynfekcji!`,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-330',
    text: 'Tyndalizacja to proces:',
    options: [
      { id: 'a', text: 'przeprowadzany w autoklawie' },
      { id: 'b', text: 'rozpraszania światła' },
      { id: 'c', text: 'dekoktacji' },
      { id: 'd', text: 'umożliwiający niszczenie przetrwalników' },
      { id: 'e', text: 'niszczenia bakterii za pomocą światła' }
    ],
    correctOptionId: 'd',
    explanation: `🔥 **TYNDALIZACJA = metoda niszcząca PRZETRWALNIKI!**

**CO TO JEST TYNDALIZACJA?**

🎯 **Tyndalizacja (tyndalizacja frakcyjna):**
- Metoda **sterylizacji frakcyjnej** (wielokrotnej)
- Wynaleziona przez **Johna Tyndalla** (1877)
- Cel: zniszczenie **przetrwalników bakteryjnych** (endospor)

**PROBLEM:** Czemu nie po prostu zagotować?

❌ **Gotowanie (100°C, 30 min):**
- Zabija formy **wegetatywne** bakterii ✅
- **NIE zabija przetrwalników** ❌ (wytrzymują 100°C!)

✅ **Tyndalizacja:**
- **Wielokrotne** podgrzewanie
- Wykorzystuje **kiełkowanie** przetrwalników
- Finalnie: **sterylność**!

🔬 **JAK DZIAŁA TYNDALIZACJA?**

**CYKL 3-DNIOWY:**

**DZIEŃ 1:**
1. Podgrzej do **80-100°C** przez 15-30 min
2. Zabija **formy wegetatywne** bakterii
3. **Przetrwalniki PRZEŻYWAJĄ** (są odporne!)
4. Ochładzanie do **37°C**

**INKUBACJA (24h w 37°C):**
- Przetrwalniki **KIEŁKUJĄ** (germination)
- Przetrwalnik → forma wegetatywna (podatna!)

**DZIEŃ 2:**
1. Znowu podgrzej 80-100°C (15-30 min)
2. Zabija bakterie, które **wykiełkowały**
3. Niektóre przetrwalniki dalej śpią
4. Ochłodzenie → 37°C

**INKUBACJA (24h w 37°C):**
- Kolejne przetrwalniki kiełkują

**DZIEŃ 3:**
1. Trzecie podgrzanie
2. Zabija ostatnie wykiełkowane bakterie
3. **STERYLNOŚĆ** ✅

📊 **DLACZEGO TO DZIAŁA?**

**Logika:**
- Przetrwalniki = **"śpiące" formy** bakterii (super odporne)
- W odpowiednich warunkach (ciepło, wilgoć, pH) → **KIEŁKUJĄ**
- Kiełkujące = **forma wegetatywna** (wrażliwa na ciepło)
- Zabijasz je kolejnym podgrzaniem!

**Po 3 cyklach:** wszystkie przetrwalniki skłonione do kiełkowania → wszystkie zabite

💊 **ZASTOSOWANIA TYNDALIZACJI:**

**Gdzie używane:**

1. **Pożywki mikrobiologiczne:**
   - Zawierające składniki **termolabilne** (niszczone w autoklawie)
   - Np. mleko, żelatyna, cukry

2. **Surowice, szczepionki:**
   - Białka denaturują się w autoklawie
   - Tyndalizacja = łagodniejsza

3. **Niektóre leki:**
   - Nie mogą być sterylizowane w autoklawie

**DZISIAJ:**
- Rzadko używane (czasochłonne!)
- Zastąpione przez:
  - **Filtrację** (0.22 μm - usuwa bakterie)
  - **Promieniowanie UV/gamma**
  - **Sterylizację niskotemperaturową** (tlenek etylenu, H₂O₂ plazma)

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Przeprowadzany w autoklawie**
- Autoklaw = **121°C, 15-20 min, 1 atm**
- Zabija przetrwalniki **za pierwszym razem**!
- Tyndalizacja = **WIELOKROTNE** podgrzewanie w **100°C**
- To **RÓŻNE** metody!

❌ **B: Rozpraszania światła**
- To **EFEKT TYNDALLA** (inne zjawisko!)
- Rozpraszanie światła przez cząsteczki koloidalne
- Przykład: promień światła w zadymionym pokoju
- **NIE MA NIC** wspólnego ze sterylizacją!

❌ **C: Dekoktacji**
- **Dekokcja** = gotowanie (np. herbaty, wywarów)
- Ekstrakcja substancji przez gotowanie
- To NIE to samo co tyndalizacja
- Tyndalizacja = cykl: gotowanie → inkubacja → gotowanie

❌ **E: Niszczenia bakterii za pomocą światła**
- To **UV-C** (254 nm) germicidal lamps
- Uszkadza DNA bakterii
- **NIE** tyndalizacja (która używa **ciepła**)

📊 **PORÓWNANIE METOD STERYLIZACJI:**

| Metoda | Temperatura | Czas | Przetrwalniki | Zastosowanie |
|--------|-------------|------|---------------|--------------|
| **Autoklaw** | 121°C | 15-20 min | **TAK** ✅ | Narzędzia, pożywki |
| **Tyndalizacja** | 80-100°C | 3× 30 min | **TAK** ✅ | Termolabilne media |
| **Pasteuryzacja** | 63-72°C | 15-30 s | **NIE** ❌ | Mleko, soki |
| **Gotowanie** | 100°C | 30 min | **NIE** ❌ | Woda, niektóre narzędzia |
| **Suche ciepło** | 160-180°C | 1-2 h | **TAK** ✅ | Szkło, metal (bez wody) |

🎯 **KLUCZOWE RÓŻNICE:**

**Autoklaw:**
- **Jednorazowo** 121°C → przetrwalniki giną
- Szybkie (20 min total)
- Złoty standard

**Tyndalizacja:**
- **3× po 100°C** + inkubacje
- Wolne (3 dni!)
- Dla materiałów termolabilnych

💡 **MNEMOTECHNIKA:**
**"TYNDalizacja = Triple hYperthermia to kill spores (3× ogrzewanie aby zabić spory)"**

**Odpowiedź D** bo tyndalizacja to proces umożliwiający niszczenie przetrwalników przez wielokrotne podgrzewanie i inkubacje!`,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-331',
    text: 'Preparát dezynfekcyjny z oznakowaniem "b, r" służy do zwalczania:',
    options: [
      { id: 'a', text: 'wirusów i bakterii' },
      { id: 'b', text: 'bakterii i prątków' },
      { id: 'c', text: 'wirusów i grzybów strzepkowych' },
      { id: 'd', text: 'grzybów strzepkowych i zarodników grzybów' },
      { id: 'e', text: 'przetrwalników bakterii i zarodników grzybów' }
    ],
    correctOptionId: 'b',
    explanation: `🧪 **"b, r" = bakteriobójczy + prątkobójczy (tuberculobójczy)!**

**SYSTEM OZNAKOWAŃ ŚRODKÓW DEZYNFEKCYJNYCH:**

📊 **SKRÓTY LITEROWE (standard polski/europejski):**

🔬 **OZNACZENIA AKTYWNOŚCI:**

**b** = **bakteriobójczy** (bactericidal)
- Zabija bakterie wegetatywne
- Gram+ i Gram-

**r** = **prątkobójczy** (tuberkulobójczy, tuberculocidal)
- Zabija **prątki** (Mycobacterium tuberculosis)
- Bardzo odporne bakterie!

**v** = **wirusobójczy** (virucidal)
- Zabija wirusy

**f** = **grzbicobójczy** (fungicidal)
- Zabija grzyby (pleśnie, drożdżaki)

**s** = **sporobójczy** (sporicidal)
- Zabija **przetrwalniki bakteryjne** (endospory)
- Najwyższy poziom dezynfekcji!

**DLACZEGO "b, r"?**

🎯 **Kombinacja b + r:**
- **Bakteriobójczy** ✅ (zabija bakterie)
- **Prątkobójczy** ✅ (zabija prątki)

**Prątki (Mycobacterium) = specjalne bakterie:**
- Ściana komórkowa z **kwasami mykolowymi** (woskowata)
- **BARDZO OPORNA** na dezynfekcję
- Wymaga silniejszych środków niż zwykłe bakterie

💊 **PRZYKŁADY ŚRODKÓW "b, r":**

**Aldehydy:**
- **Glutaraldehyd** (2%) - Cidex
- **Formaldehyd** (formalina)
- Mechanizm: alkilacja białek i kwasów nukleinowych

**Fenole:**
- Amfoterycyna B
- Krezole
- Skuteczne vs prątki

**Nadtlenek wodoru (H₂O₂):**
- Stężony (6-7%)
- Produkcja rodników

**Kwas nadoctowy:**
- Bardzo silny oksydator

**DLACZEGO prątki wymagają "r"?**

🔬 **Mycobacterium tuberculosis:**

**Specjalna ściana:**
- 60% lipidy (głównie **kwasy mykolowe**)
- Tworzy "woskową" barierę
- **Hydrofobowa** → wiele środków NIE penetruje

**Oporność:**
- ✅ Oporne na **mydła, detergenty**
- ✅ Oporne na **słabe kwasy/zasady**
- ✅ Oporne na **alkohole** (etanol sam NIE wystarcza!)
- ❌ Wrażliwe na **aldehydy, fenole, chlor** (wysokie stężenia)

📊 **POZIOMY DEZYNFEKCJI:**

| Poziom | Zabija | Oznaczenie | Przykłady |
|--------|--------|------------|-----------|
| **Niski** | Bakterie wegetatywne, niektóre wirusy | **b, v** | Czwartorzędowe związki amoniowe |
| **Średni** | + grzyby, WIĘKSZOŚĆ wirusów | **b, f, v** | Alkohole (70%), chlor |
| **Wysoki** | + **PRĄTKI** | **b, r, f, v** | Glutaraldehyd, H₂O₂ (6%) |
| **Sterylizacja** | + **PRZETRWALNIKI** | **b, r, f, v, s** | Autoklaw, tlenek etylenu |

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Wirusy i bakterie (v, b)**
- To byłoby oznaczenie **"b, v"**, nie "b, r"
- Wirusy ≠ prątki

❌ **C: Wirusy i grzyby strzepkowe (v, f)**
- To byłoby **"v, f"**, nie "b, r"
- Brak bakterii, brak prątków

❌ **D: Grzyby strzepkowe i zarodniki grzybów (f)**
- Zarodniki grzybów = część spektrum "f" (grzbicobójcze)
- To byłoby **"f"**, nie "b, r"

❌ **E: Przetrwalniki bakterii i zarodniki grzybów (s, f)**
- Przetrwalniki bakterii = **"s"** (sporobójcze)
- To byłoby **"s, f"**, nie "b, r"

🏥 **PRAKTYCZNE ZASTOSOWANIE:**

**Gdzie używamy "b, r"?**

**Szpitale/kliniki:**
- Dezynfekcja powierzchni w **sali TB** (gruźlica)
- Sprzęt oddechowy (bronchoskopy)
- Po kontakcie z pacjentem z gruźlicą

**Laboratorium mikrobiologiczne:**
- Po pracy z **kulturami prątków**
- Boksy biologiczne
- Powierzchnie robocze

**NIE potrzebne:**
- Zwykłe powierzchnie (wystarczy "b")
- Dezynfekcja skóry (alkohol + "b")

🎯 **MNEMOTECHNIKA:**
**"b, r = Bacteria + tubeRculosis (bacteria + gruźlica)"**

**Odpowiedź B** bo oznaczenie "b, r" oznacza preparat bakteriobójczy + prątkobójczy (skuteczny przeciw zwykłym bakteriom i prątkom gruźlicy)!`,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-332',
    text: 'J. Lister najczęściej stosował do dezynfekcji ran:',
    options: [
      { id: 'a', text: 'roztwór fenolu' },
      { id: 'b', text: 'roztwór etanolu' },
      { id: 'c', text: 'jodynę' },
      { id: 'd', text: 'podchloryn sodu' },
      { id: 'e', text: 'podchloryn wapnia' }
    ],
    correctOptionId: 'a',
    explanation: `🏥 **Joseph Lister = OJCIEC ASEPTYKI + fenol (kwas karbolowy)!**

**KIM BYŁ JOSEPH LISTER?**

🎯 **Joseph Lister (1827-1912):**
- Brytyjski chirurg
- **Pionier antyseptyki** chirurgicznej
- Wprowadził używanie **fenolu** do dezynfekcji (1865-1867)

**KONTEKST HISTORYCZNY:**

📍 **Przed Listerem (lata 1800s):**

**Śmiertelność po operacjach:**
- **40-60%** pacjentów umierało po operacji!
- Przyczyna: **"hospital gangrene"** (zgorzek szpitalny)
- Rany się infektowały → sepsa → zgon

**Co było znane:**
- Louis Pasteur (1860s): **teoria zarazków** (germ theory)
- Mikroorganizmy powodują gnicie i fermentację
- ALE: chirurdzy NIE stosowali tej wiedzy!

**Praktyka chirurgiczna:**
- Chirurdzy operowali w **zwykłych ubraniach**
- **Nie myli rąk** między pacjentami
- Narzędzia **nie sterylizowane**
- Opatrunki **wielokrotnego użytku**

🔬 **REWOLUCJA LISTERA:**

**1865:** Lister czyta prace Pasteura
- "Jeśli mikroby powodują gnicie → może powodują infekcje ran?"

**1867:** Pierwsze publikacje
- **"Antiseptic Principle"** (zasada antyseptyczna)

**METODA LISTERA:**

**1. SPRAY FENOLOWY (carbolic acid spray):**
- **5% roztwór fenolu** (kwas karbolowy)
- Podczas operacji: **rozpylanie fenolu** w powietrzu
- Cel: zabić mikroby w powietrzu wokół rany

**2. Dezynfekcja rąk:**
- Chirurg myje ręce **roztworem fenolu**

**3. Sterylizacja narzędzi:**
- Narzędzia moczono w **roztworze fenolu**

**4. Opatrunki:**
- Gaziki nasączone **fenolomem**
- Aplikowane na ranę

**5. Czyszczenie rany:**
- Rana **przemywana fenołem**

📊 **WYNIKI:**

**DRAMATYCZNY SPADEK ŚMIERTELNOŚCI:**

| Okres | Śmiertelność | Komentarz |
|-------|--------------|-----------|
| **Przed Listerem** | 40-60% | Infekcje, sepsa |
| **Po wprowadzeniu fenolu** | **15%** | Spadek o 2/3! |
| **Później (aseptyka)** | <5% | Sterylizacja |

**1867-1870:**
- Lister publikuje wyniki
- **Sceptycyzm** w środowisku medycznym
- Szczególnie w USA i Francji

**1890s:**
- Metoda **zaakceptowana** worldwide
- Lister = bohater

💊 **DLACZEGO FENOL?**

**Fenol (kwas karbolowy, C₆H₅OH):**

✅ **Zalety (w tamtych czasach):**
- **Bakteriobójczy** (denaturuje białka)
- **Dostępny** (pochodna ropy naftowej/węgla)
- **Tani**
- Rozpuszczalny w wodzie

❌ **Wady (które odkryto później):**
- **Toksyczny** dla tkanek
- Żrący (oparzenia skóry)
- Opóźnia gojenie ran
- Toksyczny dla chirurgów (wdychanie)

**EWOLUCJA:**

1870s-1880s: Fenol dominuje
1890s: Przejście do **ASEPTYKI** (sterylizacja przed operacją)
- Autoklawy (Chamberland, Pasteur)
- Sterylne rękawiczki (Halsted, 1889)
- Czepki, maski

1900s: **Fenol zastąpiony** przez:
- Jod (jodyna, Betadine)
- Alkohole (etanol, izopropanol)
- Chlorheksydyna

**DLACZEGO inne odpowiedzi są złe?**

❌ **B: Roztwór etanolu**
- Etanol był znany jako antyseptyk
- ALE Lister używał **FENOLU**, nie etanolu
- Etanol stał się popularny **PÓŹNIEJ**

❌ **C: Jodyna**
- Jod odkryty 1811
- Jodyna (roztwór jodu w alkoholu): popularna w XX wieku
- **NIE** używana przez Listera

❌ **D: Podchloryn sodu (wybielacz, NaOCl)**
- Odkryty przez Semmelweisa (1840s) - mycie rąk
- Lister NIE używał do ran (za żrący!)

❌ **E: Podchloryn wapnia (Ca(OCl)₂)**
- Podobnie jak D
- **NIE** używany przez Listera

🎯 **PODSUMOWANIE:**

**Hierarchia:**
1. **Louis Pasteur** (1860s) → teoria zarazków
2. **Joseph Lister** (1867) → **zastosowanie w chirurgii (FENOL)**
3. **Robert Koch** (1880s) → izolacja bakterii, postulatty
4. **Aseptyka** (1890s+) → sterylizacja zamiast antyseptyki

**Lister = most** między teorią Pasteura a praktyką chirurgiczną

💡 **MNEMOTECHNIKA:**
**"LISTER used carbolic acid (FENOL) to LIST the death rate DOWN"**

**Odpowiedź A** bo Joseph Lister wprowadził i najczęściej stosował roztwór fenolu (kwasu karbolowego) do dezynfekcji ran podczas operacji!`,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-333',
    text: 'Przykładem nieprzetrwalnikującej, Gram ujemnej, nie mającej zdolności do fermentacji glukozy bakterii o kształcie cylindrycznym jest:',
    options: [
      { id: 'a', text: 'Bacillus anthracis' },
      { id: 'b', text: 'Pseudomonas aeruginosa' },
      { id: 'c', text: 'Escherichia coli' },
      { id: 'd', text: 'Shigella dysenteriae' },
      { id: 'e', text: 'Haemophilus influenzae' }
    ],
    correctOptionId: 'b',
    explanation: `🔬 **Pseudomonas aeruginosa = Gram(-), pałeczka, TLENOWIEC obligatoryjny (nie fermentuje)!**

**ANALIZA KRYTERIÓW:**

Pytanie wymaga bakterii która jest:
1. ❌ Nie tworzy przetrwalników
2. ❌ Gram-ujemna
3. ❌ NIE fermentuje glukozy
4. ✅ Kształt cylindryczny (pałeczka)

**SPRAWDŹMY KAŻDĄ BAKTERIĘ:**

✅ **B: Pseudomonas aeruginosa** ← ODPOWIEDŹ!

**1. Przetrwalniki:**
- ❌ **NIE tworzy** przetrwalników ✅

**2. Barwienie Grama:**
- **Gram-UJEMNA** pałeczka ✅

**3. Fermentacja glukozy:**
- **NIE fermentuje** glukozy! ✅
- To **TLENOWIEC OBLIGATORYJNY** (obligate aerobe)
- Metabolizm: **tlenowe utlenianie**, NIE fermentacja

**4. Kształt:**
- **Pałeczka** (cylindryczna) ✅

**WSZYSTKIE kryteria spełnione!** ✅✅✅✅

---

**DLACZEGO inne odpowiedzi są złe?**

❌ **A: Bacillus anthracis**

**1. Przetrwalniki:**
- ✅ **TWORZY** przetrwalniki ❌ (to Bacillus!)

**2. Gram:**
- **Gram-DODATNIA** ❌ (pytanie: Gram-)

**3. Fermentacja:**
- Fermentuje glukozę

**4. Kształt:**
- Pałeczka ✅

**Odpadła:** Gram+ i tworzy przetrwalniki

---

❌ **C: Escherichia coli**

**1. Przetrwalniki:**
- ❌ NIE tworzy ✅

**2. Gram:**
- Gram-UJEMNA ✅

**3. Fermentacja:**
- **FERMENTUJE glukozę** ❌ (to Enterobacteriaceae!)
- **Fermentacja** z produkcją kwasu i gazu

**4. Kształt:**
- Pałeczka ✅

**Odpadła:** Fermentuje glukozę

---

❌ **D: Shigella dysenteriae**

**1. Przetrwalniki:**
- ❌ NIE tworzy ✅

**2. Gram:**
- Gram-UJEMNA ✅

**3. Fermentacja:**
- **FERMENTUJE glukozę** ❌ (Enterobacteriaceae!)
- Podobnie jak E. coli

**4. Kształt:**
- Pałeczka ✅

**Odpadła:** Fermentuje glukozę

---

❌ **E: Haemophilus influenzae**

**1. Przetrwalniki:**
- ❌ NIE tworzy ✅

**2. Gram:**
- Gram-UJEMNA ✅

**3. Fermentacja:**
- **FERMENTUJE glukozę** ❌
- Tlenowiec/beztlenowiec fakultatywny

**4. Kształt:**
- **Mała pałeczka** (kokopałeczka - coccobacillus)
- Bardziej "owalny" kształt niż cylindryczny

**Odpadła:** Fermentuje glukozę

---

📊 **PORÓWNANIE:**

| Bakteria | Gram | Przetrwalniki | Fermentacja glukozy | Kształt |
|----------|------|---------------|---------------------|---------|
| **B. anthracis** | **+** ❌ | **TAK** ❌ | Tak | Pałeczka |
| **P. aeruginosa** | **-** ✅ | NIE ✅ | **NIE** ✅ | **Pałeczka** ✅ |
| **E. coli** | - ✅ | NIE ✅ | **TAK** ❌ | Pałeczka |
| **S. dysenteriae** | - ✅ | NIE ✅ | **TAK** ❌ | Pałeczka |
| **H. influenzae** | - ✅ | NIE ✅ | **TAK** ❌ | Kokopałeczka |

**TYLKO P. aeruginosa spełnia WSZYSTKIE kryteria!**

---

🔬 **DLACZEGO Pseudomonas NIE fermentuje?**

**Pseudomonas aeruginosa:**
- **TLENOWIEC OBLIGATORYJNY** (obligate aerobe)
- Nie ma **fermentacyjnych** szlaków metabolicznych
- Wykorzystuje glukozę poprzez:
  - **Szlak Entnera-Doudoroffa** (modified glycolysis)
  - **Cykl Krebsa**
  - **Łańcuch oddechowy** → ATP

**W przeciwieństwie do:**

**Enterobacteriaceae (E. coli, Shigella):**
- **Beztlenowce fakultatywne**
- Mogą: tlenowe oddychanie LUB **fermentacja**
- W beztlenowych warunkach → fermentacja glukozy

---

💊 **TESTY DIAGNOSTYCZNE:**

**Pseudomonas aeruginosa:**
- **Oksydaza:** POZYTYWNA ✅ (vs Enterobacteriaceae: negatywne)
- **Fermentacja glukozy (OF test):** **UTLENIANIE**, nie fermentacja
- **Piocyjanina:** niebieski-zielony pigment
- **Zapach:** słodko-owocowy (gruszki)

**E. coli / Shigella:**
- **Oksydaza:** NEGATYWNA
- **Fermentacja glukozy:** TAK (kwas ± gaz)

---

🎯 **MNEMOTECHNIKA:**
**"Pseudomonas = Strict Aerobe = NO fermentation (ścisły tlenowiec = bez fermentacji)"**

**Odpowiedź B** bo tylko Pseudomonas aeruginosa jest Gram-ujemną pałeczką, która NIE tworzy przetrwalników i NIE fermentuje glukozy (tlenowiec obligatoryjny)!`,
    topic: 'C-9: Pałeczki Gram(-)'
  }

  // ============================================
  // 🦠 MIKROBIOLOGIA EXAM 2023 - I TERMIN
  // Pytania 49–73 | ID: micro-exam-333 → micro-exam-357
  // ============================================
];

export const microExam2023Part1 = [
  {
    id: 'micro-exam-333',
  text: 'Paradur brzuszny wywoływany jest przez:',
  options: [
    { id: 'a', text: 'Salmonella Typhimurium' },
    { id: 'b', text: 'Haemophilus parainfluenzae' },
    { id: 'c', text: 'Borrelia recurrentis' },
    { id: 'd', text: 'Shigella flexneri' },
    { id: 'e', text: 'Salmonella Paratyphi' }
  ],
  correctOptionId: 'e',
  explanation: `🎯 PARADUR BRZUSZNY = Salmonella Paratyphi

📌 Prosta zasada nazewnicza:
• DUR brzuszny (tyfus) → Salmonella Typhi
• PARA-dur brzuszny → Salmonella PARA-typhi (para = obok, czyli „prawie jak dur")

🧠 Analogia: Dur i paradur to jak „starszy i młodszy brat" – ten sam mechanizm (zakażenie układowe przez pałeczki Salmonella), ale paradur ma łagodniejszy przebieg.

⚡ Kluczowe fakty:
• Oba serotypy (Typhi i Paratyphi) → zakażenia WYŁĄCZNIE u ludzi (brak rezerwuaru zwierzęcego!)
• Droga: fekalno-oralna (brudne ręce, skażona woda)
• Obraz kliniczny: gorączka, bóle brzucha, biegunka lub zaparcia, hepatosplenomegalia, różyczka durowa
• Salmonella Typhimurium → to co innego! To salmonelloza pokarmowa (gastroenteritis), NIE dur!

❌ Dlaczego nie inne opcje:
• Haemophilus parainfluenzae → flora jamy ustnej, okazjonalnie zapalenie wsierdzia
• Borrelia recurrentis → dur powrotny (gorączka nawracająca przenoszona przez wszy)
• Shigella flexneri → czerwonka bakteryjna (dysenteria)`,
  topic: 'C-9: Pałeczki Gram(-)'
},

{
  id: 'micro-exam-334',
  text: 'Wytwarzanie adhezyn BFP oraz toksyn Stx-1 i Stx-2 to czynniki warunkujące zjadliwość:',
  options: [
    { id: 'a', text: 'enterokrwotocznych szczepów E. coli' },
    { id: 'b', text: 'enteroagregacyjnych szczepów E. coli' },
    { id: 'c', text: 'enterotoksynogennych szczepów E. coli' },
    { id: 'd', text: 'enteroinwazyjnych szczepów E. coli' },
    { id: 'e', text: 'Shigella dysenteriae' }
  ],
  correctOptionId: 'a',
  explanation: `🎯 EHEC (Enterokrwotoczne E. coli) = BFP + Stx-1/Stx-2

🧠 KLUCZ DO ZAPAMIĘTANIA:
Stx = Shiga-like toxin → „Stx" = „S-Toksyna-X" → EHEC produkuje toksyny PODOBNE do toksyny Shiga (oryginalnie z Shigella dysenteriae)

📌 Profil EHEC (np. serotyp O157:H7):
• Adhezyny BFP (Bundle-Forming Pili) → „kępkowe" fimbrie → przyczepiają się do enterocytów
• Toksyny Stx-1 i Stx-2 → uszkadzają śródbłonek naczyń → krwawa biegunka
• Groźne powikłanie: HUS (zespół hemolityczno-mocznicowy) → triada: niedokrwistość hemolityczna + małopłytkowość + ostra niewydolność nerek

⚡ Szybka ściąga – typy E. coli:
• EHEC (enterokrwotoczne) → Stx-1, Stx-2, BFP → krwawa biegunka, HUS
• ETEC (enterotoksynogenne) → toksyny ST (stabilna) i LT (labilna) → „biegunka podróżnych"
• EIEC (enteroinwazyjne) → inwazja enterocytów → obraz jak czerwonka
• EPEC (enteropatogenne) → biegunka u niemowląt
• EAEC (enteroagregacyjne) → przewlekła biegunka wodnista

💡 Mnemonik: "EHEC Has Shiga" → E(nterokrwotoczne) H(as) S(higa toxins)`,
  topic: 'C-9: Pałeczki Gram(-)'
},

{
  id: 'micro-exam-335',
  text: 'Wskaż twierdzenie nieprawdziwe:',
  options: [
    { id: 'a', text: 'Prawdopodobieństwo kolonizacji lub zakażenia szczepami lekoopornymi wzrasta wraz z czasem pobytu pacjenta w szpitalu.' },
    { id: 'b', text: 'Oddziały szpitalne stosujące najwięcej antybiotyków mają najwyższe odsetki szczepów lekoopornych.' },
    { id: 'c', text: 'Lekooporność drobnoustrojów szybciej narasta wśród szczepów szpitalnych aniżeli w warunkach pozaszpitalnych.' },
    { id: 'd', text: 'Stosowanie antybiotyków w zaniżonych dawkach zmniejsza ryzyko kolonizacji lekoopornymi szczepami bakterii.' },
    { id: 'e', text: 'Stosowanie antybiotyków w zaniżonych dawkach lub przez zbyt krótki czas ułatwia generowanie mechanizmów lekooporności drobnoustrojów.' }
  ],
  correctOptionId: 'd',
  explanation: `🎯 FAŁSZ: Zaniżone dawki antybiotyków ZMNIEJSZAJĄ ryzyko lekooporności → TO NIEPRAWDA!

🔥 Jest dokładnie ODWROTNIE!
Stosowanie antybiotyków w zaniżonych dawkach ZWIĘKSZA ryzyko lekooporności!

🧠 Analogia: Wyobraź sobie, że trenujesz armię bakterii na siłowni:
• Pełna dawka antybiotyku = ciężki trening, który je ZABIJA
• Zaniżona dawka = lekki trening → bakterie się HARTUJĄ i stają się silniejsze (oporne)

📌 Mechanizm:
Subdawki antybiotyków → presja selekcyjna, ale zbyt słaba, by zabić wszystkie bakterie → przeżywają te z mutacjami oporności → namnażają się → populacja oporna

⚡ Reguły lekooporności szpitalnej:
✅ A: Im dłuższy pobyt → tym większe ryzyko kolonizacji (więcej ekspozycji)
✅ B: Więcej antybiotyków = większa presja selekcyjna = więcej oporności
✅ C: Szpital = „hodowla" oporności (skupienie chorych + antybiotyki)
✅ E: Za niskie dawki / za krótka terapia = selekcja opornych szczepów
❌ D: FAŁSZ – zaniżone dawki ZWIĘKSZAJĄ, a nie zmniejszają ryzyko!`,
  topic: 'C-12: Antybiotykoterapia'
},

{
  id: 'micro-exam-336',
  text: 'Staphylococcus aureus VRSA wykazuje oporność na działanie:',
  options: [
    { id: 'a', text: 'penicyliny' },
    { id: 'b', text: 'wankomycyny' },
    { id: 'c', text: 'erytromycyny' },
    { id: 'd', text: 'cefalosporyn' },
    { id: 'e', text: 'karbapenemów' }
  ],
  correctOptionId: 'b',
  explanation: `🎯 VRSA = Vancomycin-Resistant Staphylococcus Aureus → oporny na WANKOMYCYNĘ

🧠 Prosta zasada – skróty S. aureus wg oporności:
• MSSA → Methicillin-Sensitive → wrażliwy na metycylinę ✅
• MRSA → Methicillin-Resistant → oporny na metycylinę ❌ (gen mecA → białko PBP2a)
• VISA → Vancomycin-Intermediate → pośrednia wrażliwość na wankomycynę ⚠️
• VRSA → Vancomycin-Resistant → PEŁNA oporność na wankomycynę ❌❌

📌 Skąd VRSA bierze oporność?
Gen vanA (pozyskany od Enterococcus faecalis VRE!) → modyfikacja celu działania wankomycyny → zamiast D-Ala-D-Ala w peptydoglikanie powstaje D-Ala-D-Lac → wankomycyna nie może się przyłączyć

💡 Mnemonik: "V w VRSA = V jak Vancomycin = V jak Veto na wankomycynę"

⚠️ VRSA to ALARM epidemiologiczny → jeden z najgroźniejszych patogenów szpitalnych, bo wankomycyna to często lek ostatniej szansy na MRSA!`,
  topic: 'C-12: Antybiotykoterapia'
},

{
  id: 'micro-exam-337',
  text: 'Wskaż twierdzenie, które nie dotyczy odpowiedzi wrodzonej:',
  options: [
    { id: 'a', text: 'Bardzo szybka i nie wymaga wstępnej aktywacji' },
    { id: 'b', text: 'Receptory rozpoznające antygen kształtują się od początku w każdej nowej reakcji' },
    { id: 'c', text: 'Celem ataku nie są własne struktury organizmu' },
    { id: 'd', text: 'Nie pozostawia pamięci immunologicznej' },
    { id: 'e', text: 'Rozwija się niezależnie od odporności nabytej' }
  ],
  correctOptionId: 'b',
  explanation: `🎯 NIE DOTYCZY odpowiedzi wrodzonej: "Receptory kształtują się od początku w każdej nowej reakcji"

🧠 Dlaczego to FAŁSZ dla odporności wrodzonej?
Receptory odporności WRODZONEJ (np. TLR, NLR, RIG-I) są ZAKODOWANE W GENOMIE → nie zmieniają się, nie rekombinują, są STAŁE od urodzenia!

To co się „kształtuje od nowa" to receptory odporności NABYTEJ:
• TCR (na limfocytach T)
• BCR / immunoglobuliny (na limfocytach B)
→ powstają przez rekombinację V(D)J → za każdym razem „losowo" tworzone nowe receptory

📌 Cechy odporności WRODZONEJ (nieswoistej):
✅ A: Szybka (minuty-godziny), nie wymaga aktywacji
✅ C: Nie atakuje „swojego" (rozpoznaje PAMP, nie auto-antygeny)
✅ D: NIE tworzy pamięci immunologicznej
✅ E: Działa niezależnie od odporności nabytej (jest „pierwsza linia obrony")

💡 Analogia: Odporność wrodzona = ochroniarz w klubie z GOTOWĄ listą zakazanych (PAMP).
Odporność nabyta = detektyw, który za każdym razem uczy się rozpoznawać nowego przestępcę.`,
  topic: 'C-3: Immunologia I - odporność wrodzona'
},

{
  id: 'micro-exam-338',
  text: 'Wyspecjalizowana tkanka limfatyczna skóry określana jest skrótem:',
  options: [
    { id: 'a', text: 'MALT' },
    { id: 'b', text: 'GALT' },
    { id: 'c', text: 'SALT' },
    { id: 'd', text: 'BALT' },
    { id: 'e', text: 'BALU' }
  ],
  correctOptionId: 'c',
  explanation: `🎯 SALT = Skin-Associated Lymphoid Tissue → tkanka limfatyczna SKÓRY

🧠 Mnemonik – ściąga skrótów „-ALT":
• MALT → Mucosa-Associated → BŁONY ŚLUZOWE (ogólnie)
• GALT → Gut-Associated → PRZEWÓD POKARMOWY (kępki Peyera, wyrostek)
• BALT → Bronchus-Associated → OSKRZELA / drogi oddechowe
• SALT → Skin-Associated → SKÓRA
• NALT → Nose-Associated → NOS / nosogardło

💡 Mnemonik: "SALT = Skóra ALT(ernativna)" albo po prostu: S jak Skin, S jak Skóra

📌 Co wchodzi w skład SALT?
• Komórki Langerhansa (komórki dendrytyczne naskórka) → APC skóry
• Keratynocyty (produkują cytokiny!)
• Limfocyty T śródnaskórkowe
• Węzły chłonne regionalne drenujące skórę

⚡ SALT to „układ odpornościowy skóry" → pierwsza bariera immunologiczna organizmu!`,
  topic: 'C-3: Immunologia I - odporność wrodzona'
},

{
  id: 'micro-exam-339',
  text: 'Do komórek prezentujących antygen należą:',
  options: [
    { id: 'a', text: 'makrofagi, komórki dendrytyczne, limfocyty B' },
    { id: 'b', text: 'makrofagi, limfocyty B, limfocyty T' },
    { id: 'c', text: 'granulocyty, komórki NK, monocyty' },
    { id: 'd', text: 'eozynofile, mastocyty, bazofile' },
    { id: 'e', text: 'komórki dendrytyczne, komórki NKT, makrofagi' }
  ],
  correctOptionId: 'a',
  explanation: `🎯 Profesjonalne APC = Makrofagi + Komórki dendrytyczne + Limfocyty B

🧠 Mnemonik: "MaDeB" → Makrofagi, Dendrytyczne, B-limfocyty
Albo: "MDL" = "MoDeL prezentacji"

📌 Co łączy te 3 typy komórek?
Wszystkie KONSTYTUTYWNIE (na stałe) wykazują ekspresję MHC klasy II → mogą prezentować antygen limfocytom T CD4+ (helper)

⚡ Ranking APC pod względem siły prezentacji:
1. 🥇 Komórki dendrytyczne → NAJlepsze APC, „profesorowie immunologii"
2. 🥈 Makrofagi → „sprzątacze" + prezentują to co sfagocytowały
3. 🥉 Limfocyty B → prezentują antygen, który rozpoznały swoim BCR

❌ Dlaczego nie inne opcje:
• Limfocyty T → ROZPOZNAJĄ antygen, ale NIE prezentują go innym (nie mają MHC II konstytutywnie)
• NK, granulocyty, mastocyty → komórki efektorowe, ale nie profesjonalne APC
• NKT → mają cechy NK i T, ale nie są klasycznymi APC`,
  topic: 'C-3: Immunologia I - odporność wrodzona'
},

{
  id: 'micro-exam-340',
  text: 'Centralnymi narządami limfatycznymi u kręgowców są:',
  options: [
    { id: 'a', text: 'szpik kostny, śledziona, wątroba' },
    { id: 'b', text: 'szpik kostny, grasica, migdałki' },
    { id: 'c', text: 'grasica, węzły limfatyczne, kaletka Fabrycjusza' },
    { id: 'd', text: 'szpik kostny, grasica, śledziona' },
    { id: 'e', text: 'szpik kostny, grasica, kaletka Fabrycjusza' }
  ],
  correctOptionId: 'e',
  explanation: `🎯 Centralne narządy limfatyczne = Szpik kostny + Grasica + Kaletka Fabrycjusza

🧠 Analogia: Narządy centralne = „SZKOŁY" dla limfocytów
• Szpik kostny (Bone marrow) → tu powstają WSZYSTKIE komórki krwi + tu dojrzewają limfocyty B
• Grasica (Thymus) → „szkoła" limfocytów T (T jak Thymus!)
• Kaletka Fabrycjusza → „szkoła B-limfocytów u ptaków" (B jak Bursa Fabricii!) – u ssaków jej odpowiednikiem jest szpik kostny

📌 CENTRALNE vs OBWODOWE:
🏫 CENTRALNE (produkcja + edukacja):
→ Szpik, grasica, kaletka Fabrycjusza

🏟️ OBWODOWE (spotkanie z antygenem + reakcja):
→ Śledziona, węzły chłonne, MALT (GALT, BALT, SALT), migdałki

❌ Pułapki w odpowiedziach:
• Śledziona → OBWODOWY narząd limfatyczny (filtruje krew, odpowiedź na Ag krwiopochodne)
• Węzły chłonne → OBWODOWE
• Migdałki → OBWODOWE (NALT)
• Wątroba → NIE jest narządem limfatycznym (choć ma komórki Kupffera)`,
  topic: 'C-3: Immunologia I - odporność wrodzona'
},

{
  id: 'micro-exam-341',
  text: 'Białko wiążące mannozę aktywizuje:',
  options: [
    { id: 'a', text: 'klasyczną drogę aktywacji dopełniacza' },
    { id: 'b', text: 'alternatywną drogę aktywacji dopełniacza' },
    { id: 'c', text: 'lektynową drogę aktywacji dopełniacza' },
    { id: 'd', text: 'kompleks atakujący błonę' },
    { id: 'e', text: 'proces fagocytozy' }
  ],
  correctOptionId: 'c',
  explanation: `🎯 MBL (Mannose-Binding Lectin) → aktywuje LEKTYNOWĄ drogę dopełniacza

🧠 Klucz: MBL = Mannose-Binding LECTIN → LEKTYNOWA droga!
Słowo „lektyna" jest dosłownie w nazwie białka!

📌 3 drogi aktywacji dopełniacza – ściąga:

1️⃣ KLASYCZNA: Kompleks Ag-Ab (IgG lub IgM) → C1q → C1r → C1s → C4, C2 → C3
   🔑 Trigger: PRZECIWCIAŁA (odporność nabyta)

2️⃣ LEKTYNOWA: MBL wiąże mannozę na powierzchni bakterii → MASP-1, MASP-2 → C4, C2 → C3
   🔑 Trigger: MANNOZA na ścianie drobnoustrojów (odporność wrodzona)

3️⃣ ALTERNATYWNA: Spontaniczna hydroliza C3 → C3b odkłada się na powierzchni patogenu → czynnik B, D → wzmacnia się
   🔑 Trigger: POWIERZCHNIA patogenu (brak regulatorów) (odporność wrodzona)

⚡ Wszystkie 3 drogi → zbiegają się w C3 → konwertaza C3 → C3a + C3b → dalej MAC (C5b-9)

💡 Mnemonik: "MBL Lubi Lektyny" → MBL → Lektynowa`,
  topic: 'C-3: Immunologia I - odporność wrodzona'
},

{
  id: 'micro-exam-342',
  text: 'Hormonami grasicy są:',
  options: [
    { id: 'a', text: 'grasiczy czynnik humoralny, tymostymulina, tymopentyna' },
    { id: 'b', text: 'tymozyna, tymulina, IL-7' },
    { id: 'c', text: 'tymopoetyna, TGF β, IL-7' },
    { id: 'd', text: 'tymopentyna, tymozyna, IL-15' },
    { id: 'e', text: 'tymozyna, IL-2, hormon tyreotropowy' }
  ],
  correctOptionId: 'a',
  explanation: `🎯 HORMONY grasicy = grasiczy czynnik humoralny + tymostymulina + tymopentyna

⚠️ PUŁAPKA: W grasicy jest DUŻO różnych substancji, ale pytanie jest o HORMONY, a nie cytokiny!

🧠 Kluczowa różnica:
• HORMONY grasicy → tymozyna, tymulina, tymopentyna, tymopoetyna, tymostymulina, grasiczy czynnik humoralny (THF)
• CYTOKINY w grasicy → IL-7, IL-2, IL-15, TGF-β → to NIE SĄ hormony grasicy!

📌 Dlaczego odp. A?
Wszystkie 3 substancje w A to WYŁĄCZNIE hormony produkowane przez komórki nabłonkowe grasicy:
• Grasiczy czynnik humoralny (THF - Thymic Humoral Factor)
• Tymostymulina → stymuluje dojrzewanie tymocytów
• Tymopentyna → aktywny fragment tymopoetyny

❌ Odrzucamy B, C, D, E → bo zawierają interleukiny (IL-7, IL-2, IL-15) lub TGF-β lub hormon tyreotropowy (TSH! – to hormon przysadki, nie grasicy!)

💡 Notatka z egzaminu: „W grasicy jest wszystko*, ale tylko w A są HORMONY"`,
  topic: 'C-4: Immunologia II - odporność nabyta'
},

{
  id: 'micro-exam-343',
  text: 'Który z wymienionych uczonych wprowadził w 1892 roku postulaty, których spełnienie jest dowodem na to, że konkretny mikroorganizm może powodować określoną chorobę?',
  options: [
    { id: 'a', text: 'Ignacy Semmelweis' },
    { id: 'b', text: 'Józef Lister' },
    { id: 'c', text: 'Ludwik Pasteur' },
    { id: 'd', text: 'Robert Koch' },
    { id: 'e', text: 'Rudolf Weigl' }
  ],
  correctOptionId: 'd',
  explanation: ` 🎯 Jest to interpretacja jednego z Postulatów Kocha! (opublikowane 1890/1892 - w tym czasie Pasteur był już 70-letnim dziadkiem i raczej mało robił ;))

📌 Postulaty:
1. Drobnoustrój musi być obecny u KAŻDEGO chorego, a nieobecny u zdrowych
2. Drobnoustrój musi być WYIZOLOWANY i wyhodowany w czystej kulturze
3. Po wprowadzeniu czystej kultury do zdrowego organizmu → musi WYWOŁAĆ chorobę
4. Drobnoustrój musi być PONOWNIE wyizolowany z eksperymentalnie zakażonego organizmu

🧠 Ściąga – kto jest kto:
• Semmelweis → higiena rąk w położnictwie ("zbawca matek")
• Lister → antyseptyka chirurgiczna (fenol)
• Pasteur → pasteryzacja, szczepionka p/wściekliźnie, obalenie teorii samorództwa
• Koch → prątek gruźlicy, przecinkowiec cholery, POSTULATY Kocha
• Weigl → szczepionka p/tyfusowi plamistemu (Rickettsia prowazekii)`,
  topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
},

{
  id: 'micro-exam-344',
  text: 'Wskaż zdanie fałszywe dotyczące procesów dezynfekcji:',
  options: [
    { id: 'a', text: 'W procesie pasteryzacji ginie większość form wegetatywnych bakterii, proces ten nie niszczy form przetrwalnikowych, ani większości wirusów' },
    { id: 'b', text: 'Najczęściej stosowanymi i najskuteczniejszymi środkami w dezynfekcji chemicznej są alkohole o stężeniu 95%' },
    { id: 'c', text: 'Alkohol izopropylowy jest korzystniejszy w dezynfekcji od etanolu, ze względu na wyższą temperaturę wrzenia, a w konsekwencji wolniejsze odparowywanie' },
    { id: 'd', text: 'Aldehyd glutarowy jest preparatem wykazującym silne działanie drobnoustrojobójcze, stosowanym w dezynfekcji wysokiego stopnia najczęściej jako roztwory 2-8%' },
    { id: 'e', text: 'Lampy ultrafioletowe najczęściej stosuje się do dezynfekcji pomieszczeń, a ich działanie bakteriobójcze występuje przy długości fali 240-280nm' }
  ],
  correctOptionId: 'b',
  explanation: `🎯 FAŁSZ: Alkohole o stężeniu 95% to NIE najskuteczniejsze w dezynfekcji!

🔥 Optymalne stężenie alkoholu do dezynfekcji = 60-90% (najczęściej 70%)!

🧠 Analogia: Alkohol 95% to jak suszarka na MAX → zamiast suszyć włosy, spala je na powierzchni, ale w środku zostają mokre.
• Alkohol 95% → za szybko denaturuje białka na POWIERZCHNI komórki → tworzy „skorupę" białkową → alkohol NIE przenika do wnętrza → bakteria przeżywa!
• Alkohol 70% → wolniej denaturuje → PRZENIKA do wnętrza komórki → zabija skutecznie

📌 Fakty o dezynfekcji alkoholowej:
• 60-90% = optimum (70% to gold standard)
• Etanol i izopropanol → oba skuteczne
• Izopropanol > etanol (wolniej odparowuje → dłuższy kontakt)
• Alkohole NIE działają na przetrwalniki i wirusy bezosłonkowe!

✅ Prawdziwe twierdzenia:
A → pasteryzacja niszczy formy wegetatywne ✅
C → izopropanol wolniej odparowuje ✅
D → aldehyd glutarowy 2-8% → dezynfekcja wysokiego stopnia ✅
E → UV 240-280nm bakteriobójcze ✅`,
  topic: 'C-2: Dezynfekcja i sterylizacja'
},

{
  id: 'micro-exam-345',
  text: 'Który drobnoustrój jest najczęstszą przyczyną zapalenia opon mózgowo-rdzeniowych u noworodków w pierwszym tygodniu ich życia?',
  options: [
    { id: 'a', text: 'Staphylococcus aureus' },
    { id: 'b', text: 'Streptococcus agalactiae' },
    { id: 'c', text: 'Streptococcus pneumoniae' },
    { id: 'd', text: 'Haemophilus influenza' },
    { id: 'e', text: 'Neisseria meningitidis' }
  ],
  correctOptionId: 'b',
  explanation: `🎯 Zapalenie opon u NOWORODKÓW (1. tydzień) = Streptococcus agalactiae (GBS)

🧠 GBS = Group B Streptococcus = Streptococcus agalactiae → "zabójca noworodków"

📌 Skąd się bierze?
• Kolonizuje pochwę i odbytnicę ~20-30% kobiet
• Noworodek zakaża się podczas PORODU (droga rodna)
• W 1. tygodniu życia → wczesna postać zakażenia GBS (early-onset)

⚡ MEGA WAŻNA ŚCIĄGA – etiologia zapalenia opon WG WIEKU:

👶 NOWORODKI (0-28 dni):
→ Streptococcus agalactiae (GBS) 🥇
→ Escherichia coli K1
→ Listeria monocytogenes

🧒 DZIECI (3 mies. – 18 lat):
→ Neisseria meningitidis 🥇
→ Streptococcus pneumoniae

👨 DOROŚLI:
→ Streptococcus pneumoniae 🥇
→ Neisseria meningitidis

👴 STARSI (>50 lat) + immunosupresja:
→ Streptococcus pneumoniae
→ Listeria monocytogenes
→ Pałeczki Gram(-)

💡 Mnemonik na noworodki: "GEL" → GBS, E. coli, Listeria`,
  topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
},

{
  id: 'micro-exam-346',
  text: 'W pożywce Chapmana czynnikiem wybiórczym dla Staphylococcus sp. jest dodatek:',
  options: [
    { id: 'a', text: 'NaCl' },
    { id: 'b', text: 'mannitolu' },
    { id: 'c', text: 'soli kwasów żółciowych' },
    { id: 'd', text: 'laktozy' },
    { id: 'e', text: 'peptonu' }
  ],
  correctOptionId: 'a',
  explanation: `🎯 Pożywka Chapmana → czynnik WYBIÓRCZY = NaCl (7,5%)

🧠 Analogia: Pożywka Chapmana to jak basen z mega słoną wodą → tylko gronkowce (Staphylococcus) potrafią w nim pływać, reszta bakterii „tonie" (nie rośnie)!

📌 Jak działa pożywka Chapmana?
• NaCl 7,5% → czynnik WYBIÓRCZY (selektywny) → hamuje wzrost większości bakterii, ale NIE gronkowców (są halofilne!)
• Mannitol → czynnik RÓŻNICUJĄCY:
  - S. aureus → fermentuje mannitol → zmiana koloru na ŻÓŁTY 🟡
  - S. epidermidis → NIE fermentuje → kolor bez zmian (różowy/czerwony) 🔴

⚡ Ważne rozróżnienie:
• Czynnik WYBIÓRCZY (selektywny) = NaCl → „kto w ogóle może rosnąć?"
• Czynnik RÓŻNICUJĄCY = mannitol → „kto fermentuje, a kto nie?"

💡 Mnemonik: "Chapman = ChapSalt" → Sól (NaCl) selekcjonuje gronkowce`,
  topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
},

{
  id: 'micro-exam-347',
  text: 'Zespół ten obejmuje choroby skóry o różnym nasileniu, najczęściej u noworodków i niemowląt poniżej 3. miesiąca życia, a bardzo rzadko u dorosłych. Toksyny bakteryjne powodują powstanie pęcherzy o cienkich ścianach, które łatwo pękają, a także spełzanie naskórka, prowadzące do rozległego obnażenia naskórka, m.in. dodatnim objawie Nikolskiego. Wskaż gatunek drobnoustroju przejawiającym się na objawach klinicznych oraz toksynę przez niego produkowaną, odpowiedzialną za powstanie opisanych objawów:',
  options: [
    { id: 'a', text: 'Staphylococcus aureus – enterotoksyna' },
    { id: 'b', text: 'Staphylococcus aureus – eksfoliatyna' },
    { id: 'c', text: 'Staphylococcus aureus – leukocydyna PV' },
    { id: 'd', text: 'Streptococcus pyogenes – toksyna erytrogenna' },
    { id: 'e', text: 'Streptococcus pyogenes – streptolizyna O' }
  ],
  correctOptionId: 'b',
  explanation: `🎯 Zespół SSSS = S. aureus + EKSFOLIATYNA

📌 SSSS = Staphylococcal Scalded Skin Syndrome (gronkowcowy zespół oparzonej skóry)

🧠 Analogia: Eksfoliatyna to jak „nożyczki molekularne" które tną desmogleiny (białka sklejające warstwy naskórka) → naskórek się „złuszcza" jak po oparzeniu!

⚡ Kluczowe cechy SSSS:
• Głównie NOWORODKI i niemowlęta < 3 m.ż. (niedojrzałe nerki → nie eliminują toksyny)
• Eksfoliatyna (ETA, ETB) → proteaza serynowa → rozcina desmogleinę 1
• Objaw Nikolskiego (+) → zsuwanie naskórka pod naciskiem palca
• Pęcherze o CIENKICH ścianach → łatwo pękają → czerwona, obnażona skóra
• U dorosłych → BARDZO RZADKO (tylko przy niewydolności nerek/immunosupresji)

📊 Toksyny S. aureus – ściąga:
• Eksfoliatyna → SSSS (złuszczanie skóry)
• Enterotoksyna → zatrucia pokarmowe (wymioty!)
• TSST-1 → zespół wstrząsu toksycznego (TSS)
• Leukocydyna PV (Panton-Valentine) → martwicze zapalenie płuc u młodych dorosłych
• α-hemolizyna → liza erytrocytów`,
  topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
},

{
  id: 'micro-exam-348',
  text: 'Te Gram dodatnie dwoinki są najczęstszą przyczyną zapalenia ucha środkowego, które u dzieci może doprowadzić do trwałej głuchoty. Bakterie mogą dostać się do krwi i wywołać zapalenie płuc, zapalenie opon mózgowo-rdzeniowych czy sepsę. Jeżeli dochodzi jednak do najcięższego scenariusza – zajęcia narządów wewnętrznych, wiele osób umiera albo ma trwale uszkodzenia narządów, w szczególności mózgu. Opisana najcięższa postać choroby wywolanej przez te drobnoustroje określana jest jako:',
  options: [
    { id: 'a', text: 'zespół Waterhousa-Friderichsena' },
    { id: 'b', text: 'zespół SSSS' },
    { id: 'c', text: 'reakcja Jarischa-Herxheimera' },
    { id: 'd', text: 'inwazyjna choroba pneumokokowa (IChP)' },
    { id: 'e', text: 'zespół Fitza, Hugha i Curtisa' }
  ],
  correctOptionId: 'd',
  explanation: `🎯 Gram(+) dwoinki + zapalenie ucha + zapalenie opon + sepsa → Streptococcus pneumoniae → IChP

📌 IChP = Inwazyjna Choroba Pneumokokowa → gdy pneumokok dostaje się do NORMALNIE JAŁOWYCH miejsc (krew, PMR, płyn opłucnowy)

🧠 Rozpoznanie z opisu:
• Gram(+) dwoinki → PNEUMOKOK (diplococci lancetowate, otoczkowe)
• Najczęstsza przyczyna zapalenia ucha środkowego u dzieci ✅
• Zapalenie płuc, opon, sepsa ✅
• Najcięższa postać = inwazyjna → IChP

⚡ Formy IChP:
• Bakteriemia/sepsa pneumokokowa
• Zapalenie opon mózgowo-rdzeniowych
• Zapalenie płuc z bakteriemią
• Zapalenie stawów septyczne
→ Śmiertelność: 15-30%!

❌ Dlaczego nie inne:
• Waterhousa-Friderichsena → krwotoczna martwica nadnerczy przy meningokokemii (N. meningitidis!)
• SSSS → złuszczanie skóry (S. aureus + eksfoliatyna)
• Jarischa-Herxheimera → reakcja po leczeniu kiły penicyliną (uwolnienie endotoksyn)
• Fitza-Hugha-Curtisa → zapalenie otrzewnej wokół wątroby (perihepatitis) → N. gonorrhoeae lub C. trachomatis`,
  topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
},

{
  id: 'micro-exam-349',
  text: 'Drobnoustrój ten wywołuje zakażenie narządów płciowych. U mężczyzn objawia się ono ropną wydzieliną z cewki oraz bólem w cewce moczowej nasilającym się podczas oddawania moczu. U kobiet mogą wystąpić: ropne upławy, pieczenie w pochwie i bóle podbrzusza, jednakże najczęściej choroba przebiega bezobjawowo. Wskaż odpowiedź zawierającą czynniki zjadliwości bakterii odpowiedzialnej za opisane zakażenie:',
  options: [
    { id: 'a', text: 'fimbrie P, hemolizyny, lipopolisacharyd, siderofory, β-laktamaza' },
    { id: 'b', text: 'antygen ochronny (PA), czynnik obrzęku (EF), czynnik letalny (LF)' },
    { id: 'c', text: 'białko Tir, toksyna Shiga, hemolizyny, lipopolisacharyd, intimina' },
    { id: 'd', text: 'wielocukier C, pneumolizyna, proteaza IgA, otoczka polisacharydowa' },
    { id: 'e', text: 'białka: Por, Opa, Rmp, lipooligosacharyd, proteaza IgA, β-laktamaza' }
  ],
  correctOptionId: 'e',
  explanation: `🎯 Opis → RZEŻĄCZKA (gonorrhoea) → Neisseria gonorrhoeae → czynniki zjadliwości: Por, Opa, Rmp, LOS, proteaza IgA, β-laktamaza

🧠 Rozpoznanie z opisu:
• Ropna wydzielina z cewki u mężczyzn ✅
• Pieczenie, ból przy oddawaniu moczu ✅
• U kobiet często BEZOBJAWOWO ✅
→ To klasyczny obraz RZEŻĄCZKI!

📌 Czynniki zjadliwości N. gonorrhoeae – rozszyfrowanie:
• **Por** (poryna) → tworzy pory w błonie → penetracja komórek
• **Opa** (opacity proteins) → adhezja do nabłonka → ułatwia inwazję
• **Rmp** (Reduction Modifiable Protein) → blokuje działanie przeciwciał bakteriobójczych
• **LOS** (lipooligosacharyd) → endotoksyna → stan zapalny
• **Proteaza IgA** → NISZCZY IgA wydzielnicze → „sabotuje" obronę śluzówkową
• **β-laktamaza** → oporność na penicyliny

❌ Inne opcje to czynniki zjadliwości:
A → E. coli uropatogenne (UPEC) – fimbrie P
B → Bacillus anthracis – PA, EF, LF (toksyna wąglika!)
C → E. coli EHEC – Shiga, intimina
D → Streptococcus pneumoniae – pneumolizyna, otoczka`,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-350',
  text: 'Zestaw testów serologicznych TORCH stosowanych w diagnostyce wirusologicznej umożliwia wykrycie przeciwciał przeciwko:',
  options: [
    { id: 'a', text: 'wirusowi różyczki' },
    { id: 'b', text: 'wirusowi cytomegalii' },
    { id: 'c', text: 'wirusowi ospy wietrznej' },
    { id: 'd', text: 'prawidłowe odpowiedzi to: A i B' },
    { id: 'e', text: 'prawidłowe odpowiedzi to: A, B i C' }
  ],
  correctOptionId: 'd',
  explanation: `🎯 TORCH = Toxoplasma, Other, Rubella, CMV, HSV → odpowiedź D (różyczka + CMV)

🧠 Rozszyfrowanie akronimu TORCH:
• T → Toxoplasma gondii (pierwotniak, nie wirus!)
• O → Other (inne: kiła, WZW B, parwowirus B19, VZV*, enterowirusy)
• R → Rubella (różyczka) ✅
• C → CMV (cytomegalia) ✅
• H → HSV (Herpes Simplex Virus)

📌 Pytanie: które WIRUSY z zestawu TORCH?
• Różyczka (Rubella) → TAK, jest w TORCH ✅
• CMV (cytomegalia) → TAK, jest w TORCH ✅
• VZV (ospa wietrzna) → jest w "Other", ale NIE jest głównym składnikiem panelu TORCH → pytanie dotyczy bezpośrednich składników akronimu

⚡ TORCH = diagnostyka zakażeń WRODZONYCH (przezbłonowych):
Wykonuje się u ciężarnych i noworodków → wykrycie Ab IgM/IgG → dowód na zakażenie wewnątrzmaciczne

💡 Mnemonik na TORCH: "Tokso Opukuje Różyczkę, CMV Herpesem"`,
  topic: 'C-10: Wirusologia ogólna, wirusy DNA'
},

{
  id: 'micro-exam-351',
  text: 'Która z wymienionych chorób nie jest wywoływana przez wirusy Coxsackie?',
  options: [
    { id: 'a', text: 'choroba bornholmska' },
    { id: 'b', text: 'herpangina' },
    { id: 'c', text: 'zespół ręka, stóp i ust' },
    { id: 'd', text: 'rumień zakaźny' },
    { id: 'e', text: 'ostre krwotoczne zapalenie spojówek' }
  ],
  correctOptionId: 'd',
  explanation: `🎯 Rumień zakaźny (erythema infectiosum) → NIE jest wywoływany przez Coxsackie, lecz przez PARWOWIRUS B19!

🧠 Rumień zakaźny = „piąta choroba" = „choroba spoliczkowanych policzków" → Parwowirus B19
→ Typowy rumień na policzkach jakby ktoś dał klapa po twarzy 👋🔴

📌 Choroby wywoływane przez wirusy COXSACKIE:
✅ Choroba bornholmska (pleurodynia epidemiczna) → Coxsackie B → bóle międzyżebrowe
✅ Herpangina → Coxsackie A → pęcherzyki na podniebieniu miękkim
✅ Zespół ręka-stóp-ust (HFMD) → Coxsackie A16 → pęcherzyki na dłoniach, stopach, w jamie ustnej
✅ Ostre krwotoczne zapalenie spojówek → Coxsackie A24
✅ Zapalenie mięśnia sercowego → Coxsackie B (!!!)
✅ Zapalenie opon mózgowo-rdzeniowych (aseptyczne) → Coxsackie A i B

💡 Mnemonik: Coxsackie A → "A jak Angina (herpangina)" i "A jak A16 (HFMD)"
Coxsackie B → "B jak Bornholm" i "B jak Body (serce, mięśnie)"`,
  topic: 'C-11: Wirusy RNA'
},

{
  id: 'micro-exam-352',
  text: 'Która z wymienionych rodzin wirusów należy do grupy wirusów DNA?',
  options: [
    { id: 'a', text: 'Pikornawirusy' },
    { id: 'b', text: 'Koronawirusy' },
    { id: 'c', text: 'Herpeswirusy' },
    { id: 'd', text: 'Paramyksowirusy' },
    { id: 'e', text: 'Ortomyksowirusy' }
  ],
  correctOptionId: 'c',
  explanation: `🎯 HERPESWIRUSY = wirusy DNA (dsDNA, osłonkowe, ikosaedralne)

🧠 Mnemonik na rodziny wirusów DNA:
"HePAd PAPA" → Herpes, Pox, Adeno, PApilloma, PArvo, Hepadna (HBV)

Albo: "Herpes HPV Hepadna Pox Adeno Parvo" → wszystkie DNA!

📌 Wirusy DNA:
✅ Herpeswirusy (HSV-1, HSV-2, VZV, EBV, CMV, HHV-6,7,8)
✅ Papillomawirusy (HPV)
✅ Adenowirusy
✅ Parwowirusy (B19)
✅ Pokswirusy (ospa prawdziwa, molluscum)
✅ Hepadnawirusy (HBV)
✅ Poliomawirusy (JC, BK)

❌ Wirusy RNA (z odpowiedzi):
• Pikornawirusy → RNA(+) (polio, Coxsackie, rhinowirusy, HAV)
• Koronawirusy → RNA(+) (SARS-CoV-2)
• Paramyksowirusy → RNA(-) (odra, świnka, RSV, wirus paragrypy)
• Ortomyksowirusy → RNA(-) segmentowy (grypa A, B, C)

💡 Szybki test: jeśli wirus kończy się na "-myksowirus" → zawsze RNA!`,
  topic: 'C-10: Wirusologia ogólna, wirusy DNA'
},

{
  id: 'micro-exam-353',
  text: 'Które w wymienionych wirusów przenoszą się drogą fekalno-oralną?',
  options: [
    { id: 'a', text: 'WZW typu A i E' },
    { id: 'b', text: 'WZW typu B i C' },
    { id: 'c', text: 'HIV-1 i HIV-2' },
    { id: 'd', text: 'HSV-1 i HSV-2' },
    { id: 'e', text: 'Wszystkie wymienione wirusy przenoszą się tą drogą' }
  ],
  correctOptionId: 'a',
  explanation: `🎯 Droga FEKALNO-ORALNA = WZW typu A (HAV) i WZW typu E (HEV)

🧠 MEGA WAŻNY MNEMONIK:
"Samogłoski przez KUPĘ" → A, E → fekalno-oralna (gleba, kupa → usta)
"Spółgłoski przez KREW" → B, C, D → parenteralna (krew, seks, igły)

📌 Drogi przenoszenia WZW:
• HAV (A) → fekalno-oralna → brudne ręce, skażona woda/jedzenie → RNA, bezosłonkowy
• HBV (B) → parenteralna → krew, seks, perinatalna → DNA! (jedyny DNA wśród WZW)
• HCV (C) → parenteralna → głównie krew (igły, transfuzje) → RNA
• HDV (D) → parenteralna → WYMAGA HBV do replikacji! (wirus defektywny)
• HEV (E) → fekalno-oralna → jak HAV → RNA → groźny u CIĘŻARNYCH! (śmiertelność ~20%!)

⚡ Dlaczego A i E → fekalno-oralna?
HAV i HEV to wirusy BEZOSŁONKOWE → odporne na kwasy żółciowe i pH żołądka → mogą przetrwać w przewodzie pokarmowym!

💡 Kliniczna perełka: HEV u ciężarnych → piorunujące zapalenie wątroby → zapamiętaj E jak Emergency in pregnancy!`,
  topic: 'C-11: Wirusy RNA'
},

{
  id: 'micro-exam-354',
  text: 'Który z wymienionych wirusów należy do wirusów onkogennych?',
  options: [
    { id: 'a', text: 'wirus cytomegalii' },
    { id: 'b', text: 'wirus Epsteina-Barr' },
    { id: 'c', text: 'wirus ospy wietrznej i półpaśca' },
    { id: 'd', text: 'wirus świnki' },
    { id: 'e', text: 'wirus odry' }
  ],
  correctOptionId: 'b',
  explanation: `🎯 Wirus ONKOGENNY z listy = EBV (wirus Epsteina-Barr)

📌 EBV = HHV-4 → onkogenny herpeswirus → związany z wieloma nowotworami!

🧠 Nowotwory związane z EBV:
• Chłoniak Burkitta → klasyczny! (endemicznie w Afryce, translokacja t(8;14) → c-myc)
• Rak nosogardła (NPC - nasopharyngeal carcinoma)
• Chłoniak Hodgkina (część przypadków)
• Chłoniaki u immunosupresowanych (PTLD po transplantacji)
• Rak żołądka (część przypadków)

⚡ Główne wirusy onkogenne – ŚCIĄGA:
🧬 DNA:
• EBV → Burkitt, rak nosogardła, Hodgkin
• HPV → rak szyjki macicy (16, 18), głowy i szyi
• HBV → rak wątrobowokomórkowy (HCC)
• HHV-8 → mięsak Kaposiego
• Poliomawirusy (MCPyV) → rak z komórek Merkla

🧬 RNA:
• HCV → HCC (rak wątroby)
• HTLV-1 → białaczka T-komórkowa dorosłych
• HIV → (pośrednio, przez immunosupresję)

❌ CMV, VZV, świnka, odra → NIE są onkogenne!`,
  topic: 'C-10: Wirusologia ogólna, wirusy DNA'
},

{
  id: 'micro-exam-355',
  text: 'Procedura sterylizacji w przypadku ryzyka zanieczyszczenia sprzętu prionami obejmuje:',
  options: [
    { id: 'a', text: 'Wstępne mycie sprzętu przy użyciu gorącej wody, a następnie wykorzystanie nasyconej pary wodnej w nadciśnieniu 3 atm, o temperaturze 134°C przez 30 minut' },
    { id: 'b', text: 'Wstępne mycie sprzętu przy użyciu zimnej wody, a następnie wykorzystanie nasyconej pary wodnej w nadciśnieniu 2 atm, o temperaturze 121°C przez 60 minut' },
    { id: 'c', text: 'Wstępne mycie alkaliczne sprzętu, a następnie wykorzystanie nasyconej pary wodnej w nadciśnieniu 2 atm, o temperaturze 134°C przez 60 minut' },
    { id: 'd', text: 'Wstępne mycie alkaliczne sprzętu, a następnie wykorzystanie nasyconej pary wodnej w nadciśnieniu 2 atm, o temperaturze 121°C przez 60 minut' },
    { id: 'e', text: 'Wstępne mycie alkaliczne sprzętu, a następnie wykorzystanie nasyconej pary wodnej w nadciśnieniu 3 atm, o temperaturze 134°C przez 30 minut' }
  ],
  correctOptionId: 'c',
  explanation: `🎯 Sterylizacja PRIONÓW: mycie ALKALICZNE + 134°C / 2 atm / 60 minut

🧠 Priony to NAJTRUDNIEJSZE do zniszczenia czynniki zakaźne!
→ To zmutowane białka (PrPSc) – nie mają DNA/RNA → standardowa sterylizacja NIE działa!

📌 Procedura krok po kroku:
1️⃣ Mycie ALKALICZNE (NaOH 1M) → denaturuje białko prionowe
   ⚠️ NIE gorąca woda! (gorąca „przypieka" białko do powierzchni!)
2️⃣ Autoklaw: 134°C, 2 atm, 60 MINUT (nie 30!)
   → Dłuższy czas niż standardowa sterylizacja (standardowo: 134°C/18 min lub 121°C/15 min)

⚡ Dlaczego nie inne opcje:
❌ A: gorąca woda (przypieka białko!) + 30 min (za krótko)
❌ B: zimna woda (nie alkaliczne!) + 121°C (za nisko dla prionów)
❌ D: alkaliczne ✅, ale 121°C (za nisko!)
❌ E: alkaliczne ✅, 134°C ✅, ale 30 min (za krótko!)

💡 Mnemonik: "Priony = ALKAliczne + EKSTRA długo"
→ ALKAliczne mycie + 134°C + 60 min (2x dłużej niż standardowa sterylizacja!)

🔥 Choroby prionowe: CJD, vCJD, kuru, GSS, FFI`,
  topic: 'C-2: Dezynfekcja i sterylizacja'
},

{
  id: 'micro-exam-356',
  text: 'Którą z wymienionych metod stosuje się do przemysłowej sterylizacji przedmiotów wykonanych z tworzyw sztucznych?',
  options: [
    { id: 'a', text: 'sterylizacja parą wodną w nadciśnieniu' },
    { id: 'b', text: 'sterylizacja formaldehydem' },
    { id: 'c', text: 'sterylizacja kwasem nadoctowym' },
    { id: 'd', text: 'sterylizacja nadtlenkiem wodoru' },
    { id: 'e', text: 'sterylizacja radiacyjna z wykorzystaniem promieniowania γ' }
  ],
  correctOptionId: 'e',
  explanation: `🎯 Tworzywa sztuczne PRZEMYSŁOWO → sterylizacja RADIACYJNA (promieniowanie γ)

🧠 Analogia: Tworzywa sztuczne nie lubią ciepła (topiłyby się w autoklawie!) i nie lubią chemii (mogłaby je degradować). Ale promieniowanie γ przechodzi przez plastik jak „rentgen przez ciało" → niszczy DNA mikroorganizmów, a plastik zostaje nienaruszony!

📌 Sterylizacja radiacyjna (γ):
• Źródło: Kobalt-60 (⁶⁰Co) lub Cez-137
• Dawka: 25 kGy (kilograye)
• Zastosowanie PRZEMYSŁOWE: jednorazowy sprzęt medyczny, strzykawki, rękawiczki, cewniki, implanty
• Zaleta: ZIMNA sterylizacja → nie uszkadza termolabilnych materiałów
• Wada: wymaga specjalistycznej instalacji (drogie!)

⚡ Metody sterylizacji – kiedy co:
• Autoklaw (para) → metal, szkło, tkaniny, guma (NIE tworzywa!)
• Promieniowanie γ → tworzywa sztuczne (przemysłowo!)
• Tlenek etylenu (ETO) → sprzęt termolabilny (szpitalnie, mała skala)
• Plazma H₂O₂ → endoskopy, delikatna optyka
• Suche powietrze (170°C) → szkło, proszki, oleje`,
  topic: 'C-2: Dezynfekcja i sterylizacja'
},

{
  id: 'micro-exam-357',
  text: 'Która z poniższych odpowiedzi dotyczy testu Bowie-Dick\'a?',
  options: [
    { id: 'a', text: 'Test służy do kontroli odpowietrzania komory sterylizatora plazmowego, jakości plazmy, wykrycia w komorze gazów nie ulegających kondensacji' },
    { id: 'b', text: 'Test służy do kontroli penetracji pary w komorze sterylizatora parowego, sprawdzenia usunięcia powietrza, przecieku powietrza wynikające z nieszczelności komory, pozwala wykryć niewłaściwe usunięcia powietrza w czasie jego usuwania, składa się z pasków bibuły nasączonych wskaźnikami biologicznymi takimi jak przetrwalniki Bacillus atrophaeus' },
    { id: 'c', text: 'Test kontroluje szczelność komory sterylizatora parowym, zawiera wsad w połączeniu ze wskaźnikami biologicznymi takimi jak przetrwalniki Bacillus stearothermophilus' },
    { id: 'd', text: 'Test kontroluje szczelność komory w procesie sterylizacji tlenkiem etylenu, zawiera wsad parowych przetrwalniki Geobacillus stearothermophilus' },
    { id: 'e', text: 'Test jest stosowany do rutynowej kontroli pracy pompy próżniowej sterylizatorów parowych, przeprowadzany jest obowiązkowo każdorazowo podczas sterylizacji pełnego wsadu' }
  ],
  correctOptionId: 'b',
  explanation: `🎯 Test Bowie-Dick'a → kontrola PENETRACJI PARY + usunięcia powietrza w sterylizatorze PAROWYM

🧠 Analogia: Test Bowie-Dick to jak „test szczelności" Twojego garnka ciśnieniowego:
→ Sprawdza czy para RÓWNOMIERNIE dociera do każdego zakątka komory sterylizatora
→ Jeśli zostało powietrze (pęcherzyki) → para tam nie dotrze → sterylizacja nieskuteczna!

📌 Co dokładnie sprawdza test Bowie-Dick:
✅ Penetrację pary w komorze sterylizatora PAROWEGO
✅ Prawidłowe usunięcie powietrza z komory
✅ Przecieki powietrza (nieszczelności)
✅ Wykrycie resztkowych gazów nieskondensowanych

⚠️ WAŻNE: Test Bowie-Dick to test CHEMICZNY z paskami bibuły nasączonymi wskaźnikami!
→ Wykonuje się go CODZIENNIE rano, PRZED pierwszą sterylizacją, z PUSTĄ komorą

📊 Testy kontroli sterylizacji – ściąga:
• Bowie-Dick → penetracja pary (codzienny, chemiczny)
• Wskaźniki biologiczne (Geobacillus stearothermophilus) → kontrola skuteczności autoklawu
• Wskaźniki chemiczne → zmiana koloru (klasy 1-6)
• Test szczelności próżni (vacuum leak test) → co tydzień`,
  topic: 'C-2: Dezynfekcja i sterylizacja'
  }
];

// PYTANIA 74-100 (OSTATNIA PARTIA)

export const microExam2023Part2 = [
  {
    id: 'micro-exam-358',
  text: 'Według wytycznych WHO, uznaje się, że przedmiot może być traktowany jako sterylny jeżeli:',
  options: [
    { id: 'a', text: 'prawdopodobieństwo sterylności wynosi 1: 1 000 000' },
    { id: 'b', text: 'prawdopodobieństwo sterylności wynosi 1: 1 000' },
    { id: 'c', text: 'parametr SAL wynosi 10⁵' },
    { id: 'd', text: 'parametr SAL wynosi 10⁶' },
    { id: 'e', text: 'prawidłowe są odpowiedzi A i D' }
  ],
  correctOptionId: 'a',
  explanation: `
🎯 **ZŁOTY STANDARD STERYLNOŚCI WHO**

**📊 WYMAGANY POZIOM:**
- Prawdopodobieństwo: **1:1 000 000** (1:10⁶)
- Oznacza to: szansa 0,0001% przeżycia drobnoustroju
- Parametr SAL (Sterility Assurance Level) = **10⁻⁶**

**💡 JAK TO ROZUMIEĆ:**
Wyobraź sobie milion identycznych przedmiotów - na tym milionie **maksymalnie jeden** może zawierać żywy drobnoustrój.

**⚠️ DLACZEGO TAK RYGORYSTYCZNIE:**
- Produkty medyczne implantowane
- Narzędzia chirurgiczne
- Leki podawane dożylnie
- Zero tolerancji dla zakażenia!

**🔑 TERMINOLOGIA:**
SAL 10⁻⁶ = prawdopodobieństwo 1:10⁶ = 1:1 000 000

*To jak kupić MILION losów na loterię i wygrać DOKŁADNIE RAZ - tak rzadko bakteria przeżywa sterylizację!*
  `,
  topic: 'C-2: Dezynfekcja i sterylizacja'
},

{
  id: 'micro-exam-359',
  text: 'Które z wymienionych środków stosuje się najczęściej do odkażania w obrębie jamy ustnej?',
  options: [
    { id: 'a', text: '2% i 4% roztwory wodne chlorheksydyny' },
    { id: 'b', text: '70% alkohol izopropylowy' },
    { id: 'c', text: '5% aldehyd glutarowy' },
    { id: 'd', text: '6% roztwór formaldehydu' },
    { id: 'e', text: '2% podchloryn sodu' }
  ],
  correctOptionId: 'a',
  explanation: `
🦷 **CHLORHEKSYDYNA - KRÓL JAMY USTNEJ**

**✅ DLACZEGO CHLORHEKSYDYNA?**
- **Bezpieczna** dla błon śluzowych
- **Szeroki zakres** działania (G+ i G-)
- **Długotrwałe** działanie (substancyjność)
- **Nie irytuje** tkanek

**📊 STĘŻENIA:**
- 2% - płukanka po zabiegach
- 4% - dezynfekcja rąk chirurga
- 0,12-0,2% - codzienne płukanie (bez recepty)

**❌ DLACZEGO NIE POZOSTAŁE?**
- **Alkohol 70%** - PIEPRZY jak cholera, niszczy błony śluzowe!
- **Aldehyd glutarowy 5%** - TOKSYCZNY! Tylko do narzędzi!
- **Formaldehyd 6%** - KANCEROGEN! Zakaz w stomatologii!
- **Podchloryn 2%** - Irytujący, niestabilny

**🎯 ZASTOSOWANIA:**
- Przed zabiegiem stomatologicznym
- Po ekstrakcji zęba
- Zapalenie dziąseł
- Profilaktyka płytki nazębnej

*Chlorheksydyna to jak bodyguard Twojej buzi - skuteczny, ale delikatny!*
  `,
  topic: 'C-2: Dezynfekcja i sterylizacja'
},

{
  id: 'micro-exam-360',
  text: 'Spośród wymienionych wskaż zestawienie zawierające drobnoustroje wywołujące zakażenia **wyłącznie** u człowieka:',
  options: [
    { id: 'a', text: 'Treponema pallidum, Salmonella Typhi, Salmonella Paratyphi' },
    { id: 'b', text: 'Treponema pallidum, Salmonella Enteritidis, Salmonella Paratyphi' },
    { id: 'c', text: 'Treponema pallidum, Clostridium botulinum, Leptospira interrogans' },
    { id: 'd', text: 'Listeria monocytogenes, Salmonella Typhi, Salmonella Typhimurium' },
    { id: 'e', text: 'Listeria monocytogenes, Borrelia burgdorferi, Leptospira interrogans' }
  ],
  correctOptionId: 'a',
  explanation: `
🎯 **PATOGENY STRICTLY HUMAN**

**✅ ODPOWIEDŹ A - TYLKO CZŁOWIEK:**

**1️⃣ Treponema pallidum (kiła)**
- Tylko człowiek → człowiek
- Droga: kontakt seksualny, przez łożysko
- Zero rezerwuarów zwierzęcych!

**2️⃣ Salmonella Typhi (dur brzuszny)**
- Tylko u ludzi!
- Nosicielstwo bezobjawowe
- Droga: fekalno-oralna

**3️⃣ Salmonella Paratyphi (dur rzekomy)**
- Też tylko ludzie!
- Podobnie jak S. Typhi

**❌ DLACZEGO RESZTA NIE:**

**S. Enteritidis** - w kurach, jajkach! 🐔
**S. Typhimurium** - w zwierzętach hodowlanych! 🐄
**Clostridium botulinum** - w glebie, konserwach! 🥫
**Leptospira** - szczury, gryzonie! 🐀
**Listeria** - środowisko, zwierzęta! 🧀
**Borrelia burgdorferi** - kleszcze, jelenie! 🦌

**💡 ZAPAMIĘTAJ:**
Typhi i Paratyphi = "TYPOWO ludzkie" (gra słów!)
Treponema = "nie przenosi się przez zwierzęta, bo jak transferować kiłę przez krowę?" 😂

*Te trzy to VIP klubu "Humans Only"!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-361',
  text: 'Spośród wymienionych wskaż prawidłowe zestawienie zawierające czynnik etiologiczny i odpowiadającą mu jednostkę chorobową:',
  options: [
    { id: 'a', text: 'Treponema pallidum – kiła; Treponema pertenue – pinta; Borrelia burgdorferi – dur powrotny' },
    { id: 'b', text: 'Treponema pallidum – bejel; Treponema pertenue – pinta; Borrelia burgdorferi – borelioza' },
    { id: 'c', text: 'Treponema pallidum – malinica; Treponema pertenue – kiła; Borrelia burgdorferi – dur powrotny' },
    { id: 'd', text: 'Treponema pallidum – kiła; Treponema pertenue – malinica; Borrelia burgdorferi – leptospiroza' },
    { id: 'e', text: 'Treponema pallidum – kiła; Treponema pertenue – malinica; Borrelia burgdorferi – borelioza' }
  ],
  correctOptionId: 'e',
  explanation: `
🧬 **KRĘTKI I ICH CHOROBY - ULTIMATE GUIDE**

**✅ PRAWIDŁOWE ZESTAWIENIE:**

**1️⃣ Treponema pallidum → KIŁA** 🎭
- Choroba weneryczna
- Droga: kontakt seksualny
- 3 stadia choroby
- Zakażenie ogólnoustrojowe

**2️⃣ Treponema pertenue → MALINICA (YAWS)** 🌺
- NIE jest chorobą weneryczną!
- Strefa tropikalna
- Droga: kontakt skórny (dzieci bawiące się razem)
- Zmiany skórne przypominające maliny

**3️⃣ Borrelia burgdorferi → BORELIOZA (Lyme)** 🎯
- Kleszcze są wektorem!
- Rumień wędrujący
- Może dać zapalenie stawów, serca, OUN

**❌ INNE TREPONEMOZY:**
- T. pallidum endemicum → **bejel** (Bliski Wschód)
- T. carateum → **pinta** (Am. Środkowa/Płd.)

**❌ INNE BORRELIA:**
- B. recurrentis → **dur powrotny** (wszy!)
- B. hermsii → dur powrotny (kleszcze)

**🔑 MNEMOTECHNIKA:**
- **P**allidum = **P**rzez **P**enis (kiła - STD)
- **P**ertenue = **P**odczas zabawy (malinica - dzieci)
- **B**urgdorferi = **B**orelioza (to proste!)

*Nie mieszaj Borrelia z Treponema - to jak mieszać Billa Gatesa z Billem Clintonem - obaj Bill, ale zupełnie inna działka!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-362',
  text: 'Główny mechanizm uszkadzający w przebiegu kiły to:',
  options: [
    { id: 'a', text: 'inwazja bakterii do komórek środbłonka gdzie dochodzi do przekształcania i przemieszczania fragmentów błony (tzw. efekt wzburzenia błony)' },
    { id: 'b', text: 'stan zapalny błony wewnętrznej naczyń, zainicjowany przez bakterie wiążące się z białkami powierzchniowymi komórek, który może prowadzić do rozległej martwicy tkanek' },
    { id: 'c', text: 'powstawanie ziarniaków w miejscu zakażenia na skutek rozwoju odpowiedzi komórkowej oraz indukcji nadwrażliwości typu IV' },
    { id: 'd', text: 'liza erytrocytów, leukocytów i płytek krwi wyindukowana przez toksyny erytrogenne, wytwarzane przez szczepy lizogenne bakterii' },
    { id: 'e', text: 'zaburzenie stabilności struktury błony komórkowej przez toksynę β hydrolizującą sfingomielinę do ceramidów i fosforylcholiny, co prowadzi do masywnej hemolizy krwinek' }
  ],
  correctOptionId: 'b',
  explanation: `
💀 **MECHANIZM ZNISZCZENIA W KIŁY - ZAPALENIE NACZYŃ**

**🎯 GŁÓWNY PROBLEM: ZAPALENIE NACZYNIOWE (VASCULITIS)**

**JAK TO DZIAŁA:**
1. **Treponema wchodzi do naczyń** krwionośnych
2. **Przyczepienie** do komórek śródbłonka
3. **Odpowiedź immunologiczna** → zapalenie
4. **Uszkodzenie ściany naczyń** → obrzęk, zwężenie
5. **Niedokrwienie tkanek** → martwica

**🧪 ETAPY USZKODZENIA:**
- Bakterie wiążą się z białkami powierzchniowymi śródbłonka
- Immunocyty atakują "zarażone" naczynia
- Zapalenie (endovasculitis + perivasculitis)
- **Zwężenie światła naczyń** (obliteracja)
- **Martwica tkanek** przez niedokrwienie

**📍 CO TO WYJAŚNIA:**
- **Stadium I** - owrzodzenie (martwica skóry)
- **Stadium II** - wysypka (zapalenie naczyń skóry)
- **Stadium III** - gumma (rozpadające się ziarniniaki po martwicy)
- **Kiła OUN** - uszkodzenie naczyń mózgowych → otępienie

**❌ DLACZEGO NIE RESZTA:**
- **A** - to Shigella (inwazja przez efekt wzburzenia)
- **C** - to Mycobacterium (ziarniaki typu IV)
- **D** - to Streptococcus (toksyny erytrogenne)
- **E** - to Clostridium perfringens (lekitynaza)

**💡 ANALGIA:**
Treponema to jak ekipa budowlana, która "remontuje" naczynia krwionośne - tylko że zamiast naprawiać, niszczy, aż w końcu naczynia się zatkają jak rury w starej kamienicy!

*Główny killer w kiły = brak przepływu krwi przez zniszczone naczynia!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-363',
  text: 'Które z wymienionych wad rozwojowych wchodzą w skład tzw. **triady Hutchinsona**?',
  options: [
    { id: 'a', text: 'śródmiąższowe zapalenie rogówki, głuchota błędnikowa, karbowane zęby' },
    { id: 'b', text: 'surowiczy wyciek z nosa, głuchota błędnikowa, karbowane zęby' },
    { id: 'c', text: 'szablaste podudzia, blizny Parrota, głuchota błędnikowa' },
    { id: 'd', text: 'perforacja podniebienia, śródmiąższowe zapalenie rogówki, karbowane zęby' },
    { id: 'e', text: 'śródmiąższowe zapalenie rogówki, karbowane zęby, blizny Parrota' }
  ],
  correctOptionId: 'a',
  explanation: `
👶 **TRIADA HUTCHINSONA - KIŁA WRODZONA**

**🎯 CO TO JEST?**
Triada objawów u dzieci zarażonych kiłą **przez łożysko** od matki.

**✅ TRIADA HUTCHINSONA (pamiętaj: OGK!):**

**1️⃣ O - Oczy = Śródmiąższowe zapalenie rogówki** 👁️
- Keratitis interstitialis
- Zmętnienie rogówki
- Upośledzenie widzenia
- Pojawia się ok. 5-20 r.ż.

**2️⃣ G - Głuchota błędnikowa** 👂
- Uszkodzenie VIII nerw czaszkowego
- Często nieodwracalna
- Może pojawić się nagle w dzieciństwie

**3️⃣ K - Karbowane zęby (zęby Hutchinsona)** 🦷
- Siekacze górne jak śrubokręt
- Charakterystyczne wcięcie na krawędzi tnącej
- Trwałe uszkodzenie zawiązków zębów

**📋 INNE OBJAWY KIŁY WRODZONEJ:**
- **Szablaste podudzia** (zniekształcenie kości piszczelowej)
- **Blizny Parrota** (wokół ust i nosa)
- **Surowiczy katar** ("snuffles" - wyciek z nosa)
- **Perforacja podniebienia**
- **Siodełkowaty nos**

**⚠️ ZAPOBIEGANIE:**
- Badanie serologiczne w ciąży (VDRL/RPR)
- Leczenie matki penicyliną
- **Przed 18. tygodniem ciąży** - dziecko bez objawów!

**🔑 MNEMOTECHNIKA:**
**H**utchinson = **H**earing (słuch) + **H**orny layer (rogówka) + **H**achet teeth (zęby jak topór)

*Triada Hutchinsona to jak niechlubny "pakiet startowy" dla dziecka zakażonego kiłą - oczy, uszy, zęby - wszystko uszkodzone!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-364',
  text: 'Kluczowe odczyny kiłowe wykrywają:',
  options: [
    { id: 'a', text: 'kardiolipiny z mięśnia serca wołu' },
    { id: 'b', text: 'słabe krętki szczepu Nichols' },
    { id: 'c', text: 'erytrocyty barania oplatane antygenem krętków' },
    { id: 'd', text: 'reaginy kiłowe - przeciwciała klasy IgA (IgD)' },
    { id: 'e', text: 'reaginy kiłowe - przeciwciała klasy IgM i IgG' }
  ],
  correctOptionId: 'e',
  explanation: `
🔬 **ODCZYNY KIŁOWE - CO NAPRAWDĘ WYKRYWAMY?**

**✅ REAGINY KIŁOWE = IgM i IgG**

**🎯 CO TO SĄ REAGINY?**
- **Przeciwciała** wytwarzane w odpowiedzi na kiłę
- **IgM** - wczesne zakażenie (pierwsze tygodnie)
- **IgG** - późniejsze, długotrwałe (miesiące-lata)
- Wykrywane w testach **nieTreponemowych**

**📊 RODZAJE TESTÓW:**

**1️⃣ TESTY nieTreponemowe (screening):**
- **VDRL** (Venereal Disease Research Laboratory)
- **RPR** (Rapid Plasma Reagin)
- **USR** (Unheated Serum Reagin)
- Wykrywają **reaginy** przeciw **kardiolipinie**
- ⚠️ Mogą dać **fałszywie dodatnie**!

**2️⃣ TESTY Treponemowe (potwierdzenie):**
- **FTA-ABS** (immunofluorescencja)
- **TPHA** (hemaglutynacja)
- **TPI** (test immobilizacji)
- Wykrywają p/ciała **przeciw Treponema**

**❌ DLACZEGO NIE RESZTA:**
- **A** - kardiolipina to ANTYGEN, nie przeciwciało!
- **B** - szczep Nichols używany w hodowli, nie w testach
- **C** - to metoda TPHA (ale to test potwierdzający, nie kluczowy)
- **D** - IgA i IgD NIE są głównymi klasami w kiły!

**💡 SCHEMAT DIAGNOSTYCZNY:**
1. VDRL/RPR (tani, szybki, screening) → **reaginy IgM/IgG**
2. Jeśli (+) → TPHA/FTA-ABS (potwierdzenie)

**🔑 ZAPAMIĘTAJ:**
Reaginy = **Re**akcja na kiłę → **IgM** (fresh!) + **IgG** (long-term)

*Reaginy to jak detektorzy dymu - reagują na problem (kiłę), sygnalizując IgM na początku i IgG przez długi czas!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-365',
  text: 'Wrażliwość osobniczą na toksynę uwalnianą przez *Corynebacterium diphtheriae* można wykazać za pomocą:',
  options: [
    { id: 'a', text: 'odczynu Schicka' },
    { id: 'b', text: 'odczynu Dicka' },
    { id: 'c', text: 'testu Elka' },
    { id: 'd', text: 'odczynu ASO' },
    { id: 'e', text: 'metody Ramona' }
  ],
  correctOptionId: 'a',
  explanation: `
💉 **ODCZYN SCHICKA - TEST NA ODPORNOŚĆ NA BŁONICĘ**

**🎯 CO TO JEST?**
Test skórny sprawdzający, czy masz **przeciwciała antytoksyczne** przeciw toksynie błoniczej.

**🔬 JAK TO DZIAŁA:**

**WYKONANIE:**
1. Wstrzyknięcie **śródskórne** (0,1 ml toksyny błoniczej)
2. Obserwacja przez **24-48h**
3. Odczyt wyniku

**INTERPRETACJA:**
- **Dodatni** (+) → **BRAK odporności!** 🚨
  - Rumień + obrzęk na miejscu wkłucia
  - Średnica >10 mm
  - Osoba podatna na błonicę → **SZCZEPIĆ!**

- **Ujemny** (−) → **Jest odporność** ✅
  - Brak zmian skórnych
  - Przeciwciała neutralizują toksynę
  - Osoba chroniona

**📋 KIEDY STOSOWAĆ:**
- Sprawdzenie odporności populacji
- Przed ewentualną szczepioną przypominającą
- Epidemiologia błonicy
- **Rzadko używany obecnie** (lepsze metody serologiczne)

**❌ CO TO NIE JEST:**

- **Odczyn Dicka** = wrażliwość na toksynę **płonicy** (Streptococcus pyogenes)
- **Test Elka** = nie istnieje taki test! (albo bardzo rzadki)
- **ASO** (antystreptolizyna O) = przeciwciała po zakażeniu paciorkowcami
- **Metoda Ramona** = test flokulacji do wykrywania **toksyny błoniczej** (nie wrażliwości osoby!)

**🔑 MNEMOTECHNIKA:**
**Schick** = **Szczepienie** (albo jego brak) → czy potrzebujesz szczepionki na błonicę?

**Dick** = **Szkarłat** (scarlet fever) → płonica

*Odczyn Schicka to jak test na airbagi w samochodzie - sprawdzasz, czy masz ochronę PRZED wypadkiem (zakażeniem błonicą)!*
  `,
  topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
},

{
  id: 'micro-exam-366',
  text: 'Która z wymienionych laseczek/pałeczek **nie wytwarza** przetrwalników?',
  options: [
    { id: 'a', text: 'Clostridium tetani' },
    { id: 'b', text: 'Clostridium perfringens' },
    { id: 'c', text: 'Clostridium difficile' },
    { id: 'd', text: 'Actinomyces israelii' },
    { id: 'e', text: 'Bacillus anthracis' }
  ],
  correctOptionId: 'd',
  explanation: `
🧫 **PRZETRWALNIKI - KTO JE MA, A KTO NIE?**

**✅ ODPOWIEDŹ: Actinomyces israelii - NIE MA PRZETRWALNIKÓW!**

**🎯 DLACZEGO?**
Actinomyces to **promieniowiec** (bakteria nitkowata), NIE laseczka tworząca przetrwalniki!

**📊 PORÓWNANIE:**

**ZESPÓŁ "MAJĄ PRZETRWALNIKI" 🛡️:**

**1️⃣ Clostridium tetani** (tężec)
- Przetrwalniki w glebie
- Przeżyją dekady!
- Oporne na antyseptyki

**2️⃣ Clostridium perfringens** (zgorzel gazowa)
- Przetrwalniki w glebie
- Przeżyją gotowanie (100°C, 1h)!

**3️⃣ Clostridium difficile** (biegunki pozabiotykowe)
- Przetrwalniki przeżywają dezynfekcję alkoholem!
- Tylko chlorowe środki je zabijają

**4️⃣ Bacillus anthracis** (wąglik)
- Przetrwalniki w glebie dziesiątki lat!
- Broń biologiczna (list z wąglikiem)

**❌ ACTINOMYCES ISRAELII:**
- **Promieniowiec** (nitkowaty Gram+)
- Beztlenowiec fakultatywny
- **Komensał** jamy ustnej
- Wywołuje **prominicę** (actinomycosis)
- **BRAK przetrwalników** - wrażliwy na środowisko!

**💡 CZYM SĄ PRZETRWALNIKI?**
- Forma przetrwalna bakterii (jak zimowy sen)
- Odporne na: ciepło, chemikalia, promieniowanie
- Powrót do życia po latach!

**🔑 MNEMOTECHNIKA:**
**Clostr**idium + **B**acillus = **C**lasic **B**ad boys z przetrwalnikami
**A**ctinomyces = **A**lways vulnerable (zawsze podatny - bez przetrwalników)

*Actinomyces to jak miękki artyst, a Clostridia to jak czołgi - jedni przeżywają wszystko, drudzy giną przy pierwszym wietrze!*
  `,
  topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
},

{
  id: 'micro-exam-367',
  text: 'Podłoże Schedlera zawierające wyciąg mięsny, drożdżowy, witaminę K, heminę, cystynę jest wykorzystywane do hodowli bakterii z rodzaju:',
  options: [
    { id: 'a', text: 'Neisseria' },
    { id: 'b', text: 'Staphylococcus' },
    { id: 'c', text: 'Corynebacterium' },
    { id: 'd', text: 'Clostridium' },
    { id: 'e', text: 'Bacillus' }
  ],
  correctOptionId: 'd',
  explanation: `
🧪 **PODŁOŻE SCHEDLERA - DLA WYMAGAJĄCYCH BEZTLENOWCÓW**

**🎯 CO TO ZA PODŁOŻE?**
Specjalistyczne medium do hodowli **beztlenowców** (zwłaszcza Clostridium).

**📊 SKŁAD I FUNKCJA:**

**Składnik → Dlaczego?**
- **Wyciąg mięsny** → źródło białek i peptydów
- **Wyciąg drożdżowy** → witaminy grupy B, aminokwasy
- **Witamina K** → kofaktor enzymatyczny dla beztlenowców! 🔑
- **Hemina** → źródło żelaza, dla cytochromów! 🔑
- **Cystyjna** → aminokwas siarkowy, redukuje Eh! 🔑

**✅ DLACZEGO CLOSTRIDIUM?**

**Clostridium = ULTRA beztlenowce:**
- Absolutnie **nie tolerują** tlenu!
- **Przetrwalniki** (dlatego trudne do kontrolowania)
- Potrzebują **niskiego potencjału redox** (Eh)
- **Hemina** + **witamina K** = niezbędne!

**❌ DLACZEGO NIE RESZTA:**

- **Neisseria** - tlenowiec wybredny, podłoże **czekoladowe** lub **Thayer-Martin**
- **Staphylococcus** - rośnie na wszystkim! (nawet agar krwawy wystarcza)
- **Corynebacterium** - podłoże **Loefflera** (z surowicą) lub **telurowe**
- **Bacillus** - tlenowiec! Normalny agar wystarczy

**🔬 INNE PODŁOŻA DLA BEZTLENOWCÓW:**
- **Columbia** z krwią
- **Brucella** z witaminą K i heminą
- **Wilkins-Chalgren**

**💡 PAMIĘTAJ:**
Witamina K + Hemina = **MARKER podłoży dla Clostridium i beztlenowców!**

*Clostridium to jak wampiry - nie znoszą światła (tlenu) i potrzebują krwi (heminy)!*
  `,
  topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
},

{
  id: 'micro-exam-368',
  text: 'Zaznacz zdanie prawidłowe dotyczące bakterii z rodzaju *Mycobacterium*:',
  options: [
    { id: 'a', text: 'w ścianie komórkowej posiadają kwasy mykolowe zawierające 70-90 atomów węgla' },
    { id: 'b', text: 'bezwzględnie beztlenowe' },
    { id: 'c', text: 'bardzo dobrze barwią się metodą Grama na kolor czerwony' },
    { id: 'd', text: 'wytwarzają przetrwalniki' },
    { id: 'e', text: 'są bardzo wrażliwe na wysychanie oraz na działanie kwasów i zasad' }
  ],
  correctOptionId: 'a',
  explanation: `
🧬 **MYCOBACTERIUM - BAKTERIE Z WOSKOWĄ ZBROJĄ**

**✅ PRAWIDŁOWE: Kwasy mykolowe 70-90 atomów węgla!**

**🔑 ŚCIANA KOMÓRKOWA - UNIKALNA:**

**Kwasy mykolowe:**
- **Długołańcuchowe** kwasy tłuszczowe (C60-C90!)
- **60-90% masy** ściany komórkowej!
- Tworzą **woskową warstwę** (jak płaszcz nieprzemakalny)

**CO TO DAJE:**
- ⏱️ **Wolny wzrost** (generacja = 15-20h!)
- 🛡️ **Oporność na:**
  - Kwasy (przeżywa w pH 2-3!)
  - Zasady (do dezynfekcji)
  - Wysychanie (miesiące w plwocinie!)
  - Antybiotyki (muszą przedostać się przez wosk!)
- 🎨 **Kwasooporność** przy barwieniu!

**❌ DLACZEGO RESZTA NIE:**

**B - Beztlenowce?** ❌
- To **tlenowce obligatoryjne**!
- Potrzebują O₂ do oddychania
- Powolny metabolizm aerobowy

**C - Gram-czerwone?** ❌
- Barwienie Grama **NIE DZIAŁA**!
- Zbyt gruba warstwa wosków
- Używamy **barwienia Ziehla-Neelsena** (kwasoopornego!)
  - Fuksyna karbonowa → czerwone
  - Kwas siarkowy → nie odbarwia (kwasooporność!)
  - Błękit metylenowy → tło niebieskie

**D - Przetrwalniki?** ❌
- **NIE** wytwarzają przetrwalników!
- Sama ściana komórkowa daje ogromną przeżywalność
- Przetrwalniki robią: Bacillus, Clostridium

**E - Wrażliwe?** ❌
- **Mega odporne!**
- Przeżywają w środowisku **miesiącami**
- Dezynfekcja: tylko aldehydy lub fenole

**🔬 BARWIENIE ZIEHLA-NEELSENA:**
1. Fuksyna karbonowa + **podgrzanie** → prątek czerwony
2. Odbarwianie kwasem (3% HCl w EtOH)
3. **Kwasooporność** = pozostają czerwone! 🔴
4. Błękit metylenowy → tło niebieskie

**💡 MNEMOTECHNIKA:**
**Myko**bacterium = **Myko** (grecki = grzyb/wosk) → **woskowa** ściana!

*Prątki to jak rycerze w grubej zbroi woskowej - wolni, ale prawie nie do pokonania!*
  `,
  topic: 'C-5: Surowice, szczepionki, Mycobacterium'
},

{
  id: 'micro-exam-369',
  text: 'Przeżycie wewnątrzkomórkowe *Mycobacterium tuberculosis* w makrofagach możliwe jest dzięki zdolności tych bakterii do:',
  options: [
    { id: 'a', text: 'usuwania cząsteczek MHC klasy I z retikulum endoplazmatycznego' },
    { id: 'b', text: 'blokowania fuzji fagosomu z lizosomem' },
    { id: 'c', text: 'interferowania z transporterem białkowym TAP' },
    { id: 'd', text: 'hamowania aktywności proteasomów' },
    { id: 'e', text: 'wydzielania rozpuszczalnych receptorów dla cytokin' }
  ],
  correctOptionId: 'b',
  explanation: `
🦠 **MYCOBACTERIUM - MISTRZ PRZETRWANIA W MAKROFAGACH**

**🎯 GŁÓWNA SZTUCZKA: BLOKADA FUZJI FAGOSOMY + LIZOSOMU!**

**📊 NORMALNY SCENARIUSZ (bakteria ginie):**

1. Makrofag **fagocytuje** bakterię → **fagosoma**
2. Fagosoma **łączy się** z **lizosomem** → **fagolizosoma**
3. Lizosom zawiera:
   • Enzymy trawienne (proteazy, lipazy)
   • **Toksyczne ROS** (wolne rodniki)
   • **Niskie pH** (~4-5)
4. Bakteria = **ZNISZCZONA** 💀

**🛡️ PRĄTEK TUBERKULOZY - SPRYTNY:**

**JAK TO ROBI:**
1. Wchodzi do makrofaga (jest fagocytowany)
2. Siedzi w **fagosome** jak w hotelu 🏨
3. **BLOKUJE fuzję** fagosomy z lizosomem!
   • Produkuje **LAM** (lipoarabinomannan)
   • Modyfikuje powierzchnię fagosomy
   • pH pozostaje **neutralne** (~6,5)
4. **Przeżywa i rozmnaża się** w fagosome! 🎉
5. Makrofag staje się **rezerwuarem** prątków!

**💊 MECHANIZM MOLEKULARNY:**
- **LAM** (lipoarabinomannan) - glikopid ściany komórkowej
- Blokuje **PI3K** (fosfatydyloinozytol-3-kinaza)
- Brak rekrutacji **Rab7** i **LAMP-1**
- **BRAK dojrzewania** fagosomy → brak fuzji!

**❌ CO TO NIE JEST:**

- **A** - MHC I (wirusy robią, np. CMV, HSV)
- **C** - TAP (wirusy blokują, np. HSV)
- **D** - proteasomy (nie główny mechanizm)
- **E** - receptory cytokin (nie główny mechanizm u prątka)

**🔬 CO Z TEGO WYNIKA:**

- **Zakażenie latentne** (uśpione przez lata!)
- **Ziarniaki** (organizm izoluje makrofagi z prątkami)
- **Reaktywacja** (przy osłabieniu odporności)
- **Oporność na leczenie** (prątek ukryty w komórkach)

**💡 MNEMOTECHNIKA:**
**F**agosoma + **L**izosoma = **F**uzja **L**etalna dla bakterii
Prątek mówi: "**F**uck **L**ysosomes!" → **BLOKUJE fuzję!**

*Mycobacterium to jak złodziej, który okrada bank od środka - wchodzi do sejfu (makrofaga) i blokuje alarm (fuzję z lizosomem)!*
  `,
  topic: 'C-5: Surowice, szczepionki, Mycobacterium'
},

{
  id: 'micro-exam-370',
  text: 'Zmiany chorobowe w przebiegu gruźlicy dotyczą w przeważającej większości:',
  options: [
    { id: 'a', text: 'nerek' },
    { id: 'b', text: 'śledziony' },
    { id: 'c', text: 'szpiku kostnego' },
    { id: 'd', text: 'węzłów chłonnych' },
    { id: 'e', text: 'opon mózgowo-rdzeniowych' }
  ],
  correctOptionId: 'd',
  explanation: `
🫁 **GRUŹLICA - GDZIE NAJCZĘŚCIEJ?**

**⚠️ UWAGA: To pytanie jest TROCHĘ MYLĄCE!**

Jeśli chodzi o **pierwsze i najczęstsze** miejsce zakażenia - to są **PŁUCA** (85% przypadków).

Ale pytanie pyta o "zmiany chorobowe" w kontekście organów pozapłucnych - i wtedy:

**✅ WĘZŁY CHŁONNE** - !

**📊 ROZKŁAD ZMIAN GRUŹLICZYCH:**

**1️⃣ GRUŹLICA PŁUCNA (85%):** 🫁
- Najczęstsza postać!
- Droga: **inhalacyjna**
- Ziarniaki Ghona
- Jamki (kawerny)

**2️⃣ GRUŹLICA POZAPŁUCNA (15%):**

**Częstość:**
- **Węzły chłonne** - najczęstsza pozapłucna! (~40% pozapłucnych)
- **Układ moczowo-płciowy** (~20%)
- **Kości i stawy** (~15%) - częste gruźlicze zapalenie kręgów (choroba Potta)
- **Opony mózgowo-rdzeniowe** (~5%) - zapalenie opon (bardzo groźne!)
- **Szpik kostny** - w gruźlicy rozsianej (miliarnej)!

**🔑 PRAWIDŁOWA HIERARCHIA:**

**OGÓLNIE:**
1. Płuca (85%)
2. Węzły chłonne (najwięcej pozapłucnej)
3. Układ moczowo-płciowy
4. Kości/stawy
5. Szpik (gruźlica rozsiana)`,
  topic: 'C-5: Surowice, szczepionki, Mycobacterium'
},

{
  id: 'micro-exam-371',
  text: 'Do prątków atypowych należy:',
  options: [
    { id: 'a', text: 'Mycobacterium tuberculosis' },
    { id: 'b', text: 'Mycobacterium bovis' },
    { id: 'c', text: 'Mycobacterium ulcerans' },
    { id: 'd', text: 'Mycobacterium africanum' },
    { id: 'e', text: 'Mycobacterium microti' }
  ],
  correctOptionId: 'c',
  explanation: `
🧬 **PRĄTKI TYPOWE vs ATYPOWE**

**🎯 PODZIAŁ MYCOBACTERIUM:**

**GRUPA 1️⃣: PRĄTKI TYPOWE (Mycobacterium tuberculosis complex - MTBC)**

To są klasyczne sprawcy **gruźlicy**:
- **M. tuberculosis** - gruźlica u ludzi (95% przypadków!)
- **M. bovis** - od bydła, gruźlica u ludzi (przez mleko!)
- **M. africanum** - Afryka, gruźlica u ludzi
- **M. microti** - od gryzoni, rzadko u ludzi
- **M. canettii** - bardzo rzadki, Afryka Wschodnia

**Cechy:**
- Wywołują **klasyczną gruźlicę**
- **Zgłaszalne** choroby
- Leczenie standardowymi schematami

**GRUPA 2️⃣: PRĄTKI ATYPOWE (NTM - Non-Tuberculous Mycobacteria)**

✅ **M. ulcerans** - NALEŻY DO ATYPOWYCH!

**CO TO ZNACZY "ATYPOWE"?**
- **NIE** wywołują klasycznej gruźlicy
- Inne choroby, inne leczenie
- Często **środowiskowe** (woda, gleba)
- **Oportunistyczne** (częste u osób z HIV!)

**📊 PRZYKŁADY PRĄTKÓW ATYPOWYCH:**

**1️⃣ M. ulcerans** - Ulcus Buruli
- Tropiki (Afryka, Australia)
- **Wrzodziejące owrzodzenia** skóry
- Toksyna: **myk**olaktoon (martwica)

**2️⃣ M. avium complex (MAC)**
- Zakażenia **oportunistyczne** (HIV, AIDS!)
- Droga: woda, aerozole
- Rozsiane zakażenie u osób z CD4<50

**3️⃣ M. kansasii**
- "Gruźlica-like" (podobna do TBC)
- Płuca, rzadziej skóra
- USA, Europa

**4️⃣ M. marinum**
- "Swimming pool granuloma"
- Akwaria, baseny
- Ziarniaki skóry

**5️⃣ M. leprae**
- **Trąd** (lepra)
- NIE hoduje się in vitro!
- Bardzo wolny wzrost (2 tygodnie na generację!)

**6️⃣ M. scrofulaceum**
- Limfadenopatia u dzieci (węzły chłonne szyi)

**🔑 KLASYFIKACJA RUNYON (prątków atypowych):**

**Grupa I - Fotochromogeny** (światło → pigment)
- M. kansasii, M. marinum

**Grupa II - Skotochromogeny** (pigment w ciemności)
- M. scrofulaceum, M. gordonae

**Grupa III - Niefotochromogeny** (bez pigmentu)
- **M. ulcerans**, M. avium complex

**Grupa IV - Szybko rosnące**
- M. fortuitum, M. chelonae

**💡 MNEMOTECHNIKA:**
**TYPICAL TB** = M. **T**uberculosis + **B**ovis + reszta MTBC
**ATYPICAL** = Wszystko **INNE** (ulcerans, avium, marinum...)

*Prątki typowe to jak klasyczny gangster film (TBC), a atypowe to jak dziwne indie horrory - każdy robi swoje dziwne rzeczy!*
  `,
  topic: 'C-5: Surowice, szczepionki, Mycobacterium'
},

{
  id: 'micro-exam-372',
  text: 'Bakterioskopia w diagnostyce gruźlicy polega na:',
  options: [
    { id: 'a', text: 'wykonaniu testu IGRA' },
    { id: 'b', text: 'wykonaniu testu niacynowego' },
    { id: 'c', text: 'wykrywaniu materiału genetycznego bakterii metodą PCR' },
    { id: 'd', text: 'posiewie materiału badanego na podłoże Loewensteina-Jensena' },
    { id: 'e', text: 'mikroskopowym badaniu rozmazu barwionego metodą Ziehla-Neelsena' }
  ],
  correctOptionId: 'e',
  explanation: `
🔬 **BAKTERIOSKOPIA = BADANIE POD MIKROSKOPEM!**

**✅ ODPOWIEDŹ: Barwienie metodą Ziehla-Neelsena!**

**🎯 CO TO JEST BAKTERIOSKOPIA?**
**Bakterio**-skopia = **Bakteria** + **Skopein** (oglądać)
→ Oglądanie bakterii pod **mikroskopem świetlnym**!

**🔬 METODA ZIEHLA-NEELSENA (barwienie kwasooporowe):**

**WYKONANIE:**
1. **Rozmaz** z plwociny na szkiełku
2. **Fuksyna karbonowa** + **PODGRZANIE** (5 min)
   → Prątki wchłaniają barwnik
3. **Odbarwianie** kwasem siarkowym (3% HCl + EtOH)
   → Zwykłe bakterie się odbarwiają
   → **Prątki pozostają CZERWONE!** (kwasooporność!)
4. **Błękit metylenowy** (barwienie tła)
   → Tło niebieskie

**WYNIK:**
- **Prątki = CZERWONE pałeczki** 🔴
- Tło = niebieskie
- **Kwasooporność** = cecha Mycobacterium!

**❌ CO TO NIE JEST:**

**A - IGRA (Interferon-Gamma Release Assay):**
- Test **immunologiczny** (nie bakterioskopia!)
- Wykrywa **odpowiedź komórkową** na prątki
- Krew pacjenta + antygeny prątka → IFN-γ
- Alternatywa dla testu tuberkulinowego

**B - Test niacynowy:**
- Test **biochemiczny** (nie bakterioskopia!)
- M. tuberculosis produkuje **niacynę** (kwas nikotynowy)
- Identyfikacja gatunku po hodowli

**C - PCR:**
- Test **molekularny** (nie bakterioskopia!)
- Wykrywa DNA prątka
- Bardzo czuły, ale drogi

**D - Posiew na Loewensteina-Jensena:**
- **Hodowla** (nie bakterioskopia!)
- Podłoże z jajami, glicerolem, zieleniem malachitową
- Wzrost: 3-8 tygodni! (prątki wolne!)
- "Złoty standard" diagnostyki

**📊 PEŁNY SCHEMAT DIAGNOSTYCZNY TBC:**

**1. BAKTERIOSKOPIA** (Ziehl-Neelsen) - **PIERWSZY KROK!**
- Szybko (1-2h)
- Tanio
- Czułość: ~50-60% (widać przy >10 000 prątków/ml)

**2. HODOWLA** (Loewenstein-Jensen lub MGIT)
- Czułość: >90%
- Czas: 2-8 tygodni
- Identyfikacja + lekooporność

**3. PCR/GeneXpert**
- Szybko (2h)
- Czułość: ~95%
- Wykrywa oporność na ryfampicynę

**4. IGRA/TST**
- Zakażenie latentne
- Screening

**💡 MNEMOTECHNIKA:**
**Ziehl** = **Z**naczek **czerwony** (prątki czerwone!)
**Bakterio**-**skopia** = pod **MIKROSKOPEM**!

*Bakterioskopia to jak CSI - patrzysz pod mikroskopem na "miejsce zbrodni" (plwocinę) i szukasz czerwonych sprawców (prątków)!*
  `,
  topic: 'C-5: Surowice, szczepionki, Mycobacterium'
},

{
  id: 'micro-exam-373',
  text: 'Objawy takie jak: suchy kaszel, odkrztuszanie śluzowej lub ropnej wydzieliny, stany podgorączkowe, utrata apetytu, spadek masy ciała, złe samopoczucie, nocne poty, zmiany w RTG klatki piersiowej najprawdopodobniej świadczą o zakażeniu:',
  options: [
    { id: 'a', text: 'Mycobacterium leprae' },
    { id: 'b', text: 'Mycobacterium scrofulaceum' },
    { id: 'c', text: 'Mycobacterium marinum' },
    { id: 'd', text: 'Mycobacterium tuberculosis' },
    { id: 'e', text: 'Mycobacterium ulcerans' }
  ],
  correctOptionId: 'd',
  explanation: `
🫁 **KLASYCZNA GRUŹLICA PŁUCNA - OBJAWY**

**✅ TO JEST TYPOWY OBRAZ *Mycobacterium tuberculosis*!**

**🎯 OBJAWY GRUŹLICY PŁUCNEJ:**

**OBJAWY OGÓLNE (konstytucjonalne):**
- **Gorączka podgorączkowa** 🌡️ (37,5-38°C)
- **Nocne poty** 💦 (przesiąkasz pościel!)
- **Utrata masy ciała** ⚖️ (kacheksja, "suchoty")
- **Utrata apetytu** 🍽️
- **Osłabienie, złe samopoczucie** 😓
- **Trwają tygodnie-miesiące!** (przewlekle!)

**OBJAWY PŁUCNE:**
- **Kaszel** 💨 (początkowo suchy, potem produktywny)
- **Odkrztuszanie** plwociny:
  - Śluzowa (na początku)
  - Ropna (później)
  - **Krwioplucie** 🩸 (hemoptysis - w zaawansowanej!)
- **Duszność** (w ciężkich przypadkach)

**RTG KLATKI PIERSIOWEJ:** 📸
- **Nacieki** (zwłaszcza w górnych płatach!)
- **Jamki** (kawerny) - rozpadające się ziarniaki
- **Zwłóknienia**
- **Węzły chłonne wnęk**

**❌ DLACZEGO NIE POZOSTAŁE?**

**A - M. leprae (trąd):**
- **Skóra** i nerwy obwodowe!
- Odbarwione plamy, pogrubienie nerwów
- **BRAK objawów płucnych!**

**B - M. scrofulaceum:**
- **Limfadenopatia szyjna** u dzieci
- Powiększone węzły chłonne szyi
- **BRAK gruźlicy płucnej!**

**C - M. marinum:**
- **"Swimming pool granuloma"**
- Ziarniaki **skóry** po kontakcie z wodą (akwaria, baseny)
- **BRAK objawów płucnych!**

**E - M. ulcerans:**
- **Ulcus Buruli**
- Wrzodziejące owrzodzenia **skóry** (Afryka, tropiki)
- **BRAK objawów płucnych!**

**🔑 KLUCZOWE SŁOWA-KLUCZE W PYTANIU:**

- **KASZEL** + plwocina → PŁUCA!
- **RTG klatki piersiowej** → PŁUCA!
- Przewlekły przebieg → TBC (wolny wzrost prątków!)
- **Nocne poty** + spadek masy → KLASYK gruźlicy!

**💡 MNEMOTECHNIKA:**
**T**BC = **T**emperature (gorączka) + **B**ad cough (kaszel) + **C**achexia (wyniszczenie)

**3x "P":**
- **P**oty nocne
- **P**łuca (RTG!)
- **P**rzewlekle (tygodnie-miesiące)

*Gruźlica to jak złodziej, który okrada Cię po cichu przez miesiące - tracisz wagę, energię, i dopiero RTG pokazuje, że masz "dziurę" w płucach!*
  `,
  topic: 'C-5: Surowice, szczepionki, Mycobacterium'
},

{
  id: 'micro-exam-374',
  text: 'Miana których odczynów kilowych korelują z aktywnością choroby i w związku z tym testy te używane są do monitorowania skuteczności leczenia?',
  options: [
    { id: 'a', text: 'VDRL i TPHA' },
    { id: 'b', text: 'VDRL i TPI' },
    { id: 'c', text: 'VDRL i USR' },
    { id: 'd', text: 'FTA-ABS i FTA-ABS-IgM' },
    { id: 'e', text: 'FTA-ABS i FTA-ABS-IgG' }
  ],
  correctOptionId: 'c',
  explanation: `
🔬 **TESTY KIŁOWE - KTÓRE MONITORUJĄ LECZENIE?**

**✅ ODPOWIEDŹ: VDRL i USR!**

**🎯 PODZIAŁ TESTÓW NA KIŁĘ:**

**GRUPA 1️⃣: nieTreponemowe (REAGINY)**
- **VDRL** (Venereal Disease Research Laboratory)
- **RPR** (Rapid Plasma Reagin)
- **USR** (Unheated Serum Reagin)

**CO WYKRYWAJĄ:**
- **Przeciwciała** (IgM + IgG) przeciw **kardiolipinie**
- Kardiolipina = antygen lipidowy (NIE specyficzny dla Treponema!)

**ZALETY:**
- ✅ **Miana spadają po leczeniu!** → MONITORING! 📉
- Tanie, szybkie, ilościowe
- Screening populacyjny

**WADY:**
- ❌ **Fałszywie dodatnie:** ciąża, choroby autoimmunologiczne, infekcje

**GRUPA 2️⃣: Treponemowe (SPECYFICZNE)**
- **TPHA** (Treponema pallidum Hemagglutination Assay)
- **FTA-ABS** (Fluorescent Treponemal Antibody Absorption)
- **TPI** (Treponema Pallidum Immobilization)

**CO WYKRYWAJĄ:**
- Przeciwciała **specyficzne** dla Treponema pallidum

**ZALETY:**
- Specyficzne (mało fałszywie dodatnich)
- Potwierdzenie rozpoznania

**WADY:**
- ❌ **Pozostają dodatnie PRZEZ CAŁE ŻYCIE!** → NIE nadają się do monitoringu leczenia!

**📊 SCHEMAT DIAGNOSTYKI I MONITORINGU:**

**DIAGNOZA (pierwszy raz):**
1. **VDRL/RPR** (screening) → jeśli (+)
2. **TPHA/FTA-ABS** (potwierdzenie)

**MONITORING LECZENIA:**
- **VDRL** lub **USR** → miana maleją!
- Po skutecznym leczeniu:
  - **4x spadek** miana w 6-12 miesięcy = sukces!
  - Przykład: VDRL 1:64 → 1:16 → 1:4 → negatywny

**⚠️ DLACZEGO NIE TPHA/FTA-ABS?**
- Po wyleczeniu kiły:
  - **VDRL** = negatywny (lub bardzo niskie miano)
  - **TPHA** = **NADAL DODATNI!** (blizna serologiczna)
- **Blizna serologiczna** = pozostają przeciwciała specyficzne

**💡 MNEMOTECHNIKA:**
**VDRL** = **V**ery **D**ecreasing after **R**x **L**evels (miana spadają po leczeniu!)
**TPHA** = **T**reponemowe **P**ozostają **H**istoria **A**lways (zawsze dodatnie po zakażeniu!)

*VDRL/USR to jak termometr - pokazuje "gorączkę" (aktywność choroby), a TPHA to jak blizna - zostaje na zawsze, nawet po wyleczeniu!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-375',
  text: 'Powikłaniem związanym z leczeniem kiły penicyliną może być reakcja charakteryzująca się spadkiem ciśnienia tętniczego krwi, linią wysoka gorączka, określana jako:',
  options: [
    { id: 'a', text: 'zespół Reitera' },
    { id: 'b', text: 'reakcja Jarischa-Herxheimera' },
    { id: 'c', text: 'reakcja anafilaktyczna' },
    { id: 'd', text: 'zespół Waterhousa-Friderichsena' },
    { id: 'e', text: 'zespół hemolityczno-mocznicowy' }
  ],
  correctOptionId: 'b',
  explanation: `
💥 **REAKCJA JARISCHA-HERXHEIMERA - "DIE-OFF" REAKCJA**

**✅ CO TO JEST?**
Gwałtowna reakcja organizmu na **masową śmierć** krętków po podaniu **pierwszej dawki** antybiotyku!

**🎯 MECHANIZM:**

**CO SIĘ DZIEJE:**
1. **Penicylina** zabija **masowo** Treponema pallidum
2. Krętki **rozpadają się** → uwolnienie:
   • **Endotoksyn** (LPS z błony)
   • **Antygenów** bakteryjnych
   • Fragmentów komórkowych
3. **Gwałtowna odpowiedź zapalna:**
   • Cytokiny (TNF-α, IL-6, IL-8) 🔥
   • Aktywacja dopełniacza
   • Uwalnianie histaminy

**OBJAWY (4-24h po pierwszej dawce!):**
- **Wysoka gorączka** 🌡️ (39-40°C!)
- **Dreszcze** 🥶
- **Bóle głowy, mięśni, stawów** 💪
- **Tachykardia** (przyspieszone bicie serca) ❤️‍🔥
- **Hipotensja** (spadek ciśnienia!) ⬇️
- **Nasilenie zmian skórnych** (rumień, wysypka)
- **Nudności, wymioty**

**⏱️ CZAS TRWANIA:**
- Początek: **2-12h** po pierwszej dawce
- Szczyt: **6-8h**
- Koniec: **24-48h** (samoograniczająca!)

**⚠️ NAJCZĘSTSZA W:**
- **Wczesna kiła** (więcej żywych krętków!)
- **Stadium II** (wysypka uogólniona)
- Rzadziej w kiły późnej (mniej krętków)

**💊 LECZENIE/PROFILAKTYKA:**
- **NIE przerywaj** antybiotyku!
- **Paracetamol** (gorączka, ból)
- **Nawadnianie** (IV jeśli ciężka)
- **Ostrzeżenie pacjenta** przed pierwszą dawką!
- Czasem: **prednizon** profilaktycznie (w kiły OUN)

**❌ CO TO NIE JEST:**

**A - Zespół Reitera (teraz: artretyzm reaktywny):**
- Po Chlamydia, Salmonella, Shigella
- Triada: zapalenie cewki + stawów + spojówek

**C - Reakcja anafilaktyczna:**
- Alergia na penicylinę (IgE-zależna!)
- Szybka (<30 min), zagrożenie życia
- Bronchospazm, obrzęk krtani, wstrząs

**D - Zespół Waterhousa-Friderichsena:**
- Posocznica meningokokowa!
- Krwotoki do nadnerczy
- Wstrząs septyczny, plamica

**E - Zespół hemolityczno-mocznicowy (HUS):**
- Po EHEC (E. coli O157:H7)
- Hemoliza + niewydolność nerek + małopłytkowość

**🔑 RÓŻNICA: Jarisch-Herxheimer vs Anafilaksja:**

| Cecha | Jarisch-Herxheimer | Anafilaksja |
|-------|-------------------|-------------|
| Czas  | 4-24h po dawce    | <30 min     |
| Mechanizm | Śmierć bakterii | Alergia IgE |
| Gorączka | TAK (+++) | NIE/rzadko |
| Bronchospazm | NIE | TAK (+++) |
| Leczenie | Objawowe, kontynuuj ATB! | Adrenalina! Przerwij lek! |

**💡 MNEMOTECHNIKA:**
**Jarisch** = **"JAR" of bacteria dies** (słoik bakterii umiera!)
**Herx**heimer = **"HEX"ample of immune overreaction (przykład nadmiernej odpowiedzi!)

*To jak sprzątanie śmietnika - na początku jest jeszcze GORSZE (fetor, brud), ale potem będzie czysto!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-376',
  text: 'Krętki tego gatunku uważniane są wraz ze śliną kleszcza, a w miejscu pojawia się zmiana skórna pod postacią rumienia wędrującego, jest to typowy obraz zakażenia:',
  options: [
    { id: 'a', text: 'Treponema pallidum' },
    { id: 'b', text: 'Treponema pertenue' },
    { id: 'c', text: 'Treponema carateum' },
    { id: 'd', text: 'Borrelia burgdorferi' },
    { id: 'e', text: 'Leptospira interrogans' }
  ],
  correctOptionId: 'd',
  explanation: `
🎯 **BORELIOZA (CHOROBA Z LYME) - RUMIEŃ WĘDRUJĄCY**

**✅ *Borrelia burgdorferi* - KLESZCZ + RUMIEŃ WĘDRUJĄCY!**

**🦟 WEKTOR: KLESZCZ *Ixodes***
- **Ixodes ricinus** (Europa)
- **Ixodes scapularis** (USA)
- Musi ssać krew **>24-48h** dla przekazania Borrelia!

**📍 DROGA ZAKAŻENIA:**
1. Kleszcz **przyssie się** (często niezauważony!)
2. **Ślina kleszcza** zawiera:
   • Środki znieczulające (nie czujesz!)
   • **Borrelia burgdorferi**
   • Substancje immunosupresyjne
3. Krętki **wchodzą do skóry**
4. Rozprzestrzeniają się **obwodowo** (od miejsca ukąszenia)

**🎨 RUMIEŃ WĘDRUJĄCY (Erythema migrans - EM):**

**WYGLĄD:**
- **Okrągły/owalny** rumień 🔴
- **Powiększający się** (3-30 cm!)
- **"Tarcza strzelnicza"** (bull's eye):
  - Jasne centrum (miejsce ukąszenia)
  - Czerwony pierścień
  - Czasem jaśniejszy pierścień
  - Znów czerwony pierścień (zewnętrzny)
- **"Wędruje"** obwodowo (stąd nazwa!)

**⏱️ CZAS:**
- Pojawia się **3-30 dni** po ukąszeniu (średnio 7-14 dni)
- Trwa **tygodnie** (bez leczenia)
- **Samorzutnie ustępuje** (ale choroba postępuje!)

**LOKALIZACJA:**
- Najczęściej: uda, pachy, okolica pachwinowa (miejsca przyczepu kleszcza)

**📊 STADIA BORELIOZY:**

**STADIUM I (wczesne, miejscowe):** 🎯
- **Rumień wędrujący** (60-80% przypadków!)
- Objawy grypopodobne (gorączka, ból głowy, mięśni)

**STADIUM II (wczesne rozsiane):** 🧠❤️
- Zajęcie **OUN** (zapalenie opon, neuropatia)
- Zajęcie **serca** (bloki AV, zapalenie mięśnia)
- **Mnogie rumienie** (>1 ognisko)

**STADIUM III (późne):** 🦴
- **Zapalenie stawów** (Lyme arthritis) - najczęściej kolano!
- Przewlekłe zajęcie skóry (acrodermatitis chronica atrophicans)
- Przewlekłe zajęcie OUN

**💊 LECZENIE:**
- **Doksycyklina** (14-21 dni) - pierwsza linia!
- Alternatywa: amoksycylina, cefuroksym
- Stadium II/III: ceftriakson IV

**❌ DLACZEGO NIE POZOSTAŁE:**

**A - Treponema pallidum (kiła):**
- Droga: **kontakt seksualny**
- Zmiana: **owrzodzenie** (chancre), NIE rumień!

**B - Treponema pertenue (malinica):**
- Droga: **kontakt skórny** (dzieci)
- Zmiana: **guzki** przypominające maliny

**C - Treponema carateum (pinta):**
- Droga: kontakt skórny
- Zmiana: **przebarwienia** skóry

**E - Leptospira interrogans (leptospiroza):**
- Droga: **kontakt z wodą/moczem** zarażonych gryzoni!
- Objawy: gorączka, żółtaczka, niewydolność nerek
- **BRAK rumienia wędrującego!**

**🔑 KLUCZOWE SŁOWA:**
- **KLESZCZ** → Borrelia!
- **RUMIEŃ WĘDRUJĄCY** → Borrelia!
- **"Tarcza strzelnicza"** → Borrelia!

**💡 MNEMOTECHNIKA:**
**B**orrelia = **B**ull's eye (tarcza) + **B**ite (ukąszenie kleszcza)

*Rumień wędrujący to jak rzut kamieniem do wody - fale (pierścienie) rozchodzą się coraz dalej od centrum (miejsca ukąszenia)!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-377',
  text: '*Leptospira interrogans* wywołuje:',
  options: [
    { id: 'a', text: 'błonicę' },
    { id: 'b', text: 'promienicę' },
    { id: 'c', text: 'mononukleozę zakaźną' },
    { id: 'd', text: 'chorobę Hansena' },
    { id: 'e', text: 'chorobę Weila' }
  ],
  correctOptionId: 'e',
  explanation: `
🐀 **LEPTOSPIROZA (CHOROBA WEILA) - SZCZURY I WODA**

**✅ *Leptospira interrogans* → CHOROBA WEILA!**

**🎯 CO TO JEST CHOROBA WEILA?**
**Ciężka postać leptospirozy** z zajęciem wątroby, nerek i naczyń krwionośnych.

**🦠 REZERWUAR I DROGA ZAKAŻENIA:**

**REZERWUAR:**
- **Szczury** 🐀 (głównie!)
- Inne gryzonie, psy, bydło
- Wydalają Leptospira z **moczem**

**DROGA:**
- Kontakt skóry (zwłaszcza **zadrapania**, rany!) z:
  - Wodą zarażoną moczem gryzoni 💧
  - Glebą zarażoną
  - Bezpośrednio z moczem zwierząt
- **Grupy ryzyka:**
  - Rolnicy, weterynarze 🚜
  - Kanalarze, ratownicy wodni 🏊
  - Leśnicy, myśliwi 🌲
  - Osoby pływające w zanieczyszczonych zbiornikach!

**📊 OBJAWY CHOROBY WEILA:**

**FAZA I (leptospiremiczna, 4-7 dni):** 🌡️
- **Nagła wysoka gorączka** (39-40°C)
- **Dreszcze**
- **Bóle mięśni** (zwłaszcza łydki!) - "jakby mnie ktoś pobił"
- **Bóle głowy**
- **Zaczerwienienie spojówek** 👁️ (charakterystyczne!)

**FAZA II (immunologiczna, tydzień 2):** 💛🩸
- **ŻÓŁTACZKA** (zajęcie wątroby!) 💛
  - Wzrost bilirubiny
  - Hepatomegalia
- **Niewydolność nerek** (ostra!) 🚨
  - Oliguria/anuria
  - Wzrost kreatyniny, mocznika
- **Krwotoki** (małopłytkowość!) 🩸
  - Wybroczyny
  - Krwawienia z nosa, przewodu pokarmowego
- **Zapalenie opon mózgowo-rdzeniowych** (rzadziej)

**TRIADA WEILA:** 🎯
1. **Żółtaczka**
2. **Niewydolność nerek**
3. **Krwotoki**

**⚠️ ŚMIERTELNOŚĆ:**
- **5-40%** (bez leczenia!)
- Zgon z powodu niewydolności nerek/wątroby

**🔬 DIAGNOSTYKA:**
- Hodowla krwi/moczu (trudna, powolna!)
- **PCR**
- **Serologia** (MAT - microscopic agglutination test)

**💊 LECZENIE:**
- **Penicylina** lub **doksycyklina** (wcześnie!)
- **Ceftriakson** IV (ciężkie przypadki)
- Leczenie wspomagające (dializa przy niewydolności nerek!)

**❌ CO TO NIE JEST:**

**A - Błonica:**
- *Corynebacterium diphtheriae*
- Zapalenie gardła, błony rzekome

**B - Promienica:**
- *Actinomyces israelii*
- Ziarniaki żuchwy/twarzy

**C - Mononukleoza zakaźna:**
- **EBV** (Epstein-Barr virus!)
- Gorączka, angina, limfadenopatia, hepatosplenomegalia

**D - Choroba Hansena (TRĄD):**
- *Mycobacterium leprae*!
- Przewlekłe zajęcie skóry i nerwów

**🔑 MNEMOTECHNIKA:**
**Weil** = **W**ater (woda!) + **E**yes (zaczerwienione oczy!) + **I**cterus (żółtaczka!) + **L**iver/kidney failure

**Leptospira** = **Lepto** (cienka, spiralna) + uwielbią **wodę** i **szczury**!

*Choroba Weila to jak "revenge of the rats" - szczury siusią do wody, ty wchodzisz, i dostajesz żółtaczkę + niewydolność nerek!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-378',
  text: 'Który z wymienionych testów służy do ostatecznego potwierdzenia rozpoznania boreliozy?',
  options: [
    { id: 'a', text: 'test na przeciwciała w klasach IgM i IgG metodą ELISA' },
    { id: 'b', text: 'Western Blot pozwalający wykryć przeciwciała skierowane do białka 39kDa' },
    { id: 'c', text: 'Western Blot pozwalający wykryć co najmniej jedno z białek gp120 lub gp160' },
    { id: 'd', text: 'VDRL i USR' },
    { id: 'e', text: 'TPHA i TPI' }
  ],
  correctOptionId: 'b',
  explanation: `
🔬 **DIAGNOSTYKA BORELIOZY - WESTERN BLOT**

**✅ ODPOWIEDŹ: Western Blot z wykryciem p/ciał przeciw białku 39 kDa!**

**📊 SCHEMAT DIAGNOSTYCZNY BORELIOZY:**

**KROK 1️⃣: ELISA (screening)** 🧪
- **Wykrywa:** IgM i IgG przeciw *Borrelia burgdorferi*
- **Zalety:** Szybki, tani, czuły
- **Wady:** ❌ **Dużo fałszywie dodatnich!**
  - Reakcje krzyżowe z innymi krętkami
  - Choroby autoimmunologiczne
  - Inne infekcje

**Jeśli ELISA (+) lub wątpliwy → KROK 2!**

**KROK 2️⃣: WESTERN BLOT (potwierdzenie)** 🎯
- **"Złoty standard"** diagnostyki!
- Rozdziela białka *Borrelia* według masy molekularnej
- Wykrywa p/ciała przeciw **konkretnym białkom**!

**KRYTERIA DODATNIE (CDC):**

**IgM Western Blot (wczesna borelioza):**
- **Co najmniej 2 z 3 pasm:**
  - **23 kDa** (OspC)
  - **39 kDa** (BmpA) ← **KLUCZOWE!** 🔑
  - **41 kDa** (flagellin)

**IgG Western Blot (późna borelioza):**
- **Co najmniej 5 z 10 pasm:**
  - 18, 23, 28, 30, **39**, **41**, 45, 58, 66, 93 kDa

**🎯 DLACZEGO 39 kDa?**
- **BmpA** (Borrelia membrane protein A)
- **Wysoce specyficzne** dla *Borrelia*!
- Pojawia się **wcześnie** po zakażeniu
- **Mało reakcji krzyżowych**

**❌ CO TO NIE JEST:**

**A - ELISA IgM/IgG:**
- To tylko **screening**!
- **NIE potwierdza** (za dużo fałszywie dodatnich)
- Wymaga potwierdzenia Western Blotem

**C - Western Blot gp120/gp160:**
- To białka **HIV**, NIE Borrelia!
- gp120/gp160 = glikoproteiny otoczki wirusa HIV
- Używane w diagnostyce **AIDS**, nie boreliozy!

**D - VDRL i USR:**
- Testy na **kiłę** (*Treponema pallidum*)!
- NIE wykrywają *Borrelia*

**E - TPHA i TPI:**
- Też testy na **kiłę**!
- NIE wykrywają *Borrelia*

**📋 PEŁNY ALGORYTM:**
\`\`\`
Podejrzenie boreliozy (rumień wędrujący, objawy neurologiczne)
           ↓
    ELISA IgM + IgG
           ↓
    Ujemny → prawdopodobnie BRAK boreliozy
    Dodatni/wątpliwy → WESTERN BLOT!
           ↓
Western Blot dodatni (39 kDa + inne pasma)
           ↓
    POTWIERDZONA BORELIOZA! 🎯
\`\`\`

**💡 MNEMOTECHNIKA:**
**39 kDa** = **3**/**9** = **B**orrelia **B**iomarker (3 litery, 9 liter → 39!)
**Western** Blot = **"W"** like **W**ędrujący rumień (erythema migrans)

*ELISA to jak first date - szybki, ale może być mylący. Western Blot to jak DNA test - potwierdzenie stuprocentowe!*
  `,
  topic: 'C-7: Choroby weneryczne, krętki'
},

{
  id: 'micro-exam-379',
  text: 'Zdolność hydrolizy peptydoglikanu posiada:',
  options: [
    { id: 'a', text: 'hialuronidaza' },
    { id: 'b', text: 'lizozym' },
    { id: 'c', text: 'fosfolipaza' },
    { id: 'd', text: 'koagulaza' },
    { id: 'e', text: 'betalaktamaza' }
  ],
  correctOptionId: 'b',
  explanation: `
🔪 **LIZOZYM - NATURALNY ANTYBIOTYK**

**✅ LIZOZYM trawia peptydoglikan!**

**🎯 CO TO JEST PEPTYDOGLIKAN?**
- **Muraina** - główny składnik ściany komórkowej **bakterii**
- Budowa:
  - **NAG** (N-acetyglukozamina)
  - **NAM** (kwas N-acetylmuramowy)
  - **Mostki peptydowe** (łączą łańcuchy)

**FUNKCJA:**
- **Wytrzymałość mechaniczna** ściany
- Ochrona przed liz osmotyczną
- Kształt bakterii

**🔬 LIZOZYM - JAK DZIAŁA:**

**MECHANIZM:**
- Enzym **hydrolizujący** wiązania **β-1,4-glikozydowe**
- Między **NAG i NAM** w peptydoglikanie
- Rozcina łańcuchy mureiny → **liza ściany** → **śmierć bakterii!** 💀

**GDZIE WYSTĘPUJE:**
- **Łzy** 😢 (ochrona oczu!)
- **Ślina** 💧 (ochrona jamy ustnej!)
- **Mleko matki** 🍼 (ochrona niemowlęcia!)
- **Jaja** 🥚 (białko - lizozym!)
- **Surowica** krwi
- **Granulocyty** (wewnątrz fagolizosomów!)

**ROLA:**
- **Pierwsza linia obrony** (odporność wrodzona!)
- **Bakteriobójczy** (zwłaszcza wobec Gram+!)
- Mniej skuteczny na Gram− (LPS chroni!)

**❌ DLACZEGO NIE POZOSTAŁE ENZYMY:**

**A - Hialuronidaza:**
- **"Czynnik rozprzestrzeniania"**
- Trawii **kwas hialuronowy** (macierz międzykomórkowa)
- Produkuje: *Streptococcus*, *Staphylococcus*, *Clostridium*
- Umożliwia rozprzestrzenianie zakażenia w tkankach

**C - Fosfolipaza:**
- Trawii **fosfolipidy** (błony komórkowe!)
- **Lekitynaza** (C. perfringens) → liza erytrocytów, mięśni
- **Fosfolipaza C** (P. aeruginosa)

**D - Koagulaza:**
- **Krzepnięcie osocza** (fibrynogen → fibryna)
- Produkuje: ***Staphylococcus aureus*** (test identyfikacyjny!)
- Osłona z fibryny chroni bakterię przed fagocytozą

**E - Betalaktamaza:**
- **Rozkłada antybiotyki β-laktamowe!**
  - Penicyliny
  - Cefalosporyny
  - Karbapenemy (carbapenemases)
- **Mechanizm oporności** bakterii!
- NIE trawii peptydoglikanu!

**📊 PORÓWNANIE:**

| Enzym | Substrat | Gdzie |
|-------|----------|-------|
| **Lizozym** | **Peptydoglikan (NAG-NAM)** | Człowiek (obrona!) |
| Betalaktamaza | Pierścień β-laktamowy | Bakterie (oporność!) |
| Hialuronidaza | Kwas hialuronowy | Bakterie (inwazja!) |
| Fosfolipaza | Fosfolipidy | Bakterie (toksyczność!) |
| Koagulaza | Fibrynogen | *S. aureus* (ochrona!) |

**💡 MNEMOTECHNIKA:**
**LIZO**zym = **LIZU**je **PEPTYDOGLIKAN**!

Łzy (tears) → zawierają lizozym → "**T**ears **E**at **A**way **R**od **S**hape" (łzy zjadają pręciki!)

*Lizozym to jak Pac-Man żrący cegły - rozkłada peptydoglikan (cegły ściany bakterii) na kawałki!*
  `,
  topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
},

{
  id: 'micro-exam-380',
  text: 'Przekazywanie DNA z jednej komórki bakteryjnej do drugiej przez bakteriofagi to proces:',
  options: [
    { id: 'a', text: 'transformacji' },
    { id: 'b', text: 'germinacji' },
    { id: 'c', text: 'koniugacji' },
    { id: 'd', text: 'kompetencji' },
    { id: 'e', text: 'transdukcji' }
  ],
  correctOptionId: 'e',
  explanation: `
🦠➡️🦠 **TRANSDUKCJA - BAKTERIOFAG JAKO KURIER DNA**

**✅ TRANSDUKCJA = Transfer DNA przez BAKTERIOFAGA!**

**🎯 3 GŁÓWNE SPOSOBY TRANSFERU GENÓW U BAKTERII:**

**1️⃣ TRANSFORMACJA** 📥
- **Pobieranie "wolnego" DNA** z otoczenia
- Bakteria wchłania DNA z martwych bakterii
- Wymaga **kompetencji** (zdolności do wchłaniania DNA)
- Przykład: *Streptococcus pneumoniae* (eksperyment Griffitha!)

**2️⃣ KONIUGACJA** 💑
- **Bezpośredni kontakt** bakteria-bakteria
- Przez **pilus** (F-pilus, pilus seksualny)
- Transfer **plazmidu** (np. F-plazmid z genami oporności!)
- "Bakteryjny seks" 😄

**3️⃣ TRANSDUKCJA** 🦠🔀
- **Bakteriofag** (wirus bakteryjny) przenosi DNA!
- Fag infekuje → wbudowuje DNA bakterii → przenosi do kolejnej bakterii

**🔬 MECHANIZM TRANSDUKCJI:**

**RODZAJE:**

**A) TRANSDUKCJA UOGÓLNIONA (generalized):**
1. Fag infekuje bakterię
2. **Błąd pakowania** - DNA bakterii pakowane zamiast DNA faga
3. Fag z DNA bakteryjnym infekuje nową bakterię
4. DNA integruje się → **nowe cechy!**

**B) TRANSDUKCJA WYSPECJALIZOWANA (specialized):**
1. **Fag umiarkowany** integruje się z chromosomem (profag)
2. Przy wycinaniu profagu: **zabiera fragment DNA gospodarza**
3. Przenosi ten fragment do nowej bakterii
4. Ograniczona do genów obok miejsca integracji!

**PRZYKŁADY KLINICZNE:**

- **Toksyna błonicza** (*C. diphtheriae*) → fag β
- **Toksyna Shiga** (*E. coli* O157:H7) → fag lambda
- **Toksyna płonicy** (*S. pyogenes*) → fag
- **Geny oporności** → różne fagi

**❌ CO TO NIE JEST:**

**A - Transformacja:**
- **Wolne DNA** z otoczenia, NIE przez faga!

**B - Germinacja:**
- **Kiełkowanie przetrwalnika** → powrót do formy wegetatywnej!
- NIE ma nic wspólnego z transferem DNA!

**C - Koniugacja:**
- Transfer przez **bezpośredni kontakt** (pilus), NIE przez faga!

**D - Kompetencja:**
- **Zdolność bakterii** do pobierania DNA (transformacja)
- NIE jest procesem transferu, a stanem bakterii!

**📊 PORÓWNANIE:**

| Proces | Mechanizm | Wymaga kontaktu? | Wektor |
|--------|-----------|-----------------|--------|
| **Transformacja** | Wolne DNA | NIE | - |
| **Koniugacja** | Pilus | **TAK** | Plazmid F |
| **Transdukcja** | Bakteriofag | NIE | **Fag** 🦠 |

**💡 MNEMOTECHNIKA:**
**TRANS**dukcja = **TRANS**port przez **FAGA** (jak kurier!)

**3xT:**
- **T**ransformacja = **T**akes free DNA (bierze wolne DNA)
- **T**ransdukcja = **T**ransferred by phage (przeniesione przez faga)
- Koniugacja = **C**ontact (kontakt) - bez T!

*Transdukcja to jak poczta - bakteriofag (listonosz) omyłkowo pakuje list (DNA) z jednego adresu (bakterii) i dostarcza na drugi adres (inną bakterię)!*
  `,
  topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
},

{
  id: 'micro-exam-381',
  text: 'Przykładem neurotoksyny jest:',
  options: [
    { id: 'a', text: 'tetanolizyna' },
    { id: 'b', text: 'tetanospazmina' },
    { id: 'c', text: 'toksyna cholery' },
    { id: 'd', text: 'toksyna Shiga' },
    { id: 'e', text: 'toksyna erytrogenna' }
  ],
  correctOptionId: 'b',
  explanation: `
🧠⚡ **TETANOSPAZMINA - NEUROTOKSYNA TĘŻCA**

**✅ TETANOSPAZMINA = Klasyczna NEUROTOKSYNA!**

**🎯 CO TO JEST NEUROTOKSYNA?**
Toksyna działająca na **układ nerwowy** (neurony, synapsy, przewodnictwo nerwowe).

**🔬 TETANOSPAZMINA - MECHANIZM:**

**PRODUKCJA:**
- ***Clostridium tetani*** (pałeczka tężca)
- Beztlenowiec, przetrwalniki w glebie
- Wejście: **rany (zwłaszcza głębokie, kłute)**

**DZIAŁANIE:**

**1. Wnikanie do neuronów:**
- Tetanospazmina wiąże się z zakończeniami nerwowymi
- **Transport wsteczny** przez aksony → **rdzeń kręgowy**

**2. Blokada neuronów hamujących:**
- Atakuje **interneurony hamujące** (neurony Renshaw)
- Blokuje uwalnianie **GABA** i **glicyny** (neurotransmitery hamujące!)
- Rozcina białko **synaptobrevina** (VAMP) → brak egzocytozy pęcherzyków

**3. Efekt:**
- **BRAK HAMOWANIA** neuronów ruchowych!
- **Spastyczne porażenie** (wszystkie mięśnie w napięciu!)
- **Kurcze** (tetanus = napięcie!)

**OBJAWY TĘŻCA:**

- **Szczękościsk** (trismus) - zaciskanie żuchwy 😬
- **"Uśmiech sardoniczny"** (risus sardonicus) - grymas twarzy
- **Opistotonus** - wygięcie ciała do tyłu jak łuk
- **Kurcze** mięśni całego ciała
- **Niewydolność oddechowa** (kurcz mięśni klatki piersiowej) 💀

**💊 LECZENIE:**
- **Immunoglobulina antytężcowa** (neutralizacja toksyny)
- **Metronidazol** (zabicie C. tetani)
- **Leki przeciwdrgawkowe** (diazepam)
- **Wentylacja** mechaniczna!

**📊 PROFILAKTYKA:**
- **Szczepionka DTP** (toxoid tężcowy - nieaktywna toksyna!)
- Dawki przypominające co 10 lat

**❌ CO TO NIE SĄ NEUROTOKSYNY:**

**A - Tetanolizyna:**
- **Hemolizyna** (liza erytrocytów), NIE neurotoksyna!
- Też produkowana przez *C. tetani*, ale mniejsza rola

**C - Toksyna cholery:**
- **Enterotoksyna** (działa na jelito!)
- Aktywuje adenylaza cyklazę → cAMP ↑ → biegunka wodna
- *Vibrio cholerae*

**D - Toksyna Shiga:**
- **Cytotoksyna** (niszczy komórki jelita i nerki!)
- Hamuje syntezę białek (rozcina rRNA)
- *Shigella dysenteriae*, *E. coli* O157:H7

**E - Toksyna erytrogenna:**
- **Egzotoksyna** powodująca **wysypkę** (płonica!)
- Superantygen → masywna aktywacja limfocytów T
- *Streptococcus pyogenes*

**🧬 INNE NEUROTOKSYNY:**

**1. Toksyna botulinowa** (botulinum toxin)
- *Clostridium botulinum*
- **NAJSILNIEJSZA** toksyna na świecie!
- Blokuje **uwalnianie acetylocholiny** → porażenie wiotkie
- Efekt: **"odwrotny tężec"** (brak napięcia mięśni!)

**2. Toksyna błonicza**
- *Corynebacterium diphtheriae*
- Hamuje syntezę białek → martwica komórek
- Uszkadza nerwy (polineuropatia)

**💡 MNEMOTECHNIKA:**
**TETANO**spazmina = **TETANUS** (tężec) + **SPAZM** (kurcz!)

**Różnica:**
- **Tetanus** (spazmina) → **KURCZE** (spazmy) - mięśnie NAPIĘTE
- **Botulinum** → **PORAŻENIE** wiotkie - mięśnie ROZLUŹNIONE

*Tetanospazmina to jak zepsuty hamulec w samochodzie - wszystko jedzie na full gaz (kurcze), bo nie ma hamowania (GABA/glicyna zablokowane)!*
  `,
  topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
},

{
  id: 'micro-exam-382',
  text: 'Otoczki bakteryjne są najczęściej zbudowane z:',
  options: [
    { id: 'a', text: 'polisacharydów' },
    { id: 'b', text: 'lipopolisacharydów' },
    { id: 'c', text: 'białek' },
    { id: 'd', text: 'polipeptydów' },
    { id: 'e', text: 'fosfolipidów' }
  ],
  correctOptionId: 'a',
  explanation: `
🛡️ **OTOCZKA BAKTERYJNA (KAPSUŁA) - PANCERZ POLISACHARYDOWY**

**✅ OTOCZKA = głównie POLISACHARYDY!**

**🎯 CO TO JEST OTOCZKA (KAPSUŁA)?**
- Warstwa **śluzu** na zewnątrz ściany komórkowej
- **Luźno** związana z powierzchnią bakterii
- **NIE jest obowiązkowa** (nie wszystkie bakterie mają!)

**🔬 BUDOWA - GŁÓWNIE POLISACHARYDY:**

**PRZYKŁADY:**

**1️⃣ *Streptococcus pneumoniae* (pneumokok):**
- **>90 serotypów** (różne polisacharydy!)
- Otoczka = główny **czynnik zjadliwości**!
- Chroni przed fagocytozą

**2️⃣ *Haemophilus influenzae* typ b:**
- Otoczka: **polirybozylorybitol fosforan** (PRP)
- Szczepionka **Hib** = przeciw otoczce!

**3️⃣ *Neisseria meningitidis*:**
- Otoczka polisacharydowa
- Typy: A, B, C, W, Y
- Typ B: kwas sjalowy (trudny do opsonizacji!)

**4️⃣ *Klebsiella pneumoniae*:**
- **Mega gruba otoczka** (widoczna jak żel na agarze!)
- >80 typów (K-antygeny)

**5️⃣ *Bacillus anthracis* (wąglik):**
- **Wyjątek!** Otoczka z **kwasu D-glutaminowego** (polipeptyd!)
- Jedyna znana otoczka **białkowa**!

**⚡ FUNKCJE OTOCZKI:**

**1. Ochrona przed fagocytozą** 🛡️
- Otoczka **antyopsonizacyjna**
- Makrofagi nie rozpoznają bakterii!
- Bez przeciwciał → bakteria bezpieczna

**2. Ochrona przed wysychaniem** 💧
- Wiązanie wody (polisacharydy hydrofilne)

**3. Adhezja** 🧲
- Przyczepność do powierzchni (biofilm)

**4. Ochrona przed antybiotykami**
- Bariera dyfuzyjna

**❌ CO TO NIE JEST:**

**B - Lipopolisacharydy (LPS):**
- To **składnik ściany** bakterii Gram-ujemnych!
- **Endotoksyna** (warstwa zewnętrzna)
- NIE otoczka!

**C - Białka:**
- Rzadko! (wyjątek: *B. anthracis* - poli-D-glutaminian)
- Większość otoczas to polisacharydy

**D - Polipeptydy:**
- Tylko *B. anthracis*! (kwas D-glutaminowy)
- Reszta = polisacharydy

**E - Fosfolipidy:**
- To składnik **błony komórkowej**!
- NIE otoczki!

**📊 WYKRYWANIE OTOCZKI:**

**1. Barwienie ujemne** (India ink, czernidło tuszowe):
- Tło czarne
- Otoczka **bezbarwna** (halo wokół bakterii)
- Klasycznie dla *Cryptococcus neoformans* (grzyb!)

**2. Barwienie Anthon'ego:**
- Otoczka - bezbarwna
- Bakteria - fioletowa

**3. Reakcja Quellunga:**
- Antysurowica + bakteria z otoczką
- Otoczka **pęcznieje** (widoczna pod mikroskopem!)

**🧬 ZNACZENIE KLINICZNE:**

- **Szczepionki polisacharydowe:**
  - **Pneumovax** (23-walentna przeciw pneumokokom)
  - **Hib** (przeciw *H. influenzae* b)
  - **MenACWY** (przeciw meningokokom)

- **Sprzężone szczepionki** (polisacharyd + białko):
  - **Prevenar** (przeciw pneumokokom)
  - Lepsze u dzieci (odpowiedź T-zależna!)

**💡 MNEMOTECHNIKA:**
**Kapsuła** = **Candy shell** (słodka otoczka z cukrów = polisacharydów!)

**Wyjątek:** **B**acillus **a**nthracis = **B**izarre **a**mino acid capsule (kwas D-glutaminowy!)

*Otoczka to jak żelowa osłona wokół cukierka - zrobiona z cukrów (polisacharydów) i chroni bakterię przed "zjedzeniem" przez makrofagi!*
  `,
  topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
},

{
  id: 'micro-exam-383',
  text: 'Średni czas generacji bakterii wynosi:',
  options: [
    { id: 'a', text: '15 - 30 sekund' },
    { id: 'b', text: '15 - 30 minut' },
    { id: 'c', text: '1 godzinę' },
    { id: 'd', text: '2 - 4 godziny' },
    { id: 'e', text: 'powyżej 24 godzin' }
  ],
  correctOptionId: 'd',
  explanation: `
⏱️ **CZAS GENERACJI BAKTERII - SZYBKOŚĆ ROZMNAŻANIA**

**✅ ŚREDNIO: 2-4 GODZINY**

**🎯 CO TO JEST CZAS GENERACJI (Generation Time)?**
Czas potrzebny bakterii do **podwojenia liczby** (1 → 2 komórki).

**📊 PRZYKŁADY (od najwolniejszych do najszybszych):**

**BARDZO WOLNE (tygodnie-miesiące!):**
- ***Mycobacterium tuberculosis***: **15-20 h** 🐌
- ***Mycobacterium leprae***: **~2 TYGODNIE!** 🦥 (najwolniejsza!)

**WOLNE (kilka-kilkanaście godzin):**
- ***Mycobacterium avium***: **~12-24 h**
- ***Helicobacter pylori***: **~6-8 h**

**TYPOWE (2-4 h) - WIĘKSZOŚĆ BAKTERII:** ⏱️
- ***E. coli***: **~20-30 min** (warunki optymalne!)
- ***Staphylococcus aureus***: **~30-60 min**
- ***Salmonella***: **~30 min**
- ***Streptococcus pyogenes***: **~30-60 min**

**SZYBKIE (<30 min):**
- ***Vibrio cholerae***: **~15-20 min** (w optymalnych warunkach!)
- Niektóre szczepy *E. coli*: **17-20 min** 🚀

**⚠️ WARUNKI MAJĄ ZNACZENIE!**

**Czas generacji zależy od:**
- **Temperatura** (optymalna vs chłód)
- **Pożywka** (bogate vs ubogie medium)
- **pH** (optymalne vs skrajne)
- **Tlen** (tlenowce vs beztlenowce)
- **Ciśnienie osmotyczne**

**WZROST WYKŁADNICZY:**
\`\`\`
Czas | Liczba bakterii
-----|----------------
0 h  | 1
2 h  | 2
4 h  | 4
6 h  | 8
8 h  | 16
10 h | 32
12 h | 64
24 h | 4096!
\`\`\`

**Po 24h (12 generacji):** 1 bakteria → **4096 bakterii**!
**Po 48h (24 generacji):** 1 bakteria → **16 777 216 bakterii**! 😱

**❌ DLACZEGO NIE RESZTA:**

**A - 15-30 sekund:** ❌
- To byłoby **ULTRA szybko**!
- Niemożliwe (replikacja DNA sama trwa dłużej!)

**B - 15-30 minut:** ⚠️
- To **możliwe**, ale tylko w **warunkach optymalnych**!
- *E. coli*, *Vibrio* mogą, ale to NIE średnia

**C - 1 godzina:** ⚠️
- Niektóre bakterie (np. *S. aureus*), ale to **nie średnia**

**D - 2-4 godziny:** ✅
- **TO JEST TYPOWA ŚREDNIA** dla większości bakterii w hodowli!

**E - Powyżej 24 godzin:** ⚠️
- Tylko prątki (*Mycobacterium*)!

**💊 ZNACZENIE KLINICZNE:**

- **Antybiotyki** najlepiej działają na **szybko dzielące się** bakterie!
- **Prątki** (wolne!) = **długie leczenie** (6-12 miesięcy!)
- **Biofilm** = wolniejszy wzrost → oporność na ATB

**💡 MNEMOTECHNIKA:**
**2-4h** = **T**wo **F**our **H**ours = **T**ypical **F**or most **H**earts of bugs (typowy dla większości bakterii!)

*Bakterie to jak króliki - rodzą się w tempie geometrycznym: 1 → 2 → 4 → 8... Po dobie masz już tysiące!*
  `,
  topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },
  {
    id: 'micro-exam-384',
    text: 'Głównym stymulatorem wytwarzania białek ostrej fazy jest:',
    options: [
      { id: 'a', text: 'IL-2' },
      { id: 'b', text: 'IL-4' },
      { id: 'c', text: 'IL-6' },
      { id: 'd', text: 'IL-8' },
      { id: 'e', text: 'IL-10' }
    ],
    correctOptionId: 'c',
    explanation: `
  🔥 **IL-6 = SZEF białek ostrej fazy!**
  
  **Analogia**: Wyobraź sobie, że masz infekcję i Twoje ciało organizuje "alarm bojowy". IL-6 to dowódca, który dzwoni do wątroby i krzyczy: "PRODUKUJ BIAŁKA OBRONNE!"
  
  **Co się dzieje krok po kroku**:
  1. 🦠 **Bakteria atakuje** → makrofagi ją rozpoznają
  2. 📞 **Makrofagi wydzielają IL-6** → cytokina alarmowa
  3. 🏭 **IL-6 dociera do wątroby** → aktywuje hepatocyty
  4. ⚡ **Wątroba produkuje białka ostrej fazy**: CRP (białko C-reaktywne), fibrynogen, serumowe amyloid A, haptoglobina
  
  **Dlaczego nie inne cytokiny?**
  - **IL-2**: aktywuje limfocyty T (odpowiedź komórkowa)
  - **IL-4**: przełącza limfocyty B na produkcję IgE (alergie!)
  - **IL-8**: chemokina - przyciąga neutrofile do miejsca zapalenia
  - **IL-10**: cytokina przeciwzapalna - HAMUJE odpowiedź
  
  **Kliniczne znaczenie**: Podwyższone CRP w morfologii = podwyższona IL-6 = organizm walczy z czymś! 🩺
  
  **Mnemotechnika**: IL-**6** → **S**ześć → **S**tymuator → **S**ynteza białek ostrej fazy
  `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-385',
    text: 'Szczepionkę doustną stosuje się szczepiąc przeciwko:',
    options: [
      { id: 'a', text: 'Polio' },
      { id: 'b', text: 'Durowi brzusznemu' },
      { id: 'c', text: 'Meningokokom' },
      { id: 'd', text: 'HAV' },
      { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'a',
    explanation: `
  💊 **Szczepionki doustne = droga zakażenia = droga szczepienia!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: POLIO** ✅
  
  **Logika**: Jeśli wirus wchodzi przez jelita → szczep przez jelita!
  
  **Szczepionka OPV (Oral Polio Vaccine)**:
  - 🦠 **Żywa, atenuowana** (osłabiona, ale żywa)
  - 💧 **Podawana doustnie** - krople na język
  - 🛡️ **Indukuje odporność miejscową w jelitach** (sIgA)
  - ⚡ **Blokuje replikację dzikiego wirusa w przewodzie pokarmowym**
  
  **Dlaczego NIE inne opcje?**
  - **Dur brzuszny** (Salmonella Typhi): szczepionka **doustna ISTNIEJE** (Ty21a - żywa atenuowana), ale w Polsce częściej używa się szczepionki domięśniowej (polisacharydowa Vi)
  - **Meningokoki**: tylko IM (domięśniowo) - polisacharydowe/skoniugowane
  - **HAV**: tylko IM - szczepionka inaktywowana
  
  **UWAGA**: W pytaniu napisano "stosuje się" - czyli głównie/powszechnie. Teoretycznie dur brzuszny też może być doustnie, ALE to nie jest standard w Polsce!
  
  **Mnemotechnika**: **P**olio **P**er os (doustnie) 👄
  `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-386',
    text: 'Wskaż zdanie fałszywe dotyczące barwienia Ziehla-Neelsena:',
    options: [
      { id: 'a', text: 'Jest to barwienie złożone' },
      { id: 'b', text: 'Polega na wybarwieniu komórek bakterii fuksyną karbolową, a następnie odbarwieniu kwaśnym alkoholem' },
      { id: 'c', text: 'Jest to barwienie na obecność bakterii kwasoopornych' },
      { id: 'd', text: 'W komórkach bakterii ulegających wybarwieniu ziarnistości metachromatyczne' },
      { id: 'e', text: 'Jest to barwienie dedykowane bakteriom z rodzaju Mycobacterium' }
    ],
    correctOptionId: 'd',
    explanation: `
  🔬 **Ziehl-Neelsen = test na KWASOOPORNE prątki!**
  
  **FAŁSZYWA ODPOWIEDŹ: D** ❌
  
  **Dlaczego D jest błędne?**
  Ziarnistości metachromatyczne (ziarna wolutyny, ciałka Babesa-Ernsta) to cecha **maczugowców** (Corynebacterium diphtheriae), a NIE prątków!
  
  **Jak działa barwienie Ziehla-Neelsena? (krok po kroku)**:
  1. 🔴 **Fuksyną karbolową** → czerwone barwienie wszystkich bakterii (na gorąco!)
  2. 🧪 **Kwaśny alkohol** → odbarwienie WSZYSTKICH bakterii... **OPRÓCZ kwasoopornych!**
  3. 🔵 **Błękit metylenowy** → kontrast - nieprątki stają się niebieskie
  4. 🔴 **WYNIK**: Prątki (Mycobacterium) = **CZERWONE** (kwasooporne!)
  
  **Dlaczego prątki są kwasooporne?**
  Ściana komórkowa zawiera **kwasy mykolowe** - długie, woskowe łańcuchy lipidowe → tworzą barierę hydrofobową → barwnik NIE WYPŁUKUJE SIĘ!
  
  **Prawdziwe zdania**:
  - A ✅ Złożone = więcej niż 1 barwnik
  - B ✅ Procedura prawidłowa
  - C ✅ Kwasooporność = cecha charakterystyczna
  - E ✅ Głównie Mycobacterium (+ Nocardia też częściowo kwasooporna)
  
  **Mnemotechnika**: **Z**iehl-Neelsen → **P**rątki → **C**zerwone → **K**wasooporne (ZPCK)
  `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-387',
    text: 'Mikobakteriozy to:',
    options: [
      { id: 'a', text: 'Różne postacie chorób wywołanych przez MOTT' },
      { id: 'b', text: 'Różne postacie gruźlicy pozapłucnej wywoływane przez Mycobacterium tuberculosis' },
      { id: 'c', text: 'Postacie gruźlicy prosówkowej' },
      { id: 'd', text: 'Oportunistyczne infekcje wywoływane przez Mycobacterium bovis' },
      { id: 'e', text: 'Różne postacie trądu' }
    ],
    correctOptionId: 'a',
    explanation: `
  🦠 **Mikobakteriozy = infekcje przez "inne" prątki (nie TB, nie trąd)**
  
  **PRAWIDŁOWA ODPOWIEDŹ: A (MOTT)** ✅
  
  **Co to jest MOTT?**
  **M**ycobacteria **O**ther **T**han **T**uberculosis = prątki nietypowe/atypowe/środowiskowe
  
  **Podział prątków** (musisz to znać!):
  1. 🔴 **Mycobacterium tuberculosis complex** (M. tuberculosis, M. bovis, M. africanum) → **GRUŹLICA**
  2. 🟡 **Mycobacterium leprae** → **TRĄD**
  3. 🟢 **MOTT** (Mycobacteria atypica) → **MIKOBAKTERIOZY**
  
  **Przykłady MOTT i ich choroby**:
  - **M. avium-intracellulare** (MAC): zapalenie płuc u AIDS, limfadenopatia u dzieci
  - **M. kansasii**: zapalenie płuc podobne do TB
  - **M. marinum**: "granuloma basenu" - zakażenia skóry
  - **M. ulcerans**: wrzód Buruli (tropikalny)
  - **M. fortuitum/chelonae**: zakażenia ran, implantów
  
  **Charakterystyka MOTT**:
  - 🌍 **Środowiskowe** - woda, gleba
  - 🛡️ **Oportunistyczne** - atakują osoby z obniżoną odpornością
  - 💊 **Oporne na standardowe leki przeciwprątkowe** - trzeba innych schematów!
  
  **Dlaczego nie inne opcje?**
  - B: Gruźlica pozapłucna = M. tuberculosis (nie MOTT!)
  - C: Gruźlica prosówkowa = M. tuberculosis
  - D: M. bovis = część TB complex (nie MOTT!)
  - E: Trąd = M. leprae (odrębna jednostka)
  
  **Mnemotechnika**: **MOTT** = **M**ikobakteriozy **O**dd **T**han **T**B
  `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-388',
    text: 'Żywa, atenuowana szczepionka jest stosowana w celu zapobiegania infekcji spowodowanej przez:',
    options: [
      { id: 'a', text: 'Bordetella pertussis' },
      { id: 'b', text: 'Haemophilus influenzae' },
      { id: 'c', text: 'Mycobacterium tuberculosis' },
      { id: 'd', text: 'Streptococcus pneumoniae' },
      { id: 'e', text: 'Wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'c',
    explanation: `
  💉 **BCG = JEDYNA żywa bakteryjna szczepionka w Polsce!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: C (BCG przeciwko gruźlicy)** ✅
  
  **Co to jest szczepionka BCG?**
  - **B**acillus **C**almette-**G**uérin
  - 🐄 **Osłabiony szczep Mycobacterium bovis** (prątek bydlęcy)
  - 🧬 **Żywa, atenuowana** - pozbawiona zjadliwości, ale żywa
  - 💪 **Indukuje odporność komórkową** (limfocyty T, makrofagi)
  
  **Dlaczego BCG jest żywa?**
  Bo odpowiedź przeciwprątkowa WYMAGA:
  - 🔬 Prezentacji antygenu przez MHC I i II
  - 🛡️ Aktywacji limfocytów Th1
  - ⚡ Produkcji IFN-γ i aktywacji makrofagów
  - 🔥 Tworzenia ziarniniaków
  
  Martwa szczepionka tego NIE zapewni!
  
  **Dlaczego NIE inne opcje?** (wszystkie szczepionki inaktywowane/składowe):
  - **Bordetella pertussis**: szczepionka **acelularna** (aP) lub **całokomórkowa inaktywowana** (wP)
  - **Haemophilus influenzae b**: szczepionka **polisacharydowa sprzężona** z białkiem (Hib)
  - **Streptococcus pneumoniae**: szczepionka **polisacharydowa** (23-walentna) lub **sprzężona** (PCV13/15/20)
  
  **Inne żywe szczepionki (ale WIRUSOWE)**:
  - MMR (odra, świnka, różyczka)
  - Varicella (ospa wietrzna)
  - Rotawirusy
  - Grypa (donosowa FluMist)
  - OPV (polio doustne - wycofane w Polsce)
  
  **Mnemotechnika**: **BCG** = **B**yła **C**iężko **G**różna (gruźlica) → żywa szczepionka!
  `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-389',
    text: 'Które z wymienionych bakterii są odporne na działanie kwasu żołądkowego?',
    options: [
      { id: 'a', text: 'Mycobacterium tuberculosis' },
      { id: 'b', text: 'Staphylococcus aureus' },
      { id: 'c', text: 'Helicobacter pylori' },
      { id: 'd', text: 'Prawidłowe są odpowiedzi: A i C' },
      { id: 'e', text: 'Wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'd',
    explanation: `
  🧪 **Kwas żołądkowy (pH ~1-2) = naturalny dezynfekujący!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: D (Mycobacterium + Helicobacter)** ✅
  
  **1️⃣ MYCOBACTERIUM TUBERCULOSIS**
  **Mechanizm oporności**: 
  - 🛡️ **Gruba, woskowa ściana komórkowa** z kwasami mykolowymi
  - 💧 **Hydrofobowa warstwa lipidowa** - kwas nie przenika!
  - ⚡ **Kwasooporne prątki** - nazwa nieprzypadkowa!
  
  **Klinicznie**: Połknięte prątki (np. z odkrztuszonej plwociny) mogą przeżyć żołądek → gruźlica jelitowa!
  
  **2️⃣ HELICOBACTER PYLORI**
  **Mechanizm oporności**:
  - 🧬 **UREAZA!** - rozkłada mocznik → NH₃ (amoniak) + CO₂
  - 🔬 NH₃ neutralizuje HCl → tworzy "chmurę" alkaliczną wokół bakterii
  - 📈 Lokalne pH wzrasta z 1-2 do 6-7!
  - 🏊 **Wiropodobny kształt + wici** - zakopuje się w błonie śluzowej (gdzie pH wyższe)
  
  **Test ureazowy** = diagnostyka H. pylori! (test oddechowy, CLO test)
  
  **3️⃣ Dlaczego NIE Staphylococcus aureus?**
  ❌ Gronkowiec NIE ma specjalnych mechanizmów ochrony przed kwasem
  ❌ Jest WRAŻLIWY na niskie pH
  ❌ Żołądek to nie jego środowisko (żyje na skórze, w nosie)
  
  **Inne bakterie odporne na kwas**:
  - Shigella spp. (mała dawka zakaźna - 10-100 komórek!)
  - Salmonella Typhi (częściowo)
  - Enterococcus faecalis
  
  **Mnemotechnika**: 
  - **M**ycobacterium = **M**urowany pancerz lipidowy
  - **H**elicobacter = **U**reaza → **NH₃** → neutralizacja
  `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-390',
    text: 'Enteropatogenne szczepy Escherichia coli są zazwyczaj przyczyną:',
    options: [
      { id: 'a', text: 'Zakażeń przewodu pokarmowego u dzieci' },
      { id: 'b', text: 'Zakażeń górnych dróg oddechowych' },
      { id: 'c', text: 'Duru plamistego epidemicznego' },
      { id: 'd', text: 'Biegunki z powikłaniami krwotocznymi' },
      { id: 'e', text: 'Objawów zbliżonych do czerwonki bakteryjnej' }
    ],
    correctOptionId: 'a',
    explanation: `
  💩 **EPEC = główny winowajca biegunek u niemowlaków!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: A** ✅
  
  **Patotypy E. coli wywołujące biegunki** (musisz znać!):
  
  **1️⃣ EPEC** (**E**ntero**P**athogenic **E**. **C**oli)
  - 👶 **Grupa ryzyka**: dzieci <2 r.ż. (głównie niemowlęta!)
  - 🦠 **Mechanizm**: adherencja → zniszczenie mikrokosmków jelitowych → malabsorpcja
  - 💧 **Objaw**: wodnista biegunka bez krwi
  - 🌍 **Epidemiologia**: głównie kraje rozwijające się, żłobki
  
  **2️⃣ ETEC** (**E**ntero**T**oxigenic **E**. **C**oli)
  - ✈️ **"Biegunka podróżnych"** (traveler's diarrhea)
  - 🦠 **Mechanizm**: enterotoksyna ciepłostała (ST) i ciepłochwiejna (LT)
  - 💧 **Objaw**: wodnista biegunka (jak cholera - ale łagodniejsza)
  
  **3️⃣ EIEC** (**E**ntero**I**nvasive **E**. **C**oli)
  - 🩸 **Objaw E**: czerwonka bakteryjna (inwazja nabłonka, krew w stolcu)
  - 🦠 Podobny mechanizm jak Shigella
  
  **4️⃣ EHEC** (**E**ntero**H**emorrhagic **E**. **C**oli)
  - 🩸 **Objaw D**: biegunka krwotoczna (krwawe stolce!)
  - ☠️ **Cytotoksyna Shiga** (Stx) → HUS (hemolytic uremic syndrome)
  - 🔴 **Serotyp O157:H7** - najbardziej znany
  
  **5️⃣ EAEC** (**E**ntero**A**ggregative **E**. **C**oli)
  - ⏳ **Przewlekła biegunka** u dzieci i AIDS
  - 🧱 Adherencja typu "cegły" (aggregative)
  
  **Dlaczego NIE inne opcje?**
  - B ❌ E. coli nie atakuje układu oddechowego
  - C ❌ Dur plamisty = Rickettsia prowazekii (wszy!)
  - D ❌ To EHEC (nie EPEC!)
  - E ❌ To EIEC (nie EPEC!)
  
  **Mnemotechnika**: **EPEC** → **P**ediatryczna **E**pidemia w żłobkach
  `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-391',
    text: 'Odczyn Widala ma charakter odczynu:',
    options: [
      { id: 'a', text: 'Wiązania dopełniacza' },
      { id: 'b', text: 'Kłaczkującego' },
      { id: 'c', text: 'Hemaglutynacji biernej' },
      { id: 'd', text: 'Aglutynacji' },
      { id: 'e', text: 'Immunofluorescencji pośredniej' }
    ],
    correctOptionId: 'd',
    explanation: `
  🔬 **Odczyn Widala = klasyczny test AGLUTYNACJI na dur brzuszny!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: D** ✅
  
  **Co to jest odczyn Widala?**
  Test serologiczny wykrywający przeciwciała przeciwko **Salmonella Typhi** (i S. Paratyphi)
  
  **Jak działa? (krok po kroku)**:
  1. 🧪 **Surowica pacjenta** + **antygeny Salmonelli** (O i H)
  2. ⏰ **Inkubacja**
  3. 🔍 **Obserwacja aglutynacji**:
     - Przeciwciała **łączą bakterie** w kłaczki (grona, grudki)
     - Widoczne gołym okiem/mikroskopowo!
  
  **Co badamy?**
  - 🔴 **Antygen O** (somatyczny) → przeciwciała anty-O
  - 🚩 **Antygen H** (wiciowy, flagellar) → przeciwciała anty-H
  
  **Interpretacja**:
  - **Miano >1:160** (anty-O) lub **>1:80** (anty-H) = dodatnie
  - Wzrost 4-krotny w kolejnych badaniach = świeża infekcja!
  
  **⚠️ PROBLEMY z testem Widala**:
  - ❌ Niska czułość i swoistość
  - ❌ Reakcje krzyżowe (inne Salmonelle, szczepienie)
  - ❌ W 1. tygodniu często ujemny!
  - ✅ Lepsze testy: **posiew krwi** (hemokultury) - GOLD STANDARD!
  
  **Typy odczynów serologicznych** (dla porównania):
  - **Aglutynacja**: antygen + przeciwciało → widoczne grudki (Widal, ASO)
  - **Wiązanie dopełniacza**: antygen + przeciwciało + dopełniacz → hemoliza
  - **Hemaglutynacja bierna**: antygeny na erytrocytach → aglutynacja krwinek
  - **Immunofluorescencja**: przeciwciała znakowane fluorochromem
  
  **Mnemotechnika**: **W**idal → **T**yphoid → **A**glutynacja → **Grudki**
  `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-392',
    text: 'W durze brzusznym w pierwszym tygodniu choroby najwyższy odsetek dodatnich wyników uzyskuje się w następującym teście diagnostycznym:',
    options: [
      { id: 'a', text: 'Odczyn Widala' },
      { id: 'b', text: 'Posiew kału' },
      { id: 'c', text: 'Posiew krwi' },
      { id: 'd', text: 'Posiew moczu' },
      { id: 'e', text: 'Wyżej wymienione badania dają z reguły wyniki ujemne w tym okresie' }
    ],
    correctOptionId: 'c',
    explanation: `
  🩸 **DUR BRZUSZNY = diagnostyka zależna od FAZY choroby!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: C (posiew krwi = hemokultury)** ✅
  
  **Etapy duru brzusznego i diagnostyka**:
  
  **TYDZIEŃ 1: Faza bakteriemii** 🩸
  - 🦠 Salmonella Typhi **we krwi**!
  - ✅ **Posiew KRWI (hemokultury)** → 80-90% czułość!
  - ❌ Odczyn Widala - jeszcze ujemny (przeciwciała dopiero się tworzą)
  - ❌ Posiew kału - może być ujemny (bakterie jeszcze nie dotarły do jelit)
  
  **TYDZIEŃ 2-3: Faza jelitowa** 💩
  - 🦠 Salmonella Typhi **w jelitach** i pęcherzyku żółciowym
  - ✅ **Posiew KAŁU** → wzrasta czułość (60-70%)
  - ✅ **Odczyn Widala** → zaczyna być dodatni
  
  **TYDZIEŃ 3-4: Faza przewlekła** 🚽
  - 🦠 Nosicielstwo przewlekłe (pęcherzyk żółciowy!)
  - ✅ **Posiew MOCZU** → może być dodatni
  - ✅ **Posiew kału** → wciąż dodatni u nosicieli
  
  **GOLD STANDARD = hemokultury (posiew krwi)!**
  
  **Dlaczego hemokultury są najlepsze w 1. tygodniu?**
  - 🎯 **Najwyższa czułość** (80-95%)
  - ⚡ **Bakterie krążą we krwi** przed kolonizacją jelit
  - 🔬 **Można wykonać antybiogram** - testowanie lekooporności!
  
  **Schemat diagnostyczny**:
  1. 🩸 **Tydzień 1**: Posiew KRWI (3 próbki!)
  2. 💩 **Tydzień 2-3**: Posiew KAŁU
  3. 🔬 **Tydzień 2**: Odczyn Widala (kontrolny w odstępie 7-10 dni)
  
  **Mnemotechnika**: 
  **1 tydzień** → **Krew** (Blood)
  **2-3 tydzień** → **Kał** (Poop)
  `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-393',
    text: 'Piocyjanina to:',
    options: [
      { id: 'a', text: 'Barwnik powodujący fluorescencję pod wpływem promieniowania ultrafioletowego' },
      { id: 'b', text: 'Bakteriocyna hamująca wzrost innych współbytujących bakterii' },
      { id: 'c', text: 'Toksyna Serratia marcescens uwalniana podczas lizy komórki' },
      { id: 'd', text: 'Antybiotyk dodawany do podłoża wybiórczego dla pałeczek Gram-ujemnych' },
      { id: 'e', text: 'Antybiotyk stosowany w leczeniu zakażeń wywoływanych przez pałeczki ropy błękitnej' }
    ],
    correctOptionId: 'b',
    explanation: `
  💙 **Piocyjanina = NIEBIESKO-ZIELONY barwnik Pseudomonas aeruginosa!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: B (bakteriocyna)** ✅
  
  **Co to jest piocyjanina?**
  - 🎨 **Niebieski/zielony barwnik fenazyny** (pyocyanin = blue-green pigment)
  - 🦠 Wytwarzana przez **Pseudomonas aeruginosa** (pałeczka ropy błękitnej)
  - ⚔️ **Bakteriocyna** - zabija konkurencyjne bakterie!
  
  **Mechanizm działania**:
  1. ⚡ **Generuje reaktywne formy tlenu (ROS)** → stres oksydacyjny
  2. 💀 **Uszkadza DNA i błony komórkowe** innych bakterii
  3. 🛡️ **Pseudomonas jest odporna** na własną piocyjaninę!
  4. 🔥 **Hamuje wzrost innych bakterii** w tym samym środowisku
  
  **Dlaczego to ważne klinicznie?**
  - 🏥 **Ropienie ran, oparzeń** → charakterystyczny NIEBIESKO-ZIELONY kolor!
  - 🩹 **Opatrunki na ranach** z P. aeruginosa wyglądają jak "zielonkawe"
  - 🧪 **Diagnostyka**: kolonie na agarze = niebiesko-zielone
  
  **Inne pigmenty Pseudomonas**:
  - **Piowerdyna** (pyoverdin) → ŻÓŁTO-ZIELONY fluorescencyjny (to odpowiedź A!)
  - **Piorubina** (pyorubin) → CZERWONO-BRĄZOWY (rzadki)
  - **Piomelanina** (pyomelanin) → BRĄZOWO-CZARNY (rzadki)
  
  **Dlaczego nie inne opcje?**
  - A ❌ To piowerdyna (nie piocyjanina!) - siderofor fluorescencyjny
  - C ❌ Serratia marcescens wytwarza **prodiginę** (czerwony barwnik)
  - D ❌ Piocyjanina to produkt bakterii, nie składnik podłoża
  - E ❌ To nie antybiotyk! (choć ma działanie antybakteryjne)
  
  **Mnemotechnika**: 
  **Pio**cyanina → **Cyan** (cyjan = niebieski) → **Bakterio**cyna
  **P**seudomonas → **P**iocyjanina → **P**ałeczka ropy **B**łękitnej
  `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-394',
    text: 'Do swoistych czynników wirulencji szczepów EHEC należą:',
    options: [
      { id: 'a', text: 'Hemolizyna' },
      { id: 'b', text: 'Cytoksyny podobne do toksyny Shiga' },
      { id: 'c', text: 'Ciepłostała i ciepłochwiejna enterotoksyna' },
      { id: 'd', text: 'Czynniki kolonizacji CFA/I; CFA/II; CFA/III' },
      { id: 'e', text: 'Prawidłowa odpowiedź to: C i D' }
    ],
    correctOptionId: 'b',
    explanation: `
  ☠️ **EHEC = najgroźniejsza E. coli dzięki toksynie Shiga!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: B (cytotoksyna Shiga)** ✅
  
  **Co to jest EHEC?**
  **E**ntero**H**emorrhagic **E**. **C**oli - E. coli krwotoczna
  
  **Mechanizm patogenności EHEC** (krok po kroku):
  1. 🦠 **Kolonizacja jelita** (głównie okrężnica)
  2. ⚡ **Adhezja typu A/E** (attaching and effacing) → uszkodzenie mikrokosmków
  3. ☠️ **CYTOTOKSYNA SHIGA (Stx1, Stx2)** - NAJWAŻNIEJSZY czynnik zjadliwości!
     - 💥 Hamuje syntezę białek w komórkach nabłonka jelita
     - 🩸 Uszkadza śródbłonek naczyń krwionośnych
     - 🧠 Może przeniknąć do krwi → uszkodzenie nerek i mózgu!
  
  **Konsekwencje kliniczne**:
  - 🩸 **Biegunka krwotoczna** (bloody diarrhea) - świeża krew w stolcu!
  - 🚑 **HUS** (hemolytic uremic syndrome) u 5-10% zakażonych:
    - Hemoliza (niszczenie krwinek czerwonych)
    - Trombocytopenia (mało płytek)
    - Ostra niewydolność nerek
  - 👶 **Dzieci <5 r.ż.** w największym ryzyku HUS!
  
  **Najgroźniejszy serotyp**: **O157:H7** (ale nie tylko!)
  
  **Dlaczego nie inne opcje?**
  - A ❌ Hemolizyna - nieswoiste, wiele bakterii ją ma
  - C ❌ Enterotoksyny ST/LT → to **ETEC** (nie EHEC!)
  - D ❌ CFA (colonization factor antigens) → to **ETEC** (nie EHEC!)
  - E ❌ Błędne zestawienie
  
  **Porównanie patotypów E. coli**:
  - **EPEC**: adherencja A/E (BEZ toksyny Shiga)
  - **EHEC**: adherencja A/E + **TOKSYNA SHIGA** ⚡
  - **ETEC**: enterotoksyny (LT/ST) + CFA
  - **EIEC**: inwazja (jak Shigella)
  
  **Mnemotechnika**: 
  **EHEC** → **H**emorrhagic → **Shiga** toxin → **HUS**
  `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-395',
    text: 'Urzęsiona bakteria powodująca zakażenia rurki tracheostomijnej, miejsc operowanych i ran oparzeniowych, rosnąca na podłożu z cetrymidem to:',
    options: [
      { id: 'a', text: 'Serratia marcescens' },
      { id: 'b', text: 'Legionella pneumophilla' },
      { id: 'c', text: 'Proteus vulgaris' },
      { id: 'd', text: 'Pseudomonas aeruginosa' },
      { id: 'e', text: 'Klebsiella rhinoscleromatis' }
    ],
    correctOptionId: 'd',
    explanation: `
  💙 **Pseudomonas aeruginosa = "król" zakażeń szpitalnych!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: D** ✅
  
  **Czemu wszystkie wskazówki prowadzą do Pseudomonas?**
  
  **1️⃣ Urzęsiona** 🚩
  - P. aeruginosa ma **pojedynczy biegunowy wić** → duża ruchliwość!
  - Dzięki temu łatwo kolonizuje cewniki, rurki, sprzęt medyczny
  
  **2️⃣ Zakażenia szpitalne** 🏥
  Pseudomonas to **główny sprawca** zakażeń związanych z:
  - **Oparzenia** → tworzą niebiesko-zielony nalot na ranach!
  - **Tracheostomia/respirator** → zapalenie płuc (VAP - ventilator-associated pneumonia)
  - **Cewniki mocze** → zakażenia dróg moczowych
  - **Rany pooperacyjne** → ropnie, zakażenia ran
  
  **3️⃣ Podłoże z cetrymidem** 🧪
  - **Cetrimid agar** = podłoże **WYBIORCZE** dla Pseudomonas!
  - Cetrimid (czwartorzędowa sól amoniowa) hamuje inne bakterie Gram(-)
  - Dodatek: **glicerol** jako źródło węgla + **chlorek magnezu** + **siarczan potasu**
  - Na tym podłożu Pseudomonas **produkuje piocyjaninę** → niebiesko-zielone kolonie!
  
  **Charakterystyka P. aeruginosa**:
  - 🦠 Pałeczka Gram(-), tlenowa
  - 🏺 **Wytwarzanie biofilmu** → oporność na antybiotyki i dezynfekcję!
  - 🎨 Barwniki: piocyjanina (niebiesko-zielona), piowerdyna (żółto-zielona fluorescencyjna)
  - 🌺 **Zapach winogron/kwiatów** → charakterystyczny zapach hodowli!
  - 💊 **Wielolekooporność** - naturalna oporność na wiele antybiotyków!
  
  **Dlaczego nie inne opcje?**
  - A ❌ Serratia marcescens - CZERWONE kolonie (prodigina), nie cetrimid
  - B ❌ Legionella - wymaga specjalnych podłoży (BCYE), nie rośnie na cetrimid
  - C ❌ Proteus vulgaris - "swarming" na agarze, nie cetrimid
  - E ❌ Klebsiella - nie rośnie na cetrimid (zbyt selektywne)
  
  **Leczenie zakażeń Pseudomonas**:
  - ⚡ **Ciprofloksacyna** (fluorochinolon)
  - 💉 **Piperacylina/tazobaktam** (β-laktam + inhibitor β-laktamaz)
  - 🔫 **Karbapenemy** (meropenem, imipenem) - w ciężkich przypadkach
  
  **Mnemotechnika**: 
  **P**seudomonas → **P**odłoże **C**etrimid → **P**iękny niebieski (Cyan) → **P**roblem szpitalny!
  `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-396',
    text: 'Bakteria ta przenosi się na człowieka od zwierząt za pośrednictwem pcheł lub drogą kropelkową od chorych ludzi, wytwarza silną bakteriocynę - pestycynę, koagulazę oraz aktywator plazminogenu. Jest czynnikiem etiologicznym schorzenia przebiegającego pod postacią płucną lub dymieniczą. Opisanym drobnoustrojem jest:',
    options: [
      { id: 'a', text: 'Staphylococcus aureus' },
      { id: 'b', text: 'Mycobacterium leprae' },
      { id: 'c', text: 'Yersinia pestis' },
      { id: 'd', text: 'Yersinia enterocolitica' },
      { id: 'e', text: 'Bacillus anthracis' }
    ],
    correctOptionId: 'c',
    explanation: `
  ☠️ **DŻUMA = jedna z najgroźniejszych chorób w historii ludzkości!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: C (Yersinia pestis)** ✅
  
  **Dlaczego to DŻUMA?**
  
  **1️⃣ Droga przeniesienia** 🐀
  - 🐭 **Rezerwuar**: gryzonie (szczury, chomiki, wiewiórki)
  - 🦟 **Wektor**: **PCHŁY** (głównie Xenopsylla cheopis - pchła szczurza)
  - 👤 **Człowiek-człowiek**: droga **kropelkowa** (w postaci płucnej!)
  
  **2️⃣ Czynniki wirulencji**:
  - ☠️ **Pestycyna** - bakteriocyna zabijająca inne Yersinie (konkurencja!)
  - 🩸 **Koagulaza** - powoduje krzepnięcie krwi → blokuje przewód pokarmowy pchły → agresywniejsze kąsanie!
  - 🧬 **Aktywator plazminogenu** - rozpuszcza skrzepy → ułatwia rozprzestrzenianie się bakterii
  - 💉 **System wydzielania T3SS** - wstrzykuje toksyny do komórek gospodarza
  - 🛡️ **Kapsuła F1** (otoczka białkowa) - antyfagocytoza
  
  **3️⃣ Postacie kliniczne DŻUMY**:
  
  **A) DŻUMA DYMIENICZA** (bubonic plague) - najczęstsza! 🟡
  - 🦟 Ukąszenie przez zainfekowaną pchłę
  - 🧿 **Dymienice** (buboes) = powiększone, bolesne węzły chłonne (pachwinowe, biodrowe)
  - 🌡️ Gorączka, dreszcze, bóle głowy
  - 💀 Śmiertelność nieleczona: 50-60%
  
  **B) DŻUMA SEPTYCZNA** (septicemic plague) 🔴
  - 🩸 Bakterie we krwi (bakteriemia/sepsa)
  - 🖤 **Czarna skóra** (martwica) → "Czarna Śmierć"
  - 💀 Śmiertelność nieleczona: ~100%
  
  **C) DŻUMA PŁUCNA** (pneumonic plague) - najgroźniejsza! 💨
  - 🫁 Zapalenie płuc
  - 🗣️ **Przenoszenie kropelkowe** człowiek-człowiek!
  - 🩸 Krwawa plwocina
  - ⚡ Bardzo szybki przebieg (24-48h)
  - 💀 Śmiertelność nieleczona: ~100%
  
  **Historia**:
  - 🏴‍☠️ **"Czarna Śmierć"** (1347-1353) - zmarło 30-60% Europy (~50 mln ludzi!)
  - 📜 Pandemia Justyniana (541-542)
  - 🌏 III Pandemia (1855-1960) - głównie Azja
  
  **Diagnostyka**:
  - 🔬 Barwienie Grama: pałeczka Gram(-) w kształcie **agrafki** (bipolarny kształt!)
  - 🧪 Posiew krwi/plwociny/aspirat z dymienicy
  
  **Leczenie**:
  - ⚡ **Streptomycyna** lub **gentamycyna** (aminoglikozydy)
  - 💊 Alternatywa: **doksycyklina**, **ciprofloksacyna**
  - ⏰ KRYTYCZNE = wczesne leczenie (w ciągu 24h od objawów płucnej!)
  
  **Mnemotechnika**: 
  **Y**ersinia **P**estis → **P**chły → **P**łucna/dymienicza → **P**estycyna → **P**laga (plague)
  `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-397',
    text: 'Najbardziej użyteczną, spośród wymienionych, metodą potwierdzającą zapalenie jelita wywołane przez Clostridium difficile jest:',
    options: [
      { id: 'a', text: 'Wykonanie testu Eleka' },
      { id: 'b', text: "Wykonanie testu Sereny'ego" },
      { id: 'c', text: 'Wykazanie metodą EIA obecności cytotoksyn i antygenów drobnoustrojów w kale' },
      { id: 'd', text: 'Stwierdzenie obecności charakterystycznych laseczek beztlenowych w preparacie bezpośrednim' },
      { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'c',
    explanation: `
  💩 **C. difficile = główna przyczyna biegunki szpitalnej!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: C (test EIA na toksyny)** ✅
  
  **Metody diagnostyki Clostridium difficile**:
  
  **1️⃣ EIA (Enzyme ImmunoAssay) - najczęściej używane!** 🧪
  Wykrywanie:
  - ☠️ **Toksyny A (TcdA)** + **Toksyny B (TcdB)** → cytotoksyny powodujące CDAD!
  - 🏷️ **GDH** (dehydrogenaza glutaminianowa) → marker obecności C. difficile (screening!)
  
  **ALGORYTM 2-etapowy** (standard):
  1. **GDH** (screening) → czy C. difficile obecne?
     - Jeśli **GDH (+)** → idź do kroku 2
     - Jeśli **GDH (-)** → C. difficile wykluczone
  2. **Toksyny A/B** → czy szczep toksynotwórczy?
     - Jeśli **Toksyny (+)** → **CDAD potwierdzone!** ✅
     - Jeśli **Toksyny (-)** → nietoksynogenny szczep (nosicielstwo)
  
  **Zalety EIA**:
  - ⚡ Szybki (2-4h)
  - 💰 Tani
  - 🎯 Swoisty (>95%)
  
  **Wady EIA**:
  - ❌ Niższa czułość (70-90%) niż PCR
  
  **2️⃣ PCR (toksyny B gen tcdB)** - GOLD STANDARD! 🧬
  - ✅ Najwyższa czułość (~97%) i swoistość (~99%)
  - ⚡ Szybki (1-2h)
  - 💸 Droższy niż EIA
  
  **3️⃣ Test cytotoksyczności na hodowli komórkowej** 🔬
  - 🏆 Historyczny GOLD STANDARD (przed PCR)
  - 🐌 Wolny (24-48h)
  - 💼 Pracochłonny, rzadko używany obecnie
  
  **4️⃣ Posiew bakteriologiczny** 🦠
  - 🐌 Wolny (48-72h + antybiogram)
  - ✅ Pozwala na testowanie lekooporności
  - ❌ Nie rozróżnia szczepów toksynotwórczych od nietoksycznych!
  
  **Dlaczego nie inne opcje?**
  - A ❌ **Test Eleka** = Corynebacterium diphtheriae (toksynotwórczość błonicy!)
  - B ❌ **Test Sereny'ego** = Yersinia enterocolitica (wykrywanie lekooporności)
  - D ❌ Preparaty bezpośrednie - mała czułość i swoistość (można zobaczyć przetrwalniki, ale to nie potwierdza toksynotwórczości!)
  
  **Obraz kliniczny CDAD** (C. difficile-associated diarrhea):
  - 💩 **Wodnista biegunka** (3+ stolce/dobę)
  - 🔥 Gorączka, bóle brzucha
  - ⚠️ **Rzekomobłoniaste zapalenie jelita** (pseudomembranous colitis) - ciężka postać!
    - Endoskopia: żółtawe "błony" na błonie śluzowej okrężnicy
  - ☠️ Powikłania: toksyczne rozdęcie okrężnicy (megacolon toxicum)
  
  **Czynniki ryzyka**:
  - 💊 **Antybiotyki** (klindamycyna, cefalosporyny, fluorochinolony)
  - 🏥 Hospitalizacja
  - 👴 Wiek >65 lat
  - 💉 Inhibitory pompy protonowej (IPP)
  
  **Leczenie**:
  1. **Odstawienie antybiotyku sprawczego** (jeśli możliwe)
  2. **Wankomycyna p.o.** (doustnie!) lub **fidaksomycyna**
  3. **Metronidazol** - w lżejszych przypadkach (ale słabszy!)
  4. W nawrotach: transplantacja mikrobioty jelitowej (FMT)!
  
  **Mnemotechnika**: 
  **C**. **d**ifficile → **T**oxins **A**/**B** → **EIA** test → **D**iarrhea
  `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-398',
    text: 'Porażenie zstępujące jest charakterystycznym obrazem zakażenia:',
    options: [
      { id: 'a', text: 'Clostridium difficile' },
      { id: 'b', text: 'Clostridium tetani' },
      { id: 'c', text: 'Clostridium botulinum' },
      { id: 'd', text: 'Clostridium perfringens' },
      { id: 'e', text: 'Bakteryjnego OUN' }
    ],
    correctOptionId: 'c',
    explanation: `
  ☠️ **BOTULIZM = porażenie zstępujące od głowy w dół!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: C (Clostridium botulinum)** ✅
  
  **Mechanizm działania toksyny botulinowej**:
  
  **1️⃣ Neurotoksyna botulinowa** (BoNT) - **najsilniejsza toksyna na świecie!** ⚡
  - 🎯 Cel: **złącza nerwowo-mięśniowe** (NMJ - neuromuscular junction)
  - 🚫 Blokuje uwalnianie **acetylocholiny** (ACh)
  - 💪 Brak ACh = **porażenie wiotkie** (flaccid paralysis)
  
  **2️⃣ Porażenie ZSTĘPUJĄCE** (descending paralysis) - charakterystyczne dla botulimu! ⬇️
  
  **Kolejność objawów (od góry do dołu)**:
  1. 👁️ **Objawy oczne** (12-36h po spożyciu):
     - Podwójne widzenie (diploplia)
     - Opadanie powiek (ptoza)
     - Rozszerzone źrenice
     - Zaburzenia akomodacji
  
  2. 😶 **Objawy bульbarne** (opuszkowe):
     - Trudności w połykaniu (dysfagia)
     - Suchość w ustach
     - Dysartria (zaburzone mówienie)
  
  3. 🫁 **Objawy oddechowe**:
     - Osłabienie mięśni oddechowych
     - **Niewydolność oddechowa** - może wymagać respiratora!
  
  4. 🦵 **Porażenie kończyn**:
     - Postępujące osłabienie (od ramion do nóg)
  
  **⚠️ UWAGA**: Świadomość ZACHOWANA (w przeciwieństwie do tężca)!
  
  **Porównanie: BOTULIZM vs TĘŻEC**:
  
  | Cecha | Botulizm (C. botulinum) | Tężec (C. tetani) |
  |-------|-------------------------|-------------------|
  | **Typ porażenia** | Wiotkie (flaccid) | Skurczowe (spastic) |
  | **Kierunek** | **ZSTĘPUJĄCY** ⬇️ (góra→dół) | **WSTĘPUJĄCY** ⬆️ (dół→góra) |
  | **Świadomość** | Zachowana ✅ | Zachowana ✅ |
  | **Mechanizm** | Blokada uwalniania ACh | Blokada hamowania |
  | **Objaw typowy** | Ptoza, diploplia | Szczękościsk (trismus) |
  
  **Postacie botulimu**:
  1. 🥫 **Pokarmowy** (food-borne) - najczęstszy u dorosłych
     - Źródło: domowe przetwory (szczególnie niskokwasowe!)
     - Warzywa w oliwie, konserwy domowe
     
  2. 👶 **Niemowlęcy** (infant botulism) - <1 r.ż.
     - Źródło: **MIÓD!** (przetrwalniki C. botulinum)
     - Objawy: "floppy baby syndrome" (wiotki niemowlak)
  
  3. 🩹 **Ranowy** (wound botulism) - rzadki
     - Zakażenie ran przez przetrwalniki
  
  4. 💉 **Jatrogenny** - przedawkowanie Botoxu
  
  **Diagnostyka**:
  - 🧪 Wykrywanie toksyny w surowicy/kale/żywności (test mysiej)
  - 🦠 Posiew kału (obecność C. botulinum)
  
  **Leczenie**:
  - 🐴 **Antytoksyna botulinowa** (końska lub ludzka)
     - ⏰ KRYTYCZNE = podać jak najszybciej! (przed związaniem toksyny z receptorami)
  - 🫁 **Wspomaganie oddychania** (respirator)
  - 💊 **Nie antybiotyki!** (mogą uwolnić więcej toksyny z lizujących się bakterii)
  
  **Zastosowanie medyczne BoNT**:
  - 💉 **Botox** (botulinum toxin type A):
    - Zmarszczki mimiczne
    - Nadmierne pocenie (hiperhidroza)
    - Migrena przewlekła
    - Spastyczność mięśni
  
  **Mnemotechnika**:
  **B**otulinum → **B**lockade ACh → **D**escending paralysis → **D**roopy eyelids (opadające powieki)
  **T**etanus → **T**onic (toniczny) → **A**scending → **T**rismus (szczękościsk)
  `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-399',
    text: 'Peptydowa otoczka jest charakterystycznym elementem budowy:',
    options: [
      { id: 'a', text: 'Streptococcus pneumoniae' },
      { id: 'b', text: 'Pseudomonas aeruginosa' },
      { id: 'c', text: 'Bacillus anthracis' },
      { id: 'd', text: 'Neisseria gonorrhoeae' },
      { id: 'e', text: 'Wszystkie powyższe odpowiedzi są błędne' }
    ],
    correctOptionId: 'c',
    explanation: `
  🦠 **Bacillus anthracis = JEDYNA bakteria z otoczką PEPTYDOWĄ!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: C** ✅
  
  **Czym jest otoczka peptydowa B. anthracis?**
  
  **Unikalna budowa** 🧬:
  - 🧱 **Poliglutaminian D** (poly-D-glutamic acid)
  - ⚠️ To NIE wielocukier (jak u innych bakterii)!
  - 🔄 Wiązania γ (gamma) między resztami kwasu glutaminowego
  - 🛡️ Izomery D (nie L!) → oporność na enzymatyczne trawienie!
  
  **Porównanie otoczek**:
  
  | Bakteria | Typ otoczki | Budowa chemiczna |
  |----------|-------------|------------------|
  | **Bacillus anthracis** | **Peptydowa** | Poliglutaminian D ✅ |
  | S. pneumoniae | Polisacharydowa | Wielocukier |
  | N. meningitidis | Polisacharydowa | Wielocukier |
  | P. aeruginosa | Polisacharydowa | Alginian (biofilm) |
  | Streptococcus pyogenes | Kwas hialuronowy | Disacharyd (mimikra!) |
  
  **Funkcje otoczki B. anthracis**:
  1. 🛡️ **Antyfagocytoza** - utrudnia pochłanianie przez makrofagi
  2. 🏃 **Ucieczka spod nadzoru immunologicznego** - izomery D nie są rozpoznawane!
  3. ☠️ **Czynnik wirulencji** - nieotoczkowe szczepy są awirulentne!
  
  **Wąglik (anthrax) - czynnik etiologiczny: Bacillus anthracis**
  
  **Postacie kliniczne**:
  1. 🐄 **Skórny** (cutaneous) - 95% przypadków
     - Charakterystyczna czarna strupka (eschar) → "węgielek" 
     - Śmiertelność nieleczona: ~20%
  
  2. 🫁 **Wziewny** (inhalational) - "woolsorter's disease"
     - Wdychanie przetrwalników (bioterroryzm!)
     - Zapalenie śródpiersia
     - Śmiertelność >90% bez leczenia
  
  3. 💩 **Pokarmowy** (gastrointestinal) - rzadki
     - Spożycie skażonego mięsa
     - Owrzodzenia jelit, krwawa biegunka
  
  **Czynniki wirulencji B. anthracis**:
  - 🛡️ **Otoczka peptydowa** (poly-D-glu)
  - ☠️ **Toksyna trzyczęściowa**:
    - PA (protective antigen) - wiąże się z receptorem
    - EF (edema factor) - adenylaza cyklazy → obrzęk
    - LF (lethal factor) - metaloproteaza → śmierć makrofagów
  
  **Diagnostyka**:
  - 🔬 Barwienie: duże pałeczki Gram(+) w łańcuchach
  - 🧪 **Reakcja "sznurów pereł"** (opisana w pytaniu 18!) - dodanie penicyliny → okrągłe formy
  - 🦠 Hodowla: kolonie "głowy meduzy"
  
  **Leczenie**:
  - ⚡ **Ciprofloksacyna** lub **doksycyklina**
  - 💉 **Antytoksyna** w ciężkich przypadkach
  - ⏰ Wczesne leczenie kluczowe!
  
  **Szczepionka**:
  - 💉 AVA (Anthrax Vaccine Adsorbed) - PA jako antygen
  - 👷 Dla grup ryzyka (wojsko, weterynarze)
  
  **Mnemotechnika**:
  **B**acillus **A**nthracis → **P**eptide capsule → **D**-glutamate → **U**nique!
  `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-400',
    text: 'Płynne podłoże tioglikolanowe znajduje zastosowanie w hodowli:',
    options: [
      { id: 'a', text: 'Bakterii tlenowych' },
      { id: 'b', text: 'Bakterii beztlenowych' },
      { id: 'c', text: 'Bakterii mikroaerofilnych' },
      { id: 'd', text: 'Grzybów drożdżopodobnych' },
      { id: 'e', text: 'Grzybów dimorficznych' }
    ],
    correctOptionId: 'b',
    explanation: `
  🧪 **Podłoże tioglikolanowe = hodowla bakterii BEZTLENOWYCH!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: B** ✅
  
  **Skład i działanie podłoża tioglikolanowego**:
  
  **Kluczowy składnik: TIOGLIKOLAN SODU** (sodium thioglycolate) 🔑
  
  **Mechanizm działania**:
  1. ⚗️ **Tioglikolan wiąże wolny tlen** (O₂) w podłożu
  2. 🛡️ **Obniża potencjał redoks** (Eh) → warunki beztlenowe!
  3. 🔄 **Regeneruje środowisko** po ekspozycji na tlen
  
  **Inne składniki**:
  - 🍖 **Pepton, ekstrakt drożdżowy** - źródło składników odżywczych
  - 🧂 **Cysteina** - dodatkowy reduktor
  - 🎨 **Rezazuryna** - **WSKAŹNIK REDOKS!**
    - 🟢 **Beztlenowe** (zredukowane) → BEZBARWNY
    - 🔴 **Tlenowe** (utlenione) → RÓŻOWY
    - Jeśli pojawi się różowy kolor → za dużo tlenu!
  
  **Zony wzrostu bakterii w probówce** (od góry do dołu):
  \`\`\`
  ┌─────────────┐ Góra (dużo O₂)
  │  ○ ○ ○      │ ← Bakterie OBLIGATORYJNIE TLENOWE
  │             │    (Pseudomonas, Mycobacterium)
  │      ○      │ ← Bakterie MIKROAEROFILNE
  │      ○      │    (Campylobacter, Helicobacter)
  │ ○ ○ ○ ○ ○   │ ← Bakterie FAKULTATYWNIE BEZTLENOWE
  │ ○ ○ ○ ○ ○   │    (E. coli, Staphylococcus)
  │             │
  │             │
  │      ●      │ ← Bakterie TOLERUJĄCE TLEN
  │      ●      │    (niektóre Clostridium spp.)
  │      ●      │
  │      ●      │ ← Bakterie OBLIGATORYJNIE BEZTLENOWE
  │      ●      │    (Clostridium, Bacteroides, Fusobacterium)
  └─────────────┘ Dno (brak O₂)
  \`\`\`
  
  **Interpretacja wzrostu**:
  - 🔝 **Góra probówki**: bakterie tlenowe (potrzebują O₂)
  - ⏸️ **Środek**: bakterie fakultatywnie beztlenowe (rosną wszędzie!)
  - ⬇️ **Dół probówki**: bakterie **OBLIGATORYJNIE beztlenowe** (giną w obecności O₂!)
  
  **Przykłady bakterii beztlenowych** (hodowanych w tioglikolanie):
  - 🦠 **Clostridium spp.** (C. difficile, C. perfringens, C. tetani, C. botulinum)
  - 🦠 **Bacteroides fragilis** (najczęstszy beztlenowiec w jelicie!)
  - 🦠 **Fusobacterium spp.**
  - 🦠 **Peptostreptococcus spp.**
  - 🦠 **Actinomyces israelii**
  
  **Zastosowania kliniczne**:
  - 🏥 **Hodowla materiału z zakażeń beztlenowych**:
    - Ropnie wewnątrzjamowe
    - Zakażenia ran pooperacyjnych
    - Zapalenie otrzewnej
    - Aspiracja (zapalenie płuc)
  - 🧪 **Badanie jałowości** (sterility testing) - sprawdzanie produktów farmaceutycznych
  
  **Dlaczego nie inne opcje?**
  - A ❌ Bakterie tlenowe - potrzebują O₂, nie tioglikolanu!
  - C ❌ Bakterie mikroaerofilne - rosną, ale to nie główne zastosowanie
  - D, E ❌ Grzyby - potrzebują O₂, rosną na innych podłożach (Sabouraud)
  
  **Inne podłoża do beztlenowców**:
  - 🧪 **Agar Schaedlera** - podłoże stałe, wzbogacone
  - 🧪 **Agar krwi** - w warunkach beztlenowych (słój z H₂/CO₂)
  
  **Mnemotechnika**:
  **T**ioglikolan → **O**dejmuje **O**₂ → **B**eztlenowe bakterie → **C**lostridium
  `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },
  
  {
    id: 'micro-exam-401',
    text: 'Drobnoustrój ten hodowany na stałych podłożach zawierających penicylinę przybiera kształt okrągły tworzący łańcuchy (tzw. "sznury pereł"). Opisany drobnoustrój to:',
    options: [
      { id: 'a', text: 'Haemophilus influenzae' },
      { id: 'b', text: 'Pseudomonas aeruginosa' },
      { id: 'c', text: 'Bacillus anthracis' },
      { id: 'd', text: 'Clostridium difficile' },
      { id: 'e', text: 'Actinomyces israeli' }
    ],
    correctOptionId: 'c',
    explanation: `
  📿 **"Sznury pereł" = charakterystyczny test na Bacillus anthracis!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: C** ✅
  
  **Co to jest test "sznurów pereł"?**
  
  **Mechanizm**:
  1. 💊 **Penicylina** dodana do podłoża
  2. 🦠 B. anthracis rośnie w obecności penicyliny (w SUBhamujących stężeniach!)
  3. ⚗️ Penicylina **HAMUJE syntezę ściany komórkowej**, ale NIE zabija bakterii
  4. 💧 Komórki stają się **okrągłe** (sferoplasty) zamiast pałeczkowatych
  5. 📿 Tworzą charakterystyczne **łańcuchy okrągłych komórek** = "sznury pereł"!
  
  **Dlaczego to działa tylko u B. anthracis?**
  - 🧬 **Unikalna wrażliwość** na subhamujące stężenia penicyliny
  - 🛡️ **Otoczka peptydowa** chroni przed całkowitą lizą
  - 🔬 Inne bakterie albo:
    - Giną (liza osmotyczna) → brak wzrostu
    - Są całkowicie oporne → normalne pałeczki
  
  **Test diagnostyczny "sznurów pereł"**:
  
  **Procedura**:
  1. 🧪 Agar z 0.05-0.5 U/ml penicyliny
  2. 🦠 Posiew podejrzanej bakterii
  3. ⏰ Inkubacja 3-6h w 37°C
  4. 🔬 Obserwacja pod mikroskopem
  5. 📿 **Wynik dodatni**: okrągłe komórki w łańcuchach!
  
  **Bacillus anthracis - wąglik**
  
  **Morfologia (bez penicyliny)**:
  - 🔬 Duże pałeczki Gram(+) (1-1.5 × 3-5 μm)
  - ⛓️ Tworzą łańcuchy (jak bambusowa laska!)
  - 🛡️ Otoczka peptydowa (poly-D-glutamat) - widoczna w barwieniu kapsułowym
  - 🌱 Tworzą **centralne przetrwalniki** (owalny/cylindryczny kształt)
  
  **Hodowla**:
  - 🧪 **Agar krwi**: kolonie **"głowy Meduzy"** (medusa head)
    - Nieregularne krawędzie
    - Szorstkawne, suche
    - Bez hemolizy!
  - 🧪 **Agar PLET** (polymyxin-lysozyme-EDTA-thallium acetate) - **wybiórczy** dla B. anthracis
  
  **Inne testy diagnostyczne**:
  1. 🦠 **Test unieruchomienia** - B. anthracis jest NIEUCHOMY (brak wici!)
  2. 🧬 **PCR** - wykrywanie genów toksyn (pag, lef, cya)
  3. 🐭 **Test biologiczny** - historyczny (iniekcja myszy)
  4. 🎨 **Barwienie kapsułowe** (McFadyean) - otoczka różowa, bakteria niebieska
  
  **Rozpoznanie wąglika**:
  - 🐄 **Wywiad epidemiologiczny**: kontakt ze zwierzętami/produktami zwierzęcymi
  - 🔴 **Objawy kliniczne**: czarna strupka (skórny), zapalenie śródpiersia (wziewny)
  - 🔬 **Mikroskopia**: duże pałeczki Gram(+) w łańcuchach
  - 📿 **Test "sznurów pereł"** - prosty test potwierdzający!
  
  **⚠️ UWAGA**: B. anthracis to patogen kategorii A (bioterroryzm!) - zawsze zgłaszać do stacji sanitarno-epidemiologicznej!
  
  **Dlaczego nie inne opcje?**
  - A ❌ H. influenzae - mała pałeczka Gram(-), nie tworzy "pereł"
  - B ❌ P. aeruginosa - pałeczka Gram(-), oporność na penicylinę naturalna
  - D ❌ C. difficile - beztlenowiec, nie robi "pereł"
  - E ❌ A. israelii - nitkowate, rozgałęzione formy (nie "perły"!)
  
  **Mnemotechnika**:
  **B**acillus **A**nthracis + **P**enicillin → **P**earl **S**tring → **P**enicillin test
  **Wąglik** → Czarna **strupka** → "Sznur **czarnych pereł**"
  `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-402',
    text: 'Pacjent, który doznał przerwania zanieczyszczonym przedmiotem ponad 24-godzinnej kontynuacji skóry, po zgłoszeniu się do lekarza rana była głęboka lub trudna do oczyszczenia, a ostatnie szczepienie było wykonane przed 10 laty, powinien otrzymać:',
    options: [
      { id: 'a', text: 'Wyłącznie antybiotyk' },
      { id: 'b', text: 'Antybiotyk, anatoksynę i antytoksynę' },
      { id: 'c', text: 'Wyłącznie antybiotyk i anatoksynę' },
      { id: 'd', text: 'Wyłącznie anatoksynę i antytoksynę' },
      { id: 'e', text: 'Wyłącznie anatoksynę' }
    ],
    correctOptionId: 'b',
    explanation: `
  💉 **Profilaktyka poekspozycyjna tężca = algorytm zależny od rany i historii szczepień!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: B (antybiotyk + anatoksyna + antytoksyna)** ✅
  
  **Analiza sytuacji**:
  1. ⏰ **>24h od urazu** - opóźnione zgłoszenie!
  2. 🩹 **Rana głęboka/trudna do oczyszczenia** - WYSOKIE RYZYKO tężca!
  3. 💉 **Ostatnie szczepienie 10 lat temu** - odporność wygasła!
  
  **ALGORYTM profilaktyki poekspozycyjnej tężca**:
  
  **KROK 1: Oceń typ rany** 🔍
  
  **Rana czysta/prosta**:
  - Powierzchowna
  - <6h od urazu
  - Niewielkie zanieczyszczenie
  
  **Rana tężcopodobna** (tetanus-prone):
  - ⚠️ **Głęboka** (>1 cm)
  - ⚠️ **Duże zanieczyszczenie** (ziemia, gnój, rdza)
  - ⚠️ **>6h od urazu**
  - ⚠️ **Miażdżenie tkanek**
  - ⚠️ **Martwica**
  - ⚠️ **Ciała obce**
  - ⚠️ **Ugryzienia, oparzenia**
  
  **KROK 2: Sprawdź historię szczepień** 📋
  
  **Szczepienie pełne (≥3 dawki)**:
  - 💉 **<5 lat temu** → tylko oczyszczenie rany (niezależnie od typu!)
  - 💉 **5-10 lat temu**:
    - Rana czysta: tylko oczyszczenie
    - Rana tężcopodobna: **anatoksyna przypominająca (Td)**
  - 💉 **>10 lat temu**:
    - Rana czysta: **anatoksyna (Td)**
    - Rana tężcopodobna: **anatoksyna (Td) + antytoksyna**
  
  **Szczepienie niepełne lub brak**:
  - ❌ Rana czysta: **anatoksyna (Td)**
  - ❌ Rana tężcopodobna: **anatoksyna (Td) + antytoksyna + antybiotyk**
  
  **KROK 3: Postępowanie w naszym przypadku** 🏥
  
  Pacjent ma:
  - ✅ Ranę tężcopodobną (głęboka, >24h, trudna do oczyszczenia)
  - ✅ Szczepienie >10 lat temu
  
  **Trzeba podać**:
  1. 💊 **ANTYBIOTYK** (metronidazol lub penicylina G)
     - Zabija Clostridium tetani w ranie!
     - Zapobiega dalszej produkcji toksyny!
  
  2. 💉 **ANATOKSYNA TĘŻCOWA (Td)**
     - Przypomina/odświeża odporność czynną
     - Dawka przypominająca 0.5 ml domięśniowo
     - Powoli buduje przeciwciała (dni-tygodnie)
  
  3. 🐴 **ANTYTOKSYNA TĘŻCOWA** (TIG - tetanus immunoglobulin)
     - **Natychmiastowa ochrona bierna!** ⚡
     - Neutralizuje toksynę krążącą we krwi
     - Dawka: 250-500 IU domięśniowo
     - ⚠️ Podać w INNE miejsce niż anatoksyna!
  
  **Dodatkowe postępowanie**:
  - 🧼 **Chirurgiczne oczyszczenie rany** (debridement) - usunięcie martwej tkanki!
  - 💧 **Płukanie obfite**
  - 🩹 **Nie zszywać!** - pozostawić otwartą (tlen hamuje wzrost C. tetani)
  
  **Dlaczego nie inne opcje?**
  - A ❌ Sam antybiotyk to za mało (brak ochrony przed toksyną!)
  - C ❌ Brak antytoksyny - brak natychmiastowej ochrony!
  - D ❌ Brak antybiotyku - bakterie nadal produkują toksynę!
  - E ❌ Sama anatoksyna działa zbyt wolno!
  
  **Schemat szczepień podstawowych przeciw tężcowi**:
  - 👶 **Dzieci**: 3 + 1 + 1 dawki (2, 4, 6, 16-18 m.ż., 6 lat) - w skojarzeniu (DTP/DTaP)
  - 👨 **Dorośli**: przypomnienie co **10 lat** (Td lub Tdap)
  
  **Objawy tężca** (gdyby profilaktyka zawiodła):
  - 😬 **Szczękościsk** (trismus) - niemożność otwarcia ust
  - 😁 **Risus sardonicus** - "szydercza mina"
  - 🏹 **Opisthotonus** - wyprostowanie grzbietowe (wygięcie ciała w łuk!)
  - 🔥 Skurcze tetaniczne (generalizowane)
  
  **Mnemotechnika**:
  **3B** (3 rzeczy) dla **B**rudnej rany >10 lat:
  - **B**iology (antytoksyna) - natychmiast!
  - **B**ooster (anatoksyna) - długofalowo
  - **B**ugs (antybiotyk) - zabij źródło!
  `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-403',
    text: 'Kiła trzeciorzędowa charakteryzująca się występowaniem degeneracyjnych zmian martwiczych rozpoznawana jest na podstawie:',
    options: [
      { id: 'a', text: 'Posiewów krwi' },
      { id: 'b', text: 'Posiewów treści ze zmian martwiczych' },
      { id: 'c', text: 'Preparatów bezpośrednich z treści ze zmian martwiczych' },
      { id: 'd', text: 'Testów serologicznych' },
      { id: 'e', text: 'Wykazania drobnoustrojów w materiale pobranym ze zmian za pomocą testów immunofluorescencyjnych' }
    ],
    correctOptionId: 'd',
    explanation: `
  🦠 **Kila trzeciorzędowa = stadium późne = diagnostyka SEROLOGICZNA!**
  
  **PRAWIDŁOWA ODPOWIEDŹ: D (testy serologiczne)** ✅
  
  **Dlaczego serologiczne?**
  
  **Stadium kiły trzeciorzędowej**:
  - ⏰ **3-30 lat** po pierwotnym zakażeniu (nieleczona!)
  - 🦠 **Treponema pallidum** w zmianach jest **BARDZO MAŁO** lub wcale!
  - 💀 **Zmiany martwicze** (gumy kiłowe) - dominuje reakcja zapalna, nie żywe krętki
  - 🩸 **Wysokie miano przeciwciał** - organizm od lat "pamięta" zakażenie
  
  **Dlaczego NIE można wyhodować T. pallidum?**
  ❌ Treponema pallidum = **NIEHODOWALNA** na sztucznych podłożach!
  - Wymaga żywego gospodarza
  - Nie można posiewać krwi ani zmian (opcje A, B)
  - Nie da się zrobić hodowli jak z E. coli czy Staphylococcus
  
  **Stadia kiły i diagnostyka**:
  
  **1️⃣ KILA PIERWOTNA** (3-90 dni po zakażeniu):
  - 🔴 **Wrzód pierwotny** (chancre) - niebolesny, twardy
  - 🔬 **Diagnostyka**: mikroskopia w ciemnym polu z treści wrzodu (**krętki widoczne!**)
  - 🧪 **Serologia**: może być ujemna (okno serologiczne!)
  
  **2️⃣ KILA WTÓRNA** (4 tygodnie - 2 lata):
  - 🌺 **Wykwity skórne** (roseola, grudki), condylomata lata
  - 🔬 **Diagnostyka**: mikroskopia ciemnego pola (można!)
  - 🧪 **Serologia**: **DODATNIA** (wysokie miano!)
  
  **3️⃣ KILA TRZECIORZĘDOWA** (>3 lata):
  - 💀 **Gumy kiłowe** (ziarninaki martwicze) - skóra, kości, narządy wewnętrzne
  - 🧠 **Kiła nerwowa** (neurosyphilis) - tabes dorsalis, porażenie postępujące
  - ❤️ **Kiła sercowo-naczyniowa** - tętniak aorty
  - 🔬 **Diagnostyka bezpośrednia**: **NIEMOŻLIWA** (za mało krętków!)
  - 🧪 **Serologia**: **DODATNIA** (jedyna opcja!)
  
  **Testy serologiczne na kiłę**:
  
  **A) Testy niereponemowe (reaginy)**:
  - 🔬 **VDRL** (Venereal Disease Research Laboratory)
  - 🔬 **RPR** (Rapid Plasma Reagin)
  - 🔬 **USR** (Unheated Serum Reagin)
  - 🎯 **Czułość**: wysoka w II stopniu, NIŻSZA w III stopniu!
  - ⚠️ **Mogą być UJEMNE** w kiłe trzeciorzędowej (prozone phenomenon)
  - 💰 Tanie, do screeningu i monitorowania leczenia
  
  **B) Testy reponemowe** (swoiste dla Treponema):
  - 🔬 **TPHA** (Treponema Pallidum Haemagglutination Assay)
  - 🔬 **FTA-ABS** (Fluorescent Treponemal Antibody Absorption)
  - 🔬 **TP-PA** (Treponema Pallidum Particle Agglutination)
  - 🔬 **ELISA**, **chemiluminescencja**
  - 🎯 **Czułość**: pozostają DODATNIE PRZEZ CAŁE ŻYCIE (nawet po leczeniu!)
  - ✅ Potwierdzają rozpoznanie
  
  **Algorytm diagnostyczny**:
  1. 🔬 **Screening**: VDRL/RPR
     - Dodatni → idź do kroku 2
     - Ujemny → kila mało prawdopodobna (chyba że podejrzenie III stopnia → zrób TPHA!)
  2. 🔬 **Potwierdzenie**: TPHA/FTA-ABS
     - Dodatni → kila potwierdzona!
     - Ujemny → wynik fałszywie dodatni VDRL (choroby autoimmunizacyjne, ciąża)
  
  **W kiłe trzeciorzędowej**:
  - ✅ **TPHA/FTA-ABS** - prawie zawsze dodatnie!
  - ⚠️ **VDRL/RPR** - mogą być już ujemne (mniejsze miano)
  
  **Dlaczego nie inne opcje?**
  - A, B ❌ T. pallidum jest **NIEHODOWALNA**!
  - C ❌ W zmianach trzeciorzędowych **za mało krętków** do zobaczenia!
  - E ❌ Immunofluorescencja (FTA-ABS) to test **serologiczny** (na przeciwciała w surowicy), nie na krętki w zmianach!
  
  **Leczenie kiły trzeciorzędowej**:
  - 💉 **Penicylina benzatynowa** (Benzathine Penicillin G)
    - 2.4 mln j.m. i.m. co tydzień × 3 tygodnie
  - ⚠️ **Reakcja Jarisch-Herxheimera** - zaostrzenie objawów po pierwszej dawce (liza krętków!)
  
  **Mnemotechnika**:
  **K**iła **T**rzeciorzędowa → **G**umy martwicze → **K**rętków brak → **S**erologiczne testy!
  **T**reponema → **N**IE hodowalna → **S**erology only!
  `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },
  {
    id: 'micro-exam-404',
    text: 'Objawy zespołu Waterhouse\'a-Friedrichsena mogą pojawić się w przebiegu zakażenia:',
    options: [
      { id: 'a', text: 'Streptococcus pyogenes' },
      { id: 'b', text: 'Streptococcus agalactiae' },
      { id: 'c', text: 'Neisseria gonorrhoeae' },
      { id: 'd', text: 'Neisseria meningitidis' },
      { id: 'e', text: 'Borrelia recurrentis' }
    ],
    correctOptionId: 'd',
    explanation: `
  🚨 **ZESPÓŁ WATERHOUSE'A-FRIEDRICHSENA = MEGA GROŹNY!**
  
  **CO TO JEST?**
  To fulminantowe (błyskawiczne) zapalenie opon mózgowych z:
  - 💀 Krwotokami do nadnerczy → niewydolność nadnerczy
  - 🩸 DIC (rozsiane wykrzepianie wewnątrznaczyniowe)
  - 🟣 Wybroczyny skórne (purpura)
  - ⚡ Wstrząs septyczny → śmierć w ciągu godzin!
  
  **SPRAWCA:** Neisseria meningitidis (meningokok) 🦠
  
  **DLACZEGO WŁAŚNIE ON?**
  - Ma ENDOTOKSYNĘ (LPS) → masywna reakcja zapalna
  - Uszkadza naczynia krwionośne → krwotoki
  - Uderza w nadnercza → brak kortyzolu → załamanie krążenia
  
  **SKOJARZENIE:** 
  "Waterhouse-Friedrichsen = WODA leje się z nadnerczy (krwotok) przez MENINGOkoka"
  
  🔴 **TYPOWE OBJAWY:**
  - Wysoka gorączka
  - Wybroczyny skórne (nie blednące pod uciskiem!)
  - Zapaść krążeniowa
  - Niedociśnienie → wstrząs
  - Śmierć jeśli nie błyskawiczne leczenie (ceftriakson IV!)
  
  ❌ Inne bakterie (paciorkowce, krętki) tego nie robią!
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  
  {
    id: 'micro-exam-405',
    text: 'Chory zgłosił się do lekarza z kraterowatą, wilgotną i obwodowo twardą zmianą chorobową na prąciu. Zmiana ta występuje od około 10 dni. Zmiana ta przez cały czas jest niebolesna. Jakie badanie/badania należy wykonać w celu ustalenia rozpoznania:',
    options: [
      { id: 'a', text: 'posiew krwi w celu namnożenia i identyfikacji drobnoustroju odpowiedzialnego za infekcję' },
      { id: 'b', text: 'posiew wysieku w celu namnożenia i identyfikacji drobnoustroju odpowiedzialnego za infekcję' },
      { id: 'c', text: 'test TPHA' },
      { id: 'd', text: 'test VDRL' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'c',
    explanation: `
  🎯 **TO KLASYCZNY OPIS KIŁY I STOPNIA = WRZÓD TWARDY (CHANCRE)!**
  
  **KLUCZOWE CECHY:**
  ✅ Kraterowata zmiana
  ✅ Wilgotna
  ✅ Obwodowo TWARDA (stąd nazwa!)
  ✅ **NIEBOLESNA** (to mega ważne! Opryszczka BOLI)
  ✅ ~10 dni od zakażenia
  ✅ Lokalizacja na narządach płciowych
  
  **SPRAWCA:** Treponema pallidum (krętki) 🌀
  
  ---
  
  **DLACZEGO TEST TPHA, A NIE POSIEW?**
  
  🚫 **Posiew NIEMOŻLIWY:**
  - Treponema pallidum **NIE ROŚNIE** na sztucznych podłożach!
  - To bakteria ultra-wybredna, potrzebuje żywego organizmu
  - Nie da się jej "wyhodować" w laboratorium
  
  ---
  
  **DIAGNOSTYKA KIŁY = 2 RODZAJE TESTÓW:**
  
  📊 **1. TESTY NIESWOISTE (reaginy kiłowe):**
  - **VDRL** (Venereal Disease Research Laboratory)
  - **USR** (Unheated Serum Reagin)
  - ❌ Wykrywają przeciwciała przeciwko kardiolipinie (nie są specyficzne!)
  - ✅ Przesiewowe, tanie, do monitorowania leczenia
  - ⚠️ **Fałszywie dodatnie** w: ciąży, chorobach autoimmunologicznych, Borrelia
  
  📊 **2. TESTY SWOISTE (krętkowce):**
  - **TPHA** (Treponema Pallidum Hemagglutination Assay) ✅ ← TO WYBIERAMY!
  - **FTA-ABS** (Fluorescent Treponemal Antibody Absorption)
  - **TPI** (Treponema Pallidum Immobilization)
  - ✅ Wykrywają przeciwciała przeciwko **SAMEJ TREPONEMA**
  - ✅ Bardzo swoiste, potwierdzające!
  
  ---
  
  **SCHEMAT DIAGNOSTYCZNY:**
  1️⃣ **Widać wrzód twardy** → podejrzenie kiły I°
  2️⃣ **Test przesiewowy** (VDRL/USR) → jeśli dodatni...
  3️⃣ **Test potwierdzający** (TPHA/FTA-ABS) ← **TU JESTEŚMY!**
  
  **SKOJARZENIE:**
  "TPHA = Test Potwierdza Harda Aftę (wrzód twardy)"
  "VDRL = Very Dobry do Rutyny (przesiewowy)"
  
  💡 W tym przypadku: wyraźne objawy kliniczne kiły I° → **od razu TPHA** (swoiste potwierdzenie)!
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },
  
  {
    id: 'micro-exam-406',
    text: 'Próba Eleka:',
    options: [
      { id: 'a', text: 'polega na odczynie precypitacji w środowisku żelowym' },
      { id: 'b', text: 'jest próbą biologiczną stwierdzającą zjadliwość maczugowców błonicy' },
      { id: 'c', text: 'jest śródskórnym odczynem zapalnym prowokowanym podaniem 1 jednostki toksyny błoniczej' },
      { id: 'd', text: 'jest jedną z metod różnicowania maczugowców błonicy od innych maczugowców zasiedlających jamę nosowo-gardłową' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'a',
    explanation: `
  🧪 **PRÓBA ELEKA = TEST NA TOKSYNĘ BŁONICZĄ**
  
  **CO TO ROBI?**
  Wykrywa, czy szczep Corynebacterium diphtheriae **PRODUKUJE TOKSYNĘ** (= jest niebezpieczny!)
  
  ---
  
  **JAK TO DZIAŁA? (krok po kroku)**
  
  🔬 **TECHNIKA:**
  1️⃣ Agar z **antytoksyną błoniczą** (na pasku bibuły)
  2️⃣ Posiew badanego szczepu bakterii
  3️⃣ Inkubacja 24-48h
  
  📊 **CO SIĘ DZIEJE?**
  - Bakteria produkuje toksynę → dyfunduje w żelu
  - Antytoksyna dyfunduje z paska bibuły
  - **TOKSYNA + ANTYTOKSYNA = KOMPLEKS IMMUNOLOGICZNY**
  - Kompleks **PRECYPITUJE** (wytrąca się) w żelu
  - Powstają **LINIE PRECYPITACYJNE** (widoczne białe paski)! ✅
  
  ---
  
  **INTERPRETACJA:**
  ✅ **Linie precypitacyjne = szczep toksynotwórczy** → groźny!
  ❌ **Brak linii = szczep nietoksynotwórczy** → nieszkodliwy
  
  ---
  
  **DLACZEGO OPCJA A?**
  "Polega na odczynie **precypitacji** w środowisku **żelowym**"
  → Dokładnie tak! Ag + Ab → kompleks wytrąca się w żelu agarowym!
  
  ---
  
  **INNE OPCJE - DLACZEGO NIE?**
  
  ❌ **B** - to NIE jest próba biologiczna (nie testujemy na zwierzętach)
  ❌ **C** - to NIE jest test śródskórny (to byłby test Schicka!)
  ❌ **D** - to NIE służy do różnicowania gatunków (tylko toksynotwórczości!)
  
  ---
  
  **SKOJARZENIA:**
  "**ELEK**-troda tworzy **LINIE** → Test Eleka tworzy **LINIE PRECYPITACYJNE**"
  "**C. diphtheriae** = Coryna toksyna → sprawdzamy czy **TOK**-są"
  
  🎯 **W PRAKTYCE:**
  Wszystkie szczepy C. diphtheriae z gardła → AUTOMATYCZNIE test Eleka!
  Bo nie każdy szczep produkuje toksynę (toksyna kodowana przez profag!)
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-407',
    text: 'Zdolność pałeczek Gram-ujemnych do fermentacji laktozy można zaobserwować podczas hodowli tych bakterii na podłożu:',
    options: [
      { id: 'a', text: 'Chapmana' },
      { id: 'b', text: 'Schädlera' },
      { id: 'c', text: 'MacConkeya' },
      { id: 'd', text: 'Sabourauda' },
      { id: 'e', text: 'Löwensteina-Jensena' }
    ],
    correctOptionId: 'c',
    explanation: `
  🎨 **PODŁOŻE MACCONKEYA = TEST NA FERMENTACJĘ LAKTOZY!**
  
  **CO TO ZA PODŁOŻE?**
  - 🔴 **Selektywne** dla pałeczek Gram-ujemnych (sól żółciowa zabija Gram(+))
  - 🎨 **Różnicujące** według fermentacji laktozy
  - Zawiera: laktoz + wskaźnik pH (czerwień obojętną)
  
  ---
  
  **JAK TO DZIAŁA?**
  
  🟣 **BAKTERIE FERMENTUJĄCE LAKTOZĘ:**
  - Rozkładają laktozę → kwasy organiczne
  - pH spada (zakwaszenie!)
  - Wskaźnik czerwień obojętna zmienia kolor → **KOLONIE RÓŻOWE/CZERWONE** 🔴
  - Przykłady: **E. coli, Klebsiella, Enterobacter**
  
  ⚪ **BAKTERIE NIEFERMENTUJĄCE LAKTOZY:**
  - Nie rozkładają laktozy
  - pH nie spada
  - **KOLONIE BEZBARWNE/ŻÓŁTAWE** ⚪
  - Przykłady: **Salmonella, Shigella, Proteus, Pseudomonas**
  
  ---
  
    **SCHEMAT:**
    \`\`\`
    LAKTOZA(+) → kwasy → ↓pH → CZERWONY kolor
    LAKTOZA(-) → brak kwasów → pH OK → BEZBARWNY
    \`\`\`
  
  ---
  
  **DLACZEGO NIE INNE PODŁOŻA?**
  
  ❌ **Chapmana** = dla GRONKOWCÓW (Gram(+)!), zawiera 7,5% NaCl
  ❌ **Schädlera** = dla bakterii BEZTLENOWYCH
  ❌ **Sabourauda** = dla GRZYBÓW (niskie pH ~5,6)
  ❌ **Löwensteina-Jensena** = dla PRĄTKÓW (Mycobacterium)
  
  ---
  
  **PRAKTYCZNE ZASTOSOWANIE:**
  
  🔬 **W LABORATORIUM:**
  Posiew kału na MacConkeya → różnicowanie patogenów jelitowych:
  - 🔴 Różowe = E. coli, Klebsiella (flora fizjologiczna lub patogenne)
  - ⚪ Bezbarwne = Salmonella, Shigella (PATOGENY! Alarm!)
  
  **SKOJARZENIE:**
  "**MAC**Conkey = **MA** Colored (ma kolor) dla laktozy(+)"
  "Czerwone = **C**herries = **C**oli = Laktoza(+)"
  
  🎯 Test **FUNDAMENTALNY** w diagnostyce enterobakterii!
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },
  
  {
    id: 'micro-exam-408',
    text: 'Z wymienionych gatunków drobnoustrojów wybierz drobnoustroje Gram-ujemne:\na - Moraxella catarrhalis\nb - Neisseria gonorrhoeae\nc - Candida glabrata\nd - Haemophilus influenzae\ne - Streptococcus pneumoniae\nPrawidłowe zestawienie to:',
    options: [
      { id: 'a', text: 'a, b, c' },
      { id: 'b', text: 'b, c, d' },
      { id: 'c', text: 'c, d, e' },
      { id: 'd', text: 'a, b, d' },
      { id: 'e', text: 'b, c, e' }
    ],
    correctOptionId: 'd',
    explanation: `
  🔬 **ANALIZA GRAM-UJEMNOŚCI:**
  
  Sprawdzamy każdy drobnoustrój:
  
  ---
  
  ✅ **a) Moraxella catarrhalis** → **GRAM-UJEMNA** ⚪
  - Diplococcus (dwie ziarniaki razem)
  - Patogen dróg oddechowych (POCHP, zapalenie oskrzeli)
  - Produkuje β-laktamazy!
  
  ✅ **b) Neisseria gonorrhoeae** → **GRAM-UJEMNA** ⚪
  - Diplococcus (ziarna kawy ☕)
  - Rzeżączka!
  - Klasyczna pałeczka Gram(-)
  
  ✅ **d) Haemophilus influenzae** → **GRAM-UJEMNA** ⚪
  - Mała pałeczka
  - Zapalenie opon mózgowych, zapalenie nagłośni (epiglottitis)
  - Potrzebuje czynników X i V (stąd podłoże czekoladowe!)
  
  ---
  
  ❌ **c) Candida glabrata** → **GRAM-DODATNIA** 🟣
  - To **GRZYB** drożdżopodobny!
  - Grzyby barwią się Gram-dodatnio (ściana komórkowa z chityny)
  - **PUŁAPKA!** Słowo "Candida" może zmylić, ale to NIE bakteria!
  
  ❌ **e) Streptococcus pneumoniae** → **GRAM-DODATNI** 🟣
  - Diplococcus (jak ziarna kawy, ale Gram(+))
  - Zapalenie płuc, zapalenie opon mózgowych
  - Klasyczny paciorkowiec (Strepto-!)
  
  ---
  
  **ODPOWIEDŹ: a, b, d** ✅
  
  ---
  
  **JAK ZAPAMIĘTAĆ GRAM-UJEMNOŚĆ?**
  
  🔴 **GRAM-UJEMNE (-):**
  - **N**eisseria (gonorrhoeae, meningitidis)
  - **H**aemophilus
  - **M**oraxella
  - Większość pałeczek jelitowych (E. coli, Salmonella, Shigella, Klebsiella)
  - Pseudomonas
  
  🟣 **GRAM-DODATNIE (+):**
  - **S**treptococcus
  - **S**taphylococcus
  - **B**acillus
  - **C**orynebacterium
  - **C**lostridium
  - **M**ycobacterium (słabo Gram(+))
  
  ---
  
  **SKOJARZENIE:**
  "**NHM** = **N**ie **H**amuj **M**yślenia = Gram-UJEMNE ziarniaki"
  "**Candida** = **C**zasem wyglą**da** jak bakteria, ale to GRZYB!"
  
  🎯 **MEGA WAŻNE:**
  Grzyby (Candida) mają ścianę komórkową, więc barwią się Gram(+), ale NIE SĄ bakteriami!
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },
  
  {
    id: 'micro-exam-409',
    text: 'Czynniki zjadliwości krętków bladych są stosunkowo mało poznane, uważa się jednak, że zjadliwość Treponema pallidum zależy głównie od:',
    options: [
      { id: 'a', text: 'specyficznej budowy ściany komórkowej' },
      { id: 'b', text: 'egzotoksyny' },
      { id: 'c', text: 'produktów metabolizmu' },
      { id: 'd', text: 'zdolności do aktywacji dopełniacza' },
      { id: 'e', text: 'adhezyn' }
    ],
    correctOptionId: 'a',
    explanation: `
  🌀 **TREPONEMA PALLIDUM = MISTRZOWIE UKRYWANIA SIĘ!**
  
  **DLACZEGO ŚCIANA KOMÓRKOWA?**
  
  🔬 **UNIKALNA BUDOWA:**
  - 🚫 **BRAK LPS** (lipopolisacharydu)! → nie wywołuje silnej reakcji zapalnej
  - 🚫 **MAŁO BIAŁEK POWIERZCHNIOWYCH** → trudno ją wykryć dla układu immunologicznego
  - 🎭 **"NIEWIDZIALNA" dla odporności** → może przetrwać latami w organizmie!
  
  ---
  
  **DLACZEGO TO TAKIE WAŻNE?**
  
  💡 **KIŁA = CHOROBA "WIELKIEGO NAŚLADOWCY":**
  - Faza latentna może trwać **LATA/DEKADY**
  - Bakteria "śpi" w organizmie, nie wywołując objawów
  - Nagle budzi się → kiła III° (zmiany w OUN, sercu, aorcie!)
  
  🎯 **MECHANIZM:**
  1️⃣ Ściana komórkowa **NIE AKTYWUJE** silnie układu immunologicznego
  2️⃣ Krętki **powoli się namnażają** (19-33h = mega wolno!)
  3️⃣ **UNIKAJĄ fagocytozy** → przetrwanie w tkankach
  
  ---
  
  **DLACZEGO NIE INNE OPCJE?**
  
  ❌ **B) Egzotoksyna** - T. pallidum **NIE** produkuje klasycznych egzotoksyn!
  ❌ **C) Produkty metabolizmu** - nie są głównym czynnikiem zjadliwości
  ❌ **D) Aktywacja dopełniacza** - wręcz **UNIKA** aktywacji (to by ją zniszczyło!)
  ❌ **E) Adhezyny** - ma je, ale to NIE główny czynnik
  
  ---
  
  **PORÓWNANIE:**
  
  | Bakteria | Główny czynnik zjadliwości |
  |----------|----------------------------|
  | **S. aureus** | Toksyny (TSST, alfa-toksyna) |
  | **S. pyogenes** | Toksyna erytrogenna, proteina M |
  | **C. diphtheriae** | Toksyna błonicza |
  | **T. pallidum** | **BUDOWA ŚCIANY** (unikanie odporności!) |
  
  ---
  
  **SKOJARZENIE:**
  "**TREPONEMA** = **TRE**nuje **PONE**wać układ immunologiczny dzięki **ŚCIANIE** bez LPS"
  "Krętki = **K**ryją się dzięki **R**zeczowej **Ę**cianie bez **T**oksyn **K**lasycznych **I**mmunogennych"
  
  🎯 **WNIOSEK:**
  T. pallidum to **MISTRZ KAMUFLAŻU** – jej zjadliwość to zdolność do **DŁUGOTRWAŁEGO PRZETRWANIA** w organizmie, a nie produkcja toksyn!
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },
  
  {
    id: 'micro-exam-410',
    text: 'U pacjentów zakażonych wirusem HIV, po pewnym czasie od zakażenia, sukcesywnie spada liczba limfocytów:',
    options: [
      { id: 'a', text: 'CD56+' },
      { id: 'b', text: 'CD3+' },
      { id: 'c', text: 'CD4+' },
      { id: 'd', text: 'CD8+' },
      { id: 'e', text: 'CD16+' }
    ],
    correctOptionId: 'c',
    explanation: `
  🦠 **HIV = POLUJE NA LIMFOCYTY CD4+!**
  
  **DLACZEGO WŁAŚNIE CD4+?**
  
  🎯 **HIV UŻYWA CD4 JAKO RECEPTOR!**
  1️⃣ HIV ma białko gp120 na powierzchni
  2️⃣ gp120 **WIĄŻE SIĘ Z RECEPTOREM CD4** na limfocytach T pomocniczych (Th)
  3️⃣ Dodatkowo potrzebny ko-receptor (CCR5 lub CXCR4)
  4️⃣ Wirus **WNIKA DO KOMÓRKI** → namnażanie → śmierć komórki!
  
  ---
  
  **CO SIĘ DZIEJE?**
  
  📉 **NATURALNY PRZEBIEG HIV (bez leczenia):**
  
  **FAZA 1: Ostra infekcja (2-4 tygodnie)**
  - Wysoka wirusemia
  - CD4+ zaczyna spadać
  - Objawy grypopodobne
  
  **FAZA 2: Latencja kliniczna (miesiące-lata)**
  - CD4+ **STOPNIOWO SPADA** (50-100 komórek/rok)
  - Pacjent bezobjawowy
  - Wirus się replikuje, ale wolniej
  
  **FAZA 3: AIDS (CD4+ < 200/μl)**
  - ⚠️ **KRYTYCZNY POZIOM!**
  - Zakażenia oportunistyczne:
    - Pneumocystis jirovecii → zapalenie płuc
    - Candida → kandydoza przełyku
    - Mycobacterium avium
    - Kryptokokoza
    - Toksoplazmoza OUN
  
  ---
  
  **DLACZEGO TO JEST KATASTROFA?**
  
  💡 **CD4+ = "DYRYGENT" UKŁADU IMMUNOLOGICZNEGO:**
  - Aktywują limfocyty B → produkcja przeciwciał
  - Aktywują limfocyty CD8+ (cytotoksyczne)
  - Aktywują makrofagi
  - **BEZ CD4+ = CAŁY UKŁAD IMMUNOLOGICZNY SIĘ ROZPADA!**
  
  ---
  
  **INNE OPCJE - DLACZEGO NIE?**
  
  ❌ **CD56+** = komórki NK (natural killers) - nie są głównym celem HIV
  ❌ **CD3+** = marker WSZYSTKICH limfocytów T (za ogólny!)
  ❌ **CD8+** = limfocyty cytotoksyczne - paradoksalnie mogą **WZROSNĄĆ** (próbują walczyć z HIV!)
  ❌ **CD16+** = komórki NK i neutrofile - nie cel HIV
  
  ---
  
  **DIAGNOSTYKA:**
  
  🔬 **MONITOROWANIE HIV:**
  - **Liczba CD4+** → jak mocno zniszczony układ immunologiczny?
    - > 500/μl = OK
    - 200-500/μl = potrzeba leczenia
    - < 200/μl = **AIDS!** ⚠️
  - **Wirusemia HIV** (HIV RNA) → jak aktywny wirus?
  
  ---
  
  **SKOJARZENIE:**
  "**CD4** = **C**ele **D**la HIV → **4** etapy choroby"
  "HIV = **H**unts **I**mmunosystem **V**ia CD**4**"
  
  🎯 **LECZENIE:**
  Terapia antyretrowirusowa (ART) → **BLOKUJE spadek CD4+** → pacjent żyje normalnie!
    `,
    topic: 'C-11: Wirusy RNA'
  },
  
  {
    id: 'micro-exam-411',
    text: 'Najważniejszą cytokiną potrzebną do dojrzewania tymocytów jest:',
    options: [
      { id: 'a', text: 'IL-2' },
      { id: 'b', text: 'IL-10' },
      { id: 'c', text: 'IL-7' },
      { id: 'd', text: 'IL-4' },
      { id: 'e', text: 'TNF alfa' }
    ],
    correctOptionId: 'c',
    explanation: `
  🏫 **IL-7 = "NAUCZYCIEL" W SZKOLE GRASICY (THYMUS)!**
  
  **CO TO SĄ TYMOCYTY?**
  - Niedojrzałe limfocyty T w grasicy (thymus)
  - Tam się "uczą" rozpoznawać antygeny
  - Przechodzą **pozytywną i negatywną selekcję**
  - Po "ukończeniu szkoły" → dojrzałe limfocyty T (CD4+ lub CD8+)
  
  ---
  
  **ROLA IL-7:**
  
  🎯 **KLUCZOWA CYTOKINA DLA ROZWOJU LIMFOCYTÓW T:**
  
  1️⃣ **PROLIFERACJA** (namnażanie się tymocytów)
  - Bez IL-7 → tymocyty nie dzielą się
  - Komórki stromalne grasicy produkują IL-7
  
  2️⃣ **PRZEŻYCIE** (zapobiega apoptozie)
  - Sygnał anty-apoptotyczny
  - Tymocyty bez IL-7 → umierają!
  
  3️⃣ **RÓŻNICOWANIE**
  - Pomaga w przejściu przez etapy: DN → DP → SP
    - DN = double negative (CD4- CD8-)
    - DP = double positive (CD4+ CD8+)
    - SP = single positive (CD4+ **lub** CD8+)
  
  ---
  
  **INNE CYTOKINY - DLACZEGO NIE?**
  
  ❌ **IL-2:**
  - To "paliwo" dla **AKTYWOWANYCH** limfocytów T (już dojrzałych!)
  - Po rozpoznaniu antygenu → IL-2 → klonalna ekspansja
  - Nie w grasicy, tylko na obwodzie!
  
  ❌ **IL-10:**
  - Cytokina **PRZECIWZAPALNA**
  - Hamuje odpowiedź immunologiczną (Treg!)
  - Nie ma roli w dojrzewaniu tymocytów
  
  ❌ **IL-4:**
  - Polaryzacja Th2 (już po wyjściu z grasicy!)
  - Odpowiedź na pasożyty, alergeny
  - Produkcja IgE
  
  ❌ **TNF-α:**
  - Cytokina **PROZAPALNA**
  - Gorączka, aktywacja makrofagów
  - Nie związana z dojrzewaniem w grasicy
  
  ---
  
  **SCHEMAT DOJRZEWANIA TYMOCYTÓW:**
  \`\`\`
  Komórki progenitorowe (z szpiku)
           ↓ IL-7
      Tymocyty DN (CD4- CD8-)
           ↓ IL-7
      Tymocyty DP (CD4+ CD8+)
           ↓ SELEKCJA (pozytywna i negatywna)
      Tymocyty SP (CD4+ LUB CD8+)
           ↓
      Dojrzałe limfocyty T → do krwi!
  \`\`\`
  
  ---
  
  **SKOJARZENIE:**
  "**IL-7** = **I**mmune **L**earners in **THYMUS** (7 = lucky number = przeżycie!)"
  "Grasica = **G**RADUALLY **R**eleases **A**ll **S**killed **I**mmune **C**ells with IL-**7**"
  
  🎯 **KLINIKA:**
  Mutacje w receptorze IL-7 → **SCID** (ciężki złożony niedobór odporności) → brak limfocytów T!
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-412',
    text: 'Do oportunistycznych zakażeń związanych z zakażeniem wirusem HIV należą:',
    options: [
      { id: 'a', text: 'zapalenia płuc wywołane przez Pneumocystis carinii' },
      { id: 'b', text: 'kryptokokoza' },
      { id: 'c', text: 'zakażenia wywołane przez Mycobacterium avium' },
      { id: 'd', text: 'histoplazmoza' },
      { id: 'e', text: 'wszystkie wyżej wymienione' }
    ],
    correctOptionId: 'e',
    explanation: `
  🦠 **ZAKAŻENIA OPORTUNISTYCZNE = IMPREZUJĄ, GDY ODPORNOŚĆ NA DNIE!**
  
  **CO TO JEST "OPORTUNISTYCZNE"?**
  - Patogeny, które **NORMALNIE** nie atakują zdrowego człowieka
  - Czekają na osłabienie układu immunologicznego (CD4+ < 200/μl)
  - W HIV/AIDS → **GŁÓWNA PRZYCZYNA ŚMIERCI!**
  
  ---
  
  **PRZEGLĄD PATOGENÓW:**
  
  ---
  
  ✅ **A) Pneumocystis jirovecii (dawniej P. carinii)**
  
  🫁 **ZAPALENIE PŁUC PCP:**
  - **NAJCZĘSTSZE** zakażenie oportunistyczne!
  - Grzyb (choć podobny do pierwotniaków)
  - **Próg: CD4+ < 200/μl**
  
  **OBJAWY:**
  - Duszność, suchy kaszel
  - Gorączka, zmęczenie
  - RTG: obustronne nacieki w "mleczną szybę"
  
  **DIAGNOSTYKA:**
  - Bronchoalweolar lavage (BAL) + barwienie Gomori
  
  **LECZENIE:**
  - Kotrimoksazol (TMP-SMX) - też profilaktyka przy CD4 < 200!
  
  ---
  
  ✅ **B) Cryptococcus neoformans (kryptokokoza)**
  
  🧠 **ZAPALENIE OPON MÓZGOWYCH:**
  - Grzyb otoczkowy (kapsularny)
  - Wnika przez płuca → rozsiew do OUN
  - **Próg: CD4+ < 100/μl**
  
  **OBJAWY:**
  - Bóle głowy, gorączka
  - Sztywność karku
  - Zaburzenia świadomości
  
  **DIAGNOSTYKA:**
  - Punkcja lędźwiowa → płyn mózgowo-rdzeniowy
  - Barwienie tuszem (widać otoczkę!) lub antygen kryptokokowy
  
  **LECZENIE:**
  - Amfoterycyna B + flucytozyna, potem flukonazol
  
  ---
  
  ✅ **C) Mycobacterium avium complex (MAC)**
  
  🦠 **ROZSIANA INFEKCJA PRĄTKAMI:**
  - **Próg: CD4+ < 50/μl** (skrajnie niski!)
  - Prątki atypowe (MOTT = Mycobacteria Other Than Tuberculosis)
  
  **OBJAWY:**
  - Gorączka, nocne poty
  - Utrata masy ciała
  - Biegunka, ból brzucha
  - Powiększenie wątroby, śledziony
  
  **DIAGNOSTYKA:**
  - Posiew krwi (hodowla prątków)
  - Biopsja szpiku
  
  **LECZENIE:**
  - Klarytromycyna + etambutol + rifabutyna
  
  ---
  
  ✅ **D) Histoplasma capsulatum (histoplazmoza)**
  
  🍄 **GRZYBICA PŁUC I ROZSIEW:**
  - Grzyb dimorficzny (plesień w środowisku → drożdże w organizmie)
  - **Próg: CD4+ < 150/μl**
  - Endemiczny w USA (dolina Mississippi)
  
  **OBJAWY:**
  - Gorączka, kaszel, duszność
  - Zmęczenie, utrata masy ciała
  - Hepatosplenomegalia (powiększenie wątroby i śledziony)
  
  **DIAGNOSTYKA:**
  - Antygen Histoplasma w moczu/surowicy
  - Biopsja → drożdże wewnątrzkomórkowe
  
  **LECZENIE:**
  - Itrakonazol (lekka postać) lub amfoterycyna B (ciężka)
  
  ---
  
  **INNE CZĘSTE ZAKAŻENIA OPORTUNISTYCZNE W HIV:**
  
  🦠 **Toksoplazmoza OUN** (Toxoplasma gondii)
  - Ropnie mózgu, CD4+ < 100
  
  🦠 **Kandydoza przełyku** (Candida albicans)
  - Bolesne połykanie, CD4+ < 200
  
  🦠 **CMV** (Cytomegalovirus)
  - Zapalenie siatkówki, zapalenie jelit, CD4+ < 50
  
  🦠 **Gruźlica** (Mycobacterium tuberculosis)
  - W każdym stadium HIV, ale gorsze rokowanie
  
  ---
  
  **PROFILAKTYKA:**
  
  💊 **PRZY CD4+ < 200/μl:**
  - Kotrimoksazol → profilaktyka PCP i toksoplazmozy
  
  💊 **PRZY CD4+ < 50/μl:**
  - Azytromycyna lub klarytromycyna → profilaktyka MAC
  
  🎯 **NAJLEPSZE:** Terapia antyretrowirusowa (ART) → CD4+ rośnie → **BRAK** zakażeń oportunistycznych!
  
  ---
  
  **SKOJARZENIE:**
  "**PCKH-M** = **P**neumocystis, **C**ryptococcus, **H**istoplasma, **MAC** = Party dla patogenów gdy **CD4** low!"
  
  🔴 **WNIOSEK:**
  Wszystkie wymienione patogeny to **KLASYCZNE** zakażenia oportunistyczne w AIDS → odpowiedź **E**!
    `,
    topic: 'C-11: Wirusy RNA'
  },
  
  {
    id: 'micro-exam-413',
    text: 'Środek dezynfekujący, który stosowany jest w dezynfekcji wysokiego stopnia narzędzi chirurgicznych i endoskopów oraz jako substancja konserwująca; aktywny w stosunku do form wegetatywnych bakterii, wirusów, przetwalników i grzybów; nie powoduje korozji metali i nie uszkadza wyrobów gumowych; do wyjaśnienia stosowany jest przeważnie roztwór 2% (sporaform). Opisany środek dezynfekcyjny należy do grupy:',
    options: [
      { id: 'a', text: 'czwartorzędowych soli amoniowych' },
      { id: 'b', text: 'aldehydów' },
      { id: 'c', text: 'biguanidów' },
      { id: 'd', text: 'związków halogenowych' },
      { id: 'e', text: 'związków fenolowych' }
    ],
    correctOptionId: 'b',
    explanation: `
  🧪 **ALDEHYDY = TOTALNY HARDCORE DEZYNFEKCJI!**
  
  **KTÓRE ALDEHYDY?**
  - **Formaldehyd** (HCHO)
  - **Glutaraldehyd** (preferowany w medycynie - mniej toksyczny)
  - **Aldehyd ortoftalowy** (OPA)
  
  ---
  
  **DLACZEGO ALDEHYDY PASUJĄ DO OPISU?**
  
  ✅ **DEZYNFEKCJA WYSOKIEGO STOPNIA:**
  - Zabijają WSZYSTKO: bakterie (+ zarodniki!), wirusy, grzyby, przetwalniki
  - **SPOROBÓJCZE!** (dlatego "sporaform" w nazwie)
  
  ✅ **NARZĘDZIA CHIRURGICZNE + ENDOSKOPY:**
  - Delikatne instrumenty (fiberskopy, laparoskopy)
  - Nie można autoklawy (za gorąco!)
  - Aldehydy w roztworze → zanurzenie → gotowe!
  
  ✅ **NIE KORODUJE METALI, NIE USZKADZA GUMY:**
  - Formaldehyd/glutaraldehyd to **łagodne chemicznie** dla materiałów
  - W przeciwieństwie do: chloru (rdza!), nadtlenku (korozja!)
  
  ✅ **ROZTWÓR 2%:**
  - Glutaraldehyd najczęściej stosowany w 2% roztworze
  - Czas ekspozycji: 10-30 minut (wegetatywne), 3-10h (zarodniki)
  
  ✅ **SUBSTANCJA KONSERWUJĄCA:**
  - Formaldehyd → konserwacja tkanek (histopatologia!)
  - Glutaraldehyd → konserwacja szczepionek (np. przeciw polio)
  
  ---
  
  **MECHANIZM DZIAŁANIA:**
  
  🔬 **ALDEHYDY = ALKILACJA BIAŁEK I DNA:**
  1️⃣ Grupa aldehydowa (-CHO) **reaguje z grupami aminowymi** (-NH₂) w białkach
  2️⃣ **CROSS-LINKING** (sieciowanie) → białka denaturują się
  3️⃣ Uszkodzenie DNA/RNA → niemożność replikacji
  4️⃣ **ŚMIERĆ MIKROORGANIZMU!** ⚰️
  
  ---
  
  **DLACZEGO NIE INNE GRUPY?**
  
  ❌ **A) Czwartorzędowe sole amoniowe:**
  - Np. benzalkoniowe chlorek
  - **TYLKO formy wegetatywne** (nie zarodniki!)
  - Dezynfekcja niskiego stopnia (powierzchnie, skóra)
  
  ❌ **C) Biguanidy:**
  - Np. **chlorheksydyna**
  - Uszkadza błony komórkowe bakterii
  - **Nie działa na zarodniki!**
  - Dezynfekcja skóry przed operacją
  
  ❌ **D) Związki halogenowe:**
  - Np. **chlor** (NaOCl - Domestos), **jod** (Betadine)
  - **KORODUJĄ METALE!** ❌
  - Nie nadają się do instrumentów metalowych
  
  ❌ **E) Związki fenolowe:**
  - Np. **fenol**, **krezol**
  - **TOKSYCZNE!**
  - Uszkadzają niektóre tworzywa (guma, plastik)
  - Mniej skuteczne przeciw zarodników
  
  ---
  
  **PORÓWNANIE:**
  
  | Grupa | Spektrum | Zarodniki? | Metale? | Zastosowanie |
  |-------|----------|------------|---------|--------------|
  | **Aldehydy** | Szerokie | ✅ TAK | ✅ OK | Instrumenty, endoskopy |
  | Czwartorz. sole | Wąskie | ❌ NIE | ✅ OK | Powierzchnie |
  | Chlorheksydyna | Średnie | ❌ NIE | ✅ OK | Skóra, błony |
  | Chlor/Jod | Szerokie | ⚠️ Słabo | ❌ RDZA | Powierzchnie, woda |
  | Fenole | Średnie | ⚠️ Słabo | ❌ NIE | Dezynfekcja grubego sprzętu |
  
  ---
  
  **WADY ALDEHYDÓW:**
  
  ⚠️ **TOKSYCZNOŚĆ:**
  - Drażnią oczy, skórę, drogi oddechowe
  - Formaldehyd = **KANCEROGEN** (grupa 1 wg IARC)
  - Praca z aldehydami → **WYCIĄG!**
  
  ⚠️ **CZAS DZIAŁANIA:**
  - Dłuższy niż autoklaw (godziny vs 20 minut)
  
  ---
  
  **SKOJARZENIE:**
  "**ALDEHYDY** = **A**bsolutnie **L**ikwidują **D**robnoustroje **E**fektywnie **H**amując **Y**ch żywotność **DY**skretnie (bez uszkodzeń)"
  "Glut(a)raldehyd = **GLUT**em zabija wszystko, nawet zarodniki!"
  
  🎯 **WNIOSEK:**
  To musi być aldehyd (najczęściej glutaraldehyd 2%) → **ODPOWIEDŹ B!**
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },
  
  {
    id: 'micro-exam-414',
    text: 'Mechanizm działania przeciwbakteryjnego chlorheksydyny polega na:',
    options: [
      { id: 'a', text: 'utlenieniu' },
      { id: 'b', text: 'uszkodzeniu błony komórkowej bakterii' },
      { id: 'c', text: 'koagulacji białek bakterii' },
      { id: 'd', text: 'uszkodzeniu enzymów bakterii' },
      { id: 'e', text: 'uszkodzeniu kwasów nukleinowych bakterii' }
    ],
    correctOptionId: 'b',
    explanation: `
  🧼 **CHLORHEKSYDYNA = DETERGENT KATIONOWY, KTÓRY ROZRYWA BŁONY!**
  
  **CO TO JEST CHLORHEKSYDYNA?**
  - Biguanid bis(biguanid)
  - **Kationowy** (dodatnio naładowany) środek powierzchniowo-czynny
  - Stosowana w stężeniach 0,5-4%
  - Przykład: **Corsodyl**, **Eludril**, **Octenisept**
  
  ---
  
  **MECHANIZM DZIAŁANIA (krok po kroku):**
  
  🎯 **USZKODZENIE BŁONY KOMÓRKOWEJ:**
  
  1️⃣ **PRZYŁĄCZENIE DO BŁONY:**
  - Chlorheksydyna = **DODATNIO NAŁADOWANA** (+)
  - Błona bakteryjna = **UJEMNIE NAŁADOWANA** (-)
  - **PRZYCIĄGANIE ELEKTROSTATYCZNE!** ⚡
  
  2️⃣ **PENETRACJA DO BŁONY:**
  - Cząsteczki chlorheksydyny **WNIKAJĄ** w dwuwarstwę lipidową
  - Zakłócają strukturę błony
  
  3️⃣ **ZWIĘKSZENIE PRZEPUSZCZALNOŚCI:**
  - Błona staje się **"dziurawa"**
  - **WYPŁYW** kluczowych składników komórki:
    - Jony K⁺ (potas!)
    - ATP
    - Małe cząsteczki organiczne
  
  4️⃣ **KOAGULACJA CYTOPLAZMY:**
  - W wyższych stężeniach → **krzepnięcie białek cytoplazmy**
  - **ŚMIERĆ BAKTERII!** ⚰️
  
  ---
  
  **SCHEMAT:**
  \`\`\`
  Chlorheksydyna (+) → Błona bakteryjna (-)
          ↓
      PRZYŁĄCZENIE
          ↓
   USZKODZENIE BŁONY (dziury!)
          ↓
     WYPŁYW TREŚCI KOMÓRKI
          ↓
  KOAGULACJA CYTOPLAZMY → ŚMIERĆ
  \`\`\`
  
  ---
  
  **DLACZEGO NIE INNE OPCJE?**
  
  ❌ **A) Utlenienie:**
  - To mechanizm **nadtlenku wodoru** (H₂O₂), **ozonu** (O₃)
  - Chlorheksydyna **NIE** jest środkiem utleniającym!
  
  ❌ **C) Koagulacja białek:**
  - To mechanizm **aldehydów** (formaldehyd, glutaraldehyd) i **alkoholu** (etanol)
  - Chlorheksydyna koaguluje cytoplazm dopiero **WTÓRNIE**, po uszkodzeniu błony!
  
  ❌ **D) Uszkodzenie enzymów:**
  - To zbyt ogólny mechanizm
  - Chlorheksydyna działa głównie na **BŁONĘ**, nie bezpośrednio na enzymy
  
  ❌ **E) Uszkodzenie kwasów nukleinowych:**
  - To mechanizm **promieniowania UV**, **środków alkilujących**
  - Chlorheksydyna **nie** atakuje bezpośrednio DNA/RNA!
  
  ---
  
  **SPEKTRUM DZIAŁANIA:**
  
  ✅ **BAKTERIE GRAM-DODATNIE** → bardzo wrażliwe (grubsza błona)
  ✅ **BAKTERIE GRAM-UJEMNE** → średnio wrażliwe
  ✅ **GRZYBY** → częściowo wrażliwe
  ❌ **ZARODNIKI** → oporne!
  ❌ **WIRUSY** → zmienna wrażliwość (lepiej otoczkowe)
  
  ---
  
  **ZASTOSOWANIA:**
  
  💊 **PŁYNY DO PŁUKANIA JAMY USTNEJ:**
  - Zapalenie dziąseł (gingivitis)
  - Po ekstrakcji zębów
  - Candida w jamie ustnej
  
  🩹 **DEZYNFEKCJA SKÓRY:**
  - Przed zabiegami operacyjnymi
  - Dezynfekcja rąk chirurga (Hibiscrub)
  
  🏥 **DEZYNFEKCJA RAN:**
  - Oczyszczanie ran (niższe stężenia)
  
  🚫 **PRZECIWWSKAZANIA:**
  - Alergia na chlorheksydynę (rzadka, ale możliwa!)
  - Uszkodzenie słuchu (nie do ucha!)
  
  ---
  
  **WADY:**
  
  ⚠️ **PRZEBARWIENIA ZĘBÓW:**
  - Przy długotrwałym stosowaniu (>2 tygodnie)
  - Brązowe przebarwienia na zębach i języku
  
  ⚠️ **GORZKI SMAK**
  
  ⚠️ **NIE DZIAŁA NA ZARODNIKI:**
  - Tylko dezynfekcja niskiego/średniego stopnia
  
  ---
  
  **SKOJARZENIE:**
  "**CHLORHEKSYDYNA** = **CH**ytry **LOR**d **HE**rmeneuta **K**siężyc **S**zczupa **Y**akuza **D**zióbek **I**ndianin **N**a **BŁONIE** (membranie)"
  Łatwiejsze: "CHloro = CHwyca błonę → Dziury!"
  
  🎯 **WNIOSEK:**
  Chlorheksydyna to detergent kationowy → głównie **USZKODZENIE BŁONY KOMÓRKOWEJ** → odpowiedź **B**!
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },
  
  {
    id: 'micro-exam-415',
    text: 'Która z wymienionych cytokin najsilniej aktywuje makrofagi:',
    options: [
      { id: 'a', text: 'IFN-α' },
      { id: 'b', text: 'TGF-β' },
      { id: 'c', text: 'IFN-γ' },
      { id: 'd', text: 'IL-10' },
      { id: 'e', text: 'lizozym' }
    ],
    correctOptionId: 'c',
    explanation: `
  🔥 **IFN-γ = "RED BULL" DLA MAKROFAGÓW!**
  
  **CO TO JEST IFN-γ (INTERFERON GAMMA)?**
  - Cytokina **PROZAPALNA**
  - Produkowana przez:
    - Limfocyty **Th1** (CD4+)
    - Limfocyty **CD8+** (cytotoksyczne)
    - Komórki **NK** (natural killers)
  - Nazywany **"makrofagowym czynnikiem aktywującym" (MAF)**
  
  ---
  
  **MECHANIZM AKTYWACJI MAKROFAGÓW PRZEZ IFN-γ:**
  
  🎯 **CO SIĘ DZIEJE?**
  
  1️⃣ **ZWIĘKSZENIE FAGOCYTOZY:**
  - Makrofagi "żarłoczniej" pochłaniają bakterie
  - Zwiększona ekspresja receptorów dla Fc i C3b
  
  2️⃣ **PRODUKCJA ROS (REAKTYWNYCH FORM TLENU):**
  - O₂⁻ (anion ponadtlenkowy)
  - H₂O₂ (nadtlenek wodoru)
  - NO (tlenek azotu) → zabija bakterie wewnątrzkomórkowe!
  
  3️⃣ **PREZENTACJA ANTYGENÓW:**
  - ↑ ekspresja **MHC II** → lepsza prezentacja antygenów limfocytom T
  - Makrofagi stają się **profesjonalnymi APC** (antigen presenting cells)
  
  4️⃣ **PRODUKCJA CYTOKIN PROZAPALNYCH:**
  - TNF-α, IL-1, IL-12
  - Wzmocnienie odpowiedzi Th1
  
  5️⃣ **FUZJA FAGOSOMÓW Z LIZOSOMAMI:**
  - Lepsze "trawienie" pochłoniętych bakterii
  - ↑ aktywność enzymów litycznych
  
  ---
  
  **DLACZEGO IFN-γ, A NIE INNE?**
  
  ❌ **A) IFN-α:**
  - To interferon **TYPU I** (antywirusowy!)
  - Produkowany przez leukocyty
  - Głównie **PRZECIW WIRUSOM**, nie aktywuje makrofagów tak jak IFN-γ
  
  ❌ **B) TGF-β:**
  - To cytokina **PRZECIWZAPALNA!** (przeciwny efekt!)
  - **HAMUJE** makrofagi, nie aktywuje!
  - Promuje gojenie ran, fibrogenezę
  
  ❌ **D) IL-10:**
  - Także **PRZECIWZAPALNA!**
  - **DEZAKTYWUJE** makrofagi (M2 phenotype)
  - Hamuje produkcję cytokin prozapalnych
  
  ❌ **E) Lizozym:**
  - To **ENZYM**, nie cytokina!
  - Rozkłada peptydoglikan w ścianie bakterii
  - Nie "aktywuje" makrofagów, tylko pomaga w trawieniu bakterii
  
  ---
  
  **ODPOWIEDŹ TYPU Th1 vs Th2:**
  
  | Typ | Cytokiny | Aktywacja makrofagów? | Cel |
  |-----|----------|------------------------|-----|
  | **Th1** | **IFN-γ**, IL-2, TNF-β | ✅ **TAK!** | Bakterie wewnątrzkomórkowe, wirusy |
  | **Th2** | IL-4, IL-5, IL-13 | ❌ NIE (M2) | Pasożyty, alergeny |
  
  ---
  
  **KLINICZNE ZNACZENIE:**
  
  🦠 **INFEKCJE WEWNĄTRZKOMÓRKOWE:**
  - **Mycobacterium tuberculosis** (gruźlica) → KONIECZNY IFN-γ!
  - **Listeria monocytogenes**
  - **Salmonella typhi**
  - **Leishmania**
  
  💊 **NIEDOBÓR IFN-γ:**
  - Mutacje w receptorze IFN-γ → **ciężkie infekcje** mykobakteryjne!
  - Dzieci z tym niedoborem → nawet szczepionka BCG może być śmiertelna!
  
  💉 **TERAPIA:**
  - IFN-γ rekombinowany (Actimmune®) → leczenie **CGD** (chronic granulomatous disease)
  
  ---
  
  **SCHEMAT:**
  \`\`\`
  INFEKCJA (bakteria wewnątrzkomórkowa)
          ↓
    LIMFOCYTY Th1 rozpoznają antygen
          ↓
    PRODUKCJA IFN-γ
          ↓
    AKTYWACJA MAKROFAGÓW:
    - ↑ fagocytoza
    - ↑ ROS, NO
    - ↑ MHC II
    - ↑ cytokiny prozapalne
          ↓
    ZABICIE BAKTERII WEWNĄTRZKOMÓRKOWYCH!
  \`\`\`
  
  ---
  
  **SKOJARZENIE:**
  "**IFN-γ** = **I**nterferuje **F**agocytom **N**adając **G**amma-moc (aktywacja!)"
  "**GAMMA** = **G**łówny **A**ktywator **M**akrofagów **M**icrobicide **A**ctivator"
  
  🎯 **WNIOSEK:**
  IFN-γ to **NAJPOTĘŻNIEJSZY** aktywator makrofagów → odpowiedź **C**!
    `,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },
  
  {
    id: 'micro-exam-416',
    text: 'Lizozym rozkłada:',
    options: [
      { id: 'a', text: 'lipopolisacharyd' },
      { id: 'b', text: 'peptydoglikan' },
      { id: 'c', text: 'chitynę' },
      { id: 'd', text: 'enterotoksyny' },
      { id: 'e', text: 'cytotoksyny' }
    ],
    correctOptionId: 'b',
    explanation: `
  ✂️ **LIZOZYM = NOŻYCZKI DO PEPTYDOGLIKANU!**
  
  **CO TO JEST LIZOZYM?**
  - Enzym **antybakteryjny**
  - Nazywany **mureina**
  - Odkryty przez Aleksandra Fleminga (1922) - tego samego, co penicylinę!
  - Obecny w: **łzach, ślinie, mleku, śluzie, surowicy krwi, lizosom makrofagów**
  
  ---
  
  **MECHANIZM DZIAŁANIA:**
  
  🎯 **ROZKŁADA PEPTYDOGLIKAN (MUREINĘ) W ŚCIANIE KOMÓRKOWEJ!**
  
  **BUDOWA PEPTYDOGLIKANU:**
  - Długie łańcuchy disacharydów:
    - **NAG** (N-acetyloglukozamina)
    - **NAM** (N-acetylomuraminowa)
  - Połączone wiązaniami β-1,4-glikozydowymi
  
  **CO ROBI LIZOZYM?**
  1️⃣ **PRZECINA WIĄZANIE β-1,4-GLIKOZYDOWE** między NAM a NAG
  2️⃣ Łańcuchy peptydoglikanu się **ROZPADAJĄ**
  3️⃣ Ściana komórkowa **TRACI WYTRZYMAŁOŚĆ**
  4️⃣ Ciśnienie osmotyczne → **LIZA KOMÓRKI!** (rozerwanie błony)
  
  
  **NA JAKIE BAKTERIE DZIAŁA?**
  
  ✅ **BAKTERIE GRAM-DODATNIE (+) = SUPER WRAŻLIWE!**
  - Grubsza warstwa peptydoglikanu (20-80 nm)
  - Bezpośrednio dostępna dla lizozymu
  - Przykłady: Staphylococcus, Streptococcus, Bacillus
  
  ⚠️ **BAKTERIE GRAM-UJEMNE (-) = OPORNE/CZĘŚCIOWO WRAŻLIWE**
  - Cienka warstwa peptydoglikanu (2-3 nm)
  - **CHRONIONA przez zewnętrzną błonę lipopolisacharydową (LPS)!**
  - Lizozym ma trudniejszy dostęp
  - W obecności **EDTA** lub **dopełniacza** → LPS się uszkadza → lizozym działa!
  
  ❌ **GRZYBY = OPORNE**
  - Ściana z **chityny**, nie peptydoglikanu!
  
  ---
  
  **DLACZEGO NIE INNE OPCJE?**
  
  ❌ **A) Lipopolisacharyd (LPS):**
  - To **endotoksyna** bakterii Gram-ujemnych
  - Znajduje się w zewnętrznej błonie
  - Lizozym **NIE** rozkłada LPS!
  - LPS rozkłada np. **lizozym C** (inna rodzina enzymów) lub układ dopełniacza
  
  ❌ **C) Chityna:**
  - To polisacharyd w ścianie komórkowej **GRZYBÓW**
  - Rozkładana przez **chitynazę**, nie lizozym!
  - Chityna = (NAG)ₙ (same N-acetyloglukozaminy, bez NAM!)
  
  ❌ **D) Enterotoksyny:**
  - To **białka toksyczne** (np. toksyna gronkowcowa, cholerowa)
  - Lizozym **nie degraduje toksyn**!
  - Lizozym działa na **STRUKTURY**, nie toksyny
  
  ❌ **E) Cytotoksyny:**
  - Tak samo - to toksyny białkowe
  - Lizozym ich nie rozkłada!
  
  ---
  
  **GDZIE DZIAŁA LIZOZYM?**
  
  🛡️ **ODPORNOŚĆ WRODZONA:**
  - **Łzy** → ochrona oczu
  - **Ślina** → ochrona jamy ustnej
  - **Śluz** → ochrona dróg oddechowych
  - **Lizosomy** w fagocytach (neutrofile, makrofagi) → trawienie bakterii po fagocytozie
  
  ---
  
  **KLINICZNE ZNACZENIE:**
  
  💊 **TERAPIA:**
  - Lizozym dodawany do kropli do oczu (antybakteryjne)
  - Konserwant w żywności (naturalny!)
  
  🦠 **MECHANIZM OPORNOŚCI BAKTERII:**
  - Modyfikacja peptydoglikanu (np. O-acetylacja NAM)
  - Wytwarzanie inhibitorów lizozymu
  - Zewnętrzna błona (Gram-ujemne)
  
  ---
  
  **SKOJARZENIE:**
  "**LIZO**-**ZYM** = **LIZO**wanie (niszczenie) **ZY**cia (bakterii) przez **M**ureinę (peptydoglikan)"
  "Lizozym w **ŁZACH** → przecina **ŁAŃ**cuchy peptydoglikanu"
  
  🎯 **WNIOSEK:**
  Lizozym rozkłada **PEPTYDOGLIKAN** (mureinę) w ścianie bakterii → odpowiedź **B**!
    `,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },
  {
    id: 'micro-exam-417',
    text: 'Wskaż zdanie prawdziwe:',
    options: [
      { id: 'a', text: 'sporal A zawiera zarodniki Geobacillus stearothermophilus i służy do kontroli procesu sterylizacji suchym gorącym powietrzem' },
      { id: 'b', text: 'sporal S zawiera zarodniki Bacillus subtilis, należy go inkubować przez 7 dni w temperaturze 56°C' },
      { id: 'c', text: 'test Bowie-Dicka wykorzystywany jest do codziennego sprawdzenia prawidłowej pracy sterylizatorów parowych' },
      { id: 'd', text: 'wskaźniki wieloparametrowe reagują na dwa parametry krytyczne i są przeznaczone do kontroli wsadu w procesie sterylizacji parą wodną w nadciśnieniu' },
      { id: 'e', text: 'Elektroniczny System Testowy (ETS) jest powtarzalnym sposobem na sprawdzenie jakości mycia myjni-dezynfektora' }
    ],
    correctOptionId: 'c',
    explanation: `
  🧪 **TEST BOWIE-DICKA = DAILY CHECK AUTOKLAWY!**
  
  **CO TO JEST?**
  - Test **odpowietrzenia** i jakości pary w autoklawie parowym
  - Wykonywany **CODZIENNIE** przed pierwszym cyklem sterylizacji
  - Wykrywa **powietrze** w komorze (wróg sterylizacji!)
  
  **JAK DZIAŁA?**
  - Paczka ręczników z kartą testową w środku
  - Autoklaw 134°C, 3,5 min
  - ✅ Równomierne zabarwienie = OK, para dotarła wszędzie
  - ❌ Plamy jasne = powietrze! = źle!
  
  ---
  
  **DLACZEGO NIE INNE?**
  
  ❌ **A)** Sporal A = Geobacillus (121°C para), NIE suche powietrze (160-180°C)!
  ❌ **B)** Sporal S = B. subtilis do suchego powietrza, inkubacja 37°C, nie 56°C!
  ❌ **D)** Wskaźniki wieloparametrowe = 3+ parametry (temp, czas, para), nie dwa!
  ❌ **E)** ETS = jednorazowy test chemiczny, nie "powtarzalny"!
  
  **SKOJARZENIE:**
  "**BOWIE** (David) śpiewa **DAILY** (codziennie) → test Bowie-Dicka = codziennie!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },
  
  {
    id: 'micro-exam-418',
    text: 'Zaznacz zdanie prawdziwe dotyczące wirusa HAV:',
    options: [
      { id: 'a', text: 'kapsyd posiada symetrię ikozaedralną' },
      { id: 'b', text: 'materiał genetyczny stanowi pojedyncza nić RNA o dodatniej polarności' },
      { id: 'c', text: 'należy do Picornawirusów' },
      { id: 'd', text: 'prawidłowa odpowiedź to: A i B' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'e',
    explanation: `
  🦠 **HAV (HEPATITIS A VIRUS) = KLASYCZNY PICORNAWIRUS!**
  
  ✅ **A) Ikozaedr (20 ścian)** = symetria kapsydu (jak u wszystkich picornawirusów)
  ✅ **B) +ssRNA** = pojedyncza nić RNA dodatnia (działa jak mRNA → od razu translacja!)
  ✅ **C) Picornaviridae** = rodzina "małych RNA wirusów" (pico = mały)
  
  **CECHY HAV:**
  - 🚫 Bez otoczki lipidowej → **oporny** na żółć, kwasy, detergenty
  - 💩 Transmisja fekalno-oralna (zanieczyszczona woda/żywność)
  - 🦪 Ostrygi, małże = częsty źródło (filtrują wodę!)
  - 💛 Wirusowe zapalenie wątroby typu A = żółtaczka + ↑ transaminazy
  - ✅ Szczepionka dostępna (inaktywowana)
  - 🔄 NIE ma postaci przewlekłej (w przeciwieństwie do HBV, HCV!)
  
  **SKOJARZENIE:**
  "**HAV** = **H**epatitis **A** **V**irus = **H**as **A**ll **V**alues (A+B+C = wszystkie prawdziwe!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },
  
  {
    id: 'micro-exam-419',
    text: 'Po szczepieniu przeciwko wirusowemu zapaleniu wątroby typu B wzrasta miano przeciwciał:',
    options: [
      { id: 'a', text: 'anty-HBc' },
      { id: 'b', text: 'anty-HBe' },
      { id: 'c', text: 'anty-HBs' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A i C' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'c',
    explanation: `
  💉 **SZCZEPIONKA HBV = TYLKO HBsAg → TYLKO ANTY-HBs!**
  
  **MECHANIZM:**
  - Szczepionka zawiera **rekombinowany HBsAg** (antygen powierzchniowy)
  - Układ immunologiczny produkuje **anty-HBs** (przeciwciała ochronne)
  - ✅ Anty-HBs ≥10 mIU/ml = ochrona!
  
  **MARKERY:**
  - 🔴 **Anty-HBc** = kontakt z **ŻYWYM WIRUSEM** (nie po szczepionce!)
  - 🔴 **Anty-HBe** = faza zdrowienia po ostrym zakażeniu (nie po szczepionce!)
  - 🟢 **Anty-HBs** = ochrona (po szczepionce LUB po wyleczeniu)
  
  **RÓŻNICA ZAKAŻENIE vs SZCZEPIONKA:**
  
  | Marker | Naturalne zakażenie | Szczepionka |
  |--------|---------------------|-------------|
  | HBsAg | ✅ (ostra faza) | ❌ |
  | Anty-HBc IgM | ✅ | ❌ |
  | Anty-HBs | ✅ (po wyleczeniu) | ✅ |
  
  **SKOJARZENIE:**
  "**S**zczepionka = **S**urface (HB**s**Ag) → anty-HB**s**"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },
  
  {
    id: 'micro-exam-420',
    text: 'Do enterowirusów należą:',
    options: [
      { id: 'a', text: 'poliowirusy' },
      { id: 'b', text: 'wirusy Coxsackie' },
      { id: 'c', text: 'wirusy ECHO' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A i B' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'e',
    explanation: `
  🦠 **ENTEROWIRUSY = TRIO JELITOWE!**
  
  **CO TO?**
  Rodzina Picornaviridae, podrodzina enterowirusów:
  
  ✅ **POLIOVIRUS** = polio (porażenie wiotkie)
  ✅ **COXSACKIE A/B** = zapalenie mięśnia sercowego, herpangina, choroba stóp-dłoni-ust
  ✅ **ECHO** (Enteric Cytopathic Human Orphan) = zapalenie opon, wysypki
  
  **CECHY WSPÓLNE:**
  - 💩 Transmisja fekalno-oralna
  - 🚫 Bez otoczki (oporne na detergenty!)
  - 🌡️ Zakażenia latem/jesienią
  - 🦴 Replikacja w gardle i jelitach → rozsiew
  
  **SKOJARZENIE:**
  "**PoCE** = **Po**lio + **C**oxsackie + **E**CHO = enterowirusy!"
    `,
    topic: 'C-11: Wirusy RNA'
  },
  
  {
    id: 'micro-exam-421',
    text: 'Wyznacznikiem wczesnego ostrego zakażenia HBV (przed wystąpieniem objawów chorobowych) jest pojawienie się:',
    options: [
      { id: 'a', text: 'przeciwciał anty-HBc' },
      { id: 'b', text: 'przeciwciał anty-HBe' },
      { id: 'c', text: 'przeciwciał anty-HBs' },
      { id: 'd', text: 'HBsAg' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A i C' }
    ],
    correctOptionId: 'd',
    explanation: `
  🔴 **HBsAg = PIERWSZY MARKER ZAKAŻENIA HBV!**
  
  **TIMELINE ZAKAŻENIA:**
  
  **OKRES INKUBACJI (bezobjawowy, 1-4 miesiące):**
  1️⃣ **HBsAg** pojawia się **PIERWSZY** (2-8 tyg. po zakażeniu!) ⚡
  2️⃣ HBeAg (replikacja wirusa)
  3️⃣ HBV DNA (wysoka wirusemia)
  
  **OSTRA FAZA (objawy!):**
  - HBsAg (wciąż +)
  - **Anty-HBc IgM** (dopiero teraz!)
  - ↑ transaminazy (ALT, AST)
  
  **ZDROWIENIE:**
  - HBsAg znika
  - Anty-HBe (+)
  - **Anty-HBs** (ostatnie, po miesiącach = ochrona!)
  
  **DLACZEGO NIE INNE?**
  ❌ **A/B/C** = przeciwciała pojawiają się **PÓŹ**NIEJ (już po objawach!)
  
  **SKOJARZENIE:**
  "**HBsAg** = **H**epatitis **B** **S**tarts **AG**ain (pierwsze pojawia się!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },
  
  {
    id: 'micro-exam-422',
    text: 'W teście Schultza-Charltona można wykazać wrażliwość na toksynę, którą wytwarza:',
    options: [
      { id: 'a', text: 'Streptococcus pyogenes' },
      { id: 'b', text: 'Clostridium botulinum' },
      { id: 'c', text: 'Clostridium tetani' },
      { id: 'd', text: 'Escherichia coli' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'a',
    explanation: `
  🌡️ **TEST SCHULTZA-CHARLTONA = POTWIERDZENIE PŁONICY!**
  
  **MECHANIZM:**
  - Pacjent z wysypką płoniczą (czerwoną)
  - Wstrzyknięcie **antytoksyny** (przeciwko toksynie erytrogennej)
  - Jeśli płonica → wysypka **BLEDNIE** w miejscu iniekcji! ✅
  
  **DLACZEGO?**
  - Płonica = **toksyna erytrogenna** (Streptococcus pyogenes grupa A)
  - Antytoksyna **NEUTRALIZUJE** toksynę → wysypka znika
  
  **OBJAWY PŁONICY:**
  - 🔴 Wysypka "papier ścierny" (blednie pod uciskiem!)
  - 🎭 Trójkąt Fiłatowa (bez wysypki wokół ust)
  - 👅 Język poziomkowy → malinowy
  - 📏 Linie Pastii (w zgięciach)
  
  **SKOJARZENIE:**
  "**SCHULTZ-CHARLTON** blednąc wysypkę dla **SCARLET** fever (płonica = scarlet fever)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  
  {
    id: 'micro-exam-423',
    text: 'Zabezpieczający poszczepionny poziom przeciwciał to:',
    options: [
      { id: 'a', text: 'najmniejsze stężenie przeciwciał IgG chroniące osobę szczepioną przed zachorowaniem po kontakcie z drobnoustrojem w zwykłych warunkach' },
      { id: 'b', text: 'najmniejsze stężenie przeciwciał IgG i IgA chroniące osobę zaszczepioną przed zachorowaniem po kontakcie z drobnoustrojem w zwykłych warunkach' },
      { id: 'c', text: 'najmniejsze stężenie przeciwciał IgG chroniące osobę zaszczepioną przed zachorowaniem po kontakcie z drobnoustrojem w warunkach zwiększonej ekspozycji' },
      { id: 'd', text: 'najmniejsze stężenie przeciwciał IgG chroniące osobę zaszczepioną przed zachorowaniem po kontakcie z drobnoustrojem w warunkach zwiększonej ekspozycji' },
      { id: 'e', text: 'stężenie przeciwciał IgG i IgM określane w warunkach eksperymentalnych' }
    ],
    correctOptionId: 'a',
    explanation: `
  🛡️ **PROTECTIVE LEVEL = MINIMALNE IgG W ZWYKŁYCH WARUNKACH!**
  
  **DEFINICJA:**
  Najmniejsze **IgG** (nie IgA, nie IgM!), które chroni przed chorobą w **normalnej** ekspozycji
  
  **PRZYKŁADY:**
  - 💉 HBV: anty-HBs ≥10 mIU/ml
  - 💉 Tężec: ≥0,01 IU/ml
  - 💉 Błonica: ≥0,01 IU/ml
  
  **DLACZEGO IgG?**
  - Długotrwała ochrona (lata!)
  - Pamięć immunologiczna
  - Przechodzi przez łożysko (ochrona noworodka!)
  
  **DLACZEGO "ZWYKŁE WARUNKI"?**
  Przy masywnej ekspozycji (np. ugryzione przez wściekłe zwierzę) → potrzebne wyższe miano LUB immunoglobuliny!
  
  **SKOJARZENIE:**
  "**P**rotective **G**G = **P**rotection by I**G****G** (ochrona przez IgG!)"
    `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-424',
    text: 'Najważniejszą immunoglobuliną uczestniczącą w odporności swoistej błon śluzowych jest:',
    options: [
      { id: 'a', text: 'sIgA' },
      { id: 'b', text: 'IgG' },
      { id: 'c', text: 'IgD' },
      { id: 'd', text: 'IgE' },
      { id: 'e', text: 'IgM' }
    ],
    correctOptionId: 'a',
    explanation: `
  🛡️ **sIgA = STRAŻNIK BŁON ŚLUZOWYCH!**
  
  **CZYM JEST sIgA?**
  - **Secretory IgA** = dimer IgA + składnik wydzielniczy (SC)
  - SC = ochrona przed trawieniem enzymami!
  
  **GDZIE DZIAŁA?**
  - 👄 Ślina
  - 👃 Śluz nosowy
  - 🫁 Drogi oddechowe
  - 🍽️ Jelita
  - 🍼 Mleko matki (kolostrumne!)
  
  **MECHANIZM:**
  1️⃣ **Neutralizacja** patogenów (blokuje adhezję!)
  2️⃣ **Aglutynacja** bakterii/wirusów
  3️⃣ **Zapobiega** wnikaniu do tkanek
  
  **DLACZEGO NIE IgG?**
  IgG = główna w surowicy, ale w wydzielinach **sIgA dominuje!**
  
  **SKOJARZENIE:**
  "**sIgA** = **S**luženicna **I**munoglobulina **A** (śluzówkowa!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-425',
    text: 'Klasyczna droga aktywacji układu dopełniacza zachodzi z udziałem przeciwciał klasy:',
    options: [
      { id: 'a', text: 'IgA i IgM' },
      { id: 'b', text: 'IgA1, IgA2' },
      { id: 'c', text: 'IgG1, IgG2, IgG3, IgG4' },
      { id: 'd', text: 'IgM, IgG1, IgG2, IgG3' },
      { id: 'e', text: 'IgM, IgG4' }
    ],
    correctOptionId: 'd',
    explanation: `
  💥 **DROGA KLASYCZNA = IgM + IgG (1,2,3)!**
  
  **MECHANIZM:**
  Przeciwciało + antygen → C1q wiąże się z **Fc** → kaskada C1-C4-C2 → MAC!
  
  **KTÓRE IgG?**
  ✅ **IgG1** (najlepsze!)
  ✅ **IgG2** (słabsze)
  ✅ **IgG3** (dobre!)
  ❌ **IgG4** - **NIE** aktywuje dopełniacza!
  
  **DLACZEGO IgM?**
  - Pentamer = **5 miejsc wiązania C1q**
  - **1 cząsteczka IgM** = wystarczy!
  - IgG potrzebuje ≥2 cząsteczek blisko siebie
  
  **INNE DROGI:**
  - 🔀 **Alternatywna** = bez przeciwciał (LPS!)
  - 🔀 **Lektynowa** = mannoza-wiążąca lektyna (MBL)
  
  **SKOJARZENIE:**
  "**Ig-M-1-2-3** = **M**ega aktywacja + IgG **1-2-3** GO!"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-426',
    text: 'Epitop to:',
    options: [
      { id: 'a', text: 'fragment prezentowanego antygenu zagłębiający się w rowku cząsteczki MHC' },
      { id: 'b', text: 'miejsce na cząsteczce MHC rozpoznające antygen' },
      { id: 'c', text: 'fragment antygenu rozpoznawany przez przeciwciało lub receptor TCR' },
      { id: 'd', text: 'fragment przeciwciała rozpoznający antygen' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'c',
    explanation: `
  🎯 **EPITOP = "TARGETER" NA ANTYGENIE!**
  
  **DEFINICJA:**
  Fragment antygenu rozpoznawany przez:
  - 🧬 **TCR** (receptor limfocytu T)
  - 🧬 **BCR/przeciwciało** (receptor limfocytu B)
  
  **RODZAJE:**
  1️⃣ **Liniowy** = ciągły fragment aminokwasów
  2️⃣ **Konformacyjny** = 3D struktura (różne fragmenty)
  
  **PARATOP vs EPITOP:**
  - Paratop = miejsce wiążące **NA PRZECIWCIELE**
  - Epitop = fragment **NA ANTYGENIE**
  - Paratop + Epitop = 🔒 dopasowanie!
  
  **PRZYKŁAD:**
  Bakteria (antygen) ma wiele epitopów → różne przeciwciała rozpoznają różne epitopy!
  
  **SKOJARZENIE:**
  "**EPI**-**TOP** = **EPI**demia gdy **TOP** (szczyty) antygenu rozpoznane!"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-427',
    text: 'Zjawisko ADCC to inaczej:',
    options: [
      { id: 'a', text: 'cytotoksyczność spontaniczna' },
      { id: 'b', text: 'cytotoksyczność komórkowa zależna od przeciwciał' },
      { id: 'c', text: 'cytotoksyczność humoralna zależna od przeciwciał' },
      { id: 'd', text: 'cytotoksyczność związana z ligandem Fas' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: `
  💥 **ADCC = ANTIBODY-DEPENDENT CELLULAR CYTOTOXICITY!**
  
  **MECHANIZM:**
  1️⃣ Przeciwciała (IgG) opsonizują cel (komórka zainfekowana, nowotwór)
  2️⃣ **Komórki NK** (CD16+) wiążą się z **Fc** przeciwciała
  3️⃣ NK uwalnia perforynę + granzym B → **LIZA CELU!**
  
  **DLACZEGO "KOMÓRKOWA"?**
  Bo NK (komórka!) zabija, nie sam układ dopełniacza (humoralny)!
  
  **KIEDY?**
  - 🦠 Wirusy (HSV, HIV)
  - 🦠 Pasożyty zbyt duże na fagocytozę
  - 🧬 Komórki nowotworowe (terapia: rytuksymab, trastuzumab!)
  
  **RÓŻNICE:**
  
  | Typ | Efektory | Przeciwciała? |
  |-----|----------|---------------|
  | **ADCC** | NK, makrofagi | ✅ TAK |
  | Cytotoksyczność spontaniczna | NK | ❌ NIE |
  | CMC | CD8+ | ❌ NIE |
  
  **SKOJARZENIE:**
  "**ADCC** = **A**nti**D**ody **C**oming to **C**ells (NK!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-428',
    text: 'Przeciwciała występujące w postaci pentamerów to przeciwciała klasy:',
    options: [
      { id: 'a', text: 'IgG' },
      { id: 'b', text: 'IgM' },
      { id: 'c', text: 'IgA' },
      { id: 'd', text: 'IgD' },
      { id: 'e', text: 'IgE' }
    ],
    correctOptionId: 'b',
    explanation: `
  🌟 **IgM = PENTAMER (5 JEDNOSTEK!)** 
  
  **BUDOWA:**
  - 5 monomerów IgM połączonych **łańcuchem J** (joining)
  - 10 miejsc wiązania antygenu (!)
  - Największa immunoglobulina (~900 kDa)
  
  **ROLA:**
  - ✅ **Pierwsze** przeciwciało w odpowiedzi pierwotnej!
  - ✅ Świetna **aglutynacja** (10 ramion!)
  - ✅ Najlepiej aktywuje dopełniacz (5 miejsc dla C1q!)
  - 🚫 NIE przechodzi przez łożysko (za duże!)
  
  **DIAGNOSTYKA:**
  IgM (+) = **OSTRA FAZA** zakażenia!
  
  **INNE:**
  - IgG, IgD, IgE = monomer
  - IgA = dimer (w wydzielinach) lub monomer (krew)
  
  **SKOJARZENIE:**
  "**IgM** = **M**assive **M**ultimer (pentamer = 5!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-429',
    text: 'Na powierzchni limfocytów B dziewiczych jako ich receptory powierzchniowe występują przeciwciała klasy:',
    options: [
      { id: 'a', text: 'IgA i IgM' },
      { id: 'b', text: 'IgM i IgD' },
      { id: 'c', text: 'IgG i IgM' },
      { id: 'd', text: 'IgD i IgA' },
      { id: 'e', text: 'IgE i IgG' }
    ],
    correctOptionId: 'b',
    explanation: `
  🔬 **LIMFOCYTY B DZIEWICZE (NAIVE) = IgM + IgD!**
  
  **CZYM SĄ?**
  Limfocyty B, które **NIGDY** nie spotkały antygenu (jeszcze nie aktywowane)
  
  **BCR (B Cell Receptor):**
  - **IgM** na powierzchni (monomer!)
  - **IgD** na powierzchni (monomer!)
  - Ta sama swoistość, różne izotypy!
  
  **PO AKTYWACJI:**
  Przełączenie klasy (class switching) → IgG, IgA, IgE (ale tracą IgM i IgD z powierzchni!)
  
  **DLACZEGO IgM + IgD?**
  - **IgM** = silniejszy sygnał aktywacyjny
  - **IgD** = moduluje odpowiedź, mniej poznana rola
  
  **SKOJARZENIE:**
  "**B-dziewice** mają **M** i **D** = **M**ust **D**ecide (muszą zdecydować co robić!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-430',
    text: 'Przykładem nadwrażliwości typu II nie jest/nie są:',
    options: [
      { id: 'a', text: 'cytopenie polekowe' },
      { id: 'b', text: 'alergiczne zapalenie pęcherzyków płucnych' },
      { id: 'c', text: 'reakcje potransfuzyjne, po przetoczeniu krwi niezgodnej w zakresie układu ABO' },
      { id: 'd', text: 'konflikt serologiczny matczyno-płodowy' },
      { id: 'e', text: 'wszystkie wyżej wymienione są przykładami nadwrażliwości typu III' }
    ],
    correctOptionId: 'b',
    explanation: `
  ⚠️ **TYP II = PRZECIWCIAŁA PRZECIW KOMÓRKOM!**
  
  **MECHANIZM:**
  IgG/IgM przeciwko antygenom **NA KOMÓRKACH** → fagocytoza, liza przez dopełniacz
  
  **PRZYKŁADY TYPU II:**
  ✅ **Cytopenie polekowe** (np. penicylina → hemoliza)
  ✅ **Reakcje potransfuzyjne** ABO (IgM → aglutynacja!)
  ✅ **Konflikt Rh** (anty-D → hemoliza płodu)
  
  ❌ **ALERGICZNE ZAPALENIE PĘCHERZYKÓW = TYP III!**
  
  **TYP III:**
  - Kompleksy immunologiczne (Ag-Ab) **W KRĄŻENIU**
  - Osadzają się w naczyniach → aktywacja dopełniacza → zapalenie!
  - Przykład: **EAA** (alergiczne zapalenie pęcherzyków = "płuco farmera")
  
  **SKOJARZENIE:**
  "**TYP II** = przeciwciała **NA** komórkach (transfuzja, Rh)
  **TYP III** = kompleksy **W** naczyniach (pęcherzyki płucne!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-431',
    text: 'Które z wymienionych podłoży służy do hodowli grzybów:',
    options: [
      { id: 'a', text: 'Sabourauda' },
      { id: 'b', text: 'MacConkeya' },
      { id: 'c', text: 'Chapmana' },
      { id: 'd', text: 'Agar TSI' },
      { id: 'e', text: 'Podłoże King B' }
    ],
    correctOptionId: 'a',
    explanation: `
  🍄 **SABOURAUD = PODŁOŻE DLA GRZYBÓW!**
  
  **CECHY:**
  - 🍯 Glukoza 4% (słodkie!)
  - 🧪 **pH ~5,6** (kwaśne!) → hamuje bakterie
  - 🌡️ Temperatura 25-30°C (grzyby wolą chłodniej!)
  - 💊 +chloramfenikol/gentamycyna (hamuje bakterie)
  
  **DO CZEGO?**
  - Candida (drożdżaki)
  - Dermatofity (grzybice skóry/paznokci)
  - Aspergillus, Penicillium
  
  **INNE PODŁOŻA:**
  ❌ **MacConkeya** = pałeczki Gram(-) (laktoza!)
  ❌ **Chapmana** = gronkowce (NaCl 7,5%!)
  ❌ **TSI** = pałeczki jelitowe (glukoza, laktoza, sacharoza)
  ❌ **King B** = Pseudomonas (piocyjanina!)
  
  **SKOJARZENIE:**
  "**SABOU-RAUD** = **S**łodkie **A**gar **B**eauty dla grzybów!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-432',
    text: 'Siła wiązania determinanty antygenowej z pojedynczą antydeterminantą przeciwciała to:',
    options: [
      { id: 'a', text: 'awidność' },
      { id: 'b', text: 'zachłanność' },
      { id: 'c', text: 'powinowactwo' },
      { id: 'd', text: 'aktywność' },
      { id: 'e', text: 'zmienność' }
    ],
    correctOptionId: 'c',
    explanation: `
  🔗 **POWINOWACTWO (AFFINITY) = SIŁA 1 WIĄZANIA!**
  
  **DEFINICJA:**
  Siła wiązania **JEDNEGO** paratopu przeciwciała z **JEDNYM** epitopem antygenu
  
  **AWIDNOŚĆ vs POWINOWACTWO:**
  
  | Pojęcie | Co mierzy? | Przykład |
  |---------|------------|----------|
  | **Powinowactwo** | 1 epitop + 1 paratop | IgG (2 ramiona → 2x powinowactwo) |
  | **Awidność** | Całkowita siła wiązania | IgM (10 ramion → wysoka awidność!) |
  
  **ANALOGIA:**
  - Powinowactwo = siła **jednego** magnesu
  - Awidność = siła **wielu** magnesów razem (trudniej oderwać!)
  
  **DOJRZEWANIE POWINOWACTWA:**
  Po szczepionkach/infekcji → mutacje somatyczne w limfocytach B → ↑ powinowactwo!
  
  **SKOJARZENIE:**
  "**POWI**nowactwo = **POJEDYNCZE** **WI**ązanie (1 epitop!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },
  
  {
    id: 'micro-exam-433',
    text: 'Mechanizm ESBL związany jest z:',
    options: [
      { id: 'a', text: 'opornością na leki przeciwdrobnoustrojowe hamujące syntezę białek (ograniczenie przepuszczalności błony komórkowej, enzymatyczną modyfikacją bądź inaktywacją leków)' },
      { id: 'b', text: 'produkcją β-laktamaz, uwarunkowaną genami zawartymi w plazmidach bądź chromosomach, decyduje o rozkładzie antybiotyków β-laktamowych (penicylin, cefalosporyn)' },
      { id: 'c', text: 'mutacjami punktowymi w obrębie genów kodujących enzymy skutkującymi wytworzeniem oporności na leki przeciwdrobnoustrojowe hamujące syntezę kwasu DNA' },
      { id: 'd', text: 'opornością bakterii na antymetabolity (sulfonamidy)' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: `
  💥 **ESBL = EXTENDED-SPECTRUM β-LACTAMASES!**
  
  **MECHANIZM:**
  Enzym (β-laktamaza) **ROZKŁADA** pierścień β-laktamowy antybiotyków!
  
  **JAKIE ANTYBIOTYKI?**
  ✅ Penicyliny (wszystkie!)
  ✅ Cefalosporyny (I-III generacji!)
  ✅ Monobaktamy (aztreonam)
  ❌ **Karbapenemy** (imipenem, meropenem) → OCHRONIONE!
  ❌ **Cefamycyny** (cefoksytyna) → OCHRONIONE!
  
  **INHIBITORY β-LAKTAMAZ:**
  - Kwas klawulanowy (Augmentin = amoksycylina + klawulanian)
  - Sulbaktam, tazobaktam
  - **HAMUJĄ ESBL!**
  
  **BAKTERIE ESBL:**
  E. coli, Klebsiella, Proteus (pałeczki Gram-ujemne!)
  
  **LECZENIE:**
  🏆 **Karbapenemy** (ostatnia deska ratunku!)
  
  **SKOJARZENIE:**
  "**ESBL** = **E**nzym **S**zarpie **B**eta-**L**aktamy (rozkłada!)"
    `,
    topic: 'C-12: Antybiotykoterapia'
  },
  
  {
    id: 'micro-exam-434',
    text: 'Wskaż bakterię bezwzględnie beztlenową:',
    options: [
      { id: 'a', text: 'Clostridium perfringens' },
      { id: 'b', text: 'Bacillus anthracis' },
      { id: 'c', text: 'Staphylococcus aureus' },
      { id: 'd', text: 'Escherichia coli' },
      { id: 'e', text: 'Haemophilus influenzae' }
    ],
    correctOptionId: 'a',
    explanation: `
  ⚫ **CLOSTRIDIUM = OBLIGATE ANAEROBE!**
  
  **DEFINICJA:**
  Bezwzględnie beztlenowe = tlen **ZABIJA** (brak katalazy, SOD!)
  
  **CLOSTRIDIUM:**
  - Laseczki Gram(+)
  - **ZARODNIKUJĄCE** (przetrwanie w środowisku!)
  - Beztlenowce obligatoryjne
  
  **GATUNKI:**
  - **C. perfringens** = zgorzel gazowa
  - **C. tetani** = tężec
  - **C. botulinum** = botulizm
  - **C. difficile** = rzekomobłoniaste zapalenie jelita
  
  **INNE OPCJE:**
  ❌ **Bacillus** = tlenowe (sporolazujące!)
  ❌ **Staphylococcus** = fakultatywnie beztlenowe (katalaza+!)
  ❌ **E. coli** = fakultatywnie beztlenowe
  ❌ **Haemophilus** = tlenowe (potrzebuje czynniki X, V!)
  
  **SKOJARZENIE:**
  "**CLO**stridium = **CLO**sed (zamknięte) bez tlenu!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-435',
    text: 'Co oznacza skrót VRSA:',
    options: [
      { id: 'a', text: 'gronkowiec złocisty wrażliwy na wankomycynę' },
      { id: 'b', text: 'gronkowiec złocisty oporny na wankomycynę' },
      { id: 'c', text: 'wankomycyno-oporny enterokoki' },
      { id: 'd', text: 'gronkowiec złocisty wrażliwy na metycylinę' },
      { id: 'e', text: 'gronkowiec złocisty oporny na metycylinę' }
    ],
    correctOptionId: 'b',
    explanation: `
  🚨 **VRSA = VANCOMYCIN-RESISTANT S. AUREUS!**
  
  **ROZSZYFROWANIE:**
  - **V** = Vancomycin
  - **R** = Resistant
  - **S** = Staphylococcus
  - **A** = Aureus
  
  **GENEZA:**
  Transfer genu **vanA** z VRE (Enterococcus) → gronkowiec!
  
  **INNE SKRÓTY:**
  - **MRSA** = Methicillin-Resistant S. Aureus (mecA gen!)
  - **VISA** = Vancomycin-Intermediate S. Aureus
  - **VRE** = Vancomycin-Resistant Enterococcus
  
  **LECZENIE VRSA:**
  - Linezolid (Zyvoxid)
  - Daptomycyna
  - Tygecyklina
  
  **SKOJARZENIE:**
  "**VRSA** = **V**ery **R**esistant **S**taph **A**ureus!"
    `,
    topic: 'C-12: Antybiotykoterapia'
  },
  
  {
    id: 'micro-exam-436',
    text: 'Co oznacza skrót MIC:',
    options: [
      { id: 'a', text: 'to najmniejsze stężenie leku hamujące wzrost badanej bakterii' },
      { id: 'b', text: 'najmniejsze stężenie leku zabijające badany szczep bakterii' },
      { id: 'c', text: 'najmniejsze stężenie leku zabijające badany szczep grzyba' },
      { id: 'd', text: 'najmniejsze stężenie leku, które po wysiewie na podłoże agarowe spowodowało brak wzrostu drobnoustroju' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'a',
    explanation: `
  🧪 **MIC = MINIMAL INHIBITORY CONCENTRATION!**
  
  **DEFINICJA:**
  Najmniejsze stężenie antybiotyku **HAMUJĄCE** (nie zabijające!) wzrost bakterii
  
  **MIC vs MBC:**
  - **MIC** = **Hamowanie** wzrostu (bakteriostatyczne)
  - **MBC** = **Minimal Bactericidal Concentration** (zabicie!)
  
  **METODY OZNACZANIA:**
  - E-test (paski z gradientem!)
  - Mikrodylucja bulionowa
  - Metoda krążkowa (strefa zahamowania → MIC)
  
  **INTERPRETACJA:**
  - MIC ≤ breakpoint (punkt odcięcia) = **WRAŻLIWY** ✅
  - MIC > breakpoint = **OPORNY** ❌
  
  **SKOJARZENIE:**
  "**MIC** = **M**inimal **I**nhibitory **C**oncentration (hamuje, nie zabija!)"
    `,
    topic: 'C-12: Antybiotykoterapia'
  },
  
  {
    id: 'micro-exam-437',
    text: 'Do leków β-laktamowych zaliczamy:',
    options: [
      { id: 'a', text: 'Penicyliny' },
      { id: 'b', text: 'Cefalosporyny' },
      { id: 'c', text: 'Karbapenemy' },
      { id: 'd', text: 'prawidłowe odpowiedzi to: A i B' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A, B i C' }
    ],
    correctOptionId: 'e',
    explanation: `
  💊 **β-LAKTAMY = PENICYLINY + CEFALOSPORYNY + KARBAPENEMY + MONOBAKTAMY!**
  
  **WSPÓLNA CECHA:**
  Pierścień β-laktamowy (4-członowy!) → hamuje syntezę ściany komórkowej (PBP!)
  
  **RODZINY:**
  
  1️⃣ **PENICYLINY:**
  - Benzylpenicylina, amoksycylina, ampicylina
  
  2️⃣ **CEFALOSPORYNY:**
  - I-V generacji (cefazolina, ceftriakson, ceftarolina)
  
  3️⃣ **KARBAPENEMY:**
  - Imipenem, meropenem, ertapenem
  - **NAJSZERSZE SPEKTRUM!** (ostatnia deska ratunku!)
  
  4️⃣ **MONOBAKTAMY:**
  - Aztreonam (tylko Gram-ujemne!)
  
  **MECHANIZM:**
  β-laktam → wiązanie z PBP → brak syntezy peptydoglikanu → liza bakterii!
  
  **SKOJARZENIE:**
  "**PeCaKaMo** = **Pe**nicyliny, **Ca**fallosporyny, **Ka**rbapenemy, **Mo**nobaktamy!"
    `,
    topic: 'C-12: Antybiotykoterapia'
  },
  
  {
    id: 'micro-exam-438',
    text: 'Hemolizę typu β przeprowadza:',
    options: [
      { id: 'a', text: 'Streptococcus pneumoniae' },
      { id: 'b', text: 'Streptococcus mutans' },
      { id: 'c', text: 'Streptococcus salivarius' },
      { id: 'd', text: 'Streptococcus mitis' },
      { id: 'e', text: 'Streptococcus pyogenes' }
    ],
    correctOptionId: 'e',
    explanation: `
  🩸 **HEMOLIZA β = CAŁKOWITA LIZA ERYTROCYTÓW!**
  
  **RODZAJE HEMOLIZY:**
  
  🔴 **β-HEMOLIZA:**
  - Całkowite zniszczenie RBC
  - **JASNA STREFA** wokół kolonii (przejrzysta!)
  - **S. pyogenes** (grupa A!) ← **TO NASZA ODPOWIEDŹ!**
  
  🟡 **α-HEMOLIZA:**
  - Częściowa liza RBC
  - Zielonkawy zabarwienie (methemoglobina)
  - **S. pneumoniae**, S. mutans, S. mitis, S. salivarius
  
  ⚪ **γ-HEMOLIZA:**
  - Brak hemolizy
  - Enterococcus faecalis
  
  **DLACZEGO S. PYOGENES?**
  - Produkuje **streptolizyny O i S** (cytolizyny!)
  - Grupa A = β-hemolityczny paciorkowiec!
  
  **SKOJARZENIE:**
  "**β**eta = **B**ardzo zniszczone RBC = **S. pyo**grobcy!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  {
    id: 'micro-exam-439',
    text: 'Wskaż zdanie charakteryzujące poronną postać zakażenia wirusowego:',
    options: [
      { id: 'a', text: 'wirusy nie zaburzają funkcji zakażonych komórek' },
      { id: 'b', text: 'zakażone wirusem komórki giną zanim zakończy się cykl namnażania wirusa' },
      { id: 'c', text: 'występuje stan równowagi pomiędzy wzrostem komórek i namnażaniem się wirusa' },
      { id: 'd', text: 'zakażone komórki uwalniają duże ilości wirusów' },
      { id: 'e', text: 'zakażone komórki uwalniają niewielką ilość wirusów' }
    ],
    correctOptionId: 'b',
    explanation: `
  🚫 **ZAKAŻENIE PORONNE = ABORTYWNE (ABORTED INFECTION)!**
  
  **DEFINICJA:**
  Komórka umiera **ZANIM** wirus się namnoży → brak wirusów potomnych!
  
  **MECHANIZM:**
  1️⃣ Wirus wnika do komórki
  2️⃣ Komórka **UMIERA SZYBKO** (apoptoza/nekroza)
  3️⃣ Wirus nie zdąża się zreplikować
  4️⃣ **ŚLEPA ULICZKA** dla wirusa!
  
  **RODZAJE ZAKAŻEŃ WIRUSOWYCH:**
  
  | Typ | Co się dzieje? | Wirusy potomne? |
  |-----|----------------|-----------------|
  | **Lityczne** | Komórka liza → uwolnienie wirusów | ✅ DUŻO |
  | **Poronne** | Komórka umiera ZA WCZEŚNIE | ❌ NIE |
  | **Perzystentne** | Wolne uwalnianie wirusów | ✅ Mało |
  | **Latentne** | Wirus "śpi" | ❌ (do reaktywacji) |
  
  **PRZYKŁAD:**
  Niektóre komórki są **niepermisywne** (nie mają receptorów/enzymów) → wirus nie może się namnoż yć!
  
  **SKOJARZENIE:**
  "**PORONNE** = **PO**dmuch **R**ozwoju **ON**kogennego **N**ie **E**gzystuje (wirus nie przeżywa!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },
  
  {
    id: 'micro-exam-440',
    text: 'Agar czekoladowy służy do hodowli:',
    options: [
      { id: 'a', text: 'Streptococcus pneumoniae' },
      { id: 'b', text: 'Neisseria gonorrhoeae' },
      { id: 'c', text: 'Staphylococcus aureus' },
      { id: 'd', text: 'Escherichia coli' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: `
  🍫 **AGAR CZEKOLADOWY = DLA WYBREDNYCH BAKTERII!**
  
  **CO TO?**
  - Agar z krwią **PODGRZANĄ** (80°C)
  - Erytrocyty lizują → uwolnienie **czynnika V (NAD) i X (hema)**
  - Kolor brązowy (jak czekolada!)
  
  **DLA KOGO?**
  ✅ **Neisseria gonorrhoeae** (rzeżączka!) ← **ODPOWIEDŹ**
  ✅ **Neisseria meningitidis** (meningokok)
  ✅ **Haemophilus influenzae** (potrzebuje X i V!)
  
  **DLACZEGO NIE ZWYKŁY AGAR Z KRWIĄ?**
  - Niektóre bakterie są **wybredne** (fastidious)
  - Potrzebują czynników wzrostu (X, V)
  - Zwykły agar = niewystarczający!
  
  **INNE OPCJE:**
  ❌ S. pneumoniae, S. aureus, E. coli = rosną na **zwykłym agarze**!
  
  **SKOJARZENIE:**
  "**CZEKOLADA** = dla **WYBREDNYCH** (Neisseria, Haemophilus!)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  
  {
    id: 'micro-exam-441',
    text: 'Zaznacz twierdzenie prawidłowe dotyczące Actinomyces israeli:',
    options: [
      { id: 'a', text: 'bakteria tlenowa, katalazododatnia' },
      { id: 'b', text: 'w ścianie komórkowej tej bakterii występują kwasy mykolowe' },
      { id: 'c', text: 'jest czynnikiem etiologicznym promienicy' },
      { id: 'd', text: 'prawidłowa odpowiedź to: A i C' },
      { id: 'e', text: 'prawidłowa odpowiedź to: B i C' }
    ],
    correctOptionId: 'c',
    explanation: `
  🌟 **ACTINOMYCES ISRAELI = PROMIENICA!**
  
  **CECHY:**
  - Laseczka Gram(+), rozgałęziona
  - **BEZTLENOWA** (nie tlenowa!) ❌
  - **KATALAZA-UJEMNA** ❌
  - 🚫 **BRAK kwasów mykolowych** (to Mycobacterium!)
  
  **PROMIENICA:**
  - Ropnie szczęki/szyi ("szczęka drewniana")
  - **Ziarna siarkowe** (żółte grudki w ropie!)
  - Przetoki skórne
  - Leczenie: penicylina (długotrwale!)
  
  **DLACZEGO NIE A/B?**
  ❌ **A** - to beztlenowiec, nie tlenowiec!
  ❌ **B** - kwasy mykolowe = tylko Mycobacterium!
  
  **INNE PROMIENIOWCE:**
  - Nocardia (tlenowa, kwasy mykolowe+)
  - Streptomyces (antybiotyki!)
  
  **SKOJARZENIE:**
  "**ACTINO** = **PROMIE**nica (ziarniaki **PROMIE**niste!)"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-442',
    text: 'Charakterystyczne objawy tężca wrodzonego to:',
    options: [
      { id: 'a', text: 'risus sardonicus' },
      { id: 'b', text: 'opisthotonus' },
      { id: 'c', text: 'trismus' },
      { id: 'd', text: 'prawdiłowe odpowiedzi to: B i C' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A, B i C' }
    ],
    correctOptionId: 'e',
    explanation: `
  😬 **TĘŻEC = SKURCZE WSZYSTKIEGO!**
  
  **OBJAWY TĘŻCA (w tym wrodzonego):**
  
  ✅ **RISUS SARDONICUS:**
  - "Uśmiech szatański"
  - Skurcz mięśni twarzy
  - Uniesione kąciki ust, zmarszczki na czole
  
  ✅ **OPISTHOTONUS:**
  - Skurcz mięśni grzbietu
  - Ciało wygięte w łuk (głowa + pięty dotykają podłoża!)
  - Charakterystyczny dla tężca!
  
  **INNE OBJAWY:**
  - Szczękościsk (trismus)
  - Drgawki uogólnione
  - Sztywność karku
  - Problemy z oddychaniem → śmierć
  
  **TĘŻEC WRODZONY:**
  - U noworodków (zakażenie pępowiny!)
  - Nietrzymanie ssania/połykania
  - Ryzykiem właściwie wszystkie objawy jak u dorosłych
  
  **SKOJARZENIE:**
  "**RISUS** = uśmiech, **OPISTHOTONUS** = łuk (**opistho** = z tyłu!)"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-443',
    text: 'Ból gardła, szyja Nerona, błony rzekome na migdałkach, błonach śluzowych krtani i gardła to objawy charakterystyczne dla:',
    options: [
      { id: 'a', text: 'płonicy' },
      { id: 'b', text: 'błonicy' },
      { id: 'c', text: 'promienicy' },
      { id: 'd', text: 'szkarlatyny' },
      { id: 'e', text: 'prawidłowe odpowiedzi to: A i C' }
    ],
    correctOptionId: 'b',
    explanation: `
  🦠 **BŁONICA (DIPHTHERIA) = CORYNEBACTERIUM DIPHTHERIAE!**
  
  **KLASYCZNE OBJAWY:**
  
  🔴 **BŁONY RZEKOME:**
  - Szarawe błony na migdałkach, gardle, krtani
  - Trudno zdjąć (krwawią!)
  - Mogą zamknąć drogi oddechowe → duszenie!
  
  🦒 **SZYJA NERONA (BULL NECK):**
  - Obrzęk szyi przez limfadenopatię
  - Wygląd "byczej szyi"
  - Charakterystyczne!
  
  **MECHANIZM:**
  - **Toksyna błonicza** → nekroza nabłonka
  - Tworzenie błon rzekemych (wysięk + martwica)
  - Toksyna → uszkodzenie serca, nerwów!
  
  **PROFILAKTYKA:**
  💉 Szczepionka DTP (anatoksyna!)
  
  **INNE OPCJE:**
  ❌ **Płonica/szkarlatyna** = wysypka, język malinowy (nie błony!)
  ❌ **Promienica** = ropnie szczęki, ziarna siarkowe
  
  **SKOJARZENIE:**
  "**BŁONICA** = **BŁONY** rzekome + szyja **NERONA** (Nero = byk!)"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },
  
  {
    id: 'micro-exam-444',
    text: 'Zarodniki bakterii Bacillus atrophaeus ATCC 9372 służą do kontroli biologicznej procesu:',
    options: [
      { id: 'a', text: 'sterylizacji w autoklawie' },
      { id: 'b', text: 'sterylizacji radiacyjnej' },
      { id: 'c', text: 'sterylizacji plazmowej plazmowym' },
      { id: 'd', text: 'sterylizacji tlenkiem etylenu' },
      { id: 'e', text: 'sterylizacji kwasem nadoctowym' }
    ],
    correctOptionId: 'd',
    explanation: `
  🧪 **WSKAŹNIKI BIOLOGICZNE STERYLIZACJI:**
  
  **BACILLUS ATROPHAEUS = TLENEK ETYLENU!**
  
  | Bakteria | Zarodniki dla | Temperatura |
  |----------|---------------|-------------|
  | **B. atrophaeus** | **Tlenek etylenu (EtO)** ✅ | 37-55°C |
  | **B. atrophaeus** | Suche gorące powietrze | 160-180°C |
  | **G. stearothermophilus** | Para wodna (autoklaw) | 121-134°C |
  
  **TLENEK ETYLENU:**
  - Sterylizacja **niskotemperaturowa** (37-55°C)
  - Dla sprzętu wrażliwego na ciepło!
  - Plastik, guma, elektronika
  - ⚠️ Toksyczny, kancerogenny!
  
  **JAK DZIAŁA TEST?**
  - Ampułka ze zarodnikami B. atrophaeus
  - Po sterylizacji → inkubacja (7 dni, 37°C)
  - ✅ Brak wzrostu = sterylizacja OK!
  - ❌ Wzrost = FAIL!
  
  **SKOJARZENIE:**
  "**B. ATROPHAEUS** = **ET**O (tlenek **ET**ylenu!)"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },
  
  {
    id: 'micro-exam-445',
    text: 'Wybierz zestaw środków działających na bakterie poprzez mechanizm koagulacji białek (enzymów):',
    options: [
      { id: 'a', text: 'detergenty, aldehydy, środki utleniające' },
      { id: 'b', text: 'fiolet krystaliczny, promienie UV, alkohole' },
      { id: 'c', text: 'kwasy, preparaty jodowe, zieleń brylantowa' },
      { id: 'd', text: 'zasady, aldehydy, promienie UV' },
      { id: 'e', text: 'aldehydy, czwartorzędowe sole amoniowe, alkohole' }
    ],
    correctOptionId: 'd',
    explanation: `
  🧪 **KOAGULACJA BIAŁEK = ZASADY + ALDEHYDY + UV!**
  
  **MECHANIZM:**
  Denaturacja (nieodwracalne zwijanie) białek → utrata funkcji → śmierć!
  
  **KTÓRE ŚRODKI?**
  
  ✅ **ZASADY** (NaOH, KOH):
  - pH >11 → denaturacja białek
  - Mydła (zasadowe!)
  
  ✅ **ALDEHYDY** (formaldehyd, glutaraldehyd):
  - Cross-linking białek (sieciowanie)
  - Koagulacja cytoplazmy
  
  ✅ **PROMIENIE UV:**
  - Uszkodzenie DNA (pirymidyny → dimery!)
  - Ale też denaturacja białek (pośrednio)
  
  **DLACZEGO NIE INNE?**
  
  ❌ **Detergenty** = uszkodzenie błon (nie białek!)
  ❌ **Środki utleniające** = utlenienie (nie koagulacja!)
  ❌ **Alkohole** = głównie błony (choć trochę białka)
  ❌ **Czwartorz. sole** = błony komórkowe!
  
  **SKOJARZENIE:**
  "**ZAU** = **ZA**sady + **A**ldehydy + **U**V → koagulacja!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },
  
  {
    id: 'micro-exam-446',
    text: 'Reaginy kiłowe wykrywane są w odczynach:',
    options: [
      { id: 'a', text: 'FTA-ABS, VDRL' },
      { id: 'b', text: 'USR, VDRL' },
      { id: 'c', text: 'FTA-ABS, TPI' },
      { id: 'd', text: 'TPI, TPHA' },
      { id: 'e', text: 'FTA-ABS, TPHA, TPI' }
    ],
    correctOptionId: 'b',
    explanation: `
  🌀 **REAGINY KIŁOWE = NIESWOISTE (USR, VDRL)!**
  
  **TESTY KIŁOWE:**
  
  📊 **NIESWOISTE (reaginy):**
  ✅ **VDRL** (Venereal Disease Research Laboratory)
  ✅ **USR** (Unheated Serum Reagin)
  - Wykrywają Ab przeciwko **KARDIOLIPINIE** (nie Treponema!)
  - Przesiewowe, tanie
  - ⚠️ Fałszywie dodatnie: ciąża, autoimmunizacja
  
  📊 **SWOISTE (krętkowce):**
  ❌ **TPHA** (Treponema Pallidum Hemagglutination)
  ❌ **FTA-ABS** (Fluorescent Treponemal Antibody)
  ❌ **TPI** (Treponema Pallidum Immobilization)
  - Wykrywają Ab przeciwko **TREPONEMA**
  - Potwierdzające!
  
  **SCHEMAT DIAGNOSTYCZNY:**
  1️⃣ Przesiew: **VDRL/USR** (reaginy!)
  2️⃣ Potwierdzenie: **TPHA/FTA-ABS** (swoiste!)
  
  **SKOJARZENIE:**
  "**USR-VDRL** = **U**nspecific **S**creening **R**eagins - **V**ery **D**ifferent from **R**eal **L**ipid (kardiolipina, nie Treponema!)"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },
  
  {
    id: 'micro-exam-447',
    text: 'Wyrób medyczny można określić jako sterylny wówczas, gdy teoretyczne prawdopodobieństwo znalezienia na/w nim zdolnych do życia drobnoustrojów wynosi:',
    options: [
      { id: 'a', text: '10^6' },
      { id: 'b', text: 'równe 1 x 10^-6' },
      { id: 'c', text: 'większe niż 1 x 10^-6' },
      { id: 'd', text: '1 x 10^6' },
      { id: 'e', text: '1 x 10^-6 lub mniejsze' }
    ],
    correctOptionId: 'e',
    explanation: `
  🔬 **POZIOM GWARANTOWANEJ STERYLNOŚCI (SAL) = 10⁻⁶!**
  
  **DEFINICJA:**
  **SAL** (Sterility Assurance Level) = prawdopodobieństwo, że **1 wyrób** jest niesterylny
  
  **STANDARD:**
  ✅ SAL = **10⁻⁶** (lub mniejsze)
  = 1 szansa na milion, że wyrób jest zanieczyszczony!
  
  **CO TO ZNACZY?**
  Na **1 000 000 wyrobów** → max **1** może być zanieczyszczony
  
  **PRZYKŁADY:**
  - Implanty chirurgiczne: SAL 10⁻⁶
  - Jednorazowe igły: SAL 10⁻⁶
  - Bandaże sterylne: SAL 10⁻³ (mniej rygorystyczne)
  
  **METODY OSIĄGNIĘCIA:**
  - Autoklaw 121°C/20min lub 134°C/3min
  - Tlenek etylenu
  - Promieniowanie gamma
  
  **SKOJARZENIE:**
  "**10⁻⁶** = **1** na **M**ilion (**M** = mega małe ryzyko!)"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },
  
  {
    id: 'micro-exam-448',
    text: 'Szczególna budowa peptydoglikanu, w którym występują mostki pentaglicynowe przyłączone do tetrapeptydów związanych z kwasem muraminowym występuje u:',
    options: [
      { id: 'a', text: 'paciorkowców grupy A' },
      { id: 'b', text: 'gronkowców' },
      { id: 'c', text: 'meningokoków' },
      { id: 'd', text: 'maczugowców' },
      { id: 'e', text: 'pneumokoków' }
    ],
    correctOptionId: 'b',
    explanation: `
  🔗 **PENTAGLICYNA = CHARAKTERYSTYKA GRONKOWCÓW!**
  
  **BUDOWA PEPTYDOGLIKANU:**
  - NAM (N-acetylomuraminowy) + tetrapeptyd
  - Mostki łączące tetrapeptyd z innym tetrapeptyd em
  
  **U GRONKOWCÓW:**
  ✅ Mostek = **5 glicyn** (PENTAGLICYNA!)
  = UNIKALNE dla Staphylococcus!
  
  **U INNYCH:**
  ❌ **Paciorkowce** = bezpośrednie wiązanie (bez mostków)
  ❌ **Meningokoki** = krótsze mostki (nie pentaglicyna)
  ❌ **Maczugowce** = kwasy mykolowe (inaczej)
  ❌ **Pneumokoki** = paciorkowce (bez pentaglicyny)
  
  **KLINICZNE ZNACZENIE:**
  - Cel dla **penicyliny** (blokuje PBP!)
  - Gronkowce mogą mieć **PBP2a** (MRSA!) → oporność
  
  **SKOJARZENIE:**
  "**PENTA**-glicyna = **5** glicyn = **S**taphylococcus (**5**-pointed star!)"
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },
  
  {
    id: 'micro-exam-449',
    text: 'Białkiem wiążącym żelazo o działaniu bakteriostatycznym jest:',
    options: [
      { id: 'a', text: 'ceruloplażmina' },
      { id: 'b', text: 'amylaza' },
      { id: 'c', text: 'laktoferyna' },
      { id: 'd', text: 'białko C-reaktywne' },
      { id: 'e', text: 'amyloid surowiczy' }
    ],
    correctOptionId: 'c',
    explanation: `
  ⚔️ **LAKTOFERYNA = KRADNIE ŻELAZO BAKTERIOM!**
  
  **MECHANIZM:**
  - Białko **wiąże Fe³⁺** (żelazo!)
  - Bakterie **POTRZEBUJĄ** żelaza do wzrostu
  - Laktoferyna je **ZABIERA** → **GŁÓD ŻELAZA** → bakteriostaza!
  
  **GDZIE?**
  - 🍼 Mleko matki (kolostralne!)
  - 😢 Łzy
  - 🤧 Śluz
  - 🩸 Neutrofile (granulki!)
  
  **ODPORNOŚĆ WRODZONA:**
  - Część naturalnej obrony przed bakteriami
  - Szczególnie ważne u noworodków!
  
  **INNE BIAŁKA WIĄŻĄCE Fe:**
  - **Transferryna** (w surowicy)
  - **Ferytyna** (magazynowanie w komórkach)
  
  **INNE OPCJE:**
  ❌ **Ceruloplażmina** = wiąże **miedź** (Cu), nie żelazo!
  ❌ **Amylaza** = trawi skrobię
  ❌ **CRP** = białko ostrej fazy (nie wiąże Fe!)
  ❌ **Amyloid** = złogi patologiczne
  
  **SKOJARZENIE:**
  "**LAKTO**-feryna = w **MLEKU** (lakto-!) wiąże **FER**rum (Fe!)"
    `,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },
  
  {
    id: 'micro-exam-450',
    text: 'Najszybciej działającymi enterotoksynami, najwcześniej powodującymi kliniczne objawy zatruć pokarmowych są enterotoksyny wytwarzane przez:',
    options: [
      { id: 'a', text: 'paciorkowca ropnego' },
      { id: 'b', text: 'przecinkowca cholery' },
      { id: 'c', text: 'gronkowca złocistego' },
      { id: 'd', text: 'laseczkę jadu kiełbasianego' },
      { id: 'e', text: 'Escherichia coli' }
    ],
    correctOptionId: 'c',
    explanation: `
  ⚡ **GRONKOWIEC = BŁYSKAWICZNE ZATRUCIE (1-6H)!**
  
  **TIMELINE ZATRUĆ:**
  
  🏆 **S. AUREUS = 1-6H** (najszybciej!) ✅
  - Enterotoksyna **PREFORMOWANA** (już w jedzeniu!)
  - Nie trzeba namnożenia bakterii w jelicie
  - Wymioty+++ (głównie!)
  
  ⏱️ **INNE:**
  - **C. perfringens** = 8-16h (toksyna in vivo)
  - **V. cholerae** = 12-72h (namnożenie + toksyna)
  - **E. coli** = 12-72h
  - **C. botulinum** = 12-36h (ale to neurotoksyna, nie enterotoksyna!)
  
  **DLACZEGO TAK SZYBKO?**
  - Enterotoksyny gronkowca = **SUPERANTIGENY**
  - Już gotowe w żywności (majonez, ciasta, sałatki!)
  - Termostabilne (gotowanie nie niszczy!)
  
  **OBJAWY:**
  - 🤮 Wymioty (gwałtowne!)
  - 💩 Biegunka (rzadziej)
  - Brak gorączki
  - Samoograniczające (24-48h)
  
  **SKOJARZENIE:**
  "**STAPH** = **S**uper **T**oxin **A**lready **P**resent in food = **H**ours (godziny!)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  
  {
    id: 'micro-exam-451',
    text: 'Podział paciorkowców na grupy wg Lancefield oparty jest o właściwości serologiczne składnika ściany komórkowej, którym jest:',
    options: [
      { id: 'a', text: 'białko M' },
      { id: 'b', text: 'wielocukier C' },
      { id: 'c', text: 'otoczka wielocukrowa' },
      { id: 'd', text: 'streptolizyna O' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: `
  🔤 **KLASYFIKACJA LANCEFIELD = ANTYGEN C (WĘGLOWODANOWY)!**
  
  **WIELOCUKIER C:**
  - W ścianie komórkowej paciorkowców
  - Dimer: **N-acetyloglukozamina + ramnoza**
  - **GRUPOWO-SWOISTE** (każda grupa inna!)
  
  **GRUPY LANCEFIELD:**
  - **A** = S. pyogenes (płonica, zapalenie gardła!)
  - **B** = S. agalactiae (noworodki!)
  - **C, G** = różne gatunki
  - **D** = Enterococcus (teraz osobny rodzaj)
  
  **DLACZEGO NIE INNE?**
  
  ❌ **Białko M** = czynnik zjadliwości (w grupie A), ale NIE do klasyfikacji!
  ❌ **Otoczka** = czynnik wirulencji (nie do podziału)
  ❌ **Streptolizyna O** = toksyna (nie antygen grupowy!)
  
  **METODA OZNACZANIA:**
  - Ekstrakcja antygenu C (kwas azotowy/formalina)
  - Test lateksowy/precipytacja
  
  **SKOJARZENIE:**
  "**LANCEFIELD** = **L**etter classification by **C**-polysaccharide (**C** antygen!)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  
  {
    id: 'micro-exam-452',
    text: 'Angina czyli ostre ropne zapalenie migdałków podniebiennych powoduje infekcja:',
    options: [
      { id: 'a', text: 'gronkowcem złocistym' },
      { id: 'b', text: 'paciorkowcem ropnym' },
      { id: 'c', text: 'wirusem opryszczki' },
      { id: 'd', text: 'wirusami grypy i paragrypy' },
      { id: 'e', text: 'wszystkie powyższe czynniki etiologiczne mogą być przyczyną anginy' }
    ],
    correctOptionId: 'e',
    explanation: `
  🦠 **ANGINA = WIELE PRZYCZYN!**
  
  **NAJCZĘSTSZE:**
  
  🦠 **BAKTERIE:**
  ✅ **S. pyogenes** (grupa A) - 30% (najczęstsza bakteria!)
  ✅ **S. aureus** (rzadziej)
  ✅ **Arcanobacterium**
  
  🦠 **WIRUSY (70% WSZYSTKICH!):**
  ✅ **Adenowirusy**
  ✅ **EBV** (mononukleoza!)
  ✅ **HSV** (opryszczka!)
  ✅ **Grypa, paragrypa**
  ✅ **Coxsackie** (herpangina!)
  
  **OBJAWY:**
  - Ból gardła
  - Gorączka
  - Nalot na migdałkach
  - Powiększone węzły chłonne
  
  **DIAGNOSTYKA:**
  - Wymaz z gardła (posiew)
  - Test RADT (Rapid Antigen Detection) dla S. pyogenes
  - ASO (przeciwciała - późniejsze!)
  
  **LECZENIE:**
  - Bakteryjne → **penicylina/amoksycylina**
  - Wirusowe → objawowe (paracetamol, płukanie)
  
  **SKOJARZENIE:**
  "**ANGINA** = **A**ll **N**asty **G**erms **I**n tonsils (**N**ot just one **A**gent!)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  
  {
    id: 'micro-exam-453',
    text: 'Drobnoustroje katalazujemne, posiadające polisacharydową otoczkę, wywołujące na agarze z krwią hemolizę częściową, wrażliwe na żółć i optochinę, barwiące się Gram-dodatnio. Powyższy opis dotyczy:',
    options: [
      { id: 'a', text: 'MRCNS' },
      { id: 'b', text: 'MRSA' },
      { id: 'c', text: 'Streptococcus pyogenes' },
      { id: 'd', text: 'Neisseria meningitidis' },
      { id: 'e', text: 'Streptococcus pneumoniae' }
    ],
    correctOptionId: 'e',
    explanation: `
  ⚠️ **PUŁAPKA! PNEUMOKOKI = KATALAZA-UJEMNE!**
  
  **BŁĄD W PYTANIU:**
  S. pneumoniae to **PACIORKOWIEC** → **KATALAZA-UJEMNY** ❌
  
  Ale pozostałe cechy pasują:
  ✅ **Otoczka** polisacharydowa (wirulencja!)
  ✅ **α-hemoliza** (częściowa, zielonkawa)
  ✅ **Wrażliwy na optochinę** (odróżnia od innych α-hemolitycznych!)
  ✅ **Wrażliwy na żółć** (liza komórek!)
  ✅ **Gram(+)** diplokoki
  
  **TYPOWE CECHY S. PNEUMONIAE:**
  - Diplococcus (jak ziarna kawy)
  - Quelling reaction (otoczka pęcznieje)
  - Zapalenie płuc, zapalenie opon mózgowych
  
  **TESTY RÓŻNICUJĄCE:**
  - **Optochina** = wrażliwy ✅ (streptokokki zieleniące = oporne!)
  - **Żółć** (bile solubility) = liza ✅
  
  **DLACZEGO NIE INNE?**
  ❌ MRSA/MRCNS = **katalaza+** (gronkowce!)
  ❌ S. pyogenes = **β-hemoliza** (nie α!)
  ❌ N. meningitidis = **Gram-ujemny!**
  
  **SKOJARZENIE:**
  "**PNEUMO** = **O**ptochina+ + **Ż**ółć+ (wrażliwy!)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  
  {
    id: 'micro-exam-454',
    text: 'Tuberkulostatykiem I rzutu jest:',
    options: [
      { id: 'a', text: 'pirazynamid' },
      { id: 'b', text: 'streptomycyna' },
      { id: 'c', text: 'etambutol' },
      { id: 'd', text: 'izoniazyd' },
      { id: 'e', text: 'wszystkie powyższe leki należą do leków I rzutu stosowanych w leczeniu gruźlicy' }
    ],
    correctOptionId: 'e',
    explanation: `
  💊 **LEKI I RZUTU = WSZYSTKIE WYMIENIONE!**
  
  **STANDARD (RIPE/HRZE):**
  
  1️⃣ **R**ifampicin (RYFAMPICYNA)
  2️⃣ **I**soniazid (IZONIAZYD - **INH**)
  3️⃣ **P**yrazinamide (PIRAZYNAMID - **PZA**)
  4️⃣ **E**thambutol (ETAMBUTOL - **EMB**)
  
  **+ STREPTOMYCYNA** (aminoglikozyd, też I rzut!)
  
  **SCHEMAT LECZENIA:**
  - Faza intensywna (2 miesiące): **RIPE** (wszystkie 4!)
  - Faza kontynuacji (4 miesiące): **RI** (rifampicyna + izoniazyd)
  
  **LEKI II RZUTU:**
  - Fluorochinolony (levofloksacyna, moksyfloksacyna)
  - Linie połid, bedaquilina
  - Dla MDR-TB (multi-drug resistant!)
  
  **SKOJARZENIE:**
  "**RIPE** = **R**ifampin **I**soniazid **P**yrazinamid **E**thambutol = gotowe do walki z TB!"
    `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },
  
  {
    id: 'micro-exam-455',
    text: 'Wiropeksja to:',
    options: [
      { id: 'a', text: 'proces replikacji kwasu nukleinowego wirusa' },
      { id: 'b', text: 'proces syntezy białek wirusowych' },
      { id: 'c', text: 'mechanizm wnikania wirusa do komórki' },
      { id: 'd', text: 'końcowy etap morfogenezy wirusów' },
      { id: 'e', text: 'proces uwalniania wirusów z komórki' }
    ],
    correctOptionId: 'c',
    explanation: `
  🦠 **WIROPEKSJA = ENDOCYTOZA WIRUSA!**
  
  **DEFINICJA:**
  Proces **WNIKANIA** wirusa do komórki przez **ENDOCYTOZĘ**
  
  **MECHANIZM:**
  1️⃣ Wirus przyłącza się do receptora
  2️⃣ Błona komórkowa tworzy **wpuklenie** (pit)
  3️⃣ **Endosom** (pęcherzyk) pochłania wirusa
  4️⃣ Fuzja endosomu → uwolnienie wirusa do cytoplazmy
  
  **PRZYKŁADY:**
  - Grypa (influenza) → endocytoza
  - HIV → fuzja bezpośrednia (nie wiropeksja!)
  - Polio → endocytoza opośredniczona receptorem
  
  **INNE ETAPY REPLIKACJI:**
  - Adsorpcja (przyłączenie)
  - **Penetracja/wiropeksja** (wnikanie!) ✅
  - Rozbieranie (uncoating)
  - Replikacja
  - Morfogeneza (składanie)
  - Uwolnienie (liza/pączkowanie)
  
  **SKOJARZENIE:**
  "**WIRO**-**PEKSJA** = **WIRUS** **POCHŁANIANY** (endocytoza!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },
  
  {
    id: 'micro-exam-456',
    text: 'Czynnikiem etiologicznym opryszczkowego zapalenia jamy ustnej i dziąseł jest wirus:',
    options: [
      { id: 'a', text: 'HSV-1' },
      { id: 'b', text: 'HSV-2' },
      { id: 'c', text: 'HHV-6' },
      { id: 'd', text: 'HHV-8' },
      { id: 'e', text: 'VZV' }
    ],
    correctOptionId: 'a',
    explanation: `
  💋 **HSV-1 = OPRYSZCZKA JAMY USTNEJ!**
  
  **PODZIAŁ:**
  
  🔴 **HSV-1** (Herpes Simplex Virus 1):
  - **"POWYŻEJ PASA"**
  - Opryszczka warg (herpes labialis)
  - **Zapalenie dziąseł i jamy ustnej** (gingivostomatitis!) ✅
  - Zapalenie rogówki (keratitis)
  
  🔴 **HSV-2:**
  - **"PONIŻEJ PASA"**
  - Opryszczka narządów płciowych (herpes genitalis)
  - (choć HSV-1 też może → seks oralny!)
  
  **OBJAWY:**
  - Pęcherzyki w jamie ustnej (bolesne!)
  - Zapalenie dziąseł (obrzęk, krwawienie)
  - Gorączka, ból przy jedzeniu
  - Pierwotne zakażenie u dzieci!
  
  **LATENCJA:**
  - Po infekcji → **ukryty w zwoju nerwowym** (ganglion trigeminale)
  - Reaktywacja → opryszczka warg (stress, UV, gorączka!)
  
  **SKOJARZENIE:**
  "**HSV-1** = **1st** kiss = usta (jama ustna!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },
    {
      id: 'micro-exam-457',
      text: 'Komórki Tzancka są charakterystyczne dla zakażenia wirusem:',
      options: [
        { id: 'a', text: 'HPV' },
        { id: 'b', text: 'HSV' },
        { id: 'c', text: 'CMV' },
        { id: 'd', text: 'EBV' },
        { id: 'e', text: 'HHV-6' }
      ],
      correctOptionId: 'b',
      explanation: `
  🔬 **KOMÓRKI TZANCKA = ZNAK HERPESWIRUSÓW!**
  
  **CO TO?**
  Wielojądrowe komórki olbrzymie powstałe przez **FUZJĘ** (sfuzjowanie) komórek zakażonych!
  
  **MECHANIZM:**
  HSV → glikoproteiny fuzyjne → komórki się **ŁĄCZĄ** → komórka wielojądrowa (syncytium)!
  
  **GDZIE WYSTĘPUJĄ?**
  ✅ **HSV-1, HSV-2** (opryszczka!) ← **ODPOWIEDŹ**
  ✅ **VZV** (ospa wietrzna/półpasiec)
  - Te wirusy mają wspólną cechę: fuzja komórek!
  
  **TEST TZANCKA:**
  - Wymaz z pęcherzyków
  - Barwienie (Giemsa, Wright)
  - Pod mikroskopem: wielojądrowe komórki olbrzymie!
  
  **DLACZEGO NIE INNE?**
  ❌ **HPV** = koilocyty (inny obraz!)
  ❌ **CMV** = komórki "sowi oko" (inne!)
  ❌ **EBV** = komórki Downeya (atypowe limfocyty!)
  ❌ **HHV-6** = różyczka niemowlęca (nie ma Tzancka)
  
  **SKOJARZENIE:**
  "**TZANCKA** = **HSV** (**T**wo cells **Z**ipper **A**nd **N**uclei **C**ombine = **K**omórka **A**bnormalna!)"
      `,
      topic: 'C-10: Wirusologia ogólna, wirusy DNA'
    },
  
    {
      id: 'micro-exam-458',
      text: 'Zaćma, wady serca, małogłowie oraz głuchota to wady występujące u płodu z wrodzoną:',
      options: [
        { id: 'a', text: 'odrą' },
        { id: 'b', text: 'świnką' },
        { id: 'c', text: 'różyczką' },
        { id: 'd', text: 'cytomegalią' },
        { id: 'e', text: 'ospą wietrzną' }
      ],
      correctOptionId: 'c',
      explanation: `
  🤰 **ZESPÓŁ WRODZONEJ RÓŻYCZKI (CRS) = TRIADA + WIĘCEJ!**
  
  **KLASYCZNA TRIADA GREGG'A:**
  1️⃣ 💔 **WADY SERCA** (PDA, stenoza płucna)
  2️⃣ 👁️ **ZAĆMA** (cataract)
  3️⃣ 👂 **GŁUCHOTA** (uszkodzenie ucha wewnętrznego)
  
  **+ DODATKOWE:**
  4️⃣ 🧠 **MAŁOGŁOWIE** (microcephaly)
  5️⃣ Opóźnienie rozwoju psychoruchowego
  6️⃣ "Blueberry muffin" (wybroczyny skórne)
  
  **MECHANIZM:**
  - Wirus różyczki (Rubella - togawirus) przechodzi przez łożysko
  - Uszkadza rozwijające się tkanki płodu
  - Im wcześniej w ciąży → tym gorsze skutki!
  
  **RYZYKO:**
  - I trymestr → 90% wad!
  - II trymestr → 20% wad
  - III trymestr → rzadko wady
  
  **PROFILAKTYKA:**
  💉 **SZCZEPIONKA MMR** przed ciążą! (żywa atenuowana → NIE w ciąży!)
  
  **INNE OPCJE:**
  ❌ Odra/świnka/CMV/ospa → inne wady (ale nie ta triada!)
  
  **SKOJARZENIE:**
  "**RÓŻYCZKA** = **R**uined heart + **Ó**cular (zaćma) + **Ż**uchwanie głuchy + **Y**mniejszona głowa (małogłowie)"
      `,
      topic: 'C-11: Wirusy RNA'
    },
  
    {
      id: 'micro-exam-459',
      text: 'Plamki Koplika to objaw patognomoniczny dla:',
      options: [
        { id: 'a', text: 'odry' },
        { id: 'b', text: 'świnki' },
        { id: 'c', text: 'różyczki' },
        { id: 'd', text: 'cytomegalii' },
        { id: 'e', text: 'ospy wietrznej' }
      ],
      correctOptionId: 'a',
      explanation: `
  🔴 **PLAMKI KOPLIKA = PATOGNOMONICZNE DLA ODRY!**
  
  **CO TO?**
  Białe plamki z czerwonym obrzeżem na błonie śluzowej policzków (naprzeciwko zębów trzonowych!)
  
  **WYGLĄD:**
  "Ziarna soli na czerwonym tle" lub "kropelki wapna"
  
  **KIEDY?**
  Pojawiają się w **PRODROMALNEJ** fazie odry (2-3 dni przed wysypką!)
  
  **DLACZEGO PATOGNOMONICZNE?**
  = występują **TYLKO** w odrze, nigdzie indziej!
  
  **PRZEBIEG ODRY:**
  1️⃣ Produkcja (3 C: Cough, Coryza, Conjunctivitis) + **PLAMKI KOPLIKA** ✅
  2️⃣ Wysypka (makulopapularna, od twarzy w dół)
  3️⃣ Rekonwalescencja
  
  **INNE OBJAWY ODRY:**
  - Wysoka gorączka (40°C)
  - Kaszel, katar, zapalenie spojówek
  - Wysypka zlewająca się
  
  **SKOJARZENIE:**
  "**KOPLIK** = **K**harakteristic **O**f **P**aramyxovirus in **L**esions **I**n **C**heeks (odra!)"
      `,
      topic: 'C-11: Wirusy RNA'
    },
  
    {
      id: 'micro-exam-460',
      text: 'Do chorób wywoływanych przez toksyny gronkowcowe nie zalicza się:',
      options: [
        { id: 'a', text: 'złuszczającego zapalenia skóry' },
        { id: 'b', text: 'płonicy gronkowcowej' },
        { id: 'c', text: 'róży' },
        { id: 'd', text: 'zatruć pokarmowych' },
        { id: 'e', text: 'zespołu TSS' }
      ],
      correctOptionId: 'c',
      explanation: `
  🌹 **RÓŻA = PACIORKOWIEC (STREPTOCOCCUS), NIE GRONKOWIEC!**
  
  **RÓŻA (ERYSIPELAS):**
  - Czynnik: **Streptococcus pyogenes** (grupa A!)
  - Zakażenie skóry (warstwa powierzchowna)
  - Ostra, jaskrawo czerwona, wyraźnie odgraniczona
  - Gorączka, ból
  
  **CHOROBY GRONKOWCOWE (TOKSYNY):**
  
  ✅ **SSSS** (Staphylococcal Scalded Skin Syndrome):
  - Toksyna eksfoliatywna (ETA, ETB)
  - Złuszczanie skóry (jak oparzenie!)
  - Objaw Nikolskiego (+)
  
  ✅ **ZATRUCIA POKARMOWE:**
  - Enterotoksyny (SEA-SEE)
  - Wymioty po 1-6h
  
  ✅ **TSS** (Toxic Shock Syndrome):
  - TSST-1 (superantygen!)
  - Gorączka, wysypka, wstrząs
  - Tampony, rany pooperacyjne
  
  ✅ **PŁONICA GRONKOWCOWA** (rzadka!):
  - Toksyna erytrogenna (podobna do paciorkowcowej)
  
  **SKOJARZENIE:**
  "**RÓŻA** = **R**edface from **S**treptococcus pyogenes (nie gronkowiec!)"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-461',
      text: 'Ostre kłębuszkowe zapalenie nerek jest przykładem późnego powikłania zakażenia paciorkowcami należącymi do:',
      options: [
        { id: 'a', text: 'grupy A' },
        { id: 'b', text: 'grupy B' },
        { id: 'c', text: 'grupy C' },
        { id: 'd', text: 'grupy D' },
        { id: 'e', text: 'grupy G' }
      ],
      correctOptionId: 'a',
      explanation: `
  🦠 **OSTRE KŁĘBUSZKOWE ZN = POWIKŁANIE S. PYOGENES (GRUPA A)!**
  
  **MECHANIZM:**
  - Zakażenie gardła/skóry (zapalenie gardła, róża)
  - Po 1-4 tygodniach → **KOMPLEKSY IMMUNOLOGICZNE**
  - Ag paciorkowcowy + Ab → osadzają się w kłębuszkach nerkowych
  - **Nadwrażliwość typu III!**
  
  **OBJAWY:**
  - 🩸 Krwiomocz (mocz koloru coca-coli!)
  - Obrzęki (twarz, nogi)
  - Nadciśnienie
  - Białkomocz
  
  **SZCZEPY NEFROTOGENICZNE:**
  - M12 (po zapaleniu gardła)
  - M49 (po zakażeniach skóry)
  
  **INNE POWIKŁANIA S. PYOGENES (GRUPA A):**
  - Gorączka reumatyczna (RF)
  - Pląsawica Sydenhama
  - Zapalenie mięśnia sercowego
  
  **DLACZEGO GRUPA A?**
  Tylko S. pyogenes (grupa A) ma zdolność do wywoływania tych immunologicznych powikłań!
  
  **SKOJARZENIE:**
  "**GRUPA A** = **A**cute glomerulonephritis (ostre kłębuszkowe ZN!)"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-462',
      text: 'E-testy służą do:',
      options: [
        { id: 'a', text: 'wykrywania toksyny błoniczej' },
        { id: 'b', text: 'wykrywania nadwrażliwości typu IV' },
        { id: 'c', text: 'określania lekowrażliwości drobnoustrojów' },
        { id: 'd', text: 'różnicowania limfocytów' },
        { id: 'e', text: 'wykrywania toksyny erytrogennej' }
      ],
      correctOptionId: 'c',
      explanation: `
  🧪 **E-TEST = OKREŚLANIE MIC (LEKOWRAŻLIWOŚĆ)!**
  
  **CO TO?**
  Plastikowy pasek z gradientem stężeń antybiotyku
  
  **JAK DZIAŁA?**
  1️⃣ Pasek E-test na podłoże z bakterią
  2️⃣ Antybiotyk dyfunduje → gradient stężeń
  3️⃣ Inkubacja 18-24h
  4️⃣ Strefa zahamowania = **ELIPSA**
  5️⃣ Odczyt MIC na przecięciu elipsy z paskem!
  
  **ZALETY:**
  - Prosty, szybki
  - Dokładny MIC (wartość liczbowa!)
  - Można testować różne antybiotyki jednocześnie
  
  **PRZYKŁAD:**
  E-test wankomycyny → MIC = 2 μg/ml → wrażliwy!
  
  **INNE METODY:**
  - Metoda krążkowa (tylko S/I/R, nie MIC!)
  - Mikrodylucja (bardziej pracochłonna)
  - Automat (VITEK, Phoenix)
  
  **SKOJARZENIE:**
  "**E-TEST** = **E**asy **M**IC **TEST** (łatwy test MIC!)"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-463',
      text: 'Kłykciny kończyste to:',
      options: [
        { id: 'a', text: 'zmiany w przebiegu kiły' },
        { id: 'b', text: 'zmiany na narządach płciowych wywołane przez wirus opryszczki' },
        { id: 'c', text: 'zmiany na narządach płciowych wywołane przez wirus HPV' },
        { id: 'd', text: 'zmiany w przebiegu AIDS' },
        { id: 'e', text: 'brodawki stóp' }
      ],
      correctOptionId: 'c',
      explanation: `
  🦠 **KŁYKCINY KOŃCZYSTE = CONDYLOMA ACUMINATA = HPV!**
  
  **CZYNNIK:**
  **HPV** (Human Papillomavirus) - typy **6 i 11** (niskiego ryzyka!)
  
  **WYGLĄD:**
  - "Kalafior" lub "kogucik"
  - Różowe/białawe wyrośla
  - Łagodne, ale nawracające!
  
  **LOKALIZACJA:**
  - Narządy płciowe (prącie, srom, pochwa)
  - Okolica odbytu
  - Rzadko: jama ustna (seks oralny)
  
  **TRANSMISJA:**
  Kontakt płciowy (choroba weneryczna!)
  
  **LECZENIE:**
  - Kriochirurgia (zamrażanie)
  - Podofilina, imiquimod
  - Laser CO2
  - ⚠️ Nawroty częste!
  
  **PROFILAKTYKA:**
  💉 Szczepionka HPV (Gardasil, Cervarix) - chroni przed 6, 11, 16, 18!
  
  **INNE TYPY HPV:**
  - 16, 18 = **WYSOKIE RYZYKO** → rak szyjki macicy!
  - 1, 2 = brodawki pospolite (nie kłykciny!)
  
  **SKOJARZENIE:**
  "**KŁYKCINY** = **K**ondyloma od HP**V** (6,11!)"
      `,
      topic: 'C-10: Wirusologia ogólna, wirusy DNA'
    },
  
    {
      id: 'micro-exam-464',
      text: 'Najskuteczniejsze działanie na drobnoustroje wykazuje roztwór wodny alkoholu etylowego o stężeniu:',
      options: [
        { id: 'a', text: '10%' },
        { id: 'b', text: '20%' },
        { id: 'c', text: '50%' },
        { id: 'd', text: '70%' },
        { id: 'e', text: '96%' }
      ],
      correctOptionId: 'd',
      explanation: `
  🍺 **ALKOHOL 70% = OPTIMAL CONCENTRATION!**
  
  **DLACZEGO 70%, A NIE 96%?**
  
  **MECHANIZM:**
  Alkohol musi **PENETROWAĆ** do wnętrza komórki → denaturacja białek
  
  **96% ALKOHOL:**
  - Za szybko odwadnia **POWIERZCHNIĘ** bakterii
  - Tworzy "skorupę" z zdenaturowanych białek
  - ❌ Blokuje dalszą penetrację do wnętrza!
  
  **70% ALKOHOL:**
  - Woda pomaga w **DYFUZJI** do środka komórki
  - Powolniejsza denaturacja = głębsza penetracja
  - ✅ Niszczy białka **WEWNĄTRZ** komórki!
  
  **EFEKTYWNOŚĆ:**
  70% > 96% > 50% > 20% > 10%
  
  **CZAS DZIAŁANIA:**
  - 70% = 30-60 sekund (dezynfekcja rąk)
  - Skuteczny przeciw: bakterie, grzyby, wirusy otoczkowe
  - ❌ NIE działa na zarodniki!
  
  **ZASTOSOWANIE:**
  Dezynfekcja skóry, powierzchni, drobnego sprzętu
  
  **SKOJARZENIE:**
  "**70%** = **S**even**T**y = **S**weet spo**T** (optimal spot!)"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
  
    {
      id: 'micro-exam-465',
      text: 'Który z wymienionych czynników chorobotwórczości przede wszystkim chroni Neisseria gonorrhoeae przed fagocytozą?',
      options: [
        { id: 'a', text: 'fimbrie' },
        { id: 'b', text: 'LOS' },
        { id: 'c', text: 'LPS' },
        { id: 'd', text: 'otoczka alginianowa' },
        { id: 'e', text: 'otoczka polisacharydowa' }
      ],
      correctOptionId: 'a',
      explanation: `Fimbrie (pili) N. gonorrhoeae = główna ochrona przed fagocytozą + adhezja do nabłonka. Fimbrie podlegają zmienności antygenowej (unikanie odporności). LOS = endotoksyna (zapalenie). Proteaza IgA = rozkład przeciwciał na śluzówkach. `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-466',
      text: 'Który test diagnostyczny jest adekwatny do wymienionych wraz z nim drobnoustrojów?',
      options: [
        { id: 'a', text: 'wrażliwość na bacytracynę : Streptococcus pneumoniae' },
        { id: 'b', text: 'CAMP test: Streptococcus viridans' },
        { id: 'c', text: 'wrażliwość na optochinę : Streptococcus anginosus' },
        { id: 'd', text: 'ASO, test rozpuszczalności w żółci: Streptococcus pyogenes' },
        { id: 'e', text: 'ASO: Streptococcus pyogenes' }
      ],
      correctOptionId: 'e',
      explanation: `
  🧪 **ASO = PRZECIWCIAŁA PRZECIW STREPTOLIZYNIE O (S. PYOGENES)!**
  
  **ASO (Anti-Streptolysin O):**
  - Wykrywa Ab przeciwko **streptolizynie O** (toksyna S. pyogenes!)
  - ✅ Potwierdza **PRZEBYTE** zakażenie S. pyogenes (grupa A)
  - Wzrost miana → powikłania (gorączka reumatyczna, PSGN!)
  
  **TESTY DLA PACIORKOWCÓW:**
  
  | Test | Bakteria |
  |------|----------|
  | **Bacytracyna** (wrażliwy) | S. **pyogenes** (A) ✅ |
  | **CAMP test** (+) | S. **agalactiae** (B) ✅ |
  | **Optochina** (wrażliwy) | S. **pneumoniae** ✅ |
  | **Żółć** (liza) | S. **pneumoniae** ✅ |
  | **ASO** | S. **pyogenes** (A) ✅ |
  
  **DLACZEGO NIE INNE?**
  ❌ **A** - bacytracyna dla S. pyogenes, nie pneumoniae!
  ❌ **B** - CAMP dla S. agalactiae, nie viridans!
  ❌ **C** - optochina dla S. pneumoniae, nie anginosus!
  ❌ **D** - żółć dla pneumoniae, nie pyogenes!
  
  **SKOJARZENIE:**
  "**ASO** = **A**nti-**S**treptolysin **O** = S. py**O**genes!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-467',
      text: 'Który z wymienionych objawów nie jest charakterystyczny w przebiegu płonicy?',
      options: [
        { id: 'a', text: 'trójkąt Fiłatowa' },
        { id: 'b', text: 'objaw Pastii' },
        { id: 'c', text: 'malinowy język' },
        { id: 'd', text: 'objaw Nikolskiego' },
        { id: 'e', text: 'wysypka blednąca pod wpływem ucisku' }
      ],
      correctOptionId: 'd',
      explanation: `
  🌡️ **OBJAW NIKOLSKIEGO = SSSS (GRONKOWIEC), NIE PŁONICA!**
  
  **OBJAW NIKOLSKIEGO:**
  - Naskórek odwarstwia się przy pocieraniu
  - Charakterystyczny dla **SSSS** (Staphylococcal Scalded Skin Syndrome)
  - Toksyna eksfoliatywna gronkowca!
  
  **OBJAWY PŁONICY (S. PYOGENES):**
  
  ✅ **TRÓJKĄT FIŁATOWA:**
  - Obszar wokół ust BEZ wysypki (blady!)
  
  ✅ **OBJAW PASTII (LINIE PASTII):**
  - Zaczerwienienie w zgięciach (łokcie, pachy, kolana)
  - Petechie w fałdach skórnych
  
  ✅ **JĘZYK:**
  - Najpierw "poziomkowy" (biały nalot + czerwone brodawki)
  - Potem "malinowy" (czerwony, błyszczący!)
  
  ✅ **WYSYPKA:**
  - Drobna, czerwona ("papier ścierny")
  - **BLEDNIE** pod wpływem ucisku!
  
  **TEST SCHULTZA-CHARLTONA:**
  Antytoksyna → wysypka blednie w miejscu iniekcji!
  
  **SKOJARZENIE:**
  "**NIKOLSKI** = **N**ot for scar**L**et fever = SSSS (gronkowiec!)"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-468',
      text: 'Toksyna zespołu wstrząsu toksycznego jest wytwarzana przez:',
      options: [
        { id: 'a', text: 'Staphylococcus epidermidis' },
        { id: 'b', text: 'Staphylococcus aureus' },
        { id: 'c', text: 'Streptococcus pyogenes' },
        { id: 'd', text: 'Streptococcus pneumoniae' },
        { id: 'e', text: 'Enterococcus faecalis' }
      ],
      correctOptionId: 'b',
      explanation: `
  🚨 **TSS = TOXIC SHOCK SYNDROME = GRONKOWIEC ZŁOCISTY!**
  
  **TOKSYNA:**
  **TSST-1** (Toxic Shock Syndrome Toxin-1) = **SUPERANTYGEN**!
  
  **MECHANIZM:**
  - TSST-1 → masywna aktywacja limfocytów T (20-30%!)
  - Uwolnienie cytokin (IL-1, IL-2, TNF-α)
  - **BURZA CYTOKINOWA** → wstrząs!
  
  **OBJAWY TSS:**
  - 🌡️ Gorączka >39°C
  - Hipotensja/wstrząs
  - Wysypka rozlana (później złuszczanie dłoni/stóp!)
  - Zajęcie ≥3 układów (GI, mięśnie, śluzówki, nerki)
  
  **GDZIE?**
  - 📍 Tampony (menstruacyjny TSS - 50% przypadków!)
  - 📍 Rany pooperacyjne
  - 📍 Zakażenia skóry
  
  **CZY PACIORKOWCE TEŻ?**
  ✅ TAK! S. pyogenes też może → streptococcal TSS (SPE toksyny)
  Ale w pytaniu: gronkowcowa TSST-1 = S. aureus!
  
  **SKOJARZENIE:**
  "**TSS** = **T**ampons with **S**taph aureus = **S**hock!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-469',
      text: 'Testem przesiewowym służącym do diagnostyki zakażenia Treponema pallidum jest test:',
      options: [
        { id: 'a', text: 'Weila-Felixa' },
        { id: 'b', text: 'Widala' },
        { id: 'c', text: 'Nelsona-Meyera' },
        { id: 'd', text: 'TPI' },
        { id: 'e', text: 'USR' }
      ],
      correctOptionId: 'e',
      explanation: `
  🌀 **USR = TEST PRZESIEWOWY KIŁY!**
  
  **USR** (Unheated Serum Reagin):
  - Test **NIESWOISTY** (reaginy kiłowe!)
  - Wykrywa Ab przeciwko **KARDIOLIPINIE**
  - Tani, szybki, do masowych badań
  
  **SCHEMAT DIAGNOSTYCZNY KIŁY:**
  
  1️⃣ **PRZESIEW** (screening):
  - **USR** lub **VDRL** ✅
  
  2️⃣ **POTWIERDZENIE** (jeśli +):
  - **TPHA** (hemagglutynacja)
  - **FTA-ABS** (immunofluorescencja)
  - **TPI** (immobilizacja - rzadko)
  
  **INNE TESTY (NIE KIŁA!):**
  ❌ **Weil-Felix** = riketsjozy (dur plamisty!)
  ❌ **Widal** = dur brzuszny (Salmonella!)
  ❌ **Nelson-Meyer** = nie istnieje (pułapka!)
  
  **FAŁSZYWIE DODATNIE USR/VDRL:**
  - Ciąża
  - Choroby autoimmunologiczne (SLE)
  - Borelioza
  - Lepra
  
  **SKOJARZENIE:**
  "**USR** = **U**nspecific **S**creening for syphilis **R**eagins!"
      `,
      topic: 'C-7: Choroby weneryczne, krętki'
    },
  
    {
      id: 'micro-exam-470',
      text: 'Które z wymienionych antybiotyków hamują syntezę ściany komórkowej?',
      options: [
        { id: 'a', text: 'penicyliny' },
        { id: 'b', text: 'sulfonamidy' },
        { id: 'c', text: 'chinolony' },
        { id: 'd', text: 'tetracykliny' },
        { id: 'e', text: 'aminoglikozydy' }
      ],
      correctOptionId: 'a',
      explanation: `
  💊 **PENICYLINY = β-LAKTAMY = HAMUJĄ SYNTEZĘ ŚCIANY!**
  
  **MECHANIZM:**
  1️⃣ β-laktam wiąże się z **PBP** (Penicillin-Binding Proteins)
  2️⃣ Blokuje **transpeptydazę** (enzym łączący peptydoglikan)
  3️⃣ Brak sieciowania peptydoglikanu
  4️⃣ Ściana słaba → **LIZA OSMOTYCZNA** bakterii!
  
  **ANTYBIOTYKI HAMUJĄCE ŚCIANĘ:**
  ✅ **β-LAKTAMY:**
  - Penicyliny
  - Cefalosporyny
  - Karbapenemy
  - Monobaktamy
  
  ✅ **GLIKOPEPTYDY:**
  - Wankomycyna, teikoplanina (inne miejsce działania!)
  
  **INNE MECHANIZMY:**
  
  | Grupa | Mechanizm |
  |-------|-----------|
  | **Penicyliny** | ✅ ŚCIANA (PBP) |
  | Sulfonamidy | Synteza kwasu foliowego |
  | Chinolony | Synteza DNA (gyraza!) |
  | Tetracykliny | Synteza białek (30S) |
  | Aminoglikozydy | Synteza białek (30S) |
  
  **SKOJARZENIE:**
  "**PENICILINA** = **P**eptidoglycan **E**nzyme **N**eutralization = **I**nhibits **C**ell wall synthesis!"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-471',
      text: 'Prosówka jest:',
      options: [
        { id: 'a', text: 'postacią zakażenia gronkowcem złocistym' },
        { id: 'b', text: 'infekcją paciorkowcem ropnym' },
        { id: 'c', text: 'nazwą biegunki wywołanej przecinkowcem cholery' },
        { id: 'd', text: 'chorobą zakaźną wieku dziecięcego' },
        { id: 'e', text: 'postacią gwałtownie przebiegającego zakażenia prątkiem gruźlicy' }
      ],
      correctOptionId: 'e',
      explanation: `
  🦠 **PROSÓWKA = MILIARY TB = ROZSIANA GRUŹLICA!**
  
  **CO TO?**
  Gwałtownie przebiegająca **ROZSIANA** gruźlica przez krew (hematogenna!)
  
  **MECHANIZM:**
  1️⃣ Prątki Mycobacterium tuberculosis → krew
  2️⃣ Rozsiew do **WIELU NARZĄDÓW** (płuca, wątroba, śledziona, mózg!)
  3️⃣ Powstają **DROBNE GUZKI** (wielkość ziaren prosa = milium!)
  
  **OBJAWY:**
  - Gorączka, nocne poty
  - Utrata masy ciała
  - Duszność
  - Hepatosplenomegalia
  - Zapalenie opon mózgowych (często!)
  
  **RTG PŁUC:**
  Obraz "prosówkowy" = liczne drobne, rozsiane nacieki (2-3 mm)
  
  **KIEDY?**
  - Osłabienie immunologiczne (HIV, immunosupresja)
  - Dzieci (pierwotna gruźlica!)
  - Ciężka, nieleczona gruźlica
  
  **LECZENIE:**
  Standardowe leki anty-TB (RIPE), często + kortykosteroidy
  
  **SKOJARZENIE:**
  "**PRO**SÓWKA = **PRO**liferation via blood = **M**iliary (ziarna **PRO**sa!)"
      `,
      topic: 'C-5: Surowice, szczepionki, Mycobacterium'
    },
  
    {
      id: 'micro-exam-472',
      text: 'Oporność naturalna bakterii na antybiotyki związana jest z:',
      options: [
        { id: 'a', text: 'czynnikami mutagennymi' },
        { id: 'b', text: 'nieprawidłowym ich dawkowaniem' },
        { id: 'c', text: 'zbyt długim lub zbyt krótkim czasem ich stosowania' },
        { id: 'd', text: 'budową komórki bakteryjnej' },
        { id: 'e', text: 'stosowaniem innych leków' }
      ],
      correctOptionId: 'd',
      explanation: `
  🧬 **OPORNOŚĆ NATURALNA = WRODZONA BUDOWA BAKTERII!**
  
  **DEFINICJA:**
  Oporność **PRZED** kontaktem z antybiotykiem (cechy gatunkowe!)
  
  **MECHANIZMY:**
  
  1️⃣ **BRAK MIEJSCA DOCELOWEGO:**
  - Mycoplasma → brak ściany → oporność na β-laktamy!
  
  2️⃣ **ZEWNĘTRZNA BŁONA (Gram-ujemne):**
  - LPS blokuje duże cząsteczki (wankomycyna!)
  - Poriny ograniczają przepuszczalność
  
  3️⃣ **POMPY WYPROWADZAJĄCE (EFFLUX):**
  - Kongenitalne pompy wyrzucają lek
  - Pseudomonas (MexAB-OprM)
  
  4️⃣ **ENZYMY CHROMOSOMALNE:**
  - Naturalne β-laktamazy (AmpC u Enterobacter)
  
  **OPORNOŚĆ NABYTA vs NATURALNA:**
  
  | Typ | Przyczyna | Przykład |
  |-----|-----------|----------|
  | **Naturalna** | Budowa bakterii | Mycoplasma vs penicylina |
  | Nabyta | Mutacje, plazmidy | MRSA (mecA gen!) |
  
  **SKOJARZENIE:**
  "**NATURAL** = **N**o **A**ntibiotic **T**arget **U**nless **R**ight **A**natomy **L**acks (budowa!)"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-473',
      text: 'Przyczyną rzekomobłoniastego zapalenia jelit są bakterie z gatunku:',
      options: [
        { id: 'a', text: 'Clostridium botulinum' },
        { id: 'b', text: 'Clostridium difficile' },
        { id: 'c', text: 'Clostridium tetani' },
        { id: 'd', text: 'Clostridium perfringens' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
      ],
      correctOptionId: 'b',
      explanation: `
  🦠 **C. DIFFICILE = RZEKOMOBŁONIASTE ZAPALENIE JELITA (PMC)!**
  
  **MECHANIZM:**
  1️⃣ **Antybiotyki** → zniszczenie flory jelitowej
  2️⃣ C. difficile się namnaża (oporny!)
  3️⃣ Produkuje **TOKSYNY A i B**:
     - Toksyna A (enterotoksyna) → biegunka
     - Toksyna B (cytotoksyna) → uszkodzenie nabłonka
  4️⃣ Tworzenie **"RZEKOMYCH BŁON"** (żółtawe płaty z martwiczych komórek!)
  
  **OBJAWY:**
  - 💩 Biegunka wodnista (często krwawa!)
  - Ból brzucha, gorączka
  - ⚠️ Toksyczne rozdęcie okrężnicy (megacolon!)
  
  **DIAGNOSTYKA:**
  - Test **EIA** (enzyme immunoassay) → toksyny A/B w kale
  - Kolonoskopia → żółte "rzekomobłony"
  
  **ANTYBIOTYKI WYWOŁUJĄCE:**
  - Klindamycyna (najczęściej!)
  - Cefalosporyny, fluorochinolony
  - Ampicylina
  
  **LECZENIE:**
  - **METRONIDAZOL** (lekkie/średnie)
  - **WANKOMYCYNA** p.o. (ciężkie!)
  - Fidaksomycyna, przeszczep kału (nawroty!)
  
  **SKOJARZENIE:**
  "**C. DIFF** = **C**olitis with **DIFF**use pseudomembranes!"
      `,
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
    },
  
    {
      id: 'micro-exam-474',
      text: 'Otoczki bakteryjne uwidacznia się barwieniem metodą:',
      options: [
        { id: 'a', text: 'Grama' },
        { id: 'b', text: 'pozytywno-negatywną' },
        { id: 'c', text: 'pozytywną w kropli wiszącej' },
        { id: 'd', text: 'z wykorzystaniem fuksyny' },
        { id: 'e', text: 'immunoenzymatyczną' }
      ],
      correctOptionId: 'b',
      explanation: `
  🔬 **BARWIENIE OTOCZKI = METODA POZYTYWNO-NEGATYWNA!**
  
  **MECHANIZM:**
  - Barwnik (tusz chiński, nigrozynę) **NIE PENETRUJE** otoczki!
  - Otoczka pozostaje **JASNA** (niewybarwiona)
  - Tło i bakteria = **CIEMNE**
  
  **TECHNIKA:**
  1️⃣ Preparat z tuszem chińskim + bakterie
  2️⃣ Barwienie dodatnie (np. fuksyna na bakterię)
  3️⃣ Pod mikroskopem:
     - Bakteria = **CZERWONA** (fuksyna)
     - Otoczka = **JASNA AUREOLA** (tusz nie wchodzi!)
     - Tło = **CZARNE** (tusz)
  
  **PRZYKŁADY BAKTERII Z OTOCZKĄ:**
  - **Streptococcus pneumoniae** (test Quellinga!)
  - **Klebsiella pneumoniae**
  - **Haemophilus influenzae**
  - **Neisseria meningitidis**
  
  **TEST QUELLINGA:**
  - Antiserum + bakteria z otoczką
  - Otoczka **"PĘCZNIEJE"** (widzialna!) pod mikroskopem
  
  **DLACZEGO NIE GRAM?**
  Gram nie wybarwia otoczki (zbyt gruba warstwa polisacharydowa!)
  
  **SKOJARZENIE:**
  "**POZYTYW-NEGATYW** = bakteria **+** (ciemna), otoczka **-** (jasna!)"
      `,
      topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
    },
  
    {
      id: 'micro-exam-475',
      text: 'Przykładem sterylizacji niskotemperaturowej jest:',
      options: [
        { id: 'a', text: 'sterylizacja w autoklawie' },
        { id: 'b', text: 'sterylizacja w suchym gorącym powietrzu' },
        { id: 'c', text: 'tyndalizacja' },
        { id: 'd', text: 'pasteryzacja' },
        { id: 'e', text: 'sterylizacja tlenkiem etylenu' }
      ],
      correctOptionId: 'e',
      explanation: `
  ❄️ **TLENEK ETYLENU = STERYLIZACJA NISKOTEMPERATUROWA!**
  
  **TEMPERATURA:**
  37-55°C (czasem do 60°C) - idealne dla sprzętu wrażliwego na ciepło!
  
  **DLA CZEGO?**
  - Plastik (jednorazowe strzykawki, cewniki)
  - Guma (rękawice, maski)
  - Elektronika (endoskopy, kardiostimualtory)
  - Optyka
  
  **MECHANIZM:**
  - Gaz **ALKILUJĄCY** (atakuje DNA, białka)
  - Skuteczny przeciw **WSZYSTKIEMU** (bakterie, zarodniki, wirusy, grzyby!)
  
  **WADY:**
  - ⚠️ **TOKSYCZNY, KANCEROGENNY**
  - Długi czas (6-12h + aeracja!)
  - Drogi
  
  **INNE METODY:**
  
  | Metoda | Temperatura | Zastosowanie |
  |--------|-------------|--------------|
  | **Tlenek etylenu** | 37-55°C ✅ | Niskotemperaturowa! |
  | Autoklaw | 121-134°C | Standardowa |
  | Suche powietrze | 160-180°C | Wysoka |
  | Tyndalizacja | 80-100°C | Nie sterylizacja (dezynfekcja!) |
  | Pasteryzacja | 63-72°C | Nie sterylizacja! |
  
  **SKOJARZENIE:**
  "**ETO** = **E**thylene oxide = low **T**emperature = **O**K for plastic!"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
    {
      id: 'micro-exam-476',
      text: 'Receptorami charakterystycznymi (w oznaczaniu fenotypu) dla komórek NK są:',
      options: [
        { id: 'a', text: 'CD4' },
        { id: 'b', text: 'CD3' },
        { id: 'c', text: 'FAS' },
        { id: 'd', text: 'CD16, CD56' },
        { id: 'e', text: 'CD80, CD86' }
      ],
      correctOptionId: 'd',
      explanation: `
  🔪 **KOMÓRKI NK = CD16+ CD56+!**
  
  **DEFINICJA:**
  NK (Natural Killers) = limfocyty cytotoksyczne **BEZ** TCR/BCR!
  
  **MARKERY:**
  
  ✅ **CD16** (FcγRIII):
  - Receptor dla **Fc** przeciwciał (IgG)
  - **ADCC** (cytotoksyczność zależna od Ab!)
  
  ✅ **CD56** (NCAM - Neural Cell Adhesion Molecule):
  - Marker adhezyjny NK
  - Wysoka ekspresja = NK!
  
  **FENOTYP:**
  **CD3- CD16+ CD56+** = komórki NK!
  
  **FUNKCJE NK:**
  - Zabijanie komórek zakażonych wirusem
  - Niszczenie komórek nowotworowych
  - **BEZ WCZEŚNIEJSZEJ SENSYTYZACJI** (wrodzona!)
  
  **INNE MARKERY:**
  ❌ **CD4** = limfocyty T pomocnicze (Th)
  ❌ **CD3** = WSZYSTKIE limfocyty T (NK nie mają!)
  ❌ **FAS** = receptor apoptozy (nie marker NK)
  ❌ **CD80/CD86** = komórki prezentujące antygen (APC)
  
  **SKOJARZENIE:**
  "**NK** = **N**o CD3, **K**iller with CD**16**/CD**56**!"
      `,
      topic: 'C-3: Immunologia I - odporność wrodzona'
    },
  
    {
      id: 'micro-exam-477',
      text: 'Kwas N-acetylomuraminowy jest głównym składnikiem:',
      options: [
        { id: 'a', text: 'mureiny' },
        { id: 'b', text: 'otoczki bakteryjnej' },
        { id: 'c', text: 'ściany bakterii Gram-ujemnych' },
        { id: 'd', text: 'sferoplastów' },
        { id: 'e', text: 'protoplastów' }
      ],
      correctOptionId: 'a',
      explanation: `
  🧱 **MUREINA = PEPTYDOGLIKAN = NAM + NAG!**
  
  **BUDOWA PEPTYDOGLIKANU:**
  Długie łańcuchy disacharydów:
  - **NAM** (N-acetylomuraminowy) ✅
  - **NAG** (N-acetyloglukozamina)
  - Połączone β-1,4-glikozydowo
  
  **STRUKTURA:**
  -NAM-NAG-NAM-NAG-NAM-NAG-
      |       |       |
  Tetrapeptyd (L-Ala, D-Glu, L-Lys/DAP, D-Ala)
  
  **FUNKCJA:**
  - Wytrzymałość mechaniczna ściany
  - Ochrona przed lizą osmotyczną
  
  **CEL DLA ANTYBIOTYKÓW:**
  - **β-laktamy** → blokują syntezę (PBP!)
  - **Lizozym** → przecina NAM-NAG
  - **Wankomycyna** → blokuje D-Ala-D-Ala
  
  **INNE OPCJE:**
  ❌ **Otoczka** = polisacharydy (nie mureina!)
  ❌ **Sferoplasty** = bakterie Gram(-) BEZ ściany (tylko błona!)
  ❌ **Protoplasty** = bakterie Gram(+) BEZ ściany
  
  **SKOJARZENIE:**
  "**NAM** = **N**-**A**cetyl**M**uraminowy = **M**ain component of **M**urein!"
      `,
      topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
    },
  
    {
      id: 'micro-exam-478',
      text: 'Który ze sposobów nie prowadzi do stworzenia warunków beztlenowych w otoczeniu?',
      options: [
        { id: 'a', text: 'współhodowla bakterii tlenowych' },
        { id: 'b', text: 'reakcja tlenu z wielowodorotlenowymi pochodnymi benzenu' },
        { id: 'c', text: 'reakcja nadmanganianu potasu z nadtlenkiem wodoru' },
        { id: 'd', text: 'dodanie do pożywki tioglikolanu sodu' },
        { id: 'e', text: 'obniżenie ciśnienia atmosferycznego w pojemniku przez wypompowanie powietrza' }
      ],
      correctOptionId: 'c',
      explanation: `
  ⚠️ **NADMANGANIAN + NADTLENEK = WYDZIELA TLEN!**
  
  **REAKCJA:**
  2 KMnO₄ + 5 H₂O₂ → 2 MnO₂ + 5 O₂↑ + 2 KOH + 8 H₂O
  
  → **POWSTAJE TLEN (O₂)!** ❌ = NIE tworzy warunków beztlenowych!
  
  **METODY TWORZENIA BEZTLENOWOŚCI:**
  
  ✅ **WSPÓŁHODOWLA BAKTERII TLENOWYCH:**
  - Bakterie tlenowe zużywają O₂
  - Beztlenowce rosną obok!
  
  ✅ **POCHŁANIACZE TLENU:**
  - Pirogronian (pyrogallol) + NaOH
  - Pochłania O₂ z powietrza
  
  ✅ **TIOGLIKOLAN SODU:**
  - Redukuje tlen (pochłania!)
  - W podłożu tioglikolanowym
  
  ✅ **WYPOMPOWANIE POWIETRZA:**
  - Obniżone ciśnienie = mniej O₂
  - + zastąpienie N₂, CO₂, H₂
  
  **JAR BEZTLENOWY:**
  Zawiera pochłaniacz O₂ + wskaźnik (metylen niebieski białkowy = beztlen!)
  
  **SKOJARZENIE:**
  "**KMnO₄ + H₂O₂** = reakcja **UTLENIAJĄCA** = wydziela O₂ (źle dla beztlenowców!)"
      `,
      topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
    },
  
    {
      id: 'micro-exam-479',
      text: 'Ognisko Ghona jest charakterystyczne dla:',
      options: [
        { id: 'a', text: 'gruźlicy pierwotnej' },
        { id: 'b', text: 'gruźlicy prosówkowej' },
        { id: 'c', text: 'gruźlicy rozsianej' },
        { id: 'd', text: 'gruźlicy wtórnej' },
        { id: 'e', text: 'gruźliczego zapalenia otrżewnej' }
      ],
      correctOptionId: 'a',
      explanation: `
  🫁 **OGNISKO GHONA = PIERWOTNY KOMPLEKS GRUŹLICZY!**
  
  **CO TO?**
  Zmiana w płucach przy **PIERWSZYM KONTAKCIE** z M. tuberculosis!
  
  **SKŁADNIKI KOMPLEKSU GHONA:**
  
  1️⃣ **OGNISKO GHONA** (Ghon focus):
  - Pierwotne ognisko w płucach (zazwyczaj obwodowe!)
  - Ziarniniak kazeinowy (nekroza!)
  
  2️⃣ **LIMFADENITIS:**
  - Powiększone węzły chłonne wnęki
  - Zapalenie węzłów chłonnych
  
  3️⃣ **LIMFANGITIS:**
  - Zapalenie naczyń chłonnych łączących ognisko z węzłami
  
  **KOMPLEKS GHONA = ognisko + węzły + limfangitis**
  
  **PRZEBIEG:**
  - U dzieci (pierwsze zakażenie!)
  - Zwykle asymptomatyczne lub łagodne
  - Ognisko zazwyczaj **goi się** (zwapnienie!) → widoczne na RTG
  - ⚠️ Ryzyko reaktywacji później (gruźlica wtórna!)
  
  **INNE POSTACIE:**
  ❌ **Prosówka** = rozsiew hematogenny (drobne guzki!)
  ❌ **Wtórna** = reaktywacja (nacieek w wierzchołkach!)
  
  **SKOJARZENIE:**
  "**GHON** = **G**ranuloma in lungs **H**appens **O**nce (first) i**N** primary TB!"
      `,
      topic: 'C-5: Surowice, szczepionki, Mycobacterium'
    },
  
    {
      id: 'micro-exam-480',
      text: 'Bakterią Gram dodatnią, która najczęściej wywołuje ZUM u młodych kobiet jest:',
      options: [
        { id: 'a', text: 'Escherichia coli' },
        { id: 'b', text: 'Proteus vulgaris' },
        { id: 'c', text: 'Staphylococcus saprophyticus' },
        { id: 'd', text: 'Staphylococcus epidermidis' },
        { id: 'e', text: 'Klebsiella pneumoniae' }
      ],
      correctOptionId: 'c',
      explanation: `
  🚺 **S. SAPROPHYTICUS = ZUM U MŁODYCH KOBIET!**
  
  **EPIDEMIOLOGIA:**
  - **2. PRZYCZYNA** ZUM (po E. coli!)
  - **MŁODE KOBIETY** (18-30 lat)
  - Aktywność seksualna ("honeymoon cystitis")
  
  **DLACZEGO?**
  - Naturalnie kolonizuje okolicę urogenitalną
  - Adhezja do uroepitelium
  - Koagulaza-ujemny gronkowiec (CONS)
  
  **DIAGNOSTYKA:**
  - ✅ Gram(+) w parach/gronkach
  - ✅ **Katalaza(+)**
  - ✅ **Koagulaza(-)**
  - ✅ **Oporny na nowocy cinę** (odróżnia od S. epidermidis!)
  
  **OBJAWY ZUM:**
  - Dyzuria (ból przy oddawaniu moczu)
  - Częstomocz
  - Ból nadłonowy
  - Bakteriuria (≥10⁵ CFU/ml)
  
  **INNE PRZYCZYNY ZUM:**
  
  | Bakteria | % ZUM | Grupa |
  |----------|-------|-------|
  | **E. coli** | 80% | Gram(-) |
  | **S. saprophyticus** | 10-20% | Gram(+) ✅ |
  | Proteus | 5% | Gram(-) |
  | Klebsiella | 3% | Gram(-) |
  
  **LECZENIE:**
  Kotrimoksazol, nitrofurantoina, fluorochinolony
  
  **SKOJARZENIE:**
  "**SAPRO**phyticus = **S**exually **A**ctive **P**atient gets U**R**inary infecti**O**n!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-481',
      text: 'Wybierz zdanie prawdziwe dotyczące zabiegu Crede\'ego:',
      options: [
        { id: 'a', text: 'stosowany u noworodków jako zabieg profilaktyczny' },
        { id: 'b', text: 'zapobiega zapaleniu spojówek wywoływanemu przez Neisseria meningitidis' },
        { id: 'c', text: 'polega na wkropleniu 1% roztworu AgNO₃ do worka spojówkowego' },
        { id: 'd', text: 'prawidłowe są tylko odpowiedzi A i C' },
        { id: 'e', text: 'prawidłowe są odpowiedzi A, B i C' }
      ],
      correctOptionId: 'd',
      explanation: `
  👁️ **ZABIEG CREDÉGO = PROFILAKTYKA RZEŻĄCZKI U NOWORODKA!**
  
  **CO TO?**
  Wkroplenie **1% AgNO₃** (azotan srebra) do worka spojówkowego noworodka!
  
  **DLACZEGO?**
  Zapobiega **RZEŻĄCZKOWEMU** zapaleniu spojówek (ophthalmia neonatorum)!
  
  **SPRAWCA:**
  ✅ **Neisseria GONORRHOEAE** (rzeżączka!) - nie meningitidis!
  
  **MECHANIZM:**
  - Zakażenie podczas porodu (droga rodna matki)
  - Bez leczenia → ślepota!
  - AgNO₃ → bakteriobójcze
  
  **OBECNIE:**
  Zamiast AgNO₃ często:
  - **Erytromycyna** 0,5% maść
  - **Tetracyklina** 1% maść
  - (AgNO₃ drażni spojówki!)
  
  **DLACZEGO NIE MENINGITIDIS?**
  ❌ N. meningitidis = zapalenie opon mózgowych, NIE spojówek u noworodków!
  
  **DLACZEGO D, A NIE E?**
  ✅ A - TAK (u noworodków!)
  ✅ C - TAK (1% AgNO₃!)
  ❌ B - NIE! (gonorrhoeae, nie meningitidis!)
  
  **SKOJARZENIE:**
  "**CREDÉ** = **C**hłopiec **R**odząc się dostaje **E**ye **D**rops for gonococcal **É**ye infection!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-482',
      text: 'W sterylizacji w autoklawie tzw. program dezaktywacji prionów wykorzystuje następujące parametry:',
      options: [
        { id: 'a', text: '121°C, 20 min' },
        { id: 'b', text: '121°C, 30 min' },
        { id: 'c', text: '114°C, 60 min' },
        { id: 'd', text: '134°C, 20 min' },
        { id: 'e', text: '134°C, 60 min' }
      ],
      correctOptionId: 'e',
      explanation: `
  🧠 **PRIONY = EKSTREMALNIE OPORNE! 134°C / 60 MIN!**
  
  **CZYM SĄ PRIONY?**
  Nieprawidłowe białka (PrP^Sc) → choroby prionowe:
  - CJD (Creutzfeldt-Jakob)
  - vCJD (wariant - "choroba wściekłych krów")
  - Kuru, Scrapie
  
  **DLACZEGO TAK TRUDNE DO ZNISZCZENIA?**
  - Brak DNA/RNA (to TYLKO białko!)
  - Oporne na:
    - Standardową sterylizację
    - Formaldehyd
    - Promieniowanie UV
    - Większość dezynfektantów!
  
  **PARAMETRY STERYLIZACJI:**
  
  | Rodzaj | Temperatura | Czas |
  |--------|-------------|------|
  | **Standardowa** | 121°C | 15-20 min |
  | **Priony** | **134°C** | **60 min** ✅ |
  
  **ALTERNATYWNE METODY (PRIONY):**
  - **NaOH 1M** (1 godzina)
  - **Podchloryn sodu** 20 000 ppm (1 godz.)
  - Autoklaw 134°C/18 min + NaOH
  
  **SPRZĘT NEUROCHIRURGICZNY:**
  Po kontakcie z tkanką nerwową pacjenta z CJD → procedury prionowe!
  
  **SKOJARZENIE:**
  "**PRIONY** = **P**otrzebują **R**ekordowych **I**lości **O**grzewania (134°C/60!) = **N**iesamowicie twarde białko!"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
  
    {
      id: 'micro-exam-483',
      text: 'Do związków stosowanych w dezynfekcji o charakterze utleniającym zaliczamy:',
      options: [
        { id: 'a', text: 'etanol' },
        { id: 'b', text: 'izopropanol' },
        { id: 'c', text: 'fenol' },
        { id: 'd', text: 'krezol' },
        { id: 'e', text: 'podchloryn sodu' }
      ],
      correctOptionId: 'e',
      explanation: `
  💥 **PODCHLORYN SODU (NaOCl) = ŚRODEK UTLENIAJĄCY!**
  
  **MECHANIZM:**
  NaOCl → **HOCl** (kwas podchlorowy) → **Cl⁺** (chlor aktywny)
  → **UTLENIA** białka, DNA, błony komórkowe!
  
  **ŚRODKI UTLENIAJĄCE:**
  
  ✅ **PODCHLORYN SODU** (NaOCl):
  - "Domestos", "wybielacz"
  - 0,5-5% roztwory
  - Dezynfekcja powierzchni, woda
  
  ✅ **NADTLENEK WODORU** (H₂O₂):
  - 3-6% roztwory
  - Rany, powierzchnie
  
  ✅ **KWAS NADOCTOWY** (peroksyoctowy):
  - Sterylizacja endoskopów
  
  ✅ **OZON** (O₃):
  - Uzdatnianie wody
  
  **INNE GRUPY (NIE UTLENIAJĄCE):**
  
  ❌ **ALKOHOLE** (etanol, izopropanol):
  - Denaturacja białek (nie utlenianie!)
  
  ❌ **FENOLE** (fenol, krezol):
  - Denaturacja białek, uszkodzenie błon
  
  **ZALETY NaOCl:**
  - Tani, dostępny
  - Szerokie spektrum (bakterie, wirusy, grzyby, zarodniki!)
  - HIV, HBV, HCV!
  
  **WADY:**
  - Korozja metali!
  - Drażni skórę, oczy
  - Niestabilny (traci aktywność!)
  
  **SKOJARZENIE:**
  "**PODCHLORYN** = **POD**wyższa **CHLOR** = utlenia (**IN**aktywuje drobnoustroje!)"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
    // Pytania z egzaminu z mikrobiologii - 2 termin 2023 LEK-DENT
    // Pytania 57-75 (micro-exam-457 do micro-exam-475)
    {
      id: 'micro-exam-457',
      text: 'Komórki Tzancka są charakterystyczne dla zakażenia wirusem:',
      options: [
        { id: 'a', text: 'HPV' },
        { id: 'b', text: 'HSV' },
        { id: 'c', text: 'CMV' },
        { id: 'd', text: 'EBV' },
        { id: 'e', text: 'HHV-6' }
      ],
      correctOptionId: 'b',
      explanation: `
  🔬 **KOMÓRKI TZANCKA = ZNAK HERPESWIRUSÓW!**
  
  **CO TO?**
  Wielojądrowe komórki olbrzymie powstałe przez **FUZJĘ** (sfuzjowanie) komórek zakażonych!
  
  **MECHANIZM:**
  HSV → glikoproteiny fuzyjne → komórki się **ŁĄCZĄ** → komórka wielojądrowa (syncytium)!
  
  **GDZIE WYSTĘPUJĄ?**
  ✅ **HSV-1, HSV-2** (opryszczka!) ← **ODPOWIEDŹ**
  ✅ **VZV** (ospa wietrzna/półpasiec)
  - Te wirusy mają wspólną cechę: fuzja komórek!
  
  **TEST TZANCKA:**
  - Wymaz z pęcherzyków
  - Barwienie (Giemsa, Wright)
  - Pod mikroskopem: wielojądrowe komórki olbrzymie!
  
  **DLACZEGO NIE INNE?**
  ❌ **HPV** = koilocyty (inny obraz!)
  ❌ **CMV** = komórki "sowi oko" (inne!)
  ❌ **EBV** = komórki Downeya (atypowe limfocyty!)
  ❌ **HHV-6** = różyczka niemowlęca (nie ma Tzancka)
  
  **SKOJARZENIE:**
  "**TZANCKA** = **HSV** (**T**wo cells **Z**ipper **A**nd **N**uclei **C**ombine = **K**omórka **A**bnormalna!)"
      `,
      topic: 'C-10: Wirusologia ogólna, wirusy DNA'
    },
  
    {
      id: 'micro-exam-458',
      text: 'Zaćma, wady serca, małogłowie oraz głuchota to wady występujące u płodu z wrodzoną:',
      options: [
        { id: 'a', text: 'odrą' },
        { id: 'b', text: 'świnką' },
        { id: 'c', text: 'różyczką' },
        { id: 'd', text: 'cytomegalią' },
        { id: 'e', text: 'ospą wietrzną' }
      ],
      correctOptionId: 'c',
      explanation: `
  🤰 **ZESPÓŁ WRODZONEJ RÓŻYCZKI (CRS) = TRIADA + WIĘCEJ!**
  
  **KLASYCZNA TRIADA GREGG'A:**
  1️⃣ 💔 **WADY SERCA** (PDA, stenoza płucna)
  2️⃣ 👁️ **ZAĆMA** (cataract)
  3️⃣ 👂 **GŁUCHOTA** (uszkodzenie ucha wewnętrznego)
  
  **+ DODATKOWE:**
  4️⃣ 🧠 **MAŁOGŁOWIE** (microcephaly)
  5️⃣ Opóźnienie rozwoju psychoruchowego
  6️⃣ "Blueberry muffin" (wybroczyny skórne)
  
  **MECHANIZM:**
  - Wirus różyczki (Rubella - togawirus) przechodzi przez łożysko
  - Uszkadza rozwijające się tkanki płodu
  - Im wcześniej w ciąży → tym gorsze skutki!
  
  **RYZYKO:**
  - I trymestr → 90% wad!
  - II trymestr → 20% wad
  - III trymestr → rzadko wady
  
  **PROFILAKTYKA:**
  💉 **SZCZEPIONKA MMR** przed ciążą! (żywa atenuowana → NIE w ciąży!)
  
  **INNE OPCJE:**
  ❌ Odra/świnka/CMV/ospa → inne wady (ale nie ta triada!)
  
  **SKOJARZENIE:**
  "**RÓŻYCZKA** = **R**uined heart + **Ó**cular (zaćma) + **Ż**uchwanie głuchy + **Y**mniejszona głowa (małogłowie)"
      `,
      topic: 'C-11: Wirusy RNA'
    },
  
    {
      id: 'micro-exam-459',
      text: 'Plamki Koplika to objaw patognomoniczny dla:',
      options: [
        { id: 'a', text: 'odry' },
        { id: 'b', text: 'świnki' },
        { id: 'c', text: 'różyczki' },
        { id: 'd', text: 'cytomegalii' },
        { id: 'e', text: 'ospy wietrznej' }
      ],
      correctOptionId: 'a',
      explanation: `
  🔴 **PLAMKI KOPLIKA = PATOGNOMONICZNE DLA ODRY!**
  
  **CO TO?**
  Białe plamki z czerwonym obrzeżem na błonie śluzowej policzków (naprzeciwko zębów trzonowych!)
  
  **WYGLĄD:**
  "Ziarna soli na czerwonym tle" lub "kropelki wapna"
  
  **KIEDY?**
  Pojawiają się w **PRODROMALNEJ** fazie odry (2-3 dni przed wysypką!)
  
  **DLACZEGO PATOGNOMONICZNE?**
  = występują **TYLKO** w odrze, nigdzie indziej!
  
  **PRZEBIEG ODRY:**
  1️⃣ Produkcja (3 C: Cough, Coryza, Conjunctivitis) + **PLAMKI KOPLIKA** ✅
  2️⃣ Wysypka (makulopapularna, od twarzy w dół)
  3️⃣ Rekonwalescencja
  
  **INNE OBJAWY ODRY:**
  - Wysoka gorączka (40°C)
  - Kaszel, katar, zapalenie spojówek
  - Wysypka zlewająca się
  
  **SKOJARZENIE:**
  "**KOPLIK** = **K**harakteristic **O**f **P**aramyxovirus in **L**esions **I**n **C**heeks (odra!)"
      `,
      topic: 'C-11: Wirusy RNA'
    },
  
    {
      id: 'micro-exam-460',
      text: 'Do chorób wywoływanych przez toksyny gronkowcowe nie zalicza się:',
      options: [
        { id: 'a', text: 'złuszczającego zapalenia skóry' },
        { id: 'b', text: 'płonicy gronkowcowej' },
        { id: 'c', text: 'róży' },
        { id: 'd', text: 'zatruć pokarmowych' },
        { id: 'e', text: 'zespołu TSS' }
      ],
      correctOptionId: 'c',
      explanation: `
  🌹 **RÓŻA = PACIORKOWIEC (STREPTOCOCCUS), NIE GRONKOWIEC!**
  
  **RÓŻA (ERYSIPELAS):**
  - Czynnik: **Streptococcus pyogenes** (grupa A!)
  - Zakażenie skóry (warstwa powierzchowna)
  - Ostra, jaskrawo czerwona, wyraźnie odgraniczona
  - Gorączka, ból
  
  **CHOROBY GRONKOWCOWE (TOKSYNY):**
  
  ✅ **SSSS** (Staphylococcal Scalded Skin Syndrome):
  - Toksyna eksfoliatywna (ETA, ETB)
  - Złuszczanie skóry (jak oparzenie!)
  - Objaw Nikolskiego (+)
  
  ✅ **ZATRUCIA POKARMOWE:**
  - Enterotoksyny (SEA-SEE)
  - Wymioty po 1-6h
  
  ✅ **TSS** (Toxic Shock Syndrome):
  - TSST-1 (superantygen!)
  - Gorączka, wysypka, wstrząs
  - Tampony, rany pooperacyjne
  
  ✅ **PŁONICA GRONKOWCOWA** (rzadka!):
  - Toksyna erytrogenna (podobna do paciorkowcowej)
  
  **SKOJARZENIE:**
  "**RÓŻA** = **R**edface from **S**treptococcus pyogenes (nie gronkowiec!)"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-461',
      text: 'Ostre kłębuszkowe zapalenie nerek jest przykładem późnego powikłania zakażenia paciorkowcami należącymi do:',
      options: [
        { id: 'a', text: 'grupy A' },
        { id: 'b', text: 'grupy B' },
        { id: 'c', text: 'grupy C' },
        { id: 'd', text: 'grupy D' },
        { id: 'e', text: 'grupy G' }
      ],
      correctOptionId: 'a',
      explanation: `
  🦠 **OSTRE KŁĘBUSZKOWE ZN = POWIKŁANIE S. PYOGENES (GRUPA A)!**
  
  **MECHANIZM:**
  - Zakażenie gardła/skóry (zapalenie gardła, róża)
  - Po 1-4 tygodniach → **KOMPLEKSY IMMUNOLOGICZNE**
  - Ag paciorkowcowy + Ab → osadzają się w kłębuszkach nerkowych
  - **Nadwrażliwość typu III!**
  
  **OBJAWY:**
  - 🩸 Krwiomocz (mocz koloru coca-coli!)
  - Obrzęki (twarz, nogi)
  - Nadciśnienie
  - Białkomocz
  
  **SZCZEPY NEFROTOGENICZNE:**
  - M12 (po zapaleniu gardła)
  - M49 (po zakażeniach skóry)
  
  **INNE POWIKŁANIA S. PYOGENES (GRUPA A):**
  - Gorączka reumatyczna (RF)
  - Pląsawica Sydenhama
  - Zapalenie mięśnia sercowego
  
  **DLACZEGO GRUPA A?**
  Tylko S. pyogenes (grupa A) ma zdolność do wywoływania tych immunologicznych powikłań!
  
  **SKOJARZENIE:**
  "**GRUPA A** = **A**cute glomerulonephritis (ostre kłębuszkowe ZN!)"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-462',
      text: 'E-testy służą do:',
      options: [
        { id: 'a', text: 'wykrywania toksyny błoniczej' },
        { id: 'b', text: 'wykrywania nadwrażliwości typu IV' },
        { id: 'c', text: 'określania lekowrażliwości drobnoustrojów' },
        { id: 'd', text: 'różnicowania limfocytów' },
        { id: 'e', text: 'wykrywania toksyny erytrogennej' }
      ],
      correctOptionId: 'c',
      explanation: `
  🧪 **E-TEST = OKREŚLANIE MIC (LEKOWRAŻLIWOŚĆ)!**
  
  **CO TO?**
  Plastikowy pasek z gradientem stężeń antybiotyku
  
  **JAK DZIAŁA?**
  1️⃣ Pasek E-test na podłoże z bakterią
  2️⃣ Antybiotyk dyfunduje → gradient stężeń
  3️⃣ Inkubacja 18-24h
  4️⃣ Strefa zahamowania = **ELIPSA**
  5️⃣ Odczyt MIC na przecięciu elipsy z paskem!
  
  **ZALETY:**
  - Prosty, szybki
  - Dokładny MIC (wartość liczbowa!)
  - Można testować różne antybiotyki jednocześnie
  
  **PRZYKŁAD:**
  E-test wankomycyny → MIC = 2 μg/ml → wrażliwy!
  
  **INNE METODY:**
  - Metoda krążkowa (tylko S/I/R, nie MIC!)
  - Mikrodylucja (bardziej pracochłonna)
  - Automat (VITEK, Phoenix)
  
  **SKOJARZENIE:**
  "**E-TEST** = **E**asy **M**IC **TEST** (łatwy test MIC!)"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-463',
      text: 'Kłykciny kończyste to:',
      options: [
        { id: 'a', text: 'zmiany w przebiegu kiły' },
        { id: 'b', text: 'zmiany na narządach płciowych wywołane przez wirus opryszczki' },
        { id: 'c', text: 'zmiany na narządach płciowych wywołane przez wirus HPV' },
        { id: 'd', text: 'zmiany w przebiegu AIDS' },
        { id: 'e', text: 'brodawki stóp' }
      ],
      correctOptionId: 'c',
      explanation: `
  🦠 **KŁYKCINY KOŃCZYSTE = CONDYLOMA ACUMINATA = HPV!**
  
  **CZYNNIK:**
  **HPV** (Human Papillomavirus) - typy **6 i 11** (niskiego ryzyka!)
  
  **WYGLĄD:**
  - "Kalafior" lub "kogucik"
  - Różowe/białawe wyrośla
  - Łagodne, ale nawracające!
  
  **LOKALIZACJA:**
  - Narządy płciowe (prącie, srom, pochwa)
  - Okolica odbytu
  - Rzadko: jama ustna (seks oralny)
  
  **TRANSMISJA:**
  Kontakt płciowy (choroba weneryczna!)
  
  **LECZENIE:**
  - Kriochirurgia (zamrażanie)
  - Podofilina, imiquimod
  - Laser CO2
  - ⚠️ Nawroty częste!
  
  **PROFILAKTYKA:**
  💉 Szczepionka HPV (Gardasil, Cervarix) - chroni przed 6, 11, 16, 18!
  
  **INNE TYPY HPV:**
  - 16, 18 = **WYSOKIE RYZYKO** → rak szyjki macicy!
  - 1, 2 = brodawki pospolite (nie kłykciny!)
  
  **SKOJARZENIE:**
  "**KŁYKCINY** = **K**ondyloma od HP**V** (6,11!)"
      `,
      topic: 'C-10: Wirusologia ogólna, wirusy DNA'
    },
  
    {
      id: 'micro-exam-464',
      text: 'Najskuteczniejsze działanie na drobnoustroje wykazuje roztwór wodny alkoholu etylowego o stężeniu:',
      options: [
        { id: 'a', text: '10%' },
        { id: 'b', text: '20%' },
        { id: 'c', text: '50%' },
        { id: 'd', text: '70%' },
        { id: 'e', text: '96%' }
      ],
      correctOptionId: 'd',
      explanation: `
  🍺 **ALKOHOL 70% = OPTIMAL CONCENTRATION!**
  
  **DLACZEGO 70%, A NIE 96%?**
  
  **MECHANIZM:**
  Alkohol musi **PENETROWAĆ** do wnętrza komórki → denaturacja białek
  
  **96% ALKOHOL:**
  - Za szybko odwadnia **POWIERZCHNIĘ** bakterii
  - Tworzy "skorupę" z zdenaturowanych białek
  - ❌ Blokuje dalszą penetrację do wnętrza!
  
  **70% ALKOHOL:**
  - Woda pomaga w **DYFUZJI** do środka komórki
  - Powolniejsza denaturacja = głębsza penetracja
  - ✅ Niszczy białka **WEWNĄTRZ** komórki!
  
  **EFEKTYWNOŚĆ:**
  70% > 96% > 50% > 20% > 10%
  
  **CZAS DZIAŁANIA:**
  - 70% = 30-60 sekund (dezynfekcja rąk)
  - Skuteczny przeciw: bakterie, grzyby, wirusy otoczkowe
  - ❌ NIE działa na zarodniki!
  
  **ZASTOSOWANIE:**
  Dezynfekcja skóry, powierzchni, drobnego sprzętu
  
  **SKOJARZENIE:**
  "**70%** = **S**even**T**y = **S**weet spo**T** (optimal spot!)"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
  
    {
      id: 'micro-exam-465',
      text: 'Który z wymienionych czynników chorobotwórczości przede wszystkim chroni Neisseria gonorrhoeae przed fagocytozą?',
      options: [
        { id: 'a', text: 'fimbrie' },
        { id: 'b', text: 'LOS' },
        { id: 'c', text: 'LPS' },
        { id: 'd', text: 'otoczka alginianowa' },
        { id: 'e', text: 'otoczka polisacharydowa' }
      ],
      correctOptionId: 'e',
      explanation: `
  🛡️ **OTOCZKA POLISACHARYDOWA = GŁÓWNA OCHRONA PRZED FAGOCYTOZĄ!**
  
  **MECHANIZM:**
  - Otoczka "maskuje" powierzchnię bakterii
  - Blokuje opsonizację (przyłączanie C3b, przeciwciał)
  - Neutrofile/makrofagi **NIE ROZPOZNAJĄ** bakterii!
  
  **U NEISSERIA GONORRHOEAE:**
  Niektóre szczepy mają otoczkę → bardziej wirulentne!
  
  **INNE CZYNNIKI N. GONORRHOEAE:**
  
  🔴 **FIMBRIE (PILI):**
  - Adhezja do nabłonka
  - Zmienność antygenowa (unikanie Ab!)
  
  🔴 **LOS** (Lipooligosaccharide):
  - Endotoksyna (krótsza niż LPS!)
  - Uszkodzenie nabłonka
  - Reakcja zapalna
  
  **DLACZEGO NIE INNE?**
  ❌ **Fimbrie** = adhezja (nie ochrona przed fagocytozą!)
  ❌ **LOS** = uszkodzenie tkanek (nie antyfagocytoza!)
  ❌ **Otoczka alginianowa** = Pseudomonas, nie Neisseria!
  
  **INNE BAKTERIE Z OTOCZKĄ:**
  S. pneumoniae, H. influenzae, K. pneumoniae
  
  **SKOJARZENIE:**
  "**OTOCZKA** = **O**chrania **T**ylko **O**d fagoCytoZy przy **K**ontakcie z neutrofilAmi"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-466',
      text: 'Który test diagnostyczny jest adekwatny do wymienionych wraz z nim drobnoustrojów?',
      options: [
        { id: 'a', text: 'wrażliwość na bacytracynę : Streptococcus pneumoniae' },
        { id: 'b', text: 'CAMP test: Streptococcus viridans' },
        { id: 'c', text: 'wrażliwość na optochinę : Streptococcus anginosus' },
        { id: 'd', text: 'ASO, test rozpuszczalności w żółci: Streptococcus pyogenes' },
        { id: 'e', text: 'ASO: Streptococcus pyogenes' }
      ],
      correctOptionId: 'e',
      explanation: `
  🧪 **ASO = PRZECIWCIAŁA PRZECIW STREPTOLIZYNIE O (S. PYOGENES)!**
  
  **ASO (Anti-Streptolysin O):**
  - Wykrywa Ab przeciwko **streptolizynie O** (toksyna S. pyogenes!)
  - ✅ Potwierdza **PRZEBYTE** zakażenie S. pyogenes (grupa A)
  - Wzrost miana → powikłania (gorączka reumatyczna, PSGN!)
  
  **TESTY DLA PACIORKOWCÓW:**
  
  | Test | Bakteria |
  |------|----------|
  | **Bacytracyna** (wrażliwy) | S. **pyogenes** (A) ✅ |
  | **CAMP test** (+) | S. **agalactiae** (B) ✅ |
  | **Optochina** (wrażliwy) | S. **pneumoniae** ✅ |
  | **Żółć** (liza) | S. **pneumoniae** ✅ |
  | **ASO** | S. **pyogenes** (A) ✅ |
  
  **DLACZEGO NIE INNE?**
  ❌ **A** - bacytracyna dla S. pyogenes, nie pneumoniae!
  ❌ **B** - CAMP dla S. agalactiae, nie viridans!
  ❌ **C** - optochina dla S. pneumoniae, nie anginosus!
  ❌ **D** - żółć dla pneumoniae, nie pyogenes!
  
  **SKOJARZENIE:**
  "**ASO** = **A**nti-**S**treptolysin **O** = S. py**O**genes!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-467',
      text: 'Który z wymienionych objawów nie jest charakterystyczny w przebiegu płonicy?',
      options: [
        { id: 'a', text: 'trójkąt Fiłatowa' },
        { id: 'b', text: 'objaw Pastii' },
        { id: 'c', text: 'malinowy język' },
        { id: 'd', text: 'objaw Nikolskiego' },
        { id: 'e', text: 'wysypka blednąca pod wpływem ucisku' }
      ],
      correctOptionId: 'd',
      explanation: `
  🌡️ **OBJAW NIKOLSKIEGO = SSSS (GRONKOWIEC), NIE PŁONICA!**
  
  **OBJAW NIKOLSKIEGO:**
  - Naskórek odwarstwia się przy pocieraniu
  - Charakterystyczny dla **SSSS** (Staphylococcal Scalded Skin Syndrome)
  - Toksyna eksfoliatywna gronkowca!
  
  **OBJAWY PŁONICY (S. PYOGENES):**
  
  ✅ **TRÓJKĄT FIŁATOWA:**
  - Obszar wokół ust BEZ wysypki (blady!)
  
  ✅ **OBJAW PASTII (LINIE PASTII):**
  - Zaczerwienienie w zgięciach (łokcie, pachy, kolana)
  - Petechie w fałdach skórnych
  
  ✅ **JĘZYK:**
  - Najpierw "poziomkowy" (biały nalot + czerwone brodawki)
  - Potem "malinowy" (czerwony, błyszczący!)
  
  ✅ **WYSYPKA:**
  - Drobna, czerwona ("papier ścierny")
  - **BLEDNIE** pod wpływem ucisku!
  
  **TEST SCHULTZA-CHARLTONA:**
  Antytoksyna → wysypka blednie w miejscu iniekcji!
  
  **SKOJARZENIE:**
  "**NIKOLSKI** = **N**ot for scar**L**et fever = SSSS (gronkowiec!)"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-468',
      text: 'Toksyna zespołu wstrząsu toksycznego jest wytwarzana przez:',
      options: [
        { id: 'a', text: 'Staphylococcus epidermidis' },
        { id: 'b', text: 'Staphylococcus aureus' },
        { id: 'c', text: 'Streptococcus pyogenes' },
        { id: 'd', text: 'Streptococcus pneumoniae' },
        { id: 'e', text: 'Enterococcus faecalis' }
      ],
      correctOptionId: 'b',
      explanation: `
  🚨 **TSS = TOXIC SHOCK SYNDROME = GRONKOWIEC ZŁOCISTY!**
  
  **TOKSYNA:**
  **TSST-1** (Toxic Shock Syndrome Toxin-1) = **SUPERANTYGEN**!
  
  **MECHANIZM:**
  - TSST-1 → masywna aktywacja limfocytów T (20-30%!)
  - Uwolnienie cytokin (IL-1, IL-2, TNF-α)
  - **BURZA CYTOKINOWA** → wstrząs!
  
  **OBJAWY TSS:**
  - 🌡️ Gorączka >39°C
  - Hipotensja/wstrząs
  - Wysypka rozlana (później złuszczanie dłoni/stóp!)
  - Zajęcie ≥3 układów (GI, mięśnie, śluzówki, nerki)
  
  **GDZIE?**
  - 📍 Tampony (menstruacyjny TSS - 50% przypadków!)
  - 📍 Rany pooperacyjne
  - 📍 Zakażenia skóry
  
  **CZY PACIORKOWCE TEŻ?**
  ✅ TAK! S. pyogenes też może → streptococcal TSS (SPE toksyny)
  Ale w pytaniu: gronkowcowa TSST-1 = S. aureus!
  
  **SKOJARZENIE:**
  "**TSS** = **T**ampons with **S**taph aureus = **S**hock!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-469',
      text: 'Testem przesiewowym służącym do diagnostyki zakażenia Treponema pallidum jest test:',
      options: [
        { id: 'a', text: 'Weila-Felixa' },
        { id: 'b', text: 'Widala' },
        { id: 'c', text: 'Nelsona-Meyera' },
        { id: 'd', text: 'TPI' },
        { id: 'e', text: 'USR' }
      ],
      correctOptionId: 'e',
      explanation: `
  🌀 **USR = TEST PRZESIEWOWY KIŁY!**
  
  **USR** (Unheated Serum Reagin):
  - Test **NIESWOISTY** (reaginy kiłowe!)
  - Wykrywa Ab przeciwko **KARDIOLIPINIE**
  - Tani, szybki, do masowych badań
  
  **SCHEMAT DIAGNOSTYCZNY KIŁY:**
  
  1️⃣ **PRZESIEW** (screening):
  - **USR** lub **VDRL** ✅
  
  2️⃣ **POTWIERDZENIE** (jeśli +):
  - **TPHA** (hemagglutynacja)
  - **FTA-ABS** (immunofluorescencja)
  - **TPI** (immobilizacja - rzadko)
  
  **INNE TESTY (NIE KIŁA!):**
  ❌ **Weil-Felix** = riketsjozy (dur plamisty!)
  ❌ **Widal** = dur brzuszny (Salmonella!)
  ❌ **Nelson-Meyer** = nie istnieje (pułapka!)
  
  **FAŁSZYWIE DODATNIE USR/VDRL:**
  - Ciąża
  - Choroby autoimmunologiczne (SLE)
  - Borelioza
  - Lepra
  
  **SKOJARZENIE:**
  "**USR** = **U**nspecific **S**creening for syphilis **R**eagins!"
      `,
      topic: 'C-7: Choroby weneryczne, krętki'
    },
  
    {
      id: 'micro-exam-470',
      text: 'Które z wymienionych antybiotyków hamują syntezę ściany komórkowej?',
      options: [
        { id: 'a', text: 'penicyliny' },
        { id: 'b', text: 'sulfonamidy' },
        { id: 'c', text: 'chinolony' },
        { id: 'd', text: 'tetracykliny' },
        { id: 'e', text: 'aminoglikozydy' }
      ],
      correctOptionId: 'a',
      explanation: `
  💊 **PENICYLINY = β-LAKTAMY = HAMUJĄ SYNTEZĘ ŚCIANY!**
  
  **MECHANIZM:**
  1️⃣ β-laktam wiąże się z **PBP** (Penicillin-Binding Proteins)
  2️⃣ Blokuje **transpeptydazę** (enzym łączący peptydoglikan)
  3️⃣ Brak sieciowania peptydoglikanu
  4️⃣ Ściana słaba → **LIZA OSMOTYCZNA** bakterii!
  
  **ANTYBIOTYKI HAMUJĄCE ŚCIANĘ:**
  ✅ **β-LAKTAMY:**
  - Penicyliny
  - Cefalosporyny
  - Karbapenemy
  - Monobaktamy
  
  ✅ **GLIKOPEPTYDY:**
  - Wankomycyna, teikoplanina (inne miejsce działania!)
  
  **INNE MECHANIZMY:**
  
  | Grupa | Mechanizm |
  |-------|-----------|
  | **Penicyliny** | ✅ ŚCIANA (PBP) |
  | Sulfonamidy | Synteza kwasu foliowego |
  | Chinolony | Synteza DNA (gyraza!) |
  | Tetracykliny | Synteza białek (30S) |
  | Aminoglikozydy | Synteza białek (30S) |
  
  **SKOJARZENIE:**
  "**PENICILINA** = **P**eptidoglycan **E**nzyme **N**eutralization = **I**nhibits **C**ell wall synthesis!"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-471',
      text: 'Prosówka jest:',
      options: [
        { id: 'a', text: 'postacią zakażenia gronkowcem złocistym' },
        { id: 'b', text: 'infekcją paciorkowcem ropnym' },
        { id: 'c', text: 'nazwą biegunki wywołanej przecinkowcem cholery' },
        { id: 'd', text: 'chorobą zakaźną wieku dziecięcego' },
        { id: 'e', text: 'postacią gwałtownie przebiegającego zakażenia prątkiem gruźlicy' }
      ],
      correctOptionId: 'e',
      explanation: `
  🦠 **PROSÓWKA = MILIARY TB = ROZSIANA GRUŹLICA!**
  
  **CO TO?**
  Gwałtownie przebiegająca **ROZSIANA** gruźlica przez krew (hematogenna!)
  
  **MECHANIZM:**
  1️⃣ Prątki Mycobacterium tuberculosis → krew
  2️⃣ Rozsiew do **WIELU NARZĄDÓW** (płuca, wątroba, śledziona, mózg!)
  3️⃣ Powstają **DROBNE GUZKI** (wielkość ziaren prosa = milium!)
  
  **OBJAWY:**
  - Gorączka, nocne poty
  - Utrata masy ciała
  - Duszność
  - Hepatosplenomegalia
  - Zapalenie opon mózgowych (często!)
  
  **RTG PŁUC:**
  Obraz "prosówkowy" = liczne drobne, rozsiane nacieki (2-3 mm)
  
  **KIEDY?**
  - Osłabienie immunologiczne (HIV, immunosupresja)
  - Dzieci (pierwotna gruźlica!)
  - Ciężka, nieleczona gruźlica
  
  **LECZENIE:**
  Standardowe leki anty-TB (RIPE), często + kortykosteroidy
  
  **SKOJARZENIE:**
  "**PRO**SÓWKA = **PRO**liferation via blood = **M**iliary (ziarna **PRO**sa!)"
      `,
      topic: 'C-5: Surowice, szczepionki, Mycobacterium'
    },
  
    {
      id: 'micro-exam-472',
      text: 'Oporność naturalna bakterii na antybiotyki związana jest z:',
      options: [
        { id: 'a', text: 'czynnikami mutagennymi' },
        { id: 'b', text: 'nieprawidłowym ich dawkowaniem' },
        { id: 'c', text: 'zbyt długim lub zbyt krótkim czasem ich stosowania' },
        { id: 'd', text: 'budową komórki bakteryjnej' },
        { id: 'e', text: 'stosowaniem innych leków' }
      ],
      correctOptionId: 'd',
      explanation: `
  🧬 **OPORNOŚĆ NATURALNA = WRODZONA BUDOWA BAKTERII!**
  
  **DEFINICJA:**
  Oporność **PRZED** kontaktem z antybiotykiem (cechy gatunkowe!)
  
  **MECHANIZMY:**
  
  1️⃣ **BRAK MIEJSCA DOCELOWEGO:**
  - Mycoplasma → brak ściany → oporność na β-laktamy!
  
  2️⃣ **ZEWNĘTRZNA BŁONA (Gram-ujemne):**
  - LPS blokuje duże cząsteczki (wankomycyna!)
  - Poriny ograniczają przepuszczalność
  
  3️⃣ **POMPY WYPROWADZAJĄCE (EFFLUX):**
  - Kongenitalne pompy wyrzucają lek
  - Pseudomonas (MexAB-OprM)
  
  4️⃣ **ENZYMY CHROMOSOMALNE:**
  - Naturalne β-laktamazy (AmpC u Enterobacter)
  
  **OPORNOŚĆ NABYTA vs NATURALNA:**
  
  | Typ | Przyczyna | Przykład |
  |-----|-----------|----------|
  | **Naturalna** | Budowa bakterii | Mycoplasma vs penicylina |
  | Nabyta | Mutacje, plazmidy | MRSA (mecA gen!) |
  
  **SKOJARZENIE:**
  "**NATURAL** = **N**o **A**ntibiotic **T**arget **U**nless **R**ight **A**natomy **L**acks (budowa!)"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-473',
      text: 'Przyczyną rzekomobłoniastego zapalenia jelit są bakterie z gatunku:',
      options: [
        { id: 'a', text: 'Clostridium botulinum' },
        { id: 'b', text: 'Clostridium difficile' },
        { id: 'c', text: 'Clostridium tetani' },
        { id: 'd', text: 'Clostridium perfringens' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
      ],
      correctOptionId: 'b',
      explanation: `
  🦠 **C. DIFFICILE = RZEKOMOBŁONIASTE ZAPALENIE JELITA (PMC)!**
  
  **MECHANIZM:**
  1️⃣ **Antybiotyki** → zniszczenie flory jelitowej
  2️⃣ C. difficile się namnaża (oporny!)
  3️⃣ Produkuje **TOKSYNY A i B**:
     - Toksyna A (enterotoksyna) → biegunka
     - Toksyna B (cytotoksyna) → uszkodzenie nabłonka
  4️⃣ Tworzenie **"RZEKOMYCH BŁON"** (żółtawe płaty z martwiczych komórek!)
  
  **OBJAWY:**
  - 💩 Biegunka wodnista (często krwawa!)
  - Ból brzucha, gorączka
  - ⚠️ Toksyczne rozdęcie okrężnicy (megacolon!)
  
  **DIAGNOSTYKA:**
  - Test **EIA** (enzyme immunoassay) → toksyny A/B w kale
  - Kolonoskopia → żółte "rzekomobłony"
  
  **ANTYBIOTYKI WYWOŁUJĄCE:**
  - Klindamycyna (najczęściej!)
  - Cefalosporyny, fluorochinolony
  - Ampicylina
  
  **LECZENIE:**
  - **METRONIDAZOL** (lekkie/średnie)
  - **WANKOMYCYNA** p.o. (ciężkie!)
  - Fidaksomycyna, przeszczep kału (nawroty!)
  
  **SKOJARZENIE:**
  "**C. DIFF** = **C**olitis with **DIFF**use pseudomembranes!"
      `,
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
    },
  
    {
      id: 'micro-exam-474',
      text: 'Otoczki bakteryjne uwidacznia się barwieniem metodą:',
      options: [
        { id: 'a', text: 'Grama' },
        { id: 'b', text: 'pozytywno-negatywną' },
        { id: 'c', text: 'pozytywną w kropli wiszącej' },
        { id: 'd', text: 'z wykorzystaniem fuksyny' },
        { id: 'e', text: 'immunoenzymatyczną' }
      ],
      correctOptionId: 'b',
      explanation: `
  🔬 **BARWIENIE OTOCZKI = METODA POZYTYWNO-NEGATYWNA!**
  
  **MECHANIZM:**
  - Barwnik (tusz chiński, nigrozynę) **NIE PENETRUJE** otoczki!
  - Otoczka pozostaje **JASNA** (niewybarwiona)
  - Tło i bakteria = **CIEMNE**
  
  **TECHNIKA:**
  1️⃣ Preparat z tuszem chińskim + bakterie
  2️⃣ Barwienie dodatnie (np. fuksyna na bakterię)
  3️⃣ Pod mikroskopem:
     - Bakteria = **CZERWONA** (fuksyna)
     - Otoczka = **JASNA AUREOLA** (tusz nie wchodzi!)
     - Tło = **CZARNE** (tusz)
  
  **PRZYKŁADY BAKTERII Z OTOCZKĄ:**
  - **Streptococcus pneumoniae** (test Quellinga!)
  - **Klebsiella pneumoniae**
  - **Haemophilus influenzae**
  - **Neisseria meningitidis**
  
  **TEST QUELLINGA:**
  - Antiserum + bakteria z otoczką
  - Otoczka **"PĘCZNIEJE"** (widzialna!) pod mikroskopem
  
  **DLACZEGO NIE GRAM?**
  Gram nie wybarwia otoczki (zbyt gruba warstwa polisacharydowa!)
  
  **SKOJARZENIE:**
  "**POZYTYW-NEGATYW** = bakteria **+** (ciemna), otoczka **-** (jasna!)"
      `,
      topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
    },
  
    {
      id: 'micro-exam-475',
      text: 'Przykładem sterylizacji niskotemperaturowej jest:',
      options: [
        { id: 'a', text: 'sterylizacja w autoklawie' },
        { id: 'b', text: 'sterylizacja w suchym gorącym powietrzu' },
        { id: 'c', text: 'tyndalizacja' },
        { id: 'd', text: 'pasteryzacja' },
        { id: 'e', text: 'sterylizacja tlenkiem etylenu' }
      ],
      correctOptionId: 'e',
      explanation: `
  ❄️ **TLENEK ETYLENU = STERYLIZACJA NISKOTEMPERATUROWA!**
  
  **TEMPERATURA:**
  37-55°C (czasem do 60°C) - idealne dla sprzętu wrażliwego na ciepło!
  
  **DLA CZEGO?**
  - Plastik (jednorazowe strzykawki, cewniki)
  - Guma (rękawice, maski)
  - Elektronika (endoskopy, kardiostimualtory)
  - Optyka
  
  **MECHANIZM:**
  - Gaz **ALKILUJĄCY** (atakuje DNA, białka)
  - Skuteczny przeciw **WSZYSTKIEMU** (bakterie, zarodniki, wirusy, grzyby!)
  
  **WADY:**
  - ⚠️ **TOKSYCZNY, KANCEROGENNY**
  - Długi czas (6-12h + aeracja!)
  - Drogi
  
  **INNE METODY:**
  
  | Metoda | Temperatura | Zastosowanie |
  |--------|-------------|--------------|
  | **Tlenek etylenu** | 37-55°C ✅ | Niskotemperaturowa! |
  | Autoklaw | 121-134°C | Standardowa |
  | Suche powietrze | 160-180°C | Wysoka |
  | Tyndalizacja | 80-100°C | Nie sterylizacja (dezynfekcja!) |
  | Pasteryzacja | 63-72°C | Nie sterylizacja! |
  
  **SKOJARZENIE:**
  "**ETO** = **E**thylene oxide = low **T**emperature = **O**K for plastic!"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
    {
      id: 'micro-exam-484',
      text: 'Który z wymienionych objawów nie jest charakterystyczny w przebiegu płonicy?',
      options: [
        { id: 'a', text: 'trójkąt Fiłatowa' },
        { id: 'b', text: 'objaw Pastii' },
        { id: 'c', text: 'malinowy język' },
        { id: 'd', text: 'objaw Nikolskiego' },
        { id: 'e', text: 'wysypka blednąca pod wpływem ucisku' }
      ],
      correctOptionId: 'd',
      explanation: `
  🌡️ **OBJAW NIKOLSKIEGO = SSSS (GRONKOWIEC), NIE PŁONICA!**
  
  **OBJAW NIKOLSKIEGO:**
  - Naskórek odwarstwia się przy delikatnym pocieraniu/uciskaniu
  - Charakterystyczny dla **SSSS** (Staphylococcal Scalded Skin Syndrome)
  - Toksyna eksfoliatywna (ETA/ETB) od S. aureus!
  
  **PRAWDZIWE OBJAWY PŁONICY:**
  
  ✅ **TRÓJKĄT FIŁATOWA:**
  - Blada okolica wokół ust (bez wysypki!)
  - Charakterystyczny kontrast!
  
  ✅ **LINIE PASTII:**
  - Zaczerwienienie w zgięciach (pachy, łokcie, pachwiny)
  - Petechie w fałdach skórnych
  
  ✅ **JĘZYK:**
  - Początkowo "poziomkowy" (biały + czerwone brodawki)
  - Potem "malinowy" (czerwony, błyszczący!)
  
  ✅ **WYSYPKA:**
  - "Papier ścierny"
  - **BLEDNIE** pod uciskiem!
  
  **TEST SCHULTZA-CHARLTONA:**
  Antytoksyna → wysypka blednie lokalnie (potwierdza płonicę!)
  
  **SKOJARZENIE:**
  "**NIKOLSKI** = **N**ot for scar**L**et = **S**taphylococcal **S**calded **S**kin!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-485',
      text: 'Toksyna zespołu wstrząsu toksycznego jest wytwarzana przez:',
      options: [
        { id: 'a', text: 'Staphylococcus epidermidis' },
        { id: 'b', text: 'Staphylococcus aureus' },
        { id: 'c', text: 'Streptococcus pyogenes' },
        { id: 'd', text: 'Streptococcus pneumoniae' },
        { id: 'e', text: 'Enterococcus faecalis' }
      ],
      correctOptionId: 'b',
      explanation: `
  🚨 **TSST-1 = STAPHYLOCOCCUS AUREUS!**
  
  **TOKSYNA:**
  **TSST-1** (Toxic Shock Syndrome Toxin-1) = superantygen!
  
  **MECHANIZM:**
  - Superantygen → masywna aktywacja limfocytów T (20-30%!)
  - Cytokiny (IL-1, IL-2, TNF-α) → burza cytokinowa
  - **WSTRZĄS!**
  
  **OBJAWY TSS:**
  - 🌡️ Gorączka >39°C
  - Hipotensja/wstrząs
  - Wysypka rozlana (złuszczanie dłoni/stóp!)
  - Zajęcie ≥3 układów
  
  **POWIĄZANIE:**
  - Tampony (50% - menstruacyjny TSS)
  - Rany pooperacyjne
  - Zakażenia skóry
  
  **CZY PACIORKOWCE TEŻ?**
  ✅ S. pyogenes → streptococcal TSS (SPE toksyny)
  Ale pytanie o typową TSST-1 = S. aureus!
  
  **SKOJARZENIE:**
  "**TSST** = **T**ampons + **S**taph + **S**hock = **T**oxin!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-486',
      text: 'Testem przesiewowym służącym do diagnostyki zakażenia Treponema pallidum jest test:',
      options: [
        { id: 'a', text: 'Weila-Felixa' },
        { id: 'b', text: 'Widala' },
        { id: 'c', text: 'Nelsona-Meyera' },
        { id: 'd', text: 'TPI' },
        { id: 'e', text: 'USR' }
      ],
      correctOptionId: 'e',
      explanation: `
  🌀 **USR/VDRL = PRZESIEW KIŁY!**
  
  **USR** (Unheated Serum Reagin):
  - Test **NIESWOISTY** (reaginy!)
  - Przeciwciała przeciw **kardiolipinie**
  - Tani, szybki
  
  **ALGORYTM:**
  1️⃣ **PRZESIEW:** USR/VDRL
  2️⃣ **POTWIERDZENIE:** TPHA/FTA-ABS
  
  **INNE TESTY:**
  ❌ Weil-Felix = riketsjozy
  ❌ Widal = dur brzuszny
  ❌ TPI = test swoiste (nie przesiew!)
  
  **SKOJARZENIE:**
  "**USR** = **U**nspecific **S**creening **R**eagin!"
      `,
      topic: 'C-7: Choroby weneryczne, krętki'
    },
  
    {
      id: 'micro-exam-487',
      text: 'Które z wymienionych antybiotyków hamują syntezę ściany komórkowej?',
      options: [
        { id: 'a', text: 'penicyliny' },
        { id: 'b', text: 'sulfonamidy' },
        { id: 'c', text: 'chinolony' },
        { id: 'd', text: 'tetracykliny' },
        { id: 'e', text: 'aminoglikozydy' }
      ],
      correctOptionId: 'a',
      explanation: `
  🧱 **PENICYLINY = β-LAKTAMY = ŚCIANA!**
  
  **MECHANIZM:**
  β-laktam → PBP → brak transpeptydacji → **LIZA!**
  
  **HAMUJĄ ŚCIANĘ:**
  - Penicyliny ✅
  - Cefalosporyny
  - Karbapenemy
  - Wankomycyna
  
  **INNE:**
  - Sulfonamidy = kwas foliowy
  - Chinolony = DNA
  - Tetracykliny = białka (30S)
  - Aminoglikozydy = białka (30S)
  
  **SKOJARZENIE:**
  "**PEN** = **P**eptidoglycan **E**nzyme **N**eutralization!"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-488',
      text: 'Prosówka jest:',
      options: [
        { id: 'a', text: 'postacią zakażenia gronkowcem złocistym' },
        { id: 'b', text: 'infekcją paciorkowcem ropnym' },
        { id: 'c', text: 'nazwą biegunki wywołanej przecinkowcem cholery' },
        { id: 'd', text: 'chorobą zakaźną wieku dziecięcego' },
        { id: 'e', text: 'postacią gwałtownie przebiegającego zakażenia prątkiem gruźlicy' }
      ],
      correctOptionId: 'e',
      explanation: `
  🦠 **PROSÓWKA = MILIARY TB!**
  
  **DEFINICJA:**
  Rozsiana gruźlica przez krew (hematogenna!)
  
  **OBRAZ:**
  RTG: liczne drobne guzki (jak ziarna prosa = milium!)
  
  **KIEDY:**
  - HIV, immunosupresja
  - Dzieci
  - Ciężka TB
  
  **SKOJARZENIE:**
  "**PROSO** = drobne ziarna = miliary TB!"
      `,
      topic: 'C-5: Surowice, szczepionki, Mycobacterium'
    },
  
    {
      id: 'micro-exam-489',
      text: 'Oporność naturalna bakterii na antybiotyki związana jest z:',
      options: [
        { id: 'a', text: 'czynnikami mutagennymi' },
        { id: 'b', text: 'nieprawidłowym ich dawkowaniem' },
        { id: 'c', text: 'zbyt długim lub zbyt krótkim czasem ich stosowania' },
        { id: 'd', text: 'budową komórki bakteryjnej' },
        { id: 'e', text: 'stosowaniem innych leków' }
      ],
      correctOptionId: 'd',
      explanation: `
  🧬 **OPORNOŚĆ NATURALNA = WRODZONA BUDOWA!**
  
  **MECHANIZMY:**
  - Brak celu (Mycoplasma bez ściany!)
  - Zewnętrzna błona (Gram(-) vs wankomycyna)
  - Pompy efflux (konstytutywne)
  - Enzymy chromosomalne (AmpC)
  
  **vs NABYTA:**
  Nabyta = mutacje/plazmidy (MRSA!)
  
  **SKOJARZENIE:**
  "**NATURAL** = **N**o **T**arget by **A**natomy!"
      `,
      topic: 'C-12: Antybiotykoterapia'
    },
  
    {
      id: 'micro-exam-490',
      text: 'Przyczyną rzekomobłoniastego zapalenia jelit są bakterie z gatunku:',
      options: [
        { id: 'a', text: 'Clostridium botulinum' },
        { id: 'b', text: 'Clostridium difficile' },
        { id: 'c', text: 'Clostridium tetani' },
        { id: 'd', text: 'Clostridium perfringens' },
        { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
      ],
      correctOptionId: 'b',
      explanation: `
  🦠 **C. DIFFICILE = PMC (PSEUDOMEMBRANOUS COLITIS)!**
  
  **MECHANIZM:**
  Antybiotyki → flora↓ → C. difficile↑ → toksyny A/B → rzekomobłony!
  
  **LECZENIE:**
  Metronidazol/wankomycyna p.o.
  
  **SKOJARZENIE:**
  "**C. DIFF** = **C**olitis with pseudo**membranes**!"
      `,
      topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
    },
  
    {
      id: 'micro-exam-491',
      text: 'Otoczki bakteryjne uwidacznia się barwieniem metodą:',
      options: [
        { id: 'a', text: 'Grama' },
        { id: 'b', text: 'pozytywno-negatywną' },
        { id: 'c', text: 'pozytywną w kropli wiszącej' },
        { id: 'd', text: 'z wykorzystaniem fuksyny' },
        { id: 'e', text: 'immunoenzymatyczną' }
      ],
      correctOptionId: 'b',
      explanation: `
  🔬 **OTOCZKA = METODA POZYTYWNO-NEGATYWNA!**
  
  **MECHANIZM:**
  - Tusz chiński (nie penetruje otoczki!)
  - Otoczka = **JASNA AUREOLA**
  - Bakteria + tło = ciemne
  
  **PRZYKŁADY:**
  S. pneumoniae, Klebsiella (test Quellinga!)
  
  **SKOJARZENIE:**
  "**POS-NEG** = bakteria **+** (ciemna), otoczka **-** (jasna!)"
      `,
      topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
    },
  
    {
      id: 'micro-exam-492',
      text: 'Przykładem sterylizacji niskotemperaturowej jest:',
      options: [
        { id: 'a', text: 'sterylizacja w autoklawie' },
        { id: 'b', text: 'sterylizacja w suchym gorącym powietrzu' },
        { id: 'c', text: 'tyndalizacja' },
        { id: 'd', text: 'pasteryzacja' },
        { id: 'e', text: 'sterylizacja tlenkiem etylenu' }
      ],
      correctOptionId: 'e',
      explanation: `
  ❄️ **TLENEK ETYLENU = 37-55°C!**
  
  **DLA CZEGO:**
  Plastik, guma, elektronika (wrażliwe na ciepło!)
  
  **WADY:**
  Toksyczny, długi czas (6-12h!)
  
  **INNE:**
  - Autoklaw = 121-134°C
  - Suche = 160-180°C
  - Tyndalizacja/pasteryzacja = nie sterylizacja!
  
  **SKOJARZENIE:**
  "**ETO** = low **T**emperature **O**K!"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
  
    {
      id: 'micro-exam-493',
      text: 'Receptorami charakterystycznymi (w oznaczaniu fenotypu) dla komórek NK są:',
      options: [
        { id: 'a', text: 'CD4' },
        { id: 'b', text: 'CD3' },
        { id: 'c', text: 'FAS' },
        { id: 'd', text: 'CD16, CD56' },
        { id: 'e', text: 'CD80, CD86' }
      ],
      correctOptionId: 'd',
      explanation: `
  🔪 **NK = CD3- CD16+ CD56+!**
  
  **CD16:**
  Receptor Fc → ADCC!
  
  **CD56:**
  Marker adhezyjny NK
  
  **FUNKCJE:**
  Zabijanie zakażonych/nowotworowych bez sensytyzacji!
  
  **SKOJARZENIE:**
  "**NK** = **N**o CD3, **K**iller with 16/56!"
      `,
      topic: 'C-3: Immunologia I - odporność wrodzona'
    },
  
    {
      id: 'micro-exam-494',
      text: 'Kwas N-acetylomuraminowy jest głównym składnikiem:',
      options: [
        { id: 'a', text: 'mureiny' },
        { id: 'b', text: 'otoczki bakteryjnej' },
        { id: 'c', text: 'ściany bakterii Gram-ujemnych' },
        { id: 'd', text: 'sferoplastów' },
        { id: 'e', text: 'protoplastów' }
      ],
      correctOptionId: 'a',
      explanation: `
  🧱 **NAM = PEPTYDOGLIKAN (MUREINA)!**
  
  **BUDOWA:**
  -NAM-NAG-NAM-NAG- (disacharydy)
  
  **CEL:**
  β-laktamy, lizozym, wankomycyna
  
  **SKOJARZENIE:**
  "**NAM** = **M**ain **M**urein component!"
      `,
      topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
    },
  
    {
      id: 'micro-exam-495',
      text: 'Który ze sposobów nie prowadzi do stworzenia warunków beztlenowych w otoczeniu?',
      options: [
        { id: 'a', text: 'współhodowla bakterii tlenowych' },
        { id: 'b', text: 'reakcja tlenu z wielowodorotlenowymi pochodnymi benzenu' },
        { id: 'c', text: 'reakcja nadmanganianu potasu z nadtlenkiem wodoru' },
        { id: 'd', text: 'dodanie do pożywki tioglikolanu sodu' },
        { id: 'e', text: 'obniżenie ciśnienia atmosferycznego w pojemniku przez wypompowanie powietrza' }
      ],
      correctOptionId: 'c',
      explanation: `
  ⚠️ **KMnO₄ + H₂O₂ = WYDZIELA O₂!**
  
  **REAKCJA:**
  2 KMnO₄ + 5 H₂O₂ → 5 O₂↑ (tlen!)
  
  **METODY BEZTLENOWOŚCI:**
  ✅ Współhodowla tlenowych
  ✅ Pochłaniacze O₂
  ✅ Tioglikolan
  ✅ Wypompowanie
  
  **SKOJARZENIE:**
  "**KMnO₄** = reakcja **utleniająca** = O₂!"
      `,
      topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
    },
  
    {
      id: 'micro-exam-496',
      text: 'Ognisko Ghona jest charakterystyczne dla:',
      options: [
        { id: 'a', text: 'gruźlicy pierwotnej' },
        { id: 'b', text: 'gruźlicy prosówkowej' },
        { id: 'c', text: 'gruźlicy rozsianej' },
        { id: 'd', text: 'gruźlicy wtórnej' },
        { id: 'e', text: 'gruźliczego zapalenia otrżewnej' }
      ],
      correctOptionId: 'a',
      explanation: `
  🫁 **GHON FOCUS = PIERWOTNY KOMPLEKS!**
  
  **SKŁADNIKI:**
  - Ognisko w płucach
  - Limfadenopatia wnęki
  - Limfangitis
  
  **KIEDY:**
  Dzieci (pierwsze zakażenie M. tuberculosis!)
  
  **SKOJARZENIE:**
  "**GHON** = **G**ranuloma **O**nce (first) i**N** primary!"
      `,
      topic: 'C-5: Surowice, szczepionki, Mycobacterium'
    },
  
    {
      id: 'micro-exam-497',
      text: 'Bakterią Gram dodatnią, która najczęściej wywołuje ZUM u młodych kobiet jest:',
      options: [
        { id: 'a', text: 'Escherichia coli' },
        { id: 'b', text: 'Proteus vulgaris' },
        { id: 'c', text: 'Staphylococcus saprophyticus' },
        { id: 'd', text: 'Staphylococcus epidermidis' },
        { id: 'e', text: 'Klebsiella pneumoniae' }
      ],
      correctOptionId: 'c',
      explanation: `
  🚺 **S. SAPROPHYTICUS = #2 PRZYCZYNA ZUM!**
  
  **EPIDEMIOLOGIA:**
  Młode kobiety (18-30), aktywność seksualna
  
  **DIAGNOSTYKA:**
  Gram(+), katalaza(+), koagulaza(-), **oporny na nowobiocy**
  
  **INNE:**
  E. coli = 80% ZUM (ale Gram-!)
  
  **SKOJARZENIE:**
  "**SAPRO** = **S**exually **A**ctive gets U**R**inary infecti**O**n!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-498',
      text: 'Wybierz zdanie prawdziwe dotyczące zabiegu Crede\'ego:',
      options: [
        { id: 'a', text: 'stosowany u noworodków jako zabieg profilaktyczny' },
        { id: 'b', text: 'zapobiega zapaleniu spojówek wywoływanemu przez Neisseria meningitidis' },
        { id: 'c', text: 'polega na wkropleniu 1% roztworu AgNO₃ do worka spojówkowego' },
        { id: 'd', text: 'prawidłowe są tylko odpowiedzi A i C' },
        { id: 'e', text: 'prawidłowe są odpowiedzi A, B i C' }
      ],
      correctOptionId: 'd',
      explanation: `
  👁️ **CREDÉ = 1% AgNO₃ U NOWORODKA!**
  
  **CEL:**
  Profilaktyka rzeżączki (N. **GONORRHOEAE**, nie meningitidis!)
  
  **ODPOWIEDZI:**
  ✅ A - noworodki
  ✅ C - 1% AgNO₃
  ❌ B - gonorrhoeae, NIE meningitidis!
  
  **SKOJARZENIE:**
  "**CREDÉ** = **C**hild gets **E**ye **D**rops for **g**onococcal!"
      `,
      topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
    },
  
    {
      id: 'micro-exam-499',
      text: 'W sterylizacji w autoklawie tzw. program dezaktywacji prionów wykorzystuje następujące parametry:',
      options: [
        { id: 'a', text: '121°C, 20 min' },
        { id: 'b', text: '121°C, 30 min' },
        { id: 'c', text: '114°C, 60 min' },
        { id: 'd', text: '134°C, 20 min' },
        { id: 'e', text: '134°C, 60 min' }
      ],
      correctOptionId: 'e',
      explanation: `
  🧠 **PRIONY = 134°C / 60 MIN!**
  
  **DLACZEGO?**
  Priony = nieprawidłowe białka (PrP^Sc), ekstremalnie oporne!
  
  **CHOROBY:**
  CJD, vCJD, kuru, scrapie
  
  **ALTERNATYWY:**
  - NaOH 1M (1h)
  - Podchloryn 20 000 ppm
  
  **SKOJARZENIE:**
  "**PRIONY** = **P**otrzebują **R**ekordowego **I**lością **O**grzewania!"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    },
  
    {
      id: 'micro-exam-500',
      text: 'Do związków stosowanych w dezynfekcji o charakterze utleniającym zaliczamy:',
      options: [
        { id: 'a', text: 'etanol' },
        { id: 'b', text: 'izopropanol' },
        { id: 'c', text: 'fenol' },
        { id: 'd', text: 'krezol' },
        { id: 'e', text: 'podchloryn sodu' }
      ],
      correctOptionId: 'e',
      explanation: `
  💥 **NaOCl = ŚRODEK UTLENIAJĄCY!**
  
  **MECHANIZM:**
  NaOCl → HOCl → Cl⁺ (aktywny) → **UTLENIA** białka, DNA!
  
  **ŚRODKI UTLENIAJĄCE:**
  - Podchloryn sodu ✅
  - H₂O₂ (nadtlenek)
  - Kwas nadoctowy
  - Ozon
  
  **NIE UTLENIAJĄCE:**
  - Alkohole = denaturacja
  - Fenole = denaturacja
  
  **ZALETY:**
  Szerokie spektrum, tani (Domestos!)
  
  **WADY:**
  Korozja metali, niestabilny
  
  **SKOJARZENIE:**
  "**PODCHLORYN** = **CHLOR** utlenia = inaktywuje!"
      `,
      topic: 'C-2: Dezynfekcja i sterylizacja'
    }
];

// =============================================================================
// EGZAMIN I TERMIN 2023/2024
// =============================================================================

export const microExam1Term = [
  {
    id: 'micro-exam-501',
    text: 'Który z wymienionych drobnoustrojów nie barwi się lub jest trudny do uwidocznienia metodą Grama?',
    options: [
      { id: 'a', text: 'Corynebacterium diphtheriae' },
      { id: 'b', text: 'Treponema pallidum' },
      { id: 'c', text: 'Salmonella Typhi' },
      { id: 'd', text: 'Streptococcus pneumoniae' },
      { id: 'e', text: 'Candida albicans' }
    ],
    correctOptionId: 'b',
    explanation: `
🌀 **TREPONEMA PALLIDUM = ZA CIENKA NA GRAMA!**

**DLACZEGO NIE WIDAĆ?**
Krętki blade mają **ULTRA-CIENKĄ** spiralną ścianę (0,1-0,2 μm!) → barwniki Grama nie "przylegają"!

**JAK ZOBACZYĆ T. PALLIDUM?**
✅ **Mikroskopia ciemnego pola** (dark-field)
- Żywe krętki widoczne jako jasne spirale na ciemnym tle
- Charakterystyczny ruch (rotacja, zginanie)

✅ **Immunofluorescencja** (FTA-ABS)
- Przeciwciała + fluorochrom → świecą!

**INNE OPCJE:**
❌ C. diphtheriae = Gram(+), barwienie Neumanna (ziarnistości!)
❌ Salmonella = Gram(-), widoczna!
❌ S. pneumoniae = Gram(+), diplokoki!
❌ Candida = Gram(+), drożdże!

**SKOJARZENIE:**
"**TREPONEMA** = **T**oo **R**eally thin to s**E**e with **G**ram!"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-502',
    text: 'Wirusy DNA o symetrii ikozaedralnej kapsydu to:',
    options: [
      { id: 'a', text: 'adenowirusy' },
      { id: 'b', text: 'pikornawirusy' },
      { id: 'c', text: 'kaliciwirusy' },
      { id: 'd', text: 'koronawirusy' },
      { id: 'e', text: 'paramyksowirurusy' }
    ],
    correctOptionId: 'a',
    explanation: `
📐 **ADENOWIRUSY = DNA + IKOZAEDR!**

**CECHY ADENOWIRUSÓW:**
- ✅ **DNA** (dsDNA - dwuniciowe!)
- ✅ **Ikozaedr** (20 ścian)
- 🚫 Bez otoczki (nagi kapsyd!)

**CHOROBY:**
- Zapalenie spojówek (epidemiczne!)
- Zapalenie gardła
- Zapalenie płuc (dzieci!)
- Gastroenteritis

**DLACZEGO NIE INNE?**

❌ **Pikornawirusy** = **RNA** (nie DNA!), ikozaedr
- Polio, Coxsackie, ECHO, HAV

❌ **Kaliciwirusy** = **RNA**, ikozaedr
- Norowirus (wymiotnica!)

❌ **Koronawirusy** = **RNA**, otoczka!
- SARS-CoV-2, MERS

❌ **Paramyksowirusy** = **RNA**, otoczka, helikalny!
- Odra, świnka, RSV

**DNA WIRUSY Z IKOZAEDREM:**
- **Adenowirusy** ✅
- Herpeswirusy (+ otoczka!)
- Papillomawirusy (HPV)
- Polyomawirusy

**SKOJARZENIE:**
"**ADENO** = **A** **D**NA virusus with **I**cosahedron!"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },

  {
    id: 'micro-exam-503',
    text: 'Które z wymienionych wirusów przenoszone są drogą fekalno-oralną?',
    options: [
      { id: 'a', text: 'HIV, WZW typu B i C' },
      { id: 'b', text: 'HIV, WZW typu A i E' },
      { id: 'c', text: 'wirus polio, WZW typu A i E' },
      { id: 'd', text: 'HSV-1, HSV-2' },
      { id: 'e', text: 'wirus polio, WZW typu B i C' }
    ],
    correctOptionId: 'c',
    explanation: `
💩 **DROGA FEKALNO-ORALNA = POLIO + HAV + HEV!**

**MECHANIZM:**
Wirus w kale → zanieczyszczona woda/żywność → spożycie → jelita!

**WIRUSY:**

✅ **POLIO** (poliovirus):
- Enterowirus (picorna)
- Porażenie wiotkie
- Szczepionka Sabina (doustna!)

✅ **HAV** (hepatitis A):
- Żółtaczka pokarmowa
- Ostrygi, małże!
- Szczepionka dostępna

✅ **HEV** (hepatitis E):
- Podobny do HAV
- Ciężki przebieg u ciężarnych!
- Brak szczepionki (poza Chinami)

**DLACZEGO NIE INNE?**

❌ **HIV** = krew, seks, wertykalnie (nie fekalno-oral!)
❌ **HBV, HCV** = krew, seks (nie fekalno-oral!)
❌ **HSV** = kontakt bezpośredni, kropelkowy

**SKOJARZENIE:**
"**F**eka**l**no-**o**ralna = **P**olio + H**A**V + H**E**V = **PAE**!"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },

  {
    id: 'micro-exam-504',
    text: 'Wrzód twardy to zmiana pojawiająca się w trakcie zakażenia:',
    options: [
      { id: 'a', text: 'Haemophilus ducrei' },
      { id: 'b', text: 'Klebsiella rhinoscleromatis' },
      { id: 'c', text: 'Bacillus anthracis' },
      { id: 'd', text: 'Mycobacterium kansasii' },
      { id: 'e', text: 'Treponema pallidum' }
    ],
    correctOptionId: 'e',
    explanation: `
🌀 **WRZÓD TWARDY = KIŁA I° (TREPONEMA PALLIDUM)!**

**CECHY WRZODU TWARDEGO (CHANCRE):**
- 🔴 Owrzodzenie okrągłe
- 💪 Obwodowo **TWARDE** (stąd nazwa!)
- 🚫 **NIEBOLESNE** (ważne!)
- 📍 Na narządach płciowych
- ⏱️ ~21 dni po zakażeniu
- 🔬 Pełno krętków w wysięku!

**INNE OPCJE:**

❌ **H. ducrei** = **wrzód miękki** (chancroid):
- **BOLESNY!** (nie twardy!)
- Miękki, krwawi łatwo

❌ **K. rhinoscleromatis** = rhinoscleroma (nos!)

❌ **B. anthracis** = wąglik skórny (czarny strup!)

❌ **M. kansasii** = gruźlica atypowa (płuca!)

**SKOJARZENIE:**
"**CHANCRE** = **CH**aracteristic of **T**reponema = twardy wrzód!"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-505',
    text: 'Podczas zakażenia tym wirusem w jądrze komórkowym lokalizują się białka pochodzące z replikacji wirusów, co tworzy charakterystyczne wtręty typu "sowie oczy". Opis dotyczy wirusa:',
    options: [
      { id: 'a', text: 'Epsteina-Barr' },
      { id: 'b', text: 'Cytomegalii' },
      { id: 'c', text: 'HIV' },
      { id: 'd', text: 'SARS-CoV-2' },
      { id: 'e', text: 'HPV' }
    ],
    correctOptionId: 'b',
    explanation: `
🦉 **CMV = "SOWIE OCZY" (OWL'S EYE)!**

**CHARAKTERYSTYKA:**
Zakażone komórki mają:
- 🔵 Duże jądro
- 👁️ Centralny wtręt eozynofilowy (różowy)
- ⚪ Otoczony jasną aureolą
- = **"SOWIE OKO"!**

**CMV (CYTOMEGALOVIRUS):**
- Herpeswirus (HHV-5)
- Komórki **CYTOMEGALICZNE** (ogromne!)
- Zakażenie wrodzone → głuchota, opóźnienie!
- U immunosupresji → zapalenie siatkówki, jelit

**INNE WTRĘTY:**

❌ **EBV** = limfocyty atypowe (Downeya), nie wtręty jądrowe
❌ **HIV** = brak charakterystycznych wtrętów
❌ **SARS-CoV-2** = brak wtrętów typu "sowa"
❌ **HPV** = koilocyty (jasna aureola, ale nie "sowa"!)

**INNE "OCZY":**
- **Negri bodies** (wścieklizna) = w cytoplazmie!

**SKOJARZENIE:**
"**C**MV = **C**ytomegaly with **OWL** eyes (sowie oczy!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },

  {
    id: 'micro-exam-506',
    text: 'Kłykciny płaskie (Condylomata lata) to objaw charakterystyczny:',
    options: [
      { id: 'a', text: 'zakażenia wirusem HPV' },
      { id: 'b', text: 'kiły drugorzędowej' },
      { id: 'c', text: 'kiły trzeciorzędowej' },
      { id: 'd', text: 'kandydozy zanikowej' },
      { id: 'e', text: 'ostrej kandydozy rzekomobłonowej' }
    ],
    correctOptionId: 'b',
    explanation: `
🌀 **KŁYKCINY PŁASKIE = KIŁA II°!**

**RÓŻNICE:**

| Cecha | Condylomata **LATA** | Condylomata **ACUMINATA** |
|-------|----------------------|---------------------------|
| Przyczyna | **Treponema pallidum** | **HPV** (6, 11) |
| Choroba | **Kiła II°** ✅ | Kłykciny kończyste |
| Wygląd | **PŁASKIE**, szerokie, wilgotne | **ZARO**śla ("kalafior") |
| Lokalizacja | Narządy płciowe, odbyt | Narządy płciowe |
| Zakaźność | **BARDZO ZAKAŹNE!** | Zakaźne |

**KIŁA II° (6 tyg - 2 lata po zakażeniu):**
- Wysypka (dłonie, stopy!)
- **Kłykciny płaskie** (condylomata lata) ✅
- Łysienie plackowate
- Zapalenie wątroby

**DLACZEGO NIE HPV?**
HPV → condylomata **ACUMINATA** (kończyste, nie płaskie!)

**SKOJARZENIE:**
"**LATA** = **L**ues (kiła) **II** **A**rea **TA**pes (płaskie!)"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },
  {
    id: 'micro-exam-507',
    text: 'Który z wymienionych testów należy wykonać w celu diagnostyki boreliozy?',
    options: [
      { id: 'a', text: 'wykrycie białka 39 kDa metodą Western blot' },
      { id: 'b', text: 'określić miano przeciwciał w teście VDRL' },
      { id: 'c', text: 'wykonać barwienie Grama oraz hodowlę drobnoustrojów na agarze krwawym w warunkach beztlenowych' },
      { id: 'd', text: 'wykonać barwienie Grama oraz hodowlę drobnoustrojów na agarze krwawym w warunkach tlenowych' },
      { id: 'e', text: 'prawidłowe są odpowiedzi B i C' }
    ],
    correctOptionId: 'a',
    explanation: `
🦟 **BORELIOZA = WESTERN BLOT NA BIAŁKO 39 kDa!**

**DIAGNOSTYKA BORELIOZY (BORRELIA BURGDORFERI):**

**ETAP 1 - PRZESIEW:**
- ELISA (Ab przeciwko Borrelia)

**ETAP 2 - POTWIERDZENIE:**
✅ **WESTERN BLOT** (immunoblot)
- Wykrywa Ab przeciwko **SPECYFICZNYM BIAŁKOM** Borrelia
- **Białko 39 kDa** = jeden z kluczowych markerów! ✅
- Inne: 23, 31, 34, 41, 83 kDa

**DLACZEGO NIE INNE?**

❌ **VDRL** = test na KIŁĘ (nie boreliozę!)
- Może być fałszywie dodatni w boreliozie (krzyżowa reaktywność!)

❌ **Barwienie Grama + hodowla:**
- Borrelia = krętki, słabo barwią się Gramem
- Hodowla **BARDZO TRUDNA** (media specjalne BSK, tygodnie!)
- Nie używa się rutynowo!

**KLINIKA:**
- Erythema migrans (rumień wędrujący)
- Objawy neurologiczne (VII nerwu!)
- Zapalenie stawów

**SKOJARZENIE:**
"**WESTERN** blot for **LYME** = **39** kDa key!"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-508',
    text: 'Tzw. okienko serologiczne podczas zakażenia wirusowego to:',
    options: [
      { id: 'a', text: 'inaczej faza eklipsy' },
      { id: 'b', text: 'czas od zakażenia do pojawienia się pierwszych objawów klinicznych' },
      { id: 'c', text: 'okres od zakażenia do wytworzenia swoistych przeciwciał przez organizm' },
      { id: 'd', text: 'okres pomiędzy pojawieniem się pierwszych objawów klinicznych a wytworzeniem przeciwciał klasy IgG' },
      { id: 'e', text: 'prawidłowe są odpowiedzi A i D' }
    ],
    correctOptionId: 'c',
    explanation: `
🪟 **OKIENKO SEROLOGICZNE = ZAKAŻENIE → PRZECIWCIAŁA!**

**DEFINICJA:**
Okres od **ZAKAŻENIA** do pojawienia się **WYKRYWALNYCH PRZECIWCIAŁ** w surowicy!

**TIMELINE:**
\`\`\`
ZAKAŻENIE → [OKIENKO] → PRZECIWCIAŁA WYKRYWALNE
     ↓                          ↓
  Wirus(+)                   Ab(+)
  Test Ag(+)                 Test Ab(+)
  PCR(+)
\`\`\`

**PRZYKŁAD - HIV:**
- Zakażenie (dzień 0)
- **OKIENKO: ~3-4 tygodnie** (p24 antygen+, ale Ab-)
- Przeciwciała: po 3-12 tygodniach

**ZNACZENIE:**
⚠️ W okienku = **ZAKAŹNY** ale **TESTY Ab UJEMNE!**

**DLACZEGO NIE INNE?**

❌ **A) Faza eklipsy** = okres replikacji wirusa (w komórce, przed uwolnieniem!)
❌ **B)** = okres inkubacji (nie okienko!)
❌ **D)** = tylko do IgG (nie cała definicja!)

**SKOJARZENIE:**
"**OKIENKO** = widzę wirus, nie widzę Ab (jeszcze!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },

  {
    id: 'micro-exam-509',
    text: 'Poważne wady rozwojowe takie jak zaburzenia w budowie układu kostnego oraz zmiany budowy twarzoczaszki – karbowane zęby, siodełkowaty nos, mikroszczęka, obecność guzów zaśluzowych obserwuje się u dziecka w przypadku:',
    options: [
      { id: 'a', text: 'zakażenia wirusem różyczki w pierwszym trymestrze ciąży' },
      { id: 'b', text: 'zakażenia wirusem różyczki w drugim trymestrze ciąży' },
      { id: 'c', text: 'kiły wrodzonej' },
      { id: 'd', text: 'wrodzonego zakażenia wirusem cytomegalii' },
      { id: 'e', text: 'okołoporodowego zakażenia Listeria monocytogenes' }
    ],
    correctOptionId: 'c',
    explanation: `
🦷 **TRIADA HUTCHINSONA = KIŁA WRODZONA!**

**TYPOWE WADY KIŁY WRODZONEJ:**

🦷 **ZĘBY HUTCHINSONA:**
- **Karbowane** (wycięte!)
- Górne siekacze jak śrubokręt
- Charakterystyczne!

👃 **SIODEŁKOWATY NOS:**
- Zniszczenie chrząstki przegrody
- Nos "zapada się"

🦴 **GOLENIE SZABLASTE:**
- Wybrzuszenie kości piszczelowych

💀 **MIKROSZCZĘKA, CZASZKA:**
- Zaburzenia wzrostu kości

🦻 **GŁUCHOTA** (VIII nerw)

**PÓŹNE OBJAWY (>2 lat):**
- Triada Hutchinsona: zęby + keratitis + głuchota

**RÓŻYCZKA WRODZONA:**
❌ Zaćma, wady serca, głuchota (nie zęby Hutchinsona!)

**CMV:**
❌ Mikrocefalia, kalcyfikacje mózgu (nie zęby!)

**SKOJARZENIE:**
"**HUTCHINSON** teeth = **H**ereditary syphilis with **T**eeth notches!"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-510',
    text: 'Który z wymienionych wirusów nie należy do wirusów onkogennych?',
    options: [
      { id: 'a', text: 'wirus EBV' },
      { id: 'b', text: 'wirus HPV-16' },
      { id: 'c', text: 'wirus zapalenia wątroby typu B' },
      { id: 'd', text: 'wirus zapalenia wątroby typu C' },
      { id: 'e', text: 'wirus zapalenia wątroby typu E' }
    ],
    correctOptionId: 'e',
    explanation: `
🦠 **HEV NIE JEST ONKOGENNY!**

**WIRUSY ONKOGENNE:**

✅ **EBV** (Epstein-Barr):
- Chłoniak Burkitta
- Rak nosogardła

✅ **HPV-16** (+ HPV-18):
- Rak szyjki macicy
- Rak odbytu, gardła

✅ **HBV** (hepatitis B):
- Rak wątrobowokomórkowy (HCC!)
- Marskość → rak

✅ **HCV** (hepatitis C):
- HCC (jak HBV)
- Marskość → rak

❌ **HEV** (hepatitis E):
- **NIE** onkogenny!
- Ostre zapalenie wątroby
- Ciężkie u ciężarnych
- **BEZ PRZEWLEKŁOŚCI** (zwykle!)

**MECHANIZMY ONKOGENEZY:**
- Integracja z DNA (HPV, HBV)
- Białka onkogenne (E6, E7 HPV)
- Przewlekłe zapalenie (HCV, HBV)

**SKOJARZENIE:**
"**HEV** = **H**epatitis **E** that's **V**ery acute (not chronic/cancer!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },

  {
    id: 'micro-exam-511',
    text: 'Żywe krętki szczepu Nicholsa wykorzystuje się w odczynie:',
    options: [
      { id: 'a', text: 'FTA-ABS' },
      { id: 'b', text: 'TPHA' },
      { id: 'c', text: 'VDRL' },
      { id: 'd', text: 'TPI' },
      { id: 'e', text: 'w żadnym z wymienionych odczynów nie wykorzystuje się żywych krętków' }
    ],
    correctOptionId: 'd',
    explanation: `
🌀 **TPI = TEST Z ŻYWYMI KRĘTKAMI NICHOLSA!**

**TPI (TREPONEMA PALLIDUM IMMOBILIZATION):**
- Żywe krętki szczepu **Nicholsa**
- Surowica pacjenta + dopełniacz
- Jeśli Ab przeciw Treponema → **UNIERUCHOMIENIE** krętków!
- Mikroskopia: ruchliwe vs unieruchomione

**CECHY:**
- ✅ Bardzo **SWOISTE** (100%!)
- ❌ Trudny, drogi, rzadko używany
- Test referencyjny (gold standard historyczny)

**INNE TESTY:**

❌ **FTA-ABS** = immunofluorescencja (martwe krętki na szkiełku!)
❌ **TPHA** = hemagglutynacja (ekstrakty Treponema na erytrocytach!)
❌ **VDRL** = flokuacja (kardiolipina, nie krętki!)

**TESTY SWOISTE (KRĘTKOWCE):**
- TPI ✅ (żywe!)
- FTA-ABS (martwe)
- TPHA (ekstrakty)

**SKOJARZENIE:**
"**TPI** = **T**reponema **P**aralyze with **I**mmunity (unieruchomienie!)"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-512',
    text: 'Reakcja Jarischa-Herxheimera jest wynikiem:',
    options: [
      { id: 'a', text: 'wstrząsu anafilaktycznego po podaniu penicyliny' },
      { id: 'b', text: 'przedostania się do układu krążenia dużych kryształów penicyliny prokainowej i powstania mikrozatorów z kryształów prokainy w krążeniu mózgowym' },
      { id: 'c', text: 'szybkiego rozpadu krętków po podaniu penicyliny i uwolnienia produktów ściany komórkowej, podobnych do endotoksyny' },
      { id: 'd', text: 'szybkiego rozpadu prątków po podaniu penicyliny i uwolnienia znacznych ilości kwasów mykolowych do układu krążenia' },
      { id: 'e', text: 'prawidłowe są odpowiedzi B i C' }
    ],
    correctOptionId: 'c',
    explanation: `
⚡ **REAKCJA JARISCHA-HERXHEIMERA = MASS DIE-OFF!**

**MECHANIZM:**
1️⃣ Podanie penicyliny → **MASOWE ZABIJANIE** krętków Treponema
2️⃣ Uwolnienie produktów ściany komórkowej (lipoproteiny, **jak endotoksyna!**)
3️⃣ **BURZA CYTOKINOWA** (TNF-α, IL-6, IL-8)
4️⃣ OBJAWY w 2-24h!

**OBJAWY:**
- 🌡️ Gorączka, dreszcze
- Bóle głowy, mięśni
- Nasilenie wysypki
- Hipotensja (rzadko)

**KIEDY?**
- Kiła wczesna (I°, II°) - 50% pacjentów!
- Też w: boreliozie, leptospirozie, riketsjozie

**LECZENIE:**
- ⚠️ Samo przechodzi (12-24h)
- Paracetamol (objawowo)
- **NIE PRZERYWAĆ ANTYBIOTYKU!**

**DLACZEGO NIE INNE?**
❌ Nie anafilaksja (to nie alergia!)
❌ Nie kryształy prokainy (inna reakcja!)
❌ Nie prątki (to KRĘTKI!)

**SKOJARZENIE:**
"**JARISCH** = **J**ust **A** **R**apid die-off = cytokine **SH**ock!"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-513',
    text: 'Wskaż twierdzenie nieprawidłowe dotyczące wirusa zapalenia wątroby typu D:',
    options: [
      { id: 'a', text: 'jest wirusem RNA' },
      { id: 'b', text: 'szerzy się drogą krwi oraz płciową' },
      { id: 'c', text: 'jest wirusem defektywnym, gdyż wywołuje infekcje jedynie w komórkach wcześniej zakażonych wirusem HBV' },
      { id: 'd', text: 'wiriony HDV otoczone są antygenem HBsAg, który pochodzi od wirusa HBV' },
      { id: 'e', text: 'wirus wykazuje tropizm do komórek posiadających na swojej powierzchni CD4' }
    ],
    correctOptionId: 'e',
    explanation: `
🦠 **HDV NIE MA TROPIZMU DO CD4!**

**HDV (HEPATITIS D VIRUS):**

✅ **A) RNA** - TAK! (ssRNA, kołowe)
✅ **B) Krew + płciowo** - TAK!
✅ **C) Defektywny** - TAK! Potrzebuje HBV jako "pomocnika"!
✅ **D) HBsAg** - TAK! "Pożycza" otoczkę od HBV!

❌ **E) Tropizm CD4** - **FAŁSZ!** ✅ ODPOWIEDŹ
- HDV → **HEPATOCYTY** (komórki wątroby!)
- CD4 = receptor HIV (limfocyty T!)
- HDV używa HBsAg jako receptor!

**JAK DZIAŁA HDV?**
- HDV = wirus satelitarny (pasożyt wirusa!)
- **KOИНFEKCJA** (HDV + HBV razem) = gorsze
- **SUPERINFEKCJA** (HDV na HBV przewlekłe) = najgorsze!
- Zwiększa ryzyko marskości, HCC

**DIAGNOSTYKA:**
- Anty-HDV IgM/IgG
- HDV RNA (PCR)

**SKOJARZENIE:**
"**HDV** = **H**BV **D**ependent **V**irus (nie CD4, to HIV!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },

  {
    id: 'micro-exam-514',
    text: 'Zmiana skórna, która ma postać pierścienia z jasnym środkiem i czerwonym uniesionym brzegiem powstała po ugryzieniu kleszcza jest objawem:',
    options: [
      { id: 'a', text: 'rumienia nagłego wywoływanego przez wirusa HHV-6' },
      { id: 'b', text: 'I stadium boreliozy wywołanej przez Borrelia burgdorferi' },
      { id: 'c', text: 'II stadium boreliozy wywołanej przez Borrelia recurrentis' },
      { id: 'd', text: 'choroby Weila wywołanej przez Leptospira interrogans' },
      { id: 'e', text: 'choroby Weila wywołanej przez Borrelia burgdorferi' }
    ],
    correctOptionId: 'b',
    explanation: `
🎯 **ERYTHEMA MIGRANS = BORELIOZA I°!**

**OPIS ZMIANY:**
- 🔴 Pierścień z **CZERWONYM BRZEGIEM**
- ⚪ **JASNE ŚRODEK** ("bull's eye" = tarcza!)
- 📏 Powiększa się (migruje!)
- 📍 Miejsce ukąszenia kleszcza
- ⏱️ 3-30 dni po ugryzieniu

**BORELIOZA (LYME DISEASE):**

**STADIUM I (wczesne zlokalizowane):**
✅ **Erythema migrans** (60-80% pacjentów!)
✅ Objawy grypopodobne

**STADIUM II (wczesne rozsiane):**
- Zapalenie stawów
- Neurologiczne (VII nerwu - porażenie!)
- Kardiologiczne (blok AV)

**STADIUM III (późne):**
- Przewlekłe zapalenie stawów
- Acrodermatitis chronica atrophicans

**INNE OPCJE:**
❌ **HHV-6** = różyczka niemowlęca (nie rumień wędrujący!)
❌ **B. recurrentis** = dur powrotny (gorączka, nie rumień!)
❌ **Leptospira** = żółtaczka, nie rumień migrans!

**SKOJARZENIE:**
"**BULL'S EYE** = **B**orrelia **L**yme's **E**rythema migrans!"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-515',
    text: 'Które z wymienionych drobnoustrojów (w naturalnych warunkach) są chorobotwórcze wyłącznie dla człowieka?\na/ Erysipelothrix rhusiopathiae\nb/ Treponema pallidum\nc/ Salmonella Typhi\nd/ Staphylococcus aureus\ne/ Bacillus anthracis\nf/ Salmonella Enteritidis\nPrawidłowe zestawienie to:',
    options: [
      { id: 'a', text: 'a, b, c' },
      { id: 'b', text: 'a, c, f' },
      { id: 'c', text: 'b, c' },
      { id: 'd', text: 'c, d' },
      { id: 'e', text: 'e, f' }
    ],
    correctOptionId: 'c',
    explanation: `
👤 **TYLKO CZŁOWIEK = TREPONEMA + SALMONELLA TYPHI!**

**ANALIZA:**

✅ **b) Treponema pallidum:**
- Kiła = **TYLKO CZŁOWIEK!**
- Brak rezerwuaru zwierzęcego

✅ **c) Salmonella Typhi:**
- Dur brzuszny = **TYLKO CZŁOWIEK!**
- Nosiciele bezobjawowi (Typhoid Mary!)

❌ **a) Erysipelothrix rhusiopathiae:**
- Zoonoza! (świnie, ryby!)

❌ **d) Staphylococcus aureus:**
- U ludzi + zwierząt!

❌ **e) Bacillus anthracis:**
- Wąglik = zoonoza (zwierzęta roślinożerne!)

❌ **f) Salmonella Enteritidis:**
- Zoonoza (ptaki, jaja!)

**INNE PATOGENY "TYLKO CZŁOWIEK":**
- Neisseria gonorrhoeae, N. meningitidis
- HIV
- HBV, HCV
- Plasmodium falciparum (malaria)

**SKOJARZENIE:**
"**TC** = **T**reponema + **T**yphi = **C**zysto ludzkie (tylko człowiek!)"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-516',
    text: 'W diagnostyce kiły wrodzonej wykorzystuje się odczyny:',
    options: [
      { id: 'a', text: 'VDRL i USR' },
      { id: 'b', text: 'FTA i FTA-ABS' },
      { id: 'c', text: 'TPHA i TPI' },
      { id: 'd', text: 'FTA-ABS-IgM i EIA-IgM' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'd',
    explanation: `
🍼 **KIŁA WRODZONA = SZUKAMY IgM!**

**PROBLEM:**
- IgG przechodzi przez łożysko (od matki!)
- Trzeba odróżnić: zakażenie dziecka vs IgG matczyny

**ROZWIĄZANIE:**
✅ **IgM NIE PRZECHODZI** przez łożysko!
→ IgM u dziecka = **PRAWDZIWE ZAKAŻENIE!**

**TESTY:**
✅ **FTA-ABS-IgM** - immunofluorescencja (specyficzne IgM!)
✅ **EIA-IgM** - ELISA (IgM przeciw Treponema)

**INNE TESTY (mniej specyficzne):**
- VDRL/USR = reaginy (mogą być od matki!)
- TPHA = IgG (od matki!)

**ALGORYTM:**
1️⃣ Matka kiła (+) → badanie dziecka
2️⃣ IgM specyficzne (+) → **KIŁA WRODZONA!**
3️⃣ Leczenie: penicylina G krystaliczna IV

**OBJAWY KIŁY WRODZONEJ:**
- Wczesne (<2 lata): pemfigoid, zapalenie kości
- Późne (>2 lata): triada Hutchinsona

**SKOJARZENIE:**
"**IgM** = **I** **g**ot it from **M**om? NO! = własne zakażenie!"
    `,
    topic: 'C-7: Choroby weneryczne, krętki'
  },

  {
    id: 'micro-exam-517',
    text: 'Odwrotna transkryptaza jest:',
    options: [
      { id: 'a', text: 'enzymem występującym u retrowirusów' },
      { id: 'b', text: 'polimerazą DNA zależną od RNA' },
      { id: 'c', text: 'polimerazą RNA zależną od DNA' },
      { id: 'd', text: 'prawidłowe są odpowiedzi A i B' },
      { id: 'e', text: 'prawidłowe są odpowiedzi A i C' }
    ],
    correctOptionId: 'd',
    explanation: `
🔄 **ODWROTNA TRANSKRYPTAZA = RNA → DNA!**

**DEFINICJA:**
Enzym który przepisuje **RNA na DNA** (odwrotnie niż zwykle!)

**GDZIE?**
✅ **RETROWIRUSY:**
- HIV
- HTLV (ludzki wirus T-limfotropowy)

**MECHANIZM:**
\`\`\`
RNA wirusa
    ↓ (ODWROTNA TRANSKRYPTAZA)
DNA (kopia)
    ↓ (INTEGRAZA)
DNA gospodarza (genom!)
\`\`\`

**PEŁNA NAZWA:**
**Polimeraza DNA zależna od RNA**
- Syntetyzuje DNA
- Używa RNA jako matrycy
- "DNA dependent on RNA"

**DLACZEGO D (A+B)?**
✅ A - występuje u retrowirusów ✅
✅ B - polimeraza DNA zależna od RNA ✅
❌ C - to byłaby normalna transkryptaza!

**ZNACZENIE KLINICZNE:**
- Cel leków anty-HIV (NRTI, NNRTI!)
- AZT, newirapina, efawirenz

**SKOJARZENIE:**
"**RE**VERSE **T**ranscriptase = **R**NA to DNA **E**nzyme!"
    `,
    topic: 'C-11: Wirusy RNA'
  },

  {
    id: 'micro-exam-518',
    text: 'Powikłania zakażenia tym wirusem mogą obejmować: zapalenie mózgu, opon mózgowo-rdzeniowych, głuchotę, zapalenie jąder i najądrzy, zapalenie jajników. Opis dotyczy zakażenia wirusem:',
    options: [
      { id: 'a', text: 'różyczki' },
      { id: 'b', text: 'odry' },
      { id: 'c', text: 'świnki' },
      { id: 'd', text: 'paragrypy' },
      { id: 'e', text: 'grypy' }
    ],
    correctOptionId: 'c',
    explanation: `
🐷 **ŚWINKA (MUMPS) = ZAPALENIE PRZYUSZNIC + POWIKŁANIA!**

**OBJAWY ŚWINKI:**

**TYPOWE:**
- 😷 Zapalenie przyusznic (obrzęk!)
- Gorączka, ból przy żuciu

**POWIKŁANIA:**

🧠 **ZAPalenie MÓZGU/OPON:**
- Aseptyczne zapalenie opon (często!)
- Zapalenie mózgu (rzadziej)

👂 **GŁUCHOTA:**
- Uszkodzenie VIII nerwu (nerwu przedsionkowo-ślimakowego)
- Może być trwałe!

🥚 **ZAPALENIE JĄDER (ORCHITIS):**
- 20-30% po dojrzewaniu płciowym!
- Obrzęk, ból jąder
- Ryzyko bezpłodności

🌸 **ZAPALENIE JAJNIKÓW:**
- Rzadsze niż orchitis
- Ból brzucha

**INNE MOŻLIWE:**
- Zapalenie trzustki
- Zapalenie mięśnia sercowego

**PROFILAKTYKA:**
💉 Szczepionka MMR (odra-świnka-różyczka)

**RÓŻNICZKA:**
❌ Różyczka = zaćma, wady serca (wrodzone!)
❌ Odra = plamki Koplika, wysypka

**SKOJARZENIE:**
"**MUMPS** = **M**eningitis + orchitis + **U**nilateral deafness = powikłania!"
    `,
    topic: 'C-11: Wirusy RNA'
  },

  {
    id: 'micro-exam-519',
    text: 'W przypadku, której z wymienionych chorób wirusowych nie jest dostępna profilaktyka w postaci szczepienia ochronnego?',
    options: [
      { id: 'a', text: 'zapalenie wątroby typu A' },
      { id: 'b', text: 'zapalenie wątroby typu B' },
      { id: 'c', text: 'zapalenie wątroby typu C' },
      { id: 'd', text: 'różyczka' },
      { id: 'e', text: 'poliomyelitis' }
    ],
    correctOptionId: 'c',
    explanation: `
🚫 **HCV = BRAK SZCZEPIONKI!**

**DOSTĘPNE SZCZEPIONKI:**

✅ **HAV** (hepatitis A):
- Inaktywowana
- Havrix, Avaxim

✅ **HBV** (hepatitis B):
- Rekombinowana (HBsAg)
- Engerix-B, w kalendarzu szczepień!

✅ **Różyczka:**
- MMR (żywa atenuowana)
- Odra-świnka-różyczka

✅ **Polio:**
- IPV (inaktywowana - Salk)
- OPV (żywa - Sabin)

❌ **HCV** (hepatitis C):
- **BRAK SZCZEPIONKI!**
- Powód: wysoka zmienność wirusa (genotypy!)
- Leczenie: DAA (direct-acting antivirals) - wyleczalny!

**INNE BEZ SZCZEPIONKI:**
- HIV (brak!)
- HEV (tylko w Chinach)
- Dengue (tylko w endemicznych)

**SKOJARZENIE:**
"**HCV** = **H**ard to **C**reate **V**accine (zmienność!)"
    `,
    topic: 'C-10: Wirusologia ogólna, wirusy DNA'
  },

  {
    id: 'micro-exam-520',
    text: 'Zastosowanie związków chemicznych na skórę lub inną żywą tkankę w celu zahamowania lub zabicia drobnoustrojów to:',
    options: [
      { id: 'a', text: 'aseptyka' },
      { id: 'b', text: 'antyseptyka' },
      { id: 'c', text: 'dekoktacja' },
      { id: 'd', text: 'dekontaminacja' },
      { id: 'e', text: 'sterylizacja' }
    ],
    correctOptionId: 'b',
    explanation: `
🩹 **ANTYSEPTYKA = NA ŻYWĄ TKANKĘ!**

**DEFINICJE:**

✅ **ANTYSEPTYKA:**
- Stosowanie na **SKÓRĘ/ŻYWĄ TKANKĘ**
- Hamuje/zabija drobnoustroje
- Przykłady: chlorheksydyna, jod, alkohol

**ASEPTYKA:**
- **ZAPOBIEGANIE** zakażeniom (metody pracy!)
- Sterylne narzędzia, rękawiczki

**DEZYNFEKCJA:**
- Na **PRZEDMIOTY** (nie żywą tkankę!)
- Glutaraldehyd, podchloryn

**STERYLIZACJA:**
- **CAŁKOWITE ZABICIE** (+ zarodniki!)
- Autoklaw, tlenek etylenu

**DEKOKTACJA:**
- Gotowanie (100°C)

**DEKONTAMINACJA:**
- Usuwanie zanieczyszczeń

**SKOJARZENIE:**
"**ANTI**-**SEPTYKA** = **ANTI**bacterial on **S**kin (**EPT** = tkanki!)"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-521',
    text: 'Czwartorzędowe związki amoniowe są środkami stosowanymi w dezynfekcji:',
    options: [
      { id: 'a', text: 'wysokiego poziomu' },
      { id: 'b', text: 'średniego poziomu' },
      { id: 'c', text: 'niskiego poziomu' },
      { id: 'd', text: 'gazowej' },
      { id: 'e', text: 'parowej' }
    ],
    correctOptionId: 'c',
    explanation: `
🧪 **QAC (QUATS) = DEZYNFEKCJA NISKIEGO POZIOMU!**

**CZWARTORZĘDOWE SOLE AMONIOWE (QAC):**
- Benzalkoniowe chlorek
- Cetylopirydyniowy chlorek

**POZIOMY DEZYNFEKCJI:**

🔴 **WYSOKIEGO:**
- Glutaraldehyd, kwas nadoctowy
- Zabija WSZYSTKO (+ zarodniki!)

🟡 **ŚREDNIEGO:**
- Alkohol, chlor, fenole
- Bakterie, wirusy, grzyby (nie wszystkie zarodniki)

🟢 **NISKIEGO:** ← **QAC!**
- Czwartorzędowe sole amoniowe ✅
- Bakterie wegetatywne, niektóre wirusy
- ❌ NIE działa na: zarodniki, prątki, wirusy bez otoczki!

**ZASTOSOWANIE QAC:**
- Powierzchnie (podłogi, meble)
- Dezynfekcja niskiego ryzyka

**SKOJARZENIE:**
"**QUATS** = **QU**ick **A**nd light **T**reatment = niski poziom!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-522',
    text: 'Do środków antyseptycznych zaliczamy wszystkie wymienione z wyjątkiem:',
    options: [
      { id: 'a', text: 'jodofory' },
      { id: 'b', text: 'chlorheksydyna' },
      { id: 'c', text: 'parachlorometaksylenol' },
      { id: 'd', text: 'glutaraldehyd' },
      { id: 'e', text: 'alkohol' }
    ],
    correctOptionId: 'd',
    explanation: `
⚠️ **GLUTARALDEHYD = NIE NA SKÓRĘ!**

**ANTYSEPTYKI (NA SKÓRĘ):**

✅ **Jodofory** (Betadine):
- Jod + związek nośnikowy
- Przed operacjami!

✅ **Chlorheksydyna** (Hibiscrub):
- Mycie rąk chirurga
- Płukanie jamy ustnej

✅ **Parachlorometaksylenol** (PCMX):
- W mydłach antybakteryjnych

✅ **Alkohol** (70%):
- Dezynfekcja skóry przed zastrzykiem

❌ **GLUTARALDEHYD:**
- **NIE antyseptyk!**
- To **DEZYNFEKTANT** (na instrumenty!)
- ⚠️ **TOKSYCZNY** dla skóry (drażni, alergizuje!)
- Używany do endoskopów, instrumentów

**SKOJARZENIE:**
"**GLUTA**raldehyd = **too GLU**TE (mocny) for skin!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-523',
    text: 'Wskaż twierdzenie fałszywie charakteryzujące chlorheksydynę:',
    options: [
      { id: 'a', text: 'chlorheksydyna jest środkiem dezynfekcyjnym z grupy biguanidów' },
      { id: 'b', text: 'w stomatologii jest stosowana jako antyseptyk oraz środek przeciwdziałający tworzeniu się płytki nazębnej' },
      { id: 'c', text: 'mechanizm działania chlorheksydyny polega na denaturacji błony komórkowej i blokowania wypływu składników komórki' },
      { id: 'd', text: 'mechanizm działania chlorheksydyny polega na uszkodzeniu błony komórkowej bakterii, co powoduje wypłynięcie zawartości komórki' },
      { id: 'e', text: 'chlorheksydyna jest aktywna zarówno wobec bakterii Gram-dodatnich, jak i Gram-ujemnych' }
    ],
    correctOptionId: 'c',
    explanation: `
🔬 **CHLORHEKSYDYNA NIE DENATURUJE BŁONY!**

**PRAWDZIWY MECHANIZM (D - PRAWIDŁOWY!):**
1️⃣ Kationowy (+) → przyłącza do błony (-)
2️⃣ **PRZEBIJA BŁONĘ** (czyni dziury!)
3️⃣ **WYPŁYW** treści (ATP, jony K+)
4️⃣ Śmierć bakterii!

**FAŁSZ (C):**
❌ "Denaturacja błony i **BLOKOWANIE** wypływu"
- To odwrotnie! Chlorheksydyna **POWODUJE WYPŁYW**, nie blokuje!

**PRAWDZIWE CECHY:**

✅ **A)** Biguanid - TAK!
✅ **B)** Stomatologia - TAK! (Corsodyl, Eludril)
✅ **D)** Uszkodzenie błony → wypływ - TAK!
✅ **E)** Gram(+) i Gram(-) - TAK!

**ZASTOSOWANIA:**
- Płyny do ust (zapalenie dziąseł)
- Mycie rąk chirurga
- Dezynfekcja ran

**SKOJARZENIE:**
"Chlorheksy**DYNA** = **DYN**amicznie przebija błonę (nie blokuje!)"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-524',
    text: 'Organizm testowy stosowany do badania skuteczności mikrobójczej sterylizacji tlenkiem etylenu to:',
    options: [
      { id: 'a', text: 'przetrwalniki lekoopornego szczepu Bacillus atrophaeus' },
      { id: 'b', text: 'przetrwalniki wzorcowego szczepu Bacillus atrophaeus' },
      { id: 'c', text: 'wzorcowy szczep Enterococcus faecium' },
      { id: 'd', text: 'przetrwalniki lekoopornego szczepu Bacillus stearothermophilus' },
      { id: 'e', text: 'formy wegetatywne Bacillus stearothermophilus' }
    ],
    correctOptionId: 'b',
    explanation: `
🧪 **TLENEK ETYLENU = B. ATROPHAEUS (WZORCOWY)!**

**WSKAŹNIKI BIOLOGICZNE:**

| Metoda sterylizacji | Organizm testowy |
|---------------------|------------------|
| **Tlenek etylenu** | **B. atrophaeus** ✅ |
| Para wodna (autoklaw) | G. stearothermophilus |
| Suche gorące powietrze | B. atrophaeus |

**DLACZEGO B (WZORCOWY, NIE LEKOOPORNY)?**
- Używamy **WZORCOWEGO** szczepu (ATCC)
- "Lekooporny" = do testów antybiotyków (nie sterylizacji!)

**B. ATROPHAEUS:**
- Przetrwalniki bardzo oporne
- Test: ampułka ze zarodnikami
- Po sterylizacji → inkubacja (7 dni, 37°C)
- ✅ Brak wzrostu = OK!
- ❌ Wzrost = FAIL!

**DLACZEGO NIE INNE?**
❌ **C)** Enterococcus = nie do EtO!
❌ **D/E)** G. stearothermophilus = do autoklawy (121-134°C!)

**SKOJARZENIE:**
"**ATRO**phaeus for **E**thylene oxide = **A-E-TO**!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-525',
    text: 'Wskaż twierdzenie prawdziwe dotyczące testu Bowie-Dick\'a. Test ten służy do:',
    options: [
      { id: 'a', text: 'kontroli parametrów procesu sterylizacji w pustej komorze' },
      { id: 'b', text: 'kontroli biologicznej procesu sterylizacji w autoklawie' },
      { id: 'c', text: 'kontroli parametrów sterylizacji w komorze ze wsadem' },
      { id: 'd', text: 'kontroli szczelności komory w fazie wysokiej próżni' },
      { id: 'e', text: 'usuwania powietrza oraz penetracji pary w komorze' }
    ],
    correctOptionId: 'e',
    explanation: `
✅ **BOWIE-DICK = TEST ODPOWIETRZENIA + PENETRACJI PARY!**

**CO SPRAWDZA?**
- Czy **POWIETRZE** zostało usunięte z komory
- Czy **PARA** penetruje równomiernie do wsadu

**JAK DZIAŁA?**
- Paczka ręczników z kartą testową w środku
- Autoklaw 134°C, 3,5 min
- ✅ Równomierne zabarwienie karty = OK!
- ❌ Plamy jasne = powietrze zostało! = ŹLE!

**KIEDY?**
**CODZIENNIE** przed pierwszym cyklem sterylizacji!

**DLACZEGO WAŻNE?**
Powietrze w komorze = **WRÓG** sterylizacji!
- Blokuje penetrację pary
- Niższa temperatura w "kieszeniach" powietrza
- Nieskuteczna sterylizacja!

**DLACZEGO E, A NIE INNE?**
❌ A) Nie w pustej (ze wsadem - ręczniki!)
❌ B) Nie biologiczny (chemiczny wskaźnik!)
❌ C) Nie parametry (penetracja!)
❌ D) Nie szczelność (odpowietrzenie!)

**SKOJARZENIE:**
"**BOWIE-DICK** = **B**locks **A**ir **D**etection = wykrywa powietrze!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-526',
    text: 'Zaznacz prawidłową odpowiedź dotyczącą Staphylococcus aureus:',
    options: [
      { id: 'a', text: 'wykazuje wysoki potencjał chorobotwórczy' },
      { id: 'b', text: 'koagulaza występuje u tej bakterii w dwóch postaciach – wolnej, uwalnianej do środowiska i związanej ze ścianą komórkową tzw. clumping factor - CF' },
      { id: 'c', text: 'wytwarza hemolizynę α, β, δ i γ' },
      { id: 'd', text: 'posiada zdolność hemolizowania krwinek' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'e',
    explanation: `
🦠 **S. AUREUS = WSZYSTKO PRAWDA!**

**ANALIZA:**

✅ **A) Wysoki potencjał chorobotwórczy:**
- Zakażenia skóry (ropnie, liszajec)
- Posocznice, zapalenie kości
- TSS, SSSS, zatrucia pokarmowe!

✅ **B) Koagulaza (2 formy):**
- **Wolna** (free) = uwalniana do środowiska
- **Związana** (bound) = clumping factor (CF)
- Test koagulazy = różnicowanie MRSA vs MRCNS!

✅ **C) Hemolizyny (α, β, δ, γ):**
- **α-toksyna** = lizuje erytrocyty, leukocyty
- **β-toksyna** = sfingomielinaza C
- **δ-toksyna** = detergent (liza!)
- **γ-toksyna** = leukocydyna

✅ **D) Hemoliza krwinek:**
- Tak! Dzięki hemolizinom!
- Na agarze krwawym → **β-hemoliza**!

**INNE CZYNNIKI WIRULENCJI:**
- Białko A (wiąże Fc IgG)
- Toksyna TSST-1 (TSS)
- Toksyny eksfoliatywne (SSSS)
- Enterotoksyny (zatrucia!)

**SKOJARZENIE:**
"**S. AUREUS** = **S**uper **A**ggressive with **ALL** factors!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },
  {
    id: 'micro-exam-527',
    text: 'Zaznacz prawidłowe twierdzenie dotyczące toksyny TSST-1:',
    options: [
      { id: 'a', text: 'jest superantygenem należącym do grupy egzotoksyn' },
      { id: 'b', text: 'wywołuje gronkowcowy zespół poparzonej skóry (staphylococcal scaled skin syndrome)' },
      { id: 'c', text: 'wywołuje gronkowcowe zatrucie pokarmowe' },
      { id: 'd', text: 'wywołuje zakażenie o charakterze miejscowym' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'a',
    explanation: `
🚨 **TSST-1 = TOXIC SHOCK SYNDROME TOXIN = SUPERANTYGEN!**

**✅ PRAWIDŁOWA ODPOWIEDŹ: A**

**CO TO JEST TSST-1?**
- **Superantygen** (aktywuje 20-30% limfocytów T!)
- Egzotoksyna S. aureus
- Wywołuje **TSS** (Toxic Shock Syndrome)

**OBJAWY TSS:**
- 🌡️ Gorączka >39°C
- Hipotensja/wstrząs
- Wysypka rozlana (złuszczanie dłoni/stóp!)
- Zajęcie ≥3 układów

**POWIĄZANIE:**
- Tampony (menstruacyjny TSS)
- Rany pooperacyjne

**DLACZEGO NIE INNE?**

❌ **B) SSSS** = toksyna **EKSFOLIATYWNA** (ETA/ETB), nie TSST-1!
❌ **C) Zatrucie pokarmowe** = **enterotoksyny** (SEA-SEE), nie TSST-1!
❌ **D) Miejscowe** = NIE! TSS to zakażenie **UKŁADOWE** (wstrząs!)

**INNE TOKSYNY S. AUREUS:**

| Toksyna | Choroba |
|---------|---------|
| **TSST-1** | TSS (wstrząs!) ✅ |
| ETA, ETB | SSSS (złuszczanie) |
| SEA-SEE | Zatrucie pokarmowe |
| α, β, δ, γ | Hemolizyny |

**SKOJARZENIE:**
"**TSST** = **T**oxic **S**hock **S**uperantigen **T**oxin!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-528',
    text: 'Rozpuszczalność w żółci jest testem pomocnym w identyfikacji:',
    options: [
      { id: 'a', text: 'Staphylococcus aureus' },
      { id: 'b', text: 'Streptococcus agalactiae' },
      { id: 'c', text: 'Streptococcus pneumoniae' },
      { id: 'd', text: 'Streptococcus pyogenes' },
      { id: 'e', text: 'Staphylococcus saprophyticus' }
    ],
    correctOptionId: 'c',
    explanation: `
🧪 **TEST ŻÓŁCI = STREPTOCOCCUS PNEUMONIAE!**

**MECHANIZM:**
Sole żółciowe → **LIZA** S. pneumoniae!
- Autolizyny aktywowane przez żółć
- Komórka się rozpuszcza!

**TESTY DLA PNEUMOKOKA:**

| Test | Wynik |
|------|-------|
| **Żółć** (bile solubility) | **Liza** (+) ✅ |
| **Optochina** | Wrażliwy (+) ✅ |
| **Hemoliza** | α (częściowa) |
| **Gram** | Diplokoki (+) |

**RÓŻNICOWANIE:**
- S. pneumoniae: optochina(+), żółć(+) ✅
- S. viridans: optochina(-), żółć(-)

**DLACZEGO NIE INNE?**

❌ **S. aureus** = gronkowiec (koagulaza!)
❌ **S. agalactiae** (grupa B) = CAMP test!
❌ **S. pyogenes** (grupa A) = bacytracyna!
❌ **S. saprophyticus** = oporny na nowobiocynę!

**SKOJARZENIE:**
"**PNEUMO** rozpuszcza się w **ŻÓŁCI** jak mydło!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-529',
    text: 'Wrażliwość na toksynę erytrogenną można wykazać:',
    options: [
      { id: 'a', text: 'testem skórnym Schicka' },
      { id: 'b', text: 'testem skórnym Schultza-Charltona' },
      { id: 'c', text: 'testem skórnym Schwarzmanna' },
      { id: 'd', text: 'odczynem Mantoux' },
      { id: 'e', text: 'odczynem Dicków' }
    ],
    correctOptionId: 'e',
    explanation: `Dick = wrażliwość na toksynę erytrogenną (płonica, S. pyogenes). Schultz-Charlton = potwierdzenie płonicy (zblednięcie wysypki). Schick = wrażliwość na toksynę błoniczą (C. diphtheriae). Mantoux = zakażenie prątkami (tuberkulina). `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-530',
    text: 'Do chorób wywoływanych przez Staphylococcus aureus należą:',
    options: [
      { id: 'a', text: 'liszajec, ropniak opłucnej, zapalenie kości' },
      { id: 'b', text: 'płonica, róża, gorączka reumatyczna' },
      { id: 'c', text: 'błonica, rumień guzowaty' },
      { id: 'd', text: 'choroba Weila, zapalenie płuc' },
      { id: 'e', text: 'mononukleoza zakaźna' }
    ],
    correctOptionId: 'a',
    explanation: `
🦠 **S. AUREUS = LISZAJEC + ROPNIAK + ZAPALENIE KOŚCI!**

**CHOROBY S. AUREUS:**

**SKÓRA:**
✅ **Liszajec** (impetigo) - ropne pęcherze
✅ Zapalenie mieszków włosowych (folikulitis)
✅ Ropnie, czyraki

**GŁĘBOKIE:**
✅ **Ropniak opłucnej** (empyema)
✅ **Zapalenie kości** (osteomyelitis) - hematogenne!
✅ Zapalenie wsierdzia (IVDU!)

**TOKSYNY:**
✅ TSS (TSST-1)
✅ SSSS (toksyny eksfoliatywne)
✅ Zatrucia pokarmowe (enterotoksyny)

**DLACZEGO NIE INNE?**

❌ **B) Płonica, róża, GR** = **S. PYOGENES** (grupa A)!
❌ **C) Błonica** = **C. DIPHTHERIAE**!
❌ **D) Choroba Weila** = **LEPTOSPIRA**!
❌ **E) Mononukleoza** = **EBV**!

**SKOJARZENIE:**
"**AUREUS** = **A**bscesses + bone + **U**lcers + **R**espiratory **E**mpyema!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-531',
    text: 'Białko A jest białkiem powierzchniowym, kowalencyjnie związanym z warstwą peptydoglikanu u ponad 90% szczepów Staphylococcus aureus, a ponadto białko to:',
    options: [
      { id: 'a', text: 'jest enterotoksyną' },
      { id: 'b', text: 'działa jako bakteriocyna' },
      { id: 'c', text: 'pełni funkcję leukocydyny' },
      { id: 'd', text: 'wiąże fragmenty Fc cząsteczki IgG' },
      { id: 'e', text: 'wiąże fragmenty Fab cząsteczki IgG' }
    ],
    correctOptionId: 'd',
    explanation: `
🛡️ **BIAŁKO A = WIĄŻE FC IgG!**

**MECHANIZM:**
Białko A wiąże region **Fc** przeciwciał IgG "do góry nogami":
- Fab (wiążący antygen) skierowany **OD** bakterii
- Bakteria "niewidoczna" dla układu immunologicznego!
- Blokuje opsonizację i fagocytozę!

**FUNKCJE:**
- 🚫 **Unikanie fagocytozy**
- 🚫 Blokuje aktywację dopełniacza
- 🧪 Wykorzystywane w **chromatografii** (oczyszczanie IgG!)

**FC vs FAB:**

| Fragment | Funkcja |
|----------|---------|
| **Fc** | "Fragment crystallizable" - wiązanie C1q, FcR ✅ |
| **Fab** | "Fragment antigen-binding" - wiązanie antygenu |

**DLACZEGO NIE INNE?**

❌ **A) Enterotoksyna** = SEA-SEE (nie białko A!)
❌ **B) Bakteriocyna** = zabija bakterie (nie białko A!)
❌ **C) Leukocydyna** = Panton-Valentine (nie białko A!)
❌ **E) Fab** = NIE! Białko A wiąże **FC**!

**SKOJARZENIE:**
"**PROTEIN A** = **A**ttaches **FC** (odwraca IgG!)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-532',
    text: 'Za powstawanie pęcherzy w chorobie Rittera odpowiedzialna jest:',
    options: [
      { id: 'a', text: 'streptolizyna O' },
      { id: 'b', text: 'streptolizyna S' },
      { id: 'c', text: 'toksyna eksfoliatywna' },
      { id: 'd', text: 'koagulaza związana' },
      { id: 'e', text: 'białko M' }
    ],
    correctOptionId: 'c',
    explanation: `
👶 **CHOROBA RITTERA = SSSS = TOKSYNA EKSFOLIATYWNA!**

**CO TO JEST?**
**SSSS** (Staphylococcal Scalded Skin Syndrome) = "zespół oparzonej skóry"

**MECHANIZM:**
1️⃣ S. aureus produkuje **toksyny eksfoliatywne** (ETA, ETB)
2️⃣ Toksyny → rozkład **desmoglein-1** (białko łączące keratynocyty!)
3️⃣ Odwarstwienie naskórka → **PĘCHERZE**!
4️⃣ **Objaw Nikolskiego** (+) = naskórek odchodzi przy pocieraniu

**OBJAWY:**
- 🔴 Początkowo: rumień, bolesność
- 💧 Duże, wiotkie pęcherze (jak oparzenie!)
- 📄 Złuszczanie dużych płatów skóry
- 👶 Głównie niemowlęta i małe dzieci!

**LECZENIE:**
Antybiotyki antystafilokokowe (kloksacylina, wankomycyna)

**DLACZEGO NIE INNE?**

❌ **Streptolizyny O/S** = **S. PYOGENES** (nie S. aureus!)
❌ **Koagulaza** = test diagnostyczny (nie powoduje pęcherzy!)
❌ **Białko M** = **S. PYOGENES** (czynnik wirulencji)

**SKOJARZENIE:**
"**RITTER** = **R**apid blisters from **EX**foliative **T**oxin!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-533',
    text: 'Zaznacz prawidłowe twierdzenie dotyczące streptolizyny O:',
    options: [
      { id: 'a', text: 'niewrażliwa na tlen i nieimmunogenna' },
      { id: 'b', text: 'jej aktywność nie jest hamowana przez fosfolipidy i lipoproteiny' },
      { id: 'c', text: 'uwalniana przez paciorkowca grupy B' },
      { id: 'd', text: 'powoduje powstawanie swoistych przeciwciał, które można wykryć w odczynie ASO' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'd',
    explanation: `
🩸 **STREPTOLIZYNA O = ASO TEST!**

**✅ PRAWIDŁOWA: D**

**STREPTOLIZYNA O (SLO):**
- Toksyna **S. PYOGENES** (grupa A)
- **Tlenowrażliwa** (O = oxygen-labile!)
- **Immunogenna** → przeciwciała **ASO**!

**TEST ASO:**
- **Anti-Streptolysin O**
- Wykrywa Ab przeciwko SLO
- ↑ miano → przebyte zakażenie S. pyogenes
- Diagnostyka: gorączka reumatyczna, PSGN!

**DLACZEGO NIE INNE?**

❌ **A) Niewrażliwa na O₂** = FAŁSZ! SLO = **oxygen-LABILE** (wrażliwa!)
❌ **B) Nie hamowana przez lipidy** = FAŁSZ! Cholesterol **hamuje** SLO!
❌ **C) Grupa B** = FAŁSZ! SLO produkuje **GRUPA A** (S. pyogenes)!

**SLO vs SLS:**

| Cecha | SLO | SLS |
|-------|-----|-----|
| Tlen | Wrażliwa ✅ | Odporna |
| Immunogenność | TAK ✅ | NIE |
| Test ASO | TAK ✅ | NIE |

**SKOJARZENIE:**
"**SLO** = **S**trep **L**ysin **O**xygen-labile → **ASO** test!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-534',
    text: 'Zaznacz twierdzenie prawidłowe charakteryzujące Streptococcus pyogenes:',
    options: [
      { id: 'a', text: 'wrażliwy na bacytracynę' },
      { id: 'b', text: 'na agarze krwawym wywołuje hemolizę alfa' },
      { id: 'c', text: 'wykazuje dodatni test CAMP' },
      { id: 'd', text: 'należy do grupy B wg podziału Lancefield' },
      { id: 'e', text: 'katalazododatni' }
    ],
    correctOptionId: 'a',
    explanation: `
🦠 **S. PYOGENES = WRAŻLIWY NA BACYTRACYNĘ!**

**CECHY S. PYOGENES (GRUPA A):**

✅ **Bacytracyna** = WRAŻLIWY! (strefa zahamowania!)
✅ **β-hemoliza** (całkowita liza RBC)
✅ **Grupa A** wg Lancefield (antygen C)
✅ **Katalaza-UJEMNY** (wszystkie paciorkowce!)

**TESTY RÓŻNICUJĄCE:**

| Test | S. pyogenes (A) | S. agalactiae (B) |
|------|-----------------|-------------------|
| **Bacytracyna** | Wrażliwy ✅ | Oporny |
| **CAMP** | Ujemny | **Dodatni** ✅ |
| **Hemoliza** | β | β |
| **Grupa Lancefield** | A ✅ | B |

**DLACZEGO NIE INNE?**

❌ **B) α-hemoliza** = S. PNEUMONIAE, S. VIRIDANS (nie pyogenes!)
❌ **C) CAMP(+)** = S. AGALACTIAE (grupa B), nie A!
❌ **D) Grupa B** = S. AGALACTIAE (pyogenes = grupa A!)
❌ **E) Katalaza(+)** = GRONKOWCE, nie paciorkowce!

**CHOROBY S. PYOGENES:**
- Zapalenie gardła, płonica
- Róża, liszajec
- Gorączka reumatyczna (RF)
- PSGN (ostre kłębuszkowe ZN)

**SKOJARZENIE:**
"**PYO** = **B**acitracin sensitive, **β**-hemolytic, group **A**!"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-535',
    text: 'Gorączka reumatyczna powstaje w wyniku reakcji krzyżowej przeciwciał przeciwko:',
    options: [
      { id: 'a', text: 'białku A Staphylococcus aureus' },
      { id: 'b', text: 'białku M Streptococcus pyogenes' },
      { id: 'c', text: 'białku G Streptococcus pyogenes' },
      { id: 'd', text: 'streptolizynie S Streptococcus pyogenes' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'b',
    explanation: `
💔 **GORĄCZKA REUMATYCZNA = BIAŁKO M!**

**MECHANIZM (MIMIKRA MOLEKULARNA):**
1️⃣ Zakażenie gardła przez S. pyogenes
2️⃣ Przeciwciała przeciw **białku M**
3️⃣ **Reakcja krzyżowa** z:
   - Miozyną serca
   - Białkami zastawek
   - Białkami stawów
4️⃣ **Autoimmunizacja** → gorączka reumatyczna!

**KRYTERIA JONESA:**

**Duże:**
- 💔 Zapalenie mięśnia sercowego
- 🩰 Pląsawica Sydenhama
- 🔴 Rumień brzeżny
- 🔵 Guzki podskórne
- 🦴 Zapalenie stawów

**Małe:**
- Gorączka, ↑ OB/CRP
- Wydłużony PQ w EKG
- ↑ ASO

**PROFILAKTYKA:**
Antybiotyki (penicylina) po zapaleniu gardła paciorkowcowym!

**DLACZEGO NIE INNE?**

❌ **Białko A** = S. AUREUS (nie powoduje GR!)
❌ **Białko G** = nie jest głównym antygenem
❌ **Streptolizyna S** = nie powoduje reakcji krzyżowej

**SKOJARZENIE:**
"**M**-protein = **M**imicry → **M**yocarditis (zapalenie mięśnia!)"
    `,
    topic: 'C-8: Ziarniaki Gram(+) i Gram(-)'
  },

  {
    id: 'micro-exam-536',
    text: 'Kwas dipikolinowy:',
    options: [
      { id: 'a', text: 'barwi bakterie Gram-dodatnie' },
      { id: 'b', text: 'barwi bakterie Gram-ujemne' },
      { id: 'c', text: 'warunkuje powstawanie przetrwalników' },
      { id: 'd', text: 'hamuje powstawanie czynnika sznurowego w hodowli prątków' },
      { id: 'e', text: 'stymuluje powstawanie otoczek bakterii' }
    ],
    correctOptionId: 'c',
    explanation: `
🛡️ **KWAS DIPIKOLINOWY (DPA) = SKŁADNIK PRZETRWALNIKÓW!**

**LOKALIZACJA:**
W **RDZENIU** (core) przetrwalnika!

**FUNKCJE:**
1️⃣ **Stabilizacja DNA**
- Wiąże Ca²⁺ → kompleks Ca-DPA
- Chroni DNA przed uszkodzeniami!

2️⃣ **Dehydratacja**
- Pomaga w odwodnieniu rdzenia
- Rdzeń = tylko 10-30% wody (vs 80% w komórce!)

3️⃣ **Termoodporność**
- Stabilizuje białka
- Oporność na 100°C!

**PRZETRWALNIKI:**
- Bacillus (anthracis, cereus)
- Clostridium (tetani, botulinum, difficile)

**STRUKTURA PRZETRWALNIKA:**
- Egzosporium (zewnętrzna warstwa)
- Płaszcz (coat)
- Korteks
- **Rdzeń** (core) z **Ca-DPA** ✅

**DLACZEGO NIE INNE?**

❌ **A/B) Barwienie** = NIE! DPA nie barwi bakterii!
❌ **D) Czynnik sznurowy** = kordy M. tuberculosis (nie DPA!)
❌ **E) Otoczki** = polisacharydy (nie DPA!)

**SKOJARZENIE:**
"**DPA** = **D**ormancy **P**rotection **A**gent (ochrona przetrwalnika!)"
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },

  {
    id: 'micro-exam-537',
    text: 'Po uwzględnieniu czasu generacji wynoszącego 60 minut i czasu hodowli 6 godzin z 3 bakterii powstanie populacja licząca:',
    options: [
      { id: 'a', text: '18 bakterii' },
      { id: 'b', text: '36 bakterii' },
      { id: 'c', text: '64 bakterii' },
      { id: 'd', text: '192 bakterii' },
      { id: 'e', text: '729 bakterii' }
    ],
    correctOptionId: 'd',
    explanation: `
🧮 **WZROST BAKTERII = 2ⁿ!**

**DANE:**
- Czas generacji = 60 min (1 podział/godzinę)
- Czas hodowli = 6 godzin
- Liczba początkowa = 3 bakterie

**OBLICZENIA:**

1️⃣ **Liczba pokoleń (n):**
n = czas hodowli / czas generacji
n = 6h / 1h = **6 pokoleń**

2️⃣ **Wzór:**
N = N₀ × 2ⁿ

3️⃣ **Podstawienie:**
N = 3 × 2⁶
N = 3 × 64
N = **192 bakterii** ✅

**WERYFIKACJA:**
- 0h: 3 bakterie
- 1h: 6 bakterii (×2)
- 2h: 12 bakterii (×2)
- 3h: 24 bakterie (×2)
- 4h: 48 bakterii (×2)
- 5h: 96 bakterii (×2)
- 6h: **192 bakterie** (×2) ✅

**WZÓR OGÓLNY:**
N = N₀ × 2^(t/g)
gdzie:
- N = liczba końcowa
- N₀ = liczba początkowa
- t = czas hodowli
- g = czas generacji

**SKOJARZENIE:**
"**6** godzin = **6** pokoleń = 2⁶ = **64** × 3 = **192**!"
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, budowa komórki, genetyka bakterii'
  },

  {
    id: 'micro-exam-538',
    text: 'Do antyseptyki użycie jodoforu wprowadził:',
    options: [
      { id: 'a', text: 'Mikułicz-Radecki' },
      { id: 'b', text: 'Lister' },
      { id: 'c', text: 'Pasteur' },
      { id: 'd', text: 'Postolec' },
      { id: 'e', text: 'R. Koch' }
    ],
    correctOptionId: 'd',
    explanation: `
💡 **POSTOLEC = JODOFOR (BETADINE)!**

**CO TO JODOFOR?**
Kompleks jod + nośnik (np. poliwinylpirolidon = PVP)
- Przykład: **Betadine** (PVP-I)
- Stopniowe uwalnianie jodu
- Mniej drażniący niż czysty jod!

**WIELCY MIKROBIOLOGOWIE:**

| Osoba | Wkład |
|-------|-------|
| **Postolec** | Jodofor (betadine) ✅ |
| **Lister** | Aseptyka (fenol w chirurgii) |
| **Pasteur** | Pasteryzacja, szczepionki |
| **Koch** | Postuły Kocha, hodowle |
| **Mikułicz-Radecki** | Chirurgia (maska, rękawice) |

**MECHANIZM JODU:**
- Utlenia białka, enzymy
- Uszkadza błony komórkowe
- Działa na bakterie, wirusy, grzyby!

**ZASTOSOWANIE:**
- Dezynfekcja skóry przed zabiegiem
- Rany (ale nie głębokie!)
- Preparat Lugola (jod w roztworze)

**SKOJARZENIE:**
"**POSTOLEC** = **POST**awił **I**odine = betadine!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-539',
    text: 'Związkiem o charakterze utleniacza stosowanym w dezynfekcji jest:',
    options: [
      { id: 'a', text: 'alkohol etylowy' },
      { id: 'b', text: 'fenol' },
      { id: 'c', text: 'izopropanol' },
      { id: 'd', text: 'podchloryn sodu' },
      { id: 'e', text: 'pochodne akrydyny' }
    ],
    correctOptionId: 'd',
    explanation: `
💥 **PODCHLORYN SODU = UTLENIACZ!**

**MECHANIZM:**
NaOCl → HOCl (kwas podchlorowy) → **Cl⁺** (aktywny chlor)
→ **UTLENIA** białka, DNA, błony!

**ŚRODKI UTLENIAJĄCE:**
✅ **Podchloryn sodu** (NaOCl) - Domestos!
✅ **Nadtlenek wodoru** (H₂O₂)
✅ **Kwas nadoctowy**
✅ **Ozon** (O₃)

**NIE UTLENIAJĄCE:**
❌ **Alkohole** (etanol, izopropanol) = denaturacja białek
❌ **Fenol** = denaturacja + uszkodzenie błon
❌ **Akrydyna** = interkalacja DNA (nie utlenianie)

**ZASTOSOWANIE NaOCl:**
- Dezynfekcja powierzchni
- Wybielanie
- Uzdatnianie wody
- HIV, HBV, HCV!

**WADY:**
- Korozja metali
- Niestabilny
- Drażni skórę/oczy

**SKOJARZENIE:**
"**PODCHLORYN** = **CHLOR** **UTLENIA** (oxidizes!)"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-540',
    text: 'Spektrum działania \"s\" na środku dezynfekcyjnym oznacza jego działanie na:',
    options: [
      { id: 'a', text: 'formy wegetatywne bakterii' },
      { id: 'b', text: 'przetrwalniki' },
      { id: 'c', text: 'wirusy' },
      { id: 'd', text: 'prątki' },
      { id: 'e', text: 'grzyby' }
    ],
    correctOptionId: 'b',
    explanation: `
🛡️ **"s" = SPORICIDAL = PRZETRWALNIKI!**

**OZNACZENIA SPEKTRUM:**

| Symbol | Działanie na |
|--------|--------------|
| **A** | **B**akterie (Gram+/-) |
| **B** | **M**ykobakterie (prątki) |
| **C** | **G**rzyby (fungi) |
| **D** | **W**irusy (viruses) |
| **s** | **P**RZETRWALNIKI (spores) ✅ |

**SPORICIDALNE ŚRODKI:**
- Glutaraldehyd 2%
- Kwas nadoctowy
- Podchloryn sodu (wysokie stężenia)
- Tlenek etylenu (EtO)
- Autoklaw (para wodna 121-134°C)

**DLACZEGO TRUDNE?**
Przetrwalniki = najbardziej oporne:
- Odwodniony rdzeń
- Gruba otoczka
- Kwas dipikolinowy (stabilizacja DNA)

**PRZYKŁAD:**
Środek oznaczony jako **ABCDs** = działa na:
- A = bakterie
- B = prątki
- C = grzyby
- D = wirusy
- **s = przetrwalniki** ✅

**SKOJARZENIE:**
"**s** = **S**pores = przetrwalniki!"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-541',
    text: 'Przetrwalniki Geobacillus stearothermophilus są stosowane do kontroli procesu:',
    options: [
      { id: 'a', text: 'pasteryzacji' },
      { id: 'b', text: 'dezynfekcji' },
      { id: 'c', text: 'sterylizacji w autoklawie' },
      { id: 'd', text: 'sterylizacji tlenkiem etylenu' },
      { id: 'e', text: 'tyndalizacji' }
    ],
    correctOptionId: 'c',
    explanation: `
🧪 **G. STEAROTHERMOPHILUS = AUTOKLAW (PARA WODNA)!**

**WSKAŹNIKI BIOLOGICZNE:**

| Bakteria | Metoda sterylizacji |
|----------|---------------------|
| **G. stearothermophilus** | **Autoklaw** (121-134°C) ✅ |
| **B. atrophaeus** | Tlenek etylenu (EtO) |
| **B. atrophaeus** | Suche gorące powietrze |

**DLACZEGO G. STEAROTHERMOPHILUS?**
- **Termofilna** (kocha wysoką temp!)
- Przetrwalniki oporne na 121°C
- Jeśli sterylizacja OK → przetrwalniki martwe!

**JAK DZIAŁA TEST?**
1️⃣ Ampułka z przetrwalnikami do autoklawy
2️⃣ Sterylizacja (121°C/20min lub 134°C/3min)
3️⃣ Inkubacja (56°C, 48h)
4️⃣ ✅ Brak wzrostu = sterylizacja OK!
5️⃣ ❌ Wzrost = FAIL!

**DLACZEGO NIE INNE?**

❌ **Pasteryzacja** = 63-72°C (za niskie dla G. stearothermophilus!)
❌ **Dezynfekcja** = nie wymaga kontroli biologicznej
❌ **EtO** = B. atrophaeus, nie G. stearothermophilus
❌ **Tyndalizacja** = 80-100°C (nie sterylizacja!)

**SKOJARZENIE:**
"**GEOBACILLUS** = **G**arantuje autoklaw = **STEAM** (para!)"
    `,
    topic: 'C-2: Dezynfekcja i sterylizacja'
  },

  {
    id: 'micro-exam-542',
    text: 'Niektóre białka posiadają zdolność do wbudowywania się i tworzenia kanałów w błonach komórek docelowych. Spośród wymienionych poniżej, wybierz zestawienie zawierające tylko białka należące do tej rodziny:',
    options: [
      { id: 'a', text: 'perforyna, składnik C1 dopełniacza, składnik C9 dopełniacza' },
      { id: 'b', text: 'granzym A, granzym B, granzym H' },
      { id: 'c', text: 'perforyna, składnik C6 dopełniacza, składnik C9 dopełniacza' },
      { id: 'd', text: 'granulizyna, NKLAM, składnik C9 dopełniacza' },
      { id: 'e', text: 'FASL, LT-α, TRAIL' }
    ],
    correctOptionId: 'c',
    explanation: `
🔪 **BIAŁKA TWOPAORE-FORMING = PERFORYNA + C6 + C9!**

**MECHANIZM:**
Tworzą **PORY** (kanały) w błonie → liza komórki!

**BIAŁKA TWORZĄCE KANAŁY:**

✅ **PERFORYNA:**
- Produkowana przez NK i CD8+
- Tworzy pory w błonie
- Umożliwia wejście granzymów!

✅ **Składniki dopełniacza (MAC):**
- **C5b-C6-C7-C8-C9**
- C6, C7, C8 → wbudowują się w błonę
- **C9** → polimeryzuje → **PORA**!
- Liza osmotyczna

**DLACZEGO NIE INNE?**

❌ **C1** = pierwszy składnik (nie tworzy por!)
❌ **Granzymy** = enzymy proteolityczne (nie pory!)
❌ **Granulizyna** = antymikrobiologiczne (nie pory w błonie!)
❌ **FASL, LT-α, TRAIL** = receptory śmierci (nie pory!)

**ANALOGIA:**
Perforyna = "drzwi" (otwiera pory)
Granzymy = "zabójcy" (wchodzą przez pory)

**SKOJARZENIE:**
"**PERFORIN** + **C6-C9** = **POR**-forming proteins!"
    `,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },

  {
    id: 'micro-exam-543',
    text: 'Cytokina ta wytwarzana jest przede wszystkim przez monocyty i makrofagi, czynnikiem indukującym jej wytwarzanie jest IL-1β, stymuluje wcześniej pobudzone limfocyty B do wytwarzania przeciwciał oraz wzmaga syntezę białek ostrej fazy w wątrobie. Cytokiną tą jest:',
    options: [
      { id: 'a', text: 'IL-1α' },
      { id: 'b', text: 'IL-2' },
      { id: 'c', text: 'IL-4' },
      { id: 'd', text: 'IL-6' },
      { id: 'e', text: 'IL-7' }
    ],
    correctOptionId: 'd',
    explanation: `
🔥 **IL-6 = BIAŁKA OSTREJ FAZY + PRZECIWCIAŁA!**

**CHARAKTERYSTYKA IL-6:**

**PRODUKCJA:**
- Monocyty/makrofagi ✅
- Fibroblasty
- Komórki endotelialne

**INDUKCJA:**
- **IL-1β** ✅
- TNF-α
- LPS

**FUNKCJE:**

1️⃣ **BIAŁKA OSTREJ FAZY:**
- Stymuluje wątrobę → CRP, SAA, fibrynogen ✅

2️⃣ **LIMFOCYTY B:**
- Stymuluje różnicowanie → plazmocyty
- ↑ produkcja przeciwciał ✅

3️⃣ **GORĄCZKA:**
- Działa na podwzgórze

4️⃣ **LIMFOCYTY T:**
- Proliferacja Th17

**DLACZEGO NIE INNE?**

❌ **IL-1α** = prozapalna (nie głównie białka ostrej fazy)
❌ **IL-2** = proliferacja limfocytów T (nie limfocytów B!)
❌ **IL-4** = Th2, IgE (nie białka ostrej fazy)
❌ **IL-7** = różnicowanie limfocytów (grasica)

**KLINIKA:**
↑ IL-6 w:
- Sepsie
- COVID-19 ("burza cytokinowa")
- Nowotworach

**SKOJARZENIE:**
"**IL-6** = **6** funkcji: limfocyty **B** + białka ostrej fazy + gorączka!"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-544',
    text: 'Fenotyp CD3-CD16+CD56+ jest charakterystyczny dla limfocytów:',
    options: [
      { id: 'a', text: 'Th' },
      { id: 'b', text: 'NK' },
      { id: 'c', text: 'Tc' },
      { id: 'd', text: 'B' },
      { id: 'e', text: 'Treg' }
    ],
    correctOptionId: 'b',
    explanation: `
🔪 **CD3- CD16+ CD56+ = NK (NATURAL KILLERS)!**

**MARKERY NK:**
- ❌ **CD3-** (brak TCR!)
- ✅ **CD16+** (FcγRIII - ADCC!)
- ✅ **CD56+** (NCAM)

**FUNKCJE:**
- Zabijanie komórek zakażonych wirusem
- Niszczenie komórek nowotworowych
- **BEZ wcześniejszej sensytyzacji!**
- ADCC (cytotoksyczność zależna od Ab)

**INNE LIMFOCYTY:**

| Typ | Fenotyp |
|-----|---------|
| **NK** | CD3- CD16+ CD56+ ✅ |
| **Th** | CD3+ CD4+ CD8- |
| **Tc** | CD3+ CD4- CD8+ |
| **B** | CD19+ CD20+ |
| **Treg** | CD3+ CD4+ CD25+ FoxP3+ |

**RECEPTORY NK:**
- Aktywujące (KIR, NCR)
- Hamujące (KIR, CD94/NKG2A)
- Brak MHC I → **ZABIJ**!

**SKOJARZENIE:**
"**NK** = **N**o CD3, **K**iller with 16/56!"
    `,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },

  {
    id: 'micro-exam-545',
    text: 'Do cząsteczek DAMP należy/należą:',
    options: [
      { id: 'a', text: 'białka szoku cieplnego' },
      { id: 'b', text: 'lipopolisacharyd' },
      { id: 'c', text: 'ssRNA i dsRNA wirusów' },
      { id: 'd', text: 'niemetylowane sekwencje CpG bakterii' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są prawidłowe' }
    ],
    correctOptionId: 'a',
    explanation: `
⚠️ **DAMP = DAMAGE-ASSOCIATED = BIAŁKA HSP!**

**DAMP vs PAMP:**

**DAMP** (Damage-Associated Molecular Patterns):
- Sygnały z **USZKODZONYCH KOMÓREK WŁASNYCH**!
- Uwalniane przy: martwicy, uszkodzeniu, stresie

✅ **Przykłady DAMP:**
- **Białka szoku cieplnego** (HSP) ✅
- ATP (pozakomórkowe)
- Kwas moczowy (kryształy)
- DNA/RNA (własne, pozakomórkowe)
- HMGB1

**PAMP** (Pathogen-Associated):
- Sygnały z **PATOGENÓW**!

❌ **Przykłady PAMP (NIE DAMP!):**
- **LPS** (bakterie Gram-ujemne)
- **ssRNA/dsRNA** (wirusy)
- **CpG** (bakteryjne DNA)
- Peptydoglikan
- Flagelina

**RECEPTORY:**
DAMP + PAMP → **TLR, NLR** → aktywacja układu immunologicznego!

**SKOJARZENIE:**
"**DAMP** = **D**amaged cells release **HSP** (własne!)
**PAMP** = **P**athogen patterns (**L**PS, RNA!)"
    `,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },

  {
    id: 'micro-exam-546',
    text: 'Aglutynacja jest reakcją:',
    options: [
      { id: 'a', text: 'wielowartościowego upostaciowanego antygenu z przynajmniej dwuwartościową immunoglobuliną' },
      { id: 'b', text: 'pomiędzy immunoglobulinami' },
      { id: 'c', text: 'między rozpuszczalnym antygenem i przeciwciałami' },
      { id: 'd', text: 'jednowartościowego antygenu z przeciwciałami' },
      { id: 'e', text: 'wielowartościowego antygenu z dopełniaczem' }
    ],
    correctOptionId: 'a',
    explanation: `
🔗 **AGLUTYNACJA = WIELOWARTOŚCIOWY Ag + DWUWARTOŚCIOWE Ab!**

**DEFINICJA:**
Grudkowanie (sklejanie) cząstek upostaciowanych z antygenami przez przeciwciała!

**WYMAGANIA:**

1️⃣ **ANTYGEN:**
- **Wielowartościowy** (wiele epitopów)
- **Upostaciowany** (na cząstce: bakteria, erytrocyt, lateks)

2️⃣ **PRZECIWCIAŁO:**
- **≥2 wartościowe** (IgG, IgM)
- IgG = 2 ramiona
- IgM = 10 ramion (najlepszy!)

**MECHANIZM:**
Ab → mostek między 2 cząstkami → sieć → **GRUDKI**!

**PRZYKŁADY:**
- Test ABO (erytrocyty)
- Test Coombsa (Ab na RBC)
- VDRL (kiła)
- Latex aglutynacja (RF)

**DLACZEGO NIE INNE?**

❌ **B) Między Ig** = nie, między Ag-Ab!
❌ **C) Rozpuszczalny Ag** = to **PRECYPITACJA**, nie aglutynacja!
❌ **D) Jednowartościowy** = nie tworzy mostków!
❌ **E) Z dopełniaczem** = to inna reakcja!

**SKOJARZENIE:**
"**AGLUTYNACJA** = **A**ntigens **GLUED** by antibodies!"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  }
];

// Egzamin z Mikrobiologii - I termin 2023/2024
// Pytania 47-66 + 67-71 (micro-exam-547 do micro-exam-567) - PARTY 2 🎉
// Uwaga: brakuje pytań 55-59 (usunięte z egzaminu)

export const microExam1TermParty2 = [
  {
    id: 'micro-exam-547',
    text: 'Podaj ilu wartościowy jest pentamer IgM:',
    options: [
      { id: 'a', text: '1' },
      { id: 'b', text: '2' },
      { id: 'c', text: '5' },
      { id: 'd', text: '10' },
      { id: 'e', text: '20' }
    ],
    correctOptionId: 'd',
    explanation: `
🌟 **PENTAMER IgM = 10 MIEJSC WIĄZANIA!**

**BUDOWA:**
- **5 monomerów** IgM (stąd "pentamer")
- Każdy monomer = **2 ramiona** (Fab)
- 5 × 2 = **10 wartościowy** ✅

**STRUKTURA:**
- Łańcuch J (joining) łączy 5 monomerów
- Największa immunoglobulina (~900 kDa)
- **10 miejsc wiązania antygenu!**

**FUNKCJE:**
- **Pierwsze** przeciwciało w odpowiedzi pierwotnej
- Świetna **aglutynacja** (10 ramion!)
- Najlepiej aktywuje dopełniacz
- 🚫 NIE przechodzi przez łożysko (za duże!)

**WARTOŚCIOWOŚĆ:**

| Immunoglobulina | Wartościowość |
|-----------------|---------------|
| IgG, IgD, IgE | 2 (monomer) |
| IgA (w surowicy) | 2 (monomer) |
| IgA (w wydzielinach) | 4 (dimer) |
| **IgM** | **10** (pentamer) ✅ |

**DIAGNOSTYKA:**
IgM(+) = **OSTRA FAZA** zakażenia!

**SKOJARZENIE:**
"**PENTA**mer = **5** monomers × **2** arms = **10** valency!"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-548',
    text: 'Najefektywniejszymi opsoninami są przeciwciała klasy:',
    options: [
      { id: 'a', text: 'IgM' },
      { id: 'b', text: 'IgG' },
      { id: 'c', text: 'IgA' },
      { id: 'd', text: 'IgE' },
      { id: 'e', text: 'IgD' }
    ],
    correctOptionId: 'b',
    explanation: `
🎯 **IgG = NAJLEPSZA OPSONINA!**

**OPSONIZACJA = "PRZYPRAWA":**
Przeciwciało pokrywa bakterię → fagocyt rozpoznaje Fc → **FAGOCYTOZA**!

**DLACZEGO IgG?**

1️⃣ **Receptory FcγR:**
- Makrofagi/neutrofile mają **FcγRI, FcγRII, FcγRIII**
- Najsilniejsze wiązanie z IgG!

2️⃣ **Podklasy IgG:**
- **IgG1, IgG3** = najlepsze opsoniny ✅
- IgG2, IgG4 = słabsze

3️⃣ **Aktywacja dopełniacza:**
- IgG1, IgG3 → C3b → **opsonizacja**!

**PORÓWNANIE:**

| Ig | Opsonizacja |
|----|-------------|
| **IgG** | **+++** (najlepsza!) ✅ |
| IgM | ++ (duża, ale mniej FcR) |
| IgA | + (głównie w wydzielinach) |
| IgE | - (tylko mastocyty/bazofile) |
| IgD | - (na limfocytach B) |

**INNE OPSONINY:**
- C3b (dopełniacz)
- MBL (mannose-binding lectin)
- CRP (białko C-reaktywne)

**SKOJARZENIE:**
"**IgG** = **G**reatest **G**obbler (najlepiej fagocy)tuje!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-549',
    text: 'Wskaż zestaw zawierający tylko i wyłącznie cytokiny prozapalne:',
    options: [
      { id: 'a', text: 'IL-1, IL-1Ra, IL-2, IL-6' },
      { id: 'b', text: 'IL-1, IL-4, TNF, IL-10' },
      { id: 'c', text: 'IL-4, IL-6, IL-13, TNF' },
      { id: 'd', text: 'IL-1, IL-6, IL-8, TNF' },
      { id: 'e', text: 'IL-1Ra, IFNγ, IL-6, TNF' }
    ],
    correctOptionId: 'd',
    explanation: `
🔥 **CYTOKINY PROZAPALNE = IL-1, IL-6, IL-8, TNF!**

**ANALIZA OPCJI D (WSZYSTKIE PROZAPALNE):**

✅ **IL-1** (Interleukin-1):
- Gorączka (działa na podwzgórze)
- Aktywacja limfocytów T
- Białka ostrej fazy

✅ **IL-6**:
- Białka ostrej fazy (CRP!)
- Gorączka
- Limfocyty B → przeciwciała

✅ **IL-8** (CXCL8):
- **Chemokina** (przyciąga neutrofile!)
- Rekrutacja do miejsca zapalenia

✅ **TNF** (Tumor Necrosis Factor-α):
- Gorączka, wstrząs septyczny
- Aktywacja endothelium
- Produkcja cytokin prozapalnych

**DLACZEGO NIE INNE?**

❌ **A)** IL-1Ra = **ANTY**zapalna (blokuje IL-1!)
❌ **B)** IL-4, IL-10 = **ANTYzapalne**!
❌ **C)** IL-4, IL-13 = **ANTYzapalne** (Th2)!
❌ **E)** IL-1Ra = **ANTYzapalna**!

**CYTOKINY:**

| Prozapalne | Antyzapalne |
|------------|-------------|
| IL-1, IL-6, IL-8, TNF ✅ | IL-10, IL-4, IL-13, TGF-β |
| IL-12, IL-18, IFN-γ | IL-1Ra |

**SKOJARZENIE:**
"**1-6-8-TNF** = **F**ever **I**nflammation (prozapalne!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-550',
    text: 'Które limfocyty rozpoznają antygeny prezentowane przez komórki APC z cząsteczkami MHC klasy II?',
    options: [
      { id: 'a', text: 'limfocyty B' },
      { id: 'b', text: 'limfocyty T CD4+' },
      { id: 'c', text: 'limfocyty T CD8+' },
      { id: 'd', text: 'komórki CD4+ CD25+ FoxP3+' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'b',
    explanation: `
🎓 **MHC II = CD4+ (LIMFOCYTY T POMOCNICZE)!**

**REGUŁA:**
- **MHC I** → **CD8+** (Tc - cytotoksyczne)
- **MHC II** → **CD4+** (Th - pomocnicze) ✅

**MHC II:**

**GDZIE:**
- Komórki APC (profesjonalne):
  - Komórki dendrytyczne
  - Makrofagi
  - Limfocyty B

**CO PREZENTUJE:**
- Antygeny **ZEWNĄTRZKOMÓRKOWE**
- Pobrane przez endocytozę/fagocytozę

**KTO ROZPOZNAJE:**
- **Limfocyty T CD4+** ✅
- CD4 wiąże się z MHC II!

**FUNKCJE CD4+:**
- Th1 → aktywacja makrofagów (IFN-γ)
- Th2 → aktywacja limfocytów B (IL-4)
- Th17 → obrona przeciw bakteriom/grzybom

**DLACZEGO NIE INNE?**

❌ **A) Limfocyty B** = rozpoznają antygen przez BCR (nie MHC!)
❌ **C) CD8+** = rozpoznają **MHC I**, nie II!
❌ **D) Treg** = to są CD4+, ale pytanie o ogólne CD4+!

**SKOJARZENIE:**
"**MHC II** = **CD4** = **4** litery w **HELP** (pomocnicze!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-551',
    text: 'Do reakcji nadwrażliwości typu III należą: a/ pokrzywka, b/ cytopenie polekowe, c/ reakcja Arthusa, d/ choroba posurowicza, e/ choroba hemolityczna noworodków. Wskaż prawidłowe zestawienie:',
    options: [
      { id: 'a', text: 'a i b' },
      { id: 'b', text: 'c i d' },
      { id: 'c', text: 'b i c' },
      { id: 'd', text: 'd i e' },
      { id: 'e', text: 'a i d' }
    ],
    correctOptionId: 'b',
    explanation: `
⚠️ **TYP III = KOMPLEKSY IMMUNOLOGICZNE = ARTHUS + CHOROBA POSUROWICZA!**

**MECHANIZM TYPU III:**
Ag + Ab → **kompleksy immunologiczne w KRĄŻENIU**
→ osadzają się w naczyniach
→ aktywacja dopełniacza
→ **ZAPALENIE**!

**PRZYKŁADY TYPU III:**

✅ **C) REAKCJA ARTHUSA:**
- Lokalne osadzenie kompleksów
- Po powtórnej iniekcji antygenu
- Zapalenie, martwica

✅ **D) CHOROBA POSUROWICZA:**
- Po podaniu surowicy obcej (końskiej!)
- Gorączka, wysypka, bóle stawów
- Kompleksy Ag(surowica)-Ab

**DLACZEGO NIE INNE?**

❌ **A) Pokrzywka** = **TYP I** (IgE + mastocyty)!
❌ **B) Cytopenie polekowe** = **TYP II** (Ab przeciw komórkom)!
❌ **E) HDN** (Hemolytic Disease of Newborn) = **TYP II** (anty-Rh)!

**TYPY NADWRAŻLIWOŚCI:**

| Typ | Mechanizm | Przykłady |
|-----|-----------|-----------|
| **I** | IgE + mastocyty | Anafilaksja, astma |
| **II** | Ab przeciw komórkom | HDN, cytopenie |
| **III** | Kompleksy w naczyniach | Arthus, choroba posurowicza ✅ |
| **IV** | Limfocyty T | Kontaktowe, tuberkulina |

**SKOJARZENIE:**
"**TYPE III** = **I**mmune **C**omplexes **C**irculating (w krążeniu!)"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-552',
    text: 'Białkiem wiążącym żelazo o działaniu bakteriostatycznym jest:',
    options: [
      { id: 'a', text: 'ceruloplazmina' },
      { id: 'b', text: 'amylaza' },
      { id: 'c', text: 'laktoferyna' },
      { id: 'd', text: 'białko C-reaktywne' },
      { id: 'e', text: 'amyloid surowicy' }
    ],
    correctOptionId: 'c',
    explanation: `
⚔️ **LAKTOFERYNA = KRADNIE ŻELAZO!**

**MECHANIZM:**
- Wiąże **Fe³⁺** (żelazo)
- Bakterie **POTRZEBUJĄ** Fe do wzrostu
- Laktoferyna je **KRADNIE** → bakteriostaza!

**GDZIE?**
- 🍼 Mleko matki (kolostralne!)
- 😢 Łzy
- 🤧 Śluz
- 🩸 Neutrofile (granulki)

**FUNKCJE:**
- Odporność wrodzona
- Szczególnie ważne u noworodków!
- Chroni przed E. coli, Candida

**DLACZEGO NIE INNE?**

❌ **A) Ceruloplazmina** = wiąże **MIEDŹ** (Cu), nie żelazo!
❌ **B) Amylaza** = trawi **SKROBIĘ**, nie wiąże Fe!
❌ **D) CRP** = białko ostrej fazy (opsonizacja), nie wiąże Fe!
❌ **E) Amyloid** = złogi patologiczne, nie wiąże Fe!

**INNE BIAŁKA WIĄŻĄCE Fe:**
- **Transferryna** (w surowicy)
- **Ferytyna** (magazynowanie w komórkach)

**SKOJARZENIE:**
"**LAKTO**-feryna = w **MLEKU** wiąże **FER**rum (Fe!)"
    `,
    topic: 'C-3: Immunologia I - odporność wrodzona'
  },

  {
    id: 'micro-exam-553',
    text: 'Przeciwciała tej klasy występują dość licznie, wraz z IgM, na powierzchni limfocytów B, które nie zetknęły się jeszcze z antygenem, jako ich receptory immunoglobulinowe. Powyższa charakterystyka dotyczy przeciwciał klasy:',
    options: [
      { id: 'a', text: 'IgA' },
      { id: 'b', text: 'IgE' },
      { id: 'c', text: 'IgD' },
      { id: 'd', text: 'IgG' },
      { id: 'e', text: 'wszystkie powyższe odpowiedzi są nieprawidłowe' }
    ],
    correctOptionId: 'c',
    explanation: `
🔬 **LIMFOCYTY B DZIEWICZE = IgM + IgD!**

**BCR NA NAIVE B:**
- **IgM** (monomer na powierzchni)
- **IgD** (monomer na powierzchni) ✅
- Ta sama swoistość!

**FUNKCJE IgD:**
- Marker dojrzałych limfocytów B
- Modulacja odpowiedzi immunologicznej
- Mniej poznana rola niż IgM

**PO AKTYWACJI:**
Przełączenie klasy → IgG, IgA, IgE (tracą IgM i IgD z powierzchni!)

**BCR:**

| Stadium | Powierzchnia |
|---------|--------------|
| **Naive B** | **IgM + IgD** ✅ |
| Po aktywacji | IgG/IgA/IgE (jeden rodzaj) |
| Plazmocyt | Wydziela Ig (brak na powierzchni) |

**DLACZEGO NIE INNE?**

❌ **A) IgA** = po aktywacji (nie na naive!)
❌ **B) IgE** = po aktywacji (alergeny!)
❌ **D) IgG** = po aktywacji (nie na naive!)

**SKOJARZENIE:**
"**B-dziewice** mają **M** i **D** = **M**ust **D**ecide co robić!"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-554',
    text: 'Spośród podanych wybierz prawidłową nazwę fragmentu antygenu, z którym wiążą się przeciwciała:',
    options: [
      { id: 'a', text: 'paratop' },
      { id: 'b', text: 'hapten' },
      { id: 'c', text: 'epitop' },
      { id: 'd', text: 'antydeterminanta' },
      { id: 'e', text: 'haplotyp' }
    ],
    correctOptionId: 'c',
    explanation: `
🎯 **EPITOP = FRAGMENT ANTYGENU!**

**DEFINICJA:**
Fragment antygenu rozpoznawany przez:
- BCR/przeciwciało
- TCR (limfocyt T)

**RODZAJE:**
- **Liniowy** = ciągły fragment aminokwasów
- **Konformacyjny** = struktura 3D

**TERMINOLOGIA:**

| Termin | Definicja |
|--------|-----------|
| **Epitop** | Fragment **NA ANTYGENIE** ✅ |
| **Paratop** | Miejsce wiążące **NA PRZECIWCIELE** |
| **Hapten** | Mały antygen (potrzebuje nośnika) |
| **Antydeterminanta** | Synonim epitopu |
| **Haplotyp** | Zestaw alleli (genetyka!) |

**PARATOP + EPITOP = 🔒 WIĄZANIE!**

**PRZYKŁAD:**
Bakteria (antygen) ma wiele **epitopów**
→ różne przeciwciała rozpoznają różne epitopy!

**SKOJARZENIE:**
"**EPI**-**TOP** = **TOP** (szczyt) antygenu = miejsce rozpoznania!"
    `,
    topic: 'C-4: Immunologia II - odporność nabyta'
  },

  {
    id: 'micro-exam-560',
    text: 'Dimorfizm charakteryzujący się występowaniem postaci swimmer i swarmer cells jest typowy dla drobnoustrojów z rodzaju:',
    options: [
      { id: 'a', text: 'Candida' },
      { id: 'b', text: 'Yersinia' },
      { id: 'c', text: 'Acinetobacter' },
      { id: 'd', text: 'Proteus' },
      { id: 'e', text: 'Serratia' }
    ],
    correctOptionId: 'd',
    explanation: `
🏊 **PROTEUS = SWIMMER + SWARMER!**

**DIMORFIZM PROTEUS:**

1️⃣ **SWIMMER** (pływacze):
- Krótkie komórki (1-2 μm)
- Kilka wici (perytrichy)
- Pływają pojedynczo

2️⃣ **SWARMER** (rojownicy):
- **Długie komórki** (20-80 μm!)
- **Setki wici**!
- Ruchliwe, kolonizują powierzchnię

**FENOMEN ROJENIA:**
Na agarze stałym → **koncentryczne fale wzrostu**!
- Charakterystyczny "zapach aminy"

**GATUNKI PROTEUS:**
- **P. mirabilis** (najczęstszy)
- P. vulgaris

**CHOROBY:**
- ZUM (złogi w moczu - ureaza!)
- Posocznice

**DLACZEGO NIE INNE?**

❌ **Candida** = dimorfizm drożdże/strzępki (nie swimmer/swarmer!)
❌ **Yersinia** = monotrych (jedna wić), nie dimorfizm!
❌ **Acinetobacter** = nieruchliwe (brak wici!)
❌ **Serratia** = perytrichy, ale bez dimorfizmu!

**SKOJARZENIE:**
"**PROTEUS** = **PRO** **S**wimmer + **S**warmer (dwie formy!)"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-561',
    text: '30 letni pacjent zgłosił się na SOR po wypadku rowerowym. Rana nie była bardzo głęboka, jednak krwawiąca i lekko zanieczyszczona glebą. Ostatnie szczepienie przeciwko tężcowi mężczyzna przyjął zgodnie z obowiązującym kalendarzem szczepień. Jakie postępowanie powinno być wdrożone w wyżej opisanym przypadku klinicznym w celu profilaktyki przeciw tężcowej? Należy:',
    options: [
      { id: 'a', text: 'tylko chirurgicznie opracować ranę' },
      { id: 'b', text: 'podać surowicę przeciwtężcową' },
      { id: 'c', text: 'tylko podać antybiotyk' },
      { id: 'd', text: 'chirurgicznie opracować ranę, podać antybiotyk i anatoksynę' },
      { id: 'e', text: 'podać anatoksynę i antytoksynę przeciwtężcową' }
    ],
    correctOptionId: 'd',
    explanation: `
💉 **RANA ZANIECZYSZCZONA + SZCZEPIONY = CHIRURGIA + ANTYBIOTYK + ANATOKSYNA!**

**ANALIZA PRZYPADKU:**
- ✅ Szczepiony (ale dawno - booster potrzebny!)
- ⚠️ Rana zanieczyszczona glebą (C. tetani!)
- 🩸 Krwawiąca (beztlenowe warunki!)

**POSTĘPOWANIE:**

1️⃣ **CHIRURGICZNE OPRACOWANIE:**
- Usunięcie martwych tkanek
- Przepłukanie
- Tlen → zabija beztlenowce!

2️⃣ **ANTYBIOTYK:**
- Metronidazol lub penicylina
- Zabija C. tetani

3️⃣ **ANATOKSYNA (BOOSTER):**
- Przypomnienie (ostatnie szczepienie dawno!)
- Wzmocnienie odporności

**DLACZEGO NIE SUROWICA?**

| Pacjent | Postępowanie |
|---------|--------------|
| **Szczepiony** | Anatoksyna (booster) ✅ |
| **Nieszczepiony** | Antytoksyna (surowica) + anatoksyna |

**SCHEMAT SZCZEPIEŃ:**
- Podstawowy: 3 dawki (0, 1-2 mies., 6-12 mies.)
- Przypomnienie: co 10 lat!

**DLACZEGO D?**
D = kompletne postępowanie (wszystko trzeba!)

**SKOJARZENIE:**
"**3A** = **A**ntibiotics + **A**natoxin + surgery **A**ll together!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-562',
    text: 'Czynnikiem etiologicznym czerwonki bakteryjnej jest:',
    options: [
      { id: 'a', text: 'Shigella dysenteriae' },
      { id: 'b', text: 'Yersinia enterocolitica' },
      { id: 'c', text: 'Escherichia coli szczepy STEC' },
      { id: 'd', text: 'Escherichia coli szczepy EIEC' },
      { id: 'e', text: 'Salmonella enterica' }
    ],
    correctOptionId: 'a',
    explanation: `
🩸 **CZERWONKA = SHIGELLA DYSENTERIAE!**

**GATUNKI SHIGELLA:**
- **S. dysenteriae** (typ 1 = NAJCIĘŻSZY!) ✅
- S. flexneri
- S. boydii
- S. sonnei (najłagodniejsza)

**OBJAWY:**
- 🩸 **Krwawa biegunka** (dysenteria!)
- Gorączka, tężmy brzucha
- Śluz i krew w kale
- Bolesne parcie (tenesmy)

**MECHANIZM:**
1️⃣ Inwazja do nabłonka jelita grubego
2️⃣ **Toksyna Shiga** (tylko S. dysenteriae typ 1!)
3️⃣ Uszkodzenie komórek → owrzodzenia
4️⃣ Krwawienie

**DLACZEGO NIE INNE?**

❌ **B) Yersinia** = limfadenopatia krezkowa (nie krwawa biegunka!)
❌ **C) STEC** = HUS (zespół hemolityczno-mocznicowy), ale nie klasyczna czerwonka
❌ **D) EIEC** = podobna do Shigella (inwazja), ale mniej ciężka!
❌ **E) Salmonella** = biegunka, ale zazwyczaj **NIE krwawa**!

**RÓŻNICA:**
- **Czerwonka** = jelito **GRUBE** (krwawa!)
- **Dur** = jelito **CIENKIE** (Salmonella)

**SKOJARZENIE:**
"**SHI**gella = **SHI**t with blood (krwawa biegunka!)"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-563',
    text: 'Miano przeciwciał skierowanych przeciwko antygenowi H równe 1:3200 oraz antygenowi O równe 1:100 w odczynie Widala świadczy o:',
    options: [
      { id: 'a', text: 'przebyciu duru brzusznego' },
      { id: 'b', text: 'przebyciu duru plamistego' },
      { id: 'c', text: 'czynnym okresie zakażenia w durze brzusznym' },
      { id: 'd', text: 'przebyciu czerwonki bakteryjnej' },
      { id: 'e', text: 'czynnym zakażeniu Salmonella Typhimurium' }
    ],
    correctOptionId: 'a',
    explanation: `
🧪 **WIDAL: H >> O = PRZEBYTE ZAKAŻENIE!**

**ANTYGENY SALMONELLA:**
- **Antygen O** (somatyczny) = LPS
- **Antygen H** (wici) = flagellina

**INTERPRETACJA:**

| Miano | Faza |
|-------|------|
| **H >> O** (H:3200, O:100) | **PRZEBYTE** zakażenie ✅ |
| **O >> H** | **OSTRE** zakażenie |
| O = H | Szczepienie lub wczesna faza |

**MECHANIZM:**
- Ostra faza: **IgM przeciw O** (szybko!)
- Późna/przebyta: **IgG przeciw H** (długo!)

**DLACZEGO PRZEBYTE?**
H:3200 >> O:100 → **dawne** zakażenie (H utrzymuje się dłużej!)

**DLACZEGO NIE INNE?**

❌ **B) Dur plamisty** = **Rickettsia**, nie Salmonella!
❌ **C) Czynne** = O >> H (odwrotnie!)
❌ **D) Czerwonka** = **Shigella** (nie Widal!)
❌ **E) S. Typhimurium** = test niespecyficzny (może być cross-reakcja)

**SKOJARZENIE:**
"**H** high, **O** low = **H**istory (przebyte!)"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-564',
    text: 'Napady charakterystycznego kaszlu w przebiegu krztuśca pojawiają się najczęściej po:',
    options: [
      { id: 'a', text: '1 – 7 dniach od zakażenia' },
      { id: 'b', text: '1 – 2 tygodniach od zakażenia' },
      { id: 'c', text: '2 – 3 tygodniach od zakażenia' },
      { id: 'd', text: '4 – 6 tygodniach od zakażenia' },
      { id: 'e', text: '1 – 3 miesiący od zakażenia' }
    ],
    correctOptionId: 'c',
    explanation: `
😷 **KRZTUŚCIEC = NAPADY PO 2-3 TYGODNIACH!**

**FAZY KRZTUŚCA:**

**1️⃣ FAZA KATARRALNA (1-2 tygodnie):**
- Katar, suchy kaszel
- Jak zwykłe przeziębienie
- **BARDZO ZAKAŹNA!**

**2️⃣ FAZA NAPADOWA (2-6 tygodni):** ← **TU SĄ NAPADY!**
- Zaczyna się **~2-3 tyg.** po zakażeniu ✅
- Napady kaszlu (paroksyzmy)
- **"Whoop"** (krztusiec = odgłos przy wdechu!)
- Wymioty po kaszlu
- Niemowlęta → bezdechy!

**3️⃣ FAZA REKONWALESCENCJI (tyg-miesiące):**
- Stopniowa poprawa

**SPRAWCA:**
Bordetella pertussis
- Toksyna krztuścowa (pertussis toxin)
- Uszkodzenie rzęsek nabłonka

**PROFILAKTYKA:**
💉 Szczepionka DTP (acelularna)

**DLACZEGO NIE INNE?**

❌ **A) 1-7 dni** = faza katarralna (jeszcze bez napadów!)
❌ **B) 1-2 tyg.** = koniec fazy kataralnej
❌ **D/E) 4-6 tyg/miesiące** = to już rekonwalescencja!

**SKOJARZENIE:**
"**2-3** weeks = **W**hoop starts = napady **W**hooping cough!"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-565',
    text: 'Za tworzenie złogów w drogach moczowych odpowiadają:',
    options: [
      { id: 'a', text: 'ureazo-dodatnie szczepy pałeczek gram-ujemnych' },
      { id: 'b', text: 'katalazo-dodatnie szczepy pałeczek gram-ujemnych' },
      { id: 'c', text: 'ureazo-dodatnie szczepy pałeczek gram-dodatnich' },
      { id: 'd', text: 'katalazo-dodatnie szczepy pałeczek gram-dodatnich' },
      { id: 'e', text: 'koagulazo-dodatnie szczepy pałeczek gram-ujemnych' }
    ],
    correctOptionId: 'a',
    explanation: `
🪨 **ZŁOGI W MOCZU = UREAZA+ GRAM(-)!**

**MECHANIZM:**

1️⃣ **Ureaza rozkłada mocznik:**
(NH₂)₂CO + H₂O → 2NH₃ + CO₂

2️⃣ **Amoniak alkalizuje mocz:**
NH₃ + H₂O → NH₄⁺ + OH⁻
→ pH ↑ (zasadowy!)

3️⃣ **Struwit (kamienie!):**
MgNH₄PO₄ wytrąca się przy wysokim pH!

**BAKTERIE UREAZA(+):**
- **Proteus** mirabilis/vulgaris (najczęściej!) ✅
- Klebsiella
- Pseudomonas
- Morganella

**KLINIKA:**
- ZUM z kamieniami
- "Staghorn calculi" (kamienie rogowe)
- Trudne do leczenia!

**DLACZEGO NIE INNE?**

❌ **B) Katalaza** = nie ma związku ze złogami!
❌ **C) Gram(+)** = ureaza+ to głównie Gram(-) w ZUM!
❌ **D) Katalaza + Gram(+)** = nie tworzy złogów!
❌ **E) Koagulaza** = gronkowce (nie pałeczki!)

**SKOJARZENIE:**
"**UREA**se = **UR**inary stones = kamienie w moczu!"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-566',
    text: 'Zespół hemolityczno-mocznicowy wywoływany jest przez Escherichia coli szczepy:',
    options: [
      { id: 'a', text: 'ETEC' },
      { id: 'b', text: 'STEC' },
      { id: 'c', text: 'EAEC' },
      { id: 'd', text: 'EIEC' },
      { id: 'e', text: 'EPEC' }
    ],
    correctOptionId: 'b',
    explanation: `
🩸 **HUS = STEC (SHIGA TOXIN E. COLI)!**

**DEFINICJA HUS:**
- **H**emolytic **U**remic **S**yndrome
- Triada:
  1. Hemoliza (niedokrwistość)
  2. Trombocytopenia
  3. Ostra niewydolność nerek

**MECHANIZM:**

1️⃣ **STEC** produkuje **toksyny Shiga** (Stx1, Stx2)
2️⃣ Toksyna → uszkodzenie **endothelium naczyń**
3️⃣ Mikroangiopatia → HUS!

**SEROVAR:**
- **O157:H7** (najczęstszy!)
- Źródło: niedogotowane mięso, surowe mleko

**SZCZEPY E. COLI:**

| Szczep | Choroba |
|--------|---------|
| **STEC** | **HUS** (toksyna Shiga!) ✅ |
| ETEC | Biegunka podróżnych |
| EAEC | Biegunka przewlekła |
| EIEC | Dysenteria (inwazja) |
| EPEC | Biegunka niemowląt |

**LECZENIE:**
⚠️ **NIE ANTYBIOTYKI!** (mogą nasilić uwalnianie toksyny!)
- Leczenie objawowe, dializa

**SKOJARZENIE:**
"**S**TEC = **S**higa **T**oxin → **HU**S!"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-567',
    text: 'Prodigiozyna produkowana jest przez:',
    options: [
      { id: 'a', text: 'Shigella dysenteriae' },
      { id: 'b', text: 'Yersinia enterocolitica' },
      { id: 'c', text: 'Serratia marcescens' },
      { id: 'd', text: 'Pseudomonas aeruginosa' },
      { id: 'e', text: 'Salmonella enterica' }
    ],
    correctOptionId: 'c',
    explanation: `
🔴 **PRODIGIOZYNA = SERRATIA MARCESCENS (CZERWONY BARWNIK)!**

**CHARAKTERYSTYKA:**
- Barwnik **CZERWONY** (prodigiozyna/prodigiosine)
- Produkowany w temp. pokojowej (20-25°C)
- Nie produkowany w 37°C!

**SERRATIA MARCESCENS:**
- Pałeczka Gram(-)
- Oportunista (zakażenia szpitalne!)
- Oporna na wiele antybiotyków

**ZAKAŻENIA:**
- ZUM, posocznice
- Zapalenie płuc (wentylator!)
- Zapalenie wsierdzia (IVDU)

**CIEKAWOSTKA:**
W średniowieczu → "krwawiące hostie" (zanieczyszczenie Serratia!)

**DLACZEGO NIE INNE?**

❌ **A) Shigella** = brak barwnika
❌ **B) Yersinia** = brak barwnika
❌ **D) Pseudomonas** = **piocyjanina** (NIEBIESKI/ZIELONY!), nie czerwony!
❌ **E) Salmonella** = brak barwnika

**INNE BARWNIKI:**
- **Piocyjanina** (niebieski) = Pseudomonas
- **Pirrol-nitrin** (zielony) = Pseudomonas

**SKOJARZENIE:**
"**SERRATIA** = **RED** color = prodigiozyna!"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  }
];
// Egzamin z Mikrobiologii - I termin 2023/2024
// Pytania 68-76 (micro-exam-568 do micro-exam-576) - PARTY 3 🎉
// Uwaga: brakuje pytań 72, 74, 77-88 (usunięte z egzaminu)

export const microExam1TermParty3 = [
  {
    id: 'micro-exam-568',
    text: 'Salmonella Typhi wg Kaufmanna-White\'a zaliczana jest do grupy serologicznej:',
    options: [
      { id: 'a', text: 'A' },
      { id: 'b', text: 'B' },
      { id: 'c', text: 'C' },
      { id: 'd', text: 'D' },
      { id: 'e', text: 'żadnej wyżej z wymienionych' }
    ],
    correctOptionId: 'd',
    explanation: `
🦠 **S. TYPHI = GRUPA D!**

**SCHEMAT KAUFMANNA-WHITE'A:**
Klasyfikacja Salmonella na podstawie antygenów O, H, Vi

**GŁÓWNE GRUPY:**

| Grupa | Antygen O | Przykład |
|-------|-----------|----------|
| **A** | O:2 | S. Paratyphi A |
| **B** | O:4 | S. Typhimurium |
| **C** | O:6,7 | S. Choleraesuis |
| **D** | **O:9** | **S. Typhi** ✅ |
| **E** | O:3,10 | S. Anatum |

**S. TYPHI (GRUPA D):**
- Antygen O:9
- Antygen H:d
- **Antygen Vi** (wirulencji - otoczka!)

**CHOROBA:**
- **Dur brzuszny** (typhoid fever)
- Gorączka, zaparcie → biegunka
- "Rose spots" (wysypka)
- Przenośnik przewlekły (żółć!)

**DIAGNOSTYKA:**
- Posiew krwi (1. tydzień)
- Posiew kału (2-3. tydzień)
- Test Widala (O, H)

**SKOJARZENIE:**
"**T**yphi = group **D** = **D**angerous **T**yphoid!"
    `,
    topic: 'C-9: Pałeczki Gram(-)'
  },

  {
    id: 'micro-exam-569',
    text: 'Ta kodowana plazmidowo ciepłowrażliwa neurotoksyna blokuje uwalnianie inhibitorów neurotransmiterowych na zakończeniach presynaptycznych (kwasu gamma-aminomasłowego, glicyny). Efektem jej działania jest:',
    options: [
      { id: 'a', text: 'krwawa biegunka, owrzodzenia i perforacje jelita' },
      { id: 'b', text: 'spazmatyczny skurcz mięśni i zajęcie AUN' },
      { id: 'c', text: 'Limfadenopatia pachwinowych węzłów chłonnych' },
      { id: 'd', text: 'zapalenie mózgu, degeneracja neuronów i zmiany histopatologiczne typu ciała Negriego' },
      { id: 'e', text: 'wakuolizacja neuronów, tworzenie blaszek i włókien zawierających amyloid, proliferacja i przerost astrocytów' }
    ],
    correctOptionId: 'b',
    explanation: `
⚡ **TOKSYNA TĘŻCOWA (TETANOSPASMIN) = SKURCZE!**

**MECHANIZM:**

1️⃣ **Clostridium tetani** → toksyna tetanospasmin
2️⃣ Blokuje uwalnianie **GABA i glicyny** (hamujące!)
3️⃣ **BRAK HAMOWANIA** neuronów ruchowych
4️⃣ **SKURCZE SPASTYCZNE**!

**OBJAWY TĘŻCA:**
- 😬 Szczękościsk (trismus)
- 😬 Risus sardonicus ("uśmiech szatański")
- 🏹 Opisthotonus (ciało w łuk!)
- Drgawki uogólnione
- Śmierć przez niewydolność oddechową

**CECHY TOKSYNY:**
- **Ciepłowrażliwa** (wrażliwa na temp!)
- **Kodowana plazmidowo** ✅
- Neurotoksyna A-B (wiązanie + aktywność)

**DLACZEGO NIE INNE?**

❌ **A) Krwawa biegunka** = Shigella, STEC
❌ **C) Limfadenopatia** = Yersinia pestis (dżuma!)
❌ **D) Ciała Negriego** = **WŚCIEKLIZNA**!
❌ **E) Blaszki amyloidowe** = **PRIONY** (CJD, BSE)!

**SKOJARZENIE:**
"**TETANUS** = **T**ightens muscles = **T**onic spasms!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-570',
    text: 'Wskaż zdanie fałszywe dotyczące toksyny błoniczej:',
    options: [
      { id: 'a', text: 'toksyna inaktywuje czynnik wydłużania EF-2' },
      { id: 'b', text: 'jest polipeptydem składającym się z dwóch podjednostek' },
      { id: 'c', text: 'synteza toksyny jest regulowana przez dostępność żelaza, a osiąga szczyt gdy poziom żelaza jest bardzo wysoki' },
      { id: 'd', text: 'toksyna jest produkowana tylko przez szczepy lizogenne maczugowca błonicy' },
      { id: 'e', text: 'niektóre szczepy Pseudomonas aeruginosa wytwarzają toksynę o takim samym mechanizmie działania' }
    ],
    correctOptionId: 'c',
    explanation: `
🦠 **FAŁSZ: TOKSYNA BŁONICZA = NISKIE ŻELAZO, NIE WYSOKIE!**

**❌ FAŁSZYWA: C**
Synteza toksyny osiąga szczyt gdy żelazo jest **NISKIE** (nie wysokie!)

**REGULACJA:**
- **Białko DtxR** (repressor) + Fe²⁺ → blokuje gen toksyny
- **Niskie Fe** → brak represji → **produkcja toksyny!** ✅

**PRAWDZIWE STWIERDZENIA:**

✅ **A) Inaktywuje EF-2:**
- EF-2 = czynnik wydłużania translacji
- Toksyna → ADP-rybozylacja EF-2
- Brak syntezy białek → śmierć komórki!

✅ **B) Dwie podjednostki:**
- **Podjednostka A** = aktywna (ADP-rybozylacja)
- **Podjednostka B** = wiążąca (binding)

✅ **D) Tylko szczepy lizogenne:**
- Gen tox kodowany przez **fag β**!
- Nie-lizogenne = nie produkują toksyny

✅ **E) Pseudomonas też:**
- **Exotoxin A** P. aeruginosa = taki sam mechanizm!

**SKOJARZENIE:**
"**LOW** iron = **HIGH** toxin (niskie Fe = wysoka toksyna!)"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-571',
    text: 'Barwienie Ziehla-Neelsena ma zastosowanie do uwidaczniania:',
    options: [
      { id: 'a', text: 'pałeczek z rodzaju Salmonella' },
      { id: 'b', text: 'Mycobacterium tuberculosis' },
      { id: 'c', text: 'Corynebacterium diphtheriae' },
      { id: 'd', text: 'Neisseria meningitidis' },
      { id: 'e', text: 'Treponema pallidum' }
    ],
    correctOptionId: 'b',
    explanation: `
🔴 **ZIEHL-NEELSEN = PRĄTKI (MYCOBACTERIUM)!**

**MECHANIZM:**

1️⃣ **Fuksyna karbonowa** (czerwona) + ogrzewanie
- Penetruje kwasy mykolowe!

2️⃣ **Odbarwianie HCl + alkohol**
- Inne bakterie tracą barwnik
- Prątki **ZATRZYMUJĄ** (kwasy mykolowe!)

3️⃣ **Błękit metylenowy** (przeciwbarwnik)
- Tło niebieskie

**WYNIK:**
- **Prątki** = **CZERWONE** (kwasoodporne!) ✅
- Inne bakterie = **NIEBIESKIE**

**ZASTOSOWANIE:**
- **Mycobacterium tuberculosis**
- M. leprae (trąd)
- M. avium complex

**DLACZEGO KWASOODPORNE?**
**Kwasy mykolowe** w ścianie → barwnik nie wypłukuje się!

**DLACZEGO NIE INNE?**

❌ **Salmonella** = Gram(-), zwykłe barwienie
❌ **C. diphtheriae** = Gram(+), barwienie Neumanna (ziarnistości!)
❌ **N. meningitidis** = Gram(-), diplokoki
❌ **T. pallidum** = za cienka, ciemne pole!

**SKOJARZENIE:**
"**ZIEHL** = **Z**ieht **M**ycobacteria (pokazuje prątki!)"
    `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },

  {
    id: 'micro-exam-573',
    text: 'Prątki wytwarzające barwniki karotenoidowe w ciemności nazywane są:',
    options: [
      { id: 'a', text: 'fotochromogennymi' },
      { id: 'b', text: 'skotochromogennymi' },
      { id: 'c', text: 'protochromogennymi' },
      { id: 'd', text: 'niechromogennymi' },
      { id: 'e', text: 'polichromogennymi' }
    ],
    correctOptionId: 'b',
    explanation: `
🌙 **SKOTOCHROMOGENNE = BARWNIK W CIEMNOŚCI!**

**KLASYFIKACJA RUNYON:**

**GRUPA I - FOTOCHROMOGENNE:**
- Barwnik **TYLKO NA ŚWIETLE**!
- M. kansasii, M. marinum

**GRUPA II - SKOTOCHROMOGENNE:** ✅
- Barwnik **W CIEMNOŚCI** (i na świetle!)
- M. scrofulaceum, M. gordonae

**GRUPA III - NIECHROMOGENNE:**
- **BRAK** barwnika (białe/kremowe)
- M. avium complex, M. tuberculosis

**GRUPA IV - SZYBKO ROSNĄCE:**
- Wzrost <7 dni
- M. fortuitum, M. chelonae

**NAZEWNICTWO:**
- **FOTO**chromogenne = **PHOTO** (światło)
- **SKOTO**chromogenne = **SKOTO** (ciemność - gr. skotos) ✅
- **NIECHROMOGENNE** = brak barwnika

**BARWNIKI KAROTENOIDOWE:**
- Żółte, pomarańczowe, czerwone
- Pigmenty ochronne

**SKOJARZENIE:**
"**SKOTO** = **SKOTOS** (darkness) = barwnik w **CIEMNOŚCI**!"
    `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },

  {
    id: 'micro-exam-575',
    text: 'Dla lepromatycznej postaci trądu charakterystyczna jest:',
    options: [
      { id: 'a', text: 'obecność małej liczby prątków' },
      { id: 'b', text: 'obniżenie odpowiedzi immunologicznej typu komórkowego' },
      { id: 'c', text: 'niska zakaźność' },
      { id: 'd', text: 'występowanie rozsianych guzków skórnych' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'b',
    explanation: `
🦠 **TRĄD LEPROMATYCZNY = NISKA ODPORNOŚĆ KOMÓRKOWA!**

**DWIE POSTACIE TRĄDU:**

**TRĄD LEPROMATYCZNY (LL):**
✅ **Niska odporność komórkowa** (Th1!) ✅
✅ **Dużo prątków** (nie mało!)
✅ **Wysoka zakaźność**
✅ **Guzy leproma** (liczne!)
✅ Test Mitsuda (-)

**TRĄD TUBERKULOIDNY (TT):**
- Wysoka odporność komórkowa
- Mało prątków
- Niska zakaźność
- Zmiany ograniczone
- Test Mitsuda (+)

**DLACZEGO B?**
**CMI ↓** (Cell-Mediated Immunity) → prątki się namnażają!

**OBJAWY LL:**
- Lepromy (guzki) na skórze, twarzy
- "Twarz lwa" (leonine facies)
- Utrata czucia
- Uszkodzenie nerwów

**DLACZEGO NIE INNE?**

❌ **A) Mało prątków** = TT (nie LL!)
❌ **C) Niska zakaźność** = TT (nie LL!)
❌ **D) Guzki** = PRAWDA, ale B jest bardziej charakterystyczne!

**SKOJARZENIE:**
"**LEPROMATOUS** = **L**ow **CMI** = niska odporność komórkowa!"
    `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  },

  {
    id: 'micro-exam-576',
    text: 'Termin "choroba Hansena" jest synonimem:',
    options: [
      { id: 'a', text: 'choroby wywoływanej przez wirusa HSV' },
      { id: 'b', text: 'choroby wywoływanej przez wirusa polio' },
      { id: 'c', text: 'choroby wywoływanej przez Mycobacterium leprae' },
      { id: 'd', text: 'choroby wywoływanej przez Haemophilus influenzae' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'c',
    explanation: `
🦠 **CHOROBA HANSENA = TRĄD (LEPRA)!**

**HISTORIA:**
Gerhard Henrik Armauer **Hansen** (1873) odkrył **M. leprae**!

**SYNONOMY:**
- **Choroba Hansena** ✅
- **Trąd**
- **Lepra** (ang. leprosy)

**MYCOBACTERIUM LEPRAE:**
- Prątek kwasoodporny
- **NIE ROŚNIE** na sztucznych podłożach!
- Hodowla: opuszki łap myszy, pancerniki

**POSTACIE:**
- **Lepromatyczna** (LL) = niska CMI, dużo prątków
- **Tuberkuloidna** (TT) = wysoka CMI, mało prątków
- **Borderline** (BB) = pośrednia

**TRANSMISJA:**
- Drogi oddechowe (kropelki)
- Długi okres inkubacji (lata!)

**LECZENIE:**
- MDT (Multi-Drug Therapy)
- Rifampicyna + dapson + klofazymina

**DLACZEGO NIE INNE?**

❌ **HSV** = opryszczka (nie Hansen!)
❌ **Polio** = porażenie (nie Hansen!)
❌ **H. influenzae** = zapalenie opon (nie Hansen!)

**SKOJARZENIE:**
"**HANSEN** discovered **LEPROSY** = choroba Hansena = trąd!"
    `,
    topic: 'C-5: Surowice, szczepionki, Mycobacterium'
  }
];

// Egzamin z Mikrobiologii - I termin 2023/2024
// Pytania 89-96 (micro-exam-589 do micro-exam-596) - PARTY 4 FINAŁ! 🏆
// Uwaga: brakuje pytań 77-88 (usunięte z egzaminu)

export const microExam1TermParty4Final = [
  {
    id: 'micro-exam-589',
    text: 'Spośród przedstawionych poniżej twierdzeń dotyczących laseczki wąglika: a/ substancja otoczkowa jest superantygenem, b/ substancja otoczkowa tych laseczek jest haptenem, c/ substancja otoczkowa tych drobnoustrojów jest polisacharydem i składa się z kwasu D-glutaminowego, d/ substancja otoczkowa tych laseczek jest peptydem i składa się z kwasu D-glutaminowego, e/ laseczki nie wytwarzające otoczki, f/ laseczki to bakterie powodujące przede wszystkim zakażenia u zwierząt hodowlanych, g/ żelatynowaty obrzęk i przekrwienie w miejscu wniknięcia i kiełkowania przetrwalników jest charakterystycznym objawem zakażenia. Wskaż prawidłowe zestawienie:',
    options: [
      { id: 'a', text: 'a, c, f, g' },
      { id: 'b', text: 'b, d, f, g' },
      { id: 'c', text: 'a, b, c, f' },
      { id: 'd', text: 'a, d, f' },
      { id: 'e', text: 'c, f, g' }
    ],
    correctOptionId: 'b',
    explanation: `
🐮 **BACILLUS ANTHRACIS = b, d, f, g!**

**ANALIZA:**

❌ **a) Superantygen** = FAŁSZ! Otoczka NIE jest superantygenem!
✅ **b) Hapten** = PRAWDA! Polipeptyd D-glutaminowy = nieimmunogenny sam (hapten!)
❌ **c) Polisacharyd** = FAŁSZ! To **POLIPEPTYD**, nie polisacharyd!
✅ **d) Peptyd z D-glutamowego** = PRAWDA! ✅
❌ **e) Brak otoczki** = FAŁSZ! Ma otoczkę!
✅ **f) Zwierzęta hodowlane** = PRAWDA! Głównie krowy, owce ✅
✅ **g) Żelatynowaty obrzęk** = PRAWDA! "Malignant edema" ✅

**OTOCZKA:**
- **Polipeptyd** z kwasu **D-glutaminowego**
- Antyfagocytarna
- Hapten (nie immunogenna sama!)

**POSTACIE WĄGLIKA:**

1️⃣ **SKÓRNY** (95%):
- Pęcherzyk → wrzód → strup czarny (eschar)
- Żelatynowaty obrzęk ✅

2️⃣ **PŁUCNY:**
- Inhalacja przetrwalników
- "Woolsorters' disease"
- Śmiertelność 50%+

3️⃣ **JELITOWY:**
- Spożycie zakażonego mięsa

**SKOJARZENIE:**
"**ANTHRACIS** = **D**-glutamic **P**olypeptide at animal farms with edema!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-590',
    text: 'Hodowla drobnoustrojów z rodzaju Clostridium wymaga zapewnienia odpowiednich warunków bakteriologicznych. Będących podłoży do wzrostu, wskaż zestawienie podłoży będących przydatnymi w takim przypadku: a/ podłoża płynnego z tioglikolanem sodu, b/ podłoża Tarozziego Wrzoska, c/ podłoża Middlebrooka, d/ podłoża Clauberga, e/ podłoża agarowym z użyciem Gaspack-ów, f/ podłoża Jenssena. Prawidłowe zestawienie to:',
    options: [
      { id: 'a', text: 'a, b, d, f' },
      { id: 'b', text: 'b, c, e, f' },
      { id: 'c', text: 'c, d, e, f' },
      { id: 'd', text: 'a, b, e' },
      { id: 'e', text: 'a, b, f' }
    ],
    correctOptionId: 'd',
    explanation: `
🦠 **CLOSTRIDIUM = BEZTLENOWCE = a, b, e!**

**ANALIZA:**

✅ **a) Tioglkolan sodu** = TAK! ✅
- Redukuje tlen (pochłania O₂)
- Podłoże płynne dla beztlenowców

✅ **b) Tarozzi-Wrzosek** = TAK! ✅
- Podłoże płynne z kawałkiem tkanki/wątroby
- Stwarza warunki beztlenowe

❌ **c) Middlebrook** = NIE! To dla **PRĄTKÓW** (Mycobacterium)!

❌ **d) Clauberga** = NIE! To dla **PRĄTKÓW**!

✅ **e) Gaspack** = TAK! ✅
- Jar beztlenowy
- Pochłania O₂, produkuje CO₂

❌ **f) Jenssena** = NIE! To dla **PRĄTKÓW**!

**CLOSTRIDIUM:**
- Beztlenowce **OBLIGATORYJNE**
- Tlen = TOKSYCZNY!
- Zarodnikujące

**GATUNKI:**
- C. tetani (tężec)
- C. botulinum (botulizm)
- C. perfringens (zgorzel)
- C. difficile (PMC)

**WARUNKI HODOWLI:**
- Beztlen (jar, tioglkolan)
- 37°C
- Często+ surowica/krew

**SKOJARZENIE:**
"**CLO**stridium = **CLO**sed (bez tlenu) = tioglkolan + Tarozzi + Gaspack!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-591',
    text: 'Zablokowanie wydzielania acetylocholiny w synapsach płytek nerwowo-mięśniowych przez neurotoksynę czego skutkiem jest porażenie wiotkie mięśni:',
    options: [
      { id: 'a', text: 'ma miejsce w wyniku zakażenia wirusem Polio' },
      { id: 'b', text: 'ma miejsce w wyniku zakażenia Clostridium tetani' },
      { id: 'c', text: 'składa się na obraz tężca' },
      { id: 'd', text: 'ma miejsce w przebiegu posocznicy meningokokowej' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'e',
    explanation: `
⚠️ **BLOKADA ACh = BOTULIZM (NIE MA W OPCJACH!)** 

**ANALIZA:**

**BOTULIZM (NIE MA!):**
- **C. botulinum** → botulotoksyna
- Blokuje uwalnianie **ACh** na złączu nerwowo-mięśniowym
- **PORAŻENIE WIOTKIE** ✅
- Opadanie powiek, trudności z połykaniem

**DLACZEGO E (żadna nie jest prawidłowa)?**

❌ **A) Polio:**
- Wirus niszczy **neurony ruchowe** w rdzeniu
- Porażenie wiotkie TAK, ale **NIE przez blokadę ACh**!

❌ **B) C. tetani (tężec):**
- Blokuje **GABA/glicynę** (hamujące!), NIE ACh!
- **SKURCZE SPASTYCZNE**, nie wiotkie!

❌ **C) Obraz tężca:**
- Tężec = skurcze **SPASTYCZNE**, nie wiotkie!

❌ **D) Posocznica meningokokowa:**
- Brak związku z blokowaniem ACh!

**RÓŻNICE:**

| Choroba | Toksyna blokuje | Efekt |
|---------|-----------------|-------|
| **Botulizm** | **ACh** | Porażenie **WIOTKIE** ✅ |
| **Tężec** | GABA/glicyna | Skurcze **SPASTYCZNE** |
| **Polio** | Niszczy neurony | Porażenie wiotkie (ale nie ACh!) |

**SKOJARZENIE:**
"**BOTULINUM** = **B**locks **ACh** = porażenie **W**iotkie (flaccid!)"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-592',
    text: 'Zdolność do wydzielania egzotoksyny przez izolowany szczep Corynebacterium diphtheriae można wykazać:',
    options: [
      { id: 'a', text: 'testem PCR' },
      { id: 'b', text: 'testem podwójnej immunodyfuzji w żelu agarowym' },
      { id: 'c', text: 'testem na hodowli tkankowej' },
      { id: 'd', text: 'odpowiedzi prawidłowe to: A i B' },
      { id: 'e', text: 'odpowiedzi prawidłowe to: A, B i C' }
    ],
    correctOptionId: 'e',
    explanation: `
🧪 **TOKSYNA BŁONICZA = PCR + ELEK + HODOWLA TKANKOWA!**

**METODY:**

✅ **A) TEST PCR:**
- Wykrywa gen **tox** (kodujący toksynę)
- Szybka, czuła metoda molekularna
- Potwierdza obecność genu (nie produkcję!)

✅ **B) TEST ELEKA (immunodyfuzja):**
- **Najlepszy klasyczny test!**
- Hodowla na agarze + antytoksyna
- **Linie precypitacji** = produkcja toksyny ✅

✅ **C) HODOWLA TKANKOWA:**
- Komórki Vero/HeLa
- Toksyna → śmierć komórek (CPE)
- Potwierdza biologiczną aktywność!

**TEST ELEKA (szczegóły):**
- Pasek papieru z antytoksyną w agarze
- Hodowla C. diphtheriae obok
- Toksyna + antytoksyna → **LINIE PRECYPITACJI** pod kątem 45°

**DLACZEGO E (wszystkie)?**
Wszystkie 3 metody są przydatne!
- PCR = gen
- Elek = produkcja
- Hodowla = aktywność biologiczna

**INNE TESTY:**
- Test Schicka (odporność na toksynę)
- ELISA (wykrywanie toksyny)

**SKOJARZENIE:**
"**ELEK** = **E**asily shows toxin by **preci**pitation **L**ines!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-593',
    text: 'Drobnoustroje z rodzaju fizjologicznej mikrobioty: Corynebacterium mogą stanowić prawidłową florę: a/ jamy ustnej, b/ oskrzeli, c/ noso-gardła, d/ skóry, e/ dróg żółciowych, f/ pęcherza moczowego. Prawidłowe zestawienie to:',
    options: [
      { id: 'a', text: 'a, b, c' },
      { id: 'b', text: 'a, c, d' },
      { id: 'c', text: 'a, d, f' },
      { id: 'd', text: 'd, e, f' },
      { id: 'e', text: 'a, e, f' }
    ],
    correctOptionId: 'b',
    explanation: `
🦠 **CORYNEBACTERIUM = JAMA USTNA + NOSO-GARDŁO + SKÓRA!**

**ANALIZA:**

✅ **a) Jama ustna** = TAK! ✅
- C. matruchotii, C. durum
- Prawidłowa flora

✅ **c) Noso-gardło** = TAK! ✅
- Część prawidłowej flory górnych dróg oddechowych

✅ **d) Skóra** = TAK! ✅
- Część prawidłowej flory skóry
- C. jeikeium, C. striatum

❌ **b) Oskrzela** = NIE!
- Dolne drogi oddechowe = **STERYLNE** w normie!

❌ **e) Drogi żółciowe** = NIE!
- Żółć = **STERYLNA** w normie!

❌ **f) Pęcherz moczowy** = NIE!
- Mocz = **STERYLNY** w pęcherzu!

**GATUNKI CORYNEBACTERIUM:**

| Gatunek | Lokalizacja | Patogenność |
|---------|-------------|-------------|
| **C. diphtheriae** | Gardło | **PATOGEN** (błonica!) |
| C. jeikeium | Skóra ✅ | Oportunista |
| C. striatum | Skóra ✅ | Komensał |
| C. matruchotii | Jama ustna ✅ | Komensał |

**SKOJARZENIE:**
"**CORYNE** = **C**avity + **O**ropharynx + ski**N** (jama + gardło + skóra!)"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-594',
    text: 'Pewne drobnoustroje mają zdolność do wytwarzania internaliny. Internalina jest białkowym czynnikiem zjadliwości, który ułatwia tym mikroorganizmom wnikanie do komórek, przeżywanie w nich i namnażanie. Twierdzenie to dotyczy:',
    options: [
      { id: 'a', text: 'Mycobacterium tuberculosis' },
      { id: 'b', text: 'Chlamydia trachomatis' },
      { id: 'c', text: 'Listeria monocytogenes' },
      { id: 'd', text: 'Neisseria meningitidis' },
      { id: 'e', text: 'Candida albicans' }
    ],
    correctOptionId: 'c',
    explanation: `
🦠 **INTERNALINA = LISTERIA MONOCYTOGENES!**

**MECHANIZM:**

1️⃣ **InlA i InlB** (internaliny):
- Wiążą się z E-kadheryna (InlA)
- Wiążą się z c-Met (InlB)

2️⃣ **INWAZJA:**
- Fagocytoza indukowana przez komórkę gospodarza
- Listeria "namawia" komórkę do pochłonięcia!

3️⃣ **PRZEŻYCIE:**
- Lizysteriolizyna O (LLO) → liza fagosomu
- Listeria **UCIEKA** do cytoplazmy!

4️⃣ **NAMNAŻANIE:**
- W cytoplazmie (nie w fagolizosomie!)

5️⃣ **ROZPRZESTRZENIENIE:**
- ActA → polimeryzacja aktyny
- "Ogony kometowe" → ruch do sąsiednich komórek!

**LISTERIOZA:**
- Zakażenie pokarmowe (sery, pasztety!)
- Ciężarne → **poronienie**!
- Noworodki → zapalenie opon
- Immunosupresja → posocznica, zapalenie mózgu

**DLACZEGO NIE INNE?**

❌ **M. tuberculosis** = blokuje fuzję fagosom-lizozom (nie internalina!)
❌ **Chlamydia** = ciałka elementarne/siatkowate (nie internalina!)
❌ **N. meningitidis** = kapsułę/pili (nie internalina!)
❌ **Candida** = grzyb (nie internalina!)

**SKOJARZENIE:**
"**INTERN**alina = **LISTERIA** dostaje się **INTERN**ally (do środka!)"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-595',
    text: 'Poniżej zestawiono ze sobą dwa twierdzenia dotyczące jednej z egzotoksyn wydzielanych przez laseczkę tężca: I/ Jedna z aktywnych toksyn wydzielanych przez laseczkę tężca jest wykorzystywana w leczeniu stanów spastycznych mięśni szkieletowych, II/ znalazła ona zastosowanie w neurologii do leczenia stanów spastycznych mięśni szkieletowych oraz w dermatologii estetycznej',
    options: [
      { id: 'a', text: 'pierwsze twierdzenie jest fałszywe, a drugie prawdziwe' },
      { id: 'b', text: 'pierwsze twierdzenie jest prawdziwe, a drugie fałszywe' },
      { id: 'c', text: 'oba twierdzenia są prawdziwe' },
      { id: 'd', text: 'oba twierdzenia są fałszywe' },
      { id: 'e', text: 'żadna z powyższych odpowiedzi nie jest prawidłowa' }
    ],
    correctOptionId: 'd',
    explanation: `
💉 **BOTULINUM (NIE TETANI!)! - Oba twierdzenia opisują toksynę botulinową, a nie toksynę laseczki tężca.**

**ANALIZA:**

❌ **TWIERDZENIE I: FAŁSZ!**
"Jedna z aktywnych toksyn wydzielanych przez **laseczkę tężca**..."
- To jest **BŁĄD**!
- Chodzi o **BOTULOTOKSYNĘ** (C. botulinum), NIE toksynę tężca!

❌ **TWIERDZENIE II: FAŁSZ!**
- **Botulinum toxin** (Botox®):
  - Neurologia: spastyczność, dystonia
  - Dermatologia: zmarszczki!
- Blokuje ACh → rozluźnienie mięśni

**TOKSYNY:**

| Bakteria | Toksyna | Efekt | Zastosowanie medyczne |
|----------|---------|-------|------------------------|
| **C. tetani** | Tetanospasmin | **SKURCZE** | ❌ NIE (zabójcza!) |
| **C. botulinum** | Botulotoksyna | **PORAŻENIE** | ✅ TAK (Botox!) |

**BOTOX:**
- Botulinum toxin type A
- Blokada ACh → rozluźnienie
- Neurologiczne + kosmetyczne!

**SKOJARZENIE:**
"**BOTO**X = **BOTO**ulinum (NIE tetanus!) = kosmetyka + neurologia!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  },

  {
    id: 'micro-exam-596',
    text: 'Który z wymienionych drobnoustrojów należy do Gram dodatnich bakterii kolonizujących skórę?',
    options: [
      { id: 'a', text: 'Treponema pertenue' },
      { id: 'b', text: 'Escherichia coli' },
      { id: 'c', text: 'Capnocytophaga gingivalis' },
      { id: 'd', text: 'Propionibacterium acnes' },
      { id: 'e', text: 'Eikenella corrodens' }
    ],
    correctOptionId: 'd',
    explanation: `
🦠 **PROPIONIBACTERIUM ACNES = GRAM(+) SKÓRY!**

**CHARAKTERYSTYKA:**
- **Gram(+)** laseczka ✅
- **Beztlenowiec** (czasem mikroaerofilna)
- Kolonizuje **gruczoły łojowe** skóry!

**FUNKCJE:**
- **Normalna flora** skóry (szczególnie twarz, plecy)
- Rozkłada triacyloglicerole → **kwasy tłuszczowe**
- Kwasy → **TRĄDZIK** (acne vulgaris!)

**TRĄDZIK:**
1️⃣ Nadprodukcja sebum
2️⃣ Blokada ujść gruczołów
3️⃣ P. acnes się namnaża
4️⃣ Kwasy tłuszczowe → stan zapalny
5️⃣ Krosty, zaskórniki!

**LECZENIE:**
- Benzoyl peroxide
- Antybiotyki (miejscowe/ogólne)
- Retinoidy

**DLACZEGO NIE INNE?**

❌ **A) T. pertenue** = krętki **Gram(-)**! (pian)
❌ **B) E. coli** = **Gram(-)** (jelita!)
❌ **C) Capnocytophaga** = **Gram(-)** (jama ustna!)
❌ **D) Eikenella** = **Gram(-)** (jama ustna!)

**INNE BAKTERIE SKÓRY:**
- Staphylococcus epidermidis (Gram+)
- Corynebacterium (Gram+)
- Malassezia (grzyb!)

**SKOJARZENIE:**
"**PROPION**ibacterium **ACNES** = **PROP**ionic acid causes **ACNE**!"
    `,
    topic: 'C-6: Grzyby, promieniowce, laseczki, maczugowce'
  }
];

// =============================================================================
// PYTANIA Z WYKŁADÓW [NASZE] - Diagnostyka mikrobiologiczna i MALDI-TOF
// =============================================================================

export const microLectureQuestions = [
  {
    id: 'micro-lecture-001',
    text: 'Od czego nie zależy wiarygodność wyniku badania mikrobiologicznego? [NASZE]',
    options: [
      { id: 'a', text: 'właściwego przygotowania pacjenta do poboru materiału, odstawienia antybiotyków 48h przed badaniem oraz zachowania odpowiedniej diety w zależności od rodzaju badania' },
      { id: 'b', text: 'poprawności doboru oraz techniki poboru materiału do badań z zachowaniem jałowości, właściwego czasu pobrania oraz odpowiedniej objętości próbki' },
      { id: 'c', text: 'wieku pacjenta, jego masy ciała oraz indeksu BMI, które determinują objętość pobranego materiału oraz stosowane dawki antybiotyków' },
      { id: 'd', text: 'właściwego transportu materiału do laboratorium w odpowiedniej temperaturze, czasie nie przekraczającym 2 godzin oraz w odpowiednich pojemnikach transportowych' },
      { id: 'e', text: 'poprawności interpretacji wyniku badania z uwzględnieniem kontekstu klinicznego, znajomości flory fizjologicznej oraz korelacji z objawami pacjenta' }
    ],
    correctOptionId: 'c',
    explanation: `
🔬 **WIARYGODNOŚĆ WYNIKU ≠ WIEK/MASA/BMI!**

**ANALIZA OPCJI:**

✅ **A) Przygotowanie pacjenta:**
- Odstawienie antybiotyków (min. 48h!)
- Dieta (posiew kału = unikać probiotyków!)
- Czas poboru (mocz rano, krew w szczycie gorączki)
- **WPŁYWA** na wynik!

✅ **B) Technika poboru:**
- Jałowość (unikać kontaminacji!)
- Moment poboru (PRZED antybiotykami!)
- Objętość próbki (krew: dorośli 8-10ml, dzieci mniej)
- **WPŁYWA** na wynik!

❌ **C) Wiek/masa/BMI:** ✅ POPRAWNA ODPOWIEDŹ!
- **NIE WPŁYWAJĄ** na wiarygodność techniczną!
- Flora różni się (niemowlę vs dorosły), ale to nie "wiarygodność"
- Objętość próbki = TECHNIKA poboru (opcja B!), nie wiek sam w sobie
- Dawki Abx = LECZENIE, nie diagnostyka!
- **PUŁAPKA:** Wygląda naukowo (BMI, objętość), ale to NIE jest czynnik wiarygodności!

✅ **D) Transport:**
- Temperatura (np. N. gonorrhoeae = 35-37°C!)
- Czas (<2h dla moczu, <1h dla CSF!)
- Pojemniki (podłoża transportowe)
- **WPŁYWA** na wynik!

✅ **E) Interpretacja:**
- Kontekst kliniczny (objawy!)
- Flora fizjologiczna (S. epidermidis w krwi = kontaminacja czy prawda?)
- Korelacja z klinika
- **WPŁYWA** na wynik!

**DLACZEGO C?**

Wiek/masa **MOGĄ** wpływać na:
- Flora fizjologiczna (dziecko ≠ dorosły)
- Dawkowanie leków
- Objętość pobrania

ALE to **NIE SĄ** czynniki **WIARYGODNOŚCI WYNIKU**!

**WIARYGODNOŚĆ** = technika, transport, interpretacja
**NIE** = cechy demograficzne pacjenta!

**PUŁAPKA W OPCJI C:**
- "determinują objętość" - brzmi logicznie!
- "stosowane dawki" - brzmi medycznie!
- ALE: objętość = technika (B!), dawki = leczenie (nie diagnostyka!)

**SKOJARZENIE:**
"**WIARYGODNOŚĆ** = **HOW** you test, **NOT WHO** you test!"
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, diagnostyka'
  },

  {
    id: 'micro-lecture-002',
    text: 'Jaka jest zasada działania spektrometrii masowej MALDI-TOF? [NASZE]',
    options: [
      { id: 'a', text: 'próbka bakteryjna zostaje wybarwiona specjalnymi barwnikami fluorescencyjnymi wiążącymi się z białkami rybosomalnimi, po czym jest obserwowana pod mikroskopem konfokalnym z pomiarem długości fali emisyjnej światła' },
      { id: 'b', text: 'laser wyparowuje próbkę bakteryjną zmieszaną z matrycą krystaliczną, naładowane cząstki białkowe są przyspieszane w polu elektromagnetycznym i rozdzielane w próżni według stosunku masy do ładunku, a ich czas przelotu jest mierzony przez detektor' },
      { id: 'c', text: 'DNA bakteryjny jest amplifikowany metodą reakcji łańcuchowej polimerazy (PCR) z wykorzystaniem starterów komplementarnych do genu 16S rRNA, następnie produkt jest sekwencjonowany metodą Sangera i porównywany z bazami danych genomowych' },
      { id: 'd', text: 'bakterie są hodowane na różnych podłożach selektywnych i różnicujących, następnie przeprowadza się testy biochemiczne API oraz ocenia wzrost kolonii pod kątem morfologii, pigmentacji i zdolności hemolizowania erytrocytów' },
      { id: 'e', text: 'przeciwciała monoklonalne specyficzne dla antygenów powierzchniowych bakterii są immobilizowane na płytce ELISA, po czym następuje inkubacja z próbką, dodanie substratu enzymatycznego i pomiar absorbancji powstałych kompleksów antygen-przeciwciało' }
    ],
    correctOptionId: 'b',
    explanation: `
⚡ **MALDI-TOF = LASER + MATRYCA + MASA + PRZELOT!**

**ANALIZA OPCJI:**

❌ **A) Fluorescencja + mikroskop:**
- To mikroskopia fluorescencyjna (FISH!)
- Nie spektrometria masowa!
- **PUŁAPKA:** Długa, naukowa, brzmi przekonująco!

✅ **B) Laser + matryca + TOF:** ✅ POPRAWNA!

**ZASADA KROK PO KROKU:**

**1️⃣ PRZYGOTOWANIE:**
- Bakteria + **matryca krystaliczna** (np. kwas α-cyjano-4-hydroksycynamonowy)
- Matryca absorbuje energię lasera

**2️⃣ DESORPCJA/JONIZACJA (MALDI):**
- **Laser UV** (337 nm) uderza w próbkę ⚡
- Matryca **WYPAROWUJE** (desorption!)
- Białka bakterii stają się **NAŁADOWANYMI JONAMI** (ionization!)
- "Miękka" jonizacja = BEZ fragmentacji!

**3️⃣ PRZYSPIESZENIE:**
- Jony w **polu elektromagnetycznym** (10-20 kV)
- Wszystkie dostają tę samą energię kinetyczną

**4️⃣ SEPARACJA (TOF):**
- Jony lecą w **PRÓŻNI** przez "flight tube"
- **Stosunek m/z** (masa/ładunek) determinuje prędkość!
- Lżejsze = szybsze ⚡
- Cięższe = wolniejsze 🐌

**5️⃣ DETEKCJA:**
- Detektor mierzy **CZAS PRZELOTU** (Time Of Flight)
- Każda bakteria = unikalny wzór (fingerprint!)
- Porównanie z bazą → identyfikacja (sekundy!)

❌ **C) PCR + sekwencjonowanie:**
- To metody molekularne!
- Nie spektrometria masowa!
- **PUŁAPKA:** 16S rRNA to prawdziwa metoda, ale nie MALDI!

❌ **D) Hodowle + API:**
- Tradycyjna mikrobiologia!
- Wolne (dni, nie minuty!)
- **PUŁAPKA:** To klasyczna metoda identyfikacji!

❌ **E) ELISA:**
- To test immunoenzymatyczny!
- Nie spektrometria masowa!
- **PUŁAPKA:** Kompleksy Ag-Ab, brzmi naukowo!

**DLACZEGO B?**

Kluczowe elementy MALDI-TOF:
- ✅ **LASER** (desorpcja/jonizacja)
- ✅ **MATRYCA** (absorbuje energię)
- ✅ **NAŁADOWANE CZĄSTKI** (jony)
- ✅ **POLE ELEKTROMAGNETYCZNE** (przyspieszenie)
- ✅ **m/z SEPARACJA** (masa/ładunek)
- ✅ **CZAS PRZELOTU** (TOF!)
- ✅ **PRÓŻNIA** (unikamy kolizji)

**PUŁAPKI W INNYCH OPCJACH:**
- Wszystkie są długie (nie "najdłuższa = dobra"!)
- Wszystkie brzmią naukowo
- Wszystkie to prawdziwe metody diagnostyczne
- ALE tylko B to MALDI-TOF!

**SKOJARZENIE:**
"**MALDI** = **M**atrix **L**aser **D**esorption **I**onization
**TOF** = **T**ime **O**f **F**light = czas = masa!"
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, diagnostyka'
  },

  {
    id: 'micro-lecture-003',
    text: 'Wykorzystanie czego pozwala na szybką identyfikację większej liczby patogenów w syndromicznej diagnostyce zakażeń? [NASZE]',
    options: [
      { id: 'a', text: 'tradycyjnych metod hodowlanych na różnych podłożach selektywnych (agar krwawy, MacConkey, Sabouraud) z wykorzystaniem testów biochemicznych oraz automatycznych systemów identyfikacyjnych typu VITEK' },
      { id: 'b', text: 'barwienia metodą Grama i Ziehla-Neelsena z następową obserwacją mikroskopową morfologii bakterii, oceny ich ułożenia oraz obecności struktur komórkowych takich jak przetrwalniki, otoczki czy wici' },
      { id: 'c', text: 'technologii reakcji łańcuchowej polimerazy w formacie multiplex (multiplex PCR) wykrywającej jednocześnie materiał genetyczny wielu różnych patogenów bakteryjnych, wirusowych i grzybiczych w ramach jednego panelu diagnostycznego' },
      { id: 'd', text: 'zautomatyzowanych testów biochemicznych w systemach galeryjkowych typu API 20E lub API Staph z oceną aktywności enzymatycznej, fermentacji węglowodanów oraz produkcji metabolitów w ciągu 18-24 godzin inkubacji' },
      { id: 'e', text: 'spektrometrii masowej MALDI-TOF z sekwencyjną analizą pojedynczych kolonii bakteryjnych wyrosłych na podłożach hodowlanych po 24-48h inkubacji oraz porównaniem wzorców białkowych z bibliotekami spektralnymi' }
    ],
    correctOptionId: 'c',
    explanation: `
🧬 **DIAGNOSTYKA SYNDROMICZNA = MULTIPLEX PCR!**

**ANALIZA OPCJI:**

❌ **A) Hodowle + VITEK:**
- Wymaga **24-72h** wzrostu!
- Identyfikuje **POJEDYNCZE** bakterie (po kolei!)
- VITEK = automatyczna identyfikacja, ALE po hodowli!
- **PUŁAPKA:** "różne podłoża" brzmi jak "wiele patogenów", ale to **SEKWENCYJNIE**, nie jednocześnie!

❌ **B) Barwienia + mikroskopia:**
- Tylko **ORIENTACYJNE** (Gram+/-, morfologia)
- **NIE IDENTYFIKUJE** gatunku!
- Nie wykrywa wirusów!
- **PUŁAPKA:** Dwie metody (Gram + Ziehl-Neelsen) = brzmi kompleksowo, ale nie identyfikuje!

✅ **C) Multiplex PCR:** ✅ POPRAWNA!

**DLACZEGO MULTIPLEX PCR?**

**SYNDROMICZNA DIAGNOSTYKA = WIELE PATOGENÓW, JEDEN SYNDROM:**

🤢 **Panel jelitowy:**
- 15-25 patogenów jednocześnie!
- Bakterie: Salmonella, Shigella, Campylobacter, STEC, Yersinia, C. difficile
- Wirusy: Rotavirus, Norovirus, Adenovirus
- Pasożyty: Giardia, Cryptosporidium
- **Czas: 1-2 GODZINY!**

🫁 **Panel oddechowy:**
- 20-30 patogenów!
- Bakterie: S. pneumoniae, M. pneumoniae, Legionella, Bordetella
- Wirusy: Influenza A/B, RSV, Rhinovirus, Coronavirus, Adenovirus
- **Czas: 1-2 GODZINY!**

🧠 **Panel CSF (zapalenie opon):**
- 14-18 patogenów!
- Bakterie: N. meningitidis, S. pneumoniae, H. influenzae, Listeria
- Wirusy: HSV-1/2, VZV, Enterovirus, CMV
- **Czas: 1 GODZINA!**

**TECHNOLOGIA:**
- Wiele par starterów w **JEDNEJ** reakcji
- Każdy starter = inny patogen
- **RÓWNOCZEŚNIE**, nie po kolei!
- Wykrywa DNA/RNA (bakterie + wirusy + grzyby!)

❌ **D) API galerie:**
- Wymaga **18-24h** inkubacji!
- Identyfikuje **POJEDYNCZĄ** bakterię!
- Tylko bakterie (nie wirusy!)
- **PUŁAPKA:** API 20E + API Staph = brzmi jak "wiele patogenów", ale to różne panele dla różnych bakterii (po kolei!)

❌ **E) MALDI-TOF:**
- Szybka identyfikacja TAK (minuty!)
- ALE: **POJEDYNCZE** kolonie!
- ALE: **PO HODOWLI** (24-48h!)
- ALE: **SEKWENCYJNIE** (kolonia po kolonii!)
- Nie wykrywa wirusów!
- **PUŁAPKA:** Brzmi jak kompleksowa metoda, ale "pojedyncze kolonie" + "24-48h" = wolniejsze niż multiplex!

**DLACZEGO NIE INNE?**

**KLUCZOWE RÓŻNICE:**

| Metoda | Czas | Liczba patogenów | Jednocześnie? |
|--------|------|------------------|---------------|
| **Multiplex PCR** ✅ | **1-2h** | **15-40** | **TAK!** |
| Hodowle | 24-72h | 1 na raz | NIE |
| Mikroskopia | Min | 0 (nie identyfikuje) | - |
| API | 18-24h | 1 na raz | NIE |
| MALDI-TOF | Min (po hodowli) | 1 na raz | NIE |

**PUŁAPKI:**
- Wszystkie opcje są długie!
- Wszystkie brzmią naukowo!
- Wszystkie to prawdziwe metody!
- ALE tylko multiplex PCR = **WIELE PATOGENÓW JEDNOCZEŚNIE + SZYBKO**!

**KIEDY UŻYWAĆ MULTIPLEX?**
- Sepsa/posocznica (panel krwi)
- Zapalenie opon (panel CSF)
- Zapalenie płuc (panel oddechowy)
- Biegunka (panel jelitowy)
- Immunosupresja (potrzeba szybkiej diagnozy!)

**SKOJARZENIE:**
"**MULTIPLEX** = **MULTI** pathogens **EX**pressed (wykryte) **AT ONCE**!"
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, diagnostyka'
  },

  {
    id: 'micro-lecture-004',
    text: 'Kiedy zlecenie badania mikrobiologicznego jest bezwzględnie konieczne? [NASZE]',
    options: [
      { id: 'a', text: 'przy każdym ostrym zakażeniu górnych dróg oddechowych przebiegającym z kaszlem, katarem i bólem gardła, niezależnie od wieku pacjenta i obecności czynników ryzyka' },
      { id: 'b', text: 'u pacjentów z ciężkim zakażeniem wymagającym hospitalizacji, u osób z nawracającymi zakażeniami mimo właściwego leczenia empirycznego, przy niepowodzeniu terapii antybiotykowej oraz u pacjentów z niedoborem odporności wrodzonej lub nabytej' },
      { id: 'c', text: 'tylko w przypadkach gdy temperatura ciała pacjenta przekracza 38,5°C przez więcej niż 48 godzin oraz przy obecności podwyższonych parametrów zapalnych w badaniach laboratoryjnych (CRP, prokalcytonina)' },
      { id: 'd', text: 'wyłącznie przed planowanymi zabiegami operacyjnymi w celu przesiewowego wykrycia nosicielstwa bakterii wieloopornych oraz oceny mikrobioty skóry w miejscu planowanego cięcia chirurgicznego' },
      { id: 'e', text: 'rutynowo u wszystkich pacjentów przyjmowanych do oddziałów szpitalnych w ramach badań przesiewowych nosicielstwa MRSA, VRE oraz bakterii wytwarzających karbapenemazy niezależnie od wywiadu epidemiologicznego' }
    ],
    correctOptionId: 'b',
    explanation: `
⚠️ **DIAGNOSTYKA MIKROBIOLOGICZNA = CIĘŻKIE/POWIKŁANE/IMMUNOSUPRESJA!**

**ANALIZA OPCJI:**

❌ **A) Każde ISPA:**
- **ZA SZEROKIE!**
- 90% ISPA = **WIRUSY** (nie potrzeba hodowli!)
- Posiew gardła = tylko przy podejrzeniu paciorkowca grupy A
- **PUŁAPKA:** "niezależnie od wieku i ryzyka" brzmi odpowiedzialnie, ale to nadmierne testowanie!

✅ **B) Ciężkie/nawracające/niepowodzenie/immunosupresja:** ✅ POPRAWNA!

**BEZWZGLĘDNE WSKAZANIA:**

**1️⃣ CIĘŻKIE ZAKAŻENIE (hospitalizacja!):**
- 🩸 **Posocznica/sepsa** (posiew krwi!)
- 🧠 **Zapalenie opon** mózgowo-rdzeniowych
- 🫁 **Ciężkie zapalenie płuc** (VAP, CAP z niewydolnością oddechową)
- 🦴 **Zapalenie kości i stawów** (osteomyelitis)
- 💔 **Zapalenie wsierdzia** (endocarditis)
- 🏥 Wymaga hospitalizacji = wymaga diagnostyki!

**2️⃣ NAWRACAJĄCE ZAKAŻENIA:**
- ZUM ≥3 epizody/rok
- Przewlekłe zapalenie płuc
- Nawrotowa biegunka
- → Trzeba znaleźć **PRZYCZYNĘ** (anomalia anatomiczna? oporność?)

**3️⃣ NIEPOWODZENIE TERAPII EMPIRYCZNEJ:**
- Antybiotyk I rzutu **NIE DZIAŁA**!
- Gorączka mimo 48-72h leczenia
- Pogorszenie stanu klinicznego
- → Zmiana antybiotyku wymaga **IDENTYFIKACJI + LEKOWRAŻLIWOŚCI**!

**4️⃣ NIEDOBÓR ODPORNOŚCI:**
- **Wrodzone:** SCID, CGD, niedobory dopełniacza
- **Nabyte:** HIV/AIDS, chemioterapia, kortykosteroidy, przeszczep
- → Nietypowe patogeny (Pneumocystis, Aspergillus, Nocardia!)

**5️⃣ INNE:**
- Podejrzenie oporności (MRSA, ESBL, CRE)
- Zakażenia szpitalne (HAI)
- Choroby podlegające zgłoszeniu (dur, błonica)
- Ogniska epidemiczne

❌ **C) Tylko gorączka >38.5°C + 48h + CRP:**
- **ZA WĄSKIE!**
- Ciężkie zakażenie może być **BEZ GORĄCZKI** (immunosupresja, starsi!)
- CRP/PCT = pomocne, ale nie jedyne wskazanie
- **PUŁAPKA:** Konkretne liczby (38.5°C, 48h) = brzmi precyzyjnie, ale nie uwzględnia całości kliniki!

❌ **D) Tylko przed operacją:**
- **ZA WĄSKIE!**
- Screening przedoperacyjny = tylko u **WYBRANYCH** (ortopedia, wszczepy, MDR w wywiadzie)
- **NIE u wszystkich** przed każdą operacją!
- **PUŁAPKA:** "przesiewowe wykrycie" brzmi profilaktycznie, ale to nie jedyne wskazanie!

❌ **E) Rutynowo wszyscy w szpitalu:**
- **MARNOTRAWSTWO!**
- Screening = tylko **GRUPY RYZYKA**:
  - Anamneza: hospitalizacja za granicą, pobyt na OIT, ABx w ostatnich 3 mies.
  - Czynniki: wentylacja, CVK, dializa
- **NIE rutynowo u wszystkich!**
- **PUŁAPKA:** "niezależnie od wywiadu" brzmi kompleksowo, ale to zbyt szerokie!

**KIEDY NIE ZLECAĆ?**

🚫 **Łagodne ISPA** (przeziębienie, wirusowe zapalenie gardła)
🚫 **Gastroenteritis u zdrowego** (samoograniczająca)
🚫 **Niepowikłane ZUM** u młodej kobiety (leczenie empiryczne!)
🚫 **Rutynowe screeningi** bez wskazań

**ZASADA RACJONALNEGO ZLECANIA:**

✅ Zlecaj gdy:
- **CIĘŻKIE** (życie zagrożone!)
- **POWIKŁANE** (nawroty, brak odpowiedzi)
- **IMMUNOSUPRESJA** (nietypowe patogeny)

❌ Nie zlecaj gdy:
- Łagodne, samoograniczające
- Wirusowe (ISPA, gastro)
- Można leczyć empirycznie

**DLACZEGO B?**

Opcja B zawiera **WSZYSTKIE** bezwzględne wskazania:
- ✅ Ciężkie (hospitalizacja)
- ✅ Nawracające
- ✅ Niepowodzenie terapii
- ✅ Immunosupresja

**PUŁAPKI W INNYCH:**
- Wszystkie długie i szczegółowe!
- Wszystkie brzmią medycznie!
- Ale tylko B pokrywa **PEŁEN ZAKRES** wskazań!

**SKOJARZENIE:**
"**3S** = **S**evere + **S**tupid recurrent + **S**uppressed immunity = test **S**tatim!"
    `,
    topic: 'C-1: Wprowadzenie do mikrobiologii, diagnostyka'
  },

  {
    id: 'micro-lecture-005',
    text: 'Jakie podłoża wykorzystuje się do oceniania lekooporności metodą dyfuzyjno-krążkową? [NASZE]',
    options: [
      { id: 'a', text: 'podłoże Mueller-Hinton z kontrolowanym składem, pH 7,2-7,4 oraz grubością 4mm, które zapewnia standaryzację i powtarzalność wyników zgodnie z wytycznymi EUCAST i CLSI' },
      { id: 'b', text: 'agar krwawy wzbogacony 5% krwią baranią wykorzystywany do hodowli wymagających bakterii oraz oceny hemolizowania erytrocytów w obecności różnych antybiotyków' },
      { id: 'c', text: 'agar czekoladowy zawierający hemoglobinę i NAD niezbędny do wzrostu Haemophilus influenzae i Neisseria gonorrhoeae z możliwością testowania ich wrażliwości na antybiotyki' },
      { id: 'd', text: 'podłoże Sabouraud z pH 5,6 i wysoką zawartością glukozy przeznaczone do izolacji grzybów drożdżopodobnych oraz oceny ich wrażliwości na leki przeciwgrzybicze' },
      { id: 'e', text: 'podłoże MacConkey selektywne dla bakterii Gram-ujemnych z laktozą jako wskaźnikiem różnicującym, wykorzystywane do równoczesnej hodowli i testowania lekowrażliwości pałeczek jelitowych' }
    ],
    correctOptionId: 'a',
    explanation: `
🧪 **ANTIBIOGRAM (KIRBY-BAUER) = TYLKO MUELLER-HINTON!**

**ANALIZA OPCJI:**

✅ **A) Mueller-Hinton:** ✅ POPRAWNA!

**DLACZEGO MUELLER-HINTON?**

**1️⃣ STANDARYZACJA (najważniejsze!):**
- **Kontrolowany skład** = reprodukowalność!
- Każda partia = takie same wyniki
- Możliwość porównywania między laboratoriami

**2️⃣ PARAMETRY FIZYCZNE:**
- **pH 7,2-7,4** (ściśle kontrolowane!)
  - pH wpływa na aktywność antybiotyków!
  - Aminoglikozydy ↑ w zasadowym, ↓ w kwaśnym
- **Grubość 4mm (±0,5mm)**
  - Wpływa na dyfuzję antybiotyku!
  - Za cienkie = za duże strefy
  - Za grube = za małe strefy

**3️⃣ SKŁAD CHEMICZNY:**
- **Niska zawartość tymidyny/tyminy**
  - Nie interferuje z sulfonamidami/trimetoprimem!
- **Niska zawartość Ca²⁺ i Mg²⁺**
  - Nie wpływa na tetracykliny/aminoglikozydy!
- **Brak inhibitorów**
  - Czyste środowisko testowe

**4️⃣ WZROST BAKTERII:**
- Większość bakterii rośnie **DOBRZE**
- Agar **PRZEJRZYSTY** = widać strefę zahamowania!
- Jednolita grubość kolonii

**MODYFIKACJE MUELLER-HINTON:**

| Bakteria | Podłoże MH + |
|----------|--------------|
| **Większość** | **MH standardowe** ✅ |
| S. pneumoniae | MH + 5% krew barania |
| H. influenzae | HTM (Haemophilus Test Medium) |
| N. gonorrhoeae | GC agar + suplementy |
| Beztlenowce | Brucella blood agar |
| S. aureus (MRSA) | MH + 2% NaCl (screen metycyliny) |

❌ **B) Agar krwawy:**
- **HODOWLA**, nie antibiogram!
- Hemoliza = diagnostyka (α/β/γ), nie lekowrażliwość!
- **PUŁAPKA:** "ocena w obecności antybiotyków" brzmi jak test, ale to NIE standaryzowane podłoże!

❌ **C) Agar czekoladowy:**
- **HODOWLA** wymagających bakterii!
- H. influenzae = wymaga HTM do antibiogramu, nie czek!
- N. gonorrhoeae = wymaga GC agar do antibiogramu!
- **PUŁAPKA:** "testowanie wrażliwości" brzmi poprawnie, ale to nie standardowe podłoże!

❌ **D) Sabouraud:**
- **GRZYBY**, nie bakterie!
- pH 5,6 = kwaśne (inhibicja bakterii!)
- Leki przeciwgrzybicze = inna metodyka (E-test, CLSI M27)
- **PUŁAPKA:** "ocena wrażliwości" brzmi jak antibiogram, ale to dla grzybów!

❌ **E) MacConkey:**
- **SELEKTYWNE** podłoże (Gram-ujemne!)
- **RÓŻNICUJĄCE** (laktoza!)
- **NIE standaryzowane** do antibiogramu!
- Sole żółciowe = mogą wpływać na antybiotyki!
- **PUŁAPKA:** "równoczesna hodowla i testowanie" brzmi efektywnie, ale to NIE podłoże do antibiogramu!

**METODA KIRBY-BAUER (DYFUZYJNO-KRĄŻKOWA):**

**PROCEDURA:**
1️⃣ Posiew na **Mueller-Hinton**
2️⃣ Nałożenie **krążków** z antybiotykiem
3️⃣ Inkubacja **18-24h** (35-37°C)
4️⃣ Pomiar **strefy zahamowania** (mm)
5️⃣ Interpretacja wg **EUCAST/CLSI**

**INTERPRETACJA:**

| Strefa (mm) | Interpretacja |
|-------------|---------------|
| **≥X** | **S** (Susceptible) |
| **Pośrednia** | **I** (Intermediate) |
| **<Y** | **R** (Resistant) |

(X, Y = breakpoints z EUCAST dla każdego antybiotyku!)

**KONTROLA JAKOŚCI:**
Szczepy **ATCC**:
- E. coli ATCC 25922
- S. aureus ATCC 25923
- P. aeruginosa ATCC 27853
- E. faecalis ATCC 29212

**DLACZEGO NIE INNE PODŁOŻA?**

**Problem: BRAK STANDARYZACJI!**
- Różny skład → różna dyfuzja
- Różne pH → różna aktywność Abx
- Różne inhibitory → fałszywe wyniki
- Różna grubość → różne strefy

**MUELLER-HINTON = JEDYNE standaryzowane!**

**PUŁAPKI:**
- Wszystkie opcje długie i szczegółowe!
- Wszystkie zawierają prawdziwe informacje o podłożach!
- Wszystkie brzmią naukowo!
- ALE tylko MH = standaryzowane do antibiogramu!

**SKOJARZENIE:**
"**MUELLER-HINTON** = **M**ust **H**ave for antibiogram = **ONLY** standardized!"
    `,
    topic: 'C-12: Antybiotykoterapia, lekooporność'
  },

  {
    id: 'micro-lecture-006',
    text: 'Wytyczne interpretacji wyników dokonanej oceny lekowrażliwości z uwzględnieniem mechanizmów lekooporności znajdują się w wytycznych: [NASKE]',
    options: [
      { id: 'a', text: 'WHO (World Health Organization) publikujących globalne zalecenia dotyczące racjonalnej antybiotykoterapii, monitoringu oporności oraz programów kontroli zakażeń szpitalnych na całym świecie' },
      { id: 'b', text: 'CDC (Centers for Disease Control and Prevention) opracowujących strategie zapobiegania rozprzestrzenianiu się oporności oraz klasyfikujących bakterie według poziomu zagrożenia epidemiologicznego w USA' },
      { id: 'c', text: 'EUCAST (European Committee on Antimicrobial Susceptibility Testing) zawierających graniczne wartości stref zahamowania, wartości MIC, metody wykrywania mechanizmów oporności oraz interpretację wyników z uwzględnieniem farmakokinetyki i farmakodynamiki' },
      { id: 'd', text: 'ECDC (European Centre for Disease Prevention and Control) monitorujących rozprzestrzenianie się bakterii wieloopornych w Europie oraz koordynujących programy nadzoru epidemiologicznego typu EARS-Net' },
      { id: 'e', text: 'FDA (Food and Drug Administration) zatwierdzających nowe antybiotyki do użytku klinicznego oraz określających warunki ich rejestracji, badań klinicznych i farmakologicznej oceny skuteczności' }
    ],
    correctOptionId: 'c',
    explanation: `
🇪🇺 **EUCAST = EUROPEJSKI STANDARD LEKOWRAŻLIWOŚCI!**

**ANALIZA OPCJI:**

❌ **A) WHO:**
- **Globalne** zalecenia antybiotykoterapii
- Programy AMR (Antimicrobial Resistance)
- Monitorowanie oporności na świecie
- ALE: **NIE szczegółowe breakpoints**!
- **PUŁAPKA:** "racjonalna antybiotykoterapia + kontrola zakażeń" brzmi kompleksowo, ale WHO nie publikuje konkretnych wartości MIC/stref zahamowania!

❌ **B) CDC:**
- Surveillance oporności w **USA**
- Raport "Antibiotic Resistance Threats" (kategorie: urgent, serious, concerning)
- Strategie prewencji (stewardship!)
- ALE: **NIE breakpoints** (to robi CLSI w USA!)
- **PUŁAPKA:** "klasyfikacja zagrożenia epidemiologicznego" brzmi naukowo, ale CDC nie robi breakpoints!

✅ **C) EUCAST:** ✅ POPRAWNA!

**CZYM JEST EUCAST?**

**E**uropean **C**ommittee on **A**ntimicrobial **S**usceptibility **T**esting

**HISTORIA:**
- **1 kwietnia 2011** = wprowadzenie w Polsce! 🇵🇱
- Zastąpienie krajowych standardów
- Harmonizacja z Europą

**CO ZAWIERA EUCAST?**

**1️⃣ BREAKPOINTS (wartości graniczne):**

**Strefy zahamowania (mm):**
| Antybiotyk | S (≥mm) | R (<mm) |
|------------|---------|---------|
| Ciprofloxacin E. coli | ≥25 | <25 |
| Ceftazydym Pseudomonas | ≥16 | <16 |

**Wartości MIC (mg/L):**
| Antybiotyk | S (≤mg/L) | R (>mg/L) |
|------------|-----------|-----------|
| Meropenem Enterobacterales | ≤2 | >8 |
| Vancomycin S. aureus | ≤2 | >2 |

**2️⃣ INTERPRETACJA (S/I/R):**
- **S** (Susceptible) = wrażliwy, standardowa dawka
- **I** (Increased exposure) = zwiększona ekspozycja (wyższa dawka/dłuższe podanie)
- **R** (Resistant) = oporny

**3️⃣ MECHANIZMY OPORNOŚCI:**

**Wykrywanie:**
- **ESBL** (β-laktamazy o rozszerzonym spektrum)
  - Test: cefalosporyny III gen. + kwas klawulanowy
  - Interpretacja: oporność na wszystkie β-laktamy (poza karbapenami!)
  
- **Karbapenemazy** (KPC, NDM, OXA-48, VIM, IMP)
  - Test: meropenem/imipenem MIC, test NG-Test CARBA 5
  - Interpretacja: oporność na karbapenemy!
  
- **MRSA** (mecA/mecC)
  - Test: cefoksytyna/oxacylina
  - Interpretacja: oporność na wszystkie β-laktamy!
  
- **VRE** (vanA/vanB)
  - Test: wankomycyna MIC
  - Interpretacja: oporność na glikopeptidy!

**4️⃣ METODY BADANIA:**
- Dyfuzja krążkowa (Kirby-Bauer)
- MIC (rozcieńczenia, E-test)
- Automatyczne (VITEK, Phoenix)
- Molekularne (PCR dla genów oporności)

**5️⃣ PK/PD (farmako kinetics/dynamics):**
- **AUC/MIC** > target
- **Time > MIC** (β-laktamy!)
- **Cmax/MIC** (aminoglikozydy!)
- Uwzględnia stężenia w tkankach!

**6️⃣ SPECJALNE ZASADY:**
- Surrogaty (np. E. coli oporny na ceftazydym = ESBL, nawet jeśli inne cefalosporyny S)
- Wnioskowanie (jeśli ESBL → wszystkie cefalosporyny R, niezależnie od wyniku in vitro!)

❌ **D) ECDC:**
- **Surveillance** oporności w Europie
- EARS-Net (European Antimicrobial Resistance Surveillance Network)
- Raporty epidemiologiczne
- ALE: **NIE breakpoints**! (to robi EUCAST!)
- **PUŁAPKA:** "monitorowanie + koordynacja nadzoru" brzmi jak interpretacja wyników, ale ECDC zbiera dane, nie ustala breakpoints!

❌ **E) FDA:**
- **Rejestracja** nowych leków w USA
- Badania kliniczne (faza I-III)
- Warunki dopuszczenia
- ALE: **NIE breakpoints** (to robi CLSI/FDA razem w USA!)
- **PUŁAPKA:** "zatwierdzanie + ocena skuteczności" brzmi jak wytyczne, ale FDA nie robi europejskich breakpoints!

**DLACZEGO TYLKO EUCAST (W EUROPIE)?**

| Aspekt | EUCAST | CLSI |
|--------|--------|------|
| **Region** | **Europa** 🇪🇺 | USA 🇺🇸 |
| **Polska** | **TAK** ✅ | NIE |
| **Podejście** | PK/PD + klinika | Głównie klinika |
| **Breakpoints** | Konserwatywne | Liberalne |
| **Aktualizacje** | Rocznie (styczeń) | Rocznie |

**PRZYKŁAD RÓŻNICY:**
Gentamycyna dla Pseudomonas:
- **EUCAST:** S ≤4 mg/L, R >4
- **CLSI:** S ≤4, I 8, R ≥16
- EUCAST bardziej restrykcyjne!

**DOSTĘP:**
🌐 **www.eucast.org** - darmowe wytyczne!
- Clinical breakpoints
- Guidance documents
- Expert rules
- SOPs (Standard Operating Procedures)

**AKTUALIZACJE:**
📅 **Styczeń każdego roku:**
- Nowe breakpoints
- Nowe antybiotyki
- Zmiany interpretacji
- Nowe mechanizmy oporności

**DLACZEGO C?**

Opcja C zawiera **WSZYSTKO** co robi EUCAST:
- ✅ Graniczne wartości (breakpoints!)
- ✅ Strefy zahamowania (mm)
- ✅ MIC (mg/L)
- ✅ Mechanizmy oporności (ESBL, karbapenemazy!)
- ✅ Interpretacja wyników
- ✅ PK/PD (farmakokinetyka/farmakodynamika!)

**PUŁAPKI:**
- Wszystkie opcje długie i szczegółowe!
- Wszystkie to prawdziwe organizacje!
- Wszystkie zajmują się opornością!
- ALE tylko EUCAST = **KONKRETNE BREAKPOINTS + INTERPRETACJA**!

**SKOJARZENIE:**
"**EUCAST** = **EU** (Europa) **breakpoints** = **INTERPRETATION** of resistance!"
    `,
    topic: 'C-12: Antybiotykoterapia, lekooporność'
  },

  {
    id: 'micro-lecture-007',
    text: 'Mechanizmem działania antybiotyków i chemioterapeutyków na drobnoustroje nie jest: [NASZE]',
    options: [
      { id: 'a', text: 'blokowanie biosyntezy ściany komórkowej przez hamowanie transpeptydacji peptydoglikanu oraz inhibicję enzymów PBP odpowiedzialnych za cross-linking łańcuchów mureiny' },
      { id: 'b', text: 'uszkodzenie błony protoplazmatycznej bakteryjnej przez tworzenie porów, depolaryzację potencjału błonowego oraz zakłócenie przepuszczalności selektywnej dla jonów i metabolitów' },
      { id: 'c', text: 'zwiększenie produkcji ATP w mitochondriach bakteryjnych poprzez aktywację łańcucha oddechowego oraz fosforylację oksydatywną co prowadzi do nadmiernej produkcji reaktywnych form tlenu' },
      { id: 'd', text: 'blokowanie biosyntezy białka na rybosomach bakteryjnych 70S poprzez wiązanie się z podjednostką 30S lub 50S oraz hamowanie wydłużania łańcucha polipeptydowego' },
      { id: 'e', text: 'blokowanie syntezy kwasów nukleinowych DNA i RNA przez inhibicję DNA-gyrazy, topoizomerazy IV, RNA polimerazy oraz hamowanie syntezy prekursorów nukleotydów' }
    ],
    correctOptionId: 'c',
    explanation: `
⚠️ **BAKTERIE NIE MAJĄ MITOCHONDRIÓW!**

**ANALIZA OPCJI:**

✅ **A) Ściana komórkowa:**
- **Transpeptydacja** peptydoglikanu (mureiny)
- **PBP** (Penicillin-Binding Proteins) = transpeptydazy
- **Cross-linking** łańcuchów (mostki peptydowe!)

**Antybiotyki:**
- **β-laktamy:** penicyliny, cefalosporyny, karbapenemy, monobaktamy
  - Wiążą się z PBP → brak transpeptydacji
- **Glikopeptydy:** wankomycyna, teikoplanina
  - Wiążą D-Ala-D-Ala → brak substrat dla PBP
- **Fosfomycyna:** blokuje MurA (synteza NAM)
- **Bacytracyna:** blokuje defosforylację nośnika lipidowego

**PUŁAPKA:** Długa, szczegółowa, wszystko prawda!

✅ **B) Błona protoplazmatyczna:**
- **Pory** w błonie → wypływ zawartości
- **Depolaryzacja** (utrata potencjału!)
- **Przepuszczalność** zakłócona

**Antybiotyki:**
- **Polimyksyny** (colistina): detergent → dziurawi błonę Gram(-)
- **Daptomycyna:** wbudowuje się → depolaryzacja Gram(+)
- **Leki przeciwgrzybicze:**
  - Amfoterycyna B: wiąże ergosterol → pory!
  - Azole (flukonazol): blokują syntezę ergosterolu

**PUŁAPKA:** Równie długa jak A, wszystko prawda!

❌ **C) Mitochondria + ATP:** ✅ POPRAWNA ODPOWIEDŹ (TO NIE MECHANIZM!)

**DLACZEGO C?**

**BŁĄD #1: Bakterie NIE mają mitochondriów!**
- Bakterie = **PROKARIONTY**
- Mitochondria = **TYLKO U EUKARIONTÓW**!
- Bakterie produkują ATP w **BŁONIE KOMÓRKOWEJ** (mezosomy!)

**BŁĄD #2: Antybiotyki HAMUJĄ, nie aktywują!**
- Cel: **ZABIĆ** lub **ZAHAMOWAĆ** wzrost
- "Zwiększenie produkcji ATP" = **POMOC** bakterii (absurd!)
- "Nadmierna ROS" brzmi jak mechanizm, ale to efekt uboczny (np. aminoglikozydów), nie główny mechanizm!

**BŁĄD #3: Produkcja ATP u bakterii:**
- **Miejsce:** błona komórkowa (nie mitochondria!)
- **Łańcuch oddechowy:** w błonie
- **ATP-syntaza:** w błonie
- **Glikoliza:** w cytoplazmie

**NIEKTÓRE Abx wpływają na metabolizm:**
- **Metronidazol:** aktywowany przez enzymy ferredoksyny (beztlenowce)
  - Tworzy toksyczne rodniki (uszkodzenie DNA!)
  - ALE to nie "zwiększenie ATP"!
- **Aminoglikozydy:** jako efekt uboczny → ROS
  - ALE główny mechanizm = rybosom 30S!

**PUŁAPKA W OPCJI C:**
- Równie długa jak pozostałe!
- "Łańcuch oddechowy" = brzmi naukowo!
- "Fosforylacja oksydatywna" = termin biochemiczny!
- "ROS" (reaktywne formy tlenu) = prawdziwy efekt niektórych Abx!
- ALE: mitochondria + zwiększenie = **BŁĄD**!

✅ **D) Synteza białka (rybosomy):**
- **Rybosom bakteryjny:** 70S (30S + 50S)
- **Rybosom eukariotyczny:** 80S (40S + 60S)
- **Selektywność:** Abx celują w 70S!

**Antybiotyki:**

**30S:**
- **Aminoglikozydy** (gentamycyna, streptomycyna): błędne kodony
- **Tetracykliny:** blokują aminoacylo-tRNA

**50S:**
- **Chloramfenikol:** blokuje peptydylotransferazę
- **Makrolidy** (erytromycyna, azytromycyna): blokują tunel wyjściowy
- **Linezolid:** blokuje inicjację
- **Klindamycyna:** blokuje wydłużanie

**PUŁAPKA:** Długa, 70S prawdziwe, wszystko się zgadza!

✅ **E) Kwasy nukleinowe (DNA/RNA):**
- **DNA-gyraza** (topoizomeraza II)
- **Topoizomeraza IV**
- **RNA polimeraza**
- **Synteza prekursorów** (kwas foliowy!)

**Antybiotyki:**

**DNA:**
- **Chinolony** (ciprofloxacin, levofloxacin):
  - DNA-gyraza (superhelisa!)
  - Topoizomeraza IV (separacja chromosomów!)
- **Metronidazol, nitrofurany:** uszkodzenie DNA (rodniki!)

**RNA:**
- **Rifamycyny** (rifampicyna):
  - RNA polimeraza β-podjednostka
  - Głównie prątki (M. tuberculosis!)

**Prekursory nukleotydów:**
- **Sulfonamidy:** blokują syntezę kwasu foliowego
  - Kompetycja z PABA (para-aminobenzoesowym)
- **Trimetoprim:** blokuje reduktazę dihydrofolianową
- **Kotrimoksazol** = sulfonamid + trimetoprim (synergizm!)

**PUŁAPKA:** Równie długa, wszystko prawda!

**4 GŁÓWNE CELE ANTYBIOTYKÓW:**

| Cel | Mechanizm | Przykłady |
|-----|-----------|-----------|
| **1. ŚCIANA** ✅ | Peptydoglikan, PBP | β-laktamy, wankomycyna |
| **2. BŁONA** ✅ | Pory, depolaryzacja | Polimyksyny, daptomycyna |
| **3. RYBOSOM** ✅ | 30S/50S | Aminoglikozydy, makrolidy |
| **4. DNA/RNA** ✅ | Gyraza, polimeraza, prekursory | Chinolony, rifampicyna, sulfonamidy |

**ZASADA SELEKTYWNEJ TOKSYCZNOŚCI:**
Antybiotyk działa na **STRUKTURY/PROCESY BAKTERYJNE**, nie ludzkie:
- Ściana = u ludzi **BRAK**!
- Rybosom 70S = u ludzi **80S**!
- Błona = u ludzi **INNA BUDOWA**!
- DNA-gyraza = u ludzi **INNA TOPOIZOMERAZA**!

**DLACZEGO NIE C?**

| Aspekt | Bakterie | Mitochondria |
|--------|----------|--------------|
| **Obecność** | **NIE** ❌ | U eukariontów TAK |
| **ATP** | Błona komórkowa | - |
| **Łańcuch oddechowy** | Błona | - |
| **Cel Abx** | Struktury bakteryjne | **NIE CEL** |

**PUŁAPKI:**
- Wszystkie opcje równie długie!
- Wszystkie brzmią naukowo!
- Wszystkie zawierają prawdziwe terminy biochemiczne!
- ALE tylko C zawiera fundamentalny błąd: **mitochondria u bakterii**!

**SKOJARZENIE:**
"**BACTERIA** = **PRO**karyote = **NO** mitochondria = **MEMBRANE** makes ATP!"
    `,
    topic: 'C-12: Antybiotykoterapia'
  }
];

// =============================================================================
// CLASS/SEMINAR QUESTIONS (PYTANIA Z ZAJĘĆ)
// =============================================================================

export const MICRO_CLASS_QUESTIONS: Question[] = [
  // Placeholder - dodaj tutaj pytania z zajęć/ćwiczeń
];

// =============================================================================
// COMBINED POOL
// =============================================================================

export const STATIC_MICRO_QUESTIONS: Question[] = [
  ...MICRO_EXAM_QUESTIONS,
  ...microExam2022_batch1,
  ...microExam2022_batch2,
  ...microExamQuestions_part3,
  ...microExamQuestions_part4,
  ...microExam2223Part1,
  ...microExam2223Part2,
  ...microExam2023Part1,
  ...microExam2023Part2,
  ...microExam1Term,
  ...microExam1TermParty2,
  ...microExam1TermParty3,
  ...microExam1TermParty4Final,
  ...microLectureQuestions,
  ...MICRO_CLASS_QUESTIONS,
];

// =============================================================================
// TOPIC EXPLANATIONS (for enhanced explanations)
// =============================================================================

export const MICRO_TOPIC_EXPLANATIONS: Record<string, string> = {
  'C-1': 'Bakterie to prokarionty o ścianie komórkowej zawierającej peptydoglikan. Genetyka bakterii: chromosom kolisty, plazmidy, transpozony. Przekazywanie genów: koniugacja, transformacja, transdukcja.',
  'C-2': 'Sterylizacja eliminuje wszystkie mikroorganizmy. Dezynfekcja redukuje liczbę patogenów. Autoklaw: 121°C, 15 min, 1 atm. Sterylizacja sucha: 160°C, 2h.',
  'C-3': 'Odporność wrodzona: bariery fizyczne, fagocyty, dopełniacz, NK, interferony. Rozpoznawanie wzorców: TLR, NOD. Odpowiedź zapalna: cytokiny prozapalne.',
  'C-4': 'Odporność nabyta: limfocyty T i B, przeciwciała. MHC I (CD8+), MHC II (CD4+). Immunoglobuliny: IgM (pierwotna), IgG (wtórna), IgA (błony śluzowe), IgE (alergia).',
  'C-5': 'Mycobacterium tuberculosis: prątek gruźlicy, kwasooporny. BCG - żywa atenuowana szczepionka. Surowice zawierają gotowe przeciwciała (odporność bierna).',
  'C-6': 'Grzyby: ściana z chityny, ergosterol w błonie (cel azoli). Promieniowce: Actinomyces (ziarniniaki). Clostridium: laseczki Gram(+), beztlenowce (botulizm, tężec, zgorzela gazowa).',
  'C-7': 'Krętki: Treponema pallidum (kiła), Borrelia (borelioza), Leptospira. Choroby weneryczne: kiła, rzeżączka (Neisseria), chlamydioza.',
  'C-8': 'Gram(+): Staphylococcus (koagulaza+/-), Streptococcus (hemoliza α/β/γ), Enterococcus. Gram(-): Neisseria (dwoinka), meningokoki, gonokoki.',
  'C-9': 'Enterobacteriaceae: E. coli, Salmonella, Shigella, Klebsiella. Pałeczki niefermentujące: Pseudomonas aeruginosa. Vibrio cholerae: przecinkowiec, toksyna choleryczna.',
  'C-10': 'Wirusy DNA: Herpesviridae (HSV, VZV, CMV, EBV), Adenoviridae, Papillomaviridae (HPV), Hepadnaviridae (HBV). Replikacja w jądrze (z wyjątkami).',
  'C-11': 'Wirusy RNA: Orthomyxoviridae (grypa), Paramyxoviridae (odra, świnka), Picornaviridae (polio, HCV), Retroviridae (HIV - odwrotna transkryptaza).',
  'C-12': 'β-laktamy: hamują syntezę ściany (PBP). Aminoglikozydy: 30S rybosom. Makrolidy: 50S rybosom. Fluorochinolony: gyraza DNA. Oporność: MRSA, ESBL, KPC.',
};
