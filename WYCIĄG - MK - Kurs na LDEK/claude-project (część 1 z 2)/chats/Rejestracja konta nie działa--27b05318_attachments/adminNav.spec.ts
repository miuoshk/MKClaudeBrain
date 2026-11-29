import assert from "node:assert/strict";
import test from "node:test";
import {
  ADMIN_NAV_ITEMS,
  ADMIN_SECTION_TABS,
  findActiveNavItem,
  findActiveTab,
  sumBadges,
} from "@/features/admin/lib/adminNav";

const active = (path: string) => findActiveNavItem(path)?.item.label ?? null;

test("pasek ma 13 kafli i żadnej zdublowanej ścieżki", () => {
  assert.equal(ADMIN_NAV_ITEMS.length, 13);
  const hrefs = ADMIN_NAV_ITEMS.map((i) => i.href);
  assert.equal(new Set(hrefs).size, hrefs.length);
});

test("podstrony podręcznika zapalają kafel Podręcznik", () => {
  for (const path of [
    "/admin/podrecznik",
    "/admin/podrecznik/rozdzialy",
    "/admin/podrecznik/rozdzialy/abc/roznice",
    "/admin/podrecznik/ryciny/bch-01-x",
    "/admin/podrecznik/schematy",
    "/admin/podrecznik/wyszukiwanie",
    "/admin/lustro",
  ]) {
    assert.equal(active(path), "Podręcznik", path);
  }
});

test("zgłoszenia podręcznika, mapa i dyskusje trafiają do Skrzynki, nie do Podręcznika", () => {
  for (const path of ["/admin/bledy", "/admin/podrecznik/zgloszenia", "/admin/mapa", "/admin/dyskusje"]) {
    assert.equal(active(path), "Skrzynka", path);
  }
});

test("Przegląd tylko na samym /admin, reszta po swoich prefiksach", () => {
  assert.equal(active("/admin"), "Przegląd");
  assert.equal(active("/admin/odbiorcy"), "Odbiorcy");
  assert.equal(active("/admin/pytania"), "Bank pytań");
  assert.equal(active("/admin/testy/notatki/x"), "Eksport DOCX");
  assert.equal(active("/admin/nieznane"), null);
});

test("zakładki: przegląd podręcznika tylko dokładnie, podstrony po najdłuższym prefiksie", () => {
  const tabs = ADMIN_SECTION_TABS["/admin/podrecznik"];
  assert.equal(findActiveTab(tabs, "/admin/podrecznik")?.label, "Przegląd");
  assert.equal(findActiveTab(tabs, "/admin/podrecznik/rozdzialy/abc")?.label, "Rozdziały");
  assert.equal(findActiveTab(tabs, "/admin/lustro")?.label, "Lustro haseł");
  const inbox = ADMIN_SECTION_TABS["/admin/bledy"];
  assert.equal(findActiveTab(inbox, "/admin/podrecznik/zgloszenia")?.label, "Podręcznik");
  assert.equal(findActiveTab(inbox, "/admin/mapa")?.label, "Mapa");
});

test("plakietka Skrzynki sumuje wszystkie cztery źródła", () => {
  const inbox = ADMIN_NAV_ITEMS.find((i) => i.label === "Skrzynka");
  const total = sumBadges(inbox?.badgeKeys, {
    pendingReports: 3,
    podrecznikReports: 2,
    mapReviews: 1,
    newDiscussions24h: 4,
  });
  assert.equal(total, 10);
  assert.equal(sumBadges(inbox?.badgeKeys, undefined), 0);
});
