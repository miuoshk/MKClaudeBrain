#!/usr/bin/env node
// kit_v2 — generator prezentacji „Kurs na LDEK” (pptxgenjs 4). Kontrakt treści: SCHEMA.md.
//   node build.mjs --part partAB.mjs   → out/partAB.pptx (przekładki bloków + slajdy części)
//   node build.mjs --deck              → out/<deck.file>.pptx (cały wykład z deck.json i part*.mjs)
// Uruchamiać z katalogu wykładu (tam, gdzie leżą deck.json, part*.mjs i assets/).
import fs from 'fs';
import { formatNote } from './lib/notes.mjs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';
import pptxgen from 'pptxgenjs';
import { PX, K, M, CW, SW, FONT, SZ, BRAND, FOOT_CY, W_IN, H_IN, BODY_BOTTOM, TITLE_Y, TITLE_GAP } from './lib/theme.mjs';
import { Canvas } from './lib/canvas.mjs';
import { frame, TITLE_LH } from './lib/frame.mjs';
import { missing, lineH, width, FALLBACK_FONT } from './lib/measure.mjs';
import { postfix } from './lib/postfix.mjs';
import * as construct from './lib/construct.mjs';
import * as tText from './lib/types_text.mjs';
import * as tImg from './lib/types_img.mjs';
import * as tDiag from './lib/types_diagram.mjs';
import * as tClin from './lib/types_clinic.mjs';

const KIT = path.dirname(fileURLToPath(import.meta.url));
const CWD = process.cwd();
const ALL = { ...tText, ...tImg, ...tDiag, ...tClin };
const TYPE_NAMES = ['punkty', 'punktyKarta', 'definicja', 'kolumny2', 'kolumny3', 'kafle', 'liczby', 'tabela', 'macierz', 'kryteria', 'podsumowanie',
  'rycina', 'rycinaSzeroka', 'ryciny2', 'atlas', 'rycinaOznaczenia', 'rtg',
  'lancuch', 'algorytm', 'osCzasu', 'kroki', 'skala', 'przekroj', 'cykl', 'schemat',
  'przypadek', 'omowienie', 'roznicowanie', 'kartaLeku'];
const TYPES = Object.fromEntries(TYPE_NAMES.map((t) => [t, ALL[t]]));

// ---------- argumenty ----------
const args = process.argv.slice(2);
const mode = args.includes('--deck') ? 'deck' : args.includes('--part') ? 'part' : null;
if (!mode) { console.error('Użycie: node build.mjs --part <partXY.mjs> | --deck'); process.exit(2); }

const deck = { subject: '', file: 'wyklad', scope: [], coverArt: 'stoma-trzonowiec', plant: 'szalwia', closing: '', brand: true };
const deckPath = path.join(CWD, 'deck.json');
if (fs.existsSync(deckPath)) Object.assign(deck, JSON.parse(fs.readFileSync(deckPath, 'utf8')));
else if (mode === 'deck') { console.error('Brak deck.json w bieżącym katalogu'); process.exit(2); }

const load = async (f) => import(pathToFileURL(path.resolve(CWD, f)).href + `?t=${Date.now()}`);
let partFiles;
if (mode === 'part') {
  const f = args[args.indexOf('--part') + 1];
  if (!f || !fs.existsSync(path.resolve(CWD, f))) { console.error('Brak pliku części: ' + f); process.exit(2); }
  partFiles = [f];
} else {
  partFiles = fs.readdirSync(CWD).filter((f) => /^part.*\.mjs$/.test(f)).sort();
  if (!partFiles.length) { console.error('Brak plików part*.mjs w bieżącym katalogu'); process.exit(2); }
}
const parts = [];
for (const f of partFiles) parts.push(await load(f));

// ---------- scalanie ----------
const blocks = parts.flatMap((p) => p.blocks || []).sort((a, b) => String(a.k).localeCompare(String(b.k), 'pl'));
const abbrMap = new Map();
parts.flatMap((p) => p.abbr || []).forEach((r) => { const key = String(r[0]).trim(); if (!abbrMap.has(key.toLowerCase())) abbrMap.set(key.toLowerCase(), r); });
const abbr = [...abbrMap.values()].sort((a, b) => String(a[0]).localeCompare(String(b[0]), 'pl', { sensitivity: 'base' }));
const biblio = {};
for (const [key] of construct.BIB_GROUPS) {
  const seen = new Set();
  biblio[key] = parts.flatMap((p) => (p.biblio && p.biblio[key]) || []).filter((t) => { const k2 = t.trim().toLowerCase(); if (seen.has(k2)) return false; seen.add(k2); return true; });
}

