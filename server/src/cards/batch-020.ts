// @ts-nocheck
// バッチ20: 刃牙残り15 + モンハン未追加4 + ブレイブリー先頭1
// カードデータ（作品別ファイル。旧 generate.ts L12016-L12121）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ20: 刃牙残り15 + モンハン未追加4 + ブレイブリー先頭1 ----
// 宮本武蔵（刃牙）は既存の宮本武蔵（鬼武者）と同名・同一人物のため
// 重複扱いで繰り上げ。ティガレックス／ナルガクルガ／ジンオウガ／
// ラギアクルスも追加済みのため、モンハン未追加のライゼクス／
// ガムート／イヴェルカーナ／ムフェト・ジーヴァへ繰り上げ、
// 残り1枚は次作品ブレイブリーデフォルトのティズ・オーリア。
// 愚地克巳・ビスケット・オリバは絵が未生成（生成失敗）。
export const BKHANAYAMA_NAMES = ["花山薫", "はなやまかおる", "ハナヤマカオル", "花山", "はなやま", "Kaoru Hanayama"];
export function bkHanayamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本一の喧嘩師", classId: "hero", elementId: "battle", subElementId: "earth", hp: 575, atk: 40, spd: 26, form: "humanoid", species: "bkhanayama", skin: "#f2c79b", hair: "#1a1a22", primary: "#ffffff", secondary: "#5e2a8a", accent: "#f4c92f", s1: ["侠客立ち", 265, "battle"], d1: "侠客立ちの重い一撃で敵1体を近距離から殴る。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["花山の握力", 165, "earth"], d2: "凄まじい握力で敵全体を近距離から締め上げる。25%の確率で相手を恐怖状態にする。", ab: ["背中の侠客立ち", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const BKDOPPO_NAMES = ["愚地独歩", "おろちどっぽ", "オロチドッポ", "独歩", "どっぽ", "Doppo Orochi"];
export function bkDoppoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武神", classId: "hero", elementId: "battle", subElementId: "brave", hp: 555, atk: 39, spd: 34, form: "humanoid", species: "bkdoppo", skin: "#f2c79b", hair: "#1a1a22", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["独歩の正拳", 250, "battle"], d1: "正拳で敵1体を近距離から突く。25%の確率で相手をすくみ状態にする。", s2: ["独歩の蹴り", 180, "battle"], d2: "蹴りで敵1体を近距離から打つ。25%の確率で相手のすばやさが1段階下がる。", ab: ["武神の眼", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const BKKATSUMI_NAMES = ["愚地克巳", "おろちかつみ", "オロチカツミ", "克巳", "かつみ", "Katsumi Orochi"];
export function bkKatsumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神心会の若き虎", classId: "hero", elementId: "battle", subElementId: "wind", hp: 545, atk: 38, spd: 40, form: "humanoid", species: "bkkatsumi", skin: "#f2c79b", hair: "#1a1a22", primary: "#ffffff", secondary: "#23232e", accent: "#7cc7ff", s1: ["マッハ突き", 245, "battle"], d1: "音速の突きで敵1体を近距離から打つ。25%の確率で相手をすくみ状態にする。", s2: ["音速の連打", 155, "wind"], d2: "音速の連打で敵全体に近距離から殴り込む。20%の確率で相手のすばやさが1段階下がる。", ab: ["音速の拳", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BKSHIBUKAWA_NAMES = ["渋川剛気", "しぶかわごうき", "シブカワゴウキ", "渋川", "しぶかわ", "Goki Shibukawa"];
export function bkShibukawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合気の達人", classId: "hero", elementId: "faker", subElementId: "wind", hp: 510, atk: 34, spd: 36, form: "humanoid", species: "bkshibukawa", skin: "#f2c79b", hair: "#c0c8d4", primary: "#ffffff", secondary: "#3a3f52", accent: "#7ac74f", s1: ["渋川流合気", 225, "faker"], d1: "合気で敵1体を近距離から投げ飛ばす。30%の確率で相手を混乱状態にする。", s2: ["達人の投げ", 160, "wind"], d2: "達人の投げで敵全体を近距離から崩す。20%の確率で相手のすばやさが1段階下がる。", ab: ["合気の達人", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階下がる。"] });
}
export const BKRESTU_NAMES = ["烈海王", "れつかいおう", "レツカイオウ", "烈", "れつ", "Retsu Kaioh"];
export function bkRestuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中国拳法の海王", classId: "hero", elementId: "battle", subElementId: "brave", hp: 565, atk: 40, spd: 38, form: "humanoid", species: "bkrestu", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["烈海王の蹴撃", 260, "battle"], d1: "鋭い蹴撃で敵1体を近距離から打つ。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["辮髪の鞭", 175, "wind"], d2: "辮髪を鞭のように振るい、敵全体を遠距離から打つ。25%の確率で相手を幻状態にする。", ab: ["海王の誇り", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const BKKUO_NAMES = ["郭海皇", "かくかいおう", "カクカイオウ", "郭", "かく", "Kaku Kaioh"];
export function bkKuoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中国拳法の至宝", classId: "hero", elementId: "faker", subElementId: "earth", hp: 530, atk: 36, spd: 30, form: "humanoid", species: "bkkuo", skin: "#f2c79b", hair: "#c0c8d4", primary: "#2e4a2e", secondary: "#3a3f52", accent: "#f4c92f", s1: ["消力（シャオリー）", 230, "faker"], d1: "消力で敵1体の力を流し、近距離から崩す。25%の確率で相手を混乱状態にする。", s2: ["郭海皇の掌底", 170, "earth"], d2: "掌底で敵全体を近距離から打つ。25%の確率で相手を恐怖状態にする。", ab: ["消力", "攻撃を受けたとき、25%の確率で攻撃した相手を幻状態にする。"] });
}
export const BKOLIVA_NAMES = ["ビスケット・オリバ", "びすけっとおりば", "ビスケットオリバ", "オリバ", "おりば", "Biscuit Oliva"];
export function bkOlivaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミスター・アンチェイン", classId: "monster", elementId: "battle", subElementId: "earth", hp: 585, atk: 40, spd: 28, form: "humanoid", species: "bkoliva", skin: "#c98a5a", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["オリバの拳", 270, "battle"], d1: "巨大な拳で敵1体を近距離から殴り潰す。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["アンチェインの圧", 180, "earth"], d2: "アンチェインの圧で敵全体を近距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["アンチェイン", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const BKPICKLE_NAMES = ["ピクル", "ぴくる", "Pickle"];
export function bkPickleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "原始の男", classId: "monster", elementId: "battle", subElementId: "horror", hp: 590, atk: 40, spd: 32, form: "humanoid", species: "bkpickle", skin: "#c98a5a", hair: "#1a1a22", primary: "#8a7a5a", secondary: "#3a3f52", accent: "#d92b3a", s1: ["ピクルの噛みつき", 255, "battle"], d1: "噛みつきで敵1体を近距離から食いちぎる。25%の確率で相手を毒状態にする。", s2: ["ピクルの咆哮", 175, "horror"], d2: "ピクルの咆哮で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["原始の本能", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const BKMOTOBE_NAMES = ["本部以蔵", "もとべいぞう", "モトベイゾウ", "本部", "もとべ", "Izou Motobe"];
export function bkMotobeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柔術の達人", classId: "hero", elementId: "battle", subElementId: "metal", hp: 535, atk: 37, spd: 33, form: "humanoid", species: "bkmotobe", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a3f52", secondary: "#23232e", accent: "#c0c8d4", s1: ["本部の武器術", 240, "metal"], d1: "武器術で敵1体を遠距離から打つ。25%の確率で相手をすくみ状態にする。", s2: ["本部の柔術", 165, "battle"], d2: "柔術で敵全体を近距離から崩す。20%の確率で相手のすばやさが1段階下がる。", ab: ["武器の達人", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const BKSHIBA_NAMES = ["柴千春", "しばちはる", "シバチハル", "千春", "ちはる", "Chiharu Shiba"];
export function bkShibaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "根性の天才", classId: "hero", elementId: "battle", subElementId: "dark", hp: 500, atk: 35, spd: 30, form: "humanoid", species: "bkshiba", skin: "#f2c79b", hair: "#f6c945", primary: "#23232e", secondary: "#5e2a8a", accent: "#ffffff", s1: ["柴千春の頭突き", 235, "battle"], d1: "根性の頭突きで敵1体を近距離から打つ。25%の確率で相手をすくみ状態にする。", s2: ["根性の連打", 150, "dark"], d2: "根性の連打で敵全体に近距離から殴り込む。20%の確率で相手を恐怖状態にする。", ab: ["根性の天才", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const BKKOSHO_NAMES = ["鎬昂昇", "しのぎこうしょう", "シノギコウショウ", "昂昇", "こうしょう", "Kosho Shinogi"];
export function bkKoshoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "斬撃空手", classId: "hero", elementId: "battle", subElementId: "wind", hp: 520, atk: 36, spd: 42, form: "humanoid", species: "bkkosho", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3f52", accent: "#7cc7ff", s1: ["鎬流斬撃", 245, "battle"], d1: "斬撃空手で敵1体を近距離から斬る。25%の確率で相手を毒状態にする。", s2: ["昂昇の飛び蹴り", 165, "wind"], d2: "飛び蹴りで敵1体を遠距離から打つ。25%の確率で相手のすばやさが1段階下がる。", ab: ["斬撃の空手家", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BKKUREHA_NAMES = ["鎬紅葉", "しのぎくれは", "シノギクレハ", "紅葉", "くれは", "Kureha Shinogi"];
export function bkKurehaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒手", classId: "hero", elementId: "faker", subElementId: "dark", hp: 515, atk: 35, spd: 38, form: "humanoid", species: "bkkureha", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#3a3f52", accent: "#9a5cf0", s1: ["毒手", 230, "faker"], d1: "毒手で敵1体を近距離から打つ。30%の確率で相手を毒状態にする。", s2: ["紅葉の毒霧", 155, "dark"], d2: "毒霧で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["毒手の使い手", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const BKDORIAN_NAMES = ["ドリアン", "どりあん", "Dorian"];
export function bkDorianCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死刑囚", classId: "monster", elementId: "dark", subElementId: "faker", hp: 525, atk: 37, spd: 34, form: "humanoid", species: "bkdorian", skin: "#f2c79b", hair: "#c0c8d4", primary: "#3a3f52", secondary: "#23232e", accent: "#9a5cf0", s1: ["ドリアンの催眠術", 225, "faker"], d1: "催眠術で敵1体を遠距離から惑わせる。30%の確率で相手を幻状態にする。", s2: ["ドリアンのワイヤー", 160, "dark"], d2: "ドリアンのワイヤーで敵全体を遠距離から絡め取る。25%の確率で相手を混乱状態にする。", ab: ["催眠術師", "攻撃を受けたとき、25%の確率で攻撃した相手を幻状態にする。"] });
}
export const BKSPECK_NAMES = ["スペック", "すぺっく", "Spec"];
export function bkSpeckCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無呼吸連打の男", classId: "monster", elementId: "battle", subElementId: "horror", hp: 540, atk: 38, spd: 36, form: "humanoid", species: "bkspeck", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3f52", accent: "#d92b3a", s1: ["無呼吸連打", 250, "battle"], d1: "無呼吸連打で敵1体を近距離から殴り続ける。25%の確率で相手をすくみ状態にする。", s2: ["スペックの蹴り", 170, "horror"], d2: "蹴りで敵全体を近距離から薙ぎ払う。25%の確率で相手を恐怖状態にする。", ab: ["持久力", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const BKRYU_NAMES = ["柳龍光", "やなぎりゅうこう", "ヤナギリュウコウ", "柳", "やなぎ", "Ryuukou Yanagi"];
export function bkRyuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空道", classId: "hero", elementId: "dark", subElementId: "faker", hp: 530, atk: 36, spd: 40, form: "humanoid", species: "bkryu", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3f52", accent: "#7ac74f", s1: ["柳の毒手", 235, "dark"], d1: "毒手で敵1体を近距離から打つ。25%の確率で相手を毒状態にする。", s2: ["龍光の真空波", 165, "faker"], d2: "真空波で敵全体を遠距離から打つ。25%の確率で相手を幻状態にする。", ab: ["空道の達人", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階下がる。"] });
}
export const MHAstalos_NAMES = ["ライゼクス", "らいぜくす", "Astalos", "モンスターハンターのライゼクス"];
export function mhAstalosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "電の反逆者", classId: "monster", elementId: "thunder", subElementId: "wind", hp: 560, atk: 39, spd: 42, form: "dragon", species: "mhastalos", skin: "#7ac74f", hair: "#2e7d32", primary: "#7ac74f", secondary: "#f6cf2e", accent: "#23232e", s1: ["電刃の翼撃", 255, "thunder"], d1: "電刃の翼で敵1体を近距離から斬る。25%の確率で相手を麻痺状態にする。", s2: ["電撃ブレス", 170, "thunder"], d2: "電撃ブレスで敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["帯電", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const MHGAMMOTH_NAMES = ["ガムート", "がむーと", "Gammoth", "モンスターハンターのガムート"];
export function mhGammothCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨獣", classId: "monster", elementId: "ice", subElementId: "earth", hp: 595, atk: 40, spd: 22, form: "beast", species: "mhgammoth", skin: "#8a6a4a", hair: "#5d4037", primary: "#8a6a4a", secondary: "#e8ecf2", accent: "#7cc7ff", s1: ["ガムートの踏みつけ", 265, "earth"], d1: "巨大な足で敵1体を近距離から踏み潰す。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["雪崩の咆哮", 175, "ice"], d2: "雪崩の咆哮で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["巨獣の体躯", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const MHVELKHANA_NAMES = ["イヴェルカーナ", "いゔぇるかーな", "Velkhana", "モンスターハンターのイヴェルカーナ"];
export function mhVelkhanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "凍てつく支配者", classId: "monster", elementId: "ice", subElementId: "dragon", hp: 575, atk: 39, spd: 36, form: "dragon", species: "mhvelkhana", skin: "#3a4a8a", hair: "#7cc7ff", primary: "#3a4a8a", secondary: "#e8ecf2", accent: "#7cc7ff", s1: ["氷刃の翼撃", 250, "ice"], d1: "氷刃の翼で敵1体を近距離から斬る。25%の確率で相手を凍結状態にする。", s2: ["氷結ブレス", 180, "ice"], d2: "氷結ブレスで敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", ab: ["氷の鎧", "攻撃を受けたとき、25%の確率で攻撃した相手を凍結状態にする。"] });
}
export const MHSAFI_NAMES = ["ムフェト・ジーヴァ", "むふぇとじーゔぁ", "ムフェトジーヴァ", "Safi'jiiva", "モンスターハンターのムフェト・ジーヴァ"];
export function mhSafiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤き龍", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 595, atk: 40, spd: 30, form: "dragon", species: "mhsafi", skin: "#8a3a2a", hair: "#5d2a1a", primary: "#8a3a2a", secondary: "#3a3f52", accent: "#f6cf2e", s1: ["ムフェトの爪撃", 270, "dragon"], d1: "巨大な爪で敵1体を近距離から引き裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["地脈エネルギー", 185, "flame"], d2: "地脈エネルギーを放ち、敵全体を遠距離から焼く。25%の確率で相手を火傷状態にする。", ab: ["赤き龍の威圧", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const BDTIZ_NAMES = ["ティズ・オーリア", "てぃずおーりあ", "ティズ", "てぃず", "Tiz Arrior"];
export function bdTizCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "羊飼いの少年", classId: "hero", elementId: "brave", subElementId: "light", hp: 520, atk: 36, spd: 34, form: "humanoid", species: "bdtiz", skin: "#ffe0d0", hair: "#4a2c14", primary: "#f2e8d0", secondary: "#3a3f52", accent: "#7ac74f", s1: ["ティズの剣", 240, "brave"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["羊飼いの応援", 150, "light"], d2: "応援で味方全体のHPを回復する。", ab: ["クリスタルの加護", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const BATCH20_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [BKHANAYAMA_NAMES, bkHanayamaCard], [BKDOPPO_NAMES, bkDoppoCard],
  [BKKATSUMI_NAMES, bkKatsumiCard], [BKSHIBUKAWA_NAMES, bkShibukawaCard],
  [BKRESTU_NAMES, bkRestuCard], [BKKUO_NAMES, bkKuoCard],
  [BKOLIVA_NAMES, bkOlivaCard], [BKPICKLE_NAMES, bkPickleCard],
  [BKMOTOBE_NAMES, bkMotobeCard], [BKSHIBA_NAMES, bkShibaCard],
  [BKKOSHO_NAMES, bkKoshoCard], [BKKUREHA_NAMES, bkKurehaCard],
  [BKDORIAN_NAMES, bkDorianCard], [BKSPECK_NAMES, bkSpeckCard],
  [BKRYU_NAMES, bkRyuCard], [MHAstalos_NAMES, mhAstalosCard],
  [MHGAMMOTH_NAMES, mhGammothCard], [MHVELKHANA_NAMES, mhVelkhanaCard],
  [MHSAFI_NAMES, mhSafiCard], [BDTIZ_NAMES, bdTizCard],
];
export function batch20Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH20_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
