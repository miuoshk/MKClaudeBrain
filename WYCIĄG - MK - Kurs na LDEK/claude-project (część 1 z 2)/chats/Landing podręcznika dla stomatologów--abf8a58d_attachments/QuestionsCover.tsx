"use client";

import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArchGauge, ARCH_GAUGE_TOTAL } from "@/features/shared/components/zenit/ArchGauge";
import { MeterBar } from "@/features/shared/components/zenit/MeterBar";
import { Rycina } from "@/features/shared/components/Rycina";
import { formatNextReview } from "@/features/subjects/lib/formatNextReview";
import type { SubjectStats } from "@/features/subjects/server/loadSubjectDashboard";

function Kpi({ label, value, children }: { label: string; value: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-t border-border pt-4">
      <span className="font-body text-small font-semibold text-secondary">{label}</span>
      <span className="font-body text-kpi font-extrabold tabular-nums text-primary">{value}</span>
      {children}
    </div>
  );
}

/**
 * Okładka Pytań (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K5): łuk opanowania z 16 zębów znaku
 * (jeden ząb = 6,25%) i trzy liczby. Butelka przez scope-dark; filtr źródła w prawym górnym rogu.
 */
export function QuestionsCover({ stats, filter }: { stats: SubjectStats; filter?: ReactNode }) {
  const t = useTranslations("subjects");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const filled = Math.round(stats.masteryPct / (100 / ARCH_GAUGE_TOTAL));
  const accPct = Math.round(stats.accuracy * 100);
  const answeredPct = stats.totalQuestions > 0 ? Math.round((stats.answeredQuestions / stats.totalQuestions) * 100) : 0;
  const next = stats.nextReviewDate ? formatNextReview(stats.nextReviewDate, t, locale) : null;

  return (
    <section aria-label={t("subjectMastery")} className="scope-dark relative overflow-hidden rounded-card bg-surface-app p-6 text-primary md:p-10">
      <Rycina id="waga-szalkowa" ink="sage" mask="none" className="-bottom-10 -right-10 hidden h-80 w-72 opacity-[0.08] md:block" />
      {filter ? <div className="relative mb-8">{filter}</div> : null}
      <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <p className="eyebrow">{t("subjectMastery")}</p>
          <ArchGauge
            filled={filled}
            size={340}
            showHere
            onClassName="fill-primary"
            offClassName="fill-border"
            gapClassName="stroke-surface-app"
            label={`${t("subjectMastery")}: ${stats.masteryPct}%`}
            className="max-w-full"
          >
            <span className="block font-body text-display font-extrabold tabular-nums text-primary">{stats.masteryPct}%</span>
            <span className="block font-body text-small text-secondary">{t("totalProgress")}</span>
          </ArchGauge>
        </div>
        <div className="grid gap-5">
          <Kpi label={t("questionsAnswered")} value={<>{stats.answeredQuestions}<span className="font-body text-reading font-medium text-secondary"> / {stats.totalQuestions}</span></>}>
            <MeterBar value={answeredPct} className="mt-2" label={t("questionsAnswered")} />
          </Kpi>
          <Kpi label={t("answerAccuracy")} value={stats.answeredQuestions > 0 ? `${accPct}%` : "—"} />
          <Kpi label={t("nextReview")} value={next ?? "—"}>
            <span className="font-body text-small text-secondary">
              {next
                ? stats.dueCount > 0
                  ? t("dueForReviewCount", { questionsLabel: tCommon("questionsCount", { count: stats.dueCount }) })
                  : null
                : t("noScheduledReviews")}
            </span>
          </Kpi>
        </div>
      </div>
    </section>
  );
}
