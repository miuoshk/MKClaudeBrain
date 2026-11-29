import assert from "node:assert/strict";
import test from "node:test";
import { partLinks } from "@/features/podrecznik/lib/partLinks";

const subjects = {
  "ldew-stomatologia-zachowawcza": { id: "ldew-stomatologia-zachowawcza", name: "Stomatologia zachowawcza", chapters: 23 },
  "ldew-endodoncja": { id: "ldew-endodoncja", name: "Endodoncja", chapters: 24 },
  "ldek-orzecznictwo": { id: "ldek-orzecznictwo", name: "Orzecznictwo", chapters: 0 },
};

test("część z dwoma przedmiotami daje link do każdego z rozdziałami", () => {
  const links = partLinks({ subjectIds: ["ldew-stomatologia-zachowawcza", "ldew-endodoncja"] }, subjects);
  assert.deepEqual(links.map((s) => s.id), ["ldew-stomatologia-zachowawcza", "ldew-endodoncja"]);
});

test("część bez rozdziałów nie ma linku", () => {
  assert.deepEqual(partLinks({ subjectIds: ["ldek-orzecznictwo"] }, subjects), []);
  assert.deepEqual(partLinks({ subjectIds: ["nieznany"] }, subjects), []);
});
