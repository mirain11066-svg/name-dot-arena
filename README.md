# ネームドットアリーナ

名前を入力して召喚するドット絵カードバトル／コレクションゲーム。
Muse で開発しているゲームの公開版です。

**遊ぶ:** https://mirain11066-svg.github.io/name-dot-arena/

## 構成

| 部分 | 置き場所 | 役割 |
| --- | --- | --- |
| 画面 | GitHub Pages（このリポジトリ） | ゲーム本体。`main` へ push するたび自動で再公開 |
| 保存・オンライン対戦 | Cloudflare（任意） | Workers + D1 + R2 + Workers AI（`cloudflare/`、手順は `cloudflare/README.md`）。`public/config.js` の `apiBase` に Worker のURLを設定。Render 等の `server-standalone/` でも可 |
| カード絵・音声 | 同リポジトリの `art-0` / `art-1` ブランチ＋無料CDN jsDelivr | 約1.7GBあるため Pages サイトには入れず、別置きで読み込みます（下記） |

サーバー未接続の間も、ブラウザ内保存（localStorage）で
ひとりで対戦まで遊べます。オンライン対戦（だれかと）と
端末をまたいだ保存にはサーバーが必要です。

## GitHub Pages の有効化（初回だけ）

Muse の GitHub 連携にはワークフローファイルを書き込む権限が無いため、
自動公開ワークフローだけ手動で1回設置してください:

1. このリポジトリで **Add file → Create new file**
2. ファイル名に `.github/workflows/pages.yml` と入力
3. `docs/pages-workflow.yml` の中身をそのまま貼り付けてコミット
4. **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする

これで公開され、以後は `main` へ push するたび自動で再公開されます。
初回実行時にカード絵も自動で用意されます（下記）。

## サーバーの組み込み（Cloudflare 推奨）

オンライン対戦・ランク・スコアアタックランキング・オリジナル
カードの正規登録は、Cloudflare Workers + D1 + R2 + Workers AI
で動かせます。手順は [`cloudflare/README.md`](cloudflare/README.md)
（アカウント作成 → `wrangler login` → D1/R2 作成 → デプロイ →
`public/config.js` の `apiBase` に Worker URL）。
秘密情報は GitHub に入れず、`wrangler secret put` で
Cloudflare 側だけに置きます。個人セーブは端末ごとに1つで、
共有されるのは正規カード・箱の割当・オンライン対戦・
スコアランキングだけです。

Render 等の無料サーバー（`server-standalone/`）でも同じ
アクションが動きます:

