// @ts-nocheck
// バッチ35: ゼンレスゾーンゼロ20枚
// カードデータ（作品別ファイル。旧 generate.ts L13588-L13693）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ35: ゼンレスゾーンゼロ20枚 ----
// リン・バーニスは他作品の同名カードがあるため作品名つき
// 正規名＋collisions.ts候補選択に登録（裸名・ふりがなで候補
// 表示）。星見雅はSPLR。ふりがな・フリガナ・中黒なし表記でも
// 召喚ヒットするよう各名前リストに読みを登録。カリン・
// ウィクスは絵が生成できず未生成（通常スプライト表示）、
// 他19枚は生成ドット絵（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有。
export const ZZAKIRA_NAMES = ["アキラ", "あきら", "Wise", "ワイズ", "わいず"];
export function zzAkiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ランダムプレイの店長", classId: "hero", elementId: "normal", subElementId: "faker", hp: 252, atk: 30, spd: 32, form: "humanoid", species: "zzakira", skin: "#ffe0d0", hair: "#b8bcc8", primary: "#2a2c38", secondary: "#e8862a", accent: "#f4c92f", s1: ["ホロウの道案内", 0, "normal"], d1: "ホロウの道を案内し、味方全体のこうげきを1段階アップさせる。", s2: ["イーアスの解析", 196, "psycho"], d2: "イーアスの解析で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", ab: ["プロキシの采配", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const ZZRIN_NAMES = ["リン（ゼンゼロ）", "りん（ぜんぜろ）", "リン（ゼンレスゾーンゼロ）", "りん（ぜんれすぞーんぜろ）"];
export function zzRinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "もう一人のプロキシ", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 248, atk: 29, spd: 34, form: "humanoid", species: "zzrin", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#e8862a", accent: "#f4c92f", s1: ["ビデオ屋の声援", 168, "lovely"], d1: "明るい声援で味方全体のHPを回復する。", s2: ["妹の突進", 214, "battle"], d2: "元気よく突進して敵1体を近距離から弾く。25%の確率で相手を興奮状態にする。", ab: ["プロキシ兄妹の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const ZZNICOLE_NAMES = ["ニコ・デマラ", "にこ・でまら", "ニコデマラ", "にこでまら", "Nicole Demara"];
export function zzNicoleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "邪兎屋のリーダー", classId: "assassin", elementId: "faker", subElementId: "lovely", hp: 246, atk: 31, spd: 36, form: "humanoid", species: "zznicole", skin: "#ffe0d0", hair: "#f2a0c0", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["エーテル手榴弾", 172, "dark"], d1: "エーテル手榴弾で敵全体を遠距離から吹き飛ばす。20%の確率で相手を混乱状態にする。", s2: ["借金取りの交渉術", 0, "faker"], d2: "交渉術で味方全体のこうげきを1段階アップさせる。", ab: ["邪兎屋の勘", "クリティカル率が30%になる。"] });
}
export const ZZANBY_NAMES = ["アンビー・デマラ", "あんびー・でまら", "アンビーデマラ", "あんびーでまら", "Anby Demara", "アンビー", "あんびー"];
export function zzAnbyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "邪兎屋の剣士", classId: "swordsman", elementId: "thunder", subElementId: "battle", hp: 258, atk: 35, spd: 38, form: "humanoid", species: "zzanby", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#6abe30", accent: "#f4c92f", s1: ["電撃の太刀", 244, "thunder"], d1: "電撃をまとった太刀で敵1体を近距離から斬る。", s2: ["雷光の斬撃波", 168, "thunder"], d2: "雷光の斬撃波で敵全体を遠距離から薙ぐ。20%の確率で相手を麻痺状態にする。", ab: ["アンビーの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const ZZBILLY_NAMES = ["ビリー・キッド", "びりー・きっど", "ビリーキッド", "びりーきっど", "Billy Kid"];
export function zzBillyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スターライトナイトのファン", classId: "hero", elementId: "metal", subElementId: "battle", hp: 260, atk: 34, spd: 33, form: "humanoid", species: "zzbilly", skin: "#3a3f4a", hair: "#ffffff", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["双銃乱射", 226, "metal"], d1: "双銃の乱射で敵1体を遠距離から撃つ。25%の確率で相手を恐怖状態にする。", s2: ["スターライトの輝き", 154, "lovely"], d2: "決めポーズの輝きで敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["ビリーの先手", "常に先手で攻撃する。"] });
}
export const ZZNEKOMATA_NAMES = ["猫宮又奈", "ねこみやまたな", "ネコミヤマタナ"];
export function zzNekomataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "邪兎屋の猫又", classId: "assassin", elementId: "creepy", subElementId: "lovely", hp: 250, atk: 33, spd: 42, form: "cat", species: "zznekomata", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["猫又の爪撃", 232, "creepy"], d1: "鋭い爪で敵1体を近距離から引っかく。25%の確率で相手を毒状態にする。", s2: ["二本の尻尾", 158, "creepy"], d2: "二本の機械の尻尾で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["猫宮の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。"] });
}
export const ZZBEN_NAMES = ["ベン・ビガー", "べん・びがー", "ベンビガー", "べんびがー", "Ben Bigger"];
export function zzBenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白祇重工の熊", classId: "hero", elementId: "earth", subElementId: "battle", hp: 292, atk: 38, spd: 20, form: "beast", species: "zzben", skin: "#8a5a3a", hair: "#5d4037", primary: "#ffffff", secondary: "#e8862a", accent: "#23232e", s1: ["杭打ちの重撃", 262, "earth"], d1: "杭打ち機の重撃で敵1体を近距離から打ち込む。25%の確率で相手を恐怖状態にする。", s2: ["杭の衝撃", 168, "earth"], d2: "杭の衝撃波で敵全体を近距離から震わせる。20%の確率で相手を麻痺状態にする。", ab: ["ベンの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const ZZKOLEDA_NAMES = ["クレタ・ベロボーグ", "くれた・べろぼーぐ", "クレタベロボーグ", "くれたべろぼーぐ", "Koleda Belobog", "クレタ", "くれた"];
export function zzKoledaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白祇重工の社長", classId: "hero", elementId: "flame", subElementId: "battle", hp: 256, atk: 34, spd: 30, form: "humanoid", species: "zzkoleda", skin: "#ffe0d0", hair: "#f07f2e", primary: "#ffffff", secondary: "#e8862a", accent: "#d92b3a", s1: ["炎のハンマー", 248, "flame"], d1: "炎のハンマーで敵1体を近距離から叩く。25%の確率で相手を火傷状態にする。", s2: ["白祇社長の号令", 0, "battle"], d2: "社長の号令で味方全体のこうげきを1段階アップさせる。", ab: ["クレタの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const ZZANTON_NAMES = ["アンドー・イワノフ", "あんどー・いわのふ", "アンドーイワノフ", "あんどーいわのふ", "Anton Ivanov", "アンドー", "あんどー"];
export function zzAntonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白祇重工の掘削屋", classId: "hero", elementId: "earth", subElementId: "metal", hp: 268, atk: 36, spd: 27, form: "humanoid", species: "zzanton", skin: "#f2c79b", hair: "#3a2a1a", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["ロックドリル", 254, "earth"], d1: "ロックドリルで敵1体を近距離から掘り貫く。", s2: ["掘削の衝撃波", 176, "earth"], d2: "掘削の衝撃波で敵全体を遠距離から揺らす。20%の確率で相手を混乱状態にする。", ab: ["アンドーの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const ZZGRACE_NAMES = ["グレース・ハワード", "ぐれーす・はわーど", "グレースハワード", "ぐれーすはわーど", "Grace Howard"];
export function zzGraceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白祇重工の整備士", classId: "hero", elementId: "thunder", subElementId: "metal", hp: 254, atk: 32, spd: 31, form: "humanoid", species: "zzgrace", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#e8862a", accent: "#f4c92f", s1: ["釘打ち銃の連射", 218, "metal"], d1: "釘打ち銃の連射で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["整備の手当て", 188, "metal"], d2: "味方1体のHPを回復する。", ab: ["グレースの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const ZZLYCAON_NAMES = ["フォン・ライカン", "ふぉん・らいかん", "フォンライカン", "ふぉんらいかん", "Von Lycaon", "ライカン", "らいかん"];
export function zzLycaonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴィクトリア家政の執事", classId: "hero", elementId: "ice", subElementId: "battle", hp: 272, atk: 37, spd: 35, form: "beast", species: "zzlycaon", skin: "#ffffff", hair: "#e8e8f0", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["氷の蹴撃", 252, "ice"], d1: "氷をまとった蹴撃で敵1体を近距離から蹴り上げる。25%の確率で相手を凍結状態にする。", s2: ["執事の威圧", 166, "dark"], d2: "執事の威圧で敵全体を遠距離からすくませる。20%の確率で相手を恐怖状態にする。", ab: ["ライカンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const ZZELLEN_NAMES = ["エレン・ジョー", "えれん・じょー", "エレンジョー", "えれんじょー", "Ellen Joe"];
export function zzEllenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サメのメイド", classId: "hero", elementId: "ice", subElementId: "water", hp: 262, atk: 36, spd: 34, form: "humanoid", species: "zzellen", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#f06292", s1: ["ハサミの旋回", 186, "ice"], d1: "巨大なハサミの旋回で敵全体を近距離から薙ぐ。20%の確率で相手を凍結状態にする。", s2: ["氷の突進", 240, "ice"], d2: "サメのように突進して敵1体を近距離から噛み砕く。", ab: ["エレンの吸収", "与えたダメージの25%だけ自分のHPを回復する。"] });
}
export const ZZCORIN_NAMES = ["カリン・ウィクス", "かりん・うぃくす", "カリンウィクス", "かりんうぃくす", "Corin Wickes"];
export function zzCorinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チェーンソーメイド", classId: "hero", elementId: "metal", subElementId: "creepy", hp: 244, atk: 33, spd: 29, form: "humanoid", species: "zzcorin", skin: "#ffe0d0", hair: "#b8e6c9", primary: "#7cc7ff", secondary: "#ffffff", accent: "#d92b3a", s1: ["チェーンソーの回転", 236, "metal"], d1: "チェーンソーの回転で敵1体を近距離から切り裂く。25%の確率で相手を恐怖状態にする。", s2: ["メイドの手当て", 172, "lovely"], d2: "味方1体のHPを回復する。", ab: ["カリンの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。"] });
}
export const ZZMIYABI_NAMES = ["星見雅", "ほしみみやび", "ホシミミヤビ", "Hoshimi Miyabi"];
export function zzMiyabiCard(name: string): GeneratedCard {
  return { ...extraFixedCard(name, { epithet: "対ホロウ6課の課長", classId: "swordsman", elementId: "ice", subElementId: "brave", hp: 620, atk: 39, spd: 40, form: "humanoid", species: "zzmiyabi", skin: "#ffe0d0", hair: "#101018", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["霜月の太刀", 282, "ice"], d1: "霜月の太刀で敵1体を近距離から斬り伏せる。25%の確率で相手を凍結状態にする。", s2: ["狐火の斬撃波", 192, "ice"], d2: "狐火の斬撃波で敵全体を遠距離から薙ぐ。20%の確率で相手を凍結状態にする。", ab: ["雅の急所", "クリティカル率が30%になる。"] }), rarity: "splr" };
}
export const ZZSOUKAKU_NAMES = ["蒼角", "そうかく", "ソウカク", "Soukaku"];
export function zzSoukakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "対ホロウ6課の鬼", classId: "hero", elementId: "ice", subElementId: "wind", hp: 266, atk: 35, spd: 28, form: "humanoid", species: "zzsoukaku", skin: "#a8d8f0", hair: "#ffffff", primary: "#0f766e", secondary: "#ffffff", accent: "#e8862a", s1: ["氷の旗槍", 228, "ice"], d1: "氷の旗槍を投げて敵1体を遠距離から貫く。25%の確率で相手を凍結状態にする。", s2: ["蒼角のおにぎり分け", 180, "lovely"], d2: "おにぎりを分け合って味方全体のHPを回復する。", ab: ["蒼角の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const ZZZHUYUAN_NAMES = ["朱鳶", "しゅえん", "シュエン", "Zhu Yuan"];
export function zzZhuYuanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "治安局の隊長", classId: "hero", elementId: "flame", subElementId: "brave", hp: 264, atk: 35, spd: 33, form: "humanoid", species: "zzzhuyuan", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#e8862a", s1: ["エーテル弾の狙撃", 242, "flame"], d1: "エーテル弾の狙撃で敵1体を遠距離から撃ち抜く。25%の確率で相手を火傷状態にする。", s2: ["治安局の号令", 0, "brave"], d2: "治安局の号令で味方全体のこうげきを1段階アップさせる。", ab: ["朱鳶の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const ZZQINGYI_NAMES = ["青衣", "ちんいー", "チンイー", "Qingyi"];
export function zzQingyiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "治安局の人造人間", classId: "hero", elementId: "thunder", subElementId: "metal", hp: 258, atk: 34, spd: 37, form: "humanoid", species: "zzqingyi", skin: "#ffe0d0", hair: "#1f5c4a", primary: "#2a4d9b", secondary: "#23232e", accent: "#f4c92f", s1: ["電撃の棍術", 234, "thunder"], d1: "電撃の棍術で敵1体を近距離から打つ。25%の確率で相手を麻痺状態にする。", s2: ["三節棍の旋風", 170, "thunder"], d2: "三節棍の旋風で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["青衣の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const ZZJANE_NAMES = ["ジェーン・ドゥ", "じぇーん・どぅ", "ジェーンドゥ", "じぇーんどぅ", "Jane Doe"];
export function zzJaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "潜入捜査官", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 256, atk: 36, spd: 41, form: "humanoid", species: "zzjane", skin: "#ffe0d0", hair: "#101018", primary: "#5a7a8a", secondary: "#ffffff", accent: "#d92b3a", s1: ["仕込みナイフ", 244, "dark"], d1: "仕込みナイフで敵1体を近距離から刺す。25%の確率で相手を毒状態にする。", s2: ["変装の撹乱", 162, "faker"], d2: "変装の撹乱で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["ジェーンの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const ZZYYANAGI_NAMES = ["月城柳", "つきしろやなぎ", "ツキシロヤナギ", "Tsukishiro Yanagi"];
export function zzYanagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "対ホロウ6課の副課長", classId: "hero", elementId: "thunder", subElementId: "psycho", hp: 260, atk: 34, spd: 32, form: "humanoid", species: "zzyanagi", skin: "#ffe0d0", hair: "#f2a0c0", primary: "#ffffff", secondary: "#23232e", accent: "#0f766e", s1: ["雷の薙刀", 230, "psycho"], d1: "雷の薙刀の電撃波で敵1体を遠距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["副課長の采配", 0, "thunder"], d2: "副課長の采配で味方全体のこうげきを1段階アップさせる。", ab: ["柳の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const ZZBURNICE_NAMES = ["バーニス（ゼンゼロ）", "ばーにす（ぜんぜろ）", "バーニス・ホワイト", "ばーにす・ほわいと", "バーニスホワイト", "Burnice White"];
export function zzBurniceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カリュドーンの子の燃焼係", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 252, atk: 35, spd: 36, form: "humanoid", species: "zzburnice", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["燃料タンクの火炎", 178, "flame"], d1: "燃料タンクの火炎で敵全体を遠距離から焼く。20%の確率で相手を火傷状態にする。", s2: ["バーニスの特製ドリンク", 196, "lovely"], d2: "特製ドリンクで味方1体のHPを回復する。", ab: ["バーニスの悪戯", "攻撃が命中したとき、25%の確率で相手を火傷状態にする。"] });
}
export const BATCH35_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [ZZAKIRA_NAMES, zzAkiraCard], [ZZRIN_NAMES, zzRinCard],
  [ZZNICOLE_NAMES, zzNicoleCard], [ZZANBY_NAMES, zzAnbyCard],
  [ZZBILLY_NAMES, zzBillyCard], [ZZNEKOMATA_NAMES, zzNekomataCard],
  [ZZBEN_NAMES, zzBenCard], [ZZKOLEDA_NAMES, zzKoledaCard],
  [ZZANTON_NAMES, zzAntonCard], [ZZGRACE_NAMES, zzGraceCard],
  [ZZLYCAON_NAMES, zzLycaonCard], [ZZELLEN_NAMES, zzEllenCard],
  [ZZCORIN_NAMES, zzCorinCard], [ZZMIYABI_NAMES, zzMiyabiCard],
  [ZZSOUKAKU_NAMES, zzSoukakuCard], [ZZZHUYUAN_NAMES, zzZhuYuanCard],
  [ZZQINGYI_NAMES, zzQingyiCard], [ZZJANE_NAMES, zzJaneCard],
  [ZZYYANAGI_NAMES, zzYanagiCard], [ZZBURNICE_NAMES, zzBurniceCard],
];
export function batch35Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH35_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
