// バッチ145: どろろ残り11枚+鬼灯の冷徹先頭9枚。「鬼神退治の旅」拡張+新ギミック「地獄の獄卒連携」(鬼灯の冷徹同士+7%/体、battle.tsx hz145Mult)。九尾の狐・陸奥・イタチ・閻魔大王・シロ・茄子・芥子は同名のため作品付き名・作品選択候補。全20枚絵あり。どろろ(バッチ144)の絵は生成拒否で未生成のまま保留。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import drkyubiArt from "../assets/drkyubi-art.webp";
import drmidoroArt from "../assets/drmidoro-art.webp";
import drmutsuArt from "../assets/drmutsu-art.webp";
import drhyogoArt from "../assets/drhyogo-art.webp";
import dritachiArt from "../assets/dritachi-art.webp";
import drsukerokuArt from "../assets/drsukeroku-art.webp";
import drosushiArt from "../assets/drosushi-art.webp";
import drtanosukeArt from "../assets/drtanosuke-art.webp";
import drdonburiArt from "../assets/drdonburi-art.webp";
import drhibukuroArt from "../assets/drhibukuro-art.webp";
import drshiranuiArt from "../assets/drshiranui-art.webp";
import hzhoozukiArt from "../assets/hzhoozuki-art.webp";
import hzenmaArt from "../assets/hzenma-art.webp";
import hzshiroArt from "../assets/hzshiro-art.webp";
import hzkakisukeArt from "../assets/hzkakisuke-art.webp";
import hzrurioArt from "../assets/hzrurio-art.webp";
import hzokouArt from "../assets/hzokou-art.webp";
import hzkarauriArt from "../assets/hzkarauri-art.webp";
import hznasubiArt from "../assets/hznasubi-art.webp";
import hzkarashiArt from "../assets/hzkarashi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  drkyubi: { src: drkyubiArt, objectPosition: "50% 50%" },
  drmidoro: { src: drmidoroArt, objectPosition: "50% 50%" },
  drmutsu: { src: drmutsuArt, objectPosition: "50% 50%" },
  drhyogo: { src: drhyogoArt, objectPosition: "50% 50%" },
  dritachi: { src: dritachiArt, objectPosition: "50% 50%" },
  drsukeroku: { src: drsukerokuArt, objectPosition: "50% 50%" },
  drosushi: { src: drosushiArt, objectPosition: "50% 50%" },
  drtanosuke: { src: drtanosukeArt, objectPosition: "50% 50%" },
  drdonburi: { src: drdonburiArt, objectPosition: "50% 50%" },
  drhibukuro: { src: drhibukuroArt, objectPosition: "50% 50%" },
  drshiranui: { src: drshiranuiArt, objectPosition: "50% 50%" },
  hzhoozuki: { src: hzhoozukiArt, objectPosition: "50% 50%" },
  hzenma: { src: hzenmaArt, objectPosition: "50% 50%" },
  hzshiro: { src: hzshiroArt, objectPosition: "50% 50%" },
  hzkakisuke: { src: hzkakisukeArt, objectPosition: "50% 50%" },
  hzrurio: { src: hzrurioArt, objectPosition: "50% 50%" },
  hzokou: { src: hzokouArt, objectPosition: "50% 50%" },
  hzkarauri: { src: hzkarauriArt, objectPosition: "50% 50%" },
  hznasubi: { src: hznasubiArt, objectPosition: "50% 50%" },
  hzkarashi: { src: hzkarashiArt, objectPosition: "50% 50%" },
};
