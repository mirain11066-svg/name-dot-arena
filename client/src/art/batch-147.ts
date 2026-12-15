// バッチ147: かいけつゾロリ続き20枚（ノシシ〜エルゼ姫）。「いたずらの王者の旅」拡張。ビート・ロジャー・シンデレラ・アーサー・閻魔大王・魔法使いは同名のため作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でバッチ146の20枚・本バッチ20枚とも未生成（pending）。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import zrbeatArt from "../assets/zrbeat-art.webp";
import zrgaonArt from "../assets/zrgaon-art.webp";
import zryoukaidaiohArt from "../assets/zryoukaidaioh-art.webp";
import zrcinderellaArt from "../assets/zrcinderella-art.webp";
import zrarthurArt from "../assets/zrarthur-art.webp";
import zrelzeArt from "../assets/zrelze-art.webp";
import zrenmaArt from "../assets/zrenma-art.webp";
import zrpuppeArt from "../assets/zrpuppe-art.webp";
import zrrogerArt from "../assets/zrroger-art.webp";
import zrrukutoArt from "../assets/zrrukuto-art.webp";
import zrwizardArt from "../assets/zrwizard-art.webp";
import zrarzelArt from "../assets/zrarzel-art.webp";
import zrbururuArt from "../assets/zrbururu-art.webp";
import zrkoburuArt from "../assets/zrkoburu-art.webp";
import zrmyanArt from "../assets/zrmyan-art.webp";
import zrnellyArt from "../assets/zrnelly-art.webp";
import zrnosisiArt from "../assets/zrnosisi-art.webp";
import zrtigerArt from "../assets/zrtiger-art.webp";
import zryoukaisenseiArt from "../assets/zryoukaisensei-art.webp";
import zrzororineArt from "../assets/zrzororine-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  zrbeat: { src: zrbeatArt, objectPosition: "50% 50%" },
  zrgaon: { src: zrgaonArt, objectPosition: "50% 50%" },
  zryoukaidaioh: { src: zryoukaidaiohArt, objectPosition: "50% 50%" },
  zrcinderella: { src: zrcinderellaArt, objectPosition: "50% 50%" },
  zrarthur: { src: zrarthurArt, objectPosition: "50% 50%" },
  zrelze: { src: zrelzeArt, objectPosition: "50% 50%" },
  zrenma: { src: zrenmaArt, objectPosition: "50% 50%" },
  zrpuppe: { src: zrpuppeArt, objectPosition: "50% 50%" },
  zrroger: { src: zrrogerArt, objectPosition: "50% 50%" },
  zrrukuto: { src: zrrukutoArt, objectPosition: "50% 50%" },
  zrwizard: { src: zrwizardArt, objectPosition: "50% 50%" },
  zrarzel: { src: zrarzelArt, objectPosition: "50% 50%" },
  zrbururu: { src: zrbururuArt, objectPosition: "50% 50%" },
  zrkoburu: { src: zrkoburuArt, objectPosition: "50% 50%" },
  zrmyan: { src: zrmyanArt, objectPosition: "50% 50%" },
  zrnelly: { src: zrnellyArt, objectPosition: "50% 50%" },
  zrnosisi: { src: zrnosisiArt, objectPosition: "50% 50%" },
  zrtiger: { src: zrtigerArt, objectPosition: "50% 50%" },
  zryoukaisensei: { src: zryoukaisenseiArt, objectPosition: "50% 50%" },
  zrzororine: { src: zrzororineArt, objectPosition: "50% 50%" },
};
