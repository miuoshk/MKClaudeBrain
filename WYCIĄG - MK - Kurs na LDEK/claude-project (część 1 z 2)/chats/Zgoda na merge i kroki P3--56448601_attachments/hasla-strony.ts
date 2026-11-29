// P3 krok 1: strony w hasłach (README obok).
// - „## Źródła”: każda pozycja zapisana tak, jak student już ją widzi (bookReference z warstwy wyświetlania:
//   bez stron, rozdziałów, rycin); pozycje, które renderer chowa w całości (odsyłacze do naszych rozdziałów),
//   zostają bez zmian.
// - nagłówki ##–####: końcowy „(s. N)” usunięty.
// Użycie: npx tsx scripts/podrecznik/latki/hasla-strony.ts   (wszystkie content/*/hasla; raport na stdout)
import { globSync, readFileSync, writeFileSync } from "node:fs";
import { bookReference } from "../../../features/shared/lib/studentText";

const HEADING_PAGE = /\s*\(s\.\s*[^()]*\d[^()]*\)\s*$/;
let files = 0, headings = 0, sources = 0;
for (const file of globSync("content/*/hasla/**/*.md")) {
  if (file.split("/").some((p) => p.startsWith("_"))) continue;
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  let inSources = false, inFm = false, changed = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i === 0 && line === "---") { inFm = true; continue; }
    if (inFm) { if (line === "---") inFm = false; continue; }
    if (/^##\s/.test(line)) inSources = /^##\s+Źródła\s*$/.test(line);
    if (/^#{2,4}\s/.test(line) && HEADING_PAGE.test(line)) {
      lines[i] = line.replace(HEADING_PAGE, ""); headings++; changed = true; continue;
    }
    if (inSources && /^\s*[-*+]\s+\S/.test(line)) {
      const ref = bookReference(line);
      if (!ref) continue;
      const bullet = line.match(/^\s*[-*+]\s+/)![0];
      const next = bullet + ref;
      if (next !== line && !/\*\*|__/.test(line)) { lines[i] = next; sources++; changed = true; }
    }
  }
  if (changed) { writeFileSync(file, lines.join("\n")); files++; }
}
console.log(JSON.stringify({ files, headings, sources }));
