import { Card, CardDescription, CardHeader, CardTitle } from "@/components/card";

import { useConsentDisplay } from "../hooks/use-consent-display";
import { ConsentError } from "./consent-error";
import { ConsentVerified } from "./consent-verified";
import { ConsentVerifying } from "./consent-verifying";

export function ConsentPage() {
  const { isPreloginTransportError, isVerified, isVerifying } = useConsentDisplay();

  return (
    <main className="w-full max-w-130">
      <Card>
        <CardHeader>
          <CardTitle>
            <h1>アクセスの許可</h1>
          </CardTitle>
          <CardDescription>
            以下のアプリケーションが、あなたのアカウントへのアクセスを求めています。
          </CardDescription>
        </CardHeader>
        {isVerifying && <ConsentVerifying />}
        {!isVerifying && !isVerified && (
          <ConsentError isTransportError={isPreloginTransportError} />
        )}
        {!isVerifying && isVerified && <ConsentVerified />}
      </Card>
    </main>
  );
}
