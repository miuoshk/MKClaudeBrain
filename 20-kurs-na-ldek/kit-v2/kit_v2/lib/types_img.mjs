// Wzorce „Obraz”: rycina, rycinaSzeroka, ryciny2, atlas, rycinaOznaczenia, rtg.
import { K, G, R_CARD, R_TILE, SZ } from './theme.mjs';
import { fit, wrap, lineH, width, nb } from './measure.mjs';
import { cardH } from './frame.mjs';
import { fitGroup } from './types_text.mjs';

const CAP_GAP = 10;
/** Największa skala (px siatki na px obrazu), przy której rycina ma jeszcze 150 px/cal (próg WARN w canvas.image). */
const MAX_K = 144 / 150 - 0.005;
/** Wysokość podpisu źródła w zadanej szerokości (0, gdy brak). */
const capHeight = (t, w) => (t ? fit(t, { w, sizes: [SZ.caption, 12], maxLines: 3 }).h : 0);

/**
 * Kolumna ryciny: obraz możliwie na pełną wysokość pola (minus podpis źródła), szerokość z proporcji obrazu (≤ maxW).
 * Kolumna może być szersza niż obraz pionowy, żeby podpis źródła zmieścił się w 1 wierszu (do 34% pola);
 * dłuższy podpis łamie się na 2 wiersze i zabiera obrazowi tylko tę wysokość.
 * @returns {{ iw, ih, colW, capH }}
 */
function figColumn(c, s, B, im, maxW, wideCap = true) {
  const capOne = s.caption ? width(nb(s.caption), 'r', SZ.caption) / 0.93 + 4 : 0;
  let capH = s.caption ? lineH(SZ.caption) : 0, iw = maxW, ih = B.h - (capH ? capH + CAP_GAP : 0), colW = maxW;
  for (let pass = 0; pass < 3; pass++) {
    const availH = B.h - (capH ? capH + CAP_GAP : 0);
    if (im) { const k = Math.min(maxW / im.w, availH / im.h, MAX_K); iw = im.w * k; ih = im.h * k; } else { iw = maxW; ih = availH; }
    colW = Math.min(maxW, Math.max(iw, Math.min(capOne, wideCap ? B.w * 0.34 : 0)));
    // poszerzenie ma sens tylko wtedy, gdy podpis traci wiersz; inaczej kolumna = obraz (karta obok szersza)
    if (colW > iw + 1 && capHeight(s.caption, colW) >= capHeight(s.caption, iw) - 0.5) colW = iw;
    const h2 = capHeight(s.caption, colW);
    if (Math.abs(h2 - capH) < 0.5) break;
    capH = h2;
  }
  if (im && iw < B.w * 0.15 && wideCap) c.warn('rycina zajmuje mniej niż 15% szerokości pola – obraz bardzo wąski; rozważ inny kadr albo wzorzec');
  return { iw, ih, colW, capH };
}

/**
 * Rycina z podpisem przy krawędzi pola i karta obok; wspólne dla „rycina” i „przypadek”.
 * drawCard(x, y, w, h) rysuje zawartość karty; needCard(w) zwraca potrzebną wysokość karty.
 */
export function figureAndCard(c, s, B, { side = 'left', maxFrac = 0.6, needCard, drawCard, dark = false }) {
  const gap = 40, maxW = B.w * maxFrac;
  const im = c.imgInfo(s.img);
  let F = figColumn(c, s, B, im, maxW);
  if (F.colW > F.iw + 1) {
    // kolumna poszerzona dla podpisu: sprawdzamy (bez ostrzeżeń), czy karta obok nadal się mieści; jeśli nie – kolumna = obraz
    const w0 = c.warn; c.warn = () => {};
    const tooTall = needCard(B.w - F.colW - gap) > B.h + 0.5;
    if (tooTall) F = figColumn(c, s, B, im, maxW, false);
    c.warn = w0;
  }
  const { iw, ih, colW } = F;
  const colX = side === 'left' ? B.x : B.x + B.w - colW;
  const ix = side === 'left' ? colX : colX + colW - iw;
  const box = c.image(s.img, ix, B.y, iw, ih, { info: im, ax: 'l', ay: 't', alt: s.alt || s.title });
  if (s.caption) c.caption(colX, B.y + ih + CAP_GAP, colW, s.caption, { align: side === 'left' || colW <= iw + 1 ? 'left' : 'right' });
  const cw = B.w - colW - gap, cx = side === 'left' ? B.x + colW + gap : B.x;
  const need = needCard(cw);
  const H = Math.min(B.h, Math.max(need, ih >= B.h * 0.6 ? ih : cardH(need, B.h)));
  c.card(cx, B.y, cw, H, { dark });
  drawCard(cx, B.y, cw, H);
  return { img: box, card: { x: cx, y: B.y, w: cw, h: H } };
}

