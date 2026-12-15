// バッチ30: FGO残り4 + ホロライブ14 + テラフォーマーズ先頭2のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import fgoishtarArt from "../assets/fgoishtar-art.webp";
import fgoereshkigalArt from "../assets/fgoereshkigal-art.webp";
import fgomordredArt from "../assets/fgomordred-art.webp";
import fgooberonArt from "../assets/fgooberon-art.webp";
import hlsoraArt from "../assets/hlsora-art.webp";
import hlrobocoArt from "../assets/hlroboco-art.webp";
import hlazkiArt from "../assets/hlazki-art.webp";
import hlmatsuriArt from "../assets/hlmatsuri-art.webp";
import hlayameArt from "../assets/hlayame-art.webp";
import hlsubaruArt from "../assets/hlsubaru-art.webp";
import hlmioArt from "../assets/hlmio-art.webp";
import hlokayuArt from "../assets/hlokayu-art.webp";
import hlflareArt from "../assets/hlflare-art.webp";
import hlnoelArt from "../assets/hlnoel-art.webp";
import hlwatameArt from "../assets/hlwatame-art.webp";
import hltowaArt from "../assets/hltowa-art.webp";
import hllamyArt from "../assets/hllamy-art.webp";
import hlbotanArt from "../assets/hlbotan-art.webp";
import tfakariArt from "../assets/tfakari-art.webp";
import tfshokichiArt from "../assets/tfshokichi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  fgoishtar: { src: fgoishtarArt, objectPosition: "50% 50%" },
  fgoereshkigal: { src: fgoereshkigalArt, objectPosition: "50% 50%" },
  fgomordred: { src: fgomordredArt, objectPosition: "50% 50%" },
  fgooberon: { src: fgooberonArt, objectPosition: "50% 50%" },
  hlsora: { src: hlsoraArt, objectPosition: "50% 50%" },
  hlroboco: { src: hlrobocoArt, objectPosition: "50% 50%" },
  hlazki: { src: hlazkiArt, objectPosition: "50% 50%" },
  hlmatsuri: { src: hlmatsuriArt, objectPosition: "50% 50%" },
  hlayame: { src: hlayameArt, objectPosition: "50% 50%" },
  hlsubaru: { src: hlsubaruArt, objectPosition: "50% 50%" },
  hlmio: { src: hlmioArt, objectPosition: "50% 50%" },
  hlokayu: { src: hlokayuArt, objectPosition: "50% 50%" },
  hlflare: { src: hlflareArt, objectPosition: "50% 50%" },
  hlnoel: { src: hlnoelArt, objectPosition: "50% 50%" },
  hlwatame: { src: hlwatameArt, objectPosition: "50% 50%" },
  hltowa: { src: hltowaArt, objectPosition: "50% 50%" },
  hllamy: { src: hllamyArt, objectPosition: "50% 50%" },
  hlbotan: { src: hlbotanArt, objectPosition: "50% 50%" },
  tfakari: { src: tfakariArt, objectPosition: "50% 50%" },
  tfshokichi: { src: tfshokichiArt, objectPosition: "50% 50%" },
};
