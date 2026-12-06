import type { ReactNode } from "react";

// The top section of a Card, holding its title and description.
export function CardHeader({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-1.5 px-6">{children}</div>;
}
