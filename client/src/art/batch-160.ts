// バッチ160: 氷菓残り3枚(善名嘉代・山西みどり・羽場智博。糸魚川養子・陸山宗芳・沢木口美崎は追加済みのため無視)+東方Project17枚(ルーミア〜水橋パルスィ。既存の東方キャラは無視して繰り上げ。大妖精はゼルダ版が既存のため作品付き名で別カード化し裸名は作品選択候補)。新ギミック「幻想郷の絆」(+7%/体、既存東方全員に拡張)、「古典部の絆」を氷菓3枚に拡張。羽場智博は絵未生成pending(井浦基子・谷惟之・河内亞也子も継続pending)。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import hkzennakayoArt from "../assets/hkzennakayo-art.webp";
import hkyamanishiArt from "../assets/hkyamanishi-art.webp";
import thrumiaArt from "../assets/thrumia-art.webp";
import thdaiyouseiArt from "../assets/thdaiyousei-art.webp";
import thlettyArt from "../assets/thletty-art.webp";
import thprismriverArt from "../assets/thprismriver-art.webp";
import thtewiArt from "../assets/thtewi-art.webp";
import thmedicineArt from "../assets/thmedicine-art.webp";
import thyuukaArt from "../assets/thyuuka-art.webp";
import thkomachiArt from "../assets/thkomachi-art.webp";
import theikiArt from "../assets/theiki-art.webp";
import thshizuhaArt from "../assets/thshizuha-art.webp";
import thminorikoArt from "../assets/thminoriko-art.webp";
import thhinaArt from "../assets/thhina-art.webp";
import thnitoriArt from "../assets/thnitori-art.webp";
import thmomijiArt from "../assets/thmomiji-art.webp";
import thkisumeArt from "../assets/thkisume-art.webp";
import thyamameArt from "../assets/thyamame-art.webp";
import thparseeArt from "../assets/thparsee-art.webp";
import hkhabatomohiroArt from "../assets/hkhabatomohiro-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  hkzennakayo: { src: hkzennakayoArt, objectPosition: "50% 50%" },
  hkyamanishi: { src: hkyamanishiArt, objectPosition: "50% 50%" },
  thrumia: { src: thrumiaArt, objectPosition: "50% 50%" },
  thdaiyousei: { src: thdaiyouseiArt, objectPosition: "50% 50%" },
  thletty: { src: thlettyArt, objectPosition: "50% 50%" },
  thprismriver: { src: thprismriverArt, objectPosition: "50% 50%" },
  thtewi: { src: thtewiArt, objectPosition: "50% 50%" },
  thmedicine: { src: thmedicineArt, objectPosition: "50% 50%" },
  thyuuka: { src: thyuukaArt, objectPosition: "50% 50%" },
  thkomachi: { src: thkomachiArt, objectPosition: "50% 50%" },
  theiki: { src: theikiArt, objectPosition: "50% 50%" },
  thshizuha: { src: thshizuhaArt, objectPosition: "50% 50%" },
  thminoriko: { src: thminorikoArt, objectPosition: "50% 50%" },
  thhina: { src: thhinaArt, objectPosition: "50% 50%" },
  thnitori: { src: thnitoriArt, objectPosition: "50% 50%" },
  thmomiji: { src: thmomijiArt, objectPosition: "50% 50%" },
  thkisume: { src: thkisumeArt, objectPosition: "50% 50%" },
  thyamame: { src: thyamameArt, objectPosition: "50% 50%" },
  thparsee: { src: thparseeArt, objectPosition: "50% 50%" },
  hkhabatomohiro: { src: hkhabatomohiroArt, objectPosition: "50% 50%" },
};
