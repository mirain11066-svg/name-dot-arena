# Cloudflare でサーバーを建てる（Workers + D1 + R2 + Workers AI）

GitHub Pages 版から、オンライン対戦・ランクマッチ・スコアアタック
週間ランキング・オリジナルカードの正規登録（統合）・保存が
使えるようになるサーバーです。Muse 版と全く同じアクション
（`server/src/actions.ts` / `online.ts`）を Cloudflare Workers で
動かします。

| 部分 | Cloudflare | 役割 |
| --- | --- | --- |
| サーバー | Workers（`cloudflare/worker.ts`） | `/actions`・CORS・絵の配信 |
| 保存 | D1（`DB`） | 端末ごとの個人セーブ＋共有テーブル |
| イラスト | R2（`ART`） | 生成絵・正規絵・箱絵のキャッシュ |
| AI生成 | Workers AI（`AI`） | FLUX イラスト、名前の意図読み・オリジナル設計 |

- 個人データ（コレクション・デッキ・プロフィール・サモン
  エナジー・名前・アバター・ランク/レート/戦績・CP）は
  **1つの機種に1つ**です。D1 の中で端末IDごとにテーブルを
  分け、別端末と共有・同期しません。
- 共有されるのは、正規カード台帳（同じ名前は最初に登録された
  カード／イラストが正）・オリジナルイラスト箱の割当・
  オンライン対戦・スコアアタックランキングだけです。
- **秘密情報は GitHub に入れません。** Workers AI は
  バインディング経由なので API トークン自体が不要です。
  任意のトークン類は `wrangler secret put` で Cloudflare 側
  だけに置きます（下記）。

## 手順（初回だけ）

前提: このリポジトリを手元に clone し、`bun install` 済み。
Cloudflare アカウントが無い場合は
<https://dash.cloudflare.com/sign-up> で無料登録（メール認証）
しておいてください。**アカウント作成とログインは本人が行う
作業です**（パスワードやトークンを他人・チャットに渡さない）。

```sh
# 1. Cloudflare にログイン（ブラウザが開くので許可する）
bunx wrangler login

# 2. D1 データベースを作る
bunx wrangler d1 create name-dot-arena
#    → 表示された database_id を cloudflare/wrangler.toml の
#      REPLACE_WITH_D1_DATABASE_ID と置き換える
#      （ID は秘密情報ではないのでコミットしてよい）

# 3. R2 バケットを作る
bunx wrangler r2 bucket create name-dot-arena-art
#    ※ R2 は無料枠でも、初回だけダッシュボードで支払い方法の
#      登録を求められる場合があります（無料枠内なら請求なし）

# 4. デプロイ
bunx wrangler deploy --config cloudflare/wrangler.toml
#    → https://name-dot-arena.<あなたのサブドメイン>.workers.dev
#      が発行される
```

Workers AI は初回だけダッシュボード（AI → Workers AI）で
有効化を求められる場合があります。その場合は画面の案内に従って
有効化してから、もう一度デプロイしてください。

## Pages 版と繋ぐ

1. 発行された Worker の URL を開き、`/health` が
   `{"ok":true,...}` を返すことを確認する
   （例: `https://name-dot-arena.xxx.workers.dev/health`）
2. `public/config.js` の `apiBase` にその URL を書いてコミット
   （末尾スラッシュなし）
3. Pages が再公開されたら、ゲームを開いて確認する:
   - 名前・アバター設定、召喚（箱絵／生成絵が出るまで待つ）
   - ひとりで → スコアアタック → ランキングに自分の順位
   - だれかと → カスタムマッチ（2台でルームコード対戦）
   - QRコード召喚でオリジナルカードが正規登録される

テーブルは初回アクセス時に Worker が自動で作るので、SQL を
手で流す作業はありません。

## 任意の秘密情報（必要な場合だけ）

```sh
bunx wrangler secret put NDA_API_TOKEN --config cloudflare/wrangler.toml
# 設定した場合だけ、public/config.js の apiToken に同じ値を入れる
# （apiToken は公開されるので、これは「知らない人の呼び出しを
#   弾く」程度の簡易ガードです）

bunx wrangler secret put AI_HORDE_API_KEY --config cloudflare/wrangler.toml
bunx wrangler secret put HF_API_TOKEN --config cloudflare/wrangler.toml
# 画像生成の後段（AI Horde / Hugging Face）の優先度・緊急用。
# 未設定でも壊れません（箱 → 端末から Pollinations →
# Workers AI FLUX → AI Horde の順で生成します）
```

ローカル開発で秘密情報が要る場合は `cloudflare/.dev.vars` に
書きます（`.gitignore` 済み。絶対にコミットしない）。

## 更新の反映

ゲーム本体の更新は今まで通り GitHub へ push すれば Pages に
反映されます。**サーバー側（アクション）の更新は自動では
反映されない**ので、更新後に一度:

```sh
bunx wrangler deploy --config cloudflare/wrangler.toml
```

を実行してください。新しいテーブル／カラムが増えた場合も
Worker が自動で用意します（既存セーブは消えません）。

## 無料枠と注意

- Workers 無料枠: 1日10万リクエスト、CPU は1リクエスト
  10ミリ秒まで。このゲームのサーバーはカード定義が大きく、
  召喚など重い処理で CPU 上限（エラー1102）に当たる可能性が
  あります。その場合は Workers Paid（月5ドル、CPU 30秒まで）
  への切替が確実です。まずは無料枠で試して問題なければそのまま。
- D1 無料枠: 5GB、1日500万行読み取り・10万行書き込み。
- R2 無料枠: 10GB、読み取り月1000万回まで。
- Workers AI 無料枠: 1日10,000ニューロン（FLUX 画像で
  1日およそ170枚目安。名前の意図読み・設計も同じ枠を使います）。
  枠を使い切っても、箱絵と端末側 Pollinations 生成で召喚は
  続けられます（生成が遅くなるだけです）。
- バックアップ: `bunx wrangler d1 export name-dot-arena --remote
  --output backup.sql` で D1 の中身を書き出せます。
- CORS は `cloudflare/wrangler.toml` の `ALLOWED_ORIGINS`
  （既定はこの Pages のオリジン＋localhost）だけに制限して
  います。独自ドメインで公開する場合はそこへ追加してください。

## デプロイ済み（2026-12-16）

- Worker: <https://name-dot-arena.name-dot-arena.workers.dev>
  （`/health` で確認可）。`public/config.js` の `apiBase` 設定済み。
- D1 `name-dot-arena` 作成済み（`wrangler.toml` に database_id 記入済み）。
- R2 はアカウントで未有効化（API 10042。ダッシュボードで有効化＋
  支払い方法登録が必要）のため、バインディングはコメントアウト中。
  その間イラストバイトは D1 の `blob_store` テーブルに保存される。
  有効化後はバケット作成→`wrangler.toml` の3行を有効化→再デプロイで
  R2 に切り替わる。
- 旧クライアントの `onlineCreate` 呼び出しは Worker 側で
  `onlineJoin` の別名として受ける（「未対応の操作です」対策）。
