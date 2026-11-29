import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { listChapters } from "@/features/podrecznik/server/loadChapter";
import {
  chapterNumber,
  chapterStatus,
  pickContinue,
  type ContinueReading,
  type LandingChapter,
} from "@/features/podrecznik/lib/landing";

export type PodrecznikLanding = {
  chapters: LandingChapter[];
  continueReading: ContinueReading | null;
  /** opublikowane ryciny przedmiotu */
  figures: number;
  /** suma czasów czytania rozdziałów, w minutach */
  readingMinutes: number;
};

/**
 * Dane landingu Podręcznika (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K2). Wołać po bramce dostępu:
 * klient service role, a postęp filtrowany po userId.
 */
export async function loadPodrecznikLanding(contentSubjectId: string, userId: string): Promise<PodrecznikLanding> {
  const admin = createAdminClient();
  const list = await listChapters(contentSubjectId, userId);
  const ids = list.map((c) => c.id);
  const [sectionsRes, progressRes, figuresRes] = await Promise.all([
    ids.length
      ? admin.from("chapter_sections").select("note_id, anchor, ord, title").in("note_id", ids).eq("is_active", true).order("ord")
      : Promise.resolve({ data: [], error: null }),
    ids.length
      ? admin.from("note_progress").select("note_id, last_section, read_sections, updated_at").eq("user_id", userId).in("note_id", ids)
      : Promise.resolve({ data: [], error: null }),
    admin.from("figures").select("id", { count: "exact", head: true }).eq("subject_id", contentSubjectId).eq("status", "published"),
  ]);
  if (sectionsRes.error) console.error("[loadPodrecznikLanding] sections", sectionsRes.error.message);
  if (progressRes.error) console.error("[loadPodrecznikLanding] progress", progressRes.error.message);

  const sections = (sectionsRes.data ?? []).map((s) => ({ noteId: s.note_id as string, anchor: s.anchor as string, title: s.title as string }));
  const progress = (progressRes.data ?? []).map((p) => ({
    noteId: p.note_id as string,
    lastSection: (p.last_section as string | null) ?? null,
    readSections: (p.read_sections as string[] | null) ?? [],
    updatedAt: p.updated_at as string,
  }));
  const readByNote = new Map(progress.map((p) => [p.noteId, new Set(p.readSections)]));

  const chapters: LandingChapter[] = list.map((c, index) => {
    const own = sections.filter((s) => s.noteId === c.id);
    const read = readByNote.get(c.id);
    const readSections = read ? own.filter((s) => read.has(s.anchor)).length : 0;
    return {
      id: c.id,
      topicId: c.topicId,
      num: chapterNumber(index),
      title: c.title,
      readingMinutes: c.readingMinutes,
      weight: c.weight,
      mastery: c.mastery,
      readSections,
      status: chapterStatus(readSections, own.length || c.mastery.length),
    };
  });

  return {
    chapters,
    continueReading: pickContinue(chapters, progress, sections),
    figures: figuresRes.count ?? 0,
    readingMinutes: chapters.reduce((sum, c) => sum + (c.readingMinutes ?? 0), 0),
  };
}
