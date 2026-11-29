// Walidator rozdziałów bez klucza serwisowego (README obok): te same reguły co `podrecznik:check`,
// ale odwołania do bazy (tematy, hasła, „różnicuj”, sekcje, pytania) czyta ze zrzutu JSON
// zrobionego przez connector Supabase. Zrzut: {topics:[[id,subject_id]], concepts:[[id,slug,topic_id,subject_id]],
// links:[[from_id,to_id]], sections:[[note_id,anchor]], questions:[[id,is_active,topic_id]]}.
// Użycie: npx tsx --import ./scripts/test-setup.mjs scripts/podrecznik/latki/check-offline.ts <zrzut.json> [--subject x] [--json]
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { SupabaseClient } from "@supabase/supabase-js";
import { checkChapter } from "../lib/chapter/check";
import { isError, type Issue } from "../lib/chapter/issues";
import { buildRefs, chapterPath } from "../lib/chapter/refs";
import { PODRECZNIK_SUBJECTS, subjectByFolder } from "../lib/subjects";

type Row = Record<string, unknown>;
const dump = JSON.parse(readFileSync(process.argv[2], "utf8")) as Record<string, unknown[][]>;
const tables: Record<string, Row[]> = {
  topics: dump.topics.map(([id, subject_id]) => ({ id, subject_id })),
  concepts: dump.concepts.map(([id, slug, topic_id, subject_id]) => ({ id, slug, topic_id, subject_id, source: "entry", is_active: true })),
  concept_links: dump.links.map(([from_id, to_id]) => ({ from_id, to_id, relation: "roznicuj", is_active: true })),
  chapter_sections: dump.sections.map(([note_id, anchor]) => ({ note_id, anchor, is_active: true })),
  questions: dump.questions.map(([id, is_active, topic_id]) => ({ id, is_active, topic_id })),
};

function query(rows: Row[]) {
  const q = {
    rows,
    select: () => q,
    eq: (c: string, v: unknown) => query(rows.filter((r) => r[c] === v)),
    in: (c: string, vs: unknown[]) => { const s = new Set(vs); return query(rows.filter((r) => s.has(r[c]))); },
    limit: (n: number) => query(rows.slice(0, n)),
    then: (ok: (v: { data: Row[]; error: null }) => unknown) => Promise.resolve({ data: rows, error: null }).then(ok),
  };
  return q;
}
const admin = { from: (t: string) => query(tables[t] ?? []) } as unknown as SupabaseClient;

const arg = (name: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : undefined; };

async function main(): Promise<void> {
  const folder = arg("subject");
  const subjects = folder ? [subjectByFolder(folder)!] : PODRECZNIK_SUBJECTS;
  const report: { file: string; issues: Issue[] }[] = [];
  for (const subject of subjects) {
    const dir = join("content", subject.folder, "podrecznik");
    let files: string[] = [];
    try { files = readdirSync(dir).filter((f) => f.endsWith(".md")); } catch { continue; }
    for (const f of files) {
      const topicId = f.replace(/\.md$/, "");
      const file = chapterPath(subject.folder, topicId);
      const md = readFileSync(file, "utf8");
      report.push({ file, issues: checkChapter(md, await buildRefs(admin, subject, topicId, md)) });
    }
  }
  if (process.argv.includes("--json")) console.log(JSON.stringify(report));
  else for (const { file, issues } of report) {
    const errors = issues.filter(isError).length;
    console.log(`${file}: ${errors} błędów, ${issues.length - errors} ostrzeżeń`);
    for (const i of issues) console.log(`  ${i.code}${i.line ? ` (l. ${i.line})` : ""}: ${i.message}`);
  }
  if (report.some((r) => r.issues.some(isError))) process.exit(1);
}

main().catch((e: unknown) => { console.error(e instanceof Error ? e.message : e); process.exit(2); });
