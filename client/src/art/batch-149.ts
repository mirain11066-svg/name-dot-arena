// バッチ149: 絶体絶命でんぢゃらすじーさん残り2枚+ペンギンの問題15枚+その他コロコロ3枚。「でんぢゃらすじーさんの日常」拡張+新ギミック「桐野小学校の日常」(ペンギン同士+7%/体、battle.tsx pg149Mult)+「コロコロギャグ魂」(その他コロコロ同士+7%/体、cc149Mult)。ナレーション・校長先生・担任の先生は作品付き名・作品選択候補。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import pgpapaArt from "../assets/pgpapa-art.webp";
import ccbeckhamArt from "../assets/ccbeckham-art.webp";
import ccgokuouArt from "../assets/ccgokuou-art.webp";
import cckeshikasuArt from "../assets/cckeshikasu-art.webp";
import djkinjoArt from "../assets/djkinjo-art.webp";
import djnarrationArt from "../assets/djnarration-art.webp";
import pgblackArt from "../assets/pgblack-art.webp";
import pginoueArt from "../assets/pginoue-art.webp";
import pgkinoshitaArt from "../assets/pgkinoshita-art.webp";
import pgkobayashiArt from "../assets/pgkobayashi-art.webp";
import pgkouchoArt from "../assets/pgkoucho-art.webp";
import pgmamaArt from "../assets/pgmama-art.webp";
import pgmatsuiArt from "../assets/pgmatsui-art.webp";
import pgokamotoArt from "../assets/pgokamoto-art.webp";
import pgpenguinArt from "../assets/pgpenguin-art.webp";
import pgtanninArt from "../assets/pgtannin-art.webp";
import pgwatanabeArt from "../assets/pgwatanabe-art.webp";
import pgyamadaArt from "../assets/pgyamada-art.webp";
import pgymamaArt from "../assets/pgymama-art.webp";
import pgypapaArt from "../assets/pgypapa-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  pgpapa: { src: pgpapaArt, objectPosition: "50% 50%" },
  ccbeckham: { src: ccbeckhamArt, objectPosition: "50% 50%" },
  ccgokuou: { src: ccgokuouArt, objectPosition: "50% 50%" },
  cckeshikasu: { src: cckeshikasuArt, objectPosition: "50% 50%" },
  djkinjo: { src: djkinjoArt, objectPosition: "50% 50%" },
  djnarration: { src: djnarrationArt, objectPosition: "50% 50%" },
  pgblack: { src: pgblackArt, objectPosition: "50% 50%" },
  pginoue: { src: pginoueArt, objectPosition: "50% 50%" },
  pgkinoshita: { src: pgkinoshitaArt, objectPosition: "50% 50%" },
  pgkobayashi: { src: pgkobayashiArt, objectPosition: "50% 50%" },
  pgkoucho: { src: pgkouchoArt, objectPosition: "50% 50%" },
  pgmama: { src: pgmamaArt, objectPosition: "50% 50%" },
  pgmatsui: { src: pgmatsuiArt, objectPosition: "50% 50%" },
  pgokamoto: { src: pgokamotoArt, objectPosition: "50% 50%" },
  pgpenguin: { src: pgpenguinArt, objectPosition: "50% 50%" },
  pgtannin: { src: pgtanninArt, objectPosition: "50% 50%" },
  pgwatanabe: { src: pgwatanabeArt, objectPosition: "50% 50%" },
  pgyamada: { src: pgyamadaArt, objectPosition: "50% 50%" },
  pgymama: { src: pgymamaArt, objectPosition: "50% 50%" },
  pgypapa: { src: pgypapaArt, objectPosition: "50% 50%" },
};
