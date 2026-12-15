// 僕は友達が少ない残り + ぼくたちは勉強ができない batchのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import hgmariaArt from "../assets/hgmaria-art.webp";
import hgkateArt from "../assets/hgkate-art.webp";
import hgaoiArt from "../assets/hgaoi-art.webp";
import hghinaArt from "../assets/hghina-art.webp";
import hgstellaArt from "../assets/hgstella-art.webp";
import hgtenmaArt from "../assets/hgtenma-art.webp";
import hghayatoArt from "../assets/hghayato-art.webp";
import hghasegamomArt from "../assets/hghasegamom-art.webp";
import hgbutlerArt from "../assets/hgbutler-art.webp";
import hgyozomomArt from "../assets/hgyozomom-art.webp";
import hgsenamomArt from "../assets/hgsenamom-art.webp";
import hgsenabroArt from "../assets/hgsenabro-art.webp";
import hgricadadArt from "../assets/hgricadad-art.webp";
import hgyukimomArt from "../assets/hgyukimom-art.webp";
import bbnariyukiArt from "../assets/bbnariyuki-art.webp";
import bbfuminoArt from "../assets/bbfumino-art.webp";
import bbrizuArt from "../assets/bbrizu-art.webp";
import bburukaArt from "../assets/bburuka-art.webp";
import bbmafuyuArt from "../assets/bbmafuyu-art.webp";
import bbasumiArt from "../assets/bbasumi-art.webp";
import bbakariArt from "../assets/bbakari-art.webp";
import bbsekijoArt from "../assets/bbsekijo-art.webp";
import bbchinamiArt from "../assets/bbchinami-art.webp";
import bbmizukiArt from "../assets/bbmizuki-art.webp";
import bbkazukiArt from "../assets/bbkazuki-art.webp";
import bbhanaeArt from "../assets/bbhanae-art.webp";
import bbrizudadArt from "../assets/bbrizudad-art.webp";
import bbrizumomArt from "../assets/bbrizumom-art.webp";
import bburukamomArt from "../assets/bburukamom-art.webp";
import bburukadadArt from "../assets/bburukadad-art.webp";
import bbmiharuArt from "../assets/bbmiharu-art.webp";
import bbmafuyumomArt from "../assets/bbmafuyumom-art.webp";
import bbmafuyudadArt from "../assets/bbmafuyudad-art.webp";
import yrkogarashiArt from "../assets/yrkogarashi-art.webp";
import yryuunaArt from "../assets/yryuuna-art.webp";
import yrchisakiArt from "../assets/yrchisaki-art.webp";
import yrsagiriArt from "../assets/yrsagiri-art.webp";
import yrnonkoArt from "../assets/yrnonko-art.webp";
import yryayaArt from "../assets/yryaya-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  hgmaria: { src: hgmariaArt, objectPosition: "50% 50%" },
  hgkate: { src: hgkateArt, objectPosition: "50% 50%" },
  hgaoi: { src: hgaoiArt, objectPosition: "50% 50%" },
  hghina: { src: hghinaArt, objectPosition: "50% 50%" },
  hgstella: { src: hgstellaArt, objectPosition: "50% 50%" },
  hgtenma: { src: hgtenmaArt, objectPosition: "50% 50%" },
  hghayato: { src: hghayatoArt, objectPosition: "50% 50%" },
  hghasegamom: { src: hghasegamomArt, objectPosition: "50% 50%" },
  hgbutler: { src: hgbutlerArt, objectPosition: "50% 50%" },
  hgyozomom: { src: hgyozomomArt, objectPosition: "50% 50%" },
  hgsenamom: { src: hgsenamomArt, objectPosition: "50% 50%" },
  hgsenabro: { src: hgsenabroArt, objectPosition: "50% 50%" },
  hgricadad: { src: hgricadadArt, objectPosition: "50% 50%" },
  hgyukimom: { src: hgyukimomArt, objectPosition: "50% 50%" },
  bbnariyuki: { src: bbnariyukiArt, objectPosition: "50% 50%" },
  bbfumino: { src: bbfuminoArt, objectPosition: "50% 50%" },
  bbrizu: { src: bbrizuArt, objectPosition: "50% 50%" },
  bburuka: { src: bburukaArt, objectPosition: "50% 50%" },
  bbmafuyu: { src: bbmafuyuArt, objectPosition: "50% 50%" },
  bbasumi: { src: bbasumiArt, objectPosition: "50% 50%" },
  bbakari: { src: bbakariArt, objectPosition: "50% 50%" },
  bbsekijo: { src: bbsekijoArt, objectPosition: "50% 50%" },
  bbchinami: { src: bbchinamiArt, objectPosition: "50% 50%" },
  bbmizuki: { src: bbmizukiArt, objectPosition: "50% 50%" },
  bbkazuki: { src: bbkazukiArt, objectPosition: "50% 50%" },
  bbhanae: { src: bbhanaeArt, objectPosition: "50% 50%" },
  bbrizudad: { src: bbrizudadArt, objectPosition: "50% 50%" },
  bbrizumom: { src: bbrizumomArt, objectPosition: "50% 50%" },
  bburukamom: { src: bburukamomArt, objectPosition: "50% 50%" },
  bburukadad: { src: bburukadadArt, objectPosition: "50% 50%" },
  bbmiharu: { src: bbmiharuArt, objectPosition: "50% 50%" },
  bbmafuyumom: { src: bbmafuyumomArt, objectPosition: "50% 50%" },
  bbmafuyudad: { src: bbmafuyudadArt, objectPosition: "50% 50%" },
  yrkogarashi: { src: yrkogarashiArt, objectPosition: "50% 50%" },
  yryuuna: { src: yryuunaArt, objectPosition: "50% 50%" },
  yrchisaki: { src: yrchisakiArt, objectPosition: "50% 50%" },
  yrsagiri: { src: yrsagiriArt, objectPosition: "50% 50%" },
  yrnonko: { src: yrnonkoArt, objectPosition: "50% 50%" },
  yryaya: { src: yryayaArt, objectPosition: "50% 50%" },
};
