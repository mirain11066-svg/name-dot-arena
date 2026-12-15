// ネームドットアリーナ (GitHub Pages) の接続設定。
//
// apiBase: 保存・オンライン対戦サーバーのURL。
//   空文字 "" の間はブラウザ内保存 (localStorage) で遊べます
//   (ひとりで対戦まで。オンライン対戦はサーバーが必要です)。
//   無料サーバー (Render等) にデプロイしたら、そのURLを入れて
//   コミットしてください。例: "https://name-dot-arena.onrender.com"
// artBase: カード絵ファイルの置き場所。
//   空文字 "" の間は同じ場所の art/ フォルダを見ます
//   (絵が無いカードは絵なしの枠で表示されます)。
//   絵を別ホストに置いたらそのURLを入れてください。
//   例: "https://name-dot-arena.onrender.com/art/"
window.__NDA_CONFIG__ = {
  apiBase: "",
  artBase: "",
  // サーバーに NDA_API_TOKEN を設定した場合だけ、同じ値を入れる。
  apiToken: "",
};
