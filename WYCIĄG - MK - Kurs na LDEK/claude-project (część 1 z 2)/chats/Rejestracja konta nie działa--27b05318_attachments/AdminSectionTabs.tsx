"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  ADMIN_SECTION_TABS,
  findActiveNavItem,
  findActiveTab,
  type AdminBadgeValues,
} from "@/features/admin/lib/adminNav";

/** Zakładki sekcji zwiniętych w jeden kafel paska (Podręcznik, Skrzynka). Poza nimi nic nie renderuje. */
export function AdminSectionTabs({ badges }: { badges?: AdminBadgeValues }) {
  const pathname = usePathname() ?? "/admin";
  const section = findActiveNavItem(pathname)?.item;
  const tabs = section ? ADMIN_SECTION_TABS[section.href] : undefined;
  if (!section || !tabs) return null;
  const active = findActiveTab(tabs, pathname);

  return (
    <nav
      aria-label={`${section.label}: zakładki`}
      className="mb-6 flex flex-wrap items-center gap-1 rounded-card border border-border bg-surface-card p-1 sm:w-fit sm:rounded-btn"
    >
      {tabs.map((tab) => {
        const isActive = tab.href === active?.href;
        const count = tab.badgeKey ? badges?.[tab.badgeKey] ?? 0 : 0;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            prefetch={false}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-btn px-3 py-1.5 text-small font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              isActive
                ? "bg-surface-raised text-primary after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-pill after:bg-here"
                : "text-secondary hover:bg-surface-card-hover hover:text-primary",
            )}
          >
            {tab.label}
            {count > 0 ? (
              <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-action-subtle/15 px-1.5 text-label tabular-nums text-here-fg">
                {count > 99 ? "99+" : count}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
