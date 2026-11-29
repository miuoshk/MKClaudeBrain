import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import { visibleHubSections } from "@/features/subject-hub/lib/visibleHubSections";
import { subjectSectionPath, type SubjectSection } from "@/features/shared/lib/subjectPaths";

/** Dwie części przedmiotu widoczne dla studenta. Adresy sekcji zostają bez zmian. */
export type SubjectPart = "pytania" | "podrecznik";

/** Narzędzia Podręcznika w kolejności paska: najpierw spis treści, potem wejścia na skróty. */
const PODRECZNIK_TOOLS: SubjectSection[] = ["podrecznik", "notatki", "atlas", "karty"];

export function partOf(section: SubjectSection): SubjectPart {
  return section === "testy" ? "pytania" : "podrecznik";
}

/** Widoczne narzędzia Podręcznika (sekcje bez treści wypadają). */
export function podrecznikTools(hub: HubCounts): SubjectSection[] {
  const visible = new Set(visibleHubSections(hub));
  return PODRECZNIK_TOOLS.filter((section) => visible.has(section));
}

/** Części, które mają treść. Kolejność stała: Pytania, Podręcznik. */
export function visibleParts(hub: HubCounts): SubjectPart[] {
  const parts: SubjectPart[] = [];
  if (visibleHubSections(hub).includes("testy")) parts.push("pytania");
  if (podrecznikTools(hub).length > 0) parts.push("podrecznik");
  return parts;
}

/** Pierwsza sekcja części: Pytania to testy, Podręcznik to pierwsze widoczne narzędzie. */
export function partEntrySection(hub: HubCounts, part: SubjectPart): SubjectSection | null {
  if (part === "pytania") return visibleHubSections(hub).includes("testy") ? "testy" : null;
  return podrecznikTools(hub)[0] ?? null;
}

export function partEntryPath(subjectId: string, hub: HubCounts, part: SubjectPart): string | null {
  const section = partEntrySection(hub, part);
  return section ? subjectSectionPath(subjectId, section) : null;
}

/** Strona przedmiotu: przy jednej części od razu do niej, przy dwóch zostajemy na kartach. */
export function soleEntryPath(subjectId: string, hub: HubCounts): string | null {
  const parts = visibleParts(hub);
  return parts.length === 1 ? partEntryPath(subjectId, hub, parts[0]!) : null;
}
