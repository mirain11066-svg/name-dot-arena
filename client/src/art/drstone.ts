// Dr.STONEのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import senkuArt from "../assets/senku-art.webp";
import taijuArt from "../assets/taiju-art.webp";
import yuzurihaArt from "../assets/yuzuriha-art.webp";
import chromeArt from "../assets/chrome-art.webp";
import gendcArt from "../assets/gendc-art.webp";
import ryusuiArt from "../assets/ryusui-art.webp";
import tsukasaArt from "../assets/tsukasa-art.webp";
import kohakuArt from "../assets/kohaku-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  senku: { src: senkuArt, objectPosition: "50% 50%" },
  taiju: { src: taijuArt, objectPosition: "50% 50%" },
  yuzuriha: { src: yuzurihaArt, objectPosition: "50% 50%" },
  chrome: { src: chromeArt, objectPosition: "50% 50%" },
  gendc: { src: gendcArt, objectPosition: "50% 50%" },
  ryusui: { src: ryusuiArt, objectPosition: "50% 50%" },
  tsukasa: { src: tsukasaArt, objectPosition: "50% 50%" },
  kohaku: { src: kohakuArt, objectPosition: "50% 50%" },
};