export function rycina(c, s, B) {
  const items = s.bullets || [], pad = 38;
  let f;
  // rycina pozioma (schemat, wykres): więcej szerokości dla obrazu, jeśli lista nadal mieści się w karcie
  let maxFrac = 0.6;
  const im0 = c.imgInfo(s.img);
  if (im0 && im0.w / im0.h >= 1.4) {
    for (const mf of [0.7, 0.66]) {
      const w0 = c.warn; c.warn = () => {};
      const cw = B.w * (1 - mf) - 40;
      const ff = c.fitList(items, cw - 2 * 38, B.h - 2 * 38, { sizes: [22, 20, 19, 18], gapMin: 0.45, gapMax: 1.1 });
      c.warn = w0;
      if (ff.ok && ff.size >= 19 && ff.rows.every((r) => r.lines <= 3) && ff.total + 76 <= B.h) { maxFrac = mf; break; }
    }
  }
  figureAndCard(c, s, B, {
    side: s.side === 'right' ? 'right' : 'left', maxFrac,
    needCard: (cw) => { f = c.fitList(items, cw - 2 * pad, B.h - 2 * pad, { sizes: [22, 20, 19, 18], gapMin: 0.45, gapMax: 1.1 }); c.checkList(items, f, { max: 5, maxLines: 3 }); return f.total + 2 * pad; },
    drawCard: (x, y, w, h) => c.list(items, x + pad, y + pad, w - 2 * pad, f, { h: h - 2 * pad, valign: 'middle' }),
  });
}

export function rycinaSzeroka(c, s, B) {
  const lf = s.lead ? fit(s.lead, { w: B.w, sizes: [22, 20, 18], maxLines: 2 }) : null;
  if (lf && !lf.ok) c.warn('zdanie pod ryciną ma ponad 2 wiersze');
  const leadH = lf ? lf.h + 18 : 0;
  const im = c.imgInfo(s.img);
  const capH0 = s.caption ? capHeight(s.caption, B.w) + CAP_GAP : 0;   // podpis na pełną szerokość pola (do 2 wierszy)
  const availH = B.h - leadH - capH0;
  let iw = B.w, ih = availH;
  if (im) {
    const kFit = Math.min(B.w / im.w, availH / im.h), k = Math.min(kFit, MAX_K);   // nie powiększamy poniżej 150 px/cal
    iw = im.w * k; ih = im.h * k;
    if (iw < B.w * 0.5 && k === kFit && ih < availH - 1) c.warn('rycinaSzeroka: obraz zajmuje mniej niż połowę szerokości – użyj wzorca „rycina”');
  }
  const ix = B.x + (B.w - iw) / 2;
  c.image(s.img, ix, B.y, iw, ih, { info: im, ax: 'c', ay: 't', alt: s.alt || s.title });
  let y = B.y + ih + CAP_GAP;
  if (s.caption) {
    const narrow = iw < B.w - 1;   // obraz węższy niż pole: podpis wyśrodkowany pod obrazem, na szerokość pola
    y += c.caption(B.x, y, B.w, s.caption, { align: narrow ? 'center' : 'left' }) + 4;
  }
  if (lf) c.text(B.x, y + 10, B.w, lf.h, s.lead, { size: lf.size, name: 'Zdanie pod ryciną' });
}

/**
 * Dwie ryciny obok siebie: szerokość dzielona proporcjonalnie do proporcji obrazów, tak że obie mają tę samą wysokość
 * i razem wypełniają szerokość pola. Kolumna ma co najmniej MIN_COL szerokości (nagłówek i opis); gdy wysokość pola
 * ogranicza ryciny, wolna szerokość idzie na tekst (mniej wierszy opisu = wyższe ryciny).
 */
