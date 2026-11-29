// Wzorce „Schemat” (INSTRUKCJA §8): lancuch, algorytm, osCzasu, kroki, skala, przekroj, cykl, schemat.
// Wszystko rysowane natywnymi kształtami; jedna gramatyka: rodzaje węzłów, strzałka, hamowanie, linia przerywana, strefa, legenda.
import { K, G, R_TILE, SZ, RAMP, onRamp, DOT } from './theme.mjs';
import { fit, wrap, lineH, width } from './measure.mjs';
import { cardH } from './frame.mjs';
import { fitGroup } from './types_text.mjs';

// ---------- gramatyka ----------
export const KIND = {
  stan: { fill: K.biel, stroke: K.mgla, color: K.butelka, label: 'stan, struktura' },
  proces: { fill: K.szron, stroke: K.mech, color: K.butelka, label: 'proces' },
  skutek: { fill: K.cieple, stroke: K.ciepleB, color: K.butelka, label: 'skutek, objaw' },
  lek: { fill: K.lekT, stroke: K.lekS, color: K.lekS, pill: true, label: 'lek, czynnik' },
  postepowanie: { fill: K.butelka, stroke: K.butelka, color: K.krem, label: 'postępowanie' },
};
const NODE_PAD = 18, LEG_H = 56, ARROW_CLEAR = 5;
const kindOf = (c, k) => { if (k && !KIND[k]) c.warn(`nieznany rodzaj węzła „${k}” (stan, proces, skutek, lek, postepowanie)`); return KIND[k] || KIND.stan; };
const textW = (w, k) => w - 2 * NODE_PAD - (k.pill ? 16 : 0);

/** Węzeł schematu: pole z wyśrodkowanym tekstem; dot → złota kropka na lewym górnym rogu. */
function node(c, x, y, w, h, t, kind, { dot = false, size = 18 } = {}) {
  const k = kindOf(c, kind);
  c.rect(x, y, w, h, { fill: k.fill, stroke: k.stroke, sw: 1.25, r: k.pill ? h / 2 : R_TILE, name: 'Węzeł' });
  const tw = textW(w, k);
  c.text(x + (w - tw) / 2, y + 4, tw, h - 8, t, { size, font: 's', color: k.color, align: 'center', valign: 'middle', name: 'Węzeł: tekst' });
  if (dot) { c.ellipse(x + 5, y + 5, DOT + 8, { fill: K.kosc, name: 'Kropka: tło' }); c.dot(x + 5, y + 5, true); }
}
/** Wspólny rozmiar pisma dla węzłów: texts[i] w polu ws[i] × hs[i]. */
function nodeFont(c, texts, ws, hs, kinds, sizes = SZ.node, quiet = false) {
  let res;
  for (const size of sizes) {
    const ms = texts.map((t, i) => wrap(t, { size, font: 's', w: textW(Array.isArray(ws) ? ws[i] : ws, KIND[kinds?.[i]] || KIND.stan) }));
    const ls = ms.map((m) => m.lines);
    const hh = ls.map((l) => l * lineH(size));
    res = { size, lines: ls, hs: hh, maxLines: Math.max(1, ...ls), maxH: Math.max(0, ...hh), ok: !ms.some((m) => m.over) && hh.every((v, i) => v <= (Array.isArray(hs) ? hs[i] : hs) - 12) };
    if (res.ok) return res;
  }
  if (!quiet) c.warn('tekst węzła nie mieści się przy 16 pt – skróć (2–5 słów) albo powiększ węzeł');
  return res;
}
/** Strefa: tło z etykietą wersalikami w lewym górnym rogu. */
function zone(c, x, y, w, h, label, { at = 'tl' } = {}) {
  c.rect(x, y, w, h, { fill: K.strefa, r: 22, name: 'Strefa' });
  if (!label) return;
  const ly = at[0] === 'b' ? y + h - 44 : y + 8;
  c.caps(x + 20, ly, w - 40, label, { h: 36, align: at[1] === 'r' ? 'right' : 'left' });
}
/** Prostokąt etykiety strefy dla położenia at ('tl', 'tr', 'bl', 'br'). */
function zoneLabelRect(c, x, y, w, h, label, at) {
  const lw = Math.min(w - 40, c.capsW(label) + 4);
  return { x: at[1] === 'r' ? x + w - 20 - lw : x + 20, y: at[0] === 'b' ? y + h - 44 : y + 8, w: lw, h: 36 };
}
/**
 * Legenda w dolnym pasku pola B: tylko użyte symbole.
 * used: { kinds:Set, arrow, inhib, dashed, zone }
 */
function legendPlan(B, used) {
  const entries = [];
  for (const k of Object.keys(KIND)) if (used.kinds?.has(k)) entries.push({ k, t: KIND[k].label, sw: 46 });
  if (used.arrow) entries.push({ line: 'arrow', t: 'prowadzi do', sw: 56 });
  if (used.inhib) entries.push({ line: 'inhib', t: 'hamuje', sw: 56 });
  if (used.dashed) entries.push({ line: 'dashed', t: 'sprzężenie zwrotne, droga opcjonalna', sw: 56 });
  entries.forEach((e) => { e.tw = width(e.t, 'r', 16) * 1.03 + 4; });
  const wOf = (arr) => arr.reduce((a, e) => a + e.sw + e.tw, 0) + (arr.length - 1) * 22;
  if (wOf(entries) <= B.w) return [entries];
  return [entries.filter((e) => e.k), entries.filter((e) => !e.k)];   // dwa wiersze: pola i linie
}
/** Wysokość paska legendy (0, gdy legenda niepotrzebna). */
const legendH = (B, used) => (needLegend(used) ? 20 + legendPlan(B, used).length * 38 : 0);
function legend(c, B, used) {
  const rows = legendPlan(B, used);
  rows.forEach((entries, ri) => {
    const y = B.y + B.h - (rows.length - ri) * 38;
    const sum = entries.reduce((a, e) => a + e.sw + e.tw, 0);
    const gap = Math.max(22, Math.min(40, (B.w - sum) / Math.max(1, entries.length - 1)));
    if (sum + (entries.length - 1) * 22 > B.w + 1) c.warn('legenda schematu nie mieści się w wierszu');
    let x = B.x;
    entries.forEach((e) => {
      if (e.k) {
        const kd = KIND[e.k];
        c.rect(x, y + 6, 36, 24, { fill: kd.fill, stroke: kd.stroke, sw: 1, r: kd.pill ? 12 : 6, name: 'Legenda: symbol' });
      } else {
        if (e.line === 'arrow') c.seg(x, y + 18, x + 44, y + 18, { arrow: true });
        if (e.line === 'dashed') c.seg(x, y + 18, x + 44, y + 18, { arrow: true, dash: 'dash' });
        if (e.line === 'inhib') { c.seg(x, y + 18, x + 40, y + 18, { sw: 2 }); c.tbar(x + 40, y + 18, 'h', { len: 20 }); }
      }
      c.text(x + e.sw, y, e.tw, 36, e.t, { size: 16, color: K.las, valign: 'middle', wrap: false, name: 'Legenda' });
      x += e.sw + e.tw + gap;
    });
  });
}
const needLegend = (used) => (used.kinds?.size || 0) > 1 || used.inhib || used.dashed;
/** Strzałka pozioma lub pionowa między punktami z odstępem od węzłów. */
function arrow(c, x1, y1, x2, y2, o = {}) {
  const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1);
  c.seg(x1 + dx * ARROW_CLEAR, y1 + dy * ARROW_CLEAR, x2 - dx * ARROW_CLEAR, y2 - dy * ARROW_CLEAR, { arrow: true, ...o });
}

