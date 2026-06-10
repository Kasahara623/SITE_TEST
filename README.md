# ソレキア株式会社 コーポレートサイト（リニューアル）

Figmaドラフト「solekia_index_β」を基にした Astro 製コーポレートサイトです。
構成・運用ルールは社内資料「HP開発環境」に準拠しています。

## セットアップ（初回のみ）

```bash
npm install        # 必要な部品（パッケージ）のインストール
```

microCMS 連携を有効にする場合は `.env.example` をコピーして `.env` を作成し、
APIキーを設定してください（`.env` は GitHub に公開されません）。

## コマンド

| コマンド | 説明 |
| --- | --- |
| `npm run dev` | 開発サーバー起動 → http://localhost:4321/ |
| `npm run build` | 本番ビルド → `dist/` フォルダが生成される |
| `npm run preview` | ビルド結果をローカルで確認 |

## ディレクトリ構成

```
public/assets/images/   画像（そのままのパスで配信される）
src/
  styles/global.css     全体基調（フォント・色調のCSS変数 = デザインシステム）
  layouts/BaseLayout.astro  共通HTML骨格（head・ヘッダー・フッター）
  components/           各セクション（スタイルは各ファイル内の <style> に記載）
  lib/microcms.js       microCMS クライアント（環境変数ベース）
  pages/index.astro     トップページ
_legacy/                Astro移行前の静的HTML版（参考用）
```

## CSSルール（Work-04）

- 全体のページ基調（フォント、サイズ、色調）は `src/styles/global.css` に記載
- 色は `global.css` の `:root` に定義した CSS変数（`--color-primary` など）を必ず使う
- ページ・コンポーネント固有のスタイルは各 `.astro` 内の `<style>` タグに記載
  （Astro の Scoped CSS により他ページとの名前衝突は自動ガードされる）
