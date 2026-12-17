// @ts-nocheck
// バッチ47: ぼくのなつやすみ残り14枚＋モンハン6枚
// カードデータ（作品別ファイル。旧 generate.ts L14859-L14956）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ47: ぼくのなつやすみ残り14枚＋モンハン6枚 ----
// バルファルク・アマツマガツチは追加済みのため無視し、
// ゴグマジオス・オストガロアを繰り上げて20枚。ふりがな・
// フリガナ・中黒なしでも召喚可（裸名が他作品と衝突する
// メガネ・沙織・タケシは collisions.ts の候補選択に回す）。
// 各キャラ画像を1人ずつ調べ、生成ドット絵19枚（背景あり・
// 顔可視）を sprite.tsx FULL_CARD_ART に所有（相楽靖子は
// 絵未生成）。作品固有ギミック: ぼくなつ「夏休みの思い出」
// （バッチ46と共通）、モンハン「古龍の咆哮」（HP半分以下で
// 与ダメージ+15%、battle.tsx mhRoarMult）。
export const BNFAT_NAMES = ["ファット", "ふぁっと", "ファット（ぼくのなつやすみ）", "ぼくのなつやすみのファット", "Fat (Boku no Natsuyasumi)"];
export function bnfatCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "食いしん坊の少年", classId: "hero", elementId: "earth", subElementId: "normal", hp: 264, atk: 35, spd: 23, form: "humanoid", species: "bnfat", skin: "#ffe0d0", hair: "#23232e", primary: "#e8862a", secondary: "#2a5ab0", accent: "#3a9a4a", s1: ["ファットの腹太鼓", 204, "earth"], d1: "腹太鼓の音で敵1体を近距離から驚かせる。20%の確率で相手を恐怖状態にする。", s2: ["ファットのスイカ分け", 160, "light"], d2: "冷たいスイカを分けて味方全体のHPを回復する。", ab: ["ファットの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNMEGANE_NAMES = ["メガネ（ぼくのなつやすみ）", "ぼくのなつやすみのメガネ", "めがね（ぼくのなつやすみ）", "Megane (Boku no Natsuyasumi)"];
export function bnmeganeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虫博士の少年", classId: "mage", elementId: "leaf", subElementId: "psycho", hp: 244, atk: 33, spd: 30, form: "humanoid", species: "bnmegane", skin: "#ffe0d0", hair: "#23232e", primary: "#7fd4e8", secondary: "#ffffff", accent: "#2e7d32", s1: ["メガネの虫眼鏡", 196, "psycho"], d1: "虫眼鏡の光で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["メガネの観察記録", 0, "psycho"], d2: "観察記録の読み上げで敵全体のこうげきを1段階低下させる。", ab: ["メガネの急所", "クリティカル率が30%になる。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNSAORI_NAMES = ["沙織（ぼくのなつやすみ）", "ぼくのなつやすみの沙織", "さおり（ぼくのなつやすみ）", "Saori (Boku no Natsuyasumi)"];
export function bnsaoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夏の日のお姉さん", classId: "priest", elementId: "lovely", subElementId: "light", hp: 252, atk: 32, spd: 28, form: "humanoid", species: "bnsaori", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#b39ddb", secondary: "#ffffff", accent: "#f06292", s1: ["沙織の手当て", 168, "light"], d1: "優しい手当てで味方1体のHPを回復する。", s2: ["沙織の夕涼み", 150, "lovely"], d2: "夕涼みの風で敵全体を遠距離から惑わせる。20%の確率で相手を興奮状態にする。", ab: ["沙織の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNKENBO_NAMES = ["ケン坊", "けんぼう", "ケン坊（ぼくのなつやすみ）", "ぼくのなつやすみのケン坊", "Kenbo"];
export function bnkenboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海辺の釣り少年", classId: "hero", elementId: "water", subElementId: "battle", hp: 248, atk: 35, spd: 36, form: "humanoid", species: "bnkenbo", skin: "#f2c79b", hair: "#23232e", primary: "#2e7d32", secondary: "#8a5a2a", accent: "#38bdf8", s1: ["ケン坊の釣り竿", 202, "water"], d1: "釣り竿を操って敵1体を遠距離から引き倒す。", s2: ["ケン坊の岩場ダッシュ", 214, "battle"], d2: "岩場を駆ける勢いで敵1体を近距離から押し倒す。", ab: ["ケン坊の先手", "常に先手で攻撃する。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNKENJII_NAMES = ["ケン坊のおじいちゃん", "けんぼうのおじいちゃん", "ケン坊のおじいちゃん（ぼくのなつやすみ）", "ぼくのなつやすみのケン坊のおじいちゃん"];
export function bnkenjiiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "港の長老", classId: "hero", elementId: "water", subElementId: "earth", hp: 262, atk: 34, spd: 24, form: "humanoid", species: "bnkenjii", skin: "#f2c79b", hair: "#e8e8f0", primary: "#2a4d9b", secondary: "#5a3a2a", accent: "#38bdf8", s1: ["じいちゃんの投網", 154, "water"], d1: "投網を広げて敵全体を遠距離から絡める。20%の確率で相手を麻痺状態にする。", s2: ["じいちゃんの拳骨", 196, "earth"], d2: "長老の拳骨で敵1体を近距離から打ち倒す。", ab: ["じいちゃんの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNYOSANO_NAMES = ["与謝野先生", "よさのせんせい", "与謝野先生（ぼくのなつやすみ）", "ぼくのなつやすみの与謝野先生"];
export function bnyosanoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夏の教室の先生", classId: "mage", elementId: "psycho", subElementId: "light", hp: 250, atk: 34, spd: 27, form: "humanoid", species: "bnyosano", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#ffffff", secondary: "#6b4a2a", accent: "#7a4fd0", s1: ["与謝野先生の講義", 158, "psycho"], d1: "夏の講義で敵全体を遠距離から圧倒する。20%の確率で相手を混乱状態にする。", s2: ["与謝野先生の号令", 0, "brave"], d2: "先生の号令で味方全体のこうげきを1段階アップさせる。", ab: ["与謝野先生の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNYOSHIKO_NAMES = ["ヨシコちゃん", "よしこちゃん", "ヨシコちゃん（ぼくのなつやすみ）", "ぼくのなつやすみのヨシコちゃん", "Yoshiko"];
export function bnyoshikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海辺の少女", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 242, atk: 32, spd: 37, form: "humanoid", species: "bnyoshiko", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["ヨシコの貝殻投げ", 190, "wind"], d1: "貝殻を投げて敵1体を遠距離から打ち倒す。", s2: ["ヨシコの笑顔", 146, "lovely"], d2: "海辺の笑顔で敵全体を遠距離から惑わせる。25%の確率で相手を興奮状態にする。", ab: ["ヨシコの身捌き", "25%の確率で攻撃を回避する。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNANIKI_NAMES = ["アニキくん", "あにきくん", "アニキくん（ぼくのなつやすみ）", "ぼくのなつやすみのアニキくん"];
export function bnanikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れる兄貴分", classId: "hero", elementId: "battle", subElementId: "wind", hp: 258, atk: 37, spd: 33, form: "humanoid", species: "bnaniki", skin: "#f2c79b", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["アニキの拳", 222, "battle"], d1: "頼れる拳で敵1体を近距離から打ち倒す。", s2: ["アニキの睨み", 0, "dark"], d2: "兄貴分の睨みで敵全体のこうげきを1段階低下させる。", ab: ["アニキの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNTAKESHI_NAMES = ["タケシ（ぼくのなつやすみ）", "ぼくのなつやすみのタケシ", "たけし（ぼくのなつやすみ）", "Takeshi (Boku no Natsuyasumi)"];
export function bntakeshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "牧場の野球少年", classId: "hero", elementId: "normal", subElementId: "wind", hp: 250, atk: 35, spd: 38, form: "humanoid", species: "bntakeshi", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#2a5ab0", accent: "#ffffff", s1: ["タケシの豪速球", 208, "normal"], d1: "豪速球で敵1体を遠距離から打ち倒す。", s2: ["タケシのスライディング", 198, "wind"], d2: "スライディングで敵1体を近距離から押し倒す。", ab: ["タケシの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNSHIGERU_NAMES = ["シゲル", "しげる", "シゲル（ぼくのなつやすみ）", "ぼくのなつやすみのシゲル", "Shigeru (Boku no Natsuyasumi)"];
export function bnshigeruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛍の少年", classId: "mage", elementId: "leaf", subElementId: "dark", hp: 246, atk: 33, spd: 29, form: "humanoid", species: "bnshigeru", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["シゲルの蛍の光", 152, "leaf"], d1: "蛍の光で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", s2: ["シゲルの虫かご", 188, "dark"], d2: "虫かごを振り回して敵1体を近距離から押し倒す。", ab: ["シゲルの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNYASUKO_NAMES = ["相楽靖子", "さがらやすこ", "相楽靖子（ぼくのなつやすみ）", "ぼくのなつやすみの相楽靖子", "Yasuko Sagara"];
export function bnyasukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "島のお母さん", classId: "priest", elementId: "light", subElementId: "lovely", hp: 258, atk: 31, spd: 25, form: "humanoid", species: "bnyasuko", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#7fd4e8", secondary: "#f06292", accent: "#ffffff", s1: ["靖子の麦茶", 162, "light"], d1: "冷たい麦茶で味方全体のHPを回復する。", s2: ["靖子の叱咤", 0, "psycho"], d2: "お母さんの叱咤で敵1体のこうげきを1段階低下させる。", ab: ["靖子の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNHIKARU_NAMES = ["相楽光", "さがらひかり", "相楽光（ぼくのなつやすみ）", "ぼくのなつやすみの相楽光", "Hikaru Sagara"];
export function bnhikaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スケッチの少女", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 244, atk: 32, spd: 34, form: "humanoid", species: "bnhikaru", skin: "#ffe0d0", hair: "#23232e", primary: "#f06292", secondary: "#ffffff", accent: "#7fd4e8", s1: ["光のスケッチ", 194, "lovely"], d1: "スケッチの閃きで敵1体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", s2: ["光の手当て", 164, "light"], d2: "優しい手当てで味方1体のHPを回復する。", ab: ["光の身捌き", "25%の確率で攻撃を回避する。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNYOU_NAMES = ["仲川洋", "なかがわよう", "仲川洋（ぼくのなつやすみ）", "ぼくのなつやすみの仲川洋", "Yo Nakagawa"];
export function bnyouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "島を訪れた男", classId: "mage", elementId: "psycho", subElementId: "water", hp: 252, atk: 34, spd: 28, form: "humanoid", species: "bnyou", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#8a7a5a", accent: "#38bdf8", s1: ["仲川のカメラ", 200, "psycho"], d1: "カメラの閃光で敵1体を遠距離から撃つ。", s2: ["仲川の船旅", 150, "water"], d2: "船旅の波で敵全体を遠距離から押し流す。", ab: ["仲川の急所", "クリティカル率が30%になる。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNSIMON_NAMES = ["サイモン・ライヒ", "サイモンライヒ", "さいもん・らいひ", "さいもんらいひ", "サイモン・ライヒ（ぼくのなつやすみ）", "Simon Reich"];
export function bnsimonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の外国人", classId: "mage", elementId: "dark", subElementId: "faker", hp: 260, atk: 37, spd: 30, form: "humanoid", species: "bnsimon", skin: "#ffe8e0", hair: "#e8c85a", primary: "#f6e3c0", secondary: "#23232e", accent: "#d92b3a", s1: ["サイモンの懐中時計", 216, "dark"], d1: "懐中時計の針で敵1体を遠距離から射抜く。20%の確率で相手を呪い状態にする。", s2: ["サイモンの微笑み", 0, "faker"], d2: "謎の微笑みで敵全体のすばやさを1段階低下させる。", ab: ["サイモンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const MHAKAM_NAMES = ["アカムトルム", "あかむとるむ", "アカムトルム（モンスターハンター）", "モンスターハンターのアカムトルム", "Akantor"];
export function mhakamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "覇竜", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 284, atk: 39, spd: 26, form: "dragon", species: "mhakam", skin: "#23232e", hair: "#7a1a1a", primary: "#23232e", secondary: "#c0272d", accent: "#f49a3c", s1: ["覇竜の牙突進", 252, "flame"], d1: "巨大な牙で敵1体を近距離から突き倒す。20%の確率で相手をやけど状態にする。", s2: ["溶岩ブレス", 164, "flame"], d2: "溶岩のブレスで敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["アカムの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHUKAM_NAMES = ["ウカムルバス", "うかむるばす", "ウカムルバス（モンスターハンター）", "モンスターハンターのウカムルバス", "Ukanlos"];
export function mhukamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "崩竜", classId: "monster", elementId: "ice", subElementId: "dragon", hp: 284, atk: 38, spd: 24, form: "dragon", species: "mhukam", skin: "#e8ecf2", hair: "#7cc7ff", primary: "#e8ecf2", secondary: "#bcd2e8", accent: "#38bdf8", s1: ["崩竜の顎", 248, "ice"], d1: "巨大な顎で敵1体を近距離から噛み砕く。20%の確率で相手を凍結状態にする。", s2: ["雪崩ブレス", 160, "ice"], d2: "雪崩のブレスで敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", ab: ["ウカムの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHGMIRAOS_NAMES = ["グラン・ミラオス", "グランミラオス", "ぐらん・みらおす", "ぐらんみらおす", "グラン・ミラオス（モンスターハンター）", "Dire Miralis"];
export function mhgmiraosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "煌黒龍", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 292, atk: 39, spd: 25, form: "dragon", species: "mhgmiraos", skin: "#1a1a22", hair: "#c0272d", primary: "#1a1a22", secondary: "#3a3a4a", accent: "#f49a3c", s1: ["煌黒龍の爪", 256, "dragon"], d1: "マグマを纏う爪で敵1体を近距離から引き裂く。", s2: ["マグマの雨", 168, "flame"], d2: "マグマの雨で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["ミラオスの執念", "ダメージを受けるたび、こうげきが1段階アップする。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHDARA_NAMES = ["ダラ・アマデュラ", "ダラアマデュラ", "だら・あまでゅら", "だらあまでゅら", "ダラ・アマデュラ（モンスターハンター）", "Dalamadur"];
export function mhdaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛇王龍", classId: "monster", elementId: "dragon", subElementId: "wind", hp: 288, atk: 38, spd: 28, form: "serpent", species: "mhdara", skin: "#2a6a8a", hair: "#38bdf8", primary: "#2a6a8a", secondary: "#7fd4e8", accent: "#f4c92f", s1: ["蛇王龍の巻き付き", 244, "dragon"], d1: "巨大な体で敵1体を近距離から締め上げる。20%の確率で相手を麻痺状態にする。", s2: ["隕石落とし", 172, "earth"], d2: "隕石を落として敵全体を遠距離から押し潰す。", ab: ["ダラの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHGOGMA_NAMES = ["ゴグマジオス", "ごぐまじおす", "ゴグマジオス（モンスターハンター）", "モンスターハンターのゴグマジオス", "Gogmazios"];
export function mhgogmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨戟龍", classId: "monster", elementId: "dark", subElementId: "flame", hp: 290, atk: 39, spd: 23, form: "dragon", species: "mhgogma", skin: "#101018", hair: "#c0272d", primary: "#101018", secondary: "#23232e", accent: "#ff5a2a", s1: ["巨戟龍の重油弾", 250, "dark"], d1: "重油の弾で敵1体を遠距離から撃ち抜く。20%の確率で相手を毒状態にする。", s2: ["タールの奔流", 162, "dark"], d2: "タールの奔流で敵全体を遠距離から押し流す。20%の確率で相手を毒状態にする。", ab: ["ゴグマの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHOSTO_NAMES = ["オストガロア", "おすとがろあ", "オストガロア（モンスターハンター）", "モンスターハンターのオストガロア", "Nakarkos"];
export function mhostoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "骸龍", classId: "monster", elementId: "horror", subElementId: "water", hp: 280, atk: 37, spd: 27, form: "dragon", species: "mhosto", skin: "#e8ecf2", hair: "#38bdf8", primary: "#e8ecf2", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["骸龍の触手", 238, "horror"], d1: "骸を纏う触手で敵1体を近距離から打ち倒す。20%の確率で相手を恐怖状態にする。", s2: ["骸の吐息", 156, "water"], d2: "骸の吐息で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["オストの吸収", "与えたダメージの25%分、自分のHPを回復する。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const BATCH47_CARDS: [string[], (name: string) => GeneratedCard][] = [[BNFAT_NAMES, bnfatCard], [BNMEGANE_NAMES, bnmeganeCard], [BNSAORI_NAMES, bnsaoriCard], [BNKENBO_NAMES, bnkenboCard], [BNKENJII_NAMES, bnkenjiiCard], [BNYOSANO_NAMES, bnyosanoCard], [BNYOSHIKO_NAMES, bnyoshikoCard], [BNANIKI_NAMES, bnanikiCard], [BNTAKESHI_NAMES, bntakeshiCard], [BNSHIGERU_NAMES, bnshigeruCard], [BNYASUKO_NAMES, bnyasukoCard], [BNHIKARU_NAMES, bnhikaruCard], [BNYOU_NAMES, bnyouCard], [BNSIMON_NAMES, bnsimonCard], [MHAKAM_NAMES, mhakamCard], [MHUKAM_NAMES, mhukamCard], [MHGMIRAOS_NAMES, mhgmiraosCard], [MHDARA_NAMES, mhdaraCard], [MHGOGMA_NAMES, mhgogmaCard], [MHOSTO_NAMES, mhostoCard]];
export function batch47Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH47_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