// ---------- łańcuch przyczynowo-skutkowy ----------
export function lancuch(c, s, B) {
  const nodes = s.nodes || [], n = nodes.length, inhib = s.inhib || [], zones = s.zones || [];
  if (n < 3 || n > 8) c.warn(`łańcuch: ${n} węzłów (zakres 3–8)`);
  const used = { kinds: new Set(nodes.map((q) => (KIND[q.kind] ? q.kind : 'stan'))), arrow: true, inhib: inhib.length > 0 };
  if (inhib.length) used.kinds.add('lek');
  const leg = needLegend(used);
  const lf = s.lead ? fit(s.lead, { w: B.w, sizes: [22, 20, 18], maxLines: 2 }) : null;
  if (lf && !lf.ok) c.warn('zdanie wprowadzające schematu ma ponad 2 wiersze');
  const top = B.y + (lf ? lf.h + 24 : 0), availH = B.h - (lf ? lf.h + 24 : 0) - legendH(B, used);
  // podział na rzędy (tak, żeby hamowanie nie wypadało na przejściu między rzędami)
  let per = n <= 4 ? n : Math.ceil(n / 2);
  if (n > 4 && inhib.some((q) => q.at === per)) per = inhib.some((q) => q.at === per + 1) || per + 1 > 5 ? per - 1 : per + 1;
  const rows = n <= per ? [[0, n]] : [[0, per], [per, n]];
  const maxPer = Math.max(...rows.map((r) => r[1] - r[0]));
  const hasZ = zones.length > 0, zp = 18, RG = hasZ ? 48 : 64;
  // pas etykiety strefy (zTop) i dolny margines strefy (zBot) rezerwujemy w każdym rzędzie, w którym leży jakaś strefa
  const rowZ = rows.map((r) => zones.some((z) => Math.max(z.from, r[0]) <= Math.min(z.to, r[1] - 1)));
  const zTopR = rowZ.map((v) => (v ? 52 : 0)), zBotR = rowZ.map((v) => (v ? zp : 0));
  const gap = maxPer <= 3 ? 96 : maxPer === 4 ? 72 : 60;
  const nodeW = Math.min(440, (B.w - (maxPer - 1) * gap - (hasZ ? 2 * zp : 0)) / maxPer);
  const rowInh = rows.map((r) => inhib.some((q) => q.at >= r[0] && q.at < r[1]));
  const INH = 66;   // pigułka 46 + początek linii hamowania
  const fixed = rows.reduce((a, r, i) => a + (rowInh[i] ? INH : 0) + zTopR[i] + zBotR[i], 0) + (rows.length - 1) * RG;
  const maxNodeH = Math.min(240, (availH - fixed) / rows.length);
  const nf = nodeFont(c, nodes.map((q) => q.t), nodeW, maxNodeH, nodes.map((q) => q.kind), rows.length === 1 ? [24, 22, 20, 18, 17, 16] : [22, 20, 18, 17, 16]);
  const nodeH = Math.max(Math.min(maxNodeH, 104), Math.min(maxNodeH, nf.maxH + 48), Math.min(maxNodeH, rows.length === 1 ? 190 : 130));
  const total = fixed + rows.length * nodeH;
  const rowW = maxPer * nodeW + (maxPer - 1) * gap;
  const x0 = B.x + (B.w - rowW) / 2;
  if (lf) c.text(B.x, B.y, B.w, lf.h, s.lead, { size: lf.size, name: 'Wprowadzenie' });
  // położenia
  const pos = [];
  let y = top + Math.max(0, (availH - total) / 2);
  const rowY = [];
  rows.forEach((r, ri) => {
    y += (rowInh[ri] ? INH : 0) + zTopR[ri];
    rowY.push(y);
    for (let i = r[0]; i < r[1]; i++) pos[i] = { x: x0 + (i - r[0]) * (nodeW + gap), y, row: ri };
    y += nodeH + zBotR[ri] + RG;
  });
  // wejście od góry do pierwszego węzła rzędu (strzałka z rzędu wyżej, hamowanie): domyślnie środek węzła
  const entryX = {};
  rows.forEach((r, ri) => { if (ri > 0 || inhib.some((q) => q.at === r[0])) entryX[r[0]] = pos[r[0]].x + nodeW / 2; });
  // strefy: prostokąty, potem etykiety w pasie nad węzłami strefy (jeden wiersz, bez łamania)
  const zr = [];
  zones.forEach((z) => rows.forEach((r, ri) => {
    const a = Math.max(z.from, r[0]), b = Math.min(z.to, r[1] - 1);
    if (a > b) return;
    zr.push({ z, ri, a, b, x: pos[a].x - zp, y: rowY[ri] - zTopR[ri], w: pos[b].x + nodeW - pos[a].x + 2 * zp, h: zTopR[ri] + nodeH + zBotR[ri] });
  }));
  zr.forEach((q) => {
    if (!q.z.label) return;
    const same = zr.filter((o) => o !== q && o.ri === q.ri);
    // granice pasa: sąsiednie strefy w tym rzędzie (z odstępem 12 px) i krawędzie pola
    const L = Math.max(B.x, ...same.filter((o) => o.x < q.x).map((o) => o.x + o.w + 12));
    const R = Math.min(B.x + B.w, ...same.filter((o) => o.x > q.x).map((o) => o.x - 12));
    // pismo etykiety 16 pt, przy długiej etykiecie 15–14 pt, żeby zmieściła się w tle strefy
    let size = SZ.label, lw = c.capsW(q.z.label, size);
    for (const sz of [15, 14]) { if (lw <= q.w - 40) break; size = sz; lw = c.capsW(q.z.label, sz); }
    for (const sz of [13, 12]) { if (lw <= R - L - 8) break; size = sz; lw = c.capsW(q.z.label, sz); }   // awaryjnie: nie nachodzi na sąsiednią strefę
    let lx = q.x + 20;
    if (lx + lw > q.x + q.w - 20) lx = q.x + q.w / 2 - lw / 2;   // nadal dłuższa niż strefa: wyśrodkowana, wychodzi poza tło
    lx = Math.max(L + 4, Math.min(lx, R - 4 - lw));
    if (lw > q.w - 16) c.warn(`etykieta strefy „${q.z.label}” jest dłuższa niż strefa – skróć`);
    const ex = entryX[q.a];
    if (ex !== undefined && lx < ex + 14 && lx + lw > ex - 14) {
      // pas nad pierwszym węzłem przecina wejście z góry: etykieta na prawo od wejścia albo wejście na prawo od etykiety
      const right = q.x + q.w - 20 - lw;
      if (right >= ex + 14) lx = right;
      else if (lx + lw + 18 <= pos[q.a].x + nodeW - 24) entryX[q.a] = lx + lw + 18;
      else if (lx - 18 >= pos[q.a].x + 24) entryX[q.a] = lx - 18;
      else c.warn(`etykieta strefy „${q.z.label}” koliduje ze strzałką wchodzącą do węzła ${q.a + 1} – skróć`);
    }
    q.lab = { x: lx, w: lw, size };
  });
  zr.forEach((q) => {
    c.rect(q.x, q.y, q.w, q.h, { fill: K.strefa, r: 22, name: 'Strefa' });
  });
  zr.forEach((q) => {
    if (q.lab) c.text(q.lab.x, q.y + 8, q.lab.w + 8, 36, q.z.label, { size: q.lab.size, font: 's', color: K.las, caps: true, track: 1.2, valign: 'middle', wrap: false, name: 'Etykieta' });
  });
  // strzałki
  for (let i = 0; i < n - 1; i++) {
    const a = pos[i], b = pos[i + 1];
    if (a.row === b.row) arrow(c, a.x + nodeW, a.y + nodeH / 2, b.x, b.y + nodeH / 2);
    else {
      const cy = a.y + nodeH + zBotR[a.row] + (rowInh[b.row] ? 14 : RG / 2);   // kanał między rzędami (nad pigułkami hamowania)
      const bx = entryX[i + 1] ?? b.x + nodeW / 2;
      c.poly([[a.x + nodeW / 2, a.y + nodeH + ARROW_CLEAR], [a.x + nodeW / 2, cy], [bx, cy], [bx, b.y - ARROW_CLEAR]], { arrow: true });
    }
  }
  // węzły
  nodes.forEach((q, i) => node(c, pos[i].x, pos[i].y, nodeW, nodeH, q.t, q.kind, { dot: q.dot, size: nf.size }));
  // hamowanie: pigułka nad przejściem do węzła `at`
  const lk = KIND.lek;
  inhib.forEach((q) => {
    if (!(q.at >= 0 && q.at < n)) { c.warn(`hamowanie: indeks at=${q.at} poza zakresem węzłów`); return; }
    const p = pos[q.at], first = rows.some((r) => r[0] === q.at);
    const cx = first ? entryX[q.at] : p.x - gap / 2;
    // pigułka może być szersza niż przerwa między węzłami, jeśli sąsiednie przejścia w tym rzędzie nie mają hamowania
    const row = rows[p.row];
    const nb2 = inhib.some((o) => o !== q && Math.abs(o.at - q.at) === 1 && o.at >= row[0] && o.at < row[1]);
    const maxPW = Math.min(nb2 ? nodeW + gap - 44 : 2 * nodeW + gap - 60, 2 * Math.min(cx - B.x, B.x + B.w - cx));
    const pf = fit(q.t, { w: maxPW - 44, sizes: [18, 17, 16], font: 's', maxLines: 1 });
    if (!pf.ok) c.warn('nazwa czynnika hamującego nie mieści się w jednym wierszu – skróć');
    const pw = Math.min(maxPW, Math.max(120, pf.maxW / 0.98 + 52)), ph = 46;
    const py = p.y - zTopR[p.row] - INH + 2;
    c.rect(cx - pw / 2, py, pw, ph, { fill: lk.fill, stroke: lk.stroke, sw: 1.25, r: ph / 2, name: 'Czynnik hamujący' });
    c.text(cx - pw / 2 + 22, py, pw - 44, ph, q.t, { size: pf.size, font: 's', color: lk.color, align: 'center', valign: 'middle', name: 'Czynnik hamujący: tekst' });
    const yEnd = first ? p.y - 10 : p.y + nodeH / 2 - 12;
    c.seg(cx, py + ph + 3, cx, yEnd, { sw: 2, name: 'Hamowanie' });
    c.tbar(cx, yEnd, 'v');
  });
  if (leg) legend(c, B, used);
}

