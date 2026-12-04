import { Button } from "@ui-sdk/react/button";
import { CircleAlert } from "lucide-react";

import { Alert } from "@/components/alert";
import { primaryButtonClass } from "@/components/button-class";
import { CardContent } from "@/components/card";
import { Spinner } from "@/components/spinner";

import { useSignInDisplay } from "../hooks/use-sign-in-display";
import { useSignInPage } from "../hooks/use-sign-in-page";

export function SignInBody() {
  const {
    callbackURL,
    isLoggedIn,
    isOAuthFlow,
    isSignatureInvalid,
    isVerified,
    oauthError,
    showCancelled,
    showSignInButton,
  } = useSignInDisplay();
  const { requestError, signIn, signInPending } = useSignInPage();

  return (
    <CardContent>
      {showCancelled && (
        <Alert icon={<CircleAlert />} title="ログインがキャンセルされました">
          もう一度お試しください。
        </Alert>
      )}
      {requestError !== undefined && (
        <Alert icon={<CircleAlert />} title="ログインに失敗しました">
          {requestError}
        </Alert>
      )}
      {showSignInButton && (
        <Button
          className={`${primaryButtonClass} w-full`}
          disabled={signInPending}
          onClick={signIn}
        >
          {signInPending ? (
            <>
              <Spinner />
              ログインしています…
            </>
          ) : (
            "GitHub でログイン"
          )}
        </Button>
      )}
      {signInPending && isOAuthFlow && (
        <p className="text-muted-foreground text-xs leading-relaxed">
          GitHub の認証画面に移動します。このままお待ちください。
        </p>
      )}
      {!signInPending &&
        !isSignatureInvalid &&
        (isVerified && isOAuthFlow ? (
          <p className="text-muted-foreground text-xs leading-relaxed">
            許可する権限は、次の画面で確認できます。
          </p>
        ) : (
          <p className="text-muted-foreground text-xs leading-relaxed">
            karibari は GitHub のパスワードを受け取りません。
          </p>
        ))}
      {isLoggedIn && !isOAuthFlow && callbackURL === null && oauthError === null && (
        <p className="text-muted-foreground text-xs leading-relaxed">ログイン済みです。</p>
      )}
    </CardContent>
  );
}
