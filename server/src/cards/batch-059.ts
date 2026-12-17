// @ts-nocheck
// バッチ59: スプラトゥーン残り11枚＋ヘブンバーンズレッド9枚
// カードデータ（作品別ファイル。旧 generate.ts L16014-L16188）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ59: スプラトゥーン残り11枚＋ヘブンバーンズレッド9枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可（別名は
// ALIAS_CANONICAL にも登録し正規名へ寄せる）。各キャラ
// 画像を1人ずつ調べ、生成ドット絵20枚（背景あり・顔可視）
// を sprite.tsx FULL_CARD_ART に所有。スプラトゥーン勢は
// 「インクの勢い」（battle.tsx sptInkMult）、ヘブンバーンズ
// レッド勢は「セラフの共鳴」（battle.tsx hbrSeraphMult）
// でどちらもHP半分以下で与ダメージ+12%。
export const SPTATARIME_NAMES = ["アタリメ司令", "あたりめしれい", "アタリメシレイ", "アタリメ司令（スプラトゥーン）", "スプラトゥーンのアタリメ司令", "Cap'n Cuttlefish"];
export function sptatarimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カラストンビ部隊の司令", classId: "hero", elementId: "brave", subElementId: "water", hp: 262, atk: 36, spd: 30, form: "humanoid", species: "sptatarime", skin: "#ffe0d0", hair: "#ffffff", primary: "#3a5a3a", secondary: "#5d4037", accent: "#f4c92f", s1: ["アタリメの司令杖", 232, "battle"], d1: "司令杖で敵1体を近距離から打つ。", s2: ["アタリメの号令", 0, "light"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["アタリメの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTTAKOWASA_NAMES = ["タコワサ将軍", "たこわさしょうぐん", "タコワサショウグン", "タコワサ将軍（スプラトゥーン）", "スプラトゥーンのタコワサ将軍", "Octavio"];
export function spttakowasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タコ軍団の将軍", classId: "monster", elementId: "dark", subElementId: "water", hp: 274, atk: 40, spd: 26, form: "beast", species: "spttakowasa", skin: "#c94a6a", hair: "#3ecf5a", primary: "#c94a6a", secondary: "#23232e", accent: "#3ecf5a", s1: ["タコワサの触手叩き", 246, "dark"], d1: "巨大な触手で敵1体を近距離から叩きつける。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["タコワサのタコ足払い", 186, "earth"], d2: "タコ足払いで敵全体を近距離から転ばせる。", ab: ["タコワサの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTDJTAKOWASA_NAMES = ["DJタコワサ将軍", "DJタコワサ", "でぃーじぇいたこわさしょうぐん", "ディージェイタコワサショウグン", "DJタコワサ将軍（スプラトゥーン）", "スプラトゥーンのDJタコワサ将軍", "DJ Octavio"];
export function sptdjtakowasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タコツボDJ", classId: "monster", elementId: "thunder", subElementId: "dark", hp: 272, atk: 39, spd: 32, form: "beast", species: "sptdjtakowasa", skin: "#c94a6a", hair: "#3ecf5a", primary: "#23232e", secondary: "#e84a9a", accent: "#3ecf5a", s1: ["DJタコワサのスクラッチ", 244, "thunder"], d1: "ターンテーブルのスクラッチで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["DJタコワサの重低音", 188, "psycho"], d2: "重低音で敵全体を遠距離から震わせる。20%の確率で相手を混乱状態にする。", ab: ["DJタコワサの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTKUMA_NAMES = ["クマサン", "くまさん", "クマサン（スプラトゥーン）", "スプラトゥーンのクマサン", "Mr. Grizz"];
export function sptkumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クマサン商会の社長", classId: "monster", elementId: "earth", subElementId: "dark", hp: 276, atk: 40, spd: 24, form: "beast", species: "sptkuma", skin: "#8a5a3a", hair: "#f49ac1", primary: "#8a5a3a", secondary: "#5d4037", accent: "#f07f2e", s1: ["クマサンの爪薙ぎ", 248, "earth"], d1: "巨大な爪で敵1体を近距離から薙ぎ払う。使用後は1ターン休む。", s2: ["クマサンの咆哮", 0, "battle"], d2: "咆哮で敵全体のこうげきを1段階低下させる。", ab: ["クマサンの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTDOWNY_NAMES = ["ダウニー", "だうにー", "ダウニー（スプラトゥーン）", "スプラトゥーンのダウニー", "Murch"];
export function sptdownyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ギアの注文屋", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 250, atk: 34, spd: 36, form: "beast", species: "sptdowny", skin: "#5a3a7a", hair: "#23232e", primary: "#5a3a7a", secondary: "#23232e", accent: "#f49ac1", s1: ["ダウニーの棘弾", 230, "dark"], d1: "棘を飛ばして敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ダウニーのギア渡し", 0, "lovely"], d2: "ギアの山の圧で敵全体のすばやさを1段階低下させる。", ab: ["ダウニーの絆", "味方全員が立っている間、こうげきが1.2倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTBUKICHI_NAMES = ["ブキチ", "ぶきち", "ブキチ（スプラトゥーン）", "スプラトゥーンのブキチ", "Sheldon"];
export function sptbukichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブキ屋の店主", classId: "monster", elementId: "metal", subElementId: "water", hp: 252, atk: 35, spd: 34, form: "beast", species: "sptbukichi", skin: "#a8763a", hair: "#5d4037", primary: "#3a5a3a", secondary: "#a8763a", accent: "#7cc7ff", s1: ["ブキチのブキ講釈", 232, "metal"], d1: "ブキ講釈で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ブキチの新ブキ紹介", 184, "water"], d2: "新ブキの試し撃ちで敵全体を遠距離から打つ。", ab: ["ブキチの急所", "急所を突く勘でクリティカル率が30%になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTPARUKO_NAMES = ["パル子", "ぱるこ", "パルコ", "パル子（スプラトゥーン）", "スプラトゥーンのパル子", "Harmony"];
export function sptparukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雑貨屋のイソギンチャク", classId: "mage", elementId: "lovely", subElementId: "water", hp: 254, atk: 35, spd: 38, form: "humanoid", species: "sptparuko", skin: "#ffe0d0", hair: "#f49ac1", primary: "#23232e", secondary: "#3ecf5a", accent: "#f49ac1", s1: ["パル子の接客トーク", 232, "lovely"], d1: "接客トークで敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["パル子の手当て", 176, "water"], d2: "手当てで味方1体のHPを回復する。", ab: ["パル子の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTAGENT3_NAMES = ["3号（スプラトゥーン）", "3号", "さんごう", "サンゴウ", "スプラトゥーンの3号", "エージェント3", "えーじぇんとさん", "Agent 3"];
export function sptagent3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カラストンビ部隊の3号", classId: "hero", elementId: "brave", subElementId: "water", hp: 264, atk: 38, spd: 42, form: "humanoid", species: "sptagent3", skin: "#ffe0d0", hair: "#b8e02e", primary: "#23232e", secondary: "#b8e02e", accent: "#f4c92f", s1: ["3号のヒーローシューター", 242, "water"], d1: "ヒーローシューターで敵1体を遠距離から撃つ。", s2: ["3号のボムラッシュ", 186, "flame"], d2: "ボムラッシュで敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["3号の身捌き", "イカダッシュで25%の確率で攻撃を回避する。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTAGENT8_NAMES = ["8号（スプラトゥーン）", "はちごう", "ハチゴウ", "スプラトゥーンの8号", "エージェント8", "えーじぇんとはち", "Agent 8"];
export function sptagent8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地下鉄の8号", classId: "assassin", elementId: "water", subElementId: "dark", hp: 260, atk: 37, spd: 43, form: "humanoid", species: "sptagent8", skin: "#ffe0d0", hair: "#e84a7a", primary: "#23232e", secondary: "#2e8a7a", accent: "#e84a7a", s1: ["8号のオクトシューター", 240, "water"], d1: "オクトシューターで敵1体を遠距離から撃つ。", s2: ["8号のタコダッシュ", 184, "wind"], d2: "タコダッシュで敵全体を近距離から薙ぎ払う。", ab: ["8号の先手", "常に先手で攻撃する。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTAGENT4_NAMES = ["4号（スプラトゥーン）", "4号", "よんごう", "ヨンゴウ", "スプラトゥーンの4号", "エージェント4", "えーじぇんとよん", "Agent 4"];
export function sptagent4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイカラの4号", classId: "hero", elementId: "water", subElementId: "brave", hp: 258, atk: 37, spd: 44, form: "humanoid", species: "sptagent4", skin: "#ffe0d0", hair: "#3ecf5a", primary: "#b8e02e", secondary: "#23232e", accent: "#f07f2e", s1: ["4号のヒーローローラー", 242, "water"], d1: "ヒーローローラーで敵1体を近距離から轢く。", s2: ["4号のインク嵐", 184, "water"], d2: "インク嵐で敵全体を遠距離から打つ。", ab: ["4号の執念", "ダメージを受けるたび、こうげきが1段階アップする。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTKOJAKE_NAMES = ["コジャケ", "こじゃけ", "コジャケ（スプラトゥーン）", "スプラトゥーンのコジャケ", "Smallfry"];
export function sptkojakeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "相棒のシャケ", classId: "monster", elementId: "water", subElementId: "lovely", hp: 246, atk: 34, spd: 46, form: "beast", species: "sptkojake", skin: "#d8e2ea", hair: "#d92b3a", primary: "#d8e2ea", secondary: "#3a5a3a", accent: "#f4c92f", s1: ["コジャケの体当たり", 230, "water"], d1: "体当たりで敵1体を近距離から打つ。", s2: ["コジャケの応援ジャンプ", 0, "lovely"], d2: "応援ジャンプで味方全体のこうげきを1段階アップさせる。", ab: ["コジャケの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRRUKA_NAMES = ["茅森月歌", "かやもりるか", "カヤモリルカ", "茅森月歌（ヘブンバーンズレッド）", "ヘブンバーンズレッドの茅森月歌", "Ruka Kayamori"];
export function hbrrukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aの部隊長", classId: "hero", elementId: "flame", subElementId: "brave", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "hbrruka", skin: "#ffe0d0", hair: "#e84a6a", primary: "#26355e", secondary: "#d92b3a", accent: "#f49ac1", s1: ["月歌のセラフ双刃", 244, "flame"], d1: "セラフ双刃で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["月歌の歌声", 186, "lovely"], d2: "歌声で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["月歌の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRYUKI_NAMES = ["和泉ユキ", "いずみゆき", "イズミユキ", "和泉ユキ（ヘブンバーンズレッド）", "ヘブンバーンズレッドの和泉ユキ", "Yuki Izumi"];
export function hbryukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aのハッカー", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 254, atk: 37, spd: 42, form: "humanoid", species: "hbryuki", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#26355e", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["ユキのハッキング", 238, "thunder"], d1: "ハッキングで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ユキの解析", 0, "psycho"], d2: "解析の圧で敵全体のすばやさを1段階低下させる。", ab: ["ユキの急所", "急所を突く勘でクリティカル率が30%になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMEGUMI_NAMES = ["逢川めぐみ", "あいかわめぐみ", "アイカワメグミ", "逢川めぐみ（ヘブンバーンズレッド）", "ヘブンバーンズレッドの逢川めぐみ", "Megumi Aikawa"];
export function hbrmegumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aのスナイパー", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 256, atk: 37, spd: 36, form: "humanoid", species: "hbrmegumi", skin: "#ffe0d0", hair: "#f49ac1", primary: "#26355e", secondary: "#d92b3a", accent: "#3ecf5a", s1: ["めぐみの狙撃", 242, "wind"], d1: "セラフ狙撃で敵1体を遠距離から撃ち抜く。使用後は1ターン休む。", s2: ["めぐみの援護射撃", 184, "metal"], d2: "援護射撃で敵全体を遠距離から打つ。", ab: ["めぐみの先手", "常に先手で攻撃する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRTSUKASA_NAMES = ["東城つかさ", "とうじょうつかさ", "トウジョウツカサ", "東城つかさ（ヘブンバーンズレッド）", "ヘブンバーンズレッドの東城つかさ", "Tsukasa Tojo"];
export function hbrtsukasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aのお嬢様", classId: "knight", elementId: "light", subElementId: "lovely", hp: 258, atk: 36, spd: 34, form: "humanoid", species: "hbrtsukasa", skin: "#ffe0d0", hair: "#f6d06b", primary: "#26355e", secondary: "#d92b3a", accent: "#f6d06b", s1: ["つかさのセラフ槍", 240, "light"], d1: "セラフ槍で敵1体を近距離から突く。", s2: ["つかさの号令", 0, "light"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["つかさの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRKAREN_NAMES = ["朝倉可憐", "あさくらかれん", "アサクラカレン", "朝倉可憐（ヘブンバーンズレッド）", "ヘブンバーンズレッドの朝倉可憐", "Karen Asakura"];
export function hbrkarenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aのバーサーカー", classId: "hero", elementId: "flame", subElementId: "dark", hp: 266, atk: 40, spd: 38, form: "humanoid", species: "hbrkaren", skin: "#ffe0d0", hair: "#3a2a3a", primary: "#d92b3a", secondary: "#26355e", accent: "#f4532a", s1: ["可憐のセラフ斧", 248, "flame"], d1: "セラフ斧で敵1体を近距離から叩き斬る。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["可憐の回転斬り", 188, "dark"], d2: "回転斬りで敵全体を近距離から薙ぎ払う。", ab: ["可憐の執念", "ダメージを受けるたび、こうげきが1段階アップする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRTAMA_NAMES = ["國見タマ", "くにみたま", "クニミタマ", "國見タマ（ヘブンバーンズレッド）", "ヘブンバーンズレッドの國見タマ", "Tama Kunimi"];
export function hbrtamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aの盾役", classId: "knight", elementId: "earth", subElementId: "light", hp: 252, atk: 35, spd: 36, form: "humanoid", species: "hbrtama", skin: "#ffe0d0", hair: "#f49ac1", primary: "#26355e", secondary: "#23232e", accent: "#f49ac1", s1: ["タマのセラフ盾", 234, "earth"], d1: "セラフ盾で敵1体を近距離から打つ。", s2: ["タマの守りの祈り", 176, "light"], d2: "守りの祈りで味方1体のHPを回復する。", ab: ["タマの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRERIKA_NAMES = ["蒼井えりか", "あおいえりか", "アオイエリカ", "蒼井えりか（ヘブンバーンズレッド）", "ヘブンバーンズレッドの蒼井えりか", "Erika Aoi"];
export function hbrerikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aのヒーラー", classId: "priest", elementId: "light", subElementId: "water", hp: 254, atk: 35, spd: 37, form: "humanoid", species: "hbrerika", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#26355e", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["えりかのセラフ杖", 232, "light"], d1: "セラフ杖の光で敵1体を遠距離から打つ。", s2: ["えりかの手当て", 178, "water"], d2: "手当てで味方1体のHPを回復する。", ab: ["えりかの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRICHIGO_NAMES = ["水瀬いちご", "みなせいちご", "ミナセイチゴ", "水瀬いちご（ヘブンバーンズレッド）", "ヘブンバーンズレッドの水瀬いちご", "Ichigo Minase"];
export function hbrichigoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aの姉", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 258, atk: 38, spd: 41, form: "humanoid", species: "hbrichigo", skin: "#ffe0d0", hair: "#f6d06b", primary: "#26355e", secondary: "#d92b3a", accent: "#e84a7a", s1: ["いちごの双短剣", 242, "dark"], d1: "双短剣で敵1体を近距離から切り裂く。20%の確率で相手を恐怖状態にする。", s2: ["いちごの影縫い", 184, "wind"], d2: "影縫いで敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["いちごの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRSUMOMO_NAMES = ["水瀬すもも", "みなせすもも", "ミナセスモモ", "水瀬すもも（ヘブンバーンズレッド）", "ヘブンバーンズレッドの水瀬すもも", "Sumomo Minase"];
export function hbrsumomoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Aの妹", classId: "mage", elementId: "water", subElementId: "flame", hp: 256, atk: 37, spd: 39, form: "humanoid", species: "hbrsumomo", skin: "#ffe0d0", hair: "#c98a5a", primary: "#26355e", secondary: "#d92b3a", accent: "#f49ac1", s1: ["すもものセラフ砲", 240, "water"], d1: "セラフ砲で敵1体を遠距離から撃つ。", s2: ["すももの爆裂弾", 186, "flame"], d2: "爆裂弾で敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["すももの絆", "味方全員が立っている間、こうげきが1.2倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRSEIKA_NAMES = ["樋口聖華", "ひぐちせいか", "ヒグチセイカ", "樋口聖華（ヘブンバーンズレッド）", "ヘブンバーンズレッドの樋口聖華", "Seika Higuchi"];
export function hbrseikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Bの科学者", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 254, atk: 37, spd: 38, form: "humanoid", species: "hbrseika", skin: "#ffe0d0", hair: "#d8a7e8", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["聖華のセラフ砲", 240, "thunder"], d1: "セラフ砲で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["聖華の実験弾", 184, "flame"], d2: "実験弾で敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["聖華の急所", "急所を突く勘でクリティカル率が30%になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRKOZUE_NAMES = ["柊木梢", "ひいらぎこずえ", "ヒイラギコズエ", "柊木梢（ヘブンバーンズレッド）", "ヘブンバーンズレッドの柊木梢", "Kozue Hiiragi"];
export function hbrkozueCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Bの超能力者", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 252, atk: 36, spd: 35, form: "humanoid", species: "hbrkozue", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#26355e", secondary: "#f6e3c0", accent: "#7cc7ff", s1: ["梢の念動力", 238, "psycho"], d1: "念動力で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["梢の予知", 0, "psycho"], d2: "予知の圧で敵全体のすばやさを1段階低下させる。", ab: ["梢の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRBON_NAMES = ["山脇・ボン・イヴァール", "やまわきぼんいゔぁーる", "ヤマワキボンイヴァール", "山脇・ボン・イヴァール（ヘブンバーンズレッド）", "ヘブンバーンズレッドの山脇・ボン・イヴァール", "Bon Ivar Yamawaki", "山脇ボンイヴァール", "やまわきぼんいばーる", "ヤマワキボンイバール", "やまわきぼんいぶぁーる", "ヤマワキボンイブァール", "山脇ボンイヴァール（ヘブンバーンズレッド）", "ヘブンバーンズレッドの山脇ボンイヴァール"];
export function hbrbonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Bの魔王", classId: "hero", elementId: "dark", subElementId: "flame", hp: 264, atk: 39, spd: 37, form: "humanoid", species: "hbrbon", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#d92b3a", accent: "#a878e8", s1: ["ボンの魔王剣", 246, "dark"], d1: "魔王剣で敵1体を近距離から切り裂く。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["ボンの黒炎", 186, "flame"], d2: "黒炎で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["ボンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRSEIRA_NAMES = ["桜庭星羅", "さくらばせいら", "サクラバセイラ", "桜庭星羅（ヘブンバーンズレッド）", "ヘブンバーンズレッドの桜庭星羅", "Seira Sakuraba"];
export function hbrseiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの占い師", classId: "mage", elementId: "light", subElementId: "psycho", hp: 250, atk: 36, spd: 36, form: "humanoid", species: "hbrseira", skin: "#ffe0d0", hair: "#f49ac1", primary: "#26355e", secondary: "#f6d06b", accent: "#7cc7ff", s1: ["星羅の星屑", 240, "light"], d1: "星屑の光で敵1体を遠距離から打つ。", s2: ["星羅の占い", 0, "light"], d2: "占いの導きで味方全体のこうげきを1段階アップさせる。", ab: ["星羅の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMIKO_NAMES = ["天音巫呼", "てんねみこ", "テンネミコ", "天音巫呼（ヘブンバーンズレッド）", "ヘブンバーンズレッドの天音巫呼", "Miko Tenne"];
export function hbrmikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの魔術師", classId: "mage", elementId: "ice", subElementId: "dark", hp: 248, atk: 38, spd: 34, form: "humanoid", species: "hbrmiko", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#f6e3c0", accent: "#7cc7ff", s1: ["巫呼の妙薬", 238, "ice"], d1: "妙薬の冷気で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["巫呼の霊薬霧", 184, "ice"], d2: "霊薬の霧で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["巫呼の吸収", "与えたダメージの25%分、自分のHPを回復する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRYAYOI_NAMES = ["豊後弥生", "ぶんごやよい", "ブンゴヤヨイ", "豊後弥生（ヘブンバーンズレッド）", "ヘブンバーンズレッドの豊後弥生", "Yayoi Bungo"];
export function hbryayoiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの元気娘", classId: "hero", elementId: "wind", subElementId: "flame", hp: 258, atk: 37, spd: 42, form: "humanoid", species: "hbryayoi", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#26355e", secondary: "#d92b3a", accent: "#f49ac1", s1: ["弥生のセラフ刃", 240, "wind"], d1: "セラフ刃で敵1体を近距離から切り裂く。", s2: ["弥生の団子弾", 184, "flame"], d2: "団子弾で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["弥生の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRYUINA_NAMES = ["白河ユイナ", "しらかわゆいな", "シラカワユイナ", "白河ユイナ（ヘブンバーンズレッド）", "ヘブンバーンズレッドの白河ユイナ", "Yuina Shirakawa"];
export function hbryuinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの剣士", classId: "knight", elementId: "light", subElementId: "wind", hp: 262, atk: 39, spd: 40, form: "humanoid", species: "hbryuina", skin: "#ffe0d0", hair: "#c98a5a", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["ユイナの白刃", 246, "light"], d1: "白刃で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["ユイナのアイリス光", 186, "light"], d2: "アイリスの光で敵全体を遠距離から打つ。", ab: ["ユイナの絆", "味方全員が立っている間、こうげきが1.2倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMONAKA_NAMES = ["月城最中", "つきしろもなか", "ツキシロモナカ", "月城最中（ヘブンバーンズレッド）", "ヘブンバーンズレッドの月城最中", "Monaka Tsukishiro"];
export function hbrmonakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの突撃娘", classId: "assassin", elementId: "wind", subElementId: "flame", hp: 256, atk: 38, spd: 45, form: "humanoid", species: "hbrmonaka", skin: "#ffe0d0", hair: "#f0a8c8", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f07f2e", s1: ["最中の疾風斬り", 242, "wind"], d1: "疾風斬りで敵1体を近距離から切り裂く。", s2: ["最中の回転斬り", 186, "flame"], d2: "回転斬りで敵全体を近距離から薙ぎ払う。20%の確率で相手をやけど状態にする。", ab: ["最中の先手", "常に先手で攻撃する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMIYA_NAMES = ["桐生美也", "きりゅうみや", "キリュウミヤ", "桐生美也（ヘブンバーンズレッド）", "ヘブンバーンズレッドの桐生美也", "Miya Kiryu"];
export function hbrmiyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの狐面", classId: "assassin", elementId: "dark", subElementId: "leaf", hp: 254, atk: 37, spd: 39, form: "humanoid", species: "hbrmiya", skin: "#ffe0d0", hair: "#d8a878", primary: "#26355e", secondary: "#d92b3a", accent: "#f49ac1", s1: ["美也の狐火", 238, "flame"], d1: "狐火で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。", s2: ["美也の木の葉舞い", 184, "leaf"], d2: "木の葉舞いで敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["美也の悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRCHIE_NAMES = ["菅原千恵", "すがわらちえ", "スガワラチエ", "菅原千恵（ヘブンバーンズレッド）", "ヘブンバーンズレッドの菅原千恵", "Chie Sugawara"];
export function hbrchieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Dの純心", classId: "priest", elementId: "light", subElementId: "wind", hp: 250, atk: 35, spd: 41, form: "humanoid", species: "hbrchie", skin: "#ffe0d0", hair: "#e8d8f8", primary: "#7cc7ff", secondary: "#ffffff", accent: "#f49ac1", s1: ["千恵の機械翼", 234, "wind"], d1: "機械翼の風で敵1体を遠距離から打つ。", s2: ["千恵の手当て", 178, "light"], d2: "手当てで味方1体のHPを回復する。", ab: ["千恵の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRHISAME_NAMES = ["小笠原緋雨", "おがさわらひさめ", "オガサワラヒサメ", "小笠原緋雨（ヘブンバーンズレッド）", "ヘブンバーンズレッドの小笠原緋雨", "Hisame Ogasawara"];
export function hbrhisameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Dの剣士", classId: "swordsman", elementId: "flame", subElementId: "ice", hp: 256, atk: 38, spd: 40, form: "humanoid", species: "hbrhisame", skin: "#ffe0d0", hair: "#f8c8d8", primary: "#8a2a3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["緋雨の紅刃", 244, "flame"], d1: "紅刃で敵1体を近距離から切り裂く。20%の確率で相手をやけど状態にする。", s2: ["緋雨の雪華", 184, "ice"], d2: "雪華で敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", ab: ["緋雨の執念", "ダメージを受けるたび、こうげきが1段階アップする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRSATOMI_NAMES = ["蔵里見", "くらさとみ", "クラサトミ", "蔵里見（ヘブンバーンズレッド）", "ヘブンバーンズレッドの蔵里見", "Satomi Kura"];
export function hbrsatomiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Dの豊穣", classId: "priest", elementId: "leaf", subElementId: "light", hp: 258, atk: 36, spd: 35, form: "humanoid", species: "hbrsatomi", skin: "#ffe0d0", hair: "#a878d8", primary: "#ffffff", secondary: "#f6d06b", accent: "#3ecf5a", s1: ["里見の黄金剣", 240, "light"], d1: "黄金剣で敵1体を近距離から切り裂く。", s2: ["里見の実りの祈り", 158, "leaf"], d2: "実りの祈りで味方全体のHPを回復する。", ab: ["里見の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMISATO_NAMES = ["二階堂三郷", "にかいどうみさと", "ニカイドウミサト", "二階堂三郷（ヘブンバーンズレッド）", "ヘブンバーンズレッドの二階堂三郷", "Misato Nikaido"];
export function hbrmisatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Dの棋士", classId: "mage", elementId: "psycho", subElementId: "earth", hp: 252, atk: 37, spd: 36, form: "humanoid", species: "hbrmisato", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#26355e", accent: "#f6d06b", s1: ["三郷の将棋読み", 238, "psycho"], d1: "将棋読みの圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["三郷の駒捌き", 184, "earth"], d2: "駒捌きで敵全体を遠距離から打つ。", ab: ["三郷の急所", "急所を突く勘でクリティカル率が30%になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRIROHA_NAMES = ["石井色葉", "いしいいろは", "イシイイロハ", "石井色葉（ヘブンバーンズレッド）", "ヘブンバーンズレッドの石井色葉", "Iroha Ishii"];
export function hbrirohaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Dの自由人", classId: "assassin", elementId: "thunder", subElementId: "wind", hp: 254, atk: 37, spd: 44, form: "humanoid", species: "hbriroha", skin: "#ffe0d0", hair: "#8a5ad8", primary: "#7cc7ff", secondary: "#f49ac1", accent: "#f6d06b", s1: ["色葉のセラフ剣", 242, "thunder"], d1: "セラフ剣で敵1体を近距離から切り裂く。20%の確率で相手を麻痺状態にする。", s2: ["色葉の彩り弾", 186, "wind"], d2: "彩り弾で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["色葉の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRFUBUKI_NAMES = ["命吹雪", "いのちふぶき", "イノチフブキ", "命吹雪（ヘブンバーンズレッド）", "ヘブンバーンズレッドの命吹雪", "Fubuki Inochi"];
export function hbrfubukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Dの暴れん坊", classId: "hero", elementId: "dark", subElementId: "flame", hp: 266, atk: 40, spd: 38, form: "humanoid", species: "hbrfubuki", skin: "#ffe0d0", hair: "#3a2a3a", primary: "#23232e", secondary: "#d92b3a", accent: "#f49ac1", s1: ["吹雪の鋸剣", 248, "dark"], d1: "鋸剣で敵1体を近距離から叩き斬る。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["吹雪の毒霧", 186, "dark"], d2: "毒霧で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["吹雪の執念", "ダメージを受けるたび、こうげきが1段階アップする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRRISA_NAMES = ["室伏理沙", "むろふしりさ", "ムロフシリサ", "室伏理沙（ヘブンバーンズレッド）", "ヘブンバーンズレッドの室伏理沙", "Risa Murofushi"];
export function hbrrisaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Eの母性", classId: "priest", elementId: "lovely", subElementId: "light", hp: 260, atk: 35, spd: 34, form: "humanoid", species: "hbrrisa", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#a878d8", secondary: "#ffffff", accent: "#7cc7ff", s1: ["理沙のセラフ杖", 234, "light"], d1: "セラフ杖の光で敵1体を遠距離から打つ。", s2: ["理沙のお弁当", 176, "lovely"], d2: "お弁当で味方1体のHPを回復する。", ab: ["理沙の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRAKARI_NAMES = ["伊達朱里", "だてあかり", "ダテアカリ", "伊達朱里（ヘブンバーンズレッド）", "ヘブンバーンズレッドの伊達朱里", "Akari Date"];
export function hbrakariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Eの華", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 256, atk: 38, spd: 41, form: "humanoid", species: "hbrakari", skin: "#ffe0d0", hair: "#a878e8", primary: "#8a2a5a", secondary: "#f49ac1", accent: "#f6d06b", s1: ["朱里の花吹雪", 240, "flame"], d1: "花吹雪で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。", s2: ["朱里の祭囃子", 186, "lovely"], d2: "祭囃子で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["朱里の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRAINA_NAMES = ["瑞原あいな", "みずはらあいな", "ミズハラアイナ", "瑞原あいな（ヘブンバーンズレッド）", "ヘブンバーンズレッドの瑞原あいな", "Aina Mizuhara"];
export function hbrainaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Eの海賊", classId: "knight", elementId: "water", subElementId: "dark", hp: 260, atk: 39, spd: 37, form: "humanoid", species: "hbraina", skin: "#ffe0d0", hair: "#f49ac1", primary: "#23232e", secondary: "#ffffff", accent: "#f6d06b", s1: ["あいなの海賊剣", 244, "water"], d1: "海賊剣で敵1体を近距離から切り裂く。", s2: ["あいなの大砲", 188, "flame"], d2: "大砲で敵全体を遠距離から撃つ。20%の確率で相手をやけど状態にする。", ab: ["あいなの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRKANATA_NAMES = ["丸山奏多", "まるやまかなた", "マルヤマカナタ", "丸山奏多（ヘブンバーンズレッド）", "ヘブンバーンズレッドの丸山奏多", "Kanata Maruyama"];
export function hbrkanataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Eの棋士", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 252, atk: 37, spd: 39, form: "humanoid", species: "hbrkanata", skin: "#ffe0d0", hair: "#f6d06b", primary: "#5a6a8a", secondary: "#ffffff", accent: "#d92b3a", s1: ["奏多のチェス読み", 238, "psycho"], d1: "チェス読みの圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["奏多の号令", 0, "metal"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["奏多の絆", "味方全員が立っている間、こうげきが1.2倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMION_NAMES = ["柳美音", "やなぎみおん", "ヤナギミオン", "柳美音（ヘブンバーンズレッド）", "ヘブンバーンズレッドの柳美音", "Mion Yanagi"];
export function hbrmionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Eの記録係", classId: "mage", elementId: "light", subElementId: "wind", hp: 250, atk: 35, spd: 38, form: "humanoid", species: "hbrmion", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#7cc7ff", secondary: "#ffffff", accent: "#d92b3a", s1: ["美音のカメラ閃光", 236, "light"], d1: "カメラ閃光で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["美音の手当て", 178, "wind"], d2: "手当てで味方1体のHPを回復する。", ab: ["美音の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const BATCH60_CARDS: [string[], (name: string) => GeneratedCard][] = [[HBRSEIKA_NAMES, hbrseikaCard], [HBRKOZUE_NAMES, hbrkozueCard], [HBRBON_NAMES, hbrbonCard], [HBRSEIRA_NAMES, hbrseiraCard], [HBRMIKO_NAMES, hbrmikoCard], [HBRYAYOI_NAMES, hbryayoiCard], [HBRYUINA_NAMES, hbryuinaCard], [HBRMONAKA_NAMES, hbrmonakaCard], [HBRMIYA_NAMES, hbrmiyaCard], [HBRCHIE_NAMES, hbrchieCard], [HBRHISAME_NAMES, hbrhisameCard], [HBRSATOMI_NAMES, hbrsatomiCard], [HBRMISATO_NAMES, hbrmisatoCard], [HBRIROHA_NAMES, hbrirohaCard], [HBRFUBUKI_NAMES, hbrfubukiCard], [HBRRISA_NAMES, hbrrisaCard], [HBRAKARI_NAMES, hbrakariCard], [HBRAINA_NAMES, hbrainaCard], [HBRKANATA_NAMES, hbrkanataCard], [HBRMION_NAMES, hbrmionCard]];
export function batch60Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH60_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
