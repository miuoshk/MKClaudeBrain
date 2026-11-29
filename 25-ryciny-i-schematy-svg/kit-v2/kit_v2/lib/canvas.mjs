// Płótno jednego slajdu: prymitywy rysowania w pikselach siatki 1920 × 1080 nad pptxgenjs.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { imageSize } from 'image-size';
import { PX, K, FONT, DOT, DOT_GAP, R_CARD, SZ } from './theme.mjs';
import { plain, nb, wrap, layout, toRuns, fit, lineH, width } from './measure.mjs';

const hex = (c) => (c || '').replace('#', '');

/** Normalizuje punkt listy: string albo { t, dot, sub } → { t, dot, sub[] } */
export const item = (it) => (typeof it === 'string' ? { t: it, dot: false, sub: [] } : { t: it.t ?? '', dot: !!it.dot, sub: it.sub || [] });

export class Canvas {
  /**
   * @param pres  instancja pptxgenjs
   * @param slide slajd pptxgenjs
   * @param env   { n, type, warn(n,type,msg), assets, jobs[] } – kontekst builda
   */
  constructor(pres, slide, env) { this.pres = pres; this.s = slide; this.env = env; this.seq = 0; }
  warn(msg) { this.env.warn(this.env.n, this.env.type, msg); }
  name(base) { this.seq++; return `${base} ${this.seq}`; }

  // ---------- kształty ----------
  rect(x, y, w, h, { fill, stroke, sw = 0.75, r = 0, dash, name = 'Pole' } = {}) {
    const o = { x: x * PX, y: y * PX, w: w * PX, h: h * PX, objectName: this.name(name) };
    if (fill) o.fill = { color: hex(fill) };
    if (stroke) o.line = { color: hex(stroke), width: sw, ...(dash ? { dashType: dash } : {}) };
    const rr = Math.min(r, w / 2, h / 2);
    if (rr > 0) { o.rectRadius = rr * PX; this.s.addShape(this.pres.ShapeType.roundRect, o); }
    else this.s.addShape(this.pres.ShapeType.rect, o);
  }
  /** Biała karta z obwódką mgła; dark → karta butelka. */
  card(x, y, w, h, { dark = false, fill, stroke, r = R_CARD, name = 'Karta' } = {}) {
    this.rect(x, y, w, h, { fill: fill || (dark ? K.butelka : K.biel), stroke: stroke === null ? undefined : (stroke || (dark ? K.butelka : K.mgla)), r, name });
  }
  ellipse(cx, cy, d, { fill, stroke, sw = 0.75, name = 'Koło' } = {}) {
    const o = { x: (cx - d / 2) * PX, y: (cy - d / 2) * PX, w: d * PX, h: d * PX, objectName: this.name(name) };
    if (fill) o.fill = { color: hex(fill) };
    if (stroke) o.line = { color: hex(stroke), width: sw };
    this.s.addShape(this.pres.ShapeType.ellipse, o);
  }
  /** Złota kropka (gold) albo kropka neutralna w tym samym miejscu. */
  dot(cx, cy, gold, { off = K.szara, d = DOT } = {}) {
    if (gold) this.env.gold = (this.env.gold || 0) + 1;   // statystyka buildera
    this.ellipse(cx, cy, d, { fill: gold ? K.bursztyn : off, name: gold ? 'Złota kropka' : 'Kropka' });
  }
  /** Odcinek prosty; arrow → grot na końcu (x2, y2). */
  seg(x1, y1, x2, y2, { color = K.butelka, sw = 1.5, dash, arrow = false, name = 'Linia' } = {}) {
    const line = { color: hex(color), width: sw };
    if (dash) line.dashType = dash;
    if (arrow) line.endArrowType = 'triangle';
    this.s.addShape(this.pres.ShapeType.line, {
      x: Math.min(x1, x2) * PX, y: Math.min(y1, y2) * PX, w: Math.abs(x2 - x1) * PX, h: Math.abs(y2 - y1) * PX,
      flipH: x2 < x1, flipV: y2 < y1, line, objectName: this.name(arrow ? 'Strzałka' : name),
    });
  }
  /** Łamana (dowolna liczba punktów [x, y]); arrow → grot na końcu. Odcinki proste rysuje jako zwykłą linię. */
  poly(pts, { color = K.butelka, sw = 1.5, dash, arrow = false, name = 'Łącznik' } = {}) {
    pts = pts.filter((p, i) => i === 0 || Math.abs(p[0] - pts[i - 1][0]) > 0.01 || Math.abs(p[1] - pts[i - 1][1]) > 0.01);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    if (pts.length === 2 || w < 0.5 || h < 0.5) {
      // współliniowe: jeden odcinek od pierwszego do ostatniego punktu
      const a = pts[0], b = pts[pts.length - 1];
      return this.seg(a[0], a[1], b[0], b[1], { color, sw, dash, arrow, name });
    }
    const line = { color: hex(color), width: sw };
    if (dash) line.dashType = dash;
    if (arrow) line.endArrowType = 'triangle';
    this.s.addShape(this.pres.ShapeType.custGeom, {
      x: x0 * PX, y: y0 * PX, w: w * PX, h: h * PX, line, objectName: this.name(arrow ? 'Strzałka' : name),
      points: pts.map((p, i) => ({ x: (p[0] - x0) * PX, y: (p[1] - y0) * PX, ...(i === 0 ? { moveTo: true } : {}) })),
    });
  }
  /** Wielokąt zamknięty z wypełnieniem (np. połówkowo zaokrąglony nagłówek). pts: [x, y] albo { arc: {...} }. */
  shape(points, { fill, stroke, sw = 0.75, name = 'Kształt' } = {}) {
    const P = points.filter((p) => Array.isArray(p));
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const o = { x: x0 * PX, y: y0 * PX, w: w * PX, h: h * PX, objectName: this.name(name) };
    if (fill) o.fill = { color: hex(fill) };
    if (stroke) o.line = { color: hex(stroke), width: sw };
    o.points = [];
    points.forEach((p, i) => {
      if (Array.isArray(p)) o.points.push({ x: (p[0] - x0) * PX, y: (p[1] - y0) * PX, ...(i === 0 ? { moveTo: true } : {}) });
      else o.points.push({ x: (p.x - x0) * PX, y: (p.y - y0) * PX, curve: { type: 'arc', hR: p.r * PX, wR: p.r * PX, stAng: p.st, swAng: p.sw } });
    });
    o.points.push({ close: true });
    this.s.addShape(this.pres.ShapeType.custGeom, o);
  }
  /** Prostokąt z zaokrąglonymi tylko górnymi rogami (nagłówek karty-tabeli). */
  topRound(x, y, w, h, r, opts) {
    this.shape([[x, y + h], [x, y + r], { x: x + r, y, r, st: 180, sw: 90 }, [x + w - r, y], { x: x + w, y: y + r, r, st: 270, sw: 90 }, [x + w, y + h]], opts);
  }

