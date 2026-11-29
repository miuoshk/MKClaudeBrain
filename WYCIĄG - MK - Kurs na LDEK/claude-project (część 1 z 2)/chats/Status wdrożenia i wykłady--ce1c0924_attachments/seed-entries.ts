// Seed haseł na staging bez klucza service role: buduje payload entries_import_apply z plików
// content/<folder>/hasla (ten sam planImport co importer) i wypisuje jedno zapytanie SQL.
// Użycie: node --import tsx scripts/staging/seed-entries.ts periodontologia 30 [--full] > /tmp/seed.sql
// Bez --full treść hasła (md) jest zastępowana streszczeniem, żeby zapytanie było małe;
// wersja dostaje sufiks "-staging", więc późniejszy prawdziwy import ją nadpisze.
import { resolve } from "node:path";
import { planImport } from "../hasla/lib/entryPayload";
import { readEntryTree } from "../hasla/lib/readEntries";
import { subjectByFolder } from "../hasla/lib/subjects";

const [folder = "periodontologia", limitRaw = "30"] = process.argv.slice(2);
const full = process.argv.includes("--full");
const subject = subjectByFolder(folder);
if (!subject) throw new Error(`Nieznany folder ${folder}`);

const tree = readEntryTree(resolve("content", folder, "hasla"));
const plan = planImport({
  subjectId: subject.subjectId, entries: tree.entries, withDrafts: false,
  questions: [], knownEntries: [], cardIds: new Set<string>(),
});
const picked = [...plan.entries].sort((a, b) => a.slug.localeCompare(b.slug)).slice(0, Number(limitRaw));
const slugs = new Set(picked.map((entry) => entry.slug));
const topics = [...new Set(picked.map((entry) => entry.temat))];

const payload = {
  concepts: picked.map((entry) => ({
    subject_id: subject.subjectId, topic_id: entry.temat, parent_slug: `topic:${entry.temat}`, slug: entry.slug,
    name: entry.name, kind: entry.kind, aliases: entry.aliases, name_norm: entry.nameNorm,
    is_frequent: entry.isFrequent, cem_hits: entry.cemHits, is_active: true,
  })),
  entries: picked.map((entry) => ({
    subject_id: subject.subjectId, slug: entry.slug, summary: entry.summary,
    md: full ? entry.md : `# ${entry.name}\n\n${entry.summary}`, pages: entry.pages, source_ref: entry.sourceRef,
    outside_textbook: entry.outside, status: "published", reviewed_by_label: entry.reviewedBy,
    reviewed_at: entry.reviewedAt, version: full ? entry.version : `${entry.version}-staging`,
    content_hash: full ? entry.contentHash : `${entry.contentHash}-staging`,
  })),
  links: picked.flatMap((entry) => entry.links
    .filter((link) => slugs.has(link.toSlug))
    .map((link) => ({
      from_subject_id: subject.subjectId, from_slug: entry.slug, to_subject_id: link.toSubjectId,
      to_slug: link.toSlug, relation: link.relation, note: link.note,
    }))),
  cards: [], question_links: [],
};

const quote = (text: string) => `'${text.replaceAll("'", "''")}'`;
const parents = topics.map((topic) =>
  `insert into public.concepts (subject_id, topic_id, slug, name, source) select subject_id, id, 'topic:' || id, name, 'topic-bootstrap' from public.topics where id = ${quote(topic)} on conflict (subject_id, slug) do nothing;`);
console.log([...parents, `select public.entries_import_apply(${quote(JSON.stringify(payload))}::jsonb);`].join("\n"));
