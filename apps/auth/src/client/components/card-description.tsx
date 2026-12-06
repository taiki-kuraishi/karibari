import type { ReactNode } from "react";

export function CardDescription({ children }: { children: ReactNode }) {
  return <div className="leading-relaxed text-(--ui-muted-foreground)">{children}</div>;
}
