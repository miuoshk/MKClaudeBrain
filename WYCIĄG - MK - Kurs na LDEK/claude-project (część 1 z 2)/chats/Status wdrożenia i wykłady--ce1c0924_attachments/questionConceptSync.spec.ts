import assert from "node:assert/strict";
import test from "node:test";
import { planQuestionConceptSync } from "@/features/admin/lib/questionConceptSync";

const existing = [
  { conceptId: "topic-1", conceptSource: "topic-bootstrap" },
  { conceptId: "manual-1", conceptSource: "manual" },
  { conceptId: "entry-1", conceptSource: "entry" },
  { conceptId: "entry-2", conceptSource: "entry" },
];

test("hasła nigdy nie trafiają do toDelete", () => {
  const plan = planQuestionConceptSync(existing, ["topic-1"]);
  assert.deepEqual(plan.toDelete.sort(), ["manual-1", "topic-1"]);
  assert.ok(!plan.toDelete.includes("entry-1"));
  assert.ok(!plan.toDelete.includes("entry-2"));
});

test("pusta lista zaznaczeń nie usuwa haseł i niczego nie wstawia", () => {
  const plan = planQuestionConceptSync(existing, []);
  assert.deepEqual(plan.toDelete.sort(), ["manual-1", "topic-1"]);
  assert.deepEqual(plan.toInsert, []);
});

test("wagi 1/n liczone tylko z pojęć nie-hasłowych", () => {
  const plan = planQuestionConceptSync(existing, ["topic-1", "sub-1", "entry-1"]);
  assert.deepEqual(plan.toInsert, [
    { conceptId: "topic-1", weight: 0.5 },
    { conceptId: "sub-1", weight: 0.5 },
  ]);
});

test("duplikaty w zaznaczeniu liczone raz", () => {
  const plan = planQuestionConceptSync([], ["a", "a", "b"]);
  assert.deepEqual(plan.toInsert.map((row) => row.conceptId), ["a", "b"]);
  assert.equal(plan.toInsert[0]?.weight, 0.5);
});

test("pytanie bez haseł zachowuje dotychczasowe zachowanie", () => {
  const plan = planQuestionConceptSync([{ conceptId: "topic-1", conceptSource: "topic-bootstrap" }], ["topic-2"]);
  assert.deepEqual(plan.toDelete, ["topic-1"]);
  assert.deepEqual(plan.toInsert, [{ conceptId: "topic-2", weight: 1 }]);
});
