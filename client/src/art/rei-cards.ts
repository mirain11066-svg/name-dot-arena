// nda-rei-cards-v1 レイのカード3枚の新規生成ドット絵（文字なし）
import moguranekoArt from "../assets/moguraneko-art.webp";
import tsuyotsuyoDragonArt from "../assets/tsuyotsuyo-dragon-art.webp";
import saikyoPenguinArt from "../assets/saikyo-penguin-art.webp";
export const ART: Record<string, { src: string; objectPosition: string }> = {
  "moguraneko": { src: moguranekoArt, objectPosition: "50% 42%" },
  "tsuyotsuyo-dragon": { src: tsuyotsuyoDragonArt, objectPosition: "50% 42%" },
  "saikyo-penguin": { src: saikyoPenguinArt, objectPosition: "50% 42%" },
};
