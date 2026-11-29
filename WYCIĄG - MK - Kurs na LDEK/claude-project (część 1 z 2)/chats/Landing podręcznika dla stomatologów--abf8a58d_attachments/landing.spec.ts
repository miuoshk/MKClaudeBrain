import assert from "node:assert/strict";
import test from "node:test";
import {
  answeredMastery,
  chapterNumber,
  chapterStatus,
  matchesFilter,
  pickContinue,
  type LandingChapter,
} from "@/features/podrecznik/lib/landing";

const ch = (over: Partial<LandingChapter>): LandingChapter => ({
  id: "n1", topicId: "t1", num: "01", title: "Rozdział", readingMinutes: 40, weight: 1,
  mastery: [0, 0, 0], readSections: 0, status: "new", ...over,
});

test("status rozdziału z przeczytanych sekcji", () => {
  assert.equal(chapterStatus(0, 9), "new");
  assert.equal(chapterStatus(3, 9), "reading");
  assert.equal(chapterStatus(9, 9), "read");
  assert.equal(chapterStatus(0, 0), "new");
});

test("opanowanie liczy tylko sekcje z odpowiedziami", () => {
  assert.equal(answeredMastery([0, 0]), null);
  assert.equal(answeredMastery([0.4, 0, 0.6]), 0.5);
});

test("filtry spisu treści", () => {
  assert.equal(matchesFilter(ch({ weight: 3 }), "exam"), true);
  assert.equal(matchesFilter(ch({ weight: 2 }), "exam"), false);
  assert.equal(matchesFilter(ch({ mastery: [0.3, 0.4, 0] }), "weak"), true);
  assert.equal(matchesFilter(ch({ mastery: [0, 0, 0] }), "weak"), false, "bez odpowiedzi to nie słabe miejsce");
  assert.equal(matchesFilter(ch({ status: "read" }), "unread"), false);
  assert.equal(matchesFilter(ch({ status: "reading" }), "unread"), true);
});

test("numer rozdziału ma dwie cyfry", () => {
  assert.equal(chapterNumber(0), "01");
  assert.equal(chapterNumber(15), "16");
});

test("czytaj dalej: ostatni nieukończony rozdział i ostatnia sekcja", () => {
  const chapters = [ch({ id: "a", num: "01", status: "read" }), ch({ id: "b", num: "04", topicId: "t4", status: "reading", readingMinutes: 45 })];
  const sections = [
    { noteId: "b", anchor: "s1", title: "Podstawy" }, { noteId: "b", anchor: "s2", title: "Zapalenie dziąseł" }, { noteId: "b", anchor: "s3", title: "Martwicze" },
  ];
  const progress = [
    { noteId: "a", lastSection: null, readSections: ["x"], updatedAt: "2026-11-17T10:00:00Z" },
    { noteId: "b", lastSection: "s2", readSections: ["s1"], updatedAt: "2026-11-16T10:00:00Z" },
  ];
  const next = pickContinue(chapters, progress, sections);
  assert.ok(next);
  assert.equal(next.num, "04");
  assert.equal(next.sectionTitle, "Zapalenie dziąseł");
  assert.equal(next.sectionIndex, 2);
  assert.equal(next.readSections, 1);
  assert.equal(next.minutesLeft, 30);
});

test("czytaj dalej: brak postępu albo same przeczytane rozdziały", () => {
  assert.equal(pickContinue([ch({})], [], []), null);
  const read = [ch({ id: "a", status: "read" })];
  assert.equal(pickContinue(read, [{ noteId: "a", lastSection: null, readSections: [], updatedAt: "2026-11-17" }], []), null);
});
