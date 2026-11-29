// Notatki prelegenta: jedno zdanie = jedna linia z „– ”. Tekst bez zmian, zmienia się tylko układ.
const ABBR = new Set(('np m.in tzw ok wg itp itd tj tzn ds dr prof doc lek dent mgr hab r s ss ryc rys tab tabl wyd red rozdz ' +
  'św ang łac gr al wsp vs nr pkt por zob cyt cz t mln mld tys godz min max ul im n nn m mm kl st j p.n.e n.e ' +
  'tzn ww jw mies tyg ew wz ust art poz zm ok.ok sp spp var ssp gen lat rok dz sek prep pt').split(/\s+/));
const LABELS = /^(Pytanie do sali:|Pytanie:|Aktualizacja:|Ciekawostka:|Rozszerzenie:|Uwaga:|Przykład:)\s+/;
const UP = /[A-ZĄĆĘŁŃÓŚŹŻ„"«]/;

export function splitSentences(p) {
  const out = []; let start = 0;
  const re = /([.!?…]+["”»)]?)(\s+)/g; let m;
  while ((m = re.exec(p))) {
    const end = m.index + m[1].length, next = p[end + m[2].length];
    if (!next || !UP.test(next)) continue;
    if (m[1][0] === '.') {
      const before = p.slice(start, m.index).match(/(\S+)$/);
      const tok = before ? before[1].replace(/^[(„"«]+/, '') : '';
      if (ABBR.has(tok.toLowerCase())) continue;          // np. / r. / s. / wsp.
      if (/^[A-ZĄĆĘŁŃÓŚŹŻ]$/.test(tok)) continue;         // inicjał: L. / S.
      if (/^([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]\.)+[A-Za-z]?$/.test(tok)) continue; // L.H / m.in
    }
    out.push(p.slice(start, end).trim()); start = end + m[2].length;
  }
  const rest = p.slice(start).trim(); if (rest) out.push(rest);
  return out;
}

export function formatNote(note) {
  return note.split(/\n\s*\n/).map((para) => para.split('\n').map((line) => {
    line = line.trim(); if (!line) return '';
    let label = ''; const lm = line.match(LABELS);
    if (lm) { label = lm[1]; line = line.slice(lm[0].length); }
    const lines = splitSentences(line).map((x) => '– ' + x);
    return (label ? label + '\n' : '') + lines.join('\n');
  }).filter(Boolean).join('\n')).filter(Boolean).join('\n\n');
}
