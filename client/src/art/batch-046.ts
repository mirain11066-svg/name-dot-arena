// バッチ46: おさるのジョージ残り14枚＋ぼくのなつやすみ先頭6枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import cgsteveArt from "../assets/cgsteve-art.webp";
import cgbetsyArt from "../assets/cgbetsy-art.webp";
import cgbillArt from "../assets/cgbill-art.webp";
import cghundleyArt from "../assets/cghundley-art.webp";
import cgmargaretArt from "../assets/cgmargaret-art.webp";
import cgjuniorArt from "../assets/cgjunior-art.webp";
import cglarryArt from "../assets/cglarry-art.webp";
import cgallieArt from "../assets/cgallie-art.webp";
import cgcharkieArt from "../assets/cgcharkie-art.webp";
import cgflamesArt from "../assets/cgflames-art.webp";
import cgpepperoniArt from "../assets/cgpepperoni-art.webp";
import cgclaudiaArt from "../assets/cgclaudia-art.webp";
import cgrankinArt from "../assets/cgrankin-art.webp";
import cgbloomsberryArt from "../assets/cgbloomsberry-art.webp";
import bnbokuArt from "../assets/bnboku-art.webp";
import bnmoeArt from "../assets/bnmoe-art.webp";
import bnshirabeArt from "../assets/bnshirabe-art.webp";
import bnojiArt from "../assets/bnoji-art.webp";
import bnobaArt from "../assets/bnoba-art.webp";
import bngutsArt from "../assets/bnguts-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  cgsteve: { src: cgsteveArt, objectPosition: "50% 50%" },
  cgbetsy: { src: cgbetsyArt, objectPosition: "50% 50%" },
  cgbill: { src: cgbillArt, objectPosition: "50% 50%" },
  cghundley: { src: cghundleyArt, objectPosition: "50% 50%" },
  cgmargaret: { src: cgmargaretArt, objectPosition: "50% 50%" },
  cgjunior: { src: cgjuniorArt, objectPosition: "50% 50%" },
  cglarry: { src: cglarryArt, objectPosition: "50% 50%" },
  cgallie: { src: cgallieArt, objectPosition: "50% 50%" },
  cgcharkie: { src: cgcharkieArt, objectPosition: "50% 50%" },
  cgflames: { src: cgflamesArt, objectPosition: "50% 50%" },
  cgpepperoni: { src: cgpepperoniArt, objectPosition: "50% 50%" },
  cgclaudia: { src: cgclaudiaArt, objectPosition: "50% 50%" },
  cgrankin: { src: cgrankinArt, objectPosition: "50% 50%" },
  cgbloomsberry: { src: cgbloomsberryArt, objectPosition: "50% 50%" },
  bnboku: { src: bnbokuArt, objectPosition: "50% 50%" },
  bnmoe: { src: bnmoeArt, objectPosition: "50% 50%" },
  bnshirabe: { src: bnshirabeArt, objectPosition: "50% 50%" },
  bnoji: { src: bnojiArt, objectPosition: "50% 50%" },
  bnoba: { src: bnobaArt, objectPosition: "50% 50%" },
  bnguts: { src: bngutsArt, objectPosition: "50% 50%" },
};
