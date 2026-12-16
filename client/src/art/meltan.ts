// メルタン・メルメタル (player spec 2026-12-11)のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ffbehemothArt from "../assets/ffbehemoth-art.webp";
import vergoArt from "../assets/vergo-art.webp";
import fujitoraArt from "../assets/fujitora-art.webp";
import meltanArt from "../assets/meltan-art.webp";
import melmetalArt from "../assets/melmetal-art.webp";
import melmetalGigantamaxArt from "../assets/melmetal-gigantamax-art.webp";
import araichuArt from "../assets/araichu-art.webp";
import carnivineArt from "../assets/carnivine-art.webp";
import mstyakumoreisoArt from "../assets/mstyakumoreiso-art.webp";
import mrfmariaArt from "../assets/mrfmaria-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ffbehemoth: { src: ffbehemothArt, objectPosition: "30% 50%" },
  vergo: { src: vergoArt, objectPosition: "50% 50%" },
  fujitora: { src: fujitoraArt, objectPosition: "50% 50%" },
  meltan: { src: meltanArt, objectPosition: "50% 50%" },
  melmetal: { src: melmetalArt, objectPosition: "50% 50%" },
  "melmetal-gigantamax": { src: melmetalGigantamaxArt, objectPosition: "50% 50%" },
  araichu: { src: araichuArt, objectPosition: "50% 50%" },
  carnivine: { src: carnivineArt, objectPosition: "50% 50%" },
  mstyakumoreiso: { src: mstyakumoreisoArt, objectPosition: "50% 50%" },
  mrfmaria: { src: mrfmariaArt, objectPosition: "50% 50%" },
};
