// Wzorce „Tekst i liczby”: punkty, punktyKarta, definicja, kolumny2, kolumny3, kafle, liczby,
// tabela, macierz, kryteria, podsumowanie (+ roznicowanie jako odmiana tabeli).
import { K, G, R_CARD, R_TILE, SZ, DOT, DOT_GAP, RAMP, PX, FONT } from './theme.mjs';
import { fit, wrap, layout, toRuns, splitRuns, lineH, width, nb } from './measure.mjs';
import { item } from './canvas.mjs';
import { cardH } from './frame.mjs';

const HEAD_LH = 0.92;

/** Dobiera wspólny rozmiar dla grupy tekstów (każdy we własnej szerokości i wysokości). */
export function fitGroup(texts, { w, h = Infinity, sizes, font = 'r', lh = 1, maxLines = Infinity }) {
  let res;
  for (const size of sizes) {
    const ms = texts.map((t, i) => wrap(t, { size, font, w: Array.isArray(w) ? w[i] : w }));
    const hs = ms.map((m) => m.lines * lineH(size, lh));
    res = { size, hs, lines: ms.map((m) => m.lines), maxH: Math.max(0, ...hs), maxW: Math.max(0, ...ms.map((m) => m.maxW)) };
    res.ok = res.maxH <= h + 0.5 && Math.max(0, ...res.lines) <= maxLines && !ms.some((m) => m.over);
    if (res.ok) return res;
  }
  return res;
}

// ---------- punkty ----------
export function punkty(c, s, B) {
  const items = s.bullets || [];
  let pad = 44, iw = B.w - 2 * pad;
  let f = c.fitList(items, iw, B.h - 2 * pad, { gapMin: 0.5, gapMax: 1.25 });
  if (!f.ok) { pad = 28; iw = B.w - 2 * pad; f = c.fitList(items, iw, B.h - 2 * pad, { sizes: [18], gapMin: 0.22, gapMax: 1 }); }   // gęsta lista
  c.checkList(items, f);
  const H = cardH(f.total + 2 * pad, B.h, 0.7);
  c.card(B.x, B.y, B.w, H);
  // linie między punktami
  let yy = B.y + (H - f.total) / 2;
  f.rows.forEach((r, i) => {
    if (i > 0) c.seg(B.x + pad, yy - f.gap / 2, B.x + B.w - pad, yy - f.gap / 2, { color: K.linie, sw: 0.75 });
    yy += r.h + f.gap;
  });
  c.list(items, B.x + pad, B.y + (H - f.total) / 2, iw, f);
}

// ---------- punkty + ciemna karta ----------
export function punktyKarta(c, s, B) {
  const items = s.bullets || [], card = s.card || { h: '', items: [] };
  const LW = 1040, RW = B.w - LW - 40, pad = 40, rp = 36;
  const f = c.fitList(items, LW - 2 * pad, B.h - 2 * pad, { gapMin: 0.5, gapMax: 1.2 });
  c.checkList(items, f, { max: 5 });
  const hh = fit(nb(card.h), { w: RW - 2 * rp, sizes: SZ.cardHead, font: 'x', lh: HEAD_LH, maxLines: 2 });
  const headH = card.h ? hh.h + 22 : 0;
  const g = c.fitList(card.items || [], RW - 2 * rp, B.h - 2 * rp - headH, { sizes: [20, 19, 18], gapMin: 0.4, gapMax: 0.9 });
  c.checkList(card.items || [], g, { max: 5, maxLines: 3, what: 'punkt karty' });
  const H = cardH(Math.max(f.total + 2 * pad, g.total + headH + 2 * rp), B.h, 0.7);
  c.card(B.x, B.y, LW, H);
  c.list(items, B.x + pad, B.y + pad, LW - 2 * pad, f, { h: H - 2 * pad, valign: 'middle' });
  const rx = B.x + LW + 40;
  c.card(rx, B.y, RW, H, { dark: true });
  if (card.h) c.text(rx + rp, B.y + rp, RW - 2 * rp, hh.h, card.h, { size: hh.size, font: 'x', color: K.krem, lh: HEAD_LH, name: 'Karta: nagłówek' });
  c.list(card.items || [], rx + rp, B.y + rp + headH, RW - 2 * rp, g, { color: K.porostJ, subColor: K.porost, off: K.mech });
}

