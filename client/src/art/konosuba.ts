// この素晴らしい世界に祝福を！のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import kazumaArt from "../assets/kazuma-art.webp";
import aquaArt from "../assets/aqua-art.webp";
import meguminArt from "../assets/megumin-art.webp";
import darknessksArt from "../assets/darknessks-art.webp";
import wizArt from "../assets/wiz-art.webp";
import yunyunArt from "../assets/yunyun-art.webp";
import erisksArt from "../assets/erisks-art.webp";
import vanirArt from "../assets/vanir-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  kazuma: { src: kazumaArt, objectPosition: "50% 50%" },
  aqua: { src: aquaArt, objectPosition: "50% 50%" },
  megumin: { src: meguminArt, objectPosition: "50% 50%" },
  darknessks: { src: darknessksArt, objectPosition: "50% 50%" },
  wiz: { src: wizArt, objectPosition: "50% 50%" },
  yunyun: { src: yunyunArt, objectPosition: "50% 50%" },
  erisks: { src: erisksArt, objectPosition: "50% 50%" },
  vanir: { src: vanirArt, objectPosition: "50% 50%" },
};
