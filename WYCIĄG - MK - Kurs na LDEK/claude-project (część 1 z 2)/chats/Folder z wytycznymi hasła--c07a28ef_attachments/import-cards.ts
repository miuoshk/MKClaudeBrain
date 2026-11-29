import { resolve } from "node:path";
import { hasFlag, option } from "./lib/args";
import { readEntryTree } from "./lib/readEntries";
import { entriesAdmin } from "./lib/stagingClient";
import { subjectByFolder } from "./lib/subjects";
import { importSubjectCards } from "../farma/lib/subjectCards";
import { printStep } from "../farma/lib/report";

// Karty haseł do tabeli flashcards. Idą przed hasłami, bo concept_cards ma FK do flashcards.
// Bierze tylko karty wskazane w polu `karty` haseł zatwierdzonych (z --with-drafts: wszystkich).
// Karty nie mają kroku publikacji: po zapisie są od razu widoczne w Fiszkach przedmiotu.
async function main(): Promise<void> {
  const folder = option("--subject");
  if (!folder) throw new Error("Podaj --subject <folder>.");
  const subject = subjectByFolder(folder);
  if (!subject) throw new Error(`Folder ${folder} nie jest w rejestrze haseł.`);
  const directory = resolve("content", folder, "hasla");
  const tree = readEntryTree(directory);
  const withDrafts = hasFlag("--with-drafts");
  const only = new Set<string>();
  for (const entry of tree.entries) {
    const front = entry.frontmatter;
    if (!front) continue;
    if (front.status !== "zatwierdzone" && !withDrafts) continue;
    for (const id of front.karty ?? []) only.add(id);
  }
  const report = await importSubjectCards(hasFlag("--dry-run"), subject.subjectId, directory, {
    only,
    admin: entriesAdmin(hasFlag("--prod")),
  });
  printStep(report);
  if (report.rejected.length > 0) process.exit(1);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
