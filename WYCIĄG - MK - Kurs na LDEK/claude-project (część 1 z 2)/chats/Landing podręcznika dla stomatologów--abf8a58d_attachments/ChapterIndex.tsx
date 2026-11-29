"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { matchesFilter, type ChapterFilter, type LandingChapter } from "@/features/podrecznik/lib/landing";

const FILTERS: { id: ChapterFilter; label: "filterAll" | "filterExam" | "filterWeak" | "filterUnread" }[] = [
  { id: "all", label: "filterAll" },
  { id: "exam", label: "filterExam" },
  { id: "weak", label: "filterWeak" },
  { id: "unread", label: "filterUnread" },
];

function sectionDot(m: number): string {
  if (m >= 0.5) return "bg-progress";
  if (m > 0) return "bg-status-error";
  return "bg-heat-0";
}

/** Spis treści: filtry po lewej, rozdziały z wagą LDEK (3 kuleczki) i kuleczkami sekcji. */
export function ChapterIndex({ chapters, basePath }: { chapters: LandingChapter[]; basePath: string }) {
  const t = useTranslations("podrecznik");
  const [filter, setFilter] = useState<ChapterFilter>("all");
  const shown = chapters.filter((c) => matchesFilter(c, filter));

  return (
    <section aria-labelledby="toc-title" className="grid gap-10 md:grid-cols-[17rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <h2 id="toc-title" className="font-heading text-heading-xl font-extrabold text-primary">{t("tocTitle")}</h2>
        <p className="font-body text-reading text-secondary">{t("tocLead")}</p>
        <div role="group" aria-label={t("chaptersFilter")} className="flex flex-wrap gap-2 md:flex-col">
          {FILTERS.map((f) => {
            const count = chapters.filter((c) => matchesFilter(c, f.id)).length;
            const on = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "flex min-h-11 items-center justify-between gap-4 rounded-full border px-4 text-left font-body text-sm font-bold transition duration-150 ease-out",
                  on ? "border-primary bg-primary text-surface-app" : "border-border text-primary hover:border-border-strong",
                )}
              >
                {t(f.label)}<span className="tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
        <ul className="mt-2 hidden flex-col gap-2 font-body text-small text-secondary md:flex">
          <li className="flex items-center gap-2"><span aria-hidden className="flex gap-0.5"><i className="size-1.5 rounded-full bg-progress" /><i className="size-1.5 rounded-full bg-progress" /><i className="size-1.5 rounded-full bg-heat-0" /></span>{t("legendWeight")}</li>
          <li className="flex items-center gap-2"><span aria-hidden className="flex gap-0.5"><i className="size-1.5 rounded-full bg-progress" /><i className="size-1.5 rounded-full bg-status-error" /><i className="size-1.5 rounded-full bg-heat-0" /></span>{t("legendSections")}</li>
        </ul>
      </div>

      <ol className="border-t border-border">
        {shown.map((c) => (
          <li key={c.id} className="border-b border-border">
            <Link
              href={`${basePath}/${encodeURIComponent(c.topicId)}`}
              className="group -mx-3 grid min-h-20 grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 rounded-field px-3 py-3 transition duration-150 ease-out hover:bg-surface-card-hover md:grid-cols-[3.5rem_minmax(0,1fr)_auto_1.5rem]"
            >
              <span className={cn("font-heading text-heading-lg font-extrabold tabular-nums", c.status === "reading" ? "text-primary" : "text-border-strong")}>{c.num}</span>
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="font-body text-body-lg font-bold text-primary">{c.title}</span>
                <span className="flex flex-wrap items-center gap-2.5 font-body text-small text-secondary">
                  {c.readingMinutes ? t("chapterMeta", { sections: c.mastery.length, minutes: c.readingMinutes }) : t("chapterMetaShort", { sections: c.mastery.length })}
                  {c.status === "read" ? <span className="rounded-full bg-status-ok-bg px-2 py-0.5 font-bold text-status-ok">{t("statusRead")}</span> : null}
                  {c.status === "reading" ? (
                    <span className="rounded-full bg-surface-raised px-2 py-0.5 font-bold text-primary shadow-[inset_2px_0_0_var(--color-here)]">
                      {t("statusReading", { read: c.readSections, total: c.mastery.length })}
                    </span>
                  ) : null}
                </span>
              </span>
              <span className="flex flex-col items-end gap-2">
                <span aria-label={t("chapterWeight", { n: c.weight })} className="flex gap-0.5">
                  {[1, 2, 3].map((n) => <span key={n} aria-hidden className={cn("size-1.5 rounded-full", n <= c.weight ? "bg-progress" : "bg-heat-0")} />)}
                </span>
                <span aria-hidden className="flex gap-0.5">
                  {c.mastery.map((m, i) => <span key={i} className={cn("size-1.5 rounded-full", sectionDot(m))} />)}
                </span>
              </span>
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden className="hidden -translate-x-1 text-secondary opacity-0 transition duration-150 ease-out group-hover:translate-x-0 group-hover:opacity-100 md:block" />
            </Link>
          </li>
        ))}
        {shown.length === 0 ? <li className="py-10 text-center font-body text-reading text-secondary">{t("tocEmpty")}</li> : null}
      </ol>
    </section>
  );
}
