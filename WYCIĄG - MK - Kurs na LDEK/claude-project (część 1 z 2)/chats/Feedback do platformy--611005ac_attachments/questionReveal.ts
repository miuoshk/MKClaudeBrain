/**
 * Wyjaśnienie pytania z bazy, zwracane dopiero po odpowiedzi (przed nią klient nie zna klucza).
 * Te same pola co karta pytania w sesji, żeby podręcznik pokazywał identyczne UFO.
 */
export type QuestionReveal = {
  explanation: string;
  explanationBlocks: unknown;
};

type RevealRow = { explanation?: unknown; explanation_blocks?: unknown };

export function toQuestionReveal(row: RevealRow): QuestionReveal {
  return {
    explanation: typeof row.explanation === "string" ? row.explanation : "",
    explanationBlocks: row.explanation_blocks ?? null,
  };
}
