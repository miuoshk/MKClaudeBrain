// Szablon prezentacji zenit.stomatologia / Crux — generator (pptxgenjs 4).
// Uruchomienie: node build.js && python3 fix.py szablon-zenit-prezentacja.pptx rejestr-pol.json motyw.json
// (pptxgenjs musi być dostępny dla node: npm install pptxgenjs w tym folderze albo NODE_PATH)
const pptxgen = require('pptxgenjs');
const path = require('path');

const IMG = path.join(__dirname, 'img');
const OUT = path.join(__dirname, 'szablon-zenit-prezentacja.pptx');

// --- siatka: 1920 × 1080 px → 13,333 × 7,5 cala (1 px = 1/144 cala)
const PX = 1 / 144;
const W = 13.333, H = 7.5;
const M = 128 * PX;            // 0,889 — margines lewy, prawy, górny
const CW = W - 2 * M;          // 11,556 — szerokość treści
const G24 = 24 * PX, G40 = 40 * PX, G48 = 48 * PX;
const FOOT_Y = 6.6, FOOT_H = 0.4; // stopka: środek 100 px od dołu (pas 64–160 px)
const BODY_Y = 2.78, BODY_H = 6.39 - 2.78; // treść: od 2,78 do 6,39 (160 px od dołu)
const R_KARTA = 22 * PX, R_KAFEL = 14 * PX;

// --- paleta (hex bez #)
const K = {
  butelka: '173A2A', kosc: 'F7F3E8', zielen: '2F5A33', krem: 'EFE4C6', las: '4A6E52',
  porost: 'AFC2B3', porostJ: 'C9D6CB', szron: 'E4ECE5', mgla: 'CFDBD1', biel: 'FFFFFF',
  bursztyn: 'E9A53A', kartaC: '1E4634', kartaCB: '2A4A3A', cegla: 'B8442E', patyna: '87A08F',
  mech: '5E7F6A', g1: '2F7D45', g2: '3A76AC', g3: 'C98422', g4: 'A3533B',
  tabLinie: 'E2E6DE', tabWyr: 'FBF8F0', tabNagl: 'E4ECE5',
};

const THEME = {
  name: 'zenit.stomatologia',
  headFontFace: 'Hanken Grotesk ExtraBold',
  bodyFontFace: 'Hanken Grotesk',
  colors: {
    dk1: K.butelka, lt1: K.kosc, dk2: K.las, lt2: K.krem,
    accent1: K.g1, accent2: K.g2, accent3: K.g3, accent4: K.g4, accent5: K.zielen, accent6: K.porost,
    hlink: K.zielen, folHlink: K.las,
  },
};

const pres = new pptxgen();
pres.defineLayout({ name: 'ZENIT_16x9', width: W, height: H });
pres.layout = 'ZENIT_16x9';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.author = 'zenit.stomatologia';
pres.company = 'zenit.stomatologia';
pres.title = 'Szablon prezentacji zenit.stomatologia i Crux';
pres.subject = 'Układy slajdów i przykłady, wersja 1.0';
const C = pres.SchemeColor;

const F_XB = 'Hanken Grotesk ExtraBold';
const F_SB = 'Hanken Grotesk SemiBold';

// --- obrazy
const img = (n) => path.join(IMG, n);
const PLANT = {
  'szalwia-krem-25': { w: 1572, h: 1600 }, 'szalwia-zielen': { w: 1572, h: 1600 },
  'krasnodrzew-krem-25': { w: 1652, h: 1600 }, 'krasnodrzew-zielen': { w: 1652, h: 1600 },
};
// rycina po prawej, częściowo za krawędzią (ok. 28% poza slajdem)
function plant(name) {
  const h = 6.4, y = 0.55;
  const w = h * PLANT[name].w / PLANT[name].h;
  return { image: { x: W - w * 0.72, y, w, h, path: img(name + '.png'), altText: 'Rycina z zielnika: ' + name.split('-')[0] } };
}

// --- wspólne elementy układów
function stopka(dark, text) {
  return {
    placeholder: {
      options: { name: 'stopka', type: 'body', x: M, y: FOOT_Y, w: CW - 1.4, h: FOOT_H, margin: 0,
        fontSize: 18, color: dark ? K.porost : C.text2, valign: 'middle', align: 'left' },
      text,
    },
  };
}
function numer(dark) {
  return { x: W - M - 1.2, y: FOOT_Y, w: 1.2, h: FOOT_H, fontSize: 18, color: dark ? K.porost : K.las, align: 'right', valign: 'middle', margin: 0 };
}
function etykieta(dark, y = M) {
  return {
    placeholder: {
      options: { name: 'etykieta', type: 'body', x: M, y, w: CW, h: 0.32, margin: 0, fontSize: 18, bold: true,
        charSpacing: 2, color: dark ? K.porost : C.text2, valign: 'middle' },
      text: 'ETYKIETA SEKCJI',
    },
  };
}
function tytul(opts = {}) {
  return {
    placeholder: {
      options: Object.assign({ name: 'tytul', type: 'title', x: M, y: 1.22, w: CW, h: 1.36, margin: 0, fontSize: 40,
        charSpacing: -1, lineSpacingMultiple: 1.1, color: C.text1, valign: 'top', align: 'left' }, opts),
      text: 'Tytuł slajdu jest zdaniem z wnioskiem',
    },
  };
}
const jasne = (nazwa, objects, extra = {}) => pres.defineSlideMaster(Object.assign({
  title: nazwa, background: { color: K.kosc }, objects: [stopka(false, 'zenit · temat pokazu'), ...objects], slideNumber: numer(false),
}, extra));
const ciemne = (nazwa, objects, extra = {}) => pres.defineSlideMaster(Object.assign({
  title: nazwa, background: { color: K.butelka }, objects, slideNumber: numer(true),
}, extra));

