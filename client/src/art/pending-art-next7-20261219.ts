// イラスト未生成pending生成バッチnext7 (2026-12-19): 途中2/25枚（ningyou/ninjadon）。残りは台帳参照。
// 絵はembedded-art/<species>-art.webp.b64（Pages同梱方式）。FULL_CARD_ART末尾に置いて旧定義に勝たせること。
import ningyouArt from "../assets/ningyou-art.webp";
import ninjadonArt from "../assets/ninjadon-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ningyou: { src: ningyouArt, objectPosition: "50% 50%" },
  ninjadon: { src: ninjadonArt, objectPosition: "50% 50%" },
};
