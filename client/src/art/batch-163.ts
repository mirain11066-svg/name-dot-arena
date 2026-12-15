// バッチ163: 東方Project続き20枚(飯綱丸龍〜稗田阿求。姫虫百々世は追加済みのため無視して繰り上げ、キュー表記の東方は日白残無で終了し未追加の東方キャラで20枚に繰り上げ)。「幻想郷の絆」を新規20枚に拡張。リリー・サニー・ルナ・紫苑は作品選択候補に追加し既存上書きなし。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import thmegumuArt from "../assets/thmegumu-art.webp";
import thchimataArt from "../assets/thchimata-art.webp";
import thtsukasaArt from "../assets/thtsukasa-art.webp";
import thbitenArt from "../assets/thbiten-art.webp";
import thenokoArt from "../assets/thenoko-art.webp";
import thchiyariArt from "../assets/thchiyari-art.webp";
import thhisamiArt from "../assets/thhisami-art.webp";
import thzanmuArt from "../assets/thzanmu-art.webp";
import thjoonArt from "../assets/thjoon-art.webp";
import thshionArt from "../assets/thshion-art.webp";
import thyuumaArt from "../assets/thyuuma-art.webp";
import thlilywhiteArt from "../assets/thlilywhite-art.webp";
import thsunnyArt from "../assets/thsunny-art.webp";
import thlunaArt from "../assets/thluna-art.webp";
import thstarArt from "../assets/thstar-art.webp";
import thlunasaArt from "../assets/thlunasa-art.webp";
import thmerlinArt from "../assets/thmerlin-art.webp";
import thlyricaArt from "../assets/thlyrica-art.webp";
import thrinnosukeArt from "../assets/thrinnosuke-art.webp";
import thakyuuArt from "../assets/thakyuu-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  thmegumu: { src: thmegumuArt, objectPosition: "50% 50%" },
  thchimata: { src: thchimataArt, objectPosition: "50% 50%" },
  thtsukasa: { src: thtsukasaArt, objectPosition: "50% 50%" },
  thbiten: { src: thbitenArt, objectPosition: "50% 50%" },
  thenoko: { src: thenokoArt, objectPosition: "50% 50%" },
  thchiyari: { src: thchiyariArt, objectPosition: "50% 50%" },
  thhisami: { src: thhisamiArt, objectPosition: "50% 50%" },
  thzanmu: { src: thzanmuArt, objectPosition: "50% 50%" },
  thjoon: { src: thjoonArt, objectPosition: "50% 50%" },
  thshion: { src: thshionArt, objectPosition: "50% 50%" },
  thyuuma: { src: thyuumaArt, objectPosition: "50% 50%" },
  thlilywhite: { src: thlilywhiteArt, objectPosition: "50% 50%" },
  thsunny: { src: thsunnyArt, objectPosition: "50% 50%" },
  thluna: { src: thlunaArt, objectPosition: "50% 50%" },
  thstar: { src: thstarArt, objectPosition: "50% 50%" },
  thlunasa: { src: thlunasaArt, objectPosition: "50% 50%" },
  thmerlin: { src: thmerlinArt, objectPosition: "50% 50%" },
  thlyrica: { src: thlyricaArt, objectPosition: "50% 50%" },
  thrinnosuke: { src: thrinnosukeArt, objectPosition: "50% 50%" },
  thakyuu: { src: thakyuuArt, objectPosition: "50% 50%" },
};
