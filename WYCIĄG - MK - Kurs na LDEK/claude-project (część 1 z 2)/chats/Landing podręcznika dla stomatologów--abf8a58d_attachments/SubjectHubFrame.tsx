import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { BreadcrumbSubjectSegment } from "@/features/subjects/components/BreadcrumbSubjectSegment";
import { SubjectHubTabs } from "@/features/subject-hub/components/SubjectHubTabs";
import { SubjectHubDoors } from "@/features/subject-hub/components/SubjectHubDoors";
import { SubjectPartSwitch } from "@/features/subject-hub/components/SubjectPartSwitch";
import {
  partEntryPath,
  partOf,
  podrecznikTools,
  visibleParts,
} from "@/features/subject-hub/lib/subjectParts";
import { loadHubTileStats } from "@/features/subject-hub/server/loadHubTileStats";
import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import type { SubjectAccess } from "@/features/shared/server/assertSubjectAccess";
import type { SubjectSection } from "@/features/shared/lib/subjectPaths";

type SubjectHubFrameProps = {
  access: SubjectAccess;
  hub: HubCounts;
  section: SubjectSection | null;
  continueTitle?: string | null;
  children?: ReactNode;
};

/**
 * Rama przedmiotu: dwie części, Pytania i Podręcznik (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K1).
 * Bez sekcji: karty obu części. W sekcji: przełącznik części, a w Podręczniku pasek jego narzędzi.
 * Adresy sekcji się nie zmieniają; część wynika z sekcji.
 */
export async function SubjectHubFrame({
  access,
  hub,
  section,
  continueTitle = null,
  children,
}: SubjectHubFrameProps) {
  const t = await getTranslations("subjectHub");
  const subjectId = access.subject.id;
  const parts = visibleParts(hub).map((part) => ({
    part,
    href: partEntryPath(subjectId, hub, part)!,
    label: t(part === "pytania" ? "partQuestions" : "partBook"),
  }));
  const tools = podrecznikTools(hub);
  const part = section ? partOf(section) : null;

  // Jedna kolumna na środku ekranu dla wszystkich zakładek przedmiotu: na szerokim ekranie treść
  // nie przykleja się do lewej krawędzi, a nagłówek, zakładki i tekst mają tę samą lewą krawędź.
  return (
    <div className="mx-auto w-full max-w-[66rem]">
      <BreadcrumbSubjectSegment shortName={access.subject.name} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-title text-primary">{access.subject.name}</h1>
        {part ? <SubjectPartSwitch parts={parts} current={part} label={t("parts")} /> : null}
      </div>
      {section === null ? (
        <SubjectHubDoors
          subjectId={subjectId}
          hub={hub}
          stats={await loadHubTileStats(subjectId, access.contentSubjectId, access.userId)}
          continueTitle={continueTitle}
        />
      ) : (
        <>
          {part === "podrecznik" && tools.length > 1 ? (
            <SubjectHubTabs subjectId={subjectId} sections={tools} current={section} label={t("tools")} t={t} />
          ) : null}
          <div className="mt-6">{children}</div>
        </>
      )}
    </div>
  );
}
