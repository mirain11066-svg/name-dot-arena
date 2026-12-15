// バッチ41: にじさんじ残り6枚＋ペルソナ3 14枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import njharuArt from "../assets/njharu-art.webp";
import njsaraArt from "../assets/njsara-art.webp";
import njsalomeArt from "../assets/njsalome-art.webp";
import njangeArt from "../assets/njange-art.webp";
import njtokoArt from "../assets/njtoko-art.webp";
import njlizeArt from "../assets/njlize-art.webp";
import p3takayaArt from "../assets/p3takaya-art.webp";
import p3jinArt from "../assets/p3jin-art.webp";
import p3chidoriArt from "../assets/p3chidori-art.webp";
import p3pharosArt from "../assets/p3pharos-art.webp";
import p3toriumiArt from "../assets/p3toriumi-art.webp";
import p3kenjiArt from "../assets/p3kenji-art.webp";
import p3yukoArt from "../assets/p3yuko-art.webp";
import p3chihiroArt from "../assets/p3chihiro-art.webp";
import p3keisukeArt from "../assets/p3keisuke-art.webp";
import p3bebeArt from "../assets/p3bebe-art.webp";
import p3nozomiArt from "../assets/p3nozomi-art.webp";
import p3mamoruArt from "../assets/p3mamoru-art.webp";
import p3akinariArt from "../assets/p3akinari-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  njharu: { src: njharuArt, objectPosition: "50% 50%" },
  njsara: { src: njsaraArt, objectPosition: "50% 50%" },
  njsalome: { src: njsalomeArt, objectPosition: "50% 50%" },
  njange: { src: njangeArt, objectPosition: "50% 50%" },
  njtoko: { src: njtokoArt, objectPosition: "50% 50%" },
  njlize: { src: njlizeArt, objectPosition: "50% 50%" },
  p3takaya: { src: p3takayaArt, objectPosition: "50% 50%" },
  p3jin: { src: p3jinArt, objectPosition: "50% 50%" },
  p3chidori: { src: p3chidoriArt, objectPosition: "50% 50%" },
  p3pharos: { src: p3pharosArt, objectPosition: "50% 50%" },
  p3toriumi: { src: p3toriumiArt, objectPosition: "50% 50%" },
  p3kenji: { src: p3kenjiArt, objectPosition: "50% 50%" },
  p3yuko: { src: p3yukoArt, objectPosition: "50% 50%" },
  p3chihiro: { src: p3chihiroArt, objectPosition: "50% 50%" },
  p3keisuke: { src: p3keisukeArt, objectPosition: "50% 50%" },
  p3bebe: { src: p3bebeArt, objectPosition: "50% 50%" },
  p3nozomi: { src: p3nozomiArt, objectPosition: "50% 50%" },
  p3mamoru: { src: p3mamoruArt, objectPosition: "50% 50%" },
  p3akinari: { src: p3akinariArt, objectPosition: "50% 50%" },
};
