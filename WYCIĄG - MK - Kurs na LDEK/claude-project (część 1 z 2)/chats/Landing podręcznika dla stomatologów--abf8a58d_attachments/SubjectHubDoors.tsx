import Link from "next/link";
import { ArrowRight, BookOpen, ListChecks } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { MeterBar } from "@/features/shared/components/zenit/MeterBar";
import { cn } from "@/lib/utils";
import { dzialForm } from "@/lib/pluralizePolish";
import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import type { HubTileStats } from "@/features/subject-hub/server/loadHubTileStats";
import { partEntryPath, visibleParts } from "@/features/subject-hub/lib/subjectParts";

type Stat = { value: string; label: string };

function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {items.map((item) => (
        <div key={item.label}>
          <dd className="font-heading text-kpi font-extrabold tabular-nums text-primary">{item.value}</dd>
          <dt className="font-body text-small text-secondary">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}

type SubjectHubDoorsProps = {
  subjectId: string;
  hub: HubCounts;
  stats: HubTileStats;
  continueTitle: string | null;
};

/** Strona przedmiotu: dwie karty, Pytania i Podręcznik. Podręcznik w butelce (scope-dark). */
export async function SubjectHubDoors({ subjectId, hub, stats, continueTitle }: SubjectHubDoorsProps) {
  const t = await getTranslations("subjectHub");
  const tCommon = await getTranslations("common");
  const parts = visibleParts(hub);
  const bookCount = hub.chapters > 0
    ? { value: String(hub.chapters), label: t("doorChapters", { count: hub.chapters }) }
    : { value: String(hub.notes), label: t("doorNotes", { count: hub.notes }) };
  const bookStats: Stat[] = [
    ...(hub.chapters > 0 || hub.notes > 0 ? [bookCount] : []),
    ...(hub.entries > 0 ? [{ value: String(hub.entries), label: t("entriesCaption", { count: hub.entries }) }] : []),
    ...(hub.drugs > 0 ? [{ value: String(hub.drugs), label: t("drugsCaption", { count: hub.drugs }) }] : []),
    ...(hub.flashcards > 0 ? [{ value: String(hub.flashcards), label: t("doorCards", { count: hub.flashcards }) }] : []),
  ].slice(0, 3);
  const door = "group relative flex min-h-[26rem] flex-col gap-4 overflow-hidden rounded-card p-8 transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div className={cn("mt-6 grid grid-cols-1 gap-5", parts.length > 1 && "md:grid-cols-2")}>
      {parts.includes("pytania") ? (
        <Link href={partEntryPath(subjectId, hub, "pytania")!} className={cn(door, "border border-border bg-surface-card hover:border-border-strong")}>
          <Rycina id="waga-szalkowa" ink="sage" mask="fade-left" className="right-0 top-10 h-72 w-72 opacity-[0.22]" />
          <span className="relative flex items-center gap-2 font-body text-label font-bold uppercase tracking-[0.14em] text-secondary">
            <ListChecks size={18} strokeWidth={1.5} aria-hidden />{t("partQuestions")}
          </span>
          <span className="relative max-w-sm font-heading text-heading-xl font-extrabold tracking-tight text-primary">{t("doorQuestionsTitle")}</span>
          <span className="relative max-w-sm font-body text-reading text-secondary">{t("doorQuestionsLead")}</span>
          <div className="relative mt-auto flex flex-col gap-4">
            <Stats items={[
              { value: String(stats.questionCount), label: `${tCommon("questionsCount", { count: stats.questionCount }).replace(/^\S+\s/, "")} · ${stats.topicCount} ${dzialForm(stats.topicCount)}` },
              { value: `${stats.mastery}%`, label: t("doorMastery") },
              ...(stats.dueReviews > 0 ? [{ value: String(stats.dueReviews), label: t("doorDue") }] : []),
            ]} />
            <MeterBar value={stats.mastery} />
            <span className="inline-flex min-h-12 items-center gap-2 self-start rounded-full border border-primary px-6 font-body text-sm font-bold text-primary transition duration-200 ease-out group-hover:bg-primary group-hover:text-surface-app">
              {t("doorQuestionsCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </span>
          </div>
        </Link>
      ) : null}
      {parts.includes("podrecznik") ? (
        <Link href={partEntryPath(subjectId, hub, "podrecznik")!} className={cn(door, "scope-dark bg-surface-app hover:bg-surface-card")}>
          <Rycina id="sky-rose" ink="sage" mask="ring" className="right-6 top-6 size-64 opacity-[0.22]" />
          <Rycina id="stoma-zab-przekroj" ink="sage" mask="none" className="right-24 top-16 h-48 w-32 opacity-[0.7]" />
          <span aria-hidden className="absolute right-[9.6rem] top-8 size-3 rounded-full bg-sun" />
          <span className="relative flex items-center gap-2 font-body text-label font-bold uppercase tracking-[0.14em] text-secondary">
            <BookOpen size={18} strokeWidth={1.5} aria-hidden />{t("partBook")}
          </span>
          <span className="relative max-w-sm font-heading text-heading-xl font-extrabold tracking-tight text-primary">{t("doorBookTitle")}</span>
          <span className="relative max-w-sm font-body text-reading text-secondary">{t("doorBookLead")}</span>
          <div className="relative mt-auto flex flex-col gap-4">
            {bookStats.length > 0 ? <Stats items={bookStats} /> : null}
            {continueTitle ? (
              <span className="flex items-center gap-2 font-body text-small text-secondary">
                <span aria-hidden className="size-1.5 rounded-full bg-here" />{t("continueNote", { title: continueTitle })}
              </span>
            ) : null}
            <span className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-primary px-6 font-body text-sm font-bold text-surface-app">
              {t("doorBookCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </span>
          </div>
        </Link>
      ) : null}
    </div>
  );
}
