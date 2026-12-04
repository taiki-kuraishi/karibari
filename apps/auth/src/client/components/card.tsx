import type { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-(--ui-radius) border bg-(--ui-background) py-6 text-(length:--ui-font-size) shadow-(--ui-shadow)">
      {children}
    </div>
  );
}

export function CardHeader({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-1.5 px-6">{children}</div>;
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <div className="font-heading text-xl font-medium">{children}</div>;
}

export function CardDescription({ children }: { children: ReactNode }) {
  return <div className="leading-relaxed text-(--ui-muted-foreground)">{children}</div>;
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-3 px-6">{children}</div>;
}

export function CardFooter({ children }: { children: ReactNode }) {
  return (
    <div
      className="-mb-6 flex flex-col gap-2.5 border-t bg-(--ui-muted) px-6 py-4"
      data-slot="card-footer"
    >
      {children}
    </div>
  );
}
