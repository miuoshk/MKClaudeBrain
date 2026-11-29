import type { LdekPart } from "@/features/shared/lib/ldekParts";

export type PartSubject = { id: string; name: string; chapters: number };

/**
 * Dokąd prowadzi karta części na mapie podręcznika: tylko przedmioty z opublikowanymi rozdziałami.
 * Pusta lista = część bez rozdziałów (karta bez linku: przedmiot spoza produktu konta kończył się
 * ekranem „Ten rok jest zablokowany”). Dwa przedmioty = dwa linki, bo wcześniej karta prowadziła tylko
 * do pierwszego, a rozdziały drugiego (endodoncja, choroby błony śluzowej) były z mapy nieosiągalne.
 */
export function partLinks(part: Pick<LdekPart, "subjectIds">, subjects: Record<string, PartSubject>): PartSubject[] {
  return part.subjectIds.flatMap((id) => {
    const subject = subjects[id];
    return subject && subject.chapters > 0 ? [subject] : [];
  });
}
