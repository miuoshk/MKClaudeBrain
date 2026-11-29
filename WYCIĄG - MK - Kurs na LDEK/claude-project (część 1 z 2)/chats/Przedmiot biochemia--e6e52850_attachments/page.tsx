"use client";

import { SummaryHero } from "@/features/session/components/SummaryHero";
import { SummaryAnswerStrip } from "@/features/session/components/SummaryAnswerStrip";
import { SummaryTopicBreakdown } from "@/features/session/components/SummaryTopicBreakdown";
import { SummaryInsightsCard, SummaryReadinessCard } from "@/features/session/components/SummarySideCards";
import { SummaryNextSteps } from "@/features/session/components/SummaryActions";
import type { SessionSummaryData } from "@/features/session/summaryTypes";

const wrong = new Set([0, 1, 3, 4, 5, 6, 7, 9]);
const answers = Array.from({ length: 10 }, (_, i) => ({
  questionId: `q${i}`,
  questionText: `Barbiturany (np. amytal) w mitochondriach, pytanie ${i + 1}:`,
  topicName: "Bioenergetyka, łańcuch oddechowy i wolne rodniki",
  selectedOptionId: wrong.has(i) ? "b" : "a",
  correctOptionId: "a",
  selectedOptionText: wrong.has(i) ? "Odpowiedź B" : "Odpowiedź A",
  correctOptionText: "Odpowiedź A",
  isCorrect: !wrong.has(i),
  confidence: null,
  timeSpentSeconds: 2,
}));

const summary: SessionSummaryData = {
  sessionId: "11111111-1111-4111-8111-111111111111",
  subjectName: "Biochemia",
  subjectShortName: "BCH",
  mode: "inteligentna",
  totalQuestions: 10,
  correctAnswers: 2,
  accuracy: 0.2,
  durationSeconds: 22,
  avgTimePerQuestion: 1,
  xpEarned: 0,
  longestStreak: 2,
  previousAccuracy: 0.2,
  previousTotalQuestions: 10,
  answers,
  topicBreakdown: [{ topicName: "Bioenergetyka, łańcuch oddechowy i wolne rodniki", correct: 2, total: 10, accuracy: 0.2 }],
  newXpTotal: 0,
  newStreak: 2,
  previousStreakDays: 1,
  newQuestionsCount: 10,
  reviewCount: 0,
  achievementUnlocked: null,
  subjectId: "lek-biochemia",
  topicId: "bch-08",
  strengthenedConcepts: [
    { conceptId: "a", label: "Łańcuch oddechowy (łańcuch transportu elektronów)", attempts: 1, correct: 1 },
    { conceptId: "b", label: "Reaktywne formy tlenu (RFT, ROS)", attempts: 1, correct: 1 },
    { conceptId: "c", label: "Stosunek P/O: ATP z NADH i FADH₂", attempts: 1, correct: 1 },
    { conceptId: "d", label: "Rozprzężenie fosforylacji oksydacyjnej", attempts: 4, correct: 0, questionIds: ["q0"] },
    { conceptId: "e", label: "Kompleks IV: oksydaza cytochromowa", attempts: 2, correct: 0, questionIds: ["q1"] },
    { conceptId: "f", label: "Cyjanek jako inhibitor oksydazy cytochromowej", attempts: 1, correct: 0, questionIds: ["q3"] },
    { conceptId: "g", label: "Utlenianie biologiczne: wodór z substratów trafia na tlen", attempts: 1, correct: 0, questionIds: ["q4"] },
    { conceptId: "h", label: "2,4-Dinitrofenol (DNP)", attempts: 5, correct: 1, questionIds: ["q5"] },
  ],
  sessionInsights: {
    accuracy: 0.2, avgTimeSeconds: 1, fastestQuestion: null, slowestQuestion: null, topicAccuracy: [],
    leechesHit: [], retrievabilityGain: 0, masteryDelta: [], nextSessionFocus: null, fatigueWarning: null,
    calibrationTip: "Wydajesz się pewny, ale 66.7% „na pewno” było błędnych",
  },
  examReadiness: { score: 30, verdict: "", weakestTopics: [], estimatedReadyDate: null, dailyRecommendation: 25, subjectScore: 12 },
  subjectReadinessBefore: null,
};

export default function Page() {
  return (
    <div className="min-h-screen bg-surface-app px-4 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl space-y-6 pb-16 md:space-y-8">
        <SummaryHero summary={summary} />
        <SummaryAnswerStrip summary={summary} />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="min-w-0"><SummaryTopicBreakdown summary={summary} /></div>
          <div className="space-y-4">
            <SummaryReadinessCard summary={summary} pending={false} />
            <SummaryInsightsCard summary={summary} loading={false} />
          </div>
        </div>
        <SummaryNextSteps summary={summary} />
      </div>
    </div>
  );
}
