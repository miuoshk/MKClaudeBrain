/**
 * Synchronizacja powiązań pytanie → pojęcie w edytorze pytań.
 *
 * Hasła (`concepts.source = 'entry'`) mają własny proces importu (scripts/hasla) i edytor pytań
 * nigdy ich nie usuwa ani nie wstawia. Zmienia wyłącznie pojęcia tematów i ręczne
 * (`topic-bootstrap`, `subtheme-bootstrap`, `manual`). Wagi 1/n liczymy tylko z tych pojęć.
 */
export type ExistingQuestionConcept = { conceptId: string; conceptSource: string | null };

export type QuestionConceptSyncPlan = {
  toDelete: string[];
  toInsert: { conceptId: string; weight: number }[];
};

export const ENTRY_CONCEPT_SOURCE = "entry";
export const EDITABLE_CONCEPT_SOURCES = ["topic-bootstrap", "subtheme-bootstrap", "manual"] as const;

export function isEntryConcept(source: string | null | undefined): boolean {
  return source === ENTRY_CONCEPT_SOURCE;
}

export function planQuestionConceptSync(
  existing: ExistingQuestionConcept[],
  selected: string[],
): QuestionConceptSyncPlan {
  const entryIds = new Set(
    existing.filter((row) => isEntryConcept(row.conceptSource)).map((row) => row.conceptId),
  );
  const toDelete = [
    ...new Set(
      existing.filter((row) => !isEntryConcept(row.conceptSource)).map((row) => row.conceptId),
    ),
  ];
  const kept = [...new Set(selected)].filter((id) => !entryIds.has(id));
  const weight = kept.length > 0 ? 1 / kept.length : 0;
  return { toDelete, toInsert: kept.map((conceptId) => ({ conceptId, weight })) };
}
