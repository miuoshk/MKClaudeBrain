import assert from "node:assert/strict";
import test from "node:test";
import { directiveRefs, leafCount } from "@/features/podrecznik/lib/chapterRefs";

const md = [
  "::rycina{id=\"intro-1\"}",
  "::::sekcja{#podstawy waga=2}",
  "Tekst",
  "::rycina{id=\"a-1\"} i ::rycina{id=\"a-2\"}",
  "::algorytm{id=\"perio-stadium\"}",
  "::::",
  "::::sekcja{#leczenie waga=3}",
  "::rycina{id=\"a-1\"}",
  "::rycina{id=\"b-1\"}",
  "::::",
].join("\n");

test("ryciny z kotwicą sekcji, każda raz", () => {
  assert.deepEqual(directiveRefs(md, "n1", "rycina"), [
    { id: "intro-1", noteId: "n1", anchor: null },
    { id: "a-1", noteId: "n1", anchor: "podstawy" },
    { id: "a-2", noteId: "n1", anchor: "podstawy" },
    { id: "b-1", noteId: "n1", anchor: "leczenie" },
  ]);
});

test("algorytmy osobno od rycin", () => {
  assert.deepEqual(directiveRefs(md, "n1", "algorytm"), [{ id: "perio-stadium", noteId: "n1", anchor: "podstawy" }]);
});

test("liście drzewa decyzji", () => {
  const tree = { q: "CAL", opts: [{ l: "1–2", next: { a: "I" } }, { l: "3–4", next: { q: "Kość", opts: [{ l: "<15%", next: { a: "II" } }, { l: "≥15%", next: { a: "III" } }] } }] };
  assert.equal(leafCount(tree), 3);
  assert.equal(leafCount({ a: "x" }), 1);
  assert.equal(leafCount(null), 0);
});
