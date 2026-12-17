// @ts-nocheck
// バッチ38: DBD残り12枚＋ブロスタ8枚
// カードデータ（作品別ファイル。旧 generate.ts L13907-L14013）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ38: DBD残り12枚＋ブロスタ8枚 ----
// DBD（シェイプ〜デススリンガー）12枚とブロスタ
// （シェリー〜レオン）8枚で新規20枚。ナイトメア・
// スピリット・シェリー・コルト・ブロック・リコ・
// クロウ・レオンは他作品の同名カードがあるため
// 作品名つき正規名＋collisions.ts候補選択に登録
// （裸名・ふりがなで候補表示）。生成ドット絵
// （背景あり・顔可視）20枚を sprite.tsx
// FULL_CARD_ART に所有。
export const DBDSHAPE_NAMES = ["シェイプ", "しぇいぷ", "シェイプ（DBD）", "マイケル・マイヤーズ", "まいける・まいやーず", "マイケルマイヤーズ"];
export function dbdShapeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハドンフィールドの影", classId: "monster", elementId: "horror", subElementId: "dark", hp: 270, atk: 37, spd: 24, form: "humanoid", species: "dbdshape", skin: "#e8e0d8", hair: "#3a2a1a", primary: "#2a3a5a", secondary: "#23232e", accent: "#ffffff", s1: ["静寂の凝視", 0, "horror"], d1: "無言で見つめ続ける凝視で味方全体のこうげきを1段階アップさせる。", s2: ["包丁の無言撃", 246, "horror"], d2: "包丁で敵1体を近距離から無言で刺す。25%の確率で相手を恐怖状態にする。", ab: ["シェイプの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const DBDCANNIBAL_NAMES = ["カニバル", "かにばる", "カニバル（DBD）", "レザーフェイス", "れざーふぇいす"];
export function dbdCannibalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テキサスの食人鬼", classId: "monster", elementId: "horror", subElementId: "battle", hp: 274, atk: 39, spd: 27, form: "humanoid", species: "dbdcannibal", skin: "#f2c79b", hair: "#3a2a1a", primary: "#d8a028", secondary: "#5d4037", accent: "#d92b3a", s1: ["チェーンソーの大暴れ", 152, "battle"], d1: "チェーンソーを振り回して敵全体を近距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", s2: ["ハンマーの追撃", 218, "horror"], d2: "ハンマーで敵1体を近距離から殴りつける。", ab: ["カニバルの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const DBDNIGHTMARE_NAMES = ["ナイトメア（DBD）", "ナイトメア（Dead by Daylight）", "フレディ・クルーガー", "ふれでぃ・くるーがー", "フレディクルーガー"];
export function dbdNightmareCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢魔のフレディ", classId: "monster", elementId: "dark", subElementId: "psycho", hp: 258, atk: 35, spd: 31, form: "humanoid", species: "dbdnightmare", skin: "#c98a6a", hair: "#3a2a1a", primary: "#a02828", secondary: "#2e5a3a", accent: "#b8bcc8", s1: ["夢の世界への引き込み", 186, "psycho"], d1: "夢の世界へ引き込んで敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["爪手袋の切り裂き", 228, "dark"], d2: "爪手袋の刃で敵1体を近距離から切り裂く。25%の確率で相手を恐怖状態にする。", ab: ["ナイトメアの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const DBDPIG_NAMES = ["ピッグ", "ぴっぐ", "ピッグ（DBD）", "アマンダ・ヤング", "あまんだ・やんぐ", "アマンダヤング"];
export function dbdPigCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジグソウの後継者", classId: "monster", elementId: "creepy", subElementId: "faker", hp: 254, atk: 34, spd: 35, form: "humanoid", species: "dbdpig", skin: "#ffe0d0", hair: "#1a1a22", primary: "#a02828", secondary: "#23232e", accent: "#f2a0c0", s1: ["逆トラバサミの罠", 0, "faker"], d1: "逆トラバサミの罠の仕掛けで味方全体のこうげきを1段階アップさせる。", s2: ["隠密の奇襲", 222, "creepy"], d2: "しゃがんで忍び寄り、敵1体を近距離から奇襲する。25%の確率で相手を麻痺状態にする。", ab: ["ピッグの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const DBDCLOWN_NAMES = ["クラウン", "くらうん", "クラウン（DBD）", "ケネス・チェイス", "けねす・ちぇいす", "ケネスチェイス"];
export function dbdClownCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑う処刑人", classId: "monster", elementId: "horror", subElementId: "faker", hp: 272, atk: 36, spd: 26, form: "humanoid", species: "dbdclown", skin: "#ffffff", hair: "#b8bcc8", primary: "#7a1a3a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["催涙ガスの瓶", 164, "faker"], d1: "催涙ガスの瓶を投げて敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["バタフライナイフの舞", 214, "horror"], d2: "バタフライナイフを回して敵1体を近距離から斬る。25%の確率で相手を興奮状態にする。", ab: ["クラウンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const DBDSPIRIT_NAMES = ["スピリット（DBD）", "スピリット（Dead by Daylight）", "山岡凜", "やまおかりん", "ヤマオカリン"];
export function dbdSpiritCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山岡凜の怨念", classId: "monster", elementId: "dark", subElementId: "horror", hp: 256, atk: 36, spd: 38, form: "humanoid", species: "dbdspirit", skin: "#e8e8f0", hair: "#1a1a22", primary: "#ffffff", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["フェイズウォークの奇襲", 238, "dark"], d1: "霊界を歩いて背後に回り、敵1体を近距離から奇襲する。25%の確率で相手を恐怖状態にする。", s2: ["怨念の囁き", 142, "horror"], d2: "怨念の囁きで敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["スピリットの先手", "常に先手で攻撃する。"] });
}
export const DBDLEGION_NAMES = ["リージョン", "りーじょん", "リージョン（DBD）", "フランク・モリソン", "ふらんく・もりそん", "フランクモリソン"];
export function dbdLegionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四人の殺人鬼", classId: "monster", elementId: "faker", subElementId: "battle", hp: 252, atk: 33, spd: 40, form: "humanoid", species: "dbdlegion", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["狂乱の連続刺し", 196, "battle"], d1: "狂乱状態で駆け回り、敵1体を近距離から連続で刺す。25%の確率で相手を麻痺状態にする。", s2: ["レッグサックの脅し", 0, "faker"], d2: "四人の気配で脅し、味方全体のこうげきを1段階アップさせる。", ab: ["リージョンの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const DBDPLAGUE_NAMES = ["プレイグ", "ぷれいぐ", "プレイグ（DBD）", "アディリス", "あでぃりす"];
export function dbdPlagueCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バビロンの神官", classId: "monster", elementId: "creepy", subElementId: "dark", hp: 266, atk: 35, spd: 28, form: "humanoid", species: "dbdplague", skin: "#8a6a5a", hair: "#1a1a22", primary: "#f4c92f", secondary: "#5e2a8a", accent: "#3ecf5a", s1: ["黒死病の嘔吐", 178, "creepy"], d1: "黒死病の汚染を吐き出して敵全体を遠距離から蝕む。20%の確率で相手を毒状態にする。", s2: ["香炉の殴打", 210, "dark"], d2: "香炉を振り回して敵1体を近距離から殴る。25%の確率で相手を呪い状態にする。", ab: ["黒死病の吸収", "与えたダメージの25%分、自分のHPを回復する。"] });
}
export const DBDGHOSTFACE_NAMES = ["ゴーストフェイス", "ごーすとふぇいす", "ゴーストフェイス（DBD）", "ダニー・ジョンソン", "だにー・じょんそん", "ダニージョンソン"];
export function dbdGhostfaceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍び寄る報道者", classId: "monster", elementId: "faker", subElementId: "dark", hp: 250, atk: 37, spd: 39, form: "humanoid", species: "dbdghostface", skin: "#ffffff", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#ffffff", s1: ["隠密の急所刺し", 244, "faker"], d1: "物陰から忍び寄って敵1体の急所を近距離から刺す。25%の確率で相手を恐怖状態にする。", s2: ["カメラの盗撮", 0, "dark"], d2: "カメラで敵を盗撮して弱点を暴き、味方全体のこうげきを1段階アップさせる。", ab: ["ゴーストフェイスの急所", "クリティカル率が30%になる。"] });
}
export const DBDDEMOGORGON_NAMES = ["デモゴルゴン", "でもごるごん", "デモゴルゴン（DBD）"];
export function dbdDemogorgonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "裏側世界の捕食者", classId: "monster", elementId: "horror", subElementId: "creepy", hp: 276, atk: 39, spd: 34, form: "beast", species: "dbddemogorgon", skin: "#8a8f7a", hair: "#3a3f4a", primary: "#5a4a3a", secondary: "#23232e", accent: "#d92b3a", s1: ["ポータルの奇襲", 232, "horror"], d1: "ポータルから飛び出して敵1体を近距離から襲う。25%の確率で相手を麻痺状態にする。", s2: ["花弁の顎の咆哮", 158, "creepy"], d2: "花弁のように開く顎で咆哮し、敵全体を遠距離から脅かす。20%の確率で相手を恐怖状態にする。", ab: ["デモゴルゴンの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const DBDONI_NAMES = ["鬼（DBD）", "鬼", "おに", "オニ", "山岡火山", "やまおかかざん", "ヤマオカカザン"];
export function dbdOniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山岡火山の鬼", classId: "monster", elementId: "battle", subElementId: "dark", hp: 276, atk: 39, spd: 30, form: "humanoid", species: "dbdoni", skin: "#c0392b", hair: "#ffffff", primary: "#3a3f4a", secondary: "#5d4037", accent: "#d92b3a", s1: ["金棒の大振り", 252, "battle"], d1: "金棒を大振りして敵1体を近距離から叩き潰す。25%の確率で相手を恐怖状態にする。", s2: ["血の怒りの突進", 172, "dark"], d2: "血の怒りで突進して敵全体を近距離から薙ぎ倒す。20%の確率で相手を混乱状態にする。", ab: ["鬼の執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const DBDDEATHSLINGER_NAMES = ["デススリンガー", "ですすりんがー", "デススリンガー（DBD）", "ケイレブ・クイン", "けいれぶ・くいん", "ケイレブクイン"];
export function dbdDeathslingerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "亡霊の銃手", classId: "monster", elementId: "metal", subElementId: "horror", hp: 262, atk: 38, spd: 29, form: "humanoid", species: "dbddeathslinger", skin: "#e8e0d8", hair: "#b8bcc8", primary: "#23232e", secondary: "#5d4037", accent: "#7cc7ff", s1: ["銛銃のリール引き", 226, "metal"], d1: "銛銃で敵1体を遠距離から撃ち抜き、リールで引き寄せる。25%の確率で相手を麻痺状態にする。", s2: ["西部の威嚇射撃", 148, "horror"], d2: "威嚇射撃で敵全体を遠距離から脅かす。20%の確率で相手を恐怖状態にする。", ab: ["デススリンガーの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const BSSHELLY_NAMES = ["シェリー（ブロスタ）", "シェリー（ブロールスターズ）"];
export function bsShellyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "散弾の保安官", classId: "hero", elementId: "battle", subElementId: "flame", hp: 256, atk: 36, spd: 33, form: "humanoid", species: "bsshelly", skin: "#c98a5a", hair: "#7a3aa0", primary: "#7a3aa0", secondary: "#f4a028", accent: "#7cc7ff", s1: ["散弾の至近射撃", 224, "battle"], d1: "ショットガンの散弾を敵1体に近距離から浴びせる。", s2: ["スーパーシェルの吹き飛ばし", 166, "flame"], d2: "スーパーシェルで敵全体を遠距離から吹き飛ばす。20%の確率で相手を混乱状態にする。", ab: ["シェリーの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const BSCOLT_NAMES = ["コルト（ブロスタ）", "コルト（ブロールスターズ）"];
export function bsColtCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自称イケメン保安官", classId: "hero", elementId: "metal", subElementId: "wind", hp: 248, atk: 34, spd: 38, form: "humanoid", species: "bscolt", skin: "#ffe0d0", hair: "#d94f2a", primary: "#8a4a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["コルトの二丁拳銃連射", 192, "metal"], d1: "二丁拳銃を連射して敵1体を遠距離から撃つ。", s2: ["バレットストーム", 138, "wind"], d2: "弾丸の嵐で敵全体を遠距離から掃射する。20%の確率で相手を興奮状態にする。", ab: ["コルトの先手", "常に先手で攻撃する。"] });
}
export const BSBULL_NAMES = ["ブル", "ぶる", "ブル（ブロスタ）"];
export function bsBullCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荒くれダイナー店主", classId: "hero", elementId: "battle", subElementId: "earth", hp: 274, atk: 39, spd: 31, form: "humanoid", species: "bsbull", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ブルドーザーの突進", 240, "battle"], d1: "ブルドーザーのように突進して敵1体を近距離から吹き飛ばす。25%の確率で相手を麻痺状態にする。", s2: ["散弾の薙ぎ払い", 154, "earth"], d2: "散弾を薙ぎ払って敵全体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。", ab: ["ブルの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BSBROCK_NAMES = ["ブロック（ブロスタ）", "ブロック（ブロールスターズ）"];
export function bsBrockCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロケットの達人", classId: "hero", elementId: "flame", subElementId: "metal", hp: 252, atk: 35, spd: 32, form: "humanoid", species: "bsbrock", skin: "#8a5a3a", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["ブロックのロケットランチャー", 218, "flame"], d1: "ロケットランチャーで敵1体を遠距離から爆撃する。25%の確率で相手を火傷状態にする。", s2: ["ロケットレイン", 146, "metal"], d2: "ロケットの雨で敵全体を遠距離から爆撃する。20%の確率で相手を火傷状態にする。", ab: ["ブロックの急所", "クリティカル率が30%になる。"] });
}
export const BSRICO_NAMES = ["リコ（ブロスタ）", "リコ（ブロールスターズ）"];
export function bsRicoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "跳弾ロボット", classId: "hero", elementId: "metal", subElementId: "thunder", hp: 246, atk: 33, spd: 36, form: "golem", species: "bsrico", skin: "#b8bcc8", hair: "#7a3aa0", primary: "#7a3aa0", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["跳ね返る弾丸", 184, "metal"], d1: "壁で跳ね返る弾丸で敵1体を遠距離から撃つ。25%の確率で相手を混乱状態にする。", s2: ["トリックショットの跳弾", 126, "thunder"], d2: "跳弾のトリックショットで敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["リコの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BSSPIKE_NAMES = ["スパイク", "すぱいく", "スパイク（ブロスタ）"];
export function bsSpikeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サボテンの友達", classId: "hero", elementId: "leaf", subElementId: "creepy", hp: 258, atk: 32, spd: 30, form: "beast", species: "bsspike", skin: "#3ecf5a", hair: "#d92b3a", primary: "#3ecf5a", secondary: "#8a4a2a", accent: "#f2a0c0", s1: ["トゲトゲグレネード", 176, "leaf"], d1: "トゲトゲグレネードを投げて敵全体を遠距離から刺す。20%の確率で相手を毒状態にする。", s2: ["サボテンの手当て", 168, "leaf"], d2: "サボテンの優しい手当てで味方1体のHPを回復する。", ab: ["スパイクの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const BSCROW_NAMES = ["クロウ（ブロスタ）", "クロウ（ブロールスターズ）"];
export function bsCrowCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒ダガーのカラス", classId: "hero", elementId: "creepy", subElementId: "wind", hp: 244, atk: 36, spd: 42, form: "humanoid", species: "bscrow", skin: "#23232e", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#23232e", accent: "#3ecf5a", s1: ["毒ダガーの三連投", 70, "creepy"], d1: "毒ダガーを3本投げ、ランダムな相手へ3回攻撃する。25%の確率で相手を毒状態にする。", s2: ["空中ダイブの毒雨", 134, "wind"], d2: "空中からダイブして毒ダガーの雨を敵全体に遠距離から降らせる。20%の確率で相手を毒状態にする。", ab: ["クロウの悪戯", "攻撃が命中したとき、25%の確率で相手を毒状態にする。"] });
}
export const BSLEON_NAMES = ["レオン（ブロスタ）", "レオン（ブロールスターズ）"];
export function bsLeonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "透明カメレオン少年", classId: "hero", elementId: "wind", subElementId: "faker", hp: 250, atk: 35, spd: 41, form: "humanoid", species: "bsleon", skin: "#f2c79b", hair: "#3a2a1a", primary: "#3ecf5a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["回転手裏剣", 202, "wind"], d1: "回転する手裏剣で敵1体を遠距離から斬る。25%の確率で相手を幻状態にする。", s2: ["レオンの透明奇襲", 230, "faker"], d2: "透明になって忍び寄り、敵1体を近距離から奇襲する。25%の確率で相手を恐怖状態にする。", ab: ["レオンの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const BATCH38_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [DBDSHAPE_NAMES, dbdShapeCard], [DBDCANNIBAL_NAMES, dbdCannibalCard],
  [DBDNIGHTMARE_NAMES, dbdNightmareCard], [DBDPIG_NAMES, dbdPigCard],
  [DBDCLOWN_NAMES, dbdClownCard], [DBDSPIRIT_NAMES, dbdSpiritCard],
  [DBDLEGION_NAMES, dbdLegionCard], [DBDPLAGUE_NAMES, dbdPlagueCard],
  [DBDGHOSTFACE_NAMES, dbdGhostfaceCard], [DBDDEMOGORGON_NAMES, dbdDemogorgonCard],
  [DBDONI_NAMES, dbdOniCard], [DBDDEATHSLINGER_NAMES, dbdDeathslingerCard],
  [BSSHELLY_NAMES, bsShellyCard], [BSCOLT_NAMES, bsColtCard],
  [BSBULL_NAMES, bsBullCard], [BSBROCK_NAMES, bsBrockCard],
  [BSRICO_NAMES, bsRicoCard], [BSSPIKE_NAMES, bsSpikeCard],
  [BSCROW_NAMES, bsCrowCard], [BSLEON_NAMES, bsLeonCard],
];
export function batch38Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH38_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
