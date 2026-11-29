import type { SupabaseClient } from "@supabase/supabase-js";
import { fetchAll } from "../../farma/lib/db";
import type { PlannedEntry } from "./entryPayload";
import { buildEntryIndex, parseDiffBlocks, type EntryIndexRow } from "./entryIndex";

const CHUNK = 150;
const PARALLEL = 20;

async function fetchIn<T>(admin: SupabaseClient, table: string, columns: string, column: string, values: string[],
  extra: (query: any) => any = (query) => query): Promise<T[]> { // eslint-disable-line @typescript-eslint/no-explicit-any
  const rows: T[] = [];
  for (let i = 0; i < values.length; i += CHUNK) {
    const part = values.slice(i, i + CHUNK);
    rows.push(...await fetchAll<T>(admin, table, columns, (query) => extra(query).in(column, part)));
  }
  return rows;
}

async function inBatches<T>(items: T[], run: (item: T) => Promise<void>): Promise<void> {
  for (let i = 0; i < items.length; i += PARALLEL) await Promise.all(items.slice(i, i + PARALLEL).map(run));
}

function countBy(rows: { concept_id: string }[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const row of rows) counts.set(row.concept_id, (counts.get(row.concept_id) ?? 0) + 1);
  return counts;
}

export type EntryIndexReport = { cards: number; changed: number; withoutCard: string[]; warnings: string[]; diffs: number };

/**
 * Po entries_import_apply: karta odpowiedzi, search_text, search_tokens, liczniki pytań i kart,
 * tabele różnicowania (KONTRAKT §6, §11). dryRun liczy to samo i nic nie zapisuje.
 */
export async function applyEntryIndex(options: {
  admin: SupabaseClient; subjectId: string; entries: PlannedEntry[];
  nameBySlug: ReadonlyMap<string, string>; dryRun: boolean;
}): Promise<EntryIndexReport> {
  const { admin, subjectId, entries } = options;
  const index = buildEntryIndex(entries, options.nameBySlug);
  const concepts = await fetchIn<{ id: string; slug: string }>(admin, "concepts", "id, slug", "slug",
    entries.map((entry) => entry.slug), (query) => query.eq("subject_id", subjectId).eq("source", "entry"));
  const idOf = new Map(concepts.map((row) => [row.slug, row.id]));
  const ids = [...idOf.values()];
  const questions = countBy(await fetchIn<{ concept_id: string }>(admin, "question_concepts", "concept_id", "concept_id", ids,
    (query) => query.eq("is_active", true)));
  const cards = countBy(await fetchIn<{ concept_id: string }>(admin, "concept_cards", "concept_id", "concept_id", ids,
    (query) => query.eq("is_active", true)));
  const previous = new Map((await fetchIn<{ concept_id: string; card: unknown }>(admin, "concept_entries", "concept_id, card",
    "concept_id", ids)).map((row) => [row.concept_id, JSON.stringify(row.card ?? null)]));

  const ready = index.filter((row) => idOf.has(row.slug));
  const changed = ready.filter((row) => previous.get(idOf.get(row.slug)!) !== JSON.stringify(row.card));
  const diffBlocks = entries.flatMap((entry) => parseDiffBlocks(entry.md));

  if (!options.dryRun) {
    await inBatches(ready, async (row: EntryIndexRow) => {
      const id = idOf.get(row.slug)!;
      const entry = await admin.from("concept_entries").update({
        card: row.card, search_text: row.searchText,
        question_count: questions.get(id) ?? 0, card_count: cards.get(id) ?? 0,
      }).eq("concept_id", id);
      if (entry.error) throw new Error(`${row.slug}: ${entry.error.message}`);
      const concept = await admin.from("concepts").update({ search_tokens: row.searchTokens }).eq("id", id);
      if (concept.error) throw new Error(`${row.slug}: ${concept.error.message}`);
    });
    await inBatches(diffBlocks, async (block) => {
      const a = idOf.get(block.a);
      const b = idOf.get(block.b);
      if (!a || !b) throw new Error(`różnicowanie ${block.a}/${block.b}: brak hasła`);
      const swapped = block.rows.map((row) => ({ ...row, a: row.b, b: row.a }));
      for (const [from, to, diff] of [[a, b, block.rows], [b, a, swapped]] as const) {
        const { error } = await admin.from("concept_links").update({ diff })
          .eq("from_id", from).eq("to_id", to).eq("relation", "roznicuj");
        if (error) throw new Error(`różnicowanie ${block.a}/${block.b}: ${error.message}`);
      }
    });
  }

  return {
    cards: ready.filter((row) => row.card).length,
    changed: changed.length,
    withoutCard: index.filter((row) => !row.card).map((row) => `${row.slug}: ${row.errors.join("; ")}`),
    warnings: index.flatMap((row) => row.warnings.map((warning) => `${row.slug}: ${warning}`)),
    diffs: diffBlocks.length,
  };
}
