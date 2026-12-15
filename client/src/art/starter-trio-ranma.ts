// ポムケン / ミオリー / ハブロウ と らんま1/2のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import pomukenArt from "../assets/pomuken-art.webp";
import mioriArt from "../assets/miori-art.webp";
import haburouArt from "../assets/haburou-art.webp";
import ranmaArt from "../assets/ranma-art.webp";
import ranmaonnaArt from "../assets/ranmaonna-art.webp";
import akaneArt from "../assets/akane-art.webp";
import shampooArt from "../assets/shampoo-art.webp";
import ryogaArt from "../assets/ryoga-art.webp";
import ukyoArt from "../assets/ukyo-art.webp";
import tatewakiArt from "../assets/tatewaki-art.webp";
import mousseArt from "../assets/mousse-art.webp";
import happosaiArt from "../assets/happosai-art.webp";
import genmaArt from "../assets/genma-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  pomuken: { src: pomukenArt, objectPosition: "50% 50%" },
  miori: { src: mioriArt, objectPosition: "50% 50%" },
  haburou: { src: haburouArt, objectPosition: "50% 50%" },
  ranma: { src: ranmaArt, objectPosition: "50% 50%" },
  ranmaonna: { src: ranmaonnaArt, objectPosition: "50% 50%" },
  akane: { src: akaneArt, objectPosition: "50% 50%" },
  shampoo: { src: shampooArt, objectPosition: "50% 50%" },
  ryoga: { src: ryogaArt, objectPosition: "50% 50%" },
  ukyo: { src: ukyoArt, objectPosition: "50% 50%" },
  tatewaki: { src: tatewakiArt, objectPosition: "50% 50%" },
  mousse: { src: mousseArt, objectPosition: "50% 50%" },
  happosai: { src: happosaiArt, objectPosition: "50% 50%" },
  genma: { src: genmaArt, objectPosition: "50% 50%" },
};
