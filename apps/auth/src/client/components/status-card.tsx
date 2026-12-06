import type { ReactNode } from "react";

import { Link } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";

import { Badge } from "@/components/badge";
import { Card } from "@/components/card";
import { CardContent } from "@/components/card-content";
import { CardDescription } from "@/components/card-description";
import { CardHeader } from "@/components/card-header";
import { CardTitle } from "@/components/card-title";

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
          <Badge mono>{code}</Badge>
          {hint !== undefined && (
            <p className="text-muted-foreground text-xs leading-relaxed">{hint}</p>
          )}
          <Button className="w-full" data-variant="solid" render={<Link to="/sign-in" />}>
            ログイン画面へ
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
