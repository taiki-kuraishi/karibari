import { CardContent } from "@/components/card-content";
import { Spinner } from "@/components/spinner";

export function ConsentVerifying() {
  return (
    <CardContent>
      <div className="flex items-center gap-2 py-4">
        <Spinner />
        <p className="text-muted-foreground text-sm leading-relaxed">確認しています…</p>
      </div>
    </CardContent>
  );
}