// ---------- algorytm (drzewo decyzji) ----------
// Małe drzewa (do 4 liści i 2 poziomów pytań) rosną z góry na dół; większe z lewej do prawej,
// bo liście jeden pod drugim mają miejsce na tekst.
export function algorytm(c, s, B) {
  const all = [];
  let leafCount = 0, maxDepth = 0;
  const walk = (nd, depth, parent, label) => {
    const me = { nd, depth, parent, label, kids: [], leaf: !nd || !nd.opts };
    all.push(me); maxDepth = Math.max(maxDepth, depth);
    if (me.leaf) { me.slot = leafCount++; me.lo = me.hi = me.slot; }
    else { (nd.opts || []).forEach((o) => me.kids.push(walk(o.next, depth + 1, me, o.l))); me.lo = me.kids[0].lo; me.hi = me.kids[me.kids.length - 1].hi; }
    return me;
  };
  const root = walk(s.root || { a: '' }, 0, null, null);
  if (leafCount > 6) c.warn(`algorytm: ${leafCount} liści (limit 6) – podziel na dwa slajdy`);
  if (maxDepth > 3) c.warn(`algorytm: głębokość ${maxDepth} (limit 3)`);
  const levels = maxDepth + 1;
  const leaves = all.filter((m) => m.leaf), qs = all.filter((m) => !m.leaf);
  const txt = (m) => (m.leaf ? m.nd?.a || '' : m.nd.q || '');
  const kinds = all.map((m) => (m.leaf ? 'postepowanie' : 'stan'));
  if (leafCount <= 4 && maxDepth <= 2) return algVertical();
  return algHorizontal();

  function algVertical() {
    const slotW = B.w / leafCount;
    const leafW = Math.min(slotW - 28, 460);
    leaves.forEach((m) => { m.w = leafW; m.cx = B.x + (m.slot + 0.5) * slotW; });
    const setQ = (m) => { if (m.leaf) return; m.kids.forEach(setQ); m.cx = (m.kids[0].cx + m.kids[m.kids.length - 1].cx) / 2; m.w = Math.min(600, Math.max(leafW, (m.hi - m.lo + 1) * slotW - 28), 2 * (m.cx - B.x), 2 * (B.x + B.w - m.cx)); };
    setQ(root);
    const vGapMin = 96;
    // wysokość każdego poziomu z osobna; wspólny rozmiar pisma
    let nf, lvH;
    for (const size of [24, 22, 20, 18, 17, 16]) {
      nf = nodeFont(c, all.map(txt), all.map((m) => m.w), 9999, kinds, [size], true);
      lvH = Array.from({ length: levels }, (_, d) => Math.max(104, ...all.filter((m) => m.depth === d).map((m) => nf.hs[all.indexOf(m)] + 48)));
      if (nf.ok && lvH.reduce((a, b) => a + b, 0) + maxDepth * vGapMin <= B.h) break;
      if (size === 16) c.warn('tekst węzła nie mieści się przy 16 pt – skróć albo podziel algorytm');
    }
    const sumH = lvH.reduce((a, b) => a + b, 0);
    const vGap = Math.max(vGapMin, Math.min(150, (B.h - sumH) / Math.max(1, maxDepth)));
    let y = B.y + Math.max(0, (B.h - sumH - maxDepth * vGap) / 2);
    const lvY = lvH.map((h) => { const v = y; y += h + vGap; return v; });
    all.forEach((m) => { m.y = lvY[m.depth]; m.h = lvH[m.depth]; });
    qs.forEach((m) => {
      const yb = m.y + m.h, bus = yb + Math.max(42, vGap * 0.44);
      m.kids.forEach((k) => c.poly([[m.cx, yb + ARROW_CLEAR], [m.cx, bus], [k.cx, bus], [k.cx, k.y - ARROW_CLEAR]], { arrow: true }));
      m.kids.forEach((k) => {
        if (!k.label) return;
        const span = m.kids.length > 1 ? Math.abs(m.kids[1].cx - m.kids[0].cx) : slotW;
        const need = width(String(k.label), 's', 16) * 1.04 + 32;
        if (need > span - 14) c.warn(`etykieta gałęzi „${k.label}” jest za długa – skróć`);
        const lw = Math.min(span - 14, need);
        c.rect(k.cx - lw / 2, bus - 19, lw, 38, { fill: K.kosc, stroke: K.patyna, sw: 1, r: 19, name: 'Gałąź' });
        c.text(k.cx - lw / 2, bus - 19, lw, 38, String(k.label), { size: 16, font: 's', color: K.butelka, align: 'center', valign: 'middle', wrap: false, name: 'Gałąź: etykieta' });
      });
    });
    all.forEach((m, i) => node(c, m.cx - m.w / 2, m.y, m.w, m.h, txt(m), kinds[i], { size: nf.size, dot: m.nd?.dot }));
  }

  function algHorizontal() {
    const hGap = 118, colW = (B.w - maxDepth * hGap) / levels;
    const slotH = B.h / leafCount, vg = 14;
    all.forEach((m) => { m.x = B.x + m.depth * (colW + hGap); m.w = colW; });
    leaves.forEach((m) => { m.cy = B.y + (m.slot + 0.5) * slotH; });
    const setQ = (m) => { if (m.leaf) return; m.kids.forEach(setQ); m.cy = (m.kids[0].cy + m.kids[m.kids.length - 1].cy) / 2; };
    setQ(root);
    const maxNodeH = slotH - vg;
    const nf = nodeFont(c, all.map(txt), colW, maxNodeH, kinds, [20, 18, 17, 16]);
    all.forEach((m, i) => { m.h = Math.min(maxNodeH, Math.max(m.leaf ? Math.min(maxNodeH, 84) : 96, nf.hs[i] + 32)); m.y = m.cy - m.h / 2; });
    qs.forEach((m) => {
      const xr = m.x + m.w, bus = xr + 28;
      m.kids.forEach((k) => c.poly([[xr + ARROW_CLEAR, m.cy], [bus, m.cy], [bus, k.cy], [k.x - ARROW_CLEAR, k.cy]], { arrow: true }));
      m.kids.forEach((k) => {
        if (!k.label) return;
        // etykieta gałęzi nad odcinkiem dochodzącym do węzła
        const room = hGap - 28 - 12, lw = width(String(k.label), 's', 16) * 1.04;
        if (lw > room) c.warn(`etykieta gałęzi „${k.label}” jest za długa (w układzie poziomym do ok. 7 znaków) – skróć`);
        c.text(bus + 6, k.cy - 40, room, 36, String(k.label), { size: 16, font: 's', color: K.las, align: 'left', valign: 'bottom', wrap: false, name: 'Gałąź: etykieta' });
      });
    });
    all.forEach((m, i) => node(c, m.x, m.y, m.w, m.h, txt(m), kinds[i], { size: nf.size, dot: m.nd?.dot }));
  }
}

