import { getTranslations } from "next-intl/server";
import { Rycina } from "@/features/shared/components/Rycina";
import { SearchBox } from "@/features/podrecznik/components/SearchBox";
import { coverPlate } from "@/features/podrecznik/lib/landingCover";

type LandingCoverProps = {
  subjectId: string;
  contentSubjectId: string;
  name: string;
  chapters: number;
};

/**
 * Okładka Podręcznika w butelce (scope-dark): tytuł przedmiotu, jedno zdanie, wyszukiwarka
 * i tablica z ryciną przedmiotu na róży nieba. Bursztyn tylko w słońcu nad tablicą.
 */
export async function LandingCover({ subjectId, contentSubjectId, name, chapters }: LandingCoverProps) {
  const t = await getTranslations("podrecznik");
  const plate = coverPlate(contentSubjectId);
  return (
    <section className="scope-dark relative overflow-hidden rounded-card bg-surface-app text-primary">
      <div className="relative grid gap-10 px-6 pb-24 pt-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center md:px-12 md:pt-14">
        <div className="flex min-w-0 flex-col gap-6">
          <p className="font-body text-label font-bold uppercase tracking-[0.14em] text-secondary">{t("landingEyebrow")}</p>
          <h1 className="font-heading text-[2.75rem] font-extrabold leading-none tracking-[-0.04em] text-primary md:text-display">{name}</h1>
          <p className="max-w-xl font-body text-body-lg text-secondary">{t("landingLead", { count: chapters })}</p>
          <div className="max-w-xl">
            <SearchBox subjectId={subjectId} />
          </div>
        </div>
        <div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-sm md:block">
          <Rycina id="sky-rose" ink="sage" mask="none" className="inset-0 opacity-[0.16]" />
          <div className="absolute inset-[9%] rounded-full border border-border" />
          <span className="absolute left-1/2 top-[9%] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun" />
          <Rycina id={plate} ink="sage" mask="none" priority className="inset-x-[22%] inset-y-[15%] opacity-90" />
        </div>
      </div>
    </section>
  );
}
