/** Gdzie w rozdziałach stoją ryciny i algorytmy (K4): id dyrektywy → rozdział i sekcja. */

export type DirectiveRef = { id: string; noteId: string; anchor: string | null };

const SECTION_OPEN = /^::::sekcja\{#([a-z0-9-]+)/;
const SECTION_CLOSE = /^::::\s*$/;

/** Wystąpienia `::<nazwa>{id="…"}` w md z kotwicą sekcji; każde id raz, w kolejności. */
export function directiveRefs(md: string, noteId: string, name: "rycina" | "algorytm"): DirectiveRef[] {
  const re = new RegExp(`::${name}\\{id="([^"]+)"`, "g");
  const seen = new Set<string>();
  const out: DirectiveRef[] = [];
  let anchor: string | null = null;
  for (const line of md.split("\n")) {
    const open = SECTION_OPEN.exec(line);
    if (open) anchor = open[1]!;
    else if (SECTION_CLOSE.test(line)) anchor = null;
    for (const m of line.matchAll(re)) {
      const id = m[1]!;
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({ id, noteId, anchor });
    }
  }
  return out;
}

/** Liczba końcowych odpowiedzi drzewa decyzji (liście). */
export function leafCount(node: unknown): number {
  if (!node || typeof node !== "object") return 0;
  if ("a" in node) return 1;
  const opts = (node as { opts?: { next: unknown }[] }).opts ?? [];
  return opts.reduce((sum, o) => sum + leafCount(o.next), 0);
}
