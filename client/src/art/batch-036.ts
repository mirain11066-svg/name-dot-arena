// バッチ36: ブルアカ残り13枚＋第五人格7枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bakayokoArt from "../assets/bakayoko-art.webp";
import baakoArt from "../assets/baako-art.webp";
import baioriArt from "../assets/baiori-art.webp";
import bachinatsuArt from "../assets/bachinatsu-art.webp";
import baazusaArt from "../assets/baazusa-art.webp";
import bakoharuArt from "../assets/bakoharu-art.webp";
import bahanakoArt from "../assets/bahanako-art.webp";
import bauuiArt from "../assets/bauui-art.webp";
import bamikaArt from "../assets/bamika-art.webp";
import batsurugiArt from "../assets/batsurugi-art.webp";
import idvluckyArt from "../assets/idvlucky-art.webp";
import idvdoctorArt from "../assets/idvdoctor-art.webp";
import idvlawyerArt from "../assets/idvlawyer-art.webp";
import idvthiefArt from "../assets/idvthief-art.webp";
import idvgardenerArt from "../assets/idvgardener-art.webp";
import idvmagicianArt from "../assets/idvmagician-art.webp";
import idvexplorerArt from "../assets/idvexplorer-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bakayoko: { src: bakayokoArt, objectPosition: "50% 50%" },
  baako: { src: baakoArt, objectPosition: "50% 50%" },
  baiori: { src: baioriArt, objectPosition: "50% 50%" },
  bachinatsu: { src: bachinatsuArt, objectPosition: "50% 50%" },
  baazusa: { src: baazusaArt, objectPosition: "50% 50%" },
  bakoharu: { src: bakoharuArt, objectPosition: "50% 50%" },
  bahanako: { src: bahanakoArt, objectPosition: "50% 50%" },
  bauui: { src: bauuiArt, objectPosition: "50% 50%" },
  bamika: { src: bamikaArt, objectPosition: "50% 50%" },
  batsurugi: { src: batsurugiArt, objectPosition: "50% 50%" },
  idvlucky: { src: idvluckyArt, objectPosition: "50% 50%" },
  idvdoctor: { src: idvdoctorArt, objectPosition: "50% 50%" },
  idvlawyer: { src: idvlawyerArt, objectPosition: "50% 50%" },
  idvthief: { src: idvthiefArt, objectPosition: "50% 50%" },
  idvgardener: { src: idvgardenerArt, objectPosition: "50% 50%" },
  idvmagician: { src: idvmagicianArt, objectPosition: "50% 50%" },
  idvexplorer: { src: idvexplorerArt, objectPosition: "50% 50%" },
};
