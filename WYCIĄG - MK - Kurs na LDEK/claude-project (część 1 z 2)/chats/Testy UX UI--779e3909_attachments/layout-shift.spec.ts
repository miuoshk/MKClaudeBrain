import { expect, test } from "@playwright/test";
import { applyTheme } from "./theme";

// Przeskoki układu przy wejściu na stronę (CLS). Na telefonie menu boczne renderowane po stronie serwera
// odsuwało treść o 260 px do hydratacji; po niej treść skakała w lewo (CLS 0,3–1,0 na każdej stronie).
// Mierzymy od pierwszego bajtu odpowiedzi, a nie po „load”, bo przeskok następuje przy hydratacji.
const PATHS = ["/pulpit", "/przedmioty", "/statystyki"];
const LIMIT = 0.1; // próg „dobry” z Core Web Vitals

for (const path of PATHS) {
  test(`CLS ${path}`, async ({ page }, info) => {
    test.skip(!process.env.E2E_EMAIL, "brak konta testowego (E2E_EMAIL, E2E_PASSWORD)");
    await applyTheme(page, info);
    await page.addInitScript(() => {
      const w = window as unknown as { __cls: number };
      w.__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
          if (!entry.hadRecentInput) w.__cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(path, { waitUntil: "load" });
    await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});
    await page.waitForTimeout(1_000);
    const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
    expect(cls, `CLS na ${path}`).toBeLessThan(LIMIT);
  });
}