  // ---------- tekst ----------
  /**
   * Pole tekstowe. content: string ze znacznikami **…** albo tablica akapitów
   * [{ t, size?, font?, color?, bold? }] (każdy element to osobny akapit).
   * o: { size, font:'r'|'s'|'x', color, align, valign, lh, track, caps, bold:'x'|'s', name, nonb }
   */
  text(x, y, w, h, content, o = {}) {
    const base = { size: 18, font: 'r', color: K.butelka, align: 'left', valign: 'top', lh: 1, track: 0, bold: 'x', ...o };
    const paras = Array.isArray(content) ? content : [{ t: content }];
    const runs = [];
    paras.forEach((p, pi) => {
      const po = { ...base, ...p };
      let t = po.nonb === false ? String(po.t ?? '') : nb(po.t);
      if (po.caps) t = t.toLocaleUpperCase('pl');
      // ten sam układ, którym liczono wysokość: w przypadkach granicznych własne podziały wiersza
      if (base.wrap !== false && !po.caps) {
        const L = layout(t, { size: po.size, font: po.font, bold: po.bold, w, track: po.track, balance: po.balance, nonb: false });
        if (L.over) this.warn(`słowo „${L.overWord}” nie mieści się w szerokości pola przy ${po.size} pt – skróć tekst albo zmień układ`);
        t = L.text;
      }
      const rr = toRuns(t, (b) => {
        const ro = { fontFace: FONT[b ? po.bold : po.font], fontSize: po.size, color: hex(po.color), lang: 'pl-PL' };
        if (po.track) ro.charSpacing = po.track;
        return ro;
      });
      if (!rr.length) rr.push({ text: '', options: { fontFace: FONT[po.font], fontSize: po.size, lang: 'pl-PL' } });
      if (po.spaceBefore) rr[0].options.paraSpaceBefore = po.spaceBefore;
      if (pi < paras.length - 1) rr[rr.length - 1].options.breakLine = true;
      runs.push(...rr);
    });
    this.s.addText(runs, {
      x: x * PX, y: y * PX, w: w * PX, h: Math.max(h, 2) * PX, margin: 0, isTextBox: true,
      align: base.align, valign: base.valign, lineSpacingMultiple: base.lh, fontFace: FONT[base.font], fontSize: base.size,
      color: hex(base.color), lang: 'pl-PL', fit: 'none', wrap: base.wrap !== false, objectName: this.name(o.name || 'Tekst'),
      ...(base.rotate ? { rotate: base.rotate } : {}),
    });
  }
  /** Etykieta wersalikami (sekcja, nagłówek grupy, strefa). */
  caps(x, y, w, t, { color = K.las, size = SZ.label, align = 'left', h, valign = 'middle' } = {}) {
    const hh = h || lineH(size);
    this.text(x, y, w, hh, t, { size, font: 's', color, caps: true, track: 1.2, align, valign, name: 'Etykieta' });
    return hh;
  }
  capsW(t, size = SZ.label) { return width(String(t).toLocaleUpperCase('pl'), 's', size, 1.2) / 0.97; }
  /** Pigułka z napisem; zwraca szerokość. anchor: 'l' (x = lewa krawędź) albo 'r' (x = prawa krawędź). */
  pill(x, y, t, { bg = K.szron, fg = K.las, stroke, size = SZ.pill, h = 44, anchor = 'l', font = 's', padX = 22 } = {}) {
    const tw = width(nb(t), font, size) * 1.04;
    const w = Math.ceil(tw + 2 * padX);
    const xx = anchor === 'r' ? x - w : x;
    this.rect(xx, y, w, h, { fill: bg, stroke, sw: 1, r: h / 2, name: 'Pigułka' });
    this.text(xx, y, w, h, t, { size, font, color: fg, align: 'center', valign: 'middle', wrap: false, name: 'Pigułka: tekst' });
    return w;
  }