// ---------- definicja ----------
export function definicja(c, s, B) {
  const parts = s.parts || [];
  const pad = 44, n = Math.max(1, parts.length), DP = 34;
  // układy: składowe w jednym rzędzie, a gdy się nie mieszczą (4 składowe) – siatka 2 × 2
  const grids = n === 4 ? [[4, 1], [2, 2]] : [[n, 1]];
  // wspólne rozmiary: najpierw maleje opis składowych, potem nagłówki, potem definicja, na końcu marginesy kart
  let res = null;
  search: for (const [cols, rows] of grids) {
    const pw = (B.w - (cols - 1) * G) / cols;
    for (const pp of (cols >= 4 ? [28, 22] : [32, 26])) {
      for (const ds of [32, 30, 28, 26, 24]) {
        const d = fit(s.def, { w: B.w - 2 * pad, sizes: [ds], font: 's', lh: 0.95 });
        for (const hs of (cols >= 4 ? [22, 20, 18] : [24, 22, 20])) {
          const hf = fitGroup(parts.map((p) => p.h), { w: pw - 2 * pp, sizes: [hs], font: 'x', lh: HEAD_LH, maxLines: 3 });
          for (const ts of (cols >= 4 ? [20, 19, 18] : [24, 22, 20, 18])) {
            const tg = fitGroup(parts.map((p) => p.t), { w: pw - 2 * pp, sizes: [ts] });
            const cellH = hf.maxH + 14 + tg.maxH + 2 * pp;
            const need = d.h + 2 * DP + G + rows * cellH + (rows - 1) * G;
            const r = { d, hf, ts, need, tH: tg.maxH, cols, rows, pw, pp, cellH, ok: need <= B.h && hf.ok && tg.ok };
            if (!res || r.ok) res = r;
            if (r.ok) break search;
          }
        }
      }
    }
  }
  if (!res.ok) c.warn('definicja i składowe nie mieszczą się – skróć albo podziel');
  if (res.d.lines > 4) c.warn(`definicja ma ${res.d.lines} wiersze – to ma być jedno zdanie`);
  const { hf, pw, pp, cols, rows } = res;
  const spare = Math.max(0, B.h - res.need);
  const dPad = DP + Math.min(30, spare * 0.25);
  const dH = res.d.h + 2 * dPad;
  c.card(B.x, B.y, B.w, dH, { fill: K.szron, stroke: K.szron });
  c.text(B.x + pad, B.y + dPad, B.w - 2 * pad, res.d.h, s.def, { size: res.d.size, font: 's', lh: 0.95, name: 'Definicja' });
  const py = B.y + dH + G;
  const availP = (B.y + B.h - py - (rows - 1) * G) / rows;
  const pH = cardH(res.cellH, availP, 0.66);
  parts.forEach((p, i) => {
    const x = B.x + (i % cols) * (pw + G), y = py + Math.floor(i / cols) * (pH + G);
    c.card(x, y, pw, pH);
    c.text(x + pp, y + pp, pw - 2 * pp, hf.maxH, p.h, { size: hf.size, font: 'x', lh: HEAD_LH, name: 'Składowa: nagłówek' });
    c.text(x + pp, y + pp + hf.maxH + 14, pw - 2 * pp, pH - 2 * pp - hf.maxH - 14, p.t, { size: res.ts, name: 'Składowa: opis' });
  });
}

