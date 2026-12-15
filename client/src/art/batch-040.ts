// バッチ40: にゃんこ大戦争残り8枚＋にじさんじ12枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ncdaraboArt from "../assets/ncdarabo-art.webp";
import nckasajizoArt from "../assets/nckasajizo-art.webp";
import ncmomotaroArt from "../assets/ncmomotaro-art.webp";
import ncurashimaArt from "../assets/ncurashima-art.webp";
import nckaguyaArt from "../assets/nckaguya-art.webp";
import nctsuruArt from "../assets/nctsuru-art.webp";
import ncnekolugaArt from "../assets/ncnekoluga-art.webp";
import ncashirugaArt from "../assets/ncashiruga-art.webp";
import njkaedeArt from "../assets/njkaede-art.webp";
import njgakuArt from "../assets/njgaku-art.webp";
import njkanaeArt from "../assets/njkanae-art.webp";
import njkuzuhaArt from "../assets/njkuzuha-art.webp";
import njsakuArt from "../assets/njsaku-art.webp";
import njhimawariArt from "../assets/njhimawari-art.webp";
import njyuikaArt from "../assets/njyuika-art.webp";
import njririmuArt from "../assets/njririmu-art.webp";
import njkizukuArt from "../assets/njkizuku-art.webp";
import njhayatoArt from "../assets/njhayato-art.webp";
import njminatoArt from "../assets/njminato-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ncdarabo: { src: ncdaraboArt, objectPosition: "50% 50%" },
  nckasajizo: { src: nckasajizoArt, objectPosition: "50% 50%" },
  ncmomotaro: { src: ncmomotaroArt, objectPosition: "50% 50%" },
  ncurashima: { src: ncurashimaArt, objectPosition: "50% 50%" },
  nckaguya: { src: nckaguyaArt, objectPosition: "50% 50%" },
  nctsuru: { src: nctsuruArt, objectPosition: "50% 50%" },
  ncnekoluga: { src: ncnekolugaArt, objectPosition: "50% 50%" },
  ncashiruga: { src: ncashirugaArt, objectPosition: "50% 50%" },
  njkaede: { src: njkaedeArt, objectPosition: "50% 50%" },
  njgaku: { src: njgakuArt, objectPosition: "50% 50%" },
  njkanae: { src: njkanaeArt, objectPosition: "50% 50%" },
  njkuzuha: { src: njkuzuhaArt, objectPosition: "50% 50%" },
  njsaku: { src: njsakuArt, objectPosition: "50% 50%" },
  njhimawari: { src: njhimawariArt, objectPosition: "50% 50%" },
  njyuika: { src: njyuikaArt, objectPosition: "50% 50%" },
  njririmu: { src: njririmuArt, objectPosition: "50% 50%" },
  njkizuku: { src: njkizukuArt, objectPosition: "50% 50%" },
  njhayato: { src: njhayatoArt, objectPosition: "50% 50%" },
  njminato: { src: njminatoArt, objectPosition: "50% 50%" },
};
