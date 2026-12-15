// バッチ51: 白猫プロジェクト残り2枚＋ラスト・オブ・アス18枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import snfenekkaArt from "../assets/snfenekka-art.webp";
import snkoruneArt from "../assets/snkorune-art.webp";
import tltessArt from "../assets/tltess-art.webp";
import tltommyArt from "../assets/tltommy-art.webp";
import tlmarleneArt from "../assets/tlmarlene-art.webp";
import tlbillArt from "../assets/tlbill-art.webp";
import tlhenryArt from "../assets/tlhenry-art.webp";
import tlsamArt from "../assets/tlsam-art.webp";
import tlrileyArt from "../assets/tlriley-art.webp";
import tldavidArt from "../assets/tldavid-art.webp";
import tlabbyArt from "../assets/tlabby-art.webp";
import tldinaArt from "../assets/tldina-art.webp";
import tljesseArt from "../assets/tljesse-art.webp";
import tllevArt from "../assets/tllev-art.webp";
import tlyaraArt from "../assets/tlyara-art.webp";
import tlowenArt from "../assets/tlowen-art.webp";
import tlmelArt from "../assets/tlmel-art.webp";
import tlnoraArt from "../assets/tlnora-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  snfenekka: { src: snfenekkaArt, objectPosition: "50% 50%" },
  snkorune: { src: snkoruneArt, objectPosition: "50% 50%" },
  tltess: { src: tltessArt, objectPosition: "50% 50%" },
  tltommy: { src: tltommyArt, objectPosition: "50% 50%" },
  tlmarlene: { src: tlmarleneArt, objectPosition: "50% 50%" },
  tlbill: { src: tlbillArt, objectPosition: "50% 50%" },
  tlhenry: { src: tlhenryArt, objectPosition: "50% 50%" },
  tlsam: { src: tlsamArt, objectPosition: "50% 50%" },
  tlriley: { src: tlrileyArt, objectPosition: "50% 50%" },
  tldavid: { src: tldavidArt, objectPosition: "50% 50%" },
  tlabby: { src: tlabbyArt, objectPosition: "50% 50%" },
  tldina: { src: tldinaArt, objectPosition: "50% 50%" },
  tljesse: { src: tljesseArt, objectPosition: "50% 50%" },
  tllev: { src: tllevArt, objectPosition: "50% 50%" },
  tlyara: { src: tlyaraArt, objectPosition: "50% 50%" },
  tlowen: { src: tlowenArt, objectPosition: "50% 50%" },
  tlmel: { src: tlmelArt, objectPosition: "50% 50%" },
  tlnora: { src: tlnoraArt, objectPosition: "50% 50%" },
};