export function ryciny2(c, s, B) {
  const imgs = (s.imgs || []).slice(0, 2);
  if (imgs.length !== 2) c.warn('ryciny2 wymaga dokładnie dwóch obrazów');
  const infos = imgs.map((q) => c.imgInfo(q.img));
  const asp = infos.map((im) => (im ? im.w / im.h : 4 / 3));
  const MIN_COL = Math.round(B.w * 0.3), gap = 48;
  const hRes = Math.min(...infos.map((im) => (im ? im.h * MAX_K : Infinity)));   // nie powiększamy poniżej 150 px/cal
  const lay = (h, tsz = [20, 19, 18]) => {
    const iw = asp.map((a) => h * a);
    const base = iw.map((v) => Math.max(v, MIN_COL));
    const slack = B.w - gap - base.reduce((x, y) => x + y, 0);
    const cw = base.map((v) => v + Math.max(0, slack) / base.length);
    const hf = fitGroup(imgs.map((q) => q.h || ''), { w: cw, sizes: SZ.cardHead, font: 'x', lh: 0.92, maxLines: 2 });
    const tf = fitGroup(imgs.map((q) => q.t || ''), { w: cw, sizes: tsz, maxLines: 3 });
    const headH = imgs.some((q) => q.h) ? hf.maxH + 14 : 0;
    const tH = imgs.some((q) => q.t) ? tf.maxH + 12 : 0;
    const capH = imgs.some((q) => q.caption) ? Math.max(...imgs.map((q, i) => capHeight(q.caption, cw[i]))) + CAP_GAP : 0;
    const need = headH + h + capH + tH;
    return { h, iw, cw, slack, hf, tf, headH, tH, capH, need, ok: slack >= -0.5 && need <= B.h + 0.5 };
  };
  // największa wysokość rycin dla pisma opisu 20, 19 i 18 pt; mniejsze pismo tylko, gdy ryciny rosną o ponad 8%
  let L = null;
  for (const tsz of [[20, 19, 18], [19, 18], [18]]) {
    let lo = Math.min(60, hRes), hi = Math.min(B.h, hRes);
    for (let k = 0; k < 30; k++) { const mid = (lo + hi) / 2; if (lay(mid, tsz).ok) lo = mid; else hi = mid; }
    if (lay(hi, tsz).ok) lo = hi;
    const cand = lay(lo, tsz);
    if (!L || (cand.ok && (!L.ok || cand.h > L.h * 1.08))) L = cand;
  }
  if (!L.ok) c.warn('ryciny2: ryciny z opisami nie mieszczą się w polu – skróć opisy');
  if (!L.tf.ok) c.warn('opis pod ryciną ma ponad 3 wiersze');
  if (!L.hf.ok) c.warn('nagłówek ryciny ma ponad 2 wiersze');
  const total = L.cw[0] + L.cw[1] + gap;
  const y0 = B.y + Math.max(0, (B.h - L.need) / 2) * 0.85;
  let x = B.x + (B.w - total) / 2;
  imgs.forEach((q, i) => {
    const w = L.cw[i];
    if (q.h) c.text(x, y0, w, L.hf.maxH, q.h, { size: L.hf.size, font: 'x', lh: 0.92, valign: 'bottom', name: 'Rycina: nagłówek' });
    c.image(q.img, x, y0 + L.headH, L.iw[i], L.h, { info: infos[i], ax: 'l', ay: 't', alt: q.h || s.title });
    let y = y0 + L.headH + L.h + CAP_GAP;
    if (q.caption) c.caption(x, y, w, q.caption);
    y += L.capH ? L.capH - CAP_GAP + 6 : 0;
    if (q.t) c.text(x, y, w, L.tf.maxH, q.t, { size: L.tf.size, name: 'Rycina: opis' });
    x += w + gap;
  });
}

/**
 * Atlas: rzędy „wyjustowane” – w rzędzie wszystkie obrazy mają tę samą wysokość, a szerokości wynikają z proporcji,
 * więc obraz szeroki nie zmniejsza sąsiadów do swojej wysokości. Podział na rzędy (1–3, liczby obrazów w rzędach
 * możliwie równe) wybierany tak, żeby łączna powierzchnia obrazów w polu treści była największa.
 * Podpis pod każdym obrazem w szerokości obrazu (komórka poszerza się dla podpisu wąskiego obrazu);
 * dwuwierszowy podpis zabiera rzędowi tylko jeden dodatkowy wiersz.
 */
