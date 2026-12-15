// ゆらぎ荘の幽奈さん残り + ケロロ軍曹 batchのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import yrchitoseArt from "../assets/yrchitose-art.webp";
import yroboroArt from "../assets/yroboro-art.webp";
import yrhyodoArt from "../assets/yrhyodo-art.webp";
import yrgenArt from "../assets/yrgen-art.webp";
import yrkaruraArt from "../assets/yrkarura-art.webp";
import yrharumuArt from "../assets/yrharumu-art.webp";
import yrmatoraArt from "../assets/yrmatora-art.webp";
import yrshakuhitoArt from "../assets/yrshakuhito-art.webp";
import yryayamomArt from "../assets/yryayamom-art.webp";
import yrryuzenArt from "../assets/yrryuzen-art.webp";
import yrhibariArt from "../assets/yrhibari-art.webp";
import yryunagiArt from "../assets/yryunagi-art.webp";
import yryuunadadArt from "../assets/yryuunadad-art.webp";
import yryuunamomArt from "../assets/yryuunamom-art.webp";
import krtamamaArt from "../assets/krtamama-art.webp";
import krkururuArt from "../assets/krkururu-art.webp";
import krdororoArt from "../assets/krdororo-art.webp";
import krfuyukiArt from "../assets/krfuyuki-art.webp";
import krnatsumiArt from "../assets/krnatsumi-art.webp";
import krakiArt from "../assets/kraki-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  yrchitose: { src: yrchitoseArt, objectPosition: "50% 50%" },
  yroboro: { src: yroboroArt, objectPosition: "50% 50%" },
  yrhyodo: { src: yrhyodoArt, objectPosition: "50% 50%" },
  yrgen: { src: yrgenArt, objectPosition: "50% 50%" },
  yrkarura: { src: yrkaruraArt, objectPosition: "50% 50%" },
  yrharumu: { src: yrharumuArt, objectPosition: "50% 50%" },
  yrmatora: { src: yrmatoraArt, objectPosition: "50% 50%" },
  yrshakuhito: { src: yrshakuhitoArt, objectPosition: "50% 50%" },
  yryayamom: { src: yryayamomArt, objectPosition: "50% 50%" },
  yrryuzen: { src: yrryuzenArt, objectPosition: "50% 50%" },
  yrhibari: { src: yrhibariArt, objectPosition: "50% 50%" },
  yryunagi: { src: yryunagiArt, objectPosition: "50% 50%" },
  yryuunadad: { src: yryuunadadArt, objectPosition: "50% 50%" },
  yryuunamom: { src: yryuunamomArt, objectPosition: "50% 50%" },
  krtamama: { src: krtamamaArt, objectPosition: "50% 50%" },
  krkururu: { src: krkururuArt, objectPosition: "50% 50%" },
  krdororo: { src: krdororoArt, objectPosition: "50% 50%" },
  krfuyuki: { src: krfuyukiArt, objectPosition: "50% 50%" },
  krnatsumi: { src: krnatsumiArt, objectPosition: "50% 50%" },
  kraki: { src: krakiArt, objectPosition: "50% 50%" },
};
