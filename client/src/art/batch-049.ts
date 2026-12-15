// バッチ49: 僕ヤバ残り13枚＋白猫プロジェクト先頭7枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bychihiroArt from "../assets/bychihiro-art.webp";
import bymoeKoArt from "../assets/bymoeko-art.webp";
import byserinaArt from "../assets/byserina-art.webp";
import byadachiArt from "../assets/byadachi-art.webp";
import bykanzakiArt from "../assets/bykanzaki-art.webp";
import byotaArt from "../assets/byota-art.webp";
import byharaArt from "../assets/byhara-art.webp";
import bynanjoArt from "../assets/bynanjo-art.webp";
import byyamamamaArt from "../assets/byyamamama-art.webp";
import byyamapapaArt from "../assets/byyamapapa-art.webp";
import bytenchoArt from "../assets/bytencho-art.webp";
import snirisArt from "../assets/sniris-art.webp";
import sncatraArt from "../assets/sncatra-art.webp";
import snkyleArt from "../assets/snkyle-art.webp";
import snfaiosArt from "../assets/snfaios-art.webp";
import sneleanorArt from "../assets/sneleanor-art.webp";
import snyaminoouArt from "../assets/snyaminoou-art.webp";
import snshiroArt from "../assets/snshiro-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bychihiro: { src: bychihiroArt, objectPosition: "50% 50%" },
  bymoeko: { src: bymoeKoArt, objectPosition: "50% 50%" },
  byserina: { src: byserinaArt, objectPosition: "50% 50%" },
  byadachi: { src: byadachiArt, objectPosition: "50% 50%" },
  bykanzaki: { src: bykanzakiArt, objectPosition: "50% 50%" },
  byota: { src: byotaArt, objectPosition: "50% 50%" },
  byhara: { src: byharaArt, objectPosition: "50% 50%" },
  bynanjo: { src: bynanjoArt, objectPosition: "50% 50%" },
  byyamamama: { src: byyamamamaArt, objectPosition: "50% 50%" },
  byyamapapa: { src: byyamapapaArt, objectPosition: "50% 50%" },
  bytencho: { src: bytenchoArt, objectPosition: "50% 50%" },
  sniris: { src: snirisArt, objectPosition: "50% 50%" },
  sncatra: { src: sncatraArt, objectPosition: "50% 50%" },
  snkyle: { src: snkyleArt, objectPosition: "50% 50%" },
  snfaios: { src: snfaiosArt, objectPosition: "50% 50%" },
  sneleanor: { src: sneleanorArt, objectPosition: "50% 50%" },
  snyaminoou: { src: snyaminoouArt, objectPosition: "50% 50%" },
  snshiro: { src: snshiroArt, objectPosition: "50% 50%" },
};
