import type { ReactNode } from "react";

// A Card's main body.
export function CardContent({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-3 px-6">{children}</div>;
}
