import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { LDEK_PARTS, recommendPart, type PartStats } from "@/features/podrecznik/lib/ldekWeights";
import type { PartSubject } from "@/features/podrecznik/lib/partLinks";

export type PartsOverview = {
  stats: Record<string, PartStats>;
  recommended: string | null;
  /** Rozdziały i nazwa każdego przedmiotu treści; część może mieć dwa przedmioty (zachowawcza + endodoncja). */
  subjects: Record<string, PartSubject>;
};

/** Mapa części: liczba opublikowanych rozdziałów i średnie opanowanie haseł (3 zapytania równolegle). */
export async function loadPartsOverview(userId: string): Promise<PartsOverview> {
  const admin = createAdminClient();
  const subjectIds = LDEK_PARTS.flatMap((p) => p.subjectIds);
  const [{ data: chapters }, { data: states }, { data: names }] = await Promise.all([
    admin.from("notes").select("subject_id").eq("kind", "chapter").eq("status", "published").in("subject_id", subjectIds),
    admin.from("user_concept_state").select("mastery_score, concepts!inner(subject_id, source)")
      .eq("user_id", userId).gte("exposures", 1).eq("concepts.source", "entry").limit(5000),
    admin.from("subjects").select("id, name").in("id", subjectIds),
  ]);
  const subjects: Record<string, PartSubject> = {};
  for (const id of subjectIds) {
    subjects[id] = {
      id,
      name: (names ?? []).find((s) => s.id === id)?.name ?? id,
      chapters: (chapters ?? []).filter((c) => c.subject_id === id).length,
    };
  }
  const stats: Record<string, PartStats> = {};
  for (const part of LDEK_PARTS) {
    const count = part.subjectIds.reduce((sum, id) => sum + (subjects[id]?.chapters ?? 0), 0);
    const scores = ((states ?? []) as unknown as { mastery_score: number | null; concepts: { subject_id: string } }[])
      .filter((s) => part.subjectIds.includes(s.concepts.subject_id) && typeof s.mastery_score === "number")
      .map((s) => s.mastery_score as number);
    stats[part.id] = { chapters: count, mastery: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null };
  }
  return { stats, recommended: recommendPart(stats), subjects };
}
