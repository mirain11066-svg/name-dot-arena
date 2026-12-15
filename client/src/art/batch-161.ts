// バッチ161: pending絵4枚(羽場智博・井浦基子・谷惟之・河内亞也子)生成・登録+東方Project続き20枚(星熊勇儀〜堀川雷鼓。古明地さとり・古明地こいし・火焔猫燐・霊烏路空・封獣ぬえ・二ッ岩マミゾウは追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。白蓮はNARUTO版、みこはさくらみこ等と衝突するため作品選択候補に追加し既存上書きなし。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import thyuugiArt from "../assets/thyuugi-art.webp";
import thnazrinArt from "../assets/thnazrin-art.webp";
import thkogasaArt from "../assets/thkogasa-art.webp";
import thichirinArt from "../assets/thichirin-art.webp";
import thmurasaArt from "../assets/thmurasa-art.webp";
import thshouArt from "../assets/thshou-art.webp";
import thbyakurenArt from "../assets/thbyakuren-art.webp";
import thhatateArt from "../assets/thhatate-art.webp";
import thkokoroArt from "../assets/thkokoro-art.webp";
import thseigaArt from "../assets/thseiga-art.webp";
import thyoshikaArt from "../assets/thyoshika-art.webp";
import thfutoArt from "../assets/thfuto-art.webp";
import thmikoArt from "../assets/thmiko-art.webp";
import thwakasagihimeArt from "../assets/thwakasagihime-art.webp";
import thsekibankiArt from "../assets/thsekibanki-art.webp";
import thkagerouArt from "../assets/thkagerou-art.webp";
import thbenbenArt from "../assets/thbenben-art.webp";
import thyatsuhashiArt from "../assets/thyatsuhashi-art.webp";
import thshinmyoumaruArt from "../assets/thshinmyoumaru-art.webp";
import thraikoArt from "../assets/thraiko-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  thyuugi: { src: thyuugiArt, objectPosition: "50% 50%" },
  thnazrin: { src: thnazrinArt, objectPosition: "50% 50%" },
  thkogasa: { src: thkogasaArt, objectPosition: "50% 50%" },
  thichirin: { src: thichirinArt, objectPosition: "50% 50%" },
  thmurasa: { src: thmurasaArt, objectPosition: "50% 50%" },
  thshou: { src: thshouArt, objectPosition: "50% 50%" },
  thbyakuren: { src: thbyakurenArt, objectPosition: "50% 50%" },
  thhatate: { src: thhatateArt, objectPosition: "50% 50%" },
  thkokoro: { src: thkokoroArt, objectPosition: "50% 50%" },
  thseiga: { src: thseigaArt, objectPosition: "50% 50%" },
  thyoshika: { src: thyoshikaArt, objectPosition: "50% 50%" },
  thfuto: { src: thfutoArt, objectPosition: "50% 50%" },
  thmiko: { src: thmikoArt, objectPosition: "50% 50%" },
  thwakasagihime: { src: thwakasagihimeArt, objectPosition: "50% 50%" },
  thsekibanki: { src: thsekibankiArt, objectPosition: "50% 50%" },
  thkagerou: { src: thkagerouArt, objectPosition: "50% 50%" },
  thbenben: { src: thbenbenArt, objectPosition: "50% 50%" },
  thyatsuhashi: { src: thyatsuhashiArt, objectPosition: "50% 50%" },
  thshinmyoumaru: { src: thshinmyoumaruArt, objectPosition: "50% 50%" },
  thraiko: { src: thraikoArt, objectPosition: "50% 50%" },
};
