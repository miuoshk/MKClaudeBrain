// Narzędzie sesyjne (nie commitować): pola wyliczane dla rozdziałów v2 i notatek farmakologii.
// Użycie: npx tsx scripts/podrecznik/.tmp-fields.ts <plik.md> ... | --farm
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { buildPayload } from "./lib/chapter/payload";
import { readNotes } from "../farma/lib/noteRows";

const md5 = (s: string) => createHash("md5").update(s).digest("hex");
const out: unknown[] = [];
if (process.argv.includes("--farm")) {
  for (const { row } of readNotes()) {
    out.push({ kind: "farm", id: row.id, md5: md5(row.md), md: row.md, content_hash: row.content_hash, word_count: row.word_count, toc: row.toc, version: row.version });
  }
} else {
  for (const file of process.argv.slice(2)) {
    const md = readFileSync(file, "utf8");
    const p = buildPayload(md, { solverScore: null, displayOrder: 0 });
    out.push({
      kind: "chapter", file, id: p.id, md5: md5(md), content_hash: p.content_hash, word_count: p.word_count,
      reading_minutes: p.reading_minutes, version: p.version, essence_md: p.essence_md, toc: p.toc,
      sections: (p.sections as { anchor: string }[]).map((s) => s.anchor),
    });
  }
}
process.stdout.write(JSON.stringify(out));
