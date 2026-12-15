// ドラクエ残り + サルゲッチュ先頭 batchのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import dqgilgishArt from "../assets/dqgilgish-art.webp";
import dqhanamukoArt from "../assets/dqhanamuko-art.webp";
import dqjiganfArt from "../assets/dqjiganf-art.webp";
import dqwakabaArt from "../assets/dqwakaba-art.webp";
import dqpusugonArt from "../assets/dqpusugon-art.webp";
import dqmaamonArt from "../assets/dqmaamon-art.webp";
import dqurubearArt from "../assets/dqurubear-art.webp";
import dqyamiwarashiArt from "../assets/dqyamiwarashi-art.webp";
import dqzaigasArt from "../assets/dqzaigas-art.webp";
import sgkakeruArt from "../assets/sgkakeru-art.webp";
import sghikaruArt from "../assets/sghikaru-art.webp";
import sgsatoruArt from "../assets/sgsatoru-art.webp";
import sgnatsumiArt from "../assets/sgnatsumi-art.webp";
import sghakaseArt from "../assets/sghakase-art.webp";
import sgcharuArt from "../assets/sgcharu-art.webp";
import sgspecterArt from "../assets/sgspecter-art.webp";
import sgpiposaruArt from "../assets/sgpiposaru-art.webp";
import sgpipotronArt from "../assets/sgpipotron-art.webp";
import sgpipotronjArt from "../assets/sgpipotronj-art.webp";
import sgpipotorongArt from "../assets/sgpipotorong-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  dqgilgish: { src: dqgilgishArt, objectPosition: "50% 50%" },
  dqhanamuko: { src: dqhanamukoArt, objectPosition: "50% 50%" },
  dqjiganf: { src: dqjiganfArt, objectPosition: "50% 50%" },
  dqwakaba: { src: dqwakabaArt, objectPosition: "50% 50%" },
  dqpusugon: { src: dqpusugonArt, objectPosition: "50% 50%" },
  dqmaamon: { src: dqmaamonArt, objectPosition: "50% 50%" },
  dqurubear: { src: dqurubearArt, objectPosition: "50% 50%" },
  dqyamiwarashi: { src: dqyamiwarashiArt, objectPosition: "50% 50%" },
  dqzaigas: { src: dqzaigasArt, objectPosition: "50% 50%" },
  sgkakeru: { src: sgkakeruArt, objectPosition: "50% 50%" },
  sghikaru: { src: sghikaruArt, objectPosition: "50% 50%" },
  sgsatoru: { src: sgsatoruArt, objectPosition: "50% 50%" },
  sgnatsumi: { src: sgnatsumiArt, objectPosition: "50% 50%" },
  sghakase: { src: sghakaseArt, objectPosition: "50% 50%" },
  sgcharu: { src: sgcharuArt, objectPosition: "50% 50%" },
  sgspecter: { src: sgspecterArt, objectPosition: "50% 50%" },
  sgpiposaru: { src: sgpiposaruArt, objectPosition: "50% 50%" },
  sgpipotron: { src: sgpipotronArt, objectPosition: "50% 50%" },
  sgpipotronj: { src: sgpipotronjArt, objectPosition: "50% 50%" },
  sgpipotorong: { src: sgpipotorongArt, objectPosition: "50% 50%" },
};
