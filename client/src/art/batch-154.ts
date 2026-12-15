// バッチ154: 五等分の花嫁14枚+桃源暗鬼6枚（中野勇也は上杉勇也との重複として除外し繰り上げ）。新ギミック「五等分の絆」「鬼の血の絆」(同作品+7%/体、battle.tsx gtb154Mult/tga154Mult)。新汎用アビリティ12種・新わざ2種を割り当て。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import gtbfutaroArt from "../assets/gtbfutaro-art.webp";
import gtbichikaArt from "../assets/gtbichika-art.webp";
import gtbninoArt from "../assets/gtbnino-art.webp";
import gtbmikuArt from "../assets/gtbmiku-art.webp";
import gtbyotsubaArt from "../assets/gtbyotsuba-art.webp";
import gtbitsukiArt from "../assets/gtbitsuki-art.webp";
import gtbraihaArt from "../assets/gtbraiha-art.webp";
import gtbmaruoArt from "../assets/gtbmaruo-art.webp";
import gtbtakedaArt from "../assets/gtbtakeda-art.webp";
import gtbebaArt from "../assets/gtbeba-art.webp";
import gtbrenaArt from "../assets/gtbrena-art.webp";
import gtbmaedaArt from "../assets/gtbmaeda-art.webp";
import gtbmaedagfArt from "../assets/gtbmaedagf-art.webp";
import gtbisanariArt from "../assets/gtbisanari-art.webp";
import tgashikiArt from "../assets/tgashiki-art.webp";
import tganaitoArt from "../assets/tganaito-art.webp";
import tgajinArt from "../assets/tgajin-art.webp";
import tgahomareArt from "../assets/tgahomare-art.webp";
import tgaikariArt from "../assets/tgaikari-art.webp";
import tgajuujiArt from "../assets/tgajuuji-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  gtbfutaro: { src: gtbfutaroArt, objectPosition: "50% 50%" },
  gtbichika: { src: gtbichikaArt, objectPosition: "50% 50%" },
  gtbnino: { src: gtbninoArt, objectPosition: "50% 50%" },
  gtbmiku: { src: gtbmikuArt, objectPosition: "50% 50%" },
  gtbyotsuba: { src: gtbyotsubaArt, objectPosition: "50% 50%" },
  gtbitsuki: { src: gtbitsukiArt, objectPosition: "50% 50%" },
  gtbraiha: { src: gtbraihaArt, objectPosition: "50% 50%" },
  gtbmaruo: { src: gtbmaruoArt, objectPosition: "50% 50%" },
  gtbtakeda: { src: gtbtakedaArt, objectPosition: "50% 50%" },
  gtbeba: { src: gtbebaArt, objectPosition: "50% 50%" },
  gtbrena: { src: gtbrenaArt, objectPosition: "50% 50%" },
  gtbmaeda: { src: gtbmaedaArt, objectPosition: "50% 50%" },
  gtbmaedagf: { src: gtbmaedagfArt, objectPosition: "50% 50%" },
  gtbisanari: { src: gtbisanariArt, objectPosition: "50% 50%" },
  tgashiki: { src: tgashikiArt, objectPosition: "50% 50%" },
  tganaito: { src: tganaitoArt, objectPosition: "50% 50%" },
  tgajin: { src: tgajinArt, objectPosition: "50% 50%" },
  tgahomare: { src: tgahomareArt, objectPosition: "50% 50%" },
  tgaikari: { src: tgaikariArt, objectPosition: "50% 50%" },
  tgajuuji: { src: tgajuujiArt, objectPosition: "50% 50%" },
};
