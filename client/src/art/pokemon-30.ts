// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import terrakionArt from "../assets/terrakion-art.webp";
import duoArt from "../assets/duo-art.webp";
import jibanyanArt from "../assets/jibanyan-art.webp";
import whisperArt from "../assets/whisper-art.webp";
import buchinyanArt from "../assets/buchinyan-art.webp";
// 布団ちゃんの絵のみ差し替え (nda-futon-jijii41-art-v1、41歳きったねぇジジイ、仕様不変)。
import futon2026Art from "../assets/futon2026-jijii41-art.webp";
import mokouArt from "../assets/mokou-art.webp";
import hanjouImg from "../assets/hanjou-sprite.png";
import takadaArt from "../assets/takada-art.webp";
import enderdragonArt from "../assets/enderdragon-art.webp";
import jotaroArt from "../assets/jotaro-art.webp";
import kakyoinArt from "../assets/kakyoin-art.webp";
import gonArt from "../assets/gon-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  terrakion: { src: terrakionArt, objectPosition: "50% 50%" },
  duo: { src: duoArt, objectPosition: "50% 50%" },
  jibanyan: { src: jibanyanArt, objectPosition: "50% 50%" },
  whisper: { src: whisperArt, objectPosition: "50% 50%" },
  buchinyan: { src: buchinyanArt, objectPosition: "50% 50%" },
  futon: { src: futon2026Art, objectPosition: "50% 50%" },
  futon2026: { src: futon2026Art, objectPosition: "50% 50%" },
  mokou: { src: mokouArt, objectPosition: "50% 50%" },
  hanjou: { src: hanjouImg, objectPosition: "50% 50%" },
  takada: { src: takadaArt, objectPosition: "50% 50%" },
  enderdragon: { src: enderdragonArt, objectPosition: "50% 50%" },
  jotaro: { src: jotaroArt, objectPosition: "50% 50%" },
  kakyoin: { src: kakyoinArt, objectPosition: "50% 50%" },
  gon: { src: gonArt, objectPosition: "50% 50%" },
};
