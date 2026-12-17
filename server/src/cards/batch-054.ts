// @ts-nocheck
// バッチ54: ドンキーコングシリーズ18枚（ドンキーコング・
// カードデータ（作品別ファイル。旧 generate.ts L15535-L15629）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ54: ドンキーコングシリーズ18枚（ドンキーコング・
// ディディーコングは追加済みのため飛ばし）＋ガンダム先頭2枚
// （アムロ・レイ、シャア・アズナブル） ----
// ふりがな・フリガナ・中黒なしでも召喚可。各キャラ画像を1人ずつ
// 調べ、生成ドット絵20枚（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有。ドンキー勢「バナナの恵み」（HP半分以下で
// 与ダメージ+12%、battle.tsx dkBananaMult）。
export const DKDIXIE_NAMES = ["ディクシーコング", "でぃくしーこんぐ", "ディクシー", "でぃくしー", "ディクシーコング（ドンキーコング）", "ドンキーコングのディクシーコング", "Dixie Kong"];
export function dkdixieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ポニーテールのヒロイン", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 252, atk: 35, spd: 44, form: "beast", species: "dkdixie", skin: "#8a5a34", hair: "#f6d94a", primary: "#f49ac1", secondary: "#ffffff", accent: "#d92b6a", s1: ["ディクシーのポニーテールスピン", 226, "wind"], d1: "長いポニーテールを回して敵1体を近距離から打つ。", s2: ["ディクシーのギター", 0, "lovely"], d2: "ギターの旋律で敵全体のこうげきを1段階低下させる。", ab: ["ディクシーの身捌き", "25%の確率で攻撃を回避する。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKCRANKY_NAMES = ["クランキーコング", "くらんきーこんぐ", "クランキー", "くらんきー", "クランキーコング（ドンキーコング）", "ドンキーコングのクランキーコング", "Cranky Kong"];
export function dkcrankyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頑固な長老", classId: "hero", elementId: "earth", subElementId: "normal", hp: 258, atk: 36, spd: 24, form: "beast", species: "dkcranky", skin: "#8a5a34", hair: "#ffffff", primary: "#f4c9d4", secondary: "#ffffff", accent: "#8a5a34", s1: ["クランキーの杖", 232, "earth"], d1: "杖で敵1体を近距離から叩く。20%の確率で相手を恐怖状態にする。", s2: ["クランキーの昔話", 0, "normal"], d2: "長すぎる昔話で敵全体のこうげきを1段階低下させる。", ab: ["クランキーの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKFUNKY_NAMES = ["ファンキーコング", "ふぁんきーこんぐ", "ファンキー", "ふぁんきー", "ファンキーコング（ドンキーコング）", "ドンキーコングのファンキーコング", "Funky Kong"];
export function dkfunkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クールなサーファー", classId: "hero", elementId: "water", subElementId: "wind", hp: 262, atk: 37, spd: 36, form: "beast", species: "dkfunky", skin: "#8a5a34", hair: "#5d3a1a", primary: "#ffffff", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["ファンキーのサーフボード", 236, "water"], d1: "サーフボードで敵1体を近距離から薙ぎ払う。", s2: ["ファンキーの号令", 0, "wind"], d2: "ファンキーな号令で味方全体のこうげきを1段階アップさせる。", ab: ["ファンキーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKKIDDY_NAMES = ["ディンキーコング", "でぃんきーこんぐ", "ディンキー", "でぃんきー", "キディーコング", "きでぃーこんぐ", "ディンキーコング（ドンキーコング）", "ドンキーコングのディンキーコング", "Kiddy Kong"];
export function dkkiddyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大きな赤ちゃん", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 270, atk: 38, spd: 26, form: "beast", species: "dkkiddy", skin: "#a9743f", hair: "#5d3a1a", primary: "#2a7ad0", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ディンキーのころころ", 240, "earth"], d1: "ころころ転がって敵1体を近距離から押し潰す。使用後は1ターン休む。", s2: ["ディンキーの泣き声", 168, "lovely"], d2: "大きな泣き声で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["ディンキーの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKCHUNKY_NAMES = ["チャンキーコング", "ちゃんきーこんぐ", "チャンキー", "ちゃんきー", "チャンキーコング（ドンキーコング）", "ドンキーコングのチャンキーコング", "Chunky Kong"];
export function dkchunkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心優しい巨漢", classId: "hero", elementId: "earth", subElementId: "battle", hp: 282, atk: 40, spd: 22, form: "beast", species: "dkchunky", skin: "#8a5a34", hair: "#5d3a1a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["チャンキーの大パンチ", 248, "battle"], d1: "大きな拳で敵1体を近距離から殴る。使用後は1ターン休む。", s2: ["チャンキーの地面ドンドン", 178, "earth"], d2: "地面を叩いて敵全体を近距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["チャンキーの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKTINY_NAMES = ["タイニーコング", "たいにーこんぐ", "タイニー", "たいにー", "タイニーコング（ドンキーコング）", "ドンキーコングのタイニーコング", "Tiny Kong"];
export function dktinyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さなツインテール", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 246, atk: 34, spd: 46, form: "beast", species: "dktiny", skin: "#a9743f", hair: "#f6d94a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7a4fd0", s1: ["タイニーの羽根舞い", 220, "wind"], d1: "羽根のように舞って敵1体を遠距離から打つ。", s2: ["タイニーの応援", 0, "lovely"], d2: "タイニーの応援で味方全体のこうげきを1段階アップさせる。", ab: ["タイニーの絆", "味方全員が立っている間、こうげきが1.2倍になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKLANKY_NAMES = ["ランキーコング", "らんきーこんぐ", "ランキー", "らんきー", "ランキーコング（ドンキーコング）", "ドンキーコングのランキーコング", "Lanky Kong"];
export function dklankyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "長い腕の道化師", classId: "hero", elementId: "wind", subElementId: "battle", hp: 254, atk: 35, spd: 40, form: "beast", species: "dklanky", skin: "#d97a2a", hair: "#d97a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["ランキーの長い腕パンチ", 228, "battle"], d1: "長い腕を伸ばして敵1体を遠距離から殴る。", s2: ["ランキーの逆立ちキック", 176, "wind"], d2: "逆立ちキックで敵全体を近距離から蹴り回す。", ab: ["ランキーの急所", "クリティカル率が30%になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKKROOL_NAMES = ["キングクルール", "きんぐくるーる", "キング・クルール", "きんぐ・くるーる", "クルール", "くるーる", "キングクルール（ドンキーコング）", "ドンキーコングのキングクルール", "King K. Rool"];
export function dkkroolCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クレムリンの王", classId: "monster", elementId: "dark", subElementId: "earth", hp: 284, atk: 40, spd: 26, form: "beast", species: "dkkrool", skin: "#3e9d4e", hair: "#2e7d32", primary: "#f4c92f", secondary: "#d92b3a", accent: "#f4c92f", s1: ["クルールの王冠ブーメラン", 238, "dark"], d1: "王冠を投げて敵1体を遠距離から切り裂く。", s2: ["クルールの咆哮", 180, "dark"], d2: "王の咆哮で敵全体を近距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["クルールの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKQUEENB_NAMES = ["クイーンB", "くいーんびー", "クイーンビー", "クイーン・B", "クイーンB（ドンキーコング）", "ドンキーコングのクイーンB", "Queen B"];
export function dkqueenbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蜂の女王", classId: "monster", elementId: "creepy", subElementId: "wind", hp: 260, atk: 37, spd: 38, form: "beast", species: "dkqueenb", skin: "#23232e", hair: "#23232e", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["クイーンBの毒針", 234, "creepy"], d1: "大きな毒針で敵1体を近距離から刺す。25%の確率で相手を毒状態にする。", s2: ["クイーンBのハチ群れ", 172, "wind"], d2: "ハチの群れで敵全体を遠距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["クイーンBの悪戯", "攻撃が命中したとき、25%の確率で相手を毒状態にする。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKKRUSHA_NAMES = ["クラッシャ", "くらっしゃ", "クラッシャ（ドンキーコング）", "ドンキーコングのクラッシャ", "Krusha"];
export function dkkrushaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青い筋肉クレムリン", classId: "monster", elementId: "battle", subElementId: "dark", hp: 280, atk: 39, spd: 24, form: "beast", species: "dkkrusha", skin: "#4a7ad0", hair: "#2a4d9b", primary: "#4a7ad0", secondary: "#f6e3c0", accent: "#d92b3a", s1: ["クラッシャの突進", 244, "battle"], d1: "筋肉の体で敵1体に近距離から突進する。使用後は1ターン休む。", s2: ["クラッシャの咆哮", 174, "battle"], d2: "筋肉の咆哮で敵全体を近距離から打つ。", ab: ["クラッシャの執念", "ダメージを受けるたび、こうげきが1段階アップする。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKKAPTAIN_NAMES = ["キャプテンクルール", "きゃぷてんくるーる", "キャプテン・クルール", "きゃぷてん・くるーる", "キャプテンクルール（ドンキーコング）", "ドンキーコングのキャプテンクルール", "Kaptain K. Rool", "Captain K. Rool"];
export function dkkaptainCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊船長クルール", classId: "monster", elementId: "water", subElementId: "dark", hp: 278, atk: 39, spd: 30, form: "beast", species: "dkkaptain", skin: "#3e9d4e", hair: "#2e7d32", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["キャプテンの大砲", 182, "dark"], d1: "大砲を一斉射撃して敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["キャプテンの鉤爪", 236, "battle"], d2: "海賊の鉤爪で敵1体を近距離から切り裂く。", ab: ["キャプテンの絆", "味方全員が立っている間、こうげきが1.2倍になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKBARON_NAMES = ["バロンクルール", "ばろんくるーる", "バロン・クルール", "ばろん・くるーる", "バロンクルール（ドンキーコング）", "ドンキーコングのバロンクルール", "Baron K. Roolenstein"];
export function dkbaronCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マッドサイエンティスト", classId: "monster", elementId: "thunder", subElementId: "dark", hp: 276, atk: 38, spd: 32, form: "beast", species: "dkbaron", skin: "#3e9d4e", hair: "#ffffff", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["バロンの雷撃", 240, "thunder"], d1: "電気椅子の雷撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["バロンのマッドサイエンス", 0, "dark"], d2: "怪しい実験で敵全体のすばやさを1段階低下させる。", ab: ["バロンの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKCANDY_NAMES = ["キャンディーコング", "きゃんでぃーこんぐ", "キャンディー", "きゃんでぃー", "キャンディーコング（ドンキーコング）", "ドンキーコングのキャンディーコング", "Candy Kong"];
export function dkcandyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャングルのマドンナ", classId: "hero", elementId: "lovely", subElementId: "light", hp: 250, atk: 34, spd: 36, form: "beast", species: "dkcandy", skin: "#8a5a34", hair: "#f6d94a", primary: "#f49ac1", secondary: "#ffffff", accent: "#d92b6a", s1: ["キャンディーの投げキッス", 222, "lovely"], d1: "投げキッスで敵1体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", s2: ["キャンディーの手当て", 172, "light"], d2: "キャンディーの手当てで味方1体のHPを回復する。", ab: ["キャンディーの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKSWANKY_NAMES = ["スワンキーコング", "すわんきーこんぐ", "スワンキー", "すわんきー", "スワンキーコング（ドンキーコング）", "ドンキーコングのスワンキーコング", "Swanky Kong"];
export function dkswankyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽気な司会者", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 256, atk: 35, spd: 34, form: "beast", species: "dkswanky", skin: "#8a5a34", hair: "#5d3a1a", primary: "#f4c92f", secondary: "#ffffff", accent: "#f07f2e", s1: ["スワンキーのクイズ", 0, "faker"], d1: "クイズショーの号令で味方全体のこうげきを1段階アップさせる。", s2: ["スワンキーのステッキ", 224, "lovely"], d2: "ステッキの舞いで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["スワンキーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKSQUITTER_NAMES = ["スクイッター", "すくいったー", "スクイッター（ドンキーコング）", "ドンキーコングのスクイッター", "Squitter"];
export function dksquitterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スニーカーのクモ", classId: "monster", elementId: "creepy", subElementId: "leaf", hp: 248, atk: 35, spd: 42, form: "beast", species: "dksquitter", skin: "#f07f2e", hair: "#23232e", primary: "#f07f2e", secondary: "#23232e", accent: "#f49ac1", s1: ["スクイッターの巣ショット", 226, "creepy"], d1: "クモの巣を撃って敵1体を遠距離から縛る。20%の確率で相手を封印状態にする。", s2: ["スクイッターの巣作り", 0, "leaf"], d2: "クモの巣を張って敵全体のすばやさを1段階低下させる。", ab: ["スクイッターの先手", "常に先手で攻撃する。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKRAMBI_NAMES = ["ランビ", "らんび", "ランビ（ドンキーコング）", "ドンキーコングのランビ", "Rambi"];
export function dkrambiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れるサイ", classId: "monster", elementId: "earth", subElementId: "battle", hp: 284, atk: 40, spd: 34, form: "beast", species: "dkrambi", skin: "#9aa3b2", hair: "#5a5a72", primary: "#9aa3b2", secondary: "#ffffff", accent: "#d92b3a", s1: ["ランビの突進", 246, "earth"], d1: "大きな角で敵1体に近距離から突進する。使用後は1ターン休む。", s2: ["ランビの角薙ぎ", 176, "earth"], d2: "角を薙ぎ払って敵全体を近距離から打つ。", ab: ["ランビの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKEXPRESSO_NAMES = ["エクスプレッソ", "えくすぷれっそ", "エクスプレッソ（ドンキーコング）", "ドンキーコングのエクスプレッソ", "Expresso"];
export function dkexpressoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "俊足のダチョウ", classId: "monster", elementId: "wind", subElementId: "normal", hp: 244, atk: 33, spd: 48, form: "beast", species: "dkexpresso", skin: "#f49ac1", hair: "#5a5a72", primary: "#5a5a72", secondary: "#ffffff", accent: "#f49ac1", s1: ["エクスプレッソのキック", 224, "battle"], d1: "長い脚のキックで敵1体を近距離から蹴る。", s2: ["エクスプレッソの旋風", 170, "wind"], d2: "羽ばたき旋風で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エクスプレッソの急所", "クリティカル率が30%になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DKSQUAWKS_NAMES = ["スコークス", "すこーくす", "スコークス（ドンキーコング）", "ドンキーコングのスコークス", "Squawks"];
export function dksquawksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "緑のオウム", classId: "monster", elementId: "wind", subElementId: "light", hp: 246, atk: 34, spd: 44, form: "beast", species: "dksquawks", skin: "#3ecf5a", hair: "#3ecf5a", primary: "#3ecf5a", secondary: "#f6d94a", accent: "#d92b3a", s1: ["スコークスのナッツ連射", 228, "wind"], d1: "ナッツを連射して敵1体を遠距離から打つ。", s2: ["スコークスの応援", 0, "light"], d2: "スコークスの応援で味方全体のこうげきを1段階アップさせる。", ab: ["スコークスの絆", "味方全員が立っている間、こうげきが1.2倍になる。バナナの恵み：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDAMURO_NAMES = ["アムロ・レイ", "あむろ・れい", "アムロレイ", "あむろれい", "アムロ", "あむろ", "アムロ・レイ（ガンダム）", "ガンダムのアムロ・レイ", "機動戦士ガンダムのアムロ・レイ", "Amuro Ray"];
export function gdamuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白い悪魔のパイロット", classId: "hero", elementId: "brave", subElementId: "metal", hp: 264, atk: 38, spd: 42, form: "humanoid", species: "gdamuro", skin: "#f2c79b", hair: "#3a2a1a", primary: "#ffffff", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["アムロのビームライフル", 238, "metal"], d1: "ビームライフルで敵1体を遠距離から撃ち抜く。使用後は1ターン休む。", s2: ["アムロのビームサーベル", 232, "metal"], d2: "ビームサーベルで敵1体を近距離から切り裂く。", ab: ["アムロの急所", "ニュータイプの閃きでクリティカル率が30%になる。"] });
}
export const GDCHAR_NAMES = ["シャア・アズナブル", "しゃあ・あずなぶる", "シャアアズナブル", "しゃああずなぶる", "シャア", "しゃあ", "赤い彗星", "あかいすいせい", "シャア・アズナブル（ガンダム）", "ガンダムのシャア・アズナブル", "機動戦士ガンダムのシャア・アズナブル", "Char Aznable"];
export function gdcharCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い彗星", classId: "knight", elementId: "flame", subElementId: "dark", hp: 268, atk: 39, spd: 46, form: "humanoid", species: "gdchar", skin: "#f2c79b", hair: "#f6d94a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["シャアのキック", 240, "battle"], d1: "通常の3倍の速さのキックで敵1体を近距離から蹴る。", s2: ["シャアのバズーカ", 180, "flame"], d2: "バズーカを一斉射撃して敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["シャアの先手", "通常の3倍の速さで常に先手で攻撃する。"] });
}
export const BATCH54_CARDS: [string[], (name: string) => GeneratedCard][] = [[DKDIXIE_NAMES, dkdixieCard], [DKCRANKY_NAMES, dkcrankyCard], [DKFUNKY_NAMES, dkfunkyCard], [DKKIDDY_NAMES, dkkiddyCard], [DKCHUNKY_NAMES, dkchunkyCard], [DKTINY_NAMES, dktinyCard], [DKLANKY_NAMES, dklankyCard], [DKKROOL_NAMES, dkkroolCard], [DKQUEENB_NAMES, dkqueenbCard], [DKKRUSHA_NAMES, dkkrushaCard], [DKKAPTAIN_NAMES, dkkaptainCard], [DKBARON_NAMES, dkbaronCard], [DKCANDY_NAMES, dkcandyCard], [DKSWANKY_NAMES, dkswankyCard], [DKSQUITTER_NAMES, dksquitterCard], [DKRAMBI_NAMES, dkrambiCard], [DKEXPRESSO_NAMES, dkexpressoCard], [DKSQUAWKS_NAMES, dksquawksCard], [GDAMURO_NAMES, gdamuroCard], [GDCHAR_NAMES, gdcharCard]];
export function batch54Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH54_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
