// JSON → SQL dla fizjologii
// 10 topicow: PHYS-S1..PHYS-S9 (egzamin) + PHYS-CX (ćwiczenia)
// Czyści emoji z explanationów (memory: "no emoji anywhere")

import { readFileSync, writeFileSync } from 'fs';

const questions = JSON.parse(readFileSync('./questions.json', 'utf-8'));

// Mapowanie kodu źródłowego → topic_id w Supabase
const TOPIC_MAP = {
  'S-1': 'PHYS-S1',
  'S-2': 'PHYS-S2',
  'S-3': 'PHYS-S3',
  'S-4': 'PHYS-S4',
  'S-5': 'PHYS-S5',
  'S-6': 'PHYS-S6',
  'S-7': 'PHYS-S7',
  'S-8': 'PHYS-S8',
  'S-9': 'PHYS-S9',
  'CX': 'PHYS-CX',
};

const TOPIC_NAMES = {
  'PHYS-S1': 'Pobudliwość i mięśnie',
  'PHYS-S2': 'Homeostaza i krew',
  'PHYS-S3': 'Układ nerwowy',
  'PHYS-S4': 'Receptory',
  'PHYS-S5': 'Układ oddechowy',
  'PHYS-S6': 'Układ krążenia',
  'PHYS-S7': 'Układ wydalniczy',
  'PHYS-S8': 'Układ pokarmowy',
  'PHYS-S9': 'Układ wewnątrzwydzielniczy i rozrodczy',
  'PHYS-CX': 'Zaliczenie ćwiczeń',
};

const SUBJECT_ID = 'fizjologia-2-stom';
const SUBJECT_NAME = 'Fizjologia';
const SUBJECT_SHORT = 'PHYS';

// ============================================
// CZYSZCZENIE EXPLANATION
// ============================================
function cleanText(text) {
  if (!text) return '';
  return text
    // Emoji ranges (Unicode planes z emoji)
    .replace(/[\u{1F300}-\u{1F9FF}]/gu, '')
    .replace(/[\u{2600}-\u{27BF}]/gu, '')
    .replace(/[\u{1F000}-\u{1F2FF}]/gu, '')
    .replace(/[\u{2190}-\u{21FF}]/gu, '')   // strzałki
    .replace(/[\u{2700}-\u{27BF}]/gu, '')   // dingbats
    // Variation selectors po emoji (np. ⚠️ to ⚠ + VS16)
    .replace(/[\u{FE00}-\u{FE0F}]/gu, '')
    // Wieloznaki ZWJ (used in emoji sequences)
    .replace(/\u{200D}/gu, '')
    // Markdown bold/italic
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    // Wielokrotne spacje w linii (ale zachowujemy newliny)
    .replace(/[ \t]+/g, ' ')
    // Wielokrotne newlines → max 2
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function escSQL(s) {
  if (s === null || s === undefined) return 'NULL';
  return "'" + String(s).replace(/'/g, "''") + "'";
}

// ============================================
// SQL
// ============================================
let sql = '-- ============================================\n';
sql += '-- FIZJOLOGIA - import 738 pytań\n';
sql += `-- Wygenerowano: ${new Date().toISOString()}\n`;
sql += '-- Źródło: physiodb_static.ts (EXAM + EXAM_EXTRA + CLASS)\n';
sql += '-- VALKYRIA pominięta zgodnie z decyzją\n';
sql += '-- ============================================\n\n';

// 1. SEED subject
sql += '-- 1. Subject\n';
sql += `INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)\n`;
sql += `VALUES (${escSQL(SUBJECT_ID)}, ${escSQL(SUBJECT_NAME)}, ${escSQL(SUBJECT_SHORT)}, 'activity', 2, 'stomatologia', 'knnp', 20)\n`;
sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, short_name = EXCLUDED.short_name;\n\n`;

// 2. SEED topics
sql += '-- 2. Topics (10 sztuk)\n';
let order = 1;
for (const [tid, tname] of Object.entries(TOPIC_NAMES)) {
  sql += `INSERT INTO topics (id, subject_id, name, display_order, question_count)\n`;
  sql += `VALUES (${escSQL(tid)}, ${escSQL(SUBJECT_ID)}, ${escSQL(tname)}, ${order}, 0)\n`;
  sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subject_id = EXCLUDED.subject_id, display_order = EXCLUDED.display_order;\n`;
  order++;
}
sql += '\n';

// 3. INSERT pytań
sql += '-- 3. Pytania (738)\n';
sql += 'INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, image_url, question_type, is_active) VALUES\n';

const rows = [];
let skipped = 0;
let emojiCleaned = 0;
const unknownTopics = new Set();

for (const q of questions) {
  // Parsuj kod topica z pełnej formy: "S-5: Układ oddechowy." → "S-5"
  const topicCode = q.topic.split(':')[0].trim();
  const topicId = TOPIC_MAP[topicCode];

  if (!topicId) {
    console.error(`Pomijam ${q.id} - nieznany topic: "${q.topic}" → kod "${topicCode}"`);
    unknownTopics.add(topicCode);
    skipped++;
    continue;
  }

  // Lowercase IDs opcji
  const options = q.options.map(o => ({
    id: String(o.id).toLowerCase(),
    text: o.text,
  }));
  const correctId = String(q.correctOptionId).toLowerCase();

  if (!options.find(o => o.id === correctId)) {
    console.error(`UWAGA ${q.id}: correctId="${correctId}" nie pasuje do opcji [${options.map(o => o.id).join(',')}]`);
  }

  // Czyszczenie explanation z emoji
  const cleanedExplanation = cleanText(q.explanation || '');
  if (cleanedExplanation !== (q.explanation || '').trim()) emojiCleaned++;

  const optionsJsonb = JSON.stringify(options);

  // Brak obrazków w fizjologii (sprawdzone)
  const imageUrlSql = q.imageUrl ? escSQL(q.imageUrl) : 'NULL';
  const isActive = q.imageUrl ? 'false' : 'true';

  const row =
    '(' +
    [
      escSQL(q.id),
      escSQL(topicId),
      escSQL(q.text),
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

writeFileSync('./fizjologia.sql', sql, 'utf-8');
console.error(`\nWygenerowano fizjologia.sql`);
console.error(`Wstawiono: ${rows.length} pytań, pominięto: ${skipped}`);
console.error(`Wyczyszczono emoji w: ${emojiCleaned} explanationach`);
if (unknownTopics.size > 0) {
  console.error(`Nieznane topiki: ${[...unknownTopics].join(', ')}`);
}
console.error(`Rozmiar SQL: ${Math.round(sql.length / 1024)} KB`);