// ---------- oś czasu ----------
export function osCzasu(c, s, B) {
  const pts = s.points || [], n = pts.length;
  if (n < 3 || n > 7) c.warn(`oś czasu: ${n} punktów (zakres 3–7)`);
  const alt = n >= 6;
  const up = alt ? pts.map((_, i) => i).filter((i) => i % 2 === 0) : [], down = alt ? pts.map((_, i) => i).filter((i) => i % 2 === 1) : pts.map((_, i) => i);
  const step = B.w / n, pad = 22, cg = 16;
  const cwOf = (group) => (B.w - (group.length - 1) * cg) / group.length;
  const TICK = 24, AX = 34;
  const availCard = alt ? (B.h - AX - 2 * TICK) / 2 : B.h - AX - TICK;
  const measure = (group, sizes) => {
    if (!group.length) return null;
    const w = cwOf(group) - 2 * pad;
    let r;
    for (const sz of sizes) {
      const whenS = sz + 4, hS = sz + 2;
      const hs = group.map((i) => {
        const p = pts[i];
        return wrap(p.when, { size: whenS, font: 'x', w: w - 30 }).lines * lineH(whenS, 0.92) + 8 + (p.h ? wrap(p.h, { size: hS, font: 'x', w }).lines * lineH(hS, 0.95) + 6 : 0) + (p.t ? wrap(p.t, { size: sz, w }).lines * lineH(sz) : 0);
      });
      r = { sz, whenS, hS, hs, need: Math.max(...hs) + 2 * pad, w };
      r.ok = r.need <= availCard;
      if (r.ok) break;
    }
    return r;
  };
  const sizes = [20, 18, 17, 16];
  let mu = measure(up, sizes), md = measure(down, sizes);
  const common = Math.min(mu ? mu.sz : 99, md.sz);
  if (mu) mu = measure(up, [common]); md = measure(down, [common]);
  if ((mu && !mu.ok) || !md.ok) c.warn('opis punktu osi czasu nie mieści się przy 16 pt – skróć');
  const hU = mu ? Math.min(availCard, mu.need) : 0, hD = Math.min(availCard, alt ? md.need : Math.max(md.need, Math.min(availCard, md.need / 0.7)));
  const total = (alt ? hU + TICK : 0) + AX + TICK + hD;
  const y0 = B.y + Math.max(0, (B.h - total) / 2);
  const axisY = y0 + (alt ? hU + TICK : 0) + AX / 2;
  // oś ze strzałką czasu
  c.seg(B.x, axisY, B.x + B.w - 4, axisY, { arrow: true, sw: 1.5, name: 'Oś czasu' });
  const drawCards = (group, m, yCard, hCard, above) => {
    const cw = cwOf(group);
    group.forEach((i, k) => {
      const p = pts[i], x = B.x + k * (cw + cg), mx = B.x + (i + 0.5) * step;
      c.seg(mx, axisY, mx, above ? yCard + hCard : yCard, { color: K.zielen, sw: 1.5, name: 'Znacznik' });
      c.card(x, yCard, cw, hCard, { r: R_TILE, name: 'Punkt osi' });
      if (p.dot) c.dot(x + cw - 26, yCard + 26, true);
      let y = yCard + pad;
      const wh = wrap(p.when, { size: m.whenS, font: 'x', w: m.w - 30 }).lines * lineH(m.whenS, 0.92);
      c.text(x + pad, y, m.w - 30, wh, p.when, { size: m.whenS, font: 'x', color: K.zielen, lh: 0.92, name: 'Kiedy' });
      y += wh + 8;
      if (p.h) { const hh = wrap(p.h, { size: m.hS, font: 'x', w: m.w }).lines * lineH(m.hS, 0.95); c.text(x + pad, y, m.w, hh, p.h, { size: m.hS, font: 'x', lh: 0.95, name: 'Punkt osi: nagłówek' }); y += hh + 6; }
      if (p.t) c.text(x + pad, y, m.w, hCard - (y - yCard) - pad + 8, p.t, { size: m.sz, name: 'Punkt osi: opis' });
    });
  };
  if (alt) drawCards(up, mu, y0, hU, true);
  drawCards(down, md, axisY + AX / 2 + TICK, hD, false);
  pts.forEach((p, i) => c.ellipse(B.x + (i + 0.5) * step, axisY, 26, { fill: K.zielen, stroke: K.kosc, sw: 3, name: 'Punkt na osi' }));
}

