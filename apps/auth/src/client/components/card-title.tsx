import type { ReactNode } from "react";

// A Card's heading text.
export function CardTitle({ children }: { children: ReactNode }) {
  return <div className="font-heading text-xl font-medium">{children}</div>;
}
