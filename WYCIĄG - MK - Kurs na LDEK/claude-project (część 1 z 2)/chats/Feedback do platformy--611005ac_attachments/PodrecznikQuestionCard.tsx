"use client";

import { useMemo, type ComponentProps } from "react";
import { useTranslations } from "next-intl";
import { CircleCheck, CircleX, LoaderCircle } from "lucide-react";
import { QuestionCard } from "@/features/shared/components/question/QuestionCard";
import { SessionQuestionOptions } from "@/features/shared/components/question/SessionQuestionOptions";
import { ExplanationView } from "@/features/shared/components/ufo/ExplanationView";
import { inspectExplanationBlocks } from "@/features/shared/lib/explanationBlocks";
import type { QuestionReveal } from "@/features/podrecznik/lib/questionReveal";
import type { CheckQuestion } from "@/features/podrecznik/server/loadCheckQuestion";
import { cn } from "@/lib/utils";

type CardQuestion = ComponentProps<typeof QuestionCard>["question"];

/** Stan po odpowiedzi. reveal=null: wynik bez wyjaśnienia (np. odpowiedź zsynchronizowana z kolejki offline). */
export type PodrecznikAnswerState = {
  correct: boolean;
  correctOptionId: string;
  reveal: QuestionReveal | null;
};

type Props = {
  question: CheckQuestion;
  eyebrow: string;
  picked: string | null;
  answer: PodrecznikAnswerState | null;
  pending: boolean;
  locked: boolean;
  /** Komunikat zamiast werdyktu (błąd sprawdzania, odpowiedź w kolejce offline). */
  notice?: string | null;
  onSelect: (optionId: string) => void;
};

function letterOf(question: CardQuestion, optionId: string): string {
  const index = question.options.findIndex((option) => option.id === optionId);
  return index < 0 ? optionId.toUpperCase() : String.fromCharCode(65 + index);
}

/**
 * Pytanie w podręczniku na tej samej karcie co w sesji: treść z podziałem na linie i listą stwierdzeń,
 * odpowiedzi z kolorami sesji, werdykt i pełne wyjaśnienie UFO po odpowiedzi.
 */
export function PodrecznikQuestionCard({ question, eyebrow, picked, answer, pending, locked, notice, onSelect }: Props) {
  const t = useTranslations("cemExams");
  const card = useMemo<CardQuestion>(() => {
    const correctOptionId = answer?.correctOptionId ?? "";
    const inspected = answer?.reveal && correctOptionId
      ? inspectExplanationBlocks(answer.reveal.explanationBlocks, {
          questionId: question.id,
          optionIds: question.options.map((option) => option.id),
          options: question.options,
          correctOptionId,
        })
      : null;
    return {
      id: question.id,
      text: question.text,
      options: question.options,
      correctOptionId,
      explanation: answer?.reveal?.explanation ?? "",
      explanationBlocks: inspected?.blocks ?? null,
      explanationBlocksStatus: inspected?.status,
      imageUrl: question.imageUrl,
      topicName: "",
      disableOptionShuffle: true,
    };
  }, [question, answer]);

  const showFeedback = Boolean(answer);

  return (
    <div className="not-prose">
      <p className="font-body text-label text-secondary">{eyebrow}</p>
      <QuestionCard question={card} showTopicName={false}>
        <SessionQuestionOptions
          sessionId={`podrecznik-${question.id}`}
          q={card}
          selectedOptionId={picked}
          isShowingFeedback={showFeedback}
          optionsLocked={locked || pending || showFeedback}
          onSelectOption={onSelect}
        />
      </QuestionCard>
      {pending ? (
        <p role="status" className="mt-4 inline-flex items-center gap-2 font-body text-body-md text-secondary">
          <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" strokeWidth={1.5} aria-hidden />
          {t("question.checking")}
        </p>
      ) : null}
      {!pending && notice ? (
        <p role="status" className="mt-4 font-body text-body-md text-secondary">{notice}</p>
      ) : null}
      {answer ? (
        <section aria-label={t("question.explanation")} className="mt-5 space-y-4">
          <p
            role="status"
            className={cn(
              "inline-flex items-center gap-2 font-body text-body-lg font-semibold",
              answer.correct ? "text-status-ok" : "text-status-error",
            )}
          >
            {answer.correct ? (
              <CircleCheck className="size-5" strokeWidth={1.5} aria-hidden />
            ) : (
              <CircleX className="size-5" strokeWidth={1.5} aria-hidden />
            )}
            {answer.correct ? t("question.correct") : t("question.wrong", { letter: letterOf(card, card.correctOptionId) })}
          </p>
          {answer.reveal && card.explanationBlocksStatus !== "invalid" ? (
            <ExplanationView
              mode="summary"
              blocks={card.explanationBlocks ?? null}
              options={card.options}
              correctOptionId={card.correctOptionId}
              selectedOptionId={picked}
              isCorrect={answer.correct}
              questionText={card.text}
              legacyExplanation={card.explanation}
              questionId={question.id}
            />
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