// ===================== UKŁADY =====================

// Okładka (zenit / Crux)
function okladka(nazwa, logo, roslina, stopkaTekst) {
  ciemne(nazwa, [
    plant(roslina),
    { image: Object.assign({ path: img(logo.file), altText: logo.file.startsWith('crux') ? 'Znak Crux' : 'Znak zenit.stomatologia' }, logo.box) },
    { placeholder: { options: { name: 'etykieta', type: 'body', x: M, y: 2.75, w: 9.2, h: 0.34, margin: 0, fontSize: 18, bold: true, charSpacing: 2, color: K.porost, valign: 'middle' }, text: 'RODZAJ POKAZU · MIESIĄC ROK' } },
    { placeholder: { options: { name: 'tytul', type: 'title', x: M, y: 3.15, w: 9.2, h: 1.95, margin: 0, fontSize: 64, charSpacing: -2, lineSpacingMultiple: 1.0, color: K.krem, valign: 'bottom', align: 'left' }, text: 'Tytuł pokazu' } },
    { placeholder: { options: { name: 'podtytul', type: 'body', x: M, y: 5.25, w: 9.2, h: 1.1, margin: 0, fontSize: 28, lineSpacingMultiple: 1.2, color: K.porostJ, valign: 'top' }, text: 'Podtytuł: jedno lub dwa zdania o tym, co pokaz załatwia.' } },
    stopka(true, stopkaTekst),
  ], { slideNumber: undefined });
}
okladka('Okładka zenit', { file: 'zenit-lukowy-krem.png', box: { x: M, y: M, w: 1.42, h: 1.60 } }, 'szalwia-krem-25', 'wersja 1.0 · dzień.miesiąc.rok');
okladka('Okładka Crux', { file: 'crux-poziomy-krem.png', box: { x: M, y: M, w: 2.94, h: 1.11 } }, 'krasnodrzew-krem-25', 'crux · zenit.stomatologia · wersja 1.0 · dzień.miesiąc.rok');

// Przekładka (zenit / Crux)
function przekladka(nazwa, roslina, stopkaTekst) {
  ciemne(nazwa, [
    plant(roslina),
    { placeholder: { options: { name: 'numer', type: 'body', x: M, y: M, w: 4, h: 0.5, margin: 0, fontSize: 24, fontFace: F_XB, color: K.bursztyn, valign: 'middle' }, text: '01' } },
    { placeholder: { options: { name: 'tytul', type: 'title', x: M, y: 2.0, w: 8.6, h: 2.0, margin: 0, fontSize: 80, charSpacing: -3, lineSpacingMultiple: 0.9, color: K.krem, valign: 'bottom', align: 'left' }, text: 'Część' } },
    { placeholder: { options: { name: 'zdanie', type: 'body', x: M, y: 4.25, w: 8.0, h: 1.0, margin: 0, fontSize: 24, lineSpacingMultiple: 1.3, color: K.porostJ, valign: 'top' }, text: 'Jedno zdanie, o czym jest ta część.' } },
    stopka(true, stopkaTekst),
  ]);
}
przekladka('Przekładka zenit', 'szalwia-zielen', 'zenit · temat pokazu · strony x–y');
przekladka('Przekładka Crux', 'krasnodrzew-zielen', 'crux · zenit.stomatologia · temat · strony x–y');

// Tytuł i tekst
jasne('Tytuł i tekst', [
  etykieta(false), tytul(),
  { placeholder: { options: { name: 'tresc', type: 'body', x: M, y: BODY_Y, w: CW, h: BODY_H, margin: 0, fontSize: 20, lineSpacingMultiple: 1.3, paraSpaceAfter: 10, color: C.text2, valign: 'top', bullet: { indent: 20 } }, text: 'Punkt listy, maksymalnie 12 słów' } },
]);

// Tytuł, tekst i karta: tekst 1040 px + ciemna karta 584 px
const CH_W = 1040 * PX, WN_X = M + CH_W + G40, WN_W = CW - CH_W - G40, PAD = 0.28;
jasne('Tytuł, tekst i karta', [
  etykieta(false), tytul(),
  { placeholder: { options: { name: 'tresc', type: 'body', x: M, y: BODY_Y, w: CH_W, h: BODY_H, margin: 0, fontSize: 20, lineSpacingMultiple: 1.3, paraSpaceAfter: 10, color: C.text2, valign: 'top', bullet: { indent: 20 } }, text: 'Punkt listy, maksymalnie 12 słów' } },
  { rect: { x: WN_X, y: BODY_Y, w: WN_W, h: BODY_H, fill: { color: K.butelka }, line: { color: K.butelka, width: 0.75 }, rectRadius: R_KARTA, objectName: 'Ciemna karta' } },
  { placeholder: { options: { name: 'karta-naglowek', type: 'body', x: WN_X + PAD, y: BODY_Y + PAD, w: WN_W - 2 * PAD, h: 0.5, margin: 0, fontSize: 22, fontFace: F_XB, color: K.krem, valign: 'middle' }, text: 'Nagłówek karty' } },
  { placeholder: { options: { name: 'karta-lista', type: 'body', x: WN_X + PAD, y: BODY_Y + PAD + 0.6, w: WN_W - 2 * PAD, h: BODY_H - PAD * 2 - 0.6, margin: 0, fontSize: 18, lineSpacingMultiple: 1.3, paraSpaceAfter: 8, color: K.porostJ, valign: 'top', bullet: { indent: 18 } }, text: 'Punkt' } },
]);

