import type { ReactNode } from "react";

// The bordered panel that frames each auth screen.
export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-(--ui-radius) border bg-(--ui-background) py-6 text-(length:--ui-font-size) shadow-(--ui-shadow)">
      {children}
    </div>
  );
}
