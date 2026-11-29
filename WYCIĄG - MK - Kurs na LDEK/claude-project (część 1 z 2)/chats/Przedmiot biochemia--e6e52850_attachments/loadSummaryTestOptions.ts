"use server";

import { createClient } from "@/lib/supabase/server";
import { normalizeTrack, type StudyTrack } from "@/features/access/lib/studyAccess";
import { filterTopicsForTrack } from "@/lib/content/topicTrackVisibility";
import { isVirtualThemeTopicId } from "@/lib/content/virtualThemeTopics";
import { isFinalExamTopicId } from "@/lib/content/finalExamTopics";
import { getTopicDisplaySubjectIds } from "@/features/session/server/sharedSubjects";
import { isSourceFilterLive, isSourceFilterLiveSubject } from "@/lib/products";
import type { SourceFilterCounts } from "@/features/session/lib/sourceFilter";

export type SummaryTestTopic = {
  id: string;
  name: string;
  counts: SourceFilterCounts;
};

export type SummaryTestOptions = {
  topics: SummaryTestTopic[];
  /** Liczniki całego przedmiotu. */
  counts: SourceFilterCounts;
  /** Filtr źródła działa dla tego przedmiotu. */
  sourceUi: boolean;
};

type TopicRow = {
  id: string;
  name: string | null;
  question_count: number | null;
  question_count_ref?: number | null;
  tracks: string[] | null;
};

/** Tematy i liczniki pytań do „Nowego testu” na ekranie podsumowania. */
export async function loadSummaryTestOptions(
  subjectId: string,
): Promise<SummaryTestOptions | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: subject } = await supabase
    .from("subjects")
    .select("track, product")
    .eq("id", subjectId)
    .maybeSingle();
  if (!subject) return null;

  const sourceUi =
    isSourceFilterLive(subject.product as string | null) ||
    isSourceFilterLiveSubject(subjectId);
  const columns = sourceUi
    ? "id, name, question_count, question_count_ref, tracks, display_order"
    : "id, name, question_count, tracks, display_order";
  const { data: rows, error } = await supabase
    .from("topics")
    .select(columns)
    .eq("is_inbox", false)
    .in("subject_id", getTopicDisplaySubjectIds(subjectId))
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[loadSummaryTestOptions] topics", error.message);
    return null;
  }

  const track = normalizeTrack(subject.track as string) as StudyTrack;
  const topics = filterTopicsForTrack((rows ?? []) as unknown as TopicRow[], track)
    .filter((row) => !isVirtualThemeTopicId(row.id) && !isFinalExamTopicId(row.id))
    .map((row) => {
      const all = Math.max(0, row.question_count ?? 0);
      const reference = sourceUi
        ? Math.min(all, Math.max(0, row.question_count_ref ?? 0))
        : 0;
      return {
        id: row.id,
        name: row.name ?? row.id,
        counts: { all, reference, own: all - reference },
      };
    })
    .filter((topic) => topic.counts.all > 0);

  const counts = topics.reduce<SourceFilterCounts>(
    (sum, topic) => ({
      all: sum.all + topic.counts.all,
      reference: sum.reference + topic.counts.reference,
      own: sum.own + topic.counts.own,
    }),
    { all: 0, reference: 0, own: 0 },
  );

  return { topics, counts, sourceUi };
}