  // ---------- listy ----------
  /**
   * Mierzy listę punktów przy danym rozmiarze pisma.
   * @returns {{rows:[{h, lines, subH}], sum}} wysokości punktów (px)
   */
  measureList(items, w, size, { dots = true, subSize } = {}) {
    const tw = w - (dots ? DOT + DOT_GAP : 0);
    const ss = subSize || Math.max(SZ.bodyMin, size - 2);
    const rows = items.map((raw) => {
      const it = item(raw);
      const m = wrap(it.t, { size, w: tw });
      let hh = m.lines * lineH(size);
      const subs = it.sub.map((s) => { const sm = wrap(s, { size: ss, w: tw - 30 }); return sm.lines * lineH(ss); });
      const subH = subs.reduce((a, b) => a + b + 4, 0);
      return { h: hh + subH, lines: m.lines, mainH: hh, subs, ss, over: m.over };
    });
    return { rows, sum: rows.reduce((a, r) => a + r.h, 0), over: rows.some((r) => r.over) };
  }
  /**
   * Dobiera rozmiar pisma listy do pola w × h. Odstęp między punktami rośnie z wolnym miejscem.
   * @returns {{size, gap, rows, total, ok}}
   */
  fitList(items, w, h, { sizes = SZ.body, gapMin = 0.45, gapMax = 1.5, dots = true } = {}) {
    let r;
    for (const size of sizes) {
      const m = this.measureList(items, w, size, { dots });
      const n = items.length;
      const gmin = n > 1 ? lineH(size) * gapMin : 0;
      const need = m.sum + gmin * (n - 1);
      r = { size, rows: m.rows, sum: m.sum, ok: need <= h + 0.5 && !m.over };
      if (r.ok) {
        const gmax = lineH(size) * gapMax;
        r.gap = n > 1 ? Math.min(gmax, (h - m.sum) / (n - 1)) : 0;
        r.total = m.sum + r.gap * (n - 1);
        return r;
      }
    }
    // najmniejszy rozmiar: jeszcze próba z ciasnym odstępem (gęsta lista)
    const n = items.length;
    r.gap = n > 1 ? Math.max(8, Math.min((h - r.sum) / (n - 1), lineH(r.size) * gapMin)) : 0;
    r.total = r.sum + r.gap * (n - 1);
    r.ok = r.total <= h + 0.5 && !this.measureList(items, w, r.size, { dots }).over;
    return r;
  }
  /**
   * Rysuje listę punktów z kropkami (złota / neutralna). f = wynik fitList. Zwraca wysokość.
   * o: { color, subColor, off (kolor kropki neutralnej), dots, valign:'top'|'middle' (w polu h) }
   */
  list(items, x, y, w, f, { color = K.butelka, subColor = K.las, off = K.szara, dots = true, h, valign = 'top' } = {}) {
    let yy = y + (h && valign === 'middle' ? Math.max(0, (h - f.total) / 2) : 0);
    const tx = x + (dots ? DOT + DOT_GAP : 0), tw = w - (dots ? DOT + DOT_GAP : 0);
    items.forEach((raw, i) => {
      const it = item(raw), row = f.rows[i];
      if (dots) this.dot(x + DOT / 2, yy + f.size * 2 * 0.70, it.dot, { off });
      this.text(tx, yy, tw, row.mainH, it.t, { size: f.size, color, name: 'Punkt' });
      let sy = yy + row.mainH;
      it.sub.forEach((s, j) => {
        sy += 4;
        this.text(tx, sy, 26, row.subs[j], '–', { size: row.ss, color: subColor, name: 'Podpunkt: myślnik' });
        this.text(tx + 30, sy, tw - 30, row.subs[j], s, { size: row.ss, color: subColor, name: 'Podpunkt' });
        sy += row.subs[j];
      });
      yy += row.h + f.gap;
    });
    return f.total;
  }
  /** Ostrzeżenia wspólne dla list: liczba punktów i długość punktu. */
  checkList(items, f, { max = 6, maxLines = 2, what = 'punkt' } = {}) {
    if (items.length > max) this.warn(`ponad ${max} punktów na liście (${items.length}) – podziel slajd`);
    f.rows.forEach((r, i) => { if (r.lines > maxLines) this.warn(`${what} ${i + 1} ma ${r.lines} wiersze (limit ${maxLines})`); });
    if (!f.ok) this.warn(`lista nie mieści się przy ${f.size} pt – skróć tekst albo podziel slajd`);
  }

