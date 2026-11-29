"use client";

import { ArrowRight, ChevronDown, ChevronLeft, Play, RotateCcw, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useTranslations } from "next-intl";
import {
  buildSessionStartHref,
  resolveSessionPickerCount,
  sessionCountToPickerState,
} from "@/features/session/lib/sessionCount";
import { persistRetryWrongIds } from "@/features/session/lib/retryWrongStorage";
import { countForSource } from "@/features/session/lib/sourceFilter";
import { sessionModeLabel } from "@/features/session/lib/sessionModeLabel";
import {
  loadSummaryTestOptions,
  type SummaryTestOptions,
} from "@/features/session/api/loadSummaryTestOptions";
import type { SessionSummaryData } from "@/features/session/summaryTypes";
import type { SourceFilter } from "@/features/session/types";
import { subjectTestsPath } from "@/features/shared/lib/subjectPaths";
import { buttonClass } from "@/features/shared/components/ui/Button";
import { SourceFilterBar } from "@/features/shared/components/SourceFilter";
import { CountPicker } from "@/features/subjects/components/session/CountPicker";
import type { PresetValue } from "@/features/subjects/hooks/useSessionLinks";
import { REFERENCE_LABEL } from "@/lib/products";
import { cn } from "@/lib/utils";

function startIdsSession(
  questionIds: string[],
  summary: SessionSummaryData,
  router: ReturnType<typeof useRouter>,
) {
  const key = persistRetryWrongIds(questionIds);
  const q = new URLSearchParams({
    subject: summary.subjectId,
    mode: summary.mode,
    count: String(questionIds.length),
    retry: key,
  });
  if (summary.topicId) q.set("topic", summary.topicId);
  if (summary.sourceFilter && summary.sourceFilter !== "all") {
    q.set("src", summary.sourceFilter);
  }
  router.push(`/sesja/new?${q.toString()}`);
}

export function startConceptReviewSession(
  questionIds: string[],
  summary: SessionSummaryData,
  router: ReturnType<typeof useRouter>,
) {
  startIdsSession(questionIds, summary, router);
}

type TestMode = "inteligentna" | "przeglad";

const NO_LIMIT = 5000;

const pill =
  "inline-flex min-h-11 items-center justify-center rounded-full border px-4 font-body text-sm font-bold transition duration-150 ease-out";
const pillOn = "border-primary bg-primary text-surface-app";
const pillOff = "border-border text-primary hover:border-border-strong";

/**
 * „Co dalej” na dole podsumowania: następna sesja z tymi samymi ustawieniami,
 * utrwalenie błędnych i rozwijany „Nowy test” z własnymi parametrami.
 */
