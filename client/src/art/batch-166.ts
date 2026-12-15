// バッチ166: DEATH NOTE残り15枚+ゴジラシリーズ5枚(ニア〜アンギラス)。「死神の眼の絆」をDEATH NOTE全20枚に拡張、新ギミック「怪獣王の咆哮」(ゴジラシリーズ同士で与ダメ+7%/体)。メロは既存の猫カードと同名のため作品付き名・作品選択候補に追加し既存上書きなし。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import dnnearArt from "../assets/dnnear-art.webp";
import dnmelloArt from "../assets/dnmello-art.webp";
import dnsoichiroArt from "../assets/dnsoichiro-art.webp";
import dnmatsudaArt from "../assets/dnmatsuda-art.webp";
import dnaizawaArt from "../assets/dnaizawa-art.webp";
import dnmogiArt from "../assets/dnmogi-art.webp";
import dnukitaArt from "../assets/dnukita-art.webp";
import dnmikamiArt from "../assets/dnmikami-art.webp";
import dntakadaArt from "../assets/dntakada-art.webp";
import dnwatariArt from "../assets/dnwatari-art.webp";
import dnnaomiArt from "../assets/dnnaomi-art.webp";
import dnrayeArt from "../assets/dnraye-art.webp";
import dnsidohArt from "../assets/dnsidoh-art.webp";
import dnjelusArt from "../assets/dnjelus-art.webp";
import dnhiguchiArt from "../assets/dnhiguchi-art.webp";
import gzgojiraArt from "../assets/gzgojira-art.webp";
import gzmosuraArt from "../assets/gzmosura-art.webp";
import gzghidoraArt from "../assets/gzghidora-art.webp";
import gzradonArt from "../assets/gzradon-art.webp";
import gzangirasuArt from "../assets/gzangirasu-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  dnnear: { src: dnnearArt, objectPosition: "50% 50%" },
  dnmello: { src: dnmelloArt, objectPosition: "50% 50%" },
  dnsoichiro: { src: dnsoichiroArt, objectPosition: "50% 50%" },
  dnmatsuda: { src: dnmatsudaArt, objectPosition: "50% 50%" },
  dnaizawa: { src: dnaizawaArt, objectPosition: "50% 50%" },
  dnmogi: { src: dnmogiArt, objectPosition: "50% 50%" },
  dnukita: { src: dnukitaArt, objectPosition: "50% 50%" },
  dnmikami: { src: dnmikamiArt, objectPosition: "50% 50%" },
  dntakada: { src: dntakadaArt, objectPosition: "50% 50%" },
  dnwatari: { src: dnwatariArt, objectPosition: "50% 50%" },
  dnnaomi: { src: dnnaomiArt, objectPosition: "50% 50%" },
  dnraye: { src: dnrayeArt, objectPosition: "50% 50%" },
  dnsidoh: { src: dnsidohArt, objectPosition: "50% 50%" },
  dnjelus: { src: dnjelusArt, objectPosition: "50% 50%" },
  dnhiguchi: { src: dnhiguchiArt, objectPosition: "50% 50%" },
  gzgojira: { src: gzgojiraArt, objectPosition: "50% 50%" },
  gzmosura: { src: gzmosuraArt, objectPosition: "50% 50%" },
  gzghidora: { src: gzghidoraArt, objectPosition: "50% 50%" },
  gzradon: { src: gzradonArt, objectPosition: "50% 50%" },
  gzangirasu: { src: gzangirasuArt, objectPosition: "50% 50%" },
};
