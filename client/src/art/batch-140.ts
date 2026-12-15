// バッチ140: ベルセルク残り3枚+けいおん！16枚+忍たま乱太郎先頭1枚。新ギミック「放課後ティータイムの絆」(けいおん同士+7%/体、battle.tsx kon140Mult)「忍術学園の絆」(nintama140Mult) +「蝕を生き延びた絆」拡張。ソーニャは約束のネバーランドのソーニャと同名のため作品付き名・作品選択候補。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bsrsonyaArt from "../assets/bsrsonya-art.webp";
import bsrdaibaArt from "../assets/bsrdaiba-art.webp";
import bsrtapasaArt from "../assets/bsrtapasa-art.webp";
import konyuiArt from "../assets/konyui-art.webp";
import konmioArt from "../assets/konmio-art.webp";
import konritsuArt from "../assets/konritsu-art.webp";
import kontsumugiArt from "../assets/kontsumugi-art.webp";
import konazusaArt from "../assets/konazusa-art.webp";
import konuiArt from "../assets/konui-art.webp";
import konnodokaArt from "../assets/konnodoka-art.webp";
import konsawakoArt from "../assets/konsawako-art.webp";
import konjunArt from "../assets/konjun-art.webp";
import konmegumiArt from "../assets/konmegumi-art.webp";
import konkimiArt from "../assets/konkimi-art.webp";
import konmotherArt from "../assets/konmother-art.webp";
import konfatherArt from "../assets/konfather-art.webp";
import konsatoshiArt from "../assets/konsatoshi-art.webp";
import konsumireArt from "../assets/konsumire-art.webp";
import konnaoArt from "../assets/konnao-art.webp";
import nintamarantaroArt from "../assets/nintamarantaro-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bsrsonya: { src: bsrsonyaArt, objectPosition: "50% 50%" },
  bsrdaiba: { src: bsrdaibaArt, objectPosition: "50% 50%" },
  bsrtapasa: { src: bsrtapasaArt, objectPosition: "50% 50%" },
  konyui: { src: konyuiArt, objectPosition: "50% 50%" },
  konmio: { src: konmioArt, objectPosition: "50% 50%" },
  konritsu: { src: konritsuArt, objectPosition: "50% 50%" },
  kontsumugi: { src: kontsumugiArt, objectPosition: "50% 50%" },
  konazusa: { src: konazusaArt, objectPosition: "50% 50%" },
  konui: { src: konuiArt, objectPosition: "50% 50%" },
  konnodoka: { src: konnodokaArt, objectPosition: "50% 50%" },
  konsawako: { src: konsawakoArt, objectPosition: "50% 50%" },
  konjun: { src: konjunArt, objectPosition: "50% 50%" },
  konmegumi: { src: konmegumiArt, objectPosition: "50% 50%" },
  konkimi: { src: konkimiArt, objectPosition: "50% 50%" },
  konmother: { src: konmotherArt, objectPosition: "50% 50%" },
  konfather: { src: konfatherArt, objectPosition: "50% 50%" },
  konsatoshi: { src: konsatoshiArt, objectPosition: "50% 50%" },
  konsumire: { src: konsumireArt, objectPosition: "50% 50%" },
  konnao: { src: konnaoArt, objectPosition: "50% 50%" },
  nintamarantaro: { src: nintamarantaroArt, objectPosition: "50% 50%" },
};
