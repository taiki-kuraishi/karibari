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
      className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 rounded-(--ui-radius) border border-(--ui-destructive)/30 bg-(--ui-destructive)/5 px-3 py-2.5 text-(--ui-destructive) [&>svg]:row-span-2 [&>svg]:mt-0.5 [&>svg]:size-4"
      role="alert"
    >
      {icon}
      <div className="font-medium">{title}</div>
      <div className="text-(--ui-destructive)/90">{children}</div>
    </div>
  );
}
