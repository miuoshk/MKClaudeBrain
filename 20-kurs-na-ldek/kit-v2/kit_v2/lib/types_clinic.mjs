// Wzorce „Klinika”: przypadek, omowienie, kartaLeku (roznicowanie jest w types_text.mjs).
import { K, G, R_CARD, SZ } from './theme.mjs';
import { fit, wrap, lineH, width } from './measure.mjs';
import { cardH } from './frame.mjs';
import { fitGroup } from './types_text.mjs';
import { figureAndCard } from './types_img.mjs';

export function przypadek(c, s, B) {
  const facts = s.facts || [], pad = 34, labH = lineH(SZ.label) - 4, GMIN = 14;
  let lay;
  figureAndCard(c, s, B, {
    side: 'left', maxFrac: 0.58,
    needCard: (cw) => {
      const tw = cw - 2 * pad;
      for (const size of [20, 19, 18]) {
        const hs = facts.map((f) => labH + wrap(f[1], { size, w: tw }).lines * lineH(size));
        const sum = hs.reduce((a, b) => a + b, 0);
        lay = { size, hs, sum, ok: sum + (facts.length - 1) * GMIN <= B.h - 2 * pad };
        if (lay.ok) break;
      }
      if (!lay.ok) c.warn('opis przypadku nie mieści się przy 18 pt – skróć albo użyj mniejszej liczby pól');
      return lay.sum + (facts.length - 1) * 22 + 2 * pad > B.h ? lay.sum + (facts.length - 1) * GMIN + 2 * pad : lay.sum + (facts.length - 1) * 22 + 2 * pad;
    },
    drawCard: (x, y, w, h) => {
      const n = facts.length, g = n > 1 ? Math.max(GMIN, Math.min(44, (h - 2 * pad - lay.sum) / (n - 1))) : 0;
      let yy = y + Math.max(pad, (h - lay.sum - g * (n - 1)) / 2);
      facts.forEach((f, i) => {
        if (i > 0) c.seg(x + pad, yy - g / 2, x + w - pad, yy - g / 2, { color: K.linie, sw: 0.75 });
        c.caps(x + pad, yy, w - 2 * pad, f[0], { h: labH });
        c.text(x + pad, yy + labH, w - 2 * pad, lay.hs[i] - labH, f[1], { size: lay.size, name: 'Przypadek: opis' });
        yy += lay.hs[i] + g;
      });
    },
  });
}

export function omowienie(c, s, B) {
  const capH = lineH(SZ.label);
  const cols = [['Przesłanki', s.why || [], false], ['Różnicowanie', s.ddx || [], false], ['Postępowanie', s.mgmt || [], true]];
  // szerokości kolumn (24–50% pola) dobieramy tak, żeby najwyższa kolumna była jak najniższa
  const splits = [];
  for (let a = 24; a <= 50; a += 2) for (let b = 24; b <= 50; b += 2) { const c3 = 100 - a - b; if (c3 >= 24 && c3 <= 50) splits.push([a / 100, b / 100, c3 / 100]); }
  const IW = B.w - 2 * G;
  const colNeed = (k, cw, size, gapMin, pp) => {
    const m = c.measureList(k[1], cw - 2 * pp, size);
    return { h: m.sum + (k[1].length > 1 ? lineH(size) * gapMin * (k[1].length - 1) : 0), over: m.over, long: m.rows.some((r) => r.lines > 3) };
  };
  let best = null;
  // najpierw maleje pismo list, potem rozpoznanie, na końcu odstępy i marginesy kart
  for (const [dxs, size, gapMin, pp] of [
    [28, 20, 0.3, 34], [28, 19, 0.3, 34], [26, 20, 0.3, 34], [26, 19, 0.3, 34], [26, 18, 0.3, 34],
    [24, 18, 0.3, 30], [24, 18, 0.2, 28], [22, 18, 0.2, 26]]) {
    const df = fit(s.dx || '', { w: B.w - 2 * 40, sizes: [dxs, 22], font: 'x', lh: 0.9, maxLines: 2 });
    const dPad = pp >= 34 ? 20 : 16;
    const dH = dPad + capH + df.h + dPad + 4;
    const avail = B.h - dH - G - 2 * pp - capH - 8;
    let cfg = null;
    for (const fr of splits) {
      const ns = cols.map((k, i) => colNeed(k, fr[i] * IW, size, gapMin, pp));
      if (ns.some((n) => n.over)) continue;
      const mx = Math.max(...ns.map((n) => n.h)), long = ns.some((n) => n.long);
      // kolejność: mieści się → bez punktów ponad 3 wiersze → najniższa kolumna
      const score = (mx > avail + 0.5 ? 2e6 : 0) + (long ? 1e6 : 0) + mx;
      if (!cfg || score < cfg.score) cfg = { fr, mx, avail, df, dH, dPad, size, gapMin, pp, score, long };
    }
    if (cfg && (!best || cfg.score < best.score + 1e5)) best = cfg;
    if (cfg && cfg.mx <= cfg.avail + 0.5 && !cfg.long) break;
  }
  // trzy kolumny się nie mieszczą → układ dwukolumnowy: rozpoznanie i przesłanki po lewej, różnicowanie i postępowanie po prawej
  if (!best || best.mx > best.avail + 0.5 || best.long) { if (omowienie2(c, s, B, cols, capH)) return; }
  if (!best) best = { fr: [1 / 3, 1 / 3, 1 / 3], df: fit(s.dx || '', { w: B.w - 80, sizes: [22], font: 'x', lh: 0.9 }), dPad: 16, size: 18, gapMin: 0.2, pp: 26 };
  if (best.dH === undefined) best.dH = 2 * best.dPad + capH + best.df.h + 4;
  const { fr, df, dH, dPad, size, gapMin, pp } = best;
  if (!df.ok) c.warn('rozpoznanie ma ponad 2 wiersze – skróć');
  c.card(B.x, B.y, B.w, dH, { fill: K.szron, stroke: K.szron });
  c.caps(B.x + 40, B.y + dPad, B.w - 80, 'Rozpoznanie');
  c.text(B.x + 40, B.y + dPad + capH, B.w - 80, df.h, s.dx || '', { size: df.size, font: 'x', lh: 0.9, name: 'Rozpoznanie' });
  const y = B.y + dH + G, H0 = B.h - dH - G, cws = fr.map((v) => v * IW);
  const fs = cols.map((k, i) => c.fitList(k[1], cws[i] - 2 * pp, H0 - 2 * pp - capH - 8, { sizes: [size], gapMin, gapMax: 0.9 }));
  cols.forEach((k, i) => c.checkList(k[1], fs[i], { max: 5, maxLines: 3, what: `${k[0].toLowerCase()}, punkt` }));
  const need = Math.max(...fs.map((f) => f.total)) + 2 * pp + capH + 8;
  const H = Math.min(H0, Math.max(need, cardH(need, H0, 0.7)));
  let x = B.x;
  cols.forEach((k, i) => {
    const dark = k[2], cw = cws[i], iw = cw - 2 * pp;
    c.card(x, y, cw, H, { dark });
    c.caps(x + pp, y + pp - 8, iw, k[0], { color: dark ? K.porost : K.las });
    c.list(k[1], x + pp, y + pp + capH + 2, iw, fs[i], dark ? { color: K.krem, subColor: K.porostJ, off: K.mech } : {});
    x += cw + G;
  });
}