// ---------- lista slajdów ----------
const seq = [];
const BODY1 = { x: M, y: TITLE_Y + lineH(SZ.title[0], TITLE_LH) + TITLE_GAP, w: CW };
BODY1.h = BODY_BOTTOM - BODY1.y;
const annex = [];
if (mode === 'deck') {
  seq.push({ kind: 'okladka' });
  construct.abbrPages(abbr, BODY1.h, BODY1.w).forEach((rows, i) => seq.push({ kind: 'skroty', rows, legend: i === 0 }));
  seq.push({ kind: 'plan' });
}
for (const b of blocks) {
  seq.push({ kind: 'przekladka', block: b });
  const own = (b.slides || []).filter((s) => !s.annex);
  (b.slides || []).filter((s) => s.annex).forEach((s) => annex.push({ kind: 'tresc', s, label: 'Aneks' }));
  own.forEach((s) => seq.push({ kind: 'tresc', s, label: `${b.k} · ${b.title}` }));
  if (own.length && own[own.length - 1].type !== 'podsumowanie') seq.push({ kind: 'uwaga', msg: `blok ${b.k} nie kończy się slajdem „podsumowanie”` });
}
if (mode === 'deck') {
  seq.push({ kind: 'zakonczenie' });
  seq.push(...annex);
  construct.biblioPages(biblio, BODY1.h, BODY1.w).forEach((groups) => seq.push({ kind: 'biblio', groups }));
} else seq.push(...annex);

// ---------- prezentacja ----------
const outName = mode === 'deck' ? deck.file : path.basename(partFiles[0]).replace(/\.mjs$/, '');
const branded = deck.brand !== false;
const pres = new pptxgen();
pres.defineLayout({ name: 'KURS_16x9', width: W_IN, height: H_IN });
pres.layout = 'KURS_16x9';
pres.theme = { headFontFace: FONT.x, bodyFontFace: FONT.r };
pres.author = branded ? BRAND : (deck.subject || 'Wykład');
pres.company = branded ? BRAND : '';
pres.title = outName;
pres.subject = deck.subject || '';

// wzorce: treść (kość, stopka) i ciemny (butelka)
const LOGO_H = 46, LOGO_W = LOGO_H * 435.47 / 162.97; // układ poziomy Kurs na LDEK, księga znaku 1.0
const footObjs = [];
if (branded) {
  footObjs.push({ image: { path: path.join(KIT, 'art', 'logo-poziomy-na-jasne.png'), x: M * PX, y: (FOOT_CY - LOGO_H / 2) * PX, w: LOGO_W * PX, h: LOGO_H * PX, altText: 'Znak: Kurs na LDEK' } });
  const fx = M + LOGO_W + 18, fo = (x, w) => ({ x: x * PX, y: (FOOT_CY - 22) * PX, w: w * PX, h: 44 * PX, margin: 0, fontSize: SZ.foot, valign: 'middle', lang: 'pl-PL', wrap: false });
  const dw = width('·\u2002', 'r', SZ.foot);
  footObjs.push({ text: { text: '·', options: { ...fo(fx, dw), fontFace: FONT.r, color: K.porost } } });
  footObjs.push({ text: { text: deck.subject || '', options: { ...fo(fx + dw, 900), fontFace: FONT.r, color: K.las } } });
} else {
  footObjs.push({ text: { text: deck.subject || '', options: { x: M * PX, y: (FOOT_CY - 22) * PX, w: 1100 * PX, h: 44 * PX, margin: 0, fontFace: FONT.r, fontSize: SZ.foot, color: K.las, valign: 'middle', lang: 'pl-PL' } } });
}
pres.defineSlideMaster({ title: 'Treść', background: { color: K.kosc }, objects: footObjs });
pres.defineSlideMaster({ title: 'Ciemny', background: { color: K.butelka } });
const numProps = (dark) => ({ x: (M + CW - 200) * PX, y: (FOOT_CY - 22) * PX, w: 200 * PX, h: 44 * PX, margin: 0, fontFace: FONT.x, fontSize: SZ.foot, color: dark ? K.porost : K.las, align: 'right', valign: 'middle' });

