import { test } from "node:test";
import assert from "node:assert/strict";
import { pickShellForTrack } from "./resolveSessionShellSubjectId";

const anatomiaShells = [
  { id: "stoma-anatomia", track: "stomatologia" },
  { id: "lek-anatomia", track: "lekarski" },
];

test("pickShellForTrack: repozytorium treści → powłoka kierunku użytkownika", () => {
  assert.equal(pickShellForTrack("anatomia", anatomiaShells, "stomatologia"), "stoma-anatomia");
  assert.equal(pickShellForTrack("anatomia", anatomiaShells, "lekarski"), "lek-anatomia");
});

test("pickShellForTrack: repozytorium będące własną powłoką (LDEW) zostaje", () => {
  const shells = [
    { id: "ldew-endodoncja", track: "stomatologia" },
    { id: "ldek-endodoncja", track: "stomatologia" },
  ];
  assert.equal(pickShellForTrack("ldew-endodoncja", shells, "stomatologia"), "ldew-endodoncja");
});

test("pickShellForTrack: brak powłoki dla kierunku → bez zmian", () => {
  assert.equal(pickShellForTrack("anatomia", [], "stomatologia"), "anatomia");
});