/** Omówienie w dwóch kolumnach (2 × 2 karty). Zwraca false, gdy i tak się nie mieści. */
function omowienie2(c, s, B, cols, capH) {
  const IW = B.w - G;
  for (const [size, gapMin, pp, dxs] of [[20, 0.3, 32, 26], [19, 0.3, 30, 24], [18, 0.3, 28, 24], [18, 0.2, 26, 22]]) {
    let best = null;
    for (let a = 38; a <= 62; a += 2) {
      const wl = IW * a / 100, wr = IW - wl;
      const df = fit(s.dx || '', { w: wl - 2 * pp, sizes: [dxs, 22, 20], font: 'x', lh: 0.9, maxLines: 4 });
      const dxH = 2 * pp + capH + df.h;
      const lst = (k, w) => {
        const m = c.measureList(k[1], w - 2 * pp, size);
        return { h: 2 * pp + capH + 8 + m.sum + (k[1].length > 1 ? lineH(size) * gapMin * (k[1].length - 1) : 0), over: m.over, long: m.rows.some((r) => r.lines > 3) };
      };
      const w1 = lst(cols[0], wl), d2 = lst(cols[1], wr), m3 = lst(cols[2], wr);
      if (!df.ok || w1.over || d2.over || m3.over) continue;
      const hl = dxH + G + w1.h, hr = d2.h + G + m3.h, mx = Math.max(hl, hr);
      const score = (mx > B.h + 0.5 ? 2e6 : 0) + (w1.long || d2.long || m3.long ? 1e6 : 0) + mx;
      if (!best || score < best.score) best = { score, mx, wl, wr, df, dxH, w1, d2, m3 };
    }
    if (!best || best.mx > B.h + 0.5) continue;
    const { wl, wr, df, dxH } = best;
    // wolne miejsce w kolumnie oddajemy kartom list
    const L = [dxH, B.h - dxH - G], R0 = best.d2.h, R = [R0 + (B.h - G - R0 - best.m3.h) / 2, 0];
    R[1] = B.h - G - R[0];
    c.card(B.x, B.y, wl, L[0], { fill: K.szron, stroke: K.szron });
    c.caps(B.x + pp, B.y + pp - 8, wl - 2 * pp, 'Rozpoznanie');
    c.text(B.x + pp, B.y + pp + capH - 4, wl - 2 * pp, df.h, s.dx || '', { size: df.size, font: 'x', lh: 0.9, name: 'Rozpoznanie' });
    const box = (k, x, y, w, h) => {
      const dark = k[2], iw = w - 2 * pp;
      const f = c.fitList(k[1], iw, h - 2 * pp - capH - 8, { sizes: [size], gapMin, gapMax: 0.9 });
      c.checkList(k[1], f, { max: 5, maxLines: 3, what: `${k[0].toLowerCase()}, punkt` });
      c.card(x, y, w, h, { dark });
      c.caps(x + pp, y + pp - 8, iw, k[0], { color: dark ? K.porost : K.las });
      c.list(k[1], x + pp, y + pp + capH + 2, iw, f, dark ? { color: K.krem, subColor: K.porostJ, off: K.mech } : {});
    };
    box(cols[0], B.x, B.y + L[0] + G, wl, L[1]);
    box(cols[1], B.x + wl + G, B.y, wr, R[0]);
    box(cols[2], B.x + wl + G, B.y + R[0] + G, wr, R[1]);
    return true;
  }
  return false;
}

