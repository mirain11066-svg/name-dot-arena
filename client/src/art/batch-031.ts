// バッチ31: テラフォーマーズ残り18 + VIVANT繰り上げ2のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tfmichelleArt from "../assets/tfmichelle-art.webp";
import tfadolfArt from "../assets/tfadolf-art.webp";
import tfmarcosArt from "../assets/tfmarcos-art.webp";
import tfalexArt from "../assets/tfalex-art.webp";
import tfonizukaArt from "../assets/tfonizuka-art.webp";
import tfsanjoArt from "../assets/tfsanjo-art.webp";
import tfsylvesterArt from "../assets/tfsylvester-art.webp";
import tfivanArt from "../assets/tfivan-art.webp";
import tfliuArt from "../assets/tfliu-art.webp";
import tfevaArt from "../assets/tfeva-art.webp";
import tfhongArt from "../assets/tfhong-art.webp";
import tfbaoArt from "../assets/tfbao-art.webp";
import tfjetArt from "../assets/tfjet-art.webp";
import tfyaekoArt from "../assets/tfyaeko-art.webp";
import tfalexanderArt from "../assets/tfalexander-art.webp";
import tfkusamaArt from "../assets/tfkusama-art.webp";
import tfhongoArt from "../assets/tfhongo-art.webp";
import vvyuzukiArt from "../assets/vvyuzuki-art.webp";
import vvbatorakaArt from "../assets/vvbatoraka-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tfmichelle: { src: tfmichelleArt, objectPosition: "50% 50%" },
  tfadolf: { src: tfadolfArt, objectPosition: "50% 50%" },
  tfmarcos: { src: tfmarcosArt, objectPosition: "50% 50%" },
  tfalex: { src: tfalexArt, objectPosition: "50% 50%" },
  tfonizuka: { src: tfonizukaArt, objectPosition: "50% 50%" },
  tfsanjo: { src: tfsanjoArt, objectPosition: "50% 50%" },
  tfsylvester: { src: tfsylvesterArt, objectPosition: "50% 50%" },
  tfivan: { src: tfivanArt, objectPosition: "50% 50%" },
  tfliu: { src: tfliuArt, objectPosition: "50% 50%" },
  tfeva: { src: tfevaArt, objectPosition: "50% 50%" },
  tfhong: { src: tfhongArt, objectPosition: "50% 50%" },
  tfbao: { src: tfbaoArt, objectPosition: "50% 50%" },
  tfjet: { src: tfjetArt, objectPosition: "50% 50%" },
  tfyaeko: { src: tfyaekoArt, objectPosition: "50% 50%" },
  tfalexander: { src: tfalexanderArt, objectPosition: "50% 50%" },
  tfkusama: { src: tfkusamaArt, objectPosition: "50% 50%" },
  tfhongo: { src: tfhongoArt, objectPosition: "50% 50%" },
  vvyuzuki: { src: vvyuzukiArt, objectPosition: "50% 50%" },
  vvbatoraka: { src: vvbatorakaArt, objectPosition: "50% 50%" },
};