// ---------- rysowanie ----------
const warns = [], infos = [];
const jobs = [];
const env = { n: 0, type: '', assets: path.join(CWD, 'assets'), jobs, warn: (n, type, msg) => warns.push(`WARN slajd ${n} (${type}): ${msg}`) };
const BANNED = [[/zenit/i, '„zenit”'], [/LDEW/, '„LDEW”'], [/egzamin/i, '„egzamin”'], [/wykład\s+\d+\s+z\s+\d+/i, '„wykład N z M”'], [/na teście/i, '„na teście”']];
const strings = (o, acc = []) => { if (typeof o === 'string') acc.push(o); else if (Array.isArray(o)) o.forEach((v) => strings(v, acc)); else if (o && typeof o === 'object') Object.values(o).forEach((v) => strings(v, acc)); return acc; };
const lint = (n, type, obj) => { const all = strings(obj).join('\n'); BANNED.forEach(([re, w]) => { if (re.test(all)) env.warn(n, type, `zakazane słowo ${w} w treści albo notatce`); }); };

let n = 0;
const typeCount = {};
const stats = [];   // slajdy treści: typ, złote kropki, obraz
const manifest = []; // mapa slajd → treść i obrazy (audyt rycin)
for (const it of seq) {
  if (it.kind === 'uwaga') { env.warn(n, 'blok', it.msg); continue; }
  n++;
  env.n = n; env.type = it.kind === 'tresc' ? (it.s.type || '?') : it.kind;
  missing.clear();
  const dark = ['okladka', 'przekladka', 'zakonczenie'].includes(it.kind);
  const slide = pres.addSlide({ masterName: dark ? 'Ciemny' : 'Treść' });
  const c = new Canvas(pres, slide, env);
  if (it.kind === 'okladka') { construct.okladka(c, deck, KIT); lint(n, 'okladka', [deck.subject, deck.scope]); }
  else if (it.kind === 'przekladka') { construct.przekladka(c, deck, KIT, it.block); slide.slideNumber = numProps(true); lint(n, 'przekladka', [it.block.title, it.block.lead]); }
  else if (it.kind === 'zakonczenie') { construct.zakonczenie(c, deck, KIT); lint(n, 'zakonczenie', deck.closing); }
  else {
    slide.slideNumber = numProps(false);
    if (it.kind === 'skroty') {
      const B = frame(c, { label: 'Zanim zaczniemy', title: abbr.length ? 'Skróty i oznaczenia' : 'Oznaczenia' });
      construct.skroty(c, B, it.rows, { legend: it.legend, deck });
    } else if (it.kind === 'plan') {
      const B = frame(c, { label: 'Zanim zaczniemy', title: 'Plan wykładu' });
      construct.plan(c, B, blocks);
    } else if (it.kind === 'biblio') {
      const B = frame(c, { label: 'Źródła', title: 'Bibliografia' });
      construct.bibliografia(c, B, it.groups);
    } else {
      const s = it.s;
      typeCount[s.type] = (typeCount[s.type] || 0) + 1;
      const g0 = env.gold || 0, i0 = env.imgs || 0;
      const fn = TYPES[s.type];
      const pill = s.pill || (s.type === 'przypadek' ? 'Przypadek kliniczny' : s.type === 'omowienie' ? 'Omówienie przypadku' : null);
      if (!s.title) c.warn('brak tytułu');
      const B = frame(c, { label: it.label, title: s.title || '', pill });
      if (!fn) { c.warn(`nieznany typ slajdu „${s.type}”`); c.text(B.x, B.y, B.w, 60, `nieznany typ: ${s.type}`, { size: 20, color: K.lekS }); }
      else {
        try { fn(c, s, B, { deck, kit: KIT }); }
        catch (e) { c.warn(`błąd rysowania: ${e.message}`); if (process.env.KIT_DEBUG) console.error(e); }
      }
      const note = [s.note ? formatNote(s.note) : '', s.ref ? `Źródło: ${s.ref}` : ''].filter(Boolean).join('\n\n');
      if (note) slide.addNotes(note);
      if (!s.note) c.warn('brak notatki prelegenta (note)');
      stats.push({ n, type: s.type, gold: (env.gold || 0) - g0, img: (env.imgs || 0) - i0 > 0, annex: !!s.annex });
      lint(n, s.type, s);
      manifest.push({ n, kind: 'tresc', type: s.type, label: it.label, title: s.title || '', text: strings(Object.fromEntries(Object.entries(s).filter(([k]) => !['note', 'ref', 'type', 'title'].includes(k)))), note: s.note || '', ref: s.ref || '', imgs: (env.imgLog || []).filter((q) => q.n === n) });
    }
  }
  if (it.kind !== 'tresc') manifest.push({ n, kind: it.kind, imgs: (env.imgLog || []).filter((q) => q.n === n) });
  if (missing.size) infos.push(`INFO slajd ${n} (${env.type}): znaki spoza kroju Hanken Grotesk: ${[...missing].join(' ')} – w PPTX te znaki mają krój zastępczy ${FALLBACK_FONT}`);
}

