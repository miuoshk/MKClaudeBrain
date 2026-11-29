// Wczytuje biofizyka_static.ts, zdejmuje TS-only składnię, eval'uje
// i wypluwa JSON z wszystkimi pytaniami.

import { readFileSync, writeFileSync } from 'fs';

let src = readFileSync('./source.ts', 'utf-8');

// 1. Wytnij import
src = src.replace(/^import\s+.*?;$/gm, '');

// 2. Wytnij adnotacje typów (": Question[]", ": Record<string, string>")
src = src.replace(/:\s*Question\[\]/g, '');
src = src.replace(/:\s*Record<[^>]+>/g, '');

// 3. Zostaw exporty jako zwykłe const, żeby wszystkie zmienne były w jednym scopie eval
src = src.replace(/^export\s+const/gm, 'const');

// 4. Dodaj na końcu eksport do JSON
src += '\n\nglobalThis.__OUT__ = ALL_BIOFIZ_QUESTIONS;\n';

// Odpal jako JS w bieżącym kontekście
const fn = new Function(src);
fn();

const questions = globalThis.__OUT__;
console.error(`Wyekstrahowano ${questions.length} pytań`);

// Walidacja
const missing = questions.filter(q => !q.id || !q.text || !q.options || !q.correctOptionId || !q.topic);
if (missing.length) {
  console.error(`UWAGA: ${missing.length} pytań ma braki w polach`);
  console.error(JSON.stringify(missing.slice(0, 3), null, 2));
}

// Rozkład po topic
const byTopic = {};
for (const q of questions) {
  byTopic[q.topic] = (byTopic[q.topic] || 0) + 1;
}
console.error('Rozkład po topic:', byTopic);

writeFileSync('./questions.json', JSON.stringify(questions, null, 2), 'utf-8');
console.error('Zapisano questions.json');
