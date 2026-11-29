// Ekstrakcja pytań fizjologii z static.ts
// Łączy PHYSIO_EXAM_QUESTIONS + PHYSIO_EXAM_QUESTIONS_EXTRA + PHYSIO_CLASS_QUESTIONS
// VALKYRIA pomijamy zgodnie z decyzją.

import { readFileSync, writeFileSync } from 'fs';

let src = readFileSync('./source.ts', 'utf-8');

// 1. Wytnij importy
src = src.replace(/^import\s+.*?;$/gm, '');

// 2. Adnotacje typów
src = src.replace(/:\s*Question\[\]/g, '');
src = src.replace(/:\s*Record<[^>]+>/g, '');
src = src.replace(/\s+as\s+Subject/g, '');

// 3. Stub'y dla referencji do nieistniejących symboli
// PHYSIO_VALKYRIA_QUESTIONS jest w drugim pliku, my go nie ładujemy → stub
src = 'const PHYSIO_VALKYRIA_QUESTIONS = [];\n' + src;

// 4. Export const → const (żeby wszystko siedziało w jednym scope)
src = src.replace(/^export\s+const/gm, 'const');
src = src.replace(/^export\s+default\s+/gm, 'const __default__ = ');

// 5. Wytnij arrow function exports które mogą wywoływać błędy (getPhysioQuestionsByScope itp.)
// Nie potrzebujemy ich do ekstrakcji - tylko same tablice pytań.

// Dodaj na końcu eksport puli
src += '\n\nglobalThis.__OUT__ = {\n';
src += '  exam: PHYSIO_EXAM_QUESTIONS,\n';
src += '  examExtra: PHYSIO_EXAM_QUESTIONS_EXTRA,\n';
src += '  classQ: PHYSIO_CLASS_QUESTIONS,\n';
src += '};\n';

try {
  const fn = new Function(src);
  fn();
} catch (e) {
  console.error('Błąd parsowania:', e.message);
  console.error('Linia w stack:', e.stack.split('\n').slice(0, 5).join('\n'));
  process.exit(1);
}

const { exam, examExtra, classQ } = globalThis.__OUT__;

console.error(`PHYSIO_EXAM_QUESTIONS: ${exam.length}`);
console.error(`PHYSIO_EXAM_QUESTIONS_EXTRA: ${examExtra.length}`);
console.error(`PHYSIO_CLASS_QUESTIONS: ${classQ.length}`);

// Połącz w jedną listę z meta-flagą pool (do statystyk, nie do bazy)
const all = [
  ...exam.map(q => ({ ...q, _pool: 'EXAM' })),
  ...examExtra.map(q => ({ ...q, _pool: 'EXAM_EXTRA' })),
  ...classQ.map(q => ({ ...q, _pool: 'CLASS' })),
];

console.error(`\nRazem: ${all.length} pytań`);

// Walidacja
const missing = all.filter(q => !q.id || !q.text || !q.options || !q.correctOptionId || !q.topic);
if (missing.length) {
  console.error(`UWAGA: ${missing.length} pytań ma braki w polach`);
  missing.slice(0, 3).forEach(q => console.error(' ', JSON.stringify(q).slice(0, 200)));
}

// Duplikaty ID
const idCounts = {};
for (const q of all) idCounts[q.id] = (idCounts[q.id] || 0) + 1;
const dups = Object.entries(idCounts).filter(([_, n]) => n > 1);
if (dups.length) {
  console.error(`\nUWAGA: ${dups.length} duplikatów ID:`);
  dups.slice(0, 10).forEach(([id, n]) => console.error(`  ${id} x ${n}`));
}

// Rozkład po topic (po sparsowaniu pełnej formy)
const byTopic = {};
for (const q of all) {
  const code = q.topic.split(':')[0].trim(); // "S-5: Układ..." → "S-5"
  byTopic[code] = (byTopic[code] || 0) + 1;
}
console.error('\nRozkład po topic (sparsowane kody):');
Object.entries(byTopic).sort().forEach(([k, v]) => console.error(`  ${k}: ${v}`));

writeFileSync('./questions.json', JSON.stringify(all, null, 2), 'utf-8');
console.error('\nZapisano questions.json');
