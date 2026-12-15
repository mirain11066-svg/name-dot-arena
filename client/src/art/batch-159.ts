// バッチ159: エロマンガ先生残り3枚+ご注文はうさぎですか？は全員追加済みのため無視し、ホリミヤ15枚+氷菓2枚(谷惟之・善名梨絵。河内亜也子=河内亞也子は追加済みのため別名追加し無視)で20枚。新ギミック「片桐高校の絆」「古典部の絆」(各+7%/体)、「ラノベ作家の絆」をエロマンガ全10枚に拡張。井浦基子・谷惟之は絵未生成pending。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import emgayameArt from "../assets/emgayame-art.webp";
import emgkyoukaArt from "../assets/emgkyouka-art.webp";
import emgchrisArt from "../assets/emgchris-art.webp";
import hrmkyoukoArt from "../assets/hrmkyouko-art.webp";
import hrmizumiArt from "../assets/hrmizumi-art.webp";
import hrmtooruArt from "../assets/hrmtooru-art.webp";
import hrmyukiArt from "../assets/hrmyuki-art.webp";
import hrmshouArt from "../assets/hrmshou-art.webp";
import hrmremiArt from "../assets/hrmremi-art.webp";
import hrmsakuraArt from "../assets/hrmsakura-art.webp";
import hrmshuuArt from "../assets/hrmshuu-art.webp";
import hrmakaneArt from "../assets/hrmakane-art.webp";
import hrmkouichiArt from "../assets/hrmkouichi-art.webp";
import hrmhonokaArt from "../assets/hrmhonoka-art.webp";
import hrmyurikoArt from "../assets/hrmyuriko-art.webp";
import hrmkyousukeArt from "../assets/hrmkyousuke-art.webp";
import hrmikiArt from "../assets/hrmiki-art.webp";
import hkzennaArt from "../assets/hkzenna-art.webp";
import hrmmotokoArt from "../assets/hrmmotoko-art.webp";
import hktaniArt from "../assets/hktani-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  emgayame: { src: emgayameArt, objectPosition: "50% 50%" },
  emgkyouka: { src: emgkyoukaArt, objectPosition: "50% 50%" },
  emgchris: { src: emgchrisArt, objectPosition: "50% 50%" },
  hrmkyouko: { src: hrmkyoukoArt, objectPosition: "50% 50%" },
  hrmizumi: { src: hrmizumiArt, objectPosition: "50% 50%" },
  hrmtooru: { src: hrmtooruArt, objectPosition: "50% 50%" },
  hrmyuki: { src: hrmyukiArt, objectPosition: "50% 50%" },
  hrmshou: { src: hrmshouArt, objectPosition: "50% 50%" },
  hrmremi: { src: hrmremiArt, objectPosition: "50% 50%" },
  hrmsakura: { src: hrmsakuraArt, objectPosition: "50% 50%" },
  hrmshuu: { src: hrmshuuArt, objectPosition: "50% 50%" },
  hrmakane: { src: hrmakaneArt, objectPosition: "50% 50%" },
  hrmkouichi: { src: hrmkouichiArt, objectPosition: "50% 50%" },
  hrmhonoka: { src: hrmhonokaArt, objectPosition: "50% 50%" },
  hrmyuriko: { src: hrmyurikoArt, objectPosition: "50% 50%" },
  hrmkyousuke: { src: hrmkyousukeArt, objectPosition: "50% 50%" },
  hrmiki: { src: hrmikiArt, objectPosition: "50% 50%" },
  hkzenna: { src: hkzennaArt, objectPosition: "50% 50%" },
  hrmmotoko: { src: hrmmotokoArt, objectPosition: "50% 50%" },
  hktani: { src: hktaniArt, objectPosition: "50% 50%" },
};
