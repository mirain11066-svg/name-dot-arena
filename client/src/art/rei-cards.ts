// nda-rei-cards-v1 レイのカード3枚の新規生成ドット絵（文字なし）
import moguranekoArt from "../assets/moguraneko-art.webp";
import tsuyotsuyoDragonArt from "../assets/tsuyotsuyo-dragon-art.webp";
import saikyoPenguinArt from "../assets/saikyo-penguin-art.webp";
import turtleKingArt from "../assets/turtle-king-art.webp"; // nda-ep2-wave2-v1
import omatsuriManArt from "../assets/omatsuri-man-art.webp";
import ultraBirdArt from "../assets/ultra-bird-art.webp";
import monsterBeetleArt from "../assets/monster-beetle-art.webp"; // nda-tutorial-foes-v1
import barbarianArt from "../assets/barbarian-art.webp"; // nda-tutorial-foes-v1
export const ART: Record<string, { src: string; objectPosition: string }> = {
  "moguraneko": { src: moguranekoArt, objectPosition: "50% 42%" },
  "tsuyotsuyo-dragon": { src: tsuyotsuyoDragonArt, objectPosition: "50% 42%" },
  "saikyo-penguin": { src: saikyoPenguinArt, objectPosition: "50% 42%" },
  "turtle-king": { src: turtleKingArt, objectPosition: "50% 42%" }, // nda-ep2-wave2-v1
  "omatsuri-man": { src: omatsuriManArt, objectPosition: "50% 42%" },
  "ultra-bird": { src: ultraBirdArt, objectPosition: "50% 42%" },
  "monster-beetle": { src: monsterBeetleArt, objectPosition: "50% 42%" }, // nda-tutorial-foes-v1
  "barbarian": { src: barbarianArt, objectPosition: "50% 42%" }, // nda-tutorial-foes-v1
};
