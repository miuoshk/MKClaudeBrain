/**
 * VALKYRIA - Biochemia Question Database (AI-Generated)
 * SUM Zabrze 2025/2026 - Seminarium 1-9
 * 

 * ═══════════════════════════════════════════════════════════════════════════
 * ID FORMAT: bcv-sX-XXX (np. bcv-s1-001, bcv-s2-042, bcv-s3-015)
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { Question } from '../types';

export const BIOCHEM_VALKYRIA_TOPIC_CODES: Record<string, string> = {
  // Seminarium 1 - Peptydy, Białka, Biosynteza
  'S1-PEP': 'Peptydy',
  'S1-PROT': 'Białka',
  'S1-LIPO': 'Lipoproteiny',
  'S1-BLOOD': 'Białka osocza',
  'S1-HB': 'Hemoglobina/Mioglobina',
  'S1-COL': 'Kolagen',
  'S1-BIO': 'Biosynteza białka',
  // Seminarium 2 - Enzymy i koenzymy
  'S2-ENZ': 'Enzymy',
  'S2-KIN': 'Kinetyka enzymatyczna',
  'S2-INH': 'Inhibitory enzymów',
  'S2-ISO': 'Izoenzymy',
  'S2-CLAS': 'Klasyfikacja enzymów',
  'S2-COE': 'Koenzymy',
  // Seminarium 3 - Witaminy i elektrolity
  'S3-FAT': 'Witaminy rozpuszczalne w tłuszczach',
  'S3-WAT': 'Witaminy rozpuszczalne w wodzie',
  'S3-ELEC': 'Elektrolity',
  // Seminarium 7+
  'S7-AA': 'Metabolizm Aminokwasów',
  'S7-UREA': 'Cykl Mocznikowy',
  'S7-TRANS': 'Transaminacja / Deaminacja',
  'S7-AMINE': 'Aminy Biogenne',
  'S7-AROM': 'Aminokwasy Aromatyczne',
  'S8-PUR': 'Nukleotidy Purynowe',
  'S8-PYR': 'Nukleotidy Pirymidynowe',
  'S8-URIC': 'Kwas Moczowy / Dna',
  'S8-DRUG': 'Leki Antymetaboliczne',
  'S9-HEM': 'Synteza Hemu',
  'S9-PORPH': 'Porfirie',
  'S9-BILI': 'Bilirubina',
  'S9-JAUND': 'Żółtaczki',
  'S9-HB': 'Hemoglobina i Żelazo',
};

export const BIOCHEM_VALKYRIA_TOPIC_TO_SEMINAR: Record<string, number> = {
  // Seminarium 1
  'S1-PEP': 1, 'S1-PROT': 1, 'S1-LIPO': 1, 'S1-BLOOD': 1, 'S1-HB': 1, 'S1-COL': 1, 'S1-BIO': 1,
  // Seminarium 2
  'S2-ENZ': 2, 'S2-KIN': 2, 'S2-INH': 2, 'S2-ISO': 2, 'S2-CLAS': 2, 'S2-COE': 2,
  // Seminarium 3
  'S3-FAT': 3, 'S3-WAT': 3, 'S3-ELEC': 3,
  // Seminarium 7+
  'S7-AA': 7, 'S7-UREA': 7, 'S7-TRANS': 7, 'S7-AMINE': 7, 'S7-AROM': 7,
  'S8-PUR': 8, 'S8-PYR': 8, 'S8-URIC': 8, 'S8-DRUG': 8,
  'S9-HEM': 9, 'S9-PORPH': 9, 'S9-BILI': 9, 'S9-JAUND': 9, 'S9-HB': 9,
};

// =============================================================================
// SEMINARIUM 1 - PEPTYDY, BIAŁKA, BIOSYNTEZA (placeholder)
// =============================================================================

export const BIOCHEM_VALKYRIA_SEM1: Omit<Question, 'subject'>[] = [
  // Tu dodaj pytania z topic: 'S1-PEP', 'S1-PROT', 'S1-LIPO', 'S1-BLOOD', 'S1-HB', 'S1-COL', 'S1-BIO'
];

// =============================================================================
// SEMINARIUM 2 - ENZYMY I KOENZYMY (placeholder)
// =============================================================================

export const BIOCHEM_VALKYRIA_SEM2: Omit<Question, 'subject'>[] = [
  // Tu dodaj pytania z topic: 'S2-ENZ', 'S2-KIN', 'S2-INH', 'S2-ISO', 'S2-CLAS', 'S2-COE'
];

// =============================================================================
// SEMINARIUM 3 - WITAMINY I ELEKTROLITY (placeholder)
// =============================================================================

export const BIOCHEM_VALKYRIA_SEM3: Omit<Question, 'subject'>[] = [
  // Tu dodaj pytania z topic: 'S3-FAT', 'S3-WAT', 'S3-ELEC'
];

// =============================================================================
// SEMINARIUM 7 - METABOLIZM AMINOKWASÓW (58 pytań)
// =============================================================================

export const BIOCHEM_VALKYRIA_SEM7: Omit<Question, 'subject'>[] = [
  {
      id: 'bcv-s7-001',
      text: 'Wskaż PRAWDZIWE twierdzenia dotyczące cyklu mocznikowego:\n\nI. Syntetaza karbamoilofosforanowa I (CPS I) wymaga N-acetyloglutaminianu (NAG) jako aktywatora allosterycznego\nII. Oba atomy azotu w cząsteczce mocznika pochodzą z glutaminianu\nIII. Arginaza katalizuje rozszczepienie argininy do ornityny i mocznika\nIV. Wszystkie reakcje cyklu mocznikowego zachodzą w cytozolu hepatocytów\nV. Fumaran powstający w cyklu mocznikowym łączy ten cykl z cyklem Krebsa',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, III, V' },
        { id: 'c', text: 'II, IV, V' },
        { id: 'd', text: 'I, II, IV' },
        { id: 'e', text: 'III, IV, V' }
      ],
      correctOptionId: 'b',
      explanation: '🎯 MOCZNIK ma 2 azoty ale z RÓŻNYCH źródeł!\n\n✅ I - NAG to niezbędny aktywator CPS I (zwiększa powinowactwo do ATP)\n❌ II - PUŁAPKA! Jeden N pochodzi z NH₃ (przez karbamoilofosforan), drugi z ASPartanu!\n✅ III - Arginaza to ostatni enzym cyklu, uwalnia mocznik\n❌ IV - 2 reakcje w MITO (CPS I + OCT), 3 w cytozolu\n✅ V - Fumaran → jabłczan → szczawiooctan → może wrócić do cyklu Krebsa\n\n💡 Mnemonik: "Mocznik = NH₃ + ASP = 2 różne źródła azotu"',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-002',
      text: 'Który enzym cyklu mocznikowego jest enzymem ograniczającym szybkość całego cyklu?',
      options: [
        { id: 'a', text: 'Arginaza' },
        { id: 'b', text: 'Karbamoilotransferaza ornitynowa (OCT)' },
        { id: 'c', text: 'Syntetaza karbamoilofosforanowa I (CPS I)' },
        { id: 'd', text: 'Syntetaza argininobursztynianowa' },
        { id: 'e', text: 'Liaza argininobursztynianowa' }
      ],
      correctOptionId: 'c',
      explanation: '🔥 CPS I = rate-limiting enzyme cyklu mocznikowego!\n\n✅ CPS I jest regulowana przez NAG (aktywator allosteryczny)\n📍 Lokalizacja: macierz mitochondrialna\n⚡ Zużywa 2 ATP (z 3 ATP całego cyklu)\n\n⚠️ PUŁAPKA: CPS I ≠ CPS II!\n• CPS I = cykl mocznikowy, mitochondrium, używa wolnego NH₃\n• CPS II = synteza pirymidyn, cytozol, używa glutaminy\n\n💡 Mnemonik: "CPS I = Individual (sam w mito z amoniakiem)"',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-003',
      text: 'Wskaż NIEPRAWDZIWE twierdzenie dotyczące syntezy mocznika:',
      options: [
        { id: 'a', text: 'Synteza jednej cząsteczki mocznika wymaga 3 cząsteczek ATP' },
        { id: 'b', text: 'Cytrulina jest transportowana z mitochondrium do cytozolu' },
        { id: 'c', text: 'Asparaginian dostarcza jeden atom azotu do cząsteczki mocznika' },
        { id: 'd', text: 'Syntetaza karbamoilofosforanowa II (CPS II) uczestniczy w cyklu mocznikowym' },
        { id: 'e', text: 'Mocznik stanowi około 90% składników moczu zawierających azot' }
      ],
      correctOptionId: 'd',
      explanation: '❌ CPS II NIE uczestniczy w cyklu mocznikowym!\n\n🎯 Rozróżnienie CPS I vs CPS II:\n\n| Cecha | CPS I | CPS II |\n|-------|-------|--------|\n| Funkcja | Cykl mocznikowy | Synteza pirymidyn |\n| Lokalizacja | Mitochondrium | Cytozol |\n| Źródło N | Wolny NH₃ | Glutamina |\n| Aktywator | NAG | - |\n\n✅ Pozostałe są prawdziwe:\n• 3 ATP = 2 (CPS I) + 1 (syntaza argininobursztynianowa→AMP+PPi)\n• Cytrulina przechodzi do cytozolu przez transporter\n• Asp daje 2. atom N mocznika\n• ~90% N w moczu to mocznik',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-004',
      text: 'Które reakcje cyklu mocznikowego zachodzą w macierzy mitochondrialnej?',
      options: [
        { id: 'a', text: 'Synteza karbamoilofosforanu i cytruliny' },
        { id: 'b', text: 'Synteza argininobursztynianu i argininy' },
        { id: 'c', text: 'Synteza cytruliny i argininobursztynianu' },
        { id: 'd', text: 'Rozszczepienie argininy i synteza karbamoilofosforanu' },
        { id: 'e', text: 'Wszystkie reakcje zachodzą w cytozolu' }
      ],
      correctOptionId: 'a',
      explanation: '📍 LOKALIZACJA reakcji cyklu mocznikowego:\n\n🔵 MITOCHONDRIUM (macierz):\n1️⃣ CPS I: CO₂ + NH₃ + 2ATP → karbamoilofosforan\n2️⃣ OCT: karbamoilofosforan + ornityna → cytrulina\n\n🟢 CYTOZOL:\n3️⃣ Syntaza argininobursztynianowa: cytrulina + Asp → argininobursztynian\n4️⃣ Liaza: argininobursztynian → arginina + fumaran\n5️⃣ Arginaza: arginina → ornityna + MOCZNIK\n\n💡 Mnemonik: "2 w Mito, 3 w Cyto" = "2M3C"\n\n⚠️ Cytrulina musi być transportowana z mito do cytozolu!',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-005',
      text: 'Wskaż PRAWDZIWE twierdzenia o regulacji cyklu mocznikowego:\n\nI. N-acetyloglutaminian (NAG) zwiększa powinowactwo CPS I do ATP\nII. Dieta wysokobiałkowa powoduje indukcję enzymów cyklu mocznikowego\nIII. ATP hamuje aktywność CPS I\nIV. Arginina aktywuje syntazę N-acetyloglutaminianu\nV. Cykl mocznikowy jest regulowany tylko długoterminowo przez indukcję enzymów',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, II, IV' },
        { id: 'c', text: 'II, III, V' },
        { id: 'd', text: 'I, IV, V' },
        { id: 'e', text: 'III, IV, V' }
      ],
      correctOptionId: 'b',
      explanation: '⚙️ Regulacja cyklu mocznikowego:\n\n✅ I - NAG jest NIEZBĘDNY dla CPS I, zwiększa powinowactwo do ATP\n✅ II - Więcej białka = więcej NH₃ = indukcja enzymów (regulacja długoterminowa)\n❌ III - ATP jest SUBSTRATEM, nie inhibitorem CPS I!\n✅ IV - Arginina aktywuje syntazę NAG = sprzężenie zwrotne dodatnie\n❌ V - Jest też regulacja krótkoterminowa przez dostępność substratów!\n\n💡 Dwa poziomy regulacji:\n• Krótkoterminowa: dostępność substratów (NH₃, Asp, ATP)\n• Długoterminowa: indukcja enzymów (dieta wysokobiałkowa)',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-006',
      text: 'Fumaran powstający w cyklu mocznikowym:',
      options: [
        { id: 'a', text: 'Jest wydalany bezpośrednio z moczem' },
        { id: 'b', text: 'Może być przekształcony do szczawiooctanu i wykorzystany w glukoneogenezie' },
        { id: 'c', text: 'Jest bezpośrednim prekursorem mocznika' },
        { id: 'd', text: 'Powstaje w reakcji katalizowanej przez arginazę' },
        { id: 'e', text: 'Hamuje aktywność CPS I' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 Fumaran = most między cyklem mocznikowym a Krebsem!\n\n✅ Losy fumaranu:\nFumaran → (fumaraza) → Jabłczan → (dehydrogenaza jabłczanowa) → Szczawiooctan\n\nSzczawiooctan może:\n• Wrócić do cyklu Krebsa\n• Być wykorzystany w GLUKONEOGENEZIE (fosfoenolpirogronian)\n• Po transaminacji dać asparaginian (powrót do cyklu mocznikowego!)\n\n💡 To pokazuje ŁĄCZNOŚĆ ENERGETYCZNĄ:\n• Cykl mocznikowy zużywa 3 ATP\n• Utlenianie fumaranu w cyklu Krebsa "zwraca" część energii\n\n⚠️ Fumaran powstaje z rozszczepienia ARGININOBURSZTYNIANU (liaza), NIE argininy!',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-007',
      text: 'Która z poniższych chorób jest związana z defektem enzymu cyklu mocznikowego?',
      options: [
        { id: 'a', text: 'Fenyloketonuria' },
        { id: 'b', text: 'Alkaptonuria' },
        { id: 'c', text: 'Niedobór karbamoilotransferazy ornitynowej (OCT)' },
        { id: 'd', text: 'Choroba syropu klonowego' },
        { id: 'e', text: 'Albinizm' }
      ],
      correctOptionId: 'c',
      explanation: '🏥 Defekty cyklu mocznikowego = HIPERAMONEMIA!\n\n✅ Niedobór OCT (karbamoilotransferazy ornitynowej):\n• Najczęstszy defekt cyklu mocznikowego\n• Dziedziczenie sprzężone z X\n• Nagromadzenie karbamoilofosforanu i NH₃\n• Objawy: wymioty, letarg, śpiączka, drgawki\n\n❌ Pozostałe to inne szlaki:\n• Fenyloketonuria = defekt hydroksylazy Phe\n• Alkaptonuria = defekt dioksygenazy homogentyzynianowej\n• Choroba syropu klonowego = defekt dekarboksylazy α-ketokwasów rozgałęzionych\n• Albinizm = defekt tyrozynazy\n\n⚠️ WSZYSTKIE defekty cyklu mocznikowego prowadzą do hiperamonemii - NH₃ jest neurotoksyczny!',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-008',
      text: 'Wskaż NIEPRAWDZIWE twierdzenie o mocznika:',
      options: [
        { id: 'a', text: 'Atom węgla i tlenu w cząsteczce mocznika pochodzą z CO₂' },
        { id: 'b', text: 'Mocznik jest syntetyzowany głównie w wątrobie' },
        { id: 'c', text: 'Część mocznika może być rozkładana przez ureazy bakteryjne w jelitach' },
        { id: 'd', text: 'Mocznik jest toksyczny dla komórek i musi być natychmiast wydalony' },
        { id: 'e', text: 'Mocznik dyfunduje z wątroby do krwi i jest transportowany do nerek' }
      ],
      correctOptionId: 'd',
      explanation: '❌ Mocznik NIE jest toksyczny - to właśnie dlatego jest idealną formą wydalania azotu!\n\n🎯 Właściwości mocznika:\n• Dobrze rozpuszczalny w wodzie\n• Nietoksyczny (w przeciwieństwie do NH₃!)\n• Łatwo przefiltrowywany w nerkach\n• Może dyfundować do jelit gdzie bakterie go rozkładają\n\n✅ Pozostałe prawdziwe:\n• C i O pochodzą z CO₂ (jako HCO₃⁻)\n• Synteza głównie w wątrobie (tam są wszystkie enzymy)\n• Ureazy bakteryjne: mocznik → CO₂ + 2NH₃\n• Transport: wątroba → krew → nerki → mocz\n\n💡 NH₃ jest toksyczny, mocznik NIE! Dlatego organizm "pakuje" NH₃ w bezpieczny mocznik.',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-009',
      text: 'Ile cząsteczek wysokoenergetycznych wiązań fosforanowych jest zużywanych na syntezę jednej cząsteczki mocznika?',
      options: [
        { id: 'a', text: '2' },
        { id: 'b', text: '3' },
        { id: 'c', text: '4' },
        { id: 'd', text: '5' },
        { id: 'e', text: '6' }
      ],
      correctOptionId: 'c',
      explanation: '⚡ Bilans energetyczny cyklu mocznikowego:\n\n📊 Zużycie ATP:\n1️⃣ CPS I: 2 ATP → 2 ADP + 2 Pi\n2️⃣ Syntaza argininobursztynianowa: 1 ATP → AMP + PPi\n\n🔢 Ale PPi → 2 Pi (pirofosforaza), więc:\n• ATP → AMP = równoważne 2 wiązaniom wysokoenergetycznym!\n\n📝 SUMA: 2 + 2 = 4 wysokoenergetyczne wiązania fosforanowe\n\n⚠️ PUŁAPKA egzaminacyjna:\n• "3 ATP" to prawda, ale pytanie o WIĄZANIA\n• 2 ATP (CPS I) = 2 wiązania\n• 1 ATP→AMP (syntaza) = 2 wiązania (bo PPi)\n• RAZEM = 4 wiązania\n\n💡 Wzór sumaryczny: Asp + NH₃ + HCO₃⁻ + 3ATP → mocznik + fumaran + 2ADP + AMP + 2Pi + PPi',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-010',
      text: 'Wskaż PRAWDZIWE twierdzenia o enteropeptydazie (enterokinazie):\n\nI. Jest wytwarzana przez enterocyty dwunastnicy\nII. Przekształca trypsynogen w trypsynę\nIII. Jest proteazą serynową\nIV. Aktywuje bezpośrednio chymotrypsynogen\nV. Działa optymalnie w pH 2-3',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, II, IV' },
        { id: 'c', text: 'II, III, V' },
        { id: 'd', text: 'I, IV, V' },
        { id: 'e', text: 'III, IV, V' }
      ],
      correctOptionId: 'a',
      explanation: '🔑 Enteropeptydaza = "klucz" do aktywacji enzymów trzustkowych!\n\n✅ I - Produkowana przez enterocyty (komórki nabłonka dwunastnicy)\n✅ II - Trypsynogen → TRYPSYNA (odcina heksapeptyd z N-końca)\n✅ III - Należy do proteaz serynowych\n❌ IV - Chymotrypsynogen aktywuje TRYPSYNA, nie enteropeptydaza!\n❌ V - pH optymalne ~7-8 (dwunastnica jest zasadowa!)\n\n💡 Kaskada aktywacji:\nEnteropeptydaza → aktywuje trypsynogen → TRYPSYNA\nTrypsyna → aktywuje:\n• Więcej trypsynogenu (autokataliza!)\n• Chymotrypsynogen → chymotrypsyna\n• Proelastazę → elastaza\n• Prokarboksypeptydazy → karboksypeptydazy',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-011',
      text: 'Karbamoilotransferaza ornitynowa (OCT) katalizuje:',
      options: [
        { id: 'a', text: 'Syntezę karbamoilofosforanu z CO₂ i NH₃' },
        { id: 'b', text: 'Przeniesienie grupy karbamoilowej na ornitynę z powstaniem cytruliny' },
        { id: 'c', text: 'Rozszczepienie argininobursztynianu do argininy i fumaranu' },
        { id: 'd', text: 'Połączenie cytruliny z asparaginianem' },
        { id: 'e', text: 'Hydrolizę argininy do ornityny i mocznika' }
      ],
      correctOptionId: 'b',
      explanation: '🧪 OCT = Ornithine CarbamoylTransferase\n\nReakcja:\nKarbamoilofosforan + Ornityna → CYTRULINA + Pi\n\n📍 Lokalizacja: macierz mitochondrialna\n\n🔄 Sekwencja cyklu mocznikowego:\n1. CPS I: CO₂ + NH₃ → karbamoilofosforan ← odpowiedź A\n2. OCT: karbamoilofosforan + ornityna → cytrulina ← ✅ PRAWIDŁOWA\n3. Syntaza: cytrulina + Asp → argininobursztynian ← odpowiedź D\n4. Liaza: argininobursztynian → arginina + fumaran ← odpowiedź C\n5. Arginaza: arginina → ornityna + mocznik ← odpowiedź E\n\n💡 "OCT to takie UPS - przenosi paczkę (grupę karbamoilową) na ornitynę"',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-012',
      text: 'Wskaż NIEPRAWDZIWE twierdzenie o trawieniu białek:',
      options: [
        { id: 'a', text: 'Pepsyna jest wydzielana jako nieaktywny pepsynogen' },
        { id: 'b', text: 'Kwas solny denaturuje białka pokarmowe' },
        { id: 'c', text: 'Trypsyna jest endopeptydazą trzustkową' },
        { id: 'd', text: 'Chymotrypsyna jest egzopeptydazą' },
        { id: 'e', text: 'Karboksypeptydazy A i B zawierają cynk w centrum aktywnym' }
      ],
      correctOptionId: 'd',
      explanation: '❌ Chymotrypsyna jest ENDOPEPTYDAZĄ, nie egzopeptydazą!\n\n📚 Klasyfikacja proteaz:\n\n🔵 ENDOPEPTYDAZY (tną wewnątrz łańcucha):\n• Pepsyna (żołądek)\n• Trypsyna (trzustka)\n• Chymotrypsyna (trzustka)\n• Elastaza (trzustka)\n\n🟢 EGZOPEPTYDAZY (tną od końców):\n• Karboksypeptydazy A i B (od C-końca)\n• Aminopeptydaza (od N-końca)\n\n💡 Mnemonik: "ENDO = w środku, EGZO = na zewnątrz (od końca)"\n\n⚠️ Nota: W prezentacji jest błąd - chymotrypsyna jest opisana jako egzopeptydaza, ale to nieprawidłowe! Jest endopeptydazą podobnie jak trypsyna.',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-013',
      text: 'Inhibitor trypsyny obecny w trzustce:',
      options: [
        { id: 'a', text: 'Aktywuje trypsynogen' },
        { id: 'b', text: 'Chroni trzustkę przed samstrawieniem przez inaktywację śladowych ilości trypsyny' },
        { id: 'c', text: 'Jest aktywatorem allosterycznym CPS I' },
        { id: 'd', text: 'Uczestniczy w aktywacji pepsynogenu' },
        { id: 'e', text: 'Jest wydzielany przez komórki okładzinowe żołądka' }
      ],
      correctOptionId: 'b',
      explanation: '🛡️ Inhibitor trypsyny = ochrona przed autodigestion!\n\n✅ Funkcje inhibitora trypsyny trzustkowego:\n• Tworzy kompleksy z przypadkowo aktywowaną trypsyną\n• Inaktywuje nawet najmniejsze ilości trypsyny w trzustce\n• Zapobiega przedwczesnej aktywacji kaskady proteolitycznej\n\n🏥 Znaczenie kliniczne:\n• Ostre zapalenie trzustki = gdy mechanizmy ochronne zawodzą\n• Trypsyna aktywuje się w trzustce → autodigestion\n• Może prowadzić do martwicy trzustki!\n\n💡 Zabezpieczenia trzustki:\n1. Enzymy jako nieaktywne zymogeny\n2. Zymogeny otoczone błonami\n3. Inhibitor trypsyny\n4. Aktywacja dopiero w jelicie (enteropeptydaza)',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-014',
      text: 'System ubikwityna-proteasom:\n\nI. Degraduje selektywnie białka uszkodzone lub krótko żyjące\nII. Jest niezależny od ATP\nIII. Ubikwitynacja wymaga enzymów E1, E2 i E3\nIV. Proteasom jest dużym, cylindrycznym kompleksem proteolitycznym\nV. Ubikwityna ulega degradacji razem z białkiem docelowym',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, III, IV' },
        { id: 'c', text: 'II, III, V' },
        { id: 'd', text: 'I, IV, V' },
        { id: 'e', text: 'II, IV, V' }
      ],
      correctOptionId: 'b',
      explanation: '🏷️ System Ub-proteasom = "śmieciarka komórkowa"!\n\n✅ I - Degraduje białka przeznaczone do usunięcia (uszkodzone, regulatorowe)\n❌ II - Jest ZALEŻNY od ATP! (ubikwitynacja wymaga ATP)\n✅ III - Kaskada E1→E2→E3:\n  • E1 = aktywuje Ub\n  • E2 = sprzęga Ub\n  • E3 = ligaza, rozpoznaje białko docelowe\n✅ IV - Proteasom 26S = cylinder z "wieczkami"\n❌ V - Ub ulega RECYKLINGOWI (deubikwitynacja przed degradacją)\n\n💡 Sygnały degradacji:\n• Aminokwas destabilizujący na N-końcu (np. Arg)\n• Sekwencje PEST (Pro, Glu, Ser, Thr)\n\n⚠️ Aminokwas stabilizujący = Seryna',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-015',
      text: 'Degradacja białek w lizosomach:',
      options: [
        { id: 'a', text: 'Wymaga ATP i ubikwityny' },
        { id: 'b', text: 'Jest głównym mechanizmem degradacji białek krótko żyjących' },
        { id: 'c', text: 'Zachodzi przy udziale kwaśnych hydrolaz (katepsyn)' },
        { id: 'd', text: 'Dotyczy wyłącznie białek wewnątrzkomórkowych' },
        { id: 'e', text: 'Jest procesem wysoce selektywnym' }
      ],
      correctOptionId: 'c',
      explanation: '🔴 Lizosomy = "kwaśne żołądki komórki"!\n\n✅ Charakterystyka degradacji lizosomalnej:\n• NIEZALEŻNA od ATP\n• Kwaśne pH (~5)\n• Nieselektywna\n• Katepsyny (A, B, C, D...)\n\n📦 Co degradują lizosomy?\n• Białka DŁUGO żyjące (wewnątrzkomórkowe) - autofagia\n• Białka ZEWNĄTRZKOMÓRKOWE - heterofagia (endocytoza)\n• Białka osocza pobrane przez komórki\n\n❌ Dlaczego pozostałe są błędne:\n• A - lizosomy NIE wymagają ATP ani Ub\n• B - krótko żyjące → system Ub-proteasom\n• D - także zewnątrzkomórkowe (endocytoza)\n• E - proces NIESELEKTYWNY\n\n💡 Utrata kwasu sialowego z hormonów peptydowych = sygnał do degradacji lizosomalnej',
      topic: 'S7-UREA'
    },
  {
      id: 'bcv-s7-016',
      text: 'Wskaż PRAWDZIWE twierdzenia o transaminacji:\n\nI. Koenzymem aminotransferaz jest fosforan pirydoksalu (PLP)\nII. Transaminacja jest procesem nieodwracalnym\nIII. Większość aminokwasów przekazuje grupę α-aminową na α-ketoglutaran\nIV. Lizyna i treonina nie ulegają transaminacji\nV. Prolina ulega transaminacji dzięki wolnej grupie aminowej',
      options: [
        { id: 'a', text: 'I, II, V' },
        { id: 'b', text: 'I, III, IV' },
        { id: 'c', text: 'II, III, V' },
        { id: 'd', text: 'I, II, IV' },
        { id: 'e', text: 'III, IV, V' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 Transaminacja = wymiana grup aminowych!\n\n✅ I - PLP (pochodna wit. B₆) jest koenzymem WSZYSTKICH aminotransferaz\n❌ II - Transaminacja jest ODWRACALNA!\n✅ III - α-ketoglutaran jest głównym akceptorem → daje glutaminian\n✅ IV - Liz i Thr przekształcają się w inne aa, które SĄ substratami transaminaz:\n  • Treonina → glicyna\n  • Lizyna → kwas α-aminoadypinowy\n❌ V - Prolina i hydroksyprolina NIE ulegają transaminacji bo mają grupę IMINOWĄ (wbudowaną w pierścień), nie aminową!\n\n💡 Mnemonik: "Pro-lina ma Pro-blem z transaminacją - jej NH jest w pierścieniu"',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-017',
      text: 'Dehydrogenaza glutaminianowa (GDH):',
      options: [
        { id: 'a', text: 'Występuje wyłącznie w cytozolu hepatocytów' },
        { id: 'b', text: 'Może współdziałać zarówno z NAD⁺ jak i NADP⁺' },
        { id: 'c', text: 'Jest aktywowana przez ATP i GTP' },
        { id: 'd', text: 'Katalizuje reakcję jednokierunkową' },
        { id: 'e', text: 'Nie podlega regulacji allosterycznej' }
      ],
      correctOptionId: 'b',
      explanation: '🧬 GDH = kluczowy enzym metabolizmu aminokwasów!\n\n✅ Unikalne cechy GDH:\n• Może używać NAD⁺ LUB NADP⁺ (rzadkość!)\n• Reakcja DWUKIERUNKOWA\n• Enzym ALLOSTERYCZNY\n\n📍 Lokalizacja: MITOCHONDRIUM (nie cytozol!)\nAktywność: wątroba > nerka (20%) > mózg (5%)\n\n⚙️ Regulacja allosteryczna:\n🔴 HAMOWANIE: ATP, GTP, NADH (wysoki stan energetyczny)\n🟢 AKTYWACJA: ADP, GDP (niski stan energetyczny)\n\n💡 Logika: Gdy mało energii → utleniaj aminokwasy!\nGdy dużo energii → oszczędzaj aminokwasy na syntezę białek!\n\nReakcja:\nGlutaminian + NAD⁺ + H₂O ⇌ α-ketoglutaran + NADH + NH₄⁺',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-018',
      text: 'Wskaż NIEPRAWDZIWE twierdzenie o glutaminie:',
      options: [
        { id: 'a', text: 'Jest główną formą transportu amoniaku z tkanki mózgowej' },
        { id: 'b', text: 'Powstaje w reakcji katalizowanej przez syntetazę glutaminową' },
        { id: 'c', text: 'Hydroliza glutaminy przez glutaminazę jest reakcją odwracalną' },
        { id: 'd', text: 'Dostarcza azotu amidowego do syntezy nukleotydów' },
        { id: 'e', text: 'Łatwiej przenika przez błony komórkowe niż glutaminian' }
      ],
      correctOptionId: 'c',
      explanation: '❌ Hydroliza glutaminy przez glutaminazę jest NIEODWRACALNA!\n\n🔄 Dwa enzymy - dwa kierunki:\n\n1️⃣ SYNTETAZA GLUTAMINOWA:\nGlutaminian + NH₃ + ATP → Glutamina + ADP + Pi\n• NIEODWRACALNA\n• Zużywa ATP (glutamylofosforan jako pośrednik)\n\n2️⃣ GLUTAMINAZA:\nGlutamina + H₂O → Glutaminian + NH₃\n• NIEODWRACALNA\n• Aktywowana przez Pi\n• Głównie w NERKACH\n\n✅ Pozostałe prawdziwe:\n• Mózg "pakuje" toksyczny NH₃ w bezpieczną glutaminę\n• Glutamina ma neutralną grupę amidową → łatwiej przechodzi przez błony\n• Azot amidowy Gln → puryny, pirymidyny, aminocukry\n\n💡 Glutamina = "taksówka" dla NH₃ (bezpieczny transport)',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-019',
      text: 'Glutaminaza nerkowa:\n\nI. Jest aktywowana przez jony fosforanowe\nII. Odgrywa rolę w utrzymaniu równowagi kwasowo-zasadowej\nIII. W kwasicy zwiększa wydalanie jonów amonowych z moczem\nIV. Syntetyzuje glutaminę z glutaminianu\nV. Chroni organizm przed nadmierną utratą jonów sodowych',
      options: [
        { id: 'a', text: 'I, II, IV' },
        { id: 'b', text: 'I, II, III, V' },
        { id: 'c', text: 'II, III, IV' },
        { id: 'd', text: 'I, III, V' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'b',
      explanation: '🧪 Glutaminaza nerkowa = kluczowa w homeostazie kwasowo-zasadowej!\n\n✅ I - Pi aktywuje glutaminazę\n✅ II - Reguluje pH krwi przez wydalanie H⁺\n✅ III - Mechanizm:\n  • Glutamina → Glu + NH₃\n  • NH₃ + H⁺ → NH₄⁺ (wydalany z moczem)\n  • W kwasicy: więcej H⁺ do "złapania" = więcej glutaminazy!\n❌ IV - Glutaminaza HYDROLIZUJE glutaminę (nie syntetyzuje!)\n✅ V - Zamiast wydalać Na⁺ z H⁺, wydalamy NH₄⁺\n\n💡 Logika metaboliczna w kwasicy:\n1. Za dużo H⁺ w organizmie\n2. Nerki zwiększają glutaminazę\n3. NH₃ łapie H⁺ → NH₄⁺\n4. NH₄⁺ wydalany z moczem\n5. Oszczędzamy Na⁺ i HCO₃⁻!',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-020',
      text: 'Aminotransferaza alaninowa (ALT) katalizuje reakcję:',
      options: [
        { id: 'a', text: 'Alanina + α-ketoglutaran ⇌ pirogronian + glutaminian' },
        { id: 'b', text: 'Alanina + szczawiooctan ⇌ pirogronian + asparaginian' },
        { id: 'c', text: 'Alanina + glutaminian ⇌ pirogronian + α-ketoglutaran' },
        { id: 'd', text: 'Alanina + fumaran ⇌ pirogronian + jabłczan' },
        { id: 'e', text: 'Alanina + bursztynian ⇌ pirogronian + glutaminian' }
      ],
      correctOptionId: 'a',
      explanation: '🔄 ALT (GPT) = Alanina + α-KG ⇌ Pirogronian + Glutaminian\n\n📊 Schemat transaminacji:\n```\nAlanina (aminokwas) + α-ketoglutaran (ketokwas)\n            ↓↑ ALT + PLP\nPirogronian (ketokwas) + Glutaminian (aminokwas)\n```\n\n🏥 Znaczenie kliniczne ALT:\n• Głównie w WĄTROBIE (marker uszkodzenia!)\n• Wzrost ALT = choroba wątroby\n• Bardziej specyficzny dla wątroby niż AST\n\n💡 Mnemonik dla transaminaz:\n• ALT: Alanina → Pirogronian (L jak Liver/Wątroba)\n• AST: Asparaginian → Szczawiooctan (S jak Serce też, ale mniej specyficzny)\n\n⚠️ Produktem zawsze jest GLUTAMINIAN (bo α-KG przyjmuje grupę NH₂)',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-021',
      text: 'Wskaż PRAWDZIWE twierdzenia o deaminacji oksydacyjnej:\n\nI. Zachodzi głównie w wątrobie i nerkach\nII. Dostarcza α-ketokwasów do metabolizmu energetycznego\nIII. Dehydrogenaza glutaminianowa jest najważniejszym enzymem deaminującym\nIV. Reakcje deaminacji są katalizowane wyłącznie przez oksydazy\nV. Amoniak uwalniany w deaminacji jest bezpośrednio wydalany z moczem',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, III, V' },
        { id: 'c', text: 'II, IV, V' },
        { id: 'd', text: 'I, II, IV' },
        { id: 'e', text: 'III, IV, V' }
      ],
      correctOptionId: 'a',
      explanation: '🔥 Deaminacja oksydacyjna = odłączenie NH₃ z utlenieniem!\n\n✅ I - Głównie wątroba i nerki (tam gdzie metabolizm aa)\n✅ II - α-ketokwasy → cykl Krebsa lub glukoneogeneza\n✅ III - GDH jest KLUCZOWA:\n  Glu + NAD⁺ → α-KG + NADH + NH₃\n❌ IV - Katalizują też DEHYDROGENAZY (nie tylko oksydazy):\n  • Dehydrogenazy: NAD⁺/NADP⁺\n  • Oksydazy: FAD/FMN\n❌ V - NH₃ jest TOKSYCZNY! Musi być przetworzony:\n  • W wątrobie → mocznik\n  • W mózgu → glutamina\n\n💡 "Transaminacja zbiera NH₂ na glutaminian, deaminacja uwalnia NH₃ do mocznika"',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-022',
      text: 'Kierunek reakcji katalizowanej przez dehydrogenazę glutaminianową zależy od:',
      options: [
        { id: 'a', text: 'Wyłącznie od stężenia glutaminianu' },
        { id: 'b', text: 'Stężeń substratów/produktów oraz stosunku utlenionych/zredukowanych form koenzymów' },
        { id: 'c', text: 'Wyłącznie od pH środowiska' },
        { id: 'd', text: 'Obecności jonów wapnia' },
        { id: 'e', text: 'Temperatury reakcji' }
      ],
      correctOptionId: 'b',
      explanation: '⚖️ GDH = enzym dwukierunkowy!\n\nReakcja:\nGlutaminian + NAD(P)⁺ + H₂O ⇌ α-ketoglutaran + NAD(P)H + NH₄⁺\n\n🎯 Co decyduje o kierunku?\n\n1️⃣ STĘŻENIA SUBSTRATÓW/PRODUKTÓW:\n• Dużo Glu + NAD⁺ → deaminacja (→)\n• Dużo α-KG + NH₃ + NADH → aminacja (←)\n\n2️⃣ STOSUNEK NAD⁺/NADH lub NADP⁺/NADPH:\n• Wysoki NAD⁺/NADH → deaminacja\n• Niski NAD⁺/NADH → aminacja\n\n3️⃣ STAN ENERGETYCZNY (allosteria):\n• Mało ATP (dużo ADP) → deaminacja (utleniaj aa!)\n• Dużo ATP → hamowanie deaminacji\n\n💡 "GDH to termometr metabolizmu - czuje stan energetyczny komórki"',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-023',
      text: 'Wskaż NIEPRAWDZIWE twierdzenie o fosforanie pirydoksalu (PLP):',
      options: [
        { id: 'a', text: 'Jest pochodną witaminy B₆' },
        { id: 'b', text: 'Jest koenzymem aminotransferaz' },
        { id: 'c', text: 'Uczestniczy w reakcjach dekarboksylacji aminokwasów' },
        { id: 'd', text: 'Jest koenzymem dehydrogenazy glutaminianowej' },
        { id: 'e', text: 'Bierze udział w reakcjach syntazy cystationinowej' }
      ],
      correctOptionId: 'd',
      explanation: '❌ GDH NIE używa PLP!\n\n🎯 Koenzymy GDH: NAD⁺ i NADP⁺\n\n✅ PLP (fosforan pirydoksalu) jest koenzymem:\n• Aminotransferaz (ALT, AST...)\n• Dekarboksylaz aminokwasowych\n• Syntazy cystationinowej\n• Cystationazy\n• Dehydratazy serynowej\n• I wielu innych enzymów metabolizmu aa!\n\n📊 Porównanie koenzymów:\n| Reakcja | Koenzym |\n|---------|----------|\n| Transaminacja | PLP (wit. B₆) |\n| Deaminacja oksydacyjna | NAD⁺/NADP⁺ |\n| Dekarboksylacja | PLP |\n| Remetylacja Hcy | Wit. B₁₂ + THF |\n| Transsulfuracja | PLP |\n\n💡 "PLP = szwajcarski scyzoryk metabolizmu aminokwasów"',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-024',
      text: 'Transdeaminacja to proces polegający na:',
      options: [
        { id: 'a', text: 'Bezpośrednim przeniesieniu grupy aminowej między dwoma aminokwasami' },
        { id: 'b', text: 'Sprzężeniu transaminacji z deaminacją oksydacyjną glutaminianu' },
        { id: 'c', text: 'Przeniesieniu grupy karboksylowej z jednego aminokwasu na drugi' },
        { id: 'd', text: 'Syntezie aminokwasów z amoniaku i α-ketokwasów' },
        { id: 'e', text: 'Dekarboksylacji połączonej z transaminacją' }
      ],
      correctOptionId: 'b',
      explanation: '🔗 Transdeaminacja = transaminacja + deaminacja w jednym!\n\n📊 Schemat transdeaminacji:\n```\nAminokwas X + α-ketoglutaran\n            ↓ Aminotransferaza + PLP\nα-ketokwas X + GLUTAMINIAN\n            ↓ Dehydrogenaza glutaminianowa + NAD⁺\nα-ketoglutaran + NH₃ + NADH\n```\n\n🎯 Efekt netto:\nAminokwas → α-ketokwas + NH₃\n\n💡 Dlaczego to ważne?\n• Większość aa NIE ma własnych deaminaz\n• Ale WSZYSTKIE mogą przekazać -NH₂ na α-KG\n• Powstały glutaminian MA deaminazę (GDH)\n• Efektywne "zebranie" azotu z różnych aa\n\n⚠️ α-ketoglutaran wraca do puli → działa katalitycznie!',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-025',
      text: 'Wskaż aminokwasy, które NIE ulegają transaminacji:',
      options: [
        { id: 'a', text: 'Alanina i glutaminian' },
        { id: 'b', text: 'Lizyna, treonina, prolina i hydroksyprolina' },
        { id: 'c', text: 'Fenyloalanina i tyrozyna' },
        { id: 'd', text: 'Metionina i cysteina' },
        { id: 'e', text: 'Leucyna i izoleucyna' }
      ],
      correctOptionId: 'b',
      explanation: '🚫 Aminokwasy NIEZDOLNE do transaminacji:\n\n1️⃣ LIZYNA i TREONINA:\n• Nie mają klasycznej transaminazy\n• Ulegają przemianom do INNYCH aa, które są substratami:\n  - Treonina → Glicyna\n  - Lizyna → kwas α-aminoadypinowy\n\n2️⃣ PROLINA i HYDROKSYPROLINA:\n• Mają grupę IMINOWĄ (=NH) nie aminową (-NH₂)\n• Azot wbudowany w pierścień pirolidynowy\n• Nie mogą oddać -NH₂ przez transaminazę\n\n💡 Mnemonik: "LiTra ProHy NIE transaminują"\n(Lizyna, Treonina, Prolina, Hydroksyprolina)\n\n✅ Wszystkie pozostałe aminokwasy ulegają transaminacji!',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-026',
      text: 'Aminotransferaza asparaginianowa (AST) katalizuje reakcję między:',
      options: [
        { id: 'a', text: 'Asparaginianem a pirogronian' },
        { id: 'b', text: 'Asparaginianem a α-ketoglutaranem' },
        { id: 'c', text: 'Asparaginą a szczawiooctanem' },
        { id: 'd', text: 'Asparaginianu a fumaranem' },
        { id: 'e', text: 'Asparaginą a α-ketoglutaranem' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 AST (GOT) - reakcja:\n\nAsparaginian + α-ketoglutaran ⇌ Szczawiooctan + Glutaminian\n\n📊 Porównanie dwóch głównych transaminaz:\n\n| Cecha | ALT (GPT) | AST (GOT) |\n|-------|-----------|------------|\n| Substrat | Alanina | Asparaginian |\n| Produkt ketokwasowy | Pirogronian | Szczawiooctan |\n| Główna lokalizacja | Wątroba | Serce, wątroba, mięśnie |\n| Specyficzność | Wysoka dla wątroby | Niska |\n\n💡 Obie używają α-ketoglutaranu jako akceptora -NH₂!\nObie produkują glutaminian!\n\n🏥 Klinicznie:\n• ↑↑AST > ALT = uszkodzenie serca/mięśni\n• ↑↑ALT > AST = choroba wątroby\n• Stosunek De Ritisa (AST/ALT) pomaga różnicować',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-027',
      text: 'Rola glutaminianu w metabolizmie aminokwasów:\n\nI. Jest głównym kolektorem grup aminowych w transaminacji\nII. Łatwo uwalnia amoniak w reakcji deaminacji oksydacyjnej\nIII. Jest prekursorem glutaminy - formy transportowej amoniaku\nIV. Może być przekształcony do α-ketoglutaranu - metabolitu cyklu Krebsa\nV. Jest aminokwasem egzogennym (niezbędnym)',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, II, III, IV' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, V' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'b',
      explanation: '⭐ Glutaminian = CENTRUM metabolizmu aminokwasów!\n\n✅ I - Transaminacja: aa + α-KG → ketokwas + Glu\n✅ II - Deaminacja: Glu → α-KG + NH₃ (GDH)\n✅ III - Detoksykacja: Glu + NH₃ → Gln (transport)\n✅ IV - Połączenie z cyklem Krebsa: Glu ⇌ α-KG\n❌ V - Glutaminian jest ENDOGENNY (nieniezbędny)!\n  • Może być syntetyzowany z α-KG + NH₃\n\n💡 Glutaminian to "rozjazd kolejowy":\n• Zbiera -NH₂ z różnych aa\n• Oddaje NH₃ do cyklu mocznikowego\n• Przekształca się w glutaminę (transport)\n• Łączy metabolizm aa z cyklem Krebsa\n\n🧠 Bonus: Glu jest też neuroprzekaźnikiem pobudzającym!',
      topic: 'S7-TRANS'
    },
  {
      id: 'bcv-s7-028',
      text: 'Wskaż PRAWDZIWE twierdzenia o dekarboksylacji aminokwasów:\n\nI. Koenzymem dekarboksylaz jest fosforan pirydoksalu (PLP)\nII. Produktami są aminy biogenne i CO₂\nIII. Histamina powstaje przez dekarboksylację histydyny\nIV. GABA powstaje przez dekarboksylację asparaginianu\nV. Serotonina powstaje bezpośrednio przez dekarboksylację tryptofanu',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, III, IV' },
        { id: 'c', text: 'II, III, V' },
        { id: 'd', text: 'I, II, V' },
        { id: 'e', text: 'III, IV, V' }
      ],
      correctOptionId: 'a',
      explanation: '💊 Dekarboksylacja = aminokwas → amina biogenna!\n\n✅ I - PLP (wit. B₆) jest koenzymem wszystkich dekarboksylaz aa\n✅ II - Reakcja: Aminokwas → Amina + CO₂\n✅ III - Histydyna → HISTAMINA + CO₂\n❌ IV - GABA powstaje z GLUTAMINIANU, nie Asp!\n  Glu → GABA + CO₂\n❌ V - Serotonina wymaga DWÓCH kroków:\n  1. Tryptofan → 5-hydroksytryptofan (hydroksylaza)\n  2. 5-HTP → SEROTONINA + CO₂ (dekarboksylaza)\n\n💡 Tabela dekarboksylacji:\n| Aminokwas | Amina |\n|-----------|-------|\n| Histydyna | Histamina |\n| Glutaminian | GABA |\n| Tyrozyna | Tyramina |\n| DOPA | Dopamina |\n| 5-HTP | Serotonina |',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-029',
      text: 'Szlak syntezy katecholamin z tyrozyny obejmuje kolejno:',
      options: [
        { id: 'a', text: 'Tyrozyna → dopamina → DOPA → norepinefryna → epinefryna' },
        { id: 'b', text: 'Tyrozyna → DOPA → dopamina → norepinefryna → epinefryna' },
        { id: 'c', text: 'Tyrozyna → DOPA → norepinefryna → dopamina → epinefryna' },
        { id: 'd', text: 'Tyrozyna → norepinefryna → DOPA → dopamina → epinefryna' },
        { id: 'e', text: 'Tyrozyna → DOPA → epinefryna → dopamina → norepinefryna' }
      ],
      correctOptionId: 'b',
      explanation: '🧬 Szlak syntezy katecholamin:\n\n```\nTYROZYNA\n   ↓ hydroksylaza tyrozynowa (+ BH₄) ← rate-limiting!\n   ↓ O₂\nL-DOPA (dihydroksyfenyloalanina)\n   ↓ dekarboksylaza DOPA (+ PLP)\n   ↓ -CO₂\nDOPAMINA\n   ↓ β-hydroksylaza dopaminowa (+ wit. C, Cu)\n   ↓ O₂\nNOREPINEFRYNA (noradrenalina)\n   ↓ N-metylotransferaza (+ SAM)\n   ↓ -CH₃\nEPINEFRYNA (adrenalina)\n```\n\n💡 Mnemonik: "Tydzień Darmowej Dostawy Na Ekstremalnych Emocjach"\n(Tyr → DOPA → Dopamina → Norepinefryna → Epinefryna)\n\n⚠️ Hydroksylaza tyrozynowa = enzym ograniczający szybkość!\nKofaktor: tetrahydrobiopteryna (BH₄) - jak w hydroksylazie Phe!',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-030',
      text: 'Wskaż NIEPRAWDZIWE twierdzenie o katecholaminach:',
      options: [
        { id: 'a', text: 'Epinefryna stanowi około 80% katecholamin rdzenia nadnerczy' },
        { id: 'b', text: 'Norepinefryna jest głównym neuroprzekaźnikiem zakończeń współczulnych' },
        { id: 'c', text: 'Dopamina, norepinefryna i DOPA swobodnie przenikają barierę krew-mózg' },
        { id: 'd', text: 'Katecholaminy są metabolizowane przez MAO i COMT' },
        { id: 'e', text: 'Głównym metabolitem katecholamin w moczu jest kwas wanilinomigdałowy (VMA)' }
      ],
      correctOptionId: 'c',
      explanation: '❌ Katecholaminy NIE przenikają bariery krew-mózg!\n\n🧠 Bariera krew-mózg:\n• DOPA - PRZENIKA (dlatego podajemy L-DOPA w Parkinsonie!)\n• Dopamina - NIE przenika\n• Norepinefryna - NIE przenika\n• Epinefryna - NIE przenika\n\n✅ Pozostałe prawdziwe:\n• Rdzeń nadnerczy: ~80% epinefryna, ~20% norepinefryna\n• Norepinefryna = główny neurotransmiter układu współczulnego\n• Katabolizm: MAO + COMT → VMA (z Epi/NE) lub HVA (z dopaminy)\n\n💡 Znaczenie kliniczne:\n• Choroba Parkinsona: brak dopaminy w mózgu\n• Nie możemy podać dopaminy (nie przejdzie BBB)\n• Podajemy L-DOPA (przechodzi BBB → dekarboksylacja w mózgu → dopamina)',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-031',
      text: 'Histamina:\n\nI. Powstaje przez dekarboksylację histydyny\nII. Jest głównym mediatorem w procesach alergicznych\nIII. Pobudza wydzielanie soku żołądkowego\nIV. Działając obwodowo powoduje zwężenie naczyń i wzrost ciśnienia\nV. W OUN pełni rolę neuroprzekaźnika',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, III, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, IV' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'b',
      explanation: '💊 Histamina - multifunkcyjna amina!\n\n✅ I - Histydyna → (dekarboksylaza) → Histamina + CO₂\n✅ II - Mediator alergii (komórki tuczne, bazofile)\n✅ III - Receptor H₂ w żołądku → ↑ HCl\n❌ IV - OBWODOWO histamina ROZSZERZA naczynia i OBNIŻA ciśnienie!\n  (ale ośrodkowo - wzrost ciśnienia)\n✅ V - Neuroprzekaźnik w OUN (czuwanie, apetyt)\n\n🎯 Efekty histaminy zależą od receptora:\n| Receptor | Lokalizacja | Efekt |\n|----------|-------------|-------|\n| H₁ | Naczynia, oskrzela | Rozszerzenie, skurcz |\n| H₂ | Żołądek | ↑ HCl |\n| H₃ | OUN | Autoregulacja |\n\n💡 Leki: antyhistaminiki (alergia), blokery H₂ (wrzody)',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-032',
      text: 'GABA (kwas γ-aminomasłowy):',
      options: [
        { id: 'a', text: 'Powstaje przez dekarboksylację asparaginianu' },
        { id: 'b', text: 'Jest neuroprzekaźnikiem pobudzającym w OUN' },
        { id: 'c', text: 'Powstaje przez dekarboksylację glutaminianu i jest neuroprzekaźnikiem hamującym' },
        { id: 'd', text: 'Powstaje przez dekarboksylację alaniny' },
        { id: 'e', text: 'Zwiększa pobudliwość neuronów' }
      ],
      correctOptionId: 'c',
      explanation: '🧠 GABA = główny neuroprzekaźnik HAMUJĄCY w OUN!\n\nSynteza:\nGLUTAMINIAN → (dekarboksylaza Glu + PLP) → GABA + CO₂\n\n⚡ Działanie:\n• HAMUJE przekaźnictwo nerwowe\n• Otwiera kanały Cl⁻ → hiperpolaryzacja\n• Rozluźnia mięśnie\n• Zmniejsza pobudliwość\n\n💊 Znaczenie kliniczne:\n• Niedobór GABA → drgawki, lęk\n• Leki nasilające GABA: benzodiazepiny, barbiturany\n• Alkohol też działa przez GABA!\n\n📊 Porównanie Glu vs GABA:\n| Cecha | Glutaminian | GABA |\n|-------|-------------|------|\n| Funkcja | Pobudzający | Hamujący |\n| Efekt | Depolaryzacja | Hiperpolaryzacja |\n| Nadmiar | Ekscytotoksyczność | Sedacja |',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-033',
      text: 'Serotonina (5-hydroksytryptamina):\n\nI. Powstaje z tryptofanu przez hydroksylację i dekarboksylację\nII. Jest prekursorem melatoniny w szyszynce\nIII. Reguluje sen, nastrój i percepcję bólu\nIV. Jest metabolizowana przez COMT do kwasu 5-hydroksyindolooctowego\nV. Jej niedobór jest związany z patogenezą depresji',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, III, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, IV, V' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'b',
      explanation: '🌙 Serotonina = "hormon szczęścia"!\n\n✅ I - Szlak syntezy:\nTryptofan → (hydroksylaza + BH₄) → 5-HTP → (dekarboksylaza) → SEROTONINA\n✅ II - Serotonina → (N-acetylacja) → N-acetyloserotonina → (O-metylacja + SAM) → MELATONINA\n✅ III - Funkcje: nastrój, sen, apetyt, ból, termoregulacja\n❌ IV - Serotonina jest metabolizowana przez MAO (nie COMT!):\nSerotonina → (MAO) → 5-hydroksyindoloaldehyd → 5-HIAA\n✅ V - Depresja → ↓ serotoniny; SSRI zwiększają poziom\n\n⚠️ COMT = katecholaminy (O-metylacja)\nMAO = wszystkie monoaminy (deaminacja oksydacyjna)\n\n💡 5-HIAA w moczu = marker rakowiaka (nowotwór produkujący serotoninę)',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-034',
      text: 'Melatonina:',
      options: [
        { id: 'a', text: 'Jest syntetyzowana z tyrozyny w nadnerczach' },
        { id: 'b', text: 'Jest hormonem szyszynki regulującym rytm dobowy, powstaje z serotoniny' },
        { id: 'c', text: 'Powstaje przez dekarboksylację tryptofanu' },
        { id: 'd', text: 'Jest syntetyzowana głównie w dzień' },
        { id: 'e', text: 'Pobudza wydzielanie kortyzolu' }
      ],
      correctOptionId: 'b',
      explanation: '🌙 Melatonina = "hormon ciemności"!\n\n✅ Synteza w SZYSZYNCE:\nTryptofan → 5-HTP → SEROTONINA → N-acetyloserotonina → MELATONINA\n\n⏰ Rytm dobowy:\n• Synteza ↑ W NOCY (ciemność stymuluje)\n• Synteza ↓ w dzień (światło hamuje)\n• Reguluje rytm snu i czuwania\n\n🧪 Reakcje końcowe:\n1. Serotonina + Acetylo-CoA → N-acetyloserotonina\n2. N-acetyloserotonina + SAM → MELATONINA\n  (N-acetylo-5-metoksyserotonina)\n\n💊 Zastosowania:\n• Jet lag\n• Zaburzenia snu\n• Niewidomi (brak regulacji światłem)\n\n❌ Pozostałe błędne:\n• Z tyrozyny → katecholaminy (nie melatonina)\n• Synteza w NOCY, nie w dzień',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-035',
      text: 'Inhibitory monoaminooksydazy (MAO):',
      options: [
        { id: 'a', text: 'Przyspieszają degradację neuroprzekaźników' },
        { id: 'b', text: 'Są stosowane w leczeniu nadciśnienia' },
        { id: 'c', text: 'Mogą wchodzić w interakcje z tyraminą zawartą w żywności, powodując przełom nadciśnieniowy' },
        { id: 'd', text: 'Hamują syntezę katecholamin' },
        { id: 'e', text: 'Są przeciwwskazane w chorobie Parkinsona' }
      ],
      correctOptionId: 'c',
      explanation: '⚠️ MAOI + tyramina = CHEESE EFFECT!\n\n🧪 Mechanizm:\n• MAO normalnie rozkłada tyraminę w jelitach i wątrobie\n• MAOI blokują MAO → tyramina wchłania się\n• Tyramina uwalnia norepinefrynę z zakończeń nerwowych\n• Nagły wzrost ciśnienia = przełom nadciśnieniowy!\n\n🧀 Żywność bogata w tyraminę:\n• Sery dojrzewające (cheese!)\n• Wędliny\n• Wino czerwone\n• Kiszona kapusta\n\n✅ MAOI są stosowane w:\n• Depresji (↑ serotoniny, norepinefryny)\n• Chorobie Parkinsona (↑ dopaminy) - selegilina\n\n❌ Błędne odpowiedzi:\n• MAOI HAMUJĄ degradację (nie przyspieszają)\n• Raczej PODNOSZĄ ciśnienie (nie leczą nadciśnienia)\n• NIE hamują syntezy (hamują rozkład)',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-036',
      text: 'Putrescyna i spermidyna:',
      options: [
        { id: 'a', text: 'Powstają z lizyny i są toksyczne' },
        { id: 'b', text: 'Powstają z ornityny i są związane z kwasami nukleinowymi, stabilizując ich strukturę' },
        { id: 'c', text: 'Są hormonami steroidowymi' },
        { id: 'd', text: 'Hamują syntezę DNA' },
        { id: 'e', text: 'Są metabolizowane przez COMT' }
      ],
      correctOptionId: 'b',
      explanation: '🧬 Poliaminy = stabilizatory DNA!\n\nSynteza:\nORNITYNA → (dekarboksylaza) → PUTRESCYNA\nPutrescyna + dekarboksylowany SAM → SPERMIDYNA\nSpermidyna + dekarboksylowany SAM → SPERMINA\n\n✅ Funkcje poliamin:\n• Wiążą się z DNA i RNA (ładunek +)\n• Stabilizują strukturę helikalną\n• Niezbędne do proliferacji komórek\n• Chronią DNA plemników w kwaśnym środowisku pochwy\n\n❌ Kadaweryna (z LIZYNY) = toksyczna diamina gnilna!\n(Kadawer = zwłoki → kadaweryna z procesów gnilnych)\n\n💡 Mnemonik:\n• Ornityna → Putrescyna → Spermidyna → Spermina (wzrastająca długość)\n• Lizyna → Kadaweryna (toksyczna)',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-037',
      text: 'Etanolamina powstaje przez dekarboksylację:',
      options: [
        { id: 'a', text: 'Seryny' },
        { id: 'b', text: 'Treoniny' },
        { id: 'c', text: 'Cysteiny' },
        { id: 'd', text: 'Metioniny' },
        { id: 'e', text: 'Glicyny' }
      ],
      correctOptionId: 'a',
      explanation: '🧪 SERYNA → ETANOLAMINA (kolamina)\n\nReakcja:\nSeryna → (dekarboksylaza + PLP) → Etanolamina + CO₂\n\n💡 Znaczenie etanolaminy:\n• Po METYLACJI (3x -CH₃ z SAM) → CHOLINA\n• Cholina jest składnikiem:\n  - Fosfatydylocholiny (lecytyny)\n  - Acetylocholiny (neuroprzekaźnik)\n  - Sfingomieliny\n\n📊 Inne produkty dekarboksylacji:\n| Aminokwas | Amina | Rola |\n|-----------|-------|------|\n| Seryna | Etanolamina | → Cholina → fosfolipidy |\n| Cysteina | Cystamina | Składnik CoA |\n| Asp | β-alanina | Karnozyna, anseryna, CoA |\n| Glu | GABA | Neuroprzekaźnik |\n\n⚠️ Wszystkie dekarboksylazy wymagają PLP (wit. B₆)!',
      topic: 'S7-AMINE'
    },
  {
      id: 'bcv-s7-038',
      text: 'Wskaż PRAWDZIWE twierdzenia o hydroksylacji fenyloalaniny:\n\nI. Hydroksylaza fenyloalaninowa przekształca fenyloalaninę w tyrozynę\nII. Kofaktorem reakcji jest tetrahydrobiopteryna (BH₄)\nIII. Reakcja jest odwracalna, więc tyrozyna może zastąpić fenyloalaninę w diecie\nIV. Defekt tego enzymu prowadzi do fenyloketonurii (PKU)\nV. Reduktaza dihydrobiopterynowa regeneruje kofaktor BH₄',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, IV, V' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'b',
      explanation: '🧬 Hydroksylacja Phe → Tyr:\n\n```\nFenyloalanina + O₂ + BH₄\n        ↓ Hydroksylaza fenyloalaninowa\nTyrozyna + H₂O + BH₂\n        ↓ Reduktaza dihydrobiopterynowa + NADPH\n        BH₄ (regeneracja)\n```\n\n✅ I, II - Klasyczna reakcja hydroksylacji z BH₄\n❌ III - Reakcja jest NIEODWRACALNA!\n  • Dlatego Phe jest NIEZBĘDNY (egzogenny)\n  • Tyr NIE może zastąpić Phe\n✅ IV - PKU = defekt PAH\n✅ V - Regeneracja BH₄ jest kluczowa (defekt → PKU typ II/III)\n\n💡 JEDYNA droga metabolizmu Phe = przez Tyr!\nBlokada → gromadzenie Phe → metabolity alternatywne',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-039',
      text: 'Fenyloketonuria (PKU):',
      options: [
        { id: 'a', text: 'Jest spowodowana nadmiarem tyrozynazy' },
        { id: 'b', text: 'Prowadzi do obniżenia stężenia fenyloalaniny we krwi' },
        { id: 'c', text: 'W klasycznej postaci jest spowodowana niedoborem hydroksylazy fenyloalaninowej' },
        { id: 'd', text: 'Nie wymaga leczenia dietetycznego' },
        { id: 'e', text: 'Charakteryzuje się nadmierną pigmentacją skóry' }
      ],
      correctOptionId: 'c',
      explanation: '🏥 PKU = klasyczna wrodzona wada metabolizmu!\n\n✅ Typy PKU:\n• Typ I (klasyczna): defekt 4-monooksygenazy (PAH)\n• Typ II, III: defekt reduktazy dihydrobiopterynowej\n• Typ IV, V: defekt syntezy BH₄\n\n📊 Biochemia PKU:\n• Phe nie może → Tyr\n• ↑↑↑ Phe we krwi i tkankach\n• Alternatywne metabolity:\n  - Fenylopirogronian (transaminacja)\n  - Fenylomleczan (redukcja)\n  - Fenylooctan (utlenienie)\n  - Fenyloacetyloglutamina (sprzęganie)\n\n🔬 Objawy:\n• Niedorozwój umysłowy\n• Drgawki, padaczka\n• BLADOŚĆ skóry (↓ melaniny, bo ↓ Tyr)\n• Mysi zapach potu/moczu\n\n💊 Leczenie: DIETA uboga w Phe (od urodzenia!)',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-040',
      text: 'Albinizm jest spowodowany:',
      options: [
        { id: 'a', text: 'Niedoborem hydroksylazy fenyloalaninowej' },
        { id: 'b', text: 'Niedoborem tyrozynazy (oksydazy tyrozynowej) w melanocytach' },
        { id: 'c', text: 'Nadmiarem melaniny' },
        { id: 'd', text: 'Niedoborem dehydrogenazy homogentyzynianowej' },
        { id: 'e', text: 'Defektem transportu tryptofanu' }
      ],
      correctOptionId: 'b',
      explanation: '🎨 Albinizm = brak melaniny!\n\n🧬 Szlak melanogenezy:\nTyrozyna → (TYROZYNAZA) → DOPA → Dopachinon → ... → MELANINA\n\n❌ Defekt tyrozynazy = brak melaniny\n\n📊 Typy albinizmu oczno-skórnego:\n• Tyrozynazo-ujemny: całkowity brak barwnika\n• Tyrozynazo-dodatni: częściowa aktywność, trochę pigmentu\n\n🔬 Objawy:\n• Biały/słomkowy kolor włosów\n• Bardzo jasna skóra\n• Czerwone źrenice (widoczne naczynia)\n• Niebieskawe tęczówki\n• Światłowstręt, oczopląs\n• ↑ ryzyko raka skóry (brak ochrony UV!)\n\n💡 Rozróżnienie:\n• PKU = defekt PAH → też jasna skóra (mniej Tyr)\n• Albinizm = defekt tyrozynazy → Tyr OK, ale nie → melanina',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-041',
      text: 'Alkaptonuria charakteryzuje się:\n\nI. Brakiem dioksygenazy homogentyzynianowej\nII. Ciemnieniem moczu po kontakcie z powietrzem\nIII. Ochronozą (ciemnieniem tkanek)\nIV. Ciężkim upośledzeniem umysłowym od urodzenia\nV. Zmianami zwyrodnieniowymi stawów w wieku średnim',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, II, III, V' },
        { id: 'c', text: 'II, III, IV' },
        { id: 'd', text: 'I, II, IV, V' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'b',
      explanation: '⚫ Alkaptonuria = "choroba czarnego moczu"!\n\n🧬 Defekt:\nHomogentyzynian → ✖ (brak 1,2-dioksygenazy) → produkty degradacji Tyr\n\n📊 Konsekwencje:\n• Gromadzenie kwasu homogentyzynowego\n• Wydalanie z moczem → utlenianie na powietrzu → CZERNIENIE\n• Powolne odkładanie w tkankach = OCHRONOZA\n  (szczególnie chrząstki - ciemnieją)\n\n✅ I, II, III, V - charakterystyczne cechy\n❌ IV - NIE MA upośledzenia umysłowego!\n  • Przebieg łagodny przez wiele lat\n  • Dopiero w średnim wieku: bóle stawów, zwyrodnienia\n\n💡 Porównanie z PKU:\n| Cecha | PKU | Alkaptonuria |\n|-------|-----|---------------|\n| OUN | Ciężkie uszkodzenie | Brak |\n| Przebieg | Gwałtowny | Powolny |\n| Wiek objawów | Niemowlęctwo | Wiek średni |',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-042',
      text: 'Hormony tarczycy (T₃ i T₄):',
      options: [
        { id: 'a', text: 'Są syntetyzowane z tryptofanu' },
        { id: 'b', text: 'Nie wymagają jodu do aktywności' },
        { id: 'c', text: 'Powstają z tyrozyny przez jodowanie w tyreoglobulinie' },
        { id: 'd', text: 'Są syntetyzowane w podwzgórzu' },
        { id: 'e', text: 'T₃ ma słabsze działanie biologiczne niż T₄' }
      ],
      correctOptionId: 'c',
      explanation: '🦋 Hormony tarczycy z TYROZYNY!\n\n🧬 Synteza w tarczycy:\n1. Tyreoglobulina zawiera reszty Tyr\n2. Jodowanie Tyr w pozycji 3 i 5:\n   • MIT (monojodotyrozyna)\n   • DIT (dijodotyrozyna)\n3. Sprzęganie:\n   • MIT + DIT = T₃ (trijodotyronina)\n   • DIT + DIT = T₄ (tetrajodotyronina/tyroksyna)\n4. Magazynowanie w koloidzie\n5. Uwalnianie do krwi\n\n✅ Fakty:\n• JOD jest NIEZBĘDNY\n• T₄ to główna forma we krwi\n• T₄ → T₃ w tkankach obwodowych (dejodynaza)\n• T₃ jest AKTYWNIEJSZY niż T₄!\n\n💡 Niedobór jodu → wole (kompensacyjny przerost tarczycy)',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-043',
      text: 'Wskaż PRAWDZIWE twierdzenia o metabolizmie tryptofanu:\n\nI. Z tryptofanu może powstać kwas nikotynowy (niacyna)\nII. Tryptofan jest prekursorem serotoniny\nIII. Tryptofan jest aminokwasem wyłącznie ketogennym\nIV. Szlak kinureninowy prowadzi do syntezy NAD⁺\nV. Wszystkie produkty metabolizmu tryptofanu są wydalane z moczem',
      options: [
        { id: 'a', text: 'I, II, III' },
        { id: 'b', text: 'I, II, IV' },
        { id: 'c', text: 'II, III, V' },
        { id: 'd', text: 'I, IV, V' },
        { id: 'e', text: 'III, IV, V' }
      ],
      correctOptionId: 'b',
      explanation: '🧬 Tryptofan = aminokwas o wielu twarzach!\n\n✅ I - Szlak kinureninowy: Trp → ... → kwas nikotynowy → NAD⁺\n✅ II - Szlak serotoninowy: Trp → 5-HTP → serotonina → melatonina\n❌ III - Tryptofan jest GLUKOKETOGENNY:\n  • Alanina (glukogenny) + acetooctan (ketogenny)\n✅ IV - Kwas nikotynowy = niacyna = prekursor NAD⁺/NADP⁺\n❌ V - Produkty mają różne losy:\n  • NAD⁺ - koenzym\n  • Serotonina - neuroprzekaźnik\n  • Melatonina - hormon\n\n💡 Dwa główne szlaki Trp:\n1. Kinureninowy (95%) → NAD⁺\n2. Serotoninowy (5%) → serotonina/melatonina',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-044',
      text: 'Choroba Hartnupa jest związana z:',
      options: [
        { id: 'a', text: 'Defektem dekarboksylazy aminokwasów aromatycznych' },
        { id: 'b', text: 'Zaburzeniem transportu tryptofanu w jelicie i nerkach' },
        { id: 'c', text: 'Niedoborem hydroksylazy tryptofanowej' },
        { id: 'd', text: 'Nadmiarem serotoniny' },
        { id: 'e', text: 'Defektem syntezy melatoniny' }
      ],
      correctOptionId: 'b',
      explanation: '🚚 Choroba Hartnupa = defekt TRANSPORTU Trp!\n\n🧬 Przyczyna:\n• Mutacja genu SLC6A19 (transporter)\n• Zaburzone wchłanianie Trp w jelicie\n• Zaburzone wchłanianie zwrotne w nerkach\n• ↓ Trp w organizmie → ↓ NAD⁺\n\n🔬 Objawy przypominają PELAGRĘ (niedobór niacyny):\n• Zaczerwienienie skóry (dermatitis)\n• Biegunka (diarrhea)\n• Demencja (upośledzenie umysłowe)\n• "3 x D"\n\n📊 Diagnostyka:\n• Aminoacyduria (zwiększone wydalanie aa)\n• ↑ Pochodne indolu w moczu\n\n💡 Dlaczego pelagra?\n• Trp jest prekursorem niacyny (wit. PP)\n• Mniej Trp → mniej NAD⁺ → objawy jak w niedoborze niacyny\n\n💊 Leczenie: suplementacja niacyny',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-045',
      text: 'Choroba Parkinsona jest związana z:',
      options: [
        { id: 'a', text: 'Nadmiarem dopaminy w mózgu' },
        { id: 'b', text: 'Niedoborem serotoniny' },
        { id: 'c', text: 'Niedoborem dopaminy spowodowanym utratą neuronów dopaminergicznych' },
        { id: 'd', text: 'Nadmiarem norepinefryny' },
        { id: 'e', text: 'Defektem hydroksylazy tryptofanowej' }
      ],
      correctOptionId: 'c',
      explanation: '🧠 Parkinson = NIEDOBÓR DOPAMINY!\n\n🔬 Patofizjologia:\n• Degeneracja neuronów w substancji czarnej\n• ↓↓↓ Dopaminy w jądrach podstawy\n• Zaburzenia kontroli ruchu\n\n📊 Objawy (TRAP):\n• T - Tremor (drżenie spoczynkowe)\n• R - Rigidity (sztywność mięśni)\n• A - Akinesia/bradykinesia (spowolnienie)\n• P - Postural instability (niestabilność)\n\n💊 Leczenie:\n• L-DOPA (lewodopa) - prekursor dopaminy\n  → Przechodzi przez BBB → dekarboksylacja → dopamina\n• Inhibitory MAO-B (selegilina) - ↓ rozkładu dopaminy\n• Agoniści receptorów dopaminowych\n\n⚠️ Dlaczego nie podajemy dopaminy?\nDopamina NIE przechodzi przez barierę krew-mózg!\nL-DOPA przechodzi!',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-046',
      text: 'α-Metyldopa jest stosowana w leczeniu nadciśnienia, ponieważ:',
      options: [
        { id: 'a', text: 'Aktywuje hydroksylazę tyrozynową' },
        { id: 'b', text: 'Jest kompetycyjnym inhibitorem dekarboksylacji DOPA' },
        { id: 'c', text: 'Zwiększa syntezę norepinefryny' },
        { id: 'd', text: 'Blokuje receptory adrenergiczne' },
        { id: 'e', text: 'Aktywuje MAO' }
      ],
      correctOptionId: 'b',
      explanation: '💊 α-Metyldopa = fałszywy substrat!\n\n🧬 Mechanizm:\n1. α-Metyldopa jest podobna strukturalnie do L-DOPA\n2. Konkuruje o dekarboksylazę\n3. Jest przekształcana w α-metylodopaminę\n4. Dalej w α-metylonorepinefrynę\n5. Ten "fałszywy transmiter" jest SŁABSZY\n6. Mniejsza aktywacja receptorów → ↓ ciśnienia\n\n📊 Schemat:\n```\nα-Metyldopa\n    ↓ dekarboksylaza\nα-Metylodopamina\n    ↓ β-hydroksylaza\nα-Metylonorepinefryna (słaby agonista α₂)\n```\n\n🏥 Zastosowanie:\n• Nadciśnienie w ciąży (bezpieczny!)\n• Nadciśnienie oporne\n\n💡 To przykład "antimetabolitu" - związek podobny do naturalnego, ale z osłabioną funkcją',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-047',
      text: 'Kwas wanilinomigdałowy (VMA) w moczu:',
      options: [
        { id: 'a', text: 'Jest głównym metabolitem serotoniny' },
        { id: 'b', text: 'Jest głównym metabolitem epinefryny i norepinefryny' },
        { id: 'c', text: 'Powstaje przez działanie wyłącznie MAO' },
        { id: 'd', text: 'Jest obniżony w guzie chromochłonnym (pheochromocytoma)' },
        { id: 'e', text: 'Jest metabolitem dopaminy' }
      ],
      correctOptionId: 'b',
      explanation: '🧪 VMA = marker katecholamin!\n\n📊 Metabolizm katecholamin:\n```\nEpinefryna/Norepinefryna\n    ↓ MAO + COMT\nKwas wanilinomigdałowy (VMA)\n    ↓\nWydalanie z moczem\n\nDopamina\n    ↓ MAO + COMT\nKwas homowanilinowy (HVA)\n```\n\n🏥 Znaczenie kliniczne VMA:\n• ↑↑ VMA = guz chromochłonny (pheochromocytoma)\n  → Nowotwór rdzenia nadnerczy\n  → Produkuje nadmiar katecholamin\n  → Napadowe nadciśnienie, kołatanie serca\n\n⚠️ VMA wymaga DWÓCH enzymów:\n• MAO (monoaminooksydaza) - deaminacja\n• COMT (katecholo-O-metylotransferaza) - metylacja\n\n💡 Rozróżnienie:\n• VMA = Epi + NE\n• HVA = Dopamina\n• 5-HIAA = Serotonina',
      topic: 'S7-AROM'
    },
  {
      id: 'bcv-s7-048',
      text: 'Wskaż PRAWDZIWE twierdzenia o bilansie azotowym:\n\nI. Zerowy bilans azotowy występuje u zdrowego, normalnie odżywionego dorosłego\nII. Dodatni bilans azotowy występuje u dzieci w okresie wzrostu\nIII. Ujemny bilans azotowy występuje w chorobach nowotworowych\nIV. Bilans azotowy to różnica między azotem spożytym a wydalanym\nV. Dodatni bilans azotowy występuje przy diecie bezbiałkowej',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, IV' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'a',
      explanation: '⚖️ Bilans azotowy = spożyty N - wydalony N\n\n📊 Typy bilansu:\n\n🟰 ZEROWY (N in = N out):\n• Zdrowy dorosły\n• Stan równowagi\n\n➕ DODATNI (N in > N out):\n• Dzieci (wzrost)\n• Ciąża, laktacja\n• Rekonwalescencja\n• Nadmiar androgenów\n• Budowanie masy mięśniowej\n\n➖ UJEMNY (N in < N out):\n• Głodzenie\n• Nowotwory\n• Choroby wyniszczające\n• Po operacjach\n• Starzenie się\n• Dieta bezbiałkowa!\n\n✅ I, II, III, IV - wszystkie prawdziwe\n❌ V - Dieta bezbiałkowa = UJEMNY bilans (organizm traci N)!\n\n💡 "Rosnące dzieci i ciężarne budują białka = dodatni bilans"',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-049',
      text: 'Które aminokwasy są wyłącznie ketogenne?',
      options: [
        { id: 'a', text: 'Alanina i glicyna' },
        { id: 'b', text: 'Leucyna i lizyna' },
        { id: 'c', text: 'Fenyloalanina i tyrozyna' },
        { id: 'd', text: 'Metionina i cysteina' },
        { id: 'e', text: 'Asparaginian i glutaminian' }
      ],
      correctOptionId: 'b',
      explanation: '🔥 Aminokwasy WYŁĄCZNIE ketogenne = Leucyna i Lizyna!\n\n📊 Klasyfikacja aminokwasów:\n\n🟢 GLUKOGENNE (→ pirogronian, α-KG, sukcynylo-CoA, fumaran, OAA):\nAla, Arg, Asn, Asp, Cys, Glu, Gln, Gly, His*, Met*, Pro, Ser, Val*\n\n🟡 GLUKOKETOGENNE (→ glukoza I ciała ketonowe):\nIle*, Phe*, Trp*, Tyr\n\n🔴 KETOGENNE (→ acetylo-CoA lub acetoacetylo-CoA):\nLEUCYNA i LIZYNA\n\n💡 Mnemonik: "Leucyna i Lizyna = Tylko Ketogenne"\n(Obie zaczynają się na L, obie ketogenne, obie niezbędne*)\n\n⚠️ PUŁAPKA:\n• Fenyloalanina i tyrozyna są GLUKOketogenne (nie tylko keto!)\n• Mogą dać zarówno fumaran (gluko) jak acetoacetat (keto)',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-050',
      text: 'Minimum białkowe:',
      options: [
        { id: 'a', text: 'Wynosi około 0.1 g białka/kg masy ciała/dobę' },
        { id: 'b', text: 'Maleje podczas głodzenia' },
        { id: 'c', text: 'Wynosi około 1 g białka/kg masy ciała/dobę przy wystarczającej podaży kalorii' },
        { id: 'd', text: 'Nie zależy od podaży węglowodanów i tłuszczów' },
        { id: 'e', text: 'Jest jednakowe dla wszystkich białek pokarmowych' }
      ],
      correctOptionId: 'c',
      explanation: '🍖 Minimum białkowe = minimalna ilość białka do przeżycia!\n\n📊 Wartości:\n• ~1 g białka / kg masy ciała / dobę\n• Dla 70 kg człowieka = ~70 g białka/dobę\n\n⚠️ WARUNKI:\n• Dostateczna podaż KALORII (węglowodany + tłuszcze)\n• W głodzeniu minimum WZRASTA (białka jako źródło energii!)\n\n🥩 Jakość białka ma znaczenie:\n• Białka doborowe (jaja, mięso) - wszystkie aa niezbędne\n• Białka częściowo niepełnowartościowe (rośliny strączkowe)\n• Białka niepełnowartościowe (żelatyna - brak Trp)\n\n💡 Dlaczego wzrasta w głodzeniu?\n• Brak węglowodanów → organizm używa białek jako źródła energii\n• Glukoneogeneza z aminokwasów glukogennych\n• Większe straty N',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-051',
      text: 'Wskaż NIEPRAWDZIWE twierdzenie o aminokwasach egzogennych (niezbędnych):',
      options: [
        { id: 'a', text: 'Muszą być dostarczane z pożywieniem' },
        { id: 'b', text: 'Organizm nie potrafi ich syntetyzować' },
        { id: 'c', text: 'Należą do nich m.in. fenyloalanina, tryptofan, lizyna' },
        { id: 'd', text: 'Histydyna jest niezbędna tylko dla dzieci' },
        { id: 'e', text: 'Tyrozyna jest aminokwasem niezbędnym' }
      ],
      correctOptionId: 'e',
      explanation: '❌ Tyrozyna NIE jest niezbędna!\n\n🧬 Tyrozyna jest WARUNKOWO niezbędna:\n• Może być syntetyzowana z FENYLOALANINY\n• Tylko gdy brak Phe → Tyr staje się niezbędna\n\n📋 Lista 8(9) aminokwasów NIEZBĘDNYCH:\n```\nPhe - Fenyloalanina\nTrp - Tryptofan\nMet - Metionina\nLys - Lizyna\nThr - Treonina\nVal - Walina\nLeu - Leucyna\nIle - Izoleucyna\n(His - Histydyna - niezbędna u dzieci)\n```\n\n💡 Mnemonik: "PheTriMet ThrVL Ile Lys His(dzieci)"\nlub "Fenylo-Trypto-Met-Lys-Treo-VaLeu-Ile"\n\n⚠️ WARUNKOWO niezbędne:\n• Tyrozyna (z Phe)\n• Cysteina (z Met przez transsulfurację)',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-052',
      text: 'S-adenozylometionina (SAM):\n\nI. Jest głównym donorem grup metylowych w organizmie\nII. Powstaje z metioniny i ATP\nIII. Po oddaniu grupy metylowej powstaje S-adenozylohomocysteina (SAH)\nIV. Uczestniczy w syntezie adrenaliny z noradrenaliny\nV. Jest koenzymem dehydrogenazy glutaminianowej',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, IV' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'a',
      explanation: '🎁 SAM = "aktywna metionina" = donor -CH₃!\n\n🧬 Synteza SAM:\nMetionina + ATP → SAM + Pi + PPi\n(adenozylotransferaza metioninowa)\n\n📊 Reakcje metylacji z SAM:\n• Norepinefryna → EPINEFRYNA\n• Guanidynooctan → KREATYNA\n• Fosfatydyletanolamina → FOSFATYDYLOCHOLINA\n• DNA, RNA (metylacja regulatorowa)\n• Metylacja histonów\n\n🔄 Los SAM:\nSAM → (oddaje -CH₃) → SAH → Homocysteina + Adenozyna\n\n✅ I, II, III, IV - wszystkie prawdziwe\n❌ V - GDH używa NAD⁺/NADP⁺, NIE SAM!\n\n💡 "SAM to UniMeCH₃l - uniwersalny dostawca grup metylowych"',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-053',
      text: 'Homocysteina:',
      options: [
        { id: 'a', text: 'Jest aminokwasem proteinogennym (wbudowywanym do białek)' },
        { id: 'b', text: 'Może być remetylowana do metioniny przy udziale witaminy B₁₂' },
        { id: 'c', text: 'Jest bezpośrednim prekursorem SAM' },
        { id: 'd', text: 'Niskie stężenie we krwi zwiększa ryzyko chorób sercowo-naczyniowych' },
        { id: 'e', text: 'Powstaje przez dekarboksylację metioniny' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 Homocysteina = krzyżówka metaboliczna!\n\n📊 Trzy drogi przemiany Hcy:\n\n1️⃣ REMETYLACJA do Met (gdy potrzeba Met):\nHcy + N⁵-metylo-THF → Met + THF\n(syntaza metioninowa + wit. B₁₂)\n\n2️⃣ TRANSSULFURACJA do Cys (gdy potrzeba Cys):\nHcy + Ser → Cystationina → Cys + α-ketomaślan\n(syntaza cystationinowa + wit. B₆)\n\n3️⃣ DEGRADACJA (gdy nadmiar obu):\nHcy → α-ketomaślan + NH₃ + H₂S\n\n⚠️ HIPERHOMOCYSTEINEMIA:\n• WYSOKIE (nie niskie!) Hcy = ryzyko CVD!\n• Uszkadza śródbłonek, sprzyja zakrzepom\n• Leczenie: kwas foliowy + B₁₂ + B₆\n\n❌ Hcy NIE jest:\n• Proteinogenna (nie wbudowywana do białek)\n• Bezpośrednim prekursorem SAM (najpierw → Met → SAM)',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-054',
      text: 'Transsulfuracja:',
      options: [
        { id: 'a', text: 'Jest procesem przeniesienia siarki z cysteiny na metioninę' },
        { id: 'b', text: 'Prowadzi do powstania cysteiny z homocysteiny i seryny' },
        { id: 'c', text: 'Nie wymaga żadnych koenzymów' },
        { id: 'd', text: 'Zachodzi tylko w mięśniach' },
        { id: 'e', text: 'Jest procesem odwracalnym' }
      ],
      correctOptionId: 'b',
      explanation: '🔀 Transsulfuracja = przeniesienie siarki z Met/Hcy → Cys!\n\n🧬 Szlak:\n```\nHOMOCYSTEINA + SERYNA\n        ↓ Syntaza cystationinowa (+ PLP)\nCYSTATIONINA\n        ↓ Cystationaza (γ-liaza) (+ PLP)\nCYSTEINA + α-ketomaślan + NH₃\n```\n\n💡 Kierunek:\nMet → Hcy → Cystationina → Cys\n(S idzie z Met do Cys, szkielet C z Ser)\n\n⚠️ Wymagane kofaktory:\n• Wit. B₆ (PLP) dla obu enzymów!\n\n📍 Lokalizacja: głównie WĄTROBA\n\n🏥 Homocystynuria:\n• Defekt syntazy cystationinowej\n• ↑↑ Hcy i Met we krwi\n• ↓ Cys\n• Część pacjentów odpowiada na wit. B₆',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-055',
      text: 'Obrót białek (turnover) w organizmie dorosłego człowieka wynosi około:',
      options: [
        { id: 'a', text: '30-40 g/dobę' },
        { id: 'b', text: '300-400 g/dobę' },
        { id: 'c', text: '1-2 kg/dobę' },
        { id: 'd', text: '50-60 g/tydzień' },
        { id: 'e', text: '3-4 g/dobę' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 Turnover białek = synteza + degradacja!\n\n📊 Wielkości:\n• Obrót: ~300-400 g białka/dobę\n• Spożycie w diecie: ~70-100 g/dobę\n• Skąd reszta? RECYKLING aminokwasów!\n\n⏰ Okresy półtrwania (t₁/₂) białek:\n| Typ białka | t₁/₂ |\n|------------|------|\n| Regulatorowe | Minuty-godziny |\n| Wewnątrzkomórkowe | Dni-tygodnie |\n| Kolagen | Miesiące-lata |\n\n💡 "Białka są w ciągłym ruchu - jedne powstają, inne są rozkładane"\n\n🧬 Systemy degradacji:\n1. Ubikwityna-proteasom (ATP-zależny, selektywny)\n2. Lizosomy (ATP-niezależny, nieselektywny)',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-056',
      text: 'Wskaż PRAWDZIWE twierdzenia o cyklu alaninowo-glukozowym:\n\nI. Transportuje azot z mięśni do wątroby\nII. Alanina powstaje w mięśniach przez transaminację pirogronianu\nIII. W wątrobie alanina jest przekształcana w glukozę\nIV. Glukoza wraca do mięśni gdzie może być utleniona\nV. Jest aktywny głównie w stanie sytości',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, V' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'a',
      explanation: '🔄 Cykl alaninowo-glukozowy = transport N z mięśni!\n\n```\n     MIĘSIEŃ                    WĄTROBA\n     ========                   ========\n     Aminokwasy                 \n         ↓ proteoliza\n     Aminokwasy → αKG → Glu\n         ↓               ↓\n     Pirogronian ←------ NH₃ → Mocznik\n         ↓ ALT+PLP\n     ALANINA ──────────→ ALANINA\n                              ↓ ALT\n     GLUKOZA ←───────── Pirogronian\n         ↑                    ↓\n     Glikoliza           Glukoneogeneza\n```\n\n✅ I, II, III, IV - wszystkie prawdziwe\n❌ V - Aktywny głównie na CZCZO/głodzeniu!\n  • Proteoliza mięśniowa\n  • Glukoneogeneza w wątrobie\n\n💡 "Alanina to taksówka dla azotu z mięśni do wątroby"',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-057',
      text: 'Choroba syropu klonowego jest spowodowana defektem:',
      options: [
        { id: 'a', text: 'Aminotransferazy aminokwasów rozgałęzionych' },
        { id: 'b', text: 'Dekarboksylazy α-ketokwasów rozgałęzionych' },
        { id: 'c', text: 'Dehydrogenazy glutaminianowej' },
        { id: 'd', text: 'Syntetazy karbamoilofosforanowej I' },
        { id: 'e', text: 'Hydroksylazy fenyloalaninowej' }
      ],
      correctOptionId: 'b',
      explanation: '🍁 Choroba syropu klonowego (MSUD)!\n\n🧬 Defekt:\nDekarboksylaza α-ketokwasów rozgałęzionych\n(BCKDH - Branched-Chain α-Ketoacid Dehydrogenase)\n\n📊 Aminokwasy rozgałęzione (BCAA):\n• Walina\n• Leucyna  \n• Izoleucyna\n\n🔬 Biochemia:\nBCAA → (transaminacja) → α-ketokwasy\n     → ✖ (BCKDH blokada) → gromadzenie!\n\n📋 Objawy:\n• Zapach moczu/potu jak syrop klonowy\n• ↑↑ BCAA i ich α-ketokwasów w osoczu i moczu\n• Letarg, wymioty, drgawki\n• Uszkodzenie mózgu\n• Śmierć w 1. roku życia (nieleczona)\n\n💊 Leczenie: dieta uboga w BCAA\n\n🔬 Diagnostyka: test z 2,4-dinitrofenylohydrazyną (wykrywa α-ketokwasy)',
      topic: 'S7-AA'
    },
  {
      id: 'bcv-s7-058',
      text: 'Glicyna uczestniczy w syntezie:\n\nI. Pierścienia purynowego (cała cząsteczka wbudowana)\nII. Porfiryn (prekursor hemu)\nIII. Kreatyny\nIV. Glutationu\nV. Mocznika (bezpośrednio wbudowana)',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, V' },
        { id: 'e', text: 'wszystkie prawdziwe' }
      ],
      correctOptionId: 'a',
      explanation: '🧬 Glicyna = wielofunkcyjny aminokwas!\n\n✅ I - PURYNY: Cała Gly wbudowana (C4, C5, N7)\n✅ II - HEM: Gly + Sukcynylo-CoA → δ-aminolewulinian (ALA)\n✅ III - KREATYNA: Gly + Arg → guanidynooctan → (+SAM) → kreatyna\n✅ IV - GLUTATION: γ-Glu-Cys-Gly (tripeptyd antyoksydacyjny)\n❌ V - MOCZNIK: NIE zawiera Gly bezpośrednio!\n  • Azoty mocznika: z NH₃ + Asp\n  • C i O: z CO₂\n\n💡 Inne funkcje Gly:\n• Kwasy żółciowe (glikocholowe)\n• Detoksykacja (sprzęganie z kw. benzoesowym → kw. hipurowy)\n• Kolagen (co 3. aa!)\n• Neuroprzekaźnik hamujący',
      topic: 'S7-AA'
    }
];

// =============================================================================
// SEMINARIUM 8 - METABOLIZM NUKLEOTYDÓW (62 pytań)
// =============================================================================

export const BIOCHEM_VALKYRIA_SEM8: Omit<Question, 'subject'>[] = [
  {
      id: 'bcv-s8-001',
      text: 'Który związek jest bezpośrednim prekursorem w syntezie pierścienia purynowego de novo?',
      options: [
        { id: 'a', text: 'Rybozo-5-fosforan' },
        { id: 'b', text: '5-fosforybozylo-1-pirofosforan (PRPP)' },
        { id: 'c', text: 'Adenina' },
        { id: 'd', text: 'Orotan' },
        { id: 'e', text: 'Karbamoilofosforan' }
      ],
      correctOptionId: 'b',
      explanation: '🎯 PRPP (5-fosforybozylo-1-pirofosforan) to "aktywowana ryboza" - punkt startowy syntezy puryn de novo! Powstaje z rybozo-5-fosforanu + ATP. Mnemonik: "PRPP = Puryny Ruszają Pod Prąd" - od PRPP zaczyna się budowa pierścienia purynowego NA rybozie. ⚠️ Pułapka: Orotan i karbamoilofosforan to pirymidyny!',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-002',
      text: 'Który aminokwas dostarcza atomów C4, C5 oraz N7 do pierścienia purynowego?',
      options: [
        { id: 'a', text: 'Glutamina' },
        { id: 'b', text: 'Asparaginian' },
        { id: 'c', text: 'Glicyna' },
        { id: 'd', text: 'Seryna' },
        { id: 'e', text: 'Alanina' }
      ],
      correctOptionId: 'c',
      explanation: '🧬 GLICYNA wchodzi CAŁA do pierścienia purynowego! Daje C4, C5 i N7. Mnemonik: "GAG = Glicyna dAje Grupę (całą!)" lub "Gly 4-5-7". To jedyny aminokwas, który wchodzi w całości! ⚠️ Pułapka: Glutamina daje tylko azoty (N3, N9), asparaginian daje N1.',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-003',
      text: 'Wskaż prawidłowe twierdzenia dotyczące syntezy nukleotydów purynowych de novo:\n\nI. Pierścień purynowy jest syntetyzowany na reszcie rybozo-5-fosforanu\nII. Atom N1 pochodzi z asparaginianu\nIII. Atomy C2 i C8 pochodzą z N10-formylo-tetrahydrofolianu\nIV. Pierwszym nukleotydem powstającym de novo jest AMP\nV. Glutamina dostarcza atomów N3 i N9',
      options: [
        { id: 'a', text: 'I, II, III, V' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, IV' },
        { id: 'e', text: 'I, II, III, IV, V' }
      ],
      correctOptionId: 'a',
      explanation: '✅ Prawdziwe: I, II, III, V\n❌ Fałsz: IV - pierwszym nukleotydem jest IMP (inozynomonofosforan), nie AMP!\n\n🎯 Dawcy atomów pierścienia purynowego:\n• N1 = Asp (asparaginian)\n• C2, C8 = THF (formylowy)\n• N3, N9 = Gln (glutamina - grupy amidowe)\n• C4, C5, N7 = Gly (glicyna - CAŁA!)\n• C6 = CO₂\n\nMnemonik na kolejność: "ASp-1, THF-2,8, Gln-3,9, Gly-4,5,7, CO2-6"',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-004',
      text: 'Który enzym jest głównym punktem regulacji syntezy puryn de novo i jest hamowany allosterycznie przez IMP, AMP i GMP?',
      options: [
        { id: 'a', text: 'Syntetaza PRPP' },
        { id: 'b', text: 'Amidotransferaza glutamylo-PRPP' },
        { id: 'c', text: 'Dehydrogenaza IMP' },
        { id: 'd', text: 'Syntetaza adenylobursztynianowa' },
        { id: 'e', text: 'Fosforybozylotransferaza adeninowa' }
      ],
      correctOptionId: 'b',
      explanation: '🔥 Amidotransferaza glutamylo-PRPP to KLUCZOWY enzym regulatorowy! Katalizuje zamianę PRPP → 5-fosforybozyloamina (pierwszy committed step). Jest hamowana przez produkty końcowe: IMP, AMP, GMP. \n\n⚠️ Syntetaza PRPP też jest regulowana, ale to wcześniejszy etap (robi PRPP z rybozo-5-P). Mnemonik: "Amid-Trans = AMI DAje TRANSformację" - przekształca grupę amidową z glutaminy.',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-005',
      text: 'Konwersja IMP do AMP wymaga obecności:',
      options: [
        { id: 'a', text: 'ATP i glutaminy' },
        { id: 'b', text: 'GTP i asparaginianu' },
        { id: 'c', text: 'ATP i asparaginianu' },
        { id: 'd', text: 'GTP i glutaminy' },
        { id: 'e', text: 'UTP i asparaginianu' }
      ],
      correctOptionId: 'b',
      explanation: '🎯 IMP → AMP wymaga GTP (energia) + Asp (źródło azotu)!\n\nTo jest CROSS-REGULACJA:\n• Do AMP trzeba GTP ✅\n• Do GMP trzeba ATP ✅\n\nMnemonik: "Przeciwieństwa się przyciągają" - adenina potrzebuje guaniny i odwrotnie! Dzięki temu komórka utrzymuje równowagę między A i G.\n\n⚠️ Pułapka: Glutamina dostarcza N do syntezy GMP, nie AMP!',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-006',
      text: 'Konwersja IMP do GMP wymaga obecności:',
      options: [
        { id: 'a', text: 'GTP i glutaminy' },
        { id: 'b', text: 'ATP i asparaginianu' },
        { id: 'c', text: 'ATP i glutaminy' },
        { id: 'd', text: 'GTP i asparaginianu' },
        { id: 'e', text: 'NAD+ i glutaminy' }
      ],
      correctOptionId: 'c',
      explanation: '🧬 IMP → GMP wymaga ATP (energia) + Gln (źródło azotu)!\n\nSzlak: IMP → XMP (ksantozynomonofosforan) → GMP\n• Pierwszy krok: dehydrogenaza IMP (NAD+ jako kofaktor)\n• Drugi krok: syntetaza GMP (ATP + glutamina)\n\nCROSS-REGULACJA działa w obie strony:\n• Masz dużo GTP? → Możesz robić AMP\n• Masz dużo ATP? → Możesz robić GMP\n\n💡 To piękny przykład homeostazy metabolicznej!',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-007',
      text: 'Ile cząsteczek ATP (lub równoważników wysokoenergetycznych) zużywa się na syntezę jednej cząsteczki GMP de novo z prostych prekursorów?',
      options: [
        { id: 'a', text: '4 ATP' },
        { id: 'b', text: '5 ATP' },
        { id: 'c', text: '6 ATP' },
        { id: 'd', text: '7 ATP' },
        { id: 'e', text: '8 ATP' }
      ],
      correctOptionId: 'c',
      explanation: '💰 Synteza GMP de novo = 6 ATP!\n\nRozbijka kosztów:\n• PRPP → 5-fosforybozyloamina: 1 ATP\n• Synteza IMP: 4 ATP (kilka etapów fosforylacji)\n• IMP → GMP: 1 ATP (ATP → AMP + PPi = 2 wiązania!)\n\nRazem = 6 ATP\n\n⚠️ Pułapka egzaminacyjna: Synteza AMP kosztuje 5 ATP (IMP → AMP używa GTP, nie ATP, więc liczymy osobno).\n\nMnemonik: "GMP = 6 = Guanina Ma Potrzeby (większe)"',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-008',
      text: 'Wskaż prawidłowe twierdzenia dotyczące PRPP:\n\nI. Jest syntetyzowany przez syntetazę PRPP z rybozo-5-fosforanu i ATP\nII. Jest prekursorem tylko nukleotydów purynowych\nIII. Syntetaza PRPP jest hamowana przez IMP, AMP, GMP, ADP i GDP\nIV. PRPP aktywuje amidotransferazę glutamylo-PRPP\nV. PRPP uczestniczy w biosyntezie histydyny i tryptofanu',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, III, IV, V' },
        { id: 'c', text: 'I, II, IV, V' },
        { id: 'd', text: 'II, III, IV, V' },
        { id: 'e', text: 'I, III, IV' }
      ],
      correctOptionId: 'b',
      explanation: '✅ Prawdziwe: I, III, IV, V\n❌ Fałsz: II - PRPP jest prekursorem ZARÓWNO puryn JAK I pirymidyn!\n\n🎯 PRPP to "uniwersalna aktywowana ryboza":\n• Puryny ✅\n• Pirymidyny ✅\n• Histydyna ✅\n• Tryptofan → NAD/NADP ✅\n\nMnemonik: "PRPP = Prekursor Różnych Produktów Ważnych"\n\n⚠️ Częsta pułapka: studenci myślą, że PRPP = tylko puryny!',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-009',
      text: 'Gdzie w komórce zachodzi synteza pierścienia purynowego de novo?',
      options: [
        { id: 'a', text: 'W mitochondriach' },
        { id: 'b', text: 'W cytoplazmie' },
        { id: 'c', text: 'W jądrze komórkowym' },
        { id: 'd', text: 'W retikulum endoplazmatycznym' },
        { id: 'e', text: 'W lizosomach' }
      ],
      correctOptionId: 'b',
      explanation: '📍 Synteza puryn de novo = CYTOPLAZMA!\n\nWszystkie enzymy szlaku purynowego de novo są zlokalizowane w cytozolu. Wątroba jest głównym miejscem syntezy puryn dla całego organizmu.\n\n⚠️ Porównanie lokalizacji:\n• Puryny de novo → cytoplazma\n• Pirymidyny de novo → cytoplazma (ale dehydrogenaza dihydroorotanowa = mitochondrium!)\n• Cykl mocznikowy → mitochondrium + cytoplazma',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-010',
      text: 'Które z poniższych twierdzeń o syntezie nukleotydów purynowych jest FAŁSZYWE?',
      options: [
        { id: 'a', text: 'Pierścień purynowy jest budowany na reszcie rybozy' },
        { id: 'b', text: 'Pierwszym nukleotydem powstającym de novo jest IMP' },
        { id: 'c', text: 'Glutamina jest dawcą atomu N1 pierścienia purynowego' },
        { id: 'd', text: 'N10-formylo-THF dostarcza atomów C2 i C8' },
        { id: 'e', text: 'Glicyna wchodzi w całości do pierścienia purynowego' }
      ],
      correctOptionId: 'c',
      explanation: '❌ FAŁSZ: Glutamina daje N3 i N9, NIE N1!\n\n🎯 Atom N1 pochodzi z ASPARAGINIANU!\n\nPełna mapa dawców:\n• N1 = Asp\n• C2, C8 = N10-formylo-THF\n• N3, N9 = Gln\n• C4, C5, N7 = Gly (CAŁA!)\n• C6 = CO₂\n\nMnemonik: "A-1" = Asparaginian daje N-jeden\n\n⚠️ To klasyczna pułapka egzaminacyjna - glutamina daje AMIDOWE azoty (3,9), asparaginian daje AMINOWY azot (1).',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-011',
      text: 'AMP hamuje aktywność:',
      options: [
        { id: 'a', text: 'Dehydrogenazy IMP' },
        { id: 'b', text: 'Syntetazy adenylobursztynianowej' },
        { id: 'c', text: 'Syntetazy GMP' },
        { id: 'd', text: 'Reduktazy rybonukleotydowej' },
        { id: 'e', text: 'Oksydazy ksantynowej' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 AMP hamuje SWOJĄ własną syntezę!\n\nSyntetaza adenylobursztynianowa katalizuje: IMP + Asp + GTP → adenylobursztynian\n\nTo klasyczne sprzężenie zwrotne:\n• AMP hamuje szlak IMP → AMP ✅\n• GMP hamuje szlak IMP → GMP ✅\n\n⚠️ Dehydrogenaza IMP jest hamowana przez GMP (bo prowadzi do GMP).\n\nMnemonik: "Każdy produkt hamuje swoją drogę"',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-012',
      text: 'GMP hamuje aktywność:',
      options: [
        { id: 'a', text: 'Syntetazy adenylobursztynianowej' },
        { id: 'b', text: 'Liazy adenylobursztynianowej' },
        { id: 'c', text: 'Dehydrogenazy inozynomonofosforanowej' },
        { id: 'd', text: 'Fosforybozylotransferazy adeninowej' },
        { id: 'e', text: 'Kinazy adenylanowej' }
      ],
      correctOptionId: 'c',
      explanation: '🔄 GMP hamuje SWOJĄ własną syntezę!\n\nDehydrogenaza IMP katalizuje: IMP + NAD+ + H2O → XMP + NADH\n(pierwszy krok szlaku IMP → GMP)\n\nRegulacja allosteryczna:\n• GMP ⛔ → dehydrogenaza IMP (blokuje swoją syntezę)\n• AMP ⛔ → syntetaza adenylobursztynianowa (blokuje swoją syntezę)\n\n💡 Piękna symetria regulacji!',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-013',
      text: 'W syntezie nukleotydów pirymidynowych de novo, w przeciwieństwie do puryn:',
      options: [
        { id: 'a', text: 'Pierścień jest budowany na reszcie rybozy' },
        { id: 'b', text: 'Najpierw powstaje pierścień, a potem jest przyłączany do PRPP' },
        { id: 'c', text: 'Glutamina nie uczestniczy w syntezie' },
        { id: 'd', text: 'Pierwszym produktem jest AMP' },
        { id: 'e', text: 'Wszystkie reakcje zachodzą w mitochondriach' }
      ],
      correctOptionId: 'b',
      explanation: '🎯 KLUCZOWA RÓŻNICA!\n\n📊 Puryny: PRPP NAJPIERW → budowa pierścienia NA rybozie\n📊 Pirymidyny: PIERŚCIEŃ NAJPIERW → potem dodanie PRPP\n\nMnemoniki:\n• "Puryny = PRPP Pierwsze"\n• "Pirymidyny = Pierścień Pierwszy"\n\nKolejność pirymidyn:\n1. Karbamoilofosforan + Asp → pierścień (orotan)\n2. Orotan + PRPP → OMP\n3. OMP → UMP\n\n⚠️ To BARDZO częste pytanie egzaminacyjne!',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-014',
      text: 'Syntetaza karbamoilofosforanowa II (CPS II) uczestnicząca w syntezie pirymidyn:',
      options: [
        { id: 'a', text: 'Jest zlokalizowana w mitochondriach' },
        { id: 'b', text: 'Używa amoniaku jako źródła azotu' },
        { id: 'c', text: 'Jest hamowana przez UTP i aktywowana przez PRPP' },
        { id: 'd', text: 'Uczestniczy w cyklu mocznikowym' },
        { id: 'e', text: 'Jest aktywowana przez karbamoilofosforan' }
      ],
      correctOptionId: 'c',
      explanation: '🧬 CPS II - kluczowe cechy:\n✅ Lokalizacja: CYTOPLAZMA\n✅ Źródło azotu: GLUTAMINA (nie amoniak!)\n✅ Regulacja: UTP hamuje, PRPP aktywuje\n✅ Funkcja: synteza PIRYMIDYN\n\n⚠️ PUŁAPKA - CPS I vs CPS II:\n• CPS I = mitochondria, NH3, cykl mocznikowy\n• CPS II = cytoplazma, Gln, pirymidyny\n\nMnemonik: "CPS Jeden = mOcznik (mitochondrium), CPS Dwa = pYrymidyny (cYtoplazma)"',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-015',
      text: 'Wskaż prawidłowe twierdzenia dotyczące syntezy pirymidyn de novo:\n\nI. Karbamoilofosforan powstaje z glutaminy, CO2 i ATP\nII. Asparaginian dostarcza atomów C4, C5, C6 i N1 do pierścienia\nIII. Orotan jest pierwszą zasadą pirymidynową w tym szlaku\nIV. PRPP jest przyłączany do gotowego pierścienia pirymidynowego\nV. UMP jest bezpośrednim prekursorem CTP',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'I, III, IV, V' },
        { id: 'd', text: 'II, III, IV, V' },
        { id: 'e', text: 'I, II, III, IV, V' }
      ],
      correctOptionId: 'a',
      explanation: '✅ Prawdziwe: I, II, III, IV\n❌ Fałsz: V - UMP → UDP → UTP → CTP (nie bezpośrednio!)\n\n📊 Budowa pierścienia pirymidynowego:\n• N3 = karbamoilofosforan (z Gln)\n• C2 = karbamoilofosforan (z CO2)\n• C4, C5, C6, N1 = ASPARAGINIAN (cały!)\n\nMnemonik: "Asp daje 4 atomy pierścienia pirymidynowego = 4,5,6 + N1"\n\nSzlak: Orotan + PRPP → OMP → UMP → UDP → UTP → CTP',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-016',
      text: 'Który enzym syntezy pirymidyn de novo jest zlokalizowany w mitochondriach?',
      options: [
        { id: 'a', text: 'Syntetaza karbamoilofosforanowa II' },
        { id: 'b', text: 'Transkarbamoilaza asparaginianowa' },
        { id: 'c', text: 'Dehydrogenaza dihydroorotanowa' },
        { id: 'd', text: 'Fosforybozylotransferaza orotanowa' },
        { id: 'e', text: 'Dekarboksylaza OMP' }
      ],
      correctOptionId: 'c',
      explanation: '🏠 Dehydrogenaza dihydroorotanowa = JEDYNY enzym pirymidynowy w mitochondrium!\n\nKatalizuje: Dihydroorotan + FMN → Orotan + FMNH2\n\nWszystkie pozostałe enzymy szlaku są w CYTOPLAZMIE.\n\n💡 Dlaczego to ważne klinicznie?\n• Leflunomid (lek na RZS) hamuje ten enzym\n• Blokuje syntezę pirymidyn w limfocytach T\n\nMnemonik: "DiHydrO-Orotanowa = W Domu (mitochondrium)"',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-017',
      text: 'Prawidłowa kolejność produktów w syntezie pirymidyn de novo to:',
      options: [
        { id: 'a', text: 'Karbamoilofosforan → Orotan → UMP → OMP → CTP' },
        { id: 'b', text: 'Karbamoilofosforan → Karbamoiloasparaginian → Dihydroorotan → Orotan → OMP → UMP' },
        { id: 'c', text: 'PRPP → Orotan → UMP → UDP → CTP' },
        { id: 'd', text: 'Orotan → Karbamoiloasparaginian → UMP → CTP' },
        { id: 'e', text: 'Karbamoilofosforan → OMP → Orotan → UMP → CTP' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 Prawidłowa kolejność syntezy pirymidyn:\n\n1️⃣ Karbamoilofosforan (Gln + CO2 + 2ATP)\n2️⃣ + Asp → Karbamoiloasparaginian\n3️⃣ Cyklizacja → Dihydroorotan\n4️⃣ Utlenienie (FMN) → Orotan\n5️⃣ + PRPP → OMP (pierwszy nukleotyd!)\n6️⃣ Dekarboksylacja → UMP\n7️⃣ → UDP → UTP → CTP\n\nMnemonik: "KarbamoiloKarbamoiloAsp-DiHydro-Orotan-OMP-UMP"\n\n⚠️ PRPP wchodzi DOPIERO na etapie orotanu!',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-018',
      text: 'Transkarbamoilaza asparaginianowa w syntezie pirymidyn:',
      options: [
        { id: 'a', text: 'Jest aktywowana przez CTP' },
        { id: 'b', text: 'Jest hamowana przez ATP' },
        { id: 'c', text: 'Jest hamowana przez CTP i aktywowana przez ATP' },
        { id: 'd', text: 'Nie podlega regulacji allosterycznej' },
        { id: 'e', text: 'Jest głównym enzymem regulatorowym tylko u bakterii' }
      ],
      correctOptionId: 'c',
      explanation: '🎛️ ATCase (transkarbamoilaza asparaginianowa) - KLASYCZNY enzym allosteryczny!\n\n📊 Regulacja:\n• CTP = HAMUJE (produkt końcowy) ⛔\n• ATP = AKTYWUJE (sygnał "mamy energię") ✅\n\nDlaczego ATP aktywuje?\n→ Gdy jest dużo ATP (puryny), komórka potrzebuje pirymidyn dla równowagi!\n\n💡 ATCase z E. coli to jeden z najlepiej zbadanych enzymów allosterycznych w historii biochemii!\n\nMnemonik: "ATP Aktywuje, CTP Ciśnie (hamuje)"',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-019',
      text: 'Przekształcenie UTP do CTP wymaga:',
      options: [
        { id: 'a', text: 'ATP i asparaginianu' },
        { id: 'b', text: 'GTP i glutaminy' },
        { id: 'c', text: 'ATP i glutaminy' },
        { id: 'd', text: 'NAD+ i asparaginianu' },
        { id: 'e', text: 'NADPH i amoniaku' }
      ],
      correctOptionId: 'c',
      explanation: '🔄 UTP → CTP wymaga ATP + GLUTAMINA!\n\nSyntetaza CTP katalizuje:\nUTP + ATP + Gln → CTP + ADP + Pi + Glu\n\nMechanizm:\n1. ATP aktywuje grupę karbonylową UTP\n2. Glutamina dostarcza grupę aminową\n3. Powstaje CTP (cytozyna zamiast uracylu)\n\n⚠️ Porównanie źródeł azotu:\n• UTP → CTP: glutamina\n• IMP → AMP: asparaginian\n• IMP → GMP: glutamina\n\nMnemonik: "CTP = C jak Cytoplazmatyczna Glutamina"',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-020',
      text: 'Które z poniższych twierdzeń o różnicach między syntezą puryn i pirymidyn jest PRAWDZIWE?',
      options: [
        { id: 'a', text: 'W obu szlakach pierścień jest budowany na PRPP' },
        { id: 'b', text: 'Pirymidyny wymagają więcej ATP niż puryny' },
        { id: 'c', text: 'Pierwszym nukleotydem purynowym jest AMP, a pirymidynowym UMP' },
        { id: 'd', text: 'W purynach pierścień budowany jest na rybozie, w pirymidynach najpierw powstaje wolny pierścień' },
        { id: 'e', text: 'Oba szlaki zachodzą wyłącznie w mitochondriach' }
      ],
      correctOptionId: 'd',
      explanation: '✅ PRAWDA: Fundamentalna różnica w strategii budowy!\n\n📊 PURYNY:\n• PRPP + elementy → pierścień NA rybozie\n• Pierwszy nukleotyd = IMP (nie AMP!)\n\n📊 PIRYMIDYNY:\n• Pierścień NAJPIERW (orotan)\n• Potem + PRPP → OMP → UMP\n• Pierwszy nukleotyd = OMP (potem UMP)\n\n⚠️ Pułapki w odpowiedziach:\n• A - tylko puryny budują na PRPP od początku\n• C - pierwszy purynowy to IMP, nie AMP!\n• E - głównie cytoplazma',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-021',
      text: 'Orotoacyduria typu I jest spowodowana niedoborem:',
      options: [
        { id: 'a', text: 'Dehydrogenazy dihydroorotanowej' },
        { id: 'b', text: 'Syntetazy karbamoilofosforanowej II' },
        { id: 'c', text: 'Fosforybozylotransferazy orotanowej i dekarboksylazy OMP' },
        { id: 'd', text: 'Transkarbamoilazy asparaginianowej' },
        { id: 'e', text: 'Syntetazy CTP' }
      ],
      correctOptionId: 'c',
      explanation: '🏥 Orotoacyduria typu I = brak DWÓCH enzymów!\n\n❌ Fosforybozylotransferaza orotanowa (Orotan + PRPP → OMP)\n❌ Dekarboksylaza OMP (OMP → UMP)\n\nSkutki:\n• Orotan gromadzi się i jest wydalany z moczem\n• Brak UMP → brak pirymidyn\n• Niedokrwistość megaloblastyczna + leukopenia\n• Opóźnienie wzrostu\n\n💊 Leczenie: URYDYNA (omija zablokowany szlak)\n\nTyp II = tylko brak dekarboksylazy OMP',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-022',
      text: 'Kompleks CAD u ssaków zawiera aktywności enzymatyczne:',
      options: [
        { id: 'a', text: 'CPS II, transkarbamoilazy asparaginianowej, dihydroorotazy' },
        { id: 'b', text: 'CPS I, transkarbamoilazy asparaginianowej, dehydrogenazy dihydroorotanowej' },
        { id: 'c', text: 'Fosforybozylotransferazy orotanowej, dekarboksylazy OMP' },
        { id: 'd', text: 'Syntetazy PRPP, amidotransferazy glutamylo-PRPP' },
        { id: 'e', text: 'Dehydrogenazy IMP, syntetazy GMP' }
      ],
      correctOptionId: 'a',
      explanation: '🧬 CAD = wielofunkcyjny kompleks enzymatyczny ssaków!\n\nC = CPS II (syntetaza karbamoilofosforanowa II)\nA = ATCase (transkarbamoilaza Asparaginianowa)\nD = DHO (DiHydroOrotaza)\n\nKatalizuje pierwsze 3 reakcje syntezy pirymidyn!\n\n💡 Korzyści kompleksu:\n• Channeling substratów (szybciej!)\n• Koordynacja regulacji\n• Jedna jednostka do kontroli\n\n⚠️ Dehydrogenaza dihydroorotanowa NIE jest częścią CAD (jest w mitochondrium!)',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-023',
      text: 'Końcowym produktem katabolizmu puryn u człowieka jest:',
      options: [
        { id: 'a', text: 'Alantoina' },
        { id: 'b', text: 'Mocznik' },
        { id: 'c', text: 'Kwas moczowy' },
        { id: 'd', text: 'Amoniak' },
        { id: 'e', text: 'β-alanina' }
      ],
      correctOptionId: 'c',
      explanation: '🎯 U CZŁOWIEKA końcowy produkt puryn = KWAS MOCZOWY!\n\n⚠️ WAŻNE różnice gatunkowe:\n• Człowiek, małpy człekokształtne → kwas moczowy\n• Większość ssaków → alantoina (mają urykozę!)\n• Ryby kostne → allantoinian\n• Ryby morskie → mocznik\n\nDlaczego ludzie nie mają urykazy?\n→ Mutacja genu ~15 mln lat temu\n→ Kwas moczowy = antyoksydant (zaleta!)\n→ Ale też ryzyko dny (wada)\n\n⚠️ β-alanina to produkt PIRYMIDYN, nie puryn!',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-024',
      text: 'Oksydaza ksantynowa katalizuje:',
      options: [
        { id: 'a', text: 'Tylko konwersję hipoksantyny do ksantyny' },
        { id: 'b', text: 'Tylko konwersję ksantyny do kwasu moczowego' },
        { id: 'c', text: 'Konwersję hipoksantyny do ksantyny i ksantyny do kwasu moczowego' },
        { id: 'd', text: 'Konwersję guaniny do ksantyny' },
        { id: 'e', text: 'Konwersję adeniny do hipoksantyny' }
      ],
      correctOptionId: 'c',
      explanation: '🔥 Oksydaza ksantynowa = DWA utlenienia!\n\n1️⃣ Hipoksantyna → Ksantyna\n2️⃣ Ksantyna → Kwas moczowy\n\nTen sam enzym robi OBA kroki!\n\nMechanizm:\n• Używa O2 jako akceptora elektronów\n• Produkuje H2O2 (rozkładany przez katalazę)\n• Zawiera FAD, molibden, żelazo-siarkę\n\n⚠️ Guanaza (nie oksydaza!) robi: Guanina → Ksantyna\n⚠️ Deaminaza adenozynowa robi: Adenozyna → Inozyna\n\n💊 Allopurynol hamuje oksydazę ksantynową!',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-025',
      text: 'Wskaż prawidłowe twierdzenia dotyczące katabolizmu puryn:\n\nI. Adenozyna jest deaminowana do inozyny przez deaminazę adenozynową\nII. Fosforylaza nukleozydów purynowych uwalnia wolne zasady z nukleozydów\nIII. Guanaza przekształca guaninę w ksantynę\nIV. Hipoksantyna i ksantyna są utleniane przez różne enzymy\nV. Kwas moczowy jest słabo rozpuszczalny w wodzie',
      options: [
        { id: 'a', text: 'I, II, III, V' },
        { id: 'b', text: 'I, II, IV, V' },
        { id: 'c', text: 'I, III, IV, V' },
        { id: 'd', text: 'II, III, IV, V' },
        { id: 'e', text: 'I, II, III, IV' }
      ],
      correctOptionId: 'a',
      explanation: '✅ Prawdziwe: I, II, III, V\n❌ Fałsz: IV - hipoksantyna I ksantyna są utleniane przez TEN SAM enzym (oksydazę ksantynową)!\n\n📊 Szlak katabolizmu:\nAMP → Adenozyna → Inozyna → Hipoksantyna → Ksantyna → Kwas moczowy\nGMP → Guanozyna → Guanina → Ksantyna → Kwas moczowy\n\n💎 Kwas moczowy ma niską rozpuszczalność (ok. 7 mg/dl = granica wysycenia)\n→ Dlatego może krystalizować w stawach = DNA MOCZANOWA!',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-026',
      text: 'Dna moczanowa jest spowodowana:',
      options: [
        { id: 'a', text: 'Niedoborem oksydazy ksantynowej' },
        { id: 'b', text: 'Odkładaniem się kryształów moczanu sodu w stawach' },
        { id: 'c', text: 'Nadmiernym wydalaniem kwasu moczowego z moczem' },
        { id: 'd', text: 'Niedoborem deaminazy adenozynowej' },
        { id: 'e', text: 'Niedoborem kwasu moczowego we krwi' }
      ],
      correctOptionId: 'b',
      explanation: '💎 DNA MOCZANOWA = kryształy moczanu sodu w stawach!\n\nPatogeneza:\n1. Hiperurykemia (podwyższony kwas moczowy >7 mg/dl)\n2. Przekroczenie granicy rozpuszczalności\n3. Krystalizacja moczanu sodu\n4. Fagocytoza kryształów przez makrofagi\n5. Reakcja zapalna → BÓL!\n\n📍 Typowa lokalizacja: staw śródstopno-paliczkowy palucha (podagra)\n\n⚠️ Niedobór oksydazy ksantynowej = KSANTYNURIA (przeciwny problem!)\n⚠️ Niedobór ADA = SCID (niedobór odporności)',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-027',
      text: 'Zespół Lescha-Nyhana jest spowodowany:',
      options: [
        { id: 'a', text: 'Niedoborem oksydazy ksantynowej' },
        { id: 'b', text: 'Niedoborem deaminazy adenozynowej' },
        { id: 'c', text: 'Całkowitym niedoborem fosforybozylotransferazy hipoksantynowo-guaninowej (HGPRT)' },
        { id: 'd', text: 'Nadmierną aktywnością syntetazy PRPP' },
        { id: 'e', text: 'Niedoborem fosforylazy nukleozydów purynowych' }
      ],
      correctOptionId: 'c',
      explanation: '🧬 Zespół Lescha-Nyhana = BRAK HGPRT!\n\nHGPRT = enzym drogi odzysku:\n• Hipoksantyna + PRPP → IMP\n• Guanina + PRPP → GMP\n\nBrak HGPRT → skutki:\n1. ❌ Nie można odzyskiwać puryn\n2. ⬆️ PRPP się gromadzi\n3. ⬆️ Synteza de novo "szaleje"\n4. ⬆️ Nadmiar kwasu moczowego\n5. 🧠 Objawy neurologiczne + samookaleczanie!\n\nDziedziczenie: X-linked recesywne (chorują chłopcy)\n\nMnemonik: "Lesch-Nyhan = Lost HGPRT"',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-028',
      text: 'Hiperurykemia może być wtórna do wszystkich poniższych stanów, Z WYJĄTKIEM:',
      options: [
        { id: 'a', text: 'Chemioterapii nowotworów' },
        { id: 'b', text: 'Nadmiernego spożycia alkoholu' },
        { id: 'c', text: 'Kwasicy mleczanowej' },
        { id: 'd', text: 'Niedoboru witaminy B12' },
        { id: 'e', text: 'Choroby von Gierkego' }
      ],
      correctOptionId: 'd',
      explanation: '✅ Niedobór B12 NIE powoduje hiperurykemii!\n\nPrzyczyny WTÓRNEJ hiperurykemii:\n\n🔴 Chemioterapia → masowy rozpad komórek = tumor lysis syndrome\n🔴 Alkohol → wzrost ATP→AMP, kwasica mleczanowa\n🔴 Kwasica mleczanowa → mleczan hamuje wydalanie moczanów przez nerki\n🔴 Von Gierke → niedobór G6Pazy → nadmiar rybozo-5-P → więcej PRPP\n\n⚠️ Niedobór B12 powoduje niedokrwistość megaloblastyczną, ale nie hiperurykemię!\n\nMnemonik: "CALK" = Chemo, Alkohol, Lactate, (von) gierKe',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-029',
      text: 'Prawidłowy zakres stężenia kwasu moczowego we krwi wynosi:',
      options: [
        { id: 'a', text: '1-2 mg/dl' },
        { id: 'b', text: '3-7 mg/dl' },
        { id: 'c', text: '8-12 mg/dl' },
        { id: 'd', text: '15-20 mg/dl' },
        { id: 'e', text: '0,5-1 mg/dl' }
      ],
      correctOptionId: 'b',
      explanation: '📊 Norma kwasu moczowego = 3-7 mg/dl\n\nWażne wartości:\n• <3 mg/dl = hipourykemia (rzadko problem)\n• 3-7 mg/dl = NORMA\n• >7 mg/dl = hiperurykemia (ryzyko dny!)\n• ~7 mg/dl = granica rozpuszczalności!\n\n💡 Ciekawostka: Ludzie mają wyższe stężenie kwasu moczowego niż inne ssaki!\n• Utraciliśmy urykozę (enzym rozkładający)\n• Korzyść: kwas moczowy = silny antyoksydant\n• Wada: ryzyko dny moczanowej\n\nMnemonik: "3-7 = norma, 7+ = gout"',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-030',
      text: 'Ksantynuria jest spowodowana niedoborem:',
      options: [
        { id: 'a', text: 'HGPRT' },
        { id: 'b', text: 'Deaminazy adenozynowej' },
        { id: 'c', text: 'Oksydazy ksantynowej' },
        { id: 'd', text: 'Fosforylazy nukleozydów purynowych' },
        { id: 'e', text: 'Guanazy' }
      ],
      correctOptionId: 'c',
      explanation: '🔬 Ksantynuria = brak OKSYDAZY KSANTYNOWEJ!\n\nSkutki:\n• Hipoksantyna i ksantyna NIE są przekształcane do kwasu moczowego\n• ⬇️ Bardzo niski kwas moczowy we krwi\n• ⬆️ Ksantyna w moczu (słabo rozpuszczalna!)\n• 💎 Kamienie ksantynowe w drogach moczowych\n\n⚠️ PARADOKS:\n• DNA moczanowa = za dużo kwasu moczowego\n• Ksantynuria = za mało kwasu moczowego (ale kamienie ksantynowe!)\n\n💊 Allopurynol jest PRZECIWWSKAZANY w ksantynurii (pogorszyłby sprawę)',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-031',
      text: 'Niedobór deaminazy adenozynowej (ADA) powoduje:',
      options: [
        { id: 'a', text: 'Dnę moczanową' },
        { id: 'b', text: 'Ciężki złożony niedobór odporności (SCID)' },
        { id: 'c', text: 'Ksantynurię' },
        { id: 'd', text: 'Orotoacydurię' },
        { id: 'e', text: 'Zespół Lescha-Nyhana' }
      ],
      correctOptionId: 'b',
      explanation: '🛡️ Niedobór ADA = SCID ("choroba bańki")!\n\nPatogeneza:\n1. ADA normalnie: Adenozyna → Inozyna\n2. Bez ADA: gromadzi się dATP\n3. dATP hamuje reduktazę rybonukleotydową (RNR)\n4. Brak dNTP = brak syntezy DNA\n5. Limfocyty nie mogą się dzielić!\n\n📊 Skutki:\n• ⬇️ Limfocyty T i B\n• ⬇️ Komórki NK\n• Ciężkie, nawracające infekcje\n• Śmierć bez leczenia przed 2 r.ż.\n\n💊 Leczenie: pegylowana ADA (PEG-ADA), przeszczep szpiku, terapia genowa!',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-032',
      text: 'Niedobór fosforylazy nukleozydów purynowych (PNP) powoduje głównie:',
      options: [
        { id: 'a', text: 'Niedobór limfocytów B' },
        { id: 'b', text: 'Niedobór limfocytów T' },
        { id: 'c', text: 'Hiperurykemię' },
        { id: 'd', text: 'Dnę moczanową' },
        { id: 'e', text: 'Orotoacydurię' }
      ],
      correctOptionId: 'b',
      explanation: '🧬 Niedobór PNP = głównie LIMFOCYTY T!\n\nPNP katalizuje:\n• Inozyna → Hipoksantyna + rybozo-1-P\n• Guanozyna → Guanina + rybozo-1-P\n\nBrak PNP → gromadzenie dGTP → toksyczne dla limfocytów T\n\n📊 Objawy:\n• Nawracające infekcje (głównie wirusowe, grzybicze)\n• Opóźnienie rozwoju neurologicznego\n• Łagodniejszy przebieg niż niedobór ADA\n\n⚠️ Różnica vs ADA:\n• ADA = T + B + NK (ciężki)\n• PNP = głównie T (łagodniejszy)',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-033',
      text: 'Allopurynol działa jako:',
      options: [
        { id: 'a', text: 'Inhibitor syntetazy PRPP' },
        { id: 'b', text: 'Inhibitor oksydazy ksantynowej' },
        { id: 'c', text: 'Aktywator wydalania kwasu moczowego' },
        { id: 'd', text: 'Inhibitor HGPRT' },
        { id: 'e', text: 'Inhibitor deaminazy adenozynowej' }
      ],
      correctOptionId: 'b',
      explanation: '💊 Allopurynol = analog HIPOKSANTYNY, hamuje OKSYDAZĘ KSANTYNOWĄ!\n\nMechanizm:\n1. Allopurynol → Alloksantyna (oksypurynol) przez oksydazę ksantynową\n2. Alloksantyna trwale wiąże się z enzymem\n3. Enzym jest zablokowany!\n\nSkutki:\n• ⬇️ Produkcja kwasu moczowego\n• ⬆️ Hipoksantyna i ksantyna (lepiej rozpuszczalne!)\n\n⚠️ Pułapka: allopurynol NIE zwiększa wydalania - ZMNIEJSZA PRODUKCJĘ!\n\nMnemonik: "Allo-hipoksantyna blokuje Oksydazę"',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-034',
      text: 'Metotreksat hamuje syntezę nukleotydów przez:',
      options: [
        { id: 'a', text: 'Hamowanie syntetazy PRPP' },
        { id: 'b', text: 'Hamowanie reduktazy dihydrofolianowej' },
        { id: 'c', text: 'Hamowanie oksydazy ksantynowej' },
        { id: 'd', text: 'Hamowanie reduktazy rybonukleotydowej' },
        { id: 'e', text: 'Hamowanie syntetazy CTP' }
      ],
      correctOptionId: 'b',
      explanation: '💊 Metotreksat = analog FOLIANU, hamuje REDUKTAZĘ DIHYDROFOLIANOWĄ (DHFR)!\n\nMechanizm:\n1. DHFR normalnie: DHF → THF (potrzebny NADPH)\n2. Metotreksat blokuje DHFR\n3. Brak THF = brak jednostek jednowęglowych!\n\nKonsekwencje:\n• ❌ Brak syntezy puryn de novo (C2, C8 z formylo-THF)\n• ❌ Brak syntezy dTMP (metylacja dUMP)\n• 💀 Komórki się nie dzielą!\n\n💊 Zastosowanie: nowotwory, choroby autoimmunologiczne\n\nMnemonik: "Metotreksat = Metodycznie Tnie THF"',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-035',
      text: '5-fluorouracyl hamuje:',
      options: [
        { id: 'a', text: 'Reduktazę dihydrofolianową' },
        { id: 'b', text: 'Syntazę tymidylanową' },
        { id: 'c', text: 'Oksydazę ksantynową' },
        { id: 'd', text: 'Reduktazę rybonukleotydową' },
        { id: 'e', text: 'Syntetazę karbamoilofosforanową II' }
      ],
      correctOptionId: 'b',
      explanation: '💊 5-Fluorouracyl (5-FU) = analog URACYLU/TYMINY, hamuje SYNTAZĘ TYMIDYLANOWĄ!\n\nMechanizm:\n1. 5-FU → FdUMP (aktywna forma)\n2. FdUMP + N5,N10-metylen-THF + syntaza tymidylanowa\n3. Tworzą NIEODWRACALNY kompleks!\n4. ❌ Brak syntezy dTMP\n\nSkutki:\n• Brak dTTP = brak replikacji DNA\n• Śmierć komórek nowotworowych\n\n💊 Zastosowanie: rak jelita grubego, rak piersi\n\nMnemonik: "Fluorouracyl = Finalnie Uśmierca Tyminę"',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-036',
      text: 'Kwas mykofenolowy jest inhibitorem:',
      options: [
        { id: 'a', text: 'Syntetazy PRPP' },
        { id: 'b', text: 'Amidotransferazy glutamylo-PRPP' },
        { id: 'c', text: 'Dehydrogenazy inozynomonofosforanowej' },
        { id: 'd', text: 'Syntetazy adenylobursztynianowej' },
        { id: 'e', text: 'Reduktazy rybonukleotydowej' }
      ],
      correctOptionId: 'c',
      explanation: '💊 Kwas mykofenolowy = inhibitor DEHYDROGENAZY IMP!\n\nMechanizm:\nIMP + NAD+ → XMP (przez dehydrogenazę IMP)\nXMP → GMP\n\nBlokada enzymu → brak GMP → brak GTP\n\n💡 Dlaczego to działa immunosupresyjnie?\n• Limfocyty T i B polegają głównie na syntezie de novo\n• Inne komórki mają sprawne szlaki odzysku\n• → Selektywne hamowanie limfocytów!\n\n💊 Mykofenolan mofetylu (CellCept) = prolek kwasu mykofenolowego\n\nMnemonik: "Myko = Mierzy w IMP dehydrogenazę"',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-037',
      text: 'HGPRT (fosforybozylotransferaza hipoksantynowo-guaninowa) katalizuje:',
      options: [
        { id: 'a', text: 'Hipoksantyna + PRPP → IMP' },
        { id: 'b', text: 'Adenina + PRPP → AMP' },
        { id: 'c', text: 'Orotan + PRPP → OMP' },
        { id: 'd', text: 'Uracyl + PRPP → UMP' },
        { id: 'e', text: 'Cytozyna + PRPP → CMP' }
      ],
      correctOptionId: 'a',
      explanation: '🔄 HGPRT = droga ODZYSKU puryn!\n\nKatalizuje DWA reakcje:\n1. Hipoksantyna + PRPP → IMP + PPi\n2. Guanina + PRPP → GMP + PPi\n\nMnemonik: "HGPRT = Hipoksantyna + Guanina PReference Transfer"\n\n⚠️ Adenina ma SWÓJ enzym: APRT (fosforybozylotransferaza adeninowa)\nAdenina + PRPP → AMP\n\n💡 Drogi odzysku oszczędzają energię - nie trzeba syntetyzować de novo!\n\nNiedobór HGPRT = zespół Lescha-Nyhana',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-038',
      text: 'Azatiopryna jest prolekiem:',
      options: [
        { id: 'a', text: 'Allopurynolu' },
        { id: 'b', text: '6-merkaptopuryny' },
        { id: 'c', text: 'Metotreksatu' },
        { id: 'd', text: '5-fluorouracylu' },
        { id: 'e', text: 'Kwasu mykofenolowego' }
      ],
      correctOptionId: 'b',
      explanation: '💊 Azatiopryna → 6-merkaptopuryna (6-MP)!\n\nMechanizm:\n1. Azatiopryna jest przekształcana do 6-MP w organizmie\n2. 6-MP jest analogiem HIPOKSANTYNY\n3. 6-MP → tioinozyna-5-monofosforan (T-IMP)\n4. T-IMP hamuje syntezę puryn de novo\n\n💊 Zastosowanie:\n• Immunosupresja (przeszczepy, choroby autoimmune)\n• Białaczki\n\n⚠️ INTERAKCJA: Allopurynol hamuje rozkład 6-MP → toksyczność!\nKonieczne zmniejszenie dawki azatiopryny o 75%!\n\nMnemonik: "AZA-tiopryna → 6-Merkaptopuryna"',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-039',
      text: 'Hydroksymocznik (hydroxyurea) hamuje:',
      options: [
        { id: 'a', text: 'Syntazę tymidylanową' },
        { id: 'b', text: 'Reduktazę dihydrofolianową' },
        { id: 'c', text: 'Reduktazę rybonukleotydową' },
        { id: 'd', text: 'Oksydazę ksantynową' },
        { id: 'e', text: 'Dehydrogenazę IMP' }
      ],
      correctOptionId: 'c',
      explanation: '💊 Hydroksymocznik = inhibitor REDUKTAZY RYBONUKLEOTYDOWEJ (RNR)!\n\nMechanizm:\n• Hydroksymocznik niszczy wolny rodnik tyrozylowy w podjednostce R2\n• RNR jest nieaktywna\n• Brak deoksyrybonukleotydów!\n\n💊 Zastosowania:\n• Nowotwory mieloproliferacyjne\n• Niedokrwistość sierpowatokrwinkowa!\n\n🎯 W anemii sierpowatej:\n• Hydroksymocznik ZWIĘKSZA HbF (hemoglobina płodowa)\n• HbF nie ulega polimeryzacji!\n• Mniej kryzysów sierpowatych\n\n⚠️ Pułapka: "zmniejsza HbF" = FAŁSZ!',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-040',
      text: 'Wskaż prawidłowe twierdzenia dotyczące leków wpływających na metabolizm nukleotydów:\n\nI. Metotreksat hamuje reduktazę dihydrofolianową\nII. 5-fluorouracyl jest analogiem tyminy\nIII. Allopurynol zwiększa wydalanie kwasu moczowego przez nerki\nIV. Hydroksymocznik zwiększa poziom hemoglobiny płodowej\nV. 6-merkaptopuryna jest analogiem hipoksantyny',
      options: [
        { id: 'a', text: 'I, II, IV, V' },
        { id: 'b', text: 'I, III, IV, V' },
        { id: 'c', text: 'I, II, III, IV' },
        { id: 'd', text: 'II, III, IV, V' },
        { id: 'e', text: 'I, II, IV' }
      ],
      correctOptionId: 'a',
      explanation: '✅ Prawdziwe: I, II, IV, V\n❌ Fałsz: III - Allopurynol ZMNIEJSZA PRODUKCJĘ kwasu moczowego (hamuje oksydazę ksantynową), nie zwiększa wydalania!\n\n📊 Podsumowanie leków:\n\n💊 Metotreksat → hamuje DHFR → brak THF\n💊 5-FU → analog uracylu/tyminy → hamuje syntazę tymidylanową\n💊 Allopurynol → analog hipoksantyny → hamuje oksydazę ksantynową\n💊 Hydroksymocznik → hamuje RNR → ⬆️ HbF!\n💊 6-MP → analog hipoksantyny → hamuje syntezę puryn\n\n⚠️ Probenecyd zwiększa WYDALANIE (urikozuryk)',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-041',
      text: 'Reduktaza rybonukleotydowa (RNR) redukuje:',
      options: [
        { id: 'a', text: 'Nukleozydy monofosforanowe (NMP)' },
        { id: 'b', text: 'Nukleozydy difosforanowe (NDP)' },
        { id: 'c', text: 'Nukleozydy trifosforanowe (NTP)' },
        { id: 'd', text: 'Wolne zasady azotowe' },
        { id: 'e', text: 'Nukleozydy bez grupy fosforanowej' }
      ],
      correctOptionId: 'b',
      explanation: '⚡ RNR redukuje DIFOSFORANY (NDP)!\n\nReakcja:\nNDP + NADPH + H+ → dNDP + NADP+ + H2O\n\nSubstraty: ADP, GDP, CDP, UDP\nProdukty: dADP, dGDP, dCDP, dUDP\n\n⚠️ KLASYCZNA PUŁAPKA:\n• RNR NIE redukuje monofosforanów (NMP)!\n• RNR NIE redukuje trifosforanów (NTP)!\n\nMnemonik: "RNR = Rybonukleozydy-Difosforany Redukuje"\n\nPóźniej kinazy robią: dNDP → dNTP (do replikacji DNA)',
      topic: 'S8-RNR'
    },
  {
      id: 'bcv-s8-042',
      text: 'Tioredoksyna w reakcji reduktazy rybonukleotydowej:',
      options: [
        { id: 'a', text: 'Jest bezpośrednim donorem elektronów z NADPH' },
        { id: 'b', text: 'Przenosi elektrony z NADPH na RNR' },
        { id: 'c', text: 'Hamuje aktywność RNR' },
        { id: 'd', text: 'Jest produktem reakcji RNR' },
        { id: 'e', text: 'Aktywuje RNR allosterycznie' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 Tioredoksyna = POŚREDNIK między NADPH a RNR!\n\nŁańcuch przekazywania elektronów:\nNADPH → Reduktaza tioredoksynowa → Tioredoksyna → RNR → ryboza\n\nMechanizm tioredoksyny:\n• Ma 2 grupy -SH (zredukowana)\n• Oddaje elektrony → powstaje mostek S-S (utleniona)\n• Reduktaza tioredoksynowa regeneruje -SH\n\n💡 Alternatywnie może działać glutaredoksyna (używa glutationu)\n\nMnemonik: "TioRedoksyna = Transfer Redukcji"',
      topic: 'S8-RNR'
    },
  {
      id: 'bcv-s8-043',
      text: 'Wskaż prawidłowe twierdzenia dotyczące reduktazy rybonukleotydowej:\n\nI. Jest dimerem złożonym z podjednostek R1 (α) i R2 (β)\nII. Redukuje rybonukleozydy monofosforanowe do deoksyrybonukleozydów\nIII. Jest aktywowana przez ATP\nIV. Jest hamowana przez dATP\nV. Tioredoksyna jest donorem elektronów w tej reakcji',
      options: [
        { id: 'a', text: 'I, II, III, V' },
        { id: 'b', text: 'I, III, IV, V' },
        { id: 'c', text: 'I, II, IV, V' },
        { id: 'd', text: 'II, III, IV, V' },
        { id: 'e', text: 'I, III, V' }
      ],
      correctOptionId: 'b',
      explanation: '✅ Prawdziwe: I, III, IV, V\n❌ Fałsz: II - RNR redukuje DIFOSFORANY (NDP), nie monofosforany!\n\n📊 Struktura RNR:\n• R1 (α) = duża podjednostka, miejsca katalityczne i regulatorowe\n• R2 (β) = mała podjednostka, wolny rodnik tyrozylowy\n\n📊 Regulacja allosteryczna RNR:\n• ATP = AKTYWATOR (sygnał "mamy energię") ✅\n• dATP = INHIBITOR (sygnał "mamy dość dNTP") ⛔\n\n💡 To zapewnia równowagę puli dNTP dla replikacji DNA!',
      topic: 'S8-RNR'
    },
  {
      id: 'bcv-s8-044',
      text: 'Synteza dTMP z dUMP wymaga:',
      options: [
        { id: 'a', text: 'N5-metylo-THF' },
        { id: 'b', text: 'N10-formylo-THF' },
        { id: 'c', text: 'N5,N10-metyleno-THF' },
        { id: 'd', text: 'N5,N10-metenylo-THF' },
        { id: 'e', text: 'S-adenozylometioniny' }
      ],
      correctOptionId: 'c',
      explanation: '🧬 dUMP → dTMP wymaga N5,N10-METYLENO-THF!\n\nReakcja (syntaza tymidylanowa):\ndUMP + N5,N10-metyleno-THF → dTMP + DHF\n\n💡 Unikalna reakcja:\n• THF dostarcza grupę METYLOWĄ\n• ALE TAKŻE 2 atomy wodoru!\n• Dlatego THF ulega utlenieniu do DHF\n\nRegeneracja:\n• Reduktaza DHFR: DHF + NADPH → THF\n• Metotreksat hamuje ten krok!\n\n⚠️ Różne formy THF:\n• Formylo-THF (C2, C8 puryn)\n• Metyleno-THF (synteza dTMP)\n• Metylo-THF (regeneracja metioniny)',
      topic: 'S8-RNR'
    },
  {
      id: 'bcv-s8-045',
      text: 'Która z poniższych reakcji jest katalizowana przez syntazę tymidylanową?',
      options: [
        { id: 'a', text: 'UDP → dUDP' },
        { id: 'b', text: 'dUDP → dUMP' },
        { id: 'c', text: 'dUMP → dTMP' },
        { id: 'd', text: 'dTMP → dTDP' },
        { id: 'e', text: 'UMP → dUMP' }
      ],
      correctOptionId: 'c',
      explanation: '🧬 Syntaza tymidylanowa: dUMP → dTMP!\n\nTo jedyna reakcja, która METYLUJE uracyl do tyminy!\n\n📊 Pełny szlak do dTTP:\n1. UDP → dUDP (reduktaza rybonukleotydowa)\n2. dUDP → dUMP (fosfataza)\n3. dUMP → dTMP (SYNTAZA TYMIDYLANOWA) ← TU!\n4. dTMP → dTDP → dTTP (kinazy)\n\n⚠️ Syntaza tymidylanowa to cel 5-fluorouracylu!\n\nMnemonik: "Syntaza Tymidylanowa = STawia Tyminę na dUMP"',
      topic: 'S8-RNR'
    },
  {
      id: 'bcv-s8-046',
      text: 'Regulacja allosteryczna reduktazy rybonukleotydowej zapewnia:',
      options: [
        { id: 'a', text: 'Równomierne stężenie wszystkich dNTP' },
        { id: 'b', text: 'Nadmiar dATP w komórce' },
        { id: 'c', text: 'Całkowite zahamowanie syntezy dNTP przy braku ATP' },
        { id: 'd', text: 'Preferencyjna synteza dTTP' },
        { id: 'e', text: 'Aktywację przez wszystkie dNTP' }
      ],
      correctOptionId: 'a',
      explanation: '⚖️ Regulacja RNR = RÓWNOWAGA dNTP!\n\nRNR ma 2 miejsca allosteryczne:\n\n📍 Miejsce aktywności (ON/OFF):\n• ATP → aktywuje ✅\n• dATP → hamuje ⛔\n\n📍 Miejsce specyficzności (CO redukować?):\n• dATP lub ATP → redukuj CDP i UDP\n• dGTP → redukuj ADP\n• dTTP → redukuj GDP\n\nDzięki temu:\n• Komórka ma wystarczająco wszystkich dNTP\n• Proporcje A:T:G:C są zachowane\n• Replikacja DNA jest wierna!',
      topic: 'S8-RNR'
    },
  {
      id: 'bcv-s8-047',
      text: 'W łańcuchu przenoszenia elektronów do reduktazy rybonukleotydowej prawidłowa kolejność to:',
      options: [
        { id: 'a', text: 'NADPH → RNR → tioredoksyna → substrat' },
        { id: 'b', text: 'NADPH → tioredoksyna → reduktaza tioredoksynowa → RNR' },
        { id: 'c', text: 'NADPH → reduktaza tioredoksynowa → tioredoksyna → RNR' },
        { id: 'd', text: 'Tioredoksyna → NADPH → RNR → produkt' },
        { id: 'e', text: 'RNR → tioredoksyna → NADPH → substrat' }
      ],
      correctOptionId: 'c',
      explanation: '⚡ Prawidłowy łańcuch elektronów:\n\nNADPH → Reduktaza tioredoksynowa → Tioredoksyna → RNR → Ryboza (substrat)\n\nKrok po kroku:\n1️⃣ NADPH oddaje elektrony reduktazie tioredoksynowej\n2️⃣ Reduktaza tioredoksynowa (zawiera FAD) redukuje tioredoksynę\n3️⃣ Tioredoksyna (zredukowana, z -SH) oddaje elektrony RNR\n4️⃣ RNR redukuje grupę 2\'-OH rybozy do 2\'-H\n\nMnemonik: "NADPH → RT → T → RNR → Ryboza"\n(RT = Reduktaza Tioredoksynowa, T = Tioredoksyna)',
      topic: 'S8-RNR'
    },
  {
      id: 'bcv-s8-048',
      text: 'Wskaż prawidłowe porównanie syntezy puryn i pirymidyn de novo:\n\nI. Obie syntezy wykorzystują PRPP\nII. W purynach pierścień jest budowany na rybozie, w pirymidynach najpierw powstaje pierścień\nIII. Obie syntezy są hamowane przez produkty końcowe (feedback)\nIV. Glutamina jest donorem azotu w obu szlakach\nV. Pierwszym nukleotydem purynowym jest AMP, a pirymidynowym UMP',
      options: [
        { id: 'a', text: 'I, II, III, IV' },
        { id: 'b', text: 'I, II, III, V' },
        { id: 'c', text: 'II, III, IV, V' },
        { id: 'd', text: 'I, III, IV, V' },
        { id: 'e', text: 'I, II, IV, V' }
      ],
      correctOptionId: 'a',
      explanation: '✅ Prawdziwe: I, II, III, IV\n❌ Fałsz: V - pierwszy nukleotyd purynowy to IMP, nie AMP!\n\n📊 Porównanie:\n\n| Cecha | Puryny | Pirymidyny |\n|-------|--------|------------|\n| PRPP | Na początku | Po budowie pierścienia |\n| Pierwszy nukl. | IMP | OMP (potem UMP) |\n| Glutamina | Tak (N3, N9) | Tak (karbamoilofosforan) |\n| Feedback | IMP, AMP, GMP | UTP, CTP |\n\n💡 Glutamina jest "uniwersalnym donorem azotu" w biosyntezie!',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-049',
      text: 'Pacjent z ciężką hiperurykemią i kamicą moczanową. Które z poniższych stwierdzeń jest PRAWDZIWE?',
      options: [
        { id: 'a', text: 'Allopurynol zwiększy wydalanie kwasu moczowego' },
        { id: 'b', text: 'Metotreksat będzie lekiem pierwszego wyboru' },
        { id: 'c', text: 'Allopurynol zmniejszy produkcję kwasu moczowego' },
        { id: 'd', text: 'Kwasica mleczanowa zmniejszy hiperurykemię' },
        { id: 'e', text: '5-fluorouracyl będzie pomocny w leczeniu' }
      ],
      correctOptionId: 'c',
      explanation: '💊 Allopurynol = ZMNIEJSZA PRODUKCJĘ kwasu moczowego!\n\nMechanizm:\n• Allopurynol hamuje oksydazę ksantynową\n• Mniej kwasu moczowego powstaje\n• Zamiast tego: hipoksantyna i ksantyna (lepiej rozpuszczalne!)\n\n⚠️ Pułapki:\n• A - NIE zwiększa wydalania (to robią urikozuryki jak probenecyd)\n• B - Metotreksat to lek przeciwnowotworowy, nie na dnę!\n• D - Kwasica mleczanowa ZWIĘKSZA hiperurykemię\n• E - 5-FU to chemioterapeutyk\n\n🩺 Leczenie dny: allopurynol + kolchicyna (ostry atak) + dieta!',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-050',
      text: 'Chłopiec z opóźnieniem rozwoju, samookaleczaniem i hiperurykemią. Najbardziej prawdopodobna diagnoza to:',
      options: [
        { id: 'a', text: 'Niedobór deaminazy adenozynowej' },
        { id: 'b', text: 'Zespół Lescha-Nyhana' },
        { id: 'c', text: 'Orotoacyduria' },
        { id: 'd', text: 'Ksantynuria' },
        { id: 'e', text: 'Niedobór fosforylazy nukleozydów purynowych' }
      ],
      correctOptionId: 'b',
      explanation: '🧬 TRIADA LESCHA-NYHANA:\n1. Hiperurykemia + dna moczanowa\n2. Opóźnienie rozwoju neurologicznego\n3. SAMOOKALECZANIE (patognomoniczne!)\n\nPrzyczyna: brak HGPRT (droga odzysku puryn)\n→ PRPP się gromadzi → nadmierna synteza de novo → nadmiar puryn → kwas moczowy\n\nDziedziczenie: X-linked recesywne (TYLKO chłopcy!)\n\n⚠️ Różnicowanie:\n• ADA → SCID (brak odporności)\n• PNP → głównie T-cells down\n• Orotoacyduria → niedokrwistość megaloblastyczna\n• Ksantynuria → niski kwas moczowy!\n\nMnemonik: "Lesch-Nyhan = Lost HGPRT + Little boy + biting Lips"',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-051',
      text: 'Który z poniższych związków jest wspólnym prekursorem dla syntezy zarówno puryn jak i pirymidyn?',
      options: [
        { id: 'a', text: 'Asparaginian' },
        { id: 'b', text: 'Glicyna' },
        { id: 'c', text: 'PRPP' },
        { id: 'd', text: 'Orotan' },
        { id: 'e', text: 'Karbamoilofosforan' }
      ],
      correctOptionId: 'c',
      explanation: '🎯 PRPP = wspólny prekursor PURYN i PIRYMIDYN!\n\n📊 Rola PRPP:\n\nPURYNY:\n• PRPP + elementy → pierścień NA rybozie\n• PRPP jest PIERWSZY\n\nPIRYMIDYNY:\n• Pierścień (orotan) + PRPP → OMP\n• PRPP jest DRUGI (po zbudowaniu pierścienia)\n\n⚠️ Różnicowanie:\n• Asp → i puryny (N1) i pirymidyny (C4,5,6,N1) - ALE w różnych rolach\n• Gly → TYLKO puryny\n• Orotan → TYLKO pirymidyny\n• Karbamoilofosforan → TYLKO pirymidyny (de novo)',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-052',
      text: 'Dziecko z nawracającymi ciężkimi infekcjami, limfopenią i niskim poziomem immunoglobulin. Podejrzewasz SCID. Który enzym jest prawdopodobnie niedoborowy?',
      options: [
        { id: 'a', text: 'HGPRT' },
        { id: 'b', text: 'Oksydaza ksantynowa' },
        { id: 'c', text: 'Deaminaza adenozynowa (ADA)' },
        { id: 'd', text: 'Syntetaza PRPP' },
        { id: 'e', text: 'Syntaza tymidylanowa' }
      ],
      correctOptionId: 'c',
      explanation: '🛡️ SCID + enzym nukleotydowy = niedobór ADA!\n\nPatogeneza niedoboru ADA:\n1. ADA normalnie: Adenozyna → Inozyna\n2. Bez ADA → gromadzi się dATP\n3. dATP hamuje RNR (reduktazę rybonukleotydową)\n4. Brak dNTP → brak replikacji DNA\n5. Limfocyty nie mogą się dzielić!\n\nObjawy:\n• Ciężkie infekcje (bakteryjne, wirusowe, grzybicze)\n• Brak limfocytów T, B i NK\n• Bez leczenia → śmierć < 2 lat\n\n💊 Leczenie:\n• PEG-ADA (pegylowany enzym)\n• Przeszczep szpiku\n• Terapia genowa (SUKCES!)',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-053',
      text: 'Pacjent przyjmujący azatioprynę wymaga leczenia allopurynolem z powodu dny moczanowej. Co należy zrobić?',
      options: [
        { id: 'a', text: 'Podać oba leki w standardowych dawkach' },
        { id: 'b', text: 'Zmniejszyć dawkę azatiopryny o 25%' },
        { id: 'c', text: 'Zmniejszyć dawkę azatiopryny o 75%' },
        { id: 'd', text: 'Zmniejszyć dawkę allopurynolu o 50%' },
        { id: 'e', text: 'Zastąpić azatioprynę metotreksatem' }
      ],
      correctOptionId: 'c',
      explanation: '⚠️ KRYTYCZNA INTERAKCJA!\n\nAzatiopryna → 6-merkaptopuryna (6-MP)\n6-MP jest metabolizowana przez OKSYDAZĘ KSANTYNOWĄ\n\nAllopurynol HAMUJE oksydazę ksantynową!\n→ 6-MP nie jest rozkładana\n→ Gromadzi się → TOKSYCZNOŚĆ!\n\n💊 Zasada: zmniejsz azatioprynę o 75% (zostaje 25% dawki!)\n\nObjawy toksyczności 6-MP:\n• Supresja szpiku (pancytopenia)\n• Hepatotoksyczność\n• Nudności, wymioty\n\nMnemonik: "Allo + Aza = Alarmujące 75% redukcji"',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-054',
      text: 'Który z poniższych leków NIE wpływa bezpośrednio na syntezę nukleotydów?',
      options: [
        { id: 'a', text: 'Metotreksat' },
        { id: 'b', text: '5-fluorouracyl' },
        { id: 'c', text: 'Allopurynol' },
        { id: 'd', text: 'Hydroksymocznik' },
        { id: 'e', text: 'Kwas mykofenolowy' }
      ],
      correctOptionId: 'c',
      explanation: '💊 Allopurynol = wpływa na KATABOLIZM, nie syntezę!\n\nPorównanie:\n\n✅ SYNTEZA:\n• Metotreksat → blokuje DHFR → brak THF → brak puryn i dTMP\n• 5-FU → blokuje syntazę tymidylanową → brak dTMP\n• Hydroksymocznik → blokuje RNR → brak dNTP\n• Kwas mykofenolowy → blokuje dehydrogenazę IMP → brak GMP\n\n❌ KATABOLIZM:\n• Allopurynol → blokuje oksydazę ksantynową → mniej kwasu moczowego\n\n💡 Allopurynol nie wpływa na PRODUKCJĘ nukleotydów, tylko na ich ROZPAD!',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-055',
      text: 'Pacjentka z RZS otrzymuje metotreksat. Jaki jest mechanizm działania tego leku?',
      options: [
        { id: 'a', text: 'Hamowanie oksydazy ksantynowej' },
        { id: 'b', text: 'Hamowanie reduktazy dihydrofolianowej' },
        { id: 'c', text: 'Hamowanie reduktazy rybonukleotydowej' },
        { id: 'd', text: 'Hamowanie syntetazy PRPP' },
        { id: 'e', text: 'Hamowanie syntazy CTP' }
      ],
      correctOptionId: 'b',
      explanation: '💊 Metotreksat = inhibitor REDUKTAZY DIHYDROFOLIANOWEJ (DHFR)!\n\nMechanizm:\n1. DHFR normalnie: DHF → THF (przy użyciu NADPH)\n2. MTX blokuje DHFR → brak regeneracji THF\n3. Bez THF → brak jednostek C1\n4. → Brak syntezy puryn de novo (C2, C8)\n5. → Brak syntezy dTMP (metylacja)\n\n💊 Zastosowania metotreksatu:\n• RZS (reumatoidalne zapalenie stawów) - małe dawki\n• Nowotwory - duże dawki\n• Łuszczyca\n• Ciąża ektopowa\n\n⚠️ Toksyczność: supresja szpiku, hepatotoksyczność\n💊 Ratunek: leukoworyna (kwas folinowy) - omija DHFR!',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-056',
      text: 'Pacjent z niedokrwistością sierpowatokrwinkową otrzymuje hydroksymocznik. Jaki jest główny mechanizm terapeutyczny tego leku w tej chorobie?',
      options: [
        { id: 'a', text: 'Zmniejszenie produkcji hemoglobiny S' },
        { id: 'b', text: 'Zwiększenie produkcji hemoglobiny płodowej (HbF)' },
        { id: 'c', text: 'Zmniejszenie liczby erytrocytów' },
        { id: 'd', text: 'Zwiększenie elastyczności błony erytrocytów' },
        { id: 'e', text: 'Zmniejszenie lepkości krwi' }
      ],
      correctOptionId: 'b',
      explanation: '🩸 Hydroksymocznik w SCD → ZWIĘKSZA HbF!\n\nMechanizm (nie do końca poznany):\n1. Hydroksymocznik hamuje RNR\n2. Aktywacja genów γ-globiny\n3. ⬆️ Produkcja HbF (α2γ2)\n4. HbF NIE polimeryzuje z HbS!\n5. Mniej kryzysów sierpowatych\n\nKorzyści w SCD:\n• ⬇️ Częstość bolesnych kryzysów\n• ⬇️ Potrzeba transfuzji\n• ⬇️ Hospitalizacje\n• ⬆️ Jakość życia\n\n⚠️ PUŁAPKA: "zmniejsza HbF" = FAŁSZ!\nHydroxyurea ZWIĘKSZA HbF!',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-057',
      text: 'Końcowym produktem katabolizmu pirymidyn u człowieka jest:',
      options: [
        { id: 'a', text: 'Kwas moczowy' },
        { id: 'b', text: 'β-alanina i β-aminoizomaślan' },
        { id: 'c', text: 'Amoniak i mocznik' },
        { id: 'd', text: 'Ksantyna' },
        { id: 'e', text: 'Hipoksantyna' }
      ],
      correctOptionId: 'b',
      explanation: '🔄 Katabolizm PIRYMIDYN → β-aminokwasy!\n\n📊 Produkty końcowe:\n• Cytozyna/Uracyl → β-ALANINA + CO2 + NH3\n• Tymina → β-AMINOIZOMAŚLAN + CO2 + NH3\n\n💡 Klinicznie:\n• β-aminoizomaślan ⬆️ w białaczce\n• β-aminoizomaślan ⬆️ po radioterapii\n• 25% Azjatów ma konstytutywnie podwyższony poziom\n\n⚠️ RÓŻNICA:\n• PURYNY → kwas moczowy (słabo rozpuszczalny → dna!)\n• PIRYMIDYNY → β-aminokwasy (dobrze rozpuszczalne → mało chorób!)\n\nMnemonik: "Puryny = Podagra, Pirymidyny = β-aminokwasy"',
      topic: 'S8-PYR'
    },
  {
      id: 'bcv-s8-058',
      text: 'W biosyntezie nukleotydów, asparaginian dostarcza:',
      options: [
        { id: 'a', text: 'Tylko atomów do pierścienia purynowego' },
        { id: 'b', text: 'Tylko atomów do pierścienia pirymidynowego' },
        { id: 'c', text: 'Atomów zarówno do puryn jak i pirymidyn' },
        { id: 'd', text: 'Grupy aminowej przy konwersji IMP→GMP' },
        { id: 'e', text: 'Grupy karbonylowej przy konwersji UTP→CTP' }
      ],
      correctOptionId: 'c',
      explanation: '🧬 Asparaginian = donor dla PURYN i PIRYMIDYN!\n\n📊 PURYNY:\n• Asp → N1 pierścienia\n• Asp → grupa aminowa przy IMP→AMP\n\n📊 PIRYMIDYNY:\n• Asp → C4, C5, C6, N1 pierścienia (CAŁA RESZTA!)\n\n💡 Asp jest bardzo "hojny":\n• W purynach daje 1 atom (N1)\n• W pirymidynach daje 4 atomy (prawie cały pierścień!)\n\n⚠️ Pułapki:\n• D - do GMP potrzeba GLUTAMINY, nie Asp\n• E - do CTP potrzeba GLUTAMINY, nie Asp',
      topic: 'S8-PUR'
    },
  {
      id: 'bcv-s8-059',
      text: 'Pacjent z ostrą białaczką limfoblastyczną otrzymuje L-asparaginazę. Jaki jest mechanizm działania tego enzymu?',
      options: [
        { id: 'a', text: 'Hamowanie syntezy pirymidyn' },
        { id: 'b', text: 'Rozkład asparaginy, której komórki nowotworowe nie mogą syntetyzować' },
        { id: 'c', text: 'Hamowanie oksydazy ksantynowej' },
        { id: 'd', text: 'Aktywacja apoptozy przez p53' },
        { id: 'e', text: 'Hamowanie reduktazy rybonukleotydowej' }
      ],
      correctOptionId: 'b',
      explanation: '💊 L-asparaginaza = rozkłada ASPARAGINĘ!\n\nMechanizm:\n1. Normalne komórki: syntetyzują własną asparaginę\n2. Komórki ALL: NIE mają syntetazy asparaginy!\n3. L-asparaginaza rozkłada asparaginę we krwi\n4. Komórki ALL głodują → apoptoza!\n\nL-asparagina → kwas asparaginowy + NH3\n\n💊 Wskazanie: ALL (ostra białaczka limfoblastyczna)\n\n⚠️ Działania niepożądane:\n• Reakcje alergiczne (białko bakteryjne!)\n• Zaburzenia krzepnięcia\n• Pancreatitis\n• Hiperglikemia',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-060',
      text: 'Który z poniższych stanów będzie powodował ZMNIEJSZENIE stężenia kwasu moczowego we krwi?',
      options: [
        { id: 'a', text: 'Zespół Lescha-Nyhana' },
        { id: 'b', text: 'Chemioterapia nowotworów' },
        { id: 'c', text: 'Ksantynuria' },
        { id: 'd', text: 'Nadużywanie alkoholu' },
        { id: 'e', text: 'Choroba von Gierkego' }
      ],
      correctOptionId: 'c',
      explanation: '📉 Ksantynuria = NISKI kwas moczowy!\n\nPrzyczyna: brak oksydazy ksantynowej\n• Hipoksantyna → ❌ → Kwas moczowy\n• Ksantyna → ❌ → Kwas moczowy\n\nSkutki:\n• ⬇️⬇️ Kwas moczowy (prawie nieoznaczalny!)\n• ⬆️ Ksantyna i hipoksantyna w moczu\n• 💎 Kamienie ksantynowe (ksantyna słabo rozpuszczalna)\n\n⚠️ Wszystkie pozostałe → ZWIĘKSZAJĄ kwas moczowy:\n• Lesch-Nyhan → nadprodukcja\n• Chemioterapia → rozpad komórek (tumor lysis)\n• Alkohol → kwasica + nadprodukcja\n• Von Gierke → więcej PRPP',
      topic: 'S8-URIC'
    },
  {
      id: 'bcv-s8-061',
      text: 'Fosforybozylotransferaza adeninowa (APRT) katalizuje:',
      options: [
        { id: 'a', text: 'Adenina + PRPP → AMP' },
        { id: 'b', text: 'Adenozyna + ATP → AMP + ADP' },
        { id: 'c', text: 'Hipoksantyna + PRPP → IMP' },
        { id: 'd', text: 'AMP + ATP → 2 ADP' },
        { id: 'e', text: 'Guanina + PRPP → GMP' }
      ],
      correctOptionId: 'a',
      explanation: '🔄 APRT = droga odzysku ADENINY!\n\nReakcja: Adenina + PRPP → AMP + PPi\n\n⚠️ ROZRÓŻNIENIE enzymów odzysku:\n• APRT = Adenina → AMP (tylko adenina!)\n• HGPRT = Hipoksantyna → IMP ORAZ Guanina → GMP\n\nMnemonik:\n• "APRT = Adenina-Preferująca Rybozylotransferaza"\n• "HGPRT = Hipoksantyna + Guanina PRzez Transferazę"\n\n💡 Niedobór APRT → kamica moczowa z 2,8-dihydroksyadeniny\n(rzadszy niż niedobór HGPRT, ale też powoduje kamicę!)',
      topic: 'S8-DRUG'
    },
  {
      id: 'bcv-s8-062',
      text: 'Kolchicyna stosowana w leczeniu ostrego napadu dny moczanowej działa przez:',
      options: [
        { id: 'a', text: 'Hamowanie syntezy kwasu moczowego' },
        { id: 'b', text: 'Zwiększanie wydalania kwasu moczowego' },
        { id: 'c', text: 'Hamowanie fagocytozy kryształów moczanu przez neutrofile' },
        { id: 'd', text: 'Rozpuszczanie kryształów moczanu w stawach' },
        { id: 'e', text: 'Hamowanie oksydazy ksantynowej' }
      ],
      correctOptionId: 'c',
      explanation: '💊 Kolchicyna = PRZECIWZAPALNA, nie obniża kwas moczowy!\n\nMechanizm:\n1. Kolchicyna wiąże się z tubuliną\n2. Blokuje polimeryzację mikrotubul\n3. Neutrofile nie mogą migrować do stawu\n4. Blokada fagocytozy kryształów\n5. ⬇️ Reakcja zapalna = ⬇️ ból!\n\n⚠️ WAŻNE:\n• Kolchicyna NIE obniża poziomu kwasu moczowego!\n• Działa na OBJAWY (zapalenie), nie przyczynę\n• Do długoterminowej kontroli: allopurynol!\n\nDziałania niepożądane: biegunka, nudności (toksyczność tubulinowa)',
      topic: 'S8-DRUG'
    }
];

// =============================================================================
// SEMINARIUM 9 - HEM I PORFIRYNY
// =============================================================================

export const BIOCHEM_VALKYRIA_SEM9: Omit<Question, 'subject'>[] = [
  {
    id: 'bcv-s9-001',
    text: 'Syntaza kwasu δ-aminolewulinowego (ALAS) katalizuje reakcję kondensacji:',
    options: [
      { id: 'a', text: 'dwóch cząsteczek glicyny' },
      { id: 'b', text: 'glicyny z bursztynylo-CoA' },
      { id: 'c', text: 'glicyny z acetylo-CoA' },
      { id: 'd', text: 'dwóch cząsteczek ALA' },
      { id: 'e', text: 'porfobilinogenu z glicyną' }
    ],
    correctOptionId: 'b',
    explanation: '🎯 ALAS = "A" jak Amino + "LA" jak Lewulinowy + "S" jak Syntaza! Łączy GLIcynę z burSZTYnylo-CoA → ALA. Pamiętaj: "Gli-Bursztyn = ALA" 🍬 Koenzymem jest PLP (pochodna wit. B6)!',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-002',
    text: 'Koenzymem syntazy kwasu δ-aminolewulinowego (ALAS) jest:',
    options: [
      { id: 'a', text: 'THF (tetrahydrofolian)' },
      { id: 'b', text: 'NAD⁺' },
      { id: 'c', text: 'FAD' },
      { id: 'd', text: 'PLP (fosforan pirydoksalu)' },
      { id: 'e', text: 'biotyna' }
    ],
    correctOptionId: 'd',
    explanation: '🧪 ALAS potrzebuje PLP (witamina B6)! Mnemonik: "ALAS PLPacze gdy brakuje B6" 😢 PLP jest kluczowy dla reakcji z aminokwasami (tu: glicyna). ⚠️ Pułapka: THF to folian - używany w syntezie nukleotydów, nie hemu!',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-003',
    text: 'Dehydrataza kwasu δ-aminolewulinowego (dehydrataza ALA):',
    options: [
      { id: 'a', text: 'jest zlokalizowana w mitochondrium' },
      { id: 'b', text: 'łączy 4 cząsteczki ALA w porfobilinogen' },
      { id: 'c', text: 'łączy 2 cząsteczki ALA w porfobilinogen' },
      { id: 'd', text: 'jest hamowana przez glukozę' },
      { id: 'e', text: 'zawiera żelazo w centrum aktywnym' }
    ],
    correctOptionId: 'c',
    explanation: '🔗 Dehydrataza ALA = "łącznik dwóch ALA"! 2×ALA → PBG (porfobilinogen). Lokalizacja: CYTOZOL (nie mito!). Zawiera CYNK (nie żelazo!) - dlatego ołów ją hamuje! 🎯 Mnemonik: "2 ALA = 1 PBG"',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-004',
    text: 'W syntezie hemu, enzymami zlokalizowanymi w mitochondrium są:',
    options: [
      { id: 'a', text: 'syntaza ALA i dehydrataza ALA' },
      { id: 'b', text: 'syntaza ALA i ferrochelataza' },
      { id: 'c', text: 'dehydrataza ALA i ferrochelataza' },
      { id: 'd', text: 'dekarboksylaza uroporfirynogenowa i ferrochelataza' },
      { id: 'e', text: 'syntaza uroporfirynogenowa i ferrochelataza' }
    ],
    correctOptionId: 'b',
    explanation: '🏠 Mnemonik: "ALAS i Ferro = MITOchondrialni kumple!" Synteza hemu: START w mito (ALAS) → środek w cytozolu → KONIEC w mito (ferrochelataza). Jak kanapka: 🥪 mito-cyto-mito!',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-005',
    text: 'Ferrochelataza wbudowuje do protoporfiryny IX:',
    options: [
      { id: 'a', text: 'Fe³⁺ (jon żelazowy)' },
      { id: 'b', text: 'Fe²⁺ (jon żelazawy)' },
      { id: 'c', text: 'Mg²⁺' },
      { id: 'd', text: 'Co²⁺' },
      { id: 'e', text: 'zarówno Fe²⁺ jak i Fe³⁺' }
    ],
    correctOptionId: 'b',
    explanation: '🎯 FERROchelataza = FERRO = Fe²⁺ (żelazawy)! Mnemonik: "Ferro-chelataza lubi Fe-TWO (2+)" ✌️ NIE wbudowuje Fe³⁺! To mega ważna pułapka egzaminacyjna! Ferrochelataza może też chelatować Co²⁺ (wit. B12), ale NIE Mg²⁺.',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-006',
    text: 'Wskaż PRAWDZIWE twierdzenie dotyczące regulacji syntezy hemu:',
    options: [
      { id: 'a', text: 'Hem aktywuje syntazę ALA' },
      { id: 'b', text: 'Glukoza indukuje syntezę hemu' },
      { id: 'c', text: 'Hem hamuje syntazę ALA przez ujemne sprzężenie zwrotne' },
      { id: 'd', text: 'Barbiturany hamują syntezę hemu' },
      { id: 'e', text: 'Żelazo hamuje ALAS2' }
    ],
    correctOptionId: 'c',
    explanation: '🛑 "HEM = HAMULEC dla ALAS1!" Hem działa przez ujemne sprzężenie zwrotne. Mnemonik: "Hem i Glukoza = Hamulce ALAS1" 🚗 Natomiast leki (barbiturany), alkohol → INDUKCJA (bo zużywają hem na cytochrom P450)!',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-007',
    text: 'Zatrucie ołowiem powoduje hamowanie:',
    options: [
      { id: 'a', text: 'syntazy ALA' },
      { id: 'b', text: 'dehydratazy ALA i ferrochelatazy' },
      { id: 'c', text: 'oksydazy koproporfirynogenowej' },
      { id: 'd', text: 'reduktazy biliwerdynowej' },
      { id: 'e', text: 'oksygenazy hemowej' }
    ],
    correctOptionId: 'b',
    explanation: '☠️ "Ołów lubi Cynk!" Pb hamuje enzymy zawierające Zn: dehydratazę ALA i ferrochelatazę! Skutek: ↑ALA we krwi/moczu + ↑cynkoprotoporfiryna (ZPP). ⚠️ NIE hamuje ALAS! To częsta pułapka!',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-008',
    text: 'Który z poniższych związków NIE jest induktorem syntezy hemu w wątrobie?',
    options: [
      { id: 'a', text: 'barbiturany' },
      { id: 'b', text: 'etanol' },
      { id: 'c', text: 'glukoza' },
      { id: 'd', text: 'środki owadobójcze' },
      { id: 'e', text: 'kancerogeny' }
    ],
    correctOptionId: 'c',
    explanation: '🍬 GLUKOZA = HAMULEC, nie induktor! Mnemonik: "Glukoza to słodki hamulec dla ALAS1" 🛑 Dlatego w leczeniu napadów porfirii podaje się wlew 10% glukozy! Leki, alkohol, trucizny → indukują (bo potrzebują cytochromu P450).',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-009',
    text: 'Atomy azotu w pierścieniach pirolowych porfiryn pochodzą z:',
    options: [
      { id: 'a', text: 'glutaminy' },
      { id: 'b', text: 'asparaginy' },
      { id: 'c', text: 'glicyny' },
      { id: 'd', text: 'alaniny' },
      { id: 'e', text: 'seryny' }
    ],
    correctOptionId: 'c',
    explanation: '🧬 GLICYNA dostarcza: wszystkie atomy N + część atomów C (mostki metinowe, C-2 pierścieni). Reszta węgli → z bursztynianu (pośrednio z octanu). Mnemonik: "GLI-cyna = GLÓwne źródło N w hemie!"',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-010',
    text: 'Porfobilinogen (PBG) powstaje z:',
    options: [
      { id: 'a', text: '4 cząsteczek ALA' },
      { id: 'b', text: '2 cząsteczek ALA' },
      { id: 'c', text: 'glicyny i bursztynylo-CoA' },
      { id: 'd', text: '4 cząsteczek PBG' },
      { id: 'e', text: 'uroporfirynogenu III' }
    ],
    correctOptionId: 'b',
    explanation: '🔢 2×ALA → 1×PBG (dehydrataza ALA). Potem: 4×PBG → uroporfirynogen III. Kolejność: Gli+Sukcynylo-CoA → ALA → PBG → Uroporfirynogen → Koproporfirynogen → Protoporfiryna → HEM 🩸',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-011',
    text: 'Która z izoform syntazy ALA (ALAS) jest regulowana przez żelazo poprzez element IRE?',
    options: [
      { id: 'a', text: 'ALAS1 (wątrobowa)' },
      { id: 'b', text: 'ALAS2 (erytroidalna)' },
      { id: 'c', text: 'obie izoformy jednakowo' },
      { id: 'd', text: 'żadna z izoform' },
      { id: 'e', text: 'ALAS3' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 ALAS2 = Erytroidalna = regulowana przez ŻELAZO (IRE - Iron Responsive Element)! ALAS1 = wątrobowa = regulowana przez HEM i leki. Mnemonik: "ALAS-2 w erytrocytach potrzebuje Fe-2+ żeby działać!"',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-012',
    text: 'Uroporfirynogen III powstaje przez kondensację:',
    options: [
      { id: 'a', text: '2 cząsteczek porfobilinogenu' },
      { id: 'b', text: '4 cząsteczek porfobilinogenu' },
      { id: 'c', text: '4 cząsteczek ALA' },
      { id: 'd', text: '2 cząsteczek uroporfirynogenu I' },
      { id: 'e', text: 'koproporfirynogenu III z żelazem' }
    ],
    correctOptionId: 'b',
    explanation: '🔄 4×PBG → Uroporfirynogen III (syntaza uroporfirynogenowa). Wydziela się 4×NH₃! Typ III = asymetryczne rozłożenie podstawników (jak w hemie). Typ I = symetryczny (nieprawidłowy).',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-013',
    text: 'Ostra porfiria przerywana (AIP) jest spowodowana niedoborem:',
    options: [
      { id: 'a', text: 'syntazy ALA' },
      { id: 'b', text: 'dehydratazy ALA' },
      { id: 'c', text: 'deaminazy porfobilinogenowej (syntazy uroporfirynogenowej I)' },
      { id: 'd', text: 'dekarboksylazy uroporfirynogenowej' },
      { id: 'e', text: 'ferrochelatazy' }
    ],
    correctOptionId: 'c',
    explanation: '🧠 AIP = Acute Intermittent Porphyria = brak deaminazy PBG! Skutek: ↑↑ALA i ↑↑PBG → toksyczność dla nerwów → bóle brzucha, objawy neuropsychiczne. Mnemonik: "AIP = A I PBG się gromadzi!"',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-014',
    text: 'W ostrej porfirii przerywanej (AIP) obserwuje się:',
    options: [
      { id: 'a', text: 'nadwrażliwość skóry na światło' },
      { id: 'b', text: 'bóle brzucha i objawy neurologiczne' },
      { id: 'c', text: 'pęcherze na skórze' },
      { id: 'd', text: 'brązową pigmentację skóry' },
      { id: 'e', text: 'bliznowacenie skóry' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ AIP = OSTRE objawy neurowisceralne! ALA i PBG są toksyczne dla nerwów (hamują ATPazę). Skutek: bóle brzucha + objawy neuropsychiczne. BEZ objawów skórnych! Porfirie skórne = późniejsze etapy szlaku.',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-015',
    text: 'Porfiria skórna późna jest spowodowana niedoborem:',
    options: [
      { id: 'a', text: 'syntazy ALA' },
      { id: 'b', text: 'deaminazy PBG' },
      { id: 'c', text: 'dekarboksylazy uroporfirynogenowej' },
      { id: 'd', text: 'oksydazy protoporfirynogenowej' },
      { id: 'e', text: 'ferrochelatazy' }
    ],
    correctOptionId: 'c',
    explanation: '☀️ Porfiria skórna późna = defekt DEKarboksylazy UROporfirynogenowej! Gromadzi się uroporfiryna → nadwrażliwość na światło (400nm) → pęcherze, blizny na skórze. Może być dziedziczna lub nabyta (alkohol, estrogeny).',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-016',
    text: 'W leczeniu napadu ostrej porfirii stosuje się:',
    options: [
      { id: 'a', text: 'barbiturany' },
      { id: 'b', text: 'alkohol etylowy' },
      { id: 'c', text: 'heminę i wlew glukozy' },
      { id: 'd', text: 'flebotomię' },
      { id: 'e', text: 'naświetlanie UV' }
    ],
    correctOptionId: 'c',
    explanation: '💉 Leczenie napadu: HEMINA i.v. + GLUKOZA 10% i.v.! Dlaczego? Hem i glukoza HAMUJĄ ALAS1 → mniej ALA/PBG. ⚠️ UNIKAĆ: barbituranów, alkoholu, głodówki - bo INDUKUJĄ ALAS1!',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-017',
    text: 'Czynnikiem mogącym wywołać napad porfirii NIE jest:',
    options: [
      { id: 'a', text: 'alkohol' },
      { id: 'b', text: 'barbiturany' },
      { id: 'c', text: 'głodówka' },
      { id: 'd', text: 'glukoza' },
      { id: 'e', text: 'infekcje' }
    ],
    correctOptionId: 'd',
    explanation: '🍬 GLUKOZA = OCHRONA, nie wywołuje napadu! Hamuje ALAS1. Wywołują napad: alkohol, leki (barbiturany), głodówka, infekcje, stres, zabiegi chirurgiczne. Mnemonik: "Glukoza to słodka ochrona przed porfirią!"',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-018',
    text: 'Porfiryny wykazują silną czerwoną fluorescencję po naświetleniu światłem:',
    options: [
      { id: 'a', text: 'widzialnym (czerwonym)' },
      { id: 'b', text: 'ultrafioletowym (UV)' },
      { id: 'c', text: 'podczerwonym' },
      { id: 'd', text: 'rentgenowskim' },
      { id: 'e', text: 'gamma' }
    ],
    correctOptionId: 'b',
    explanation: '🔦 Porfiryny pochłaniają UV (szczególnie ~400nm = pasmo Soreta) i emitują CZERWONĄ fluorescencję! Wykorzystanie: diagnostyka porfirii + fototerapia nowotworów (porfiryny gromadzą się w guzach → laser → wolne rodniki → śmierć komórek).',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-019',
    text: 'W porfirii mieszanej defekt dotyczy:',
    options: [
      { id: 'a', text: 'syntazy ALA' },
      { id: 'b', text: 'deaminazy PBG' },
      { id: 'c', text: 'dekarboksylazy uroporfirynogenowej' },
      { id: 'd', text: 'oksydazy protoporfirynogenowej' },
      { id: 'e', text: 'ferrochelatazy' }
    ],
    correctOptionId: 'd',
    explanation: '🔀 Porfiria MIESZANA = defekt oksydazy PROTOporfirynogenowej. Dlatego ma MIESZANE objawy: neurowisceralne (jak AIP) + skórne (nadwrażliwość na światło). "Mieszana = wszystko po trochu!"',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-020',
    text: 'Pierwszym produktem katabolizmu hemu jest:',
    options: [
      { id: 'a', text: 'bilirubina' },
      { id: 'b', text: 'biliwerdyna' },
      { id: 'c', text: 'urobilinogen' },
      { id: 'd', text: 'sterkobilinogen' },
      { id: 'e', text: 'mezobilinogen' }
    ],
    correctOptionId: 'b',
    explanation: '💚 Hem → BILIWERDYNA (zielona!) → bilirubina (żółta). Oksygenaza hemowa otwiera pierścień hemu i uwalnia CO + Fe²⁺. Mnemonik: "Bili-WERD-yna = pierWSZa = ZIELONA jak WERDura!"',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-021',
    text: 'Oksygenaza hemowa w procesie katabolizmu hemu uwalnia:',
    options: [
      { id: 'a', text: 'CO₂ i Fe³⁺' },
      { id: 'b', text: 'CO i Fe²⁺' },
      { id: 'c', text: 'O₂ i Fe²⁺' },
      { id: 'd', text: 'H₂O i Fe³⁺' },
      { id: 'e', text: 'NH₃ i Fe²⁺' }
    ],
    correctOptionId: 'b',
    explanation: '💨 Oksygenaza hemowa: Hem + O₂ + NADPH → Biliwerdyna + CO + Fe²⁺. CO to endogenny gazotransmiter! Uwolnione Fe²⁺ wraca do puli żelaza. Mnemonik: "Hem oddaje CO jak spaliny!"',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-022',
    text: 'Bilirubina niesprzężona (wolna, pośrednia):',
    options: [
      { id: 'a', text: 'jest rozpuszczalna w wodzie' },
      { id: 'b', text: 'przechodzi do moczu' },
      { id: 'c', text: 'jest transportowana z albuminą' },
      { id: 'd', text: 'jest związana z kwasem glukuronowym' },
      { id: 'e', text: 'jest wydalana bezpośrednio z żółcią' }
    ],
    correctOptionId: 'c',
    explanation: '🚕 Bilirubina NIESPRZĘŻONA = WOLNA = POŚREDNIA → jedzie "taksówką" = ALBUMINA! Jest NIEROZPUSZCZALNA w wodzie, NIE przechodzi do moczu, jest TOKSYCZNA dla mózgu (kernicterus u noworodków)!',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-023',
    text: 'Enzym odpowiedzialny za sprzęganie bilirubiny z kwasem glukuronowym to:',
    options: [
      { id: 'a', text: 'oksygenaza hemowa' },
      { id: 'b', text: 'reduktaza biliwerdynowa' },
      { id: 'c', text: 'UDP-glukuronylotransferaza (UGT1A1)' },
      { id: 'd', text: 'ligandyna' },
      { id: 'e', text: 'dehydrogenaza alkoholowa' }
    ],
    correctOptionId: 'c',
    explanation: '🔗 UGT1A1 = UDP-Glukuronylotransferaza sprzęga bilirubinę z kwasem glukuronowym! Powstaje DIGLUKURONID bilirubiny = bilirubina SPRZĘŻONA = BEZPOŚREDNIA (rozpuszczalna, wydalana z żółcią).',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-024',
    text: 'Bilirubina sprzężona (bezpośrednia):',
    options: [
      { id: 'a', text: 'jest nierozpuszczalna w wodzie' },
      { id: 'b', text: 'jest transportowana z albuminą' },
      { id: 'c', text: 'nie przechodzi do moczu' },
      { id: 'd', text: 'jest rozpuszczalna w wodzie i wydalana z żółcią' },
      { id: 'e', text: 'jest toksyczna dla mózgu' }
    ],
    correctOptionId: 'd',
    explanation: '💧 Bilirubina SPRZĘŻONA = BEZPOŚREDNIA = z kwasem glukuronowym = ROZPUSZCZALNA w wodzie! Może przejść do moczu (ciemny mocz w żółtaczce). Jest wydalana z żółcią do jelit.',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-025',
    text: 'Kernicterus (żółtaczka jąder podkorowych) jest spowodowany:',
    options: [
      { id: 'a', text: 'wzrostem bilirubiny sprzężonej' },
      { id: 'b', text: 'wzrostem bilirubiny niesprzężonej przekraczającej barierę krew-mózg' },
      { id: 'c', text: 'niedoborem urobilinogenu' },
      { id: 'd', text: 'nadmiarem sterkobiliny' },
      { id: 'e', text: 'spadkiem bilirubiny całkowitej' }
    ],
    correctOptionId: 'b',
    explanation: '🧠☠️ KERNICTERUS = toksyczność bilirubiny NIESPRZĘŻONEJ dla mózgu noworodka! Bil. niesprzężona jest lipofilna → przechodzi przez barierę krew-mózg → uszkadza jądra podstawy. Dlatego hemoliza u noworodków jest groźna!',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-026',
    text: 'Ligandyna w wątrobie:',
    options: [
      { id: 'a', text: 'sprzęga bilirubinę z kwasem glukuronowym' },
      { id: 'b', text: 'transportuje bilirubinę w osoczu' },
      { id: 'c', text: 'ułatwia wychwyt bilirubiny przez hepatocyty' },
      { id: 'd', text: 'redukuje biliwerdynę do bilirubiny' },
      { id: 'e', text: 'utlenia bilirubinę do biliwerdyny' }
    ],
    correctOptionId: 'c',
    explanation: '🚪 LIGANDYNA = "bramkarz hepatocytu" - ułatwia WYCHWYT bilirubiny z krwi do komórki wątrobowej. Tworzy kompleks z bilirubiną wewnątrz hepatocytu. Nie myl z: albuminą (transport w krwi) i UGT1A1 (sprzęganie)!',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-027',
    text: 'Urobilinogen powstaje w:',
    options: [
      { id: 'a', text: 'wątrobie' },
      { id: 'b', text: 'śledzionie' },
      { id: 'c', text: 'jelitach pod wpływem bakterii' },
      { id: 'd', text: 'nerkach' },
      { id: 'e', text: 'szpiku kostnym' }
    ],
    correctOptionId: 'c',
    explanation: '🦠 UROBILINOGEN powstaje w JELITACH! Bakterie jelitowe: odcinają kwas glukuronowy od bilirubiny → redukują ją do mezobilirubiny → mezobilinogenu → sterkobilinogenu. Część wraca do wątroby (krążenie wątrobowo-jelitowe) lub idzie do moczu.',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-028',
    text: 'Barwniki nadające kałowi brązową barwę to:',
    options: [
      { id: 'a', text: 'bilirubina sprzężona' },
      { id: 'b', text: 'bilirubina niesprzężona' },
      { id: 'c', text: 'sterkobilina i urobilina' },
      { id: 'd', text: 'biliwerdyna' },
      { id: 'e', text: 'hemina' }
    ],
    correctOptionId: 'c',
    explanation: '💩 Barwa kału = STERKOBILINA + mezobilina + urobilina! Powstają przez utlenienie bilinogenów (sterkobilinogen → sterkobilina). Brak barwników = biały/gliniany kał (żółtaczka mechaniczna - nie ma dopływu żółci).',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-029',
    text: 'Dzienne wydalanie urobilinogenu z moczem wynosi prawidłowo:',
    options: [
      { id: 'a', text: '0 mg (nie powinien być obecny)' },
      { id: 'b', text: '1-4 mg' },
      { id: 'c', text: '10-20 mg' },
      { id: 'd', text: '50-100 mg' },
      { id: 'e', text: '>200 mg' }
    ],
    correctOptionId: 'b',
    explanation: '💧 Prawidłowo: 1-4 mg/dobę urobilinogenu w moczu. ↑ w żółtaczce hemolitycznej (więcej bilirubiny → więcej urobilinogenu). ↓ lub brak w żółtaczce mechanicznej (żółć nie dociera do jelit).',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-030',
    text: 'Około 85% hemu w organizmie pochodzi z:',
    options: [
      { id: 'a', text: 'mioglobiny' },
      { id: 'b', text: 'cytochromów' },
      { id: 'c', text: 'hemoglobiny' },
      { id: 'd', text: 'katalazy' },
      { id: 'e', text: 'peroksydazy' }
    ],
    correctOptionId: 'c',
    explanation: '🩸 HEMOGLOBINA = ~85% całego hemu w organizmie! Reszta: mioglobina (3%), cytochromy, katalaza, peroksydaza (~1%). Dziennie rozpada się ~6g hemoglobiny (erytrocyty żyją ~120 dni).',
    topic: 'S9-BILI'
  },
  {
    id: 'bcv-s9-031',
    text: 'W żółtaczce hemolitycznej obserwuje się:',
    options: [
      { id: 'a', text: 'wzrost bilirubiny sprzężonej i obecność bilirubiny w moczu' },
      { id: 'b', text: 'wzrost bilirubiny niesprzężonej i brak bilirubiny w moczu' },
      { id: 'c', text: 'odbarwiony kał i ciemny mocz' },
      { id: 'd', text: 'znaczny wzrost ALP i GGTP' },
      { id: 'e', text: 'spadek urobilinogenu w moczu' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 Żółtaczka HEMOLITYCZNA: ↑↑bil. NIESPRZĘŻONA (rozpada się dużo RBC) + brak bil. w moczu (niesprzężona nie przechodzi!) + ↑urobilinogen w moczu + CIEMNY kał (więcej barwników). LDH↑, żelazo↑.',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-032',
    text: 'Odbarwiony (gliniany) kał jest charakterystyczny dla żółtaczki:',
    options: [
      { id: 'a', text: 'hemolitycznej' },
      { id: 'b', text: 'miąższowej we wczesnym stadium' },
      { id: 'c', text: 'mechanicznej (zastoinowej)' },
      { id: 'd', text: 'noworodkowej fizjologicznej' },
      { id: 'e', text: 'w zespole Gilberta' }
    ],
    correctOptionId: 'c',
    explanation: '⬜ Żółtaczka MECHANICZNA = zatkane drogi żółciowe → żółć NIE dociera do jelit → brak sterkobiliny → ODBARWIONY kał! Mnemonik: "Mechaniczna = Martwy kał (biały), Mocz ciemny, Missing urobilinogen"',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-033',
    text: 'W żółtaczce mechanicznej stwierdza się:',
    options: [
      { id: 'a', text: 'zwiększone wydalanie urobilinogenu w moczu' },
      { id: 'b', text: 'wzrost aktywności LDH' },
      { id: 'c', text: 'wzrost aktywności ALP i GGTP' },
      { id: 'd', text: 'prawidłowe stężenie bilirubiny sprzężonej' },
      { id: 'e', text: 'ciemny kał' }
    ],
    correctOptionId: 'c',
    explanation: '🚧 Żółtaczka MECHANICZNA: ↑↑↑bil. SPRZĘŻONA + ↑↑↑ALP + ↑↑↑GGTP (enzymy cholestazy) + bilirubina w moczu (ciemny) + BRAK urobilinogenu + odbarwiony kał. Przyczyny: kamica, rak trzustki, guz Vatera.',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-034',
    text: 'W żółtaczce miąższowej (wątrobowej) stwierdza się:',
    options: [
      { id: 'a', text: 'tylko wzrost bilirubiny niesprzężonej' },
      { id: 'b', text: 'tylko wzrost bilirubiny sprzężonej' },
      { id: 'c', text: 'wzrost obu frakcji bilirubiny i aktywności ALT/AST' },
      { id: 'd', text: 'prawidłową aktywność transaminaz' },
      { id: 'e', text: 'brak bilirubiny w moczu' }
    ],
    correctOptionId: 'c',
    explanation: '🏚️ Żółtaczka MIĄŻSZOWA: ↑obu frakcji bilirubiny! Początkowo ↑sprzężona (uszkodzone hepatocyty nie wydalają), potem ↑niesprzężona (spadek UGT1A1). ↑↑ALT, AST (enzymy "wyciekają" z uszkodzonych hepatocytów). Bilirubina w moczu (+).',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-035',
    text: 'Zespół Gilberta charakteryzuje się:',
    options: [
      { id: 'a', text: 'całkowitym brakiem UGT1A1' },
      { id: 'b', text: 'łagodną hiperbilirubinemią niesprzężoną' },
      { id: 'c', text: 'ciężką żółtaczką wymagającą transfuzji wymiennej' },
      { id: 'd', text: 'wzrostem bilirubiny sprzężonej' },
      { id: 'e', text: 'upośledzeniem wydalania bilirubiny do żółci' }
    ],
    correctOptionId: 'b',
    explanation: '😊 Gilbert = ŁAGODNY defekt UGT1A1 (lub wychwytu). Łagodna ↑bil. niesprzężona, nasila się przy stresie/głodówce. Częsty (5-7% populacji), NIE wymaga leczenia! Mnemonik: "Gilbert = Gentle = łagodny"',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-036',
    text: 'Zespół Criglera-Najjara typ I charakteryzuje się:',
    options: [
      { id: 'a', text: 'łagodną hiperbilirubinemią' },
      { id: 'b', text: 'całkowitym brakiem aktywności UGT1A1' },
      { id: 'c', text: 'tworzeniem monoglukuronidu bilirubiny' },
      { id: 'd', text: 'upośledzonym wydalaniem bilirubiny sprzężonej' },
      { id: 'e', text: 'dobrą odpowiedzią na fenobarbital' }
    ],
    correctOptionId: 'b',
    explanation: '☠️ Crigler-Najjar typ I = CAŁKOWITY brak UGT1A1! Bardzo ciężka hiperbilirubinemia niesprzężona od urodzenia → kernicterus → bez leczenia śmierć. Typ II = częściowy defekt, odpowiada na fenobarbital.',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-037',
    text: 'Zespół Dubina-Johnsona charakteryzuje się:',
    options: [
      { id: 'a', text: 'defektem sprzęgania bilirubiny' },
      { id: 'b', text: 'upośledzonym wydalaniem bilirubiny sprzężonej do żółci' },
      { id: 'c', text: 'wzrostem bilirubiny niesprzężonej' },
      { id: 'd', text: 'całkowitym brakiem UGT1A1' },
      { id: 'e', text: 'nadmierną hemolizą' }
    ],
    correctOptionId: 'b',
    explanation: '🚫 Dubin-Johnson = defekt WYDALANIA bil. sprzężonej do żółci (transporter MRP2). Skutek: ↑bil. SPRZĘŻONA. Wątroba ma czarny kolor (gromadzenie melanino-podobnego pigmentu). Łagodny przebieg.',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-038',
    text: 'Która z poniższych cech jest charakterystyczna dla żółtaczki hemolitycznej w porównaniu z mechaniczną?',
    options: [
      { id: 'a', text: 'odbarwiony kał' },
      { id: 'b', text: 'bilirubina w moczu' },
      { id: 'c', text: 'ciemny kał i zwiększony urobilinogen w moczu' },
      { id: 'd', text: 'znaczny wzrost ALP' },
      { id: 'e', text: 'brak urobilinogenu w moczu' }
    ],
    correctOptionId: 'c',
    explanation: '📊 HEMOLITYCZNA vs MECHANICZNA:\n| Cecha | Hemoliza | Mechaniczna |\n|-------|----------|-------------|\n| Kał | CIEMNY | odbarwiony |\n| Urobilinogen | ↑↑ | brak |\n| Bil. w moczu | (-) | (+++) |\n| Główna bil. | niesprzężona | sprzężona |',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-039',
    text: 'W żółtaczce noworodkowej fizjologicznej główną przyczyną hiperbilirubinemii jest:',
    options: [
      { id: 'a', text: 'konflikt serologiczny' },
      { id: 'b', text: 'niedojrzałość układu sprzęgania bilirubiny (UGT1A1)' },
      { id: 'c', text: 'niedrożność dróg żółciowych' },
      { id: 'd', text: 'marskość wątroby' },
      { id: 'e', text: 'zespół Criglera-Najjara' }
    ],
    correctOptionId: 'b',
    explanation: '👶 Żółtaczka FIZJOLOGICZNA noworodka: niedojrzała UGT1A1 (osiąga pełną aktywność ~2-3 tyg. życia) + więcej hemoglobiny do rozłożenia (HbF→HbA) + krótszy czas życia RBC płodu. Zazwyczaj łagodna i przemijająca.',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-040',
    text: 'Hemoglobina A (HbA₁) składa się z:',
    options: [
      { id: 'a', text: '4 łańcuchów α' },
      { id: 'b', text: '2 łańcuchów α i 2 łańcuchów β' },
      { id: 'c', text: '2 łańcuchów α i 2 łańcuchów γ' },
      { id: 'd', text: '2 łańcuchów α i 2 łańcuchów δ' },
      { id: 'e', text: '4 łańcuchów β' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 HbA₁ (96% u dorosłych) = α₂β₂ (2 alfa + 2 beta). HbA₂ (~3%) = α₂δ₂. HbF (płodowa) = α₂γ₂. Mnemonik: "A₁ = Alfa + Beta, A₂ = Alfa + Delta, F = Fetus = alfa + gamma"',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-041',
    text: 'Hemoglobina płodowa (HbF) różni się od HbA tym, że:',
    options: [
      { id: 'a', text: 'ma mniejsze powinowactwo do tlenu' },
      { id: 'b', text: 'silniej wiąże 2,3-BPG' },
      { id: 'c', text: 'ma większe powinowactwo do tlenu' },
      { id: 'd', text: 'nie wiąże tlenu' },
      { id: 'e', text: 'składa się z 4 łańcuchów β' }
    ],
    correctOptionId: 'c',
    explanation: '👶 HbF (α₂γ₂) ma WIĘKSZE powinowactwo do O₂ niż HbA! Dlaczego? Łańcuch γ słabiej wiąże 2,3-BPG (Ser zamiast His). p50 HbF = 20 mmHg vs HbA = 26 mmHg. Dzięki temu płód "kradnie" O₂ od matki przez łożysko!',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-042',
    text: 'Efekt Bohra polega na tym, że:',
    options: [
      { id: 'a', text: 'spadek pH zwiększa powinowactwo hemoglobiny do tlenu' },
      { id: 'b', text: 'spadek pH zmniejsza powinowactwo hemoglobiny do tlenu' },
      { id: 'c', text: 'wzrost temperatury zwiększa powinowactwo do tlenu' },
      { id: 'd', text: '2,3-BPG zwiększa powinowactwo do tlenu' },
      { id: 'e', text: 'spadek pCO₂ zmniejsza powinowactwo do tlenu' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Efekt Bohra: ↓pH (więcej H⁺) → ↓powinowactwo Hb do O₂ → łatwiejsze oddanie O₂ w tkankach! Mnemonik: "Boli (niskie pH) = Bye bye O₂" 👋 W płucach: wysokie pH → Hb chętnie wiąże O₂. Efektu Bohra NIE ma mioglobina!',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-043',
    text: '2,3-bisfosfoglicerynian (2,3-BPG):',
    options: [
      { id: 'a', text: 'zwiększa powinowactwo hemoglobiny do tlenu' },
      { id: 'b', text: 'zmniejsza powinowactwo hemoglobiny do tlenu' },
      { id: 'c', text: 'wiąże się z formą R hemoglobiny' },
      { id: 'd', text: 'nie wpływa na powinowactwo hemoglobiny do tlenu' },
      { id: 'e', text: 'zwiększa powinowactwo mioglobiny do tlenu' }
    ],
    correctOptionId: 'b',
    explanation: '📉 2,3-BPG ZMNIEJSZA powinowactwo Hb do O₂! Wiąże się z formą T (napięta, deoksy) i ją stabilizuje → Hb łatwiej oddaje O₂. Przy hipoksji: ↑2,3-BPG → lepsza dostawa O₂ do tkanek! Stosunek 1:1 z Hb.',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-044',
    text: 'Krzywa dysocjacji hemoglobiny ma kształt:',
    options: [
      { id: 'a', text: 'hiperboliczny' },
      { id: 'b', text: 'sigmoidalny (esowaty)' },
      { id: 'c', text: 'liniowy' },
      { id: 'd', text: 'wykładniczy' },
      { id: 'e', text: 'paraboliczny' }
    ],
    correctOptionId: 'b',
    explanation: '📈 Hb = SIGMOIDALNA (S-kształtna) = kooperatywność! Przyłączenie pierwszego O₂ ułatwia wiązanie kolejnych. Mb = HIPERBOLICZNA (brak kooperatywności, 1 podjednostka). Mnemonik: "Hb = Sigmoidalna jak S, Mb = hiperboliczna jak M...no prawie 😅"',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-045',
    text: 'Mioglobina w porównaniu z hemoglobiną:',
    options: [
      { id: 'a', text: 'ma mniejsze powinowactwo do tlenu' },
      { id: 'b', text: 'ma większe powinowactwo do tlenu' },
      { id: 'c', text: 'jest tetramerem' },
      { id: 'd', text: 'wykazuje efekt Bohra' },
      { id: 'e', text: 'transportuje tlen we krwi' }
    ],
    correctOptionId: 'b',
    explanation: '💪 MIOGLOBINA: monomer (1 łańcuch, 1 hem), WIĘKSZE powinowactwo do O₂ (p50 = 1 mmHg vs 26 mmHg dla Hb), magazynuje O₂ w mięśniach, NIE wykazuje efektu Bohra, krzywa HIPERBOLICZNA. "Mio = Mięsień = Magazyn O₂"',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-046',
    text: 'Methemoglobina zawiera żelazo w postaci:',
    options: [
      { id: 'a', text: 'Fe²⁺ (żelazawy)' },
      { id: 'b', text: 'Fe³⁺ (żelazowy)' },
      { id: 'c', text: 'Fe⁴⁺' },
      { id: 'd', text: 'wolnego żelaza' },
      { id: 'e', text: 'żelaza związanego z CO' }
    ],
    correctOptionId: 'b',
    explanation: '🚫 METHemoglobina = Fe³⁺ = NIE WIĄŻE O₂! Met = utleniony stan żelaza. Prawidłowo <1% Hb. Przyczyny↑: azotany, azotyny, leki (dapson, lidokaina). Objaw: sinica "czekoladowa". Leczenie: błękit metylenowy.',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-047',
    text: 'P50 dla hemoglobiny A wynosi około:',
    options: [
      { id: 'a', text: '1 mmHg' },
      { id: 'b', text: '10 mmHg' },
      { id: 'c', text: '26 mmHg' },
      { id: 'd', text: '50 mmHg' },
      { id: 'e', text: '100 mmHg' }
    ],
    correctOptionId: 'c',
    explanation: '📊 p50 = ciśnienie O₂ przy 50% wysyceniu:\n• Mb: ~1 mmHg (bardzo chętnie wiąże O₂)\n• HbF: ~20 mmHg (większe powinowactwo niż HbA)\n• HbA: ~26 mmHg\nNiższe p50 = większe powinowactwo do O₂!',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-048',
    text: 'Forma T (napięta) hemoglobiny:',
    options: [
      { id: 'a', text: 'ma większe powinowactwo do tlenu niż forma R' },
      { id: 'b', text: 'jest formą utlenowaną' },
      { id: 'c', text: 'jest formą odtlenowaną o mniejszym powinowactwie do O₂' },
      { id: 'd', text: 'nie wiąże 2,3-BPG' },
      { id: 'e', text: 'występuje tylko w mioglobinie' }
    ],
    correctOptionId: 'c',
    explanation: '🔒 Forma T = Tense = Napięta = deoksyHb = mniejsze powinowactwo do O₂. Forma R = Relaxed = Rozluźniona = oksyHb = większe powinowactwo. 2,3-BPG stabilizuje formę T. Mnemonik: "T = Trzyma O₂ słabo, R = Radośnie łapie O₂"',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-049',
    text: 'W anemii sierpowatokrwinkowej mutacja w łańcuchu β hemoglobiny polega na:',
    options: [
      { id: 'a', text: 'zamianie Glu na Val' },
      { id: 'b', text: 'zamianie Glu na Lys' },
      { id: 'c', text: 'zamianie Val na Glu' },
      { id: 'd', text: 'delecji łańcucha β' },
      { id: 'e', text: 'fuzji łańcuchów α i β' }
    ],
    correctOptionId: 'a',
    explanation: '🌙 HbS (sierpowata) = Glu→Val w pozycji 6 łańcucha β. Val jest hydrofobowy → polimeryzacja nieutlenowanej HbS → sierpowate krwinki → hemoliza + zatory. HbC = Glu→Lys. Mnemonik: "S jak Sierp = Glu→Val"',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-050',
    text: 'Hemoglobina wiąże maksymalnie:',
    options: [
      { id: 'a', text: '1 cząsteczkę tlenu' },
      { id: 'b', text: '2 cząsteczki tlenu' },
      { id: 'c', text: '4 cząsteczki tlenu' },
      { id: 'd', text: '6 cząsteczek tlenu' },
      { id: 'e', text: '8 cząsteczek tlenu' }
    ],
    correctOptionId: 'c',
    explanation: '🔴 Hb = tetramer (4 podjednostki) = 4 hemy = maksymalnie 4×O₂! Każdy hem wiąże 1 cząsteczkę O₂. Wiązanie jest kooperatywne: pierwszy O₂ ułatwia wiązanie kolejnych (zmiana konformacji T→R).',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-051',
    text: 'Największa pula żelaza w organizmie znajduje się w:',
    options: [
      { id: 'a', text: 'ferrytynie' },
      { id: 'b', text: 'transferynie' },
      { id: 'c', text: 'hemoglobinie' },
      { id: 'd', text: 'mioglobinie' },
      { id: 'e', text: 'cytochromach' }
    ],
    correctOptionId: 'c',
    explanation: '🩸 ~65% Fe w organizmie = HEMOGLOBINA (~2500 mg)! Reszta: ferrytyna/hemosyderyna ~26% (~1000 mg), mioglobina ~3%, cytochromy ~1%, transferyna ~0.1% (tylko 3-4 mg ale KLUCZOWA dla transportu!).',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-052',
    text: 'Żelazo jest wchłaniane głównie w:',
    options: [
      { id: 'a', text: 'żołądku' },
      { id: 'b', text: 'dwunastnicy i górnej części jelita cienkiego' },
      { id: 'c', text: 'jelicie grubym' },
      { id: 'd', text: 'odbytnicy' },
      { id: 'e', text: 'przełyku' }
    ],
    correctOptionId: 'b',
    explanation: '📍 Wchłanianie Fe: DWUNASTNICA + górne jelito cienkie! ~1 mg/dobę (z 10-20 mg w diecie = ~10% wchłaniania). Fe²⁺ (hemowe) wchłania się lepiej niż Fe³⁺ (niehemowe). Wit. C i HCl żołądkowy pomagają (redukują Fe³⁺→Fe²⁺).',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-053',
    text: 'Transferyna:',
    options: [
      { id: 'a', text: 'magazynuje żelazo wewnątrzkomórkowo' },
      { id: 'b', text: 'transportuje żelazo we krwi' },
      { id: 'c', text: 'jest syntetyzowana w śledzionie' },
      { id: 'd', text: 'reguluje wchłanianie żelaza w jelitach' },
      { id: 'e', text: 'jest białkiem ostrej fazy' }
    ],
    correctOptionId: 'b',
    explanation: '🚚 TRANSFERYNA = "taksówka dla żelaza we krwi"! β-1-globulina syntetyzowana w wątrobie, wiąże 2 atomy Fe³⁺. Tylko ~33% wysycona (TIBC). Chroni przed toksycznością wolnego Fe. Nie myl z ferrytyną (magazynowanie)!',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-054',
    text: 'Ferrytyna:',
    options: [
      { id: 'a', text: 'transportuje żelazo we krwi' },
      { id: 'b', text: 'magazynuje żelazo wewnątrz komórek' },
      { id: 'c', text: 'hamuje wchłanianie żelaza' },
      { id: 'd', text: 'jest syntetyzowana w jelitach' },
      { id: 'e', text: 'zawiera żelazo w postaci Fe²⁺' }
    ],
    correctOptionId: 'b',
    explanation: '🏦 FERRYTYNA = "bank żelaza w komórce"! Apoferrytyna (białko) + rdzeń żelazowy (~23% Fe). Stężenie w surowicy odzwierciedla zapasy Fe. ⚠️ Uwaga: ferrytyna to też białko ostrej fazy → ↑ w stanach zapalnych (nieswoiście)!',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-055',
    text: 'Hepcydyna:',
    options: [
      { id: 'a', text: 'zwiększa wchłanianie żelaza w jelitach' },
      { id: 'b', text: 'aktywuje ferroportynę' },
      { id: 'c', text: 'hamuje ferroportynę i zmniejsza dostępność żelaza' },
      { id: 'd', text: 'jest syntetyzowana w nerkach' },
      { id: 'e', text: 'jest zmniejszana przez stany zapalne' }
    ],
    correctOptionId: 'c',
    explanation: '🛡️ HEPCYDYNA = "strażnik żelaza"! Hormon z wątroby, HAMUJE ferroportynę → Fe zostaje uwięzione w enterocytach i makrofagach → mniej Fe we krwi. ↑hepcydyna przy: nadmiarze Fe, zapaleniu. ↓ przy: niedokrwistości, hipoksji.',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-056',
    text: 'TIBC (całkowita zdolność wiązania żelaza) jest zwiększona w:',
    options: [
      { id: 'a', text: 'hemochromatozie' },
      { id: 'b', text: 'niedokrwistości z niedoboru żelaza' },
      { id: 'c', text: 'niedokrwistości hemolitycznej' },
      { id: 'd', text: 'przewlekłych stanach zapalnych' },
      { id: 'e', text: 'po transfuzjach krwi' }
    ],
    correctOptionId: 'b',
    explanation: '📈 ↑TIBC = organizm "desperacko" produkuje więcej transferyny żeby złapać więcej Fe! Typowe dla NIEDOBORU żelaza. ↓TIBC = nadmiar Fe (hemochromatoza), zapalenie, nowotwory. Mnemonik: "TIBC ↑ gdy Iron Badly needed"',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-057',
    text: 'W hemochromatozie pierwotnej:',
    options: [
      { id: 'a', text: 'zmniejszone jest wchłanianie żelaza' },
      { id: 'b', text: 'występuje mutacja genu HFE prowadząca do nadmiernego wchłaniania żelaza' },
      { id: 'c', text: 'niedobór żelaza prowadzi do niedokrwistości' },
      { id: 'd', text: 'leczeniem jest suplementacja żelaza' },
      { id: 'e', text: 'choroba dotyczy głównie kobiet' }
    ],
    correctOptionId: 'b',
    explanation: '🔧 HEMOCHROMATOZA = mutacja HFE → ↑wchłanianie Fe 3-4x (do 4 mg/dobę)! Gromadzenie >20g Fe → uszkodzenie: wątroby (marskość), trzustki (cukrzyca), serca, skóry (brązowa). Częściej mężczyźni (5-10x). Leczenie: UPUSTY krwi!',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-058',
    text: 'Witamina C wpływa na wchłanianie żelaza poprzez:',
    options: [
      { id: 'a', text: 'redukcję Fe³⁺ do Fe²⁺' },
      { id: 'b', text: 'utlenianie Fe²⁺ do Fe³⁺' },
      { id: 'c', text: 'hamowanie ferroportyny' },
      { id: 'd', text: 'wiązanie żelaza w nierozpuszczalne kompleksy' },
      { id: 'e', text: 'zwiększanie syntezy hepcydyny' }
    ],
    correctOptionId: 'a',
    explanation: '🍊 Wit. C = REDUKTOR! Fe³⁺ (słabo wchłanialne) → Fe²⁺ (dobrze wchłanialne). Dlatego: pij sok pomarańczowy do posiłku bogatego w żelazo! Inhibitory wchłaniania: fityniany (zboża), szczawiany, fosforany, taniny (herbata).',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-059',
    text: 'Hemosyderyna:',
    options: [
      { id: 'a', text: 'jest główną formą transportu żelaza we krwi' },
      { id: 'b', text: 'jest formą magazynowania żelaza przy jego nadmiarze' },
      { id: 'c', text: 'jest prekursorem hemoglobiny' },
      { id: 'd', text: 'występuje wyłącznie w erytrocytach' },
      { id: 'e', text: 'jest łatwo mobilizowalna' }
    ],
    correctOptionId: 'b',
    explanation: '📦 HEMOSYDERYNA = "magazyn awaryjny" gdy za dużo Fe! Trudniej mobilizowalna niż ferrytyna. Powstaje z rozpadu ferrytyny. Widoczna jako złogi w tkankach przy przeładowaniu Fe (hemochromatoza, hemosyderoza).',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-060',
    text: 'Dobowy obrót żelaza w organizmie wynosi około:',
    options: [
      { id: 'a', text: '1 mg' },
      { id: 'b', text: '10 mg' },
      { id: 'c', text: '35 mg' },
      { id: 'd', text: '100 mg' },
      { id: 'e', text: '500 mg' }
    ],
    correctOptionId: 'c',
    explanation: '🔄 Obrót Fe = ~35 mg/dobę! Większość to recykling z rozpadających się erytrocytów (makrofagi → transferyna → szpik). Straty = ~1 mg/dobę (złuszczanie nabłonków, mikrostraty krwi) = wchłanianie. System jest bardzo wydajny!',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-061',
    text: 'Wskaż twierdzenia PRAWDZIWE dotyczące syntezy hemu:\nI. Syntaza ALA wymaga PLP jako koenzymu\nII. Dehydrataza ALA jest zlokalizowana w mitochondrium\nIII. Ferrochelataza wbudowuje Fe²⁺ do protoporfiryny IX\nIV. Glukoza hamuje syntazę ALA\nV. Hem aktywuje syntazę ALA',
    options: [
      { id: 'a', text: 'I, II, III' },
      { id: 'b', text: 'I, III, IV' },
      { id: 'c', text: 'II, IV, V' },
      { id: 'd', text: 'I, II, V' },
      { id: 'e', text: 'III, IV, V' }
    ],
    correctOptionId: 'b',
    explanation: '✅ PRAWDZIWE: I (ALAS wymaga PLP), III (ferrochelataza + Fe²⁺), IV (glukoza hamuje ALAS1)\n❌ FAŁSZYWE: II (dehydrataza ALA jest w CYTOZOLU!), V (hem HAMUJE, nie aktywuje ALAS1!)',
    topic: 'S9-HEM'
  },
  {
    id: 'bcv-s9-062',
    text: 'Wskaż twierdzenia PRAWDZIWE dotyczące żółtaczek:\nI. W żółtaczce hemolitycznej dominuje bilirubina niesprzężona\nII. W żółtaczce mechanicznej kał jest odbarwiony\nIII. W żółtaczce miąższowej ALT i AST są prawidłowe\nIV. W żółtaczce mechanicznej urobilinogen w moczu jest zwiększony\nV. Bilirubina niesprzężona nie przechodzi do moczu',
    options: [
      { id: 'a', text: 'I, II, V' },
      { id: 'b', text: 'I, III, IV' },
      { id: 'c', text: 'II, III, IV' },
      { id: 'd', text: 'I, IV, V' },
      { id: 'e', text: 'III, IV, V' }
    ],
    correctOptionId: 'a',
    explanation: '✅ PRAWDZIWE: I (hemoliza → ↑bil. niesprzężona), II (brak żółci w jelitach → brak barwników), V (niesprzężona jest nierozpuszczalna)\n❌ FAŁSZYWE: III (ALT/AST są ↑ w miąższowej!), IV (urobilinogen BRAK w mechanicznej!)',
    topic: 'S9-JAUND'
  },
  {
    id: 'bcv-s9-063',
    text: 'Wskaż twierdzenia PRAWDZIWE dotyczące hemoglobiny:\nI. HbA składa się z łańcuchów α₂β₂\nII. HbF ma mniejsze powinowactwo do tlenu niż HbA\nIII. 2,3-BPG zmniejsza powinowactwo Hb do tlenu\nIV. Efekt Bohra występuje też w mioglobinie\nV. Krzywa dysocjacji Hb ma kształt sigmoidalny',
    options: [
      { id: 'a', text: 'I, II, III' },
      { id: 'b', text: 'I, III, V' },
      { id: 'c', text: 'II, IV, V' },
      { id: 'd', text: 'I, II, IV' },
      { id: 'e', text: 'III, IV, V' }
    ],
    correctOptionId: 'b',
    explanation: '✅ PRAWDZIWE: I (HbA = α₂β₂), III (BPG stabilizuje formę T → ↓powinowactwo), V (sigmoidalna = kooperatywność)\n❌ FAŁSZYWE: II (HbF ma WIĘKSZE powinowactwo!), IV (mioglobina NIE wykazuje efektu Bohra!)',
    topic: 'S9-HB'
  },
  {
    id: 'bcv-s9-064',
    text: 'Wskaż twierdzenia PRAWDZIWE dotyczące metabolizmu żelaza:\nI. Ferrytyna jest białkiem transportującym żelazo we krwi\nII. Hepcydyna hamuje ferroportynę\nIII. Transferyna jest syntetyzowana w wątrobie\nIV. TIBC jest zwiększone w hemochromatozie\nV. Żelazo wchłania się głównie w dwunastnicy',
    options: [
      { id: 'a', text: 'I, II, III' },
      { id: 'b', text: 'II, III, V' },
      { id: 'c', text: 'I, IV, V' },
      { id: 'd', text: 'II, IV, V' },
      { id: 'e', text: 'I, III, IV' }
    ],
    correctOptionId: 'b',
    explanation: '✅ PRAWDZIWE: II (hepcydyna blokuje ferroportynę), III (transferyna z wątroby), V (dwunastnica + górne jelito)\n❌ FAŁSZYWE: I (ferrytyna MAGAZYNUJE, transferyna transportuje!), IV (TIBC jest ZMNIEJSZONE w hemochromatozie!)',
    topic: 'S9-FE'
  },
  {
    id: 'bcv-s9-065',
    text: 'Wskaż twierdzenia PRAWDZIWE dotyczące porfirii:\nI. W AIP występuje defekt deaminazy PBG\nII. Porfiria skórna późna ma objawy neurologiczne\nIII. Barbiturany mogą wywołać napad porfirii\nIV. Glukoza jest stosowana w leczeniu napadu\nV. Porfiryny wykazują czerwoną fluorescencję w UV',
    options: [
      { id: 'a', text: 'I, II, III' },
      { id: 'b', text: 'II, III, IV' },
      { id: 'c', text: 'I, III, IV, V' },
      { id: 'd', text: 'I, II, V' },
      { id: 'e', text: 'III, IV, V' }
    ],
    correctOptionId: 'c',
    explanation: '✅ PRAWDZIWE: I (AIP = brak deaminazy PBG), III (barbiturany indukują ALAS1), IV (glukoza hamuje ALAS1), V (fluorescencja diagnostyczna)\n❌ FAŁSZYWE: II (porfiria skórna późna = objawy SKÓRNE, nie neurologiczne!)',
    topic: 'S9-PORPH'
  },
  {
    id: 'bcv-s9-066',
    text: 'Wskaż twierdzenia PRAWDZIWE dotyczące katabolizmu hemu:\nI. Pierwszym produktem jest biliwerdyna\nII. Oksygenaza hemowa uwalnia CO\nIII. Bilirubina niesprzężona jest rozpuszczalna w wodzie\nIV. UGT1A1 sprzęga bilirubinę z kwasem glukuronowym\nV. Urobilinogen powstaje w wątrobie',
    options: [
      { id: 'a', text: 'I, II, IV' },
      { id: 'b', text: 'I, III, V' },
      { id: 'c', text: 'II, III, IV' },
      { id: 'd', text: 'I, IV, V' },
      { id: 'e', text: 'II, IV, V' }
    ],
    correctOptionId: 'a',
    explanation: '✅ PRAWDZIWE: I (hem → biliwerdyna → bilirubina), II (CO jako gazotransmiter), IV (UGT1A1 = glukuronylotransferaza)\n❌ FAŁSZYWE: III (bil. niesprzężona jest NIEROZPUSZCZALNA!), V (urobilinogen powstaje w JELITACH przez bakterie!)',
    topic: 'S9-BILI'
  }
];

// =============================================================================
// COMBINED EXPORT
// =============================================================================

export const BIOCHEM_VALKYRIA_QUESTIONS: Omit<Question, 'subject'>[] = [
  ...BIOCHEM_VALKYRIA_SEM1,
  ...BIOCHEM_VALKYRIA_SEM2,
  ...BIOCHEM_VALKYRIA_SEM3,
  ...BIOCHEM_VALKYRIA_SEM7,
  ...BIOCHEM_VALKYRIA_SEM8,
  ...BIOCHEM_VALKYRIA_SEM9,
];

export default BIOCHEM_VALKYRIA_QUESTIONS;
