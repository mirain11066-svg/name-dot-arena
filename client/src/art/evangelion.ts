// エヴァンゲリオンのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import shinjiArt from "../assets/shinji-art-v2.webp";
import reiArt from "../assets/rei-art.webp";
import asukaArt from "../assets/asuka-art.webp";
import asukaSoryuArt from "../assets/asuka-soryu-art-v1.webp"; // nda-asuka-two-v1
import asukaShikinamiArt from "../assets/asuka-shikinami-art-v1.webp";
import kaworuArt from "../assets/kaworu-art.webp";
import misatoArt from "../assets/misato-art.webp";
import gendoArt from "../assets/gendo-art.webp";
import eva01Art from "../assets/eva01-art.webp";
import eva02Art from "../assets/eva02-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  shinji: { src: shinjiArt, objectPosition: "50% 50%" },
  rei: { src: reiArt, objectPosition: "50% 50%" },
  asuka: { src: asukaSoryuArt, objectPosition: "50% 50%" }, // 旧speciesも新絵へ
  "asuka-soryu": { src: asukaSoryuArt, objectPosition: "50% 50%" },
  "asuka-shikinami": { src: asukaShikinamiArt, objectPosition: "50% 50%" },
  kaworu: { src: kaworuArt, objectPosition: "50% 50%" },
  misato: { src: misatoArt, objectPosition: "50% 50%" },
  gendo: { src: gendoArt, objectPosition: "50% 50%" },
  eva01: { src: eva01Art, objectPosition: "50% 50%" },
  eva02: { src: eva02Art, objectPosition: "50% 50%" },
};
