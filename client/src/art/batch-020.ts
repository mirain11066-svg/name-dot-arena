// バッチ20: 刃牙残り15 + モンハン未追加4 + ブレイブリー先頭1のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bkhanayamaArt from "../assets/bkhanayama-art.webp";
import bkdoppoArt from "../assets/bkdoppo-art.webp";
import bkshibukawaArt from "../assets/bkshibukawa-art.webp";
import bkrestuArt from "../assets/bkrestu-art.webp";
import bkkuoArt from "../assets/bkkuo-art.webp";
import bkpickleArt from "../assets/bkpickle-art.webp";
import bkmotobeArt from "../assets/bkmotobe-art.webp";
import bkshibaArt from "../assets/bkshiba-art.webp";
import bkkoshoArt from "../assets/bkkosho-art.webp";
import bkkurehaArt from "../assets/bkkureha-art.webp";
import bkdorianArt from "../assets/bkdorian-art.webp";
import bkspeckArt from "../assets/bkspeck-art.webp";
import bkryuArt from "../assets/bkryu-art.webp";
import mhastalosArt from "../assets/mhastalos-art.webp";
import mhgammothArt from "../assets/mhgammoth-art.webp";
import mhvelkhanaArt from "../assets/mhvelkhana-art.webp";
import mhsafiArt from "../assets/mhsafi-art.webp";
import bdtizArt from "../assets/bdtiz-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bkhanayama: { src: bkhanayamaArt, objectPosition: "50% 50%" },
  bkdoppo: { src: bkdoppoArt, objectPosition: "50% 50%" },
  bkshibukawa: { src: bkshibukawaArt, objectPosition: "50% 50%" },
  bkrestu: { src: bkrestuArt, objectPosition: "50% 50%" },
  bkkuo: { src: bkkuoArt, objectPosition: "50% 50%" },
  bkpickle: { src: bkpickleArt, objectPosition: "50% 50%" },
  bkmotobe: { src: bkmotobeArt, objectPosition: "50% 50%" },
  bkshiba: { src: bkshibaArt, objectPosition: "50% 50%" },
  bkkosho: { src: bkkoshoArt, objectPosition: "50% 50%" },
  bkkureha: { src: bkkurehaArt, objectPosition: "50% 50%" },
  bkdorian: { src: bkdorianArt, objectPosition: "50% 50%" },
  bkspeck: { src: bkspeckArt, objectPosition: "50% 50%" },
  bkryu: { src: bkryuArt, objectPosition: "50% 50%" },
  mhastalos: { src: mhastalosArt, objectPosition: "50% 50%" },
  mhgammoth: { src: mhgammothArt, objectPosition: "50% 50%" },
  mhvelkhana: { src: mhvelkhanaArt, objectPosition: "50% 50%" },
  mhsafi: { src: mhsafiArt, objectPosition: "50% 50%" },
  bdtiz: { src: bdtizArt, objectPosition: "50% 50%" },
};
