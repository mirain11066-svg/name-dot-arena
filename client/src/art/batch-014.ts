// 自動作品タスク バッチ14 (2026-12-11): サルゲッチュ残り +のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import sgpipotoronkArt from "../assets/sgpipotoronk-art.webp";
import sgukkipinkArt from "../assets/sgukkipink-art.webp";
import sgukkiblueArt from "../assets/sgukkiblue-art.webp";
import sgukkiredArt from "../assets/sgukkired-art.webp";
import sgukkiwhiteArt from "../assets/sgukkiwhite-art.webp";
import sgukkiyellowArt from "../assets/sgukkiyellow-art.webp";
import sgukkigreenArt from "../assets/sgukkigreen-art.webp";
import sgukkiorangeArt from "../assets/sgukkiorange-art.webp";
import sgukkikingArt from "../assets/sgukkiking-art.webp";
import smtheroArt from "../assets/smthero-art.webp";
import smtlawheroArt from "../assets/smtlawhero-art.webp";
import smtchaosheroArt from "../assets/smtchaoshero-art.webp";
import smtalephArt from "../assets/smtaleph-art.webp";
import smthirokoArt from "../assets/smthiroko-art.webp";
import smtzayinArt from "../assets/smtzayin-art.webp";
import smtyukoArt from "../assets/smtyuko-art.webp";
import smtchiakiArt from "../assets/smtchiaki-art.webp";
import smtisamuArt from "../assets/smtisamu-art.webp";
import smthikawaArt from "../assets/smthikawa-art.webp";
import smtnahobinoArt from "../assets/smtnahobino-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  sgpipotoronk: { src: sgpipotoronkArt, objectPosition: "50% 50%" },
  sgukkipink: { src: sgukkipinkArt, objectPosition: "50% 50%" },
  sgukkiblue: { src: sgukkiblueArt, objectPosition: "50% 50%" },
  sgukkired: { src: sgukkiredArt, objectPosition: "50% 50%" },
  sgukkiwhite: { src: sgukkiwhiteArt, objectPosition: "50% 50%" },
  sgukkiyellow: { src: sgukkiyellowArt, objectPosition: "50% 50%" },
  sgukkigreen: { src: sgukkigreenArt, objectPosition: "50% 50%" },
  sgukkiorange: { src: sgukkiorangeArt, objectPosition: "50% 50%" },
  sgukkiking: { src: sgukkikingArt, objectPosition: "50% 50%" },
  smthero: { src: smtheroArt, objectPosition: "50% 50%" },
  smtlawhero: { src: smtlawheroArt, objectPosition: "50% 50%" },
  smtchaoshero: { src: smtchaosheroArt, objectPosition: "50% 50%" },
  smtaleph: { src: smtalephArt, objectPosition: "50% 50%" },
  smthiroko: { src: smthirokoArt, objectPosition: "50% 50%" },
  smtzayin: { src: smtzayinArt, objectPosition: "50% 50%" },
  smtyuko: { src: smtyukoArt, objectPosition: "50% 50%" },
  smtchiaki: { src: smtchiakiArt, objectPosition: "50% 50%" },
  smtisamu: { src: smtisamuArt, objectPosition: "50% 50%" },
  smthikawa: { src: smthikawaArt, objectPosition: "50% 50%" },
  smtnahobino: { src: smtnahobinoArt, objectPosition: "50% 50%" },
};
