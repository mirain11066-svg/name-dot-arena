// バッチ170: 黄泉のツガイ残り8枚(影森ジン〜ガブリエル（黄泉のツガイ）、ジン=影森ジン・田寺リュウ=デラは同一人物、影森アキオ=黒谷アキオ・田寺ハルオ=黒谷ハルオとして登録、影森ユウ・田寺マヨイは実在せず無視)+生徒会にも穴はある！12枚(水之江梅〜月岡つかさ)。新ギミック「生徒会の絆」(生徒会同士+7%/体)、「ツガイの絆」拡張。pending絵ニコラ・テスラ生成登録、ロキ（終末のワルキューレ）は生成拒否で絵未生成pending継続。バッチ165〜169の遠距離/全体/CT/回復登録漏れも修正。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ytjinArt from "../assets/ytjin-art.webp";
import ytgonzoArt from "../assets/ytgonzo-art.webp";
import ytakioArt from "../assets/ytakio-art.webp";
import ytroweiArt from "../assets/ytrowei-art.webp";
import ytharuoArt from "../assets/ytharuo-art.webp";
import ytmisasagiArt from "../assets/ytmisasagi-art.webp";
import ytgabrielArt from "../assets/ytgabriel-art.webp";
import anaumeArt from "../assets/anaume-art.webp";
import anakomaroArt from "../assets/anakomaro-art.webp";
import anahisakoArt from "../assets/anahisako-art.webp";
import anaarisuArt from "../assets/anaarisu-art.webp";
import anatanArt from "../assets/anatan-art.webp";
import anasatomiArt from "../assets/anasatomi-art.webp";
import anashouArt from "../assets/anashou-art.webp";
import anamayukiArt from "../assets/anamayuki-art.webp";
import anatatsukoArt from "../assets/anatatsuko-art.webp";
import anaryujiArt from "../assets/anaryuji-art.webp";
import anawaniArt from "../assets/anawani-art.webp";
import anatsukasaArt from "../assets/anatsukasa-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ytjin: { src: ytjinArt, objectPosition: "50% 50%" },
  ytgonzo: { src: ytgonzoArt, objectPosition: "50% 50%" },
  ytakio: { src: ytakioArt, objectPosition: "50% 50%" },
  ytrowei: { src: ytroweiArt, objectPosition: "50% 50%" },
  ytharuo: { src: ytharuoArt, objectPosition: "50% 50%" },
  ytmisasagi: { src: ytmisasagiArt, objectPosition: "50% 50%" },
  ytgabriel: { src: ytgabrielArt, objectPosition: "50% 50%" },
  anaume: { src: anaumeArt, objectPosition: "50% 50%" },
  anakomaro: { src: anakomaroArt, objectPosition: "50% 50%" },
  anahisako: { src: anahisakoArt, objectPosition: "50% 50%" },
  anaarisu: { src: anaarisuArt, objectPosition: "50% 50%" },
  anatan: { src: anatanArt, objectPosition: "50% 50%" },
  anasatomi: { src: anasatomiArt, objectPosition: "50% 50%" },
  anashou: { src: anashouArt, objectPosition: "50% 50%" },
  anamayuki: { src: anamayukiArt, objectPosition: "50% 50%" },
  anatatsuko: { src: anatatsukoArt, objectPosition: "50% 50%" },
  anaryuji: { src: anaryujiArt, objectPosition: "50% 50%" },
  anawani: { src: anawaniArt, objectPosition: "50% 50%" },
  anatsukasa: { src: anatsukasaArt, objectPosition: "50% 50%" },
};