export function atlas(c, s, B) {
  const imgs = s.imgs || [], n = imgs.length;
  if (n < 2 || n > 6) c.warn(`atlas: ${n} obrazów (zakres 4–6)`);
  const infos = imgs.map((q) => c.imgInfo(q.img));
  const asp = infos.map((im) => (im ? im.w / im.h : 4 / 3));
  const capH = s.caption ? capHeight(s.caption, B.w / 2) + 12 : 0;   // podpis źródła od lewej krawędzi siatki do prawej krawędzi pola
  const availH = B.h - capH, rowGap = 22, colGap = 28, LAB_GAP = 8;
  const texts = imgs.map((q) => q.t || '');
  /** Najmniejsza szerokość, w której podpis mieści się w 2 wierszach przy danym rozmiarze. */
  const minLabW = (t, size) => {
    if (!t) return 0;
    let lo = 40, hi = Math.max(60, width(nb(t), 's', size) / 0.9 + 12);
    for (let k = 0; k < 16; k++) { const mid = (lo + hi) / 2; const m = wrap(t, { size, font: 's', w: mid }); if (m.lines <= 2 && !m.over) hi = mid; else lo = mid; }
    return hi;
  };
  const splits = (rows) => { const base = Math.floor(n / rows), extra = n % rows, out = []; let i = 0; for (let r = 0; r < rows; r++) { const k = base + (r < extra ? 1 : 0); out.push([i, i + k]); i += k; } return out; };
  // szerokość rzędu przy wysokości h (komórka = max(obraz, minimalna szerokość podpisu))
  const rowWidth = (r, h, lw) => { let w = (r[1] - r[0] - 1) * colGap; for (let i = r[0]; i < r[1]; i++) w += Math.max(h * asp[i], lw[i]); return w; };
  const maxHForWidth = (r, lw) => { let lo = 0, hi = 2000; for (let k = 0; k < 30; k++) { const mid = (lo + hi) / 2; if (rowWidth(r, mid, lw) <= B.w) lo = mid; else hi = mid; } return lo; };
  /** Szerokości komórek: obraz, a jeśli w rzędzie jest miejsce – podpis w jednym wierszu (zapas dzielony proporcjonalnie). */
  const cellWidths = (R, hs, lw, one) => {
    const out = [];
    R.forEach((r, ri) => {
      const idx = []; for (let i = r[0]; i < r[1]; i++) idx.push(i);
      const base = idx.map((i) => Math.max(hs[ri] * asp[i], lw[i]));
      const want = idx.map((i, k) => Math.max(base[k], one[i]));
      const room = B.w - (idx.length - 1) * colGap - base.reduce((x, y) => x + y, 0);
      const extra = want.reduce((x, y, k) => x + y - base[k], 0);
      const f = extra > 0 ? Math.max(0, Math.min(1, room / extra)) : 0;
      idx.forEach((i, k) => { out[i] = base[k] + (want[k] - base[k]) * f; });
    });
    return out;
  };
  let best = null;
  const cands = [];
  for (const size of [20, 18, 17, 16]) {
    const lw = texts.map((t) => minLabW(t, size));
    const one = texts.map((t) => (t ? width(nb(t), 's', size) / 0.93 + 6 : 0));
    if (lw.some((v) => v > B.w)) continue;
    for (let rows = 1; rows <= Math.min(3, n); rows++) {
      const R = splits(rows);
      if (R.some((r) => r[1] - r[0] < 1)) continue;
      const hW = R.map((r) => Math.min(maxHForWidth(r, lw), ...infos.slice(r[0], r[1]).map((im) => (im ? im.h * MAX_K : Infinity))));   // ≥ 150 px/cal
      let labLines = R.map(() => 1), hs, cellW;
      for (let pass = 0; pass < 4; pass++) {
        const labH = labLines.map((l) => (texts.some(Boolean) ? l * lineH(size) + LAB_GAP : 0));
        const V = availH - (rows - 1) * rowGap - labH.reduce((x, y) => x + y, 0);
        // wspólny limit wysokości H: każdy rząd min(H, limit z szerokości), suma ≤ V
        let lo = 0, hi = Math.max(...hW);
        for (let k = 0; k < 30; k++) { const mid = (lo + hi) / 2; if (R.reduce((acc, r, ri) => acc + Math.min(mid, hW[ri]), 0) <= V) lo = mid; else hi = mid; }
        hs = hW.map((v) => Math.max(0, Math.min(lo, v)));
        cellW = cellWidths(R, hs, lw, one);
        const nl = R.map((r) => Math.max(1, ...texts.slice(r[0], r[1]).map((t, j) => (t ? wrap(t, { size, font: 's', w: cellW[r[0] + j] }).lines : 1))));
        if (nl.every((v, i) => v === labLines[i])) break;
        labLines = nl;
      }
      if (hs.some((h) => h < 80)) continue;
      const area = R.reduce((acc, r, ri) => acc + hs[ri] * hs[ri] * asp.slice(r[0], r[1]).reduce((x, y) => x + y, 0), 0);
      const lines = R.map((r) => Math.max(1, ...texts.slice(r[0], r[1]).map((t, j) => (t ? wrap(t, { size, font: 's', w: cellW[r[0] + j] }).lines : 1))));
      const cand = { size, rows, R, hs, cellW, lines, area };
      cands.push(cand);
    }
  }
  // największa powierzchnia; większy rozmiar podpisu wygrywa, jeśli traci najwyżej 10% powierzchni
  const maxA = Math.max(0, ...cands.map((q) => q.area));
  for (const q of cands) if (q.area >= maxA / 1.1 && (!best || q.size > best.size || (q.size === best.size && q.area > best.area))) best = q;
  if (!best) { c.warn('atlas: obrazy nie mieszczą się w polu treści'); return; }
  const { size, R, hs, cellW, lines } = best;
  if (lines.some((l) => l > 2)) c.warn('podpis obrazu w atlasie ma ponad 2 wiersze albo zbyt długie słowo – skróć');
  const labH = lines.map((l) => (texts.some(Boolean) ? l * lineH(size) + LAB_GAP : 0));
  const used = R.reduce((acc, r, ri) => acc + hs[ri] + labH[ri], 0) + (R.length - 1) * rowGap;
  const y0 = B.y + Math.max(0, (availH - used) / 2) * 0.85;   // blok prawie wyśrodkowany w pionie (lekko wyżej)
  let y = y0, gridX0 = B.x + B.w, gridX1 = B.x;
  R.forEach((r, ri) => {
    let ww = (r[1] - r[0] - 1) * colGap; for (let i = r[0]; i < r[1]; i++) ww += cellW[i];
    // wolne miejsce w rzędzie rozkładamy na odstępy (do 2 × colGap), resztę na marginesy
    const cnt = r[1] - r[0], slack = B.w - ww, g = cnt > 1 ? colGap + Math.min(colGap, slack / (cnt - 1) / 2) : 0;
    let x = B.x + (B.w - (ww + (cnt - 1) * (g - colGap))) / 2;
    gridX0 = Math.min(gridX0, x);
    for (let i = r[0]; i < r[1]; i++) {
      const iw = hs[ri] * asp[i], cw = cellW[i];
      c.image(imgs[i].img, x + (cw - iw) / 2, y, iw, hs[ri], { info: infos[i], ax: 'c', ay: 'b', r: R_TILE, alt: imgs[i].t || s.title });
      if (texts[i]) c.text(x, y + hs[ri] + LAB_GAP, cw, lines[ri] * lineH(size), texts[i], { size, font: 's', align: 'center', name: 'Atlas: podpis' });
      x += cw + g;
    }
    gridX1 = Math.max(gridX1, x - g);
    y += hs[ri] + labH[ri] + rowGap;
  });
  if (s.caption) c.caption(gridX0, y0 + used + 12, Math.max(gridX1 - gridX0, B.w / 2), s.caption);
}

