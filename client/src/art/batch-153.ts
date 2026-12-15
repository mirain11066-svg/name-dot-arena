// バッチ153: 俺だけレベルアップな件残り5枚+青春ブタ野郎シリーズ15枚。新ギミック「思春期症候群の絆」(青ブタ同士+7%/体、battle.tsx bt153Mult)、「影の軍団の絆」を俺レベ全25枚に拡張。キバ・アンタレス・ともえ・りお・かえでは作品選択候補。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import slkibaArt from "../assets/slkiba-art.webp";
import sltetsuArt from "../assets/sltetsu-art.webp";
import slasbornArt from "../assets/slasborn-art.webp";
import slantaresArt from "../assets/slantares-art.webp";
import slkamishArt from "../assets/slkamish-art.webp";
import btsakutaArt from "../assets/btsakuta-art.webp";
import btmaiArt from "../assets/btmai-art.webp";
import bttomoeArt from "../assets/bttomoe-art.webp";
import btrioArt from "../assets/btrio-art.webp";
import btshokoArt from "../assets/btshoko-art.webp";
import btnodokaArt from "../assets/btnodoka-art.webp";
import btkaedeArt from "../assets/btkaede-art.webp";
import btuzukiArt from "../assets/btuzuki-art.webp";
import btikumiArt from "../assets/btikumi-art.webp";
import btsaraArt from "../assets/btsara-art.webp";
import btmioriArt from "../assets/btmiori-art.webp";
import btrandoseruArt from "../assets/btrandoseru-art.webp";
import btsakutachichiArt from "../assets/btsakutachichi-art.webp";
import btsakutahahaArt from "../assets/btsakutahaha-art.webp";
import btfumikaArt from "../assets/btfumika-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  slkiba: { src: slkibaArt, objectPosition: "50% 50%" },
  sltetsu: { src: sltetsuArt, objectPosition: "50% 50%" },
  slasborn: { src: slasbornArt, objectPosition: "50% 50%" },
  slantares: { src: slantaresArt, objectPosition: "50% 50%" },
  slkamish: { src: slkamishArt, objectPosition: "50% 50%" },
  btsakuta: { src: btsakutaArt, objectPosition: "50% 50%" },
  btmai: { src: btmaiArt, objectPosition: "50% 50%" },
  bttomoe: { src: bttomoeArt, objectPosition: "50% 50%" },
  btrio: { src: btrioArt, objectPosition: "50% 50%" },
  btshoko: { src: btshokoArt, objectPosition: "50% 50%" },
  btnodoka: { src: btnodokaArt, objectPosition: "50% 50%" },
  btkaede: { src: btkaedeArt, objectPosition: "50% 50%" },
  btuzuki: { src: btuzukiArt, objectPosition: "50% 50%" },
  btikumi: { src: btikumiArt, objectPosition: "50% 50%" },
  btsara: { src: btsaraArt, objectPosition: "50% 50%" },
  btmiori: { src: btmioriArt, objectPosition: "50% 50%" },
  btrandoseru: { src: btrandoseruArt, objectPosition: "50% 50%" },
  btsakutachichi: { src: btsakutachichiArt, objectPosition: "50% 50%" },
  btsakutahaha: { src: btsakutahahaArt, objectPosition: "50% 50%" },
  btfumika: { src: btfumikaArt, objectPosition: "50% 50%" },
};
