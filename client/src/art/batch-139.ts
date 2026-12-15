// バッチ139: ベルセルク続き20枚 (ゾッド〜ラクシャス)。新ギミック「因果律の支配」(ゴッドハンド同士で+10%/体、battle.tsx bsr139Mult) +「蝕を生き延びた絆」拡張。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bsrzoddArt from "../assets/bsrzodd-art.webp";
import bsrwyaldArt from "../assets/bsrwyald-art.webp";
import bsrrosineArt from "../assets/bsrrosine-art.webp";
import bsrmozgusArt from "../assets/bsrmozgus-art.webp";
import bsrvoidArt from "../assets/bsrvoid-art.webp";
import bsrslanArt from "../assets/bsrslan-art.webp";
import bsrubikArt from "../assets/bsrubik-art.webp";
import bsrconradArt from "../assets/bsrconrad-art.webp";
import bsrfemtoArt from "../assets/bsrfemto-art.webp";
import bsrrickertArt from "../assets/bsrrickert-art.webp";
import bsrericaArt from "../assets/bsrerica-art.webp";
import bsrgastonArt from "../assets/bsrgaston-art.webp";
import bsrjudeauArt from "../assets/bsrjudeau-art.webp";
import bsrpippinArt from "../assets/bsrpippin-art.webp";
import bsrcorkusArt from "../assets/bsrcorkus-art.webp";
import bsrlucaArt from "../assets/bsrluca-art.webp";
import bsrninaArt from "../assets/bsrnina-art.webp";
import bsrazanArt from "../assets/bsrazan-art.webp";
import bsrgrunbeldArt from "../assets/bsrgrunbeld-art.webp";
import bsrrakshasArt from "../assets/bsrrakshas-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bsrzodd: { src: bsrzoddArt, objectPosition: "50% 50%" },
  bsrwyald: { src: bsrwyaldArt, objectPosition: "50% 50%" },
  bsrrosine: { src: bsrrosineArt, objectPosition: "50% 50%" },
  bsrmozgus: { src: bsrmozgusArt, objectPosition: "50% 50%" },
  bsrvoid: { src: bsrvoidArt, objectPosition: "50% 50%" },
  bsrslan: { src: bsrslanArt, objectPosition: "50% 50%" },
  bsrubik: { src: bsrubikArt, objectPosition: "50% 50%" },
  bsrconrad: { src: bsrconradArt, objectPosition: "50% 50%" },
  bsrfemto: { src: bsrfemtoArt, objectPosition: "50% 50%" },
  bsrrickert: { src: bsrrickertArt, objectPosition: "50% 50%" },
  bsrerica: { src: bsrericaArt, objectPosition: "50% 50%" },
  bsrgaston: { src: bsrgastonArt, objectPosition: "50% 50%" },
  bsrjudeau: { src: bsrjudeauArt, objectPosition: "50% 50%" },
  bsrpippin: { src: bsrpippinArt, objectPosition: "50% 50%" },
  bsrcorkus: { src: bsrcorkusArt, objectPosition: "50% 50%" },
  bsrluca: { src: bsrlucaArt, objectPosition: "50% 50%" },
  bsrnina: { src: bsrninaArt, objectPosition: "50% 50%" },
  bsrazan: { src: bsrazanArt, objectPosition: "50% 50%" },
  bsrgrunbeld: { src: bsrgrunbeldArt, objectPosition: "50% 50%" },
  bsrrakshas: { src: bsrrakshasArt, objectPosition: "50% 50%" },
};
