/**
 * Rycina okładki Podręcznika dla przedmiotu (plik z public/img/ryciny bez rozszerzenia).
 * Klucz to id przedmiotu z treścią (`contentSubjectId`); LDEK i LDEW dzielą ryciny.
 */
const COVERS: Record<string, string> = {
  periodontologia: "perio-przyzebie-przekroj",
  "choroby-sluzowki": "sluz-jezyk",
  "stomatologia-zachowawcza": "zach-prochnica-stozki",
  endodoncja: "stoma-zab-przekroj",
  "chirurgia-stomatologiczna": "chir-kleszcze",
  protetyka: "prot-artykulator",
  "stomatologia-dziecieca": "pedo-luk-mleczny",
  ortodoncja: "stoma-zwarcie-przod",
  farmakologia: "pharma-opium-poppy",
};

const FALLBACK = "stoma-zab-przekroj";

export function coverPlate(contentSubjectId: string): string {
  const key = contentSubjectId.replace(/^(ldew|ldek|stoma)-/, "");
  return COVERS[key] ?? FALLBACK;
}
