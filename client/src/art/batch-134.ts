// バッチ134: ノーゲーム・ノーライフ残り4枚+サイバーパンク エッジランナーズ16枚。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ngnleinzigArt from "../assets/ngnleinzig-art.webp";
import ngnlnirvalenkinArt from "../assets/ngnlnirvalenkin-art.webp";
import ngnlavantArt from "../assets/ngnlavant-art.webp";
import ngnlplumArt from "../assets/ngnlplum-art.webp";
import cpeddavidArt from "../assets/cpeddavid-art.webp";
import cpedlucyArt from "../assets/cpedlucy-art.webp";
import cpedrebeccaArt from "../assets/cpedrebecca-art.webp";
import cpedmaineArt from "../assets/cpedmaine-art.webp";
import cpeddorioArt from "../assets/cpeddorio-art.webp";
import cpedpilarArt from "../assets/cpedpilar-art.webp";
import cpedkiwiArt from "../assets/cpedkiwi-art.webp";
import cpedfaradayArt from "../assets/cpedfaraday-art.webp";
import cpedgloriaArt from "../assets/cpedgloria-art.webp";
import cpedripperdocArt from "../assets/cpedripperdoc-art.webp";
import cpedsashaArt from "../assets/cpedsasha-art.webp";
import cpedtanakaArt from "../assets/cpedtanaka-art.webp";
import cpedmateoArt from "../assets/cpedmateo-art.webp";
import cpedjimmyArt from "../assets/cpedjimmy-art.webp";
import cpedadamArt from "../assets/cpedadam-art.webp";
import cpedteacherArt from "../assets/cpedteacher-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ngnleinzig: { src: ngnleinzigArt, objectPosition: "50% 50%" },
  ngnlnirvalenkin: { src: ngnlnirvalenkinArt, objectPosition: "50% 50%" },
  ngnlavant: { src: ngnlavantArt, objectPosition: "50% 50%" },
  ngnlplum: { src: ngnlplumArt, objectPosition: "50% 50%" },
  cpeddavid: { src: cpeddavidArt, objectPosition: "50% 50%" },
  cpedlucy: { src: cpedlucyArt, objectPosition: "50% 50%" },
  cpedrebecca: { src: cpedrebeccaArt, objectPosition: "50% 50%" },
  cpedmaine: { src: cpedmaineArt, objectPosition: "50% 50%" },
  cpeddorio: { src: cpeddorioArt, objectPosition: "50% 50%" },
  cpedpilar: { src: cpedpilarArt, objectPosition: "50% 50%" },
  cpedkiwi: { src: cpedkiwiArt, objectPosition: "50% 50%" },
  cpedfaraday: { src: cpedfaradayArt, objectPosition: "50% 50%" },
  cpedgloria: { src: cpedgloriaArt, objectPosition: "50% 50%" },
  cpedripperdoc: { src: cpedripperdocArt, objectPosition: "50% 50%" },
  cpedsasha: { src: cpedsashaArt, objectPosition: "50% 50%" },
  cpedtanaka: { src: cpedtanakaArt, objectPosition: "50% 50%" },
  cpedmateo: { src: cpedmateoArt, objectPosition: "50% 50%" },
  cpedjimmy: { src: cpedjimmyArt, objectPosition: "50% 50%" },
  cpedadam: { src: cpedadamArt, objectPosition: "50% 50%" },
  cpedteacher: { src: cpedteacherArt, objectPosition: "50% 50%" },
};