// ---------- kroki zabiegu ----------
export function kroki(c, s, B) {
  let capCut = 0;
  if (s.caption) {   // podpis źródła ryciny (np. ryciny w krokach) na dole pola, na pełną szerokość, do 3 wierszy
    const f = fit(s.caption, { w: B.w, sizes: [SZ.caption, 12], maxLines: 3 });
    const capH = f.h + 14;
    c.caption(B.x, B.y + B.h - f.h, B.w, s.caption);
    B = { ...B, h: B.h - capH };
    capCut = capH;   // wysokość podpisu odejmujemy od rycin w krokach, nie od tekstu
  }
  const steps = s.steps || [], n = steps.length;
  if (n < 3 || n > 6) c.warn(`kroki: ${n} kroków (zakres 3–6)`);
  const per = n <= 4 ? n : 3, rows = Math.ceil(n / per);
  const gap = 44, rowGap = 60, pad = 24;
  const cw = (B.w - (per - 1) * gap) / per, ch0 = (B.h - (rows - 1) * rowGap) / rows;
  const anyImg = steps.some((q) => q.img);
  const sideImg = anyImg && rows > 1;          // przy dwóch rzędach obraz z lewej strony karty
  const imgW = sideImg ? Math.round(cw * 0.4) : cw - 2 * pad;
  const tw = sideImg ? cw - 2 * pad - imgW - 20 : cw - 2 * pad;
  const BD = 48;
  const hf = fitGroup(steps.map((q) => q.h || ''), { w: tw - BD - 14, sizes: [22, 20, 18], font: 'x', lh: 0.92, maxLines: 3 });
  if (!hf.ok) c.warn('nagłówek kroku nie mieści się – skróć');
  const headH = Math.max(BD, hf.maxH);
  const imgH = anyImg && !sideImg ? Math.max(80, Math.min(ch0 * 0.44, imgW * 0.75) - capCut) : 0;
  const tf = fitGroup(steps.map((q) => q.t || ''), { w: tw, h: ch0 - 2 * pad - headH - 12 - (imgH ? imgH + 18 : 0), sizes: [20, 18, 17, 16] });
  if (!tf.ok) c.warn('opis kroku nie mieści się przy 16 pt – skróć');
  const need = 2 * pad + headH + 12 + tf.maxH + (imgH ? imgH + 18 : 0);
  const ch = Math.min(ch0, Math.max(need, rows === 1 ? need / 0.72 : need));
  const pos = steps.map((_, i) => ({ x: B.x + (i % per) * (cw + gap), y: B.y + Math.floor(i / per) * (ch + rowGap), row: Math.floor(i / per) }));
  for (let i = 0; i < n - 1; i++) {
    const a = pos[i], b = pos[i + 1];
    if (a.row === b.row) arrow(c, a.x + cw, a.y + ch / 2, b.x, b.y + ch / 2);
    else { const cy = a.y + ch + rowGap / 2; c.poly([[a.x + cw / 2, a.y + ch + ARROW_CLEAR], [a.x + cw / 2, cy], [b.x + cw / 2, cy], [b.x + cw / 2, b.y - ARROW_CLEAR]], { arrow: true }); }
  }
  steps.forEach((q, i) => {
    const { x, y } = pos[i];
    c.card(x, y, cw, ch, { r: R_TILE, name: 'Krok' });
    let tx = x + pad, ty = y + pad;
    if (q.img && sideImg) { c.image(q.img, x + pad, y + pad, imgW, ch - 2 * pad, { r: 10, ay: 'c', alt: q.h }); }
    if (sideImg) tx += imgW + 20;
    if (imgH) { if (q.img) c.image(q.img, x + pad, y + pad, imgW, imgH, { r: 10, alt: q.h }); ty += imgH + 18; }
    c.badge(tx + BD / 2, ty + BD / 2, BD, i + 1, { size: 20 });
    c.text(tx + BD + 14, ty, tw - BD - 14, headH, q.h || '', { size: hf.size, font: 'x', lh: 0.92, valign: 'middle', name: 'Krok: nagłówek' });
    c.text(tx, ty + headH + 12, tw, ch - (ty - y) - headH - 12 - pad + 8, q.t || '', { size: tf.size, name: 'Krok: opis' });
  });
}

