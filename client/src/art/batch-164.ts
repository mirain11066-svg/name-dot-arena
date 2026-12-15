// バッチ164: 亜人15枚+はたらく細胞5枚(永井圭〜ヘルパーT細胞)。新ギミック「亜人の絆」「体内防衛の絆」(同作品同士で与ダメ+7%/体)。ゲンはあさぎりゲンと同名のため作品付き名・作品選択候補に追加し既存上書きなし。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ajkeiArt from "../assets/ajkei-art.webp";
import ajkaitoArt from "../assets/ajkaito-art.webp";
import ajsatoArt from "../assets/ajsato-art.webp";
import ajtanakaArt from "../assets/ajtanaka-art.webp";
import ajtosakiArt from "../assets/ajtosaki-art.webp";
import ajshimomuraArt from "../assets/ajshimomura-art.webp";
import ajnakanoArt from "../assets/ajnakano-art.webp";
import ajokuyamaArt from "../assets/ajokuyama-art.webp";
import ajhirasawaArt from "../assets/ajhirasawa-art.webp";
import ajtakahashiArt from "../assets/ajtakahashi-art.webp";
import ajgenArt from "../assets/ajgen-art.webp";
import ajsogabeArt from "../assets/ajsogabe-art.webp";
import ajoguraArt from "../assets/ajogura-art.webp";
import ajerikoArt from "../assets/ajeriko-art.webp";
import ajibmArt from "../assets/ajibm-art.webp";
import hcrbcArt from "../assets/hcrbc-art.webp";
import hcwbcArt from "../assets/hcwbc-art.webp";
import hcplateletArt from "../assets/hcplatelet-art.webp";
import hckillerArt from "../assets/hckiller-art.webp";
import hchelperArt from "../assets/hchelper-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ajkei: { src: ajkeiArt, objectPosition: "50% 50%" },
  ajkaito: { src: ajkaitoArt, objectPosition: "50% 50%" },
  ajsato: { src: ajsatoArt, objectPosition: "50% 50%" },
  ajtanaka: { src: ajtanakaArt, objectPosition: "50% 50%" },
  ajtosaki: { src: ajtosakiArt, objectPosition: "50% 50%" },
  ajshimomura: { src: ajshimomuraArt, objectPosition: "50% 50%" },
  ajnakano: { src: ajnakanoArt, objectPosition: "50% 50%" },
  ajokuyama: { src: ajokuyamaArt, objectPosition: "50% 50%" },
  ajhirasawa: { src: ajhirasawaArt, objectPosition: "50% 50%" },
  ajtakahashi: { src: ajtakahashiArt, objectPosition: "50% 50%" },
  ajgen: { src: ajgenArt, objectPosition: "50% 50%" },
  ajsogabe: { src: ajsogabeArt, objectPosition: "50% 50%" },
  ajogura: { src: ajoguraArt, objectPosition: "50% 50%" },
  ajeriko: { src: ajerikoArt, objectPosition: "50% 50%" },
  ajibm: { src: ajibmArt, objectPosition: "50% 50%" },
  hcrbc: { src: hcrbcArt, objectPosition: "50% 50%" },
  hcwbc: { src: hcwbcArt, objectPosition: "50% 50%" },
  hcplatelet: { src: hcplateletArt, objectPosition: "50% 50%" },
  hckiller: { src: hckillerArt, objectPosition: "50% 50%" },
  hchelper: { src: hchelperArt, objectPosition: "50% 50%" },
};
