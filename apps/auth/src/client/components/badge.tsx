import type { ReactNode } from "react";

export function Badge({ children, mono = false }: { children: ReactNode; mono?: boolean }) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-(--ui-radius) border bg-(--ui-muted) px-2 py-0.5 text-xs font-medium text-(--ui-muted-foreground) ${mono ? "font-mono" : ""}`}
    >
      {children}
    </span>
  );
}
