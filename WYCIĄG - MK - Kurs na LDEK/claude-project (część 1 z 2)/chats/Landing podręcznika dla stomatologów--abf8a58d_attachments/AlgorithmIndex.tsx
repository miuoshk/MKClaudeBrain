import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { chapterPath } from "@/features/podrecznik/lib/paths";
import type { AlgorithmIndexItem } from "@/features/podrecznik/server/loadBookIndexes";

export type AlgorithmRow = AlgorithmIndexItem & { question: string; ends: number };

/** Lista algorytmów (K4) pogrupowana po rozdziałach: pierwsze pytanie drzewa, liczba zakończeń, sekcja. */
export async function AlgorithmIndex({ subjectId, rows }: { subjectId: string; rows: AlgorithmRow[] }) {
  const t = await getTranslations("podrecznik");
  const groups = rows.reduce<{ num: string; title: string; rows: AlgorithmRow[] }[]>((acc, row) => {
    const last = acc.at(-1);
    if (last && last.num === row.num) last.rows.push(row);
    else acc.push({ num: row.num, title: row.chapterTitle, rows: [row] });
    return acc;
  }, []);

  return (
    <section aria-labelledby="algorithms-title" className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 id="algorithms-title" className="text-heading-xl font-extrabold text-primary">{t("algorithmsTitle")}</h2>
        <p className="max-w-2xl font-body text-reading text-secondary">{t("algorithmsLead")} {t("algorithmsCount", { count: rows.length })}.</p>
      </div>
      {rows.length === 0 ? <p className="font-body text-reading text-secondary">{t("algorithmsEmpty")}</p> : null}
      {groups.map((group) => (
        <div key={group.num} className="flex flex-col">
          <h3 className="flex items-baseline gap-3 border-b border-border pb-3">
            <span className="text-heading-lg font-extrabold tabular-nums text-border-strong">{group.num}</span>
            <span className="font-body text-body-lg font-extrabold text-primary">{group.title}</span>
          </h3>
          <ul>
            {group.rows.map((row) => (
              <li key={row.id} className="border-b border-border">
                <Link href={chapterPath(subjectId, row.topicId, row.anchor ?? undefined)} className="group -mx-3 flex min-h-16 items-center gap-4 rounded-field px-3 py-3 hover:bg-surface-card-hover">
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-body text-body-lg font-bold text-primary">{row.question}</span>
                    <span className="font-body text-small text-secondary">
                      {row.sectionTitle ? `${row.sectionTitle} · ` : ""}{t("algorithmEnds", { count: row.ends })}
                    </span>
                  </span>
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden className="shrink-0 text-secondary transition duration-150 ease-out group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
