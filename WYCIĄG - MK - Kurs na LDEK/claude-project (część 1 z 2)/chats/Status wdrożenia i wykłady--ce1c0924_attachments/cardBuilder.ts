/**
 * Karta odpowiedzi hasła (KONTRAKT ZENIT-MD v2, §11), liczona w imporcie z publicznej treści hasła.
 * Czyste funkcje: bez bazy, bez plików. Import zapisuje wynik w concept_entries.card.
 */
export const ONE_LINER_MAX = 220;
export const POINT_MAX = 160;
export const POINTS_MIN = 3;
export const POINTS_MAX = 5;
export const RELATED_MAX = 4;

export type EntryCard = {
  oneLiner: string;
  points: string[];
  chain: string[];
  simpler: string | null;
  pages: string | null;
  sectionNoteSlug: string | null;
  sectionAnchor: string | null;
  checkQuestionId: string | null;
  related: { slug: string; name: string; relation: string }[];
};

export type CardInput = {
  md: string;
  pages: string | null;
  mainQuestionIds: string[];
  links: { slug: string; relation: string }[];
};

export type CardContext = {
  nameBySlug: ReadonlyMap<string, string>;
  activeQuestionIds: ReadonlySet<string>;
};

const plain = (text: string): string => text.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

/** Treść pierwszego calloutu `> [!TYP]` (bez nagłówka), wiersz po wierszu. */
export function calloutLines(md: string, type: string): string[] | null {
  const lines = md.split("\n");
  const start = lines.findIndex((line) => new RegExp(`^>\\s*\\[!${type}\\]`).test(line));
  if (start < 0) return null;
  const body: string[] = [];
  for (let index = start + 1; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    if (!line.startsWith(">")) break;
    body.push(line.replace(/^>\s?/, ""));
  }
  return body;
}

const LIST_ITEM = /^\s*(?:[-*]|\d+[.)])\s+(.*)$/;

function listItems(lines: string[]): string[] {
  return lines.map((line) => LIST_ITEM.exec(line)?.[1]).filter((item): item is string => Boolean(item)).map(plain);
}

/** Pierwsza lista na najwyższym poziomie (poza calloutami i tabelami). */
function firstList(lines: string[]): string[] {
  const out: string[] = [];
  for (const line of lines) {
    const match = /^(?:[-*]|\d+[.)])\s+(.*)$/.exec(line);
    if (match?.[1]) out.push(plain(match[1]));
    else if (out.length > 0 && line.trim() === "") break;
    else if (out.length > 0 && !/^\s+/.test(line)) break;
  }
  return out;
}

function sectionLines(md: string, heading: RegExp): string[] | null {
  const lines = md.split("\n");
  const start = lines.findIndex((line) => /^##\s/.test(line) && heading.test(line));
  if (start < 0) return null;
  const end = lines.findIndex((line, index) => index > start && /^##\s/.test(line));
  return lines.slice(start + 1, end < 0 ? undefined : end);
}

export function pickPoints(md: string): string[] {
  const top = sectionLines(md, /Najważniejsze/i);
  const fromTop = top ? firstList(top) : [];
  const candidates = fromTop.length >= POINTS_MIN ? fromTop : firstList(md.split("\n").filter((line) => !line.startsWith(">")));
  return candidates.filter((point) => point.length <= POINT_MAX).slice(0, POINTS_MAX);
}

export function pickChain(md: string): string[] {
  const body = calloutLines(md, "LANCUCH");
  if (!body) return [];
  const numbered = listItems(body);
  if (numbered.length > 0) return numbered;
  return plain(body.join(" ")).split(/\s*→\s*/).map((step) => step.replace(/\.$/, "").trim()).filter(Boolean);
}

export function buildCard(input: CardInput, context: CardContext): { card: EntryCard | null; errors: string[] } {
  const errors: string[] = [];
  const summary = calloutLines(input.md, "ZAPAMIETAJ");
  const oneLiner = summary ? plain(summary.join(" ")) : "";
  if (!oneLiner) errors.push("karta: brak [!ZAPAMIETAJ]");
  else if (oneLiner.length > ONE_LINER_MAX) errors.push(`karta: [!ZAPAMIETAJ] ma ${oneLiner.length} znaków (maks. ${ONE_LINER_MAX})`);
  const points = pickPoints(input.md);
  if (points.length < POINTS_MIN) errors.push(`karta: ${points.length} punktów do ${POINT_MAX} znaków (min. ${POINTS_MIN})`);
  if (errors.length > 0) return { card: null, errors };
  const analogy = calloutLines(input.md, "ANALOGIA");
  return {
    card: {
      oneLiner,
      points,
      chain: pickChain(input.md),
      simpler: analogy ? plain(analogy.join(" ")) || null : null,
      pages: input.pages,
      sectionNoteSlug: null,
      sectionAnchor: null,
      checkQuestionId: input.mainQuestionIds.find((id) => context.activeQuestionIds.has(id)) ?? null,
      related: input.links
        .filter((link) => context.nameBySlug.has(link.slug))
        .slice(0, RELATED_MAX)
        .map((link) => ({ slug: link.slug, name: context.nameBySlug.get(link.slug)!, relation: link.relation })),
    },
    errors,
  };
}
