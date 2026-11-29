// data/year1/biofizyka_static.ts
// Biofizyka questions for Year 1 - SUM Zabrze 2025/2026
// UWAGA: Pytania mają 4 warianty odpowiedzi (A, B, C, D)

import { Question } from '../../types';

// ===========================================
// ⚡ BIOFIZYKA - KODY TEMATÓW
// ===========================================

export const BIOFIZ_CW_CODES: Record<string, string> = {
  'C-1': 'Podstawy fizyczne biospektroskopii (widma absorpcyjne, stężenia roztworów)',
  'C-2': 'Optyczne metody badań cieczy (refrakcja, polaryzacja, skręcalność)',
  'C-3': 'Podstawy bioreologii (wiskozymetria, lepkość cieczy)',
  'C-4': 'Biomechanika (sprężystość tkanek, dźwignie szkieletowe)',
};

export const BIOFIZ_SEM_CODES: Record<string, string> = {
  'S-1': 'Promieniowanie jonizujące, dozymetria i ochrona radiologiczna',
  'S-2': 'Promieniowanie niejonizujące, lasery, obrazowanie RTG',
  'S-3': 'Bioakustyka, słuch i fizyczne podstawy ultrasonografii (USG)',
};

export const BIOFIZ_LECTURE_CODES: Record<string, string> = {
  'W-1': 'Błędy pomiarowe',
  'W-3': 'Ultrasonografia',
  'W-4': 'Rentgenowska tomografia komputerowa',
  'W-5': 'Tomografia NMR - konspekt',
};

export const BIOFIZYKA_TOPIC_EXPLANATIONS: Record<string, string> = {
  'C-1': 'Biospektroskopia – widma absorpcyjne, prawo Lamberta-Beera, stężenie roztworów, absorbancja, transmitancja.',
  'C-2': 'Optyka cieczy – refrakcja (załamanie światła), polaryzacja, skręcalność właściwa, polarymetr, refraktometr.',
  'C-3': 'Bioreologia – lepkość cieczy (newtonowskie/nienewtonowskie), wiskozymetria, równanie Poiseuille, hemodynamika.',
  'C-4': 'Biomechanika – prawo Hooke\'a, moduł Younga, sprężystość tkanek, dźwignie I/II/III rodzaju, momenty sił.',
  'S-1': 'Promieniowanie jonizujące – rodzaje (α, β, γ, X), dawki (pochłonięta, równoważna, efektywna), dozymetria, ochrona radiologiczna.',
  'S-2': 'Promieniowanie niejonizujące – UV, IR, mikrofale, lasery (rodzaje, zastosowania medyczne), obrazowanie RTG, kontrast.',
  'S-3': 'Bioakustyka – fale dźwiękowe, słuch (budowa ucha, audiometria), ultradźwięki, efekt Dopplera, USG.',
  'W-1': 'Błędy pomiarowe – błąd systematyczny vs przypadkowy, niepewność standardowa, rozkład Gaussa, odchylenie standardowe, propagacja niepewności.',
  'W-3': 'Ultrasonografia – generowanie ultradźwięków (efekt piezoelektryczny), impedancja akustyczna, odbicie, rozproszenie.',
  'W-4': 'Tomografia CT – zasada działania, jednostki Hounsfielda, okno tkanek miękkich/kostne, rekonstrukcja obrazu.',
  'W-5': 'Tomografia NMR (MRI) – rezonans magnetyczny, precesja, czasy relaksacji T1/T2, sekwencje obrazowania.',
};

// C-1: 43 pytań
export const BIOFIZ_C1_QUESTIONS: Question[] = [
  {
    id: 'biofiz-c1-001',
    text: 'Zdolność rozdzielcza mikroskopu zależy od',
    options: [
      { id: 'A', text: 'długości tubusa i długości fali oświetlającej preparat' },
      { id: 'B', text: 'ogniskowych okularu i obiektywu' },
      { id: 'C', text: 'apertury numerycznej obiektywu i długości tubusa' },
      { id: 'D', text: 'długości fali oświetlającej preparat i współczynnika załamania ośrodka przed mikroskopem Teoria zdolności rozdzielczej przyrządów optycznych, rozwinięta przez Abbego i Strutta wykazała, że zdolność rozdzielcza mikroskopu optycznego zależy od długości fali świetlnej, współczynnika załamania światła i apertury soczewki.' }
    ],
    correctOptionId: 'D',
    explanation: 'Zdolnosc rozdzielcza mikroskopu zalezy od dlugosci fali oswietlajacej preparat i wspolczynnika zalamania osrodka przed obiektywem. Wzor Abbego: d = lambda/(2*n*sin(u)), gdzie n*sin(u) to apertura numeryczna.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-002',
    text: 'Odwrotność najmniejszego kąta, pod jakim widziane są ze źrenicy wyjściowej oka osobno obrazy dwóch punktów nazwiemy',
    options: [
      { id: 'A', text: 'zdolnością skupiającą oka' },
      { id: 'B', text: 'refrakcją oka' },
      { id: 'C', text: 'zdolnością rozdzielczą oka (konkretnie zdolność rozdzielcza kątowa)' },
      { id: 'D', text: 'aperturą oka' }
    ],
    correctOptionId: 'C',
    explanation: 'Zdolnosc rozdzielcza katowa oka to odwrotnosc najmniejszego kata, pod jakim mozna rozroznic dwa punkty jako osobne. Dla zdrowego oka wynosi ok. 1 minuta katowa.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-003',
    text: 'Zgodnie z prawem de Broglie’a każdą cząstkę materialną znajdującą się w ruchu można rozpatrywać jako falę o długości (h - stała Plancka, m - masa, v - prędkość, f - częstotliwość)',
    options: [
      { id: 'A', text: 'ƛ = v/f' },
      { id: 'B', text: 'ƛ = ½ mv2' },
      { id: 'C', text: 'ƛ = h/(mv)' },
      { id: 'D', text: 'ƛ = h/(Mv2)' }
    ],
    correctOptionId: 'C',
    explanation: 'Hipoteza de Brogliea: kazda czastka w ruchu ma przypisana fale o dlugosci lambda = h/(mv) = h/p, gdzie h to stala Plancka, m masa, v predkosc. Elektrony w mikroskopie elektronowym maja krotsza fale niz swiatlo.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-004',
    text: 'Zdolność skupiającą D soczewki korekcyjnej znajdującej się w odległości x od oka o refrakcji R_K obliczamy ze wzoru',
    options: [
      { id: 'A', text: 'D = 1/(1+x*R_K)' },
      { id: 'B', text: 'D = R_K/(1-x*R_K)' },
      { id: 'C', text: 'D = 1/(1-x*R_K)' },
      { id: 'D', text: 'D = R_K/(1+x*R_K)' }
    ],
    correctOptionId: 'B',
    explanation: 'Zdolnosc skupiajaca soczewki korekcyjnej w odleglosci x od oka o refrakcji R: D = R_K/(1-x*R_K). Uwzglednia to fakt, ze soczewka nie jest dokładnie przy oku.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-006',
    text: 'Oko jest astygmatyczne gdy',
    options: [
      { id: 'A', text: 'promienie równoległe do osi optycznej są skupiane w innym punkcie niż promienie biegnące w płaszczyźnie do niej prostopadłej' },
      { id: 'B', text: 'promienie prostopadłe do osi optycznej są skupiane w tym samym punkcie co promienie biegnące w płaszczyźnie do niej równoległej' },
      { id: 'C', text: 'ma tą samą zdolność skupiającą w różnych przekrojach' },
      { id: 'D', text: 'promienie równoległe do osi optycznej są skupiane w tym samym punkcie ci promienie biegnące w płaszczyźnie do niej prostopadłej' }
    ],
    correctOptionId: 'A',
    explanation: 'Astygmatyzm: oko ma różna zdolność skupiania w różnych przekrojach (płaszczyzny). Promienie świetlne przechodzące przez jeden przekrój oka (np. pionowy) są skupiane w innym punkcie, niż promienie przechodzące przez przekrój do niego prostopadły (np. poziomy).',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-008',
    text: 'Przedmiot umieszczony w podwójnej ogniskowej soczewki cienkiej wypukłej daje obraz:',
    options: [
      { id: 'A', text: 'pozorny, powiększony i prosty dokładnie w ognisku obrazowym' },
      { id: 'B', text: 'rzeczywisty, niepowiększony i niepomniejszony, odwrócony' },
      { id: 'C', text: 'pozorny, niepomniejszony, i dokładnie w podwójnej ogniskowej obrazowej' },
      { id: 'D', text: 'pozorny, pomniejszony i prosty, dokładnie w ognisku przedmiotowym' }
    ],
    correctOptionId: 'B',
    explanation: 'Przedmiot w podwojnej ogniskowej (x=2f) daje obraz rzeczywisty, niepowiekszony, niezmniejszony, odwrocony, rowniez w odleglosci 2f od soczewki. Powiekszenie = -1.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-009',
    text: 'Ogniskowa przedmiotowa to odległość między punktami',
    options: [
      { id: 'A', text: 'F do H' },
      { id: 'B', text: 'H\' do F\'' },
      { id: 'C', text: 'F\' do H\'' },
      { id: 'D', text: 'H do F' }
    ],
    correctOptionId: 'D',
    explanation: 'Ogniskowa przedmiotowa f to odleglosc od plaszczyzny glownej przedmiotowej H do ogniska przedmiotowego F. Promienie rownolegle po stronie przedmiotowej skupiaja sie w ognisku obrazowym.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-011',
    text: 'W przypadku nadwzroczności zmieniając korekcję okularową na korekcję za pomocą soczewek kontaktowych soczewki będą miały',
    options: [
      { id: 'A', text: 'mniejszą moc niż okulary' },
      { id: 'B', text: 'większą moc niż okulary' },
      { id: 'C', text: 'taką samą moc jak okulary' }
    ],
    correctOptionId: 'B',
    explanation: 'Przy nadwzrocznosci (R>0): soczewki kontaktowe maja wieksza moc niz okulary. Soczewka kontaktowa jest blizej oka, wiec potrzebna wieksza korekcja. Wzor: D_kontakt = D_okular/(1-x*D_okular).',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-012',
    text: 'Czas wygaszenia fluorescencji jest zazwyczaj … niż fosforescencji.',
    options: [
      { id: 'A', text: 'krótszy' },
      { id: 'B', text: 'dłuższy' },
      { id: 'C', text: 'dwa razy dłuższy' },
      { id: 'D', text: 'równy' }
    ],
    correctOptionId: 'A',
    explanation: 'Fluorescencja ma krotszy czas wygaszenia (10^-9 do 10^-6 s) niz fosforescencja (10^-3 do sekund/minut). Fluorescencja = przejscie singlet-singlet, fosforescencja = przejscie triplet-singlet (wolniejsze).',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-013',
    text: 'Czas wygaszenia fosforescencji jest zazwyczaj … niż fluorescencji.',
    options: [
      { id: 'A', text: 'krótszy' },
      { id: 'B', text: 'równy' },
      { id: 'C', text: 'dłuższy' },
      { id: 'D', text: 'dwa razy krótszy' }
    ],
    correctOptionId: 'C',
    explanation: 'Fosforescencja ma dluzszy czas wygaszenia niz fluorescencja. Fosforescencja wymaga "zabronionych" przejsc miedzy stanami o roznym spinie (triplet->singlet), co trwa dluzej.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-014',
    text: 'Co nazywamy dyspersją przenikalności dielektrycznej tkanek?',
    options: [
      { id: 'A', text: 'zależność przenikalności od częstotliwości pola elektrycznego' },
      { id: 'B', text: 'zależność przenikalności od natężenia pola elektrycznego' },
      { id: 'C', text: 'zależność przenikalności od natężenia pola magnetycznego' }
    ],
    correctOptionId: 'A',
    explanation: 'Dyspersja przenikalnosci dielektrycznej to zaleznosc przenikalnosci od czestotliwosci pola elektrycznego. Rozne mechanizmy polaryzacji maja rozne czasy relaksacji.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-015',
    text: 'Widmo emisyjne to:',
    options: [
      { id: 'A', text: 'widmo liniowe (gazów i par w stanie atomowym), pasmowe (gazów i par w stanie cząsteczkowym), ciągłe (cieczy i ciał stałych)' },
      { id: 'B', text: 'widmo powstałe w wyniku reakcji chemicznych zachodzących pomiędzy atomami' },
      { id: 'C', text: 'widmo powstałe, gdy na drodze promieniowania o widmie ciągłym (promieniowanie białe) umieścimy warstwę gazu lub pary o niższej temperaturze niż temperatura źródła' }
    ],
    correctOptionId: 'A',
    explanation: 'Widmo emisyjne: liniowe dla gazow atomowych (dyskretne przejscia elektronowe), pasmowe dla gazow czasteczkowych (przejscia rotacyjno-oscylacyjne), ciagle dla cial stalych i cieczy.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-016',
    text: 'Energia emitowana przez cząsteczkę składa się z trzech części: - zmian energii związanej ze zmianą poziomu oscylacyjnego E_o, zmian energii związanej z przejściem elektronu E_e, zmian energii związanej ze zmianą poziomu rotacyjnego E_r. Ogólnie emitowana energia jest wynikiem',
    options: [
      { id: 'A', text: 'dużej porcji E_o , małej porcji E_r , bardzo małej porcji energii E_e' },
      { id: 'B', text: 'dużej porcji E_r , małej porcji E_o , bardzo małej porcji energii E_e' },
      { id: 'C', text: 'dużej porcji E_e , małej porcji E_r , bardzo małej porcji energii E_o' },
      { id: 'D', text: 'dużej porcji E_e , małej porcji E_o , bardzo małej porcji energii E_r' }
    ],
    correctOptionId: 'D',
    explanation: 'Energie czastek: E_elektronowa >> E_oscylacyjna >> E_rotacyjna. Elektrony maja najwieksza energie (eV), oscylacje ~0.1 eV, rotacje ~0.001 eV. Dlatego widma rotacyjne sa w podczerwieni/mikrofalach.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-017',
    text: 'Tkanki biologiczne mają charakter',
    options: [
      { id: 'A', text: 'pojemnościowo-oporowy' },
      { id: 'B', text: 'indukcyjno-oporowy' },
      { id: 'C', text: 'pojemnościowo-indukcyjny' },
      { id: 'D', text: 'oporowo-pojemnościowo-indukcyjny' }
    ],
    correctOptionId: 'A',
    explanation: 'Tkanki biologiczne maja charakter pojemnosciowo-oporowy (RC). Blony dzialaja jak kondensatory (pojemnosc), cytozol i plyny zewnatrzkomorkowe jak opory. Indukcyjnosc jest pomijalna.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-018',
    text: 'Prawo Beera stosuje się:',
    options: [
      { id: 'A', text: 'do roztworów częściowo zjonizowanych' },
      { id: 'B', text: 'do roztworów, których budowa nie zmienia się wraz ze zmianą stężenia' },
      { id: 'C', text: 'do roztworów, których budowa zmienia się wraz ze zmianą stężenia' },
      { id: 'D', text: 'do roztworów niezjonizowanych lub częściowo zjonizowanych' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo Beera stosuje sie do roztworow, ktorych struktura nie zmienia sie ze stezeniem - brak asocjacji, dysocjacji, reakcji chemicznych. Wtedy absorpcja jest wprost proporcjonalna do stezenia.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-019',
    text: 'Korzystając z prawa Lamberta-Beera można wyznaczyć nieznane stężenie roztworu. Sporządzamy wówczas wykres A = f(c), ponieważ',
    options: [
      { id: 'A', text: 'przepuszczalność jest liniowo zależna od stężenia' },
      { id: 'B', text: 'absorbancja jest liniowo zależna od stężenia' },
      { id: 'C', text: 'interesuje nas przepuszczalność względem substancji rozpuszczonej w wodzie' },
      { id: 'D', text: 'absorbancja nie zależy od stężenia' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo Lamberta-Beera: A = epsilon*c*l. Absorbancja (A) jest liniowo zalezna od stezenia (c). Wykres A=f(c) jest linia prosta przechodzaca przez poczatek ukladu.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-020',
    text: 'Badany roztwór spełnia prawo Beera, gdy',
    options: [
      { id: 'A', text: 'jest linią prostą przechodzącą przez środek układu współrzędnych' },
      { id: 'B', text: 'jest linią prostą przechodzącą przez określoną absorpcję zależną od rodzaju roztworu' },
      { id: 'C', text: 'jest funkcją logarytmiczną' },
      { id: 'D', text: 'jest funkcją logarytmiczną przechodzącą przez początek układu współrzędnych' }
    ],
    correctOptionId: 'A',
    explanation: 'Roztwor spelnia prawo Beera gdy wykres A=f(c) jest linia prosta przechodzaca przez poczatek ukladu (A=0 dla c=0). Odchylenia od liniowosci wskazuja na nieidealnosc roztworu.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-021',
    text: 'Dla dielektryków szerokość pasma wzbronionego wynosi',
    options: [
      { id: 'A', text: 'więcej niż 2 eV' },
      { id: 'B', text: 'mniej niż 2 eV' },
      { id: 'C', text: 'w zakresie pomiędzy 0,02 eV a 0,2 eV' },
      { id: 'D', text: 'zero' }
    ],
    correctOptionId: 'A',
    explanation: 'Dielektryk (izolator): pasmo wzbronione > 2-3 eV. Polprzewodnik: pasmo wzbronione < 2 eV. Metal: brak pasma wzbronionego. Szerokosc pasma okresla, czy elektrony moga byc wzbudzone.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-022',
    text: 'Moment sił działających na dipol (p) w polu elektrycznym (E) określa wzór (a - jest kątem między polem E i p',
    options: [
      { id: 'A', text: 'p * E * tg(a)' },
      { id: 'B', text: 'p * E * sin(a)' },
      { id: 'C', text: 'p * E * cos(a)' },
      { id: 'D', text: 'p * E * a' }
    ],
    correctOptionId: 'B',
    explanation: 'Moment sily dzialajacy na dipol w polu elektrycznym: M = p x E = p*E*sin(alpha), gdzie alpha to kat miedzy wektorem dipola p i polem E. Sila dazy do ustawienia dipola wzdluz pola.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-023',
    text: 'Błonę komórkową możemy określić jako',
    options: [
      { id: 'A', text: 'półprzewodnik o przenikalności dielektrycznej między 5 a 6' },
      { id: 'B', text: 'izolator o przenikalności dielektrycznej między 500 a 600' },
      { id: 'C', text: 'izolator o przenikalności między 5 a 6' },
      { id: 'D', text: 'półprzewodnik o przenikalności dielektrycznej między 500 a 600' }
    ],
    correctOptionId: 'C',
    explanation: 'Blona komorkowa jest izolatorem (warstwa lipidowa) o przenikalnosci dielektrycznej epsilon = 5-6 (podobna do oleju). Bardzo cienka (7-10 nm), ale skutecznie izoluje cytozol od srodowiska.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-024',
    text: 'Stratami przewodzenia w dielektryku rzeczywistym umieszczonym w zewnętrznym polu elektrycznym nazywamy ciepło wydzielone w trakcie',
    options: [
      { id: 'A', text: 'oscylacji dipoli swobodnych' },
      { id: 'B', text: 'przepływu ładunków swobodnych' },
      { id: 'C', text: 'oscylacji ładunków swobodnych' },
      { id: 'D', text: 'przepływu dipoli swobodnych' }
    ],
    correctOptionId: 'B',
    explanation: 'Straty przewodzenia to cieplo wydzielane wskutek przeplywu ladunkow swobodnych (elektronow, jonow) przez dielektryk. Proporcjonalne do przewodnosci wlasciwej i kwadratu pola.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-025',
    text: 'Polaryzację polegającą na ustawianiu się molekuł dipolowych zgodnie z zewnętrznym polem elektrycznym nazywamy polaryzacją',
    options: [
      { id: 'A', text: 'międzyprzestrzenną' },
      { id: 'B', text: 'orientacyjną' },
      { id: 'C', text: 'deformacyjną' },
      { id: 'D', text: 'atomową' }
    ],
    correctOptionId: 'B',
    explanation: 'Polaryzacja orientacyjna polega na ustawianiu sie trwalych dipoli molekularnych zgodnie z zewnetrznym polem elektrycznym. Wystepuje w dielektrykach polarnych (np. woda). Maleje ze wzrostem temperatury.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-026',
    text: 'Dipol elektryczny definiujemy jako (q - ładunek, I - odległość między ładunkiem + i - ):',
    options: [
      { id: 'A', text: 'q * l i jest to wektor skierowany od + do -' },
      { id: 'B', text: 'q / l i jest to skalar' },
      { id: 'C', text: 'q * l i jest to wektor skierowany od - do +' },
      { id: 'D', text: 'q / l i jest to wektor skierowany od - do +' }
    ],
    correctOptionId: 'C',
    explanation: 'Dipol elektryczny: p = q*l (iloczyn ladunku i odleglosci). Jest wektorem skierowanym od ladunku ujemnego do dodatniego (umownie). Jednostka: C*m lub Debye.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-027',
    text: 'Czas relaksacji dielektrycznej nazwiemy czas w którym, po wyłączeniu pola elektrycznego polaryzacja dielektryka (e = 2,71, π = 3,14)',
    options: [
      { id: 'A', text: 'zmaleje e-krotnie' },
      { id: 'B', text: 'wzrośnie e-krotnie' },
      { id: 'C', text: 'zmaleje π-krotnie' },
      { id: 'D', text: 'wzrośnie π-krotnie' }
    ],
    correctOptionId: 'A',
    explanation: 'Czas relaksacji dielektrycznej tau to czas, po ktorym polaryzacja maleje e-krotnie (e = 2.718...) po wylaczeniu pola. Rozne mechanizmy polaryzacji maja rozne czasy relaksacji.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-028',
    text: 'Wzrost temperatury dielektryka powoduje, że jego podatność elektryczna',
    options: [
      { id: 'A', text: 'maleje' },
      { id: 'B', text: 'rośnie' },
      { id: 'C', text: 'nie zmienia się' },
      { id: 'D', text: 'rośnie lub maleje w zależności od typu dielektryka' }
    ],
    correctOptionId: 'D',
    explanation: 'Wpływ temperatury zależy od mechanizmu polaryzacji: w dielektrykach polarnych chaotyczne ruchy cieplne zmniejszają podatność (utrudniając uporządkowanie dipoli), natomiast w innych materiałach (np. ferroelektrykach w pobliżu punktu Curie) może ona gwałtownie rosnąć.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-029',
    text: 'Fluorescencję zaliczamy do świecenia:',
    options: [
      { id: 'A', text: 'nietermicznego o krótkim czasie przejścia od wzbudzenia do emisji' },
      { id: 'B', text: 'termicznego o długim czasie przejścia od wzbudzenia do emisji' },
      { id: 'C', text: 'nietermicznego o długim czasie przejścia od wzbudzenia do emisji' },
      { id: 'D', text: 'termicznego o krótkim czasie przejścia od wzbudzenia do emisji' }
    ],
    correctOptionId: 'A',
    explanation: 'Fluorescencja to swiecenie nietermiczne (luminescencja) z krotkim czasem trwania (nanosekundy). Emisja nastepuje natychmiast po absorpcji fotonu, bez udzialu ciepla.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-030',
    text: 'Widmo emisyjne jako otrzymujemy dla gazów wieloatomowych klasyfikujemy jako widmo:',
    options: [
      { id: 'A', text: 'charakterystyczne' },
      { id: 'B', text: 'ciągłe' },
      { id: 'C', text: 'pasmowe (jeżeli wieloatomowe = cząsteczkowe)' },
      { id: 'D', text: 'liniowe (jeżeli wieloatomowe = atomowe)' }
    ],
    correctOptionId: 'C',
    explanation: 'Gazy wieloatomowe (czasteczkowe) daja widmo pasmowe - skladajace sie z wielu blisko siebie polozonych linii tworzacych pasma. Wynika to z przejsc rotacyjno-oscylacyjnych.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-031',
    text: 'Zgodnie z prawem Beera, dla pewnych roztworów o małym stężeniu współczynnik osłabienia "k" jest:',
    options: [
      { id: 'A', text: 'odwrotnie proporcjonalny do stężenia roztworu' },
      { id: 'B', text: 'wprost proporcjonalny do stężenia roztworu' },
      { id: 'C', text: 'proporcjonalny do kwadratu stężenia roztworu' },
      { id: 'D', text: 'niezależny od stężenia roztworu' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo Beera: wspolczynnik absorpcji k (lub oslabienia) jest wprost proporcjonalny do stezenia roztworu. k = alpha*c, gdzie alpha to wspolczynnik absorpcji molowej.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-c1-032',
    text: 'Cząsteczki niepolarne, nie mające momentu dipolowego',
    options: [
      { id: 'A', text: 'dają tylko widma oscylacyjne' },
      { id: 'B', text: 'nie dają widm rotacyjnych, ani oscylacyjnych' },
      { id: 'C', text: 'dają tylko widma rotacyjne' },
      { id: 'D', text: 'dają widma oscylacyjno-rotacyjne' }
    ],
    correctOptionId: 'B',
    explanation: 'Cząsteczki niepolarne (brak momentu dipolowego) NIE dają widm rotacyjnych ani oscylacyjnych w podczerwieni, bo nie ma zmiany momentu dipolowego podczas ruchu. To jak cicha zabawka - nie "krzyczy" do detektora.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-051',
    text: 'Widmo emisyjne powstaje w wyniku',
    options: [
      { id: 'A', text: 'reakcji chemicznych zachodzących pomiędzy atomami' },
      { id: 'B', text: 'pochłaniania a potem emisji przez badaną substancję określonych długości fali padającego promieniowania' },
      { id: 'C', text: 'pochłaniania przez badaną substancję określonych długości fali padającego promieniowania' },
      { id: 'D', text: 'emisji przez badaną substancję określonych długości fali promieniowania' }
    ],
    correctOptionId: 'D',
    explanation: 'Widmo emisyjne: atomy emitują fotony przy przejściach elektronów z wyższych na niższe poziomy energetyczne. Widmo liniowe charakterystyczne dla pierwiastka.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-079',
    text: 'Zgodnie z prawem Lamberta-Berra dla roztworów o małym stężeniu',
    options: [
      { id: 'A', text: 'absorpcja nie zależy od stężenia' },
      { id: 'B', text: 'absorpcja jest liniowo zależna od stężenia' },
      { id: 'C', text: 'interesuje nas przepuszczalność względem substancji rozpuszczonej w wodzie' },
      { id: 'D', text: 'przepuszczalność jest liniowo zależna od stężenia' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo Lamberta-Beera: A = epsilon*c*l. Absorpcja liniowo zależna od stężenia c (dla małych stężeń). epsilon to współczynnik absorpcji molowej.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-091',
    text: 'Dla roztworów o małym stężeniu współczynnik absorpcji a jest charakterystyczny dla: λ',
    options: [
      { id: 'A', text: 'rodzaju roztworu i długości fali promieniowania' },
      { id: 'B', text: 'mocy promieniowania po przejściu przez absorbent' },
      { id: 'C', text: 'stężenia roztworu' },
      { id: 'D', text: 'mocy promieniowania padającego' }
    ],
    correctOptionId: 'A',
    explanation: 'Współczynnik absorpcji molowej epsilon jest charakterystyczny dla danej substancji i długości fali. Nie zależy od stężenia (przy małych c).',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-112',
    text: 'Widmo absorpcyjne powstaje w wyniku:',
    options: [
      { id: 'A', text: 'pochłaniania przez badaną substancję danych długości fali padającego promieniowania' },
      { id: 'B', text: 'emisji przez badaną substancję danych długości fali promieniowania' },
      { id: 'C', text: 'reakcji chemicznych zachodzących pomiędzy atomami' },
      { id: 'D', text: 'rozpraszania przez badaną substancję danych długości fali padającego promieniowania' }
    ],
    correctOptionId: 'A',
    explanation: 'Widmo absorpcyjne: substancja pochłania określone długości fali z ciągłego widma. Ciemne linie na jasnym tle.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-131',
    text: 'Substancje takie jak karoteny, wielopierścieniowe porfiryny (wit. B , cytochrom C) posiadają właściwości',
    options: [
      { id: 'A', text: 'izolatorów' },
      { id: 'B', text: 'przewodników' },
      { id: 'C', text: 'magnetyczne' },
      { id: 'D', text: 'półprzewodników' }
    ],
    correctOptionId: 'D',
    explanation: 'Barwniki organiczne (karoteny, porfiryny) mają właściwości półprzewodnikowe - sprzężone wiązania pi tworzą pasma energetyczne.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-142',
    text: 'Rozpraszanie Rayleigha cechuje się tym, że rozmiary struktur rozpraszających są',
    options: [
      { id: 'A', text: 'dużo większe od długości fali ultradźwiękowej' },
      { id: 'B', text: 'porównywalne z długością fali ultradźwiękowej' },
      { id: 'C', text: 'dużo mniejsze od długości fali ultradźwiękowej' },
      { id: 'D', text: 'nie mają związku z długością fali ultradźwiękowej' }
    ],
    correctOptionId: 'C',
    explanation: 'Rozpraszanie Rayleigha: struktury rozpraszające << długość fali. Intensywność proporcjonalna do 1/lambda^4.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-177',
    text: 'Rozpraszanie Tyndalla cechuje się tym, że rozmiary struktur rozpraszających są',
    options: [
      { id: 'A', text: 'porównywalne z długością fali ultradźwiękowej' },
      { id: 'B', text: 'nie mają związku z długością fali ultradźwiękowej' },
      { id: 'C', text: 'dużo większe od długości fali ultradźwiękowej' },
      { id: 'D', text: 'dużo mniejsze długości fali ultradźwiękowej' }
    ],
    correctOptionId: 'A',
    explanation: 'Rozpraszanie Tyndalla: cząstki rozpraszające porównywalne z długością fali. Rozpraszanie Rayleigha: cząstki << lambda.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-216',
    text: 'Obwód żarzenia katody ma na celu',
    options: [
      { id: 'A', text: 'rozpędzenie elektronów do dużej prędkości' },
      { id: 'B', text: 'rozgrzania katody tak, aby w jej pobliżu pojawiły się elektrony' },
      { id: 'C', text: 'rozgrzania katody tak, aby łatwiej pochłaniała elektrony' },
      { id: 'D', text: 'hamowanie elektronów docierających do katody' }
    ],
    correctOptionId: 'B',
    explanation: 'Żarzenie katody: rozgrzanie powoduje termoemisję elektronów. Elektrony są następnie przyspieszane ku anodzie.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-227',
    text: 'Analiza spektralna polega na wyznaczaniu',
    options: [
      { id: 'A', text: 'kąta skręcania płaszczyzny polaryzacji' },
      { id: 'B', text: 'współczynnika załamania światła badanej substancji' },
      { id: 'C', text: 'absorbcji w zależności od stężenia badanej substancji' },
      { id: 'D', text: 'składników badanych substancji na podstawie identyfikacji długości fal świetlnych emitowanych lub absorbowanych przez tę substancję' }
    ],
    correctOptionId: 'D',
    explanation: 'Analiza spektralna: identyfikacja skladnikow substancji na podstawie ich charakterystycznych dlugosci fal (linii widmowych). Kazdy pierwiastek ma unikalne widmo.',
    topic: 'C-1',
  },
  {
    id: 'biofiz-w5-239',
    text: 'Czas wygaszania fluorescencji w porównaniu do czasu wygaszania fosforescencji jest zazwyczaj',
    options: [
      { id: 'A', text: 'krótszy' },
      { id: 'B', text: 'dłuższy' },
      { id: 'C', text: 'taki sam' },
      { id: 'D', text: 'krótszy lub dłuższy w zależności od warunków pomiaru' }
    ],
    correctOptionId: 'A',
    explanation: 'Czas wygaszania fluorescencji (10^-9 - 10^-6 s) jest znacznie krotszy niz fosforescencji (10^-3 s do godzin). Fosforescencja wymaga zmiany spinu (przejscie zabronione).',
    topic: 'C-1',
  }
];

// C-2: 55 pytań
export const BIOFIZ_C2_QUESTIONS: Question[] = [
  {
    id: 'biofiz-c2-001',
    text: 'Dla roztworu o małym stężeniu roztworu współczynnika absorpcji a jest charakterystyczny dla λ',
    options: [
      { id: 'A', text: 'stężenia roztworu' },
      { id: 'B', text: 'mocy promieniowania po przejściu przez absorbent' },
      { id: 'C', text: 'rodzaju roztworu i długości fali promieniowania' },
      { id: 'D', text: 'mocy promieniowania padającego' }
    ],
    correctOptionId: 'C',
    explanation: 'Wspolczynnik absorpcji molowej (epsilon) jest charakterystyczny dla danej substancji i dlugosci fali promieniowania. Nie zalezy od stezenia ani mocy promieniowania - to wlasnosc materialu.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-002',
    text: 'Kompensator w refraktometrze Abbego',
    options: [
      { id: 'A', text: 'rozprasza wiązkę światła, gdyż jego częścią jest powierzchnia matowa' },
      { id: 'B', text: 'odbija promienie padające pod kątem większym od granicznego powodując, że pojawia się pole jasne w okularze' },
      { id: 'C', text: 'odbija promienie padające pod kątem większym od granicznego powodując, że pojawia się pole ciemne w okularze' },
      { id: 'D', text: 'likwiduje efekt dyspersji światła' }
    ],
    correctOptionId: 'D',
    explanation: 'Kompensator (pryzmat Amiciego) w refraktometrze Abbego likwiduje efekt dyspersji swiatla - rozne dlugosci fal sa inaczej zalamywane. Pozwala uzyskac ostra granice miedzy polem jasnym i ciemnym.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-003',
    text: 'Polaryzacja zachodząca na powierzchni dielektryka spełnia warunek (α - kąt padania wiązki świetlnej na dielektryk, n - współczynnik załamania światła)',
    options: [
      { id: 'A', text: 'tg(α) = n, całkowicie spolaryzowanym jest promień odbity' },
      { id: 'B', text: 'tg(α) = n, całkowicie spolaryzowanym jest promień załamany' },
      { id: 'C', text: 'sin(α) = n, całkowicie spolaryzowanym jest promień odbity' },
      { id: 'D', text: 'sin(α) = n, całkowicie spolaryzowanym jest promień załamany' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Brewstera: tg(alpha) = n. Pod katem Brewstera promien odbity jest calkowicie spolaryzowany (drgania E prostopadle do plaszczyzny padania). Promien zalamany jest czesciowo spolaryzowany.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-004',
    text: 'Aby dwa polaryzatory ustawione jeden za drugim nie przepuszczały światła trzeba ich kierunek światła ustawić pod kątem',
    options: [
      { id: 'A', text: 'prostym' },
      { id: 'B', text: 'określonym przez prawo pochłaniania' },
      { id: 'C', text: '45o' },
      { id: 'D', text: 'zero' }
    ],
    correctOptionId: 'A',
    explanation: 'Dwa polaryzatory ustawione prostopadle (90 stopni) nie przepuszczaja swiatla - tzw. polaryzatory skrzyzowane. Gdy osie polaryzacji sa rownolegle (0 stopni), swiatlo przechodzi maksymalnie.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-005',
    text: 'W fali świetlnej spolaryzowanej liniowo płaszczyznę polaryzacji tworzy',
    options: [
      { id: 'A', text: 'kierunek biegu fali padającej i kierunek biegu fali odbitej' },
      { id: 'B', text: 'kierunek biegu fali padającej i kierunku biegu fali załamanej' },
      { id: 'C', text: 'kierunek biegu fali i kierunek drgań pola elektrycznego' },
      { id: 'D', text: 'kierunek drgań pola magnetycznego i kierunek drgań pola elektrycznego' }
    ],
    correctOptionId: 'C',
    explanation: 'Płaszczyzna polaryzacji = kierunek drgań pola ELEKTRYCZNEGO + kierunek rozchodzenia fali. W fizyce przyjęto konwencję, że o polaryzacji światła decyduje wektor natężenia pola elektrycznego (nazywany często wektorem świetlnym), ponieważ to on najsilniej oddziałuje z materią (np. z elektronami w atomach).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-006',
    text: 'Sposób polaryzacji światła przez dichroizm polega na',
    options: [
      { id: 'A', text: 'różnym odbijaniu świetlnej wiązki na granicy ośrodka ze względu na kierunek drgań pola E' },
      { id: 'B', text: 'różnym rozpraszaniu świetlnej wiązki w ośrodku ze względu na kierunek drgań pola E' },
      { id: 'C', text: 'różnym pochłanianiu świetlnej wiązki w ośrodku ze względu na kierunek drgań pola E' },
      { id: 'D', text: 'rozszczepieniu świetlnej wiązki w ośrodku o różnej prędkości rozchodzenia się ze względu na kierunek drgań pola E' }
    ],
    correctOptionId: 'C',
    explanation: 'Dichroizm to zjawisko roznego pochlaniania swiatla w zaleznosci od kierunku drgan wektora E wzgledem osi krysztalograficznych. Wykorzystywane w polaroidach i krysztale turmalinu.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-007',
    text: 'Światło nazwiemy spolaryzowanym liniowo gdy',
    options: [
      { id: 'A', text: 'drgania pola elektrycznego i pola magnetycznego zachodzą w jednej płaszczyźnie' },
      { id: 'B', text: 'drgania pola elektrycznego zachodzą w kierunku rozchodzenia się fali' },
      { id: 'C', text: 'drgania pola elektrycznego zachodzą w jednej płaszczyźnie' },
      { id: 'D', text: 'drgania pola elektromagnetycznego mogą być pod dowolnym kątem względem kierunku rozchodzenia się fali' }
    ],
    correctOptionId: 'C',
    explanation: 'O polaryzacji światła decyduje zachowanie wektora pola elektrycznego (tzw. wektora świetlnego). Jeśli wektor ten oscyluje w sposób uporządkowany, ograniczony do jednej, ustalonej płaszczyzny (zawierającej kierunek biegu fali), mówimy o polaryzacji liniowej.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-008',
    text: 'Bezwzględny współczynnik załamania światła jest',
    options: [
      { id: 'A', text: 'proporcjonalny do prędkości światła w danym ośrodku' },
      { id: 'B', text: 'odwrotnie proporcjonalny do prędkości światła w danym ośrodku, a wprost proporcjonalny do prędkości światła w próżni' },
      { id: 'C', text: 'proporcjonalny do częstotliwości światła' },
      { id: 'D', text: 'odwrotnie proporcjonalny do częstotliwości światła w danym ośrodku' }
    ],
    correctOptionId: 'B',
    explanation: 'Bezwzgledny wspolczynnik zalamania n = c/v, gdzie c to predkosc swiatla w prozni, v w osrodku. Jest odwrotnie proporcjonalny do predkosci swiatla w osrodku, wprost proporcjonalny do c.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-009',
    text: 'Prawo Malusa opisuje równanie (I - natężenie wiązki świetlnej, α - kąt skręcenia płaszczyzny polaryzacji):',
    options: [
      { id: 'A', text: 'I = I sin(α) o' },
      { id: 'B', text: 'I = I sin2(α) o' },
      { id: 'C', text: 'I = I cos2(α) o' },
      { id: 'D', text: 'I = I cos(α) o' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawo Malusa: I = I_0 * cos^2(alpha), gdzie alpha to kat miedzy plaszczyznami polaryzacji polaryzatora i analizatora. Dla alpha=0: I=I_0, dla alpha=90: I=0.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-010',
    text: 'W refraktometrze Abbego pole jasne i pole ciemne otrzymujemy na skutek',
    options: [
      { id: 'A', text: 'działania kompensatora' },
      { id: 'B', text: 'rozproszeniu wiązki światła na powierzchni matowej' },
      { id: 'C', text: 'odbicia promieni padających na powierzchnię gładką pryzmatu pod kątem większym od kąta granicznego i przechodzenia promieni padających pod kątem mniejszym od granicznego' },
      { id: 'D', text: 'odbicia promieni padających na powierzchnię gładką pryzmatu pod kątem większym od kąta granicznego i przechodzenia promieni padających pod kątem większym od granicznego' }
    ],
    correctOptionId: 'C',
    explanation: 'W refraktometrze Abbego pole jasne i ciemne powstaja na skutek odbicia calkowitego. Promienie padajace pod katem wiekszym od granicznego ulegaja calkowitemu odbiciu, pod mniejszym - przechodza.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-011',
    text: 'Laserowa korekcja wady wzroku polega na',
    options: [
      { id: 'A', text: 'koncentrycznych nacięciach powierzchni tęczówki w oku' },
      { id: 'B', text: 'koncentrycznych nacięciach powierzchni soczewki w oku' },
      { id: 'C', text: 'koncentrycznych nacięciach powierzchni rogówki' },
      { id: 'D', text: 'oddziaływaniem promieniowania laserowego na siatkówkę' }
    ],
    correctOptionId: 'C',
    explanation: 'Laserowa korekcja wzroku (LASIK, PRK) polega na precyzyjnym usuwaniu warstw rogowki laserem ekscymerowym, zmieniajac jej krzywizne i zdolnosc skupiajaca oka. Nie ingeruje w soczewke ani siatkówke.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-012',
    text: 'Zjawisko dichroizmu jest wykorzystane przy polaryzacji światła przez',
    options: [
      { id: 'A', text: 'refraktometr Abbego' },
      { id: 'B', text: 'kryształ turmalinu' },
      { id: 'C', text: 'pryzmat Nicola' },
      { id: 'D', text: 'odbicie od powierzchni dielektryka' }
    ],
    correctOptionId: 'B',
    explanation: 'Krysztal turmalinu wykorzystuje dichroizm do polaryzacji swiatla - absorbuje skladowa E rownolegle do osi, przepuszcza prostopadla. Pryzmat Nicola wykorzystuje dwojlomnosc.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-013',
    text: 'Jeżeli światło przechodzi z ośrodka o współczynniku załamania n1 (α - kąt padania) do ośrodka o współczynniku załamania n2 (β - kąt załamania) to prawo załamania światła w tym przypadku wyraża równanie',
    options: [
      { id: 'A', text: 'n1 cos (α) = n2 cos (β)' },
      { id: 'B', text: 'n2 cos (α) = n1 cos (β)' },
      { id: 'C', text: 'n2 sin (α) = n1 sin (β)' },
      { id: 'D', text: 'n1 sin (α) = n2 sin (β) 𝑠𝑖𝑛 α 𝑛2 = 𝑠𝑖𝑛 β 𝑛1 α - kąt padania β - kąt załamania' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Snella (zalamania): n_1 * sin(alpha) = n_2 * sin(beta), gdzie alpha to kat padania, beta to kat zalamania. Prawo okresla, jak zmienia sie kierunek promienia na granicy osrodkow.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-014',
    text: 'Sposób polaryzacji światła przez dwójłomność polega na',
    options: [
      { id: 'A', text: 'różnym pochłanianiu świetlnej wiązki w ośrodku ze względu na kierunek drgań pola E' },
      { id: 'B', text: 'różnym rozpraszaniu świetlnej wiązki w ośrodku ze względu na kierunek drgań pola E' },
      { id: 'C', text: 'różnym odbijaniu świetlnej wiązki na granicy ośrodka ze względu na kierunek drgań pola E' },
      { id: 'D', text: 'rozszczepieniu świetlnej wiązki w ośrodku o różnej prędkości rozchodzenia się ze względu na kierunek drgań pola E' }
    ],
    correctOptionId: 'D',
    explanation: 'Dwojlomnosc (birefringencja) polega na rozszczepieniu wiazki na dwa promienie (zwyczajny i nadzwyczajny) o roznych predkosciach i polaryzacji. Wykorzystywane w pryzmacie Nicola.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-c2-015',
    text: 'Jeśli kąt padania światła w ośrodku o większym współczynniku załamania jest mniejszy od kąta granicznego to',
    options: [
      { id: 'A', text: 'promień przechodzi do ośrodka o mniejszym współczynniku załamania, przy czym kąt załamania jest większy od kąta padania' },
      { id: 'B', text: 'promień przechodzi do ośrodka o mniejszym współczynniku załamania, przy czym kąt załamania jest taki sam jak kąt padania' },
      { id: 'C', text: 'następuje całkowite wewnętrzne odbicie (to by było, jakby ten kąt był większy od kąta granicznego)' },
      { id: 'D', text: 'promień przechodzi do ośrodka o mniejszym współczynniku załamania, przy czym kąt załamania jest mniejszy od kąta padania' }
    ],
    correctOptionId: 'A',
    explanation: 'Gdy kat padania < kata granicznego, promien przechodzi do osrodka o mniejszym n. Kat zalamania jest wiekszy od kata padania (promien oddala sie od normalnej). Przy kacie granicznym beta=90.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-039',
    text: 'Podczas skurczu ciśnienie krwi w aorcie, u przeciętnego zdrowego człowieka wynosi około',
    options: [
      { id: 'A', text: '120 mmHg ponad ciśnienie atmosferyczne' },
      { id: 'B', text: '760 mmHg' },
      { id: 'C', text: '70 mmHg ponad ciśnienie atmosferyczne' },
      { id: 'D', text: '120 mmHg poniżej ciśnienia atmosferycznego' }
    ],
    correctOptionId: 'A',
    explanation: 'Cisnienie skurczowe (systoliczne) ok. 120 mmHg PONAD cisnienie atmosferyczne. Rzeczywiste cisnienie w aorcie = 760 + 120 = 880 mmHg.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-043',
    text: 'Prawidłowa wartość ciśnienia skurczowego u osoby dorosłej wynosi około',
    options: [
      { id: 'A', text: '20 mmHg' },
      { id: 'B', text: '190 mmHg' },
      { id: 'C', text: '120 mmHg' },
      { id: 'D', text: '70 mmHg' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawidłowe ciśnienie skurczowe u dorosłego: ok. 120 mmHg. Norma: 90-139 mmHg. Powyżej 140 = nadciśnienie.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-044',
    text: 'Jeśli kąt padania światła w ośrodku optycznie gęstszym jest większy od kąta granicznego to',
    options: [
      { id: 'A', text: 'promień przechodzi do ośrodka rzadszego bez zmiany kierunku' },
      { id: 'B', text: 'promień nie może przejść do ośrodka rzadszego (nie może się załamać) następuje całkowite wewnętrzne odbicie' },
      { id: 'C', text: 'załamanie następuje pod kątem 45o' },
      { id: 'D', text: 'kąt załamania jest równy 0o' }
    ],
    correctOptionId: 'B',
    explanation: 'Całkowite wewnętrzne odbicie: gdy kąt padania > kąt graniczny, światło nie przechodzi do ośrodka rzadszego - całkowicie się odbija.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-077',
    text: 'Jeżeli kąt padania światła w ośrodku optycznie gęstszym jest większy od kąta granicznego to na granicy ośrodków',
    options: [
      { id: 'A', text: 'następuje całkowite wewnętrzne odbicie' },
      { id: 'B', text: 'w ośrodku rzadszym obserwujemy załamanie' },
      { id: 'C', text: 'kąt załamania to 45o' },
      { id: 'D', text: 'promień przechodzi do ośrodka rzadszego bez zmiany kierunku' }
    ],
    correctOptionId: 'A',
    explanation: 'Całkowite wewnętrzne odbicie gdy kąt padania > kąt graniczny przy przejściu z ośrodka gęstszego do rzadszego. Światło nie przechodzi.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-078',
    text: 'Za pomocą pryzmatu Nikola można spolaryzować światło wykorzystując zjawisko',
    options: [
      { id: 'A', text: 'dichroizmu' },
      { id: 'B', text: 'odbicia od dielektryka' },
      { id: 'C', text: 'rozproszenia' },
      { id: 'D', text: 'dwójłomności' }
    ],
    correctOptionId: 'D',
    explanation: 'Pryzmat Nikola wykorzystuje dwójłomność kryształu kalcytu. Rozdziela promień na dwa: zwyczajny i nadzwyczajny, o prostopadłych polaryzacjach.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-084',
    text: 'Związki optycznie czynne mogą występować w odmianach prawoskrętnej i lewoskrętnej. Właściwość ta nosi nazwę',
    options: [
      { id: 'A', text: 'dichroizmu' },
      { id: 'B', text: 'refrakcji molekularnej' },
      { id: 'C', text: 'zjawiska Malusa' },
      { id: 'D', text: 'izomerii optycznej' }
    ],
    correctOptionId: 'D',
    explanation: 'Izomeria optyczna (enancjomeria): związki chiralnie różniące się jak lustrzane odbicia. Skręcają płaszczyznę polaryzacji w przeciwnych kierunkach.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-088',
    text: 'Energia poziomów elektronowych cząsteczki jest skwantowana (dyskretna) co oznacza to, że:',
    options: [
      { id: 'A', text: 'przyjmuje wartości od 0 do nieskończoności' },
      { id: 'B', text: 'przyjmuje ściśle określone wartości, zmieniające się skokowo' },
      { id: 'C', text: 'przyjmuje dowolne wartości' },
      { id: 'D', text: 'przyjmuje wartości od –1 do 1' }
    ],
    correctOptionId: 'B',
    explanation: 'Kwantyzacja energii: elektron może mieć tylko ściśle określone wartości energii (poziomy), zmieniające się skokowo. Przejścia = absorpcja/emisja fotonów.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-093',
    text: 'W polarymetrze, zgodnie z prawem Malusa jeżeli kąt pomiędzy polaryzatorem i analizatorem wynosi 90°, to natężenie światła wychodzącego z analizatora jest:',
    options: [
      { id: 'A', text: 'równe natężeniu światła wychodzącemu z polaryzatora' },
      { id: 'B', text: 'większe od natężenia światła wchodzącego do polaryzatora' },
      { id: 'C', text: 'równe zero' },
      { id: 'D', text: 'większe od natężenia światła wychodzącego z polaryzatora' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawo Malusa: I = I_0*cos^2(alpha). Dla alpha = 90° (polaryzator prostopadły do analizatora): I = 0 (światło nie przechodzi).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-133',
    text: 'Kiedy światło jest spolaryzowane liniowo?',
    options: [
      { id: 'A', text: 'gdy istnieje tylko jedna płaszczyzna drgań składowej elektrycznej fali elektromagnetycznej' },
      { id: 'B', text: 'gdy kierunek rozchodzenia się fali jest zgodny ze składową elektryczną fali elektromagnetycznej' },
      { id: 'C', text: 'gdy światło rozchodzi się po linii prostej' },
      { id: 'D', text: 'gdy kierunek rozchodzenia się fali jest prostopadły do składowej elektrycznej fali elektromagnetycznej' }
    ],
    correctOptionId: 'A',
    explanation: 'Światło spolaryzowane liniowo: drgania pola E tylko w jednej płaszczyźnie (przechodzącej przez kierunek propagacji).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-154',
    text: 'Potencjał elektryczny na błonie komórkowej wynosi około',
    options: [
      { id: 'A', text: '-60 mV' },
      { id: 'B', text: '6 V' },
      { id: 'C', text: '6 mV' },
      { id: 'D', text: '60 kV' }
    ],
    correctOptionId: 'A',
    explanation: 'Potencjał spoczynkowy błony komórkowej ok. -60 do -90 mV (wnętrze ujemne względem zewnątrz).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-160',
    text: 'W polarymetrze zgodnie z prawem Malusa jeżeli kąt pomiędzy polaryzatorem i analizatorem wynosi 0⁰, to natężenie światła wychodzącego z analizatora jest',
    options: [
      { id: 'A', text: 'równe zero' },
      { id: 'B', text: 'większe od natężenia światła wychodzącego z polaryzatora' },
      { id: 'C', text: 'większe od natężenia światła wchodzącego do polaryzatora' },
      { id: 'D', text: 'równe natężeniu światła wychodzącemu z polaryzatora' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Malusa: I = I_0*cos^2(alpha). Dla alpha = 0° (równoległe płaszczyzny): I = I_0 (pełne natężenie przechodzi).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-162',
    text: 'Wydajność serca oblicza się jako iloraz',
    options: [
      { id: 'A', text: 'pracy użytecznej do objętości pobranej krwi' },
      { id: 'B', text: 'objętości pobranej krwi do ilości pobranego tlenu' },
      { id: 'C', text: 'pracy użytecznej do ilości pobranego tlenu' },
      { id: 'D', text: 'pracy użytecznej do całkowitej pobranej energii' }
    ],
    correctOptionId: 'D',
    explanation: 'Wydajność serca = praca użyteczna / całkowita pobrana energia = W/E. Energia obliczana z pobranego tlenu.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-167',
    text: 'Refraktometrem Abbego można mierzyć współczynnik załamania światła danej substancji jeśli',
    options: [
      { id: 'A', text: 'pryzmat jest oświetlany światłem monochromatycznym' },
      { id: 'B', text: 'jest on większy od współczynnika załamania szkła pryzmatu' },
      { id: 'C', text: 'substancja jest optycznie czynna' },
      { id: 'D', text: 'jest on mniejszy od współczynnika załamania szkła pryzmatu' }
    ],
    correctOptionId: 'D',
    explanation: 'Refraktometr Abbego mierzy n substancji gdy n < n_pryzmatu. Wykorzystuje całkowite wewnętrzne odbicie na granicy.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-196',
    text: 'Kryształy turmalinu polaryzują światło w oparciu o zjawisko',
    options: [
      { id: 'A', text: 'rozproszenia' },
      { id: 'B', text: 'dichroizmu' },
      { id: 'C', text: 'dwójłomności' },
      { id: 'D', text: 'odbicia od dielektryka' }
    ],
    correctOptionId: 'B',
    explanation: 'Turmalin wykazuje dichroizm - różne pochłanianie dwóch składowych polaryzacji. Jedna przechodzi, druga jest pochłaniana.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-197',
    text: 'Prawo Bragga przedstawia równanie (gdzie: d - stała, α - kąt pod którym obserwujemy wzmocnienie, a - odległość między płaszczyznami)',
    options: [
      { id: 'A', text: '2d=a*sinα' },
      { id: 'B', text: 'd=a*sin2α' },
      { id: 'C', text: 'd=2*a*sin2α' },
      { id: 'D', text: 'd=2*a*sinα' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Bragga: n*lambda = 2d*sin(alpha). n to rząd dyfrakcji, d to odległość międzypłaszczyznowa, alpha to kąt.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-199',
    text: 'Egzaltacja refrakcji molekularnej to',
    options: [
      { id: 'A', text: 'iloraz refrakcji obliczeniowej i doświadczalnej' },
      { id: 'B', text: 'iloczyn refrakcji obliczeniowej i doświadczalnej' },
      { id: 'C', text: 'suma refrakcji doświadczalnej i obliczeniowej' },
      { id: 'D', text: 'różnica refrakcji obliczeniowej i doświadczalnej' }
    ],
    correctOptionId: 'D',
    explanation: 'Egzaltacja refrakcji molekularnej = R_doświadczalna - R_obliczeniowa. Różnica między wartościami zmierzoną a obliczoną z addytywności.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-201',
    text: 'Przedmiotem pomiaru w refraktometrii jest:',
    options: [
      { id: 'A', text: 'prędkość światła w badanym ośrodku' },
      { id: 'B', text: 'współczynnik załamania światła dla danej substancji' },
      { id: 'C', text: 'kąt odbicia światła przez badaną substancję' },
      { id: 'D', text: 'kąt załamania światła przez badaną substancję' }
    ],
    correctOptionId: 'B',
    explanation: 'Refraktometria to, z definicji, metoda analityczna służąca do pomiaru współczynnika załamania światła (nazywanego też indeksem refrakcji). Opcja D („kąt załamania”) jest nieprecyzyjna (chodzi o kąt graniczny, a nie dowolny kąt załamania) i w kontekście obsługi przyrządu jest to wielkość pośrednia, niewidoczna dla użytkownika na skali.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-211',
    text: 'Beta dyspersja występuje w zakresie częstotliwości',
    options: [
      { id: 'A', text: 'od około 10 Hz do 25 Hz' },
      { id: 'B', text: 'od około 100 kHz do 30 MHz' },
      { id: 'C', text: 'od około 1 GHz do 100 GHz' },
      { id: 'D', text: 'od około 1 Hz do 10 kHz' }
    ],
    correctOptionId: 'B',
    explanation: 'Dyspersja beta: 100 kHz - 30 MHz. Związana z polaryzacją błon komórkowych (struktury makroskopowe).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-212',
    text: 'Wartość kąta skręcenia płaszczyzny polaryzacji przez ciało optycznie czynne nie zależy',
    options: [
      { id: 'A', text: 'od stężenia substancji' },
      { id: 'B', text: 'od rodzaju substancji dla danej długości fali' },
      { id: 'C', text: 'od grubości warstwy i długości fali użytego światła' },
      { id: 'D', text: 'od refrakcji molekularnej' }
    ],
    correctOptionId: 'D',
    explanation: 'Kąt skręcenia zależy od: stężenia, grubości warstwy, długości fali, rodzaju substancji. NIE zależy od refrakcji molekularnej.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-220',
    text: 'Kąt graniczny, to taki kąt dla którego kąt',
    options: [
      { id: 'A', text: 'odbicia jest równy 0 stopni' },
      { id: 'B', text: 'odbicia jest równy 90 stopni' },
      { id: 'C', text: 'załamania jest równy 90 stopni' },
      { id: 'D', text: 'załamania jest równy 0 stopni' }
    ],
    correctOptionId: 'C',
    explanation: 'Kąt graniczny: kąt padania przy którym kąt załamania = 90°. Powyżej kąta granicznego = całkowite wewnętrzne odbicie.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-234',
    text: 'Praca objętościowa serca w spoczynku wynosi około',
    options: [
      { id: 'A', text: '1,1 J/skurcz' },
      { id: 'B', text: '11 W/skurcz' },
      { id: 'C', text: '11 J/skurcz' },
      { id: 'D', text: '1,1 W/skurcz' }
    ],
    correctOptionId: 'A',
    explanation: 'Praca objetosciowa serca w spoczynku: ok. 1-1.2 J/skurcz (cisnienie * objetosc wyrzutowa). Moc serca: ok. 1.3 W w spoczynku.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-256',
    text: 'Sacharymetry to',
    options: [
      { id: 'A', text: 'polarymetry służące do wyznaczania stężenia cukru (np. glukozy/sacharozy) w roztworze wodnym (np. moczu)' },
      { id: 'B', text: 'polarymetry służące do obserwacji zjawiska inwersji sacharozy' },
      { id: 'C', text: 'analizatory dla diabetyków' },
      { id: 'D', text: 'polaroidy pozwalające określić rodzaj cukru obecnego w roztworze' }
    ],
    correctOptionId: 'B',
    explanation: 'Odp. A jest również poprawna, natomiast niestety na takie pytanie trzeba być przygotowanym na egzaminie i zaznaczyć odp. o obserwacji zjawiska inwersji sacharozy (B)! Sacharymetry to polarymetry specjalizowane do pomiaru stezenia cukrow na podstawie skretu plaszczyzny polaryzacji. Choć nazwa "sacharymetr" pochodzi od sacharozy (cukru trzcinowego), w kontekście medycznym i biofizycznym urządzenia te były tradycyjnie wykorzystywane do badania stężenia glukozy w moczu pacjentów (co pozwalało diagnozować i monitorować cukrzycę przed erą nowoczesnych paskowych glukometrów).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-280',
    text: 'Kąt skręcenia płaszczyzny polaryzacji (α) dla roztworu o grubości (d), stężeniu c można obliczyć z równania',
    options: [
      { id: 'A', text: 'α = α * c * d2 λ' },
      { id: 'B', text: 'α = α * c * d λ' },
      { id: 'C', text: 'α = α * c/d2 λ' },
      { id: 'D', text: 'α = α * c2d λ' }
    ],
    correctOptionId: 'B',
    explanation: 'Kat skretu: alpha = [alpha]_lambda * c * d, gdzie [alpha] to skrecosc wlasciwa (zalezy od dlugosci fali lambda), c - stezenie, d - dlugosc drogi.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-289',
    text: 'Aeroembolizm to zjawisko',
    options: [
      { id: 'A', text: 'wrzenia płynów tkankowych' },
      { id: 'B', text: 'podwyższenia ciśnienia' },
      { id: 'C', text: 'tworzenia się zatorów gazowych' },
      { id: 'D', text: 'niedotlenienia' }
    ],
    correctOptionId: 'C',
    explanation: 'Aeroembolizm (choroba kesonowa): tworzenie sie pecherzykow gazu (glownie azotu) we krwi przy zbyt szybkim wyplywaniu z glebokosci. Zatory gazowe.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-291',
    text: 'Izomeria optyczna to zjawisko',
    options: [
      { id: 'A', text: 'powierzchnia światła przez układ polaryzator - analizator' },
      { id: 'B', text: 'charakterystyczne dla danego roztworu, zależne od jego stężenia' },
      { id: 'C', text: 'występowania substancji optycznie czynnych w odmianie prawo- i lewoskrętnej' },
      { id: 'D', text: 'zależne od kąta skręcenia płaszczyzny polaryzacji' }
    ],
    correctOptionId: 'C',
    explanation: 'Izomeria optyczna: wystepowanie substancji w dwoch formach (enancjomery) - prawo- i lewoskretnej. Zwiazane z asymetrycznym atomem wegla (chiralnosc).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-293',
    text: 'Prezbiopia to:',
    options: [
      { id: 'A', text: 'starczowzroczność' },
      { id: 'B', text: 'widzenie fotopowe' },
      { id: 'C', text: 'odmiana astygmatyzmu' },
      { id: 'D', text: 'dystorsja' }
    ],
    correctOptionId: 'A',
    explanation: 'Prezbiopia = starczowzrocznosc. Utrata zdolnosci akomodacji z wiekiem (zmniejszona elastycznosc soczewki). Trudnosc widzenia z bliska.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-294',
    text: 'Przystosowanie się oka do zmiennych warunków oświetleniowych nazywa się:',
    options: [
      { id: 'A', text: 'refrakcją oka' },
      { id: 'B', text: 'adaptacją oka' },
      { id: 'C', text: 'zdolnością skupiającą oka' },
      { id: 'D', text: 'akomodacją oka' }
    ],
    correctOptionId: 'B',
    explanation: 'Adaptacja oka: przystosowanie do zmiennych warunkow oswietlenia (jasnosc/ciemnosc). Akomodacja - dostosowanie do odleglosci. Refrakcja - zdolnosc skupiajaca.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-297',
    text: 'Dla oka z wadą krótkowzroczności refrakcja R i odległość punktu dalekiego od oka SD spełniają zależności:',
    options: [
      { id: 'A', text: 'R > 0 oraz S = R-1 D' },
      { id: 'B', text: 'R > 0 oraz S = ∞ D' },
      { id: 'C', text: 'R < 0 oraz S = ∞ D' },
      { id: 'D', text: 'R < 0 oraz S < 0 D' }
    ],
    correctOptionId: 'D',
    explanation: 'Krotkowzrocznosc: refrakcja R < 0 (oko ma za duza moc). Punkt daleki S_D w skonczoneosci (przed oczami, nie w nieskonczonosci). Potrzebne soczewki rozpraszajace.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-299',
    text: 'Jednostką refrakcji oka jest',
    options: [
      { id: 'A', text: 'dioptria' },
      { id: 'B', text: 'jest wielkością bezwymiarową' },
      { id: 'C', text: 'metr' },
      { id: 'D', text: 'minuta kątowa' }
    ],
    correctOptionId: 'A',
    explanation: 'Refrakcja oka mierzona w dioptriach (D = 1/m). Refrakcja R = 1/f, gdzie f to ogniskowa w metrach. Oko normalne: R ok. 60 D.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-300',
    text: 'Kątowa zdolność rozdzielcza oka',
    options: [
      { id: 'A', text: 'to odwrotność kąta, pod jakim widziane są ze źrenicy wejściowej obrazy dwóch punktów jeszcze przez układ optyczny rozdzielonych' },
      { id: 'B', text: 'to kąt pod jakim widziane są ze źrenicy wejściowej obrazy dwóch punktów jeszcze przez układ optyczny rozdzielonych' },
      { id: 'C', text: 'jest równa odwrotności ogniskowej soczewki' },
      { id: 'D', text: 'jest iloczynem kąta pod jakim widziane są ze źrenicy wejściowej rozdzielnie obrazy dwóch punktów i ogniskowej soczewki' }
    ],
    correctOptionId: 'A',
    explanation: 'Katowa zdolnosc rozdzielcza oka: odwrotnosc minimalnego kata, pod ktorym widac dwa punkty jako oddzielne. Dla oka: ok. 1 minuta katowa (1/60 stopnia).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-301',
    text: 'Kryterium Rayleigha, dotyczące minimalnej odległości między dwoma punktami widzialnymi oddzielnie jest spełnione gdy:',
    options: [
      { id: 'A', text: 'maximum główne natężenia obrazu dyfrakcyjnego jednego punktu pokrywa się z maksimum głównym natężenia obrazu dyfrakcyjnego drugiego punktu' },
      { id: 'B', text: 'maximum pierwszego rzędu natężenia obrazu dyfrakcyjnego jednego punktu pokrywa się z minimum pierwszego rzędu natężenia obrazu dyfrakcyjnego drugiego punktu' },
      { id: 'C', text: 'minimum główne natężenia obrazu dyfrakcyjnego jednego punktu pokrywa się z minimum głównym natężenia obrazu dyfrakcyjnego drugiego punktu' },
      { id: 'D', text: 'maximum główne natężenia obrazu dyfrakcyjnego jednego z punktów pokrywa się z minimum pierwszego rzędu natężenia obrazu dyfrakcyjnego drugiego punktu' }
    ],
    correctOptionId: 'D',
    explanation: 'Kryterium Rayleigha: dwa punkty sa rozroznialne gdy maximum dyfrakcyjne jednego pokrywa sie z pierwszym minimum drugiego. Okreska granice rozdzielczosci.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-302',
    text: 'Jeżeli zdolność skupiająca soczewki wynosi 2 dioptrie, to jej ogniskowa wynosi',
    options: [
      { id: 'A', text: '1 m' },
      { id: 'B', text: '0,5 m' },
      { id: 'C', text: '0,25 m' },
      { id: 'D', text: '2 m' }
    ],
    correctOptionId: 'B',
    explanation: 'Zdolnosc skupiajaca D = 1/f. Jesli D = 2 dioptrie, to f = 1/2 m = 0.5 m = 50 cm. Soczewka skupiajaca o ogniskowej 50 cm.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-303',
    text: 'Obraz otrzymany za pomocą mikroskopu jest',
    options: [
      { id: 'A', text: 'powiększony, prosty, odwrócony' },
      { id: 'B', text: 'powiększony, odwrócony, rzeczywisty' },
      { id: 'C', text: 'powiększony, odwrócony, pozorny' },
      { id: 'D', text: 'powiększony, prosty, rzeczywisty' }
    ],
    correctOptionId: 'C',
    explanation: 'Obraz w mikroskopie: powiekszonу, odwroconу (gora-dol i lewo-prawo), pozornу (powstaje za okularem, widoczny przez okular ale nie mozna go rzutowac).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-305',
    text: 'Przedmiot umieszczony w odległości równej połowie ogniskowej soczewki cienkiej wypukłej daje obraz:',
    options: [
      { id: 'A', text: 'pozorny, powiększony i prosty dokładnie w ognisku przedmiotowym' },
      { id: 'B', text: 'pozorny, pomniejszony i prosty dokładnie w ognisku przedmiotowym' },
      { id: 'C', text: 'pozorny, powiększony i prosty dokładnie w ognisku obrazowym' },
      { id: 'D', text: 'pozorny, pomniejszony i prosty dokładnie w ognisku obrazowym' }
    ],
    correctOptionId: 'A',
    explanation: 'Przedmiot w odleglosci f/2 od soczewki skupiajacej: obraz pozorny, powiekszony 2x, prosty, po tej samej stronie co przedmiot (przed ogniskiem).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-306',
    text: 'Astygmatyzm oka nie polega na',
    options: [
      { id: 'A', text: 'różnych wartościach refrakcji w przekrojach głównych' },
      { id: 'B', text: 'występowaniu torycznej powierzchni oka' },
      { id: 'C', text: 'różnych zdolnościach skupiających w przekrojach głównych' },
      { id: 'D', text: 'ujemnej wartości amplitudy akomodacji oka' }
    ],
    correctOptionId: 'D',
    explanation: 'Astygmatyzm: rozne wartosci refrakcji w roznych przekrojach (powierzchnia toryczna). NIE polega na ujemnej amplitudzie akomodacji - to by oznaczało prezbiopia.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-309',
    text: 'Aby zwiększyć zdolność rozdzielczą mikroskopu optycznego wprowadza się między obiektyw i preparat ciecz (olejek immersyjny), której współczynnik załamania n powinien być:',
    options: [
      { id: 'A', text: 'dowolną wartością z przedziału od 0 do 1' },
      { id: 'B', text: 'większy od 1' },
      { id: 'C', text: 'równy 0,5' },
      { id: 'D', text: 'równy 1' }
    ],
    correctOptionId: 'B',
    explanation: 'Immersja: osrodek miedzy obiektywem a preparatem o wspolczynniku zalamania n > 1 (olej n=1.5, woda n=1.33). Zwieksza aperture numeryczna A = n*sin(u).',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-311',
    text: 'Zdolność tworzenia na siatkówce oka obrazów przedmiotów bliskich i dalekich nazwiemy',
    options: [
      { id: 'A', text: 'adaptacją oka' },
      { id: 'B', text: 'akomodacją oka' },
      { id: 'C', text: 'zdolnością skupiającą oka' },
      { id: 'D', text: 'refrakcją oka' }
    ],
    correctOptionId: 'B',
    explanation: 'Akomodacja oka: zdolnosc zmiany ogniskowej soczewki (przez kurczenie miesnia rzeskowego) w celu ostrego widzenia na rozne odleglosci.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-312',
    text: 'Apertura numeryczna (A) wyrażana jest wzorem (n - współczynnik załamania, u - kąt aperturowy)',
    options: [
      { id: 'A', text: 'A = 2u * sin n' },
      { id: 'B', text: 'A = 2n * sin u' },
      { id: 'C', text: 'A = u * sin n' },
      { id: 'D', text: 'A = n * sin u' }
    ],
    correctOptionId: 'D',
    explanation: 'Apertura numeryczna: A = n * sin(u), gdzie n to wspolczynnik zalamania osrodka, u to polowa kata rozwarcia stozka swiatla wchodzacego do obiektywu.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-315',
    text: 'Prawo Bragga przedstawia równanie (gdzie: n - kolejne liczby naturalne, λ - długość fali, α - kąt pod którym obserwujemy wzmocnienie, a - odległość między płaszczyznami)',
    options: [
      { id: 'A', text: 'n * λ = 2 * a * sin2α' },
      { id: 'B', text: 'n * λ = a * sin2α' },
      { id: 'C', text: '2 * n * λ = a * sinα' },
      { id: 'D', text: 'n * λ = 2 * a * sinα' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Bragga: n*lambda = 2*d*sin(theta). Warunek konstruktywnej interferencji fal rozproszonych na plaszczyznach krystalicznych o odleglosci d.',
    topic: 'C-2',
  },
  {
    id: 'biofiz-w5-316',
    text: 'Przesloną aperturową oka jest',
    options: [
      { id: 'A', text: 'rogówka' },
      { id: 'B', text: 'soczewka' },
      { id: 'C', text: 'siatkówka' },
      { id: 'D', text: 'tęczówka' }
    ],
    correctOptionId: 'D',
    explanation: 'Przeslona aperturowa oka: teczowka (iris) z otworem - zrenica. Reguluje ilosc swiatla wchodzacego do oka. Srednica zrenicy: 2-8 mm.',
    topic: 'C-2',
  }
];

// C-3: 93 pytań
export const BIOFIZ_C3_QUESTIONS: Question[] = [
  {
    id: 'biofiz-c3-001',
    text: 'Zgodnie z prawem ciągłości przepływu, przepływ cieczy przez przewężenie naczynia powoduje, że prędkość cieczy w przewężeniu (w porównaniu do szerszej części naczynia) jest',
    options: [
      { id: 'A', text: 'uzależniona od miejsca przewężenia' },
      { id: 'B', text: 'mniejsza' },
      { id: 'C', text: 'taka sama' },
      { id: 'D', text: 'większa' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo ciaglosci przeplywu: A1*v1 = A2*v2. W przewezeniu pole przekroju jest mniejsze, wiec predkosc musi byc wieksza, by przepływ objetosciowy byl staly.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-002',
    text: 'Opór naczyniowy kapilary jest proporcjonalny do',
    options: [
      { id: 'A', text: 'gęstości cieczy i długości kapilary' },
      { id: 'B', text: 'jej promienia i współczynnika lepkości' },
      { id: 'C', text: 'jej długości i współczynnika lepkości' },
      { id: 'D', text: 'promienia w czwartej potędze i współczynnika lepkości cieczy' }
    ],
    correctOptionId: 'C',
    explanation: 'Opor naczyniowy R = 8*eta*L/(pi*r^4). Jest proporcjonalny do dlugosci L i lepkosci eta, odwrotnie proporcjonalny do r^4. Maly promien = duzy opor.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-003',
    text: 'Przeciętna wydajność serca u człowieka wynosi około',
    options: [
      { id: 'A', text: '24%' },
      { id: 'B', text: '14%(w spoczynku)' },
      { id: 'C', text: '4%' },
      { id: 'D', text: '40% (przy wysiłku)' }
    ],
    correctOptionId: 'B',
    explanation: 'Wydajnosc serca (sprawnosc) w spoczynku wynosi ok. 14-20%. Wiekszosc energii zamieniana jest na cieplo. Przy wysilku moze wzrosnac do 25-40%.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-004',
    text: 'Przeciętna objętość wyrzutowa serca u człowieka wynosi około',
    options: [
      { id: 'A', text: '7 ml' },
      { id: 'B', text: '0,7 ml' },
      { id: 'C', text: '70 ml' },
      { id: 'D', text: '700 ml' }
    ],
    correctOptionId: 'C',
    explanation: 'Objetosc wyrzutowa serca (SV - stroke volume) wynosi ok. 70 ml w spoczynku. Pojemnosc minutowa = SV * HR = 70 ml * 70/min = ok. 5 L/min.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-005',
    text: 'Wraz z oddalaniem się w układzie krwionośnym (krążenie duże, zgodne z przepływem krwi) od serca średnia prędkość krwi w naczyniach',
    options: [
      { id: 'A', text: 'maleje w układzie tętniczym a potem rośnie w układzie żylnym' },
      { id: 'B', text: 'rośnie w układzie tętniczym a potem maleje w układzie żylnym' },
      { id: 'C', text: 'maleje zarówno w układzie tętniczym jak i w układzie żylnym' },
      { id: 'D', text: 'rośnie w układzie tętniczym a następnie jest stała w układzie żylnym' }
    ],
    correctOptionId: 'A',
    explanation: 'Cisnienie krwi maleje w ukladzie tetniczym (od aorty do kapilar), a potem rosnie w ukladzie zylnym (powrot do serca). Gradient cisnienia napedza przeplyw.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-006',
    text: 'Ciśnieniem transmularnym nazwiemy różnicę między ciśnieniem krwi',
    options: [
      { id: 'A', text: 'w aorcie a ciśnieniem w żyle głównej' },
      { id: 'B', text: 'w naczyniu a ciśnieniem w otaczających tkankach' },
      { id: 'C', text: 'w tętnicy płucnej a ciśnieniem w żyle płucnej' },
      { id: 'D', text: 'w małych tętniczkach a ciśnieniem w naczyniach włosowatych' }
    ],
    correctOptionId: 'B',
    explanation: 'Cisnienie transmuralne to roznica miedzy cisnieniem wewnatrz naczynia a cisnieniem w otaczajacych tkankach. Okresla obciazenie sciany naczynia.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-007',
    text: 'Prawo mówiące, że suma ciśnień: statycznego, dynamicznego i hydrostatycznego jest stała w naczyniach połączonych szeregowo nazwiemy prawem',
    options: [
      { id: 'A', text: 'Bernouliego' },
      { id: 'B', text: 'ciągłości przepływu' },
      { id: 'C', text: 'Poiseuille’a' },
      { id: 'D', text: 'Newtona' }
    ],
    correctOptionId: 'A',
    explanation: 'Rownanie Bernoulliego: p + (1/2)*rho*v^2 + rho*g*h = const. Suma cisnienia statycznego, dynamicznego i hydrostatycznego jest stala wzdluz linii pradu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-008',
    text: 'Prędkość fali tętna w porównaniu ze średnią prędkością krwi w aorcie jest',
    options: [
      { id: 'A', text: 'ponad dziesięć razy większa' },
      { id: 'B', text: 'około dwa razy mniejsza' },
      { id: 'C', text: 'około dwa razy większa' },
      { id: 'D', text: 'taka sama' }
    ],
    correctOptionId: 'A',
    explanation: 'Fala tetna rozchodzi sie z predkoscia ok. 5-10 m/s, podczas gdy srednia predkosc krwi w aorcie to ok. 0.3-0.5 m/s. Fala tetna jest ponad 10x szybsza.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-009',
    text: 'Krążenie duże w układzie krwionośnym zaczyna się w',
    options: [
      { id: 'A', text: 'prawej komorze a kończy w lewej komorze' },
      { id: 'B', text: 'lewej komorze a kończy się w prawej komorze' },
      { id: 'C', text: 'prawej komorze a kończy się w lewym przedsionku' },
      { id: 'D', text: 'lewej komorze a kończy się w prawym przedsionku' }
    ],
    correctOptionId: 'D',
    explanation: 'Krazenie duze (systemowe): lewa komora -> aorta -> tkanki -> zyly -> prawy przedsionek. Krazenie male: prawa komora -> pluca -> lewy przedsionek.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-010',
    text: 'Kapilara o tej samej długości ale o dwukrotnie większym promieniu będzie miała opór naczyniowy dla tej samej cieczy',
    options: [
      { id: 'A', text: '2 razy mniejszy' },
      { id: 'B', text: '16 razy większy' },
      { id: 'C', text: '2 razy większy' },
      { id: 'D', text: '16 razy mniejszy' }
    ],
    correctOptionId: 'D',
    explanation: 'Opor R ~ 1/r^4. Dwukrotnie wiekszy promien: R2 = R1/(2^4) = R1/16, czyli opor jest 16 razy mniejszy. Maly promien dramatycznie zwieksza opor.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-011',
    text: 'Krew jest cieczą nienewtonowską i tiksotropową. Wzrost lepkości krwi jest powodowany przez',
    options: [
      { id: 'A', text: 'zwiększenie stopnia elongacji erytrocytów przy dużych prędkościach ścinania' },
      { id: 'B', text: 'zmniejszenie temperatury krwi lub wzrost hematokrytu' },
      { id: 'C', text: 'zmniejszenie temperatury krwi lub hematokrytu' },
      { id: 'D', text: 'zmniejszenie stopnia agregacji erytrocytów przy małych prędkościach ścinania' }
    ],
    correctOptionId: 'B',
    explanation: 'Lepkosc krwi rosnie przy: nizszej temperaturze, wyzszym hematokrycie, agregacji erytrocytow. Krew jest cieczą tiksotropowa - lepkosc zalezy od szybkosci scinania.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-012',
    text: 'W metodzie Stokesa wyznaczania współczynnika lepkości obserwujemy kroplę cieczy opadająca w cieczy o mniejszej gęstości. Jeśli siły działające na krople opadającą w cieczy lepkiej równoważą się i kropla porusza się ruchem jednostajnym, to o siłach działających na kulkę możemy powiedzieć, że',
    options: [
      { id: 'A', text: 'siły ciężkości i lepkości są równoważone przez siłę wyporu' },
      { id: 'B', text: 'siły ciężkości i wyporu są równoważone przez siłę lepkości' },
      { id: 'C', text: 'siły lepkości i wyporu są równoważone przez siłę ciężkości' },
      { id: 'D', text: 'siła lepkości jest równoważona przez siłę ciężkości' }
    ],
    correctOptionId: 'C',
    explanation: 'Metoda Stokesa: kulka osiaga predkosc graniczna gdy sila ciezkosci jest równowazona przez sume sily wyporu i sily lepkosci. F_g = F_wyporu + F_lepkosci.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-013',
    text: 'Zmniejszenie stopnia agregacji krwinek czerwonych, przy dużych szybkościach ścinania',
    options: [
      { id: 'A', text: 'nie wpływa na lepkość krwi' },
      { id: 'B', text: 'powoduje zmniejszenie lepkości krwi' },
      { id: 'C', text: 'powoduje wzrost lub zmniejszenie lepkości krwi w zależności od promienia naczynia, przez które przepływa krew' },
      { id: 'D', text: 'powoduje wzrost lepkości krwi' }
    ],
    correctOptionId: 'B',
    explanation: 'Przy duzych szybkosciach scinania agregaty erytrocytow rozpadaja sie, co zmniejsza lepkosc krwi. Krew staje sie bardziej plynna przy szybszym przeplywie.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-014',
    text: 'Wzrost temperatury krwi powoduje',
    options: [
      { id: 'A', text: 'zmniejszenie lepkości względnej krwi natomiast lepkość bezwzględna prawie nie zmienia się' },
      { id: 'B', text: 'zmniejszenie zarówno lepkości bezwzględnej jak i względnej krwi' },
      { id: 'C', text: 'zwiększenie zarówno lepkości bezwzględnej jak i względnej krwi' },
      { id: 'D', text: 'zmniejszenie lepkości bezwzględnej krwi natomiast lepkość względna prawie nie zmienia się' }
    ],
    correctOptionId: 'D',
    explanation: 'Wzrost temperatury zmniejsza lepkosc bezwzgledna (ciecz staje sie bardziej plynna). Lepkosc wzgledna (stosunek do wody) prawie sie nie zmienia, bo woda tez staje sie mniej lepka.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-015',
    text: 'W trakcie przepływu krwi przez naczynia krwionośne na lepkość krwi mogą wpływać różne czynniki. Powoduje to, że lepkość krwi może być różna w różnych częściach układu naczyniowego. Jednym ze zjawisk wpływających na lepkość krwi to efekt Magnusa. Można go wyjaśnić poprzez',
    options: [
      { id: 'A', text: 'zjawisko osiowej akumulacji erytrocytów' },
      { id: 'B', text: 'zależność hematokrytu od sposobu przepływu krwi' },
      { id: 'C', text: 'wpływ ciśnienia krwi w naczyniu na przepływ erytrocytów w naczyniu' },
      { id: 'D', text: 'zjawisko pozaosiowego przepływu krwi' }
    ],
    correctOptionId: 'A',
    explanation: 'Akumulacja osiowa erytrocytow (efekt Fahraeus-Lindqvist): czerwone krwinki gromadza sie w osi naczynia, przy scianach plynie osocze. Zmniejsza to pozorna lepkosc w malych naczyniach.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-016',
    text: 'Po wkropieniu kropli cieczy o większej gęstości niż ciecz w naczyniu, kropla cieczy zaczyna opadać ruchem niejednostajnie przyśpieszonym. Przyśpieszenie w tym ruchu stopniowo zmniejsza się (do zera) na skutek',
    options: [
      { id: 'A', text: 'zwiększania się siły lepkości ze względu na malejącą prędkość opadania kropli' },
      { id: 'B', text: 'zmniejszania się siły lepkości ze względu na malejącą prędkość opadania kropli' },
      { id: 'C', text: 'zwiększania się siły lepkości ze względu na rosnącą prędkość opadania kropli' },
      { id: 'D', text: 'zmniejszania się siły lepkości ze względu na rosnącą prędkość opadania kropli' }
    ],
    correctOptionId: 'C',
    explanation: 'Kropla przyspieszajac zwieksza predkosc, co zwieksza sile lepkosci (F = 6*pi*eta*r*v). W koncu sila lepkosci zrownowazy sile wypadkowa i kropla osiagnie predkosc graniczna.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-017',
    text: 'Przy zapisie wartości mierzonych ciśnień stosujemy przedrostki pozwalające na wygodniejszy zapis wartości mierzonego ciśnienia. Jednostka 1 MPa (megapaskal) jest równa',
    options: [
      { id: 'A', text: '10^3 Pa' },
      { id: 'B', text: '10^9 Pa' },
      { id: 'C', text: '10^6 Pa' },
      { id: 'D', text: '10^2 Pa' }
    ],
    correctOptionId: 'C',
    explanation: '1 MPa (megapaskal) = 10⁶ Pa. Przedrostek MEGA = milion. Dla porównania: ciśnienie krwi ~120 mmHg = ~16 kPa = ~0.016 MPa. Ciśnienie w oponach samochodu ~2 atm = ~0.2 MPa. MPa to duża jednostka - używana do ciśnień w materiałach, hydraulice.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-018',
    text: 'Każde ciało poruszające się w ośrodku lepkim doznaje siły oporu, przeciwnie skierowanej do prędkości ciała. Siła oporu działająca na ciało w kształcie kuli, poruszające się ze stałą prędkością jest proporcjonalna',
    options: [
      { id: 'A', text: 'do promienia kuli a odwrotnie proporcjonalna do współczynnika lepkości ośrodka' },
      { id: 'B', text: 'tylko do lepkości ośrodka' },
      { id: 'C', text: 'tylko do promienia kuli' },
      { id: 'D', text: 'do współczynnika lepkości ośrodka i promienia kuli' }
    ],
    correctOptionId: 'D',
    explanation: 'Sila Stokesa: F = 6*pi*eta*r*v. Proporcjonalna do wspolczynnika lepkosci eta, promienia kuli r i predkosci v. Dziala przeciwnie do kierunku ruchu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-019',
    text: 'Głównym elementem wiskozymetru Ostwalda jest kapilara, przez którą przepuszczamy określoną objętość cieczy. Wykorzystując prawo Poiseuille’a przy wyznaczaniu lepkości cieczy metodą wiskozymetryczną możemy stwierdzić że lepkość cieczy przepływającej przez kapilarę (przy ustalonej objętości - objętość górnego zbiorniczka) jest proporcjonalna do',
    options: [
      { id: 'A', text: 'czasu przepływu przez kapilarę i gęstości cieczy' },
      { id: 'B', text: 'czasu przepływu przez kapilarę i objętości cieczy' },
      { id: 'C', text: 'czasu przepływu przez kapilarę a odwrotnie proporcjonalna do gęstości cieczy' },
      { id: 'D', text: 'gęstości cieczy a odwrotnie proporcjonalna do objętości cieczy' }
    ],
    correctOptionId: 'A',
    explanation: 'Wiskozymetr Ostwalda: lepkosc proporcjonalna do czasu przeplywu i gestosci cieczy. eta = K*rho*t, gdzie K to stala aparatu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-021',
    text: 'Jeśli w czasie laminarnego przepływu cieczy przez rurkę o sztywnych ściankach przy ustalonej różnicy ciśnień na końcach naczynia, nastąpi czterokrotny wzrost lepkości cieczy to strumie objętościowy dla przepływającej cieczy',
    options: [
      { id: 'A', text: 'zmaleje dwukrotnie' },
      { id: 'B', text: 'wzrośnie czterokrotnie' },
      { id: 'C', text: 'zmaleje czterokrotnie' },
      { id: 'D', text: 'wzrośnie dwukrotnie' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawo Poiseuille: Strumień objętościowy jest odwrotnie proporcjonalny do lepkości cieczy, co oznacza, że czterokrotny wzrost lepkości powoduje czterokrotne zmniejszenie przepływu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-022',
    text: 'Współczynnik lepkości cieczy zależy od temperatury, przy czym wzrost temperatury najczęściej powoduje zmniejszenie współczynnika lepkości. Określ parametry występujące w poniższym wzorze zależności lepkości od temperatury',
    options: [
      { id: 'A', text: 'k - stała Boltzmana, T - temperatura w skali Kelwina a w jest energią aktywacji lepkości a' },
      { id: 'B', text: 'k - stała Faraday’a, T - temperatura w skali Celcjusza a w jest siłą aktywacji lepkości a' },
      { id: 'C', text: 'k - stała Faraday’a, T - temperatura w skali Celcjusza a w jest energią aktywacji lepkości a' },
      { id: 'D', text: 'k - stała Boltzmana, T - temperatura w skali Kelwina a w jest siłą aktywacji lepkości a' }
    ],
    correctOptionId: 'A',
    explanation: 'Zaleznosc lepkosci od temperatury: eta = A*exp(W/(k*T)), gdzie k to stala Boltzmanna, T temperatura w Kelwinach, W energia aktywacji przeplywu lepkiego.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-023',
    text: 'Ciecze ze względu na ich zachowanie się w trakcie przepływu dzielimy na kilka typów, jednym z nich jest tzw. tiksotropia. Ciecz zaliczamy do cieczy tiksotropowej gdy',
    options: [
      { id: 'A', text: 'współczynnik lepkości nie zależy od szybkości ścinania' },
      { id: 'B', text: 'krzywa płynięcia nie wykazuje histerezy, natomiast obserwujemy liniowy charakter krzywej płynięcia' },
      { id: 'C', text: 'krzywa płynięcia cechuje się histerezą a współczynnik lepkości zależy od szybkości ścinania' },
      { id: 'D', text: 'krzywa płynięcia nie wykazuje histerezy, natomiast obserwujemy nieliniowy charakter krzywej płynięcia' }
    ],
    correctOptionId: 'C',
    explanation: 'Tiksotropia to zjawisko „pamięci cieczy”, w którym lepkość zmienia się w czasie pod wpływem działania sił (np. mieszania), a proces niszczenia i powolnej odbudowy struktury wewnętrznej tworzy na wykresie charakterystyczną pętlę histerezy.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-024',
    text: 'Ze względu na właściwości lepkie krew nie można zaliczyć do cieczy',
    options: [
      { id: 'A', text: 'nienewtonowskich' },
      { id: 'B', text: 'pseudoplastycznych' },
      { id: 'C', text: 'newtonowskich' },
      { id: 'D', text: 'tiksotropowych' }
    ],
    correctOptionId: 'C',
    explanation: 'Krew NIE jest cieczą newtonowska. Jest cieczą nieniutonowska, pseudoplastyczna i tiksotropowa - jej lepkosc zalezy od szybkosci scinania i historii przeplywu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-025',
    text: 'Ciecz Newtonowska jest cieczą wzorcową, dla której krzywa płynięcia przedstawiona na wykresie zależności naprężenia ścinającego od szybkości ścinania jest',
    options: [
      { id: 'A', text: 'linią prostą przechodzącą przez początek układu współrzędnych i nachyloną kątem zależnym od rodzaju cieczy' },
      { id: 'B', text: 'linią prostą nie przechodzącą przez początek układu współrzędnych i nachyloną pod kątem zależnym od rodzaju cieczy' },
      { id: 'C', text: 'hiperbolą nie przechodzącą przez początek układu współrzędnych' },
      { id: 'D', text: 'parabolą przechodzącą przez początek układu współrzędnych' }
    ],
    correctOptionId: 'A',
    explanation: 'Ciecz newtonowska: krzywa plynięcia to linia prosta przechodzaca przez poczatek ukladu, nachylona pod katem rownym wspolczynnikowi lepkosci. tau = eta * (dv/dy).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-026',
    text: 'Graniczna liczba lepkościowa określa:',
    options: [
      { id: 'A', text: 'granicę do jakiej zmierza lepkość roztworu przy stężeniu dążącym do zera' },
      { id: 'B', text: 'granicę do jakiej zmierza iloraz lepkości właściwej i stężenia przy stężeniu dążącym do zera' },
      { id: 'C', text: 'maksymalna wartość lepkości cieczy' },
      { id: 'D', text: 'minimalną wartość lepkości cieczy' }
    ],
    correctOptionId: 'B',
    explanation: 'Graniczna liczba lepkosciowa [eta] = lim(c->0) [eta_sp/c], gdzie eta_sp to lepkosc wlasciwa. Charakteryzuje pojedyncza czasteczke polimeru w roztworze.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-027',
    text: 'Wzrost lepkości krwi powoduje:',
    options: [
      { id: 'A', text: 'zmniejszenie hematokrytu i zmniejszenie temperatury krwi' },
      { id: 'B', text: 'zwiększenie hematokrytu i zwiększenie temperatury krwi' },
      { id: 'C', text: 'wzrost hematokrytu i zmniejszenie temperatury krwi' },
      { id: 'D', text: 'zmniejszenie hematokrytu i wzrost temperatury krwi' }
    ],
    correctOptionId: 'C',
    explanation: 'Lepkosc krwi rosnie przy: wyzszym hematokrycie (wiecej komorek) i nizszej temperaturze (wieksza lepkosc osocza). Odwrotne czynniki zmniejszaja lepkosc.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-028',
    text: 'Zaznacz prawidłowe stwierdzenie dotyczące lepkości krwi',
    options: [
      { id: 'A', text: 'Pełna krew jest cieczą nieniutonowską' },
      { id: 'B', text: 'Pełna krew nie jest cieczą o właściwościach tiksotropowych' },
      { id: 'C', text: 'Lepkość krwi nie zależy od hematokrytu' },
      { id: 'D', text: 'Lepkość krwi nie zależy od szybkości jej przepływu' }
    ],
    correctOptionId: 'A',
    explanation: 'Pełna krew jest nieniutonowska, tiksotropowa, jej lepkość zależy od hematokrytu i szybkosci przepływu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-030',
    text: 'Zjawisko akumulacji osiowej krwinek wpływa na lepkość krwi i powoduje',
    options: [
      { id: 'A', text: 'zmniejszenie lepkości krwi' },
      { id: 'B', text: 'stałą lepkość krwi niezależnie od średnicy naczynia' },
      { id: 'C', text: 'wzrost lepkości krwi' }
    ],
    correctOptionId: 'A',
    explanation: 'Akumulacja osiowa (efekt Fahraeus-Lindqvist) zmniejsza pozorna lepkosc krwi w malych naczyniach. Erytrocyty plyna w osi, przy scianach jest osocze o mniejszej lepkosci.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-031',
    text: 'Na załączonym wykresie przedstawiono',
    imageUrl: '/images/biofizyka/biofiz-c3-031.png',
    options: [
      { id: 'A', text: 'histerezę krzywej płynięcia cieczy newtonowskich' },
      { id: 'B', text: 'zależność szybkości przepływu krwi od średnicy naczynia' },
      { id: 'C', text: 'histerezę krzywej płynięcia cieczy tiksotropowej' },
      { id: 'D', text: 'lepkość cieczy tiksotropowej' }
    ],
    correctOptionId: 'C',
    explanation: 'Histereza krzywej plynięcia jest typowa dla cieczy tiksotropowych jak krew. Krzywa przy wzroście i spadku szybkosci scinania nie pokrywa sie.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-032',
    text: 'Do makroreologicznych czynników lepkościowych krwi należą',
    options: [
      { id: 'A', text: 'ciśnienie' },
      { id: 'B', text: 'agregacja erytrocytów' },
      { id: 'C', text: 'odkształcenie erytrocytów' },
      { id: 'D', text: 'hematokryt' }
    ],
    correctOptionId: 'D',
    explanation: 'Makroreologiczne czynniki lepkosciowe krwi to: hematokryt, lepkosc osocza, temperatura. Agregacja i odksztalcalnosc erytrocytow to czynniki mikroreologiczne.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-033',
    text: 'Jakie zjawisko ma największy wpływ na lepkość krwi przy stałym hematokrycie i małych prędkościach ścinania?',
    options: [
      { id: 'A', text: 'zwiększona agregacja erytrocytów' },
      { id: 'B', text: 'zmniejszona odkształcalność erytrocytów' },
      { id: 'C', text: 'zmniejszona agregacja erytrocytów' },
      { id: 'D', text: 'zwiększona odkształcalność erytrocytów' }
    ],
    correctOptionId: 'A',
    explanation: 'Przy malych predkosciach scinania dominuje agregacja erytrocytow - krwinki tworza rulony (rouleaux), co znacznie zwiększa lepkosc krwi.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-034',
    text: 'W jaki sposób lepkość krwi zależy od temperatury?',
    options: [
      { id: 'A', text: 'zmniejsza się z obniżeniem' },
      { id: 'B', text: 'nie zależy od temperatury' },
      { id: 'C', text: 'zwiększa się ze wzrostem temperatury' },
      { id: 'D', text: 'zwiększa się z obniżeniem temperatury' }
    ],
    correctOptionId: 'D',
    explanation: 'Lepkosc krwi zwieksza sie z obnizeniem temperatury. Nizszа temperatura = wolniejsze ruchy czasteczek = wieksze tarcie wewnetrzne = wieksza lepkosc.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-035',
    text: 'Kulka zanurzona w cieczy zaczyna opadać. Siła działająca na tę kulkę, skierowana pionowo do góry to',
    options: [
      { id: 'A', text: 'siła ciężkości' },
      { id: 'B', text: 'siła wyporu hydrostatycznego' },
      { id: 'C', text: 'siła lepkości' },
      { id: 'D', text: 'B i C prawidłowe' }
    ],
    correctOptionId: 'D',
    explanation: 'Sila wyporu hydrostatycznego (Archimedesa) dziala pionowo do gory - przeciwnie do sily ciezkosci. F_wyporu = rho_cieczy * V * g.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-036',
    text: 'Lepkością nie jest',
    options: [
      { id: 'A', text: 'właściwość materii związaną z oddziaływaniem międzycząsteczkowym' },
      { id: 'B', text: 'tarcie wewnętrzne' },
      { id: 'C', text: 'opór przeciw płynięciu powstający na granicy płynu i ścianek naczynia' },
      { id: 'D', text: 'zdolność cieczy do stawiania oporu przy wzajemnym przesuwaniu się cząstek' }
    ],
    correctOptionId: 'C',
    explanation: 'Lepkosc to tarcie wewnetrzne cieczy, opor przy wzajemnym przesuwaniu warstw. Opor na granicy plyny-scianka to cos innego - to warunek brzegowy (brak poslizgu).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-037',
    text: 'Od czego wprost zależy współczynnik lepkości dynamicznej dla cieczy newtonowskiej',
    options: [
      { id: 'A', text: 'od charakteru ruchu (laminarny, turbulentny)' },
      { id: 'B', text: 'od temperatury cieczy i rodzaju cieczy' },
      { id: 'C', text: 'od stanu skupienia' },
      { id: 'D', text: 'od gęstości cieczy' }
    ],
    correctOptionId: 'B',
    explanation: 'Wspolczynnik lepkosci dynamicznej cieczy newtonowskiej zalezy od temperatury i rodzaju cieczy. Nie zalezy od szybkosci scinania (definicja cieczy newtonowskiej).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-c3-038',
    text: 'Lepkość pozorna krwi jest funkcją:',
    options: [
      { id: 'A', text: 'rosnącą w zależności od temperatury' },
      { id: 'B', text: 'malejąca w zależności od temperatury' },
      { id: 'C', text: 'malejącą prędkości ścinania' },
      { id: 'D', text: 'rosnącą prędkości ścinania' }
    ],
    correctOptionId: 'C',
    explanation: 'Lepkosc pozorna krwi jest funkcja malejaca szybkosci scinania - im szybszy przeplyw, tym mniejsza lepkosc (rozpad agregatow, elongacja erytrocytow). To cecha cieczy pseudoplastycznej.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-040',
    text: 'Obniżenie lub podwyższenie ciśnienia w otoczeniu powoduje w gazach znajdujących się w organizmie zmiany określone prawem Boyle’a-Mariotte\'a. Zaznacz prawidłową odpowiedź',
    options: [
      { id: 'A', text: 'wraz ze wzrostem ciśnienia wzrasta objętość gazu' },
      { id: 'B', text: 'wraz ze spadkiem ciśnienia zmniejsza się objętość gazu' },
      { id: 'C', text: 'zmiana ciśnienia nie ma wpływu na objętość gazu' },
      { id: 'D', text: 'wraz ze spadkiem ciśnienia wzrasta objętość gazu' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Boylei-Mariottea: p*V = const przy T=const. Spadek cisnienia zewnetrznego powoduje wzrost objetosci gazu (pecherzyki powietrza przy wynurzaniu).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-041',
    text: 'Efektem Magnusa można wyjaśnić',
    options: [
      { id: 'A', text: 'zależność lepkości krwi od hematokrytu' },
      { id: 'B', text: 'akumulację osiową krwinek' },
      { id: 'C', text: 'zależność lepkości krwi od ciśnienia' },
      { id: 'D', text: 'zależność lepkości krwi od temperatury' }
    ],
    correctOptionId: 'B',
    explanation: 'Efekt Magnusa wyjaśnia akumulację osiową krwinek - obrotowa kula w plynie doznaję siły prostopadłej do kierunku ruchu, pchającej ja do osi naczynia.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-048',
    text: 'Iloraz naprężenia ścinającego do prędkości ścinania dla płynów nazywamy',
    options: [
      { id: 'A', text: 'ruchem burzliwym' },
      { id: 'B', text: 'napięciem powierzchniowym' },
      { id: 'C', text: 'lepkością' },
      { id: 'D', text: 'oporem naczyniowym' }
    ],
    correctOptionId: 'C',
    explanation: 'Lepkość (dynamiczna) eta = naprężenie ścinające / prędkość ścinania = tau / (dv/dy). Jednostka: Pa*s.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-055',
    text: 'Na opór przepływu wpływa',
    options: [
      { id: 'A', text: 'tylko czynnik lepkościowy' },
      { id: 'B', text: 'żadna odpowiedź nie jest poprawna' },
      { id: 'C', text: 'tylko czynnik geometryczny' },
      { id: 'D', text: 'czynnik lepkościowy i czynnik geometryczny' }
    ],
    correctOptionId: 'D',
    explanation: 'Opór naczyniowy zależy od: czynnika geometrycznego (długość, promień naczynia) i lepkościowego (lepkość krwi). R = 8*eta*L/(pi*r^4).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-060',
    text: 'Żyły są',
    options: [
      { id: 'A', text: 'układem ciśnieniowym' },
      { id: 'B', text: 'układem pojemnościowym' },
      { id: 'C', text: 'układem nie zmieniającym się' },
      { id: 'D', text: 'żadnym z wymienionych' }
    ],
    correctOptionId: 'B',
    explanation: 'Żyły to układ pojemnościowy (niskociśnieniowy) - zawierają ok. 65% objętości krwi. Tętnice to układ ciśnieniowy (wysokociśnieniowy).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-061',
    text: 'Krzywa zależności naprężenia ścinającego od prędkości ścinania dla cieczy newtonowskiej jest',
    options: [
      { id: 'A', text: 'linią prostą nie przechodzącą przez początek układu współrzędnych' },
      { id: 'B', text: 'krzywą wykładniczą' },
      { id: 'C', text: 'linią prostą przechodzącą przez początek układu współrzędnych' },
      { id: 'D', text: 'linią prostą poziomą' }
    ],
    correctOptionId: 'C',
    explanation: 'Ciecz newtonowska: tau = eta * (dv/dy) - liniowa zależność przez początek układu współrzędnych. Nachylenie = lepkość.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-062',
    text: 'Zgodnie z prawem Laplace’a ciśnienie wywierane na ściany naczynia jest',
    options: [
      { id: 'A', text: 'równe iloczynowi napięcia sprężystego i promienia przewodu' },
      { id: 'B', text: 'wprost proporcjonalne do promienia przewodu' },
      { id: 'C', text: 'odwrotnie proporcjonalne do napięcia sprężystego' },
      { id: 'D', text: 'wprost proporcjonalne do napięcia sprężystego' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Laplacea: p = T/r (lub T*2/r dla sfery). Ciśnienie wprost proporcjonalne do napięcia sprężystego T, odwrotnie do promienia r.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-065',
    text: 'Opór naczyniowy można obliczyć z prawa Poiseuille\'a jako iloraz różnicy ciśnień na końcach przewodu do',
    options: [
      { id: 'A', text: 'długości przewodu' },
      { id: 'B', text: 'promienia przewodu' },
      { id: 'C', text: 'strumienia objętości' },
      { id: 'D', text: 'lepkości' }
    ],
    correctOptionId: 'C',
    explanation: 'Opór naczyniowy R = delta_p / Q (różnica ciśnień / strumień objętościowy). Analogia do prawa Ohma: R = U/I.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-066',
    text: 'Wartość liczby Reynoldsa zależy',
    options: [
      { id: 'A', text: 'wprost proporcjonalnie od wartości prędkości przepływu' },
      { id: 'B', text: 'wprost proporcjonalnie od wartości kwadratu prędkości przepływu' },
      { id: 'C', text: 'odwrotnie proporcjonalnie od wartości prędkości przepływu' },
      { id: 'D', text: 'odwrotnie proporcjonalnie od wartości kwadratu prędkości przepływu' }
    ],
    correctOptionId: 'A',
    explanation: 'Liczba Reynoldsa Re = rho*v*d/eta. Wprost proporcjonalna do prędkości v. Re > 2300 = przepływ turbulentny.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-067',
    text: 'Wyznaczanie lepkości cieczy wiskozymetrem Ostwalda polega na',
    options: [
      { id: 'A', text: 'liczeniu kropel cieczy badanej i cieczy wzorcowej wypływających z wiskozymetru' },
      { id: 'B', text: 'pomiarze czasów napełniania zbiornika o jednakowej objętości V cieczą badaną i cieczą wzorcową' },
      { id: 'C', text: 'pomiarze czasów przepływu przez kapilarę wiskozymetru jednakowej objętości V cieczy badanej i cieczy wzorcowej' },
      { id: 'D', text: 'pomiarze czasu opadania kropli cieczy badanej w cylindrze z olejem' }
    ],
    correctOptionId: 'C',
    explanation: 'Wiskozymetr Ostwalda: porównanie czasów przepływu tej samej objętości cieczy badanej i wzorcowej przez kapilarę. eta/eta_0 = (t*rho)/(t_0*rho_0).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-071',
    text: 'Do pomiaru lepkości nie służy',
    options: [
      { id: 'A', text: 'wiskozymetr Ubbelohde’a' },
      { id: 'B', text: 'wiskozymetr rotacyjny' },
      { id: 'C', text: 'wiskozymetr Ostwalda' },
      { id: 'D', text: 'stalagmometr' }
    ],
    correctOptionId: 'D',
    explanation: 'Stalagmometr służy do pomiaru napięcia powierzchniowego (metoda kropli). Wiskozymetry (Ostwalda, Ubbelohde, rotacyjny) mierzą lepkość.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-073',
    text: 'Lepkość krwi',
    options: [
      { id: 'A', text: 'zwiększa się gdy temperatura maleje' },
      { id: 'B', text: 'zmniejsza się gdy temperatura maleje' },
      { id: 'C', text: 'nie zależy od temperatury' },
      { id: 'D', text: 'dla temperatury poniżej 37 stopni Celsjusza maleje, a powyżej 37 stopni rośnie z temperaturą' }
    ],
    correctOptionId: 'A',
    explanation: 'Lepkość krwi zwiększa się gdy temperatura maleje. Niższa temperatura = wolniejsze ruchy cząsteczek = większe tarcie wewnętrzne.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-074',
    text: 'Zwiększenie stopnia agregacji krwinek czerwonych, przy małych szybkościach ścinania',
    options: [
      { id: 'A', text: 'powoduje obniżenie lepkości krwi' },
      { id: 'B', text: 'powoduje wzrost lepkości krwi' },
      { id: 'C', text: 'powoduje wzrost lub obniżenie lepkości krwi w zależności od promienia naczynia' },
      { id: 'D', text: 'nie wpływa na lepkość krwi' }
    ],
    correctOptionId: 'B',
    explanation: 'Większa agregacja erytrocytów (przy małych szybkościach ścinania) = większa lepkość krwi. Erytrocyty tworzą rulony (rouleaux).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-082',
    text: 'Współczynnik sedymentacji',
    options: [
      { id: 'A', text: 'jest iloczynem strumienia dyfuzji i strumienia sedymentacji' },
      { id: 'B', text: 'jest iloczynem prędkości sedymentacji i przyspieszenia odśrodkowego' },
      { id: 'C', text: 'jest zawsze równy współczynnikowi dyfuzji' },
      { id: 'D', text: 'jest ilorazem prędkości sedymentacji do przyspieszenia odśrodkowego' }
    ],
    correctOptionId: 'D',
    explanation: 'Współczynnik sedymentacji s = v/a, gdzie v to prędkość sedymentacji, a to przyspieszenie odśrodkowe. Jednostka: svedberg (S) = 10^-13 s.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-087',
    text: 'Rolę rezerwuaru energii w układzie krążenia spełnia',
    options: [
      { id: 'A', text: 'układ żylny' },
      { id: 'B', text: 'układ tętniczy' },
      { id: 'C', text: 'grawitacja' },
      { id: 'D', text: 'żaden z wymienionych' }
    ],
    correctOptionId: 'B',
    explanation: 'Układ tętniczy pełni rolę rezerwuaru energii - sprężyste ściany aorty magazynują energię podczas skurczu i oddają ją podczas rozkurczu (efekt Windkessela).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-092',
    text: 'Wskaż siły działające na obiekty w roztworze poruszające się ruchem jednostajnym podczas sedymentacji w ultrawirówce:',
    options: [
      { id: 'A', text: 'siła wyporu jest równoważona przez siły ośrodkową i oporu' },
      { id: 'B', text: 'siła odśrodkowa jest równoważona przez siły wyporu i oporu' },
      { id: 'C', text: 'siła odśrodkowa jest równoważona przez siłę oporu' },
      { id: 'D', text: 'siła wyporu jest równoważona przez siły ośrodkową i oporu' }
    ],
    correctOptionId: 'B',
    explanation: 'Przy sedymentacji z v=const: siła odśrodkowa = siła wyporu + siła oporu. F_odsrodkowa = F_wyporu + F_Stokesa.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-100',
    text: 'Który ze strumieni cieplnych zależy od różnicy temperatur skóry i otoczenia?',
    options: [
      { id: 'A', text: 'strumień konwekcyjny' },
      { id: 'B', text: 'żaden ze strumieni' },
      { id: 'C', text: 'strumień promieniowania' },
      { id: 'D', text: 'strumień parowania' }
    ],
    correctOptionId: 'A',
    explanation: 'Strumień konwekcyjny zależy od różnicy temperatur skóry i otoczenia: Q = h*A*(T_skory - T_otoczenia). h to współczynnik przejmowania ciepła.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-108',
    text: 'Ruch krwi wywołany jest:',
    options: [
      { id: 'A', text: 'ciśnieniem hydrostatycznym niezależnie od różnicy ciśnień układu tętniczego i żylnego' },
      { id: 'B', text: 'stałym ciśnieniem układu tętniczego i żylnego' },
      { id: 'C', text: 'ciśnieniem grawitacyjnym działającym na układ tętniczy i żylny' },
      { id: 'D', text: 'różnicą ciśnień między układem tętniczym i żylnym' }
    ],
    correctOptionId: 'D',
    explanation: 'Krew płynie dzięki różnicy ciśnień między układem tętniczym (wysokie ciśnienie) a żylnym (niskie ciśnienie). Gradient ciśnienia napędza przepływ.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-110',
    text: 'Prawo Bernouliego:',
    options: [
      { id: 'A', text: 'określa zależność pomiędzy ciśnieniem statycznym i dynamicznym cieczy' },
      { id: 'B', text: 'dotyczy wyznaczania niezależnych stężeń' },
      { id: 'C', text: 'służy do obliczenia aktywności źródła promieniotwórczego' },
      { id: 'D', text: 'dotyczy obliczenia natężenia prądu w układzie RC' }
    ],
    correctOptionId: 'A',
    explanation: 'Równanie Bernoulliego: p + (1/2)*rho*v^2 + rho*g*h = const. Określa zależność między ciśnieniem statycznym, dynamicznym i hydrostatycznym.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-114',
    text: 'Na podstawie wartości granicznej liczby lepkościowej nie można wyznaczyć:',
    options: [
      { id: 'A', text: 'promienia cząsteczki substancji rozpuszczonej' },
      { id: 'B', text: 'objętości cząsteczki substancji rozpuszczonej' },
      { id: 'C', text: 'temperatury roztworu' },
      { id: 'D', text: 'masy molowej substancji rozpuszczonej' }
    ],
    correctOptionId: 'C',
    explanation: 'Graniczna liczba lepkościowa pozwala wyznaczyć: masę molową (równanie Marka-Houwinka), promień i objętość cząsteczki. NIE temperaturę.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-115',
    text: 'Energię pobraną przez serce można w przybliżeniu wyliczyć',
    options: [
      { id: 'A', text: 'z masy pobranej krwi' },
      { id: 'B', text: 'z ilości pobranej krwi' },
      { id: 'C', text: 'z 20 cm3 pobranej krwi' },
      { id: 'D', text: 'z ilości pobranego tlenu' }
    ],
    correctOptionId: 'D',
    explanation: 'Energia pobrana przez serce obliczana z ilości pobranego tlenu (kalorymetria pośrednia). 1 L O2 ≈ 20 kJ energii.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-118',
    text: 'Na lepkość krwi nie ma wpływu',
    options: [
      { id: 'A', text: 'hematokryt' },
      { id: 'B', text: 'deformacja krwinek' },
      { id: 'C', text: 'grupa krwi' },
      { id: 'D', text: 'agregacja krwinek' }
    ],
    correctOptionId: 'C',
    explanation: 'Na lepkość krwi wpływa: hematokryt, agregacja i deformacja krwinek, temperatura. Grupa krwi NIE wpływa bezpośrednio na lepkość.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-125',
    text: 'Przepływ laminarny to',
    options: [
      { id: 'A', text: 'przepływ cieczy o bardzo dużej lepkości' },
      { id: 'B', text: 'przepływ w równoległych warstwach, bez zakłóceń pomiędzy warstwami' },
      { id: 'C', text: 'gwałtowny przepływ, któremu towarzyszy powstawanie wirów' },
      { id: 'D', text: 'rodzaj transportu błonowego' }
    ],
    correctOptionId: 'B',
    explanation: 'Przepływ laminarny: uporządkowany, warstwy płynu przesuwają się równolegle bez mieszania. Re < 2300.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-129',
    text: 'Hipoksja to zjawisko',
    options: [
      { id: 'A', text: 'tworzenia się zatorów gazowych' },
      { id: 'B', text: 'niedotlenienia' },
      { id: 'C', text: 'podwyższenia ciśnienia' },
      { id: 'D', text: 'wrzenia płynów tkankowych' }
    ],
    correctOptionId: 'B',
    explanation: 'Hipoksja = niedotlenienie tkanek. Może być spowodowana niskim ciśnieniem O2, niedokrwistością, zaburzeniami krążenia.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-132',
    text: 'Prawo ciągłości strumienia dla rozgałęzionego obwodu (gdzie Q - natężenie przepływu, indeks n dotyczy rozgałęzień, S – pole przekroju naczynia, v - prędkość przepływu, Σ - oznacza sumowanie po n) wyraża się zależnością',
    options: [
      { id: 'A', text: 'Q = ΣQ V n n' },
      { id: 'B', text: 'SV = S V n n' },
      { id: 'C', text: 'Q = ΣQ n' },
      { id: 'D', text: 'Q = ΣQ S n n' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawo ciągłości przepływu: Q = suma(Q_n). Strumień wchodzący = suma strumieni wychodzących (zachowanie masy).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-144',
    text: 'Współczynnik dyfuzji, dla cząsteczek kulistych:',
    options: [
      { id: 'A', text: 'jest wprost proporcjonalny do temperatury a odwrotnie proporcjonalny do promienia cząsteczki' },
      { id: 'B', text: 'nie zależy od temperatury i lepkości' },
      { id: 'C', text: 'nie zależy od promieniowania cząsteczki' },
      { id: 'D', text: 'jest wprost proporcjonalny do lepkości rozpuszczalnika i temperatury' }
    ],
    correctOptionId: 'A',
    explanation: 'Równanie Stokesa-Einsteina: D = kT/(6*pi*eta*r). D proporcjonalne do T, odwrotnie proporcjonalne do eta i r.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-146',
    text: 'Cechą charakterystyczną cieczy tiksotropowej jest',
    options: [
      { id: 'A', text: 'liniowy charakter krzywej płynącej' },
      { id: 'B', text: 'brak zależności lepkości od szybkości ścinania' },
      { id: 'C', text: 'brak zależności naprężenia ścinającego od szybkości ścinania' },
      { id: 'D', text: 'histereza krzywej płynięcia' }
    ],
    correctOptionId: 'D',
    explanation: 'Ciecz tiksotropowa: histereza krzywej płynięcia. Lepkość zależy od historii ścinania. Krew jest tiksotropowa.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-152',
    text: 'Wydajność serca określa się stosunkiem:',
    options: [
      { id: 'A', text: 'objętości krwi wpływającej do objętości krwi wypływającej z lewej komory' },
      { id: 'B', text: 'objętości komory od ilości skurczów na minutę' },
      { id: 'C', text: 'całkowitej pobranej energii do pracy zużytej na przepompowanie krwii' },
      { id: 'D', text: 'pracy zużytej na przepompowanie krwi do całkowitej pobranej energii' }
    ],
    correctOptionId: 'D',
    explanation: 'Wydajność (sprawność) serca = praca użyteczna / energia pobrana = W/E. Typowo 10-25%.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-157',
    text: 'Gdy układ składa się z różnych połączonych szeregowo przewodów o różnym przekroju, różnym odcinkom układu odpowiada:',
    options: [
      { id: 'A', text: 'różny opór i stały spadek ciśnienia' },
      { id: 'B', text: 'stały opór i różny spadek ciśnienia' },
      { id: 'C', text: 'różny opór i różny spadek ciśnienia' },
      { id: 'D', text: 'stały opór i stały spadek ciśnienia' }
    ],
    correctOptionId: 'C',
    explanation: 'Przewody szeregowo o różnym przekroju: różny opór (R ~ 1/r^4) i różny spadek ciśnienia (delta_p = Q*R). Strumień Q jest stały.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-161',
    text: 'Zgodnie z równaniem Einsteina lepkość roztworu zawierającego cząsteczki kuliste zależy od',
    options: [
      { id: 'A', text: 'temperatury' },
      { id: 'B', text: 'promienia cząsteczek' },
      { id: 'C', text: 'ilorazu promienia cząsteczek do średnicy naczynia' },
      { id: 'D', text: 'ilorazu objętości cząsteczek do objętości roztworu' }
    ],
    correctOptionId: 'D',
    explanation: 'Równanie Einsteina: eta = eta_0*(1 + 2.5*phi), gdzie phi to ułamek objętościowy (V_cząstek/V_roztworu). Lepkość zależy od phi.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-163',
    text: 'Model Cassona wyraża',
    options: [
      { id: 'A', text: 'zależność naprężenia ścinającego od logarytmu szybkości ścinania' },
      { id: 'B', text: 'logarytmiczną zależność pierwiastka naprężenia ścinającego od pierwiastka szybkości ścinania' },
      { id: 'C', text: 'zależność pierwiastka naprężenia ścinającego od logarytmu szybkości ścinania' },
      { id: 'D', text: 'liniową zależność pierwiastka naprężenia ścinającego od pierwiastka szybkości ścinania' }
    ],
    correctOptionId: 'D',
    explanation: 'Model Cassona: sqrt(tau) = sqrt(tau_y) + sqrt(eta_C)*sqrt(dv/dy). Liniowa zależność pierwiastków naprężenia i szybkości ścinania.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-171',
    text: 'Z prawa Poiseuille’a wynika, że przepływ objętości cieczy',
    options: [
      { id: 'A', text: 'rośnie ze wzrostem średnicy przewodu' },
      { id: 'B', text: 'rośnie ze wzrostem lepkości tej cieczy' },
      { id: 'C', text: 'zależy od kwadratu różnicy ciśnień' },
      { id: 'D', text: 'nie zależy od różnicy ciśnień' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Poiseuille: Q ~ r^4. Przepływ rośnie ze wzrostem średnicy (promienia). Maleje ze wzrostem lepkości (Q ~ 1/eta).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-173',
    text: 'Objętość cieczy przepływającej laminarnie przez rurkę o sztywnych ścianach (przy jednakowej różnicy ciśnień na końcach naczynia)',
    options: [
      { id: 'A', text: 'zależy od logarytmu naturalnego lepkości cieczy' },
      { id: 'B', text: 'zależy odwrotnie proporcjonalnie od lepkości cieczy' },
      { id: 'C', text: 'zależy wprost proporcjonalnie od lepkości cieczy' },
      { id: 'D', text: 'nie zależy od lepkości cieczy' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo Poiseuille: Q = (pi*r^4*delta_p)/(8*eta*L). Q odwrotnie proporcjonalne do lepkości eta.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-175',
    text: 'Wykres zależności współczynnika lepkości cieczy newtonowskiej od szybkości ścinania jest',
    options: [
      { id: 'A', text: 'krzywą wykładniczą' },
      { id: 'B', text: 'linią prostą poziomą' },
      { id: 'C', text: 'linią prostą nie przechodzącą przez początek układy współrzędnych i nachyloną pod kątem zależnym od rodzaju cieczy' },
      { id: 'D', text: 'linią prostą przechodzącą przez początek układu współrzędnych i nachyloną pod kątem zależnym od rodzaju cieczy' }
    ],
    correctOptionId: 'B',
    explanation: 'Ciecz newtonowska: lepkość nie zależy od szybkości ścinania. Wykres eta vs (dv/dy) to linia pozioma.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-178',
    text: 'Jednostką lepkości względnej cieczy jest',
    options: [
      { id: 'A', text: 'Pa s' },
      { id: 'B', text: 'Pa/s' },
      { id: 'C', text: '1 (wielkość bezwymiarowa)' },
      { id: 'D', text: 'Ns/m' }
    ],
    correctOptionId: 'C',
    explanation: 'Lepkość względna = eta/eta_0 (stosunek dwóch lepkości). Bezwymiarowa.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-183',
    text: 'Prawo Poiseuille\'a jest słuszne przy założeniu, że ciecz jest newtonowska, a charakter przepływu jest',
    options: [
      { id: 'A', text: 'burzliwy i odbywa się w naczyniach elastycznych' },
      { id: 'B', text: 'burzliwy i odbywa się w naczyniach sztywnych' },
      { id: 'C', text: 'laminarny i odbywa się w naczyniach elastycznych' },
      { id: 'D', text: 'laminarny i odbywa się w naczyniach sztywnych' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Poiseuille: ciecz newtonowska, przepływ laminarny, naczynia sztywne. W warunkach fizjologicznych te założenia są przybliżone.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-187',
    text: 'Zasada działania wiskozymetru Ostwalda opiera się na prawie',
    options: [
      { id: 'A', text: 'Poiseuille\'a' },
      { id: 'B', text: 'Stokesa' },
      { id: 'C', text: 'Bernoulliego' },
      { id: 'D', text: 'Ciągłości strumienia' }
    ],
    correctOptionId: 'A',
    explanation: 'Wiskozymetr Ostwalda: pomiar czasu przepływu przez kapilarę. Opiera się na prawie Poiseuille.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-189',
    text: 'Ebulizacją nazywamy zjawisko',
    options: [
      { id: 'A', text: 'niedotlenienia' },
      { id: 'B', text: 'wrzenia płynów tkankowych' },
      { id: 'C', text: 'podwyższenia ciśnienia' },
      { id: 'D', text: 'tworzenia się zatorów gazowych' }
    ],
    correctOptionId: 'B',
    explanation: 'Ebulizacja = wrzenie płynów tkankowych. Występuje przy gwałtownym spadku ciśnienia (choroba dekompresyjna).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-200',
    text: 'Zgodnie z prawem Stokesa wartość siły lepkości działającej na kulkę poruszającą się w cieczy lepkiej zależy od lepkości cieczy oraz',
    options: [
      { id: 'A', text: 'gęstości cieczy i prędkości kulki' },
      { id: 'B', text: 'gęstości cieczy i promienia kulki' },
      { id: 'C', text: 'promienia i prędkości kulki' },
      { id: 'D', text: 'promienia i gęstości kulki' }
    ],
    correctOptionId: 'C',
    explanation: 'Siła Stokesa F = 6*pi*eta*r*v. Zależy od lepkości eta, promienia r i prędkości v. Nie zależy od gęstości kuli.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-207',
    text: 'Jeśli siły działające na kulkę opadającą w cieczy lepkiej nie równoważą się i kulka porusza się ruchem jednostajnie przyspieszonym, to układ dąży do zrównoważenia tych sił poprzez:',
    options: [
      { id: 'A', text: 'spadek siły tarcia wewnętrznego' },
      { id: 'B', text: 'wzrost siły lepkości' },
      { id: 'C', text: 'spadek siły wyporu' },
      { id: 'D', text: 'wzrost siły wyporu' }
    ],
    correctOptionId: 'B',
    explanation: 'Kulka przyspieszając zwiększa prędkość, co zwiększa siłę lepkości (F = 6*pi*eta*r*v). W końcu siły się równoważą.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-237',
    text: 'Siła lepkości R działająca na kulkę o promieniu r opadającą z prędkością v w cieczy o lepkości η wyraża się wzorem',
    options: [
      { id: 'A', text: 'R = 8 * π * r * η * v' },
      { id: 'B', text: 'R = 6 * π * r4 * η * v' },
      { id: 'C', text: 'R = 6 * π * r2 * η * v' },
      { id: 'D', text: 'R = 6 * π * r * η * v' }
    ],
    correctOptionId: 'D',
    explanation: 'Sila Stokesa (opor lepki): F = 6*pi*eta*r*v. Proporcjonalna do lepkosci eta, promienia r i predkosci v. Dziala przeciwnie do ruchu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-240',
    text: 'Lepkość cieczy',
    options: [
      { id: 'A', text: 'zależy wykładniczo od odwrotności temperatury bezwzględnej' },
      { id: 'B', text: 'zależy wykładniczo od temperatury bezwzględnej' },
      { id: 'C', text: 'zależy odwrotnie proporcjonalnie od temperatury bezwzględnej' },
      { id: 'D', text: 'zależy proporcjonalnie od temperatury bezwzględnej' }
    ],
    correctOptionId: 'A',
    explanation: 'Lepkosc cieczy: eta = A*exp(W/kT). Zalezy wykladniczo od odwrotnosci temperatury. Wzrost T -> spadek lepkosci (luzniejsze wiazania miedzy czasteczkami).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-243',
    text: 'Stosunek zmiany objętości przepływającej cieczy od czasu przepływu przez naczynie nazywa się',
    options: [
      { id: 'A', text: 'modułem sprężystości objętościowej' },
      { id: 'B', text: 'modułem sprężystości właściwej' },
      { id: 'C', text: 'strumieniem objętości' },
      { id: 'D', text: 'objętością sprężystą' }
    ],
    correctOptionId: 'C',
    explanation: 'Strumien objetosci Q = dV/dt (objetosc przeplywajaca w jednostce czasu). Jednostka: m^3/s. Rownanie ciaglosci: Q = const w rurce.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-245',
    text: 'We wzorze Einsteina na lepkość roztworów zawierających cząsteczki kuliste symbol Φ oznacza η = η (1+2,5 Φ)',
    options: [
      { id: 'A', text: 'strumień rozpuszczalnika' },
      { id: 'B', text: 'strumień cząsteczek' },
      { id: 'C', text: 'stosunek średnicy cząsteczek do średnicy naczynia' },
      { id: 'D', text: 'stosunek objętości cząsteczek do objętości roztworu' }
    ],
    correctOptionId: 'D',
    explanation: 'We wzorze Einsteina phi to ulamek objetosciowy - stosunek objetosci czastek rozproszonych do objetosci roztworu. eta_wzgl = 1 + 2.5*phi.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-246',
    text: 'Wzór Svedberga pozwala',
    options: [
      { id: 'A', text: 'wyznaczyć prędkość wirowania' },
      { id: 'B', text: 'wyznaczyć równowagę sedymentacyjną' },
      { id: 'C', text: 'obliczyć współczynnik dyfuzji w oparciu o współczynnik sedymentacji' },
      { id: 'D', text: 'wyznaczyć masę molową z pomiarów współczynników sedymentacji i dyfuzji' }
    ],
    correctOptionId: 'D',
    explanation: 'Wzor Svedberga: M = s*R*T / [D*(1-v*rho)]. Pozwala wyznaczyc mase molowa z pomiarow wspolczynnika sedymentacji s i dyfuzji D.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-254',
    text: 'Wskaż prawidłowe stwierdzenie:',
    options: [
      { id: 'A', text: 'w tętnicach występują zastawki' },
      { id: 'B', text: 'w naczyniach włosowatych krew płynie wolno, aby efektywnie przekazać tkance tlen' },
      { id: 'C', text: 'naczyniami żylnymi w dużym układzie krążenia krew płynie w kierunku od serca' },
      { id: 'D', text: 'tętnice są cienkie, krew w nich płynie wolno aby umożliwić wymianę metabolitów' }
    ],
    correctOptionId: 'B',
    explanation: 'W kapilarach krew plynie wolno (ok. 0.5-1 mm/s) aby umozliwic wymiane gazowa i substancji odzywczych. Duza sumaryczna powierzchnia kapilar zmniejsza predkosc.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-255',
    text: 'Zgodnie z prawem Henry’ego',
    options: [
      { id: 'A', text: 'rozpuszczalność gazu zależy od ciśnienia cząstkowego tego gazu nad powierzchnią cieczy' },
      { id: 'B', text: 'skład procentowy gazów w atmosferze nie zmienia się z wysokością' },
      { id: 'C', text: 'rozpuszczalność gazu zależy od lepkości cieczy' },
      { id: 'D', text: 'rozpuszczalność gazu zależy od stężenia tego gazu nad powierzchnią cieczy' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Henry\'ego: rozpuszczalnosc gazu jest proporcjonalna do cisnienia czastkowego tego gazu nad roztworem. c = k_H * p.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-264',
    text: 'Jak wpływa zwiększenie średnicy naczynia na szybkość przepływu cieczy?',
    options: [
      { id: 'A', text: 'dwukrotne zwiększenie średnicy naczynia powoduje dwukrotne zmniejszenie prędkości przepływu' },
      { id: 'B', text: 'dwukrotne zwiększenie powierzchni przekroju naczynia powoduje dwukrotne zmniejszenie prędkości przepływu' },
      { id: 'C', text: 'dwukrotne zmniejszenie średnicy naczynia powoduje dwukrotne zmniejszenie prędkości przepływu' },
      { id: 'D', text: 'dwukrotne zmniejszenie powierzchni przekroju naczynia powoduje dwukrotne zmniejszenie prędkości przepływu' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo ciaglosci: Q = A*v = const. Dwukrotne zwiekszenie pola przekroju A powoduje dwukrotne zmniejszenie predkosci v (przy stalym przeplywie).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-270',
    text: 'W naczyniach sprężystych wzrost ciśnienia napędowego powoduje rozciąganie się ściany naczynia',
    options: [
      { id: 'A', text: 'powoduje to wzrost lepkości płynu' },
      { id: 'B', text: 'rozciąganie nie ma wpływu na opór naczyniowy' },
      { id: 'C', text: 'powoduje to wzrost oporu naczyniowego' },
      { id: 'D', text: 'powoduje to spadek oporu naczyniowego' }
    ],
    correctOptionId: 'D',
    explanation: 'W naczyniach sprezystych wzrost cisnienia rozciaga sciane, zwiekszajac srednice. Wedlug prawa Poiseuille\'a R ~ 1/r^4, wiec opor maleje.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-277',
    text: 'Jednostką współczynnika lepkości cieczy nie jest',
    options: [
      { id: 'A', text: 'Ns/m2' },
      { id: 'B', text: 'Pa*s' },
      { id: 'C', text: 'kg/m*s' },
      { id: 'D', text: 'Pa/s' }
    ],
    correctOptionId: 'D',
    explanation: 'Jednostki lepkosci: Pa*s = Ns/m^2 = kg/(m*s). Pa/s NIE jest jednostka lepkosci - wymiar nie zgadza sie (lepkosc = naprezenie / predkosc scinania).',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-283',
    text: 'Prawo ciągłości strumienia można wyrazić w postaci (S – pole przekroju naczynia, V - prędkość cieczy)',
    options: [
      { id: 'A', text: 's v = s v 1 1 2 2' },
      { id: 'B', text: 's v = s v 1 2 2 1' },
      { id: 'C', text: 's v < s v 1 1 2 2' },
      { id: 'D', text: 's v ≠ s v 1 1 2 2' }
    ],
    correctOptionId: 'A',
    explanation: 'Rownanie ciaglosci: S1*v1 = S2*v2. Przepływ objetosciowy Q = S*v = const w rurce. Zmniejszenie przekroju = wzrost predkosci.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-284',
    text: 'Jeśli w czasie laminarnego przepływu cieczy przez rurkę o sztywnych ściankach przy ustalonej różnicy ciśnień na końcach naczynia, nastąpi dwukrotny wzrost lepkości cieczy to strumień objętościowy',
    options: [
      { id: 'A', text: 'zmaleje dwukrotnie' },
      { id: 'B', text: 'wzrośnie czterokrotnie' },
      { id: 'C', text: 'zmaleje czterokrotnie' },
      { id: 'D', text: 'wzrośnie dwukrotnie' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Poiseuille: strumień objętościowy jest odwrotnie proporcjonalny do lepkości cieczy, co oznacza, że dwukrotny wzrost lepkości powoduje dwukrotne zmniejszenie przepływu.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-286',
    text: 'Graniczną liczbę lepkościową wyznacza się przez',
    options: [
      { id: 'A', text: 'ekstrapolację do stężenia zerowego ilorazu lepkości właściwej do stężenia' },
      { id: 'B', text: 'bezpośredni pomiar wiskozymetrem Ostwalda' },
      { id: 'C', text: 'ekstrapolację do stężenia zerowego lepkości właściwej' },
      { id: 'D', text: 'bezpośredni pomiar wiskozymetrem rotacyjnym' }
    ],
    correctOptionId: 'A',
    explanation: 'Graniczna liczba lepkosciowa [eta] = lim(c->0) [eta_sp/c]. Otrzymuje sie ja przez ekstrapolacje do stezenia zerowego. Charakteryzuje czasteczke polimeru.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-288',
    text: 'Zgodnie z prawem ciągłości strumienia, zmniejszenie pola przekroju przewodu spowoduje, że prędkość przepływu',
    options: [
      { id: 'A', text: 'zmniejszy się' },
      { id: 'B', text: 'wzrośnie' },
      { id: 'C', text: 'wzrośnie lub zmaleje w zależności od rodzaju przewodu' },
      { id: 'D', text: 'nie zmieni się' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo ciaglosci: S*v = const. Zmniejszenie przekroju S powoduje wzrost predkosci v. Przeplyw objetosciowy pozostaje staly.',
    topic: 'C-3',
  },
  {
    id: 'biofiz-w5-314',
    text: 'Jeśli kąt padania światła w ośrodku optycznie gęstszym jest większy od kąta granicznego to na granicy ośrodków',
    options: [
      { id: 'A', text: 'kąt padania to 45o' },
      { id: 'B', text: 'następuje całkowite wewnętrzne odbicie' },
      { id: 'C', text: 'w ośrodku rzadszym obserwujemy załamanie' },
      { id: 'D', text: 'promień przechodzi do ośrodka rzadszego bez zmiany kierunku' }
    ],
    correctOptionId: 'B',
    explanation: 'Calkowite wewnetrzne odbicie: nastepuje gdy kat padania > kat graniczny. Swiatlo nie przechodzi do osrodka rzadszego, odbija sie calkowicie.',
    topic: 'C-3',
  }
];

// C-4: 64 pytań
export const BIOFIZ_C4_QUESTIONS: Question[] = [
  {
    id: 'biofiz-c4-001',
    text: 'Na osiach krzywej naprężeniowo-odkształceniowej ciała stałego (przedstawionej poniżej) znajdują się odpowiednio (oś pionowa - oś pozioma)',
    imageUrl: '/images/biofizyka/krzywano.png',
    options: [
      { id: 'A', text: 'naprężenie (oś pionowa) i odkształcenie bezwzględne (oś pozioma)' },
      { id: 'B', text: 'siła (oś pionowa) i odkształcenie bezwzględne (oś pozioma)' },
      { id: 'C', text: 'naprężenie (oś pionowa) i odkształcenie względne (oś pozioma)' },
      { id: 'D', text: 'odkształcenie (oś pionowa) i naprężenie względne (oś pozioma)' }
    ],
    correctOptionId: 'C',
    explanation: 'Krzywa naprezeniowo-odksztalceniowa: os pionowa - naprezenie sigma (sila/pole), os pozioma - odksztalcenie wzgledne epsilon (delta_L/L). To standardowy wykres w mechanice materialow.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-002',
    text: 'Elementami składowymi komórek mięśniowych są miofilamenty, których rozmiary są tego samego rzędu wielkości. Średnica miofilamentu cienkiego jest rzędu',
    options: [
      { id: 'A', text: 'milimetra' },
      { id: 'B', text: 'nanometra' },
      { id: 'C', text: 'pikometra' },
      { id: 'D', text: 'mikrometra' }
    ],
    correctOptionId: 'B',
    explanation: 'Miofilamenty (aktyna, miozyna) maja rozmiary rzedu nanometrow. Filament gruby (miozyna): ok. 15 nm srednica. Filament cienki (aktyna): ok. 7 nm srednica.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-003',
    text: 'Przykładając do mięśnia poprzecznie prążkowanego obciążenie (siłę) obserwujemy jego wydłużenie. Zależność naprężenia mięśnia poprzecznie prążkowanego do jego odkształcenia (długości spoczynkowej) jest',
    options: [
      { id: 'A', text: 'nieliniowa, przy czym ze wzrostem odkształcenia maleje moduł Younga' },
      { id: 'B', text: 'liniowa, przy czym ze wzrostem odkształcenia maleje moduł Younga' },
      { id: 'C', text: 'nieliniowa, przy czym ze wzrostem odkształcenia wzrasta moduł Younga' },
      { id: 'D', text: 'liniowa, przy czym ze wzrostem odkształcenia wzrasta moduł Younga' }
    ],
    correctOptionId: 'C',
    explanation: 'Mięsień nie poddaje się prawu Hooke’a (jest nieliniowy), a w miarę rozciągania staje się coraz sztywniejszy, co oznacza, że jego moduł Younga rośnie, chroniąc tkankę przed zerwaniem.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-004',
    text: 'Cząsteczka ATP, dostarczając energię do skurczu mięśnia, wiąże się z:',
    options: [
      { id: 'A', text: 'troponiną' },
      { id: 'B', text: 'miozyną' },
      { id: 'C', text: 'tropomiozyną' },
      { id: 'D', text: 'aktyną' }
    ],
    correctOptionId: 'B',
    explanation: 'ATP wiaze sie z glowka miozyny. Hydroliza ATP dostarcza energii do zmiany konformacji miozyny i wykonania "power stroke" - ruchu glowki wzgledem aktyny.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-005',
    text: 'Zmiany wychylenia (x) ciała drgającego od czasu (t) dla ruchu drgającego tłumionego przedstawia równanie (A - amplituda drgań, λ - współczynnik tłumienia, ω - częstość drgań): o',
    options: [
      { id: 'A', text: 'x = A * exp(λt) * sin(ωt) o' },
      { id: 'B', text: 'x = A * exp(-ωt) * sin(λt) o' },
      { id: 'C', text: 'x = A * exp(-λt) * sin(ωt) o' },
      { id: 'D', text: 'x = A * λ * sin(ωt) o' }
    ],
    correctOptionId: 'C',
    explanation: 'Ruch drgajacy tlumiony: x = A_0 * exp(-lambda*t) * sin(omega*t). Amplituda maleje wykladniczo w czasie (exp(-lambda*t)), drgania sa sinusoidalne.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-006',
    text: 'Jony wapnia uwolnione po depolaryzacji błony komórkowej łączą się w obrębie miofilamentów z:',
    options: [
      { id: 'A', text: 'tropomiozyną' },
      { id: 'B', text: 'aktyną' },
      { id: 'C', text: 'troponiną' },
      { id: 'D', text: 'miozyną' }
    ],
    correctOptionId: 'C',
    explanation: 'Jony Ca2+ lacza sie z troponina C. Powoduje to zmiane konformacji troponiny, przesunięcie tropomiozyny i odsloniecie miejsc wiazania miozyny na aktynie.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-007',
    text: 'Z wykresu zależności prędkości skurczu mięśnia (v) od jego obciążenia (F) dla mięśni poprzecznie prążkowanych można wyciągnąć wniosek, że:',
    options: [
      { id: 'A', text: 'mięsień poddany większemu obciążeniu kurczy się wolniej' },
      { id: 'B', text: 'szybkość skurczu mięśnia jest proporcjonalna do jego obciążenia' },
      { id: 'C', text: 'szybkość skurczu mięśnia nie zależy od jego obciążenia' },
      { id: 'D', text: 'mięsień poddany większemu obciążeniu kurczy się szybciej' }
    ],
    correctOptionId: 'A',
    explanation: 'Krzywa Hilla: predkosc skurczu maleje ze wzrostem obciazenia. Przy zerowym obciazeniu predkosc maksymalna, przy maksymalnym obciazeniu (sila izometryczna) predkosc = 0.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-008',
    text: 'Głównym składnikiem miofilamentu grubego są cząsteczki:',
    options: [
      { id: 'A', text: 'aktyny' },
      { id: 'B', text: 'miozyny' },
      { id: 'C', text: 'tropomiozyny' },
      { id: 'D', text: 'troponiny' }
    ],
    correctOptionId: 'B',
    explanation: 'Miofilament gruby sklada sie glownie z miozyny - ok. 300-400 czasteczek miozyny tworzacych bipolarny filament o dlugosci ok. 1.6 mikrometra.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-009',
    text: 'Mięśnie poprzecznie prążkowane są wydłużonymi komórkami o wymiarach:',
    options: [
      { id: 'A', text: 'średnica około 0,1 mm i długość około 1 mm' },
      { id: 'B', text: 'średnica około 1 µm i długość około 10 µm' },
      { id: 'C', text: 'średnica około 0,01 mm i długość około 0,1 mm' },
      { id: 'D', text: 'średnica około 0,1 µm i długość około 1 µm' }
    ],
    correctOptionId: 'A',
    explanation: 'Wlokna miesniowe poprzecznie prazkowane: srednica ok. 10-100 mikrometrow (0.01-0.1 mm), dlugosc od milimetrow do kilku centymetrow.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-010',
    text: 'W mięśniu po jego wydłużeniu z początkowej długości i pozostawieniu stałej długości mięśnia występuje zjawisko:',
    options: [
      { id: 'A', text: 'pełzania' },
      { id: 'B', text: 'relaksacji odkształcenia' },
      { id: 'C', text: 'relaksacji naprężenia' },
      { id: 'D', text: 'płynięcia' }
    ],
    correctOptionId: 'C',
    explanation: 'Relaksacja naprezenia: przy stalej dlugosci (stalym odksztalceniu) naprezenie stopniowo maleje w czasie. Charakterystyczne dla materialow lepko-sprezystych.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-011',
    text: 'W skład jednego miofilamentu grubego wchodzi około',
    options: [
      { id: 'A', text: '40 cząsteczek miozyny' },
      { id: 'B', text: '400 cząsteczek tropomiozyny' },
      { id: 'C', text: '40 cząsteczek tropomiozyny' },
      { id: 'D', text: '400 cząsteczek miozyny' }
    ],
    correctOptionId: 'D',
    explanation: 'Jeden filament gruby zawiera ok. 300-400 czasteczek miozyny ulozonych bipolarnie - glowki miozyny wystaja na zewnatrz, tworzac mostki poprzeczne.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-012',
    text: 'Okres drgań',
    options: [
      { id: 'A', text: 'nie zależy od częstotliwości drgań' },
      { id: 'B', text: 'jest proporcjonalny do częstotliwości drgań' },
      { id: 'C', text: 'jest odwrotnie proporcjonalny do częstotliwości drgań' },
      { id: 'D', text: 'może zmieniać się w trakcie drgań ruchu harmonicznego prostego' }
    ],
    correctOptionId: 'C',
    explanation: 'Okres T = 1/f (odwrotnosc czestotliwosci). Okres i czestotliwosc sa odwrotnie proporcjonalne. W ruchu harmonicznym prostym okres jest staly.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-013',
    text: 'Potencjał elektryczny na błonie komórki mięśnia poprzecznie prążkowanego wynosi około',
    options: [
      { id: 'A', text: '-60 mV' },
      { id: 'B', text: '-6 V' },
      { id: 'C', text: '-6 mV' },
      { id: 'D', text: '-60 kV' }
    ],
    correctOptionId: 'A',
    explanation: 'Potencjal spoczynkowy komorki miesniowej wynosi ok. -60 do -90 mV (wnetrze ujemne wzgledem zewnetrza). Depolaryzacja do ok. +30 mV wyzwala skurcz.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-014',
    text: 'Energia do skurczu mięśnia czerpana jest z',
    options: [
      { id: 'A', text: 'ATP' },
      { id: 'B', text: 'ciepła dostarczonego z otoczenia komórki' },
      { id: 'C', text: 'potencjału błonowego komórki mięśniowej' },
      { id: 'D', text: 'ciepła wydzielonego w procesach metabolicznych' }
    ],
    correctOptionId: 'A',
    explanation: 'Energia do skurczu pochodzi z hydrolizy ATP (adenozynotrifosforan). ATP -> ADP + Pi + energia. ATP jest uniwersalnym nosnikiem energii w komorce.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-015',
    text: 'Model Kelvina-Voigta służy do opisu:',
    options: [
      { id: 'A', text: 'właściwości lepko-sprężystych ciał o przewadze elementów lepkich' },
      { id: 'B', text: 'właściwości materiałów sprężystych' },
      { id: 'C', text: 'właściwości materiałów o przewadze elementów lepkich' },
      { id: 'D', text: 'właściwości lepko-sprężystych ciał o przewadze elementów sprężystych' }
    ],
    correctOptionId: 'D',
    explanation: 'Model Kelvina-Voigta: sprezyna i tlumik rownolegle. Opisuje ciala lepko-sprezysste o przewadze elementow sprezystych. Charakterystyczna jest opozniona odpowiedz na obciazenie.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-016',
    text: 'Maksymalny zasięg, kiedy ciało po odjęciu działającej siły powraca do poprzedniego kształtu to:',
    options: [
      { id: 'A', text: 'granica zerwania próbki' },
      { id: 'B', text: 'granica plastyczności' },
      { id: 'C', text: 'granica proporcjonalności' },
      { id: 'D', text: 'granica sprężystości' }
    ],
    correctOptionId: 'D',
    explanation: 'Granica sprezystosci: maksymalne naprezenie, przy ktorym material wraca do pierwotnego ksztaltu po odjeciu sily. Powyzej - trwale odksztalcenie plastyczne.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-017',
    text: 'Jaka jest rola kompleksu troponin w funkcjonowaniu mięśni?',
    options: [
      { id: 'A', text: 'główny składnik miofilamentu grubego' },
      { id: 'B', text: 'dostarcza energii do pracy mięśni' },
      { id: 'C', text: 'bierze udział w regulacji skurczu mięśnia poprzecznie prążkowanego' },
      { id: 'D', text: 'brak poprawnej odpowiedzi' }
    ],
    correctOptionId: 'C',
    explanation: 'Troponina reguluje skurcz miesni poprzecznie prazkowanych. Sklada sie z 3 podjednostek: TnC (wiaze Ca2+), TnI (inhibitor), TnT (wiaze tropomiozyne).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-018',
    text: 'Które z poniższych jonów odgrywa najważniejszą rolę regulacyjną w funkcjonowaniu mięśni?',
    options: [
      { id: 'A', text: 'troponina' },
      { id: 'B', text: 'Ca2+' },
      { id: 'C', text: 'tropomiozyna' },
      { id: 'D', text: 'aktyna' }
    ],
    correctOptionId: 'B',
    explanation: 'Jony wapnia Ca2+ sa glownym regulatorem skurczu miesni. Wzrost stezenia Ca2+ w cytoplazmie (z 0.1 do 10 mikroM) wyzwala skurcz przez wiazanie z troponina.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-019',
    text: 'Liniowa wprost proporcjonalna zależność między naprężeniem wewnętrznym względnym wydłużeniem wynikającym z prawa Hooke’a nie jest spełniona:',
    options: [
      { id: 'A', text: 'na granicy proporcjonalności' },
      { id: 'B', text: 'w zakresie od zera do granicy proporcjonalności' },
      { id: 'C', text: 'powyżej granicy proporcjonalności' },
      { id: 'D', text: 'tylko do połowy granicy proporcjonalności' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawo Hookea (sigma = E * epsilon) obowiazuje w zakresie od zera do granicy proporcjonalnosci. Powyzej zaleznosc jest nieliniowa.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-020',
    text: 'Model Maxwella służy do opisu:',
    options: [
      { id: 'A', text: 'właściwości materiałów o przewadze elementów lepkich (ciecze sprężysto-lepkie)' },
      { id: 'B', text: 'właściwości materiałów o przewadze elementów sprężystych (ciecze lepko-sprężyste)' },
      { id: 'C', text: 'właściwości materiałów o przewadze elementów lepkich (ciecze lepko-sprężyste)' },
      { id: 'D', text: 'właściwości materiałów o przewadze elementów sprężystych (ciecze sprężysto-lepkie)' }
    ],
    correctOptionId: 'A',
    explanation: 'Model Maxwella: sprezyna i tlumik szeregowo. Opisuje ciala o przewadze elementow lepkich (ciecze lepko-sprezysте). Charakterystyczna jest relaksacja naprezenia.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-021',
    text: 'Głównym składnikiem miofilamentu cienkiego jest:',
    options: [
      { id: 'A', text: 'aktyna' },
      { id: 'B', text: 'stężenie jonów Ca2+' },
      { id: 'C', text: 'tropomiozyna' },
      { id: 'D', text: 'troponina' }
    ],
    correctOptionId: 'A',
    explanation: 'Miofilament cienki sklada sie glownie z aktyny (F-aktyna - filamentowa). Dodatkowo zawiera tropomiozyne i troponine jako bialka regulatorowe.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-023',
    text: 'Wskaż błędne dopasowanie definicji do pojęcia',
    options: [
      { id: 'A', text: 'Zdolność materiału do przenoszenia obciążenia bez jego zniszczenia - wytrzymałość' },
      { id: 'B', text: 'Właściwość materiału polegająca na jego pękaniu bez uprzednich odkształceń plastycznych lub przy bardzo małych odkształceniach plastycznych - kruchość' },
      { id: 'C', text: 'Zdolność materiału do osiągnięcia nowych kształtów oraz zachowania kształtów uprzednio uzyskanych po zdjęciu obciążenia bez naruszenia spójności - plastyczność' },
      { id: 'D', text: 'Odporność materiału na odkształcenia trwałe pod wpływem sił skupionych, działających na małą powierzchnię tego ciała - sprężystość' }
    ],
    correctOptionId: 'D',
    explanation: 'Wytrzymalosc to zdolnosc materialu do przenoszenia obciazenia bez zniszczenia. Kruchosc - pekanie bez odksztalcen. Plastycznosc - trwale odksztalcenie. Twardosc - odpornosc na wciskanie.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-024',
    text: 'Dopasuj podpis do rysunku',
    imageUrl: '/images/biofizyka/biofiz-c4-024.png',
    options: [
      { id: 'A', text: 'Wykres (4) wychylenia jako funkcja czasu - drgania tłumione' },
      { id: 'B', text: 'Wykres (3) wychylenia jako funkcja czasu - drgania nietłumione' },
      { id: 'C', text: 'Wykres (2) - widmo drgań harmonicznych prostych' },
      { id: 'D', text: 'Wykres (1) - rozkład widmowy drgań harmonicznych złożonych' }
    ],
    correctOptionId: 'A',
    explanation: 'Drgania tlumione: amplituda maleje wykladniczo w czasie, krzywa wychylenia to sinusoida z malejaca amplituda (obwiednia wykladnicza).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-025',
    text: 'Spoczynkowy potencjał wnętrza komórki w stosunku do jej powierzchni wynosi?',
    options: [
      { id: 'A', text: '-6 uV' },
      { id: 'B', text: '-6 mV' },
      { id: 'C', text: '-60 mV' },
      { id: 'D', text: '-60 uV' }
    ],
    correctOptionId: 'C',
    explanation: 'Potencjal spoczynkowy komorki wynosi ok. -60 do -90 mV (wnetrze ujemne). Powstaje dzieki roznej przepuszczalnosci blony dla jonow K+ i Na+ oraz pompy sodowo-potasowej.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-026',
    text: 'Prawo Hilla głosi że',
    options: [
      { id: 'A', text: 'szybkość skurczu jest najwyższa, gdy mięsień kurczy się bez obciążenia' },
      { id: 'B', text: 'dla każdego mięśnia istnieje optymalne obciążenie, dla którego szybkość skurczu jest największa' },
      { id: 'C', text: 'szybkość skurczu nie zależy od obciążenia mięśnia' },
      { id: 'D', text: 'szybkość skurczu jest najwyższa, gdy mięsień jest maksymalnie obciążony' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Hilla: predkosc skurczu jest maksymalna gdy miesien nie jest obciazony (F=0). Ze wzrostem obciazenia predkosc maleje nieliniowo do zera przy sile izometrycznej.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-027',
    text: 'Reologiczny model Maxwella opisuje',
    options: [
      { id: 'A', text: 'ruch harmoniczny prosty' },
      { id: 'B', text: 'zachowanie mięśni gładkich podczas rozciągania' },
      { id: 'C', text: 'zachowanie mięśni poprzecznie prążkowanych podczas rozciągania' },
      { id: 'D', text: 'ruch harmoniczny tłumiony' }
    ],
    correctOptionId: 'B',
    explanation: 'Model Maxwella opisuje zachowanie miesni gladkich podczas rozciagania - wykazuja one relaksacje naprezenia (naprezenie maleje przy stalym odksztalceniu).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-028',
    text: 'Jak nazywa się wzrost amplitud drgań układu przy charakterystycznych częstotliwościach wzbudzających?',
    options: [
      { id: 'A', text: 'rezonans' },
      { id: 'B', text: 'kurczenie się' },
      { id: 'C', text: 'wydłużanie' },
      { id: 'D', text: 'deformacja' }
    ],
    correctOptionId: 'A',
    explanation: 'Rezonans to gwaltowny wzrost amplitudy drgan gdy czestotliwosc wymuszenia jest bliska czestotliwosci wlasnej ukladu. Moze prowadzic do zniszczenia konstrukcji.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-029',
    text: 'Kiedy wahadło jest w równowadze, to jego energia kinetyczna jest:',
    options: [
      { id: 'A', text: 'równa energii całkowitej' },
      { id: 'B', text: 'równa energii potencjalnej' },
      { id: 'C', text: 'równa zero' },
      { id: 'D', text: 'maksymalna' }
    ],
    correctOptionId: 'D',
    explanation: 'W polozeniu rownowagi (najnizszy punkt) wahadlo ma maksymalna predkosc, wiec maksymalna energie kinetyczna. Energia potencjalna jest minimalna (zero przy wyborze tego poziomu odniesienia).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-030',
    text: 'Jak nazywa się prawo, któremu podlega wiele materiałów poddanych obciążeniom, o ile obciążenie nie przekracza granicy sprężystości materiału',
    options: [
      { id: 'A', text: 'prawo Hooke\'a' },
      { id: 'B', text: 'prawo Younga' },
      { id: 'C', text: 'prawo Hilla' },
      { id: 'D', text: 'prawo Maxwella' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Hookea: sigma = E * epsilon (naprezenie proporcjonalne do odksztalcenia). Obowiazuje dla malych odksztalcen w zakresie sprezystym. E to modul Younga.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-c4-031',
    text: 'Nazwa parametru związanego z ruchem harmonicznym, mierzona w radianach na sekundę, to',
    options: [
      { id: 'A', text: 'częstość kątowa' },
      { id: 'B', text: 'amplituda' },
      { id: 'C', text: 'prędkość' },
      { id: 'D', text: 'naprężenie graniczne' }
    ],
    correctOptionId: 'A',
    explanation: 'Czestosc katowa (pulsacja) omega = 2*pi*f, mierzona w rad/s. Opisuje szybkosc zmian fazy w ruchu harmonicznym. Amplituda mierzona w metrach, predkosc w m/s.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-037',
    text: 'Zgodnie z równaniem Hilla prędkość skurczu mięśnia',
    options: [
      { id: 'A', text: 'jest proporcjonalna do jego obciążenia' },
      { id: 'B', text: 'jest odwrotnie proporcjonalna do jego obciążenia' },
      { id: 'C', text: 'nie zależy od obciążenia mięśnia' },
      { id: 'D', text: 'jest odwrotnie proporcjonalna do mocy rozwijanej przez mięsień' }
    ],
    correctOptionId: 'B',
    explanation: 'Rownanie Hilla: (F+a)(v+b) = const. Predkosc skurczu maleje ze wzrostem obciazenia (nieliniowo). Przy F=F_max, v=0 (skurcz izometryczny).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-038',
    text: 'Przeciążenie to stan, w którym siła nacisku jest',
    options: [
      { id: 'A', text: 'równa ciężarowi ciała' },
      { id: 'B', text: 'równa zero' },
      { id: 'C', text: 'większa niż ciężar ciała' },
      { id: 'D', text: 'mniejsza od ciężaru ciała' }
    ],
    correctOptionId: 'C',
    explanation: 'Przeciazenie: sila nacisku > ciezar ciala. Przeciazenie n*g oznacza sile n razy wieksza od normalnego ciezaru. n>1 = przeciazenie.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-047',
    text: 'Na krzywej naprężeniowo-odkształceniowej',
    imageUrl: '/images/biofizyka/krzywano.png',
    options: [
      { id: 'A', text: 'punkt A określa granicę proporcjonalności a D granicę wytrzymałości' },
      { id: 'B', text: 'punkt C określa granicę sprężystości a E plastyczności' },
      { id: 'C', text: 'punkt A określa granicę sprężystości a D plastyczności' },
      { id: 'D', text: 'punkt B określa granicę sprężystości a E plastyczności' }
    ],
    correctOptionId: 'A',
    explanation: 'Krzywa naprężenie-odkształcenie: A = granica proporcjonalności (koniec prawa Hookea), B = granica sprężystości, C = granica plastyczności, D = wytrzymałość.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-053',
    text: 'W trakcie skurczu mięśnia',
    options: [
      { id: 'A', text: 'dochodzi do skracania się tylko miofilamentów cienkich' },
      { id: 'B', text: 'głowy miozynowe miofilamentu grubego łączą się z aktynami miofilamentu cienkiego' },
      { id: 'C', text: 'głowy miozynowe miofilamentu cienkiego łączą się z aktynami miofilamentu grubego' },
      { id: 'D', text: 'dochodzi do skracania się zarówno miofilamentów cienkich jak i grubych' }
    ],
    correctOptionId: 'B',
    explanation: 'Podczas skurczu: główki miozyny (filament gruby) łączą się z aktyną (filament cienki) i wykonują ruch. Filamenty nie skracają się - przesuwają względem siebie.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-059',
    text: 'Naprężenie jest definiowane jako',
    options: [
      { id: 'A', text: 'iloczyn siły działającej przez powierzchnię na którą działa siła' },
      { id: 'B', text: 'suma siły działającej i powierzchni na którą działa siła' },
      { id: 'C', text: 'różnica między siłą działającą a powierzchnią na którą działa siły' },
      { id: 'D', text: 'iloraz siły działającej do powierzchni na którą działa siła' }
    ],
    correctOptionId: 'D',
    explanation: 'Naprężenie sigma = F/A (siła / powierzchnia). Jednostka: Pa = N/m^2.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-068',
    text: 'Napięcie sprężyste jest',
    options: [
      { id: 'A', text: 'iloczynem stycznych sił rozciągających i długości na które działają' },
      { id: 'B', text: 'iloczynem stycznych sił rozciągających i przekroju przewodu' },
      { id: 'C', text: 'ilorazem stycznych sił rozciągających do długości na które działają' },
      { id: 'D', text: 'ilorazem stycznych sił rozciągających do pola powierzchni przekroju przewodu' }
    ],
    correctOptionId: 'D',
    explanation: 'Napięcie sprężyste T = F/S (siła styczna / pole powierzchni przekroju przewodu). Jednostka: N/(m^2) (Pa).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-097',
    text: 'Strefowe wzmacnianie ech USG polega na tym, że:',
    options: [
      { id: 'A', text: 'im głębiej położona struktura odbijająca tym mniejsze wzmocnienie powracającego impulsu' },
      { id: 'B', text: 'im głębiej położona struktura odbijająca tym silniejsze wzmocnienie powracającego impulsu' },
      { id: 'C', text: 'wzmocnienie zachodzi tylko dla stref najdalej położonych' },
      { id: 'D', text: 'wzmocnieniu podlegają sygnały, których amplituda jest co najmniej dwukrotnie mniejsza od amplitudy wysyłanej fali USG' }
    ],
    correctOptionId: 'B',
    explanation: 'Strefowe wzmacnianie (TGC - Time Gain Compensation): echa z głębszych struktur są wzmacniane silniej, bo uległy większemu tłumieniu po drodze.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-103',
    text: 'Co obrazuje równanie Hilla dotyczące skurczu mięśnia?',
    options: [
      { id: 'A', text: 'zależność wydłużenia mięśnia od jego obciążenia' },
      { id: 'B', text: 'zależność prędkości skurczu od wydłużenia mięśnia' },
      { id: 'C', text: 'zależność energii skurczu mięśnia od wydłużenia mięśnia' },
      { id: 'D', text: 'zależność prędkości skurczu od obciążenia mięśnia' }
    ],
    correctOptionId: 'D',
    explanation: 'Równanie Hilla opisuje zależność prędkości skurczu od obciążenia mięśnia: (F+a)(v+b) = (F_0+a)*b. Im większe obciążenie, tym wolniejszy skurcz.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-113',
    text: 'Prawo Hooke\'a:',
    options: [
      { id: 'A', text: 'określa liniową zależność między naprężeniem a względnym odkształceniem ciała' },
      { id: 'B', text: 'jest spełnione dla odkształceń sprężystych i plastycznych' },
      { id: 'C', text: 'określa że naprężenie jest proporcjonalne do kwantu względnego odkształcenia' },
      { id: 'D', text: 'jest spełnione tylko w zakresie odkształceń plastycznych' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Hookea: sigma = E * epsilon. Liniowa zależność naprężenia od odkształcenia względnego. Spełnione tylko dla odkształceń sprężystych.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-119',
    text: 'Współczynnik Poissona jest',
    options: [
      { id: 'A', text: 'ilorazem wydłużenia bezwzględnego do wydłużenia bezwzględnego poprzecznego' },
      { id: 'B', text: 'iloczynem wydłużenia względnego podłużnego i wydłużenia względnego poprzecznego' },
      { id: 'C', text: 'ilorazem wydłużenia względnego poprzecznego do wydłużenia względnego podłużnego' },
      { id: 'D', text: 'iloczynem wydłużenia względnego poprzecznego I wydłużenia względnego podłużnego' }
    ],
    correctOptionId: 'C',
    explanation: 'Współczynnik Poissona nu = -epsilon_poprzeczne / epsilon_podłużne. Dla większości materiałów 0 < nu < 0.5.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-122',
    text: 'Zmiany wychylenia (x) ciała drgającego od czasu (t) dla ruchu drgającego tłumionego przedstawia równanie (A - amplituda drgań, λ - współczynnik tłumienia, ω - częstość drgań) o',
    options: [
      { id: 'A', text: 'x = A * e(λt) * sin (ωt)' },
      { id: 'B', text: 'x = A * e(-ωt) * sin (λt)' },
      { id: 'C', text: 'x = A * e(-λt) * sin (ωt)' }
    ],
    correctOptionId: 'C',
    explanation: 'Drgania tłumione: x = A*exp(-lambda*t)*sin(omega*t). Amplituda maleje wykładniczo (exp(-lambda*t)), drgania sinusoidalne.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-130',
    text: 'Energia do skurczu mięśnia czerpana jest z',
    options: [
      { id: 'A', text: 'ciepła dostarczonego z otoczenia komórki' },
      { id: 'B', text: 'ciepła wydzielonego w procesach metabolicznych' },
      { id: 'C', text: 'ATP' },
      { id: 'D', text: 'potencjału błonowego komórki mięśniowej' }
    ],
    correctOptionId: 'C',
    explanation: 'Energia do skurczu pochodzi z hydrolizy ATP. ATP -> ADP + Pi + energia. ATP regenerowane w mitochondriach.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-145',
    text: 'W skład miofilamentu cienkiego wchodzą białka:',
    options: [
      { id: 'A', text: 'tropomiozyna, miozyna i troponina' },
      { id: 'B', text: 'troponina, aktyna i tropomiozyna' },
      { id: 'C', text: 'aktyna, miozyna i troponina' },
      { id: 'D', text: 'miozyna, aktyna i tropomiozyna' }
    ],
    correctOptionId: 'B',
    explanation: 'Filament cienki: aktyna (główny składnik) + troponina + tropomiozyna (białka regulatorowe). Miozyna jest w filamencie grubym.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-148',
    text: 'W trakcie skurczu mięśnia jony',
    options: [
      { id: 'A', text: 'magnezu oddziałują z układem troponin powodując zmianę ich konformacji i odsłonięcie miejsca aktywnego na miozynie do którego przyłącza się tropomiozyna' },
      { id: 'B', text: 'wapnia oddziałują z układem aktyn powodując zmianę ich konformacji i odsłonięcie miejsca aktywnego na troponinie do którego przyłącza się głowa miozynowa' },
      { id: 'C', text: 'wapnia oddziałuję z układem troponin powodując zmianę ich konformacji i odsłonięcia miejsca aktywnego na aktynie do którego przyłącza się głowa miozynowa' },
      { id: 'D', text: 'magnezu oddziałują z układem troponin powodując zmianę ich konformacji i odsłonięcie miejsca aktywnego na aktynie do którego przyłącza się tropomiozyna' }
    ],
    correctOptionId: 'C',
    explanation: 'Jony Ca2+ wiążą się z troponiną C, powodując zmianę konformacji kompleksu troponinowego i odsłonięcie miejsc wiązania miozyny na aktynie.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-150',
    text: 'Reologiczny model mięśni gładkich to model:',
    options: [
      { id: 'A', text: 'Hooke’a' },
      { id: 'B', text: 'Hilla' },
      { id: 'C', text: 'Maxwella' },
      { id: 'D', text: 'Kelvina-Voigta' }
    ],
    correctOptionId: 'C',
    explanation: 'Mięśnie gładkie: model Maxwella (element sprężysty szeregowo z lepkim). Wykazują relaksację naprężenia.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-156',
    text: 'Reologiczny model najlepiej odpowiadający mięśniom poprzecznie prążkowanym składa się z elementu:',
    options: [
      { id: 'A', text: 'lepkiego i sprężystego połączonych szeregowo' },
      { id: 'B', text: 'lepkiego i sprężystego połączonych równolegle' },
      { id: 'C', text: 'sprężystego połączonego szeregowo z równolegle połączonymi elementami: lepkim i sprężystym' },
      { id: 'D', text: 'lepkiego połączonego szeregowo z równolegle połączonymi elementami: lepkim i sprężystym' }
    ],
    correctOptionId: 'C',
    explanation: 'Model mięśnia poprzecznie prążkowanego (Hilla): element sprężysty szeregowo z równolegle połączonymi elementami sprężystym i lepkim.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-159',
    text: 'Reologiczny model Kelvina-Voigta składa się z elementu lepkiego (tłoczek z cieczą) i sprężystego (sprężyna) połączonych',
    options: [
      { id: 'A', text: 'szeregowo' },
      { id: 'B', text: 'równolegle' },
      { id: 'C', text: 'równolegle z dołączonym szeregowo elementem sprężystym' },
      { id: 'D', text: 'równolegle z dołączonym szeregowo elementem lepkim' }
    ],
    correctOptionId: 'B',
    explanation: 'Model Kelvina-Voigta: element sprężysty i lepki połączone równolegle. Opisuje ciała o przewadze cech sprężystych.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-164',
    text: 'Natężenie fali jest to',
    options: [
      { id: 'A', text: 'iloraz energii fali do powierzchni prostopadłej do kierunku rozchodzenia się fali, przez którą przechodzi fala' },
      { id: 'B', text: 'iloczyn mocy fali i powierzchni prostopadłej do kierunku rozchodzenia się fali przez którą przechodzi fala' },
      { id: 'C', text: 'iloraz mocy fali do powierzchni prostopadłej do kierunku rozchodzenia się fali, przez którą przechodzi fala' },
      { id: 'D', text: 'iloczyn energii fali i powierzchni równoległej do kierunku rozchodzenia się fali, przez którą przechodzi fala' }
    ],
    correctOptionId: 'C',
    explanation: 'Natężenie fali I = P/S = moc/powierzchnię prostopadłą do kierunku rozchodzenia. Jednostka: W/m^2.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-172',
    text: 'Skurcz mięśnia jest indukowany przez depolaryzację błony komórkowej i oddziaływanie uwolnionych jonów',
    options: [
      { id: 'A', text: 'wapniowych z układem troponin miofilamentu grubego' },
      { id: 'B', text: 'wapniowych z układem troponin miofilamentu cienkiego' },
      { id: 'C', text: 'magnezowego z układem troponin miofilamentu grubego' },
      { id: 'D', text: 'magnezowego z układem aktyn miofilamentu grubego' }
    ],
    correctOptionId: 'B',
    explanation: 'Ca2+ wiąże się z troponiną (w filamencie cienkim), powodując odsłonięcie miejsc wiązania miozyny na aktynie.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-195',
    text: 'W wyniku depolaryzacji błony komórkowej mięśnia impulsem nerwowym dochodzi do',
    options: [
      { id: 'A', text: 'uwolnienia jonów wapniowych i ich dyfuzji na zewnątrz komórki' },
      { id: 'B', text: 'związania jonów wapniowych z białkami błony komórkowej mięśnia' },
      { id: 'C', text: 'uwolnienia jonów wapniowych i ich dyfuzji w obręb miofilamentów' },
      { id: 'D', text: 'uwolnienia jonów magnezowych i ich dyfuzji na zewnątrz komórki' }
    ],
    correctOptionId: 'C',
    explanation: 'Depolaryzacja uwalnia Ca2+ z siateczki sarkoplazmatycznej. Ca2+ dyfundują do miofilamentów i wiążą z troponiną.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-203',
    text: 'Dźwięk, któremu odpowiada drganie harmoniczne proste to inaczej:',
    options: [
      { id: 'A', text: 'fon' },
      { id: 'B', text: 'szum biały' },
      { id: 'C', text: 'szum barwny' },
      { id: 'D', text: 'ton' }
    ],
    correctOptionId: 'D',
    explanation: 'Ton = dźwięk odpowiadający drganiu harmonicznemu prostemu (sinusoida). Dźwięk złożony = suma tonów harmonicznych.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-210',
    text: 'Średnica miofilamentu cienkiego jest rzędu',
    options: [
      { id: 'A', text: 'nanometra' },
      { id: 'B', text: 'pikometra' },
      { id: 'C', text: 'milimetra' },
      { id: 'D', text: 'mikrometra' }
    ],
    correctOptionId: 'A',
    explanation: 'Filament cienki (aktyna): średnica ok. 6-8 nm (nanometry). Filament gruby (miozyna): ok. 15 nm.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-217',
    text: 'Efekt piezoelektryczny polega na',
    options: [
      { id: 'A', text: 'odkształcaniu kryształu po przyłożeniu do niego pola elektrycznego' },
      { id: 'B', text: 'powstawaniu ładunków przeciwnego znaku na przeciwległych ściankach kryształu kwarcu, przy odkształceniu ścianek kryształu prostopadłych do ścian z ładunkami' },
      { id: 'C', text: 'powstawaniu ładunków tego samego znaku na przeciwległych ściankach kryształu kwarcu, przy odkształceniu ścianek kryształu, na których pojawią się ładunki' },
      { id: 'D', text: 'powstawaniu ładunków przeciwnego znaku na przeciwległych ściankach kryształu kwarcu, podczas ogrzewania kryształu' }
    ],
    correctOptionId: 'B',
    explanation: 'Efekt piezoelektryczny (prosty): odkształcenie kryształu powoduje powstanie ładunków przeciwnego znaku na przeciwległych ścianach.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-221',
    text: 'Moduł Younga mięśnia',
    options: [
      { id: 'A', text: 'jest stały, niezależny od odkształcenia i mniejszy niż dla stali' },
      { id: 'B', text: 'maleje wraz ze zwiększaniem odkształcenia mięśnia' },
      { id: 'C', text: 'jest stały, niezależny od odkształcenia i większy niż dla stali' },
      { id: 'D', text: 'rośnie wraz ze zwiększeniem odkształcenia mięśnia' }
    ],
    correctOptionId: 'D',
    explanation: 'Modul Younga miesnia rosnie ze wzrostem odksztalcenia - miesien jest nieliniowo sprezysty. Im bardziej rozciagniety, tym sztywniejszy (wieksza wartosc E).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-228',
    text: 'Zależność siły rozwijanej przez mięsień jako funkcji jego wydłużenia',
    options: [
      { id: 'A', text: 'wykazuje histerezę tylko dla małych odkształceń mięśnia' },
      { id: 'B', text: 'nie wykazuje histerezy' },
      { id: 'C', text: 'jest nieliniowa i wykazuje histerezę' },
      { id: 'D', text: 'jest liniowa i spełnia prawo Hooke\'a' }
    ],
    correctOptionId: 'C',
    explanation: 'Zaleznosc sila-wydluzenie dla miesnia jest nieliniowa i wykazuje histereze - krzywa przy rozciaganiu rozni sie od krzywej przy kurczeniu (rozpraszanie energii).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-252',
    text: 'Częstotliwość drgań',
    options: [
      { id: 'A', text: 'jest to ilość drgań w jednostce czasu i może zmieniać się w trakcie drgań ruchu harmonicznego prostego' },
      { id: 'B', text: 'jest to ilość drgań w jednostce czasu i jest odwrotnie proporcjonalna do okresu drgań' },
      { id: 'C', text: 'nie zależy od okresu drgań' },
      { id: 'D', text: 'jest to ilość drgań w jednostce czasu i jest proporcjonalna do okresu drgań' }
    ],
    correctOptionId: 'B',
    explanation: 'Czestotliwosc f = 1/T (odwrotnosc okresu). Ilosc drgan w jednostce czasu. W ruchu harmonicznym prostym jest stala. Jednostka: Hz.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-259',
    text: 'Komórki mięśniowe',
    options: [
      { id: 'A', text: 'zawierają tylko jedno jądro i składają się z podjednostek – sarkomerów' },
      { id: 'B', text: 'mogą zawierać wiele jąder i składają z podjednostek – sarkomerów' },
      { id: 'C', text: 'nie posiadają jądra komórkowego' },
      { id: 'D', text: 'kurczą się na skutek skracania się miofilamentów' }
    ],
    correctOptionId: 'B',
    explanation: 'Komorki miesniowe poprzecznie prazkowane moga zawierac wiele jader (syncytium). Skladaja sie z sarkomerow - jednostek kurczliwych zawierajacych miofilamenty.',
    topic: 'C-4',
  },

  {
    id: 'biofiz-w5-266',
    text: 'W ruchu harmonicznym prostym (nietłumionym) działają siły',
    options: [
      { id: 'A', text: 'tylko sprężysta i nie jest spełniona zasada zachowania energii mechanicznej' },
      { id: 'B', text: 'tylko sprężysta i spełniona jest zasada zachowania energii mechanicznej' },
      { id: 'C', text: 'tylko oporowa i nie jest spełniona zasada zachowania energii mechanicznej' },
      { id: 'D', text: 'sprężysta i oporowa i nie jest spełniona zasada zachowania energii mechanicznej' }
    ],
    correctOptionId: 'B',
    explanation: 'Ruch harmoniczny prosty (nietlumiony): dziala tylko sila sprezysła (F = -kx). Energia mechaniczna jest zachowana (E_k + E_p = const).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-268',
    text: 'W ruchu drgającym tłumionym działają siły',
    options: [
      { id: 'A', text: 'tylko oporowa i nie jest spełniona zasada zachowania energii mechanicznej' },
      { id: 'B', text: 'tylko sprężysta i spełniona jest zasada zachowania energii mechanicznej' },
      { id: 'C', text: 'tylko sprężysta i nie jest spełniona zasada zachowania energii mechanicznej' },
      { id: 'D', text: 'sprężysta i oporowa i nie jest spełniona zasada zachowania energii mechanicznej' }
    ],
    correctOptionId: 'D',
    explanation: 'Ruch tlumiony: dziala sila sprezysła i sila oporu (tarcia). Energia mechaniczna nie jest zachowana - czesc zamienia sie w cieplo. Amplituda maleje.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-271',
    text: 'Moduł Younga',
    options: [
      { id: 'A', text: 'określa właściwości sprężyste ciała' },
      { id: 'B', text: 'jest proporcjonalny do naprężenia pojawiającego się pod wpływem przyłożonej siły' },
      { id: 'C', text: 'określa właściwości lepkie ciała' },
      { id: 'D', text: 'jest odwrotnie proporcjonalny do odkształcenia' }
    ],
    correctOptionId: 'A',
    explanation: 'Modul Younga E = sigma/epsilon. Okresla wlasciwosci sprezysłe ciala - im wiekszy E, tym sztywniejszy material (trudniej go odksztalcic).',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-282',
    text: 'Reologiczny model Maxwella składa się elementu lepkiego (tłoczek z cieczą) i sprężystego (sprężyną) połączonych',
    options: [
      { id: 'A', text: 'szeregowo' },
      { id: 'B', text: 'równolegle' },
      { id: 'C', text: 'równolegle z dołączonym szeregowo elementem sprężystym' },
      { id: 'D', text: 'równolegle z dołączonym szeregowo elementem lepkim' }
    ],
    correctOptionId: 'A',
    explanation: 'Model Maxwella: element lepki (tlumik) i sprezysty (sprezyna) polaczone szeregowo. Opisuje relaksacje naprezenia. Model Kelvina-Voigta: rownolegle.',
    topic: 'C-4',
  },
  {
    id: 'biofiz-w5-290',
    text: 'Ściany tętnic są',
    options: [
      { id: 'A', text: 'magazynem pojemnościowym energii kinetycznej' },
      { id: 'B', text: 'magazynem energii potencjalnej sprężystości' },
      { id: 'C', text: 'magazynem energii kinetycznej sprężystości' },
      { id: 'D', text: 'magazynem pojemnościowym energii potencjalnej' }
    ],
    correctOptionId: 'B',
    explanation: 'Sciany tetnic (sprezysłe) magazynuja energie potencjalna sprezystosci podczas skurczu serca. Podczas rozkurczu energia ta napedza krew - efekt Windkessela.',
    topic: 'C-4',
  }
];

// S-1: 79 pytań
export const BIOFIZ_S1_QUESTIONS: Question[] = [
  {
    id: 'biofiz-s1-001',
    text: 'Efektywny równoważnik dawki (dawka skuteczna) wyraża się wzorem indeks T oznacza określoną tkankę lub narząd, symbol w oznacza współczynnik wagowy związany z T prawdopodobieństwem wystąpienia skutków napromieniowania tkanki T, natomiast H oznacza: T',
    options: [
      { id: 'A', text: 'równoważnik dawki pochłoniętej w tkance T' },
      { id: 'B', text: 'dawkę pochłoniętą w tkance T' },
      { id: 'C', text: 'dopuszczalną dawkę w tkance T' },
      { id: 'D', text: 'dawkę ekspozycyjną w tkance T' }
    ],
    correctOptionId: 'A',
    explanation: 'Efektywny rownowaznik dawki (dawka skuteczna) E = suma(w_T * H_T), gdzie H_T to rownowaznik dawki pochlonietej w tkance T, a w_T to wspolczynnik wagowy tkanki.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-002',
    text: 'Jednostką dawki pochłoniętej jest:',
    options: [
      { id: 'A', text: 'grej (Gy)' },
      { id: 'B', text: 'bekerel (Bq)' },
      { id: 'C', text: 'C/kg' },
      { id: 'D', text: 'siwert (Sv)' }
    ],
    correctOptionId: 'A',
    explanation: 'Dawka pochłonieta mierzona jest w grejach (Gy). 1 Gy = 1 J/kg - energia promieniowania pochłonieta przez jednostke masy. Siwert (Sv) to rownowaznik dawki.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-003',
    text: 'Jednostką efektywnego równoważnika dawki (dawki skutecznej) jest',
    options: [
      { id: 'A', text: 'grey (Gy)' },
      { id: 'B', text: 'C/kg' },
      { id: 'C', text: 'siwert (Sv)' },
      { id: 'D', text: 'bekerel (Bq)' }
    ],
    correctOptionId: 'C',
    explanation: 'Dawka skuteczna (efektywny rownowaznik dawki) mierzona jest w siwertach (Sv). Uwzglednia rozny wplyw biologiczny roznych rodzajow promieniowania i czulosc tkanek.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-004',
    text: 'Wykres przedstawia zależność liczby jąder izotopu promieniotwórczego N od czasu t, zgodną z prawem rozpadu promieniotwórczego. Ile wynosi N ? x',
    imageUrl: '/images/biofizyka/biofiz-s1-004.png',
    options: [
      { id: 'A', text: 'N = N / 12 x o' },
      { id: 'B', text: 'N = N / 8 x o' },
      { id: 'C', text: 'N = N / 4 x o' },
      { id: 'D', text: 'N = N / 16 x o' }
    ],
    correctOptionId: 'D',
    explanation: 'Po 4 okresach polowicznego rozpadu pozostaje 1/16 poczatkowej liczby jader: N = N_0 * (1/2)^4 = N_0/16. Kazdy okres polowica liczbe jader.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-005',
    text: 'Zależność liczby jąder izotopu promieniotwórczego N od czasu , zgodną z prawem rozpadu promieniotwórczego przedstawia wykres:',
    imageUrl: '/images/biofizyka/biofiz-s1-005.png',
    options: [
      { id: 'A', text: '(4)' },
      { id: 'B', text: '(1)' },
      { id: 'C', text: '(2)' },
      { id: 'D', text: '(3)' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo rozpadu promieniotwórczego: N(t) = N_0 * e^(-lambda*t). Krzywa wykladniczo malejaca, gdzie lambda to stala rozpadu.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-006',
    text: 'Prawo rozpadu promieniotwórczego tj. zależność liczby jąder izotopu promieniotwórczego N od czasu t przedstawia wzór (λ – stała rozpadu)',
    options: [
      { id: 'A', text: 'N(t) = N(0) e-λt' },
      { id: 'B', text: 'N(t) = N(0) eλt' },
      { id: 'C', text: 'dN(t) = λ N(t) dt' },
      { id: 'D', text: 'dN(t) = λ N(t) / dt' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo rozpadu: N(t) = N(0) * e^(-lambda*t), gdzie lambda to stala rozpadu. Liczba jader maleje wykladniczo w czasie. Równanie rozniczkowe: dN = -lambda*N*dt.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-007',
    text: 'Tworzenie par elektron-pozyton zachodzi, gdy kwant promieniowania gamma znajdzie się w pobliżu jądra atomowego, a jego energia spełnia warunek (m – masa elektronu, c – prędkość światła) e',
    options: [
      { id: 'A', text: 'E ≤ 2m c2 e' },
      { id: 'B', text: 'E < 2m c2 e' },
      { id: 'C', text: 'E ≥ 2m c2 e' },
      { id: 'D', text: 'E > 2m c2 e' }
    ],
    correctOptionId: 'C',
    explanation: 'Kreacja pary wymaga minimum E = 2m_e c² = 1.022 MeV (masa spoczynkowa elektronu + pozytonu). Proces zachodzi gdy E ≥ 2m_e c² (większe LUB RÓWNE - nierówność NIEostra). Przy E = 2m_e c² para powstaje w spoczynku. Przy E > 2m_e c² nadmiar energii zamienia się na energię kinetyczną pary.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-008',
    text: 'Rysunek przedstawia schemat i zasadę działania',
    imageUrl: '/images/biofizyka/biofiz-s1-008.png',
    options: [
      { id: 'A', text: 'detektora Geigera-Müllera' },
      { id: 'B', text: 'lampy rentgenowskiej' },
      { id: 'C', text: 'licznika scyntylacyjnego' },
      { id: 'D', text: 'detektora półprzewodnikowego' }
    ],
    correctOptionId: 'C',
    explanation: 'Rysunek przedstawia schemat budowy fotopowielacza (ang. photomultiplier), który jest głównym elementem detekcyjnym w liczniku scyntylacyjnym.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-009',
    text: 'W oddziaływaniu promieniowania γ z materią NIE zachodzi zjawisko',
    options: [
      { id: 'A', text: 'fotoelektryczne' },
      { id: 'B', text: 'tunelowe' },
      { id: 'C', text: 'Comptona' },
      { id: 'D', text: 'kreacji par elektron – pozyton' }
    ],
    correctOptionId: 'B',
    explanation: 'Promieniowanie gamma oddzialuje z materia przez: efekt fotoelektryczny, efekt Comptona, kreacje par. Zjawisko tunelowe wystepuje przy rozpadzie alfa, nie przy oddzialywaniu gamma.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-010',
    text: 'Przemiana jądrowa polegająca na emisji cząstki helu z jądra atomu nazywana jest',
    options: [
      { id: 'A', text: 'przemianą gamma' },
      { id: 'B', text: 'przemianą beta minus' },
      { id: 'C', text: 'przemianą beta plus' },
      { id: 'D', text: 'przemianą alfa' }
    ],
    correctOptionId: 'D',
    explanation: 'Przemiana alfa: jadro emituje czastke alfa (jadro helu: 2 protony + 2 neutrony). Liczba masowa A maleje o 4, liczba atomowa Z o 2. Typowa dla ciezkich jader.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-011',
    text: 'Stała rozpadu to',
    options: [
      { id: 'A', text: 'miara prawdopodobieństwa rozpadu danego jądra w jednostce czasu' },
      { id: 'B', text: 'czas, w którym połowa początkowej liczby jąder uległa rozpadowi' },
      { id: 'C', text: 'zależność przedstawiona graficznie jako krzywa rozpadu danego pierwiastka promieniotwórczego' },
      { id: 'D', text: 'połowa liczby jąder, które uległy rozpadowi' }
    ],
    correctOptionId: 'A',
    explanation: 'Stala rozpadu lambda to prawdopodobienstwo rozpadu pojedynczego jadra w jednostce czasu. Zwiazana z czasem polowicznego rozpadu: T_1/2 = ln(2)/lambda.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-012',
    text: 'Miarą pochłaniania promieniowania jonizującego jest:',
    options: [
      { id: 'A', text: 'dawka ekspozycyjna' },
      { id: 'B', text: 'dawka skuteczna' },
      { id: 'C', text: 'dawka pochłonięta' },
      { id: 'D', text: 'równoważnik dawki' }
    ],
    correctOptionId: 'C',
    explanation: 'Dawka pochłonieta (Gy) mierzy energie promieniowania zaabsorbowana przez jednostke masy tkanki. To podstawowa miara fizyczna pochłaniania promieniowania.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-013',
    text: 'Składnikiem jądra atomowego nie są:',
    options: [
      { id: 'A', text: 'neutrony' },
      { id: 'B', text: 'nukleony' },
      { id: 'C', text: 'pozytony' },
      { id: 'D', text: 'protony' }
    ],
    correctOptionId: 'C',
    explanation: 'Jadro atomowe sklada sie z nukleonow: protonow i neutronow. Pozytony (antyelektrony) nie sa skladnikiem jadra - powstaja przy rozpadzie beta plus.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-014',
    text: 'Promień R jądra o liczbie masowej A wynosi w przybliżeniu: (cbrt to pierwiastek sześcienny -> cbrt8 = 2)',
    options: [
      { id: 'A', text: '𝑅 = 1,4 · cbrt𝐴 · 10^−12 𝑚' },
      { id: 'B', text: '𝑅 = 1,4 · cbrt𝐴 · 10^−15 𝑚' },
      { id: 'C', text: '𝑅 = 1,4 · 𝐴 · 10^−15 m' },
      { id: 'D', text: '𝑅 = 1,4 · 𝐴 · 10 𝑚' }
    ],
    correctOptionId: 'B',
    explanation: 'Promien jadra: R = r_0 * A^(1/3), gdzie r_0 ≈ 1.2-1.4 fm (femtometry = 10^-15 m). Objetosc jadra jest proporcjonalna do liczby nukleonow A.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-015',
    text: 'Wyrażenie h/m c, związane z jednym ze zjawisk opisujących współdziałanie promieniowania elektromagnetycznego z materią nosi nazwę',
    options: [
      { id: 'A', text: 'fali Comptona' },
      { id: 'B', text: 'pracy wyjścia' },
      { id: 'C', text: 'masy spoczynkowej elektronu' },
      { id: 'D', text: 'długości drogi fotoelektronu' }
    ],
    correctOptionId: 'A',
    explanation: 'Wyrażenie h/(m_e*c) = lambda_C to comptonowska dlugosc fali elektronu (ok. 2.43 pm). Charakteryzuje efekt Comptona - rozpraszanie fotonow na elektronach.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-016',
    text: 'Od czego zależy natężenie promieniowania rentgenowskiego?',
    options: [
      { id: 'A', text: 'od kwadratu napięcia anodowego, wprost proporcjonalnie' },
      { id: 'B', text: 'od kwadratu natężenia prądu anodowego, odwrotnie proporcjonalnie' },
      { id: 'C', text: 'od kwadratu natężenia prądu anodowego, wprost proporcjonalnie' },
      { id: 'D', text: 'od kwadratu napięcia anodowego, odwrotnie proporcjonalnie' }
    ],
    correctOptionId: 'A',
    explanation: 'Natezenie promieniowania RTG jest proporcjonalne do kwadratu napiecia anodowego (U^2) i do natezenia pradu (I). Wyzsze napiecie = wiecej fotonow o wiekszej energii.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-017',
    text: 'W którym z wymienionych zjawisk, atom pozbawiony elektronu staje się jonem dodatnim, zderza się z sąsiednimi atomami jonizując je?',
    options: [
      { id: 'A', text: 'fotoelektryczne' },
      { id: 'B', text: 'Comptona' },
      { id: 'C', text: 'LET, liniowe przeniesienie energii' },
      { id: 'D', text: 'tworzenie par elektron-pozyton' }
    ],
    correctOptionId: 'C',
    explanation: 'LET (liniowe przeniesienie energii) opisuje energie traconą przez czastke jonizujaca na jednostke drogi. Atom tracacy elektron staje sie jonem i zderzenia z sasiadami to jonizacja.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-018',
    text: 'Efekt tunelowy towarzyszy jednemu z rozpadów promieniotwórczych, któremu?',
    options: [
      { id: 'A', text: 'β-' },
      { id: 'B', text: 'γ' },
      { id: 'C', text: 'α' },
      { id: 'D', text: 'β+' }
    ],
    correctOptionId: 'C',
    explanation: 'Efekt tunelowy jest kluczowy przy rozpadzie alfa - czastka alfa "tuneluje" przez bariere potencjalu coulombowskiego, mimo ze klasycznie nie ma wystarczajacej energii.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-019',
    text: 'Pozytony są emitowane podczas przemiany',
    options: [
      { id: 'A', text: 'β+' },
      { id: 'B', text: 'α' },
      { id: 'C', text: 'γ' },
      { id: 'D', text: 'β-' }
    ],
    correctOptionId: 'A',
    explanation: 'Przemiana beta plus (β+): proton zamienia sie w neutron z emisja pozytonu (e+) i neutrina elektronowego. Zachodzi w jadrach z nadmiarem protonow.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-020',
    text: 'Jak nazywa się detektor promieniowania jądrowego, w którym w wyniku jonizacji lawinowej gazu wypełniającego komorę licznika powstają impulsy prądowe.',
    options: [
      { id: 'A', text: 'licznik scyntylacyjny' },
      { id: 'B', text: 'komora Wilsona' },
      { id: 'C', text: 'licznik Geigera-Mullera' },
      { id: 'D', text: 'komora pęcherzykowa' }
    ],
    correctOptionId: 'C',
    explanation: 'Licznik Geigera-Mullera wykorzystuje jonizacje lawinowa gazu. Promieniowanie jonizuje gaz, elektrony sa przyspieszane, powoduja kolejne jonizacje - efekt lawiny.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-021',
    text: 'Efektem trzech przemian α oraz dwóch przemian β, jakim ulega jądro o liczbie A-238, Z-92 jest powstanie jądra',
    options: [
      { id: 'A', text: 'A-226, Z-88' },
      { id: 'B', text: 'A-235, Z-94' },
      { id: 'C', text: 'A-228, Z-88' },
      { id: 'D', text: 'A-235, Z-90' }
    ],
    correctOptionId: 'A',
    explanation: '3 przemiany alfa: A zmniejsza sie o 3*4=12, Z o 3*2=6. 2 przemiany beta: Z zwieksza sie o 2. Wynik: A=238-12=226, Z=92-6+2=88 (rad-226).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-022',
    text: 'Czas połowicznego rozpadu pewnego pierwiastka wynosi 4 dni. W ciągu 12 dni z 20 g tego pierwiastka rozpadnie się',
    options: [
      { id: 'A', text: '17,5 g' },
      { id: 'B', text: '2,5 g' },
      { id: 'C', text: '12,5 g' },
      { id: 'D', text: '5 g' }
    ],
    correctOptionId: 'A',
    explanation: '12 dni = 3 okresy polowicznego rozpadu (T_1/2=4 dni). Po 3 okresach zostaje: 20g * (1/2)^3 = 2.5g. Rozpadlo sie: 20 - 2.5 = 17.5g.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-023',
    text: 'Stabilność jądra atomowego jest charakteryzowana przez',
    options: [
      { id: 'A', text: 'energię wiązania jądra' },
      { id: 'B', text: 'liczbę neutronów w jądrze atomowym' },
      { id: 'C', text: 'masę jądra' },
      { id: 'D', text: 'energię wiązania jądra przypadającą na jeden nukleon' }
    ],
    correctOptionId: 'D',
    explanation: 'Stabilnosc jadra najlepiej charakteryzuje energia wiazania przypadajaca na nukleon. Maksymalna (ok. 8.8 MeV) dla pierwiastkow srednich (zelazo). Zbyt male lub duze jadra sa mniej stabilne.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-024',
    text: 'Od czego zależy długość fali promieniowania rentgenowskiego?',
    options: [
      { id: 'A', text: 'od natężenia prądu anodowego, odwrotnie proporcjonalnie' },
      { id: 'B', text: 'od napięcia anodowego, odwrotnie proporcjonalnie' },
      { id: 'C', text: 'od natężenia prądu anodowego, wprost proporcjonalnie' },
      { id: 'D', text: 'od napięcia anodowego, wprost proporcjonalnie' }
    ],
    correctOptionId: 'B',
    explanation: 'Minimalna dlugosc fali RTG: lambda_min = hc/(eU). Jest odwrotnie proporcjonalna do napiecia anodowego - wyzsze napiecie daje krotsza (bardziej energetyczna) fale.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-025',
    text: 'Jak nazywa się detektor promieniowania jądrowego, który opiera się na zdolności skraplania przesyconej pary wodnej na zarodnikach kondensacji, powstających wzdłuż toru cząstki α lub β?',
    options: [
      { id: 'A', text: 'licznik Geigera-Mullera' },
      { id: 'B', text: 'komora pęcherzykowa' },
      { id: 'C', text: 'licznik scyntylacyjny' },
      { id: 'D', text: 'komora Wilsona' }
    ],
    correctOptionId: 'D',
    explanation: 'Komora Wilsona: przesycona para wodna skapla sie na jonach utworzonych przez promieniowanie, tworząc widoczne ślady czastek. Historycznie wazna w fizyce jadra.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-026',
    text: 'Jądra atomowe o tej samej liczbie A, różniące się liczbą Z to',
    options: [
      { id: 'A', text: 'izobary' },
      { id: 'B', text: 'izomery' },
      { id: 'C', text: 'izotony' },
      { id: 'D', text: 'izotopy' }
    ],
    correctOptionId: 'A',
    explanation: 'Izobary: jadra o tej samej liczbie masowej A, ale roznej liczbie atomowej Z (np. C-14 i N-14). Izotopy maja ta sama Z, izotony ta sama liczbe neutronow.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-s1-027',
    text: 'Jedna z cząstek elementarnych mając energię większą od 1,022 MeV może w polu jądra atomowego wyzwolić parę elektron-pozyton. Tą cząstką elementarną jest',
    options: [
      { id: 'A', text: 'elektron' },
      { id: 'B', text: 'proton' },
      { id: 'C', text: 'neutron' },
      { id: 'D', text: 'foton' }
    ],
    correctOptionId: 'D',
    explanation: 'Foton (kwant gamma) o energii >= 1.022 MeV moze w polu jadra utworzyc pare elektron-pozyton. To kreacja par - zamiana energii promieniowania na mase czastek.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-050',
    text: 'Izotopami danego pierwiastka nazywamy jądra atomowe o tej samej liczbie',
    options: [
      { id: 'A', text: 'atomowej (porządkowej), a różnej liczbie masowej' },
      { id: 'B', text: 'neutronów' },
      { id: 'C', text: 'masowej, a różnej liczbie atomowej (porządkowej)' },
      { id: 'D', text: 'nukleonów' }
    ],
    correctOptionId: 'A',
    explanation: 'Izotopy: ta sama liczba atomowa Z (protonów), różna liczba masowa A (nukleonów). Np. C-12 i C-14 to izotopy węgla.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-054',
    text: 'Masy nukleonów (protonu i neutronu) w porównaniu do masy elektronu są około',
    options: [
      { id: 'A', text: '1836 razy większe' },
      { id: 'B', text: '10 razy większe' },
      { id: 'C', text: '1836 razy mniejsze' },
      { id: 'D', text: '10 razy mniejsze' }
    ],
    correctOptionId: 'A',
    explanation: 'Masa protonu/neutronu ≈ 1836 * masa elektronu. m_p ≈ 1.67*10^-27 kg, m_e ≈ 9.11*10^-31 kg.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-058',
    text: 'Jaka część energii rozpędzonych elektronów w lampie rentgenowskiej zamienia się na promieniowanie rentgenowskie?',
    options: [
      { id: 'A', text: 'około 10%, reszta energii zamienia się na ciepło' },
      { id: 'B', text: 'około 1%, reszta energii zamienia się na ciepło' },
      { id: 'C', text: 'około 10%, reszta energii zamienia się na ciepło i pracę potrzebną na wybicie elektronów z katody' },
      { id: 'D', text: 'około 50%, reszta energii zamienia się na ciepło i pracę potrzebną na wybicie elektronów z anody' }
    ],
    correctOptionId: 'B',
    explanation: 'W lampie RTG tylko ok. 1% energii elektronów zamienia się na promieniowanie X. Reszta (99%) to ciepło - anoda wymaga chłodzenia.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-063',
    text: 'Jednostką równoważnika dawki pochłoniętej jest',
    options: [
      { id: 'A', text: 'grej (Gy)' },
      { id: 'B', text: 'siwert (Sv)' },
      { id: 'C', text: 'C/kg' },
      { id: 'D', text: 'bekerel (Bq)' }
    ],
    correctOptionId: 'B',
    explanation: 'Równoważnik dawki (dawka skuteczna) w siwertach (Sv). H = D * w_R * w_T, gdzie D w Gy, w_R to współczynnik wagowy promieniowania.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-064',
    text: 'Rola wysokiego napięcia w lampie rentgenowskiej polega na',
    options: [
      { id: 'A', text: 'przyśpieszaniu elektronów do dużych prędkości, poruszających się od anody do katody' },
      { id: 'B', text: 'hamowaniu elektronów, w trakcie którego emitowane jest widmo ciągłe' },
      { id: 'C', text: 'przyśpieszaniu elektronów do dużych prędkości, poruszających się od katody do anody' },
      { id: 'D', text: 'hamowaniu elektronów, w trakcie którego emitowane jest widmo charakterystyczne' }
    ],
    correctOptionId: 'C',
    explanation: 'Wysokie napięcie przyspiesza elektrony od katody do anody. Elektrony poruszające się w kierunku katody do anody są hamowane na anodzie - emitują RTG.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-075',
    text: 'Do bezpośredniej detekcji promieniowania jonizującego nie używamy',
    options: [
      { id: 'A', text: 'półprzewodników' },
      { id: 'B', text: 'kliszy fotograficznej' },
      { id: 'C', text: 'scyntylatorów' },
      { id: 'D', text: 'pryzmatów' }
    ],
    correctOptionId: 'D',
    explanation: 'Detektory promieniowania jonizującego: scyntylatory, półprzewodniki, klisza fotograficzna, liczniki gazowe. Pryzmaty to element optyczny - nie detekują.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-083',
    text: 'Zjawisko Comptona polega na sprężystym zderzeniu',
    options: [
      { id: 'A', text: 'fotonu z pozytonem' },
      { id: 'B', text: 'fotonu z jądrem atomowym' },
      { id: 'C', text: 'fotonu z elektronem' },
      { id: 'D', text: 'elektronu z pozytonem' }
    ],
    correctOptionId: 'C',
    explanation: 'Efekt Comptona: niesprężyste rozpraszanie fotonu na elektronie. Foton przekazuje część energii elektronowi, zmienia kierunek i długość fali.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-086',
    text: 'Aktywnością izotopu promieniotwórczego nazywamy liczbę rozpadów',
    options: [
      { id: 'A', text: 'w jednostce masy' },
      { id: 'B', text: 'w jednostce objętości' },
      { id: 'C', text: 'rejestrowanych przez detektor' },
      { id: 'D', text: 'w jednostce czasu' }
    ],
    correctOptionId: 'D',
    explanation: 'Aktywność A = dN/dt - liczba rozpadów w jednostce czasu. Jednostka: bekerel (Bq) = 1 rozpad/sekundę.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-094',
    text: 'W liczniku Geigera-Müllera wykorzystuje się:',
    options: [
      { id: 'A', text: 'termoemisję elektronów' },
      { id: 'B', text: 'zjawisko comptona' },
      { id: 'C', text: 'jonizację pierwotną i wtórną gazu wypełniającego kondensator cylindryczny' },
      { id: 'D', text: 'wyładowanie ciągłe między elektrodami kondensatora cylindrycznego' }
    ],
    correctOptionId: 'C',
    explanation: 'Licznik Geigera-Müllera: promieniowanie jonizuje gaz w rurze, elektrony przyspieszane w polu powodują lawinę jonizacji (jonizacja wtórna).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-096',
    text: 'Rozpad promieniotwórczy gamma (przemiana gamma) polega na:',
    options: [
      { id: 'A', text: 'przejściu jądra pierwiastka promieniotwórczego ze stanu wzbudzonego do stanu o niższej energii' },
      { id: 'B', text: 'zjawisku zwanym efektem tunelowym' },
      { id: 'C', text: 'protonu w neutron, elektron i kwant gamma' },
      { id: 'D', text: 'neutronu w proton, pozyton i kwant gamma' }
    ],
    correctOptionId: 'A',
    explanation: 'Przemiana gamma: jądro przechodzi ze stanu wzbudzonego do niższego stanu energetycznego emitując foton gamma. A i Z nie zmieniają się.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-098',
    text: 'Składnikami jądra komórkowego nie są',
    options: [
      { id: 'A', text: 'protony' },
      { id: 'B', text: 'neutrony' },
      { id: 'C', text: 'nukleony' },
      { id: 'D', text: 'pozytony' }
    ],
    correctOptionId: 'D',
    explanation: 'Jądro atomowe składa się z protonów i neutronów (nukleony). Pozytony (antyelektrony) nie są składnikami jądra - powstają w rozpadzie beta+.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-101',
    text: 'Jednostką aktywności izotopu promieniotwórczego jest:',
    options: [
      { id: 'A', text: 'grej na sekundę (Gy/s)' },
      { id: 'B', text: 'siwert (Sv)' },
      { id: 'C', text: 'bekerel (Bq)' },
      { id: 'D', text: 'bekerel na sekundę (Bq/s)' }
    ],
    correctOptionId: 'C',
    explanation: 'Aktywność mierzona w bekerelach (Bq) = 1 rozpad/sekundę. Dawniej używano curie (Ci). 1 Ci = 3.7*10^10 Bq.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-102',
    text: 'Napięcie w lampie rentgenowskiej przyspieszające elektrony jest rzędu:',
    options: [
      { id: 'A', text: '100 kV' },
      { id: 'B', text: '100 V' },
      { id: 'C', text: '1 kV' },
      { id: 'D', text: '1 V' }
    ],
    correctOptionId: 'A',
    explanation: 'Napięcie przyspieszające w lampie RTG: diagnostyka 30-150 kV, terapia do 300 kV. Typowo ok. 100 kV.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-104',
    text: 'Promieniowanie rentgenowskie:',
    options: [
      { id: 'A', text: 'jest szkodliwe ze względu na jonizowanie materii i oddziałuje z elektronami powłok wewnętrznych' },
      { id: 'B', text: 'jest promieniowaniem niejonizującym, oddziałującym z elektronami wszystkich powłok' },
      { id: 'C', text: 'jest falą podłużną, powodującą jonizację materii' },
      { id: 'D', text: 'jest promieniowaniem jonizującym, oddziałującym z elektronami powłok walencyjnych' }
    ],
    correctOptionId: 'A',
    explanation: 'RTG to promieniowanie jonizujące (fale EM o wysokiej energii). Szkodliwe bo jonizuje atomy, uszkadzając DNA. Oddziałuje z elektronami atomów.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-105',
    text: 'Końcowymi produktami reakcji radiolizy wody są',
    options: [
      { id: 'A', text: 'jony wodorowe i wodorotlenowe' },
      { id: 'B', text: 'wodór cząsteczkowy i nadtlenek wodoru' },
      { id: 'C', text: 'wodór i tlen cząsteczkowy' },
      { id: 'D', text: 'rodniki wodorowe i wodorotlenowe' }
    ],
    correctOptionId: 'B',
    explanation: 'Radioliza wody: końcowe produkty stabilne to H2 (wodór cząsteczkowy) i H2O2 (nadtlenek wodoru). Produkty pośrednie to rodniki OH* i H*.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-107',
    text: 'Podaj właściwą kolejność zakresów promieniowania elektromagnetycznego, zaczynając od najwyższej energii:',
    options: [
      { id: 'A', text: 'promieniowanie gamma; ultrafiolet; światło widzialne; podczerwień' },
      { id: 'B', text: 'fale radiowe; promieniowanie rentgenowskie; mikrofale; światło widzialne' },
      { id: 'C', text: 'promieniowanie rentgenowskie; podczerwień; mikrofale; światło widzialne' },
      { id: 'D', text: 'światło widzialne; ultrafiolet; promieniowanie gamma; mikrofale' }
    ],
    correctOptionId: 'A',
    explanation: 'Od najkrótszej fali: gamma < RTG < UV < widzialne < IR < mikrofale < fale radiowe.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-120',
    text: 'Równoważnikiem dawki pochłoniętej nazywamy',
    options: [
      { id: 'A', text: 'iloczyn dawki pochłoniętej i współczynników zależnych m.in. od rodzaju i energii promieniowania' },
      { id: 'B', text: 'wartość dawki pochłoniętej w jednostce objętości' },
      { id: 'C', text: 'iloczyn przyrostu dawki pochłoniętej i czasu w którym ten przyrost nastąpił' },
      { id: 'D', text: 'iloraz przyrostu dawki pochłoniętej do czasu w którym ten przyrost nastąpił' }
    ],
    correctOptionId: 'A',
    explanation: 'Równoważnik dawki H = D * w_R * w_T. Iloczyn dawki pochłoniętej i współczynników wagowych promieniowania i tkanki.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-123',
    text: 'Widmo promieniowania lampy rentgenowskiej składa się z widma:',
    options: [
      { id: 'A', text: 'charakterystycznego powstającego na skutek hamowania elektronów na katodzie i widma ciągłego powstającego po wybiciu elektronów z wewnętrznych powłok atomów katody' },
      { id: 'B', text: 'charakterystycznego powstającego na skutek hamowania elektronów na anodzie i widma ciągłego powstającego po wybiciu elektronów z wewnętrznych powłok atomów anody' },
      { id: 'C', text: 'ciągłego powstającego na skutek hamowania elektronów na anodzie i widma charakterystycznego powstającego po wybiciu elektronów z wewnętrznych powłok atomów anody' },
      { id: 'D', text: 'ciągłego powstającego na skutek hamowania elektronów na katodzie i widma charakterystycznego powstającego po wybiciu elektronów z wewnętrznych powłok atomów katody' }
    ],
    correctOptionId: 'C',
    explanation: 'Widmo RTG: ciągłe (hamowanie elektronów na anodzie) + charakterystyczne (przejścia elektronów w atomach anody). Oba powstają na anodzie.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-124',
    text: 'Prawo osłabienia jonizującego promieniowania elektromagnetycznego mówi, że natężenie promieniowania po przejściu przez absorbent',
    options: [
      { id: 'A', text: 'jest proporcjonalne do kwadratu grubości absorbentu' },
      { id: 'B', text: 'zależy od logarytmu grubości absorbentu' },
      { id: 'C', text: 'zależy wykładniczo od grubości absorbentu' },
      { id: 'D', text: 'jest proporcjonalne do grubości absorbentu' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawo osłabienia: I = I_0 * exp(-mu*x). Natężenie maleje wykładniczo z grubością absorbentu x.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-127',
    text: 'Rozpad promieniotwórczy alfa polega na wyrzuceniu z jądra atomowego',
    options: [
      { id: 'A', text: 'cząsteczek złożonych z dwóch pozytonów i dwóch neutronów' },
      { id: 'B', text: 'cząsteczek złożonych z dwóch protonów i dwóch neutronów' },
      { id: 'C', text: 'dwóch pozytonów i dwóch elektronów' },
      { id: 'D', text: 'cząstek złożonych z dwóch pozytonów I dwóch nukleonów' }
    ],
    correctOptionId: 'B',
    explanation: 'Rozpad alfa: emisja cząstki alfa = jądro helu-4 = 2 protony + 2 neutrony. A zmniejsza się o 4, Z o 2.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-137',
    text: 'Efektywny równoważnik dawki (dawka skuteczna) to',
    options: [
      { id: 'A', text: 'całkowita wartość równoważnika dawki pochłoniętej w organizmie człowieka' },
      { id: 'B', text: 'suma iloczynów średnich równoważników dawek w poszczególnych tkankach (narządach) i współczynników wagowych charakteryzujących radiowrażliwość tych tkanek (narządów)' },
      { id: 'C', text: 'wartość równoważnika dawki pochłoniętej w jednostce czasu' },
      { id: 'D', text: 'iloraz przyrostu równoważnika dawki pochłoniętej do czasu w którym ten przyrost nastąpił' }
    ],
    correctOptionId: 'B',
    explanation: 'Dawka skuteczna E = suma(w_T * H_T). Suma iloczynów równoważników dawek w tkankach i współczynników wagowych tkanek.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-138',
    text: 'Cechą charakterystyczną widma ciągłego promieniowania rentgenowskiego jest',
    options: [
      { id: 'A', text: 'liniowa zależność energii promieniowania od długości fali' },
      { id: 'B', text: 'brak zależności natężenia promieniowania od napięcia anodowego' },
      { id: 'C', text: 'istnienie ostrej granicy od strony fal długich' },
      { id: 'D', text: 'istnienie ostrej granicy od strony fal krótkich' }
    ],
    correctOptionId: 'D',
    explanation: 'Widmo ciągłe RTG: ostra granica od strony fal krótkich (lambda_min = hc/eU). Brak granicy od strony fal długich.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-139',
    text: 'Minimalna długość fali widma promieniowania rentgenowskiego jest',
    options: [
      { id: 'A', text: 'odwrotnie proporcjonalna do kwadratu napięcia pomiędzy anodą i katodą' },
      { id: 'B', text: 'odwrotnie proporcjonalna do napięcia pomiędzy anodą i katodą' },
      { id: 'C', text: 'wprost proporcjonalna do napięcia pomiędzy anodą i katodą' },
      { id: 'D', text: 'wprost proporcjonalna do kwadratu napięć pomiędzy anodą i katodą' }
    ],
    correctOptionId: 'B',
    explanation: 'Lambda_min = hc/(eU). Odwrotnie proporcjonalna do napięcia U. Wyższe napięcie = krótsza lambda_min.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-141',
    text: 'Defektem masy jądra atomowego nazywamy różnicę pomiędzy',
    options: [
      { id: 'A', text: 'masą danego jądra, a masą jego izobaru' },
      { id: 'B', text: 'masą danego jądra, a masą jego izomeru' },
      { id: 'C', text: 'masą nukleotydów tworzących jądro, a masą jądra' },
      { id: 'D', text: 'masą protonów w jądrze, a masą neutronów' }
    ],
    correctOptionId: 'C',
    explanation: 'Defekt masy: różnica między sumą mas składników (nukleonów) a masą jądra. delta_m = Z*m_p + N*m_n - M_jadra. Energia wiązania = delta_m * c^2.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-149',
    text: 'Rysunek przedstawia zależność szybkości liczenia (N) licznika Geigera-Mϋllera od przyłożonego napięcia (U). Zakres napięć U - U jest określany jako 1 2',
    imageUrl: '/images/biofizyka/biofiz-w5-149.png',
    options: [
      { id: 'A', text: 'plateau licznika' },
      { id: 'B', text: 'przejście fazowe' },
      { id: 'C', text: 'strefa martwa' },
      { id: 'D', text: 'brak wzmocnienia gazowego' }
    ],
    correctOptionId: 'A',
    explanation: 'Plateau licznika G-M: zakres napięć gdzie szybkość zliczeń jest prawie stała. Prawidłowa praca licznika.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-165',
    text: 'Skala Hounsfielda w tomografii komputerowej przyporządkowuje stopnie szarości współczynnikom',
    options: [
      { id: 'A', text: 'załamania poszczególnych woksli' },
      { id: 'B', text: 'odbicia poszczególnych woksli' },
      { id: 'C', text: 'absorpcji poszczególnych woksli' },
      { id: 'D', text: 'absorpcji pomniejszonych o współczynnik transmisji poszczególnych woksli' }
    ],
    correctOptionId: 'C',
    explanation: 'Skala Hounsfielda przyporządkowuje odcienie szarości współczynnikom absorpcji (pochłaniania) RTG. HU = 1000*(mu-mu_wody)/mu_wody.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-168',
    text: 'W liczniku scyntylacyjnym nie wykorzystuje się',
    options: [
      { id: 'A', text: 'termoemisji elektronów' },
      { id: 'B', text: 'zjawiska scyntylacji' },
      { id: 'C', text: 'zjawiska fotoelektrycznego' },
      { id: 'D', text: 'przyspieszania elektronów w silnym polu elektrycznym' }
    ],
    correctOptionId: 'A',
    explanation: 'Licznik scyntylacyjny: scyntylacja + fotopowielacz (zjawisko fotoelektryczne + przyspieszanie elektronów). Termoemisja NIE jest wykorzystywana.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-179',
    text: 'Jakie zjawiska wpływają na kontrast w klasycznej radiografii?',
    options: [
      { id: 'A', text: 'rozproszenie Comptonowskie i absorpcja' },
      { id: 'B', text: 'absorpcja' },
      { id: 'C', text: 'zjawisko kreacji par pozyton-elektron' },
      { id: 'D', text: 'tylko rozproszenie Comptonowskie' }
    ],
    correctOptionId: 'A',
    explanation: 'Kontrast RTG: absorpcja (efekt fotoelektryczny) + rozpraszanie Comptonowskie. Różnica w pochłanianiu różnych tkanek.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-181',
    text: 'Miejsca na kliszy o większym zaczernieniu odpowiadają tkankom o',
    options: [
      { id: 'A', text: 'większym stopniu odbicia promieniowania rentgenowskiego' },
      { id: 'B', text: 'mniejszym stopniu pochłaniania promieniowania rentgenowskiego' },
      { id: 'C', text: 'mniejszym stopniu odbicia promieniowania rentgenowskiego' },
      { id: 'D', text: 'większym stopniu pochłaniania promieniowania rentgenowskiego' }
    ],
    correctOptionId: 'B',
    explanation: 'Większe zaczernienie = więcej promieniowania dotarło do kliszy = mniejsze pochłanianie przez tkankę (np. płuca są ciemne, kości jasne).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-184',
    text: 'Wykres zależności natężenia (I) monochromatycznego promieniowania gamma po przejściu przez absorbent, od grubości absorbentu (x), przedstawia wykres',
    imageUrl: '/images/biofizyka/biofiz-w5-184.png',
    options: [
      { id: 'A', text: 'IV' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'I' },
      { id: 'D', text: 'III' }
    ],
    correctOptionId: 'A',
    explanation: 'Wykres IV poprawnie przedstawia zależność natężenia promieniowania gamma od grubości absorbentu. Zjawisko to opisuje prawo osłabienia (absorpcji) promieniowania, które ma charakter wykładniczy. Wzór opisujący tę zależność to: I(x) = I_0*(e^(-mi*x)).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-186',
    text: 'Od czego zależy zmiana energii fotonu w rozproszeniu Comptonowskim?',
    options: [
      { id: 'A', text: 'tylko od kąta rozproszenia' },
      { id: 'B', text: 'tylko od energii padającego fotonu' },
      { id: 'C', text: 'od kąta rozproszenia i energii padającego fotonu' },
      { id: 'D', text: 'tylko od energii rozproszonego elektronu' }
    ],
    correctOptionId: 'C',
    explanation: 'Energia fotonu jest odwrotnie proporcjonalna do długości fali (E = hc/lambda). Ponieważ zależność ta nie jest liniowa, to samo przesunięcie (deltalambda) powoduje zupełnie inną stratę energii dla fotonu o małej energii niż dla fotonu o dużej energii. Wzór na energię fotonu rozproszonego wygląda tak: E = E/(1 + (E/(m_e·c²)) · (1-cosθ)).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-188',
    text: 'Widmo ciągłe lampy rentgenowskiej powstaje na skutek zamiany energii kinetycznej na energię promieniowania elektromagnetycznego podczas hamowania wysokoenergetycznych elektronów',
    options: [
      { id: 'A', text: 'na anodzie' },
      { id: 'B', text: 'na katodzie' },
      { id: 'C', text: 'w silnym zewnętrznym polu elektrycznym' },
      { id: 'D', text: 'w silnym zewnętrznym polu magnetycznym' }
    ],
    correctOptionId: 'A',
    explanation: 'Widmo ciągłe RTG: elektrony hamowane na anodzie. Energia kinetyczna zamieniana na promieniowanie hamowania (bremsstrahlung).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-193',
    text: 'Wykonując pomiary absorpcjometrem fotoelektrycznym przyjmujemy, że przepuszczalność rozpuszczalnika',
    options: [
      { id: 'A', text: 'jest równa 100%' },
      { id: 'B', text: 'jest charakterystyczna dla aparatury i podana w instrukcji przez producenta sprzętu' },
      { id: 'C', text: 'jest równa zero' },
      { id: 'D', text: 'nie ma znaczenia dla prowadzenia pomiarów' }
    ],
    correctOptionId: 'A',
    explanation: 'Roztwór odniesienia (blank) ma przepuszczalność 100%. Absorbancja próbki mierzona względem blanku.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-194',
    text: 'Podaj właściwą kolejność spektrum promieniowania elektromagnetycznego, zaczynając od najwyższej energii',
    options: [
      { id: 'A', text: 'promieniowanie gamma – ultrafiolet - światło widzialne - podczerwień - fale radiowe' },
      { id: 'B', text: 'promieniowanie rentgenowskie - podczerwień - mikrofale - światło widzialne' },
      { id: 'C', text: 'światło widzialne – ultrafiolet – promieniowanie gamma' },
      { id: 'D', text: 'fale radiowe – promieniowanie rentgenowskie – mikrofale - światło widzialne' }
    ],
    correctOptionId: 'A',
    explanation: 'Od najkrótszej fali: gamma < RTG < UV < widzialne < IR < mikrofale < radiowe.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-198',
    text: 'Okres połowicznego rozpadu jest to czas, w którym',
    options: [
      { id: 'A', text: 'rozpadowi ulegnie połowa początkowej liczby jąder' },
      { id: 'B', text: 'liczba jąder zmaleje e-krotnie' },
      { id: 'C', text: 'dwukrotnie zmaleje masa danego izotopu' },
      { id: 'D', text: 'dwukrotnie zmaleje stężenie danego izotopu w tkance' }
    ],
    correctOptionId: 'A',
    explanation: 'Okres półrozpadu T_1/2: czas po którym pozostaje połowa początkowej liczby jąder. N(T_1/2) = N_0/2.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-202',
    text: 'Jednostką równoważnika dawki pochłoniętej w układzie SI jest',
    options: [
      { id: 'A', text: '1 Bq (bekerel) = 1 rozpad/s' },
      { id: 'B', text: '1 Sv (siwert) = 1J/kg' },
      { id: 'C', text: '1 C/kg = 1 kulomb/kilogram' },
      { id: 'D', text: '1 Gy (grej) = 1 J/kg' }
    ],
    correctOptionId: 'B',
    explanation: 'Równoważnik dawki (dawka równoważna) w siwertach (Sv). 1 Sv = 1 J/kg (wymiarowo jak Gy, ale z uwzględnieniem w_R).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-205',
    text: 'Dawką pochłoniętą nazywamy',
    options: [
      { id: 'A', text: 'iloraz energii przekazanej przez promieniowanie jonizujące elementowi masy substancji przez masę tego elementu' },
      { id: 'B', text: 'energię przekazaną przez promieniowanie jonizujące elementowi substancji w jednostce czasu' },
      { id: 'C', text: 'iloraz energii przekazanej przez promieniowanie jonizujące elementowi substancji przez objętość tego elementu' },
      { id: 'D', text: 'iloraz ładunku wytworzonego przez promieniowanie jonizujące w elemencie masy substancji przez masę tego elementu' }
    ],
    correctOptionId: 'A',
    explanation: 'Dawka pochłonięta D = E/m (energia zaabsorbowana / masa). Jednostka: Gy = J/kg.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-215',
    text: 'Jednostką efektywnego równoważnika dawki (dawki skutecznej) jest',
    options: [
      { id: 'A', text: 'Grej (Gy)' },
      { id: 'B', text: 'Siwert (Sv)' },
      { id: 'C', text: 'Bekerel (Bq)' },
      { id: 'D', text: 'C/kg' }
    ],
    correctOptionId: 'B',
    explanation: 'Dawka skuteczna (efektywna) w siwertach (Sv). E = suma(w_T * H_T).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-219',
    text: 'Skala Haunsfielda (SH) pozwala odwzorować współczynniki',
    options: [
      { id: 'A', text: 'rozpraszania woksli prześwietlanych tkanek na skalę szarości, większa wartość w SH odpowiada jaśniejszemu punktowi na obrazie tomograficznym' },
      { id: 'B', text: 'pochłaniania woksli prześwietlanych tkanek na skalę szarości, większa wartość w SH odpowiada jaśniejszemu punktowi na obrazie tomograficznym' },
      { id: 'C', text: 'pochłaniania woksli prześwietlanych tkanek na skalę szarości, mniejsza wartość w SH odpowiada jaśniejszemu punktowi na obrazie tomograficznym' },
      { id: 'D', text: 'rozpraszania woksli prześwietlanych tkanek na skalę szarości, większa wartość w SH odpowiada ciemniejszemu punktowi na obrazie tomograficznym' }
    ],
    correctOptionId: 'B',
    explanation: 'Skala Hounsfielda: współczynniki pochłaniania na skalę szarości. HU wody = 0, powietrza = -1000, kości = +1000.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-223',
    text: 'Dawką ekspozycyjną nazywamy:',
    options: [
      { id: 'A', text: 'iloraz energii przekazanej przez promieniowanie jonizujące elementowi masy substancji przez masę tego elementu' },
      { id: 'B', text: 'sumę ładunków jonów jednego znaku wytworzonych przez promieniowanie jonizujące w elemencie masy powietrza w jednostce czasu' },
      { id: 'C', text: 'energię przekazaną przez promieniowanie jonizujące elementowi masy substancji w jednostce czasu' },
      { id: 'D', text: 'iloraz sumy ładunków jonów jednego znaku wytworzonych przez promieniowanie jonizujące w elemencie masy powietrza przez masę tego elementu' }
    ],
    correctOptionId: 'D',
    explanation: 'Dawka ekspozycyjna (kerama): iloraz sumy ladunkow jonow jednego znaku wytworzonych przez promieniowanie X lub gamma do masy powietrza. Jednostka: C/kg.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-250',
    text: 'Tworzenie par elektron-pozyton zachodzi gdy kwant elektromagnetycznego promieniowania jonizującego znajdzie się w pobliżu jądra atomowego, a jego energia',
    options: [
      { id: 'A', text: 'jest większa od energii równoważnej masie spoczynkowej dwóch elektronów' },
      { id: 'B', text: 'jest mniejsza od energii równoważnej masie spoczynkowej dwóch elektronów' },
      { id: 'C', text: 'jest większa od podwójnej energii wzbudzenia elektronu' },
      { id: 'D', text: 'jest większa od energii wzbudzenia elektronu' }
    ],
    correctOptionId: 'A',
    explanation: 'Kreacja pary e-/e+: energia fotonu > 2*m_e*c^2 = 1.022 MeV (podwojna masa spoczynkowa elektronu). Foton zamienia sie na pare elektron-pozyton.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-253',
    text: 'Jądro atomowe posiada niezerowy moment magnetyczny w przypadku, gdy',
    options: [
      { id: 'A', text: 'spin jest różny od zera a moment pędu jest równy zero' },
      { id: 'B', text: 'spin i moment pędu są różne od zera' },
      { id: 'C', text: 'moment pędu jest różny od zera a spin jest równy zero' },
      { id: 'D', text: 'spin i moment pędu są równe zero' }
    ],
    correctOptionId: 'B',
    explanation: 'Moment magnetyczny jadra wystepuje gdy spin jadrowy I != 0. Spin jest sumа spinow i momentow pedu nukleonow. Oba musza byc niezerowe.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-257',
    text: 'Rozpad promieniotwórczy beta minus polega na przemianie',
    options: [
      { id: 'A', text: 'protonu w neutron, elektron i antyneutrino elektronowe' },
      { id: 'B', text: 'neutronu w proton, pozyton i neutrino elektronowe' },
      { id: 'C', text: 'neutronu w proton, pozyton i antyneutrino elektronowe' },
      { id: 'D', text: 'neutronu w proton, elektron i antyneutrino elektronowe' }
    ],
    correctOptionId: 'D',
    explanation: 'Rozpad beta minus: neutron -> proton + elektron + antyneutrino elektronowe. Liczba atomowa Z rosnie o 1, liczba masowa A bez zmian.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-261',
    text: 'Prawo rozpadu promieniotwórczego mówi, że liczba jąder rozpadających się w jednostce czasu jest proporcjonalna do',
    options: [
      { id: 'A', text: 'liczby jąder, które wcześniej uległy rozpadowi' },
      { id: 'B', text: 'masy atomowej danego izotopu' },
      { id: 'C', text: 'do gęstości danego izotopu' },
      { id: 'D', text: 'liczby jąder, które jeszcze nie uległy rozpadowi' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo rozpadu: dN/dt = -lambda*N. Liczba rozpadow jest proporcjonalna do liczby jader N, ktore jeszcze nie ulegly rozpadowi. Lambda to stala rozpadu.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-269',
    text: 'Jednostką dawki pochłoniętej jest',
    options: [
      { id: 'A', text: 'grej (Gy)' },
      { id: 'B', text: 'bekerel (Bq)' },
      { id: 'C', text: 'C/kg' },
      { id: 'D', text: 'siwert (Sv)' }
    ],
    correctOptionId: 'A',
    explanation: 'Dawka pochlonieta mierzona w grejach (Gy). 1 Gy = 1 J/kg. Dawka skuteczna (rownowazna) - w siwertach (Sv). Aktywnosc - w bekerelach (Bq).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-273',
    text: 'Dwukrotne zwiększenie wysokiego napięcia w lampie rentgenowskiej spowoduje dwukrotne',
    options: [
      { id: 'A', text: 'zwiększenie granicy krótkofalowej promieniowania i zmniejszenie natężenia promieniowania w całym zakresie widma' },
      { id: 'B', text: 'zmniejszenie granicy krótkofalowej promieniowania i zmniejszenie natężenia promieniowania w całym zakresie widma' },
      { id: 'C', text: 'zwiększenie granicy krótkofalowej promieniowania i zwiększenie natężenia promieniowania w całym zakresie widma' },
      { id: 'D', text: 'zmniejszenie granicy krótkofalowej promieniowania i zwiększenie natężenia promieniowania w całym zakresie widma' }
    ],
    correctOptionId: 'D',
    explanation: 'Lambda_min = hc/(eU). Dwukrotne zwiekszenie napiecia U: lambda_min maleje o polowe (granica krotkofalowa przesuwa sie). Natezenie RTG rosnie.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-274',
    text: 'W przypadku sił jądrowych odpowiedzialnych m.in. za wiązanie nukleonów w jądrze atomu NIE jest prawdziwe stwierdzenie, że są to siły',
    options: [
      { id: 'A', text: 'o charakterze nasyceniowym' },
      { id: 'B', text: 'przyciągania elektrostatycznego (siły kulombowskie)' },
      { id: 'C', text: 'przyciągania' },
      { id: 'D', text: 'działające tylko pomiędzy sąsiadującymi nukleonami' }
    ],
    correctOptionId: 'B',
    explanation: 'Sily jadrowe: krotki zasieg (ok. 10^-15 m), charakter nasyceniowy (kazdy nukleon oddzialuje tylko z sasiadami), znacznie silniejsze niz sily elektromagnetyczne.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-278',
    text: 'Środki kontrastujące w prześwietleniu rentgenowskim muszą spełniać warunki',
    options: [
      { id: 'A', text: 'nie wchodzą w reakcje metaboliczne, posiadają odpowiednio małą liczbę atomową, kumulują się w tkankach' },
      { id: 'B', text: 'nie wchodzą w reakcje metaboliczne, posiadają odpowiednio dużą liczbę atomową, są szybko wydalane z organizmu' },
      { id: 'C', text: 'posiadają odpowiednio dużą liczbę atomową, kumulują się w tkankach, wchodzą w reakcje metaboliczne' },
      { id: 'D', text: 'są szybko wydalane z organizmu, kumulują się w tkankach, posiadają odpowiednio małą liczbę atomową' }
    ],
    correctOptionId: 'B',
    explanation: 'Srodki kontrastowe: duza liczba atomowa (silne pochlanianie RTG), nie wchodza w reakcje metaboliczne, nie sa toksyczne. Np. bar, jod.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-281',
    text: 'Dawka skuteczna promieniowania jonizującego dla człowieka od tła wynosi',
    options: [
      { id: 'A', text: '25 mSv' },
      { id: 'B', text: '2,5 mSv' },
      { id: 'C', text: '0,25 mSv' },
      { id: 'D', text: '2,5 Sv' }
    ],
    correctOptionId: 'B',
    explanation: 'Dawka skuteczna od tla naturalnego: ok. 2-3 mSv/rok (radon, promieniowanie kosmiczne, izotopy w zywnosci, promieniowanie z gruntu).',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-285',
    text: 'Współdziałanie ciężkich cząstek naładowanych (np. cząstki alfa, protony) z materią nie polega na',
    options: [
      { id: 'A', text: 'zderzeniach z elektronami powłok atomów' },
      { id: 'B', text: 'zjawisku fotoelektrycznym' },
      { id: 'C', text: 'reakcjach jądrowych' },
      { id: 'D', text: 'zderzeniach z atomami lub jądrami atomów; reakcjach jądrowych' }
    ],
    correctOptionId: 'B',
    explanation: 'Zjawisko fotoelektryczne dotyczy wyłącznie fotonów (promieniowania elektromagnetycznego), a nie cząstek o masie spoczynkowej. Ciężkie cząstki naładowane tracą energię głównie poprzez oddziaływania kulombowskie (jonizację), a nie przez całkowite pochłonięcie charakterystyczne dla efektu fotoelektrycznego.',
    topic: 'S-1',
  },
  {
    id: 'biofiz-w5-287',
    text: 'Jednostką dawki ekspozycyjnej jest',
    options: [
      { id: 'A', text: 'J/kg' },
      { id: 'B', text: 'Grej (Gy)' },
      { id: 'C', text: 'Bekerel (Bq)' },
      { id: 'D', text: 'C/kg' }
    ],
    correctOptionId: 'D',
    explanation: 'Dawka ekspozycyjna (kerama): jednostka C/kg. Mierzy jonizacje powietrza przez promieniowanie X lub gamma. Dawka pochlonieta: Gy (J/kg).',
    topic: 'S-1',
  }
];

// S-2: 203 pytań
export const BIOFIZ_S2_QUESTIONS: Question[] = [
  {
    id: 'biofiz-s2-001',
    text: 'Efekt Tyndalla',
    options: [
      { id: 'A', text: 'podział i przemieszczanie linii widmowych' },
      { id: 'B', text: 'rozpraszanie światła przez absorbowanie materiału' },
      { id: 'C', text: 'rozpraszanie światła przez koloid (lekki stożek)' },
      { id: 'D', text: 'zmiana kierunku propagacji fali na krawędzi przeszkody' }
    ],
    correctOptionId: 'C',
    explanation: 'Efekt Tyndalla to rozpraszanie swiatla przez czastki koloidalne - widoczne jako stozek swiatla przechodzacy przez koloid. Rozmiar czastek 1 nm - 1 mikrometr.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-002',
    text: 'Konwencjonalna technika rentgenowska',
    options: [
      { id: 'A', text: 'nadaje się do obrazowania tych struktur, które mają takie samo pochłanianie promieniowania jak ich otoczenie' },
      { id: 'B', text: 'nadaje się do obrazowania tych struktur, które różnią się większym pochłanianiem promieniowania niż ich otoczenie' },
      { id: 'C', text: 'nadaje się do obrazowania tych struktur, które różnią się mniejszym pochłanianiem promieniowania niż ich otoczenie' }
    ],
    correctOptionId: 'B',
    explanation: 'Konwencjonalne RTG obrazuje struktury o roznym pochłanianiu - widać te, ktore pochłaniają więcej (kosci) lub mniej (płuca) niż otoczenie. Brak kontrastu = brak obrazu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-003',
    text: 'Wirowanie preparatywne to',
    options: [
      { id: 'A', text: 'wirowanie różnicowe wirowanie analityczne' },
      { id: 'B', text: 'sedymentacja prosta, wirowanie równowagowe izopiknotyczne' },
      { id: 'C', text: 'sedymentacja prosta, wirowanie analityczne' },
      { id: 'D', text: 'wirowanie równowagowe izokinetyczne, wirowanie analityczne' }
    ],
    correctOptionId: 'B',
    explanation: 'Wirowanie preparatywne obejmuje sedymentacje prosta i wirowanie rownowagowe izopiknotyczne (w gradiencie gestosci). Wirowanie analityczne to oddzielna kategoria.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-004',
    text: 'Widma ramanowskie obserwuje się',
    options: [
      { id: 'A', text: 'w świetle podczerwonym, dając informacje o poziomach oscylacyjno-rotacyjnych związanych ze strukturą cząsteczki' },
      { id: 'B', text: 'w szerokim zakresie fal ultrakrótkich, dając informacje o poziomach elektronowo-rotacyjnych związanych ze wzbudzeniem wszystkich elektronów cząsteczki' },
      { id: 'C', text: 'w świetle widzialnym, dając informacje o poziomie wzbudzenia elektronów walencyjnych cząsteczki' },
      { id: 'D', text: 'w świetle widzialnym, dając informacje o poziomach oscylacyjno-rotacyjnych związanych ze strukturą cząsteczki' }
    ],
    correctOptionId: 'D',
    explanation: 'Widma Ramana obserwuje sie w świetle widzialnym. Dają informacje o poziomach oscylacyjno-rotacyjnych (podobnie jak IR), ale mechanizm jest inny (nieelastyczne rozpraszanie).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-005',
    text: 'W metodach opartych na wirowaniu podstawą metody jest',
    options: [
      { id: 'A', text: 'różna rozpuszczalność' },
      { id: 'B', text: 'różna wielkość i kształt cząsteczek' },
      { id: 'C', text: 'bioselektywne oddziaływanie wzajemnie między białkiem a ligandem' },
      { id: 'D', text: 'różny ładunek' }
    ],
    correctOptionId: 'B',
    explanation: 'W wirowaniu podstawa jest rozna wielkosc i ksztalt czasteczek - wieksze/ciezsze czastki sedymentuja szybciej. Stala sedymentacji zalezy od masy, ksztaltu i gestosci.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-006',
    text: 'Rozproszenie Rayleigha',
    options: [
      { id: 'A', text: 'rozpraszanie fal elektromagnetycznych na ciałach stałych, cieczach lub gazach (przezroczyste)' },
      { id: 'B', text: 'nieelastyczne rozpraszanie fotonów przez substancje' },
      { id: 'C', text: 'rozpraszanie fal elektromagnetycznych o wysokiej częstotliwości na wolnych lub słabo związanych elektronach' },
      { id: 'D', text: 'oddziaływanie fal świetlnych i dźwiękowych' }
    ],
    correctOptionId: 'A',
    explanation: 'Rozpraszanie Rayleigha to elastyczne rozpraszanie fal EM na czasteczkach mniejszych od dlugosci fali. Intensywnosc proporcjonalna do 1/lambda^4 (dlatego niebo jest niebieskie).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-007',
    text: 'Elektroforeza to',
    options: [
      { id: 'A', text: 'opadanie na dno za pomocą grawitacji' },
      { id: 'B', text: 'oddzielenie składników za pomocą różnicy temperatur' },
      { id: 'C', text: 'fuzje cieczy ze szlamu' },
      { id: 'D', text: 'rozdzielenie mieszaniny na jednorodne frakcje' }
    ],
    correctOptionId: 'D',
    explanation: 'Elektroforeza rozdziela mieszanine na frakcje na podstawie ruchu czasteczek naladowanych w polu elektrycznym. Rozna ruchliwosc (zależna od ladunku i rozmiaru) = rozne frakcje.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-008',
    text: 'Różna wielkość i kształt cząsteczek jest podstawą metody',
    options: [
      { id: 'A', text: 'elektroforezy żelowej' },
      { id: 'B', text: 'elektroforezy swobodnej' },
      { id: 'C', text: 'elektroforezy jonowymiennej' },
      { id: 'D', text: 'chromatografii żelowej' }
    ],
    correctOptionId: 'D',
    explanation: 'Chromatografia zelowa (sitowa) rozdziela czastki na podstawie wielkosci. Małe czastki wnikaja w pory zelu i eleuuja pozniej, duze omijają pory i eleuują szybciej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-009',
    text: 'W chromatografii rozdzielczej podstawą metody jest',
    options: [
      { id: 'A', text: 'różna wielkość cząstek' },
      { id: 'B', text: 'różna rozpuszczalność' },
      { id: 'C', text: 'różny ładunek' },
      { id: 'D', text: 'bioselektywne oddziaływanie wzajemnie między białkiem a ligandem' }
    ],
    correctOptionId: 'B',
    explanation: 'Chromatografia rozdzielcza (podziałowa) opiera sie na roznej rozpuszczalnosci substancji w fazie stacjonarnej i ruchomej. Substancje bardziej rozpuszczalne w fazie ruchomej eleuują szybciej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-010',
    text: 'Detektory (w liczbie kilkuset) zostały umieszczone na łuku pierścienia, obracającego się razem z lampą dookoła pacjenta w',
    options: [
      { id: 'A', text: 'II generacji tomografów' },
      { id: 'B', text: 'IV generacji tomografów' },
      { id: 'C', text: 'III generacji tomografów' }
    ],
    correctOptionId: 'C',
    explanation: 'III generacja CT: lampa i detektory na luku (kilkuset detektorow) obracają sie razem wokol pacjenta. Wiazka wachlarzowa, czas ok. 1-2 s na obrót.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-011',
    text: 'Znajomość stałej sedymentacji umożliwia',
    options: [
      { id: 'A', text: 'obliczenie ciężaru cząsteczkowego' },
      { id: 'B', text: 'obliczenie przeciążenia Ag' },
      { id: 'C', text: 'wyznaczenie gęstości cząsteczek zawiesiny' }
    ],
    correctOptionId: 'A',
    explanation: 'Znajomosc stałej sedymentacji (s) pozwala obliczyc mase czasteczkowa (M) z rownania Svedberga: s = M(1-v*rho)/(N*f), gdzie f to wspolczynnik tarcia.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-012',
    text: 'Współczynnik dyfuzji D zależy',
    options: [
      { id: 'A', text: 'od stałej Boltzmanna' },
      { id: 'B', text: 'od prędkości przepływu' },
      { id: 'C', text: 'od prędkości kątowej' }
    ],
    correctOptionId: 'A',
    explanation: 'Wspolczynnik dyfuzji D = kT/(6*pi*eta*r) (rownanie Stokesa-Einsteina). Zalezy od stałej Boltzmanna k, temperatury T, lepkosci eta i promienia czastki r.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-013',
    text: 'Interferencja fal wiązki promieniowania rozproszonego zachodzi kiedy spełniony jest między innymi warunek',
    options: [
      { id: 'A', text: 'spójności promieniowania' },
      { id: 'B', text: 'długości fali musi być dwa razy większa od odległości między atomami' },
      { id: 'C', text: 'układ rozpraszający nie jest wymagany do uzyskania tego efektu' }
    ],
    correctOptionId: 'A',
    explanation: 'Interferencja fal rozproszonych wymaga spojnosci promieniowania - fale musza miec stala roznice faz. Warunek Bragga okresla katy konstruktywnej interferencji.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-014',
    text: 'W tomografii spiralnej',
    options: [
      { id: 'A', text: 'lampa rentgenowska i detektor obracają się wokół ciała pacjenta' },
      { id: 'B', text: 'lampa rentgenowska obraca się wokół pacjenta, detektor jest nieruchomy' },
      { id: 'C', text: 'lampa rentgenowska jest nieruchoma, detektor obraca się wokół pacjenta' }
    ],
    correctOptionId: 'A',
    explanation: 'Tomografia spiralna (helikalna): lampa i detektory obracaja sie, jednoczesnie stol z pacjentem przesuwa sie - tor skanowania ma ksztalt spirali.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-015',
    text: 'W elektroforezie stosuje się natężenie pola',
    options: [
      { id: 'A', text: '10 V/m lub 100 V/m' },
      { id: 'B', text: '10 mV/m lub 100 mV/m' },
      { id: 'C', text: '10 V/m2 lub 100 V/m2' }
    ],
    correctOptionId: 'A',
    explanation: 'W elektroforezie stosuje sie pole elektryczne ok. 1-20 V/cm (10-200 V/m). Zbyt silne pole powoduje nagrzewanie i denaturacje bialek.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-016',
    text: 'Układ termodynamiczny nazywamy izolowanym gdy',
    options: [
      { id: 'A', text: 'nie wymienia z otoczeniem substancji, natomiast może wymieniać energię' },
      { id: 'B', text: 'może wymieniać z otoczeniem zarówno energię jak i substancję' },
      { id: 'C', text: 'może wymieniać z otoczeniem tylko substancję' },
      { id: 'D', text: 'nie wymienia z otoczeniem ani energii, ani substancji' }
    ],
    correctOptionId: 'D',
    explanation: 'Uklad izolowany nie wymienia z otoczeniem ani energii, ani materii. Energia wewnetrzna i masa sa stałe. Entropia moze tylko rosnac (II zasada termodynamiki).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-017',
    text: 'Funkcje stanu',
    options: [
      { id: 'A', text: 'ich zmiana nie zależy od sposobu, jakim została dokonana przemiana' },
      { id: 'B', text: 'są niezależne od parametrów stanu' },
      { id: 'C', text: 'ich zmiana zależy od sposobu, jakim została dokonana przemiana' },
      { id: 'D', text: 'ich zmiana jest równa sumie wartości funkcji w stanie początkowym i końcowym' }
    ],
    correctOptionId: 'A',
    explanation: 'Funkcje stanu (U, H, S, G, F) zaleza tylko od stanu ukladu, nie od drogi przemiany. Ich zmiana miedzy dwoma stanami jest taka sama niezaleznie od sposobu przejscia.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-018',
    text: 'Entalpia H jest funkcją stanu w postaci (gdzie: U - energia wewnętrzna, p - ciśnienie, V - objętość)',
    options: [
      { id: 'A', text: 'H = U - pV' },
      { id: 'B', text: 'H = U + p/V' },
      { id: 'C', text: 'H = U - p/V' },
      { id: 'D', text: 'H = U + pV' }
    ],
    correctOptionId: 'D',
    explanation: 'Entalpia H = U + pV (energia wewnetrzna plus iloczyn cisnienia i objetosci). Reprezentuje calkowita energie cieplna ukladu przy stalym cisnieniu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-019',
    text: 'Statystyczną interpretację pojęcia entropii wyraża wzór (gdzie: k - stała Boltzmanna, W - liczba mikrostanów)',
    options: [
      { id: 'A', text: 'S = k ∙ lnW' },
      { id: 'B', text: 'S = k/lnW' },
      { id: 'C', text: 'S = 1/k ∙ lnW' },
      { id: 'D', text: 'S = k ∙ ln(1/W)' }
    ],
    correctOptionId: 'A',
    explanation: 'Wzor Boltzmanna: S = k*ln(W), gdzie k to stala Boltzmanna, W to liczba mikrostanow (prawdopodobienstwo termodynamiczne). Wiekszy nieurzadkowanie = wiecej mikrostanow = wieksza entropia.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-020',
    text: 'Potencjał chemiczny składnika i w mieszaninie gazów, względnie w roztworze doskonałym, wyraża się wzorem (gdzie: μo- potencjał chemiczny składnika i w stanie czystym (x=1), w temperaturze T i przy i i ciśnieniu p)',
    options: [
      { id: 'A', text: 'μ = μo + RT · ln( x ) i i i' },
      { id: 'B', text: 'μ = μo + 1/RT ln( x ) i i i' },
      { id: 'C', text: 'μ = μo + RT / ln( x ) i i i' },
      { id: 'D', text: 'μ = μo + RT · ln( 1/x ) i i i' }
    ],
    correctOptionId: 'A',
    explanation: 'Potencjal chemiczny: mu_i = mu_i^0 + RT*ln(x_i), gdzie x_i to ulamek molowy. Okresla "skłonnosc" substancji do reakcji chemicznych lub transportu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-021',
    text: 'Przepuszczalność błony dla danej substancji (jeżeli stężenie jest w mol/m3) jest wyrażona w',
    options: [
      { id: 'A', text: 'm/s2' },
      { id: 'B', text: 'm3/s' },
      { id: 'C', text: 'm2/s' },
      { id: 'D', text: 'm/s' }
    ],
    correctOptionId: 'D',
    explanation: 'Przepuszczalnosc blony P ma jednostke m/s (dlugosc/czas). Strumien J = P*(c1-c2), gdzie c w mol/m^3, wiec J w mol/(m^2*s), P = J/delta_c w m/s.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-022',
    text: 'Ciśnienie osmotyczne π',
    options: [
      { id: 'A', text: 'zależy od rodzaju ciała rozpuszczonego' },
      { id: 'B', text: 'wszystkie pozostałe odpowiedzi są prawdziwe' },
      { id: 'C', text: 'nie zależy od liczby cząsteczek rozpuszczonych w jednostce objętości' },
      { id: 'D', text: 'jest proporcjonalne do stężenia molowego roztworu i temperatury' }
    ],
    correctOptionId: 'D',
    explanation: 'Cisnienie osmotyczne pi = cRT (rownanie vant Hoffa). Proporcjonalne do stezenia molowego c i temperatury T. Nie zalezy od rodzaju substancji rozpuszczonej (wlasnosc koligatywna).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-023',
    text: 'W stanie stacjonarnym',
    options: [
      { id: 'A', text: 'funkcje termodynamiczne układu zachowują stałą wartość w czasie' },
      { id: 'B', text: 'w układzie nie zachodzą procesy tworzące entropię' },
      { id: 'C', text: 'szybkość tworzenia się entropii jest stała i przyjmuje wartość największą' },
      { id: 'D', text: 'zmienia się entropia układu, bez zmian entalpii swobodnej' }
    ],
    correctOptionId: 'A',
    explanation: 'Stan stacjonarny: funkcje termodynamiczne (T, p, stezenia) sa stale w czasie, mimo ze przez uklad przeplywaja strumienie energii i materii. Rozny od rownowagi termodynamicznej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-024',
    text: 'Błona komórkowa',
    options: [
      { id: 'A', text: 'ma proporcje składników budowy, które nie zależą od pełnionych funkcji przez daną komórkę' },
      { id: 'B', text: 'według mozaikowego modelu, tworzy ją potrójna warstwa lipidowa' },
      { id: 'C', text: 'jest zbudowana głównie z białek oraz związków lipidowych' },
      { id: 'D', text: 'posiada białka odpowiedzialne głównie za nieselektywny transport' }
    ],
    correctOptionId: 'C',
    explanation: 'Blona komorkowa zbudowana jest glownie z lipidow (fosfolipidy, cholesterol) i bialek. Model mozaikowy Singera-Nicolsona: podwojna warstwa lipidowa z zanurzonymi bialkami.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-025',
    text: 'Transport aktywny przez błony odbywa się',
    options: [
      { id: 'A', text: 'zgodnie z istniejącymi bodźcami, bez nakładu energii' },
      { id: 'B', text: 'wbrew istniejącym bodźcom, bez nakładu energii' },
      { id: 'C', text: 'zgodnie z istniejącymi bodźcami, z nakładem energii' },
      { id: 'D', text: 'wbrew istniejącym bodźcom, z nakładem energii' }
    ],
    correctOptionId: 'D',
    explanation: 'Transport aktywny odbywa sie wbrew gradientowi (elektrochemicznemu, stezeniowemu) z nakladem energii (ATP). Przyklady: pompa Na/K-ATPaza, pompy jonowe.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-026',
    text: 'Entalpia swobodna substancji w stanie czystym zależy od:',
    options: [
      { id: 'A', text: 'temperatury' },
      { id: 'B', text: 'ciśnienia' },
      { id: 'C', text: 'objętości' },
      { id: 'D', text: 'A i B prawidłowe' }
    ],
    correctOptionId: 'D',
    explanation: 'Entalpia swobodna substancji czystej zalezy od temperatury i cisnienia: G = G(T,p). Dla mieszanin dodatkowo zalezy od skladu (stezen).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-027',
    text: 'Chaotyczne ruchy cząsteczek powodujące przypadkowe odchylenia dowolnej wielkości fizycznej od jej wartości średniej to',
    options: [
      { id: 'A', text: 'fluktuacje' },
      { id: 'B', text: 'ruchy Browna' },
      { id: 'C', text: 'procesy samorzutne' },
      { id: 'D', text: 'entropia' }
    ],
    correctOptionId: 'A',
    explanation: 'Fluktuacje to przypadkowe odchylenia wielkosci fizycznych od wartosci sredniej wywolane chaotycznymi ruchami czasteczek. Amplituda fluktuacji maleje ze wzrostem liczby czastek.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-028',
    text: 'U człowieka stan, w którym ciepło oddawane do otoczenia nie jest w stanie zbilansować ciepła wytwarzanego w organizmie to',
    options: [
      { id: 'A', text: 'gorączka' },
      { id: 'B', text: 'hipotermia' },
      { id: 'C', text: 'sprawna termoregulacja' },
      { id: 'D', text: 'hipertermia' }
    ],
    correctOptionId: 'D',
    explanation: 'Hipertermia: produkcja ciepla przewyzsza oddawanie, temperatura ciala rosnie niekontrolowanie. Rozna od goraczki (kontrolowana przez osrodek termoregulacji).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-029',
    text: 'Na wykresie została zilustrowana jedna z przemian gazu doskonałego, która?',
    imageUrl: '/images/biofizyka/biofiz-s2-029.png',
    options: [
      { id: 'A', text: 'izochoryczna' },
      { id: 'B', text: 'izotermiczna' },
      { id: 'C', text: 'izobaryczna' },
      { id: 'D', text: 'adiabatyczna' }
    ],
    correctOptionId: 'C',
    explanation: 'Przemiana izobaryczna (p=const) na wykresie pV to linia pozioma. Izotermiczna to hiperbola (pV=const), izochoryczna to linia pionowa, adiabatyczna to stroma krzywa.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-030',
    text: 'Przewodnictwo elektryczne G całej błony komórkowej jest',
    options: [
      { id: 'A', text: 'odwrotnie proporcjonalnie od oporu pojedynczego kanału' },
      { id: 'B', text: 'odwrotnie proporcjonalnie od liczby kanałów' },
      { id: 'C', text: 'wprost proporcjonalnie od liczby kanałów' },
      { id: 'D', text: 'A i C prawidłowe' }
    ],
    correctOptionId: 'D',
    explanation: 'Przewodnictwo blony G = n*g, gdzie n to liczba kanalow, g to przewodnictwo pojedynczego kanalu. G jest wprost proporcjonalne do liczby kanalow, a odwrotnie proporcjonalne do oporu pojedynczego kanału.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-031',
    text: 'Jeśli nad układem została wykonana praca i układ oddał ciepło to',
    options: [
      { id: 'A', text: 'W>0, Q<0, ΔU<0' },
      { id: 'B', text: 'W<0, Q<0, ΔU<0' },
      { id: 'C', text: 'W<0, Q>0, a o znaku ΔU nie można nic powiedzieć' },
      { id: 'D', text: 'W>0, Q<0, a o znaku ΔU nie można nic powiedzieć' }
    ],
    correctOptionId: 'D',
    explanation: 'Praca wykonana NAD ukladem: W>0. Uklad ODDAL cieplo: Q<0. Zmiana energii wewnetrznej: dU = Q + W, wiec znak dU zalezy od wartosci Q i W.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-032',
    text: 'Zaznacz odpowiedź, w której wszystkie wymienione wielkości są funkcjami stanu',
    options: [
      { id: 'A', text: 'Ciśnienie, Temperatura, Entropia' },
      { id: 'B', text: 'Entalpia, Entropia, Energia wewnętrzna' },
      { id: 'C', text: 'Energia swobodna, Entalpia swobodna, Entropia' },
      { id: 'D', text: 'Energia swobodna, Ciśnienie, Entropia' }
    ],
    correctOptionId: 'B',
    explanation: 'Funkcje stanu: H (entalpia), S (entropia), U (energia wewnetrzna), G (entalpia swobodna), F (energia swobodna). Cisnienie i temperatura to parametry stanu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-033',
    text: 'Jak nazywa się zjawisko unoszenia ciepła za pośrednictwem poruszającej się substancji?',
    options: [
      { id: 'A', text: 'parowanie' },
      { id: 'B', text: 'konwekcja' },
      { id: 'C', text: 'promieniowanie' },
      { id: 'D', text: 'przewodnictwo cieplne' }
    ],
    correctOptionId: 'B',
    explanation: 'Konwekcja to unoszenie ciepla przez poruszajaca sie materie (gaz, ciecz). Przewodzenie - przez zderzenia czasteczek, promieniowanie - przez fale EM.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-034',
    text: 'W krzywej przebiegu potencjału czynnościowego można wyróżnić kilka faz. Faza, w czasie której potencjał rośnie do wartości około 30-35 mV to:',
    options: [
      { id: 'A', text: 'faza repolaryzacji' },
      { id: 'B', text: 'potencjał następczy hiperpolaryzacyjny' },
      { id: 'C', text: 'potencjał następczy depolaryzacyjny' },
      { id: 'D', text: 'faza depolaryzacji' }
    ],
    correctOptionId: 'D',
    explanation: 'Faza depolaryzacji: potencjal blonowy szybko rosnie od ok. -70 mV do ok. +30 mV wskutek otwarcia kanalow Na+ i naplywu jonow sodu do komorki.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-035',
    text: 'W układzie otwartym, w stanie równowagi szybkość tworzenia się entropii jest',
    options: [
      { id: 'A', text: 'maksymalna' },
      { id: 'B', text: 'wartością ujemną' },
      { id: 'C', text: 'ma ustaloną, charakterystyczną dla tego stanu wartość, różną od zera' },
      { id: 'D', text: 'równa zero 𝑑𝑛 𝑑𝑐' }
    ],
    correctOptionId: 'D',
    explanation: 'W stanie rownowagi termodynamicznej szybkosc tworzenia entropii wynosi zero (dS/dt = 0). W stanie stacjonarnym jest stała, ale rozna od zera.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-036',
    text: 'W naczyniu zamkniętym mamy parę nasyconą, ale na dnie nie ma już cieczy. Wzrost temperatury tej pary',
    options: [
      { id: 'A', text: 'spowoduje wzrost ciśnienia, ale para nie będzie już parą nasyconą' },
      { id: 'B', text: 'nie spowoduje wzrostu jej ciśnienia' },
      { id: 'C', text: 'spowoduje wzrost jej ciśnienia i w dalszym ciągu będzie to para nasycona' }
    ],
    correctOptionId: 'A',
    explanation: 'Para nasycona jest w rownowadze z ciecza. Bez cieczy po podgrzaniu cisnienie wzrosnie, ale para nie bedzie juz nasycona - stanie sie para przegrzana.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-037',
    text: 'Wielkość fizyczna, która wyraża liczbowo pracę wykonaną podczas zmiany liczby moli składnika roztworu o jeden, przy zachowaniu stałości temperatury, ciśnienia oraz ilości innych składników wchodzących w skład układu to',
    options: [
      { id: 'A', text: 'współczynnik aktywności' },
      { id: 'B', text: 'entalpia swobodna' },
      { id: 'C', text: 'entalpia tworzenia' },
      { id: 'D', text: 'potencjał chemiczny' }
    ],
    correctOptionId: 'D',
    explanation: 'Potencjal chemiczny mu = (dG/dn)_T,p - zmiana entalpii swobodnej przy zmianie liczby moli skladnika. Ma jednostke J/mol.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-038',
    text: 'W układzie izolowanym, w którym zachodzi proces nieodwracalny entropia',
    options: [
      { id: 'A', text: 'osiąga wartość maksymalną w stanie równowagi' },
      { id: 'B', text: 'jest stała' },
      { id: 'C', text: 'rośnie' },
      { id: 'D', text: 'maleje' }
    ],
    correctOptionId: 'C',
    explanation: 'W ukladzie izolowanym entropia rosnie podczas procesow nieodwracalnych (II zasada). Osiaga maksimum w stanie rownowagi termodynamicznej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-039',
    text: 'Zgodnie z drugą zasadą termodynamiki',
    options: [
      { id: 'A', text: 'lodówki mogą działać bez wkładu energii' },
      { id: 'B', text: 'sprawność silników cieplnych jest większa niż silników elektrycznych' },
      { id: 'C', text: 'możliwe jest zbliżenie się do absolutnej temperatury zerowej z ograniczoną dokładnością' },
      { id: 'D', text: 'ciepło jest transportowana spontanicznie tylko z obszaru o wyższej do obszaru o niższej temperaturze' }
    ],
    correctOptionId: 'D',
    explanation: 'II zasada: cieplo samoistnie przeplywla tylko od ciala cieplejszego do zimniejszego. Lodówka wymaga pracy, sprawnosc silnika cieplnego < 100%.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-040',
    text: 'Która z przedstawionych wielkości fizycznych nie jest funkcją stanu?',
    options: [
      { id: 'A', text: 'entalpia swobodna' },
      { id: 'B', text: 'potencjał chemiczny' },
      { id: 'C', text: 'energia wewnętrzna' },
      { id: 'D', text: 'praca' }
    ],
    correctOptionId: 'D',
    explanation: 'Praca i cieplo NIE sa funkcjami stanu - zaleza od drogi przemiany. Energia wewnetrzna, entalpia, entropia, entalpia swobodna, potencjal chemiczny - sa funkcjami stanu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-041',
    text: 'Konwekcja to',
    options: [
      { id: 'A', text: 'wymiana ciepła przez metabolizm organizmu' },
      { id: 'B', text: 'wymiana ciepła przez przewodzenie' },
      { id: 'C', text: 'wymiana ciepła przez odparowanie' },
      { id: 'D', text: 'wymiana ciepła przez opary gazu grzewczego' }
    ],
    correctOptionId: 'D',
    explanation: 'Konwekcja to wymiana ciepla przez ruch masy plynów (gazu lub cieczy). Moze byc naturalna (wywolana roznicą gestosc) lub wymuszona (wentylator, pompa).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-042',
    text: 'Funkcjami stanu termodynamicznego są',
    options: [
      { id: 'A', text: 'energia wewnętrzna, entalpia, entalpia swobodna, potencjał chemiczny, energia swobodna' },
      { id: 'B', text: 'energia swobodna, energia wewnętrzna, ciepło, entalpia swobodna, entropia' },
      { id: 'C', text: 'energia swobodna, entalpia, entalpia swobodna, potencjał chemiczny, praca' },
      { id: 'D', text: 'energia wewnętrzna, entalpia, entalpia swobodna, entropia, praca, ciepło' }
    ],
    correctOptionId: 'A',
    explanation: 'Funkcje stanu: U (energia wew.), H (entalpia), G (entalpia swobodna), F (energia swobodna), S (entropia), mu (potencjal chemiczny). Praca i cieplo - nie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-043',
    text: 'Entropia',
    options: [
      { id: 'A', text: 'nie zmienia się podczas procesów nieodwracalnych' },
      { id: 'B', text: 'zmniejsza się podczas nieodwracalnych procesów' },
      { id: 'C', text: 'nie jest funkcją stanu' },
      { id: 'D', text: 'jest wprost proporcjonalna do prawdopodobieństwa termodynamicznego' }
    ],
    correctOptionId: 'D',
    explanation: 'Entropia S = k*ln(W) - jest wprost proporcjonalna do logarytmu prawdopodobienstwa termodynamicznego W. Rosnie w procesach nieodwracalnych. Jest funkcja stanu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-044',
    text: 'Któremu z poniższych procesów towarzyszy zmniejszenie entropii układu?',
    options: [
      { id: 'A', text: 'odparowanie' },
      { id: 'B', text: 'zamrożenie' },
      { id: 'C', text: 'rozpuszczenie' },
      { id: 'D', text: 'rozprężanie gazu' }
    ],
    correctOptionId: 'B',
    explanation: 'Zamrozenie zmniejsza entropie - czasteczki przechodza z nieurzadkowanego stanu cieklego do uporzadkowanego stanu stalego. Parowanie, rozpuszczanie, rozprezanie - zwiekszaja S.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-045',
    text: 'Współczynnik dyfuzji nie jest',
    options: [
      { id: 'A', text: 'malejący wraz ze wzrostem temperatury' },
      { id: 'B', text: 'współczynnikiem proporcjonalności w prawie Ficka' },
      { id: 'C', text: 'zależny od kształtu cząsteczek substancji transportowanej' },
      { id: 'D', text: 'zależny od wielkości cząsteczek substancji transportowanej' }
    ],
    correctOptionId: 'A',
    explanation: 'Wspolczynnik dyfuzji D ROSNIE ze wzrostem temperatury (wieksze ruchy termiczne). Zalezy od wielkosci i ksztaltu czasteczek, jest wspolczynnikiem w prawie Ficka.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-046',
    text: 'Klasyczna termodynamika nie jest w stanie opisać',
    options: [
      { id: 'A', text: 'procesów odwracalnych' },
      { id: 'B', text: 'warunków równowagi układu' },
      { id: 'C', text: 'przebiegu procesów w czasie' },
      { id: 'D', text: 'zmian energii w układzie' }
    ],
    correctOptionId: 'C',
    explanation: 'Termodynamika klasyczna opisuje stany rownowagi i ich zmiany, ale nie przebieg procesow w czasie (kinetyka). Do opisu procesow potrzebna jest termodynamika nierownowagowa.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-047',
    text: 'Strumień dyfuzji przez błonę zależy od',
    options: [
      { id: 'A', text: 'przepuszczalności błony i różnicy stężeń molekuł po obydwu stronach błony' },
      { id: 'B', text: 'od powierzchni błony i jej przepuszczalności' },
      { id: 'C', text: 'tylko od przepuszczalności błony' },
      { id: 'D', text: 'tylko od różnicy stężeń molekuł po obydwu stronach błony' }
    ],
    correctOptionId: 'A',
    explanation: 'Strumien dyfuzji J = P*S*delta_c, gdzie P to przepuszczalnosc, S to powierzchnia, delta_c to roznica stezen. Zalezy od przepuszczalnosci i roznicy stezen.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-048',
    text: 'Zgodnie z drugą zasadą termodynamiki podczas dowolnego procesu całkowita entropia wszechświata',
    options: [
      { id: 'A', text: 'wzrasta lub pozostaje stała' },
      { id: 'B', text: 'zmniejsza się' },
      { id: 'C', text: 'wzrasta' },
      { id: 'D', text: 'pozostaje stałe' }
    ],
    correctOptionId: 'A',
    explanation: 'II zasada: calkowita entropia wszechswiata (uklad + otoczenie) wzrasta lub pozostaje stala. W procesach odwracalnych dS_total = 0, w nieodwracalnych dS_total > 0.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-049',
    text: 'Układ termodynamiczny można uznać za układ otwarty',
    options: [
      { id: 'A', text: 'jeśli wymienia on tylko energię ze swoim otoczeniem' },
      { id: 'B', text: 'jeśli jego masa jest stała' },
      { id: 'C', text: 'jeśli wymienia on materię i energię ze swoim otoczeniem' },
      { id: 'D', text: 'jeśli może on wymieniać dowolną energię ze swoim otoczeniem, z wyjątkiem materiału i ciepła' }
    ],
    correctOptionId: 'C',
    explanation: 'Uklad otwarty wymienia z otoczeniem zarowno energie jak i materie. Uklad zamkniety wymienia tylko energie. Uklad izolowany nie wymienia niczego.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-050',
    text: 'Zgodnie z uogólnioną drugą zasadą termodynamiki na przyrost entropii dS układu składa się',
    options: [
      { id: 'A', text: 'przyrost dSE = dQe/T wynikający z dodania ciepła w ilości dQe z otoczenia do układu oraz przyrost dSi = dQi/T będący wynikiem procesów odwracalnych' },
      { id: 'B', text: 'przyrost dSE = dQe/T wynikający z dodania ciepła w ilości dQe z układu do otoczenia oraz przyrost dSi = dQi/T będący wynikiem procesów nieodwracalnych' },
      { id: 'C', text: 'przyrost dSE = dQe/T będący wynikiem procesów nieodwracalnych dQe oraz przyrost dSi = dQi/T wynikający z dodanie ciepła procesów nieodwracalnych' },
      { id: 'D', text: 'przyrost dSE = dQe/T wynikający z dodania ciepła w ilości dQe z otoczenia do układu oraz przyrost dSi = dQi/T będący wynikiem procesów nieodwracalnych' }
    ],
    correctOptionId: 'D',
    explanation: 'Przyrost entropii: dS = dS_e + dS_i, gdzie dS_e = dQ_e/T (wymiana z otoczeniem), dS_i ≥ 0 (produkcja wewnętrzna przez NIEODWRACALNE procesy). Procesy odwracalne: dS_i = 0. Rzeczywiste procesy zawsze mają dS_i > 0.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-051',
    text: 'Jakim typem układu termodynamicznego jest żywy organizm?',
    options: [
      { id: 'A', text: 'zamkniętym' },
      { id: 'B', text: 'otwartym' },
      { id: 'C', text: 'izolowanym' },
      { id: 'D', text: 'adiabatycznym' }
    ],
    correctOptionId: 'B',
    explanation: 'Zywy organizm to uklad otwarty - wymienia z otoczeniem zarowno energie (cieplo, praca) jak i materie (pokarm, tlen, CO2, metabolity). Utrzymuje stan stacjonarny.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-052',
    text: 'Które z poniższych stwierdzeń dotyczy procesów odwracalnych?',
    options: [
      { id: 'A', text: 'praca wykonana przez układ jest największa' },
      { id: 'B', text: 'wydajność procesu wynosi zawsze 100%' },
      { id: 'C', text: 'aby przywrócić pierwotny stan, potrzeba więcej energii niż ta uwalniana podczas procesu' },
      { id: 'D', text: 'praca wykonana nad układem jest największa' }
    ],
    correctOptionId: 'A',
    explanation: 'W procesach odwracalnych praca wykonana PRZEZ uklad jest maksymalna (lub praca wykonana NAD ukladem jest minimalna). Proces przebiega przez stany rownowagowe.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-053',
    text: 'Współczynnik dyfuzji:',
    options: [
      { id: 'A', text: 'zależy od temperatury, natomiast nie zależy od rodzaju substancji rozpuszczonej' },
      { id: 'B', text: 'zależy od rodzaju substancji rozpuszczonej, rozpuszczalnika, temperatury' },
      { id: 'C', text: 'nie zależy od temperatury' },
      { id: 'D', text: 'zależy tylko od temperatury' }
    ],
    correctOptionId: 'B',
    explanation: 'Wspolczynnik dyfuzji D zalezy od: temperatury, rodzaju substancji rozpuszczonej, rozpuszczalnika, lepkosci osrodka. D = kT/(6*pi*eta*r) - rownanie Stokesa-Einsteina.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-054',
    text: 'Przy obniżeniu temperatury ciała o masie 75kg o temperaturę 2K ciepło tracone do otoczenia wynosi',
    options: [
      { id: 'A', text: '150 J' },
      { id: 'B', text: '525 kcal' },
      { id: 'C', text: '750 J' },
      { id: 'D', text: '525 KJ' }
    ],
    correctOptionId: 'D',
    explanation: 'Q = m*c*delta_T. Dla ciala ludzkiego c ≈ 3.5 kJ/(kg*K). Q = 75 kg * 3.5 kJ/(kg*K) * 2 K = 525 kJ. Uwaga: cieplo wlasciwe ciala rozni sie od wody.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-055',
    text: 'Czas trwania potencjału czynnościowego wynosi od około 0,5 do 2 ms',
    options: [
      { id: 'A', text: 'prawda' },
      { id: 'B', text: 'fałsz' }
    ],
    correctOptionId: 'A',
    explanation: 'Potencjal czynnosciowy trwa ok. 1-2 ms w neuronach, nieco dluzej w komorce miesniowej serca (200-400 ms). Faza depolaryzacji to ok. 0.5 ms.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-056',
    text: 'Zgodnie z pierwszą zasadą termodynamiki (ΔU=Q+W) zmiana energii wewnętrznej układu jest równa sumie pracy i',
    options: [
      { id: 'A', text: 'ciepła traconego przez układ' },
      { id: 'B', text: 'ciepła dodanego do układu' },
      { id: 'C', text: 'ciepła wytworzonego przez układ' },
      { id: 'D', text: 'strumieniowi cieplnemu' }
    ],
    correctOptionId: 'B',
    explanation: 'I zasada: dU = Q + W. Q to cieplo DODANE do ukladu (konwencja Gibbs-Helmholtza). Jesli cieplo jest oddawane, Q < 0.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-057',
    text: 'Zgodnie z 1 zasadą termodynamiki zmiana energii wewnętrznej układu jest równa',
    options: [
      { id: 'A', text: 'sumie energii przekazanej do układu i pracy wykonanej na układzie' },
      { id: 'B', text: 'ilorazowi energii przekazanej do układu i pracy wykonanej na układzie' },
      { id: 'C', text: 'różnicy energii przekazanej do układu i pracy wykonanej na układzie' },
      { id: 'D', text: 'iloczynowi energii przekazanej do układu i pracy wykonanej na układzie' }
    ],
    correctOptionId: 'A',
    explanation: 'I zasada termodynamiki: dU = Q + W. Zmiana energii wewnetrznej = cieplo dostarczone + praca wykonana NA ukladzie. Obie wielkosci dodajemy.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-058',
    text: 'Za selektywny transport przez błony komórkowe odpowiadają związane z błoną białka integralne i powierzchniowe',
    options: [
      { id: 'A', text: 'prawda' },
      { id: 'B', text: 'fałsz' }
    ],
    correctOptionId: 'A',
    explanation: 'Bialka integralne (transmembranowe) odpowiadaja za selektywny transport: kanaly jonowe, transportery, pompy. Bialka peryferyjne pelnia inne funkcje.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-059',
    text: 'Próg pobudliwości to',
    options: [
      { id: 'A', text: 'wartość potencjału,powyżej którego może zostać wyzwolony potencjał czynnościowy' },
      { id: 'B', text: 'wartość potencjału,poniżej którego może zostać wyzwolony potencjał czynnościowy' }
    ],
    correctOptionId: 'A',
    explanation: 'Prog pobudliwosci to wartosc potencjalu (ok. -55 mV), powyzej ktorej zostaje wyzwolony potencjal czynnosciowy. Ponizej progu - bodziec podprogowy.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-060',
    text: 'Układ termodynamiczny który nie wymienia z otoczeniem substancji, ale może wymieniać energię, to układ',
    options: [
      { id: 'A', text: 'zamknięty' },
      { id: 'B', text: 'otwarty' },
      { id: 'C', text: 'izolowany' }
    ],
    correctOptionId: 'A',
    explanation: 'Uklad zamkniety nie wymienia materii z otoczeniem, ale moze wymieniac energie (cieplo, prace). Przyklad: gaz w cylindrze z ruchomym tlokiem.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-062',
    text: 'Proces przekazywania ciepła do otoczenia może odbywać się w drodze',
    options: [
      { id: 'A', text: 'konwekcji, promieniowania i parowania' },
      { id: 'B', text: 'konwekcji, promieniowania i radiacji' },
      { id: 'C', text: 'kondukcji, konwekcji i radiacji' },
      { id: 'D', text: 'kondukcji, promieniowania i radiacji' }
    ],
    correctOptionId: 'A',
    explanation: 'Cieplo przekazywane jest przez: konwekcje (unoszenie przez plyny), promieniowanie (fale EM), parowanie (zmiana stanu). Kondukcja = przewodzenie. Radiacja = promieniowanie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-063',
    text: 'Entalpia swobodna danej substancji zależy od ciśnienia, temperatury i jej ilości',
    options: [
      { id: 'A', text: 'prawda' },
      { id: 'B', text: 'fałsz' }
    ],
    correctOptionId: 'A',
    explanation: 'Entalpia swobodna G zalezy od temperatury T, cisnienia p i ilosci substancji n: G = G(T, p, n). Dla mieszanin dodatkowo od skladu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-064',
    text: 'Energia wewnętrzna organizmu nie ulega zmianie i ciało pozostaje w stanie stacjonarnym gdy',
    options: [
      { id: 'A', text: 'moc cieplna jest mniejsza od strumienia cieplnego' },
      { id: 'B', text: 'moc ciepła jest równa strumieniowi cieplnemu' },
      { id: 'C', text: 'moc cieplna jest większa od strumienia cieplnego' },
      { id: 'D', text: 'moc cieplna jest dwa razy większa od strumienia cieplnego' }
    ],
    correctOptionId: 'B',
    explanation: 'Stan stacjonarny: moc cieplna (produkcja ciepla) = strumien cieplny (oddawanie ciepla). Energia wewnetrzna i temperatura sa stale.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-065',
    text: 'Potencjał wewnątrz komórki jest ujemny w stosunku do potencjału elektrycznego jej otoczenia',
    options: [
      { id: 'A', text: 'prawda' },
      { id: 'B', text: 'fałsz' }
    ],
    correctOptionId: 'A',
    explanation: 'Potencjal spoczynkowy: wnetrze komorki jest ujemne (ok. -70 mV) wzgledem zewnetrza. Wynika z asymetrycznego rozkladu jonow K+, Na+, Cl- i pompy Na/K.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-066',
    text: 'W trakcie pomiarów i ich opracowania istotne jest, aby zwracać uwagę na możliwe błędy. Jednym z błędów jest błąd systematyczny. Błąd ten może być spowodowany przez',
    options: [
      { id: 'A', text: 'nieprawidłowe działanie przyrządu pomiarowego' },
      { id: 'B', text: 'niepoprawny zapis danych pomiarowych' },
      { id: 'C', text: 'zakłócenia zewnętrzne pojawiające się w trakcie pomiaru' },
      { id: 'D', text: 'dobranie zbyt małej ilości pomiarów' }
    ],
    correctOptionId: 'A',
    explanation: 'Dobranie zbyt malej liczby pomiarow to blad metodyczny/systematyczny zwiazany z planowaniem eksperymentu, nie blad pomiaru. Pozostale to przyczyny bledow przypadkowych/systematycznych.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-067',
    text: 'Na zachowanie się krwi w naczyniach w trakcie przepływu ma istotny wpływ współczynnik lepkości krwi. Współczynnik lepkości krwi może zwiększyć się w przypadku:',
    options: [
      { id: 'A', text: 'zmniejszenia hematokrytu lub zmniejszenia temperatury krwi' },
      { id: 'B', text: 'wzrostu hematokrytu lub zmniejszenia temperatury krwi' },
      { id: 'C', text: 'zwiększenia hematokrytu lub zwiększenia temperatury krwi' },
      { id: 'D', text: 'zmniejszenia hematokrytu lub wzrostu temperatury krwi' }
    ],
    correctOptionId: 'B',
    explanation: 'Lepkosc krwi rosnie przy: wzroscie hematokrytu (wiecej komorek) i spadku temperatury (wieksza lepkosc osocza). Te same czynniki co dla kazdej cieczy plus agregacja erytrocytow.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-068',
    text: 'Wielkością związaną ze strukturą widmową dźwięku jest barwa dźwięku. W przypadku dźwięków złożonych barwa dźwięku zależy od',
    options: [
      { id: 'A', text: 'częstotliwości tonu podstawowego i tonów harmonicznych' },
      { id: 'B', text: 'częstotliwości tonu podstawowego i jego natężenia' },
      { id: 'C', text: 'natężeń tonu podstawowego i tonów harmonicznych' },
      { id: 'D', text: 'liczby tonów harmonicznych i ich natężeń' }
    ],
    correctOptionId: 'D',
    explanation: '(Pilawski: “Dźwięki harmoniczne złożone, poza drganiem podstawowym o częstotliwości v, decydującym o ich wysokości, zawierają tony harmoniczne o częstotliwości 2v, 3v… Barwa dźwięku zależy od liczby tonów harmonicznych oraz ich amplitud, czyli od struktury widmowej”) Ton podstawowy to ton określający wysokość dźwięku nie jego barwę.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-069',
    text: 'Światło po odbiciu od powierzchni dielektryka pod kątem zwanym kątem Brewstera jest spolaryzowane liniowo. Warunek, jaki musi spełniać kąt padania (Φ) określa wzór (n - współczynnik załamania światła na powierzchni dielektryka)',
    options: [
      { id: 'A', text: 'n = ctg(Φ)' },
      { id: 'B', text: 'n = tg(Φ)' },
      { id: 'C', text: 'n = cos(Φ)' },
      { id: 'D', text: 'n = sin(Φ)' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo Brewstera: n = tg(phi_B), gdzie phi_B to kat Brewstera. Pod tym katem swiatlo odbite jest calkowicie spolaryzowane (kierunek prostopadly do plaszczyzny padania).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-070',
    text: 'Wzór Einsteina dotyczy lepkości względnej roztworu (η ) ma postać η = η (1+2,5 Φ). Symbol Φ w 0 oznacza',
    options: [
      { id: 'A', text: 'strumień objętościowy cząsteczek rozpuszczonych' },
      { id: 'B', text: 'strumień objętościowy roztworu' },
      { id: 'C', text: 'stosunek objętości cząsteczek rozpuszczonych do objętości roztworu' },
      { id: 'D', text: 'stosunek objętości cząsteczek rozpuszczonych do objętości rozpuszczalnika' }
    ],
    correctOptionId: 'C',
    explanation: 'We wzorze Einsteina phi to ulamek objetosciowy - stosunek objetosci czastek rozpuszczonych do calkowitej objetosci roztworu. Dla sfer: eta_wzgl = 1 + 2.5*phi.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-071',
    text: 'Pisanie niepoprawnych jednostek, np. mPa zamiast Pa. Powoduje to, że wielkość zapisana znacznie odbiega (co do wartości) od pozostałych danych szeregu pomiarowego. Tego typu błąd nazwiemy błędem',
    options: [
      { id: 'A', text: 'bezwzględnym' },
      { id: 'B', text: 'grubym' },
      { id: 'C', text: 'systematycznym' },
      { id: 'D', text: 'przypadkowym' }
    ],
    correctOptionId: 'B',
    explanation: 'Blad gruby (pomylka) to oczywisty blad jak zly zapis jednostek, pomylka w obliczeniach, odczyt zlej skali. Wyniki z bledami grubymi nalezy odrzucic.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-072',
    text: 'Dielektryk jest substancją zawierającą cząsteczki cechujące się trwałym rozsunięciem ładunków na cząsteczce, któremu można przyporządkować wektor momentu dipolowego. Makroskopowo wielkością definiowaną dla dielektryka, którą można mierzyć, jest wektor polaryzacji próbki definiowany jako',
    options: [
      { id: 'A', text: 'iloczyn momentów dipolowych do objętości próbki' },
      { id: 'B', text: 'suma momentów dipolowych do powierzchni bocznej próbki' },
      { id: 'C', text: 'iloczyn momentów dipolowych do powierzchni bocznej próbki' },
      { id: 'D', text: 'suma momentów dipolowych do objętości próbki' }
    ],
    correctOptionId: 'D',
    explanation: 'Polaryzacja dielektryka P = suma momentow dipolowych / objetosc. Jednostka: C/m^2. Opisuje gestosc momentu dipolowego w materiale.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-073',
    text: 'Fala ultradźwiękowa, natrafiając na granicę dwóch ośrodków o różnych impedancjach akustycznych, ulega częściowemu odbiciu. Współczynnik odbicia fali ultradźwiękowej na granicy powietrze-woda jest',
    options: [
      { id: 'A', text: 'mały i wynosi około 1%' },
      { id: 'B', text: 'zależy od długości fali i mieści się w zakresie od 60 do 70%' },
      { id: 'C', text: 'duży i wynosi około 99%' },
      { id: 'D', text: 'zależy od częstotliwości fali i mieści się w zakresie od 60 do 70%' }
    ],
    correctOptionId: 'C',
    explanation: 'Na granicy tkanek miekkich (podobna impedancja) odbija sie ok. 1% energii. Na granicy tkanka-kosć lub tkanka-powietrze odbicie jest duze (ok. 99%) - duza roznica impedancji.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-074',
    text: 'W widmie emisyjnym lampy rentgenowskiej wyróżnić można widmo ciągłe i charakterystyczne. Widmo ciągłe powstaje na skutek hamowania elektronów na',
    options: [
      { id: 'A', text: 'katodzie, a najkrótsza długość fali w tym widmie jest odwrotnie proporcjonalna do napięcia przyspieszającego elektrony' },
      { id: 'B', text: 'katodzie, a najkrótsza długość fali w tym widmie jest proporcjonalna do napięcia przyspieszającego elektrony' },
      { id: 'C', text: 'anodzie, a najkrótsza długość fali w tym widmie jest odwrotnie proporcjonalna do napięcia przyspieszającego elektrony' },
      { id: 'D', text: 'anodzie, a najkrótsza długość fali w tym widmie jest proporcjonalna do napięcia przyspieszającego elektrony' }
    ],
    correctOptionId: 'C',
    explanation: 'Widmo ciagle RTG powstaje na anodzie (hamowanie elektronow). Lambda_min = hc/(eU) - najkrotsza dlugosc fali jest odwrotnie proporcjonalna do napiecia przyspieszajacego.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-075',
    text: 'Na układ dwóch polaryzatorów (polaryzator i analizator) pada wiązka światła monochromatycznego o natężeniu I . Po przejściu przez obydwa polaryzatory rejestrowana jest wiązka świetlna o natężeniu I równym (α - kąt między płaszczyznami przecięcia głównego polaryzatora i analizatora, określających płaszczyzny drgań światła spolaryzowanego)',
    options: [
      { id: 'A', text: 'I = I •cos(α)' },
      { id: 'B', text: 'I = I •sin(α)' },
      { id: 'C', text: 'I = I •cos2(α)' },
      { id: 'D', text: 'I = I •sin2(α)' }
    ],
    correctOptionId: 'C',
    explanation: 'Prawo Malusa: I = I_0 * cos^2(alpha), gdzie alpha to kat miedzy kierunkami polaryzacji polaryzatora i analizatora. Dla alpha=90 stopni I=0.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-076',
    text: 'W celu określenia dokładności pomiarowej posługujemy się pojęciem błędu. Różnicę między średnią arytmetyczną a wielkością zmierzoną nazwiemy błędem',
    options: [
      { id: 'A', text: 'względnym' },
      { id: 'B', text: 'bezwzględnym' },
      { id: 'C', text: 'systematycznym' },
      { id: 'D', text: 'standardowym' }
    ],
    correctOptionId: 'B',
    explanation: 'Blad bezwzgledny to roznica miedzy srednia wartoscia pomiarow a wartoscia rzeczywista (lub przyjeta za rzeczywista). Ma te sama jednostke co mierzona wielkosc.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-077',
    text: 'Fale ultrasonograficzne mogą rozchodzić w tkankach organizmu człowieka, dzięki czemu jest możliwe obrazowanie ich struktury wewnętrznej. Prędkość fali ultrasonograficznej w tkankach miękkich jest',
    options: [
      { id: 'A', text: 'taka sama jest jej prędkość w kościach, a nieco większa niż w wodzie' },
      { id: 'B', text: 'znacznie mniejsza niż jej prędkość w kościach, a nieco większa niż w wodzie' },
      { id: 'C', text: 'znacznie większa niż jej prędkość w kościach, a nieco większa niż w wodzie' },
      { id: 'D', text: 'nieco większa niż jej prędkość w kościach i taka sama jak w wodzie' }
    ],
    correctOptionId: 'B',
    explanation: 'Predkosc USG w tkankach miekkich (ok. 1540 m/s) jest znacznie mniejsza niz w kosciach (3000-4000 m/s), a nieco wieksza niz w wodzie (1480 m/s).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-078',
    text: 'Po przyłożeniu do ciała stałego (np. pręt) siły dochodzi do odkształcenia ciała, zarówno w kierunku działania siły jak i w kierunku prostopadłym do siły. Iloraz wydłużenia względnego poprzecznego do wydłużenia względnego podłużnego nazwiemy',
    options: [
      { id: 'A', text: 'współczynnikiem Poissona' },
      { id: 'B', text: 'współczynnikiem Hooke’a' },
      { id: 'C', text: 'modułem Maxwella' },
      { id: 'D', text: 'modułem Younga' }
    ],
    correctOptionId: 'A',
    explanation: 'Współczynnik Poissona to stosunek względnego odkształcenia poprzecznego do względnego odkształcenia podłużnego przy jednoosiowym stanie naprężenia. Gdyby pytano o stosunek NAPRĘŻENIA do wydłużenia względnego, wtedy odpowiedzią byłby Moduł Younga (E = sigma / epsilon). To on mówi nam, jak "sztywny" jest materiał (jak dużą siłę trzeba przyłożyć, by go rozciągnąć).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-079',
    text: 'Przy przechodzeniu promieniowania rentgenowskiego lub gamma dochodzi do oddziaływania tych promieniowań z materią poprzez zjawiska: fotoelektryczne, Comptona lub kreacji par. W przypadku rozproszenia Comptonowskiego, możemy stwierdzić, że w wyniku tego oddziaływania',
    options: [
      { id: 'A', text: 'zarówno długość jak i częstotliwość fali promieniowania zmniejszają się' },
      { id: 'B', text: 'długość fali promieniowania zmniejsza się' },
      { id: 'C', text: 'częstotliwość fali promieniowania zwiększa się' },
      { id: 'D', text: 'długość fali promieniowania zwiększa się a częstotliwość zmniejsza się' }
    ],
    correctOptionId: 'D',
    explanation: 'Efekt Comptona: foton traci energie (rozpraszany na elektronie), wiec jego czestotliwosc maleje (E=hf), a dlugosc fali rosnie (lambda=c/f).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-080',
    text: 'Całkowita praca objętościowa i wydajność energetyczna serca w spoczynku wynoszą (z przybliżeniem) odpowiednio',
    options: [
      { id: 'A', text: '2,1 J/skurcz i 25%' },
      { id: 'B', text: '1,1 J/skurcz i 40%' },
      { id: 'C', text: '0,11 J/skurcz i 10%' },
      { id: 'D', text: '1,1 J/skurcz i 15%' }
    ],
    correctOptionId: 'D',
    explanation: 'Praca serca w spoczynku: ok. 1-1.2 J/skurcz. Wydajnosc energetyczna (sprawnosc mechaniczna): ok. 15-25%. Wiekszosc energii zamienia sie w cieplo.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-081',
    text: 'Podczas skurczu mięśnia dochodzi do skracania sarkomerów. Proces ten związany jest z',
    options: [
      { id: 'A', text: 'polaryzacją sarkolemmy' },
      { id: 'B', text: 'dyfuzją jonów wapniowych na zewnątrz sarkomeru' },
      { id: 'C', text: 'skróceniem miofilamentów, zarówno cienkich jak i grubych' },
      { id: 'D', text: 'przesunięciem miofilamentów cienkich względem miofilamentów grubych' }
    ],
    correctOptionId: 'D',
    explanation: 'Skurcz miesnia: miofilamenty cienkie (aktyna) przesuwaja sie wzgledem grubych (miozyna). Dlugosc filamentow nie zmienia sie - zmienia sie ich wzajemne polozenie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-082',
    text: 'Jeśli podczas dostarczania ciepła do próbki substancji nie obserwujemy wzrostu jej temperatury, oznacza to, że',
    options: [
      { id: 'A', text: 'mamy do czynienia z ciałem amorficznym' },
      { id: 'B', text: 'energia wewnętrzna tego ciała jest stała' },
      { id: 'C', text: 'maleje energia wewnętrzna tego ciała' },
      { id: 'D', text: 'następuje przemiana fazowa przemiana fazowa drugiego rzędu' }
    ],
    correctOptionId: 'D',
    explanation: 'Brak wzrostu temperatury przy dostarczaniu ciepla = przemiana fazowa (topnienie, parowanie). Cieplo zuzywane jest na zmiane stanu, nie na wzrost temperatury.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-083',
    text: 'Fale ze względu na sposób pobudzania do drgań elementów ośrodka, przez który przechodzą, dzielimy na podłużne i poprzeczne. Do fal podłużnych zaliczamy fale',
    options: [
      { id: 'A', text: 'elektromagnetyczne' },
      { id: 'B', text: 'akustyczne' },
      { id: 'C', text: 'stojące' },
      { id: 'D', text: 'świetlne' }
    ],
    correctOptionId: 'B',
    explanation: 'Fale akustyczne (dzwiekowe) to fale mechaniczne podluzne - czastki osrodka drgaja wzdluz kierunku propagacji fali. Wymagaja osrodka materialnego.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-084',
    text: 'Aby przeanalizować zależność między dwiema mierzonymi cechami przedstawiamy je na wykresie w postaci punktów (z prostokątami błędów) i linią trendu, prowadzoną w pobliżu punktów. Bok prostokąta błędu jest równy',
    options: [
      { id: 'A', text: 'błędowi względnemu odpowiedniej wielkości mierzonej' },
      { id: 'B', text: 'podwójnemu błędowi bezwzględnemu odpowiedniej wielkości mierzonej' },
      { id: 'C', text: 'błędowi bezwzględnemu odpowiedniej wielkości mierzonej' },
      { id: 'D', text: 'podwójnemu błędowi względnemu odpowiedniej wielkości mierzonej' }
    ],
    correctOptionId: 'B',
    explanation: 'Bok prostokąta musi objąć cały zakres niepewności — od "najniższego" do "najwyższego" przewidywanego wyniku, co daje nam dwukrotność błędu bezwzględnego. L = (x + delta x) - (x - delta x) = 2*(delta x)',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-085',
    text: 'Fala świetlna, przechodząc przez materię, może podlegać rozproszeniu Rayleigha lub Ramana. W przypadku rozpraszania Rayleigha możemy stwierdzić, że',
    options: [
      { id: 'A', text: 'zderzenia fotonów z “ośrodkami rozproszenia” są niesprężyste' },
      { id: 'B', text: 'zderzenia fotonów z “ośrodkami rozproszenia” są sprężyste' },
      { id: 'C', text: 'w wyniku rozproszenia zmienia się częstotliwość fali' },
      { id: 'D', text: 'w wyniku rozproszenia zmienia się długość fali' }
    ],
    correctOptionId: 'B',
    explanation: 'Rozpraszanie Rayleigha jest sprezysłe (elastyczne) - foton nie traci energii, zmienia tylko kierunek. Rozpraszanie Ramana jest niesprezysłe - zmiana energii i czestotliwosci.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-086',
    text: 'W metodzie NMR zastosowanie impulsu π/2 powoduje odchylenie wektora magnetyzacji o kąt 90°. Po wyłączeniu pola radiowego, magnetyzacja precesując, powraca do kierunku pola magnetycznego. Czas potrzebny na to, aby poprzeczna składowa magnetyzacji zmalała do 37% jej wartości początkowej nazywamy czasem relaksacji',
    options: [
      { id: 'A', text: 'spin-spin A' },
      { id: 'B', text: 'spin-sieć T' },
      { id: 'C', text: 'spin-spin T' },
      { id: 'D', text: 'spin-sieć A' }
    ],
    correctOptionId: 'C',
    explanation: 'Po impulsie pi/2 wektor magnetyzacji obraca sie o 90 stopni do plaszczyzny xy. Powrot do rownowagi: T1 (spin-siec) - skladowa z, T2 (spin-spin) - skladowa xy.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-087',
    text: 'Równanie Bragga pozwalające na rentgenowską analizę strukturalną ma postać (n - kolejne liczby naturalne, λ - długość fali, α - kąt padania wiązki promieni X, d - odległość między warstwami sieci krystalicznej)',
    options: [
      { id: 'A', text: '2dλ = nsin(α)' },
      { id: 'B', text: 'nλ = 2dsin(α)' },
      { id: 'C', text: 'nλ = dsin(α2)' },
      { id: 'D', text: '2ndλ = sin(α)' }
    ],
    correctOptionId: 'B',
    explanation: 'Rownanie Bragga: n*lambda = 2d*sin(theta), gdzie d to odleglosc miedzypłaszczyznowa, theta to kat padania, n to rzad dyfrakcji. Warunek konstruktywnej interferencji.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-088',
    text: 'Mięsień jest tkanką anizotropową, co wpływa na to, że zależność naprężenia w mięśniu jako funkcja odkształcenia jest funkcją nieliniową. Z zależności tej można wnioskować, że moduł Younga dla mięśnia poprzecznie prążkowanego',
    options: [
      { id: 'A', text: 'jest stały, niezależny od odkształcenia' },
      { id: 'B', text: 'zwiększa się lub maleje wraz ze wzrostem odkształcenia mięśnia, w zależności od długości początkowej mięśnia' },
      { id: 'C', text: 'zwiększa się wraz ze wzrostem odkształcenia mięśnia' },
      { id: 'D', text: 'maleje wraz ze wzrostem odkształcenia mięśnia' }
    ],
    correctOptionId: 'C',
    explanation: 'Miesien jest nieliniowo sprezysty - modul Younga (sztywnosc) zwieksza sie ze wzrostem odksztalcenia. Im bardziej rozciagniety, tym trudniej rozciagnac dalej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-089',
    text: 'W jednej z metod ultrasonograficznych możliwe jest określenie prędkości przepływu krwi w naczyniu krwionośnym. Metoda ta, zwana dopplerowską, polega na wyznaczeniu',
    options: [
      { id: 'A', text: 'zmiany prędkości rozchodzenia się fali odbitej w porównaniu do fali padającej' },
      { id: 'B', text: 'czasu opóźnienia powrotu fali odbitej w porównaniu do fali emitowanej' },
      { id: 'C', text: 'zmiany częstotliwości fali odbitej w porównaniu do fali padającej' },
      { id: 'D', text: 'natężeń fal odbitej i padającej' }
    ],
    correctOptionId: 'C',
    explanation: 'Metoda Dopplerowska w USG: zmiana czestotliwosci fali odbitej od poruszajacych sie krwinek pozwala obliczyc predkosc przeplywu krwi. Delta_f proporcjonalne do predkosci.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-090',
    text: 'Przy przejściu przez substancję optycznie czynną światła spolaryzowanego dochodzi do skręcenia płaszczyzny polaryzacji wiązki świetlnej. Do substancji optycznie czynnych na pewno nie zaliczymy',
    options: [
      { id: 'A', text: 'cukru' },
      { id: 'B', text: 'biała' },
      { id: 'C', text: 'kwasu nukleinowego' },
      { id: 'D', text: 'wody' }
    ],
    correctOptionId: 'D',
    explanation: 'Woda nie jest substancja optycznie czynna (nie skreca plaszczyzny polaryzacji). Cukry, bialka, kwasy nukleinowe - sa optycznie czynne (czasteczki chiralne).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-091',
    text: 'Jądro atomowe o niezerowym momencie magnetycznym ulega w zewnętrznym polu magnetycznym procesji. Zjawisko to polega na wirowaniu momentu magnetycznego jądra wokół kierunku zewnętrznego pola magnetycznego z częstotliwością (γ - współczynnik giromagnetyczny jądra',
    options: [
      { id: 'A', text: 'i jest nazywana szybkością Lame’a' },
      { id: 'B', text: 'i jest nazywana częstotliwością Larmora' },
      { id: 'C', text: 'i jest nazywana częstotliwością Lame’a' },
      { id: 'D', text: 'i jest nazywana szynkością Larmora' }
    ],
    correctOptionId: 'B',
    explanation: 'Czestotliwosc Larmora: omega_L = gamma*B, gdzie gamma to wspolczynnik giromagnetyczny, B to pole magnetyczne. Opisuje precesje momentu magnetycznego jadra.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-092',
    text: 'Fala tętna jest sprężystym odkształceniem ścian tętnic, powstałym na skutek zwiększonego ciśnienia po wyrzucie krwi do aorty. Szybkość fali tętna w naczyniach sprężystych nie zależy od',
    options: [
      { id: 'A', text: 'grubości ściany naczynia' },
      { id: 'B', text: 'modułu Younga ścian naczyń' },
      { id: 'C', text: 'lepkości krwi' },
      { id: 'D', text: 'promienia przekroju naczynia' }
    ],
    correctOptionId: 'B',
    explanation: 'Predkosc fali tetna v = sqrt(E*h/(rho*d)), gdzie E to modul Younga sciany, h to grubosc, rho to gestosc krwi, d to srednica. Glownie zalezy od sztywnosci scian (E).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-093',
    text: 'Wzór przedstawiony poniżej przedstawia (n - liczba pomiarów, x - wynik i-tego pomiaru) i',
    imageUrl: '/images/biofizyka/biofiz-s2-093.png',
    options: [
      { id: 'A', text: 'odchylenie standardowe' },
      { id: 'B', text: 'błąd bezwzględny pomiaru' },
      { id: 'C', text: 'wariancję' },
      { id: 'D', text: 'błąd standardowy' }
    ],
    correctOptionId: 'D',
    explanation: 'yWzór pokazuje BŁĄD STANDARDOWY (standard error): SE = σ/√n, gdzie σ to odchylenie standardowe. Wariancja to σ². Błąd bezwzględny to |x - x_śr|. Błąd standardowy mówi jak dokładna jest średnia.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-094',
    text: 'Jednym z koniecznych warunków, aby lampa rentgenowska emitowała promieniowanie rentgenowskie, jest podwyższenie temperatury jednej z elektrod. Obwód żarzenia w lampie rentgenowskiej ma na celu',
    options: [
      { id: 'A', text: 'przyspieszenie elektronów poruszających się w kierunku anody' },
      { id: 'B', text: 'przyspieszenie elektronów poruszających się w kierunku katody' },
      { id: 'C', text: 'zwiększenie emisji elektronów z powierzchni anody' },
      { id: 'D', text: 'zwiększenie emisji elektronów z powierzchni katody' }
    ],
    correctOptionId: 'D',
    explanation: 'Obwód żarzenia rozgrzewa włókno katody do wysokiej temperatury, co wywołuje zjawisko termoemisji, czyli uwalniania elektronów z jej powierzchni.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-095',
    text: 'Jedną z metod pozwalających na rozdzielanie cząsteczek ze względu na ich właściwości biofizyczne jest chromatografia żelowa. Metoda ta pozwala na frakcjonowanie cząsteczek ze względu na ich:',
    options: [
      { id: 'A', text: 'różny ładunek' },
      { id: 'B', text: 'różną rozpuszczalność w wodzie' },
      { id: 'C', text: 'różną wielkość i ciężar właściwy' },
      { id: 'D', text: 'różną wielkość i kształt' }
    ],
    correctOptionId: 'C',
    explanation: 'Wirowanie (sedymentacja) rozdziela czastki na podstawie wielkosci i ciezaru wlasciwego (gestosci). Wieksze i ciezsze czastki opadaja szybciej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-096',
    text: 'Człowiek w swoim codziennym życiu narażony jest na wpływ promieniowania jonizującego, pochodzącego od czynników naturalnych (promieniowanie kosmiczne, promieniowanie z izotopów promieniotwórczych znajdujących się w niewielkich ilościach w otoczeniu). Związana z tym przeciętna dawka skuteczna (efektywna) promieniowania jonizującego dla człowieka od tła wynosi (Sv - Siwert)',
    options: [
      { id: 'A', text: '25 mSv' },
      { id: 'B', text: '2,5 Sv' },
      { id: 'C', text: '2,5 mSv' },
      { id: 'D', text: '0,25 Sv' }
    ],
    correctOptionId: 'C',
    explanation: 'Srednia roczna dawka promieniowania naturalnego: ok. 2-3 mSv (radon, promieniowanie kosmiczne, izotopy w zywnosci, promieniowanie z gruntu).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-097',
    text: 'W cząsteczkach wieloatomowych wyróżnimy poziomy energetyczne: elektronowe (el), rotacyjne (rot) i oscylacyjne (osc). Zaznacz prawidłową relację pomiędzy poszczególnymi energiami wzbudzeń w cząsteczce',
    options: [
      { id: 'A', text: 'ΔE >> ΔE >> ΔE el rot osc' },
      { id: 'B', text: 'ΔE << ΔE << ΔE el osc rot' },
      { id: 'C', text: 'ΔE >> ΔE >> ΔE osc rot el' },
      { id: 'D', text: 'ΔE >> ΔE >> ΔE el osc rot' }
    ],
    correctOptionId: 'D',
    explanation: 'Energie przejsc: elektronowe >> oscylacyjne >> rotacyjne. Typowo: El ~ eV, osc ~ 0.1 eV, rot ~ 0.001 eV. Widma rotacyjne - mikrofale, oscylacyjne - IR, elektronowe - UV-Vis.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-098',
    text: 'Współczynnik lepkości określa własności cieczy związane z wzajemnym oddziaływaniem molekuł w trakcie przepływu cieczy (w sąsiednich warstwach cieczy). Współczynnik ten definiowany jest jako iloraz',
    options: [
      { id: 'A', text: 'naprężenia ścinającego do powierzchni stykających się warstw' },
      { id: 'B', text: 'prędkości ścinania do naprężenia ścinającego' },
      { id: 'C', text: 'naprężenia ścinającego do prędkości ścinania' },
      { id: 'D', text: 'prędkości ścinania do powierzchni stykających się warstw' }
    ],
    correctOptionId: 'C',
    explanation: 'Wspolczynnik lepkosci eta = naprezenie scinajace / szybkosc scinania = tau / (dv/dy). Jednostka: Pa*s. Dla cieczy newtonowskiej eta = const.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-099',
    text: 'Prawo Webera-Fechnera zastosowane do narządu słuchu pozwala stwierdzić, że najmniejszy zauważalny bodziec, czyli próg różnicy natężenia odbieranej fali dźwiękowej jest',
    options: [
      { id: 'A', text: 'proporcjonalny do natężenia fali już działającej' },
      { id: 'B', text: 'odwrotnie proporcjonalny do natężenia fali już działającej' },
      { id: 'C', text: 'odwrotnie proporcjonalny do kwadratu natężenia fali już działającej' },
      { id: 'D', text: 'proporcjonalny do kwadratu natężenia fali już działającej' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Webera-Fechnera: delta_I/I = const. Najmniejszy zauważalny przyrost natezenia (prog roznicowy) jest proporcjonalny do natezenia dzwięku juz dzialajacego.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-100',
    text: 'Komórki i tkanki umieszczone w polu elektrycznym reagują na to pole. Jednym ze zjawisk obserwowanych w tym przypadku jest dyspersja przenikalności dielektrycznej tkanek. Cechą charakterystyczną tego zjawiska jest zależność przenikalności dielektrycznej od',
    options: [
      { id: 'A', text: 'natężenia zastosowanego pola elektrycznego' },
      { id: 'B', text: 'częstotliwości zastosowanego pola elektrycznego' },
      { id: 'C', text: 'mocy zastosowanego pola elektrycznego' },
      { id: 'D', text: 'energii zastosowanego pola elektrycznego' }
    ],
    correctOptionId: 'B',
    explanation: 'Elektroporacja zalezy od czestotliwosci pola elektrycznego. Przy odpowiedniej czestotliwosci blona staje sie przepuszczalna - tworza sie przejsciowe pory.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-101',
    text: 'Polaryzacja elektryczna ośrodka jest reakcją ośrodka na przyłożone zewnętrzne pole elektryczne. Szybkość zaniku polaryzacji elektrycznej po wyłączeniu pola elektrycznego charakteryzowane jest przez czas relaksacji elektrycznej. Czas ten jest czasem potrzebnym na to, aby polaryzacja po wyłączeniu pola zmalała',
    options: [
      { id: 'A', text: 'do zera' },
      { id: 'B', text: 'dwukrotnie' },
      { id: 'C', text: '2,71 (e) krotnie' },
      { id: 'D', text: 'czterokrotnie' }
    ],
    correctOptionId: 'C',
    explanation: 'Czas relaksacji tau - to czas, w ktorym polaryzacja maleje e razy (2.71...) czyli do ok. 37% wartosci poczatkowej. P(t) = P_0 * exp(-t/tau).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-102',
    text: 'Ciała stałe pod wpływem przyłożonej siły ulegają odkształceniom. Zdolność materiału do osiągnięcia nowych kształtów oraz zachowania kształtów uprzednio uzyskanych po zdjęciu obciążenia bez naruszenia spójności to',
    options: [
      { id: 'A', text: 'ciągliwość' },
      { id: 'B', text: 'plastyczność' },
      { id: 'C', text: 'sprężystość' },
      { id: 'D', text: 'wytrzymałość' }
    ],
    correctOptionId: 'B',
    explanation: 'Plastycznosc to zdolnosc materialu do trwalego odksztalcenia bez zerwania. Sprezystosc - powrot do ksztaltu. Wytrzymalosc - odpornosc na zniszczenie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-103',
    text: 'W oddziaływaniu van der Waalsa mogą występować różne rodzaje sił. Siły, które występują między cząsteczkami tylko wówczas, gdy jedna z nich ma charakter dipolowy to siły',
    options: [
      { id: 'A', text: 'dipolowe' },
      { id: 'B', text: 'orientacyjne' },
      { id: 'C', text: 'dyspersyjne' },
      { id: 'D', text: 'indukcyjne' }
    ],
    correctOptionId: 'D',
    explanation: 'Siły indukcyjne są poprawną odpowiedzią.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-104',
    text: 'Do generowania i odbierania fal ultradźwiękowych wykorzystuje się efekty: piezoelektryczny (prosty) i piezoelektryczny odwrotny. Efekt piezoelektryczny prosty (obserwowany np. w krysztale kwarcu) jest zjawiskiem, w którym',
    options: [
      { id: 'A', text: 'po przyłożeniu do kryształu pola magnetycznego następuje odkształcenie kryształu' },
      { id: 'B', text: 'po przyłożeniu do kryształu pola elektrycznego następuje odkształcenie kryształu' },
      { id: 'C', text: 'przy odkształceniu kryształu, pojawiają się ładunki tego samego znaku na przeciwległych ściankach kryształu' },
      { id: 'D', text: 'przy odkształceniu kryształu, pojawiają się ładunki przeciwnego znaku na przeciwległych ściankach kryształu' }
    ],
    correctOptionId: 'D',
    explanation: 'Efekt piezoelektryczny odwrotny: przyłożone pole elektryczne powoduje odkształcenie kryształu. Prosty: odkształcenie generuje ładunki przeciwnego znaku na ścianach.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-105',
    text: 'Jednym z parametrów stosowanych w rentgenowskiej tomografii komputerowej jest projekcja. Parametr ten jest definiowany wzorem (l - natężenie wiązki padającej, l - natężenie wiązki przechodzącej, d - grubość woksla, ln () - logarytm naturalny)',
    options: [
      { id: 'A', text: 'i jest równy iloczynowi współczynników pochłaniania woksli, przez które przechodzi promieniowanie' },
      { id: 'B', text: 'i jest równy sumie współczynników pochłaniania woksli, przez które przechodzi promieniowanie' },
      { id: 'C', text: 'P = d • ln(l /l) i jest równy iloczynowi współczynników pochłaniania woksli, przez które przechodzi promieniowanie' },
      { id: 'D', text: 'P = d • ln(l /l) i jest równy sumie współczynników pochłaniania woksli, przez które przechodzi promieniowanie' }
    ],
    correctOptionId: 'B',
    explanation: 'Projekcja w CT to suma wspolczynnikow pochlaniania wzdluz promienia RTG. Rekonstrukcja obrazu z wielu projekcji pod roznymi katami.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-106',
    text: 'Reakcją ciał na przyłożenie zewnętrznego pola elektrycznego jest niezerowy wektor polaryzacji, który po wyłączeniu pola elektrycznego zanika. Szybkość zaniku polaryzacji elektrycznej po wyłączeniu pola elektrycznego nie zależy od',
    options: [
      { id: 'A', text: 'natężenia pola elektrycznego' },
      { id: 'B', text: 'momentu bezwładności dipoli' },
      { id: 'C', text: 'temperatury' },
      { id: 'D', text: 'warunków obrotu dipoli w ośrodku' }
    ],
    correctOptionId: 'A',
    explanation: 'Polaryzacja P jest proporcjonalna do natezenia pola E: P = epsilon_0 * chi * E, gdzie chi to podatnosc elektryczna osrodka.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-107',
    text: 'Mamy do dyspozycji dwie kapilary o tej samej długości, przy czym promień jednej z kapilar jest dwukrotnie większy. Przy przepływie przez kapilary tej samej cieczy (np. wody) opór naczyniowy kapilary o dwukrotnie większym promieniu jest',
    options: [
      { id: 'A', text: 'szesnaście razy mniejszy' },
      { id: 'B', text: 'cztery razy mniejszy' },
      { id: 'C', text: 'osiem razy mniejszy' },
      { id: 'D', text: 'dwa razy mniejszy' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Poiseuille: Q ~ r^4. Dwukrotnie mniejszy promien: Q2 = Q1*(1/2)^4 = Q1/16. Opor szesnastokrotnie wiekszy.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-108',
    text: 'Fale akustyczne odbierane przez ucho są wzmacniane w uchu środkowym. Elementy struktury ucha środkowego odpowiedzialne za wzmocnienie to',
    options: [
      { id: 'A', text: 'powierzchnia błony okienka owalnego i ślimak' },
      { id: 'B', text: 'układ kosteczek słuchowych i ślimak' },
      { id: 'C', text: 'powierzchnie błony okienka owalnego i bębenkowej oraz ślimak' },
      { id: 'D', text: 'powierzchnie błon okienka owalnego i bębenkowej oraz układ kosteczek słuchowych' }
    ],
    correctOptionId: 'D',
    explanation: 'Wzmocnienie w uchu srodkowym: roznica powierzchni blony bebenkowej i okienka owalnego (17:1) oraz dzwignia kosteczek sluchowych (1.3:1). Laczne wzmocnienie ok. 22x.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-109',
    text: 'Poziomy energetyczne niektórych jąder atomowych umieszczonych w silnym zewnętrznym polu magnetycznym (B ) ulegają rozszczepieniu ze względu na kierunek ich momentów magnetycznych względem B . Różnica między poziomami energii jąder przy ustawieniu przeciwnym ich momentów magnetycznych jest',
    options: [
      { id: 'A', text: 'proporcjonalna do B a odwrotnie proporcjonalna do współczynnika giromagnetycznego' },
      { id: 'B', text: 'proporcjonalna do współczynnika giromagnetycznego i odwrotnie proporcjonalna do B' },
      { id: 'C', text: 'proporcjonalna do współczynnika giromagnetycznego i B' },
      { id: 'D', text: 'odwrotnie proporcjonalna do współczynnika giromagnetycznego i B' }
    ],
    correctOptionId: 'C',
    explanation: 'Roznica energii miedzy poziomami spinowymi: delta_E = gamma * h_bar * B. Proporcjonalna do wspolczynnika giromagnetycznego gamma i indukcji B.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-110',
    text: 'Światło jest falą elektromagnetyczną, w której pola elektryczne i magnetyczne drgają w kierunkach wzajemnie prostopadłych i prostopadle do kierunku rozchodzenia się fali. Aby fala świetlna była spolaryzowana liniowo koniecznym jest, aby',
    options: [
      { id: 'A', text: 'drgania pola elektrycznego odbywały się w płaszczyznach wzajemnie równoległych' },
      { id: 'B', text: 'fala przechodziła przez ośrodek optycznie czynny' },
      { id: 'C', text: 'drgania pola elektrycznego mogą mieć dowolny kierunek' },
      { id: 'D', text: 'drgania pola elektrycznego odbywały się w płaszczyznach wzajemnie prostopadłych' }
    ],
    correctOptionId: 'D',
    explanation: 'Swiatlo spolaryzowane liniowo: drgania pola E w jednej plaszczyznie. Powstaje przez odbicie pod katem Brewstera, przejscie przez polaryzator, dwojlomnosc.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-111',
    text: 'Zjawiskami mającymi wpływ na lepkość krwi są agregacja i elongacja krwinek czerwonych. Zwiększenie stopnia agregacji krwinek czerwonych (zachodzące przy małych szybkościach ścinania)',
    options: [
      { id: 'A', text: 'powoduje zmniejszenie lepkości krwi' },
      { id: 'B', text: 'powoduje wzrost lepkości krwi' },
      { id: 'C', text: 'powoduje wzrost lub zmniejszenie lepkości krwi w zależności od promienia naczynia krwionośnego' },
      { id: 'D', text: 'nie wpływa na lepkość krwi' }
    ],
    correctOptionId: 'B',
    explanation: 'Elongacja (wydluzanie) erytrocytow przy duzych szybkosciach scinania zmniejsza lepkosc krwi. Agregacja (przy malych szybkosciach) zwieksza lepkosc.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-112',
    text: 'Zjawisko luminescencji obserwowane jest w ciałach stałych, cieczach i gazach. Dzielone jest na dwa typy: fosforescencję i fluorescencję. Porównując te dwa typy pod względem czasu wygaszania, możemy stwierdzić, że czas wygaszania fluorescencji jest zazwyczaj',
    options: [
      { id: 'A', text: 'krótszy lub dłuższy niż dla fosforescencji' },
      { id: 'B', text: 'krótszy niż dla fosforescencji' },
      { id: 'C', text: 'dłuższy niż dla fosforescencji' },
      { id: 'D', text: 'taki sam jak dla fosforescencji' }
    ],
    correctOptionId: 'B',
    explanation: 'Fluorescencja: czas zycia stanu wzbudzonego 10^-9 - 10^-7 s (nanosekundy). Fosforescencja: 10^-3 - 10^2 s (milisekundy do sekund). Fluorescencja jest krotsza.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-113',
    text: 'Głównym elementem refraktometru Abbego, pozwalającego wyznaczyć współczynnik załamania substancji umieszczonej między pryzmatami, jest układ pryzmatów o dużym współczynniku załamania. Na matowej powierzchni pierwszego z pryzmatów dochodzi do zjawiska',
    options: [
      { id: 'A', text: 'rozproszenia światła, natomiast na powierzchni drugiego z pryzmatów dochodzi do załamania światła, przy czym promienie padające pod kątem większym od kąta granicznego ulegają całkowitemu wewnętrznemu odbiciu (odpowiada temu pole ciemne obserwowane w lunecie)' },
      { id: 'B', text: 'załamania światła, natomiast na powierzchni drugiego z pryzmatów dochodzi do rozproszenia światła, przy czym promienie padające pod kątem mniejszym od kąta granicznego ulegają całkowitemu wewnętrznemu odbiciu (odpowiada temu pole ciemne obserwowane w lunecie)' },
      { id: 'C', text: 'rozproszenia światła, natomiast na powierzchni drugiego z pryzmatów dochodzi do załamania światła, przy czym promienie padające pod kątem mniejszym od kąta granicznego ulegają całkowitemu wewnętrznemu odbiciu (odpowiada temu pole jasne obserwowane w lunecie)' },
      { id: 'D', text: 'załamania światła, natomiast na powierzchni drugiego z pryzmatów dochodzi do rozproszenia światła, przy czym promienie padające pod kątem większym od kąta granicznego ulegają całkowitemu wewnętrznemu odbiciu (odpowiada temu pole ciemne obserwowane w lunecie)' }
    ],
    correctOptionId: 'A',
    explanation: 'Refraktometr Abbego: na jednym pryzmacie zachodzi zalamania graniczne (kat graniczny zaleza od n), na drugim zachodzi calkowite wewnetrzne odbicie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-114',
    text: 'Jednym z ważnych parametrów określających falę rozchodzącą się w danym ośrodku jest natężenie fali, które definiujemy jako iloraz',
    options: [
      { id: 'A', text: 'energii fali do powierzchni prostopadłej do kierunku rozchodzenia się fali, przez którą fala przechodzi' },
      { id: 'B', text: 'energii fali do czasu rozchodzenia się fali' },
      { id: 'C', text: 'mocy fali do czasu rozchodzenia się fali' },
      { id: 'D', text: 'mocy fali do powierzchni prostopadłej do kierunku rozchodzenia się fali, przez którą fala przechodzi' }
    ],
    correctOptionId: 'D',
    explanation: 'Natezenie fali I = moc/powierzchnie = P/S. Jednostka: W/m^2. Energia przechodzaca przez jednostke powierzchni w jednostce czasu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-115',
    text: 'W obrazowaniu NMR tkanek wewnętrznych organizmu wykorzystywane jest silne pole magnetyczne oraz pole elektromagnetyczne z zakresu radiowego. Zadaniem pola elektromagnetycznego z zakresu radiowego jest',
    options: [
      { id: 'A', text: 'odchylenie magnetyzacji z kierunku prostopadłego do zewnętrznego pola magnetycznego' },
      { id: 'B', text: 'ustawienie magnetyzacji zgodnie z przyłożonym zewnętrznym polem magnetycznym' },
      { id: 'C', text: 'odchylenie magnetyzacji z kierunku równoległego do zewnętrznego pola magnetycznego' },
      { id: 'D', text: 'zwiększenie długości wektora magnetyzacji' }
    ],
    correctOptionId: 'C',
    explanation: 'Impuls RF w NMR odchyla magnetyzacje z kierunku rownoleglego (wzdluz B0) do kierunku prostopadlego. Relaksacja przywraca rownowage.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-116',
    text: 'Ważnymi parametrami wykorzystywanymi do charakteryzowania zróżnicowania między tkankami w obrazowaniu wnętrza organizmu za pomocą magnetycznego rezonansu jądrowego są czasy relaksacji. Czas relaksacji spin-sieć (T1) jest czasem potrzebnym na to, aby po impulsie π/2 składowa magnetyzacji:',
    options: [
      { id: 'A', text: 'podłużna wzrosła do 63-67% jej wartości maksymalnej' },
      { id: 'B', text: 'podłużna zmalała do 33-37% jej wartości początkowej' },
      { id: 'C', text: 'poprzeczna zmalała do 33-37% jej wartości początkowej' },
      { id: 'D', text: 'poprzeczna wzrosła do 63-67% jej wartości maksymalnej' }
    ],
    correctOptionId: 'A',
    explanation: 'Czas relaksacji T1 (spin-siec): skladowa podluzna Mz narasta do wartosci rownowagowej. T1 to czas gdy Mz osiaga 63-67% wartosci koncowej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-117',
    text: 'Tomograf rentgenowski składający się z dookólnej matrycy detektorów i ruchomej lampy rentgenowskiej, obracającej w sposób ciągły wokół pacjenta oraz wykorzystujący wiązkę wachlarzykowatą o kącie rozwartości 60° zaliczymy do rentgenowskich tomografów generacji',
    options: [
      { id: 'A', text: 'piątej' },
      { id: 'B', text: 'drugiej' },
      { id: 'C', text: 'czwartej' },
      { id: 'D', text: 'trzeciej' }
    ],
    correctOptionId: 'C',
    explanation: 'IV generacja CT: pelny pierscien nieruchomych detektorow (360°), lampa obraca sie wewnatrz. Szybsze skanowanie niz III generacja.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-118',
    text: 'Przy przechodzeniu promieniowania jonizującego przez materiały dochodzi do oddziaływań, których miarą intensywności są dawki lub moce dawek. Jedną ze stosowanych jednostek tych wielkości jest Grej (Gy), który jest jednostką',
    options: [
      { id: 'A', text: 'mocy dawki pochłoniętej' },
      { id: 'B', text: 'mocy dawki ekspozycyjnej' },
      { id: 'C', text: 'dawki pochłoniętej' },
      { id: 'D', text: 'dawki ekspozycyjnej' }
    ],
    correctOptionId: 'C',
    explanation: 'Dawka pochlonieta D = energia zaabsorbowana / masa. Jednostka: Gy (gray) = J/kg. Mierzy energie zdeponowana w tkance.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-119',
    text: 'Po wzbudzeniu próbki umieszczonej w zewnętrznym polu magnetycznym, polem elektromagnetycznym z zakresu radiowego, w cewce odbiorczej obserwowany jest zanikający sygnał sinusoidalny (free induction decay). Przebieg tego sygnału w czasie pozwala wyznaczyć czas relaksacji T . Sygnał ten związany jest z zanikającą w czasie',
    options: [
      { id: 'A', text: 'fazą wektora magnetyzacji' },
      { id: 'B', text: 'składową podłużną wektora magnetyzacji' },
      { id: 'C', text: 'długością wektora magnetyzacji' },
      { id: 'D', text: 'składową poprzeczną wektora magnetyzacji' }
    ],
    correctOptionId: 'D',
    explanation: 'Po impulsie RF skladowa poprzeczna Mxy (precesujaca) indukuje sygnal w cewce odbiorczej. T2 opisuje zanik skladowej poprzecznej.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-121',
    text: 'Promieniowanie jonizujące przy przechodzeniu przez materię zostaje osłabione zgodnie z prawem osłabienia. Parametrem tego zjawiska jest grubość połówkowego pochłaniania (D). Jeżeli promieniowanie jonizujące przejdzie przez materię o grubości równej d = 2D, to natężenie promieniowania zmaleje',
    options: [
      { id: 'A', text: 'czterokrotnie' },
      { id: 'B', text: 'dwukrotnie Przyda się na przyszłość: Natężenie promieniowania jako funkcja grubości absorbenta (a)' }
    ],
    correctOptionId: 'B',
    explanation: 'Prawo oslabienia: I = I_0 * exp(-mu*x). Przy grubosci rownej HVL (half-value layer) natezenie maleje dwukrotnie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-122',
    text: 'Lampa rentgenowska w czasie pracy emituje promieniowanie rentgenowskie w postaci pasma o wielu długościach fal. Cechą charakterystyczną widma ciągłego lampy rentgenowskiej jest granica krótkofalowa widma promieniowania rentgenowskiego, która',
    options: [
      { id: 'A', text: 'jest odwrotnie proporcjonalne do napięcia między anodą a katodą w lampie rentgenowskiej' },
      { id: 'B', text: 'jest wprost proporcjonalna do napięcia między anodą a katodą w lampie rentgenowskiej' }
    ],
    correctOptionId: 'A',
    explanation: 'Minimalna dlugosc fali lambda_min = hc/(eU). Odwrotnie proporcjonalna do napiecia U. Wyzsze napiecie = krotsza lambda_min = twardsze promieniowanie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-123',
    text: 'Aby utrzymać stałą temperaturę wnętrza ciała, organizm wymienia ciepło z otoczeniem. Strumień cieplny, który zależy od różnicy T 4 – T 4, gdzie T - temperatura bezwzględna skóry, T - temperatura s ot s ot bezwzględna otoczenia, nazwiemy strumieniem',
    options: [
      { id: 'A', text: 'promieniowania' },
      { id: 'B', text: 'konwekcyjnym' }
    ],
    correctOptionId: 'A',
    explanation: 'Wymiana ciepla przez promieniowanie (radiacje) - emisja fal EM z powierzchni ciala. Prawo Stefana-Boltzmanna: P = epsilon*sigma*A*T^4.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-124',
    text: 'Jeżeli przy natężeniu dźwięku I = 2 · 10-6 W/m2 stwierdzono, że najmniejsza zauważalna zmiana natężenia wynosi ∆I = a [W/m2], to przy natężeniu tego samego dźwięku równym I = 6 · 10-6 W/m2 najmniejsza zauważalna zmiana będzie wynosiła',
    options: [
      { id: 'A', text: 'a/3' },
      { id: 'B', text: 'a + 4 W/m2' },
      { id: 'C', text: 'a - 4 W/m2' },
      { id: 'D', text: '3a' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Webera: delta_I/I = const. Przy trojkrotnie wiekszym natezeniu (I2=3I1), prog roznicowy tez jest trojkrotnie wiekszy: delta_I2 = 3*delta_I1 = 3a.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-125',
    text: 'Przy ustalonym ciśnieniu naprężenie sprężyste ściany naczynia (r - promień, a - grubość ściany) jest wprost proporcjonalne do',
    options: [
      { id: 'A', text: 'r/a' },
      { id: 'B', text: 'r2/a' },
      { id: 'C', text: 'a/r' },
      { id: 'D', text: 'a/r2' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Laplacea: naprezenie w scianie = p*r/a, gdzie p cisnienie, r promien, a grubosc sciany. Proporcjonalne do r/a.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-126',
    text: 'Z wykresu krzywych izofonicznych można odczytać, że dźwięk o częstotliwości 100 Hz i poziomie natężenia 60 dB jest słyszany (w przybliżeniu) jednakowo głośno jak dźwięk o częstotliwości 1kHz i poziomie natężenia',
    imageUrl: '/images/biofizyka/biofiz-s2-126.png',
    options: [
      { id: 'A', text: '60 dB' },
      { id: 'B', text: '50 dB' },
      { id: 'C', text: '40 dB' },
      { id: 'D', text: '30 dB' }
    ],
    correctOptionId: 'C',
    explanation: 'Z krzywych izofonicznych: 40 fonow przy 100 Hz odpowiada ok. 60 dB, ale 40 fonow przy 1000 Hz to ok. 40 dB. Krzywe sa nieliniowe.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-127',
    text: 'Strumień cieczy przepływającej laminarnie przez rurę sztywną zależy',
    options: [
      { id: 'A', text: 'odwrotnie proporcjonalnie od kwadratu pola przekroju' },
      { id: 'B', text: 'odwrotnie proporcjonalnie od kwadratu promienia' },
      { id: 'C', text: 'wprost proporcjonalnie od kwadratu promienia' },
      { id: 'D', text: 'wprost proporcjonalnie od kwadratu pola przekroju' }
    ],
    correctOptionId: 'D',
    explanation: 'Prawo Poiseuille: Q = (pi*r^4*delta_p)/(8*eta*L). Strumien proporcjonalny do r^4, czyli do kwadratu pola przekroju (S ~ r^2).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-128',
    text: 'Zaznacz błędną odpowiedź. Ciśnienie śródpęcherzykowe',
    options: [
      { id: 'A', text: 'różnica jego i ciśnienia wewnątrzopłucnowego to ciśnienie sprężyste tkanki płucnej (w stanie równowagi)' },
      { id: 'B', text: 'to ciśnienie powietrze w pęcherzykach płucnych' },
      { id: 'C', text: 'w stanie spoczynku jest równe ciśnieniu atmosferycznemu' },
      { id: 'D', text: 'jest mniejsze od ciśnienia wewnątrzopłucnowego' }
    ],
    correctOptionId: 'D',
    explanation: 'Cisnienie srodpecherzykowe jest WIEKSZE od wewnatrzoplucnowego (podoplucnowego). Roznica to cisnienie sprezystosci pluc.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-129',
    text: 'Dla cieczy warstwa adsorbowana',
    options: [
      { id: 'A', text: 'zwiększa napięcie powierzchniowe cieczy' },
      { id: 'B', text: 'zmniejsza napięcie powierzchniowe cieczy' },
      { id: 'C', text: 'początkowo zmniejsza, a następnie zwiększa napięcie powierzchniowe cieczy' },
      { id: 'D', text: 'początkowo zwiększa, a następnie zmniejsza napięcie powierzchniowe cieczy' }
    ],
    correctOptionId: 'B',
    explanation: 'Surfaktanty (substancje powierzchniowo czynne) adsorbuja sie na powierzchni i zmniejszaja napiecie powierzchniowe cieczy.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-130',
    text: 'Uzupełnij wg kolejności w tekście: Przy wdechu powiększa się powierzchnia pęcherzyków oraz ... się grubość pokrywających je surfaktantów i ... napięcie powierzchniowe.',
    options: [
      { id: 'A', text: 'zmniejsza, zwiększa' },
      { id: 'B', text: 'zmniejsza, zmniejsza' },
      { id: 'C', text: 'zwiększa, zmniejsza' },
      { id: 'D', text: 'zwiększa, zwiększa' }
    ],
    correctOptionId: 'A',
    explanation: 'Przy wdechu: powierzchnia pecherzykow rosnie, stezenie surfaktantu maleje (rozcieczenie), napiecie powierzchniowe zwieksza sie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-131',
    text: 'Jednostką współczynnika absorpcji w układzie SI jest',
    options: [
      { id: 'A', text: 'Pa' },
      { id: 'B', text: 'Pa-1' },
      { id: 'C', text: 'Pa2' },
      { id: 'D', text: 'Pa-2' }
    ],
    correctOptionId: 'B',
    explanation: 'Wspolczynnik absorpcji (rozpuszczalnosci) alfa = c/p (prawo Henryego). c w mol/m^3, p w Pa, wiec alfa w mol/(m^3*Pa) = Pa^-1 * mol/m^3.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-132',
    text: 'Napięcie powierzchniowe wyraża się',
    options: [
      { id: 'A', text: 'stosunkiem wypadkowej sił napięcia powierzchniowego do powierzchni na której działają' },
      { id: 'B', text: 'stosunkiem wypadkowej sił napięcia powierzchniowego do kwadratu powierzchni na której działają' },
      { id: 'C', text: 'stosunkiem energii powierzchniowej do długości odcinka' },
      { id: 'D', text: 'stosunkiem wypadkowej sił napięcia powierzchniowego do długości odcinka, wzdłuż którego są zaczepione' }
    ],
    correctOptionId: 'D',
    explanation: 'Napiecie powierzchniowe sigma = F/L (sila na jednostke dlugosci). Jednostka: N/m. Energia powierzchniowa na jednostke pola: J/m^2 = N/m.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-133',
    text: 'Cząsteczki przy powierzchni cieczy',
    options: [
      { id: 'A', text: 'mają większą energię niż w głębi cieczy' },
      { id: 'B', text: 'mają połowę energii cząsteczki w głębi cieczy' },
      { id: 'C', text: 'mają taką samą energię jak w głębi cieczy' },
      { id: 'D', text: 'mają mniejszą energię niż w głębi cieczy' }
    ],
    correctOptionId: 'A',
    explanation: 'Czasteczki przy powierzchni maja wieksza energie - brak sasiadow z jednej strony, niezrownowazzone sily kohezji. To zrodlo napięcia powierzchniowego.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-134',
    text: 'Wentylacja minutowa to',
    options: [
      { id: 'A', text: 'objętość powietrza wydychana w ciągu minuty' },
      { id: 'B', text: 'wynosi przy spokojnym oddychaniu około 18 dm3/min' },
      { id: 'C', text: 'objętość powietrza wdychana i wydychana w ciągu minuty' },
      { id: 'D', text: 'objętość powietrza wdychana w ciągu minuty' }
    ],
    correctOptionId: 'C',
    explanation: 'Wentylacja minutowa = objetosc oddechowa * czestotliwosc oddechow = ok. 500 ml * 12/min = 6 L/min w spoczynku. Obejmuje wdech i wydech.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-135',
    text: 'Energia powierzchniowa właściwa to',
    options: [
      { id: 'A', text: 'wypadkowa sił napięć powierzchniowych' },
      { id: 'B', text: 'siła kohezji występująca na granicy ciała stałego i powietrza' },
      { id: 'C', text: 'wartość nadwyżki ciśnienia dla cieczy dla cieczy w kształcie kuli' },
      { id: 'D', text: 'współczynnik napięcia powierzchniowego' }
    ],
    correctOptionId: 'D',
    explanation: 'Energia powierzchniowa wlasciwa = wspolczynnik napiecia powierzchniowego sigma. Jednostka: J/m^2 = N/m.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-136',
    text: 'Jaka jest rola surfaktantów w procesie oddychania?',
    options: [
      { id: 'A', text: 'zmniejszają strumień dyfuzyjny tlenu przez powierzchnię pęcherzyków' },
      { id: 'B', text: 'zmieniają współczynnik napięcia powierzchniowego pęcherzyków płucnych' },
      { id: 'C', text: 'zmniejszają współczynnik sprężystości pęcherzyków płucnych' },
      { id: 'D', text: 'zwiększają strumień dyfuzyjny tlenu przez powierzchnię pęcherzyków' }
    ],
    correctOptionId: 'B',
    explanation: 'Surfaktant zmniejsza wspolczynnik napiecia powierzchniowego pecherzykow plucnych. Zapobiega zapadaniu malych pecherzykow (prawo Laplacea).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-137',
    text: 'Każda cząsteczka w głębi cieczy',
    options: [
      { id: 'A', text: 'oddziałuje siłami spójności z cząsteczkami znajdującymi się w zasięgu jej działania' },
      { id: 'B', text: 'wszystkie odpowiedz są poprawne' },
      { id: 'C', text: 'ma dwa razy większą energię niż cząsteczka przy powierzchni cieczy' },
      { id: 'D', text: 'tworzy warstwę monomolekularną' }
    ],
    correctOptionId: 'A',
    explanation: 'Czasteczka w glebi cieczy oddzialuje z sasiadami we wszystkich kierunkach - sily sie rownowaza. Wypadkowa sila = 0.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-138',
    text: 'Zaznacz odpowiedź błędną. Zdolność dyfuzyjna',
    options: [
      { id: 'A', text: 'wyrażona jest w cm3, Pa-1, s-1' },
      { id: 'B', text: 'nie zależy od właściwości błon' },
      { id: 'C', text: 'zależy od powierzchni' },
      { id: 'D', text: 'zależy od rozpuszczalności gazu' }
    ],
    correctOptionId: 'B',
    explanation: 'Zdolnosc dyfuzyjna ZALEZY od wlasciwosci blon (grubosci, powierzchni, przepuszczalnosci). DL = V/(pA-pV) * rozpuszczalnosc.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-139',
    text: 'Prawo Henry\'ego wyraża wzór (gdzie: c - stężenie gazu rozpuszczonego w cieczy, p - ciśnienie cząstkowe gazu pozostałego nad cieczą, α - współczynnik rozpuszczalności gazu)',
    options: [
      { id: 'A', text: 'c = α∙p' },
      { id: 'B', text: 'c = α2p' },
      { id: 'C', text: 'c = 1/αp' },
      { id: 'D', text: 'c = α/p' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Henryego: c = alpha * p. Stezenie gazu rozpuszczonego proporcjonalne do cisnienia czesciowego gazu nad cieczą. Alpha to wspolczynnik absorpcji.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-140',
    text: 'Metoda planimetryczna do wyznaczenia pracy wykonywanej przez układ oddechowy, polega na',
    options: [
      { id: 'A', text: 'rejestracji zmian ciśnienia wewnątrzopłucnowego' },
      { id: 'B', text: 'rejestracji zmian objętości płuc' },
      { id: 'C', text: 'pomiarze pola wykresu pracy oddechowej' },
      { id: 'D', text: 'wszystkie z wymienionych' }
    ],
    correctOptionId: 'D',
    explanation: 'Metoda planimetryczna: rejestracja zmian cisnienia i objetosci, obliczenie pola pod krzywa p-V = praca oddechowa.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-141',
    text: 'Zaznacz odpowiedź błędną. Szybkość dyfuzji gazów z pęcherzyków do krwi',
    options: [
      { id: 'A', text: 'jest odwrotnie proporcjonalna do zdolności dyfuzyjnej płuc' },
      { id: 'B', text: 'wyraża się strumieniem objętości gazu dyfundującego przez błony pęcherzyków i ściany naczyń do krwi' },
      { id: 'C', text: 'wyrażona jest w cm3/s' },
      { id: 'D', text: 'jest proporcjonalna do różnicy ciśnień cząstkowych gazu w pęcherzykach i naczyniach włosowatych' }
    ],
    correctOptionId: 'A',
    explanation: 'Szybkosc dyfuzji jest WPROST proporcjonalna do zdolnosci dyfuzyjnej (nie odwrotnie). V = DL * delta_p.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-142',
    text: 'Adsorbcja polega na',
    options: [
      { id: 'A', text: 'gromadzeniu się danej substancji na powierzchni ciała' },
      { id: 'B', text: 'łączeniu się ze sobą powierzchniowych warstw ciał' },
      { id: 'C', text: 'oddziaływaniu międzycząsteczkowym występującym wewnątrz ciała' },
      { id: 'D', text: 'pochłanianiu danej substancji w całej objętości ciała' }
    ],
    correctOptionId: 'A',
    explanation: 'Adsorpcja - gromadzenie substancji NA powierzchni ciala. Absorpcja - wchlanianie W cala objetosc. To rozne zjawiska.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-143',
    text: 'Odcinek PQ na krzywej EKG interpretujemy jako',
    options: [
      { id: 'A', text: 'depolaryzację mięśnia komór' },
      { id: 'B', text: 'depolaryzację mięśniówki przedsionków oraz przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'C', text: 'przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'D', text: 'czas trwania jednego pełnego cyklu pracy serca' }
    ],
    correctOptionId: 'C',
    explanation: 'Odcinek PQ (po zalamku P): przewodzenie impulsu przez wezel AV i peczek Hisa. Opoznienie AV ok. 0.1 s.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-144',
    text: 'Odcinek ST na krzywej EKG interpretujemy jako',
    options: [
      { id: 'A', text: 'początkową repolaryzację mięśniówki komór' },
      { id: 'B', text: 'depolaryzację mięśnia komór' },
      { id: 'C', text: 'depolaryzację mięśniówki przedsionków oraz przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'D', text: 'czas trwania jednego pełnego cyklu pracy serca' }
    ],
    correctOptionId: 'A',
    explanation: 'Odcinek ST: poczatkowa faza repolaryzacji komor. Unienienie/obnizenie ST moze wskazywac na niedokrwienie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-145',
    text: 'Odstęp PQ na krzywej EKG interpretujemy jako',
    options: [
      { id: 'A', text: 'depolaryzację mięśniówki przedsionków oraz przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'B', text: 'przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'C', text: 'czas trwania jednego pełnego cyklu pracy serca' },
      { id: 'D', text: 'depolaryzację mięśnia komór' }
    ],
    correctOptionId: 'A',
    explanation: 'Odstep PQ (od P do Q): depolaryzacja przedsionkow + przewodzenie przez wezel AV. Norma: 0.12-0.20 s.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-146',
    text: 'Odstęp QT na krzywej EKG interpretujemy jako',
    options: [
      { id: 'A', text: 'początkową repolaryzację mięśniówki komór' },
      { id: 'B', text: 'depolaryzację mięśnia komór' },
      { id: 'C', text: 'przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'D', text: 'czas od początku depolaryzacji do zakończenia repolaryzacji mięśniówki komór' }
    ],
    correctOptionId: 'D',
    explanation: 'Odstep QT: od poczatku QRS do konca T - caly czas depolaryzacji i repolaryzacji komor. Norma zalezy od HR.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-147',
    text: 'Odstęp ST na krzywej EKG interpretujemy jako',
    options: [
      { id: 'A', text: 'początkową repolaryzację mięśniówki komór' },
      { id: 'B', text: 'depolaryzację mięśnia komór' },
      { id: 'C', text: 'przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'D', text: 'czas od końca depolaryzacji komór do końca ich repolaryzacji' }
    ],
    correctOptionId: 'D',
    explanation: 'Odstep ST: od konca QRS (punkt J) do konca T - faza plateau i repolaryzacja komor.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-148',
    text: 'Odstęp RR na krzywej EKG interpretujemy jako',
    options: [
      { id: 'A', text: 'czas trwania jednego pełnego cyklu pracy serca' },
      { id: 'B', text: 'przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'C', text: 'depolaryzację mięśniówki przedsionków oraz przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'D', text: 'czas trwania jednego niepełnego cyklu pracy serca' }
    ],
    correctOptionId: 'A',
    explanation: 'Odstep RR: miedzy dwoma kolejnymi zalamkami R - jeden pelny cykl pracy serca. HR = 60/RR.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-149',
    text: 'Zespół QRS na krzywej EKG interpretujemy jako',
    options: [
      { id: 'A', text: 'depolaryzację mięśniówki przedsionków oraz przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'B', text: 'depolaryzację mięśnia komór' },
      { id: 'C', text: 'przewodzenie depolaryzacji przez węzeł przedsionkowo-komorowy i pęczek przedsionkowo-komorowy' },
      { id: 'D', text: 'czas trwania jednego pełnego cyklu pracy serca' }
    ],
    correctOptionId: 'B',
    explanation: 'Zespol QRS: depolaryzacja komor. Q - depolaryzacja przegrody, R - sciany bocznej, S - podstawy komor. Czas < 0.12 s.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-150',
    text: 'Prawidłowe miejsce podpięcia elektrody żółtej do pacjenta podczas pomiaru EKG to',
    options: [
      { id: 'A', text: 'prawa ręka' },
      { id: 'B', text: 'lewa goleń' },
      { id: 'C', text: 'prawa goleń' },
      { id: 'D', text: 'lewa ręka' }
    ],
    correctOptionId: 'D',
    explanation: 'Elektroda zolta - lewa reka. Mnemotechnika: slonce (zolty) - lewa reka.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-151',
    text: 'Prawidłowe miejsce podpięcia elektrody czerwonej do pacjenta podczas pomiaru EKG to',
    options: [
      { id: 'A', text: 'lewa goleń' },
      { id: 'B', text: 'prawa goleń' },
      { id: 'C', text: 'prawa ręka' },
      { id: 'D', text: 'lewa ręka' }
    ],
    correctOptionId: 'C',
    explanation: 'Elektroda czerwona - prawa reka. Mnemotechnika: czerwony = start = prawa (jak w wyscigu).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-152',
    text: 'Prawidłowe miejsce podpięcia elektrody zielonej do pacjenta podczas pomiaru EKG to',
    options: [
      { id: 'A', text: 'lewa ręka' },
      { id: 'B', text: 'lewa goleń' },
      { id: 'C', text: 'prawa ręka' },
      { id: 'D', text: 'prawa goleń' }
    ],
    correctOptionId: 'B',
    explanation: 'Elektroda zielona - lewa noga/golen. Mnemotechnika: trawa (zielona) = dol = lewa noga.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-153',
    text: 'Prawidłowe miejsce podpięcia elektrody czarnej do pacjenta podczas pomiaru EKG to',
    options: [
      { id: 'A', text: 'prawa goleń' },
      { id: 'B', text: 'lewa goleń' },
      { id: 'C', text: 'prawa ręka' },
      { id: 'D', text: 'lewa ręka' }
    ],
    correctOptionId: 'A',
    explanation: 'Elektroda czarna (uziemienie) - prawa noga/golen. Nie uczestniczy w rejestracji, tylko uziemia pacjenta.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-154',
    text: 'Prawidłowe podpięcie elektrody brązowej V4 do pacjenta podczas pomiaru EKG to',
    options: [
      { id: 'A', text: 'w lewym piątym międzyżebrzu w linii pachowej środkowej lewej' },
      { id: 'B', text: 'w lewym czwartym międzyżebrzu przy brzegu mostka' },
      { id: 'C', text: 'w lewym piątym międzyżebrzu w linii środkowo-obojczykowej lewej' },
      { id: 'D', text: 'w lewym piątym międzyżebrzu w linii pachowej przedniej lewej' }
    ],
    correctOptionId: 'C',
    explanation: 'V4 (brazowa): V miedzyzebrze w linii srodkowo-obojczykowej lewej. Na koniuszku serca.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-155',
    text: 'Prawidłowe podpięcie elektrody fioletowej V6 do pacjenta podczas pomiaru EKG to',
    options: [
      { id: 'A', text: 'w lewym piątym międzyżebrzu w linii pachowej przedniej lewej' },
      { id: 'B', text: 'w lewym piątym międzyżebrzu w linii środkowo-obojczykowej lewej' },
      { id: 'C', text: 'w lewym czwartym międzyżebrzu przy brzegu mostka' },
      { id: 'D', text: 'w lewym piątym międzyżebrzu w linii pachowej środkowej lewej' }
    ],
    correctOptionId: 'D',
    explanation: 'V6 (fioletowa): V miedzyzebrze w linii pachowej srodkowej lewej. Najbardziej na lewo z odprowadzen przedsercowych.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-156',
    text: 'Wg Korotkowa ciśnienie skurczowe (górne) odpowiada',
    options: [
      { id: 'A', text: 'fazie V' },
      { id: 'B', text: 'fazie II' },
      { id: 'C', text: 'fazie I' },
      { id: 'D', text: 'fazie IV' }
    ],
    correctOptionId: 'C',
    explanation: 'Metoda Korotkowa: cisnienie skurczowe = faza I (pojawienie sie pierwszych tonow). Krew zaczyna przeplywac przez scisnięta tętnice.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-157',
    text: 'Wg Korotkowa ciśnienie rozkurczowe (dolne) odpowiada',
    options: [
      { id: 'A', text: 'fazie I' },
      { id: 'B', text: 'fazie V' },
      { id: 'C', text: 'fazie III' },
      { id: 'D', text: 'fazie IV' }
    ],
    correctOptionId: 'B',
    explanation: 'Cisnienie rozkurczowe = faza V (zanikniecie tonow). Krew przeplywla swobodnie, bez turbulencji.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-158',
    text: 'Podczas pomiaru ciśnienia mankiet należy opróżniać z prędkością',
    options: [
      { id: 'A', text: '1 mmHg/sek' },
      { id: 'B', text: '5 mmHg/sek' },
      { id: 'C', text: '2 mmHg/sek' },
      { id: 'D', text: 'nie ma znaczenia prędkość opróżniania mankietu' }
    ],
    correctOptionId: 'C',
    explanation: 'Mankiet nalezy oproznic z predkoscia ok. 2-3 mmHg/uderzenie serca (ok. 2 mmHg/s). Zbyt szybko = bledy w pomiarze.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-159',
    text: 'Gdy podczas pomiaru ciśnienia mankiet opróżniany jest zbyt szybko to',
    options: [
      { id: 'A', text: 'nie ma znaczenia, czy mankiet zostanie dopełniony, czy nie' },
      { id: 'B', text: 'nie wolno go dopełniać, a badanie można powtórzyć po co najmniej 10 minutach' },
      { id: 'C', text: 'należy niezwłocznie dopełnić mankiet i dokończyć pomiar' },
      { id: 'D', text: 'nie wolno go dopełniać, a badanie można powtórzyć po co najmniej 3 minutach' }
    ],
    correctOptionId: 'D',
    explanation: 'Przy zbyt szybkim oproznianiu nie wolno dopelniac mankietu - trzeba calkowicie spuscic i powtorzyc pomiar po 1-2 min (zastoj zylny).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-160',
    text: 'Pulsoksymetria to metoda opierająca się na',
    options: [
      { id: 'A', text: 'zasadzie spektrofluorometrycznego pomiaru wysycenia tlenem hemoglobiny' },
      { id: 'B', text: 'zasadzie spektrofotometrycznego pomiaru wysycenia tlenem hemoglobiny' },
      { id: 'C', text: 'zasadzie spektroskopii fluorescencyjnej pomiaru wysycenia tlenem hemoglobiny' },
      { id: 'D', text: 'zasadzie fluorymetrii wysycenia tlenem hemoglobiny' }
    ],
    correctOptionId: 'B',
    explanation: 'Pulsoksymetria - metoda spektrofotometryczna. Mierzy absorbcje swiatla czerwonego i podczerwonego przez oksyhemoglobine i deoksyhemoglobine.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-161',
    text: 'Pulsoksymetr nie mierzy',
    options: [
      { id: 'A', text: 'saturacji' },
      { id: 'B', text: 'pulsu' },
      { id: 'C', text: 'pulsu i saturacji' },
      { id: 'D', text: 'tlenku węgla' }
    ],
    correctOptionId: 'D',
    explanation: 'Pulsoksymetr mierzy saturacje SpO2 i puls. NIE mierzy karboksyhemoglobiny (CO) - moze dawac falszywie wysokie wyniki przy zatruciu CO.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-s2-162',
    text: 'Podczas przeprowadzania wywiadu SAMPLE z pacjentem należy zapytać o',
    options: [
      { id: 'A', text: 'kontakt do rodziny, objawy, alergie, choroby przewlekłe, ostatni posiłek' },
      { id: 'B', text: 'temperaturę ciała, choroby przewlekłe, ostatni posiłek, ciśnienie krwi, objawy, alergie' },
      { id: 'C', text: 'objawy, alergie, przyjmowane leki, choroby przewlekłe, ostatni posiłek, okoliczności wypadku' },
      { id: 'D', text: 'ciśnienie krwi, objawy, alergie, kontakt do rodziny, temperaturę ciała' }
    ],
    correctOptionId: 'C',
    explanation: 'SAMPLE: Symptoms (objawy), Allergies (alergie), Medications (leki), Past history (choroby), Last meal (ostatni posilek), Events (okolicznosci zdarzenia).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-042',
    text: 'Substancja zawierająca stałe dipole nazywana jest',
    options: [
      { id: 'A', text: 'izolatorem' },
      { id: 'B', text: 'dielektrykiem' },
      { id: 'C', text: 'przewodnikiem drugiego stopnia' },
      { id: 'D', text: 'przewodnikiem pierwszego stopnia' }
    ],
    correctOptionId: 'B',
    explanation: 'Dielektryk to substancja zawierająca stałe dipole elektryczne (polarna) lub mogąca je indukować w polu elektrycznym. Nie przewodzi prądu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-045',
    text: 'Komórka elementarna to',
    options: [
      { id: 'A', text: 'szczególny przypadek stanu skupienia wody' },
      { id: 'B', text: 'powtarzająca się struktura geometryczna tworząca sieć w ciałach amorficznych' },
      { id: 'C', text: 'odmiana komórek macierzystych' },
      { id: 'D', text: 'powtarzająca się struktura geometryczna tworząca sieć w kryształach' }
    ],
    correctOptionId: 'D',
    explanation: 'Komórka elementarna to najmniejsza powtarzająca się jednostka struktury krystalicznej. Translacja komórki tworzy całą sieć przestrzenną kryształu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-046',
    text: 'Według postulatu Pauliego w atomie z wieloma elektronami',
    options: [
      { id: 'A', text: 'w stanie wzbudzonym atom emituje kwant promieniowania' },
      { id: 'B', text: 'dwa elektrony mają takie same wartości liczb kwantowych' },
      { id: 'C', text: 'dwa elektrony muszą różnić się co najmniej jedną liczbą kwantową' },
      { id: 'D', text: 'w stanie wzbudzonym wszystkie elektrony mają takie same wartości liczb kwantowych' }
    ],
    correctOptionId: 'C',
    explanation: 'Zakaz Pauliego: dwa elektrony w atomie muszą różnić się co najmniej jedną liczbą kwantową. W jednym stanie kwantowym może być max 1 elektron.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-049',
    text: 'Najwięcej ciepła człowiek oddaje do otoczenia przez',
    options: [
      { id: 'A', text: 'konwekcję' },
      { id: 'B', text: 'oddaje porównywalną ilość ciepła we wszystkich wymienionych procesach' },
      { id: 'C', text: 'wyparowanie wody' },
      { id: 'D', text: 'promieniowanie' }
    ],
    correctOptionId: 'D',
    explanation: 'W spoczynku człowiek traci najwięcej ciepła przez promieniowanie (ok. 60%). Przy wysiłku dominuje parowanie potu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-072',
    text: 'Cechą światła laserowego nie jest',
    options: [
      { id: 'A', text: 'zróżnicowanie energetyczne emitowanych fotonów' },
      { id: 'B', text: 'monochromatyczność' },
      { id: 'C', text: 'uporządkowanie fazowo przestrzenne' },
      { id: 'D', text: 'duża powierzchniowa gęstość mocy' }
    ],
    correctOptionId: 'A',
    explanation: 'Laser: monochromatyczny (jedna długość fali), spójny (uporządkowanie fazowe), kierunkowy, duża gęstość mocy. NIE ma zróżnicowania energetycznego fotonów.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-076',
    text: 'W przewodnikach szerokość strefy wzbronionej jest',
    options: [
      { id: 'A', text: 'mniejsza niż 2 eV' },
      { id: 'B', text: 'równa zero' },
      { id: 'C', text: 'mniejsza niż 2 V' },
      { id: 'D', text: 'większa niż 2 eV' }
    ],
    correctOptionId: 'B',
    explanation: 'W przewodnikach (metalach) strefa wzbroniona praktycznie nie istnieje (= 0). Pasmo przewodnictwa i walencyjne się nakładają.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-080',
    text: 'O wartości przenikalności dielektrycznej decyduje',
    options: [
      { id: 'A', text: 'rodzaj i stężenie ładunków swobodnych' },
      { id: 'B', text: 'rozkład przestrzenny oraz zdolność do przesuwania się ładunków' },
      { id: 'C', text: 'egzaltacja refrakcji molekularnej' },
      { id: 'D', text: 'stężenie ładunków swobodnych' }
    ],
    correctOptionId: 'B',
    explanation: 'Przenikalność dielektryczna zależy od rozkładu przestrzennego ładunków związanych i ich zdolności do przesuwania się w polu elektrycznym (polaryzacji).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-089',
    text: 'O wartości przewodności właściwej (konduktywności) decyduje',
    options: [
      { id: 'A', text: 'rodzaj i stężenie ładunków swobodnych' },
      { id: 'B', text: 'stężenie ładunków swobodnych' },
      { id: 'C', text: 'rozkład przestrzenny ładunków' },
      { id: 'D', text: 'rozkład przestrzenny oraz zdolność do przesuwania się ładunków' }
    ],
    correctOptionId: 'A',
    explanation: 'Przewodność właściwa sigma zależy od rodzaju i stężenia nośników ładunku (elektronów, jonów) oraz ich ruchliwości.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-095',
    text: 'Proces transportu ciepła na zasadzie unoszenia ciepła za pośrednictwem poruszającej się cieczy lub gazu nazywa się:',
    options: [
      { id: 'A', text: 'konwekcją ciepła' },
      { id: 'B', text: 'promieniowaniem' },
      { id: 'C', text: 'konduktywnością ciepła' },
      { id: 'D', text: 'przewodzeniem ciepła' }
    ],
    correctOptionId: 'A',
    explanation: 'Konwekcja to transport ciepła przez ruch masy płynu. Może być naturalna (różnica gęstości) lub wymuszona (wentylator).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-099',
    text: 'W danym ośrodku długość fali:',
    options: [
      { id: 'A', text: 'jest odwrotnie proporcjonalne do jej prędkości' },
      { id: 'B', text: 'nie zależy od częstotliwości fali ani od jej prędkości w danym ośrodku' },
      { id: 'C', text: 'jest proporcjonalna do jej częstotliwości' },
      { id: 'D', text: 'jest odwrotnie proporcjonalna do jej częstotliwości' }
    ],
    correctOptionId: 'D',
    explanation: 'Lambda = v/f. Długość fali odwrotnie proporcjonalna do częstotliwości. Im wyższa częstotliwość, tym krótsza fala.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-106',
    text: 'W teorii pasmowej pojęcie strefa wzbroniona oznacza:',
    options: [
      { id: 'A', text: 'minimalną energię, jaką musi uzyskać neutron aby był nośnikiem swobodnym' },
      { id: 'B', text: 'obszar w przestrzeni atomu, w którym nie występują swobodne elektrony' },
      { id: 'C', text: 'minimalną energię, jaką musi uzyskać proton aby ten był nośnikiem swobodnym' },
      { id: 'D', text: 'minimalną energię, jaką musi uzyskać elektron walencyjny aby był nośnikiem swobodnym' }
    ],
    correctOptionId: 'D',
    explanation: 'Strefa wzbroniona to minimalna energia potrzebna do przejścia elektronu z pasma walencyjnego do pasma przewodnictwa.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-116',
    text: 'Przerwa wzbroniona dla półprzewodników jest',
    options: [
      { id: 'A', text: 'większa niż 2 ev' },
      { id: 'B', text: 'równa zero' },
      { id: 'C', text: 'zależna od temperatury ciśnienia' },
      { id: 'D', text: 'większa niż zero a mniejsza niż 2 eV' }
    ],
    correctOptionId: 'D',
    explanation: 'Półprzewodniki: przerwa wzbroniona 0 < E_g < 2 eV. Krzem: 1.1 eV, german: 0.7 eV. Izolatory: > 2-3 eV.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-117',
    text: 'Wskaż prawidłową kolejność wartości energii przejść w cząsteczce, zaczynając od najmniejszej',
    options: [
      { id: 'A', text: 'rotacyjne; elektronowe; oscylacyjne' },
      { id: 'B', text: 'rotacyjne; oscylacyjne; elektronowe' },
      { id: 'C', text: 'elektronowe; oscylacyjne; rotacyjne' },
      { id: 'D', text: 'oscylacyjne; elektronowe; rotacyjne' }
    ],
    correctOptionId: 'B',
    explanation: 'Energie przejść: rotacyjne (meV) < oscylacyjne (0.1 eV) < elektronowe (eV). Najmniejsze = rotacyjne.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-121',
    text: 'W półprzewodnikach szerokość strefy wzbronionej jest',
    options: [
      { id: 'A', text: 'większa niż 2V' },
      { id: 'B', text: 'równa zero' },
      { id: 'C', text: 'mniejsza niż 2 eV' },
      { id: 'D', text: 'większa niż 2 eV' }
    ],
    correctOptionId: 'C',
    explanation: 'Półprzewodniki: przerwa wzbroniona mniejsza niż 2 eV (typowo 0.5-1.5 eV). Przewodniki: 0. Izolatory: > 2-3 eV.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-135',
    text: 'Polaryzacja elektronowa pod wpływem zewnętrznego pola elektrycznego polega na:',
    options: [
      { id: 'A', text: 'przesunięciu jonów w komórce' },
      { id: 'B', text: 'przesunięciu środka geometrycznego powłok elektronowych względem dodatniego ładunku jądra' },
      { id: 'C', text: 'przesunięciu zdeformowanych atomów tworzących cząsteczkę' },
      { id: 'D', text: 'wzbudzeniu elektrony, czemu towarzyszy emisja kwantu promieniowania' }
    ],
    correctOptionId: 'B',
    explanation: 'Polaryzacja elektronowa: przesunięcie środka chmury elektronowej względem jądra w polu elektrycznym. Powstaje indukowany dipol.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-147',
    text: 'W definicji efektywnego równoważnika dawki: indeks T oznacza określoną tkankę lub narząd, a symbol W oznacza T',
    options: [
      { id: 'A', text: 'moc promieniowania w tkance T' },
      { id: 'B', text: 'energię promieniowania w tkance T' },
      { id: 'C', text: 'współczynnik wagowy związany w prawdopodobieństwem pochłonięcia przez tkankę T dawki H T' },
      { id: 'D', text: 'współczynnik wagowy związany z prawdopodobieństwem wystąpienia skutków napromieniowania tkanki T' }
    ],
    correctOptionId: 'D',
    explanation: 'Współczynnik w_T to wagowy współczynnik tkankowy - związany z prawdopodobieństwem wystąpienia skutków stochastycznych w danej tkance.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-166',
    text: 'Gęstość prawdopodobieństwa znalezienia się elektronów między jądrami obu atomów jest największa w przypadku wiązania',
    options: [
      { id: 'A', text: 'metalicznego' },
      { id: 'B', text: 'jonowego' },
      { id: 'C', text: 'kowalencyjnego wiążącego' },
      { id: 'D', text: 'kowalencyjnego antywiążącego' }
    ],
    correctOptionId: 'C',
    explanation: 'Wiązanie kowalencyjne wiążące: duża gęstość elektronowa między jądrami. Wiążące = obniżenie energii, antywiążące = podwyższenie.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-174',
    text: 'Oddziaływanie van der Waalsa ma charakter',
    options: [
      { id: 'A', text: 'grawitacyjny' },
      { id: 'B', text: 'jądrowy' },
      { id: 'C', text: 'żadna odpowiedź nie jest prawidłowa' },
      { id: 'D', text: 'elektryczny' }
    ],
    correctOptionId: 'D',
    explanation: 'Siły van der Waalsa mają charakter elektryczny - wynikają z oddziaływań dipol-dipol, dipol-indukcja, dyspersyjnych (fluktuacje ładunku).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-182',
    text: 'Substancja, której właściwości fizyczne zmieniają się w sposób ciągły podczas przemiany fazowej jest:',
    options: [
      { id: 'A', text: 'gazem' },
      { id: 'B', text: 'ciałem stałym' },
      { id: 'C', text: 'kryształem' },
      { id: 'D', text: 'ciałem amorficznym' }
    ],
    correctOptionId: 'D',
    explanation: 'Ciało amorficzne (szkło): właściwości zmieniają się ciągle przy przemianie fazowej. Brak wyraźnej temperatury topnienia.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-208',
    text: 'Co nazywamy dyspersją przenikalności dielektrycznej tkanek',
    options: [
      { id: 'A', text: 'zależność przenikalności od częstotliwości pola magnetycznego' },
      { id: 'B', text: 'zależność przenikalności od natężenia pola magnetycznego' },
      { id: 'C', text: 'zależność przenikalności od natężenia pola elektrycznego' },
      { id: 'D', text: 'zależność przenikalności od częstotliwości pola elektrycznego' }
    ],
    correctOptionId: 'D',
    explanation: 'Dyspersja dielektryczna: zależność przenikalności od częstotliwości pola elektrycznego. W tkankach występują dyspersje alfa, beta, gamma.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-224',
    text: 'Kruchy kryształ, na ogół przeźroczysty, źle przewodzący prąd w niskich temperaturach jest kryształem, w którym dominują wiązania',
    options: [
      { id: 'A', text: 'jonowe' },
      { id: 'B', text: 'kowalencyjne' },
      { id: 'C', text: 'van der Waalsa' },
      { id: 'D', text: 'metaliczne' }
    ],
    correctOptionId: 'A',
    explanation: 'Krysztaly jonowe: kruche, przezroczyste, izolatory w niskich temperaturach. Wiazanie jonowe: elektrostatyczne przyciaganie kationow i anionow (np. NaCl).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-230',
    text: 'Fala elektromagnetyczna jest falą',
    options: [
      { id: 'A', text: 'poprzeczną, nie może rozchodzić się w próżni' },
      { id: 'B', text: 'poprzeczną, może rozchodzić się w próżni z maksymalną, obserwowalną prędkością' },
      { id: 'C', text: 'podłużną, może rozchodzić się w ciałach przezroczystych' },
      { id: 'D', text: 'podłużną, może rozchodzić się w próżni z maksymalną, obserwowalną prędkością' }
    ],
    correctOptionId: 'B',
    explanation: 'Fala EM jest fala poprzeczna (E i B prostopadle do kierunku propagacji). Moze rozchodzic sie w prozni z predkoscia c = 3*10^8 m/s.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-232',
    text: 'W półprzewodnikach domieszkowanych typu p',
    options: [
      { id: 'A', text: 'domieszka przyjmuje elektron z pasma walencyjnego' },
      { id: 'B', text: 'nośnikami większościowymi są atomy domieszki' },
      { id: 'C', text: 'domieszka przyjmuje dziurę z pasma walencyjnego' },
      { id: 'D', text: 'nośnikami większościowymi są elektrony' }
    ],
    correctOptionId: 'A',
    explanation: 'Polprzewodnik typu p: domieszka akceptorowa (np. bor w krzemie) przyjmuje elektron z pasma walencyjnego, tworzac dziure. Nosniki wiekszosciowe: dziury.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-236',
    text: 'Zaznacz prawidłową odpowiedź odnośnie rodzajów energii wzbudzeń w cząsteczce:',
    options: [
      { id: 'A', text: 'ΔE <<ΔE <<ΔE el osc rot' },
      { id: 'B', text: 'widmo energii elektronów jest ciągłe' },
      { id: 'C', text: 'energia wzbudzenia oscylacyjnego jest dużo większa od energii wzbudzenia elektronowego' },
      { id: 'D', text: 'ΔE >>ΔE >>ΔE el osc rot' }
    ],
    correctOptionId: 'D',
    explanation: 'Energie przejsc: elektronowe >> oscylacyjne >> rotacyjne. Typowo: E_el ~ eV, E_osc ~ 0.1 eV, E_rot ~ 0.001 eV.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-241',
    text: 'Krzywa przedstawiona na załączonym wykresie opisuje zależność',
    imageUrl: '/images/biofizyka/biofiz-w5-241.png',
    options: [
      { id: 'A', text: 'częstotliwości jako funkcji przenikalności dielektrycznej substancji' },
      { id: 'B', text: 'przewodności elektrycznej substancji jako funkcji częstotliwości' },
      { id: 'C', text: 'przenikalności dielektrycznej substancji jako funkcji częstotliwości' },
      { id: 'D', text: 'częstotliwości jako funkcji przewodności elektrycznej substancji' }
    ],
    correctOptionId: 'C',
    explanation: 'Dyspersja dielektryczna: przenikalnosc dielektryczna maleje ze wzrostem czestotliwosci (dipole nie nadazaja za zmianami pola). Krzywa relaksacyjna.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-242',
    text: 'W polach elektromagnetycznych o niskich częstotliwościach oddziałujących na materiał biologiczny',
    options: [
      { id: 'A', text: 'przenikalność dielektryczna ma wysoką wartość, pole elektryczne nie wnika do komórek' },
      { id: 'B', text: 'przenikalność dielektryczna jest stała, pole elektryczne przenika przez komórki' },
      { id: 'C', text: 'przenikalność dielektryczna ma niską wartość, pole elektryczne nie wnika do komórek' },
      { id: 'D', text: 'przenikalność dielektryczna ma niską wartość, pole elektryczne przenika przez komórki' }
    ],
    correctOptionId: 'A',
    explanation: 'Przy niskich czestotliwosciach: przenikalnosc dielektryczna wysoka (dipole nadazaja za polem), pole elektryczne przenika przez tkanki, tlumieniu ulega pole magnetyczne.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-248',
    text: 'Długość wiązania r jest odległością dla której ∩',
    options: [
      { id: 'A', text: 'energia potencjalna wynosi zero' },
      { id: 'B', text: 'energia potencjalna cząsteczki przyjmuje wartość maksymalną' },
      { id: 'C', text: 'żadna odpowiedź nie jest prawidłowa' },
      { id: 'D', text: 'energia potencjalna cząsteczki przyjmuje wartość minimalną' }
    ],
    correctOptionId: 'D',
    explanation: 'Dlugosc wiazania r_0 to odleglosc, dla ktorej energia potencjalna jest minimalna (minimum krzywej Morse\'a lub Lennarda-Jonesa). Stan rownowagi czasteczki.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-251',
    text: 'Z zależności siły międzyatomowej F od odległości r pomiędzy atomami (wykres) można stwierdzić, że w miarę zbliżania się do atomów do siebie siły',
    imageUrl: '/images/biofizyka/biofiz-w5-251.png',
    options: [
      { id: 'A', text: 'odpychające maleją i przechodzą w siły przyciągające, które powoli rosną' },
      { id: 'B', text: 'przyciągające maleją i przechodzą w siły odpychające które powoli rosną' },
      { id: 'C', text: 'odpychające rosną, potem maleją i przechodzą w siły przyciągające' },
      { id: 'D', text: 'przyciągające rosną, potem maleją i przechodzą w siły odpychające' }
    ],
    correctOptionId: 'D',
    explanation: 'Sily miedzyatomowe: przy malych odleglosciach dominuja sily odpychania (szybko malejace), przy wiekszych - sily przyciagania. Rownowaga przy r = r_0.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-263',
    text: 'W wiązaniu van der Waalsa zasięg sił odpychania jest',
    options: [
      { id: 'A', text: 'jest to wiązanie w którym występują tylko siły przyciągające' },
      { id: 'B', text: 'znacznie dłuższy aniżeli sił przyciągania' },
      { id: 'C', text: 'jest to wiązanie, w którym występują tylko siły odpychające' },
      { id: 'D', text: 'znacznie krótszy aniżeli sił przyciągania' }
    ],
    correctOptionId: 'D',
    explanation: 'W wiazaniu van der Waalsa sily odpychania maja znacznie krotszy zasieg niz sily przyciagania. Odpychanie dominuje przy malych odleglosciach (nakladanie powlok elektronowych).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-275',
    text: 'Zależność przewodności i przenikalności dielektrycznej od częstotliwości pola elektromagnetycznego jest nazywana',
    options: [
      { id: 'A', text: 'prawem Lamberta-Beera' },
      { id: 'B', text: 'polaryzacją orientacyjną' },
      { id: 'C', text: 'polaryzacją deformacyjną' },
      { id: 'D', text: 'dyspersją' }
    ],
    correctOptionId: 'D',
    explanation: 'Dyspersja: zaleznosc wielkosci od czestotliwosci. Dyspersja dielektryczna: przenikalnosc i przewodnosc zaleza od czestotliwosci pola elektrycznego.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-279',
    text: 'Przejście elektronu z powłoki 3s1 atomu sodu na powłokę 3s2p5 atomu chloru',
    options: [
      { id: 'A', text: 'tworzy wiązanie jonowe' },
      { id: 'B', text: 'tworzy wiązanie kowalencyjne' },
      { id: 'C', text: 'tworzy wiązanie koordynacyjne' },
      { id: 'D', text: 'jest niezgodne z zasadą Pauliego' }
    ],
    correctOptionId: 'A',
    explanation: 'Sod oddaje elektron chlorowi - powstaja jony Na+ i Cl- zwiazane elektrostatycznie. To typowe wiazanie jonowe (NaCl - sol kuchenna).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-292',
    text: 'Funkcje stanu to:',
    options: [
      { id: 'A', text: 'praca, entalpia, entropia' },
      { id: 'B', text: 'ciepło, praca, entropia' },
      { id: 'C', text: 'entalpia, entropia, energia swobodna' },
      { id: 'D', text: 'energia wewnętrzna, praca, ciepło' }
    ],
    correctOptionId: 'C',
    explanation: 'Funkcje stanu: U (energia wew.), H (entalpia), S (entropia), G (ent. swobodna), F (en. swobodna), mu (pot. chem.). Cieplo i praca NIE sa funkcjami stanu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-295',
    text: 'Zasada Prigogine’a jest określona przez stwierdzenie:',
    options: [
      { id: 'A', text: 'w stanie równowagi entropia przyjmuje wartość maksymalną, a szybkość tworzenia się entropii jest równa zero' },
      { id: 'B', text: 'w stanie stacjonarnym funkcje termodynamiczne układu zachowują stałą wartość w czasie (entropia, energia oraz entalpia swobodna nie ulegają zmianie)' },
      { id: 'C', text: 'w stanie stacjonarnym szybkość tworzenia się entropii jest stała i przyjmuje wartość minimalną' },
      { id: 'D', text: 'szybkość tworzenia się entropii w układzie nie może być ujemna: jest zerem dla procesów odwracalnych, a dodatnia dla procesów nieodwracalnych' }
    ],
    correctOptionId: 'C',
    explanation: 'Zasada Prigogine\'a (twierdzenie o minimum produkcji entropii): w stanie stacjonarnym szybkosc tworzenia entropii jest minimalna (ale niezerowa).',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-296',
    text: 'W odwracalnym procesie izotermiczno-izobarycznym wykonanie pracy nieobjętościowej przez układ jest równe ubytkowi:',
    options: [
      { id: 'A', text: 'entalpii swobodnej' },
      { id: 'B', text: 'entropii' },
      { id: 'C', text: 'energii swobodnej' },
      { id: 'D', text: 'energii wewnętrznej' }
    ],
    correctOptionId: 'A',
    explanation: 'W procesie izotermiczno-izobarycznym (T,p=const) maksymalna praca nieobjętosciowa rowna jest zmianie entalpii swobodnej Gibbsa: W_max = -delta_G.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-298',
    text: 'Termodynamiczny układ zamknięty:',
    options: [
      { id: 'A', text: 'może wymieniać zarówno energię jak i materię z otoczeniem' },
      { id: 'B', text: 'może wymieniać materię z otoczeniem, nie wymienia energii' },
      { id: 'C', text: 'może wymieniać energię z otoczeniem, nie wymienia materii' },
      { id: 'D', text: 'nie może wymieniać ani materii, ani energii z otoczeniem' }
    ],
    correctOptionId: 'C',
    explanation: 'Uklad zamkniety: moze wymieniac energie (cieplo, prace) z otoczeniem, ale nie moze wymieniac materii. Masa ukladu jest stala.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-304',
    text: 'Definicja entropii Boltzmanna wyraża się wzorem S=klnW, gdzie k oznacza stałą Boltzmanna, a W jest:',
    options: [
      { id: 'A', text: 'liczbą stanów makroskopowych w jakich może znajdować się dany układ' },
      { id: 'B', text: 'ilorazem energii swobodnej układu i czasu' },
      { id: 'C', text: 'prawdopodobieństwem termodynamicznym' },
      { id: 'D', text: 'pracą wykonaną przez układ' }
    ],
    correctOptionId: 'C',
    explanation: 'Wzor Boltzmanna: S = k*ln(W). W to prawdopodobienstwo termodynamiczne - liczba mikrostanow odpowiadajacych danemu makrostanowi ukladu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-307',
    text: 'Parametry stanu to',
    options: [
      { id: 'A', text: 'potencjał chemiczny, entalpia, entropia' },
      { id: 'B', text: 'ciepło, temperatura, entropia' },
      { id: 'C', text: 'entalpia, entropia, temperatura' },
      { id: 'D', text: 'ciśnienie, temperatura, ilość moli' }
    ],
    correctOptionId: 'D',
    explanation: 'Parametry stanu: cisnienie p, temperatura T, objetosc V, ilosc moli n. Jednoznacznie okreslaja stan ukladu. Entalpia, entropia - to funkcje stanu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-308',
    text: 'Funkcją stanu nie jest',
    options: [
      { id: 'A', text: 'entropia' },
      { id: 'B', text: 'energia swobodna' },
      { id: 'C', text: 'energia wewnętrzna' },
      { id: 'D', text: 'ciepło' }
    ],
    correctOptionId: 'D',
    explanation: 'Cieplo NIE jest funkcja stanu - zalezy od drogi przemiany. Funkcje stanu: U, H, S, G, F - zaleza tylko od stanu poczatkowego i koncowego.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-310',
    text: 'Która z wymienionych wielkości fizycznych nie jest funkcją stanu?',
    options: [
      { id: 'A', text: 'potencjał chemiczny' },
      { id: 'B', text: 'entalpia swobodna' },
      { id: 'C', text: 'praca' },
      { id: 'D', text: 'energia wewnętrzna' }
    ],
    correctOptionId: 'C',
    explanation: 'Praca NIE jest funkcja stanu - zalezy od drogi przemiany. Potencjal chemiczny, entalpia swobodna, energia wewnetrzna - sa funkcjami stanu.',
    topic: 'S-2',
  },
  {
    id: 'biofiz-w5-313',
    text: 'Potencjał termodynamiczny Gibbsa (G) ma postać (S - entropia, H - entalpia, T - temperatura)',
    options: [
      { id: 'A', text: 'G = H + TS' },
      { id: 'B', text: 'G = S + TH' },
      { id: 'C', text: 'G = S – TH' },
      { id: 'D', text: 'G = H – TS' }
    ],
    correctOptionId: 'D',
    explanation: 'Entalpia swobodna Gibbsa: G = H - TS. Kriterium samorzutnosci: dG < 0 (przy T,p = const). W rownowadze dG = 0.',
    topic: 'S-2',
  }
];

// S-3: 38 pytań
export const BIOFIZ_S3_QUESTIONS: Question[] = [
  {
    id: 'biofiz-s3-001',
    text: 'Wysokość dźwięku związana jest z',
    options: [
      { id: 'A', text: 'struktura widmową' },
      { id: 'B', text: 'natężeniem' },
      { id: 'C', text: 'barwą' },
      { id: 'D', text: 'częstotliwością' }
    ],
    correctOptionId: 'D',
    explanation: 'Wysokosc dzwieku (cecha psychologiczna) jest zwiazana z czestotliwoscia (cecha fizyczna). Im wyzsza czestotliwosc, tym wyzszy ton. Zakres slyszalny: 16 Hz - 20 kHz.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-002',
    text: 'Cechy fizyczne dźwięku to',
    options: [
      { id: 'A', text: 'wysokość, głośność' },
      { id: 'B', text: 'struktura widmowa, natężenie dźwięku' },
      { id: 'C', text: 'natężenie dźwięku, częstotliwość, barwa' },
      { id: 'D', text: 'częstotliwość, natężenie, głośność' }
    ],
    correctOptionId: 'B',
    explanation: 'Fizyczne cechy dzwieku to: natezenie (W/m^2), czestotliwosc (Hz), struktura widmowa (harmoniczne). Wysokosc, glosnosc i barwa to cechy psychologiczne - subiektywne wrazenia sluchowe.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-003',
    text: 'Częstotliwości, których ucho ludzkie nie słyszy mieszczą się w zakresie',
    options: [
      { id: 'A', text: 'Od 20 Hz do 20 kHz' },
      { id: 'B', text: 'Powyżej 20 kHz' },
      { id: 'C', text: 'Od 20 Hz do 16 kHz' },
      { id: 'D', text: 'Od 16 Hz do 20 kHz' }
    ],
    correctOptionId: 'B',
    explanation: 'Ucho ludzkie nie slyszy czestotliwosci powyzej 20 kHz (ultradzwieki) i ponizej 16-20 Hz (infradzwieki). Zakres slyszalny to ok. 16 Hz - 20 kHz.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-004',
    text: 'Cechami psychologicznymi dźwięku są',
    options: [
      { id: 'A', text: 'częstotliwość, natężenie, głośność' },
      { id: 'B', text: 'natężenie dźwięku, częstotliwość, barwa' },
      { id: 'C', text: 'struktura widmowa, natężenie dźwięku' },
      { id: 'D', text: 'wysokość, głośność' }
    ],
    correctOptionId: 'D',
    explanation: 'Cechy psychologiczne dzwieku to: wysokosc, glosnosc, barwa. Struktura widmowa i natezenie dzwieku to cechy fizyczne, mierzalne obiektywnie przyrządami.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-005',
    text: 'Jednostką natężenia dźwięku jest',
    options: [
      { id: 'A', text: 'Hz' },
      { id: 'B', text: 'Bel' },
      { id: 'C', text: 'dB' },
      { id: 'D', text: 'W/m2' }
    ],
    correctOptionId: 'D',
    explanation: 'Natezenie dzwieku mierzymy w W/m^2 (watach na metr kwadratowy) - to moc akustyczna przypadajaca na jednostke powierzchni. dB to jednostka poziomu natezenia.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-006',
    text: 'Krzywe izofoniczne to',
    options: [
      { id: 'A', text: 'krzywe jednakowego poziomu głośności' },
      { id: 'B', text: 'krzywe jednakowego poziomu natężenia dźwięku' },
      { id: 'C', text: 'krzywe o jednakowej częstotliwości' },
      { id: 'D', text: 'krzywe o jednakowym natężeniu dźwięku' }
    ],
    correctOptionId: 'A',
    explanation: 'Krzywe izofoniczne (rownej glosnosci) laczą punkty o tym samym subiektywnym wrazeniu glosnosci przy roznych czestotliwosciach i natezeniach. Ucho ma rozna czulosc dla roznych czestotliwosci.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-007',
    text: 'Jednostką poziomu głośności dźwięku jest',
    options: [
      { id: 'A', text: 'dB' },
      { id: 'B', text: 'son' },
      { id: 'C', text: 'fon' },
      { id: 'D', text: 'Hz' }
    ],
    correctOptionId: 'C',
    explanation: 'Glosnosc (subiektywne odczucie) mierzymy w fonach.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-008',
    text: 'Jednostką poziomu głośności jest',
    options: [
      { id: 'A', text: 'fon' },
      { id: 'B', text: 'dB' },
      { id: 'C', text: 'Hz' },
      { id: 'D', text: 'son' }
    ],
    correctOptionId: 'A',
    explanation: 'Poziom glosnosci mierzymy w fonach. 1 fon = poziom glosnosci rownowazny tonowi 1 kHz o danym poziomie natezenia w dB. Glosnosc w fonach = poziom natezenia w dB dla tonu 1 kHz.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-009',
    text: 'Prędkość dźwięku jest największa w',
    options: [
      { id: 'A', text: 'w sprężonym powietrzu' },
      { id: 'B', text: 'w cieczach' },
      { id: 'C', text: 'w ciałach stałych' },
      { id: 'D', text: 'w powietrzu' }
    ],
    correctOptionId: 'C',
    explanation: 'Predkosc dzwieku jest najwieksza w cialach stalych (np. stal ~5000 m/s), mniejsza w cieczach (~1500 m/s w wodzie), najmniejsza w gazach (~340 m/s w powietrzu). Sztywniejszy osrodek = szybszy dzwiek.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-010',
    text: 'Decybel jest jednostką',
    options: [
      { id: 'A', text: 'ciśnienia akustycznego' },
      { id: 'B', text: 'barwy dźwięku' },
      { id: 'C', text: 'natężenia dźwięku' },
      { id: 'D', text: 'poziomu natężenia dźwięku' }
    ],
    correctOptionId: 'D',
    explanation: 'Decybel (dB) to jednostka poziomu natezenia dzwieku: L = 10*log(I/I_0), gdzie I_0 = 10^-12 W/m^2 (prog slyszalnosci). To skala logarytmiczna, nie liniowa.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-012',
    text: 'Jeden dB równa się',
    options: [
      { id: 'A', text: '100 B' },
      { id: 'B', text: '0,1 B' },
      { id: 'C', text: '0,01 B' },
      { id: 'D', text: '10 B' }
    ],
    correctOptionId: 'B',
    explanation: '1 decybel (dB) = 0.1 bela (B). Bel to zbyt duza jednostka do praktycznego uzycia, dlatego stosuje sie decybele. 10 dB = 1 B.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-013',
    text: 'Fale ultradźwiękowe padając na ruchome struktury biologiczne ulegają odbiciu lub rozproszeniu i zmieniają swoją',
    options: [
      { id: 'A', text: 'częstotliwość' },
      { id: 'B', text: 'gęstość' },
      { id: 'C', text: 'prędkość' },
      { id: 'D', text: 'ciśnienie akustyczne' }
    ],
    correctOptionId: 'A',
    explanation: 'Efekt Dopplera: fala odbita od ruchomej struktury zmienia czestotliwosc. Jesli struktura zbliza sie, czestotliwosc rosnie; jesli oddala, maleje. Podstawa USG Doppler.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-014',
    text: 'Biorąc pod uwagę długości kosteczek słuchowych oraz różne powierzchnie błony okienka owalnego i bębenka przyjmuje się,że wzmocnienie dźwięku w uchu środkowym jest',
    options: [
      { id: 'A', text: 'około 20 krotne' },
      { id: 'B', text: 'około 5 krotne' },
      { id: 'C', text: 'około 25 krotne' },
      { id: 'D', text: 'około 10 krotne' }
    ],
    correctOptionId: 'A',
    explanation: 'Uklad kosteczek sluchowych i stosunek powierzchni blony bebenkowej do okienka owalnego daje wzmocnienie ok. 20-22 razy. Konieczne do dopasowania impedancji powietrze-plyny ucha wewnetrznego.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-015',
    text: 'Który z parametrów charakteryzujących ultradźwięki nie ulega zmianie podczas przejścia przez tkanki i narządy',
    options: [
      { id: 'A', text: 'prędkość' },
      { id: 'B', text: 'częstotliwość' },
      { id: 'C', text: 'ciśnienie akustyczne' },
      { id: 'D', text: 'długość fali' }
    ],
    correctOptionId: 'B',
    explanation: 'Przy przejsciu USG przez rozne tkanki czestotliwosc pozostaje stala (okreslona przez zrodlo). Zmienia sie predkosc, dlugosc fali i cisnienie akustyczne (tlumienie).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-016',
    text: 'Fizyczne cechy dźwięku to',
    options: [
      { id: 'A', text: 'natężenie' },
      { id: 'B', text: 'częstotliwość' },
      { id: 'C', text: 'głośność' },
      { id: 'D', text: 'A i B prawidłowe' }
    ],
    correctOptionId: 'D',
    explanation: 'Fizyczne cechy dzwieku to przede wszystkim czestotliwosc (Hz), natezenie (W/m^2) i struktura widmowa. Wysokosc i glosnosc to cechy psychologiczne.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-s3-017',
    text: 'Gdy wiązka ultradźwięków pada na granicę ośrodków pod kątem różnym od kąta prostego i prędkość fali zmienia się na granicy ośrodków to takie zjawisko nazywamy',
    options: [
      { id: 'A', text: 'załamanie fali' },
      { id: 'B', text: 'ugięcie fali' },
      { id: 'C', text: 'rozproszenie fali' },
      { id: 'D', text: 'odbicie fali' }
    ],
    correctOptionId: 'A',
    explanation: 'Gdy fala pada ukosnie na granice osrodkow o roznych predkosciach, zachodzi zalamanie (refraction) - zmiana kierunku propagacji zgodnie z prawem Snella. Odbicie zachodzi tez, ale to osobne zjawisko.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-001',
    text: 'Źródłem pola magnetycznego mogą być',
    options: [
      { id: 'A', text: 'nieruchome ładunki i prądy płynące w przewodnikach' },
      { id: 'B', text: 'elektromagnesy i ładunki przeciwnego znaku rozmieszczone na okładkach kondensatora' },
      { id: 'C', text: 'magnesy i zwoje przez które przepływa prąd elektryczny' },
      { id: 'D', text: 'magnesy, nieruchome ładunki i prądy elektryczne' }
    ],
    correctOptionId: 'C',
    explanation: 'Zrodla pola magnetycznego: magnesy trwale i prady elektryczne (w tym elektromagnesy - zwoje z pradem). Nieruchome ladunki tworza tylko pole elektryczne.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-057',
    text: 'Cechą fizyczną dźwięku jest',
    options: [
      { id: 'A', text: 'wysokość' },
      { id: 'B', text: 'struktura widmowa' },
      { id: 'C', text: 'głośność' },
      { id: 'D', text: 'barwa' }
    ],
    correctOptionId: 'B',
    explanation: 'Cechy fizyczne dźwięku: częstotliwość, amplituda, struktura widmowa. Psychologiczne: wysokość, głośność, barwa.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-085',
    text: 'Cechą psychologiczną dźwięku nie jest',
    options: [
      { id: 'A', text: 'głośność' },
      { id: 'B', text: 'struktura widmowa' },
      { id: 'C', text: 'wysokość' },
      { id: 'D', text: 'barwa' }
    ],
    correctOptionId: 'B',
    explanation: 'Struktura widmowa to cecha FIZYCZNA dźwięku. Cechy psychologiczne: wysokość, głośność, barwa (subiektywne odczucie).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-109',
    text: 'Wzmocnienie dźwięku w uchu odbywa się poprzez:',
    options: [
      { id: 'A', text: 'tylko przez mechanizm dźwigni układu kosteczek słuchowych' },
      { id: 'B', text: 'budowę anatomiczną małżowiny usznej' },
      { id: 'C', text: 'dźwignię układu kosteczek słuchowych i różnicę powierzchni okienka owalnego i błony bębenkowej' },
      { id: 'D', text: 'tylko poprzez różnicę rozmiaru powierzchni okienka owalnego i błony bębenkowej' }
    ],
    correctOptionId: 'C',
    explanation: 'Wzmocnienie w uchu środkowym: dźwignia kosteczek (ok. 1.3x) + różnica powierzchni błon (ok. 17x). Łącznie ok. 22x.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-111',
    text: 'Zdolność rozdzielcza w USG:',
    options: [
      { id: 'A', text: 'jest proporcjonalna do długości fali' },
      { id: 'B', text: 'jest proporcjonalna do częstotliwości fali' },
      { id: 'C', text: 'jest proporcjonalna zarówno do długości jak i częstotliwości fali' },
      { id: 'D', text: 'nie zależy od częstotliwości i długości fali' }
    ],
    correctOptionId: 'B',
    explanation: 'Zdolność rozdzielcza USG proporcjonalna do częstotliwości (odwrotnie proporcjonalna do długości fali). Wyższa f = lepsza rozdzielczość, ale mniejsza penetracja.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-153',
    text: 'Według prawa Webera-Fechnera najmniejszy zauważalny przyrost bodźca jest proporcjonalny do wartości bodźca już działającego. Prawo to jest spełnione',
    options: [
      { id: 'A', text: 'dla wszystkich zmysłów' },
      { id: 'B', text: 'tylko dla zmysłu czucia' },
      { id: 'C', text: 'tylko dla zmysłu wzroku' },
      { id: 'D', text: 'tylko dla zmysłu słuchu' }
    ],
    correctOptionId: 'A',
    explanation: 'Prawo Webera-Fechnera obowiązuje dla wszystkich zmysłów (słuch, wzrok, dotyk). delta_I/I = const.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-169',
    text: 'Zdolność rozróżniania przez ucho zmiany częstotliwości dźwięku',
    options: [
      { id: 'A', text: 'nie zależy od częstotliwości tego dźwięku' },
      { id: 'B', text: 'zmienia się tylko dla niskich częstotliwości' },
      { id: 'C', text: 'zmienia się tylko dla wysokich częstotliwości' },
      { id: 'D', text: 'zależy od częstotliwości tego dźwięku' }
    ],
    correctOptionId: 'D',
    explanation: 'Zdolność różnicowania częstotliwości (delta_f) zależy od częstotliwości - lepsza dla niskich częstotliwości. Prawo Webera.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-180',
    text: 'Infradźwięki są to drgania',
    options: [
      { id: 'A', text: 'słyszalne przez ucho ludzkie' },
      { id: 'B', text: 'o bardzo wysokiej częstotliwości' },
      { id: 'C', text: 'o częstotliwości większej niż 16 Hz' },
      { id: 'D', text: 'o częstotliwości mniejszej niż 16 Hz' }
    ],
    correctOptionId: 'D',
    explanation: 'Infradźwięki: f < 16-20 Hz (poniżej progu słyszalności). Ultradźwięki: f > 20 kHz.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-185',
    text: 'Przy przejściu fali przez granicę dwóch ośrodków',
    options: [
      { id: 'A', text: 'zmieniają się zarówno długość jak i częstotliwość fali' },
      { id: 'B', text: 'nie zmienia się jej długość natomiast zmienia się jej częstotliwość' },
      { id: 'C', text: 'nie zmieniają się zarówno długość jak i częstotliwość fali' },
      { id: 'D', text: 'nie zmienia się jej częstotliwość natomiast zmienia się jej długość' }
    ],
    correctOptionId: 'D',
    explanation: 'Przy przejściu przez granicę ośrodków: częstotliwość nie zmienia się (f=const), zmienia się długość fali (lambda = v/f, v zależy od ośrodka).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-190',
    text: 'Mechanizm wzmacniania dźwięku w uchu środkowym jest związany z',
    options: [
      { id: 'A', text: 'działaniem układu kosteczek słuchowych i powierzchniami błon okienka owalnego i bębenkowej' },
      { id: 'B', text: 'działaniem ślimaka i powierzchni błon okienka owalnego i bębenkowej' },
      { id: 'C', text: 'działaniem układu kosteczek słuchowych i ślimaka' },
      { id: 'D', text: 'tylko działaniem układu kosteczek słuchowych' }
    ],
    correctOptionId: 'A',
    explanation: 'Wzmocnienie w uchu środkowym: dźwignia kosteczek słuchowych (1.3x) + różnica powierzchni błon bębenkowej i okienka owalnego (17x).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-204',
    text: 'Odwrotny efekt piezoelektryczny polega na',
    options: [
      { id: 'A', text: 'pojawianiu się odkształcenia kryształu na skutek przyłożenia napięcia elektrycznego do ścianek w kierunku odkształcenia' },
      { id: 'B', text: 'polega na powstawaniu ładunków przeciwnego znaku na przeciwległych ściankach kryształu kwarcu, podczas ogrzewania lub ochładzania kryształu' },
      { id: 'C', text: 'polega na powstawaniu ładunków przeciwnego znaku na przeciwległych ściankach kryształu kwarcu, przy odkształceniu kryształu w kierunku do nich prostopadłym' },
      { id: 'D', text: 'pojawieniu się odkształcenia kryształu na skutek przyłożenia napięcia elektrycznego do ścianek prostopadłych do odkształcenia' }
    ],
    correctOptionId: 'D',
    explanation: 'Odwrotny efekt piezoelektryczny (nazywany też elektrostrykcją, choć to pojęcie szersze) polega na zamianie energii elektrycznej na mechaniczną. Gdy do kryształu przyłożymy napięcie, wewnątrz powstaje pole elektryczne, które wymusza przesunięcie ładunków (jonów) w sieci krystalicznej, co skutkuje zmianą wymiarów kryształu (skurczeniem lub rozszerzeniem).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-213',
    text: 'Do badania czułości ucha wykorzystujemy',
    options: [
      { id: 'A', text: 'tomografię komputerową' },
      { id: 'B', text: 'spirometrię' },
      { id: 'C', text: 'audiometrię' },
      { id: 'D', text: 'ultrasonografię' }
    ],
    correctOptionId: 'C',
    explanation: 'Audiometria - badanie czułości słuchu. Wyznaczanie progu słyszenia dla różnych częstotliwości.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-218',
    text: 'Fala akustyczna',
    options: [
      { id: 'A', text: 'może rozchodzić się tylko w gazach i cieczach' },
      { id: 'B', text: 'jest falą sprężystą i podłużną' },
      { id: 'C', text: 'jest falą sprężystą i poprzeczną' },
      { id: 'D', text: 'może rozchodzić się w próżni' }
    ],
    correctOptionId: 'B',
    explanation: 'Fala akustyczna to fala sprężysta i podłużna. Wymaga ośrodka materialnego (nie rozchodzi się w próżni). W ciałach stałych może być też poprzeczna.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-222',
    text: 'Wskaż zjawiska odpowiedzialne za tłumienie ultradźwięków w tkankach',
    options: [
      { id: 'A', text: 'odbicie i absorpcja' },
      { id: 'B', text: 'odbicie i rozproszenie' },
      { id: 'C', text: 'absorpcja i rozproszenie' },
      { id: 'D', text: 'odbicie, absorpcja i rozproszenie' }
    ],
    correctOptionId: 'C',
    explanation: 'Tłumienie USG = ABSORPCJA (zamiana na ciepło) + ROZPROSZENIE (zmiana kierunku). Odbicie to coś innego (powrót do źródła, tworzy echo) - jest zjawiskiem granicznym – zachodzi na styku dwóch różnych ośrodków (np. mięsień/kość), a nie wewnątrz samej jednorodnej tkanki. Choć odbicie powoduje osłabienie sygnału docierającego głębiej (bo część energii wraca), w ścisłym sensie fizycznym nie jest składnikiem materiałowego współczynnika tłumienia danej tkanki, lecz osobny parametrem wynikającym z różnic impedancji akustycznej.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-225',
    text: 'Zakres słyszalnych częstotliwości rozciąga się:',
    options: [
      { id: 'A', text: 'od 16 Hz do 20 kHz' },
      { id: 'B', text: 'od 16 Hz do 20000 kHz' },
      { id: 'C', text: 'od 16 kHz do 20 000 Hz' },
      { id: 'D', text: 'od 16 kHz do 20 000 MHz' }
    ],
    correctOptionId: 'A',
    explanation: 'Zakres slyszalny: 16-20 Hz do 20 kHz (20 000 Hz). Ponizej 16 Hz - infradZwieki, powyzej 20 kHz - ultradZwieki. Zakres zmienia sie z wiekiem.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-229',
    text: 'W celu wyznaczenia prędkości krwi w naczyniach metodą ultrasonografii dopplerowskiej wystarczy znać:',
    options: [
      { id: 'A', text: 'częstotliwość padającej fali oraz prędkość tej fali w tkankach' },
      { id: 'B', text: 'częstotliwości padającej i odbitej fali' },
      { id: 'C', text: 'częstotliwości padającej i odbitej fali oraz prędkość tej fali w tkankach' },
      { id: 'D', text: 'częstotliwość odbitej fali oraz prędkość tej fali w tkankach' }
    ],
    correctOptionId: 'C',
    explanation: 'Metoda Dopplera: potrzebna czestotliwosc fali padajacej i odbitej (do obliczenia przesuniecia Dopplerowskiego) oraz predkosc fali w tkankach (do przeliczenia na predkosc krwi).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-231',
    text: 'Ultradźwięki',
    options: [
      { id: 'A', text: 'są słyszalne przez ucho ludzkie' },
      { id: 'B', text: 'to fale akustyczne o częstotliwości większej niż 20 kHz' },
      { id: 'C', text: 'są wykorzystywane w tomografii komputerowej' },
      { id: 'D', text: 'to fale akustyczne o częstotliwości mniejszej niż 20 Hz' }
    ],
    correctOptionId: 'B',
    explanation: 'Ultradzwieki: fale akustyczne o czestotliwosci powyzej 20 kHz (ponad prog slyszalnosci). Uzywane w USG diagnostycznym i terapeutycznym.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-247',
    text: 'Poziom natężenia dźwięku wynosi 1 B (bel), jeżeli jego natężenie :',
    options: [
      { id: 'A', text: 'I = 10 I' },
      { id: 'B', text: 'I = 100 I' },
      { id: 'C', text: 'I = 1000 I' },
      { id: 'D', text: 'I = I' }
    ],
    correctOptionId: 'A',
    explanation: '1 bel = 10 decybeli. L = log(I/I_0), gdzie I_0 to natezenie progowe. L = 1 B oznacza I = 10*I_0 (10-krotne natezenie).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-267',
    text: 'Próg słyszalności',
    options: [
      { id: 'A', text: 'to inaczej próg bólu' },
      { id: 'B', text: 'jest to najmniejsze, zaledwie słyszalne natężenie dźwięku lub ciśnienie akustyczne' },
      { id: 'C', text: 'nie zależy od częstotliwości' },
      { id: 'D', text: 'jest to maksymalne słyszalne natężenie dźwięku lub ciśnienie akustyczne' }
    ],
    correctOptionId: 'B',
    explanation: 'Prog slyszalnosci: minimalne natezenie dzwieku slyszalne przez ucho. Przy 1 kHz: I_0 = 10^-12 W/m^2. Zalezy od czestotliwosci (krzywa izofoniczna).',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-272',
    text: 'Poziom natężenia dźwięku',
    options: [
      { id: 'A', text: 'definiuje się jako logarytm ilorazu natężenia dźwięku badanego do natężenia odniesienia' },
      { id: 'B', text: 'definiuje się jako logarytm natężenia dźwięku odniesienia' },
      { id: 'C', text: 'definiuje się jako logarytm natężenia dźwięku badanego pomnożony przez wartość 10' },
      { id: 'D', text: 'podaje się w jednostce W/m2' }
    ],
    correctOptionId: 'A',
    explanation: 'Poziom natezenia dzwieku L = log(I/I_0), gdzie I_0 = 10^-12 W/m^2. Jednostka: bel (B) lub decybel (dB). 1 B = 10 dB.',
    topic: 'S-3',
  },
  {
    id: 'biofiz-w5-276',
    text: 'Prędkość fali USG',
    options: [
      { id: 'A', text: 'jest największa w próżni a najmniejsza w ciałach stałych' },
      { id: 'B', text: 'w tkankach miękkich jest podobna jak w powietrzu a w kościach znacznie większa' },
      { id: 'C', text: 'w kościach jest mniejsza niż w tkankach miękkich' },
      { id: 'D', text: 'w tkankach miękkich jest nieco większa niż w wodzie a w kościach znacznie większa' }
    ],
    correctOptionId: 'D',
    explanation: 'Predkosc USG: w tkankach miekkich ok. 1540 m/s (nieco wieksza niz w wodzie - 1480 m/s), w kosciach ok. 3000-4000 m/s (znacznie wieksza).',
    topic: 'S-3',
  }
];

// W-1: 42 pytań
export const BIOFIZ_W1_QUESTIONS: Question[] = [
  {
    id: 'biofiz-w1-001',
    text: 'Średnia arytmetyczna z szeregu pomiarowego jest',
    options: [
      { id: 'A', text: 'może być obliczona tylko dla odpowiednio dużej ilości pomiarów' },
      { id: 'B', text: 'przybliżeniem wartości rzeczywistej mierzonej wielkości' },
      { id: 'C', text: 'jest równa wartości rzeczywistej mierzonej wielkości' },
      { id: 'D', text: 'jest miarą rozproszenia wyników pomiarów' }
    ],
    correctOptionId: 'B',
    explanation: 'Srednia arytmetyczna jest estymatorem (przyblizeniem) wartosci rzeczywistej wielkosci mierzonej. Nigdy nie znamy dokladnej wartosci rzeczywistej - srednia z pomiarow jest jej najlepszym oszacowaniem.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-002',
    text: 'Odchylenie standardowe',
    options: [
      { id: 'A', text: 'nie zależy od ilości wykonanych pomiarów' },
      { id: 'B', text: 'jest kwadratem wariancji' },
      { id: 'C', text: 'jest równe wariancji' },
      { id: 'D', text: 'jest jedną z miar rozproszenia wyników pomiarowych' }
    ],
    correctOptionId: 'D',
    explanation: 'Odchylenie standardowe (sigma) jest miara rozproszenia (dyspersji) wynikow pomiarowych. Okresla, jak bardzo wyniki odbiegaja od sredniej. Wariancja to kwadrat odchylenia standardowego, nie odwrotnie.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-003',
    text: 'Wariancja',
    options: [
      { id: 'A', text: 'jest równa średniej arytmetycznej w przypadku dużej ilości pomiarów' },
      { id: 'B', text: 'jest pierwiastkiem kwadratowym z odchylenia standardowego' },
      { id: 'C', text: 'jest jedną z miar rozproszenia wyników pomiarowych' },
      { id: 'D', text: 'jest przybliżeniem wartości rzeczywistej mierzonej wielkości' }
    ],
    correctOptionId: 'C',
    explanation: 'Wariancja (s^2 lub sigma^2) jest miara rozproszenia wynikow pomiarowych, zdefiniowana jako srednia kwadratow odchylen od sredniej. Odchylenie standardowe to pierwiastek z wariancji, nie odwrotnie.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-004',
    text: 'Średnia arytmetyczna określona jest z warunku na minimum funkcji będącej sumą po wszystkich pomiarach',
    options: [
      { id: 'A', text: 'wielkości zmierzonych podzielonych przez liczbę pomiarów' },
      { id: 'B', text: 'różnic między wielkością zmierzoną a szukaną średnią' },
      { id: 'C', text: 'pierwiastków z różnic między wielkością zmierzoną a szukaną średnią' },
      { id: 'D', text: 'kwadratów różnic między wielkością zmierzoną a szukaną średnią' }
    ],
    correctOptionId: 'D',
    explanation: 'Srednia arytmetyczna minimalizuje sume kwadratow roznic miedzy wartosciami zmierzonymi a srednia. To jest podstawa metody najmniejszych kwadratow (MNK). Minimalizujemy: Sum[(xi - x_sr)^2].',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-005',
    text: 'Błąd standardowy',
    options: [
      { id: 'A', text: 'jego wartość maleje liniowo wraz ze wzrostem liczby pomiarów' },
      { id: 'B', text: 'jest kwadratem odchylenia standardowego' },
      { id: 'C', text: 'jest błędem średniej arytmetycznej' },
      { id: 'D', text: 'nie zależy od liczby pomiarów' }
    ],
    correctOptionId: 'C',
    explanation: 'Blad standardowy (SE = sigma/sqrt(n)) jest bledem sredniej arytmetycznej. Okresla niepewnosc wyznaczenia sredniej. Maleje proporcjonalnie do sqrt(n), nie liniowo.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-006',
    text: 'Rozkład normalny mierzonej wielokrotnie wielkości',
    options: [
      { id: 'A', text: 'obrazuje zależność średniej arytmetycznej od wartości rzeczywistej wielkości mierzonej' },
      { id: 'B', text: 'przyjmuje wartość maksymalną dla odchylenia standardowego' },
      { id: 'C', text: 'przyjmuje wartość minimalną dla średniej arytmetycznej' },
      { id: 'D', text: 'obrazuje zależność częstości pojawiania się wartości mierzonej od wartości wielkości mierzonej' }
    ],
    correctOptionId: 'D',
    explanation: 'Rozklad normalny (Gaussa) obrazuje czestotliwosc (prawdopodobienstwo) wystapienia danej wartosci mierzonej. Maksimum krzywa Gaussa przyjmuje dla sredniej, nie dla odchylenia standardowego.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-007',
    text: 'Błąd bezwzględny pomiaru jest to',
    options: [
      { id: 'A', text: 'iloraz błędu względnego do średniej arytmetycznej' },
      { id: 'B', text: 'różnica między wielkością zmierzoną a średnią arytmetyczną' },
      { id: 'C', text: 'różnica między wielkością zmierzoną a odchyleniem standardowym' },
      { id: 'D', text: 'wielkość bezwymiarowa' }
    ],
    correctOptionId: 'B',
    explanation: 'Blad bezwzgledny to roznica miedzy wartoscia zmierzona a wartoscia rzeczywista (lub jej przyblizeniem - srednia): Delta_x = x_i - x_sr. Ma te same jednostki co wielkosci mierzona.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-008',
    text: 'Błąd względny pomiaru jest to',
    options: [
      { id: 'A', text: 'suma wszystkich pomiarów podzielona przez liczbę pomiarów' },
      { id: 'B', text: 'różnica między wielkością zmierzoną a średnią arytmetyczną' },
      { id: 'C', text: 'iloczyn błędu bezwzględnego pomiaru i średniej arytmetycznej' },
      { id: 'D', text: 'iloraz błędu bezwzględnego pomiaru do średniej arytmetycznej' }
    ],
    correctOptionId: 'D',
    explanation: 'Blad wzgledny to iloraz bledu bezwzglednego do wartosci rzeczywistej (sredniej): delta = Delta_x / x_sr. Jest wielkoscia bezwymiarowa, czesto wyrazana w procentach.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-009',
    text: 'Błąd systematyczny jest to błąd spowodowany',
    options: [
      { id: 'A', text: 'zbyt małą ilością wykonanych pomiarów' },
      { id: 'B', text: 'złą skalą przyrządu pomiarowego' },
      { id: 'C', text: 'wpływem parametrów otoczenia na pomiar' },
      { id: 'D', text: 'niepoprawnym zapisem danych do tabeli pomiarowej' }
    ],
    correctOptionId: 'B',
    explanation: 'Blad systematyczny wynika z wadliwego przyrządu pomiarowego (zła skala, zle wyzerowanie). Powoduje stale przesuniecie wszystkich wynikow w jedna strone. Zwiekszanie liczby pomiarow go nie eliminuje.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-010',
    text: 'Błąd systematyczny można zmniejszyć (usunąć) poprzez',
    options: [
      { id: 'A', text: 'kalibrację przyrządu pomiarowego' },
      { id: 'B', text: 'zwiększenie ilości pomiarów' },
      { id: 'C', text: 'odrzucenie części wyników pomiarowych znacznie różniących się od pozostałych' },
      { id: 'D', text: 'zmniejszenie liczby pomiarów' }
    ],
    correctOptionId: 'A',
    explanation: 'Blad systematyczny mozna usunac przez kalibracje (wzorcowanie) przyrządu pomiarowego. Zwiekszanie liczby pomiarow nie pomaga - blad systematyczny nie usrednia sie do zera.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-011',
    text: 'Przyczyną błędu przypadkowego może być',
    options: [
      { id: 'A', text: 'warunki otoczenia, w jakich wykonywany jest pomiar' },
      { id: 'B', text: 'niewykalibrowany przyrząd pomiarowy' },
      { id: 'C', text: 'zły zapis wyniku w tabeli pomiarowej' },
      { id: 'D', text: 'zbyt mała ilość pomiarów' }
    ],
    correctOptionId: 'A',
    explanation: 'Bledy przypadkowe (losowe) wynikaja z losowych fluktuacji warunkow pomiaru: drgania, zmiany temperatury, ciśnienia itp. Maja charakter losowy i usredniaja sie przy duzej liczbie pomiarow.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-012',
    text: 'Błędy przypadkowe w pomiarach',
    options: [
      { id: 'A', text: 'związane są z nieprawidłowym działaniem przyrządu pomiarowego' },
      { id: 'B', text: 'można je całkowicie wyeliminować poprzez zwiększenie ilości pomiarów' },
      { id: 'C', text: 'występują zawsze, można zmniejszyć ich wpływ na pomiar poprzez zwiększenie ilości pomiarów' },
      { id: 'D', text: 'można zmniejszyć poprzez odrzucenie części wyników pomiarowych' }
    ],
    correctOptionId: 'C',
    explanation: 'Bledy przypadkowe wystepuja zawsze w kazdym pomiarze. Nie mozna ich calkowicie wyeliminowac, ale mozna zmniejszyc ich wplyw na wynik koncowy przez zwiekszenie liczby pomiarow (srednia jest dokladniejsza).',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-013',
    text: 'Błąd gruby w pomiarach',
    options: [
      { id: 'A', text: 'pojawia się, gdy posługujemy się nieskalibrowanym przyrządem pomiarowym' },
      { id: 'B', text: 'jest tego samego rzędu, co błędy przypadkowe' },
      { id: 'C', text: 'wynika najczęściej z niepoprawnego odczytu lub zapisu wielkości mierzonej' },
      { id: 'D', text: 'wynika ze zbyt małej ilości pomiarów' }
    ],
    correctOptionId: 'C',
    explanation: 'Blad gruby (pomylka) wynika najczesciej z bledu ludzkiego: zly odczyt skali, zly zapis wyniku, pomylka obliczeniowa. Jest znaczaco wiekszy niz bledy przypadkowe i powinien byc odrzucony.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-014',
    text: 'Statystyczny rozkład błędów przypadkowych jest',
    options: [
      { id: 'A', text: 'rozkładem normalnym dla średniej i odchylenia standardowego zależnych o metody pomiarowej' },
      { id: 'B', text: 'rozkładem normalnym ze średnią zależną od wielkości mierzonej, przy czym im mniejsze odchylenie standardowe dla błędów tym węższa jest krzywa rozkładu' },
      { id: 'C', text: 'rozkładem normalnym ze średnią równą zero, przy czym im mniejsze odchylenie standardowe dla błędów tym węższa jest krzywa rozkładu' },
      { id: 'D', text: 'rozkładem normalnym ze średnią równą zero, przy czym im większe odchylenie standardowe dla błędów tym węższa jest krzywa rozkładu' }
    ],
    correctOptionId: 'C',
    explanation: 'Bledy przypadkowe maja rozklad normalny (Gaussa) ze srednia rowna zero (bledy dodatnie i ujemne sa rownie prawdopodobne). Im mniejsze odchylenie standardowe, tym wezsza (bardziej skupiona) krzywa rozkladu.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-015',
    text: 'Do liczenia błędów wielkości mierzonych pośrednio (wyliczanych ze wzoru, w którym występują wielkości mierzone) możemy wykorzystać metodę',
    options: [
      { id: 'A', text: 'pochodnej logarytmicznej, niezależnie od typu zależności od wielkości mierzonych' },
      { id: 'B', text: 'pochodnej logarytmicznej, również w przypadku, gdy w funkcji występuje suma lub różnica wielkości mierzonych' },
      { id: 'C', text: 'pochodnej logarytmicznej, tylko w przypadku, gdy w funkcji występują tylko iloczyny lub iloraz wielkości mierzonych' },
      { id: 'D', text: 'różniczki zupełnej funkcji wielkości mierzonych, tylko w przypadku, gdy w funkcji występują tylko iloczyny lub iloraz wielkości mierzonych' }
    ],
    correctOptionId: 'C',
    explanation: 'Metoda pochodnej logarytmicznej dziala tylko dla funkcji bedacych iloczynem lub ilorazem wielkosci mierzonych, bo ln(ab) = ln(a) + ln(b) i ln(a/b) = ln(a) - ln(b). Dla sum/roznic trzeba uzyc roznicy zupelnej.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-016',
    text: 'Błąd względny obliczenia objętości kuli przy pomiarze jej promienia',
    options: [
      { id: 'A', text: 'jest trzykrotnie większy od błędu względnego pomiaru promienia' },
      { id: 'B', text: 'nie zależy od błędu względnego pomiaru promienia' },
      { id: 'C', text: 'jest taki sam jak błąd względny pomiaru promienia' },
      { id: 'D', text: 'jest dwukrotnie większy od błędu względnego pomiaru promienia' }
    ],
    correctOptionId: 'A',
    explanation: 'Objetosc kuli V = (4/3)*pi*r^3. Blad wzgledny: dV/V = 3*dr/r, czyli blad wzgledny objetosci jest 3-krotnie wiekszy od bledu wzglednego promienia (wykladnik potegi przy r).',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-017',
    text: 'Błąd bezwzględny obliczenia pomiaru objętości kuli przy pomiarze promienia kuli',
    options: [
      { id: 'A', text: 'jest odwrotnie proporcjonalny do promienia kuli i proporcjonalny do błędu bezwzględnego pomiaru jej promienia' },
      { id: 'B', text: 'nie zależy od promienia kuli i jest proporcjonalny do błędu bezwzględnego pomiaru promienia' },
      { id: 'C', text: 'jest proporcjonalny do promienia kuli i do błędu bezwzględnego pomiaru jej promienia' },
      { id: 'D', text: 'jest proporcjonalny do kwadratu promienia kuli i do błędu bezwzględnego pomiaru jej promienia' }
    ],
    correctOptionId: 'D',
    explanation: 'Blad bezwzgledny objetosci: dV = (dV/dr)*dr = 4*pi*r^2 * dr. Jest proporcjonalny do r^2 (kwadratu promienia) i do dr (bledu bezwzglednego promienia).',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-018',
    text: 'Pochodna z funkcji ln(x) jest równa (x wielkość mierzona)',
    options: [
      { id: 'A', text: '(lnx)’=1/x' },
      { id: 'B', text: '(lnx)’=x' },
      { id: 'C', text: '(lnx)’= x2' },
      { id: 'D', text: '(lnx)’=x/2' }
    ],
    correctOptionId: 'A',
    explanation: 'Pochodna funkcji logarytmicznej: (ln x)\' = 1/x. To podstawowy wzor rozniczkowania, kluczowy w metodzie pochodnej logarytmicznej do obliczania bledow.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-019',
    text: 'Pochodna ze stałej',
    options: [
      { id: 'A', text: 'jest równa zero' },
      { id: 'B', text: 'jest większa od zera' },
      { id: 'C', text: 'może być mniejsza od zera, większa od zera lub równa zero' },
      { id: 'D', text: 'jest mniejsza od zera' }
    ],
    correctOptionId: 'A',
    explanation: 'Pochodna stalej jest rowna zero: (c)\' = 0. Stala nie zmienia sie, wiec jej "szybkosc zmiany" (pochodna) wynosi zero.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-020',
    text: 'Pochodna z sumy dwóch funkcji',
    options: [
      { id: 'A', text: 'jest równa iloczynowi pochodnych tych funkcji' },
      { id: 'B', text: 'jest zawsze równa zero' },
      { id: 'C', text: 'jest równa ilorazowi pochodnych tych funkcji' },
      { id: 'D', text: 'jest równa sumie pochodnych tych funkcji' }
    ],
    correctOptionId: 'D',
    explanation: 'Pochodna sumy jest rowna sumie pochodnych: (f + g)\' = f\' + g\'. Rozniczkowanie jest operacja liniowa.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-021',
    text: 'Pochodna z iloczynu stałej i funkcji',
    options: [
      { id: 'A', text: 'jest równa sumie stałej i pochodnej funkcji' },
      { id: 'B', text: 'jest równa iloczynowi tej stałej i pochodnej funkcji' },
      { id: 'C', text: 'jest równa pochodnej funkcji pomniejszonej o stałą' },
      { id: 'D', text: 'jest równa pochodnej funkcji podzielonej przez stałą' }
    ],
    correctOptionId: 'B',
    explanation: 'Pochodna iloczynu stalej i funkcji: (c*f)\' = c*f\'. Stala "wychodzi przed pochodna" - rozniczkowanie jest operacja liniowa.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-022',
    text: 'Pochodna z funkcji x^(n) wynosi',
    options: [
      { id: 'A', text: 'n*x^(n)' },
      { id: 'B', text: 'n*x^(n+1)' },
      { id: 'C', text: '(n-1)*x^(n-1)' },
      { id: 'D', text: 'n*x^(n-1)' }
    ],
    correctOptionId: 'D',
    explanation: 'Pochodna funkcji potegowej: (x^n)\' = n*x^(n-1). Wykladnik "schodzi na dol" jako wspolczynnik, a sam zmniejsza sie o 1.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-023',
    text: 'Wokół punktu naniesionego na wykres y=f(x) (Δx i Δy – błędy bezwzględne wielkości x i y), rysujemy i i i i prostokąt błędu, którego boki są równe',
    options: [
      { id: 'A', text: 'Δx i Δy i i' },
      { id: 'B', text: 'błędom względnym wielkości x i y i i' },
      { id: 'C', text: 'podwojonym błędom względnym wielkości x i y i i' },
      { id: 'D', text: '2Δx i 2Δy i i' }
    ],
    correctOptionId: 'D',
    explanation: 'Prostokat bledu ma boki rowne 2*Delta_x i 2*Delta_y, bo blad moze byc dodatni lub ujemny. Punkt moze znajdowac sie w zakresie +/- Delta od wartosci zmierzonej.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-024',
    text: 'Linię dopasowania do punktów pomiarowych (linię trendu) prowadzimy',
    options: [
      { id: 'A', text: 'tak, aby wychodziła z początku układu pomiarowego' },
      { id: 'B', text: 'przez prostokąty błędów, jak najbliżej punktów pomiarowych' },
      { id: 'C', text: 'dokładnie przez każdy z punktów pomiarowych, linią ciągłą wygładzoną' },
      { id: 'D', text: 'dokładnie przez każdy z punktów pomiarowych, linią łamaną' }
    ],
    correctOptionId: 'B',
    explanation: 'Linie trendu prowadzimy przez prostokaty bledow, jak najblizej punktow pomiarowych. Nie musi wychodzic z poczatku ukladu ani przechodzic dokladnie przez punkty.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-025',
    text: 'Metoda liniowej regresji jest takim dopasowaniem linii do punktów, że',
    options: [
      { id: 'A', text: 'suma odległości punktów od linii jest minimalna' },
      { id: 'B', text: 'suma odległości punktów od linii jest maksymalna' },
      { id: 'C', text: 'suma kwadratów odległości punktów od linii jest maksymalna' },
      { id: 'D', text: 'suma kwadratów ich odległości od linii jest minimalna' }
    ],
    correctOptionId: 'D',
    explanation: 'Regresja liniowa (metoda najmniejszych kwadratow) minimalizuje sume kwadratow odleglosci punktow od prostej. Dlatego nazywa sie "metoda najmniejszych kwadratow".',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-026',
    text: 'Współczynnik liniowej korelacji (współczynnik Pearsona) charakteryzujący zależność między dwoma szeregami danych',
    options: [
      { id: 'A', text: 'im większa jest wartość współczynnika korelacji tym słabsza jest zależność między wielkościami mierzonymi' },
      { id: 'B', text: 'przyjmuje wartości w zakresie od 0 do 1' },
      { id: 'C', text: 'przyjmuje wartości w zakresie od -1 do 1, oraz gdy jest ujemny odpowiada funkcji malejącej' },
      { id: 'D', text: 'im mniejsza jest wartość współczynnika korelacji tym punkty pomiarowe są bardziej skupione wokół prostej regresji' }
    ],
    correctOptionId: 'C',
    explanation: 'Wspolczynnik korelacji Pearsona przyjmuje wartosci od -1 do +1. Wartosc ujemna oznacza korelacje ujemna (funkcja malejaca), dodatnia - korelacje dodatnia (funkcja rosnaca).',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-027',
    text: 'Wartość pochodnej funkcji w danym punkcie określa',
    options: [
      { id: 'A', text: 'wartość funkcji w danym punkcie i gdy pochodna jest ujemna to funkcja jest malejąca' },
      { id: 'B', text: 'jak szybko zmienia się funkcja i gdy pochodna jest dodatnia to funkcja jest rosnąca' },
      { id: 'C', text: 'wartość funkcji w danym punkcie i gdy pochodna jest dodatnia to funkcja jest rosnąca' },
      { id: 'D', text: 'jak szybko zmienia się funkcja i gdy pochodna jest ujemna to funkcja jest rosnąca' }
    ],
    correctOptionId: 'B',
    explanation: 'Pochodna okresla szybkosc zmiany funkcji (nachylenie stycznej). Gdy pochodna > 0, funkcja rosnie; gdy pochodna < 0, funkcja maleje; gdy pochodna = 0, funkcja ma ekstremum.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w1-028',
    text: 'Własności logarytmu poprawnie przedstawiają zależności',
    options: [
      { id: 'A', text: 'ln(xy) = ln(x) ln(y) ; ln(xn) = n ln(x)' },
      { id: 'B', text: 'ln(xy) = ln(x) + ln(y) ; ln(x/y) = ln(x) - ln(y)' },
      { id: 'C', text: 'ln(xn) = (ln(x))n ; ln(x/y) = ln(x) – ln(y)' },
      { id: 'D', text: 'ln(xy) = ln(x) ln(y) ; ln(x/y) = ln(x) / ln(y)' }
    ],
    correctOptionId: 'B',
    explanation: 'Wlasnosci logarytmu: ln(xy) = ln(x) + ln(y), ln(x/y) = ln(x) - ln(y), ln(x^n) = n*ln(x). Logarytm zamienia mnozenie na dodawanie, dzielenie na odejmowanie, potegowanie na mnozenie.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-056',
    text: 'Błąd względny obliczenia objętości kuli przy pomiarze jej promienia',
    options: [
      { id: 'A', text: 'jest taki sam jak błąd względny pomiaru promienia' },
      { id: 'B', text: 'jest dwukrotnie większy od błędu względnego pomiaru promienia' },
      { id: 'C', text: 'nie zależy od błędu względnego pomiaru promienia' },
      { id: 'D', text: 'jest trzykrotnie większy od błędu względnego pomiaru promienia' }
    ],
    correctOptionId: 'D',
    explanation: 'V = (4/3)*pi*r^3. Błąd względny: delta_V/V = 3*delta_r/r. Trzykrotnie większy niż błąd pomiaru promienia (z propagacji błędów).',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-126',
    text: 'Wydłużenie względne ciała określamy jako',
    options: [
      { id: 'A', text: 'iloraz odkształcenia bezwzględnego do końcowej długości ciała' },
      { id: 'B', text: 'iloraz odkształcenia bezwzględnego do początkowej długości ciała' },
      { id: 'C', text: 'iloczyn odkształcenia bezwzględnego i końcowej długości ciała' },
      { id: 'D', text: 'iloczyn odkształcenia bezwzględnego I początkowej długości ciała' }
    ],
    correctOptionId: 'B',
    explanation: 'Wydłużenie względne epsilon = delta_L / L_0 (odkształcenie bezwzględne / początkowa długość). Bezwymiarowe.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-134',
    text: 'Linię dopasowania do punktów pomiarowych (linię trendu) prowadzimy:',
    options: [
      { id: 'A', text: 'poprzez prostokąty błędów, jak najbliżej punktów pomiarowych' },
      { id: 'B', text: 'dokładnie przez każdy z punktów pomiarowych, linią łamaną' },
      { id: 'C', text: 'tak, aby wychodziła z początku układu pomiarowego' },
      { id: 'D', text: 'dokładnie przez każdy z punktów pomiarowych, linią ciągłą wygładzoną' }
    ],
    correctOptionId: 'A',
    explanation: 'Linia trendu: prowadzona przez prostokąty błędów, jak najbliżej punktów pomiarowych. Nie musi przechodzić przez wszystkie punkty.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-136',
    text: 'Metoda liniowej regresji jest takim dopasowaniem linii do punktów, że suma',
    options: [
      { id: 'A', text: 'odległości punktów od linii jest maksymalna' },
      { id: 'B', text: 'kwadratów odległości punktów od linii jest minimalna' },
      { id: 'C', text: 'odległości punktów od linii jest minimalna' },
      { id: 'D', text: 'kwadratów odległości punktów od linii jest maksymalna' }
    ],
    correctOptionId: 'B',
    explanation: 'Metoda najmniejszych kwadratów: minimalizacja sumy kwadratów odchyłek punktów od linii. chi^2 = suma[(y_i - f(x_i))^2] -> min.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-140',
    text: 'Pochodna z funkcji In(x) jest równa (x wielkość mierzona)',
    options: [
      { id: 'A', text: '(Inx)’=1/x' },
      { id: 'B', text: '(Inx)’=x2' },
      { id: 'C', text: '(Inx)’=x/2' },
      { id: 'D', text: '(Inx)’=x' }
    ],
    correctOptionId: 'A',
    explanation: 'Pochodna logarytmu naturalnego: (ln(x))\' = 1/x.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-143',
    text: 'Błąd względny pomiaru jest to',
    options: [
      { id: 'A', text: 'suma wszystkich pomiarów podzielona przez liczbę pomiarów' },
      { id: 'B', text: 'różnica między wielkością zmierzoną a średnią arytmetyczną' },
      { id: 'C', text: 'iloczyn błędu bezwzględnego pomiaru i średniej arytmetycznej' },
      { id: 'D', text: 'iloraz błędu bezwzględnego pomiaru do średniej arytmetycznej' }
    ],
    correctOptionId: 'D',
    explanation: 'Błąd względny = błąd bezwzględny / wartość średnia. delta_x/x_sr. Bezwymiarowy, często wyrażany w %.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-151',
    text: 'Błąd bezwzględny pomiaru jest to',
    options: [
      { id: 'A', text: 'różnica między wielkością zmierzoną a średnią arytmetyczną' },
      { id: 'B', text: 'wielkość bezwymiarowa' },
      { id: 'C', text: 'iloraz błędu względnego do średniej arytmetycznej' },
      { id: 'D', text: 'różnica między wielkością zmierzoną a odchyleniem standardowym' }
    ],
    correctOptionId: 'A',
    explanation: 'Błąd bezwzględny = różnica między wartością zmierzoną a wartością rzeczywistą (lub średnią). Ma jednostkę mierzonej wielkości.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-176',
    text: 'Do liczenia błędów wielkości mierzonych pośrednio (wyliczonych ze wzoru, w którym występują wielkości mierzone) możemy wykorzystać metodę',
    options: [
      { id: 'A', text: 'pochodnej logarytmicznej, niezależnie od typu zależności od wielkości mierzonych' },
      { id: 'B', text: 'różniczki zupełnej funkcji wielkości mierzonych, tylko w przypadku, gdy w funkcji występują tylko iloczyny lub iloraz wielkości mierzonych' },
      { id: 'C', text: 'pochodnej logarytmicznej, tylko w przypadku, gdy w funkcji występują tylko iloczyny lub ilorazy wielkości mierzonych' },
      { id: 'D', text: 'pochodnej logarytmicznej, również w przypadku, gdy w funkcji występuje suma lub różnica wielkości mierzonych' }
    ],
    correctOptionId: 'C',
    explanation: 'Metoda pochodnej logarytmicznej jest matematycznym "skrótem" stosowanym w rachunku błędu, ale ma swoje ograniczenia wynikające z właściwości logarytmów. Idealne zastosowanie - iloczyny i ilorazy: logarytm zamienia mnożenie na dodawanie, a dzielenie na odejmowanie.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-191',
    text: 'Projekcja w CAT jest określona wzorem (I₀ - natężenie wiązki padającej, I - natężenie wiązki o przechodzącej, d- grubość woksla)',
    options: [
      { id: 'A', text: 'P=(1/d)ln(I₀/I) i jest równa sumie współczynników pochłaniania woksli przez które o przechodzi promieniowanie' },
      { id: 'B', text: 'P=d ln(I₀/I) i jest równa sumie współczynników pochłaniania woksli przez które przechodzi o promieniowanie' },
      { id: 'C', text: 'P=d ln(I₀/I) i jest równa iloczynowi współczynników pochłaniania woksli przez które przechodzi o promieniowanie' },
      { id: 'D', text: 'P=(1/d)ln(I₀/I) i jest równa iloczynowi współczynników pochłaniania woksli przez które o przechodzi promieniowanie' }
    ],
    correctOptionId: 'A',
    explanation: 'Projekcja w CT: P = (1/d)·ln(I₀/I) = suma współczynników pochłaniania woksli na drodze promienia. To równanie Lamberta-Beera scałkowane po drodze. Algorytm rekonstrukcji odtwarza μ dla każdego woksla.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-206',
    text: 'Błąd gruby w pomiarach',
    options: [
      { id: 'A', text: 'wynika najczęściej z niepoprawnego odczytu lub zapisu wielkości mierzonej' },
      { id: 'B', text: 'pojawia się, gdy posługujemy się niewykalibrowanym przyrządem pomiarowym' },
      { id: 'C', text: 'jest tego samego rzędu, co błędy przypadkowe' },
      { id: 'D', text: 'wynika ze zbyt małej ilości pomiarów' }
    ],
    correctOptionId: 'A',
    explanation: 'Błąd gruby (pomyłka): niepoprawny odczyt, zapis, obliczenie. Łatwy do wykrycia, należy odrzucić taki pomiar.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-226',
    text: 'Grubość połówkowego pochłaniania jest to grubość ciała po przejściu przez którą',
    options: [
      { id: 'A', text: 'częstotliwość promieniowania rośnie dwukrotnie' },
      { id: 'B', text: 'natężenie promieniowania maleje dwukrotnie' },
      { id: 'C', text: 'natężenie promieniowania rośnie dwukrotnie' },
      { id: 'D', text: 'częstotliwość promieniowania maleje dwukrotnie' }
    ],
    correctOptionId: 'B',
    explanation: 'Grubosc polowkowa (HVL): grubosc materialu, po przejsciu ktorej natezenie promieniowania maleje o polowe. Zalezy od energii promieniowania i materialu.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-233',
    text: 'Błąd systematyczny jest to błąd spowodowany',
    options: [
      { id: 'A', text: 'wpływem parametrów otoczenia na pomiar' },
      { id: 'B', text: 'złą skalą przyrządu pomiarowego' },
      { id: 'C', text: 'niepoprawnym zapisem danych do tabeli pomiarowej' },
      { id: 'D', text: 'zbyt mała ilością wykonanych pomiarów' }
    ],
    correctOptionId: 'B',
    explanation: 'Blad systematyczny: staly blad spowodowany np. zla kalibracja przyrzadu, zla skala. Powtarza sie w kazdym pomiarze w tym samym kierunku.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-260',
    text: 'Na podstawie pomiaru współczynnika rozpraszania światła przez koloid można wyliczyć',
    options: [
      { id: 'A', text: 'współczynnik dyfuzji' },
      { id: 'B', text: 'prędkość światła roztworze' },
      { id: 'C', text: 'masę cząsteczkową' },
      { id: 'D', text: 'współczynnik sedymentacji' }
    ],
    correctOptionId: 'C',
    explanation: 'Pomiar rozpraszania swiatla (np. metoda nefelometryczna) pozwala wyznaczyc mase czasteczkowa polimerow i koloidow na podstawie rownania Rayleigha.',
    topic: 'W-1',
  },
  {
    id: 'biofiz-w5-262',
    text: 'kPa (kilopaskal) oznacza',
    options: [
      { id: 'A', text: '100 Pa' },
      { id: 'B', text: '1 000 000 Pa' },
      { id: 'C', text: '10 Pa' },
      { id: 'D', text: '1 000 Pa' }
    ],
    correctOptionId: 'D',
    explanation: 'kPa = kilopaskal = 10^3 Pa = 1000 Pa. Przedrostek kilo oznacza 1000. Cisnienie atmosferyczne to ok. 101 kPa.',
    topic: 'W-1',
  }
];

// W-3: 27 pytań
export const BIOFIZ_W3_QUESTIONS: Question[] = [
  {
    id: 'biofiz-w3-001',
    text: 'Fala jest to:',
    options: [
      { id: 'A', text: 'przemieszczanie się ośrodka spowodowane jego zaburzeniem' },
      { id: 'B', text: 'deformacja ośrodka zależna od sposobu przyłożenia siły' },
      { id: 'C', text: 'przemieszczanie się odkształceń ośrodka wywołanych działaniem stałej siły' },
      { id: 'D', text: 'rozprzestrzenianie się energii w ośrodku bez przemieszczania się ośrodka' }
    ],
    correctOptionId: 'D',
    explanation: 'Fala to rozprzestrzenianie sie energii w osrodku bez przemieszczania sie samego osrodka. Czasteczki osrodka wykonuja drgania wokol polozenia rownowagi, ale nie przemieszczaja sie z fala.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-002',
    text: 'Fala akustyczna',
    options: [
      { id: 'A', text: 'może rozchodzić się w próżni' },
      { id: 'B', text: 'jest falą sprężystą i poprzeczną' },
      { id: 'C', text: 'może rozchodzić się tylko w gazach i cieczach' },
      { id: 'D', text: 'jest falą sprężystą i podłużną' }
    ],
    correctOptionId: 'D',
    explanation: 'Fala akustyczna (dzwiekowa) jest fala sprezystą i podluzna - czasteczki osrodka drgaja wzdluz kierunku rozchodzenia sie fali. W przeciwienstwie do fal EM, wymaga osrodka materialnego do propagacji.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-003',
    text: 'Zakres częstotliwości słyszalnych fal akustycznych',
    options: [
      { id: 'A', text: 'mieści się w zakresie od 16Hz do 20kHz a infradźwięków powyżej 20kHz' },
      { id: 'B', text: 'mieści się w zakresie od 16Hz do 20000Hz a infradźwięków od 0 do 16Hz' },
      { id: 'C', text: 'mieści się w zakresie od 16Hz do 2kHz a ultradźwięków od 0 do 16Hz' },
      { id: 'D', text: 'mieści się w zakresie od 16Hz do 2kHz a ultradźwięków powyżej 20kHz' }
    ],
    correctOptionId: 'B',
    explanation: 'Zakres slyszalny: 16 Hz - 20 kHz (20000 Hz). Infradźwieki: ponizej 16 Hz. Ultradzwieki: powyzej 20 kHz. To standardowe granice percepcji sluchowej czlowieka.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-004',
    text: 'Fala elektromagnetyczna',
    options: [
      { id: 'A', text: 'jest falą podłużną, może rozchodzić się w ciałach przezroczystych' },
      { id: 'B', text: 'jest falą poprzeczną, może rozchodzić się w próżni z maksymalną , obserwowalną prędkością' },
      { id: 'C', text: 'jest falą podłużną, może rozchodzić się w próżni z maksymalną , obserwowalną prędkością' },
      { id: 'D', text: 'jest falą poprzeczną, nie może rozchodzić się w próżni' }
    ],
    correctOptionId: 'B',
    explanation: 'Fala elektromagnetyczna jest fala poprzeczna (wektory E i B prostopadle do kierunku propagacji). Moze rozchodzic sie w prozni z predkoscia swiatla c = 3*10^8 m/s - maksymalna predkosc we wszechswiecie.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-005',
    text: 'Do fal elektromagnetycznych niejonizujących zaliczymy',
    options: [
      { id: 'A', text: 'podczerwień, ultrafiolet, rentgenowskie i radiowe' },
      { id: 'B', text: 'światło, podczerwień, ultrafiolet i radiowe' },
      { id: 'C', text: 'światło, promieniowanie gamma, ultrafiolet i podczerwień' },
      { id: 'D', text: 'promieniowanie gamma, rentgenowskie i radiowe' }
    ],
    correctOptionId: 'B',
    explanation: 'Promieniowanie niejonizujace: swiatlo widzialne, podczerwen (IR), ultrafiolet (UV) i fale radiowe. Promieniowanie jonizujace: rentgenowskie (X) i gamma - maja energie wystarczajaca do jonizacji atomow.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-006',
    text: 'Natężenie fali jest to',
    options: [
      { id: 'A', text: 'iloczyn energii fali i powierzchni równoległej do kierunku rozchodzenia się fali, przez którą przechodzi fala' },
      { id: 'B', text: 'iloraz mocy fali do powierzchni prostopadłej do kierunku rozchodzenia się fali, przez którą przechodzi fala' },
      { id: 'C', text: 'iloczyn mocy fali i powierzchni prostopadłej do kierunku rozchodzenia się fali, przez którą przechodzi fala' },
      { id: 'D', text: 'iloraz energii fali do powierzchni prostopadłej do kierunku rozchodzenia się fali, przez którą przechodzi fala' }
    ],
    correctOptionId: 'B',
    explanation: 'Natezenie fali I = P/S, gdzie P to moc, S to powierzchnia prostopadla do kierunku rozchodzenia sie fali. Jednostka: W/m^2. To iloraz mocy do powierzchni, nie iloczyn ani energia.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-007',
    text: 'W danym ośrodku długość fali',
    options: [
      { id: 'A', text: 'jest odwrotnie proporcjonalna do jej prędkości' },
      { id: 'B', text: 'jest proporcjonalna do jej częstotliwości' },
      { id: 'C', text: 'jest odwrotnie proporcjonalna do jej częstotliwości' },
      { id: 'D', text: 'nie zależy od częstotliwości fali ani od jej prędkości w danym ośrodku' }
    ],
    correctOptionId: 'C',
    explanation: 'Dlugosc fali lambda = c/f, czyli jest odwrotnie proporcjonalna do czestotliwosci. Im wieksza czestotliwosc, tym krotsza fala. W danym osrodku predkosc v jest stala.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-008',
    text: 'Przy przejściu fali przez granicę dwóch ośrodków',
    options: [
      { id: 'A', text: 'nie zmienia się jej długość natomiast zmienia się jej częstotliwość' },
      { id: 'B', text: 'nie zmienia się jej częstotliwość natomiast zmienia się jej długość' },
      { id: 'C', text: 'zmieniają się zarówno długość jak i częstotliwość fali' },
      { id: 'D', text: 'nie zmieniają się zarówno długość jak i częstotliwość fali' }
    ],
    correctOptionId: 'B',
    explanation: 'Przy przejsciu przez granice osrodkow czestotliwosc fali pozostaje stala (okreslona przez zrodlo), ale zmienia sie dlugosc fali i predkosc. Lambda = v/f, wiec jesli v sie zmienia przy stalym f, to lambda tez sie zmienia.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-009',
    text: 'Ciśnienie akustyczne (p) fali USG (bez tłumienia) zmienia się zgodnie ze wzorem (po - amplituda ciśnienia, ω - częstość drgań, x – odległość, t - czas, c – prędkość fali)',
    options: [
      { id: 'A', text: 'p = p ω cos[ω(t-x/c)] o' },
      { id: 'B', text: 'p = p exp[ω(t-x/c)] o' },
      { id: 'C', text: 'p = p ω cos[ (t-x/c)] o' },
      { id: 'D', text: 'p = p cos[ω(t-x/c)] o' }
    ],
    correctOptionId: 'D',
    explanation: 'Rownanie fali plaskiej: p = p_0 * cos[omega*(t - x/c)]. Amplituda p_0 jest stala (bez tlumienia), argument funkcji cos zawiera (t - x/c) - roznica czasu i przesuniecia podzielonego przez predkosc.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-010',
    text: 'Długość fali jest',
    options: [
      { id: 'A', text: 'proporcjonalna do częstotliwości fali' },
      { id: 'B', text: 'najmniejszą odległością między punktami o tej samej fazie (tym samym wychyleniu)' },
      { id: 'C', text: 'niezależną od ośrodka w którym rozchodzi się fala' },
      { id: 'D', text: 'największą odległością między punktami o tej samej fazie (tym samym wychyleniu)' }
    ],
    correctOptionId: 'B',
    explanation: 'Dlugosc fali to najmniejsza odleglosc miedzy punktami o tej samej fazie (np. dwoma sasiednimi maksimami lub minimami). Zalezy od osrodka poprzez predkosc: lambda = v/f.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-011',
    text: 'Efekt piezoelektryczny polega na',
    options: [
      { id: 'A', text: 'powstawaniu ładunków tego samego znaku na przeciwległych ściankach kryształu kwarcu, przy odkształceniu ścianek kryształu na których pojawiają się ładunki' },
      { id: 'B', text: 'odkształcaniu kryształu po przyłożeniu do niego pola elektrycznego' },
      { id: 'C', text: 'powstawaniu ładunków przeciwnego znaku na przeciwległych ściankach kryształu kwarcu, podczas ogrzewania kryształu' },
      { id: 'D', text: 'powstawaniu ładunków przeciwnego znaku na przeciwległych ściankach kryształu kwarcu, przy odkształceniu ścianek kryształu prostopadłych do ścian z ładunkami' }
    ],
    correctOptionId: 'D',
    explanation: 'Efekt piezoelektryczny: odksztalcenie mechaniczne krysztalu powoduje powstanie ladunkow elektrycznych przeciwnego znaku na przeciwleglych sciankach. Odksztalcenie jest prostopadle do scian z ladunkami.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-013',
    text: 'Głowice ultradźwiękowe',
    options: [
      { id: 'A', text: 'generują ultradźwięki o częstotliwości zależnej od kształtu kryształów kwarcu' },
      { id: 'B', text: 'generują ultradźwięki w oparciu o zjawisko efektu piezoelektrycznego' },
      { id: 'C', text: 'rejestrują ultradźwięki tylko w przypadku, gdy do kryształów kwarcu przyłożone jest sinusoidalnie zmienne napięcie' },
      { id: 'D', text: 'generują ultradźwięki w oparciu o zjawisko odwrotnego efektu piezoelektrycznego' }
    ],
    correctOptionId: 'D',
    explanation: 'Glowice USG generuja ultradzwieki wykorzystujac odwrotny efekt piezoelektryczny (napiecie -> odksztalcenie -> fala). Do rejestracji wykorzystuja zwykly efekt piezoelektryczny (fala -> odksztalcenie -> napiecie).',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-014',
    text: 'Prędkość fali USG wynosi',
    options: [
      { id: 'A', text: '340 m/s w powietrzu i 1500 m/s w wodzie' },
      { id: 'B', text: 'nie zależy od ośrodka, w którym rozchodzi się fala' },
      { id: 'C', text: '340 km/h w powietrzu i 1500 km/h w wodzie' },
      { id: 'D', text: '340 km/s w powietrzu i 1500 km/s w wodzie' }
    ],
    correctOptionId: 'A',
    explanation: 'Predkosc dzwieku: ok. 340 m/s w powietrzu, ok. 1500 m/s w wodzie. Predkosc zalezy od osrodka - w gestszych, sztywniejszych materialach jest wieksza. Jednostka: m/s, nie km/h ani km/s.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-015',
    text: 'Prędkość fali USG',
    options: [
      { id: 'A', text: 'w tkankach miękkich jest nieco większa niż w wodzie a w kościach znacznie większa' },
      { id: 'B', text: 'jest największa w próżni a najmniejsza w ciałach stałych' },
      { id: 'C', text: 'w tkankach miękkich jest podobna jak w powietrzu a w kościach znacznie większa' },
      { id: 'D', text: 'w kościach jest mniejsza niż w tkankach miękkich' }
    ],
    correctOptionId: 'A',
    explanation: 'Predkosc USG w tkankach miekkich (~1540 m/s) jest podobna do wody. W kosciach jest znacznie wieksza (~4000 m/s) ze wzgledu na wieksza sztywnosc. USG nie rozchodzi sie w prozni.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-016',
    text: 'Litotrypsja jest to metoda polegająca na stosowaniu',
    options: [
      { id: 'A', text: 'infradźwięków do rozbijania kamieni nerkowych' },
      { id: 'B', text: 'podczerwieni do termicznego rozbijania kamieni nerkowych' },
      { id: 'C', text: 'promieniowania rentgenowskiego do obrazowania wnętrza organizmu' },
      { id: 'D', text: 'ultradźwięków do rozbijania kamieni nerkowych' }
    ],
    correctOptionId: 'D',
    explanation: 'Litotrypsja (ESWL) wykorzystuje ultradzwieki o duzym natezeniu do rozbijania kamieni nerkowych i zolciowych. Fale USG sa fokusowane na kamieniu, powodujac jego fragmentacje bez ingerencji chirurgicznej.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-017',
    text: 'Współczynnik osłabiania ultradźwięków w tkankach zależy od zjawisk',
    options: [
      { id: 'A', text: 'absorpcji i załamania' },
      { id: 'B', text: 'rozpraszania i absorpcji' },
      { id: 'C', text: 'rozpraszania i odbicia' },
      { id: 'D', text: 'załamania i odbicia' }
    ],
    correctOptionId: 'B',
    explanation: 'Oslabienie USG w tkankach wynika glownie z absorpcji (zamiana energii na cieplo) i rozpraszania (zmiana kierunku propagacji). Odbicie i zalamania sa oddzielnymi zjawiskami na granicach osrodkow.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-018',
    text: 'Współczynnik rozpraszania zależy od zjawiska (f – częstotliwość fali)',
    options: [
      { id: 'A', text: 'rozpraszania Tyndala (dla którego jest proporcjonalny do f^4) i rozpraszania Reyleigha (dla którego jest proporcjonalny do f)' },
      { id: 'B', text: 'rozpraszania Tyndala (dla którego jest proporcjonalny do f^2) i rozpraszania Reyleigha (dla którego jest proporcjonalny do f^4)' },
      { id: 'C', text: 'rozpraszania Reyleigha (dla którego jest proporcjonalny do f^2) i rozpraszania Tyndala (dla którego jest proporcjonalny do f^4)' },
      { id: 'D', text: 'rozpraszania Reyleigha (dla którego jest proporcjonalny do f) i rozpraszania Tyndala (dla którego jest proporcjonalny do f^2)' }
    ],
    correctOptionId: 'B',
    explanation: 'Rozpraszanie Rayleigha: proporcjonalne do f^4. Rozpraszanie Tyndalla (Mie): proporcjonalne do f^2. Wyzsze czestotliwosci = wieksze rozpraszanie.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-019',
    text: 'Rozpraszanie Rayleigha cechuje się tym, że rozmiary struktur rozpraszających są',
    options: [
      { id: 'A', text: 'dużo mniejsze od długości fali ultradźwiękowej' },
      { id: 'B', text: 'porównywalne z długością fali ultradźwiękowej' },
      { id: 'C', text: 'dużo większe od długości fali ultradźwiękowej' },
      { id: 'D', text: 'nie mają związku z długością fali ultradźwiękowej' }
    ],
    correctOptionId: 'A',
    explanation: 'Rozpraszanie Rayleigha zachodzi gdy rozmiary struktur rozpraszajacych sa duzo mniejsze od dlugosci fali (d << lambda). Typowe dla malych czastek, silnie zalezy od czestotliwosci (~f^4).',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-020',
    text: 'Rozpraszanie Tyndalla cechuje się tym, że rozmiary struktur rozpraszających są',
    options: [
      { id: 'A', text: 'nie mają związku z długością fali ultradźwiękowej' },
      { id: 'B', text: 'dużo większe od długości fali ultradźwiękowej' },
      { id: 'C', text: 'porównywalne z długością fali ultradźwiękowej' },
      { id: 'D', text: 'dużo mniejsze od długości fali ultradźwiękowej' }
    ],
    correctOptionId: 'C',
    explanation: 'Rozpraszanie Tyndalla (Mie) zachodzi gdy rozmiary struktur sa porownywalne z dlugoscia fali (d ~ lambda). Wystepuje np. na erytrocytach w USG. Zaleznosc od czestotliwosci: ~f^2.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-021',
    text: 'Zdolność rozdzielcza w USG',
    options: [
      { id: 'A', text: 'jest wprost proporcjonalna do długości fali' },
      { id: 'B', text: 'nie zależy od częstotliwości i długości fali' },
      { id: 'C', text: 'jest wprost proporcjonalna zarówno do długości jak i częstotliwości fali' },
      { id: 'D', text: 'jest wprost proporcjonalna do częstotliwości fali' }
    ],
    correctOptionId: 'D',
    explanation: 'Zdolnosc rozdzielcza USG jest wprost proporcjonalna do czestotliwosci (odwrotnie proporcjonalna do dlugosci fali). Wyzsze czestotliwosci daja lepsza rozdzielczosc, ale mniejsza penetracje.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-022',
    text: 'Impedancja akustyczna ośrodka',
    options: [
      { id: 'A', text: 'jest sumą prędkości fali i gęstości ośrodka' },
      { id: 'B', text: 'jest różnicą prędkości fali i gęstości ośrodka' },
      { id: 'C', text: 'jest ilorazem prędkości fali i gęstości ośrodka' },
      { id: 'D', text: 'jest iloczynem prędkości fali i gęstości ośrodka' }
    ],
    correctOptionId: 'D',
    explanation: 'Impedancja akustyczna Z = rho * v (iloczyn gestosci osrodka i predkosci fali). Jednostka: kg/(m^2*s) lub rayl. Roznica impedancji determinuje odbicie na granicach osrodkow.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-023',
    text: 'Odbicie ultradźwięków od granicy między dwoma ośrodkami',
    options: [
      { id: 'A', text: 'jest stosunkowo niewielkie na granicy powietrze tkanka' },
      { id: 'B', text: 'zależy od różnicy impedancji akustycznych obu ośrodków' },
      { id: 'C', text: 'zależy od prędkości fali w ośrodkach a nie zależy od gęstości ośrodków' },
      { id: 'D', text: 'zależy od iloczynu impedancji akustycznych obu ośrodków' }
    ],
    correctOptionId: 'B',
    explanation: 'Wspolczynnik odbicia USG zalezy od roznicy impedancji akustycznych obu osrodkow: R = [(Z2-Z1)/(Z2+Z1)]^2. Im wieksza roznica impedancji, tym silniejsze odbicie (np. tkanka-powietrze: prawie 100%).',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-024',
    text: 'Współczynnik odbicia fali USG jest definiowany, jako',
    options: [
      { id: 'A', text: 'iloczyn natężeń fali odbitej i padającej' },
      { id: 'B', text: 'iloraz ciśnień akustycznych fali odbitej do padającej' },
      { id: 'C', text: 'iloraz ciśnień akustycznych fali padającej do odbitej' },
      { id: 'D', text: 'iloraz natężeń fali odbitej do padającej' }
    ],
    correctOptionId: 'D',
    explanation: 'Wspolczynnik odbicia R = I_odbita / I_padajaca (iloraz natezen). Okresla jaka czesc energii fali zostaje odbita na granicy osrodkow. Dla cisnien: r = p_odbite / p_padajace.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-025',
    text: 'Metoda echograficzna, (pozwalająca obliczyć odległości struktur odbijających w organizmie) polega na pomiarze',
    options: [
      { id: 'A', text: 'czasu powrotu echa USG' },
      { id: 'B', text: 'długości fali powracającego echa USG' },
      { id: 'C', text: 'częstotliwości powracającego echa fali USG' },
      { id: 'D', text: 'czasu zaniku echa USG' }
    ],
    correctOptionId: 'A',
    explanation: 'Metoda echograficzna: wysylamy impuls USG i mierzymy czas powrotu echa. Znajac predkosc USG w tkance (ok. 1540 m/s), obliczamy odleglosc: d = v*t/2 (dzielimy przez 2, bo fala pokonuje droge tam i z powrotem).',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-026',
    text: 'Strefowe wzmacnianie ech USG polega na tym, że',
    options: [
      { id: 'A', text: 'im głębiej położona struktura odbijająca tym silniejsze wzmocnienie powracającego impulsu' },
      { id: 'B', text: 'wzmocnieniu podlegają sygnały, których amplituda jest co najmniej dwukrotnie mniejsza od amplitudy wysyłanej fali USG' },
      { id: 'C', text: 'wzmocnienie zachodzi tylko dla stref najdalej położonych' },
      { id: 'D', text: 'im głębiej położona struktura odbijająca tym mniejsze wzmocnienie powracającego impulsu' }
    ],
    correctOptionId: 'A',
    explanation: 'Strefowe wzmacnianie (TGC - Time Gain Compensation) kompensuje tlumienie fali w tkankach. Im glebiej polozana struktura, tym bardziej wzmacniamy sygnal echa - wyrownujac jasnosc obrazu na roznych glebokosciach.',
    topic: 'W-3',
  },
  {
    id: 'biofiz-w3-027',
    text: 'Dla fali ultradźwiękowej',
    options: [
      { id: 'A', text: 'jej prędkość jest znacznie mniejsza od prędkości przepływu krwi w aorcie' },
      { id: 'B', text: 'prędkość rozchodzenia się w powietrzu jest większa niż w wodzie' },
      { id: 'C', text: 'jej prędkość jest wielokrotnie większa od prędkości przepływu krwi w aorcie' },
      { id: 'D', text: 'jej prędkość jest porównywalna do prędkości przepływu krwi w aorcie' }
    ],
    correctOptionId: 'C',
    explanation: 'Predkosc USG w tkankach: ok. 1500 m/s. Predkosc krwi w aorcie: ok. 1 m/s. Roznica: ok. 1500-krotna. USG jest znacznie szybsze niz przeplyw krwi, co umozliwia obrazowanie w czasie rzeczywistym.',
    topic: 'W-3',
  }
];

// W-4: 34 pytań
export const BIOFIZ_W4_QUESTIONS: Question[] = [
  {
    id: 'biofiz-w4-001',
    text: 'Promieniowanie rentgenowskie',
    options: [
      { id: 'A', text: 'jest pochłaniane tylko przez tkanki o odpowiednio dużej gęstości' },
      { id: 'B', text: 'jest jednakowo pochłaniane przez różne tkanki' },
      { id: 'C', text: 'jest mocniej pochłaniane przez tkanki o większej gęstości i zawierające pierwiastki o większej masie atomowej' },
      { id: 'D', text: 'jest mocniej pochłaniane przez tkanki o mniejszej gęstości i zawierające pierwiastki o mniejszej masie atomowej' }
    ],
    correctOptionId: 'C',
    explanation: 'Promieniowanie RTG jest mocniej pochlaniane przez tkanki o wiekszej gestosci i zawierajace pierwiastki o wiekszej liczbie atomowej Z. Dlatego kosci (Ca) sa jasne na RTG, a tkanki miekkie ciemniejsze.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-002',
    text: 'Promieniowanie rentgenowskie',
    options: [
      { id: 'A', text: 'jest promieniowaniem niejonizującym, oddziałującym z elektronami wszystkich powłok' },
      { id: 'B', text: 'jest falą podłużną, powodującą jonizację materii' },
      { id: 'C', text: 'jest falą elektromagnetyczną, jest szkodliwe ze względu na jonizowanie materii i oddziałuje z elektronami powłok wewnętrznych' },
      { id: 'D', text: 'jest promieniowaniem jonizującym, oddziałującym z elektronami powłok walencyjnych' }
    ],
    correctOptionId: 'C',
    explanation: 'Promieniowanie RTG to fala elektromagnetyczna (nie podluzna!) o wysokiej energii, powodujaca jonizacje materii. Oddzialuje glownie z elektronami powlok wewnetrznych (efekt fotoelektryczny, Compton).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-003',
    text: 'Wzór Ef = h · ν = h · c / λ przedstawia energią fotonu, przy czym',
    options: [
      { id: 'A', text: 'λ jest stałą Plancka, v jest prędkością rozchodzenia się promieniowania, h jest długością fali promieniowania a c jest częstotliwością' },
      { id: 'B', text: 'v jest stałą Plancka, c jest prędkością rozchodzenia się promieniowania, λ jest długością fali promieniowania a h jest częstotliwością' },
      { id: 'C', text: 'h jest stałą Plancka, c jest prędkością rozchodzenia się promieniowania, λ jest długością fali promieniowania a v jest częstotliwością' },
      { id: 'D', text: 'h jest stałą Plancka, c jest prędkością rozchodzenia się promieniowania, v jest długością fali promieniowania a λ jest częstotliwością' }
    ],
    correctOptionId: 'C',
    explanation: 'E = h*nu = h*c/lambda, gdzie: h - stala Plancka (6.63*10^-34 J*s), c - predkosc swiatla, lambda - dlugosc fali, nu (v) - czestotliwosc. To podstawowe rownanie Plancka dla energii fotonu.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-004',
    text: 'Natężenie promieniowania definiuje wzór',
    options: [
      { id: 'A', text: 'I = E / S · t, gdzie E jest energią fali, S jest powierzchnią przez którą fala przechodzi a t - jest czasem przejścia fali przez powierzchnię S' },
      { id: 'B', text: 'I = E / S, gdzie E jest energią fali a S jest powierzchnią przez którą fala przechodzi' },
      { id: 'C', text: 'I = P/ t, gdzie P jest mocą fali a t - jest czasem przejścia fali o mocy P' },
      { id: 'D', text: 'I = E / P · t, gdzie P jest mocą fali, S jest powierzchnią przez którą fala przechodzi a t - jest czasem przejścia fali przez powierzchnię S' }
    ],
    correctOptionId: 'A',
    explanation: 'Natezenie promieniowania I = E/(S*t) = P/S, gdzie E to energia, S powierzchnia, t czas, P moc. Jednostka: W/m^2. To energia przypadajaca na jednostke powierzchni w jednostce czasu.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-005',
    text: 'Grubość połówkowego pochłaniania',
    options: [
      { id: 'A', text: 'jest to grubość ciała, dla której natężenie promieniowania rośnie dwukrotnie' },
      { id: 'B', text: 'jest to grubość ciała, dla której częstotliwość promieniowania maleje dwukrotnie' },
      { id: 'C', text: 'jest to grubość ciała, dla której natężenie promieniowania maleje dwukrotnie' },
      { id: 'D', text: 'jest to grubość ciała, dla której częstotliwość promieniowania rośnie dwukrotnie' }
    ],
    correctOptionId: 'C',
    explanation: 'Grubosc polowkowego pochlaniania (HVL - Half Value Layer) to grubosc materialu, przy ktorej natezenie promieniowania maleje o polowe. Im wieksza energia RTG, tym wieksza HVL.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-006',
    text: 'Oddziaływanie promieniowania rentgenowskiego z materią opisują zjawiska:',
    options: [
      { id: 'A', text: 'interferencji i odbicia' },
      { id: 'B', text: 'interferencji i efekt Comptona' },
      { id: 'C', text: 'załamania i interferencji' },
      { id: 'D', text: 'absorpcji i efekt Comptona' }
    ],
    correctOptionId: 'D',
    explanation: 'Promieniowanie RTG oddzialuje z materia glownie poprzez: absorpcje (efekt fotoelektryczny - foton jest calkowicie pochlaniany) i efekt Comptona (nieelastyczne rozproszenie fotonu na elektronie).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-007',
    text: 'Oddziaływanie Comptonowskie:',
    options: [
      { id: 'A', text: 'powoduje zmniejszenie zdolności rozdzielczej obrazów przy prześwietleniu rentgenowskim' },
      { id: 'B', text: 'może zwiększać lub zmniejszać zdolność rozdzielczą obrazów przy prześwietleniu rentgenowskim' },
      { id: 'C', text: 'powoduje zwiększenie zdolności rozdzielczej obrazów przy prześwietleniu rentgenowskim' },
      { id: 'D', text: 'nie wpływa na zdolność rozdzielczą obrazów przy prześwietleniu rentgenowskim' }
    ],
    correctOptionId: 'A',
    explanation: 'Efekt Comptona (rozproszenie) zmniejsza zdolnosc rozdzielcza obrazow RTG. Rozproszone fotony zmieniaja kierunek i docieraja do detektora, powodujac rozmycie obrazu i zmniejszenie kontrastu.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-008',
    text: 'Zjawisko odpowiedzialne za zmniejszenie kontrastu na zdjęciach rentgenowskich to:',
    options: [
      { id: 'A', text: 'zjawisko Comptona, polegające na zmianie kierunku rozchodzenia się fotonu po rozproszeniu' },
      { id: 'B', text: 'zjawisko absorpcji, powodujące zmianę kierunku rozchodzenia się fotonu' },
      { id: 'C', text: 'zjawisko załamania na niejednorodnościach tkanki' },
      { id: 'D', text: 'zjawisko odbicia na niejednorodnościach tkanki' }
    ],
    correctOptionId: 'A',
    explanation: 'Efekt Comptona polega na zmianie kierunku fotonu po rozproszeniu na elektronie. Te rozproszone fotony tworza "szum" na obrazie, zmniejszajac kontrast. Dlatego stosuje sie siatki przeciwrozproszeniowe.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-009',
    text: 'Miejsca na kliszy o większym zaczernieniu odpowiadają tkankom o:',
    options: [
      { id: 'A', text: 'mniejszym stopniu pochłaniania promieniowania rentgenowskiego' },
      { id: 'B', text: 'mniejszym stopniu odbicia promieniowania rentgenowskiego' },
      { id: 'C', text: 'większym stopniu pochłaniania promieniowania rentgenowskiego' },
      { id: 'D', text: 'większym stopniu odbicia promieniowania rentgenowskiego' }
    ],
    correctOptionId: 'A',
    explanation: 'Klisza RTG dziala jak negatyw: ciemniejsze miejsca = wiecej promieniowania doszlo = mniejsze pochlanianie przez tkanke. Kosci sa jasne (duze pochlanianie), pluca ciemne (male pochlanianie).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-010',
    text: 'Środki kontrastujące w rentgenografii mają za zadanie:',
    options: [
      { id: 'A', text: 'zwiększenie efektów rozproszenia promieniowania rentgenowskiego' },
      { id: 'B', text: 'zmniejszenie efektów rozproszenia promieniowania rentgenowskiego' },
      { id: 'C', text: 'zwiększenie kontrastu na zdjęciach rentgenowskich i powinny gromadzić się wybiórczo w określonych miejscach organizmu' },
      { id: 'D', text: 'zmniejszenie kontrastu na zdjęciach rentgenowskich i powinny być szybko wydalane z organizmu' }
    ],
    correctOptionId: 'C',
    explanation: 'Srodki kontrastowe (np. bar, jod) maja duza liczbe atomowa Z, silnie pochlaniaja RTG, zwiekszajac kontrast. Gromadza sie wybiórczo w okreslonych strukturach (np. jod w tarczycy, bar w przewodzie pokarmowym).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-011',
    text: 'Rola wysokiego napięcia w lampie rentgenowskiej polega na',
    options: [
      { id: 'A', text: 'przyśpieszaniu elektronów do dużych prędkości, poruszających się od anody do katody' },
      { id: 'B', text: 'hamowaniu elektronów, w trakcie którego emitowane jest widmo charakterystyczne' },
      { id: 'C', text: 'przyśpieszaniu elektronów do dużych prędkości, poruszających się od katody do anody' },
      { id: 'D', text: 'hamowaniu elektronów, w trakcie którego emitowane jest widmo ciągłe' }
    ],
    correctOptionId: 'C',
    explanation: 'Wysokie napiecie (ok. 100 kV) przysiesza elektrony od katody (zrodlo e-) do anody (tarcza). Na anodzie elektrony sa hamowane, emitujac promieniowanie RTG (hamowania i charakterystyczne).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-012',
    text: 'Aby uwidocznić naczynia krwionośne w prześwietleniu rentgenowskim należy wprowadzić kontrast poprzez',
    options: [
      { id: 'A', text: 'iniekcję do naczynia krwionośnego w dowolnym miejscu naczynia' },
      { id: 'B', text: 'inhalację do dróg oddechowych' },
      { id: 'C', text: 'iniekcję do naczynia krwionośnego przed rozwidleniem' },
      { id: 'D', text: 'iniekcję do naczynia krwionośnego za rozwidleniem' }
    ],
    correctOptionId: 'C',
    explanation: 'Kontrast do angiografii podaje sie przed rozwidleniem naczynia - wtedy przeplynie do wszystkich odgalezien. Za rozwidleniem wypenil by tylko jedno naczynia.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-013',
    text: 'Jaka część energii rozpędzonych elektronów w lampie rentgenowskiej zamienia się na promieniowanie rentgenowskie',
    options: [
      { id: 'A', text: 'około 50%, reszta energii zamienia się na ciepło i pracę potrzebną na wybicie elektronów z anody' },
      { id: 'B', text: 'około 1%, reszta energii zamienia się na ciepło' },
      { id: 'C', text: 'około 10%, reszta energii zamienia się na ciepło i pracę potrzebną na wybicie elektronów z katody' },
      { id: 'D', text: 'około 10%, reszta energii zamienia się na ciepło' }
    ],
    correctOptionId: 'B',
    explanation: 'Tylko ok. 1% energii elektronow zamienia sie na promieniowanie RTG. Reszta (99%) zamienia sie na cieplo, dlatego anoda wymaga intensywnego chlodzenia (anoda wirujaca, chlodzenie wodne/olejowe).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-014',
    text: 'Napięcie w lampie rentgenowskiej przyśpieszające elektrony jest rzędu:',
    options: [
      { id: 'A', text: '100V' },
      { id: 'B', text: '1kV' },
      { id: 'C', text: '1V' },
      { id: 'D', text: '100 kV' }
    ],
    correctOptionId: 'D',
    explanation: 'Napiecie w lampie RTG wynosi ok. 40-150 kV (kilovolty) w diagnostyce. Wyzsze napiecie = wieksza energia fotonow (krotsza fala), wieksza penetracja, mniejsze roznice kontrastu.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-015',
    text: 'Obwód żarzenia katody ma na celu:',
    options: [
      { id: 'A', text: 'rozpędzenie elektronów do dużej prędkości' },
      { id: 'B', text: 'rozgrzania katody tak aby łatwiej pochłaniała elektrony' },
      { id: 'C', text: 'rozgrzania katody tak aby w jej pobliżu pojawiły się elektrony' },
      { id: 'D', text: 'hamowanie elektronów docierających do katody' }
    ],
    correctOptionId: 'C',
    explanation: 'Obwod zarzenia (6-12 V) rozgrzewa katode do ok. 2000°C, powodujac emisje termoelektronowa - elektrony "wyparowuja" z powierzchni metalu i sa gotowe do przyspieszenia w kierunku anody.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-016',
    text: 'Środki kontrastujące w prześwietleniu rentgenowskim muszą spełniać warunki:',
    options: [
      { id: 'A', text: 'posiadają odpowiednio dużą liczbę atomową, kumulują się w tkankach, wchodzą w reakcje metaboliczne' },
      { id: 'B', text: 'nie wchodzą w reakcje metaboliczne, posiadają odpowiednio małą liczbę atomową, kumulują się w tkankach' },
      { id: 'C', text: 'nie wchodzą w reakcje metaboliczne, posiadają odpowiednio dużą liczbę atomową, są szybko wydalane z organizmu' },
      { id: 'D', text: 'są szybko wydalane z organizmu, kumulują się w tkankach, posiadają odpowiednio małą liczbę atomową' }
    ],
    correctOptionId: 'C',
    explanation: 'Srodki kontrastowe: (1) nie wchodza w reakcje metaboliczne - sa obojetne, (2) maja duza liczbe atomowa Z - silnie pochlaniaja RTG, (3) sa szybko wydalane - minimalizuja ekspozycje organizmu.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-017',
    text: 'Widmo promieniowania lampy rentgenowskiej składa się z:',
    options: [
      { id: 'A', text: 'widma ciągłego powstającego na skutek hamowania elektronów na anodzie i widma charakterystycznego powstającego po wybiciu elektronów z wewnętrznych powłok atomów anody' },
      { id: 'B', text: 'widma charakterystycznego powstającego na skutek hamowania elektronów na katodzie i widma ciągłego powstającego po wybiciu elektronów z wewnętrznych powłok atomów katody' },
      { id: 'C', text: 'widma charakterystycznego powstającego na skutek hamowania elektronów na anodzie i widma ciągłego powstającego po wybiciu elektronów z wewnętrznych powłok atomów anody' },
      { id: 'D', text: 'widma ciągłego powstającego na skutek hamowania elektronów na katodzie i widma charakterystycznego powstającego po wybiciu elektronów z wewnętrznych powłok atomów katody' }
    ],
    correctOptionId: 'A',
    explanation: 'Widmo RTG sklada sie z: widma ciaglego (Bremsstrahlung - hamowanie elektronow na anodzie, caly zakres energii) + widma charakterystycznego (przeskoki elektronow miedzy powlokami atomow anody, dyskretne linie).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-018',
    text: 'Dwukrotne zwiększenie wysokiego napięcia w lampie rentgenowskiej spowoduje:',
    options: [
      { id: 'A', text: 'dwukrotne zwiększenie granicy krótkofalowej promieniowania i zmniejszenie natężenia promieniowania w całym zakresie widma' },
      { id: 'B', text: 'dwukrotne zmniejszenie granicy krótkofalowej promieniowania i zwiększenie natężenia promieniowania w całym zakresie widma' },
      { id: 'C', text: 'dwukrotne zwiększenie granicy krótkofalowej promieniowania i zwiększenie natężenia promieniowania w całym zakresie widma' },
      { id: 'D', text: 'dwukrotne zmniejszenie granicy krótkofalowej promieniowania i zmniejszenie natężenia promieniowania w całym zakresie widma' }
    ],
    correctOptionId: 'B',
    explanation: 'Podwojenie napiecia: lambda_min = hc/(eU), wiec 2x U -> lambda_min/2 (granica krotkofalowa maleje dwukrotnie). Natezenie promieniowania rosnie proporcjonalnie do U^2.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-019',
    text: 'Widmo charakterystyczne serii K otrzymamy po wybiciu elektronu z powłoki:',
    options: [
      { id: 'A', text: 'pierwszej i przeskoku elektronów z wyższych powłok na wolną orbitę' },
      { id: 'B', text: 'drugiej i przeskoku elektronów z niższych powłok na wolną orbitę' },
      { id: 'C', text: 'pierwszej i powrotu wybitych elektronów na wolną orbitę' },
      { id: 'D', text: 'drugiej i przeskoku elektronów z wyższych powłok na wolną orbitę' }
    ],
    correctOptionId: 'A',
    explanation: 'Seria K: elektron z powloki K (pierwszej, najblizszej jadra) jest wybijany, a elektrony z wyzszych powlok (L, M...) "spadaja" na wolne miejsce, emitujac fotony charakterystyczne.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-020',
    text: 'Rentgenowska tomografia komputerowa:',
    options: [
      { id: 'A', text: 'pozwala otrzymać obrazy wnętrza organizmu poprzez analizę promieniowania rozproszonego' },
      { id: 'B', text: 'polega na otrzymywaniu obrazów wnętrza organizmu poprzez analizę pochłaniania wiązki rentgenowskiej przechodzącej przez warstwy ciała z różnych kierunków' },
      { id: 'C', text: 'może być stosowana do obrazowania wnętrza organizmu przy zastosowaniu silnego pola magnetycznego' },
      { id: 'D', text: 'może być stosowana do obrazowania wnętrza organizmu przy zastosowaniu silnego pola elektrycznego' }
    ],
    correctOptionId: 'B',
    explanation: 'Tomografia komputerowa (CT) analizuje rozne stopnie pochlaniania wiazki RTG przez tkanki. Na tej podstawie rekonstruuje obraz przekroju ciala (nie wykorzystuje pola magnetycznego - to MRI).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-021',
    text: 'Najmniejszy element objętościowy analizowany w tomografii komputerowej nazywamy',
    options: [
      { id: 'A', text: 'bokslem' },
      { id: 'B', text: 'pikslem lub wokslem w zależności od typu tomografii' },
      { id: 'C', text: 'wokslem' },
      { id: 'D', text: 'pikslem' }
    ],
    correctOptionId: 'C',
    explanation: 'Woksel (voxel = volume element) to najmniejszy element objetosciowy w CT/MRI. Piksel to element 2D obrazu. Woksel ma wymiary: szerokosc x wysokosc x grubosc warstwy.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-022',
    text: 'Skanery CAT pierwszej generacji wykonywały prześwietlenia jednej warstwy:',
    options: [
      { id: 'A', text: 'bez liniowego przemieszczania źródła i detektora z powtarzanym prześwietleniem po obrocie co 1o w zakresie od 0o do 360o' },
      { id: 'B', text: 'z liniowym przemieszczeniem źródła i detektora powtarzanymi po obrocie co 1o w zakresie od 0o do 180o' },
      { id: 'C', text: 'z liniowym przemieszczeniem źródła i detektora powtarzanymi po obrocie co 10o w zakresie od 0o do 180o' },
      { id: 'D', text: 'bez liniowego przemieszczania źródła i detektora z powtarzanym prześwietleniem po obrocie co 10o w zakresie od 0o do 180o' }
    ],
    correctOptionId: 'B',
    explanation: 'Skanery CT 1. generacji: wiazka olowkowa, liniowy przesuw lampy i detektora, pomiar powtarzany po obrocie o 1 stopien w zakresie 0-180 stopni. Czas skanowania: ok. 5 minut na warstwe.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-023',
    text: 'Projekcja w CAT jest określona wzorem (I - natężenie wiązki padającej, I - natężenie wiązki o przechodzącej, d - grubość woksla)',
    options: [
      { id: 'A', text: 'P = d ln(I /I) i jest równa iloczynowi współczynników pochłaniania woksli przez które przechodzi o promieniowanie' },
      { id: 'B', text: 'P = (1/d) ln(I /I) i jest równa iloczynowi współczynników pochłaniania woksli przez które o przechodzi promieniowanie' },
      { id: 'C', text: 'P = (1/d) ln(I /I) i jest równa sumie współczynników pochłaniania woksli przez które o przechodzi promieniowanie' },
      { id: 'D', text: 'P = d ln(I /I) i jest równa sumie współczynników pochłaniania woksli przez które przechodzi o promieniowanie' }
    ],
    correctOptionId: 'C',
    explanation: 'Projekcja w CAT: P = (1/d)·ln(I₀/I) = Σμᵢ (suma, nie iloczyn!). Logarytm przekształca osłabienie wykładnicze I=I₀·e^(-Σμᵢ·d) w sumę liniową. To pozwala na rekonstrukcję obrazu algorytmem.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-024',
    text: 'Skala Hounsfielda',
    options: [
      { id: 'A', text: 'pozwala odwzorować współczynniki rozpraszania woksli prześwietlanych tkanek na skalę szarości, większa wartość w SH odpowiada jaśniejszemu punktowi na obrazie tomograficznym' },
      { id: 'B', text: 'pozwala odwzorować współczynniki pochłaniania woksli prześwietlanych tkanek na skalę szarości, większa wartość w SH odpowiada ciemniejszemu punktowi na obrazie tomograficznym' },
      { id: 'C', text: 'pozwala odwzorować współczynniki pochłaniania woksli prześwietlanych tkanek na skalę szarości, większa wartość w SH odpowiada jaśniejszemu punktowi na obrazie tomograficznym' },
      { id: 'D', text: 'pozwala odwzorować współczynniki rozpraszania woksli prześwietlanych tkanek na skalę szarości, większa wartość w SH odpowiada ciemniejszemu punktowi na obrazie tomograficznym' }
    ],
    correctOptionId: 'C',
    explanation: 'Skala Hounsfielda: HU = 1000·(μ-μ_woda)/μ_woda. Większy μ (pochłanianie, nie rozpraszanie!) → większy HU → JAŚNIEJSZY piksel. Woda=0, powietrze=-1000, kość kompaktowa=+1000. To liniowa skala pochłaniania względem wody.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-025',
    text: 'W tomografach drugiej generacji zastosowano wiązkę:',
    options: [
      { id: 'A', text: 'wachlarzykowatą (o kącie rozwartości 10o) z przesuwem liniowym i powtórnym pomiarem po obrocie o 10o w zakresie od 0o do 180o dla jednej warstwy' },
      { id: 'B', text: 'liniową, z powtarzanymi pomiarami po obrocie o 10o w zakresie od 0o do 180o dla jednej warstwy' },
      { id: 'C', text: 'liniową, z powtarzanymi pomiarami po obrocie o 10o w zakresie od 0o do 360o dla jednej warstwy' },
      { id: 'D', text: 'wachlarzykowatą (o kącie rozwartości 60o) z przesuwem liniowym i powtórnym pomiarem po obrocie o 60o w zakresie od 0o do 360o dla jednej warstwy' }
    ],
    correctOptionId: 'A',
    explanation: 'CT 2. generacji: wiazka wachlarzowa (ok. 10 stopni), kilka detektorow, przesuw liniowy + obrot. Szybsze niz 1. generacja dzieki pomiarowi kilku projekcji jednoczesnie.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-026',
    text: 'W tomografach trzeciej generacji wykorzystuje się wiązki rentgenowskie:',
    options: [
      { id: 'A', text: 'o rozwartości 60o i ciągłym pomiarze dla warstwy w zakresie od 0o do 360o' },
      { id: 'B', text: 'o rozwartości 30o i ciągłym pomiarze dla warstwy w zakresie od 0o do 180o' },
      { id: 'C', text: 'o rozwartości 30o i ciągłym pomiarze dla warstwy w zakresie od 0o do 360o' },
      { id: 'D', text: 'o rozwartości 60o i ciągłym pomiarze dla warstwy w zakresie od 0o do 180o' }
    ],
    correctOptionId: 'A',
    explanation: 'CT 3. generacji: wiazka wachlarzowa o rozwartosci ok. 30-60 stopni, obejmuje caly przekroj pacjenta. Lampa i detektory obracaja sie razem o 360 stopni. Czas: ok. 2-10 sekund.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-027',
    text: 'Zwiększenie generacji tomografu rentgenowskiego wiąże się ze zwiększeniem:',
    options: [
      { id: 'A', text: 'liczby lamp rentgenowskich w tomografie' },
      { id: 'B', text: 'natężenia wiązki padającej i wydłużeniem czasu pomiaru dla jednej warstwy' },
      { id: 'C', text: 'ilości detektorów i zmniejszeniem czasu potrzebnego do wykonania pomiarów dla jednej warstwy' },
      { id: 'D', text: 'dawki pochłoniętej przez pacjenta' }
    ],
    correctOptionId: 'C',
    explanation: 'Wyzsze generacje CT = wiecej detektorow, szybsze skanowanie, krotsza ekspozycja, mniejsza dawka promieniowania dla pacjenta przy lepszej jakosci obrazu.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-028',
    text: 'Czwarta generacja tomografów rtg składa się z:',
    options: [
      { id: 'A', text: 'nieruchomej lampy rtg i ruchomej matrycy detektorów obracających się w sposób ciągły wokół pacjenta. Wykorzystuje się wiązkę wachlarzykowatą o kacie rozwartości 180o' },
      { id: 'B', text: 'dookólnej matrycy detektorów i ruchomej lampy rtg obracającej w sposób ciągły wokół pacjenta. Wykorzystuje się wiązkę wachlarzykowatą o kacie rozwartości 30o' },
      { id: 'C', text: 'ruchomej matrycy detektorów i ruchomej lampy rtg obracających się w sposób ciągły wokół pacjenta. Wykorzystuje się wiązkę wachlarzykowatą o kacie rozwartości 30o' },
      { id: 'D', text: 'dookólnej matrycy detektorów i ruchomej lampy rtg obracającej w sposób ciągły wokół pacjenta. Wykorzystuje się wiązkę wachlarzykowatą o kacie rozwartości 60o' }
    ],
    correctOptionId: 'D',
    explanation: 'IV generacja tomografu: dookólny pierścień detektorów (stały) + obracająca się lampa RTG. Wiązka wachlarzykowa o kącie ~60° (nie 30° ani 180°). To pozwala na ciągły obrót bez kabli (slip ring).',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-029',
    text: 'Dawka skuteczna promieniowania jonizującego dla człowieka od tła wynosi:',
    options: [
      { id: 'A', text: '2.5 mSv' },
      { id: 'B', text: '250 MSv' },
      { id: 'C', text: '0.25 kSv' },
      { id: 'D', text: '2.5 Sv' }
    ],
    correctOptionId: 'A',
    explanation: 'Naturalne promieniowanie tla (kosmiczne + ziemskie + radon) daje dawke ok. 2-3 mSv/rok dla przecietnego czlowieka. W Polsce ok. 2.5 mSv/rok. To dawka referencyjna do porownan.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-030',
    text: 'Rozróżniane różnice absorpcji w rentgenowskiej tomografii komputerowej są rzędu:',
    options: [
      { id: 'A', text: '0.5%' },
      { id: 'B', text: '15%' },
      { id: 'C', text: '5%' },
      { id: 'D', text: '10%' }
    ],
    correctOptionId: 'A',
    explanation: 'CT moze rozroznic roznice w pochłanianiu na poziomie ok. 0.5% (5 promili), znacznie lepiej niz konwencjonalne RTG (ok. 5-10%). Dlatego CT widzi tkanki miekkie lepiej.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-031',
    text: 'Szkodliwość promieniowania rentgenowskiego stosowanego w tomografii rentgenowskiej polega na:',
    options: [
      { id: 'A', text: 'wydzielaniu się wodoru w ośrodku przez który przechodzi promieniowanie' },
      { id: 'B', text: 'zwiększaniu temperatury ośrodka przez który przechodzi promieniowanie,' },
      { id: 'C', text: 'jonizacji ośrodka przez który przechodzi promieniowanie' },
      { id: 'D', text: 'rekombinacji jonów ośrodka przez który przechodzi promieniowanie' }
    ],
    correctOptionId: 'C',
    explanation: 'Szkodliwosc RTG polega na jonizacji materii - wybijaniu elektronow z atomow. To prowadzi do uszkodzen DNA, bialek, lipidow. Jonizacja moze inicjowac reakcje wolnorodnikowe.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-032',
    text: 'Rozwój tomografii komputerowej nakierowany jest na:',
    options: [
      { id: 'A', text: 'zwiększenie napromieniowania pacjenta i wydłużenie czasu skanowania' },
      { id: 'B', text: 'zwiększenie napromieniowania pacjenta i skrócenie czasu skanowania' },
      { id: 'C', text: 'zmniejszanie napromieniowania pacjenta i skrócenie czasu skanowania' },
      { id: 'D', text: 'zmniejszanie napromieniowania pacjenta i wydłużenie czasu skanowania' }
    ],
    correctOptionId: 'C',
    explanation: 'Rozwoj CT daży do: (1) zmniejszenia dawki dla pacjenta (bezpieczenstwo), (2) skrocenia czasu skanowania (komfort pacjenta, mniej artefaktow ruchowych). Czesciej, szybciej, bezpieczniej.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-033',
    text: 'Tomografia rentgenowska opiera się na różnym stopniu:',
    options: [
      { id: 'A', text: 'hamowania promieniowania przez tkanki' },
      { id: 'B', text: 'rozpraszania promieniowania przez tkanki' },
      { id: 'C', text: 'pochłaniania promieniowania przez tkanki' },
      { id: 'D', text: 'odbijania promieniowania przez tkanki' }
    ],
    correctOptionId: 'C',
    explanation: 'CT opiera sie na roznym stopniu pochlaniania (absorpcji) promieniowania RTG przez rozne tkanki. Rozne gestosci i skladz chemiczny = rozne wspolczynniki pochlaniania = rozny obraz.',
    topic: 'W-4',
  },
  {
    id: 'biofiz-w4-034',
    text: 'Dawki pochłonięte przez pacjenta podczas tomografii rentgenowskiej:',
    options: [
      { id: 'A', text: 'są znacznie większe od dawki promieniowania tła' },
      { id: 'B', text: 'są znacznie mniejsze od dawki promieniowania tła' },
      { id: 'C', text: 'nie mogą być porównywalne z dawką promieniowania tła ze względu na różne jednostki' },
      { id: 'D', text: 'są takie same jak dawka promieniowania tła' }
    ],
    correctOptionId: 'A',
    explanation: 'Dawka podczas CT (5-25 mSv) jest znacznie wieksza od rocznej dawki tla (ok. 2.5 mSv). Jedno badanie CT glowy to ok. 2 mSv, CT brzucha ok. 10-15 mSv.',
    topic: 'W-4',
  }
];

// W-5: 50 pytań
export const BIOFIZ_W5_QUESTIONS: Question[] = [
  {
    id: 'biofiz-w5-002',
    text: 'Indukcja pola magnetycznego w solenoidzie jest proporcjonalna do',
    options: [
      { id: 'A', text: 'natężenia prądu, długości solenoidu i liczby zwoi' },
      { id: 'B', text: 'natężenia prądu i długości solenoidu a odwrotnie proporcjonalna do liczby zwoi' },
      { id: 'C', text: 'natężenia prądu a odwrotnie proporcjonalna do liczby zwoi i długości solenoidu' },
      { id: 'D', text: 'natężenia prądu w zwojach i liczby zwoi a odwrotnie proporcjonalna do długości solenoidu' }
    ],
    correctOptionId: 'D',
    explanation: 'Indukcja w solenoidzie: B = mu_0 * n * I, gdzie n = N/L (liczba zwoi na jednostke dlugosci). Proporcjonalna do I i N, odwrotnie do L.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-003',
    text: 'Pole magnetyczne wewnątrz długiego solenoidu jest',
    options: [
      { id: 'A', text: 'jednorodne a jego kierunek określamy regułą lewej dłoni' },
      { id: 'B', text: 'niejednorodne a jego kierunek określamy regułą lewej dłoni' },
      { id: 'C', text: 'jednorodne a jego kierunek określamy regułą prawej dłoni' },
      { id: 'D', text: 'niejednorodne a jego kierunek określamy regułą prawej dłoni' }
    ],
    correctOptionId: 'C',
    explanation: 'Pole wewnatrz dlugiego solenoidu jest jednorodne (B = const). Kierunek okresla regula prawej dloni (palce - kierunek pradu, kciuk - kierunek B).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-004',
    text: 'Jądro atomowe posiada niezerowy moment magnetyczny w przypadku, gdy',
    options: [
      { id: 'A', text: 'spin i moment pędu są różne od zera' },
      { id: 'B', text: 'moment pędu jest różny od zera a spin jest równy zero' },
      { id: 'C', text: 'spin jest różny od zera a moment pędu jest równy zero' },
      { id: 'D', text: 'spin i moment pędu są równe zero' }
    ],
    correctOptionId: 'A',
    explanation: 'Jadro ma niezerowy moment magnetyczny gdy ma niezerowy spin. Spin jadra zalezy od liczby protonow i neutronow - nieparzysta suma = niezerowy spin.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-005',
    text: 'Jądra atomowe mające zerowy spin',
    options: [
      { id: 'A', text: 'mają nieparzystą liczbę protonów i parzystą liczbę neutronów' },
      { id: 'B', text: 'mają parzystą liczbę protonów i parzystą liczbę neutronów' },
      { id: 'C', text: 'mają parzystą liczbę protonów i nieparzystą liczbę neutronów' },
      { id: 'D', text: 'mają dowolną liczbę protonów i neutronów' }
    ],
    correctOptionId: 'B',
    explanation: 'Jadra o zerowym spinie: parzysta liczba protonow I parzysta liczba neutronow. Protony i neutrony paruja sie, ich spiny sie kompensuja.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-006',
    text: 'Rezonans jest zjawiskiem, w którym występuje przekaz energii między drgającymi układami',
    options: [
      { id: 'A', text: 'z najmniejszą amplitudą dla częstotliwości określonej przez strukturę układu odbierającego energię' },
      { id: 'B', text: 'z amplitudą proporcjonalną do częstotliwości określonej przez strukturę układu odbierającego energię' },
      { id: 'C', text: 'ale tylko w przypadku gdy układy są identyczne' },
      { id: 'D', text: 'z największą amplitudą dla częstotliwości określonej przez strukturę układu odbierającego energię' }
    ],
    correctOptionId: 'D',
    explanation: 'Rezonans: maksymalny przekaz energii gdy czestotliwosc wymuszenia = czestotliwosc wlasna ukladu. Amplituda drgań osiaga maksimum.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-007',
    text: 'Rezonans może zachodzić między',
    options: [
      { id: 'A', text: 'sprzężonymi wahadłami fizycznymi lub sprzężonymi układami elektrycznymi zawierającymi kondensator i cewkę indukcyjną' },
      { id: 'B', text: 'dowolnymi układami drgającymi' },
      { id: 'C', text: 'sprzężonymi układami elektrycznymi zawierającymi kondensatory połączone równolegle do siły elektromotorycznej' },
      { id: 'D', text: 'sprzężonymi wahadłami matematycznymi lub sprzężonymi układami elektrycznymi zawierającymi kondensator i opornik' }
    ],
    correctOptionId: 'A',
    explanation: 'Rezonans wystepuje miedzy sprzezonymi ukladami drgajacymi: wahadlami fizycznymi, obwodami elektrycznymi RLC. Uklady musza byc sprzezone (wymieniac energie).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-008',
    text: 'Dla próbki znajdującej się w obszarze bez zewnętrznego pola magnetycznego energię momentów magnetycznych spinów jądrowych są',
    options: [
      { id: 'A', text: 'jednakowe a ich wypadkowy wektor (magnetyzacja próbki) będzie równy zero' },
      { id: 'B', text: 'różne a ich wypadkowy wektor (magnetyzacja próbki) będzie różny od zera' },
      { id: 'C', text: 'jednakowe a ich wypadkowy wektor (magnetyzacja próbki) będzie różny od zera' },
      { id: 'D', text: 'różne a ich wypadkowy wektor (magnetyzacja próbki) będzie równy zero' }
    ],
    correctOptionId: 'A',
    explanation: 'Bez pola zewnetrznego: momenty magnetyczne jadra maja jednakowa energie niezaleznie od kierunku, ustawione chaotycznie - wypadkowa magnetyzacja = 0.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-009',
    text: 'Jeżeli umieścimy próbkę w silnym zewnętrznym polu magnetycznym to energie momentów magnetycznych jąder',
    options: [
      { id: 'A', text: 'będą uzależnione od ich kierunku względem pola magnetycznego i dla momentów skierowanych zgodnie z polem energia będzie większa niż w przypadku momentów skierowanych przeciwnie' },
      { id: 'B', text: 'będą uzależnione od ich kierunku względem pola magnetycznego i dla momentów skierowanych zgodnie z polem energia będzie mniejsza niż w przypadku momentów skierowanych przeciwnie' },
      { id: 'C', text: 'nie będą zależne od ich kierunku względem pola magnetycznego' },
      { id: 'D', text: 'będą większe niż w przypadku gdy nie było pola magnetycznego' }
    ],
    correctOptionId: 'B',
    explanation: 'W zewnetrznym polu B: energie momentow magnetycznych zaleza od kierunku (E = -mu*B*cos(theta)). Momenty rownolegle do B maja nizsza energie.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-010',
    text: 'Zjawisko Zeemana (dla jąder o spinie 1/2) polega na',
    options: [
      { id: 'A', text: 'rozproszeniu energii jąder w zewnętrznym polu magnetycznym ze względu na ich kierunek względem pola przy czym różnica między poziomami energii w jest proporcjonalna do B o' },
      { id: 'B', text: 'rozproszeniu energii jąder w zewnętrznym polu magnetycznym ze względu na ich kierunek względem pola przy czym różnica między poziomami energii jest odwrotnie proporcjonalna do B o' },
      { id: 'C', text: 'rozszczepieniu energii jąder w zewnętrznym polu magnetycznym (B ) ze względu na ich o kierunek względem pola przy czym różnica między poziomami energii jest odwrotnie proporcjonalna do B o' },
      { id: 'D', text: 'rozszczepieniu energii jąder w zewnętrznym polu magnetycznym (B ) ze względu na ich o kierunek względem pola przy czym różnica między poziomami energii jest proporcjonalna do B o' }
    ],
    correctOptionId: 'D',
    explanation: 'Efekt Zeemana: rozszczepienie poziomow energetycznych jadra w polu magnetycznym na 2I+1 podpoziomow. Dla spinu 1/2: dwa poziomy o roznej energii.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-011',
    text: 'Obsadzenie poziomów energetycznych jąder o spinie połówkowym w zewnętrznym polu magnetycznym opisuje równanie będące rozkładem',
    options: [
      { id: 'A', text: 'Boltzmana, gdzie N jest liczbą jąder o mniejszej energii a N2 jest liczbą jąder o większej energii' },
      { id: 'B', text: 'normalnym, gdzie N jest liczbą jąder o większej energii a N2 jest liczbą jąder o mniejszej energii' },
      { id: 'C', text: 'normalnym, gdzie N jest liczbą jąder o mniejszej energii a N2 jest liczbą jąder o większej energii' },
      { id: 'D', text: 'Boltzmana, gdzie N jest liczbą jąder o większej energii a N2 jest liczbą jąder o mniejszej energii' }
    ],
    correctOptionId: 'A',
    explanation: 'Rozklad Boltzmanna: N_nizszy/N_wyzszy = exp(delta_E/(kT)). Wiecej jader na nizszym poziomie energetycznym (stan rownowagi termicznej).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-012',
    text: 'Rozpatrując obsadzenie poziomów energetycznych jąder o spinie połówkowym znajdujących się w zewnętrznym polu magnetycznym możemy stwierdzić, że na niższym poziomie energetycznym jest',
    options: [
      { id: 'A', text: 'więcej jąder niż na wyższym, a wzbudzenia jądra z poziomu niższego na wyższy możemy dokonać stosując fale elektromagnetyczne z zakresu mikrofalowego' },
      { id: 'B', text: 'mniej jąder niż na wyższym, a wzbudzenia jądra z poziomu niższego na wyższy możemy dokonać stosując fale elektromagnetyczne z zakresu radiowego' },
      { id: 'C', text: 'więcej jąder niż na wyższym, a wzbudzenia jądra z poziomu niższego na wyższy możemy dokonać stosując fale elektromagnetyczne z zakresu radiowego' },
      { id: 'D', text: 'mniej jąder niż na wyższym, a wzbudzenia jądra z poziomu niższego na wyższy możemy dokonać stosując fale elektromagnetyczne z zakresu podczerwieni' }
    ],
    correctOptionId: 'C',
    explanation: 'Zgodnie z rozkładem Boltzmanna układy dążą do stanu o najniższej energii, dlatego na niższym poziomie energetycznym zawsze znajduje się statystyczna nadwyżka jąder. Ponieważ różnica energii między tymi poziomami w polu magnetycznym jest niewielka, do wywołania przeskoku na wyższy poziom wystarcza niskoenergetyczne promieniowanie z zakresu fal radiowych.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-014',
    text: 'W nieobecności zewnętrznego pola magnetycznego wektor namagnesowania jest',
    options: [
      { id: 'A', text: 'różny od zera a rozkład ustawienia kierunków momentów magnetycznych jest anizotropowy' },
      { id: 'B', text: 'różny od zera a rozkład ustawienia kierunków momentów magnetycznych jest izotropowy' },
      { id: 'C', text: 'równy zero a rozkład ustawienia kierunków momentów magnetycznych jest izotropowy' },
      { id: 'D', text: 'równy zero a rozkład ustawienia kierunków momentów magnetycznych jest anizotropowy' }
    ],
    correctOptionId: 'C',
    explanation: 'Bez pola zewnetrznego: momenty magnetyczne ustawione chaotycznie (izotropowo), suma wektorowa = 0, magnetyzacja M = 0.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-015',
    text: 'Magnetyzacja próbki w zewnętrznym polu magnetycznym jest proporcjonalna do',
    options: [
      { id: 'A', text: 'indukcji pola magnetycznego, kwadratu momentu magnetycznego jądra oraz liczby jąder w próbce' },
      { id: 'B', text: 'indukcji pola magnetycznego i do momentu magnetycznego jądra, a odwrotnie proporcjonalna do liczby jąder w próbce' },
      { id: 'C', text: 'momentu magnetycznego jądra oraz liczby jąder w próbce, a odwrotnie proporcjonalna do indukcji pola magnetycznego' },
      { id: 'D', text: 'indukcji pola magnetycznego, momentu magnetycznego jądra oraz liczby jąder w próbce' }
    ],
    correctOptionId: 'A',
    explanation: 'Magnetyzacja M proporcjonalna do: indukcji B, kwadratu momentu magnetycznego mu^2, liczby jader N, odwrotnie do temperatury T (prawo Curie).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-016',
    text: 'Precesja momentu magnetycznego skierowanego pod kątem względem zewnętrznego pola magnetycznego zachodzi z częstotliwością określoną równaniem',
    options: [
      { id: 'A', text: '- nazywana częstotliwością Larmora' },
      { id: 'B', text: '- nazywana częstotliwością Boltzmana' },
      { id: 'C', text: '- nazywana długością Larmora' },
      { id: 'D', text: '- nazywana długością Boltzmana' }
    ],
    correctOptionId: 'A',
    explanation: 'Precesja momentu magnetycznego w polu B z czestotliwoscia Larmora: omega_L = gamma * B, gdzie gamma to wspolczynnik giromagnetyczny.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-017',
    text: 'W polu jednorodnym o indukcji B różne jądra precesują z o',
    options: [
      { id: 'A', text: 'różną częstotliwością a magnetyzacja próbki jest różna od zera i odwrotnie proporcjonalna do B o' },
      { id: 'B', text: 'różną częstotliwością a magnetyzacja próbki jest różna od zera i proporcjonalna do B o' },
      { id: 'C', text: 'jednakową częstotliwością a magnetyzacja próbki jest różna od zera i proporcjonalna do B o' },
      { id: 'D', text: 'jednakową częstotliwością a magnetyzacja próbki jest równa zero' }
    ],
    correctOptionId: 'B',
    explanation: 'Różne jądra (¹H, ¹³C, ³¹P) mają różne γ (stosunek gyromagnetyczny) → precesują z różnymi częstotliwościami Larmora: ω = γB. Magnetyzacja próbki M jest WPROST proporcjonalna do B₀ (prawo Curie): M ∝ B₀/T. Silniejsze pole → więcej spinów się ustawia równolegle → większa magnetyzacja. To podstawa wysokopolowego NMR - im silniejsze pole, tym lepszy sygnał!',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-018',
    text: 'Rolą pola radiowego (fal elektromagnetycznych z zakresu radiowego) w metodzie NMR jest',
    options: [
      { id: 'A', text: 'wytrącenie magnetyzacji z kierunku równoległego do zewnętrznego pola magnetycznego przy czym kąt o jaki zostanie obrócona magnetyzacja zależy od częstotliwości Larmora i czasu działania pola radiowego' },
      { id: 'B', text: 'wytrącenie magnetyzacji z kierunku prostopadłego do zewnętrznego pola magnetycznego przy czym kąt o jaki zostanie obrócona magnetyzacja nie zależy od częstotliwości Larmora, natomiast zależy od czasu działania pola radiowego' },
      { id: 'C', text: 'zwiększenie amplitudy magnetyzacji przy czym wzrost amplitudy magnetyzacji zależy od częstotliwości Larmora' },
      { id: 'D', text: 'zwiększenie amplitudy magnetyzacji przy czym wzrost amplitudy magnetyzacji nie zależy od częstotliwości Larmora' }
    ],
    correctOptionId: 'A',
    explanation: 'Pole RF (o czestotliwosci Larmora) wytraca magnetyzacje z kierunku rownoleglego do B0. Powoduje rezonansowa absorpcje energii i obrót magnetyzacji.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-019',
    text: 'Impuls π/2 jest impulsem powodującym obrót magnetyzacji o kąt 90°',
    options: [
      { id: 'A', text: 'przy czym zaobserwujemy precesję magnetyzacji z częstotliwością Boltzmana' },
      { id: 'B', text: 'przy czym zaobserwujemy precesję magnetyzacji z częstotliwością Larmora' },
      { id: 'C', text: 'przy czym impuls ten nie powoduje precesji magnetyzacji' },
      { id: 'D', text: 'i zmniejszenie jej amplitudy na skutek rozfazowania spinów' }
    ],
    correctOptionId: 'B',
    explanation: 'Impuls π/2 obraca M o 90° → M precesuje wokół B₀ z częstotliwością LARMORA (nie Boltzmana!). ω_Larmor = γB₀. To rezonansowa częstotliwość precesji. Boltzmann to rozkład obsadzeń poziomów energii.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-020',
    text: 'Sygnał NMR (sygnał swobodnej precesji) przedstawia wykres, przy czym na osi pionowej jest',
    options: [
      { id: 'A', text: 'długość wektora magnetyzacji' },
      { id: 'B', text: 'częstotliwość Larmora' },
      { id: 'C', text: 'składowa poprzeczna magnetyzacji' },
      { id: 'D', text: 'składowa podłużna magnetyzacji' }
    ],
    correctOptionId: 'C',
    explanation: 'Sygnal NMR (FID - free induction decay) to skladowa poprzeczna magnetyzacji Mxy - precesujaca i zanikajaca w czasie. Indukuje napiecie w cewce.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-021',
    text: 'Czas relaksacji T2 jest czasem potrzebnym na to aby',
    options: [
      { id: 'A', text: 'poprzeczna składowa magnetyzacji zmalała do 37% jej wartości początkowej' },
      { id: 'B', text: 'podłużna składowa magnetyzacji zmalała do 37% jej wartości początkowej' },
      { id: 'C', text: 'poprzeczna składowa magnetyzacji wzrosła do 63% magnetyzacji w stanie ustalonym' },
      { id: 'D', text: 'podłużna składowa magnetyzacji wzrosła do 63% magnetyzacji w stanie ustalonym' }
    ],
    correctOptionId: 'A',
    explanation: 'T2 (spin-spin): czas zaniku skladowej poprzecznej Mxy do 33-37% wartosci poczatkowej. Spowodowany rozfazowaniem spinow.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-022',
    text: 'Czas relaksacji T1 jest czasem potrzebnym na to aby',
    options: [
      { id: 'A', text: 'poprzeczna składowa magnetyzacji zmalała do 33-37% jej wartości początkowej' },
      { id: 'B', text: 'podłużna składowa magnetyzacji wzrosła do 63-67% jej wartości końcowej (maksymalnej)' },
      { id: 'C', text: 'podłużna składowa magnetyzacji zmalała do 33-37% jej wartości początkowej' },
      { id: 'D', text: 'poprzeczna składowa magnetyzacji wzrosła do 63-67% jej wartości końcowej (maksymalnej)' }
    ],
    correctOptionId: 'B',
    explanation: 'Czas T1 (relaksacja podłużna) opisuje proces powrotu układu do równowagi termodynamicznej, co skutkuje odbudową (wzrostem) namagnesowania wzdłuż linii pola magnetycznego. Zgodnie z definicją matematyczną, po czasie równym T1 składowa ta osiąga wartość $(1 - 1/e)$, czyli około 63% (w przybliżeniu podawanym w testach często jako 67%) swojej wartości maksymalnej.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-023',
    text: 'Przyczyną zaniku poprzecznej składowej magnetyzacji są',
    options: [
      { id: 'A', text: 'silne pole magnetyczne w próbce oraz oddziaływania magnetyczne pomiędzy sąsiadującymi jądrami' },
      { id: 'B', text: 'gradienty pola magnetycznego w próbce oraz fale elektromagnetyczne zakresu radiowego' },
      { id: 'C', text: 'oddziaływania magnetyczne pomiędzy momentami magnetycznymi jąder a siecią oraz jednorodność pola magnetycznego w próbce' },
      { id: 'D', text: 'oddziaływania magnetyczne pomiędzy sąsiadującymi jądrami oraz niejednorodności stałego pola magnetycznego w próbce' }
    ],
    correctOptionId: 'D',
    explanation: 'Zanik Mxy (relaksacja T2): oddzialywania spin-spin miedzy sasiednimi jadrami oraz niejednorodnosc pola magnetycznego (gradienty) powoduja rozfazowanie.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-024',
    text: 'Aby składowa podłużna magnetyzacji próbki zmalała do zera należy zastosować impuls',
    options: [
      { id: 'A', text: '2 π' },
      { id: 'B', text: 'π/2' },
      { id: 'C', text: 'π' },
      { id: 'D', text: 'π/4' }
    ],
    correctOptionId: 'B',
    explanation: 'Impuls π/2 (90°) obraca wektor magnetyzacji Mz o 90° → cała magnetyzacja trafia do płaszczyzny xy → Mz = 0, Mxy = maksymalna. To podstawowy impuls w NMR do obserwacji sygnału FID. Impuls π (180°) odwraca kierunek Mz (+z → -z), ale nie zeruje - używany w sekwencjach spin-echo do refokusowania. Jak kiwanie wahadła: 90° to poziomo (Mz=0), 180° to druga strona (Mz nadal ≠0)..',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-025',
    text: 'Czas relaksacji T2 w ciałach stałych jest',
    options: [
      { id: 'A', text: 'porównywalny z T1' },
      { id: 'B', text: 'niezależny od stosowanego pola magnetycznego' },
      { id: 'C', text: 'znacznie mniejszy niż czas T1' },
      { id: 'D', text: 'znacznie większy niż czas T1' }
    ],
    correctOptionId: 'C',
    explanation: 'W cialach stalych T2 << T1. Silne oddzialywania spin-spin powoduja szybki zanik Mxy (krotkie T2). T1 moze byc bardzo dlugie (minuty-godziny).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-026',
    text: 'Czas relaksacji T1 dla cieczy',
    options: [
      { id: 'A', text: 'jest porównywalny do czasu T2' },
      { id: 'B', text: 'znacznie mniejszy niż czas T2' },
      { id: 'C', text: 'silnie zależy od zastosowanego pola magnetycznego' },
      { id: 'D', text: 'znacznie większy niż czas T2' }
    ],
    correctOptionId: 'A',
    explanation: 'W cieczach T1 ≈ T2 (sekundy). Szybkie ruchy czasteczek usredniaja oddzialywania spin-spin, T2 zblizone do T1.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-027',
    text: 'Czas relaksacji T2',
    options: [
      { id: 'A', text: 'jest prawie niezależny od indukcji pola magnetycznego natomiast czas T1 silnie zależy od indukcji pola magnetycznego' },
      { id: 'B', text: 'i T1 są niezależne od indukcji pola magnetycznego' },
      { id: 'C', text: 'i T1 silnie zależą od indukcji pola magnetycznego' },
      { id: 'D', text: 'silnie zależy od indukcji pola magnetycznego natomiast czas T1 jest niezależny od indukcji pola magnetycznego' }
    ],
    correctOptionId: 'A',
    explanation: 'Czas T2 wynika z lokalnych oddziaływań między sąsiednimi spinami, które nie zależą od siły zewnętrznego pola magnetycznego, w przeciwieństwie do czasu T1, który wydłuża się w silniejszym polu ze względu na utrudnione przekazywanie energii do otoczenia przy wyższych częstotliwościach rezonansowych.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-028',
    text: 'Na obrazach tomograficznych NMR intensywności odcieni szarości poszczególnych piksli odpowiadać będą odpowiednim',
    options: [
      { id: 'A', text: 'wartościom czasów relaksacji T lub T 1 2' },
      { id: 'B', text: 'gęstościom tkanek' },
      { id: 'C', text: 'zawartościom pierwiastków ciężkich w tkankach' },
      { id: 'D', text: 'przewodnościom elektrycznym tkanek' }
    ],
    correctOptionId: 'A',
    explanation: 'Kontrast obrazu NMR zalezy od czasow relaksacji T1 i T2 (oraz gestosci protonow). Rozne tkanki maja rozne T1 i T2.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-029',
    text: 'Komórki nowotworowe w porównaniu do komórek zdrowych',
    options: [
      { id: 'A', text: 'różnią się czasami relaksacji zarówno T jak i T 1 2' },
      { id: 'B', text: 'różnią się czasami relaksacji T natomiast nie różnią się ze względu na czas relaksacji T 2 1' },
      { id: 'C', text: 'różnią się czasami relaksacji T natomiast nie różnią się ze względu na czas relaksacji T 1 2' },
      { id: 'D', text: 'mają jednakowe czasy relaksacji T i T 1 2' }
    ],
    correctOptionId: 'A',
    explanation: 'Komorki nowotworowe maja dluzsze T1 i T2 niz zdrowe (wiecej wody, inna struktura). To podstawa diagnostyki nowotworow w MRI.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-030',
    text: 'Woksel jest to',
    options: [
      { id: 'A', text: 'największa powierzchnia analizowana w tomografii natomiast pixel jest to największy element obrazu otrzymywanego w tomografii' },
      { id: 'B', text: 'największa objętość analizowana w tomografii natomiast pixel jest to największy element obrazu otrzymywanego w tomografii' },
      { id: 'C', text: 'najmniejsza objętość analizowana w tomografii natomiast pixel jest to najmniejszy element obrazu otrzymywanego w tomografii' },
      { id: 'D', text: 'najmniejsza powierzchnia analizowana w tomografii natomiast pixel jest to najmniejszy element obrazu otrzymywanego w tomografii' }
    ],
    correctOptionId: 'C',
    explanation: 'Woksel (voxel) = volumetric pixel - najmniejsza analizowana OBJETOSC w tomografii 3D. Pixel = najmniejszy element obrazu 2D.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-031',
    text: 'Mniejszy woksel w tomografii wiąże się z',
    options: [
      { id: 'A', text: 'większą zdolnością rozdzielczą przestrzenną i mniejszą zdolnością rozdzielczą planarną na tomogramach' },
      { id: 'B', text: 'mniejszą zdolnością rozdzielczą przestrzenną i większą planarną na tomogramach' },
      { id: 'C', text: 'większą zdolnością rozdzielczą zarówno przestrzenną jak i planarną na tomogramach' },
      { id: 'D', text: 'mniejszą zdolnością rozdzielczą zarówno przestrzenną jak i planarną na tomogramach' }
    ],
    correctOptionId: 'C',
    explanation: 'Mniejszy woksel → WIĘKSZA zdolność rozdzielcza zarówno przestrzenna (3D) jak i planarna (2D). Mniejszy "piksel" → więcej szczegółów. Ale mniejszy woksel → mniej sygnału → większy szum. Trade-off jakość vs czas/szum.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-032',
    text: 'Aby otrzymać tomogramy z analizowanego obszaru należy zastosować silne pole magnetyczne B z o nałożonymi gradientami pola magnetycznego wzdłuż',
    options: [
      { id: 'A', text: 'trzech równoległych kierunków' },
      { id: 'B', text: 'trzech prostopadłych kierunków' },
      { id: 'C', text: 'dwóch prostopadłych kierunków' },
      { id: 'D', text: 'podłużnej osi pacjenta' }
    ],
    correctOptionId: 'B',
    explanation: 'Do obrazowania 3D potrzebne sa gradienty pola w trzech prostopadlych kierunkach (x, y, z). Kazdy gradient koduje polozenie w jednym wymiarze.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-033',
    text: 'Jeżeli zastosujemy oprócz silnego pola magnetycznego B gradient pola magnetycznego skierowany o wzdłuż osi długiej pacjenta to otrzymamy sygnał od',
    options: [
      { id: 'A', text: 'warstwy będącej przekrojem prostopadłym do osi długiej pacjenta' },
      { id: 'B', text: 'całej objętości pacjenta zanurzonej w silnym polu magnetycznym' },
      { id: 'C', text: 'linii wzdłuż osi pacjenta, przy czym położenie linii będzie uzależnione od wielkości gradientu pola magnetycznego' },
      { id: 'D', text: 'woksla, którego położenie będzie określone przez częstotliwość Larmora' }
    ],
    correctOptionId: 'A',
    explanation: 'Gradient wzdluz z (os dluga pacjenta) wybiera warstwe - tylko jadra w warstwie o odpowiednim B rezonuja przy danej czestotliwosci.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-034',
    text: 'Aby otrzymać obraz z jednej płaszczyzny (xy) – prostopadłej do osi długiej pacjenta (z) wówczas należy ustalić',
    options: [
      { id: 'A', text: 'gradienty w kierunkach x, y i z' },
      { id: 'B', text: 'gradienty w kierunku osi x i y i zmieniać gradient w kierunku z' },
      { id: 'C', text: 'gradient pola w kierunku osi z, i zmieniać gradienty w kierunku x i y' },
      { id: 'D', text: 'gradienty w kierunku x i zmieniać gradienty w kierunku z i y' }
    ],
    correctOptionId: 'C',
    explanation: 'Gradient z wybiera warstwe, gradienty x i y koduja polozenie w plaszczyznie (kodowanie czestotliwosciowe i fazowe). Zmiana gradientow tworzy obraz.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-035',
    text: 'Przeciwwskazaniem do badań NMR jest',
    options: [
      { id: 'A', text: 'nowotwór' },
      { id: 'B', text: 'nadciśnienie' },
      { id: 'C', text: 'posiadanie metalowej protezy w ciele' },
      { id: 'D', text: 'miażdżyca' }
    ],
    correctOptionId: 'C',
    explanation: 'Przeciwwskazania do MRI: metalowe implanty (rozrusznik, stymulator, klipy naczyniowe), fragmenty metalowe. Silne pole magnetyczne moze je przemieszcic.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-036',
    text: 'Czy w metodzie MRI (obrazowanie NMR) pacjent jest narażony na promieniowanie jonizujące?',
    options: [
      { id: 'A', text: 'tak, niezależnie od tego jak duże zastosujemy pole magnetyczne' },
      { id: 'B', text: 'nie, ze względu na to że w metodzie tej stosowane jest silne pole magnetyczne i pole elektromagnetyczne z zakresu radiowego' },
      { id: 'C', text: 'nie, ponieważ pole magnetyczne i pole elektromagnetyczne z zakresu radiowego nie wnikają do organizmu człowieka' },
      { id: 'D', text: 'tak, ze względu na to że stosowane silne pole magnetyczne i pole elektromagnetyczne z zakresu radiowego silnie jonizują materię MEDICLEARN' }
    ],
    correctOptionId: 'B',
    explanation: 'MRI nie używa promieniowania jonizującego! Używa pola magnetycznego B₀ i fal radiowych (RF). Oba są niejonizujące. RF wnika do ciała (to fale elektromagnetyczne), ale nie jonizuje atomów (za mała energia: E = hf, f ~MHz).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-052',
    text: 'Zjawisko Zeemana (dla jąder o spinie ½) polega na',
    options: [
      { id: 'A', text: 'rozproszeniu energii jąder w zewnętrznym polu magnetycznym ze względu na ich kierunek względem pola przy czym różnica między poziomami energii w jest proporcjonalna do B o' },
      { id: 'B', text: 'rozszczepieniu energii jąder w zewnętrznym polu magnetycznym (B ) ze względu na ich o kierunek względem pola przy czym różnica między poziomami energii jest proporcjonalna do B o' },
      { id: 'C', text: 'rozszczepieniu energii jąder w zewnętrznym polu magnetycznym (B ) ze względu na ich o kierunek względem pola przy czym różnica między poziomami energii jest odwrotnie proporcjonalna do B o' },
      { id: 'D', text: 'rozproszeniu energii jąder w zewnętrznym polu magnetycznym ze względu na ich kierunek względem pola przy czym różnica między poziomami energii jest odwrotnie proporcjonalna do B o' }
    ],
    correctOptionId: 'B',
    explanation: 'Efekt Zeemana: rozszczepienie poziomów energetycznych jądra w polu magnetycznym. Dla spinu 1/2: dwa poziomy (równoległy i antyrównoległy do B).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-070',
    text: 'Magnetyzacja próbki w zewnętrznym polu magnetycznym jest',
    options: [
      { id: 'A', text: 'odwrotnie proporcjonalna do indukcji pola magnetycznego, a proporcjonalna do momentu magnetycznego jądra oraz liczby jąder w próbce' },
      { id: 'B', text: 'odwrotnie proporcjonalna do liczby jąder w próbce, a proporcjonalna do indukcji pola magnetycznego i do momentu magnetycznego jądra' },
      { id: 'C', text: 'proporcjonalna do indukcji pola magnetycznego, kwadratu momentu magnetycznego jądra oraz liczby jąder w próbce' },
      { id: 'D', text: 'proporcjonalna do indukcji pola magnetycznego, momentu magnetycznego jądra oraz liczby jąder w próbce' }
    ],
    correctOptionId: 'C',
    explanation: 'Magnetyzacja M proporcjonalna do: B (indukcja), mu^2 (kwadrat momentu magnetycznego), N (liczba jąder), odwrotnie do T (temperatura).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-090',
    text: 'Sygnał NMR (sygnał swobodnej precesji) przedstawia wykres przy czym na osi pionowej jest',
    options: [
      { id: 'A', text: 'składowa poprzeczna magnetyzacji' },
      { id: 'B', text: 'składowa podłużna magnetyzacji' },
      { id: 'C', text: 'długość wektora magnetyzacji' },
      { id: 'D', text: 'częstotliwość Larmora' }
    ],
    correctOptionId: 'A',
    explanation: 'Sygnał NMR (FID) to składowa poprzeczna magnetyzacji Mxy precesująca z częstotliwością Larmora. Zanika eksponencjalnie z czasem T2*.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-128',
    text: 'Wektor namagnesowania definiujemy jako',
    options: [
      { id: 'A', text: 'iloczyn momentów magnetycznych jąder w próbce' },
      { id: 'B', text: 'iloczyn momentów magnetycznych jąder w próbce podzielony przez objętość próbki' },
      { id: 'C', text: 'sumę momentów magnetycznych jąder w próbce podzieloną przez objętość próbki' },
      { id: 'D', text: 'sumę momentów magnetycznych jąder w próbce' }
    ],
    correctOptionId: 'C',
    explanation: 'Wektor namagnesowania M = Σμᵢ/V (suma momentów podzielona przez objętość). To makroskopowa magnetyzacja próbki. Bez podziału przez V byłaby to po prostu suma momentów - ale chcemy znać "gęstość" magnetyzacji',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-155',
    text: 'Rolą pola radiowego (fal elektromagnetycznych z zakresu radiowego) w metodzie NMR jest',
    options: [
      { id: 'A', text: 'wytrącenie magnetyzacji z kierunku prostopadłego do zewnętrznego pola magnetycznego przy czym kąt o jaki zostanie obrócona magnetyzacja nie zależy od częstotliwości Larmora, natomiast zależy od czasu działania pola radiowego' },
      { id: 'B', text: 'zwiększenie amplitudy magnetyzacji przy czym wzrost amplitudy magnetyzacji nie zależy od częstotliwości Larmora' },
      { id: 'C', text: 'zwiększenie amplitudy magnetyzacji przy czym wzrost amplitudy magnetyzacji zależy od częstotliwości Larmora' },
      { id: 'D', text: 'wytrącenie magnetyzacji z kierunku równoległego do zewnętrznego pola magnetycznego przy czym kąt o jaki zostanie obrócona magnetyzacja zależy od częstotliwości Larmora i czasu działania pola radiowego' }
    ],
    correctOptionId: 'D',
    explanation: 'Pole RF w NMR wytrąca magnetyzację z kierunku równoległego do B0 (kierunek z) do płaszczyzny prostopadłej (xy).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-158',
    text: 'Precesja momentu magnetycznego skierowanego pod kątem względem zewnętrznego pola magnetycznego (B) zachodzi z częstotliwością określoną równaniem',
    options: [
      { id: 'A', text: 'Nazwana częstotliwością Boltzmana' },
      { id: 'B', text: 'Nazwana częstotliwością Larmora' },
      { id: 'C', text: 'Nazwana częstotliwością Bohra' },
      { id: 'D', text: 'Nazwana częstotliwością Plancka' }
    ],
    correctOptionId: 'B',
    explanation: 'Częstotliwość precesji w polu magnetycznym to częstotliwość Larmora: omega_L = gamma * B.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-170',
    text: 'Czas relaksacji T2 dla cieczy',
    options: [
      { id: 'A', text: 'znacznie większy niż czas T1' },
      { id: 'B', text: 'jest porównywalny do czasu T1' },
      { id: 'C', text: 'silnie zależy od zastosowanego pola magnetycznego' },
      { id: 'D', text: 'znacznie mniejszy niż czas T1' }
    ],
    correctOptionId: 'B',
    explanation: 'W cieczach T1 ≈ T2 (porównywalne). Szybkie ruchy cząsteczek uśredniają oddziaływania spin-spin.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-192',
    text: 'Czas relaksacji T2 jest czasem potrzebnym na to aby',
    options: [
      { id: 'A', text: 'podłużna składowa magnetyzacji wzrosła do 67% jej wartości końcowej (maksymalnej)' },
      { id: 'B', text: 'podłużna składowa magnetyzacji zmalała do 37% jej wartości początkowej' },
      { id: 'C', text: 'poprzeczna składowa magnetyzacji zmalała do 37% jej wartości początkowej' },
      { id: 'D', text: 'poprzeczna składowa magnetyzacji wzrosła do 67% jej wartości końcowej (maksymalnej)' }
    ],
    correctOptionId: 'C',
    explanation: 'T2 to czas zaniku składowej poprzecznej magnetyzacji do 37% wartości początkowej (rozfazowanie spinów).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-209',
    text: 'Aby otrzymać obraz z jednej płaszczyzny (xy) - prostopadłej do osi długiej pacjenta (z) wówczas należy ustalić gradienty pola magnetycznego w kierunku',
    options: [
      { id: 'A', text: 'osi x, y i z' },
      { id: 'B', text: 'osi x i y i zmieniać gradient w kierunku z' },
      { id: 'C', text: 'osi z i zmieniać gradienty w kierunku x i y' },
      { id: 'D', text: 'osi x i zmieniać gradienty w kierunku z i y' }
    ],
    correctOptionId: 'C',
    explanation: 'Gradient wzdłuż z wybiera warstwę (plasterek). Gradienty x i y kodują położenie w wybranej płaszczyźnie.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-214',
    text: 'Dla próbki znajdującej się w obszarze bez zewnętrznego pola magnetycznego energie momentów magnetycznych spinów jądrowych są',
    options: [
      { id: 'A', text: 'różne a ich wypadkowy wektor (magnetyzacja próbki) będzie różny od zera' },
      { id: 'B', text: 'jednakowe a ich wypadkowy wektor (magnetyzacja próbki) będzie równy zero' },
      { id: 'C', text: 'jednakowe a ich wypadkowy wektor (magnetyzacja próbki) będzie różny od zera' },
      { id: 'D', text: 'różne a ich wypadkowy wektor (magnetyzacja próbki) będzie równy zero' }
    ],
    correctOptionId: 'B',
    explanation: 'ez pola B₀: wszystkie spiny mają TĄ SAMĄ energię (zdegenerowane) → wektor wypadkowy M = 0 (losowa orientacja). Jak magnesy chaotycznie porozkładane - nie ma wypadkowej. Dopiero B₀ rozszczepia poziomy i tworzy M ≠ 0.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-235',
    text: 'Jeżeli umieścimy próbkę w silnym zewnętrznym polu magnetycznym to energie momentów magnetycznych jąder',
    options: [
      { id: 'A', text: 'będą uzależnione od ich kierunku względem pola magnetycznego i dla momentów skierowanych zgodnie z polem energia będzie większa niż w przypadku momentów skierowanych przeciwnie' },
      { id: 'B', text: 'będą uzależnione od ich kierunku względem pola magnetycznego i dla momentów skierowanych zgodnie z polem energia będzie mniejsza niż w przypadku momentów skierowanych przeciwnie' },
      { id: 'C', text: 'nie będą zależne od ich kierunku względem pola magnetycznego' },
      { id: 'D', text: 'będą większe niż w przypadku gdy nie było pola magnetycznego' }
    ],
    correctOptionId: 'B',
    explanation: 'W polu B₀: E_↑↑ < E_↑↓ (zgodnie z polem to MNIEJSZA energia). Spin zgodny z B₀ ma energię E = -μ·B₀ (minus!), przeciwny E = +μ·B₀ (plus). To jak magnes w polu - zgodny to minimum energii potencjalnej.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-238',
    text: 'Aby otrzymać tomogramy z analizowanego obszaru należy zastosować silne pole magnetyczne B o z nałożony i gradientami pola magnetycznego wzdłuż',
    options: [
      { id: 'A', text: 'podłużnej osi pacjenta' },
      { id: 'B', text: 'trzech prostopadłych kierunków' },
      { id: 'C', text: 'trzech równoległych kierunków' },
      { id: 'D', text: 'dwóch prostopadłych kierunków' }
    ],
    correctOptionId: 'B',
    explanation: 'W MRI do lokalizacji sygnalu stosuje sie gradienty pola magnetycznego w trzech prostopadlych kierunkach (x, y, z). Pozwala to na rekonstrukcje 3D.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-244',
    text: 'Częstotliwość Larmora w związku z NMR zależy od',
    options: [
      { id: 'A', text: 'indukcji magnetycznej pola magnetycznego i współczynnika giromagnetycznego jądra' },
      { id: 'B', text: 'indukcji magnetycznej pola magnetycznego i współczynnika giromagnetycznego elektronu' },
      { id: 'C', text: 'natężenia pola elektrycznego i współczynnika giromagnetycznego jądra' },
      { id: 'D', text: 'ułożenia cewki odbiorczej sygnału NMR' }
    ],
    correctOptionId: 'A',
    explanation: 'Czestotliwosc Larmora: omega_L = gamma*B, gdzie gamma to wspolczynnik giromagnetyczny jadra, B to indukcja pola magnetycznego. Zalezy od obu wielkosci.',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-249',
    text: 'Czas relaksacji T1 jest czasem potrzebnym na to aby',
    options: [
      { id: 'A', text: 'podłużna składowa magnetyzacji zmalała do 33-37% jej wartości początkowej' },
      { id: 'B', text: 'podłużna składowa magnetyzacji wzrosła do 63-67% magnetyzacji w stanie ustalonym' },
      { id: 'C', text: 'poprzeczna składowa magnetyzacji zmalała do 33-37% jej wartości początkowej' },
      { id: 'D', text: 'poprzeczna składowa magnetyzacji wzrosła do 63-67% magnetyzacji w stanie ustalonym' }
    ],
    correctOptionId: 'B',
    explanation: 'T1 (spin-siec): czas relaksacji podluznej. Skladowa Mz narastа od 0 do 63-67% wartosci rownowazonej M_0 (lub maleje do 33-37% przy odwroceniu).',
    topic: 'W-5',
  },
  {
    id: 'biofiz-w5-258',
    text: 'Czas relaksacji T1 w ciałach stałych jest',
    options: [
      { id: 'A', text: 'porównywalny z T2' },
      { id: 'B', text: 'znacznie mniejszy niż czas T2' },
      { id: 'C', text: 'niezależny od stosowanego pola magnetycznego' },
      { id: 'D', text: 'znacznie większy niż czas T2' }
    ],
    correctOptionId: 'D',
    explanation: 'W cialach stalych T2 << T1. T2 (spin-spin) jest krotki z powodu silnych oddzialywan dipolowych miedzy spinami w sztywnej strukturze. T1 moze byc dlugi.',
    topic: 'W-5',
  }
];

// ===========================================
// WSZYSTKIE PYTANIA: 728
// ===========================================
export const ALL_BIOFIZ_QUESTIONS: Question[] = [
  ...BIOFIZ_C1_QUESTIONS,
  ...BIOFIZ_C2_QUESTIONS,
  ...BIOFIZ_C3_QUESTIONS,
  ...BIOFIZ_C4_QUESTIONS,
  ...BIOFIZ_S1_QUESTIONS,
  ...BIOFIZ_S2_QUESTIONS,
  ...BIOFIZ_S3_QUESTIONS,
  ...BIOFIZ_W1_QUESTIONS,
  ...BIOFIZ_W3_QUESTIONS,
  ...BIOFIZ_W4_QUESTIONS,
  ...BIOFIZ_W5_QUESTIONS,
];

export const BIOFIZYKA_QUESTIONS: Question[] = ALL_BIOFIZ_QUESTIONS;
