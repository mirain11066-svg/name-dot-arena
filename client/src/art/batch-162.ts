// バッチ162: 東方Project続き20枚(清蘭〜玉造魅須丸。ドレミー・スイート・純狐・ヘカーティア・摩多羅隠岐奈・埴安神袿姫は追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。ミケは三家田涼佳と衝突するため作品選択候補に追加し既存上書きなし。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import thseiranArt from "../assets/thseiran-art.webp";
import thringoArt from "../assets/thringo-art.webp";
import thsagumeArt from "../assets/thsagume-art.webp";
import thclownpieceArt from "../assets/thclownpiece-art.webp";
import theternityArt from "../assets/theternity-art.webp";
import thnemunoArt from "../assets/thnemuno-art.webp";
import thaunArt from "../assets/thaun-art.webp";
import thnarumiArt from "../assets/thnarumi-art.webp";
import thsatonoArt from "../assets/thsatono-art.webp";
import thmaiArt from "../assets/thmai-art.webp";
import theikaArt from "../assets/theika-art.webp";
import thurumiArt from "../assets/thurumi-art.webp";
import thkutakaArt from "../assets/thkutaka-art.webp";
import thyachieArt from "../assets/thyachie-art.webp";
import thmayumiArt from "../assets/thmayumi-art.webp";
import thsakiArt from "../assets/thsaki-art.webp";
import thmikeArt from "../assets/thmike-art.webp";
import thtakaneArt from "../assets/thtakane-art.webp";
import thsannyoArt from "../assets/thsannyo-art.webp";
import thmisumaruArt from "../assets/thmisumaru-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  thseiran: { src: thseiranArt, objectPosition: "50% 50%" },
  thringo: { src: thringoArt, objectPosition: "50% 50%" },
  thsagume: { src: thsagumeArt, objectPosition: "50% 50%" },
  thclownpiece: { src: thclownpieceArt, objectPosition: "50% 50%" },
  theternity: { src: theternityArt, objectPosition: "50% 50%" },
  thnemuno: { src: thnemunoArt, objectPosition: "50% 50%" },
  thaun: { src: thaunArt, objectPosition: "50% 50%" },
  thnarumi: { src: thnarumiArt, objectPosition: "50% 50%" },
  thsatono: { src: thsatonoArt, objectPosition: "50% 50%" },
  thmai: { src: thmaiArt, objectPosition: "50% 50%" },
  theika: { src: theikaArt, objectPosition: "50% 50%" },
  thurumi: { src: thurumiArt, objectPosition: "50% 50%" },
  thkutaka: { src: thkutakaArt, objectPosition: "50% 50%" },
  thyachie: { src: thyachieArt, objectPosition: "50% 50%" },
  thmayumi: { src: thmayumiArt, objectPosition: "50% 50%" },
  thsaki: { src: thsakiArt, objectPosition: "50% 50%" },
  thmike: { src: thmikeArt, objectPosition: "50% 50%" },
  thtakane: { src: thtakaneArt, objectPosition: "50% 50%" },
  thsannyo: { src: thsannyoArt, objectPosition: "50% 50%" },
  thmisumaru: { src: thmisumaruArt, objectPosition: "50% 50%" },
};
