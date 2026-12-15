// バッチ35: ゼンレスゾーンゼロ20枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import zzakiraArt from "../assets/zzakira-art.webp";
import zzrinArt from "../assets/zzrin-art.webp";
import zznicoleArt from "../assets/zznicole-art.webp";
import zzanbyArt from "../assets/zzanby-art.webp";
import zzbillyArt from "../assets/zzbilly-art.webp";
import zznekomataArt from "../assets/zznekomata-art.webp";
import zzbenArt from "../assets/zzben-art.webp";
import zzkoledaArt from "../assets/zzkoleda-art.webp";
import zzantonArt from "../assets/zzanton-art.webp";
import zzgraceArt from "../assets/zzgrace-art.webp";
import zzlycaonArt from "../assets/zzlycaon-art.webp";
import zzellenArt from "../assets/zzellen-art.webp";
import zzmiyabiArt from "../assets/zzmiyabi-art.webp";
import zzsoukakuArt from "../assets/zzsoukaku-art.webp";
import zzzhuyuanArt from "../assets/zzzhuyuan-art.webp";
import zzqingyiArt from "../assets/zzqingyi-art.webp";
import zzjaneArt from "../assets/zzjane-art.webp";
import zzyanagiArt from "../assets/zzyanagi-art.webp";
import zzburniceArt from "../assets/zzburnice-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  zzakira: { src: zzakiraArt, objectPosition: "50% 50%" },
  zzrin: { src: zzrinArt, objectPosition: "50% 50%" },
  zznicole: { src: zznicoleArt, objectPosition: "50% 50%" },
  zzanby: { src: zzanbyArt, objectPosition: "50% 50%" },
  zzbilly: { src: zzbillyArt, objectPosition: "50% 50%" },
  zznekomata: { src: zznekomataArt, objectPosition: "50% 50%" },
  zzben: { src: zzbenArt, objectPosition: "50% 50%" },
  zzkoleda: { src: zzkoledaArt, objectPosition: "50% 50%" },
  zzanton: { src: zzantonArt, objectPosition: "50% 50%" },
  zzgrace: { src: zzgraceArt, objectPosition: "50% 50%" },
  zzlycaon: { src: zzlycaonArt, objectPosition: "50% 50%" },
  zzellen: { src: zzellenArt, objectPosition: "50% 50%" },
  zzmiyabi: { src: zzmiyabiArt, objectPosition: "50% 50%" },
  zzsoukaku: { src: zzsoukakuArt, objectPosition: "50% 50%" },
  zzzhuyuan: { src: zzzhuyuanArt, objectPosition: "50% 50%" },
  zzqingyi: { src: zzqingyiArt, objectPosition: "50% 50%" },
  zzjane: { src: zzjaneArt, objectPosition: "50% 50%" },
  zzyanagi: { src: zzyanagiArt, objectPosition: "50% 50%" },
  zzburnice: { src: zzburniceArt, objectPosition: "50% 50%" },
};
