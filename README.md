# ネームドットアリーナ

名前を入力して召喚するドット絵カードバトル／コレクションゲーム。
Muse で開発しているゲームの公開版です。

**遊ぶ:** https://mirain11066-svg.github.io/name-dot-arena/

## 構成

| 部分 | 置き場所 | 役割 |
| --- | --- | --- |
| 画面 | GitHub Pages（このリポジトリ） | ゲーム本体。`main` へ push するたび自動で再公開 |
| 保存・オンライン対戦 | 無料サーバー（任意） | `server-standalone/` を Render 等に置き、`public/config.js` の `apiBase` にそのURLを設定 |
| カード絵・音声 | 別途（任意） | 約1.7GBあるためリポジトリには入っていません（下記） |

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

## 無料サーバーの組み込み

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
- AIによる名前の意図読み・オリジナルカードのAIデザイン・AIイラスト生成は
  Muse 版だけの機能です。公開版では固定キャラはそのまま、
  オリジナル名は決定論的ジェネレータで生成されます。

## カード絵について

イラスト・音声ファイルは合計約1.7GB・約13,800ファイルあり、
GitHub Pages の上限（1GB）を超えるためリポジトリに入っていません。
絵が無いカードは枠だけ表示され、ゲーム自体は遊べます。絵を出す方法は2つ:

1. **サーバーから配信**: 絵ファイルをサーバーの `client/src/assets/` に置くと
   `/art/<ファイル名>` で配信されます。`public/config.js` の `artBase` に
   `https://<サーバー>/art/` を設定してください。
2. **Pages に同梱**: 縮小した絵を `art-pack.tar.gz` として
   `art-pack` というタグの Release に添付すると、Pages ワークフローが
   自動で展開して同梱します（サイト全体で1GB未満に収めてください）。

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
