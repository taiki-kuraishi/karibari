import type { ReactNode } from "react";

// Muted supporting text under a CardTitle.
export function CardDescription({ children }: { children: ReactNode }) {
  return <div className="leading-relaxed text-(--ui-muted-foreground)">{children}</div>;
}
