import type { ReactNode } from "react";

/** Zwinięte „Szczegóły techniczne” pod opisem strony: ścieżki w repo, komendy, nazwy tabel. */
export function TechDetails({ children }: { children: ReactNode }) {
  return (
    <details className="mt-2 max-w-3xl font-body text-body-sm text-muted">
      <summary className="w-fit cursor-pointer rounded-btn py-1 text-secondary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring">
        Szczegóły techniczne
      </summary>
      <div className="mt-1">{children}</div>
    </details>
  );
}