  // ---------- obrazy ----------
  /** Zwraca { path, w, h } albo null (i ostrzega), gdy pliku nie ma. */
  imgInfo(file) {
    if (!file) { this.warn('brak nazwy pliku obrazu'); return null; }
    const p = path.isAbsolute(file) ? file : path.join(this.env.assets, file);
    if (!fs.existsSync(p)) { this.warn(`brak pliku obrazu: ${file}`); return null; }
    try {
      const d = imageSize(fs.readFileSync(p));
      const sw = d.orientation && d.orientation >= 5;
      return { path: p, w: sw ? d.height : d.width, h: sw ? d.width : d.height, file };
    } catch (e) { this.warn(`nie można odczytać obrazu: ${file}`); return null; }
  }
  /**
   * Wstawia obraz w ramkę (contain), z zaokrąglonymi rogami i obwódką przygotowanymi przez lib/prep_images.py.
   * o: { ax:'l'|'c'|'r', ay:'t'|'c'|'b', r (promień w px siatki), border (kolor albo null), alt, minDpi }
   * @returns {{x,y,w,h}} faktyczne położenie obrazu (albo ramka zastępcza)
   */
  image(file, x, y, w, h, { ax = 'c', ay = 'c', r = R_CARD, border = K.mgla, alt, info } = {}) {
    const im = info || this.imgInfo(file);
    this.env.imgs = (this.env.imgs || 0) + 1;              // statystyka buildera
    if (!im) {
      this.rect(x, y, w, h, { fill: K.szron, stroke: K.mgla, r, name: 'Brak obrazu' });
      this.text(x + 20, y, w - 40, h, `brak pliku: ${file || '?'}`, { size: 16, color: K.las, align: 'center', valign: 'middle' });
      return { x, y, w, h, missing: true };
    }
    const k = Math.min(w / im.w, h / im.h);
    const iw = im.w * k, ih = im.h * k;
    (this.env.imgLog ||= []).push({ n: this.env.n, file: im.file, srcW: im.w, srcH: im.h, dispW: Math.round(iw), dispH: Math.round(ih) });
    const ix = ax === 'l' ? x : ax === 'r' ? x + w - iw : x + (w - iw) / 2;
    const iy = ay === 't' ? y : ay === 'b' ? y + h - ih : y + (h - ih) / 2;
    const dpi = im.w / (iw * PX);
    if (dpi < 150) this.warn(`rycina ${im.file}: ${Math.round(dpi)} px/cal przy tej wielkości (min. 150) – ${im.w} px szerokości na ${(iw * PX).toFixed(1)} cala`);
    // docelowa rozdzielczość kopii: do 220 px/cal, najwyżej 2400 px dłuższego boku, bez powiększania
    let tw = Math.min(im.w, Math.ceil(iw * PX * 220));
    const long = Math.max(tw, tw * im.h / im.w);
    if (long > 2400) tw = Math.floor(tw * 2400 / long);
    const scale = tw / iw;   // px obrazu na px siatki
    const st = fs.statSync(im.path);
    const job = { src: im.path, w: tw, radius: +(r * scale).toFixed(2), border: border ? hex(border) : null, bw: +(1.5 * scale).toFixed(2) };
    const key = crypto.createHash('sha1').update(JSON.stringify([job, st.mtimeMs, st.size])).digest('hex').slice(0, 12);
    job.dst = path.join(this.env.assets, '.cache', `${path.basename(im.path).replace(/\.[^.]+$/, '')}-${key}.png`);
    this.env.jobs.push(job);
    this.s.addImage({ path: job.dst, x: ix * PX, y: iy * PX, w: iw * PX, h: ih * PX, altText: alt || `Rycina: ${path.basename(im.path)}`, objectName: this.name('Rycina') });
    return { x: ix, y: iy, w: iw, h: ih };
  }
  /** Obraz bez obróbki (logo, rycina dekoracyjna). */
  rawImage(p, x, y, w, h, alt) {
    this.s.addImage({ path: p, x: x * PX, y: y * PX, w: w * PX, h: h * PX, altText: alt, objectName: this.name('Grafika') });
  }
  /** Podpis źródła pod ryciną (13 pt, las). Zwraca wysokość. */
  caption(x, y, w, t, { color = K.las, align = 'left' } = {}) {
    if (!t) return 0;
    const f = fit(nb(t), { w, sizes: [SZ.caption, 12], maxLines: 3 });
    if (!f.ok) this.warn('podpis źródła ma ponad 3 wiersze – skróć (pełny opis daj do notatki)');
    this.text(x, y, w, f.h, t, { size: f.size, color, align, name: 'Podpis źródła' });
    return f.h;
  }
}

