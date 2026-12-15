// バッチ146: 鬼灯の冷徹残り18枚+かいけつゾロリ先頭2枚。「地獄の獄卒連携」拡張（HZ145_SPECIES空だった不具合も修正）+新ギミック「いたずらの王者の旅」(かいけつゾロリ同士+7%/体、battle.tsx zr146Mult)。桃太郎・蓬・ベルゼブブ・リリス・サタン・ミキは同名のため作品付き名・作品選択候補。絵は生成サービス障害で未生成（pending）。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import hzkingyosouArt from "../assets/hzkingyosou-art.webp";
import hzdatsuebaArt from "../assets/hzdatsueba-art.webp";
import hzyashaichiArt from "../assets/hzyashaichi-art.webp";
import zrishishiArt from "../assets/zrishishi-art.webp";
import hzhakutakuArt from "../assets/hzhakutaku-art.webp";
import hzbelzeArt from "../assets/hzbelze-art.webp";
import hzgonArt from "../assets/hzgon-art.webp";
import hzharuichiArt from "../assets/hzharuichi-art.webp";
import hzichikoArt from "../assets/hzichiko-art.webp";
import hzlilithArt from "../assets/hzlilith-art.webp";
import hzmakiArt from "../assets/hzmaki-art.webp";
import hzmikiArt from "../assets/hzmiki-art.webp";
import hzmomotaroArt from "../assets/hzmomotaro-art.webp";
import hznikoArt from "../assets/hzniko-art.webp";
import hzotokoArt from "../assets/hzotoko-art.webp";
import hzsatanArt from "../assets/hzsatan-art.webp";
import hzuzuArt from "../assets/hzuzu-art.webp";
import hzyashajiroArt from "../assets/hzyashajiro-art.webp";
import hzyomogiArt from "../assets/hzyomogi-art.webp";
import zrzororiArt from "../assets/zrzorori-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  hzkingyosou: { src: hzkingyosouArt, objectPosition: "50% 50%" },
  hzdatsueba: { src: hzdatsuebaArt, objectPosition: "50% 50%" },
  hzyashaichi: { src: hzyashaichiArt, objectPosition: "50% 50%" },
  zrishishi: { src: zrishishiArt, objectPosition: "50% 50%" },
  hzhakutaku: { src: hzhakutakuArt, objectPosition: "50% 50%" },
  hzbelze: { src: hzbelzeArt, objectPosition: "50% 50%" },
  hzgon: { src: hzgonArt, objectPosition: "50% 50%" },
  hzharuichi: { src: hzharuichiArt, objectPosition: "50% 50%" },
  hzichiko: { src: hzichikoArt, objectPosition: "50% 50%" },
  hzlilith: { src: hzlilithArt, objectPosition: "50% 50%" },
  hzmaki: { src: hzmakiArt, objectPosition: "50% 50%" },
  hzmiki: { src: hzmikiArt, objectPosition: "50% 50%" },
  hzmomotaro: { src: hzmomotaroArt, objectPosition: "50% 50%" },
  hzniko: { src: hznikoArt, objectPosition: "50% 50%" },
  hzotoko: { src: hzotokoArt, objectPosition: "50% 50%" },
  hzsatan: { src: hzsatanArt, objectPosition: "50% 50%" },
  hzuzu: { src: hzuzuArt, objectPosition: "50% 50%" },
  hzyashajiro: { src: hzyashajiroArt, objectPosition: "50% 50%" },
  hzyomogi: { src: hzyomogiArt, objectPosition: "50% 50%" },
  zrzorori: { src: zrzororiArt, objectPosition: "50% 50%" },
};
