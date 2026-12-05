import { Card } from "@/components/card";

import { SignInBody } from "./sign-in-body";
import { SignInHeader } from "./sign-in-header";

export function SignInPage() {
  return (
    <main className="w-full max-w-100">
      <Card>
        <SignInHeader />
        <SignInBody />
      </Card>
    </main>
  );
}
