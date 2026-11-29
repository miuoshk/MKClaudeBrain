// Walidator rozdziałów bez bazy: migawka (topics, questions, concepts) + hasła z plików przedmiotu.
// cp /home/claude/audit/farma/tools/check-offline.ts scripts/podrecznik/.check-offline.ts
// node --import tsx --import ./scripts/test-setup.mjs scripts/podrecznik/.check-offline.ts farmakologia [FARM-03 ...]
// (plik .check-offline.ts NIE do commita; usuń po użyciu)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { checkChapter } from "./lib/chapter/check";
import { isError } from "./lib/chapter/issues";
import { buildRefs, chapterPath } from "./lib/chapter/refs";
import { subjectByFolder } from "./lib/subjects";

type Row = Record<string, unknown>;
const SNAP = "/home/claude/audit/farma/snapshot.json";
const [folder, ...topicArgs] = process.argv.slice(2);
const subject = subjectByFolder(folder!);
if (!subject) throw new Error(`nieznany przedmiot ${folder}`);
const snap = JSON.parse(readFileSync(SNAP, "utf8")) as Record<string, Row[]>;

// hasła przedmiotu z plików (nadpisują migawkę dla tego przedmiotu)
const local: Row[] = [];
const links: Row[] = [];
const hdir = join("content", folder!, "hasla");
const walk = (d: string): string[] => existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith(".md") && !e.name.startsWith("_") ? [join(d, e.name)] : []) : [];
for (const f of walk(hdir)) {
  const head = readFileSync(f, "utf8").split("\n---")[0] ?? "";
  const id = /^id: (\S+)/m.exec(head)?.[1];
  const topic = /^temat: (\S+)/m.exec(head)?.[1];
  if (!id) continue;
  local.push({ id: `@${id}`, slug: id, subject_id: subject.subjectId, topic_id: topic ?? null, source: "entry", is_active: true });
  for (const m of head.matchAll(/\{\s*id:\s*([a-z0-9-]+),\s*relacja:\s*roznicuj/g)) {
    links.push({ from_id: `@${id}`, to_id: `@${m[1]}`, relation: "roznicuj", is_active: true });
    links.push({ from_id: `@${m[1]}`, to_id: `@${id}`, relation: "roznicuj", is_active: true });
  }
}
const tables: Record<string, Row[]> = {
  topics: snap.topics!,
  questions: snap.questions!,
  concepts: [...snap.concepts!.filter((c) => c.subject_id !== subject.subjectId).map((c) => ({ ...c, source: "entry", is_active: true })), ...local],
  concept_links: links,
  chapter_sections: [],
};

class Query implements PromiseLike<{ data: Row[]; error: null }> {
  private filters: ((r: Row) => boolean)[] = [];
  constructor(private table: string) {}
  select() { return this; }
  eq(col: string, val: unknown) { this.filters.push((r) => r[col] === val); return this; }
  in(col: string, vals: unknown[]) { const s = new Set(vals); this.filters.push((r) => s.has(r[col])); return this; }
  limit() { return this; }
  then<A, B>(ok?: ((v: { data: Row[]; error: null }) => A | PromiseLike<A>) | null, bad?: ((e: unknown) => B | PromiseLike<B>) | null) {
    const data = (tables[this.table] ?? []).filter((r) => this.filters.every((f) => f(r)));
    return Promise.resolve({ data, error: null as null }).then(ok, bad);
  }
}
const admin = { from: (t: string) => new Query(t) } as never;

async function main(): Promise<void> {
  const dir = join("content", folder!, "podrecznik");
  const topics = topicArgs.length ? topicArgs : readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
  let bad = false;
  for (const topicId of topics) {
    const file = chapterPath(folder!, topicId);
    const md = readFileSync(file, "utf8");
    const issues = checkChapter(md, await buildRefs(admin, subject!, topicId, md));
    const errors = issues.filter(isError).length;
    if (errors) bad = true;
    console.log(`${file}: ${errors} błędów, ${issues.length - errors} ostrzeżeń`);
    for (const i of issues) console.log(`  ${i.code}${i.line ? ` (l. ${i.line})` : ""}: ${i.message}`);
  }
  if (bad) process.exit(1);
}
main().catch((e: unknown) => { console.error(e instanceof Error ? e.message : e); process.exit(2); });
