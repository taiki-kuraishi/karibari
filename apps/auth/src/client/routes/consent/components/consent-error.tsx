import { TriangleAlert } from "lucide-react";

import { Alert } from "@/components/alert";

export function ConsentError({ isTransportError }: { isTransportError: boolean }) {
  if (isTransportError) {
    return (
      <Alert icon={<TriangleAlert />} title="リクエストを処理できませんでした">
        時間をおいて再度お試しください。アプリケーションからやり直すこともできます。
      </Alert>
    );
  }

  return (
    <Alert icon={<TriangleAlert />} title="リクエストを処理できません">
      このログイン要求の有効期限が切れました。お手数ですが、アプリケーションからもう一度ログインしてください。
    </Alert>
  );
}