// Kafle (kafle to kształty na slajdzie — wzór na slajdzie przykładowym)
jasne('Kafle', [etykieta(false), tytul()]);

// Dwie kolumny: lewa karta jasna, prawa ciemna
const COL_W = (CW - G24) / 2, COL_X2 = M + COL_W + G24;
jasne('Dwie kolumny', [
  etykieta(false), tytul(),
  { rect: { x: M, y: BODY_Y, w: COL_W, h: BODY_H, fill: { color: K.biel }, line: { color: K.mgla, width: 0.75 }, rectRadius: R_KARTA, objectName: 'Karta lewa' } },
  { rect: { x: COL_X2, y: BODY_Y, w: COL_W, h: BODY_H, fill: { color: K.butelka }, line: { color: K.butelka, width: 0.75 }, rectRadius: R_KARTA, objectName: 'Karta prawa' } },
  { placeholder: { options: { name: 'lewa-naglowek', type: 'body', x: M + PAD, y: BODY_Y + PAD, w: COL_W - 2 * PAD, h: 0.5, margin: 0, fontSize: 22, fontFace: F_XB, color: C.text1, valign: 'middle' }, text: 'Nagłówek lewej karty' } },
  { placeholder: { options: { name: 'lewa-lista', type: 'body', x: M + PAD, y: BODY_Y + PAD + 0.6, w: COL_W - 2 * PAD, h: BODY_H - PAD * 2 - 0.6, margin: 0, fontSize: 18, lineSpacingMultiple: 1.3, paraSpaceAfter: 8, color: C.text2, valign: 'top', bullet: { indent: 18 } }, text: 'Punkt' } },
  { placeholder: { options: { name: 'prawa-naglowek', type: 'body', x: COL_X2 + PAD, y: BODY_Y + PAD, w: COL_W - 2 * PAD, h: 0.5, margin: 0, fontSize: 22, fontFace: F_XB, color: K.krem, valign: 'middle' }, text: 'Nagłówek prawej karty' } },
  { placeholder: { options: { name: 'prawa-lista', type: 'body', x: COL_X2 + PAD, y: BODY_Y + PAD + 0.6, w: COL_W - 2 * PAD, h: BODY_H - PAD * 2 - 0.6, margin: 0, fontSize: 18, lineSpacingMultiple: 1.3, paraSpaceAfter: 8, color: K.porostJ, valign: 'top', bullet: { indent: 18 } }, text: 'Punkt' } },
]);

// Tabela
jasne('Tabela', [
  etykieta(false), tytul(),
  { placeholder: { options: { name: 'tabela', type: 'table', x: M, y: BODY_Y, w: CW, h: BODY_H, color: C.text1 } } },
]);

// Liczby: 4 kafle
const T4_W = (CW - 3 * G24) / 4;
const liczbyObj = [etykieta(false), tytul()];
for (let i = 0; i < 4; i++) {
  const x = M + i * (T4_W + G24);
  liczbyObj.push({ rect: { x, y: BODY_Y, w: T4_W, h: BODY_H, fill: { color: K.biel }, line: { color: K.mgla, width: 0.75 }, rectRadius: R_KARTA, objectName: `Kafel ${i + 1}` } });
  liczbyObj.push({ placeholder: { options: { name: `liczba${i + 1}`, type: 'body', x: x + 0.24, y: BODY_Y + 0.3, w: T4_W - 0.48, h: 0.95, margin: 0, fontSize: 48, fontFace: F_XB, color: C.text1, valign: 'top' }, text: '00' } });
  liczbyObj.push({ placeholder: { options: { name: `opis${i + 1}`, type: 'body', x: x + 0.24, y: BODY_Y + 1.35, w: T4_W - 0.48, h: 1.0, margin: 0, fontSize: 18, lineSpacingMultiple: 1.25, color: C.text2, valign: 'top' }, text: 'co to za liczba' } });
  liczbyObj.push({ placeholder: { options: { name: `zmiana${i + 1}`, type: 'body', x: x + 0.24, y: BODY_Y + BODY_H - 0.3 - 0.4, w: T4_W - 0.48, h: 0.4, margin: 0, fontSize: 18, bold: true, color: K.zielen, valign: 'middle' }, text: 'zmiana r/r' } });
}
jasne('Liczby', liczbyObj);