// ---------- kolumny ----------
function columns(c, cols, B, { sizes, pad }) {
  const n = cols.length, cw = (B.w - (n - 1) * G) / n, iw = cw - 2 * pad;
  const hf = fitGroup(cols.map((k) => k.h || ''), { w: iw, sizes: SZ.cardHead, font: 'x', lh: HEAD_LH, maxLines: 2 });
  if (!hf.ok) c.warn('nagłówek kolumny ma ponad 2 wiersze');
  const headH = hf.maxH + 20;
  // wspólny rozmiar pisma list
  let fs;
  for (const size of sizes) {
    fs = cols.map((k) => c.fitList(k.items || [], iw, B.h - 2 * pad - headH, { sizes: [size], gapMin: 0.4, gapMax: 1.0 }));
    if (fs.every((f) => f.ok)) break;
  }
  cols.forEach((k, i) => c.checkList(k.items || [], fs[i], { max: 6, maxLines: 3, what: `kolumna ${i + 1}, punkt` }));
  const H = cardH(Math.max(...fs.map((f) => f.total)) + headH + 2 * pad, B.h, 0.72);
  cols.forEach((k, i) => {
    const x = B.x + i * (cw + G), dark = !!k.dark;
    c.card(x, B.y, cw, H, { dark });
    c.text(x + pad, B.y + pad, iw, hf.maxH, k.h || '', { size: hf.size, font: 'x', lh: HEAD_LH, color: dark ? K.krem : K.butelka, name: 'Kolumna: nagłówek' });
    c.seg(x + pad, B.y + pad + hf.maxH + 10, x + cw - pad, B.y + pad + hf.maxH + 10, { color: dark ? K.kartaCB : K.linie, sw: 0.75 });
    c.list(k.items || [], x + pad, B.y + pad + headH + 6, iw, fs[i], dark ? { color: K.porostJ, subColor: K.porost, off: K.mech } : {});
  });
}
export const kolumny2 = (c, s, B) => columns(c, [s.left || {}, s.right || {}], B, { sizes: [22, 20, 18], pad: 40 });
export const kolumny3 = (c, s, B) => columns(c, s.cols || [], B, { sizes: [20, 19, 18], pad: 32 });

// ---------- kafle ----------
export function kafle(c, s, B) {
  const tiles = s.tiles || [], n = tiles.length;
  if (n < 2 || n > 8) c.warn(`kafle: ${n} elementów (zakres 4–8)`);
  const cols = n <= 3 ? n : n === 4 ? 2 : n <= 6 ? 3 : 4, rows = Math.ceil(n / cols);
  const tw = (B.w - (cols - 1) * G) / cols, pad = 30, iw = tw - 2 * pad;
  const hf = fitGroup(tiles.map((t) => t.h), { w: iw - 30, sizes: SZ.cardHead, font: 'x', lh: HEAD_LH, maxLines: 2 });
  if (!hf.ok) c.warn('nagłówek kafla ma ponad 2 wiersze');
  const availT = (B.h - (rows - 1) * G) / rows - 2 * pad - hf.maxH - 10;
  const tf = fitGroup(tiles.map((t) => t.t || ''), { w: iw, h: availT, sizes: [20, 19, 18] });
  if (!tf.ok) c.warn('opis kafla nie mieści się przy 18 pt – skróć');
  const need = 2 * pad + hf.maxH + 10 + tf.maxH;
  const th = Math.min((B.h - (rows - 1) * G) / rows, Math.max(need, need / (rows === 1 ? 0.5 : 0.7)));
  tiles.forEach((t, i) => {
    const x = B.x + (i % cols) * (tw + G), y = B.y + Math.floor(i / cols) * (th + G);
    c.card(x, y, tw, th, { r: R_TILE, name: 'Kafel' });
    if (t.dot) c.dot(x + tw - 28, y + 28, true);
    c.text(x + pad, y + pad, iw - 30, hf.maxH, t.h, { size: hf.size, font: 'x', lh: HEAD_LH, name: 'Kafel: nagłówek' });
    c.text(x + pad, y + pad + hf.maxH + 10, iw, th - 2 * pad - hf.maxH - 10, t.t || '', { size: tf.size, name: 'Kafel: opis' });
  });
}

