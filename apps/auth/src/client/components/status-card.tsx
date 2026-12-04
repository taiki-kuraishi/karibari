import type { ReactNode } from "react";

import { Link } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";

import { primaryButtonClass } from "@/components/button-class";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";

// The card the error and 404 screens share: a state mark, the message, its code, and a way back.
export function StatusCard({
  code,
  description,
  hint,
  icon,
  title,
}: {
  code: string;
  description: string;
  hint?: string;
  icon: ReactNode;
  title: string;
}) {
  return (
    <main className="w-full max-w-110">
      <Card>
        <CardHeader>
          <span className="mb-1.5 flex size-9 items-center justify-center rounded-md border bg-secondary text-primary [&_svg]:size-4.5">
            {icon}
          </span>
          <CardTitle>
            <h1>{title}</h1>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className="inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-border px-2 py-0.5 font-mono text-xs font-medium whitespace-nowrap text-muted-foreground">
            {code}
          </span>
          {hint !== undefined && (
            <p className="text-muted-foreground text-xs leading-relaxed">{hint}</p>
          )}
          <Button className={`${primaryButtonClass} w-full`} render={<Link to="/sign-in" />}>
            ログイン画面へ
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
