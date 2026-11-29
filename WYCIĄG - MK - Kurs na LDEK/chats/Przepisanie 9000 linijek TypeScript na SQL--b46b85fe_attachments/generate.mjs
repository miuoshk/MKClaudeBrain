// Konwertuje questions.json → biofizyka.sql
// Zgodny ze schematem KNNP: bez difficulty, z question_type, lowercase IDs opcji.

import { readFileSync, writeFileSync } from 'fs';

const questions = JSON.parse(readFileSync('./questions.json', 'utf-8'));

// Mapowanie topic ze źródła → topic_id w Supabase
// Wszystkie z prefixem BIOF-, czytelne i krótkie.
const TOPIC_MAP = {
  'C-1': 'BIOF-C1',  // Biospektroskopia
  'C-2': 'BIOF-C2',  // Optyka cieczy
  'C-3': 'BIOF-C3',  // Bioreologia
  'C-4': 'BIOF-C4',  // Biomechanika
  'S-1': 'BIOF-S1',  // Promieniowanie jonizujące
  'S-2': 'BIOF-S2',  // Promieniowanie niejonizujące, lasery, RTG
  'S-3': 'BIOF-S3',  // Bioakustyka, USG
  'W-1': 'BIOF-W1',  // Błędy pomiarowe
  'W-3': 'BIOF-W3',  // Ultrasonografia (wykład)
  'W-4': 'BIOF-W4',  // CT
  'W-5': 'BIOF-W5',  // NMR/MRI
};

const TOPIC_NAMES = {
  'BIOF-C1': 'Biospektroskopia',
  'BIOF-C2': 'Optyka cieczy (refrakcja, polaryzacja)',
  'BIOF-C3': 'Bioreologia (lepkość, wiskozymetria)',
  'BIOF-C4': 'Biomechanika (sprężystość, dźwignie)',
  'BIOF-S1': 'Promieniowanie jonizujące, dozymetria',
  'BIOF-S2': 'Promieniowanie niejonizujące, lasery, RTG',
  'BIOF-S3': 'Bioakustyka, słuch, USG',
  'BIOF-W1': 'Błędy pomiarowe',
  'BIOF-W3': 'Ultrasonografia (wykład)',
  'BIOF-W4': 'Tomografia komputerowa (CT)',
  'BIOF-W5': 'Tomografia rezonansu magnetycznego (MRI/NMR)',
};

const SUBJECT_ID = 'biofizyka-1-stom';
const SUBJECT_NAME = 'Biofizyka';
const SUBJECT_SHORT = 'BIOF';

function escSQL(s) {
  if (s === null || s === undefined) return 'NULL';
  return "'" + String(s).replace(/'/g, "''") + "'";
}

// 1. SEED subject
let sql = '-- ============================================\n';
sql += '-- BIOFIZYKA - import 713 pytań\n';
sql += `-- Wygenerowano: ${new Date().toISOString()}\n`;
sql += '-- ============================================\n\n';

sql += '-- 1. Subject\n';
sql += `INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)\n`;
sql += `VALUES (${escSQL(SUBJECT_ID)}, ${escSQL(SUBJECT_NAME)}, ${escSQL(SUBJECT_SHORT)}, 'zap', 1, 'stomatologia', 'knnp', 10)\n`;
sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, short_name = EXCLUDED.short_name;\n\n`;

// 2. SEED topics
sql += '-- 2. Topics (11 sztuk)\n';
let order = 1;
for (const [tid, tname] of Object.entries(TOPIC_NAMES)) {
  sql += `INSERT INTO topics (id, subject_id, name, display_order, question_count)\n`;
  sql += `VALUES (${escSQL(tid)}, ${escSQL(SUBJECT_ID)}, ${escSQL(tname)}, ${order}, 0)\n`;
  sql += `ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subject_id = EXCLUDED.subject_id, display_order = EXCLUDED.display_order;\n`;
  order++;
}
sql += '\n';

// 3. INSERT pytań
sql += '-- 3. Pytania (713)\n';
sql += 'INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, question_type, is_active) VALUES\n';

const rows = [];
let skipped = 0;
for (const q of questions) {
  const topicId = TOPIC_MAP[q.topic];
  if (!topicId) {
    console.error(`Pomijam ${q.id} - nieznany topic: ${q.topic}`);
    skipped++;
    continue;
  }

  // Lowercase IDs opcji (schemat oczekuje a/b/c/d)
  const options = q.options.map(o => ({
    id: String(o.id).toLowerCase(),
    text: o.text,
  }));
  const correctId = String(q.correctOptionId).toLowerCase();

  // Walidacja: correctId musi być wśród opcji
  if (!options.find(o => o.id === correctId)) {
    console.error(`UWAGA ${q.id}: correctId="${correctId}" nie pasuje do żadnej opcji [${options.map(o => o.id).join(',')}]`);
  }

  const optionsJsonb = JSON.stringify(options);

  const row =
    '(' +
    [
      escSQL(q.id),
      escSQL(topicId),
      escSQL(q.text),
      escSQL(optionsJsonb) + '::jsonb',
      escSQL(correctId),
      escSQL(q.explanation),
      escSQL('single_choice'),
      'true',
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
sql += '  explanation = EXCLUDED.explanation;\n\n';

// 4. UPDATE question_count
sql += '-- 4. Synchronizacja liczników w topics\n';
for (const tid of Object.keys(TOPIC_NAMES)) {
  sql += `UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = ${escSQL(tid)} AND is_active = true) WHERE id = ${escSQL(tid)};\n`;
}

writeFileSync('./biofizyka.sql', sql, 'utf-8');
console.error(`\nWygenerowano biofizyka.sql`);
console.error(`Wstawiono: ${rows.length} pytań, pominięto: ${skipped}`);
console.error(`Rozmiar SQL: ${Math.round(sql.length / 1024)} KB`);
