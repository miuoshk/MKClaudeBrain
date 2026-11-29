import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { podrecznikSearchPath } from "@/features/podrecznik/lib/paths";
import type { StartEntry } from "@/features/podrecznik/server/loadPodrecznikStart";
import { subjectTestsPath } from "@/features/shared/lib/subjectPaths";
import { cn } from "@/lib/utils";

type LandingTodayProps = {
  subjectId: string;
  frequent: StartEntry[];
  weak: StartEntry[];
  questions: number;
};

function EntryLinks({ subjectId, entries, weak = false }: { subjectId: string; entries: StartEntry[]; weak?: boolean }) {
  return (
    <ul className="flex flex-col">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Link href={podrecznikSearchPath(subjectId, entry.name)} className="-mx-2 flex min-h-12 flex-col justify-center gap-1.5 rounded-field px-2 py-1 hover:bg-surface-card-hover">
            <span className="font-body text-body font-semibold text-primary">{entry.name}</span>
            {weak && entry.mastery !== undefined ? (
              <span aria-label={`${Math.round(entry.mastery * 100)}%`} className="flex gap-0.5">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} aria-hidden className={cn("size-1.5 rounded-full", i < Math.round(entry.mastery! * 10) ? "bg-status-error" : "bg-heat-0")} />
                ))}
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Od czego zacząć: hasła najczęstsze na LDEK, słabe miejsca i wejście do Pytań. */
export async function LandingToday({ subjectId, frequent, weak, questions }: LandingTodayProps) {
  const t = await getTranslations("podrecznik");
  const card = "flex flex-col gap-2 rounded-card border border-border bg-surface-card p-6";
  return (
    <section aria-labelledby="today-title" className="flex flex-col gap-6">
      <h2 id="today-title" className="font-heading text-heading-xl font-extrabold text-primary">{t("todayTitle")}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className={card}>
          <h3 className="font-body text-body-lg font-extrabold text-primary">{t("frequentTitle")}</h3>
          <EntryLinks subjectId={subjectId} entries={frequent} />
        </div>
        <div className={card}>
          <h3 className="font-body text-body-lg font-extrabold text-primary">{t("weakTitle")}</h3>
          {weak.length ? <EntryLinks subjectId={subjectId} entries={weak} weak /> : <p className="font-body text-small text-secondary">{t("weakEmpty")}</p>}
        </div>
        {questions > 0 ? (
          <div className="scope-dark relative flex min-h-64 flex-col gap-2 overflow-hidden rounded-card bg-surface-app p-6">
            <Rycina id="waga-szalkowa" ink="sage" mask="none" className="-bottom-4 -right-6 h-56 w-48 opacity-[0.22]" />
            <h3 className="relative font-body text-body-lg font-extrabold text-primary">{t("checkTitle")}</h3>
            <p className="relative font-body text-small text-secondary">{t("checkLead")}</p>
            <p className="relative mt-auto font-heading text-[3rem] font-extrabold leading-none tabular-nums tracking-[-0.04em] text-primary">{questions}</p>
            <Link href={subjectTestsPath(subjectId)} className="relative mt-3 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-primary px-5 font-body text-sm font-bold text-surface-app">
              {t("checkCta")}<ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