// ---------- liczby ----------
export function liczby(c, s, B) {
  const nums = s.nums || [], n = nums.length || 1;
  if (n < 2 || n > 4) c.warn(`liczby: ${nums.length} kafli (zakres 3–4)`);
  const tw = (B.w - (n - 1) * G) / n, pad = 40, iw = tw - 2 * pad;
  const US = 24;
  const inlineW = (q, size) => width(nb(q.n), 'x', size, -1) + (q.u ? 14 + width(nb(q.u), 's', US) : 0);
  // liczba i jednostka w jednym wierszu; gdy się nie mieszczą przy 42 pt, jednostka schodzi pod liczbę
  let ns = 42, stack = false;
  const sizes = [60, 54, 48, 42];
  const pick = (fn) => sizes.find((size) => nums.every((q) => fn(q, size) <= iw * 0.97));
  ns = pick(inlineW);
  if (!ns) { stack = true; ns = pick((q, size) => width(nb(q.n), 'x', size, -1)) || 42; }
  if (nums.some((q) => width(nb(q.n), 'x', ns, -1) > iw)) c.warn('liczba nie mieści się w kaflu przy 42 pt – skróć zapis');
  const numH = lineH(ns, 0.85) + (stack && nums.some((q) => q.u) ? lineH(US) : 0);
  const tf = fitGroup(nums.map((q) => q.t || ''), { w: iw, h: B.h - 2 * pad - numH - 44, sizes: [22, 20, 18] });
  if (!tf.ok) c.warn('opis liczby nie mieści się przy 18 pt – skróć');
  const need = 2 * pad + numH + 44 + tf.maxH;
  const H = cardH(need, B.h, 0.66);
  nums.forEach((q, i) => {
    const x = B.x + i * (tw + G);
    c.card(x, B.y, tw, H, { name: 'Kafel liczby' });
    if (q.dot) c.dot(x + tw - 34, B.y + 34, true);
    const runs = [{ text: nb(q.n), options: { fontFace: FONT.x, fontSize: ns, charSpacing: -1, color: K.butelka, lang: 'pl-PL' } }];
    if (q.u && !stack) runs.push({ text: '\u00A0' + nb(q.u), options: { fontFace: FONT.s, fontSize: US, color: K.las, lang: 'pl-PL' } });
    c.s.addText(splitRuns(runs), { x: (x + pad) * PX, y: (B.y + pad) * PX, w: iw * PX, h: lineH(ns, 0.85) * PX, margin: 0, isTextBox: true, valign: 'bottom', lineSpacingMultiple: 0.85, wrap: false, objectName: c.name('Liczba') });
    if (q.u && stack) c.text(x + pad, B.y + pad + lineH(ns, 0.85), iw, lineH(US), q.u, { size: US, font: 's', color: K.las, wrap: false, name: 'Jednostka' });
    const ly = B.y + pad + numH + 22;
    c.seg(x + pad, ly, x + tw - pad, ly, { color: K.mgla, sw: 1 });
    c.text(x + pad, ly + 22, iw, H - (ly + 22 - B.y) - pad, q.t || '', { size: tf.size, color: K.butelka, name: 'Liczba: opis' });
  });
}

