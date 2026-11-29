import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { planQuestionConceptSync } from "@/features/admin/lib/questionConceptSync";

type Ctx = { supabase: SupabaseClient; userId: string };

/**
 * Zapisuje pojęcia pytania z edytora. Powiązania z hasłami (`concepts.source = 'entry'`) zostają
 * nietknięte: istniejące wiersze czytamy service role (RLS ukrywa nieaktywne pojęcia, a takie
 * hasło wyglądałoby jak zwykłe pojęcie i zostałoby skasowane).
 * Zwraca komunikat błędu albo null.
 */
export async function syncQuestionConcepts(
  ctx: Ctx,
  admin: SupabaseClient,
  questionId: string,
  selected: string[],
): Promise<string | null> {
  const { data: rows, error: readError } = await admin
    .from("question_concepts")
    .select("concept_id, concepts(source)")
    .eq("question_id", questionId);
  if (readError) {
    console.error("[updateQuestionFull] read concepts", readError.message);
    return "Pytanie zapisano, ale nie udało się odczytać pojęć.";
  }

  const existing = (rows ?? []).map((row) => {
    const node = row.concepts as { source: string | null } | { source: string | null }[] | null;
    const concept = Array.isArray(node) ? node[0] : node;
    // brak wiersza pojęcia = nie wiemy, czy to hasło; traktujemy jak hasło (nie kasujemy)
    return { conceptId: row.concept_id as string, conceptSource: concept ? concept.source : "entry" };
  });
  const plan = planQuestionConceptSync(existing, selected);

  if (plan.toDelete.length > 0) {
    const { error } = await ctx.supabase
      .from("question_concepts")
      .delete()
      .eq("question_id", questionId)
      .in("concept_id", plan.toDelete);
    if (error) {
      console.error("[updateQuestionFull] delete concepts", error.message);
      return "Pytanie zapisano, ale nie udało się zaktualizować pojęć.";
    }
  }

  if (plan.toInsert.length > 0) {
    const reviewedAt = new Date().toISOString();
    const { error } = await ctx.supabase.from("question_concepts").insert(
      plan.toInsert.map((row) => ({
        question_id: questionId,
        concept_id: row.conceptId,
        relation: "primary",
        weight: row.weight,
        source: "manual",
        reviewed_by: ctx.userId,
        reviewed_at: reviewedAt,
      })),
    );
    if (error) {
      console.error("[updateQuestionFull] insert concepts", error.message);
      return "Pytanie zapisano, ale nie udało się przypisać pojęć.";
    }
  }
  return null;
}
