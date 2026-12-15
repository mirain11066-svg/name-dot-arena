// バッチ150: その他コロコロ残り3枚+殺戮の天使7枚+魔法科高校の劣等生先頭10枚。「コロコロギャグ魂」拡張+新ギミック「フロアの主の裁き」(殺戮の天使同士+7%/体、battle.tsx at150Mult)+「第一高校の連携」(魔法科同士+7%/体、mk150Mult)。ザック・パスカル・グレイ・達也等は作品選択候補。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ccmajimeArt from "../assets/ccmajime-art.webp";
import cczombieArt from "../assets/cczombie-art.webp";
import ccpascalArt from "../assets/ccpascal-art.webp";
import atrachelArt from "../assets/atrachel-art.webp";
import atzackArt from "../assets/atzack-art.webp";
import atdannyArt from "../assets/atdanny-art.webp";
import ateddieArt from "../assets/ateddie-art.webp";
import atcathyArt from "../assets/atcathy-art.webp";
import atgrayArt from "../assets/atgray-art.webp";
import atjacobArt from "../assets/atjacob-art.webp";
import mktatsuyaArt from "../assets/mktatsuya-art.webp";
import mkmiyukiArt from "../assets/mkmiyuki-art.webp";
import mkerikaArt from "../assets/mkerika-art.webp";
import mkleoArt from "../assets/mkleo-art.webp";
import mkmizukiArt from "../assets/mkmizuki-art.webp";
import mkmikihikoArt from "../assets/mkmikihiko-art.webp";
import mkhonokaArt from "../assets/mkhonoka-art.webp";
import mkshizukuArt from "../assets/mkshizuku-art.webp";
import mkmayumiArt from "../assets/mkmayumi-art.webp";
import mkmariArt from "../assets/mkmari-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ccmajime: { src: ccmajimeArt, objectPosition: "50% 50%" },
  cczombie: { src: cczombieArt, objectPosition: "50% 50%" },
  ccpascal: { src: ccpascalArt, objectPosition: "50% 50%" },
  atrachel: { src: atrachelArt, objectPosition: "50% 50%" },
  atzack: { src: atzackArt, objectPosition: "50% 50%" },
  atdanny: { src: atdannyArt, objectPosition: "50% 50%" },
  ateddie: { src: ateddieArt, objectPosition: "50% 50%" },
  atcathy: { src: atcathyArt, objectPosition: "50% 50%" },
  atgray: { src: atgrayArt, objectPosition: "50% 50%" },
  atjacob: { src: atjacobArt, objectPosition: "50% 50%" },
  mktatsuya: { src: mktatsuyaArt, objectPosition: "50% 50%" },
  mkmiyuki: { src: mkmiyukiArt, objectPosition: "50% 50%" },
  mkerika: { src: mkerikaArt, objectPosition: "50% 50%" },
  mkleo: { src: mkleoArt, objectPosition: "50% 50%" },
  mkmizuki: { src: mkmizukiArt, objectPosition: "50% 50%" },
  mkmikihiko: { src: mkmikihikoArt, objectPosition: "50% 50%" },
  mkhonoka: { src: mkhonokaArt, objectPosition: "50% 50%" },
  mkshizuku: { src: mkshizukuArt, objectPosition: "50% 50%" },
  mkmayumi: { src: mkmayumiArt, objectPosition: "50% 50%" },
  mkmari: { src: mkmariArt, objectPosition: "50% 50%" },
};
