import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { subjectSectionPath, type SubjectSection } from "@/features/shared/lib/subjectPaths";

type Tool = { section: SubjectSection; value: number; label: "toolAtlas" | "toolCards" | "toolNotes"; desc: "toolAtlasDesc" | "toolCardsDesc" | "toolNotesDesc"; plate: string };

type LandingShortcutsProps = {
  subjectId: string;
  /** widoczne narzędzia Podręcznika poza spisem treści */
  tools: SubjectSection[];
  counts: { entries: number; cards: number; notes: number };
};

/** Na skróty: atlas haseł, karty, notatki. Jedna anatomia kafla, tylko narzędzia z treścią. */
export async function LandingShortcuts({ subjectId, tools, counts }: LandingShortcutsProps) {
  const t = await getTranslations("podrecznik");
  const all: Tool[] = [
    { section: "atlas", value: counts.entries, label: "toolAtlas", desc: "toolAtlasDesc", plate: "stoma-luk-staly" },
    { section: "karty", value: counts.cards, label: "toolCards", desc: "toolCardsDesc", plate: "karty-wahadlo" },
    { section: "notatki", value: counts.notes, label: "toolNotes", desc: "toolNotesDesc", plate: "piorko" },
  ];
  const shown = all.filter((tool) => tools.includes(tool.section) && tool.value > 0);
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="shortcuts-title" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="shortcuts-title" className="font-heading text-heading-xl font-extrabold text-primary">{t("shortcutsTitle")}</h2>
        <p className="max-w-md font-body text-reading text-secondary">{t("shortcutsLead")}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((tool) => (
          <Link
            key={tool.section}
            href={subjectSectionPath(subjectId, tool.section)}
            className="group relative flex min-h-64 flex-col gap-2 overflow-hidden rounded-card border border-border bg-surface-card p-6 transition duration-200 ease-out hover:border-border-strong"
          >
            <Rycina id={tool.plate} ink="sage" mask="none" className="bottom-4 right-4 h-28 w-36 opacity-[0.55] transition-transform duration-200 ease-out group-hover:scale-[1.03]" />
            <span className="relative font-body text-label font-bold uppercase tracking-[0.12em] text-secondary">{t(tool.label)}</span>
            <span className="relative font-heading text-kpi font-extrabold tabular-nums text-primary">{tool.value}</span>
            <span className="relative max-w-[16rem] font-body text-small text-secondary">{t(tool.desc)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
