import { LoaderCircle } from "lucide-react";

export function Spinner() {
  return <LoaderCircle aria-label="Loading" className="size-4 animate-spin" role="status" />;
}
