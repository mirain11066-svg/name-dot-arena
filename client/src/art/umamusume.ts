// ウマ娘 プリティーダービーのカード絵。
import smartFalconArt from "../assets/smartfalcon2026-art-v1.webp"; // nda-falcon-20261222 ピンクライブステージ
import eishinFlashArt from "../assets/eishinflash2026-art-v1.webp"; // nda-eishin-20261222 競馬場の芝
import sakuraLaurelArt from "../assets/sakuralaurel2026-art-v1.webp"; // nda-sakura-20261222 虹色エフェクト残し
import naritaTopRoadArt from "../assets/naritatoproad2026-art-v1.webp"; // nda-narita-20261222 競馬場の芝
import mejiroArdanArt from "../assets/mejiroardan2026-art-v1.webp"; // nda-ardan-20261222 競馬場の芝・紙吹雪
import kitasanBlackArt from "../assets/kitasanblack2026-art-v1.webp"; // nda-kitasan-20261222 競馬場の芝・紙吹雪

export const ART: Record<string, { src: string; objectPosition: string }> = {
  smartfalcon2026: { src: smartFalconArt, objectPosition: "50% 50%" }, // nda-falcon-20261222
  eishinflash2026: { src: eishinFlashArt, objectPosition: "50% 50%" }, // nda-eishin-20261222
  sakuralaurel2026: { src: sakuraLaurelArt, objectPosition: "50% 50%" }, // nda-sakura-20261222
  naritatoproad2026: { src: naritaTopRoadArt, objectPosition: "50% 50%" }, // nda-narita-20261222
  mejiroardan2026: { src: mejiroArdanArt, objectPosition: "50% 50%" }, // nda-ardan-20261222
  kitasanblack2026: { src: kitasanBlackArt, objectPosition: "50% 50%" }, // nda-kitasan-20261222
};