export function SummaryNextSteps({ summary }: { summary: SessionSummaryData }) {
  const t = useTranslations("session");
  const tSource = useTranslations("sourceFilter");
  const router = useRouter();
  const ids = useId();
  const [options, setOptions] = useState<SummaryTestOptions | null>(null);
  const [open, setOpen] = useState(false);

  const sessionMode: TestMode = summary.mode === "przeglad" ? "przeglad" : "inteligentna";
  const [mode, setMode] = useState<TestMode>(sessionMode);
  const [scope, setScope] = useState<string>(summary.topicId ?? "all");
  const [src, setSrc] = useState<SourceFilter>(summary.sourceFilter ?? "all");
  const initial = sessionCountToPickerState(Math.max(summary.totalQuestions, 1));
  const [preset, setPreset] = useState<PresetValue>(initial.preset);
  const [custom, setCustom] = useState(initial.custom);

  // Tematy i liczniki ładujemy od razu w tle, żeby panel otwierał się bez czekania.
  useEffect(() => {
    let cancelled = false;
    void loadSummaryTestOptions(summary.subjectId).then((res) => {
      if (!cancelled) setOptions(res);
    });
    return () => {
      cancelled = true;
    };
  }, [summary.subjectId]);

  const wrongIds = summary.answers.filter((a) => !a.isCorrect).map((a) => a.questionId);

  const topicName = (topicId: string | undefined) =>
    topicId
      ? (options?.topics.find((tp) => tp.id === topicId)?.name ??
        (summary.topicBreakdown.length === 1 ? summary.topicBreakdown[0].topicName : summary.subjectName))
      : summary.subjectName;
  const referenceLabel =
    (options && REFERENCE_LABEL[options.product]) ?? tSource("referenceFallback");
  const sourceLabel = (value: SourceFilter | undefined) =>
    value === "own" ? tSource("own") : value === "reference" ? referenceLabel : null;

  const nextCount = Math.max(summary.totalQuestions, 1);
  const nextHref = buildSessionStartHref({
    subject: summary.subjectId,
    mode: summary.mode,
    count: nextCount,
    topic: summary.topicId,
    src: summary.sourceFilter,
  });
  const nextCaption = [
    t("summaryQuestionsCount", { count: nextCount }),
    sessionModeLabel(summary.mode, t),
    topicName(summary.topicId),
    sourceLabel(summary.sourceFilter),
  ]
    .filter(Boolean)
    .join(" · ");

  const scopeCounts =
    scope === "all"
      ? options?.counts
      : options?.topics.find((tp) => tp.id === scope)?.counts;
  const showSource = Boolean(
    options?.sourceUi && scopeCounts && scopeCounts.reference > 0 && scopeCounts.own > 0,
  );
  const effectiveSrc: SourceFilter = showSource ? src : "all";
  const maxQ = scopeCounts ? Math.max(1, countForSource(scopeCounts, effectiveSrc)) : NO_LIMIT;
  const visiblePreset: PresetValue = typeof preset === "number" && preset > maxQ ? "all" : preset;
  const count = resolveSessionPickerCount(
    visiblePreset,
    visiblePreset === "all" ? "" : custom,
    maxQ,
    Math.min(nextCount, maxQ),
  );
  const newTestHref = buildSessionStartHref({
    subject: summary.subjectId,
    mode,
    count,
    topic: scope === "all" ? undefined : scope,
    src: effectiveSrc,
  });

  const countLabelId = `${ids}-count`;
  const modeLabelId = `${ids}-mode`;
  const scopeId = `${ids}-scope`;
  const panelId = `${ids}-panel`;

  return (
    <section aria-labelledby={`${ids}-title`} className="rounded-card border border-border bg-surface-card p-5 md:p-7">
      <h2 id={`${ids}-title`} className="text-section text-primary">
        {t("summaryNextSteps")}
      </h2>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <Link href={nextHref} className={buttonClass({ variant: "primary", size: "lg", fullWidth: true })}>
            {t("summaryFooterNextSession")}
            <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
          </Link>
          <p className="text-center font-body text-body-xs text-muted">{nextCaption}</p>
        </div>

        {wrongIds.length > 0 ? (
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => startIdsSession(wrongIds, summary, router)}
              className={buttonClass({ variant: "secondary", size: "lg", fullWidth: true })}
            >
              <RotateCcw className="size-4" strokeWidth={1.75} aria-hidden />
              {t("summaryRecommendedRetry", { count: wrongIds.length })}
            </button>
            <p className="text-center font-body text-body-xs text-muted">{t("summaryRetryCaption")}</p>
          </div>
        ) : null}

        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className={buttonClass({ variant: "secondary", size: "lg", fullWidth: true })}
          >
            <SlidersHorizontal className="size-4" strokeWidth={1.75} aria-hidden />
            {t("summaryNewTest")}
            <ChevronDown
              className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
              strokeWidth={1.75}
              aria-hidden
            />
          </button>
          <p className="text-center font-body text-body-xs text-muted">{t("summaryNewTestCaption")}</p>
        </div>
      </div>

      {open ? (
        <div
          id={panelId}
          className="mt-5 space-y-5 rounded-card border border-border bg-surface-app p-4 md:p-5"
        >
          <div className="space-y-2">
            <label htmlFor={scopeId} className="eyebrow block">
              {t("summaryNewTestScope")}
            </label>
            <div className="relative">
              <select
                id={scopeId}
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="min-h-12 w-full appearance-none rounded-field border border-border-strong bg-surface-card py-2 pl-4 pr-11 font-body text-body text-primary"
              >
                <option value="all">{t("summaryNewTestWholeSubject", { subject: summary.subjectName })}</option>
                {summary.topicId && !options?.topics.some((tp) => tp.id === summary.topicId) ? (
                  <option value={summary.topicId}>{topicName(summary.topicId)}</option>
                ) : null}
                {options?.topics.map((tp) => (
                  <option key={tp.id} value={tp.id}>
                    {tp.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-secondary"
                strokeWidth={1.75}
                aria-hidden
              />
            </div>
          </div>

          <div className="space-y-2">
            <p id={countLabelId} className="eyebrow">
              {t("summaryNewTestCount")}
            </p>
            <CountPicker
              links={{ preset: visiblePreset, setPreset, custom: visiblePreset === "all" ? "" : custom, setCustom, maxQ }}
              labelId={countLabelId}
              customPlaceholder="…"
            />
          </div>

          <div className="space-y-2">
            <p id={modeLabelId} className="eyebrow">
              {t("summaryNewTestMode")}
            </p>
            <div role="group" aria-labelledby={modeLabelId} className="flex flex-wrap gap-2">
              {(["inteligentna", "przeglad"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={cn(pill, mode === m ? pillOn : pillOff)}
                >
                  {sessionModeLabel(m, t)}
                </button>
              ))}
            </div>
          </div>

          {showSource && options && scopeCounts ? (
            <SourceFilterBar
              product={options.product}
              subjectId={summary.subjectId}
              value={effectiveSrc}
              onChange={setSrc}
              counts={scopeCounts}
            />
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <p className="font-body text-body-sm text-secondary">
              {[
                sessionModeLabel(mode, t),
                scope === "all" ? summary.subjectName : topicName(scope),
                showSource ? sourceLabel(effectiveSrc) : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <Link href={newTestHref} className={buttonClass({ variant: "subtle", size: "lg" })}>
              <Play className="size-4" strokeWidth={1.75} aria-hidden />
              {t("summaryNewTestStart", { count })}
            </Link>
          </div>
        </div>
      ) : null}

      <div className="mt-5 flex justify-center">
        <Link
          href={subjectTestsPath(summary.subjectId)}
          className="inline-flex min-h-11 items-center gap-1.5 font-body text-body-sm font-semibold text-action-fg hover:underline"
        >
          <ChevronLeft className="size-4" strokeWidth={1.75} aria-hidden />
          {t("backToSubjectNamed", { subject: summary.subjectName })}
        </Link>
      </div>
    </section>
  );
}
