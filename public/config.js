// ネームドットアリーナ (GitHub Pages) の接続設定。
//
// apiBase: 保存・オンライン対戦サーバーのURL。
//   空文字 "" の間はブラウザ内保存 (localStorage) で遊べます
//   (ひとりで対戦まで。オンライン対戦はサーバーが必要です)。
//   サーバーにデプロイしたら、そのURLを入れてコミットして
//   ください。Cloudflare (Workers+D1+R2+Workers AI) の手順は
//   cloudflare/README.md。例:
//   "https://name-dot-arena.<サブドメイン>.workers.dev"
//   (Render等のスタンドアロンサーバーでも可)
// artBase: カード絵・音声ファイルの置き場所 (別置き)。
//   絵は約1.7GBあり Pages の上限 (1GB) を超えるため、同じ
//   リポジトリの art-0 / art-1 ブランチに置き、無料CDN
//   jsDelivr 経由で読み込みます。%s はファイルごとの振り分け
//   番号 (0 か 1) に置き換わります。art ブランチは Pages
//   ワークフローが art-pack.json を見て自動で用意します。
//   別の置き場に移す場合はそのURLに書き換えてください
//   (%s 無しでも可)。空文字 "" だと絵は表示されません。
window.__NDA_CONFIG__ = {
  apiBase: "https://name-dot-arena.name-dot-arena.workers.dev",
  artBase: "https://cdn.jsdelivr.net/gh/mirain11066-svg/name-dot-arena@art-%s/",
  // サーバーに NDA_API_TOKEN を設定した場合だけ、同じ値を入れる。
  apiToken: "",
};
