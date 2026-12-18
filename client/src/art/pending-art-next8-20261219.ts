// イラスト未生成pending生成バッチnext8 (2026-12-19): 再試行makonemo+新規nintamasenzo 2枚。snsonicは生成不可継続でpending。残りは台帳参照。
// 絵はembedded-art/<species>-art.webp.b64（Pages同梱方式）。FULL_CARD_ART末尾に置いて旧定義に勝たせること。
import makonemoArt from "../assets/makonemo-art.webp";
import nintamasenzoArt from "../assets/nintamasenzo-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  makonemo: { src: makonemoArt, objectPosition: "50% 50%" },
  nintamasenzo: { src: nintamasenzoArt, objectPosition: "50% 50%" },
};
