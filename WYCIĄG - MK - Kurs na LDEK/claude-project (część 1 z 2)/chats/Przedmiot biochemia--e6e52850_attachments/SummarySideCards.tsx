"use client";

import { Flame } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { SessionSummaryData } from "@/features/session/summaryTypes";
import { SummaryInsightsList } from "@/features/session/components/SummaryHero";
import {
  getSummaryVariant,
  isSummaryLayer2Ready,
} from "@/features/session/lib/summaryVariant";
import { cn } from "@/lib/utils";

function SideCard({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-card border border-border bg-surface-card p-5", className)}>
      <h2 className="eyebrow">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bone({ className }: { className: string }) {
  return <div className={cn("animate-pulse rounded-md bg-overlay/[0.06]", className)} />;
}

/**
 * Gotowość do egzaminu z przedmiotu tej sesji. Ramka ma stałą wysokość:
 * szkielet, wynik i komunikat zajmują to samo miejsce, więc nic pod nią nie skacze.
 */
export function SummaryReadinessCard({
  summary,
  pending,
}: {
  summary: SessionSummaryData;
  pending: boolean;
}) {
  const t = useTranslations("session");
  if (getSummaryVariant(summary) === "micro") return null;
  const score = summary.examReadiness?.subjectScore;
  const before = summary.subjectReadinessBefore;
  const delta =
    typeof score === "number" && typeof before === "number"
      ? Math.round(score - before)
      : null;
  const streak = isSummaryLayer2Ready(summary) ? summary.newStreak : 0;

  return (
    <SideCard title={t("summaryReadinessTitle")} className="min-h-[164px]">
      {typeof score === "number" ? (
        <div className="space-y-3">
          <p className="font-body text-body-sm text-secondary">{summary.subjectName}</p>
          <p className="flex items-baseline gap-2">
            <span className="text-kpi font-extrabold tabular-nums text-primary">
              {t("summaryRingPercent", { percent: Math.round(score) })}
            </span>
            {delta != null && delta !== 0 ? (
              <span
                className={cn(
                  "font-body text-body-sm font-semibold tabular-nums",
                  delta > 0 ? "text-status-ok" : "text-status-error",
                )}
              >
                {t("summaryReadinessDeltaPp", { delta: `${delta > 0 ? "+" : ""}${delta}` })}
              </span>
            ) : null}
          </p>
          <div
            className="h-2 overflow-hidden rounded-full bg-overlay/[0.08]"
            role="meter"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(score)}
            aria-label={t("summaryReadinessTitle")}
          >
            <div className="h-full rounded-full bg-progress" style={{ width: `${Math.max(0, Math.min(100, score))}%` }} />
          </div>
          {streak > 0 ? (
            <p className="flex items-center gap-1.5 font-body text-body-sm text-secondary">
              <Flame className="size-4 text-emphasis-fg" strokeWidth={1.5} aria-hidden />
              {t("summaryPositivesStreak", { count: streak })}
            </p>
          ) : null}
        </div>
      ) : pending ? (
        <div className="space-y-3" aria-busy="true" aria-label={t("summaryReadinessPending")}>
          <Bone className="h-4 w-24" />
          <Bone className="h-9 w-20" />
          <Bone className="h-2 w-full" />
        </div>
      ) : (
        <p className="font-body text-body-sm text-secondary">{t("summaryReadinessLater")}</p>
      )}
    </SideCard>
  );
}

/** Wnioski po sesji. Do czasu ich przyjścia stoi szkielet tej samej wysokości. */
export function SummaryInsightsCard({
  summary,
  loading,
}: {
  summary: SessionSummaryData;
  loading: boolean;
}) {
  const t = useTranslations("session");
  if (getSummaryVariant(summary) === "micro") return null;
  const list = <SummaryInsightsList summary={summary} />;
  return (
    <SideCard title={t("summaryInsightsTitle")} className="min-h-[164px]">
      {loading && summary.sessionInsights == null ? (
        <div className="space-y-2.5" aria-busy="true">
          <Bone className="h-3.5 w-full" />
          <Bone className="h-3.5 w-11/12" />
          <Bone className="h-3.5 w-4/5" />
          <Bone className="h-3.5 w-1/2" />
        </div>
      ) : (
        <SummaryInsightsOrEmpty list={list} empty={t("summaryInsightsEmpty")} summary={summary} />
      )}
    </SideCard>
  );
}

function SummaryInsightsOrEmpty({
  list,
  empty,
  summary,
}: {
  list: ReactNode;
  empty: string;
  summary: SessionSummaryData;
}) {
  // SummaryInsightsList zwraca null, gdy nie ma czego powiedzieć.
  const hasAny = SummaryInsightsList({ summary }) != null;
  return hasAny ? <>{list}</> : <p className="font-body text-body-sm text-secondary">{empty}</p>;
}
