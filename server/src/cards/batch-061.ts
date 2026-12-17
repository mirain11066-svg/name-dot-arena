// @ts-nocheck
// バッチ61: ヘブンバーンズレッド残り13枚＋妖怪ウォッチぷにぷに先頭7枚
// カードデータ（作品別ファイル。旧 generate.ts L16189-L16895）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ61: ヘブンバーンズレッド残り13枚＋妖怪ウォッチぷにぷに先頭7枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可（別名は
// ALIAS_CANONICAL にも登録し正規名へ寄せる）。各キャラ
// 画像を1人ずつ調べ、生成ドット絵20枚（背景あり・顔可視）
// を sprite.tsx FULL_CARD_ART に所有。ヘブンバーンズ
// レッド勢は「セラフの共鳴」（battle.tsx hbrSeraphMult、
// HP半分以下で与ダメージ+12%）、ぷにぷに勢は新ギミック
// 「ぷにのふくらみ」（battle.tsx puniFukuramiMult、
// HPが半分より多い間与ダメージ+10%）。
export const HBRLI_NAMES = ["李映夏", "りーいんしあ", "リーインシア", "りいんしあ", "李映夏（ヘブンバーンズレッド）", "ヘブンバーンズレッドの李映夏", "Li Yingxia"];
export function hbrliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Xの策士", classId: "mage", elementId: "light", subElementId: "psycho", hp: 252, atk: 36, spd: 38, form: "humanoid", species: "hbrli", skin: "#ffe0d0", hair: "#3a3a8a", primary: "#26355e", secondary: "#d92b3a", accent: "#f49ac1", s1: ["映夏のセラフ杖", 238, "light"], d1: "セラフ杖の光で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["映夏の号令", 0, "light"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["映夏の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRIRENE_NAMES = ["アイリーン・レドメイン", "あいりーんれどめいん", "アイリーンレドメイン", "アイリーン・レドメイン（ヘブンバーンズレッド）", "ヘブンバーンズレッドのアイリーン・レドメイン", "Irene Redmayne"];
export function hbrireneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Xの名探偵", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 254, atk: 37, spd: 44, form: "humanoid", species: "hbrirene", skin: "#ffe0d0", hair: "#f6d06b", primary: "#26355e", secondary: "#d92b3a", accent: "#23232e", s1: ["アイリーンの推理刃", 242, "dark"], d1: "推理刃で敵1体を近距離から切り裂く。20%の確率で相手を恐怖状態にする。", s2: ["アイリーンの解析", 0, "psycho"], d2: "解析の圧で敵全体のすばやさを1段階低下させる。", ab: ["アイリーンの急所", "急所を突く勘でクリティカル率が30%になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRVRITIKA_NAMES = ["ヴリティカ・バラクリシュナン", "ゔりてぃかばらくりしゅなん", "ヴリティカバラクリシュナン", "ヴリティカ・バラクリシュナン（ヘブンバーンズレッド）", "ヘブンバーンズレッドのヴリティカ・バラクリシュナン", "Vritika Balakrishnan"];
export function hbrvritikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Xの踊り子", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 250, atk: 36, spd: 42, form: "humanoid", species: "hbrvritika", skin: "#ffe0d0", hair: "#c98a5a", primary: "#26355e", secondary: "#ffffff", accent: "#a878e8", s1: ["ヴリティカの舞踏", 238, "wind"], d1: "舞踏の風で敵1体を遠距離から打つ。", s2: ["ヴリティカの鈴の舞", 184, "lovely"], d2: "鈴の舞で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["ヴリティカの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMARIA_NAMES = ["マリア・デ・アンジェリス", "まりあ・で・あんじぇりす", "マリアデアンジェリス", "まりあであんじぇりす", "マリア・デ・アンジェリス（ヘブンバーンズレッド）", "ヘブンバーンズレッドのマリア・デ・アンジェリス", "Maria de Angelis"];
export function hbrmariaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Xの修道女", classId: "priest", elementId: "light", subElementId: "flame", hp: 258, atk: 35, spd: 34, form: "humanoid", species: "hbrmaria", skin: "#ffe0d0", hair: "#f49ac1", primary: "#d92b3a", secondary: "#23232e", accent: "#f6d06b", s1: ["マリアのセラフ杖", 234, "light"], d1: "セラフ杖の光で敵1体を遠距離から打つ。", s2: ["マリアの手当て", 178, "light"], d2: "手当てで味方1体のHPを回復する。", ab: ["マリアの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRCHARLOTTA_NAMES = ["シャルロッタ・スコポフスカヤ", "しゃるろったすこぽふすかや", "シャルロッタスコポフスカヤ", "シャルロッタ・スコポフスカヤ（ヘブンバーンズレッド）", "ヘブンバーンズレッドのシャルロッタ・スコポフスカヤ", "Charlotta Skopovskaya"];
export function hbrcharlottaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Xの給仕", classId: "priest", elementId: "lovely", subElementId: "light", hp: 256, atk: 35, spd: 36, form: "humanoid", species: "hbrcharlotta", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#3ecf5a", accent: "#d92b3a", s1: ["シャルロッタの晩餐", 236, "lovely"], d1: "晩餐の香りで敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["シャルロッタのもてなし", 158, "lovely"], d2: "もてなしで味方全体のHPを回復する。", ab: ["シャルロッタの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRCAROL_NAMES = ["キャロル・リーパー", "きゃろるりーぱー", "キャロルリーパー", "キャロル・リーパー（ヘブンバーンズレッド）", "ヘブンバーンズレッドのキャロル・リーパー", "Carol Reaper"];
export function hbrcarolCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Xのヒーロー", classId: "hero", elementId: "brave", subElementId: "flame", hp: 262, atk: 39, spd: 40, form: "humanoid", species: "hbrcarol", skin: "#ffe0d0", hair: "#f6d06b", primary: "#26355e", secondary: "#d92b3a", accent: "#ffffff", s1: ["キャロルのセラフ鎌", 246, "brave"], d1: "セラフ鎌で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["キャロルの星条弾", 186, "flame"], d2: "星条弾で敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["キャロルの絆", "味方全員が立っている間、こうげきが1.2倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRCHIRORU_NAMES = ["松岡チロル", "まつおかちろる", "マツオカチロル", "松岡チロル（ヘブンバーンズレッド）", "ヘブンバーンズレッドの松岡チロル", "Chiroru Matsuoka"];
export function hbrchiroruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Fの読書家", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 250, atk: 36, spd: 39, form: "humanoid", species: "hbrchiroru", skin: "#ffe0d0", hair: "#f49ac1", primary: "#26355e", secondary: "#23232e", accent: "#d92b3a", s1: ["チロルの魔導書", 238, "psycho"], d1: "魔導書の圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["チロルの風の頁", 184, "wind"], d2: "風の頁で敵全体を遠距離から打つ。", ab: ["チロルの急所", "急所を突く勘でクリティカル率が30%になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRSHIKI_NAMES = ["華村詩紀", "はなむらしき", "ハナムラシキ", "華村詩紀（ヘブンバーンズレッド）", "ヘブンバーンズレッドの華村詩紀", "Shiki Hanamura"];
export function hbrshikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Fの指揮者", classId: "mage", elementId: "light", subElementId: "wind", hp: 248, atk: 35, spd: 37, form: "humanoid", species: "hbrshiki", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#ffffff", secondary: "#5a5a72", accent: "#f6d06b", s1: ["詩紀の指揮棒", 232, "light"], d1: "指揮棒の光で敵1体を遠距離から打つ。", s2: ["詩紀の合奏", 0, "light"], d2: "合奏の導きで味方全体のこうげきを1段階アップさせる。", ab: ["詩紀の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMARI_NAMES = ["佐月マリ", "さつきまり", "サツキマリ", "佐月マリ（ヘブンバーンズレッド）", "ヘブンバーンズレッドの佐月マリ", "Mari Satsuki"];
export function hbrmariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの軍師", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 254, atk: 37, spd: 35, form: "humanoid", species: "hbrmari", skin: "#ffe0d0", hair: "#3a2a5a", primary: "#23232e", secondary: "#a878e8", accent: "#d92b3a", s1: ["マリの闇の策", 240, "dark"], d1: "闇の策で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["マリの手当て", 176, "psycho"], d2: "手当てで味方1体のHPを回復する。", ab: ["マリの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRMAKI_NAMES = ["黒沢真希", "くろさわまき", "クロサワマキ", "黒沢真希（ヘブンバーンズレッド）", "ヘブンバーンズレッドの黒沢真希", "Maki Kurosawa"];
export function hbrmakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Fの暴走娘", classId: "hero", elementId: "thunder", subElementId: "flame", hp: 260, atk: 38, spd: 45, form: "humanoid", species: "hbrmaki", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#f4c92f", secondary: "#23232e", accent: "#a878e8", s1: ["真希のバイク突進", 244, "thunder"], d1: "バイク突進で敵1体を近距離から轢く。20%の確率で相手を麻痺状態にする。", s2: ["真希の回転斬り", 186, "flame"], d2: "回転斬りで敵全体を近距離から薙ぎ払う。20%の確率で相手をやけど状態にする。", ab: ["真希の先手", "常に先手で攻撃する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRINORI_NAMES = ["夏目祈", "なつめいのり", "ナツメイノリ", "夏目祈（ヘブンバーンズレッド）", "ヘブンバーンズレッドの夏目祈", "Inori Natsume"];
export function hbrinoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Fの剣士", classId: "swordsman", elementId: "wind", subElementId: "dark", hp: 258, atk: 39, spd: 41, form: "humanoid", species: "hbrinori", skin: "#ffe0d0", hair: "#23232e", primary: "#3a2a5a", secondary: "#d92b3a", accent: "#a878e8", s1: ["祈のセラフ刀", 246, "wind"], d1: "セラフ刀で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["祈の桜吹雪", 186, "dark"], d2: "桜吹雪で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["祈の執念", "ダメージを受けるたび、こうげきが1段階アップする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRADELHEID_NAMES = ["神崎アーデルハイド", "かんざきあーでるはいど", "カンザキアーデルハイド", "神崎アーデルハイド（ヘブンバーンズレッド）", "ヘブンバーンズレッドの神崎アーデルハイド", "Adelheid Kanzaki"];
export function hbradelheidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "31Cの忍者", classId: "assassin", elementId: "flame", subElementId: "wind", hp: 256, atk: 38, spd: 46, form: "humanoid", species: "hbradelheid", skin: "#ffe0d0", hair: "#f6d06b", primary: "#23232e", secondary: "#a878e8", accent: "#d92b3a", s1: ["アーデルハイドの炎刀", 242, "flame"], d1: "炎刀で敵1体を近距離から切り裂く。20%の確率で相手をやけど状態にする。", s2: ["アーデルハイドの手裏剣", 184, "wind"], d2: "手裏剣で敵全体を遠距離から打つ。", ab: ["アーデルハイドの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HBRNANAMI_NAMES = ["七瀬七海", "ななせななみ", "ナナセナナミ", "七瀬七海（ヘブンバーンズレッド）", "ヘブンバーンズレッドの七瀬七海", "Nanami Nanase"];
export function hbrnanamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "司令部の歌姫", classId: "priest", elementId: "light", subElementId: "lovely", hp: 252, atk: 35, spd: 38, form: "humanoid", species: "hbrnanami", skin: "#ffe0d0", hair: "#f6d06b", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f49ac1", s1: ["七海の歌声", 236, "light"], d1: "歌声の光で敵1体を遠距離から打つ。", s2: ["七海の手当て", 178, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["七海の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。セラフの共鳴：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const PUNIGAMI_NAMES = ["ぷに神", "ぷにがみ", "プニガミ", "ぷに神（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにのぷに神", "Puni-gami"];
export function punigamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぷにぷにの神様", classId: "monster", elementId: "lovely", subElementId: "light", hp: 272, atk: 37, spd: 30, form: "slime", species: "punigami", skin: "#ffd7ec", hair: "#ffd7ec", primary: "#ffd7ec", secondary: "#ffffff", accent: "#f4c92f", s1: ["ぷに神の祝福", 240, "lovely"], d1: "祝福の光で敵1体を遠距離から打つ。", s2: ["ぷに神の恵み", 158, "light"], d2: "恵みの光で味方全体のHPを回復する。", ab: ["ぷに神の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const PUNIGAMIIWAI_NAMES = ["ぷに神・祝", "ぷにがみいわい", "プニガミイワイ", "ぷに神祝", "ぷにがみ・いわい", "ぷに神・祝（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにのぷに神・祝", "Puni-gami Iwai"];
export function punigamiiwaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "祝福のぷに神", classId: "monster", elementId: "lovely", subElementId: "flame", hp: 268, atk: 36, spd: 34, form: "slime", species: "punigamiiwai", skin: "#ffb7d5", hair: "#ffb7d5", primary: "#ffb7d5", secondary: "#d92b3a", accent: "#f4c92f", s1: ["祝いのぷに弾", 238, "flame"], d1: "祝いのぷに弾で敵1体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", s2: ["祝いの紙吹雪", 186, "lovely"], d2: "紙吹雪で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["祝いの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const PUNIGAMITENSHIN_NAMES = ["ぷに神（天真式）", "ぷにがみてんしんしき", "プニガミテンシンシキ", "ぷに神天真式", "ぷに神(天真式)", "ぷに神（天真式）（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにのぷに神（天真式）", "Puni-gami Tenshin-shiki"];
export function punigamitenshinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぷに神の真の姿", classId: "hero", elementId: "light", subElementId: "lovely", hp: 282, atk: 39, spd: 40, form: "humanoid", species: "punigamitenshin", skin: "#ffe0d0", hair: "#f49ac1", primary: "#ffffff", secondary: "#f49ac1", accent: "#f4c92f", s1: ["ぷに神の天恵", 248, "light"], d1: "天恵の光で敵1体を遠距離から打つ。使用後は1ターン休む。", s2: ["天真の光", 186, "lovely"], d2: "天真の光で敵全体を遠距離から打つ。", ab: ["天真の絆", "味方全員が立っている間、こうげきが1.2倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const PUNINANDA_NAMES = ["ぷに難陀竜王", "ぷになんだりゅうおう", "プニナンダリュウオウ", "ぷに難陀竜王（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにのぷに難陀竜王", "Puni Nandaryuou"];
export function puninandaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜宮のぷに竜王", classId: "monster", elementId: "dragon", subElementId: "water", hp: 276, atk: 40, spd: 36, form: "beast", species: "puninanda", skin: "#ffd7ec", hair: "#e84a7a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["難陀竜王の爪", 246, "dragon"], d1: "竜王の爪で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["難陀竜王の大波", 188, "water"], d2: "大波で敵全体を遠距離から押し流す。", ab: ["難陀竜王の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const YAMIRINNE_NAMES = ["闇輪廻", "やみりんね", "ヤミリンネ", "闇輪廻（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの闇輪廻", "Yami Rinne"];
export function yamirinneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の輪廻", classId: "mage", elementId: "dark", subElementId: "horror", hp: 274, atk: 39, spd: 37, form: "humanoid", species: "yamirinne", skin: "#ffffff", hair: "#e84a7a", primary: "#3a2a5a", secondary: "#2e8a7a", accent: "#d92b3a", s1: ["闇輪廻の呪輪", 244, "dark"], d1: "呪輪で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["闇輪廻の毒霧", 186, "horror"], d2: "毒霧で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["闇輪廻の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const HAOURINNE_NAMES = ["覇王輪廻", "はおうりんね", "ハオウリンネ", "覇王輪廻（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの覇王輪廻", "Haou Rinne"];
export function haourinneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "輪廻の覇王", classId: "hero", elementId: "dark", subElementId: "light", hp: 284, atk: 40, spd: 35, form: "humanoid", species: "haourinne", skin: "#b8e8e0", hair: "#e84a7a", primary: "#23232e", secondary: "#f4c92f", accent: "#2e8a7a", s1: ["覇王輪廻の裁き", 248, "dark"], d1: "裁きの一撃で敵1体を近距離から切り裂く。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["覇王輪廻の号令", 0, "light"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["覇王輪廻の執念", "ダメージを受けるたび、こうげきが1段階アップする。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const BOUSOUAMATERASU_NAMES = ["暴走アマテラス", "ぼうそうあまてらす", "ボウソウアマテラス", "暴走アマテラス（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの暴走アマテラス", "Bousou Amaterasu"];
export function bousouamaterasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴走する太陽神", classId: "hero", elementId: "flame", subElementId: "light", hp: 280, atk: 40, spd: 42, form: "humanoid", species: "bousouamaterasu", skin: "#ffe0d0", hair: "#8ae83a", primary: "#5a2a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["暴走アマテラスの太陽", 248, "flame"], d1: "暴走した太陽の炎で敵1体を遠距離から焼く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["暴走アマテラスの閃光", 188, "light"], d2: "閃光で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["暴走アマテラスの吸収", "与えたダメージの25%分、自分のHPを回復する。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const BATCH61_CARDS: [string[], (name: string) => GeneratedCard][] = [[HBRLI_NAMES, hbrliCard], [HBRIRENE_NAMES, hbrireneCard], [HBRVRITIKA_NAMES, hbrvritikaCard], [HBRMARIA_NAMES, hbrmariaCard], [HBRCHARLOTTA_NAMES, hbrcharlottaCard], [HBRCAROL_NAMES, hbrcarolCard], [HBRCHIRORU_NAMES, hbrchiroruCard], [HBRSHIKI_NAMES, hbrshikiCard], [HBRMARI_NAMES, hbrmariCard], [HBRMAKI_NAMES, hbrmakiCard], [HBRINORI_NAMES, hbrinoriCard], [HBRADELHEID_NAMES, hbradelheidCard], [HBRNANAMI_NAMES, hbrnanamiCard], [PUNIGAMI_NAMES, punigamiCard], [PUNIGAMIIWAI_NAMES, punigamiiwaiCard], [PUNIGAMITENSHIN_NAMES, punigamitenshinCard], [PUNINANDA_NAMES, puninandaCard], [YAMIRINNE_NAMES, yamirinneCard], [HAOURINNE_NAMES, haourinneCard], [BOUSOUAMATERASU_NAMES, bousouamaterasuCard]];
export function batch61Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH61_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const GETTENHIME_NAMES = ["月天姫ツクヨミ", "げってんひめつくよみ", "ゲッテンヒメツクヨミ", "月天姫ツクヨミ（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの月天姫ツクヨミ", "Gettenhime Tsukuyomi"];
export function gettenhimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月天の姫", classId: "mage", elementId: "light", subElementId: "psycho", hp: 262, atk: 36, spd: 38, form: "humanoid", species: "gettenhime", skin: "#ffe0d0", hair: "#3a6ad0", primary: "#7cc7ff", secondary: "#a878e8", accent: "#f4c92f", s1: ["月天姫の月光", 242, "light"], d1: "月光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["月天姫の恵み", 158, "light"], d2: "恵みの光で味方全体のHPを回復する。", ab: ["月天姫の加護", "ターン終了時、味方全体のHPが最大HPの5%回復する。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const ORIHIMETSUKUYOMI_NAMES = ["織姫ツクヨミ", "おりひめつくよみ", "オリヒメツクヨミ", "織姫ツクヨミ（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの織姫ツクヨミ", "Orihime Tsukuyomi"];
export function orihimetsukuyomiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天の川の織姫", classId: "mage", elementId: "psycho", subElementId: "light", hp: 258, atk: 35, spd: 40, form: "humanoid", species: "orihimetsukuyomi", skin: "#ffe0d0", hair: "#26355e", primary: "#3a2a8a", secondary: "#f49ac1", accent: "#f4c92f", s1: ["織姫の星糸", 238, "psycho"], d1: "星糸で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["織姫の天の川", 184, "light"], d2: "天の川の光で敵全体を遠距離から打つ。", ab: ["織姫の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const HANASAKAMARU_NAMES = ["花さか丸", "はなさかまる", "ハナサカマル", "花さか丸（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの花さか丸", "Hanasakamaru"];
export function hanasakamaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花咲かせの少年", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 254, atk: 35, spd: 42, form: "humanoid", species: "hanasakamaru", skin: "#ffe0d0", hair: "#f49ac1", primary: "#3ecf5a", secondary: "#d92b3a", accent: "#ffb7d5", s1: ["花さか丸の花枝", 236, "lovely"], d1: "花枝で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["花さか丸の桜吹雪", 184, "wind"], d2: "桜吹雪で敵全体を遠距離から打つ。", ab: ["花さか丸の先手", "常に先手で攻撃する。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const PUNIKUROONI_NAMES = ["ぷに黒鬼", "ぷにくろおに", "プニクロオニ", "ぷに黒鬼（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにのぷに黒鬼", "Puni Kuro Oni"];
export function punikurooniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぷにっと黒鬼", classId: "monster", elementId: "dark", subElementId: "flame", hp: 276, atk: 40, spd: 30, form: "beast", species: "punikurooni", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ぷに黒鬼の金棒", 246, "dark"], d1: "金棒で敵1体を近距離から叩きつける。使用後は1ターン休む。", s2: ["ぷに黒鬼の火の玉", 186, "flame"], d2: "火の玉で敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["ぷに黒鬼の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const PUNITSUBAKIHIME_NAMES = ["ぷに椿姫", "ぷにつばきひめ", "プニツバキヒメ", "ぷに椿姫（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにのぷに椿姫", "Puni Tsubakihime"];
export function punitsubakihimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぷにっと椿姫", classId: "mage", elementId: "lovely", subElementId: "flame", hp: 256, atk: 35, spd: 36, form: "humanoid", species: "punitsubakihime", skin: "#ffe0d0", hair: "#f49ac1", primary: "#d92b3a", secondary: "#f4c92f", accent: "#3ecf5a", s1: ["ぷに椿姫の椿弾", 238, "lovely"], d1: "椿弾で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ぷに椿姫の手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["ぷに椿姫の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const PUNIKAACHAN_NAMES = ["ぷに母ちゃん", "ぷにかあちゃん", "プニカアチャン", "ぷに母ちゃん（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにのぷに母ちゃん", "Puni Kaachan"];
export function punikaachanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぷにっと母ちゃん", classId: "priest", elementId: "lovely", subElementId: "light", hp: 268, atk: 34, spd: 28, form: "slime", species: "punikaachan", skin: "#f6d06b", hair: "#f6d06b", primary: "#f6d06b", secondary: "#ffffff", accent: "#f49ac1", s1: ["ぷに母ちゃんのおにぎり", 0, "lovely"], d1: "おにぎりの力で味方全体のこうげきを1段階アップさせる。", s2: ["ぷに母ちゃんの恵み", 158, "light"], d2: "恵みの光で味方全体のHPを回復する。", ab: ["ぷに母ちゃんの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const KAPPACHAN_NAMES = ["河童ちゃん", "かっぱちゃん", "カッパチャン", "河童ちゃん（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの河童ちゃん", "Kappa-chan"];
export function kappachanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水辺の河童娘", classId: "monster", elementId: "water", subElementId: "wind", hp: 252, atk: 35, spd: 44, form: "humanoid", species: "kappachan", skin: "#ffe0d0", hair: "#3ecf5a", primary: "#3ecf5a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["河童ちゃんの水鉄砲", 236, "water"], d1: "水鉄砲で敵1体を遠距離から打つ。", s2: ["河童ちゃんの渦潮", 184, "wind"], d2: "渦潮で敵全体を遠距離から巻き込む。命中すると敵のすばやさ段階が1下がる。", ab: ["河童ちゃんの急所", "急所を突く勘でクリティカル率が30%になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const MAJINBANBARAYA_NAMES = ["魔人バンバラヤー", "まじんばんばらやー", "マジンバンバラヤー", "魔人バンバラヤー（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの魔人バンバラヤー", "Majin Banbaraya"];
export function majinbanbarayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "六腕の魔人", classId: "monster", elementId: "dark", subElementId: "horror", hp: 278, atk: 40, spd: 34, form: "humanoid", species: "majinbanbaraya", skin: "#d92b3a", hair: "#23232e", primary: "#d92b3a", secondary: "#3a2a5a", accent: "#a878e8", s1: ["魔人バンバラヤーの六腕魔弾", 248, "dark"], d1: "六腕の魔弾で敵1体を遠距離から打つ。使用後は1ターン休む。", s2: ["魔人バンバラヤーの毒霧", 186, "horror"], d2: "毒霧で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["魔人バンバラヤーの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const SEIREIBANBARAYA_NAMES = ["聖霊バンバラヤー", "せいれいばんばらやー", "セイレイバンバラヤー", "聖霊バンバラヤー（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの聖霊バンバラヤー", "Seirei Banbaraya"];
export function seireibanbarayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "聖なる霊", classId: "priest", elementId: "light", subElementId: "lovely", hp: 260, atk: 35, spd: 38, form: "slime", species: "seireibanbaraya", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["聖霊バンバラヤーの聖光", 240, "light"], d1: "聖光で敵1体を遠距離から打つ。", s2: ["聖霊バンバラヤーの祝福", 158, "lovely"], d2: "祝福の光で味方全体のHPを回復する。", ab: ["聖霊バンバラヤーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const JASHINKACHIKACHI_NAMES = ["邪神カチカチ", "じゃしんかちかち", "ジャシンカチカチ", "邪神カチカチ（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの邪神カチカチ", "Jashin Kachikachi"];
export function jashinkachikachiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "邪なる神", classId: "mage", elementId: "horror", subElementId: "dark", hp: 270, atk: 39, spd: 39, form: "humanoid", species: "jashinkachikachi", skin: "#ffe0d0", hair: "#e84a7a", primary: "#23232e", secondary: "#a878e8", accent: "#d92b3a", s1: ["邪神カチカチの骸弓", 244, "horror"], d1: "骸弓で敵1体を遠距離から射る。20%の確率で相手を恐怖状態にする。", s2: ["邪神カチカチの呪霧", 186, "dark"], d2: "呪霧で敵全体を遠距離から包む。20%の確率で相手を封印状態にする。", ab: ["邪神カチカチの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const ONIOUKIRASEN_NAMES = ["鬼王・羅仙", "きおうらせん", "キオウラセン", "鬼王羅仙", "きおう・らせん", "鬼王・羅仙（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの鬼王・羅仙", "Oniou Rasen"];
export function onioukirasenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼の王", classId: "hero", elementId: "dark", subElementId: "battle", hp: 284, atk: 40, spd: 33, form: "humanoid", species: "onioukirasen", skin: "#5a4a8a", hair: "#23232e", primary: "#23232e", secondary: "#a878e8", accent: "#f4c92f", s1: ["鬼王・羅仙の槍", 248, "battle"], d1: "槍で敵1体を近距離から貫く。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["鬼王・羅仙の号令", 0, "dark"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["鬼王・羅仙の執念", "ダメージを受けるたび、こうげきが1段階アップする。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const YAMIENMA_NAMES = ["闇エンマ", "やみえんま", "ヤミエンマ", "闇エンマ（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの闇エンマ", "Yami Enma"];
export function yamienmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇のエンマ", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 272, atk: 38, spd: 41, form: "humanoid", species: "yamienma", skin: "#ffe0d0", hair: "#3a6ad0", primary: "#ffffff", secondary: "#23232e", accent: "#a878e8", s1: ["闇エンマの闇玉", 244, "dark"], d1: "闇玉で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["闇エンマの闇波", 186, "psycho"], d2: "闇波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["闇エンマの吸収", "与えたダメージの25%分、自分のHPを回復する。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const YASHAENMA_NAMES = ["夜叉エンマ", "やしゃえんま", "ヤシャエンマ", "夜叉エンマ（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの夜叉エンマ", "Yasha Enma"];
export function yashaenmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜叉のエンマ", classId: "hero", elementId: "flame", subElementId: "dark", hp: 278, atk: 40, spd: 37, form: "humanoid", species: "yashaenma", skin: "#d92b3a", hair: "#3a6ad0", primary: "#d92b3a", secondary: "#f4c92f", accent: "#a878e8", s1: ["夜叉エンマの炎拳", 246, "flame"], d1: "炎拳で敵1体を近距離から殴る。20%の確率で相手をやけど状態にする。", s2: ["夜叉エンマの紫炎", 186, "dark"], d2: "紫炎で敵全体を遠距離から焼く。", ab: ["夜叉エンマの絆", "味方全員が立っている間、こうげきが1.2倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const HAOUSHIEN_NAMES = ["覇王・紫炎", "はおうしえん", "ハオウシエン", "覇王紫炎", "はおう・しえん", "覇王・紫炎（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの覇王・紫炎", "Haou Shien"];
export function haoushienCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紫炎の覇王", classId: "monster", elementId: "flame", subElementId: "dark", hp: 286, atk: 40, spd: 29, form: "beast", species: "haoushien", skin: "#5a2a8a", hair: "#23232e", primary: "#5a2a8a", secondary: "#23232e", accent: "#f49ac1", s1: ["覇王・紫炎の咆哮", 248, "flame"], d1: "咆哮と爪で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["覇王・紫炎の紫炎波", 188, "dark"], d2: "紫炎波で敵全体を遠距離から焼く。20%の確率で相手を恐怖状態にする。", ab: ["覇王・紫炎の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const BOUSOUFUDOUMYOUOU_NAMES = ["暴走不動明王", "ぼうそうふどうみょうおう", "ボウソウフドウミョウオウ", "暴走不動明王（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの暴走不動明王", "Bousou Fudou Myouou"];
export function bousoufudoumyououCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴走する明王", classId: "hero", elementId: "flame", subElementId: "light", hp: 282, atk: 40, spd: 35, form: "humanoid", species: "bousoufudoumyouou", skin: "#5a3a2a", hair: "#ffffff", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["暴走不動明王の炎剣", 248, "flame"], d1: "炎剣で敵1体を近距離から切り裂く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["暴走不動明王の火炎", 188, "light"], d2: "火炎で敵全体を遠距離から焼く。20%の確率で相手を混乱状態にする。", ab: ["暴走不動明王の執念", "ダメージを受けるたび、こうげきが1段階アップする。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const FUDOUMYOUOUKAI_NAMES = ["不動明王・界", "ふどうみょうおうかい", "フドウミョウオウカイ", "不動明王界", "ふどうみょうおう・かい", "不動明王・界（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの不動明王・界", "Fudou Myouou Kai"];
export function fudoumyououkaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "界の明王", classId: "hero", elementId: "light", subElementId: "flame", hp: 280, atk: 39, spd: 36, form: "humanoid", species: "fudoumyououkai", skin: "#ffe0d0", hair: "#d92b3a", primary: "#26355e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["不動明王・界の金剣", 246, "light"], d1: "金剣で敵1体を近距離から切り裂く。", s2: ["不動明王・界の結界", 0, "flame"], d2: "結界の圧で敵全体のすばやさを1段階低下させる。", ab: ["不動明王・界の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const SOUYOKUSHOURAN_NAMES = ["蒼翼将ラン", "そうよくしょうらん", "ソウヨクショウラン", "蒼翼将ラン（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの蒼翼将ラン", "Souyokushou Ran"];
export function souyokushouranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蒼翼の将", classId: "hero", elementId: "wind", subElementId: "thunder", hp: 264, atk: 38, spd: 45, form: "beast", species: "souyokushouran", skin: "#7cc7ff", hair: "#3a6ad0", primary: "#3a6ad0", secondary: "#f4c92f", accent: "#d92b3a", s1: ["蒼翼将ランの蒼翼剣", 242, "wind"], d1: "蒼翼剣で敵1体を近距離から切り裂く。", s2: ["蒼翼将ランの雷羽", 186, "thunder"], d2: "雷羽で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["蒼翼将ランの先手", "常に先手で攻撃する。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const HEKIKAKUSHOUGYUUMA_NAMES = ["碧角将ギュウマ", "へきかくしょうぎゅうま", "ヘキカクショウギュウマ", "碧角将ギュウマ（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの碧角将ギュウマ", "Hekikakushou Gyuuma"];
export function hekikakushougyuumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "碧角の将", classId: "monster", elementId: "earth", subElementId: "wind", hp: 282, atk: 40, spd: 27, form: "beast", species: "hekikakushougyuuma", skin: "#8a8a9a", hair: "#3ecf5a", primary: "#3ecf5a", secondary: "#f4c92f", accent: "#ffffff", s1: ["碧角将ギュウマの金棒", 246, "earth"], d1: "金棒で敵1体を近距離から叩きつける。使用後は1ターン休む。", s2: ["碧角将ギュウマの地響き", 186, "earth"], d2: "地響きで敵全体を近距離から薙ぎ払う。", ab: ["碧角将ギュウマの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const KOUGASHOUKOJIN_NAMES = ["黄牙将コジン", "こうがしょうこじん", "コウガショウコジン", "黄牙将コジン（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの黄牙将コジン", "Kougashou Kojin"];
export function kougashoukojinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄牙の将", classId: "monster", elementId: "thunder", subElementId: "earth", hp: 276, atk: 39, spd: 31, form: "beast", species: "kougashoukojin", skin: "#f6d06b", hair: "#f6d06b", primary: "#f4c92f", secondary: "#5a2a8a", accent: "#ffffff", s1: ["黄牙将コジンの雷槍", 244, "thunder"], d1: "雷槍で敵1体を近距離から貫く。20%の確率で相手を麻痺状態にする。", s2: ["黄牙将コジンの砂嵐", 186, "earth"], d2: "砂嵐で敵全体を遠距離から打つ。", ab: ["黄牙将コジンの急所", "急所を突く勘でクリティカル率が30%になる。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const SHIKAKUSHOUKAICHI_NAMES = ["紫角将カイチ", "しかくしょうかいち", "シカクショウカイチ", "紫角将カイチ（妖怪ウォッチぷにぷに）", "妖怪ウォッチぷにぷにの紫角将カイチ", "Shikakushou Kaichi"];
export function shikakushoukaichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紫角の将", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 258, atk: 38, spd: 46, form: "humanoid", species: "shikakushoukaichi", skin: "#ffe0d0", hair: "#2e8a7a", primary: "#3a2a5a", secondary: "#23232e", accent: "#a878e8", s1: ["紫角将カイチの双刃", 242, "dark"], d1: "双刃で敵1体を近距離から切り裂く。20%の確率で相手を毒状態にする。", s2: ["紫角将カイチの手裏剣", 184, "wind"], d2: "手裏剣で敵全体を遠距離から打つ。", ab: ["紫角将カイチの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。ぷにのふくらみ：HPが半分より多い間、与えるダメージが10%上がる。"] });
}
export const BATCH62_CARDS: [string[], (name: string) => GeneratedCard][] = [[GETTENHIME_NAMES, gettenhimeCard], [ORIHIMETSUKUYOMI_NAMES, orihimetsukuyomiCard], [HANASAKAMARU_NAMES, hanasakamaruCard], [PUNIKUROONI_NAMES, punikurooniCard], [PUNITSUBAKIHIME_NAMES, punitsubakihimeCard], [PUNIKAACHAN_NAMES, punikaachanCard], [KAPPACHAN_NAMES, kappachanCard], [MAJINBANBARAYA_NAMES, majinbanbarayaCard], [SEIREIBANBARAYA_NAMES, seireibanbarayaCard], [JASHINKACHIKACHI_NAMES, jashinkachikachiCard], [ONIOUKIRASEN_NAMES, onioukirasenCard], [YAMIENMA_NAMES, yamienmaCard], [YASHAENMA_NAMES, yashaenmaCard], [HAOUSHIEN_NAMES, haoushienCard], [BOUSOUFUDOUMYOUOU_NAMES, bousoufudoumyououCard], [FUDOUMYOUOUKAI_NAMES, fudoumyououkaiCard], [SOUYOKUSHOURAN_NAMES, souyokushouranCard], [HEKIKAKUSHOUGYUUMA_NAMES, hekikakushougyuumaCard], [KOUGASHOUKOJIN_NAMES, kougashoukojinCard], [SHIKAKUSHOUKAICHI_NAMES, shikakushoukaichiCard]];
export function batch62Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH62_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ63: Detroit: Become Human先頭20枚。各キャラ画像を1人ずつ調べ、生成ドット絵（背景あり・顔可視）を sprite.tsx FULL_CARD_ART に所有。マーカス・サイモン・アリス・アマンダ・パーキンス・ラルフ・ジェリーは同名衝突のため作品名つき正規名＋collisions.ts候補選択。ふりがな・フリガナ・中点なし表記でも召喚ヒット。
export const DBHCONNOR_NAMES = ["コナー", "こなー", "RK800", "コナー（Detroit: Become Human）", "デトロイトビカムヒューマンのコナー", "Detroit: Become Humanのコナー", "Connor"];
export function dbhconnorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "変異体を追うRK800", classId: "ranger", elementId: "metal", subElementId: "psycho", hp: 262, atk: 38, spd: 44, form: "humanoid", species: "dbhconnor", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#5a5a72", secondary: "#ffffff", accent: "#2a9df4", s1: ["コナーの解析射撃", 242, "metal"], d1: "解析の照準で敵1体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", s2: ["コインの軌跡", 186, "psycho"], d2: "コインの軌跡の圧で敵全体を遠距離から打つ。", ab: ["コナーの急所", "解析の勘でクリティカル率が30%になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHMARKUS_NAMES = ["マーカス（Detroit: Become Human）", "まーかす（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのマーカス", "Detroit: Become Humanのマーカス", "Markus (Detroit: Become Human)"];
export function dbhmarkusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンドロイド解放の指導者", classId: "hero", elementId: "brave", subElementId: "light", hp: 276, atk: 40, spd: 38, form: "humanoid", species: "dbhmarkus", skin: "#8a5a3a", hair: "#1a1a22", primary: "#23232e", secondary: "#5a5a72", accent: "#f4c92f", s1: ["マーカスの解放の拳", 246, "brave"], d1: "解放の拳で敵1体を近距離から殴る。使用後は1ターン休む。", s2: ["ジェリコの号令", 0, "brave"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["マーカスの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHKARA_NAMES = ["カーラ", "かーら", "AX400", "カーラ（Detroit: Become Human）", "デトロイトビカムヒューマンのカーラ", "Detroit: Become Humanのカーラ", "Kara"];
export function dbhkaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アリスを守る母", classId: "hero", elementId: "lovely", subElementId: "ice", hp: 254, atk: 35, spd: 40, form: "humanoid", species: "dbhkara", skin: "#ffe0d0", hair: "#a8763a", primary: "#23232e", secondary: "#e8862a", accent: "#7cc7ff", s1: ["カーラの決意", 238, "lovely"], d1: "決意の体当たりで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["カーラの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["カーラの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHHANK_NAMES = ["ハンク・アンダーソン", "はんく・あんだーそん", "ハンクアンダーソン", "はんくあんだーそん", "ハンク", "ハンク・アンダーソン（Detroit: Become Human）", "デトロイトビカムヒューマンのハンク・アンダーソン", "Hank Anderson"];
export function dbhhankCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "デトロイト市警の警部補", classId: "knight", elementId: "battle", subElementId: "dark", hp: 270, atk: 39, spd: 28, form: "humanoid", species: "dbhhank", skin: "#f2c79b", hair: "#b8b8c0", primary: "#5a4a3a", secondary: "#8a6a4a", accent: "#d92b3a", s1: ["ハンクのリボルバー", 244, "battle"], d1: "リボルバーで敵1体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。", s2: ["ハンクの怒声", 186, "battle"], d2: "怒声で敵全体を遠距離から震わせる。20%の確率で相手を混乱状態にする。", ab: ["ハンクの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHNORTH_NAMES = ["ノース", "のーす", "ノース（Detroit: Become Human）", "デトロイトビカムヒューマンのノース", "Detroit: Become Humanのノース", "North (Detroit: Become Human)"];
export function dbhnorthCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジェリコの強硬派", classId: "assassin", elementId: "flame", subElementId: "battle", hp: 258, atk: 39, spd: 42, form: "humanoid", species: "dbhnorth", skin: "#ffe0d0", hair: "#3a2415", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ノースのライフル", 248, "metal"], d1: "ライフルで敵1体を遠距離から撃ち抜く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["ノースの突撃", 186, "battle"], d2: "突撃で敵全体を近距離から薙ぎ払う。", ab: ["ノースの執念", "ダメージを受けるたび、こうげきが1段階アップする。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHJOSH_NAMES = ["ジョッシュ", "じょっしゅ", "ジョッシュ（Detroit: Become Human）", "デトロイトビカムヒューマンのジョッシュ", "Detroit: Become Humanのジョッシュ", "Josh (Detroit: Become Human)"];
export function dbhjoshCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "平和主義のアンドロイド", classId: "priest", elementId: "light", subElementId: "lovely", hp: 260, atk: 34, spd: 32, form: "humanoid", species: "dbhjosh", skin: "#6a4028", hair: "#1a1a22", primary: "#a85a6a", secondary: "#23232e", accent: "#7cc7ff", s1: ["ジョッシュの平和の手", 232, "lovely"], d1: "平和の手の光で敵1体を遠距離から打つ。", s2: ["ジョッシュの説得", 0, "psycho"], d2: "説得の圧で敵全体のすばやさを1段階低下させる。", ab: ["ジョッシュの絆", "味方全員が立っている間、こうげきが1.2倍になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHSIMON_NAMES = ["サイモン（Detroit: Become Human）", "さいもん（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのサイモン", "Detroit: Become Humanのサイモン", "Simon (Detroit: Become Human)"];
export function dbhsimonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジェリコの忠実な仲間", classId: "ranger", elementId: "metal", subElementId: "light", hp: 254, atk: 36, spd: 43, form: "humanoid", species: "dbhsimon", skin: "#ffe8e0", hair: "#e8c85a", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["サイモンの援護射撃", 240, "metal"], d1: "援護射撃で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["サイモンの手当て", 176, "light"], d2: "手当てで味方1体のHPを回復する。", ab: ["サイモンの先手", "常に先手で攻撃する。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHLUTHER_NAMES = ["ルーサー", "るーさー", "ルーサー（Detroit: Become Human）", "デトロイトビカムヒューマンのルーサー", "Detroit: Become Humanのルーサー", "Luther (Detroit: Become Human)"];
export function dbhlutherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家族を守る巨漢", classId: "knight", elementId: "earth", subElementId: "lovely", hp: 284, atk: 40, spd: 26, form: "humanoid", species: "dbhluther", skin: "#5a3820", hair: "#1a1a22", primary: "#23232e", secondary: "#5a5a72", accent: "#7cc7ff", s1: ["ルーサーの守りの腕", 246, "battle"], d1: "守りの腕で敵1体を近距離から叩きつける。", s2: ["ルーサーの咆哮", 188, "earth"], d2: "咆哮で敵全体を近距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["ルーサーの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHALICE_NAMES = ["アリス（Detroit: Become Human）", "ありす（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのアリス", "Detroit: Become Humanのアリス", "Alice (Detroit: Become Human)"];
export function dbhaliceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カーラと逃げる少女", classId: "priest", elementId: "lovely", subElementId: "ice", hp: 240, atk: 30, spd: 36, form: "humanoid", species: "dbhalice", skin: "#ffe0d0", hair: "#3a2415", primary: "#7a4a8a", secondary: "#f49ac1", accent: "#7cc7ff", s1: ["アリスのぬいぐるみ", 226, "lovely"], d1: "ぬいぐるみを抱えた突進で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["アリスの祈り", 158, "lovely"], d2: "祈りの光で味方全体のHPを回復する。", ab: ["アリスの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHTODD_NAMES = ["トッド・ウィリアムズ", "とっど・うぃりあむず", "トッドウィリアムズ", "とっどうぃりあむず", "トッド", "トッド・ウィリアムズ（Detroit: Become Human）", "デトロイトビカムヒューマンのトッド・ウィリアムズ", "Todd Williams"];
export function dbhtoddCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荒れた父親", classId: "hero", elementId: "dark", subElementId: "battle", hp: 266, atk: 38, spd: 27, form: "humanoid", species: "dbhtodd", skin: "#f2c79b", hair: "#2a2a2e", primary: "#5a5a72", secondary: "#8a8a9a", accent: "#d92b3a", s1: ["トッドの拳", 242, "dark"], d1: "拳で敵1体を近距離から殴る。20%の確率で相手を恐怖状態にする。", s2: ["トッドの怒鳴り声", 184, "dark"], d2: "怒鳴り声で敵全体を遠距離から震わせる。20%の確率で相手を混乱状態にする。", ab: ["トッドの執念", "ダメージを受けるたび、こうげきが1段階アップする。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHKAMSKI_NAMES = ["カムスキー", "かむすきー", "イライジャ・カムスキー", "いらいじゃ・かむすきー", "イライジャカムスキー", "カムスキー（Detroit: Become Human）", "デトロイトビカムヒューマンのカムスキー", "Elijah Kamski"];
export function dbhkamskiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サイバーライフ創設者", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 256, atk: 37, spd: 34, form: "humanoid", species: "dbhkamski", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#7a2a3a", accent: "#7cc7ff", s1: ["カムスキーのチェス", 238, "psycho"], d1: "チェスの読みで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["カムスキーテスト", 0, "psycho"], d2: "テストの圧で敵全体のすばやさを1段階低下させる。", ab: ["カムスキーの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHAMANDA_NAMES = ["アマンダ（Detroit: Become Human）", "あまんだ（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのアマンダ", "Detroit: Become Humanのアマンダ", "Amanda (Detroit: Become Human)"];
export function dbhamandaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "禅庭園の管理者", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 262, atk: 38, spd: 33, form: "humanoid", species: "dbhamanda", skin: "#6a4028", hair: "#1a1a22", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["アマンダの命令", 240, "psycho"], d1: "命令の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["アマンダの庭の薔薇", 186, "dark"], d2: "薔薇の香りで敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["アマンダの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHGAVIN_NAMES = ["ギャビン・リード", "ぎゃびん・りーど", "ギャビンリード", "ぎゃびんりーど", "ギャビン", "ギャビン・リード（Detroit: Become Human）", "デトロイトビカムヒューマンのギャビン・リード", "Gavin Reed"];
export function dbhgavinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンドロイド嫌いの刑事", classId: "assassin", elementId: "battle", subElementId: "metal", hp: 258, atk: 38, spd: 39, form: "humanoid", species: "dbhgavin", skin: "#f2c79b", hair: "#2a2a2e", primary: "#23232e", secondary: "#5a5a72", accent: "#d92b3a", s1: ["ギャビンの拳銃", 242, "metal"], d1: "拳銃で敵1体を遠距離から撃つ。", s2: ["ギャビンの挑発", 0, "dark"], d2: "挑発の圧で敵全体のすばやさを1段階低下させる。", ab: ["ギャビンの急所", "刑事の勘でクリティカル率が30%になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHPERKINS_NAMES = ["パーキンス（Detroit: Become Human）", "ぱーきんす（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのパーキンス", "Detroit: Become Humanのパーキンス", "リチャード・パーキンス", "りちゃーど・ぱーきんす", "Richard Perkins"];
export function dbhperkinsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "FBI捜査官", classId: "knight", elementId: "metal", subElementId: "battle", hp: 268, atk: 39, spd: 31, form: "humanoid", species: "dbhperkins", skin: "#f2c79b", hair: "#5a5a62", primary: "#1a1a22", secondary: "#26355e", accent: "#d92b3a", s1: ["パーキンスの発砲命令", 188, "metal"], d1: "発砲命令の銃撃で敵全体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。", s2: ["パーキンスの包囲命令", 0, "battle"], d2: "包囲命令で味方全体のこうげきを1段階アップさせる。", ab: ["パーキンスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHROSE_NAMES = ["ローズ・チャップマン", "ろーず・ちゃっぷまん", "ローズチャップマン", "ろーずちゃっぷまん", "ローズ・チャップマン（Detroit: Become Human）", "デトロイトビカムヒューマンのローズ・チャップマン", "Rose Chapman"];
export function dbhroseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンドロイドを匿う農場主", classId: "priest", elementId: "lovely", subElementId: "flame", hp: 258, atk: 33, spd: 30, form: "humanoid", species: "dbhrose", skin: "#6a4028", hair: "#1a1a22", primary: "#7a3a4a", secondary: "#f6e3c0", accent: "#f4c92f", s1: ["ローズのランタン", 234, "flame"], d1: "ランタンの炎で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。", s2: ["ローズの手当て", 178, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["ローズの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHADAM_NAMES = ["アダム・チャップマン", "あだむ・ちゃっぷまん", "アダムチャップマン", "あだむちゃっぷまん", "アダム・チャップマン（Detroit: Become Human）", "デトロイトビカムヒューマンのアダム・チャップマン", "Adam Chapman"];
export function dbhadamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ローズの息子", classId: "hero", elementId: "wind", subElementId: "normal", hp: 252, atk: 35, spd: 37, form: "humanoid", species: "dbhadam", skin: "#6a4028", hair: "#1a1a22", primary: "#2e5a4a", secondary: "#23232e", accent: "#f4c92f", s1: ["アダムの突進", 236, "battle"], d1: "突進で敵1体を近距離から打つ。", s2: ["アダムの警戒", 0, "normal"], d2: "警戒の圧で敵全体のすばやさを1段階低下させる。", ab: ["アダムの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHRALPH_NAMES = ["ラルフ（Detroit: Become Human）", "らるふ（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのラルフ", "Detroit: Become Humanのラルフ", "Ralph (Detroit: Become Human)"];
export function dbhralphCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傷ついた変異体", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 256, atk: 39, spd: 41, form: "humanoid", species: "dbhralph", skin: "#ffe8e0", hair: "#2a2a2e", primary: "#4a5a4a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ラルフの包丁", 244, "horror"], d1: "包丁で敵1体を近距離から切り裂く。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["ラルフの奇声", 184, "horror"], d2: "奇声で敵全体を遠距離から震わせる。20%の確率で相手を混乱状態にする。", ab: ["ラルフの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHJERRY_NAMES = ["ジェリー（Detroit: Become Human）", "じぇりー（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのジェリー", "Detroit: Become Humanのジェリー", "Jerry (Detroit: Become Human)"];
export function dbhjerryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "遊園地の案内アンドロイド", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 252, atk: 33, spd: 38, form: "humanoid", species: "dbhjerry", skin: "#ffe0d0", hair: "#3a2415", primary: "#2a7ad0", secondary: "#f49ac1", accent: "#f4c92f", s1: ["ジェリーの回転木馬", 186, "lovely"], d1: "回転木馬の光で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["ジェリーの歓迎", 0, "lovely"], d2: "歓迎の声援で味方全体のこうげきを1段階アップさせる。", ab: ["ジェリーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHCARL_NAMES = ["カール・マンフレッド", "かーる・まんふれっど", "カールマンフレッド", "かーるまんふれっど", "カール・マンフレッド（Detroit: Become Human）", "デトロイトビカムヒューマンのカール・マンフレッド", "Carl Manfred"];
export function dbhcarlCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マーカスの父なる画家", classId: "mage", elementId: "psycho", subElementId: "light", hp: 250, atk: 34, spd: 24, form: "humanoid", species: "dbhcarl", skin: "#f2c79b", hair: "#b8b8c0", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["カールの絵筆", 238, "psycho"], d1: "絵筆の色彩で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["カールの祝福", 158, "light"], d2: "祝福の光で味方全体のHPを回復する。", ab: ["カールの絆", "味方全員が立っている間、こうげきが1.2倍になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHLEO_NAMES = ["レオ・マンフレッド", "れお・まんふれっど", "レオマンフレッド", "れおまんふれっど", "レオ・マンフレッド（Detroit: Become Human）", "デトロイトビカムヒューマンのレオ・マンフレッド", "Leo Manfred"];
export function dbhleoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カールの息子", classId: "hero", elementId: "dark", subElementId: "battle", hp: 254, atk: 37, spd: 35, form: "humanoid", species: "dbhleo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#5a2a8a", accent: "#d92b3a", s1: ["レオの拳", 240, "dark"], d1: "拳で敵1体を近距離から殴る。", s2: ["レオの八つ当たり", 184, "dark"], d2: "八つ当たりで敵全体を近距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", ab: ["レオの吸収", "与えたダメージの25%分、自分のHPを回復する。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const BATCH63_CARDS: [string[], (name: string) => GeneratedCard][] = [[DBHCONNOR_NAMES, dbhconnorCard], [DBHMARKUS_NAMES, dbhmarkusCard], [DBHKARA_NAMES, dbhkaraCard], [DBHHANK_NAMES, dbhhankCard], [DBHNORTH_NAMES, dbhnorthCard], [DBHJOSH_NAMES, dbhjoshCard], [DBHSIMON_NAMES, dbhsimonCard], [DBHLUTHER_NAMES, dbhlutherCard], [DBHALICE_NAMES, dbhaliceCard], [DBHTODD_NAMES, dbhtoddCard], [DBHKAMSKI_NAMES, dbhkamskiCard], [DBHAMANDA_NAMES, dbhamandaCard], [DBHGAVIN_NAMES, dbhgavinCard], [DBHPERKINS_NAMES, dbhperkinsCard], [DBHROSE_NAMES, dbhroseCard], [DBHADAM_NAMES, dbhadamCard], [DBHRALPH_NAMES, dbhralphCard], [DBHJERRY_NAMES, dbhjerryCard], [DBHCARL_NAMES, dbhcarlCard], [DBHLEO_NAMES, dbhleoCard]];
export function batch63Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH63_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const DBHCHLOE_NAMES = ["クロエ（Detroit: Become Human）", "くろえ（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのクロエ", "Detroit: Become Humanのクロエ", "RT600", "Chloe (Detroit: Become Human)"];
export function dbhchloeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チューリングテストを越えたRT600", classId: "priest", elementId: "lovely", subElementId: "light", hp: 248, atk: 33, spd: 36, form: "humanoid", species: "dbhchloe", skin: "#ffe0d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#2a7ad0", accent: "#7cc7ff", s1: ["クロエの案内", 232, "lovely"], d1: "案内の光で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["クロエの微笑み", 158, "lovely"], d2: "微笑みの光で味方全体のHPを回復する。", ab: ["クロエの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHDANIEL_NAMES = ["ダニエル（Detroit: Become Human）", "だにえる（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのダニエル", "Detroit: Become Humanのダニエル", "PL600", "Daniel (Detroit: Become Human)"];
export function dbhdanielCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家族に捨てられたPL600", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 258, atk: 39, spd: 38, form: "humanoid", species: "dbhdaniel", skin: "#ffe8e0", hair: "#e8c85a", primary: "#5a5a72", secondary: "#ffffff", accent: "#d92b3a", s1: ["ダニエルの拳銃", 246, "metal"], d1: "拳銃で敵1体を遠距離から撃つ。使用後は1ターン休む。", s2: ["ダニエルの絶叫", 186, "horror"], d2: "絶叫で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["ダニエルの執念", "ダメージを受けるたび、こうげきが1段階アップする。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHTRACI_NAMES = ["トレイシー（Detroit: Become Human）", "とれいしー（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのトレイシー", "Detroit: Become Humanのトレイシー", "WR400", "Traci (Detroit: Become Human)", "トレイシー（デトロイト）"];
export function dbhtraciCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青髪のWR400", classId: "assassin", elementId: "lovely", subElementId: "dark", hp: 250, atk: 36, spd: 44, form: "humanoid", species: "dbhtraci", skin: "#ffe0d0", hair: "#2a7ad0", primary: "#23232e", secondary: "#7a2a8a", accent: "#f49ac1", s1: ["トレイシーの抱擁", 240, "lovely"], d1: "抱擁の突進で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["トレイシーの逃走", 0, "wind"], d2: "逃走の合図で味方全体のこうげきを1段階アップさせる。", ab: ["トレイシーの先手", "常に先手で攻撃する。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHSUMO_NAMES = ["スモウ（Detroit: Become Human）", "すもう（でとろいとびかむひゅーまん）", "デトロイトビカムヒューマンのスモウ", "Detroit: Become Humanのスモウ", "ハンクの犬", "Sumo (Detroit: Become Human)"];
export function dbhsumoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンクのセントバーナード", classId: "beast", elementId: "earth", subElementId: "lovely", hp: 272, atk: 37, spd: 24, form: "beast", species: "dbhsumo", skin: "#a8763a", hair: "#ffffff", primary: "#a8763a", secondary: "#ffffff", accent: "#d92b3a", s1: ["スモウの体当たり", 242, "earth"], d1: "巨体で敵1体を近距離から押し倒す。", s2: ["スモウの吠え声", 186, "battle"], d2: "吠え声で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["スモウの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const DBHRK900_NAMES = ["RK900", "RK900（Detroit: Become Human）", "あーるけーきゅうひゃく", "アールケー900", "デトロイトビカムヒューマンのRK900", "RK900 Connor"];
export function dbhrk900Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コナーを超える最新型", classId: "ranger", elementId: "metal", subElementId: "dark", hp: 270, atk: 40, spd: 46, form: "humanoid", species: "dbhrk900", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#ffffff", secondary: "#23232e", accent: "#2a9df4", s1: ["RK900の解析射撃", 250, "metal"], d1: "解析の照準で敵1体を遠距離から撃ち抜く。使用後は1ターン休む。20%の確率で相手を混乱状態にする。", s2: ["RK900の追跡", 188, "psycho"], d2: "追跡の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["RK900の急所", "解析の勘でクリティカル率が30%になる。デトロイトの選択：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const HMICHIRO_NAMES = ["山田一郎", "やまだいちろう", "ヤマダイチロウ", "山田一郎（ヒプノシスマイク）", "ヒプノシスマイクの山田一郎", "MC.B.B", "Ichiro Yamada"];
export function hmichiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イケブクロの長男MC", classId: "hero", elementId: "flame", subElementId: "battle", hp: 268, atk: 39, spd: 38, form: "humanoid", species: "hmichiro", skin: "#ffe0d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["一郎の赤いマイク", 246, "flame"], d1: "赤いマイクのラップで敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。", s2: ["バスター・ブラザーズ号令", 0, "brave"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["一郎の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMJIRO_NAMES = ["山田二郎", "やまだじろう", "ヤマダジロウ", "山田二郎（ヒプノシスマイク）", "ヒプノシスマイクの山田二郎", "MC.M.B", "Jiro Yamada"];
export function hmjiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イケブクロの次男MC", classId: "hero", elementId: "water", subElementId: "wind", hp: 256, atk: 37, spd: 42, form: "humanoid", species: "hmjiro", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a7ad0", secondary: "#23232e", accent: "#f4c92f", s1: ["二郎のサッカーボレー", 240, "wind"], d1: "サッカーボレーで敵1体を近距離から蹴り込む。", s2: ["二郎の高速ラップ", 186, "water"], d2: "高速ラップで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["二郎の執念", "ダメージを受けるたび、こうげきが1段階アップする。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMSABURO_NAMES = ["山田三郎", "やまださぶろう", "ヤマダサブロウ", "山田三郎（ヒプノシスマイク）", "ヒプノシスマイクの山田三郎", "MC.L.B", "Saburo Yamada"];
export function hmsaburoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イケブクロの三男MC", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 246, atk: 35, spd: 40, form: "humanoid", species: "hmsaburo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#23232e", accent: "#2a7ad0", s1: ["三郎の解析ラップ", 238, "psycho"], d1: "解析ラップで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["三郎のハッキング", 0, "thunder"], d2: "ハッキングの圧で敵全体のすばやさを1段階低下させる。", ab: ["三郎の急所", "解析の勘でクリティカル率が30%になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMSAMATOKI_NAMES = ["碧棺左馬刻", "あおひつぎさまとき", "アオヒツギサマトキ", "碧棺左馬刻（ヒプノシスマイク）", "ヒプノシスマイクの碧棺左馬刻", "Mr.Hc", "Samatoki Aohitsugi"];
export function hmsamatokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨコハマの白髪MC", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 266, atk: 40, spd: 36, form: "humanoid", species: "hmsamatoki", skin: "#ffe8e0", hair: "#ffffff", primary: "#2a7ad0", secondary: "#23232e", accent: "#d92b3a", s1: ["左馬刻の髑髏マイク", 250, "dark"], d1: "髑髏マイクのラップで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["左馬刻の威圧ラップ", 188, "battle"], d2: "威圧ラップで敵全体を遠距離から震わせる。", ab: ["左馬刻の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMJYUTO_NAMES = ["入間銃兎", "いるまじゅうと", "イルマジュウト", "入間銃兎（ヒプノシスマイク）", "ヒプノシスマイクの入間銃兎", "45 Rabbit", "Jyuto Iruma"];
export function hmjyutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨコハマの悪徳警官MC", classId: "ranger", elementId: "metal", subElementId: "psycho", hp: 258, atk: 38, spd: 39, form: "humanoid", species: "hmjyuto", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#23232e", accent: "#2a7ad0", s1: ["銃兎の45ラビット", 244, "metal"], d1: "45ラビットのラップで敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["銃兎の尋問", 0, "dark"], d2: "尋問の圧で敵全体のすばやさを1段階低下させる。", ab: ["銃兎の急所", "刑事の勘でクリティカル率が30%になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMRIO_NAMES = ["毒島メイソン理鶯", "ぶすじまめいそんりおう", "ブスジマメイソンリオウ", "毒島メイソン理鶯（ヒプノシスマイク）", "ヒプノシスマイクの毒島メイソン理鶯", "Crazy M", "Rio Mason Busujima", "毒島理鶯", "ぶすじまりおう"];
export function hmrioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨコハマの元海軍MC", classId: "knight", elementId: "earth", subElementId: "battle", hp: 276, atk: 40, spd: 30, form: "humanoid", species: "hmrio", skin: "#f2c79b", hair: "#c85a2a", primary: "#2e5a4a", secondary: "#5a4a3a", accent: "#2a7ad0", s1: ["理鶯の軍隊ラップ", 248, "battle"], d1: "軍隊ラップで敵1体を近距離から打つ。", s2: ["理鶯の野営料理", 176, "earth"], d2: "野営料理で味方1体のHPを回復する。", ab: ["理鶯の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMRAMUDA_NAMES = ["飴村乱数", "あめむららむだ", "アメムララムダ", "飴村乱数（ヒプノシスマイク）", "ヒプノシスマイクの飴村乱数", "easy R", "Ramuda Amemura"];
export function hmramudaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シブヤのデザイナーMC", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 248, atk: 37, spd: 44, form: "humanoid", species: "hmramuda", skin: "#ffe0d0", hair: "#f49ac1", primary: "#f49ac1", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["乱数のキャンディラップ", 242, "lovely"], d1: "キャンディラップで敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["乱数の幻惑ラップ", 186, "psycho"], d2: "幻惑ラップで敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["乱数の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMGENTARO_NAMES = ["夢野幻太郎", "ゆめのげんたろう", "ユメノゲンタロウ", "夢野幻太郎（ヒプノシスマイク）", "ヒプノシスマイクの夢野幻太郎", "Phantom", "Gentaro Yumeno"];
export function hmgentaroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シブヤの作家MC", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 254, atk: 36, spd: 37, form: "humanoid", species: "hmgentaro", skin: "#ffe0d0", hair: "#6a4028", primary: "#2e5a4a", secondary: "#f6e3c0", accent: "#f4c92f", s1: ["幻太郎の嘘物語", 240, "psycho"], d1: "嘘物語のラップで敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["幻太郎の原稿嵐", 186, "wind"], d2: "原稿の嵐で敵全体を遠距離から打つ。", ab: ["幻太郎の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMDICE_NAMES = ["有栖川帝統", "ありすがわだいす", "アリスガワダイス", "有栖川帝統（ヒプノシスマイク）", "ヒプノシスマイクの有栖川帝統", "Dead or Alive", "Dice Arisugawa"];
export function hmdiceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シブヤのギャンブラーMC", classId: "hero", elementId: "faker", subElementId: "flame", hp: 260, atk: 38, spd: 41, form: "humanoid", species: "hmdice", skin: "#f2c79b", hair: "#26355e", primary: "#2e7d32", secondary: "#23232e", accent: "#f4c92f", s1: ["帝統のダイスラップ", 248, "faker"], d1: "ダイスラップで敵1体を遠距離から打つ。使用後は1ターン休む。", s2: ["帝統の賭けラップ", 188, "flame"], d2: "賭けラップで敵全体を近距離から薙ぎ払う。20%の確率で相手をやけど状態にする。", ab: ["帝統の吸収", "与えたダメージの25%分、自分のHPを回復する。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMJAKURAI_NAMES = ["神宮寺寂雷", "じんぐうじじゃくらい", "ジングウジジャクライ", "神宮寺寂雷（ヒプノシスマイク）", "ヒプノシスマイクの神宮寺寂雷", "ill-DOC", "Jakurai Jinguji"];
export function hmjakuraiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シンジュクの天才医師MC", classId: "priest", elementId: "light", subElementId: "psycho", hp: 264, atk: 38, spd: 32, form: "humanoid", species: "hmjakurai", skin: "#ffe8e0", hair: "#8a8aa8", primary: "#ffffff", secondary: "#5a5a72", accent: "#7cc7ff", s1: ["寂雷の治癒ラップ", 242, "light"], d1: "治癒ラップの光で敵1体を遠距離から打つ。", s2: ["寂雷の回生ラップ", 158, "light"], d2: "回生ラップの光で味方全体のHPを回復する。", ab: ["寂雷の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMHIFUMI_NAMES = ["伊弉冉一二三", "いざなみひふみ", "イザナミヒフミ", "伊弉冉一二三（ヒプノシスマイク）", "ヒプノシスマイクの伊弉冉一二三", "GIGOLO", "Hifumi Izanami"];
export function hmhifumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シンジュクのホストMC", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 256, atk: 37, spd: 40, form: "humanoid", species: "hmhifumi", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["一二三のシャンパンコール", 244, "lovely"], d1: "シャンパンコールのラップで敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["一二三の薔薇ラップ", 186, "flame"], d2: "薔薇ラップで敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["一二三の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMDOPPO_NAMES = ["観音坂独歩", "かんのんざかどっぽ", "カンノンザカドッポ", "観音坂独歩（ヒプノシスマイク）", "ヒプノシスマイクの観音坂独歩", "DOPPO", "Doppo Kannonzaka"];
export function hmdoppoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シンジュクの社畜MC", classId: "hero", elementId: "dark", subElementId: "battle", hp: 262, atk: 38, spd: 34, form: "humanoid", species: "hmdoppo", skin: "#f2c79b", hair: "#a85a3a", primary: "#5a5a72", secondary: "#ffffff", accent: "#d92b3a", s1: ["独歩の残業ラップ", 246, "dark"], d1: "残業ラップで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["独歩の社畜ラップ", 188, "battle"], d2: "社畜ラップで敵全体を近距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", ab: ["独歩の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMSASARA_NAMES = ["白膠木簓", "ぬるでささら", "ヌルデササラ", "白膠木簓（ヒプノシスマイク）", "ヒプノシスマイクの白膠木簓", "Tragic Comedy", "Sasara Nurude"];
export function hmsasaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オオサカのお笑いMC", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 258, atk: 37, spd: 43, form: "humanoid", species: "hmsasara", skin: "#ffe0d0", hair: "#5ac8a8", primary: "#7a2a8a", secondary: "#e8862a", accent: "#f4c92f", s1: ["簓の漫才ラップ", 242, "wind"], d1: "漫才ラップで敵1体を遠距離から笑わせる。20%の確率で相手を混乱状態にする。", s2: ["簓の扇子ラップ", 186, "lovely"], d2: "扇子ラップで敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["簓の先手", "常に先手で攻撃する。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMROSHO_NAMES = ["躑躅森盧笙", "つつじもりろしょう", "ツツジモリロショウ", "躑躅森盧笙（ヒプノシスマイク）", "ヒプノシスマイクの躑躅森盧笙", "WISDOM", "Rosho Tsutsujimori"];
export function hmroshoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オオサカの教師MC", classId: "priest", elementId: "psycho", subElementId: "light", hp: 254, atk: 35, spd: 36, form: "humanoid", species: "hmrosho", skin: "#ffe0d0", hair: "#7a5aa8", primary: "#26355e", secondary: "#ffffff", accent: "#e8862a", s1: ["盧笙の授業ラップ", 238, "psycho"], d1: "授業ラップで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["盧笙の説教ラップ", 0, "light"], d2: "説教ラップの圧で敵全体のすばやさを1段階低下させる。", ab: ["盧笙の絆", "味方全員が立っている間、こうげきが1.2倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMREI_NAMES = ["天谷奴零", "あまやどれい", "アマヤドレイ", "天谷奴零（ヒプノシスマイク）", "ヒプノシスマイクの天谷奴零", "MC MasterMind", "Rei Amayado"];
export function hmreiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オオサカの黒幕MC", classId: "mage", elementId: "dark", subElementId: "faker", hp: 272, atk: 40, spd: 33, form: "humanoid", species: "hmrei", skin: "#f2c79b", hair: "#3a3a42", primary: "#23232e", secondary: "#e8862a", accent: "#f4c92f", s1: ["零のマスターマインド", 250, "dark"], d1: "マスターマインドのラップで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を封印状態にする。", s2: ["零の詐欺ラップ", 188, "faker"], d2: "詐欺ラップで敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["零の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH64_CARDS: [string[], (name: string) => GeneratedCard][] = [[DBHCHLOE_NAMES, dbhchloeCard], [DBHDANIEL_NAMES, dbhdanielCard], [DBHTRACI_NAMES, dbhtraciCard], [DBHSUMO_NAMES, dbhsumoCard], [DBHRK900_NAMES, dbhrk900Card], [HMICHIRO_NAMES, hmichiroCard], [HMJIRO_NAMES, hmjiroCard], [HMSABURO_NAMES, hmsaburoCard], [HMSAMATOKI_NAMES, hmsamatokiCard], [HMJYUTO_NAMES, hmjyutoCard], [HMRIO_NAMES, hmrioCard], [HMRAMUDA_NAMES, hmramudaCard], [HMGENTARO_NAMES, hmgentaroCard], [HMDICE_NAMES, hmdiceCard], [HMJAKURAI_NAMES, hmjakuraiCard], [HMHIFUMI_NAMES, hmhifumiCard], [HMDOPPO_NAMES, hmdoppoCard], [HMSASARA_NAMES, hmsasaraCard], [HMROSHO_NAMES, hmroshoCard], [HMREI_NAMES, hmreiCard]];
export function batch64Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH64_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const HMKUKO_NAMES = ["波羅夷空却", "はらいくうこう", "ハライクウコウ", "波羅夷空却（ヒプノシスマイク）", "ヒプノシスマイクの波羅夷空却", "Kuko Harai", "ヒプマイの波羅夷空却"];
export function hmkukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナゴヤの悪ガキ僧侶MC", classId: "hero", elementId: "flame", subElementId: "dark", hp: 268, atk: 39, spd: 38, form: "humanoid", species: "hmkuko", skin: "#ffe0d0", hair: "#d92b3a", primary: "#7a2a8a", secondary: "#23232e", accent: "#f4c92f", s1: ["空却のそうぎゃらんBAM", 248, "flame"], d1: "読経ラップの炎で敵1体を遠距離から焼く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["空却の開眼ラップ", 188, "dark"], d2: "開眼ラップで敵全体を近距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["空却の執念", "ダメージを受けるたび、こうげきが1段階アップする。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMJYUSHI_NAMES = ["四十物十四", "あいものじゅうし", "アイモノジュウシ", "四十物十四（ヒプノシスマイク）", "ヒプノシスマイクの四十物十四", "Jyushi Aimono", "ヒプマイの四十物十四"];
export function hmjyushiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナゴヤのヴィジュアル系MC", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 252, atk: 36, spd: 41, form: "humanoid", species: "hmjyushi", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#7a2a8a", accent: "#f49ac1", s1: ["十四の月光陰", 242, "dark"], d1: "月光のラップで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["十四のアマンダ抱擁", 0, "lovely"], d2: "アマンダを抱く姿で味方全体のこうげきを1段階アップさせる。", ab: ["十四の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMHITOYA_NAMES = ["天国獄", "あまぐにひとや", "アマグニヒトヤ", "天国獄（ヒプノシスマイク）", "ヒプノシスマイクの天国獄", "Hitoya Amaguni", "ヒプマイの天国獄"];
export function hmhitoyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナゴヤの弁護士MC", classId: "knight", elementId: "psycho", subElementId: "battle", hp: 264, atk: 38, spd: 34, form: "humanoid", species: "hmhitoya", skin: "#ffe0d0", hair: "#6a5a4a", primary: "#26355e", secondary: "#ffffff", accent: "#7a2a8a", s1: ["獄の法廷ラップ", 246, "psycho"], d1: "法廷ラップの論理で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["獄の異議あり", 0, "battle"], d2: "異議の圧で敵全体のこうげきを1段階低下させる。", ab: ["獄の絆", "味方全員が立っている間、こうげきが1.2倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMOTOME_NAMES = ["東方天乙統女", "とうほうてんおとめ", "トウホウテンオトメ", "東方天乙統女（ヒプノシスマイク）", "ヒプノシスマイクの東方天乙統女", "Otome Tohoten", "ヒプマイの東方天乙統女"];
export function hmotomeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "言の葉党の党首", classId: "priest", elementId: "light", subElementId: "psycho", hp: 272, atk: 40, spd: 32, form: "humanoid", species: "hmotome", skin: "#ffe0d0", hair: "#3a2a3a", primary: "#ffffff", secondary: "#f49ac1", accent: "#f4c92f", s1: ["乙統女の言の葉", 250, "light"], d1: "言の葉の光で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を封印状態にする。", s2: ["乙統女の統治令", 188, "psycho"], d2: "統治令の圧で敵全体を遠距離から震わせる。", ab: ["乙統女の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMICHIJIKU_NAMES = ["勘解由小路無花果", "かでのこうじいちじく", "カデノコウジイチジク", "勘解由小路無花果（ヒプノシスマイク）", "ヒプノシスマイクの勘解由小路無花果", "Ichijiku Kadenokoji", "ヒプマイの勘解由小路無花果"];
export function hmichijikuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "言の葉党の警視総監", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 262, atk: 39, spd: 39, form: "humanoid", species: "hmichijiku", skin: "#ffe0d0", hair: "#4a2a6a", primary: "#23232e", secondary: "#f49ac1", accent: "#c0c8d4", s1: ["無花果の監察ラップ", 246, "dark"], d1: "監察ラップで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["無花果の包囲令", 0, "metal"], d2: "包囲令の圧で敵全体のすばやさを1段階低下させる。", ab: ["無花果の急所", "監察の勘でクリティカル率が30%になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMNEMU_NAMES = ["碧棺合歓", "あおひつぎねむ", "アオヒツギネム", "碧棺合歓（ヒプノシスマイク）", "ヒプノシスマイクの碧棺合歓", "Nemu Aohitsugi", "ヒプマイの碧棺合歓"];
export function hmnemuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "言の葉党の副局長", classId: "priest", elementId: "lovely", subElementId: "light", hp: 254, atk: 36, spd: 37, form: "humanoid", species: "hmnemu", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f49ac1", accent: "#7cc7ff", s1: ["合歓の言の葉ラップ", 240, "lovely"], d1: "言の葉ラップで敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["合歓の手当て", 176, "light"], d2: "手当ての光で味方1体のHPを回復する。", ab: ["合歓の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMHONOBONO_NAMES = ["邪答院仄仄", "けいといんほのぼの", "ケイトインホノボノ", "邪答院仄仄（ヒプノシスマイク）", "ヒプノシスマイクの邪答院仄仄", "Honobono Keitoin", "ヒプマイの邪答院仄仄"];
export function hmhonobonoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "言浚の隊長", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 256, atk: 38, spd: 44, form: "humanoid", species: "hmhonobono", skin: "#ffe0d0", hair: "#c98a6a", primary: "#23232e", secondary: "#d92b8a", accent: "#f4c92f", s1: ["仄仄の言浚ラップ", 244, "faker"], d1: "言浚ラップで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["仄仄の悪戯ラップ", 186, "dark"], d2: "悪戯ラップで敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["仄仄の先手", "常に先手で攻撃する。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMRANMARU_NAMES = ["五十里蘭丸", "いかりらんまる", "イカリランマル", "五十里蘭丸（ヒプノシスマイク）", "ヒプノシスマイクの五十里蘭丸", "Ranmaru Ikari", "ヒプマイの五十里蘭丸"];
export function hmranmaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハチオウジの金鎖MC", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 258, atk: 38, spd: 42, form: "humanoid", species: "hmranmaru", skin: "#ffe0d0", hair: "#e8c85a", primary: "#2e7d32", secondary: "#23232e", accent: "#f4c92f", s1: ["蘭丸の金鎖ラップ", 244, "thunder"], d1: "金鎖ラップの電撃で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["蘭丸のハチオウジ号令", 0, "battle"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["蘭丸の吸収", "与えたダメージの25%分、自分のHPを回復する。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HMKAZUSATO_NAMES = ["堂庵和聖", "どうあんかずさと", "ドウアンカズサト", "堂庵和聖（ヒプノシスマイク）", "ヒプノシスマイクの堂庵和聖", "Kazusato Douan", "ヒプマイの堂庵和聖"];
export function hmkazusatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アカバネの黒幕MC", classId: "mage", elementId: "dark", subElementId: "faker", hp: 270, atk: 40, spd: 35, form: "humanoid", species: "hmkazusato", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a5a72", accent: "#d92b3a", s1: ["和聖のダークネスラップ", 250, "dark"], d1: "闇のラップで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["和聖の裏取引", 188, "faker"], d2: "裏取引の圧で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["和聖の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。リリックの共鳴：自分以外のヒプノシスマイクの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESHOKUTO_NAMES = ["氷鷹北斗", "ひだかほくと", "ヒダカホクト", "氷鷹北斗（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の氷鷹北斗", "Hokuto Hidaka", "あんスタの氷鷹北斗", "あんさんぶるスターズの氷鷹北斗"];
export function eshokutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Trickstarのリーダー", classId: "hero", elementId: "water", subElementId: "brave", hp: 262, atk: 38, spd: 38, form: "humanoid", species: "eshokuto", skin: "#ffe0d0", hair: "#26355e", primary: "#e8862a", secondary: "#ffffff", accent: "#2a7ad0", s1: ["北斗の流し目ステージ", 246, "water"], d1: "流し目の歌声で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["北斗のTrickstar号令", 0, "brave"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["北斗の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESSUBARU_NAMES = ["明星スバル", "あけほしすばる", "アケホシスバル", "明星スバル（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の明星スバル", "Subaru Akehoshi", "あんスタの明星スバル", "あんさんぶるスターズの明星スバル"];
export function essubaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キラキラ輝く一番星", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 256, atk: 37, spd: 43, form: "humanoid", species: "essubaru", skin: "#ffe0d0", hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#f4c92f", s1: ["スバルの一番星ソング", 244, "flame"], d1: "一番星の歌声で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。", s2: ["スバルの大吉ダッシュ", 186, "lovely"], d2: "大吉とのダッシュで敵全体を近距離から薙ぎ払う。", ab: ["スバルの先手", "常に先手で攻撃する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESMAKOTO_NAMES = ["遊木真", "ゆうきまこと", "ユウキマコト", "遊木真（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の遊木真", "Makoto Yuuki", "あんスタの遊木真", "あんさんぶるスターズの遊木真"];
export function esmakotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンズ越しの世界", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 250, atk: 35, spd: 40, form: "humanoid", species: "esmakoto", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8862a", secondary: "#ffffff", accent: "#2e7d32", s1: ["真のモデルポーズ", 238, "wind"], d1: "モデルポーズの閃光で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["真のテニスサーブ", 186, "wind"], d2: "テニスサーブで敵全体を遠距離から打つ。", ab: ["真の急所", "レンズ越しの勘でクリティカル率が30%になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESMAO_NAMES = ["衣更真緒", "いさらまお", "イサラマオ", "衣更真緒（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の衣更真緒", "Mao Isara", "あんスタの衣更真緒", "あんさんぶるスターズの衣更真緒"];
export function esmaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "みんなとface to face", classId: "hero", elementId: "earth", subElementId: "battle", hp: 260, atk: 37, spd: 39, form: "humanoid", species: "esmao", skin: "#ffe0d0", hair: "#a83a4a", primary: "#e8862a", secondary: "#ffffff", accent: "#2e7d32", s1: ["真緒のギターソング", 242, "earth"], d1: "ギターの歌声で敵1体を遠距離から打つ。", s2: ["真緒の生徒会采配", 0, "battle"], d2: "采配の圧で敵全体のすばやさを1段階低下させる。", ab: ["真緒の絆", "味方全員が立っている間、こうげきが1.2倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESEICHI_NAMES = ["天祥院英智", "てんしょういんえいち", "テンショウインエイチ", "天祥院英智（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の天祥院英智", "Eichi Tenshouin", "あんスタの天祥院英智", "あんさんぶるスターズの天祥院英智"];
export function eseichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "fineの皇帝", classId: "priest", elementId: "light", subElementId: "lovely", hp: 248, atk: 39, spd: 33, form: "humanoid", species: "eseichi", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["英智の皇帝ソング", 248, "light"], d1: "皇帝の歌声で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を封印状態にする。", s2: ["英智の紅茶の微笑み", 158, "lovely"], d2: "紅茶の微笑みで味方全体のHPを回復する。", ab: ["英智の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESWATARU_NAMES = ["日々樹渉", "ひびきわたる", "ヒビキワタル", "日々樹渉（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の日々樹渉", "Wataru Hibiki", "あんスタの日々樹渉", "あんさんぶるスターズの日々樹渉"];
export function eswataruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Amazingな奇人", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 258, atk: 38, spd: 41, form: "humanoid", species: "eswataru", skin: "#ffe0d0", hair: "#a8c8e8", primary: "#ffffff", secondary: "#f4c92f", accent: "#7a2a8a", s1: ["渉のAmazingマジック", 246, "psycho"], d1: "マジックの閃光で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["渉の鳩嵐", 188, "wind"], d2: "鳩の嵐で敵全体を遠距離から打つ。", ab: ["渉の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESTORI_NAMES = ["姫宮桃李", "ひめみやとうり", "ヒメミヤトウリ", "姫宮桃李（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の姫宮桃李", "Tori Himemiya", "あんスタの姫宮桃李", "あんさんぶるスターズの姫宮桃李"];
export function estoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愛らしい小悪魔御曹司", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 244, atk: 36, spd: 42, form: "humanoid", species: "estori", skin: "#ffe0d0", hair: "#f49ac1", primary: "#ffffff", secondary: "#f4c92f", accent: "#f49ac1", s1: ["桃李の小悪魔ソング", 240, "lovely"], d1: "小悪魔の歌声で敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["桃李のテニススマッシュ", 184, "flame"], d2: "テニススマッシュで敵全体を遠距離から打つ。", ab: ["桃李の吸収", "与えたダメージの25%分、自分のHPを回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESYUZURU_NAMES = ["伏見弓弦", "ふしみゆづる", "フシミユヅル", "伏見弓弦（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の伏見弓弦", "Yuzuru Fushimi", "あんスタの伏見弓弦", "あんさんぶるスターズの伏見弓弦"];
export function esyuzuruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桃李の付き人", classId: "knight", elementId: "metal", subElementId: "battle", hp: 264, atk: 38, spd: 36, form: "humanoid", species: "esyuzuru", skin: "#ffe0d0", hair: "#26355e", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["弓弦の弓道ソング", 244, "metal"], d1: "弓道の矢で敵1体を遠距離から射抜く。20%の確率で相手を麻痺状態にする。", s2: ["弓弦の体術", 188, "battle"], d2: "体術で敵全体を近距離から薙ぎ払う。", ab: ["弓弦の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESCHIAKI_NAMES = ["守沢千秋", "もりさわちあき", "モリサワチアキ", "守沢千秋（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の守沢千秋", "Chiaki Morisawa", "あんスタの守沢千秋", "あんさんぶるスターズの守沢千秋"];
export function eschiakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "燃えるハートは正義の証", classId: "hero", elementId: "flame", subElementId: "battle", hp: 270, atk: 39, spd: 37, form: "humanoid", species: "eschiaki", skin: "#ffe0d0", hair: "#8a4a2a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["千秋の流星レッドパンチ", 248, "flame"], d1: "流星パンチで敵1体を近距離から殴る。20%の確率で相手をやけど状態にする。", s2: ["千秋の正義号令", 0, "battle"], d2: "正義の号令で味方全体のこうげきを1段階アップさせる。", ab: ["千秋の執念", "ダメージを受けるたび、こうげきが1段階アップする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESKANATA_NAMES = ["深海奏汰", "しんかいかなた", "シンカイカナタ", "深海奏汰（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の深海奏汰", "Kanata Shinkai", "あんスタの深海奏汰", "あんさんぶるスターズの深海奏汰"];
export function eskanataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青い炎は神秘の証", classId: "priest", elementId: "water", subElementId: "psycho", hp: 260, atk: 36, spd: 34, form: "humanoid", species: "eskanata", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#2a7ad0", secondary: "#ffffff", accent: "#7cc7ff", s1: ["奏汰のぷかぷかソング", 242, "water"], d1: "ぷかぷかの歌声で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["奏汰の海の手当て", 176, "water"], d2: "海の手当てで味方1体のHPを回復する。", ab: ["奏汰の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESTETORA_NAMES = ["南雲鉄虎", "なぐもてとら", "ナグモテトラ", "南雲鉄虎（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の南雲鉄虎", "Tetora Nagumo", "あんスタの南雲鉄虎", "あんさんぶるスターズの南雲鉄虎"];
export function estetoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒い炎は努力の証", classId: "hero", elementId: "dark", subElementId: "battle", hp: 262, atk: 39, spd: 40, form: "humanoid", species: "estetora", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#c0c8d4", s1: ["鉄虎の空手チョップ", 246, "battle"], d1: "空手チョップで敵1体を近距離から打つ。", s2: ["鉄虎の流星ブラックソング", 188, "dark"], d2: "流星の歌声で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["鉄虎の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH65_CARDS: [string[], (name: string) => GeneratedCard][] = [[HMKUKO_NAMES, hmkukoCard], [HMJYUSHI_NAMES, hmjyushiCard], [HMHITOYA_NAMES, hmhitoyaCard], [HMOTOME_NAMES, hmotomeCard], [HMICHIJIKU_NAMES, hmichijikuCard], [HMNEMU_NAMES, hmnemuCard], [HMHONOBONO_NAMES, hmhonobonoCard], [HMRANMARU_NAMES, hmranmaruCard], [HMKAZUSATO_NAMES, hmkazusatoCard], [ESHOKUTO_NAMES, eshokutoCard], [ESSUBARU_NAMES, essubaruCard], [ESMAKOTO_NAMES, esmakotoCard], [ESMAO_NAMES, esmaoCard], [ESEICHI_NAMES, eseichiCard], [ESWATARU_NAMES, eswataruCard], [ESTORI_NAMES, estoriCard], [ESYUZURU_NAMES, esyuzuruCard], [ESCHIAKI_NAMES, eschiakiCard], [ESKANATA_NAMES, eskanataCard], [ESTETORA_NAMES, estetoraCard]];
export function batch65Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH65_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const ESMIDORI_NAMES = ["高峯翠", "たかみねみどり", "タカミネミドリ", "高峯翠（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の高峯翠", "Midori Takamine", "あんスタの高峯翠", "あんさんぶるスターズの高峯翠"];
export function esmidoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "緑の流星は憂鬱の証", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 268, atk: 36, spd: 34, form: "humanoid", species: "esmidori", skin: "#ffe0d0", hair: "#3a4a3a", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["翠の野菜ソング", 242, "earth"], d1: "野菜愛の歌声で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["翠のマスコット抱擁", 176, "lovely"], d2: "マスコットの抱擁で味方1体のHPを回復する。", ab: ["翠の絆", "味方全員が立っている間、こうげきが1.2倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESSHINOBU_NAMES = ["仙石忍", "せんごくしのぶ", "センゴクシノブ", "仙石忍（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の仙石忍", "Shinobu Sengoku", "あんスタの仙石忍", "あんさんぶるスターズの仙石忍"];
export function esshinobuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄の流星は忍の証", classId: "hero", elementId: "wind", subElementId: "battle", hp: 246, atk: 37, spd: 45, form: "humanoid", species: "esshinobu", skin: "#ffe0d0", hair: "#5a3a7a", primary: "#f4c92f", secondary: "#ffffff", accent: "#2a7ad0", s1: ["忍の手裏剣ソング", 240, "wind"], d1: "手裏剣の歌声で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["忍の忍術ダッシュ", 186, "battle"], d2: "忍術ダッシュで敵全体を近距離から薙ぎ払う。", ab: ["忍の先手", "常に先手で攻撃する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESREI_NAMES = ["朔間零", "さくまれい", "サクマレイ", "朔間零（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の朔間零", "Rei Sakuma", "あんスタの朔間零", "あんさんぶるスターズの朔間零"];
export function esreiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "UNDEADの魔王", classId: "mage", elementId: "dark", subElementId: "horror", hp: 272, atk: 40, spd: 36, form: "humanoid", species: "esrei", skin: "#fff0e8", hair: "#23232e", primary: "#23232e", secondary: "#5a2a7a", accent: "#d92b3a", s1: ["零の魔王ソング", 250, "dark"], d1: "魔王の歌声で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["零の夜宴", 188, "horror"], d2: "夜宴の歌声で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["魔王零の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESKAORU_NAMES = ["羽風薫", "はかぜかおる", "ハカゼカオル", "羽風薫（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の羽風薫", "Kaoru Hakaze", "あんスタの羽風薫", "あんさんぶるスターズの羽風薫"];
export function eskaoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海風のプレイボーイ", classId: "hero", elementId: "water", subElementId: "lovely", hp: 258, atk: 37, spd: 40, form: "humanoid", species: "eskaoru", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#5a2a7a", accent: "#7cc7ff", s1: ["薫の海風ソング", 244, "water"], d1: "海風の歌声で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["薫のサーフィン波", 186, "water"], d2: "サーフィンの波で敵全体を遠距離から打つ。", ab: ["薫の吸収", "与えたダメージの25%分、自分のHPを回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESKOGA_NAMES = ["大神晃牙", "おおがみこうが", "オオガミコウガ", "大神晃牙（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の大神晃牙", "Koga Oogami", "あんスタの大神晃牙", "あんさんぶるスターズの大神晃牙"];
export function eskogaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "UNDEADの狼", classId: "hero", elementId: "battle", subElementId: "dark", hp: 264, atk: 39, spd: 38, form: "humanoid", species: "eskoga", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#5a2a7a", accent: "#d92b3a", s1: ["晃牙のギターソング", 246, "battle"], d1: "ギターの歌声で敵1体を近距離から打つ。", s2: ["晃牙の狼の遠吠え", 188, "dark"], d2: "狼の遠吠えで敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["晃牙の執念", "ダメージを受けるたび、こうげきが1段階アップする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESADONIS_NAMES = ["乙狩アドニス", "おとがりあどにす", "オトガリアドニス", "乙狩アドニス（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の乙狩アドニス", "Adonis Otogari", "あんスタの乙狩アドニス", "あんさんぶるスターズの乙狩アドニス"];
export function esadonisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大地の守り手", classId: "knight", elementId: "earth", subElementId: "battle", hp: 276, atk: 40, spd: 32, form: "humanoid", species: "esadonis", skin: "#a06844", hair: "#5a3a7a", primary: "#23232e", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["アドニスの大地ソング", 248, "earth"], d1: "大地の歌声で敵1体を近距離から打つ。", s2: ["アドニスの肉料理", 176, "earth"], d2: "肉料理で味方1体のHPを回復する。", ab: ["アドニスの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESNAZUNA_NAMES = ["仁兎なずな", "にとなずな", "ニトナズナ", "仁兎なずな（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の仁兎なずな", "Nazuna Nito", "あんスタの仁兎なずな", "あんさんぶるスターズの仁兎なずな"];
export function esnazunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Ra*bitsのリーダー", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 244, atk: 36, spd: 42, form: "humanoid", species: "esnazuna", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f49ac1", s1: ["なずなのうさぎソング", 240, "lovely"], d1: "うさぎの歌声で敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["なずなのRa*bits号令", 0, "wind"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["なずなの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESHAJIME_NAMES = ["紫之創", "しのはじめ", "シノハジメ", "紫之創（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の紫之創", "Hajime Shino", "あんスタの紫之創", "あんさんぶるスターズの紫之創"];
export function eshajimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "癒しのラベンダー", classId: "priest", elementId: "lovely", subElementId: "water", hp: 246, atk: 35, spd: 38, form: "humanoid", species: "eshajime", skin: "#ffe0d0", hair: "#a8c8e8", primary: "#ffffff", secondary: "#7cc7ff", accent: "#b39ddb", s1: ["創のラベンダーソング", 238, "lovely"], d1: "ラベンダーの歌声で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["創のラベンダーの手当て", 176, "lovely"], d2: "ラベンダーの手当てで味方1体のHPを回復する。", ab: ["創の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESTOMOYA_NAMES = ["真白友也", "ましろともや", "マシロトモヤ", "真白友也（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の真白友也", "Tomoya Mashiro", "あんスタの真白友也", "あんさんぶるスターズの真白友也"];
export function estomoyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "まっすぐな演劇少年", classId: "hero", elementId: "wind", subElementId: "brave", hp: 252, atk: 36, spd: 39, form: "humanoid", species: "estomoya", skin: "#ffe0d0", hair: "#c8a878", primary: "#ffffff", secondary: "#7cc7ff", accent: "#2e7d32", s1: ["友也の演劇ソング", 242, "wind"], d1: "演劇の歌声で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["友也の脚本嵐", 186, "wind"], d2: "脚本の嵐で敵全体を遠距離から打つ。", ab: ["友也の絆", "味方全員が立っている間、こうげきが1.2倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESMITSURU_NAMES = ["天満光", "てんまみつる", "テンマミツル", "天満光（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の天満光", "Mitsuru Tenma", "あんスタの天満光", "あんさんぶるスターズの天満光"];
export function esmitsuruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Ra*bitsの元気印", classId: "hero", elementId: "flame", subElementId: "battle", hp: 250, atk: 37, spd: 44, form: "humanoid", species: "esmitsuru", skin: "#ffe0d0", hair: "#5a3a28", primary: "#ffffff", secondary: "#7cc7ff", accent: "#e8862a", s1: ["光のパンかじりダッシュ", 244, "flame"], d1: "パンかじりダッシュで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["光の全力疾走", 186, "battle"], d2: "全力疾走で敵全体を近距離から薙ぎ払う。", ab: ["天満の先手", "常に先手で攻撃する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESKEITO_NAMES = ["蓮巳敬人", "はすみけいと", "ハスミケイト", "蓮巳敬人（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の蓮巳敬人", "Keito Hasumi", "あんスタの蓮巳敬人", "あんさんぶるスターズの蓮巳敬人"];
export function eskeitoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "AKATSUKIのリーダー", classId: "knight", elementId: "metal", subElementId: "battle", hp: 262, atk: 38, spd: 35, form: "humanoid", species: "eskeito", skin: "#ffe0d0", hair: "#2e4a3a", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["敬人の弓道ソング", 246, "metal"], d1: "弓道の矢で敵1体を遠距離から射抜く。20%の確率で相手を麻痺状態にする。", s2: ["敬人の紅月号令", 0, "battle"], d2: "紅月の号令で味方全体のこうげきを1段階アップさせる。", ab: ["敬人の急所", "弓道の勘でクリティカル率が30%になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESKURO_NAMES = ["鬼龍紅郎", "きりゅうくろう", "キリュウクロウ", "鬼龍紅郎（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の鬼龍紅郎", "Kuro Kiryu", "あんスタの鬼龍紅郎", "あんさんぶるスターズの鬼龍紅郎"];
export function eskuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "漢気のAKATSUKI", classId: "hero", elementId: "flame", subElementId: "battle", hp: 274, atk: 40, spd: 33, form: "humanoid", species: "eskuro", skin: "#f2c79b", hair: "#d92b3a", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["紅郎の漢気パンチ", 248, "flame"], d1: "漢気パンチで敵1体を近距離から殴る。20%の確率で相手をやけど状態にする。", s2: ["紅郎の裁縫ソング", 188, "battle"], d2: "裁縫の歌声で敵全体を近距離から薙ぎ払う。", ab: ["紅郎の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESSOUMA_NAMES = ["神崎颯馬", "かんざきそうま", "カンザキソウマ", "神崎颯馬（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の神崎颯馬", "Souma Kanzaki", "あんスタの神崎颯馬", "あんさんぶるスターズの神崎颯馬"];
export function essoumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "AKATSUKIの侍", classId: "knight", elementId: "battle", subElementId: "wind", hp: 260, atk: 39, spd: 41, form: "humanoid", species: "essouma", skin: "#ffe0d0", hair: "#4a2a5e", primary: "#8a2a2a", secondary: "#23232e", accent: "#c0c8d4", s1: ["颯馬の居合ソング", 246, "battle"], d1: "居合の歌声で敵1体を近距離から斬る。", s2: ["颯馬の太刀風", 188, "wind"], d2: "太刀風で敵全体を遠距離から打つ。", ab: ["颯馬の急所", "剣士の勘でクリティカル率が30%になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESLEO_NAMES = ["月永レオ", "つきながれお", "ツキナガレオ", "月永レオ（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の月永レオ", "Leo Tsukinaga", "あんスタの月永レオ", "あんさんぶるスターズの月永レオ"];
export function esleoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Knightsの天才作曲家", classId: "mage", elementId: "flame", subElementId: "wind", hp: 256, atk: 39, spd: 40, form: "humanoid", species: "esleo", skin: "#ffe0d0", hair: "#e8862a", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["レオの作曲ソング", 248, "flame"], d1: "作曲の歌声で敵1体を遠距離から焼く。使用後は1ターン休む。20%の確率で相手を混乱状態にする。", s2: ["レオの楽譜嵐", 188, "wind"], d2: "楽譜の嵐で敵全体を遠距離から打つ。", ab: ["レオの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESIZUMI_NAMES = ["瀬名泉", "せないずみ", "セナイズミ", "瀬名泉（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の瀬名泉", "Izumi Sena", "あんスタの瀬名泉", "あんさんぶるスターズの瀬名泉"];
export function esizumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完璧主義のモデル", classId: "hero", elementId: "water", subElementId: "lovely", hp: 258, atk: 38, spd: 39, form: "humanoid", species: "esizumi", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["泉のモデルポーズ", 244, "water"], d1: "モデルポーズの閃光で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["泉のランウェイ", 186, "lovely"], d2: "ランウェイの歌声で敵全体を遠距離から魅了する。", ab: ["泉の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESRITSU_NAMES = ["朔間凛月", "さくまりつ", "サクマリツ", "朔間凛月（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の朔間凛月", "Ritsu Sakuma", "あんスタの朔間凛月", "あんさんぶるスターズの朔間凛月"];
export function esritsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠れるKnights", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 254, atk: 37, spd: 34, form: "humanoid", species: "esritsu", skin: "#fff0e8", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["凛月の子守唄ソング", 242, "dark"], d1: "子守唄の歌声で敵1体を遠距離から包む。20%の確率で相手を幻状態にする。", s2: ["凛月の夢の霧", 186, "psycho"], d2: "夢の霧で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["凛月の吸収", "与えたダメージの25%分、自分のHPを回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESARASHI_NAMES = ["鳴上嵐", "なるかみあらし", "ナルカミアラシ", "鳴上嵐（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の鳴上嵐", "Arashi Narukami", "あんスタの鳴上嵐", "あんさんぶるスターズの鳴上嵐"];
export function esarashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Knightsの美の化身", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 252, atk: 36, spd: 41, form: "humanoid", species: "esarashi", skin: "#ffe0d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#26355e", accent: "#f49ac1", s1: ["嵐の美貌ソング", 242, "lovely"], d1: "美貌の歌声で敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["嵐のメイクアップ", 158, "lovely"], d2: "メイクアップの微笑みで味方全体のHPを回復する。", ab: ["嵐の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESTSUKASA_NAMES = ["朱桜司", "すおうつかさ", "スオウツカサ", "朱桜司（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の朱桜司", "Tsukasa Suou", "あんスタの朱桜司", "あんさんぶるスターズの朱桜司"];
export function estsukasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誇り高き貴公子", classId: "knight", elementId: "brave", subElementId: "flame", hp: 260, atk: 38, spd: 37, form: "humanoid", species: "estsukasa", skin: "#ffe0d0", hair: "#c83a4a", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["司の騎士ソング", 246, "brave"], d1: "騎士の歌声で敵1体を近距離から打つ。", s2: ["司のKnights号令", 0, "brave"], d2: "Knightsの号令で味方全体のこうげきを1段階アップさせる。", ab: ["司の絆", "味方全員が立っている間、こうげきが1.2倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESNATSUME_NAMES = ["逆先夏目", "さかさきなつめ", "サカサキナツメ", "逆先夏目（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の逆先夏目", "Natsume Sakasaki", "あんスタの逆先夏目", "あんさんぶるスターズの逆先夏目"];
export function esnatsumeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Switchの魔法使い", classId: "mage", elementId: "psycho", subElementId: "flame", hp: 258, atk: 39, spd: 38, form: "humanoid", species: "esnatsume", skin: "#ffe0d0", hair: "#c83a3a", primary: "#5a2a7a", secondary: "#23232e", accent: "#f4c92f", s1: ["夏目の魔法ソング", 248, "psycho"], d1: "魔法の歌声で敵1体を遠距離から惑わす。使用後は1ターン休む。20%の確率で相手を幻状態にする。", s2: ["夏目の占い嵐", 188, "flame"], d2: "占いの嵐で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["夏目の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESTSUMUGI_NAMES = ["青葉つむぎ", "あおばつむぎ", "アオバツムギ", "青葉つむぎ（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の青葉つむぎ", "Tsumugi Aoba", "あんスタの青葉つむぎ", "あんさんぶるスターズの青葉つむぎ"];
export function estsumugiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかなSwitch", classId: "priest", elementId: "wind", subElementId: "psycho", hp: 256, atk: 36, spd: 35, form: "humanoid", species: "estsumugi", skin: "#ffe0d0", hair: "#3a5a8a", primary: "#2e7d6b", secondary: "#ffffff", accent: "#f4c92f", s1: ["つむぎの編み物ソング", 240, "wind"], d1: "編み物の歌声で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["つむぎの手当て", 176, "wind"], d2: "手当てで味方1体のHPを回復する。", ab: ["つむぎの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH66_CARDS: [string[], (name: string) => GeneratedCard][] = [[ESMIDORI_NAMES, esmidoriCard], [ESSHINOBU_NAMES, esshinobuCard], [ESREI_NAMES, esreiCard], [ESKAORU_NAMES, eskaoruCard], [ESKOGA_NAMES, eskogaCard], [ESADONIS_NAMES, esadonisCard], [ESNAZUNA_NAMES, esnazunaCard], [ESHAJIME_NAMES, eshajimeCard], [ESTOMOYA_NAMES, estomoyaCard], [ESMITSURU_NAMES, esmitsuruCard], [ESKEITO_NAMES, eskeitoCard], [ESKURO_NAMES, eskuroCard], [ESSOUMA_NAMES, essoumaCard], [ESLEO_NAMES, esleoCard], [ESIZUMI_NAMES, esizumiCard], [ESRITSU_NAMES, esritsuCard], [ESARASHI_NAMES, esarashiCard], [ESTSUKASA_NAMES, estsukasaCard], [ESNATSUME_NAMES, esnatsumeCard], [ESTSUMUGI_NAMES, estsumugiCard]];
export function batch66Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH66_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const ESSORA_NAMES = ["春川宙", "はるかわそら", "ハルカワソラ", "春川宙（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の春川宙", "Sora Harukawa", "あんスタの春川宙", "あんさんぶるスターズの春川宙"];
export function essoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "色彩のSwitch", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 248, atk: 36, spd: 43, form: "humanoid", species: "essora", skin: "#ffe0d0", hair: "#e8c85a", primary: "#0f766e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["宙の色彩ソング", 242, "wind"], d1: "色彩の歌声で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["宙の虹色嵐", 186, "psycho"], d2: "虹色の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["宙の先手", "常に先手で攻撃する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESMADARA_NAMES = ["三毛縞斑", "みけじままだら", "ミケジママダラ", "三毛縞斑（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の三毛縞斑", "Madara Mikejima", "あんスタの三毛縞斑", "あんさんぶるスターズの三毛縞斑"];
export function esmadaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "祭りのMaM", classId: "hero", elementId: "earth", subElementId: "battle", hp: 274, atk: 40, spd: 36, form: "humanoid", species: "esmadara", skin: "#ffe0d0", hair: "#8a4a2a", primary: "#d9c9a0", secondary: "#23232e", accent: "#d92b3a", s1: ["斑の祭りソング", 248, "earth"], d1: "祭りの歌声で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["斑の狐面嵐", 188, "battle"], d2: "狐面の舞で敵全体を近距離から薙ぎ払う。", ab: ["斑の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESNAGISA_NAMES = ["乱凪砂", "らんなぎさ", "ランナギサ", "乱凪砂（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の乱凪砂", "Nagisa Ran", "あんスタの乱凪砂", "あんさんぶるスターズの乱凪砂"];
export function esnagisaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Edenの神託", classId: "mage", elementId: "light", subElementId: "psycho", hp: 266, atk: 39, spd: 35, form: "humanoid", species: "esnagisa", skin: "#ffe0d0", hair: "#d8c9f0", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["凪砂の神託ソング", 250, "light"], d1: "神託の歌声で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["凪砂のEden号令", 0, "light"], d2: "Edenの号令で味方全体のこうげきを1段階アップさせる。", ab: ["凪砂の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESHIYORI_NAMES = ["巴日和", "ともえひより", "トモエヒヨリ", "巴日和（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の巴日和", "Hiyori Tomoe", "あんスタの巴日和", "あんさんぶるスターズの巴日和"];
export function eshiyoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽のEve", classId: "hero", elementId: "water", subElementId: "lovely", hp: 258, atk: 37, spd: 40, form: "humanoid", species: "eshiyori", skin: "#ffe0d0", hair: "#a8d8a8", primary: "#bfe8d8", secondary: "#e8862a", accent: "#b39ddb", s1: ["日和の太陽ソング", 244, "water"], d1: "太陽の歌声で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["日和の微笑み", 158, "lovely"], d2: "微笑みの歌声で味方全体のHPを回復する。", ab: ["日和の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESIBARA_NAMES = ["七種茨", "さえぐさいばら", "サエグサイバラ", "七種茨（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の七種茨", "Ibara Saegusa", "あんスタの七種茨", "あんさんぶるスターズの七種茨"];
export function esibaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "楽園の守護者", classId: "hero", elementId: "dark", subElementId: "faker", hp: 256, atk: 38, spd: 39, form: "humanoid", species: "esibara", skin: "#ffe0d0", hair: "#c83a5e", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["茨の営業ソング", 246, "dark"], d1: "営業の歌声で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["茨の包囲作戦", 186, "faker"], d2: "包囲作戦の歌声で敵全体を遠距離から打つ。", ab: ["茨の急所", "策士の勘でクリティカル率が30%になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESJUN_NAMES = ["漣ジュン", "さざなみじゅん", "サザナミジュン", "漣ジュン（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の漣ジュン", "Jun Sazanami", "あんスタの漣ジュン", "あんさんぶるスターズの漣ジュン"];
export function esjunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Edenの波", classId: "hero", elementId: "water", subElementId: "battle", hp: 262, atk: 39, spd: 38, form: "humanoid", species: "esjun", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["ジュンの波ソング", 246, "water"], d1: "波の歌声で敵1体を近距離から打つ。", s2: ["ジュンの手当て", 176, "water"], d2: "手当てで味方1体のHPを回復する。", ab: ["ジュンの執念", "ダメージを受けるたび、こうげきが1段階アップする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESHIIRO_NAMES = ["天城一彩", "あまぎひいろ", "アマギヒイロ", "天城一彩（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の天城一彩", "Hiiro Amagi", "あんスタの天城一彩", "あんさんぶるスターズの天城一彩"];
export function eshiiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真っ赤なツバメ", classId: "hero", elementId: "flame", subElementId: "brave", hp: 260, atk: 39, spd: 41, form: "humanoid", species: "eshiiro", skin: "#ffe0d0", hair: "#d92b3a", primary: "#23232e", secondary: "#f4c92f", accent: "#2a9d8f", s1: ["一彩の燕ソング", 248, "flame"], d1: "燕の歌声で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["一彩のALKALOID号令", 0, "brave"], d2: "ALKALOIDの号令で味方全体のこうげきを1段階アップさせる。", ab: ["一彩の絆", "味方全員が立っている間、こうげきが1.2倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESAIRA_NAMES = ["白鳥藍良", "しらとりあいら", "シラトリアイラ", "白鳥藍良（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の白鳥藍良", "Aira Shiratori", "あんスタの白鳥藍良", "あんさんぶるスターズの白鳥藍良"];
export function esairaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トゲあるラブリー", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 246, atk: 36, spd: 42, form: "humanoid", species: "esaira", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#2a9d8f", accent: "#f06292", s1: ["藍良のラブリーソング", 240, "lovely"], d1: "ラブリーな歌声で敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["藍良のハート嵐", 186, "wind"], d2: "ハートの嵐で敵全体を遠距離から打つ。", ab: ["藍良の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESMAYOI_NAMES = ["礼瀬マヨイ", "あやせまよい", "アヤセマヨイ", "礼瀬マヨイ（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の礼瀬マヨイ", "Mayoi Ayase", "あんスタの礼瀬マヨイ", "あんさんぶるスターズの礼瀬マヨイ"];
export function esmayoiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天井裏のALKALOID", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 252, atk: 37, spd: 44, form: "humanoid", species: "esmayoi", skin: "#ffe0d0", hair: "#5a3a7a", primary: "#26355e", secondary: "#2e7d32", accent: "#f4c92f", s1: ["マヨイの影ソング", 242, "dark"], d1: "影の歌声で敵1体を遠距離から包む。20%の確率で相手を幻状態にする。", s2: ["マヨイの天井裏嵐", 186, "psycho"], d2: "天井裏の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["マヨイの先手", "常に先手で攻撃する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESTATSUMI_NAMES = ["風早巽", "かぜはやたつみ", "カゼハヤタツミ", "風早巽（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の風早巽", "Tatsumi Kazehaya", "あんスタの風早巽", "あんさんぶるスターズの風早巽"];
export function estatsumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風のALKALOID", classId: "priest", elementId: "wind", subElementId: "light", hp: 264, atk: 38, spd: 36, form: "humanoid", species: "estatsumi", skin: "#ffe0d0", hair: "#3a9d7a", primary: "#ffffff", secondary: "#8a2a2a", accent: "#f4c92f", s1: ["巽の風ソング", 246, "wind"], d1: "風の歌声で敵1体を遠距離から打つ。", s2: ["巽の祈り", 158, "light"], d2: "祈りの歌声で味方全体のHPを回復する。", ab: ["巽の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESRINNE_NAMES = ["天城燐音", "あまぎりんね", "アマギリンネ", "天城燐音（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の天城燐音", "Rinne Amagi", "あんスタの天城燐音", "あんさんぶるスターズの天城燐音"];
export function esrinneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Crazy:Bの蜂", classId: "hero", elementId: "flame", subElementId: "faker", hp: 268, atk: 40, spd: 40, form: "humanoid", species: "esrinne", skin: "#ffe0d0", hair: "#e85a2a", primary: "#5a2a7a", secondary: "#f06292", accent: "#7cc74f", s1: ["燐音のギャンブルソング", 250, "flame"], d1: "ギャンブルの歌声で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手を混乱状態にする。", s2: ["燐音の蜂嵐", 188, "faker"], d2: "蜂の嵐で敵全体を近距離から薙ぎ払う。", ab: ["燐音の吸収", "与えたダメージの25%分、自分のHPを回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESHIMERU_NAMES = ["HiMERU", "ひめる", "ヒメル", "himeru", "HiMERU（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！のHiMERU", "あんスタのHiMERU", "あんさんぶるスターズのHiMERU"];
export function eshimeruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完璧なCrazy:B", classId: "hero", elementId: "psycho", subElementId: "metal", hp: 258, atk: 38, spd: 39, form: "humanoid", species: "eshimeru", skin: "#ffe0d0", hair: "#2a9dd8", primary: "#f6e3c0", secondary: "#23232e", accent: "#f4c92f", s1: ["HiMERUの完璧ソング", 246, "psycho"], d1: "完璧な歌声で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["HiMERUの鏡嵐", 186, "metal"], d2: "鏡の嵐で敵全体を遠距離から打つ。", ab: ["HiMERUの急所", "完璧な勘でクリティカル率が30%になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESKOHAKU_NAMES = ["桜河こはく", "おうかわこはく", "オウカワコハク", "桜河こはく（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の桜河こはく", "Kohaku Oukawa", "あんスタの桜河こはく", "あんさんぶるスターズの桜河こはく"];
export function eskohakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桜のCrazy:B", classId: "hero", elementId: "lovely", subElementId: "dark", hp: 250, atk: 37, spd: 43, form: "humanoid", species: "eskohaku", skin: "#ffe0d0", hair: "#f49ac1", primary: "#f8d8e8", secondary: "#5a2a7a", accent: "#d92b3a", s1: ["こはくの桜ソング", 242, "lovely"], d1: "桜の歌声で敵1体を近距離から打つ。", s2: ["こはくの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["こはくの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESNIKI_NAMES = ["椎名ニキ", "しいなにき", "シイナニキ", "椎名ニキ（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の椎名ニキ", "Niki Shiina", "あんスタの椎名ニキ", "あんさんぶるスターズの椎名ニキ"];
export function esnikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "料理人のCrazy:B", classId: "hero", elementId: "earth", subElementId: "flame", hp: 260, atk: 38, spd: 37, form: "humanoid", species: "esniki", skin: "#ffe0d0", hair: "#5a6a7a", primary: "#ffffff", secondary: "#5a4028", accent: "#e8862a", s1: ["ニキの料理ソング", 244, "earth"], d1: "料理の歌声で敵1体を近距離から打つ。", s2: ["ニキの香辛料嵐", 188, "flame"], d2: "香辛料の嵐で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["ニキの吸収", "与えたダメージの25%分、自分のHPを回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESKYUBI_NAMES = ["九尾の狐", "きゅうびのきつね", "キュウビノキツネ", "九尾の狐（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の九尾の狐", "Nine-Tailed Fox", "あんスタの九尾の狐", "あんさんぶるスターズの九尾の狐"];
export function eskyubiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "九尾の妖狐", classId: "monster", elementId: "flame", subElementId: "faker", hp: 272, atk: 40, spd: 38, form: "beast", species: "eskyubi", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f4c92f", accent: "#d92b3a", s1: ["九尾の妖炎", 250, "flame"], d1: "妖炎で敵1体を遠距離から焼く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["九尾の幻惑嵐", 188, "faker"], d2: "幻惑の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["九尾の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESJIN_NAMES = ["佐賀美陣", "さがみじん", "サガミジン", "佐賀美陣（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の佐賀美陣", "Jin Sagami", "あんスタの佐賀美陣", "あんさんぶるスターズの佐賀美陣"];
export function esjinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傍観する極楽ドクター", classId: "priest", elementId: "earth", subElementId: "water", hp: 266, atk: 36, spd: 34, form: "humanoid", species: "esjin", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#26355e", secondary: "#ffffff", accent: "#2e7d32", s1: ["陣の保健室ソング", 240, "earth"], d1: "保健室の歌声で敵1体を遠距離から打つ。", s2: ["陣の手当て", 176, "earth"], d2: "手当てで味方1体のHPを回復する。", ab: ["陣の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const ESAKIOMI_NAMES = ["椚章臣", "くぬぎあきおみ", "クヌギアキオミ", "椚章臣（あんさんぶるスターズ！！）", "あんさんぶるスターズ！！の椚章臣", "Akiomi Kunugi", "あんスタの椚章臣", "あんさんぶるスターズの椚章臣"];
export function esakiomiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷徹な審判者", classId: "knight", elementId: "metal", subElementId: "brave", hp: 262, atk: 38, spd: 35, form: "humanoid", species: "esakiomi", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#2e7d32", s1: ["章臣の指導ソング", 244, "metal"], d1: "指導の歌声で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["章臣の生徒指導号令", 0, "brave"], d2: "生徒指導の号令で味方全体のこうげきを1段階アップさせる。", ab: ["章臣の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。アンサンブルの共鳴：自分以外のあんさんぶるスターズ！！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWRIDDLE_NAMES = ["リドル・ローズハート", "リドルローズハート", "りどる・ろーずはーと", "りどるろーずはーと", "リドルローズハート", "リドル・ローズハート（ツイステッドワンダーランド）", "ツイステッドワンダーランドのリドル・ローズハート", "ツイステのリドル・ローズハート", "ツイステのリドルローズハート", "Riddle Rosehearts"];
export function twriddleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハーツラビュルの寮長", classId: "mage", elementId: "flame", subElementId: "brave", hp: 256, atk: 39, spd: 38, form: "humanoid", species: "twriddle", skin: "#ffe0d0", hair: "#c83a3a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["リドルの首はね魔法", 248, "flame"], d1: "首はねの魔法で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["リドルの薔薇嵐", 188, "brave"], d2: "薔薇の嵐で敵全体を遠距離から打つ。", ab: ["リドルの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ハーツラビュルの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWACE_NAMES = ["エース・トラッポラ", "エーストラッポラ", "えーす・とらっぽら", "えーすとらっぽら", "エーストラッポラ", "エース・トラッポラ（ツイステッドワンダーランド）", "ツイステッドワンダーランドのエース・トラッポラ", "ツイステのエース・トラッポラ", "ツイステのエーストラッポラ", "Ace Trappola"];
export function twaceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハートの悪戯者", classId: "hero", elementId: "wind", subElementId: "faker", hp: 250, atk: 37, spd: 44, form: "humanoid", species: "twace", skin: "#ffe0d0", hair: "#a85a3a", primary: "#d92b3a", secondary: "#23232e", accent: "#ffffff", s1: ["エースのトランプ魔法", 242, "wind"], d1: "トランプの魔法で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["エースの悪戯嵐", 186, "faker"], d2: "悪戯の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["エースの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ハーツラビュルの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWDEUCE_NAMES = ["デュース・スペード", "デューススペード", "でゅーす・すぺーど", "でゅーすすぺーど", "デューススペード", "デュース・スペード（ツイステッドワンダーランド）", "ツイステッドワンダーランドのデュース・スペード", "ツイステのデュース・スペード", "ツイステのデューススペード", "Deuce Spade"];
export function twdeuceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スペードの優等生", classId: "hero", elementId: "water", subElementId: "battle", hp: 264, atk: 39, spd: 36, form: "humanoid", species: "twdeuce", skin: "#ffe0d0", hair: "#26355e", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["デュースのスペード魔法", 246, "water"], d1: "スペードの魔法で敵1体を近距離から打つ。", s2: ["デュースの手当て", 176, "water"], d2: "手当てで味方1体のHPを回復する。", ab: ["デュースの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。ハーツラビュルの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH67_CARDS: [string[], (name: string) => GeneratedCard][] = [[ESSORA_NAMES, essoraCard], [ESMADARA_NAMES, esmadaraCard], [ESNAGISA_NAMES, esnagisaCard], [ESHIYORI_NAMES, eshiyoriCard], [ESIBARA_NAMES, esibaraCard], [ESJUN_NAMES, esjunCard], [ESHIIRO_NAMES, eshiiroCard], [ESAIRA_NAMES, esairaCard], [ESMAYOI_NAMES, esmayoiCard], [ESTATSUMI_NAMES, estatsumiCard], [ESRINNE_NAMES, esrinneCard], [ESHIMERU_NAMES, eshimeruCard], [ESKOHAKU_NAMES, eskohakuCard], [ESNIKI_NAMES, esnikiCard], [ESKYUBI_NAMES, eskyubiCard], [ESJIN_NAMES, esjinCard], [ESAKIOMI_NAMES, esakiomiCard], [TWRIDDLE_NAMES, twriddleCard], [TWACE_NAMES, twaceCard], [TWDEUCE_NAMES, twdeuceCard]];
export function batch67Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH67_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const TWTREY_NAMES = ["トレイ・クローバー", "トレイクローバー", "とれい・くろーばー", "とれいくろーばー", "トレイクローバー", "トレイ・クローバー（ツイステッドワンダーランド）", "ツイステッドワンダーランドのトレイ・クローバー", "ツイステのトレイ・クローバー", "ツイステのトレイクローバー", "Trey Clover"];
export function twtreyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハーツラビュルの副寮長", classId: "priest", elementId: "wind", subElementId: "lovely", hp: 258, atk: 37, spd: 36, form: "humanoid", species: "twtrey", skin: "#ffe0d0", hair: "#2e7d32", primary: "#ffffff", secondary: "#d92b3a", accent: "#2e7d32", s1: ["トレイのクローバー魔法", 244, "wind"], d1: "クローバーの魔法で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["トレイのケーキ分け", 158, "lovely"], d2: "手作りケーキを分けて味方全体のHPを回復する。", ab: ["トレイの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWCATER_NAMES = ["ケイト・ダイヤモンド", "ケイトダイヤモンド", "けいと・だいやもんど", "けいとだいやもんど", "ケイトダイヤモンド", "ケイト・ダイヤモンド（ツイステッドワンダーランド）", "ツイステッドワンダーランドのケイト・ダイヤモンド", "ツイステのケイト・ダイヤモンド", "ツイステのケイトダイヤモンド", "Cater Diamond"];
export function twcaterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダイヤのムードメーカー", classId: "hero", elementId: "faker", subElementId: "wind", hp: 250, atk: 37, spd: 43, form: "humanoid", species: "twcater", skin: "#ffe0d0", hair: "#e8862a", primary: "#d92b3a", secondary: "#23232e", accent: "#ffffff", s1: ["ケイトの分身魔法", 242, "faker"], d1: "分身の魔法で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["ケイトの自撮り嵐", 186, "wind"], d2: "自撮りの閃光で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["ケイトの先手", "常に先手で攻撃する。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWLEONA_NAMES = ["レオナ・キングスカラー", "レオナキングスカラー", "れおな・きんぐすからー", "れおなきんぐすからー", "レオナキングスカラー", "レオナ・キングスカラー（ツイステッドワンダーランド）", "ツイステッドワンダーランドのレオナ・キングスカラー", "ツイステのレオナ・キングスカラー", "ツイステのレオナキングスカラー", "Leona Kingscholar"];
export function twleonaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サバナクローの寮長", classId: "hero", elementId: "earth", subElementId: "dark", hp: 272, atk: 40, spd: 35, form: "humanoid", species: "twleona", skin: "#ffe0d0", hair: "#5a4028", primary: "#f4c92f", secondary: "#23232e", accent: "#2e7d32", s1: ["レオナの砂化魔法", 250, "earth"], d1: "砂化の魔法で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["レオナの咆哮", 188, "dark"], d2: "獅子の咆哮で敵全体を遠距離から圧倒する。", ab: ["レオナの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWJACK_NAMES = ["ジャック・ハウル", "ジャックハウル", "じゃっく・はうる", "じゃっくはうる", "ジャックハウル", "ジャック・ハウル（ツイステッドワンダーランド）", "ツイステッドワンダーランドのジャック・ハウル", "ツイステのジャック・ハウル", "ツイステのジャックハウル", "Jack Howl"];
export function twjackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高の狼", classId: "hero", elementId: "battle", subElementId: "earth", hp: 276, atk: 40, spd: 34, form: "humanoid", species: "twjack", skin: "#ffe0d0", hair: "#d8dce8", primary: "#f4c92f", secondary: "#23232e", accent: "#8a5a3a", s1: ["ジャックの狼拳", 248, "battle"], d1: "狼の拳で敵1体を近距離から打つ。", s2: ["ジャックの手当て", 176, "battle"], d2: "手当てで味方1体のHPを回復する。", ab: ["ジャックの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWRUGGIE_NAMES = ["ラギー・ブッチ", "ラギーブッチ", "らぎー・ぶっち", "らぎーぶっち", "ラギーブッチ", "ラギー・ブッチ（ツイステッドワンダーランド）", "ツイステッドワンダーランドのラギー・ブッチ", "ツイステのラギー・ブッチ", "ツイステのラギーブッチ", "Ruggie Bucchi"];
export function twruggieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑うハイエナ", classId: "assassin", elementId: "faker", subElementId: "earth", hp: 248, atk: 37, spd: 45, form: "humanoid", species: "twruggie", skin: "#ffe0d0", hair: "#d9c9a0", primary: "#f4c92f", secondary: "#5a4028", accent: "#d92b3a", s1: ["ラギーの物真似魔法", 240, "faker"], d1: "物真似の魔法で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["ラギーのドーナツ嵐", 186, "earth"], d2: "ドーナツの嵐で敵全体を遠距離から打つ。", ab: ["ラギーの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWAZUL_NAMES = ["アズール・アーシェングロット", "アズールアーシェングロット", "あずーる・あーしぇんぐろっと", "あずーるあーしぇんぐろっと", "アズールアーシェングロット", "アズール・アーシェングロット（ツイステッドワンダーランド）", "ツイステッドワンダーランドのアズール・アーシェングロット", "ツイステのアズール・アーシェングロット", "ツイステのアズールアーシェングロット", "Azul Ashengrotto"];
export function twazulCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オクタヴィネルの寮長", classId: "mage", elementId: "water", subElementId: "faker", hp: 262, atk: 39, spd: 36, form: "humanoid", species: "twazul", skin: "#ffe0d0", hair: "#c9c2e8", primary: "#23232e", secondary: "#5a2a7a", accent: "#7cc7ff", s1: ["アズールの契約魔法", 248, "water"], d1: "契約の魔法で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["アズールの墨嵐", 188, "faker"], d2: "墨の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["アズールの急所", "商才の勘でクリティカル率が30%になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWJADE_NAMES = ["ジェイド・リーチ", "ジェイドリーチ", "じぇいど・りーち", "じぇいどりーち", "ジェイドリーチ", "ジェイド・リーチ（ツイステッドワンダーランド）", "ツイステッドワンダーランドのジェイド・リーチ", "ツイステのジェイド・リーチ", "ツイステのジェイドリーチ", "Jade Leech"];
export function twjadeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかなウツボ", classId: "hero", elementId: "water", subElementId: "dark", hp: 260, atk: 38, spd: 38, form: "humanoid", species: "twjade", skin: "#ffe0d0", hair: "#2a9d8f", primary: "#23232e", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["ジェイドの毒キノコ魔法", 246, "water"], d1: "毒キノコの魔法で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ジェイドの深海嵐", 188, "dark"], d2: "深海の嵐で敵全体を遠距離から包む。", ab: ["ジェイドの吸収", "与えたダメージの25%分、自分のHPを回復する。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWFLOYD_NAMES = ["フロイド・リーチ", "フロイドリーチ", "ふろいど・りーち", "ふろいどりーち", "フロイドリーチ", "フロイド・リーチ（ツイステッドワンダーランド）", "ツイステッドワンダーランドのフロイド・リーチ", "ツイステのフロイド・リーチ", "ツイステのフロイドリーチ", "Floyd Leech"];
export function twfloydCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "気分屋のウツボ", classId: "hero", elementId: "water", subElementId: "battle", hp: 264, atk: 40, spd: 39, form: "humanoid", species: "twfloyd", skin: "#ffe0d0", hair: "#2a9d8f", primary: "#23232e", secondary: "#5a2a7a", accent: "#7cc7ff", s1: ["フロイドの締め付け", 248, "battle"], d1: "締め付けで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["フロイドの気分嵐", 188, "water"], d2: "気分の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["フロイドの執念", "ダメージを受けるたび、こうげきが1段階アップする。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWKALIM_NAMES = ["カリム・アルアジーム", "カリムアルアジーム", "かりむ・あるあじーむ", "かりむあるあじーむ", "カリムアルアジーム", "カリム・アルアジーム（ツイステッドワンダーランド）", "ツイステッドワンダーランドのカリム・アルアジーム", "ツイステのカリム・アルアジーム", "ツイステのカリムアルアジーム", "Kalim Al-Asim"];
export function twkalimCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スカラビアの寮長", classId: "hero", elementId: "water", subElementId: "lovely", hp: 254, atk: 37, spd: 40, form: "humanoid", species: "twkalim", skin: "#ffe0d0", hair: "#ffffff", primary: "#d92b3a", secondary: "#f4c92f", accent: "#ffffff", s1: ["カリムのオアシス魔法", 242, "water"], d1: "オアシスの魔法で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["カリムの宴", 158, "lovely"], d2: "宴の歓声で味方全体のHPを回復する。", ab: ["カリムの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWJAMIL_NAMES = ["ジャミル・バイパー", "ジャミルバイパー", "じゃみる・ばいぱー", "じゃみるばいぱー", "ジャミルバイパー", "ジャミル・バイパー（ツイステッドワンダーランド）", "ツイステッドワンダーランドのジャミル・バイパー", "ツイステのジャミル・バイパー", "ツイステのジャミルバイパー", "Jamil Viper"];
export function twjamilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛇の従者", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 258, atk: 39, spd: 42, form: "humanoid", species: "twjamil", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ジャミルの洗脳魔法", 248, "dark"], d1: "洗脳の魔法で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["ジャミルの蛇嵐", 188, "faker"], d2: "蛇の嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["ジャミルの急所", "蛇の勘でクリティカル率が30%になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWVIL_NAMES = ["ヴィル・シェーンハイト", "ヴィルシェーンハイト", "ゔぃる・しぇーんはいと", "ゔぃるしぇーんはいと", "ヴィルシェーンハイト", "ヴィル・シェーンハイト（ツイステッドワンダーランド）", "ツイステッドワンダーランドのヴィル・シェーンハイト", "ツイステのヴィル・シェーンハイト", "ツイステのヴィルシェーンハイト", "Vil Schoenheit"];
export function twvilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ポムフィオーレの寮長", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 262, atk: 39, spd: 37, form: "humanoid", species: "twvil", skin: "#ffe0d0", hair: "#e8c85a", primary: "#5a2a7a", secondary: "#23232e", accent: "#d92b3a", s1: ["ヴィルの毒林檎魔法", 248, "lovely"], d1: "毒林檎の魔法で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ヴィルの美貌嵐", 188, "dark"], d2: "美貌の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["ヴィルの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEPEL_NAMES = ["エペル・フェルミエ", "エペルフェルミエ", "えぺる・ふぇるみえ", "えぺるふぇるみえ", "エペルフェルミエ", "エペル・フェルミエ（ツイステッドワンダーランド）", "ツイステッドワンダーランドのエペル・フェルミエ", "ツイステのエペル・フェルミエ", "ツイステのエペルフェルミエ", "Epel Felmier"];
export function twepelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒林檎の少年", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 246, atk: 36, spd: 41, form: "humanoid", species: "twepel", skin: "#ffe0d0", hair: "#b39ddb", primary: "#5a2a7a", secondary: "#23232e", accent: "#d92b3a", s1: ["エペルの林檎魔法", 240, "wind"], d1: "林檎の魔法で敵1体を遠距離から打つ。", s2: ["エペルの手当て", 176, "wind"], d2: "手当てで味方1体のHPを回復する。", ab: ["エペルの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWROOK_NAMES = ["ルーク・ハント", "ルークハント", "るーく・はんと", "るーくはんと", "ルークハント", "ルーク・ハント（ツイステッドワンダーランド）", "ツイステッドワンダーランドのルーク・ハント", "ツイステのルーク・ハント", "ツイステのルークハント", "Rook Hunt"];
export function twrookCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美の狩人", classId: "hero", elementId: "wind", subElementId: "brave", hp: 256, atk: 38, spd: 44, form: "humanoid", species: "twrook", skin: "#ffe0d0", hair: "#e8c85a", primary: "#5a2a7a", secondary: "#8a5a3a", accent: "#2e7d32", s1: ["ルークの狩猟弓", 246, "wind"], d1: "狩猟の弓で敵1体を遠距離から射る。20%の確率で相手を麻痺状態にする。", s2: ["ルークの矢嵐", 188, "brave"], d2: "矢の嵐で敵全体を遠距離から射る。", ab: ["ルークの先手", "常に先手で攻撃する。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWIDIA_NAMES = ["イデア・シュラウド", "イデアシュラウド", "いでぃあ・しゅらうど", "いでぃあしゅらうど", "イデアシュラウド", "イデア・シュラウド（ツイステッドワンダーランド）", "ツイステッドワンダーランドのイデア・シュラウド", "ツイステのイデア・シュラウド", "ツイステのイデアシュラウド", "Idia Shroud"];
export function twidiaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イグニハイドの寮長", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 252, atk: 40, spd: 34, form: "humanoid", species: "twidia", skin: "#ffe0d0", hair: "#57b7e8", primary: "#23232e", secondary: "#57b7e8", accent: "#f4c92f", s1: ["イデアの冥府魔法", 250, "flame"], d1: "冥府の魔法で敵1体を遠距離から焼く。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["イデアのゲーム嵐", 188, "psycho"], d2: "ゲームの嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["イデアの急所", "解析の勘でクリティカル率が30%になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWORTHO_NAMES = ["オルト・シュラウド", "オルトシュラウド", "おると・しゅらうど", "おるとしゅらうど", "オルトシュラウド", "オルト・シュラウド（ツイステッドワンダーランド）", "ツイステッドワンダーランドのオルト・シュラウド", "ツイステのオルト・シュラウド", "ツイステのオルトシュラウド", "Ortho Shroud"];
export function tworthoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎髪の弟", classId: "hero", elementId: "metal", subElementId: "flame", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "twortho", skin: "#ffe0d0", hair: "#57b7e8", primary: "#ffffff", secondary: "#23232e", accent: "#57b7e8", s1: ["オルトのビーム砲", 246, "metal"], d1: "ビーム砲で敵1体を遠距離から撃つ。20%の確率で相手をやけど状態にする。", s2: ["オルトの手当て", 176, "metal"], d2: "手当てで味方1体のHPを回復する。", ab: ["オルトの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWMALLEUS_NAMES = ["マレウス・ドラコニア", "マレウスドラコニア", "まれうす・どらこにあ", "まれうすどらこにあ", "マレウスドラコニア", "マレウス・ドラコニア（ツイステッドワンダーランド）", "ツイステッドワンダーランドのマレウス・ドラコニア", "ツイステのマレウス・ドラコニア", "ツイステのマレウスドラコニア", "Malleus Draconia"];
export function twmalleusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ディアソムニアの寮長", classId: "mage", elementId: "dragon", subElementId: "dark", hp: 278, atk: 40, spd: 36, form: "humanoid", species: "twmalleus", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#2e7d32", accent: "#7cc74f", s1: ["マレウスの茨魔法", 252, "dragon"], d1: "茨の魔法で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["マレウスの雷嵐", 190, "dark"], d2: "雷の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["マレウスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWLILIA_NAMES = ["リリア・ヴァンルージュ", "リリアヴァンルージュ", "りりあ・ゔぁんるーじゅ", "りりあゔぁんるーじゅ", "リリアヴァンルージュ", "リリア・ヴァンルージュ（ツイステッドワンダーランド）", "ツイステッドワンダーランドのリリア・ヴァンルージュ", "ツイステのリリア・ヴァンルージュ", "ツイステのリリアヴァンルージュ", "Lilia Vanrouge"];
export function twliliaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蝙蝠の古参", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 254, atk: 38, spd: 45, form: "humanoid", species: "twlilia", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#2e7d32", accent: "#d92b5e", s1: ["リリアの蝙蝠魔法", 244, "dark"], d1: "蝙蝠の魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["リリアの悪戯嵐", 186, "wind"], d2: "悪戯の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["リリアの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWSILVER_NAMES = ["シルバー（ツイステッドワンダーランド）", "シルバー（ツイステ）", "ツイステッドワンダーランドのシルバー", "ツイステのシルバー", "しるばー", "ツイステのしるばー", "Silver", "Silver (Twisted Wonderland)"];
export function twsilverCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠れる騎士", classId: "knight", elementId: "brave", subElementId: "light", hp: 262, atk: 39, spd: 35, form: "humanoid", species: "twsilver", skin: "#ffe0d0", hair: "#c9d2e0", primary: "#23232e", secondary: "#2e7d32", accent: "#7cc7ff", s1: ["シルバーの剣魔法", 246, "brave"], d1: "剣の魔法で敵1体を近距離から打つ。", s2: ["シルバーの号令", 0, "light"], d2: "騎士の号令で味方全体のこうげきを1段階アップさせる。", ab: ["シルバーの絆", "味方全員が立っている間、こうげきが1.2倍になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWSEBEK_NAMES = ["セベク・ジグボルト", "セベクジグボルト", "せべく・じぐぼると", "せべくじぐぼると", "セベクジグボルト", "セベク・ジグボルト（ツイステッドワンダーランド）", "ツイステッドワンダーランドのセベク・ジグボルト", "ツイステのセベク・ジグボルト", "ツイステのセベクジグボルト", "Sebek Zigvolt"];
export function twsebekCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忠誠のワニ", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 260, atk: 39, spd: 38, form: "humanoid", species: "twsebek", skin: "#ffe0d0", hair: "#7cc74f", primary: "#23232e", secondary: "#2e7d32", accent: "#f4c92f", s1: ["セベクの雷魔法", 246, "thunder"], d1: "雷の魔法で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["セベクの大声嵐", 188, "battle"], d2: "大声の嵐で敵全体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", ab: ["セベクの執念", "ダメージを受けるたび、こうげきが1段階アップする。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWCROWLEY_NAMES = ["ディア・クロウリー", "ディアクロウリー", "でぃあ・くろうりー", "でぃあくろうりー", "ディアクロウリー", "ディア・クロウリー（ツイステッドワンダーランド）", "ツイステッドワンダーランドのディア・クロウリー", "ツイステのディア・クロウリー", "ツイステのディアクロウリー", "Dire Crowley"];
export function twcrowleyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鴉の学園長", classId: "mage", elementId: "dark", subElementId: "faker", hp: 266, atk: 38, spd: 37, form: "humanoid", species: "twcrowley", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#26355e", accent: "#f4c92f", s1: ["クロウリーの鏡魔法", 246, "dark"], d1: "鏡の魔法で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["クロウリーの学園長号令", 0, "faker"], d2: "学園長の号令で味方全体のこうげきを1段階アップさせる。", ab: ["クロウリーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH68_CARDS: [string[], (name: string) => GeneratedCard][] = [[TWTREY_NAMES, twtreyCard], [TWCATER_NAMES, twcaterCard], [TWLEONA_NAMES, twleonaCard], [TWJACK_NAMES, twjackCard], [TWRUGGIE_NAMES, twruggieCard], [TWAZUL_NAMES, twazulCard], [TWJADE_NAMES, twjadeCard], [TWFLOYD_NAMES, twfloydCard], [TWKALIM_NAMES, twkalimCard], [TWJAMIL_NAMES, twjamilCard], [TWVIL_NAMES, twvilCard], [TWEPEL_NAMES, twepelCard], [TWROOK_NAMES, twrookCard], [TWIDIA_NAMES, twidiaCard], [TWORTHO_NAMES, tworthoCard], [TWMALLEUS_NAMES, twmalleusCard], [TWLILIA_NAMES, twliliaCard], [TWSILVER_NAMES, twsilverCard], [TWSEBEK_NAMES, twsebekCard], [TWCROWLEY_NAMES, twcrowleyCard]];
export function batch68Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH68_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
