// バッチ151: 魔法科高校の劣等生残り20枚。「第一高校の連携」拡張(魔法科同士+7%/体)。アンジェリーナ・烈・さやか・かすみ・いずみ・きょうこ・あやこ・まや・やくも・みなみは作品選択候補。四葉元造は絵未生成pending。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mksuzuneArt from "../assets/mksuzune-art.webp";
import mkazusaArt from "../assets/mkazusa-art.webp";
import mksayakaArt from "../assets/mksayaka-art.webp";
import mkkiriharaArt from "../assets/mkkirihara-art.webp";
import mkkatsutoArt from "../assets/mkkatsuto-art.webp";
import mkkasumiArt from "../assets/mkkasumi-art.webp";
import mkizumiArt from "../assets/mkizumi-art.webp";
import mkmasakiArt from "../assets/mkmasaki-art.webp";
import mkshinkuroArt from "../assets/mkshinkuro-art.webp";
import mkyakumoArt from "../assets/mkyakumo-art.webp";
import mkkazamaArt from "../assets/mkkazama-art.webp";
import mkkyokoArt from "../assets/mkkyoko-art.webp";
import mkayakoArt from "../assets/mkayako-art.webp";
import mkfumiyaArt from "../assets/mkfumiya-art.webp";
import mkmayaArt from "../assets/mkmaya-art.webp";
import mkretsuArt from "../assets/mkretsu-art.webp";
import mkkousenArt from "../assets/mkkousen-art.webp";
import mkminamiArt from "../assets/mkminami-art.webp";
import mkangelinaArt from "../assets/mkangelina-art.webp";
import mkgenzoArt from "../assets/mkgenzo-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mksuzune: { src: mksuzuneArt, objectPosition: "50% 50%" },
  mkazusa: { src: mkazusaArt, objectPosition: "50% 50%" },
  mksayaka: { src: mksayakaArt, objectPosition: "50% 50%" },
  mkkirihara: { src: mkkiriharaArt, objectPosition: "50% 50%" },
  mkkatsuto: { src: mkkatsutoArt, objectPosition: "50% 50%" },
  mkkasumi: { src: mkkasumiArt, objectPosition: "50% 50%" },
  mkizumi: { src: mkizumiArt, objectPosition: "50% 50%" },
  mkmasaki: { src: mkmasakiArt, objectPosition: "50% 50%" },
  mkshinkuro: { src: mkshinkuroArt, objectPosition: "50% 50%" },
  mkyakumo: { src: mkyakumoArt, objectPosition: "50% 50%" },
  mkkazama: { src: mkkazamaArt, objectPosition: "50% 50%" },
  mkkyoko: { src: mkkyokoArt, objectPosition: "50% 50%" },
  mkayako: { src: mkayakoArt, objectPosition: "50% 50%" },
  mkfumiya: { src: mkfumiyaArt, objectPosition: "50% 50%" },
  mkmaya: { src: mkmayaArt, objectPosition: "50% 50%" },
  mkretsu: { src: mkretsuArt, objectPosition: "50% 50%" },
  mkkousen: { src: mkkousenArt, objectPosition: "50% 50%" },
  mkminami: { src: mkminamiArt, objectPosition: "50% 50%" },
  mkangelina: { src: mkangelinaArt, objectPosition: "50% 50%" },
  mkgenzo: { src: mkgenzoArt, objectPosition: "50% 50%" },
};
