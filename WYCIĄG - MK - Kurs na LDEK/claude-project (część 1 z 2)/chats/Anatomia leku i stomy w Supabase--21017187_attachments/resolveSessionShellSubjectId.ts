import type { SupabaseClient } from "@supabase/supabase-js";
import type { StudyTrack } from "@/features/access/lib/studyAccess";
import { getTrackShellsForContentSubject } from "@/features/shared/server/subjectScope";

type ShellRow = { id: string; track: string | null };

/**
 * Wybór powłoki dla sesji, której przedmiot wyliczono z tematu pytania.
 * Tematy wspólnych przedmiotów należą do repozytorium treści (np. `anatomia`),
 * a statystyki i plan liczą się po powłoce (`stoma-anatomia`, `lek-anatomia`).
 * Gdy repozytorium jest też własną powłoką (LDEW), zostaje bez zmian.
 */
export function pickShellForTrack(
  contentSubjectId: string,
  shells: readonly ShellRow[],
  viewerTrack: StudyTrack,
): string {
  if (shells.some((s) => s.id === contentSubjectId)) return contentSubjectId;
  return shells.find((s) => s.track === viewerTrack)?.id ?? contentSubjectId;
}

export async function resolveSessionShellSubjectId(
  supabase: SupabaseClient,
  subjectId: string | null | undefined,
  viewerTrack: StudyTrack,
): Promise<string | null | undefined> {
  if (!subjectId) return subjectId;
  const shellIds = getTrackShellsForContentSubject(subjectId);
  if (shellIds.includes(subjectId)) return subjectId;

  const { data, error } = await supabase
    .from("subjects")
    .select("id, track")
    .in("id", shellIds);
  if (error) {
    console.error("[resolveSessionShellSubjectId]", error.message);
    return subjectId;
  }
  return pickShellForTrack(subjectId, (data ?? []) as ShellRow[], viewerTrack);
}
