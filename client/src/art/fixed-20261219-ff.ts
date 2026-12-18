// nda-ff-20261219: FF指定カード16枚の生成ドット絵 (背景あり・顔可視・文字なし)。
import ffArt0 from "../assets/auron-art.webp";
import ffArt1 from "../assets/sephiroth-art.webp";
import ffArt2 from "../assets/safer-sephiroth-art.webp";
import ffArt3 from "../assets/ffseymour-art.webp";
import ffArt4 from "../assets/seymour-final-art.webp";
import ffArt5 from "../assets/ffyuna-art.webp";
import ffArt6 from "../assets/ffxlulu-art.webp";
import ffArt7 from "../assets/ffxwakka-art.webp";
import ffArt8 from "../assets/ffxyunalesca-art.webp";
import ffArt9 from "../assets/ffxyunalesca2-art.webp";
import ffArt10 from "../assets/ffxyunalescafinal-art.webp";
import ffArt11 from "../assets/ffxmagus-art.webp";
import ffArt12 from "../assets/ffxyuyevon-art.webp";
import ffArt13 from "../assets/sin-gui-art.webp";
import ffArt14 from "../assets/ffvincent-art.webp";
import ffArt15 from "../assets/chaos-vincent-art.webp";
export const ART: Record<string, { src: string; objectPosition: string }> = {
  "auron": { src: ffArt0, objectPosition: "50% 50%" },
  "sephiroth": { src: ffArt1, objectPosition: "50% 50%" },
  "safer-sephiroth": { src: ffArt2, objectPosition: "50% 50%" },
  "ffseymour": { src: ffArt3, objectPosition: "50% 50%" },
  "seymour-final": { src: ffArt4, objectPosition: "50% 50%" },
  "ffyuna": { src: ffArt5, objectPosition: "50% 50%" },
  "ffxlulu": { src: ffArt6, objectPosition: "50% 50%" },
  "ffxwakka": { src: ffArt7, objectPosition: "50% 50%" },
  "ffxyunalesca": { src: ffArt8, objectPosition: "50% 50%" },
  "ffxyunalesca2": { src: ffArt9, objectPosition: "50% 50%" },
  "ffxyunalescafinal": { src: ffArt10, objectPosition: "50% 50%" },
  "ffxmagus": { src: ffArt11, objectPosition: "50% 50%" },
  "ffxyuyevon": { src: ffArt12, objectPosition: "50% 50%" },
  "sin-gui": { src: ffArt13, objectPosition: "50% 50%" },
  "ffvincent": { src: ffArt14, objectPosition: "50% 50%" },
  "chaos-vincent": { src: ffArt15, objectPosition: "50% 50%" },
};
