// nda-tyrant-worm-v2 タイラントワーム見た目のみ上書き（未來添付参考・文字なし・縦構図・夕暮れの遺跡）
// 所持済みもFULL_CARD_ART最末尾のこの絵が優先され、旧ファイルの中身も新絵へ差し替え済み。
import art_tyrant_worm from "../assets/iruruka248-art-v2.webp"; // nda-tyrant-worm-v2

export const ART: Record<string, { src: string; objectPosition: string }> = {
  "iruruka248": { src: art_tyrant_worm, objectPosition: "50% 50%" }, // nda-tyrant-worm-v2 旧絵より後勝ち（最末尾）
};
