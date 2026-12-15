// バッチ169: 終末のワルキューレ残り14枚(零福〜ミシェル・ノストラダムス)+黄泉のツガイ先頭6枚(ユル〜左右様)。新ギミック「ツガイの絆」(黄泉のツガイ同士+7%/体)、「神器錬成の絆」拡張。pending絵ゴジラウルティマ・アダム（終末のワルキューレ）生成登録。ニコラ・テスラ・ロキ（終末のワルキューレ）のみ絵未生成pending。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import wkzerofukuArt from "../assets/wkzerofuku-art.webp";
import wkshikouteiArt from "../assets/wkshikoutei-art.webp";
import wkhadesArt from "../assets/wkhades-art.webp";
import wkbeelzebubArt from "../assets/wkbeelzebub-art.webp";
import wkleonidasArt from "../assets/wkleonidas-art.webp";
import wkapolloArt from "../assets/wkapollo-art.webp";
import wkokitaArt from "../assets/wkokita-art.webp";
import wksusanooArt from "../assets/wksusanoo-art.webp";
import wkodinArt from "../assets/wkodin-art.webp";
import wkanubisArt from "../assets/wkanubis-art.webp";
import wkkintokiArt from "../assets/wkkintoki-art.webp";
import wknostradamusArt from "../assets/wknostradamus-art.webp";
import ytyuruArt from "../assets/ytyuru-art.webp";
import ytasaArt from "../assets/ytasa-art.webp";
import ytderaArt from "../assets/ytdera-art.webp";
import ythanaArt from "../assets/ythana-art.webp";
import ytgabuArt from "../assets/ytgabu-art.webp";
import ytsayuArt from "../assets/ytsayu-art.webp";
import wkteslaArt from "../assets/wktesla-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  wkzerofuku: { src: wkzerofukuArt, objectPosition: "50% 50%" },
  wkshikoutei: { src: wkshikouteiArt, objectPosition: "50% 50%" },
  wkhades: { src: wkhadesArt, objectPosition: "50% 50%" },
  wkbeelzebub: { src: wkbeelzebubArt, objectPosition: "50% 50%" },
  wkleonidas: { src: wkleonidasArt, objectPosition: "50% 50%" },
  wkapollo: { src: wkapolloArt, objectPosition: "50% 50%" },
  wkokita: { src: wkokitaArt, objectPosition: "50% 50%" },
  wksusanoo: { src: wksusanooArt, objectPosition: "50% 50%" },
  wkodin: { src: wkodinArt, objectPosition: "50% 50%" },
  wkanubis: { src: wkanubisArt, objectPosition: "50% 50%" },
  wkkintoki: { src: wkkintokiArt, objectPosition: "50% 50%" },
  wknostradamus: { src: wknostradamusArt, objectPosition: "50% 50%" },
  ytyuru: { src: ytyuruArt, objectPosition: "50% 50%" },
  ytasa: { src: ytasaArt, objectPosition: "50% 50%" },
  ytdera: { src: ytderaArt, objectPosition: "50% 50%" },
  ythana: { src: ythanaArt, objectPosition: "50% 50%" },
  ytgabu: { src: ytgabuArt, objectPosition: "50% 50%" },
  ytsayu: { src: ytsayuArt, objectPosition: "50% 50%" },
  wktesla: { src: wkteslaArt, objectPosition: "50% 50%" },
};
