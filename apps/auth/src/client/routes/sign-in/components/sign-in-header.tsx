import { CardDescription, CardHeader, CardTitle } from "@/components/card";

import { useSignInDisplay } from "../hooks/use-sign-in-display";

export function SignInHeader() {
  const { appName, isOAuthFlow, isPreloginTransportError, isVerified, showExpiredNotice } =
    useSignInDisplay();

  return (
    <CardHeader>
      {isVerified && isOAuthFlow && (
        <span className="mb-1.5 inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent bg-secondary px-2 py-0.5 text-xs font-medium whitespace-nowrap text-secondary-foreground">
          外部アプリからのログイン
        </span>
      )}
      <CardTitle>
        {isVerified && isOAuthFlow ? (
          <h1>
            {appName} に<br />
            karibari でログイン
          </h1>
        ) : (
          <h1>ログイン</h1>
        )}
      </CardTitle>
      <CardDescription>
        {showExpiredNotice &&
          "このログイン要求の有効期限が切れました。お手数ですが、アプリケーションからもう一度ログインしてください。"}
        {!showExpiredNotice &&
          isPreloginTransportError &&
          "リクエストを処理できませんでした。時間をおいて再度お試しください。"}
        {!showExpiredNotice &&
          !isPreloginTransportError &&
          "GitHub アカウントでログインしてください。"}
        {isVerified && isOAuthFlow && (
          <>
            <br />
            確認のあと {appName} に戻ります。
          </>
        )}
      </CardDescription>
    </CardHeader>
  );
}
