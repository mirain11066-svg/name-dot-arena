// @ts-nocheck
// バッチ52で政子として追加済みのため飛ばし）＋たまごっち19枚
// カードデータ（作品別ファイル。旧 generate.ts L15441-L15534）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ52で政子として追加済みのため飛ばし）＋たまごっち19枚
// （みらいっち繰り上げ） ----
// ふりがな・フリガナ・中黒なしでも召喚可。各キャラ画像を1人ずつ
// 調べ、生成ドット絵20枚（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有。たまごっち「お世話の心」（HP半分以下で
// 与ダメージ+12%、battle.tsx tgCareMult）。境井正は対峙の型。
export const GOTTADASHI_NAMES = ["境井正", "さかいただし", "サカイタダシ", "境井 正", "境井正（ゴースト・オブ・ツシマ）", "ゴースト・オブ・ツシマの境井正", "Kazumasa Sakai", "Tadashi Sakai"];
export function gottadashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "壱岐の人斬り", classId: "knight", elementId: "brave", subElementId: "dark", hp: 282, atk: 40, spd: 32, form: "humanoid", species: "gottadashi", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["正の太刀", 248, "battle"], d1: "人斬りの太刀で敵1体を近距離から斬り裂く。使用後は1ターン休む。", s2: ["境井家の号令", 0, "brave"], d2: "境井家の号令で味方全体のこうげきを1段階アップさせる。", ab: ["正の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。対峙の型：HPが満タンの間、与えるダメージが12%上がる。"] });
}
export const TGMAME_NAMES = ["まめっち", "マメッチ", "まめっち（たまごっち）", "たまごっちのまめっち", "Mametchi"];
export function tgmameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "発明大好きな優等生", classId: "hero", elementId: "light", subElementId: "psycho", hp: 262, atk: 36, spd: 38, form: "humanoid", species: "tgmame", skin: "#fff3c4", hair: "#26355e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f49ac1", s1: ["まめっちの発明", 228, "thunder"], d1: "発明品の電撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["まめっちの応援", 0, "light"], d2: "まめっちの応援で味方全体のこうげきを1段階アップさせる。", ab: ["まめっちの絆", "味方全員が立っている間、こうげきが1.2倍になる。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGMEME_NAMES = ["めめっち", "メメッチ", "めめっち（たまごっち）", "たまごっちのめめっち", "Memetchi"];
export function tgmemeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぐるぐるヘアーのおしゃれさん", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 254, atk: 35, spd: 40, form: "humanoid", species: "tgmeme", skin: "#f59e4c", hair: "#f07f2e", primary: "#f49ac1", secondary: "#ffffff", accent: "#d92b6a", s1: ["めめっちのぐるぐる", 238, "lovely"], d1: "ぐるぐるヘアーを振り回して敵1体を近距離から打つ。25%の確率で相手を興奮状態にする。", s2: ["めめっちのファッション", 0, "lovely"], d2: "おしゃれの威圧で敵全体のこうげきを1段階低下させる。", ab: ["めめっちの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGKUCHI_NAMES = ["くちぱっち", "クチパッチ", "くちぱっち（たまごっち）", "たまごっちのくちぱっち", "Kuchipatchi"];
export function tgkuchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "食いしん坊のだっち", classId: "hero", elementId: "leaf", subElementId: "normal", hp: 272, atk: 37, spd: 28, form: "humanoid", species: "tgkuchi", skin: "#7ac74f", hair: "#2e7d32", primary: "#7ac74f", secondary: "#f6e3c0", accent: "#f4c92f", s1: ["くちぱっちの丸かじり", 232, "normal"], d1: "大きな口で敵1体を近距離から丸かじりし、与えたダメージの25%分HPを回復する。", s2: ["くちぱっちのおやつ分け", 150, "light"], d2: "おやつを分け合って味方全体のHPを回復する。", ab: ["くちぱっちの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGFLOWER_NAMES = ["ふらわっち", "フラワッチ", "ふらわっち（たまごっち）", "たまごっちのふらわっち", "Flowertchi", "Violetchi"];
export function tgflowerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花を愛する大和撫子", classId: "priest", elementId: "leaf", subElementId: "lovely", hp: 256, atk: 34, spd: 34, form: "humanoid", species: "tgflower", skin: "#c9a8e8", hair: "#7a4fd0", primary: "#f19ec2", secondary: "#ffffff", accent: "#f4c92f", s1: ["ふらわっちの花吹雪", 168, "leaf"], d1: "花吹雪で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", s2: ["ふらわっちの手当て", 176, "light"], d2: "花の手当てで味方1体のHPを回復する。", ab: ["ふらわっちの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGGOZARU_NAMES = ["ござるっち", "ゴザルッチ", "ござるっち（たまごっち）", "たまごっちのござるっち", "Gozarutchi"];
export function tggozaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍者に憧れる修行者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 250, atk: 38, spd: 44, form: "humanoid", species: "tggozaru", skin: "#f6e3c0", hair: "#23232e", primary: "#26355e", secondary: "#23232e", accent: "#d92b3a", s1: ["ござるっちの手裏剣", 222, "metal"], d1: "手裏剣を投げて敵1体を遠距離から切り裂く。", s2: ["ござるっちの忍術", 196, "dark"], d2: "忍術で敵1体を近距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["ござるっちの先手", "常に先手で攻撃する。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGMIMI_NAMES = ["みみっち", "ミミッチ", "みみっち（たまごっち）", "たまごっちのみみっち", "Mimitchi"];
export function tgmimiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "長い耳の優等生", classId: "hero", elementId: "normal", subElementId: "light", hp: 258, atk: 35, spd: 42, form: "humanoid", species: "tgmimi", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#26355e", accent: "#f49ac1", s1: ["みみっちの耳センサー", 0, "psycho"], d1: "長い耳で動きを読み、敵全体のすばやさを1段階低下させる。", s2: ["みみっちのキック", 216, "battle"], d2: "長い耳をなびかせて敵1体を近距離から蹴り上げる。", ab: ["みみっちの急所", "クリティカル率が30%になる。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGICHIGO_NAMES = ["いちごっち", "イチゴッチ", "いちごっち（たまごっち）", "たまごっちのいちごっち", "Ichigotchi"];
export function tgichigoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "創作ダンスのいちご", classId: "hero", elementId: "lovely", subElementId: "leaf", hp: 246, atk: 34, spd: 46, form: "humanoid", species: "tgichigo", skin: "#e53935", hair: "#2e7d32", primary: "#e53935", secondary: "#ffffff", accent: "#7ac74f", s1: ["いちごっちのダンス", 172, "lovely"], d1: "へんてこ創作ダンスで敵全体を近距離から踊らせる。25%の確率で相手を興奮状態にする。", s2: ["いちごっちのいちご弾", 224, "leaf"], d2: "いちご弾を投げて敵1体を遠距離から打つ。", ab: ["いちごっちの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGLOVELY_NAMES = ["ラブリっち", "らぶりっち", "ラブリっち（たまごっち）", "たまごっちのラブリっち", "ラブリン", "らぶりん", "Lovelitchi", "Lovelin"];
export function tglovelyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スーパーアイドル・ラブリン", classId: "hero", elementId: "lovely", subElementId: "light", hp: 260, atk: 36, spd: 40, form: "humanoid", species: "tglovely", skin: "#ffd7ec", hair: "#f49ac1", primary: "#2a7ad0", secondary: "#f49ac1", accent: "#d92b6a", s1: ["ラブリっちのライブ", 182, "lovely"], d1: "ライブの歌声で敵全体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", s2: ["ラブリっちのハートビーム", 240, "light"], d2: "ハートビームで敵1体を遠距離から打つ。使用後は1ターン休む。", ab: ["ラブリっちの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGMELODY_NAMES = ["メロディっち", "めろでぃっち", "メロディっち（たまごっち）", "たまごっちのメロディっち", "Melodytchi"];
export function tgmelodyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才バイオリニスト", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 252, atk: 36, spd: 38, form: "humanoid", species: "tgmelody", skin: "#fff3e0", hair: "#6d4c41", primary: "#d92b6a", secondary: "#7a4fd0", accent: "#f4c92f", s1: ["メロディっちのバイオリン", 236, "psycho"], d1: "バイオリンの音色で敵1体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", s2: ["メロディっちの子守唄", 0, "psycho"], d2: "子守唄で敵全体のこうげきを1段階低下させる。", ab: ["メロディっちの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGYUMEMI_NAMES = ["ゆめみっち", "ユメミッチ", "ゆめみっち（たまごっち）", "たまごっちのゆめみっち", "Yumemitchi"];
export function tgyumemiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢を追うアイドル", classId: "mage", elementId: "psycho", subElementId: "light", hp: 248, atk: 35, spd: 42, form: "humanoid", species: "tgyumemi", skin: "#ffd7ec", hair: "#f49ac1", primary: "#f49ac1", secondary: "#ffffff", accent: "#7a4fd0", s1: ["ゆめみっちの夢弾", 226, "psycho"], d1: "夢弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ゆめみっちの星屑", 166, "light"], d2: "星屑を降らせて敵全体を遠距離から打つ。", ab: ["ゆめみっちの身捌き", "25%の確率で攻撃を回避する。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGKIRARI_NAMES = ["キラリっち", "きらりっち", "キラリっち（たまごっち）", "たまごっちのキラリっち", "Kiraritchi"];
export function tgkirariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キラキラ星のアイドル", classId: "hero", elementId: "light", subElementId: "lovely", hp: 250, atk: 36, spd: 44, form: "humanoid", species: "tgkirari", skin: "#fff3c4", hair: "#f6e3c0", primary: "#7a4fd0", secondary: "#2a7ad0", accent: "#f49ac1", s1: ["キラリっちの星弾", 230, "light"], d1: "星弾で敵1体を遠距離から打つ。", s2: ["キラリっちのダンス", 174, "lovely"], d2: "キラキラダンスで敵全体を近距離から踊らせる。", ab: ["キラリっちの急所", "クリティカル率が30%になる。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGMORIRI_NAMES = ["もりりっち", "モリリッチ", "もりりっち（たまごっち）", "たまごっちのもりりっち", "Moriritchi"];
export function tgmoririCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "たまもりの達人", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 254, atk: 35, spd: 40, form: "humanoid", species: "tgmoriri", skin: "#ffe0ec", hair: "#f49ac1", primary: "#f07f2e", secondary: "#ffffff", accent: "#2a7ad0", s1: ["もりりっちのカメラフラッシュ", 218, "thunder"], d1: "カメラのフラッシュで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["もりりっちのたまもり", 0, "lovely"], d2: "たまもりで味方全体のこうげきを1段階アップさせる。", ab: ["もりりっちの絆", "味方全員が立っている間、こうげきが1.2倍になる。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGKUROMAME_NAMES = ["くろまめっち", "クロマメッチ", "くろまめっち（たまごっち）", "たまごっちのくろまめっち", "KuroMametchi"];
export function tgkuromameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クールな一匹狼", classId: "hero", elementId: "dark", subElementId: "battle", hp: 264, atk: 39, spd: 42, form: "humanoid", species: "tgkuromame", skin: "#23232e", hair: "#1a1a22", primary: "#23232e", secondary: "#5a5a72", accent: "#d92b3a", s1: ["くろまめっちのギター", 244, "dark"], d1: "ギターを叩きつけて敵1体を近距離から打つ。使用後は1ターン休む。", s2: ["くろまめっちのサッカーシュート", 220, "battle"], d2: "サッカーボールを蹴って敵1体を遠距離から打つ。", ab: ["くろまめっちの執念", "ダメージを受けるたび、こうげきが1段階アップする。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGCHAMAME_NAMES = ["ちゃまめっち", "チャマメッチ", "ちゃまめっち（たまごっち）", "たまごっちのちゃまめっち", "Chamametchi"];
export function tgchamameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "まめっちの妹", classId: "priest", elementId: "lovely", subElementId: "light", hp: 242, atk: 32, spd: 38, form: "humanoid", species: "tgchamame", skin: "#fff3c4", hair: "#6d4c41", primary: "#f49ac1", secondary: "#ffffff", accent: "#d92b6a", s1: ["ちゃまめっちの手当て", 170, "light"], d1: "妹の手当てで味方1体のHPを回復する。", s2: ["ちゃまめっちのわがまま", 0, "lovely"], d2: "わがままで敵全体のこうげきを1段階低下させる。", ab: ["ちゃまめっちの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGSHIMASHIMA_NAMES = ["しましまっち", "シマシマッチ", "しましまっち（たまごっち）", "たまごっちのしましまっち", "Shimashimatchi"];
export function tgshimashimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しましま大好き", classId: "hero", elementId: "earth", subElementId: "battle", hp: 266, atk: 38, spd: 36, form: "humanoid", species: "tgshimashima", skin: "#f59e4c", hair: "#23232e", primary: "#f59e4c", secondary: "#23232e", accent: "#ffffff", s1: ["しましまっちの体当たり", 234, "earth"], d1: "しましま体当たりで敵1体を近距離から打つ。", s2: ["しましまっちの咆哮", 176, "battle"], d2: "虎の咆哮で敵全体を近距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["しましまっちの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGMAKIKO_NAMES = ["まきこ", "マキコ", "まきこ（たまごっち）", "たまごっちのまきこ", "Makiko"];
export function tgmakikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "縦ロールのお嬢様", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 37, spd: 36, form: "humanoid", species: "tgmakiko", skin: "#c9a8e8", hair: "#7a4fd0", primary: "#7a4fd0", secondary: "#ffffff", accent: "#f49ac1", s1: ["まきこのドリルヘア", 242, "lovely"], d1: "縦ロールをドリルのように回して敵1体を近距離から打つ。", s2: ["まきこの高笑い", 168, "psycho"], d2: "高笑いで敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["まきこの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGSPACY_NAMES = ["スペイシーっち", "すぺいしーっち", "スペイシーっち（たまごっち）", "たまごっちのスペイシーっち", "Spacytchi"];
export function tgspacyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "たまごっち星征服を狙う宇宙人", classId: "mage", elementId: "thunder", subElementId: "dark", hp: 252, atk: 37, spd: 40, form: "humanoid", species: "tgspacy", skin: "#7cc7ff", hair: "#2a7ad0", primary: "#26355e", secondary: "#23232e", accent: "#f4c92f", s1: ["スペイシーっちのUFOビーム", 238, "thunder"], d1: "UFOビームで敵1体を遠距離から打つ。使用後は1ターン休む。", s2: ["スペイシーっちの侵略計画", 0, "dark"], d2: "侵略計画で敵全体のすばやさを1段階低下させる。", ab: ["スペイシーっちの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGHIMESPE_NAMES = ["ひめスペっち", "ひめすぺっち", "ひめスペっち（たまごっち）", "たまごっちのひめスペっち", "Himespetchi"];
export function tghimespeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恋と占いが大好きな宇宙姫", classId: "hero", elementId: "lovely", subElementId: "psycho", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "tghimespe", skin: "#ffd7ec", hair: "#f49ac1", primary: "#e53935", secondary: "#ffffff", accent: "#f4c92f", s1: ["ひめスペっちのハンマー", 246, "lovely"], d1: "大きなハンマーで敵1体を近距離から叩きつける。使用後は1ターン休む。", s2: ["ひめスペっちの占い", 0, "psycho"], d2: "恋占いで味方全体のこうげきを1段階アップさせる。", ab: ["ひめスペっちの吸収", "与えたダメージの25%分、自分のHPを回復する。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const TGMIRAI_NAMES = ["みらいっち", "ミライッチ", "みらいっち（たまごっち）", "たまごっちのみらいっち", "Miraitchi"];
export function tgmiraiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来から来た女の子", classId: "mage", elementId: "psycho", subElementId: "thunder", hp: 254, atk: 36, spd: 44, form: "humanoid", species: "tgmirai", skin: "#ffffff", hair: "#f49ac1", primary: "#ffffff", secondary: "#f49ac1", accent: "#7cc7ff", s1: ["みらいっちの時計弾", 232, "psycho"], d1: "時計弾で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["みらいっちの未来予知", 0, "psycho"], d2: "未来予知で敵全体のすばやさを1段階低下させる。", ab: ["みらいっちの先手", "常に先手で攻撃する。お世話の心：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const BATCH53_CARDS: [string[], (name: string) => GeneratedCard][] = [[GOTTADASHI_NAMES, gottadashiCard], [TGMAME_NAMES, tgmameCard], [TGMEME_NAMES, tgmemeCard], [TGKUCHI_NAMES, tgkuchiCard], [TGFLOWER_NAMES, tgflowerCard], [TGGOZARU_NAMES, tggozaruCard], [TGMIMI_NAMES, tgmimiCard], [TGICHIGO_NAMES, tgichigoCard], [TGLOVELY_NAMES, tglovelyCard], [TGMELODY_NAMES, tgmelodyCard], [TGYUMEMI_NAMES, tgyumemiCard], [TGKIRARI_NAMES, tgkirariCard], [TGMORIRI_NAMES, tgmoririCard], [TGKUROMAME_NAMES, tgkuromameCard], [TGCHAMAME_NAMES, tgchamameCard], [TGSHIMASHIMA_NAMES, tgshimashimaCard], [TGMAKIKO_NAMES, tgmakikoCard], [TGSPACY_NAMES, tgspacyCard], [TGHIMESPE_NAMES, tghimespeCard], [TGMIRAI_NAMES, tgmiraiCard]];
export function batch53Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH53_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