export function rycinaOznaczenia(c, s, B) {
  const legend = s.legend || [], marks = s.marks || [], pad = 34, gap = 40;
  const im = c.imgInfo(s.img);
  const maxW = B.w * 0.62;
  const { iw, ih, colW } = figColumn(c, s, B, im, maxW);
  const box = c.image(s.img, B.x, B.y, iw, ih, { info: im, ax: 'l', ay: 't', alt: s.alt || s.title });
  if (s.caption) c.caption(B.x, B.y + ih + CAP_GAP, colW, s.caption);
  const D = 46;
  marks.forEach((m) => {
    if (m.x < 0 || m.x > 1 || m.y < 0 || m.y > 1) c.warn(`znacznik ${m.n}: współrzędne poza zakresem 0–1`);
    c.badge(box.x + m.x * box.w, box.y + m.y * box.h, D, m.n, { stroke: K.biel, sw: 1.5, size: 16 });
  });
  const nums = new Set(marks.map((m) => m.n));
  legend.forEach((_, i) => { if (!nums.has(i + 1)) c.warn(`legenda: pozycja ${i + 1} nie ma znacznika na rycinie`); });
  // legenda
  const cw = B.w - colW - gap, cx = B.x + colW + gap, tw = cw - 2 * pad - 62;
  let lay;
  for (const size of [24, 22, 20, 19, 18]) {
    const hs = legend.map((t) => Math.max(44, wrap(t, { size, w: tw }).lines * lineH(size)));
    const sum = hs.reduce((a, b) => a + b, 0);
    lay = { size, hs, sum, ok: sum + (legend.length - 1) * 12 <= B.h - 2 * pad };
    if (lay.ok) break;
  }
  if (!lay.ok) c.warn('legenda ryciny nie mieści się – skróć nazwy albo podziel rycinę');
  const n = legend.length;
  const g = n > 1 ? Math.max(8, Math.min(34, (B.h - 2 * pad - lay.sum) / (n - 1))) : 0;
  const need = lay.sum + g * (n - 1) + 2 * pad;
  const H = Math.min(B.h, Math.max(need, ih >= B.h * 0.6 ? ih : cardH(need, B.h)));
  c.card(cx, B.y, cw, H);
  let y = B.y + (H - (lay.sum + g * (n - 1))) / 2;
  legend.forEach((t, i) => {
    if (i > 0) c.seg(cx + pad, y - g / 2, cx + cw - pad, y - g / 2, { color: K.linie, sw: 0.75 });
    c.badge(cx + pad + 22, y + lay.hs[i] / 2, 44, i + 1, { size: 16 });
    c.text(cx + pad + 62, y, tw, lay.hs[i], t, { size: lay.size, valign: 'middle', name: 'Legenda' });
    y += lay.hs[i] + g;
  });
}