export { wrap, fit, lineH, width, nb, plain };

// ---------- dodatki do schematów i rycin ----------
/** Kółko z numerem (znacznik na rycinie, numer kroku). */
Canvas.prototype.badge = function (cx, cy, d, n, { fill = K.butelka, color = K.krem, stroke, sw = 1.5, size } = {}) {
  this.ellipse(cx, cy, d, { fill, stroke, sw, name: 'Numer' });
  this.text(cx - d / 2, cy - d / 2, d, d, String(n), { size: size || Math.max(16, Math.round(d * 0.2)), font: 'x', color, align: 'center', valign: 'middle', wrap: false, nonb: false, name: 'Numer: cyfra' });
};
/** Kreska poprzeczna na końcu linii hamowania; (x, y) = koniec linii, dir = 'h' (linia pozioma) albo 'v'. */
Canvas.prototype.tbar = function (x, y, dir, { len = 26, color = K.butelka, sw = 2 } = {}) {
  if (dir === 'h') this.seg(x, y - len / 2, x, y + len / 2, { color, sw, name: 'Hamowanie: poprzeczka' });
  else this.seg(x - len / 2, y, x + len / 2, y, { color, sw, name: 'Hamowanie: poprzeczka' });
};
/** Łuk okręgu jako łamana z grotem (kąty w stopniach, zgodnie z ruchem wskazówek zegara, 0° = prawo). */
Canvas.prototype.arc = function (cx, cy, R, a1, a2, opts = {}) {
  const pts = [];
  const steps = Math.max(4, Math.ceil(Math.abs(a2 - a1) / 4));
  for (let i = 0; i <= steps; i++) { const a = (a1 + (a2 - a1) * i / steps) * Math.PI / 180; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  this.poly(pts, opts);
};