// ---------- obrazy: kopie z zaokrąglonymi rogami ----------
if (jobs.length) {
  const jf = path.join(CWD, 'out', `.img-jobs-${process.pid}.json`);
  fs.mkdirSync(path.dirname(jf), { recursive: true });
  fs.writeFileSync(jf, JSON.stringify(jobs));
  try { console.log(execFileSync('python3', [path.join(KIT, 'lib', 'prep_images.py'), jf], { encoding: 'utf8' }).trim()); }
  catch (e) { console.error('Błąd przygotowania obrazów:\n' + (e.stdout || '') + (e.stderr || e.message)); process.exit(1); }
  fs.unlinkSync(jf);
}

// ---------- zapis ----------
const outDir = path.join(CWD, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${outName}.pptx`);
await pres.writeFile({ fileName: outFile });
const chk = await postfix(outFile, { themeName: branded ? BRAND : 'Wykład', title: outName, author: pres.author, company: pres.company, subject: deck.subject || '' });
if (chk.zenit) warns.push(`WARN plik: słowo „zenit” występuje w PPTX ${chk.zenit} razy`);

fs.writeFileSync(path.join(outDir, `${outName}.slides.json`), JSON.stringify(manifest, null, 1));
const report = [...warns, ...infos];
fs.writeFileSync(path.join(outDir, `${outName}.warn.txt`), report.join('\n') + (report.length ? '\n' : ''));
report.forEach((w) => console.log(w));
// ---------- raport różnorodności ----------
const DIAG = new Set(['lancuch', 'algorytm', 'osCzasu', 'kroki', 'skala', 'przekroj', 'cykl', 'schemat']);
{
  const N = stats.length, pct = (k) => (N ? Math.round((100 * k) / N) : 0);
  let run = { type: '', len: 0, from: 0 }, best = { type: '', len: 0, from: 0 };
  stats.forEach((st, i) => {
    if (st.type === run.type && !st.annex) run.len++; else run = { type: st.type, len: 1, from: st.n };
    if (run.len > best.len) best = { ...run };
  });
  const nP = stats.filter((st) => st.type === 'punkty').length;
  const nImg = stats.filter((st) => st.img).length, nDiag = stats.filter((st) => DIAG.has(st.type)).length;
  const nVis = stats.filter((st) => st.img || DIAG.has(st.type)).length;
  const gold = stats.reduce((a, st) => a + st.gold, 0), goldSl = stats.filter((st) => st.gold > 0).length;
  const lines = [
    `RAPORT RÓŻNORODNOŚCI · ${outName}`,
    `slajdy razem: ${n} · slajdy treści: ${N} (w tym aneks: ${stats.filter((st) => st.annex).length})`,
    `typy (${Object.keys(typeCount).length}): ${Object.entries(typeCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([k, v]) => `${k}:${v}`).join(' ')}`,
    `najdłuższa seria tego samego typu: ${best.len} × ${best.type || '–'}${best.len ? ` (od slajdu ${best.from})` : ''}`,
    `punkty: ${nP} (${pct(nP)}%)`,
    `z obrazem albo schematem: ${nVis} (${pct(nVis)}%) · z obrazem: ${nImg} · schematy: ${nDiag}`,
    `złote kropki: ${gold} na ${goldSl} slajdach (${pct(goldSl)}% slajdów treści)`,
  ];
  fs.writeFileSync(path.join(outDir, `${outName}.stats.txt`), lines.join('\n') + '\n');
  lines.forEach((l) => console.log(l));
}
const used = Object.entries(typeCount).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${v}`).join(' ');
console.log(`zapisano ${path.relative(CWD, outFile)} · slajdy: ${n} · ostrzeżenia: ${warns.length} · typy: ${used}`);
