// 転生したらスライムだった件のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import rimuruArt from "../assets/rimuru-art.webp";
import milimArt from "../assets/milim-art.webp";
import shunaArt from "../assets/shuna-art.webp";
import shionArt from "../assets/shion-art.webp";
import benimaruArt from "../assets/benimaru-art.webp";
import soueiArt from "../assets/souei-art.webp";
import hakurouArt from "../assets/hakurou-art.webp";
import rangaArt from "../assets/ranga-art.webp";
import gobutaArt from "../assets/gobuta-art.webp";
import veldoraArt from "../assets/veldora-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  rimuru: { src: rimuruArt, objectPosition: "50% 50%" },
  milim: { src: milimArt, objectPosition: "50% 50%" },
  shuna: { src: shunaArt, objectPosition: "50% 50%" },
  shion: { src: shionArt, objectPosition: "50% 50%" },
  benimaru: { src: benimaruArt, objectPosition: "50% 50%" },
  souei: { src: soueiArt, objectPosition: "50% 50%" },
  hakurou: { src: hakurouArt, objectPosition: "50% 50%" },
  ranga: { src: rangaArt, objectPosition: "50% 50%" },
  gobuta: { src: gobutaArt, objectPosition: "50% 50%" },
  veldora: { src: veldoraArt, objectPosition: "50% 50%" },
};
