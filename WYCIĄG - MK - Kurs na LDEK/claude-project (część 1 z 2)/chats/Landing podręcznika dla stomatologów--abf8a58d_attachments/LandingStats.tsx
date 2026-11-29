import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { chapterPath } from "@/features/podrecznik/lib/paths";
import type { ContinueReading } from "@/features/podrecznik/lib/landing";
import { cn } from "@/lib/utils";

export type LandingCounts = { chapters: number; entries: number; figures: number; questions: number; cards: number; readingMinutes: number };

type LandingStatsProps = {
  subjectId: string;
  counts: LandingCounts;
  continueReading: ContinueReading | null;
  firstTopicId: string | null;
};

function Dots({ total, done, current }: { total: number; done: number; current: number }) {
  return (
    <span aria-hidden className="flex gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn("size-2.5 rounded-full", i < done ? "bg-progress" : "bg-heat-0", i === current - 1 && i >= done && "ring-2 ring-inset ring-progress")}
        />
      ))}
    </span>
  );
}

/** Liczby przedmiotu i „Czytaj dalej” na jednej karcie, nachodzącej na okładkę. */
export async function LandingStats({ subjectId, counts, continueReading: next, firstTopicId }: LandingStatsProps) {
  const t = await getTranslations("podrecznik");
  const hours = Math.round(counts.readingMinutes / 6) / 10;
  const stats = [
    { value: counts.chapters, label: t("statChapters", { count: counts.chapters }) },
    { value: counts.entries, label: t("statEntries", { count: counts.entries }) },
    { value: counts.figures, label: t("statFigures", { count: counts.figures }) },
    { value: counts.questions, label: t("statQuestions", { count: counts.questions }) },
    { value: counts.cards, label: t("statCards", { count: counts.cards }) },
    { value: hours.toLocaleString("pl-PL"), label: t("statReading") },
  ].filter((s) => s.value !== 0 && s.value !== "0");
  const button = "inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-action px-6 font-body text-sm font-bold text-action-text transition duration-200 ease-out hover:bg-action-subtle-hover";

  return (
    <div className="relative z-10 mx-4 -mt-16 grid overflow-hidden rounded-card border border-border bg-surface-card md:mx-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <dl className="grid grid-cols-3 gap-x-4 gap-y-6 border-b border-border p-6 md:border-b-0 md:border-r md:p-8">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="font-heading text-kpi font-extrabold tabular-nums text-primary">{s.value}</dd>
            <dt className="font-body text-small font-semibold text-secondary">{s.label}</dt>
          </div>
        ))}
      </dl>
      <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
        {next ? (
          <>
            <p className="flex items-center gap-2 font-body text-label font-bold uppercase tracking-[0.12em] text-secondary">
              <span aria-hidden className="size-1.5 rounded-full bg-here" />{t("continueKicker", { num: next.num })}
            </p>
            <p className="font-heading text-heading-md font-extrabold text-primary">{next.title}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Dots total={next.sections} done={next.readSections} current={next.sectionIndex} />
              <span className="font-body text-small text-secondary">
                {next.sectionTitle ? t("continueSection", { n: next.sectionIndex, total: next.sections, title: next.sectionTitle }) : null}
                {next.minutesLeft ? ` · ${t("continueLeft", { minutes: next.minutesLeft })}` : null}
              </span>
            </div>
            <Link href={chapterPath(subjectId, next.topicId, next.sectionAnchor ?? undefined)} className={cn(button, "mt-1")}>
              {t("continueCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </>
        ) : firstTopicId ? (
          <>
            <p className="font-body text-label font-bold uppercase tracking-[0.12em] text-secondary">{t("startKicker")}</p>
            <p className="font-body text-reading text-secondary">{t("tocLead")}</p>
            <Link href={chapterPath(subjectId, firstTopicId)} className={button}>
              {t("startCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </>
        ) : null}
      </div>
    </div>
  );
}