// ---------- tabela / różnicowanie ----------
function drawTable(c, s, B, { darkHead = false, keyRow = null, footNote = null } = {}) {
  const head = s.head || [], rows = s.rows || [];
  const nc = Math.max(head.length, ...rows.map((r) => r.length));
  if (rows.length > 7) c.warn(`tabela ma ${rows.length} wierszy (limit 7) – podziel na dwa slajdy`);
  if (nc > 5) c.warn(`tabela ma ${nc} kolumn (limit 5)`);
  let colW = (s.colW && s.colW.length === nc) ? s.colW : Array(nc).fill(1 / nc);
  const sumW = colW.reduce((a, b) => a + b, 0);
  colW = colW.map((v) => v / sumW);
  const dots = new Set(s.dots || []), hl = new Set(s.hl || []);
  const anyDot = dots.size > 0;
  const padX = 22, dotPad = anyDot ? DOT + 16 : 0;
  const cwPx = colW.map((v) => v * B.w);
  const cellW = (ci) => cwPx[ci] - 2 * padX - (ci === 0 ? dotPad : 0);
  const availH = B.h - (footNote ? 46 : 0);
  let lay;
  outer: for (const size of SZ.cell) {
    for (const padY of [20, 16, 13, 10, 8]) {
      const hH = Math.max(...head.map((h, ci) => wrap(nb(h), { size, font: 's', w: cellW(ci) }).lines)) * lineH(size) + 2 * Math.min(padY, 14);
      const rH = rows.map((r, ri) => Math.max(...r.map((t, ci) => wrap(t, { size, font: ci === 0 || keyRow === ri ? 's' : 'r', w: cellW(ci) }).lines)) * lineH(size) + 2 * padY);
      const total = hH + rH.reduce((a, b) => a + b, 0);
      const over = [head, ...rows].some((r, k) => r.some((t, ci) => wrap(t, { size, font: k === 0 || ci === 0 ? 's' : 'r', w: cellW(ci) }).over));
      lay = { size, padY, hH, rH, total, ok: total <= availH + 0.5 && !over };
      if (lay.ok) break outer;
    }
  }
  if (lay.total > availH + 0.5) c.warn(`tabela nie mieści się przy ${lay.size} pt – skróć komórki albo podziel na dwa slajdy`);
  // wolne miejsce: powiększ wiersze (do 26 px dodatkowo na wiersz)
  const extra = Math.max(0, Math.min(36, (availH - lay.total) / (rows.length + 1)));
  lay.hH += Math.min(extra, 12); lay.rH = lay.rH.map((v) => v + extra);
  const H = lay.hH + lay.rH.reduce((a, b) => a + b, 0);
  const x = B.x, y = B.y, w = B.w;
  c.card(x, y, w, H, { name: 'Karta tabeli' });
  c.topRound(x + 0.75, y + 0.75, w - 1.5, lay.hH, R_CARD - 1, { fill: darkHead ? K.butelka : K.szron, name: 'Nagłówek tabeli' });
  // tła wierszy wyróżnionych
  let ry = y + lay.hH;
  rows.forEach((r, ri) => {
    const isKey = keyRow === ri, isHl = hl.has(ri);
    if (isKey || isHl) {
      const fill = isKey ? K.cieple : K.wyr;
      if (ri === rows.length - 1) {
        const rr = R_CARD - 1, bx = x + 0.75, bw = w - 1.5, bh = lay.rH[ri] - 0.75;
        c.shape([[bx, ry], [bx + bw, ry], [bx + bw, ry + bh - rr], { x: bx + bw - rr, y: ry + bh, r: rr, st: 0, sw: 90 }, [bx + rr, ry + bh], { x: bx, y: ry + bh - rr, r: rr, st: 90, sw: 90 }], { fill, name: 'Wiersz wyróżniony' });
      } else c.rect(x + 0.75, ry, w - 1.5, lay.rH[ri], { fill, name: 'Wiersz wyróżniony' });
    }
    ry += lay.rH[ri];
  });
  // tabela natywna (bez wypełnień; linie poziome między wierszami)
  const none = { type: 'none' }, lin = { type: 'solid', pt: 0.75, color: K.linie };
  const mk = (t, ci, o) => {
    const L = layout(t, { size: lay.size, font: o.fk, w: cellW(ci) });
    if (L.over) c.warn(`tabela: słowo „${L.overWord}” nie mieści się w kolumnie ${ci + 1} – poszerz kolumnę (colW) albo skróć`);
    const runs = toRuns(L.text, (b) => ({ fontFace: FONT[b ? 'x' : o.fk], fontSize: lay.size, color: o.color, lang: 'pl-PL' }));
    return {
      text: runs.length ? runs : [{ text: '', options: { fontFace: FONT[o.fk], fontSize: lay.size, lang: 'pl-PL' } }],
      options: { align: ci === 0 ? 'left' : (s.align || 'left'), valign: 'middle', border: [none, none, o.last ? none : lin, none], margin: [2, padX / 2, 2, (padX + (ci === 0 ? dotPad : 0)) / 2] },
    };
  };
  const pad = (r) => { const a = r.slice(); while (a.length < nc) a.push(''); return a; };
  const data = [pad(head).map((h, ci) => { return mk(h, ci, { fk: 's', color: darkHead ? K.krem : K.butelka, last: true }); })];
  rows.forEach((r, ri) => data.push(pad(r).map((t, ci) => mk(t, ci, { fk: ci === 0 || keyRow === ri ? 's' : 'r', color: K.butelka, last: ri === rows.length - 1 }))));
  c.s.addTable(data, { x: x * PX, y: y * PX, w: w * PX, colW: cwPx.map((v) => v * PX), rowH: [lay.hH, ...lay.rH].map((v) => v * PX), fontFace: FONT.r, fontSize: lay.size, color: K.butelka, autoPage: false, objectName: c.name('Tabela') });
  // złote kropki
  ry = y + lay.hH;
  rows.forEach((r, ri) => { if (dots.has(ri)) c.dot(x + padX + DOT / 2, ry + lay.rH[ri] / 2, true); ry += lay.rH[ri]; });
  if (footNote) {
    const fy = y + H + 16;
    c.rect(x + 2, fy + 5, 26, 26, { fill: K.cieple, stroke: K.ciepleB, r: 6, name: 'Legenda: pole' });
    c.text(x + 40, fy, w - 40, 36, footNote, { size: 16, color: K.las, valign: 'middle', name: 'Legenda' });
  }
}
export const tabela = (c, s, B) => drawTable(c, s, B);
export const roznicowanie = (c, s, B) => drawTable(c, s, B, { darkHead: true, keyRow: Number.isInteger(s.keyRow) ? s.keyRow : null, footNote: Number.isInteger(s.keyRow) ? (s.keyNote || 'cecha rozstrzygająca') : null });

