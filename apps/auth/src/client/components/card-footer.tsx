import type { ReactNode } from "react";

// The bordered bottom strip of a Card, for its actions.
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
