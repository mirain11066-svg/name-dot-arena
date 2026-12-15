// バッチ52: ラスト・オブ・アス残り2枚＋ゴースト・オブ・ツシマ18枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tlmannyArt from "../assets/tlmanny-art.webp";
import tlisaacArt from "../assets/tlisaac-art.webp";
import gotjinArt from "../assets/gotjin-art.webp";
import gotshimuraArt from "../assets/gotshimura-art.webp";
import gotyunaArt from "../assets/gotyuna-art.webp";
import gottakaArt from "../assets/gottaka-art.webp";
import gotmasakoArt from "../assets/gotmasako-art.webp";
import gotishikawaArt from "../assets/gotishikawa-art.webp";
import gotryuzoArt from "../assets/gotryuzo-art.webp";
import gotnorioArt from "../assets/gotnorio-art.webp";
import gotharunobuArt from "../assets/gotharunobu-art.webp";
import gotkhotunArt from "../assets/gotkhotun-art.webp";
import gotkhancloseArt from "../assets/gotkhanclose-art.webp";
import gotadachisamuraiArt from "../assets/gotadachisamurai-art.webp";
import gotyurikoArt from "../assets/gotyuriko-art.webp";
import gottomoeArt from "../assets/gottomoe-art.webp";
import gotyarikawamonkArt from "../assets/gotyarikawamonk-art.webp";
import gotkenjiArt from "../assets/gotkenji-art.webp";
import gotmanzoArt from "../assets/gotmanzo-art.webp";
import gotbiwaArt from "../assets/gotbiwa-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tlmanny: { src: tlmannyArt, objectPosition: "50% 50%" },
  tlisaac: { src: tlisaacArt, objectPosition: "50% 50%" },
  gotjin: { src: gotjinArt, objectPosition: "50% 50%" },
  gotshimura: { src: gotshimuraArt, objectPosition: "50% 50%" },
  gotyuna: { src: gotyunaArt, objectPosition: "50% 50%" },
  gottaka: { src: gottakaArt, objectPosition: "50% 50%" },
  gotmasako: { src: gotmasakoArt, objectPosition: "50% 50%" },
  gotishikawa: { src: gotishikawaArt, objectPosition: "50% 50%" },
  gotryuzo: { src: gotryuzoArt, objectPosition: "50% 50%" },
  gotnorio: { src: gotnorioArt, objectPosition: "50% 50%" },
  gotharunobu: { src: gotharunobuArt, objectPosition: "50% 50%" },
  gotkhotun: { src: gotkhotunArt, objectPosition: "50% 50%" },
  gotkhanclose: { src: gotkhancloseArt, objectPosition: "50% 50%" },
  gotadachisamurai: { src: gotadachisamuraiArt, objectPosition: "50% 50%" },
  gotyuriko: { src: gotyurikoArt, objectPosition: "50% 50%" },
  gottomoe: { src: gottomoeArt, objectPosition: "50% 50%" },
  gotyarikawamonk: { src: gotyarikawamonkArt, objectPosition: "50% 50%" },
  gotkenji: { src: gotkenjiArt, objectPosition: "50% 50%" },
  gotmanzo: { src: gotmanzoArt, objectPosition: "50% 50%" },
  gotbiwa: { src: gotbiwaArt, objectPosition: "50% 50%" },
};
