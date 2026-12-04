import type { ReactNode } from "react";

// The destructive alert, the only kind the auth screens show.
export function Alert({
  children,
  icon,
  title,
}: {
  children: ReactNode;
  icon: ReactNode;
  title: string;
}) {
  return (
    <div
      className="relative grid w-full grid-cols-[auto_1fr] gap-0.5 gap-x-2 rounded-lg border bg-card px-2.5 py-2 text-left text-sm text-destructive *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4"
      role="alert"
    >
      {icon}
      <div className="col-start-2 font-medium">{title}</div>
      <div className="text-sm text-balance text-destructive/90 md:text-pretty">{children}</div>
    </div>
  );
}
