// Slajdy konstrukcyjne: okładka, skróty i oznaczenia, plan, przekładka, zakończenie, bibliografia.
import fs from 'fs';
import path from 'path';
import { imageSize } from 'image-size';
import { K, M, CW, SW, SH, G, R_TILE, SZ, BRAND, FOOT_CY, DOT } from './theme.mjs';
import { fit, wrap, lineH, width, nb } from './measure.mjs';
import { cardH } from './frame.mjs';
import { fitGroup } from './types_text.mjs';

const LUK_RATIO = 417 / 400;
const LOGO_RATIO = 435.47 / 162.97; // układ poziomy Kurs na LDEK (księga znaku 1.0)

/** Rycina dekoracyjna po prawej, częściowo za krawędzią (najwyżej ok. 1/4 szerokości). */
function art(c, kit, id, variant, { h = 960, y = 60, out = 0.24 } = {}) {
  if (!id) return;
  const p = path.join(kit, 'art', `${id}-${variant}.png`);
  if (!fs.existsSync(p)) { c.warn(`brak ryciny dekoracyjnej art/${id}-${variant}.png`); return; }
  const d = imageSize(fs.readFileSync(p));
  const w = h * d.width / d.height;
  c.rawImage(p, SW - w * (1 - out), y, w, h, 'Rycina dekoracyjna');
  return SW - w * (1 - out);
}

/** Układ poziomy „Kurs na LDEK” (tarcza + napis B1, plik z księgi znaku 1.0) na ciemnym tle (okładka, zakończenie). */
function brandMark(c, kit, x, y, { h = 66 } = {}) {
  c.rawImage(path.join(kit, 'art', 'logo-poziomy-na-ciemne.png'), x, y, h * LOGO_RATIO, h, 'Znak: Kurs na LDEK');
}

/** Stopka na ciemnym slajdzie (przekładka). */
function darkFooter(c, kit, deck) {
  const h = 46;
  let x = M;
  if (deck.brand !== false) {
    c.rawImage(path.join(kit, 'art', 'logo-poziomy-na-ciemne.png'), x, FOOT_CY - h / 2, h * LOGO_RATIO, h, 'Znak: Kurs na LDEK');
    x += h * LOGO_RATIO + 18;
    c.text(x, FOOT_CY - 22, 900, 44, [{ t: `·\u2002${deck.subject || ''}` }], { size: SZ.foot, color: K.porost, valign: 'middle', name: 'Stopka' });
  } else c.text(x, FOOT_CY - 22, 900, 44, deck.subject || '', { size: SZ.foot, color: K.porost, valign: 'middle', name: 'Stopka' });
}

export function okladka(c, deck, kit) {
  const artX = art(c, kit, deck.coverArt, 'krem25', { h: 1010, y: 35, out: 0.22 }) ?? SW;
  const TW = Math.max(820, Math.min(1000, artX - M - 24));
  const tf = fit(nb(deck.subject), { w: TW, sizes: [64, 60, 56], font: 'x', lh: 0.8, maxLines: 2, track: -2 });
  if (!tf.ok) c.warn('nazwa przedmiotu na okładce ma ponad 2 wiersze');
  const scope = deck.scope || [];
  if (scope.length < 3 || scope.length > 5) c.warn(`okładka: ${scope.length} punktów zakresu (zalecane 3–5)`);
  // zakres nie może wchodzić na rycinę dekoracyjną (min. 760 px, potem mniejszy krój przez zawijanie)
  const SWd = Math.max(760, Math.min(1120, artX - M - 40));
  // zakres nie może wejść w pole ochronne znaku (połowa średnicy tarczy ≈ 40 px nad znakiem)
  const limitY = deck.brand !== false ? SH - 84 - 80 - 48 : SH - 84;
  let fs = 20, gap = 18, ms, lh, listH, blockH, y;
  for (const [s1, g1] of [[20, 18], [19, 14], [18, 12], [17, 10]]) {
    fs = s1; gap = g1; lh = lineH(fs);
    ms = scope.map((t) => wrap(t, { size: fs, w: SWd - 40 }));
    listH = ms.reduce((a, m) => a + m.lines * lh, 0) + gap * Math.max(0, scope.length - 1);
    blockH = tf.h + 56 + listH;
    y = Math.min(Math.max(150, (SH - 150 - blockH) / 2), limitY - blockH);
    if (y >= 110) break;
  }
  if (y < 110) { y = 110; c.warn('okładka: zakres za długi – skróć punkty'); }
  c.text(M, y, TW, tf.h, deck.subject, { size: tf.size, font: 'x', color: K.krem, lh: 0.8, track: -2, name: 'Tytuł: przedmiot' });
  y += tf.h + 56;
  scope.forEach((t, i) => {
    c.ellipse(M + 7, y + fs * 2 * 0.70, 14, { fill: K.mech, name: 'Punktor' });
    c.text(M + 40, y, SWd - 40, ms[i].lines * lh, t, { size: fs, color: K.porostJ, name: 'Zakres' });
    y += ms[i].lines * lh + gap;
  });
  if (deck.brand !== false) brandMark(c, kit, M, SH - 84 - 80, { h: 80 });
}

