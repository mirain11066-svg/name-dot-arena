// バッチ142: 忍たま乱太郎残り8枚+おじゃる丸先頭12枚。「忍術学園の絆」拡張+新ギミック「月光町の絆」(おじゃる丸同士+7%/体、battle.tsx oj142Mult)。マイク・アカネ・カズマ・マコトは同名のため作品付き名・作品選択候補。斉藤タカ丸・電ボのみ絵未生成。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nintamasaburoArt from "../assets/nintamasaburo-art.webp";
import nintamahachizaemonArt from "../assets/nintamahachizaemon-art.webp";
import nintamakihachiroArt from "../assets/nintamakihachiro-art.webp";
import nintamamikiemonArt from "../assets/nintamamikiemon-art.webp";
import nintamashuichiroArt from "../assets/nintamashuichiro-art.webp";
import nintamazattoArt from "../assets/nintamazatto-art.webp";
import nintamamorozumiArt from "../assets/nintamamorozumi-art.webp";
import ojarumaruArt from "../assets/ojarumaru-art.webp";
import ojkazumaArt from "../assets/ojkazuma-art.webp";
import ojaobeeArt from "../assets/ojaobee-art.webp";
import ojokisukeArt from "../assets/ojokisuke-art.webp";
import ojakaneArt from "../assets/ojakane-art.webp";
import ojkooniArt from "../assets/ojkooni-art.webp";
import ojkintaroArt from "../assets/ojkintaro-art.webp";
import ojaiArt from "../assets/ojai-art.webp";
import ojmakotoArt from "../assets/ojmakoto-art.webp";
import ojmikeArt from "../assets/ojmike-art.webp";
import ojokorinArt from "../assets/ojokorin-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nintamasaburo: { src: nintamasaburoArt, objectPosition: "50% 50%" },
  nintamahachizaemon: { src: nintamahachizaemonArt, objectPosition: "50% 50%" },
  nintamakihachiro: { src: nintamakihachiroArt, objectPosition: "50% 50%" },
  nintamamikiemon: { src: nintamamikiemonArt, objectPosition: "50% 50%" },
  nintamashuichiro: { src: nintamashuichiroArt, objectPosition: "50% 50%" },
  nintamazatto: { src: nintamazattoArt, objectPosition: "50% 50%" },
  nintamamorozumi: { src: nintamamorozumiArt, objectPosition: "50% 50%" },
  ojarumaru: { src: ojarumaruArt, objectPosition: "50% 50%" },
  ojkazuma: { src: ojkazumaArt, objectPosition: "50% 50%" },
  ojaobee: { src: ojaobeeArt, objectPosition: "50% 50%" },
  ojokisuke: { src: ojokisukeArt, objectPosition: "50% 50%" },
  ojakane: { src: ojakaneArt, objectPosition: "50% 50%" },
  ojkooni: { src: ojkooniArt, objectPosition: "50% 50%" },
  ojkintaro: { src: ojkintaroArt, objectPosition: "50% 50%" },
  ojai: { src: ojaiArt, objectPosition: "50% 50%" },
  ojmakoto: { src: ojmakotoArt, objectPosition: "50% 50%" },
  ojmike: { src: ojmikeArt, objectPosition: "50% 50%" },
  ojokorin: { src: ojokorinArt, objectPosition: "50% 50%" },
};
