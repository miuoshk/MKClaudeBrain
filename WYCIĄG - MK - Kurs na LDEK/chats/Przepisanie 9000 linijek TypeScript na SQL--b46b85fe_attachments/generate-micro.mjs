// JSON → SQL dla mikrobiologii
// 12 topicow MICRO-C1..MICRO-C12
// UWAGA: cleanText() NIE usuwa markdownu (RichContent renderuje **bold**, tabele, math)
// Tylko emoji wycinamy.

import { readFileSync, writeFileSync } from 'fs';

const questions = JSON.parse(readFileSync('./questions.json', 'utf-8'));

const TOPIC_MAP = {
  'C-1': 'MICRO-C1',
  'C-2': 'MICRO-C2',
  'C-3': 'MICRO-C3',
  'C-4': 'MICRO-C4',
  'C-5': 'MICRO-C5',
  'C-6': 'MICRO-C6',
  'C-7': 'MICRO-C7',
  'C-8': 'MICRO-C8',
  'C-9': 'MICRO-C9',
  'C-10': 'MICRO-C10',
  'C-11': 'MICRO-C11',
  'C-12': 'MICRO-C12',
};

const TOPIC_NAMES = {
  'MICRO-C1': 'Wprowadzenie, budowa komórki, genetyka bakterii',
  'MICRO-C2': 'Dezynfekcja i sterylizacja',
  'MICRO-C3': 'Immunologia I – odporność wrodzona',
  'MICRO-C4': 'Immunologia II – odporność nabyta',
  'MICRO-C5': 'Surowice, szczepionki, Mycobacterium',
  'MICRO-C6': 'Grzyby, promieniowce, laseczki, maczugowce',
  'MICRO-C7': 'Choroby weneryczne, krętki',
  'MICRO-C8': 'Ziarniaki Gram(+) i Gram(-)',
  'MICRO-C9': 'Pałeczki Gram(-)',
  'MICRO-C10': 'Wirusologia ogólna, wirusy DNA',
  'MICRO-C11': 'Wirusy RNA',
  'MICRO-C12': 'Antybiotykoterapia',
};

const SUBJECT_ID = 'mikrobiologia-2-stom';
const SUBJECT_NAME = 'Mikrobiologia';
const SUBJECT_SHORT = 'MICRO';

