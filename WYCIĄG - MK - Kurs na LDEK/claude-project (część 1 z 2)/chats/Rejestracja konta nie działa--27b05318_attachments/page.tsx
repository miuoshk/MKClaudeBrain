import Link from "next/link";
import { ArrowRight, BookOpen, Columns2, Flag, ImageIcon, Search, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { requireAdminPage } from "@/features/admin/server/adminAuth";
import { loadAdminSidebarBadges } from "@/features/admin/server/loadAdminSidebarBadges";
import { loadChapterStatuses } from "@/features/admin/server/loadPodrecznikReview";
import { loadFigureList } from "@/features/admin/server/loadPodrecznikFigures";

export const dynamic = "force-dynamic";

type Tile = { href: string; label: string; icon: LucideIcon; text: string; stat?: string };

function settled<T>(res: PromiseSettledResult<T>, tag: string): T | null {
  if (res.status === "fulfilled") return res.value;
  console.error(`[admin/podrecznik] ${tag}`, res.reason);
  return null;
}

export default async function AdminPodrecznikHubPage() {
  await requireAdminPage();
  const [chaptersRes, figuresRes, badgesRes] = await Promise.allSettled([
    loadChapterStatuses(),
    loadFigureList({ page: 0 }),
    loadAdminSidebarBadges(),
  ]);
  const chapters = settled(chaptersRes, "rozdziały");
  const figures = settled(figuresRes, "ryciny");
  const badges = settled(badgesRes, "zgłoszenia");

  const published = chapters?.filter((c) => c.status === "published").length ?? 0;
  const waiting = chapters ? chapters.length - published : 0;
  const openReports = badges?.podrecznikReports ?? 0;

  const tiles: Tile[] = [
    {
      href: "/admin/podrecznik/rozdzialy",
      label: "Rozdziały",
      icon: BookOpen,
      text: "Etapy rozdziałów od szkicu do publikacji. Tu akceptujesz rozdział.",
      stat: chapters ? `${published} opublikowanych · ${waiting} w toku` : undefined,
    },
    {
      href: "/admin/lustro",
      label: "Lustro haseł",
      icon: Columns2,
      text: "W każdym temacie hasła bez pytań i pytania bez hasła.",
    },
    {
      href: "/admin/podrecznik/ryciny",
      label: "Ryciny",
      icon: ImageIcon,
      text: "Lista rycin i etykieciarka pinezek.",
      stat: figures ? `${figures.total} rycin` : undefined,
    },
    {
      href: "/admin/podrecznik/schematy",
      label: "Schematy",
      icon: Workflow,
      text: "Schematy z wykładów gotowe do wklejenia w rozdział albo hasło.",
    },
    {
      href: "/admin/podrecznik/wyszukiwanie",
      label: "Wyszukiwanie",
      icon: Search,
      text: "Czego studenci szukają i czego nie znajdują.",
    },
  ];

  return (
    <div>
      <h1 className="text-title text-primary">Podręcznik</h1>
      <p className="mt-3 font-body text-body-md text-secondary">
        Wszystko, co dotyczy podręcznika i haseł, w jednym miejscu.
      </p>

      <Link
        href="/admin/podrecznik/zgloszenia"
        className="mt-6 flex items-center justify-between gap-3 rounded-card border border-border bg-surface-card p-4 transition-colors hover:bg-surface-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        <span className="flex items-center gap-3 font-body text-body text-primary">
          <Flag className="size-5 text-muted" aria-hidden />
          {openReports > 0
            ? `Otwarte zgłoszenia w podręczniku: ${openReports}`
            : "Brak otwartych zgłoszeń w podręczniku"}
        </span>
        <span className="flex items-center gap-1 font-body text-small text-secondary">
          Skrzynka
          <ArrowRight className="size-4" aria-hidden />
        </span>
      </Link>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((tile) => (
          <li key={tile.href}>
            <Link
              href={tile.href}
              className="flex h-full flex-col gap-2 rounded-card border border-border bg-surface-card p-5 transition-colors hover:bg-surface-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span className="flex items-center gap-2 text-heading-sm text-primary">
                <tile.icon className="size-5 text-muted" aria-hidden />
                {tile.label}
              </span>
              <span className="font-body text-body-sm text-secondary">{tile.text}</span>
              {tile.stat ? (
                <span className="mt-auto pt-2 font-body text-small tabular-nums text-primary">{tile.stat}</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
