// バッチ144: 蟲師残り11枚+どろろ先頭9枚。「蟲師の旅路」拡張+新ギミック「鬼神退治の旅」(どろろ同士+7%/体、battle.tsx dororo144Mult)。ヨキ・セツ・しげ・トキ・ナギ・ヨモギ・ヒヨリ・どろろは同名のため作品付き名・作品選択候補。どろろのみ絵未生成、他19枚絵あり。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mushiyokiArt from "../assets/mushiyoki-art.webp";
import mushisetsuArt from "../assets/mushisetsu-art.webp";
import mushimahoArt from "../assets/mushimaho-art.webp";
import mushimikageArt from "../assets/mushimikage-art.webp";
import mushikajiArt from "../assets/mushikaji-art.webp";
import mushikumadoArt from "../assets/mushikumado-art.webp";
import mushishigeArt from "../assets/mushishige-art.webp";
import mushitokiArt from "../assets/mushitoki-art.webp";
import mushinagiArt from "../assets/mushinagi-art.webp";
import mushiyomogiArt from "../assets/mushiyomogi-art.webp";
import mushihiyoriArt from "../assets/mushihiyori-art.webp";
import drhyakkimaruArt from "../assets/drhyakkimaru-art.webp";
import drtahomaruArt from "../assets/drtahomaru-art.webp";
import drkagemitsuArt from "../assets/drkagemitsu-art.webp";
import drjukaiArt from "../assets/drjukai-art.webp";
import drnuiArt from "../assets/drnui-art.webp";
import drbiwamaruArt from "../assets/drbiwamaru-art.webp";
import drbandaiArt from "../assets/drbandai-art.webp";
import drsabameArt from "../assets/drsabame-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mushiyoki: { src: mushiyokiArt, objectPosition: "50% 50%" },
  mushisetsu: { src: mushisetsuArt, objectPosition: "50% 50%" },
  mushimaho: { src: mushimahoArt, objectPosition: "50% 50%" },
  mushimikage: { src: mushimikageArt, objectPosition: "50% 50%" },
  mushikaji: { src: mushikajiArt, objectPosition: "50% 50%" },
  mushikumado: { src: mushikumadoArt, objectPosition: "50% 50%" },
  mushishige: { src: mushishigeArt, objectPosition: "50% 50%" },
  mushitoki: { src: mushitokiArt, objectPosition: "50% 50%" },
  mushinagi: { src: mushinagiArt, objectPosition: "50% 50%" },
  mushiyomogi: { src: mushiyomogiArt, objectPosition: "50% 50%" },
  mushihiyori: { src: mushihiyoriArt, objectPosition: "50% 50%" },
  drhyakkimaru: { src: drhyakkimaruArt, objectPosition: "50% 50%" },
  drtahomaru: { src: drtahomaruArt, objectPosition: "50% 50%" },
  drkagemitsu: { src: drkagemitsuArt, objectPosition: "50% 50%" },
  drjukai: { src: drjukaiArt, objectPosition: "50% 50%" },
  drnui: { src: drnuiArt, objectPosition: "50% 50%" },
  drbiwamaru: { src: drbiwamaruArt, objectPosition: "50% 50%" },
  drbandai: { src: drbandaiArt, objectPosition: "50% 50%" },
  drsabame: { src: drsabameArt, objectPosition: "50% 50%" },
};
