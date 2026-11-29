// Import haseł/kart offline: odczyty z migawki bazy (db.json), zapisy nagrywane do ops.json.
// node --import tsx offline-import.ts <db.json> <ops.json> <folder> [topic,topic]
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

type Row = Record<string, unknown>;
const [dbPath, opsPath, folder, topicsArg] = process.argv.slice(2);
const db = JSON.parse(readFileSync(dbPath!, "utf8")) as Record<string, Row[]>;
const tables: Record<string, Row[]> = {
  topics: db.topics!,
  concepts: [...db.concepts!, ...db.all_entries!.filter((r) => r.subject_id !== "biochemia")],
  concept_entries: db.concept_entries!,
  flashcards: db.flashcards!,
  questions: db.questions!,
  question_concepts: db.question_concepts!,
  concept_cards: db.concept_cards!,
};
const ops: Row[] = [];

class Query implements PromiseLike<{ data: Row[] | null; error: null }> {
  private filters: ((r: Row) => boolean)[] = [];
  private lo = 0; private hi = Infinity;
  constructor(private table: string, private mode: "select" | "update", private patch?: Row) {}
  select() { return this; }
  eq(col: string, val: unknown) { this.filters.push((r) => r[col] === val); return this; }
  in(col: string, vals: unknown[]) { const s = new Set(vals); this.filters.push((r) => s.has(r[col])); return this; }
  range(a: number, b: number) { this.lo = a; this.hi = b; return this; }
  private run(): { data: Row[] | null; error: null } {
    if (this.mode === "update") {
      const where: Row = {};
      // nagrywamy tylko warunki eq (to jedyne, czego używają importery przy update)
      ops.push({ op: "update", table: this.table, patch: this.patch, where: this.eqs });
      for (const r of tables[this.table] ?? []) if (this.filters.every((f) => f(r))) Object.assign(r, this.patch);
      void where;
      return { data: null, error: null };
    }
    const rows = (tables[this.table] ?? []).filter((r) => this.filters.every((f) => f(r)));
    return { data: rows.slice(this.lo, this.hi + 1), error: null };
  }
  eqs: Row = {};
  then<A, B>(ok?: ((v: { data: Row[] | null; error: null }) => A | PromiseLike<A>) | null, bad?: ((e: unknown) => B | PromiseLike<B>) | null) {
    return Promise.resolve(this.run()).then(ok, bad);
  }
}

function from(table: string) {
  return {
    select: (_cols?: string) => new Query(table, "select"),
    update: (patch: Row) => {
      const q = new Query(table, "update", patch);
      const origEq = q.eq.bind(q);
      q.eq = (col: string, val: unknown) => { q.eqs[col] = val; return origEq(col, val); };
      return q;
    },
    upsert: async (rows: Row[], opts: Row) => {
      ops.push({ op: "upsert", table, rows, opts });
      for (const r of rows) tables[table]!.push({ id: `@${r.slug}`, ...r });
      return { error: null };
    },
  };
}

async function rpc(name: string, args: { payload: Row }) {
  ops.push({ op: "rpc", name, payload: args.payload });
  const p = args.payload as Record<string, Row[]>;
  if (name === "entries_import_apply") {
    for (const c of p.concepts ?? []) {
      const ex = tables.concepts!.find((r) => r.subject_id === c.subject_id && r.slug === c.slug);
      if (ex) Object.assign(ex, c); else tables.concepts!.push({ id: `@${c.slug}`, source: "entry", ...c });
    }
    const idOf = (slug: unknown) => tables.concepts!.find((r) => r.subject_id === "biochemia" && r.slug === slug)?.id;
    const slugsQ = new Set((p.question_links ?? []).map((r) => r.slug));
    const slugsC = new Set((p.cards ?? []).map((r) => r.slug));
    for (const e of p.entries ?? []) {
      const id = idOf(e.slug);
      if (!tables.concept_entries!.some((r) => r.concept_id === id)) tables.concept_entries!.push({ concept_id: id, content_hash: e.content_hash, card: null });
    }
    if (slugsQ.size) {
      const ids = new Set([...slugsQ].map(idOf));
      tables.question_concepts = tables.question_concepts!.filter((r) => !ids.has(r.concept_id));
      for (const r of p.question_links ?? []) tables.question_concepts!.push({ concept_id: idOf(r.slug), question_id: r.question_id, is_active: true });
    }
    if (slugsC.size) {
      const ids = new Set([...slugsC].map(idOf));
      tables.concept_cards = tables.concept_cards!.filter((r) => !ids.has(r.concept_id));
      for (const r of p.cards ?? []) tables.concept_cards!.push({ concept_id: idOf(r.slug), is_active: true });
    }
  }
  return { error: null };
}

const fake = { from, rpc } as unknown;

async function main(): Promise<void> {
  const staging = await import(resolve("scripts/hasla/lib/stagingClient.ts"));
  // podmieniamy klienta produkcji na atrapę (moduły ESM: nadpisanie eksportu przez mutację obiektu modułu jest niemożliwe,
  // więc wołamy funkcje importu z jawnym klientem)
  void staging;
  const { importSubjectCards } = await import(resolve("scripts/farma/lib/subjectCards.ts"));
  const { readEntryTree } = await import(resolve("scripts/hasla/lib/readEntries.ts"));
  const { subjectByFolder } = await import(resolve("scripts/hasla/lib/subjects.ts"));
  const subject = subjectByFolder(folder);
  const directory = resolve("content", folder!, "hasla");
  const tree = readEntryTree(directory);
  const topics = new Set((topicsArg ?? "").split(",").filter(Boolean));
  const only = new Set<string>();
  for (const entry of tree.entries) {
    const front = entry.frontmatter;
    if (!front || front.status !== "zatwierdzone") continue;
    if (topics.size && !topics.has(front.temat)) continue;
    for (const id of front.karty ?? []) only.add(id);
  }
  const cardReport = await importSubjectCards(false, subject.subjectId, directory, { only, admin: fake });
  console.log("karty:", JSON.stringify({ ...cardReport, warnings: cardReport.warnings?.length }));
  const { applyEntries } = await import(resolve("scripts/hasla/lib/applyEntriesOffline.ts"));
  for (const topic of topics) {
    const report = await applyEntries({ folder, topic, dryRun: false, withDrafts: false, admin: fake });
    console.log(topic, JSON.stringify({ ...report, warnings: report.warnings.slice(-3) }));
  }
  writeFileSync(opsPath!, JSON.stringify(ops));
}

main().catch((e) => { console.error(e); process.exit(1); });
