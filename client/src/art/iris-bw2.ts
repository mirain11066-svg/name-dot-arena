// nda-iris-bw2-v2 アイリス（ポケモンBW2）白いヴェール復活・参考画像で生成済みのドット絵（文字なし・横構図・背景はドットの宇宙）
// 所持済みもFULL_CARD_ART最末尾のこの絵が優先され、旧v1ファイルの中身も新絵へ差し替え済み。
import art_iris_bw2 from "../assets/iris-bw2-art-v2.webp"; // nda-iris-bw2-v2

export const ART: Record<string, { src: string; objectPosition: string }> = {
  "iris-bw2": { src: art_iris_bw2, objectPosition: "62% 35%" }, // nda-iris-bw2-v2 旧絵より後勝ち（最末尾）
};
