import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  ClipboardList,
  FileDown,
  FileText,
  GraduationCap,
  History,
  Inbox,
  LayoutDashboard,
  TrendingUp,
  Users,
  UsersRound,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type AdminBadgeKey = "pendingReports" | "newDiscussions24h" | "podrecznikReports" | "mapReviews";

export type AdminBadgeValues = Partial<Record<AdminBadgeKey, number>>;

export type BadgeTone = "gold" | "sage" | "neutral";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Dodatkowe ścieżki, na których kafel jest aktywny (podstrony sekcji pod innym adresem). */
  matches?: readonly string[];
  /** Plakietka = suma tych liczników. */
  badgeKeys?: readonly AdminBadgeKey[];
  badgeTone?: BadgeTone;
  badgeTitle?: string;
};

export type NavGroup = { label: string; items: readonly NavItem[] };

export type SectionTab = { href: string; label: string; badgeKey?: AdminBadgeKey; exact?: boolean };

/** Zakładki sekcji zwiniętych w jeden kafel. Klucz = href kafla w pasku. */
export const ADMIN_SECTION_TABS: Readonly<Record<string, readonly SectionTab[]>> = {
  "/admin/podrecznik": [
    { href: "/admin/podrecznik", label: "Przegląd", exact: true },
    { href: "/admin/podrecznik/rozdzialy", label: "Rozdziały" },
    { href: "/admin/lustro", label: "Lustro haseł" },
    { href: "/admin/podrecznik/ryciny", label: "Ryciny" },
    { href: "/admin/podrecznik/schematy", label: "Schematy" },
    { href: "/admin/podrecznik/wyszukiwanie", label: "Wyszukiwanie" },
  ],
  "/admin/bledy": [
    { href: "/admin/bledy", label: "Pytania", badgeKey: "pendingReports" },
    { href: "/admin/podrecznik/zgloszenia", label: "Podręcznik", badgeKey: "podrecznikReports" },
    { href: "/admin/mapa", label: "Mapa", badgeKey: "mapReviews" },
    { href: "/admin/dyskusje", label: "Dyskusje", badgeKey: "newDiscussions24h" },
  ],
};

const tabPaths = (key: string) => (ADMIN_SECTION_TABS[key] ?? []).map((t) => t.href);

/** Nawigacja w grupach. Wspólna z okruszkami (AdminTopBar) i zakładkami sekcji (AdminSectionTabs). */
export const ADMIN_NAV: readonly NavGroup[] = [
  {
    label: "Analityka",
    items: [
      { href: "/admin", label: "Przegląd", icon: LayoutDashboard },
      { href: "/admin/odbiorcy", label: "Odbiorcy", icon: UsersRound },
      { href: "/admin/retencja", label: "Wzrost i retencja", icon: TrendingUp },
      { href: "/admin/nauka", label: "Nauka", icon: GraduationCap },
      { href: "/admin/przychod", label: "Przychód", icon: Wallet },
    ],
  },
  {
    label: "Treści",
    items: [
      { href: "/admin/pytania", label: "Bank pytań", icon: FileText },
      { href: "/admin/jakosc", label: "Jakość pytań", icon: BarChart3 },
      { href: "/admin/historia-pytan", label: "Historia zmian", icon: History },
      { href: "/admin/cem", label: "Arkusze CEM", icon: ClipboardList },
      { href: "/admin/podrecznik", label: "Podręcznik", icon: BookOpen, matches: tabPaths("/admin/podrecznik") },
    ],
  },
  {
    label: "Zarządzanie",
    items: [
      {
        href: "/admin/bledy",
        label: "Skrzynka",
        icon: Inbox,
        matches: tabPaths("/admin/bledy"),
        badgeKeys: ["pendingReports", "podrecznikReports", "mapReviews", "newDiscussions24h"],
        badgeTone: "gold",
        badgeTitle: "Otwarte zgłoszenia i nowe dyskusje",
      },
      { href: "/admin/uzytkownicy", label: "Konta", icon: Users },
      { href: "/admin/testy", label: "Eksport DOCX", icon: FileDown },
    ],
  },
] as const;

export const ADMIN_NAV_ITEMS: readonly NavItem[] = ADMIN_NAV.flatMap((g) => g.items);

/** Ikona zapasowa dla nieznanych ścieżek (okruszki). */
export const ADMIN_FALLBACK_ICON: LucideIcon = AlertTriangle;

function prefixMatches(prefix: string, pathname: string): boolean {
  if (prefix === "/admin") return pathname === "/admin";
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/** Długość najdłuższego pasującego prefiksu kafla (0 = brak). */
function matchLength(item: NavItem, pathname: string): number {
  let best = 0;
  for (const p of [item.href, ...(item.matches ?? [])]) {
    if (prefixMatches(p, pathname) && p.length > best) best = p.length;
  }
  return best;
}

/** Aktywny kafel: wygrywa najdłuższe dopasowanie, więc /admin/podrecznik/zgloszenia trafia do Skrzynki. */
export function findActiveNavItem(pathname: string): { item: NavItem; group: string } | null {
  let found: { item: NavItem; group: string; len: number } | null = null;
  for (const group of ADMIN_NAV) {
    for (const item of group.items) {
      const len = matchLength(item, pathname);
      if (len > 0 && (!found || len > found.len)) found = { item, group: group.label, len };
    }
  }
  return found ? { item: found.item, group: found.group } : null;
}

export function isAdminNavActive(href: string, pathname: string): boolean {
  return findActiveNavItem(pathname)?.item.href === href;
}

/** Aktywna zakładka w sekcji: dokładne dopasowanie dla `exact`, inaczej najdłuższy prefiks. */
export function findActiveTab(tabs: readonly SectionTab[], pathname: string): SectionTab | null {
  let found: SectionTab | null = null;
  for (const tab of tabs) {
    const hit = tab.exact ? pathname === tab.href : prefixMatches(tab.href, pathname);
    if (hit && (!found || tab.href.length > found.href.length)) found = tab;
  }
  return found;
}

export function sumBadges(keys: readonly AdminBadgeKey[] | undefined, badges: AdminBadgeValues | undefined): number {
  if (!keys || !badges) return 0;
  return keys.reduce((acc, k) => acc + (badges[k] ?? 0), 0);
}