// ---------- macierz ----------
const LVL = [K.biel, K.szron, K.mgla, K.porost, K.zielen];
export function macierz(c, s, B) {
  const colsH = s.colsH || [], rowsH = s.rowsH || [], cells = s.cells || [];
  const nc = colsH.length, nr = rowsH.length, gap = 10, CP = 12, VP = 10;   // CP, VP: wewnętrzne marginesy pola
  const ayW = s.axisY ? 52 : 0, axH = s.axisX ? 40 : 0;
  const cell = (i, j) => { const q = cells[i]?.[j]; return { t: typeof q === 'string' ? q : q?.t || '', lvl: Math.max(0, Math.min(4, (typeof q === 'object' && q?.lvl) || 0)), dot: typeof q === 'object' && q?.dot }; };
  // kandydaci na szerokość kolumny nagłówków wierszy: nagłówki w 1 wierszu (≤ 340 px) albo w 2 wierszach (20 / 18 pt)
  const minW2 = (sz) => { for (let w = 120; w <= 340; w += 8) if (rowsH.every((t) => { const m = wrap(t, { size: sz, font: 'x', w }); return m.lines <= 2 && !m.over; })) return w; return 340; };
  const w1 = Math.min(340, Math.max(66, ...rowsH.map((t) => wrap(t, { size: 20, font: 'x', w: 2000 }).maxW / 0.93 + 4)));
  const cands = [...new Set([w1, minW2(20), minW2(18)].map(Math.round))].filter((w) => w <= Math.round(w1)).sort((x, y) => y - x);
  /** Układ przy danej szerokości nagłówków: największe pismo pól, przy którym wiersze (wysokość wg treści) mieszczą się w pionie. */
  const plan = (hw) => {
    const rhW = hw + 24, gw = B.w - ayW - rhW, cw = (gw - (nc - 1) * gap) / nc;
    const chf = fitGroup(colsH, { w: cw - 16, sizes: [20, 18, 16], font: 'x', lh: HEAD_LH, maxLines: 2 });
    const chH = chf.maxH + 16, gh = B.h - axH - chH;
    let res = null;
    for (const size of [20, 18, 17, 16]) {
      const hsize = [20, 18, 16].find((z) => rowsH.every((t) => { const m = wrap(t, { size: z, font: 'x', w: hw }); return !m.over && m.lines <= 3; })) || 16;
      const need = rowsH.map((t, i) => {
        let m = wrap(t, { size: hsize, font: 'x', w: hw }).lines * lineH(hsize, HEAD_LH) + 8, over = false;
        for (let j = 0; j < nc; j++) { const q = cell(i, j); const L = wrap(q.t, { size, font: q.lvl >= 3 ? 's' : 'r', w: cw - 2 * CP }); over = over || L.over; m = Math.max(m, L.lines * lineH(size) + 2 * VP); }
        return { h: Math.max(52, m), over };
      });
      const sum = need.reduce((x, y) => x + y.h, 0) + (nr - 1) * gap;
      res = { hw, rhW, cw, chf, chH, gh, size, hsize, need: need.map((q) => q.h), sum, ok: sum <= gh + 0.5 && !need.some((q) => q.over) };
      if (res.ok) return res;
    }
    return res;
  };
  let P = null;
  for (const hw of cands) { const q = plan(hw); if (!P || (q.ok && (!P.ok || q.size > P.size))) P = q; }
  const { rhW, cw, chf, chH, gh, size, hsize } = P;
  let rhs;
  if (P.ok) { const extra = (gh - P.sum) / nr; rhs = P.need.map((v) => v + extra); }
  else { c.warn('tekst pola macierzy nie mieści się przy 16 pt – skróć'); const k = (gh - (nr - 1) * gap) / P.need.reduce((x, y) => x + y, 0); rhs = P.need.map((v) => v * k); }
  const gx = B.x + ayW + rhW, gw = B.w - ayW - rhW, gy = B.y + axH + chH;
  if (s.axisX) { c.caps(gx, B.y, gw, s.axisX, { align: 'center', h: 34 }); }
  if (s.axisY) c.text(B.x + 14 - gh / 2, gy + gh / 2 - 18, gh, 36, String(s.axisY).toLocaleUpperCase('pl'), { size: SZ.label, font: 's', color: K.las, track: 1.2, align: 'center', valign: 'middle', rotate: 270, nonb: false, name: 'Oś Y' });
  colsH.forEach((t, j) => c.text(gx + j * (cw + gap), B.y + axH, cw, chH - 8, t, { size: chf.size, font: 'x', lh: HEAD_LH, align: 'center', valign: 'bottom', name: 'Nagłówek kolumny' }));
  let y = gy;
  rowsH.forEach((t, i) => {
    const rh = rhs[i];
    c.text(B.x + ayW, y, rhW - 24, rh, t, { size: hsize, font: 'x', lh: HEAD_LH, valign: 'middle', name: 'Nagłówek wiersza' });
    for (let j = 0; j < nc; j++) {
      const q = cell(i, j);
      const x = gx + j * (cw + gap);
      c.rect(x, y, cw, rh, { fill: LVL[q.lvl], stroke: q.lvl === 0 ? K.mgla : LVL[q.lvl], r: R_TILE, name: 'Pole macierzy' });
      if (q.dot) c.dot(x + 6, y + 6, true);
      c.text(x + CP, y + 6, cw - 2 * CP, rh - 12, q.t, { size, font: q.lvl >= 3 ? 's' : 'r', color: q.lvl === 4 ? K.krem : K.butelka, align: 'center', valign: 'middle', name: 'Pole macierzy: tekst' });
    }
    y += rh + gap;
  });
}

