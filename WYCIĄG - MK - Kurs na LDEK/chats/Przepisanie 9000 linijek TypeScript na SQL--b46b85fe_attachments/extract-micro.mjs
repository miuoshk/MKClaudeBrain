// Ekstrakcja pytań mikrobiologii ze STATIC_MICRO_QUESTIONS
// Wszystkie 15 tablic jest zlepionych w STATIC_MICRO_QUESTIONS przez spread

import { readFileSync, writeFileSync } from 'fs';

let src = readFileSync('./source.ts', 'utf-8');

// Obetnij plik tak, żeby pominąć helper funkcje na końcu jeśli są
// (zaczynamy od pierwszej linii do końca - skoro nie ma helper'ów z TS typami,
//  zostawiamy całość)

// 1. Wytnij importy
src = src.replace(/^import\s+.*?;$/gm, '');

// 2. Adnotacje typów
src = src.replace(/:\s*Question\[\]/g, '');
src = src.replace(/:\s*Record<[^>]+>/g, '');
src = src.replace(/\s+as\s+Subject/g, '');

// 3. Helper functions z TS-only składnią (jak w fizjologii)
src = src.replace(/\(([a-zA-Z_]+):\s*string\)/g, '($1)');
src = src.replace(/\):\s*string\s*=>/g, ') =>');

// 4. Export const → const
src = src.replace(/^export\s+const/gm, 'const');

// 5. Dodaj na końcu eksport
src += '\n\nglobalThis.__OUT__ = STATIC_MICRO_QUESTIONS;\n';

try {
  const fn = new Function(src);
  fn();
} catch (e) {
  console.error('Błąd parsowania:', e.message);
  console.error(e.stack.split('\n').slice(0, 3).join('\n'));
  process.exit(1);
}

const questions = globalThis.__OUT__;
console.error(`Wyekstrahowano ${questions.length} pytań`);

// Walidacja
const missing = questions.filter(q => !q.id || !q.text || !q.options || !q.correctOptionId || !q.topic);
if (missing.length) {
  console.error(`UWAGA: ${missing.length} pytań ma braki:`);
  missing.slice(0, 3).forEach(q => console.error(' ', q.id || '(brak id)', '-', Object.keys(q).join(',')));
}

// Duplikaty ID
const idCounts = {};
for (const q of questions) idCounts[q.id] = (idCounts[q.id] || 0) + 1;
const dups = Object.entries(idCounts).filter(([_, n]) => n > 1);
if (dups.length) {
  console.error(`\nUWAGA: ${dups.length} duplikatów ID:`);
  dups.slice(0, 10).forEach(([id, n]) => console.error(`  ${id} x ${n}`));
}

// Rozkład po topic (po sparsowaniu pełnej formy)
const byTopic = {};
for (const q of questions) {
  const code = q.topic.split(':')[0].trim();
  byTopic[code] = (byTopic[code] || 0) + 1;
}
console.error('\nRozkład po topic (kody):');
const sortedCodes = Object.keys(byTopic).sort((a, b) => {
  const na = parseInt(a.replace(/\D/g, ''));
  const nb = parseInt(b.replace(/\D/g, ''));
  return na - nb;
});
sortedCodes.forEach(k => console.error(`  ${k}: ${byTopic[k]}`));

writeFileSync('./questions.json', JSON.stringify(questions, null, 2), 'utf-8');
console.error('\nZapisano questions.json');
