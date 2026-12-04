import type { ReactNode } from "react";

// Every auth screen draws the same card, so its parts carry fixed classes instead of taking `className`.
// `data-slot` stays: the card's `has-data-[slot=…]` classes select on it.
export function Card({ children }: { children: ReactNode }) {
  return (
    <div
      className="group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground shadow-lg ring-1 ring-foreground/10 [--card-spacing:--spacing(6)] has-data-[slot=card-footer]:pb-0"
      data-slot="card"
    >
      {children}
    </div>
  );
}

export function CardHeader({ children }: { children: ReactNode }) {
  return (
    <div
      className="grid auto-rows-min items-start gap-1.5 rounded-t-xl px-(--card-spacing) has-data-[slot=card-description]:grid-rows-[auto_auto]"
      data-slot="card-header"
    >
      {children}
    </div>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return (
    <div className="font-heading text-xl font-medium" data-slot="card-title">
      {children}
    </div>
  );
}

export function CardDescription({ children }: { children: ReactNode }) {
  return (
    <div className="text-sm leading-relaxed text-muted-foreground" data-slot="card-description">
      {children}
    </div>
  );
}

export function CardContent({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 px-(--card-spacing)" data-slot="card-content">
      {children}
    </div>
  );
}
