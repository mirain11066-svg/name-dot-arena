// バッチ155: 桃源暗鬼残り12枚+キルラキル8枚。新ギミック「生命戦維の絆」(キルラキル同士+7%/体、battle.tsx klk155Mult)、「鬼の血の絆」を桃源暗鬼全18枚に拡張。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tgarokuroArt from "../assets/tgarokuro-art.webp";
import tgakuinaArt from "../assets/tgakuina-art.webp";
import tgakyouyaArt from "../assets/tgakyouya-art.webp";
import tgatsubakiriArt from "../assets/tgatsubakiri-art.webp";
import tgayomogiArt from "../assets/tgayomogi-art.webp";
import tgamikadoArt from "../assets/tgamikado-art.webp";
import tgashinyaArt from "../assets/tgashinya-art.webp";
import tgaousukeArt from "../assets/tgaousuke-art.webp";
import tgatsukuyomiArt from "../assets/tgatsukuyomi-art.webp";
import tgasamidareArt from "../assets/tgasamidare-art.webp";
import tgahayateArt from "../assets/tgahayate-art.webp";
import tgataiinArt from "../assets/tgataiin-art.webp";
import klkryukoArt from "../assets/klkryuko-art.webp";
import klksatsukiArt from "../assets/klksatsuki-art.webp";
import klkmakoArt from "../assets/klkmako-art.webp";
import klksenketsuArt from "../assets/klksenketsu-art.webp";
import klkragyoArt from "../assets/klkragyo-art.webp";
import klknuiArt from "../assets/klknui-art.webp";
import klkaikuroArt from "../assets/klkaikuro-art.webp";
import klkuzuArt from "../assets/klkuzu-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tgarokuro: { src: tgarokuroArt, objectPosition: "50% 50%" },
  tgakuina: { src: tgakuinaArt, objectPosition: "50% 50%" },
  tgakyouya: { src: tgakyouyaArt, objectPosition: "50% 50%" },
  tgatsubakiri: { src: tgatsubakiriArt, objectPosition: "50% 50%" },
  tgayomogi: { src: tgayomogiArt, objectPosition: "50% 50%" },
  tgamikado: { src: tgamikadoArt, objectPosition: "50% 50%" },
  tgashinya: { src: tgashinyaArt, objectPosition: "50% 50%" },
  tgaousuke: { src: tgaousukeArt, objectPosition: "50% 50%" },
  tgatsukuyomi: { src: tgatsukuyomiArt, objectPosition: "50% 50%" },
  tgasamidare: { src: tgasamidareArt, objectPosition: "50% 50%" },
  tgahayate: { src: tgahayateArt, objectPosition: "50% 50%" },
  tgataiin: { src: tgataiinArt, objectPosition: "50% 50%" },
  klkryuko: { src: klkryukoArt, objectPosition: "50% 50%" },
  klksatsuki: { src: klksatsukiArt, objectPosition: "50% 50%" },
  klkmako: { src: klkmakoArt, objectPosition: "50% 50%" },
  klksenketsu: { src: klksenketsuArt, objectPosition: "50% 50%" },
  klkragyo: { src: klkragyoArt, objectPosition: "50% 50%" },
  klknui: { src: klknuiArt, objectPosition: "50% 50%" },
  klkaikuro: { src: klkaikuroArt, objectPosition: "50% 50%" },
  klkuzu: { src: klkuzuArt, objectPosition: "50% 50%" },
};