// ---------- kryteria ----------
export function kryteria(c, s, B) {
  const items = s.items || [];
  // pole reguły: szerokość z treści reguły („wszystkie”, „co najmniej 2 z 4”, „każdy, bez wyjątku”) i etykiety „spełnione”;
  // reguła łamie się najwyżej na 2 wiersze (3 – WARN); kolumna łącznika (MW) rośnie kosztem kart, łączniki ≥ 46 px z każdej strony
  const rule = s.rule || 'wszystkie', LBL = 'spełnione';
  const ruleW = width(nb(rule), 'x', 18), longW = Math.max(...nb(rule).split(' ').map((w) => width(w, 'x', 18)));
  const minIn = Math.max(width(LBL, 'r', 16), longW) / 0.93 + 4;
  const inner = Math.min(330, ruleW / 0.93 + 4 <= 236 ? Math.max(minIn, ruleW / 0.93 + 4) : Math.max(minIn, 200));
  const rw = inner + 28;
  const MW = Math.max(270, rw + 92), extra = MW - 270;
  const LW = 880 - Math.round(extra * 0.55), RW = B.w - LW - MW, pad = 40;
  const capH = 36 + 14;
  const f = c.fitList(items, LW - 2 * pad, B.h - 2 * pad - capH, { sizes: [22, 20, 18], gapMin: 0.5, gapMax: 1.1 });
  c.checkList(items, f, { max: 6 });
  const rf = fit(nb(s.result), { w: RW - 2 * 36, h: B.h - 2 * 36 - capH, sizes: [26, 24, 22, 20, 18], font: 's' });
  if (!rf.ok) c.warn('wniosek z kryteriów nie mieści się – skróć');
  const H = cardH(Math.max(f.total + capH + 2 * pad, rf.h + capH + 2 * 36), B.h, 0.72);
  c.card(B.x, B.y, LW, H);
  c.caps(B.x + pad, B.y + pad - 4, LW - 2 * pad, 'Kryteria');
  c.list(items, B.x + pad, B.y + pad + capH, LW - 2 * pad, f, { h: H - 2 * pad - capH, valign: 'middle' });
  // reguła: pole na łączniku między kryteriami a rozpoznaniem
  const my = B.y + H / 2, mx = B.x + LW, rx = mx + MW;
  const rl = wrap(rule, { size: 18, font: 'x', w: inner });
  if (rl.lines > 2 || rl.over) c.warn(`reguła „${rule}” ma ponad 2 wiersze albo zbyt długie słowo – skróć (np. „co najmniej 2 z 4”)`);
  const rh = rl.lines * lineH(18, 0.95) + 62;
  const cx0 = mx + (MW - rw) / 2;
  c.seg(mx + 8, my, cx0 - 6, my, {});
  c.seg(cx0 + rw + 6, my, rx - 8, my, { arrow: true });
  c.rect(cx0, my - rh / 2, rw, rh, { fill: K.szron, stroke: K.mech, sw: 1, r: R_TILE, name: 'Reguła' });
  c.text(cx0, my - rh / 2 + 10, rw, 32, LBL, { size: 16, color: K.las, align: 'center', valign: 'middle', wrap: false, name: 'Reguła: etykieta' });
  c.text(cx0 + 14, my - rh / 2 + 44, inner, rl.lines * lineH(18, 0.95), rule, { size: 18, font: 'x', lh: 0.95, align: 'center', name: 'Reguła: warunek' });
  c.card(rx, B.y, RW, H, { dark: true });
  c.caps(rx + 36, B.y + pad - 4, RW - 72, s.resultLabel || 'Rozpoznanie', { color: K.porost });
  c.text(rx + 36, B.y + pad + capH, RW - 72, H - 2 * pad - capH, s.result, { size: rf.size, font: 's', color: K.krem, valign: 'middle', name: 'Wniosek' });
}

