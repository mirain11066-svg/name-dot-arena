// nda-senya-v1 セーニャ最終版・添付参考で新規生成したドット絵（文字なし・横構図、通常/覚醒）
import art_senya from "../assets/senya-art-v1.webp"; // nda-senya-v1
import art_senya_awakened from "../assets/senya-awakened-art-v1.webp"; // nda-senya-v1
export const ART: Record<string, { src: string; objectPosition: string }> = {
  serena: { src: art_senya, objectPosition: "50% 42%" }, // nda-senya-v1 旧絵より後勝ち
  "serena-awakened": { src: art_senya_awakened, objectPosition: "50% 42%" }, // nda-senya-v1 覚醒絵
};
