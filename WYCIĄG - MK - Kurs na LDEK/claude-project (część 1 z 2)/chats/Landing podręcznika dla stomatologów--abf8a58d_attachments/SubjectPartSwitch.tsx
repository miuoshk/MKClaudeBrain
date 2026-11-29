import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SubjectPart } from "@/features/subject-hub/lib/subjectParts";

type PartLink = { part: SubjectPart; href: string; label: string };

type SubjectPartSwitchProps = {
  parts: PartLink[];
  current: SubjectPart;
  label: string;
};

/**
 * Przełącznik Pytania / Podręcznik. Aktywna część ma bursztynową kropkę („tu jesteś”),
 * jedyne użycie bursztynu w nagłówku przedmiotu.
 */
export function SubjectPartSwitch({ parts, current, label }: SubjectPartSwitchProps) {
  if (parts.length < 2) return null;
  return (
    <nav aria-label={label} className="flex shrink-0 gap-1 rounded-full bg-surface-raised p-1">
      {parts.map(({ part, href, label: text }) => {
        const active = part === current;
        return (
          <Link
            key={part}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-body text-sm transition duration-200 ease-out",
              active
                ? "bg-surface-card font-bold text-primary shadow-sm"
                : "font-semibold text-secondary hover:text-primary",
            )}
          >
            {active ? <span aria-hidden className="size-1.5 rounded-full bg-here" /> : null}
            {text}
          </Link>
        );
      })}
    </nav>
  );
}
