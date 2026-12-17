// @ts-nocheck
// バッチ42: ペルソナ3残り6枚＋ペルソナ4 13枚＋イカゲーム1枚
// カードデータ（作品別ファイル。旧 generate.ts L14339-L14448）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ42: ペルソナ3残り6枚＋ペルソナ4 13枚＋イカゲーム1枚 ----
// 幾月修司・望月綾時・堂島遼太郎・堂島菜々子・足立透・
// マーガレット・イゴール・小西早紀・久保美津雄・クマは
// 追加済みのため無視し、順に繰り上げて新規20枚。
// キツネ・イザナミは他作品の同名があるため裸名は登録せず
// 作品名つき＋候補選択（collisions.ts）。中黒なし表記・
// ふりがな・フリガナでも召喚可。生成ドット絵（背景あり・
// 顔可視）19枚を sprite.tsx FULL_CARD_ART に所有
// （ソン・ギフンは絵未生成）。作品固有ギミックとして
// ペルソナ勢はコミュの絆（絆・応援・癒し系アビリティ）と
// 霧・テレビの中の世界（幻・恐怖・呪い）、イカゲームは
// ビー玉勝負の号令を軸に構成。
export const P3MAIKO_NAMES = ["舞子", "まいこ", "マイコ", "舞子（ペルソナ3）", "ペルソナ3の舞子"];
export function p3maikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "公園の少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 246, atk: 32, spd: 34, form: "humanoid", species: "p3maiko", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f2a0c0", secondary: "#ffffff", accent: "#d92b3a", s1: ["公園のブランコ", 196, "lovely"], d1: "ブランコの勢いで敵1体を近距離から打つ。25%の確率で相手を興奮状態にする。", s2: ["舞子の手当て", 170, "light"], d2: "一生懸命な手当てで味方1体のHPを回復する。", ab: ["舞子の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const P3BUNKICHI_NAMES = ["北村文吉", "きたむらぶんきち", "キタムラブンキチ", "北村文吉（ペルソナ3）", "ペルソナ3の北村文吉"];
export function p3bunkichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古書店の店主", classId: "priest", elementId: "earth", subElementId: "light", hp: 258, atk: 33, spd: 24, form: "humanoid", species: "p3bunkichi", skin: "#f2c79b", hair: "#e8ecf2", primary: "#f6e3c0", secondary: "#26355e", accent: "#d92b3a", s1: ["文吉のパイプ煙", 164, "earth"], d1: "パイプの煙を敵全体に遠距離から漂わせる。20%の確率で相手を混乱状態にする。", s2: ["古書店の重い本", 212, "earth"], d2: "分厚い古書で敵1体を近距離から打つ。", ab: ["北村文吉の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const P3MITSUKO_NAMES = ["北村光子", "きたむらみつこ", "キタムラミツコ", "北村光子（ペルソナ3）", "ペルソナ3の北村光子"];
export function p3mitsukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柿の木の老婆", classId: "priest", elementId: "light", subElementId: "normal", hp: 252, atk: 32, spd: 26, form: "humanoid", species: "p3mitsuko", skin: "#ffe8e0", hair: "#c0c8d4", primary: "#5e2a8a", secondary: "#ffffff", accent: "#f47a2a", s1: ["光子の手当て", 176, "light"], d1: "丁寧な手当てで味方1体のHPを回復する。", s2: ["柿の木の枝払い", 198, "light"], d2: "柿の木の枝で敵1体を近距離から払う。25%の確率で相手を恐怖状態にする。", ab: ["北村光子の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const P3MUTATSU_NAMES = ["無達", "むたつ", "ムタツ", "無達（ペルソナ3）", "ペルソナ3の無達"];
export function p3mutatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラブの僧侶", classId: "priest", elementId: "dark", subElementId: "flame", hp: 264, atk: 37, spd: 27, form: "humanoid", species: "p3mutatsu", skin: "#f2c79b", hair: "#f2c79b", primary: "#f47a2a", secondary: "#6b4a2a", accent: "#f4c92f", s1: ["無達の説法", 172, "dark"], d1: "重い説法で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", s2: ["クラブの葉巻煙", 218, "flame"], d2: "葉巻の煙と炎で敵1体を遠距離から焼く。25%の確率で相手をやけど状態にする。", ab: ["無達の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const P3TANAKA_NAMES = ["田中社長", "たなかしゃちょう", "タナカシャチョウ", "田中社長（ペルソナ3）", "ペルソナ3の田中社長"];
export function p3tanakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪徳社長", classId: "mage", elementId: "faker", subElementId: "dark", hp: 256, atk: 36, spd: 30, form: "humanoid", species: "p3tanaka", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#7a3aa0", accent: "#f4c92f", s1: ["田中社長の悪徳商法", 0, "faker"], d1: "悪徳商法の口上で味方全体のこうげきを1段階アップさせる。", s2: ["悪魔の契約書", 224, "dark"], d2: "悪魔の契約書で敵1体を遠距離から縛る。25%の確率で相手を呪い状態にする。", ab: ["田中社長の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const P3YKO_NAMES = ["Y子", "わいこ", "ワイコ", "Y子（ペルソナ3）", "ペルソナ3のY子"];
export function p3ykoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネットゲームの相棒", classId: "mage", elementId: "faker", subElementId: "thunder", hp: 244, atk: 34, spd: 36, form: "humanoid", species: "p3yko", skin: "#ffe8e0", hair: "#f2a0c0", primary: "#f2a0c0", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ネットゲームのチャット", 158, "thunder"], d1: "高速チャットで敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", s2: ["Y子のスタンプ連打", 202, "faker"], d2: "スタンプを連打して敵1体を遠距離から打つ。25%の確率で相手を幻状態にする。", ab: ["Y子の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const P4KASHIWAGI_NAMES = ["柏木典子", "かしわぎのりこ", "カシワギノリコ", "柏木典子（ペルソナ4）", "ペルソナ4の柏木典子"];
export function p4kashiwagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "八十神高校の教師", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 250, atk: 34, spd: 31, form: "humanoid", species: "p4kashiwagi", skin: "#ffe0d0", hair: "#f6c945", primary: "#f2a0c0", secondary: "#23232e", accent: "#d92b3a", s1: ["柏木先生の色気", 168, "lovely"], d1: "色気で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["教科書の角撃ち", 206, "faker"], d2: "教科書の角で敵1体を近距離から打つ。", ab: ["柏木典子の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。"] });
}
export const P4NAOKI_NAMES = ["小西尚紀", "こにしなおき", "コニシナオキ", "小西尚紀（ペルソナ4）", "ペルソナ4の小西尚紀"];
export function p4naokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小西酒店の弟", classId: "hero", elementId: "normal", subElementId: "wind", hp: 248, atk: 33, spd: 32, form: "humanoid", species: "p4naoki", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["尚紀の配達バイク", 214, "wind"], d1: "配達バイクで突っ込み、敵1体を近距離から打つ。", s2: ["ジュネスの買い物袋", 160, "normal"], d2: "買い物袋を敵全体に遠距離から投げる。20%の確率で相手を混乱状態にする。", ab: ["小西尚紀の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const P4AI_NAMES = ["海老原あい", "えびはらあい", "エビハラアイ", "海老原あい（ペルソナ4）", "ペルソナ4の海老原あい"];
export function p4aiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジュネスのバイト少女", classId: "hero", elementId: "lovely", subElementId: "dark", hp: 246, atk: 35, spd: 35, form: "humanoid", species: "p4ai", skin: "#ffe0d0", hair: "#c89a62", primary: "#23232e", secondary: "#f2a0c0", accent: "#d92b3a", s1: ["あいのメイク道具", 192, "lovely"], d1: "メイク道具を投げて敵1体を遠距離から打つ。25%の確率で相手を興奮状態にする。", s2: ["海老原の睨み", 154, "dark"], d2: "鋭い睨みで敵全体を遠距離から威圧する。20%の確率で相手を恐怖状態にする。", ab: ["海老原あいの急所", "クリティカル率が30%になる。"] });
}
export const P4DAISUKE_NAMES = ["長瀬大輔", "ながせだいすけ", "ナガセダイスケ", "長瀬大輔（ペルソナ4）", "ペルソナ4の長瀬大輔"];
export function p4daisukeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サッカー部のエース", classId: "hero", elementId: "wind", subElementId: "battle", hp: 254, atk: 35, spd: 39, form: "humanoid", species: "p4daisuke", skin: "#f2c79b", hair: "#c89a62", primary: "#23232e", secondary: "#3ecf5a", accent: "#ffffff", s1: ["長瀬のシュート", 220, "wind"], d1: "鋭いシュートで敵1体を遠距離から打つ。", s2: ["サッカー部の号令", 0, "battle"], d2: "サッカー部の号令で味方全体のこうげきを1段階アップさせる。", ab: ["長瀬大輔の先手", "常に先手で攻撃する。"] });
}
export const P4KOU_NAMES = ["一条康", "いちじょうこう", "イチジョウコウ", "一条康（ペルソナ4）", "ペルソナ4の一条康"];
export function p4kouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バスケ部の主将", classId: "hero", elementId: "battle", subElementId: "light", hp: 252, atk: 34, spd: 34, form: "humanoid", species: "p4kou", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#f47a2a", accent: "#ffffff", s1: ["一条のダンクシュート", 216, "battle"], d1: "豪快なダンクで敵1体を近距離から打つ。", s2: ["バスケ部の手当て", 166, "light"], d2: "部活仕込みの手当てで味方1体のHPを回復する。", ab: ["一条康の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const P4AYANE_NAMES = ["松永綾音", "まつながあやね", "マツナガアヤネ", "松永綾音（ペルソナ4）", "ペルソナ4の松永綾音"];
export function p4ayaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吹奏楽部の少女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 248, atk: 32, spd: 33, form: "humanoid", species: "p4ayane", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#f4c92f", accent: "#f2a0c0", s1: ["綾音の手当て", 178, "light"], d1: "優しい手当てで味方1体のHPを回復する。", s2: ["マネージャーの声援", 0, "lovely"], d2: "マネージャーの声援で味方全体のこうげきを1段階アップさせる。", ab: ["松永綾音の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const P4SAYOKO_NAMES = ["上原小夜子", "うえはらさよこ", "ウエハラサヨコ", "上原小夜子（ペルソナ4）", "ペルソナ4の上原小夜子"];
export function p4sayokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜勤のナース", classId: "priest", elementId: "dark", subElementId: "lovely", hp: 250, atk: 34, spd: 30, form: "humanoid", species: "p4sayoko", skin: "#ffe8e0", hair: "#23232e", primary: "#ffffff", secondary: "#f2a0c0", accent: "#d92b3a", s1: ["小夜子の注射器", 208, "dark"], d1: "注射器で敵1体を近距離から刺す。25%の確率で相手を毒状態にする。", s2: ["夜勤ナースの囁き", 162, "lovely"], d2: "夜勤明けの囁きで敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["上原小夜子の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const P4ERI_NAMES = ["南絵里", "みなみえり", "ミナミエリ", "南絵里（ペルソナ4）", "ペルソナ4の南絵里"];
export function p4eriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "稲羽の女優", classId: "mage", elementId: "lovely", subElementId: "light", hp: 246, atk: 33, spd: 36, form: "humanoid", species: "p4eri", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#7a3aa0", secondary: "#ffffff", accent: "#f4c92f", s1: ["絵里の演技", 186, "lovely"], d1: "迫真の演技で敵1体を遠距離から惑わせる。25%の確率で相手を幻状態にする。", s2: ["女優のスポットライト", 150, "light"], d2: "スポットライトで敵全体を遠距離から照らす。20%の確率で相手を興奮状態にする。", ab: ["南絵里の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const P4FOX_NAMES = ["キツネ（ペルソナ4）", "ペルソナ4のキツネ", "辰姫神社のキツネ", "たつひめじんじゃのきつね", "タツヒメジンジャノキツネ"];
export function p4foxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "辰姫神社のキツネ", classId: "monster", elementId: "leaf", subElementId: "light", hp: 252, atk: 34, spd: 38, form: "beast", species: "p4fox", skin: "#f47a2a", hair: "#f47a2a", primary: "#f47a2a", secondary: "#ffffff", accent: "#d92b3a", s1: ["キツネの絵馬投げ", 200, "leaf"], d1: "絵馬を投げて敵1体を遠距離から打つ。", s2: ["辰姫神社の御神木", 174, "light"], d2: "御神木の力で味方全体のHPを回復する。", ab: ["キツネの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。"] });
}
export const P4MAYUMI_NAMES = ["山野真由美", "やまのまゆみ", "ヤマノマユミ", "山野真由美（ペルソナ4）", "ペルソナ4の山野真由美"];
export function p4mayumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テレビのアナウンサー", classId: "mage", elementId: "faker", subElementId: "thunder", hp: 248, atk: 33, spd: 32, form: "humanoid", species: "p4mayumi", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["山野アナのニュース速報", 166, "thunder"], d1: "ニュース速報の声で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", s2: ["マイクの突き", 204, "faker"], d2: "マイクで敵1体を近距離から突く。", ab: ["山野真由美の執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const P4NAMATAME_NAMES = ["生田目太郎", "なまためたろう", "ナマタメタロウ", "生田目太郎（ペルソナ4）", "ペルソナ4の生田目太郎"];
export function p4namatameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "救済を掲げる男", classId: "hero", elementId: "dark", subElementId: "horror", hp: 262, atk: 37, spd: 28, form: "humanoid", species: "p4namatame", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["生田目の救済演説", 176, "dark"], d1: "救済の演説で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", s2: ["テレビの中への誘い", 228, "horror"], d2: "テレビの中の世界へ敵1体を遠距離から誘う。25%の確率で相手を幻状態にする。", ab: ["生田目太郎の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const P4AMENOSAGIRI_NAMES = ["アメノサギリ", "あめのさぎり", "アメノサギリ（ペルソナ4）", "ペルソナ4のアメノサギリ"];
export function p4amenosagiriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の神", classId: "monster", elementId: "horror", subElementId: "dark", hp: 272, atk: 39, spd: 26, form: "ghost", species: "p4amenosagiri", skin: "#e8ecf2", hair: "#23232e", primary: "#23232e", secondary: "#7a3aa0", accent: "#d92b3a", s1: ["霧の眼差し", 184, "horror"], d1: "巨大な眼の眼差しで敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", s2: ["世界を閉ざす霧", 236, "dark"], d2: "世界を閉ざす霧で敵1体を遠距離から呪う。25%の確率で相手を呪い状態にする。", ab: ["アメノサギリの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const P4IZANAMI_NAMES = ["イザナミ（ペルソナ4）", "ペルソナ4のイザナミ", "いざなみ（ペルソナ4）", "イザナミ（ペルソナ）"];
export function p4izanamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の女神", classId: "priest", elementId: "light", subElementId: "dark", hp: 270, atk: 38, spd: 29, form: "humanoid", species: "p4izanami", skin: "#e8ecf2", hair: "#e8ecf2", primary: "#ffffff", secondary: "#c0c8d4", accent: "#7a3aa0", s1: ["黄泉比良坂の霧", 190, "dark"], d1: "黄泉比良坂の霧で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", s2: ["真理の宣告", 232, "light"], d2: "真理の宣告で敵1体を遠距離から裁く。25%の確率で相手を封印状態にする。", ab: ["黄泉の女神の吸収", "与えたダメージの25%分、自分のHPを回復する。"] });
}
export const IGGIHUN_NAMES = ["ソン・ギフン", "ソンギフン", "そん・ぎふん", "そんぎふん", "ソン・ギフン（イカゲーム）", "イカゲームのソン・ギフン", "ギフン", "ぎふん"];
export function iggihunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "456番の男", classId: "hero", elementId: "battle", subElementId: "normal", hp: 258, atk: 36, spd: 33, form: "humanoid", species: "iggihun", skin: "#f2c79b", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ギフンのビー玉勝負", 0, "normal"], d1: "ビー玉勝負の駆け引きで味方全体のこうげきを1段階アップさせる。", s2: ["456番の意地", 222, "battle"], d2: "456番の意地で敵1体を近距離から打つ。", ab: ["ソン・ギフンの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const BATCH42_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [P3MAIKO_NAMES, p3maikoCard], [P3BUNKICHI_NAMES, p3bunkichiCard],
  [P3MITSUKO_NAMES, p3mitsukoCard], [P3MUTATSU_NAMES, p3mutatsuCard],
  [P3TANAKA_NAMES, p3tanakaCard], [P3YKO_NAMES, p3ykoCard],
  [P4KASHIWAGI_NAMES, p4kashiwagiCard], [P4NAOKI_NAMES, p4naokiCard],
  [P4AI_NAMES, p4aiCard], [P4DAISUKE_NAMES, p4daisukeCard],
  [P4KOU_NAMES, p4kouCard], [P4AYANE_NAMES, p4ayaneCard],
  [P4SAYOKO_NAMES, p4sayokoCard], [P4ERI_NAMES, p4eriCard],
  [P4FOX_NAMES, p4foxCard], [P4MAYUMI_NAMES, p4mayumiCard],
  [P4NAMATAME_NAMES, p4namatameCard], [P4AMENOSAGIRI_NAMES, p4amenosagiriCard],
  [P4IZANAMI_NAMES, p4izanamiCard], [IGGIHUN_NAMES, iggihunCard],
];
export function batch42Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH42_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
