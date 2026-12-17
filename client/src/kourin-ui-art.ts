// 降臨画面ドパ素材 (2026-12-18, nda-kourin-dopa-v1):
// 生成ドット絵4点（邪神の角と紫玉のボスパネル枠／宝石付き
// 金プレート／赤玉と金のボーナスバナー／トロフィーの
// ハイスコア枠）を embedded-art から読み込み、CSS変数で
// kourin-dopa.css へ渡す。既存UI素材（ui-deckprep-panel等）
// と同じ方式。参加バトルチームとボス絵自体は従来どおり。
import uiKourinBossPanel from "./assets/ui-kourin-boss-panel.webp";
import uiKourinGoldPlaque from "./assets/ui-kourin-gold-plaque.webp";
import uiKourinBonusBanner from "./assets/ui-kourin-bonus-banner.webp";
import uiKourinHighscorePanel from "./assets/ui-kourin-highscore-panel.webp";

if (typeof document !== "undefined") {
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--ui-kourin-boss-panel", `url(${uiKourinBossPanel})`);
  rootStyle.setProperty("--ui-kourin-gold-plaque", `url(${uiKourinGoldPlaque})`);
  rootStyle.setProperty("--ui-kourin-bonus-banner", `url(${uiKourinBonusBanner})`);
  rootStyle.setProperty("--ui-kourin-highscore-panel", `url(${uiKourinHighscorePanel})`);
  for (const src of [uiKourinBossPanel, uiKourinGoldPlaque, uiKourinBonusBanner, uiKourinHighscorePanel]) {
    const preload = new Image();
    preload.src = src;
  }
}
