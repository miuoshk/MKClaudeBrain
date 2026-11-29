/** Czyste funkcje landingu Podręcznika (K2): statusy rozdziałów, „Czytaj dalej”, filtry spisu. */

export type ChapterStatus = "read" | "reading" | "new";

export type LandingChapter = {
  id: string;
  topicId: string;
  num: string;
  title: string;
  readingMinutes: number | null;
  weight: number;
  /** opanowanie sekcji z pytań, 0..1, w kolejności sekcji */
  mastery: number[];
  readSections: number;
  status: ChapterStatus;
};

export type ContinueReading = {
  topicId: string;
  num: string;
  title: string;
  sectionAnchor: string | null;
  sectionTitle: string | null;
  sectionIndex: number;
  sections: number;
  readSections: number;
  minutesLeft: number | null;
};

export type ChapterFilter = "all" | "exam" | "weak" | "unread";

export function chapterStatus(readSections: number, sections: number): ChapterStatus {
  if (sections > 0 && readSections >= sections) return "read";
  return readSections > 0 ? "reading" : "new";
}

/** Średnie opanowanie sekcji, które mają już odpowiedzi; null, gdy żadna nie ma. */
export function answeredMastery(mastery: readonly number[]): number | null {
  const answered = mastery.filter((m) => m > 0);
  return answered.length ? answered.reduce((a, b) => a + b, 0) / answered.length : null;
}

export function matchesFilter(chapter: LandingChapter, filter: ChapterFilter): boolean {
  if (filter === "exam") return chapter.weight >= 3;
  if (filter === "weak") {
    const m = answeredMastery(chapter.mastery);
    return m !== null && m < 0.5;
  }
  if (filter === "unread") return chapter.status !== "read";
  return true;
}

/** Numer rozdziału w spisie: 01, 02… według kolejności wyświetlania. */
export function chapterNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

type Progress = { noteId: string; lastSection: string | null; readSections: string[]; updatedAt: string };
type SectionRef = { noteId: string; anchor: string; title: string };

/**
 * „Czytaj dalej”: ostatnio otwierany rozdział, który nie jest przeczytany do końca.
 * Sekcja do wznowienia to ostatnio czytana; gdy jej nie ma, pierwsza nieprzeczytana.
 */
export function pickContinue(
  chapters: readonly LandingChapter[],
  progress: readonly Progress[],
  sections: readonly SectionRef[],
): ContinueReading | null {
  const sorted = [...progress].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  for (const p of sorted) {
    const chapter = chapters.find((c) => c.id === p.noteId);
    if (!chapter || chapter.status === "read") continue;
    const own = sections.filter((s) => s.noteId === p.noteId);
    const read = new Set(p.readSections);
    const current = own.find((s) => s.anchor === p.lastSection) ?? own.find((s) => !read.has(s.anchor)) ?? own[0] ?? null;
    const index = current ? own.indexOf(current) : 0;
    const left = own.length ? Math.max(0, own.length - read.size) / own.length : 1;
    return {
      topicId: chapter.topicId,
      num: chapter.num,
      title: chapter.title,
      sectionAnchor: current?.anchor ?? null,
      sectionTitle: current?.title ?? null,
      sectionIndex: index + 1,
      sections: own.length,
      readSections: Math.min(read.size, own.length),
      minutesLeft: chapter.readingMinutes ? Math.max(1, Math.round(chapter.readingMinutes * left)) : null,
    };
  }
  return null;
}