export function przekladka(c, deck, kit, block) {
  art(c, kit, deck.plant, 'zielen', { h: 940, y: 70, out: 0.26 });
  const TW = 1080;
  const tf = fit(nb(block.title), { w: TW, sizes: [72, 64, 56, 48, 44], font: 'x', lh: 0.8, maxLines: 3, track: -2 });
  if (!tf.ok) c.warn('tytuł bloku nie mieści się na przekładce w 3 wierszach – skróć');
  const lf = block.lead ? fit(nb(block.lead), { w: 980, sizes: [24, 22, 20], maxLines: 3 }) : { h: 0, size: 22 };
  if (block.lead && !lf.ok) c.warn('zdanie o zakresie bloku ma ponad 3 wiersze');
  const ring = 80;
  const blockH = ring + 44 + tf.h + (block.lead ? 36 + lf.h : 0);
  let y = (SH - blockH) / 2 - 30;
  c.ellipse(M + ring / 2, y + ring / 2, ring, { stroke: K.porost, sw: 1.5, name: 'Litera bloku: pierścień' });
  c.text(M, y, ring, ring, String(block.k || ''), { size: 28, font: 'x', color: K.krem, align: 'center', valign: 'middle', name: 'Litera bloku' });
  y += ring + 44;
  c.text(M, y, TW, tf.h, block.title, { size: tf.size, font: 'x', color: K.krem, lh: 0.8, track: -2, name: 'Tytuł bloku' });
  y += tf.h + 36;
  if (block.lead) c.text(M, y, 980, lf.h, block.lead, { size: lf.size, color: K.porostJ, name: 'Zakres bloku' });
  darkFooter(c, kit, deck);
}

export function zakonczenie(c, deck, kit) {
  art(c, kit, deck.plant, 'zielen', { h: 940, y: 70, out: 0.26 });
  const TW = 1080;
  const tf = fit(nb(deck.closing || ''), { w: TW, sizes: [52, 48, 44, 40, 36], font: 'x', lh: 0.84, maxLines: 5, track: -1 });
  if (!tf.ok) c.warn('zdanie zakończenia nie mieści się w 5 wierszach – skróć');
  const blockH = tf.h + (deck.brand !== false ? 80 + 80 : 0);
  const y = (SH - blockH) / 2 - 10;
  c.text(M, y, TW, tf.h, deck.closing || '', { size: tf.size, font: 'x', color: K.krem, lh: 0.84, track: -1, name: 'Wniosek' });
  if (deck.brand !== false) brandMark(c, kit, M, y + tf.h + 80, { h: 80 });
}

const AB = { pad: 36, capH: 48, legW: 440, rowPad: 12 };
/** Układ wierszy skrótów w karcie o szerokości LW przy rozmiarze size. */
function abbrLayout(rows, LW, size) {
  const iw = LW - 2 * AB.pad;
  const aW = Math.min(260, Math.max(110, ...rows.map((r) => width(r[0], 'x', size + 2) + 40)));
  const enMax = Math.max(0, ...rows.map((r) => width(nb(r[2] || ''), 'r', 16) * 1.08));
  const eW = Math.min(iw * 0.34, enMax);
  const pW = iw - aW - eW - (eW ? 28 : 0);
  const hs = rows.map((r) => Math.max(wrap(r[1], { size, w: pW }).lines * lineH(size), wrap(r[2] || '', { size: 16, w: Math.max(eW, 10) }).lines * lineH(16)) + AB.rowPad);
  return { iw, aW, eW, pW, hs, size, total: hs.reduce((a, b) => a + b, 0) };
}
/** Dzieli skróty na strony: do 10 wierszy i tyle, ile mieści karta (pierwsza strona jest węższa o legendę). */
export function abbrPages(abbr, bodyH, bodyW) {
  if (!abbr.length) return [[]];
  const avail = bodyH - 2 * AB.pad - AB.capH;
  const fits = (rows, first) => rows.length <= 10 && abbrLayout(rows, first ? bodyW - G - AB.legW : bodyW, 18).total <= avail;
  const pages = [];
  let cur = [];
  for (const r of abbr) {
    if (cur.length && !fits([...cur, r], pages.length === 0)) { pages.push(cur); cur = []; }
    cur.push(r);
  }
  pages.push(cur);
  // równy podział, jeśli też się mieści
  const per = Math.ceil(abbr.length / pages.length);
  const even = [];
  for (let i = 0; i < abbr.length; i += per) even.push(abbr.slice(i, i + per));
  return even.every((rows, i) => fits(rows, i === 0)) ? even : pages;
}

