// 自動作品タスク バッチ16 (2026-12-11): ドラゴンズドグマ残り +のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ddurdragonArt from "../assets/ddurdragon-art.webp";
import dddisaArt from "../assets/dddisa-art.webp";
import ddnadiniaArt from "../assets/ddnadinia-art.webp";
import dodangelArt from "../assets/dodangel-art.webp";
import dodfuriaeArt from "../assets/dodfuriae-art.webp";
import dodinuartArt from "../assets/dodinuart-art.webp";
import dodverdeletArt from "../assets/dodverdelet-art.webp";
import dodariochArt from "../assets/dodarioch-art.webp";
import dodleonardArt from "../assets/dodleonard-art.webp";
import dodseereArt from "../assets/dodseere-art.webp";
import dodmanahArt from "../assets/dodmanah-art.webp";
import dodnoweArt from "../assets/dodnowe-art.webp";
import doderisArt from "../assets/doderis-art.webp";
import dodurickArt from "../assets/dodurick-art.webp";
import dodgismorArt from "../assets/dodgismor-art.webp";
import dodhanchArt from "../assets/dodhanch-art.webp";
import dodlegnaArt from "../assets/dodlegna-art.webp";
import dodzeroArt from "../assets/dodzero-art.webp";
import dodoneArt from "../assets/dodone-art.webp";
import dodtwoArt from "../assets/dodtwo-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ddurdragon: { src: ddurdragonArt, objectPosition: "50% 50%" },
  dddisa: { src: dddisaArt, objectPosition: "50% 50%" },
  ddnadinia: { src: ddnadiniaArt, objectPosition: "50% 50%" },
  dodangel: { src: dodangelArt, objectPosition: "50% 50%" },
  dodfuriae: { src: dodfuriaeArt, objectPosition: "50% 50%" },
  dodinuart: { src: dodinuartArt, objectPosition: "50% 50%" },
  dodverdelet: { src: dodverdeletArt, objectPosition: "50% 50%" },
  dodarioch: { src: dodariochArt, objectPosition: "50% 50%" },
  dodleonard: { src: dodleonardArt, objectPosition: "50% 50%" },
  dodseere: { src: dodseereArt, objectPosition: "50% 50%" },
  dodmanah: { src: dodmanahArt, objectPosition: "50% 50%" },
  dodnowe: { src: dodnoweArt, objectPosition: "50% 50%" },
  doderis: { src: doderisArt, objectPosition: "50% 50%" },
  dodurick: { src: dodurickArt, objectPosition: "50% 50%" },
  dodgismor: { src: dodgismorArt, objectPosition: "50% 50%" },
  dodhanch: { src: dodhanchArt, objectPosition: "50% 50%" },
  dodlegna: { src: dodlegnaArt, objectPosition: "50% 50%" },
  dodzero: { src: dodzeroArt, objectPosition: "50% 50%" },
  dodone: { src: dodoneArt, objectPosition: "50% 50%" },
  dodtwo: { src: dodtwoArt, objectPosition: "50% 50%" },
};
