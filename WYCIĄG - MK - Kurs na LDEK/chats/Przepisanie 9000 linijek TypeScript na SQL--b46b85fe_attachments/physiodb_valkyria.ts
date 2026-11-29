/**
 * VALKYRIA - Physiology Question Database (AI-generated / Zenit Labs)
 * 
 * TOPIC CODES:
 * S-1:  Pobudliwość. Mięśnie.
 * S-2:  Homeostaza. Krew.
 * S-3:  Układ nerwowy.
 * S-4:  Receptory.
 * S-5:  Układ oddechowy.
 * S-6:  Układ krążenia.
 * S-7:  Układ wydalniczy.
 * S-8:  Układ pokarmowy.
 * S-9:  Układ wewnątrzwydzielniczy i rozrodczy.
 * CX:   Zaliczenie ćwiczeń.
 * 
 * STRUCTURE:
 * Each question follows the Question interface from types.ts
 * 
 * EXAMPLE FORMAT:
 * {
 *   id: 'physio-valkyria-001',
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
 *   topic: 'S-1: Pobudliwość. Mięśnie.'
 * }
 */

import { Question } from '../../types';

// =============================================================================
// TOPIC CODE MAPPINGS (shared with physiodb_static.ts)
// =============================================================================

export const PHYSIO_VALKYRIA_TOPIC_CODES: Record<string, string> = {
  'S-1': 'Pobudliwość. Mięśnie.',
  'S-2': 'Homeostaza. Krew.',
  'S-3': 'Układ nerwowy.',
  'S-4': 'Receptory.',
  'S-5': 'Układ oddechowy.',
  'S-6': 'Układ krążenia.',
  'S-7': 'Układ wydalniczy.',
  'S-8': 'Układ pokarmowy.',
  'S-9': 'Układ wewnątrzwydzielniczy i rozrodczy.',
  'CX': 'Zaliczenie ćwiczeń.',
};

// =============================================================================
// VALKYRIA QUESTIONS (AI-generated / Zenit Labs)
// =============================================================================

export const PHYSIO_VALKYRIA_QUESTIONS: Question[] = [
  
  // ============================================
  // KONTROLA ŁAKNIENIA I ODŻYWIANIE (800-809)
  // ============================================
  
  {
    id: 'physio-valkyria-001',
    text: 'Gastryna wydzielana przez komórki G ulega zahamowaniu, gdy pH treści żołądkowej spadnie poniżej:',
    options: [
      { id: 'a', text: '5,0' },
      { id: 'b', text: '4,0' },
      { id: 'c', text: '2,0' },
      { id: 'd', text: '3,0' },
      { id: 'e', text: '6,0' }
    ],
    correctOptionId: 'd',
    explanation: 'pH < 3 w antrum → komórki D → somatostatyna ↑ → hamowanie komórek G → gastryna ↓. To klasyczne ujemne sprzężenie zwrotne. pH 4-5 to jeszcze za mało kwaśne, żeby uruchomić ten mechanizm. Przy pH 2 hamowanie już trwa w pełni.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-002',
    text: 'Który hormon jelitowy NIE należy do tej samej rodziny strukturalnej co sekretyna:',
    options: [
      { id: 'a', text: 'VIP' },
      { id: 'b', text: 'GIP' },
      { id: 'c', text: 'Glukagon' },
      { id: 'd', text: 'CCK' },
      { id: 'e', text: 'GLP-1' }
    ],
    correctOptionId: 'd',
    explanation: 'Rodzina sekretyny: sekretyna, VIP, GIP, glukagon, GLP-1, GLP-2. Rodzina gastryny: gastryna i CCK (identyczne ostatnie 5 aminokwasów na końcu C). CCK strukturalnie należy do rodziny gastryny, nie sekretyny!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-003',
    text: 'Sekretyna powoduje wydzielanie soku trzustkowego o:',
    options: [
      { id: 'a', text: 'wysokiej zawartości enzymów i niskim pH' },
      { id: 'b', text: 'niskiej zawartości enzymów i wysokiej zawartości wodorowęglanów' },
      { id: 'c', text: 'wysokiej zawartości enzymów i wodorowęglanów' },
      { id: 'd', text: 'niskiej objętości i wysokiej zawartości lipazy' },
      { id: 'e', text: 'kwaśnym pH i wysokiej zawartości trypsyny' }
    ],
    correctOptionId: 'b',
    explanation: 'Sekretyna działa na komórki przewodów trzustki → sok OBFITY, UBOGI w enzymy, BOGATY w HCO₃⁻. CCK działa na komórki acinus → sok bogaty w enzymy. Podział zadań: sekretyna = neutralizacja, CCK = trawienie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-004',
    text: 'Bodźcem dla wydzielania sekretyny przez komórki S dwunastnicy jest:',
    options: [
      { id: 'a', text: 'obecność tłuszczów w treści jelitowej' },
      { id: 'b', text: 'rozciąganie ściany dwunastnicy' },
      { id: 'c', text: 'spadek pH treści jelitowej poniżej 4,5' },
      { id: 'd', text: 'obecność peptydów w dwunastnicy' },
      { id: 'e', text: 'pobudzenie nerwu błędnego' }
    ],
    correctOptionId: 'c',
    explanation: 'Sekretyna = "hormon ochronny dwunastnicy". Kwaśna treść z żołądka (pH < 4,5) → kom. S → sekretyna → HCO₃⁻ z trzustki → neutralizacja. Tłuszcze i peptydy stymulują głównie CCK, nie sekretynę!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-005',
    text: 'CCK wywiera na motorykę żołądka efekt:',
    options: [
      { id: 'a', text: 'pobudzający - przyspiesza opróżnianie' },
      { id: 'b', text: 'hamujący - zwalnia opróżnianie' },
      { id: 'c', text: 'neutralny - nie wpływa na motorykę' },
      { id: 'd', text: 'pobudzający tylko w fazie głowowej' },
      { id: 'e', text: 'zmienny zależnie od pH' }
    ],
    correctOptionId: 'b',
    explanation: 'CCK HAMUJE motorykę żołądka i spowalnia opróżnianie! Logika: tłuszcze w dwunastnicy → CCK → "zwolnij żołądku, trzustka i żółć potrzebują czasu na trawienie lipidów". To mechanizm ochronny.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-006',
    text: 'Który hormon bezpośrednio kurczy pęcherzyk żółciowy:',
    options: [
      { id: 'a', text: 'sekretyna' },
      { id: 'b', text: 'somatostatyna' },
      { id: 'c', text: 'gastryna' },
      { id: 'd', text: 'GIP' },
      { id: 'e', text: 'CCK' }
    ],
    correctOptionId: 'e',
    explanation: 'CCK = CholeCystoKinina - sama nazwa mówi! Kurczy pęcherzyk żółciowy + rozkurcza zwieracz Oddiego → żółć do dwunastnicy. Gastryna ma słabe podobne działanie (wspólne 5 AA), ale CCK jest głównym hormonem.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-007',
    text: 'Somatostatyna w przewodzie pokarmowym:',
    options: [
      { id: 'a', text: 'pobudza wydzielanie gastryny' },
      { id: 'b', text: 'jest wydzielana przez komórki G' },
      { id: 'c', text: 'działa jako uniwersalny hamulec' },
      { id: 'd', text: 'zwiększa motorykę jelit' },
      { id: 'e', text: 'aktywuje pompę protonową' }
    ],
    correctOptionId: 'c',
    explanation: 'Somatostatyna (SRIF) z komórek D = HAMULEC WSZYSTKIEGO: gastryny, HCl, pepsynogenu, CCK, sekretyny, motoryki, wchłaniania. Działa parakrynnie. pH < 3 → SRIF ↑ → gastryna ↓. Analog: oktreotyd (lek).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-008',
    text: 'GIP (peptyd hamujący czynność żołądka) oprócz hamowania żołądka:',
    options: [
      { id: 'a', text: 'hamuje wydzielanie insuliny' },
      { id: 'b', text: 'pobudza wydzielanie glukagonu' },
      { id: 'c', text: 'pobudza wydzielanie insuliny' },
      { id: 'd', text: 'nie ma innych funkcji' },
      { id: 'e', text: 'kurczy pęcherzyk żółciowy' }
    ],
    correctOptionId: 'c',
    explanation: 'GIP ma też drugą nazwę: glucose-dependent insulinotropic peptide! Węglowodany w jelicie → GIP → insulina ↑. To "przygotowanie" na wchłonięcie glukozy. Efekt inkretynowy (GIP + GLP-1).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-009',
    text: 'Motylina jest wydzielana:',
    options: [
      { id: 'a', text: 'w czasie trawienia posiłku' },
      { id: 'b', text: 'cyklicznie między posiłkami' },
      { id: 'c', text: 'tylko w nocy' },
      { id: 'd', text: 'pod wpływem gastryny' },
      { id: 'e', text: 'w odpowiedzi na tłuszcze' }
    ],
    correctOptionId: 'b',
    explanation: 'Motylina = kontroler MMC (migrating motor complexes). Wydzielana cyklicznie co ~90-120 min MIĘDZY POSIŁKAMI. Funkcja: "sprzątanie" przewodu pokarmowego. Po posiłku (gastryna/CCK) → motylina hamowana, MMC znikają.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-010',
    text: 'VIP w przewodzie pokarmowym powoduje:',
    options: [
      { id: 'a', text: 'skurcz naczyń i zwiększenie HCl' },
      { id: 'b', text: 'rozkurcz naczyń i zmniejszenie HCl' },
      { id: 'c', text: 'skurcz naczyń i zmniejszenie HCl' },
      { id: 'd', text: 'rozkurcz naczyń i zwiększenie HCl' },
      { id: 'e', text: 'nie wpływa na naczynia ani HCl' }
    ],
    correctOptionId: 'b',
    explanation: 'VIP (vasoactive intestinal peptide): ROZSZERZA naczynia (↑ ukrwienie) + HAMUJE HCl. Podobny do sekretyny strukturalnie i funkcjonalnie. Wydzielany przez neurony splotów jelitowych.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-011',
    text: 'Gastryna G-34 różni się od G-17 tym, że:',
    options: [
      { id: 'a', text: 'ma krótszy okres półtrwania' },
      { id: 'b', text: 'silniej pobudza HCl' },
      { id: 'c', text: 'ma dłuższy okres półtrwania' },
      { id: 'd', text: 'jest wydzielana przez inne komórki' },
      { id: 'e', text: 'działa na inne receptory' }
    ],
    correctOptionId: 'c',
    explanation: 'G-34 ("duża") = T½ ~15 min. G-17 ("mała") = T½ ~2-3 min. Obie mają identyczny koniec C (ta sama aktywność!), ale różna długość = różny czas życia. Dłuższy łańcuch = wolniejsza degradacja.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-012',
    text: 'Grelina w odróżnieniu od leptyny:',
    options: [
      { id: 'a', text: 'jest wydzielana przez adipocyty' },
      { id: 'b', text: 'hamuje ośrodek głodu' },
      { id: 'c', text: 'jej stężenie rośnie po posiłku' },
      { id: 'd', text: 'pobudza apetyt' },
      { id: 'e', text: 'zwiększa wydatek energetyczny' }
    ],
    correctOptionId: 'd',
    explanation: 'Grelina (żołądek) = "hormon głodu" - POBUDZA apetyt, stężenie rośnie PRZED posiłkiem. Leptyna (adipocyty) = "hormon sytości" - hamuje głód, stężenie rośnie po posiłku. Przeciwne działanie!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-013',
    text: 'GRP (peptyd uwalniający gastrynę) jest:',
    options: [
      { id: 'a', text: 'hormonem krążącym we krwi' },
      { id: 'b', text: 'neurotransmiterem w neuronach przywspółczulnych' },
      { id: 'c', text: 'enzymem trawiennym' },
      { id: 'd', text: 'produktem komórek okładzinowych' },
      { id: 'e', text: 'inhibitorem gastryny' }
    ],
    correctOptionId: 'b',
    explanation: 'GRP to NEUROTRANSMITER, nie hormon! Nerw błędny → neurony → ACh + GRP → komórki G → gastryna. GRP to pośrednik między n. X a komórkami G w fazie głowowej/żołądkowej wydzielania.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-014',
    text: 'Wspólną cechą strukturalną gastryny i CCK jest:',
    options: [
      { id: 'a', text: 'identyczna długość łańcucha' },
      { id: 'b', text: 'identyczne ostatnie 5 aminokwasów na końcu N' },
      { id: 'c', text: 'identyczne ostatnie 5 aminokwasów na końcu C' },
      { id: 'd', text: 'brak podobieństwa strukturalnego' },
      { id: 'e', text: 'obecność mostków disiarczkowych' }
    ],
    correctOptionId: 'c',
    explanation: 'Gastryna i CCK mają IDENTYCZNE końcowe 5 AA na końcu KARBOKSYLOWYM (C): Gly-Trp-Met-Asp-Phe-NH2. To wyjaśnia częściowo nakładające się działanie (obie mogą pobudzać żołądek i trzustkę).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-015',
    text: 'Głównym bodźcem dla wydzielania CCK jest obecność w dwunastnicy:',
    options: [
      { id: 'a', text: 'węglowodanów prostych' },
      { id: 'b', text: 'kwaśnej treści żołądkowej' },
      { id: 'c', text: 'kwasów tłuszczowych i peptydów' },
      { id: 'd', text: 'wody i elektrolitów' },
      { id: 'e', text: 'błonnika pokarmowego' }
    ],
    correctOptionId: 'c',
    explanation: 'CCK = "hormon tłuszczowo-białkowy". Komórki I stymulowane przez: kwasy tłuszczowe, monoglicerydy, peptydy. NIE przez węglowodany (te stymulują GIP) ani kwaśne pH (to stymuluje sekretynę).',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // KOMÓRKI ŻOŁĄDKA I ICH WYDZIELINY
  // ============================================

  {
    id: 'physio-valkyria-016',
    text: 'Komórki ECL (enterochromaffin-like) wydzielają:',
    options: [
      { id: 'a', text: 'gastrynę' },
      { id: 'b', text: 'pepsynogen' },
      { id: 'c', text: 'somatostatynę' },
      { id: 'd', text: 'histaminę' },
      { id: 'e', text: 'HCl' }
    ],
    correctOptionId: 'd',
    explanation: 'ECL = HISTAMINA. Gastryna/ACh → ECL → histamina → komórki okładzinowe → HCl. ECL to "przekaźnik" między gastryną a produkcją kwasu. Komórki G = gastryna, D = somatostatyna, główne = pepsynogen, okładzinowe = HCl.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-017',
    text: 'Czynnik wewnętrzny (IF) jest wydzielany przez:',
    options: [
      { id: 'a', text: 'komórki główne' },
      { id: 'b', text: 'komórki G' },
      { id: 'c', text: 'komórki dodatkowe' },
      { id: 'd', text: 'komórki D' },
      { id: 'e', text: 'komórki okładzinowe' }
    ],
    correctOptionId: 'e',
    explanation: 'Komórki okładzinowe (parietal cells) wydzielają DWA produkty: HCl + czynnik wewnętrzny (IF). IF niezbędny do wchłaniania B12 w jelicie krętym. Brak IF → niedokrwistość złośliwa.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-018',
    text: 'Komórki główne żołądka są zlokalizowane w:',
    options: [
      { id: 'a', text: 'antrum' },
      { id: 'b', text: 'wpuście' },
      { id: 'c', text: 'trzonie i dnie' },
      { id: 'd', text: 'odźwierniku' },
      { id: 'e', text: 'równomiernie w całym żołądku' }
    ],
    correctOptionId: 'c',
    explanation: 'Komórki główne (pepsynogen) i okładzinowe (HCl, IF) → TRZON i DNO żołądka. Komórki G (gastryna) → ANTRUM. To ważne anatomicznie: gastrynoma w antrum = nadprodukcja gastryny, resekcja trzonu = utrata HCl i IF.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-019',
    text: 'Receptor na komórkach okładzinowych dla histaminy to:',
    options: [
      { id: 'a', text: 'H1' },
      { id: 'b', text: 'H3' },
      { id: 'c', text: 'H4' },
      { id: 'd', text: 'H2' },
      { id: 'e', text: 'M3' }
    ],
    correctOptionId: 'd',
    explanation: 'H2 na komórkach okładzinowych! Histamina → H2 → cAMP ↑ → pompa protonowa ↑ → HCl. H2-blokery (ranitydyna) leczą wrzody. H1 = alergie, M3 = receptor muskarynowy (też na kom. okładzinowych, ale dla ACh).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-020',
    text: 'Receptor muskarynowy na komórkach okładzinowych to:',
    options: [
      { id: 'a', text: 'M1' },
      { id: 'b', text: 'M2' },
      { id: 'c', text: 'M4' },
      { id: 'd', text: 'M5' },
      { id: 'e', text: 'M3' }
    ],
    correctOptionId: 'e',
    explanation: 'M3 na komórkach okładzinowych! ACh z n. X → M3 → IP3/Ca²⁺ → HCl. M2 = serce (bradykardia), M1 = neurony. Pirenzepina (selektywny M1 bloker) też zmniejsza HCl (działa na neurony regulujące).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-021',
    text: 'Śluz ochronny żołądka jest wydzielany przez:',
    options: [
      { id: 'a', text: 'komórki główne' },
      { id: 'b', text: 'komórki okładzinowe' },
      { id: 'c', text: 'komórki G' },
      { id: 'd', text: 'komórki dodatkowe i powierzchniowe śluzowe' },
      { id: 'e', text: 'komórki ECL' }
    ],
    correctOptionId: 'd',
    explanation: 'Śluz = komórki dodatkowe (mucous neck cells w szyjce gruczołów) + komórki śluzowe powierzchni. Prostaglandyny stymulują śluz - dlatego NLPZ (blokują PG) → wrzody! Śluz chroni przed samotrawienie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-022',
    text: 'Komórki D wydzielające somatostatynę są pobudzane przez:',
    options: [
      { id: 'a', text: 'wysokie pH w żołądku' },
      { id: 'b', text: 'niskie pH w żołądku' },
      { id: 'c', text: 'gastrynę' },
      { id: 'd', text: 'histaminę' },
      { id: 'e', text: 'acetylocholinę' }
    ],
    correctOptionId: 'b',
    explanation: 'Niskie pH (< 3) → komórki D → somatostatyna ↑ → hamowanie gastryny (kom. G). To UJEMNE sprzężenie zwrotne: "za dużo kwasu → wyłącz produkcję gastryny". ACh i gastryna raczej hamują kom. D.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-023',
    text: 'Sok żołądkowy jest wydzielany w ilości około:',
    options: [
      { id: 'a', text: '0,5 L/dobę' },
      { id: 'b', text: '1,5 L/dobę' },
      { id: 'c', text: '5 L/dobę' },
      { id: 'd', text: '3 L/dobę' },
      { id: 'e', text: '7 L/dobę' }
    ],
    correctOptionId: 'd',
    explanation: '~3 L/dobę soku żołądkowego. Porównanie: ślina 1,5L, sok trzustkowy 2L, żółć 0,5L, sok jelitowy 1-3L. Łącznie przewód pokarmowy wydziela 7-9L/dobę! Większość jest reabsorbowana.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-024',
    text: 'pH soku żołądkowego wynosi około:',
    options: [
      { id: 'a', text: '3,0' },
      { id: 'b', text: '5,0' },
      { id: 'c', text: '7,0' },
      { id: 'd', text: '2,0' },
      { id: 'e', text: '1,0' }
    ],
    correctOptionId: 'e',
    explanation: 'pH ~1,0 = stężenie H⁺ = 100 mmol/L! Komórki okładzinowe pompują H⁺ przeciw ogromnemu gradientowi (pH krwi 7,4 → pH żołądka 1,0 = różnica milion razy!). Cel: aktywacja pepsynogenu, denaturacja białek, bakteriobójczość.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // HISTAMINA (temat specjalny!)
  // ============================================

  {
    id: 'physio-valkyria-025',
    text: 'Histamina w żołądku jest uwalniana pod wpływem:',
    options: [
      { id: 'a', text: 'somatostatyny' },
      { id: 'b', text: 'sekretyny' },
      { id: 'c', text: 'gastryny i acetylocholiny' },
      { id: 'd', text: 'GIP' },
      { id: 'e', text: 'prostaglandyn' }
    ],
    correctOptionId: 'c',
    explanation: 'Gastryna + ACh → komórki ECL → HISTAMINA → H2 na kom. okładzinowych → HCl. Histamina to "pośrednik" między gastryną a produkcją kwasu. Somatostatyna i prostaglandyny HAMUJĄ wydzielanie histaminy.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-026',
    text: 'Mechanizm działania H2-blokerów polega na:',
    options: [
      { id: 'a', text: 'bezpośrednim hamowaniu pompy protonowej' },
      { id: 'b', text: 'blokowaniu receptora H2 i zmniejszeniu cAMP' },
      { id: 'c', text: 'hamowaniu wydzielania gastryny' },
      { id: 'd', text: 'neutralizacji HCl' },
      { id: 'e', text: 'zwiększeniu wydzielania śluzu' }
    ],
    correctOptionId: 'b',
    explanation: 'H2-blokery (ranitydyna, famotydyna): blokują receptor H2 → brak wzrostu cAMP → pompa protonowa nieaktywowana → mniej HCl. PPI (omeprazol) bezpośrednio blokują pompę. Antacida neutralizują HCl.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-027',
    text: 'Histamina działa na komórki okładzinowe przez szlak:',
    options: [
      { id: 'a', text: 'IP3/Ca²⁺' },
      { id: 'b', text: 'cGMP' },
      { id: 'c', text: 'cAMP' },
      { id: 'd', text: 'tyrozynkinazowy' },
      { id: 'e', text: 'JAK/STAT' }
    ],
    correctOptionId: 'c',
    explanation: 'H2 → białko Gs → adenylaza cyklazy ↑ → cAMP ↑ → PKA → pompa protonowa. Gastryna i ACh działają przez IP3/Ca²⁺. To różne szlaki, ale wszystkie prowadzą do aktywacji pompy H⁺/K⁺-ATPazy.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-028',
    text: 'Histamina w żołądku jest syntetyzowana przez:',
    options: [
      { id: 'a', text: 'komórki okładzinowe' },
      { id: 'b', text: 'komórki główne' },
      { id: 'c', text: 'komórki G' },
      { id: 'd', text: 'komórki enterochromaffin-like' },
      { id: 'e', text: 'komórki D' }
    ],
    correctOptionId: 'd',
    explanation: 'Komórki ECL (enterochromaffin-like) = źródło histaminy w żołądku. Znajdują się w dnie gruczołów żołądkowych. Gastryna i ACh je pobudzają → histamina → parakrynnie na sąsiednie kom. okładzinowe.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // ŚLINA
  // ============================================

  {
    id: 'physio-valkyria-029',
    text: 'Alfa-amylaza ślinowa jest wydzielana głównie przez śliniankę:',
    options: [
      { id: 'a', text: 'podjęzykową' },
      { id: 'b', text: 'przyuszną' },
      { id: 'c', text: 'podżuchwową' },
      { id: 'd', text: 'wszystkie równomiernie' },
      { id: 'e', text: 'żadna nie wydziela amylazy' }
    ],
    correctOptionId: 'b',
    explanation: 'Ślinianka przyuszna (parotis) = ślina SUROWICZA bogata w alfa-amylazę. Podżuchwowa = ślina mieszana (najwięcej objętościowo!). Podjęzykowa = ślina ŚLUZOWA (mucyny, mało enzymów).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-030',
    text: 'Mucyny w ślinie pełnią funkcję:',
    options: [
      { id: 'a', text: 'trawienia skrobi' },
      { id: 'b', text: 'bakteriobójczą' },
      { id: 'c', text: 'nawilżania i ułatwiania połykania' },
      { id: 'd', text: 'neutralizacji kwasów' },
      { id: 'e', text: 'trawienia białek' }
    ],
    correctOptionId: 'c',
    explanation: 'Mucyny = glikoproteiny tworzące "smar" do połykania. Nie mają działania enzymatycznego ani bakteriobójczego! Bakteriobójczy jest LIZOZYM (rozkłada ściany bakterii). Mucyny głównie ze ślinianki podjęzykowej.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-031',
    text: 'Ślinianki są unerwione przez włókna przywspółczulne biegnące w nerwach:',
    options: [
      { id: 'a', text: 'V i X' },
      { id: 'b', text: 'VII i IX' },
      { id: 'c', text: 'IX i X' },
      { id: 'd', text: 'V i VII' },
      { id: 'e', text: 'tylko X' }
    ],
    correctOptionId: 'b',
    explanation: 'n. VII (twarzowy) → ślinianki podżuchwowa i podjęzykowa. n. IX (językowo-gardłowy) → ślinianka przyuszna. Nerw X (błędny) nie unerwiia ślinianek! Przywspółczulny = "rest and digest" = wydzielanie śliny.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-032',
    text: 'Ślina jest wydzielana w ilości około:',
    options: [
      { id: 'a', text: '0,5 L/dobę' },
      { id: 'b', text: '3 L/dobę' },
      { id: 'c', text: '1,5 L/dobę' },
      { id: 'd', text: '5 L/dobę' },
      { id: 'e', text: '0,1 L/dobę' }
    ],
    correctOptionId: 'c',
    explanation: '~1,5 L/dobę śliny o pH ~7,0. Trzy pary ślinianek: przyuszna, podżuchwowa (najwięcej!), podjęzykowa. W stresie (współczulny) → mniej śliny → suchość w ustach.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-033',
    text: 'Alfa-amylaza ślinowa rozkłada skrobię do:',
    options: [
      { id: 'a', text: 'glukozy' },
      { id: 'b', text: 'fruktozy' },
      { id: 'c', text: 'maltozy i dekstryn' },
      { id: 'd', text: 'aminokwasów' },
      { id: 'e', text: 'kwasów tłuszczowych' }
    ],
    correctOptionId: 'c',
    explanation: 'Alfa-amylaza: skrobia → dekstryny → MALTOZA (dwucukier!). NIE do glukozy - to wymaga maltazy w rąbku szczoteczkowym jelit. Amylaza ślinowa kontynuuje pracę w żołądku (w środku kęsa), aż HCl ją zdezaktywuje.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // SOK TRZUSTKOWY
  // ============================================

  {
    id: 'physio-valkyria-034',
    text: 'Enterokinaza (enteropeptydaza) aktywuje:',
    options: [
      { id: 'a', text: 'pepsynogen' },
      { id: 'b', text: 'lipazę' },
      { id: 'c', text: 'amylazę' },
      { id: 'd', text: 'trypsynogen' },
      { id: 'e', text: 'kolipazę' }
    ],
    correctOptionId: 'd',
    explanation: 'Enterokinaza (w błonie śluzowej dwunastnicy): trypsynogen → TRYPSYNA. To "master switch"! Potem trypsyna aktywuje: więcej trypsynogenu (autokatalizą), chymotrypsynogen, proelastazę, prokarboksypeptydazy.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-035',
    text: 'Które enzymy trzustkowe są wydzielane w formie AKTYWNEJ:',
    options: [
      { id: 'a', text: 'trypsyna i chymotrypsyna' },
      { id: 'b', text: 'elastaza i karboksypeptydaza' },
      { id: 'c', text: 'alfa-amylaza i lipaza' },
      { id: 'd', text: 'fosfolipaza A i trypsyna' },
      { id: 'e', text: 'wszystkie są wydzielane jako proenzymy' }
    ],
    correctOptionId: 'c',
    explanation: 'AKTYWNE od razu: alfa-amylaza, lipaza, kolipaza, RNaza, DNaza. PROENZYMY: trypsynogen, chymotrypsynogen, proelastaza, prokarboksypeptydaza, fosfolipaza A. Proteazy nieaktywne = ochrona trzustki!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-036',
    text: 'Sok trzustkowy jest wydzielany w ilości około:',
    options: [
      { id: 'a', text: '0,5 L/dobę' },
      { id: 'b', text: '5 L/dobę' },
      { id: 'c', text: '2 L/dobę' },
      { id: 'd', text: '1 L/dobę' },
      { id: 'e', text: '3 L/dobę' }
    ],
    correctOptionId: 'c',
    explanation: '~2 L/dobę soku trzustkowego o pH 7,1-8,4 (zasadowy!). Zawiera HCO₃⁻ (neutralizacja) i enzymy. Sekretyna → HCO₃⁻, CCK → enzymy.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-037',
    text: 'Kolipaza trzustkowa jest potrzebna do:',
    options: [
      { id: 'a', text: 'aktywacji trypsynogenu' },
      { id: 'b', text: 'działania lipazy w obecności soli żółci' },
      { id: 'c', text: 'trawienia skrobi' },
      { id: 'd', text: 'neutralizacji HCl' },
      { id: 'e', text: 'aktywacji fosfolipazy' }
    ],
    correctOptionId: 'b',
    explanation: 'Sole żółci emulgują tłuszcze, ALE hamują lipazę! Kolipaza przywraca aktywność lipazy w obecności soli żółci. Lipaza + kolipaza + sole żółci = efektywne trawienie tłuszczów.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-038',
    text: 'Trypsyna jest enzymem typu:',
    options: [
      { id: 'a', text: 'egzopeptydaza' },
      { id: 'b', text: 'endopeptydaza' },
      { id: 'c', text: 'lipaza' },
      { id: 'd', text: 'amylaza' },
      { id: 'e', text: 'nukleaza' }
    ],
    correctOptionId: 'b',
    explanation: 'Trypsyna i chymotrypsyna = ENDOpeptydazy (przerywają wiązania WEWNĄTRZ łańcucha białkowego). KarboksypeptydazyA/B = EGZOpeptydazy (odcinają AA od KOŃCA). Trypsyna przecina przy AA zasadowych (Lys, Arg).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-039',
    text: 'Lipaza trzustkowa hydrolizuje TAG do:',
    options: [
      { id: 'a', text: 'glicerolu i 3 kwasów tłuszczowych' },
      { id: 'b', text: '2-monoacyloglicerolu i 2 kwasów tłuszczowych' },
      { id: 'c', text: 'cholesterolu i fosfolipidów' },
      { id: 'd', text: 'glukozy i kwasów tłuszczowych' },
      { id: 'e', text: 'aminokwasów' }
    ],
    correctOptionId: 'b',
    explanation: 'Lipaza trzustkowa: TAG → 2-MAG + 2 FFA. Odrywa kwasy z pozycji 1 i 3, NIE z 2! 2-monoacyloglicerol i FFA tworzą micele z solami żółci → wchłanianie w enterocytach → resynteza TAG → chylomikrony.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // ŻÓŁĆ
  // ============================================

  {
    id: 'physio-valkyria-040',
    text: 'Sole kwasów żółciowych powstają z:',
    options: [
      { id: 'a', text: 'bilirubiny' },
      { id: 'b', text: 'hemoglobiny' },
      { id: 'c', text: 'białek' },
      { id: 'd', text: 'cholesterolu' },
      { id: 'e', text: 'węglowodanów' }
    ],
    correctOptionId: 'd',
    explanation: 'Wątroba: cholesterol → kwasy żółciowe (cholowy, chenodeoksycholowy). Sprzęganie z tauryną/glicyną. To główna droga KATABOLIZMU cholesterolu! Bilirubina to barwnik (z hemu), nie prekursor soli.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-041',
    text: 'Żółć jest wydzielana w ilości około:',
    options: [
      { id: 'a', text: '3 L/dobę' },
      { id: 'b', text: '2 L/dobę' },
      { id: 'c', text: '0,5 L/dobę' },
      { id: 'd', text: '5 L/dobę' },
      { id: 'e', text: '1,5 L/dobę' }
    ],
    correctOptionId: 'c',
    explanation: '~0,5-1 L/dobę żółci wątrobowej. Pęcherzyk żółciowy zagęszcza ją 5-20x! pH żółci wątrobowej ~8,0, pęcherzykowej ~6,0-7,0. Żółć to najmniej obfita wydzielina przewodu pokarmowego.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-042',
    text: 'Funkcją soli żółci w trawieniu tłuszczów jest:',
    options: [
      { id: 'a', text: 'hydroliza TAG' },
      { id: 'b', text: 'aktywacja lipazy' },
      { id: 'c', text: 'emulgacja i tworzenie miceli' },
      { id: 'd', text: 'neutralizacja HCl' },
      { id: 'e', text: 'transport do wątroby' }
    ],
    correctOptionId: 'c',
    explanation: 'Sole żółci: (1) EMULGACJA - zmniejszenie napięcia powierzchniowego → małe kropelki tłuszczu → większa powierzchnia dla lipazy, (2) Tworzenie MICELI z produktami lipolizy → transport do enterocytów. Lipaza hydrolizuje, sole żółci umożliwiają dostęp i transport!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-043',
    text: 'Krążenie jelitowo-wątrobowe soli żółciowych zachodzi głównie w:',
    options: [
      { id: 'a', text: 'dwunastnicy' },
      { id: 'b', text: 'jelicie czczym' },
      { id: 'c', text: 'jelicie krętym' },
      { id: 'd', text: 'jelicie grubym' },
      { id: 'e', text: 'żołądku' }
    ],
    correctOptionId: 'c',
    explanation: '95% soli żółci jest wchłaniane w JELICIE KRĘTYM (końcowy odcinek jelita cienkiego) przez ASBT. Żyła wrotna → wątroba → recyrkulacja. Sole żółci krążą 6-8x/dobę! Resekcja jelita krętego → utrata soli → biegunka tłuszczowa.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-044',
    text: 'Zwieracz Oddiego jest rozkurczany przez:',
    options: [
      { id: 'a', text: 'somatostatynę' },
      { id: 'b', text: 'sekretynę' },
      { id: 'c', text: 'nerwy współczulne' },
      { id: 'd', text: 'CCK' },
      { id: 'e', text: 'GIP' }
    ],
    correctOptionId: 'd',
    explanation: 'CCK: kurczy pęcherzyk żółciowy + ROZKURCZA zwieracz Oddiego → żółć do dwunastnicy! Między posiłkami zwieracz zamknięty → żółć do pęcherzyka. CCK i n. X otwierają zwieracz.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-045',
    text: 'Bilirubina niezwiązana (pośrednia) powstaje z:',
    options: [
      { id: 'a', text: 'cholesterolu' },
      { id: 'b', text: 'kwasów żółciowych' },
      { id: 'c', text: 'hemu' },
      { id: 'd', text: 'albumin' },
      { id: 'e', text: 'globin' }
    ],
    correctOptionId: 'c',
    explanation: 'Rozpad erytrocytów → hemoglobina → HEM → biliwerdyna → BILIRUBINA niezwiązana. Transportowana z albuminą do wątroby. W wątrobie sprzęganie z kw. glukuronowym → bilirubina związana → żółć → jelito → sterkobilina (kolor kału).',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // FAZY POŁYKANIA (temat specjalny!)
  // ============================================

  {
    id: 'physio-valkyria-046',
    text: 'Odruch połykania składa się z:',
    options: [
      { id: 'a', text: '2 faz' },
      { id: 'b', text: '4 faz' },
      { id: 'c', text: '3 faz' },
      { id: 'd', text: '1 fazy' },
      { id: 'e', text: '5 faz' }
    ],
    correctOptionId: 'c',
    explanation: '3 fazy: (1) ustna - DOWOLNA (język pcha kęs), (2) gardłowa - ODRUCHOWA (zamknięcie krtani, perystaltyka gardła), (3) przełykowa - ODRUCHOWA (perystaltyka przełyku). Ośrodek połykania w pniu mózgu.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-047',
    text: 'Faza ustna połykania jest:',
    options: [
      { id: 'a', text: 'całkowicie odruchowa' },
      { id: 'b', text: 'dowolna' },
      { id: 'c', text: 'kontrolowana przez nerw błędny' },
      { id: 'd', text: 'kontrolowana przez rdzeń kręgowy' },
      { id: 'e', text: 'niezależna od woli' }
    ],
    correctOptionId: 'b',
    explanation: 'Faza ustna = DOWOLNA! Świadomie formujemy kęs językiem i pchamy go do gardła. Dopiero po przejściu do gardła zaczyna się faza odruchowa (gardłowo-przełykowa). Możemy powstrzymać połykanie w fazie ustnej.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-048',
    text: 'Ośrodek połykania znajduje się w:',
    options: [
      { id: 'a', text: 'rdzeniu kręgowym' },
      { id: 'b', text: 'podwzgórzu' },
      { id: 'c', text: 'móżdżku' },
      { id: 'd', text: 'pniu mózgu' },
      { id: 'e', text: 'korze mózgowej' }
    ],
    correctOptionId: 'd',
    explanation: 'Ośrodek połykania = PIEŃ MÓZGU (rdzeń przedłużony, formatio reticularis). Nerw X (błędny) jest kluczowy dla faz odruchowych. Receptory: jama ustna, gardło, przełyk. Kora kontroluje tylko fazę ustną (dowolną).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-049',
    text: 'W odruchu połykania uczestniczy nerw:',
    options: [
      { id: 'a', text: 'III' },
      { id: 'b', text: 'VI' },
      { id: 'c', text: 'VIII' },
      { id: 'd', text: 'X' },
      { id: 'e', text: 'XI' }
    ],
    correctOptionId: 'd',
    explanation: 'Nerw X (błędny) = kluczowy dla odruchu połykania! Droga aferentna i eferentna. Również n. IX (językowo-gardłowy) i n. V (trójdzielny) uczestniczą. n. III, VI = okoruchowe, n. VIII = przedsionkowo-ślimakowy.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // TRAWIENIE WĘGLOWODANÓW
  // ============================================

  {
    id: 'physio-valkyria-050',
    text: 'Trawienie węglowodanów rozpoczyna się w:',
    options: [
      { id: 'a', text: 'żołądku' },
      { id: 'b', text: 'dwunastnicy' },
      { id: 'c', text: 'jamie ustnej' },
      { id: 'd', text: 'jelicie czczym' },
      { id: 'e', text: 'jelicie krętym' }
    ],
    correctOptionId: 'c',
    explanation: 'Trawienie skrobi zaczyna się w JAMIE USTNEJ (alfa-amylaza ślinowa). Kontynuuje w żołądku (w środku kęsa, gdzie pH jeszcze neutralne). W dwunastnicy alfa-amylaza trzustkowa kończy pracę → maltoza → maltaza → glukoza.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-051',
    text: 'Glukoza jest wchłaniana w jelicie przez:',
    options: [
      { id: 'a', text: 'prostą dyfuzję' },
      { id: 'b', text: 'symport z Na⁺' },
      { id: 'c', text: 'endocytozę' },
      { id: 'd', text: 'transport z Cl⁻' },
      { id: 'e', text: 'kanały jonowe' }
    ],
    correctOptionId: 'b',
    explanation: 'Glukoza i galaktoza: SGLT1 (symport z Na⁺) - transport AKTYWNY! Na⁺ w dół gradientu "ciągnie" glukozę pod górę. Potem GLUT2 (dyfuzja ułatwiona) → krew. Fruktoza: GLUT5 (dyfuzja ułatwiona, bez Na⁺).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-052',
    text: 'Enzymy maltaza, sacharaza i laktaza znajdują się w:',
    options: [
      { id: 'a', text: 'ślinie' },
      { id: 'b', text: 'soku żołądkowym' },
      { id: 'c', text: 'soku trzustkowym' },
      { id: 'd', text: 'rąbku szczoteczkowym enterocytów' },
      { id: 'e', text: 'żółci' }
    ],
    correctOptionId: 'd',
    explanation: 'Disacharydazy (maltaza, sacharaza, laktaza, izomaltaza) są związane z RĄBKIEM SZCZOTECZKOWYM enterocytów. Trawią dwucukry do monocukrów na powierzchni enterocytów, tuż przed wchłonięciem. Niedobór laktazy → nietolerancja laktozy.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-053',
    text: 'Produktem trawienia skrobi przez amylazę jest głównie:',
    options: [
      { id: 'a', text: 'glukoza' },
      { id: 'b', text: 'fruktoza' },
      { id: 'c', text: 'maltoza' },
      { id: 'd', text: 'galaktoza' },
      { id: 'e', text: 'sacharoza' }
    ],
    correctOptionId: 'c',
    explanation: 'Amylaza (ślinowa i trzustkowa): skrobia → dekstryny → MALTOZA (+ maltotriozy, oligosacharydy). NIE do glukozy! Maltoza → maltaza w rąbku szczoteczkowym → glukoza. Amylaza nie działa na celulozę.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // TRAWIENIE TŁUSZCZÓW
  // ============================================

  {
    id: 'physio-valkyria-054',
    text: 'Chylomikrony powstają w:',
    options: [
      { id: 'a', text: 'wątrobie' },
      { id: 'b', text: 'trzustce' },
      { id: 'c', text: 'enterocytach' },
      { id: 'd', text: 'adipocytach' },
      { id: 'e', text: 'mięśniach' }
    ],
    correctOptionId: 'c',
    explanation: 'Chylomikrony = ENTEROCYTY. FFA + MAG z miceli → enterocyt → resynteza TAG → chylomikrony (TAG + cholesterol + fosfolipidy + apoB-48) → naczynia CHŁONNE (lacteal) → przewód piersiowy → krew. VLDL = wątroba.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-055',
    text: 'Chylomikrony po wytworzeniu w enterocytach trafiają najpierw do:',
    options: [
      { id: 'a', text: 'żyły wrotnej' },
      { id: 'b', text: 'naczyń chłonnych' },
      { id: 'c', text: 'tętnicy krezkowej' },
      { id: 'd', text: 'wątroby' },
      { id: 'e', text: 'tkanki tłuszczowej' }
    ],
    correctOptionId: 'b',
    explanation: 'Chylomikrony są za duże na kapilary! Idą do NACZYŃ CHŁONNYCH (lacteal w kosmkach) → przewód piersiowy → żyła podobojczykowa → krążenie ogólne. Krótkie FFA (<12C) idą bezpośrednio do żyły wrotnej.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-056',
    text: 'LDL jest nazywany "złym cholesterolem", ponieważ:',
    options: [
      { id: 'a', text: 'transportuje cholesterol z tkanek do wątroby' },
      { id: 'b', text: 'dostarcza cholesterol do tkanek i może uszkadzać śródbłonek' },
      { id: 'c', text: 'zawiera mało cholesterolu' },
      { id: 'd', text: 'jest szybko usuwany z krwi' },
      { id: 'e', text: 'chroni przed miażdżycą' }
    ],
    correctOptionId: 'b',
    explanation: 'LDL dostarcza cholesterol do tkanek obwodowych. Utlenione LDL → uszkodzenie śródbłonka → miażdżyca! HDL = "dobry" (zbiera cholesterol z tkanek → wątroba). Statyny ↓ LDL.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-057',
    text: 'HDL transportuje cholesterol:',
    options: [
      { id: 'a', text: 'z wątroby do tkanek' },
      { id: 'b', text: 'z jelit do wątroby' },
      { id: 'c', text: 'z tkanek do wątroby' },
      { id: 'd', text: 'między adipocytami' },
      { id: 'e', text: 'z żołądka do jelit' }
    ],
    correctOptionId: 'c',
    explanation: 'HDL = "odwrotny transport cholesterolu": zbiera cholesterol z TKANEK → WĄTROBA (eliminacja przez żółć). HDL ↑ = ochrona przed miażdżycą! Ćwiczenia, umiarkowany alkohol ↑ HDL. Palenie ↓ HDL.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-058',
    text: 'Wchłanianie witamin rozpuszczalnych w tłuszczach wymaga obecności:',
    options: [
      { id: 'a', text: 'czynnika wewnętrznego' },
      { id: 'b', text: 'insuliny' },
      { id: 'c', text: 'żółci' },
      { id: 'd', text: 'amylazy' },
      { id: 'e', text: 'pepsyny' }
    ],
    correctOptionId: 'c',
    explanation: 'Witaminy A, D, E, K (lipidorozpuszczalne) potrzebują MICELI (sole żółci + lipidy) do wchłonięcia. Cholestaza → brak żółci → niedobory A, D, E, K! K = krzepnięcie, D = krzywica, A = ślepota zmierzchowa.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // TRAWIENIE BIAŁEK
  // ============================================

  {
    id: 'physio-valkyria-059',
    text: 'Pepsyna rozkłada białka do:',
    options: [
      { id: 'a', text: 'aminokwasów' },
      { id: 'b', text: 'dipeptydów' },
      { id: 'c', text: 'polipeptydów' },
      { id: 'd', text: 'tripeptydów' },
      { id: 'e', text: 'glukozy' }
    ],
    correctOptionId: 'c',
    explanation: 'Pepsyna = ENDOpeptydaza (przecina WEWNĄTRZ łańcucha). Produkty: POLIPEPTYDY (duże i małe), NIE aminokwasy! Dalsze trawienie w jelitach: trypsyna/chymotrypsyna → mniejsze peptydy → aminopeptydazy → AA.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-060',
    text: 'Pepsynogen jest aktywowany przez:',
    options: [
      { id: 'a', text: 'enterokinazę' },
      { id: 'b', text: 'trypsynę' },
      { id: 'c', text: 'HCl' },
      { id: 'd', text: 'amylazę' },
      { id: 'e', text: 'CCK' }
    ],
    correctOptionId: 'c',
    explanation: 'HCl aktywuje pepsynogen → pepsyna (przy pH < 5). Potem pepsyna wykazuje AUTOKATALAZĘ - może sama aktywować więcej pepsynogenu! Enterokinaza aktywuje trypsynogen w dwunastnicy, nie pepsynogen.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-061',
    text: 'Optymalne pH dla pepsyny wynosi:',
    options: [
      { id: 'a', text: '7,0-7,4' },
      { id: 'b', text: '5,0-6,0' },
      { id: 'c', text: '1,6-3,2' },
      { id: 'd', text: '8,0-9,0' },
      { id: 'e', text: '4,0-5,0' }
    ],
    correctOptionId: 'c',
    explanation: 'Pepsyna: optymum pH 1,6-3,2. Poniżej 1,6 = częściowa denaturacja, powyżej pH 5 = nieaktywna. W dwunastnicy (pH ~8 przez HCO₃⁻) pepsyna dezaktywowana. To enzym stricte żołądkowy!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-062',
    text: 'Wchłanianie aminokwasów w jelicie odbywa się głównie przez:',
    options: [
      { id: 'a', text: 'prostą dyfuzję' },
      { id: 'b', text: 'transport aktywny z Na⁺' },
      { id: 'c', text: 'endocytozę' },
      { id: 'd', text: 'transport z Cl⁻' },
      { id: 'e', text: 'pinocytozę' }
    ],
    correctOptionId: 'b',
    explanation: '~70% aminokwasów: transport AKTYWNY z Na⁺ ("pompa aminokwasowa"). ~30%: di/tripeptydów przez PepT1. Wewnątrz enterocytu peptydy → AA. Do krwi: głównie wolne aminokwasy.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // WCHŁANIANIE I INNE
  // ============================================

  {
    id: 'physio-valkyria-063',
    text: 'Witamina B12 jest wchłaniana w:',
    options: [
      { id: 'a', text: 'żołądku' },
      { id: 'b', text: 'dwunastnicy' },
      { id: 'c', text: 'jelicie czczym' },
      { id: 'd', text: 'jelicie krętym' },
      { id: 'e', text: 'jelicie grubym' }
    ],
    correctOptionId: 'd',
    explanation: 'B12 + czynnik wewnętrzny (IF) → kompleks → JELITO KRĘTE → receptory kubiliny → wchłanianie. Resekcja jelita krętego lub żołądka (brak IF) → niedobór B12 → niedokrwistość megaloblastyczna.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-064',
    text: 'Żelazo jest wchłaniane głównie w:',
    options: [
      { id: 'a', text: 'żołądku' },
      { id: 'b', text: 'dwunastnicy i jelicie czczym' },
      { id: 'c', text: 'jelicie krętym' },
      { id: 'd', text: 'jelicie grubym' },
      { id: 'e', text: 'przełyku' }
    ],
    correctOptionId: 'b',
    explanation: 'Fe²⁺: DWUNASTNICA i JELITO CZCZE. DMT1 → enterocyt → ferroportyna → krew (Fe³⁺ z transferryną). Hepcydyna reguluje (hamuje przy nadmiarze Fe). Witamina C ↑ wchłanianie (redukcja Fe³⁺ → Fe²⁺).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-065',
    text: 'Ferrytyna jest formą:',
    options: [
      { id: 'a', text: 'transportu żelaza we krwi' },
      { id: 'b', text: 'magazynowania żelaza' },
      { id: 'c', text: 'wydalania żelaza' },
      { id: 'd', text: 'aktywnego żelaza' },
      { id: 'e', text: 'żelaza w hemoglobinie' }
    ],
    correctOptionId: 'b',
    explanation: 'Ferrytyna = MAGAZYN żelaza (wątroba, śledziona, enterocyty). Transferryna = TRANSPORT we krwi. Stężenie ferrytyny w surowicy = marker zapasów żelaza. Niska ferrytyna = niedobór, wysoka = przeciążenie/zapalenie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-066',
    text: 'Woda w jelitach jest wchłaniana przez:',
    options: [
      { id: 'a', text: 'transport aktywny' },
      { id: 'b', text: 'endocytozę' },
      { id: 'c', text: 'dyfuzję osmotyczną' },
      { id: 'd', text: 'pinocytozę' },
      { id: 'e', text: 'kanały sodowe' }
    ],
    correctOptionId: 'c',
    explanation: 'Woda: BIERNA DYFUZJA przez akwaporyny zgodnie z gradientem osmotycznym. Na⁺ aktywnie wchłaniany → ↑ osmolarność → woda podąża za Na⁺. ORS (oral rehydration solution) wykorzystuje symport glukoza-Na⁺ do wspomagania wchłaniania wody.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // FAZY WYDZIELANIA ŻOŁĄDKOWEGO
  // ============================================

  {
    id: 'physio-valkyria-067',
    text: 'Faza głowowa wydzielania żołądkowego stanowi około:',
    options: [
      { id: 'a', text: '60% maksymalnego wydzielania' },
      { id: 'b', text: '10% maksymalnego wydzielania' },
      { id: 'c', text: '30% maksymalnego wydzielania' },
      { id: 'd', text: '80% maksymalnego wydzielania' },
      { id: 'e', text: '5% maksymalnego wydzielania' }
    ],
    correctOptionId: 'c',
    explanation: 'Faza głowowa = ~30% maksimum. Faza żołądkowa = ~60% (gastryna!). Faza jelitowa początkowo trochę pobudza, potem głównie hamuje. Faza głowowa: zapach/widok/myśl o jedzeniu → n. X → ACh → HCl + pepsynogen.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-068',
    text: 'Faza żołądkowa wydzielania jest kontrolowana głównie przez:',
    options: [
      { id: 'a', text: 'sekretynę' },
      { id: 'b', text: 'CCK' },
      { id: 'c', text: 'gastrynę' },
      { id: 'd', text: 'VIP' },
      { id: 'e', text: 'somatostatynę' }
    ],
    correctOptionId: 'c',
    explanation: 'Faza żołądkowa: pokarm w żołądku → rozciąganie + peptydy → komórki G → GASTRYNA → HCl + pepsynogen. Gastryna to "główny reżyser" tej fazy. ~60% maksymalnego wydzielania.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-069',
    text: 'Faza jelitowa wydzielania żołądkowego:',
    options: [
      { id: 'a', text: 'tylko pobudza wydzielanie' },
      { id: 'b', text: 'tylko hamuje wydzielanie' },
      { id: 'c', text: 'początkowo pobudza, później hamuje' },
      { id: 'd', text: 'nie wpływa na żołądek' },
      { id: 'e', text: 'jest najważniejsza ilościowo' }
    ],
    correctOptionId: 'c',
    explanation: 'Faza jelitowa: (1) początkowo trochę gastryny/CCK z dwunastnicy → słabe pobudzenie, (2) potem: kwaśne pH → sekretyna, tłuszcze → CCK → HAMOWANIE żołądka. Bilans: faza jelitowa głównie hamuje.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-070',
    text: 'Odruch dwunastniczo-żołądkowy powoduje:',
    options: [
      { id: 'a', text: 'pobudzenie motoryki żołądka' },
      { id: 'b', text: 'zwiększenie wydzielania HCl' },
      { id: 'c', text: 'hamowanie motoryki i wydzielania żołądka' },
      { id: 'd', text: 'otwarcie odźwiernika' },
      { id: 'e', text: 'skurcz pęcherzyka żółciowego' }
    ],
    correctOptionId: 'c',
    explanation: 'Odruch dwunastniczo-żołądkowy (enterogastric reflex): rozciąganie dwunastnicy + niskie pH + tłuszcze → HAMOWANIE motoryki i wydzielania żołądka. "Dwunastnica mówi: zwolnij, potrzebuję czasu!"',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // MOTORYKA I KONTROLA NERWOWA
  // ============================================

  {
    id: 'physio-valkyria-071',
    text: 'Nerw błędny w układzie pokarmowym:',
    options: [
      { id: 'a', text: 'hamuje motorykę i wydzielanie' },
      { id: 'b', text: 'pobudza motorykę i wydzielanie' },
      { id: 'c', text: 'kurczy zwieracze' },
      { id: 'd', text: 'zwęża naczynia' },
      { id: 'e', text: 'nie ma wpływu' }
    ],
    correctOptionId: 'b',
    explanation: 'N. X = przywspółczulny = "rest and digest". POBUDZA: wydzielanie (ślina, HCl, sok trzustkowy, żółć), motorykę, ROZKURCZA zwieracze. Współczulny działa odwrotnie: hamuje trawienie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-072',
    text: 'Nerwy współczulne w układzie pokarmowym:',
    options: [
      { id: 'a', text: 'pobudzają motorykę' },
      { id: 'b', text: 'zwiększają wydzielanie' },
      { id: 'c', text: 'rozkurczają zwieracze' },
      { id: 'd', text: 'hamują motorykę i wydzielanie' },
      { id: 'e', text: 'rozszerzają naczynia' }
    ],
    correctOptionId: 'd',
    explanation: 'Współczulny = "fight or flight" = HAMUJE trawienie! Noradrenalina → zmniejszenie wydzielania, zwolnienie motoryki, skurcz zwieraczy, zwężenie naczyń. Logika: w stresie energia na mięśnie, nie na trawienie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-073',
    text: 'Odruch żołądkowo-krętniczy powoduje:',
    options: [
      { id: 'a', text: 'zamknięcie zastawki krętniczo-kątniczej' },
      { id: 'b', text: 'otwarcie zastawki krętniczo-kątniczej' },
      { id: 'c', text: 'hamowanie motoryki jelit' },
      { id: 'd', text: 'skurcz odźwiernika' },
      { id: 'e', text: 'wydzielanie gastryny' }
    ],
    correctOptionId: 'b',
    explanation: 'Odruch żołądkowo-krętniczy (gastroileal reflex): opróżnianie żołądka → n. X → przyspieszenie perystaltyki jelita cienkiego + OTWARCIE zastawki krętniczo-kątniczej → opróżnienie jelita krętego do kątnicy. "Zróbcie miejsce!"',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-074',
    text: 'Podstawowy rytm bioelektryczny żołądka ma częstotliwość:',
    options: [
      { id: 'a', text: '12/min' },
      { id: 'b', text: '8/min' },
      { id: 'c', text: '3/min' },
      { id: 'd', text: '20/min' },
      { id: 'e', text: '1/min' }
    ],
    correctOptionId: 'c',
    explanation: 'BER (basic electric rhythm) żołądka = ~3/min. Generowany przez komórki rozrusznikowe przy krzywizny większej. Jelito cienkie: 12/min w dwunastnicy, maleje do 8/min w jelicie krętym. To "zegar" dla fal perystaltycznych.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-075',
    text: 'Kompleksy motoryczne migrujące (MMC) występują:',
    options: [
      { id: 'a', text: 'w czasie trawienia posiłku' },
      { id: 'b', text: 'między posiłkami' },
      { id: 'c', text: 'tylko w nocy' },
      { id: 'd', text: 'tylko w żołądku' },
      { id: 'e', text: 'pod wpływem gastryny' }
    ],
    correctOptionId: 'b',
    explanation: 'MMC = "sprzątanie" przewodu pokarmowego MIĘDZY POSIŁKAMI (co 90-120 min). Kontrolowane przez motylinę. Po posiłku (gastryna/CCK) → MMC znikają. Funkcja: usuwanie resztek, bakterii, złuszczonego nabłonka. Zapobiega SIBO.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // JELITO GRUBE
  // ============================================

  {
    id: 'physio-valkyria-076',
    text: 'W jelicie grubym zachodzi:',
    options: [
      { id: 'a', text: 'główne trawienie białek' },
      { id: 'b', text: 'główne wchłanianie składników odżywczych' },
      { id: 'c', text: 'wydzielanie enzymów trawiennych' },
      { id: 'd', text: 'wchłanianie wody i synteza witamin przez bakterie' },
      { id: 'e', text: 'emulgacja tłuszczów' }
    ],
    correctOptionId: 'd',
    explanation: 'Jelito grube: (1) wchłanianie wody i Na⁺/Cl⁻, (2) bakterie = synteza witamin (K, B12, biotyna, kwas foliowy), fermentacja błonnika → SCFA, (3) formowanie kału. BRAK enzymów trawiennych!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-077',
    text: 'Ośrodek defekacji znajduje się w:',
    options: [
      { id: 'a', text: 'pniu mózgu' },
      { id: 'b', text: 'podwzgórzu' },
      { id: 'c', text: 'rdzeniu kręgowym S2-S4' },
      { id: 'd', text: 'korze mózgowej' },
      { id: 'e', text: 'móżdżku' }
    ],
    correctOptionId: 'c',
    explanation: 'Ośrodek defekacji: RDZEŃ KRĘGOWY S2-S4. Kał w odbytnicy → rozciąganie → mechanoreceptory → rdzeń → rozkurcz zwieracza wewnętrznego. Kora kontroluje zwieracz zewnętrzny (świadome powstrzymanie/zezwolenie).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-078',
    text: 'Zwieracz wewnętrzny odbytu jest:',
    options: [
      { id: 'a', text: 'mięśniem prążkowanym kontrolowanym świadomie' },
      { id: 'b', text: 'mięśniem gładkim kontrolowanym mimowolnie' },
      { id: 'c', text: 'mięśniem prążkowanym kontrolowanym mimowolnie' },
      { id: 'd', text: 'mięśniem gładkim kontrolowanym świadomie' },
      { id: 'e', text: 'nieistotny w defekacji' }
    ],
    correctOptionId: 'b',
    explanation: 'Zwieracz WEWNĘTRZNY: mięsień GŁADKI, MIMOWOLNY. Zwieracz ZEWNĘTRZNY: mięsień PRĄŻKOWANY, DOWOLNY (n. sromowy). Odruch → zwieracz wewnętrzny ↓ automatycznie, zwieracz zewnętrzny kontrolujemy świadomie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-079',
    text: 'Ruchy masowe w jelicie grubym występują:',
    options: [
      { id: 'a', text: 'stale przez całą dobę' },
      { id: 'b', text: '2-3 razy dziennie, często po posiłkach' },
      { id: 'c', text: 'tylko w nocy' },
      { id: 'd', text: 'co 10 minut' },
      { id: 'e', text: 'tylko na czczo' }
    ],
    correctOptionId: 'b',
    explanation: 'Ruchy masowe (mass movements) = silne fale perystaltyczne 2-3x/dobę, często PO POSIŁKACH (odruch żołądkowo-okrężniczy / gastrocolic reflex). Przesuwają treść z jelita grubego do odbytnicy. "Burczenie w brzuchu po jedzeniu".',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // PYTANIA INTEGRACYJNE / PUŁAPKI
  // ============================================

  {
    id: 'physio-valkyria-080',
    text: 'Łączna ilość płynów wydzielanych przez przewód pokarmowy wynosi około:',
    options: [
      { id: 'a', text: '2-3 L/dobę' },
      { id: 'b', text: '5-6 L/dobę' },
      { id: 'c', text: '7-9 L/dobę' },
      { id: 'd', text: '15 L/dobę' },
      { id: 'e', text: '1 L/dobę' }
    ],
    correctOptionId: 'c',
    explanation: 'Ślina 1,5L + sok żołądkowy 3L + żółć 0,5L + sok trzustkowy 2L + sok jelitowy 1-3L = ~7-9L/dobę! Większość reabsorbowana. Stolec ~100-200mL wody. Biegunka → utrata 10+ L → odwodnienie!',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-081',
    text: 'Najdłużej w żołądku pozostają:',
    options: [
      { id: 'a', text: 'węglowodany' },
      { id: 'b', text: 'białka' },
      { id: 'c', text: 'płyny' },
      { id: 'd', text: 'tłuszcze' },
      { id: 'e', text: 'błonnik' }
    ],
    correctOptionId: 'd',
    explanation: 'Czas opróżniania żołądka: płyny < węglowodany < białka < TŁUSZCZE (najdłużej!). Tłuszcze w dwunastnicy → CCK → hamowanie motoryki żołądka. Tłusty posiłek = długo pełny żołądek.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-082',
    text: 'Achalazja to zaburzenie dotyczące:',
    options: [
      { id: 'a', text: 'wydzielania HCl' },
      { id: 'b', text: 'rozkurczu dolnego zwieracza przełyku' },
      { id: 'c', text: 'produkcji gastryny' },
      { id: 'd', text: 'motoryki jelita grubego' },
      { id: 'e', text: 'wchłaniania B12' }
    ],
    correctOptionId: 'b',
    explanation: 'Achalazja = zaburzenie rozkurczu dolnego zwieracza przełyku (LES) + brak perystaltyki przełyku. Uszkodzenie neuronów pleksus myentericus (utrata NO, VIP). Objawy: dysfagia, regurgitacja.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-083',
    text: 'Termogeneza poposiłkowa jest NAJWIĘKSZA po spożyciu:',
    options: [
      { id: 'a', text: 'tłuszczów' },
      { id: 'b', text: 'węglowodanów' },
      { id: 'c', text: 'alkoholu' },
      { id: 'd', text: 'białek' },
      { id: 'e', text: 'wody' }
    ],
    correctOptionId: 'd',
    explanation: 'TEF (thermic effect of food): BIAŁKA 20-30%! > węglowodany 5-10% > tłuszcze 0-3%. Dieta wysokobiałkowa ↑ wydatek energetyczny. Dlatego białko "sycące" - dużo energii na jego przetworzenie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-084',
    text: 'Pompa protonowa w komórkach okładzinowych to:',
    options: [
      { id: 'a', text: 'Na⁺/K⁺-ATPaza' },
      { id: 'b', text: 'Ca²⁺-ATPaza' },
      { id: 'c', text: 'H⁺/K⁺-ATPaza' },
      { id: 'd', text: 'H⁺/Na⁺-wymiennik' },
      { id: 'e', text: 'Cl⁻/HCO₃⁻-wymiennik' }
    ],
    correctOptionId: 'c',
    explanation: 'H⁺/K⁺-ATPaza = pompa protonowa. Wymienia H⁺ (do światła żołądka) na K⁺. Inhibitory pompy protonowej (PPI: omeprazol) bezpośrednio ją blokują → silne hamowanie HCl. Na⁺/K⁺-ATPaza to pompa sodowo-potasowa (w każdej komórce).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-085',
    text: 'Leptyna jest wydzielana przez:',
    options: [
      { id: 'a', text: 'żołądek' },
      { id: 'b', text: 'trzustkę' },
      { id: 'c', text: 'adipocyty' },
      { id: 'd', text: 'podwzgórze' },
      { id: 'e', text: 'wątrobę' }
    ],
    correctOptionId: 'c',
    explanation: 'Leptyna = ADIPOCYTY (tkanka tłuszczowa). Sygnalizuje mózgowi "zbiorniki pełne, przestań jeść". Grelina (żołądek) = sygnalizuje głód. U otyłych wysoka leptyna, ale oporność na nią.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-086',
    text: 'Leptyna hamuje wydzielanie:',
    options: [
      { id: 'a', text: 'gastryny' },
      { id: 'b', text: 'sekretyny' },
      { id: 'c', text: 'neuropeptydu Y' },
      { id: 'd', text: 'CCK' },
      { id: 'e', text: 'insuliny' }
    ],
    correctOptionId: 'c',
    explanation: 'Leptyna HAMUJE neuropeptyd Y (NPY) w podwzgórzu. NPY pobudza ośrodek głodu. Leptyna ↑ → NPY ↓ → mniejszy apetyt. To kaskada sygnałów sytości.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-087',
    text: 'Ośrodek głodu znajduje się w:',
    options: [
      { id: 'a', text: 'korze mózgowej' },
      { id: 'b', text: 'pniu mózgu' },
      { id: 'c', text: 'móżdżku' },
      { id: 'd', text: 'podwzgórzu' },
      { id: 'e', text: 'wzgórzu' }
    ],
    correctOptionId: 'd',
    explanation: 'Ośrodek głodu i sytości = PODWZGÓRZE (hypothalamus). Głód: jądro boczne, sytość: jądro brzuszno-przyśrodkowe. Leptyna hamuje głód, grelina pobudza. Układ limbiczny też wpływa (emocjonalne jedzenie).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-088',
    text: 'Przepływ krwi przez wątrobę wynosi około:',
    options: [
      { id: 'a', text: '500 mL/min' },
      { id: 'b', text: '1500 mL/min' },
      { id: 'c', text: '3000 mL/min' },
      { id: 'd', text: '100 mL/min' },
      { id: 'e', text: '5000 mL/min' }
    ],
    correctOptionId: 'b',
    explanation: '~1500 mL/min (25-30% rzutu serca!). 75% z żyły wrotnej (krew żylna z jelit), 25% z tętnicy wątrobowej (bogata w O₂). Wątroba ma podwójne ukrwienie.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-089',
    text: 'Wątroba syntetyzuje wszystkie poniższe białka OPRÓCZ:',
    options: [
      { id: 'a', text: 'albumin' },
      { id: 'b', text: 'fibrynogenu' },
      { id: 'c', text: 'gammaglobulin' },
      { id: 'd', text: 'alfa-globulin' },
      { id: 'e', text: 'protrombiny' }
    ],
    correctOptionId: 'c',
    explanation: 'Gammaglobuliny (immunoglobuliny/przeciwciała) = układ LIMFATYCZNY (limfocyty B, komórki plazmatyczne), NIE wątroba! Wątroba syntetyzuje: albuminy, alfa/beta-globuliny, fibrynogen, czynniki krzepnięcia.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-090',
    text: 'Kosmki jelitowe mają długość około:',
    options: [
      { id: 'a', text: '5-10 mm' },
      { id: 'b', text: '0,5-1 mm' },
      { id: 'c', text: '0,01-0,05 mm' },
      { id: 'd', text: '10-20 mm' },
      { id: 'e', text: '2-5 mm' }
    ],
    correctOptionId: 'b',
    explanation: 'Kosmki: 0,5-1 mm długości. Każdy kosmek ma mikrokosmki (mikrowłoski) → łączna powierzchnia jelita cienkiego ~300 m²! (jak kort tenisowy). W kosmku: enterocyty, kom. kubkowe, naczynia chłonne (lacteal), naczynia krwionośne.',
    topic: 'S-8: Układ pokarmowy.'
  },

  // ============================================
  // DODATKOWE PYTANIA Z EGZAMINÓW
  // ============================================

  {
    id: 'physio-valkyria-091',
    text: 'Wydzielanie pepsynogenu jest stymulowane przez:',
    options: [
      { id: 'a', text: 'sekretynę i somatostatynę' },
      { id: 'b', text: 'VIP i GIP' },
      { id: 'c', text: 'acetylocholinę i gastrynę' },
      { id: 'd', text: 'insulinę i glukagon' },
      { id: 'e', text: 'prostaglandyny' }
    ],
    correctOptionId: 'c',
    explanation: 'ACh (z n. X) + gastryna → komórki główne → pepsynogen ↑. Mechanizm: ACh bezpośrednio i przez GRP → gastryna → kom. główne. Sekretyna i somatostatyna HAMUJĄ wydzielanie pepsynogenu.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-092',
    text: 'Autokatalizą pepsynogenu oznacza, że:',
    options: [
      { id: 'a', text: 'pepsyna hamuje własną aktywność' },
      { id: 'b', text: 'pepsyna aktywuje kolejne cząsteczki pepsynogenu' },
      { id: 'c', text: 'HCl ciągle jest potrzebny do aktywacji' },
      { id: 'd', text: 'pepsyna rozkłada sama siebie' },
      { id: 'e', text: 'pepsynogen aktywuje się spontanicznie' }
    ],
    correctOptionId: 'b',
    explanation: 'Autokataliza = pozytywne sprzężenie zwrotne! HCl aktywuje pierwszy pepsynogen → pepsyna może SAMA aktywować więcej pepsynogenu (bez potrzeby więcej HCl). Dlatego trawienie przyspiesza lawinowo.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-093',
    text: 'Insulina wpływa na wydzielanie leptyny poprzez:',
    options: [
      { id: 'a', text: 'hamowanie adipocytów' },
      { id: 'b', text: 'pobudzanie adipocytów do wydzielania leptyny' },
      { id: 'c', text: 'blokowanie receptorów leptynowych' },
      { id: 'd', text: 'hamowanie ośrodka sytości' },
      { id: 'e', text: 'nie wpływa na leptynę' }
    ],
    correctOptionId: 'b',
    explanation: 'Spożycie pokarmu → insulina ↑ → adipocyty → leptyna ↑ → mózg "jestem najedzony". To pętla ujemnego sprzężenia zwrotnego regulująca łaknienie. Insulina POBUDZA wydzielanie leptyny.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-094',
    text: 'Całkowita przemiana materii (CPM) zależy od wszystkich czynników OPRÓCZ:',
    options: [
      { id: 'a', text: 'wysiłku fizycznego' },
      { id: 'b', text: 'hormonów tarczycy' },
      { id: 'c', text: 'rodzaju pokarmu' },
      { id: 'd', text: 'ciąży' },
      { id: 'e', text: 'grupy krwi' }
    ],
    correctOptionId: 'e',
    explanation: 'CPM = PPM + aktywność fizyczna + TEF + termogeneza adaptacyjna. Zależy od: wysiłku, hormonów (T3/T4 ↑ metabolizm), rodzaju pokarmu (TEF), ciąży, wieku, płci. Grupa krwi NIE wpływa na metabolizm.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-095',
    text: 'Podstawowa przemiana materii (PPM):',
    options: [
      { id: 'a', text: 'uwzględnia wysiłek fizyczny' },
      { id: 'b', text: 'wzrasta z wiekiem' },
      { id: 'c', text: 'określa minimalny wydatek energetyczny w spoczynku' },
      { id: 'd', text: 'jest wyrażana w gramach' },
      { id: 'e', text: 'nie zależy od masy ciała' }
    ],
    correctOptionId: 'c',
    explanation: 'PPM = MINIMALNA energia do podtrzymania życia (na czczo, w spoczynku, w termoneutralna temp.). MALEJE z wiekiem, wyrażana w kcal/dobę, ZALEŻY od masy ciała. "Ile pali silnik na postoju".',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-096',
    text: 'Czas przejścia pokarmu przez cały przewód pokarmowy wynosi około:',
    options: [
      { id: 'a', text: '6-12 godzin' },
      { id: 'b', text: '2-4 godziny' },
      { id: 'c', text: '24-72 godzin' },
      { id: 'd', text: '5-7 dni' },
      { id: 'e', text: '1-2 godziny' }
    ],
    correctOptionId: 'c',
    explanation: 'Jama ustna (sekundy) → przełyk (5-10s) → żołądek (2-6h) → jelito cienkie (3-5h) → jelito grube (12-48h). Łącznie: 24-72h. Zmienność: błonnik ↓ czas, zaparcia ↑ czas.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-097',
    text: 'Zastawka krętniczo-kątnicza otwiera się pod wpływem:',
    options: [
      { id: 'a', text: 'somatostatyny' },
      { id: 'b', text: 'treści w jelicie ślepym' },
      { id: 'c', text: 'pobudzenia nerwu błędnego' },
      { id: 'd', text: 'niskiego pH' },
      { id: 'e', text: 'CCK' }
    ],
    correctOptionId: 'c',
    explanation: 'Zastawka krętniczo-kątnicza: normalnie ZAMKNIĘTA. Otwiera: (1) n. X (odruch żołądkowo-krętniczy), (2) rozciąganie jelita krętego. Treść w jelicie ślepym/grubym ją ZAMYKA (zapobiega cofaniu).',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-098',
    text: 'Które zdanie o sekretynie jest NIEPRAWDZIWE:',
    options: [
      { id: 'a', text: 'hamuje wydzielanie HCl' },
      { id: 'b', text: 'pobudza wydzielanie soku trzustkowego bogatego w HCO₃⁻' },
      { id: 'c', text: 'hamuje motorykę żołądka' },
      { id: 'd', text: 'pobudza wydzielanie gastryny' },
      { id: 'e', text: 'jest wydzielana przy pH < 4,5' }
    ],
    correctOptionId: 'd',
    explanation: 'Sekretyna NIE pobudza gastryny - wręcz przeciwnie, raczej pośrednio hamuje (przez zmniejszenie kwaśności → mniej stymulacji kom. G). Sekretyna hamuje żołądek i pobudza trzustkę/żółć.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-099',
    text: 'Które zdanie o CCK jest NIEPRAWDZIWE:',
    options: [
      { id: 'a', text: 'kurczy pęcherzyk żółciowy' },
      { id: 'b', text: 'rozkurcza zwieracz Oddiego' },
      { id: 'c', text: 'pobudza wydzielanie soku trzustkowego bogatego w enzymy' },
      { id: 'd', text: 'przyspiesza opróżnianie żołądka' },
      { id: 'e', text: 'jest wydzielana przez komórki I' }
    ],
    correctOptionId: 'd',
    explanation: 'CCK HAMUJE (spowalnia) opróżnianie żołądka, nie przyspiesza! Logika: tłuszcze w dwunastnicy → CCK → "zwolnij żołądku". CCK kurczy pęcherzyk, rozkurcza Oddiego, pobudza enzymy trzustkowe.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-100',
    text: 'Bakterie jelitowe w jelicie grubym syntetyzują wszystkie poniższe witaminy OPRÓCZ:',
    options: [
      { id: 'a', text: 'witaminy K' },
      { id: 'b', text: 'biotyny' },
      { id: 'c', text: 'kwasu foliowego' },
      { id: 'd', text: 'witaminy C' },
      { id: 'e', text: 'witaminy B12' }
    ],
    correctOptionId: 'd',
    explanation: 'Mikrobiom syntetyzuje: K, B12, biotynę, kwas foliowy, B2, B6. Witamina C NIE jest syntetyzowana przez bakterie jelitowe - musi pochodzić z diety (człowiek nie ma enzymu do jej syntezy). Cytrusy, papryka, kapusta.',
    topic: 'S-8: Układ pokarmowy.'
  },

  {
    id: 'physio-valkyria-101',
      text: 'Tylny płat przysadki mózgowej wydziela:',
      options: [
        { id: 'a', text: 'prolaktynę i hormon wzrostu' },
        { id: 'b', text: 'oksytocynę i wazopresynę' },
        { id: 'c', text: 'FSH i LH' },
        { id: 'd', text: 'ACTH i TSH' },
        { id: 'e', text: 'somatostatynę i dopaminę' }
      ],
      correctOptionId: 'b',
      explanation: 'Tylny płat (neurohypophysis) = MAGAZYN, nie fabryka! Oksytocyna i wazopresyna są SYNTETYZOWANE w podwzgórzu (jądra nadwzrokowe i przykomorowe), a tylko MAGAZYNOWANE i WYDZIELANE z tylnego płata. Przedni płat produkuje: GH, PRL, ACTH, TSH, FSH, LH. Łatwe do zapamiętania: tylny płat = 2 hormony zaczynające się na O i W (oksytocyna, wazopresyna/ADH).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-102',
      text: 'Insulina jest wytwarzana przez:',
      options: [
        { id: 'a', text: 'komórki A wysp Langerhansa' },
        { id: 'b', text: 'komórki D wysp Langerhansa' },
        { id: 'c', text: 'komórki B wysp Langerhansa' },
        { id: 'd', text: 'komórki F wysp Langerhansa' },
        { id: 'e', text: 'komórki C tarczycy' }
      ],
      correctOptionId: 'c',
      explanation: 'Wyspy Langerhansa - "ABDF": A = glukAgon (α), B = insulina (β) - najliczniejsze 60-75%!, D = somatostatyna (δ), F = polipeptyd trzustkowy (PP). Komórki B są w CENTRUM wyspy, otoczone przez A. Mnemonik: "B jak Blood sugar down" - insulina obniża cukier!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-103',
      text: 'Wydalanie łożyska i błon płodowych z macicy jest charakterystyczne dla:',
      options: [
        { id: 'a', text: 'I okresu porodu' },
        { id: 'b', text: 'II okresu porodu' },
        { id: 'c', text: 'III okresu porodu' },
        { id: 'd', text: 'IV okresu porodu' },
        { id: 'e', text: '0 okresu porodu' }
      ],
      correctOptionId: 'c',
      explanation: 'Okresy porodu: I = rozwarcie szyjki + odejście wód, II = wydalenie płodu (właściwy poród), III = wydalenie łożyska i błon płodowych (popłód). Mnemonik: "1-2-3 = Rozwarcie-Rodzenie-Resztki". III okres trwa ok. 5-30 min po urodzeniu dziecka.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-104',
      text: 'Funkcją parathormonu NIE jest:',
      options: [
        { id: 'a', text: 'resorpcja zwrotna jonów Ca²⁺ w kanalikach nerkowych' },
        { id: 'b', text: 'zwiększone wydalanie z moczem fosforanów' },
        { id: 'c', text: 'zwiększenie wchłaniania wapnia z przewodu pokarmowego' },
        { id: 'd', text: 'zahamowanie uwalniania jonów Ca²⁺ z tkanki kostnej' },
        { id: 'e', text: 'pobudzenie powstawania w nerkach witaminy D3' }
      ],
      correctOptionId: 'd',
      explanation: 'PTH = "Podnieś Ten Hipo(kalcemię)" - ZAWSZE podnosi Ca²⁺! Działania PTH: ↑resorpcja Ca z kości (NIE hamowanie!), ↑reabsorpcja Ca w nerkach, ↑wydalanie fosforanów, ↑aktywna wit.D3 → ↑wchłanianie Ca z jelit. Odpowiedź D jest ODWROTNA do prawdy - PTH UWALNIA wapń z kości, nie hamuje!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-105',
      text: 'Wskaż PRAWDZIWE zdanie dotyczące witaminy D:',
      options: [
        { id: 'a', text: 'aktywny hormon (kalcytriol) powstaje z kalcydiolu w nerkach' },
        { id: 'b', text: 'nie ma możliwości dostarczania jej z pokarmem' },
        { id: 'c', text: 'dobowe zapotrzebowanie wynosi 10-40 jednostek' },
        { id: 'd', text: 'nie można zatruć się witaminą D' },
        { id: 'e', text: 'aktywna forma powstaje w wątrobie' }
      ],
      correctOptionId: 'a',
      explanation: 'Szlak witaminy D: Skóra (7-dehydrocholesterol + UV → cholekalcyferol) → WĄTROBA (→ 25-OH = kalcydiol) → NERKI (→ 1,25-(OH)₂ = kalcyTRIol = AKTYWNA forma). Można się zatruć (hiperkalcemia!), dobowe zapotrzebowanie = 400-800 IU, można dostarczać z pokarmem (tłuste ryby, żółtko).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-106',
      text: 'Funkcją ludzkiego hormonu wzrostu NIE jest:',
      options: [
        { id: 'a', text: 'zwiększenie stężenia wolnych kwasów tłuszczowych we krwi' },
        { id: 'b', text: 'zmniejszenie stężenia glukozy we krwi' },
        { id: 'c', text: 'pobudzenie syntezy białek komórkowych' },
        { id: 'd', text: 'poszerzenie chrząstek przynasadowych kości długich' },
        { id: 'e', text: 'zatrzymanie jonów wapnia' }
      ],
      correctOptionId: 'b',
      explanation: 'GH ma działanie PRZECIWINSULINOWE (diabetogenne)! GH: ↑lipoliza → ↑WKT, ↓transport glukozy do komórek → ↑glikemia (NIE zmniejsza!), ↑synteza białek, ↑wzrost kości przez IGF-1. Mnemonik: "GH = Glucose High" - podnosi glukozę, nie obniża!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-107',
      text: 'Katecholaminy działając przez receptory β₂ powodują:',
      options: [
        { id: 'a', text: 'zmniejszenie glikogenolizy' },
        { id: 'b', text: 'rozszerzenie oskrzeli' },
        { id: 'c', text: 'zmniejszenie wydzielania potu' },
        { id: 'd', text: 'zwężenie naczyń krwionośnych' },
        { id: 'e', text: 'zwolnienie akcji serca' }
      ],
      correctOptionId: 'b',
      explanation: 'β₂ = "Bronchi 2 relax"! Receptory β₂: rozszerzenie oskrzeli (leki na astmę!), rozszerzenie naczyń (w mięśniach), ↑glikogenoliza w mięśniach, relaksacja macicy. β₁ = serce (↑siła, ↑częstość). α₁ = skurcz naczyń, wydzielanie potu. Salbutamol = agonista β₂ stosowany w astmie.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-108',
      text: 'Które z poniższych jest działaniem hormonów tarczycy?',
      options: [
        { id: 'a', text: 'zwiększenie stężenia cholesterolu w osoczu' },
        { id: 'b', text: 'zwiększenie częstości i siły skurczów serca' },
        { id: 'c', text: 'zmniejszenie zużycia tlenu' },
        { id: 'd', text: 'zmniejszenie termogenezy' },
        { id: 'e', text: 'zwolnienie przemiany materii' }
      ],
      correctOptionId: 'b',
      explanation: 'Hormony tarczycy = "rozpalacz metabolizmu"! T3/T4: ↑zużycie O₂, ↑termogeneza, ↑HR i siła serca (nasilają działanie katecholamin), ↓cholesterol (nadczynność = niski cholesterol!), ↑przemiana materii. Nadczynność = tachykardia, chudnięcie, pocenie, nerwowość.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-109',
      text: 'Insulina powoduje:',
      options: [
        { id: 'a', text: 'nasilenie rozpadu białek' },
        { id: 'b', text: 'zwiększenie transportu glukozy do komórek mózgu' },
        { id: 'c', text: 'obniżenie stężenia glukozy we krwi' },
        { id: 'd', text: 'nasilenie ketogenezy w wątrobie' },
        { id: 'e', text: 'zmniejszenie przenikania potasu do komórek' }
      ],
      correctOptionId: 'c',
      explanation: 'Insulina = "hormon magazynujący"! Działa na GLUT-4 w mięśniach i tkance tłuszczowej (NIE mózg - tam GLUT-1 niezależny od insuliny!). ↓glikemia, ↑synteza glikogenu, ↑lipogeneza, HAMUJE ketogenezę, ↑synteza białek, ↑wchłanianie K⁺ do komórek. Hiperkaliemia → dajemy insulinę + glukozę!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-110',
      text: 'Działanie antagonistyczne dla parathormonu ma:',
      options: [
        { id: 'a', text: 'glukagon' },
        { id: 'b', text: 'kalcytonina' },
        { id: 'c', text: 'aldosteron' },
        { id: 'd', text: 'kortyzol' },
        { id: 'e', text: 'wazopresyna' }
      ],
      correctOptionId: 'b',
      explanation: 'PTH vs Kalcytonina = "Yang vs Yin wapnia"! PTH ↑Ca²⁺ (z kości, nerek, jelit), kalcytonina ↓Ca²⁺ (hamuje osteoklasty, ↑wydalanie Ca z moczem). Kalcytonina z komórek C tarczycy, PTH z przytarczyc. Pamiętaj: CalciTONina = TONE down calcium (obniża)!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-111',
      text: 'Przedni płat przysadki mózgowej wydziela wszystkie poniższe OPRÓCZ:',
      options: [
        { id: 'a', text: 'prolaktyny' },
        { id: 'b', text: 'hormonu wzrostu' },
        { id: 'c', text: 'wazopresyny' },
        { id: 'd', text: 'ACTH' },
        { id: 'e', text: 'TSH' }
      ],
      correctOptionId: 'c',
      explanation: 'Przedni płat (adenohypophysis) = "fabryka 6 hormonów": GH, PRL, ACTH, TSH, FSH, LH. Mnemonik: "FLAT PiG" = FSH, LH, ACTH, TSH, Prolactin, Growth hormone. Wazopresyna (ADH) i oksytocyna = tylny płat (ale produkowane w podwzgórzu!).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-112',
      text: 'Wskaż PRAWDZIWE zdanie dotyczące kortyzolu:',
      options: [
        { id: 'a', text: 'wytwarzany przez warstwę kłębkowatą kory nadnerczy' },
        { id: 'b', text: 'zmniejsza katabolizm białek' },
        { id: 'c', text: 'jego uwalnianie hamowane jest przez sam kortyzol' },
        { id: 'd', text: 'hamuje glukoneogenezę' },
        { id: 'e', text: 'zwiększa liczbę limfocytów' }
      ],
      correctOptionId: 'c',
      explanation: 'Kortyzol = klasyczne ujemne sprzężenie zwrotne! Warstwa PASMOWATA (nie kłębkowata - ta robi aldosteron). Kortyzol: ↑katabolizm białek, ↑glukoneogeneza, ↓limfocyty (immunosupresja), działanie przeciwzapalne. "GFR" warstwy: Glomerulosa=aldosteron, Fasciculata=kortyzol, Reticularis=androgeny.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-113',
      text: 'Największe wydzielanie ludzkiej gonadotropiny kosmówkowej (hCG) przypada na:',
      options: [
        { id: 'a', text: '1. tydzień ciąży' },
        { id: 'b', text: '8. tydzień ciąży' },
        { id: 'c', text: '14. tydzień ciąży' },
        { id: 'd', text: '20. tydzień ciąży' },
        { id: 'e', text: '38. tydzień ciąży' }
      ],
      correctOptionId: 'b',
      explanation: 'hCG = "hormon ciążowy" wykrywany w testach! Szczyt w 8-10 tygodniu, potem spada. Funkcja: utrzymuje ciałko żółte → produkcja progesteronu do ~10-12 tyg., potem łożysko przejmuje. Bardzo wysokie hCG = ciąża mnoga lub zaśniad groniasty. Testy ciążowe wykrywają hCG!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-114',
      text: 'Wskaż PRAWDZIWE zdanie dotyczące wpływu hormonów na metabolizm wapnia:',
      options: [
        { id: 'a', text: 'parathormon zmniejsza stężenie wapnia w osoczu' },
        { id: 'b', text: 'kalcytonina obniża stężenie wapnia we krwi' },
        { id: 'c', text: 'parathormon hamuje tworzenie aktywnej witaminy D3' },
        { id: 'd', text: 'kalcytonina zwiększa resorpcję wapnia z kości' },
        { id: 'e', text: 'parathormon zwiększa wydalanie wapnia z moczem' }
      ],
      correctOptionId: 'b',
      explanation: 'Kalcytonina = "Calcium TO NIzej"! Obniża Ca²⁺ przez: hamowanie osteoklastów (↓resorpcja z kości), ↑wydalanie Ca z moczem. PTH robi ODWROTNIE: ↑Ca²⁺, ↑aktywną wit.D3, ↑reabsorpcję Ca w nerkach (↓wydalanie). Kalcytonina fizjologicznie mniej ważna niż PTH.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-115',
      text: 'Czynniki HAMUJĄCE wydzielanie hormonu wzrostu to:',
      options: [
        { id: 'a', text: 'sen i hipoglikemia' },
        { id: 'b', text: 'wysiłek fizyczny i stres' },
        { id: 'c', text: 'wzrost stężenia wolnych kwasów tłuszczowych i IGF-1' },
        { id: 'd', text: 'GHRH i arginina' },
        { id: 'e', text: 'hipoglikemia i aminokwasy' }
      ],
      correctOptionId: 'c',
      explanation: 'GH HAMUJĄ: IGF-1 (ujemne sprzężenie!), hiperglikemia, ↑WKT, somatostatyna, kortyzol. GH STYMULUJĄ: GHRH, sen, stres, wysiłek, hipoglikemia, aminokwasy (arginina). Logika: masz dużo energii (↑glukoza, ↑WKT) = nie potrzebujesz GH do mobilizacji.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-116',
      text: 'Katecholaminy działając przez receptory α₁ powodują:',
      options: [
        { id: 'a', text: 'rozszerzenie oskrzeli' },
        { id: 'b', text: 'zwężenie naczyń krwionośnych' },
        { id: 'c', text: 'stymulację wydzielania insuliny' },
        { id: 'd', text: 'pobudzenie motoryki przewodu pokarmowego' },
        { id: 'e', text: 'rozszerzenie naczyń w mięśniach' }
      ],
      correctOptionId: 'b',
      explanation: 'α₁ = "Attack mode"! Skurcz naczyń (↑RR), skurcz zwieraczy, rozszerzenie źrenic, ↑wydzielanie potu, skurcz mięśni przywłosowych (gęsia skórka). α₂ = hamowanie wydzielania insuliny i NA. Fenylefryna = agonista α₁ (krople do nosa - obkurczają błonę).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-117',
      text: 'Działanie kortyzolu obejmuje:',
      options: [
        { id: 'a', text: 'wzmacnianie stymulującego wpływu insuliny na transport glukozy' },
        { id: 'b', text: 'zwiększenie liczby limfocytów' },
        { id: 'c', text: 'hamowanie reakcji alergicznych' },
        { id: 'd', text: 'zmniejszenie objętości wyrzutowej serca' },
        { id: 'e', text: 'hamowanie glukoneogenezy' }
      ],
      correctOptionId: 'c',
      explanation: 'Kortyzol = "naturalny lek przeciwzapalny i przeciwalergiczny"! ↓limfocyty, ↓reakcje immunologiczne/alergiczne/zapalne. Działanie PRZECIWINSULINOWE (↑glikemia). ↑katabolizm białek, ↑glukoneogeneza, ↑objętość wyrzutowa, ↑wrażliwość naczyń na NA. Dlatego sterydy stosuje się w alergiach!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-118',
      text: 'Nadmiar hormonów tarczycy prowadzi do:',
      options: [
        { id: 'a', text: 'senności i przyrostu masy ciała' },
        { id: 'b', text: 'chudnięcia i wzmożonej potliwości' },
        { id: 'c', text: 'zwolnienia czynności serca' },
        { id: 'd', text: 'zmniejszenia wydzielania GH' },
        { id: 'e', text: 'suchej skóry i wypadania włosów' }
      ],
      correctOptionId: 'b',
      explanation: 'Nadczynność tarczycy = "metabolizm na sterydach"! Chudnięcie (mimo zwiększonego apetytu!), tachykardia, wzmożona potliwość, nerwowość, drżenie rąk, biegunki, nietolerancja ciepła. Niedoczynność = przeciwnie: tycie, bradykardia, senność, zaparcia, sucha skóra.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-119',
      text: 'Bodźcem zwiększającym wydzielanie adrenaliny i noradrenaliny NIE jest:',
      options: [
        { id: 'a', text: 'obniżenie ciśnienia na skutek utraty krwi' },
        { id: 'b', text: 'zmniejszenie zawartości glukozy we krwi' },
        { id: 'c', text: 'zmniejszenie prężności tlenu' },
        { id: 'd', text: 'podwyższenie temperatury ciała' },
        { id: 'e', text: 'czynnik emocjonalny (stres)' }
      ],
      correctOptionId: 'd',
      explanation: 'Katecholaminy = "hormony walki/ucieczki"! Bodźce: hipoglikemia, hipoksja, hipowolemia (krwotok), stres, ból, zimno. Gorączka NIE jest typowym bodźcem - raczej jest efektem infekcji, która może wtórnie aktywować układ współczulny, ale sama temperatura ↑ nie jest bezpośrednim stymulatorem.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-120',
      text: 'Za wydzielanie glukagonu odpowiadają:',
      options: [
        { id: 'a', text: 'komórki B wysp trzustkowych' },
        { id: 'b', text: 'komórki D wysp trzustkowych' },
        { id: 'c', text: 'komórki A wysp trzustkowych' },
        { id: 'd', text: 'komórki F wysp trzustkowych' },
        { id: 'e', text: 'komórki C tarczycy' }
      ],
      correctOptionId: 'c',
      explanation: 'A = α = glukAgon! Komórki A (alfa) stanowią ~20% wysp, otaczają centralne komórki B. Mnemonik: "Alphabetically first = Alpha cells = glucAgon". Glukagon ↑glikemię (antagonista insuliny). Komórki C tarczycy = kalcytonina (inny gruczoł!).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-121',
      text: 'Przytarczyce wydzielają:',
      options: [
        { id: 'a', text: 'kalcytoninę' },
        { id: 'b', text: 'parathormon' },
        { id: 'c', text: 'TSH' },
        { id: 'd', text: 'katecholaminy' },
        { id: 'e', text: 'tyroksynę' }
      ],
      correctOptionId: 'b',
      explanation: 'PRZYtarczyce = PaRaTHormon! 4 małe gruczoły na tylnej powierzchni tarczycy. PTH reguluje Ca²⁺ (↑stężenie). Kalcytonina = komórki C TARCZYCY (nie przytarczyc!). Usunięcie przytarczyc → hipokalcemia → tężyczka!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-122',
      text: 'Wskaż PRAWDZIWE zdanie dotyczące glukagonu:',
      options: [
        { id: 'a', text: 'wytwarzany przez komórki beta trzustki' },
        { id: 'b', text: 'jego uwalnianie hamowane jest przez stres' },
        { id: 'c', text: 'powoduje wzrost glikogenolizy w wątrobie' },
        { id: 'd', text: 'hamuje ketogenezę' },
        { id: 'e', text: 'obniża stężenie glukozy we krwi' }
      ],
      correctOptionId: 'c',
      explanation: 'Glukagon = "hormon głodu" = antagonista insuliny! Komórki A (alfa), NIE beta. Stres/wysiłek STYMULUJĄ glukagon. Działania: ↑glikogenoliza w wątrobie, ↑glukoneogeneza, ↑ketogeneza, ↑lipoliza → ↑glikemia. Ratuje przed hipoglikemią!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-123',
      text: 'Odejście wód płodowych i rozwarcie szyjki macicy jest charakterystyczne dla:',
      options: [
        { id: 'a', text: '0 okresu porodu' },
        { id: 'b', text: 'I okresu porodu' },
        { id: 'c', text: 'II okresu porodu' },
        { id: 'd', text: 'III okresu porodu' },
        { id: 'e', text: 'IV okresu porodu' }
      ],
      correctOptionId: 'b',
      explanation: 'I okres porodu = najdłuższy! Obejmuje: skurcze przepowiadające → odejście wód → pełne rozwarcie szyjki (10 cm). Może trwać 8-18h u pierwiastek. II okres = wydalenie płodu. "I = Inicjacja" - przygotowanie dróg rodnych.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-124',
      text: 'Działanie kalcytoniny obejmuje:',
      options: [
        { id: 'a', text: 'zwiększenie wchłaniania zwrotnego wapnia w nerkach' },
        { id: 'b', text: 'hamowanie uwalniania wapnia z kości' },
        { id: 'c', text: 'zwiększenie tworzenia aktywnej witaminy D3' },
        { id: 'd', text: 'zwiększenie stężenia wapnia we krwi' },
        { id: 'e', text: 'pobudzenie osteoklastów' }
      ],
      correctOptionId: 'b',
      explanation: 'Kalcytonina = "ochroniarz kości"! HAMUJE osteoklasty → ↓resorpcja Ca z kości, ↑wydalanie Ca z moczem → ↓Ca²⁺ we krwi. Stosowana w leczeniu osteoporozy i hiperkalcemii. Fizjologicznie mniej istotna niż PTH - usunięcie tarczycy nie powoduje istotnych zmian Ca.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-125',
      text: 'Witamina D:',
      options: [
        { id: 'a', text: 'dostarczana jest wyłącznie z pokarmem' },
        { id: 'b', text: 'aktywna forma (kalcytriol) powstaje w wątrobie' },
        { id: 'c', text: 'zwiększa wchłanianie wapnia w przewodzie pokarmowym' },
        { id: 'd', text: 'dobowe zapotrzebowanie wynosi 10-40 jednostek' },
        { id: 'e', text: 'jej nadmiar jest bezpiecznie usuwany przez nerki' }
      ],
      correctOptionId: 'c',
      explanation: 'Witamina D = "hormon słoneczny"! Powstaje w skórze (UV) LUB z pokarmem. Aktywacja: skóra → wątroba (25-OH) → NERKI (1,25-(OH)₂ = kalcytriol). ↑wchłanianie Ca i P z jelit. Zapotrzebowanie 400-800 IU/dobę. MOŻNA się zatruć → hiperkalcemia, nudności, wymioty!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-126',
      text: 'Czynniki STYMULUJĄCE wydzielanie hormonu wzrostu to:',
      options: [
        { id: 'a', text: 'hiperglikemia i IGF-1' },
        { id: 'b', text: 'somatostatyna i kortyzol' },
        { id: 'c', text: 'stres i wysiłek fizyczny' },
        { id: 'd', text: 'wzrost wolnych kwasów tłuszczowych' },
        { id: 'e', text: 'hiperglikemia i wysycenie energetyczne' }
      ],
      correctOptionId: 'c',
      explanation: 'GH STYMULUJĄ: stres, wysiłek, sen (nocny szczyt!), hipoglikemia, aminokwasy (arginina), GHRH. GH HAMUJĄ: somatostatyna, IGF-1, hiperglikemia, ↑WKT, kortyzol. Logika: organizm potrzebuje GH gdy brakuje energii lub jest stres metaboliczny.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-127',
      text: 'Katecholaminy:',
      options: [
        { id: 'a', text: 'zwężają naczynia przez receptory β₂' },
        { id: 'b', text: 'zwiększają wydzielanie reniny przez receptory α₁' },
        { id: 'c', text: 'zwiększają siłę skurczu serca przez receptory β₁' },
        { id: 'd', text: 'zmniejszają glikogenolizę w mięśniach przez receptory β₂' },
        { id: 'e', text: 'stymulują wydzielanie insuliny przez receptory α₂' }
      ],
      correctOptionId: 'c',
      explanation: 'β₁ = "B-one for heart"! Serce: ↑siła (inotropia+), ↑częstość (chronotropia+), ↑przewodzenie (dromotropia+). β₂ ROZSZERZAJĄ naczynia (nie zwężają!). Renina ↑ przez β₁ (nie α₁). β₂ ZWIĘKSZAJĄ glikogenolizę. α₂ HAMUJĄ insulinę (nie stymulują).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-128',
      text: 'Niedobór hormonów tarczycy prowadzi do:',
      options: [
        { id: 'a', text: 'przyspieszenia metabolizmu' },
        { id: 'b', text: 'spadku masy ciała' },
        { id: 'c', text: 'senności' },
        { id: 'd', text: 'tachykardii' },
        { id: 'e', text: 'biegunki' }
      ],
      correctOptionId: 'c',
      explanation: 'Niedoczynność = "wszystko zwolnione"! Senność, przyrost masy ciała, bradykardia, zaparcia, sucha skóra, wypadanie włosów, ochrypły głos, obrzęk śluzowaty, uczucie zimna. Przeciwieństwo nadczynności. Hashimoto = najczęstsza przyczyna niedoczynności.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-129',
      text: 'Tężyczka:',
      options: [
        { id: 'a', text: 'jest spowodowana podwyższeniem wapnia w osoczu' },
        { id: 'b', text: 'objawia się obniżoną pobudliwością nerwów' },
        { id: 'c', text: 'jest spowodowana wzrostem stężenia glukagonu' },
        { id: 'd', text: 'objawia się nadmiernymi skurczami mięśni szkieletowych' },
        { id: 'e', text: 'jest leczona przez podanie kalcytoniny' }
      ],
      correctOptionId: 'd',
      explanation: 'Tężyczka = hipokalcemia → ↑pobudliwość nerwowo-mięśniowa! Objawy: skurcze mięśni, "ręka położnika", drętwienia, kurcz krtani (stridor). Objaw Chvostka (skurcz twarzy po opukaniu n. twarzowego), objaw Trousseau (skurcz po założeniu mankietu). Leczenie: Ca²⁺ i.v.!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-130',
      text: 'Rolą adrenaliny NIE jest:',
      options: [
        { id: 'a', text: 'rozszerzanie naczyń krwionośnych w mięśniach szkieletowych' },
        { id: 'b', text: 'zwiększenie stężenia glukozy we krwi' },
        { id: 'c', text: 'rozkurcz mięśni gładkich przewodu pokarmowego' },
        { id: 'd', text: 'rozszerzanie naczyń krwionośnych w skórze' },
        { id: 'e', text: 'przyspieszenie akcji serca' }
      ],
      correctOptionId: 'd',
      explanation: 'Adrenalina = "fight or flight"! Rozszerza naczynia w MIĘŚNIACH (β₂ - potrzeba krwi do ucieczki!), ale ZWĘŻA w skórze i błonach śluzowych (α₁ - nie chcesz wykrwawić się z ran!). ↑HR, ↑glikemia, rozkurcz jelit (żeby nie tracić energii na trawienie).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-131',
      text: 'Pod względem budowy chemicznej insulina należy do:',
      options: [
        { id: 'a', text: 'pochodnych cholesterolu' },
        { id: 'b', text: 'pochodnych tyrozyny' },
        { id: 'c', text: 'hormonów steroidowych' },
        { id: 'd', text: 'hormonów peptydowych' },
        { id: 'e', text: 'katecholamin' }
      ],
      correctOptionId: 'd',
      explanation: 'Insulina = PEPTYD (51 aminokwasów, 2 łańcuchy A+B połączone mostkami S-S)! Hormony peptydowe: insulina, glukagon, GH, PTH, ADH, oksytocyna. Steroidy: kortyzol, aldosteron, hormony płciowe. Pochodne tyrozyny: T3/T4, katecholaminy.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-132',
      text: 'Hormony steroidowe:',
      options: [
        { id: 'a', text: 'działają przez receptory błonowe' },
        { id: 'b', text: 'są hydrofilne i nie przenikają przez błony' },
        { id: 'c', text: 'mają krótki okres półtrwania (minuty)' },
        { id: 'd', text: 'łączą się z receptorami cytoplazmatycznymi lub jądrowymi' },
        { id: 'e', text: 'nie wymagają białek transportowych we krwi' }
      ],
      correctOptionId: 'd',
      explanation: 'Steroidy = LIPOFILNE → łatwo przechodzą przez błony → receptory WEWNĄTRZKOMÓRKOWE (cytoplazma/jądro) → wpływ na transkrypcję genów. Długi okres półtrwania (godziny). Potrzebują białek transportowych (np. transkortyna dla kortyzolu, SHBG dla hormonów płciowych).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-133',
      text: 'Drugim przekaźnikiem dla hormonów peptydowych jest najczęściej:',
      options: [
        { id: 'a', text: 'kompleks receptor-hormon' },
        { id: 'b', text: 'cAMP lub Ca²⁺' },
        { id: 'c', text: 'mRNA' },
        { id: 'd', text: 'cholesterol' },
        { id: 'e', text: 'tyrozyna' }
      ],
      correctOptionId: 'b',
      explanation: 'Hormony peptydowe = HYDROFILNE → nie wchodzą do komórki → receptor błonowy → białko G → cyklaza adenylanowa → cAMP LUB fosfolipaza C → IP₃ → Ca²⁺. "Telefon do komórki" - hormon dzwoni z zewnątrz, cAMP/Ca przekazuje wiadomość w środku!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-134',
      text: 'Działanie autokrynne hormonu oznacza:',
      options: [
        { id: 'a', text: 'działanie na komórki odległe przez krew' },
        { id: 'b', text: 'działanie na sąsiednie komórki' },
        { id: 'c', text: 'działanie na komórkę, która wydzieliła hormon' },
        { id: 'd', text: 'działanie przez układ nerwowy' },
        { id: 'e', text: 'działanie przez przewód pokarmowy' }
      ],
      correctOptionId: 'c',
      explanation: 'AUTO-krynne = na SAMĄ SIEBIE! Para-krynne = na sąsiada. Endo-krynne = przez krew na odległe komórki. Neuro-endokrynne = neuron wydziela hormon do krwi. Przykład autokrynny: komórka nowotworowa produkująca czynniki wzrostu dla siebie.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-135',
      text: 'Ujemne sprzężenie zwrotne w regulacji hormonów oznacza, że:',
      options: [
        { id: 'a', text: 'hormon docelowy stymuluje wydzielanie hormonu tropowego' },
        { id: 'b', text: 'hormon docelowy hamuje wydzielanie hormonu tropowego' },
        { id: 'c', text: 'oba hormony wzajemnie się stymulują' },
        { id: 'd', text: 'nie ma żadnej regulacji zwrotnej' },
        { id: 'e', text: 'hormon tropowy hamuje gruczoł docelowy' }
      ],
      correctOptionId: 'b',
      explanation: 'Ujemne sprzężenie = HAMOWANIE! Przykład: ↑kortyzol → ↓ACTH → ↓CRH. To jak termostat: za gorąco → wyłącz grzanie. DODATNIE sprzężenie jest rzadkie (np. estradiol → ↑LH przed owulacją = wyjątek od reguły!).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-136',
      text: 'Hormon uwalniający kortykotropinę (CRH) jest wydzielany przez:',
      options: [
        { id: 'a', text: 'przedni płat przysadki' },
        { id: 'b', text: 'tylny płat przysadki' },
        { id: 'c', text: 'podwzgórze' },
        { id: 'd', text: 'korę nadnerczy' },
        { id: 'e', text: 'tarczycę' }
      ],
      correctOptionId: 'c',
      explanation: 'Podwzgórze = "dyrektor hormonalny"! Produkuje hormony uwalniające: CRH, TRH, GnRH, GHRH, oraz hamujące: somatostatyna (SRIH), dopamina (PIH). Te hormony idą do przysadki przez krążenie wrotne. CRH → ACTH → kortyzol. Oś podwzgórze-przysadka-nadnercza (HPA).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-137',
      text: 'Prolaktyna:',
      options: [
        { id: 'a', text: 'jest wydzielana przez tylny płat przysadki' },
        { id: 'b', text: 'jej wydzielanie jest stymulowane przez dopaminę' },
        { id: 'c', text: 'jej wydzielanie wzrasta w ciąży' },
        { id: 'd', text: 'ma swój gruczoł docelowy (gonadotropowy)' },
        { id: 'e', text: 'hamuje laktację' }
      ],
      correctOptionId: 'c',
      explanation: 'PRL = "hormon mleka"! Przedni płat przysadki. Dopamina = PIF (Prolactin Inhibiting Factor) = HAMUJE PRL (leki blokujące dopaminę → hiperprolaktynemia!). ↑10x w ciąży. Nie ma gruczołu docelowego - działa bezpośrednio na gruczoł sutkowy. STYMULUJE laktację!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-138',
      text: 'ACTH jest wydzielany w rytmie:',
      options: [
        { id: 'a', text: 'infradobowym (28-dniowym)' },
        { id: 'b', text: 'okołodobowym z maksimum rano' },
        { id: 'c', text: 'okołodobowym z maksimum wieczorem' },
        { id: 'd', text: 'stałym bez zmian dobowych' },
        { id: 'e', text: 'ultradobowym (co godzinę)' }
      ],
      correctOptionId: 'b',
      explanation: 'ACTH i kortyzol = rytm OKOŁODOBOWY! Maksimum 6-8 rano (budzenie), minimum ~północ. Dlatego sterydy daje się rano (naśladowanie fizjologii). Pobieranie kortyzolu rano! Rytm infradobowy = dłuższy niż doba (np. 28-dniowy cykl miesiączkowy).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-139',
      text: 'Hormon wzrostu działa na wzrost organizmu głównie przez:',
      options: [
        { id: 'a', text: 'bezpośredni wpływ na kości' },
        { id: 'b', text: 'stymulację wydzielania IGF-1' },
        { id: 'c', text: 'hamowanie somatostatyny' },
        { id: 'd', text: 'pobudzenie insuliny' },
        { id: 'e', text: 'hamowanie glukagonu' }
      ],
      correctOptionId: 'b',
      explanation: 'GH → wątroba → IGF-1 (somatomedyna) → WZROST! IGF-1 działa na chrząstki nasadowe, syntezę białek, wzrost mięśni. GH ma też działania BEZPOŚREDNIE (lipoliza, przeciwinsulinowe), ale WZROST głównie przez IGF-1. IGF-1 hamuje zwrotnie GH.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-140',
      text: 'Nadmierne wydzielanie GH u dorosłych powoduje:',
      options: [
        { id: 'a', text: 'gigantyzm' },
        { id: 'b', text: 'karłowatość przysadkową' },
        { id: 'c', text: 'akromegalię' },
        { id: 'd', text: 'zespół Cushinga' },
        { id: 'e', text: 'niedoczynność tarczycy' }
      ],
      correctOptionId: 'c',
      explanation: 'Akromegalia = ↑GH po zarośnięciu nasad kostnych! Powiększenie: dłonie, stopy, twarz, narządy wewnętrzne. Gigantyzm = ↑GH PRZED zarośnięciem nasad → nadmierny wzrost wzwyż. Karłowatość = niedobór GH u dzieci. Obie choroby najczęściej z gruczolaka przysadki.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-141',
      text: 'Wazopresyna (ADH):',
      options: [
        { id: 'a', text: 'zwiększa wydalanie wody przez nerki' },
        { id: 'b', text: 'jest syntetyzowana w tylnym płacie przysadki' },
        { id: 'c', text: 'otwiera kanały wodne w kanalikach zbiorczych' },
        { id: 'd', text: 'jej wydzielanie hamuje wzrost osmolalności' },
        { id: 'e', text: 'rozszerza naczynia krwionośne' }
      ],
      correctOptionId: 'c',
      explanation: 'ADH = AntyDiuretyczny = ZATRZYMUJE wodę! Syntetyzowany w PODWZGÓRZU, magazynowany w tylnym płacie. Otwiera akwaporyny (AQP-2) w kanalikach zbiorczych → ↑reabsorpcja wody. ↑osmolalność → ↑ADH. W dużych dawkach kurczy naczynia (wazopresyna). Niedobór = moczówka prosta.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-142',
      text: 'Oksytocyna:',
      options: [
        { id: 'a', text: 'hamuje skurcze macicy podczas porodu' },
        { id: 'b', text: 'hamuje wydzielanie mleka' },
        { id: 'c', text: 'jest wydzielana w odpowiedzi na ssanie piersi' },
        { id: 'd', text: 'jest produkowana przez przedni płat przysadki' },
        { id: 'e', text: 'zmniejsza więzi społeczne' }
      ],
      correctOptionId: 'c',
      explanation: 'Oksytocyna = "hormon miłości i przywiązania"! POBUDZA skurcze macicy (poród, po porodzie), STYMULUJE wypływ mleka (nie produkcję - to PRL!). Odruch: ssanie → oksytocyna → skurcz komórek mioepitelialnych → wypływ mleka. Syntetyzowana w podwzgórzu!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-143',
      text: 'W syntezie hormonów tarczycy niezbędny jest:',
      options: [
        { id: 'a', text: 'żelazo' },
        { id: 'b', text: 'jod' },
        { id: 'c', text: 'wapń' },
        { id: 'd', text: 'cynk' },
        { id: 'e', text: 'miedź' }
      ],
      correctOptionId: 'b',
      explanation: 'JOD = kluczowy dla T3/T4! T4 ma 4 atomy jodu, T3 ma 3. Niedobór jodu → niedoczynność → kompensacyjny przerost tarczycy = WOLE endemiczne. Dlatego sól jest jodowana! Tarczyca aktywnie wychwytuje jod (30-40x stężenie we krwi) przez symporter NIS.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-144',
      text: 'Tyroksyna (T4) różni się od trijodotyroniny (T3) tym, że:',
      options: [
        { id: 'a', text: 'T3 jest formą nieaktywną' },
        { id: 'b', text: 'T4 jest wydzielana w większej ilości' },
        { id: 'c', text: 'T3 ma dłuższy okres półtrwania' },
        { id: 'd', text: 'T4 ma większe powinowactwo do receptorów' },
        { id: 'e', text: 'T3 powstaje tylko w tarczycy' }
      ],
      correctOptionId: 'b',
      explanation: 'T4:T3 = 20:1 w wydzielaniu! Ale T3 = forma BARDZIEJ aktywna (większe powinowactwo do receptorów). 80% T3 powstaje z T4 w tkankach obwodowych (dejodynacja). T4 = długi t½ (5-7 dni), T3 = krótki t½ (1-3 dni). T4 = "prohormon", T3 = "aktywny".',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-145',
      text: 'TSH:',
      options: [
        { id: 'a', text: 'jest produkowany przez tarczycę' },
        { id: 'b', text: 'jest hamowany przez TRH' },
        { id: 'c', text: 'stymuluje wszystkie etapy syntezy hormonów tarczycy' },
        { id: 'd', text: 'jest hormonem steroidowym' },
        { id: 'e', text: 'jego wydzielanie rośnie przy nadczynności tarczycy' }
      ],
      correctOptionId: 'c',
      explanation: 'TSH = Thyroid Stimulating Hormone z PRZYSADKI! Stymuluje: wychwyt jodu, syntezę tyreoglobuliny, jodowanie, uwalnianie T3/T4. TRH STYMULUJE TSH (nie hamuje!). Wysoki T3/T4 → niski TSH (ujemne sprzężenie). W nadczynności TSH jest NISKI!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-146',
      text: 'Diagnostyka chorób tarczycy - wysokie TSH i niskie T4 wskazuje na:',
      options: [
        { id: 'a', text: 'nadczynność tarczycy' },
        { id: 'b', text: 'pierwotną niedoczynność tarczycy' },
        { id: 'c', text: 'wtórną niedoczynność tarczycy' },
        { id: 'd', text: 'prawidłową funkcję tarczycy' },
        { id: 'e', text: 'gruczolak przysadki produkujący TSH' }
      ],
      correctOptionId: 'b',
      explanation: 'Wysokie TSH + niskie T4 = tarczyca NIE odpowiada → PIERWOTNA niedoczynność! Przysadka "krzyczy" (↑TSH), ale tarczyca "nie słyszy". WTÓRNA niedoczynność = problem w przysadce → niskie TSH I niskie T4. Nadczynność = niskie TSH, wysokie T4.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-147',
      text: 'Hormony tarczycy transportowane są we krwi głównie w postaci:',
      options: [
        { id: 'a', text: 'wolnej' },
        { id: 'b', text: 'związanej z albuminą' },
        { id: 'c', text: 'związanej z globuliną wiążącą tyroksynę (TBG)' },
        { id: 'd', text: 'związanej z hemoglobiną' },
        { id: 'e', text: 'rozpuszczonej w lipidach osocza' }
      ],
      correctOptionId: 'c',
      explanation: 'TBG = główny "autobus" dla T3/T4! ~70% T4 związane z TBG, reszta z transtyretyną i albuminą. Tylko ~0.03% T4 i ~0.3% T3 krąży WOLNE - i ta frakcja jest aktywna biologicznie! Ciąża → ↑TBG → ↑całkowite T4, ale wolne T4 norma.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-148',
      text: 'Warstwa kłębkowata kory nadnerczy wydziela:',
      options: [
        { id: 'a', text: 'kortyzol' },
        { id: 'b', text: 'aldosteron' },
        { id: 'c', text: 'androgeny' },
        { id: 'd', text: 'adrenalinę' },
        { id: 'e', text: 'noradrenalinę' }
      ],
      correctOptionId: 'b',
      explanation: '"GFR" od zewnątrz: Glomerulosa (kłębkowata) = aldosteron (mineralokortykoid), Fasciculata (pasmowata) = kortyzol (glikokortykoid), Reticularis (siatkowata) = androgeny. Mnemonik: "Salt, Sugar, Sex" = kolejność warstw od zewnątrz. Rdzeń = katecholaminy!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-149',
      text: 'Głównym stymulatorem wydzielania aldosteronu jest:',
      options: [
        { id: 'a', text: 'ACTH' },
        { id: 'b', text: 'angiotensyna II' },
        { id: 'c', text: 'kortyzol' },
        { id: 'd', text: 'ANP' },
        { id: 'e', text: 'wazopresyna' }
      ],
      correctOptionId: 'b',
      explanation: 'Układ RAA: Renina → Angiotensyna I → (ACE) → Angiotensyna II → ALDOSTERON! ACTH ma tylko niewielki wpływ. Bodźce do aldosteronu: ↑ang II, ↑K⁺, ↓Na⁺. ANP HAMUJE aldosteron. Inhibitory ACE blokują tę oś → ↓aldosteron → ↓RR.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-150',
      text: 'Aldosteron powoduje w nerkach:',
      options: [
        { id: 'a', text: 'zwiększenie wydalania sodu' },
        { id: 'b', text: 'zwiększenie reabsorpcji sodu i wydalania potasu' },
        { id: 'c', text: 'zmniejszenie reabsorpcji wody' },
        { id: 'd', text: 'zwiększenie reabsorpcji potasu' },
        { id: 'e', text: 'zmniejszenie wydalania wodoru' }
      ],
      correctOptionId: 'b',
      explanation: 'Aldosteron = "hormon zatrzymujący sól"! Kanaliki dalsze i zbiorcze: ↑reabsorpcja Na⁺ (z wodą), ↑wydalanie K⁺ i H⁺. Efekt: ↑objętość osocza → ↑RR. Nadmiar aldosteronu (zespół Conna) = hipernatremia, hipokaliemia, nadciśnienie.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-151',
      text: 'Renina jest wydzielana przez:',
      options: [
        { id: 'a', text: 'korę nadnerczy' },
        { id: 'b', text: 'wątrobę' },
        { id: 'c', text: 'aparat przykłębuszkowy nerki' },
        { id: 'd', text: 'płuca' },
        { id: 'e', text: 'trzustkę' }
      ],
      correctOptionId: 'c',
      explanation: 'Renina = enzym proteolityczny z komórek JG (juxtaglomerular) nerki! Bodźce: ↓ciśnienie w tętniczce doprowadzającej, ↓Na⁺ w plamce gęstej, ↑aktywność współczulna. Renina działa na angiotensynogen (z wątroby) → ang I. ACE (głównie w płucach) → ang II.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-152',
      text: 'Kortyzol działa przeciwinsulinowo, co oznacza:',
      options: [
        { id: 'a', text: 'obniża stężenie glukozy we krwi' },
        { id: 'b', text: 'zwiększa transport glukozy do komórek' },
        { id: 'c', text: 'hamuje glukoneogenezę' },
        { id: 'd', text: 'podnosi stężenie glukozy we krwi' },
        { id: 'e', text: 'zwiększa wrażliwość na insulinę' }
      ],
      correctOptionId: 'd',
      explanation: 'Działanie PRZECIW-insulinowe = odwrotne do insuliny! Kortyzol: ↑glukoneogeneza w wątrobie, ↓transport glukozy do tkanek obwodowych → ↑GLIKEMIA. Przewlekły stres/sterydy = ryzyko cukrzycy steroidowej! GH też ma działanie przeciwinsulinowe.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-153',
      text: 'Zespół Cushinga jest spowodowany:',
      options: [
        { id: 'a', text: 'niedoborem kortyzolu' },
        { id: 'b', text: 'nadmiarem kortyzolu' },
        { id: 'c', text: 'niedoborem aldosteronu' },
        { id: 'd', text: 'nadmiarem androgenów' },
        { id: 'e', text: 'niedoborem ACTH' }
      ],
      correctOptionId: 'b',
      explanation: 'Cushing = ↑↑KORTYZOL! Objawy: "księżycowata twarz", bawoli kark, otyłość centralna, rozstępy, osteoporoza, hiperglikemia, nadciśnienie, osłabienie mięśni. Przyczyny: gruczolak przysadki (choroba Cushinga), gruczolak nadnerczy, egzogenne sterydy, ektopowe ACTH.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-154',
      text: 'Zespół Conna jest spowodowany nadmiarem:',
      options: [
        { id: 'a', text: 'kortyzolu' },
        { id: 'b', text: 'ACTH' },
        { id: 'c', text: 'aldosteronu' },
        { id: 'd', text: 'adrenaliny' },
        { id: 'e', text: 'androgenów nadnerczowych' }
      ],
      correctOptionId: 'c',
      explanation: 'Conn = pierwotny hiperaldosteronizm! Najczęściej gruczolak warstwy kłębkowatej. Objawy: nadciśnienie, hipokaliemia (osłabienie, skurcze), zasadowica metaboliczna. ↓renina (bo ↑objętość krwi hamuje RAA). Leczenie: antagoniści aldosteronu (spironolakton).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-155',
      text: 'Rdzeń nadnerczy wydziela głównie:',
      options: [
        { id: 'a', text: 'aldosteron' },
        { id: 'b', text: 'kortyzol' },
        { id: 'c', text: 'adrenalinę' },
        { id: 'd', text: 'androgeny' },
        { id: 'e', text: 'estrogeny' }
      ],
      correctOptionId: 'c',
      explanation: 'Rdzeń = część układu współczulnego! 80% adrenalina, 20% noradrenalina, śladowo dopamina. Komórki chromochłonne = zmodyfikowane neurony. Unerwienie przez włókna przedzwojowe współczulne (acetylocholina). Guz rdzenia = guz chromochłonny (pheochromocytoma).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-156',
      text: 'Adrenalina różni się od noradrenaliny tym, że:',
      options: [
        { id: 'a', text: 'silniej kurczy naczynia obwodowe' },
        { id: 'b', text: 'silniej aktywuje glikogenolizę w wątrobie' },
        { id: 'c', text: 'wolniej przyspiesza akcję serca' },
        { id: 'd', text: 'silniej aktywuje lipolizę' },
        { id: 'e', text: 'podnosi tylko ciśnienie skurczowe' }
      ],
      correctOptionId: 'b',
      explanation: 'A vs NA: Adrenalina = silniejsza glikogenoliza wątrobowa (β₂), rozszerza naczynia w mięśniach (β₂) → ↓ciśnienie rozkurczowe. NA = silniejsza lipoliza, silniejszy skurcz naczyń (α₁) → ↑ciśnienie skurczowe I rozkurczowe. Adrenalina = "metaboliczna", NA = "presyjna".',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-157',
      text: 'Receptor β₁-adrenergiczny znajduje się głównie w:',
      options: [
        { id: 'a', text: 'oskrzelach' },
        { id: 'b', text: 'naczyniach mięśni' },
        { id: 'c', text: 'sercu' },
        { id: 'd', text: 'macicy' },
        { id: 'e', text: 'tkance tłuszczowej trzewnej' }
      ],
      correctOptionId: 'c',
      explanation: 'β₁ = "B-ONE = heart is number ONE"! Serce: ↑siła, ↑częstość, ↑przewodzenie. Nerki: ↑renina. Tkanka tłuszczowa też ma β₁ (lipoliza). β₂ = oskrzela, naczynia mięśni, macica. Beta-blokery kardioselektywne (β₁): metoprolol, bisoprolol.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-158',
      text: 'Wyspy Langerhansa stanowią jaki procent masy trzustki?',
      options: [
        { id: 'a', text: '10-20%' },
        { id: 'b', text: '1-2%' },
        { id: 'c', text: '30-40%' },
        { id: 'd', text: '50-60%' },
        { id: 'e', text: '<0.1%' }
      ],
      correctOptionId: 'b',
      explanation: 'Wyspy to tylko 1-2% masy trzustki, ale SUPER ważne! 1-2 miliony wysp u człowieka, głównie w ogonie trzustki. Reszta trzustki = część zewnątrzwydzielnicza (enzymy trawienne). Zniszczenie wysp = cukrzyca typu 1. Mała część, wielka rola!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-159',
      text: 'Komórki B wysp trzustkowych stanowią:',
      options: [
        { id: 'a', text: '10-15% komórek wysp' },
        { id: 'b', text: '20-25% komórek wysp' },
        { id: 'c', text: '60-75% komórek wysp' },
        { id: 'd', text: '90-95% komórek wysp' },
        { id: 'e', text: '<5% komórek wysp' }
      ],
      correctOptionId: 'c',
      explanation: 'Komórki B (β) = 60-75% = DOMINUJĄ! Położone centralnie w wyspie, otoczone przez komórki A (20%). D = kilka %, F = kilka %. Logiczne - insulina jest potrzebna najczęściej (po każdym posiłku), glukagon rzadziej. Cukrzyca T1 = zniszczenie komórek B.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-160',
      text: 'Insulina powstaje z proinsuliny przez odcięcie:',
      options: [
        { id: 'a', text: 'łańcucha A' },
        { id: 'b', text: 'łańcucha B' },
        { id: 'c', text: 'peptydu C' },
        { id: 'd', text: 'mostków disiarczkowych' },
        { id: 'e', text: 'fragmentu N-końcowego' }
      ],
      correctOptionId: 'c',
      explanation: 'Proinsulina = A + C + B. W ziarnistościach odcinany jest peptyd C (Connecting peptide) → insulina (A+B połączone S-S). Peptyd C wydzielany równomolowo z insuliną! Klinicznie: stężenie peptydu C odróżnia endogenną insulinę od egzogennej (leki).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-161',
      text: 'Insulina zwiększa transport glukozy do komórek przez:',
      options: [
        { id: 'a', text: 'otwieranie kanałów jonowych' },
        { id: 'b', text: 'zwiększenie liczby transporterów GLUT-4 w błonie' },
        { id: 'c', text: 'aktywną pompę glukozową' },
        { id: 'd', text: 'endocytozę glukozy' },
        { id: 'e', text: 'dyfuzję prostą' }
      ],
      correctOptionId: 'b',
      explanation: 'GLUT-4 = transporter zależny od insuliny! W mięśniach i tkance tłuszczowej GLUT-4 "czeka" w pęcherzykach wewnątrzkomórkowych. Insulina → fuzja pęcherzyków z błoną → ↑GLUT-4 na powierzchni → ↑wychwyt glukozy. Mózg ma GLUT-1 (niezależny od insuliny!).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-162',
      text: 'Transport glukozy do mózgu jest:',
      options: [
        { id: 'a', text: 'zależny od insuliny przez GLUT-4' },
        { id: 'b', text: 'niezależny od insuliny przez GLUT-1' },
        { id: 'c', text: 'zależny od glukagonu' },
        { id: 'd', text: 'aktywny, wymagający ATP' },
        { id: 'e', text: 'niemożliwy, mózg używa tylko ketonów' }
      ],
      correctOptionId: 'b',
      explanation: 'Mózg = VIP dla glukozy! GLUT-1 i GLUT-3 = niezależne od insuliny. Mózg ZAWSZE ma dostęp do glukozy (zużywa ~120g/dobę!). Dlatego hipoglikemia jest niebezpieczna - mózg głoduje. W głodzeniu mózg może częściowo używać ketonów, ale preferuje glukozę.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-163',
      text: 'Wydzielanie insuliny jest HAMOWANE przez:',
      options: [
        { id: 'a', text: 'wzrost stężenia glukozy' },
        { id: 'b', text: 'aminokwasy' },
        { id: 'c', text: 'pobudzenie nerwu błędnego' },
        { id: 'd', text: 'somatostatynę' },
        { id: 'e', text: 'GIP i GLP-1' }
      ],
      correctOptionId: 'd',
      explanation: 'Somatostatyna = "hamulec wysp"! Hamuje insulinę, glukagon i GH. Działanie parakrynne w wyspach. Też HAMUJĄ: układ współczulny (α₂), stres, wysiłek, hipoksja. STYMULUJĄ: ↑glukoza, aminokwasy, n. błędny, inkretyny (GIP, GLP-1), glukagon.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-164',
      text: 'Inkretyny (GIP, GLP-1) są to hormony:',
      options: [
        { id: 'a', text: 'trzustkowe hamujące insulinę' },
        { id: 'b', text: 'jelitowe stymulujące wydzielanie insuliny' },
        { id: 'c', text: 'przysadkowe regulujące wzrost' },
        { id: 'd', text: 'nadnerczowe regulujące ciśnienie' },
        { id: 'e', text: 'tarczycowe regulujące metabolizm' }
      ],
      correctOptionId: 'b',
      explanation: 'Inkretyny = "efekt inkretynowy" = insulina wyższa po jedzeniu doustnym niż po glukzie i.v.! GIP (z K cells) i GLP-1 (z L cells) jelita cienkiego. Stymulują insulinę zależnie od glukozy. Leki: analogi GLP-1 (semaglutyd), inhibitory DPP-4 (sitagliptyna) w cukrzycy T2.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-165',
      text: 'W cukrzycy typu 1:',
      options: [
        { id: 'a', text: 'występuje insulinooporność przy wysokim stężeniu insuliny' },
        { id: 'b', text: 'dochodzi do autoimmunologicznego zniszczenia komórek B' },
        { id: 'c', text: 'leczeniem pierwszego wyboru są doustne leki' },
        { id: 'd', text: 'choroba rozwija się głównie w starszym wieku' },
        { id: 'e', text: 'otyłość jest głównym czynnikiem ryzyka' }
      ],
      correctOptionId: 'b',
      explanation: 'T1DM = autoimmunologiczne zniszczenie komórek β → BRAK insuliny → konieczna insulinoterapia od początku! Młody wiek (dzieci, młodzież). T2DM = insulinooporność + względny niedobór, starsi, otyłość, początkowo tabletki. T1 = "insulin-dependent", T2 = "non-insulin-dependent" (choć później może być).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-166',
      text: 'Glukagon działa na:',
      options: [
        { id: 'a', text: 'mięśnie szkieletowe i wątrobę' },
        { id: 'b', text: 'głównie wątrobę i tkankę tłuszczową' },
        { id: 'c', text: 'tylko trzustkę' },
        { id: 'd', text: 'mózg i nerki' },
        { id: 'e', text: 'wszystkie tkanki jednakowo' }
      ],
      correctOptionId: 'b',
      explanation: 'Glukagon = "hormon wątrobowy"! Głównie WĄTROBA: glikogenoliza, glukoneogeneza, ketogeneza. Tkanka tłuszczowa: lipoliza (WKT + glicerol). NIE działa na mięśnie szkieletowe (brak receptorów) - tam adrenalina robi glikogenolizę! Mięśnie nie uwalniają glukozy (brak G-6-fosfatazy).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-167',
      text: 'Wydzielanie glukagonu jest STYMULOWANE przez:',
      options: [
        { id: 'a', text: 'hiperglikemię' },
        { id: 'b', text: 'insulinę' },
        { id: 'c', text: 'hipoglikemię i aminokwasy' },
        { id: 'd', text: 'somatostatynę' },
        { id: 'e', text: 'wzrost wolnych kwasów tłuszczowych' }
      ],
      correctOptionId: 'c',
      explanation: 'Glukagon STYMULUJĄ: hipoglikemia (główny bodziec!), aminokwasy (zwł. glukogenne: alanina), stres, wysiłek, kortyzol, β₂-adrenergiczne. HAMUJĄ: hiperglikemia, insulina, somatostatyna, WKT, ketony, α₁-adrenergiczne. Logika: niski cukier → podnieś go!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-168',
      text: 'Ketogeneza w wątrobie jest:',
      options: [
        { id: 'a', text: 'hamowana przez glukagon' },
        { id: 'b', text: 'stymulowana przez insulinę' },
        { id: 'c', text: 'stymulowana przez glukagon i niedobór insuliny' },
        { id: 'd', text: 'niezależna od hormonów' },
        { id: 'e', text: 'hamowana przez głodzenie' }
      ],
      correctOptionId: 'c',
      explanation: 'Ketogeneza = produkcja ciał ketonowych z WKT w wątrobie. ↑przy: niskiej insulinie, wysokim glukagonie (↑stosunek glukagon/insulina), głodzeniu, cukrzycy T1. Ketony = paliwo alternatywne dla mózgu i mięśni. Nadmiar → kwasica ketonowa (DKA) w cukrzycy!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-169',
      text: 'Somatostatyna trzustkowa:',
      options: [
        { id: 'a', text: 'stymuluje wydzielanie insuliny i glukagonu' },
        { id: 'b', text: 'hamuje wydzielanie insuliny i glukagonu' },
        { id: 'c', text: 'działa tylko na hormony wzrostu' },
        { id: 'd', text: 'stymuluje opróżnianie żołądka' },
        { id: 'e', text: 'zwiększa sekrecję enzymów trzustkowych' }
      ],
      correctOptionId: 'b',
      explanation: 'Somatostatyna = "uniwersalny hamulec"! Z komórek D wysp hamuje: insulinę, glukagon, GH, TSH, gastrynę, VIP. Opóźnia opróżnianie żołądka, hamuje sekrecję trzustki. Działanie parakrynne w wyspach. Analog oktreotyd stosowany w akromegalii, nowotworach neuroendokrynnych.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-170',
      text: 'PTH zwiększa stężenie wapnia we krwi przez działanie na:',
      options: [
        { id: 'a', text: 'tylko kości' },
        { id: 'b', text: 'tylko nerki' },
        { id: 'c', text: 'tylko jelito' },
        { id: 'd', text: 'kości, nerki i pośrednio jelito' },
        { id: 'e', text: 'tarczycę i przytarczyce' }
      ],
      correctOptionId: 'd',
      explanation: 'PTH = "3 drogi do ↑Ca²⁺"! 1) KOŚCI: stymuluje osteoklasty → resorpcja Ca. 2) NERKI: ↑reabsorpcja Ca, ↑synteza kalcytriolu, ↓reabsorpcja fosforanów. 3) JELITO: pośrednio przez ↑aktywną wit.D → ↑wchłanianie Ca. Triada!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-171',
      text: 'Hipokalcemia powoduje:',
      options: [
        { id: 'a', text: 'zmniejszoną pobudliwość nerwowo-mięśniową' },
        { id: 'b', text: 'zwiększone wydzielanie kalcytoniny' },
        { id: 'c', text: 'zwiększone wydzielanie PTH' },
        { id: 'd', text: 'śpiączkę hiperkalcemiczną' },
        { id: 'e', text: 'zmniejszone wydzielanie PTH' }
      ],
      correctOptionId: 'c',
      explanation: 'Niski Ca²⁺ → przytarczyce "krzyczą" → ↑PTH → ↑Ca! Ujemne sprzężenie zwrotne. Hipokalcemia = ↑pobudliwość nerwowo-mięśniowa (nie zmniejszona!) → tężyczka. Śpiączka = przy HIperkalcemii. Kalcytonina spada przy niskim Ca.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-172',
      text: 'W organizmie człowieka znajduje się około:',
      options: [
        { id: 'a', text: '100 g wapnia' },
        { id: 'b', text: '1100 g wapnia' },
        { id: 'c', text: '5000 g wapnia' },
        { id: 'd', text: '10 g wapnia' },
        { id: 'e', text: '50 g wapnia' }
      ],
      correctOptionId: 'b',
      explanation: '~1100 g (1.1 kg) Ca w organizmie, 99% w KOŚCIACH jako hydroksyapatyt! Tylko 1% pozakostny (osocze, komórki). Prawidłowe stężenie w osoczu: 2.2-2.6 mmol/l. Formy: zjonizowany ~50% (aktywny!), związany z albuminami ~40%, z anionami ~10%.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-173',
      text: 'Aktywna forma witaminy D3 (kalcytriol) powstaje w:',
      options: [
        { id: 'a', text: 'skórze' },
        { id: 'b', text: 'wątrobie' },
        { id: 'c', text: 'nerkach' },
        { id: 'd', text: 'jelicie cienkim' },
        { id: 'e', text: 'kościach' }
      ],
      correctOptionId: 'c',
      explanation: 'Szlak wit.D: SKÓRA (cholekalcyferol z UV) → WĄTROBA (25-hydroksylacja → kalcydiol) → NERKI (1α-hydroksylacja → 1,25-(OH)₂D₃ = kalcyTRIOL = AKTYWNA). PTH stymuluje ten ostatni krok! Niewydolność nerek → ↓aktywnej wit.D → hipokalcemia.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-174',
      text: 'Krzywica jest spowodowana niedoborem:',
      options: [
        { id: 'a', text: 'witaminy A' },
        { id: 'b', text: 'witaminy C' },
        { id: 'c', text: 'witaminy D' },
        { id: 'd', text: 'witaminy K' },
        { id: 'e', text: 'witaminy B12' }
      ],
      correctOptionId: 'c',
      explanation: 'Krzywica = niedobór wit.D u DZIECI → zaburzenie mineralizacji rosnących kości! Charakterystyczne: guzki czołowe, koraliki na żebrach, skrzywienia kończyn, szerokie nasady. U dorosłych niedobór wit.D → osteomalacja (miękkie kości) i osteoporoza.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-175',
      text: 'Estradiol jest głównie produkowany w:',
      options: [
        { id: 'a', text: 'korze nadnerczy' },
        { id: 'b', text: 'jądrach' },
        { id: 'c', text: 'komórkach ziarnistych jajnika' },
        { id: 'd', text: 'podwzgórzu' },
        { id: 'e', text: 'łożysku (tylko w ciąży)' }
      ],
      correctOptionId: 'c',
      explanation: 'Teoria "dwóch komórek": otoczka wewnętrzna (LH) → androgeny → komórki ziarniste (FSH) → AROMATYZACJA → estradiol! Aromataza przekształca testosteron w estradiol. W ciąży łożysko produkuje estrogeny, ale fizjologicznie głównie jajnik.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-176',
      text: 'Owulacja następuje około:',
      options: [
        { id: 'a', text: '1. dnia cyklu' },
        { id: 'b', text: '7. dnia cyklu' },
        { id: 'c', text: '14. dnia cyklu' },
        { id: 'd', text: '21. dnia cyklu' },
        { id: 'e', text: '28. dnia cyklu' }
      ],
      correctOptionId: 'c',
      explanation: 'Owulacja = środek cyklu! ~14. dzień przy cyklu 28-dniowym. Poprzedzona szczytem LH ("LH surge"). Faza folikularna (1-14) → OWULACJA → faza lutealna (15-28). Temperatura ciała ↑ po owulacji (efekt progesteronu). Płodność: kilka dni przed i dzień po owulacji.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-177',
      text: 'Szczyt LH przed owulacją jest przykładem:',
      options: [
        { id: 'a', text: 'ujemnego sprzężenia zwrotnego' },
        { id: 'b', text: 'dodatniego sprzężenia zwrotnego' },
        { id: 'c', text: 'braku regulacji hormonalnej' },
        { id: 'd', text: 'działania parakrynnego' },
        { id: 'e', text: 'działania autokrynnego' }
      ],
      correctOptionId: 'b',
      explanation: 'WYJĄTEK od reguły! Normalnie estradiol HAMUJE LH (ujemne). Ale przy WYSOKIM stężeniu estradiolu (~12. dzień) następuje przełączenie → estradiol STYMULUJE LH! → gwałtowny szczyt LH → owulacja. Jedyny znany przykład dodatniego sprzężenia w osi podwzgórze-przysadka-gonady.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-178',
      text: 'Progesteron jest głównie produkowany przez:',
      options: [
        { id: 'a', text: 'pęcherzyk Graafa przed owulacją' },
        { id: 'b', text: 'ciałko żółte po owulacji' },
        { id: 'c', text: 'przysadkę mózgową' },
        { id: 'd', text: 'korę nadnerczy' },
        { id: 'e', text: 'tarczycę' }
      ],
      correctOptionId: 'b',
      explanation: 'Progesteron = hormon ciałka żółtego = faza LUTEALNA! Po owulacji pęcherzyk przekształca się w ciałko żółte → produkuje progesteron (i estrogeny). Przygotowuje endometrium na implantację. Jeśli ciąża - ciałko żółte ciążowe utrzymane przez hCG. Bez ciąży - regresja → menstruacja.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-179',
      text: 'Progesteron powoduje:',
      options: [
        { id: 'a', text: 'obniżenie temperatury ciała' },
        { id: 'b', text: 'rozrzedzenie śluzu szyjkowego' },
        { id: 'c', text: 'wzrost temperatury ciała' },
        { id: 'd', text: 'proliferację endometrium' },
        { id: 'e', text: 'stymulację skurczów macicy' }
      ],
      correctOptionId: 'c',
      explanation: 'Progesteron = "pro-gestation" = wspiera ciążę! ↑temperatury ciała (~0.5°C po owulacji - metoda termiczna!), gęsty śluz szyjkowy (bariera dla plemników), faza WYDZIELNICZA endometrium (nie proliferacyjna - to estrogeny!), HAMUJE skurcze macicy (tokolityczny).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-180',
      text: 'Faza proliferacyjna cyklu miesiączkowego odpowiada fazie:',
      options: [
        { id: 'a', text: 'lutealnej w jajniku' },
        { id: 'b', text: 'folikularnej w jajniku' },
        { id: 'c', text: 'miesiączkowej' },
        { id: 'd', text: 'owulacyjnej' },
        { id: 'e', text: 'przedmiesiączkowej' }
      ],
      correctOptionId: 'b',
      explanation: 'Synchronizacja cykli! JAJNIK: faza folikularna (1-14) → owulacja → faza lutealna (15-28). MACICA: menstruacja (1-5) → faza proliferacyjna (6-14) → faza wydzielnicza (15-28). Proliferacja = estrogeny (rosnący pęcherzyk). Wydzielnicza = progesteron (ciałko żółte).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-181',
      text: 'Testosteron jest produkowany głównie przez:',
      options: [
        { id: 'a', text: 'komórki Sertoliego' },
        { id: 'b', text: 'komórki Leydiga' },
        { id: 'c', text: 'nabłonek kanalików nasiennych' },
        { id: 'd', text: 'najądrza' },
        { id: 'e', text: 'prostatę' }
      ],
      correctOptionId: 'b',
      explanation: 'Komórki Leydiga (śródmiąższowe) = fabryka testosteronu! Między kanalikami nasiennymi, stymulowane przez LH. Komórki Sertoliego = "piastunki plemników" w kanalikach, stymulowane przez FSH, produkują inhibinę. Mnemonik: "Leydig = androgens, Sertoli = sperm support".',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-182',
      text: 'FSH u mężczyzn stymuluje:',
      options: [
        { id: 'a', text: 'wydzielanie testosteronu' },
        { id: 'b', text: 'spermatogenezę i komórki Sertoliego' },
        { id: 'c', text: 'komórki Leydiga' },
        { id: 'd', text: 'wydzielanie LH' },
        { id: 'e', text: 'wydzielanie GnRH' }
      ],
      correctOptionId: 'b',
      explanation: 'FSH = Follicle/spermatogeneza Stimulating! U mężczyzn: stymuluje komórki Sertoliego → wspierają spermatogenezę, produkują inhibinę (hamuje FSH), ABP (androgen-binding protein). LH → Leydig → testosteron. Obie gonadotropiny potrzebne do płodności!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-183',
      text: 'Inhibina jest hormonem:',
      options: [
        { id: 'a', text: 'podwzgórzowym hamującym GnRH' },
        { id: 'b', text: 'przysadkowym hamującym TSH' },
        { id: 'c', text: 'gonadalnym hamującym FSH' },
        { id: 'd', text: 'trzustkowym hamującym insulinę' },
        { id: 'e', text: 'nadnerczowym hamującym ACTH' }
      ],
      correctOptionId: 'c',
      explanation: 'Inhibina = z GONAD, selektywnie HAMUJE FSH! U kobiet: komórki ziarniste. U mężczyzn: komórki Sertoliego. Ujemne sprzężenie zwrotne specyficzne dla FSH (nie LH!). "Inhibina inhibits FSH" - proste!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-184',
      text: 'Spermatogeneza zachodzi w temperaturze:',
      options: [
        { id: 'a', text: '37°C' },
        { id: 'b', text: '32°C' },
        { id: 'c', text: '40°C' },
        { id: 'd', text: '25°C' },
        { id: 'e', text: 'niezależnej od temperatury' }
      ],
      correctOptionId: 'b',
      explanation: '~32-34°C = 3-5°C PONIŻEJ temp. ciała! Dlatego jądra są w mosznie POZA ciałem. Mechanizmy termoregulacji: mięsień dźwigacz jądra, splot wiciowaty (wymiana ciepła). Gorączka, gorące kąpiele, siedzący tryb życia mogą upośledzać spermatogenezę!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-185',
      text: 'Kapacytacja plemników zachodzi w:',
      options: [
        { id: 'a', text: 'jądrach' },
        { id: 'b', text: 'najądrzach' },
        { id: 'c', text: 'pęcherzykach nasiennych' },
        { id: 'd', text: 'drogach rodnych kobiety' },
        { id: 'e', text: 'prostacie' }
      ],
      correctOptionId: 'd',
      explanation: 'Kapacytacja = "dojrzewanie końcowe" w drogach rodnych kobiety! Zmiany w błonie plemnika umożliwiające reakcję akrosomalną i zapłodnienie. Trwa kilka godzin. Bez kapacytacji plemnik nie może zapłodnić komórki jajowej. In vitro symuluje się to specjalnymi mediami.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-186',
      text: 'Erytropoetyna jest produkowana głównie przez:',
      options: [
        { id: 'a', text: 'wątrobę u dorosłych' },
        { id: 'b', text: 'nerki u dorosłych' },
        { id: 'c', text: 'śledzionę' },
        { id: 'd', text: 'szpik kostny' },
        { id: 'e', text: 'płuca' }
      ],
      correctOptionId: 'b',
      explanation: 'EPO = 85% z NEREK (komórki śródmiąższowe), 15% wątroba. U płodu głównie wątroba! Bodziec: HIPOKSJA → ↑EPO → ↑erytropoeza w szpiku → więcej RBC. Niewydolność nerek → ↓EPO → niedokrwistość! Rekombinowana EPO stosowana w leczeniu i... dopingu.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-187',
      text: 'Leptyna jest hormonem wydzielanym przez:',
      options: [
        { id: 'a', text: 'podwzgórze' },
        { id: 'b', text: 'trzustkę' },
        { id: 'c', text: 'tkankę tłuszczową' },
        { id: 'd', text: 'żołądek' },
        { id: 'e', text: 'mięśnie' }
      ],
      correctOptionId: 'c',
      explanation: 'Leptyna = "hormon sytości" z adipocytów! ↑masa tłuszczu → ↑leptyna → podwzgórze → ↓łaknienie, ↑termogeneza. Otyłość = często oporność na leptynę (wysokie stężenie, ale brak efektu). Niedobór leptyny = ciągły głód, otyłość. "Leptos" = chudy (cel działania!).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-188',
      text: 'ANP (przedsionkowy peptyd natriuretyczny) powoduje:',
      options: [
        { id: 'a', text: 'retencję sodu i wody' },
        { id: 'b', text: 'wzrost ciśnienia tętniczego' },
        { id: 'c', text: 'zwiększone wydzielanie sodu z moczem' },
        { id: 'd', text: 'stymulację układu RAA' },
        { id: 'e', text: 'skurcz naczyń' }
      ],
      correctOptionId: 'c',
      explanation: 'ANP = "hormon rozciągnięcia przedsionków"! Wydzielany gdy ↑objętość krwi. Działa PRZECIWNIE do aldosteronu: ↑wydalanie Na⁺ i wody, ↓RR, ↓renina, ↓aldosteron. Rozszerza naczynia. Marker niewydolności serca: NT-proBNP (pokrewny hormon z komór).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-189',
      text: 'Hormony peptydowe charakteryzują się:',
      options: [
        { id: 'a', text: 'długim okresem półtrwania' },
        { id: 'b', text: 'działaniem przez receptory jądrowe' },
        { id: 'c', text: 'krótkim okresem półtrwania' },
        { id: 'd', text: 'lipofilnością' },
        { id: 'e', text: 'brakiem potrzeby receptorów' }
      ],
      correctOptionId: 'c',
      explanation: 'Peptydy = HYDROFILNE → nie wchodzą do komórek → receptory BŁONOWE → cAMP/Ca²⁺. Krótki t½ (minuty) bo łatwo rozkładane. Steroidy = lipofilne → receptory wewnątrzkomórkowe → długi t½ (godziny-dni). Peptydy: insulina, glukagon, hormony przysadki.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-190',
      text: 'Działanie permisywne (przyzwalające) kortyzolu polega na:',
      options: [
        { id: 'a', text: 'bezpośredniej stymulacji lipolizy' },
        { id: 'b', text: 'umożliwieniu działania katecholamin na naczynia i tkankę tłuszczową' },
        { id: 'c', text: 'hamowaniu działania innych hormonów' },
        { id: 'd', text: 'zastępowaniu funkcji innych hormonów' },
        { id: 'e', text: 'blokowaniu receptorów adrenergicznych' }
      ],
      correctOptionId: 'b',
      explanation: 'Działanie PERMISYWNE = kortyzol "pozwala" innym działać! Bez kortyzolu katecholaminy nie kurczą naczyń i nie aktywują lipolizy efektywnie. Kortyzol utrzymuje ekspresję receptorów adrenergicznych. Niedoczynność nadnerczy → brak reakcji na stres, hipotonia!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-191',
      text: 'Receptor dla insuliny ma aktywność:',
      options: [
        { id: 'a', text: 'kanału jonowego' },
        { id: 'b', text: 'cyklazy adenylanowej' },
        { id: 'c', text: 'kinazy tyrozynowej' },
        { id: 'd', text: 'fosfolipazy C' },
        { id: 'e', text: 'czynnika transkrypcyjnego' }
      ],
      correctOptionId: 'c',
      explanation: 'Receptor insuliny = RTK (Receptor Tyrosine Kinase)! Struktura: 2α (zewnątrz) + 2β (przezbłonowe). Insulina → autofosforylacja tyrozyn w β → kaskada kinaz → IRS → PI3K/Akt → translokacja GLUT-4, synteza glikogenu. Różni się od typowych GPCR!',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-192',
      text: 'Adrenarche to:',
      options: [
        { id: 'a', text: 'szczyt wydzielania adrenaliny' },
        { id: 'b', text: 'wzrost wydzielania androgenów nadnerczowych przed pokwitaniem' },
        { id: 'c', text: 'pierwsza miesiączka' },
        { id: 'd', text: 'początek wydzielania gonadotropin' },
        { id: 'e', text: 'zanik funkcji nadnerczy' }
      ],
      correctOptionId: 'b',
      explanation: 'Adrenarche = ↑DHEA i androstendionu z nadnerczy ~6-8 lat przed pokwitaniem! Odpowiada za przyspieszenie wzrostu, początek owłosienia łonowego/pachowego. Niezależne od gonadarche (aktywacja osi HPG). "Adren-arche" = "początek-nadnerczy".',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-193',
      text: 'Relaksyna:',
      options: [
        { id: 'a', text: 'kurczy szyjkę macicy' },
        { id: 'b', text: 'zmiękcza więzadła kanału rodnego przed porodem' },
        { id: 'c', text: 'stymuluje wydzielanie FSH' },
        { id: 'd', text: 'jest produkowana przez przysadkę' },
        { id: 'e', text: 'hamuje produkcję mleka' }
      ],
      correctOptionId: 'b',
      explanation: 'Relaksyna = "rozluźnia" na poród! Produkowana przez ciałko żółte i łożysko. Zmiękcza szyjkę macicy, więzadła miednicy, spojenie łonowe. Ułatwia przejście dziecka przez kanał rodny. Hamuje też FSH. "Relax-yna" = relaksuje tkanki łączne.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-194',
      text: 'Tyreoglobulina jest:',
      options: [
        { id: 'a', text: 'białkiem transportowym T4 we krwi' },
        { id: 'b', text: 'receptorem dla TSH' },
        { id: 'c', text: 'glikoproteiną, w której syntetyzowane są hormony tarczycy' },
        { id: 'd', text: 'enzymem jodującym tyrozynę' },
        { id: 'e', text: 'hormonem tarczycy' }
      ],
      correctOptionId: 'c',
      explanation: 'Tyreoglobulina = "rusztowanie" syntezy T3/T4! Duża glikoproteina w koloidzie pęcherzyków. Tyrozyny w TG są jodowane (MIT, DIT) → kondensacja → T3, T4 wciąż w TG. Uwolnienie: endocytoza TG, proteoliza lizosomalna → T3/T4 do krwi. TG = marker raka tarczycy po tyroidektomii.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-195',
      text: 'Peroksydaza tarczycowa uczestniczy w:',
      options: [
        { id: 'a', text: 'transporcie jodu do komórki' },
        { id: 'b', text: 'jodowaniu tyrozyny i kondensacji MIT/DIT' },
        { id: 'c', text: 'proteolizie tyreoglobuliny' },
        { id: 'd', text: 'transporcie T4 we krwi' },
        { id: 'e', text: 'dejodynacji T4 do T3' }
      ],
      correctOptionId: 'b',
      explanation: 'TPO = kluczowy enzym syntezy! Używa H₂O₂ do: 1) utlenienia jodku do jodu, 2) jodowania tyrozyn w TG (→MIT, DIT), 3) kondensacji MIT+DIT→T3, DIT+DIT→T4. Przeciwciała anty-TPO = marker Hashimoto! Tiamazol/propylotiouracyl hamują TPO.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-196',
      text: 'Symporter sodowo-jodowy (NIS) znajduje się:',
      options: [
        { id: 'a', text: 'na granicy z koloidem' },
        { id: 'b', text: 'w błonie podstawnej komórki pęcherzykowej' },
        { id: 'c', text: 'w jądrze komórkowym' },
        { id: 'd', text: 'w lizosomach' },
        { id: 'e', text: 'we krwi jako białko transportowe' }
      ],
      correctOptionId: 'b',
      explanation: 'NIS = "wciągacz jodu" w błonie PODSTAWNEJ (od strony naczyń)! Wtórny transport aktywny: 2Na⁺ + I⁻ do komórki. Stężenie jodu w tarczycy 30-40x wyższe niż we krwi! Pendryna = eksport jodu do koloidu (strona szczytowa). ¹³¹I wykorzystuje NIS w diagnostyce i terapii.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-197',
      text: 'Wole endemiczne jest spowodowane:',
      options: [
        { id: 'a', text: 'nadmiarem jodu w diecie' },
        { id: 'b', text: 'niedoborem jodu w diecie' },
        { id: 'c', text: 'nadmiarem TSH z gruczolaka przysadki' },
        { id: 'd', text: 'autoimmunologicznym zapaleniem tarczycy' },
        { id: 'e', text: 'nadczynnością tarczycy' }
      ],
      correctOptionId: 'b',
      explanation: 'Niedobór jodu → ↓T3/T4 → ↑TSH (ujemne sprzężenie!) → przerost tarczycy = WOLE! "Endemiczne" = występuje w regionach z niedoborem jodu (góry, daleko od morza). Profilaktyka: jodowanie soli. WHO: >50μg/dobę jodu zapobiega wolu.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-198',
      text: 'Choroba Hashimoto jest:',
      options: [
        { id: 'a', text: 'guzem chromochłonnym nadnercza' },
        { id: 'b', text: 'autoimmunologicznym zapaleniem tarczycy prowadzącym do niedoczynności' },
        { id: 'c', text: 'gruczolakiem przysadki produkującym TSH' },
        { id: 'd', text: 'nadczynnością tarczycy z wytrzeszczem' },
        { id: 'e', text: 'niedoborem jodu' }
      ],
      correctOptionId: 'b',
      explanation: 'Hashimoto = autoimmunologiczne zapalenie → NIEDOCZYNNOŚĆ! Przeciwciała anty-TPO, anty-TG. Początkowo może być faza "hashitoxicosis" (uwalnianie hormonów z niszczonych komórek), potem niedoczynność. Najczęstsza przyczyna niedoczynności w krajach rozwiniętych.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-199',
      text: 'Choroba Gravesa-Basedowa jest spowodowana:',
      options: [
        { id: 'a', text: 'niedoborem jodu' },
        { id: 'b', text: 'guzem tarczycy produkującym hormony' },
        { id: 'c', text: 'przeciwciałami stymulującymi receptor TSH' },
        { id: 'd', text: 'nadmiarem TSH z przysadki' },
        { id: 'e', text: 'zapaleniem wirusowym tarczycy' }
      ],
      correctOptionId: 'c',
      explanation: 'Graves = przeciwciała TRAb (TSH Receptor Antibodies) STYMULUJĄ tarczycę → NADCZYNNOŚĆ! Naśladują TSH, ale nie podlegają hamowaniu zwrotnemu. Triada: nadczynność + wole + oftalmopatia (wytrzeszcz). TSH jest NISKI (hamowany przez wysokie T3/T4).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },
    {
      id: 'physio-valkyria-200',
      text: 'Moczówka prosta jest spowodowana:',
      options: [
        { id: 'a', text: 'nadmiarem ADH' },
        { id: 'b', text: 'niedoborem ADH lub opornością na ADH' },
        { id: 'c', text: 'niedoborem aldosteronu' },
        { id: 'd', text: 'nadmiarem insuliny' },
        { id: 'e', text: 'niedoczynnością tarczycy' }
      ],
      correctOptionId: 'b',
      explanation: 'Diabetes INsipidus (bez smaku - mocz rozcieńczony, bez cukru!) = niedobór ADH (centralna - z podwzgórza/przysadki) LUB oporność nerek na ADH (nefrogenna). Objawy: poliuria (nawet 20L/dobę!), polidypsja, hipernatremia, niska osmolalność moczu. Leczenie centralna: desmpresyna (analog ADH).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy'
    },

  // =============================================================================
  // VALKYRIA - PYTANIA ZALICZENIOWE Z ĆWICZEŃ (CX)
  // =============================================================================
  {
    "id": "physio-valkyria-201",
    "text": "Wskaż prawidłowy zakres wartości referencyjnych hematokrytu (HCT) dla dorosłych mężczyzn (wg instrukcji ćwiczeniowej):",
    "options": [
      { "id": "a", "text": "37 – 47 %" },
      { "id": "b", "text": "45 – 55 %" },
      { "id": "c", "text": "35 – 45 %" },
      { "id": "d", "text": "40 – 54 %" },
      { "id": "e", "text": "42 – 52 %" }
    ],
    "correctOptionId": "d",
    "explanation": "📊 **Męskie normy.** Instrukcja podaje precyzyjnie: **40-54%** (0,4-0,54 l/l).\n\n⚠️ PUŁAPKA: 37-47% to norma dla kobiet. 42-52% wygląda wiarygodnie, ale jest zmyślone.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-202",
    "text": "Które zjawisko odpowiada za fizjologicznie wyższy hematokryt we krwi żylnej w porównaniu do tętniczej?",
    "options": [
      { "id": "a", "text": "Zjawisko Hamburgera" },
      { "id": "b", "text": "Efekt Bohra" },
      { "id": "c", "text": "Efekt Haldane'a" },
      { "id": "d", "text": "Zjawisko zbierania osocza" },
      { "id": "e", "text": "Prawo Franka-Starlinga" }
    ],
    "correctOptionId": "a",
    "explanation": "🍔 **Hamburger = Pęcznienie.** Napływ jonów chlorkowych do krwinki (wymiana za wodorowęglany) ciągnie za sobą wodę. Krwinki żylne są 'grubsze', więc zajmują więcej miejsca.\n\n⚠️ PUŁAPKA: Zjawisko zbierania osocza dotyczy naczyń włosowatych (obniża HCT).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-203",
    "text": "W metodzie Sahliego, po zmieszaniu krwi z HCl, należy odczekać określony czas przed rozcieńczaniem. Ile wynosi ten czas?",
    "options": [
      { "id": "a", "text": "Dokładnie 1 minuta" },
      { "id": "b", "text": "Około 30 sekund" },
      { "id": "c", "text": "Minimum 15 minut" },
      { "id": "d", "text": "Około 10 minut" },
      { "id": "e", "text": "Około 5 minut" }
    ],
    "correctOptionId": "e",
    "explanation": "⏳ **Czas na reakcję.** Kwas solny potrzebuje chwili, żeby zniszczyć błony krwinek i zamienić hemoglobinę w hematynę. Instrukcja mówi: mieszać przez ok. **5 minut**.\n\n⚠️ PUŁAPKA: Zbyt szybkie rozcieńczanie da zafałszowany (zbyt jasny) wynik.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-204",
    "text": "Jaka jest objętość krwi pobieranej do pipety przy oznaczaniu liczby erytrocytów metodą komorową?",
    "options": [
      { "id": "a", "text": "4 µl" },
      { "id": "b", "text": "20 µl" },
      { "id": "c", "text": "100 µl" },
      { "id": "d", "text": "200 µl" },
      { "id": "e", "text": "10 µl" }
    ],
    "correctOptionId": "a",
    "explanation": "💧 **Mikroskopijna ilość.** Do probówki z 800 µl NaCl dodajemy tylko **4 µl** krwi. Daje to rozcieńczenie 1:200.\n\n⚠️ PUŁAPKA: 20 µl pobiera się do hemoglobiny (metoda Sahliego).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-205",
    "text": "Który z poniższych parametrów jest niezbędny do obliczenia wskaźnika MCV?",
    "options": [
      { "id": "a", "text": "Liczba erytrocytów i stężenie hemoglobiny" },
      { "id": "b", "text": "Hematokryt i stężenie hemoglobiny" },
      { "id": "c", "text": "Hematokryt i liczba erytrocytów" },
      { "id": "d", "text": "Stężenie hemoglobiny i OB" },
      { "id": "e", "text": "Liczba retikulocytów i hematokryt" }
    ],
    "correctOptionId": "c",
    "explanation": "📐 **MCV = Objętość.** Żeby policzyć średnią objętość jednej cegły, musisz znać objętość całego muru (HCT) i liczbę cegieł (RBC).\n\n⚠️ PUŁAPKA: Hemoglobina jest potrzebna do MCH i MCHC, ale nie do MCV!",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-206",
    "text": "Wartość MCV wynosząca 105 fl wskazuje na:",
    "options": [
      { "id": "a", "text": "Makrocytozę" },
      { "id": "b", "text": "Mikrocytozę" },
      { "id": "c", "text": "Normocytozę" },
      { "id": "d", "text": "Anizocytozę" },
      { "id": "e", "text": "Poikilocytozę" }
    ],
    "correctOptionId": "a",
    "explanation": "🐘 **Powyżej 92 fl.** Norma to 82-92 fl. Wszystko powyżej to duże krwinki (makrocyty).\n\n⚠️ PUŁAPKA: Anizocytoza to różnica w wielkościach, a nie konkretna wielkość.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-207",
    "text": "Jaki jest kolor karboksyhemoglobiny (HbCO)?",
    "options": [
      { "id": "a", "text": "Ciemnowiśniowy" },
      { "id": "b", "text": "Jasnoczerwony" },
      { "id": "c", "text": "Brunatny" },
      { "id": "d", "text": "Czekoladowy" },
      { "id": "e", "text": "Sinoniebieski" }
    ],
    "correctOptionId": "b",
    "explanation": "🍒 **Fałszywy rumieniec.** Zatrucie czadem daje mylący, \"zdrowy\" jasnoczerwony kolor krwi i skóry.\n\n⚠️ PUŁAPKA: Brunatny/czekoladowy to methemoglobina.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-208",
    "text": "Do jakiego rodzaju niedokrwistości prowadzi niedobór witaminy B12?",
    "options": [
      { "id": "a", "text": "Mikrocytowej" },
      { "id": "b", "text": "Makrocytowej" },
      { "id": "c", "text": "Normocytowej" },
      { "id": "d", "text": "Hemolitycznej" },
      { "id": "e", "text": "Sferocytowej" }
    ],
    "correctOptionId": "b",
    "explanation": "📏 **Problem z podziałem.** Brak B12 = brak syntezy DNA. Komórka rośnie, ale nie może się podzielić. Zostaje wielka (Makrocyt).\n\n⚠️ PUŁAPKA: Niedobór żelaza daje mikrocytozę.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-209",
    "text": "Co oznacza skrót MCHC?",
    "options": [
      { "id": "a", "text": "Średnia masa hemoglobiny w krwince" },
      { "id": "b", "text": "Średnia objętość krwinki czerwonej" },
      { "id": "c", "text": "Średnie stężenie hemoglobiny w krwince" },
      { "id": "d", "text": "Średnia liczba krwinek w hematokrycie" },
      { "id": "e", "text": "Maksymalne stężenie hemoglobiny całkowitej" }
    ],
    "correctOptionId": "c",
    "explanation": "🧪 **Concentration.** Ostatnie 'C' w skrócie to Concentration (Stężenie). Wyrażane w g/dl.\n\n⚠️ PUŁAPKA: 'a' to MCH (Mean Corpuscular Hemoglobin - masa).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-210",
    "text": "Wskaż prawidłowy wzór na obliczenie liczby erytrocytów (RBC) w komorze Thoma:",
    "options": [
      { "id": "a", "text": "(a * 4000 * 200) / 16" },
      { "id": "b", "text": "(a * 400 * 20) / 80" },
      { "id": "c", "text": "(a * 200) / 4000" },
      { "id": "d", "text": "(a * 4000 * 200) / 80" },
      { "id": "e", "text": "(a * 100 * 10) / 80" }
    ],
    "correctOptionId": "d",
    "explanation": "🧮 **Kuj na blachę.** Liczba zliczona (a) * Przelicznik objętości (4000) * Rozcieńczenie (200) / Liczba kratek (80).\n\n⚠️ PUŁAPKA: Wzory wyglądają podobnie, różnią się tylko jednym zerem lub mianownikiem.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-211",
    "text": "Jakie stężenie ma roztwór NaCl używany do rozcieńczania krwi przy liczeniu erytrocytów?",
    "options": [
      { "id": "a", "text": "0,9 %" },
      { "id": "b", "text": "3,0 %" },
      { "id": "c", "text": "10,0 %" },
      { "id": "d", "text": "0,1 %" },
      { "id": "e", "text": "5,0 %" }
    ],
    "correctOptionId": "b",
    "explanation": "🧂 **Hipertonia.** Musi być 3%, żeby obkurczyć krwinki (kształt morwy) i zapobiec ich sklejaniu.\n\n⚠️ PUŁAPKA: 0,9% to sól fizjologiczna (izotonik) - tu się nie nadaje, bo krwinki by się rulonizowały.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-212",
    "text": "Wartość hemoglobiny 7,0 g/dl u dorosłego pacjenta oznacza:",
    "options": [
      { "id": "a", "text": "Ciężką niedokrwistość" },
      { "id": "b", "text": "Niedokrwistość łagodną" },
      { "id": "c", "text": "Niedokrwistość zagrażającą życiu" },
      { "id": "d", "text": "Niedokrwistość umiarkowaną" },
      { "id": "e", "text": "Normę dla kobiet w ciąży" }
    ],
    "correctOptionId": "a",
    "explanation": "📉 **Kryteria Anemii:**\nŁagodna: 10-12\nUmiarkowana: 8-10\nCiężka: 6,5 - 8\nZagrażająca życiu: < 6,5\n\n⚠️ PUŁAPKA: Jest blisko granicy życia, ale mieści się w przedziale 'ciężka'.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-213",
    "text": "Jaki metal wchodzi w skład centrum aktywnego hemoglobiny?",
    "options": [
      { "id": "a", "text": "Miedź ($Cu^{2+}$)" },
      { "id": "b", "text": "Magnez ($Mg^{2+}$)" },
      { "id": "c", "text": "Cynk ($Zn^{2+}$)" },
      { "id": "d", "text": "Mangan ($Mn^{2+}$)" },
      { "id": "e", "text": "Żelazo ($Fe^{2+}$)" }
    ],
    "correctOptionId": "e",
    "explanation": "🔩 **Fundamentalne.** Hem wymaga żelaza dwuwartościowego ($Fe^{2+}$). Tylko ono wiąże tlen odwracalnie.\n\n⚠️ PUŁAPKA: Magnez jest w chlorofilu, nie w hemoglobinie.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-214",
    "text": "Podczas wirowania hematokrytu używa się kapilar. W ilu procentach powinny być wypełnione krwią?",
    "options": [
      { "id": "a", "text": "80 – 90 %" },
      { "id": "b", "text": "100 % (do pełna)" },
      { "id": "c", "text": "Około 50 %" },
      { "id": "d", "text": "Maksymalnie 30 %" },
      { "id": "e", "text": "Dokładnie 75 %" }
    ],
    "correctOptionId": "a",
    "explanation": "📏 **Bez przesady.** Instrukcja mówi wyraźnie: wypełnić do 80-90%. Zostawiamy miejsce na plastelinę i margines bezpieczeństwa.\n\n⚠️ PUŁAPKA: Wypełnienie do pełna grozi wylaniem krwi podczas wirowania.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-215",
    "text": "Jaka jest prawidłowa wartość współczynnika, przez który mnożymy wynik HGB w g/dl, aby uzyskać mmol/l?",
    "options": [
      { "id": "a", "text": "1,61" },
      { "id": "b", "text": "0,95" },
      { "id": "c", "text": "10,0" },
      { "id": "d", "text": "0,62" },
      { "id": "e", "text": "0,45" }
    ],
    "correctOptionId": "d",
    "explanation": "✖️ **Przelicznik.** $g/dl \\times 0,62 = mmol/l$. (Bo mmol/l to mniejsza liczba).\n\n⚠️ PUŁAPKA: 1,61 to przelicznik w DRUGĄ stronę (z mmol na g).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-216",
    "text": "Wzrost hematokrytu występuje fizjologicznie w wyniku:",
    "options": [
      { "id": "a", "text": "Ciąży (II trymestr)" },
      { "id": "b", "text": "Intensywnego nawadniania" },
      { "id": "c", "text": "Pobytu w górach" },
      { "id": "d", "text": "Snu fizjologicznego" },
      { "id": "e", "text": "Diety bogatobiałkowej" }
    ],
    "correctOptionId": "c",
    "explanation": "🏔️ **Hipoksja.** Mało tlenu = Nerki robią EPO = Szpik robi więcej RBC = HCT rośnie.\n\n⚠️ PUŁAPKA: Ciąża i nawadnianie OBNIŻAJĄ hematokryt.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-217",
    "text": "Co jest przyczyną sferocytozy wrodzonej?",
    "options": [
      { "id": "a", "text": "Defekt błony erytrocytu" },
      { "id": "b", "text": "Niedobór żelaza" },
      { "id": "c", "text": "Zatrucie ołowiem" },
      { "id": "d", "text": "Autoagresja (przeciwciała)" },
      { "id": "e", "text": "Niedobór enzymu G6PD" }
    ],
    "correctOptionId": "a",
    "explanation": "🎈 **Wadliwy szkielet.** Białka szkieletowe (spektryna/ankiryna) są uszkodzone. Błona jest niestabilna, krwinka traci kształt dysku i robi się kulką.\n\n⚠️ PUŁAPKA: To choroba błony, nie hemoglobiny czy enzymów.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-218",
    "text": "Wskaźnik MCHC poniżej normy (hipochromia) jest typowy dla:",
    "options": [
      { "id": "a", "text": "Odwodnienia" },
      { "id": "b", "text": "Czerwienicy" },
      { "id": "c", "text": "Sferocytozy" },
      { "id": "d", "text": "Anemii z niedoboru Fe" },
      { "id": "e", "text": "Anemii z niedoboru B12" }
    ],
    "correctOptionId": "d",
    "explanation": "👻 **Puste krwinki.** Brak żelaza = mało hemoglobiny w środku. Krwinka jest blada. Stężenie spada.\n\n⚠️ PUŁAPKA: B12 daje krwinki duże i ciemne (MCHC w normie lub lekko w górę).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-219",
    "text": "Które stwierdzenie o krwinkach w komorze Thoma jest zgodne z zasadą liczenia?",
    "options": [
      { "id": "a", "text": "Liczymy tylko te w środku kwadratu" },
      { "id": "b", "text": "Liczymy stykające się z górną i prawą linią" },
      { "id": "c", "text": "Liczymy stykające się z dolną i lewą linią" },
      { "id": "d", "text": "Liczymy wszystkie stykające się z liniami" },
      { "id": "e", "text": "Odrzucamy wszystkie stykające się z liniami" }
    ],
    "correctOptionId": "b",
    "explanation": "📐 **Zasada L (odwrócona).** Górna i Prawa = Wchodzą (TAK). Dolna i Lewa = Wychodzą (NIE).\n\n⚠️ PUŁAPKA: Bardzo łatwo pomylić pary. Zapamiętaj 'GP' (Góra-Prawa) = Good Points.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-220",
    "text": "Jaka jest prawidłowa norma RBC dla kobiet?",
    "options": [
      { "id": "a", "text": "4,2 – 5,4 mln/mm³" },
      { "id": "b", "text": "3,0 – 4,0 mln/mm³" },
      { "id": "c", "text": "3,8 – 5,8 mln/mm³" },
      { "id": "d", "text": "4,5 – 6,0 mln/mm³" },
      { "id": "e", "text": "3,5 – 5,2 mln/mm³" }
    ],
    "correctOptionId": "e",
    "explanation": "👩 **Damski zakres.** 3,5 do 5,2 T/l. Nieco niżej niż u mężczyzn.\n\n⚠️ PUŁAPKA: 'a' to norma męska.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-221",
    "text": "Wartość referencyjna MCV wynosi:",
    "options": [
      { "id": "a", "text": "82 – 92 fl" },
      { "id": "b", "text": "75 – 85 fl" },
      { "id": "c", "text": "90 – 100 fl" },
      { "id": "d", "text": "27 – 31 fl" },
      { "id": "e", "text": "32 – 36 fl" }
    ],
    "correctOptionId": "a",
    "explanation": "📏 **Wielkość.** Krwinka ma około 82-92 femtolitrów. Zapamiętaj: osiemdziesiąt-dziewięćdziesiąt.\n\n⚠️ PUŁAPKA: 27-31 to MCH. 32-36 to MCHC.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-222",
    "text": "Talasemie to choroby wynikające z defektu:",
    "options": [
      { "id": "a", "text": "Syntezy łańcuchów globiny" },
      { "id": "b", "text": "Syntezy protoporfiryny" },
      { "id": "c", "text": "Wchłaniania żelaza" },
      { "id": "d", "text": "Enzymów glikolitycznych" },
      { "id": "e", "text": "Budowy błony komórkowej" }
    ],
    "correctOptionId": "a",
    "explanation": "🧬 **Globinowy błąd.** Ilościowe zaburzenie produkcji łańcuchów alfa lub beta. Hemoglobina jest 'niekompletna'.\n\n⚠️ PUŁAPKA: Synteza protoporfiryny to porfiria.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-223",
    "text": "Metoda Sahliego jest metodą:",
    "options": [
      { "id": "a", "text": "Spektrofotometryczną" },
      { "id": "b", "text": "Immunochemiczną" },
      { "id": "c", "text": "Kolorymetryczną (wizualną)" },
      { "id": "d", "text": "Cytometrii przepływowej" },
      { "id": "e", "text": "Elektroforetyczną" }
    ],
    "correctOptionId": "c",
    "explanation": "👁️ **Na oko.** Porównujemy kolor roztworu ze wzorcem szklanym. Nie używamy tu maszyny (spektrofotometru), tylko ludzkiego oka.\n\n⚠️ PUŁAPKA: Nowoczesne laboratoria używają spektrofotometrii, ale Sahli to metoda historyczna/manualna.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-224",
    "text": "Jakie jest stężenie HCl używanego w metodzie Sahliego?",
    "options": [
      { "id": "a", "text": "1,0 M" },
      { "id": "b", "text": "0,5 M" },
      { "id": "c", "text": "0,1 M" },
      { "id": "d", "text": "0,01 M" },
      { "id": "e", "text": "2,0 M" }
    ],
    "correctOptionId": "c",
    "explanation": "🧪 **Dziesiętna.** Kwas solny 0,1 mol/l. Wystarczająco mocny, by zhemolizować krew, ale bezpieczny.\n\n⚠️ PUŁAPKA: 1,0 M byłby zbyt żrący i zniszczyłby białka zbyt gwałtownie.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-225",
    "text": "Przyczyną czerwienicy prawdziwej jest:",
    "options": [
      { "id": "a", "text": "Przewlekłe niedotlenienie" },
      { "id": "b", "text": "Guz wydzielający EPO" },
      { "id": "c", "text": "Mutacja komórki macierzystej szpiku" },
      { "id": "d", "text": "Odwodnienie organizmu" },
      { "id": "e", "text": "Przyjmowanie sterydów" }
    ],
    "correctOptionId": "c",
    "explanation": "♋ **Nowotwór.** Szpik działa autonomicznie (sam z siebie), bez kontroli z zewnątrz. Mutacja (zwykle JAK2) każe mu produkować krwinki bez opamiętania.\n\n⚠️ PUŁAPKA: Niedotlenienie i guzy to przyczyny czerwienicy WTÓRNEJ.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-226",
    "text": "Objętość płynu nad jednym małym kwadracikiem w komorze Thoma wynosi:",
    "options": [
      { "id": "a", "text": "1/400 mm³" },
      { "id": "b", "text": "1/200 mm³" },
      { "id": "c", "text": "1/4000 mm³" },
      { "id": "d", "text": "1/10 mm³" },
      { "id": "e", "text": "1/1000 mm³" }
    ],
    "correctOptionId": "c",
    "explanation": "🧊 **Mikrokostka.** Pole powierzchni 1/400 mm² mnożymy przez głębokość 1/10 mm. Wynik: 1/4000.\n\n⚠️ PUŁAPKA: 1/400 to powierzchnia, nie objętość.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-227",
    "text": "Wskaźnik barwny 1,2 przemawia za:",
    "options": [
      { "id": "a", "text": "Niedokrwistością hiperchromiczną" },
      { "id": "b", "text": "Niedokrwistością hipochromiczną" },
      { "id": "c", "text": "Niedokrwistością normochromiczną" },
      { "id": "d", "text": "Nadkrwistością (czerwienicą)" },
      { "id": "e", "text": "Niedoborem żelaza" }
    ],
    "correctOptionId": "a",
    "explanation": "🎨 **Nadmiar koloru.** Norma max 1,1. Wynik 1,2 oznacza, że w krwince jest 'za dużo' hemoglobiny (zwykle dlatego, że krwinka jest wielka).\n\n⚠️ PUŁAPKA: Hipochromia (bladość) jest poniżej 0,85.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-228",
    "text": "Methemoglobina zawiera żelazo na stopniu utlenienia:",
    "options": [
      { "id": "a", "text": "+1 ($Fe^{+}$)" },
      { "id": "b", "text": "+2 ($Fe^{2+}$)" },
      { "id": "c", "text": "+3 ($Fe^{3+}$)" },
      { "id": "d", "text": "+4 ($Fe^{4+}$)" },
      { "id": "e", "text": "0 (metaliczne)" }
    ],
    "correctOptionId": "c",
    "explanation": "🔋 **Rozładowana.** Żelazo utlenione do +3 nie wiąże tlenu. Hemoglobina staje się bezużyteczna.\n\n⚠️ PUŁAPKA: Fizjologicznie w Hb mamy żelazo +2.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-229",
    "text": "Prawidłowa norma MCH wynosi:",
    "options": [
      { "id": "a", "text": "32 – 36 pg" },
      { "id": "b", "text": "27 – 31 pg" },
      { "id": "c", "text": "12 – 16 pg" },
      { "id": "d", "text": "80 – 90 pg" },
      { "id": "e", "text": "20 – 25 pg" }
    ],
    "correctOptionId": "b",
    "explanation": "⚖️ **Waga hemoglobiny.** Pojedyncza krwinka niesie około 30 pikogramów Hb. Dokładnie 27-31.\n\n⚠️ PUŁAPKA: 32-36 to MCHC (stężenie), nie masa!",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-230",
    "text": "Które białko transportuje żelazo w osoczu krwi?",
    "options": [
      { "id": "a", "text": "Ferrytyna" },
      { "id": "b", "text": "Albuminy" },
      { "id": "c", "text": "Hemosyderyna" },
      { "id": "d", "text": "Transferyna" },
      { "id": "e", "text": "Haptoglobina" }
    ],
    "correctOptionId": "d",
    "explanation": "🚕 **Taksówka.** TRANSFERyna transferuje żelazo. Ferrytyna je magazynuje.\n\n⚠️ PUŁAPKA: Ferrytyna jest w komórkach (magazyn), transferyna we krwi (transport).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-231",
    "text": "Wartość hematokrytu zależy w największym stopniu od:",
    "options": [
      { "id": "a", "text": "Liczby erytrocytów" },
      { "id": "b", "text": "Liczby leukocytów" },
      { "id": "c", "text": "Liczby płytek krwi" },
      { "id": "d", "text": "Stężenia białek osocza" },
      { "id": "e", "text": "Poziomu glukozy" }
    ],
    "correctOptionId": "a",
    "explanation": "🧱 **Masa.** Erytrocyty stanowią 99% masy komórkowej krwi. Ich liczba decyduje o HCT.\n\n⚠️ PUŁAPKA: Leukocyty mają znaczenie tylko przy ekstremalnych białaczkach (powyżej 500 tys.).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-232",
    "text": "Retikulocyty stanowią fizjologicznie jaki odsetek erytrocytów?",
    "options": [
      { "id": "a", "text": "0,5 – 1,5 %" },
      { "id": "b", "text": "5 – 10 %" },
      { "id": "c", "text": "10 – 15 %" },
      { "id": "d", "text": "0,01 – 0,1 %" },
      { "id": "e", "text": "20 – 30 %" }
    ],
    "correctOptionId": "a",
    "explanation": "👶 **Nieliczne młode.** Tylko ok. 1% krwinek to 'nastolatki' (retikulocyty). Wyższy wynik świadczy o nadrabianiu strat (odnowa).\n\n⚠️ PUŁAPKA: 5-10% to już potężna retikulocytoza (np. po krwotoku).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-233",
    "text": "Główną funkcją albumin jest:",
    "options": [
      { "id": "a", "text": "Transport tlenu" },
      { "id": "b", "text": "Krzepnięcie krwi" },
      { "id": "c", "text": "Utrzymanie ciśnienia onkotycznego" },
      { "id": "d", "text": "Obrona immunologiczna" },
      { "id": "e", "text": "Trawienie tłuszczów" }
    ],
    "correctOptionId": "c",
    "explanation": "🧽 **Trzymanie wody.** Albuminy 'trzymają' wodę w naczyniach (siła onkotyczna). Bez nich woda ucieka do tkanek (obrzęki).\n\n⚠️ PUŁAPKA: Transport tlenu to Hb. Odporność to globuliny.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-234",
    "text": "Wskaż prawidłowy zakres normy hemoglobiny dla kobiet niebędących w ciąży:",
    "options": [
      { "id": "a", "text": "10 – 12 g/dl" },
      { "id": "b", "text": "14 – 18 g/dl" },
      { "id": "c", "text": "11 – 14 g/dl" },
      { "id": "d", "text": "12 – 16 g/dl" },
      { "id": "e", "text": "9 – 11 g/dl" }
    ],
    "correctOptionId": "d",
    "explanation": "👩 **Norma K.** Kobiety mają 12-16 g/dl. Mężczyźni wyżej (13.5-18).\n\n⚠️ PUŁAPKA: 11-14 g/dl to norma dla kobiet w CIĄŻY.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-235",
    "text": "Które zjawisko powoduje, że hematokryt krwi włośniczkowej jest najniższy?",
    "options": [
      { "id": "a", "text": "Hemoliza podczas pobierania" },
      { "id": "b", "text": "Brak płytek krwi w kapilarach" },
      { "id": "c", "text": "Zjawisko 'zbierania osocza' (skimming)" },
      { "id": "d", "text": "Zwiększona zawartość CO2" },
      { "id": "e", "text": "Obecność limfy w próbce" }
    ],
    "correctOptionId": "c",
    "explanation": "🏎️ **Poślizg.** Krwinki płyną środkiem rury, osocze bokami. Nakłuwając małe naczynie, łapiemy nieproporcjonalnie dużo osocza brzeżnego.\n\n⚠️ PUŁAPKA: Limfa może zanieczyścić, ale fizjologiczny mechanizm to skimming.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-236",
    "text": "Czas wirowania hematokrytu wynosi standardowo:",
    "options": [
      { "id": "a", "text": "3 minuty" },
      { "id": "b", "text": "10 minut" },
      { "id": "c", "text": "15 minut" },
      { "id": "d", "text": "30 sekund" },
      { "id": "e", "text": "1 minutę" }
    ],
    "correctOptionId": "a",
    "explanation": "⏱️ **Krótko i mocno.** 3 minuty przy 10 000 obrotów.\n\n⚠️ PUŁAPKA: Większość wirówek chodzi 10-15 min, ale hematokrytowa jest ultra-szybka.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-237",
    "text": "Co oznacza wynik HCT = 0,45?",
    "options": [
      { "id": "a", "text": "45% objętości krwi to osocze" },
      { "id": "b", "text": "45% objętości krwi to krwinki" },
      { "id": "c", "text": "Pacjent ma 4,5 mln erytrocytów" },
      { "id": "d", "text": "Hemoglobina wynosi 45 g/dl" },
      { "id": "e", "text": "Krew jest silnie rozwodniona" }
    ],
    "correctOptionId": "b",
    "explanation": "🍰 **Kawałek tortu.** HCT to procent, jaki zajmują elementy stałe (krwinki). 0,45 = 45%.\n\n⚠️ PUŁAPKA: 'a' jest błędne, bo wtedy HCT wynosiłby 55%.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-238",
    "text": "Które komórki posiadają resztki RNA w cytoplazmie?",
    "options": [
      { "id": "a", "text": "Erytrocyty dojrzałe" },
      { "id": "b", "text": "Płytki krwi" },
      { "id": "c", "text": "Retikulocyty" },
      { "id": "d", "text": "Limfocyty" },
      { "id": "e", "text": "Monocyty" }
    ],
    "correctOptionId": "c",
    "explanation": "🕸️ **Siateczka.** RNA układa się w charakterystyczną siatkę (reticulum). Dojrzałe erytrocyty są już puste.\n\n⚠️ PUŁAPKA: Płytki mają ziarnistości, ale to retikulocyty definiujemy przez RNA.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-239",
    "text": "Wartość MCV poniżej 80 fl (mikrocytoza) sugeruje najczęściej:",
    "options": [
      { "id": "a", "text": "Niedobór B12" },
      { "id": "b", "text": "Niedobór kwasu foliowego" },
      { "id": "c", "text": "Chorobę wątroby" },
      { "id": "d", "text": "Niedobór żelaza" },
      { "id": "e", "text": "Niedoczynność tarczycy" }
    ],
    "correctOptionId": "d",
    "explanation": "🧱 **Mała cegła.** Brak żelaza = brak hemoglobiny = mała komórka. Klasyk.\n\n⚠️ PUŁAPKA: Wszystkie inne opcje (B12, wątroba, tarczyca) dają MAKROcytozę (duże krwinki).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-240",
    "text": "Hemoglobina glikowana (HbA1c) odzwierciedla glikemię z okresu:",
    "options": [
      { "id": "a", "text": "Ostatnich 24 godzin" },
      { "id": "b", "text": "Ostatniego tygodnia" },
      { "id": "c", "text": "Ostatniego roku" },
      { "id": "d", "text": "Ostatnich 6 miesięcy" },
      { "id": "e", "text": "Ostatnich 2-3 miesięcy" }
    ],
    "correctOptionId": "e",
    "explanation": "📅 **Pamięć erytrocytu.** Krwinka żyje 120 dni (3-4 miesiące). HbA1c to średnia z tego czasu (głównie z ostatnich 2-3 msc).\n\n⚠️ PUŁAPKA: Badanie glukozy na czczo mówi tylko o 'tu i teraz'. HbA1c to historia.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-241",
    "text": "Która substancja chemiczna jest używana w metodzie Drabkina?",
    "options": [
      { "id": "a", "text": "Cyjanek potasu" },
      { "id": "b", "text": "Chlorek sodu" },
      { "id": "c", "text": "Kwas solny" },
      { "id": "d", "text": "Wodorotlenek sodu" },
      { "id": "e", "text": "Etanol" }
    ],
    "correctOptionId": "a",
    "explanation": "☠️ **Trucizna.** Odczynnik Drabkina zawiera cyjanki. Dlatego metoda została wycofana z edukacji (toksyczność).\n\n⚠️ PUŁAPKA: Kwas solny jest w metodzie Sahliego.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-242",
    "text": "Wskaźnik barwny 1,0 świadczy o:",
    "options": [
      { "id": "a", "text": "Braku hemoglobiny" },
      { "id": "b", "text": "Normochromii" },
      { "id": "c", "text": "Hipochromii" },
      { "id": "d", "text": "Hiperchromii" },
      { "id": "e", "text": "Anizochromii" }
    ],
    "correctOptionId": "b",
    "explanation": "✅ **Idealna proporcja.** 1,0 to środek normy (0,85-1,1). Ilość hemoglobiny pasuje do ilości krwinek.\n\n⚠️ PUŁAPKA: Wynik 1,0 nie wyklucza anemii (może być anemia normochromiczna!), ale świadczy o prawidłowym wybarwieniu.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-243",
    "text": "Jakie powiększenie obiektywu zaleca instrukcja do liczenia krwinek w komorze Thoma?",
    "options": [
      { "id": "a", "text": "4x" },
      { "id": "b", "text": "20x" },
      { "id": "c", "text": "10x" },
      { "id": "d", "text": "40x" },
      { "id": "e", "text": "100x" }
    ],
    "correctOptionId": "c",
    "explanation": "🔬 **Zgodnie z pismem.** Instrukcja mówi: 'używając powiększenia obiektywu 10x'.\n\n⚠️ PUŁAPKA: W praktyce często bierze się 40x, ale na egzaminie z TEGO skryptu poprawna jest 10x.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-244",
    "text": "Jaki kolor ma kwasna hematyna?",
    "options": [
      { "id": "a", "text": "Czerwony" },
      { "id": "b", "text": "Żółty" },
      { "id": "c", "text": "Zielony" },
      { "id": "d", "text": "Brunatny" },
      { "id": "e", "text": "Niebieski" }
    ],
    "correctOptionId": "d",
    "explanation": "💩 **Brudny kolor.** Kwas niszczy hem, powstaje brunatna ciecz. Rozcieńczamy ją, aż zjaśnieje.\n\n⚠️ PUŁAPKA: Czerwony to kolor hemoglobiny, nie hematyny.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-245",
    "text": "Która forma hemoglobiny dominuje u dorosłego człowieka?",
    "options": [
      { "id": "a", "text": "HbF" },
      { "id": "b", "text": "HbA2" },
      { "id": "c", "text": "HbS" },
      { "id": "d", "text": "MetHb" },
      { "id": "e", "text": "HbA1" }
    ],
    "correctOptionId": "e",
    "explanation": "👨 **Adult.** HbA1 (2 alfa, 2 beta) to 97% naszej hemoglobiny.\n\n⚠️ PUŁAPKA: HbF to płodowa. HbA2 to margines (2,5%).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-246",
    "text": "Co dzieje się z hemoglobiną w płucach?",
    "options": [
      { "id": "a", "text": "Utlenia się do MetHb" },
      { "id": "b", "text": "Wiąże CO2" },
      { "id": "c", "text": "Oddaje tlen" },
      { "id": "d", "text": "Utlenowuje się (OksyHb)" },
      { "id": "e", "text": "Ulega rozpadowi" }
    ],
    "correctOptionId": "d",
    "explanation": "🌬️ **Ładowanie.** Hemoglobina łapie tlen (utlenowanie), a nie zmienia stopnia utlenienia (utlenienie).\n\n⚠️ PUŁAPKA: Utlenienie to patologia (MetHb). Utlenowanie to fizjologia.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-247",
    "text": "Który parametr wzrośnie w przypadku odwodnienia?",
    "options": [
      { "id": "a", "text": "Objętość osocza" },
      { "id": "b", "text": "MCV" },
      { "id": "c", "text": "Hematokryt" },
      { "id": "d", "text": "Liczba płytek (bezwzględna)" },
      { "id": "e", "text": "MCH" }
    ],
    "correctOptionId": "c",
    "explanation": "🌵 **Zagęszczenie.** Woda ucieka z osocza. Krwinki zostają. Procentowy udział krwinek (HCT) rośnie, mimo że ich liczba się nie zmieniła.\n\n⚠️ PUŁAPKA: MCV i MCH się nie zmieniają (krwinka nie puchnie ani nie chudnie).",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-248",
    "text": "Prawidłowa liczba erytrocytów dla mężczyzny to:",
    "options": [
      { "id": "a", "text": "3,5 – 4,5 T/l" },
      { "id": "b", "text": "4,2 – 5,4 T/l" },
      { "id": "c", "text": "5,5 – 6,5 T/l" },
      { "id": "d", "text": "2,0 – 3,0 T/l" },
      { "id": "e", "text": "6,0 – 7,5 T/l" }
    ],
    "correctOptionId": "b",
    "explanation": "👨 **Norma M.** 4,2 do 5,4 miliona. Wyżej niż kobiety.\n\n⚠️ PUŁAPKA: 5,5-6,5 to już czerwienica.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-249",
    "text": "Które białko chroni żelazo przed utratą z moczem, wiążąc wolną hemoglobinę we krwi?",
    "options": [
      { "id": "a", "text": "Albuminy" },
      { "id": "b", "text": "Transferyna" },
      { "id": "c", "text": "Haptoglobina" },
      { "id": "d", "text": "Ceruloplazmina" },
      { "id": "e", "text": "Fibrynogen" }
    ],
    "correctOptionId": "c",
    "explanation": "🛡️ **Łapacz.** Gdy krwinka pęka w naczyniu, haptoglobina łapie wolną hemoglobinę, żeby nie zatkała nerek.\n\n⚠️ PUŁAPKA: Transferyna nosi samo żelazo. Haptoglobina nosi całą hemoglobinę.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
    "id": "physio-valkyria-250",
    "text": "Wartość hemoglobiny poniżej 6,5 g/dl określamy jako:",
    "options": [
      { "id": "a", "text": "Stan prawidłowy u dzieci" },
      { "id": "b", "text": "Niedokrwistość łagodną" },
      { "id": "c", "text": "Niedokrwistość umiarkowaną" },
      { "id": "d", "text": "Niedokrwistość ciężką" },
      { "id": "e", "text": "Stan zagrażający życiu" }
    ],
    "correctOptionId": "e",
    "explanation": "🚨 **ALARM.** To jest granica krytyczna wg instrukcji. Pacjent wymaga natychmiastowej interwencji.\n\n⚠️ PUŁAPKA: Ciężka anemia jest do 6,5. Poniżej to już bezpośrednie zagrożenie zgonem.",
    "topic": "CX:   Zaliczenie ćwiczeń."
  },
  {
      "id": "physio-valkyria-251",
      "text": "Jaki jest podstawowy składnik odczynnika Türka powodujący hemolizę erytrocytów, co umożliwia policzenie leukocytów?",
      "options": [
        { "id": "a", "text": "Kwas octowy" },
        { "id": "b", "text": "Fiolet goryczki" },
        { "id": "c", "text": "Błękit metylenowy" },
        { "id": "d", "text": "Chlorek sodu" },
        { "id": "e", "text": "Formaldehyd" }
      ],
      "correctOptionId": "a",
      "explanation": "🧪 **Kwas niszczy, fiolet barwi.** Kwas octowy (zwykle 3%) niszczy błony delikatnych erytrocytów (hemoliza), zostawiając same jądra leukocytów. Fiolet goryczki tylko je wybarwia, żebyś je widział.\n\n⚠️ PUŁAPKA: Fiolet goryczki jest w składzie, ale on BARWI, a nie hemolizuje.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-252",
      "text": "Wskaż prawidłowy kąt wkłucia igły podczas pobierania krwi z żyły odłokciowej:",
      "options": [
        { "id": "a", "text": "Około 15 stopni" },
        { "id": "b", "text": "Około 45 stopni" },
        { "id": "c", "text": "Około 90 stopni" },
        { "id": "d", "text": "Około 60 stopni" },
        { "id": "e", "text": "Około 30 stopni" }
      ],
      "correctOptionId": "e",
      "explanation": "📐 **Geometria wkłucia.** 30 stopni to złoty środek. Wystarczająco płasko, żeby wejść w naczynie, ale nie przebić go na wylot.\n\n⚠️ PUŁAPKA: 15 stopni to wkłucie śródskórne. 90 to domięśniowe.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-253",
      "text": "Która z poniższych sytuacji spowoduje fizjologiczne przyspieszenie OB (Odczynu Biernackiego)?",
      "options": [
        { "id": "a", "text": "Stan po intensywnym wysiłku fizycznym" },
        { "id": "b", "text": "Hipofibrynogenemia" },
        { "id": "c", "text": "Czerwienica prawdziwa" },
        { "id": "d", "text": "Niedokrwistość sierpowata" },
        { "id": "e", "text": "Przyjmowanie leków przeciwzapalnych" }
      ],
      "correctOptionId": "a",
      "explanation": "🏃 **Ruch to zdrowie, ale OB rośnie.** Wysiłek, stres, posiłek i ciąża to \"Wielka Czwórka\" fizjologicznego wzrostu OB.\n\n⚠️ PUŁAPKA: Czerwienica i anemia sierpowata ZWALNIAJĄ opadanie (tłok w naczyniu lub zły kształt krwinek).",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-254",
      "text": "Granulocyty kwasochłonne (eozynofile) pełnią kluczową rolę w:",
      "options": [
        { "id": "a", "text": "Produkcji przeciwciał klasy IgG" },
        { "id": "b", "text": "Niszczeniu pasożytów i reakcjach alergicznych" },
        { "id": "c", "text": "Hamowaniu procesu krzepnięcia krwi (heparyna)" },
        { "id": "d", "text": "Fagocytozie bakterii ropotwórczych" },
        { "id": "e", "text": "Trawieniu włóknika (fibrynoliza)" }
      ],
      "correctOptionId": "b",
      "explanation": "🐛 **Robaki i Alergie.** Eozynofile mają ziarnistości z białkiem zasadowym, które jest toksyczne dla pasożytów. Biorą też udział w wygaszaniu (lub napędzaniu) reakcji alergicznej.\n\n⚠️ PUŁAPKA: Heparyna to domena bazofili. Bakterie to domena neutrofili.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-256",
      "text": "Wskaż prawidłową normę liczby leukocytów (WBC) dla osoby dorosłej:",
      "options": [
        { "id": "a", "text": "15 – 20 tys./µl" },
        { "id": "b", "text": "4000 – 10 000 /µl" },
        { "id": "c", "text": "2000 – 4000 /µl" },
        { "id": "d", "text": "100 – 500 tys./µl" },
        { "id": "e", "text": "4,5 – 5,5 mln/µl" }
      ],
      "correctOptionId": "b",
      "explanation": "🛡️ **Armia.** Mamy od 4 do 10 tysięcy białych żołnierzy w mikrolitrze. (4-10 G/l).\n\n⚠️ PUŁAPKA: 4,5 mln to erytrocyty. 15-20 tys. to leukocytoza (infekcja).",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-257",
      "text": "Co oznacza termin 'przesunięcie w lewo' we wzorze odsetkowym leukocytów?",
      "options": [
        { "id": "a", "text": "Zwiększenie liczby form młodych neutrofili (pałeczkowatych)" },
        { "id": "b", "text": "Zwiększenie liczby neutrofili nadmiernie dojrzałych (hipersegmentacja)" },
        { "id": "c", "text": "Zwiększenie liczby limfocytów względem granulocytów" },
        { "id": "d", "text": "Zwiększenie liczby eozynofili w przebiegu alergii" },
        { "id": "e", "text": "Całkowity brak granulocytów (agranulocytoza)" }
      ],
      "correctOptionId": "a",
      "explanation": "⬅️ **Młodość jest po lewej.** W zapisie dojrzewania młode formy (pałki) są po lewej, stare po prawej. Infekcja bakteryjna zmusza szpik do wypuszczania niedojrzałych rezerw (pałek).\n\n⚠️ PUŁAPKA: Przesunięcie w PRAWO (stare komórki) występuje np. w niedoborze B12.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-258",
      "text": "W komorze Bürkera siatka składa się z kwadratów. Jaka jest powierzchnia jednego 'dużego' kwadratu ograniczonego potrójną linią (w którym liczymy WBC)?",
      "options": [
        { "id": "a", "text": "1/400 mm²" },
        { "id": "b", "text": "1/25 mm²" },
        { "id": "c", "text": "1/5 mm²" },
        { "id": "d", "text": "1 mm²" },
        { "id": "e", "text": "1/16 mm²" }
      ],
      "correctOptionId": "b",
      "explanation": "📐 **Matematyka Bürkera.** Bok dużego kwadratu to 1/5 mm. Pole = $(1/5) \times (1/5) = 1/25$ mm².\n\n⚠️ PUŁAPKA: 1/400 mm² to pole NAJMNIEJSZEGO kwadracika (używanego do RBC w innych komorach lub jako podjednostka). WBC liczymy w tych dużych 1/25 mm².",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-259",
      "text": "Jaki antykoagulant jest stosowany w metodzie Westergrena do oznaczania OB?",
      "options": [
        { "id": "a", "text": "Szczawian amonu" },
        { "id": "b", "text": "EDTA" },
        { "id": "c", "text": "Cytrynian sodu" },
        { "id": "d", "text": "Heparyna" },
        { "id": "e", "text": "Fluorek sodu" }
      ],
      "correctOptionId": "c",
      "explanation": "🍋 **Cytrynian do rurek.** Cytrynian wiąże wapń. Stosuje się roztwór 3,8% w stosunku 1:4 z krwią (wg innych źródeł 1:5, instrukcja mówi ogólnie o roztworze cytrynianu).\n\n⚠️ PUŁAPKA: EDTA zmienia kształt krwinek i potencjał zeta, więc nie nadaje się do standardowego OB.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-260",
      "text": "Wskaż prawidłowy odsetek neutrofili (granulocytów obojętnochłonnych) w leukogramie dorosłego człowieka:",
      "options": [
        { "id": "a", "text": "20 – 45 %" },
        { "id": "b", "text": "2 – 4 %" },
        { "id": "c", "text": "4 – 8 %" },
        { "id": "d", "text": "60 – 70 %" },
        { "id": "e", "text": "0 – 1 %" }
      ],
      "correctOptionId": "d",
      "explanation": "🔢 **Większość.** Neutrofile to główna siła uderzeniowa przeciw bakteriom. Stanowią większość (60-70%) wszystkich białych krwinek.\n\n⚠️ PUŁAPKA: 20-45% to limfocyty.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-261",
      "text": "Która cecha morfologiczna pozwala odróżnić bazofile od innych leukocytów w barwieniu MGG?",
      "options": [
        { "id": "a", "text": "Ciemnofioletowe ziarnistości przesłaniające jądro" },
        { "id": "b", "text": "Czerwone ziarnistości wypełniające całą cytoplazmę" },
        { "id": "c", "text": "Nerkowate jądro i szara cytoplazma" },
        { "id": "d", "text": "Brak ziarnistości i duże okrągłe jądro" },
        { "id": "e", "text": "Jądro podzielone na 3-5 segmentów" }
      ],
      "correctOptionId": "a",
      "explanation": "🍇 **Jagodzianka.** Bazofile mają tak dużo wielkich, ciemnych ziarnistości (z heparyną/histaminą), że często w ogóle nie widać jądra. Wyglądają jak rozgniecione jagody.\n\n⚠️ PUŁAPKA: Czerwone ziarna to eozynofile.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-262",
      "text": "Które białka osocza w największym stopniu przyspieszają opadanie krwinek (zwiększają OB)?",
      "options": [
        { "id": "a", "text": "Albuminy" },
        { "id": "b", "text": "Globuliny i fibrynogen" },
        { "id": "c", "text": "Transferyna" },
        { "id": "d", "text": "Haptoglobina" },
        { "id": "e", "text": "Lipoproteiny HDL" }
      ],
      "correctOptionId": "b",
      "explanation": "⚡ **Neutralizacja ładunku.** Krwinki normalnie się odpychają (ładunek ujemny). Globuliny i fibrynogen (białka zapalne) są duże i asymetryczne, 'oblepiają' krwinki, niwelują odpychanie i tworzą 'stosy monet', które spadają szybciej.\n\n⚠️ PUŁAPKA: Albuminy hamują OB (działają ochronnie na potencjał krwinki).",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-263",
      "text": "Jaki jest stopień rozcieńczenia krwi przy oznaczaniu liczby leukocytów, jeśli miesza się 20 µl krwi z 180 µl odczynnika Türka?",
      "options": [
        { "id": "a", "text": "1 : 100" },
        { "id": "b", "text": "1 : 20" },
        { "id": "c", "text": "1 : 10" },
        { "id": "d", "text": "1 : 200" },
        { "id": "e", "text": "1 : 50" }
      ],
      "correctOptionId": "c",
      "explanation": "🧮 **Proporcja.** 20 µl krwi + 180 µl odczynnika = 200 µl roztworu całkowitego. 20 w 200 to jak 1 w 10. Rozcieńczenie 10-krotne.\n\n⚠️ PUŁAPKA: Przy erytrocytach rozcieńczenie wynosiło 1:200.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-264",
      "text": "Monocyty po przejściu do tkanek przekształcają się w:",
      "options": [
        { "id": "a", "text": "Plazmocyty" },
        { "id": "b", "text": "Makrofagi" },
        { "id": "c", "text": "Mastocyty (komórki tuczne)" },
        { "id": "d", "text": "Trombocyty" },
        { "id": "e", "text": "Fibroblasty" }
      ],
      "correctOptionId": "b",
      "explanation": "🚜 **Wielki Żarłok.** Monocyt we krwi to tylko 'pasażer'. Jego celem jest tkanka, gdzie zmienia się w Makrofaga i zjada bakterie oraz martwe komórki.\n\n⚠️ PUŁAPKA: Plazmocyty powstają z limfocytów B.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-265",
      "text": "Co oznacza skrót 'diapedeza' w kontekście funkcji leukocytów?",
      "options": [
        { "id": "a", "text": "Zdolność do ruchu pełzakowatego w kierunku chemicznym" },
        { "id": "b", "text": "Proces pochłaniania bakterii" },
        { "id": "c", "text": "Zdolność przenikania przez nieuszkodzoną ścianę naczyń" },
        { "id": "d", "text": "Wydzielanie ziarnistości na zewnątrz komórki" },
        { "id": "e", "text": "Namnażanie się w węzłach chłonnych" }
      ],
      "correctOptionId": "c",
      "explanation": "👻 **Przechodzenie przez ściany.** Diapedeza to 'przeciskanie się' leukocyta między komórkami śródbłonka naczyniowego, żeby wyjść do tkanki walczyć z infekcją.\n\n⚠️ PUŁAPKA: Ruch w kierunku chemicznym to chemotaksja.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-266",
      "text": "Wskaż przeciwwskazanie do nakłucia żyły w danej lokalizacji:",
      "options": [
        { "id": "a", "text": "Widoczny siniak w innej okolicy ciała" },
        { "id": "b", "text": "Lekko podwyższona temperatura ciała" },
        { "id": "c", "text": "Wiek pacjenta powyżej 80 lat" },
        { "id": "d", "text": "Obecność przetoki tętniczo-żylnej do dializ na tej kończynie" },
        { "id": "e", "text": "Przyjmowanie leków rozrzedzających krew" }
      ],
      "correctOptionId": "d",
      "explanation": "⛔ **Święta Ręka.** Ręka z przetoką do dializ jest 'nietykalna'. Nakłucie może zniszczyć przetokę, co dla pacjenta nerkowego jest tragedią (brak możliwości dializy).\n\n⚠️ PUŁAPKA: Leki rozrzedzające wymagają dłuższego ucisku, ale nie są przeciwwskazaniem.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-267",
      "text": "Jak długo należy odczekać przed odczytaniem wyniku OB metodą Westergrena?",
      "options": [
        { "id": "a", "text": "15 minut" },
        { "id": "b", "text": "30 minut" },
        { "id": "c", "text": "2 godziny" },
        { "id": "d", "text": "24 godziny" },
        { "id": "e", "text": "1 godzinę" }
      ],
      "correctOptionId": "e",
      "explanation": "⏱️ **Standard.** OB czytamy po **1 godzinie**. Odczyt po 2h nie wnosi istotnych klinicznie informacji (wg instrukcji).\n\n⚠️ PUŁAPKA: Metoda Pronto (skośna) trwa krócej (ok. 10 min), ale klasyczny Westergren to 1h.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-268",
      "text": "Które leukocyty są odpowiedzialne za produkcję przeciwciał (odporność humoralną)?",
      "options": [
        { "id": "a", "text": "Monocyty" },
        { "id": "b", "text": "Limfocyty B" },
        { "id": "c", "text": "Limfocyty T" },
        { "id": "d", "text": "Neutrofile" },
        { "id": "e", "text": "Limfocyty NK" }
      ],
      "correctOptionId": "b",
      "explanation": "🏭 **Fabryki amunicji.** Limfocyty B po kontakcie z wrogiem zmieniają się w plazmocyty i strzelają białkowymi pociskami - przeciwciałami.\n\n⚠️ PUŁAPKA: Limfocyty T odpowiadają za odporność komórkową (walka wręcz), a nie produkcję przeciwciał.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-269",
      "text": "We wzorze do obliczania liczby leukocytów: $L = (a \\times 250 \\times 10) / 16$, liczba 16 oznacza:",
      "options": [
        { "id": "a", "text": "Liczbę zliczonych dużych kwadratów" },
        { "id": "b", "text": "Współczynnik rozcieńczenia" },
        { "id": "c", "text": "Objętość komory" },
        { "id": "d", "text": "Liczbę małych kwadracików w jednym dużym" },
        { "id": "e", "text": "Głębokość komory" }
      ],
      "correctOptionId": "a",
      "explanation": "🧮 **Dzielimy przez to, co policzyliśmy.** Zliczasz krwinki w 16 polach, więc musisz podzielić wynik przez 16, żeby wyciągnąć średnią.\n\n⚠️ PUŁAPKA: Liczba 16 pojawia się też w budowie siatki (duży kwadrat ma 16 małych), ale we wzorze oznacza liczbę zliczonych pól.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-270",
      "text": "Który rodzaj leukocytów nie posiada ziarnistości w cytoplazmie (agranulocyty)?",
      "options": [
        { "id": "a", "text": "Neutrofile i bazofile" },
        { "id": "b", "text": "Eozynofile i monocyty" },
        { "id": "c", "text": "Limfocyty i monocyty" },
        { "id": "d", "text": "Limfocyty i bazofile" },
        { "id": "e", "text": "Tylko limfocyty" }
      ],
      "correctOptionId": "c",
      "explanation": "🧼 **Gładkie.** Agranulocyty to te bez \"piasku\" w środku: Limfocyty i Monocyty.\n\n⚠️ PUŁAPKA: Wszystkie kończące się na '-phil' to granulocyty.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-271",
      "text": "W metodzie barwienia rozmazu krwi (MGG), pierwszy barwnik (May-Grünwald) nakłada się na:",
      "options": [
        { "id": "a", "text": "30 sekund" },
        { "id": "b", "text": "2-3 minuty" },
        { "id": "c", "text": "15 minut" },
        { "id": "d", "text": "1 godzinę" },
        { "id": "e", "text": "Tylko do przepłukania" }
      ],
      "correctOptionId": "b",
      "explanation": "⏱️ **Krótka kąpiel.** May-Grünwald działa szybko (2-3 minuty). Dopiero potem Giemsa działa długo (15-17 min).\n\n⚠️ PUŁAPKA: Giemsa wymaga dłuższego czasu.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-272",
      "text": "Wartość OB u noworodków jest fizjologicznie:",
      "options": [
        { "id": "a", "text": "Bardzo wysoka (> 20 mm)" },
        { "id": "b", "text": "Taka sama jak u dorosłych" },
        { "id": "c", "text": "Ujemna" },
        { "id": "d", "text": "Bardzo niska (1-2 mm)" },
        { "id": "e", "text": "Zmienna w zależności od pory dnia" }
      ],
      "correctOptionId": "d",
      "explanation": "👶 **Gęsta krew.** Noworodki mają dużo krwinek (policytemia) i mało białek (fibrynogenu). Ich krew opada bardzo powoli. OB prawie zerowe.\n\n⚠️ PUŁAPKA: U osób starszych OB fizjologicznie rośnie.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-273",
      "text": "Zbyt długie utrzymywanie stazy (opaski uciskowej) na ramieniu przed pobraniem krwi może spowodować:",
      "options": [
        { "id": "a", "text": "Rozcieńczenie krwi (spadek HCT)" },
        { "id": "b", "text": "Hemolizę i zagęszczenie krwi (wzrost parametrów)" },
        { "id": "c", "text": "Obniżenie poziomu potasu" },
        { "id": "d", "text": "Zmniejszenie widoczności żył" },
        { "id": "e", "text": "Zanik tętna na tętnicy ramiennej" }
      ],
      "correctOptionId": "b",
      "explanation": "🛑 **Zastój = Błąd.** Długa staza powoduje ucieczkę wody z naczyń do tkanek (zagęszczenie białek/komórek) oraz pękanie krwinek (hemoliza → wzrost potasu).\n\n⚠️ PUŁAPKA: Nie powoduje rozcieńczenia, wręcz przeciwnie!",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-274",
      "text": "Które komórki posiadają zdolność generowania tzw. 'wybuchu tlenowego' w celu zabicia bakterii?",
      "options": [
        { "id": "a", "text": "Limfocyty B" },
        { "id": "b", "text": "Neutrofile i monocyty (makrofagi)" },
        { "id": "c", "text": "Erytrocyty" },
        { "id": "d", "text": "Płytki krwi" },
        { "id": "e", "text": "Limfocyty Tc" }
      ],
      "correctOptionId": "b",
      "explanation": "💥 **Chemiczna broń.** Fagocyty (neutrofile, makrofagi) produkują wolne rodniki (H2O2, anionorodnik ponadtlenkowy), żeby \"rozpuścić\" połkniętą bakterię.\n\n⚠️ PUŁAPKA: Limfocyty używają perforyn/granzymów lub przeciwciał, a nie wybuchu tlenowego.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-275",
      "text": "Limfocyty NK (Natural Killer) odpowiadają głównie za:",
      "options": [
        { "id": "a", "text": "Fagocytozę bakterii otoczkowych" },
        { "id": "b", "text": "Niszczenie komórek wirusowych i nowotworowych (nieswoiste)" },
        { "id": "c", "text": "Produkcję histaminy" },
        { "id": "d", "text": "Prezentację antygenu limfocytom Th" },
        { "id": "e", "text": "Hamowanie reakcji alergicznej" }
      ],
      "correctOptionId": "b",
      "explanation": "🥷 **Licencja na zabijanie.** NK nie potrzebują wcześniejszej prezentacji (jak limfocyty T). Widzą \"dziwną\" komórkę (brak MHC I, wirus, rak) i ją likwidują.\n\n⚠️ PUŁAPKA: Fagocytoza to domena neutrofili/monocytów.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-276",
      "text": "W badaniu rozmazu krwi metodą 'na szkiełku', prawidłowy rozmaz powinien być:",
      "options": [
        { "id": "a", "text": "Gruby i krótki" },
        { "id": "b", "text": "Cienki, zakończony 'wąsami', o długości 2/3 szkiełka" },
        { "id": "c", "text": "Pokrywający całe szkiełko aż do krawędzi" },
        { "id": "d", "text": "Wykonany ruchem pchającym szkiełko rozprowadzające" },
        { "id": "e", "text": "Wilgotny w momencie barwienia" }
      ],
      "correctOptionId": "b",
      "explanation": "🖌️ **Sztuka.** Krew ciągniemy za szkiełkiem (nie pchamy!). Ma powstać cienka warstwa, gdzie krwinki leżą pojedynczo. Musi wyschnąć przed barwieniem.\n\n⚠️ PUŁAPKA: Pchanie szkiełka niszczy krwinki. Gruby rozmaz uniemożliwia ocenę.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-277",
      "text": "Jakie jest znaczenie kliniczne podwyższonej liczby monocytów (monocytozy)?",
      "options": [
        { "id": "a", "text": "Sugeruje ostrą infekcję bakteryjną" },
        { "id": "b", "text": "Występuje w chorobach przewlekłych" },
        { "id": "c", "text": "Jest objawem alergii na pyłki" },
        { "id": "d", "text": "Świadczy o niedoborze żelaza" },
        { "id": "e", "text": "Jest typowa dla wczesnej ciąży" }
      ],
      "correctOptionId": "b",
      "explanation": "🕰️ **Długi dystans.** Neutrofile są od nagłych akcji (ostre bakterie). Monocyty wkraczają, gdy wojna się przedłuża (gruźlica, zapalenie wsierdzia, nowotwory).\n\n⚠️ PUŁAPKA: Ostra bakteria = Neutrofilia. Alergia = Eozynofilia.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-278",
      "text": "Odczynnik Türka zawiera fiolet goryczki w celu:",
      "options": [
        { "id": "a", "text": "Zabezpieczenia próbki przed bakteriami" },
        { "id": "b", "text": "Wybarwienia jąder leukocytów na fioletowo" },
        { "id": "c", "text": "Zhemolizowania erytrocytów" },
        { "id": "d", "text": "Zmiękczenia błony komórkowej leukocytów" },
        { "id": "e", "text": "Zapobiegania krzepnięciu krwi" }
      ],
      "correctOptionId": "b",
      "explanation": "🎨 **Kontrast.** Żeby policzyć leukocyty w komorze, musisz widzieć ich jądra. Fiolet je uwidacznia.\n\n⚠️ PUŁAPKA: Hemolizę robi kwas octowy, a nie fiolet.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-279",
      "text": "Niedokrwistość (spadek liczby erytrocytów) wpływa na OB w następujący sposób:",
      "options": [
        { "id": "a", "text": "Znacznie spowalnia opadanie krwinek" },
        { "id": "b", "text": "Nie ma wpływu na wynik" },
        { "id": "c", "text": "Powoduje hemolizę w rurce" },
        { "id": "d", "text": "Przyspiesza opadanie krwinek" },
        { "id": "e", "text": "Uniemożliwia wykonanie badania" }
      ],
      "correctOptionId": "d",
      "explanation": "📉 **Luźniej = Szybciej.** Im mniej krwinek, tym łatwiej im opadać (mniejsze tarcie o siebie, zmiana potencjału). Anemia = wysokie OB.\n\n⚠️ PUŁAPKA: Czerwienica (dużo krwinek) hamuje OB.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-280",
      "text": "Które komórki wydzielają NET (zewnątrzkomórkowe pułapki neutrofilowe)?",
      "options": [
        { "id": "a", "text": "Eozynofile" },
        { "id": "b", "text": "Bazofile" },
        { "id": "c", "text": "Monocyty" },
        { "id": "d", "text": "Neutrofile" },
        { "id": "e", "text": "Limfocyty B" }
      ],
      "correctOptionId": "d",
      "explanation": "🕸️ **Kamikaze.** Neutrofil potrafi wyrzucić swoje DNA na zewnątrz jak sieć rybacką (wraz z enzymami), żeby złapać bakterie. Często sam przy tym ginie (NETosis).\n\n⚠️ PUŁAPKA: Nazwa 'pułapki NEUTROfilowe' mówi sama za siebie.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-281",
      "text": "Wartość referencyjna liczby limfocytów we krwi dorosłego wynosi:",
      "options": [
        { "id": "a", "text": "20 – 45 %" },
        { "id": "b", "text": "60 – 70 %" },
        { "id": "c", "text": "4 – 8 %" },
        { "id": "d", "text": "0 – 1 %" },
        { "id": "e", "text": "50 – 80 %" }
      ],
      "correctOptionId": "a",
      "explanation": "🥈 **Wicelider.** Limfocyty są drugie co do liczebności po neutrofilach. U dzieci mogą dominować (do 50%), ale u dorosłych 20-45%.\n\n⚠️ PUŁAPKA: 60-70% to neutrofile.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-282",
      "text": "Jakie szkło laboratoryjne jest używane do oznaczania liczby leukocytów?",
      "options": [
        { "id": "a", "text": "Komora Thoma" },
        { "id": "b", "text": "Komora Bürkera" },
        { "id": "c", "text": "Szkiełko podstawowe bez siatki" },
        { "id": "d", "text": "Pipeta Pasteura" },
        { "id": "e", "text": "Probówka hematokrytowa" }
      ],
      "correctOptionId": "b",
      "explanation": "🔳 **Duże kratki.** Do WBC używamy komory Bürkera (ma większe kwadraty 1/5 mm). Do RBC używaliśmy Thoma (gęstsza siatka).\n\n⚠️ PUŁAPKA: Można liczyć WBC w Thoma, ale instrukcja do WBC specyfikuje Bürkera.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-283",
      "text": "Które zjawisko jest odpowiedzialne za hamowanie opadania krwinek w anemii sierpowatej?",
      "options": [
        { "id": "a", "text": "Zwiększona lepkość osocza" },
        { "id": "b", "text": "Zwiększony ładunek ujemny krwinek" },
        { "id": "c", "text": "Nieprawidłowy kształt krwinek" },
        { "id": "d", "text": "Nadmiar fibrynogenu" },
        { "id": "e", "text": "Obniżona temperatura krwi" }
      ],
      "correctOptionId": "c",
      "explanation": "🌙 **Krzywe cegły.** Żeby szybko opadać, krwinki muszą układać się w stosy (rulony) jak monety. Sierpowate krwinki są wygięte, nie pasują do siebie, nie tworzą rulonów → opadają wolno (niskie OB).\n\n⚠️ PUŁAPKA: Anemia zazwyczaj przyspiesza OB, ale ta konkretna (sierpowata) hamuje!",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-284",
      "text": "Który enzym uwalniany przez eozynofile niszczy pasożyty?",
      "options": [
        { "id": "a", "text": "Lizozym" },
        { "id": "b", "text": "Peroksydaza i białko zasadowe" },
        { "id": "c", "text": "Histamina" },
        { "id": "d", "text": "Trypsyna" },
        { "id": "e", "text": "Mieloperoksydaza neutrofilowa" }
      ],
      "correctOptionId": "b",
      "explanation": "💣 **Toksyna na robaka.** Główne białko zasadowe (MBP) to silna trucizna dla błon pasożytów. Eozynofile wstrzykują ją w intruza.\n\n⚠️ PUŁAPKA: Histamina jest w bazofilach (i tucznych). Lizozym mają wszystkie fagocyty.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-285",
      "text": "Podczas pobierania krwi, pacjent powinien:",
      "options": [
        { "id": "a", "text": "Intensywnie pracować pięścią (pompować) przez cały czas" },
        { "id": "b", "text": "Mieć zgiętą rękę w łokciu" },
        { "id": "c", "text": "Siedzieć z ręką podpartą na stabilnym podłożu" },
        { "id": "d", "text": "Stać prosto" },
        { "id": "e", "text": "Mieć założoną opaskę uciskową na minimum 5 minut przed wkłuciem" }
      ],
      "correctOptionId": "c",
      "explanation": "🪑 **Stabilność.** Ręka musi być wyprostowana w łokciu i podparta. Nie wolno 'pompować' (zmienia potas!) ani stać (ryzyko omdlenia).\n\n⚠️ PUŁAPKA: 'Pompowanie' ręką jest częstym błędem – instrukcja pozwala na kilkukrotne zaciśnięcie, ale nie ciągłe pompowanie w trakcie pobierania.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-286",
      "text": "Prawidłowa norma OB dla kobiet po 65 roku życia wynosi:",
      "options": [
        { "id": "a", "text": "Do 10 mm/h" },
        { "id": "b", "text": "Do 20 mm/h" },
        { "id": "c", "text": "Do 5 mm/h" },
        { "id": "d", "text": "Do 30 mm/h" },
        { "id": "e", "text": "Powyżej 50 mm/h" }
      ],
      "correctOptionId": "b",
      "explanation": "👵 **Wiek podnosi poprzeczkę.** Z wiekiem OB fizjologicznie rośnie. U młodych kobiet <10, u starszych (<65 r.ż.) norma to <20 mm/h.\n\n⚠️ PUŁAPKA: U mężczyzn po 65 r.ż. też przyjmuje się do 20 mm/h (startując z niższego poziomu 3-15).",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-287",
      "text": "Przyczyną leukopenii (spadku WBC) może być:",
      "options": [
        { "id": "a", "text": "Ostre zapalenie wyrostka robaczkowego" },
        { "id": "b", "text": "Uszkodzenie szpiku" },
        { "id": "c", "text": "Białaczka szpikowa (faza przewlekła)" },
        { "id": "d", "text": "Stan po wysiłku fizycznym" },
        { "id": "e", "text": "Zawał serca" }
      ],
      "correctOptionId": "b",
      "explanation": "🏭 **Fabryka stoi.** Żeby WBC spadło, coś musi zabić szpik. Promieniowanie, chemia, wirusy (np. HIV) albo wyparcie prawidłowych linii.\n\n⚠️ PUŁAPKA: Zapalenie, białaczka i zawał dają LEUKOCYTOZĘ (wzrost).",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-288",
      "text": "Wskaż prawidłowy stosunek objętościowy krwi do cytrynianu sodu w metodzie Westergrena:",
      "options": [
        { "id": "a", "text": "1 : 1" },
        { "id": "b", "text": "9 : 1" },
        { "id": "c", "text": "4 : 1" },
        { "id": "d", "text": "10 : 1" },
        { "id": "e", "text": "1 : 4" }
      ],
      "correctOptionId": "c",
      "explanation": "🧪 **Przepis na OB.** Standard to 4 części krwi + 1 część cytrynianu. (W morfologii jest 9:1 z EDTA, w koagulologii 9:1 z cytrynianem, ale OB Westergrena klasycznie 4:1).\n\n⚠️ PUŁAPKA: Uważaj na to, co jest czym. Krwi musi być więcej.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-289",
      "text": "Które komórki mają nerkowate jądro i szaro-błękitną cytoplazmę w barwieniu MGG?",
      "options": [
        { "id": "a", "text": "Neutrofile" },
        { "id": "b", "text": "Limfocyty" },
        { "id": "c", "text": "Monocyty" },
        { "id": "d", "text": "Erytrocyty" },
        { "id": "e", "text": "Płytki krwi" }
      ],
      "correctOptionId": "c",
      "explanation": "🥜 **Nerka.** Monocyty są największe i mają charakterystyczne jądro w kształcie fasoli lub nerki.\n\n⚠️ PUŁAPKA: Metamyelocyty (młode granulocyty) też mają nerkowate jądro, ale mają ziarnistości! Monocyt jest gładki (agranulocyt).",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-290",
      "text": "Wartość OB równa 60 mm/h u 30-letniego mężczyzny jest:",
      "options": [
        { "id": "a", "text": "Prawidłowa" },
        { "id": "b", "text": "Lekko podwyższona" },
        { "id": "c", "text": "Znacznie podwyższona" },
        { "id": "d", "text": "Za niska" },
        { "id": "e", "text": "Niemożliwa do uzyskania" }
      ],
      "correctOptionId": "c",
      "explanation": "🔥 **Stan zapalny.** Norma to 3-15 mm. Wynik 60 to już poważny sygnał (infekcja, choroba autoimmunologiczna).\n\n⚠️ PUŁAPKA: Wyniki >100 sugerują szpiczaka lub raka.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-291",
      "text": "Leukocytoza fizjologiczna NIE występuje:",
      "options": [
        { "id": "a", "text": "Po obfitym posiłku" },
        { "id": "b", "text": "W ciąży i połogu" },
        { "id": "c", "text": "Po wysiłku fizycznym" },
        { "id": "d", "text": "Podczas snu" },
        { "id": "e", "text": "W stresie (płacz u dzieci)" }
      ],
      "correctOptionId": "d",
      "explanation": "💤 **Spokój = Norma.** Sen to czas regeneracji, brak wyrzutu adrenaliny/kortyzolu. Leukocyty są w normie.\n\n⚠️ PUŁAPKA: Posiłek i stres mobilizują pulę przyścienną leukocytów, dając pozorny wzrost.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-292",
      "text": "Wskaźnik OB zależy od stosunku białek osocza. Przyspieszenie OB powoduje:",
      "options": [
        { "id": "a", "text": "Wzrost albumin, spadek globulin" },
        { "id": "b", "text": "Spadek albumin, wzrost globulin" },
        { "id": "c", "text": "Wzrost poziomu glukozy" },
        { "id": "d", "text": "Spadek fibrynogenu" },
        { "id": "e", "text": "Wzrost cholesterolu HDL" }
      ],
      "correctOptionId": "b",
      "explanation": "⚖️ **Zachwiana równowaga.** Albuminy są 'dobre' (hamują). Globuliny są 'złe' (przyspieszają). Stan zapalny = mało albumin, dużo globulin = szybkie OB.\n\n⚠️ PUŁAPKA: Odwrócenie tej relacji to najczęstszy błąd na teście.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-293",
      "text": "Które komórki posiadają duże, czerwono-pomarańczowe ziarnistości w cytoplazmie?",
      "options": [
        { "id": "a", "text": "Neutrofile" },
        { "id": "b", "text": "Bazofile" },
        { "id": "c", "text": "Eozynofile" },
        { "id": "d", "text": "Limfocyty" },
        { "id": "e", "text": "Monocyty" }
      ],
      "correctOptionId": "c",
      "explanation": "🍓 **Truskawka.** Eozynofile chłoną eozynę (kwaśny barwnik), która jest czerwona. Wyglądają jak maliny/truskawki.\n\n⚠️ PUŁAPKA: Bazofile są ciemnofioletowe/granatowe.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-294",
      "text": "Do probówki z jakim kolorem korka pobiera się krew na OB (metoda Westergrena)?",
      "options": [
        { "id": "a", "text": "Czerwony (aktywator krzepnięcia)" },
        { "id": "b", "text": "Fioletowy (EDTA)" },
        { "id": "c", "text": "Czarny (cytrynian sodu do OB)" },
        { "id": "d", "text": "Szary (fluorek)" },
        { "id": "e", "text": "Zielony (heparyna)" }
      ],
      "correctOptionId": "c",
      "explanation": "🏴 **Black Box.** Systemy próżniowe mają kody kolorystyczne. OB to zazwyczaj korek CZARNY (cytrynian). Koagulologia (PT/INR) to niebieski.\n\n⚠️ PUŁAPKA: Czasem używa się niebieskiego, ale dedykowane do OB są czarne.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-295",
      "text": "Która komórka jest prekursorem komórek tucznych (mastocytów) w tkankach?",
      "options": [
        { "id": "a", "text": "Neutrofil" },
        { "id": "b", "text": "Bazofil" },
        { "id": "c", "text": "Monocyt" },
        { "id": "d", "text": "Limfocyt B" },
        { "id": "e", "text": "Megakariocyt" }
      ],
      "correctOptionId": "b",
      "explanation": "🤝 **Bracia z wyboru.** Bazofile krążą we krwi. Mastocyty siedzą w tkankach. Oba mają histaminę/heparynę i receptor IgE. Pochodzą ze wspólnej linii.\n\n⚠️ PUŁAPKA: Monocyt daje makrofaga.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-296",
      "text": "Wzór Arnetha-Schillinga dotyczy podziału neutrofili ze względu na:",
      "options": [
        { "id": "a", "text": "Wielkość komórki" },
        { "id": "b", "text": "Liczbę płatów jądra" },
        { "id": "c", "text": "Kolor ziarnistości" },
        { "id": "d", "text": "Obecność wakuoli" },
        { "id": "e", "text": "Ekspresję CD4/CD8" }
      ],
      "correctOptionId": "b",
      "explanation": "🔢 **Liczenie segmentów.** Im starszy neutrofil, tym więcej ma kawałków jądra. Młody ma 1 (pałka), stary 5+. Wzór Arnetha to statystyka tych segmentów.\n\n⚠️ PUŁAPKA: CD4/CD8 dotyczy limfocytów.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-297",
      "text": "Co jest najczęstszą przyczyną agranulocytozy (całkowitego braku granulocytów)?",
      "options": [
        { "id": "a", "text": "Niedobór żelaza" },
        { "id": "b", "text": "Reakcja polekowa" },
        { "id": "c", "text": "Wysiłek fizyczny" },
        { "id": "d", "text": "Alergia pokarmowa" },
        { "id": "e", "text": "Palenie tytoniu" }
      ],
      "correctOptionId": "b",
      "explanation": "💊 **Śmiertelny skutek uboczny.** Niektóre leki (np. metamizol/Pyralgina, tyreostatyki) mogą u niektórych ludzi nagle zniszczyć szpik. To stan zagrożenia życia (brak odporności).\n\n⚠️ PUŁAPKA: Niedobór żelaza nie niszczy granulocytów, tylko erytrocyty.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-298",
      "text": "Jaki kolor mają jądra leukocytów w barwieniu May-Grünwalda-Giemsy?",
      "options": [
        { "id": "a", "text": "Różowy" },
        { "id": "b", "text": "Jasnoniebieski" },
        { "id": "c", "text": "Fioletowy" },
        { "id": "d", "text": "Zielony" },
        { "id": "e", "text": "Czarny" }
      ],
      "correctOptionId": "c",
      "explanation": "🍆 **Chromatyna.** Jądra komórkowe zawsze chłoną barwniki zasadowe (jak błękit metylenowy/azur w Giemzie), co daje kolor fioletowo-granatowy.\n\n⚠️ PUŁAPKA: Różowa jest cytoplazma erytrocytów (eozyna).",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-299",
      "text": "W przypadku podejrzenia białaczki limfatycznej, w rozmazie krwi dominować będą:",
      "options": [
        { "id": "a", "text": "Neutrofile pałeczkowate" },
        { "id": "b", "text": "Eozynofile" },
        { "id": "c", "text": "Monocyty" },
        { "id": "d", "text": "Limfocyty" },
        { "id": "e", "text": "Płytki krwi" }
      ],
      "correctOptionId": "d",
      "explanation": "🎗️ **Nazwa mówi wszystko.** Białaczka limfatyczna = klonalny rozrost limfocytów. Będzie ich mnóstwo, często wyglądających dziwnie (cienie Gumprechta w CLL).\n\n⚠️ PUŁAPKA: W białaczce SZPIKOWEJ dominują granulocyty.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
      "id": "physio-valkyria-300",
      "text": "Metoda Pronto oznaczania OB różni się od metody Westergrena:",
      "options": [
        { "id": "a", "text": "Użyciem innego antykoagulantu" },
        { "id": "b", "text": "Wyższą temperaturą inkubacji" },
        { "id": "c", "text": "Ustawieniem rurki pod kątem 45 stopni" },
        { "id": "d", "text": "Koniecznością wirowania próbki" },
        { "id": "e", "text": "Czasem pomiaru wynoszącym 24 godziny" }
      ],
      "correctOptionId": "c",
      "explanation": "📐 **Grawitacja na skróty.** Przechylenie rurki sprawia, że krwinki mają krótszą drogę do ścianki, po której 'zjeżdżają' w dół. To drastycznie przyspiesza opadanie (wynik mamy w ~10 min zamiast 1h).\n\n⚠️ PUŁAPKA: Antykoagulant jest ten sam.",
      "topic": "CX:   Zaliczenie ćwiczeń."
    },
    {
        "id": "physio-valkyria-301",
        "text": "Ośrodek nerwowy dla odruchu z mięśnia dwugłowego ramienia znajduje się w segmentach rdzenia kręgowego",
        "options": [
          { "id": "a", "text": "C5 i C6" },
          { "id": "b", "text": "C6 i C7" },
          { "id": "c", "text": "C7 i Th1" },
          { "id": "d", "text": "C4 i C5" },
          { "id": "e", "text": "Th1 i Th2" }
        ],
        "correctOptionId": "a",
        "explanation": "💪 **Biceps.** Ośrodek C5-C6. Łatwo zapamiętać, bo to wysokie segmenty splotu.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-302",
        "text": "Przesunięcie uderzenia koniuszkowego w dół występuje w przebiegu",
        "options": [
          { "id": "a", "text": "Wodobrzusza" },
          { "id": "b", "text": "Rozedmy płuc" },
          { "id": "c", "text": "Ciąży" },
          { "id": "d", "text": "Odmy opłucnowej prawostronnej" },
          { "id": "e", "text": "Niedodmy lewostronnej" }
        ],
        "correctOptionId": "b",
        "explanation": "🫁 **Balon.** Rozdęte płuca w rozedmie spychają przeponę i serce w dół.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-303",
        "text": "Szybkość rozchodzenia się fali tętna w aorcie wynosi około",
        "options": [
          { "id": "a", "text": "1 do 2 metrów na sekundę" },
          { "id": "b", "text": "20 do 30 metrów na sekundę" },
          { "id": "c", "text": "5 do 6 metrów na sekundę" },
          { "id": "d", "text": "10 do 15 metrów na sekundę" },
          { "id": "e", "text": "40 do 50 metrów na sekundę" }
        ],
        "correctOptionId": "c",
        "explanation": "🌊 **Aorta jest elastyczna.** Elastyczność amortyzuje falę, więc biegnie ona wolniej (5-6 m/s) niż na sztywnym obwodzie.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-304",
        "text": "Progowe przyspieszenie liniowe wywołujące pobudzenie receptorów łagiewki wynosi",
        "options": [
          { "id": "a", "text": "1 metr na sekundę do kwadratu" },
          { "id": "b", "text": "10 centymetrów na sekundę do kwadratu" },
          { "id": "c", "text": "0,5 metra na sekundę do kwadratu" },
          { "id": "d", "text": "0,05 metra na sekundę do kwadratu" },
          { "id": "e", "text": "5 metrów na sekundę do kwadratu" }
        ],
        "correctOptionId": "d",
        "explanation": "⚖️ **Czułość.** Bardzo niska wartość progowa: 0,05 m/s² dla ruchu do przodu.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-305",
        "text": "Prawidłowa częstość tętna w spoczynku u niemowląt wynosi",
        "options": [
          { "id": "a", "text": "140 do 160 uderzeń na minutę" },
          { "id": "b", "text": "60 do 70 uderzeń na minutę" },
          { "id": "c", "text": "80 do 90 uderzeń na minutę" },
          { "id": "d", "text": "90 do 100 uderzeń na minutę" },
          { "id": "e", "text": "110 do 130 uderzeń na minutę" }
        ],
        "correctOptionId": "e",
        "explanation": "👶 **Serce wróbla.** Niemowlaki mają tętno 110-130.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-306",
        "text": "Układ kosteczek słuchowych wzmacnia drgania akustyczne",
        "options": [
          { "id": "a", "text": "20 do 25 krotnie" },
          { "id": "b", "text": "10 do 15 krotnie" },
          { "id": "c", "text": "30 do 40 krotnie" },
          { "id": "d", "text": "50 do 60 krotnie" },
          { "id": "e", "text": "Około 100 krotnie" }
        ],
        "correctOptionId": "a",
        "explanation": "🔊 **Wzmacniacz.** Dźwignia kosteczek + różnica powierzchni błony i okienka daje wzmocnienie 20-25x.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-307",
        "text": "Ośrodek nerwowy dla odruchu z mięśnia trójgłowego ramienia znajduje się w segmentach",
        "options": [
          { "id": "a", "text": "C5 i C6" },
          { "id": "b", "text": "C6 i C7" },
          { "id": "c", "text": "C7 i C8" },
          { "id": "d", "text": "C8 i Th1" },
          { "id": "e", "text": "C4 i C5" }
        ],
        "correctOptionId": "b",
        "explanation": "💪 **Triceps.** Leży niżej niż biceps, więc segmenty C6-C7.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-308",
        "text": "Zaciągające uderzenie koniuszkowe jest charakterystyczne dla",
        "options": [
          { "id": "a", "text": "Rozedmy płuc" },
          { "id": "b", "text": "Przerostu lewej komory" },
          { "id": "c", "text": "Zaciskającego zapalenia osierdzia" },
          { "id": "d", "text": "Niedomykalności zastawki aortalnej" },
          { "id": "e", "text": "Nadczynności tarczycy" }
        ],
        "correctOptionId": "c",
        "explanation": "🔒 **Pancerne serce.** Zrosty osierdzia ciągną klatkę do środka przy skurczu.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-309",
        "text": "Szybkość fali tętna w małych tętniczkach kończyn dolnych wynosi około",
        "options": [
          { "id": "a", "text": "5 do 6 metrów na sekundę" },
          { "id": "b", "text": "10 metrów na sekundę" },
          { "id": "c", "text": "40 metrów na sekundę" },
          { "id": "d", "text": "20 metrów na sekundę" },
          { "id": "e", "text": "1 metr na sekundę" }
        ],
        "correctOptionId": "d",
        "explanation": "🦵 **Sztywny obwód.** Im dalej i węziej, tym szybciej (20 m/s).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-311",
        "text": "Ośrodek nerwowy odruchu kolanowego znajduje się w segmentach",
        "options": [
          { "id": "a", "text": "L4 i S1" },
          { "id": "b", "text": "L2 do L4" },
          { "id": "c", "text": "S1 i S2" },
          { "id": "d", "text": "Th12 i L1" },
          { "id": "e", "text": "L5 i S1" }
        ],
        "correctOptionId": "b",
        "explanation": "🦵 **Kolano.** Środek lędźwiowego odcinka: L2-L4.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-312",
        "text": "Przesunięcie uderzenia koniuszkowego w prawo występuje w",
        "options": [
          { "id": "a", "text": "Odmie opłucnowej prawostronnej" },
          { "id": "b", "text": "Niedodmie lewostronnej" },
          { "id": "c", "text": "Odmie opłucnowej lewostronnej" },
          { "id": "d", "text": "Przeroście lewej komory" },
          { "id": "e", "text": "Wodobrzuszu" }
        ],
        "correctOptionId": "c",
        "explanation": "🌬️ **Spychanie.** Powietrze w lewej opłucnej spycha serce na prawo.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-313",
        "text": "Cecha tętna określana jako napięcie zależy bezpośrednio od",
        "options": [
          { "id": "a", "text": "Objętości wyrzutowej" },
          { "id": "b", "text": "Częstości skurczów" },
          { "id": "c", "text": "Szybkości narastania fali" },
          { "id": "d", "text": "Wysokości ciśnienia tętniczego" },
          { "id": "e", "text": "Symetrii" }
        ],
        "correctOptionId": "d",
        "explanation": "💎 **Twardość.** Napięcie tętna = ciśnienie skurczowe (siła potrzebna do zaciśnięcia naczynia).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-314",
        "text": "Fale akustyczne o wysokiej częstotliwości powyżej 10000 Hz powodują odkształcenie błony podstawnej w",
        "options": [
          { "id": "a", "text": "Części przyszczytowej" },
          { "id": "b", "text": "Środkowej części" },
          { "id": "c", "text": "Okolicy okienka okrągłego" },
          { "id": "d", "text": "Całej długości błony" },
          { "id": "e", "text": "Części początkowej" }
        ],
        "correctOptionId": "e",
        "explanation": "🎹 **Początek.** Wysokie tony są odbierane na samym początku ślimaka (blaszka podstawna).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-315",
        "text": "Ośrodek nerwowy odruchu ze ścięgna Achillesa znajduje się w segmentach",
        "options": [
          { "id": "a", "text": "S1 i S2" },
          { "id": "b", "text": "L2 do L4" },
          { "id": "c", "text": "L4 i L5" },
          { "id": "d", "text": "L5 i S1" },
          { "id": "e", "text": "S2 i S3" }
        ],
        "correctOptionId": "a",
        "explanation": "🦶 **Kostka.** Najniższy z badanych odruchów rdzeniowych: S1-S2.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-316",
        "text": "Przesunięcie uderzenia koniuszkowego w górę występuje w przebiegu",
        "options": [
          { "id": "a", "text": "Rozedmy płuc" },
          { "id": "b", "text": "Ciąży" },
          { "id": "c", "text": "Przerostu lewej komory" },
          { "id": "d", "text": "Odmy opłucnowej" },
          { "id": "e", "text": "Niedomykalności aortalnej" }
        ],
        "correctOptionId": "b",
        "explanation": "🤰 **Ciasno.** Ciąża unosi przeponę, a przepona unosi serce.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-317",
        "text": "Tętno chybkie charakteryzuje się",
        "options": [
          { "id": "a", "text": "Małą amplitudą" },
          { "id": "b", "text": "Wolnym narastaniem fali" },
          { "id": "c", "text": "Szybkim narastaniem i opadaniem fali" },
          { "id": "d", "text": "Niemiarowością" },
          { "id": "e", "text": "Trudną wyczuwalnością" }
        ],
        "correctOptionId": "c",
        "explanation": "🔨 **Młot pneumatyczny.** Tętno chybkie (Watra) szybko rośnie i szybko spada.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-318",
        "text": "Fale akustyczne o niskiej częstotliwości poniżej 500 Hz powodują maksymalne odkształcenie błony podstawnej w",
        "options": [
          { "id": "a", "text": "Części początkowej" },
          { "id": "b", "text": "Środkowej części" },
          { "id": "c", "text": "Przewodzie słuchowym wewnętrznym" },
          { "id": "d", "text": "Części przyszczytowej" },
          { "id": "e", "text": "Bańkach kanałów półkolistych" }
        ],
        "correctOptionId": "d",
        "explanation": "🏔️ **Szczyt.** Niskie tony (basy) docierają najdalej, aż do szczytu ślimaka.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-319",
        "text": "Włókna dośrodkowe w łuku odruchu monosynaptycznego to włókna typu",
        "options": [
          { "id": "a", "text": "A delta" },
          { "id": "b", "text": "C" },
          { "id": "c", "text": "Ib" },
          { "id": "d", "text": "II" },
          { "id": "e", "text": "Ia" }
        ],
        "correctOptionId": "e",
        "explanation": "⚡ **Najszybsze.** Włókna Ia z wrzecionek mięśniowych.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-320",
        "text": "Uderzenie koniuszkowe unoszące jest charakterystyczne dla",
        "options": [
          { "id": "a", "text": "Niedomykalności zastawki aortalnej" },
          { "id": "b", "text": "Rozedmy płuc" },
          { "id": "c", "text": "Wodobrzusza" },
          { "id": "d", "text": "Zwężenia zastawki mitralnej" },
          { "id": "e", "text": "Zaciskającego zapalenia osierdzia" }
        ],
        "correctOptionId": "a",
        "explanation": "🏋️ **Siłacz.** Lewa komora jest przeciążona objętościowo, bije mocno i unosi klatkę.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-321",
        "text": "Wielkość tętna zależy bezpośrednio od",
        "options": [
          { "id": "a", "text": "Objętości wyrzutowej lewej komory" },
          { "id": "b", "text": "Ciśnienia rozkurczowego" },
          { "id": "c", "text": "Częstości akcji serca" },
          { "id": "d", "text": "Lepkości krwi" },
          { "id": "e", "text": "Grubości ściany tętnicy" }
        ],
        "correctOptionId": "a",
        "explanation": "📊 **Amplituda.** Wysokie tętno = duży rzut serca.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-322",
        "text": "Pole słuchowe kory mózgowej znajduje się w",
        "options": [
          { "id": "a", "text": "Zakręcie czołowym dolnym" },
          { "id": "b", "text": "Części grzbietowej zakrętu skroniowego górnego" },
          { "id": "c", "text": "Zakręcie zaśrodkowym" },
          { "id": "d", "text": "Płacie potylicznym" },
          { "id": "e", "text": "Zakręcie obręczy" }
        ],
        "correctOptionId": "b",
        "explanation": "👂 **Skroń.** Zakręt skroniowy górny (Heschla).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-323",
        "text": "Drogę odśrodkową w odruchach własnych mięśni stanowią aksony",
        "options": [
          { "id": "a", "text": "Gamma motoneuronów" },
          { "id": "b", "text": "Interneuronów hamujących" },
          { "id": "c", "text": "Alfa motoneuronów" },
          { "id": "d", "text": "Włókien typu Ib" },
          { "id": "e", "text": "Włókien wegetatywnych" }
        ],
        "correctOptionId": "c",
        "explanation": "🏃 **Wykonawcy.** Alfa-motoneurony pobudzają mięsień właściwy do skurczu.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-324",
        "text": "Przesunięcie uderzenia koniuszkowego w lewo występuje w",
        "options": [
          { "id": "a", "text": "Odmie opłucnowej lewostronnej" },
          { "id": "b", "text": "Dekstrokardii" },
          { "id": "c", "text": "Wodobrzuszu" },
          { "id": "d", "text": "Odmie opłucnowej prawostronnej" },
          { "id": "e", "text": "Rozedmie płuc" }
        ],
        "correctOptionId": "d",
        "explanation": "👉 **Spychanie.** Odma prawa pcha serce na lewo.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-325",
        "text": "Próg słyszenia dźwięków przewodzonych drogą kostną jest w porównaniu do drogi powietrznej",
        "options": [
          { "id": "a", "text": "Taki sam" },
          { "id": "b", "text": "Niższy o 10 decybeli" },
          { "id": "c", "text": "Wyższy o 10 do 15 decybeli" },
          { "id": "d", "text": "Wyższy o 60 decybeli" },
          { "id": "e", "text": "Wyższy o 30 do 40 decybeli" }
        ],
        "correctOptionId": "e",
        "explanation": "💀 **Twarda kość.** Kość gorzej przenosi dźwięk, strata wynosi aż 30-40 dB.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-326",
        "text": "Odruch brzuszny górny wyzwalany jest przez drażnienie skóry na wysokości",
        "options": [
          { "id": "a", "text": "Łuków żebrowych" },
          { "id": "b", "text": "Pępka" },
          { "id": "c", "text": "Grzebienia biodrowego" },
          { "id": "d", "text": "Spojenia łonowego" },
          { "id": "e", "text": "Wyrostka mieczykowatego" }
        ],
        "correctOptionId": "a",
        "explanation": "⬆️ **Góra.** Łuki żebrowe to punkt orientacyjny dla odruchu górnego.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-327",
        "text": "Hiperkinetyczne uderzenie koniuszkowe występuje w",
        "options": [
          { "id": "a", "text": "Niedoczynności tarczycy" },
          { "id": "b", "text": "Nadczynności tarczycy" },
          { "id": "c", "text": "Zwężeniu zastawki aortalnej" },
          { "id": "d", "text": "Rozedmie płuc" },
          { "id": "e", "text": "Otyłości" }
        ],
        "correctOptionId": "b",
        "explanation": "🏎️ **Turbo.** Nadczynność tarczycy = szybki metabolizm = mocne bicie serca.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-328",
        "text": "Długość trąbki słuchowej wynosi około",
        "options": [
          { "id": "a", "text": "2 centymetry" },
          { "id": "b", "text": "10 centymetrów" },
          { "id": "c", "text": "4 centymetry" },
          { "id": "d", "text": "6 centymetrów" },
          { "id": "e", "text": "2,5 centymetra" }
        ],
        "correctOptionId": "c",
        "explanation": "📏 **Kanał.** Trąbka ma ok. 4 cm (więcej niż przewód słuchowy).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-329",
        "text": "Czas odruchu zależy od",
        "options": [
          { "id": "a", "text": "Tylko siły bodźca" },
          { "id": "b", "text": "Tylko szybkości przewodzenia" },
          { "id": "c", "text": "Rodzaju efektora" },
          { "id": "d", "text": "Liczby synaps w łuku odruchowym" },
          { "id": "e", "text": "Pory dnia" }
        ],
        "correctOptionId": "d",
        "explanation": "🚦 **Przystanki.** Każda synapsa to opóźnienie. Więcej synaps = dłuższy czas.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-330",
        "text": "Prawidłowa częstość tętna u dorosłych wynosi",
        "options": [
          { "id": "a", "text": "50 do 60 na minutę" },
          { "id": "b", "text": "80 do 90 na minutę" },
          { "id": "c", "text": "70 do 80 na minutę" },
          { "id": "d", "text": "90 do 100 na minutę" },
          { "id": "e", "text": "60 do 70 na minutę" }
        ],
        "correctOptionId": "e",
        "explanation": "💓 **Spoczynek.** Instrukcja podaje 60-70 jako normę dla dorosłych.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-331",
        "text": "Komórki receptorowe w plamce woreczka są pobudzane głównie podczas",
        "options": [
          { "id": "a", "text": "Ruchów pionowych głowy" },
          { "id": "b", "text": "Ruchów obrotowych głowy" },
          { "id": "c", "text": "Gwałtownego ruchu głowy do przodu" },
          { "id": "d", "text": "Stałych wychyleń głowy" },
          { "id": "e", "text": "Słuchania dźwięków niskich" }
        ],
        "correctOptionId": "a",
        "explanation": "↕️ **Winda.** Woreczek reaguje na ruch góra-dół.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-332",
        "text": "Osłabione uderzenie koniuszkowe występuje u osób",
        "options": [
          { "id": "a", "text": "Z nadczynnością tarczycy" },
          { "id": "b", "text": "Otyłych" },
          { "id": "c", "text": "Z niedomykalnością aortalną" },
          { "id": "d", "text": "Z gorączką" },
          { "id": "e", "text": "Po wysiłku fizycznym" }
        ],
        "correctOptionId": "b",
        "explanation": "🛡️ **Izolacja.** Tłuszcz tłumi uderzenie.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-333",
        "text": "Długość przewodu słuchowego zewnętrznego u dorosłego wynosi około",
        "options": [
          { "id": "a", "text": "1 centymetr" },
          { "id": "b", "text": "4 centymetry" },
          { "id": "c", "text": "2,5 centymetra" },
          { "id": "d", "text": "5 centymetrów" },
          { "id": "e", "text": "0,5 centymetra" }
        ],
        "correctOptionId": "c",
        "explanation": "📏 **Cal.** Około 2,5 cm.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-334",
        "text": "Odruch podeszwowy polega na",
        "options": [
          { "id": "a", "text": "Wyproście palucha" },
          { "id": "b", "text": "Zgięciu grzbietowym stopy" },
          { "id": "c", "text": "Zgięciu kończyny w kolanie" },
          { "id": "d", "text": "Zgięciu podeszwowym palców" },
          { "id": "e", "text": "Rozczapierzeniu palców" }
        ],
        "correctOptionId": "d",
        "explanation": "🦶 **Chwyt.** Fizjologicznie palce zginają się 'do środka'. Wyprost to patologia (Babiński).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-336",
        "text": "Miejscem badania tętna na kończynie dolnej jest tętnica",
        "options": [
          { "id": "a", "text": "Grzbietowa stopy" },
          { "id": "b", "text": "Strzałkowa" },
          { "id": "c", "text": "Piszczelowa przednia" },
          { "id": "d", "text": "Biodrowa zewnętrzna" },
          { "id": "e", "text": "Zasłonowa" }
        ],
        "correctOptionId": "a",
        "explanation": "🦶 **Wierzch stopy.** Tętnica grzbietowa stopy (a. dorsalis pedis).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-337",
        "text": "Komórki receptorowe w plamce łagiewki reagują głównie na",
        "options": [
          { "id": "a", "text": "Ruch obrotowy" },
          { "id": "b", "text": "Gwałtowny ruch głowy do przodu" },
          { "id": "c", "text": "Ruch pionowy" },
          { "id": "d", "text": "Dźwięki" },
          { "id": "e", "text": "Zmiany ciśnienia" }
        ],
        "correctOptionId": "b",
        "explanation": "🏎️ **Start.** Łagiewka wyczuwa przyspieszenie poziome (np. ruszanie autem).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-338",
        "text": "Konsensualna reakcja źrenic na światło wynika z obecności",
        "options": [
          { "id": "a", "text": "Jądra nerwu twarzowego" },
          { "id": "b", "text": "Ciała kolankowatego bocznego" },
          { "id": "c", "text": "Jądra Westphala Edingera" },
          { "id": "d", "text": "Zwoju rzęskowego" },
          { "id": "e", "text": "Wzgórka dolnego" }
        ],
        "correctOptionId": "c",
        "explanation": "💡 **Symetria.** Jądra przywspółczulne (W-E) są połączone, więc świecenie w jedno oko zwęża obie źrenice.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-339",
        "text": "Prawidłowa lokalizacja uderzenia koniuszkowego to",
        "options": [
          { "id": "a", "text": "IV przestrzeń międzyżebrowa prawa" },
          { "id": "b", "text": "III przestrzeń międzyżebrowa lewa" },
          { "id": "c", "text": "VI przestrzeń międzyżebrowa lewa" },
          { "id": "d", "text": "V przestrzeń międzyżebrowa lewa" },
          { "id": "e", "text": "V przestrzeń międzyżebrowa prawa" }
        ],
        "correctOptionId": "d",
        "explanation": "❤️ **V lewa.** Piąte międzyżebrze, linia środkowo-obojczykowa.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-340",
        "text": "Śródchłonka ma skład zbliżony do",
        "options": [
          { "id": "a", "text": "Osocza krwi" },
          { "id": "b", "text": "Płynu mózgowo rdzeniowego" },
          { "id": "c", "text": "Chłonki" },
          { "id": "d", "text": "Moczu pierwotnego" },
          { "id": "e", "text": "Płynu wewnątrzkomórkowego" }
        ],
        "correctOptionId": "e",
        "explanation": "🔋 **Potas.** Śródchłonka ma dużo potasu ($K^+$), jak wnętrze komórki.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-341",
        "text": "Odruch brzuszny środkowy wyzwalany jest przez drażnienie skóry na wysokości",
        "options": [
          { "id": "a", "text": "Pępka" },
          { "id": "b", "text": "Łuków żebrowych" },
          { "id": "c", "text": "Grzebienia biodrowego" },
          { "id": "d", "text": "Spojenia łonowego" },
          { "id": "e", "text": "Mostka" }
        ],
        "correctOptionId": "a",
        "explanation": "🎯 **Środek.** Pępek to punkt orientacyjny dla odruchu środkowego.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-342",
        "text": "Częstość tętna u młodzieży wynosi",
        "options": [
          { "id": "a", "text": "60 do 70 na minutę" },
          { "id": "b", "text": "80 do 90 na minutę" },
          { "id": "c", "text": "90 do 100 na minutę" },
          { "id": "d", "text": "110 do 130 na minutę" },
          { "id": "e", "text": "50 do 60 na minutę" }
        ],
        "correctOptionId": "b",
        "explanation": "🧑‍🎤 **Nastolatki.** Trochę szybciej niż dorośli (80-90).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-343",
        "text": "Przychłonka wypełnia",
        "options": [
          { "id": "a", "text": "Przewód ślimakowy" },
          { "id": "b", "text": "Woreczek" },
          { "id": "c", "text": "Schody przedsionka i bębenka" },
          { "id": "d", "text": "Kanały półkoliste błoniaste" },
          { "id": "e", "text": "Jamę bębenkową" }
        ],
        "correctOptionId": "c",
        "explanation": "🐚 **Zewnątrz.** Przychłonka opływa błędnik błoniasty (schody przedsionka/bębenka).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-344",
        "text": "Odruch brzuszny dolny wyzwalany jest przez drażnienie skóry wzdłuż",
        "options": [
          { "id": "a", "text": "Łuków żebrowych" },
          { "id": "b", "text": "Pępka" },
          { "id": "c", "text": "Linii pachowej" },
          { "id": "d", "text": "Górnego brzegu grzebienia biodrowego" },
          { "id": "e", "text": "Więzadła pachwinowego" }
        ],
        "correctOptionId": "d",
        "explanation": "⬇️ **Dół.** Grzebień biodrowy to punkt dla odruchu dolnego.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-345",
        "text": "Mięsień strzemiączkowy pełni funkcję",
        "options": [
          { "id": "a", "text": "Wzmacniania cichych dźwięków" },
          { "id": "b", "text": "Otwierania trąbki słuchowej" },
          { "id": "c", "text": "Napinania błony bębenkowej" },
          { "id": "d", "text": "Regulacji ciśnienia w uchu" },
          { "id": "e", "text": "Ochronną przed nadmierną stymulacją" }
        ],
        "correctOptionId": "e",
        "explanation": "🛡️ **Hamulec.** Usztywnia kosteczki przy hałasie, żeby nie uszkodzić ślimaka.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-346",
        "text": "Odruch z podniebienia miękkiego polega na jego uniesieniu po dotknięciu",
        "options": [
          { "id": "a", "text": "Łuków podniebienno językowych" },
          { "id": "b", "text": "Tylnej ściany gardła" },
          { "id": "c", "text": "Nasady języka" },
          { "id": "d", "text": "Policzka od wewnątrz" },
          { "id": "e", "text": "Zębów trzonowych" }
        ],
        "correctOptionId": "a",
        "explanation": "👅 **Łuki.** Dotknięcie łuków unosi podniebienie.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-347",
        "text": "Definicja odruchu określa go jako reakcję",
        "options": [
          { "id": "a", "text": "Świadomą" },
          { "id": "b", "text": "Podświadomą i stereotypową" },
          { "id": "c", "text": "Zależną od woli" },
          { "id": "d", "text": "Zawsze złożoną" },
          { "id": "e", "text": "Wyłącznie mięśniową" }
        ],
        "correctOptionId": "b",
        "explanation": "🤖 **Automat.** Odruch jest zawsze taki sam (stereotypowy) i niezależny od woli.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-348",
        "text": "Częstość tętna u dzieci do 12 roku życia wynosi",
        "options": [
          { "id": "a", "text": "60 do 70 na minutę" },
          { "id": "b", "text": "80 do 90 na minutę" },
          { "id": "c", "text": "90 do 100 na minutę" },
          { "id": "d", "text": "110 do 130 na minutę" },
          { "id": "e", "text": "140 na minutę" }
        ],
        "correctOptionId": "c",
        "explanation": "🧒 **Szkolniaki.** Dzieciaki mają tętno ok. 90-100.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-349",
        "text": "Odruch monosynaptyczny charakteryzuje się udziałem",
        "options": [
          { "id": "a", "text": "Trzech neuronów" },
          { "id": "b", "text": "Tylko neuronu czuciowego" },
          { "id": "c", "text": "Tylko neuronu ruchowego" },
          { "id": "d", "text": "Dwóch neuronów" },
          { "id": "e", "text": "Ośrodkiem korowym" }
        ],
        "correctOptionId": "d",
        "explanation": "2️⃣ **Para.** Jeden czuciowy + jeden ruchowy = monosynaptyczny.",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
        "id": "physio-valkyria-350",
        "text": "Uderzenie koniuszkowe powstaje podczas fazy",
        "options": [
          { "id": "a", "text": "Skurczu izowolumetrycznego" },
          { "id": "b", "text": "Rozkurczu izowolumetrycznego" },
          { "id": "c", "text": "Pauzy" },
          { "id": "d", "text": "Wypełniania komór" },
          { "id": "e", "text": "Skurczu izotonicznego" }
        ],
        "correctOptionId": "e",
        "explanation": "💥 **Wyrzut.** Serce rotuje i uderza o klatkę w momencie wypychania krwi (skurcz izotoniczny).",
        "topic": "CX:   Zaliczenie ćwiczeń."
      },
      {
          "id": "physio-valkyria-351",
          "text": "W zapisie EKG przy przesuwie taśmy 50 mm/s jedna mała kratka odpowiada czasowi",
          "options": [
            { "id": "a", "text": "0,02 s" },
            { "id": "b", "text": "0,04 s" },
            { "id": "c", "text": "0,20 s" },
            { "id": "d", "text": "0,10 s" },
            { "id": "e", "text": "0,05 s" }
          ],
          "correctOptionId": "a",
          "explanation": "🏎️ **Szybka taśma.** Standard to 25 mm/s (0,04s). Przy 50 mm/s papier jedzie 2x szybciej, więc kratka trwa 2x krócej (0,02s).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-352",
          "text": "Czynnik krzepnięcia IV to",
          "options": [
            { "id": "a", "text": "Fibrynogen" },
            { "id": "b", "text": "Jony wapnia" },
            { "id": "c", "text": "Tromboplastyna tkankowa" },
            { "id": "d", "text": "Proakceleryna" },
            { "id": "e", "text": "Prokonwertyna" }
          ],
          "correctOptionId": "b",
          "explanation": "🥛 **Wapń.** Czynnik IV to jedyny nieorganiczny czynnik w układzie (Ca2+).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-353",
          "text": "Geny kodujące układ Rh zlokalizowane są na chromosomie",
          "options": [
            { "id": "a", "text": "1" },
            { "id": "b", "text": "6" },
            { "id": "c", "text": "9" },
            { "id": "d", "text": "11" },
            { "id": "e", "text": "19" }
          ],
          "correctOptionId": "a",
          "explanation": "🥇 **Jedynka.** Rh jest na chromosomie 1. (AB0 jest na 9).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-354",
          "text": "W odprowadzeniu aVR załamki P w rytmie zatokowym są",
          "options": [
            { "id": "a", "text": "Zawsze dodatnie" },
            { "id": "b", "text": "Zawsze ujemne" },
            { "id": "c", "text": "Dwufazowe dodatnio ujemne" },
            { "id": "d", "text": "Dwufazowe ujemno dodatnie" },
            { "id": "e", "text": "Iz elektryczne" }
          ],
          "correctOptionId": "b",
          "explanation": "⬇️ **Negatyw.** Fala depolaryzacji ucieka od prawej ręki (aVR) w stronę koniuszka, więc wychylenie musi być ujemne.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-355",
          "text": "Trzecim neuronem drogi wzrokowej są",
          "options": [
            { "id": "a", "text": "Komórki dwubiegunowe" },
            { "id": "b", "text": "Komórki pręcikonośne" },
            { "id": "c", "text": "Komórki zwojowe siatkówki" },
            { "id": "d", "text": "Neurony ciała kolankowatego bocznego" },
            { "id": "e", "text": "Komórki warstwy barwnikowej" }
          ],
          "correctOptionId": "c",
          "explanation": "3️⃣ **Zwojowe.** 1. Fotoreceptor -> 2. Dwubiegunowa -> 3. Zwojowa -> 4. Ciało kolankowate.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-356",
          "text": "Czynnik Hagemana to czynnik",
          "options": [
            { "id": "a", "text": "IX" },
            { "id": "b", "text": "X" },
            { "id": "c", "text": "XI" },
            { "id": "d", "text": "XII" },
            { "id": "e", "text": "XIII" }
          ],
          "correctOptionId": "d",
          "explanation": "🏁 **Start wewnątrz.** Czynnik XII (Hagemana) inicjuje szlak wewnątrzpochodny.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-357",
          "text": "Odprowadzenie V4 umieszcza się w",
          "options": [
            { "id": "a", "text": "IV przestrzeni międzyżebrowej prawej" },
            { "id": "b", "text": "IV przestrzeni międzyżebrowej lewej" },
            { "id": "c", "text": "V przestrzeni międzyżebrowej lewej w linii środkowo obojczykowej" },
            { "id": "d", "text": "V przestrzeni międzyżebrowej lewej w linii pachowej przedniej" },
            { "id": "e", "text": "V przestrzeni międzyżebrowej lewej w linii przymostkowej" }
          ],
          "correctOptionId": "c",
          "explanation": "📍 **Koniuszek.** V4 celuje w koniuszek serca (V lewa, linia środkowo-obojczykowa).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-358",
          "text": "Antygeny układu AB0 są kodowane przez gen na chromosomie",
          "options": [
            { "id": "a", "text": "1" },
            { "id": "b", "text": "6" },
            { "id": "c", "text": "9" },
            { "id": "d", "text": "11" },
            { "id": "e", "text": "19" }
          ],
          "correctOptionId": "c",
          "explanation": "🧬 **Dziewiątka.** Gen AB0 leży na długim ramieniu chromosomu 9.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-359",
          "text": "Faza 2 potencjału czynnościowego kardiomiocyta (plateau) zależy głównie od równowagi między prądami",
          "options": [
            { "id": "a", "text": "Sodu i potasu" },
            { "id": "b", "text": "Wapnia i sodu a potasu" },
            { "id": "c", "text": "Chloru i sodu" },
            { "id": "d", "text": "Wapnia i chloru" },
            { "id": "e", "text": "Potasu i chloru" }
          ],
          "correctOptionId": "b",
          "explanation": "⚖️ **Równowaga.** Wapń i sód wchodzą (depolaryzacja), potas wychodzi (repolaryzacja). Bilans wychodzi na zero = plateau.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-360",
          "text": "Ciecz wodnista oka wytwarzana jest przez",
          "options": [
            { "id": "a", "text": "Tęczówkę" },
            { "id": "b", "text": "Ciało szkliste" },
            { "id": "c", "text": "Rogówkę" },
            { "id": "d", "text": "Naczyniówkę" },
            { "id": "e", "text": "Ciało rzęskowe" }
          ],
          "correctOptionId": "e",
          "explanation": "🏭 **Produkcja.** Ciało rzęskowe produkuje płyn w komorze tylnej.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-361",
          "text": "Wskaźnik INR oblicza się według wzoru",
          "options": [
            { "id": "a", "text": "(Czas badanego / Czas kontrolny) do potęgi ISI" },
            { "id": "b", "text": "(Czas kontrolny / Czas badanego) do potęgi ISI" },
            { "id": "c", "text": "Czas badanego x ISI" },
            { "id": "d", "text": "(Czas badanego - Czas kontrolny) x ISI" },
            { "id": "e", "text": "Czas badanego / Czas kontrolny" }
          ],
          "correctOptionId": "a",
          "explanation": "🧮 **Potęga.** Stosunek czasów podniesiony do potęgi ISI (wskaźnika czułości).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-362",
          "text": "Kąt nachylenia osi elektrycznej serca w przedziale od +90 do +180 stopni oznacza",
          "options": [
            { "id": "a", "text": "Oś prawidłową" },
            { "id": "b", "text": "Odchylenie osi w lewo" },
            { "id": "c", "text": "Odchylenie osi w prawo" },
            { "id": "d", "text": "Oś nieokreśloną" },
            { "id": "e", "text": "Oś pośrednią" }
          ],
          "correctOptionId": "c",
          "explanation": "➡️ **Prawogram.** Powyżej +90 stopni w dół i w prawo.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-363",
          "text": "Wartość referencyjna czasu APTT wynosi",
          "options": [
            { "id": "a", "text": "12 do 16 s" },
            { "id": "b", "text": "2 do 6 min" },
            { "id": "c", "text": "2 do 4 min" },
            { "id": "d", "text": "26 do 40 s" },
            { "id": "e", "text": "1 do 2 min" }
          ],
          "correctOptionId": "d",
          "explanation": "⏱️ **Wewnątrz.** APTT jest dłuższy niż PT (12-16s). Norma to 26-40s.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-364",
          "text": "Odprowadzenie I obrazuje różnicę potencjałów pomiędzy",
          "options": [
            { "id": "a", "text": "Prawym przedramieniem a lewym podudziem" },
            { "id": "b", "text": "Lewym przedramieniem a lewym podudziem" },
            { "id": "c", "text": "Prawym przedramieniem a lewym przedramieniem" },
            { "id": "d", "text": "Prawym przedramieniem a elektrodą zerową" },
            { "id": "e", "text": "Lewym przedramieniem a elektrodą zerową" }
          ],
          "correctOptionId": "c",
          "explanation": "1️⃣ **Góra.** Odprowadzenie I to \"pozioma\" linia między rękami (RA-LA).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-365",
          "text": "Czynnik Stuarta Prower to czynnik",
          "options": [
            { "id": "a", "text": "V" },
            { "id": "b", "text": "VII" },
            { "id": "c", "text": "IX" },
            { "id": "d", "text": "X" },
            { "id": "e", "text": "XI" }
          ],
          "correctOptionId": "d",
          "explanation": "❌ **Dziesiątka.** Kluczowy punkt zbiegu szlaków. Stuart-Prower = X.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-366",
          "text": "Wartość referencyjna czasu krwawienia metodą Duke'a wynosi",
          "options": [
            { "id": "a", "text": "2 do 6 minut" },
            { "id": "b", "text": "2 do 4 minut" },
            { "id": "c", "text": "1 do 2 minut" },
            { "id": "d", "text": "12 do 16 sekund" },
            { "id": "e", "text": "26 do 40 sekund" }
          ],
          "correctOptionId": "b",
          "explanation": "🩸 **Nakłucie ucha/palca.** Czas krwawienia (Duke) to 2-4 min. Czas krzepnięcia (kroplowa) to 2-6 min.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-367",
          "text": "Część wzrokowa siatkówki zbudowana jest z",
          "options": [
            { "id": "a", "text": "Jednej warstwy" },
            { "id": "b", "text": "Trzech warstw" },
            { "id": "c", "text": "Dwóch warstw" },
            { "id": "d", "text": "Dziesięciu warstw" },
            { "id": "e", "text": "Pięciu warstw" }
          ],
          "correctOptionId": "c",
          "explanation": "🍰 **Dwie blaszki.** Barwnikowa (zewnętrzna) i mózgowa (wewnętrzna).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-368",
          "text": "Prawidłowy czas trwania zespołu QRS wynosi",
          "options": [
            { "id": "a", "text": "Poniżej 0,12 s" },
            { "id": "b", "text": "0,12 do 0,20 s" },
            { "id": "c", "text": "Powyżej 0,12 s" },
            { "id": "d", "text": "0,04 do 0,08 s" },
            { "id": "e", "text": "0,06 do 0,10 s" }
          ],
          "correctOptionId": "a",
          "explanation": "⚡ **Szybki skurcz.** Depolaryzacja komór musi być błyskawiczna. Norma < 120 ms (3 małe kratki).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-369",
          "text": "Antytrombina III najsilniej hamuje czynnik",
          "options": [
            { "id": "a", "text": "I" },
            { "id": "b", "text": "IIa" },
            { "id": "c", "text": "V" },
            { "id": "d", "text": "VII" },
            { "id": "e", "text": "VIII" }
          ],
          "correctOptionId": "b",
          "explanation": "🛑 **Stop Trombina.** AT III inaktywuje trombinę (IIa) oraz IX, X, XI, XII.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-370",
          "text": "Plamka ślepa znajduje się w stosunku do plamki żółtej",
          "options": [
            { "id": "a", "text": "Bocznie" },
            { "id": "b", "text": "Przyśrodkowo" },
            { "id": "c", "text": "Powyżej" },
            { "id": "d", "text": "Poniżej" },
            { "id": "e", "text": "Centralnie" }
          ],
          "correctOptionId": "b",
          "explanation": "👃 **Do nosa.** Tarcza nerwu (ślepa) leży donosowo (przyśrodkowo) od plamki żółtej.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-371",
          "text": "W odprowadzeniu II EKG elektrodą dodatnią jest elektroda na",
          "options": [
            { "id": "a", "text": "Prawym przedramieniu" },
            { "id": "b", "text": "Lewym przedramieniu" },
            { "id": "c", "text": "Lewym podudziu" },
            { "id": "d", "text": "Prawym podudziu" },
            { "id": "e", "text": "Klatce piersiowej" }
          ],
          "correctOptionId": "c",
          "explanation": "🦶 **Lewa noga.** Odprowadzenie II biegnie od prawej ręki (-) do lewej nogi (+).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-372",
          "text": "Syntetyzowany w wątrobie czynnik krzepnięcia zależny od witaminy K to",
          "options": [
            { "id": "a", "text": "I" },
            { "id": "b", "text": "V" },
            { "id": "c", "text": "VIII" },
            { "id": "d", "text": "IX" },
            { "id": "e", "text": "XI" }
          ],
          "correctOptionId": "d",
          "explanation": "🥗 **Wit K.** Zależne są: II, VII, IX, X. (Opcja IX jest poprawna).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-373",
          "text": "Osoba z grupą krwi 0 posiada w surowicy przeciwciała",
          "options": [
            { "id": "a", "text": "Tylko anty A" },
            { "id": "b", "text": "Tylko anty B" },
            { "id": "c", "text": "Anty A i anty B" },
            { "id": "d", "text": "Brak przeciwciał" },
            { "id": "e", "text": "Anty D" }
          ],
          "correctOptionId": "c",
          "explanation": "🛡️ **Pełna obrona.** Grupa 0 nie ma antygenów, więc produkuje oba rodzaje przeciwciał.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-374",
          "text": "Cecha wzorcowa w EKG wynosi standardowo",
          "options": [
            { "id": "a", "text": "5 mm na mV" },
            { "id": "b", "text": "10 mm na mV" },
            { "id": "c", "text": "20 mm na mV" },
            { "id": "d", "text": "25 mm na mV" },
            { "id": "e", "text": "50 mm na mV" }
          ],
          "correctOptionId": "b",
          "explanation": "📏 **Standard.** 1 miliwolt = 10 milimetrów (2 duże kratki).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-375",
          "text": "W zewnętrznym szlaku krzepnięcia kluczową rolę odgrywa czynnik",
          "options": [
            { "id": "a", "text": "VIII" },
            { "id": "b", "text": "IX" },
            { "id": "c", "text": "XI" },
            { "id": "d", "text": "XII" },
            { "id": "e", "text": "VII" }
          ],
          "correctOptionId": "e",
          "explanation": "🚀 **Szybki start.** Zewnątrzpochodny (szybki) to czynnik tkankowy (III) i VII.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-376",
          "text": "Korowe ośrodki wzroku zlokalizowane są w płacie",
          "options": [
            { "id": "a", "text": "Czołowym" },
            { "id": "b", "text": "Skroniowym" },
            { "id": "c", "text": "Ciemieniowym" },
            { "id": "d", "text": "Potylicznym" },
            { "id": "e", "text": "Limbicznym" }
          ],
          "correctOptionId": "d",
          "explanation": "👀 **Tył głowy.** Kora wzrokowa (V1) leży wokół bruzdy ostrogowej w płacie potylicznym.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-377",
          "text": "W trójkącie Einthovena wierzchołek dolny stanowi",
          "options": [
            { "id": "a", "text": "Prawe przedramię" },
            { "id": "b", "text": "Lewe przedramię" },
            { "id": "c", "text": "Prawa goleń" },
            { "id": "d", "text": "Lewa goleń" },
            { "id": "e", "text": "Spojenie łonowe" }
          ],
          "correctOptionId": "d",
          "explanation": "🔻 **Lewa noga.** Trójkąt tworzą: RA, LA i LF (lewa noga). Prawa noga to uziemienie.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-378",
          "text": "Odczynnik papainowy używany jest do oznaczania",
          "options": [
            { "id": "a", "text": "Grupy AB0" },
            { "id": "b", "text": "Antygenu D" },
            { "id": "c", "text": "Przeciwciał odpornościowych" },
            { "id": "d", "text": "Czynnika H" },
            { "id": "e", "text": "Grupy Bombaj" }
          ],
          "correctOptionId": "b",
          "explanation": "🍍 **Papaina.** Enzym \"odsłaniający\" antygeny, ułatwiający reakcję antygenu D z przeciwciałami.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-379",
          "text": "Faza 0 potencjału czynnościowego kardiomiocyta (depolaryzacja) zależy od napływu",
          "options": [
            { "id": "a", "text": "Jonów wapnia" },
            { "id": "b", "text": "Jonów sodu" },
            { "id": "c", "text": "Jonów potasu" },
            { "id": "d", "text": "Jonów chloru" },
            { "id": "e", "text": "Jonów magnezu" }
          ],
          "correctOptionId": "b",
          "explanation": "⚡ **Szybki sód.** Faza 0 to gwałtowny dokomórkowy prąd sodowy (kanały I_Na).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-380",
          "text": "Ciecz wodnista z komory przedniej oka wchłaniana jest do",
          "options": [
            { "id": "a", "text": "Zatoki żylnej twardówki" },
            { "id": "b", "text": "Żyły środkowej siatkówki" },
            { "id": "c", "text": "Ciała rzęskowego" },
            { "id": "d", "text": "Tęczówki" },
            { "id": "e", "text": "Rogówki" }
          ],
          "correctOptionId": "a",
          "explanation": "kanał **Schlemma.** Czyli zatoka żylna twardówki. Tam ucieka płyn.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-381",
          "text": "Prawidłowy czas trwania odstępu PQ wynosi",
          "options": [
            { "id": "a", "text": "Do 0,10 s" },
            { "id": "b", "text": "0,12 do 0,20 s" },
            { "id": "c", "text": "0,20 do 0,25 s" },
            { "id": "d", "text": "Powyżej 0,20 s" },
            { "id": "e", "text": "0,08 do 0,11 s" }
          ],
          "correctOptionId": "b",
          "explanation": "⏳ **Przewodzenie.** Czas od przedsionków do komór. Norma 120-200 ms.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-382",
          "text": "Grupa krwi Bombaj charakteryzuje się brakiem",
          "options": [
            { "id": "a", "text": "Antygenu D" },
            { "id": "b", "text": "Antygenu H" },
            { "id": "c", "text": "Przeciwciał anty A" },
            { "id": "d", "text": "Przeciwciał anty B" },
            { "id": "e", "text": "Antygenu Kell" }
          ],
          "correctOptionId": "b",
          "explanation": "💣 **Brak fundamentu.** Nie mają antygenu H, więc nie mogą wytworzyć ani A, ani B (nawet jak mają geny).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-383",
          "text": "Włókna krzyżujące się w skrzyżowaniu wzrokowym pochodzą z",
          "options": [
            { "id": "a", "text": "Skroniowych części siatkówki obu oczu" },
            { "id": "b", "text": "Nosowych części siatkówki obu oczu" },
            { "id": "c", "text": "Górnych części siatkówki obu oczu" },
            { "id": "d", "text": "Dolnych części siatkówki obu oczu" },
            { "id": "e", "text": "Plamek żółtych obu oczu" }
          ],
          "correctOptionId": "b",
          "explanation": "❌ **Krzyż.** Włókna nosowe (widzące pole skroniowe) krzyżują się. Skroniowe idą prosto.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-384",
          "text": "Przerost lewej komory serca powoduje w EKG",
          "options": [
            { "id": "a", "text": "Prawogram" },
            { "id": "b", "text": "Lewogram" },
            { "id": "c", "text": "Oś pośrednią" },
            { "id": "d", "text": "Oś nieokreśloną" },
            { "id": "e", "text": "Brak zmian osi" }
          ],
          "correctOptionId": "b",
          "explanation": "⬅️ **W lewo.** Duża masa mięśniowa lewej komory ciągnie wektor w swoją stronę (w lewo).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-385",
          "text": "Tkankowy aktywator plazminogenu to",
          "options": [
            { "id": "a", "text": "PAI 1" },
            { "id": "b", "text": "u PA" },
            { "id": "c", "text": "t PA" },
            { "id": "d", "text": "TAFI" },
            { "id": "e", "text": "Alfa 2 antyplazmina" }
          ],
          "correctOptionId": "c",
          "explanation": "✂️ **Tissue.** t-PA (tissue plasminogen activator). Lek na udary.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-386",
          "text": "Uniwersalnym biorcą (w zakresie erytrocytów) jest osoba z grupą",
          "options": [
            { "id": "a", "text": "0 Rh minus" },
            { "id": "b", "text": "0 Rh plus" },
            { "id": "c", "text": "A Rh plus" },
            { "id": "d", "text": "AB Rh plus" },
            { "id": "e", "text": "AB Rh minus" }
          ],
          "correctOptionId": "d",
          "explanation": "🤲 **Bierze wszystko.** AB Rh+ nie ma żadnych przeciwciał (ani anty-A, ani anty-B, ani anty-D). Może przyjąć każdą krew.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-387",
          "text": "Wartość referencyjna czasu protrombinowego wynosi",
          "options": [
            { "id": "a", "text": "26 do 40 s" },
            { "id": "b", "text": "12 do 16 s" },
            { "id": "c", "text": "2 do 6 min" },
            { "id": "d", "text": "2 do 4 min" },
            { "id": "e", "text": "1 do 2 min" }
          ],
          "correctOptionId": "b",
          "explanation": "⏱️ **Krótki.** PT to 12-16 sekund.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-388",
          "text": "Odprowadzenie V2 umieszcza się w",
          "options": [
            { "id": "a", "text": "IV przestrzeni międzyżebrowej prawej" },
            { "id": "b", "text": "IV przestrzeni międzyżebrowej lewej" },
            { "id": "c", "text": "V przestrzeni międzyżebrowej lewej" },
            { "id": "d", "text": "II przestrzeni międzyżebrowej lewej" },
            { "id": "e", "text": "Linii pachowej przedniej" }
          ],
          "correctOptionId": "b",
          "explanation": "📍 **Lewy mostek.** IV przestrzeń, linia przymostkowa lewa.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-389",
          "text": "Komórki pręcikonośne odpowiadają głównie za",
          "options": [
            { "id": "a", "text": "Widzenie barwne" },
            { "id": "b", "text": "Widzenie ostre w plamce żółtej" },
            { "id": "c", "text": "Widzenie czarno białe i przy słabym oświetleniu" },
            { "id": "d", "text": "Widzenie fotopowe" },
            { "id": "e", "text": "Akomodację" }
          ],
          "correctOptionId": "c",
          "explanation": "🌑 **Nocna warta.** Pręciki są czułe na światło (zmierzch), ale nie widzą kolorów.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-390",
          "text": "Przyczyną odchylenia osi elektrycznej serca w prawo może być",
          "options": [
            { "id": "a", "text": "Przerost lewej komory" },
            { "id": "b", "text": "Blok lewej odnogi pęczka Hisa" },
            { "id": "c", "text": "Poziome położenie serca (otyłość)" },
            { "id": "d", "text": "Przerost prawej komory" },
            { "id": "e", "text": "Ciąża" }
          ],
          "correctOptionId": "d",
          "explanation": "➡️ **Prawa siła.** Przerost prawej komory ciągnie oś w prawo.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-392",
          "text": "Komórki czopkonośne zlokalizowane są głównie w",
          "options": [
            { "id": "a", "text": "Obrębie tarczy nerwu wzrokowego" },
            { "id": "b", "text": "Częściach obwodowych siatkówki" },
            { "id": "c", "text": "Obrębie plamki żółtej" },
            { "id": "d", "text": "Ciele rzęskowym" },
            { "id": "e", "text": "Tęczówce" }
          ],
          "correctOptionId": "c",
          "explanation": "🎯 **Centrum.** Czopki (kolor, ostrość) są upakowane w plamce żółtej.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-393",
          "text": "W odprowadzeniu III potencjał jest mierzony między",
          "options": [
            { "id": "a", "text": "Prawym przedramieniem a lewym podudziem" },
            { "id": "b", "text": "Lewym przedramieniem a lewym podudziem" },
            { "id": "c", "text": "Prawym przedramieniem a lewym przedramieniem" },
            { "id": "d", "text": "Prawym przedramieniem a prawym podudziem" },
            { "id": "e", "text": "Lewym przedramieniem a prawym podudziem" }
          ],
          "correctOptionId": "b",
          "explanation": "3️⃣ **Lewa strona.** Lewa ręka (-) i lewa noga (+).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-394",
          "text": "Witamina K jest niezbędna do syntezy białka",
          "options": [
            { "id": "a", "text": "C" },
            { "id": "b", "text": "V" },
            { "id": "c", "text": "VIII" },
            { "id": "d", "text": "XI" },
            { "id": "e", "text": "Fibrynogenu" }
          ],
          "correctOptionId": "a",
          "explanation": "🛑 **Hamulec.** Białko C i S (inhibitory) też są zależne od witaminy K (oprócz czynników II, VII, IX, X).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-395",
          "text": "W próbie krzyżowej aglutynacja w dołku z surowicą biorcy i krwinkami dawcy oznacza",
          "options": [
            { "id": "a", "text": "Zgodność grupową" },
            { "id": "b", "text": "Niezgodność grupową" },
            { "id": "c", "text": "Brak przeciwciał" },
            { "id": "d", "text": "Obecność zimnych aglutynin" },
            { "id": "e", "text": "Błąd techniczny" }
          ],
          "correctOptionId": "b",
          "explanation": "🚫 **Weto.** Jeśli surowica biorcy atakuje (skleja) krwinki dawcy, transfuzja zabije pacjenta. Niezgodność.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-396",
          "text": "Zatoka żylna twardówki to inaczej",
          "options": [
            { "id": "a", "text": "Kanał Schlemma" },
            { "id": "b", "text": "Kanał Cloqueta" },
            { "id": "c", "text": "Kanał Petit" },
            { "id": "d", "text": "Kanał Hannovera" },
            { "id": "e", "text": "Kanał Stillinga" }
          ],
          "correctOptionId": "a",
          "explanation": "🚽 **Odpływ.** Kanał Schlemma odprowadza ciecz wodnistą.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-397",
          "text": "Przeciwciała anty Rh mają charakter",
          "options": [
            { "id": "a", "text": "Naturalny" },
            { "id": "b", "text": "Odpornościowy" },
            { "id": "c", "text": "Kompletny" },
            { "id": "d", "text": "Zimny" },
            { "id": "e", "text": "Alergiczny" }
          ],
          "correctOptionId": "b",
          "explanation": "🛡️ **Nabyte.** Rodzimy się bez nich. Powstają dopiero po kontakcie z krwią (ciąża, transfuzja). Są klasy IgG.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-398",
          "text": "Faza 3 potencjału czynnościowego (szybka repolaryzacja) jest spowodowana głównie",
          "options": [
            { "id": "a", "text": "Napływem sodu" },
            { "id": "b", "text": "Napływem wapnia" },
            { "id": "c", "text": "Wypływem potasu" },
            { "id": "d", "text": "Wypływem chloru" },
            { "id": "e", "text": "Działaniem pompy sodowo potasowej" }
          ],
          "correctOptionId": "c",
          "explanation": "🚪 **Ucieczka.** Kanały wapniowe się zamykają, potasowe są szeroko otwarte. Potas ucieka, potencjał spada.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-399",
          "text": "Pierwszym neuronem drogi wzrokowej są",
          "options": [
            { "id": "a", "text": "Komórki zwojowe" },
            { "id": "b", "text": "Komórki dwubiegunowe" },
            { "id": "c", "text": "Komórki receptorowe (pręciki i czopki)" },
            { "id": "d", "text": "Komórki amakrynowe" },
            { "id": "e", "text": "Komórki poziome" }
          ],
          "correctOptionId": "c",
          "explanation": "1️⃣ **Receptor.** To on łapie światło i jest pierwszym ogniwem.",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
          "id": "physio-valkyria-400",
          "text": "Czas krzepnięcia metodą kroplową wynosi",
          "options": [
            { "id": "a", "text": "2 do 6 minut" },
            { "id": "b", "text": "2 do 4 minut" },
            { "id": "c", "text": "12 do 16 sekund" },
            { "id": "d", "text": "26 do 40 sekund" },
            { "id": "e", "text": "10 do 12 minut" }
          ],
          "correctOptionId": "a",
          "explanation": "⏳ **Dłuższy.** Metoda kroplowa (krzepnięcie całej krwi) trwa 2-6 min. (Czas krwawienia Duke'a to 2-4 min).",
          "topic": "CX:   Zaliczenie ćwiczeń."
        },
        {
            "id": "physio-valkyria-401",
            "text": "Metoda Riva Rocciego pozwala na zmierzenie wyłącznie ciśnienia",
            "options": [
              { "id": "a", "text": "Rozkurczowego" },
              { "id": "b", "text": "Średniego" },
              { "id": "c", "text": "Tętna" },
              { "id": "d", "text": "Skurczowego" },
              { "id": "e", "text": "Żylnego" }
            ],
            "correctOptionId": "d",
            "explanation": "☝️ **Tylko góra.** Palcami czujesz tylko moment powrotu fali tętna (skurczowe). Zniknięcia fali (rozkurczowe) nie da się precyzyjnie wyczuć palpacyjnie.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-402",
            "text": "W próbie Webera lateralizacja dźwięku do ucha chorego świadczy o niedosłuchu",
            "options": [
              { "id": "a", "text": "Odbiorczym" },
              { "id": "b", "text": "Przewodzeniowym" },
              { "id": "c", "text": "Mieszanym" },
              { "id": "d", "text": "Centralnym" },
              { "id": "e", "text": "Fizjologicznym" }
            ],
            "correctOptionId": "b",
            "explanation": "🧱 **Zatkane ucho.** Dźwięk kostny nie ucieka na zewnątrz przez chore ucho środkowe i rezonuje w czaszce głośniej po chorej stronie.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-403",
            "text": "Pojemność życiowa płuc to suma",
            "options": [
              { "id": "a", "text": "TV i IRV" },
              { "id": "b", "text": "ERV i RV" },
              { "id": "c", "text": "TV i IRV i ERV" },
              { "id": "d", "text": "TV i RV" },
              { "id": "e", "text": "IRV i ERV" }
            ],
            "correctOptionId": "c",
            "explanation": "🌬️ **Wszystko co ruchome.** Oddechowa (TV) + Zapas wdechu (IRV) + Zapas wydechu (ERV). Bez zalegającej!",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-404",
            "text": "Zastawkę aorty osłuchuje się w",
            "options": [
              { "id": "a", "text": "II przestrzeni międzyżebrowej lewej" },
              { "id": "b", "text": "II przestrzeni międzyżebrowej prawej" },
              { "id": "c", "text": "IV przestrzeni międzyżebrowej prawej" },
              { "id": "d", "text": "V przestrzeni międzyżebrowej lewej" },
              { "id": "e", "text": "III przestrzeni międzyżebrowej lewej" }
            ],
            "correctOptionId": "b",
            "explanation": "↗️ **Prawa góra.** II międzyżebrze przy mostku po prawej.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-405",
            "text": "Największe zagęszczenie czopków występuje w",
            "options": [
              { "id": "a", "text": "Tarczy nerwu wzrokowego" },
              { "id": "b", "text": "Rąbku zębatym" },
              { "id": "c", "text": "Plamce żółtej" },
              { "id": "d", "text": "Części rzęskowej siatkówki" },
              { "id": "e", "text": "Obwodzie siatkówki" }
            ],
            "correctOptionId": "c",
            "explanation": "🎯 **HD.** Plamka żółta (dołek środkowy) to centrum ostrego widzenia.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-406",
            "text": "Ton pierwszy serca powstaje w wyniku",
            "options": [
              { "id": "a", "text": "Zamknięcia zastawek półksiężycowatych" },
              { "id": "b", "text": "Otwarcia zastawek przedsionkowo komorowych" },
              { "id": "c", "text": "Skurczu przedsionków" },
              { "id": "d", "text": "Zamknięcia zastawek przedsionkowo komorowych" },
              { "id": "e", "text": "Szybkiego napływu krwi do komór" }
            ],
            "correctOptionId": "d",
            "explanation": "🚪 **Trzask drzwi.** Początek skurczu komór zamyka zastawki przedsionkowo-komorowe (mitralną i trójdzielną).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-407",
            "text": "Wynik próby Rinnego ujemny oznacza",
            "options": [
              { "id": "a", "text": "Słuch prawidłowy" },
              { "id": "b", "text": "Przewodnictwo powietrzne lepsze od kostnego" },
              { "id": "c", "text": "Przewodnictwo kostne lepsze od powietrznego" },
              { "id": "d", "text": "Głuchotę całkowitą" },
              { "id": "e", "text": "Niedosłuch odbiorczy" }
            ],
            "correctOptionId": "c",
            "explanation": "💀 **Kość wygrywa.** Pacjent słyszy dłużej stroik przyłożony do czaszki niż przy uchu. To patologia (niedosłuch przewodzeniowy).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-408",
            "text": "Całkowita pojemność płuc składa się z",
            "options": [
              { "id": "a", "text": "VC i RV" },
              { "id": "b", "text": "TV i IRV" },
              { "id": "c", "text": "IC i ERV" },
              { "id": "d", "text": "FRC i TV" },
              { "id": "e", "text": "VC i TV" }
            ],
            "correctOptionId": "a",
            "explanation": "🫁 **Full Tank.** Pojemność życiowa (VC) + to co zawsze zostaje (RV).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-409",
            "text": "Odległość obrazka od oka w doświadczeniu Mariotte'a przy której znika plama wynosi około",
            "options": [
              { "id": "a", "text": "10 cm" },
              { "id": "b", "text": "30 cm" },
              { "id": "c", "text": "50 cm" },
              { "id": "d", "text": "1 metr" },
              { "id": "e", "text": "5 cm" }
            ],
            "correctOptionId": "b",
            "explanation": "📏 **Linijka.** Przy ok. 30 cm obraz pada na tarczę nerwu wzrokowego (brak receptorów).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-410",
            "text": "Wartość ciśnienia tętniczego zależy od",
            "options": [
              { "id": "a", "text": "Pojemności minutowej serca" },
              { "id": "b", "text": "Częstości oddechów" },
              { "id": "c", "text": "Poziomu glukozy" },
              { "id": "d", "text": "Liczby płytek krwi" },
              { "id": "e", "text": "Stężenia hemoglobiny" }
            ],
            "correctOptionId": "a",
            "explanation": "⚙️ **Trzy filary.** BP = Rzut serca (CO) x Opór naczyniowy (TPR). Trzecim jest objętość krwi.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-411",
            "text": "Ton drugi serca jest najlepiej słyszalny nad",
            "options": [
              { "id": "a", "text": "Koniuszkiem serca" },
              { "id": "b", "text": "Podstawą serca" },
              { "id": "c", "text": "Wyrostkiem mieczykowatym" },
              { "id": "d", "text": "Wątrobą" },
              { "id": "e", "text": "Prawym przedsionkiem" }
            ],
            "correctOptionId": "b",
            "explanation": "🏛️ **Podstawa.** Czyli góra klatki (II międzyżebrza), gdzie są zastawki aorty i płucna.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-412",
            "text": "Badanie szczytowego przepływu wydechowego wykonuje się przy użyciu",
            "options": [
              { "id": "a", "text": "Spirometru wodnego" },
              { "id": "b", "text": "Pneumotachometru" },
              { "id": "c", "text": "Pikflometru" },
              { "id": "d", "text": "Manometru" },
              { "id": "e", "text": "Kapnometru" }
            ],
            "correctOptionId": "c",
            "explanation": "🌬️ **Peak Flow Meter.** Proste urządzenie (rurka ze sprężyną) do domowej kontroli astmy.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-413",
            "text": "Naczynia krwionośne siatkówki wchodzą do gałki ocznej przez",
            "options": [
              { "id": "a", "text": "Plamkę żółtą" },
              { "id": "b", "text": "Rąbek rogówki" },
              { "id": "c", "text": "Tarczę nerwu wzrokowego" },
              { "id": "d", "text": "Ciało rzęskowe" },
              { "id": "e", "text": "Twardówkę" }
            ],
            "correctOptionId": "c",
            "explanation": "🔌 **Gniazdko.** Tętnica i żyła środkowa wchodzą razem z nerwem II.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-414",
            "text": "Ton trzeci serca występuje na początku fazy",
            "options": [
              { "id": "a", "text": "Skurczu izowolumetrycznego" },
              { "id": "b", "text": "Skurczu izotonicznego" },
              { "id": "c", "text": "Rozkurczu izowolumetrycznego" },
              { "id": "d", "text": "Rozkurczu izotonicznego" },
              { "id": "e", "text": "Skurczu przedsionków" }
            ],
            "correctOptionId": "d",
            "explanation": "🌊 **Wlewanie.** Szybkie napełnianie komór powoduje wibrację ścian (S3).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-415",
            "text": "Próba Schwabacha polega na porównaniu przewodnictwa",
            "options": [
              { "id": "a", "text": "Powietrznego pacjenta i badającego" },
              { "id": "b", "text": "Kostnego pacjenta i badającego" },
              { "id": "c", "text": "Powietrznego i kostnego u pacjenta" },
              { "id": "d", "text": "Ucha lewego i prawego u pacjenta" },
              { "id": "e", "text": "Szeptu i mowy głośnej" }
            ],
            "correctOptionId": "b",
            "explanation": "👨‍⚕️ **Ja vs Ty.** Lekarz (zakładamy, że zdrowy) sprawdza, czy pacjent słyszy przez kość krócej/dłużej niż on.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-416",
            "text": "Ciśnienie w mankiecie podczas pomiaru obniża się z szybkością",
            "options": [
              { "id": "a", "text": "10 mmHg na sekundę" },
              { "id": "b", "text": "5 mmHg na sekundę" },
              { "id": "c", "text": "2 mmHg na sekundę" },
              { "id": "d", "text": "1 mmHg na sekundę" },
              { "id": "e", "text": "20 mmHg na sekundę" }
            ],
            "correctOptionId": "c",
            "explanation": "🐢 **Powoli.** Żeby nie przegapić pierwszego stuknięcia. 2-3 mmHg/s to złoty standard.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-417",
            "text": "Objętość oddechowa u dorosłego człowieka wynosi około",
            "options": [
              { "id": "a", "text": "150 ml" },
              { "id": "b", "text": "300 ml" },
              { "id": "c", "text": "500 ml" },
              { "id": "d", "text": "1000 ml" },
              { "id": "e", "text": "2000 ml" }
            ],
            "correctOptionId": "c",
            "explanation": "🍺 **Pół litra.** TV (Tidal Volume) to spokojny oddech.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-418",
            "text": "Zastawkę pnia płucnego osłuchuje się w",
            "options": [
              { "id": "a", "text": "II przestrzeni międzyżebrowej prawej" },
              { "id": "b", "text": "III przestrzeni międzyżebrowej lewej" },
              { "id": "c", "text": "V przestrzeni międzyżebrowej lewej" },
              { "id": "d", "text": "II przestrzeni międzyżebrowej lewej" },
              { "id": "e", "text": "IV przestrzeni międzyżebrowej prawej" }
            ],
            "correctOptionId": "d",
            "explanation": "↖️ **Lewa góra.** II międzyżebrze przy mostku po lewej.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-419",
            "text": "Włókna skrzyżowane w skrzyżowaniu wzrokowym tworzą następnie",
            "options": [
              { "id": "a", "text": "Nerw wzrokowy" },
              { "id": "b", "text": "Pasmo wzrokowe" },
              { "id": "c", "text": "Promienistość wzrokową" },
              { "id": "d", "text": "Pętlę Meyera" },
              { "id": "e", "text": "Siatkówkę" }
            ],
            "correctOptionId": "b",
            "explanation": "🛤️ **Tractus.** Za skrzyżowaniem to już nie nerw, a pasmo (Tractus opticus).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-420",
            "text": "Skrócony czas słyszenia stroika przez kość w próbie Schwabacha świadczy o",
            "options": [
              { "id": "a", "text": "Niedosłuchu przewodzeniowym" },
              { "id": "b", "text": "Niedosłuchu odbiorczym" },
              { "id": "c", "text": "Normie" },
              { "id": "d", "text": "Zatkaniu przewodu woskowiną" },
              { "id": "e", "text": "Uszkodzeniu kosteczek" }
            ],
            "correctOptionId": "b",
            "explanation": "📉 **Krótko.** Nerw jest uszkodzony, więc nawet przez kość słyszy krócej niż norma.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-421",
            "text": "W metodzie osłuchowej pomiaru ciśnienia wykorzystuje się zjawisko",
            "options": [
              { "id": "a", "text": "Przepływu laminarnego" },
              { "id": "b", "text": "Tonów serca" },
              { "id": "c", "text": "Tonów Korotkowa" },
              { "id": "d", "text": "Szmeru oddechowego" },
              { "id": "e", "text": "Tętna włośniczkowego" }
            ],
            "correctOptionId": "c",
            "explanation": "🌪️ **Turbulencje.** Ściśnięta tętnica powoduje zawirowania krwi, które słychać jako stukanie (Korotkow).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-422",
            "text": "Zastawkę trójdzielną osłuchuje się w",
            "options": [
              { "id": "a", "text": "V przestrzeni międzyżebrowej lewej" },
              { "id": "b", "text": "II przestrzeni międzyżebrowej prawej" },
              { "id": "c", "text": "II przestrzeni międzyżebrowej lewej" },
              { "id": "d", "text": "IV przestrzeni międzyżebrowej prawej" },
              { "id": "e", "text": "Linii środkowo obojczykowej" }
            ],
            "correctOptionId": "d",
            "explanation": "↘️ **Prawa dół.** IV międzyżebrze przy mostku po prawej.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-423",
            "text": "Ilość powietrza pozostająca w płucach po maksymalnym wydechu to",
            "options": [
              { "id": "a", "text": "TV" },
              { "id": "b", "text": "ERV" },
              { "id": "c", "text": "VC" },
              { "id": "d", "text": "RV" },
              { "id": "e", "text": "FRC" }
            ],
            "correctOptionId": "d",
            "explanation": "🔒 **Żelazna rezerwa.** RV (Residual Volume) nigdy nie opuszcza płuc (chyba że płuco pęknie/zapadnie się).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-424",
            "text": "Tarcza nerwu wzrokowego leży względem plamki żółtej",
            "options": [
              { "id": "a", "text": "Skroniowo" },
              { "id": "b", "text": "Przynosowo" },
              { "id": "c", "text": "Górnie" },
              { "id": "d", "text": "Dolnie" },
              { "id": "e", "text": "Centralnie" }
            ],
            "correctOptionId": "b",
            "explanation": "👃 **Do nosa.** Nerw wychodzi bliżej nosa niż plamka żółta.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-425",
            "text": "W próbie Webera lateralizacja dźwięku do ucha zdrowego świadczy o",
            "options": [
              { "id": "a", "text": "Niedosłuchu przewodzeniowym" },
              { "id": "b", "text": "Niedosłuchu odbiorczym" },
              { "id": "c", "text": "Zatkaniu ucha woskowiną" },
              { "id": "d", "text": "Ototosklerozie" },
              { "id": "e", "text": "Normie" }
            ],
            "correctOptionId": "b",
            "explanation": "🎧 **Ucho głuche.** W odbiorczym (nerwowym) chore ucho 'nie działa', więc dźwięk słychać tylko w zdrowym.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-426",
            "text": "Ciśnienie skurczowe w metodzie osłuchowej odpowiada",
            "options": [
              { "id": "a", "text": "Pojawieniu się pierwszego tonu" },
              { "id": "b", "text": "Zniknięciu tonów" },
              { "id": "c", "text": "Ściszeniu tonów" },
              { "id": "d", "text": "Maksymalnej głośności tonów" },
              { "id": "e", "text": "Całkowitemu zaciśnięciu tętnicy" }
            ],
            "correctOptionId": "a",
            "explanation": "🔊 **Start.** I faza Korotkowa = ciśnienie skurczowe.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-427",
            "text": "Ton czwarty serca jest tonem",
            "options": [
              { "id": "a", "text": "Skurczowym" },
              { "id": "b", "text": "Rozkurczowym wczesnym" },
              { "id": "c", "text": "Przedsionkowym" },
              { "id": "d", "text": "Zastawkowym" },
              { "id": "e", "text": "Fizjologicznym u dorosłych" }
            ],
            "correctOptionId": "c",
            "explanation": "❤️ **Dopychanie.** Skurcz przedsionków dopycha krew do sztywnej komory (patologia u dorosłych).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-428",
            "text": "Obraz w oftalmoskopie jest powiększony",
            "options": [
              { "id": "a", "text": "5 krotnie" },
              { "id": "b", "text": "10 krotnie" },
              { "id": "c", "text": "15 krotnie" },
              { "id": "d", "text": "20 krotnie" },
              { "id": "e", "text": "2 krotnie" }
            ],
            "correctOptionId": "c",
            "explanation": "🔍 **15x.** Standardowe powiększenie oftalmoskopu bezpośredniego.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-429",
            "text": "Pojemność życiowa wdechowa to suma",
            "options": [
              { "id": "a", "text": "TV i ERV" },
              { "id": "b", "text": "TV i IRV" },
              { "id": "c", "text": "RV i ERV" },
              { "id": "d", "text": "VC i RV" },
              { "id": "e", "text": "IRV i ERV" }
            ],
            "correctOptionId": "b",
            "explanation": "😤 **Wdech.** Oddechowa (TV) + Zapas wdechu (IRV).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-430",
            "text": "Przedłużony czas słyszenia stroika przez kość w próbie Schwabacha świadczy o",
            "options": [
              { "id": "a", "text": "Normie" },
              { "id": "b", "text": "Niedosłuchu odbiorczym" },
              { "id": "c", "text": "Niedosłuchu przewodzeniowym" },
              { "id": "d", "text": "Uszkodzeniu ślimaka" },
              { "id": "e", "text": "Uszkodzeniu nerwu VIII" }
            ],
            "correctOptionId": "c",
            "explanation": "📈 **Dłużej.** W przewodzeniowym dźwięk 'nie ucieka' na zewnątrz, więc kość rezonuje dłużej.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-431",
            "text": "Ciśnienie rozkurczowe w metodzie osłuchowej odpowiada",
            "options": [
              { "id": "a", "text": "Całkowitemu zniknięciu tonów" },
              { "id": "b", "text": "Pojawieniu się tonów" },
              { "id": "c", "text": "Wyciszeniu tonów" },
              { "id": "d", "text": "Maksymalnej głośności" },
              { "id": "e", "text": "Zmianie rytmu" }
            ],
            "correctOptionId": "a",
            "explanation": "🔇 **Cisza.** V faza Korotkowa (całkowity zanik dźwięku) = ciśnienie rozkurczowe.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-432",
            "text": "Zastawkę dwudzielną osłuchuje się w",
            "options": [
              { "id": "a", "text": "V przestrzeni międzyżebrowej lewej przyśrodkowo od linii środkowo obojczykowej" },
              { "id": "b", "text": "IV przestrzeni międzyżebrowej prawej" },
              { "id": "c", "text": "II przestrzeni międzyżebrowej prawej" },
              { "id": "d", "text": "II przestrzeni międzyżebrowej lewej" },
              { "id": "e", "text": "Linii przymostkowej lewej" }
            ],
            "correctOptionId": "a",
            "explanation": "↙️ **Koniuszek.** Mitralna (dwudzielna) jest najlepiej słyszalna na koniuszku serca.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-433",
            "text": "Plamka ślepa to obszar",
            "options": [
              { "id": "a", "text": "Plamki żółtej" },
              { "id": "b", "text": "Tarczy nerwu wzrokowego" },
              { "id": "c", "text": "Rąbka zębatego" },
              { "id": "d", "text": "Dołka środkowego" },
              { "id": "e", "text": "Tęczówki" }
            ],
            "correctOptionId": "b",
            "explanation": "🔌 **Kabel.** W miejscu wyjścia nerwu (tarcza) nie ma miejsca na receptory.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-434",
            "text": "Wynik próby Rinnego dodatni oznacza że",
            "options": [
              { "id": "a", "text": "Przewodnictwo kostne jest lepsze od powietrznego" },
              { "id": "b", "text": "Przewodnictwo powietrzne jest lepsze od kostnego" },
              { "id": "c", "text": "Występuje niedosłuch przewodzeniowy" },
              { "id": "d", "text": "Czas słyszenia jest równy" },
              { "id": "e", "text": "Pacjent nie słyszy stroika wcale" }
            ],
            "correctOptionId": "b",
            "explanation": "✅ **Norma.** Rinne (+) to stan prawidłowy. Powietrze przewodzi lepiej niż kość.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-435",
            "text": "Całkowita pojemność płuc (TLC) to ilość powietrza w płucach po",
            "options": [
              { "id": "a", "text": "Spokojnym wdechu" },
              { "id": "b", "text": "Maksymalnym wydechu" },
              { "id": "c", "text": "Maksymalnym wdechu" },
              { "id": "d", "text": "Spokojnym wydechu" },
              { "id": "e", "text": "Spirometrii" }
            ],
            "correctOptionId": "c",
            "explanation": "🎈 **Max.** Płuca wypełnione 'pod korek'.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-436",
            "text": "Wartość ciśnienia w mankiecie należy podnieść o",
            "options": [
              { "id": "a", "text": "30 mmHg powyżej zniknięcia tętna" },
              { "id": "b", "text": "10 mmHg powyżej zniknięcia tętna" },
              { "id": "c", "text": "100 mmHg powyżej zniknięcia tętna" },
              { "id": "d", "text": "Do wartości 200 mmHg" },
              { "id": "e", "text": "Do wartości 150 mmHg" }
            ],
            "correctOptionId": "a",
            "explanation": "🔒 **Zapas.** Żeby na pewno zamknąć tętnicę, pompujemy 30 mmHg ponad moment zaniku tętna.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-437",
            "text": "Próba Rinnego porównuje czas słyszenia stroika",
            "options": [
              { "id": "a", "text": "Przez kość u pacjenta i badacza" },
              { "id": "b", "text": "Przy uchu lewym i prawym" },
              { "id": "c", "text": "Przez kość i przez powietrze u tego samego pacjenta" },
              { "id": "d", "text": "W ciszy i w hałasie" },
              { "id": "e", "text": "Wysokich i niskich tonów" }
            ],
            "correctOptionId": "c",
            "explanation": "🦴 vs 🌬️ **Kość vs Powietrze.** To istota próby Rinnego.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-438",
            "text": "Dołek środkowy siatkówki zawiera",
            "options": [
              { "id": "a", "text": "Tylko pręciki" },
              { "id": "b", "text": "Pręciki i czopki" },
              { "id": "c", "text": "Tylko czopki" },
              { "id": "d", "text": "Brak receptorów" },
              { "id": "e", "text": "Komórki zwojowe" }
            ],
            "correctOptionId": "c",
            "explanation": "🍦 **Same rożki.** W samym centrum są tylko czopki (widzenie barwne, ostre).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-439",
            "text": "Ton drugi serca powstaje w wyniku",
            "options": [
              { "id": "a", "text": "Zamknięcia zastawek przedsionkowo komorowych" },
              { "id": "b", "text": "Skurczu przedsionków" },
              { "id": "c", "text": "Drgania strun ścięgnistych" },
              { "id": "d", "text": "Zamknięcia zastawek półksiężycowatych" },
              { "id": "e", "text": "Napływu krwi do komór" }
            ],
            "correctOptionId": "d",
            "explanation": "🛑 **Stop.** Krew cofa się z aorty/płucnej i zatrzaskuje zastawki półksiężycowate.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-440",
            "text": "Czynnościowa pojemność zalegająca (FRC) to ilość powietrza w płucach po",
            "options": [
              { "id": "a", "text": "Maksymalnym wydechu" },
              { "id": "b", "text": "Spokojnym wdechu" },
              { "id": "c", "text": "Maksymalnym wdechu" },
              { "id": "d", "text": "Spirometrii natężonej" },
              { "id": "e", "text": "Spokojnym wydechu" }
            ],
            "correctOptionId": "e",
            "explanation": "🧘 **Luz.** Stan równowagi po normalnym wydechu (kiedy nic nie robisz).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-441",
            "text": "Wadą metody palpacyjnej pomiaru ciśnienia jest",
            "options": [
              { "id": "a", "text": "Konieczność użycia stetoskopu" },
              { "id": "b", "text": "Niemożność zmierzenia ciśnienia rozkurczowego" },
              { "id": "c", "text": "Bolesność" },
              { "id": "d", "text": "Zawyżanie ciśnienia skurczowego" },
              { "id": "e", "text": "Konieczność nakłucia tętnicy" }
            ],
            "correctOptionId": "b",
            "explanation": "❓ **Brak dołu.** Nie wiesz, kiedy tętno \"znika\" (bo nie znika), więc nie zmierzysz rozkurczowego.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-442",
            "text": "W próbie Webera brak lateralizacji świadczy o",
            "options": [
              { "id": "a", "text": "Głuchocie obustronnej" },
              { "id": "b", "text": "Słuchu jednakowym w obu uszach" },
              { "id": "c", "text": "Niedosłuchu przewodzeniowym" },
              { "id": "d", "text": "Niedosłuchu odbiorczym" },
              { "id": "e", "text": "Błędzie badania" }
            ],
            "correctOptionId": "b",
            "explanation": "⚖️ **Równo.** Dźwięk słychać na środku głowy = uszy działają tak samo.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-443",
            "text": "Oftalmoskop służy do badania",
            "options": [
              { "id": "a", "text": "Ostrości wzroku" },
              { "id": "b", "text": "Pola widzenia" },
              { "id": "c", "text": "Dna oka" },
              { "id": "d", "text": "Ciśnienia wewnątrzgałkowego" },
              { "id": "e", "text": "Krzywizny rogówki" }
            ],
            "correctOptionId": "c",
            "explanation": "👁️ **Dno.** Oftalmoskop (wziernik oczny) oświetla dno oka (siatkówkę).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-444",
            "text": "Przerwa między tonem I a II odpowiada",
            "options": [
              { "id": "a", "text": "Rozkurczowi komór" },
              { "id": "b", "text": "Skurczowi komór" },
              { "id": "c", "text": "Pauzie" },
              { "id": "d", "text": "Skurczowi przedsionków" },
              { "id": "e", "text": "Wypełnianiu komór" }
            ],
            "correctOptionId": "b",
            "explanation": "🔨 **Praca.** Krótka przerwa między LUB a DUP to czas skurczu (wyrzutu).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-445",
            "text": "Pojemność życiową płuc (VC) oblicza się jako sumę",
            "options": [
              { "id": "a", "text": "IC i FRC" },
              { "id": "b", "text": "TV i IRV i ERV" },
              { "id": "c", "text": "TLC minus TV" },
              { "id": "d", "text": "RV i ERV" },
              { "id": "e", "text": "VT i RV" }
            ],
            "correctOptionId": "b",
            "explanation": "📊 **Suma ruchomych.** TV+IRV+ERV = VC.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-446",
            "text": "Badanie ostrości słuchu mową wykonuje się z odległości",
            "options": [
              { "id": "a", "text": "10 metrów" },
              { "id": "b", "text": "6 metrów" },
              { "id": "c", "text": "1 metra" },
              { "id": "d", "text": "3 metrów" },
              { "id": "e", "text": "20 metrów" }
            ],
            "correctOptionId": "b",
            "explanation": "🗣️ **6m.** Standardowa odległość do badania szeptem/mową.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-447",
            "text": "Wartość ciśnienia tętniczego u dzieci jest",
            "options": [
              { "id": "a", "text": "Wyższa niż u dorosłych" },
              { "id": "b", "text": "Niższa niż u dorosłych" },
              { "id": "c", "text": "Taka sama jak u dorosłych" },
              { "id": "d", "text": "Zależna tylko od wagi" },
              { "id": "e", "text": "Niemierzalna" }
            ],
            "correctOptionId": "b",
            "explanation": "👶 **Małe rury.** Mniejsze ciśnienie u dzieci (np. 90/60). Rośnie z wiekiem.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-448",
            "text": "Objętość zapasowa wdechowa (IRV) to powietrze",
            "options": [
              { "id": "a", "text": "Wdychane podczas spokojnego wdechu" },
              { "id": "b", "text": "Które można dodatkowo wciągnąć po spokojnym wdechu" },
              { "id": "c", "text": "Które można wydmuchać po spokojnym wydechu" },
              { "id": "d", "text": "Które zostaje w płucach po maksymalnym wydechu" },
              { "id": "e", "text": "Które wchodzi do płuc przy maksymalnym wdechu od poziomu zera" }
            ],
            "correctOptionId": "b",
            "explanation": "➕ **Extra wdech.** To co dobierasz, jak ktoś powie 'głęboki wdech'.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-449",
            "text": "Naczynia tętnicze siatkówki mają barwę",
            "options": [
              { "id": "a", "text": "Ciemnowiśniową" },
              { "id": "b", "text": "Żywoczerwoną" },
              { "id": "c", "text": "Niebieską" },
              { "id": "d", "text": "Białą" },
              { "id": "e", "text": "Czarną" }
            ],
            "correctOptionId": "b",
            "explanation": "🔴 **Świeża krew.** Tętnice są jasnoczerwone i węższe od żył.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-450",
            "text": "W spoczynku ton pierwszy jest",
            "options": [
              { "id": "a", "text": "Wyższy i krótszy od drugiego" },
              { "id": "b", "text": "Niższy i dłuższy od drugiego" },
              { "id": "c", "text": "Cichszy od drugiego nad koniuszkiem" },
              { "id": "d", "text": "Rozdwojony" },
              { "id": "e", "text": "Niesłyszalny" }
            ],
            "correctOptionId": "b",
            "explanation": "🥁 **LUB.** Pierwszy ton jest niski i długi (zamknięcie zastawek AV + skurcz mięśnia).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-451",
            "text": "Wskazaniem manometru w chwili usłyszenia pierwszego tonu jest",
            "options": [
              { "id": "a", "text": "Ciśnienie średnie" },
              { "id": "b", "text": "Ciśnienie tętna" },
              { "id": "c", "text": "Ciśnienie skurczowe" },
              { "id": "d", "text": "Ciśnienie rozkurczowe" },
              { "id": "e", "text": "Ciśnienie żylne" }
            ],
            "correctOptionId": "c",
            "explanation": "☝️ **Góra.** Pierwsze puknięcie = ciśnienie skurczowe.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-452",
            "text": "Próba Schwabacha ocenia",
            "options": [
              { "id": "a", "text": "Czas przewodnictwa kostnego" },
              { "id": "b", "text": "Czas przewodnictwa powietrznego" },
              { "id": "c", "text": "Głośność słyszenia" },
              { "id": "d", "text": "Lateralizację" },
              { "id": "e", "text": "Próg słyszenia" }
            ],
            "correctOptionId": "a",
            "explanation": "⏱️ **Czas.** Porównujemy czas słyszenia kostnego pacjenta i lekarza.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-453",
            "text": "Miernik przepływu szczytowego (pikflometr) mierzy",
            "options": [
              { "id": "a", "text": "VC" },
              { "id": "b", "text": "FEV1" },
              { "id": "c", "text": "PEF" },
              { "id": "d", "text": "TLC" },
              { "id": "e", "text": "TV" }
            ],
            "correctOptionId": "c",
            "explanation": "🌬️ **Peak Flow.** Szybkość przepływu w szczycie wydechu.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-454",
            "text": "Obrazek Mariotte'a służy do wykrywania",
            "options": [
              { "id": "a", "text": "Plamki żółtej" },
              { "id": "b", "text": "Ostrości wzroku" },
              { "id": "c", "text": "Widzenia barwnego" },
              { "id": "d", "text": "Plamki ślepej" },
              { "id": "e", "text": "Astygmatyzmu" }
            ],
            "correctOptionId": "d",
            "explanation": "👻 **Znikający punkt.** Fizjologiczny mroczek (wyjście nerwu).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-455",
            "text": "Ton trzeci jest fizjologicznie słyszalny u",
            "options": [
              { "id": "a", "text": "Osób starszych" },
              { "id": "b", "text": "Osób otyłych" },
              { "id": "c", "text": "Osób z nadciśnieniem" },
              { "id": "d", "text": "Dzieci i młodych dorosłych" },
              { "id": "e", "text": "Palaczy" }
            ],
            "correctOptionId": "d",
            "explanation": "👶 **Młode serce.** Elastyczne komory u młodych wibrują przy szybkim napełnianiu (S3). U starych to patologia (niewydolność).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-456",
            "text": "Obniżanie ciśnienia w mankiecie powinno odbywać się z szybkością",
            "options": [
              { "id": "a", "text": "2 mmHg na sekundę" },
              { "id": "b", "text": "5 mmHg na sekundę" },
              { "id": "c", "text": "10 mmHg na sekundę" },
              { "id": "d", "text": "1 mmHg na minutę" },
              { "id": "e", "text": "Dowolną" }
            ],
            "correctOptionId": "a",
            "explanation": "⏳ **Precyzja.** 2 mmHg/s to optymalne tempo.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-457",
            "text": "W próbie Rinnego stroik przykłada się najpierw do",
            "options": [
              { "id": "a", "text": "Małżowiny usznej" },
              { "id": "b", "text": "Zębów" },
              { "id": "c", "text": "Szczytu głowy" },
              { "id": "d", "text": "Wyrostka sutkowatego" },
              { "id": "e", "text": "Otworu słuchowego" }
            ],
            "correctOptionId": "d",
            "explanation": "🦴 **Kość.** Najpierw kość (wyrostek sutkowaty), potem powietrze (przy uchu).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-458",
            "text": "Objętość zapasowa wydechowa (ERV) to powietrze",
            "options": [
              { "id": "a", "text": "Wydychane przy spokojnym wydechu" },
              { "id": "b", "text": "Które można dodatkowo wydmuchnąć po spokojnym wydechu" },
              { "id": "c", "text": "Które zostaje w płucach po maksymalnym wydechu" },
              { "id": "d", "text": "Wdychane po spokojnym wydechu" },
              { "id": "e", "text": "Całkowite w płucach" }
            ],
            "correctOptionId": "b",
            "explanation": "😮‍💨 **Extra wydech.** To co jeszcze wyciśniesz po normalnym wydechu.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-459",
            "text": "Średnica tarczy nerwu wzrokowego wynosi około",
            "options": [
              { "id": "a", "text": "0,5 mm" },
              { "id": "b", "text": "1,5 mm" },
              { "id": "c", "text": "3,0 mm" },
              { "id": "d", "text": "5,0 mm" },
              { "id": "e", "text": "0,1 mm" }
            ],
            "correctOptionId": "b",
            "explanation": "📏 **Mała.** Ok. 1,5 milimetra.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-461",
            "text": "Zjawisko oscylacji tętna wykorzystywane jest w",
            "options": [
              { "id": "a", "text": "Ciśnieniomierzach automatycznych" },
              { "id": "b", "text": "Metodzie Riva Rocciego" },
              { "id": "c", "text": "Metodzie Korotkowa" },
              { "id": "d", "text": "Badaniu palpacyjnym tętna" },
              { "id": "e", "text": "EKG" }
            ],
            "correctOptionId": "a",
            "explanation": "🤖 **Automat.** Elektroniczne aparaty badają drgania (oscylacje) powietrza w mankiecie, a nie dźwięk.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-462",
            "text": "W próbie Webera stroik przykłada się do",
            "options": [
              { "id": "a", "text": "Wyrostka sutkowatego" },
              { "id": "b", "text": "Szczytu głowy lub czoła" },
              { "id": "c", "text": "Zębów" },
              { "id": "d", "text": "Obojczyka" },
              { "id": "e", "text": "Brodki" }
            ],
            "correctOptionId": "b",
            "explanation": "🦄 **Jednorożec.** Czoło lub szczyt głowy (linia środkowa).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-463",
            "text": "Objętość zalegająca (RV) wynosi około",
            "options": [
              { "id": "a", "text": "500 ml" },
              { "id": "b", "text": "1200 ml" },
              { "id": "c", "text": "3000 ml" },
              { "id": "d", "text": "4500 ml" },
              { "id": "e", "text": "6000 ml" }
            ],
            "correctOptionId": "b",
            "explanation": "🗑️ **Resztka.** Ok. 1,2 litra.",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-464",
            "text": "Naczynia żylne siatkówki są względem tętnic",
            "options": [
              { "id": "a", "text": "Jaśniejsze i węższe" },
              { "id": "b", "text": "Ciemniejsze i szersze" },
              { "id": "c", "text": "Takie same" },
              { "id": "d", "text": "Niewidoczne" },
              { "id": "e", "text": "Kręte" }
            ],
            "correctOptionId": "b",
            "explanation": "⚫ **Ciemne.** Żyły są grubsze (szersze) i ciemniejsze (krew odtlenowana).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          },
          {
            "id": "physio-valkyria-465",
            "text": "Ton drugi serca jest tonem",
            "options": [
              { "id": "a", "text": "Skurczowym" },
              { "id": "b", "text": "Rozkurczowym" },
              { "id": "c", "text": "Przedsionkowym" },
              { "id": "d", "text": "Komorowym" },
              { "id": "e", "text": "Wywieranym przez krew" }
            ],
            "correctOptionId": "b",
            "explanation": "🔓 **Otwarcie.** II ton oznacza początek rozkurczu (zamknięcie zastawek tętniczych).",
            "topic": "CX:   Zaliczenie ćwiczeń."
          }
];

