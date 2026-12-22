// 進撃の巨人のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import erenArt from "../assets/eren-art.webp";
import mikasaArt from "../assets/mikasa-art.webp";
import arminArt from "../assets/armin-art.webp";
import leviArt from "../assets/levi-art.webp";
import erwinArt from "../assets/erwin-art.webp";
import hangeArt from "../assets/hange-art.webp";
import sashaArt from "../assets/sasha-art.webp";
import reinerArt from "../assets/reiner-art.webp";
import christaArt from "../assets/christa2026-art-v1.webp"; // nda-christa-20261222
import historiaArt from "../assets/historia2026-art-v1.webp"; // nda-christa-20261222
import mikasa2026Art from "../assets/mikasa2026-art-v1.webp"; // nda-mikasa-20261222 トロスト区背景
import armin2026Art from "../assets/armin2026-art-v2.webp"; // nda-armin-20261222 トロスト区背景

export const ART: Record<string, { src: string; objectPosition: string }> = {
  eren: { src: erenArt, objectPosition: "50% 50%" },
  mikasa: { src: mikasaArt, objectPosition: "50% 50%" },
  armin: { src: arminArt, objectPosition: "50% 50%" },
  levi: { src: leviArt, objectPosition: "50% 50%" },
  erwin: { src: erwinArt, objectPosition: "50% 50%" },
  hange: { src: hangeArt, objectPosition: "50% 50%" },
  sasha: { src: sashaArt, objectPosition: "50% 50%" },
  reiner: { src: reinerArt, objectPosition: "50% 50%" },
  christa2026: { src: christaArt, objectPosition: "50% 50%" }, // nda-christa-20261222
  historia2026: { src: historiaArt, objectPosition: "50% 50%" }, // nda-christa-20261222
  mikasa2026: { src: mikasa2026Art, objectPosition: "50% 50%" }, // nda-mikasa-20261222
  armin2026: { src: armin2026Art, objectPosition: "50% 50%" }, // nda-armin-20261222
};
