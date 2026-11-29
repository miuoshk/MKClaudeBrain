import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { chapterPath, figuresPath } from "@/features/podrecznik/lib/paths";
import type { FigureIndexItem } from "@/features/podrecznik/server/loadBookIndexes";
import { cn } from "@/lib/utils";

export const FIGURE_CATEGORIES = ["kliniczne", "rtg", "sprzet", "technika", "histologia", "anatomia", "schemat"] as const;
type Category = (typeof FIGURE_CATEGORIES)[number];
const PAGE = 48;

type FigureGalleryProps = {
  subjectId: string;
  figures: FigureIndexItem[];
  category: Category | null;
  page: number;
};

function href(subjectId: string, category: Category | null, page = 1): string {
  const params = new URLSearchParams();
  if (category) params.set("rodzaj", category);
  if (page > 1) params.set("strona", String(page));
  const q = params.toString();
  return q ? `${figuresPath(subjectId)}?${q}` : figuresPath(subjectId);
}

/** Galeria rycin (K4): filtr rodzaju, siatka miniatur, podpis i miejsce w rozdziale. */
export async function FigureGallery({ subjectId, figures, category, page }: FigureGalleryProps) {
  const t = await getTranslations("podrecznik");
  const present = FIGURE_CATEGORIES.filter((c) => figures.some((f) => f.category === c));
  const shown = category ? figures.filter((f) => f.category === category) : figures;
  const visible = shown.slice(0, page * PAGE);
  const pill = (on: boolean) => cn(
    "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-body text-sm font-bold transition duration-150 ease-out",
    on ? "border-primary bg-primary text-surface-app" : "border-border text-primary hover:border-border-strong",
  );

  return (
    <section aria-labelledby="figures-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 id="figures-title" className="text-heading-xl font-extrabold text-primary">{t("figuresTitle")}</h2>
        <p className="max-w-2xl font-body text-reading text-secondary">{t("figuresLead")} {t("figuresCount", { count: figures.length })}.</p>
      </div>
      {present.length > 1 ? (
        <nav aria-label={t("figuresFilter")} className="flex flex-wrap gap-2">
          <Link href={href(subjectId, null)} aria-current={category === null ? "page" : undefined} className={pill(category === null)}>{t("figuresAll")}</Link>
          {present.map((c) => (
            <Link key={c} href={href(subjectId, c)} aria-current={category === c ? "page" : undefined} className={pill(category === c)}>
              {t(`figCat_${c}`)}<span className="tabular-nums opacity-70">{figures.filter((f) => f.category === c).length}</span>
            </Link>
          ))}
        </nav>
      ) : null}
      {visible.length === 0 ? <p className="font-body text-reading text-secondary">{t("figuresEmpty")}</p> : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((f) => (
            <li key={f.id}>
              <Link href={chapterPath(subjectId, f.topicId, f.anchor ?? undefined)} className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface-card transition duration-200 ease-out hover:border-border-strong">
                <span className="flex aspect-[4/3] items-center justify-center bg-surface-raised p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- obraz z prywatnego bucketu przez /api, bez optymalizatora */}
                  <img src={`/api/podrecznik/rycina/${f.id}?r=1&v=${f.version}`} alt={f.alt} loading="lazy" width={f.width ?? undefined} height={f.height ?? undefined} className="max-h-full w-auto max-w-full object-contain" />
                </span>
                <span className="flex flex-1 flex-col gap-1 p-4">
                  <span className="line-clamp-3 font-body text-small font-semibold text-primary">{f.caption || f.alt}</span>
                  <span className="mt-auto pt-2 font-body text-label text-secondary">{t("chapterShort", { num: f.num })}{f.sectionTitle ? ` · ${f.sectionTitle}` : ""}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {shown.length > visible.length ? (
        <Link href={href(subjectId, category, page + 1)} scroll={false} className="inline-flex min-h-11 items-center self-center rounded-full border border-border px-6 font-body text-sm font-bold text-primary hover:border-border-strong">
          {t("figuresMore")}
        </Link>
      ) : null}
    </section>
  );
}
