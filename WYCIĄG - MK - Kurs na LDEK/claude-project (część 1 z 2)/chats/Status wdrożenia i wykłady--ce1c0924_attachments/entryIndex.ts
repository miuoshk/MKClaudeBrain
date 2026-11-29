import { normalizePl } from "../../../features/shared/lib/normalizePl";
import { searchStems } from "../../../features/shared/lib/searchStems";
import { buildCard, type EntryCard } from "./cardBuilder";
import type { PlannedEntry } from "./entryPayload";

/** Wiersz różnicowania z :::roznicowanie{a b} (KONTRAKT §6): cecha, wartość dla a, dla b, „pytają o to”. */
export type DiffRow = { cecha: string; a: string; b: string; exam: boolean };
export type DiffBlock = { a: string; b: string; rows: DiffRow[] };

export type EntryIndexRow = {
  slug: string;
  card: EntryCard | null;
  searchText: string;
  searchTokens: string;
  errors: string[];
  warnings: string[];
};

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());

/** Bloki :::roznicowanie{a="x" b="y"} z tabelą GFM o 3 kolumnach; gwiazdka na końcu cechy = exam. */
export function parseDiffBlocks(md: string): DiffBlock[] {
  const blocks: DiffBlock[] = [];
  const pattern = /:::roznicowanie\{([^}]*)\}\n([\s\S]*?)\n:::/g;
  for (const match of md.matchAll(pattern)) {
    const attrs = match[1] ?? "";
    const a = /\ba="([^"]+)"/.exec(attrs)?.[1];
    const b = /\bb="([^"]+)"/.exec(attrs)?.[1];
    if (!a || !b) continue;
    const lines = (match[2] ?? "").split("\n").filter((line) => line.trim().startsWith("|"));
    const rows = lines.slice(2).map(cells).filter((row) => row.length === 3).map(([cecha = "", va = "", vb = ""]) => ({
      cecha: cecha.replace(/\s*\*$/, ""), a: va, b: vb, exam: /\s\*$/.test(cecha),
    }));
    blocks.push({ a, b, rows });
  }
  return blocks;
}

function headings(md: string): string[] {
  return md.split("\n").filter((line) => /^#{2,3}\s/.test(line)).map((line) => line.replace(/^#+\s*/, ""));
}

/** Karta, tekst i rdzenie wyszukiwania dla każdego hasła z planu importu. */
export function buildEntryIndex(
  entries: PlannedEntry[],
  nameBySlug: ReadonlyMap<string, string>,
): EntryIndexRow[] {
  const activeQuestionIds = new Set(entries.flatMap((entry) => entry.questions.map((row) => row.id)));
  return entries.map((entry) => {
    const result = buildCard({
      md: entry.md,
      pages: entry.pages,
      mainQuestionIds: entry.questions.filter((row) => row.main).map((row) => row.id),
      links: entry.links.map((link) => ({ slug: link.toSlug, relation: link.relation })),
    }, { nameBySlug, activeQuestionIds });
    return {
      slug: entry.slug,
      card: result.card,
      searchText: normalizePl([entry.summary, ...headings(entry.md), ...entry.aliases].join(" ")).trim(),
      searchTokens: searchStems([entry.name, ...entry.aliases, entry.summary].join(" ")).join(" "),
      errors: result.errors,
      warnings: result.warnings,
    };
  });
}
