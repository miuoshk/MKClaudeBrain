class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      screen: 'start', q: '', dropOpen: false, lastQ: '', cardId: 'ianb', simpler: false, checkPick: null,
      cmpFilter: 'all', spisFilter: 'all', depth: 'rozdzial', focus: false, pre: {}, figMode: 'podpisy', figSel: null,
      quizIdx: 0, quizScore: 0, quizMsg: '', needle: 'ok', chain: 1, algo: 'start', algoPath: [], weight: 70, drug: 'art',
      child: false, term: 'lingula', hl: {}, flash: {}, inlinePick: null, toast: '', ask: '', askShown: false, wyt: false, sel: 0
    };
    this.inp = null;
    this.onKeyGlobal = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (this.inp) this.inp.focus(); this.setState({ dropOpen: true }); }
      if (e.key === 'Escape') this.setState({ dropOpen: false });
    };
  }
  componentDidMount() { window.addEventListener('keydown', this.onKeyGlobal); }
  componentWillUnmount() { window.removeEventListener('keydown', this.onKeyGlobal); clearTimeout(this.tt); }

  norm(s) { return (s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  say(t) { clearTimeout(this.tt); this.setState({ toast: t }); this.tt = setTimeout(() => this.setState({ toast: '' }), 3200); }
  go(target) {
    const st = { dropOpen: false, simpler: false, checkPick: null };
    if (target === 'cmp') Object.assign(st, { screen: 'cmp' });
    else if (target === 'rozdzial') Object.assign(st, { screen: 'rozdzial' });
    else if (target === 'spis') Object.assign(st, { screen: 'spis' });
    else Object.assign(st, { screen: 'karta', cardId: target });
    this.setState(st);
  }

  renderVals() {
    const s = this.state;
    const dark = (this.props.theme ?? 'jasny') === 'ciemny';
    const c = dark ? {
      bg: '#173A2A', surface: '#1D4332', soft: '#19392A', chip: '#19392A', line: '#34563D', ink: '#EFE4C6', muted: '#D6D9BF', muted2: '#B3BA97',
      primary: '#4A6E52', okBg: '#2E5434', ok: '#B9C09E', bad: '#F2B9AC', badBg: '#3A2A22', side: '#12301F', sideLine: '#34563D', sideText: '#D6D9BF',
      sideMuted: '#B3BA97', sideActive: 'rgba(239,228,198,0.08)', header: '#12301F', input: '#19392A', hero: '#2A5231', heroText: '#D6D9BF', progress: '#B9C09E', track: '#34563D', figBg: '#19392A'
    } : {
      bg: '#F7F3E8', surface: '#FFFFFF', soft: '#EDE6D6', chip: '#F1ECDD', line: '#CFDBD1', ink: '#173A2A', muted: '#4A6E52', muted2: '#56695B',
      primary: '#2F5A33', okBg: '#E4ECE5', ok: '#2F5A33', bad: '#8F2F22', badBg: '#F3D9D2', side: '#173A2A', sideLine: 'rgba(239,228,198,0.10)', sideText: '#AFC2B3',
      sideMuted: '#9DB2A3', sideActive: '#2F5A33', header: '#FFFFFF', input: '#F1ECDD', hero: '#2F5A33', heroText: '#D5E0D7', progress: '#2F5A33', track: '#CFDBD1', figBg: '#FFFFFF'
    };
    const pill = (on) => 'height: 32px; padding: 0 14px; border-radius: 999px; border: 0; cursor: pointer; font-size: 13px; ' + (on ? 'font-weight: 700; background: ' + c.primary + '; color: #EFE4C6;' : 'font-weight: 500; background: transparent; color: ' + c.muted + ';');
    const smallPill = (on) => 'height: 30px; padding: 0 12px; border-radius: 999px; cursor: pointer; font-size: 12.5px; border: 1px solid ' + (on ? c.primary : c.line) + '; ' + (on ? 'font-weight: 700; background: ' + c.primary + '; color: #EFE4C6;' : 'font-weight: 600; background: transparent; color: ' + c.ink + ';');

    // ---------- search ----------
    const idx = [
      { id: 'ianb', type: 'Hasło', title: 'Blokada nerwu zębodołowego dolnego (IANB)', sub: '§ 3 · Znieczulenie miejscowe', kw: 'ianb blokada nerwu zebodolowego dolnego znieczulenie przewodowe zuchwy mandibular block otwor zuchwy nerw zebodolowy', go: 'ianb' },
      { id: 'cmp', type: 'Porównanie', title: 'Artykaina czy lidokaina', sub: 'tabela różnicowania · 9 cech', kw: 'artykaina lidokaina porownanie roznica', go: 'cmp' },
      { id: 'suchy', type: 'Hasło', title: 'Suchy zębodół (alveolitis sicca dolorosa)', sub: '§ 6 · Ekstrakcja: powikłania', kw: 'suchy zebodol alveolitis zapalenie zebodolu dry socket bol po ekstrakcji', go: 'suchy' },
      { id: 'vii', type: 'Hasło', title: 'Przemijający niedowład n. twarzowego po IANB', sub: '§ 6 · Powikłania miejscowe', kw: 'porazenie niedowlad nerwu twarzowego n vii twarzowy bell oko slinianka przyuszna', go: 'vii' },
      { id: 'dawka', type: 'Kalkulator', title: 'Dawka maksymalna środka znieczulającego', sub: '§ 7 · liczy dla masy ciała', kw: 'dawka maksymalna max ile ampulek mg kg dawkowanie kalkulator', go: 'dawka' },
      { id: 'lingula', type: 'Hasło', title: 'Języczek żuchwy (lingula)', sub: 'anatomia · punkt orientacyjny IANB', kw: 'jezyczek zuchwy lingula', go: 'lingula' },
      { id: 'gg', type: 'Sekcja', title: 'Gow-Gates i Vazirani-Akinosi', sub: '§ 4 · techniki alternatywne', kw: 'gow gates akinosi vazirani szczekoscisk zamknietych ust', go: 'rozdzial' },
      { id: 'rozdz', type: 'Rozdział', title: 'Znieczulenie miejscowe w chirurgii stomatologicznej', sub: '8 sekcji · 34 min czytania', kw: 'znieczulenie miejscowe rozdzial anestezja', go: 'rozdzial' }
    ];
    const qn = this.norm(s.q);
    const isCmpQ = / czy | vs | versus | kontra |roznica|rozni sie/.test(' ' + qn + ' ');
    let sugg = [];
    if (qn.length >= 2) {
      const toks = qn.split(' ').filter((t) => t.length >= 2 && !['co', 'to', 'jest', 'czy', 'vs', 'jak', 'od', 'sie', 'na', 'po', 'w', 'z', 'a'].includes(t));
      sugg = idx.map((e) => {
        const hay = e.kw + ' ' + this.norm(e.title);
        const sc = toks.reduce((n, t) => n + (hay.includes(t) ? 1 : hay.split(' ').some((w) => w.startsWith(t.slice(0, 4)) && t.length >= 4) ? 0.6 : 0), 0);
        return { e, sc };
      }).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc);
      if (isCmpQ && qn.includes('artyk') && qn.includes('lido')) sugg = [{ e: idx[1], sc: 99 }].concat(sugg.filter((x) => x.e.id !== 'cmp'));
      sugg = sugg.slice(0, 6).map((x) => x.e);
    }
    const tagColors = { 'Hasło': ['#E4ECE5', '#2F5A33'], 'Porównanie': ['#F6E7C4', '#7A4E0E'], 'Kalkulator': ['#E7E1F5', '#4B3A7A'], 'Sekcja': [c.chip, c.muted], 'Rozdział': [c.chip, c.muted] };
    const suggView = sugg.map((e, i) => ({
      ...e, ms: i === 0 ? 'Enter' : '',
      style: 'display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 12px; border: 0; cursor: pointer; width: 100%; background: ' + (i === s.sel ? c.soft : 'transparent') + ';',
      tagStyle: 'flex: 0 0 auto; height: 24px; padding: 0 9px; border-radius: 999px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; background: ' + tagColors[e.type][0] + '; color: ' + tagColors[e.type][1] + ';',
      open: () => this.go(e.go)
    }));
    const submit = () => {
      if (sugg.length) this.go(sugg[Math.min(s.sel, sugg.length - 1)].go);
      else if (qn) this.setState({ screen: 'brak', lastQ: s.q, dropOpen: false });
    };

    // ---------- cards ----------
    const cards = {
      ianb: {
        kind: 'Hasło · technika', weight: 'Na egzaminie: wysoko', where: 'Znieczulenie miejscowe · § 3', title: 'Blokada nerwu zębodołowego dolnego (IANB)',
        one: 'Deponujesz roztwór w przestrzeni skrzydłowo-żuchwowej tuż nad języczkiem żuchwy. Środek przenika do n. zębodołowego dolnego, zanim ten wejdzie do kanału.',
        simple: 'Nerw wchodzi do żuchwy przez dziurkę na jej wewnętrznej stronie. Nie celujesz w samą dziurkę, tylko zostawiasz lek tuż przed nią i lek sam wsiąka do nerwu. Kciuk na trójkącie zatrzonowcowym mówi, na jakiej wysokości szukać.',
        points: ['Znieczula zęby żuchwy do linii pośrodkowej, trzon żuchwy, wargę dolną i bródkę (n. bródkowy), zwykle też n. językowy.', 'Nie obejmuje n. policzkowego: dziąsło przedsionkowe trzonowców znieczulasz osobno.', 'Wkłucie ok. 1 cm nad płaszczyzną zgryzu, bocznie od fałdu skrzydłowo-żuchwowego, strzykawka nad przedtrzonowcami strony przeciwnej.', 'Kontakt z kością na ok. 20–25 mm, cofnij 1 mm, aspiracja, podaj ok. 1,5 ml powoli.'],
        chain: ['Roztwór nad języczkiem', 'Dyfuzja do nerwu', 'Blok przewodzenia', 'Drętwienie wargi', 'Znieczulenie miazgi'],
        check: { q: 'Klasyczna blokada IANB NIE znieczula nerwu:', opts: ['bródkowego', 'siecznego', 'policzkowego', 'językowego', 'zębodołowego dolnego'], correct: 2, why: 'N. policzkowy przechodzi przez przedni brzeg gałęzi wyżej i z przodu od miejsca depozytu, więc dziąsło przedsionkowe trzonowców wymaga osobnego znieczulenia.' },
        sec: '§ 3', qs: 14, cards: 4, related: [['Języczek żuchwy', 'lingula'], ['Niedowład n. VII po IANB', 'vii'], ['Artykaina czy lidokaina', 'cmp']],
        src: 'Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1, rozdz. o znieczuleniu, s. 112–118. Weryfikacja: Hupp, Contemporary Oral and Maxillofacial Surgery.'
      },
      suchy: {
        kind: 'Hasło · powikłanie', weight: 'Na egzaminie: wysoko', where: 'Ekstrakcja zęba · § 6', title: 'Suchy zębodół (alveolitis sicca dolorosa)',
        one: 'Skrzep w zębodole rozpada się za wcześnie, kość zostaje odsłonięta i od 2.–4. doby pojawia się silny, promieniujący ból.',
        simple: 'Skrzep to naturalny „plaster” w dziurze po zębie. Gdy plaster się rozpuści za wcześnie, goła kość styka się ze śliną i resztkami jedzenia, i to boli dużo bardziej niż sama ekstrakcja.',
        points: ['Typowo 2.–4. doba po ekstrakcji, najczęściej po usunięciu zatrzymanych dolnych trzecich trzonowców.', 'Pusty zębodół bez skrzepu, szara odsłonięta kość, przykry zapach, ból promieniujący do ucha.', 'Czynniki ryzyka: palenie, doustna antykoncepcja, trudna i urazowa ekstrakcja, intensywne płukanie.', 'Leczenie miejscowe: delikatne przepłukanie, opatrunek do zębodołu, leki przeciwbólowe. Antybiotyk zwykle nie jest potrzebny.'],
        chain: ['Uraz kości', 'Wzrost fibrynolizy', 'Rozpad skrzepu', 'Odsłonięta kość', 'Ból 2.–4. doby'],
        check: { q: 'Objawy suchego zębodołu pojawiają się typowo:', opts: ['w ciągu pierwszych 6 godzin', 'w 2.–4. dobie', 'po 10–14 dniach', 'po zdjęciu szwów', 'dopiero po miesiącu'], correct: 1, why: 'Skrzep rozpada się w wyniku nasilonej fibrynolizy w pierwszych dniach, więc ból wraca po krótkiej poprawie, zwykle w 2.–4. dobie.' },
        sec: '§ 6', qs: 11, cards: 3, related: [['Ekstrakcja zębów zatrzymanych', 'rozdzial'], ['Dawka maksymalna', 'dawka']],
        src: 'Rahnama M. (red.), t. 1, rozdz. o powikłaniach ekstrakcji. Weryfikacja: Hupp, rozdz. 11.'
      },
      vii: {
        kind: 'Hasło · powikłanie znieczulenia', weight: 'Na egzaminie: średnio', where: 'Znieczulenie miejscowe · § 6', title: 'Przemijający niedowład n. twarzowego po IANB',
        one: 'Igła poszła za dotylnie, za tylny brzeg gałęzi, do ślinianki przyusznej. Roztwór obmywa gałęzie n. VII i na kilka godzin porażają się mięśnie mimiczne po tej stronie.',
        simple: 'Nerw od mimiki przechodzi przez ślinię przyuszną tuż za żuchwą. Jak lek trafi tam zamiast przed żuchwę, „wyłącza” na chwilę połowę twarzy. Mija razem ze znieczuleniem.',
        points: ['Objawy w ciągu minut: nie domyka oka, opada kącik ust po stronie znieczulenia.', 'Mija samoistnie po ustąpieniu działania środka, zwykle w ciągu kilku godzin.', 'Postępowanie: uspokój pacjenta, chroń rogówkę (zamknięcie powieki, krople nawilżające), odnotuj w dokumentacji.', 'To nie jest porażenie Bella: przyczyna jest jatrogenna i przemijająca.'],
        chain: ['Igła za dotylnie', 'Ślinianka przyuszna', 'Roztwór przy n. VII', 'Niedowład mimiczny', 'Ustępuje z lekiem'],
        check: { q: 'Przemijający niedowład n. twarzowego po blokadzie IANB wynika najczęściej z:', opts: ['uszkodzenia n. językowego igłą', 'podania roztworu do ślinianki przyusznej', 'wstrzyknięcia donaczyniowego', 'reakcji alergicznej na środek', 'krwiaka w przestrzeni skrzydłowo-żuchwowej'], correct: 1, why: 'Igła wprowadzona za dotylnie mija tylny brzeg gałęzi i trafia do torebki ślinianki przyusznej, w której biegną gałęzie n. VII.' },
        sec: '§ 3', qs: 6, cards: 2, related: [['Blokada IANB', 'ianb'], ['Języczek żuchwy', 'lingula']],
        src: 'Rahnama M. (red.), t. 1, powikłania znieczulenia miejscowego.'
      },
      dawka: {
        kind: 'Kalkulator · farmakologia', weight: 'Na egzaminie: wysoko', where: 'Znieczulenie miejscowe · § 7', title: 'Dawka maksymalna środka znieczulającego',
        one: 'Dawkę maksymalną liczysz z masy ciała i nie przekraczasz górnego limitu. Potem przeliczasz na ampułki według stężenia: 1% to 10 mg w 1 ml.',
        simple: 'Najpierw ile miligramów wolno dla tej masy ciała, potem ile miligramów jest w jednej ampułce. Dzielisz jedno przez drugie i zaokrąglasz w dół.',
        points: ['Stężenie 4% to 40 mg/ml, więc ampułka 1,7 ml artykainy zawiera 68 mg.', 'Stężenie 2% to 20 mg/ml, więc ampułka 1,8 ml lidokainy zawiera 36 mg.', 'U dzieci liczysz zawsze z masy ciała, nie z wieku.', 'Artykainy nie stosuje się u dzieci poniżej 4. roku życia.'],
        chain: ['Masa ciała', 'mg/kg', 'Limit górny', 'mg w ampułce', 'Liczba ampułek'],
        check: { q: 'Ile mg artykainy zawiera ampułka 1,7 ml roztworu 4%?', opts: ['17 mg', '34 mg', '68 mg', '136 mg', '40 mg'], correct: 2, why: '4% to 40 mg w 1 ml, a 40 × 1,7 = 68 mg.' },
        sec: '§ 7', qs: 9, cards: 3, related: [['Artykaina czy lidokaina', 'cmp'], ['Blokada IANB', 'ianb']],
        src: 'Wartości przykładowe do makiety. W produkcie: Charakterystyka Produktu Leczniczego (ChPL) każdego preparatu.', hasCalc: true
      },
      lingula: {
        kind: 'Hasło · anatomia', weight: 'Na egzaminie: średnio', where: 'Znieczulenie miejscowe · § 3', title: 'Języczek żuchwy (lingula mandibulae)',
        one: 'Kostna blaszka na przyśrodkowej powierzchni gałęzi żuchwy, która od przodu przykrywa otwór żuchwy. To główny punkt orientacyjny blokady IANB.',
        simple: 'Mały „daszek” z kości przed wejściem nerwu do żuchwy. Roztwór zostawiasz tuż nad nim.',
        points: ['Leży przed otworem żuchwy, na przyśrodkowej powierzchni gałęzi.', 'Przyczepia się do niego więzadło klinowo-żuchwowe.', 'U dzieci leży niżej, mniej więcej na wysokości płaszczyzny zgryzu.'],
        chain: ['Języczek', 'Otwór żuchwy', 'Kanał żuchwy', 'Zęby i warga'],
        check: { q: 'Języczek żuchwy przykrywa od przodu:', opts: ['otwór bródkowy', 'otwór żuchwy', 'wyrostek dziobiasty', 'dół podjęzykowy', 'kresę żuchwowo-gnykową'], correct: 1, why: 'Języczek to blaszka kostna na przyśrodkowej powierzchni gałęzi, położona tuż przed otworem żuchwy.' },
        sec: '§ 3', qs: 5, cards: 2, related: [['Blokada IANB', 'ianb']],
        src: 'Bochenek A., Reicher M., Anatomia człowieka, t. 1. Weryfikacja: Gray 1918 (domena publiczna).'
      }
    };
    const card = cards[s.cardId] || cards.ianb;
    const cardView = {
      ...card,
      chainItems: card.chain.map((t, i) => ({ t, arrow: i < card.chain.length - 1, style: 'padding: 7px 12px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' + (i === card.chain.length - 1 ? 'background: ' + c.primary + '; color: #EFE4C6;' : 'background: ' + c.soft + '; color: ' + c.ink + ';') })),
      relatedItems: card.related.map(([t, g]) => ({ t, go: () => this.go(g) })),
      hasCalc: !!card.hasCalc
    };
    const optRow = (opts, correct, picked, onPick) => opts.map((text, i) => {
      const letter = 'ABCDE'[i];
      let kind = 'idle';
      if (picked !== null) kind = i === correct ? 'ok' : (i === picked ? 'bad' : 'idle');
      const border = kind === 'ok' ? c.ok : kind === 'bad' ? c.bad : c.line;
      const bg = kind === 'ok' ? c.okBg : kind === 'bad' ? c.badBg : c.surface;
      return {
        letter, text,
        style: 'display: flex; align-items: center; gap: 14px; min-height: 48px; width: 100%; text-align: left; padding: 8px 14px; box-sizing: border-box; border-radius: 14px; border: 1px solid ' + border + '; background: ' + bg + '; font-size: 15.5px; line-height: 22px; font-weight: ' + (kind !== 'idle' ? 700 : 400) + '; color: ' + c.ink + '; cursor: pointer;',
        badge: 'flex: 0 0 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; border: 1px solid ' + border + '; ' + (kind !== 'idle' ? 'background: ' + border + '; color: ' + (dark ? '#173A2A' : '#FFFFFF') + ';' : 'color: ' + c.muted2 + ';'),
        pick: () => onPick(i)
      };
    });
    const checkOpts = optRow(card.check.opts, card.check.correct, s.checkPick, (i) => this.setState({ checkPick: i }));
    const checkOk = s.checkPick === card.check.correct;

    // ---------- calculator ----------
    const drugDefs = {
      art: { name: 'Artykaina 4% z adrenaliną', mgkg: 7, max: 500, mgAmp: 68, amp: '1,7 ml' },
      lid: { name: 'Lidokaina 2% z adrenaliną', mgkg: 7, max: 500, mgAmp: 36, amp: '1,8 ml' },
      mep: { name: 'Mepiwakaina 3% bez obkurczacza', mgkg: 4.4, max: 300, mgAmp: 54, amp: '1,8 ml' }
    };
    const dd = drugDefs[s.drug];
    const mg = Math.min(Math.round(dd.mgkg * s.weight), dd.max);
    const amps = Math.floor((mg / dd.mgAmp) * 2) / 2;
    const calc = {
      mg: mg + ' mg', amp: String(amps).replace('.', ','), rule: dd.mgkg.toString().replace('.', ',') + ' mg/kg, maks. ' + dd.max + ' mg · ' + dd.amp + ' = ' + dd.mgAmp + ' mg',
      warn: s.drug === 'art' && s.child ? 'Artykainy nie stosuje się u dzieci poniżej 4. roku życia. Wybierz inny preparat.' : (mg === dd.max ? 'Osiągnięto górny limit dawki niezależnie od masy ciała.' : '')
    };
    const drugs = Object.keys(drugDefs).map((k) => ({ name: drugDefs[k].name, pick: () => this.setState({ drug: k }), style: smallPill(s.drug === k) }));

    // ---------- compare ----------
    const rows = [
      ['Grupa chemiczna', 'Amid z pierścieniem tiofenowym i dodatkowym wiązaniem estrowym', 'Amid', true],
      ['Metabolizm', 'Głównie esterazy osocza (ok. 90%), w mniejszym stopniu wątroba', 'Wątroba (cytochrom P450)', true],
      ['Okres półtrwania', 'Ok. 20–30 min', 'Ok. 90 min', false],
      ['Stężenie w ampułce', '4%, z adrenaliną 1:100 000 lub 1:200 000', '2%, z adrenaliną 1:80 000–1:100 000', false],
      ['Przenikanie przez kość', 'Lepsze: nasiękowe od przedsionka często wystarcza przy trzonowcach żuchwy', 'Słabsze', true],
      ['Dawka maksymalna', '7 mg/kg, maks. 500 mg (wg ChPL)', '7 mg/kg, maks. 500 mg (wg ChPL)', false],
      ['Dzieci', 'Nie poniżej 4. roku życia', 'Można, dawka z masy ciała', true],
      ['Parestezje po IANB', 'Więcej doniesień przy blokadach z roztworem 4%', 'Rzadziej', false],
      ['Niewydolność wątroby', 'Korzystniejsza, bo rozkład głównie w osoczu', 'Ostrożnie, kumulacja', true]
    ];
    const cmpRows = rows.filter((r) => s.cmpFilter === 'all' || (s.cmpFilter === 'exam' && r[3]) || (s.cmpFilter === 'clin' && !r[3]))
      .map((r, i) => ({ k: r[0], a: r[1], b: r[2], exam: r[3], style: 'border-top: 1px solid ' + c.line + '; background: ' + (i % 2 ? c.soft : c.surface) + ';' }));
    const cmpFilters = [['all', 'Wszystkie cechy'], ['exam', 'Tylko to, o co pytają'], ['clin', 'Reszta']].map(([k, t]) => ({ t, pick: () => this.setState({ cmpFilter: k }), style: smallPill(s.cmpFilter === k) }));

    // ---------- start ----------
    const presets = [['IANB krok po kroku', 'ianb'], ['artykaina czy lidokaina', 'cmp'], ['suchy zębodół', 'suchy'], ['ile ampułek dla 70 kg?', 'dawka'], ['niedowład n. VII po znieczuleniu', 'vii']]
      .map(([label, g]) => ({ label, go: () => this.setState({ q: label }, () => this.go(g)) }));
    const weak = [['§ 6. Powikłania miejscowe znieczulenia', 35, 'rozdzial'], ['§ 3. Blokada IANB', 41, 'ianb'], ['Zęby zatrzymane: wskazania', 48, 'spis']]
      .map(([name, p, g]) => ({ name, pct: p + '%', bar: 'display: block; height: 100%; border-radius: 999px; background: ' + c.bad + '; width: ' + p + '%;', go: () => this.go(g) }));
    const topCem = [['Blokada IANB i jej powikłania', '×23', 'ianb'], ['Suchy zębodół', '×17', 'suchy'], ['Dawki maksymalne', '×14', 'dawka'], ['Artykaina a lidokaina', '×11', 'cmp']]
      .map(([name, n, g]) => ({ name, n, go: () => this.go(g) }));

    // ---------- spis ----------
    const chData = [
      ['Znieczulenie miejscowe', 3, [82, 74, 41, 0, 63, 35, 58, 0], true],
      ['Ekstrakcja zęba i jej powikłania', 3, [88, 71, 66, 52, 39, 70]],
      ['Zęby zatrzymane', 3, [48, 55, 0, 0, 61]],
      ['Zapalenia zębopochodne i ropnie', 3, [77, 69, 58, 0, 0, 44]],
      ['Torbiele szczęk', 2, [91, 84, 0, 72]],
      ['Zatoka szczękowa: połączenie i zapalenie', 2, [66, 0, 0, 58]],
      ['Urazy szczękowo-twarzowe', 2, [0, 0, 0, 0, 0]],
      ['Onkologia głowy i szyi', 3, [52, 0, 0, 0, 0, 0, 0]],
      ['Choroby ślinianek', 1, [70, 0, 0]],
      ['Stawy skroniowo-żuchwowe', 1, [0, 0, 0]],
      ['Implantologia: podstawy', 1, [0, 0, 0, 0]],
      ['Pacjent obciążony: MRONJ, antykoagulanty', 3, [62, 47, 0, 0, 0]]
    ];
    const col = (p) => p === 0 ? c.track : p < 50 ? '#C2553F' : p < 70 ? '#E9A53A' : '#2F5A33';
    const chapters = chData.map(([t, w, secs, live], i) => {
      const read = secs.filter((x) => x > 0);
      const avg = read.length ? Math.round(read.reduce((a, b) => a + b, 0) / read.length) : 0;
      return { t, n: i + 1, w, avg, live, read: read.length, secsArr: secs };
    }).filter((ch) => s.spisFilter === 'all' || (s.spisFilter === 'weak' && ch.avg > 0 && ch.avg < 60) || (s.spisFilter === 'heavy' && ch.w === 3))
      .map((ch) => ({
        n: ch.n, t: ch.t, dots: '●'.repeat(ch.w), meta: ch.secsArr.length + ' sekcji · przeczytane ' + ch.read,
        pct: ch.avg ? ch.avg + '%' : 'nie zaczęte', pctColor: ch.avg ? col(ch.avg) : c.muted2,
        border: ch.live ? c.primary : c.line,
        secs: ch.secsArr.map((p, j) => ({ t: '§ ' + (j + 1) + ': ' + (p ? p + '%' : 'nie czytane'), style: 'flex: 1; height: 10px; border-radius: 4px; background: ' + col(p) + ';' })),
        go: () => ch.live ? this.go('rozdzial') : this.say('Makieta: otwiera rozdział „' + ch.t + '”.')
      }));
    const spisFilters = [['all', 'Wszystkie'], ['heavy', 'Najczęściej na egzaminie'], ['weak', 'Moje słabe']].map(([k, t]) => ({ t, pick: () => this.setState({ spisFilter: k }), style: pill(s.spisFilter === k) }));

    // ---------- chapter ----------
    const tocData = [['Farmakologia środków znieczulających', 82], ['Znieczulenie nasiękowe', 74], ['Blokada n. zębodołowego dolnego', 41, true], ['Gow-Gates i Vazirani-Akinosi', 0], ['Blokady w szczęce', 63], ['Powikłania miejscowe', 35], ['Powikłania ogólne i dawki', 58], ['Pacjent szczególnej troski', 0]];
    const toc = tocData.map(([t, p, cur], i) => ({
      title: (i + 1) + '. ' + t, pct: p ? p + '%' : '', pctColor: col(p),
      style: 'display: flex; gap: 10px; align-items: center; min-height: 40px; padding: 6px 10px; border-radius: 14px; border: 0; cursor: pointer; text-align: left; font-size: 13.5px; line-height: 18px; ' + (cur ? 'background: ' + c.chip + '; color: ' + c.ink + '; font-weight: 700;' : 'background: transparent; color: ' + c.muted + '; font-weight: 500;'),
      dot: 'width: 9px; height: 9px; border-radius: 50%; flex: none; background: ' + col(p) + ';',
      go: () => cur ? null : this.say('Makieta: przewija do § ' + (i + 1) + '.')
    }));
    const depths = [['esencja', 'Esencja · 2 min'], ['rozdzial', 'Rozdział · 9 min'], ['poglebienie', 'Pogłębienie · 14 min']].map(([k, t]) => ({ t, pick: () => this.setState({ depth: k }), style: pill(s.depth === k) }));
    const depthInfo = s.depth === 'esencja' ? 'Tylko to, co musisz zapamiętać, i rycina' : s.depth === 'rozdzial' ? 'Pełna sekcja z pytaniami i algorytmem' : 'Plus rozszerzenia i aktualizacje z literatury';

    const preData = [
      { q: 'Który nerw najczęściej znieczulasz „przy okazji” blokady IANB?', opts: ['językowy', 'policzkowy', 'podoczodołowy'], correct: 0, note: 'Biegnie tuż przed n. zębodołowym dolnym. Wrócimy do tego w pierwszym akapicie.' },
      { q: 'Gdzie leży otwór żuchwy u dziecka względem dorosłego?', opts: ['wyżej', 'niżej', 'tak samo'], correct: 1, note: 'Niżej, na wysokości płaszczyzny zgryzu lub poniżej. Sprawdzisz to w pytaniu po sekcji.' }
    ];
    const pre = preData.map((p, qi) => {
      const picked = s.pre[qi];
      return {
        q: p.q, note: p.note, done: picked !== undefined,
        opts: p.opts.map((t, i) => {
          const kind = picked === undefined ? 'idle' : i === p.correct ? 'ok' : i === picked ? 'bad' : 'idle';
          return { t, pick: () => this.setState({ pre: { ...s.pre, [qi]: i } }), style: 'height: 36px; padding: 0 14px; border-radius: 999px; cursor: pointer; font-size: 14px; font-weight: 600; border: 1px solid ' + (kind === 'ok' ? c.ok : kind === 'bad' ? c.bad : c.line) + '; background: ' + (kind === 'ok' ? c.okBg : kind === 'bad' ? c.badBg : c.surface) + '; color: ' + c.ink + ';' };
        })
      };
    });

    const terms = {
      lingula: { name: 'Języczek żuchwy', d: 'Kostna blaszka przed otworem żuchwy na przyśrodkowej powierzchni gałęzi. Punkt orientacyjny blokady.', aka: 'lingula mandibulae', qs: 5, cards: 2, cem: 'na CEM ×4' },
      space: { name: 'Przestrzeń skrzydłowo-żuchwowa', d: 'Przestrzeń między gałęzią żuchwy a m. skrzydłowym przyśrodkowym. Biegną w niej n. zębodołowy dolny i językowy, tu deponujesz roztwór.', aka: 'spatium pterygomandibulare', qs: 4, cards: 1, cem: 'na CEM ×2' },
      lingual: { name: 'Nerw językowy', d: 'Gałąź n. żuchwowego (V3). Czucie 2/3 przednich języka, dna jamy ustnej i dziąsła od strony językowej. Najczęściej uszkadzany nerw przy IANB.', aka: 'n. lingualis', qs: 7, cards: 2, cem: 'na CEM ×6' },
      fold: { name: 'Fałd skrzydłowo-żuchwowy', d: 'Fałd błony śluzowej nad szwem skrzydłowo-żuchwowym. Wkłuwasz się bocznie od niego.', aka: 'plica pterygomandibularis', qs: 3, cards: 1, cem: 'na CEM ×2' },
      buccal: { name: 'Nerw policzkowy', d: 'Gałąź V3 przechodząca przez przedni brzeg gałęzi. Unerwia dziąsło przedsionkowe trzonowców i policzek. IANB go nie obejmuje.', aka: 'n. buccalis, „długi policzkowy”', qs: 6, cards: 2, cem: 'na CEM ×5' }
    };
    const termStyle = 'background: none; border: 0; padding: 0; font: inherit; font-weight: 700; color: ' + c.ink + '; text-decoration: underline; text-decoration-color: #E9A53A; text-decoration-thickness: 2px; text-underline-offset: 4px; cursor: pointer;';

    const hlTexts = { 1: 'Nie wkłuwasz się do otworu żuchwy, tylko deponujesz roztwór przed nim, w przestrzeni skrzydłowo-żuchwowej.', 2: '1 cm nad zgryzem, bocznie od fałdu, strzykawka znad przedtrzonowców przeciwnej strony. Kość, cofnij 1 mm, aspiracja.' };
    const pStyle = (on) => 'display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; margin: 0 -12px; border-radius: 14px; background: ' + (on ? (dark ? 'rgba(233,165,58,0.16)' : '#FBF0D6') : 'transparent') + ';';
    const hlBtn = (on) => 'align-self: flex-end; height: 26px; padding: 0 10px; border-radius: 999px; border: 1px solid ' + (on ? '#E9A53A' : c.line) + '; background: ' + (on ? '#E9A53A' : 'transparent') + '; color: ' + (on ? '#173A2A' : c.muted) + '; font-size: 12px; font-weight: 700; cursor: pointer;';
    const toggleHl = (k) => this.setState({ hl: { ...s.hl, [k]: !s.hl[k] } });
    const hlList = Object.keys(s.hl).filter((k) => s.hl[k]).map((k) => ({
      t: hlTexts[k], btn: s.flash[k] ? 'Fiszka dodana ✓' : 'Zrób fiszkę', btnBg: s.flash[k] ? '#4A6E52' : '#2F5A33',
      flash: () => { this.setState({ flash: { ...s.flash, [k]: true } }); this.say('Fiszka trafiła do powtórek (FSRS). Pierwsza powtórka jutro.'); }
    }));

    // figure
    const hs = [
      { id: 'lingula', x: 428, y: 222, label: 'Języczek żuchwy', d: 'Blaszka kostna przed otworem żuchwy. Roztwór deponujesz tuż nad nią.', lx: 412, ly: 196, a: 'end' },
      { id: 'foramen', x: 446, y: 238, label: 'Otwór żuchwy', d: 'Wejście n. zębodołowego dolnego do kanału żuchwy. U dzieci leży niżej.', lx: 466, ly: 264, a: 'start' },
      { id: 'ian', x: 458, y: 120, label: 'N. zębodołowy dolny', d: 'Biegnie z dołu podskroniowego do otworu żuchwy. Cel blokady.', lx: 474, ly: 112, a: 'start' },
      { id: 'lingual', x: 420, y: 150, label: 'N. językowy', d: 'Przed i przyśrodkowo od n. zębodołowego dolnego. Zwykle znieczulany razem z nim.', lx: 404, ly: 136, a: 'end' },
      { id: 'buccal', x: 372, y: 186, label: 'N. policzkowy', d: 'Przechodzi przez przedni brzeg gałęzi. Poza zasięgiem blokady IANB.', lx: 356, ly: 170, a: 'end' },
      { id: 'parotid', x: 572, y: 230, label: 'Ślinianka przyuszna i n. VII', d: 'Za tylnym brzegiem gałęzi. Roztwór podany tutaj daje przemijający niedowład mięśni mimicznych.', lx: 572, ly: 318, a: 'middle' },
      { id: 'occl', x: 140, y: 208, label: 'Płaszczyzna zgryzu', d: 'Linia odniesienia: u dorosłego wkłucie ok. 1 cm nad nią.', lx: 70, ly: 196, a: 'start' }
    ];
    const quizOn = s.figMode === 'quiz';
    const quizDone = quizOn && s.quizIdx >= hs.length;
    const hotspots = hs.map((h, i) => {
      const sel = s.figSel === h.id;
      const solved = quizOn && i < s.quizIdx;
      const showLabel = s.figMode === 'podpisy' || (s.figMode === 'odkrywaj' && sel) || solved;
      const tx = h.a === 'end' ? 'translate(-100%, -50%)' : h.a === 'middle' ? 'translate(-50%, -50%)' : 'translate(0, -50%)';
      return {
        num: quizOn ? '' : String(i + 1), aria: quizOn ? 'Punkt ' + (i + 1) : h.label, label: h.label, showLabel,
        dotStyle: 'position: absolute; left: ' + (h.x / 6.4) + '%; top: ' + (h.y / 4) + '%; transform: translate(-50%, -50%); width: 24px; height: 24px; border-radius: 50%; border: 2px solid #173A2A; background: ' + (sel || solved ? '#E9A53A' : '#FFFFFF') + '; color: #173A2A; font-size: 11px; font-weight: 800; cursor: pointer; padding: 0; box-shadow: 0 2px 6px rgba(0,0,0,0.18);',
        labelStyle: 'position: absolute; left: ' + (h.lx / 6.4) + '%; top: ' + (h.ly / 4) + '%; transform: ' + tx + '; padding: 3px 8px; border-radius: 8px; background: rgba(255,255,255,0.92); border: 1px solid #CFDBD1; color: #173A2A; font-size: 12.5px; font-weight: 700; white-space: nowrap; pointer-events: none;',
        pick: () => {
          if (quizOn) {
            if (quizDone) return;
            const target = hs[s.quizIdx];
            if (h.id === target.id) this.setState({ quizIdx: s.quizIdx + 1, quizScore: s.quizScore + (s.quizMsg === 'miss' ? 0 : 1), quizMsg: '' });
            else this.setState({ quizMsg: 'miss', figSel: null }, () => this.say('To nie to. Kliknąłeś: ' + h.label + '.'));
          } else this.setState({ figSel: h.id, figMode: s.figMode === 'podpisy' ? 'podpisy' : 'odkrywaj' });
        }
      };
    });
    const quizPrompt = quizDone ? 'Wynik: ' + s.quizScore + ' z ' + hs.length + ' za pierwszym razem. Pomyłki trafiły do powtórek.' : 'Wskaż: ' + (hs[s.quizIdx] ? hs[s.quizIdx].label : '');
    const figModes = [['podpisy', 'Z podpisami'], ['odkrywaj', 'Odkrywaj'], ['quiz', 'Zakryj podpisy · test']].map(([k, t]) => ({ t, pick: () => this.setState({ figMode: k, figSel: null, quizIdx: 0, quizScore: 0, quizMsg: '' }), style: pill(s.figMode === k) }));
    const selH = hs.find((h) => h.id === s.figSel);
    const figInfo = !quizOn && selH ? { t: selH.label, d: selH.d } : null;
    const needleTxt = {
      ok: ['Prawidłowo:', 'depozyt nad języczkiem, przed otworem żuchwy. Roztwór obmywa n. zębodołowy dolny i językowy.', c.okBg],
      back: ['Za dotylnie:', 'igła minęła tylny brzeg gałęzi i weszła do ślinianki przyusznej. Skutek: przemijający niedowład n. VII. Zobacz łańcuch poniżej.', c.badBg],
      low: ['Za nisko:', 'depozyt poniżej otworu żuchwy. Nerw już wszedł do kanału, więc blokada się nie uda. Warga nie zdrętwieje.', c.badBg]
    }[s.needle];
    const needles = [['ok', 'Prawidłowo'], ['back', 'Za dotylnie'], ['low', 'Za nisko']].map(([k, t]) => ({ t, pick: () => this.setState({ needle: k, chain: k === 'back' ? 2 : s.chain }), style: smallPill(s.needle === k) }));

    // chain
    const chainSteps = ['Igła wprowadzona za dotylnie mija tylny brzeg gałęzi żuchwy.', 'Koniec igły trafia do torebki ślinianki przyusznej.', 'Roztwór obmywa gałęzie n. twarzowego biegnące przez śliniankę.', 'W ciągu minut: pacjent nie domyka oka, opada kącik ust po tej stronie.', 'Postępowanie: uspokój, chroń rogówkę, odnotuj w dokumentacji.', 'Niedowład ustępuje razem z działaniem środka, zwykle w ciągu kilku godzin.'];
    const chainView = chainSteps.slice(0, s.chain).map((t, i) => ({
      t, n: i + 1,
      style: 'display: flex; gap: 12px; align-items: flex-start; padding: 10px 12px; border-radius: 14px; background: ' + (i === s.chain - 1 ? c.soft : 'transparent') + ';',
      badge: 'flex: 0 0 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; background: ' + (i === s.chain - 1 ? '#E9A53A' : c.primary) + '; color: ' + (i === s.chain - 1 ? '#173A2A' : '#EFE4C6') + ';'
    }));

    // algorithm
    const algo = {
      start: { q: 'Po 10 minutach ząb 46 nadal boli przy opracowaniu. Czy warga dolna i połowa bródki po tej stronie są zdrętwiałe?', a: [['Nie', 'miss', 'warga niezdrętwiała'], ['Tak', 'lip', 'warga zdrętwiała']] },
      lip: { q: 'Warga zdrętwiała, a ząb boli. Czy ząb ma objawy ostrego zapalenia miazgi?', a: [['Tak', 'pulp', 'ostre zapalenie miazgi'], ['Nie', 'extra', 'bez zapalenia']] },
      miss: { title: 'Blokada chybiona', text: 'Roztwór nie dotarł do nerwu przed otworem żuchwy, najczęściej przez wkłucie za nisko albo za daleko do przodu. Powtórz blokadę ok. 1 cm wyżej i upewnij się, że jest kontakt z kością. Przy kolejnym niepowodzeniu rozważ technikę Gow-Gates.' },
      pulp: { title: 'Zapalenie obniża skuteczność', text: 'W zakwaszonej tkance więcej leku jest w formie zjonizowanej, która słabo przenika do nerwu. Uzupełnij znieczulenie śródwięzadłowe lub dokostne albo artykainą 4% nasiękowo od strony przedsionka. Po otwarciu komory: znieczulenie śródmiazgowe.' },
      extra: { title: 'Dodatkowe unerwienie', text: 'Przy trzonowcach podejrzewaj n. żuchwowo-gnykowy: podaj nasiękowo od strony językowej poniżej wierzchołków. Przy siekaczach dochodzą włókna z drugiej strony: dodaj znieczulenie nasiękowe w okolicy siekaczy.' }
    };
    const node = algo[s.algo];
    const algoAns = (node.a || []).map(([t, nx, tag]) => ({ t, go: () => this.setState({ algo: nx, algoPath: s.algoPath.concat(tag) }) }));

    const inlineData = ['wyżej niż u dorosłego', 'na tej samej wysokości', 'niżej, na wysokości płaszczyzny zgryzu', 'w okolicy otworu bródkowego', 'od strony przedsionka'];
    const inlineOpts = optRow(inlineData, 2, s.inlinePick, (i) => this.setState({ inlinePick: i }));

    const screen = s.screen;
    const crumb = { karta: card.title, cmp: 'Artykaina czy lidokaina', rozdzial: 'Znieczulenie miejscowe', spis: 'Spis treści', brak: 'Brak wyniku' }[screen] || '';
    const termPick = (k) => () => this.setState({ term: k });

    return {
      c, crumb,
      isStart: screen === 'start', isKarta: screen === 'karta', isCmp: screen === 'cmp', isSpis: screen === 'spis', isRozdz: screen === 'rozdzial', isBrak: screen === 'brak',
      notFocus: !s.focus, focusLabel: s.focus ? 'Wyjdź z trybu skupienia' : 'Tryb skupienia',
      focusBtn: 'height: 38px; padding: 0 16px; border-radius: 999px; cursor: pointer; font-size: 13.5px; font-weight: 700; border: 1px solid ' + (s.focus ? '#E9A53A' : c.line) + '; background: ' + (s.focus ? '#E9A53A' : 'transparent') + '; color: ' + (s.focus ? '#173A2A' : c.ink) + ';',
      toggleFocus: () => this.setState({ focus: !s.focus, screen: s.focus ? s.screen : 'rozdzial' }),
      tabStart: pill(screen === 'start' || screen === 'karta' || screen === 'cmp' || screen === 'brak'), tabSpis: pill(screen === 'spis'), tabRozdz: pill(screen === 'rozdzial'),
      goStart: () => this.setState({ screen: 'start', dropOpen: false }), goSpis: () => this.go('spis'), goRozdzial: () => this.go('rozdzial'),
      // search
      q: s.q, inputRef: (el) => { this.inp = el; },
      onQuery: (e) => this.setState({ q: e.target.value, dropOpen: true, sel: 0 }),
      onFocus: () => this.setState({ dropOpen: true }),
      onKey: (e) => {
        if (e.key === 'Enter') { e.preventDefault(); submit(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); this.setState({ sel: Math.min(s.sel + 1, Math.max(sugg.length - 1, 0)) }); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); this.setState({ sel: Math.max(s.sel - 1, 0) }); }
      },
      submit, dropOpen: s.dropOpen && qn.length >= 2, sugg: suggView, noSugg: qn.length >= 2 && sugg.length === 0, cmpHint: isCmpQ && sugg.length > 0 && sugg[0].id === 'cmp',
      searchBorder: s.dropOpen ? '#E9A53A' : c.line, lastQ: s.lastQ,
      presets, weak, topCem,
      // card
      card: cardView, simpler: s.simpler, notSimpler: !s.simpler,
      setNormal: () => this.setState({ simpler: false }), setSimple: () => this.setState({ simpler: true }),
      normalBtn: pill(!s.simpler), simpleBtn: pill(s.simpler),
      checkOpts, checkDone: s.checkPick !== null, checkVerdict: checkOk ? 'Dobrze.' : 'Nie tym razem. Poprawna: ' + 'ABCDE'[card.check.correct] + '.', checkColor: checkOk ? c.ok : c.bad,
      toastQs: () => this.say('Makieta: startuje sesja z ' + card.qs + ' pytań tego tematu.'),
      toastCards: () => this.say('Makieta: ' + card.cards + ' karty dodane do dzisiejszych powtórek.'),
      toastBug: () => this.say('Dzięki. Zgłoszenie trafiło do kolejki redakcji razem z miejscem w tekście.'),
      toastClosing: () => this.say('Makieta: 4 pytania z § 3. Wynik zaktualizuje mapę opanowania.'),
      openArt: () => this.go('dawka'),
      // calc
      drugs, weight: s.weight, onWeight: (e) => this.setState({ weight: Number(e.target.value) }), child: s.child, toggleChild: () => this.setState({ child: !s.child }), calc,
      // compare
      cmpRows, cmpFilters,
      // spis
      chapters, spisFilters,
      // chapter
      toc, depths, depthInfo, isEsencja: s.depth === 'esencja', notEsencja: s.depth !== 'esencja', isDeep: s.depth === 'poglebienie',
      pre, termStyle, term: terms[s.term],
      tLingula: termPick('lingula'), tSpace: termPick('space'), tLingual: termPick('lingual'), tFold: termPick('fold'), tBuccal: termPick('buccal'),
      p1style: pStyle(s.hl[1]), p2style: pStyle(s.hl[2]), hl1: () => toggleHl(1), hl2: () => toggleHl(2),
      hlBtn1: hlBtn(s.hl[1]), hlBtn2: hlBtn(s.hl[2]), hlLabel1: s.hl[1] ? 'Zakreślone' : 'Zakreśl', hlLabel2: s.hl[2] ? 'Zakreślone' : 'Zakreśl',
      hlList, hlCount: hlList.length, noHl: hlList.length === 0,
      wytOpen: s.wyt, wytLabel: s.wyt ? 'Schowaj prostsze wyjaśnienie' : 'Wytłumacz prościej', toggleWyt: () => this.setState({ wyt: !s.wyt }),
      figModes, hotspots, quizOn, quizPrompt, figInfo, needles,
      needleOk: s.needle === 'ok', needleBack: s.needle === 'back', needleLow: s.needle === 'low',
      needleHead: needleTxt[0], needleText: needleTxt[1], needleBg: needleTxt[2],
      chainView, chainStep: s.chain, chainNextLabel: s.chain >= chainSteps.length ? 'Od początku' : 'Dalej',
      chainNext: () => this.setState({ chain: s.chain >= chainSteps.length ? 1 : s.chain + 1 }), chainBack: () => this.setState({ chain: Math.max(1, s.chain - 1) }),
      algoNode: node, algoIsQ: !!node.q, algoIsEnd: !node.q, algoAns, algoPath: s.algoPath, algoReset: () => this.setState({ algo: 'start', algoPath: [] }),
      inlineOpts, inlineDone: s.inlinePick !== null, inlineVerdict: s.inlinePick === 2 ? 'Dobrze.' : 'Nie. Poprawna: C.', inlineColor: s.inlinePick === 2 ? c.ok : c.bad,
      ask: s.ask, onAsk: (e) => this.setState({ ask: e.target.value }), askGo: () => this.setState({ askShown: true, ask: s.ask || 'Czemu IANB nie działa przy zapaleniu miazgi?' }),
      onAskKey: (e) => { if (e.key === 'Enter') this.setState({ askShown: true }); }, askShown: s.askShown,
      toast: s.toast
    };
  }
}
