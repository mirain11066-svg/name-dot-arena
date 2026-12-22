// ウマ娘 プリティーダービーのカード絵。
import smartFalconArt from "../assets/smartfalcon2026-art-v1.webp"; // nda-falcon-20261222 ピンクライブステージ
import eishinFlashArt from "../assets/eishinflash2026-art-v1.webp"; // nda-eishin-20261222 競馬場の芝
import sakuraLaurelArt from "../assets/sakuralaurel2026-art-v1.webp"; // nda-sakura-20261222 虹色エフェクト残し

export const ART: Record<string, { src: string; objectPosition: string }> = {
  smartfalcon2026: { src: smartFalconArt, objectPosition: "50% 50%" }, // nda-falcon-20261222
  eishinflash2026: { src: eishinFlashArt, objectPosition: "50% 50%" }, // nda-eishin-20261222
  sakuralaurel2026: { src: sakuraLaurelArt, objectPosition: "50% 50%" }, // nda-sakura-20261222
};
