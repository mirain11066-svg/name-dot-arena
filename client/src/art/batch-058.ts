// バッチ58: SEKIRO残り6枚＋スプラトゥーン14枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import skhibullArt from "../assets/skhibull-art.webp";
import skjuzouArt from "../assets/skjuzou-art.webp";
import skkoyouArt from "../assets/skkoyou-art.webp";
import skshichihonArt from "../assets/skshichihon-art.webp";
import skkatchuArt from "../assets/skkatchu-art.webp";
import skdojunArt from "../assets/skdojun-art.webp";
import sptinklingArt from "../assets/sptinkling-art.webp";
import sptoctolingArt from "../assets/sptoctoling-art.webp";
import sptaoriArt from "../assets/sptaori-art.webp";
import spthotaruArt from "../assets/spthotaru-art.webp";
import spthimeArt from "../assets/spthime-art.webp";
import sptiidaArt from "../assets/sptiida-art.webp";
import sptfuukaArt from "../assets/sptfuuka-art.webp";
import sptutsuhoArt from "../assets/sptutsuho-art.webp";
import sptmantaroArt from "../assets/sptmantaro-art.webp";
import sptjudgeArt from "../assets/sptjudge-art.webp";
import sptkojudgeArt from "../assets/sptkojudge-art.webp";
import sptshiokaraArt from "../assets/sptshiokara-art.webp";
import spttentaclesArt from "../assets/spttentacles-art.webp";
import sptsurimiArt from "../assets/sptsurimi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  skhibull: { src: skhibullArt, objectPosition: "50% 50%" },
  skjuzou: { src: skjuzouArt, objectPosition: "50% 50%" },
  skkoyou: { src: skkoyouArt, objectPosition: "50% 50%" },
  skshichihon: { src: skshichihonArt, objectPosition: "50% 50%" },
  skkatchu: { src: skkatchuArt, objectPosition: "50% 50%" },
  skdojun: { src: skdojunArt, objectPosition: "50% 50%" },
  sptinkling: { src: sptinklingArt, objectPosition: "50% 50%" },
  sptoctoling: { src: sptoctolingArt, objectPosition: "50% 50%" },
  sptaori: { src: sptaoriArt, objectPosition: "50% 50%" },
  spthotaru: { src: spthotaruArt, objectPosition: "50% 50%" },
  spthime: { src: spthimeArt, objectPosition: "50% 50%" },
  sptiida: { src: sptiidaArt, objectPosition: "50% 50%" },
  sptfuuka: { src: sptfuukaArt, objectPosition: "50% 50%" },
  sptutsuho: { src: sptutsuhoArt, objectPosition: "50% 50%" },
  sptmantaro: { src: sptmantaroArt, objectPosition: "50% 50%" },
  sptjudge: { src: sptjudgeArt, objectPosition: "50% 50%" },
  sptkojudge: { src: sptkojudgeArt, objectPosition: "50% 50%" },
  sptshiokara: { src: sptshiokaraArt, objectPosition: "50% 50%" },
  spttentacles: { src: spttentaclesArt, objectPosition: "50% 50%" },
  sptsurimi: { src: sptsurimiArt, objectPosition: "50% 50%" },
};
