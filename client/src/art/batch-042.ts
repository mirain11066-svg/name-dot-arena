// バッチ42: ペルソナ3残り6枚＋ペルソナ4 13枚＋イカゲーム1枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import p3maikoArt from "../assets/p3maiko-art.webp";
import p3bunkichiArt from "../assets/p3bunkichi-art.webp";
import p3mitsukoArt from "../assets/p3mitsuko-art.webp";
import p3mutatsuArt from "../assets/p3mutatsu-art.webp";
import p3tanakaArt from "../assets/p3tanaka-art.webp";
import p3ykoArt from "../assets/p3yko-art.webp";
import p4kashiwagiArt from "../assets/p4kashiwagi-art.webp";
import p4naokiArt from "../assets/p4naoki-art.webp";
import p4aiArt from "../assets/p4ai-art.webp";
import p4daisukeArt from "../assets/p4daisuke-art.webp";
import p4kouArt from "../assets/p4kou-art.webp";
import p4ayaneArt from "../assets/p4ayane-art.webp";
import p4sayokoArt from "../assets/p4sayoko-art.webp";
import p4eriArt from "../assets/p4eri-art.webp";
import p4foxArt from "../assets/p4fox-art.webp";
import p4mayumiArt from "../assets/p4mayumi-art.webp";
import p4namatameArt from "../assets/p4namatame-art.webp";
import p4amenosagiriArt from "../assets/p4amenosagiri-art.webp";
import p4izanamiArt from "../assets/p4izanami-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  p3maiko: { src: p3maikoArt, objectPosition: "50% 50%" },
  p3bunkichi: { src: p3bunkichiArt, objectPosition: "50% 50%" },
  p3mitsuko: { src: p3mitsukoArt, objectPosition: "50% 50%" },
  p3mutatsu: { src: p3mutatsuArt, objectPosition: "50% 50%" },
  p3tanaka: { src: p3tanakaArt, objectPosition: "50% 50%" },
  p3yko: { src: p3ykoArt, objectPosition: "50% 50%" },
  p4kashiwagi: { src: p4kashiwagiArt, objectPosition: "50% 50%" },
  p4naoki: { src: p4naokiArt, objectPosition: "50% 50%" },
  p4ai: { src: p4aiArt, objectPosition: "50% 50%" },
  p4daisuke: { src: p4daisukeArt, objectPosition: "50% 50%" },
  p4kou: { src: p4kouArt, objectPosition: "50% 50%" },
  p4ayane: { src: p4ayaneArt, objectPosition: "50% 50%" },
  p4sayoko: { src: p4sayokoArt, objectPosition: "50% 50%" },
  p4eri: { src: p4eriArt, objectPosition: "50% 50%" },
  p4fox: { src: p4foxArt, objectPosition: "50% 50%" },
  p4mayumi: { src: p4mayumiArt, objectPosition: "50% 50%" },
  p4namatame: { src: p4namatameArt, objectPosition: "50% 50%" },
  p4amenosagiri: { src: p4amenosagiriArt, objectPosition: "50% 50%" },
  p4izanami: { src: p4izanamiArt, objectPosition: "50% 50%" },
};
