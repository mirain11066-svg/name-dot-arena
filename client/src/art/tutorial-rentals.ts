// チュートリアル用レンタルカード（エレキビー／サラマンド）の絵。
// nda-tutorial-rentals-v1 (2026-12-25): ピカチュウ／ヒトカゲの
// レンタルをオリジナルモンスターへ差し替え、絵も新規生成。
import elekibeeArt from "../assets/elekibee-art.webp";
import salamandArt from "../assets/salamand-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  elekibee: { src: elekibeeArt, objectPosition: "50% 50%" },
  salamand: { src: salamandArt, objectPosition: "50% 42%" },
};