// Wykres + karta z wnioskiem (1040 + 584 px)
jasne('Wykres', [
  etykieta(false), tytul(),
  { rect: { x: M, y: BODY_Y, w: CH_W, h: BODY_H, fill: { color: K.biel }, line: { color: K.mgla, width: 0.75 }, rectRadius: R_KARTA, objectName: 'Karta wykresu' } },
  { placeholder: { options: { name: 'wykres', type: 'chart', x: M + 0.15, y: BODY_Y + 0.15, w: CH_W - 0.3, h: BODY_H - 0.3, color: C.text2 } } },
  { rect: { x: WN_X, y: BODY_Y, w: WN_W, h: BODY_H, fill: { color: K.szron }, line: { color: K.szron, width: 0.75 }, rectRadius: R_KARTA, objectName: 'Karta wniosku' } },
  { placeholder: { options: { name: 'wniosek-naglowek', type: 'body', x: WN_X + PAD, y: BODY_Y + PAD, w: WN_W - 2 * PAD, h: 0.5, margin: 0, fontSize: 22, fontFace: F_XB, color: C.text1, valign: 'middle' }, text: 'Wniosek z wykresu' } },
  { placeholder: { options: { name: 'wniosek', type: 'body', x: WN_X + PAD, y: BODY_Y + PAD + 0.6, w: WN_W - 2 * PAD, h: BODY_H - PAD * 2 - 0.6, margin: 0, fontSize: 18, lineSpacingMultiple: 1.3, paraSpaceAfter: 8, color: C.text2, valign: 'top' }, text: 'Co z tego wynika i co robimy.' } },
]);

// Oś czasu (punkty to kształty na slajdzie — wzór na slajdzie przykładowym)
jasne('Oś czasu', [etykieta(false), tytul()]);

// Makieta: obraz 16:10 z lewej, opis z prawej
const MK_W = 5.5, MK_X2 = M + MK_W + G48, MK_W2 = CW - MK_W - G48;
jasne('Makieta', [
  etykieta(false), tytul(),
  { rect: { x: M - 1 / 72, y: BODY_Y - 1 / 72, w: MK_W + 2 / 72, h: BODY_H + 2 / 72, fill: { color: K.biel }, line: { color: K.mgla, width: 0.75 }, rectRadius: R_KARTA, objectName: 'Ramka makiety' } },
  { placeholder: { options: { name: 'makieta', type: 'pic', x: M, y: BODY_Y, w: MK_W, h: BODY_H } } },
  { placeholder: { options: { name: 'opis', type: 'body', x: MK_X2, y: BODY_Y, w: MK_W2, h: BODY_H, margin: 0, fontSize: 20, lineSpacingMultiple: 1.3, paraSpaceAfter: 10, color: C.text2, valign: 'top', bullet: { indent: 20 } }, text: 'Co widać na makiecie' } },
]);

// Cytat lub zasada
ciemne('Cytat', [
  { placeholder: { options: { name: 'cytat', type: 'title', x: M, y: 1.4, w: 10.2, h: 3.6, margin: 0, fontSize: 40, charSpacing: -1, lineSpacingMultiple: 1.15, color: K.krem, valign: 'middle', align: 'left' }, text: 'Jedno zdanie, które ma zostać w głowie.' } },
  { placeholder: { options: { name: 'podpis', type: 'body', x: M, y: 5.2, w: 10.2, h: 0.5, margin: 0, fontSize: 18, color: K.porost, valign: 'middle' }, text: 'skąd to zdanie' } },
  stopka(true, 'zenit · temat pokazu'),
]);

// Zakończenie (zenit / Crux)
function zakonczenie(nazwa, logo, roslina, stopkaTekst) {
  ciemne(nazwa, [
    plant(roslina),
    { placeholder: { options: { name: 'zdanie', type: 'title', x: M, y: 1.1, w: 8.8, h: 3.0, margin: 0, fontSize: 64, charSpacing: -2, lineSpacingMultiple: 1.0, color: K.krem, valign: 'bottom', align: 'left' }, text: 'Spokój. Precyzja. Ciągłość.' } },
    { image: Object.assign({ path: img(logo.file), altText: logo.file.startsWith('crux') ? 'Znak Crux' : 'Znak zenit.stomatologia' }, logo.box) },
    { placeholder: { options: { name: 'kontakt', type: 'body', x: logo.box.x + logo.box.w + 0.4, y: logo.box.y, w: 6.2, h: logo.box.h, margin: 0, fontSize: 20, lineSpacingMultiple: 1.3, color: K.porostJ, valign: 'middle' }, text: 'kontakt: strona, adresy gabinetów' } },
    stopka(true, stopkaTekst),
  ]);
}
zakonczenie('Zakończenie zenit', { file: 'zenit-lukowy-krem.png', box: { x: M, y: 4.55, w: 1.2, h: 1.35 } }, 'szalwia-krem-25', 'zenit · temat pokazu · wersja 1.0');
zakonczenie('Zakończenie Crux', { file: 'crux-poziomy-krem.png', box: { x: M, y: 4.75, w: 2.6, h: 0.98 } }, 'krasnodrzew-krem-25', 'crux · zenit.stomatologia · temat · wersja 1.0');

// ===================== SLAJDY PRZYKŁADOWE =====================
const STOPKA = 'zenit · plan sieci na rok 2027';
const notes = (s, t) => s.addNotes(t);

