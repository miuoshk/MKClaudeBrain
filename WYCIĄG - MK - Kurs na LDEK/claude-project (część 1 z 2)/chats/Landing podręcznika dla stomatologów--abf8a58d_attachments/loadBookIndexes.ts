import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { chapterNumber } from "@/features/podrecznik/lib/landing";
import { directiveRefs } from "@/features/podrecznik/lib/chapterRefs";

export type IndexPlace = { topicId: string; anchor: string | null; num: string; chapterTitle: string; sectionTitle: string | null };
export type FigureIndexItem = IndexPlace & { id: string; alt: string; caption: string; category: string; width: number | null; height: number | null; version: string };
export type AlgorithmIndexItem = IndexPlace & { id: string };

export type BookIndexes = { figures: FigureIndexItem[]; algorithms: AlgorithmIndexItem[] };

async function build(contentSubjectId: string): Promise<BookIndexes> {
  const admin = createAdminClient();
  const { data: notes, error } = await admin.from("notes").select("id, topic_id, title, md, display_order")
    .eq("subject_id", contentSubjectId).eq("kind", "chapter").eq("status", "published").order("display_order");
  if (error) throw new Error(`loadBookIndexes: ${error.message}`);
  const chapters = (notes ?? []).map((n, i) => ({ id: n.id as string, topicId: (n.topic_id as string | null) ?? "", title: n.title as string, md: (n.md as string | null) ?? "", num: chapterNumber(i) }));
  const ids = chapters.map((c) => c.id);
  const [{ data: sections }, { data: figs }] = await Promise.all([
    ids.length ? admin.from("chapter_sections").select("note_id, anchor, title").in("note_id", ids).eq("is_active", true) : Promise.resolve({ data: [] }),
    admin.from("figures").select("id, alt, caption, category, width, height, content_hash").eq("subject_id", contentSubjectId).eq("status", "published"),
  ]);
  const sectionTitle = new Map((sections ?? []).map((s) => [`${s.note_id}#${s.anchor}`, s.title as string]));
  const byNote = new Map(chapters.map((c) => [c.id, c]));
  const place = (noteId: string, anchor: string | null): IndexPlace => {
    const c = byNote.get(noteId)!;
    return { topicId: c.topicId, anchor, num: c.num, chapterTitle: c.title, sectionTitle: anchor ? (sectionTitle.get(`${noteId}#${anchor}`) ?? null) : null };
  };

  const figureRefs = chapters.flatMap((c) => directiveRefs(c.md, c.id, "rycina"));
  const figMeta = new Map((figs ?? []).map((f) => [f.id as string, f]));
  const seen = new Set<string>();
  const figures: FigureIndexItem[] = [];
  for (const ref of figureRefs) {
    const f = figMeta.get(ref.id);
    if (!f || seen.has(ref.id)) continue;
    seen.add(ref.id);
    figures.push({
      ...place(ref.noteId, ref.anchor), id: ref.id, alt: f.alt as string, caption: f.caption as string, category: f.category as string,
      width: f.width as number | null, height: f.height as number | null, version: ((f.content_hash as string | null) ?? "").slice(0, 12),
    });
  }
  const algorithms = chapters.flatMap((c) => directiveRefs(c.md, c.id, "algorytm").map((ref) => ({ ...place(ref.noteId, ref.anchor), id: ref.id })));
  return { figures, algorithms };
}

/**
 * Ryciny i algorytmy przedmiotu w kolejności rozdziałów. Cache bez cookies (wołać po bramce dostępu),
 * tag `book-indexes:<przedmiot>`, odświeżenie co godzinę (publikacja rozdziałów i rycin).
 */
export function loadBookIndexes(contentSubjectId: string): Promise<BookIndexes> {
  return unstable_cache(() => build(contentSubjectId), ["book-indexes-v1", contentSubjectId], {
    tags: [`book-indexes:${contentSubjectId}`],
    revalidate: 3600,
  })();
}