1. [Render](https://render.com) で **New → Blueprint** からこのリポジトリを選ぶ
   （`render.yaml` / `Dockerfile` 済み。Fly.io・Koyeb 等でも同じ Dockerfile で動きます）
2. 発行されたURL（例 `https://name-dot-arena.onrender.com`）を
   `public/config.js` の `apiBase` に書いてコミット
3. Pages が再公開され、保存とオンライン対戦がサーバー側になります

注意:

- Render 無料枠はディスクが揮発性で、再起動・再デプロイでセーブが消えます。
  永続化したい場合はボリュームのあるホストで `DATA_DIR` をその場所に設定してください。
- ブラウザからのアクセスはこの Pages のオリジンだけに制限されています（CORS）。
  ただしプレイヤーごとのログインは無く、URLを知る人は同じセーブを共有します
  （Muse 版の共有スペースと同じ仕様）。オンライン対戦のプレイヤーは端末ごとに区別されます。
  サーバーに環境変数 `NDA_API_TOKEN` を設定し、`public/config.js` の `apiToken` に
  同じ値を入れると、トークン無しの呼び出しを拒否できます。
- AIによる名前の意図読み・オリジナルカードのAIデザインは
  Muse 版だけの機能です。公開版では固定キャラはそのまま、
  オリジナル名は決定論的ジェネレータで生成されます。
- カードのイラストは公開版でも本物の生成イラストです。未登録名の
  オリジナル召喚では、まず「オリジナルイラスト箱」に入れてある厳選
  オリジナルイラストから名前・属性・種族に合う未使用の1枚を取り出して
  その名前に固定します（一度使った絵は別の名前に流用されません）。
  箱に合う絵が無い時だけ生成に進み、優先順位は
  無料画像生成サービス Pollinations（各ユーザーの端末から直接呼び出し、サーバー1IPに集中させません）→
  Cloudflare Workers AI FLUX（サーバー環境変数 `CF_ACCOUNT_ID` と
  `CF_API_TOKEN` を設定した場合のみ。無料枠は1日約170枚目安。
  トークンはサーバー側だけに置き、GitHubやクライアントには出しません）→
  AI Horde（匿名キー可。`AI_HORDE_API_KEY` 設定で優先度アップ）→ Hugging Face Inference（サーバー環境変数 `HF_API_TOKEN` 設定時のみ、無料クレジットの緊急用）です。
  完全にできて読み込み終わるまでカードは出てきません
  （仮イラストは出ません）。

## カード絵について（別置き）

イラスト・音声ファイルは合計約1.7GB・約12,500ファイルあり、
GitHub Pages の上限（1GB）を超えるため、Pages サイトには入れず
別置きにしています:

- 置き場所はこのリポジトリの `art-0` / `art-1` ブランチ
  （各約0.85GB・約6,200ファイル）。配信は無料CDN jsDelivr で、
  `public/config.js` の `artBase` がそのURLを指しています
  （`%s` が振り分け番号 0 / 1 に置き換わります）。
- `art-0` / `art-1` ブランチは Pages ワークフローの art ジョブが
  自動で作ります。`art-pack.json` に書かれた絵パック（tar 2本）を
  ダウンロードし、SHA-256 を確認してから各ブランチへ push します。
  すでに最新のパックが入っていれば何もしません。
- 絵パックのURLは一時リンク（最大48時間）です。期限切れで art
  ジョブが失敗した場合は、Muse 側でパックを再発行して
  `art-pack.json` を更新し、ワークフローを再実行してください
  （Pages 本体の公開は art ジョブの成否に影響されません）。
- 新しいカードが増えたら、Muse 側で絵パックを作り直して
  `art-pack.json` を更新すれば、次回実行で絵も最新になります。

## ローカルで動かす

```sh
bun install
bun scripts/build-pages.mjs   # dist/ に Pages 用ビルド
bun server-standalone/main.ts # 保存・オンラインサーバー（dist/ も配信）
```

`client/src/battle.tsx`（約4.8MB）はアップロード上限の都合で
`battle.tsx.gz.b64` として圧縮保存されています。ビルド時に自動で
復元されます（手動では `bun scripts/unpack-large.mjs`）。

## アップデートの反映

ゲーム本体は Muse 側で開発し、エクスポートしてこのリポジトリへ
push します。push のたびに Pages が自動で再公開されるので、
公開URLは常に最新版になります。

### 正規カード台帳・保存・待ち（2026-12-16）

- 端末生成のオリジナルカードは、QRコード召喚・オンライン対戦・イラスト保存時にサーバーへ統合登録され、同じ名前（正規化後）は最初に登録されたカード／イラストが正として全員で共有されます。QRは正規ID（正規化名）とイラストハッシュを持ち、オンラインのデッキはカードIDで参照し、相手は正規イラストを取得します。競合時は先着が正で、重複生成は破棄されます。
- アップロード対策: 画像形式（PNG/WebP/JPEGの実マジック）・寸法（320×448〜1024×1434）・サイズ（20KB〜2.5MB）・名前正規化（NFKC・空白整理・小文字化）・SHA-256ハッシュ重複排除を行います。
- 生成絵はWebP（640×896適正サイズ）で保存し、同じ名前の正規1枚だけを保持します。保存先は環境変数 `R2_ACCOUNT_ID` / `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` / `R2_BUCKET` / `R2_PUBLIC_BASE_URL`（S3互換も可）でCloudflare R2等へ接続でき、未設定時は既存保存で壊れません。秘密情報はGitHub／クライアントへ出しません。
- 生成制限で待つ間（約45秒等）は「召喚中…」のまま目安秒数を表示し、回復後に自動で生成を続けます。キャンセルでき、エナジーは成功時のみ消費（キャンセル時は返却）します。