export function rtg(c, s, B) {
  const findings = s.findings || [], gap = 32, pad = 28;
  const DW = Math.round(B.w * 0.54);
  const im = c.imgInfo(s.img);
  const capH = s.caption ? capHeight(s.caption, DW - 2 * pad) + 12 : 0;
  c.card(B.x, B.y, DW, B.h, { dark: true, name: 'Karta RTG' });
  c.image(s.img, B.x + pad, B.y + pad, DW - 2 * pad, B.h - 2 * pad - capH, { info: im, r: 10, border: null, alt: s.alt || s.title });
  if (s.caption) c.caption(B.x + pad, B.y + B.h - pad - capH + 12, DW - 2 * pad, s.caption, { color: K.porost });
  // opis: co widać, gdzie, co to znaczy
  const fx = B.x + DW + gap, fw = B.w - DW - gap, n = findings.length || 1;
  if (n < 2 || n > 4) c.warn(`rtg: ${findings.length} elementów opisu (zakres 2–4)`);
  let fp, fg, vp, hf, tf, slot;
  for ([fp, fg, vp] of [[30, 16, 24], [26, 12, 16], [22, 10, 12]]) {
    slot = (B.h - (n - 1) * fg) / n;
    hf = fitGroup(findings.map((q) => q.h), { w: fw - 2 * fp, sizes: fp === 30 ? SZ.cardHead : [20], font: 'x', lh: 0.92, maxLines: 2 });
    tf = fitGroup(findings.map((q) => q.t || ''), { w: fw - 2 * fp, h: slot - 2 * vp - hf.maxH - 8, sizes: [20, 19, 18] });
    if (tf.ok) break;
  }
  if (!tf.ok) c.warn('opis zdjęcia RTG nie mieści się przy 18 pt – skróć');
  findings.forEach((q, i) => {
    const y = B.y + i * (slot + fg);
    c.card(fx, y, fw, slot, { r: R_TILE, name: 'Opis RTG' });
    const blockH = hf.hs[i] + 8 + tf.hs[i];
    const ty = y + Math.max(vp, (slot - blockH) / 2);
    c.text(fx + fp, ty, fw - 2 * fp, hf.hs[i], q.h, { size: hf.size, font: 'x', lh: 0.92, name: 'Opis RTG: nagłówek' });
    c.text(fx + fp, ty + hf.hs[i] + 8, fw - 2 * fp, tf.hs[i], q.t || '', { size: tf.size, name: 'Opis RTG: tekst' });
  });
}
