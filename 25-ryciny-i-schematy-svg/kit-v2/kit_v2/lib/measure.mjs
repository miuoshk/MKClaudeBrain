// Pomiar tekstu prawdziwymi metrykami Hanken Grotesk (opentype.js).
// Szerokości w pikselach siatki (1 pt = 2 px), z kerningiem par (postfix włącza kerning w PPTX, LibreOffice ma go domyślnie).
// Kalibracja z renderem LibreOffice: różnica poniżej 1%. Zapas na różnice łamania: patrz layout().
import opentype from 'opentype.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { LH, FONT } from './theme.mjs';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'fonts');
const load = (n) => { const b = fs.readFileSync(path.join(DIR, `HankenGrotesk-${n}.ttf`)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const FONTS = { r: load('Regular'), s: load('SemiBold'), x: load('ExtraBold') };
const cache = { r: new Map(), s: new Map(), x: new Map() };
export const SAFETY = 0.94;            // dolna granica okna pewności łamania (−6%); górna +2%
const UPPER = 1.02, EXPLICIT = 0.98;
export const missing = new Set();      // znaki spoza kroju napotkane od ostatniego wyzerowania
const SHORT_HYPHEN = /(^|[^\p{L}])\p{L}{1,2}-\p{L}/u;   // „A-delta”: łącznik po krótkim przedrostku

function adv(fk, ch) {
  let e = cache[fk].get(ch);
  if (!e) {
    const f = FONTS[fk];
    const gi = f.charToGlyphIndex(ch);
    const miss = gi === 0 && ch.trim() !== '';
    e = { v: miss ? 620 : f.glyphs.get(gi || f.charToGlyphIndex(' ')).advanceWidth, miss };
    cache[fk].set(ch, e);
  }
  if (e.miss) missing.add(ch);
  return e.v;
}

const kcache = { r: new Map(), s: new Map(), x: new Map() };
/** Kerning pary znaków (jednostki fontu). */
function kern(fk, a, b) {
  const key = a + b;
  let v = kcache[fk].get(key);
  if (v === undefined) {
    const f = FONTS[fk];
    const ga = f.charToGlyphIndex(a), gb = f.charToGlyphIndex(b);
    try { v = ga && gb ? f.getKerningValue(ga, gb) || 0 : 0; } catch (e) { v = 0; }
    kcache[fk].set(key, v);
  }
  return v;
}

/** Szerokość napisu (px siatki). */
export function width(str, fk = 'r', size = 18, track = 0) {
  let u = 0, n = 0, prev = null;
  for (const ch of String(str)) { u += adv(fk, ch); if (prev !== null && !track) u += kern(fk, prev, ch); prev = ch; n++; }
  return (u / 1000) * size * 2 + track * 2 * n;
}

/** '**pogrubienie**' → [{ text, b }] */
export function parseRich(str) {
  const out = [];
  String(str ?? '').split('**').forEach((part, i) => { if (part) out.push({ text: part, b: i % 2 === 1 }); });
  return out;
}
export const plain = (str) => String(str ?? '').replace(/\*\*/g, '');

/** Spacja niełamliwa po jednoliterowych spójnikach i przyimkach oraz między liczbą a jednostką. */
export function nb(str) {
  return String(str ?? '')
    .replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+(?=\S)/g, '$1$2 ')
    .replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+(?=\S)/g, '$1$2 ')
    .replace(/(\d)\s(mm|cm|ml|mg|g|kg|µg|mmol\/l|mg\/dl|mg\/kg|ppm|N|Ncm|Gy|°C|%|lat|lata|dni|dnia|tyg\.|mies\.|min|s|h)(?=[\s.,;:)]|$)/g, '$1 $2')
    .replace(/([≥≤<>±])\s(\d)/g, '$1 $2');
}

