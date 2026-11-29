import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrzedmiotyError } from "@/features/subjects/components/PrzedmiotyError";
import { SubjectHubFrame } from "@/features/subject-hub/components/SubjectHubFrame";
import { podrecznikTools } from "@/features/subject-hub/lib/subjectParts";
import { ChapterIndex } from "@/features/podrecznik/components/landing/ChapterIndex";
import { LandingCover } from "@/features/podrecznik/components/landing/LandingCover";
import { LandingShortcuts } from "@/features/podrecznik/components/landing/LandingShortcuts";
import { LandingStats } from "@/features/podrecznik/components/landing/LandingStats";
import { LandingToday } from "@/features/podrecznik/components/landing/LandingToday";
import { podrecznikPath } from "@/features/podrecznik/lib/paths";
import { loadPodrecznikLanding } from "@/features/podrecznik/server/loadPodrecznikLanding";
import { loadPodrecznikStart } from "@/features/podrecznik/server/loadPodrecznikStart";
import { createAdminClient } from "@/lib/supabase/admin";
import { requirePodrecznik } from "./gate";

export const metadata: Metadata = { title: "Podręcznik" };

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ subjectId: string }> };

/** Landing Podręcznika (docs/podrecznik/PLAN-PRZEDMIOT-V2.md, K2). */
export default async function PodrecznikPage({ params }: PageProps) {
  const { subjectId } = await params;
  const opened = await requirePodrecznik(subjectId);
  if (opened.status === "blocked") return <div><PrzedmiotyError message={opened.message} /></div>;
  if (opened.status !== "ok") notFound();
  const { access, hub } = opened.gate;
  const [landing, start] = await Promise.all([
    loadPodrecznikLanding(access.contentSubjectId, access.userId),
    loadPodrecznikStart(createAdminClient(), access.contentSubjectId, access.userId),
  ]);
  const id = access.subject.id;
  const questions = hub.ownQuestions + hub.referenceQuestions;

  return (
    <SubjectHubFrame access={access} hub={hub} section="podrecznik" ownTitle>
      <div className="flex flex-col gap-20 pb-10 md:gap-28">
        <div>
          <LandingCover subjectId={id} contentSubjectId={access.contentSubjectId} name={access.subject.name} chapters={landing.chapters.length} />
          <LandingStats
            subjectId={id}
            counts={{ chapters: landing.chapters.length, entries: hub.entries, figures: landing.figures, questions, cards: hub.flashcards, readingMinutes: landing.readingMinutes }}
            continueReading={landing.continueReading}
            firstTopicId={landing.chapters[0]?.topicId ?? null}
          />
        </div>
        {landing.chapters.length > 0 ? <ChapterIndex chapters={landing.chapters} basePath={podrecznikPath(id)} /> : null}
        <LandingShortcuts subjectId={id} tools={podrecznikTools(hub)} counts={{ entries: hub.entries, cards: hub.flashcards, notes: hub.notes }} />
        <LandingToday subjectId={id} frequent={start.frequent} weak={start.weak} questions={questions} />
      </div>
    </SubjectHubFrame>
  );
}
