// バッチ29: 黒神話：悟空残り9 + FGO11のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bmwwumeiArt from "../assets/bmwwumei-art.webp";
import bmwliumeiArt from "../assets/bmwliumei-art.webp";
import bmwzizhuerArt from "../assets/bmwzizhuer-art.webp";
import bmwhongyiArt from "../assets/bmwhongyi-art.webp";
import bmwpinpinArt from "../assets/bmwpinpin-art.webp";
import bmwniumowangArt from "../assets/bmwniumowang-art.webp";
import bmwtieshanArt from "../assets/bmwtieshan-art.webp";
import bmwhonghaierArt from "../assets/bmwhonghaier-art.webp";
import bmwhuangmeiArt from "../assets/bmwhuangmei-art.webp";
import fgomashArt from "../assets/fgomash-art.webp";
import fgojeannealterArt from "../assets/fgojeannealter-art.webp";
import fgoneroArt from "../assets/fgonero-art.webp";
import fgookitaArt from "../assets/fgookita-art.webp";
import fgomusashiArt from "../assets/fgomusashi-art.webp";
import fgonobunagaArt from "../assets/fgonobunaga-art.webp";
import fgokintokiArt from "../assets/fgokintoki-art.webp";
import fgomerlinArt from "../assets/fgomerlin-art.webp";
import fgoscathachArt from "../assets/fgoscathach-art.webp";
import fgomeltArt from "../assets/fgomelt-art.webp";
import fgobbArt from "../assets/fgobb-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bmwwumei: { src: bmwwumeiArt, objectPosition: "50% 50%" },
  bmwliumei: { src: bmwliumeiArt, objectPosition: "50% 50%" },
  bmwzizhuer: { src: bmwzizhuerArt, objectPosition: "50% 50%" },
  bmwhongyi: { src: bmwhongyiArt, objectPosition: "50% 50%" },
  bmwpinpin: { src: bmwpinpinArt, objectPosition: "50% 50%" },
  bmwniumowang: { src: bmwniumowangArt, objectPosition: "50% 50%" },
  bmwtieshan: { src: bmwtieshanArt, objectPosition: "50% 50%" },
  bmwhonghaier: { src: bmwhonghaierArt, objectPosition: "50% 50%" },
  bmwhuangmei: { src: bmwhuangmeiArt, objectPosition: "50% 50%" },
  fgomash: { src: fgomashArt, objectPosition: "50% 50%" },
  fgojeannealter: { src: fgojeannealterArt, objectPosition: "50% 50%" },
  fgonero: { src: fgoneroArt, objectPosition: "50% 50%" },
  fgookita: { src: fgookitaArt, objectPosition: "50% 50%" },
  fgomusashi: { src: fgomusashiArt, objectPosition: "50% 50%" },
  fgonobunaga: { src: fgonobunagaArt, objectPosition: "50% 50%" },
  fgokintoki: { src: fgokintokiArt, objectPosition: "50% 50%" },
  fgomerlin: { src: fgomerlinArt, objectPosition: "50% 50%" },
  fgoscathach: { src: fgoscathachArt, objectPosition: "50% 50%" },
  fgomelt: { src: fgomeltArt, objectPosition: "50% 50%" },
  fgobb: { src: fgobbArt, objectPosition: "50% 50%" },
};
