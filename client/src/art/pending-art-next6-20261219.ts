// イラスト未生成pending生成バッチnext6 (2026-12-19): 途中6/25枚（mtqueen〜mtzeta）。残り19枚は台帳参照。repo登録は別担当。
// 絵はembedded-art/<species>-art.webp.b64（Pages同梱方式）。FULL_CARD_ART末尾に置いて旧定義に勝たせること。
import mtqueenArt from "../assets/mtqueen-art.webp";
import mtquietrobeArt from "../assets/mtquietrobe-art.webp";
import mtravenbeakArt from "../assets/mtravenbeak-art.webp";
import mtsaxArt from "../assets/mtsax-art.webp";
import mtzeroArt from "../assets/mtzero-art.webp";
import mtzetaArt from "../assets/mtzeta-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mtqueen: { src: mtqueenArt, objectPosition: "50% 50%" },
  mtquietrobe: { src: mtquietrobeArt, objectPosition: "50% 50%" },
  mtravenbeak: { src: mtravenbeakArt, objectPosition: "50% 50%" },
  mtsax: { src: mtsaxArt, objectPosition: "50% 50%" },
  mtzero: { src: mtzeroArt, objectPosition: "50% 50%" },
  mtzeta: { src: mtzetaArt, objectPosition: "50% 50%" },
};
