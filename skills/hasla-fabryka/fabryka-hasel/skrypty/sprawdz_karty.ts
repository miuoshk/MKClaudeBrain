// Sprawdzarka kart na prawdziwym kodzie aplikacji. Uruchamiaj z katalogu głównego repo:
//   npx tsx <ścieżka>/sprawdz_karty.ts <plik.karty.jsonl> [kolejne pliki]
// Wymaga repo Kurs na LDEK (importuje features/flashcards/lib/matchAnswer.ts przez alias "@/").
// Bez repo użyj: python3 fabryka.py karty <katalog>  (wierny port tej samej logiki).
import { readFileSync } from "node:fs";
import { matchAnswer } from "@/features/flashcards/lib/matchAnswer";

const TYPY = new Set(["formatka", "lek", "wymien", "lancuch", "porownanie"]);
let bad = 0, n = 0;
for (const f of process.argv.slice(2)) {
  for (const line of readFileSync(f, "utf8").split("\n")) {
    if (!line.trim()) continue;
    const c = JSON.parse(line); n++;
    const errs: string[] = [];
    if (!TYPY.has(c.typ)) errs.push("typ");
    if (!["B", ""].includes(c.czestosc)) errs.push("czestosc");
    if (c.przod.length < 5 || c.przod.length > 600) errs.push("długość przodu");
    if (c.tyl.length < 1 || c.tyl.length > 12) errs.push("liczba punktów tyłu");
    if (c.kluczowe.length < 1 || c.kluczowe.length > 16) errs.push("liczba grup");
    const r = matchAnswer(c.tyl.join("\n"), c.przod, c.kluczowe);
    const miss = r.groups.filter((g) => !g.matched).map((g) => JSON.stringify(c.kluczowe[g.index]));
    const front = r.groups.filter((g) => g.inFront).map((g) => JSON.stringify(c.kluczowe[g.index]));
    if (miss.length) errs.push("grupa nie trafia w tył: " + miss.join(" "));
    if (front.length) errs.push("grupa występuje w przodzie: " + front.join(" "));
    if (matchAnswer("nie wiem", c.przod, c.kluczowe).hits > 0) errs.push("odpowiedź „nie wiem” zalicza grupę");
    if (errs.length) { bad++; console.log("BŁĄD", c.id, "|", errs.join(" | ")); }
  }
}
console.log(`kart ${n}, z błędami ${bad}`);
process.exit(bad ? 1 : 0);
