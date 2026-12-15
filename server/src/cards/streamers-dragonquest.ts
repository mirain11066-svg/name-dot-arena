// @ts-nocheck
// 有名配信者残り + ドラクエ batch
// カードデータ（作品別ファイル。旧 generate.ts L11140-L11255）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// 有名配信者残り + ドラクエ batch
// (auto queue batch 12, 2026-12-11): シバター /
// コムドット / 平成フラミンゴ / スカイピース /
// くれいち / ポッキー / 兄者弟者 / 釈迦 /
// スタンミ / よしなま / らっしゃー / みゃこ /
// はなまきドラゴ / ももんじゃ / ぐんたいガニ /
// ナスビナーラ / がいこつ / キャットリベリオ /
// 魔導鬼べドラー / 妖剣士オーレン. キヨ。・キヨ・
// キングスライムは追加済みのため無視し、釈迦と
// 同一人物のSHAKAは釈迦の別名として登録、不足分は
// ドラクエの次点4枚を繰り上げ。Fixed SP cards with
// generated full-card dot art (species yt* / dq* in
// sprite.tsx FULL_CARD_ART; くれいちと兄者弟者だけ
// 絵が未生成); HP pinned exact in FINAL_HP_PIN.
// Battle riders live in battle.tsx ogomOnHit +
// STATUS_ON_HIT; ranged / all-target marks and
// cooldowns live in game.ts.
export const YTSHIBATA_NAMES = ["シバター", "しばたー", "シバター（YouTuber）", "Shibata (YouTuber)"];
export function ytShibataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎上の格闘家", classId: "hero", elementId: "battle", subElementId: "flame", hp: 545, atk: 39, spd: 32, form: "humanoid", species: "ytshibata", skin: "#f2c79b", hair: "#6b4a2a", primary: "#ffffff", secondary: "#d92b3a", accent: "#23232e", s1: ["シバターの鉄拳", 250, "battle"], d1: "元格闘家の鉄拳で敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。", s2: ["炎上の絶叫", 165, "flame"], d2: "炎上覚悟の絶叫で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["格闘家の意地", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const YTCOMDOT_NAMES = ["コムドット", "こむどっと", "コムドット（YouTuber）", "Comdot"];
export function ytComdotCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地元ノリを全国へ", classId: "hero", elementId: "normal", subElementId: "brave", hp: 555, atk: 37, spd: 38, form: "humanoid", species: "ytcomdot", skin: "#ffe0d0", hair: "#8a5a34", primary: "#d92b3a", secondary: "#26355e", accent: "#f4c92f", s1: ["コムドットの地元ノリ", 240, "normal"], d1: "5人総出の地元ノリで敵1体を近距離から圧倒する。25%の確率で相手のすばやさが1段階低下する。", s2: ["全国への拡散", 160, "brave"], d2: "全国へ拡散する勢いで敵全体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", ab: ["5人の絆", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const YTHEISEI_NAMES = ["平成フラミンゴ", "へいせいふらみんご", "ヘイセイフラミンゴ", "Heisei Flamingo"];
export function ytHeiseiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "平成のフラミンゴ", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 500, atk: 31, spd: 42, form: "humanoid", species: "ytheisei", skin: "#ffe0d0", hair: "#8a5a34", primary: "#f49ac1", secondary: "#f4c92f", accent: "#ff8fc7", s1: ["フラミンゴステップ", 215, "wind"], d1: "フラミンゴのような軽やかなステップで敵1体を近距離から翻弄する。30%の確率で相手のすばやさが1段階低下する。", s2: ["平成のときめき", 155, "lovely"], d2: "2人の明るいときめきで敵全体を遠距離から魅了する。30%の確率で相手を興奮状態にする。", ab: ["2人の笑顔", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const YTSKYPEACE_NAMES = ["スカイピース", "すかいぴーす", "スカイピース（YouTuber）", "Sky Peace"];
export function ytSkyPeaceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青空のコンビ", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 510, atk: 32, spd: 40, form: "humanoid", species: "ytskypeace", skin: "#ffe0d0", hair: "#e8c85a", primary: "#7fb8e8", secondary: "#ffffff", accent: "#d92b3a", s1: ["スカイピースの青空ジャンプ", 220, "wind"], d1: "青空へ跳ぶような勢いで敵1体を近距離から圧倒する。20%の確率で相手をすくみ状態にする。", s2: ["テオとじんの笑い声", 150, "lovely"], d2: "2人の大笑いで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["青空の絆", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const YTKUREICHI_NAMES = ["くれいち", "くれいじーまぐねっと", "くれまぐ", "クレマグ", "Crazy Magnet"];
export function ytKureichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "磁石のように惹きつける3人組", classId: "hero", elementId: "faker", subElementId: "lovely", hp: 505, atk: 33, spd: 39, form: "humanoid", species: "ytkureichi", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#2e6fd9", accent: "#f4c92f", s1: ["マグネットの魅力", 225, "faker"], d1: "磁石のように惹きつける魅力で敵1体を遠距離からときめかせる。35%の確率で相手を興奮状態にする。", s2: ["くれいちのドタバタ", 155, "lovely"], d2: "3人のドタバタ劇で敵全体を近距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["惹きつける磁力", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const YTPOCKY_NAMES = ["ポッキー", "ぽっきー", "ポッキー（ゲーム実況者）", "PockySweets"];
export function ytPockyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マスクの実況者", classId: "hero", elementId: "horror", subElementId: "faker", hp: 520, atk: 34, spd: 37, form: "humanoid", species: "ytpocky", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#5e7ad9", s1: ["青鬼の影", 235, "horror"], d1: "青い鬼の影を背負い敵1体を遠距離から震え上がらせる。30%の確率で相手を恐怖状態にする。", s2: ["ポッキーのツッコミ", 160, "faker"], d2: "鋭いツッコミで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["マスクの素顔", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const YTANIJA_NAMES = ["兄者弟者", "あにじゃおとうとじゃ", "アニジャオトウトジャ", "兄者弟者（2BRO）", "2BRO"];
export function ytAnijaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "実況兄弟", classId: "hero", elementId: "normal", subElementId: "battle", hp: 540, atk: 36, spd: 34, form: "humanoid", species: "ytanija", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["兄者の冷静な狙撃", 230, "battle"], d1: "兄者の冷静な狙撃で敵1体を遠距離から射抜く。25%の確率で相手のすばやさが1段階低下する。", s2: ["弟者の援護射撃", 165, "normal"], d2: "弟者の援護射撃で敵全体を遠距離から牽制する。20%の確率で相手を恐怖状態にする。", ab: ["兄弟の絆", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const YTSHAKA_NAMES = ["釈迦", "しゃか", "シャカ", "SHAKA", "釈迦（配信者）", "Shaka"];
export function ytShakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "FPSの神", classId: "hero", elementId: "battle", subElementId: "metal", hp: 560, atk: 40, spd: 39, form: "humanoid", species: "ytshaka", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#f4c92f", accent: "#7fb8e8", s1: ["釈迦のヘッドショット", 260, "metal"], d1: "神業のヘッドショットで敵1体を遠距離から射抜く。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["Boyaの掛け声", 0, "battle"], d2: "決め台詞の掛け声で味方全体のこうげきを1段階アップさせる。", ab: ["FPSの神", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const YTSUTANMI_NAMES = ["スタンミ", "すたんみ", "スタンミじゃぱん", "すたんみじゃぱん", "Sutanmi"];
export function ytSutanmiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美貌の配信者", classId: "hero", elementId: "lovely", subElementId: "light", hp: 515, atk: 33, spd: 36, form: "humanoid", species: "ytsutanmi", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d8b25a", s1: ["スタンミの美貌", 220, "lovely"], d1: "彫りの深い美貌で敵1体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", s2: ["スタンミのクッキー缶", 155, "lovely"], d2: "人気のクッキー缶を開けて味方全体のHPを回復する。", ab: ["モデルのオーラ", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const YTYOSHINAMA_NAMES = ["よしなま", "ヨシナマ", "よしなま（配信者）", "Yoshinama"];
export function ytYoshinamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "土星の実況者", classId: "hero", elementId: "faker", subElementId: "wind", hp: 505, atk: 34, spd: 38, form: "humanoid", species: "ytyoshinama", skin: "#ffe0d0", hair: "#1a1a22", primary: "#7a5af5", secondary: "#23232e", accent: "#f4c92f", s1: ["よしなまのノンデリ発言", 230, "faker"], d1: "悪気のないノンデリ発言で敵1体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["土星の輪", 160, "wind"], d2: "土星の輪のような渦で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["心配性の慎重さ", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const YTRASSYA_NAMES = ["らっしゃー", "ラッシャー", "らっしゃー（配信者）", "Rassya"];
export function ytRassyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "顔芸の配信者", classId: "hero", elementId: "battle", subElementId: "flame", hp: 495, atk: 35, spd: 41, form: "humanoid", species: "ytrassya", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["らっしゃーの顔芸", 225, "battle"], d1: "顔芸全開の表情で敵1体を近距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["らっしゃーの突撃", 170, "flame"], d2: "勢い任せの突撃で敵全体を近距離から焼き尽くす。20%の確率で相手をやけど状態にする。", ab: ["顔芸の達人", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const YTMYAKO_NAMES = ["みゃこ", "ミャコ", "みゃこ（配信者）", "Myako"];
export function ytMyakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コスプレ配信者", classId: "hero", elementId: "lovely", subElementId: "psycho", hp: 500, atk: 32, spd: 37, form: "humanoid", species: "ytmyako", skin: "#ffe0d0", hair: "#23232e", primary: "#f49ac1", secondary: "#ffffff", accent: "#7a5af5", s1: ["みゃこのコスプレ", 220, "lovely"], d1: "可愛いコスプレ姿で敵1体を近距離からときめかせる。25%の確率で相手を興奮状態にする。", s2: ["シャドバの読み合い", 165, "psycho"], d2: "カードゲームの読み合いで敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", ab: ["コスプレイヤーの華", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const DQHANAMAKI_NAMES = ["はなまきドラゴ", "はなまきどらご", "ハナマキドラゴ", "Hanamakidrago"];
export function dqHanamakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花を巻いた竜", classId: "monster", elementId: "dragon", subElementId: "leaf", hp: 485, atk: 33, spd: 35, form: "dragon", species: "dqhanamaki", skin: "#7ac74f", hair: "#f49ac1", primary: "#7ac74f", secondary: "#f6e3c0", accent: "#f49ac1", s1: ["はなまきブレス", 225, "dragon"], d1: "花粉まじりのブレスで敵1体を遠距離から包み込む。25%の確率で相手を混乱状態にする。", s2: ["花畑の恵み", 150, "leaf"], d2: "花畑の恵みで味方全体のHPを回復する。", ab: ["花の香り", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const DQMOMONJA_NAMES = ["ももんじゃ", "モモンジャ", "ももんじゃ（ドラクエ）", "Momonja"];
export function dqMomonjaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ふわふわ滑空獣", classId: "monster", elementId: "wind", subElementId: "normal", hp: 470, atk: 31, spd: 44, form: "beast", species: "dqmomonja", skin: "#c8ccd8", hair: "#8a8f9a", primary: "#c8ccd8", secondary: "#ffffff", accent: "#f49ac1", s1: ["ももんじゃの滑空", 215, "wind"], d1: "膜翼を広げて滑空し敵1体を近距離から翻弄する。30%の確率で相手のすばやさが1段階低下する。", s2: ["ももんじゃの群れ", 145, "wind"], d2: "群れで舞い降りて敵全体を遠距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["けもの道", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const DQGUNTAI_NAMES = ["ぐんたいガニ", "ぐんたいがに", "グンタイガニ", "ぐんたいガニ（ドラクエ）"];
export function dqGuntaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軍隊のカニ", classId: "monster", elementId: "water", subElementId: "metal", hp: 535, atk: 37, spd: 28, form: "beast", species: "dqguntai", skin: "#d92b3a", hair: "#2e7d32", primary: "#d92b3a", secondary: "#2e7d32", accent: "#f4c92f", s1: ["ぐんたいガニのハサミ", 245, "metal"], d1: "大きなハサミで敵1体を近距離から挟み潰す。30%の確率で相手をすくみ状態にする。", s2: ["泡の砲撃", 160, "water"], d2: "泡の砲撃で敵全体を遠距離から押し流す。25%の確率で相手のすばやさが1段階低下する。", ab: ["甲羅の守り", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DQNASUBI_NAMES = ["ナスビナーラ", "なすびなーら", "ナスビナーラ（ドラクエ）", "Nasubinara"];
export function dqNasubiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "踊るナスビ", classId: "monster", elementId: "leaf", subElementId: "psycho", hp: 460, atk: 30, spd: 36, form: "beast", species: "dqnasubi", skin: "#7a5af5", hair: "#2e7d32", primary: "#7a5af5", secondary: "#2e7d32", accent: "#f49ac1", s1: ["ナスビナーラの踊り", 210, "psycho"], d1: "不思議な踊りで敵1体を近距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["ナスの毒霧", 150, "leaf"], d2: "毒の霧で敵全体を遠距離から包み込む。25%の確率で相手を毒状態にする。", ab: ["ダンサーのリズム", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const DQGAikotsu_NAMES = ["がいこつ", "ガイコツ", "がいこつ（ドラクエ）", "Gaikotsu"];
export function dqGaikotsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "骸骨の剣士", classId: "monster", elementId: "horror", subElementId: "dark", hp: 490, atk: 36, spd: 33, form: "humanoid", species: "dqgaikotsu", skin: "#f2f2f2", hair: "#8a8a8a", primary: "#8a8a8a", secondary: "#23232e", accent: "#c8ccd8", s1: ["がいこつの剣", 235, "dark"], d1: "錆びた剣で敵1体を近距離から斬りつける。25%の確率で相手をすくみ状態にする。", s2: ["骨のカタカタ", 155, "horror"], d2: "骨を鳴らす音で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["亡者の執念", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DQCATLIBERIO_NAMES = ["キャットリベリオ", "きゃっとりべりお", "キャット・リベリオ", "Cat Liberio"];
export function dqCatLiberioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊猫", classId: "monster", elementId: "battle", subElementId: "water", hp: 550, atk: 39, spd: 40, form: "beast", species: "dqcatliberio", skin: "#e8862a", hair: "#e8862a", primary: "#26355e", secondary: "#d92b3a", accent: "#d8b25a", s1: ["リベリオの剣撃", 255, "battle"], d1: "海賊猫の剣撃で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["天翔轟嵐斬", 170, "water"], d2: "水と風の斬撃で敵全体を遠距離から薙ぎ払う。20%の確率で相手のすばやさが1段階低下する。", ab: ["海賊猫の意地", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DQbedlar_NAMES = ["魔導鬼べドラー", "まどうきべどらー", "魔導鬼ベドラー", "べドラー", "Bedlar"];
export function dqBedlarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔導の鬼", classId: "monster", elementId: "dark", subElementId: "flame", hp: 575, atk: 40, spd: 30, form: "humanoid", species: "dqbedlar", skin: "#7a8a6a", hair: "#23232e", primary: "#5e2a8a", secondary: "#23232e", accent: "#d92b3a", s1: ["べドラーの魔導", 260, "dark"], d1: "魔導鬼の呪文で敵1体を遠距離から蝕む。30%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["魔導鬼の炎", 175, "flame"], d2: "魔導の炎で敵全体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。", ab: ["魔導鬼の威圧", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DQoren_NAMES = ["妖剣士オーレン", "ようけんしおーれん", "ヨウケンシオーレン", "オーレン", "Oren Wraithblade"];
export function dqOrenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "双剣の骸骨剣士", classId: "monster", elementId: "dark", subElementId: "metal", hp: 565, atk: 40, spd: 36, form: "humanoid", species: "dqoren", skin: "#f2f2f2", hair: "#8a8a8a", primary: "#23232e", secondary: "#5e2a8a", accent: "#c8ccd8", s1: ["牙王丸と竜斬刀", 255, "metal"], d1: "二振りの名剣で敵1体を近距離から斬り裂く。25%の確率で相手をすくみ状態にする。", s2: ["絶・なぎはらい", 175, "dark"], d2: "双剣のなぎはらいで敵全体を近距離から薙ぎ倒す。25%の確率で相手を恐怖状態にする。", ab: ["聖杯への執着", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const BATCH12_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [YTSHIBATA_NAMES, ytShibataCard], [YTCOMDOT_NAMES, ytComdotCard],
  [YTHEISEI_NAMES, ytHeiseiCard], [YTSKYPEACE_NAMES, ytSkyPeaceCard],
  [YTKUREICHI_NAMES, ytKureichiCard], [YTPOCKY_NAMES, ytPockyCard],
  [YTANIJA_NAMES, ytAnijaCard], [YTSHAKA_NAMES, ytShakaCard],
  [YTSUTANMI_NAMES, ytSutanmiCard], [YTYOSHINAMA_NAMES, ytYoshinamaCard],
  [YTRASSYA_NAMES, ytRassyaCard], [YTMYAKO_NAMES, ytMyakoCard],
  [DQHANAMAKI_NAMES, dqHanamakiCard], [DQMOMONJA_NAMES, dqMomonjaCard],
  [DQGUNTAI_NAMES, dqGuntaiCard], [DQNASUBI_NAMES, dqNasubiCard],
  [DQGAikotsu_NAMES, dqGaikotsuCard], [DQCATLIBERIO_NAMES, dqCatLiberioCard],
  [DQbedlar_NAMES, dqBedlarCard], [DQoren_NAMES, dqOrenCard],
];
export function batch12Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH12_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
