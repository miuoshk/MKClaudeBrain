// Kontrola migracji 2026-11-17-podrecznik.sql na stagingu (ręcznie, nie w npm test):
//   node --import tsx scripts/podrecznik/migrations.check.ts
// Wymaga .env.staging z kluczem service role stagingu. Na produkcji odmawia (stagingClient).
import assert from "node:assert/strict";
import { entriesAdmin } from "../hasla/lib/stagingClient";

const SUBJECT = "ldew-chirurgia-stomatologiczna";
const NOTE_ID = "chir-chs-03";

const fixture = {
  chapters: [{
    id: NOTE_ID, subject_id: SUBJECT, topic_id: "CHS-03", slug: "znieczulenie-miejscowe",
    title: "Znieczulenie miejscowe w chirurgii stomatologicznej", subtitle: null,
    source_ref: "Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, t. 1", pages: "98–131",
    version: "1.0.0", md: "# Znieczulenie miejscowe w chirurgii stomatologicznej\n\n(kontrola migracji)",
    toc: [{ slug: "ianb", title: "Blokada nerwu zębodołowego dolnego", depth: 2 }],
    word_count: 6, content_hash: "check-1", source_hash: "0000", essence_md: "- kontrola",
    status: "draft", review_level: "auto", reading_minutes: 1, solver_score: null, display_order: 3,
    tags: ["kontrola"], reviewed_at: null, reviewed_by_label: null,
    sections: [
      { anchor: "ianb", ord: 1, title: "Blokada nerwu zębodołowego dolnego", depth: 2, parent_anchor: null,
        page_from: 112, page_to: 118, reading_seconds: 60, weight: 3, concept_slugs: [], question_ids: [],
        content_hash: "s1" },
      { anchor: "dawki", ord: 2, title: "Dawki maksymalne", depth: 2, parent_anchor: null,
        page_from: 102, page_to: 104, reading_seconds: 60, weight: 3, concept_slugs: [], question_ids: [],
        content_hash: "s2" },
    ],
    entry_homes: [], anchor_redirects: [],
  }],
};

async function main(): Promise<void> {
  const admin = entriesAdmin(false);

  const search = await admin.rpc("podrecznik_search", {
    q: "api", terms: ["api"], subject_ids: ["ldew-periodontologia"], p_user: null as unknown as string, lim: 5,
  });
  assert.equal(search.error, null, search.error?.message);
  console.log(`podrecznik_search('api'): ${search.data?.length ?? 0} wyników, top ${search.data?.[0]?.slug ?? "—"}`);

  const first = await admin.rpc("chapters_import_apply", { payload: fixture });
  assert.equal(first.error, null, first.error?.message);
  assert.equal((first.data as { chapters: number }).chapters, 1);
  console.log("chapters_import_apply (2 sekcje):", JSON.stringify(first.data));

  const second = structuredClone(fixture);
  second.chapters[0]!.content_hash = "check-2";
  second.chapters[0]!.sections = second.chapters[0]!.sections.slice(0, 1);
  const again = await admin.rpc("chapters_import_apply", { payload: second });
  assert.equal(again.error, null, again.error?.message);
  const deactivated = (again.data as { sections_deactivated: number }).sections_deactivated;
  console.log("ponowny import bez sekcji „dawki”:", JSON.stringify(again.data));

  const bySection = await admin.rpc("chapter_sections_for_questions", { question_ids: ["stg-e03-q1"] });
  assert.equal(bySection.error, null, bySection.error?.message);
  const mastery = await admin.rpc("user_section_mastery", {
    p_user: "00000000-0000-0000-0000-000000000000", p_note_ids: [NOTE_ID],
  });
  assert.equal(mastery.error, null, mastery.error?.message);
  console.log(`chapter_sections_for_questions: ${bySection.data?.length ?? 0}, user_section_mastery: ${mastery.data?.length ?? 0} sekcji`);

  const note = await admin.from("notes").select("status, is_published, kind").eq("id", NOTE_ID).single();
  assert.equal(note.data?.status, "draft");
  assert.equal(note.data?.is_published, false);
  assert.ok(deactivated <= 1);
  console.log("sprzątanie: rozdział kontrolny zostaje jako draft (nie publikujemy)");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