/** Słowa akapitu z szerokościami; znaczniki ** zostają w słowach (stan pogrubienia przechodzi między słowami). */
function words(para, { size, font, bold, track }) {
  const out = [];
  let b = false;
  for (const tok of para.split(' ')) {
    if (tok === '') continue;
    // po łączniku między literami program może złamać wiersz: „endodontyczno-” | „periodontalne”
    // (nie po krótkim przedrostku: „A-delta”, „β-laktam” zostają w całości)
    // adres URL / DOI: miękkie miejsca łamania po „/”, „-”, „_”, „.” (layout wstawia wtedy jawny podział wiersza)
    const isUrl = URL_RE.test(tok.replace(/\*\*/g, ''));
    const pieces = isUrl ? tok.split(/(?<=[/\-_.?&=])(?=[^/\-_.?&=])/u) : tok.split(/(?<=\p{L}{3}-)(?=\p{L})/u);
    pieces.forEach((raw, pi) => {
      let u = 0, n = 0, prev = null, pfk = null;
      raw.split('**').forEach((seg, i) => {
        if (i > 0) b = !b;
        const fk = b ? bold : font;
        for (const ch of seg) { u += adv(fk, ch); if (prev !== null && pfk === fk && !track) u += kern(fk, prev, ch); prev = ch; pfk = fk; n++; }
      });
      out.push({ raw, w: (u / 1000) * size * 2 + track * 2 * n, glue: pi > 0, url: isUrl && pi > 0 });
    });
  }
  return out;
}
const URL_RE = /^(?:\(?)(?:https?:\/\/|www\.|doi\.org\/|doi:)\S{8,}$/i;
/** Czy łamanie wypada wewnątrz adresu URL (program sam by tam nie złamał). */
const urlBreak = (g) => g.lines.some((l, i) => i > 0 && l[0] && l[0].url);
const joinLine = (l) => l.map((x, i) => (i && !x.glue ? ' ' : '') + x.raw).join('');
function greedy(ws, sp, lim) {
  const lines = [];
  let cur = [], lw = 0, extra = 0, maxW = 0;
  for (const wd of ws) {
    const s1 = wd.glue ? 0 : sp;
    if (cur.length && lw + s1 + wd.w > lim) { lines.push(cur); maxW = Math.max(maxW, lw); cur = []; lw = 0; }
    lw += (cur.length ? s1 : 0) + wd.w; cur.push(wd);
    if (cur.length === 1 && wd.w > lim) extra += Math.ceil(wd.w / lim) - 1;
  }
  if (cur.length || !lines.length) { lines.push(cur); maxW = Math.max(maxW, lw); }
  return { lines, n: lines.length + extra, maxW };
}

/**
 * Układ tekstu (ze znacznikami **…**) w zadanej szerokości.
 * Łamanie zostawiamy programowi, gdy wynik jest pewny (ta sama liczba wierszy przy szerokości −7% i +3%).
 * W przypadkach granicznych wstawiamy własne podziały wiersza, żeby PowerPoint i LibreOffice złamały tak samo.
 * balance: true → wiersze wyrównanej długości (tytuły), zawsze z własnymi podziałami.
 * @returns {{lines:number, maxW:number, text:string, explicit:boolean}}
 */
export function layout(str, { size = 18, font = 'r', bold = 'x', w = 1000, track = 0, balance = false, nonb = true } = {}) {
  const src = nonb ? nb(str) : String(str ?? '');
  let lines = 0, maxW = 0, explicit = false, over = false, overWord = '';
  const outParas = [];
  const sp = (adv(font, ' ') / 1000) * size * 2 + track * 2;
  for (const para of src.split('\n')) {
    const ws = words(para, { size, font, bold, track });
    const a = greedy(ws, sp, w * SAFETY), b = greedy(ws, sp, w * UPPER);
    let m = greedy(ws, sp, w * EXPLICIT);
    // krótki przedrostek z łącznikiem: program złamałby po „A-”, więc podziały wiersza wstawiamy sami
    let ex = a.n !== b.n || (a.n > 1 && SHORT_HYPHEN.test(para)) || urlBreak(a) || urlBreak(m);
    const lastW = (g) => g.lines[g.lines.length - 1].reduce((acc, x, i) => acc + x.w + (i && !x.glue ? sp : 0), 0);
    const pick = ex ? m : a;
    if (balance && pick.lines.length >= 2 && pick.n === pick.lines.length) {
      // tytuły: wiersze wyrównanej długości
      const n0 = pick.n;
      let lo = Math.max(...ws.map((x) => x.w)), hi = w * EXPLICIT;
      if (greedy(ws, sp, hi).n <= n0) {
        for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (greedy(ws, sp, mid).n <= n0) hi = mid; else lo = mid; }
        m = greedy(ws, sp, hi); ex = true;
      }
    } else if (pick.lines.length >= 2 && pick.n === pick.lines.length && pick.lines[pick.lines.length - 1].length === 1 && lastW(pick) < 0.2 * pick.maxW) {
      // sierota: pojedyncze krótkie słowo w ostatnim wierszu → lekko zwężamy łamanie, aż dołączy drugie słowo
      for (let f = EXPLICIT - 0.03; f >= 0.6; f -= 0.03) {
        const g = greedy(ws, sp, w * f);
        if (g.n !== pick.n) break;
        if (g.lines[g.lines.length - 1].length >= 2 || lastW(g) >= 0.2 * g.maxW) { m = g; ex = true; break; }
      }
    }
    if (ws.some((x) => x.w > w)) { over = true; overWord = overWord || ws.find((x) => x.w > w).raw.replace(/\*\*/g, ''); }
    const use = ex ? m : a;
    lines += use.n; maxW = Math.max(maxW, use.maxW);
    if (ex) { explicit = true; outParas.push(m.lines.map(joinLine).join('\n')); }
    else outParas.push(para);
  }
  return { lines, maxW, text: outParas.join('\n'), explicit, over, overWord };
}
export const wrap = layout;

