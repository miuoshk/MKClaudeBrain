import fs from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { applyTheme, theme } from "./theme";

// Przedmiot v2 (docs/podrecznik/PLAN-PRZEDMIOT-V2.md): zrzuty całej długości strony przedmiotu, landingu
// Podręcznika i Pytań. Aplikacja przewija się w <main id="tresc">, więc zwykły fullPage łapie tylko ekran;
// tu zdejmujemy ograniczenie wysokości kontenerów przed zrzutem. Pomiary a11y robi audit.spec.ts.

function subjects(): Record<string, string> {
  const file = "e2e-out/.auth/subjects.json";
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
}

const hasAuth = Boolean(process.env.E2E_EMAIL && process.env.E2E_PASSWORD);

async function longShot(page: Page, name: string) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    for (const el of [document.documentElement, document.body, ...document.querySelectorAll<HTMLElement>("body *")]) {
      const style = getComputedStyle(el);
      if (style.overflowY === "auto" || style.overflowY === "scroll" || style.height === "100vh" || el.id === "tresc") {
        el.style.overflow = "visible";
        el.style.height = "auto";
        el.style.maxHeight = "none";
      }
    }
  });
  const dir = `e2e-out/zrzuty/${theme}/${test.info().project.name}`;
  fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: `${dir}/v2-${name}.png`, fullPage: true, animations: "disabled" });
}

for (const [name, part, suffix] of [
  ["przedmiot", "base", ""],
  ["podrecznik", "podrecznik", "/podrecznik"],
  ["pytania", "base", "/testy"],
] as const) {
  test(`v2: ${name} w całej długości`, async ({ page }, info) => {
    test.skip(!hasAuth, "brak konta testowego");
    test.skip(info.project.name === "tablet", "telefon i komputer wystarczą");
    const id = subjects()[part];
    test.skip(!id, "konto bota nie ma takiego przedmiotu");
    await applyTheme(page, info);
    const res = await page.goto(`/przedmioty/${id}${suffix}`, { waitUntil: "load" });
    expect(res?.ok(), "strona się otwiera").toBeTruthy();
    await page.locator("h1").first().waitFor();
    await longShot(page, name);
  });
}