// ---------- skala ----------
// Schodki o rosnącej wysokości i natężeniu zieleni. Do 4 stopni opis stoi pod każdym schodkiem;
// przy 5–6 stopniach (albo długich opisach) opisy tworzą siatkę 2 kolumn pod schodkami.
export function skala(c, s, B) {
  const lv = s.levels || [], n = lv.length;
  if (n < 3 || n > 6) c.warn(`skala: ${n} stopni (zakres 3–6)`);
  const gap = 16, cw = (B.w - (n - 1) * gap) / n, pad = 24, AXH = 70;
  const col = (i) => RAMP[Math.round(i * (RAMP.length - 1) / Math.max(1, n - 1))];
  const hf = fitGroup(lv.map((q) => q.h || ''), { w: cw - 2 * pad, sizes: [22, 20, 18], font: 'x', lh: 0.92, maxLines: 2 });
  if (!hf.ok) c.warn('nazwa stopnia skali nie mieści się w 2 wierszach – skróć');
  const bMin = hf.maxH + 28;
  const stairs = (base, bMax) => lv.forEach((q, i) => {
    const x = B.x + i * (cw + gap), bh = bMin + (n > 1 ? (bMax - bMin) * i / (n - 1) : 0);
    c.rect(x, base - bh, cw, bh, { fill: col(i), r: R_TILE, name: 'Stopień' });
    c.text(x + pad, base - hf.maxH - 14, cw - 2 * pad, hf.maxH, q.h || '', { size: hf.size, font: 'x', lh: 0.92, color: onRamp(col(i)), valign: 'bottom', name: 'Stopień: nazwa' });
  });
  const axis = (ay) => { c.seg(B.x, ay, B.x + B.w - 4, ay, { arrow: true, name: 'Oś nasilenia' }); if (s.axis) c.caps(B.x, ay + 6, B.w, s.axis, { h: 34 }); };
  const under = n <= 4 ? fitGroup(lv.map((q) => q.t || ''), { w: cw - 2 * pad - 26, h: B.h - bMin - 120 - 8 - AXH - 2 * pad, sizes: [20, 18, 17, 16] }) : { ok: false };
  if (under.ok) {
    const bMax = bMin + 120, needC = under.maxH + 2 * pad;
    const cH = Math.min(B.h - bMax - 8 - AXH, Math.max(needC, needC / 0.7));
    const y0 = B.y + Math.max(0, (B.h - (bMax + 8 + cH + AXH)) / 2), base = y0 + bMax;
    stairs(base, bMax);
    lv.forEach((q, i) => {
      const x = B.x + i * (cw + gap);
      c.card(x, base + 8, cw, cH, { r: R_TILE, name: 'Stopień: opis' });
      if (q.dot) c.dot(x + cw - 24, base + 8 + 24, true);
      c.text(x + pad, base + 8 + pad, cw - 2 * pad - 26, cH - 2 * pad + 8, q.t || '', { size: under.size, name: 'Stopień: tekst' });
    });
    axis(base + 8 + cH + 24);
    return;
  }
  // siatka opisów: 2 kolumny, kolejność kolumnami (1–3 z lewej, 4–6 z prawej)
  const rows = Math.ceil(n / 2), gw = (B.w - G) / 2, SWT = 44;
  const hW = Math.min(300, Math.max(...lv.map((q) => width(String(q.h || ''), 'x', 20))) + 24);
  const tw = gw - 2 * 24 - SWT - 16 - hW - DOT - 14;
  const bMax = bMin + 96;
  const availG = B.h - bMax - AXH - 12;
  const tf = fitGroup(lv.map((q) => q.t || ''), { w: tw, h: (availG - (rows - 1) * 10) / rows - 20, sizes: [20, 18, 17, 16] });
  if (!tf.ok) c.warn('opis stopnia skali nie mieści się przy 16 pt – skróć');
  const rh = Math.min((availG - (rows - 1) * 10) / rows, Math.max(72, tf.maxH + 28));
  const total = bMax + AXH + 12 + rows * rh + (rows - 1) * 10;
  const y0 = B.y + Math.max(0, (B.h - total) / 2), base = y0 + bMax;
  stairs(base, bMax);
  axis(base + 22);
  const gy = base + AXH + 12;
  lv.forEach((q, i) => {
    const cix = Math.floor(i / rows), rix = i % rows;
    const x = B.x + cix * (gw + G), y = gy + rix * (rh + 10);
    c.card(x, y, gw, rh, { r: R_TILE, name: 'Stopień: opis' });
    c.rect(x + 24, y + (rh - SWT) / 2, SWT, SWT, { fill: col(i), r: 10, name: 'Stopień: kolor' });
    c.text(x + 24 + SWT + 16, y, hW, rh, q.h || '', { size: 20, font: 'x', lh: 0.92, valign: 'middle', name: 'Stopień: nazwa' });
    c.text(x + 24 + SWT + 16 + hW, y, tw, rh, q.t || '', { size: tf.size, valign: 'middle', name: 'Stopień: tekst' });
    if (q.dot) c.dot(x + gw - 24 - DOT / 2, y + rh / 2, true);
  });
}

// ---------- przekrój warstwowy ----------
export function przekroj(c, s, B) {
  const ly = s.layers || [], n = ly.length;
  if (n < 3 || n > 6) c.warn(`przekrój: ${n} warstw (zakres 3–6)`);
  let x0 = B.x, W = B.w;
  if (s.img) {
    const im = c.imgInfo(s.img), maxW = B.w * 0.36;
    const capH = s.caption ? lineH(SZ.caption) + 10 : 0;
    let iw = maxW, ih = B.h - capH;
    if (im) { const k = Math.min(maxW / im.w, (B.h - capH) / im.h); iw = im.w * k; ih = im.h * k; }
    c.image(s.img, B.x, B.y, iw, ih, { info: im, ax: 'l', ay: 't', alt: s.title });
    if (s.caption) c.caption(B.x, B.y + ih + 10, iw, s.caption);
    x0 = B.x + iw + 40; W = B.w - iw - 40;
  }
  const g = 6, bw = Math.min(520, W * 0.34), slot = (B.h - (n - 1) * g) / n;
  const bh = Math.min(slot, 150), total = n * bh + (n - 1) * g, y0 = B.y + (B.h - total) / 2;
  const hf = fitGroup(ly.map((q) => q.h || ''), { w: bw - 40, h: bh - 12, sizes: [22, 20, 18, 16], font: 'x', lh: 0.92 });
  if (!hf.ok) c.warn('nazwa warstwy nie mieści się – skróć');
  const tx = x0 + bw + 44, tw = W - bw - 44 - DOT - 22;
  const tf = fitGroup(ly.map((q) => q.t || ''), { w: tw, h: bh - 8, sizes: [22, 20, 18] });
  if (!tf.ok) c.warn('opis warstwy nie mieści się przy 18 pt – skróć');
  ly.forEach((q, i) => {
    const y = y0 + i * (bh + g);
    const col = RAMP[Math.round(i * (RAMP.length - 2) / Math.max(1, n - 1))];
    c.rect(x0, y, bw, bh, { fill: col, r: R_TILE, name: 'Warstwa' });
    c.text(x0 + 20, y + 4, bw - 40, bh - 8, q.h || '', { size: hf.size, font: 'x', lh: 0.92, color: onRamp(col), align: 'center', valign: 'middle', name: 'Warstwa: nazwa' });
    c.seg(x0 + bw + 8, y + bh / 2, tx - 10, y + bh / 2, { color: K.patyna, sw: 1, name: 'Odnośnik' });
    if (i > 0) c.seg(tx, y - g / 2, x0 + W, y - g / 2, { color: K.linie, sw: 0.75 });
    c.dot(tx + DOT / 2, y + bh / 2, !!q.dot);
    c.text(tx + DOT + 22, y + 4, tw, bh - 8, q.t || '', { size: tf.size, valign: 'middle', name: 'Warstwa: opis' });
  });
}