pres.addSection({ title: 'Przykład: pokaz zenit' });

// 1. Okładka
{
  const s = pres.addSlide({ masterName: 'Okładka zenit', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('POKAZ DLA WSPÓLNIKÓW · LISTOPAD 2026', { placeholder: 'etykieta' });
  s.addText('Plan sieci na rok 2027', { placeholder: 'tytul' });
  s.addText('Dwa gabinety, jeden system pracy. Co zrobimy do końca 2027 i po czym poznamy, że działa.', { placeholder: 'podtytul' });
  s.addText('wersja 1.0 · 13.11.2026', { placeholder: 'stopka' });
  notes(s, 'Powitanie i cel spotkania: decyzja o planie na 2027. Pokaz trwa 20 minut, pytania na końcu.');
}

// 2. Przekładka
{
  const s = pres.addSlide({ masterName: 'Przekładka zenit', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('01', { placeholder: 'numer' });
  s.addText('Obłożenie', { placeholder: 'tytul' });
  s.addText('Ile czasu fotele pracują i gdzie ucieka reszta.', { placeholder: 'zdanie' });
  s.addText(STOPKA + ' · strony 3–7', { placeholder: 'stopka' });
  notes(s, 'Pierwsza część: liczby z terminarza za czerwiec–listopad. Definicja obłożenia jest w notatce do slajdu z wykresem.');
}

// 3. Tytuł, tekst i karta (z kropką nowego wątku)
{
  const s = pres.addSlide({ masterName: 'Tytuł, tekst i karta', sectionTitle: 'Przykład: pokaz zenit' });
  s.addShape(pres.ShapeType.ellipse, { x: M, y: M + 0.105, w: 16 * PX, h: 16 * PX, fill: { color: K.bursztyn }, line: { color: K.bursztyn, width: 0 }, objectName: 'Kropka nowego wątku' });
  s.addText('OBŁOŻENIE', { placeholder: 'etykieta' });
  s.addText('Obłożenie foteli rośnie w 01, stoi w 02', { placeholder: 'tytul' });
  s.addText([
    { text: 'Gabinet 01: 78% w październiku, 82% w listopadzie.', options: { bullet: { indent: 20 }, breakLine: true } },
    { text: 'Gabinet 02: 61% od sierpnia, bez zmiany.', options: { bullet: { indent: 20 }, breakLine: true } },
    { text: 'Różnica to dwa popołudnia w tygodniu bez higienistki.', options: { bullet: { indent: 20 }, breakLine: true } },
    { text: 'Od stycznia druga higienistka w 02 w poniedziałki i czwartki.', options: { bullet: { indent: 20 }, breakLine: true } },
    { text: 'Cel na marzec: 75% w obu gabinetach.', options: { bullet: { indent: 20 } } },
  ], { placeholder: 'tresc' });
  s.addText('Bez zmian w 2027', { placeholder: 'karta-naglowek' });
  s.addText([
    { text: 'Godziny otwarcia 8:00–20:00', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Cennik do czerwca', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Skład zespołu lekarskiego', options: { bullet: { indent: 18 } } },
  ], { placeholder: 'karta-lista' });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Obłożenie liczymy jako minuty wpisów podzielone przez minuty otwarcia (docs/11). Dane z terminarza za październik i listopad 2026. Decyzja do podjęcia: druga higienistka w 02 od stycznia.');
}

// 4. Kafle 2 × 4
{
  const s = pres.addSlide({ masterName: 'Kafle', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('CO ZMIENIA CRUX', { placeholder: 'etykieta' });
  s.addText('Osiem zmian, które zespół zobaczy od 11 grudnia', { placeholder: 'tytul' });
  const kafle = [
    ['Jeden terminarz', 'Oba gabinety w jednym widoku.'],
    ['Przypomnienia SMS', 'Dzień wcześniej, z potwierdzeniem.'],
    ['Karta pacjenta', 'Historia, zgody i zdjęcia razem.'],
    ['Plan leczenia', 'Etapy, ceny i terminy na stronie.'],
    ['Zlecenia do laboratorium', 'Status pracy bez telefonu.'],
    ['Kolejka na dziś', 'Kto czeka, kto jest na fotelu.'],
    ['Pulpit sieci', 'Obłożenie i przychód co dzień.'],
    ['Kopie zapasowe', 'Co noc, poza gabinetem.'],
  ];
  const tw = (CW - 3 * G24) / 4, th = (BODY_H - G24) / 2;
  kafle.forEach(([h1, p], i) => {
    const x = M + (i % 4) * (tw + G24), y = BODY_Y + Math.floor(i / 4) * (th + G24);
    s.addShape(pres.ShapeType.roundRect, { x, y, w: tw, h: th, fill: { color: K.biel }, line: { color: K.mgla, width: 0.75 }, rectRadius: R_KAFEL, objectName: `Kafel ${i + 1}` });
    s.addText(h1, { x: x + 0.22, y: y + 0.18, w: tw - 0.44, h: 0.66, margin: 0, fontSize: 20, fontFace: F_XB, lineSpacingMultiple: 1.1, color: C.text1, valign: 'top', isTextBox: true, objectName: `Kafel ${i + 1}: nagłówek` });
    s.addText(p, { x: x + 0.22, y: y + 0.88, w: tw - 0.44, h: th - 1.0, margin: 0, fontSize: 18, lineSpacingMultiple: 1.2, color: C.text2, valign: 'top', isTextBox: true, objectName: `Kafel ${i + 1}: opis` });
  });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Osiem funkcji wydania 1.0 Krasnodrzew. Każdy kafel to jedna zmiana w codziennej pracy; szczegóły są w podręczniku Crux, rozdział 2.');
}

// 5. Dwie kolumny
{
  const s = pres.addSlide({ masterName: 'Dwie kolumny', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('REJESTRACJA', { placeholder: 'etykieta' });
  s.addText('Rejestracja telefoniczna dziś i od stycznia', { placeholder: 'tytul' });
  s.addText('Dziś', { placeholder: 'lewa-naglowek' });
  s.addText([
    { text: 'Kalendarz papierowy w każdym gabinecie', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Telefon odbiera ten, kto ma wolną rękę', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Przypomnienia ręcznie, dzień wcześniej, do 18:00', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Odwołane wizyty zostają puste', options: { bullet: { indent: 18 } } },
  ], { placeholder: 'lewa-lista' });
  s.addText('Od stycznia', { placeholder: 'prawa-naglowek' });
  s.addText([
    { text: 'Jeden terminarz w Crux dla obu gabinetów', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Telefon odbiera rejestracja w 01 dla obu', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Przypomnienia SMS wysyła system', options: { bullet: { indent: 18 }, breakLine: true } },
    { text: 'Odwołane wizyty wracają na listę rezerwową', options: { bullet: { indent: 18 } } },
  ], { placeholder: 'prawa-lista' });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Lewa karta opisuje stan z listopada 2026, prawa stan po starcie Crux 1.0. Lista rezerwowa wchodzi z wydaniem 1.0 (spec F1-002).');
}

// 6. Tabela
{
  const s = pres.addSlide({ masterName: 'Tabela', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('HARMONOGRAM', { placeholder: 'etykieta' });
  s.addText('Trzy wydania Crux do lipca 2027', { placeholder: 'tytul' });
  const hdr = (t) => ({ text: t, options: { bold: true, color: K.butelka, fill: { color: K.tabNagl } } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ color: K.butelka }, o) });
  const rows = [
    [hdr('Wydanie'), hdr('Co wchodzi'), hdr('Termin'), hdr('Odpowiada')],
    [cell('Szkolenie rejestracji'), cell('Oba gabinety, dwa razy po 3 godziny'), cell('8–9.12.2026'), cell('zespół Crux')],
    [cell('1.0 Krasnodrzew', { bold: true, fill: { color: K.tabWyr } }), cell('Terminarz, kartoteka, przypomnienia SMS', { fill: { color: K.tabWyr } }), cell('11.12.2026', { fill: { color: K.tabWyr } }), cell('zespół Crux', { fill: { color: K.tabWyr } })],
    [cell('Przegląd po kwartale'), cell('Obłożenie, SMS, kolejka'), cell('31.03.2027'), cell('wspólnicy')],
    [cell('1.1 Ratania'), cell('Plany leczenia, finanse'), cell('15.04.2027'), cell('zespół Crux')],
    [cell('2.0 Pięciornik'), cell('CRM, pulpity sieci'), cell('1.07.2027'), cell('zespół Crux')],
  ];
  const lin = { type: 'solid', pt: 0.75, color: K.tabLinie }, none = { type: 'none' };
  s.addTable(rows, { x: M, y: BODY_Y, w: CW, colW: [2.9, 4.95, 1.9, CW - 2.9 - 4.95 - 1.9], rowH: 0.52, fontSize: 18, color: K.butelka,
    border: [lin, none, lin, none], margin: [0.06, 0.14, 0.06, 0.14], valign: 'middle', objectName: 'Harmonogram' });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Daty z mapy drogowej Crux (docs/07). Wiersz wyróżniony to najbliższe wydanie. Dłuższe harmonogramy dzielimy na dwa slajdy.');
}

// 7. Liczby
{
  const s = pres.addSlide({ masterName: 'Liczby', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('WYNIKI', { placeholder: 'etykieta' });
  s.addText('Cztery liczby po trzech miesiącach z jednym terminarzem', { placeholder: 'tytul' });
  const liczby = [
    ['82', '%', 'obłożenie foteli w 01 w listopadzie', '▲ 4 pp r/r', K.zielen],
    ['61', '%', 'obłożenie foteli w 02 w listopadzie', 'bez zmiany', K.las],
    ['3,1', '%', 'wizyt nieodbytych bez odwołania', '▼ 2,4 pp r/r', K.zielen],
    ['1 234', ' zł', 'średni przychód na fotel dziennie', '▲ 6% r/r', K.zielen],
  ];
  liczby.forEach(([n, u, opis, zm, kol], i) => {
    s.addText([{ text: n }, { text: u, options: { fontSize: 24 } }], { placeholder: `liczba${i + 1}` });
    s.addText(opis, { placeholder: `opis${i + 1}` });
    s.addText(zm, { placeholder: `zmiana${i + 1}`, color: kol });
  });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Kolor zmiany mówi o znaczeniu, nie o kierunku: spadek nieobecności jest dobrą wiadomością, więc jest zielony. Źródło: pulpit sieci, listopad 2026 względem listopada 2025.');
}

// 8. Wykres
{
  const s = pres.addSlide({ masterName: 'Wykres', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('OBŁOŻENIE', { placeholder: 'etykieta' });
  s.addText('Obłożenie w 01 rośnie od września, w 02 stoi', { placeholder: 'tytul' });
  const labels = ['cze', 'lip', 'sie', 'wrz', 'paź', 'lis'];
  s.addChart(pres.ChartType.line, [
    { name: '01 Nowodworska', labels, values: [71, 69, 70, 74, 78, 82] },
    { name: '02 Białowieska', labels, values: [63, 60, 61, 61, 62, 61] },
  ], {
    placeholder: 'wykres',
    chartColors: [K.g1, K.g2], lineSize: 2, lineDataSymbol: 'circle', lineDataSymbolSize: 7,
    valAxisMinVal: 40, valAxisMaxVal: 100, valAxisMajorUnit: 20, valAxisLabelFormatCode: '0"%"',
    valAxisLabelFontFace: '+mn-lt', valAxisLabelFontSize: 18, valAxisLabelColor: K.las,
    catAxisLabelFontFace: '+mn-lt', catAxisLabelFontSize: 18, catAxisLabelColor: K.las,
    valGridLine: { color: K.tabLinie, size: 0.75 }, catGridLine: { style: 'none' },
    valAxisLineShow: false, catAxisLineShow: true, catAxisLineColor: K.mgla,
    showLegend: true, legendPos: 'b', legendFontFace: '+mn-lt', legendFontSize: 18, legendColor: K.las,
    showTitle: false, showValue: false,
    chartArea: { fill: { color: K.biel } }, plotArea: { fill: { color: K.biel } },
  });
  s.addText('Wniosek', { placeholder: 'wniosek-naglowek' });
  s.addText([
    { text: '01 zyskało 11 punktów od lipca, 02 zostało przy 61%.', options: { breakLine: true } },
    { text: 'Różnicę robi popołudniowa higiena, której w 02 brakuje.', options: { breakLine: true } },
    { text: 'Decyzja: druga higienistka w 02 od stycznia.' },
  ], { placeholder: 'wniosek' });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Obłożenie = minuty wpisów ÷ minuty otwarcia (docs/11). Dane miesięczne z terminarza, czerwiec–listopad 2026. Cel 75% nie jest na wykresie, bo mówimy o nim na kolejnym slajdzie.');
}

// 9. Oś czasu
{
  const s = pres.addSlide({ masterName: 'Oś czasu', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('PLAN WDROŻENIA', { placeholder: 'etykieta' });
  s.addText('Start Crux 11 grudnia, przegląd po kwartale', { placeholder: 'tytul' });
  const pkt = [
    ['Umowa i serwer', 'październik 2026', 'done'],
    ['Import pacjentów', 'listopad 2026', 'done'],
    ['Szkolenie zespołu', '8–9 grudnia', 'now'],
    ['Start 1.0 Krasnodrzew', '11 grudnia 2026', 'later'],
    ['Przegląd po kwartale', '31 marca 2027', 'later'],
    ['1.1 Ratania', '15 kwietnia 2027', 'later'],
    ['2.0 Pięciornik', '1 lipca 2027', 'later'],
  ];
  const n = pkt.length, step = CW / n, lineY = 4.25;
  s.addShape(pres.ShapeType.line, { x: M + step / 2, y: lineY, w: step * (n - 1), h: 0, line: { color: K.mgla, width: 2 }, objectName: 'Oś' });
  pkt.forEach(([nazwa, data, st], i) => {
    const cx = M + step * (i + 0.5);
    const d = st === 'now' ? 28 * PX : 22 * PX;
    const kol = st === 'done' ? K.zielen : st === 'now' ? K.bursztyn : K.porost;
    s.addShape(pres.ShapeType.ellipse, { x: cx - d / 2, y: lineY - d / 2, w: d, h: d, fill: { color: kol }, line: { color: K.kosc, width: 2 }, objectName: `Punkt ${i + 1}` });
    s.addText(nazwa, { x: cx - step / 2 + 0.06, y: lineY + 0.3, w: step - 0.12, h: 0.75, margin: 0, fontSize: 18, bold: true, lineSpacingMultiple: 1.15, color: C.text1, align: 'center', valign: 'top', isTextBox: true, objectName: `Punkt ${i + 1}: nazwa` });
    s.addText(data, { x: cx - step / 2 + 0.06, y: lineY + 1.05, w: step - 0.12, h: 0.7, margin: 0, fontSize: 18, color: C.text2, align: 'center', valign: 'top', isTextBox: true, objectName: `Punkt ${i + 1}: data` });
  });
  s.addText([
    { text: '●', options: { color: K.zielen } }, { text: ' zrobione     ' },
    { text: '●', options: { color: K.bursztyn } }, { text: ' teraz     ' },
    { text: '●', options: { color: K.porost } }, { text: ' później' },
  ], { x: M, y: 3.3, w: CW, h: 0.4, margin: 0, fontSize: 18, color: C.text2, isTextBox: true, objectName: 'Legenda osi' });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Zrobione na zielono, bieżący krok na bursztynowo, dalsze na porostowo. Daty wydań z docs/07; data przeglądu to ustalenie wspólników z 13 listopada.');
}

// 10. Makieta
{
  const s = pres.addSlide({ masterName: 'Makieta', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('CRUX 1.0', { placeholder: 'etykieta' });
  s.addText('Obłożenie dnia widać na jednym ekranie, bez danych pacjentów', { placeholder: 'tytul' });
  s.addImage({ placeholder: 'makieta', path: img('makieta-oblozenie.png'), x: M, y: BODY_Y, w: MK_W, h: BODY_H, objectName: 'Makieta ekranu Obłożenie' });
  s.addText([
    { text: 'Trzy fotele w kolumnach, godziny w wierszach.', options: { bullet: { indent: 20 }, breakLine: true } },
    { text: 'Kolor pola to kategoria usługi Z1–Z+.', options: { bullet: { indent: 20 }, breakLine: true } },
    { text: 'Pasek na dole liczy godziny z wpisem i obłożenie dnia.', options: { bullet: { indent: 20 }, breakLine: true } },
    { text: 'Nazwiska pacjentów nie są na tym ekranie.', options: { bullet: { indent: 20 } } },
  ], { placeholder: 'opis' });
  s.addText(STOPKA + ' · makieta · dane przykładowe', { placeholder: 'stopka' });
  notes(s, 'Makieta z manifestu Crux (manifest/makiety/oblozenie.png), dane syntetyczne. Ekran wchodzi w wydaniu 1.0 (spec F0-010).');
}

// 11. Cytat lub zasada
{
  const s = pres.addSlide({ masterName: 'Cytat', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('Każda wizyta ma wpis kliniczny tego samego dnia.', { placeholder: 'cytat' });
  s.addText('zasada numer 3 z podręcznika Crux', { placeholder: 'podpis' });
  s.addText(STOPKA, { placeholder: 'stopka' });
  notes(s, 'Jedno zdanie na slajd. Zatrzymaj się, daj je przeczytać, dopiero potem komentuj.');
}

// 12. Zakończenie
{
  const s = pres.addSlide({ masterName: 'Zakończenie zenit', sectionTitle: 'Przykład: pokaz zenit' });
  s.addText('Spokój. Precyzja. Ciągłość.', { placeholder: 'zdanie' });
  s.addText([
    { text: 'zenitstomatologia.pl', options: { breakLine: true } },
    { text: '01 Nowodworska · 02 Białowieska · Wrocław' },
  ], { placeholder: 'kontakt' });
  s.addText(STOPKA + ' · wersja 1.0', { placeholder: 'stopka' });
  notes(s, 'Zakończenie bez „Dziękuję”. Zostaw slajd na ekranie na czas pytań.');
}

// --- Crux: okładka i zakończenie
pres.addSection({ title: 'Przykład: pokaz Crux' });
{
  const s = pres.addSlide({ masterName: 'Okładka Crux', sectionTitle: 'Przykład: pokaz Crux' });
  s.addText('POKAZ DLA ZESPOŁU · GRUDZIEŃ 2026', { placeholder: 'etykieta' });
  s.addText('Crux 1.0 Krasnodrzew', { placeholder: 'tytul' });
  s.addText('Co wchodzi 11 grudnia i jak wygląda pierwszy tydzień pracy z jednym terminarzem.', { placeholder: 'podtytul' });
  s.addText('crux · zenit.stomatologia · wersja 1.0 · 1.12.2026', { placeholder: 'stopka' });
  notes(s, 'Pokaz dla rejestracji i lekarzy przed startem. Roślina wydania 1.0 to krasnodrzew (ZIELNIK.md).');
}
{
  const s = pres.addSlide({ masterName: 'Zakończenie Crux', sectionTitle: 'Przykład: pokaz Crux' });
  s.addText('Jeden terminarz. Dwa gabinety.', { placeholder: 'zdanie' });
  s.addText([
    { text: 'crux.zenitstomatologia.pl', options: { breakLine: true } },
    { text: 'podręcznik Crux 1.0 · pomoc: rejestracja 01' },
  ], { placeholder: 'kontakt' });
  s.addText('crux · zenit.stomatologia · Crux 1.0 · wersja 1.0', { placeholder: 'stopka' });
  notes(s, 'Adres aplikacji i gdzie szukać pomocy. Bez „Dziękuję”.');
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  require('fs').writeFileSync(path.join(__dirname, 'motyw.json'), JSON.stringify(THEME, null, 1));
  // rejestr pól układów dla fix.py (nazwy, wyrównanie w pionie, stopki)
  const reg = {};
  for (const L of pres._slideLayouts) {
    reg[L._name] = L._slideObjects.map((o, i) => o._type === 'placeholder' ? {
      idx: 100 + i, name: o.options.placeholder, valign: o.options.valign || 'top', type: o.options.type || 'body',
      x: o.options.x, y: o.options.y, w: o.options.w, h: o.options.h,
      prompt: Array.isArray(o.text) ? o.text.map(t => t.text).join('') : (o.text || ''),
    } : null).filter(Boolean);
  }
  require('fs').writeFileSync(path.join(__dirname, 'rejestr-pol.json'), JSON.stringify(reg, null, 1));
  console.log('zapisano', OUT);
})();
