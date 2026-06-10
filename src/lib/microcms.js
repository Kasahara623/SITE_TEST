// microCMS クライアント（ヘッドレスCMS連携）
// 環境変数が未設定の場合は null を返し、各ページは静的フォールバックを表示する。
// APIキーは .env に隔離し GitHub には公開しない（HP開発環境ルール）。
import { createClient } from 'microcms-js-sdk';

const serviceDomain = import.meta.env.MICROCMS_SERVICE_DOMAIN;
const apiKey = import.meta.env.MICROCMS_API_KEY;

export const microcms =
  serviceDomain && apiKey ? createClient({ serviceDomain, apiKey }) : null;