/** Wysokość n wierszy (px) przy mnożniku interlinii mult. */
export const lineH = (size, mult = 1) => size * 2 * LH * mult;

/**
 * Dobiera największy rozmiar z listy, przy którym tekst mieści się w w × h (i w maxLines).
 * @returns {{size, lines, h, ok, maxW}}
 */
export function fit(str, { w, h = Infinity, sizes, font = 'r', bold = 'x', lh = 1, maxLines = Infinity, track = 0 }) {
  let r;
  for (const size of sizes) {
    const m = layout(str, { size, font, bold, w, track });
    r = { size, lines: m.lines, h: m.lines * lineH(size, lh), maxW: m.maxW, over: m.over };
    r.ok = r.h <= h + 0.5 && r.lines <= maxLines && !m.over;
    if (r.ok) return r;
  }
  return r;
}

/**
 * Tekst → przebiegi pptxgenjs z pogrubieniami i miękkimi podziałami wiersza.
 * mk(bold) zwraca opcje przebiegu.
 */
/**
 * Krój zastępczy dla znaków spoza Hanken Grotesk (α β ₂ ⅓ …): ustawiany jawnie na tych znakach (osobny przebieg),
 * zamiast zostawiać wybór programowi. Arial jest na Windows i macOS (grecka, indeksy, ułamki); LibreOffice na Linuksie
 * podstawia za niego metrycznie zgodny Liberation Sans. Znaki, których nie ma i w Arialu (np. ⟂), program uzupełni sam.
 */
export const FALLBACK_FONT = 'Arial';
const covered = (ch) => ch.trim() === '' || FONTS.r.charToGlyphIndex(ch) !== 0;
/** Dzieli przebiegi tak, żeby znaki spoza kroju miały fontFace = FALLBACK_FONT (pogrubienie zachowane). */
export function splitRuns(runs) {
  const out = [];
  for (const r of runs) {
    const t = String(r.text ?? '');
    if ([...t].every(covered)) { out.push(r); continue; }
    let cur = '', curCov = null;
    const flush = () => {
      if (!cur) return;
      const o = { ...r.options };
      if (out.length && out[out.length - 1].__src === r) delete o.softBreakBefore;   // podział wiersza tylko przed pierwszym kawałkiem
      if (!curCov) { if (o.fontFace && o.fontFace !== FONT.r) o.bold = true; o.fontFace = FALLBACK_FONT; }
      const piece = { text: cur, options: o };
      Object.defineProperty(piece, '__src', { value: r, enumerable: false });
      out.push(piece); cur = '';
    };
    for (const ch of t) { const cv = covered(ch); if (curCov !== null && cv !== curCov) flush(); curCov = cv; cur += ch; }
    flush();
    if (r.options && r.options.breakLine) { out[out.length - 1].options.breakLine = true; }
  }
  // breakLine tylko na ostatnim kawałku danego przebiegu
  out.forEach((pc, i) => { if (pc.__src && out[i + 1] && out[i + 1].__src === pc.__src) delete pc.options.breakLine; });
  return out;
}

export function toRuns(text, mk) {
  const runs = [];
  let b = false, brk = false;
  String(text).split('**').forEach((seg, i) => {
    if (i > 0) b = !b;
    seg.split('\n').forEach((piece, j) => {
      if (j > 0) brk = true;
      if (piece === '') return;
      const o = mk(b);
      if (brk && runs.length) o.softBreakBefore = true;
      brk = false;
      runs.push({ text: piece, options: o });
    });
  });
  return splitRuns(runs);
}
