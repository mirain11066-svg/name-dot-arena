// バッチ43: イカゲーム残り19枚＋イタリアン・ブレインロット1枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import igsangwooArt from "../assets/igsangwoo-art.webp";
import igsaebyeokArt from "../assets/igsaebyeok-art.webp";
import igilnamArt from "../assets/igilnam-art.webp";
import igdeoksuArt from "../assets/igdeoksu-art.webp";
import igminyeoArt from "../assets/igminyeo-art.webp";
import igaliArt from "../assets/igali-art.webp";
import igjiyeongArt from "../assets/igjiyeong-art.webp";
import igjunhoArt from "../assets/igjunho-art.webp";
import igmyeonggiArt from "../assets/igmyeonggi-art.webp";
import ighyunjuArt from "../assets/ighyunju-art.webp";
import igyongsikArt from "../assets/igyongsik-art.webp";
import iggeumjaArt from "../assets/iggeumja-art.webp";
import igdaehoArt from "../assets/igdaeho-art.webp";
import ignoeulArt from "../assets/ignoeul-art.webp";
import iggyeongseokArt from "../assets/iggyeongseok-art.webp";
import igjeongdaeArt from "../assets/igjeongdae-art.webp";
import igsemiArt from "../assets/igsemi-art.webp";
import igthanosArt from "../assets/igthanos-art.webp";
import brtungArt from "../assets/brtung-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  igsangwoo: { src: igsangwooArt, objectPosition: "50% 50%" },
  igsaebyeok: { src: igsaebyeokArt, objectPosition: "50% 50%" },
  igilnam: { src: igilnamArt, objectPosition: "50% 50%" },
  igdeoksu: { src: igdeoksuArt, objectPosition: "50% 50%" },
  igminyeo: { src: igminyeoArt, objectPosition: "50% 50%" },
  igali: { src: igaliArt, objectPosition: "50% 50%" },
  igjiyeong: { src: igjiyeongArt, objectPosition: "50% 50%" },
  igjunho: { src: igjunhoArt, objectPosition: "50% 50%" },
  igmyeonggi: { src: igmyeonggiArt, objectPosition: "50% 50%" },
  ighyunju: { src: ighyunjuArt, objectPosition: "50% 50%" },
  igyongsik: { src: igyongsikArt, objectPosition: "50% 50%" },
  iggeumja: { src: iggeumjaArt, objectPosition: "50% 50%" },
  igdaeho: { src: igdaehoArt, objectPosition: "50% 50%" },
  ignoeul: { src: ignoeulArt, objectPosition: "50% 50%" },
  iggyeongseok: { src: iggyeongseokArt, objectPosition: "50% 50%" },
  igjeongdae: { src: igjeongdaeArt, objectPosition: "50% 50%" },
  igsemi: { src: igsemiArt, objectPosition: "50% 50%" },
  igthanos: { src: igthanosArt, objectPosition: "50% 50%" },
  brtung: { src: brtungArt, objectPosition: "50% 50%" },
};