export function skroty(c, B, rows, { legend }) {
  const { pad, capH } = AB;
  const LW = legend ? B.w - G - AB.legW : B.w;
  if (rows.length) {
    const avail = B.h - 2 * pad - capH;
    let lay;
    for (const size of [20, 19, 18]) { lay = abbrLayout(rows, LW, size); if (lay.total <= avail) break; }
    if (lay.total > avail + 1) c.warn('skróty nie mieszczą się na slajdzie – skróć rozwinięcia');
    const n = rows.length;
    const extra = Math.max(0, Math.min(20, (avail - lay.total) / n));
    const H = legend ? B.h : Math.min(B.h, lay.total + extra * n + 2 * pad + capH);
    c.card(B.x, B.y, LW, H);
    c.caps(B.x + pad, B.y + pad - 6, lay.iw, 'Skróty');
    let y = B.y + pad + capH - 8;
    rows.forEach((r, i) => {
      const rh = lay.hs[i] + extra;
      if (i > 0) c.seg(B.x + pad, y, B.x + LW - pad, y, { color: K.linie, sw: 0.75 });
      c.text(B.x + pad, y, lay.aW - 12, rh, r[0], { size: lay.size + 2, font: 'x', valign: 'middle', nonb: false, wrap: false, name: 'Skrót' });
      c.text(B.x + pad + lay.aW, y, lay.pW, rh, r[1], { size: lay.size, valign: 'middle', name: 'Rozwinięcie' });
      if (r[2]) c.text(B.x + LW - pad - lay.eW, y, lay.eW, rh, r[2], { size: 16, color: K.las, align: 'right', valign: 'middle', name: 'Termin angielski' });
      y += rh;
    });
  }
  if (!legend) return;
  const rx = rows.length ? B.x + LW + G : B.x, RW = rows.length ? AB.legW : B.w, iw = RW - 2 * pad;
  const entries = [
    { dot: true, t: 'Bardzo często pytane' },
    { pill: 'Aktualizacja', t: 'Stan wiedzy nowszy niż w podręczniku' },
    { pill: 'Rozszerzenie', t: 'Treść spoza podręcznika bazowego' },
    { pill: 'Przypadek kliniczny', dark: true, t: 'Omówienie na następnym slajdzie' },
  ];
  const top = B.y + pad + capH, availH = B.h - 2 * pad - capH;
  let ts, hs, sum;
  for (ts of [18, 17, 16]) {
    hs = entries.map((e) => (e.pill ? 44 + 10 : 0) + wrap(e.t, { size: ts, w: iw - (e.dot ? DOT + 22 : 0) }).lines * lineH(ts));
    sum = hs.reduce((a, b) => a + b, 0);
    if (sum + 3 * 18 <= availH) break;
  }
  const gap = Math.max(12, Math.min(40, (availH - sum) / (entries.length - 1)));
  c.card(rx, B.y, RW, rows.length ? B.h : Math.min(B.h, sum + gap * 3 + 2 * pad + capH));
  c.caps(rx + pad, B.y + pad - 6, iw, 'Oznaczenia');
  let y = top;
  entries.forEach((e, i) => {
    if (e.dot) {
      c.dot(rx + pad + DOT / 2, y + ts * 2 * 0.70, true);
      c.text(rx + pad + DOT + 22, y, iw - DOT - 22, hs[i], e.t, { size: ts, name: 'Legenda' });
    } else {
      c.pill(rx + pad, y, e.pill, { bg: e.dark ? K.butelka : K.szron, fg: e.dark ? K.krem : K.las });
      c.text(rx + pad, y + 54, iw, hs[i] - 54, e.t, { size: ts, name: 'Legenda' });
    }
    y += hs[i] + gap;
  });
}

export function plan(c, B, blocks) {
  const n = blocks.length || 1;
  if (!planColumns(c, B, blocks, n)) planRows(c, B, blocks, n);
}