// ---------- cykl ----------
const CYCLE_ANG = { 2: [-90, 90], 3: [-60, 60, 180], 4: [-45, 45, 135, 225], 5: [-72, 0, 72, 144, 216], 6: [-60, 0, 60, 120, 180, 240] };
export function cykl(c, s, B) {
  const nodes = s.nodes || [], n = nodes.length;
  if (n < 3 || n > 6) c.warn(`cykl: ${n} etapów (zakres 3–6)`);
  const ang = CYCLE_ANG[Math.max(2, Math.min(6, n))];
  const D = 68, R = Math.min(236, (B.h - D - 16) / 2);
  const cx = B.x + B.w / 2, cy = B.y + B.h / 2;
  const colW = B.w / 2 - R - D / 2 - 44, pad = 20, BD = 40;
  const right = [], left = [];
  nodes.forEach((q, i) => { const a = ang[i] * Math.PI / 180; (Math.cos(a) >= -0.01 ? right : left).push(i); });
  left.sort((a, b) => Math.sin(ang[a] * Math.PI / 180) - Math.sin(ang[b] * Math.PI / 180));
  const maxPer = Math.max(right.length, left.length), cg = 12;
  const slot = (B.h - (maxPer - 1) * cg) / maxPer;
  const hf = fitGroup(nodes.map((q) => q.h || ''), { w: colW - 2 * pad - BD - 14, sizes: maxPer >= 3 ? [20, 18] : [22, 20, 18], font: 'x', lh: 0.92, maxLines: 2 });
  const headH = Math.max(BD, hf.maxH);
  const tf = fitGroup(nodes.map((q) => q.t || ''), { w: colW - 2 * pad, h: slot - 2 * pad - headH - 8, sizes: [20, 18, 17, 16] });
  if (!tf.ok) c.warn('opis etapu cyklu nie mieści się przy 16 pt – skróć');
  const need = 2 * pad + headH + 8 + tf.maxH;
  const ch = Math.min(slot, Math.max(need, 150));
  // pierścień: łuki ze strzałkami między etapami
  const dA = ((D / 2 + 12) / R) * 180 / Math.PI;
  for (let i = 0; i < n; i++) {
    let a1 = ang[i] + dA, a2 = ang[(i + 1) % n] - dA;
    while (a2 < a1) a2 += 360;
    c.arc(cx, cy, R, a1, a2, { arrow: true, name: 'Cykl: strzałka' });
  }
  nodes.forEach((q, i) => { const a = ang[i] * Math.PI / 180; c.badge(cx + R * Math.cos(a), cy + R * Math.sin(a), D, i + 1, { size: 24 }); });
  const drawCol = (list, x) => {
    const total = list.length * ch + (list.length - 1) * cg;
    let y = B.y + (B.h - total) / 2;
    list.forEach((i) => {
      const q = nodes[i];
      c.card(x, y, colW, ch, { r: R_TILE, name: 'Etap' });
      c.badge(x + pad + BD / 2, y + pad + headH / 2, BD, i + 1, { size: 18 });
      c.text(x + pad + BD + 14, y + pad, colW - 2 * pad - BD - 14, headH, q.h || '', { size: hf.size, font: 'x', lh: 0.92, valign: 'middle', name: 'Etap: nagłówek' });
      c.text(x + pad, y + pad + headH + 8, colW - 2 * pad, ch - 2 * pad - headH - 8 + 6, q.t || '', { size: tf.size, name: 'Etap: opis' });
      y += ch + cg;
    });
  };
  drawCol(right, B.x + B.w - colW);
  drawCol(left, B.x);
}