export function kartaLeku(c, s, B) {
  const fields = s.fields || [], pad = 40;
  const labW = Math.min(420, Math.max(200, ...fields.map((f) => c.capsW(f[0]) + 36)));
  const tw = B.w - 2 * pad - labW;
  const dotW = s.dot ? 40 : 0;
  // nagłówek pełny (nazwa, pod nią klasa) albo zwarty (klasa w tym samym wierszu, po prawej), gdy pola się nie mieszczą
  const header = (compact) => {
    const nf = fit(s.name || '', { w: B.w - 2 * pad - dotW, sizes: compact ? [32, 30] : [38, 34, 30], font: 'x', lh: 0.88, maxLines: 1, track: -0.5 });
    const kH = s.klasa ? lineH(18) : 0;
    const vp = compact ? 16 : 22;
    let inline = false;
    if (compact && s.klasa) inline = nf.maxW + dotW + 40 + width(s.klasa, 'r', 18) * 1.03 <= B.w - 2 * pad;
    const hH = vp + nf.h + (kH && !inline ? 2 + kH : 0) + vp;
    return { nf, kH, vp, inline, hH };
  };
  const fieldsLay = (H0) => {
    let lay;
    // kolejno: mniejsze pismo, mniejszy odstęp w wierszu, na końcu ciaśniejsza interlinia (0,92)
    for (const [size, py, lh] of [[20, 18, 1], [20, 14, 1], [19, 14, 1], [18, 14, 1], [18, 10, 1], [18, 6, 1], [18, 6, 0.92]]) {
      const hs = fields.map((f) => Math.max(lineH(size, lh), wrap(f[1], { size, w: tw }).lines * lineH(size, lh)) + 2 * py);
      lay = { size, py, lh, hs, sum: hs.reduce((a, b) => a + b, 0) };
      lay.ok = lay.sum <= H0 - 20;
      if (lay.ok) return lay;
    }
    return lay;
  };
  let hd = header(false), lay = fieldsLay(B.h - hd.hH - G);
  if (!lay.ok) { const hd2 = header(true), lay2 = fieldsLay(B.h - hd2.hH - G); if (lay2.ok || lay2.sum < lay.sum) { hd = hd2; lay = lay2; } }
  const { nf, kH, vp, inline, hH } = hd;
  if (!nf.ok) c.warn('nazwa leku lub materiału nie mieści się w jednym wierszu');
  c.card(B.x, B.y, B.w, hH, { dark: true, name: 'Karta leku: nazwa' });
  let nx = B.x + pad;
  if (s.dot) { c.dot(nx + 10, B.y + vp + nf.h / 2 + 2, true); nx += 40; }
  c.text(nx, B.y + vp, B.w - 2 * pad - dotW, nf.h, s.name || '', { size: nf.size, font: 'x', color: K.krem, lh: 0.88, track: -0.5, name: 'Nazwa' });
  if (s.klasa && inline) c.text(B.x + pad, B.y + vp, B.w - 2 * pad, nf.h, s.klasa, { size: 18, color: K.porostJ, align: 'right', valign: 'middle', name: 'Klasa' });
  else if (s.klasa) c.text(nx, B.y + vp + nf.h + 2, B.w - 2 * pad, kH, s.klasa, { size: 18, color: K.porostJ, name: 'Klasa' });
  // pola
  const y0 = B.y + hH + G, H0 = B.h - hH - G;
  if (!lay.ok) c.warn('pola karty leku nie mieszczą się przy 18 pt – skróć albo podziel na dwa slajdy');
  const extra = Math.max(0, Math.min(40, (H0 - 20 - lay.sum) / (fields.length || 1)));
  const H = Math.min(H0, lay.sum + extra * fields.length + 20);
  c.card(B.x, y0, B.w, H);
  let y = y0 + 10;
  fields.forEach((f, i) => {
    const rh = lay.hs[i] + extra;
    if (i > 0) c.seg(B.x + pad, y, B.x + B.w - pad, y, { color: K.linie, sw: 0.75 });
    c.caps(B.x + pad, y + lay.py + extra / 2, labW - 30, f[0], { h: lineH(lay.size, lay.lh) });
    c.text(B.x + pad + labW, y, tw, rh, f[1], { size: lay.size, lh: lay.lh, valign: 'middle', name: 'Karta leku: pole' });
    y += rh;
  });
}