// ---------- podsumowanie ----------
export function podsumowanie(c, s, B) {
  const pts = (s.points || []).map(item);
  const items = [...pts.filter((p) => p.dot), ...pts.filter((p) => !p.dot)];   // punkty z kropką na górze
  const pad = 48, iw = B.w - 2 * pad;
  const f = c.fitList(items, iw, B.h - 2 * pad, { sizes: [24, 22, 20, 18], gapMin: 0.4, gapMax: 1.1 });
  c.checkList(items, f, { max: 6, what: 'twierdzenie' });
  if (items.length < 4) c.warn(`podsumowanie ma ${items.length} twierdzenia (zakres 4–6)`);
  const H = cardH(f.total + 2 * pad, B.h, 0.72);
  c.card(B.x, B.y, B.w, H, { dark: true });
  let yy = B.y + (H - f.total) / 2;
  f.rows.forEach((r, i) => {
    if (i > 0) c.seg(B.x + pad, yy - f.gap / 2, B.x + B.w - pad, yy - f.gap / 2, { color: K.kartaCB, sw: 0.75 });
    yy += r.h + f.gap;
  });
  c.list(items, B.x + pad, B.y + (H - f.total) / 2, iw, f, { color: K.krem, subColor: K.porostJ, off: K.mech });
}
