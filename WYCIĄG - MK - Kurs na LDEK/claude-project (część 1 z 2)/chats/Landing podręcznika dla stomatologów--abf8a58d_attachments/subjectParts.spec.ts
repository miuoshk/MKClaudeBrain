import assert from "node:assert/strict";
import test from "node:test";
import type { HubCounts } from "@/features/subject-hub/server/loadSubjectHub";
import {
  partEntryPath,
  partOf,
  podrecznikTools,
  soleEntryPath,
  visibleParts,
} from "@/features/subject-hub/lib/subjectParts";

const empty: HubCounts = {
  notes: 0, flashcards: 0, drugs: 0, targets: 0, blocks: 0, organs: 0,
  ownQuestions: 0, referenceQuestions: 0, entries: 0, chapters: 0, podrecznik: false, hasHub: false,
};

const perio: HubCounts = { ...empty, ownQuestions: 383, referenceQuestions: 266, entries: 528, chapters: 16, flashcards: 664, podrecznik: true, hasHub: true };
const farma: HubCounts = { ...empty, ownQuestions: 2000, notes: 18, flashcards: 1388, drugs: 1488, targets: 491, hasHub: true };
const onlyQuestions: HubCounts = { ...empty, ownQuestions: 40 };
const onlyCards: HubCounts = { ...empty, flashcards: 30, hasHub: true };

test("testy należą do Pytań, reszta do Podręcznika", () => {
  assert.equal(partOf("testy"), "pytania");
  for (const s of ["podrecznik", "notatki", "atlas", "karty"] as const) assert.equal(partOf(s), "podrecznik");
});

test("narzędzia Podręcznika: spis treści pierwszy, potem notatki, atlas, karty", () => {
  assert.deepEqual(podrecznikTools(perio), ["podrecznik", "atlas", "karty"]);
  assert.deepEqual(podrecznikTools(farma), ["notatki", "atlas", "karty"]);
  assert.deepEqual(podrecznikTools(onlyQuestions), []);
});

test("części mają stałą kolejność i pomijają puste", () => {
  assert.deepEqual(visibleParts(perio), ["pytania", "podrecznik"]);
  assert.deepEqual(visibleParts(onlyQuestions), ["pytania"]);
  assert.deepEqual(visibleParts(onlyCards), ["podrecznik"]);
  assert.deepEqual(visibleParts(empty), []);
});

test("wejście w część prowadzi do jej pierwszej sekcji", () => {
  assert.equal(partEntryPath("ldew-periodontologia", perio, "podrecznik"), "/przedmioty/ldew-periodontologia/podrecznik");
  assert.equal(partEntryPath("farmakologia", farma, "podrecznik"), "/przedmioty/farmakologia/notatki");
  assert.equal(partEntryPath("farmakologia", farma, "pytania"), "/przedmioty/farmakologia/testy");
  assert.equal(partEntryPath("x", onlyCards, "pytania"), null);
});

test("jedna część: strona przedmiotu przekierowuje, dwie: zostaje", () => {
  assert.equal(soleEntryPath("x", onlyQuestions), "/przedmioty/x/testy");
  assert.equal(soleEntryPath("x", onlyCards), "/przedmioty/x/karty");
  assert.equal(soleEntryPath("x", perio), null);
  assert.equal(soleEntryPath("x", empty), null);
});
