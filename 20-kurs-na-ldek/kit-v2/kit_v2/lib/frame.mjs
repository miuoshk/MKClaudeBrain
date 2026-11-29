// Rama slajdu treści: etykieta sekcji, pigułka, tytuł; zwraca pole treści.
import { M, CW, LABEL_Y, LABEL_H, TITLE_Y, TITLE_GAP, BODY_BOTTOM, K, SZ } from './theme.mjs';
import { fit, nb, lineH } from './measure.mjs';

export const TITLE_LH = 0.845;   // interlinia tytułu ≈ 1,1 em

const DARK_PILLS = new Set(['Przypadek kliniczny', 'Omówienie przypadku']);

/**
 * @param c     Canvas
 * @param o     { label, title, pill }
 * @returns {{x, y, w, h}} pole treści w px siatki
 */
export function frame(c, { label, title, pill }) {
  let pw = 0;
  if (pill) {
    const dark = DARK_PILLS.has(pill);
    pw = c.pill(M + CW, LABEL_Y - 4, pill, { anchor: 'r', bg: dark ? K.butelka : K.szron, fg: dark ? K.krem : K.las });
  }
  if (label) {
    const lw = CW - (pw ? pw + 32 : 0);
    if (c.capsW(label) > lw) c.warn('etykieta sekcji (nazwa bloku) nie mieści się w jednym wierszu');
    c.caps(M, LABEL_Y, lw, label, { h: LABEL_H });
  }
  let y = TITLE_Y;
  if (title) {
    const f = fit(nb(title), { w: CW, sizes: SZ.title, font: 'x', lh: TITLE_LH, maxLines: 2, track: -1 });
    if (!f.ok) c.warn(`tytuł ma ${f.lines} wiersze (limit 2) – skróć`);
    c.text(M, TITLE_Y, CW, f.h, title, { size: f.size, font: 'x', lh: TITLE_LH, track: -1, balance: true, name: 'Tytuł' });
    y = TITLE_Y + f.lines * lineH(f.size, TITLE_LH) + TITLE_GAP;
  }
  return { x: M, y, w: CW, h: BODY_BOTTOM - y };
}

/** Wysokość karty: treść zajmuje co najmniej ~62% karty, karta nie wychodzi poza pole. */
export const cardH = (need, avail, ratio = 0.62) => Math.min(avail, Math.max(need, need / ratio));