/**
 * Plan jako kafle-kolumny (litera, tytuł, hasła). Zwraca false, gdy treść się nie mieści.
 * Kolejno próbuje: tytuł 24–18 pt (do 3 wierszy, przy 18 pt do 4), hasła 20–16 pt, coraz ciaśniejsze odstępy
 * (niższa litera, mniejsze odstępy między hasłami); kafel może zająć całą wysokość pola.
 */
function planColumns(c, B, blocks, n) {
  if (n > 4) return false;
  const tw = (B.w - (n - 1) * G) / n;
  let L = null;
  outer: for (const [pad, letterH, hg] of [[36, 96, 12], [32, 80, 10], [28, 72, 8]]) {
    const iw = tw - 2 * pad;
    for (const [tsz, tmax] of [[24, 3], [22, 3], [20, 3], [18, 4]]) {
      const hf = fitGroup(blocks.map((b) => b.title), { w: iw, sizes: [tsz], font: 'x', lh: 0.92, maxLines: tmax });
      if (!hf.ok) continue;
      for (const ls of [20, 19, 18, 17, 16]) {
        const ms = blocks.map((b) => (b.plan || []).map((t) => wrap(t, { size: ls, w: iw - 30 })));
        if (ms.flat().some((m) => m.over)) continue;
        const lh = ms.map((arr) => arr.map((m) => m.lines * lineH(ls)));
        const need = letterH + hf.maxH + 28 + Math.max(...lh.map((arr) => arr.reduce((x, y) => x + y + hg, 0))) + 2 * pad;
        if (need <= B.h) { L = { pad, letterH, hg, iw, hf, ls, lh, need }; break outer; }
      }
    }
  }
  if (!L) return false;
  const { pad, letterH, hg, iw, hf, ls, lh, need } = L;
  const th = Math.min(B.h, Math.max(need, need / 0.7));
  blocks.forEach((b, i) => {
    const x = B.x + i * (tw + G), y = B.y;
    c.card(x, y, tw, th);
    c.text(x + pad, y + pad - 12, iw, letterH - 12, String(b.k), { size: letterH >= 96 ? 44 : 38, font: 'x', color: K.zielen, valign: 'middle', lh: 0.85, name: 'Litera bloku' });
    let ty = y + pad + letterH;
    c.text(x + pad, ty, iw, hf.maxH, b.title, { size: hf.size, font: 'x', lh: 0.92, name: 'Tytuł bloku' });
    ty += hf.maxH + 14;
    c.seg(x + pad, ty, x + tw - pad, ty, { color: K.linie, sw: 0.75 });
    ty += 14;
    (b.plan || []).forEach((t, j) => {
      c.ellipse(x + pad + 6, ty + ls * 2 * 0.70, 10, { fill: K.porost, name: 'Punktor' });
      c.text(x + pad + 30, ty, iw - 30, lh[i][j], t, { size: ls, color: K.las, name: 'Hasło' });
      ty += lh[i][j] + hg;
    });
  });
  return true;
}

/** Hasła planu → tekst z podziałami wiersza między hasłami (hasło mieszczące się w wierszu nie jest łamane). */
function packPlan(items, w, size) {
  const SEP = '  ·  ';
  const sepW = width(SEP, 'r', size);
  const lines = [];
  let cur = '', cw = 0;
  for (const raw of items) {
    const t = nb(String(raw));
    const tw = width(t, 'r', size);
    const keep = tw <= w ? t.replace(/ /g, ' ') : t;
    if (cur && cw + sepW + tw <= w) { cur += SEP + keep; cw += sepW + tw; }
    else { if (cur) lines.push(cur); cur = keep; cw = tw; }
  }
  if (cur) lines.push(cur);
  return lines.join('\n');
}

