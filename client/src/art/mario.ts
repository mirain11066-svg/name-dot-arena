// マリオのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import marioArt from "../assets/mario-art.webp";
import luigiArt from "../assets/luigi-art.webp";
import peachArt from "../assets/peach-art.webp";
import bowserArt from "../assets/bowser-art.webp";
import yoshiArt from "../assets/yoshi-art.webp";
import donkeykongArt from "../assets/donkeykong-art.webp";
import warioArt from "../assets/wario-art.webp";
import kinopioArt from "../assets/kinopio-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mario: { src: marioArt, objectPosition: "50% 50%" },
  luigi: { src: luigiArt, objectPosition: "50% 50%" },
  peach: { src: peachArt, objectPosition: "50% 50%" },
  bowser: { src: bowserArt, objectPosition: "50% 50%" },
  yoshi: { src: yoshiArt, objectPosition: "50% 50%" },
  donkeykong: { src: donkeykongArt, objectPosition: "50% 50%" },
  wario: { src: warioArt, objectPosition: "50% 50%" },
  kinopio: { src: kinopioArt, objectPosition: "50% 50%" },
};
