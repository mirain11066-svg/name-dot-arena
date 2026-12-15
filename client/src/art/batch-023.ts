// バッチ23: FF14残り + FF15 + 原神繰り上げのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ff14kanneArt from "../assets/ff14kanne-art.webp";
import ff14aymericArt from "../assets/ff14aymeric-art.webp";
import ff14elidibusArt from "../assets/ff14elidibus-art.webp";
import ff14hydaelynArt from "../assets/ff14hydaelyn-art.webp";
import ff15ravusArt from "../assets/ff15ravus-art.webp";
import ff15regisArt from "../assets/ff15regis-art.webp";
import ff15cindyArt from "../assets/ff15cindy-art.webp";
import ff15araneaArt from "../assets/ff15aranea-art.webp";
import ff15talcottArt from "../assets/ff15talcott-art.webp";
import ff15umbraArt from "../assets/ff15umbra-art.webp";
import ff15jaredArt from "../assets/ff15jared-art.webp";
import ff15iedolasArt from "../assets/ff15iedolas-art.webp";
import ff15nyxArt from "../assets/ff15nyx-art.webp";
import ff15libertusArt from "../assets/ff15libertus-art.webp";
import gsaetherArt from "../assets/gsaether-art.webp";
import gslumineArt from "../assets/gslumine-art.webp";
import gsamberArt from "../assets/gsamber-art.webp";
import gskaeyaArt from "../assets/gskaeya-art.webp";
import gsdilucArt from "../assets/gsdiluc-art.webp";
import gsventiArt from "../assets/gsventi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ff14kanne: { src: ff14kanneArt, objectPosition: "50% 50%" },
  ff14aymeric: { src: ff14aymericArt, objectPosition: "50% 50%" },
  ff14elidibus: { src: ff14elidibusArt, objectPosition: "50% 50%" },
  ff14hydaelyn: { src: ff14hydaelynArt, objectPosition: "50% 50%" },
  ff15ravus: { src: ff15ravusArt, objectPosition: "50% 50%" },
  ff15regis: { src: ff15regisArt, objectPosition: "50% 50%" },
  ff15cindy: { src: ff15cindyArt, objectPosition: "50% 50%" },
  ff15aranea: { src: ff15araneaArt, objectPosition: "50% 50%" },
  ff15talcott: { src: ff15talcottArt, objectPosition: "50% 50%" },
  ff15umbra: { src: ff15umbraArt, objectPosition: "50% 50%" },
  ff15jared: { src: ff15jaredArt, objectPosition: "50% 50%" },
  ff15iedolas: { src: ff15iedolasArt, objectPosition: "50% 50%" },
  ff15nyx: { src: ff15nyxArt, objectPosition: "50% 50%" },
  ff15libertus: { src: ff15libertusArt, objectPosition: "50% 50%" },
  gsaether: { src: gsaetherArt, objectPosition: "50% 50%" },
  gslumine: { src: gslumineArt, objectPosition: "50% 50%" },
  gsamber: { src: gsamberArt, objectPosition: "50% 50%" },
  gskaeya: { src: gskaeyaArt, objectPosition: "50% 50%" },
  gsdiluc: { src: gsdilucArt, objectPosition: "50% 50%" },
  gsventi: { src: gsventiArt, objectPosition: "50% 50%" },
};