// ---------- schemat dowolny (siatka 12 × 6) ----------
export function schemat(c, s, B) {
  const nodes = s.nodes || [], edges = s.edges || [], zones = s.zones || [];
  const types = new Set(edges.map((e) => e.type || '->'));
  const used = { kinds: new Set(nodes.map((q) => (KIND[q.kind] ? q.kind : 'stan'))), arrow: types.has('->'), inhib: types.has('-|'), dashed: types.has('--') };
  const leg = needLegend(used);
  const H = B.h - legendH(B, used), cw = B.w / 12, chh = H / 6, ix = 14, iy = 10;
  if (nodes.length > 9) c.warn(`schemat: ${nodes.length} węzłów (zalecane do 9) – podziel na dwa slajdy`);
  const R = {};
  nodes.forEach((q) => {
    if (q.x < 0 || q.y < 0 || q.x + q.w > 12.001 || q.y + q.h > 6.001) c.warn(`węzeł „${q.id}” wychodzi poza siatkę 12 × 6`);
    R[q.id] = { x: B.x + q.x * cw + ix, y: B.y + q.y * chh + iy, w: q.w * cw - 2 * ix, h: q.h * chh - 2 * iy, q };
  });
  // pismo węzłów: największy wspólny rozmiar; węzeł, w którym tekst się nie mieści, rośnie w pionie (symetrycznie),
  // o ile nie nachodzi na inne węzły ani nie wychodzi poza pole schematu
  const ids = nodes.map((q) => q.id).filter((id) => R[id]);
  const linked = (a, b) => edges.some((e) => (e.from === a && e.to === b) || (e.from === b && e.to === a));
  const gapOf = (a, b) => (linked(a, b) ? 44 : 20);   // między połączonymi węzłami zostaje miejsce na strzałkę
  const inField = (nr) => nr.y >= B.y + 2 - 0.5 && nr.y + nr.h <= B.y + H - 2 + 0.5;
  const hits = (rs, id, nr) => ids.filter((o) => {
    if (o === id) return false;
    const m = gapOf(id, o);
    return rs[o].x < nr.x + nr.w + m && rs[o].x + rs[o].w + m > nr.x && rs[o].y < nr.y + nr.h + m && rs[o].y + rs[o].h + m > nr.y;
  });
  /** Powiększa węzeł id do wysokości needH; zwraca nowy słownik prostokątów albo null. Może odsunąć jeden sąsiedni węzeł w pionie. */
  const growTo = (rs, id, needH) => {
    const r = rs[id];
    if (needH <= r.h) return rs;
    // kolejno: symetrycznie, w górę (dół bez zmian), w dół (góra bez zmian)
    const cands = [r.y - (needH - r.h) / 2, r.y + r.h - needH, r.y].map((y) => ({ ...r, y, h: needH })).filter(inField);
    for (const nr of cands) if (!hits(rs, id, nr).length) return { ...rs, [id]: nr };
    for (const nr of cands) {
      const hs = hits(rs, id, nr);
      if (hs.length !== 1) continue;
      const o = hs[0], or = rs[o], m = gapOf(id, o);
      const oy = or.y < nr.y ? nr.y - m - or.h : nr.y + nr.h + m;   // sąsiad odsunięty w swoją stronę
      const moved = { ...or, y: oy };
      const rs2 = { ...rs, [id]: nr };
      if (inField(moved) && !hits(rs2, o, moved).length) return { ...rs2, [o]: moved };
    }
    return null;
  };
  let nf = null;
  for (const size of [20, 18, 17, 16]) {
    let rs = { ...R };
    let ok = true;
    for (const id of ids) {
      const q = R[id].q, k = KIND[q.kind] || KIND.stan;
      const m = wrap(q.t, { size, font: 's', w: textW(rs[id].w, k) });
      if (m.over) { ok = false; break; }
      const need = m.lines * lineH(size) + 12;
      if (need > rs[id].h) {
        if (size > 18) { ok = false; break; }          // powiększamy węzły dopiero przy mniejszym piśmie
        const nrs = growTo(rs, id, Math.ceil(need + 8));
        if (!nrs) { ok = false; break; }
        rs = nrs;
      }
    }
    if (ok) { Object.assign(R, rs); nf = { size }; break; }
  }
  if (!nf) nf = nodeFont(c, nodes.map((q) => q.t), nodes.map((q) => R[q.id].w), nodes.map((q) => R[q.id].h), nodes.map((q) => q.kind), [20, 18, 17, 16]);
  // strefy; etykieta w tym rogu strefy, którego nie zasłania żaden węzeł
  zones.forEach((z) => {
    const zx = B.x + z.x * cw + 2, zy = B.y + z.y * chh + 2, zw = z.w * cw - 4, zh = z.h * chh - 4;
    let at = 'tl';
    if (z.label) {
      const free = (a) => { const L = zoneLabelRect(c, zx, zy, zw, zh, z.label, a); return !Object.values(R).some((r) => r.x < L.x + L.w + 6 && r.x + r.w + 6 > L.x && r.y < L.y + L.h + 4 && r.y + r.h + 4 > L.y); };
      at = ['tl', 'tr', 'bl', 'br'].find(free);
      if (!at) { at = 'tl'; c.warn(`etykietę strefy „${z.label}” zasłania węzeł – zostaw nad węzłami ok. 0,5 kratki`); }
    }
    zone(c, zx, zy, zw, zh, z.label, { at });
  });
  // --- trasy krawędzi ---
  const E = [];
  edges.forEach((e) => {
    const a = R[e.from], b = R[e.to];
    if (!a || !b) { c.warn(`krawędź ${e.from} → ${e.to}: nieznany węzeł`); return; }
    const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    let fs = e.fromSide, ts = e.toSide;
    if (!fs || !ts) {
      let f2, t2;
      if (oy > 0.3 * Math.min(a.h, b.h)) { f2 = b.x > a.x ? 'r' : 'l'; t2 = b.x > a.x ? 'l' : 'r'; }
      else if (ox > 0.3 * Math.min(a.w, b.w)) { f2 = b.y > a.y ? 'b' : 't'; t2 = b.y > a.y ? 't' : 'b'; }
      else {
        const hgap = b.x > a.x ? b.x - (a.x + a.w) : a.x - (b.x + b.w);
        if (hgap >= 40) { f2 = b.x > a.x ? 'r' : 'l'; t2 = b.x > a.x ? 'l' : 'r'; }
        else { f2 = b.y > a.y ? 'b' : 't'; t2 = b.y > a.y ? 't' : 'b'; }
      }
      fs = fs || f2; ts = ts || t2;
    }
    E.push({ e, a, b, fs, ts, ox, oy });
  });
  const port = (r, side, off = 0) => (side === 'l' ? [r.x, r.y + r.h / 2 + off] : side === 'r' ? [r.x + r.w, r.y + r.h / 2 + off] : side === 't' ? [r.x + r.w / 2 + off, r.y] : [r.x + r.w / 2 + off, r.y + r.h]);
  const horiz = (sd) => sd === 'l' || sd === 'r';
  // porty: środek boku albo środek wspólnego zakresu (prosta linia); kilka krawędzi na jednym boku rozsuwamy
  E.forEach((d) => {
    d.fo = 0; d.to = 0;
    if (horiz(d.fs) && horiz(d.ts) && d.oy > 0) { const mid = (Math.max(d.a.y, d.b.y) + Math.min(d.a.y + d.a.h, d.b.y + d.b.h)) / 2; d.fo = mid - (d.a.y + d.a.h / 2); d.to = mid - (d.b.y + d.b.h / 2); }
    if (!horiz(d.fs) && !horiz(d.ts) && d.ox > 0) { const mid = (Math.max(d.a.x, d.b.x) + Math.min(d.a.x + d.a.w, d.b.x + d.b.w)) / 2; d.fo = mid - (d.a.x + d.a.w / 2); d.to = mid - (d.b.x + d.b.w / 2); }
  });
  const groups = {};
  E.forEach((d) => { (groups[`${d.e.from}|${d.fs}`] ||= []).push({ d, end: 'f' }); (groups[`${d.e.to}|${d.ts}`] ||= []).push({ d, end: 't' }); });
  Object.values(groups).forEach((g) => {
    if (g.length < 2) return;
    const r = g[0].end === 'f' ? g[0].d.a : g[0].d.b, sd = g[0].end === 'f' ? g[0].d.fs : g[0].d.ts;
    const len = horiz(sd) ? r.h : r.w, stepv = Math.min(30, (len - 24) / g.length);
    const other = (it) => { const o = it.end === 'f' ? it.d.b : it.d.a; return horiz(sd) ? o.y + o.h / 2 : o.x + o.w / 2; };
    g.sort((p, q) => other(p) - other(q));
    g.forEach((it, k) => { const off = (k - (g.length - 1) / 2) * stepv; if (it.end === 'f') it.d.fo = off; else it.d.to = off; });
  });
  const rects = Object.values(R);
  E.forEach((d) => {
    const { e, a, b, fs, ts } = d;
    const inh = e.type === '-|';
    const S = port(a, fs, d.fo), T0 = port(b, ts, d.to);
    const clr = inh ? 9 : ARROW_CLEAR;
    const T = [T0[0] + (ts === 'l' ? -clr : ts === 'r' ? clr : 0), T0[1] + (ts === 't' ? -clr : ts === 'b' ? clr : 0)];
    const S2 = [S[0] + (fs === 'l' ? -3 : fs === 'r' ? 3 : 0), S[1] + (fs === 't' ? -3 : fs === 'b' ? 3 : 0)];
    let pts;
    if (horiz(fs) && horiz(ts)) pts = Math.abs(S2[1] - T[1]) < 1 ? [S2, T] : [S2, [(S2[0] + T[0]) / 2, S2[1]], [(S2[0] + T[0]) / 2, T[1]], T];
    else if (!horiz(fs) && !horiz(ts)) pts = Math.abs(S2[0] - T[0]) < 1 ? [S2, T] : [S2, [S2[0], (S2[1] + T[1]) / 2], [T[0], (S2[1] + T[1]) / 2], T];
    else if (horiz(fs)) pts = [S2, [T[0], S2[1]], T];
    else pts = [S2, [S2[0], T[1]], T];
    // kontrola: krawędź nie powinna przechodzić przez inne węzły
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      rects.forEach((r) => {
        if (r === a || r === b) return;
        const lx = Math.min(x1, x2), hx = Math.max(x1, x2), ly = Math.min(y1, y2), hy = Math.max(y1, y2);
        if (hx > r.x + 2 && lx < r.x + r.w - 2 && hy > r.y + 2 && ly < r.y + r.h - 2) c.warn(`krawędź ${e.from} → ${e.to} przechodzi przez węzeł „${r.q.id}” – zmień układ albo podaj fromSide/toSide`);
      });
    }
    const dash = e.type === '--' ? 'dash' : undefined;
    c.poly(pts, { arrow: !inh, dash, sw: inh ? 2 : 1.5, name: inh ? 'Hamowanie' : undefined });
    if (inh) c.tbar(T[0], T[1], horiz(ts) ? 'h' : 'v');
    if (e.label) {
      // etykieta przy najdłuższym odcinku
      let best = 0, bl = -1;
      for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); if (l > bl) { bl = l; best = i; } }
      const [x1, y1] = pts[best], [x2, y2] = pts[best + 1];
      const lw = width(String(e.label), 'r', 16) * 1.04 + 8;
      if (Math.abs(y1 - y2) < 1) c.text((x1 + x2) / 2 - lw / 2, y1 - 40, lw, 36, e.label, { size: 16, color: K.las, align: 'center', valign: 'middle', wrap: false, name: 'Krawędź: etykieta' });
      else c.text(x1 + 12, (y1 + y2) / 2 - 18, lw, 36, e.label, { size: 16, color: K.las, valign: 'middle', wrap: false, name: 'Krawędź: etykieta' });
    }
  });
  nodes.forEach((q) => { const r = R[q.id]; node(c, r.x, r.y, r.w, r.h, q.t, q.kind, { dot: q.dot, size: nf.size }); });
  if (leg) legend(c, B, used);
}
