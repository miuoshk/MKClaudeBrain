// Pola haseł wyliczane przez import (README obok): content_hash (planImport), search_text, search_tokens
// i karta (buildEntryIndex) — tymi samymi funkcjami co scripts/hasla, ale z danymi ze zrzutu z connectora.
// Zrzut: {q: [[id, is_active, has_exam]], e: [[slug, subject_id, ...]]}.
// Użycie: npx tsx scripts/podrecznik/latki/hasla-index.ts <zrzut.json>  → JSON [{slug, subject, md, md5, summary, contentHash, searchText, searchTokens, card}]
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { readEntryTree } from "../../hasla/lib/readEntries";
import { planImport } from "../../hasla/lib/entryPayload";
import { buildEntryIndex } from "../../hasla/lib/entryIndex";
import { cardLineSchema } from "../../hasla/lib/entrySchema";
import { ENTRY_SUBJECTS } from "../../hasla/lib/subjects";

const md5 = (s: string) => createHash("md5").update(s).digest("hex");
const dump = JSON.parse(readFileSync(process.argv[2], "utf8")) as { q: [string, boolean, boolean][]; e: [string, string][] };
const questions = dump.q.map(([id, active, hasExam]) => ({ id, active, hasExam }));
const knownEntries = dump.e.map(([slug, subjectId]) => ({ subjectId, slug }));
const out: unknown[] = [];
for (const subject of ENTRY_SUBJECTS) {
  let tree;
  try { tree = readEntryTree(resolve("content", subject.folder, "hasla")); } catch { continue; }
  const cardIds = new Set<string>();
  for (const file of tree.cardFiles) for (const line of file.lines) {
    const parsed = cardLineSchema.safeParse(JSON.parse(line));
    if (parsed.success) cardIds.add(parsed.data.id);
  }
  const plan = planImport({ subjectId: subject.subjectId, entries: tree.entries, withDrafts: false, questions, knownEntries, cardIds });
  const nameBySlug = new Map(plan.entries.map((e) => [e.slug, e.name]));
  const index = new Map(buildEntryIndex(plan.entries, nameBySlug).map((row) => [row.slug, row]));
  for (const e of plan.entries) {
    const row = index.get(e.slug)!;
    out.push({ slug: e.slug, subject: subject.subjectId, md: e.md, md5: md5(e.md), summary: e.summary, contentHash: e.contentHash,
      searchText: row.searchText, searchTokens: row.searchTokens, card: row.card });
  }
}
process.stdout.write(JSON.stringify(out));
