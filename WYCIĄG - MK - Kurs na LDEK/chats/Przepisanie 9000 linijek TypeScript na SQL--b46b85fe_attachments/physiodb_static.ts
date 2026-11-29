/**
 * VALKYRIA - Physiology Question Database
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
 * CX:   Zaliczenie ćwiczeń.ub	
 * 
 * STRUCTURE:
 * Each question follows the Question interface from types.ts
 * 
 * EXAMPLE FORMAT:
 * {
 *   id: 'physio-static-001',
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
 *   topic: 'S-1: Pobudliwość. Mięśnie.',
 *   difficulty: QuizDifficulty.MEDIUM
 * }
 */

import { Question, Subject } from '../../types';
import { PHYSIO_VALKYRIA_QUESTIONS } from './physiodb_valkyria';

// =============================================================================
// TOPIC CODE MAPPINGS
// =============================================================================

export const PHYSIO_TOPIC_CODES: Record<string, string> = {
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

// Helper to get full topic name from code
export const getPhysioTopicFromCode = (code: string): string => {
  return `${code}: ${PHYSIO_TOPIC_CODES[code] || 'Nieznany temat'}`;
};

// Topic explanations for hints
export const PHYSIO_TOPIC_EXPLANATIONS: Record<string, string> = {
  'S-1': 'Potencjał spoczynkowy (-70mV), potencjał czynnościowy. Typy mięśni: szkieletowe, gładkie, sercowe. Skurcz: Ca²⁺, troponina, miozyna.',
  'S-2': 'Homeostaza: utrzymanie środowiska wewnętrznego. Krew: erytrocyty, leukocyty, trombocyty. Hemostaza, grupy krwi ABO i Rh.',
  'S-3': 'OUN: mózg, rdzeń kręgowy. Obwodowy UN: somatyczny i autonomiczny (współczulny/przywspółczulny). Neurotransmitery.',
  'S-4': 'Receptory: mechanoreceptory, termoreceptory, nocyceptory, chemoreceptory. Zmysły: wzrok, słuch, węch, smak, równowaga.',
  'S-5': 'Wentylacja płuc, objętości i pojemności płuc. Wymiana gazowa, dyfuzja O₂/CO₂. Regulacja oddychania.',
  'S-6': 'Serce: automatyzm, układ przewodzący, EKG. Hemodynamika: ciśnienie, opór, przepływ. Regulacja krążenia.',
  'S-7': 'Nerka: filtracja kłębuszkowa (GFR), reabsorpcja, sekrecja. Regulacja objętości i osmolarności. ADH, aldosteron.',
  'S-8': 'Motoryka przewodu pokarmowego. Trawienie: enzymy, żółć. Wchłanianie składników odżywczych. Regulacja hormonalna.',
  'S-9': 'Hormony: oś podwzgórze-przysadka-gruczoły. Tarczyca, nadnercza, trzustka, gonady. Cykl miesiączkowy, ciąża.',
  'CX': 'Pytania z materiału zaliczeniowego na ćwiczeniach.',
};

// =============================================================================
// EXAM QUESTIONS (EGZAMINACYJNE)
// =============================================================================

export const PHYSIO_EXAM_QUESTIONS: Question[] = [
    // --- UKŁAD ODDECHOWY (S-5) ---
    {
      id: 'physio-exam-001',
      text: 'Funkcją układu oddechowego nie jest:',
      options: [
        { id: 'a', text: 'udział w procesach fibrynolitycznych' },
        { id: 'b', text: 'udział w procesach termoregulacji' },
        { id: 'c', text: 'aktywacja amin biogennych (bradykininy, serotoniny, adrenaliny)' },
        { id: 'd', text: 'udział w reakcjach obronnych' },
        { id: 'e', text: 'konwersja angiotensyny I w angiotensynę II' }
      ],
      correctOptionId: 'c',
      explanation: 'Płuca pełnią ważną funkcję metaboliczną (poza wymianą gazową). Ich śródbłonek zawiera enzym ACE, który aktywuje Angiotensynę I do II. Natomiast jeśli chodzi o aminy biogenne (serotonina, bradykinina), płuca działają jak filtr - INAKTYWUJĄ je (usuwają ok. 80-90% podczas jednego przejścia), a nie aktywują. Adrenalina przechodzi przez płuca bez zmian.',
      topic: 'S-5: Układ oddechowy.',
    },
    {
      id: 'physio-exam-002',
      text: 'Dyfuzja gazów przez ścianę pęcherzyków:',
      options: [
        { id: 'a', text: 'jest procesem aktywnym dla tlenu a bierny dla CO2' },
        { id: 'b', text: 'jest procesem aktywnym dla CO2 a biernym dla tlenu' },
        { id: 'c', text: 'jest procesem aktywnym zarówno dla tlenu jak i CO2' },
        { id: 'd', text: 'odbywa się zgodnie z gradientem prężności' },
        { id: 'e', text: 'odbywa się w sposób bierny tylko w niskiej temperaturze' }
      ],
      correctOptionId: 'd',
      explanation: 'Złota zasada fizjologii oddechowej: Wymiana gazowa to ZAWSZE dyfuzja prosta (bierna). Gazy "płyną z prądem" – z miejsca o wyższym ciśnieniu parcjalnym do niższego (zgodnie z gradientem). Organizm nie zużywa na ten transport ani jednej cząsteczki ATP.',
      topic: 'S-5: Układ oddechowy.',
    },
  
    // --- UKŁAD WYDALNICZY (S-7) ---
    {
      id: 'physio-exam-003',
      text: 'Na czynność kanalików nerkowych nie wpływa:',
      options: [
        { id: 'a', text: 'parathormon' },
        { id: 'b', text: 'aldosteron' },
        { id: 'c', text: 'wazopresyna' },
        { id: 'd', text: 'tyroksyna' },
        { id: 'e', text: 'ANP' }
      ],
      correctOptionId: 'd',
      explanation: 'Analizujmy regulatory: PTH (wapń/fosforany w kanaliku proksymalnym/dystalnym), Aldosteron (sód/potas w dystalnym), Wazopresyna (woda w zbiorczym), ANP (sód w zbiorczym). Tyroksyna (T4) wpływa ogólnoustrojowo na metabolizm i przepływ krwi (RBF), ale nie jest uznawana za bezpośredniego, specyficznego regulatora transporterów kanalikowych w tym samym sensie co pozostałe.',
      topic: 'S-7: Układ wydalniczy.',
    },
    {
      id: 'physio-exam-004',
      text: 'Do czynników pobudzających wydzielanie reniny przez nerki należy:',
      options: [
        { id: 'a', text: 'zmniejszenie się ciśnienia w zbiorniku tętniczym dużym, zwiększenie przepływu nerkowego krwi' },
        { id: 'b', text: 'zwiększenie przepływu nerkowego krwi' },
        { id: 'c', text: 'zwiększenie stężenia NaCl w moczu pierwotnym' },
        { id: 'd', text: 'miejscowe obniżenie stężenia prostaglandyn, zwiększenie stężenia NaCl w moczu pierwotnym' },
        { id: 'e', text: 'obniżenie się ciśnienia w zbiorniku tętniczym dużym, zmniejszenie przepływu nerkowego krwi, zmniejszenie stężenia NaCl w moczu pierwotnym, miejscowy wzrost stężenia prostaglandyn' }
      ],
      correctOptionId: 'e',
      explanation: 'Renina to hormon "biedy hemodynamicznej". Nerka wydziela ją, gdy: 1) Ciśnienie spada (baroreceptory w tętniczce doprowadzającej), 2) Przepływ jest mały (mało NaCl dociera do plamki gęstej), 3) Działa układ współczulny, 4) Działają PROSTAGLANDYNY (PGE2, PGI2) - one stymulują renine (dlatego NLPZ mogą uszkadzać nerki, bo blokują ten mechanizm obronny).',
      topic: 'S-7: Układ wydalniczy.',
    },
    {
      id: 'physio-exam-005',
      text: 'W odcinku zstępującym pętli nefronu następuje:',
      options: [
        { id: 'a', text: 'przenikanie wody do płynu okołokanalikowego i zagęszczanie moczu' },
        { id: 'b', text: 'wnikanie wody do kanalików i zagęszczanie moczu' },
        { id: 'c', text: 'ramię to jest nieprzepuszczalne dla wody' },
        { id: 'd', text: 'w zależności od ciśnienia osmotycznego moczu następuje wchłanianie lub wydzielanie wody' },
        { id: 'e', text: 'wnikanie wody do kanalików i rozcieńczanie moczu' }
      ],
      correctOptionId: 'a',
      explanation: 'Ramię zstępujące pętli Henlego jest przepuszczalne dla WODY, a nieprzepuszczalne dla jonów. Ponieważ rdzeń nerki jest bardzo słony (hipertoniczny), woda "ucieka" z kanalika do rdzenia. W efekcie mocz, który zostaje w środku, ulega zagęszczeniu.',
      topic: 'S-7: Układ wydalniczy.',
    },
    {
      id: 'physio-exam-006',
      text: 'Autoregulacji nie podlega:',
      options: [
        { id: 'a', text: 'ciśnienie w kapilarach kłębuszka' },
        { id: 'b', text: 'ilość przepływającej krwi przez nerki' },
        { id: 'c', text: 'filtracja kłębuszkowa' },
        { id: 'd', text: 'ilość produkowanego moczu' },
        { id: 'e', text: 'brak prawidłowej odpowiedzi' }
      ],
      correctOptionId: 'd',
      explanation: 'Nerka jest genialna - potrafi utrzymać stały przepływ krwi (RBF) i filtrację (GFR) mimo wahań ciśnienia systemowego od 80 do 180 mmHg (dzięki autoregulacji miogennej i sprzężeniu kanalikowo-kłębuszkowemu). Natomiast DIUREZA (ilość moczu ostatecznego) nie jest stała - zmienia się drastycznie w zależności od hormonów (ADH) i nawodnienia. To właśnie zmiennością diurezy regulujemy objętość płynów w organizmie.',
      topic: 'S-7: Układ wydalniczy.',
    },
  
    // --- UKŁAD WEWNĄTRZWYDZIELNICZY I ROZRODCZY (S-9) ---
    {
      id: 'physio-exam-007',
      text: 'Maksymalna grubość błony śluzowej macicy i zwiększenie wrażliwości mięśniówki macicy na oksytocynę są charakterystyczne dla fazy:',
      options: [
        { id: 'a', text: 'krwawienia miesiączkowego' },
        { id: 'b', text: 'folikularnej' },
        { id: 'c', text: 'owulacyjnej' },
        { id: 'd', text: 'lutealnej' },
        { id: 'e', text: 'proliferacyjnej' }
      ],
      correctOptionId: 'd',
      explanation: 'W fazie lutealnej (sekrecyjnej) endometrium jest najgrubsze ("pulchne"), przygotowane na implantację zarodka (dzięki progesteronowi). Pod koniec tej fazy (gdy nie ma ciąży), ciałko żółte zanika, poziom progesteronu spada, a rośnie poziom prostaglandyn i wrażliwość na oksytocynę, co inicjuje skurcze i złuszczanie (miesiączkę).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
  
    // --- UKŁAD WYDALNICZY (S-7) / KRĄŻENIA (S-6) ---
    {
      id: 'physio-exam-008',
      text: 'Skurcz naczyń nerkowych i zmniejszenie przepływu krwi i filtracji nerkowej nie powoduje:',
      options: [
        { id: 'a', text: 'adrenalina' },
        { id: 'b', text: 'noradrenalina' },
        { id: 'c', text: 'angiotensyna II' },
        { id: 'd', text: 'adenozyna' },
        { id: 'e', text: 'prostacyklina (PGI-2)' }
      ],
      correctOptionId: 'e',
      explanation: 'Adrenalina, Noradrenalina i Angiotensyna II to silne wazokonstryktory (obkurczacze) w nerce (w sytuacjach stresu odcinają nerkę, by ratować mózg/serce). Adenozyna (przez sprzężenie TGF) też obkurcza tętniczkę doprowadzającą. Natomiast PROSTAGLANDYNY (PGI2, PGE2) to "anioły stróże" nerki - ROZSZERZAJĄ naczynia, chroniąc nerkę przed niedokrwieniem, gdy działają te silne czynniki obkurczające.',
      topic: 'S-7: Układ wydalniczy.',
    },
  
    // --- UKŁAD WEWNĄTRZWYDZIELNICZY I ROZRODCZY (S-9) ---
    {
      id: 'physio-exam-009',
      text: 'Wskaż zdanie błędne dotyczące owulacji:',
      options: [
        { id: 'a', text: 'głównym czynnikiem w mechanizmie owulacji jest nagły wzrost stężenia LH we krwi' },
        { id: 'b', text: 'estradiol, progesteron oraz prostaglandyny aktywują enzymy proteolityczne otoczki odpowiedzialne za pękanie pęcherzyka' },
        { id: 'c', text: 'bez LH, nawet przy nadmiarze FSH pęcherzyk nie dojrzewa i nie dochodzi do owulacji' },
        { id: 'd', text: 'wydzielanie LH osiąga szczyt 48h przed owulacją' },
        { id: 'e', text: 'wszystkie zdania są prawidłowe' }
      ],
      correctOptionId: 'd',
      explanation: 'Chronologia cyklu: Pik LH (LH surge) następuje na około 9-24 godziny (średnio 10-12h) przed owulacją. To jest sygnał "spustowy". 48 godzin to zdecydowanie za wcześnie - pik LH jest zjawiskiem nagłym i krótko wyprzedzającym pęknięcie pęcherzyka.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
    {
      id: 'physio-exam-010',
      text: 'Wskaż zdanie błędne dotyczące wpływu progesteronu:',
      options: [
        { id: 'a', text: 'powoduje wzrost sutków u kobiet i przebarwienie brodawek' },
        { id: 'b', text: 'zmniejsza wrażliwość macicy na oksytocynę' },
        { id: 'c', text: 'wpływa na rozwój pęcherzyków i zrazików gruczołów mlecznych' },
        { id: 'd', text: 'wykazuje działanie termogeniczne' },
        { id: 'e', text: 'brak prawidłowej odpowiedzi' }
      ],
      correctOptionId: 'a',
      explanation: 'Progesteron odpowiada za rozwój tkanki gruczołowej piersi (zrazików - C), podniesienie temperatury ciała po owulacji (D) i wyciszenie macicy (blokada skurczów - B). Natomiast za pigmentację (ciemnienie) brodawek i otoczek odpowiadają głównie estrogeny i melanotropina (MSH), a nie progesteron.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
  
    // --- UKŁAD POKARMOWY (S-8) ---
    {
      id: 'physio-exam-011',
      text: 'Stymulatorem wydzielania sekretyny jest:',
      options: [
        { id: 'a', text: 'działanie kwaśnej papki pokarmowej na błonę śluzową żołądka' },
        { id: 'b', text: 'działanie zasadowej papki pokarmowej na błonę śluzową żołądka' },
        { id: 'c', text: 'działanie kwaśnej papki pokarmowej na błonę śluzową dwunastnicy' },
        { id: 'd', text: 'działanie zasadowej papki pokarmowej na błonę śluzową dwunastnicy' },
        { id: 'e', text: 'działanie zasadowej papki pokarmowej na błonę śluzową okrężnicy' }
      ],
      correctOptionId: 'c',
      explanation: 'Sekretyna to "strażak" pH. Jest wydzielana przez komórki S w dwunastnicy, gdy wyczują one KWAS (niskie pH < 4.5) napływający z żołądka. Jej zadaniem jest pobudzenie trzustki do produkcji soku bogatego w wodorowęglany, aby ten kwas zneutralizować.',
      topic: 'S-8: Układ pokarmowy.',
    },
  
    // --- UKŁAD WYDALNICZY (S-7) ---
    {
      id: 'physio-exam-012',
      text: 'Aldosteron powoduje:',
      options: [
        { id: 'a', text: 'zwiększenie wchłaniania jonów sodowych i wydalania potasowych' },
        { id: 'b', text: 'zwiększenie wchłaniania jonów sodowych i potasowych' },
        { id: 'c', text: 'zwiększenie wchłaniania jonów potasowych i glukozy i wydalania jonów sodu' },
        { id: 'd', text: 'zmniejszenie wchłaniania jonów sodowych i potasowych' },
        { id: 'e', text: 'zmniejszenia wchłaniania jonów sodowych i potasowych a przyspieszenie wchłaniania glukozy' }
      ],
      correctOptionId: 'a',
      explanation: 'Klasyka działania aldosteronu w kanaliku dystalnym i zbiorczym: aktywuje pompę Na+/K+, co powoduje odzysk SODU (Na+) do krwi (a za nim idzie woda) w zamian za wyrzucanie POTASU (K+) do moczu.',
      topic: 'S-7: Układ wydalniczy.',
    },
  
    // --- UKŁAD WEWNĄTRZWYDZIELNICZY (S-9) ---
    {
      id: 'physio-exam-013',
      text: 'Do hormonów będących pochodnymi tyrozyny zaliczamy:',
      options: [
        { id: 'a', text: 'dopaminę' },
        { id: 'b', text: 'progesteron' },
        { id: 'c', text: 'witaminę D3' },
        { id: 'd', text: 'oksytocynę' },
        { id: 'e', text: 'wazopresynę' }
      ],
      correctOptionId: 'a',
      explanation: 'Aminokwas Tyrozyna jest prekursorem dla dwóch grup hormonów: 1. Katecholamin (Dopamina, Noradrenalina, Adrenalina) i 2. Hormonów tarczycy (T3, T4). Progesteron i Vit D3 to steroidy (z cholesterolu), a Oksytocyna/Wazopresyna to peptydy.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
    {
      id: 'physio-exam-014',
      text: 'Działanie insuliny nie powoduje:',
      options: [
        { id: 'a', text: 'hamowanie glikolizy w wątrobie' },
        { id: 'b', text: 'zwiększenie aktywnego transportu aminokwasów do komórek mięśni prążkowanych' },
        { id: 'c', text: 'zwiększenie aktywnego transportu glukozy do komórek mięśnia sercowego' },
        { id: 'd', text: 'zwiększanie syntezy glikogenu w wątrobie' },
        { id: 'e', text: 'magazynowanie wolnych kwasów tłuszczowych w tkance tłuszczowej' }
      ],
      correctOptionId: 'a',
      explanation: 'Insulina to hormon "obfitości". Chce zużyć glukozę, więc STYMULUJE glikolizę (spalanie glukozy), a nie ją hamuje. Hamuje proces odwrotny, czyli glukoneogenezę. (Uwaga: Opcja E też jest technicznie efektem, któremu insulina zapobiega - hamuje lipolizę, ale w kontekście metabolizmu węglowodanów A jest kluczowym błędem logicznym).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
    {
      id: 'physio-exam-015',
      text: 'Czynniki pobudzające wydzielanie aldosteronu to wszystkie wymienione z wyjątkiem:',
      options: [
        { id: 'a', text: 'zwiększenie stężenia sodu (Na+) we krwi, obniżenie stężenia potasu (K+) we krwi' },
        { id: 'b', text: 'spadku objętości płynu zewnątrzkomórkowego (ECF)' },
        { id: 'c', text: 'spadku objętości krwi' },
        { id: 'd', text: 'wzrostu stężenia angiotensyny II' },
        { id: 'e', text: 'wzrostu stężenia angiotensyny III' }
      ],
      correctOptionId: 'a',
      explanation: 'To działa dokładnie odwrotnie! Aldosteron jest wydzielany, gdy sodu jest MAŁO (hiponatremia) lub potasu DUŻO (hiperkaliemia). Wysoki sód i niski potas hamują jego wydzielanie.',
      topic: 'S-7: Układ wydalniczy.',
    },
    {
      id: 'physio-exam-016',
      text: 'Hormon ten obniża stężenie Ca 2+ oraz PO4 2- we krwi:',
      options: [
        { id: 'a', text: 'tyreoglobulina' },
        { id: 'b', text: 'tyrozyna' },
        { id: 'c', text: 'kalcytonina' },
        { id: 'd', text: 'parathormon' },
        { id: 'e', text: 'wazopresyna' }
      ],
      correctOptionId: 'c',
      explanation: 'Kalcytonina (produkowana przez komórki C tarczycy) działa "kościotwórczo" - pakuje wapń do kości, więc obniża jego poziom we krwi. Jednocześnie zwiększa wydalanie fosforanów z moczem. (PTH podnosi wapń, ale obniża fosforany).',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
    {
      id: 'physio-exam-017',
      text: 'Wskaż zdanie błędne dotyczące działania progesteronu:',
      options: [
        { id: 'a', text: 'zmniejsza wrażliwość macicy na oksytocynę' },
        { id: 'b', text: 'wpływa na rozwój pęcherzyków i zrazików gruczołów mlecznych' },
        { id: 'c', text: 'wykazuje działanie termogeniczne' },
        { id: 'd', text: 'znosi samoistną czynność skurczową ciężarnej macicy' },
        { id: 'e', text: 'zwiększa kurczliwość mięśniówki macicy' }
      ],
      correctOptionId: 'e',
      explanation: 'Nazwa Progesteron pochodzi od "Pro-Gestation" (dla ciąży). Jego głównym zadaniem jest utrzymanie ciąży poprzez WYCISZENIE macicy (blokowanie skurczów). Zwiększanie kurczliwości doprowadziłoby do poronienia. Kurczliwość zwiększają estrogeny i oksytocyna.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
    {
      id: 'physio-exam-018',
      text: 'Hormony steroidowe działają poprzez:',
      options: [
        { id: 'a', text: 'specyficzne receptory znajdujące się w tkankach docelowych' },
        { id: 'b', text: 'receptory białkowe na błonach wszystkich komórek tkanki docelowej' },
        { id: 'c', text: 'receptory jądrowe znajdujące się we wnętrzu komórki, które regulują transkrypcję wybranych genów' },
        { id: 'd', text: 'aktywacja enzymów rozkładających cholesterol w wątrobie' },
        { id: 'e', text: 'aktywacja receptorów białkowych w mitochondriach i stymulacji metabolizmu komórki' }
      ],
      correctOptionId: 'c',
      explanation: 'Hormony steroidowe są lipofilne (tłuszczowe), więc bez problemu przenikają przez błonę komórkową. Nie bawią się w receptory na powierzchni - wchodzą do środka, łączą się z receptorem w cytoplazmie lub jądrze i działają bezpośrednio na DNA, zmieniając transkrypcję genów.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
  
    // --- UKŁAD ODDECHOWY (S-5) ---
    {
      id: 'physio-exam-019',
      text: 'Wdech jest fazą oddychania:',
      options: [
        { id: 'a', text: 'bierną' },
        { id: 'b', text: 'czynną' },
        { id: 'c', text: 'początkowo bierną, następnie czynną' },
        { id: 'd', text: 'początkowo czynną, następnie bierną' },
        { id: 'e', text: 'nie jest fazą oddychania' }
      ],
      correctOptionId: 'b',
      explanation: 'Spokojny wdech wymaga pracy mięśni (przepona + międzyżebrowe zewnętrzne), które muszą pokonać opór sprężysty płuc i klatki piersiowej. Zużywa to energię (ATP), więc jest to proces CZYNNY. Wydech spokojny jest bierny (siły sprężystości same wyrzucają powietrze).',
      topic: 'S-5: Układ oddechowy.',
    },
    {
      id: 'physio-exam-020',
      text: 'Receptory obszaru płucnego SAR to:',
      options: [
        { id: 'a', text: 'wolno adaptujące się mechanoreceptory' },
        { id: 'b', text: 'szybko adaptujące się mechanoreceptory' },
        { id: 'c', text: 'wolno adaptujące się chemoreceptory' },
        { id: 'd', text: 'szybko adaptujące się chemoreceptory' },
        { id: 'e', text: 'bardzo szybko adaptujące się chemoreceptory' }
      ],
      correctOptionId: 'a',
      explanation: 'SAR = Slowly Adapting Receptors (Wolno adaptujące się receptory rozciągania). Znajdują się w mięśniówce gładkiej dróg oddechowych. Są kluczowe dla odruchu Heringa-Breuera (hamują wdech, gdy płuca są nadmiernie rozciągnięte). Adaptują się wolno, co znaczy, że wysyłają sygnał tak długo, jak długo płuca są rozdęte.',
      topic: 'S-5: Układ oddechowy.',
    },
  
    // --- HOMEOSTAZA I KREW (S-2) ---
    {
      id: 'physio-exam-021',
      text: 'W którym/których z wymienionych przypadków w stanie kompensacji dojdzie do zmniejszenia objętości przestrzeni wewnątrzkomórkowej w porównaniu do stanu wyjściowego zaburzenia:',
      options: [
        { id: 'a', text: 'przewodnienie izoosmolarne' },
        { id: 'b', text: 'przewodnienie hiperosmolarne' },
        { id: 'c', text: 'przewodnienie hipoosmolarne' },
        { id: 'd', text: 'odwodnienie hipoosmolarne' },
        { id: 'e', text: 'przewodnienie izoosmolarne i odwodnienie hipoosmolarne' }
      ],
      correctOptionId: 'b',
      explanation: 'To czysta fizyka (osmoza). Jeśli w przestrzeni zewnątrzkomórkowej (ECF) mamy HIPEROSMOLARNOŚĆ (dużo soli, mało wody względnie), to woda "ucieka" z komórek, aby wyrównać stężenia. Komórki tracą wodę, więc ich objętość (ICF) maleje (komórki się kurczą).',
      topic: 'S-2: Homeostaza. Krew.',
    },
    {
      id: 'physio-exam-022',
      text: 'Prawidłowe stężenie jonów potasu w osoczu krwi dorosłego człowieka wynosi:',
      options: [
        { id: 'a', text: '2,2-2,7 mmol/l' },
        { id: 'b', text: '3,5-5 mmol/l' },
        { id: 'c', text: '0,5-0,8 mmol/l' },
        { id: 'd', text: '1-1,3 mmol/l' },
        { id: 'e', text: '1,5-2,1 mmol/l' }
      ],
      correctOptionId: 'b',
      explanation: 'To jedna z "liczb życia". Norma potasu to 3.5 - 5.0 (czasem 5.1) mmol/L. Jest bardzo wąska, bo potas decyduje o potencjale spoczynkowym błon. Odchylenia grożą zatrzymaniem akcji serca.',
      topic: 'S-2: Homeostaza. Krew.',
    },
  
    // --- UKŁAD NERWOWY (S-3) / POBUDLIWOŚĆ (S-1) ---
    {
      id: 'physio-exam-023',
      text: 'Największą szybkością przewodzenia potencjałów czynnościowych charakteryzują się aksony:',
      options: [
        { id: 'a', text: 'neuronów przedzwojowych układu współczulnego' },
        { id: 'b', text: 'neuronów pozazwojowych układu przywspółczulnego' },
        { id: 'c', text: 'neuronów przewodzących impulsy z nocyceptorów' },
        { id: 'd', text: 'neuronów przewodzących impulsy z receptorów ciepła w skórze' },
        { id: 'e', text: 'alfa-motoneuronów rogów przednich rdzenia kręgowego' }
      ],
      correctOptionId: 'e',
      explanation: 'Zasada: im grubsze włókno i więcej mieliny, tym szybciej. Alfa-motoneurony (ruchowe) to włókna typu A-alfa - najgrubsze "autostrady" w naszym ciele (prędkość 70-120 m/s). Włókna bólowe (C) i autonomiczne są cienkie i często bezrdzenne (bardzo wolne).',
      topic: 'S-1: Pobudliwość. Mięśnie.',
    },
    {
      id: 'physio-exam-024',
      text: 'W wyniku zmniejszenia wytwarzania tego neurotransmitera w neuronach istoty śródmózgowia dochodzi do powstawania objawów choroby Parkinsona. Neurotransmiterem tym jest:',
      options: [
        { id: 'a', text: 'GABA' },
        { id: 'b', text: 'glicyna' },
        { id: 'c', text: 'dopamina' },
        { id: 'd', text: 'serotonina' },
        { id: 'e', text: 'histamina' }
      ],
      correctOptionId: 'c',
      explanation: 'Parkinson to choroba istoty czarnej (substantia nigra) w śródmózgowiu. Giną tam neurony produkujące DOPAMINĘ. Brak dopaminy w prążkowiu prowadzi do triady objawów: drżenie spoczynkowe, sztywność mięśniowa i akinezja (spowolnienie).',
      topic: 'S-3: Układ nerwowy.',
    },
  
    // --- HOMEOSTAZA I KREW (S-2) ---
    {
      id: 'physio-exam-025',
      text: 'Ile procent całkowitej pojemności buforowej krwi stanowi bufor wodorowęglanowy:',
      options: [
        { id: 'a', text: '1-2%' },
        { id: 'b', text: '4%' },
        { id: 'c', text: '30%' },
        { id: 'd', text: '50%' },
        { id: 'e', text: '70%' }
      ],
      correctOptionId: 'e',
      explanation: '🧪 Bufor wodorowęglanowy (HCO₃⁻/H₂CO₃) = ~70% całkowitej pojemności buforowej krwi! NAJWAŻNIEJSZY bufor - otwarty system połączony z płucami (CO₂) i nerkami (HCO₃⁻). Pozostałe: hemoglobinowy 20%, białczanowy 6%, fosforanowy 4%.',
      topic: 'S-2: Homeostaza. Krew.',
    },
    {
      id: 'physio-exam-026',
      text: 'Prawidłowa wartość pH osocza krwi tętniczej wynosi:',
      options: [
        { id: 'a', text: '6,75-6,85' },
        { id: 'b', text: '7,35-7,45' },
        { id: 'c', text: '7,05-7,15' },
        { id: 'd', text: '6,85-7,00' },
        { id: 'e', text: '7,55-7,85' }
      ],
      correctOptionId: 'b',
      explanation: 'Kolejna "liczba życia". pH krwi musi mieścić się w wąskim przedziale 7.35 - 7.45. Spadek poniżej 7.35 to kwasica, wzrost powyżej 7.45 to zasadowica. Wartości poniżej 6.8 lub powyżej 7.8 są zazwyczaj śmiertelne.',
      topic: 'S-2: Homeostaza. Krew.',
    },
  
    // --- UKŁAD KRĄŻENIA (S-6) ---
    {
      id: 'physio-exam-027',
      text: 'Efekt dromotropowy dodatni w sercu polega na zwiększeniu:',
      options: [
        { id: 'a', text: 'kurczliwości' },
        { id: 'b', text: 'szybkości rozkurczu' },
        { id: 'c', text: 'szybkości przewodzenia impulsów' },
        { id: 'd', text: 'pobudliwości' },
        { id: 'e', text: 'napięcia' }
      ],
      correctOptionId: 'c',
      explanation: 'Słowniczek kardiologa: Chrono- (czas/częstość), Ino- (siła), Dromo- (przewodzenie/bieg), Batmo- (pobudliwość), Luzitro- (rozkurcz). Dromos po grecku to bieg/droga, więc efekt dromotropowy dotyczy szybkości przewodzenia impulsu w układzie bodźcotwórczym.',
      topic: 'S-6: Układ krążenia.',
    },
    {
      id: 'physio-exam-028',
      text: 'Typowym efektem odruchu Bainbridge\'a jest dodatni efekt:',
      options: [
        { id: 'a', text: 'chronotropowy' },
        { id: 'b', text: 'dromotropowy' },
        { id: 'c', text: 'batmotropowy' },
        { id: 'd', text: 'lusitropowy' },
        { id: 'e', text: 'inotropowy' }
      ],
      correctOptionId: 'a',
      explanation: 'Odruch Bainbridge\'a (przedsionkowy) to reakcja na nadmiar krwi. Gdy powrót żylny jest duży, prawe przedsionki się rozciągają. Receptory wysyłają sygnał: "Za dużo towaru, trzeba to przepompować!". Efekt: Przyspieszenie akcji serca (dodatni chronotropowy), żeby opróżnić przedsionki.',
      topic: 'S-6: Układ krążenia.',
    },
    {
      id: 'physio-exam-029',
      text: 'Frakcja wyrzutowa lewej komory serca (EF) to stosunek wielkości objętości wyrzutowej lewej komory serca do:',
      options: [
        { id: 'a', text: 'objętości końcowo-skurczowej' },
        { id: 'b', text: 'objętości końcowo-rozkurczowej' },
        { id: 'c', text: 'pojemności minutowej serca' },
        { id: 'd', text: 'częstości rytmu serca' },
        { id: 'e', text: 'objętości lewej komory na koniec fazy rozkurczu izowolumetrycznego' }
      ],
      correctOptionId: 'b',
      explanation: 'EF (Ejection Fraction) mówi nam, jaki procent krwi, która napłynęła do komory, został z niej wyrzucony. Wzór: EF = SV (to co wyrzuciliśmy) / EDV (to co mieliśmy na końcu rozkurczu - End Diastolic Volume). Norma to >50-55%.',
      topic: 'S-6: Układ krążenia.',
    },
    {
      id: 'physio-exam-030',
      text: 'W której z poniższych struktur serca człowieka występuje najmniejsza szybkość przewodzenia impulsów?',
      options: [
        { id: 'a', text: 'mięśniówka robocza lewego przedsionka' },
        { id: 'b', text: 'węzeł przedsionkowo-komorowy' },
        { id: 'c', text: 'pęczek przedsionkowo-komorowy (Hisa)' },
        { id: 'd', text: 'włókna Purkinjego' },
        { id: 'e', text: 'mięśniówka robocza komór' }
      ],
      correctOptionId: 'b',
      explanation: 'Węzeł AV (przedsionkowo-komorowy) działa jak "opóźniacz" (prędkość 0.05 m/s, najwolniej w sercu). To fizjologiczne opóźnienie jest kluczowe: pozwala przedsionkom się skurczyć i dopompować krew do komór, zanim komory zaczną się kurczyć. Bez tego serce pompowałoby nieefektywnie.',
      topic: 'S-6: Układ krążenia.',
    },
  
    // --- UKŁAD WEWNĄTRZWYDZIELNICZY (S-9) ---
    {
      id: 'physio-exam-031',
      text: 'Dojrzewanie płciowe i pokwitanie u kobiet hamowane jest przez:',
      options: [
        { id: 'a', text: 'żeński ośrodek rozrodczy w podwzgórzu' },
        { id: 'b', text: 'wydzielana przez szyszynkę melatonina' },
        { id: 'c', text: 'ciało migdałowate układu limbicznego' },
        { id: 'd', text: 'hormon luteinizujący i folikulotropowy' },
        { id: 'e', text: 'brak prawidłowej odpowiedzi' }
      ],
      correctOptionId: 'b',
      explanation: 'Melatonina (hormon szyszynki) ma działanie antygonadotropowe. U dzieci jej poziom jest bardzo wysoki, co trzyma układ rozrodczy w "uśpieniu". Spadek poziomu melatoniny wraz z wiekiem jest jednym z sygnałów odhamowujących ośrodek GnRH i startujących pokwitanie.',
      topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.',
    },
  
    // --- UKŁAD POKARMOWY (S-8) / METABOLIZM ---
    {
      id: 'physio-exam-032',
      text: 'Podstawowa przemiana materii nie zależy od:',
      options: [
        { id: 'a', text: 'powierzchni ciała pacjenta' },
        { id: 'b', text: 'czasu trwania wysiłku' },
        { id: 'c', text: 'masy ciała' },
        { id: 'd', text: 'wieku' },
        { id: 'e', text: 'płci' }
      ],
      correctOptionId: 'b',
      explanation: 'Podstawowa Przemiana Materii (PPM/BMR) to energia zużywana w SPOCZYNKU (na bicie serca, oddychanie, pracę nerek). Wysiłek fizyczny zwiększa Całkowitą Przemianę Materii (CPM), ale z definicji nie wpływa na wartość spoczynkową (BMR).',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-033',
      text: 'Zaznacz zdanie prawdziwe charakteryzujące komórki gwiaździste Cajala:',
      options: [
        { id: 'a', text: 'są źródłem BER (podstawowego rytmu elektrycznego)' },
        { id: 'b', text: 'nie wykazują automatyzmu' },
        { id: 'c', text: 'charakteryzują się brakiem połączeń z miocytami' },
        { id: 'd', text: 'charakteryzują się zanikiem potencjałów czynnościowych po osiągniętym potencjale progowym' },
        { id: 'e', text: 'są rozrusznikami mięśni poprzecznie prążkowanych' }
      ],
      correctOptionId: 'a',
      explanation: 'Komórki Cajala to "rozruszniki jelit". Generują Wolne Fale (BER - Basal Electrical Rhythm). Same w sobie rzadko dają skurcz, ale tworzą tło. Dopiero gdy na szczycie fali BER pojawi się potencjał czynnościowy (np. pod wpływem ACh), dochodzi do skurczu mięśniówki gładkiej.',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-034',
      text: 'Drogę dośrodkową w odruchu żucia stanowią nerwy czaszkowe takie jak:',
      options: [
        { id: 'a', text: 'V, IX, X' },
        { id: 'b', text: 'V, VII, IX' },
        { id: 'c', text: 'VII, IX, XII' },
        { id: 'd', text: 'IX, X, XII' },
        { id: 'e', text: 'V, X, XII' }
      ],
      correctOptionId: 'a',
      explanation: 'Odruch żucia wymaga czucia w jamie ustnej (dotyk kęsa, smak). Główne nerwy czuciowe to: Trójdzielny (V - czucie z twarzy/zębów/przedniej cz. języka), Językowo-Gardłowy (IX - tylna cz. języka) i Błędny (X - gardło/krtań).',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-035',
      text: 'Gruczoły przełykowe wydzielają:',
      options: [
        { id: 'a', text: 'wodorowęglany' },
        { id: 'b', text: 'czynnik wzrostowy naskórka (EGF)' },
        { id: 'c', text: 'śluz' },
        { id: 'd', text: 'prostaglandyny' },
        { id: 'e', text: 'wszystkie odpowiedzi są prawidłowe' }
      ],
      correctOptionId: 'e',
      explanation: 'Gruczoły przełyku mają funkcję ochronną. Wydzielają Śluz (poślizg), Wodorowęglany (neutralizacja kwasu przy refluksie), Prostaglandyny (cytoprotekcja) oraz EGF (Naskórkowy Czynnik Wzrostu) do regeneracji nabłonka uszkodzonego np. gorącym pokarmem.',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-036',
      text: 'Rola śliny to:',
      options: [
        { id: 'a', text: 'wypłukiwanie i buforowanie pozostających w jamie ustnej resztek pokarmowych' },
        { id: 'b', text: 'właściwości wirusobójcze' },
        { id: 'c', text: 'utrzymanie suchości jamy ustnej' },
        { id: 'd', text: 'utrzymanie suchości aparatu mowy' },
        { id: 'e', text: 'rozkładanie pokarmu na drobne cząstki' }
      ],
      correctOptionId: 'a',
      explanation: 'Najważniejszą funkcją śliny (poza trawieniem wstępnym) jest "Clearance" (oczyszczanie) i Buforowanie. Wodorowęglany w ślinie neutralizują kwasy bakteryjne, chroniąc szkliwo przed próchnicą. Opcja B jest też prawdziwa (lizozym, IgA), ale A jest funkcją mechaniczną/chemiczną nadrzędną dla zdrowia zębów w kontekście fizjologii stomatologicznej.',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-037',
      text: 'Ilość soku jelitowego wydzielanego w ciągu doby to:',
      options: [
        { id: 'a', text: 'od 2 do 3L' },
        { id: 'b', text: 'od 1 do 3L' },
        { id: 'c', text: 'od 3 do 6L' },
        { id: 'd', text: 'od 5 do 8L' },
        { id: 'e', text: 'od 6 do 9L' }
      ],
      correctOptionId: 'c',
      explanation: 'Standardy fizjologiczne (np. Traczyk) podają, że jelita wydzielają około 3 do 6 litrów soku jelitowego na dobę. Większość z tego jest zwrotnie wchłaniana.',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-038',
      text: 'Stężenie chloru w soku trzustkowym wynosi:',
      options: [
        { id: 'a', text: '48,7-157,7 mmol/L' },
        { id: 'b', text: '147,8-188,2 mmol/L' },
        { id: 'c', text: '47,45-85,92 mmol/L' },
        { id: 'd', text: '20-92,8 mmol/L' },
        { id: 'e', text: '4,1-12,3 mmol/L' }
      ],
      correctOptionId: 'a',
      explanation: 'W soku trzustkowym istnieje odwrotna zależność między wodorowęglanami a chlorem (wymiennik Cl-/HCO3-). Gdy trzustka pracuje szybko (stymulacja), wydziela dużo HCO3-, a stężenie Cl- spada (do ok. 40 mmol/l). W spoczynku Cl- jest wyższe. Przedział C jest najbardziej fizjologiczny dla średnich wartości.',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-039',
      text: 'Transmiterem uwalnianym w przewodzie pokarmowym przez neurony przywspółczulne jest:',
      options: [
        { id: 'a', text: 'noradrenalina' },
        { id: 'b', text: 'acetylocholina' },
        { id: 'c', text: 'serotonina' },
        { id: 'd', text: 'kwas gamma-aminomasłowy' },
        { id: 'e', text: 'somatostatyna' }
      ],
      correctOptionId: 'b',
      explanation: 'Układ przywspółczulny to "Rest and Digest" (odpoczywaj i traw). Jego głównym wykonawcą jest nerw błędny, a neuroprzekaźnikiem zawsze ACETYLOCHOLINA (ACh). Pobudza ona motorykę i sekrecję.',
      topic: 'S-8: Układ pokarmowy.',
    },
    {
      id: 'physio-exam-040',
      text: 'U ludzi zdrowych EHBF (obliczony przepływ krwi przez wątrobę) wynosi około:',
      options: [
        { id: 'a', text: '1900 mL/min' },
        { id: 'b', text: '1200 mL/min' },
        { id: 'c', text: '1500 mL/min' },
        { id: 'd', text: '1400 mL/min' },
        { id: 'e', text: '2000 mL/min' }
      ],
      correctOptionId: 'c',
      explanation: 'Wątroba jest potężnie ukrwiona. Otrzymuje ok. 25-30% rzutu serca. Przyjmuje się standardowo wartość ok. 1500 ml/min (z czego 75% pochodzi z żyły wrotnej, a 25% z tętnicy wątrobowej).',
      topic: 'S-8: Układ pokarmowy.',
    },
  
    // --- UKŁAD KRĄŻENIA (S-6) ---
    {
      id: 'physio-exam-041',
      text: 'W czasie fazy skurczu izowolumetrycznego lewy komory serca następuje:',
      options: [
        { id: 'a', text: 'wzrost ciśnienia bez zmiany objętości komory' },
        { id: 'b', text: 'spadek ciśnienia bez zmiany objętości komory' },
        { id: 'c', text: 'wzrost ciśnienia i objętości komory' },
        { id: 'd', text: 'wzrost ciśnienie i zmiejszenie objętości komory' },
        { id: 'e', text: 'spadek ciśnienia i objętości komory' }
      ],
      correctOptionId: 'a',
      explanation: 'Izowolumetryczny = Stała Objętość. To moment, gdy zastawka mitralna się zamknęła, a aortalna JESZCZE nie otworzyła. Komora jest zamkniętą puszką. Mięsień się napina, ciśnienie gwałtownie rośnie, ale krew nie ma gdzie uciec, więc objętość się nie zmienia.',
      topic: 'S-6: Układ krążenia.',
    },
  
    // --- HOMEOSTAZA I KREW (S-2) ---
    {
      id: 'physio-exam-042',
      text: 'Wysycenie hemoglobiny tlenem w warunkach prawidłowych nie zależy od:',
      options: [
        { id: 'a', text: 'prężności dwutlenku węgla' },
        { id: 'b', text: 'prężności tlenu' },
        { id: 'c', text: 'pH' },
        { id: 'd', text: 'temperatura' },
        { id: 'e', text: 'stężenia wazopresyny we krwi' }
      ],
      correctOptionId: 'e',
      explanation: 'Krzywa dysocjacji hemoglobiny (Efekt Bohra) zależy od parametrów fizykochemicznych krwi: pO2, pCO2, pH, temperatury i stężenia 2,3-DPG. Hormony regulujące ciśnienie (jak wazopresyna) nie mają bezpośredniego wpływu na chemiczne powinowactwo hemoglobiny do tlenu.',
      topic: 'S-2: Homeostaza. Krew.',
    },
    {
      id: 'physio-exam-043',
      text: 'Zasadnicze znaczenie w reakcjach nadwrażliwości typu I (reakcje anafilaktyczne) odgrywają:',
      options: [
        { id: 'a', text: 'neutrofile' },
        { id: 'b', text: 'bazofile' },
        { id: 'c', text: 'limfocyty T' },
        { id: 'd', text: 'monocyty' },
        { id: 'e', text: 'eozynofile' }
      ],
      correctOptionId: 'b',
      explanation: 'Typ I (natychmiastowy/anafilaktyczny) jest mediowany przez przeciwciała IgE. IgE łączą się z receptorami na BAZOFILACH i MASTOCYTACH (komórkach tucznych). Po kontakcie z alergenem komórki te "wybuchają" (degranulacja), uwalniając histaminę. (Eozynofile pojawiają się w fazie późnej lub przewlekłej alergii).',
      topic: 'S-2: Homeostaza. Krew.',
    },
  
    // --- UKŁAD NERWOWY (S-3) ---
    {
      id: 'physio-exam-044',
      text: 'Charakterystycznym neurotransmiterem hamującym wydzielanym przez neurony rdzenia kręgowego jest:',
      options: [
        { id: 'a', text: 'noradrenalina' },
        { id: 'b', text: 'acetylocholina' },
        { id: 'c', text: 'glicyna' },
        { id: 'd', text: 'kwas glutaminowy' },
        { id: 'e', text: 'dopamina' }
      ],
      correctOptionId: 'c',
      explanation: 'W mózgowiu królem hamowania jest GABA. Ale w RDZENIU KRĘGOWYM królową hamowania jest GLICYNA. (Strychnina zabija właśnie poprzez blokowanie receptorów glicynowych - brak hamowania = drgawki).',
      topic: 'S-3: Układ nerwowy.',
    },
  
    // --- RECEPTORY I ZMYSŁY (S-4) ---
    {
      id: 'physio-exam-045',
      text: 'Rodzaj bodźca na który dany receptor jest najbardziej wrażliwy to:',
      options: [
        { id: 'a', text: 'bodziec podprogowy' },
        { id: 'b', text: 'bodziec minimalny' },
        { id: 'c', text: 'bodziec progowy' },
        { id: 'd', text: 'bodziec podprogowy' },
        { id: 'e', text: 'bodziec adekwatny' }
      ],
      correctOptionId: 'e',
      explanation: 'Definicja fizjologiczna. Oko można pobudzić uderzeniem (zobaczysz "gwiazdy"), ale to światło jest bodźcem ADEKWATNYM, bo wymaga najmniejszej energii do wywołania reakcji.',
      topic: 'S-4: Receptory.',
    },
    {
      id: 'physio-exam-046',
      text: 'Do receptorów dotyku należą:',
      options: [
        { id: 'a', text: 'ciałka ścięgniste Golgiego' },
        { id: 'b', text: 'ciałka Meissnera' },
        { id: 'c', text: 'zakończenia pierścienno-spiralne we wrzecionach nerwowo-mięśniowych' },
        { id: 'd', text: 'włókna intrafuzalne we wrzecionach nerwowo-mięśniowych' },
        { id: 'e', text: 'wolne zakończenia nerwowe' }
      ],
      correctOptionId: 'b',
      explanation: 'Ciałka Meissnera (dotykowe) znajdują się w skórze nieowłosionej (opuszki palców, wargi) i odpowiadają za czucie precyzyjnego dotyku. Pozostałe (Golgi, wrzeciona) to proprioreceptory (czucie głębokie - ułożenie ciała). Wolne zakończenia to głównie ból i temperatura.',
      topic: 'S-4: Receptory.',
    },
    {
      id: 'physio-exam-047',
      text: 'Błędnik błoniasty wypełniony jest:',
      options: [
        { id: 'a', text: 'krwią' },
        { id: 'b', text: 'osoczem' },
        { id: 'c', text: 'przychłonką' },
        { id: 'd', text: 'powietrzem' },
        { id: 'e', text: 'śródchłonką' }
      ],
      correctOptionId: 'e',
      explanation: 'Zasada "kanapki": Na zewnątrz jest kość, potem Przychłonka (Perylimfa - podobna do płynu zewnątrzkomórkowego, dużo Na+), potem Błędnik Błoniasty, a w samym środku ŚRÓDCHŁONKA (Endolimfa - unikalna, podobna do płynu wewnątrzkomórkowego, dużo K+).',
      topic: 'S-4: Receptory.',
    },
  
    // --- POBUDLIWOŚĆ I MIĘŚNIE (S-1) ---
    {
      id: 'physio-exam-048',
      text: 'Neurotransmiterem odpowiedzialnym za przewodzenie sygnału w złączu nerwowo-mięśniowym mięśni szkieletowych jest:',
      options: [
        { id: 'a', text: 'noradrenalina' },
        { id: 'b', text: 'acetylocholina' },
        { id: 'c', text: 'glicyna' },
        { id: 'd', text: 'kwas glutaminowy' },
        { id: 'e', text: 'miozyna' }
      ],
      correctOptionId: 'b',
      explanation: 'Płytka motoryczna to bastion Acetylocholiny (ACh). Motoneuron zawsze uwalnia ACh, która wiąże się z receptorem Nikotynowym (N) na mięśniu, powodując skurcz.',
      topic: 'S-1: Pobudliwość. Mięśnie.',
    },
  
    // --- UKŁAD POKARMOWY (S-8) / NERWOWY (S-3) ---
    {
      id: 'physio-exam-049',
      text: 'Odruchem bezwarunkowym jest wzrost wydzielania śliny w następstwie:',
      options: [
        { id: 'a', text: 'odczuwania zapachu pożywienia dochodzącego z sąsiedniego pomieszczenia' },
        { id: 'b', text: 'widok pożywienia' },
        { id: 'c', text: 'słyszenia odgłosów przygotowywanego pożywienia' },
        { id: 'd', text: 'myśleniu o pożywieniu' },
        { id: 'e', text: 'pobudzeniu mechanoreceptorów jamy ustnej kęsem pokarmowym' }
      ],
      correctOptionId: 'e',
      explanation: 'Odruch bezwarunkowy to ten "wdrukowany", z którym się rodzisz. Wymaga on FIZYCZNEGO kontaktu bodźca z receptorem (jedzenie w buzi). Zapach, widok, dźwięk to odruchy warunkowe - wyuczone (jak psy Pawłowa).',
      topic: 'S-8: Układ pokarmowy.',
    },
  
    // --- RECEPTORY I ZMYSŁY (S-4) ---
    {
      id: 'physio-exam-050',
      text: 'Zdrowy, dorosły człowiek jest w stanie rozpoznać przeciętnie:',
      options: [
        { id: 'a', text: '100-200 różnych substancji zapachowych' },
        { id: 'b', text: '200-350 różnych substancji zapachowych' },
        { id: 'c', text: '400-800 różnych substancji zapachowych' },
        { id: 'd', text: '800-1300 różnych substancji zapachowych' },
        { id: 'e', text: '2000-4000 różnych substancji zapachowych' }
      ],
      correctOptionId: 'e',
      explanation: 'Człowiek ma około 350-400 typów receptorów węchowych, ale dzięki "kombinatoryce" (jeden zapach aktywuje różne receptory w różnym stopniu) mózg potrafi rozróżnić tysiące zapachów. W podręcznikach medycznych podaje się wartości rzędu kilku-kilkunastu tysięcy (opcja E jest najbliższa prawdzie).',
      topic: 'S-4: Receptory.',
    },
  
    // --- UKŁAD NERWOWY (S-3) ---
    {
      id: 'physio-exam-051',
      text: 'Odruch zginania jest przykładem odruchu:',
      options: [
        { id: 'a', text: 'monosynaptycznego, rdzeniowego' },
        { id: 'b', text: 'polisynaptycznego, rdzeniowego' },
        { id: 'c', text: 'monosynaptycznego z ośrodkiem w pniu mózgu' },
        { id: 'd', text: 'polisynaptycznego z ośrodkiem w pniu mózgu' },
        { id: 'e', text: 'polisynaptycznego z ośrodkiem w moście' }
      ],
      correctOptionId: 'b',
      explanation: 'Odruch zginania (unikania, np. nadepnięcie na klocek LEGO) jest skomplikowany. Musisz zgiąć jedną nogę, ale wyprostować drugą (żeby się nie przewrócić). To wymaga interneuronów w rdzeniu kręgowym, więc jest to odruch POLISYNAPTYCZNY rdzeniowy.',
      topic: 'S-3: Układ nerwowy.',
    },
    {
      id: 'physio-exam-052',
      text: 'Przykładem odruchu monosynaptycznego jest:',
      options: [
        { id: 'a', text: 'odruch kolanowy' },
        { id: 'b', text: 'odruch zginania' },
        { id: 'c', text: 'odruch połykania' },
        { id: 'd', text: 'odruch źrenicy na światło' },
        { id: 'e', text: 'wszystkie odpowiedzi są prawidłowe' }
      ],
      correctOptionId: 'a',
      explanation: 'Odruch na rozciąganie (np. uderzenie młoteczkiem w kolano) to jedyny znany nam odruch MONOSYNAPTYCZNY. Neuron czuciowy łączy się w rdzeniu bezpośrednio z neuronem ruchowym. Żadnych pośredników. To najszybszy możliwy odruch.',
      topic: 'S-3: Układ nerwowy.',
    },
    {
      id: 'physio-exam-053',
      text: 'Przykładem hamowania wewnętrznego odruchów warunkowych jest:',
      options: [
        { id: 'a', text: 'hamowanie wygasające' },
        { id: 'b', text: 'hamowanie opóźniające' },
        { id: 'c', text: 'hamowanie różnicujące' },
        { id: 'd', text: 'hamowanie warunkowe' },
        { id: 'e', text: 'hamowanie wygasające, opóźniające, różnicujące, warunkowe' }
      ],
      correctOptionId: 'e',
      explanation: 'To klasyka fizjologii I.P. Pawłowa. Wyróżnił on 4 rodzaje hamowania wewnętrznego (nabytego): wygaszanie (brak wzmocnienia), opóźnianie, różnicowanie (odróżnianie bodźców) i hamowanie warunkowe. Wszystkie są poprawne.',
      topic: 'S-3: Układ nerwowy.',
    },
  
    // --- RECEPTORY I ZMYSŁY (S-4) ---
    {
      id: 'physio-exam-054',
      text: 'Wskaż zdanie błędne w odniesieniu do działania układu optycznego oka:',
      options: [
        { id: 'a', text: 'dostosowanie krzywizny soczewki do odległości obserwowanego przedmiotu to akomodacja' },
        { id: 'b', text: 'ostrość wzroku opiera się na zdolności rozdzielczej' },
        { id: 'c', text: 'im bliżej oczu znajduje się obserwowany przedmiot, tym silniej napięty jest mięsień rzęskowy' },
        { id: 'd', text: 'nadwzroczność - promienie skupiane przez soczewkę skupiają się za siatkówką' },
        { id: 'e', text: 'im bliżej oczu znajduje się obserwowany przedmiot, tym bardziej rozszerza się źrenica' }
      ],
      correctOptionId: 'e',
      explanation: 'Błąd logiczny. Przy patrzeniu z bliska (akomodacja) zachodzi triada: 1. Soczewka robi się kulista, 2. Oczy zbiegają się do nosa (konwergencja), 3. Źrenica się ZWĘŻA (a nie rozszerza!), aby zwiększyć głębię ostrości i odciąć promienie brzeżne.',
      topic: 'S-4: Receptory.',
    },
  
    // --- UKŁAD NERWOWY (S-3) / METABOLIZM ---
    {
      id: 'physio-exam-055',
      text: 'Ośrodek sytości:',
      options: [
        { id: 'a', text: 'mieści się w podwzgórzu, stymulująco oddziałuje na niego leptyna' },
        { id: 'b', text: 'mieści się we wzgórzu, stymulująco oddziałuje na niego leptyna' },
        { id: 'c', text: 'mieści się we wzgórzu, stymulująco oddziałują na niego peptydy opioidowe' },
        { id: 'd', text: 'mieści się we wzgórzu, stymulująco oddziałuje na niego neuropeptyd Y' },
        { id: 'e', text: 'mieści się w podwzgórzu, stymulująco oddziałuje na niego neuropeptyd Y' }
      ],
      correctOptionId: 'a',
      explanation: 'Centrum zarządzania głodem i sytością to PODWZGÓRZE (jądro brzuszno-przyśrodkowe). Leptyna (hormon tkanki tłuszczowej) to sygnał "jestem pełny/mam zapasy", więc STYMULUJE ośrodek sytości (i hamuje głód). (Neuropeptyd Y stymuluje głód).',
      topic: 'S-3: Układ nerwowy.',
    },
  
    // --- RECEPTORY I ZMYSŁY (S-4) ---
    {
      id: 'physio-exam-056',
      text: 'Wyróżniamy 3 stopnie widzenia obuocznego:',
      options: [
        { id: 'a', text: 'jednoczesną percepcję, fuzję i akomodację' },
        { id: 'b', text: 'jednoczesną recepcję, konwegencję i stereopsję' },
        { id: 'c', text: 'jednoczesną percepcję, dywergencję i akomodację' },
        { id: 'd', text: 'jednoczesną recepcję, dywergencję i akomodację' },
        { id: 'e', text: 'jednoczesną percepcję, fuzję, stereopsję' }
      ],
      correctOptionId: 'e',
      explanation: 'Stopnie widzenia obuocznego (ortoptyka): I stopień: Jednoczesna percepcja (widzę dwa obrazy). II stopień: Fuzja (mózg składa je w jeden płaski obraz). III stopień: Stereopsja (widzenie głębi/3D).',
      topic: 'S-4: Receptory.',
    },
    {
      id: 'physio-exam-057',
      text: 'Receptory czopkowe duże (L) pochłaniają spektrum fali elektromagnetycznej o długości:',
      options: [
        { id: 'a', text: '440-450 nm' },
        { id: 'b', text: '530-540 nm' },
        { id: 'c', text: '560-580 nm' },
        { id: 'd', text: '340-350 nm' },
        { id: 'e', text: '660-680 nm' }
      ],
      correctOptionId: 'c',
      explanation: 'Mamy 3 rodzaje czopków: S (Short/Blue), M (Medium/Green), L (Long/Red). Czopki L reagują na najdłuższą falę (czerwień/pomarańcz), czyli okolice 560-580 nm.',
      topic: 'S-4: Receptory.',
    },
    {
      id: 'physio-exam-058',
      text: 'Śródchłonka jest płynem bogatym w:',
      options: [
        { id: 'a', text: 'jony potasu' },
        { id: 'b', text: 'jony sodu' },
        { id: 'c', text: 'jony magnezu' },
        { id: 'd', text: 'jony żelaza' },
        { id: 'e', text: 'jony chloru' }
      ],
      correctOptionId: 'a',
      explanation: 'Śródchłonka (endolimfa) to ewenement. Znajduje się "poza" komórkami, a skład ma jak wnętrze komórki - BARDZO DUŻO POTASU (K+). To napływ tego potasu (a nie sodu!) do komórek rzęsatych powoduje ich depolaryzację i słyszenie.',
      topic: 'S-4: Receptory.',
    },
    // Pytanie 59 zostało wycofane w źródle, więc je pomijamy.
  
    // --- POBUDLIWOŚĆ (S-1) / UKŁAD ODDECHOWY (S-5) ---
    {
      id: 'physio-exam-060',
      text: 'Wskaż zdanie prawdziwe dotyczące działania pompy sodowo-potasowej:',
      options: [
        { id: 'a', text: 'nie wymaga do działania energii z ATP' },
        { id: 'b', text: 'należy do białek powierzchniowych błony komórkowej' },
        { id: 'c', text: 'jest pompą elektrogenną' },
        { id: 'd', text: 'transportuje 3 jony sodu do wnętrza komórki i 2 jony potasu na zewnątrz podczas każdego obrotu' },
        { id: 'e', text: 'jest pompą protonogenna' }
      ],
      correctOptionId: 'c',
      explanation: 'Pompa Na+/K+ wyrzuca 3 jony Na+ NA ZEWNĄTRZ, a wciąga 2 jony K+ DO ŚRODKA. Bilans netto: tracimy jeden ładunek dodatni. Dlatego wnętrze komórki staje się ujemne. Pompa generuje różnicę potencjałów, czyli jest ELEKTROGENNA.',
      topic: 'S-1: Pobudliwość. Mięśnie.',
    },
    {
      id: 'physio-exam-061',
      text: 'Czynnikiem kurczącym naczynia płucne jest:',
      options: [
        { id: 'a', text: 'histamina' },
        { id: 'b', text: 'tlenek azotu' },
        { id: 'c', text: 'kwas gamma-aminomasłowy' },
        { id: 'd', text: 'kwas glutaminowy' },
        { id: 'e', text: 'gastryna' }
      ],
      correctOptionId: 'a',
      explanation: 'Krążenie płucne reaguje "na odwrót". Hipoksja je kurczy. HISTAMINA też je zazwyczaj kurczy (podczas gdy obwodowo powoduje rozszerzenie i spadek ciśnienia). Tlenek azotu (NO) rozszerza.',
      topic: 'S-5: Układ oddechowy.',
    },
    {
      id: 'physio-exam-062',
      text: 'Ośrodek (kompleks oddechowy) zlokalizowany jest w:',
      options: [
        { id: 'a', text: 'korze mózgu' },
        { id: 'b', text: 'móżdżku' },
        { id: 'c', text: 'śródmózgowiu' },
        { id: 'd', text: 'moście i rdzeniu przedłużonym' },
        { id: 'e', text: 'rdzeniu kręgowym' }
      ],
      correctOptionId: 'd',
      explanation: 'Generator rytmu (kompleks pre-Botzinger) oraz ośrodki wdechu/wydechu znajdują się w RDZENIU PRZEDŁUŻONYM. Ośrodek pneumotaksyczny (regulacja) jest w MOŚCIE. Pień mózgu steruje oddechem automatycznym.',
      topic: 'S-5: Układ oddechowy.',
    },
  
    // --- RECEPTORY I ZMYSŁY (S-4) ---
    {
      id: 'physio-exam-063',
      text: 'Smak umami wywoływany jest przez:',
      options: [
        { id: 'a', text: 'alkaloidy' },
        { id: 'b', text: 'glikozydy' },
        { id: 'c', text: 'reszty kwasowe aminokwasów' },
        { id: 'd', text: 'serotoninę' },
        { id: 'e', text: 'dopaminę' }
      ],
      correctOptionId: 'c',
      explanation: 'Umami to smak "rosołowy/mięsny". Jego chemicznym wyzwalaczem jest kwas glutaminowy (L-glutaminian), czyli aminokwas. (Alkaloidy to smak gorzki).',
      topic: 'S-4: Receptory.',
    },
  
    // --- UKŁAD NERWOWY (S-3) ---
    {
      id: 'physio-exam-064',
      text: 'Do funkcji móżdżku nie należy:',
      options: [
        { id: 'a', text: 'regulacja postawy ciała' },
        { id: 'b', text: 'kontrola napięcia mięśni szkieletowych' },
        { id: 'c', text: 'kontrola precyzji ruchów dowolnych' },
        { id: 'd', text: 'udział w uczeniu się wykonywania ruchów' },
        { id: 'e', text: 'inicjowanie (programowanie) ruchów dowolnych' }
      ],
      correctOptionId: 'e',
      explanation: 'Móżdżek to "Wielki Koordynator". On nie wymyśla ruchu (to robi KORA ruchowa - inicjacja), on go koryguje w czasie rzeczywistym. Porównuje plan ruchu z wykonaniem i wprowadza poprawki, żebyś trafił palcem do nosa.',
      topic: 'S-3: Układ nerwowy.',
    },
  
    // --- RECEPTORY I ZMYSŁY (S-4) ---
    {
      id: 'physio-exam-065',
      text: 'Nadwzroczność to wada refrakcji w której:',
      options: [
        { id: 'a', text: 'układ optyczny zbyt silnie załamuje promienie świetlne' },
        { id: 'b', text: 'układ optyczny zbyt słabo załamuje promienie świetlne' },
        { id: 'c', text: 'osoba badana odczytuje nawet najniższy rząd znaków na tablicy Snellena' },
        { id: 'd', text: 'występuje uszkodzenie ciała szklistego' },
        { id: 'e', text: 'występuje różnica promieni krzywizny rogówki w różnych jej płaszczyznach' }
      ],
      correctOptionId: 'b',
      explanation: 'Nadwzroczność (Dalekowzroczność) = Oko za krótkie lub soczewka za słaba. Promienie skupiają się "za okiem". Układ optyczny załamuje je ZBYT SŁABO, więc trzeba dodać soczewkę skupiającą (plus), żeby "podciągnąć" obraz na siatkówkę.',
      topic: 'S-4: Receptory.',
    },
  
    // --- POBUDLIWOŚĆ (S-1) ---
    {
      id: 'physio-exam-066',
      text: 'Aktywacja receptorów metabotropowych zapoczątkowuje reakcję z udziałem wtórnych przekaźników z wyjątkiem:',
      options: [
        { id: 'a', text: 'IP3 (trifosforan inozytolu)' },
        { id: 'b', text: 'DAG (diacyloglicerol)' },
        { id: 'c', text: 'CAMP (cykliczny adenozynomonofosforan)' },
        { id: 'd', text: 'cGMP (cykliczny guanozynomonofosforan)' },
        { id: 'e', text: 'Pi (fosforan nieorganiczny)' }
      ],
      correctOptionId: 'e',
      explanation: 'A, B, C, D to klasyczne "Second Messengers" (wtórne przekaźniki) w kaskadach białek G. Pi (wolny fosforan) jest produktem rozpadu ATP, ale sam w sobie nie działa jako sygnałowy przekaźnik kaskadowy w tym mechanizmie.',
      topic: 'S-1: Pobudliwość. Mięśnie.',
    },
    {
      id: 'physio-exam-067',
      text: 'Rola jonów wapnia w mechanizmie skurczu mięśnia poprzecznie prążkowanego polega na:',
      options: [
        { id: 'a', text: 'zwiększeniu stężenia ATP w sarkoplazmie' },
        { id: 'b', text: 'umożliwieniu połączenia aktyny i miozyny' },
        { id: 'c', text: 'zwiększeniu koncentracji białek kurczliwych w miejscu efektorowym skurczu' },
        { id: 'd', text: 'zwiększeniu przepuszczalności błony komórki mięśniowej' },
        { id: 'e', text: 'zmniejszeniu przepuszczalności błony komórki mięśniowej' }
      ],
      correctOptionId: 'b',
      explanation: 'To jest klucz do skurczu. Wapń wiąże się z Troponiną C. To powoduje przesunięcie Tropomiozyny, która "zasłaniała" miejsce aktywne na aktynie. Teraz głowa miozyny może się przyłączyć do aktyny (mostek poprzeczny) i następuje skurcz.',
      topic: 'S-1: Pobudliwość. Mięśnie.',
    },
  
    // --- UKŁAD NERWOWY (S-3) ---
    {
      id: 'physio-exam-068',
      text: 'Pierwotne pola czucia somatycznego zlokalizowane są:',
      options: [
        { id: 'a', text: 'w zakręcie przedśrodkowym płata czołowego' },
        { id: 'b', text: 'w zakręcie zaśrodkowym płata ciemieniowego' },
        { id: 'c', text: 'w zakręcie zaśrodkowym płata czołowego' },
        { id: 'd', text: 'w zakręcie zaśrodkowym płata skroniowego' },
        { id: 'e', text: 'w płacie potylicznym' }
      ],
      correctOptionId: 'b',
      explanation: 'Anatomia czynnościowa: Przed bruzdą środkową jest RUCH (Zakręt przedśrodkowy, płat czołowy). Za bruzdą środkową jest CZUCIE (Zakręt ZAśrodkowy, płat CIEMIENIOWY).',
      topic: 'S-3: Układ nerwowy.',
    },
  
    // --- POBUDLIWOŚĆ (S-1) ---
    {
      id: 'physio-exam-069',
      text: 'Potencjał progowy (krytyczny), którego osiągnięcie warunkuje pobudzenie neuronu to:',
      options: [
        { id: 'a', text: 'ujemny potencjał o wartości -90 mV' },
        { id: 'b', text: 'ujemny potencjał o wartości -55 mV' },
        { id: 'c', text: 'potencjał zbliżony do wartości 0 mV' },
        { id: 'd', text: 'dodatni potencjał o wartości 35 mV' },
        { id: 'e', text: 'dodatni potencjał o wartości 55 mV' }
      ],
      correctOptionId: 'b',
      explanation: 'Spoczynek to zazwyczaj ok. -70 mV. Żeby odpalić potencjał czynnościowy (Prawo Wszystko albo Nic), musimy zdepolaryzować błonę do progu ok. -55 mV. Wtedy masowo otwierają się kanały sodowe napięciozależne.',
      topic: 'S-1: Pobudliwość. Mięśnie.',
    },
    {
      id: 'physio-exam-070',
      text: 'W wyniku pobudzenia komórki nerwowej:',
      options: [
        { id: 'a', text: 'wzrasta przepuszczalność błony dla jonów Na+ i błona ulega hiperpolaryzacji' },
        { id: 'b', text: 'potencjał czynnościowy spada poniżej wartości spoczynkowej' },
        { id: 'c', text: 'maleje przepuszczalność dla jonów chlorkowych' },
        { id: 'd', text: 'błona komórki ulega depolaryzacji i wzrasta jej przepuszczalność dla jonów Na+' },
        { id: 'e', text: 'pojawia się prąd czynnościowy i zmniejsza się przepuszczalność dla jonów K+' }
      ],
      correctOptionId: 'd',
      explanation: 'Faza 0 (Depolaryzacja) = Otwarcie kanałów sodowych. Sód (Na+) wchodzi lawinowo do komórki, wnosząc ładunek dodatni. Wnętrze staje się dodatnie (depolaryzacja).',
      topic: 'S-1: Pobudliwość. Mięśnie.',
    }
];

// =============================================================================
// CLASS QUESTIONS (Z ĆWICZEŃ)
// =============================================================================

export const PHYSIO_CLASS_QUESTIONS: Question[] = [
  // --- PYTANIA Z ZALICZENIA ĆWICZEŃ (I termin 2025) ---

  {
    id: 'physio-cx-001',
    text: 'Kiedy jest największe stężenie (miano) przeciwciał w układzie ABO?',
    options: [
      { id: 'a', text: 'Noworodki' },
      { id: 'b', text: 'U dzieci do 10 roku życia.' },
      { id: 'c', text: 'U osób w wieku 16-18 lat.' },
      { id: 'd', text: 'Do 20 roku życia.' },
      { id: 'e', text: 'Do 40 roku życia.' }
    ],
    correctOptionId: 'b',
    explanation: 'Produkcja naturalnych przeciwciał (izaglutynin) klasy IgM w układzie ABO wzrasta po urodzeniu (ekspozycja na antygeny bakteryjne jelit), osiąga szczyt ok. 8-10 roku życia, a następnie powoli spada wraz z wiekiem. Noworodki praktycznie nie mają własnych izaglutynin.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-002',
    text: 'Rytm serca jest miarowy, gdy różnica w czasie trwania kolejnych odstępach RR wynosi nie więcej niż:',
    options: [
      { id: 'a', text: '0,16 s' },
      { id: 'b', text: '0,8 s' },
      { id: 'c', text: '0,5 s' },
      { id: 'd', text: '1,6 s' },
      { id: 'e', text: '0,2 s' }
    ],
    correctOptionId: 'a',
    explanation: 'Zgodnie ze standardami elektrokardiografii, rytm uznajemy za miarowy (regularny), jeśli różnica między najkrótszym a najdłuższym odstępem RR nie przekracza 0,16 s (czyli 4 małych kratek przy przesuwie 25 mm/s).',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-003',
    text: 'Prawidłowy współczynnik sedymentacji OB powyżej 65 roku życia wynosi:',
    options: [
      { id: 'a', text: '110 mm/h' },
      { id: 'b', text: 'Do 20 mm/h' },
      { id: 'c', text: '1-2 mm/h' },
      { id: 'd', text: '10-12 mm/h' },
      { id: 'e', text: '3-15 mm/h' }
    ],
    correctOptionId: 'b',
    explanation: 'Standardowa norma OB dla dorosłych to <10 mm/h (M) i <20 mm/h (K). Choć fizjologicznie OB rośnie z wiekiem (wzór: wiek/2), w testach jednokrotnego wyboru często oczekuje się zaznaczenia standardowej górnej granicy normy, czyli ok. 20 mm/h. Wartości >100 to już patologia (np. szpiczak).',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-004',
    text: 'Skrótem aVR oznaczamy elektrodę czynną zlokalizowaną na:',
    options: [
      { id: 'a', text: 'Prawym przedramieniu' },
      { id: 'b', text: 'Lewym przedramieniu' },
      { id: 'c', text: 'Klatce piersiowe' },
      { id: 'd', text: 'Prawym podudziu' },
      { id: 'e', text: 'Lewym podudziu' }
    ],
    correctOptionId: 'a',
    explanation: 'aVR = augmented Voltage Right arm. Elektroda badająca (dodatnia) znajduje się na prawym przedramieniu/nadgarstku (czerwona klamra). Patrzy ona na serce "od góry i z prawej strony", dlatego załamki w aVR są fizjologicznie ujemne.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-005',
    text: 'Jak nazywa się pojemność - maksymalny powolny wydech po uprzednim maksymalnym wdechu?',
    options: [
      { id: 'a', text: 'Pojemność życiowa' },
      { id: 'b', text: 'Pojemność oddechowa' },
      { id: 'c', text: 'Zapasowa pojemność wydechowa' },
      { id: 'd', text: 'Czynnościowa pojemność zalegająca' },
      { id: 'e', text: 'Szczytowy przepływ powietrza wydechowego' }
    ],
    correctOptionId: 'a',
    explanation: 'Pojemność życiowa (VC - Vital Capacity) to całkowita ilość powietrza, jaką można usunąć z płuc po maksymalnym wdechu. VC = TV (objętość oddechowa) + IRV (zapasowa wdechowa) + ERV (zapasowa wydechowa).',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-006',
    text: 'Co nie wpływa na pole widzenia?',
    options: [
      { id: 'a', text: 'Rozmieszczenie receptorów światłoczułych na siatkówce' },
      { id: 'b', text: 'Akomodacja oka' },
      { id: 'c', text: 'Układ kostny czaszki' },
      { id: 'd', text: 'Barwa światła padającego na siatkówkę' },
      { id: 'e', text: 'Energia światła padającego na siatkówkę' }
    ],
    correctOptionId: 'b',
    explanation: 'Akomodacja to zmiana kształtu soczewki w celu ostrego widzenia przedmiotów z różnych odległości (oś przód-tył). Nie zmienia ona zakresu widzenia obwodowego (pola widzenia). Natomiast nos, łuki brwiowe (kości), rodzaj czopków (barwa) i jasność (energia) mają wpływ na to, co i jak szeroko widzimy.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-007',
    text: 'Prawidłowym miejscem osłuchiwania zastawki pnia płucnego jest:',
    options: [
      { id: 'a', text: 'II Przestrzeń międzyżebrowa po stronie prawej przy mostku' },
      { id: 'b', text: 'IV Przestrzeń międzyżebrowa po stronie lewej przy mostku' },
      { id: 'c', text: 'IV Przestrzeń międzyżebrowa po stronie prawej przy mostku' },
      { id: 'd', text: 'V Przestrzeń międzyżebrowa po stronie lewej w linii środkowo-obojczykowej' },
      { id: 'e', text: 'II przestrzeń międzyżebrowa po stronie lewej przy mostku' }
    ],
    correctOptionId: 'e',
    explanation: 'Zastawka pnia płucnego (Pulmonary valve) -> II lewe międzyżebrze. Mnemonicznie: Płuco jest po obu stronach, ale serce bardziej po lewej, więc II lewa. (II prawa to Aorta, V lewa to Mitralna, IV prawa/lewa przy mostku to Trójdzielna).',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-008',
    text: 'Jak się zakwalifikuje wynik Próby Rinniego 68s/24s?',
    options: [
      { id: 'a', text: 'Rinne dodatni' },
      { id: 'b', text: 'Rinne fałszywie dodatni' },
      { id: 'c', text: 'Rinne ujemny' },
      { id: 'd', text: 'Rinne fałszywie ujemny' },
      { id: 'e', text: 'Rinne hiperdodatni' }
    ],
    correctOptionId: 'a',
    explanation: 'Próba Rinnego porównuje przewodnictwo powietrzne (68s) z kostnym (24s). Fizjologicznie słyszymy drogą powietrzną 2x dłużej niż kostną. Tutaj 68s > 24s, więc wynik jest prawidłowy, co oznaczamy jako "Rinne dodatni" (+).',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-009',
    text: 'Zielona elektroda kończynowa podczas wykonywania klasycznego badania EKG jest zlokalizowana na:',
    options: [
      { id: 'a', text: 'prawym przedramieniu' },
      { id: 'b', text: 'lewym podudziu' },
      { id: 'c', text: 'lewym przedramieniu' },
      { id: 'd', text: 'prawym ramieniu' },
      { id: 'e', text: 'prawym podudziu' }
    ],
    correctOptionId: 'b',
    explanation: 'Zasada świateł drogowych: Prawa ręka (Czerwony), Lewa ręka (Żółty), Lewa noga (Zielony). Prawa noga to uziemienie (Czarny). Zatem zielona = lewe podudzie.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-010',
    text: 'O lewogramie mówimy wówczas, gdy oś elektryczna serca znajduje się w przedziale:',
    options: [
      { id: 'a', text: 'od 0 do 60 stopni' },
      { id: 'b', text: 'od 60 do 120 stopni' },
      { id: 'c', text: 'od 0 do -90 stopni' },
      { id: 'd', text: 'od -30 do -90 stopni' },
      { id: 'e', text: 'od 90 do 180 stopni' }
    ],
    correctOptionId: 'd',
    explanation: 'Normogram to zazwyczaj -30° do +90°. Lewogram (odchylenie osi w lewo - LAD) występuje, gdy oś jest bardziej ujemna niż -30°, czyli w przedziale od -30° do -90°. Przedział 0 do -90 (opcja C) obejmuje też część normy (0 do -30), więc D jest precyzyjniejszą definicją patologicznego lewogramu.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-012',
    text: 'Czas krwawienia badany metodą Duke\'a wynosi prawidłowo:',
    options: [
      { id: 'a', text: '1-2 min' },
      { id: 'b', text: '2-6 min' },
      { id: 'c', text: '1-4 min' },
      { id: 'd', text: '6-10 min' },
      { id: 'e', text: '2-4 min' }
    ],
    correctOptionId: 'e',
    explanation: 'Metoda Duke\'a (nakłucie płatka ucha) ma normę zazwyczaj 2-4 minuty (niektóre źródła podają 1-3 min). Jest to test oceniający pierwotną hemostazę (płytki krwi i naczynia).',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-013',
    text: 'Podczas próby Schwabacha analizowanym parametrem jest:',
    options: [
      { id: 'a', text: 'możliwość słyszenia przy zatkanym przewodzie słuchowym zewnętrznym' },
      { id: 'b', text: 'wrażliwość na wysokość dźwięku' },
      { id: 'c', text: 'czas przewodnictwa kostnego' },
      { id: 'd', text: 'czas przewodnictwa kostnego i powietrznego' },
      { id: 'e', text: 'czas przewodnictwa powietrznego' }
    ],
    correctOptionId: 'c',
    explanation: 'Próba Schwabacha porównuje czas przewodnictwa KOSTNEGO pacjenta z czasem przewodnictwa kostnego badającego (zakładając, że badający ma słuch idealny). Skrócony czas u pacjenta sugeruje odbiorcze uszkodzenie słuchu.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-014',
    text: 'Zakres normy stężenia hemoglobiny we krwi u dorosłej kobiety wynosi:',
    options: [
      { id: 'a', text: '2,5-4,5 g/dl' },
      { id: 'b', text: '12-16 g/dl' },
      { id: 'c', text: '14-18,7 g/dl' },
      { id: 'd', text: '4-10,7 g/dl' },
      { id: 'e', text: '7-15g/dl' }
    ],
    correctOptionId: 'b',
    explanation: 'Norma hemoglobiny (Hb) dla kobiet to zazwyczaj 12-16 g/dl. Dla mężczyzn jest nieco wyższa (ok. 13-18 g/dl) ze względu na działanie testosteronu stymulującego erytropoezę.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-015',
    text: 'Aby obliczyć wskaźnik MCHC należy znać:',
    options: [
      { id: 'a', text: 'stężenie hemoglobiny we krwi, liczbę krwinek czerwonych i hematokryt' },
      { id: 'b', text: 'stężenie hemoglobiny we krwi i hematokryt' },
      { id: 'c', text: 'stężenie hemoglobiny we krwi i liczbę krwinek czerwonych' },
      { id: 'd', text: 'liczbę krwinek czerwonych i hematokryt' },
      { id: 'e', text: 'jedynie stężenie hemoglobiny we krwi' }
    ],
    correctOptionId: 'b',
    explanation: 'MCHC (Mean Corpuscular Hemoglobin Concentration) to średnie stężenie hemoglobiny w krwince. Wzór: MCHC = Hb / Hct (Hemoglobina dzielona przez Hematokryt). Zatem potrzebujemy tych dwóch parametrów.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-016',
    text: 'Załamek P w zapisie EKG jest obrazem:',
    options: [
      { id: 'a', text: 'skurczu przedsionków' },
      { id: 'b', text: 'skurczu komór' },
      { id: 'c', text: 'depolaryzacji komór' },
      { id: 'd', text: 'repolaryzacji komór' },
      { id: 'e', text: 'depolaryzacji przedsionków' }
    ],
    correctOptionId: 'e',
    explanation: 'EKG rejestruje zjawiska elektryczne, nie mechaniczne! Załamek P to DEPOLARYZACJA (pobudzenie) przedsionków. Mechaniczny skurcz przedsionków następuje ułamek sekundy po załamku P.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-017',
    text: 'Ile procent całkowitej ilości leukocytów we krwi obwodowej dorosłego człowieka stanowią prawidłowo limfocyty?',
    options: [
      { id: 'a', text: '2-4%' },
      { id: 'b', text: '20-40%' },
      { id: 'c', text: '4-8%' },
      { id: 'd', text: '20-45%' },
      { id: 'e', text: '20-50%' }
    ],
    correctOptionId: 'd',
    explanation: 'W rozmazie krwi obwodowej najwięcej jest neutrofili (60-70%), a na drugim miejscu są limfocyty (20-45%). Pamiętaj mnemonicznie: "Never Let Monkeys Eat Bananas" (Neutro > Lympho > Mono > Eo > Baso). Opcja D też jest bliska, ale 20-40% to najbardziej klasyczna norma.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-018',
    text: 'Zakres normy krwinek białych we krwi u dorosłego zdrowego mężczyzny wynosi:',
    options: [
      { id: 'a', text: '100-450 tys./mm3' },
      { id: 'b', text: '2,5-4,5 tys./mm3' },
      { id: 'c', text: '5-15 tys./mm3' },
      { id: 'd', text: '3,5-5 mln/mm3' },
      { id: 'e', text: '4-10 tys./mm3' }
    ],
    correctOptionId: 'e',
    explanation: 'Standardowa norma leukocytów (WBC) to 4-10 tys./mm³ (lub 4-10 G/L). Wartości rzędu milionów (d) dotyczą erytrocytów, a setek tysięcy (a) - płytek krwi.',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  {
    id: 'physio-cx-019',
    text: 'Odruchem monosynaptycznym nie jest:',
    options: [
      { id: 'a', text: 'odruch kolanowy' },
      { id: 'b', text: 'odruch brzuszny górny' },
      { id: 'c', text: 'odruch ze ścięgna Achillesa' },
      { id: 'd', text: 'odruch z m. dwugłowego ramienia' },
      { id: 'e', text: 'odruch z m. trójgłowego ramienia' }
    ],
    correctOptionId: 'b',
    explanation: 'Odruchy głębokie (rozciągowe), takie jak kolanowy, z Achillesa, z bicepsa/tricepsa, są monosynaptyczne (najszybsze). Odruchy skórne (powierzchniowe), takie jak odruch brzuszny, są polisynaptyczne (sygnał biegnie dłuższą drogą, angażując interneurony).',
    topic: 'CX: Zaliczenie ćwiczeń',
  },
  // Egzamin 12.06.2023 - Fizjologia CX (Zaliczenie ćwiczeń)
  // ID: physio-cx-021 do physio-cx-040
  // ROZKŁAD: 4×A, 4×B, 4×C, 4×D, 4×E
  {
    id: 'physio-cx-021',
    text: 'Prawidłowym miejscem osłuchiwania zastawki pnia płucnego jest:',
    options: [
      { id: 'a', text: 'II przestrzeń międzyżebrowa po stronie lewej przy mostku' },
      { id: 'b', text: 'II przestrzeń międzyżebrowa po stronie prawej przy mostku' },
      { id: 'c', text: 'IV przestrzeń międzyżebrowa po stronie lewej przy mostku' },
      { id: 'd', text: 'V przestrzeń międzyżebrowa w linii środkowo-obojczykowej lewej' },
      { id: 'e', text: 'IV przestrzeń międzyżebrowa po stronie prawej przy mostku' }
    ],
    correctOptionId: 'a',
    explanation: '🫀 Punkty osłuchiwania zastawek - mnemotechnika "APT-M": Aorta = II PRAWA, Płucna = II LEWA, Trójdzielna = IV prawa, Mitralna = V lewa (koniuszek). Zastawka pnia płucnego → II przestrzeń międzyżebrowa po stronie LEWEJ przy mostku.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-022',
    text: 'Zakres normy stężenia hemoglobiny we krwi u kobiety ciężarnej wynosi:',
    options: [
      { id: 'a', text: '13,0-16,5 g/dl' },
      { id: 'b', text: '11,0-14,0 g/dl' },
      { id: 'c', text: '12,0-16,0 g/dl' },
      { id: 'd', text: '10,0-12,5 g/dl' },
      { id: 'e', text: '14,0-18,0 g/dl' }
    ],
    correctOptionId: 'b',
    explanation: '🤰 U kobiety ciężarnej norma Hb wynosi 11-14 g/dl. Jest niższa niż u nieciężarnej (12-16 g/dl) z powodu HEMODYLUCJI - objętość osocza wzrasta o ~50%, a masa erytrocytów tylko o ~25%. To fizjologiczna "niedokrwistość ciążowa".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-023',
    text: 'Ośrodek odruchu kolanowego zlokalizowany jest w rdzeniu kręgowym w segmentach:',
    options: [
      { id: 'a', text: 'L4-S1' },
      { id: 'b', text: 'S1-S2' },
      { id: 'c', text: 'L2-L4' },
      { id: 'd', text: 'L1-L2' },
      { id: 'e', text: 'Th10-Th12' }
    ],
    correctOptionId: 'c',
    explanation: '🦵 Ośrodki odruchów kończyny dolnej: odruch KOLANOWY = L2-L4 (n. udowy), odruch ACHILLESA = S1-S2 (n. piszczelowy). Mnemotechnika: "L2-4 = koLano", "S1-2 = Stopa (Achilles)".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-024',
    text: 'W niedosłuchu przewodzeniowym wynik próby Rinniego (PP/PK) będzie wyglądał następująco:',
    options: [
      { id: 'a', text: '30s / 10s' },
      { id: 'b', text: '45s / 15s' },
      { id: 'c', text: '60s / 20s' },
      { id: 'd', text: '15s / 25s' },
      { id: 'e', text: '40s / 12s' }
    ],
    correctOptionId: 'd',
    explanation: '👂 Próba Rinniego: wynik = PP/PK (powietrzne/kostne). Prawidłowo PP > PK (stosunek ~3:1) = Rinne (+). W niedosłuchu PRZEWODZENIOWYM: PK > PP = Rinne (-). Tylko w odpowiedzi D drugi numer (kostne) jest WIĘKSZY od pierwszego (powietrzne).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-025',
    text: 'Zielona elektroda kończynowa podczas wykonywania klasycznego badania EKG jest zlokalizowana na:',
    options: [
      { id: 'a', text: 'prawym przedramieniu' },
      { id: 'b', text: 'lewym przedramieniu' },
      { id: 'c', text: 'prawym podudziu' },
      { id: 'd', text: 'lewym ramieniu' },
      { id: 'e', text: 'lewym podudziu' }
    ],
    correctOptionId: 'e',
    explanation: '📊 Elektrody EKG - mnemotechnika "światła drogowe zgodnie z zegarem": 🔴 CZERWONA = prawa ręka, 🟡 ŻÓŁTA = lewa ręka, 🟢 ZIELONA = lewa noga, ⚫ CZARNA = prawa noga (uziemienie).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-027',
    text: 'Ciśnienie tętnicze 112/80 mmHg wg nowej klasyfikacji należy uznać za:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'optymalne' },
      { id: 'e', text: 'prawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 112/80: SBP 112 < 120 (niepodwyższone), ale DBP 80 jest w zakresie 70-89 (podwyższone). Klasyfikujemy wg WYŻSZEJ kategorii → PODWYŻSZONE. W starej klasyfikacji ESC to było "prawidłowe" (80-84 mmHg dla DBP).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-028',
    text: 'Aby obliczyć wskaźnik MCV należy znać:',
    options: [
      { id: 'a', text: 'stężenie hemoglobiny oraz wartość hematokrytu' },
      { id: 'b', text: 'stężenie hemoglobiny oraz liczbę erytrocytów' },
      { id: 'c', text: 'liczbę erytrocytów oraz wartość hematokrytu' },
      { id: 'd', text: 'stężenie hemoglobiny, liczbę erytrocytów i hematokryt' },
      { id: 'e', text: 'jedynie wartość hematokrytu i objętość krwi' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 Wskaźniki czerwonokrwinkowe: MCV = HCT/RBC (objętość), MCH = Hb/RBC (masa), MCHC = Hb/HCT (stężenie). Do MCV potrzebujesz HEMATOKRYTU i LICZBY ERYTROCYTÓW. Hemoglobina nie jest potrzebna.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-029',
    text: 'O osi pośredniej (prawidłowej) serca mówimy, gdy oś elektryczna znajduje się w przedziale:',
    options: [
      { id: 'a', text: 'od +60° do +120°' },
      { id: 'b', text: 'od 0° do +60°' },
      { id: 'c', text: 'od +90° do +180°' },
      { id: 'd', text: 'od -30° do +90°' },
      { id: 'e', text: 'od -90° do 0°' }
    ],
    correctOptionId: 'd',
    explanation: '📐 Oś elektryczna serca: OŚ POŚREDNIA (norma): od -30° do +90°. Odchylenie w lewo (LAD): < -30°. Odchylenie w prawo (RAD): > +90°. Typowa oś u dorosłego: +30° do +60°.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-030',
    text: 'Skrót TV oznacza w badaniu spirometrycznym:',
    options: [
      { id: 'a', text: 'całkowitą pojemność płuc' },
      { id: 'b', text: 'zapasową objętość wdechową' },
      { id: 'c', text: 'czynnościową pojemność zalegającą' },
      { id: 'd', text: 'pojemność życiową płuc' },
      { id: 'e', text: 'objętość oddechową' }
    ],
    correctOptionId: 'e',
    explanation: '🌬️ Skróty spirometryczne: TV (Tidal Volume) = objętość oddechowa (~500 ml), IRV = zapasowa obj. wdechowa, TLC = całkowita pojemność płuc, FRC = czynnościowa poj. zalegająca, VC = pojemność życiowa.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-031',
    text: 'Badanie czasu protrombinowego (PT) służy do oceny przebiegu:',
    options: [
      { id: 'a', text: 'wyłącznie wewnątrzpochodnego szlaku krzepnięcia' },
      { id: 'b', text: 'zewnątrzpochodnego szlaku oraz wspólnej drogi końcowej' },
      { id: 'c', text: 'wyłącznie wspólnej drogi końcowej krzepnięcia' },
      { id: 'd', text: 'wewnątrzpochodnego szlaku oraz wspólnej drogi końcowej' },
      { id: 'e', text: 'wyłącznie zewnątrzpochodnego szlaku krzepnięcia' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 PT (czas protrombinowy) = szlak ZEWNĄTRZPOCHODNY (VII + czynnik tkankowy) + WSPÓLNA DROGA (X, V, II, I). APTT = szlak WEWNĄTRZPOCHODNY + wspólna droga. Mnemotechnika: "PT = PaTrzysz na Zewnątrz".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-036',
    text: 'Zakres normy limfocytów we krwi u dorosłego zdrowego człowieka wynosi:',
    options: [
      { id: 'a', text: '500-1500/μl' },
      { id: 'b', text: '5000-10000/μl' },
      { id: 'c', text: '1000-5000/μl' },
      { id: 'd', text: '150-400/μl' },
      { id: 'e', text: '10000-15000/μl' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 Norma limfocytów: 1000-5000/μl (20-45% WBC). Dla porównania: neutrofile 2000-7500/μl, monocyty 200-800/μl, eozynofile 50-400/μl, bazofile 10-100/μl. Limfocyty to druga najliczniejsza populacja.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-037',
    text: 'Zakres prawidłowych wartości OB u 60-letniego zdrowego mężczyzny wynosi:',
    options: [
      { id: 'a', text: '1-5 mm/h' },
      { id: 'b', text: '1-20 mm/h' },
      { id: 'c', text: '1-10 mm/h' },
      { id: 'd', text: '1-30 mm/h' },
      { id: 'e', text: '3-15 mm/h' }
    ],
    correctOptionId: 'e',
    explanation: '🧪 OB rośnie z wiekiem! ALE W PYTAANIU LEKKA PODPUCHA!!! Norma dla mężczyzn: 3-15 mm/h. Dopiero POWYŻEJ 65 roku życia norma OB: 1-20 mm/h.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-038',
    text: 'Osoba posiadająca tzw. słaby antygen D (Dᵘ), gdy jest dawcą krwi:',
    options: [
      { id: 'a', text: 'jej krew jest klasyfikowana jako Rh(-)' },
      { id: 'b', text: 'jej krew jest klasyfikowana jako Rh nieokreślony' },
      { id: 'c', text: 'nie może być dawcą krwi pełnej' },
      { id: 'd', text: 'jej krew jest klasyfikowana jako Rh(+)' },
      { id: 'e', text: 'wymaga specjalnego oznaczenia Dᵘ na etykiecie' }
    ],
    correctOptionId: 'd',
    explanation: '🅰️ Słaby antygen D - zasada ostrożności: jako DAWCA → Rh(+) (ma antygen D, może uczulić biorcę Rh-!), jako BIORCA → Rh(-) (sam może się uczulić na "pełny" D). "Dawca daje znak że ma D".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-039',
    text: 'Prawidłowa szybkość obniżania ciśnienia w mankiecie podczas pomiaru RR metodą Korotkowa wynosi:',
    options: [
      { id: 'a', text: '5-10 mmHg/s' },
      { id: 'b', text: '10-15 mmHg/s' },
      { id: 'c', text: '0,5-1 mmHg/s' },
      { id: 'd', text: '15-20 mmHg/s' },
      { id: 'e', text: '2-3 mmHg/s' }
    ],
    correctOptionId: 'e',
    explanation: '🩺 Prawidłowa szybkość wypuszczania powietrza: 2-3 mmHg/s. Za szybko → zaniżone SBP, zawyżone DBP. Za wolno → zastój żylny, dyskomfort, zawyżenie DBP.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-040',
    text: 'Leukopenia bez oznak choroby może wystąpić u osób:',
    options: [
      { id: 'a', text: 'po intensywnym wysiłku fizycznym' },
      { id: 'b', text: 'po obfitym posiłku białkowym' },
      { id: 'c', text: 'w stanie silnego stresu emocjonalnego' },
      { id: 'd', text: 'po gorącej kąpieli lub saunie' },
      { id: 'e', text: 'intensywnie odchudzających się' }
    ],
    correctOptionId: 'e',
    explanation: '⚪ LEUKOPENIA fizjologiczna: przy intensywnym odchudzaniu/głodzeniu (niedobory białka → ↓produkcja w szpiku). LEUKOCYTOZA występuje: po wysiłku, w stresie, po posiłku, po kąpieli, w ciąży - czyli opcje A-D powodują wzrost, nie spadek WBC.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-041',
    text: 'Prawidłowy czas krwawienia oznaczany metodą Duke\'a wynosi:',
    options: [
      { id: 'a', text: '2-4 minuty' },
      { id: 'b', text: '5-8 minut' },
      { id: 'c', text: '8-12 minut' },
      { id: 'd', text: '30-60 sekund' },
      { id: 'e', text: '12-15 minut' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 Czas krwawienia Duke\'a: nakłucie płatka ucha → ocena czasu do ustania krwawienia. Norma: 2-4 min. Zależy od: płytek (liczba i funkcja) oraz naczyń. NIE zależy od czynników krzepnięcia! Czas krzepnięcia (Lee-White): 4-10 min.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-042',
    text: 'Próba Schwabacha polega na porównaniu:',
    options: [
      { id: 'a', text: 'przewodnictwa powietrznego i kostnego u badanego' },
      { id: 'b', text: 'słyszenia dźwięku w obu uszach badanego' },
      { id: 'c', text: 'przewodnictwa powietrznego badanego z badającym' },
      { id: 'd', text: 'czasu słyszenia dźwięku przy różnych częstotliwościach' },
      { id: 'e', text: 'przewodnictwa kostnego badanego z przewodnictwem kostnym badającego' }
    ],
    correctOptionId: 'e',
    explanation: '👂 Próby słuchowe: RINNE = porównanie PP vs PK u badanego, WEBER = lateralizacja (sklepienie czaszki), SCHWABACH = porównanie PK BADANEGO z PK BADAJĄCEGO (referencja). Schwabach skrócony = niedosłuch odbiorczy, wydłużony = przewodzeniowy.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-043',
    text: 'Antygeny A i B układu AB0 występują na:',
    options: [
      { id: 'a', text: 'wyłącznie na powierzchni erytrocytów' },
      { id: 'b', text: 'wyłącznie na powierzchni leukocytów i płytek' },
      { id: 'c', text: 'erytrocytach, leukocytach, płytkach i wielu komórkach tkankowych' },
      { id: 'd', text: 'wyłącznie w osoczu jako antygeny rozpuszczalne' },
      { id: 'e', text: 'erytrocytach i w osoczu, ale nie na innych komórkach' }
    ],
    correctOptionId: 'c',
    explanation: '🅰️🅱️ Antygeny AB0 = glikoproteiny/glikolipidy obecne SZEROKO: erytrocyty, leukocyty, płytki, komórki nabłonkowe, śródbłonek, wydzieliny (u wydzielaczy). To odróżnia AB0 od Rh - antygeny Rh są TYLKO na erytrocytach!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-044',
    text: 'Zakres normy stężenia hemoglobiny we krwi u dorosłej kobiety nieciężarnej wynosi:',
    options: [
      { id: 'a', text: '14,0-18,0 g/dl' },
      { id: 'b', text: '11,0-14,0 g/dl' },
      { id: 'c', text: '10,0-12,0 g/dl' },
      { id: 'd', text: '12,0-16,0 g/dl' },
      { id: 'e', text: '13,5-17,5 g/dl' }
    ],
    correctOptionId: 'd',
    explanation: '🔴 Normy Hb: MĘŻCZYŹNI 14-18 g/dl, KOBIETY NIECIĘŻARNE 12-16 g/dl, KOBIETY CIĘŻARNE 11-14 g/dl. Różnica M/K wynika z: testosteronu (↑erytropoeza) i menstruacji (↓zapasy Fe).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-045',
    text: 'Aby obliczyć wartość MCHC należy:',
    options: [
      { id: 'a', text: 'podzielić stężenie hemoglobiny przez liczbę erytrocytów' },
      { id: 'b', text: 'podzielić wartość hematokrytu przez liczbę erytrocytów' },
      { id: 'c', text: 'podzielić stężenie hemoglobiny przez wartość hematokrytu' },
      { id: 'd', text: 'pomnożyć stężenie hemoglobiny przez wartość hematokrytu' },
      { id: 'e', text: 'podzielić liczbę erytrocytów przez stężenie hemoglobiny' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 Wskaźniki: MCV = HCT/RBC (objętość), MCH = Hb/RBC (masa), MCHC = Hb/HCT × 100 (stężenie Hb w krwinkach). MCHC to jedyny wskaźnik, który NIE zależy od liczby erytrocytów - tylko od Hb i HCT.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-046',
    text: 'Żółta elektroda kończynowa w klasycznym EKG jest umieszczona na:',
    options: [
      { id: 'a', text: 'prawym przedramieniu' },
      { id: 'b', text: 'lewym podudziu' },
      { id: 'c', text: 'prawym podudziu' },
      { id: 'd', text: 'lewym przedramieniu' },
      { id: 'e', text: 'lewym ramieniu powyżej łokcia' }
    ],
    correctOptionId: 'd',
    explanation: '📊 Elektrody EKG - "światła drogowe zgodnie z zegarem": 🔴 czerwona = PRAWA ręka, 🟡 żółta = LEWA ręka, 🟢 zielona = LEWA noga, ⚫ czarna = PRAWA noga. Żółta = L = Left arm = lewe przedramię.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-047',
    text: 'Zakres prawidłowych wartości OB u młodej zdrowej kobiety wynosi:',
    options: [
      { id: 'a', text: '1-20 mm/h' },
      { id: 'b', text: '1-15 mm/h' },
      { id: 'c', text: '1-10 mm/h' },
      { id: 'd', text: '1-30 mm/h' },
      { id: 'e', text: '1-5 mm/h' }
    ],
    correctOptionId: 'c',
    explanation: '🧪 OB - normy wg płci: MĘŻCZYŹNI 3-15 mm/h, KOBIETY 1-10 mm/h. Kobiety mają wyższe OB z powodu niższego HCT i zmian hormonalnych. OB rośnie z wiekiem u obu płci.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-048',
    text: 'Zespół QRS w elektrokardiogramie obrazuje:',
    options: [
      { id: 'a', text: 'repolaryzację mięśniówki komór serca' },
      { id: 'b', text: 'depolaryzację mięśniówki przedsionków serca' },
      { id: 'c', text: 'przewodzenie przez węzeł przedsionkowo-komorowy' },
      { id: 'd', text: 'repolaryzację mięśniówki przedsionków serca' },
      { id: 'e', text: 'depolaryzację mięśniówki komór serca' }
    ],
    correctOptionId: 'e',
    explanation: '📊 Elementy EKG: P = depolaryzacja przedsionków, QRS = DEPOLARYZACJA KOMÓR, T = repolaryzacja komór. Repolaryzacja przedsionków (Ta) jest maskowana przez QRS. Prawidłowy QRS: 60-100 ms.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-049',
    text: 'Prawidłowy odsetek limfocytów w leukogramie zdrowego dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '50-70%' },
      { id: 'b', text: '20-45%' },
      { id: 'c', text: '2-8%' },
      { id: 'd', text: '1-4%' },
      { id: 'e', text: '60-80%' }
    ],
    correctOptionId: 'b',
    explanation: '🔬 Leukogram: neutrofile 50-70%, LIMFOCYTY 20-45%, monocyty 2-8%, eozynofile 1-4%, bazofile 0-1%. Limfocyty to druga najliczniejsza populacja. U dzieci proporcje odwrócone (więcej limfocytów).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-050',
    text: 'Ciśnienie tętnicze 110/85 mmHg według nowej klasyfikacji należy uznać za:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'wysokie prawidłowe' },
      { id: 'e', text: 'izolowane nadciśnienie rozkurczowe' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 110/85: SBP 110 < 120 (niepodwyższone), ale DBP 85 jest w zakresie 70-89 (podwyższone). Klasyfikujemy wg WYŻSZEJ kategorii → PODWYŻSZONE. W starej klasyfikacji ESC to było "wysokie prawidłowe" (85-89 mmHg dla DBP). To "żółta lampka" - zalecana modyfikacja stylu życia!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-051',
    text: 'Drugi ton serca (S2) jest spowodowany:',
    options: [
      { id: 'a', text: 'zamknięciem zastawek przedsionkowo-komorowych' },
      { id: 'b', text: 'otwarciem zastawek półksiężycowatych' },
      { id: 'c', text: 'szybkim napełnianiem komór krwią' },
      { id: 'd', text: 'skurczem przedsionków' },
      { id: 'e', text: 'zamknięciem zastawek półksiężycowatych aorty i pnia płucnego' }
    ],
    correctOptionId: 'e',
    explanation: '🫀 Tony serca: S1 = zamknięcie zastawek AV (mitralna + trójdzielna) = początek skurczu, S2 = zamknięcie zastawek PÓŁKSIĘŻYCOWATYCH (aortalna + płucna) = początek rozkurczu. S2 jest krótszy i wyższy niż S1.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-053',
    text: 'Skrót VC w badaniu spirometrycznym oznacza:',
    options: [
      { id: 'a', text: 'objętość oddechową' },
      { id: 'b', text: 'czynnościową pojemność zalegającą' },
      { id: 'c', text: 'całkowitą pojemność płuc' },
      { id: 'd', text: 'pojemność życiową płuc' },
      { id: 'e', text: 'zapasową objętość wydechową' }
    ],
    correctOptionId: 'd',
    explanation: '🌬️ Skróty: VC (Vital Capacity) = POJEMNOŚĆ ŻYCIOWA = TV + IRV + ERV (~4,7 l). TV = objętość oddechowa, FRC = czynnościowa poj. zalegająca, TLC = całkowita pojemność płuc, ERV = zapasowa obj. wydechowa.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-054',
    text: 'W barwieniu metodą Pappenheima ziarnistości zasadochłonne (bazofilów) barwią się na kolor:',
    options: [
      { id: 'a', text: 'różowy' },
      { id: 'b', text: 'pomarańczowy' },
      { id: 'c', text: 'fioletowy do granatowego' },
      { id: 'd', text: 'niebieski jasny' },
      { id: 'e', text: 'czerwony' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 Barwienie MGG/Pappenheim - ziarnistości: BAZOFILE = fioletowe/granatowe (zasadochłonne = wiążą barwniki zasadowe), EOZYNOFILE = czerwone/pomarańczowe (kwasochłonne), NEUTROFILE = różowo-fioletowe (obojętnochłonne).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-056',
    text: 'Największą objętością/pojemnością w układzie oddechowym jest:',
    options: [
      { id: 'a', text: 'pojemność życiowa (VC)' },
      { id: 'b', text: 'całkowita pojemność płuc (TLC)' },
      { id: 'c', text: 'czynnościowa pojemność zalegająca (FRC)' },
      { id: 'd', text: 'pojemność wdechowa (IC)' },
      { id: 'e', text: 'zapasowa objętość wdechowa (IRV)' }
    ],
    correctOptionId: 'b',
    explanation: '🌬️ Hierarchia objętości: TLC (~6 l) > VC (~4,7 l) > FRC (~2,5 l) > IC (~3,5 l) > IRV (~3 l) > ERV (~1,5 l) > RV (~1,2 l) > TV (~0,5 l). TLC = VC + RV = wszystko co mieści się w płucach.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-057',
    text: 'Zakres normy krwinek białych (WBC) we krwi u dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '4-10 tys./mm³' },
      { id: 'b', text: '10-15 tys./mm³' },
      { id: 'c', text: '1-4 tys./mm³' },
      { id: 'd', text: '15-20 tys./mm³' },
      { id: 'e', text: '2-6 tys./mm³' }
    ],
    correctOptionId: 'a',
    explanation: '⚪ Norma WBC: 4-10 tys./mm³ (= 4-10 × 10⁹/l = G/l). <4 tys. = leukopenia, >10 tys. = leukocytoza. U noworodków norma wyższa (do 30 tys.). Fizjologiczna leukocytoza: wysiłek, stres, ciąża, posiłek.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-058',
    text: 'Przy standardowej prędkości przesuwu papieru EKG wynoszącej 25 mm/s, jedna mała kratka (1 mm) odpowiada czasowi:',
    options: [
      { id: 'a', text: '0,02 s (20 ms)' },
      { id: 'b', text: '0,04 s (40 ms)' },
      { id: 'c', text: '0,1 s (100 ms)' },
      { id: 'd', text: '0,2 s (200 ms)' },
      { id: 'e', text: '0,5 s (500 ms)' }
    ],
    correctOptionId: 'b',
    explanation: '📊 Przeliczniki EKG przy 25 mm/s: 1 mm (mała kratka) = 0,04 s = 40 ms, 5 mm (duża kratka) = 0,2 s = 200 ms. Przy 50 mm/s: 1 mm = 0,02 s. Ważne do oceny czasów trwania załamków i odstępów!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-059',
    text: 'Wskaźnik MCH oznacza:',
    options: [
      { id: 'a', text: 'średnie stężenie hemoglobiny w krwince czerwonej' },
      { id: 'b', text: 'średnią objętość krwinki czerwonej' },
      { id: 'c', text: 'średnią masę hemoglobiny w jednej krwince czerwonej' },
      { id: 'd', text: 'całkowitą masę hemoglobiny we krwi' },
      { id: 'e', text: 'procentową zawartość hemoglobiny w hematokrycie' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 MCH = Mean Corpuscular Hemoglobin = średnia MASA Hb w JEDNEJ krwince. Wzór: MCH = Hb/RBC. Norma: 27-31 pg. A = MCHC (stężenie), B = MCV (objętość). MCH↓ = hipochromia, MCH↑ = makrocytoza.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-060',
    text: 'Zakres normy MCHC (średniego stężenia hemoglobiny w krwince) wynosi:',
    options: [
      { id: 'a', text: '27-31 g/dl' },
      { id: 'b', text: '80-100 g/dl' },
      { id: 'c', text: '20-25 g/dl' },
      { id: 'd', text: '32-36 g/dl' },
      { id: 'e', text: '40-50 g/dl' }
    ],
    correctOptionId: 'd',
    explanation: '🔬 Normy wskaźników: MCV = 80-100 fl, MCH = 27-31 pg, MCHC = 32-36 g/dl (lub %). MCHC to najbardziej stały wskaźnik - rzadko przekracza 36 (bo Hb nie może być bardziej "upakowana"). MCHC↓ = hipochromia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-061',
    text: 'Do odruchów monosynaptycznych zalicza się:',
    options: [
      { id: 'a', text: 'odruch rogówkowy' },
      { id: 'b', text: 'odruch cofania kończyny' },
      { id: 'c', text: 'odruch źreniczny na światło' },
      { id: 'd', text: 'odruch kaszlowy' },
      { id: 'e', text: 'odruch rozciągowy (np. kolanowy)' }
    ],
    correctOptionId: 'e',
    explanation: '🧠 Odruchy MONOSYNAPTYCZNE = 1 synapsa (włókno Ia → motoneuron α) = tylko odruchy ROZCIĄGOWE (miotatyczne): kolanowy, Achillesa, bicepsa, tricepsa. Wszystkie inne (rogówkowy, cofania, źreniczny, kaszlowy) są WIELOSYNAPTYCZNE.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-063',
    text: 'Modyfikacja Korotkowa metody Riva-Rocci polega na:',
    options: [
      { id: 'a', text: 'użyciu dwóch mankietów jednocześnie' },
      { id: 'b', text: 'pomiarze ciśnienia na obu kończynach' },
      { id: 'c', text: 'użyciu elektronicznego czujnika ciśnienia' },
      { id: 'd', text: 'zastosowaniu mankietu na udzie zamiast ramieniu' },
      { id: 'e', text: 'zastosowaniu stetoskopu do osłuchiwania tonów nad tętnicą' }
    ],
    correctOptionId: 'e',
    explanation: '🩺 Historia pomiaru RR: RIVA-ROCCI (1896) = metoda palpacyjna (wyczuwanie tętna), KOROTKOW (1905) = OSŁUCHIWANIE tonów stetoskopem. Modyfikacja Korotkowa dodała osłuchiwanie - stąd nazwa "metoda Riva-Rocci w modyfikacji Korotkowa".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-064',
    text: 'Aparat Wrighta służy do pomiaru:',
    options: [
      { id: 'a', text: 'pojemności życiowej płuc' },
      { id: 'b', text: 'objętości zalegającej' },
      { id: 'c', text: 'szczytowego przepływu wydechowego (PEF)' },
      { id: 'd', text: 'czynnościowej pojemności zalegającej' },
      { id: 'e', text: 'całkowitej pojemności płuc' }
    ],
    correctOptionId: 'c',
    explanation: '🌬️ Aparat WRIGHTA (peak flow meter) = prosty pikflometr do pomiaru PEF (Peak Expiratory Flow = szczytowy przepływ wydechowy). Używany w domu przez astmatyków do monitorowania. Nie mierzy objętości statycznych!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-065',
    text: 'Zakres normy liczby krwinek czerwonych we krwi u dorosłej kobiety wynosi:',
    options: [
      { id: 'a', text: '4,5-5,5 mln/mm³' },
      { id: 'b', text: '3,5-5,2 mln/mm³' },
      { id: 'c', text: '5,0-6,0 mln/mm³' },
      { id: 'd', text: '2,5-4,0 mln/mm³' },
      { id: 'e', text: '4,2-5,4 mln/mm³' }
    ],
    correctOptionId: 'b',
    explanation: '🔴 Normy RBC: MĘŻCZYŹNI 4,2-5,4 mln/mm³, KOBIETY 3,5-5,2 mln/mm³. Kobiety mają niższe RBC (menstruacja, brak testosteronu). E = norma męska! Noworodki ~7 mln/mm³ (poliglobulia fizjologiczna).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-066',
    text: 'Receptorem pobudzanym podczas wywoływania odruchu źrenicznego na światło jest:',
    options: [
      { id: 'a', text: 'pręcik lub czopek siatkówki' },
      { id: 'b', text: 'komórka zwojowa siatkówki' },
      { id: 'c', text: 'receptor w mięśniu zwieraczu źrenicy' },
      { id: 'd', text: 'receptor w mięśniu rozwieraczu źrenicy' },
      { id: 'e', text: 'receptor w rogówce' }
    ],
    correctOptionId: 'a',
    explanation: '👁️ Odruch źreniczny - łuk: FOTORECEPTOR (pręcik/czopek) → komórka dwubiegunowa → komórka zwojowa → n. II → okolica przedpokrywowa → jądro E-W → n. III → zwieracz źrenicy. Receptor = fotoreceptor, nie komórka zwojowa (to neuron, nie receptor).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-067',
    text: 'Skrót PEF w badaniach czynnościowych układu oddechowego oznacza:',
    options: [
      { id: 'a', text: 'szczytowy przepływ wdechowy' },
      { id: 'b', text: 'przepływ końcowo-wydechowy' },
      { id: 'c', text: 'pojemność ekspiracyjną forsowną' },
      { id: 'd', text: 'szczytowy przepływ wydechowy' },
      { id: 'e', text: 'ciśnienie końcowo-wydechowe' }
    ],
    correctOptionId: 'd',
    explanation: '🌬️ PEF = Peak Expiratory Flow = SZCZYTOWY PRZEPŁYW WYDECHOWY. Maksymalny przepływ osiągany podczas forsownego wydechu. Norma zależna od płci, wieku, wzrostu (~400-700 l/min). PEF↓ w obturacji (astma, POChP).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-068',
    text: 'Zakres normy hematokrytu u dorosłej kobiety wynosi:',
    options: [
      { id: 'a', text: '40-54%' },
      { id: 'b', text: '30-35%' },
      { id: 'c', text: '37-47%' },
      { id: 'd', text: '50-60%' },
      { id: 'e', text: '25-32%' }
    ],
    correctOptionId: 'c',
    explanation: '🩸 Normy HCT: MĘŻCZYŹNI 40-54%, KOBIETY 37-47%. A = norma męska. HCT = % objętości krwi zajmowany przez erytrocyty. HCT↑ = poliglobulia lub odwodnienie, HCT↓ = niedokrwistość lub przewodnienie.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-069',
    text: 'Czarna elektroda kończynowa w klasycznym EKG jest zlokalizowana na:',
    options: [
      { id: 'a', text: 'lewym przedramieniu' },
      { id: 'b', text: 'prawym przedramieniu' },
      { id: 'c', text: 'lewym podudziu' },
      { id: 'd', text: 'klatce piersiowej w okolicy serca' },
      { id: 'e', text: 'prawym podudziu' }
    ],
    correctOptionId: 'e',
    explanation: '📊 Elektrody EKG: 🔴 czerwona = prawa ręka, 🟡 żółta = lewa ręka, 🟢 zielona = lewa noga, ⚫ CZARNA = PRAWA NOGA (uziemienie - nie uczestniczy w pomiarze, tylko redukuje zakłócenia).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-070',
    text: 'W jakim miejscu należy osłuchiwać zastawkę aorty?',
    options: [
      { id: 'a', text: 'II przestrzeń międzyżebrowa po stronie prawej przy mostku' },
      { id: 'b', text: 'II przestrzeń międzyżebrowa po stronie lewej przy mostku' },
      { id: 'c', text: 'IV przestrzeń międzyżebrowa po stronie prawej przy mostku' },
      { id: 'd', text: 'V przestrzeń międzyżebrowa w linii środkowo-obojczykowej lewej' },
      { id: 'e', text: 'IV przestrzeń międzyżebrowa po stronie lewej przy mostku' }
    ],
    correctOptionId: 'a',
    explanation: '🫀 Punkty osłuchiwania - "APT-M": AORTA = II PRAWA przy mostku, Płucna = II lewa, Trójdzielna = IV prawa, Mitralna = V lewa (koniuszek). A = płucna (częsty błąd - mylenie stron w II przestrzeni!).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-071',
    text: 'Tablice Ishihary służą do:',
    options: [
      { id: 'a', text: 'badania widzenia barwnego' },
      { id: 'b', text: 'badania ostrości wzroku' },
      { id: 'c', text: 'badania pola widzenia' },
      { id: 'd', text: 'badania widzenia przestrzennego' },
      { id: 'e', text: 'badania adaptacji do ciemności' }
    ],
    correctOptionId: 'a',
    explanation: '👁️ Tablice ISHIHARY = badanie WIDZENIA BARWNEGO (rozpoznawanie ślepoty barw). Tablice Snellena = ostrość wzroku, perymetr = pole widzenia, test Langa = widzenie przestrzenne.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-072',
    text: 'Odprowadzenia aVR, aVL i aVF w klasycznym EKG należą do odprowadzeń:',
    options: [
      { id: 'a', text: 'dwubiegunowych kończynowych' },
      { id: 'b', text: 'jednobiegunowych kończynowych wzmocnionych' },
      { id: 'c', text: 'jednobiegunowych przedsercowych' },
      { id: 'd', text: 'dwubiegunowych przedsercowych' },
      { id: 'e', text: 'przełykowych' }
    ],
    correctOptionId: 'b',
    explanation: '📊 Klasyfikacja odprowadzeń: I, II, III = dwubiegunowe kończynowe (Einthoven), aVR/aVL/aVF = JEDNOBIEGUNOWE KOŃCZYNOWE WZMOCNIONE (Goldberger), V1-V6 = jednobiegunowe przedsercowe (Wilson). "a" = augmented = wzmocnione.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-073',
    text: 'Zwiększenie odsetka eozynofilów w leukogramie ponad górną wartość zakresu normy nosi nazwę:',
    options: [
      { id: 'a', text: 'eozynopenia' },
      { id: 'b', text: 'bazofilia' },
      { id: 'c', text: 'eozynofilia' },
      { id: 'd', text: 'neutrofilia' },
      { id: 'e', text: 'monocytoza' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 Terminologia: ↑ = "-filia" lub "-cytoza", ↓ = "-penia". EOZYNOFILIA = ↑eozynofilów (>4%). Występuje w: alergiach, pasożytach, chorobach autoimmunologicznych. Eozynopenia = ↓eozynofilów.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-074',
    text: 'Wartość ciśnienia tętniczego rozkurczowego uznawana za NIEPODWYŻSZONE (wg nowej klasyfikacji) u dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '70-89 mmHg' },
      { id: 'b', text: '85-89 mmHg' },
      { id: 'c', text: '≥90 mmHg' },
      { id: 'd', text: '80-84 mmHg' },
      { id: 'e', text: '<70 mmHg' }
    ],
    correctOptionId: 'e',
    explanation: '🩺 NOWA KLASYFIKACJA 2024 dla DBP: 🟢 Niepodwyższone: <70 mmHg | ⚠️ Podwyższone: 70-89 mmHg | 🚨 Nadciśnienie: ≥90 mmHg. STARA klasyfikacja ESC: optymalne <80, prawidłowe 80-84, wysokie prawidłowe 85-89, nadciśnienie I° 90-99. Pytanie o "niepodwyższone" → <70 mmHg!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-075',
    text: 'Na jaki kolor barwią się jądra bazofilów w barwieniu metodą May-Grünwalda-Giemsy?',
    options: [
      { id: 'a', text: 'czerwony' },
      { id: 'b', text: 'niebieski jasny' },
      { id: 'c', text: 'pomarańczowy' },
      { id: 'd', text: 'różowy' },
      { id: 'e', text: 'fioletowy' }
    ],
    correctOptionId: 'e',
    explanation: '🔬 Barwienie MGG: JĄDRA wszystkich komórek barwią się na FIOLETOWO (chromatyna jest zasadochłonna). Ziarnistości różnią się: bazofile = fioletowe/granatowe, eozynofile = czerwone, neutrofile = różowo-fioletowe.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-076',
    text: 'Tętno jest to:',
    options: [
      { id: 'a', text: 'liczba skurczów serca na minutę' },
      { id: 'b', text: 'różnica między ciśnieniem skurczowym a rozkurczowym' },
      { id: 'c', text: 'objętość krwi przepływającej przez naczynie w jednostce czasu' },
      { id: 'd', text: 'siła z jaką krew uderza o ściany naczyń' },
      { id: 'e', text: 'fala ciśnieniowa rozprzestrzeniająca się wzdłuż ścian naczyń tętniczych' }
    ],
    correctOptionId: 'e',
    explanation: '💓 TĘTNO = FALA CIŚNIENIOWA rozprzestrzeniająca się wzdłuż ścian tętnic. Prędkość fali (~5-8 m/s) >> prędkość przepływu krwi (~0,5 m/s). B = częstość rytmu serca, C = ciśnienie tętna.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-077',
    text: 'Czynnik Rh jest to:',
    options: [
      { id: 'a', text: 'przeciwciało anty-D' },
      { id: 'b', text: 'antygen D' },
      { id: 'c', text: 'antygen A lub B' },
      { id: 'd', text: 'białko osocza' },
      { id: 'e', text: 'czynnik krzepnięcia' }
    ],
    correctOptionId: 'b',
    explanation: '🅰️ Czynnik Rh = ANTYGEN D na powierzchni erytrocytów. Rh+ = ma antygen D, Rh- = brak antygenu D. Przeciwciało anty-D powstaje dopiero PO ekspozycji na krew Rh+.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-078',
    text: 'Jakie przeciwciała z zakresu grup głównych występują fizjologicznie w osoczu osoby z grupą krwi 0 Rh(-)?',
    options: [
      { id: 'a', text: 'tylko anty-A' },
      { id: 'b', text: 'tylko anty-B' },
      { id: 'c', text: 'anty-A, anty-B i anty-D' },
      { id: 'd', text: 'anty-A i anty-B' },
      { id: 'e', text: 'brak przeciwciał' }
    ],
    correctOptionId: 'd',
    explanation: '🩸 Grupa 0 Rh(-): ma ANTY-A i ANTY-B (bo nie ma antygenów A ani B). NIE ma anty-D fizjologicznie! Przeciwciała anty-D powstają tylko po uczuleniu (transfuzja/ciąża).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-079',
    text: 'W jakim miejscu należy przyłożyć stroik podczas wykonywania próby Webera?',
    options: [
      { id: 'a', text: 'do wyrostka sutkowatego kości skroniowej' },
      { id: 'b', text: 'przed zewnętrznym otworem słuchowym' },
      { id: 'c', text: 'na czoło' },
      { id: 'd', text: 'za małżowiną uszną' },
      { id: 'e', text: 'do sklepienia czaszki (kość ciemieniowa, linia środkowa)' }
    ],
    correctOptionId: 'e',
    explanation: '👂 Próby stroikowe: WEBER = SKLEPIENIE CZASZKI (linia środkowa) - porównuje oba uszy, RINNE i SCHWABACH = wyrostek SUTKOWATY. Weber bada lateralizację dźwięku.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-081',
    text: 'Antygeny D z układu Rh występują:',
    options: [
      { id: 'a', text: 'na powierzchni krwinek czerwonych' },
      { id: 'b', text: 'w osoczu krwi' },
      { id: 'c', text: 'na powierzchni leukocytów' },
      { id: 'd', text: 'na powierzchni płytek krwi' },
      { id: 'e', text: 'na wszystkich komórkach jądrzastych' }
    ],
    correctOptionId: 'a',
    explanation: '🔴 Antygeny układu Rh występują TYLKO na ERYTROCYTACH! To odróżnia je od antygenów AB0, które są na wielu komórkach. Antygeny Rh to białka błonowe, nie ma ich w wydzielinach.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-086',
    text: 'Kiedy w organizmie powstaje przeciwciało anty-D?',
    options: [
      { id: 'a', text: 'jest obecne od urodzenia' },
      { id: 'b', text: 'powstaje w pierwszych miesiącach życia' },
      { id: 'c', text: 'po ekspozycji na krew z antygenem D (transfuzja lub ciąża)' },
      { id: 'd', text: 'po każdej transfuzji krwi' },
      { id: 'e', text: 'w odpowiedzi na infekcje bakteryjne' }
    ],
    correctOptionId: 'c',
    explanation: '🩸 Przeciwciała anty-D NIE są "naturalne". Powstają TYLKO po UCZULENIU: 1) Transfuzja krwi Rh+ osobie Rh-, 2) Ciąża (krew płodu Rh+ u matki Rh-). PIERWSZY kontakt nie daje reakcji, DRUGI może być katastrofalny!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-087',
    text: 'Do funkcji krwinek czerwonych NIE należy:',
    options: [
      { id: 'a', text: 'transport tlenu' },
      { id: 'b', text: 'transport CO₂' },
      { id: 'c', text: 'fagocytoza patogenów' },
      { id: 'd', text: 'buforowanie pH krwi' },
      { id: 'e', text: 'magazynowanie żelaza' }
    ],
    correctOptionId: 'c',
    explanation: '🔴 Funkcje ERYTROCYTÓW: transport O₂, transport CO₂, buforowanie (Hb), magazyn żelaza. FAGOCYTOZA to funkcja LEUKOCYTÓW (neutrofili, makrofagów)! Erytrocyty nie mają jądra ani organelli.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-088',
    text: 'Odprowadzenie w elektrokardiografii to:',
    options: [
      { id: 'a', text: 'pojedyncza elektroda na skórze pacjenta' },
      { id: 'b', text: 'zapis aktywności elektrycznej serca' },
      { id: 'c', text: 'przewód łączący pacjenta z aparatem' },
      { id: 'd', text: 'układ co najmniej 2 elektrod połączonych z elektrokardiografem' },
      { id: 'e', text: 'wzmacniacz sygnału elektrycznego' }
    ],
    correctOptionId: 'd',
    explanation: '📊 ODPROWADZENIE EKG = układ CO NAJMNIEJ 2 ELEKTROD połączonych z aparatem, rejestrujący różnicę potencjałów. Dwubiegunowe: 2 elektrody aktywne. Jednobiegunowe: 1 aktywna + punkt odniesienia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-090',
    text: 'Zakres prawidłowej liczby retikulocytów we krwi dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '5-15‰ (0,5-1,5%)' },
      { id: 'b', text: '15-25‰ (1,5-2,5%)' },
      { id: 'c', text: '1-3‰ (0,1-0,3%)' },
      { id: 'd', text: '25-50‰ (2,5-5%)' },
      { id: 'e', text: '50-100‰ (5-10%)' }
    ],
    correctOptionId: 'a',
    explanation: '🔴 Norma RETIKULOCYTÓW: 5-15‰ = 0,5-1,5%. Wskaźnik aktywności erytropoezy. ↑Retikulocytoza: po krwotoku, hemolizie, leczeniu niedokrwistości. ↓Retikulocytopenia: niedokrwistość aplastyczna.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-091',
    text: 'Oś widzenia to:',
    options: [
      { id: 'a', text: 'linia łącząca środek rogówki ze środkiem soczewki' },
      { id: 'b', text: 'linia prostopadła do płaszczyzny rogówki' },
      { id: 'c', text: 'linia łącząca środki krzywizn rogówki i soczewki' },
      { id: 'd', text: 'linia łącząca oglądany przedmiot ze środkiem plamki żółtej przez punkty kardynalne oka' },
      { id: 'e', text: 'kierunek padania promieni świetlnych na siatkówkę' }
    ],
    correctOptionId: 'd',
    explanation: '👁️ OŚ WIDZENIA = linia od oglądanego przedmiotu przez punkty kardynalne oka do PLAMKI ŻÓŁTEJ. OŚ OPTYCZNA = przez środki powierzchni łamiących. Oś widzenia ≠ oś optyczna (różnią się o ~5°).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-092',
    text: 'Aby przeliczyć stężenie hemoglobiny z g/dl na mmol/l należy pomnożyć przez:',
    options: [
      { id: 'a', text: '1,61' },
      { id: 'b', text: '10' },
      { id: 'c', text: '0,1' },
      { id: 'd', text: '2,5' },
      { id: 'e', text: '0,62' }
    ],
    correctOptionId: 'e',
    explanation: '🧮 Przeliczniki Hb: g/dl → mmol/l: ×0,62 | mmol/l → g/dl: ×1,61. Przykład: 15 g/dl × 0,62 = 9,3 mmol/l. Odwrotnie: 9,3 × 1,61 = 15 g/dl.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-094',
    text: 'Zakres normy liczby krwinek czerwonych we krwi u dorosłego mężczyzny wynosi:',
    options: [
      { id: 'a', text: '3,5-5,2 mln/mm³' },
      { id: 'b', text: '5,5-6,5 mln/mm³' },
      { id: 'c', text: '4,2-5,4 mln/mm³' },
      { id: 'd', text: '3,0-4,5 mln/mm³' },
      { id: 'e', text: '4,0-6,0 mln/mm³' }
    ],
    correctOptionId: 'c',
    explanation: '🔴 Normy RBC: MĘŻCZYŹNI 4,2-5,4 mln/mm³, KOBIETY 3,5-5,2 mln/mm³. Mężczyźni mają więcej dzięki testosteronowi i braku menstruacji. A = norma dla kobiet.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-095',
    text: 'Odruch bezwarunkowy to:',
    options: [
      { id: 'a', text: 'wyuczona reakcja na bodziec warunkowy' },
      { id: 'b', text: 'świadoma odpowiedź na bodziec zewnętrzny' },
      { id: 'c', text: 'stereotypowa, genetycznie uwarunkowana, nieuświadomiona reakcja efektora na bodziec wyzwolona przy udziale OUN' },
      { id: 'd', text: 'reakcja niezależna od układu nerwowego' },
      { id: 'e', text: 'odpowiedź tylko na bodźce bólowe' }
    ],
    correctOptionId: 'c',
    explanation: '🧠 ODRUCH BEZWARUNKOWY = wrodzona, STEREOTYPOWA, GENETYCZNIE uwarunkowana, NIEUŚWIADOMIONA reakcja efektora przy udziale OUN. Przykłady: kolanowy, źreniczny, ssania. WARUNKOWY = wyuczony (Pawłow).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-096',
    text: 'Zakres prawidłowego stężenia hemoglobiny we krwi dorosłego mężczyzny wynosi:',
    options: [
      { id: 'a', text: '12,0-16,0 g/dl' },
      { id: 'b', text: '11,0-14,0 g/dl' },
      { id: 'c', text: '10,0-13,0 g/dl' },
      { id: 'd', text: '13,5-18,0 g/dl' },
      { id: 'e', text: '15,0-20,0 g/dl' }
    ],
    correctOptionId: 'd',
    explanation: '🔴 Normy Hb: MĘŻCZYŹNI 13,5-18 g/dl (8,4-11,2 mmol/l), KOBIETY nieciężarne 12-16 g/dl, ciężarne 11-14 g/dl. A = kobiety nieciężarne, B = ciężarne.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-097',
    text: 'Pojemność życiowa płuc (VC) to:',
    options: [
      { id: 'a', text: 'objętość powietrza pozostająca w płucach po maksymalnym wydechu' },
      { id: 'b', text: 'maksymalna objętość powietrza jaką można usunąć z płuc podczas maksymalnego wydechu po maksymalnym wdechu' },
      { id: 'c', text: 'objętość powietrza wdychana podczas spokojnego oddechu' },
      { id: 'd', text: 'całkowita objętość powietrza w płucach' },
      { id: 'e', text: 'objętość powietrza w przestrzeni martwej' }
    ],
    correctOptionId: 'b',
    explanation: '🌬️ VC = POJEMNOŚĆ ŻYCIOWA = max objętość między max WDECHEM a max WYDECHEM = TV + IRV + ERV (~4,7 l). NIE zawiera RV! A = RV, C = TV, D = TLC.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-098',
    text: 'Odprowadzenie V2 w klasycznym EKG należy do odprowadzeń:',
    options: [
      { id: 'a', text: 'dwubiegunowych kończynowych' },
      { id: 'b', text: 'jednobiegunowych przedsercowych' },
      { id: 'c', text: 'jednobiegunowych kończynowych' },
      { id: 'd', text: 'dwubiegunowych przedsercowych' },
      { id: 'e', text: 'wzmocnionych kończynowych' }
    ],
    correctOptionId: 'b',
    explanation: '📊 V1-V6 = odprowadzenia JEDNOBIEGUNOWE PRZEDSERCOWE (Wilsona). Elektroda aktywna na klatce piersiowej, punkt odniesienia = centralna końcówka Wilsona. V2 = IV międzyżebrze, lewa strona mostka.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-099',
    text: 'Zwiększenie odsetka limfocytów w leukogramie ponad górną wartość normy nosi nazwę:',
    options: [
      { id: 'a', text: 'limfocytoza' },
      { id: 'b', text: 'limfopenia' },
      { id: 'c', text: 'leukocytoza' },
      { id: 'd', text: 'neutrofilia' },
      { id: 'e', text: 'monocytoza' }
    ],
    correctOptionId: 'a',
    explanation: '⚪ LIMFOCYTOZA = ↑limfocytów >45%. Przyczyny: infekcje wirusowe (EBV, CMV), białaczki limfatyczne. LIMFOPENIA = ↓<20%. Leukocytoza = ogólny wzrost WBC.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-100',
    text: 'W jakim miejscu należy badać uderzenie koniuszkowe serca (fizjologicznie)?',
    options: [
      { id: 'a', text: 'IV przestrzeń międzyżebrowa lewa przy mostku' },
      { id: 'b', text: 'II przestrzeń międzyżebrowa prawa przy mostku' },
      { id: 'c', text: 'VI przestrzeń międzyżebrowa lewa w linii pachowej przedniej' },
      { id: 'd', text: 'III przestrzeń międzyżebrowa lewa przy mostku' },
      { id: 'e', text: 'V przestrzeń międzyżebrowa lewa w linii środkowo-obojczykowej' }
    ],
    correctOptionId: 'e',
    explanation: '💓 Uderzenie koniuszkowe fizjologicznie: V PRZESTRZEŃ MIĘDZYŻEBROWA LEWA w linii ŚRODKOWO-OBOJCZYKOWEJ. Przesunięcie w lewo = powiększenie serca. Badamy palpacyjnie.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-101',
    text: 'Reguła Landsteinera mówi, że:',
    options: [
      { id: 'a', text: 'w osoczu mogą znajdować się tylko przeciwciała dla antygenów nieobecnych na własnych krwinkach' },
      { id: 'b', text: 'grupa krwi dziedziczy się autosomalnie dominująco' },
      { id: 'c', text: 'transfuzja krwi niezgodnej grupowo zawsze prowadzi do śmierci' },
      { id: 'd', text: 'antygeny grup krwi występują tylko na erytrocytach' },
      { id: 'e', text: 'przeciwciała grup krwi powstają tylko po transfuzji' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 REGUŁA LANDSTEINERA: w osoczu mogą być TYLKO przeciwciała, dla których ANTYGENY NIE występują na własnych krwinkach. Np. grupa A ma antygen A → w osoczu anty-B (nie anty-A!).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-102',
    text: 'Jakie przeciwciała występują fizjologicznie w osoczu osoby z grupą krwi B Rh(-)?',
    options: [
      { id: 'a', text: 'anty-B' },
      { id: 'b', text: 'anty-A i anty-B' },
      { id: 'c', text: 'anty-A' },
      { id: 'd', text: 'anty-D' },
      { id: 'e', text: 'anty-A i anty-D' }
    ],
    correctOptionId: 'c',
    explanation: '🅱️ Grupa B Rh(-): ma antygen B → w osoczu ANTY-A (reguła Landsteinera). NIE ma anty-D fizjologicznie. NIE ma anty-B (bo ma antygen B). "Masz B, więc masz anty-A".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-103',
    text: 'Odruch konsensualny to:',
    options: [
      { id: 'a', text: 'zwężenie źrenicy tylko po stronie oświetlanej' },
      { id: 'b', text: 'rozszerzenie źrenic w ciemności' },
      { id: 'c', text: 'zwężenie źrenicy przy patrzeniu na bliski przedmiot' },
      { id: 'd', text: 'odruchowe zwężenie obu źrenic gdy światło pada tylko na jedną z nich' },
      { id: 'e', text: 'nierówność źrenic' }
    ],
    correctOptionId: 'd',
    explanation: '👁️ ODRUCH KONSENSUALNY = zwężenie OBYDWU źrenic przy oświetleniu JEDNEGO oka. Droga przez jądra Edingera-Westphala jest OBUSTRONNA. Brak odruchu konsensualnego = uszkodzenie n. III po stronie nieoświetlanej.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-104',
    text: 'Pierwszy ton serca (S1) jest spowodowany:',
    options: [
      { id: 'a', text: 'zamknięciem zastawek półksiężycowatych' },
      { id: 'b', text: 'zamknięciem zastawek przedsionkowo-komorowych i drganiem strun ścięgnistych' },
      { id: 'c', text: 'szybkim napełnianiem komór' },
      { id: 'd', text: 'skurczem przedsionków' },
      { id: 'e', text: 'otwarciem zastawek przedsionkowo-komorowych' }
    ],
    correctOptionId: 'b',
    explanation: '🫀 TON I (S1) = zamknięcie zastawek AV (mitralna + trójdzielna) + drganie strun ścięgnistych i mm. brodawkowatych. Oznacza POCZĄTEK skurczu. Ton głuchy, niski: "LUB".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-105',
    text: 'Trzeci ton serca (S3) jest spowodowany:',
    options: [
      { id: 'a', text: 'zamknięciem zastawek półksiężycowatych' },
      { id: 'b', text: 'skurczem przedsionków' },
      { id: 'c', text: 'zamknięciem zastawek przedsionkowo-komorowych' },
      { id: 'd', text: 'szybkim wypełnieniem komór krwią napływającą z przedsionków' },
      { id: 'e', text: 'otwarciem zastawek półksiężycowatych' }
    ],
    correctOptionId: 'd',
    explanation: '🫀 TON III (S3) = faza SZYBKIEGO NAPEŁNIANIA komór. Fizjologiczny u młodych. U dorosłych >40 lat = PATOLOGICZNY ("galop komorowy") → niewydolność serca. TON IV = skurcz przedsionków.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-106',
    text: 'Prawidłowy czas krzepnięcia krwi metodą kropelkową wynosi:',
    options: [
      { id: 'a', text: '30 sekund - 1 minuta' },
      { id: 'b', text: '8-12 minut' },
      { id: 'c', text: '15-20 minut' },
      { id: 'd', text: 'poniżej 30 sekund' },
      { id: 'e', text: '2-6 minut' }
    ],
    correctOptionId: 'e',
    explanation: '🩸 Czas KRZEPNIĘCIA metodą kropelkową: 2-6 min. Nie mylić z czasem KRWAWIENIA (Duke): też 2-4 min, ale to co innego! Krzepnięcie = kaskada czynników osoczowych. Krwawienie = płytki + naczynia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-107',
    text: 'W jakim miejscu należy osłuchiwać zastawkę mitralną?',
    options: [
      { id: 'a', text: 'II przestrzeń międzyżebrowa prawa przy mostku' },
      { id: 'b', text: 'II przestrzeń międzyżebrowa lewa przy mostku' },
      { id: 'c', text: 'IV przestrzeń międzyżebrowa prawa przy mostku' },
      { id: 'd', text: 'V przestrzeń międzyżebrowa lewa przyśrodkowo od linii środkowo-obojczykowej' },
      { id: 'e', text: 'IV przestrzeń międzyżebrowa lewa przy mostku' }
    ],
    correctOptionId: 'd',
    explanation: '🫀 Punkty osłuchiwania "APT-M": Aorta II prawa, Płucna II lewa, Trójdzielna IV prawa, MITRALNA = V LEWA (koniuszek, przyśrodkowo od linii środkowo-obojczykowej).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-108',
    text: 'Oś elektryczna serca to:',
    options: [
      { id: 'a', text: 'anatomiczna oś długa serca' },
      { id: 'b', text: 'kierunek przepływu krwi przez serce' },
      { id: 'c', text: 'wypadkowy wektor depolaryzacji komór w płaszczyźnie czołowej' },
      { id: 'd', text: 'linia łącząca węzeł SA z węzłem AV' },
      { id: 'e', text: 'kierunek skurczu mięśnia sercowego' }
    ],
    correctOptionId: 'c',
    explanation: '📐 OŚ ELEKTRYCZNA = WYPADKOWY WEKTOR depolaryzacji KOMÓR w płaszczyźnie CZOŁOWEJ. Normogram: 0° do +90°. Oś elektryczna ≠ oś anatomiczna! Zależy od: położenia serca, przewagi komory, zaburzeń przewodzenia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-110',
    text: 'Receptorami pobudzonymi podczas badania odruchu kolanowego są:',
    options: [
      { id: 'a', text: 'nocyceptory' },
      { id: 'b', text: 'mechanoreceptory skóry' },
      { id: 'c', text: 'chemoreceptory' },
      { id: 'd', text: 'termoreceptory' },
      { id: 'e', text: 'proprioreceptory (wrzeciona mięśniowe)' }
    ],
    correctOptionId: 'e',
    explanation: '🦵 Odruch kolanowy = rozciągowy. Receptor = WRZECIONO MIĘŚNIOWE (proprioreceptor) w m. czworogłowym. Uderzenie → rozciągnięcie → pobudzenie wrzeciona → włókna Ia → motoneuron α → skurcz.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-111',
    text: 'Zakres normy MCH wynosi:',
    options: [
      { id: 'a', text: '32-36 pg' },
      { id: 'b', text: '80-100 pg' },
      { id: 'c', text: '27-31 pg' },
      { id: 'd', text: '15-20 pg' },
      { id: 'e', text: '40-50 pg' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 Normy: MCH 27-31 pg (masa), MCV 80-100 fl (objętość), MCHC 32-36 g/dl (stężenie). A = MCHC, B = MCV! MCH↓ = hipochromia, MCH↑ = makrocytoza.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-112',
    text: 'Miarą ostrości wzroku jest:',
    options: [
      { id: 'a', text: 'pole widzenia w stopniach' },
      { id: 'b', text: 'zdolność akomodacji oka' },
      { id: 'c', text: 'zdolność rozdzielcza oka (najmniejsza odległość kątowa ~1 minuta)' },
      { id: 'd', text: 'wrażliwość na światło' },
      { id: 'e', text: 'zdolność rozróżniania barw' }
    ],
    correctOptionId: 'c',
    explanation: '👁️ OSTROŚĆ WZROKU = ZDOLNOŚĆ ROZDZIELCZA = najmniejsza odległość KĄTOWA między punktami rozpoznawanymi jako oddzielne. Prawidłowo ~1 MINUTA KĄTOWA. Badamy tablicami Snellena.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-113',
    text: 'Dlaczego w klasycznym EKG nie jest widoczna repolaryzacja przedsionków?',
    options: [
      { id: 'a', text: 'przedsionki nie ulegają repolaryzacji' },
      { id: 'b', text: 'jest maskowana przez zespół QRS' },
      { id: 'c', text: 'repolaryzacja przedsionków jest zbyt wolna' },
      { id: 'd', text: 'elektrody są zbyt daleko od przedsionków' },
      { id: 'e', text: 'repolaryzacja zachodzi jednocześnie z depolaryzacją' }
    ],
    correctOptionId: 'b',
    explanation: '📊 Repolaryzacja przedsionków (załamek Ta) istnieje, ale jest MASKOWANA przez ZESPÓŁ QRS! Czasowo pokrywa się z depolaryzacją komór, a amplituda QRS jest większa. Widoczna przy bloku AV.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-114',
    text: 'W odprowadzeniu III klasycznego EKG elektroda dodatnia (+) znajduje się na:',
    options: [
      { id: 'a', text: 'lewym przedramieniu' },
      { id: 'b', text: 'prawym przedramieniu' },
      { id: 'c', text: 'prawym podudziu' },
      { id: 'd', text: 'lewym podudziu' },
      { id: 'e', text: 'klatce piersiowej' }
    ],
    correctOptionId: 'd',
    explanation: '📊 Odprowadzenia Einthovena: I = R(-) → L(+), II = R(-) → F(+), III = L(-) → F(+). W III: elektroda (+) na LEWEJ NODZE (F = foot = zielona), (-) na lewej ręce.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-117',
    text: 'Wysokość (amplituda) tętna zależna jest głównie od:',
    options: [
      { id: 'a', text: 'częstości akcji serca' },
      { id: 'b', text: 'ciśnienia rozkurczowego' },
      { id: 'c', text: 'lepkości krwi' },
      { id: 'd', text: 'długości naczyń' },
      { id: 'e', text: 'wielkości objętości wyrzutowej serca' }
    ],
    correctOptionId: 'e',
    explanation: '💓 WYSOKOŚĆ tętna = ciśnienie tętna (PP) ∝ OBJĘTOŚĆ WYRZUTOWA. Im więcej krwi wyrzuca serce, tym większa "fala". Tętno wysokie = niedomykalność aortalna. Tętno niskie = stenoza aortalna.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-118',
    text: 'Odstęp ST w EKG obrazuje:',
    options: [
      { id: 'a', text: 'okres od końca depolaryzacji komór do końca ich repolaryzacji' },
      { id: 'b', text: 'depolaryzację przedsionków' },
      { id: 'c', text: 'przewodzenie przedsionkowo-komorowe' },
      { id: 'd', text: 'depolaryzację komór' },
      { id: 'e', text: 'skurcz izowolumetryczny' }
    ],
    correctOptionId: 'a',
    explanation: '📊 ODSTĘP ST = od końca QRS do KOŃCA T = cała repolaryzacja komór. ODCINEK ST = od końca QRS do początku T = faza plateau. Uniesienie ST = zawał STEMI. Obniżenie ST = niedokrwienie.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-119',
    text: 'Wskaźnik Tiffeneau jest to:',
    options: [
      { id: 'a', text: 'procentowy stosunek FEV1 do pojemności życiowej (VC)' },
      { id: 'b', text: 'stosunek objętości zalegającej do TLC' },
      { id: 'c', text: 'maksymalny przepływ wydechowy' },
      { id: 'd', text: 'objętość oddechowa w spoczynku' },
      { id: 'e', text: 'czynnościowa pojemność zalegająca' }
    ],
    correctOptionId: 'a',
    explanation: '🌬️ TIFFENEAU = FEV1/VC × 100%. Norma 75-80%. <70% = OBTURACJA (astma, POChP). W restrykcji Tiffeneau N lub ↑. FEV1 = natężona objętość wydechowa 1-sekundowa.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-120',
    text: 'Gdzie należy umieścić żółtą elektrodę kończynową podczas wykonywania klasycznego badania EKG?',
    options: [
      { id: 'a', text: 'na prawym przedramieniu' },
      { id: 'b', text: 'na lewym podudziu' },
      { id: 'c', text: 'na prawym podudziu' },
      { id: 'd', text: 'na lewym przedramieniu' },
      { id: 'e', text: 'na klatce piersiowej' }
    ],
    correctOptionId: 'd',
    explanation: '📊 Elektrody: 🔴 czerwona = PRAWA ręka, 🟡 ŻÓŁTA = LEWA RĘKA (przedramię), 🟢 zielona = lewa noga, ⚫ czarna = prawa noga. Żółta = L = Left arm.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-121',
    text: 'Ostrość wzroku to (definicja):',
    options: [
      { id: 'a', text: 'zdolność widzenia odległych przedmiotów' },
      { id: 'b', text: 'zakres pola widzenia w stopniach' },
      { id: 'c', text: 'zdolność do rozpoznawania dwóch leżących blisko siebie punktów jako oddzielnych' },
      { id: 'd', text: 'zdolność akomodacji soczewki' },
      { id: 'e', text: 'zdolność adaptacji do ciemności' }
    ],
    correctOptionId: 'c',
    explanation: '👁️ OSTROŚĆ WZROKU = zdolność do rozpoznawania DWÓCH BLISKICH PUNKTÓW jako ODDZIELNYCH = zdolność rozdzielcza. Prawidłowo ~1 minuta kątowa. Mierzymy tablicami Snellena.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-122',
    text: 'Czas krwawienia zależy od:',
    options: [
      { id: 'a', text: 'liczby płytek krwi, ich funkcji i stanu ściany naczyń' },
      { id: 'b', text: 'stężenia fibrynogenu w osoczu' },
      { id: 'c', text: 'aktywności czynników krzepnięcia' },
      { id: 'd', text: 'stężenia protrombiny' },
      { id: 'e', text: 'poziomu witaminy K' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 Czas KRWAWIENIA = hemostaza PIERWOTNA: 1) PŁYTKI (liczba i funkcja), 2) NACZYNIA (ściana). NIE zależy od czynników krzepnięcia! Czas KRZEPNIĘCIA = hemostaza wtórna (czynniki osoczowe).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-123',
    text: 'Indeks/wskaźnik barwny krwi to:',
    options: [
      { id: 'a', text: 'stężenie hemoglobiny w g/dl' },
      { id: 'b', text: 'stosunek procentowej zawartości hemoglobiny do procentowej liczby erytrocytów' },
      { id: 'c', text: 'liczba erytrocytów w 1 mm³' },
      { id: 'd', text: 'wartość hematokrytu' },
      { id: 'e', text: 'średnia objętość krwinki' }
    ],
    correctOptionId: 'b',
    explanation: '🔴 WSKAŹNIK BARWNY = (%Hb) / (%RBC). Informuje o względnym stężeniu Hb w krwinkach. Norma 0,85-1,1. <0,85 = hipochromia, >1,1 = hiperchromia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-124',
    text: 'Wartość hematokrytu zależy od:',
    options: [
      { id: 'a', text: 'tylko liczby krwinek czerwonych' },
      { id: 'b', text: 'liczby krwinek, objętości krwinek i objętości osocza' },
      { id: 'c', text: 'stężenia hemoglobiny' },
      { id: 'd', text: 'ciśnienia osmotycznego osocza' },
      { id: 'e', text: 'lepkości krwi' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 HCT zależy od: 1) LICZBY krwinek (↑RBC → ↑HCT), 2) OBJĘTOŚCI krwinek (↑MCV → ↑HCT), 3) OBJĘTOŚCI OSOCZA (odwodnienie → ↓osocze → ↑HCT pozorny).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-125',
    text: 'Co oznacza skrót MCHC?',
    options: [
      { id: 'a', text: 'średnia objętość krwinki czerwonej' },
      { id: 'b', text: 'średnia masa hemoglobiny w krwince' },
      { id: 'c', text: 'średnie stężenie hemoglobiny w krwince czerwonej' },
      { id: 'd', text: 'całkowita masa hemoglobiny we krwi' },
      { id: 'e', text: 'minimalna zawartość hemoglobiny w krwince' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 MCHC = Mean Corpuscular Hemoglobin Concentration = ŚREDNIE STĘŻENIE Hb w krwince. Wzór: Hb/HCT × 100. Norma 32-36 g/dl. A = MCV, B = MCH.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-126',
    text: 'Zakres prawidłowej liczby płytek krwi u dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '150-400 tys./mm³' },
      { id: 'b', text: '50-100 tys./mm³' },
      { id: 'c', text: '500-800 tys./mm³' },
      { id: 'd', text: '10-50 tys./mm³' },
      { id: 'e', text: '1-2 mln/mm³' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 Norma PLT: 150-400 tys./mm³ (= 150-400 × 10⁹/l). <150 tys. = małopłytkowość, >400 tys. = nadpłytkowość. Krwawienia spontaniczne przy <20-30 tys.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-127',
    text: 'Jakie grupy krwi może mieć potomstwo rodziców z grupą B Rh(-)?',
    options: [
      { id: 'a', text: 'tylko B Rh(-)' },
      { id: 'b', text: 'B Rh(-) lub 0 Rh(-)' },
      { id: 'c', text: 'A, B, AB lub 0' },
      { id: 'd', text: 'B Rh(-) lub B Rh(+)' },
      { id: 'e', text: 'tylko 0 Rh(-)' }
    ],
    correctOptionId: 'b',
    explanation: '🧬 B Rh(-) × B Rh(-): Genotypy IᴮIᴮ lub IᴮIᵒ. Jeśli oboje IᴮIᵒ → potomstwo: B lub 0. Rh: dd × dd = tylko dd (Rh-). Możliwe: B Rh(-) lub 0 Rh(-).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-128',
    text: 'Prawidłowy odsetek eozynofilów w leukogramie zdrowego dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '2-4%' },
      { id: 'b', text: '10-15%' },
      { id: 'c', text: '20-45%' },
      { id: 'd', text: '50-70%' },
      { id: 'e', text: '0-1%' }
    ],
    correctOptionId: 'a',
    explanation: '🔬 Leukogram: neutrofile 50-70%, limfocyty 20-45%, monocyty 2-8%, EOZYNOFILE 2-4%, bazofile 0-1%. Eozynofilia >4% = alergia, pasożyty, choroby autoimmunologiczne.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-129',
    text: 'Prawidłowy odsetek neutrofilów w leukogramie zdrowego dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '20-45%' },
      { id: 'b', text: '2-8%' },
      { id: 'c', text: '0-1%' },
      { id: 'd', text: '80-90%' },
      { id: 'e', text: '60-70%' }
    ],
    correctOptionId: 'e',
    explanation: '🔬 NEUTROFILE = najliczniejsza populacja WBC: 60-70%. A = limfocyty, C = monocyty, D = bazofile. Neutrofilia = infekcje bakteryjne, stres, stany zapalne.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-130',
    text: 'Prawidłowy odsetek monocytów w leukogramie zdrowego dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '20-45%' },
      { id: 'b', text: '50-70%' },
      { id: 'c', text: '0-1%' },
      { id: 'd', text: '4-8%' },
      { id: 'e', text: '10-15%' }
    ],
    correctOptionId: 'd',
    explanation: '🔬 MONOCYTY: 4-8% (lub 2-8%). Prekursory makrofagów tkankowych. Monocytoza = przewlekłe infekcje, choroby autoimmunologiczne, nowotwory. A = limfocyty, B = neutrofile, C = bazofile.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-131',
    text: 'Wielkość pola widzenia zależy od:',
    options: [
      { id: 'a', text: 'rozmieszczenia receptorów na siatkówce, anatomii oka i ilości energii pochłoniętej przez siatkówkę' },
      { id: 'b', text: 'długości fali świetlnej' },
      { id: 'c', text: 'ostrości wzroku' },
      { id: 'd', text: 'średnicy źrenicy' },
      { id: 'e', text: 'zdolności akomodacji soczewki' }
    ],
    correctOptionId: 'a',
    explanation: '👁️ Pole widzenia zależy od: 1) rozmieszczenia receptorów, 2) anatomii oka (nos, brwi ograniczają), 3) ilości ENERGII. NIE zależy od długości fali! Największe dla bieli, najmniejsze dla zieleni.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-132',
    text: 'Cecha EKG (cechowanie) jest to:',
    options: [
      { id: 'a', text: 'prędkość przesuwu papieru' },
      { id: 'b', text: 'wychylenie od linii izoelektrycznej przyporządkowujące 1mV amplitudę 10mm' },
      { id: 'c', text: 'częstość rytmu serca' },
      { id: 'd', text: 'położenie osi elektrycznej serca' },
      { id: 'e', text: 'czas trwania zespołu QRS' }
    ],
    correctOptionId: 'b',
    explanation: '📊 CECHA EKG = wychylenie odpowiadające 1 mV → standardowo 10 mm. Służy do kalibracji. Można zmienić na 5 mm/mV lub 20 mm/mV. "Schodek" na początku zapisu.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-133',
    text: 'Receptorami pobudzanymi podczas wywoływania odruchu ze ścięgna Achillesa są:',
    options: [
      { id: 'a', text: 'receptory ścięgniste Golgiego' },
      { id: 'b', text: 'receptory pierścienno-spiralne we wrzecionach mięśniowych' },
      { id: 'c', text: 'nocyceptory' },
      { id: 'd', text: 'mechanoreceptory skóry' },
      { id: 'e', text: 'receptory kłębków szyjnych' }
    ],
    correctOptionId: 'b',
    explanation: '🦵 Odruchy rozciągowe - receptor = WRZECIONO MIĘŚNIOWE (zakończenia PIERŚCIENNO-SPIRALNE typu Ia). Receptory Golgiego pośredniczą w odruchu ODWROTNYM (hamującym).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-134',
    text: 'W LICZNIKU ułamka Rinniego wpisujemy:',
    options: [
      { id: 'a', text: 'czas przewodnictwa kostnego' },
      { id: 'b', text: 'różnicę czasów przewodnictwa' },
      { id: 'c', text: 'stosunek przewodnictw' },
      { id: 'd', text: 'czas przewodnictwa powietrznego' },
      { id: 'e', text: 'amplitudę dźwięku' }
    ],
    correctOptionId: 'd',
    explanation: '👂 Ułamek Rinniego = PP/PK (Powietrzne na górze, Kostne na dole). LICZNIK = czas przewodnictwa POWIETRZNEGO. Np. 60s/20s = Rinne (+).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-135',
    text: 'Czynnościowa pojemność zalegająca (FRC) jest to:',
    options: [
      { id: 'a', text: 'objętość powietrza po maksymalnym wydechu' },
      { id: 'b', text: 'maksymalna objętość powietrza w płucach' },
      { id: 'c', text: 'objętość wydychana podczas spokojnego oddechu' },
      { id: 'd', text: 'objętość przestrzeni martwej' },
      { id: 'e', text: 'objętość powietrza w płucach na koniec normalnego wydechu' }
    ],
    correctOptionId: 'e',
    explanation: '🌬️ FRC = powietrze w płucach po SPOKOJNYM WYDECHU = ERV + RV (~2,5 l). "Pozycja spoczynkowa" układu oddechowego. A = RV, B = TLC. FRC nie można zmierzyć spirometrem.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-136',
    text: 'Indeks/wskaźnik barwny krwi jest to:',
    options: [
      { id: 'a', text: 'stosunek procentowej zawartości Hb do procentowej liczby RBC' },
      { id: 'b', text: 'stężenie hemoglobiny w g/dl' },
      { id: 'c', text: 'liczba erytrocytów w 1 mm³' },
      { id: 'd', text: 'wartość hematokrytu' },
      { id: 'e', text: 'średnia objętość krwinki' }
    ],
    correctOptionId: 'a',
    explanation: '🔴 WSKAŹNIK BARWNY = (%Hb) / (%RBC). Norma 0,85-1,1. <0,85 = hipochromia, >1,1 = hiperchromia. Informuje o względnym stężeniu Hb w krwinkach.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-137',
    text: 'Wartość hematokrytu zależy od:',
    options: [
      { id: 'a', text: 'tylko liczby krwinek czerwonych' },
      { id: 'b', text: 'liczby krwinek, objętości krwinek i objętości osocza' },
      { id: 'c', text: 'stężenia hemoglobiny' },
      { id: 'd', text: 'ciśnienia osmotycznego osocza' },
      { id: 'e', text: 'lepkości krwi' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 HCT zależy od: 1) LICZBY krwinek, 2) OBJĘTOŚCI krwinek (MCV), 3) OBJĘTOŚCI OSOCZA. Odwodnienie → ↓osocze → ↑HCT pozorny.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-138',
    text: 'Do czynników przyspieszających OB NIE należy:',
    options: [
      { id: 'a', text: 'spadek stosunku albuminy/globuliny' },
      { id: 'b', text: 'wzrost stosunku lecytyna/cholesterol' },
      { id: 'c', text: 'zwiększenie liczby krwinek czerwonych' },
      { id: 'd', text: 'zwiększenie zawartości hemoglobiny w krwinkach' },
      { id: 'e', text: 'zmniejszenie liczby krwinek czerwonych' }
    ],
    correctOptionId: 'c',
    explanation: '🧪 PRZYSPIESZAJĄ OB: ↓albuminy/globuliny, ↑lecytyna/cholesterol, ↑Hb, ↓RBC. ZWIĘKSZENIE liczby RBC → SPOWALNIA OB (więcej krwinek = większy opór opadania).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-139',
    text: 'Jakie grupy krwi może mieć potomstwo rodziców z grupą B Rh(-)?',
    options: [
      { id: 'a', text: 'tylko B Rh(-)' },
      { id: 'b', text: 'A, B, AB lub 0' },
      { id: 'c', text: 'B Rh(-) lub B Rh(+)' },
      { id: 'd', text: 'B Rh(-) lub 0 Rh(-)' },
      { id: 'e', text: 'tylko 0 Rh(-)' }
    ],
    correctOptionId: 'd',
    explanation: '🧬 B Rh(-) × B Rh(-): Genotypy IᴮIᴮ lub IᴮIᵒ. Jeśli oboje IᴮIᵒ → B lub 0. Rh: dd × dd = tylko dd. Możliwe: B Rh(-) lub 0 Rh(-).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-140',
    text: 'Jakie przeciwciała występują fizjologicznie u osoby z grupą A Rh(-)?',
    options: [
      { id: 'a', text: 'anty-A' },
      { id: 'b', text: 'anty-A i anty-B' },
      { id: 'c', text: 'anty-D' },
      { id: 'd', text: 'anty-B i anty-D' },
      { id: 'e', text: 'anty-B' }
    ],
    correctOptionId: 'e',
    explanation: '🅰️ Grupa A Rh(-): ma antygen A → w osoczu ANTY-B (reguła Landsteinera). NIE ma anty-A ani anty-D fizjologicznie.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-142',
    text: 'Pojemność wdechowa (IC) to:',
    options: [
      { id: 'a', text: 'objętość wdychana podczas spokojnego oddechu' },
      { id: 'b', text: 'maksymalna objętość jaką można wdechnąć po spokojnym wydechu (TV + IRV)' },
      { id: 'c', text: 'maksymalna objętość płuc' },
      { id: 'd', text: 'objętość zalegająca plus ERV' },
      { id: 'e', text: 'pojemność życiowa minus RV' }
    ],
    correctOptionId: 'b',
    explanation: '🌬️ IC = POJEMNOŚĆ WDECHOWA = TV + IRV = ~3,5 l. Max objętość do WDECHNU od pozycji spoczynkowej. IC = VC - ERV = TLC - FRC.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },

  {
    id: 'physio-cx-144',
    text: 'Odstęp PQ w EKG obrazuje:',
    options: [
      { id: 'a', text: 'depolaryzację przedsionków oraz przewodzenie przez węzeł AV i pęczek Hisa' },
      { id: 'b', text: 'tylko depolaryzację przedsionków' },
      { id: 'c', text: 'depolaryzację komór' },
      { id: 'd', text: 'repolaryzację przedsionków' },
      { id: 'e', text: 'skurcz izowolumetryczny' }
    ],
    correctOptionId: 'a',
    explanation: '📊 ODSTĘP PQ = P + odcinek PQ = 0,12-0,20 s. Obejmuje: depolaryzację przedsionków + przewodzenie przez węzeł AV, pęczek Hisa, odnogi. Wydłużony = blok AV I°.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-151',
    text: 'Załamek T w EKG obrazuje:',
    options: [
      { id: 'a', text: 'depolaryzację komór' },
      { id: 'b', text: 'depolaryzację przedsionków' },
      { id: 'c', text: 'repolaryzację przedsionków' },
      { id: 'd', text: 'skurcz przedsionków' },
      { id: 'e', text: 'repolaryzację komór' }
    ],
    correctOptionId: 'e',
    explanation: '📊 Załamek T = REPOLARYZACJA KOMÓR. Prawidłowo dodatni w większości odprowadzeń. T ujemny = niedokrwienie. T szpiczasty = hiperkaliemia. T spłaszczony = hipokaliemia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-152',
    text: 'Załamek U w EKG:',
    options: [
      { id: 'a', text: 'zawsze jest obecny i obrazuje depolaryzację komór' },
      { id: 'b', text: 'obrazuje skurcz przedsionków' },
      { id: 'c', text: 'jest patologiczny i wymaga leczenia' },
      { id: 'd', text: 'nie zawsze występuje, prawdopodobnie repolaryzacja włókien Purkinjego' },
      { id: 'e', text: 'występuje tylko przy tachykardii' }
    ],
    correctOptionId: 'd',
    explanation: '📊 Załamek U - mały, ZA załamkiem T. NIE ZAWSZE występuje. Geneza: prawdopodobnie repolaryzacja włókien Purkinjego. WYSOKI U = HIPOKALIEMIA!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-154',
    text: 'Odstęp QT w EKG obrazuje:',
    options: [
      { id: 'a', text: 'tylko depolaryzację komór' },
      { id: 'b', text: 'tylko repolaryzację komór' },
      { id: 'c', text: 'przewodzenie przedsionkowo-komorowe' },
      { id: 'd', text: 'czas trwania skurczu przedsionków' },
      { id: 'e', text: 'depolaryzację i repolaryzację komór' }
    ],
    correctOptionId: 'e',
    explanation: '📊 Odstęp QT = QRS + ST + T = CAŁA aktywność elektryczna komór. Długi QT → ryzyko torsade de pointes. QTc >440-460 ms = wydłużony.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-155',
    text: 'Odstęp RR w EKG obrazuje:',
    options: [
      { id: 'a', text: 'czas depolaryzacji komór' },
      { id: 'b', text: 'czas repolaryzacji komór' },
      { id: 'c', text: 'czas trwania jednego cyklu serca' },
      { id: 'd', text: 'przewodzenie przez węzeł AV' },
      { id: 'e', text: 'okres refrakcji' }
    ],
    correctOptionId: 'c',
    explanation: '📊 RR = odległość między szczytami R = czas JEDNEGO CYKLU SERCA. HR 75/min → RR ~800 ms. HR = 60/RR(s). Różnica RR >0,16 s = arytmia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-156',
    text: 'Wartość ciśnienia skurczowego PODWYŻSZONEGO (wg nowej klasyfikacji) wynosi:',
    options: [
      { id: 'a', text: '<120 mmHg' },
      { id: 'b', text: '120-139 mmHg' },
      { id: 'c', text: '130-139 mmHg' },
      { id: 'd', text: '≥140 mmHg' },
      { id: 'e', text: '160-179 mmHg' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024 dla SBP: 🟢 Niepodwyższone: <120 mmHg | ⚠️ Podwyższone: 120-139 mmHg | 🚨 Nadciśnienie: ≥140 mmHg. STARA klasyfikacja ESC: optymalne <120, prawidłowe 120-129, wysokie prawidłowe 130-139, nadciśnienie I° 140-159, II° 160-179, III° ≥180. Nowa klasyfikacja jest prostsza - łączy stare "prawidłowe" i "wysokie prawidłowe" w jedną kategorię "podwyższone"!',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-157',
    text: 'Ośrodek odruchu ze ścięgna Achillesa zlokalizowany jest w:',
    options: [
      { id: 'a', text: 'segmentach L2-L4' },
      { id: 'b', text: 'segmentach C5-C6' },
      { id: 'c', text: 'segmentach Th8-Th10' },
      { id: 'd', text: 'segmentach S1-S2' },
      { id: 'e', text: 'rdzeniu przedłużonym' }
    ],
    correctOptionId: 'd',
    explanation: '🦵 Ośrodki: biceps C5-C6, triceps C6-C7, kolanowy L2-L4, ACHILLESA S1-S2. Odruch Achillesa = n. piszczelowy → m. trójgłowy łydki.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-158',
    text: 'Ośrodek odruchu z mięśnia dwugłowego ramienia zlokalizowany jest w:',
    options: [
      { id: 'a', text: 'segmentach C5-C6' },
      { id: 'b', text: 'segmentach C6-C7' },
      { id: 'c', text: 'segmentach L2-L4' },
      { id: 'd', text: 'segmentach S1-S2' },
      { id: 'e', text: 'segmentach Th1-Th2' }
    ],
    correctOptionId: 'a',
    explanation: '💪 Odruch z BICEPSA = C5-C6 (n. mięśniowo-skórny). Odruch z TRICEPSA = C6-C7. "5-6 zginamy, 6-7 prostujemy".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-159',
    text: 'Ośrodek odruchu z mięśnia trójgłowego ramienia zlokalizowany jest w:',
    options: [
      { id: 'a', text: 'segmentach C5-C6' },
      { id: 'b', text: 'segmentach L2-L4' },
      { id: 'c', text: 'segmentach S1-S2' },
      { id: 'd', text: 'segmentach C3-C4' },
      { id: 'e', text: 'segmentach C6-C7' }
    ],
    correctOptionId: 'e',
    explanation: '💪 Odruch z TRICEPSA = C6-C7 (głównie C7), n. promieniowy. Uderzenie w ścięgno → wyprost przedramienia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-160',
    text: 'Elektroda czynna (+) w odprowadzeniu III znajduje się na:',
    options: [
      { id: 'a', text: 'lewym przedramieniu' },
      { id: 'b', text: 'prawym przedramieniu' },
      { id: 'c', text: 'lewym podudziu' },
      { id: 'd', text: 'prawym podudziu' },
      { id: 'e', text: 'klatce piersiowej' }
    ],
    correctOptionId: 'c',
    explanation: '📊 Odprowadzenia Einthovena: I = L(+)-R(-), II = F(+)-R(-), III = F(+)-L(-). W III: (+) na LEWEJ NODZE (F = foot = zielona).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-161',
    text: 'Od czego zależy czas trwania odruchu?',
    options: [
      { id: 'a', text: 'od typu bodźca' },
      { id: 'b', text: 'od temperatury ciała' },
      { id: 'c', text: 'od wieku badanego' },
      { id: 'd', text: 'od liczby neuronów (synaps) w łuku odruchowym' },
      { id: 'e', text: 'od pory dnia' }
    ],
    correctOptionId: 'd',
    explanation: '🧠 Czas odruchu zależy od LICZBY SYNAPS. Każda synapsa = opóźnienie ~0,5 ms. Odruchy MONOSYNAPTYCZNE szybsze niż WIELOSYNAPTYCZNE.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-162',
    text: 'Charakterystyczne cechy przeciwciał w układzie Rh (vs AB0):',
    options: [
      { id: 'a', text: 'są obecne od urodzenia' },
      { id: 'b', text: 'przechodzą przez łożysko, są IgG, powstają po uczuleniu' },
      { id: 'c', text: 'są klasy IgM' },
      { id: 'd', text: 'nie przechodzą przez łożysko' },
      { id: 'e', text: 'aktywują dopełniacz silniej niż anty-A/B' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 Anty-Rh: IgG (małe, PRZECHODZĄ przez łożysko!), powstają PO UCZULENIU. Anty-AB0: IgM (duże, NIE przechodzą), są "naturalne".',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-163',
    text: 'Zakres częstotliwości dźwięków słyszalnych przez człowieka wynosi:',
    options: [
      { id: 'a', text: '20-200 Hz' },
      { id: 'b', text: '100-10000 Hz' },
      { id: 'c', text: '1000-50000 Hz' },
      { id: 'd', text: '16-20000 Hz' },
      { id: 'e', text: '50-5000 Hz' }
    ],
    correctOptionId: 'd',
    explanation: '👂 Słyszalność: 16 (20) - 20000 Hz. <16 Hz = infradźwięki, >20000 Hz = ultradźwięki. Największa czułość: 1000-4000 Hz (mowa).',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-165',
    text: 'Od czego zależy czas krzepnięcia (vs czas krwawienia)?',
    options: [
      { id: 'a', text: 'od osoczowych czynników krzepnięcia' },
      { id: 'b', text: 'od liczby płytek krwi' },
      { id: 'c', text: 'od stanu ściany naczyń' },
      { id: 'd', text: 'od czynnika von Willebranda' },
      { id: 'e', text: 'od funkcji płytek' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 Czas KRZEPNIĘCIA = czynniki OSOCZOWE (kaskada I-XIII). Czas KRWAWIENIA = PŁYTKI + NACZYNIA (hemostaza pierwotna). Wydłużone krzepnięcie = hemofilia.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-167',
    text: 'Stany fizjologiczne powodujące wzrost OB u mężczyzny:',
    options: [
      { id: 'a', text: 'intensywny wysiłek, obfity posiłek, gorąca kąpiel, stres' },
      { id: 'b', text: 'sen, odpoczynek' },
      { id: 'c', text: 'głodzenie, odwodnienie' },
      { id: 'd', text: 'hipotermia' },
      { id: 'e', text: 'nadmiar erytrocytów' }
    ],
    correctOptionId: 'a',
    explanation: '🧪 Fizjologiczny ↑OB: WYSIŁEK, POSIŁEK, GORĄCA KĄPIEL, STRES. Także: ciąża, miesiączka. OB↓ w: policytemii, sferocytozie.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-168',
    text: 'Odstęp QT w EKG zawiera elementy:',
    options: [
      { id: 'a', text: 'tylko zespół QRS' },
      { id: 'b', text: 'załamek P + zespół QRS' },
      { id: 'c', text: 'tylko załamek T' },
      { id: 'd', text: 'odcinek PQ + zespół QRS' },
      { id: 'e', text: 'zespół QRS + odcinek ST + załamek T' }
    ],
    correctOptionId: 'e',
    explanation: '📊 QT = od początku Q do końca T = QRS + ST + T = CAŁA aktywność komór (depolaryzacja + repolaryzacja). ~360-400 ms, zależy od HR.',
    topic: 'CX: Zaliczenie ćwiczeń'
  },
  {
    id: 'physio-cx-170',
    text: 'W jakiej fazie cyklu sercowego powstaje uderzenie koniuszkowe?',
    options: [
      { id: 'a', text: 'podczas rozkurczu izotonicznego' },
      { id: 'b', text: 'podczas szybkiego napełniania komór' },
      { id: 'c', text: 'podczas skurczu izotonicznego' },
      { id: 'd', text: 'podczas powolnego napełniania komór' },
      { id: 'e', text: 'podczas wyrzutu krwi' }
    ],
    correctOptionId: 'c',
    explanation: '💓 Uderzenie koniuszkowe = faza SKURCZU IZOTONICZNEGO. W następstwie wyrzutu krwi z komór dochodzi do obniżenia podstawy serca, rotacji oraz wypchnięcia koniuszka serca do przodu.',
    topic: 'CX: Zaliczenie ćwiczeń'
  }
];

// =============================================================================
// EXAM QUESTIONS - CONTINUED (071+)
// =============================================================================

const PHYSIO_EXAM_QUESTIONS_EXTRA: Question[] = [
  {
    id: 'physio-exam-071',
    text: 'Która z wymienionych cech NIE opisuje mięśnia sercowego?',
    options: [
      { id: 'a', text: 'zdolność do automatyzmu' },
      { id: 'b', text: 'obecność dysków wstawocznych' },
      { id: 'c', text: 'zdolność do skurczu tężcowego' },
      { id: 'd', text: 'długi okres refrakcji bezwzględnej' },
      { id: 'e', text: 'przewodzenie pobudzenia przez koneksyny' }
    ],
    correctOptionId: 'c',
    explanation: '🫀 Mięsień sercowy NIE może wejść w skurcz tężcowy ze względu na długi okres refrakcji (~250 ms), który trwa prawie cały czas skurczu. To mechanizm ochronny - serce musi się rozkurczyć, by napełnić się krwią!',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-072',
    text: 'Które stwierdzenie prawidłowo opisuje mięsień gładki?',
    options: [
      { id: 'a', text: 'kalmodulina wiąże jony Ca²⁺ i aktywuje MLCK' },
      { id: 'b', text: 'posiada wyraźnie zaznaczone sarkomery' },
      { id: 'c', text: 'potencjał spoczynkowy wynosi około -90 mV' },
      { id: 'd', text: 'troponina reguluje skurcz mięśnia' },
      { id: 'e', text: 'posiada rozbudowany układ T-tubul' }
    ],
    correctOptionId: 'a',
    explanation: '💪 Mięsień gładki = kalmodulina! W m. gładkim nie ma troponiny - Ca²⁺ wiąże się z kalmoduliną, która aktywuje kinazę lekkiego łańcucha miozyny (MLCK). Potencjał spoczynkowy to ok. -50 mV (nie -90 jak w szkieletowym). Brak sarkomerów i T-tubul.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-073',
    text: 'Kalcysekwestryna pełni funkcję:',
    options: [
      { id: 'a', text: 'pompy wapniowej w sarkolemmie' },
      { id: 'b', text: 'kanału wapniowego w T-tubulach' },
      { id: 'c', text: 'receptora rianodynowego w cytoplazmie' },
      { id: 'd', text: 'białka wiążącego Ca²⁺ w siateczce sarkoplazmatycznej' },
      { id: 'e', text: 'wymiennika Na⁺/Ca²⁺ w mitochondriach' }
    ],
    correctOptionId: 'd',
    explanation: '🧬 Kalcysekwestryna = "magazynier wapnia"! To białko w SR wiąże ~40-50 jonów Ca²⁺ na cząsteczkę, tworząc rezerwuar wapnia do skurczu. Dzięki niej SR może magazynować ogromne ilości Ca²⁺ bez wzrostu ciśnienia osmotycznego.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-074',
    text: 'Jasne prążki I w mięśniu szkieletowym zawierają:',
    options: [
      { id: 'a', text: 'tylko filamenty grube miozynowe' },
      { id: 'b', text: 'nakładające się filamenty aktynowe i miozynowe' },
      { id: 'c', text: 'linie M i białka zakotwiczające' },
      { id: 'd', text: 'głównie titinę i nebullinę' },
      { id: 'e', text: 'aktynę F, troponinę i tropomiozynę' }
    ],
    correctOptionId: 'e',
    explanation: '🔬 Prążek I = Izotropowy = jasny = tylko AKTYNA! Zawiera cienkie filamenty: aktynę F + kompleks regulatorowy (troponina TnC/TnI/TnT + tropomiozyna). Mnemotechnika: "I jak Individual actIn" - aktyna sama, bez miozyny.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-075',
    text: 'Depolaryzację błony mięśnia szkieletowego powoduje:',
    options: [
      { id: 'a', text: 'noradrenalina działająca na receptory β₂' },
      { id: 'b', text: 'acetylocholina działająca na receptory nikotynowe' },
      { id: 'c', text: 'adrenalina działająca na receptory α₁' },
      { id: 'd', text: 'serotonina działająca na receptory 5-HT₃' },
      { id: 'e', text: 'glutaminian działająca na receptory NMDA' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Płytka nerwowo-mięśniowa = ACh + receptor nikotynowy! ACh uwolniona z neuronu ruchowego wiąże się z nAChR (receptor jonotropowy), otwiera kanał Na⁺/K⁺ → depolaryzacja → potencjał płytki końcowej → skurcz.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-076',
    text: 'Część katalityczna pompy sodowo-potasowej to:',
    options: [
      { id: 'a', text: 'podjednostka β z aktywnością glikozydazową' },
      { id: 'b', text: 'podjednostka γ z aktywnością fosfatazową' },
      { id: 'c', text: 'podjednostka α z aktywnością ATP-azy' },
      { id: 'd', text: 'podjednostka δ z aktywnością kinazową' },
      { id: 'e', text: 'podjednostka ε z aktywnością transferazową' }
    ],
    correctOptionId: 'c',
    explanation: '🔋 Pompa Na⁺/K⁺-ATPaza: podjednostka α = katalityczna (hydrolizuje ATP, transportuje jony), podjednostka β = regulatorowa (dojrzewanie, kotwiczenie). 3 Na⁺ wypompowane, 2 K⁺ wpompowane na 1 ATP.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-077',
    text: 'Repolaryzacja neuronu jest spowodowana głównie przez:',
    options: [
      { id: 'a', text: 'odkomórkowy wypływ jonów potasowych' },
      { id: 'b', text: 'dokomórkowy napływ jonów wapniowych' },
      { id: 'c', text: 'dokomórkowy napływ jonów sodowych' },
      { id: 'd', text: 'dokomórkowy napływ jonów chlorkowych' },
      { id: 'e', text: 'odkomórkowy wypływ jonów magnezowych' }
    ],
    correctOptionId: 'a',
    explanation: '⚡ Repolaryzacja = wypływ K⁺! Po szczycie potencjału czynnościowego otwierają się kanały K⁺ zależne od napięcia → K⁺ wypływa zgodnie z gradientem → potencjał wraca do wartości spoczynkowej (a nawet poniżej = hiperpolaryzacja następcza).',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  // ============================================================================
  // S-2: HOMEOSTAZA. KREW.
  // ============================================================================
  {
    id: 'physio-exam-078',
    text: 'Prawidłowy zakres stężenia jonów Cl⁻ w osoczu wynosi:',
    options: [
      { id: 'a', text: '136-145 mmol/L' },
      { id: 'b', text: '22-26 mmol/L' },
      { id: 'c', text: '3,5-5,0 mmol/L' },
      { id: 'd', text: '98-108 mmol/L' },
      { id: 'e', text: '0,9-1,1 mmol/L' }
    ],
    correctOptionId: 'd',
    explanation: '🧪 Chlor w osoczu: 98-108 mmol/L. Mnemotechnika: "Chlor koło setki!" Inne wartości: A = Na⁺, B = HCO₃⁻, C = K⁺, E = Mg²⁺.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-079',
    text: 'Dobowy obrót wody w organizmie dorosłego człowieka wynosi około:',
    options: [
      { id: 'a', text: '0,5-1% masy ciała' },
      { id: 'b', text: '1-2% masy ciała' },
      { id: 'c', text: '8-10% masy ciała' },
      { id: 'd', text: '15-20% masy ciała' },
      { id: 'e', text: '3-5% masy ciała' }
    ],
    correctOptionId: 'e',
    explanation: '💧 Dobowy obrót wody = 3-5% masy ciała (czyli ok. 2-2,5 L przy 70 kg). To bilans: przyjęcie (napoje, pokarm, woda metaboliczna) = wydalenie (mocz, pot, oddech, kał).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-080',
    text: 'Prawidłowe ciśnienie osmotyczne osocza wynosi:',
    options: [
      { id: 'a', text: '285-300 mOsm/kg H₂O' },
      { id: 'b', text: '240-265 mOsm/kg H₂O' },
      { id: 'c', text: '180-220 mOsm/kg H₂O' },
      { id: 'd', text: '320-350 mOsm/kg H₂O' },
      { id: 'e', text: '380-420 mOsm/kg H₂O' }
    ],
    correctOptionId: 'a',
    explanation: '🌊 Osmolalność osocza = 285-300 mOsm/kg. Mnemotechnika: "Prawie 300!" Główne składniki: Na⁺ i aniony (~280), glukoza (~5), mocznik (~5).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-081',
    text: 'Bufor hemoglobinowy stanowi około:',
    options: [
      { id: 'a', text: '5% całkowitej pojemności buforowej krwi' },
      { id: 'b', text: '20% całkowitej pojemności buforowej krwi' },
      { id: 'c', text: '10% całkowitej pojemności buforowej krwi' },
      { id: 'd', text: '35% całkowitej pojemności buforowej krwi' },
      { id: 'e', text: '53% całkowitej pojemności buforowej krwi' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 Bufory krwi: wodorowęglanowy ~70%, hemoglobinowy ~20%, białkowy ~6%, fosforanowy ~4%. Reszta to bufory komórkowe. Mnemotechnika: "Hb = 1/5 = 20%".',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-082',
    text: 'Czas życia erytrocytów wynosi średnio:',
    options: [
      { id: 'a', text: '7-14 dni' },
      { id: 'b', text: '100-120 dni' },
      { id: 'c', text: '30-60 dni' },
      { id: 'd', text: '180-200 dni' },
      { id: 'e', text: '300-365 dni' }
    ],
    correctOptionId: 'b',
    explanation: '🔴 Erytrocyt żyje ~120 dni (4 miesiące). Po tym czasie jest fagocytowany w śledzionie. Mnemotechnika: "Krwinka czerwona = 4 pory roku... prawie" (120 dni ≈ 4 miesiące).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-083',
    text: 'Dominującą hemoglobiną u dorosłego człowieka jest:',
    options: [
      { id: 'a', text: 'hemoglobina F (płodowa)' },
      { id: 'b', text: 'hemoglobina A₂ (α₂δ₂)' },
      { id: 'c', text: 'hemoglobina S (sierpowata)' },
      { id: 'd', text: 'hemoglobina A₁ (α₂β₂)' },
      { id: 'e', text: 'methemoglobina (Fe³⁺)' }
    ],
    correctOptionId: 'd',
    explanation: '🩸 HbA₁ (α₂β₂) = 96-98% hemoglobiny dorosłego. HbA₂ (α₂δ₂) = 2-3%. HbF (α₂γ₂) = <1% (reszta z okresu płodowego, ma wyższe powinowactwo do O₂).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-084',
    text: 'Co hamuje erytropoezę?',
    options: [
      { id: 'a', text: 'erytropoetyna nerkowa' },
      { id: 'b', text: 'androgeny i testosteron' },
      { id: 'c', text: 'niedotlenienie tkanek' },
      { id: 'd', text: 'hormon wzrostu (GH)' },
      { id: 'e', text: 'estron i estradiol' }
    ],
    correctOptionId: 'e',
    explanation: '🔴 Estrogeny HAMUJĄ erytropoezę! Dlatego kobiety mają niższe Hb i Ht niż mężczyźni. Androgeny POBUDZAJĄ. EPO, hipoksja, GH → stymulują produkcję krwinek.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-085',
    text: 'Komórki NK (natural killer) NIE wykazują:',
    options: [
      { id: 'a', text: 'zdolności do odpowiedzi swoistej (antygenowo-specyficznej)' },
      { id: 'b', text: 'cytotoksyczności bez uprzedniej immunizacji' },
      { id: 'c', text: 'zdolności do rozpoznawania komórek pozbawionych MHC I' },
      { id: 'd', text: 'uwalniania perforyn i granzymów' },
      { id: 'e', text: 'cytotoksyczności zależnej od przeciwciał (ADCC)' }
    ],
    correctOptionId: 'a',
    explanation: '🛡️ NK = odporność WRODZONA, nieswoista! Nie mają receptorów TCR/BCR, nie rozpoznają specyficznych antygenów. Zabijają komórki bez MHC I ("missing self") poprzez perforyny/granzymy.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-086',
    text: 'Głównym enzymem odpowiedzialnym za fibrynolizę jest:',
    options: [
      { id: 'a', text: 'trombina aktywująca czynnik XIII' },
      { id: 'b', text: 'kalikreina aktywująca kininy' },
      { id: 'c', text: 'plazmina trawiąca fibrynę' },
      { id: 'd', text: 'elastaza neutrofilowa' },
      { id: 'e', text: 'metaloproteinaza MMP-9' }
    ],
    correctOptionId: 'c',
    explanation: '🔪 Fibrynoliza = PLAZMINA! tPA/uPA aktywują plazminogen → plazmina → trawi fibrynę na produkty degradacji (FDP, D-dimery). Mnemotechnika: "PLAZMina PLAZnuje fibrynę".',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-087',
    text: 'Za retrakcję skrzepu odpowiada głównie czynnik:',
    options: [
      { id: 'a', text: 'VIII (czynnik antyhemofilowy A)' },
      { id: 'b', text: 'XIII (czynnik stabilizujący fibrynę)' },
      { id: 'c', text: 'XII (czynnik Hagemana)' },
      { id: 'd', text: 'X (czynnik Stuarta-Prowera)' },
      { id: 'e', text: 'II (protrombina)' }
    ],
    correctOptionId: 'b',
    explanation: '🕸️ Czynnik XIII = transglutaminaza, sieciuje fibrynę (wiązania γ-γ) i umożliwia RETRAKCJĘ przez trombostenę płytkową. Mnemotechnika: "XIII = 13 = pechowa liczba dla skrzepu, bo go kurczy!"',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-088',
    text: 'Endogennym czynnikiem hamującym krzepnięcie jest:',
    options: [
      { id: 'a', text: 'witamina K' },
      { id: 'b', text: 'czynnik von Willebranda' },
      { id: 'c', text: 'tromboplastyna tkankowa' },
      { id: 'd', text: 'heparyna endogenna' },
      { id: 'e', text: 'tromboksan A₂' }
    ],
    correctOptionId: 'd',
    explanation: '🛑 Endogenne antykoagulanty: heparyna (z mastocytów, nasila AT-III), antytrombina III, białko C i S, TFPI. Witamina K i TF pobudzają krzepnięcie, vWF uczestniczy w adhezji płytek.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-089',
    text: 'Czop płytkowy stanowi element:',
    options: [
      { id: 'a', text: 'hemostazy wtórnej (osoczowej)' },
      { id: 'b', text: 'fibrynolizy pierwotnej' },
      { id: 'c', text: 'fibrynolizy wtórnej' },
      { id: 'd', text: 'retrakcji skrzepu' },
      { id: 'e', text: 'hemostazy pierwotnej (naczyniowo-płytkowej)' }
    ],
    correctOptionId: 'e',
    explanation: '🩹 Hemostaza PIERWOTNA (1-3 min): skurcz naczynia + czop płytkowy. Hemostaza WTÓRNA: kaskada krzepnięcia → fibryna wzmacnia czop. Mnemotechnika: "Pierwszy na miejscu = płytki!"',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-090',
    text: 'Konflikt serologiczny Rh występuje gdy:',
    options: [
      { id: 'a', text: 'matka jest Rh(+), a ojciec i dziecko Rh(-)' },
      { id: 'b', text: 'matka jest Rh(-), a ojciec i dziecko Rh(+)' },
      { id: 'c', text: 'matka i ojciec są Rh(+), a dziecko Rh(-)' },
      { id: 'd', text: 'matka i ojciec są Rh(-), a dziecko Rh(+)' },
      { id: 'e', text: 'matka, ojciec i dziecko są Rh(+)' }
    ],
    correctOptionId: 'b',
    explanation: '🤰 Konflikt Rh: matka Rh(-) immunizuje się krwinkami Rh(+) płodu → IgG anty-D przechodzą przez łożysko → hemoliza u dziecka. Profilaktyka: anty-D immunoglobulina.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-091',
    text: 'Limfocyty pre-T w grasicy wykazują ekspresję receptorów:',
    options: [
      { id: 'a', text: 'CD3, CD4, CD8' },
      { id: 'b', text: 'CD19, CD20, CD21' },
      { id: 'c', text: 'CD7, CD34, CD45' },
      { id: 'd', text: 'CD16, CD56, CD57' },
      { id: 'e', text: 'CD14, CD68, CD163' }
    ],
    correctOptionId: 'c',
    explanation: '🧬 Markery pre-T: CD7 (najwcześniejszy T), CD34 (komórki macierzyste), CD45 (wspólny leukocytarny). Dojrzałe T mają CD3+CD4+ lub CD3+CD8+. B-limfocyty = CD19/20/21, NK = CD16/56.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  // ============================================================================
  // S-3: UKŁAD NERWOWY.
  // ============================================================================
  {
    id: 'physio-exam-092',
    text: 'Planowanie złożonych ruchów dowolnych zachodzi głównie w:',
    options: [
      { id: 'a', text: 'korze ruchowej pierwszorzędowej (pole 4)' },
      { id: 'b', text: 'jądrach podstawy i wzgórzu' },
      { id: 'c', text: 'móżdżku i jądrze czerwiennym' },
      { id: 'd', text: 'korze przedczołowej i przedruchowej' },
      { id: 'e', text: 'rdzeniu przedłużonym i moście' }
    ],
    correctOptionId: 'd',
    explanation: '🧠 Planowanie ruchu = kora PRZEDCZOŁOWA + PRZEDRUCHOWA (pole 6). Kora ruchowa (pole 4) = wykonanie. Jądra podstawy = modulacja, móżdżek = koordynacja i korekcja błędów.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-093',
    text: 'Kotransmisja oznacza:',
    options: [
      { id: 'a', text: 'wydzielanie jednego neuroprzekaźnika z dwóch neuronów jednocześnie' },
      { id: 'b', text: 'przekazywanie sygnału przez synapsy elektryczne i chemiczne' },
      { id: 'c', text: 'równoczesne pobudzenie neuronów pre- i postsynaptycznych' },
      { id: 'd', text: 'transport zwrotny neuroprzekaźnika do zakończenia presynaptycznego' },
      { id: 'e', text: 'współwystępowanie i uwalnianie kilku przekaźników z jednego neuronu' }
    ],
    correctOptionId: 'e',
    explanation: '🔬 Kotransmisja = jeden neuron uwalnia KILKA przekaźników (np. ACh + VIP, NA + ATP + NPY). Wcześniej myślano "jeden neuron = jeden przekaźnik" (zasada Dale\'a) - nieprawda!',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-094',
    text: 'Czynnik wzrostu nerwów (NGF) zbudowany jest z:',
    options: [
      { id: 'a', text: 'jednego łańcucha polipeptydowego' },
      { id: 'b', text: '4 identycznych podjednostek' },
      { id: 'c', text: '2 łańcuchów ciężkich i 2 łańcuchów lekkich' },
      { id: 'd', text: '3 różnych podjednostek w proporcji 1:1:1' },
      { id: 'e', text: '2 łańcuchów α, 2 łańcuchów β i 2 łańcuchów γ' }
    ],
    correctOptionId: 'e',
    explanation: '🧬 NGF = α₂β₂γ₂ (7S NGF). Podjednostka β = biologicznie aktywna (wiąże receptor TrkA). α i γ = funkcje regulatorowe. Wspiera przeżycie neuronów czuciowych i współczulnych.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-095',
    text: 'Neurony gamma dynamiczne unerwiają:',
    options: [
      { id: 'a', text: 'włókna z woreczkiem jądrowym wrzecion mięśniowych' },
      { id: 'b', text: 'włókna pozatorebkowe mięśni szkieletowych' },
      { id: 'c', text: 'włókna z łańcuszkiem jądrowym wrzecion mięśniowych' },
      { id: 'd', text: 'narządy ścięgniste Golgiego' },
      { id: 'e', text: 'receptory czuciowe w skórze' }
    ],
    correctOptionId: 'a',
    explanation: '🎯 γ-dynamiczne → włókna z WORECZKIEM jądrowym (nuclear bag) = czułe na SZYBKOŚĆ rozciągania. γ-statyczne → włókna z łańcuszkiem (nuclear chain) = czułe na DŁUGOŚĆ.',
    topic: 'S-3: Układ nerwowy.'
  },
  // ============================================================================
  // S-4: RECEPTORY.
  // ============================================================================
  {
    id: 'physio-exam-096',
    text: 'Receptory metabotropowe charakteryzują się tym, że:',
    options: [
      { id: 'a', text: 'są kanałami jonowymi bramkowanymi ligandem' },
      { id: 'b', text: 'uruchamiają kaskadę biochemiczną i działają długotrwale' },
      { id: 'c', text: 'wywołują szybką, krótkotrwałą odpowiedź' },
      { id: 'd', text: 'zlokalizowane są wyłącznie w synapsach elektrycznych' },
      { id: 'e', text: 'nie wymagają białka G do przekazania sygnału' }
    ],
    correctOptionId: 'b',
    explanation: '🔄 Receptory metabotropowe = sprzężone z białkiem G → kaskada wtórnych przekaźników (cAMP, IP₃, DAG) → odpowiedź WOLNA ale DŁUGOTRWAŁA. Jonotropowe = szybkie i krótkie.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-097',
    text: 'Które stwierdzenie dotyczące progu słyszalności jest prawdziwe?',
    options: [
      { id: 'a', text: 'próg słyszalności jest jednakowy dla wszystkich częstotliwości' },
      { id: 'b', text: 'próg słyszalności rośnie wraz z wiekiem dla niskich częstotliwości' },
      { id: 'c', text: 'próg słyszalności dla częstotliwości 1000 Hz wynosi 0 dB' },
      { id: 'd', text: 'próg słyszalności określa natężenie wywołujące ból' },
      { id: 'e', text: 'próg słyszalności wynosi około 120 dB' }
    ],
    correctOptionId: 'c',
    explanation: '👂 0 dB = próg słyszalności (przy 1000-4000 Hz). Skala decybelowa jest tak skalibrowana, że 0 dB = najmniejsze słyszalne natężenie. ~120 dB = próg bólu. Z wiekiem rośnie próg dla WYSOKICH częstotliwości.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-098',
    text: 'Które stwierdzenie dotyczące widzenia jest FAŁSZYWE?',
    options: [
      { id: 'a', text: 'pręciki odpowiadają za widzenie skotopowe' },
      { id: 'b', text: 'czopki zawierają jodopsynę wrażliwą na różne długości fal' },
      { id: 'c', text: 'plamka ślepa nie zawiera fotoreceptorów' },
      { id: 'd', text: 'obrazy o częstotliwości powyżej 10 Hz są odbierane jako oddzielne' },
      { id: 'e', text: 'adaptacja do ciemności trwa około 30-40 minut' }
    ],
    correctOptionId: 'e',
    explanation: '👁️ Przyzwyczajenie do ciemności trwa ponad godzinę (wg Traczyka).',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-099',
    text: 'Receptory ścięgniste Golgiego przekazują informacje włóknami:',
    options: [
      { id: 'a', text: 'aferentnymi typu Ia' },
      { id: 'b', text: 'aferentnymi typu II' },
      { id: 'c', text: 'eferentnymi typu α' },
      { id: 'd', text: 'eferentnymi typu γ' },
      { id: 'e', text: 'aferentnymi typu Ib' }
    ],
    correctOptionId: 'e',
    explanation: '🎯 Receptory Golgiego = Ib! Wrzeciona mięśniowe = Ia (pierwotne, dynamiczne) + II (wtórne, statyczne). Mnemotechnika: "Golgi = Ib, bo wykrywa napIęcIe (tension) = Ib".',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-100',
    text: 'Odruchy trzewno-trzewne są inicjowane m.in. przez:',
    options: [
      { id: 'a', text: 'baroreceptory aorty i zatoki szyjnej' },
      { id: 'b', text: 'fotoreceptory siatkówki' },
      { id: 'c', text: 'proprioceptory mięśni szkieletowych' },
      { id: 'd', text: 'mechanoreceptory skóry' },
      { id: 'e', text: 'termoreceptory języka' }
    ],
    correctOptionId: 'a',
    explanation: '🔄 Odruchy trzewno-trzewne: z trzewi → do trzewi. Baroreceptory (tętnice) → ośrodki autonomiczne → serce, naczynia. Inne przykłady: pęcherzowo-pęcherzowy, żołądkowo-jelitowy.',
    topic: 'S-4: Receptory.'
  },
  // ============================================================================
  // S-5: UKŁAD ODDECHOWY.
  // ============================================================================
  {
    id: 'physio-exam-101',
    text: 'Czynnościowa pojemność zalegająca (FRC) to:',
    options: [
      { id: 'a', text: 'objętość powietrza pozostająca w płucach po spokojnym wydechu' },
      { id: 'b', text: 'objętość powietrza pozostająca w płucach po maksymalnym wydechu' },
      { id: 'c', text: 'objętość powietrza wydychana podczas natężonego wydechu' },
      { id: 'd', text: 'maksymalna objętość powietrza w płucach po głębokim wdechu' },
      { id: 'e', text: 'objętość powietrza wymieniana podczas spokojnego oddychania' }
    ],
    correctOptionId: 'a',
    explanation: '🫁 FRC = powietrze po SPOKOJNYM wydechu (ERV + RV ≈ 2,4 L). To punkt równowagi elastyczności płuc i klatki. Po MAX wydechu = objętość zalegająca (RV). Po MAX wdechu = TLC.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-102',
    text: 'Prawidłowa częstość oddechów u dorosłego w spoczynku wynosi:',
    options: [
      { id: 'a', text: '6-8 oddechów/min' },
      { id: 'b', text: '12-16 oddechów/min' },
      { id: 'c', text: '20-24 oddechów/min' },
      { id: 'd', text: '28-32 oddechów/min' },
      { id: 'e', text: '36-40 oddechów/min' }
    ],
    correctOptionId: 'b',
    explanation: '🫁 Eupnea (spokojny oddech) = 12-16/min u dorosłego. TV ~500 ml × 14/min = MV ~7 L/min. Noworodek = 40-60/min, dzieci = 20-30/min.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-103',
    text: 'Transport CO₂ rozpuszczonego fizycznie w osoczu stanowi:',
    options: [
      { id: 'a', text: 'około 6% całkowitego transportu CO₂' },
      { id: 'b', text: 'około 23% całkowitego transportu CO₂' },
      { id: 'c', text: 'około 50% całkowitego transportu CO₂' },
      { id: 'd', text: 'około 70% całkowitego transportu CO₂' },
      { id: 'e', text: 'około 90% całkowitego transportu CO₂' }
    ],
    correctOptionId: 'a',
    explanation: '💨 Transport CO₂: ~70% jako HCO₃⁻ (w osoczu), ~23% jako karbaminohemoglobina (HbCO₂), ~6-7% rozpuszczony fizycznie. Mnemotechnika: "6-23-70" jak data!',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-104',
    text: 'Gazy oddechowe są transportowane przez błonę pęcherzykowo-włośniczkową:',
    options: [
      { id: 'a', text: 'wyłącznie przez transport aktywny' },
      { id: 'b', text: 'przez kanały jonowe bramkowane napięciem' },
      { id: 'c', text: 'zgodnie z gradientem prężności (dyfuzja bierna)' },
      { id: 'd', text: 'przy udziale białek nośnikowych' },
      { id: 'e', text: 'przeciw gradientowi stężeń' }
    ],
    correctOptionId: 'c',
    explanation: '🔄 Dyfuzja gazów = zgodnie z GRADIENTEM PRĘŻNOŚCI (ciśnienia parcjalnego)! O₂: pęcherzyki (100 mmHg) → krew (40 mmHg). CO₂: krew (46 mmHg) → pęcherzyki (40 mmHg). Prawo Ficka.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-105',
    text: 'Przesunięcie krzywej dysocjacji hemoglobiny w LEWO powoduje:',
    options: [
      { id: 'a', text: 'wzrost temperatury ciała' },
      { id: 'b', text: 'spadek pH krwi (kwasica)' },
      { id: 'c', text: 'wzrost stężenia 2,3-DPG' },
      { id: 'd', text: 'wzrost stężenia CO w hemoglobinie' },
      { id: 'e', text: 'spadek pCO₂ (hipokapnia)' }
    ],
    correctOptionId: 'e',
    explanation: '⬅️ W LEWO = większe powinowactwo Hb do O₂ (trudniej oddaje): ↓pCO₂, ↓temp, ↑pH (zasadowica), ↓2,3-DPG, HbF. W PRAWO = efekt Bohra (łatwiej oddaje O₂ tkankom).',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-106',
    text: 'Wynik gazometrii: pH 7,40, pCO₂ 48 mmHg, HCO₃⁻ 29 mmol/L wskazuje na:',
    options: [
      { id: 'a', text: 'ostrą kwasicę oddechową' },
      { id: 'b', text: 'ostrą zasadowicę metaboliczną' },
      { id: 'c', text: 'wyrównaną zasadowicę oddechową' },
      { id: 'd', text: 'wyrównaną (skompensowaną) kwasicę oddechową' },
      { id: 'e', text: 'mieszane zaburzenie kwasowo-zasadowe' }
    ],
    correctOptionId: 'd',
    explanation: '📊 pH 7,40 (N), pCO₂↑ (>45), HCO₃⁻↑ (>26). Podwyższone CO₂ = kwasica ODDECHOWA. Ale pH prawidłowe, bo nerki skompensowały przez ↑HCO₃⁻. Skompensowana!',
    topic: 'S-5: Układ oddechowy.'
  },
  // ============================================================================
  // S-6: UKŁAD KRĄŻENIA.
  // ============================================================================
  {
    id: 'physio-exam-107',
    text: 'Ciśnienie tętnicze 120/80 mmHg klasyfikuje się jako:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'optymalne' },
      { id: 'd', text: 'nadciśnienie tętnicze' },
      { id: 'e', text: 'prawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 120/80: SBP 120 jest w zakresie 120-139 (podwyższone), DBP 80 jest w zakresie 70-89 (podwyższone). Oba parametry = PODWYŻSZONE. W starej klasyfikacji ESC 120/80 było na granicy "optymalnego" (<120/80), ale nowa klasyfikacja jest bardziej restrykcyjna!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-108',
    text: 'Ciśnienie tętnicze 110/80 mmHg klasyfikuje się jako:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'prawidłowe' },
      { id: 'e', text: 'optymalne' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 110/80: SBP 110 < 120 (niepodwyższone), ale DBP 80 jest w zakresie 70-89 (podwyższone). Klasyfikujemy wg WYŻSZEJ kategorii → PODWYŻSZONE. W starej klasyfikacji ESC to było "prawidłowe" lub nawet "optymalne".',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-109',
    text: 'Odruch Franka-Starlinga wywołuje efekt:',
    options: [
      { id: 'a', text: 'chronotropowy dodatni' },
      { id: 'b', text: 'inotropowy dodatni' },
      { id: 'c', text: 'dromotropowy ujemny' },
      { id: 'd', text: 'batmotropowy ujemny' },
      { id: 'e', text: 'luzitropowy dodatni' }
    ],
    correctOptionId: 'b',
    explanation: '💪 Prawo F-S: ↑rozciągnięcie (preload) → ↑siła skurczu = efekt INOTROPOWY(+). Mechanizm wewnątrzsercowy, niezależny od nerwów. "Im bardziej rozciągnięte, tym mocniej uderzy!"',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-110',
    text: 'Przepływ krwi przez nerki stanowi około:',
    options: [
      { id: 'a', text: '5% pojemności minutowej serca' },
      { id: 'b', text: '10% pojemności minutowej serca' },
      { id: 'c', text: '35% pojemności minutowej serca' },
      { id: 'd', text: '50% pojemności minutowej serca' },
      { id: 'e', text: '20% pojemności minutowej serca' }
    ],
    correctOptionId: 'e',
    explanation: '🫘 Nerki = ~20% CO (≈1200 ml/min przy CO 5-6 L). To DUŻO jak na 0,5% masy ciała! Potrzebne do filtracji (GFR ~120 ml/min). Mózg = 15%, wątroba = 25%, mięśnie (spocz.) = 15%.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-111',
    text: 'Cechą charakterystyczną kanałów f w sercu jest:',
    options: [
      { id: 'a', text: 'aktywacja podczas hiperpolaryzacji błony' },
      { id: 'b', text: 'aktywacja przez depolaryzację błony' },
      { id: 'c', text: 'selektywna przepuszczalność dla jonów Ca²⁺' },
      { id: 'd', text: 'lokalizacja wyłącznie w mięśniówce roboczej' },
      { id: 'e', text: 'blokowanie przez tetrodotoksynę' }
    ],
    correctOptionId: 'a',
    explanation: '⚡ Kanały f (funny/HCN) = aktywne w HIPERPOLARYZACJI! To paradoks - większość kanałów otwiera się przy depolaryzacji. Kanały f przepuszczają Na⁺/K⁺ → powolna depolaryzacja rozkurczowa → automatyzm.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-112',
    text: 'Co NIE wykazuje działania chronotropowego dodatniego?',
    options: [
      { id: 'a', text: 'adrenalina przez receptory β₁' },
      { id: 'b', text: 'noradrenalina przez receptory β₁' },
      { id: 'c', text: 'tyroksyna (T4) i trijodotyronina (T3)' },
      { id: 'd', text: 'gorączka i podwyższona temperatura ciała' },
      { id: 'e', text: 'peptyd natriuretyczny typu A (ANP)' }
    ],
    correctOptionId: 'e',
    explanation: '🫀 ANP = z przedsionków przy ich rozciągnięciu → natriureza, diureza, rozkurcz naczyń, HAMUJE układ współczulny i RAAS. NIE przyspiesza serca! Katecholaminy, hormony tarczycy, gorączka → tachykardia.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-113',
    text: 'Odruch Bainbridge\'a jest inicjowany przez receptory zlokalizowane w:',
    options: [
      { id: 'a', text: 'lewym przedsionku serca' },
      { id: 'b', text: 'łuku aorty' },
      { id: 'c', text: 'prawym przedsionku serca' },
      { id: 'd', text: 'zatoce szyjnej' },
      { id: 'e', text: 'komorach serca' }
    ],
    correctOptionId: 'c',
    explanation: '🫀 Odruch Bainbridge\'a: ↑ciśnienie w PRAWYM przedsionku → ↑HR (tachykardia). Chroni przed zastojem żylnym. Receptory rozciągania w PP → n. błędny → ośrodek naczynioruchowy.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-114',
    text: 'Podczas skurczu izotonicznego mięśnia sercowego:',
    options: [
      { id: 'a', text: 'ciśnienie rośnie, objętość pozostaje stała' },
      { id: 'b', text: 'ciśnienie i objętość rosną jednocześnie' },
      { id: 'c', text: 'ciśnienie maleje, objętość komory rośnie' },
      { id: 'd', text: 'ciśnienie rośnie, objętość komory maleje' },
      { id: 'e', text: 'ciśnienie i objętość pozostają stałe' }
    ],
    correctOptionId: 'd',
    explanation: '💓 Faza wyrzutu (skurcz izotoniczny): otwarte zastawki półksiężycowate, krew wypływa → objętość↓, ciśnienie utrzymane (lub lekko rośnie). Skurcz izowolumetryczny = ciśnienie↑, objętość const.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-115',
    text: 'Szybkość przewodzenia impulsu w pęczku Hisa wynosi:',
    options: [
      { id: 'a', text: '0,02-0,05 m/s' },
      { id: 'b', text: '0,3-0,5 m/s' },
      { id: 'c', text: '1,0-1,5 m/s' },
      { id: 'd', text: '2,5-4,0 m/s' },
      { id: 'e', text: '5,0-7,0 m/s' }
    ],
    correctOptionId: 'd',
    explanation: '⚡ Szybkość przewodzenia w sercu: węzeł SA ~0,05 m/s, węzeł AV ~0,02-0,05 m/s (opóźnienie!), pęczek Hisa + włókna Purkinjego = 2,5-4 m/s (najszybsze w sercu!).',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-116',
    text: 'Faza 3 potencjału czynnościowego mięśniówki roboczej serca odpowiada:',
    options: [
      { id: 'a', text: 'szybkiej depolaryzacji przez napływ Na⁺' },
      { id: 'b', text: 'repolaryzacji przez odkomórkowy wypływ K⁺' },
      { id: 'c', text: 'fazie plateau przez napływ Ca²⁺' },
      { id: 'd', text: 'hiperpolaryzacji następczej' },
      { id: 'e', text: 'wolnej depolaryzacji rozkurczowej' }
    ],
    correctOptionId: 'b',
    explanation: '📈 Fazy potencjału serca: 0 = szybka depolaryzacja (Na⁺), 1 = wczesna repolaryzacja, 2 = plateau (Ca²⁺ wpływ = K⁺ wypływ), 3 = REPOLARYZACJA (wypływ K⁺), 4 = spoczynek.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-117',
    text: 'Co powoduje repolaryzację kardiomiocytów?',
    options: [
      { id: 'a', text: 'dokomórkowy napływ jonów sodowych' },
      { id: 'b', text: 'dokomórkowy napływ jonów wapniowych' },
      { id: 'c', text: 'aktywacja pompy Na⁺/K⁺-ATPazy' },
      { id: 'd', text: 'dokomórkowy napływ jonów chlorkowych' },
      { id: 'e', text: 'odkomórkowy wypływ jonów potasowych' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ Repolaryzacja = wypływ K⁺! Otwierają się kanały potasowe (Ito, IKr, IKs, IK1) → K⁺ wypływa → potencjał wraca do ujemnego. Dotyczy zarówno neuronów, jak i kardiomiocytów.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-118',
    text: 'Który czynnik NIE działa skurczowo na mięśniówkę naczyń?',
    options: [
      { id: 'a', text: 'angiotensyna II' },
      { id: 'b', text: 'wazopresyna (ADH)' },
      { id: 'c', text: 'bradykinina' },
      { id: 'd', text: 'endotelina-1' },
      { id: 'e', text: 'tromboksan A₂' }
    ],
    correctOptionId: 'c',
    explanation: '🔴 Bradykinina = ROZSZERZA naczynia! Działa przez NO i prostacyklinę z endotelium. Kurcząco działają: AT-II, ADH, ET-1, TXA₂, noradrenalina. Mnemotechnika: "Brady-relaks".',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-119',
    text: 'Wazopresyna (ADH) kurczy mięśnie gładkie naczyń poprzez receptory:',
    options: [
      { id: 'a', text: 'V₁ₐ' },
      { id: 'b', text: 'V₁ᵦ' },
      { id: 'c', text: 'V₂' },
      { id: 'd', text: 'V₃' },
      { id: 'e', text: 'OT (oksytocynowe)' }
    ],
    correctOptionId: 'a',
    explanation: '💉 Receptory wazopresyny: V₁ₐ = naczynia (skurcz przez IP₃/Ca²⁺), V₁ᵦ = przysadka (ACTH), V₂ = nerki (akwaporyny, antydiureza przez cAMP). Mnemotechnika: "V1A = Arteries".',
    topic: 'S-6: Układ krążenia.'
  },
  // ============================================================================
  // S-7: UKŁAD WYDALNICZY.
  // ============================================================================
  {
    id: 'physio-exam-120',
    text: 'Aparat przykłębuszkowy wydziela:',
    options: [
      { id: 'a', text: 'aldosteron' },
      { id: 'b', text: 'reninę' },
      { id: 'c', text: 'angiotensynę II' },
      { id: 'd', text: 'erytropoetynę' },
      { id: 'e', text: 'wazopresynę' }
    ],
    correctOptionId: 'b',
    explanation: '🫘 Aparat przykłębuszkowy = komórki ziarniste wydzielają RENINĘ (enzym, nie hormon!). Renina → angiotensynogen → AT-I → (ACE) → AT-II. EPO też z nerek, ale z komórek śródmiąższowych.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-121',
    text: 'Najwyższy próg nerkowy (Tm) ma:',
    options: [
      { id: 'a', text: 'glukoza' },
      { id: 'b', text: 'aminokwasy' },
      { id: 'c', text: 'jony potasowe (K⁺)' },
      { id: 'd', text: 'jony sodowe (Na⁺)' },
      { id: 'e', text: 'kwas moczowy' }
    ],
    correctOptionId: 'd',
    explanation: '🔝 Najwyższy Tm = Na⁺! Sód jest MASYWNIE reabsorbowany (~99,5%), więc Tm jest ogromne. Glukoza ma Tm ~375 mg/min (próg ~180 mg/dl). Na⁺ praktycznie nigdy nie przekracza Tm.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-122',
    text: 'Jakiego jonu jest najwięcej w moczu ostatecznym?',
    options: [
      { id: 'a', text: 'Na⁺' },
      { id: 'b', text: 'K⁺' },
      { id: 'c', text: 'HCO₃⁻' },
      { id: 'd', text: 'Ca²⁺' },
      { id: 'e', text: 'Cl⁻' }
    ],
    correctOptionId: 'e',
    explanation: '💧 W moczu ostatecznym: Cl⁻ > Na⁺ > K⁺ > NH₄⁺. Chlorki stanowią główny anion moczu. HCO₃⁻ jest prawie całkowicie reabsorbowany (zachowanie równowagi kwasowo-zasadowej).',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-123',
    text: 'Efektywny przepływ osocza przez nerki (ERPF) wynosi około:',
    options: [
      { id: 'a', text: '125 ml/min' },
      { id: 'b', text: '300 ml/min' },
      { id: 'c', text: '625 ml/min' },
      { id: 'd', text: '900 ml/min' },
      { id: 'e', text: '1200 ml/min' }
    ],
    correctOptionId: 'c',
    explanation: '🫘 ERPF ≈ 625 ml/min (klirens PAH). RPF = ~660 ml/min. RBF = ~1200 ml/min. GFR = ~125 ml/min. FF (frakcja filtracji) = GFR/RPF ≈ 20%. Mnemotechnika: "625 = połowa 1250".',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-124',
    text: 'Organiczne związki obecne w moczu to m.in.:',
    options: [
      { id: 'a', text: 'hemoglobina, albumina, globuliny' },
      { id: 'b', text: 'glukoza, fruktoza, galaktoza' },
      { id: 'c', text: 'mocznik, kreatynina, kwas moczowy' },
      { id: 'd', text: 'bilirubina bezpośrednia, urobilinogen' },
      { id: 'e', text: 'cholesterol, trójglicerydy, fosfolipidy' }
    ],
    correctOptionId: 'c',
    explanation: '🧪 Prawidłowy mocz: mocznik (~20g/d), kreatynina (~1-2g/d), kwas moczowy (~0,5g/d), amoniak. NIE powinno być: glukozy, białka, hemoglobiny, bilirubiny (to markery patologii!).',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-125',
    text: 'Ośrodek mikcji (oddawania moczu) znajduje się w:',
    options: [
      { id: 'a', text: 'podwzgórzu' },
      { id: 'b', text: 'moście (ośrodek Barringtona)' },
      { id: 'c', text: 'śródmózgowiu' },
      { id: 'd', text: 'rdzeniu przedłużonym' },
      { id: 'e', text: 'zwojach podstawy' }
    ],
    correctOptionId: 'b',
    explanation: '🧠 Ośrodek mikcji = jądro Barringtona w MOŚCIE (PMC - pontine micturition center). Koordynuje: rozkurcz zwieracza zewnętrznego + skurcz wypieracza = mikcja.',
    topic: 'S-7: Układ wydalniczy.'
  },
  // ============================================================================
  // S-8: UKŁAD POKARMOWY.
  // ============================================================================
  {
    id: 'physio-exam-126',
    text: 'Komórki D żołądka wydzielają:',
    options: [
      { id: 'a', text: 'somatostatynę' },
      { id: 'b', text: 'gastrynę' },
      { id: 'c', text: 'pepsynogen' },
      { id: 'd', text: 'histaminę' },
      { id: 'e', text: 'kwas solny' }
    ],
    correctOptionId: 'a',
    explanation: '🔤 Komórki żołądka: G = gastryna, D = somatostatyna (D jak "Down" - hamuje), ECL = histamina, główne = pepsynogen, okładzinowe = HCl + czynnik wewnętrzny.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-127',
    text: 'Cholecystokinina (CCK) wywołuje następujący efekt:',
    options: [
      { id: 'a', text: 'pobudzenie motoryki żołądka' },
      { id: 'b', text: 'hamowanie skurczu pęcherzyka żółciowego' },
      { id: 'c', text: 'pobudzenie wydzielania HCl' },
      { id: 'd', text: 'hamowanie wydzielania enzymów trzustkowych' },
      { id: 'e', text: 'hamowanie motoryki żołądka' }
    ],
    correctOptionId: 'e',
    explanation: '🔵 CCK: HAMUJE żołądek (opóźnia opróżnianie) + POBUDZA pęcherzyk żółciowy (skurcz) + POBUDZA trzustkę (enzymy). Mnemotechnika: "CCK = Cholecysto-Kinetyna" - rusza żółć, hamuje żołądek.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-128',
    text: 'Somatostatyna w przewodzie pokarmowym:',
    options: [
      { id: 'a', text: 'hamuje większość funkcji wydzielniczych i motorycznych' },
      { id: 'b', text: 'pobudza motorykę żołądka i jelit' },
      { id: 'c', text: 'pobudza wydzielanie gastryny' },
      { id: 'd', text: 'pobudza wydzielanie insuliny' },
      { id: 'e', text: 'zwiększa przepływ krwi trzewnej' }
    ],
    correctOptionId: 'a',
    explanation: '🛑 Somatostatyna = "HAMULEC WSZYSTKIEGO"! Hamuje: gastrynę, HCl, pepsynę, CCK, sekretynę, insulinę, glukagon, GH, TSH, motorykę. Z kom. D żołądka/jelit i wysp trzustkowych.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-129',
    text: 'Najsilniejszym stymulatorem wydzielania soku żołądkowego jest:',
    options: [
      { id: 'a', text: 'sekretyna' },
      { id: 'b', text: 'cholecystokinina' },
      { id: 'c', text: 'gastryna' },
      { id: 'd', text: 'GIP (peptyd insulinotropowy)' },
      { id: 'e', text: 'motylina' }
    ],
    correctOptionId: 'c',
    explanation: '🔥 Stymulatory HCl: GASTRYNA (najsilniejsza!) > histamina > acetylocholina. Gastryna z komórek G antrum → krążenie → komórki ECL (histamina) + bezpośrednio okładzinowe.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-130',
    text: 'Układ współczulny działa na motorykę przewodu pokarmowego:',
    options: [
      { id: 'a', text: 'pobudzająco przez receptory β₂' },
      { id: 'b', text: 'nie ma wpływu na motorykę' },
      { id: 'c', text: 'pobudzająco przez receptory muskarynowe' },
      { id: 'd', text: 'hamująco przez receptory α i β' },
      { id: 'e', text: 'zwiększa wydzielanie śliny i soków trawiennych' }
    ],
    correctOptionId: 'd',
    explanation: '🏃 Współczulny = "fight or flight" = HAMUJE trawienie! ↓motoryka, ↓wydzielanie, skurcz zwieraczy (α). Parasympatyczny = "rest and digest" = pobudza GI.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-131',
    text: 'W jelicie grubym wchłaniane są głównie:',
    options: [
      { id: 'a', text: 'tłuszcze i cholesterol' },
      { id: 'b', text: 'aminokwasy i peptydy' },
      { id: 'c', text: 'węglowodany proste' },
      { id: 'd', text: 'witaminy rozpuszczalne w tłuszczach' },
      { id: 'e', text: 'woda, elektrolity i witamina K' }
    ],
    correctOptionId: 'e',
    explanation: '💧 Jelito grube: woda (~1,5 L/dobę), Na⁺, Cl⁻, witamina K (z bakterii!), krótkołańcuchowe kwasy tłuszczowe (z fermentacji). Większość składników wchłania się w jelicie cienkim.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-132',
    text: 'VLDL (lipoproteiny o bardzo małej gęstości) są produkowane głównie w:',
    options: [
      { id: 'a', text: 'wątrobie i jelitach' },
      { id: 'b', text: 'tkance tłuszczowej' },
      { id: 'c', text: 'mięśniach szkieletowych' },
      { id: 'd', text: 'nerkach i nadnerczach' },
      { id: 'e', text: 'śledzionie i węzłach chłonnych' }
    ],
    correctOptionId: 'a',
    explanation: '🔬 Lipoproteiny: Chylomikrony = jelita (tłuszcz egzogenny), VLDL = WĄTROBA głównie (+ trochę jelita) - transportują TG endogenne. LDL = z VLDL, HDL = wątroba/jelita.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-133',
    text: 'Stężenie chloru w soku trzustkowym wynosi:',
    options: [
      { id: 'a', text: '148-188 mmol/L' },
      { id: 'b', text: '48,7-157,7 mmol/L' },
      { id: 'c', text: '98-108 mmol/L' },
      { id: 'd', text: '20-40 mmol/L' },
      { id: 'e', text: '4-12 mmol/L' }
    ],
    correctOptionId: 'b',
    explanation: '🧪 Sok trzustkowy: odwrotna zależność Cl⁻/HCO₃⁻ (wymiennik). Przy stymulacji: ↑HCO₃⁻ (do 140 mmol/L), ↓Cl⁻ (do 40 mmol/L). Spoczynek: Cl⁻ wyższe. Zakres 48,7-157,7 mmol/L.',
    topic: 'S-8: Układ pokarmowy.'
  },
  // ============================================================================
  // S-9: UKŁAD WEWNĄTRZWYDZIELNICZY I ROZRODCZY.
  // ============================================================================
  {
    id: 'physio-exam-134',
    text: 'Które stwierdzenie o leptynie jest BŁĘDNE?',
    options: [
      { id: 'a', text: 'stymuluje pobieranie pokarmu' },
      { id: 'b', text: 'jest produkowana przez adipocyty' },
      { id: 'c', text: 'jej stężenie koreluje z masą tkanki tłuszczowej' },
      { id: 'd', text: 'działa na podwzgórze hamując apetyt' },
      { id: 'e', text: 'jej niedobór prowadzi do otyłości' }
    ],
    correctOptionId: 'a',
    explanation: '🍽️ Leptyna = "hormon sytości" = HAMUJE apetyt (nie stymuluje!). Z adipocytów → podwzgórze → ↓NPY, ↓AgRP, ↑POMC → uczucie sytości. Otyłość = często leptynooporność.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-135',
    text: 'Co pobudza wydzielanie glukagonu?',
    options: [
      { id: 'a', text: 'hiperglikemia i insulina' },
      { id: 'b', text: 'somatostatyna i GLP-1' },
      { id: 'c', text: 'obfity posiłek węglowodanowy' },
      { id: 'd', text: 'wysiłek fizyczny i hipoglikemia' },
      { id: 'e', text: 'podwyższony poziom FFA' }
    ],
    correctOptionId: 'd',
    explanation: '🏃 Glukagon = hormon "głodu i stresu"! Stymulatory: hipoglikemia, wysiłek, aminokwasy (arginin), stres, katecholaminy. Hamują: hiperglikemia, insulina, somatostatyna, GLP-1.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-136',
    text: 'Komórki F (PP) wysp trzustkowych wydzielają:',
    options: [
      { id: 'a', text: 'insulinę' },
      { id: 'b', text: 'polipeptyd trzustkowy' },
      { id: 'c', text: 'glukagon' },
      { id: 'd', text: 'somatostatynę' },
      { id: 'e', text: 'grelinę' }
    ],
    correctOptionId: 'b',
    explanation: '🔤 Komórki wysp Langerhansa: A(α) = glukagon, B(β) = insulina, D(δ) = somatostatyna, F(PP) = polipeptyd trzustkowy. Mnemotechnika: "F jak F-PP".',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-137',
    text: 'Zespół Cushinga jest spowodowany przez:',
    options: [
      { id: 'a', text: 'niedobór kortyzolu' },
      { id: 'b', text: 'niedobór aldosteronu' },
      { id: 'c', text: 'nadmiar kortyzolu' },
      { id: 'd', text: 'nadmiar adrenaliny' },
      { id: 'e', text: 'niedobór ACTH' }
    ],
    correctOptionId: 'c',
    explanation: '🌙 Cushing = za DUŻO kortyzolu! Objawy: otyłość centralna, twarz księżycowata, rozstępy, nadciśnienie, cukrzyca, osteoporoza. Addison = za mało kortyzolu.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-138',
    text: 'Witamina D w wątrobie ulega przekształceniu do:',
    options: [
      { id: 'a', text: 'cholekalcyferolu (D₃)' },
      { id: 'b', text: '25-hydroksycholekalcyferolu (kalcydiolu)' },
      { id: 'c', text: '1,25-dihydroksycholekalcyferolu (kalcytriolu)' },
      { id: 'd', text: '24,25-dihydroksycholekalcyferolu' },
      { id: 'e', text: 'ergokalcyferolu (D₂)' }
    ],
    correctOptionId: 'b',
    explanation: '☀️ Aktywacja wit. D: Skóra (7-DHC → D₃) → WĄTROBA (25-OH-D₃ = kalcydiol) → NERKA (1,25-(OH)₂-D₃ = kalcytriol = aktywny!). Mnemotechnika: "25 w wątrobie, 1 w nerce".',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-139',
    text: 'Jaka część jodu w organizmie jest związana w tyroksynie (T4)?',
    options: [
      { id: 'a', text: 'około 25%' },
      { id: 'b', text: 'około 50%' },
      { id: 'c', text: 'około 70%' },
      { id: 'd', text: 'około 95%' },
      { id: 'e', text: '100%' }
    ],
    correctOptionId: 'd',
    explanation: '🦋 ~95% jodu w organizmie jest w tarczycy, związane głównie w T4 (i trochę w T3). T4 ma 4 atomy jodu, T3 ma 3. Dzienna potrzeba jodu: ~150 μg.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-140',
    text: 'Wzwód prącia jest kontrolowany przez:',
    options: [
      { id: 'a', text: 'układ przywspółczulny z segmentów S2-S4' },
      { id: 'b', text: 'układ współczulny z segmentów Th11-L2' },
      { id: 'c', text: 'nerwy somatyczne z segmentów L1-L3' },
      { id: 'd', text: 'układ współczulny z segmentów S1-S3' },
      { id: 'e', text: 'wyłącznie ośrodki korowe' }
    ],
    correctOptionId: 'a',
    explanation: '🔥 Erekcja = PRZYWSPÓŁCZULNA (S2-S4)! "Point and Shoot" - Parasympathetic = Point (erekcja), Sympathetic = Shoot (ejakulacja). Nerwy jamiste → NO → rozkurcz → napływ krwi.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-141',
    text: 'Jakiego hormonu NIE produkuje łożysko?',
    options: [
      { id: 'a', text: 'hCG (gonadotropina kosmówkowa)' },
      { id: 'b', text: 'prolaktyna' },
      { id: 'c', text: 'hPL (laktogen łożyskowy)' },
      { id: 'd', text: 'progesteron' },
      { id: 'e', text: 'estrogeny' }
    ],
    correctOptionId: 'b',
    explanation: '🤰 Łożysko produkuje: hCG, hPL, progesteron, estrogeny, relaksynę. PROLAKTYNA = przysadka (przedni płat)! Mnemotechnika: "Prolaktyna = Przysadka".',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-142',
    text: 'Najwyższe stężenie progesteronu w cyklu menstruacyjnym występuje w:',
    options: [
      { id: 'a', text: 'fazie menstruacyjnej (dni 1-5)' },
      { id: 'b', text: 'fazie folikularnej wczesnej (dni 6-10)' },
      { id: 'c', text: 'fazie lutealnej (dni 21-23)' },
      { id: 'd', text: 'okresie owulacji (dzień 14)' },
      { id: 'e', text: 'fazie folikularnej późnej (dni 11-13)' }
    ],
    correctOptionId: 'c',
    explanation: '🌸 Progesteron = hormon ciałka żółtego = faza LUTEALNA! Szczyt ok. dnia 21-23 (7 dni po owulacji). Przygotowuje endometrium na implantację. Przed owulacją - niski.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-143',
    text: 'Prawidłowa kolejność spermatogenezy to:',
    options: [
      { id: 'a', text: 'spermatydy → spermatocyty I → spermatocyty II → spermatogonia → plemniki' },
      { id: 'b', text: 'spermatocyty I → spermatogonia → spermatydy → spermatocyty II → plemniki' },
      { id: 'c', text: 'spermatogonia → spermatocyty I → spermatocyty II → spermatydy → plemniki' },
      { id: 'd', text: 'plemniki → spermatydy → spermatocyty II → spermatocyty I → spermatogonia' },
      { id: 'e', text: 'spermatogonia → spermatydy → spermatocyty I → spermatocyty II → plemniki' }
    ],
    correctOptionId: 'c',
    explanation: '🧬 Spermatogeneza: Spermatogonia (2n) → [mitoza] → Spermatocyt I (2n) → [mejoza I] → Spermatocyt II (n) → [mejoza II] → Spermatydy (n) → [spermiogeneza] → Plemniki.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-144',
    text: 'Całkowite rozwarcie szyjki macicy (10 cm) następuje w:',
    options: [
      { id: 'a', text: 'II okresie porodu i trwa 1-2 godziny' },
      { id: 'b', text: 'III okresie porodu i trwa 15-30 minut' },
      { id: 'c', text: 'IV okresie porodu i trwa 2-4 godziny' },
      { id: 'd', text: 'I okresie porodu i trwa 8-15 godzin' },
      { id: 'e', text: 'fazie latentnej i trwa 30-60 minut' }
    ],
    correctOptionId: 'd',
    explanation: '👶 Okresy porodu: I = rozwarcie (0→10 cm), 8-15h u pierwiastek; II = wydalanie płodu, 1-2h; III = wydalanie łożyska, 15-30 min; IV = wczesny połóg, 2h obserwacji.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-145',
    text: 'Żeński ośrodek rozrodczy (cykliczny) znajduje się w:',
    options: [
      { id: 'a', text: 'jądrze nadwzrokowym podwzgórza' },
      { id: 'b', text: 'jądrze łukowatym podwzgórza' },
      { id: 'c', text: 'jądrze przykomorowym podwzgórza' },
      { id: 'd', text: 'przysadce przedniej' },
      { id: 'e', text: 'okolicy przedwzrokowej podwzgórza' }
    ],
    correctOptionId: 'e',
    explanation: '♀️ Ośrodek cykliczny (żeński) = okolica PRZEDWZROKOWA podwzgórza. Odpowiada za cykliczne wydzielanie GnRH i szczyt LH (owulację). U mężczyzn jest stały (toniczny) - jądro łukowate.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-146',
    text: 'Wskaż informację FAŁSZYWĄ dotyczącą histaminy jako neuroprzekaźnika:',
    options: [
      { id: 'a', text: 'działa poprzez cztery typy receptorów' },
      { id: 'b', text: 'neurony histaminergiczne skupione są zwłaszcza w tylnej części podwzgórza' },
      { id: 'c', text: 'receptory H3 należą do receptorów postsynaptycznych' },
      { id: 'd', text: 'hamuje pobieranie pokarmu' },
      { id: 'e', text: 'nasila pobieranie wody' }
    ],
    correctOptionId: 'c',
    explanation: '🧠 Receptory H3 są PRESYNAPTYCZNE (autoreceptory), nie postsynaptyczne! Zlokalizowane na zakończeniach nerwowych, hamują uwalnianie histaminy i innych neuroprzekaźników. H1, H2, H4 = postsynaptyczne.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-147',
    text: 'Wybierz prawidłową informację dotyczącą EPSP (postsynaptyczny potencjał pobudzający):',
    options: [
      { id: 'a', text: 'powstaje zgodnie z zasadą "wszystko albo nic"' },
      { id: 'b', text: 'jest wynikiem napływu jonów K⁺ do cytoplazmy neuronu' },
      { id: 'c', text: 'powstaje we wzgórku aksonu' },
      { id: 'd', text: 'podlega sumowaniu czasowemu i przestrzennemu' },
      { id: 'e', text: 'powoduje hiperpolaryzację błony neuronu' }
    ],
    correctOptionId: 'd',
    explanation: '⚡ EPSP = potencjał stopniowany (nie "wszystko albo nic"!). Sumuje się CZASOWO (wiele impulsów szybko po sobie) i PRZESTRZENNIE (z wielu synaps jednocześnie). Powstaje na dendrytach/ciele komórki przez napływ Na⁺.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-148',
    text: 'W których z poniższych włókien nerwowych występuje NAJMNIEJSZA szybkość przewodzenia?',
    options: [
      { id: 'a', text: 'włókna ruchowe wychodzące z alfa-motoneuronów' },
      { id: 'b', text: 'włókna przewodzące czucie głębokie' },
      { id: 'c', text: 'włókna przewodzące precyzyjne czucie dotyku' },
      { id: 'd', text: 'włókna przewodzące czucie bólu "szybkiego"' },
      { id: 'e', text: 'włókna współczulne zazwojowe' }
    ],
    correctOptionId: 'e',
    explanation: '🐌 Włókna współczulne zazwojowe = typ C (bezmielinowe) = najwolniejsze (0,5-2 m/s)! Alfa-motoneurony i czucie głębokie = Aα/Aβ (szybkie, mielinowe). Ból szybki = Aδ (też mielinowe).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-149',
    text: 'Fala repolaryzacji podczas potencjału czynnościowego w neuronach wywołana jest:',
    options: [
      { id: 'a', text: 'dokomórkowym napływem jonów sodu' },
      { id: 'b', text: 'odkomórkowym wypływem jonów potasu' },
      { id: 'c', text: 'odkomórkowym wypływem jonów sodu' },
      { id: 'd', text: 'dokomórkowym napływem jonów wapnia' },
      { id: 'e', text: 'dokomórkowym napływem jonów potasu' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Repolaryzacja = WYPŁYW K⁺! Kanały K⁺ otwierają się z opóźnieniem → K⁺ wypływa → potencjał wraca do ujemnego. Depolaryzacja = napływ Na⁺.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-150',
    text: 'Kora słuchowa zlokalizowana jest w:',
    options: [
      { id: 'a', text: 'dolnej części zakrętu skroniowego dolnego' },
      { id: 'b', text: 'przedniej części zakrętu skroniowego środkowego' },
      { id: 'c', text: 'tylnej części zakrętu skroniowego dolnego' },
      { id: 'd', text: 'górnej części zakrętu skroniowego górnego' },
      { id: 'e', text: 'tylnej części zakrętu skroniowego środkowego' }
    ],
    correctOptionId: 'd',
    explanation: '👂 Kora słuchowa pierwszorzędowa (A1) = zakręt Heschla = GÓRNA część zakrętu skroniowego GÓRNEGO (pola 41, 42 Brodmanna). Mnemotechnika: "Słyszysz na GÓRZE".',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-151',
    text: 'U zdrowych noworodków najwięcej czasu snu przypada na fazę:',
    options: [
      { id: 'a', text: 'NREM 1' },
      { id: 'b', text: 'NREM 2' },
      { id: 'c', text: 'NREM 3' },
      { id: 'd', text: 'NREM 4' },
      { id: 'e', text: 'REM' }
    ],
    correctOptionId: 'e',
    explanation: '👶 Noworodki śpią ~50% w fazie REM (vs ~20-25% u dorosłych)! REM = kluczowy dla rozwoju mózgu, plastyczności synaptycznej. Z wiekiem % REM spada.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-152',
    text: 'Największa liczba włókien tworzących drogi korowo-rdzeniowe i korowo-opuszkowe pochodzi z kory:',
    options: [
      { id: 'a', text: 'ruchowej' },
      { id: 'b', text: 'przedruchowej' },
      { id: 'c', text: 'czuciowej w płacie ciemieniowym' },
      { id: 'd', text: 'kojarzeniowej w płacie skroniowym' },
      { id: 'e', text: 'kojarzeniowej w płacie potylicznym' }
    ],
    correctOptionId: 'a',
    explanation: '🧠 Droga piramidowa: ~30% z kory ruchowej pierwszorzędowej (pole 4), ~30% z kory przedruchowej (pole 6), ~40% z kory czuciowej. Ale NAJWIĘCEJ z kory RUCHOWEJ!',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-153',
    text: 'Główny podkorowy ośrodek czucia somatycznego zlokalizowany jest w:',
    options: [
      { id: 'a', text: 'wzgórzach' },
      { id: 'b', text: 'podwzgórzu' },
      { id: 'c', text: 'rdzeniu przedłużonym' },
      { id: 'd', text: 'układzie limbicznym' },
      { id: 'e', text: 'prążkowiu' }
    ],
    correctOptionId: 'a',
    explanation: '🎯 WZGÓRZE = główna stacja przekaźnikowa czucia! Jądro VPL (czucie z ciała), VPM (czucie z twarzy). Wszystkie drogi czuciowe (oprócz węchu) przechodzą przez wzgórze do kory.',
    topic: 'S-3: Układ nerwowy.'
  },
  // ============================================================================
  // S-1: POBUDLIWOŚĆ. MIĘŚNIE.
  // ============================================================================
  {
    id: 'physio-exam-154',
    text: 'Funkcją troponiny C jest:',
    options: [
      { id: 'a', text: 'wiązanie z tropomiozyną' },
      { id: 'b', text: 'wiązanie z aktyną' },
      { id: 'c', text: 'przyłączanie jonów wapnia' },
      { id: 'd', text: 'wiązanie z miozyną' },
      { id: 'e', text: 'przyłączanie jonów sodowych' }
    ],
    correctOptionId: 'c',
    explanation: '💪 Troponina C = "C jak Calcium"! Wiąże Ca²⁺ → zmiana konformacji → odsłonięcie miejsc aktywnych aktyny. TnT = wiąże Tropomiozynę, TnI = Inhibitor (blokuje interakcję aktyna-miozyna).',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-155',
    text: 'Charakterystyczną cechą mięśni gładkich typu trzewnego jest:',
    options: [
      { id: 'a', text: 'występowanie w nasieniowodzie' },
      { id: 'b', text: 'bogate unerwienie przez układ współczulny' },
      { id: 'c', text: 'skąpe unerwienie przez alfa-motoneurony' },
      { id: 'd', text: 'mała wrażliwość na krążące aminy katecholowe' },
      { id: 'e', text: 'zdolność do wywoływania potencjałów czynnościowych wraz z rozciąganiem komórek' }
    ],
    correctOptionId: 'e',
    explanation: '🔄 Mięśnie gładkie trzewne (jednością) = połączone gap junctions, spontaniczna aktywność, reagują na ROZCIĄGANIE potencjałami czynnościowymi! Nasieniowód = mięsień wielojednostkowy.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-156',
    text: 'Białkiem hamującym aktywność ATP-azową miozyny w komórkach mięśni gładkich jest:',
    options: [
      { id: 'a', text: 'troponina T' },
      { id: 'b', text: 'kalmodulina' },
      { id: 'c', text: 'kalponina' },
      { id: 'd', text: 'ceruloplazmina' },
      { id: 'e', text: 'fosfolamban' }
    ],
    correctOptionId: 'c',
    explanation: '🛑 KALPONINA = hamuje ATPazę miozyny w m. gładkich. Kalmodulina = wiąże Ca²⁺ i AKTYWUJE (nie hamuje!) (odpowiednik troponiny w m. szkieletowych). Fosfolamban = hamuje SERCA w SR.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  // ============================================================================
  // S-4: RECEPTORY
  // ============================================================================
  {
    id: 'physio-exam-157',
    text: 'Receptory ścięgniste (Golgiego):',
    options: [
      { id: 'a', text: 'są unerwione aferentnie przez włókna typu Ia' },
      { id: 'b', text: 'powodują skurcz mięśnia' },
      { id: 'c', text: 'należą do eksteroreceptorów' },
      { id: 'd', text: 'posiadają unerwienie ruchowe pochodzące z gamma-motoneuronów' },
      { id: 'e', text: 'mają wysoki próg pobudliwości' }
    ],
    correctOptionId: 'e',
    explanation: '🎯 Receptory Golgiego = WYSOKI próg pobudliwości (reagują na silny skurcz, nie rozciąganie)! Włókna Ib (nie Ia!), proprioceptory (nie ekstero!), powodują HAMOWANIE mięśnia (odruch odwrócony), brak unerwienia γ.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-158',
    text: 'Receptorami, których pobudzenie wywołuje odwrócony odruch na rozciąganie są:',
    options: [
      { id: 'a', text: 'ciałka Paciniego' },
      { id: 'b', text: 'narządy ścięgniste Golgiego' },
      { id: 'c', text: 'nocyceptory' },
      { id: 'd', text: 'włókna intrafuzalne' },
      { id: 'e', text: 'zakończenia pierścieniowo-spiralne' }
    ],
    correctOptionId: 'b',
    explanation: '🔄 Odruch ODWRÓCONY (Ib) = receptory Golgiego → hamowanie agonisty, pobudzenie antagonisty. Chroni przed nadmiernym napięciem/uszkodzeniem ścięgna. Odruch na rozciąganie (Ia) = wrzeciona mięśniowe.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-159',
    text: 'U młodych zdrowych ludzi zakres akomodacji oka wynosi około:',
    options: [
      { id: 'a', text: '6 dioptrii' },
      { id: 'b', text: '20 dioptrii' },
      { id: 'c', text: '24 dioptrie' },
      { id: 'd', text: '12 dioptrii' },
      { id: 'e', text: '33 dioptrie' }
    ],
    correctOptionId: 'd',
    explanation: '👁️ Zakres akomodacji u młodych = ~12-14 D. Maleje z wiekiem (prezbiopie): 40 lat ≈ 6D, 60 lat ≈ 1D. Akomodacja = zmiana kształtu soczewki przez mięsień rzęskowy.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-160',
    text: 'Ślepota barw tj. niezdolność do ich rozpoznawania jest dziedziczona:',
    options: [
      { id: 'a', text: 'recesywnie, jest związana z chromosomem X' },
      { id: 'b', text: 'dominująco, jest związana z chromosomem Y' },
      { id: 'c', text: 'recesywnie, jest związana z chromosomem Y' },
      { id: 'd', text: 'dominująco, jest związana z chromosomem X' },
      { id: 'e', text: 'recesywnie, jest związana z chromosomem 9' }
    ],
    correctOptionId: 'a',
    explanation: '🎨 Daltonizm = RECESYWNY, sprzężony z X! Dlatego częściej u mężczyzn (8% vs 0,5% kobiet). Kobieta musi mieć 2 kopie wadliwego genu, mężczyzna tylko 1.',
    topic: 'S-4: Receptory.'
  },
  // ============================================================================
  // S-6: UKŁAD KRĄŻENIA
  // ============================================================================
  {
    id: 'physio-exam-161',
    text: 'Cholinergiczne włókna przywspółczulne NIE unerwiają tętnic:',
    options: [
      { id: 'a', text: 'opon mózgowych' },
      { id: 'b', text: 'narządów płciowych zewnętrznych' },
      { id: 'c', text: 'mięśni szkieletowych' },
      { id: 'd', text: 'wieńcowych' },
      { id: 'e', text: 'ślinianek' }
    ],
    correctOptionId: 'c',
    explanation: '💪 Tętnice MIĘŚNI SZKIELETOWYCH = brak unerwienia przywspółczulnego! Rozszerzenie przez: metabolity lokalne, adrenalina (β₂), współczulne cholinergiczne (u niektórych gatunków). Przywspółczulne → opony, genitalia, wieńcowe, ślinianki.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-162',
    text: 'Efektem odruchu Aschnera jest:',
    options: [
      { id: 'a', text: 'zwężenie źrenic' },
      { id: 'b', text: 'wzrost wydzielania wazopresyny' },
      { id: 'c', text: 'bradykardia' },
      { id: 'd', text: 'zwiększenie obwodowego oporu naczyniowego' },
      { id: 'e', text: 'hamowanie wydzielania wazopresyny' }
    ],
    correctOptionId: 'c',
    explanation: '👁️ Odruch Aschnera (oczno-sercowy): ucisk na gałki oczne → n. V (trójdzielny) → n. X (błędny) → BRADYKARDIA! Wykorzystywany do przerywania tachyarytmii nadkomorowych.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-163',
    text: 'Odruch Bainbridge\'a występuje po pobudzeniu zlokalizowanych głównie w prawym przedsionku receptorów typu:',
    options: [
      { id: 'a', text: 'A' },
      { id: 'b', text: 'C' },
      { id: 'c', text: 'D' },
      { id: 'd', text: 'E' },
      { id: 'e', text: 'B' }
    ],
    correctOptionId: 'e',
    explanation: '🫀 Receptory w przedsionkach: typ A = skurcz przedsionka, typ B = NAPEŁNIANIE (rozciąganie). Odruch Bainbridge\'a = receptory B → ↑HR. Chroni przed zastojem żylnym.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-164',
    text: 'Zgodnie z prawem Poiseuille\'a wielkość przepływu krwi jest:',
    options: [
      { id: 'a', text: 'wprost proporcjonalna do czwartej potęgi promienia naczynia' },
      { id: 'b', text: 'wprost proporcjonalna do długości naczynia' },
      { id: 'c', text: 'wprost proporcjonalna do lepkości krwi' },
      { id: 'd', text: 'odwrotnie proporcjonalna do ciśnienia napędowego' },
      { id: 'e', text: 'zależna od stężenia jonów sodu w osoczu' }
    ],
    correctOptionId: 'a',
    explanation: '📐 Poiseuille: Q = (ΔP × π × r⁴) / (8 × η × L). Przepływ ~ r⁴ (!), ~ ΔP, ~ 1/η, ~ 1/L. Mały spadek promienia = OGROMNY spadek przepływu!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-165',
    text: 'Wskaż prawidłową informację dotyczącą tkankowego układu renina-angiotensyna-aldosteron:',
    options: [
      { id: 'a', text: 'lokalnie wytwarzana Ang-(1-7) jest silnym czynnikiem naczyniorozszerzającym' },
      { id: 'b', text: 'Ang-(1-7) wykazuje głównie działanie po połączeniu z receptorami AT1' },
      { id: 'c', text: 'angiotensyna I pod wpływem reniny jest przekształcana do Ang-(1-7)' },
      { id: 'd', text: 'lokalny system RAAS wykazuje największą aktywność w płucach' },
      { id: 'e', text: 'Ang-(1-7) po połączeniu z receptorami AT2 powoduje skurcz naczyń' }
    ],
    correctOptionId: 'a',
    explanation: '🔄 Ang-(1-7) = PRZECIWIEŃSTWO Ang II! Działa przez receptor Mas → rozszerzenie naczyń, antyproliferacja, antyfibrotycznie. Ang II przez AT1 = skurcz. AT2 = też rozszerza.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-166',
    text: 'Częstotliwość samoczynnych spoczynkowych depolaryzacji w pęczku Hisa wynosi:',
    options: [
      { id: 'a', text: '45-60/min' },
      { id: 'b', text: '50-90/min' },
      { id: 'c', text: 'poniżej 25/min' },
      { id: 'd', text: '25-45/min' },
      { id: 'e', text: 'komórki te nie generują samoczynnych depolaryzacji' }
    ],
    correctOptionId: 'd',
    explanation: '⚡ Automatyzm serca: SA = 60-100/min (rozrusznik), AV = 40-60/min, pęczek Hisa = 25-45/min, włókna Purkinjego = 15-40/min. Hierarchia zastępcza!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-167',
    text: 'Faza 0 potencjału czynnościowego w miocytach przedsionków serca jest spowodowana:',
    options: [
      { id: 'a', text: 'dokomórkowym napływem jonów sodu' },
      { id: 'b', text: 'dokomórkowym napływem jonów potasu' },
      { id: 'c', text: 'odkomórkowym wypływem jonów sodu' },
      { id: 'd', text: 'dokomórkowym napływem jonów wapnia' },
      { id: 'e', text: 'odkomórkowym wypływem jonów potasu' }
    ],
    correctOptionId: 'a',
    explanation: '⚡ Faza 0 w mięśniówce roboczej (przedsionki, komory) = szybka depolaryzacja przez NAPŁYW Na⁺ (kanały INa). W węzłach SA/AV faza 0 = wolniejsza, przez Ca²⁺!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-168',
    text: 'Szybkość przewodzenia impulsów w węźle przedsionkowo-komorowym wynosi:',
    options: [
      { id: 'a', text: '1 m/s' },
      { id: 'b', text: '2-4,5 m/s' },
      { id: 'c', text: '5 cm/s' },
      { id: 'd', text: '0,5 m/s' },
      { id: 'e', text: '10 mm/s' }
    ],
    correctOptionId: 'c',
    explanation: '🐌 Węzeł AV = NAJWOLNIEJSZE przewodzenie w sercu! ~0,02-0,05 m/s = 2-5 cm/s. To celowe opóźnienie (120-200 ms) pozwala przedsionkom się opróżnić przed skurczem komór.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-169',
    text: 'Gradient ciśnienia w części żylnej krążenia dużego wynosi:',
    options: [
      { id: 'a', text: '5-8 mmHg' },
      { id: 'b', text: '20-25 mmHg' },
      { id: 'c', text: '10-35 mmHg' },
      { id: 'd', text: '10-15 mmHg' },
      { id: 'e', text: '15-30 mmHg' }
    ],
    correctOptionId: 'd',
    explanation: '💙 Gradient żylny: ~15 mmHg (żyłki) → ~0 mmHg (prawy przedsionek) = różnica ~10-15 mmHg. Niski gradient = potrzeba pomp pomocniczych (mięśniowa, oddechowa).',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-170',
    text: 'Fala "a" tętna żylnego spowodowana jest:',
    options: [
      { id: 'a', text: 'skurczem prawego przedsionka' },
      { id: 'b', text: 'rozkurczem prawego przedsionka' },
      { id: 'c', text: 'skurczem prawej komory i wpukleniem zastawki trójdzielnej' },
      { id: 'd', text: 'rozkurczem prawej komory' },
      { id: 'e', text: 'otwarciem zastawki trójdzielnej' }
    ],
    correctOptionId: 'a',
    explanation: '📈 Tętno żylne szyjne: fala "a" = Atrial contraction (skurcz przedsionka), fala "c" = Carotid artifact + wypuklenie zastawki, fala "v" = Venous filling (napełnianie przedsionka). Mnemotechnika: A = Atrium!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-171',
    text: 'Podczas ćwiczeń z fizjologii studenci zmierzyli ciśnienie tętnicze krwi u jednego z kolegów, uzyskując wynik 110/85 mmHg. Wynik należy uznać za ciśnienie tętnicze:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'optymalne' },
      { id: 'e', text: 'wysokie prawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 110/85: SBP 110 < 120 (niepodwyższone), ale DBP 85 jest w zakresie 70-89 (podwyższone). Klasyfikujemy wg WYŻSZEJ kategorii → PODWYŻSZONE. W starej klasyfikacji ESC to było "wysokie prawidłowe" (85-89 mmHg dla DBP).',
    topic: 'S-6: Układ krążenia.'
  },
  // ============================================================================
  // S-7: UKŁAD WYDALNICZY
  // ============================================================================
  {
    id: 'physio-exam-172',
    text: 'Ciśnienie hydrostatyczne krwi w naczyniach kłębuszka nerkowego (Pc) jako główna siła napędowa filtracji kłębuszkowej jest:',
    options: [
      { id: 'a', text: 'zależne od układowego ciśnienia tętniczego' },
      { id: 'b', text: 'równe sumie ciśnienia onkotycznego osocza oraz ciśnienia hydrostatycznego w torebce Bowmana' },
      { id: 'c', text: 'niższe niż ciśnienie w naczyniach włosowatych innych narządów' },
      { id: 'd', text: 'wyższe niż ciśnienie w naczyniach włosowatych innych narządów' },
      { id: 'e', text: 'stałe i niezależne od innych czynników' }
    ],
    correctOptionId: 'd',
    explanation: '🫘 Ciśnienie w kłębuszku = ~60 mmHg (WYŻSZE niż typowe włośniczki ~25 mmHg)! Dzięki temu możliwa filtracja. Utrzymywane przez autoregulację (zakres MAP 80-180 mmHg).',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-173',
    text: 'Współczynnik przesączania kłębuszkowego (Kf):',
    options: [
      { id: 'a', text: 'zależy od ilości białek osocza w przesączu kłębuszkowym' },
      { id: 'b', text: 'zależy od powierzchni błony filtracyjnej i jej przepuszczalności' },
      { id: 'c', text: 'zależy od wartości klirensu nerkowego' },
      { id: 'd', text: 'wynika z aktywności nabłonka kanalików nerkowych' },
      { id: 'e', text: 'jest wielkością stałą i niezależną od innych czynników' }
    ],
    correctOptionId: 'b',
    explanation: '📐 Kf = współczynnik ultrafiltracji = Lp × S (przepuszczalność hydrauliczna × powierzchnia). Zależy od powierzchni błony filtracyjnej i jej przepuszczalności. Zmienia się w chorobach (np. cukrzyca, KZN).',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-174',
    text: 'Komórki mezangium kłębuszków nerkowych:',
    options: [
      { id: 'a', text: 'kurczą się pod wpływem noradrenaliny i angiotensyny II' },
      { id: 'b', text: 'rozszerzają się pod wpływem angiotensyny II i dopaminy' },
      { id: 'c', text: 'kurczą się pod wpływem noradrenaliny i NO' },
      { id: 'd', text: 'rozszerzają się pod wpływem angiotensyny II i wazopresyny' },
      { id: 'e', text: 'kurczą się pod wpływem acetylocholiny' }
    ],
    correctOptionId: 'a',
    explanation: '🔄 Mezangium = "mięśnie gładkie" kłębuszka. SKURCZ: Ang II, NA, ADH, endotelina → ↓powierzchni filtracji → ↓GFR. ROZKURCZ: ANP, NO, dopamina, PGE₂.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-175',
    text: 'Renina jest wydzielana pod wpływem:',
    options: [
      { id: 'a', text: 'zwiększonego przepływu krwi przez tętnice nerkowe' },
      { id: 'b', text: 'niskiego stężenia Na⁺ w moczu pierwotnym w części dalszej kanalika' },
      { id: 'c', text: 'zwiększonego ciśnienia tętniczego' },
      { id: 'd', text: 'wysokiego stężenia Na⁺ w moczu pierwotnym w części dalszej kanalika' },
      { id: 'e', text: 'wysokiego stężenia K⁺ w moczu pierwotnym w części dalszej kanalika' }
    ],
    correctOptionId: 'b',
    explanation: '🧪 Renina wydzielana gdy: ↓ciśnienie w tętniczce doprowadzającej, ↓Na⁺ w plamce gęstej (macula densa), ↑aktywacja β₁ (współczulna). NISKI Na⁺ = sygnał hipowolemii → RAAS!',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-176',
    text: 'Przesącz kłębuszkowy (mocz pierwotny, ultraprzesącz) jest:',
    options: [
      { id: 'a', text: 'hipoosmotyczny w stosunku do osocza' },
      { id: 'b', text: 'hiperosmotyczny w stosunku do osocza' },
      { id: 'c', text: 'w zależności od potrzeb organizmu albo hipoosmotyczny albo hiperosmotyczny' },
      { id: 'd', text: 'brak prawidłowej odpowiedzi' },
      { id: 'e', text: 'izoosmotyczny w stosunku do osocza' }
    ],
    correctOptionId: 'e',
    explanation: '💧 Mocz PIERWOTNY = ultraprzesącz = IZOOSMOTYCZNY z osoczem (~285-300 mOsm/kg). Różni się tylko brakiem białek. Zagęszczanie/rozcieńczanie zachodzi PÓŹNIEJ w kanalikach i pętli!',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-177',
    text: 'Podczas oddawania moczu zachodzi:',
    options: [
      { id: 'a', text: 'rozkurcz m. gładkiego w ścianie pęcherza i skurcz mm. poprzecznie prążkowanych zwieraczy' },
      { id: 'b', text: 'skurcz m. gładkiego w ścianie pęcherza i rozkurcz mm. poprzecznie prążkowanych zwieraczy' },
      { id: 'c', text: 'rozkurcz m. poprzecznie prążkowanego w ścianie pęcherza i skurcz mm. gładkich zwieraczy' },
      { id: 'd', text: 'skurcz m. poprzecznie prążkowanego w ścianie pęcherza i rozkurcz mm. gładkich zwieraczy' },
      { id: 'e', text: 'brak prawidłowej odpowiedzi' }
    ],
    correctOptionId: 'b',
    explanation: '🚽 Mikcja: SKURCZ wypieracza (m. gładki, parasympatyczny) + ROZKURCZ zwieraczy (zewnętrzny = pp, wewnętrzny = gładki). Koordynacja przez ośrodek Barringtona w moście.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-178',
    text: 'Komórki nabłonka części wstępującej pętli nefronu są:',
    options: [
      { id: 'a', text: 'zawsze nieprzenikliwe dla wody' },
      { id: 'b', text: 'zawsze nieprzenikliwe dla jonów sodu' },
      { id: 'c', text: 'okresowo nieprzenikliwe dla jonów sodu' },
      { id: 'd', text: 'okresowo nieprzenikliwe dla wody' },
      { id: 'e', text: 'brak prawidłowej odpowiedzi' }
    ],
    correctOptionId: 'a',
    explanation: '🔒 Grube ramię wstępujące = ZAWSZE nieprzenikliwe dla wody (brak akwaporyn)! Aktywnie reabsorbuje Na⁺/K⁺/2Cl⁻ (NKCC2) → rozcieńcza mocz, tworzy gradient korowo-rdzeniowy.',
    topic: 'S-7: Układ wydalniczy.'
  },
  // ============================================================================
  // S-9: UKŁAD WEWNĄTRZWYDZIELNICZY I ROZRODCZY
  // ============================================================================
  {
    id: 'physio-exam-179',
    text: 'Zmniejszenie wydzielania insuliny i glukagonu w wyspach trzustkowych następuje po aktywacji układu współczulnego i pobudzeniu receptorów adrenergicznych typu:',
    options: [
      { id: 'a', text: 'alfa 1' },
      { id: 'b', text: 'alfa 2' },
      { id: 'c', text: 'beta 1' },
      { id: 'd', text: 'beta 2' },
      { id: 'e', text: 'beta 3' }
    ],
    correctOptionId: 'a',
    explanation: '🔴 Receptory α1 = HAMUJĄ wydzielanie insuliny i glukagonu! β2 natomiast POBUDZA wydzielanie insuliny i glukagonu. W stresie: α1 > β2 → hiperglikemia stresowa.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-180',
    text: 'Wydzielanie gonadotropiny kosmówkowej charakteryzuje się:',
    options: [
      { id: 'a', text: 'wydzielanie rozpoczyna się w dwudziestym tygodniu i stopniowo narasta do końca ciąży' },
      { id: 'b', text: 'wydzielanie rozpoczyna się od pierwszych dni, szczyt w 10 tygodniu, następnie spada i około 20 tygodnia ustala się na niższym stałym poziomie' },
      { id: 'c', text: 'wydzielanie rozpoczyna się od pierwszych dni i osiąga szczyt w 10 tygodniu, który utrzymuje się do końca ciąży' },
      { id: 'd', text: 'wydzielanie rozpoczyna się na dwa tygodnie przed porodem' },
      { id: 'e', text: 'wydzielanie rozpoczyna się od pierwszych dni i stopniowo narasta do końca ciąży' }
    ],
    correctOptionId: 'b',
    explanation: '🤰 hCG: wykrywalne od ~8-10 dni po zapłodnieniu, SZCZYT w 10-12 tyg (~100 000 IU/L), potem SPADA i stabilizuje się (~10 000 IU/L). Podtrzymuje ciałko żółte do czasu przejęcia przez łożysko.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-181',
    text: 'Czynniki pobudzające wydzielanie hormonu wzrostu:',
    options: [
      { id: 'a', text: 'wzrost stężenia wolnych kwasów tłuszczowych' },
      { id: 'b', text: 'somatomedyny' },
      { id: 'c', text: 'kortyzol' },
      { id: 'd', text: 'agoniści receptorów beta-adrenergicznych' },
      { id: 'e', text: 'grelina' }
    ],
    correctOptionId: 'e',
    explanation: '🍽️ GRELINA = potężny stymulator GH! Produkowana w żołądku na czczo. Pobudzają też: GHRH, hipoglikemia, aminokwasy, sen, stres, ćwiczenia. Hamują: somatomedyny (IGF-1), FFA, hiperglikemia.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-182',
    text: 'Efekty metaboliczne katecholamin to:',
    options: [
      { id: 'a', text: 'zahamowanie glikogenolizy w wątrobie i mięśniach' },
      { id: 'b', text: 'zmniejszenie lipolizy' },
      { id: 'c', text: 'zmniejszenie uwalniania wolnych kwasów tłuszczowych' },
      { id: 'd', text: 'pobudzenie insulinozależnego wychwytu glukozy przez mięśnie' },
      { id: 'e', text: 'pobudzenie wydzielania glukagonu' }
    ],
    correctOptionId: 'e',
    explanation: '🏃 Katecholaminy = "hormony stresu"! POBUDZAJĄ: glikogenolizę, glukoneogenezę, lipolizę, wydzielanie glukagonu (β₂). HAMUJĄ: insulinę (α₂), wychwyt glukozy. Efekt = HIPERGLIKEMIA.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-183',
    text: 'Działanie biologiczne aldosteronu:',
    options: [
      { id: 'a', text: 'zwiększa wchłanianie zwrotne jonów Na⁺ przez komórki kanalików zbiorczych' },
      { id: 'b', text: 'zwiększa wchłanianie zwrotne jonów K⁺ przez komórki kanalików zbiorczych' },
      { id: 'c', text: 'zmniejsza wydzielanie jonów H⁺ w kanalikach zbiorczych i dystalnych' },
      { id: 'd', text: 'pobudza wydzielanie jonów Na⁺ przez komórki gruczołów potowych' },
      { id: 'e', text: 'pobudza wchłanianie jonów K⁺ przez komórki gruczołów potowych' }
    ],
    correctOptionId: 'a',
    explanation: '🧂 Aldosteron: ↑reabsorpcja Na⁺ (ENaC), ↑wydzielanie K⁺ i H⁺ w kanalikach zbiorczych. Działa też na: gruczoły potowe (↓Na⁺ w pocie), ślinianki, jelito. "Zatrzymuje sód, wyrzuca potas".',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-184',
    text: 'Regulacja wydzielania hormonów gruczołu tarczowego:',
    options: [
      { id: 'a', text: 'aktywność wydzielnicza zmienia się w ciągu doby, ze szczytem w godzinach południowych' },
      { id: 'b', text: 'aktywność wydzielnicza jest większa w lecie' },
      { id: 'c', text: 'czynnikami pobudzającymi jest: ciepło, stres, T3, T4' },
      { id: 'd', text: 'czynnikami hamującymi jest: zimno, długotrwałe emocje, sen' },
      { id: 'e', text: 'hamująco na wydzielanie TRH wpływają hormon adrenokortykotropowy i glikokortykoidy' }
    ],
    correctOptionId: 'e',
    explanation: '🦋 Glikokortykoidy i ACTH HAMUJĄ oś tarczycową (↓TRH). Fizjologicznie: zimno → ↑TRH, szczyt TSH nocą. T3/T4 hamują (feedback ujemny). Stres ostry → ↑, przewlekły → ↓.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-185',
    text: 'Do funkcji glukagonu możemy zaliczyć:',
    options: [
      { id: 'a', text: 'stymulację glikogenezy w wątrobie' },
      { id: 'b', text: 'hamowanie rozkładu TAG w adipocytach' },
      { id: 'c', text: 'w dużych dawkach zwęża naczynia wieńcowe' },
      { id: 'd', text: 'w dużych dawkach działa inotropowo dodatnio' },
      { id: 'e', text: 'pobudza czynności motoryczne żołądka' }
    ],
    correctOptionId: 'd',
    explanation: '💓 Glukagon w dużych dawkach = efekt INOTROPOWY (+) na serce! Działa przez własne receptory → ↑cAMP, niezależnie od β-adrenergicznych. Używany w przedawkowaniu β-blokerów! Też: ↑glikogenolizę, ↑lipolizę, hamuje motorykę GI.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-186',
    text: 'Wskaż zdanie prawidłowe dotyczące drugiego okresu porodu:',
    options: [
      { id: 'a', text: 'obejmuje czas od rytmicznych skurczów do pełnego rozwarcia' },
      { id: 'b', text: 'obejmuje okres od pełnego rozwarcia do wydalenia płodu' },
      { id: 'c', text: 'obejmuje okres od wydalenia płodu do wydalenia łożyska' },
      { id: 'd', text: 'jest najdłuższym okresem porodu' },
      { id: 'e', text: 'trwa kilka minut' }
    ],
    correctOptionId: 'b',
    explanation: '👶 Okresy porodu: I = rozwarcie (0→10 cm, najdłuższy!), II = WYDALANIE PŁODU (pełne rozwarcie → urodzenie, 1-2h), III = wydalanie łożyska (15-30 min), IV = wczesny połóg.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-187',
    text: 'Wskaż prawidłowe stwierdzenie dotyczące porodu:',
    options: [
      { id: 'a', text: 'progesteron zwiększa aktywność skurczową macicy' },
      { id: 'b', text: 'pod wpływem kortyzolu zwiększa się aktywność skurczowa macicy' },
      { id: 'c', text: 'za wzrost receptorów oksytocynowych odpowiada progesteron' },
      { id: 'd', text: 'oksytocyna zmniejsza skurcze macicy' },
      { id: 'e', text: 'efekty skurczowe oksytocyny są osłabione przez prostaglandyny' }
    ],
    correctOptionId: 'b',
    explanation: '🤰 Kortyzol płodowy → ↑aktywność 17α-hydroksylazy w łożysku → ↓progesteron, ↑estrogeny → ↑receptory oksytocyny → ↑kurczliwość. Progesteron = "hormon ciąży" HAMUJE skurcze!',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-188',
    text: 'Wydzielanie laktogenu łożyskowego charakteryzuje się:',
    options: [
      { id: 'a', text: 'zaczyna się pod koniec ciąży, na dwa tygodnie przed porodem' },
      { id: 'b', text: 'już od pierwszych dni ciąży jego stężenie jest tak duże, że można je oznaczyć' },
      { id: 'c', text: 'rozpoczyna się bardzo wcześnie, ale dopiero po 4-5 tygodniach można oznaczyć jego stężenie' },
      { id: 'd', text: 'rozpoczyna się w 10 tyg ciąży i osiąga szczyt w 20 tyg, następnie się obniża' },
      { id: 'e', text: 'rozpoczyna się w 20 tyg ciąży i rośnie do końca ciąży' }
    ],
    correctOptionId: 'c',
    explanation: '🤱 hPL (laktogen łożyskowy): produkcja od początku, ale WYKRYWALNY dopiero po 4-5 tyg. Rośnie LINIOWO do końca ciąży (proporcjonalnie do masy łożyska). Funkcja: insulinooporność matki → więcej glukozy dla płodu.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-189',
    text: 'Wskaż prawidłowe stwierdzenie dotyczące oksytocyny:',
    options: [
      { id: 'a', text: 'uwalnia się w sposób ciągły z części nerwowej przysadki' },
      { id: 'b', text: 'jej wytwarzanie hamowane jest przez estrogeny' },
      { id: 'c', text: 'jej wytwarzanie pobudzane jest przez progesteron i katecholaminę' },
      { id: 'd', text: 'jest transportowana w połączeniu z neurofizyną I do przedniego płata przysadki' },
      { id: 'e', text: 'u mężczyzn podstawowy poziom oksytocyny jest taki sam jak u kobiet' }
    ],
    correctOptionId: 'e',
    explanation: '💕 Oksytocyna: podstawowy poziom TAKI SAM u obu płci! Pulsacyjne wydzielanie (nie ciągłe), estrogeny POBUDZAJĄ (nie hamują), progesteron hamuje, transportowana z neurofizyną I do TYLNEGO płata przysadki.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  // ============================================================================
  // S-8: UKŁAD POKARMOWY
  // ============================================================================
  {
    id: 'physio-exam-190',
    text: 'Błędne stwierdzenie na temat wydzielania żółci:',
    options: [
      { id: 'a', text: 'przewód żółciowy wspólny - ujście do dwunastnicy w brodawce Vatera' },
      { id: 'b', text: 'przewód żółciowy wspólny otacza zwieracz Oddiego' },
      { id: 'c', text: 'żółć wątrobowa zawiera 97% wody, a pęcherzykowa 89%' },
      { id: 'd', text: 'kwasy żółciowe skoniugowane z glicyną (30%) i tauryną (70%)' },
      { id: 'e', text: 'pierwotne kwasy żółciowe - cholowy i chenodeoksycholowy' }
    ],
    correctOptionId: 'd',
    explanation: '❌ BŁĄD! Proporcje koniugacji: glicyna ~70%, tauryna ~30% (NIE odwrotnie!). Najbardziej błędna odpowiedź D.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-191',
    text: 'Błędne stwierdzenie o podstawowej przemianie materii:',
    options: [
      { id: 'a', text: 'większa u osób wyższych i o większej masie' },
      { id: 'b', text: 'stosunkowo największa u dzieci do 2 lat' },
      { id: 'c', text: 'większa w okresie dojrzewania' },
      { id: 'd', text: 'po 21 r.ż. spada o 2%/10 lat' },
      { id: 'e', text: 'podczas menstruacji i w II trymestrze ciąży następuje wzrost PPM, a w okresie karmienia piersią jego spadek' }
    ],
    correctOptionId: 'e',
    explanation: '❌ BŁĄD! W okresie KARMIENIA PIERSIĄ PPM jest ZWIĘKSZONA (produkcja mleka = ~500 kcal/dzień)! Nie spada. Menstruacja i ciąża rzeczywiście zwiększają PPM.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-192',
    text: 'Wskaż prawidłowe stwierdzenie dotyczące regulacji neurohormonalnej pracy gruczołów ślinowych:',
    options: [
      { id: 'a', text: 'przedzwojowe nerwy uwalniają ACh pobudzającą receptory M2' },
      { id: 'b', text: 'przedzwojowe nerwy uwalniają noradrenalinę pobudzającą receptory M3' },
      { id: 'c', text: 'przedzwojowe nerwy uwalniają ACh hamującą receptory M3' },
      { id: 'd', text: 'przedzwojowe nerwy uwalniają ACh pobudzającą receptory M3' },
      { id: 'e', text: 'przedzwojowe nerwy uwalniają ACh pobudzającą receptory typu Beta' }
    ],
    correctOptionId: 'd',
    explanation: '💧 Włókna PRZEDZWOJOWE (zarówno współczulne, jak i przywspółczulne) = cholinergiczne → ACh → nikotynowe (zwój). Włókna ZAZWOJOWE przywspółczulne → ACh → M3 w gruczołach ślinowych → wydzielanie.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-193',
    text: 'Wskaż zdanie prawidłowo opisujące fizjologię motoryki przewodu pokarmowego:',
    options: [
      { id: 'a', text: 'skurcze rytmiczne występują w części wpustowej żołądka' },
      { id: 'b', text: 'miocyty są zaopatrywane przez zewnętrzne nerwy somatyczne' },
      { id: 'c', text: 'śródścienne sploty nerwowe odpowiadają za regulację zmiany napięcia warstwy mięśniowej' },
      { id: 'd', text: 'częstość BER jest większa w dwunastnicy niż w jelicie krętym' },
      { id: 'e', text: 'siła skurczu zależy od wzrostu przewodności dla K⁺' }
    ],
    correctOptionId: 'c',
    explanation: '🔄 Śródścienny układ nerwowy (ENS) = "mózg jelitowy"! Splot mięśniowy (Auerbacha) kontroluje MOTORYKĘ, splot podśluzówkowy (Meissnera) = wydzielanie. Autonomiczny wobec CNS.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-194',
    text: 'Czynnik wewnętrzny (IF) jest:',
    options: [
      { id: 'a', text: 'wydzielany przez komórki główne, niezbędny do wchłaniania witamin rozpuszczalnych w tłuszczach' },
      { id: 'b', text: 'wydzielany przez komórki główne, ogranicza wchłanianie żelaza' },
      { id: 'c', text: 'wydzielany przez komórki główne, niezbędny do wchłaniania witaminy B12' },
      { id: 'd', text: 'wydzielany przez komórki okładzinowe, niezbędny do wchłaniania witaminy B12' },
      { id: 'e', text: 'żadna z powyższych' }
    ],
    correctOptionId: 'd',
    explanation: '🔴 Czynnik wewnętrzny Castle\'a: z komórek OKŁADZINOWYCH (parietal cells) żołądka, wiąże B12 → wchłanianie w krętnicę. Brak IF = niedokrwistość złośliwa. Komórki główne = pepsynogen.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-195',
    text: 'Wskaż prawidłowe stwierdzenie dotyczące systemu regulacyjnego głodu i sytości:',
    options: [
      { id: 'a', text: 'czynnikami anoreksygenicznymi są neuropeptyd Y, AgRP, oreksyny, grelina' },
      { id: 'b', text: 'leptyna informuje o aktualnej ilości pokarmu w przewodzie, grelina o zapasach energetycznych' },
      { id: 'c', text: 'neurony anoreksygeniczne wydzielają NPY i AgRP' },
      { id: 'd', text: 'leptyna działa przez receptor M1' },
      { id: 'e', text: 'grelina stymuluje pobór pokarmu przez aktywację neuronów NPY i AgRP, jej stężenie rośnie w niedożywieniu' }
    ],
    correctOptionId: 'e',
    explanation: '🍽️ GRELINA = "hormon głodu"! Z żołądka, ↑przed posiłkami, aktywuje neurony NPY/AgRP (oreksygeniczne). LEPTYNA = "hormon sytości" z adipocytów, aktywuje POMC/CART (anoreksygeniczne).',
    topic: 'S-8: Układ pokarmowy.'
  },
  // ============================================================================
  // S-5: UKŁAD ODDECHOWY
  // ============================================================================
  {
    id: 'physio-exam-196',
    text: 'Ciśnienie wewnątrzopłucnowe na szczycie wdechu wynosi:',
    options: [
      { id: 'a', text: '-3 cm H₂O' },
      { id: 'b', text: '-5 cm H₂O' },
      { id: 'c', text: '-8 cm H₂O' },
      { id: 'd', text: '-1 cm H₂O' },
      { id: 'e', text: '-2 cm H₂O' }
    ],
    correctOptionId: 'c',
    explanation: '🫁 Ciśnienie wewnątrzopłucnowe: spoczynek = -5 cm H₂O, SZCZYT WDECHU = -8 cm H₂O (najbardziej ujemne!), szczyt wydechu = -3 cm H₂O. Zawsze ujemne = utrzymuje płuca rozprężone.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-197',
    text: 'Wskaż BŁĘDNE stwierdzenie dotyczące układu oddechowego:',
    options: [
      { id: 'a', text: 'wdech polega na zwiększeniu wszystkich 3 wymiarów klatki piersiowej' },
      { id: 'b', text: 'wentylacja minutowa zależy od płci, masy ciała, metabolizmu' },
      { id: 'c', text: 'u człowieka nerwy współczulne unerwiają bezpośrednio mięśnie gładkie oskrzeli' },
      { id: 'd', text: 'zablokowanie receptorów M atropiną rozszerza tchawicę i oskrzela o 30-45%' },
      { id: 'e', text: 'łączna powierzchnia pęcherzyków płucnych wynosi około 70 m²' }
    ],
    correctOptionId: 'c',
    explanation: '❌ BŁĄD! U człowieka nerwy współczulne NIE unerwiają bezpośrednio mięśni gładkich oskrzeli! Rozszerzenie przez krążące katecholaminy (β₂). Parasympatyczne (n. X) = zwężają (M3).',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-198',
    text: 'Odruch Heringa-Breuera kontroluje oddychanie w wyniku pomiaru:',
    options: [
      { id: 'a', text: 'tętniczego ciśnienia krwi' },
      { id: 'b', text: 'oporu dróg oddechowych' },
      { id: 'c', text: 'stężenia CO₂ w płynie mózgowo-rdzeniowym' },
      { id: 'd', text: 'stopnia rozciągnięcia płuc' },
      { id: 'e', text: 'średnicy oskrzeli' }
    ],
    correctOptionId: 'd',
    explanation: '🫁 Odruch Heringa-Breuera (inflacyjny): receptory rozciągania w płucach → n. X → hamowanie wdechu. Zapobiega nadmiernemu rozdęciu. U dorosłych aktywny głównie przy TV >1L.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-199',
    text: 'Objętość zalegająca płuc to:',
    options: [
      { id: 'a', text: 'objętość powietrza wciąganego podczas jednego wdechu' },
      { id: 'b', text: 'objętość powietrza pozostająca w płucach po maksymalnym wydechu' },
      { id: 'c', text: 'objętość powietrza usunięta podczas pogłębionego wydechu' },
      { id: 'd', text: 'dodatkowa objętość dostająca się do płuc podczas pogłębionego wdechu' },
      { id: 'e', text: 'dodatkowa objętość wydostająca się z płuc podczas wydechu' }
    ],
    correctOptionId: 'b',
    explanation: '🫁 RV (objętość zalegająca) = powietrze NIEMOŻLIWE do wydmuchania! ~1200 ml, pozostaje po MAX wydechu. Zapobiega zapadaniu pęcherzyków. Nie można zmierzyć spirometrem (tylko pletyzmografią).',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-200',
    text: 'Przy tej samej wentylacji minutowej opór sprężysty:',
    options: [
      { id: 'a', text: 'będzie się zwiększał w miarę pogłębiania oddechów' },
      { id: 'b', text: 'będzie się zmniejszał w miarę pogłębiania oddechów' },
      { id: 'c', text: 'nie zmienia się w miarę pogłębiania oddechów' },
      { id: 'd', text: 'pogłębienie oddechów nie wpływa na opór sprężysty' },
      { id: 'e', text: 'brak prawidłowej odpowiedzi' }
    ],
    correctOptionId: 'a',
    explanation: '📈 Opór SPRĘŻYSTY (elastyczny) rośnie z objętością (płuca są jak balon - im bardziej rozdęte, tym trudniej dalej rozciągać). Przy głębszych oddechach = większy opór sprężysty, ale mniejszy opór oporowy (wolniejszy przepływ).',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-201',
    text: 'Wskaż zdanie prawidłowo charakteryzujące funkcję surfaktantu:',
    options: [
      { id: 'a', text: 'zwiększa napięcie powierzchniowe w pęcherzykach' },
      { id: 'b', text: 'nadaje poślizg podczas oddychania' },
      { id: 'c', text: 'chroni pęcherzyki przed zakażeniem' },
      { id: 'd', text: 'zapobiega zapadaniu się pęcherzyków' },
      { id: 'e', text: 'zwiększa ciśnienie w małych pęcherzykach' }
    ],
    correctOptionId: 'd',
    explanation: '🫧 Surfaktant = ZMNIEJSZA napięcie powierzchniowe → zapobiega ZAPADANIU (atelektazie) małych pęcherzyków! Wyrównuje ciśnienie między dużymi i małymi pęcherzykami (prawo Laplace\'a).',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-202',
    text: 'Wskaż prawidłowe stwierdzenie dotyczące barotraumy:',
    options: [
      { id: 'a', text: 'powstają pęcherzyki N₂ we krwi przy zbyt szybkim wynurzaniu' },
      { id: 'b', text: 'następuje kompresja lub rozprężanie gazu w jamach ciała podczas zanurzenia i wynurzenia' },
      { id: 'c', text: 'powstają pęcherzyki CO₂ we krwi przy zbyt szybkim wynurzaniu' },
      { id: 'd', text: 'następuje dekompresja gazu podczas zanurzenia' },
      { id: 'e', text: 'żadna odpowiedź nie jest prawidłowa' }
    ],
    correctOptionId: 'b',
    explanation: '🤿 BAROTRAUMA = uszkodzenie przez zmiany CIŚNIENIA (kompresja/rozprężanie gazów w jamach: ucho, zatoki, płuca). CHOROBA DEKOMPRESYJNA = pęcherzyki N₂ (to osobne zjawisko!).',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-203',
    text: 'Niewydolność oddechowa typu I (hipoksemiczna) według Campbella to:',
    options: [
      { id: 'a', text: 'pO₂ < 60 mmHg, przy prawidłowym lub obniżonym pCO₂' },
      { id: 'b', text: 'pO₂ > 60 mmHg, przy prawidłowym lub obniżonym pCO₂' },
      { id: 'c', text: 'pCO₂ > 45 mmHg i pO₂ < 80 mmHg' },
      { id: 'd', text: 'pCO₂ > 60 mmHg i pO₂ < 100 mmHg' },
      { id: 'e', text: 'żadna odpowiedź nie jest prawidłowa' }
    ],
    correctOptionId: 'a',
    explanation: '🫁 Niewydolność typu I = HIPOKSEMICZNA: pO₂ < 60 mmHg, pCO₂ N lub ↓. Przyczyna: zaburzenia V/Q, dyfuzji, shunt. Typ II = wentylacyjna: pCO₂ > 45 mmHg + hipoksemia.',
    topic: 'S-5: Układ oddechowy.'
  },
  // ============================================================================
  // S-2: HOMEOSTAZA. KREW.
  // ============================================================================
  {
    id: 'physio-exam-204',
    text: 'Pojęcie anapireksja oznacza:',
    options: [
      { id: 'a', text: 'podwyższenie temperatury w następstwie działania anapirektyn przy prawidłowym układzie termoregulacji' },
      { id: 'b', text: 'obniżenie temperatury na skutek uszkodzenia ośrodka termoregulacji' },
      { id: 'c', text: 'podwyższenie temperatury na skutek uszkodzenia ośrodka termoregulacji' },
      { id: 'd', text: 'obniżenie temperatury na skutek przestawienia punktu nastawczego ośrodka termoregulacji' },
      { id: 'e', text: 'obniżenie temperatury spowodowane uszkodzeniem mechanizmów wytwarzania ciepła' }
    ],
    correctOptionId: 'd',
    explanation: '🌡️ ANAPIREKSJA = kontrolowane OBNIŻENIE temperatury przez przestawienie "termostatu" w podwzgórzu (punkt nastawczy W DÓŁ). Przeciwieństwo gorączki. Np. w sepsie, hibernacji.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-205',
    text: 'W warunkach prawidłowych luka anionowa wynosi:',
    options: [
      { id: 'a', text: '4-8 mEq/L' },
      { id: 'b', text: '8-12 mEq/L' },
      { id: 'c', text: '16-20 mEq/L' },
      { id: 'd', text: '5-10 mEq/L' },
      { id: 'e', text: '2-6 mEq/L' }
    ],
    correctOptionId: 'b',
    explanation: '🧮 Luka anionowa = Na⁺ - (Cl⁻ + HCO₃⁻) = 8-12 mEq/L (lub 3-11 z K⁺). Zwiększona: kwasica metaboliczna z nieoznaczonych anionów (mleczany, ketony, toksyny). Normalna: utrata HCO₃⁻.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-206',
    text: 'Czynnikiem NIE wywołującym przesunięcia krzywej dysocjacji oksyhemoglobiny w prawo jest:',
    options: [
      { id: 'a', text: 'spadek stężenia 2,3-DPG' },
      { id: 'b', text: 'wzrost pCO₂' },
      { id: 'c', text: 'wzrost temperatury' },
      { id: 'd', text: 'spadek pH' },
      { id: 'e', text: 'wzrost stężenia hemoglobiny we krwi' }
    ],
    correctOptionId: 'a',
    explanation: '➡️ W PRAWO (łatwiejsze oddawanie O₂): ↑pCO₂, ↑temp, ↓pH, ↑2,3-DPG. SPADEK 2,3-DPG → W LEWO! Stężenie Hb nie wpływa na powinowactwo (wpływa na pojemność tlenową).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-207',
    text: 'Funkcją białka C jest inaktywacja czynników krzepnięcia:',
    options: [
      { id: 'a', text: 'Va i VIIIa' },
      { id: 'b', text: 'IIa i VIIa' },
      { id: 'c', text: 'IIIa i VIa' },
      { id: 'd', text: 'Va i IXa' },
      { id: 'e', text: 'Xa i XIIa' }
    ],
    correctOptionId: 'a',
    explanation: '🛡️ Białko C (aktywowane przez trombinę-trombomodulinę) inaktywuje czynniki Va i VIIIa! Kofaktor = białko S. Niedobór → trombofilia. Mnemotechnika: "C inaktywuje 5 i 8".',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-208',
    text: 'Do czynników układu krzepnięcia, w których wytwarzaniu wymagana jest witamina K należą:',
    options: [
      { id: 'a', text: 'II, V, VII' },
      { id: 'b', text: 'V, VIII, XII' },
      { id: 'c', text: 'VI, VII, VIII' },
      { id: 'd', text: 'V, X, XII' },
      { id: 'e', text: 'II, VII, X' }
    ],
    correctOptionId: 'e',
    explanation: '💊 Wit. K-zależne = II, VII, IX, X + białko C i S! Mnemotechnika: "1972" (bez jedynki) lub "2, 7, 9, 10". V i VIII NIE są K-zależne.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-209',
    text: 'Prawidłowe stężenie jonów sodu w osoczu krwi dorosłego wynosi:',
    options: [
      { id: 'a', text: '3,5-5 mmol/L' },
      { id: 'b', text: '98-108 mmol/L' },
      { id: 'c', text: '1,25-2,5 mmol/L' },
      { id: 'd', text: '135-145 mmol/L' },
      { id: 'e', text: '67-89 mmol/L' }
    ],
    correctOptionId: 'd',
    explanation: '🧂 Na⁺ w osoczu = 135-145 mmol/L. Główny kation pozakomórkowy! A = K⁺, B = Cl⁻, C = Ca²⁺ całkowity. Mnemotechnika: "Sód = sto czterdzieści".',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-210',
    text: 'Ile procent całkowitej pojemności buforowej krwi stanowi bufor wodorowęglanowy?',
    options: [
      { id: 'a', text: '30%' },
      { id: 'b', text: '4%' },
      { id: 'c', text: '50%' },
      { id: 'd', text: '1-2%' },
      { id: 'e', text: '70%' }
    ],
    correctOptionId: 'e',
    explanation: '🧪 Bufor wodorowęglanowy = 70% całkowitej pojemności buforowej krwi! NAJWAŻNIEJSZY bufor - otwarty system połączony z płucami (CO₂) i nerkami (HCO₃⁻). Pozostałe: hemoglobinowy 20%, białczanowy 6%, fosforanowy 4%.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-211',
    text: 'Endogenne kannabinoidy powodują u człowieka hamowanie wydzielania:',
    options: [
      { id: 'a', text: 'serotoniny' },
      { id: 'b', text: 'acetylocholiny i histaminy' },
      { id: 'c', text: 'GABA i glutaminianu' },
      { id: 'd', text: 'adrenaliny i noradrenaliny' },
      { id: 'e', text: 'dopaminy' }
    ],
    correctOptionId: 'c',
    explanation: '🌿 Endokannabinoidy (anandamid, 2-AG) → receptory CB1 presynaptyczne → HAMUJĄ uwalnianie neuroprzekaźników: GABA i glutaminianu! Efekt zależy od typu neuronu (może być pobudzający lub hamujący).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-212',
    text: 'Wentylacja minutowa przy spokojnym oddechu wynosi:',
    options: [
      { id: 'a', text: '8 L/min' },
      { id: 'b', text: '4 L/min' },
      { id: 'c', text: '12 L/min' },
      { id: 'd', text: '2 L/min' },
      { id: 'e', text: '1 L/min' }
    ],
    correctOptionId: 'a',
    explanation: '🫁 MV = TV × f = 500 ml × 12-16/min = 6-8 L/min. Przy spokojnym oddychaniu ~7-8 L/min. Wentylacja pęcherzykowa = (TV - VD) × f ≈ 4-5 L/min.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-213',
    text: 'Wybierz prawidłowe stwierdzenie w odniesieniu do średnicy oskrzelików:',
    options: [
      { id: 'a', text: 'kontrolowana przez wiązki mięśnia szkieletowego' },
      { id: 'b', text: 'zwiększa się pod wpływem przywspółczulnego układu nerwowego' },
      { id: 'c', text: 'głównie regulowana przez układ wydzielania wewnętrznego' },
      { id: 'd', text: 'zmniejszona przez płytki chrzęstne' },
      { id: 'e', text: 'jest stała i nie podlega żadnym wpływom' }
    ],
    correctOptionId: 'c',
    explanation: '🫁 Oskrzeliki = mięśnie GŁADKIE (nie szkieletowe!). Parasympatyczny (ACh) = ZWĘŻA (M3). Rozszerzenie głównie przez KRĄŻĄCE KATECHOLAMINY (β₂) - u człowieka brak bezpośredniego unerwienia współczulnego!',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-214',
    text: 'W której z poniższych struktur serca człowieka występuje najmniejsza szybkość przewodzenia impulsów?',
    options: [
      { id: 'a', text: 'włókna Purkinjego' },
      { id: 'b', text: 'pęczek przedsionkowo-komorowy (Hisa)' },
      { id: 'c', text: 'węzeł przedsionkowo-komorowy' },
      { id: 'd', text: 'mięśniówka komór' },
      { id: 'e', text: 'lewy przedsionek' }
    ],
    correctOptionId: 'c',
    explanation: '🐌 Węzeł AV = NAJWOLNIEJSZE przewodzenie w sercu (~0,02-0,05 m/s)! Celowe opóźnienie pozwala przedsionkom się opróżnić. Włókna Purkinjego = najszybsze (2-4 m/s).',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-215',
    text: 'Typowym efektem odruchu Bainbridge\'a jest dodatni efekt:',
    options: [
      { id: 'a', text: 'dromotropowy' },
      { id: 'b', text: 'lusitropowy' },
      { id: 'c', text: 'chronotropowy' },
      { id: 'd', text: 'inotropowy' },
      { id: 'e', text: 'batmotropowy' }
    ],
    correctOptionId: 'c',
    explanation: '🫀 Odruch Bainbridge\'a: ↑ciśnienie w prawym przedsionku → ↑HR = efekt CHRONOTROPOWY (+)! Chrono = czas = częstość. Chroni przed zastojem żylnym.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-216',
    text: 'Frakcja wyrzutowa lewej komory serca (EF) jest to stosunek wielkości objętości wyrzutowej do:',
    options: [
      { id: 'a', text: 'pojemności minutowej serca' },
      { id: 'b', text: 'objętości końcowo-skurczowej' },
      { id: 'c', text: 'objętości końcowo-rozkurczowej' },
      { id: 'd', text: 'objętości lewej komory na koniec fazy rozkurczu izowolumetrycznego' },
      { id: 'e', text: 'częstości rytmu serca' }
    ],
    correctOptionId: 'c',
    explanation: '💓 EF = SV/EDV × 100%. Norma: 55-70%. EF = ile % krwi z komory zostaje wyrzucone. EDV ~120 ml, SV ~70 ml → EF ~58%.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-217',
    text: 'W czasie fazy skurczu izowolumetrycznego lewej komory serca następuje:',
    options: [
      { id: 'a', text: 'wzrost ciśnienia i objętości komory' },
      { id: 'b', text: 'spadek ciśnienia i objętości komory' },
      { id: 'c', text: 'spadek ciśnienia bez zmiany objętości komory' },
      { id: 'd', text: 'wzrost ciśnienia i zmniejszenie objętości komory' },
      { id: 'e', text: 'wzrost ciśnienia bez zmiany objętości komory' }
    ],
    correctOptionId: 'e',
    explanation: '📈 Skurcz IZOWOLUMETRYCZNY: wszystkie zastawki zamknięte → ciśnienie ROŚNIE, objętość STAŁA! Trwa do momentu gdy P > ciśnienie w aorcie → otwiera się zastawka aortalna.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-218',
    text: 'Załamek P w zapisie EKG obrazuje:',
    options: [
      { id: 'a', text: 'skurcz komór' },
      { id: 'b', text: 'repolaryzację przedsionków' },
      { id: 'c', text: 'depolaryzację przedsionków' },
      { id: 'd', text: 'depolaryzację komór' },
      { id: 'e', text: 'repolaryzację komór' }
    ],
    correctOptionId: 'c',
    explanation: '📊 EKG: P = depolaryzacja Przedsionków, QRS = depolaryzacja komór, T = repolaryzacja komór. Repolaryzacja przedsionków ukryta w QRS. Mnemotechnika: P jak Przedsionki!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-219',
    text: 'Podczas ćwiczeń z fizjologii studenci zmierzyli ciśnienie tętnicze krwi. Uzyskali wynik 122/70 mmHg. Ciśnienie to należy wg klasyfikacji uznać za:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'prawidłowe' },
      { id: 'e', text: 'optymalne' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 122/70: SBP 122 jest w zakresie 120-139 (podwyższone), DBP 70 jest w zakresie 70-89 (podwyższone). Oba = PODWYŻSZONE. W starej klasyfikacji ESC to było "prawidłowe" (120-129 mmHg dla SBP).',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-220',
    text: 'W wyniku pobudzenia baroreceptorów tętniczych dochodzi do:',
    options: [
      { id: 'a', text: 'dodatniego efektu chronotropowego' },
      { id: 'b', text: 'zahamowania diurezy' },
      { id: 'c', text: 'wzrostu wydzielania wazopresyny' },
      { id: 'd', text: 'efektu inotropowego dodatniego' },
      { id: 'e', text: 'rozkurczu naczyń oporowych krążenia dużego' }
    ],
    correctOptionId: 'e',
    explanation: '📉 Baroreceptory (↑BP) → ↑impulsacja → hamowanie współczulnego, pobudzenie przywspółczulnego → ROZKURCZ naczyń, ↓HR, ↓siła skurczu. Efekt = obniżenie ciśnienia!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-221',
    text: 'Pobudzenie którego typu receptorów w komórkach węzła zatokowo-przedsionkowego spowoduje zwiększenie częstości generowania samoczynnych spoczynkowych depolaryzacji?',
    options: [
      { id: 'a', text: 'receptor adrenergiczny typu β₂' },
      { id: 'b', text: 'receptor adrenergiczny typu β₁' },
      { id: 'c', text: 'receptor adrenergiczny typu α₁' },
      { id: 'd', text: 'receptor cholinergiczny typu nikotynowego' },
      { id: 'e', text: 'receptor adrenergiczny α₂' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Węzeł SA: receptory β₁ → ↑cAMP → ↑prąd If → szybsza depolaryzacja rozkurczowa → TACHYKARDIA! M₂ (muskarynowy) = bradykardia. β₂ głównie w oskrzelach i naczyniach.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-222',
    text: 'Częstość generowania samoczynnych spoczynkowych depolaryzacji w pęczku przedsionkowo-komorowym (Hisa) wynosi:',
    options: [
      { id: 'a', text: '40-70/min' },
      { id: 'b', text: '25-40/min' },
      { id: 'c', text: '10-25/min' },
      { id: 'd', text: '80-120/min' },
      { id: 'e', text: '50-100/min' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Hierarchia automatyzmu: SA = 60-100/min, AV = 40-60/min, pęczek Hisa = 25-40/min, Purkinje = 15-40/min. Pęczek Hisa jako rozrusznik zastępczy = 25-40/min.',
    topic: 'S-6: Układ krążenia.'
  },
  // ============================================================================
  // S-1: POBUDLIWOŚĆ. MIĘŚNIE.
  // ============================================================================
  {
    id: 'physio-exam-223',
    text: 'W skład jednostki motorycznej wchodzi:',
    options: [
      { id: 'a', text: 'gamma-motoneuron' },
      { id: 'b', text: 'alfa-motoneuron' },
      { id: 'c', text: 'wrzeciono nerwowo-mięśniowe' },
      { id: 'd', text: 'neuron drogi korowo-rdzeniowej' },
      { id: 'e', text: 'ciałko Golgiego' }
    ],
    correctOptionId: 'b',
    explanation: '💪 Jednostka motoryczna = ALFA-motoneuron + wszystkie włókna mięśniowe przez niego unerwione. Gamma-motoneuron unerwia wrzeciona (intrafuzalne). Golgi = receptor ścięgnisty.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-224',
    text: 'Depolaryzacja w neuronie spowodowana jest:',
    options: [
      { id: 'a', text: 'dokomórkowym napływem jonów wapnia' },
      { id: 'b', text: 'dokomórkowym napływem jonów sodu' },
      { id: 'c', text: 'odkomórkowym wypływem jonów potasu' },
      { id: 'd', text: 'dokomórkowym napływem jonów potasu' },
      { id: 'e', text: 'odkomórkowym wypływem jonów sodu' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Depolaryzacja = NAPŁYW Na⁺! Kanały Na⁺ zależne od napięcia otwierają się → Na⁺ wpływa zgodnie z gradientem → potencjał staje się mniej ujemny. Wypływ K⁺ = repolaryzacja.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  // ============================================================================
  // S-4: RECEPTORY
  // ============================================================================
  {
    id: 'physio-exam-225',
    text: 'Czynnikiem pobudzającym nocyceptory po uszkodzeniu tkanki jest:',
    options: [
      { id: 'a', text: 'wazopresyna' },
      { id: 'b', text: 'acetylocholina' },
      { id: 'c', text: 'bradykinina' },
      { id: 'd', text: 'oksytocyna' },
      { id: 'e', text: 'adrenalina' }
    ],
    correctOptionId: 'c',
    explanation: '🔥 BRADYKININA = jeden z najsilniejszych aktywatorów bólu! Uwalniana przy uszkodzeniu tkanek. Inne algogeny: histamina, serotonina, prostaglandyny, substancja P, H⁺, K⁺, ATP.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-226',
    text: 'Moc skupiająca układu optycznego (refrakcja oka) przy patrzeniu do dali wynosi:',
    options: [
      { id: 'a', text: '100-200 D' },
      { id: 'b', text: '20-40 D' },
      { id: 'c', text: '10-20 D' },
      { id: 'd', text: '60-70 D' },
      { id: 'e', text: '40-50 D' }
    ],
    correctOptionId: 'd',
    explanation: '👁️ Refrakcja oka = ~60 D (rogówka ~43 D + soczewka ~17 D). Przy akomodacji soczewka może zwiększyć moc o ~12 D. Mnemotechnika: "Oko ma MOC 60".',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-227',
    text: 'Ludzie młodzi prawidłowo słyszą dźwięki o częstotliwości:',
    options: [
      { id: 'a', text: '16-20000 Hz' },
      { id: 'b', text: '100-4500 Hz' },
      { id: 'c', text: '1000-40000 Hz' },
      { id: 'd', text: '200-4000 Hz' },
      { id: 'e', text: '4000-10000 Hz' }
    ],
    correctOptionId: 'a',
    explanation: '👂 Zakres słyszalności człowieka: 16 Hz - 20 000 Hz. Najlepsza czułość: 1000-4000 Hz (zakres mowy). Z wiekiem górna granica spada (prezbiacusis).',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-228',
    text: 'Wskaż receptory dotyku:',
    options: [
      { id: 'a', text: 'zakończenia pierścieniowo-spiralne we wrzecionach' },
      { id: 'b', text: 'ciałka ścięgniste Golgiego' },
      { id: 'c', text: 'ciałka Ruffiniego' },
      { id: 'd', text: 'ciałka Meissnera' },
      { id: 'e', text: 'wolne zakończenia nerwowe' }
    ],
    correctOptionId: 'd',
    explanation: '✋ Ciałka MEISSNERA = receptory DOTYKU (szybko adaptujące, wibracje niskiej częst.). Ruffini = rozciąganie skóry. Golgi = napięcie ścięgna. Wrzeciona = propriocepcja.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-229',
    text: 'Niezborność oka to wada, w której:',
    options: [
      { id: 'a', text: 'układ optyczny zbyt silnie załamuje promienie' },
      { id: 'b', text: 'występuje uszkodzenie ciała szklistego' },
      { id: 'c', text: 'występuje znaczna różnica promieni krzywizny rogówki w dwóch płaszczyznach' },
      { id: 'd', text: 'układ optyczny zbyt słabo załamuje promienie' },
      { id: 'e', text: 'występuje uszkodzenie siatkówki oka' }
    ],
    correctOptionId: 'c',
    explanation: '👁️ Astygmatyzm (niezborność) = różna krzywizna rogówki w różnych płaszczyznach → promienie nie skupiają się w jednym punkcie. Korekcja: soczewki cylindryczne/toryczne.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-230',
    text: 'Dostosowanie krzywizny soczewki do odległości obserwowanego przedmiotu to:',
    options: [
      { id: 'a', text: 'akomodacja' },
      { id: 'b', text: 'paralaksa' },
      { id: 'c', text: 'konwergencja' },
      { id: 'd', text: 'refrakcja' },
      { id: 'e', text: 'emetropia' }
    ],
    correctOptionId: 'a',
    explanation: '🔍 AKOMODACJA = zmiana kształtu soczewki (mięsień rzęskowy). Konwergencja = zbieżność oczu. Refrakcja = załamanie światła. Emetropia = wzrok prawidłowy (bez wady).',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-231',
    text: 'Wskaż odpowiedź zawierającą receptory czucia głębokiego z układu ruchu:',
    options: [
      { id: 'a', text: 'zakończenia pierścieniowo-spiralne, ciałka buławkowate Golgiego' },
      { id: 'b', text: 'ciałka Meissnera, ciałka blaszkowate Paciniego' },
      { id: 'c', text: 'zakończenia pierścieniowo-spiralne, kolbki końcowe Krausego' },
      { id: 'd', text: 'zakończenia pierścieniowo-spiralne, ciałka Meissnera' },
      { id: 'e', text: 'ciałka Meissnera' }
    ],
    correctOptionId: 'a',
    explanation: '🎯 Proprioceptory (czucie głębokie): wrzeciona mięśniowe (zakończenia pierścieniowo-spiralne Ia + II) + narządy ścięgniste GOLGIEGO (Ib). Meissner/Pacini = eksterocepcja (skóra).',
    topic: 'S-4: Receptory.'
  },
  // ============================================================================
  // S-7: UKŁAD WYDALNICZY
  // ============================================================================
  {
    id: 'physio-exam-232',
    text: 'Wchłanianie jonów potasu w nerkach zachodzi w obrębie:',
    options: [
      { id: 'a', text: 'kanalików bliższych 20%, w pętli nefronu 70%' },
      { id: 'b', text: 'kanalików bliższych 70%, w pętli nefronu 20%' },
      { id: 'c', text: 'kanalików bliższych 40%, w pętli nefronu 20%, kanalikach dalszych 40%' },
      { id: 'd', text: 'kanalików bliższych 20%, w kanalikach dalszych 80%' },
      { id: 'e', text: 'kanalików bliższych 20%, w pętli nefronu 50%, kanalikach dalszych 30%' }
    ],
    correctOptionId: 'b',
    explanation: '🫘 Reabsorpcja K⁺: ~65-70% kanalik bliższy (paracelularnie z Na⁺ i wodą), ~25-30% pętla Henlego (NKCC2). W kanalikach zbiorczych = WYDZIELANIE K⁺ (aldosteron)!',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-233',
    text: 'Działając poprzez receptory V₁ₐ wazopresyna powoduje:',
    options: [
      { id: 'a', text: 'wzrost resorpcji wody w nerkach' },
      { id: 'b', text: 'zwiększenie produkcji białek mleka' },
      { id: 'c', text: 'hamowanie wydzielania ACTH' },
      { id: 'd', text: 'rozkurcz mięśni gładkich' },
      { id: 'e', text: 'skurcz mięśni gładkich' }
    ],
    correctOptionId: 'e',
    explanation: '💉 Receptory ADH: V₁ₐ = naczynia → SKURCZ (IP₃/Ca²⁺), V₁ᵦ = przysadka (ACTH), V₂ = nerki → resorpcja wody (cAMP/akwaporyny). Mnemotechnika: "V1A = Arteries = skurcz".',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-234',
    text: 'Autoregulacja przepływu nerkowego krwi polega na tym, że:',
    options: [
      { id: 'a', text: 'w naczyniach nerek nie obserwuje się zjawiska autoregulacji' },
      { id: 'b', text: 'nerkowy przepływ krwi jest względnie stały przy wahaniach ciśnienia 50-100 mmHg' },
      { id: 'c', text: 'nerkowy przepływ krwi zmienia się wraz ze zmianą ciśnienia' },
      { id: 'd', text: 'nerkowy przepływ krwi jest względnie stały przy wahaniach ciśnienia 80-200 mmHg' },
      { id: 'e', text: 'nerkowy przepływ krwi jest zawsze stały' }
    ],
    correctOptionId: 'd',
    explanation: '🫘 Autoregulacja nerkowa: RBF i GFR STAŁE przy MAP 80-180 (200) mmHg! Mechanizmy: miogenny (Baylissa) + feedback tubulo-kłębuszkowy (macula densa). Poniżej/powyżej = brak autoregulacji.',
    topic: 'S-7: Układ wydalniczy.'
  },
  // ============================================================================
  // S-2: HOMEOSTAZA. KREW.
  // ============================================================================
  {
    id: 'physio-exam-235',
    text: 'Pierwszą komórką w przebiegu erytropoezy, która nie posiada jądra komórkowego jest:',
    options: [
      { id: 'a', text: 'erytrocyt' },
      { id: 'b', text: 'retikulocyt' },
      { id: 'c', text: 'erytroblast kwasochłonny' },
      { id: 'd', text: 'proerytroblast' },
      { id: 'e', text: 'erytroblast zasadochłonny' }
    ],
    correctOptionId: 'b',
    explanation: '🔴 Erytropoeza: proerytroblast → erytroblasty (zasado-, wielobarcz-, kwasochłonny) → RETIKULOCYT (bez jądra, ale z resztkami RNA!) → erytrocyt. Retikulocyt = pierwsza bezjądrzasta.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-236',
    text: 'Leukocytoza fizjologiczna NIE występuje:',
    options: [
      { id: 'a', text: 'w stresie' },
      { id: 'b', text: 'po posiłku' },
      { id: 'c', text: 'po gorącej kąpieli' },
      { id: 'd', text: 'po dużym wysiłku fizycznym' },
      { id: 'e', text: 'podczas długotrwałego głodzenia się' }
    ],
    correctOptionId: 'e',
    explanation: '⬆️ Leukocytoza fizjologiczna: po posiłku, wysiłek, stres, gorąca kąpiel, ciąża, noworodki. GŁODZENIE → raczej ↓WBC (osłabienie odpowiedzi immunologicznej, brak mobilizacji).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-237',
    text: 'Czynnikiem zapoczątkowującym zewnątrzpochodny szlak krzepnięcia krwi jest:',
    options: [
      { id: 'a', text: 'czynnik VIIIa' },
      { id: 'b', text: 'czynnik Ia' },
      { id: 'c', text: 'czynnik Xa' },
      { id: 'd', text: 'tromboplastyna tkankowa' },
      { id: 'e', text: 'czynnik IIa' }
    ],
    correctOptionId: 'd',
    explanation: '🩸 Szlak ZEWNĄTRZPOCHODNY: TF (tromboplastyna tkankowa, czynnik III) + VIIa → aktywacja X. Szybki ale krótkotrwały. Wewnątrzpochodny: XII → XI → IX → X (wolniejszy).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-238',
    text: 'Do endogennych czynników hamujących krzepnięcie krwi należy:',
    options: [
      { id: 'a', text: 'heparyna' },
      { id: 'b', text: 'witamina K' },
      { id: 'c', text: 'warfaryna' },
      { id: 'd', text: 'aldosteron' },
      { id: 'e', text: 'hirudyna' }
    ],
    correctOptionId: 'a',
    explanation: '🛡️ Endogenne antykoagulanty: HEPARYNA (z mastocytów), antytrombina III, białko C i S, TFPI. Warfaryna/hirudyna = egzogenne leki. Witamina K = PRO-koagulacyjna!',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-239',
    text: 'Zasadnicze znaczenie w reakcjach nadwrażliwości typu I (reakcje anafilaktyczne) odgrywają:',
    options: [
      { id: 'a', text: 'bazofile' },
      { id: 'b', text: 'limfocyty T' },
      { id: 'c', text: 'neutrofile' },
      { id: 'd', text: 'monocyty' },
      { id: 'e', text: 'eozynofile' }
    ],
    correctOptionId: 'a',
    explanation: '🔴 Typ I = natychmiastowa/anafilaktyczna: IgE na BAZOFILACH i mastocytach → degranulacja → histamina, leukotrieny. Eozynofile = późna faza i typ II. Limfocyty T = typ IV.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-240',
    text: 'Prawidłowe stężenie jonów potasu w osoczu krwi dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '2,2-2,7 mmol/L' },
      { id: 'b', text: '1-1,3 mmol/L' },
      { id: 'c', text: '1,5-2,1 mmol/L' },
      { id: 'd', text: '3,5-5 mmol/L' },
      { id: 'e', text: '0,5-0,8 mmol/L' }
    ],
    correctOptionId: 'd',
    explanation: '🧪 K⁺ w osoczu = 3,5-5,0 mmol/L. Hipokaliemia <3,5, hiperkaliemia >5,5. Potas to główny kation WEWNĄTRZkomórkowy (~150 mmol/L w komórce vs ~4 w osoczu).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-241',
    text: 'Prawidłowe stężenie jonów wodorowęglanowych w osoczu krwi tętniczej wynosi:',
    options: [
      { id: 'a', text: '98-106 mmol/L' },
      { id: 'b', text: '3,5-6 mmol/L' },
      { id: 'c', text: '12-20 mmol/L' },
      { id: 'd', text: '22-26 mmol/L' },
      { id: 'e', text: '135-145 mmol/L' }
    ],
    correctOptionId: 'd',
    explanation: '🧪 HCO₃⁻ w osoczu = 22-26 mmol/L. Składnik buforu wodorowęglanowego. A = Cl⁻, B = K⁺ (błędnie), C = za niskie, E = Na⁺. Zmiana HCO₃⁻ = zaburzenia metaboliczne.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-242',
    text: 'Ile procent całkowitej pojemności buforowej krwi stanowi bufor wodorowęglanowy?',
    options: [
      { id: 'a', text: '50%' },
      { id: 'b', text: '4%' },
      { id: 'c', text: '30%' },
      { id: 'd', text: '70%' },
      { id: 'e', text: '1-2%' }
    ],
    correctOptionId: 'd',
    explanation: '🧪 Bufor wodorowęglanowy = 70% całkowitej pojemności buforowej krwi! NAJWAŻNIEJSZY bufor - otwarty system połączony z płucami (CO₂) i nerkami (HCO₃⁻). Pozostałe: hemoglobinowy 20%, białczanowy 6%, fosforanowy 4%.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-243',
    text: 'Wysycenie hemoglobiny tlenem NIE zależy od:',
    options: [
      { id: 'a', text: 'stężenia wazopresyny w osoczu' },
      { id: 'b', text: 'temperatury' },
      { id: 'c', text: 'prężności dwutlenku węgla' },
      { id: 'd', text: 'pH' },
      { id: 'e', text: 'prężności tlenu' }
    ],
    correctOptionId: 'a',
    explanation: '🔴 Saturacja Hb zależy od: pO₂, pH (efekt Bohra), pCO₂, temperatura, 2,3-DPG. WAZOPRESYNA nie wpływa na powinowactwo Hb do tlenu! Działa na nerki i naczynia.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-244',
    text: 'Transport dwutlenku węgla pod postacią karbaminohemoglobiny stanowi około:',
    options: [
      { id: 'a', text: '2%' },
      { id: 'b', text: '0,5%' },
      { id: 'c', text: '88%' },
      { id: 'd', text: '55%' },
      { id: 'e', text: '23%' }
    ],
    correctOptionId: 'e',
    explanation: '💨 Transport CO₂: ~70% jako HCO₃⁻, ~23% jako karbaminohemoglobina (HbCO₂ - CO₂ związany z grupami aminowymi Hb), ~7% rozpuszczony fizycznie. Mnemotechnika: "7-23-70". Tak wiemy, że w Traczyku jest 6% - takie są odpowiedzi podane przez katedrę, sory',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-245',
    text: 'W którym z wymienionych przypadków, w stanie kompensacji, dojdzie do zmniejszenia objętości przestrzeni zewnątrzkomórkowej?',
    options: [
      { id: 'a', text: 'odwodnienie hipoosmolarne' },
      { id: 'b', text: 'przewodnienie hipoosmolarne' },
      { id: 'c', text: 'przewodnienie hiperosmolarne' },
      { id: 'd', text: 'przewodnienie izoosmolarne i hipoosmolarne' },
      { id: 'e', text: 'przewodnienie izoosmolarne' }
    ],
    correctOptionId: 'a',
    explanation: `💧 1. Stan wyjściowy: Płyn pozakomórkowy (ECF) ma mniejsze stężenie substancji czynnych osmotycznie (jest hipoosmolarny) niż wnętrze komórki (ICF).
2. Osmoza: Woda zawsze wędruje tam, gdzie jest "gęściej" (wyższa osmolarność). W tym przypadku woda ucieka z ECF do wnętrza komórek.
3. Efekt końcowy:
• Objętość ECF maleje (to, o co pyta autor pytania).
• Objętość ICF rośnie.`,
    topic: 'S-2: Homeostaza. Krew.'
  },
  // ============================================================================
  // S-3: UKŁAD NERWOWY
  // ============================================================================
  {
    id: 'physio-exam-246',
    text: 'Odruchem monosynaptycznym NIE jest:',
    options: [
      { id: 'a', text: 'odruch kolanowy' },
      { id: 'b', text: 'odruch ze ścięgna Achillesa' },
      { id: 'c', text: 'odruch z mięśnia dwugłowego ramienia' },
      { id: 'd', text: 'odruch z trójgłowego ramienia' },
      { id: 'e', text: 'odruch rogówkowy' }
    ],
    correctOptionId: 'e',
    explanation: '🔄 Odruch ROGÓWKOWY = polisynaptyczny (n. V → pień mózgu → n. VII → m. okrężny oka). Odruchy rozciągowe (kolanowy, Achillesa, biceps, triceps) = MONOsynaptyczne (Ia → α-motoneuron).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-247',
    text: 'Które z poniższych cechuje współczulny układ nerwowy?',
    options: [
      { id: 'a', text: 'neurony przedzwojowe rozpoczynają się w segmentach S1-S4' },
      { id: 'b', text: 'neurony przedzwojowe są długie' },
      { id: 'c', text: 'zwoje zlokalizowane są w narządach efektorowych' },
      { id: 'd', text: 'neurony pozazwojowe rozpoczynają się w zwojach pnia współczulnego' },
      { id: 'e', text: 'neurony przedzwojowe uwalniają noradrenalinę' }
    ],
    correctOptionId: 'd',
    explanation: '🔥 Współczulny: przedzwojowe KRÓTKIE (Th1-L2/3), zwoje BLISKO kręgosłupa (pień współczulny), pozazwojowe DŁUGIE, uwalniają NA. Przedzwojowe zawsze ACh! S1-S4 = przywspółczulny.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-248',
    text: 'Odruchem bezwarunkowym jest wzrost wydzielania śliny w następstwie:',
    options: [
      { id: 'a', text: 'słyszenia odgłosów przygotowywanego jedzenia' },
      { id: 'b', text: 'pobudzenia chemoreceptorów języka roztworem kwasu cytrynowego' },
      { id: 'c', text: 'odczuwania zapachu jedzenia' },
      { id: 'd', text: 'widoku pożywienia' },
      { id: 'e', text: 'myślenia o jedzeniu' }
    ],
    correctOptionId: 'b',
    explanation: '🍋 Odruch BEZWARUNKOWY = wrodzony, nie wymaga nauki. Pobudzenie chemoreceptorów (smak kwaśny) → bezpośredni odruch. Widok, zapach, dźwięk jedzenia = odruchy WARUNKOWE (wyuczone, Pawłow).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-249',
    text: 'Ośrodek odruchu defekacji zlokalizowany jest w:',
    options: [
      { id: 'a', text: 'podwzgórzu' },
      { id: 'b', text: 'segmentach lędźwiowych rdzenia kręgowego' },
      { id: 'c', text: 'korze mózgowej' },
      { id: 'd', text: 'tworze siatkowatym pnia mózgu' },
      { id: 'e', text: 'segmentach krzyżowych rdzenia kręgowego' }
    ],
    correctOptionId: 'e',
    explanation: '💩 Ośrodek defekacji = segmenty KRZYŻOWE (S2-S4) rdzenia. Tak samo jak mikcja i erekcja! Mnemotechnika: "S2-S4 keeps the poop off the floor" (i "keeps your penis off the floor").',
    topic: 'S-3: Układ nerwowy.'
  },
  // ============================================================================
  // S-8: UKŁAD POKARMOWY
  // ============================================================================
  {
    id: 'physio-exam-250',
    text: 'Składnikiem soku żołądkowego NIE jest:',
    options: [
      { id: 'a', text: 'kwas solny' },
      { id: 'b', text: 'pepsynogen/pepsyna' },
      { id: 'c', text: 'gastryna' },
      { id: 'd', text: 'woda' },
      { id: 'e', text: 'czynnik wewnętrzny' }
    ],
    correctOptionId: 'c',
    explanation: '🔵 GASTRYNA to HORMON, nie składnik soku! Wydzielana przez komórki G do KRWI (nie do światła żołądka). Sok żołądkowy: HCl, pepsynogen, IF, mucyna, woda, elektrolity.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-251',
    text: 'Proces połykania składa się z:',
    options: [
      { id: 'a', text: 'fazy gardłowej, głowowej i przełykowej' },
      { id: 'b', text: 'fazy ustnej, krtaniowej i przełykowej' },
      { id: 'c', text: 'fazy głowowej, gardłowej i przełykowej' },
      { id: 'd', text: 'fazy ustnej, gardłowej i przełykowej' },
      { id: 'e', text: 'fazy gardłowej, krtaniowej i przełykowej' }
    ],
    correctOptionId: 'd',
    explanation: '🍽️ Fazy połykania: 1) USTNA (dowolna, formowanie kęsa), 2) GARDŁOWA (mimowolna, zamknięcie krtani, skurcz mięśni gardła), 3) PRZEŁYKOWA (perystaltyka). Mnemotechnika: U-G-P.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-252',
    text: 'Czynnikiem aktywującym lipazę trzustkową w świetle jelita cienkiego jest/są:',
    options: [
      { id: 'a', text: 'trypsyna' },
      { id: 'b', text: 'sole kwasów żółciowych' },
      { id: 'c', text: 'gastryna' },
      { id: 'd', text: 'pepsyna' },
      { id: 'e', text: 'sekretyna' }
    ],
    correctOptionId: 'b',
    explanation: '🟡 SOLE ŻÓŁCIOWE aktywują lipazę trzustkową + emulgują tłuszcze (↑powierzchnia). Lipaza działa na granicy woda-tłuszcz. Kolipaza stabilizuje lipazę. Trypsyna aktywuje inne proteazy.',
    topic: 'S-8: Układ pokarmowy.'
  },
  // ============================================================================
  // S-5: UKŁAD ODDECHOWY
  // ============================================================================
  {
    id: 'physio-exam-253',
    text: 'Przestrzeń martwa fizjologiczna w płucach obejmuje:',
    options: [
      { id: 'a', text: 'przestrzeń niezdolną z powodów anatomicznych do wymiany gazowej' },
      { id: 'b', text: 'przestrzeń pęcherzyków płucnych, w których nie dochodzi do wymiany gazowej' },
      { id: 'c', text: 'przestrzeń nazywaną objętością zalegającą' },
      { id: 'd', text: 'przestrzeń nazywaną czynnościową pojemnością zalegającą' },
      { id: 'e', text: 'jamę nosową, gardło, krtań, tchawicę, oskrzela, oskrzeliki' }
    ],
    correctOptionId: 'b',
    explanation: '🫁 Przestrzeń martwa: ANATOMICZNA (drogi oddechowe, ~150 ml) + PĘCHERZYKOWA (pęcherzyki bez perfuzji) = FIZJOLOGICZNA. Fizjologiczna > anatomiczna (uwzględnia wentylowane ale nie perfundowane pęcherzyki).',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-254',
    text: 'Wskaż stwierdzenie BŁĘDNIE charakteryzujące surfaktant:',
    options: [
      { id: 'a', text: 'wydzielana jest przez ziarniste pneumocyty' },
      { id: 'b', text: 'jest lipoproteiną (dipalmitoilofosfatydylocholina)' },
      { id: 'c', text: 'w czasie wdechu cząsteczki surfaktantu ulegają rozsunięciu' },
      { id: 'd', text: 'jest to substancja powierzchniowo czynna' },
      { id: 'e', text: 'zwiększa napięcie powierzchniowe w pęcherzykach płucnych' }
    ],
    correctOptionId: 'e',
    explanation: '❌ BŁĄD! Surfaktant ZMNIEJSZA (nie zwiększa) napięcie powierzchniowe! Zapobiega zapadaniu małych pęcherzyków. Wydzielany przez pneumocyty II (ziarniste). Niedobór = RDS u wcześniaków.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-255',
    text: 'Prawidłowa wartość pH osocza krwi tętniczej wynosi:',
    options: [
      { id: 'a', text: '7,35-7,45' },
      { id: 'b', text: '7,25-7,35' },
      { id: 'c', text: '7,45-7,55' },
      { id: 'd', text: '7,15-7,25' },
      { id: 'e', text: '7,55-7,65' }
    ],
    correctOptionId: 'a',
    explanation: '🧪 pH krwi tętniczej = 7,35-7,45 (średnio 7,40). <7,35 = kwasica, >7,45 = zasadowica. pH żylnej nieco niższe (~7,35). Utrzymywane przez bufory, płuca (CO₂), nerki (HCO₃⁻).',
    topic: 'S-2: Homeostaza. Krew.'
  },
    {
    id: 'physio-exam-256',
    text: 'Prawidłowe stężenie jonów potasu w osoczu krwi dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '135-145 mmol/L' },
      { id: 'b', text: '22-26 mmol/L' },
      { id: 'c', text: '3,5-5 mmol/L' },
      { id: 'd', text: '89-110 mmol/L' },
      { id: 'e', text: '15-28 mmol/L' }
    ],
    correctOptionId: 'c',
    explanation: '🧪 K⁺ w osoczu = 3,5-5,0 mmol/L. A = Na⁺, B = HCO₃⁻, D = Cl⁻ (błędnie). Potas = główny kation WEWNĄTRZkomórkowy (~150 mmol/L w komórce).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-257',
    text: 'W którym z wymienionych przypadków objętość płynu wewnątrzkomórkowego NIE wzrośnie?',
    options: [
      { id: 'a', text: 'odwodnienie hipoosmolarne' },
      { id: 'b', text: 'przewodnienie hipoosmolarne' },
      { id: 'c', text: 'przewodnienie hiperosmolarne' },
      { id: 'd', text: 'przewodnienie izoosmolarne i hipoosmolarne' },
      { id: 'e', text: 'przewodnienie izoosmolarne' }
    ],
    correctOptionId: 'c',
    explanation: '💧 Przewodnienie HIPEROSMOLARNE: ↑osmolalność ECF → woda wychodzi Z komórek → ICF MALEJE (nie rośnie)! W hipo- i izoosmolarnym przewodnieniu ICF rośnie lub nie zmienia się.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-258',
    text: 'Krew tętnicza: pH=7,41, pCO₂=47 mmHg, HCO₃⁻=28 mmol/L. Z czym mamy do czynienia?',
    options: [
      { id: 'a', text: 'nieskompensowana kwasica oddechowa' },
      { id: 'b', text: 'nieskompensowana kwasica metaboliczna' },
      { id: 'c', text: 'częściowo skompensowana kwasica metaboliczna' },
      { id: 'd', text: 'skompensowana kwasica oddechowa' },
      { id: 'e', text: 'skompensowana zasadowica metaboliczna' }
    ],
    correctOptionId: 'd',
    explanation: '🧪 pH 7,41 = N (7,35-7,45), pCO₂ ↑47 (N: 35-45) = kwasica oddechowa, HCO₃⁻ ↑28 = kompensacja metaboliczna. pH w normie = SKOMPENSOWANA kwasica oddechowa!',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-259',
    text: 'Ile procent całkowitej pojemności buforowej krwi stanowi bufor wodorowęglanowy?',
    options: [
      { id: 'a', text: '50%' },
      { id: 'b', text: '4%' },
      { id: 'c', text: '30%' },
      { id: 'd', text: '70%' },
      { id: 'e', text: '1-2%' }
    ],
    correctOptionId: 'd',
    explanation: '🧪 Bufor wodorowęglanowy = 70% całkowitej pojemności buforowej krwi! NAJWAŻNIEJSZY bufor - otwarty system połączony z płucami (CO₂) i nerkami (HCO₃⁻). Pozostałe: hemoglobinowy 20%, białczanowy 6%, fosforanowy 4%.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-260',
    text: 'Komórki NK - wskaż BŁĘDNE zdanie dotyczące ich funkcji:',
    options: [
      { id: 'a', text: 'neutralizacja martwych komórek gospodarza' },
      { id: 'b', text: 'biorą udział w odpowiedzi swoistej' },
      { id: 'c', text: 'aktywacja makrofagów' },
      { id: 'd', text: 'wykazują aktywność cytotoksyczną' },
      { id: 'e', text: 'niszczą obce komórki za pomocą perforyny' }
    ],
    correctOptionId: 'b',
    explanation: '❌ NK = Natural Killers = odpowiedź NIESWOISTA (wrodzona)! Nie wymagają prezentacji antygenu przez MHC. Zabijają komórki nowotworowe i zakażone wirusami. Odpowiedź swoista = limfocyty T i B.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-261',
    text: 'Jakie przeciwciała ma na pewno osoba z grupą krwi A Rh(-)?',
    options: [
      { id: 'a', text: 'anty-B' },
      { id: 'b', text: 'anty-A i anty-B' },
      { id: 'c', text: 'anty-B i anty-D' },
      { id: 'd', text: 'anty-A i anty-D' },
      { id: 'e', text: 'anty-A, anty-B i anty-D' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 Grupa A = antygen A na krwinkach → przeciwciało ANTY-B w osoczu. Rh(-) = brak antygenu D, ale anty-D powstaje dopiero PO kontakcie z Rh(+) krwią (nie ma go "na pewno")!',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-262',
    text: 'Do endogennych czynników hamujących krzepnięcie krwi należy:',
    options: [
      { id: 'a', text: 'witamina K' },
      { id: 'b', text: 'warfaryna' },
      { id: 'c', text: 'aldosteron' },
      { id: 'd', text: 'hirudyna' },
      { id: 'e', text: 'heparyna' }
    ],
    correctOptionId: 'e',
    explanation: '🛡️ HEPARYNA = endogenny antykoagulant (z mastocytów, bazofilów). Warfaryna, hirudyna = egzogenne leki. Witamina K = PRO-krzepliwa. Aldosteron = nie ma związku z krzepnięciem.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  // ============================================================================
  // S-3: UKŁAD NERWOWY
  // ============================================================================
  {
    id: 'physio-exam-263',
    text: 'Wartość potencjału spoczynkowego w neuronie wynosi prawidłowo:',
    options: [
      { id: 'a', text: '+30 mV' },
      { id: 'b', text: '-50 mV' },
      { id: 'c', text: '-90 mV' },
      { id: 'd', text: '-70 mV' },
      { id: 'e', text: '+70 mV' }
    ],
    correctOptionId: 'd',
    explanation: '⚡ Potencjał spoczynkowy neuronu = -70 mV (wnętrze ujemne względem zewnątrz). Mięsień szkieletowy = -90 mV, serce = -90 mV (robocza) lub -60 mV (rozrusznikowa). Depolaryzacja → 0 → +30 mV.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-264',
    text: 'Sumowanie w czasie polega na:',
    options: [
      { id: 'a', text: 'sumowaniu impulsów z różnych synaps jednocześnie' },
      { id: 'b', text: 'sumowaniu impulsów przewodzonych przez synapsy w odstępach krótszych niż 5 ms' },
      { id: 'c', text: 'sumowaniu tylko impulsów pobudzających' },
      { id: 'd', text: 'sumowaniu impulsów w odstępach dłuższych niż 15 ms' },
      { id: 'e', text: 'sumowaniu wyłącznie w synapsach elektrycznych' }
    ],
    correctOptionId: 'b',
    explanation: '⏱️ Sumowanie CZASOWE: impulsy z TEJ SAMEJ synapsy w krótkich odstępach (<5 ms) nakładają się na resztki poprzedniej depolaryzacji. Sumowanie PRZESTRZENNE = z RÓŻNYCH synaps jednocześnie.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-265',
    text: 'Do aminokwasowych neuroprzekaźników HAMUJĄCYCH należą:',
    options: [
      { id: 'a', text: 'GABA i acetylocholina' },
      { id: 'b', text: 'GABA i glicyna' },
      { id: 'c', text: 'acetylocholina i histamina' },
      { id: 'd', text: 'serotonina i glutaminian' },
      { id: 'e', text: 'histamina i asparaginian' }
    ],
    correctOptionId: 'b',
    explanation: '🛑 Aminokwasy HAMUJĄCE: GABA (główny w mózgu) i GLICYNA (główna w rdzeniu). POBUDZAJĄCE: glutaminian, asparaginian. ACh, histamina, serotonina = nie są aminokwasami!',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-266',
    text: 'Pompa sodowo-potasowa:',
    options: [
      { id: 'a', text: 'transportuje 2 jony Na⁺ na zewnątrz i 3 jony K⁺ do wewnątrz' },
      { id: 'b', text: 'transportuje 3 jony Na⁺ do wewnątrz i 2 jony K⁺ na zewnątrz' },
      { id: 'c', text: 'działa jako symporter' },
      { id: 'd', text: 'transportuje 3 jony Na⁺ na zewnątrz i 2 jony K⁺ do wewnątrz' },
      { id: 'e', text: 'nie wymaga ATP' }
    ],
    correctOptionId: 'd',
    explanation: '🔄 Na⁺/K⁺-ATPaza: 3 Na⁺ NA ZEWNĄTRZ, 2 K⁺ DO WEWNĄTRZ. ANTYPORTER (przeciwny kierunek). Elektrogenna (netto 1 ładunek + na zewnątrz). Zużywa ~30% ATP komórki!',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-267',
    text: 'Uczenie i zapamiętywanie jest regulowane przez:',
    options: [
      { id: 'a', text: 'jądra podstawne' },
      { id: 'b', text: 'podwzgórze' },
      { id: 'c', text: 'móżdżek' },
      { id: 'd', text: 'wzgórze' },
      { id: 'e', text: 'układ limbiczny' }
    ],
    correctOptionId: 'e',
    explanation: '🧠 UKŁAD LIMBICZNY = emocje i pamięć! Hipokamp = konsolidacja pamięci. Ciało migdałowate = pamięć emocjonalna. Jądra podstawne = ruch. Móżdżek = koordynacja, pamięć proceduralna.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-268',
    text: 'W czasie snu fale delta pojawiają się:',
    options: [
      { id: 'a', text: 'wyłącznie w pierwszym stadium snu NREM' },
      { id: 'b', text: 'wyłącznie w drugim stadium NREM' },
      { id: 'c', text: 'od 1 NREM nieprzerwanie do 4 stadium NREM' },
      { id: 'd', text: 'w fazie REM' },
      { id: 'e', text: 'w 3 i 4 stadium NREM' }
    ],
    correctOptionId: 'e',
    explanation: '😴 Fale delta (0,5-4 Hz) = sen GŁĘBOKI (stadium 3 i 4 NREM, obecnie łączone jako N3). Sen wolnofalowy. REM = fale szybkie (podobne do czuwania). N1 = theta, N2 = wrzeciona senne.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-269',
    text: 'Do dróg ruchowych NIE należy:',
    options: [
      { id: 'a', text: 'korowo-mostowa' },
      { id: 'b', text: 'korowo-opuszkowa' },
      { id: 'c', text: 'korowo-rdzeniowa boczna' },
      { id: 'd', text: 'korowo-rdzeniowa przednia' },
      { id: 'e', text: 'siatkówkowo-pokrywowa' }
    ],
    correctOptionId: 'e',
    explanation: '❌ "Siatkówkowo-pokrywowa" nie istnieje! Jest SIATKOWO-rdzeniowa (z tworu siatkowatego). Korowo-mostowa → do mostu → móżdżek. Pokrywa = tectum (wzgórki czworacze) - odbiera info wzrokowe/słuchowe.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-270',
    text: 'Za co odpowiada lewa półkula mózgu?',
    options: [
      { id: 'a', text: 'rozpoznawanie kolorów i obrazów' },
      { id: 'b', text: 'identyfikacja przedmiotów dzięki kształtom' },
      { id: 'c', text: 'rozpoznawanie melodii' },
      { id: 'd', text: 'tworzenie i rozpoznawanie mowy' },
      { id: 'e', text: 'wszystkie powyższe' }
    ],
    correctOptionId: 'd',
    explanation: '🧠 LEWA półkula = MOWA (Broca, Wernicke), logika, analiza, matematyka. PRAWA = przestrzeń, muzyka, emocje, rozpoznawanie twarzy, całościowe przetwarzanie. U większości praworęcznych.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-271',
    text: 'Który ośrodek odpowiada za intonację mowy?',
    options: [
      { id: 'a', text: 'lewa półkula - ośrodek Broca' },
      { id: 'b', text: 'prawa półkula' },
      { id: 'c', text: 'ruchowy ośrodek mowy - artykulacja' },
      { id: 'd', text: 'słuchowy ośrodek mowy - Wernicke' },
      { id: 'e', text: 'móżdżek' }
    ],
    correctOptionId: 'b',
    explanation: '🎵 PRAWA półkula = prozodyczna strona mowy (intonacja, melodia, akcent emocjonalny). Lewa = treść (słowa, gramatyka). Uszkodzenie prawej → mowa monotonna, bez emocji.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-272',
    text: 'Odruch na rozciąganie jest przykładem odruchu:',
    options: [
      { id: 'a', text: 'polisynaptycznego rdzeniowego' },
      { id: 'b', text: 'monosynaptycznego z ośrodkiem w pniu mózgu' },
      { id: 'c', text: 'polisynaptycznego z ośrodkiem w pniu mózgu' },
      { id: 'd', text: 'monosynaptycznego rdzeniowego' },
      { id: 'e', text: 'polisynaptycznego z ośrodkiem w konarach móżdżku' }
    ],
    correctOptionId: 'd',
    explanation: '🔄 Odruch na rozciąganie (miotatyczny) = JEDYNY odruch MONOSYNAPTYCZNY! Wrzeciono (Ia) → α-motoneuron → skurcz. Ośrodek w RDZENIU. Przykłady: kolanowy, Achillesa.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-273',
    text: 'Przesuwanie się fali depolaryzacji od miejsca zadziałania bodźca aż do zakończenia neuronu to:',
    options: [
      { id: 'a', text: 'postsynaptyczny potencjał pobudzający' },
      { id: 'b', text: 'pobudliwość' },
      { id: 'c', text: 'pobudzenie' },
      { id: 'd', text: 'nadstrzał' },
      { id: 'e', text: 'impuls nerwowy (potencjał czynnościowy)' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ IMPULS NERWOWY = propagująca się fala depolaryzacji wzdłuż aksonu. EPSP = lokalny potencjał na synapsie. Pobudliwość = zdolność do reakcji. Nadstrzał = overshoot (faza +30 mV).',
    topic: 'S-3: Układ nerwowy.'
  },
  // ============================================================================
  // S-1: POBUDLIWOŚĆ. MIĘŚNIE.
  // ============================================================================
  {
    id: 'physio-exam-274',
    text: 'Miozyna tworzy prążek:',
    options: [
      { id: 'a', text: 'H' },
      { id: 'b', text: 'A' },
      { id: 'c', text: 'I' },
      { id: 'd', text: 'M' },
      { id: 'e', text: 'Z' }
    ],
    correctOptionId: 'b',
    explanation: '💪 Prążek A = ANIZOTROPOWY = zawiera MIOZYNĘ (grube filamenty). Prążek I = izotropowy = tylko aktyna. H = środek A (tylko miozyna). M = linia środkowa. Z = zakotwiczenie aktyny.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-275',
    text: 'Wrzeciona nerwowo-mięśniowe zawierają komórki:',
    options: [
      { id: 'a', text: 'intrafuzalne' },
      { id: 'b', text: 'ekstrafuzalne' },
      { id: 'c', text: 'satelitarne' },
      { id: 'd', text: 'Schwanna' },
      { id: 'e', text: 'Purkinjego' }
    ],
    correctOptionId: 'a',
    explanation: '🎯 Wrzeciono = włókna INTRAFUZALNE (wewnątrz wrzeciona). Unerwione przez γ-motoneurony. Ekstrafuzalne = zwykłe włókna mięśniowe (unerwione przez α-motoneurony).',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  // ============================================================================
  // S-4: RECEPTORY
  // ============================================================================
  {
    id: 'physio-exam-276',
    text: 'Krótkowzroczność występuje, gdy:',
    options: [
      { id: 'a', text: 'ognisko powstaje za siatkówką' },
      { id: 'b', text: 'rogówka ma różną krzywiznę w różnych płaszczyznach' },
      { id: 'c', text: 'soczewka jest zbyt płaska' },
      { id: 'd', text: 'gałka oczna jest zbyt krótka' },
      { id: 'e', text: 'ognisko powstaje przed siatkówką' }
    ],
    correctOptionId: 'e',
    explanation: '👓 Krótkowzroczność (myopia): ognisko PRZED siatkówką (za silne załamanie lub za długa gałka). Korekcja = soczewki ROZPRASZAJĄCE (-). Dalekowzroczność = ognisko ZA siatkówką → soczewki (+).',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-277',
    text: 'Niezborność oka to wada, w której:',
    options: [
      { id: 'a', text: 'układ optyczny zbyt silnie załamuje promienie' },
      { id: 'b', text: 'układ optyczny zbyt słabo załamuje promienie' },
      { id: 'c', text: 'występuje różnica krzywizny soczewki w dwóch płaszczyznach' },
      { id: 'd', text: 'występuje różnica krzywizny rogówki w dwóch płaszczyznach' },
      { id: 'e', text: 'różnica krzywizny rogówki względem soczewki' }
    ],
    correctOptionId: 'd',
    explanation: '👁️ Astygmatyzm = różna krzywizna ROGÓWKI (rzadziej soczewki) w różnych płaszczyznach → obraz rozmazany. Korekcja = soczewki cylindryczne/toryczne.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-278',
    text: 'Nerwami ruchowymi gałki ocznej są nerwy:',
    options: [
      { id: 'a', text: 'III, IV, VI' },
      { id: 'b', text: 'II, IV, VI' },
      { id: 'c', text: 'III, V, VI' },
      { id: 'd', text: 'III, IV, V' },
      { id: 'e', text: 'II, III, VI' }
    ],
    correctOptionId: 'a',
    explanation: '👁️ Nerwy ruchowe oka: III (okoruchowy - większość mięśni), IV (bloczkowy - skośny górny), VI (odwodzący - prosty boczny). II = wzrokowy (czuciowy!). V = trójdzielny (czucie twarzy).',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-279',
    text: 'Wskaż stwierdzenie BŁĘDNE dotyczące odbioru dźwięku w uchu wewnętrznym:',
    options: [
      { id: 'a', text: 'ruch strzemiączka generuje zmiany ciśnienia w przychłonce' },
      { id: 'b', text: 'fale biegną od okienka przedsionka do szpary osklepka' },
      { id: 'c', text: 'ciśnienie przychłonki odkształca błonę podstawną' },
      { id: 'd', text: 'im wyższa częstotliwość, tym dalej od okienka odkształcenie błony' },
      { id: 'e', text: 'komórki włosowate pobudzane przez napinanie włosków' }
    ],
    correctOptionId: 'd',
    explanation: '❌ BŁĄD! Im WYŻSZA częstotliwość → odkształcenie BLIŻEJ okienka (podstawa ślimaka). Im NIŻSZA → dalej (szczyt ślimaka). Tonotopia: podstawa = wysokie, szczyt = niskie tony.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-280',
    text: 'Wskaż zdanie BŁĘDNE dotyczące obserwacji przedmiotu w bliży:',
    options: [
      { id: 'a', text: 'mięsień rzęskowy jest rozluźniony' },
      { id: 'b', text: 'więzadło soczewki jest rozluźnione' },
      { id: 'c', text: 'konwergencja gałek ocznych jest maksymalna' },
      { id: 'd', text: 'krzywizna soczewki jest maksymalna' },
      { id: 'e', text: 'zdolność skupiania oka osiąga wartość maksymalną' }
    ],
    correctOptionId: 'a',
    explanation: '❌ BŁĄD! W bliży m. rzęskowy jest SKURCZONY → więzadła obwisają → soczewka staje się bardziej kulista. Rozluźniony m. rzęskowy = patrzenie w dal (soczewka płaska).',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-281',
    text: 'Wzmacniacz ślimakowy tworzą:',
    options: [
      { id: 'a', text: 'komórki słuchowe wewnętrzne' },
      { id: 'b', text: 'komórki słuchowe zewnętrzne' },
      { id: 'c', text: 'błona podstawna' },
      { id: 'd', text: 'błona pokrywowa' },
      { id: 'e', text: 'komórki podporowe' }
    ],
    correctOptionId: 'b',
    explanation: '🔊 Komórki słuchowe ZEWNĘTRZNE = wzmacniacz ślimakowy! Aktywnie zmieniają długość (prestyna) → wzmacniają drgania błony podstawnej ~100x. Wewnętrzne = właściwe receptory (95% włókien n. VIII).',
    topic: 'S-4: Receptory.'
  },
  // ============================================================================
  // S-7: UKŁAD WYDALNICZY
  // ============================================================================
  {
    id: 'physio-exam-282',
    text: 'Najwięcej wapnia (około 60%) ulega resorpcji w:',
    options: [
      { id: 'a', text: 'kanaliku dalszym' },
      { id: 'b', text: 'kanaliku bliższym' },
      { id: 'c', text: 'ramieniu wstępującym pętli' },
      { id: 'd', text: 'ramieniu zstępującym pętli' },
      { id: 'e', text: 'kanaliku zbiorczym' }
    ],
    correctOptionId: 'b',
    explanation: '🫘 Reabsorpcja Ca²⁺: ~60-70% kanalik BLIŻSZY (biernie, paracelularnie), ~20% pętla wstępująca, ~10% kanalik dalszy (aktywnie, regulowane przez PTH/wit. D).',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-283',
    text: 'Efektywny przepływ osocza przez nerki (ERPF) jest równy:',
    options: [
      { id: 'a', text: 'klirensowi kwasu paraaminohipurowego (PAH)' },
      { id: 'b', text: 'klirensowi kreatyniny' },
      { id: 'c', text: 'klirensowi inuliny' },
      { id: 'd', text: 'klirensowi glukozy' },
      { id: 'e', text: 'różnicy GFR i wydalania Na⁺' }
    ],
    correctOptionId: 'a',
    explanation: '🫘 ERPF = klirens PAH (~625 ml/min). PAH jest prawie całkowicie wydalany (filtracja + sekrecja). Inulina/kreatynina = GFR. Glukoza = całkowicie reabsorbowana → klirens 0.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-284',
    text: 'Najwyższe ciśnienie osmotyczne (osmolalność) występuje w:',
    options: [
      { id: 'a', text: 'części bliższej kanalika nerkowego' },
      { id: 'b', text: 'części zstępującej pętli nefronu' },
      { id: 'c', text: 'w zagięciu pętli nefronu' },
      { id: 'd', text: 'części wstępującej pętli nefronu' },
      { id: 'e', text: 'części dalszej kanalika nerkowego' }
    ],
    correctOptionId: 'c',
    explanation: '💧 Gradient korowo-rdzeniowy: kora ~300 mOsm → rdzeń wewnętrzny ~1200 mOsm. ZAGIĘCIE pętli = najgłębiej w rdzeniu = NAJWYŻSZA osmolalność. Umożliwia zagęszczanie moczu.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-285',
    text: 'Naczynia włosowate proste zachowują się jak:',
    options: [
      { id: 'a', text: 'wymiennik przeciwprądowy' },
      { id: 'b', text: 'wymiennik współprądowy' },
      { id: 'c', text: 'filtr kłębuszkowy' },
      { id: 'd', text: 'pompa jonowa' },
      { id: 'e', text: 'bariera filtracyjna' }
    ],
    correctOptionId: 'a',
    explanation: '🔄 Vasa recta = naczynia proste = WYMIENNIK PRZECIWPRĄDOWY. Zstępujące i wstępujące ramiona idą równolegle w przeciwnych kierunkach → zachowanie gradientu osmotycznego rdzenia bez jego "wymywania".',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-286',
    text: 'Co ROZKURCZA komórki mezangium w nerce?',
    options: [
      { id: 'a', text: 'noradrenalina' },
      { id: 'b', text: 'angiotensyna II' },
      { id: 'c', text: 'endotelina' },
      { id: 'd', text: 'dopamina' },
      { id: 'e', text: 'wazopresyna' }
    ],
    correctOptionId: 'd',
    explanation: '🟢 ROZKURCZ mezangium: DOPAMINA, ANP, NO, PGE₂ → ↑powierzchnia filtracji → ↑GFR. SKURCZ: noradrenalina, Ang II, ADH, endotelina → ↓GFR.',
    topic: 'S-7: Układ wydalniczy.'
  },
  // ============================================================================
  // S-6: UKŁAD KRĄŻENIA
  // ============================================================================
  {
    id: 'physio-exam-287',
    text: 'Podczas ćwiczeń studenci zmierzyli ciśnienie 130/70 mmHg. Ciśnienie to należy uznać za:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'wysokie prawidłowe' },
      { id: 'e', text: 'optymalne' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 130/70: SBP 130 jest w zakresie 120-139 (podwyższone), DBP 70 jest w zakresie 70-89 (podwyższone). Oba = PODWYŻSZONE. W starej klasyfikacji ESC to było "wysokie prawidłowe" (130-139 mmHg dla SBP).',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-288',
    text: 'Faza repolaryzacji w komórkach rozrusznikowych jest spowodowana:',
    options: [
      { id: 'a', text: 'dokomórkowym napływem jonów sodu' },
      { id: 'b', text: 'dokomórkowym napływem jonów potasu' },
      { id: 'c', text: 'odkomórkowym wypływem jonów sodu' },
      { id: 'd', text: 'dokomórkowym napływem jonów wapnia' },
      { id: 'e', text: 'odkomórkowym wypływem jonów potasu' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ Repolaryzacja (faza 3) ZAWSZE = WYPŁYW K⁺! Dotyczy zarówno komórek rozrusznikowych, jak i roboczych. Otwierają się kanały K⁺ → K⁺ wypływa → potencjał wraca do ujemnego.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-289',
    text: 'Faza 3 potencjału czynnościowego mięśnia sercowego jest spowodowana:',
    options: [
      { id: 'a', text: 'dokomórkowym napływem jonów sodu' },
      { id: 'b', text: 'dokomórkowym napływem jonów potasu' },
      { id: 'c', text: 'odkomórkowym wypływem jonów sodu' },
      { id: 'd', text: 'dokomórkowym napływem jonów wapnia' },
      { id: 'e', text: 'odkomórkowym wypływem jonów potasu' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ Fazy potencjału sercowego: 0 = napływ Na⁺, 1 = wypływ K⁺ (krótki), 2 = plateau (Ca²⁺ wchodzi, K⁺ wychodzi), 3 = REPOLARYZACJA = WYPŁYW K⁺, 4 = spoczynek.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-290',
    text: 'Zastawka trójdzielna otwiera się:',
    options: [
      { id: 'a', text: 'na początku skurczu izowolumetrycznego' },
      { id: 'b', text: 'na początku rozkurczu izowolumetrycznego' },
      { id: 'c', text: 'na początku fazy wyrzutu' },
      { id: 'd', text: 'na początku fazy napełniania' },
      { id: 'e', text: 'podczas skurczu przedsionków' }
    ],
    correctOptionId: 'd',
    explanation: '🫀 Zastawki AV (trójdzielna, mitralna) otwierają się gdy ciśnienie w przedsionku > komora = początek NAPEŁNIANIA (rozkurcz izotoniczny). Zamykają się na początku skurczu izowolumetrycznego.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-291',
    text: 'Co NIE cechuje mięśnia sercowego?',
    options: [
      { id: 'a', text: 'automatyzm' },
      { id: 'b', text: 'zdolność do skurczu tężcowego' },
      { id: 'c', text: 'kurczliwość' },
      { id: 'd', text: 'pobudliwość' },
      { id: 'e', text: 'przewodnictwo' }
    ],
    correctOptionId: 'b',
    explanation: '❌ Serce NIE może wykonać skurczu TĘŻCOWEGO! Długi okres refrakcji absolutnej (~200-300 ms) uniemożliwia sumowanie skurczów. To ochrona przed zatrzymaniem krążenia!',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-292',
    text: 'Co się dzieje podczas fazy wyrzutu (skurczu izotonicznego)?',
    options: [
      { id: 'a', text: 'wzrost ciśnienia, stała objętość' },
      { id: 'b', text: 'spadek ciśnienia, stała objętość' },
      { id: 'c', text: 'wzrost ciśnienia, spadek objętości' },
      { id: 'd', text: 'spadek ciśnienia i objętości' },
      { id: 'e', text: 'wzrost ciśnienia i objętości' }
    ],
    correctOptionId: 'c',
    explanation: '💓 Faza wyrzutu: zastawka aortalna otwarta → krew wypływa → OBJĘTOŚĆ SPADA, ciśnienie początkowo rośnie potem względnie stałe. Izowolumetryczny = stała objętość, zmieniające się ciśnienie.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-293',
    text: 'Prawo Franka-Starlinga dotyczy efektu:',
    options: [
      { id: 'a', text: 'inotropowego' },
      { id: 'b', text: 'chronotropowego' },
      { id: 'c', text: 'dromotropowego' },
      { id: 'd', text: 'batmotropowego' },
      { id: 'e', text: 'lusitropowego' }
    ],
    correctOptionId: 'a',
    explanation: '💪 Prawo Franka-Starlinga = efekt INOTROPOWY (siła skurczu). Im większe rozciągnięcie (preload) → silniejszy skurcz. Chrono = częstość, dromo = przewodzenie, batmo = pobudliwość, lusi = rozkurcz.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-294',
    text: 'Czynnikiem działającym chronotropowo dodatnio NIE jest:',
    options: [
      { id: 'a', text: 'wzrost temperatury' },
      { id: 'b', text: 'noradrenalina' },
      { id: 'c', text: 'peptydy natriuretyczne (ANP)' },
      { id: 'd', text: 'trijodotyronina' },
      { id: 'e', text: 'hipokaliemia' }
    ],
    correctOptionId: 'c',
    explanation: '❌ ANP = efekt chronotropowy UJEMNY (↓HR)! Również ↓BP, ↓wolemia. Chronotropowo (+): katecholaminy, T₃/T₄, gorączka, hipokaliemia (↑automatyzm). ANP = "odpręż się".',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-295',
    text: 'Szybkość przewodzenia w pęczku przedsionkowo-komorowym (Hisa) wynosi:',
    options: [
      { id: 'a', text: '0,02-0,05 m/s' },
      { id: 'b', text: '0,5-1,0 m/s' },
      { id: 'c', text: '2,5-4 m/s' },
      { id: 'd', text: '5-7 m/s' },
      { id: 'e', text: '0,3-0,5 m/s' }
    ],
    correctOptionId: 'c',
    explanation: '⚡ Pęczek Hisa = szybkie przewodzenie 2-4 m/s (podobnie do Purkinjego). Węzeł AV = najwolniejszy (0,02-0,05 m/s). Przedsionki/komory = 0,3-1 m/s.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-296',
    text: 'Kanał If (funny) jest aktywny w stanie:',
    options: [
      { id: 'a', text: 'depolaryzacji błony' },
      { id: 'b', text: 'hiperpolaryzacji błony' },
      { id: 'c', text: 'plateau potencjału' },
      { id: 'd', text: 'nadstrzału' },
      { id: 'e', text: 'refrakcji absolutnej' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Kanał If = "funny" bo otwiera się przy HIPERPOLARYZACJI (odwrotnie niż typowe)! Przepuszcza Na⁺ i K⁺ → wolna depolaryzacja rozkurczowa → automatyzm rozrusznika. β₁ → ↑If → tachykardia.',
    topic: 'S-6: Układ krążenia.'
  },
  // ============================================================================
  // S-8: UKŁAD POKARMOWY
  // ============================================================================
  {
    id: 'physio-exam-297',
    text: 'Fazy połykania gardłowo-przełykowa i przełykowo-żołądkowa są:',
    options: [
      { id: 'a', text: 'dowolne (świadome)' },
      { id: 'b', text: 'gardłowa dowolna, przełykowa odruchowa' },
      { id: 'c', text: 'gardłowa odruchowa, przełykowa dowolna' },
      { id: 'd', text: 'częściowo dowolne' },
      { id: 'e', text: 'odruchowe (mimowolne)' }
    ],
    correctOptionId: 'e',
    explanation: '🍽️ Faza USTNA = dowolna (świadoma). Fazy GARDŁOWA i PRZEŁYKOWA = ODRUCHOWE (mimowolne)! Po przekroczeniu łuku podniebiennego → odruch, nie można go zatrzymać.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-298',
    text: 'Co HAMUJE motorykę żołądka?',
    options: [
      { id: 'a', text: 'rozciągnięcie ściany żołądka' },
      { id: 'b', text: 'gastryna' },
      { id: 'c', text: 'sekretyna' },
      { id: 'd', text: 'motylina' },
      { id: 'e', text: 'acetylocholina' }
    ],
    correctOptionId: 'c',
    explanation: '🛑 HAMUJĄ motorykę żołądka: sekretyna, CCK, GIP, glukagon + kwasy tłuszczowe, hipertoniczność w dwunastnicy. POBUDZAJĄ: gastryna, motylina, ACh, rozciąganie żołądka.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-299',
    text: 'Wskaż BŁĘDNE stwierdzenie o wydzielaniu żołądkowym:',
    options: [
      { id: 'a', text: 'HCl wydzielany jest przez komórki okładzinowe' },
      { id: 'b', text: 'pepsynogen wydzielany jest przez komórki główne' },
      { id: 'c', text: 'kwas solny wydziela się pod wpływem serotoniny' },
      { id: 'd', text: 'gastryna pobudza wydzielanie HCl' },
      { id: 'e', text: 'histamina pobudza wydzielanie HCl' }
    ],
    correctOptionId: 'c',
    explanation: '❌ BŁĄD! HCl NIE wydziela się pod wpływem serotoniny! Pobudzają wydzielanie HCl: ACh (n. błędny), gastryna, HISTAMINA (H₂). Serotonina działa głównie na motorykę jelit.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-300',
    text: 'Wskaż BŁĘDNE stwierdzenie o defekacji:',
    options: [
      { id: 'a', text: 'nerwy miedniczne unerwiają zwieracz wewnętrzny odbytu' },
      { id: 'b', text: 'ośrodek defekacji znajduje się w części krzyżowej rdzenia' },
      { id: 'c', text: 'w ścianie odbytnicy znajdują się receptory rozciągania' },
      { id: 'd', text: 'nerw sromowy unerwia zwieracz zewnętrzny odbytu' },
      { id: 'e', text: 'odbytnica unerwiona jest przez układ współczulny' }
    ],
    correctOptionId: 'e',
    explanation: '❌ BŁĄD! Odbytnicy nie unerwia nerw współczulny.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-301',
    text: 'Zewnątrzwydzielnicza funkcja wątroby to wydzielanie:',
    options: [
      { id: 'a', text: 'albumin' },
      { id: 'b', text: 'alfa-globulin' },
      { id: 'c', text: 'beta-globulin' },
      { id: 'd', text: 'fibrynogenu' },
      { id: 'e', text: 'żółci' }
    ],
    correctOptionId: 'e',
    explanation: '🟡 ZEWNĄTRZWYDZIELNICZA funkcja wątroby = wydzielanie ŻÓŁCI (do przewodu pokarmowego). Albuminy, globuliny, fibrynogen = funkcja WEWNĄTRZWYDZIELNICZA (do krwi). Żółć = jedyna egzokrynna!',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-302',
    text: 'Cholecystokinina powoduje:',
    options: [
      { id: 'a', text: 'hamowanie wydzielania enzymów trzustkowych' },
      { id: 'b', text: 'rozkurcz zwieracza Oddiego' },
      { id: 'c', text: 'rozkurcz pęcherzyka żółciowego' },
      { id: 'd', text: 'hamowanie uwalniania glukagonu' },
      { id: 'e', text: 'zmniejsza metabolizm trzustki' }
    ],
    correctOptionId: 'b',
    explanation: '🟡 CCK: SKURCZ pęcherzyka żółciowego + ROZKURCZ zwieracza Oddiego → wypływ żółci! Też: pobudza wydzielanie enzymów trzustkowych, uczucie sytości. "Cholecysto-kinina" = "rusza pęcherzyk".',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-303',
    text: 'Wydzielanie soku żołądkowego jest HAMOWANE przez:',
    options: [
      { id: 'a', text: 'nerwy błędne' },
      { id: 'b', text: 'gastrynę' },
      { id: 'c', text: 'sekretynę' },
      { id: 'd', text: 'histaminę' },
      { id: 'e', text: 'acetylocholinę' }
    ],
    correctOptionId: 'c',
    explanation: '🛑 SEKRETYNA hamuje wydzielanie żołądkowe (feedback z dwunastnicy)! POBUDZAJĄ: n. błędny (ACh), gastryna, histamina. Sekretyna = "sekret trzustki" - pobudza HCO₃⁻, hamuje żołądek.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-304',
    text: 'Gdzie zaczyna się trawienie białek?',
    options: [
      { id: 'a', text: 'jama ustna' },
      { id: 'b', text: 'żołądek' },
      { id: 'c', text: 'dwunastnica' },
      { id: 'd', text: 'jelito grube' },
      { id: 'e', text: 'żadne z powyższych' }
    ],
    correctOptionId: 'b',
    explanation: '🥩 Trawienie białek zaczyna się w ŻOŁĄDKU! Pepsyna (z pepsynogenu, pH <2) → denaturacja i hydroliza. W jamie ustnej: tylko węglowodany (amylaza). W dwunastnicy: kontynuacja (trypsyna, chymotrypsyna).',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-305',
    text: 'Przy jakim pH dochodzi do dezaktywacji amylazy ślinowej?',
    options: [
      { id: 'a', text: 'zasadowym (pH > 8)' },
      { id: 'b', text: 'obojętnym (pH ~ 7)' },
      { id: 'c', text: 'kwaśnym (pH < 4)' },
      { id: 'd', text: 'lekko kwaśnym (pH 5-6)' },
      { id: 'e', text: 'amylaza nie ulega dezaktywacji' }
    ],
    correctOptionId: 'c',
    explanation: '🧪 Amylaza ślinowa (ptyalina): optimum pH 6,7-7,0. W ŻOŁĄDKU (pH ~2) ulega DEZAKTYWACJI (pH <4). Ale wewnątrz kęsa może działać dłużej zanim HCl przeniknie.',
    topic: 'S-8: Układ pokarmowy.'
  },
  // ============================================================================
  // S-9: UKŁAD WEWNĄTRZWYDZIELNICZY
  // ============================================================================
  {
    id: 'physio-exam-306',
    text: 'Kortyzol - rytm dobowy wydzielania:',
    options: [
      { id: 'a', text: 'szczyt rano, minimum w nocy' },
      { id: 'b', text: 'szczyt wieczorem, minimum rano' },
      { id: 'c', text: 'stałe wydzielanie przez całą dobę' },
      { id: 'd', text: 'szczyt w południe, minimum rano' },
      { id: 'e', text: 'szczyt w nocy, minimum w południe' }
    ],
    correctOptionId: 'a',
    explanation: '🌅 Kortyzol: SZCZYT rano (6-8 rano, ~15-20 µg/dl), MINIMUM około północy (~5 µg/dl). Przygotowuje organizm do aktywności. Zaburzony rytm = Cushing, depresja, jet lag.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-307',
    text: 'Co pobudza glukagon w wątrobie?',
    options: [
      { id: 'a', text: 'glikogenezę' },
      { id: 'b', text: 'glikolizę' },
      { id: 'c', text: 'lipogenezę' },
      { id: 'd', text: 'glukoneogenezę' },
      { id: 'e', text: 'syntezę białek' }
    ],
    correctOptionId: 'd',
    explanation: '🔥 Glukagon = "hormon głodu"! POBUDZA: glukoneogenezę, glikogenolizę, lipolizę, ketogenezę. HAMUJE: glikogenezę, glikolizę, lipogenezę. Efekt = ↑glukoza we krwi.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-308',
    text: 'Co HAMUJE wydzielanie insuliny?',
    options: [
      { id: 'a', text: 'stres i wysiłek fizyczny' },
      { id: 'b', text: 'gastryna' },
      { id: 'c', text: 'sekretyna' },
      { id: 'd', text: 'wzrost aminokwasów (leucyna, arginina)' },
      { id: 'e', text: 'cholecystokinina' }
    ],
    correctOptionId: 'a',
    explanation: '🛑 STRES i WYSIŁEK hamują insulinę (przez katecholaminy, receptory α₂)! Gastryna, sekretyna, CCK = pośrednio POBUDZAJĄ. Aminokwasy (leucyna, arginina) = silnie POBUDZAJĄ insulinę.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-309',
    text: 'Co powoduje kortyzol w zakresie morfologii krwi?',
    options: [
      { id: 'a', text: 'wzrost granulocytów obojętnochłonnych (neutrofilów)' },
      { id: 'b', text: 'spadek erytrocytów' },
      { id: 'c', text: 'spadek trombocytów' },
      { id: 'd', text: 'wzrost granulocytów zasadochłonnych' },
      { id: 'e', text: 'wzrost limfocytów' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 Kortyzol: ↑NEUTROFILE (demargynacja, ↓apoptoza), ↑erytrocyty, ↑trombocyty, ↓LIMFOCYTY, ↓eozynofile, ↓bazofile, ↓monocyty. Efekt immunosupresyjny!',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-310',
    text: 'Który hormon jest pochodzenia steroidowego?',
    options: [
      { id: 'a', text: 'tyroksyna' },
      { id: 'b', text: 'kalcytonina' },
      { id: 'c', text: 'oksytocyna' },
      { id: 'd', text: 'kortyzol' },
      { id: 'e', text: 'insulina' }
    ],
    correctOptionId: 'd',
    explanation: '💊 KORTYZOL = steroid (z cholesterolu)! Steroidy: kortyzol, aldosteron, hormony płciowe, wit. D. Tyroksyna = aminokwasowy. Kalcytonina, oksytocyna, insulina = peptydowe.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
    {
    id: 'physio-exam-311',
    text: 'Gdzie zaczyna się trawienie białek?',
    options: [
      { id: 'a', text: 'jama ustna' },
      { id: 'b', text: 'żołądek' },
      { id: 'c', text: 'dwunastnica' },
      { id: 'd', text: 'jelito grube' },
      { id: 'e', text: 'żadne z powyższych' }
    ],
    correctOptionId: 'b',
    explanation: '🥩 Trawienie białek = ŻOŁĄDEK! Pepsyna (z pepsynogenu w pH <2) rozpoczyna hydrolizę. Jama ustna = tylko węglowodany (amylaza). Dwunastnica = kontynuacja (trypsyna, chymotrypsyna).',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-312',
    text: 'Jaki procent minutowej objętości serca przepływa przez nerki?',
    options: [
      { id: 'a', text: '5%' },
      { id: 'b', text: '10%' },
      { id: 'c', text: '20%' },
      { id: 'd', text: '35%' },
      { id: 'e', text: '50%' }
    ],
    correctOptionId: 'c',
    explanation: '🫘 Nerki otrzymują ~20-25% pojemności minutowej serca (~1200 ml/min przy CO 5L/min). To OGROMNY przepływ jak na tak małe narządy! Służy filtracji, nie metabolizmowi.',
    topic: 'S-7: Układ wydalniczy.'
  },
  // ============================================================================
  // S-2: HOMEOSTAZA. KREW.
  // ============================================================================
  {
    id: 'physio-exam-313',
    text: 'Zakres prawidłowego ciśnienia osmotycznego osocza krwi dorosłego człowieka wynosi:',
    options: [
      { id: 'a', text: '265-300 mOsm/L' },
      { id: 'b', text: '285-300 mOsm/L' },
      { id: 'c', text: '290-320 mOsm/L' },
      { id: 'd', text: '275-290 mOsm/L' },
      { id: 'e', text: '240-300 mOsm/L' }
    ],
    correctOptionId: 'b',
    explanation: '💧 Osmolalność osocza = 285-295 (300) mOsm/kg. Utrzymywana przez ADH i pragnienie. <280 = hipoosmolalność, >300 = hiperosmolalność. Głównie od Na⁺, glukozy, mocznika.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-314',
    text: 'Jaki procent pojemności buforowej krwi stanowi bufor hemoglobinowy?',
    options: [
      { id: 'a', text: '50%' },
      { id: 'b', text: '4%' },
      { id: 'c', text: '20%' },
      { id: 'd', text: '70%' },
      { id: 'e', text: '1-2%' }
    ],
    correctOptionId: 'c',
    explanation: '🩸 Bufor hemoglobinowy = ~20-35% pojemności buforowej krwi (różne źródła). Wodorowęglanowy ~50-70%, fosforanowy ~4%, białkowy ~6%. Hb wiąże H⁺ i CO₂.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-315',
    text: 'Prawidłowe stężenie jonów chlorkowych w osoczu wynosi:',
    options: [
      { id: 'a', text: '125-135 mmol/L' },
      { id: 'b', text: '135-145 mmol/L' },
      { id: 'c', text: '145-160 mmol/L' },
      { id: 'd', text: '135-155 mmol/L' },
      { id: 'e', text: '98-108 mmol/L' }
    ],
    correctOptionId: 'e',
    explanation: '🧪 Cl⁻ w osoczu = 98-108 mmol/L. Główny anion pozakomórkowy! B = Na⁺. Chlorki "podążają" za sodem. Luka anionowa = Na⁺ - (Cl⁻ + HCO₃⁻).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-316',
    text: 'Prawidłowe tempo dobowego obrotu wody u dorosłego człowieka w stanie komfortu cieplnego wynosi:',
    options: [
      { id: 'a', text: '3,5-5%' },
      { id: 'b', text: '10%' },
      { id: 'c', text: '1%' },
      { id: 'd', text: '3%' },
      { id: 'e', text: '5%' }
    ],
    correctOptionId: 'a',
    explanation: '💧 Dobowy obrót wody = ~3,5-5% masy ciała (~2-2,5 L/dobę przy 70 kg). Bilans: przyjęcie (picie, pokarm, metaboliczna) = wydalanie (mocz, pot, oddech, kał).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-317',
    text: 'Do czynników HAMUJĄCYCH proces erytropoezy należy:',
    options: [
      { id: 'a', text: 'estron' },
      { id: 'b', text: 'trijodotyronina' },
      { id: 'c', text: 'testosteron' },
      { id: 'd', text: 'hormon wzrostu' },
      { id: 'e', text: 'prolaktyna' }
    ],
    correctOptionId: 'a',
    explanation: '🔴 ESTROGENY hamują erytropoezę (dlatego kobiety mają niższy Hct)! POBUDZAJĄ: androgeny, T₃/T₄, GH, EPO, hipoksja. Prolaktyna = neutralna lub minimalnie hamująca.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-318',
    text: 'Co należy do hemostazy pierwotnej?',
    options: [
      { id: 'a', text: 'aktywacja kaskady krzepnięcia' },
      { id: 'b', text: 'tworzenie czopu płytkowego' },
      { id: 'c', text: 'stabilizacja skrzepu przez czynnik XIII' },
      { id: 'd', text: 'fibrynoliza' },
      { id: 'e', text: 'retrakcja skrzepu' }
    ],
    correctOptionId: 'b',
    explanation: '🩸 Hemostaza PIERWOTNA = naczyniowa + płytkowa → CZOP PŁYTKOWY (biały). WTÓRNA = kaskada krzepnięcia → fibryna. Retrakcja i fibrynoliza = później.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-319',
    text: 'Co odpowiada za fibrynolizę?',
    options: [
      { id: 'a', text: 'trombina' },
      { id: 'b', text: 'fibrynogen' },
      { id: 'c', text: 'czynnik XIII' },
      { id: 'd', text: 'plazmina' },
      { id: 'e', text: 'protrombina' }
    ],
    correctOptionId: 'd',
    explanation: '🔪 PLAZMINA = enzym rozpuszczający fibrynę! Z plazminogenu przez tPA (tkankowy aktywator plazminogenu). Produkty = FDP (D-dimery). Trombina = tworzy fibrynę.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-320',
    text: 'Co odpowiada za retrakcję skrzepu?',
    options: [
      { id: 'a', text: 'czynnik XIII' },
      { id: 'b', text: 'czynnik V' },
      { id: 'c', text: 'czynnik VIII' },
      { id: 'd', text: 'czynnik IX' },
      { id: 'e', text: 'czynnik XI' }
    ],
    correctOptionId: 'a',
    explanation: '🔗 Czynnik XIII = transglutaminaza = STABILIZUJE skrzep (sieciuje fibrynę) i umożliwia RETRAKCJĘ. Aktomiozynę płytek kurczy skrzep. XIII "zamyka" proces krzepnięcia.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-321',
    text: 'Do endogennych czynników hamujących krzepnięcie krwi należy:',
    options: [
      { id: 'a', text: 'warfaryna' },
      { id: 'b', text: 'aldosteron' },
      { id: 'c', text: 'witamina K' },
      { id: 'd', text: 'hirudyna' },
      { id: 'e', text: 'heparyna' }
    ],
    correctOptionId: 'e',
    explanation: '🛡️ HEPARYNA = endogenny antykoagulant (z mastocytów). Wzmacnia działanie antytrombiny III. Warfaryna/hirudyna = leki egzogenne. Wit. K = pro-koagulacyjna.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-322',
    text: 'Komórki NK - wskaż BŁĘDNE zdanie:',
    options: [
      { id: 'a', text: 'neutralizują martwe komórki gospodarza' },
      { id: 'b', text: 'biorą udział w odpowiedzi swoistej' },
      { id: 'c', text: 'aktywują makrofagi' },
      { id: 'd', text: 'wykazują aktywność cytotoksyczną' },
      { id: 'e', text: 'niszczą obce komórki za pomocą perforyny' }
    ],
    correctOptionId: 'b',
    explanation: '❌ NK = Natural Killers = odpowiedź NIESWOISTA (wrodzona)! Zabijają bez prezentacji antygenu przez MHC. Odpowiedź swoista = limfocyty T i B (adaptacyjna).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-323',
    text: 'Czynnikiem wywołującym przesunięcie krzywej dysocjacji oksyhemoglobiny W LEWO jest:',
    options: [
      { id: 'a', text: 'spadek stężenia 2,3-DPG' },
      { id: 'b', text: 'wzrost pCO₂' },
      { id: 'c', text: 'wzrost temperatury' },
      { id: 'd', text: 'spadek pH' },
      { id: 'e', text: 'wzrost stężenia hemoglobiny' }
    ],
    correctOptionId: 'a',
    explanation: '⬅️ W LEWO (większe powinowactwo Hb do O₂): ↓2,3-DPG, ↓pCO₂, ↓temp, ↑pH, HbF. W PRAWO: ↑2,3-DPG, ↑pCO₂, ↑temp, ↓pH. Stężenie Hb nie wpływa na powinowactwo.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  // ============================================================================
  // S-6: UKŁAD KRĄŻENIA
  // ============================================================================
  {
    id: 'physio-exam-324',
    text: 'Co powoduje repolaryzację w sercu?',
    options: [
      { id: 'a', text: 'dokomórkowy napływ jonów sodu' },
      { id: 'b', text: 'dokomórkowy napływ jonów potasu' },
      { id: 'c', text: 'odkomórkowy wypływ jonów sodu' },
      { id: 'd', text: 'dokomórkowy napływ jonów wapnia' },
      { id: 'e', text: 'odkomórkowy wypływ jonów potasu' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ Repolaryzacja (faza 3) ZAWSZE = WYPŁYW K⁺! Kanały K⁺ otwierają się → K⁺ wypływa → potencjał wraca do ujemnego. Dotyczy wszystkich komórek pobudliwych.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-325',
    text: 'Faza 3 potencjału czynnościowego mięśnia sercowego jest spowodowana:',
    options: [
      { id: 'a', text: 'dokomórkowym napływem jonów sodu' },
      { id: 'b', text: 'dokomórkowym napływem jonów potasu' },
      { id: 'c', text: 'odkomórkowym wypływem jonów sodu' },
      { id: 'd', text: 'dokomórkowym napływem jonów wapnia' },
      { id: 'e', text: 'odkomórkowym wypływem jonów potasu' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ Faza 3 = REPOLARYZACJA = wypływ K⁺! Fazy: 0 = Na⁺ wchodzi, 1 = K⁺ wychodzi (krótko), 2 = plateau (Ca²⁺/K⁺), 3 = K⁺ wychodzi, 4 = spoczynek.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-326',
    text: 'Kanały If (funny) są aktywowane w stanie:',
    options: [
      { id: 'a', text: 'depolaryzacji błony' },
      { id: 'b', text: 'hiperpolaryzacji błony' },
      { id: 'c', text: 'plateau potencjału' },
      { id: 'd', text: 'nadstrzału' },
      { id: 'e', text: 'refrakcji absolutnej' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Kanał If = "funny" bo otwiera się przy HIPERPOLARYZACJI (odwrotnie niż typowe)! Przepuszcza Na⁺/K⁺ → wolna depolaryzacja rozkurczowa → automatyzm. β₁ → ↑If.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-327',
    text: 'Co się dzieje podczas skurczu izotonicznego (fazy wyrzutu)?',
    options: [
      { id: 'a', text: 'stała objętość, wzrost ciśnienia' },
      { id: 'b', text: 'stała objętość, spadek ciśnienia' },
      { id: 'c', text: 'spadek objętości i wzrost ciśnienia' },
      { id: 'd', text: 'wzrost objętości i ciśnienia' },
      { id: 'e', text: 'stałe ciśnienie i objętość' }
    ],
    correctOptionId: 'c',
    explanation: '💓 Faza wyrzutu: krew wypływa do aorty → OBJĘTOŚĆ SPADA, ciśnienie początkowo rośnie (max ~120 mmHg) potem spada. Izowolumetryczny = stała objętość.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-328',
    text: 'Szybkość przewodzenia impulsów w pęczku przedsionkowo-komorowym (Hisa) wynosi:',
    options: [
      { id: 'a', text: '0,02-0,05 m/s' },
      { id: 'b', text: '2-4,5 m/s' },
      { id: 'c', text: '0,5-1,0 m/s' },
      { id: 'd', text: '5-7 m/s' },
      { id: 'e', text: '0,3-0,5 m/s' }
    ],
    correctOptionId: 'b',
    explanation: '⚡ Pęczek Hisa = szybkie przewodzenie 2-4 m/s. Węzeł AV = najwolniejszy (0,02-0,05 m/s). Purkinje = najszybsze (2-4 m/s). Mięśniówka = 0,3-1 m/s.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-329',
    text: 'Odruch Bainbridge\'a występuje po pobudzeniu receptorów zlokalizowanych w:',
    options: [
      { id: 'a', text: 'łuku aorty' },
      { id: 'b', text: 'zatoce szyjnej' },
      { id: 'c', text: 'lewym przedsionku' },
      { id: 'd', text: 'prawym przedsionku' },
      { id: 'e', text: 'komorach serca' }
    ],
    correctOptionId: 'd',
    explanation: '🫀 Odruch Bainbridge\'a: receptory typu B w PRAWYM przedsionku → ↑ciśnienie/rozciąganie → ↑HR. Chroni przed zastojem żylnym. Lewy przedsionek = mniej istotny.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-330',
    text: 'Prawo Franka-Starlinga dotyczy efektu:',
    options: [
      { id: 'a', text: 'inotropowego' },
      { id: 'b', text: 'chronotropowego' },
      { id: 'c', text: 'dromotropowego' },
      { id: 'd', text: 'batmotropowego' },
      { id: 'e', text: 'lusitropowego' }
    ],
    correctOptionId: 'a',
    explanation: '💪 Frank-Starling = efekt INOTROPOWY! Im większe rozciągnięcie (preload) → silniejszy skurcz. Heterometryczna regulacja siły. Mechano-chemia sarkomerów.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-331',
    text: 'Czynnikiem działającym chronotropowo dodatnio NIE jest:',
    options: [
      { id: 'a', text: 'wzrost temperatury' },
      { id: 'b', text: 'noradrenalina' },
      { id: 'c', text: 'trijodotyronina' },
      { id: 'd', text: 'hipokaliemia' },
      { id: 'e', text: 'peptydy natriuretyczne (ANP)' }
    ],
    correctOptionId: 'e',
    explanation: '❌ ANP = chronotropowo UJEMNIE (↓HR)! Też ↓BP, ↑diureza. Chronotropowo (+): katecholaminy, T₃, gorączka, hipokaliemia. ANP = "hormon odpoczynku".',
    topic: 'S-6: Układ krążenia.'
  },
  // ============================================================================
  // S-3: UKŁAD NERWOWY
  // ============================================================================
  {
    id: 'physio-exam-332',
    text: 'Faza depolaryzacji w neuronach spowodowana jest:',
    options: [
      { id: 'a', text: 'dokomórkowym napływem jonów sodu' },
      { id: 'b', text: 'dokomórkowym napływem jonów potasu' },
      { id: 'c', text: 'dokomórkowym napływem jonów wapnia' },
      { id: 'd', text: 'odkomórkowym wypływem jonów sodu' },
      { id: 'e', text: 'odkomórkowym wypływem jonów potasu' }
    ],
    correctOptionId: 'a',
    explanation: '⚡ Depolaryzacja neuronu = NAPŁYW Na⁺! Kanały Na⁺ zależne od napięcia → Na⁺ wpływa → potencjał rośnie od -70 mV do +30 mV. Repolaryzacja = wypływ K⁺.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-333',
    text: 'Odruchem bezwarunkowym jest wzrost wydzielania śliny w następstwie:',
    options: [
      { id: 'a', text: 'odczuwania zapachu jedzenia' },
      { id: 'b', text: 'myślenia o jedzeniu' },
      { id: 'c', text: 'widoku pożywienia' },
      { id: 'd', text: 'słyszenia odgłosów przygotowywanego jedzenia' },
      { id: 'e', text: 'pobudzenia chemoreceptorów języka kwasem cytrynowym' }
    ],
    correctOptionId: 'e',
    explanation: '🍋 Odruch BEZWARUNKOWY = wrodzony! Pobudzenie chemoreceptorów (smak) lub mechanoreceptorów (w jamie ustnej) → bezpośredni odruch. Zapach/widok/myśl = WARUNKOWE (wyuczone).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-334',
    text: 'Który odruch jest monosynaptyczny?',
    options: [
      { id: 'a', text: 'kolanowy' },
      { id: 'b', text: 'rogówkowy' },
      { id: 'c', text: 'brzuszny górny' },
      { id: 'd', text: 'brzuszny środkowy' },
      { id: 'e', text: 'brzuszny dolny' }
    ],
    correctOptionId: 'a',
    explanation: '🔄 Odruch KOLANOWY = JEDYNY monosynaptyczny (Ia → α-motoneuron)! Rogówkowy, brzuszne = polisynaptyczne (wieloneuronowe). Wszystkie odruchy rozciągowe = monosynaptyczne.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-335',
    text: 'Receptory ścięgniste Golgiego charakteryzują się:',
    options: [
      { id: 'a', text: 'niskim progiem pobudliwości' },
      { id: 'b', text: 'unerwieniem przez włókna Ia' },
      { id: 'c', text: 'unerwieniem przez γ-motoneurony' },
      { id: 'd', text: 'wysokim progiem pobudliwości' },
      { id: 'e', text: 'lokalizacją we wrzecionach mięśniowych' }
    ],
    correctOptionId: 'd',
    explanation: '🎯 Receptory Golgiego = WYSOKI próg pobudliwości! Reagują na SILNY skurcz (nie rozciąganie). Włókna Ib (nie Ia!). Brak unerwienia γ. Zlokalizowane w ścięgnach, nie wrzecionach.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-336',
    text: 'Które receptory należą do tonicznych (wolno adaptujących się)?',
    options: [
      { id: 'a', text: 'ciałka Paciniego' },
      { id: 'b', text: 'wrzeciona mięśniowe' },
      { id: 'c', text: 'ciałka Meissnera' },
      { id: 'd', text: 'termoreceptory zimna' },
      { id: 'e', text: 'receptory węchowe' }
    ],
    correctOptionId: 'b',
    explanation: '🔄 TONICZNE (wolno adaptujące) = ciągła informacja o stanie: wrzeciona mięśniowe, Golgi, Ruffini, Merkel, baroreceptory. FAZOWE (szybko) = Pacini, Meissner - reagują na zmianę.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-337',
    text: 'Które receptory czucia powierzchniowego charakteryzują się NAJSZYBSZĄ adaptacją?',
    options: [
      { id: 'a', text: 'ciałka Paciniego' },
      { id: 'b', text: 'receptory Merkela' },
      { id: 'c', text: 'ciałka Meissnera' },
      { id: 'd', text: 'zakończenia Ruffiniego' },
      { id: 'e', text: 'wolne zakończenia nerwowe' }
    ],
    correctOptionId: 'a',
    explanation: '⚡ Ciałka PACINIEGO = NAJSZYBSZA adaptacja! Reagują na wibracje (100-300 Hz). Meissner = też szybko (30-50 Hz). Merkel/Ruffini = wolno adaptujące.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-338',
    text: 'Nocyceptory są wrażliwe głównie na:',
    options: [
      { id: 'a', text: 'acetylocholinę' },
      { id: 'b', text: 'dopaminę' },
      { id: 'c', text: 'bradykininę' },
      { id: 'd', text: 'serotoninę' },
      { id: 'e', text: 'noradrenalinę' }
    ],
    correctOptionId: 'c',
    explanation: '🔥 BRADYKININA = najsilniejszy algogen! Uwalniana przy uszkodzeniu tkanek. Inne algogeny: histamina, serotonina, PG, substancja P, H⁺, K⁺, ATP. ACh, NA, dopamina = nie algogeny.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-339',
    text: 'Neurotransmiterem, którego niedobór wywołuje objawy choroby Parkinsona jest:',
    options: [
      { id: 'a', text: 'acetylocholina' },
      { id: 'b', text: 'dopamina' },
      { id: 'c', text: 'noradrenalina' },
      { id: 'd', text: 'serotonina' },
      { id: 'e', text: 'GABA' }
    ],
    correctOptionId: 'b',
    explanation: '🧠 Parkinson = niedobór DOPAMINY (degeneracja istoty czarnej → prążkowie). Objawy: drżenie spoczynkowe, sztywność, bradykinezja. Leczenie: L-DOPA, agoniści dopaminy.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-340',
    text: 'Co tworzy barierę krew-mózg?',
    options: [
      { id: 'a', text: 'oligodendrocyty' },
      { id: 'b', text: 'komórki Schwanna' },
      { id: 'c', text: 'mikroglejl' },
      { id: 'd', text: 'ependymocyty' },
      { id: 'e', text: 'astrocyty' }
    ],
    correctOptionId: 'e',
    explanation: '🧠 Bariera krew-mózg: komórki śródbłonka (tight junctions) + ASTROCYTY (stopki oplatające naczynia) + błona podstawna. Astrocyty = kluczowe wsparcie strukturalne i metaboliczne.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-341',
    text: 'Smak umami jest wywoływany przez:',
    options: [
      { id: 'a', text: 'jony sodowe' },
      { id: 'b', text: 'jony wodorowe' },
      { id: 'c', text: 'cukry' },
      { id: 'd', text: 'aminokwasy (glutaminian)' },
      { id: 'e', text: 'alkaloidy' }
    ],
    correctOptionId: 'd',
    explanation: '🍜 UMAMI = "pyszny" po japońsku = GLUTAMINIAN (MSG) i inne aminokwasy. 5. smak podstawowy. Receptory T1R1/T1R3. Występuje w: mięso, ser, pomidory, sos sojowy.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-342',
    text: 'Gdzie są zlokalizowane ośrodki oddechowe?',
    options: [
      { id: 'a', text: 'w podwzgórzu' },
      { id: 'b', text: 'w moście' },
      { id: 'c', text: 'w śródmózgowiu' },
      { id: 'd', text: 'w rdzeniu przedłużonym' },
      { id: 'e', text: 'w korze mózgowej' }
    ],
    correctOptionId: 'd',
    explanation: '🫁 Ośrodki oddechowe: RDZEŃ PRZEDŁUŻONY (główne: dorsalna i brzuszna grupa oddechowa) + MOST (pneumotaksyczny, apneustyczny). ODP d preferowana przez katedrę! Kora = kontrola dowolna (mówienie, śpiew).',
    topic: 'S-3: Układ nerwowy.'
  },
  // ============================================================================
  // S-4: RECEPTORY
  // ============================================================================
  {
    id: 'physio-exam-343',
    text: 'Czym spowodowany jest astygmatyzm (niezborność oka)?',
    options: [
      { id: 'a', text: 'układ optyczny zbyt silnie załamuje promienie' },
      { id: 'b', text: 'występuje uszkodzenie ciała szklistego' },
      { id: 'c', text: 'występuje uszkodzenie siatkówki' },
      { id: 'd', text: 'układ optyczny zbyt słabo załamuje promienie' },
      { id: 'e', text: 'różnica krzywizny rogówki w dwóch płaszczyznach' }
    ],
    correctOptionId: 'e',
    explanation: '👁️ Astygmatyzm = różna krzywizna ROGÓWKI (rzadziej soczewki) w różnych płaszczyznach → promienie nie skupiają się w jednym punkcie. Korekcja: soczewki cylindryczne.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-344',
    text: 'Odruch kaszlu jest wywołany przez pobudzenie receptorów:',
    options: [
      { id: 'a', text: 'wolno adaptujących się (tonicznych)' },
      { id: 'b', text: 'szybko adaptujących się (fazowych, RAR)' },
      { id: 'c', text: 'wyłącznie włókien typu C' },
      { id: 'd', text: 'baroreceptorów' },
      { id: 'e', text: 'chemoreceptorów centralnych' }
    ],
    correctOptionId: 'b',
    explanation: '🫁 Odruch kaszlu: receptory RAR (szybko adaptujące, irritant receptors) w nabłonku dróg oddechowych. Reagują na: mechaniczne drażnienie, dym, zimne powietrze, histaminę.',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-345',
    text: 'Moc skupiająca układu optycznego oka przy patrzeniu do dali wynosi:',
    options: [
      { id: 'a', text: '100-200 D' },
      { id: 'b', text: '20-40 D' },
      { id: 'c', text: '10-20 D' },
      { id: 'd', text: '60-70 D' },
      { id: 'e', text: '40-50 D' }
    ],
    correctOptionId: 'd',
    explanation: '👁️ Refrakcja oka = ~60 D (rogówka ~43 D + soczewka ~17 D). Przy akomodacji soczewka dodaje ~12 D. Mnemotechnika: "Oko ma MOC SZEŚĆdziesiąt".',
    topic: 'S-4: Receptory.'
  },
  // ============================================================================
  // S-9: UKŁAD WEWNĄTRZWYDZIELNICZY
  // ============================================================================
  {
    id: 'physio-exam-346',
    text: 'Co POBUDZA wydzielanie hormonów tarczycy?',
    options: [
      { id: 'a', text: 'somatostatyna' },
      { id: 'b', text: 'dopamina' },
      { id: 'c', text: 'glikokortykoidy' },
      { id: 'd', text: 'wazopresyna i adrenalina' },
      { id: 'e', text: 'estrogeny' }
    ],
    correctOptionId: 'd',
    explanation: '🦋 POBUDZAJĄ tarczycę: TSH (!), wazopresyna, adrenalina, zimno. HAMUJĄ: somatostatyna, dopamina, glikokortykoidy, T₃/T₄ (feedback). Estrogeny = słabo pobudzają.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-347',
    text: 'Czego NIE powodują hormony tarczycy?',
    options: [
      { id: 'a', text: 'wzrostu metabolizmu' },
      { id: 'b', text: 'przyspieszenia akcji serca' },
      { id: 'c', text: 'wzrostu cholesterolu we krwi' },
      { id: 'd', text: 'wzrostu termogenezy' },
      { id: 'e', text: 'pobudzenia CNS' }
    ],
    correctOptionId: 'c',
    explanation: '❌ T₃/T₄ OBNIŻAJĄ cholesterol (↑receptory LDL w wątrobie)! Dlatego niedoczynność → hipercholesterolemia. Powodują: ↑metabolizm, ↑HR, ↑termogeneza, ↑CNS.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-348',
    text: 'Kortyzol powoduje:',
    options: [
      { id: 'a', text: 'zmniejszenie filtracji kłębuszkowej' },
      { id: 'b', text: 'hamowanie wydzielania wazopresyny' },
      { id: 'c', text: 'zmniejszenie reaktywności naczyń na katecholaminy' },
      { id: 'd', text: 'hamowanie wydzielania HCl w żołądku' },
      { id: 'e', text: 'zwiększone wytwarzanie kolagenu typu I' }
    ],
    correctOptionId: 'b',
    explanation: '💊 Kortyzol HAMUJE ADH (wazopresyna) → efekt diuretyczny. ZWIĘKSZA: GFR, reaktywność na katecholaminy, HCl (owrzodzenia!). HAMUJE syntezę kolagenu (cienka skóra!).',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-349',
    text: 'Kortyzol powoduje:',
    options: [
      { id: 'a', text: 'zwiększenie filtracji kłębuszkowej' },
      { id: 'b', text: 'zwiększenie wchłaniania fosforanów w nerkach' },
      { id: 'c', text: 'wzrost wydzielania wazopresyny' },
      { id: 'd', text: 'hamowanie wydzielania HCl w żołądku' },
      { id: 'e', text: 'nasilenie syntezy kolagenu typu I' }
    ],
    correctOptionId: 'a',
    explanation: '💊 Kortyzol ZWIĘKSZA GFR! Efekt permisywny na naczynia + hamuje ADH → diureza wodna. Zmniejsza wchłanianie fosforanów (PTH-like), pobudza HCl, hamuje kolagen.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-350',
    text: 'Na wydzielanie hormonu wzrostu działa HAMUJĄCO:',
    options: [
      { id: 'a', text: 'GHRH' },
      { id: 'b', text: 'grelina' },
      { id: 'c', text: 'hipoglikemia' },
      { id: 'd', text: 'somatostatyna' },
      { id: 'e', text: 'sen głęboki' }
    ],
    correctOptionId: 'd',
    explanation: '🛑 SOMATOSTATYNA = główny inhibitor GH! Też hamują: IGF-1 (somatomedyny), hiperglikemia, FFA. POBUDZAJĄ: GHRH, grelina, hipoglikemia, sen, stres, aminokwasy.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-351',
    text: 'Prawidłowe stwierdzenie o wpływie parathormonu na nerki:',
    options: [
      { id: 'a', text: 'zwiększa wchłanianie Ca²⁺ i fosforanów' },
      { id: 'b', text: 'zwiększa wchłanianie Ca²⁺, zmniejsza fosforanów' },
      { id: 'c', text: 'zmniejsza wchłanianie Ca²⁺ i fosforanów' },
      { id: 'd', text: 'zmniejsza wchłanianie Ca²⁺, zwiększa fosforanów' },
      { id: 'e', text: 'nie wpływa na nerki' }
    ],
    correctOptionId: 'b',
    explanation: '🦴 PTH w nerkach: ↑reabsorpcja Ca²⁺ (DCT), ↓reabsorpcja PO₄³⁻ (PCT) = fosfaturia! Też aktywuje 1α-hydroksylazę → wit. D₃. Efekt = ↑Ca²⁺ we krwi.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-352',
    text: 'Który hormon NIE jest pochodną cholesterolu?',
    options: [
      { id: 'a', text: 'kortyzol' },
      { id: 'b', text: 'aldosteron' },
      { id: 'c', text: 'testosteron' },
      { id: 'd', text: 'tyroksyna' },
      { id: 'e', text: 'estradiol' }
    ],
    correctOptionId: 'd',
    explanation: '💊 TYROKSYNA = pochodna aminokwasowa (tyrozyny)! STEROIDY (z cholesterolu): kortyzol, aldosteron, testosteron, estradiol, progesteron, wit. D.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-353',
    text: 'Co HAMUJE wydzielanie insuliny?',
    options: [
      { id: 'a', text: 'stres i wysiłek fizyczny' },
      { id: 'b', text: 'gastryna' },
      { id: 'c', text: 'sekretyna' },
      { id: 'd', text: 'leucyna i arginina' },
      { id: 'e', text: 'cholecystokinina' }
    ],
    correctOptionId: 'a',
    explanation: '🛑 STRES/WYSIŁEK → katecholaminy → receptory α₂ → HAMOWANIE insuliny! Gastryna, sekretyna, CCK, aminokwasy = POBUDZAJĄ. Efekt biologiczny: hiperglikemia stresowa.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-354',
    text: 'Efekt glukagonu w wątrobie:',
    options: [
      { id: 'a', text: 'wzrost glikogenezy' },
      { id: 'b', text: 'wzrost glikolizy' },
      { id: 'c', text: 'wzrost lipogenezy' },
      { id: 'd', text: 'wzrost glukoneogenezy' },
      { id: 'e', text: 'wzrost syntezy białek' }
    ],
    correctOptionId: 'd',
    explanation: '🔥 Glukagon = "hormon głodu"! W wątrobie: ↑GLUKONEOGENEZA, ↑glikogenoliza, ↑ketogeneza. HAMUJE: glikogenezę, glikolizę, lipogenezę. Efekt = ↑glukoza we krwi.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  // ============================================================================
  // S-7: UKŁAD WYDALNICZY
  // ============================================================================
  {
    id: 'physio-exam-355',
    text: 'Do czynników zwiększających wydzielanie reniny należy:',
    options: [
      { id: 'a', text: 'spadek ciśnienia transmuralnego w tętniczce doprowadzającej' },
      { id: 'b', text: 'wzrost aktywności układu przywspółczulnego' },
      { id: 'c', text: 'tlenek azotu' },
      { id: 'd', text: 'wzrost ciśnienia tętniczego' },
      { id: 'e', text: 'wzrost stężenia Na⁺ w plamce gęstej' }
    ],
    correctOptionId: 'a',
    explanation: '🫘 Renina ↑ gdy: ↓ciśnienie w tętniczce doprowadzającej (baroreceptory), ↓Na⁺ w plamce gęstej, ↑β₁ (współczulny). NO, ANP, Ang II = HAMUJĄ reninę.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-356',
    text: 'Najwyższe ciśnienie osmotyczne występuje w:',
    options: [
      { id: 'a', text: 'zagięciu pętli nefronu' },
      { id: 'b', text: 'części zstępującej pętli nefronu' },
      { id: 'c', text: 'części bliższej kanalika nerkowego' },
      { id: 'd', text: 'części wstępującej pętli nefronu' },
      { id: 'e', text: 'części dalszej kanalika nerkowego' }
    ],
    correctOptionId: 'a',
    explanation: '💧 Gradient korowo-rdzeniowy: kora ~300 mOsm → rdzeń wewnętrzny ~1200 mOsm. ZAGIĘCIE pętli = najgłębiej w rdzeniu = NAJWYŻSZA osmolalność!',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-357',
    text: 'W ramieniu zstępującym pętli nefronu zachodzi:',
    options: [
      { id: 'a', text: 'przechodzenie wody do przestrzeni okołokanalikowej i zagęszczanie moczu' },
      { id: 'b', text: 'przechodzenie wody do kanalika i rozcieńczanie moczu' },
      { id: 'c', text: 'aktywna reabsorpcja Na⁺' },
      { id: 'd', text: 'nieprzepuszczalność dla wody' },
      { id: 'e', text: 'wydzielanie K⁺' }
    ],
    correctOptionId: 'a',
    explanation: '💧 Ramię ZSTĘPUJĄCE = przepuszczalne dla WODY, nieprzepuszczalne dla jonów! Woda wychodzi do hiperosmotycznego rdzenia → mocz się ZAGĘSZCZA. Wstępujące = odwrotnie.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-358',
    text: 'Do oceny filtracji kłębuszkowej (GFR) stosujemy klirens:',
    options: [
      { id: 'a', text: 'PAH' },
      { id: 'b', text: 'glukozy' },
      { id: 'c', text: 'mocznika' },
      { id: 'd', text: 'inuliny' },
      { id: 'e', text: 'albuminy' }
    ],
    correctOptionId: 'd',
    explanation: '🫘 INULINA = złoty standard GFR! Swobodnie filtrowana, nie reabsorbowana, nie wydzielana. Klirens inuliny = GFR (~125 ml/min). PAH = ERPF. Glukoza = całkowicie reabsorbowana.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-359',
    text: 'Efektywny przepływ osocza przez nerki (ERPF) jest równy klirensowi:',
    options: [
      { id: 'a', text: 'PAH' },
      { id: 'b', text: 'kreatyniny' },
      { id: 'c', text: 'inuliny' },
      { id: 'd', text: 'glukozy' },
      { id: 'e', text: 'mocznika' }
    ],
    correctOptionId: 'a',
    explanation: '🫘 PAH = prawie całkowicie wydalany (filtracja + sekrecja) → klirens PAH ≈ ERPF (~625 ml/min). Inulina/kreatynina = GFR. Glukoza = całkowicie reabsorbowana.',
    topic: 'S-7: Układ wydalniczy.'
  },
  // ============================================================================
  // S-8: UKŁAD POKARMOWY (cd.)
  // ============================================================================
  {
    id: 'physio-exam-360',
    text: 'Zewnątrzwydzielnicza funkcja wątroby to wydzielanie:',
    options: [
      { id: 'a', text: 'albumin' },
      { id: 'b', text: 'alfa-globulin' },
      { id: 'c', text: 'beta-globulin' },
      { id: 'd', text: 'fibrynogenu' },
      { id: 'e', text: 'żółci' }
    ],
    correctOptionId: 'e',
    explanation: '🟡 ŻÓŁĆ = jedyna funkcja ZEWNĄTRZWYDZIELNICZA wątroby (do przewodu pokarmowego). Albuminy, globuliny, fibrynogen = WEWNĄTRZWYDZIELNICZA (do krwi).',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-361',
    text: 'Co pobudza wydzielanie HCl w żołądku?',
    options: [
      { id: 'a', text: 'sekretyna' },
      { id: 'b', text: 'somatostatyna' },
      { id: 'c', text: 'prostaglandyny E₂' },
      { id: 'd', text: 'histamina' },
      { id: 'e', text: 'GIP' }
    ],
    correctOptionId: 'd',
    explanation: '🔴 POBUDZAJĄ HCl: HISTAMINA (H₂), gastryna, ACh (n. X). HAMUJĄ: sekretyna, somatostatyna, PGE₂, GIP. Histamina = najsilniejszy stymulator bezpośredni.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-362',
    text: 'Jaki składnik jest niezbędny do wchłaniania witaminy B12?',
    options: [
      { id: 'a', text: 'apoferrytyna' },
      { id: 'b', text: 'czynnik wewnętrzny (IF)' },
      { id: 'c', text: 'enterokinaza' },
      { id: 'd', text: 'konwertaza' },
      { id: 'e', text: 'lipaza trzustkowa' }
    ],
    correctOptionId: 'b',
    explanation: '🔴 Czynnik wewnętrzny (IF) z komórek okładzinowych żołądka wiąże B12 → wchłanianie w krętnicę. Brak IF = niedokrwistość złośliwa. Apoferrytyna = żelazo.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-363',
    text: 'Tzw. rozrusznik żołądka (komórki Cajala) zlokalizowany jest:',
    options: [
      { id: 'a', text: 'w części wpustowej' },
      { id: 'b', text: 'w dnie żołądka' },
      { id: 'c', text: 'w okolicy krzywizny większej, środek trzonu' },
      { id: 'd', text: 'w odźwierniku' },
      { id: 'e', text: 'w całym żołądku równomiernie' }
    ],
    correctOptionId: 'c',
    explanation: '⚡ Rozrusznik żołądka = komórki Cajala w okolicy KRZYWIZNY WIĘKSZEJ, środkowa część trzonu. Generują fale wolne (~3/min). Perystaltyka rozprzestrzenia się do odźwiernika.',
    topic: 'S-8: Układ pokarmowy.'
  },
  // ============================================================================
  // S-1: POBUDLIWOŚĆ. MIĘŚNIE.
  // ============================================================================
  {
    id: 'physio-exam-364',
    text: 'Charakterystyczną cechą mięśni gładkich typu trzewnego jest:',
    options: [
      { id: 'a', text: 'występowanie w tęczówce' },
      { id: 'b', text: 'bogate unerwienie wegetatywne' },
      { id: 'c', text: 'skąpe unerwienie przez alfa-motoneurony' },
      { id: 'd', text: 'mała wrażliwość na katecholaminy' },
      { id: 'e', text: 'występowanie komórek rozrusznikowych' }
    ],
    correctOptionId: 'e',
    explanation: '🔄 Mięśnie gładkie TRZEWNE (jednojednostkowe): połączone gap junctions, komórki ROZRUSZNIKOWE (Cajala), spontaniczna aktywność, skąpe unerwienie. Wielojednostkowe (tęczówka) = bogate unerwienie.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-365',
    text: 'Co się dzieje podczas skurczu auksotonicznego?',
    options: [
      { id: 'a', text: 'stałe napięcie, skrócenie mięśnia' },
      { id: 'b', text: 'wzrost napięcia, stała długość' },
      { id: 'c', text: 'wzrost napięcia i skrócenie mięśnia' },
      { id: 'd', text: 'spadek napięcia i wydłużenie mięśnia' },
      { id: 'e', text: 'stałe napięcie i długość' }
    ],
    correctOptionId: 'c',
    explanation: '💪 Skurcz AUKSTONICZNY = kombinacja izometrycznego i izotonicznego! Najpierw ↑napięcie (izometryczny), potem skrócenie (izotoniczny). Najczęstszy typ skurczu w organizmie.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
    {
    id: 'physio-exam-366',
    text: 'Prawidłowy zakres stężenia jonów chlorkowych (Cl⁻) w osoczu wynosi:',
    options: [
      { id: 'a', text: '125-135 mmol/L' },
      { id: 'b', text: '135-145 mmol/L' },
      { id: 'c', text: '98-108 mmol/L' },
      { id: 'd', text: '145-160 mmol/L' },
      { id: 'e', text: '135-155 mmol/L' }
    ],
    correctOptionId: 'c',
    explanation: '🧪 Cl⁻ w osoczu = 98-108 mmol/L. Główny anion ECF! B = Na⁺ (135-145). Chlorki "podążają" za sodem. Luka anionowa = Na⁺ - (Cl⁻ + HCO₃⁻) = 8-12.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-367',
    text: 'Ciśnienie tętnicze 120/80 mmHg należy klasyfikować jako:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'optymalne' },
      { id: 'e', text: 'prawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 120/80: SBP 120 jest w zakresie 120-139 (podwyższone), DBP 80 jest w zakresie 70-89 (podwyższone). Oba = PODWYŻSZONE. W starej klasyfikacji ESC 120/80 było na granicy "optymalnego".',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-368',
    text: 'Ciśnienie tętnicze 110/80 mmHg należy klasyfikować jako:',
    options: [
      { id: 'a', text: 'niepodwyższone' },
      { id: 'b', text: 'podwyższone' },
      { id: 'c', text: 'nadciśnienie tętnicze' },
      { id: 'd', text: 'optymalne' },
      { id: 'e', text: 'prawidłowe' }
    ],
    correctOptionId: 'b',
    explanation: '🩺 NOWA KLASYFIKACJA 2024: 🟢 Niepodwyższone: <120/70 mmHg | ⚠️ Podwyższone: 120-139/70-89 mmHg | 🚨 Nadciśnienie: ≥140/90 mmHg. Wynik 110/80: SBP 110 < 120 (niepodwyższone), ale DBP 80 jest w zakresie 70-89 (podwyższone). Klasyfikujemy wg WYŻSZEJ kategorii → PODWYŻSZONE. W starej klasyfikacji ESC to było "optymalne" (na granicy).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-369',
    text: 'Czas życia erytrocytów wynosi:',
    options: [
      { id: 'a', text: '2 dni' },
      { id: 'b', text: '5 dni' },
      { id: 'c', text: '30 dni' },
      { id: 'd', text: '100-120 dni' },
      { id: 'e', text: '60 dni' }
    ],
    correctOptionId: 'd',
    explanation: '🔴 Erytrocyty żyją 100-120 dni! Potem fagocytowane w śledzionie/wątrobie. Retikulocyty (młode) = ~1% krwinek. Płytki = 8-12 dni. Neutrofile = godziny-dni.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-370',
    text: 'Jaka hemoglobina dominuje u dorosłego człowieka?',
    options: [
      { id: 'a', text: 'HbA₂' },
      { id: 'b', text: 'HbF' },
      { id: 'c', text: 'HbS' },
      { id: 'd', text: 'HbC' },
      { id: 'e', text: 'HbA₁' }
    ],
    correctOptionId: 'e',
    explanation: '🔴 HbA₁ (α₂β₂) = ~97% u dorosłych! HbA₂ (α₂δ₂) = ~2-3%. HbF (α₂γ₂) = <1% (dominuje u płodu). HbS = patologiczna (anemia sierpowata).',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-371',
    text: 'Do konfliktu serologicznego może dojść, gdy grupy krwi matki, ojca i dziecka są odpowiednio:',
    options: [
      { id: 'a', text: 'Rh(-), Rh(+), Rh(+)' },
      { id: 'b', text: 'Rh(+), Rh(+), Rh(-)' },
      { id: 'c', text: 'Rh(+), Rh(-), Rh(-)' },
      { id: 'd', text: 'Rh(-), Rh(+), Rh(-)' },
      { id: 'e', text: 'Rh(+), Rh(-), Rh(+)' }
    ],
    correctOptionId: 'a',
    explanation: '🩸 Konflikt Rh: matka Rh(-) + dziecko Rh(+)! Matka wytwarza anty-D przeciw krwinkom dziecka. Ojciec Rh(+) przekazuje antygen D dziecku. Rh(-) dziecko = brak konfliktu.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-372',
    text: 'Transport dwutlenku węgla pod postacią karbaminohemoglobiny stanowi około:',
    options: [
      { id: 'a', text: '2%' },
      { id: 'b', text: '6%' },
      { id: 'c', text: '23%' },
      { id: 'd', text: '0,5%' },
      { id: 'e', text: '55%' }
    ],
    correctOptionId: 'c',
    explanation: '💨 Transport CO₂: ~70% jako HCO₃⁻, ~23% jako karbaminohemoglobina (HbCO₂), ~6% rozpuszczony fizycznie. Mnemotechnika: "7-23-70".',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-373',
    text: 'Transport gazów - wskaż PRAWDZIWE stwierdzenie:',
    options: [
      { id: 'a', text: 'w 1 L krwi płucnej tylko 10 ml O₂ jest rozpuszczone fizycznie' },
      { id: 'b', text: 'w tkankach fizycznie rozpuszcza się 45 ml CO₂/L krwi' },
      { id: 'c', text: 'O₂ i CO₂ transportowane zgodnie z gradientem prężności' },
      { id: 'd', text: '5 cząsteczek O₂ wiąże się z 1 cząsteczką Hb' },
      { id: 'e', text: 'Hb zwiększa zdolność transportu O₂ około 100x' }
    ],
    correctOptionId: 'c',
    explanation: '✅ Gazy dyfundują zgodnie z GRADIENTEM PRĘŻNOŚCI! A = 10 ml to fałsz. D = 4 cząsteczki O₂/Hb. E = ~70x (nie 100x). Prężność = siła napędowa dyfuzji.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  // ============================================================================
  // S-6: UKŁAD KRĄŻENIA
  // ============================================================================
  {
    id: 'physio-exam-374',
    text: 'Samoczynna spoczynkowa depolaryzacja w komórkach węzła SA spowodowana jest:',
    options: [
      { id: 'a', text: 'odkomórkowym wypływem jonów potasu' },
      { id: 'b', text: 'odkomórkowym wypływem jonów wapnia' },
      { id: 'c', text: 'odkomórkowym wypływem jonów chlorkowych' },
      { id: 'd', text: 'dokomórkowym napływem jonów potasu' },
      { id: 'e', text: 'dokomórkowym napływem jonów sodu' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ Depolaryzacja rozkurczowa (faza 4): kanał If → NAPŁYW Na⁺ (i K⁺)! Potem kanały Ca²⁺ typu T i L → osiągnięcie progu → potencjał czynnościowy. If = "funny current".',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-375',
    text: 'Który czynnik NIE działa KURCZĄCO na mięśniówkę serca?',
    options: [
      { id: 'a', text: 'bradykinina' },
      { id: 'b', text: 'adrenalina' },
      { id: 'c', text: 'noradrenalina' },
      { id: 'd', text: 'hormony tarczycy' },
      { id: 'e', text: 'zwiększone rozciągnięcie (prawo Franka-Starlinga)' }
    ],
    correctOptionId: 'a',
    explanation: '❌ BRADYKININA nie działa bezpośrednio na kurczliwość serca! Działa na naczynia (rozszerza). Inotropowo (+): katecholaminy, T₃/T₄, rozciągnięcie (Frank-Starling), Ca²⁺, digoksyna.',
    topic: 'S-6: Układ krążenia.'
  },
  {
    id: 'physio-exam-376',
    text: 'Co NIE kurczy naczyń krwionośnych?',
    options: [
      { id: 'a', text: 'bradykinina' },
      { id: 'b', text: 'wazopresyna' },
      { id: 'c', text: 'adrenalina' },
      { id: 'd', text: 'noradrenalina' },
      { id: 'e', text: 'endotelina-1' }
    ],
    correctOptionId: 'a',
    explanation: '🟢 BRADYKININA = ROZKURCZ naczyń (przez NO)! Także: histamina, ACh, ANP, NO, PGI₂. SKURCZ: wazopresyna (V₁), katecholaminy (α₁), endotelina, Ang II, tromboksan.',
    topic: 'S-6: Układ krążenia.'
  },
  // ============================================================================
  // S-7: UKŁAD WYDALNICZY
  // ============================================================================
  {
    id: 'physio-exam-377',
    text: 'Ośrodek mikcji (oddawania moczu) zlokalizowany jest w:',
    options: [
      { id: 'a', text: 'moście' },
      { id: 'b', text: 'rogach przyśrodkowych' },
      { id: 'c', text: 'segmentach S2-S4 rdzenia' },
      { id: 'd', text: 'rogach bocznych' },
      { id: 'e', text: 'podwzgórzu' }
    ],
    correctOptionId: 'c',
    explanation: '🚽 Ośrodek mikcji = segmenty KRZYŻOWE S2-S4 rdzenia kręgowego! Przywspółczulny = skurcz wypieracza. Most = ośrodek koordynujący (Barringtona). Mnemotechnika: "S2-S4 keeps the pee off the floor".',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-378',
    text: 'Co wydziela aparat przykłębuszkowy?',
    options: [
      { id: 'a', text: 'erytropoetynę' },
      { id: 'b', text: 'aldosteron' },
      { id: 'c', text: 'angiotensynę II' },
      { id: 'd', text: 'ADH' },
      { id: 'e', text: 'reninę' }
    ],
    correctOptionId: 'e',
    explanation: '🫘 Aparat przykłębuszkowy (komórki ziarniste) wydziela RENINĘ! Renina → angiotensynogen → Ang I → (ACE) → Ang II → aldosteron. EPO też z nerek, ale z komórek śródmiąższowych.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-379',
    text: 'Jakiego jonu jest NAJWIĘCEJ w moczu ostatecznym?',
    options: [
      { id: 'a', text: 'Na⁺' },
      { id: 'b', text: 'K⁺' },
      { id: 'c', text: 'Cl⁻' },
      { id: 'd', text: 'HCO₃⁻' },
      { id: 'e', text: 'Ca²⁺' }
    ],
    correctOptionId: 'c',
    explanation: '💧 W moczu ostatecznym najwięcej Cl⁻! Cl⁻ > Na⁺ > K⁺ > NH₄⁺. Chlorki są głównym anionem wydalania. HCO₃⁻ prawie całkowicie reabsorbowany.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-380',
    text: 'Próg nerkowy (Tm) jest NAJWYŻSZY dla jakiego jonu?',
    options: [
      { id: 'a', text: 'K⁺' },
      { id: 'b', text: 'Cl⁻' },
      { id: 'c', text: 'Ca²⁺' },
      { id: 'd', text: 'Mg²⁺' },
      { id: 'e', text: 'Na⁺' }
    ],
    correctOptionId: 'e',
    explanation: '🫘 Próg nerkowy dla Na⁺ jest BARDZO WYSOKI (praktycznie nieosiągalny fizjologicznie). Na⁺ jest prawie całkowicie reabsorbowany. Glukoza ma Tm ~180 mg/dl.',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-381',
    text: 'Wskaż substancję ROZCIEŃCZAJĄCĄ mocz:',
    options: [
      { id: 'a', text: 'aldosteron' },
      { id: 'b', text: 'angiotensyna II' },
      { id: 'c', text: 'przedsionkowy peptyd natriuretyczny (ANP)' },
      { id: 'd', text: 'parathormon' },
      { id: 'e', text: 'wazopresyna' }
    ],
    correctOptionId: 'c',
    explanation: '💧 ANP = ROZCIEŃCZA mocz! Hamuje reninę, aldosteron, ADH → ↑diureza, ↓reabsorpcja Na⁺. ZAGĘSZCZAJĄ: ADH (akwaporyny), aldosteron (Na⁺ → woda).',
    topic: 'S-7: Układ wydalniczy.'
  },
  {
    id: 'physio-exam-382',
    text: 'Organiczne związki w moczu to przede wszystkim:',
    options: [
      { id: 'a', text: 'glukoza, białka, lipidy' },
      { id: 'b', text: 'albuminy, globuliny' },
      { id: 'c', text: 'kwas moczowy, bilirubina' },
      { id: 'd', text: 'aminokwasy, peptydy' },
      { id: 'e', text: 'mocznik, amoniak, kreatynina' }
    ],
    correctOptionId: 'e',
    explanation: '💧 Główne organiczne składniki moczu: MOCZNIK (~20 g/dobę), KREATYNINA (~1,5 g/dobę), kwas moczowy, amoniak. Glukoza/białka = patologia (cukromocz/białkomocz).',
    topic: 'S-7: Układ wydalniczy.'
  },
  // ============================================================================
  // S-8: UKŁAD POKARMOWY
  // ============================================================================
  {
    id: 'physio-exam-383',
    text: 'Jakie komórki w żołądku wydzielają somatostatynę?',
    options: [
      { id: 'a', text: 'komórki D' },
      { id: 'b', text: 'komórki główne' },
      { id: 'c', text: 'komórki okładzinowe' },
      { id: 'd', text: 'komórki macierzyste' },
      { id: 'e', text: 'komórki śluzowe' }
    ],
    correctOptionId: 'a',
    explanation: '🔵 Komórki D = SOMATOSTATYNA (hamuje wszystko!). G = gastryna. ECL = histamina. Okładzinowe = HCl + IF. Główne = pepsynogen. Śluzowe = śluz + HCO₃⁻.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-384',
    text: 'Działanie leptyny:',
    options: [
      { id: 'a', text: 'pobudza ośrodek głodu' },
      { id: 'b', text: 'hamuje ośrodek sytości' },
      { id: 'c', text: 'zwiększa przyjmowanie pokarmu' },
      { id: 'd', text: 'pobudza ośrodek sytości, hamuje ośrodek głodu' },
      { id: 'e', text: 'nie wpływa na łaknienie' }
    ],
    correctOptionId: 'd',
    explanation: '🍽️ Leptyna (z adipocytów) = "hormon sytości"! POBUDZA ośrodek sytości, HAMUJE ośrodek głodu (↓neuropeptyd Y). Otyłość → oporność na leptynę. Grelina = przeciwnie.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-385',
    text: 'Które zdanie BŁĘDNIE opisuje leptynę?',
    options: [
      { id: 'a', text: 'insulina reguluje jej wydzielanie' },
      { id: 'b', text: 'glikokortykoidy zwiększają uwalnianie leptyny' },
      { id: 'c', text: 'produkowana przez adipocyty' },
      { id: 'd', text: 'zwiększa przyjmowanie pokarmu' },
      { id: 'e', text: 'zmniejsza magazynowanie energii w tkance tłuszczowej' }
    ],
    correctOptionId: 'd',
    explanation: '❌ BŁĄD! Leptyna ZMNIEJSZA (nie zwiększa) przyjmowanie pokarmu! Reszta prawda: insulina ↑leptynę, glikokortykoidy ↑leptynę, z adipocytów, ↑wydatek energetyczny.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-386',
    text: 'Czego NIE robi cholecystokinina (CCK)?',
    options: [
      { id: 'a', text: 'skurcz pęcherzyka żółciowego' },
      { id: 'b', text: 'rozkurcz zwieracza Oddiego' },
      { id: 'c', text: 'pobudzenie wydzielania enzymów trzustkowych' },
      { id: 'd', text: 'pobudzenie motoryki żołądka' },
      { id: 'e', text: 'uczucie sytości' }
    ],
    correctOptionId: 'd',
    explanation: '❌ CCK HAMUJE motorykę żołądka (opóźnia opróżnianie)! CCK: skurcz pęcherzyka, rozkurcz Oddiego, ↑enzymy trzustkowe, sytość. Nazwa: "Cholecysto-kinina" = rusza pęcherzyk.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-387',
    text: 'Związki wchłaniane w jelicie grubym:',
    options: [
      { id: 'a', text: 'żelazo' },
      { id: 'b', text: 'witamina K' },
      { id: 'c', text: 'witamina B12' },
      { id: 'd', text: 'wapń' },
      { id: 'e', text: 'witaminy rozpuszczalne w tłuszczach' }
    ],
    correctOptionId: 'b',
    explanation: '🦠 Jelito grube wchłania: wodę, elektrolity (Na⁺, Cl⁻), WITAMINĘ K (produkowana przez bakterie!), kwasy tłuszczowe krótkołańcuchowe. Fe, Ca, B12, ADEK = jelito cienkie!',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-388',
    text: 'Wydzielanie soku żołądkowego jest POBUDZANE przez:',
    options: [
      { id: 'a', text: 'sekretynę' },
      { id: 'b', text: 'somatostatynę' },
      { id: 'c', text: 'GIP' },
      { id: 'd', text: 'prostaglandyny E₂' },
      { id: 'e', text: 'nerwy błędne' }
    ],
    correctOptionId: 'e',
    explanation: '🔴 POBUDZAJĄ wydzielanie żołądkowe: n. BŁĘDNY (ACh), gastryna, histamina (H₂). HAMUJĄ: sekretyna, somatostatyna, GIP, PGE₂. N. X = faza głowowa i żołądkowa.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-389',
    text: 'Co POBUDZA wydzielanie glukagonu?',
    options: [
      { id: 'a', text: 'hipoglikemia, wysiłek fizyczny, stres' },
      { id: 'b', text: 'sekretyna' },
      { id: 'c', text: 'somatostatyna' },
      { id: 'd', text: 'insulina' },
      { id: 'e', text: 'hiperglikemia' }
    ],
    correctOptionId: 'a',
    explanation: '🔥 POBUDZAJĄ glukagon: HIPOGLIKEMIA, wysiłek, stres, aminokwasy, CCK, gastryna, kortyzol, ACh. HAMUJĄ: insulina, somatostatyna, sekretyna, hiperglikemia, FFA.',
    topic: 'S-8: Układ pokarmowy.'
  },
  {
    id: 'physio-exam-390',
    text: 'Co robi układ współczulny ze skurczami jelit?',
    options: [
      { id: 'a', text: 'pobudza perystaltykę' },
      { id: 'b', text: 'hamuje perystaltykę' },
      { id: 'c', text: 'zwiększa wydzielanie' },
      { id: 'd', text: 'rozkurcza zwieracze' },
      { id: 'e', text: 'nie wpływa na jelita' }
    ],
    correctOptionId: 'b',
    explanation: '🛑 Układ WSPÓŁCZULNY = HAMUJE perystaltykę jelit! "Fight or flight" = trawienie może poczekać. Przywspółczulny (n. X) = pobudza motorykę i wydzielanie.',
    topic: 'S-8: Układ pokarmowy.'
  },
  // ============================================================================
  // S-9: UKŁAD WEWNĄTRZWYDZIELNICZY
  // ============================================================================
  {
    id: 'physio-exam-391',
    text: 'Przez jakie receptory wazopresyna powoduje skurcz mięśni gładkich naczyń?',
    options: [
      { id: 'a', text: 'V₁ₐ' },
      { id: 'b', text: 'V₁ᵦ (V₃)' },
      { id: 'c', text: 'V₂' },
      { id: 'd', text: 'β₂' },
      { id: 'e', text: 'H₂' }
    ],
    correctOptionId: 'a',
    explanation: '💉 V₁ₐ = naczynia → SKURCZ (IP₃/Ca²⁺)! V₁ᵦ = przysadka (ACTH). V₂ = nerki (akwaporyny, cAMP). Mnemotechnika: "V1A = Arteries".',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-392',
    text: 'Komórki F (PP) trzustki wydzielają:',
    options: [
      { id: 'a', text: 'glukagon' },
      { id: 'b', text: 'insulinę' },
      { id: 'c', text: 'somatostatynę' },
      { id: 'd', text: 'amylinę' },
      { id: 'e', text: 'polipeptyd trzustkowy' }
    ],
    correctOptionId: 'e',
    explanation: '🔵 Wyspy Langerhansa: A (α) = glukagon, B (β) = insulina + amylina, D (δ) = somatostatyna, F (PP) = POLIPEPTYD TRZUSTKOWY. PP hamuje wydzielanie żółci i enzymów trzustkowych.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-393',
    text: 'Witamina D w wątrobie ulega przekształceniu do:',
    options: [
      { id: 'a', text: '1,25(OH)₂D₃ (kalcytriol)' },
      { id: 'b', text: '24,25(OH)₂D₃' },
      { id: 'c', text: '25(OH)D₃ (kalcydiol)' },
      { id: 'd', text: 'cholekalcyferol' },
      { id: 'e', text: '7-dehydrocholesterol' }
    ],
    correctOptionId: 'c',
    explanation: '☀️ Witamina D: skóra (7-DHC → D₃) → WĄTROBA (25-hydroksylaza → 25(OH)D = kalcydiol) → NERKA (1α-hydroksylaza → 1,25(OH)₂D = kalcytriol = aktywna forma).',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-394',
    text: 'Zespół Cushinga to nadmiar:',
    options: [
      { id: 'a', text: 'aldosteronu' },
      { id: 'b', text: 'adrenaliny' },
      { id: 'c', text: 'kortyzolu' },
      { id: 'd', text: 'tyroksyny' },
      { id: 'e', text: 'GH' }
    ],
    correctOptionId: 'c',
    explanation: '🌙 Cushing = nadmiar KORTYZOLU! Objawy: otyłość centralna, "księżycowata twarz", rozstępy, hiperglikemia, osteoporoza, nadciśnienie. Przyczyny: gruczolak przysadki, nadnerczy, jatrogenny.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-395',
    text: 'Ile jodu jest związane w tyroksynie (T₄)?',
    options: [
      { id: 'a', text: '50%' },
      { id: 'b', text: '70%' },
      { id: 'c', text: '80%' },
      { id: 'd', text: '95%' },
      { id: 'e', text: '100%' }
    ],
    correctOptionId: 'd',
    explanation: '🦋 ~95% jodu w tarczycy jest związane w T₄ (tyroksyna)! T₄ ma 4 atomy jodu, T₃ ma 3. T₄ = główny produkt tarczycy, T₃ = głównie z konwersji obwodowej (bardziej aktywny).',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  // ============================================================================
  // S-9: UKŁAD ROZRODCZY
  // ============================================================================
  {
    id: 'physio-exam-396',
    text: 'Jakiego hormonu NIE produkuje łożysko?',
    options: [
      { id: 'a', text: 'prolaktyna' },
      { id: 'b', text: 'progesteron' },
      { id: 'c', text: 'estrogeny' },
      { id: 'd', text: 'ludzki laktogen łożyskowy (hPL)' },
      { id: 'e', text: 'hCG' }
    ],
    correctOptionId: 'a',
    explanation: '🤰 Łożysko NIE produkuje PROLAKTYNY (ta jest z przysadki)! Łożysko wytwarza: hCG, hPL, progesteron, estrogeny, relaksynę, CRH. Prolaktyna = adenohypofiza.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-397',
    text: 'Progesteron - w jakiej fazie cyklu jest go NAJWIĘCEJ?',
    options: [
      { id: 'a', text: 'folikularnej' },
      { id: 'b', text: 'lutealnej' },
      { id: 'c', text: 'owulacji' },
      { id: 'd', text: 'menstruacji' },
      { id: 'e', text: 'stałe stężenie' }
    ],
    correctOptionId: 'b',
    explanation: '🌸 Progesteron = FAZA LUTEALNA (ciałko żółte)! Szczyt ~dzień 21 cyklu. Faza folikularna = estradiol. Owulacja = pik LH. Progesteron przygotowuje endometrium na implantację.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-398',
    text: 'Spermatogeneza - prawidłowa kolejność:',
    options: [
      { id: 'a', text: 'spermatogonium → spermatyda → spermatocyt I → plemnik' },
      { id: 'b', text: 'spermatocyt I → spermatogonium → spermatyda → plemnik' },
      { id: 'c', text: 'spermatogonium → spermatocyt I → spermatocyt II → spermatyda → plemnik' },
      { id: 'd', text: 'spermatyda → spermatocyt I → spermatocyt II → plemnik' },
      { id: 'e', text: 'spermatogonium → spermatocyt II → spermatocyt I → plemnik' }
    ],
    correctOptionId: 'c',
    explanation: '🔬 Spermatogeneza: spermatogonium (2n) → spermatocyt I (2n, mejoza I) → spermatocyt II (n, mejoza II) → spermatyda (n) → plemnik (n). ~74 dni. Mnemotechnika: "1-2-Tyda-Plemnik".',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-399',
    text: 'Żeński ośrodek rozrodczy zlokalizowany jest w:',
    options: [
      { id: 'a', text: 'podwzgórzu' },
      { id: 'b', text: 'korze mózgowej' },
      { id: 'c', text: 'przysadce' },
      { id: 'd', text: 'jajnikach' },
      { id: 'e', text: 'macicy' }
    ],
    correctOptionId: 'a',
    explanation: '🧠 Ośrodek rozrodczy (cykliczny u kobiet) = PODWZGÓRZE! Wydziela GnRH pulsacyjnie. Przysadka = FSH/LH. Jajniki = estrogeny/progesteron. Podwzgórze = "dyrektor" osi HPG.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-400',
    text: 'Wzwód prącia jest pobudzany przez aktywację:',
    options: [
      { id: 'a', text: 'segmentów S2-S4 rdzenia' },
      { id: 'b', text: 'segmentów Th1-L2 rdzenia' },
      { id: 'c', text: 'nerwu sromowego' },
      { id: 'd', text: 'układu współczulnego' },
      { id: 'e', text: 'kory mózgowej' }
    ],
    correctOptionId: 'a',
    explanation: '🔥 Erekcja = PRZYWSPÓŁCZULNY (S2-S4)! "Point and Shoot": Parasympathetic = Point (erekcja), Sympathetic = Shoot (ejakulacja). NO → rozkurcz ciał jamistych → napływ krwi.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  {
    id: 'physio-exam-401',
    text: 'Całkowite rozwarcie szyjki macicy następuje w:',
    options: [
      { id: 'a', text: '1 okresie porodu, trwa 8-15 godzin' },
      { id: 'b', text: '2 okresie porodu' },
      { id: 'c', text: '3 okresie porodu' },
      { id: 'd', text: '1 okresie porodu, trwa 1-2 godziny' },
      { id: 'e', text: 'przed porodem' }
    ],
    correctOptionId: 'a',
    explanation: '🤰 Okresy porodu: I = rozwieranie szyjki (0→10 cm, 8-15h u pierwiastek), II = wydalanie płodu (1-2h), III = łożyskowy (15-30 min). Całkowite rozwarcie = koniec I okresu.',
    topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
  },
  // ============================================================================
  // S-3: UKŁAD NERWOWY
  // ============================================================================
  {
    id: 'physio-exam-402',
    text: 'Gdzie zachodzi planowanie aktywności ruchowej?',
    options: [
      { id: 'a', text: 'czołowa okolica kojarzeniowa' },
      { id: 'b', text: 'układ limbiczny' },
      { id: 'c', text: 'skroniowa okolica kojarzeniowa' },
      { id: 'd', text: 'potyliczno-skroniowo-ciemieniowa okolica' },
      { id: 'e', text: 'podwzgórze' }
    ],
    correctOptionId: 'a',
    explanation: '🧠 Kora PRZEDCZOŁOWA (czołowa okolica kojarzeniowa) = planowanie ruchu, funkcje wykonawcze, hamowanie impulsów. Pole 6 (przedruchowe) = programowanie sekwencji ruchów.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-403',
    text: 'Czynnik wzrostu nerwów (NGF) uczestniczy w:',
    options: [
      { id: 'a', text: 'depolaryzacji neuronów' },
      { id: 'b', text: 'uwalnianiu neuroprzekaźników' },
      { id: 'c', text: 'regeneracji aksonów nerwów obwodowych' },
      { id: 'd', text: 'mielinizacji' },
      { id: 'e', text: 'synaptogenezie' }
    ],
    correctOptionId: 'c',
    explanation: '🌱 NGF (Nerve Growth Factor) = REGENERACJA aksonów obwodowych! Też przeżycie neuronów, różnicowanie, neuroplastyczność. Budowa: 2α + 2β + 2γ. Odkryty przez Ritę Levi-Montalcini (Nobel).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-404',
    text: 'Kotransmisja w synapsie polega na:',
    options: [
      { id: 'a', text: 'koordynacji dróg przewodzenia' },
      { id: 'b', text: 'jeden neuron = jeden przekaźnik' },
      { id: 'c', text: 'zwiększonym wychwycie zwrotnym' },
      { id: 'd', text: 'współdziałaniu dwóch różnych związków z jednego neuronu' },
      { id: 'e', text: 'wykluczaniu się działania neurotransmiterów' }
    ],
    correctOptionId: 'd',
    explanation: '🔄 Kotransmisja = JEDEN neuron uwalnia WIELE przekaźników! Np. ACh + VIP, NA + NPY, glutaminian + substancja P. Obalona zasada Dale\'a ("jeden neuron = jeden przekaźnik").',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-405',
    text: 'Efektorem aktywacji receptorów metabotropowych jest:',
    options: [
      { id: 'a', text: 'krótkotrwała modyfikacja metabolizmu' },
      { id: 'b', text: 'zablokowanie kaskady procesów' },
      { id: 'c', text: 'liza przekaźników wtórnych' },
      { id: 'd', text: 'uruchomienie kaskady, długotrwała modyfikacja metabolizmu, synteza przekaźników wtórnych' },
      { id: 'e', text: 'uruchomienie kaskady, krótkotrwała modyfikacja' }
    ],
    correctOptionId: 'd',
    explanation: '🔄 Receptory METABOTROPOWE (GPCR): wolne, DŁUGOTRWAŁE efekty przez kaskadę sygnałową → przekaźniki II rzędu (cAMP, IP₃, DAG) → modyfikacja genów/białek. Jonotropowe = szybkie, krótkotrwałe.',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-406',
    text: 'Narządy ścięgniste Golgiego są unerwione:',
    options: [
      { id: 'a', text: 'aferentnie przez włókna typu Ia' },
      { id: 'b', text: 'eferentnie przez włókna typu Ia' },
      { id: 'c', text: 'eferentnie przez włókna typu Ib' },
      { id: 'd', text: 'aferentnie przez włókna typu Ib' },
      { id: 'e', text: 'aferentnie przez włókna typu Id' }
    ],
    correctOptionId: 'd',
    explanation: '🎯 Golgi = włókna AFERENTNE typu Ib (dośrodkowe, czuciowe)! Ia = wrzeciona (pierwotne). II = wrzeciona (wtórne). Golgi nie ma unerwienia eferentnego (nie jak wrzeciona - γ-motoneurony).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-407',
    text: 'Które odruchy są trzewno-trzewne?',
    options: [
      { id: 'a', text: 'odruch kolanowy' },
      { id: 'b', text: 'odruch rogówkowy' },
      { id: 'c', text: 'odruchy baroreceptorów tętniczych' },
      { id: 'd', text: 'odruch Achillesa' },
      { id: 'e', text: 'odruch cofania' }
    ],
    correctOptionId: 'c',
    explanation: '🔄 Odruch trzewno-trzewny: receptor trzewny → efekt trzewny. BARORECEPTORY (trzewne) → serce/naczynia (trzewne). Somatyczne: kolanowy, Achillesa, cofania.',
    topic: 'S-3: Układ nerwowy.'
  },
  // ============================================================================
  // S-4: RECEPTORY
  // ============================================================================
  {
    id: 'physio-exam-408',
    text: 'Wskaż PRAWDZIWE zdanie o fizjologii słyszenia:',
    options: [
      { id: 'a', text: 'właściwym receptorem są komórki zewnętrzne' },
      { id: 'b', text: 'kosteczki: młoteczek, strzemiączko, kowadełko' },
      { id: 'c', text: 'skurcz mięśni ucha środkowego zwiększa transmisję' },
      { id: 'd', text: 'próg słyszenia może wynosić 0 dB' },
      { id: 'e', text: 'niższe częstotliwości bliżej okienka przedsionka' }
    ],
    correctOptionId: 'd',
    explanation: '✅ Próg słyszenia = 0 dB (definicja!)! A = receptory WEWNĘTRZNE. B = młoteczek-kowadełko-strzemiączko. C = zmniejsza. E = wyższe częstotliwości bliżej okienka (podstawa ślimaka).',
    topic: 'S-4: Receptory.'
  },
  {
    id: 'physio-exam-409',
    text: 'Wskaż BŁĘDNE zdanie o fizjologii oka:',
    options: [
      { id: 'a', text: 'akomodacja = dostosowanie krzywizny soczewki' },
      { id: 'b', text: 'ostrość wzroku = zdolność rozdzielcza (największa odległość punktów)' },
      { id: 'c', text: 'w bliży mięsień rzęskowy jest napięty' },
      { id: 'd', text: 'nadwzroczność = ognisko za siatkówką' },
      { id: 'e', text: 'w bliży źrenica się zwęża' }
    ],
    correctOptionId: 'b',
    explanation: '❌ BŁĄD! Ostrość wzroku = NAJMNIEJSZA (nie największa) odległość, przy której dwa punkty widziane są jako oddzielne. Zdolność rozdzielcza = minimum separabile.',
    topic: 'S-4: Receptory.'
  },
  // ============================================================================
  // S-1: POBUDLIWOŚĆ. MIĘŚNIE.
  // ============================================================================
  {
    id: 'physio-exam-410',
    text: 'Depolaryzacja mięśnia poprzecznie prążkowanego następuje pod wpływem:',
    options: [
      { id: 'a', text: 'noradrenaliny' },
      { id: 'b', text: 'adrenaliny' },
      { id: 'c', text: 'acetylocholiny' },
      { id: 'd', text: 'dopaminy' },
      { id: 'e', text: 'serotoniny' }
    ],
    correctOptionId: 'c',
    explanation: '💪 Mięsień szkieletowy = ACETYLOCHOLINA (złącze nerwowo-mięśniowe, receptory nikotynowe)! Katecholaminy = mięśnie gładkie i serce. ACh → EPP → potencjał czynnościowy → skurcz.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-411',
    text: 'Jasne prążki I zawierają:',
    options: [
      { id: 'a', text: 'tylko cząsteczki F-aktyny' },
      { id: 'b', text: 'tylko kompleks troponinowo-tropomiozynowy' },
      { id: 'c', text: 'tylko cząsteczki miozyny' },
      { id: 'd', text: 'cząsteczki F-aktyny oraz kompleks troponinowo-tropomiozynowy' },
      { id: 'e', text: 'cząsteczki miozyny i F-aktyny' }
    ],
    correctOptionId: 'd',
    explanation: '💪 Prążek I (izotropowy, jasny) = AKTYNA + troponina/tropomiozyna! Prążek A (anizotropowy, ciemny) = miozyna (+nakładająca się aktyna). I = tylko cienkie filamenty.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-412',
    text: 'Kalcysekwestryna to białko, które:',
    options: [
      { id: 'a', text: 'zatrzymuje Ca²⁺ w SR zgodnie z gradientem' },
      { id: 'b', text: 'zatrzymuje K⁺ w SR zgodnie z gradientem' },
      { id: 'c', text: 'zatrzymuje Ca²⁺ w SR wbrew gradientowi' },
      { id: 'd', text: 'zatrzymuje K⁺ w SR wbrew gradientowi' },
      { id: 'e', text: 'zatrzymuje Cl⁻ w SR wbrew gradientowi' }
    ],
    correctOptionId: 'c',
    explanation: '🔵 Kalcysekwestryna = wiąże Ca²⁺ w siateczce sarkoplazmatycznej WBREW z gradientowi! Pompa SERCA (Ca²⁺-ATPaza) = wbrew gradientowi (aktywnie). Kalcysekwestryna = magazyn Ca²⁺.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-413',
    text: 'Które zdanie o mięśniu gładkim jest PRAWDZIWE?',
    options: [
      { id: 'a', text: 'potencjał spoczynkowy = -100 mV' },
      { id: 'b', text: 'posiada sarkomery' },
      { id: 'c', text: 'kalmodulina nie wiąże jonów wapnia' },
      { id: 'd', text: 'brak sarkomerów, potencjał -50 mV, kalmodulina wiąże Ca²⁺' },
      { id: 'e', text: 'potencjał spoczynkowy = -150 mV' }
    ],
    correctOptionId: 'd',
    explanation: '✅ Mięsień gładki: BRAK sarkomerów (ciałka gęste), potencjał ~-50 do -60 mV, KALMODULINA (nie troponina!) wiąże Ca²⁺ → aktywuje MLCK → fosforylacja miozyny → skurcz.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-414',
    text: 'Co NIE cechuje mięśnia sercowego?',
    options: [
      { id: 'a', text: 'automatyzm' },
      { id: 'b', text: 'zdolność do skurczu tężcowego' },
      { id: 'c', text: 'kurczliwość' },
      { id: 'd', text: 'przewodnictwo' },
      { id: 'e', text: 'pobudliwość' }
    ],
    correctOptionId: 'b',
    explanation: '❌ Serce NIE może wykonać skurczu TĘŻCOWEGO! Długa refrakcja absolutna (~200-300 ms) uniemożliwia sumowanie. Ochrona przed zatrzymaniem krążenia. Cechy serca: ABCDP.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  {
    id: 'physio-exam-415',
    text: 'Część katalityczna pompy sodowo-potasowej to:',
    options: [
      { id: 'a', text: 'ADP-aza Na⁺K⁺' },
      { id: 'b', text: 'ATP-aza Na⁺K⁺' },
      { id: 'c', text: 'ADP-aza Na⁺Ca²⁺' },
      { id: 'd', text: 'ATP-aza Na⁺Ca²⁺' },
      { id: 'e', text: 'ADP-aza Na⁺Cl⁻' }
    ],
    correctOptionId: 'b',
    explanation: '🔄 Pompa Na⁺/K⁺ = Na⁺K⁺-ATP-aza! Hydrolizuje ATP → ADP + Pi. Podjednostka α = katalityczna (wiąże ATP, jony). Podjednostka β = regulacyjna. 3Na⁺ na zewnątrz, 2K⁺ do wewnątrz.',
    topic: 'S-1: Pobudliwość. Mięśnie.'
  },
  // ============================================================================
  // S-5: UKŁAD ODDECHOWY
  // ============================================================================
  {
    id: 'physio-exam-416',
    text: 'FRC (czynnościowa pojemność zalegająca) to:',
    options: [
      { id: 'a', text: 'ilość powietrza w płucach po spokojnym wydechu' },
      { id: 'b', text: 'ilość powietrza po maksymalnym wydechu (RV)' },
      { id: 'c', text: 'maksymalna ilość usuwana po spokojnym wydechu (ERV)' },
      { id: 'd', text: 'maksymalna ilość wdychana po spokojnym wdechu (IRV)' },
      { id: 'e', text: 'objętość oddechowa (TV)' }
    ],
    correctOptionId: 'a',
    explanation: '🫁 FRC = ERV + RV = powietrze w płucach po SPOKOJNYM WYDECHU (~2,4 L). Punkt równowagi sprężystości klatka/płuca. Podczas spokojnego oddychania płuca nigdy się nie opróżniają całkowicie.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-417',
    text: 'Ile oddechów na minutę w spoczynku?',
    options: [
      { id: 'a', text: '8/min' },
      { id: 'b', text: '12/min' },
      { id: 'c', text: '16/min' },
      { id: 'd', text: '24/min' },
      { id: 'e', text: '30/min' }
    ],
    correctOptionId: 'c',
    explanation: '🫁 Częstość oddechów = 12-20/min (średnio ~16/min). TV ~500 ml × 16 = wentylacja minutowa ~8 L/min. Wentylacja pęcherzykowa = (500-150) × 16 = 5,6 L/min.',
    topic: 'S-5: Układ oddechowy.'
  },
  {
    id: 'physio-exam-418',
    text: 'Co powoduje repolaryzację neuronu?',
    options: [
      { id: 'a', text: 'dokomórkowy napływ jonów sodu' },
      { id: 'b', text: 'dokomórkowy napływ jonów potasu' },
      { id: 'c', text: 'odkomórkowy wypływ jonów sodu' },
      { id: 'd', text: 'dokomórkowy napływ jonów wapnia' },
      { id: 'e', text: 'odkomórkowy wypływ jonów potasu' }
    ],
    correctOptionId: 'e',
    explanation: '⚡ Repolaryzacja ZAWSZE = WYPŁYW K⁺! Kanały K⁺ zależne od napięcia otwierają się → K⁺ wypływa zgodnie z gradientem → potencjał wraca do ujemnego (~-70 mV).',
    topic: 'S-3: Układ nerwowy.'
  },
  {
    id: 'physio-exam-419',
    text: 'Gdzie produkowane są VLDL?',
    options: [
      { id: 'a', text: 'tylko w wątrobie' },
      { id: 'b', text: 'wątroba i jelita' },
      { id: 'c', text: 'tylko w jelitach' },
      { id: 'd', text: 'tkanka tłuszczowa' },
      { id: 'e', text: 'mięśnie' }
    ],
    correctOptionId: 'b',
    explanation: '🔵 VLDL produkowane głównie w WĄTROBIE (endogenne TG), ale też w JELITACH. Chylomikrony = tylko jelita (egzogenne TG). LDL = z VLDL. HDL = wątroba/jelita.',
    topic: 'S-2: Homeostaza. Krew.'
  },
  {
    id: 'physio-exam-420',
    text: 'Ile Cl⁻ zawiera sok trzustkowy?',
    options: [
      { id: 'a', text: '10-30 mmol/L' },
      { id: 'b', text: '48,7-157,7 mmol/L' },
      { id: 'c', text: '200-250 mmol/L' },
      { id: 'd', text: '5-10 mmol/L' },
      { id: 'e', text: '300-350 mmol/L' }
    ],
    correctOptionId: 'b',
    explanation: '🧪 Sok trzustkowy: Cl⁻ = 48,7-157,7 mmol/L (zmienia się odwrotnie do HCO₃⁻). Przy stymulacji: ↑HCO₃⁻, ↓Cl⁻. Na⁺ i K⁺ stałe. HCO₃⁻ nawet do 140 mmol/L!',
    topic: 'S-8: Układ pokarmowy.'
  },
  // PYTANIA 421+
  {
    id: 'physio-exam-421',
  text: 'Siła skurczu mięśnia nie zależy od:',
  options: [
    { id: 'a', text: 'Początkowego rozciągnięcia' },
    { id: 'b', text: 'Siły bodźca' },
    { id: 'c', text: 'Ilości komórek pobudzanych' },
    { id: 'd', text: 'Prężności tlenu w komórce' },
    { id: 'e', text: 'Częstotliwości bodźca' }
  ],
  correctOptionId: 'd',
  explanation: 'Siła skurczu mięśnia zależy od mechanicznych czynników (rozciągnięcie, liczba włókien, częstotliwość bodźców) oraz od siły bodźca ponadprogowego. Prężność tlenu wpływa na metabolizm energetyczny i wytrzymałość mięśnia, ale nie bezpośrednio na siłę pojedynczego skurczu.',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-422',
  text: 'Wskaż stwierdzenie błędne dotyczące przewodzenia informacji węchowej:',
  options: [
    { id: 'a', text: 'I neuron czuciowy stanowi komórka nerwowo-zmysłowa węchowa' },
    { id: 'b', text: 'Wypustki około dwudziestu komórek I-rzędu tworzą włókna nerwowe węchowe' },
    { id: 'c', text: 'Komórki mitralne opuszki węchowej to II neuron czuciowy drogi węchowej' },
    { id: 'd', text: 'Z opuszki węchowej aksony biegną do prążka węchowego przyśrodkowego, pośredniego i bocznego, gdzie znajdują się neurony III-rzędowe' },
    { id: 'e', text: 'III neuron czuciowy drogi węchowej znajduje się w ciele migdałowatym oraz haku zakrętu hipokampa' }
  ],
  correctOptionId: 'd',
  explanation: 'Droga węchowa jest wyjątkowa - aksony z opuszki węchowej (II neuron) idą bezpośrednio do kory węchowej pierwotnej (ciało migdałowate, hak hipokampa), bez przełączania we wzgórzu! Nie ma typowych neuronów III-rzędowych w prążku węchowym - to błędne stwierdzenie.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-423',
  text: 'Wskaż błędne stwierdzenie na temat akomodacji oka:',
  options: [
    { id: 'a', text: 'Polega na zwiększaniu krzywizny soczewki przy obserwacji przedmiotów blisko położonych' },
    { id: 'b', text: 'Przy patrzeniu w dal, akomodacja jest najmniejsza' },
    { id: 'c', text: 'Przy patrzeniu na przedmiot blisko położony mięsień rzęskowy jest rozluźniony, a więzadło soczewki napięte' },
    { id: 'd', text: 'Przy napiętym mięśniu soczewki zwiększa się siła refrakcyjna soczewki' },
    { id: 'e', text: 'Zdolność akomodacji maleje z wiekiem' }
  ],
  correctOptionId: 'c',
  explanation: 'ODWROTNIE! Przy patrzeniu z bliska mięsień rzęskowy KURCZY SIĘ (napina), więzadło soczewki się ROZLUŹNIA, a soczewka sama się wypukla (zwiększa krzywiznę). To jak selfie - mięsień napięty = soczewka grubsza = widzisz ostro z bliska.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-424',
  text: 'Wskaż stwierdzenie prawidłowo charakteryzujące odruch bębenkowy:',
  options: [
    { id: 'a', text: 'W czasie działania silnych dźwięków zabezpiecza narząd Cortiego przed uszkodzeniem' },
    { id: 'b', text: 'Jest podstawą percepcji wysokości dźwięku' },
    { id: 'c', text: 'Jest podstawą percepcji głośności dźwięku' },
    { id: 'd', text: 'Występuje w procesie lokalizowania źródła dźwięku' },
    { id: 'e', text: 'Prowadzi do pęknięcia błony bębenkowej przy odbiorze dźwięków o bardzo wysokiej częstotliwości' }
  ],
  correctOptionId: 'a',
  explanation: 'Odruch bębenkowy to ochronny mechanizm: przy głośnych dźwiękach mięśnie strzemiączkowy i napinacz błony bębenkowej kurczą się, sztywnieją kosteczki słuchowe i tłumią wibracje. To jak wbudowane zatyczki do uszu - chroni komórki rzęsate narządu Cortiego przed akustycznym uszkodzeniem!',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-425',
  text: 'Wskaż receptory dotyku:',
  options: [
    { id: 'a', text: 'Ciałka Paciniego' },
    { id: 'b', text: 'Ciałka Meissnera' },
    { id: 'c', text: 'Kolbka końcowa Krausego' },
    { id: 'd', text: 'Ciałka Ruffiniego' },
    { id: 'e', text: 'Wolne zakończenia nerwowe' }
  ],
  correctOptionId: 'b',
  explanation: 'Ciałka Meissnera to specjalistyczne mechanoreceptory dotyku w skórze bezwłosej (np. opuszki palców), reagujące na lekki dotyk i wibracje niskiej częstotliwości. Paciniego = głęboki ucisk/wibracje, Krausego = zimno, Ruffiniego = ciepło/rozciąganie, wolne zakończenia = ból.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-426',
  text: 'Wskaż błędne stwierdzenie dotyczące drogi czucia temperatury:',
  options: [
    { id: 'a', text: 'I neuron czuciowy dla impulsacji z tułowia i kończyn znajduje się w zwojach rdzeniowych' },
    { id: 'b', text: 'II neuron czuciowy znajduje się w rogach tylnych rdzenia kręgowego' },
    { id: 'c', text: 'Aksony II neuronu biegną w rdzeniu kręgowym drogą rdzeniowo-wzgórzową przyśrodkową' },
    { id: 'd', text: 'III neuron znajduje się we wzgórzu' },
    { id: 'e', text: 'IV neuron czuciowy znajduje się w zakręcie zaśrodkowym kory mózgu' }
  ],
  correctOptionId: 'c',
  explanation: 'Błąd! Aksony II neuronu (z rogów tylnych) tworzą drogę rdzeniowo-wzgórzową BOCZNĄ (tractus spinothalamicus lateralis), nie przyśrodkową. Droga boczna to temperatura + ból ostry, przyśrodkowa to dotyk prostych i ucisk.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-427',
  text: 'Wybierz stwierdzenie prawdziwe:',
  options: [
    { id: 'a', text: 'Synapsy typu pobudzającego i hamującego są w układzie nerwowym rozdzielone przestrzennie' },
    { id: 'b', text: 'Synapsy są szczególną formą przekazywania pobudzenia z neuronu na neuron' },
    { id: 'c', text: 'Synapsy zawsze umożliwiają generowanie impulsów we wzgórku aksonalnym neuronu' },
    { id: 'd', text: 'Potencjał błony komórkowej jest wypadkową działania synaps pobudzających i hamujących' },
    { id: 'e', text: 'Przekaźniki chemiczne, takie jak transmitery i modulatory są produkowane tylko w neuronach' }
  ],
  correctOptionId: 'd',
  explanation: 'Neurony integrują sygnały! Potencjał błony to suma algebraiczna wszystkich EPSP (pobudzających) i IPSP (hamujących) docierających do neuronu. Jak bilans konta: +EPSP (wpłaty) vs -IPSP (wypłaty) = decyzja czy wystrzelić potencjał czynnościowy.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-428',
  text: 'Nieprawdą jest, że modulatory synaptyczne to biologicznie aktywne peptydy, które:',
  options: [
    { id: 'a', text: 'Mogą działać jako hormony' },
    { id: 'b', text: 'Mogą działać torująco lub hamująco w zależności od miejsca, do którego zostały wydzielone' },
    { id: 'c', text: 'Mogą działać poza centralnym układem nerwowym' },
    { id: 'd', text: 'Oddziałują tylko na błonę presynaptyczną' },
    { id: 'e', text: 'Mogą zmieniać właściwości błon komórkowych, wpływając na działanie innych neurotransmiterów' }
  ],
  correctOptionId: 'd',
  explanation: 'Modulatory to VIP-y synaps - działają NA OBU STRONACH (pre- i postsynaptycznie) oraz modulują działanie klasycznych neurotransmiterów. Mogą być hormonami (substancja P, enkefaliny), działać obwodowo i zmieniać wrażliwość receptorów. Opcja D = FAŁSZ!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-429',
  text: 'Potencjał czynnościowy w neuronie jest generowany w:',
  options: [
    { id: 'a', text: 'Aksonie' },
    { id: 'b', text: 'Perykarionie' },
    { id: 'c', text: 'Wzgórku aksonalnym' },
    { id: 'd', text: 'Każdym miejscu aksonu; to zależy od pobudzenia' },
    { id: 'e', text: 'Dendrytach' }
  ],
  correctOptionId: 'c',
  explanation: 'Wzgórek aksonalny (axon hillock) = trigger zone neuronu! Ma najwyższą gęstość kanałów sodowych, więc najniższy próg pobudliwości. Wszystkie sygnały z dendrytów i soma sumują się tutaj i tu zapada "decyzja" czy wystrzelić PA.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-430',
  text: 'Pobudliwość to:',
  options: [
    { id: 'a', text: 'Zdolność adaptacji do warunków środowiska zewnętrznego' },
    { id: 'b', text: 'Zdolność do „komunikacji" między neuronami' },
    { id: 'c', text: 'To stan najniższej energii, jaka jest potrzebna komórce do prowadzenie procesów biochemicznych' },
    { id: 'd', text: 'Zdolność reagowania na bodziec' },
    { id: 'e', text: 'Zdolność generowania energii' }
  ],
  correctOptionId: 'd',
  explanation: 'Pobudliwość (excitability) = podstawowa cecha komórek żywych: zdolność do reagowania zmianą potencjału błonowego na działanie bodźca. To fundament fizjologii - bez tego nie ma sygnalizacji nerwowej ani skurczu mięśni!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-431',
  text: 'Synapsa elektryczna:',
  options: [
    { id: 'a', text: 'Posiada szczelinę synaptyczną' },
    { id: 'b', text: 'Cechuje ją opóźnienie synaptyczne' },
    { id: 'c', text: 'Zależy od syntezy neuroprzekaźników' },
    { id: 'd', text: 'Jako złącze przeważa w układzie nerwowym nad synapsą chemiczną' },
    { id: 'e', text: 'Pobudzenie w tej synapsie może być dwukierunkowe' }
  ],
  correctOptionId: 'e',
  explanation: 'Synapsy elektryczne (gap junctions/koneksony) = ekspresowa transmisja bez chemii! Jony przechodzą bezpośrednio między komórkami, więc: ZERO opóźnienia, możliwa transmisja dwukierunkowa, brak neuroprzekaźników. U ludzi rzadkie (mózg niemowląt, mięsień serca, siatklwka).',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-432',
  text: 'Jony Ca²⁺ w neuronie nie są odpowiedzialne za:',
  options: [
    { id: 'a', text: 'Wpływ na depolaryzację błony komórkowej' },
    { id: 'b', text: 'Modulację aktywności różnych enzymów' },
    { id: 'c', text: 'Uruchomienie wypływu jonów K⁺ z komórki' },
    { id: 'd', text: 'Proces hiperpolaryzacji następczej' },
    { id: 'e', text: 'Znaczące zwiększenie pobudliwości błony komórkowej' }
  ],
  correctOptionId: 'e',
  explanation: 'Wapń = uniwersalny second messenger, robi prawie wszystko (egzocytoza, aktywacja enzymów, otwieranie kanałów K⁺), ALE nie zwiększa pobudliwości! Wręcz przeciwnie - aktywuje kanały potasowe i może prowadzić do hiperpolaryzacji. Ca²⁺ ≠ pobudliwość↑.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-433',
  text: 'Potencjał spoczynkowy błony komórkowej komórki mięśnia szkieletowego:',
  options: [
    { id: 'a', text: 'Warunkowany jest głównie wartością potencjału równowagi dla jonów K⁺' },
    { id: 'b', text: 'Ma wartość dodatnią' },
    { id: 'c', text: 'Jest wynikiem obniżonej koncentracji poszczególnych jonów w płynie zewnątrzkomórkowym i wewnątrzkomórkowym' },
    { id: 'd', text: 'Zależy od temperatury' },
    { id: 'e', text: 'Warunkowany jest stężeniem jonów Na⁺ wewnątrz komórki' }
  ],
  correctOptionId: 'a',
  explanation: 'Potencjał spoczynkowy (~-90 mV w mięśniu szkieletowym) zależy głównie od K⁺, bo błona w spoczynku jest selektywnie przepuszczalna dla potasu. Potas ucieka na zewnątrz (wysoka koncentracja wewnątrz), ciągnie ujemny ładunek = wnętrze ujemne. Równanie Nernsta dla K⁺ ≈ -90 mV!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-434',
  text: 'Nieprawdą jest, że postsynaptyczny potencjał pobudzający:',
  options: [
    { id: 'a', text: 'Zależy od ilości synaps, w których jednocześnie został wydzielony neurotransmiter' },
    { id: 'b', text: 'Zależy od sumowania impulsów w czasie i przestrzeni' },
    { id: 'c', text: 'Generowany jest w synapsach pobudzających' },
    { id: 'd', text: 'Powstaje w wyniku repolaryzacji błony komórkowej' },
    { id: 'e', text: 'Jest wynikiem zmniejszenia ujemnego potencjału wewnątrzkomórkowego' }
  ],
  correctOptionId: 'd',
  explanation: 'EPSP powstaje przez DEPOLARYZACJĘ (napływ Na⁺/Ca²⁺), nie repolaryzację! Repolaryzacja to powrót do spoczynku po PA. EPSP = ładunek wewnątrz mniej ujemny (-70 → -50 mV) = komórka bliżej progu = łatwiej wystrzelić PA.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-435',
  text: 'Postsynaptyczny potencjał hamujący (IPSP):',
  options: [
    { id: 'a', text: 'Powodowany jest ucieczką jonów K⁺ z komórki oraz napływem jonów Cl⁻ do wnętrza komórki' },
    { id: 'b', text: 'Powoduje obniżenie ujemnego potencjału elektrycznego komórki' },
    { id: 'c', text: 'Zmniejsza wartość polaryzacji błony komórkowej' },
    { id: 'd', text: 'Jest generowany neurotransmiterami, które powodują pobudzenie błony komórkowej' },
    { id: 'e', text: 'Jest mechanizmem wyrównawczym i występuje w neuronach o zwiększonej pobudliwości' }
  ],
  correctOptionId: 'a',
  explanation: 'IPSP = hamowanie przez HIPERPOLARYZACJĘ! K⁺ ucieka na zewnątrz (jeszcze bardziej ujemnie wewnątrz), a Cl⁻ wpływa do środka (też robi ujemniej). Wynik: -70 mV → -80 mV = komórka dalej od progu = trudniej wystrzelić PA. GABA i glicyna rządzą!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-436',
  text: 'Tlenek azotu (II) – NO, jako przekaźnik wsteczny, uwolniony z błony postsynaptycznej:',
  options: [
    { id: 'a', text: 'Ułatwia uwalnianie innego neurotransmitera do przestrzeni synaptycznej' },
    { id: 'b', text: 'Jest częścią receptora metabotropowego' },
    { id: 'c', text: 'Warunkuje aktywację enzymów wewnątrzkomórkowych zależnych od trifosfoinozytolu (IP₃)' },
    { id: 'd', text: 'Powoduje otwarcie jednego typu kanałów dla Na⁺' },
    { id: 'e', text: 'Ma wpływ cytotoksyczny na neurony' }
  ],
  correctOptionId: 'a',
  explanation: 'NO = gaz-komunikator! Powstaje postsynaptycznie, WRACA do neuronu presynaptycznego (retrograde messenger) i nasila uwalnianie neurotransmitera = pozytywne sprzężenie zwrotne. Ważny w LTP (long-term potentiation) = uczenie się i pamięć. W dużych dawkach toksyczny, ale fizjologicznie = facilitator!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-437',
  text: 'We włóknach bez osłonki mielinowej fala depolaryzacji przesuwa się:',
  options: [
    { id: 'a', text: 'Nieregularnie' },
    { id: 'b', text: 'W sposób ciągły' },
    { id: 'c', text: 'Skokowo' },
    { id: 'd', text: 'Od końca aksonu do ciała komórki' },
    { id: 'e', text: 'W formie fali o umiarkowanej amplitudzie' }
  ],
  correctOptionId: 'b',
  explanation: 'Włókna bezmielinowe = przewodzenie CIĄGŁE (continuous conduction). Fala depolaryzacji musi "rozpalić" każdy kolejny fragment błony. Wolne (~0,5-2 m/s), ale energooszczędne. Włókna C (ból przewlekły) to typowy przykład.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-438',
  text: 'Potencjał spoczynkowy nie jest:',
  options: [
    { id: 'a', text: 'Wynikiem działania pompy sodowo-potasowej, pracującej zgodnie z gradientem stężeń' },
    { id: 'b', text: 'Warunkowany dynamiczną nierównowagą stężenia jonów w poprzek błony' },
    { id: 'c', text: 'Związany z dużym stężeniem jonów K⁺ wewnątrz oraz niskim stężeniem jonów Na⁺ wewnątrz komórki' },
    { id: 'd', text: 'Zbliżony do wartości w przedziale -60 do -80 mV' },
    { id: 'e', text: 'Związany z ujemną wartością potencjału wewnątrz komórki nerwowej' }
  ],
  correctOptionId: 'a',
  explanation: 'Pompa Na⁺/K⁺-ATPaza pracuje WBREW gradientowi (transport aktywny: 3 Na⁺ OUT, 2 K⁺ IN), zużywa ATP! Gdyby działała zgodnie z gradientem, to byłby transport bierny i nie trzeba energii. Pompa utrzymuje gradienty jonowe = fundament potencjału spoczynkowego.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-439',
  text: 'Bodziec to:',
  options: [
    { id: 'a', text: 'Zmiana środowiska zewnętrznego' },
    { id: 'b', text: 'Czynnik zmieniający homeostazę organizmu' },
    { id: 'c', text: 'Porcja energii odbierana przez wyspecjalizowane komórki receptorowe' },
    { id: 'd', text: 'Każda zmiana wywołująca adaptację organizmu do nowych warunków' },
    { id: 'e', text: 'Zmiana właściwości błony komórkowej lub metabolizmu komórkowego' }
  ],
  correctOptionId: 'c',
  explanation: 'Bodziec = ENERGIA detekowana przez receptory! Mechaniczna (dotyk), chemiczna (smak), elektromagnetyczna (światło), termiczna (temperatura). Kluczowe: musi być wystarczająco silny (nadprogowy) i odebrany przez specjalistyczne receptory. Energia → transdukcja → sygnał nerwowy.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-440',
  text: 'Okolica czuciowa kory mózgowej wykazuje dwojaki charakter organizacji pod względem:',
  options: [
    { id: 'a', text: 'Modalności (rodzaju) czucia oraz rodzaju receptorów, z których dobiera informację' },
    { id: 'b', text: 'Topograficznym – gdzie reprezentacje poszczególnych części ciała są rozmieszczone w układzie boczno-przyśrodkowym oraz modalności (rodzaju) czucia' },
    { id: 'c', text: 'Rodzaju receptorów, z których dobiera informację' },
    { id: 'd', text: 'Cytoarchitektoniki według klasyfikacji Brodmanna' },
    { id: 'e', text: 'Modalności (rodzaju) ruchu oraz rodzaju receptorów, z których dobiera informację' }
  ],
  correctOptionId: 'b',
  explanation: 'Kora czuciowa = podwójna organizacja! TOPOGRAFIA (homunculus - mapa ciała, nogi przyśrodkowo, twarz bocznie) + MODALNOŚĆ (dotyk, temperatura, ból w różnych warstwach). Jak Excel: kolumny = części ciała, wiersze = rodzaje czucia.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-441',
  text: 'Cechą najbardziej odróżniającą nocyceptory od innych receptorów jest:',
  options: [
    { id: 'a', text: 'Niski próg pobudliwości' },
    { id: 'b', text: 'Wysoki próg pobudliwości' },
    { id: 'c', text: 'Obniżony próg pobudliwości' },
    { id: 'd', text: 'Nadpobudliwość na bodźce' },
    { id: 'e', text: 'Brak wrażliwości na bodźce' }
  ],
  correctOptionId: 'b',
  explanation: 'Nocyceptory (receptory bólu) = WYSOKI PRÓG! Reagują tylko na bodźce NISZCZĄCE tkanki (mechaniczne, termiczne >45°C, chemiczne). To alarm awaryjny, nie może się włączać przy każdym delikatnym dotyku. Wolne zakończenia nerwowe Aδ i C.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-442',
  text: 'Zadaniem pętli jądra ogoniastego jest:',
  options: [
    { id: 'a', text: 'Odbieranie zwrotnej informacji o stanie narządu ruchu' },
    { id: 'b', text: 'Regulacja napięcia mięśniowego, kodowanie wzorców ruchów złożonych' },
    { id: 'c', text: 'Porównanie realizacji ruchu z zamiarem' },
    { id: 'd', text: 'Sterowanie złożonymi formami zachowania' },
    { id: 'e', text: 'Żadne z wymienionych zadań' }
  ],
  correctOptionId: 'd',
  explanation: 'Jądro ogoniaste (nucleus caudatus) = część jąder podstawy, kontroluje złożone ZACHOWANIA i ruchy POZNAWCZE (decision-making, planowanie sekwencji ruchowych). Pętla: kora → jądro ogoniaste → gałka blada/istota czarna → wzgórze → kora. Patologia = Huntington, OCD.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-443',
  text: 'Do transmiterów chemicznych hamujących zaliczamy:',
  options: [
    { id: 'a', text: 'Dopaminę, adenozynę, noradrenalinę' },
    { id: 'b', text: 'Acetylocholinę' },
    { id: 'c', text: 'Glutaminian' },
    { id: 'd', text: 'Kwas γ-aminomasłowy' },
    { id: 'e', text: 'Asparaginian' }
  ],
  correctOptionId: 'd',
  explanation: 'GABA (kwas γ-aminomasłowy) = główny transmiter HAMUJĄCY w OUN! Otwiera kanały Cl⁻ (GABA-A) lub K⁺ (GABA-B) → hiperpolaryzacja. Glicyna też hamuje (rdzeń). Glutaminian i asparaginian = pobudzające, ACh = zależy od receptora.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-444',
  text: 'Stopień depolaryzacji błony postsynaptycznej zależy od:',
  options: [
    { id: 'a', text: 'Wielkości przestrzeni synaptycznej' },
    { id: 'b', text: 'Liczby cząstek neurotransmitera wydzielonych w synapsach' },
    { id: 'c', text: 'Wrażliwości błony presynaptycznej na neurotransmiter' },
    { id: 'd', text: 'Ilości synaps pobudzonych w różnym czasie' },
    { id: 'e', text: 'Pojedynczych pobudzeń przewodzonych przez komórki nerwowe' }
  ],
  correctOptionId: 'b',
  explanation: 'Więcej neurotransmitera = więcej otwartych kanałów = większa depolaryzacja! Zależność dawka-odpowiedź. Im więcej pęcherzyków zleje się z błoną presynaptyczną (egzocytoza Ca²⁺-zależna), tym silniejszy EPSP. Sumowanie kwantowe.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-445',
  text: 'Hiperpolaryzacyjny potencjał następczy:',
  options: [
    { id: 'a', text: 'Występuje tylko w przypadku sumowania czasowego' },
    { id: 'b', text: 'Jest bezpośrednim następstwem depolaryzacji' },
    { id: 'c', text: 'Jest tożsamy z wartością refrakcji względnej' },
    { id: 'd', text: 'Zależy od aktywności pompy sodowo-potasowej' },
    { id: 'e', text: 'Jest to wartość potencjału, która jest niższa od potencjału spoczynkowego' }
  ],
  correctOptionId: 'e',
  explanation: 'Po potencjale czynnościowym błona staje się BARDZIEJ ujemna niż w spoczynku (np. -90 mV zamiast -70 mV) = hiperpolaryzacja następcza (afterhyperpolarization, AHP). Powód: wolne zamykanie kanałów K⁺. To okno refrakcji względnej - trudniej wystrzelić kolejny PA.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-446',
  text: 'Do funkcji krwi zaliczamy:',
  options: [
    { id: 'a', text: 'Transport wchłoniętych z tkanek produktów przemiany materii do nerek' },
    { id: 'b', text: 'Magazynowanie hormonów gruczołu tarczowego' },
    { id: 'c', text: 'Tworzenie zapory przed inwazją drobnoustrojów' },
    { id: 'd', text: 'Eliminację białkowych substancji obcych' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
  ],
  correctOptionId: 'e',
  explanation: 'Krew = multitool organizmu! Transport (O₂, CO₂, odżywki, odpady), obrona (leukocyty, przeciwciała), homeostaza (pH, temperatura, ciśnienie osmotyczne), komunikacja (hormony). Magazynowanie T3/T4 związanych z białkami też się liczy. Wszystko prawda!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-447',
  text: 'W erytropoezie kolejnym etapem powstawania erytrocytów po erytroblastach ortochromatycznych są:',
  options: [
    { id: 'a', text: 'Proerytroblasty' },
    { id: 'b', text: 'Erytroblasty zasadochłonne' },
    { id: 'c', text: 'Retikulocyty' },
    { id: 'd', text: 'Erytrocyty' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'c',
  explanation: 'Erytroblast ortochromatyczny wyrzuca jądro → RETIKULOCYT (jeszcze ma rybosomy/resztki RNA, widoczne po barwieniu) → dojrzały ERYTROCYT (bez organelli). Retikulocyty stanowią ~1% krążących RBC, wskaźnik aktywności szpiku!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-448',
  text: 'Średnia objętość erytrocytu (MCV) [fL] wynosi:',
  options: [
    { id: 'a', text: '88' },
    { id: 'b', text: '22' },
    { id: 'c', text: '100' },
    { id: 'd', text: '57' },
    { id: 'e', text: '12' }
  ],
  correctOptionId: 'a',
  explanation: 'MCV (Mean Corpuscular Volume) = norma 80-100 fL (femtolitrów). 88 fL = środek przedziału, typowa wartość referencypna. <80 = mikrocytoza (niedobór Fe), >100 = makrocytoza (niedobór B12/folianów, alkoholizm). Podstawowy parametr morfologii!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-449',
  text: 'Wskaż stwierdzenie prawdziwe dotyczące dysocjacji hemoglobiny:',
  options: [
    { id: 'a', text: 'Wraz ze zwiększeniem prężności tlenu we krwi zmniejsza się wysycenie hemoglobiny tlenem' },
    { id: 'b', text: 'Wraz ze spadkiem temperatury krwi, przy zachowanej tej samej prężności tlenu, zwiększa się wiązanie hemoglobiny z tlenem' },
    { id: 'c', text: 'Zwiększenie prężności CO₂ we krwi zwiększa stopień wysycenia hemoglobiny tlenem' },
    { id: 'd', text: 'Zmniejszenie pH zwiększa stopień wysycenia hemoglobiny tlenem' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
  ],
  correctOptionId: 'b',
  explanation: 'Zimno = Hb trzyma O₂ mocniej (krzywa przesunięta w lewo)! Ciepło, CO₂↑, pH↓, 2,3-BPG↑ = efekt Bohra = Hb oddaje O₂ łatwiej (krzywa w prawo). W tkankach: gorąco + kwaśno + dużo CO₂ = O₂ OFF. W płucach: chłodno + zasadowo = O₂ ON.',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-450',
  text: 'Albuminy wywierają na ściany naczyń krwionośnych ciśnienie onkotyczne, które wynosi:',
  options: [
    { id: 'a', text: '1,1 hPa' },
    { id: 'b', text: '2,2 hPa' },
    { id: 'c', text: '3,3 hPa' },
    { id: 'd', text: '4,4 hPa' },
    { id: 'e', text: '5,5 hPa' }
  ],
  correctOptionId: 'c',
  explanation: 'Ciśnienie onkotyczne (koloidoosmotyczne) albumin ≈ 3,3 hPa (~25 mmHg). To siła, która WCIĄGA wodę z tkanek do naczyń. Spadek albumin (marskość, nefroza, głód) = obrzęki! Albuminy = 60% białek osocza, główny gracz w balansie Starlinga.',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-451',
  text: 'Czynnik X w procesie krzepnięcia to:',
  options: [
    { id: 'a', text: 'Akceleryna' },
    { id: 'b', text: 'Prokonwertyna' },
    { id: 'c', text: 'Czynnik kontaktu Hagemana' },
    { id: 'd', text: 'Czynnik Rosenthala' },
    { id: 'e', text: 'Czynnik Stuarta' }
  ],
  correctOptionId: 'e',
  explanation: 'Czynnik X (Stuart-Prower) = kluczowy punkt w kaskadzie krzepnięcia! Tutaj łączą się droga wewnątrzpochodna i zewnątrzpochodna. Xa + Va + Ca²⁺ + fosfolipidy = protrombinaza → trombina → fibryna. Zależny od witaminy K.',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-452',
  text: 'Niedobór witaminy K hamuje syntezę:',
  options: [
    { id: 'a', text: 'Czynnika II' },
    { id: 'b', text: 'Czynnika VII' },
    { id: 'c', text: 'Czynnika IX' },
    { id: 'd', text: 'Białka C i S' },
    { id: 'e', text: 'Wszystkich wymienionych' }
  ],
  correctOptionId: 'e',
  explanation: 'Witamina K = cofaktor karboksylacji czynników: II (protrombina), VII, IX, X + białka C i S (antykoagulacyjne). "1972" to mnemotechnika dla 2,7,9,10. Warfaryna blokuje wit. K = stosowana jako antykoagulant. Niedobór = krwawienia!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-453',
  text: 'Receptory opioidowe, selektywne dla opioidów i morfiny, warunkujące fizjologiczne zjawisko analgezji (spowodowanej stresem, pobudzeniem emocjonalnym, akupunkturą) zlokalizowane są w:',
  options: [
    { id: 'a', text: 'Jądrach podstawnych kresomózgowia' },
    { id: 'b', text: 'Rdzeniu przedłużonym i wyspie' },
    { id: 'c', text: 'Istocie szarej okołowodociągowej, jądrze wielkim szwu, rdzeniu kręgowym' },
    { id: 'd', text: 'Konarach mózgu' },
    { id: 'e', text: 'Komorach mózgu' }
  ],
  correctOptionId: 'c',
  explanation: 'System analgezji zstępującej! PAG (istota szara okołowodociągowa) + nucleus raphe magnus + rogat tylne rdzenia = trójca kontroli bólu. Endogenne opioidy (endorfiny, enkefaliny) + receptory μ, δ, κ = naturalna morfina. Akupunktura też to aktywuje!',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-454',
  text: 'Droga korowo-mostowo-móżdżkowa informuje móżdżek o:',
  options: [
    { id: 'a', text: 'Niezamierzonych ruchach dowolnych' },
    { id: 'b', text: 'Niezamierzonych ruchach mimowolnych' },
    { id: 'c', text: 'Zamierzonych ruchach dowolnych' },
    { id: 'd', text: 'Zamierzonych ruchach mimowolnych' },
    { id: 'e', text: 'Wszystkich rodzajach ruchów' }
  ],
  correctOptionId: 'c',
  explanation: 'Droga korowo-mostowo-móżdżkowa = feedforward! Kora motoryczna mówi móżdżkowi "planuję TAK zrobić", móżdżek porównuje z propriocepcją i koryguje "w locie". To plan ZAMIERZONYCH ruchów DOWOLNYCH (np. sięganie po kubek). Móżdżek = Google Maps ruchu!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-455',
  text: 'Transmitery pobudzające to związki chemiczne, które:',
  options: [
    { id: 'a', text: 'Łączą się z błoną presynaptyczną' },
    { id: 'b', text: 'Wywołują dokomórkowy prąd jonów Na⁺' },
    { id: 'c', text: 'Inaktywują jony K⁺, powodując wychodzenie tych jonów z komórek nerwowych w czasie repolaryzacji' },
    { id: 'd', text: 'Repolaryzują błonę postsynaptyczną' },
    { id: 'e', text: 'Są wydzielane do szczeliny synaptycznej po wcześniejszym wypływie jonów Ca²⁺ z komórki' }
  ],
  correctOptionId: 'b',
  explanation: 'Transmitery pobudzające (glutaminian, ACh na receptorach nikotynowych) otwierają kanały jonowe → napływ Na⁺ DO komórki → depolaryzacja → EPSP. To jak otwieranie drzwi dla pozytywnych ładunków = wnętrze mniej ujemne = łatwiej wystrzelić PA!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-456',
  text: 'Które stwierdzenie dotyczące hamowania postsynaptycznego jest błędne?',
  options: [
    { id: 'a', text: 'Kwas gamma-aminomasłowy działając za pośrednictwem receptorów GABA-B przyczynia się do zmniejszenia stężenia wapnia w cytoplazmie zakończeń aksonu' },
    { id: 'b', text: 'Kwas gamma-aminomasłowy za pośrednictwem receptorów GABA-A powoduje napływ jonów Cl⁻ do komórki' },
    { id: 'c', text: 'Kwas gamma-aminomasłowy za pośrednictwem receptorów GABA-B powoduje wyciek jonów K⁺ z komórki' },
    { id: 'd', text: 'Dochodzi do hiperpolaryzacji błony komórkowej, co utrudnia powstanie potencjału czynnościowego' },
    { id: 'e', text: 'Dochodzi do hipopolaryzacji błony komórkowej, co ułatwia powstanie potencjału czynnościowego' }
  ],
  correctOptionId: 'e',
  explanation: 'GABA = hamowanie przez HIPERpolaryzację, NIE hipopolaryzację! GABA-A = Cl⁻ IN, GABA-B = K⁺ OUT + ↓Ca²⁺ presynaptycznie. Oba mechanizmy prowadzą do IPSP (błona bardziej ujemna) = trudniej wywołać PA. Opcja E jest sprzeczna z faktami!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-457',
  text: 'Wskaż prawidłową charakterystykę reniny:',
  options: [
    { id: 'a', text: 'Renina wydzielana jest do krwi przez aparat przykłębuszkowy w odpowiedzi na zmniejszoną prężność tlenu we krwi dopływającej do nerki. Trawiąc wiązanie peptydowe angiotensynogenu odłącza angiotensynę I' },
    { id: 'b', text: 'Renina wydzielana jest do krwi przez aparat przykłębuszkowy w odpowiedzi na zwiększoną prężność tlenu we krwi dopływającej do nerki. Trawiąc wiązanie peptydowe angiotensynogenu aktywuje angiotensynę I' },
    { id: 'c', text: 'Renina wydzielana jest do krwi przez aparat przykłębuszkowy w odpowiedzi na zmniejszoną prężność tlenu we krwi dopływającej do nerki. Trawiąc wiązanie peptydowe angiotensyny I powstaje angiotensyna II' },
    { id: 'd', text: 'Renina wydzielana jest do krwi przez aparat przykłębuszkowy w odpowiedzi na zmniejszoną prężność tlenu we krwi dopływającej do nerki. Trawiąc wiązanie peptydowe angiotensynogenu aktywuje angiotensynę II' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'Renina = enzym z komórek przykłębuszkowych, wydzielany gdy: ↓ciśnienie, ↓Na⁺, ↓perfuzja nerkowa. Tnie angiotensynogen → angiotensyna I. Potem ACE (w płucach) robi: Ang I → Ang II (aktywna forma). Kaskada RAA: renina → Ang I → (ACE) → Ang II → aldosteron.',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-458',
  text: 'Wskaż stwierdzenie prawidłowo opisujące zjawisko torowania:',
  options: [
    { id: 'a', text: 'Podprogowe pobudzenie jednego neuronu przez drugi powodujące wzrost jego wrażliwości na pobudzanie ze strony innych neuronów' },
    { id: 'b', text: 'Oddziaływanie jednego ośrodka na wiele ośrodków' },
    { id: 'c', text: 'Scalanie (integracja) wpływów z wielu neuronów „nadawczych" i przekazywanie ich następnym neuronom „odbiorczym"' },
    { id: 'd', text: 'Wzajemne pobudzanie się różnych neuronów aż do samowyczerpania się tego procesu, który może zostać wznowiony przez następny bodziec' },
    { id: 'e', text: 'Oddziaływanie wielu ośrodków na jeden ośrodek' }
  ],
  correctOptionId: 'a',
  explanation: 'Torowanie (facilitation) = "przygotowanie gruntu"! Neuron A daje podprogowy EPSP do neuronu B → B jest teraz bliżej progu. Gdy przyjdzie sygnał z neuronu C, B łatwiej wystrzeli. To jak priming w psychologii - pierwszy bodziec ułatwia reakcję na drugi.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-459',
  text: 'Rozkurcz mięśni gładkich:',
  options: [
    { id: 'a', text: 'Zachodzi pod wpływem noradrenaliny, gdy dochodzi do pobudzenia receptorów alfa ze wzrostem syntezy cGMP i hamowaniem syntezy cAMP' },
    { id: 'b', text: 'Zachodzi pod wpływem noradrenaliny, gdy dochodzi do pobudzenia receptorów beta ze wzrostem syntezy cAMP i hamowaniem syntezy cGMP' },
    { id: 'c', text: 'Zachodzi pod wpływem noradrenaliny, gdy dochodzi do pobudzenia receptorów alfa ze wzrostem syntezy cAMP i hamowaniem syntezy cGMP' },
    { id: 'd', text: 'Zachodzi pod wpływem noradrenaliny, gdy dochodzi do pobudzenia receptorów beta ze wzrostem syntezy cGMP i hamowaniem syntezy cAMP' },
    { id: 'e', text: 'Nie zachodzi nigdy pod wpływem acetylocholiny' }
  ],
  correctOptionId: 'b',
  explanation: 'Receptory β-adrenergiczne → ↑cAMP → rozkurcz mięśni gładkich (oskrzela, naczynia). Mechanizm: cAMP aktywuje PKA → fosforylacja MLCK → mniej skurczu. Receptory α → ↑Ca²⁺ → skurcz. Salbutamol (β2-agonista) = lek na astmę, bo rozluźnia oskrzela!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-460',
  text: 'Ciśnienie w naczyniach kłębuszka nerkowego jest:',
  options: [
    { id: 'a', text: 'Wyższe w porównaniu z ciśnieniem w naczyniach włosowatych w innych narządach' },
    { id: 'b', text: 'Niższe w porównaniu z ciśnieniem w naczyniach włosowatych w innych narządach' },
    { id: 'c', text: 'Niższe w porównaniu z ciśnieniem w tętnicy nerkowej' },
    { id: 'd', text: 'Odpowiedzi A i C są prawidłowe' },
    { id: 'e', text: 'Odpowiedzi B i C są prawidłowe' }
  ],
  correctOptionId: 'd',
  explanation: 'Kłębuszek = HIPERciśnieniowy kapilary! ~60 mmHg (vs ~25 mmHg w innych narządach) = siła do przesączania. Ale nadal niższe niż w tętnicy nerkowej (~100 mmHg). Układ: tętniczka doprowadzająca → WYSOKIE ciśnienie kłębuszkowe → tętniczka odprowadzająca (wąska!) utrzymuje ciśnienie.',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-461',
  text: 'Próg nerkowy dla glukozy to:',
  options: [
    { id: 'a', text: 'Progowe stężenie glukozy w kanaliku nerkowym, przy którym glukoza jest resorbowana biernie' },
    { id: 'b', text: 'Progowe stężenie glukozy w moczu ostatecznym, wykrywalne metodami laboratoryjnymi' },
    { id: 'c', text: 'Progowe stężenie glukozy w osoczu, przy którym pojawia się ona w moczu' },
    { id: 'd', text: 'Progowe stężenie glukozy w przesączu kłębuszkowym, przy którym glukoza jest resorbowana w kanalikach na zasadzie transportu aktywnego' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'c',
  explanation: 'Próg nerkowy dla glukozy ≈ 180 mg/dL (10 mmol/L) w OSOCZU. Powyżej tego poziomu transportery SGLT2 w kanalikach są saturowane → glukoza nie jest w pełni reabsorbowana → glukozuria (cukier w moczu). Dlatego cukrzycy mają słodki mocz przy hiperglikemii!',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-462',
  text: 'Mechanizm wzmacniaczy przeciwprądowych w procesie zagęszczania moczu związany jest z:',
  options: [
    { id: 'a', text: 'Nagromadzeniem jonów sodu w przestrzeni okołokanalikowej przy szczytach piramid nerkowych' },
    { id: 'b', text: 'Nagromadzeniem jonów potasu w przestrzeni okołokanalikowej przy szczytach piramid nerkowych' },
    { id: 'c', text: 'Dużym ciśnieniem krwi w naczyniach okołokanalikowych' },
    { id: 'd', text: 'Wymianą cząsteczek białkowych pomiędzy kanalikiem bliższym i kanalikiem dalszym' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'Pętla Henlego = generator hiperosmolarności! Ramię grube wstępujące pompuje Na⁺ na zewnątrz → nagromadzenie NaCl w rdzeniu nerki (do 1200 mOsm/L przy szczytach piramid). Zbiorniki z mocznika pomagają. Mechanizm przeciwprądowy: gradient osmotyczny → koncentracja moczu przez ADH.',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-463',
  text: 'W czasie fizjologicznego cyklu miesięcznego następują wahania temperatury organizmu kobiety. Najwyższa temperatura występuje w:',
  options: [
    { id: 'a', text: 'Drugiej części fazy folikularnej' },
    { id: 'b', text: 'Dniu owulacji' },
    { id: 'c', text: 'Czasie krwawienia miesiączkowego' },
    { id: 'd', text: 'Fazie lutealnej' },
    { id: 'e', text: 'Początkowym okresie fazy folikularnej' }
  ],
  correctOptionId: 'd',
  explanation: 'Progesteron z ciałka żółtego (faza lutealna) podnosi temperaturę ciała o ~0,5°C przez działanie na podwzgórze. Po owulacji temperatura WZRASTA i utrzymuje się wysoko przez 14 dni. Metoda objawowo-termiczna antykoncepcji bazuje na tym zjawisku!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-464',
  text: 'Największa objętość lewej komory występuje:',
  options: [
    { id: 'a', text: 'Na koniec fazy skurczu izowolumetrycznego' },
    { id: 'b', text: 'Na koniec fazy skurczu izotonicznego' },
    { id: 'c', text: 'Na początku rozkurczu izotonicznego' },
    { id: 'd', text: 'Na początku rozkurczu izowolumetrycznego' },
    { id: 'e', text: 'Na koniec rozkurczu izowolumetrycznego' }
  ],
  correctOptionId: 'e',
  explanation: 'Końcowo-rozkurczowa objętość (EDV) ≈ 120-140 mL = maksymalne wypełnienie komory PRZED skurczem, na końcu rozkurczu izowolumetrycznego. Potem: skurcz izowolumetryczny (↑ciśnienie, objętość stała) → wyrzut (↓objętość) → rozkurcz izowolumetryczny → napełnianie.',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-465',
  text: "Efektem odruchu Bainbridge'a jest:",
  options: [
    { id: 'a', text: 'Rozszerzenie naczyń krwionośnych' },
    { id: 'b', text: 'Wzrost częstości rytmu serca i oporu naczyniowego' },
    { id: 'c', text: 'Wzrost częstości rytmu serca' },
    { id: 'd', text: 'Wzrost oporu naczyniowego' },
    { id: 'e', text: 'Zmniejszenie częstości rytmu serca i oporu naczyniowego' }
  ],
  correctOptionId: 'c',
  explanation: "Odruch Bainbridge'a: rozciągnięcie prawego przedsionka (↑powrót żylny) → receptory stretch → ↑HR (tachykardia refleksyjna). Mechanizm: zapobiega zastojowi krwi w żyłach - jeśli więcej krwi wraca, serce bije szybciej, żeby ją wypompować. Przeciwny do odruchu z baroreceptorów!",
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-466',
  text: 'Kodowaniem informacji w receptorach jest zależność, w której:',
  options: [
    { id: 'a', text: 'Zmniejszenie intensywności bodźca prowadzi do zwiększenia częstotliwości impulsów nerwowych' },
    { id: 'b', text: 'Częstotliwość impulsów nie wiąże się z intensywnością bodźca' },
    { id: 'c', text: 'Różne parametry działającego bodźca nie są zakodowane w czasie trwania interwałów (przerw) pomiędzy impulsami nerwowymi w serii' },
    { id: 'd', text: 'Zwiększenie intensywności bodźca prowadzi do zwiększenia częstotliwości impulsów nerwowych' },
    { id: 'e', text: 'Zwiększenie intensywności bodźca prowadzi do zmniejszenia częstotliwości impulsów nerwowych' }
  ],
  correctOptionId: 'd',
  explanation: 'Kodowanie częstotliwościowe (rate coding): silniejszy bodziec = więcej potencjałów czynnościowych na sekundę! Np. mocniejszy dotyk = wyższa częstość wyładowao w włóknach czuciowych. To podstawowy mechanizm kodowania intensywności bodźca w układzie nerwowym.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-467',
  text: 'Struktura ta oddziałuje w kierunku wstępującym na korę mózgu oraz w kierunku zstępującym na rdzeń kręgowy. Działanie zstępujące odgrywa rolę w regulacji napięcia mięśniowego, a wstępujące służy utrzymaniu aktywności ośrodków mózgowych. Strukturą tą jest/są:',
  options: [
    { id: 'a', text: 'Jądra szwu' },
    { id: 'b', text: 'Twór siatkowaty' },
    { id: 'c', text: 'Wstęga trójdzielna' },
    { id: 'd', text: 'Wstęga przyśrodkowa' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawdziwe' }
  ],
  correctOptionId: 'b',
  explanation: 'Twór siatkowaty (formatio reticularis) = sieć neuronów w pniu mózgu. Działanie WSTĘPUJĄCE = ARAS (ascending reticular activating system) - budzenie kory, czuwanie. Działanie ZSTĘPUJĄCE = regulacja napięcia mięśniowego (γ-motoneurony). Uszkodzenie = śpiączka!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-468',
  text: 'Receptorami szybko adaptującymi się lub fazowymi są:',
  options: [
    { id: 'a', text: 'Receptory reagujące na ucisk czy dotyk' },
    { id: 'b', text: 'Zakończenia pierścieniowo-spiralne' },
    { id: 'c', text: 'Baroreceptory łuku aorty lub tętnicy szyjnej' },
    { id: 'd', text: 'Chemoreceptory i zakończenia pierścieniowo-spiralne' },
    { id: 'e', text: 'Wszystkie wymienione' }
  ],
  correctOptionId: 'a',
  explanation: 'Receptory fazowe (szybka adaptacja) = reagują na ZMIANĘ bodźca, potem milkną mimo utrzymującego się bodźca. Przykład: ciałka Paciniego (wibracje), receptory dotyku. Receptory toniczne (wolna adaptacja) = ciągły sygnał: baroreceptory, zakończenia wrzecionowe, nocyceptory.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-469',
  text: 'Które z komórek glejowych uczestniczą w produkcji płynu mózgowo-rdzeniowego?',
  options: [
    { id: 'a', text: 'Astrocyty' },
    { id: 'b', text: 'Oligodendrocyty' },
    { id: 'c', text: 'Komórki ependymy' },
    { id: 'd', text: 'Mikrocyty' },
    { id: 'e', text: 'Makrocyty' }
  ],
  correctOptionId: 'c',
  explanation: 'Ependymocyty (komórki wyściełające komory mózgu) + naczynia krwionośne = splot naczyniówkowy (plexus choroideus) produkujący PMR (~500 mL/dobę). Astrocyty tworzą BBB, oligodendrocyty robią mielinę w OUN, mikroglej = makrofagi mózgu.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-470',
  text: 'Na czynność komórek mięśniowych gładkich nie ma wpływu:',
  options: [
    { id: 'a', text: 'Układ przywspółczulny' },
    { id: 'b', text: 'Układ pozapiramidowy' },
    { id: 'c', text: 'Adrenalina' },
    { id: 'd', text: 'Noradrenalina' },
    { id: 'e', text: 'Rozciąganie mięśnia' }
  ],
  correctOptionId: 'b',
  explanation: 'Układ pozapiramidowy (jądra podstawy) kontroluje ruch SZKIELETOWY (mimika, postawa, ruchy automatyczne), nie GŁADKI! Mięśnie gładkie regulowane przez: układ autonomiczny (współczulny, przywspółczulny), hormony (adrenalina, NO), lokalnie (rozciąganie → skurcz myogenny).',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

// PYTANIA 51-100

{
  id: 'physio-exam-471',
  text: 'Pobudliwość receptorów wrażliwych na rozciąganie w mięśniach szkieletowych jest regulowana przez:',
  options: [
    { id: 'a', text: 'Neurony alfa unerwiające komórki mięśniowe intrafuzalne' },
    { id: 'b', text: 'Neurony gamma unerwiające komórki mięśniowe ekstrafuzalne' },
    { id: 'c', text: 'Neurony alfa unerwiające komórki mięśniowe ekstrafuzalne' },
    { id: 'd', text: 'Neurony gamma unerwiające komórki intrafuzalne' },
    { id: 'e', text: 'Zarówno przez neurony alfa jak i gamma' }
  ],
  correctOptionId: 'd',
  explanation: 'Neurony γ (gamma) unerwiają włókna INTRAFUZALNE (wewnątrz wrzeciona mięśniowego) i regulują ich napięcie = czułość receptorów stretch. Neurony α (alfa) unerwiają włókna EKSTRAFUZALNE (normalne włókna robocze mięśnia). System γ = "tuning" wrażliwości wrzecion podczas ruchu!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-472',
  text: 'Błędne stwierdzenie opisujące proces przekaźnictwa nerwowo-mięśniowego w mięśniach szkieletowych to:',
  options: [
    { id: 'a', text: 'Pobudzenie włókna nerwowego somatycznego' },
    { id: 'b', text: 'Wydzielenie noradrenaliny do szczeliny synaptycznej' },
    { id: 'c', text: 'Połączenie się mediatora z receptorem w błonie postsynaptycznej' },
    { id: 'd', text: 'Ewentualny rozkład mediatora przez odpowiednią esterazę' },
    { id: 'e', text: 'Aktywacja kanałów jonowych w błonie postsynaptycznej i jej depolaryzacja' }
  ],
  correctOptionId: 'b',
  explanation: 'BŁĄD! W płytce motorycznej wydziela się ACETYLOCHOLINA, NIE noradrenalina! Sekwencja: PA w neuronie → Ca²⁺ IN → egzocytoza ACh → wiązanie z receptorami nikotynowymi → depolaryzacja → rozkład przez acetylocholinoesterazę. Noradrenalina = układ współczulny, nie płytka nerwowo-mięśniowa.',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-473',
  text: 'Wskaż nieprawidłową odpowiedź. Charakterystyczne cechy mięśni gładkich to:',
  options: [
    { id: 'a', text: 'Brak sarkomerów' },
    { id: 'b', text: 'Udział kalmoduliny w procesach enzymatycznych komórki' },
    { id: 'c', text: 'Obecność komórek rozrusznikowych' },
    { id: 'd', text: 'Spadek siły skurczu wraz z ich rozciąganiem' },
    { id: 'e', text: 'Wrażliwość na noradrenalinę i acetylocholinę' }
  ],
  correctOptionId: 'd',
  explanation: 'FAŁSZ! Mięśnie gładkie mają WZROST siły skurczu przy rozciąganiu (w granicach fizjologicznych) = odpowiedź myogenna. Rozciągnięcie → aktywacja kanałów wapniowych → skurcz. To mechanizm autoregulacji przepływu (np. w naczyniach). Reszta prawda: brak sarkomerów, kalmodulina zamiast troponiny C, komórki pacemaker.',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-474',
  text: 'Zwiększanie częstotliwości bodźców działających na mięsień szkieletowy powoduje:',
  options: [
    { id: 'a', text: 'Zmniejszenie siły skurczu będące wynikiem zmęczenia' },
    { id: 'b', text: 'Zwiększanie siły skurczu będące wynikiem sumowania skurczów' },
    { id: 'c', text: 'Zmniejszenie czasu trwania pojedynczego skurczu' },
    { id: 'd', text: 'Wydłużenie czasu trwania pojedynczego skurczu' },
    { id: 'e', text: 'Żadne z powyższych' }
  ],
  correctOptionId: 'b',
  explanation: 'Sumowanie czasowe skurczów (temporal summation): kolejny bodziec przychodzi zanim mięsień zdążył się rozluźnić → skurcze się nakładają → TĘŻEC (tetanus). Niezupełny tężec (20-40 Hz) = faliste napięcie, zupełny tężec (>50 Hz) = plateau maksymalnej siły. To jak szybkie uderzenia młotkiem = kumulacja efektu!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-475',
  text: 'W miarę rozciągania mięśnia poprzecznie prążkowanego:',
  options: [
    { id: 'a', text: 'Skurcz staje się coraz silniejszy' },
    { id: 'b', text: 'Skurcz staje się coraz silniejszy, a dalsze rozciąganie powoduje stopniowe zmniejszanie się siły skurczu' },
    { id: 'c', text: 'Skurcz staje się coraz silniejszy, a dalsze rozciąganie powoduje nagłą relaksację zapobiegającą uszkodzeniu mięśnia' },
    { id: 'd', text: 'Skurcz staje się coraz silniejszy, a po uzyskaniu optymalnego rozciągnięcia siła skurczu już nie zmienia się' },
    { id: 'e', text: 'Skurcz staje się coraz silniejszy, ale zależy od początkowych warunków napięcia izotonicznego' }
  ],
  correctOptionId: 'b',
  explanation: 'Prawo Franka-Starlinga dla mięśni szkieletowych! Optymalne nakładanie aktyny-miozyny przy długości sarkomeru 2,0-2,2 μm = max siła. Za krótki sarkom er (<1,8 μm) = aktyny się zahaczają, za długi (>2,5 μm) = za mało mostków poprzecznych = siła spada. Krzywa zależności długość-napięcie!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-476',
  text: 'Głównym hormonem gruczołu tarczowego działającym na narządy docelowe jest:',
  options: [
    { id: 'a', text: 'T3' },
    { id: 'b', text: 'T4' },
    { id: 'c', text: 'rT3' },
    { id: 'd', text: 'Wszystkie są podobnie aktywne' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'T3 (trijodotyronina) = AKTYWNA forma! T4 (tyroksyna) to prohormon, dopiero w tkankach obwodowych dejodynazy robią T4 → T3. T3 jest 3-5× silniejszy od T4 w wiązaniu z receptorami jądrowymi. Tarczyca produkuje głównie T4 (80%), ale to T3 robi robotę metaboliczną!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-477',
  text: 'Do substancji o charakterze niesteroidowym zalicza się:',
  options: [
    { id: 'a', text: 'Melatoninę, gastrynę i testosteron' },
    { id: 'b', text: 'Kortyzol, tyroksynę i adrenalinę' },
    { id: 'c', text: 'Progesteron, parathormon i insulinę' },
    { id: 'd', text: 'Enkefaliny, trijodotyroninę i glukagon' },
    { id: 'e', text: 'Melatoninę, parathormon i glukagon' }
  ],
  correctOptionId: 'e',
  explanation: 'Hormony NIEsteroidowe = peptydy (parathormon, glukagon, insulina) + aminy (melatonina, adrenalina, T3/T4). Steroidy = pochodne cholesterolu (kortyzol, testosteron, progesteron, aldosteron, estrogeny). Opcja E: melatonina (pochodna tryptofanu), PTH i glukagon (peptydy) = wszystkie niesteroidowe!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-478',
  text: 'Wazopresyna wydzielana jest przez:',
  options: [
    { id: 'a', text: 'Część nerwową przysadki wprost do krwi' },
    { id: 'b', text: 'Ośrodek pragnienia w podwzgórzu' },
    { id: 'c', text: 'Neurony wazopresynoergiczne w jądrze nadwzrokowym i ruchowym' },
    { id: 'd', text: 'Neurony wazopresynoergiczne układu limbicznego i kory móżdżku' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'ADH (wazopresyna) syntetyzowana w jądrze nadwzrokowym i przykomorowym PODWZGÓRZA, transport aksonami do przysadki TYLNEJ (neurohypophysis), stamtąd uwolnienie do krwi. To typowy hormon neurohipofizealny - produkowany w mózgu, magazynowany i uwalniany z tylnej przysadki. Działa na nerki (V2) i naczynia (V1).',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-479',
  text: 'Hormon rozszerzający i zwiększający szyjkę macicy w czasie ciąży to:',
  options: [
    { id: 'a', text: 'Estradiol' },
    { id: 'b', text: 'Progesteron' },
    { id: 'c', text: 'Relaksyna' },
    { id: 'd', text: 'Gestageny' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'c',
  explanation: 'Relaksyna = hormon peptydowy z ciałka żółtego i łożyska. Rozluźnia więzadła miednicy, zmiękcza szyjkę macicy przed porodem, hamuje skurcze macicy w ciąży. To jak "WD-40" dla miednicy - przygotowuje kanał rodny! Estrogeny i progesteron też pomagają, ale relaksyna jest specjalistą od rozluźniania.',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-480',
  text: 'Które z wymienionych narządów wychwytują jod nieorganiczny w największej ilości?',
  options: [
    { id: 'a', text: 'Błona śluzowa jelita cienkiego, nerki, pęcherz moczowy' },
    { id: 'b', text: 'Gruczoły sutkowe, gruczoł tarczowy, ślinianki' },
    { id: 'c', text: 'Błona śluzowa żołądka, jelito grube, macica, gruczoł tarczowy' },
    { id: 'd', text: 'Wątroba, śledziona i dwunastnica, gruczoł tarczowy' },
    { id: 'e', text: 'Gruczoły sutkowe, jelito grube, gruczoł tarczowy' }
  ],
  correctOptionId: 'b',
  explanation: 'Tarczyca = mistrz wychwytywania jodu (symporter NIS - natrium-jodkowy)! Także ślinianki, gruczoły sutkowe (stąd jod w mleku matki), żołądek mają NIS. Tarczyca koncentruje jod 20-50× powyżej stężenia osoczowego. Radioaktywny jod (¹³¹I) używany w leczeniu nadczynności/raka tarczycy - celuje w ten mechanizm!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-481',
  text: 'Wybierz odpowiedź poprawnie opisującą czynność gruczołu tarczowego:',
  options: [
    { id: 'a', text: 'Wychwytywanie jodu nieorganicznego i aminokwasu tyrozyny z krwi krążącej przez komórki nabłonka pęcherzyków tarczycy' },
    { id: 'b', text: 'Synteza trijodotyroniny (T3) i tyroksyny (T4) oraz magazynowanie ich w postaci związanej z tyreoglobuliną' },
    { id: 'c', text: 'Uwalnianie do krwi hormonów T3 i T4 w wyniku odczepiania ich od tyreoglobuliny' },
    { id: 'd', text: 'Wszystkie odpowiedzi są prawidłowe' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'd',
  explanation: 'Pełny cykl tarczycy: 1) Wychwyt I⁻ + tyrozyny, 2) Jodowanie tyrozyn na tyreoglobulinie (MIT, DIT) → synteza T3/T4, 3) Magazynowanie jako koloidu w pęcherzykach, 4) Proteoliza tyreoglobuliny (TSH-zależna) → uwolnienie T3/T4 do krwi. Wszystkie etapy prawidłowe!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-482',
  text: 'Hormon T4 jest transportowany przez osocze w połączeniu z białkami:',
  options: [
    { id: 'a', text: '75% z TBG i w 25% z TBPA' },
    { id: 'b', text: '5% z TBG i w 30% z TBPA' },
    { id: 'c', text: '25% z TBG i w 75% z TBPA' },
    { id: 'd', text: '5% z TBG i w 95% z TBPA' },
    { id: 'e', text: '40% z TBG i w 85% z TBPA' }
  ],
  correctOptionId: 'a',
  explanation: 'T4 transport: ~75% z TBG (thyroxine-binding globulin - główny gracz), ~20% z TBPA/transtyretyną, ~5% z albuminami, <1% wolny (free T4 = biologicznie aktywny). TBG ma wysokie powinowactwo ale małą pojemność. Badamy fT4, bo związany to magazyn!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-483',
  text: 'Komórki mięśniowe tęczówki charakteryzują się:',
  options: [
    { id: 'a', text: 'Automatyzmem' },
    { id: 'b', text: 'Pobudzeniem przenoszonym na komórki sąsiednie' },
    { id: 'c', text: 'Wrażliwością na rozciąganie' },
    { id: 'd', text: 'Niezależną kurczliwością' },
    { id: 'e', text: 'Występowaniem sarkomerów' }
  ],
  correctOptionId: 'd',
  explanation: 'Mięśnie tęczówki = GŁADKIE, ale niezwykłe - pochodzą z ektodermy (neural crest), nie mezodermy! M. zwieracz źrenicy (parasympatyczny) i m. rozszerzacz źrenicy (sympatyczny) działają NIEZALEŻNIE, antagonistycznie. Brak automatyzmu i połączeń gap junction = każda komórka indywidualnie kontrolowana.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-484',
  text: 'Wskaż rodzaj zmysłu będący zmysłem teleceptywnym:',
  options: [
    { id: 'a', text: 'Dotyk' },
    { id: 'b', text: 'Smak' },
    { id: 'c', text: 'Powonienie' },
    { id: 'd', text: 'Ból' },
    { id: 'e', text: 'Termorecepcja' }
  ],
  correctOptionId: 'c',
  explanation: 'Teleceptory (tele = daleko) = zmysły na dystans: wzrok, słuch, WĘCH! Cząsteczki zapachowe lecą z oddali. Eksterocep tory kontaktowe: dotyk, smak, temperatura, ból (bezpośredni kontakt). Proprioceptory = pozycja ciała. Interoceptory = narządy wewnętrzne.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-485',
  text: 'Obraz powstający na siatkówce oka jest:',
  options: [
    { id: 'a', text: 'Pomniejszony, obrócony, rzeczywisty' },
    { id: 'b', text: 'Pomniejszony, obrócony, pozorny' },
    { id: 'c', text: 'Powiększony, obrócony, rzeczywisty' },
    { id: 'd', text: 'Powiększony, obrócony, pozorny' },
    { id: 'e', text: 'Pomniejszony, nieobrócony, pozorny' }
  ],
  correctOptionId: 'a',
  explanation: 'Soczewka = soczewka skupiająca tworzy obraz RZECZYWISTY (powstaje faktycznie na siatkówce), POMNIEJSZONY (świat jest duży, siatkówka mała), OBRÓCONY do góry nogami i lewo-prawo. Mózg w korze wzrokowej "odwraca" obraz, więc widzimy normalnie. Fizyka + neurologia!',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-486',
  text: 'Wybierz informację błędnie charakteryzującą pole widzenia:',
  options: [
    { id: 'a', text: 'Obszar obejmowany wzrokiem przez nieruchome oko wpatrzone w punkt fiksacyjny' },
    { id: 'b', text: 'Pole widzenia dla światła białego jest mniejsze niż dla świateł monochromatycznych' },
    { id: 'c', text: 'Większość pola widzenia jest obuoczna' },
    { id: 'd', text: 'Plamka ślepa jest fizjologicznie niewrażliwym obszarem siatkówki' },
    { id: 'e', text: 'Część skroniowa pola widzenia jest jednooczna' }
  ],
  correctOptionId: 'b',
  explanation: 'FAŁSZ! Pole widzenia dla światła BIAŁEGO jest WIĘKSZE niż dla kolorów (świateł monochromatycznych). Pręciki (czarno-białe) są bardziej obwodowo niż czopki (kolory). Pole obuoczne ~120° (centralne widzenie przestrzenne), jednooczne ~30° skroniowo. Plamka ślepa = brak fotoreceptorów (tarcza nerwu wzrokowego).',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-487',
  text: 'W jądrach ślimakowych brzusznym i grzbietowym znajdują się następujące neurony drogi słuchowej:',
  options: [
    { id: 'a', text: 'I' },
    { id: 'b', text: 'II' },
    { id: 'c', text: 'III' },
    { id: 'd', text: 'IV' },
    { id: 'e', text: 'V' }
  ],
  correctOptionId: 'b',
  explanation: 'Droga słuchowa: I neuron = zwój spiralny ślimaka (komórki zwojowe) → II neuron = jądra ślimakowe (brzuszne i grzbietowe) w rdzeniu przedłużonym → III neuron = kompleks oliwki górnej → IV = wzgórek dolny → V/VI = wzgórze (ciało kolankowate przyśrodkowe) → kora słuchowa (zakręt Heschla).',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-488',
  text: 'Impulsem nerwowym nazywany jest:',
  options: [
    { id: 'a', text: 'Proces przesuwania się fali depolaryzacji od miejsca zadziałania bodźca do zakończenia neuronu' },
    { id: 'b', text: 'Każda zmiana w potencjale komórkowym błony' },
    { id: 'c', text: 'Dokomórkowy prąd potasowy i wapniowy' },
    { id: 'd', text: 'Proces wydzielania neurotransmitera pod wpływem zwiększenia stężenia jonów Ca²⁺ wewnątrz komórki' },
    { id: 'e', text: 'Proces sumowania się mikropotencjałów w kolbce synaptycznej' }
  ],
  correctOptionId: 'a',
  explanation: 'Impuls nerwowy (potencjał czynnościowy) = samopodtrzymująca się fala depolaryzacji propagująca wzdłuż aksonu od wzgórka aksonalnego do zakończeń synaptycznych. Przewodzenie: ciągłe (bezmielinowe) lub skokowe (mielinowe). To cyfrowy sygnał "wszystko albo nic" - podstawa komunikacji neuronalnej!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-489',
  text: 'Całkowita objętość krwi wypełniająca łożysko naczyniowe stanowi:',
  options: [
    { id: 'a', text: '1/5 do 1/3 masy ciała' },
    { id: 'b', text: '1/10 do 1/8 masy ciała' },
    { id: 'c', text: '1/20 do 1/13 masy ciała' },
    { id: 'd', text: '1/30 do 1/27 masy ciała' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'c',
  explanation: 'Objętość krwi (BV) ≈ 7-8% masy ciała = ~5-6 L u dorosłego (70 kg). 1/13 ≈ 7,7%, 1/20 = 5%. Mężczyźni mają więcej krwi niż kobiety (względnie), otyłość zmniejsza % (tłuszcz nie jest ukrwiony). Utrata >20% BV = wstrząs krwotoczny!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-490',
  text: 'Do centralnych tkanek hematopoetycznych zaliczamy:',
  options: [
    { id: 'a', text: 'Szpik kostny, węzły chłonne' },
    { id: 'b', text: 'Szpik kostny, grasicę' },
    { id: 'c', text: 'Węzły chłonne, grasicę' },
    { id: 'd', text: 'Szpik kostny, śledzionę' },
    { id: 'e', text: 'Grasicę, śledzionę' }
  ],
  correctOptionId: 'b',
  explanation: 'Narządy CENTRALNE (pierwotne) hematopoezy: szpik kostny (produkcja wszystkich komórek krwi + dojrzewanie B-cyt) + grasica (dojrzewanie T-cyt). Narządy OBWODOWE (wtórne): węzły chłonne, śledziona, MALT (tkanka limfoidalna związana ze śluzówkami) - tam limfocyty działają, nie dojrzewają!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-491',
  text: 'Erytropoetyna wytwarzana jest u dorosłego człowieka w:',
  options: [
    { id: 'a', text: '70% w nerkach, 30% w wątrobie' },
    { id: 'b', text: '85% w nerkach, 15% w wątrobie' },
    { id: 'c', text: '70% w wątrobie, 30% w nerkach' },
    { id: 'd', text: '85% w wątrobie, 15% w nerkach' },
    { id: 'e', text: '50% w nerkach, 50% w wątrobie' }
  ],
  correctOptionId: 'b',
  explanation: 'EPO (erytropoetyna) u dorosłych: ~85-90% NERKI (komórki okołokanalikowe kory i rdzenia), ~10-15% wątroba. U płodów/noworodków wątroba dominuje! Hipoksja → HIF (hypoxia-inducible factor) → ↑EPO → stymulacja erytropoezy w szpiku. Doping EPO stąd = więcej czerwonych krwinek!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-492',
  text: 'W skład hemoglobiny A2 wchodzą:',
  options: [
    { id: 'a', text: '2 łańcuchy alfa i 2 łańcuchy beta' },
    { id: 'b', text: '2 łańcuchy alfa i 2 łańcuchy delta' },
    { id: 'c', text: '2 łańcuchy alfa i 2 łańcuchy gamma' },
    { id: 'd', text: '2 łańcuchy beta i 2 łańcuchy delta' },
    { id: 'e', text: '2 łańcuchy beta i 2 łańcuchy gamma' }
  ],
  correctOptionId: 'b',
  explanation: 'Hemoglobiny dorosłych: HbA (α₂β₂) = 97%, HbA2 (α₂δ₂) = 2-3%, HbF (α₂γ₂) = <1%. Hemoglobina płodowa HbF dominuje u płodu (lepiej wiąże O₂ przy niskim pO₂). Talasemia β zwiększa HbA2 kompensacyjnie. Zawsze 4 łańcuchy, zawsze 2 alfa!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-493',
  text: 'Krwinki białe, które uczestniczą w reakcjach anafilaktycznych i uwalniają z ziarnistości heparynę i histaminę to:',
  options: [
    { id: 'a', text: 'Neutrofile' },
    { id: 'b', text: 'Eozynofile' },
    { id: 'c', text: 'Bazofile' },
    { id: 'd', text: 'Monocyty' },
    { id: 'e', text: 'Limfocyty' }
  ],
  correctOptionId: 'c',
  explanation: 'BAZOFILE = krwiowe komórki tuczne! Receptory IgE na powierzchni, ziarnistości pełne histaminy i heparyny. Reakcja alergiczna/anafilaksja: alergen + IgE → degranulacja → histamina → rozszerzenie naczyń, skurcz oskrzeli, obrzęk. <1% leukocytów, ale potężny efekt w alergii!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-494',
  text: 'Przyspiesza agregację trombocytów i wywołuje silny skurcz naczyń krwionośnych. To zdanie dotyczy:',
  options: [
    { id: 'a', text: 'Tromboksanu A2' },
    { id: 'b', text: 'Prostacykliny' },
    { id: 'c', text: 'Tromboksanu A2 i prostacykliny' },
    { id: 'd', text: 'Prostaglandyny E' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
  ],
  correctOptionId: 'a',
  explanation: 'TXA₂ (tromboksan A2) z PŁYTEK = proagregacyjny + wazokonstrykcyjny (skurcz naczyń). PGI₂ (prostacyklina) ze ŚRÓDBŁONKA = antyagregacyjna + wazodilatacyjna. Balans TXA₂/PGI₂ kontroluje hemostazę! Aspiryna blokuje COX → mniej TXA₂ → działanie przeciwpłytkowe.',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-495',
  text: 'W komórkach mięśniówki roboczej serca nie występuje skurcz tężcowy, ponieważ:',
  options: [
    { id: 'a', text: 'Bodźce generowane są z częstotliwością nieprzekraczającą 100 na minutę u dorosłego człowieka w spoczynku' },
    { id: 'b', text: 'Występuje blokowanie nadmiaru impulsów w węźle przedsionkowo-komorowym' },
    { id: 'c', text: 'Występuje długi okres refrakcji' },
    { id: 'd', text: 'Komórki nie są unerwione przez wypustki α-motoneuronów' },
    { id: 'e', text: 'Występuje zbyt mała częstość impulsów we włóknach układu współczulnego unerwiającego serce' }
  ],
  correctOptionId: 'c',
  explanation: 'Mięsień sercowy = długi okres refrakcji (~250 ms) obejmujący prawie cały skurcz mechaniczny! To uniemożliwia sumowanie skurczów i tężec. Serce MUSI się rozluźnić (rozkurcz), żeby się napełnić krwią. Tężec serca = instant śmierć (brak pompowania). Szkieletowy może tężec, bo nie jest pompą!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-496',
  text: 'Najniższe ciśnienie w lewej komorze występuje:',
  options: [
    { id: 'a', text: 'Na początku skurczu izowolumetrycznego' },
    { id: 'b', text: 'W okresie protodiastolicznym' },
    { id: 'c', text: 'Na koniec rozkurczu izowolumetrycznego' },
    { id: 'd', text: 'Na początku skurczu izotonicznego' },
    { id: 'e', text: 'Na końcu rozkurczu izotonicznego' }
  ],
  correctOptionId: 'b',
  explanation: 'Protodiastola (wczesny rozkurcz) = tuż po zamknięciu zastawki aortalnej, komora się rozluźnia, ciśnienie SPADA najniżej (~0-5 mmHg). Potem następuje napełnianie i ciśnienie rośnie do ~10-12 mmHg (końcowo-rozkurczowe). Pętla ciśnienie-objętość pokazuje ten moment jako nadir krzywej!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-497',
  text: 'Efekt dromotropowy dodatni wykazuje substancja, która:',
  options: [
    { id: 'a', text: 'Zwiększa częstotliwość rytmu serca' },
    { id: 'b', text: 'Zwiększa szybkość przewodzenia impulsów w sercu' },
    { id: 'c', text: 'Zwiększa kurczliwość serca' },
    { id: 'd', text: 'Zwiększa pobudliwość kardiomiocytów' },
    { id: 'e', text: 'Zwiększa spoczynkowe napięcie mięśniówki serca' }
  ],
  correctOptionId: 'b',
  explanation: 'Efekty na serce: CHRONOtropowy = częstość HR, INOtropowy = kurczliwość (siła skurczu), DROMOtropowy = przewodnictwo (szybkość propagacji), BATHMOtropowy = pobudliwość. Katecholaminy mają wszystkie efekty dodatnie. Dromotropowy + = szybsze przewodzenie przez węzeł AV!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-498',
  text: 'Największa szybkość przewodzenia impulsów w sercu występuje:',
  options: [
    { id: 'a', text: 'W węźle zatokowo-przedsionkowym' },
    { id: 'b', text: 'W strefie węzłowej węzła przedsionkowo-komorowego' },
    { id: 'c', text: 'W strefie węzłowo-pęczkowej węzła przedsionkowo-komorowego' },
    { id: 'd', text: 'We włóknach Purkinjego' },
    { id: 'e', text: 'W warstwie podwsierdziowej mięśniówki roboczej komór' }
  ],
  correctOptionId: 'd',
  explanation: 'Szybkość przewodzenia w sercu: włókna Purkinjego = NAJSZYBSZE (~4 m/s), potem mięśniówka przedsionków (~1 m/s) i komór (~0,5 m/s), NAJWOLNIEJ węzeł AV (~0,05 m/s = opóźnienie). Purkinje = autostrada sygnału, szybka synchronizacja skurczu komór od wierzchołka!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-499',
  text: 'Efektem odruchu po pobudzeniu baroreceptorów jest:',
  options: [
    { id: 'a', text: 'Rozszerzenie naczyń krwionośnych' },
    { id: 'b', text: 'Wzrost częstości rytmu serca i oporu naczyniowego' },
    { id: 'c', text: 'Wzrost częstości rytmu serca' },
    { id: 'd', text: 'Wzrost oporu naczyniowego' },
    { id: 'e', text: 'Zmniejszenie częstości rytmu serca i oporu naczyniowego' }
  ],
  correctOptionId: 'e',
  explanation: 'Baroreceptory (łuk aorty, zatoka szyjna) = czujniki ciśnienia. Wzrost BP → rozciągnięcie → ↑sygnał → ośrodek w rdzeniu przedłużonym → ↑parasympatyczny + ↓sympatyczny → ↓HR, ↓opór obwodowy, ↓kurczliwość = spadek BP. Negatywne sprzężenie zwrotne stabilizujące ciśnienie!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-500',
  text: 'Odruch zginania jest przykładem odruchu:',
  options: [
    { id: 'a', text: 'Monosynaptycznego, rdzeniowego' },
    { id: 'b', text: 'Polisynaptycznego, rdzeniowego' },
    { id: 'c', text: 'Monosynaptycznego, obronnego' },
    { id: 'd', text: 'Obronnego, z ośrodkiem w pniu mózgu' },
    { id: 'e', text: 'Polisynaptycznego z ośrodka ruchowego kory mózgu' }
  ],
  correctOptionId: 'b',
  explanation: 'Odruch zginaczowy (cofnięcia) = POLIsynaptyczny, RDZENIOWY, OBRONNY. Bodziec bólowy (np. nadepnięcie na pinezke) → neurony czuciowe → interneurony w rdzeniu → motoneurony zginaczy → cofnięcie kończyny. Wielosynaptyczny = więcej neuronów = wolniejszy niż odruch na rozciąganie, ale chroni przed uszkodzeniem!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-501',
  text: 'Ośrodek stereognozji (rozpoznawanie kształtu przedmiotów) znajduje się w:',
  options: [
    { id: 'a', text: 'Obu półkulach' },
    { id: 'b', text: 'Półkuli lewej' },
    { id: 'c', text: 'Półkuli prawej' },
    { id: 'd', text: 'Jądrach szwu' },
    { id: 'e', text: 'Móżdżku' }
  ],
  correctOptionId: 'a',
  explanation: 'Stereognozja = rozpoznawanie przedmiotów przez dotyk (z zamkniętymi oczami). Kora czuciowa wtórna (pola 5, 7) w OBUÓCH półkulach przetwarza informacje dotykowe w percepcję 3D. Uszkodzenie kory ciemieniowej → astereognozja (nie rozpoznajesz klucza w kieszeni). Każda półkula obsługuje przeciwną stronę ciała.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-502',
  text: 'Przy spoczynkowej wartości potencjału neuronu jony potasu wydostają się z komórki:',
  options: [
    { id: 'a', text: 'Wbrew gradientowi stężeń, wbrew gradientowi elektrochemicznemu' },
    { id: 'b', text: 'Zgodnie z gradientem stężeń, zgodnie z gradientem elektrochemicznym' },
    { id: 'c', text: 'Zgodnie z gradientem stężeń, wbrew gradientowi elektrochemicznemu' },
    { id: 'd', text: 'Wbrew gradientowi stężeń, zgodnie z gradientem elektrochemicznym' },
    { id: 'e', text: 'Żadna z odpowiedzi nie jest prawdziwa' }
  ],
  correctOptionId: 'c',
  explanation: 'K⁺ w spoczynku: wysoka koncentracja WEWNĄTRZ (140 mM vs 5 mM na zewnątrz) = gradient stężeń pcha NA ZEWNĄTRZ (ZGODNIE). Ale wnętrze ujemne (-70 mV) przyciąga K⁺ DO ŚRODKA = gradient elektryczny ciągnie DO WEWNĄTRZ (wyciek WBREW). Wypadkowa = mały wyciek K⁺ na zewnątrz przez kanały nieszczelne.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-503',
  text: 'Konsolidacja pamięci to:',
  options: [
    { id: 'a', text: 'Zdolność do odtwarzania przechowywanych informacji' },
    { id: 'b', text: 'Zdolność zapamiętywania danej informacji w określonym czasie' },
    { id: 'c', text: 'Utrwalanie się informacji' },
    { id: 'd', text: 'Czas przechowywania informacji' },
    { id: 'e', text: 'Zdolność do przechowywania pamięci' }
  ],
  correctOptionId: 'c',
  explanation: 'Konsolidacja pamięci = proces UTRWALANIA krótkoterminowej pamięci → długoterminowa. Fazy: kodowanie → konsolidacja (hipokamp → kora) → przechowywanie → wydobywanie. Hipokamp potrzebny do konsolidacji, ale długoterminowa pamięć w korze. LTP (long-term potentiation) = molekularny mechanizm!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-504',
  text: 'Wskaż stwierdzenie prawidłowo opisujące zjawisko konwergencji:',
  options: [
    { id: 'a', text: 'Podprogowe pobudzenie jednego neuronu przez drugi powoduje wzrost jego wrażliwości na pobudzanie ze strony innych neuronów' },
    { id: 'b', text: 'Redukcja liczby neuronów na kolejnych odcinkach drogi nerwowej, charakterystyczna dla wielu układów sensorycznych (np. w drodze słuchowej lub wzrokowej)' },
    { id: 'c', text: 'Oddziaływanie jednego ośrodka na wiele ośrodków' },
    { id: 'd', text: 'Wzajemne pobudzanie się różnych neuronów aż do samowyczerpania się tego procesu, który może zostać wznowiony przez następny bodziec' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawdziwe' }
  ],
  correctOptionId: 'b',
  explanation: 'KONWERGENCJA = wiele neuronów → jeden neuron (lejek). Przykład: miliony fotoreceptorów → tysiące komórek zwojowych → kompresja informacji. DYWERGENCJA = jeden → wiele (rozgałęzienie). Konwergencja: integracja sygnałów, poszerzenie pola receptorowego, ale utrata szczegółów przestrzennych.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-505',
  text: 'Zjawisko, w którym impulsy nerwowe przewodzone przez synapsy trafiają na resztki depolaryzacji wywołanej poprzednim impulsem, a występujące po sobie EPSP częściowo nakładają się na siebie nazywamy:',
  options: [
    { id: 'a', text: 'Konwergencją' },
    { id: 'b', text: 'Dywergencją' },
    { id: 'c', text: 'Sumowaniem przestrzennym' },
    { id: 'd', text: 'Sumowaniem w czasie' },
    { id: 'e', text: 'Konwerdywergencją' }
  ],
  correctOptionId: 'd',
  explanation: 'Sumowanie CZASOWE (temporal summation) = kolejne EPSP z TEJ SAMEJ synapsy nakładają się zanim błona zdąży wrócić do spoczynku. Sumowanie PRZESTRZENNE (spatial) = EPSP z WIELU różnych synaps jednocześnie. Oba mechanizmy pozwalają osiągnąć próg pobudzenia neuron a!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-506',
  text: 'Wskaż odpowiedź zawierającą receptory czucia głębokiego z układu ruchu:',
  options: [
    { id: 'a', text: 'Zakończenia pierścieniowo-spiralne, ciałka buławkowate Golgiego, ciałka blaszkowate Pacciniego' },
    { id: 'b', text: 'Ciałka Meissnera, ciałka buławkowate Golgiego, ciałka blaszkowate Pacciniego' },
    { id: 'c', text: 'Zakończenia pierścieniowo-spiralne, kolbki końcowe Krausego, ciałka blaszkowate Pacciniego' },
    { id: 'd', text: 'Zakończenia pierścieniowo-spiralne, ciałka buławkowate Golgiego, ciałka Meissnera' },
    { id: 'e', text: 'Zakończenia pierścieniowo-spiralne, ciałka buławkowate Golgiego, kolbki końcowe Krausego' }
  ],
  correctOptionId: 'a',
  explanation: 'Propriocepcja (czucie głębokie): zakończenia pierścieniowo-spiralne (wrzeciona mięśniowe = długość mięśnia), ciałka Golgiego (aparaty ścięgniste = napięcie), ciałka Paciniego (wibracje, głęboki ucisk w tkankach). Meissnera = dotyk powierzchowny, Krausego = zimno. Propriocepcja = świadomość pozycji ciała w przestrzeni!',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-507',
  text: 'Za rejestrację przyspieszenia kątowego ruchów głowy odpowiedzialna/e jest/są:',
  options: [
    { id: 'a', text: 'Łagiewka' },
    { id: 'b', text: 'Grzebienie bańkowe kanałów półkolistych' },
    { id: 'c', text: 'Woreczek' },
    { id: 'd', text: 'Łagiewka i woreczek' },
    { id: 'e', text: 'Schody przedsionka' }
  ],
  correctOptionId: 'b',
  explanation: 'Przyspieszenie KĄTOWE (rotacja głowy) = kanały półkoliste (3 płaszczyzny)! Endolimfa opóźnia się → ugina grzebień bańkowy (crista ampullaris) → pobudzenie komórek rzęsatych. Łagiewka + woreczek = przyspieszenie LINIOWE (ruch pionowy/poziomy). Vestibular system = żyroskop + akcelerometr biologiczny!',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-508',
  text: 'Ruchy gałek ocznych o naprzemiennej fazie wolnej i szybkiej utrzymujące obraz przedmiotu na tym samym polu siatkówki, to:',
  options: [
    { id: 'a', text: 'Oczopląs kaloryczny' },
    { id: 'b', text: 'Oczopląs poobrotowy' },
    { id: 'c', text: 'Oczopląs obrotowy' },
    { id: 'd', text: 'Oczopląs optokinetyczny' },
    { id: 'e', text: 'Ruchy wodzące' }
  ],
  correctOptionId: 'd',
  explanation: 'Oczopląs optokinetyczny = fizjologiczny nystagmus przy śledzeniu poruszających się obiektów (np. patrzenie przez okno pociągu). Faza WOLNA = śledzenie przedmiotu, faza SZYBKA = skok do nowego celu. Stabilizacja obrazu na siatkówce. Inne typy: obrotowy (wirowanie), kaloryczny (test labiryntu), poobrotowy (po wirowanie).',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-509',
  text: 'Drogę nieswoistą dla czucia i percepcji stanowi układ siatkowaty:',
  options: [
    { id: 'a', text: 'Zstępujący' },
    { id: 'b', text: 'Wstępujący' },
    { id: 'c', text: 'Wstępujący i zstępujący' },
    { id: 'd', text: 'Pośrodkowy' },
    { id: 'e', text: 'Zstępujący, wstępujący i pośrodkowy' }
  ],
  correctOptionId: 'b',
  explanation: 'Układ siatkowaty WSTĘPUJĄCY (ARAS) = droga nieswoista! Kolaterale z dróg czuciowych → twór siatkowaty → niespecyficzne wzgórze → szeroka aktywacja kory = czuwanie, uwaga, filtrowanie bodźców. Droga swoista = precyzyjna mapa czuciowa (lemniskus przyśrodkowy). ARAS = "budzik" mózgu!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-510',
  text: 'W reakcjach ustroju na stres odgrywają rolę:',
  options: [
    { id: 'a', text: 'Aldosteron' },
    { id: 'b', text: 'Hormon wzrostu' },
    { id: 'c', text: 'Wazopresyna' },
    { id: 'd', text: 'Wszystkie wymienione' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'd',
  explanation: 'Reakcja na stres = multihorm onalna orkiestracja! Kortyzol (główny gracz), katecholaminy (adrenalina, noradrenalina), GH (mobilizacja energii), aldosteron (retencja Na⁺/wody = utrzymanie BP), ADH (antydiureza + wazokonstrykcja). Oś HPA (hypothalamus-pituitary-adrenal) + układ sympatyczny. Wszystkie hormony współpracują w odpowiedzi "walcz lub uciekaj"!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-511',
  text: 'Hormony tarczycy:',
  options: [
    { id: 'a', text: 'Wzmagają wchłanianie glukozy i galaktozy z przewodu pokarmowego' },
    { id: 'b', text: 'Zmniejszają rozpad glikogenu w wątrobie' },
    { id: 'c', text: 'Zmniejszają hydrolizę trójglicerydów do glicerolu i kwasów tłuszczowych' },
    { id: 'd', text: 'Wszystkie wymienione' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'T3/T4 = pedał gazu metabolizmu! ZWIĘKSZAJĄ: wchłanianie glukozy (SGLT1 w jelicie), glikogenolizę, glukoneogenezę, lipolizę (rozpad TG), termogenezę, wrażliwość na katecholaminy. Wszystko na MAX! Nadczynność = chudnięcie + tachykardia + gorączka, niedoczynność = otyłość + bradykardia + zimno.',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-512',
  text: 'Do hormonów tropowych wytwarzanych i wydzielanych przez przysadkę należą:',
  options: [
    { id: 'a', text: 'Somatotropina, tyreotropina, adrenokortykotropina, gonadotropina' },
    { id: 'b', text: 'Somatotropina, tyreotropina, mukotropina, genotropina' },
    { id: 'c', text: 'Somatotropina, tyreotropina, mukotropina, gonadotropina' },
    { id: 'd', text: 'Somatotropina, tyreotropina, adrenalinotropina, gonadotropina' },
    { id: 'e', text: 'Somatotropina, tyreotropina, adrenalinotropina, genotropina' }
  ],
  correctOptionId: 'a',
  explanation: 'Hormony tropowe przysadki przedniej (adenohypophysis) = sterują innymi gruczołami! TSH (tyreotropina → tarczyca), ACTH (adrenokortykotropina → nadnercza), FSH/LH (gonadotropiny → gonady). GH (somatotropina) też zaliczany. Prolaktyna nie jest tropowy (działa bezpośrednio na gruczoły sutkowe). "Mukotropina", "genotropina", "adrenalinotropina" nie istnieją!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-513',
  text: 'Przyczyną hemofilii typu A jest wrodzony brak czynnika:',
  options: [
    { id: 'a', text: 'VIII' },
    { id: 'b', text: 'IX' },
    { id: 'c', text: 'XI' },
    { id: 'd', text: 'I' },
    { id: 'e', text: 'Wszystkich wymienionych czynników' }
  ],
  correctOptionId: 'a',
  explanation: 'Hemofilie: A = niedobór czynnika VIII (~80% przypadków, sprzężona z X), B = niedobór czynnika IX (~20%, też X-linked). C = niedobór czynnika XI (rzadka, autosomalna). Hemofilia A = choroba królów (Victoria carrier). Leczenie: koncentraty czynnika VIII (rekombinowane). Krwawienia do stawów (hemartrozy)!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-514',
  text: 'Określ, jakie antygeny i przeciwciała ma osoba z grupą krwi A:',
  options: [
    { id: 'a', text: 'Antygen B, przeciwciało anty-A' },
    { id: 'b', text: 'Antygen A, przeciwciało anty-B' },
    { id: 'c', text: 'Antygeny A i B, przeciwciało − brak' },
    { id: 'd', text: 'Antygen – brak, przeciwciała anty-A i anty-B' },
    { id: 'e', text: 'Antygen – brak, przeciwciało anty-B' }
  ],
  correctOptionId: 'b',
  explanation: 'System ABO: grupa A = antygen A na erytrocytach + przeciwciała anty-B w osoczu. Grupa B = antygen B + anty-A. AB = A i B, brak przeciwciał (uniwersalny biorca). 0 = brak antygenów, anty-A i anty-B (uniwersalny dawca). Przeciwciała naturalne = powstają bez ekspozycji!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-515',
  text: 'Proces połykania składa się z:',
  options: [
    { id: 'a', text: 'Fazy głowowej, gardłowej i przełykowej' },
    { id: 'b', text: 'Fazy ustnej, gardłowej i przełykowej' },
    { id: 'c', text: 'Fazy ustnej, krtaniowej i przełykowej' },
    { id: 'd', text: 'Fazy gardłowej, głowowej i przełykowej' },
    { id: 'e', text: 'Fazy gardłowej, krtaniowej i przełykowej' }
  ],
  correctOptionId: 'b',
  explanation: 'Połykanie (deglutycja): 1) faza USTNA (dowolna) = formowanie kęsa + pchnięcie językiem, 2) faza GARDŁOWA (odruchowa) = uniesienie podniebienia miękkiego, zamknięcie krtani, perystaltyka gardła, 3) faza PRZEŁYKOWA (odruchowa) = perystaltyka przełyku, rozkurcz dolnego zwieracza. Ośrodek połykania = rdzeń przedłużony.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-516',
  text: 'Wskaż prawidłową charakterystykę dolnego zwieracza przełyku:',
  options: [
    { id: 'a', text: 'Jest w stałym tonicznym napięciu, dzięki wydzielanej z nerwu X acetylocholinie' },
    { id: 'b', text: 'Skurcz zwieracza odbywa się dzięki działaniu VIP i NO' },
    { id: 'c', text: 'Zwieracz jest otwarty, kurczy się jedynie, gdy treść z żołądka jest zarzucana do przełyku' },
    { id: 'd', text: 'Rozkurcz zwieracza odbywa się dzięki działaniu acetylocholiny' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'Dolny zwieracz przełyku (LES): toniczne NAPIĘCIE w spoczynku (zamknięty, zapobiega refluksowi), ROZKURCZ podczas połykania (VIP, NO = neurotransmitery hamujące z nerwu X). ACh powoduje SKURCZ (nie rozkurcz). GERD = dysfunkcja LES.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-517',
  text: 'Ośrodek sytości znajduje się w:',
  options: [
    { id: 'a', text: 'Podwzgórzu i jest nim jądro brzuszno-przyśrodkowe' },
    { id: 'b', text: 'Podwzgórzu i są nim jądra obszaru bocznego (ośrodek głodu)' },
    { id: 'c', text: 'Rdzeniu przedłużonym i jest nim jądro półleżące' },
    { id: 'd', text: 'Wzgórzu i jest nim jądro brzuszne' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'Ośrodki łaknienia w podwzgórzu: jądro brzuszno-przyśrodkowe (VMH/ventromedial) = SYTOŚCI (uszkodzenie = hiperfagia, otyłość), jądro boczne (LH/lateral) = GŁODU (uszkodzenie = afagia, anoreksja). Jądro łukowate (arcuate) ma neurony NPY/AgRP (głód) i POMC/CART (sytość). Leptyna, grelina, insulina modulują!',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-518',
  text: 'Żółć zawiera:',
  options: [
    { id: 'a', text: 'Kwas cholowy, cholesterol, koniugaty glicyny i tauryny' },
    { id: 'b', text: 'Kwasy żółciowe i mocznik' },
    { id: 'c', text: 'Cholesterol, bilirubinę i biliwerdynę' },
    { id: 'd', text: 'Odpowiedzi A i C są prawidłowe' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
  ],
  correctOptionId: 'd',
  explanation: 'Skład żółci: sole kwasów żółciowych (kwasy cholowy, chenodeoksycholowy skoniugowane z glicyną/tauryną), cholesterol, fosfolipidy (lecytyna), bilirubina (barwnik żółciowy z rozpadu hemu), elektrolity. Kwasy żółciowe emulgują tłuszcze! Bilirubina = produkt odpadowy (nie funkcjonalny składnik).',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-519',
  text: 'Które ze stwierdzeń jest nieprawidłowe? Samoistne pobudzenie komórki mięśniowej gładkiej:',
  options: [
    { id: 'a', text: 'Dotyczy komórek typu trzewnego' },
    { id: 'b', text: 'Powoduje pobudzenie komórek sąsiednich' },
    { id: 'c', text: 'Zachodzi w komórkach ścian naczyń krwionośnych (w dużych naczyniach)' },
    { id: 'd', text: 'Zapoczątkowuje sprzężenie elektromechaniczne' },
    { id: 'e', text: 'Zachodzi w sposób cykliczny' }
  ],
  correctOptionId: 'c',
  explanation: 'Automatyzm (pacemaker cells) w mięśniach gładkich typu TRZEWNEGO (przewód pokarmowy, pęcherz, macica), NIE w dużych naczyniach! Komórki śródmiąższowe Cajala (ICC) generują wolne fale (slow waves) → propagacja przez gap junctions → rytmiczne skurcze. Duże naczynia = mięśnie gładkie typu WIELOJEDNOSTKOWEGO (kontrola nerwowa).',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-520',
  text: 'Esteraza cholinowa powoduje:',
  options: [
    { id: 'a', text: 'Syntezę acetylocholiny na powierzchni błony presynaptycznej synapsy nerwowo-mięśniowej' },
    { id: 'b', text: 'Rozkład acetylocholiny na powierzchni błony presynaptycznej' },
    { id: 'c', text: 'Rozkład acetylocholiny uwolnionej do przestrzeni synaptycznej' },
    { id: 'd', text: 'Rozkład acetylocholiny do choliny i kwasu pirogronowego' },
    { id: 'e', text: 'Rozkład acetylocholiny do choliny i następujące uwolnienie jonów wapniowych' }
  ],
  correctOptionId: 'c',
  explanation: 'Acetylocholinoesteraza (AChE) w szczelinie synaptycznej płytki nerwowo-mięśniowej rozkłada ACh → cholina + kwas OCTOWY (nie pirogronowy!). Szybka degradacja (milisekundy) kończy sygnalizację. Cholina wraca do neuronu (recykling). Inhibitory AChE (neostigmina, sarin) = przedłużona stymulacja mięśni!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},
// PYTANIA 101-146 (OSTATNIA PACZKA!)

{
  id: 'physio-exam-521',
  text: 'Glikoliza beztlenowa w mięśniach szkieletowych nie powoduje:',
  options: [
    { id: 'a', text: 'Wzrostu pH' },
    { id: 'b', text: 'Wzrostu stężenia mleczanów w komórce' },
    { id: 'c', text: 'Resyntezy ATP' },
    { id: 'd', text: 'Uwalniania ciepła' },
    { id: 'e', text: 'Dysocjacji mioglobiny' }
  ],
  correctOptionId: 'a',
  explanation: 'Glikoliza beztlenowa → kwas mlekowy → SPADEK pH (kwasica mleczanowa), NIE wzrost! Glukoza → 2 mleczany + 2 ATP + ciepło. Spadek pH hamuje enzymy glikolityczne i kurczliwość = zmęczenie mięśni. Mleczany dysocjują mioglobinę (efekt Bohra). Wzrost pH = alkalizacja, tego tu NIE ma!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-522',
  text: 'Wskaż prawidłowe stwierdzenie:',
  options: [
    { id: 'a', text: 'Troponina łączy się z tropomiozyną podjednostką T i wykazuje powinowactwo do jonów wapniowych za pośrednictwem podjednostki I' },
    { id: 'b', text: 'Troponina łączy się z tropomiozyną podjednostką T i wykazuje powinowactwo do jonów wapniowych za pośrednictwem podjednostki C' },
    { id: 'c', text: 'Tropomiozyna łączy się z aktyną podjednostką I i wykazuje powinowactwo do jonów wapniowych za pośrednictwem podjednostki T' },
    { id: 'd', text: 'Tropomiozyna łączy się z aktyną podjednostką I i wykazuje powinowactwo do jonów wapniowych za pośrednictwem podjednostki C' },
    { id: 'e', text: 'Troponina łączy się z tropomiozyną poprzez aktynę' }
  ],
  correctOptionId: 'b',
  explanation: 'Troponina (kompleks 3 podjednostek): TnT = wiąże TROPOMIOZYNE, TnC = wiąże Ca²⁺ (jak kalmodulina), TnI = Inhibitory (blokuje aktynę-miozyne). Ca²⁺ + TnC → zmiana konformacji → TnI puszcza → tropomiozyna odsuwa się → miozyna łapie aktynę → skurcz! Mnemonik: T=Tropomyosin, C=Calcium, I=Inhibitory.',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-523',
  text: 'Działanie kolejnych bodźców podtrzymujących mięsień szkieletowy w stanie bliżej niesprecyzowanego skurczu określamy skurczem:',
  options: [
    { id: 'a', text: 'Pojedynczym' },
    { id: 'b', text: 'Mnogim' },
    { id: 'c', text: 'Tężcowym zupełnym' },
    { id: 'd', text: 'Tężcowym niezupełnym' },
    { id: 'e', text: 'Tężcowym' }
  ],
  correctOptionId: 'd',
  explanation: 'Tężec NIEZUPEŁNY (incomplete tetanus) = częstość bodźców średnia (~20-40 Hz), mięsień nie zdąża się całkiem rozluźnić między skurczami → faliste napięcie, drgania widoczne. Tężec ZUPEŁNY (complete, >50 Hz) = gładkie plateau napięcia, max siła. "Bliżej niesprecyzowany" = oscylujący = niezupełny!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-524',
  text: 'Grupa komórek mięśniowych unerwionych przez jeden neuron nosi nazwę:',
  options: [
    { id: 'a', text: 'Jednostki czynnościowej' },
    { id: 'b', text: 'Jednostki motorycznej' },
    { id: 'c', text: 'Jednostki mięśniowej' },
    { id: 'd', text: 'Jednostki nerwowej' },
    { id: 'e', text: 'Jednostki neuronalnej' }
  ],
  correctOptionId: 'b',
  explanation: 'Jednostka motoryczna (motor unit) = 1 motoneuron α + wszystkie włókna mięśniowe, które unerwia. Małe jednostki (3-10 włókien) = precyzja (mięśnie gałki ocznej), duże (>1000 włókien) = siła (mięsień czworogłowy). Rekrutacja jednostek = zasada Hennemana (małe pierwsze)!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-525',
  text: 'Wskaż receptory ucisku:',
  options: [
    { id: 'a', text: 'Ciałka Paciniego' },
    { id: 'b', text: 'Ciałka Meissnera' },
    { id: 'c', text: 'Kolbka końcowa Krausego' },
    { id: 'd', text: 'Ciałka Ruffiniego' },
    { id: 'e', text: 'Wolne zakończenia nerwowe' }
  ],
  correctOptionId: 'a',
  explanation: 'Ciałka Paciniego = mechanoreceptory GŁĘBOKIEGO ucisku i wibracji wysokiej częstotliwości (200-300 Hz). Położone głęboko w skórze, powięziach, okostnej. Szybka adaptacja = reagują na ZMIANĘ ciśnienia, nie stałe. Struktura: jak cebula (warstwowe otoczki łącznotkankowe) wokół zakończenia nerwowego. Ruffiniego też może być uznawane za ucisk według niektórych źródeł, ale Pacini jest klasycznym.',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-526',
  text: 'Wskaż stwierdzenie błędnie charakteryzujące czucie bólu:',
  options: [
    { id: 'a', text: 'Receptory – wolne zakończenia nerwowe' },
    { id: 'b', text: 'Włókna aferentne – mielinowe i bezmielinowe' },
    { id: 'c', text: 'Stosunek energii bodźca progowego do maksymalnego wynosi 1:2' },
    { id: 'd', text: 'Droga swoista przewodzenia bólu jest taka sama jak dla czucia ciepła i zimna' },
    { id: 'e', text: 'Droga nieswoista biegnie przez twór siatkowaty zstępujący do wszystkich pól kory mózgu' }
  ],
  correctOptionId: 'e',
  explanation: 'FAŁSZ! To twór siatkowaty wstępujący cechuje się drogą nieswoistą',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-527',
  text: 'III neuron czuciowy dla czucia proprioceptywnego z układu ruchu znajduje się w:',
  options: [
    { id: 'a', text: 'Jądrze smukłym i klinowatym rdzenia przedłużonego' },
    { id: 'b', text: 'Jądrze brzusznym tylno-bocznym wzgórza' },
    { id: 'c', text: 'Zakręcie zaśrodkowym' },
    { id: 'd', text: 'Rogach bocznych rdzenia kręgowego' },
    { id: 'e', text: 'Rogach tylnych rdzenia kręgowego' }
  ],
  correctOptionId: 'b',
  explanation: 'Droga proprioceptywa świadoma (lemniscus medialis): I neuron = zwój rdzeniowy → II neuron = jądro smukłe/klinowate (rdzeń przedłużony) → KRZYŻOWANIE → III neuron = jądro brzuszne tylno-boczne WZGÓRZA (VPL) → kora czuciowa (zakręt zaśrodkowy). Nieświadoma propriocepcja idzie do móżdżku (drogi rdzeniowo-móżdżkowe).',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-528',
  text: 'Za rejestrację przyspieszenia liniowego ruchów głowy odpowiedzialna/e jest/są:',
  options: [
    { id: 'a', text: 'Łagiewka' },
    { id: 'b', text: 'Grzebienie bańkowe kanałów półkolistych' },
    { id: 'c', text: 'Woreczek' },
    { id: 'd', text: 'Łagiewka i woreczek' },
    { id: 'e', text: 'Schody przedsionka' }
  ],
  correctOptionId: 'd',
  explanation: 'Przyspieszenie LINIOWE (góra-dół, przód-tył) = ŁAGIEWKA (utriculus) i WORECZEK (sacculus)! Otokonii (kryształki CaCO₃) na błonie otokonialnej przesuwają się → zginanie rzęsek komórek włosowatych. Łagiewka = poziome, woreczek = pionowe. Kanały półkoliste = przyspieszenie KĄTOWE (rotacja).',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-529',
  text: 'Wskaż błędne stwierdzenie w odniesieniu do czucia trzewnego:',
  options: [
    { id: 'a', text: 'Rodzaj czucia interoceptywnego' },
    { id: 'b', text: 'Wywoływane bodźcami mechanicznymi i chemicznymi' },
    { id: 'c', text: 'Neurony I-rzędu znajdują się w rogach tylnych, bocznych i przednich rdzenia kręgowego' },
    { id: 'd', text: 'Informacja biegnie w sznurach tylnych, bocznych i przednich' },
    { id: 'e', text: 'Prawidłowo czucie trzewne pozostaje poniżej progu świadomości' }
  ],
  correctOptionId: 'c',
  explanation: 'BŁĄD! Neurony I-rzędu (czuciowe) ZAWSZE są w ZWOJACH (rdzeniowych, autonomicznych), NIE w rogach rdzenia! Rogi tylne = II neuron. Czucie trzewne (wiscerocep cja): rozciąganie, ból, chemoreceptory w narządach wewnętrznych. Większość nieświadoma (regulacja), świadoma tylko przy patologii (ból trzewny, nudności).',
  topic: 'S-4: Receptory.'
},

{
  id: 'physio-exam-530',
  text: 'Cykliczną okresowość związaną z porami roku wykazuje:',
  options: [
    { id: 'a', text: 'ACTH' },
    { id: 'b', text: 'Insulina' },
    { id: 'c', text: 'Gruczoł tarczowy' },
    { id: 'd', text: 'Układ renina-aldosteron' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'e',
  explanation: 'U ludzi brak wyraźnej sezonowości hormonalnej! Melatonina ma rytm dobowy (nie sezonowy w sensie miesięcy). Zwierzęta (np. owce) mają sezonowość rozrodu sterowaną fotoperiodą. ACTH, kortyzol = rytm dobowy (szczyt rano). Tarczyca, RAA = homeostaza, nie sezonowość. Człowiek = mniej zależny od pór roku niż zwierzęta.',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-531',
  text: 'Wybierz prawidłowo czynniki pobudzające i hamujące uwalnianie hormonu wzrostu:',
  options: [
    { id: 'a', text: 'Czynniki pobudzające: Glukoza, kwasy tłuszczowe, estrogeny | Czynniki hamujące: Posiłek wysokobiałkowy, hipoglikemia' },
    { id: 'b', text: 'Czynniki pobudzające: Estrogeny, kortyzol | Czynniki hamujące: Glukoza, kwasy tłuszczowe, androgeny' },
    { id: 'c', text: 'Czynniki pobudzające: Posiłek wysokobiałkowy, estrogeny, hipoglikemia | Czynniki hamujące: Glukoza, kwasy tłuszczowe, noradrenalina, kortyzol' },
    { id: 'd', text: 'Czynniki pobudzające: Aminy katecholowe, androgeny, insulina, kwasy tłuszczowe | Czynniki hamujące: Somatomedyny, GH, kortyzol' },
    { id: 'e', text: 'Czynniki pobudzające: Kortykosteron, glukoza, kwasy tłuszczowe, stres, wysiłek fizyczny | Czynniki hamujące: Serotonina, posiłek wysokobiałkowy, hipoglikemia' }
  ],
  correctOptionId: 'c',
  explanation: 'GH ↑: hipoglikemia, aminokwasy (białko), głód, sen głęboki, wysiłek, stres, estrogeny, GHRH. GH ↓: hiperglikemia, FFA (kwasy tłuszczowe), somatostatyna, IGF-1 (feedback). Opcja C: białko↑, estrogeny, hipoglikemia = stymulacja; glukoza, FFA = hamowanie. GH mobilizuje energię w głodzie!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-532',
  text: 'Gruczoły przytarczyczne leżą na tylnej powierzchni tarczycy, a często są ukryte w jej utkaniu. Czynność przytarczyc jest regulowana przez przysadkę mózgową i przez układ nerwowy:',
  options: [
    { id: 'a', text: 'Pierwsze zdanie prawdziwe' },
    { id: 'b', text: 'Drugie zdanie fałszywe' },
    { id: 'c', text: 'Pierwsze zdanie fałszywe, drugie prawdziwe' },
    { id: 'd', text: 'Odpowiedzi A i B są prawidłowe' },
    { id: 'e', text: 'Oba zdania fałszywe' }
  ],
  correctOptionId: 'd',
  explanation: 'Zdanie 1 = PRAWDA (przytarczyce na tylnej powierzchni tarczycy, 4 gruczoły). Zdanie 2 = FAŁSZ! Przytarczyce regulowane BEZPOŚREDNIO przez Ca²⁺ w osoczu (feedback ujemny), NIE przez przysadkę ani układ nerwowy! Spadek Ca²⁺ → ↑PTH. To autonomiczny sensor wapnia, nie oś podwzgórzowo-przysadkowa.',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-533',
  text: 'Mianem hiponatremii określa się stężenie jonów sodu w osoczu poniżej:',
  options: [
    { id: 'a', text: '150 mmol/l' },
    { id: 'b', text: '145 mmol/l' },
    { id: 'c', text: '135 mmol/l' },
    { id: 'd', text: '125 mmol/l' },
    { id: 'e', text: '120 mmol/l' }
  ],
  correctOptionId: 'c',
  explanation: 'Norma Na⁺ = 135-145 mmol/L. Hiponatremia <135 mmol/L (lekka 130-135, umiarkowana 125-130, ciężka <125). Przyczyny: SIADH, dużo wody (hipotoniczna), diuretyki, niewydolność serca/wątroby/nerek. Objawy: splątanie, drgawki, obrzęk mózgu (woda przesuwa się do komórek). Powolna korekcja (ryzyko ODS)!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-534',
  text: 'Faza depolaryzacji w neuronie spowodowana jest:',
  options: [
    { id: 'a', text: 'Dokomórkowym dopływem jonów wapnia' },
    { id: 'b', text: 'Odkomórkowym wypływem jonów potasu' },
    { id: 'c', text: 'Dokomórkowym dopływem jonów potasu' },
    { id: 'd', text: 'Odkomórkowym wypływem jonów sodu' },
    { id: 'e', text: 'Dokomórkowym dopływem jonów sodu' }
  ],
  correctOptionId: 'e',
  explanation: 'Depolaryzacja w NEURONIE = napływ Na⁺ przez voltage-gated kanały sodowe! Próg (~-55 mV) → kanały Na⁺ otwarte → lawinowy napływ Na⁺ → +30 mV. Potem inaktywacja Na⁺ + otwarcie K⁺ → repolaryzacja. To podstawa potencjału czynnościowego w aksonie. Ca²⁺ ważny w synapsach, nie w depolaryzacji aksonu.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-535',
  text: 'Faza depolaryzacji w komórce rozrusznikowej węzła zatokowo-przedsionkowego spowodowana jest:',
  options: [
    { id: 'a', text: 'Dokomórkowym dopływem jonów sodu' },
    { id: 'b', text: 'Dokomórkowym dopływem jonów wapnia' },
    { id: 'c', text: 'Dokomórkowym napływem jonów chlorkowych' },
    { id: 'd', text: 'Dokomórkowym napływem jonów potasu' },
    { id: 'e', text: 'Żadna z wyżej wymienionych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'b',
  explanation: 'Komórki pacemaker węzła SA: depolaryzacja spowodowana głównie napływem Ca²⁺ (wolne kanały L-type), nie Na⁺! Faza 0 PA = Ca²⁺ IN (wolniejsza niż w miocytach roboczych). Prepotencjał (faza 4) = "funny current" If (Na⁺ powoli wpływa) + ↓K⁺ wyciek + T-type Ca²⁺. To daje automatyzm!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-536',
  text: 'Prawidłowe pH osocza wynosi:',
  options: [
    { id: 'a', text: '6,3-7,4' },
    { id: 'b', text: '6,3-6,4' },
    { id: 'c', text: '6,4-7,3' },
    { id: 'd', text: '7,35-7,45' },
    { id: 'e', text: '7,4-7,8' }
  ],
  correctOptionId: 'd',
  explanation: 'pH tętnicze = 7,35-7,45 (średnia 7,40). Żylne nieco niższe (~7,35) przez CO₂. Kwasica <7,35, alkaloza >7,45. Bufory: HCO₃⁻/CO₂ (najważniejszy), białka (Hb), fosforany. Równanie Hendersona-Hasselbalcha: pH = 6,1 + log([HCO₃⁻]/0,03×pCO₂). Wąski zakres = enzymy wymagają!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-537',
  text: 'Faza wstępnej repolaryzacji w komórkach mięśniówki roboczej komór serca spowodowana jest:',
  options: [
    { id: 'a', text: 'Odkomórkowym wypływem jonów sodu' },
    { id: 'b', text: 'Dokomórkowym napływem jonów wapnia' },
    { id: 'c', text: 'Dokomórkowym napływem jonów potasu' },
    { id: 'd', text: 'Dokomórkowym napływem jonów chlorkowych' },
    { id: 'e', text: 'Odkomórkowym wypływem jonów potasu' }
  ],
  correctOptionId: 'e',
  explanation: 'PA kardiomiocytów komór: Faza 0 = Na⁺ IN (depolaryzacja), Faza 1 = wstępna repolaryzacja (K⁺ OUT przez Ito - transient outward), Faza 2 = plateau (Ca²⁺ IN vs K⁺ OUT = równowaga), Faza 3 = repolaryzacja (K⁺ OUT przez IKr, IKs), Faza 4 = spoczynek. Faza 1 = "notch" po szczycie = K⁺ wyciek!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-538',
  text: 'Hormony steroidowe działają poprzez:',
  options: [
    { id: 'a', text: 'Specyficzne receptory znajdujące się w tkankach docelowych' },
    { id: 'b', text: 'Receptory białkowe na błonach wszystkich komórek tkanki docelowej' },
    { id: 'c', text: 'Receptory jądrowe znajdujące się we wnętrzu komórki, które regulują transkrypcję wybranych genów' },
    { id: 'd', text: 'Aktywacja enzymów rozkładających cholesterol w wątrobie' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'c',
  explanation: 'Steroidy = lipofilne → przenikają błonę → wiążą się z receptorami JĄDROWYMI (cytoplazmatycznymi lub wewnątrzjądrowymi) → kompleks hormon-receptor = czynnik transkrypcyjny → DNA → mRNA → białko. Działanie GENOMOWE (powolne, godziny). Hormony peptydowe = receptory błonowe, działanie szybkie (minuty) przez second messengers.',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-539',
  text: 'Wydzielanie oksytocyny następuje na skutek:',
  options: [
    { id: 'a', text: 'Podrażnienia receptorów brodawki sutkowej, co prowadzi do odruchowego rozkurczania przewodów mlecznych' },
    { id: 'b', text: 'Podrażnienia receptorów brodawki sutkowej, co prowadzi do odruchowego skurczania przewodów mlecznych' },
    { id: 'c', text: 'Wysokiego poziomu progesteronu w końcowym czasie ciąży' },
    { id: 'd', text: 'Podrażnienia receptorów w szyjce macicy w czasie ciąży i wysokiego poziomu estrogenów' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'b',
  explanation: 'Oksytocyna = odruch mlekoodawczy (milk ejection reflex)! Ssanie brodawki → mechanoreceptory → podwzgórze → tylna przysadka → OT → SKURCZ komórek mioepitelialnych wokół pęcherzyków mlecznych → wypływ mleka. Także: rozciąganie szyjki/macicy podczas porodu → OT → skurcze macicy (feedforward). Pozytywne sprzężenie zwrotne!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-540',
  text: 'Komórki kwasochłonne części przedniej przysadki wydzielają:',
  options: [
    { id: 'a', text: 'LH, FSH' },
    { id: 'b', text: 'GH, PRL' },
    { id: 'c', text: 'ACTH' },
    { id: 'd', text: 'POMC' },
    { id: 'e', text: 'LH, PRL' }
  ],
  correctOptionId: 'b',
  explanation: 'Barwienie histologiczne adenohypophysis: ACIDOFILE (kwasochłonne, eozynofile) = GH (somatotropy) + PRL (laktotropy). BAZOFILE (zasadochłonne) = TSH, ACTH, FSH, LH (gonadotropy, tyreotropy, kortykotropy). CHROMOFOBNE = rezerwowe lub zdegranulowane. Mnemonik: Acidophils = GH & PRL.',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-541',
  text: 'Czynniki pobudzające wydzielanie aldosteronu to wszystkie wymienione za wyjątkiem:',
  options: [
    { id: 'a', text: 'Zwiększenie stężenia sodu (Na⁺) we krwi, obniżenia stężenia potasu (K⁺) we krwi' },
    { id: 'b', text: 'Spadku objętości płynu zewnątrzkomórkowego (ECF)' },
    { id: 'c', text: 'Spadku objętości krwi' },
    { id: 'd', text: 'Wzrostu stężenia angiotensyny II i III' },
    { id: 'e', text: 'Zmniejszenia stężenia sodu (Na⁺) we krwi, podwyższenia stężenia potasu (K⁺) we krwi' }
  ],
  correctOptionId: 'a',
  explanation: 'Aldosteron ↑: ↑K⁺ (bezpośredni sensor!), ↓Na⁺, ↓objętość ECF, ↓BP → RAA → angiotensyna II, ACTH (mniejszy wpływ). FAŁSZ w opcji A: ↑Na⁺ i ↓K⁺ HAMUJĄ aldosteron! Aldosteron: ↑reabsorpcja Na⁺ + ↑wydalanie K⁺ w nerce. Główne regulatory: K⁺ (bezpośrednio) i angiotensyna II (RAA).',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-542',
  text: 'Brak mineralokortykoidów prowadzi do znacznej utraty jonów Na⁺ oraz wzrostu stężenia jonów Cl⁻ i K⁺ w płynie zewnątrzkomórkowym. Powyższe zdanie:',
  options: [
    { id: 'a', text: 'Jest prawdziwe' },
    { id: 'b', text: 'Jest fałszywe' },
    { id: 'c', text: 'Pierwsza część jest prawdziwa, a druga fałszywa' },
    { id: 'd', text: 'Pierwsza część jest fałszywa a druga prawdziwa' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'c',
  explanation: 'Brak aldosteronu (choroba Addisona): utrata Na⁺ z moczem = PRAWDA, retencja K⁺ = PRAWDA (hiperkaliemia!). ALE wzrost Cl⁻? FAŁSZ! Cl⁻ jest reabsorbowany z Na⁺ (elektroneutralność), więc brak aldosteronu → utrata NaCl razem, nie wzrost Cl⁻. Prawidłowo: ↓Na⁺, ↑K⁺, ↓objętość ECF, hipotonia, hiperkaliemia (groźna!).',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-543',
  text: 'Wskaż stwierdzenie błędne dotyczące kortyzolu:',
  options: [
    { id: 'a', text: 'Kortyzol w umiarkowanie wysokich stężeniach prowadzi do zmniejszenia rozmiarów węzłów chłonnych oraz inwolucji grasicy' },
    { id: 'b', text: 'Zwiększa liczbę limfocytów we krwi oraz zwiększa produkcję przeciwciał' },
    { id: 'c', text: 'W dużych ilościach ma również działanie mineralokortykosteroidowe, podtrzymując perfuzję tkanek' },
    { id: 'd', text: 'W wątrobie stymuluje syntezę i magazynowanie glikogenu' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'b',
  explanation: 'BŁĄD w B! Kortyzol = immunosupresyjny: ZMNIEJSZA limfocyty, HAMUJE produkcję przeciwciał, cytokiny, reakcje zapalne. Dlatego prednizon (syntetyczny) to lek immunosupresyjny! A = prawda (atrofia grasicy), C = prawda (duże dawki wiążą receptor MR), D = prawda (glukoneogeneza + magazynowanie glikogenu). Kortyzol chroni przed hipoglikemią, ale osłabia odporność.',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-544',
  text: 'Leptyna to:',
  options: [
    { id: 'a', text: 'Hormon wydzielany przez komórki epitelium jelita. Bierze udział w krótkoterminowej kontroli sytości i głodu' },
    { id: 'b', text: 'Hormon wydzielany przez tkankę tłuszczową. Bierze udział w długoterminowej kontroli sytości i głodu' },
    { id: 'c', text: 'Hormon wydzielany przez tkankę tłuszczową. Bierze udział w krótkoterminowej kontroli sytości i głodu' },
    { id: 'd', text: 'Hormon wydzielany przez komórki odźwiernika żołądka. Bierze udział w krótkoterminowej kontroli sytości i głodu' },
    { id: 'e', text: 'Hormon wydzielany przez komórki odźwiernika żołądka. Bierze udział w długoterminowej kontroli sytości i głodu' }
  ],
  correctOptionId: 'b',
  explanation: 'Leptyna = hormon TKANKI TŁUSZCZOWEJ (adipocytów), sygnalizuje DŁUGOTERMINOWE zapasy energii! Więcej tłuszczu → ↑leptyna → hamowanie apetytu (VMH), ↑metabolizm. Otyłość = opornośd na leptynę (paradoks: dużo leptyny, ale nie działa). Grelina (żołądek) = głód krótkoterminowy, CCK/PYY (jelito) = sytośd krótkoterminowa. Leptyna = długoterminowy termostat masy ciała!',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-545',
  text: 'Do bodźców pobudzających wydzielanie pepsynogenów zaliczmy:',
  options: [
    { id: 'a', text: 'Jedynie obecność pokarmu w żołądku' },
    { id: 'b', text: 'Fazę głowową wydzielania żołądkowego, pobudzenie cholinergiczne i wydzielanie kwasu solnego' },
    { id: 'c', text: 'Jedynie stymulację hormonalną' },
    { id: 'd', text: 'Wszystkie powyższe odpowiedzi są prawidłowe' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'b',
  explanation: 'Pepsynogen (z komórek głównych) → pepsyna (aktywna proteaza w pH <3). Stymulacja: faza głowowa (ACh z nerwu X), gastryna, rozciąganie żołądka, HCl (pozytywne sprzężenie - pepsyna aktywowana przez kwas, który sam stymuluje więcej pepsynogenu). Fazy wydzielania żołądkowego: głowowa (myślenie o jedzeniu), żołądkowa (pokarm w żołądku), jelitowa (hamowanie).',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-546',
  text: 'Stymulatorem wydzielania sekretyny jest:',
  options: [
    { id: 'a', text: 'Działanie kwaśnej papki pokarmowej na błonę śluzową żołądka' },
    { id: 'b', text: 'Działanie zasadowej papki pokarmowej na błonę śluzową żołądka' },
    { id: 'c', text: 'Działanie kwaśnej papki pokarmowej na błonę śluzową dwunastnicy' },
    { id: 'd', text: 'Działanie zasadowej papki pokarmowej na błonę śluzową dwunastnicy' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'c',
  explanation: 'Sekretyna = pierwszy odkryty hormon (Bayliss & Starling, 1902)! Komórki S dwunastnicy wykrywają KWAŚNY chymus (pH <4,5) → wydzielanie sekretyny → trzustka: ↑wydzielanie HCO₃⁻ (neutralizacja), ↓wydzielanie żołądkowe (hamowanie). Sekretyna + CCK = duet jelitowy regulujący trawienie.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-547',
  text: 'Wpływ autonomicznego układu nerwowego na funkcjonowanie układu pokarmowego związany jest m.in. z:',
  options: [
    { id: 'a', text: 'Hamującą aktywnością układu przywspółczulnego na procesy wydzielania i pasaż pokarmu przez przewód pokarmowy' },
    { id: 'b', text: 'Stymulującą aktywnością układu przywspółczulnego na procesy wydzielania i pasaż pokarmu przez przewód pokarmowy' },
    { id: 'c', text: 'Hamującą aktywnością układu współczulnego na procesy wydzielania i pasaż pokarmu przez przewód pokarmowy' },
    { id: 'd', text: 'Prawidłowe odpowiedzi to B i C' },
    { id: 'e', text: 'Prawidłowe odpowiedzi to A i C' }
  ],
  correctOptionId: 'd',
  explanation: 'Układ PRZYWSPÓŁCZULNY (parasympatyczny, nerw X) = "rest and digest" = STYMULACJA trawienia (↑wydzielanie śliny, soku żołądkowego, trzustkowego, ↑perystaltyka, ↑przepływ krwi). Układ WSPÓŁCZULNY = "fight or flight" = HAMOWANIE trawienia (↓wydzielanie, ↓perystaltyka, ↑zwieracze, wazokonstrykcja). Opcja D = B (para stymuluje) + C (sympa hamuje) = PRAWDA!',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-548',
  text: 'Czynnik wewnętrzny (IF) jest:',
  options: [
    { id: 'a', text: 'Wydzielany przez komórki główne żołądka. Jest niezbędny dla prawidłowego wchłaniania witamin rozpuszczalnych w tłuszczach' },
    { id: 'b', text: 'Wydzielany przez komórki główne żołądka, ogranicza wchłanianie żelaza w żołądku, co uniemożliwia rozwój bakterii' },
    { id: 'c', text: 'Wydzielany przez komórki główne żołądka. Jest niezbędny dla prawidłowego wchłaniania witaminy B12' },
    { id: 'd', text: 'Wydzielany przez komórki okładzinowe żołądka. Jest niezbędny do prawidłowego wchłaniania witaminy B12' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'd',
  explanation: 'Czynnik wewnętrzny (intrinsic factor, IF) = glikoproteina z komórek OKŁADZINOWYCH (parietal cells) żołądka! Wiąże witaminę B12 (kobalamina) → kompleks IF-B12 wchłaniany w krętnic y (receptory cubilin). Brak IF (autoimmunizacja, gastrektomia) → niedokrwistość złośliwa (pernicious anemia). B12 = kofaktor syntezy DNA, mielinizacja.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-549',
  text: 'W jelicie grubym zachodzą cztery zasadnicze procesy. Spośród poniżej przedstawionych procesów wskaż prawidłowy zestaw: I. Wchłanianie zwrotne wody II. Wchłanianie aminokwasów, elektrolitów i witamin III. Magazynowanie i formowanie kału IV. Wytwarzanie niektórych witamin i związków toksycznych (np. amoniaku) V. Trawienie końcowe białek VI. Trawienie końcowe tłuszczów',
  options: [
    { id: 'a', text: 'I, II, IV' },
    { id: 'b', text: 'I, II, V' },
    { id: 'c', text: 'III, V, VI' },
    { id: 'd', text: 'II, V, VI' },
    { id: 'e', text: 'II, IV, VI' }
  ],
  correctOptionId: 'a',
  explanation: 'Jelito grube: I = wchłanianie wody (~1-2 L/dobę), II = elektrolity (Na⁺, Cl⁻, K⁺) + witaminy z bakterii (K, B12, biotyna), III = magazynowanie kału (odbytnica), IV = mikrobiota produkuje witaminy + fermentacja → SCFA + gazy + amoniak/indol (toksyczne). BRAK trawienia białek/tłuszczów (enzymów)! Proteazy/lipazy działają w jelicie cienkim.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-550',
  text: 'Kreatynina wydzielana jest do światła kanalika nerkowego na drodze:',
  options: [
    { id: 'a', text: 'Egzocytozy' },
    { id: 'b', text: 'Transportu biernego zgodnego z gradientem stężeń' },
    { id: 'c', text: 'Mechanizmu aktywnego o bezwzględnie ograniczonej najwyższej pojemności wydzielniczej' },
    { id: 'd', text: 'Antyportu (1 cząsteczka kreatyny wymieniana jest na 3 jony Na⁺)' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
  ],
  correctOptionId: 'c',
  explanation: 'Kreatynina = produkt rozpadu kreatyny mięśniowej, wydalana przez nerki. Głównie filtracja kłębuszkowa + WYDZIELANIE kanalikowe (kanalik bliższy) przez transportery organiczne kationów (OCT2, MATE). Transport aktywny, saturujący (ograniczona pojemność). Stałe wytwarzanie → stabilne stężenie osocza → marker GFR (klirens kreatyniny)!',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-551',
  text: 'Tworzenie się moczu w nerkach zależy od:',
  options: [
    { id: 'a', text: 'Optymalnego średniego ciśnienia tętniczego w naczyniach kłębuszków' },
    { id: 'b', text: 'Wazopresyny, mineralokortykoidów' },
    { id: 'c', text: 'Parathormonu i peptydu natriuretycznego' },
    { id: 'd', text: 'Wszystkie powyższe odpowiedzi są prawidłowe' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'd',
  explanation: 'Regulacja funkcji nerek = multihormonalna! Ciśnienie (~60 mmHg mean arterial = autoregulacja GFR), ADH (wazopresyna = reabsorpcja wody), aldosteron (↑Na⁺, ↓K⁺), PTH (↑Ca²⁺, ↓PO₄³⁻), ANP/BNP (peptydy natriuretyczne = ↑wydalanie Na⁺/wody). Wszystkie wpływają na objętość i skład moczu!',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-552',
  text: 'Klirens nerkowy przepływającej przez nerki substancji całkowicie wychwytywanej z osocza i wydalanej z moczem (np. kwasu para-aminohipurowego) pozwala na ocenę:',
  options: [
    { id: 'a', text: 'Całkowitego przepływu krwi przez nerki' },
    { id: 'b', text: 'Efektywnego przepływu osocza przez czynny miąższ nerkowy' },
    { id: 'c', text: 'Całkowitej resorpcji zwrotnej substancji wielkocząsteczkowych' },
    { id: 'd', text: 'Wszystkie stwierdzenia są prawidłowe' },
    { id: 'e', text: 'Żadne z powyższych stwierdzeń nie jest prawidłowe' }
  ],
  correctOptionId: 'b',
  explanation: 'PAH (kwas para-aminohipurowy) = złoty standard pomiaru RPF (renal plasma flow)! PAH jest prawie całkowicie usuwany z osocza w jednym przejściu (filtracja + wydzielanie kanalikowe = ~90% ekstakcja). Klirens PAH ≈ ERPF (effective RPF). RPF × hematokryt = RBF (renal blood flow). Nie całkowity (część krwi omija nefro ny), ale EFEKTYWNY przepływ!',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-553',
  text: 'Wzwód prącia zachodzi w następstwie rozkurczenia się tętniczek doprowadzających krew do ciał jamistych. Regulacja nerwowa tego procesu wiąże się z:',
  options: [
    { id: 'a', text: 'Pobudzeniem nerwów współczulnych w rogach bocznych segmentów krzyżowych rdzenia kręgowego' },
    { id: 'b', text: 'Pobudzeniem nerwów przywspółczulnych w rogach bocznych segmentów krzyżowych rdzenia kręgowego' },
    { id: 'c', text: 'Hamowaniem nerwów przywspółczulnych w rogach bocznych segmentów krzyżowych rdzenia kręgowego' },
    { id: 'd', text: 'Pobudzeniem nerwów przywspółczulnych w rogach tylnych segmentów krzyżowych rdzenia kręgowego' },
    { id: 'e', text: 'Żadna z powyższych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'b',
  explanation: 'Wzwód = PRZYWSPÓŁCZULNY (S2-S4, nervi erigentes/pelvic splanchnic nerves)! ACh i NO z zakończeń → wazodylatacja tętniczek ciał jamistych → napływ krwi → ucisk żył → turgescencja. Detumescencja = współczulny (noradrenalina → wazokonstrykcja). Mnemonik: Point (parasympatyczny) and Shoot (sympatyczny). Sildenafil (Viagra) = inhibitor PDE5, wzmacnia NO!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-554',
  text: 'Hipokaliemia oznacza:',
  options: [
    { id: 'a', text: 'Obniżenie stężenia jonów wapnia w osoczu poniżej 1 mmol/l' },
    { id: 'b', text: 'Obniżenie stężenia jonów wapnia w osoczu poniżej 2,5 mmol/l' },
    { id: 'c', text: 'Obniżenie stężenia jonów potasu poniżej 2 mmol/l' },
    { id: 'd', text: 'Obniżenie stężenia jonów potasu poniżej 4 mmol/l' },
    { id: 'e', text: 'Żadna z wyżej wymienionych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'e',
  explanation: 'Norma K⁺ = 3,5-5,0 mmol/L. Hipokaliemia <3,5 mmol/L (nie 2 ani 4!). Przyczyny: diuretyki, wymioty, biegunka, aldosteronizm. Objawy: osłabienie mięśni, arytmie (spłaszczenie T, U wave), zaparcia. Ciężka <2,5 mmol/L = groźne arytmie (torsades de pointes). Hiperkaliemia >5,5 mmol/L = też groźna (wysokie T, bradykardia).',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-555',
  text: 'Prepotencjał w komórkach węzła przedsionkowo-komorowego spowodowany jest głównie:',
  options: [
    { id: 'a', text: 'Dokomórkowym dopływem jonów sodu' },
    { id: 'b', text: 'Dokomórkowym dopływem jonów potasu' },
    { id: 'c', text: 'Odkomórkowym wypływem jonów wapnia' },
    { id: 'd', text: 'Dokomórkowym dopływem jonów wapnia' },
    { id: 'e', text: 'Żadna z wyżej wymienionych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'd',
  explanation: 'Prepotencjał (faza 4 w komórkach pacemaker AV) = powolna depolaryzacja prowadząca do progu. Mechanizm: "funny current" If (HCN channels = Na⁺ IN, aktywowane przez hiperpolaryzację) + spadek przewodności K⁺ + Ca²⁺ T-type (transient, niskoprogowy). W węźle AV dominuje Ca²⁺! To daje automatyzm = backup pacemaker (40-60/min) jeśli SA zawiedzie.',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-556',
  text: 'Wskaż stwierdzenie nieprawdziwe dotyczące komórek bodźcotwórczo-bodźcoprzewodzących w sercu:',
  options: [
    { id: 'a', text: 'Ich potencjał progowy wynosi około -40 mV' },
    { id: 'b', text: 'Ich potencjał spoczynkowy wynosi -65 mV' },
    { id: 'c', text: 'Zawierają w cytoplazmie duże ilości glikogenu' },
    { id: 'd', text: 'Są przekształconymi komórkami mięśniówki roboczej' },
    { id: 'e', text: 'Faza repolaryzacji spowodowana jest w nich przez odkomórkowy wypływ jonów potasu' }
  ],
  correctOptionId: 'b',
  explanation: 'FAŁSZ! Komórki pacemaker NIE mają stabilnego potencjału spoczynkowego (nie ma fazy 4 plateau jak w miocytach roboczych)! Maximum diastolic potential (MDP) węzła SA ≈ -60 mV, ale ciągle dryfuje w górę (prepotencjał) → próg -40 mV → PA. Prawda: glikogen (rezerwa energii), pochodzą z mięśniówki, K⁺ OUT = repolaryzacja.',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-557',
  text: 'Zawartość wody w organizmie kobiety w wieku lat 40 wynosi prawidłowo około:',
  options: [
    { id: 'a', text: '40%' },
    { id: 'b', text: '45%' },
    { id: 'c', text: '50%' },
    { id: 'd', text: '55%' },
    { id: 'e', text: '60%' }
  ],
  correctOptionId: 'c',
  explanation: 'Całkowita woda ciała (TBW): mężczyźni ~60%, kobiety ~50% (mniej przez więcej tkanki tłuszczowej). TBW spada z wiekiem (noworodek ~75%, starsze osoby ~45%). Podział: 2/3 ICF (wewnątrzkomórkowa), 1/3 ECF (zewnątrzkomórkowa: 3/4 płyn śródmiąższowy, 1/4 osocze). Woda = główny składnik organizmu!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-558',
  text: 'Wskaż stwierdzenie nieprawdziwe dotyczące pompy sodowo-potasowej:',
  options: [
    { id: 'a', text: 'Jest pompą elektrogenną' },
    { id: 'b', text: 'Podczas jednego obrotu transportuje trzy jony potasu do wnętrza komórki i dwa jony sodu na zewnątrz' },
    { id: 'c', text: 'Jej aktywność decyduje stężenie jonów potasu w płynie zewnątrzkomórkowym' },
    { id: 'd', text: 'Można zablokować jej działanie przy użyciu środków farmakologicznych' },
    { id: 'e', text: 'Wszystkie wyżej wymienione odpowiedzi są prawdziwe' }
  ],
  correctOptionId: 'b',
  explanation: 'BŁĄD w B! Pompa Na⁺/K⁺-ATPaza: 3 Na⁺ NA ZEWNĄTRZ (OUT), 2 K⁺ DO ŚRODKA (IN), nie odwrotnie! To tworzy gradient (Na⁺ wysoki na zewnątrz, K⁺ wysoki wewnątrz). Pompa = elektrogenna (netto 1+ na zewnątrz = hiperpolaryzuje). Aktywność regulowana przez [K⁺]out. Blokada: digoksyna, oubaina (glikozydy nasercowe). ~30% ATP mózgu/nerek idzie na tę pompę!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-559',
  text: 'Ciśnienie rozkurczowe w lewym przedsionku wynosi:',
  options: [
    { id: 'a', text: '0 mm Hg' },
    { id: 'b', text: '5 mm Hg' },
    { id: 'c', text: '10 mm Hg' },
    { id: 'd', text: '17 mm Hg' },
    { id: 'e', text: '25 mm Hg' }
  ],
  correctOptionId: 'c',
  explanation: 'Ciśnienie w lewym przedsionku 10 mm Hg, a w prawym mniejsze - 5 mm Hg. Oczywiście - zgodnie z wykładem 😃',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-560',
  text: 'Norma frakcji wyrzutowej lewej komory serca wynosi:',
  options: [
    { id: 'a', text: 'Powyżej 40%' },
    { id: 'b', text: 'Powyżej 45%' },
    { id: 'c', text: 'Powyżej 50%' },
    { id: 'd', text: 'Powyżej 60%' },
    { id: 'e', text: 'Powyżej 70%' }
  ],
  correctOptionId: 'c',
  explanation: 'Frakcja wyrzutowa (EF, ejection fraction) = (SV/EDV) × 100%. Norma: ≥50-55% (niektóre źródła: ≥55%). EDV ~120-140 mL, SV ~70 mL → EF ~55-60%. HFrEF (heart failure reduced EF) <40%, HFpEF (preserved) ≥50%. EF = kluczowy wskaźnik kurczliwości lewej komory, mierzony echo!',
  topic: 'S-6: Układ krążenia.'
},
// NOWE PYTANIA Z "POTWORA FRANKENSTEINA"

{
  id: 'physio-exam-567',
  text: 'Prawidłowa wartość ciśnienia osmotycznego osocza wynosi:',
  options: [
    { id: 'a', text: '150-300 mOsm/l' },
    { id: 'b', text: '285-450 mOsm/l' },
    { id: 'c', text: '150-450 mOsm/l' },
    { id: 'd', text: '135-145 mOsm/l' },
    { id: 'e', text: '285-300 mOsm/l' }
  ],
  correctOptionId: 'e',
  explanation: 'Osmolalność osocza = 285-295 mOsm/kg H₂O (≈ 285-300 mOsm/l). Główne składniki: 2×[Na⁺] + glukoza/18 + mocznik/6 ≈ 280-290. Hiperosmolarność >300 (odwodnienie, hiperglikemia), hipoosmolarność <280 (SIADH, dużo wody). Receptory osmotyczne w podwzgórzu wykrywają zmiany → ADH → regulacja!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-568',
  text: 'Prawidłowe stężenie jonów potasu w osoczu u dorosłego człowieka wynosi:',
  options: [
    { id: 'a', text: '3,5-5 mmol/l' },
    { id: 'b', text: '135-145 mmol/l' },
    { id: 'c', text: '98-108 mmol/l' },
    { id: 'd', text: '22-26 mmol/l' },
    { id: 'e', text: 'Żadna z wyżej wymienionych wartości nie jest prawidłowa' }
  ],
  correctOptionId: 'a',
  explanation: 'K⁺ osocza = 3,5-5,0 mmol/L (wąski zakres!). 98% K⁺ wewnątrzkomórkowe (~140 mmol/L), tylko 2% w ECF. 135-145 = Na⁺, 98-108 = Cl⁻, 22-26 = HCO₃⁻. Zaburzenia K⁺ = arytmie (QT, U wave), osłabienie mięśni. Regulacja: nerki (aldosteron), insulina, β-agonisty (shift do komórek).',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-569',
  text: 'Wskaż obszar, który nie wchodzi w zakres przestrzeni transcelularnej (przestrzeni trzeciej):',
  options: [
    { id: 'a', text: 'Płyn mózgowo-rdzeniowy' },
    { id: 'b', text: 'Płyn międzykomórkowy w tkance mięśniowej szkieletowej' },
    { id: 'c', text: 'Płyn wypełniający nasieniowody i przewody najądrza' },
    { id: 'd', text: 'Płyn w kaletkach maziowych' },
    { id: 'e', text: 'Płyn w przewodach wyprowadzających trzustki' }
  ],
  correctOptionId: 'b',
  explanation: 'Przestrzeń transcelularna = wyspecjalizowane kompartmenty oddzielone nabłonkiem (PMR, płyn śródgałkowy, wysiękowe, osierdziowe, opłucnowe, otrzewnowe, płyn stawowy, przewody żołądkowo-jelitowe/moczowo-płciowe). Płyn MIĘDZYKOMÓRKOWY (interstitial fluid) = część przestrzeni ZEWNĄTRZKOMÓRKOWEJ (ECF), NIE transcelularnej! To standardowy ISF mięśni.',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-570',
  text: 'Zawartość wody w organizmie dorosłej kobiety w porównaniu do dorosłego mężczyzny jest:',
  options: [
    { id: 'a', text: 'Większa, ze względu na mniejszą ilość tkanki mięśniowej' },
    { id: 'b', text: 'Mniejsza, ze względu na większą ilość tkanki tłuszczowej' },
    { id: 'c', text: 'Większa, ze względu na większą zawartość tkanki tłuszczowej' },
    { id: 'd', text: 'Mniejsza, ze względu na większą zawartość tkanki mięśniowej' },
    { id: 'e', text: 'Żadna z wyżej wymienionych odpowiedzi nie jest prawidłowa' }
  ],
  correctOptionId: 'b',
  explanation: 'Kobiety = ~50% wody (vs mężczyźni ~60%) przez WIĘCEJ tkanki tłuszczowej! Tłuszcz jest hydrofobowy (~10% wody), mięśnie są wodne (~75% wody). Kobiety mają więcej adipocytów (estrogeny), mniej masy mięśniowej → niższy % TBW. To ma znaczenie przy dawkowaniu leków rozpuszczalnych w wodzie!',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-571',
  text: 'W przewodnieniu hipertonicznym, po ustaleniu stanu równowagi:',
  options: [
    { id: 'a', text: 'Objętość przestrzeni wewnątrzkomórkowej jest zmniejszona, a zewnątrzkomórkowej zwiększona' },
    { id: 'b', text: 'Objętość przestrzeni wewnątrzkomórkowej i zewnątrzkomórkowej ulega zwiększeniu' },
    { id: 'c', text: 'Objętość przestrzeni wewnątrzkomórkowej się zwiększa, a zewnątrzkomórkowej ulega zmniejszeniu' },
    { id: 'd', text: 'Objętość przestrzeni wewnątrzkomórkowej się nie zmienia, a zewnątrzkomórkowej wzrasta' },
    { id: 'e', text: 'Objętość przestrzeni wewnątrzkomórkowej wzrasta, a zewnątrzkomórkowej się nie zmienia' }
  ],
  correctOptionId: 'a',
  explanation: 'Przewodnienie HIPERTONICZNE (np. infuzja NaCl 3%) = dodanie soli > wody → ↑osmolarność ECF → woda UCIEKA z komórek do ECF (osmoza!) → ICF↓, ECF↑. Komórki kurczą się (zwłaszcza mózg = groźne!). Odwrotnie: przewodnienie hipotoniczne (dużo wody) = ICF↑ (obrzęk komórek). Izotoniczne (0,9% NaCl) = tylko ECF↑.',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-572',
  text: 'Faza depolaryzacji w neuronie spowodowana jest dokomórkowym napływem jonów:',
  options: [
    { id: 'a', text: 'Chlorkowych' },
    { id: 'b', text: 'Sodowych' },
    { id: 'c', text: 'Potasowych' },
    { id: 'd', text: 'Wapniowych' },
    { id: 'e', text: 'Żadnych z wyżej wymienionych' }
  ],
  correctOptionId: 'b',
  explanation: 'Depolaryzacja PA w neuronie = Na⁺ IN przez voltage-gated kanały sodowe! Próg -55 mV → otwarcie → lawinowy napływ Na⁺ → +30 mV (overshoot). Ca²⁺ ważny w synapsach i niektórych neuronach (ośrodki rozrusznikowe), ale podstawowa depolaryzacja aksonu = SODU. K⁺ OUT = repolaryzacja.',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-573',
  text: 'Konflikt serologiczny między matką a płodem jest spowodowany tym, że:',
  options: [
    { id: 'a', text: 'Matka A Rh-, płód A Rh+' },
    { id: 'b', text: 'Matka B Rh+, płód B Rh+' },
    { id: 'c', text: 'Matka A Rh+, płód B Rh-' },
    { id: 'd', text: 'Matka B Rh+, płód A Rh+' },
    { id: 'e', text: 'Matka A Rh+, płód B Rh-' }
  ],
  correctOptionId: 'a',
  explanation: 'Choroba hemolityczna noworodka (HDN) = matka Rh- + płód Rh+! Podczas porodu (lub aborcji, amniopunkji) erytrocyty płodu Rh+ przechodzą do matki → matka tworzy anty-D przeciwciała → przy KOLEJNEJ ciąży przeciwciała IgG przechodzą przez łożysko → hemoliza krwinek płodu. Zapobieganie: RhoGAM (anty-D) po porodzie Rh+ dziecka. Niezgodność ABO też może, ale łagodniejsza.',
  topic: 'S-2: Homeostaza. Krew.'
},

{
  id: 'physio-exam-574',
  text: 'Refrakcja bezwzględna w mięśniówce roboczej komór serca człowieka trwa:',
  options: [
    { id: 'a', text: '1-2 ms' },
    { id: 'b', text: '15-20 ms' },
    { id: 'c', text: '100-200 ms' },
    { id: 'd', text: '250-300 ms' },
    { id: 'e', text: '350-450 ms' }
  ],
  correctOptionId: 'c',
  explanation: 'Okres refrakcji bezwzględnej (ARP) w komórach = ~100-200 ms, obejmuje fazę 0, 1, 2 i początek fazy 3 PA. To prawie cały skurcz mechaniczny! Kanały Na⁺ inaktywowane → niemożliwe wywołanie nowego PA = ochrona przed tężcem. Refrakcja względna (RRP) = faza 3 (repolaryzacja), można wywołać PA silniejszym bodźcem. Łącznie ~250-300 ms całkowity okres refrakcji.',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-575',
  text: 'Prawo Franka-Starlinga dotyczy:',
  options: [
    { id: 'a', text: 'Heterometrycznej autoregulacji siły skurczów serca' },
    { id: 'b', text: 'Homeometrycznej autoregulacji siły skurczów serca' },
    { id: 'c', text: 'Zależności pomiędzy częstością rytmu serca a siłą jego skurczów' },
    { id: 'd', text: 'Zależności pomiędzy obciążeniem następczym a siłą skurczów serca' },
    { id: 'e', text: 'Zależności pomiędzy obciążeniem wstępnym i następczym serca' }
  ],
  correctOptionId: 'a',
  explanation: 'Prawo Franka-Starlinga = HETEROMETRYCZNA autoregulacja (hetero = różna długość)! Więcej napełnienia (preload↑, EDV↑) → większe rozciągnięcie sarkomeru → optymalne nakładanie aktyny-miozyny → silniejszy skurcz. HOMEometryczna = bez zmiany długości (Anrep effect - zwiększona kurczliwość przy afterload↑). Częstość-kurczliwość = efekt Bowditcha (treppe). To intrinsic mechanism serca!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-576',
  text: 'Ciśnienie końcowo-rozkurczowe w lewej komorze serca dorosłego człowieka wynosi:',
  options: [
    { id: 'a', text: '5 mmHg' },
    { id: 'b', text: '10 mmHg' },
    { id: 'c', text: '15 mmHg' },
    { id: 'd', text: '20 mmHg' },
    { id: 'e', text: '25 mmHg' }
  ],
  correctOptionId: 'b',
  explanation: 'LVEDP (left ventricular end-diastolic pressure) = 8-12 mmHg (norma ~10 mmHg). To ciśnienie na końcu napełniania komory, przed skurczem. Odpowiada preload (rozciągnięcie). Wzrost LVEDP >15-18 mmHg = niewydolność serca (komora sztywna lub przeciążona objętościowo) → przekłada się na LA pressure → zastój w płucach!',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-577',
  text: 'Największe ciśnienie w lewej komorze serca generowane jest podczas:',
  options: [
    { id: 'a', text: 'Początkowego okresu skurczu izowolumetrycznego' },
    { id: 'b', text: 'Początkowego okresu skurczu izotonicznego' },
    { id: 'c', text: 'Końcowego okresu skurczu izowolumetrycznego' },
    { id: 'd', text: 'Końcowego okresu skurczu izotonicznego' },
    { id: 'e', text: 'Okresu protodiastolicznego' }
  ],
  correctOptionId: 'c',
  explanation: 'Maksymalne ciśnienie LV = KONIEC skurczu izowolumetrycznego / początek wyrzutu (peak systolic pressure ~120 mmHg)! Sekwencja: skurcz izowolumetryczny (wszystkie zastawki zamknięte, ciśnienie↑ do ~80 mmHg) → otwarcie aortalnej → wyrzut (ciśnienie peak ~120 mmHg) → zamknięcie aortalnej. Na końcu wyrzutu ciśnienie spada (opróżnianie komory).',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-578',
  text: 'Zwiększenie siły skurczów serca określane jest jako efekt:',
  options: [
    { id: 'a', text: 'Lusiotropowy dodatni' },
    { id: 'b', text: 'Dromotropowy dodatni' },
    { id: 'c', text: 'Ionotropowy dodatni' },
    { id: 'd', text: 'Batmotropowy dodatni' },
    { id: 'e', text: 'Inotropowy dodatni' }
  ],
  correctOptionId: 'e',
  explanation: 'INOtropowy (nie ionotropowy!) = SIŁA skurczu (contractility). Dodatni = ↑kurczliwość (katecholaminy, digoksyna, Ca²⁺), ujemny = ↓ (β-blokery). Lusiotropowy = ROZKURCZ (relaxation), dromotropowy = PRZEWODNICTWO, chronotropowy = CZĘSTOŚĆ, batmotropowy = POBUDLIWOŚĆ. Mnemonik: INO = siłA (biceps).',
  topic: 'S-6: Układ krążenia.'
},

{
  id: 'physio-exam-579',
  text: 'Pobudzenie mięśnia w odstępach czasu krótszych niż czas trwania pojedynczego skurczu to:',
  options: [
    { id: 'a', text: 'Sprzężenie mechaniczno-chemiczne' },
    { id: 'b', text: 'Sprzężenie elektro-mechaniczne' },
    { id: 'c', text: 'Skurcz tężcowy' },
    { id: 'd', text: 'Sprzężenie elektro-wydzielnicze' },
    { id: 'e', text: 'Skurcz naksotoniczny' }
  ],
  correctOptionId: 'c',
  explanation: 'Tężec (tetanus) = sumowanie skurczów gdy bodźce przychodzą szybciej niż mięsień zdąża się rozluźnić! Pojedynczy skurcz szkieletowy ~20-200 ms, częstość >20 Hz → skurcze nakładają się → tężec niezupełny (oscylacje) lub zupełny (>50 Hz, gładkie plateau max siły). Sprzężenie elektro-mechaniczne = ogólny proces PA → skurcz.',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-580',
  text: 'Receptory regulujące stopień napięcia mięśni szkieletowych znajdują się w:',
  options: [
    { id: 'a', text: 'Komórkach ekstrafuzalnych' },
    { id: 'b', text: 'Wrzecionkach nerwowo-mięśniowych' },
    { id: 'c', text: 'Neuronach alfa' },
    { id: 'd', text: 'Neuronach gamma' },
    { id: 'e', text: 'Stopkach końcowych' }
  ],
  correctOptionId: 'b',
  explanation: 'Wrzeciona mięśniowe (muscle spindles) = proprioceptory mierzące DŁUGOŚĆ mięśnia i szybkość rozciągania! Włókna intrafuzalne z zakończeniami pierścieniowo-spiralnymi (Ia, szybko adaptujące) i kwiatowymi (II, wolno). Aparaty ścięgniste Golgiego = NAPIĘCIE (tension). Neurony γ regulują czułość wrzecion, α = kontrakcja ekstrafuzalnych (roboczych).',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-581',
  text: 'Wskaż prawidłowe stwierdzenie w odniesieniu do mięśni gładkich wielojednostkowych:',
  options: [
    { id: 'a', text: 'Niezależne skurcze poszczególnych komórek' },
    { id: 'b', text: 'Przenoszenie pobudzenia z jednej komórki na drugą' },
    { id: 'c', text: 'Obecność połączeń szczelinowych' },
    { id: 'd', text: 'Tworzenie czynnościowego syncytium' },
    { id: 'e', text: 'Budują mięśniówkę pęcherza moczowego' }
  ],
  correctOptionId: 'a',
  explanation: 'Mięśnie gładkie WIELOJEDNOSTKOWE (multi-unit) = każda komórka niezależnie unerwiona, brak gap junctions, precyzyjna kontrola! Przykłady: tęczówka (źrenica), mięsień rzęskowy, naczynia duże, pilomotor (jeżenie włosów). TRZEWNE (single-unit/visceral) = syncytium, gap junctions, fale wolne, automatyzm (przewód pokarmowy, pęcherz, macica). Opcja A = wielojednostkowe!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-582',
  text: 'Funkcją troponiny I jest:',
  options: [
    { id: 'a', text: 'Łączenie się z tropomiozyną' },
    { id: 'b', text: 'Zasłanianie miejsc aktywnych na aktynie' },
    { id: 'c', text: 'Powinowactwo do Ca²⁺' },
    { id: 'd', text: 'A i C są prawidłowe' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'b',
  explanation: 'Troponina I (Inhibitory) = BLOKUJE wiązanie aktyny z miozyną w spoczynku! Przytrzymuje tropomiozynę na miejscach wiązania miozyny. Ca²⁺ + TnC → zmiana konformacji → TnI puszcza → tropomiozyna odsuwa się → miozyna łapie aktynę. TnT = wiąże tropomiozynę, TnC = wiąże Ca²⁺. TnI i TnT = markery zawału (troponiny kardialne)!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-583',
  text: 'Wskaż zdanie fałszywe dotyczące unerwienia mięśni szkieletowych:',
  options: [
    { id: 'a', text: 'Są unerwione ruchowo przez motoneurony alfa w bezpośrednim sąsiedztwie włókien mięśniowych rdzenia' },
    { id: 'b', text: 'Aksony motoneuronów alfa w bezpośrednim sąsiedztwie włókien mięśniowych tworzą złącze nerwowo-mięśniowe' },
    { id: 'c', text: 'Do mięśni szkieletowych docierają aksony motoneuronów gamma' },
    { id: 'd', text: 'Zadaniem motoneuronów gamma jest regulacja progu pobudliwości' },
    { id: 'e', text: 'Unerwienie ruchowe wrzeciona mięśniowego pochodzi z aksonów motoneuronów alfa' }
  ],
  correctOptionId: 'e',
  explanation: 'BŁĄD! Wrzeciona mięśniowe (włókna intrafuzalne) unerwione przez neurony GAMMA, NIE alfa! Neurony α = włókna ekstrafuzalne (robocze). Neurony γ (fusimotor) regulują napięcie wrzecion = czułość propriocepcji. Koaktywacja α-γ (α-γ coactivation) podczas ruchu zapobiega "rozstrojeniu" wrzecion. Opcja E = fałsz!',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-584',
  text: 'Praca mięśni szkieletowych w warunkach niedoboru tlenu:',
  options: [
    { id: 'a', text: 'Powoduje zwiększenie zawartości ATP w komórce' },
    { id: 'b', text: 'Wymaga uzyskania energii z procesu glikolizy tlenowej' },
    { id: 'c', text: 'Nie jest związana z procesem glikolizy tlenowej' },
    { id: 'd', text: 'Wymaga zamiany glukozy w mleczan' },
    { id: 'e', text: 'Żadne z powyższych' }
  ],
  correctOptionId: 'd',
  explanation: 'Hipoksja w mięśniach = glikoliza BEZTLENOWA! Glukoza → pirogronian → MLECZAN (bez O₂). 2 ATP/glukoza (vs 36-38 w tlenowej). Mleczan obniża pH = zmęczenie (hamowanie fosfofruktokinazy, kurczliwości). ATP spada (nie rośnie!). Glikoliza TLENOWA wymaga O₂ (cykl Krebsa, łańcuch oddechowy). Krótkoterminowo: fosfokreatyna → ATP.',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-585',
  text: 'Fizjologiczne skurcze mięśni szkieletowych w organizmie są skurczami:',
  options: [
    { id: 'a', text: 'Pojedynczymi izometrycznymi' },
    { id: 'b', text: 'Pojedynczymi izotoniczymi' },
    { id: 'c', text: 'Tężcowymi izometrycznymi' },
    { id: 'd', text: 'Tężcowymi anizotoniczymi' },
    { id: 'e', text: 'Naprzemiennymi izometrycznymi i izotoniczymi' }
  ],
  correctOptionId: 'd',
  explanation: 'Fizjologiczne skurcze = TĘŻCOWE (sumowanie z CNS, ~30-50 Hz) + ANIZOTONICZNE (zmienna długość i napięcie podczas ruchu)! Izometryczny = stała długość, zmienne napięcie (trzymanie ciężaru). Iztoniczny = stałe napięcie, zmiana długości (ideał teoretyczny). W rzeczywistości: mieszane (anizotoniczne/auxotoniczne) - i długość i napięcie się zmieniają podczas codziennych ruchów.',
  topic: 'S-1: Pobudliwość. Mięśnie.'
},

{
  id: 'physio-exam-586',
  text: 'Hormony mogą działać na komórki sąsiednie. Jest to działanie:',
  options: [
    { id: 'a', text: 'Autokrynne' },
    { id: 'b', text: 'Parakrynne' },
    { id: 'c', text: 'Endokrynne' },
    { id: 'd', text: 'Neuroendokrynne' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'b',
  explanation: 'Typy sygnalizacji: AUTOkrynna = na samą siebie (IL-2 w limfocytach T), PARAkrynna = na komórki SĄSIEDNIE (histamina, prostaglandyny - dyfuzja lokalna), ENDOkrynna = przez KREW na odległe narządy (insulina, kortyzol), NEUROendokrynna = neuron wydziela hormon do krwi (ADH, oksytocyna). Parakrynna = short-distance, endokrynna = long-distance!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-587',
  text: 'Gruczołem docelowym dla hormonu luteinizującego jest:',
  options: [
    { id: 'a', text: 'Kora nadnerczy' },
    { id: 'b', text: 'Jajnik, jądro' },
    { id: 'c', text: 'Tarczyca' },
    { id: 'd', text: 'Brak gruczołu docelowego' },
    { id: 'e', text: 'Odpowiedzi A, B, C są prawidłowe' }
  ],
  correctOptionId: 'b',
  explanation: 'LH (luteinizing hormone) = gonadotropina działająca na GONADY! Kobiety: LH peak → owulacja, potem LH podtrzymuje ciałko żółte (progesteron). Mężczyźni: LH stymuluje komórki Leydiga w jądrach → testosteron. FSH + LH = para kontrolująca rozród. Tarczyca = TSH, nadnercza = ACTH. Gonady = cel dla LH i FSH!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-588',
  text: 'Wydzielanie ACTH jest stymulowane przez:',
  options: [
    { id: 'a', text: 'Hipoglikemię' },
    { id: 'b', text: 'Ból' },
    { id: 'c', text: 'Gorączkę' },
    { id: 'd', text: 'Uraz' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
  ],
  correctOptionId: 'e',
  explanation: 'ACTH ↑ przy STRESIE (fizycznym i psychicznym)! Hipoglikemia, ból, trauma, gorączka, infekcja, chirurgia → CRH z podwzgórza → ACTH z przysadki → kortyzol z nadnerczy. To oś HPA (hypothalamic-pituitary-adrenal) w akcji. Kortyzol mobilizuje energię, tłumi zapalenie, podwyższa BP. Wszystkie wymienione bodźce = ACTH↑!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-589',
  text: 'Efekty działania progesteronu to:',
  options: [
    { id: 'a', text: 'Wzrost czynności skurczowej macicy' },
    { id: 'b', text: 'Obniżenie temperatury ciała' },
    { id: 'c', text: 'Wydzielanie rzadkiego śluzu szyjkowego' },
    { id: 'd', text: 'Hamowanie wydzielania GnRH' },
    { id: 'e', text: 'Wszystkie odpowiedzi są prawidłowe' }
  ],
  correctOptionId: 'd',
  explanation: 'Progesteron = hormon ciąży! Efekty: HAMOWANIE skurczów macicy (utrzymanie ciąży), WZROST temp. ciała (+0,5°C w fazie lutealnej), GĘSTY śluz szyjkowy (nieprzenikalny dla plemników), feedback UJEMNY na GnRH/LH (hamowanie owulacji). Odpowiedź D prawidłowa - reszta odwrotnie! Progesteron + estrogeny = pigułki antykoncepcyjne (blokują GnRH).',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-590',
  text: 'Czynnikiem, który nie powoduje zwiększenia wydzielania hormonów gruczołu tarczowego jest:',
  options: [
    { id: 'a', text: 'Hormon tyreotropowy TSH' },
    { id: 'b', text: 'Długotrwały wzrost średniej temperatury otoczenia' },
    { id: 'c', text: 'Wazopresyna' },
    { id: 'd', text: 'Podwzgórzowy hormon uwalniający hormon tyreotropowy (TRH)' },
    { id: 'e', text: 'Zimno' }
  ],
  correctOptionId: 'b',
  explanation: 'Tarczyca ↑ przez: TSH (główny), TRH (z podwzgórza), ZIMNO (termogeneza adaptacyjna u niemowląt i zwierząt). CIEPŁO/wysoka temp. długotrwała → HAMOWANIE tarczycy (mniejsze zapotrzebowanie na termogenezę). Wazopresyna (ADH) ma minimalny wpływ bezpośredni, ale może modulować TRH. Odpowiedź B = nie stymuluje, wręcz hamuje!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-591',
  text: 'Przestrzeń martwa anatomiczna stanowi:',
  options: [
    { id: 'a', text: '450 ml' },
    { id: 'b', text: '350 ml' },
    { id: 'c', text: '250 ml' },
    { id: 'd', text: '150 ml' },
    { id: 'e', text: '50 ml' }
  ],
  correctOptionId: 'd',
  explanation: 'Anatomical dead space = drogi oddechowe NIE biorące udziału w wymianie gazowej (nos, gardło, tchawica, oskrzela do oskrzelików końcowych) ≈ 150 mL (~2 mL/kg). VD/VT (dead space fraction) = ~30% objętości oddechowej (VT ~500 mL). Martwa przestrzeń fizjologiczna = anatomiczna + pęcherzyki niewentylowane. Alveolar ventilation = (VT - VD) × RR!',
  topic: 'S-5: Układ oddechowy.'
},

{
  id: 'physio-exam-592',
  text: 'Wchłanianie wody zachodzi:',
  options: [
    { id: 'a', text: 'W obrębie kanalików bliższych pod wpływem wazopresyny' },
    { id: 'b', text: 'W kanalikach dalszych i zbiorczych pod wpływem wazopresyny' },
    { id: 'c', text: 'W części zstępującej pętli nefronu pod wpływem wazopresyny' },
    { id: 'd', text: 'W części wstępującej pętli nefronu bez udziału wazopresyny' },
    { id: 'e', text: 'W części wstępującej pętli nefronu pod wpływem wazopresyny' }
  ],
  correctOptionId: 'b',
  explanation: 'ADH (wazopresyna) działa na kanalik DYSTALNY i ZBIORCZY (receptory V2 → akwaporyny AQP2 → reabsorpcja wody)! Kanalik BLIŻSZY reabsorbuje ~65% wody KONSTYTUTYWNIE (bez ADH, przez AQP1). Ramię ZSTĘPUJĄCE pętli Henle = przepuszczalne dla wody (bez ADH), WSTĘPUJĄCE = nieprzepuszczalne (pompuje NaCl). ADH = regulacja w dystalnych segmentach!',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-593',
  text: 'Najwyższe ciśnienie osmotyczne w pętli nefronu występuje:',
  options: [
    { id: 'a', text: 'Na ramieniu zstępującym w części korowej' },
    { id: 'b', text: 'Na ramieniu zstępującym w części rdzeniowej' },
    { id: 'c', text: 'W miejscu zagięcia pętli' },
    { id: 'd', text: 'Na ramieniu wstępującym w części rdzeniowej' },
    { id: 'e', text: 'Na ramieniu wstępującym w części korowej nerki' }
  ],
  correctOptionId: 'c',
  explanation: 'Maksymalna osmolarność = SZCZYT (zagięcie) pętli Henle w RDZENIU nerki (~1200 mOsm/kg przy max ADH, ~600 mOsm/kg bez)! Mechanizm przeciwprądowy: ramię wstępujące pompuje NaCl → rdzeń hiperosmolarny → ramię zstępujące traci wodę (osmoza) → mocz koncentruje się schodząc w dół. Gradient korowo-rdzeniony: 300 → 1200 mOsm/kg.',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-594',
  text: 'Wskaż błąd w opisie odruchu erekcji:',
  options: [
    { id: 'a', text: 'Stymulowany przez układ współczulny' },
    { id: 'b', text: 'Ośrodek znajduje się w rogach bocznych rdzenia kręgowego (S2-S4)' },
    { id: 'c', text: 'Polega na wypełnianiu krwią jamiszczyzn ciała gąbczastego prącia' },
    { id: 'd', text: 'Hamowany jest przez impulsację współczulną' },
    { id: 'e', text: 'Wypełnianie krwią ciał jamistych związane jest ze skurczem mięśni opuszkow-jamistego i kulszowo-jamistego' }
  ],
  correctOptionId: 'a',
  explanation: 'BŁĄD! Wzwód = PRZYWSPÓŁCZULNY (S2-S4, nn. erigentes), NIE współczulny! Parasympatyczny: ACh + NO → rozkurcz tętniczek → napływ krwi do ciał jamistych → kompresja żył odpływowych → turgescencja. Współczulny = DETUMESCENCJA (koniec erekcji). Mięśnie bulbocavernosus i ischiocavernosus = skurcz dla ultra-sztywności (rigid erection phase).',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-595',
  text: 'Pęcherzyk jajnikowy dojrzały powstaje w fazie:',
  options: [
    { id: 'a', text: 'Krwawienia miesiączkowego' },
    { id: 'b', text: 'Folikularnej' },
    { id: 'c', text: 'Owulacyjnej' },
    { id: 'd', text: 'Lutealnej' },
    { id: 'e', text: 'Sekrecyjnej' }
  ],
  correctOptionId: 'b',
  explanation: 'Cykl jajnikowy: FAZA FOLIKULARNA (dni 1-14) = dojrzewanie pęcherzyka Graafa pod wpływem FSH → OWULACJA (dzień 14, LH surge) → FAZA LUTEALNA (14-28, ciałko żółte produkuje progesteron). Cykl maciczny: menstruacja (dni 1-5), faza PROLIFERACYJNA (= folikularna, estrogeny), faza SEKRECYJNA (= lutealna, progesteron). Pęcherzyk dojrzały (Graafian follicle) = koniec fazy folikularnej!',
  topic: 'S-9: Układ wewnątrzwydzielniczy i rozrodczy.'
},

{
  id: 'physio-exam-596',
  text: 'Trawienie węglowodanów rozpoczyna się w:',
  options: [
    { id: 'a', text: 'Jamie ustnej' },
    { id: 'b', text: 'Żołądku' },
    { id: 'c', text: 'Dwunastnicy' },
    { id: 'd', text: 'Jelicie czczym' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'a',
  explanation: 'Trawienie węglowodanów START = JAMA USTNA! Amylaza ślinowa (ptyalina) rozkłada skrobię → maltoza + dekstryny. Działa w pH ~7, inaktywowana w żołądku (pH <4). Główne trawienie: amylaza trzustkowa w dwunastnicy. Maltaza, sukraza, laktaza w szczoteczce jelita cienkiego → monosacharydy (glukoza, fruktoza, galaktoza) → wchłanianie przez SGLT1/GLUT5.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-597',
  text: 'Wskaż zdanie fałszywe dotyczące jelita grubego:',
  options: [
    { id: 'a', text: 'Jony sodu są aktywnie wchłaniane w kolonocytach' },
    { id: 'b', text: 'Absorpcję sodu w jelicie grubym pobudza aldosteron' },
    { id: 'c', text: 'Wchłanianie jonów chlorkowych w jelicie grubym odbywa się z jednoczesną wymianą na jony wodorowęglanowe' },
    { id: 'd', text: 'Jony wodorowęglanowe neutralizują kwaśną treść jelitową powstającą w procesie fermentacji bakteryjnej' },
    { id: 'e', text: 'Wydzielanie wody w jelicie grubym jest bardzo intensywne i możliwe dzięki wytworzeniu gradientu osmotycznego wynikającego z aktywnego transportu jonów sodowych do światła jelita' }
  ],
  correctOptionId: 'e',
  explanation: 'FAŁSZ! Jelito grube WCHŁANIA wodę (1-2 L/dobę), nie wydziela intensywnie! Na⁺ pompowany DO komórek (reabsorpcja, stymulowana aldosteronem) → woda podąża osmotycznie → zagęszczenie kału. Cl⁻/HCO₃⁻ exchanger (antyport) = Cl⁻ IN, HCO₃⁻ OUT (neutralizacja SCFA z fermentacji bakteryjnej). Biegunka = zaburzenie reabsorpcji wody!',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-598',
  text: 'Komórki enterochromafinopodobne (ECL) żołądka uwalniają:',
  options: [
    { id: 'a', text: 'Serotoninę' },
    { id: 'b', text: 'Motylinę' },
    { id: 'c', text: 'Grelinę' },
    { id: 'd', text: 'Histaminę' },
    { id: 'e', text: 'Somatostatynę' }
  ],
  correctOptionId: 'd',
  explanation: 'Komórki ECL (enterochromaffin-like) w błonie śluzowej żołądka wydzielają HISTAMINĘ! Gastryna stymuluje ECL → histamina → receptory H2 na komórkach okładzinowych → ↑wydzielanie HCl. Inhibitory pompy protonowej (PPI) blokują H⁺/K⁺-ATPazę, antagoniści H2 (ranitydyna) blokują receptory. Serotonina = komórki EC (enterochromaffine), grelina = komórki P/D1 żołądka.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-599',
  text: 'Wskaż zdanie błędne opisujące funkcje cholecystokininy (CCK):',
  options: [
    { id: 'a', text: 'Indukuje skurcz pęcherzyka żółciowego i rozkurcz zwieracza Oddiego' },
    { id: 'b', text: 'Wzmaga perystaltykę jelit' },
    { id: 'c', text: 'CCK zmniejsza wydzielanie glukagonu' },
    { id: 'd', text: 'Wzmaga wydzielanie soku trzustkowego' },
    { id: 'e', text: 'Hamuje perystaltykę żołądka' }
  ],
  correctOptionId: 'c',
  explanation: 'CCK z komórek I dwunastnicy (bodziec: tłuszcze, białka). Efekty: skurcz pęcherzyka + rozkurcz zwieracza Oddiego (uwolnienie żółci), stymulacja wydzielania enzymów trzustkowych, hamowanie opróżniania żołądka, nasycenie (CCK receptory w mózgu), wzrost perystaltyki jelit. CCK NIE zmniejsza glukagonu - wręcz może go lekko zwiększać! Odpowiedź C = fałsz.',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-600',
  text: 'Triacyloglicerole i cholesterol transportowane są z jelita do osocza w postaci:',
  options: [
    { id: 'a', text: 'Lipoprotein VLDL' },
    { id: 'b', text: 'Chylomikronów' },
    { id: 'c', text: 'Lipoprotein LDL' },
    { id: 'd', text: 'Lipoprotein HDL' },
    { id: 'e', text: 'Lipoprotein VLDL i LDL' }
  ],
  correctOptionId: 'b',
  explanation: 'CHYLOMIKRONY = transport tłuszczów DIETETYCZNYCH z jelita! Enterocyty resyntezują TG z monoglicerydów + FFA → pakowanie z apo B-48, cholesterolem → chylomikrony → naczynia limfatyczne (mleczne) → przewód piersiowy → krew. VLDL = TG endogenne z wątroby, LDL = produkty VLDL (cholesterol), HDL = odwrotny transport cholesterolu. Chylo = z jedzenia!',
  topic: 'S-8: Układ pokarmowy.'
},

{
  id: 'physio-exam-601',
  text: 'Hamowanie presynaptyczne jest charakterystyczne dla synaps:',
  options: [
    { id: 'a', text: 'Aksono-dendrytycznych' },
    { id: 'b', text: 'Aksono-somatycznych' },
    { id: 'c', text: 'Aksono-aksonalnych' },
    { id: 'd', text: 'Dendrytyczno-dendrytycznych' },
    { id: 'e', text: 'Brak prawidłowej odpowiedzi' }
  ],
  correctOptionId: 'c',
  explanation: 'Hamowanie PREsynaptyczne = synapsa AKSONO-AKSONALNA (axo-axonic)! Interneuron hamujący tworzy synapsę na zakończeniu aksonu neuronu wzbudzającego → GABA/glicyna → ↓Ca²⁺ napływ → mniej neurotransmitera uwolnionego → słabszy EPSP w neuronie postsynaptycznym. Hamowanie POSTsynaptyczne = synapsa na dendrytach/somie → IPSP (hiperpolaryzacja). Presynaptyczne = redukcja sygnału u źródła!',
  topic: 'S-3: Układ nerwowy.'
},

{
  id: 'physio-exam-602',
  text: 'Podczas spokojnego oddychania ciśnienie wewnątrz jamy opłucnowej jest:',
  options: [
    { id: 'a', text: 'Dodatnie przy wdechu, ujemne przy wydechu' },
    { id: 'b', text: 'Ujemne przy wdechu, dodatnie przy wydechu' },
    { id: 'c', text: 'Zawsze dodatnie' },
    { id: 'd', text: 'Zawsze ujemne' },
    { id: 'e', text: 'Żadna odpowiedź nie jest prawdziwa' }
  ],
  correctOptionId: 'd',
  explanation: 'Ciśnienie śródopłucnowe (intrapleural) = ZAWSZE UJEMNE! Spoczynek końcowowydechowy (FRC): -5 cmH₂O, wdech -8 cmH₂O (bardziej ujemne, rozciąganie płuc). Ujemne ciśnienie = elastic recoil płuc (chcą się zapadnąć) vs klatka (chce się rozszerzyć). Odma opłucnowa (pneumothorax) = powietrze w jamie → ciśnienie = 0 → zapadnięcie płuca!',
  topic: 'S-5: Układ oddechowy.'
},

{
  id: 'physio-exam-603',
  text: 'Spokojny wydech:',
  options: [
    { id: 'a', text: 'Jest aktem biernym' },
    { id: 'b', text: 'Wymaga użycia mięśni międzyżebrowych zewnętrznych' },
    { id: 'c', text: 'Wymaga użycia mięśni międzyżebrowych wewnętrznych' },
    { id: 'd', text: 'Wymaga użycia mięśni międzyżebrowych i przepony' },
    { id: 'e', text: 'Wymaga użycia mięśni prostych brzucha' }
  ],
  correctOptionId: 'a',
  explanation: 'Spokojny wydech = PASYWNY! Elastic recoil płuc + powrót klatki piersiowej do pozycji spoczynkowej = wystarczy. BRAK pracy mięśniowej. Wdech = aktywny (przepona + mm. międzyżebrowe zewnętrzne). Wydech FORSOWNY = aktywny (mm. międzyżebrowe wewnętrzne, proste brzucha, skośne) - np. przy ćwiczeniach, kaszlu, mówieniu.',
  topic: 'S-5: Układ oddechowy.'
},

{
  id: 'physio-exam-604',
  text: 'W ramieniu zstępującym pętli Henle:',
  options: [
    { id: 'a', text: 'Ciśnienie osmotyczne maleje osiągając minimum w miejscu zagięcia' },
    { id: 'b', text: 'Następuje zwrotne wchłanianie wody' },
    { id: 'c', text: 'Następuje zwrotne wchłanianie sodu' },
    { id: 'd', text: 'Następuje zwrotne wchłanianie mocznika' },
    { id: 'e', text: 'Ramię to jest nieprzepuszczalne dla wody' }
  ],
  correctOptionId: 'b',
  explanation: 'Ramię ZSTĘPUJĄCE = przepuszczalne dla WODY (AQP1), nieprzepuszczalne dla NaCl! Woda wychodzi osmotycznie (rdzeń hiperosmolarny) → mocz koncentruje się schodząc (300 → 1200 mOsm/kg). Ramię WSTĘPUJĄCE = przepuszczalne dla NaCl (pompuje aktywnie), nieprzepuszczalne dla wody. Mocznik częściowo recyrkuluje (UT-A2). Przeciwprąd = woda OUT w zstępującym, sól OUT we wstępującym!',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-605',
  text: 'Zwiększone wydalanie moczu po spożyciu substancji nie wchłaniających się w kanalikach nerkowych to:',
  options: [
    { id: 'a', text: 'Diureza wodna' },
    { id: 'b', text: 'Diureza osmotyczna' },
    { id: 'c', text: 'Moczówka prosta' },
    { id: 'd', text: 'Klirens' },
    { id: 'e', text: 'Wzmacniacz przeciwprądowy' }
  ],
  correctOptionId: 'b',
  explanation: 'Diureza OSMOTYCZNA = substancje niewchłanialne (glukoza >180 mg/dL, mannitol, mocznik) w kanalikach "ciągną" wodę osmotycznie → wielomocz! Cukrzyca → glukozuria → poliuria. Diureza WODNA = duża ilość wypitej wody → ↓ADH → rozcieńczony mocz. Diabetes insipidus (moczówka prosta) = brak ADH lub oporność na ADH → poliuria (do 20 L/dobę!).',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-606',
  text: 'Przedsionkowe peptydy natriuretyczne:',
  options: [
    { id: 'a', text: 'Zmniejszają wydalanie z moczem sodu i wody' },
    { id: 'b', text: 'Obniżają ciśnienie tętnicze krwi' },
    { id: 'c', text: 'Zwiększają wydalanie jonów wapniowych' },
    { id: 'd', text: 'Zwiększają utratę glukozy przez nerki' },
    { id: 'e', text: 'Stymulują wydzielanie reniny przez nerki' }
  ],
  correctOptionId: 'b',
  explanation: 'ANP (atrial natriuretic peptide) z przedsionków serca (rozciągnięcie → nadciśnienie, hypervolemia). BNP (brain NP) z komór. Efekty: ↑wydalanie Na⁺ i wody (natriureza, diureza), ↓renina, ↓aldosteron, ↓ADH, wazodilatacja → ↓BP! To przeciwwaga dla RAA. Nie wpływa na Ca²⁺ ani glukozę. Odpowiedź B = obniżają BP!',
  topic: 'S-7: Układ wydalniczy.'
},

{
  id: 'physio-exam-607',
  text: 'Skurcz tętniczki doprowadzającej powoduje:',
  options: [
    { id: 'a', text: 'Zmniejszenie ciśnebyienia hydraulicznego w naczyniach kłębuszka, zmniejszenie przepływu osocza przez kłębuszek i zmniejszenie filtracji' },
    { id: 'b', text: 'Zwiększenie ciśnienia hydraulicznego w naczyniach kłębuszka, zmniejszenie przepływu osocza przez kłębuszek i zmniejszenie filtracji' },
    { id: 'c', text: 'Zmniejszenie ciśnienia hydraulicznego w naczyniach kłębuszka, zwiększenie przepływu osocza przez kłębuszek i zwiększenie filtracji' },
    { id: 'd', text: 'Zwiększenie ciśnienia hydraulicznego w naczyniach kłębuszka, zwiększenie przepływu osocza przez kłębuszek i zwiększenie filtracji' },
    { id: 'e', text: 'Zmniejszenie ciśnienia hydraulicznego w naczyniach kłębuszka, zwiększenie przepływu osocza przez kłębuszek i zmniejszenie filtracji' }
  ],
  correctOptionId: 'a',
  explanation: 'Skurcz tętniczki DOPROWADZAJĄCEJ (afferent arteriole) = ↑opór przed kłębuszkiem → ↓ciśnienie kłębuszkowe, ↓przepływ osocza, ↓GFR! To jak przyciskanie węża przed ogrodem - spada ciśnienie i przepływ. Skurcz tętniczki ODPROWADZAJĄCEJ (efferent) = ↑ciśnienie kłębuszkowe (krew uwięziona), ↓przepływ, GFR początkowo ↑ potem ↓. Autoregulacja GFR = balans afferent/efferent!',
  topic: 'S-7: Układ wydalniczy.'
},
];

// =============================================================================
// EXPORTED POOLS
// =============================================================================

// Baza Klasyczna (egzaminacyjne + ćwiczeniowe)
export const PHYSIO_EXAM_POOL: Question[] = [...PHYSIO_EXAM_QUESTIONS, ...PHYSIO_EXAM_QUESTIONS_EXTRA];
export const PHYSIO_CLASS_POOL: Question[] = PHYSIO_CLASS_QUESTIONS;
export const PHYSIO_ALL_POOL: Question[] = [...PHYSIO_EXAM_QUESTIONS, ...PHYSIO_EXAM_QUESTIONS_EXTRA, ...PHYSIO_CLASS_QUESTIONS];

// Baza VALKYRIA (nowe pytania od Zenit Labs) - importowane z physiodb_valkyria.ts
export const PHYSIO_VALKYRIA_POOL: Question[] = PHYSIO_VALKYRIA_QUESTIONS.map(q => ({
  ...q,
  subject: 'physiology' as Subject,
}));

export default PHYSIO_VALKYRIA_QUESTIONS;

// =============================================================================
// SCOPE FILTERING HELPER
// =============================================================================

export const getPhysioQuestionsByScope = (
  questions: Question[],
  scopeCode: string
): Question[] => {
  if (scopeCode === 'ALL') return questions;
  
  // Extract the code from scope (e.g., 'PHYSIO_S1' -> 'S-1')
  const codeMatch = scopeCode.match(/PHYSIO_(\w+)/);
  if (!codeMatch) return questions;
  
  const code = codeMatch[1].replace('_', '-'); // S1 -> S-1, CX stays CX
  
  return questions.filter(q => {
    if (!q.topic) return false;
    // Match topics that start with the code
    return q.topic.startsWith(code) || q.topic.startsWith(`${code}:`);
  });
};
