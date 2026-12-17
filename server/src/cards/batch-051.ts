// @ts-nocheck
// バッチ51: 白猫プロジェクト残り2枚＋ラスト・オブ・アス18枚
// カードデータ（作品別ファイル。旧 generate.ts L15246-L15343）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ51: 白猫プロジェクト残り2枚＋ラスト・オブ・アス18枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可。テス／ビル／ヘンリー／
// サム／ジェシー／オーウェン／メルは裸名が他作品と衝突するため
// 作品名つきが正式名で、collisions.ts に候補登録（ジョエル／
// エリー／トミー／アビーの裸名も候補登録）。各キャラ画像を1人ずつ
// 調べ、生成ドット絵18枚（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有（ジョエル・ミラー／エリー・ウィリアムズは
// 絵未生成）。白猫「ルーン共鳴」（battle.tsx snRuneMult）と
// ラスト・オブ・アス「生存者の本能」（HP半分以下で与ダメージ
// +15%、battle.tsx tlSurvivorMult）。
export const SNFENEKKA_NAMES = ["フェネッカ", "ふぇねっか", "フェネッカ（白猫プロジェクト）", "白猫プロジェクトのフェネッカ", "Fenecca (Shironeko Project)"];
export function snfenekkaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シガーファングの新卒団員", classId: "hero", elementId: "flame", subElementId: "battle", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "snfenekka", skin: "#ffe8e0", hair: "#f07f2e", primary: "#23232e", secondary: "#ffffff", accent: "#f06292", s1: ["フェネッカのメリケン", 232, "battle"], d1: "メリケンサックの拳で敵1体を近距離から殴りつける。25%の確率で相手を興奮状態にする。", s2: ["星飾りの号令", 0, "lovely"], d2: "元気な号令で味方全体のこうげきを1段階アップさせる。", ab: ["フェネッカの身捌き", "25%の確率で攻撃を回避する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNKORUNE_NAMES = ["コルネ", "ころね", "コルネ（白猫プロジェクト）", "白猫プロジェクトのコルネ", "Korune (Shironeko Project)"];
export function snkoruneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剛剣ルグノスの使い手", classId: "knight", elementId: "flame", subElementId: "metal", hp: 266, atk: 39, spd: 34, form: "humanoid", species: "snkorune", skin: "#ffe8e0", hair: "#d92b6a", primary: "#5e2a8a", secondary: "#23232e", accent: "#f4c92f", s1: ["ひねくレーザー", 240, "flame"], d1: "剛剣ルグノスの炎のレーザーで敵1体を遠距離から貫く。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["目利きインパクト", 168, "flame"], d2: "ルグノスを振り回す炎の衝撃で敵全体を遠距離から焼く。", ab: ["コルネの急所", "クリティカル率が30%になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const TLJOEL_NAMES = ["ジョエル・ミラー", "ジョエルミラー", "じょえる・みらー", "じょえるみらー", "ジョエル（ラスト・オブ・アス）", "ラスト・オブ・アスのジョエル", "Joel Miller"];
export function tljoelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テキサスの密輸業者", classId: "hero", elementId: "battle", subElementId: "earth", hp: 282, atk: 40, spd: 30, form: "humanoid", species: "tljoel", skin: "#f2c79b", hair: "#5a4a3a", primary: "#6d4c41", secondary: "#3a3a4a", accent: "#8d99b8", s1: ["ジョエルのショットガン", 244, "metal"], d1: "ショットガンの至近射撃で敵1体を遠距離から撃ち抜く。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["レンガ投げ", 196, "earth"], d2: "拾ったレンガを投げつけて敵1体を遠距離から怯ませる。", ab: ["ジョエルの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLELLIE_NAMES = ["エリー・ウィリアムズ", "エリーウィリアムズ", "えりー・うぃりあむず", "えりーうぃりあむず", "エリー（ラスト・オブ・アス）", "ラスト・オブ・アスのエリー", "Ellie Williams"];
export function tlellieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "免疫を持つ少女", classId: "hero", elementId: "brave", subElementId: "wind", hp: 256, atk: 37, spd: 38, form: "humanoid", species: "tlellie", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2e5a3a", secondary: "#5a5a72", accent: "#d92b3a", s1: ["エリーのナイフ", 226, "battle"], d1: "飛び出しナイフで敵1体を近距離から切りつける。", s2: ["エリーの弓矢", 214, "wind"], d2: "弓矢で敵1体を遠距離から静かに射抜く。", ab: ["エリーの身捌き", "25%の確率で攻撃を回避する。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLTESS_NAMES = ["テス（ラスト・オブ・アス）", "ラスト・オブ・アスのテス", "てす（らすと・おぶ・あす）", "Tess (The Last of Us)"];
export function tltessCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボストンの密輸業者", classId: "hero", elementId: "dark", subElementId: "metal", hp: 262, atk: 38, spd: 34, form: "humanoid", species: "tltess", skin: "#f2c79b", hair: "#3a2a1a", primary: "#6d4c41", secondary: "#23232e", accent: "#c0c8d4", s1: ["テスの拳銃", 230, "metal"], d1: "拳銃の速射で敵1体を遠距離から撃ち抜く。", s2: ["テスの交渉術", 0, "psycho"], d2: "したたかな交渉で敵全体のこうげきを1段階低下させる。", ab: ["テスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLTOMMY_NAMES = ["トミー・ミラー", "トミーミラー", "とみー・みらー", "とみーみらー", "トミー（ラスト・オブ・アス）", "ラスト・オブ・アスのトミー", "Tommy Miller"];
export function tltommyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャクソンの狙撃手", classId: "knight", elementId: "brave", subElementId: "metal", hp: 272, atk: 39, spd: 33, form: "humanoid", species: "tltommy", skin: "#f2c79b", hair: "#8a6a4a", primary: "#2a4d9b", secondary: "#7a2a2a", accent: "#c0c8d4", s1: ["トミーのライフル", 242, "metal"], d1: "スコープライフルの狙撃で敵1体を遠距離から撃ち抜く。使用後は1ターン休む。", s2: ["ジャクソンの号令", 0, "brave"], d2: "ジャクソンの巡回隊の号令で味方全体のこうげきを1段階アップさせる。", ab: ["トミーの絆", "味方全員が立っている間、こうげきが1.2倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLMARLENE_NAMES = ["マーリーン", "まーりーん", "マーリーン（ラスト・オブ・アス）", "ラスト・オブ・アスのマーリーン", "Marlene (The Last of Us)"];
export function tlmarleneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ファイアフライのリーダー", classId: "hero", elementId: "light", subElementId: "brave", hp: 264, atk: 38, spd: 35, form: "humanoid", species: "tlmarlene", skin: "#8a5a3a", hair: "#1a1a22", primary: "#4a5a3a", secondary: "#23232e", accent: "#f4c92f", s1: ["マーリーンの拳銃", 228, "metal"], d1: "拳銃で敵1体を遠距離から撃ち抜く。", s2: ["ファイアフライの号令", 0, "light"], d2: "ファイアフライの号令で味方全体のこうげきを1段階アップさせる。", ab: ["マーリーンの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLBILL_NAMES = ["ビル（ラスト・オブ・アス）", "ラスト・オブ・アスのビル", "びる（らすと・おぶ・あす）", "Bill (The Last of Us)"];
export function tlbillCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リンカーンの生存者", classId: "hero", elementId: "earth", subElementId: "metal", hp: 278, atk: 39, spd: 27, form: "humanoid", species: "tlbill", skin: "#f2c79b", hair: "#8a8a9a", primary: "#7a2a2a", secondary: "#2e5a3a", accent: "#c0c8d4", s1: ["ビルのショットガン", 238, "metal"], d1: "ショットガンで敵1体を遠距離から吹き飛ばす。", s2: ["釘爆弾", 164, "metal"], d2: "仕掛けた釘爆弾を起爆して敵全体を遠距離から巻き込む。20%の確率で相手を麻痺状態にする。", ab: ["ビルの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLHENRY_NAMES = ["ヘンリー（ラスト・オブ・アス）", "ラスト・オブ・アスのヘンリー", "へんりー（らすと・おぶ・あす）", "Henry (The Last of Us)"];
export function tlhenryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハートフォードの兄", classId: "hero", elementId: "brave", subElementId: "wind", hp: 266, atk: 37, spd: 36, form: "humanoid", species: "tlhenry", skin: "#6d4c2a", hair: "#1a1a22", primary: "#e8dcc0", secondary: "#5a5a72", accent: "#38bdf8", s1: ["ヘンリーの拳銃", 224, "metal"], d1: "拳銃で敵1体を遠距離から撃ち抜く。", s2: ["ヘンリーの手当て", 168, "light"], d2: "弟を守る兄の手当てで味方1体のHPを回復する。", ab: ["ヘンリーの絆", "味方全員が立っている間、こうげきが1.2倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLSAM_NAMES = ["サム（ラスト・オブ・アス）", "ラスト・オブ・アスのサム", "さむ（らすと・おぶ・あす）", "Sam (The Last of Us)"];
export function tlsamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロボット好きの少年", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 244, atk: 34, spd: 40, form: "humanoid", species: "tlsam", skin: "#6d4c2a", hair: "#1a1a22", primary: "#4a5a3a", secondary: "#e8dcc0", accent: "#38bdf8", s1: ["サムのダッシュ", 202, "wind"], d1: "素早いダッシュで敵1体に近距離から体当たりする。", s2: ["おもちゃのロボット", 0, "lovely"], d2: "おもちゃのロボットを見せて味方全体のこうげきを1段階アップさせる。", ab: ["サムの身捌き", "25%の確率で攻撃を回避する。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLRILEY_NAMES = ["ライリー", "らいりー", "ライリー・エイベル", "ライリーエイベル", "ライリー（ラスト・オブ・アス）", "ラスト・オブ・アスのライリー", "Riley Abel"];
export function tlrileyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ファイアフライの少女", classId: "hero", elementId: "faker", subElementId: "wind", hp: 250, atk: 35, spd: 39, form: "humanoid", species: "tlriley", skin: "#a86a42", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#e8dcc0", accent: "#f4c92f", s1: ["ライリーのナイフ", 216, "battle"], d1: "ナイフで敵1体を近距離から切りつける。", s2: ["水鉄砲バトル", 156, "water"], d2: "水鉄砲の水しぶきで敵全体を遠距離から翻弄する。20%の確率で相手を混乱状態にする。", ab: ["ライリーの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLDAVID_NAMES = ["デビッド", "でびっど", "デビッド（ラスト・オブ・アス）", "ラスト・オブ・アスのデビッド", "David (The Last of Us)"];
export function tldavidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シルバーレイクの指導者", classId: "hero", elementId: "horror", subElementId: "dark", hp: 274, atk: 40, spd: 31, form: "humanoid", species: "tldavid", skin: "#f2c79b", hair: "#5a4a3a", primary: "#23232e", secondary: "#7a3a2a", accent: "#c0c8d4", s1: ["デビッドのマチェーテ", 246, "battle"], d1: "マチェーテで敵1体を近距離から斬りつける。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["デビッドの説教", 0, "horror"], d2: "静かな説教で敵全体のこうげきを1段階低下させる。", ab: ["デビッドの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLABBY_NAMES = ["アビー・アンダーソン", "アビーアンダーソン", "あびー・あんだーそん", "あびーあんだーそん", "アビー（ラスト・オブ・アス）", "ラスト・オブ・アスのアビー", "Abby Anderson"];
export function tlabbyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "WLFの兵士", classId: "knight", elementId: "battle", subElementId: "metal", hp: 280, atk: 40, spd: 34, form: "humanoid", species: "tlabby", skin: "#ffe0d0", hair: "#6d4c41", primary: "#5a5a72", secondary: "#23232e", accent: "#d92b3a", s1: ["アビーの格闘術", 240, "battle"], d1: "鍛え上げた格闘術で敵1体を近距離から叩きのめす。使用後は1ターン休む。", s2: ["アビーのライフル", 222, "metal"], d2: "ライフルで敵1体を遠距離から撃ち抜く。", ab: ["アビーの執念", "ダメージを受けるたび、こうげきが1段階アップする。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLDINA_NAMES = ["ディーナ", "でぃーな", "ディーナ（ラスト・オブ・アス）", "ラスト・オブ・アスのディーナ", "Dina (The Last of Us)"];
export function tldinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャクソンの巡回者", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 254, atk: 36, spd: 37, form: "humanoid", species: "tldina", skin: "#d99e6a", hair: "#1a1a22", primary: "#c9a86a", secondary: "#5a4a3a", accent: "#f06292", s1: ["ディーナのライフル", 228, "metal"], d1: "ライフルで敵1体を遠距離から撃ち抜く。", s2: ["ディーナの手当て", 170, "light"], d2: "丁寧な手当てで味方1体のHPを回復する。", ab: ["ディーナの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLJESSE_NAMES = ["ジェシー（ラスト・オブ・アス）", "ラスト・オブ・アスのジェシー", "じぇしー（らすと・おぶ・あす）", "Jesse (The Last of Us)"];
export function tljesseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャクソンの巡回隊長", classId: "hero", elementId: "brave", subElementId: "metal", hp: 268, atk: 38, spd: 35, form: "humanoid", species: "tljesse", skin: "#f2c79b", hair: "#1a1a22", primary: "#6d4c41", secondary: "#2e5a3a", accent: "#f4c92f", s1: ["ジェシーのライフル", 232, "metal"], d1: "ライフルで敵1体を遠距離から撃ち抜く。", s2: ["ジェシーの号令", 0, "brave"], d2: "巡回隊長の号令で味方全体のこうげきを1段階アップさせる。", ab: ["ジェシーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLLEV_NAMES = ["レブ", "れぶ", "レブ（ラスト・オブ・アス）", "ラスト・オブ・アスのレブ", "Lev (The Last of Us)"];
export function tllevCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セラファイトの少年", classId: "ranger", elementId: "wind", subElementId: "leaf", hp: 248, atk: 36, spd: 42, form: "humanoid", species: "tllev", skin: "#ffe0d0", hair: "#8a8a9a", primary: "#e8dcc0", secondary: "#6d4c41", accent: "#2e7d32", s1: ["レブの弓矢", 224, "wind"], d1: "弓矢で敵1体を遠距離から射抜く。", s2: ["レブの矢雨", 158, "wind"], d2: "矢の雨で敵全体を遠距離から射抜く。", ab: ["レブの急所", "クリティカル率が30%になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLYARA_NAMES = ["ヤーラ", "やーら", "ヤーラ（ラスト・オブ・アス）", "ラスト・オブ・アスのヤーラ", "Yara (The Last of Us)"];
export function tlyaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セラファイトの少女", classId: "hero", elementId: "leaf", subElementId: "brave", hp: 252, atk: 35, spd: 36, form: "humanoid", species: "tlyara", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5a5a72", secondary: "#e8dcc0", accent: "#2e7d32", s1: ["ヤーラのハンマー", 220, "earth"], d1: "ハンマーで敵1体を近距離から叩きつける。", s2: ["ヤーラの手当て", 166, "light"], d2: "姉の手当てで味方1体のHPを回復する。", ab: ["ヤーラの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLOWEN_NAMES = ["オーウェン（ラスト・オブ・アス）", "ラスト・オブ・アスのオーウェン", "おーうぇん（らすと・おぶ・あす）", "Owen Moore"];
export function tlowenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水族館の男", classId: "hero", elementId: "water", subElementId: "metal", hp: 264, atk: 37, spd: 33, form: "humanoid", species: "tlowen", skin: "#f2c79b", hair: "#6d4c41", primary: "#3a4a5a", secondary: "#23232e", accent: "#38bdf8", s1: ["オーウェンの拳銃", 226, "metal"], d1: "拳銃で敵1体を遠距離から撃ち抜く。", s2: ["オーウェンの牽制", 0, "psycho"], d2: "牽制射撃で敵全体のすばやさを1段階低下させる。", ab: ["オーウェンの絆", "味方全員が立っている間、こうげきが1.2倍になる。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLMEL_NAMES = ["メル（ラスト・オブ・アス）", "ラスト・オブ・アスのメル", "める（らすと・おぶ・あす）", "Mel (The Last of Us)"];
export function tlmelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "WLFの医療兵", classId: "priest", elementId: "light", subElementId: "leaf", hp: 256, atk: 34, spd: 32, form: "humanoid", species: "tlmel", skin: "#ffe0d0", hair: "#6d4c41", primary: "#5a5a72", secondary: "#6d4c41", accent: "#d92b3a", s1: ["メルの手当て", 174, "light"], d1: "医療兵の手当てで味方1体のHPを回復する。", s2: ["メルの拳銃", 204, "metal"], d2: "拳銃で敵1体を遠距離から撃ち抜く。", ab: ["メルの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const TLNORA_NAMES = ["ノラ", "のら", "ノラ（ラスト・オブ・アス）", "ラスト・オブ・アスのノラ", "Nora Harris"];
export function tlnoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "WLFの兵士", classId: "hero", elementId: "dark", subElementId: "metal", hp: 260, atk: 37, spd: 36, form: "humanoid", species: "tlnora", skin: "#a86a42", hair: "#1a1a22", primary: "#4a5a3a", secondary: "#23232e", accent: "#d92b3a", s1: ["ノラのサブマシンガン", 234, "metal"], d1: "サブマシンガンの連射で敵1体を遠距離から撃ち抜く。20%の確率で相手を麻痺状態にする。", s2: ["ノラの手榴弾", 162, "flame"], d2: "手榴弾を投げ込んで敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["ノラの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。生存者の本能：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const BATCH51_CARDS: [string[], (name: string) => GeneratedCard][] = [[SNFENEKKA_NAMES, snfenekkaCard], [SNKORUNE_NAMES, snkoruneCard], [TLJOEL_NAMES, tljoelCard], [TLELLIE_NAMES, tlellieCard], [TLTESS_NAMES, tltessCard], [TLTOMMY_NAMES, tltommyCard], [TLMARLENE_NAMES, tlmarleneCard], [TLBILL_NAMES, tlbillCard], [TLHENRY_NAMES, tlhenryCard], [TLSAM_NAMES, tlsamCard], [TLRILEY_NAMES, tlrileyCard], [TLDAVID_NAMES, tldavidCard], [TLABBY_NAMES, tlabbyCard], [TLDINA_NAMES, tldinaCard], [TLJESSE_NAMES, tljesseCard], [TLLEV_NAMES, tllevCard], [TLYARA_NAMES, tlyaraCard], [TLOWEN_NAMES, tlowenCard], [TLMEL_NAMES, tlmelCard], [TLNORA_NAMES, tlnoraCard]];
export function batch51Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH51_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