// ============================================
// CZYSZCZENIE - tylko emoji, NIE markdown
// ============================================
function cleanText(text) {
  if (!text) return '';
  return text
    .replace(/[\u{1F300}-\u{1F9FF}]/gu, '')
    .replace(/[\u{2600}-\u{27BF}]/gu, '')
    .replace(/[\u{1F000}-\u{1F2FF}]/gu, '')
    .replace(/[\u{2190}-\u{21FF}]/gu, '')
    .replace(/[\u{2700}-\u{27BF}]/gu, '')
    .replace(/[\u{FE00}-\u{FE0F}]/gu, '')
    .replace(/\u{200D}/gu, '')
    // ZACHOWUJEMY: **bold**, *italic*, | tabele |, $math$, ```code```, ![images]
    // bo RichContent to renderuje jako rich markdown
    // Tylko sprzątamy nadmiarowe spacje / newlines
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function escSQL(s) {
  if (s === null || s === undefined) return 'NULL';
  return "'" + String(s).replace(/'/g, "''") + "'";
}

// ============================================
// DEDUPLIKACJA + RENUMERACJA KONFLIKTÓW
// ============================================
const seen = new Map();   // id → first question
const final = [];
let nextFreeNumber = 597; // template mówi "Wolne: micro-exam-597 i dalej"
let identicalDuplicates = 0;
let renumbered = 0;
const renumberLog = [];

for (const q of questions) {
  if (!seen.has(q.id)) {
    seen.set(q.id, q);
    final.push(q);
    continue;
  }

  // Już istnieje - sprawdź czy to identyczna kopia czy konflikt
  const first = seen.get(q.id);
  const isIdentical = first.text === q.text && first.correctOptionId === q.correctOptionId;

  if (isIdentical) {
    // Identyczna kopia - pomijamy
    identicalDuplicates++;
    continue;
  }

  // Konflikt - renumerujemy
  // Specjalny przypadek: micro-exam-465 ma to samo pytanie z różnym correctId
  if (first.text === q.text && first.correctOptionId !== q.correctOptionId) {
    // To NIE renumerujemy - bierzemy tylko pierwsze (decyzja Miłosza: 'a' fimbrie)
    renumberLog.push(`  ${q.id}: konflikt correctId (${first.correctOptionId} vs ${q.correctOptionId}) → wzięto pierwszy '${first.correctOptionId}'`);
    identicalDuplicates++;
    continue;
  }

  // Różne pytania z tym samym ID - drugiemu dajemy nowy ID
  const newId = `micro-exam-${String(nextFreeNumber).padStart(3, '0')}`;
  nextFreeNumber++;
  renumbered++;
  renumberLog.push(`  ${q.id} (różne treści) → drugie pytanie renumerowane na ${newId}`);
  final.push({ ...q, id: newId });
}

console.error(`Po deduplikacji: ${final.length} pytań`);
console.error(`Pominięte identyczne duplikaty: ${identicalDuplicates}`);
console.error(`Renumerowane konflikty: ${renumbered}`);
if (renumberLog.length > 0) {
  console.error('Log:');
  renumberLog.forEach(l => console.error(l));
}

// ============================================
// SQL
// ============================================
let sql = '-- ============================================\n';
sql += `-- MIKROBIOLOGIA - import ${final.length} pytań\n`;
sql += `-- Wygenerowano: ${new Date().toISOString()}\n`;
sql += '-- Źródło: microdb_static.ts (15 tablic zlepionych w STATIC_MICRO_QUESTIONS)\n';
sql += `-- Po dedup: ${identicalDuplicates} duplikatów pominięto, ${renumbered} konfliktów renumerowano\n`;
sql += '-- UWAGA: explanationy zachowują markdown (RichContent) - emoji wycięte\n';
sql += '-- ============================================\n\n';

// 1. Subject
sql += '-- 1. Subject\n';
sql += `INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)\n`;
sql += `VALUES (${escSQL(SUBJECT_ID)}, ${escSQL(SUBJECT_NAME)}, ${escSQL(SUBJECT_SHORT)}, 'bug', 2, 'stomatologia', 'knnp', 30)\n`;
sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, short_name = EXCLUDED.short_name;\n\n`;

// 2. Topics
sql += '-- 2. Topics (12 sztuk)\n';
let order = 1;
for (const [tid, tname] of Object.entries(TOPIC_NAMES)) {
  sql += `INSERT INTO topics (id, subject_id, name, display_order, question_count)\n`;
  sql += `VALUES (${escSQL(tid)}, ${escSQL(SUBJECT_ID)}, ${escSQL(tname)}, ${order}, 0)\n`;
  sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subject_id = EXCLUDED.subject_id, display_order = EXCLUDED.display_order;\n`;
  order++;
}
sql += '\n';

// 3. Pytania
sql += `-- 3. Pytania (${final.length})\n`;
sql += 'INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, image_url, question_type, is_active) VALUES\n';

const rows = [];
let skipped = 0;
let emojiCleaned = 0;
const unknownTopics = new Set();

for (const q of final) {
  const topicCode = q.topic.split(':')[0].trim();
  const topicId = TOPIC_MAP[topicCode];

  if (!topicId) {
    console.error(`Pomijam ${q.id} - nieznany topic: "${topicCode}"`);
    unknownTopics.add(topicCode);
    skipped++;
    continue;
  }

  const options = q.options.map(o => ({
    id: String(o.id).toLowerCase(),
    text: o.text,
    ...(o.imageUrl ? { imageUrl: o.imageUrl } : {}),
  }));
  const correctId = String(q.correctOptionId).toLowerCase();

  if (!options.find(o => o.id === correctId)) {
    console.error(`UWAGA ${q.id}: correctId="${correctId}" nie pasuje do [${options.map(o => o.id).join(',')}]`);
  }

  const cleanedExplanation = cleanText(q.explanation || '');
  if (cleanedExplanation !== (q.explanation || '').trim()) emojiCleaned++;
  const cleanedText = cleanText(q.text || '');

  const optionsJsonb = JSON.stringify(options);

  // Mikrobiologia w sample nie ma obrazków, ale obsługujemy na wszelki wypadek
  const imageUrlSql = q.imageUrl ? escSQL(q.imageUrl) : 'NULL';
  const isActive = q.imageUrl ? 'false' : 'true';

  const row =
    '(' +
    [
      escSQL(q.id),
      escSQL(topicId),
      escSQL(cleanedText),
      escSQL(optionsJsonb) + '::jsonb',
      escSQL(correctId),
      escSQL(cleanedExplanation),
      imageUrlSql,
      escSQL('single_choice'),
      isActive,
    ].join(', ') +
    ')';
  rows.push(row);
}

sql += rows.join(',\n');
sql += '\nON CONFLICT (id) DO UPDATE SET\n';
sql += '  topic_id = EXCLUDED.topic_id,\n';
sql += '  text = EXCLUDED.text,\n';
sql += '  options = EXCLUDED.options,\n';
sql += '  correct_option_id = EXCLUDED.correct_option_id,\n';
sql += '  explanation = EXCLUDED.explanation;\n';
sql += '  -- UWAGA: is_active NIE jest nadpisywane przy konflikcie\n\n';

// 4. UPDATE question_count
sql += '-- 4. Synchronizacja liczników w topics\n';
for (const tid of Object.keys(TOPIC_NAMES)) {
  sql += `UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = ${escSQL(tid)} AND is_active = true) WHERE id = ${escSQL(tid)};\n`;
}

writeFileSync('./mikrobiologia.sql', sql, 'utf-8');
console.error(`\nWygenerowano mikrobiologia.sql`);
console.error(`Wstawiono: ${rows.length} pytań, pominięto (nieznany topic): ${skipped}`);
console.error(`Wyczyszczono emoji w: ${emojiCleaned} explanationach`);
if (unknownTopics.size > 0) {
  console.error(`Nieznane topiki: ${[...unknownTopics].join(', ')}`);
}
console.error(`Rozmiar SQL: ${Math.round(sql.length / 1024)} KB`);