/** Plan jako wiersze: litera, tytuł, hasła (długie tytuły, 5 i więcej bloków). Wiersze mają wysokość zależną od treści. */
function planRows(c, B, blocks, n) {
  const g = 14, pad = 32, vp = 22;
  const LW = 96, TW = Math.round((B.w - 2 * pad - LW) * 0.42), PW = B.w - 2 * pad - LW - TW - 48;
  let hf, pf, texts, hs;
  for (const [ts, ps] of [[24, 20], [22, 20], [22, 19], [20, 18], [18, 18], [18, 17], [18, 16]]) {
    hf = fitGroup(blocks.map((b) => b.title), { w: TW, sizes: [ts], font: 'x', lh: 0.92, maxLines: 3 });
    texts = blocks.map((b) => packPlan(b.plan || [], PW * 0.93, ps));
    pf = fitGroup(texts, { w: PW, sizes: [ps] });
    hs = blocks.map((_, i) => Math.max(hf.hs[i], pf.hs[i]) + 2 * vp);
    if (hf.ok && pf.ok && hs.reduce((a, b) => a + b, 0) + (n - 1) * g <= B.h) break;
  }
  const sum = hs.reduce((a, b) => a + b, 0) + (n - 1) * g;
  console.error('DBG rows', hf.ok, pf.ok, sum, B.h, hf.size, pf.size, JSON.stringify(hf.lines), JSON.stringify(pf.lines));
  if (!hf.ok || !pf.ok || sum > B.h + 0.5) c.warn('plan wykładu nie mieści się – skróć tytuły albo hasła bloków');
  // wolne miejsce: wiersze rosną równo (do 120 px wysokości minimalnej i najwyżej o 60 px każdy)
  const extra = Math.max(0, Math.min(60, (B.h - sum) / n));
  let y = B.y;
  blocks.forEach((b, i) => {
    const rh = Math.max(Math.min(120, (B.h - (n - 1) * g) / n), hs[i] + extra);
    c.card(B.x, y, B.w, rh);
    c.text(B.x + pad, y, LW, rh, String(b.k), { size: 40, font: 'x', color: K.zielen, valign: 'middle', lh: 0.85, name: 'Litera bloku' });
    c.text(B.x + pad + LW, y, TW, rh, b.title, { size: hf.size, font: 'x', lh: 0.92, valign: 'middle', name: 'Tytuł bloku' });
    c.seg(B.x + pad + LW + TW + 24, y + 22, B.x + pad + LW + TW + 24, y + rh - 22, { color: K.linie, sw: 0.75 });
    c.text(B.x + pad + LW + TW + 48, y, PW, rh, texts[i], { size: pf.size, color: K.las, valign: 'middle', name: 'Hasła' });
    y += rh + g;
  });
}

export const BIB_GROUPS = [['bazowy', 'Podręcznik bazowy'], ['uzup', 'Literatura uzupełniająca'], ['wytyczne', 'Wytyczne i przeglądy'], ['ryciny', 'Źródła rycin']];
const BIB = { size: 16, pad: 40, headH: 46, gap: 14, groupGap: 22 };

/** Dzieli bibliografię na strony: najwyżej 7 pozycji i tyle, ile mieści pole treści. */
export function biblioPages(biblio, bodyH, bodyW) {
  const iw = bodyW - 2 * BIB.pad, avail = bodyH - 2 * BIB.pad;
  const pages = [];
  let cur = null, used = 0, count = 0;
  const open = () => { cur = []; pages.push(cur); used = 0; count = 0; };
  for (const [key, label] of BIB_GROUPS) {
    const items = biblio[key] || [];
    let grp = null;
    items.forEach((t) => {
      const h = wrap(nb(t), { size: BIB.size, w: iw - 44 }).lines * lineH(BIB.size);
      const add = h + BIB.gap + (grp ? 0 : BIB.headH + (cur && cur.length ? BIB.groupGap : 0));
      if (!cur || count >= 7 || used + add > avail) { open(); grp = null; }
      if (!grp) { grp = { label, items: [], cont: items.indexOf(t) > 0 }; used += BIB.headH + (cur.length ? BIB.groupGap : 0); cur.push(grp); }
      grp.items.push({ t, h }); used += h + BIB.gap; count++;
    });
  }
  return pages;
}

export function bibliografia(c, B, groups) {
  const { pad } = BIB;
  let need = 2 * pad;
  groups.forEach((g, gi) => { need += BIB.headH + (gi ? BIB.groupGap : 0) + g.items.reduce((a, it) => a + it.h + BIB.gap, 0); });
  const H = Math.min(B.h, need);
  if (need > B.h + 1) c.warn('bibliografia nie mieści się – pozycja jest zbyt długa');
  c.card(B.x, B.y, B.w, H);
  let y = B.y + pad, n = 0;
  groups.forEach((g, gi) => {
    if (gi) y += BIB.groupGap;
    c.caps(B.x + pad, y - 4, B.w - 2 * pad, g.label + (g.cont ? ' (cd.)' : ''));
    y += BIB.headH;
    g.items.forEach((it) => {
      c.ellipse(B.x + pad + 6, y + BIB.size * 2 * 0.70, 10, { fill: K.porost, name: 'Punktor' });
      c.text(B.x + pad + 44, y, B.w - 2 * pad - 44, it.h, it.t, { size: BIB.size, name: 'Pozycja bibliografii' });
      y += it.h + BIB.gap; n++;
    });
  });
}
