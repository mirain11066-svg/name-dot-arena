// @ts-nocheck
// 作品別DEFSテーブル（続き）
// カードデータ（作品別ファイル。旧 generate.ts L75638-L76818）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import { ALIAS_CANONICAL } from "./alias-register";
import { DR_DEFS, FF_PALETTES } from "./series-defs";

export function generateDRBatchCard(name) {
  const def = DR_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of DR_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var BK_DEFS = [
  { name: "レオナルド・ウォッチ", aliases: ["レオナルド・ウォッチ", "レオナルド", "レオ", "Leonardo Watch", "Leo"], epithet: "ライブラの末っ子", classId: "hero", elementId: "light", subElementId: "normal", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "bkleo", s1: ["渾身のタックル", 215, "normal"], d1: "渾身のタックルで敵1体に体当たりする。", s2: ["神々の義眼", 150, "light"], d2: "神々の義眼で敵1体を遠距離から見透かす。中確率で幻状態にする。" },
  { name: "クラウス・V・ラインヘルツ", aliases: ["クラウス・V・ラインヘルツ", "クラウス", "Klaus Von Reinherz", "Klaus"], epithet: "ライブラのリーダー", classId: "knight", elementId: "battle", subElementId: "light", hp: 200, atk: 36, spd: 24, form: "humanoid", species: "bkklaus", s1: ["ブレングリード流血闘術", 265, "battle"], d1: "血で編んだ十字の武器で敵1体を打つ。", s2: ["血の十字波", 100, "battle"], d2: "十字型の血の衝撃波で敵全体を攻撃する。" },
  { name: "ザップ・レンフロ", aliases: ["ザップ・レンフロ", "ザップ", "Zapp Renfro", "Zapp"], epithet: "斗流血法の使い手", classId: "hero", elementId: "flame", subElementId: "battle", hp: 165, atk: 32, spd: 33, form: "humanoid", species: "bkzapp", s1: ["火神招来", 250, "flame"], d1: "血の炎をまとった斬撃で敵1体を斬る。", s2: ["絶対零度の剣", 230, "ice"], d2: "絶対零度の血の剣で敵1体を斬る。中確率で凍結状態にする。" },
  { name: "チェイン・皇", aliases: ["チェイン・皇", "チェイン", "Chain Sumeragi", "Chain"], epithet: "不可視の狼女", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 145, atk: 30, spd: 36, form: "humanoid", species: "bkchain", s1: ["不可視の蹴り", 235, "wind"], d1: "姿を消したまま敵1体を蹴り飛ばす。", s2: ["透明化の奇襲", 150, "dark"], d2: "透明化して敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "スティーブン・A・スターフェイズ", aliases: ["スティーブン・A・スターフェイズ", "スティーブン", "Steven A. Starphase", "Steven"], epithet: "ライブラの副官", classId: "mage", elementId: "ice", subElementId: "battle", hp: 160, atk: 31, spd: 28, form: "humanoid", species: "bksteven", s1: ["エスメラルダ式血凍道", 240, "ice"], d1: "凍てつく血の糸で敵1体を遠距離から凍らせる。中確率で凍結状態にする。", s2: ["凍てつく蹴り", 225, "ice"], d2: "足元から凍らせる蹴りで敵1体を打つ。" },
  { name: "K・K（血界戦線）", aliases: ["K・K（血界戦線）", "K・K（血界）", "KK（血界戦線）"], epithet: "電磁バリアの母", classId: "ranger", elementId: "thunder", subElementId: "battle", hp: 155, atk: 30, spd: 30, form: "humanoid", species: "bkkk", s1: ["サンダーボルト・ガン", 235, "thunder"], d1: "電磁の銃で敵1体を遠距離から撃つ。中確率で麻痺状態にする。", s2: ["電磁嵐", 95, "thunder"], d2: "電磁の嵐で敵全体を遠距離から攻撃する。" },
  { name: "ギルベルト・F・アルトシュタイン", aliases: ["ギルベルト・F・アルトシュタイン", "ギルベルト", "Gilbert F. Altstein", "Gilbert"], epithet: "再生能力の執事", classId: "knight", elementId: "metal", subElementId: "battle", hp: 180, atk: 32, spd: 22, form: "humanoid", species: "bkgilbert", s1: ["執事の散弾銃", 240, "metal"], d1: "執事の散弾銃で敵1体を遠距離から撃つ。", s2: ["再生の執事", 175, "light"], d2: "再生の力で味方1人のHPを回復する。" },
  { name: "ツェッド・オブライエン", aliases: ["ツェッド・オブライエン", "ツェッド", "Zed O'Brien", "Zed"], epithet: "半魚人の血法使い", classId: "hero", elementId: "wind", subElementId: "water", hp: 160, atk: 30, spd: 29, form: "humanoid", species: "bkzed", s1: ["斗流血法・風刃", 245, "wind"], d1: "血の風刃で敵1体を遠距離から切り裂く。", s2: ["水流の渦", 100, "water"], d2: "水流の渦で敵全体を攻撃する。" },
  { name: "ドグ・ハマー", aliases: ["ドグ・ハマー", "ドグ", "Dog Hummer"], epithet: "超人力の男", classId: "monster", elementId: "battle", subElementId: "earth", hp: 190, atk: 35, spd: 23, form: "golem", species: "bkdog", s1: ["超人力の拳", 270, "battle"], d1: "超人力の拳で敵1体を殴り飛ばす。", s2: ["大地の踏み潰し", 240, "earth"], d2: "巨体で敵1体を踏み潰す。" },
  { name: "デルドロ・ブローディ", aliases: ["デルドロ・ブローディ", "デルドロ", "Deldro Brody"], epithet: "血の男", classId: "monster", elementId: "horror", subElementId: "dark", hp: 175, atk: 33, spd: 26, form: "ghost", species: "bkdeldro", s1: ["血の触手", 250, "horror"], d1: "血の触手で敵1体を打ち据える。", s2: ["血の吸収", 190, "dark"], d2: "血の腕で敵1体を掴み、与えたダメージの半分を吸収する。" },
  { name: "パトリック・ニール", aliases: ["パトリック・ニール", "パトリック", "Patrick Neal", "Patrick"], epithet: "武器商人", classId: "ranger", elementId: "metal", subElementId: "thunder", hp: 165, atk: 31, spd: 27, form: "humanoid", species: "bkpatrick", s1: ["特注の大砲", 255, "metal"], d1: "特注の大砲で敵1体を遠距離から撃つ。", s2: ["武器商人の修理", 165, "light"], d2: "武器と防具を修理し、味方1人のHPを回復する。" },
  { name: "ニーカ（血界戦線）", aliases: ["ニーカ（血界戦線）", "ニーカ（血界）", "Neyka"], epithet: "武器商人の助手", classId: "hero", elementId: "metal", subElementId: "wind", hp: 140, atk: 26, spd: 30, form: "humanoid", species: "bkneyka", s1: ["工具の一撃", 215, "metal"], d1: "大きな工具で敵1体を打つ。", s2: ["スパナ投げ", 150, "metal"], d2: "スパナを投げ、敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "音速猿ソニック", aliases: ["音速猿ソニック", "ソニック（血界戦線）", "Sonic"], epithet: "音速の白猿", classId: "monster", elementId: "wind", subElementId: "normal", hp: 120, atk: 25, spd: 40, form: "beast", species: "bksonic", s1: ["音速ダッシュ", 220, "wind"], d1: "音速で駆け抜け、敵1体に体当たりする。", s2: ["ソニックペナルティ", 160, "wind"], d2: "すばやさが最も高いカードへダメージを与える（敵味方問わない）。使用後は1ターン休む。" },
  { name: "ウィリアム・マクベス", aliases: ["ウィリアム・マクベス", "ウィリアム", "ブラック", "William Macbeth", "Black"], epithet: "黒髪の青年", classId: "mage", elementId: "dark", subElementId: "faker", hp: 150, atk: 28, spd: 25, form: "humanoid", species: "bkwilliam", s1: ["黒い炎", 235, "dark"], d1: "黒い炎で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["絶望の囁き", 150, "horror"], d2: "絶望の囁きで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "メアリー・マクベス", aliases: ["メアリー・マクベス", "メアリー", "ホワイト", "Mary Macbeth", "White"], epithet: "白の少女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 140, atk: 26, spd: 27, form: "humanoid", species: "bkmary", s1: ["結界の光", 220, "light"], d1: "結界の光で敵1体を遠距離から撃つ。", s2: ["結界の蘇生", 0, "light"], d2: "結界の力で倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "絶望王", aliases: ["絶望王", "King of Despair"], epithet: "十三王の一人", classId: "mage", elementId: "dark", subElementId: "horror", hp: 190, atk: 35, spd: 30, form: "ghost", species: "bkdespair", s1: ["青い炎", 260, "dark"], d1: "青い炎で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["絶望の波動", 105, "dark"], d2: "絶望の波動で敵全体を攻撃する。" },
  { name: "フェムト", aliases: ["フェムト", "堕落王", "Femt"], epithet: "堕落王", classId: "mage", elementId: "horror", subElementId: "faker", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "bkfemt", s1: ["堕落の実験", 245, "horror"], d1: "危険な実験で敵1体を遠距離から蝕む。中確率で毒状態にする。", s2: ["創造の暴走", 100, "horror"], d2: "暴走した創造物で敵全体を攻撃する。" },
  { name: "アリギュラ", aliases: ["アリギュラ", "偏執王", "Aligura"], epithet: "偏執王", classId: "mage", elementId: "lovely", subElementId: "horror", hp: 150, atk: 29, spd: 31, form: "humanoid", species: "bkaligura", s1: ["偏執の愛", 240, "lovely"], d1: "偏執的な愛の一撃で敵1体を打つ。", s2: ["独占欲の呪い", 150, "horror"], d2: "独占欲の呪いで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ミシェーラ・ウォッチ", aliases: ["ミシェーラ・ウォッチ", "ミシェーラ", "Michella Watch", "Michella"], epithet: "レオの妹", classId: "hero", elementId: "normal", subElementId: "light", hp: 130, atk: 24, spd: 26, form: "humanoid", species: "bkmichella", s1: ["車椅子の突進", 205, "normal"], d1: "車椅子で勢いよく敵1体に突進する。", s2: ["癒しの祈り", 160, "light"], d2: "優しい祈りで味方1人のHPを回復する。" },
  { name: "ヴィヴィアン（血界戦線）", aliases: ["ヴィヴィアン（血界戦線）", "ヴィヴィアン（血界）", "Vivian"], epithet: "ダイナーの店員", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 135, atk: 25, spd: 28, form: "humanoid", species: "bkvivian", s1: ["ダイナーの皿投げ", 215, "normal"], d1: "皿を投げ、敵1体を遠距離から攻撃する。", s2: ["癒しのハンバーガー", 170, "light"], d2: "特製ハンバーガーで味方1人のHPを回復する。" },
  { name: "ルシアナ・エステヴェス", aliases: ["ルシアナ・エステヴェス", "ルシアナ", "Luciana Estevez", "Luciana"], epithet: "幽霊病院の医師", classId: "priest", elementId: "light", subElementId: "water", hp: 145, atk: 27, spd: 26, form: "humanoid", species: "bkluciana", s1: ["分身の手術", 230, "light"], d1: "無数の小さな分身で敵1体を手術のように攻める。", s2: ["癒しの分身たち", 155, "light"], d2: "小さな分身たちが味方全員のHPを回復する。" },
  { name: "ブリッツ・T・エイブラムス", aliases: ["ブリッツ・T・エイブラムス", "エイブラムス", "ラッキー・アブラムス", "Blitz T. Abrams", "Abrams"], epithet: "不運な吸血鬼狩り", classId: "knight", elementId: "battle", subElementId: "dark", hp: 185, atk: 34, spd: 25, form: "humanoid", species: "bkabrams", s1: ["吸血鬼狩りの杭", 260, "battle"], d1: "吸血鬼狩りの杭で敵1体を突く。", s2: ["不幸の連鎖", 150, "faker"], d2: "不幸の連鎖が敵1体を遠距離から襲い惑わす。中確率で混乱状態にする。" },
  { name: "ダニエル・ロウ", aliases: ["ダニエル・ロウ", "ダニエル", "Daniel Law"], epithet: "HL警察の警部補", classId: "knight", elementId: "battle", subElementId: "normal", hp: 170, atk: 31, spd: 27, form: "humanoid", species: "bkdaniel", s1: ["警察の拳銃", 235, "battle"], d1: "警察の拳銃で敵1体を遠距離から撃つ。", s2: ["逮捕の号令", 100, "battle"], d2: "逮捕の号令と一斉射撃で敵全体を攻撃する。" },
  { name: "ラジュー・ジュゲイ・シズヨシ", aliases: ["ラジュー・ジュゲイ・シズヨシ", "ラジュー", "羅獣汁外衛左文字"], epithet: "斗流血法の創始者", classId: "hero", elementId: "flame", subElementId: "battle", hp: 170, atk: 33, spd: 30, form: "humanoid", species: "bkraju", s1: ["斗流血法・奥義", 275, "flame"], d1: "斗流血法の奥義で敵1体を斬る。", s2: ["血の炎弾", 150, "flame"], d2: "血の炎弾で敵1体を遠距離から焼く。中確率でやけど状態にする。" },
  { name: "ドン・アルレアーノ", aliases: ["ドン・アルレアーノ", "ドン・アルルエル・エルドノ・トニーノ", "Don Arleano"], epithet: "マフィアのドン", classId: "mage", elementId: "faker", subElementId: "dark", hp: 160, atk: 30, spd: 22, form: "golem", species: "bkdon", s1: ["マフィアの采配", 230, "faker"], d1: "ドンの采配の一撃で敵1体を打つ。", s2: ["プロスフェアの罠", 150, "faker"], d2: "プロスフェアの罠で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "フィリップ・レノール", aliases: ["フィリップ・レノール", "フィリップ", "Philip Lenore", "Philip"], epithet: "HLの舞台俳優", classId: "hero", elementId: "normal", subElementId: "faker", hp: 140, atk: 26, spd: 29, form: "humanoid", species: "bkphilip", s1: ["名優の演技", 150, "faker"], d1: "名優の演技で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["渾身の一撃", 220, "normal"], d2: "役に入り込んだ渾身の一撃で敵1体を打つ。" },
  { name: "トビー・マクベス", aliases: ["トビー・マクベス", "トビー", "Toby Macbeth"], epithet: "結界の研究者", classId: "mage", elementId: "light", subElementId: "normal", hp: 150, atk: 28, spd: 24, form: "humanoid", species: "bktoby", s1: ["結界の研究", 225, "light"], d1: "結界の研究成果の光で敵1体を遠距離から撃つ。", s2: ["杖の一撃", 190, "normal"], d2: "杖で敵1体を打つ。" },
  { name: "エマ・マクベス", aliases: ["エマ・マクベス", "エマ", "Emma Macbeth"], epithet: "双子の母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 145, atk: 27, spd: 25, form: "humanoid", species: "bkemma", s1: ["母の結界", 230, "light"], d1: "母の結界の力で敵1体を打つ。", s2: ["癒しの研究成果", 165, "light"], d2: "研究成果の薬で味方1人のHPを回復する。" },
  { name: "アマグラナフ", aliases: ["アマグラナフ", "Amagranoff"], epithet: "プロスフェアの神", classId: "mage", elementId: "faker", subElementId: "horror", hp: 185, atk: 34, spd: 20, form: "golem", species: "bkamagra", s1: ["プロスフェアの駒", 255, "faker"], d1: "巨大な駒を落として敵1体を砕く。", s2: ["千年の棋譜", 105, "faker"], d2: "千年の棋譜の力で敵全体を攻撃する。" },
  { name: "ヴァルクェル", aliases: ["ヴァルクェル", "Valquel"], epithet: "血族の長", classId: "monster", elementId: "dark", subElementId: "horror", hp: 195, atk: 35, spd: 24, form: "beast", species: "bkvalk", s1: ["血族の爪", 265, "dark"], d1: "血族の爪で敵1体を切り裂く。", s2: ["血の渇き", 190, "dark"], d2: "敵1体に噛みつき、与えたダメージの半分を吸収する。" },
  { name: "イグナーツ", aliases: ["イグナーツ", "Ignatz"], epithet: "図書館の血族", classId: "mage", elementId: "dark", subElementId: "thunder", hp: 180, atk: 33, spd: 26, form: "humanoid", species: "bkignatz", s1: ["古き血の呪文", 250, "dark"], d1: "古き血の呪文で敵1体を遠距離から砕く。", s2: ["図書館の封印", 150, "dark"], d2: "封印の力で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "ズミグ", aliases: ["ズミグ", "ジェミニ博士", "Zumig"], epithet: "双子医師の兄", classId: "mage", elementId: "horror", subElementId: "dark", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "bkzumig", s1: ["双子の実験", 240, "horror"], d1: "双子の実験器具で敵1体を攻める。", s2: ["弟との連携", 150, "horror"], d2: "弟との連携で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ウズミグ", aliases: ["ウズミグ", "Uzumig"], epithet: "双子医師の弟", classId: "mage", elementId: "horror", subElementId: "dark", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "bkuzumig", s1: ["双子の手術", 240, "horror"], d1: "双子の手術道具で敵1体を攻める。", s2: ["兄との連携", 150, "horror"], d2: "兄との連携で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ウェンディ（血界戦線）", aliases: ["ウェンディ（血界戦線）", "ウェンディ（血界）", "Wendy"], epithet: "狼局のエージェント", classId: "assassin", elementId: "wind", subElementId: "faker", hp: 145, atk: 29, spd: 34, form: "humanoid", species: "bkwendy", s1: ["狼の爪", 240, "wind"], d1: "狼の爪で敵1体を切り裂く。", s2: ["透明な追跡", 150, "wind"], d2: "透明化して追跡し、敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "オルガ（血界戦線）", aliases: ["オルガ（血界戦線）", "オルガ（血界）", "Olga"], epithet: "HL警察の捜査官", classId: "knight", elementId: "battle", subElementId: "metal", hp: 165, atk: 30, spd: 25, form: "humanoid", species: "bkolga", s1: ["捜査官の拳銃", 240, "battle"], d1: "捜査官の拳銃で敵1体を遠距離から撃つ。", s2: ["バリケードの采配", 0, "normal"], d2: "バリケードを展開し采配を振るう。特に効果はない。" },
  { name: "霧の魔獣", aliases: ["霧の魔獣", "HLの魔獣"], epithet: "ヘルサレムズ・ロットの魔獣", classId: "monster", elementId: "horror", subElementId: "wind", hp: 175, atk: 32, spd: 27, form: "beast", species: "bkfogbeast", s1: ["霧の爪", 245, "horror"], d1: "霧に紛れた爪で敵1体を切り裂く。", s2: ["濃霧の咆哮", 100, "horror"], d2: "濃霧の咆哮で敵全体を攻撃する。" }
];
export function generateBKBatchCard(name) {
  const def = BK_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of BK_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var OW_DEFS = [
  { name: "トレーサー", aliases: ["トレーサー", "レナ・オクストン", "Tracer", "Lena Oxton"], epithet: "時間を駆けるパイロット", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 135, atk: 28, spd: 40, form: "humanoid", species: "owtracer", s1: ["パルス・ピストル連射", 225, "wind"], d1: "パルス・ピストルで敵1体を遠距離から連射する。", s2: ["パルスボム", 105, "thunder"], d2: "くっつく爆弾で敵全体を遠距離から爆発させる。" },
  { name: "リーパー（オーバーウォッチ）", aliases: ["リーパー（オーバーウォッチ）", "リーパー（OW）", "ガブリエル・レイエス", "Reaper", "Gabriel Reyes"], epithet: "死神の傭兵", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 170, atk: 33, spd: 26, form: "humanoid", species: "owreaper", s1: ["ヘルファイア・ショットガン", 260, "dark"], d1: "二丁のショットガンで敵1体を撃ち、与えたダメージの半分を吸収する。", s2: ["シャドウステップ", 150, "dark"], d2: "影になって敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ウィドウメイカー", aliases: ["ウィドウメイカー", "アメリ・ラクロワ", "Widowmaker", "Amelie Lacroix"], epithet: "冷徹な狙撃手", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 140, atk: 30, spd: 27, form: "humanoid", species: "owwidow", s1: ["ウィドウズ・キス", 265, "dark"], d1: "狙撃銃で敵1体を遠距離から撃ち抜く。", s2: ["ヴェノムマイン", 150, "dark"], d2: "毒の地雷で敵1体を遠距離から蝕む。中確率で毒状態にする。" },
  { name: "ファラ", aliases: ["ファラ", "ファリーア・アマリ", "Pharah", "Fareeha Amari"], epithet: "空を守るロケット兵", classId: "ranger", elementId: "wind", subElementId: "flame", hp: 155, atk: 31, spd: 32, form: "humanoid", species: "owpharah", s1: ["ロケットランチャー", 250, "flame"], d1: "ロケット弾で敵1体を遠距離から撃つ。", s2: ["バラージ", 110, "flame"], d2: "ロケットの雨で敵全体を遠距離から攻撃する。" },
  { name: "ラインハルト・ヴィルヘルム", aliases: ["ラインハルト・ヴィルヘルム", "Reinhardt Wilhelm"], epithet: "クルセイダーの騎士", classId: "knight", elementId: "battle", subElementId: "earth", hp: 200, atk: 36, spd: 20, form: "golem", species: "owreinhardt", s1: ["ロケットハンマー", 275, "battle"], d1: "巨大なハンマーで敵1体を叩き潰す。", s2: ["ファイア・ストライク", 230, "flame"], d2: "炎の衝撃波で敵1体を遠距離から焼く。" },
  { name: "マーシー", aliases: ["マーシー", "アンジェラ・ツィーグラー", "Mercy", "Angela Ziegler"], epithet: "戦場の天使", classId: "priest", elementId: "lovely", subElementId: "light", hp: 140, atk: 26, spd: 30, form: "humanoid", species: "owmercy", s1: ["カドゥケウス・ブラスター", 210, "light"], d1: "ブラスターで敵1体を遠距離から撃つ。", s2: ["リザレクト", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "シマダ・ハンゾー", aliases: ["シマダ・ハンゾー", "ハンゾー・シマダ", "島田半蔵", "Hanzo Shimada", "Hanzo"], epithet: "龍を継ぐ弓使い", classId: "ranger", elementId: "battle", subElementId: "wind", hp: 160, atk: 32, spd: 28, form: "humanoid", species: "owhanzo", s1: ["嵐ノ弓", 255, "wind"], d1: "嵐ノ弓で敵1体を遠距離から射抜く。", s2: ["龍撃波", 105, "dragon"], d2: "二頭の龍の波動で敵全体を遠距離から攻撃する。" },
  { name: "トールビョーン", aliases: ["トールビョーン", "トールビョーン・リンドホルム", "Torbjorn", "Torbj\xF6rn"], epithet: "天才武器職人", classId: "ranger", elementId: "metal", subElementId: "fire", hp: 175, atk: 32, spd: 22, form: "humanoid", species: "owtorbjorn", s1: ["リベットガン", 240, "metal"], d1: "リベットガンで敵1体を遠距離から撃つ。", s2: ["モルテン・コア", 100, "flame"], d2: "溶けた金属を撒き、敵全体を遠距離から焼く。" },
  { name: "D.Va", aliases: ["D.Va", "ディーバ", "ハナ・ソング", "DVa", "Hana Song"], epithet: "メカに乗るゲーマー", classId: "hero", elementId: "metal", subElementId: "lovely", hp: 185, atk: 33, spd: 29, form: "robot", species: "owdva", s1: ["フュージョン・キャノン", 245, "metal"], d1: "メカのキャノンで敵1体を撃ちまくる。", s2: ["自爆", 110, "metal"], d2: "メカを自爆させ、敵全体を爆発させる。" },
  { name: "メイリン・チョウ", aliases: ["メイリン・チョウ", "チョウ・メイリン", "Mei-Ling Zhou", "Mei"], epithet: "南極の気候学者", classId: "mage", elementId: "ice", subElementId: "water", hp: 165, atk: 29, spd: 24, form: "humanoid", species: "owmei", s1: ["凍結ブラスター", 150, "ice"], d1: "凍結スプレーで敵1体を冷やす。中確率で凍結状態にする。", s2: ["ブリザード", 100, "ice"], d2: "吹雪ドローンで敵全体を遠距離から凍らせる。" },
  { name: "シマダ・ゲンジ", aliases: ["シマダ・ゲンジ", "ゲンジ・シマダ", "島田源氏", "Genji Shimada", "Genji"], epithet: "龍のサイボーグ忍者", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 150, atk: 31, spd: 37, form: "robot", species: "owgenji", s1: ["龍一文字", 260, "battle"], d1: "龍の刀で敵1体を斬りつける。", s2: ["手裏剣連投", 225, "wind"], d2: "手裏剣を投げ、敵1体を遠距離から攻撃する。" },
  { name: "ロードホッグ", aliases: ["ロードホッグ", "マコ・ラトリッジ", "Roadhog", "Mako Rutledge"], epithet: "ジャンカータウンの用心棒", classId: "monster", elementId: "battle", subElementId: "earth", hp: 200, atk: 35, spd: 21, form: "humanoid", species: "owhog", s1: ["スクラップ・ガン", 265, "battle"], d1: "スクラップを撃ち出し、敵1体を吹き飛ばす。", s2: ["ホール・ホッグ", 105, "battle"], d2: "銃を乱射し、敵全体を遠距離から攻撃する。" },
  { name: "ジャンクラット", aliases: ["ジャンクラット", "ジェイミソン・フォークス", "Junkrat", "Jamison Fawkes"], epithet: "爆弾魔のジャンカー", classId: "ranger", elementId: "flame", subElementId: "battle", hp: 155, atk: 30, spd: 27, form: "humanoid", species: "owjunkrat", s1: ["フラグ・ランチャー", 245, "flame"], d1: "グレネードを撃ち、敵1体を遠距離から爆破する。", s2: ["RIPタイヤ", 110, "flame"], d2: "爆弾タイヤを転がし、敵全体を遠距離から爆破する。" },
  { name: "ゼニヤッタ", aliases: ["ゼニヤッタ", "テカルタ・ゼニヤッタ", "Zenyatta", "Tekhartha Zenyatta"], epithet: "放浪する僧ロボット", classId: "priest", elementId: "light", subElementId: "dark", hp: 145, atk: 29, spd: 26, form: "robot", species: "owzenyatta", s1: ["破壊のオーブ", 240, "light"], d1: "破壊のオーブで敵1体を遠距離から撃つ。", s2: ["癒しのオーブ", 170, "light"], d2: "調和のオーブで味方1人のHPを回復する。" },
  { name: "シンメトラ", aliases: ["シンメトラ", "サティア・ヴァスワニ", "Symmetra", "Satya Vaswani"], epithet: "光の建築家", classId: "mage", elementId: "light", subElementId: "metal", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "owsymmetra", s1: ["フォトン・プロジェクター", 235, "light"], d1: "光のビームで敵1体を焼く。", s2: ["セントリー・タレット", 150, "light"], d2: "小型タレットで敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "バスティオン", aliases: ["バスティオン", "SST研究所モデル「バスティオン」", "Bastion"], epithet: "鳥を友とする戦闘ロボット", classId: "monster", elementId: "metal", subElementId: "battle", hp: 180, atk: 33, spd: 20, form: "robot", species: "owbastion", s1: ["ガトリング砲", 255, "metal"], d1: "ガトリング砲で敵1体を遠距離から撃ちまくる。", s2: ["砲撃モード", 105, "metal"], d2: "砲撃で敵全体を遠距離から攻撃する。" },
  { name: "ザリア", aliases: ["ザリア", "アレクサンドラ・ザリアノワ", "Zarya", "Aleksandra Zaryanova"], epithet: "ロシアの重量挙げ女王", classId: "knight", elementId: "thunder", subElementId: "earth", hp: 185, atk: 33, spd: 23, form: "humanoid", species: "owzarya", s1: ["パーティクル・キャノン", 250, "thunder"], d1: "粒子のビームで敵1体を焼く。", s2: ["グラビトン・サージ", 100, "thunder"], d2: "重力の渦で敵全体を遠距離から攻撃する。" },
  { name: "キャスディ", aliases: ["キャスディ", "コール・キャスディ", "Cassidy", "Cole Cassidy"], epithet: "流れ者のガンマン", classId: "ranger", elementId: "battle", subElementId: "fire", hp: 160, atk: 32, spd: 28, form: "humanoid", species: "owcassidy", s1: ["ピースキーパー", 260, "battle"], d1: "リボルバーで敵1体を遠距離から撃ち抜く。", s2: ["デッドアイ", 150, "battle"], d2: "死の眼差しで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ソルジャー76", aliases: ["ソルジャー76", "ソルジャー:76", "ジャック・モリソン", "Soldier: 76", "Soldier 76", "Jack Morrison"], epithet: "元司令官の自警団員", classId: "hero", elementId: "battle", subElementId: "metal", hp: 165, atk: 31, spd: 30, form: "humanoid", species: "owsoldier", s1: ["ヘビー・パルス・ライフル", 245, "battle"], d1: "パルス・ライフルで敵1体を遠距離から撃つ。", s2: ["バイオティック・フィールド", 160, "light"], d2: "回復フィールドを展開し、味方全員のHPを回復する。" },
  { name: "ルシオ", aliases: ["ルシオ", "ルシオ・コレイア・ドス・サントス", "Lucio", "L\xFAcio"], epithet: "自由を歌うDJ", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 150, atk: 27, spd: 35, form: "humanoid", species: "owlucio", s1: ["ソニック・アンプリファイア", 225, "wind"], d1: "音波で敵1体を遠距離から撃つ。", s2: ["癒しのクロスフェード", 155, "light"], d2: "癒しの音楽で味方全員のHPを回復する。" },
  { name: "ウィンストン", aliases: ["ウィンストン", "Winston"], epithet: "月出身の科学者ゴリラ", classId: "monster", elementId: "thunder", subElementId: "battle", hp: 190, atk: 34, spd: 27, form: "beast", species: "owwinston", s1: ["テスラ・キャノン", 240, "thunder"], d1: "電撃のキャノンで敵1体を痺れさせる。", s2: ["バリア・プロジェクター", 0, "normal"], d2: "バリアを展開する。特に効果はない。" },
  { name: "ソンブラ", aliases: ["ソンブラ", "オリビア・コロマール", "Sombra", "Olivia Colomar"], epithet: "影のハッカー", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 145, atk: 29, spd: 34, form: "humanoid", species: "owsombra", s1: ["マシン・ピストル", 230, "faker"], d1: "マシン・ピストルで敵1体を遠距離から撃つ。", s2: ["ハック", 150, "faker"], d2: "ハッキングで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ドゥームフィスト", aliases: ["ドゥームフィスト", "アカンデ・オグンディム", "Doomfist", "Akande Ogundimu"], epithet: "タロンの指導者", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 35, spd: 28, form: "humanoid", species: "owdoomfist", s1: ["ハンド・キャノン", 240, "battle"], d1: "拳のキャノンで敵1体を遠距離から撃つ。", s2: ["ロケット・パンチ", 275, "battle"], d2: "渾身のパンチで敵1体を吹き飛ばす。" },
  { name: "アナ・アマリ", aliases: ["アナ・アマリ", "アナマリ", "Ana Amari", "Ana"], epithet: "伝説の狙撃手である母", classId: "priest", elementId: "light", subElementId: "dark", hp: 150, atk: 28, spd: 25, form: "humanoid", species: "owana", s1: ["バイオティック・ライフル", 235, "light"], d1: "バイオティック・ライフルで敵1体を遠距離から撃つ。", s2: ["スリープ・ダーツ", 150, "dark"], d2: "睡眠ダーツで敵1体を遠距離から眠らせる。中確率で麻痺状態にする。" },
  { name: "オリーサ", aliases: ["オリーサ", "Orisa"], epithet: "ヌンバーニの守護者", classId: "knight", elementId: "earth", subElementId: "metal", hp: 190, atk: 33, spd: 22, form: "robot", species: "oworisa", s1: ["増幅フュージョン・ドライバー", 245, "earth"], d1: "フュージョン弾で敵1体を遠距離から撃つ。", s2: ["テラ・サージ", 100, "earth"], d2: "大地の渦で敵全体を遠距離から攻撃する。" },
  { name: "モイラ", aliases: ["モイラ", "モイラ・オデオラン", "Moira", "Moira O'Deorain"], epithet: "禁断の遺伝学者", classId: "mage", elementId: "dark", subElementId: "water", hp: 155, atk: 29, spd: 29, form: "humanoid", species: "owmoira", s1: ["バイオティック・グラスプ", 190, "dark"], d1: "敵1体の生命力を吸い取り、与えたダメージの半分を吸収する。", s2: ["コアレッセンス", 105, "dark"], d2: "混沌の光線で敵全体を遠距離から攻撃する。" },
  { name: "ブリギッテ", aliases: ["ブリギッテ", "ブリギッテ・リンドホルム", "Brigitte", "Brigitte Lindholm"], epithet: "若き従騎士", classId: "knight", elementId: "battle", subElementId: "light", hp: 170, atk: 30, spd: 24, form: "humanoid", species: "owbrigitte", s1: ["ロケット・フレイル", 240, "battle"], d1: "ロケット・フレイルで敵1体を叩く。", s2: ["リペア・パック", 175, "light"], d2: "修理パックで味方1人のHPを回復する。" },
  { name: "レッキングボール", aliases: ["レッキングボール", "ハモンド", "Wrecking Ball", "Hammond"], epithet: "ハムスターのチャンピオン", classId: "monster", elementId: "metal", subElementId: "wind", hp: 185, atk: 32, spd: 33, form: "robot", species: "owball", s1: ["クアッド・キャノン", 240, "metal"], d1: "四連キャノンで敵1体を遠距離から撃つ。", s2: ["パイルドライバー", 100, "earth"], d2: "地面に叩きつけ、敵全体を攻撃する。" },
  { name: "アッシュ（オーバーウォッチ）", aliases: ["アッシュ（オーバーウォッチ）", "アッシュ（OW）", "エリザベス・カレドニア・アッシュ", "Ashe", "Elizabeth Ashe"], epithet: "デッドロック・ギャングの頭目", classId: "ranger", elementId: "battle", subElementId: "flame", hp: 155, atk: 31, spd: 28, form: "humanoid", species: "owashe", s1: ["ザ・ヴァイパー", 255, "battle"], d1: "レバーアクション銃で敵1体を遠距離から撃つ。", s2: ["ダイナマイト", 150, "flame"], d2: "ダイナマイトで敵1体を遠距離から焼く。中確率でやけど状態にする。" },
  { name: "バティスト", aliases: ["バティスト", "ジャン・バティスト・オーギュスタン", "Baptiste", "Jean-Baptiste Augustin"], epithet: "戦場の衛生兵", classId: "priest", elementId: "light", subElementId: "metal", hp: 160, atk: 29, spd: 27, form: "humanoid", species: "owbaptiste", s1: ["バイオティック・ランチャー", 230, "light"], d1: "ランチャーで敵1体を遠距離から撃つ。", s2: ["再生バースト", 160, "light"], d2: "再生の波で味方全員のHPを回復する。" },
  { name: "シグマ", aliases: ["シグマ", "シーブレン・デ・カイパー", "Sigma", "Siebren de Kuiper"], epithet: "重力を操る天体物理学者", classId: "mage", elementId: "earth", subElementId: "dark", hp: 175, atk: 31, spd: 21, form: "humanoid", species: "owsigma", s1: ["ハイパースフィア", 245, "earth"], d1: "重力の球体で敵1体を遠距離から砕く。", s2: ["グラビティ・フラックス", 105, "earth"], d2: "重力を反転させ、敵全体を遠距離から攻撃する。" },
  { name: "エコー（オーバーウォッチ）", aliases: ["エコー（オーバーウォッチ）", "エコー（OW）", "Echo"], epithet: "歌う最新型ロボット", classId: "monster", elementId: "metal", subElementId: "wind", hp: 145, atk: 29, spd: 36, form: "robot", species: "owecho", s1: ["トライアングル・ショット", 235, "metal"], d1: "三連ショットで敵1体を遠距離から撃つ。", s2: ["フォーカス・ビーム", 250, "metal"], d2: "集中ビームで敵1体を遠距離から焼く。" },
  { name: "ソジョーン", aliases: ["ソジョーン", "ヴィヴィアン・チェイス", "Sojourn", "Vivian Chase"], epithet: "カナダ軍のサイボーグ隊長", classId: "hero", elementId: "thunder", subElementId: "metal", hp: 160, atk: 32, spd: 33, form: "humanoid", species: "owsojourn", s1: ["レールガン", 265, "thunder"], d1: "レールガンで敵1体を遠距離から撃ち抜く。", s2: ["パワー・スライド", 220, "thunder"], d2: "スライディングしながら敵1体に体当たりする。" },
  { name: "ジャンカー・クイーン", aliases: ["ジャンカー・クイーン", "オデッサ・ストーン", "Junker Queen", "Odessa Stone"], epithet: "ジャンカータウンの女王", classId: "monster", elementId: "battle", subElementId: "dark", hp: 180, atk: 34, spd: 29, form: "humanoid", species: "owjunkerqueen", s1: ["スキャッターガン", 255, "battle"], d1: "散弾銃で敵1体を撃ち抜く。", s2: ["ランペイジ", 100, "battle"], d2: "斧を振り回し、敵全体を攻撃する。" },
  { name: "キリコ", aliases: ["キリコ", "カモリ・キリコ", "Kiriko", "Kiriko Kamori"], epithet: "狐を連れた巫女", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 140, atk: 27, spd: 35, form: "humanoid", species: "owkiriko", s1: ["クナイ投げ", 230, "wind"], d1: "クナイを投げ、敵1体を遠距離から攻撃する。", s2: ["癒しの御札", 175, "light"], d2: "御札の力で味方1人のHPを回復する。" },
  { name: "ラマットラ", aliases: ["ラマットラ", "Ramattra"], epithet: "ナルセクターの指導者", classId: "mage", elementId: "dark", subElementId: "metal", hp: 185, atk: 33, spd: 23, form: "golem", species: "owramattra", s1: ["ヴォイド・アクセラレーター", 245, "dark"], d1: "虚空の弾丸で敵1体を遠距離から撃つ。", s2: ["アナイアレーション", 105, "dark"], d2: "虚空の渦で敵全体を攻撃する。" },
  { name: "ライフウィーバー", aliases: ["ライフウィーバー", "ニラン・プルクサマニー", "Lifeweaver", "Niran Pruksamanee"], epithet: "花を操る逃亡者", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 155, atk: 27, spd: 28, form: "humanoid", species: "owlifeweaver", s1: ["ヒーリング・ブロッサム", 180, "light"], d1: "癒しの花で味方1人のHPを回復する。", s2: ["ソーン・ボレー", 225, "lovely"], d2: "棘の連射で敵1体を遠距離から撃つ。" },
  { name: "イラリー", aliases: ["イラリー", "イラリー・コレア", "Illari", "Illari Correa"], epithet: "太陽の戦士", classId: "ranger", elementId: "light", subElementId: "flame", hp: 150, atk: 29, spd: 29, form: "humanoid", species: "owillari", s1: ["ソーラー・ライフル", 250, "light"], d1: "太陽のライフルで敵1体を遠距離から撃つ。", s2: ["癒しの太陽光", 170, "light"], d2: "太陽光で味方1人のHPを回復する。" },
  { name: "マウガ", aliases: ["マウガ", "マウガ・ロア", "Mauga", "Mauga Loa"], epithet: "二つの心臓の巨漢", classId: "monster", elementId: "flame", subElementId: "battle", hp: 200, atk: 35, spd: 22, form: "humanoid", species: "owmauga", s1: ["チェーンガン連射", 260, "flame"], d1: "二丁のチェーンガンで敵1体を遠距離から撃ちまくる。", s2: ["ケージ・ファイト", 100, "battle"], d2: "檻のような結界で敵全体を攻撃する。" },
  { name: "ベンチャー", aliases: ["ベンチャー", "スローン・キャメロン", "Venture", "Sloan Cameron"], epithet: "地底を掘る考古学者", classId: "hero", elementId: "earth", subElementId: "battle", hp: 160, atk: 30, spd: 30, form: "humanoid", species: "owventure", s1: ["スマート・エクスカベーター", 240, "earth"], d1: "発掘ドリルの弾で敵1体を遠距離から撃つ。", s2: ["ドリル・ダッシュ", 235, "earth"], d2: "ドリルで地面を掘り進み、敵1体に突進する。" },
  { name: "ジュノ", aliases: ["ジュノ", "ジュノ・テオ・ミン", "Juno", "Juno Teo Minh"], epithet: "火星生まれの衛生兵", classId: "priest", elementId: "water", subElementId: "light", hp: 145, atk: 27, spd: 34, form: "humanoid", species: "owjuno", s1: ["メディ・ブラスター", 225, "water"], d1: "メディ・ブラスターで敵1体を遠距離から撃つ。", s2: ["癒しの軌道光線", 160, "light"], d2: "軌道からの光線で味方全員のHPを回復する。" },
  { name: "ハザード", aliases: ["ハザード", "フィンドレイ・ドチャティ", "Hazard", "Findlay Docherty"], epithet: "結晶を操るパンク", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 34, spd: 26, form: "humanoid", species: "owhazard", s1: ["ボーン・シャード連射", 245, "battle"], d1: "骨の破片を連射し、敵1体を遠距離から撃つ。", s2: ["ジャグド・ウォール", 150, "earth"], d2: "棘の壁で敵1体を遠距離から縛る。中確率で麻痺状態にする。" }
];
export function generateOWBatchCard(name) {
  const def = OW_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of OW_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var VL_DEFS = [
  { name: "ブリムストーン", aliases: ["ブリムストーン", "リアム・バーン", "Brimstone", "Liam Byrne"], epithet: "歴戦の司令官", classId: "hero", elementId: "battle", subElementId: "flame", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "vlbrimstone", s1: ["インセンディアリー", 240, "flame"], d1: "焼夷グレネードで敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["オービタルストライク", 110, "light"], d2: "軌道からのレーザーで敵全体を遠距離から焼き払う。" },
  { name: "ヴァイパー", aliases: ["ヴァイパー", "サビーヌ・カラス", "Viper", "Sabine Callas"], epithet: "毒の化学者", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 155, atk: 30, spd: 27, form: "humanoid", species: "vlviper", s1: ["スネークバイト", 235, "dark"], d1: "毒の液体で敵1体を遠距離から蝕む。", s2: ["トキシックスクリーン", 150, "dark"], d2: "毒の壁を張り、敵1体を遠距離から蝕む。中確率で毒状態にする。" },
  { name: "オーメン", aliases: ["オーメン", "Omen"], epithet: "影に潜む亡霊", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 150, atk: 30, spd: 33, form: "humanoid", species: "vlomen", s1: ["パラノイア", 150, "dark"], d1: "影の波で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["シュラウデッド・ステップ", 245, "dark"], d2: "影を渡って背後に回り込み、敵1体を斬る。" },
  { name: "キルジョイ", aliases: ["キルジョイ", "クララ・ベーリンガー", "Killjoy", "Klara B\xF6hringer"], epithet: "天才発明家の守り手", classId: "ranger", elementId: "metal", subElementId: "thunder", hp: 150, atk: 29, spd: 26, form: "humanoid", species: "vlkilljoy", s1: ["タレット射撃", 230, "metal"], d1: "自動タレットで敵1体を遠距離から撃つ。", s2: ["ナノスウォーム", 150, "metal"], d2: "ナノボットの群れで敵1体を遠距離から蝕む。中確率で毒状態にする。" },
  { name: "サイファー（VALORANT）", aliases: ["サイファー（VALORANT）", "サイファー（ヴァロラント）", "アミール・エル・アマリ", "Cypher", "Amir El Amari"], epithet: "すべてを見通す情報屋", classId: "assassin", elementId: "metal", subElementId: "faker", hp: 145, atk: 28, spd: 28, form: "humanoid", species: "vlcypher", s1: ["トラップワイヤー", 150, "metal"], d1: "ワイヤーで敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["ニューラルセフト", 240, "metal"], d2: "盗んだ情報から弱点を突き、敵1体を遠距離から撃ち抜く。" },
  { name: "ソーヴァ", aliases: ["ソーヴァ", "サーシャ・ノヴィコフ", "Sova", "Sasha Novikov"], epithet: "真実を射抜くハンター", classId: "ranger", elementId: "thunder", subElementId: "wind", hp: 155, atk: 30, spd: 28, form: "humanoid", species: "vlsova", s1: ["ハンターズフューリー", 270, "thunder"], d1: "貫くエネルギーの矢で敵1体を遠距離から射抜く。", s2: ["ショックボルト", 150, "thunder"], d2: "電撃の矢で敵1体を遠距離から撃つ。中確率で麻痺状態にする。" },
  { name: "セージ", aliases: ["セージ", "リン・イン・ウェイ", "Sage", "Ling Ying Wei"], epithet: "命を守る賢者", classId: "priest", elementId: "light", subElementId: "water", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "vlsage", s1: ["ヒーリングオーブ", 175, "light"], d1: "翡翠のオーブで味方1人のHPを回復する。", s2: ["レザレクション", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "フェニックス（VALORANT）", aliases: ["フェニックス（VALORANT）", "フェニックス（ヴァロラント）", "ジェイミー・アデイエミ", "Phoenix (VALORANT)", "Jamie Adeyemi"], epithet: "不死鳥のデュエリスト", classId: "hero", elementId: "flame", subElementId: "light", hp: 160, atk: 31, spd: 30, form: "humanoid", species: "vlphoenix", s1: ["カーブボール", 150, "flame"], d1: "曲がる閃光で敵1体を遠距離から眩ませる。中確率で幻状態にする。", s2: ["ホットハンズ", 250, "flame"], d2: "炎の火球で敵1体を遠距離から焼く。中確率でやけど状態にする。" },
  { name: "レイナ", aliases: ["レイナ", "ジャーニャ・モンドラゴン", "Reyna", "Zyanya Mondrag\xF3n"], epithet: "魂を喰らう女王", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 155, atk: 31, spd: 31, form: "humanoid", species: "vlreyna", s1: ["デバウアー", 190, "dark"], d1: "敵1体の魂を喰らい、与えたダメージの半分を吸収する。", s2: ["リーア", 150, "dark"], d2: "見つめる目玉で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "レイズ", aliases: ["レイズ", "タヤネ・アウヴェス", "Raze", "Tayane Alves"], epithet: "爆発のアーティスト", classId: "ranger", elementId: "flame", subElementId: "battle", hp: 155, atk: 30, spd: 29, form: "humanoid", species: "vlraze", s1: ["ペイント弾", 240, "flame"], d1: "ペイント弾で敵1体を遠距離から爆破する。", s2: ["ショーストッパー", 110, "flame"], d2: "巨大ロケットで敵全体を遠距離から爆破する。" },
  { name: "ジェット", aliases: ["ジェット", "ハン・ソンウ", "Jett", "Sunwoo Han"], epithet: "風を操る疾風", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 145, atk: 30, spd: 38, form: "humanoid", species: "vljett", s1: ["ブレードストーム", 260, "wind"], d1: "投げナイフの嵐で敵1体を遠距離から切り裂く。", s2: ["テイルウィンド", 230, "wind"], d2: "風をまとって瞬間移動し、敵1体を斬る。" },
  { name: "ブリーチ", aliases: ["ブリーチ", "エリック・トルステン", "Breach", "Erik Torsten"], epithet: "地震を起こす男", classId: "hero", elementId: "earth", subElementId: "battle", hp: 175, atk: 33, spd: 24, form: "humanoid", species: "vlbreach", s1: ["フォルトライン", 240, "earth"], d1: "断層の衝撃波で敵1体を遠距離から揺らす。", s2: ["ローリングサンダー", 105, "earth"], d2: "大地震で敵全体を遠距離から攻撃する。" },
  { name: "スカイ", aliases: ["スカイ", "キラ・フォスター", "Skye", "Kirra Foster"], epithet: "獣を導く追跡者", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 155, atk: 28, spd: 29, form: "humanoid", species: "vlskye", s1: ["ガイディングライト", 150, "wind"], d1: "光の鷹で敵1体を遠距離から眩ませる。中確率で幻状態にする。", s2: ["リグロー", 150, "light"], d2: "癒しの波で味方全員のHPを回復する。" },
  { name: "ヨル", aliases: ["ヨル", "桐谷諒", "キリタニ・リョウ", "Yoru", "Ryo Kiritani"], epithet: "次元を渡る詐欺師", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 150, atk: 30, spd: 34, form: "humanoid", species: "vlyoru", s1: ["ブラインドサイド", 150, "faker"], d1: "次元の光で敵1体を遠距離から眩ませる。中確率で幻状態にする。", s2: ["ゲートクラッシュ", 250, "faker"], d2: "テザーを伝って瞬間移動し、敵1体を斬る。" },
  { name: "アストラ", aliases: ["アストラ", "エフィア・ダンソ", "Astra", "Efia Danso"], epithet: "星々を操る司令塔", classId: "mage", elementId: "dark", subElementId: "light", hp: 145, atk: 28, spd: 26, form: "humanoid", species: "vlastra", s1: ["ノヴァパルス", 150, "dark"], d1: "星の衝撃で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["グラビティウェル", 235, "dark"], d2: "重力の渦で敵1体を遠距離から引き潰す。" },
  { name: "KAY/O", aliases: ["KAY/O", "ケイオー", "KAYO"], epithet: "機械の兵士", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 175, atk: 32, spd: 25, form: "robot", species: "vlkayo", s1: ["フラッシュ/ドライブ", 150, "metal"], d1: "閃光グレネードで敵1体を遠距離から眩ませる。中確率で幻状態にする。", s2: ["ゼロ/ポイント", 240, "thunder"], d2: "抑制ブレードを投げ、敵1体を遠距離から封じる。" },
  { name: "チェンバー", aliases: ["チェンバー", "ヴァンサン・ファブロン", "Chamber", "Vincent Fabron"], epithet: "紳士なスナイパー", classId: "ranger", elementId: "metal", subElementId: "light", hp: 150, atk: 31, spd: 27, form: "humanoid", species: "vlchamber", s1: ["ヘッドハンター", 265, "metal"], d1: "黄金のピストルで敵1体を遠距離から撃ち抜く。", s2: ["ランデブー", 230, "metal"], d2: "テレポートで背後に回り込み、敵1体を撃つ。" },
  { name: "ネオン（VALORANT）", aliases: ["ネオン（VALORANT）", "ネオン（ヴァロラント）", "タラ・ニコール・ディマアピ・ヴァルデス", "Neon (VALORANT)", "Tala Nicole Dimaapi Valdez"], epithet: "電光石火のスプリンター", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 145, atk: 29, spd: 39, form: "humanoid", species: "vlneon", s1: ["リレーボルト", 150, "thunder"], d1: "跳ねる電撃で敵1体を遠距離から撃つ。中確率で麻痺状態にする。", s2: ["オーバードライブ", 255, "thunder"], d2: "電流をまとって突進し、敵1体を殴りつける。" },
  { name: "フェイド", aliases: ["フェイド", "ハザル・エイレトメズ", "Fade", "Hazal Eyletmez"], epithet: "悪夢を狩る者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 150, atk: 29, spd: 28, form: "humanoid", species: "vlfade", s1: ["ホウント", 150, "dark"], d1: "悪夢の影で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["ナイトフォール", 100, "dark"], d2: "悪夢の波で敵全体を遠距離から攻撃する。" },
  { name: "ハーバー", aliases: ["ハーバー", "ヴァルン・バトラ", "Harbor", "Varun Batra"], epithet: "水壁の守り手", classId: "knight", elementId: "water", subElementId: "battle", hp: 170, atk: 31, spd: 25, form: "humanoid", species: "vlharbor", s1: ["カスケード", 240, "water"], d1: "水の壁を押し出し、敵1体を遠距離から押し潰す。", s2: ["レコニング", 105, "water"], d2: "大波で敵全体を遠距離から押し流す。" },
  { name: "ゲッコー", aliases: ["ゲッコー", "マテオ・アルメンダリス・デ・ラ・フエンテ", "Gekko", "Mateo Armend\xE1riz de la Fuente"], epithet: "生物使いのスケーター", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 150, atk: 28, spd: 30, form: "humanoid", species: "vlgekko", s1: ["ディジー・ブラスト", 150, "lovely"], d1: "ディジーのプラズマで敵1体を遠距離から眩ませる。中確率で幻状態にする。", s2: ["モッシュピット", 100, "lovely"], d2: "モッシュの爆発で敵全体を遠距離から攻撃する。" },
  { name: "デッドロック", aliases: ["デッドロック", "イセリン", "Deadlock", "Iselin"], epithet: "ナノワイヤーの番人", classId: "knight", elementId: "metal", subElementId: "earth", hp: 165, atk: 30, spd: 24, form: "humanoid", species: "vldeadlock", s1: ["グラヴネット", 150, "metal"], d1: "重力ネットで敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["アニヒレーション", 250, "metal"], d2: "ナノワイヤーの繭で敵1体を締め潰す。" },
  { name: "アイソ", aliases: ["アイソ", "リ・ジャオユー", "Iso", "Li Zhao Yu"], epithet: "盾をまとう決闘者", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 155, atk: 30, spd: 29, form: "humanoid", species: "vliso", s1: ["ダブルタップ", 245, "faker"], d1: "エネルギーの弾丸で敵1体を遠距離から撃つ。", s2: ["キル・コントラクト", 260, "faker"], d2: "決闘の空間に引き込み、敵1体を斬る。" },
  { name: "クローヴ", aliases: ["クローヴ", "Clove"], epithet: "死を笑うトリックスター", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 150, atk: 29, spd: 32, form: "humanoid", species: "vlclove", s1: ["メドル", 235, "faker"], d1: "腐敗の煙で敵1体を遠距離から蝕む。", s2: ["ピック・ミー・アップ", 160, "light"], d2: "煙から力を得て、味方1人のHPを回復する。" },
  { name: "ヴァイス", aliases: ["ヴァイス", "Vyse"], epithet: "鋼の庭の番人", classId: "knight", elementId: "metal", subElementId: "horror", hp: 165, atk: 30, spd: 25, form: "humanoid", species: "vlvyse", s1: ["レーザーヴァイン", 240, "metal"], d1: "鋼の茨で敵1体を切り裂く。", s2: ["スティールガーデン", 100, "metal"], d2: "鋼の花々で敵全体を遠距離から攻撃する。" },
  { name: "テホ", aliases: ["テホ", "Tejo"], epithet: "戦場のベテラン", classId: "ranger", elementId: "battle", subElementId: "flame", hp: 160, atk: 31, spd: 26, form: "humanoid", species: "vltejo", s1: ["ガイデッド・サルヴォ", 250, "battle"], d1: "誘導ミサイルで敵1体を遠距離から爆撃する。", s2: ["アルマゲドン", 110, "flame"], d2: "ミサイルの雨で敵全体を遠距離から爆撃する。" },
  { name: "ウェイレイ", aliases: ["ウェイレイ", "Waylay"], epithet: "光速のデュエリスト", classId: "hero", elementId: "light", subElementId: "wind", hp: 145, atk: 29, spd: 40, form: "humanoid", species: "vlwaylay", s1: ["リフラクト・ストライク", 240, "light"], d1: "光に姿を変えて突進し、敵1体を殴りつける。", s2: ["コンヴァージェント・パス", 230, "light"], d2: "収束する光の道から敵1体を遠距離から撃つ。" },
  { name: "ヴェット", aliases: ["ヴェット", "ヴェト", "Veto"], epithet: "進化する捕食者", classId: "monster", elementId: "dark", subElementId: "metal", hp: 170, atk: 32, spd: 27, form: "humanoid", species: "vlveto", s1: ["エヴォリューション", 190, "dark"], d1: "敵1体の力を奪って進化し、与えたダメージの半分を吸収する。", s2: ["チョークホールド", 245, "dark"], d2: "触手で敵1体を締め上げる。" },
  { name: "ウィングマン", aliases: ["ウィングマン", "Wingman"], epithet: "ゲッコーの相棒", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 120, atk: 25, spd: 30, form: "beast", species: "vlwingman", s1: ["タックル", 215, "lovely"], d1: "小さな体で敵1体に体当たりする。", s2: ["ウィング・フラップ", 150, "wind"], d2: "羽ばたきの風で敵1体を惑わす。中確率で幻状態にする。" },
  { name: "ディジー", aliases: ["ディジー", "Dizzy"], epithet: "宙を泳ぐ相棒", classId: "monster", elementId: "water", subElementId: "lovely", hp: 120, atk: 25, spd: 29, form: "beast", species: "vldizzy", s1: ["プラズマ・ブラスト", 150, "water"], d1: "プラズマを吐き、敵1体を遠距離から眩ませる。中確率で幻状態にする。", s2: ["みずでっぽう", 220, "water"], d2: "水を噴き出し、敵1体を遠距離から撃つ。" },
  { name: "スラッシュ", aliases: ["スラッシュ", "Thrash"], epithet: "暴れん坊の相棒", classId: "monster", elementId: "wind", subElementId: "battle", hp: 130, atk: 27, spd: 31, form: "beast", species: "vlthrash", s1: ["かみつき", 235, "battle"], d1: "鋭い牙で敵1体に噛みつく。", s2: ["ローリングアタック", 225, "wind"], d2: "回転しながら敵1体に体当たりする。" },
  { name: "モッシュ", aliases: ["モッシュ", "Mosh"], epithet: "爆発するスライム", classId: "monster", elementId: "lovely", subElementId: "flame", hp: 125, atk: 26, spd: 24, form: "slime", species: "vlmosh", s1: ["たいあたり", 215, "lovely"], d1: "弾む体で敵1体に体当たりする。", s2: ["じばくスプラッシュ", 100, "flame"], d2: "体を爆発させ、敵全体を攻撃する。" }
];
export function generateVLBatchCard(name) {
  const def = VL_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of VL_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var RK_DEFS = [
  { name: "ボッジ", aliases: ["ボッジ", "ボッジ王子", "Bojji"], epithet: "耳の聞こえぬ王子", classId: "hero", elementId: "brave", subElementId: "light", hp: 170, atk: 32, spd: 34, form: "humanoid", species: "rkbojji", s1: ["弱点突き", 270, "brave"], d1: "細い剣で敵1体の急所を突く。", s2: ["カゲとの連携", 230, "brave"], d2: "相棒カゲとの連携で敵1体を斬る。" },
  { name: "カゲ", aliases: ["カゲ", "影の一族", "Kage"], epithet: "影の相棒", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 140, atk: 29, spd: 37, form: "ghost", species: "rkkage", s1: ["影縫い", 150, "dark"], d1: "影を縫い止め、敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["影潜み斬り", 245, "dark"], d2: "影に潜んで背後に回り込み、敵1体を斬る。" },
  { name: "ダイダ", aliases: ["ダイダ", "ダイダ王子", "Daida"], epithet: "若き第二王子", classId: "hero", elementId: "battle", subElementId: "brave", hp: 165, atk: 31, spd: 27, form: "humanoid", species: "rkdaida", s1: ["王子の剣", 245, "battle"], d1: "王子の剣で敵1体を斬る。", s2: ["ボッスの力", 260, "battle"], d2: "受け継いだ巨人の力で敵1体を叩く。" },
  { name: "ヒリング", aliases: ["ヒリング", "ヒリング王妃", "Hiling"], epithet: "回復魔法の王妃", classId: "priest", elementId: "light", subElementId: "lovely", hp: 150, atk: 27, spd: 26, form: "humanoid", species: "rkhiling", s1: ["光の矢", 230, "light"], d1: "光の矢で敵1体を遠距離から射抜く。", s2: ["回復魔法", 175, "light"], d2: "回復魔法で味方1人のHPを回復する。" },
  { name: "ボッス", aliases: ["ボッス", "ボッス王", "キングボッス", "Bosse"], epithet: "最強の巨人王", classId: "knight", elementId: "earth", subElementId: "battle", hp: 195, atk: 36, spd: 18, form: "humanoid", species: "rkbosse", s1: ["巨人の一撃", 280, "earth"], d1: "巨人の力で敵1体を叩き潰す。", s2: ["王の咆哮", 110, "earth"], d2: "王の咆哮で敵全体を遠距離から震え上がらせる。" },
  { name: "ドーマス", aliases: ["ドーマス", "Domas"], epithet: "二刀流の四天王", classId: "knight", elementId: "battle", subElementId: "wind", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "rkdomas", s1: ["二刀流斬撃", 260, "battle"], d1: "二刀流で敵1体を斬りつける。", s2: ["疾風の太刀", 105, "wind"], d2: "疾風の太刀で敵全体を斬る。" },
  { name: "ベビン", aliases: ["ベビン", "Bebin"], epithet: "蛇使いの四天王", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 150, atk: 29, spd: 30, form: "humanoid", species: "rkbebin", s1: ["蛇の毒牙", 150, "dark"], d1: "蛇の毒牙で敵1体を襲う。中確率で毒状態にする。", s2: ["蛇使いの笛", 235, "dark"], d2: "笛の音で蛇を操り、敵1体を遠距離から襲わせる。" },
  { name: "アピス", aliases: ["アピス", "Apeas"], epithet: "槍と鷹の四天王", classId: "knight", elementId: "wind", subElementId: "battle", hp: 165, atk: 31, spd: 29, form: "humanoid", species: "rkapeas", s1: ["槍の突撃", 250, "wind"], d1: "槍を構えて敵1体に突撃する。", s2: ["鷹の急襲", 235, "wind"], d2: "相棒の鷹が敵1体を遠距離から急襲する。" },
  { name: "ドルーシ", aliases: ["ドルーシ", "Dorshe"], epithet: "王妃の盾の四天王", classId: "knight", elementId: "earth", subElementId: "metal", hp: 185, atk: 32, spd: 22, form: "humanoid", species: "rkdorshe", s1: ["盾バッシュ", 240, "earth"], d1: "大盾で敵1体を叩く。", s2: ["大盾の薙ぎ払い", 105, "earth"], d2: "大盾を振り回し、敵全体を薙ぎ払う。" },
  { name: "ホクロ", aliases: ["ホクロ", "Hokuro"], epithet: "忠実な従者", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 135, atk: 26, spd: 32, form: "humanoid", species: "rkhokuro", s1: ["小剣連撃", 225, "wind"], d1: "小剣で敵1体を連撃する。", s2: ["癒しの手話", 150, "light"], d2: "手話の応援で味方全員のHPを回復する。" },
  { name: "ミツマタ", aliases: ["ミツマタ", "Mitsumata"], epithet: "三つ目の大蛇", classId: "monster", elementId: "water", subElementId: "creepy", hp: 180, atk: 30, spd: 20, form: "serpent", species: "rkmitsumata", s1: ["巻き締め", 240, "water"], d1: "巨体で敵1体を巻き締める。", s2: ["毒霧ブレス", 95, "water"], d2: "毒の霧を吐き、敵全体を攻撃する。中確率で毒状態にする。" },
  { name: "デスパー", aliases: ["デスパー", "Despa"], epithet: "弱き王子の師", classId: "mage", elementId: "faker", subElementId: "light", hp: 135, atk: 26, spd: 28, form: "humanoid", species: "rkdespa", s1: ["弱者の知恵", 220, "faker"], d1: "弱者の知恵で敵1体を遠距離から攻める。", s2: ["魂の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "デスハー", aliases: ["デスハー", "デスハー王", "Desha"], epithet: "冥府の雷王", classId: "knight", elementId: "thunder", subElementId: "battle", hp: 190, atk: 35, spd: 26, form: "humanoid", species: "rkdesha", s1: ["雷の裁き", 150, "thunder"], d1: "雷を落として敵1体を遠距離から撃つ。中確率で麻痺状態にする。", s2: ["稲妻の嵐", 105, "thunder"], d2: "稲妻の嵐で敵全体を遠距離から攻撃する。" },
  { name: "オウケン", aliases: ["オウケン", "Ouken"], epithet: "不死の王子", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 170, atk: 33, spd: 35, form: "humanoid", species: "rkouken", s1: ["魂喰い", 190, "horror"], d1: "敵1体を斬り、与えたダメージの半分を吸収する。", s2: ["不死の斬撃", 255, "horror"], d2: "不死の体で敵1体を斬りつける。" },
  { name: "ミランジョ", aliases: ["ミランジョ", "魔女ミランジョ", "Miranjo"], epithet: "鏡の魔女", classId: "mage", elementId: "dark", subElementId: "faker", hp: 145, atk: 30, spd: 27, form: "humanoid", species: "rkmiranjo", s1: ["鏡の幻術", 150, "dark"], d1: "鏡の幻術で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["呪いの吸収", 190, "dark"], d2: "呪いで敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。" },
  { name: "ギガン", aliases: ["ギガン", "Gigan"], epithet: "囚われの巨人", classId: "monster", elementId: "earth", subElementId: "horror", hp: 195, atk: 34, spd: 16, form: "golem", species: "rkgigan", s1: ["怪力パンチ", 265, "earth"], d1: "怪力の拳で敵1体を殴る。", s2: ["地響き", 100, "earth"], d2: "地面を叩き、地響きで敵全体を攻撃する。" },
  { name: "シーナ", aliases: ["シーナ", "シーナ王妃", "Sheena"], epithet: "巨人の母王妃", classId: "priest", elementId: "lovely", subElementId: "earth", hp: 185, atk: 32, spd: 19, form: "humanoid", species: "rksheena", s1: ["巨人の愛", 250, "lovely"], d1: "巨人の力で敵1体を叩く。", s2: ["母の癒し", 165, "light"], d2: "母の癒しで味方1人のHPを回復する。" },
  { name: "サトゥン", aliases: ["サトゥン", "サトゥン王", "Satun"], epithet: "先代の冥府王", classId: "mage", elementId: "dark", subElementId: "thunder", hp: 190, atk: 34, spd: 23, form: "golem", species: "rksatun", s1: ["冥府の雷", 250, "dark"], d1: "冥府の雷で敵1体を遠距離から撃つ。", s2: ["神の威圧", 150, "dark"], d2: "神の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "アン（王様ランキング）", aliases: ["アン（王様ランキング）", "アン（王様）", "Ann"], epithet: "王妃の親衛隊員", classId: "knight", elementId: "light", subElementId: "battle", hp: 155, atk: 29, spd: 30, form: "humanoid", species: "rkann", s1: ["親衛隊の剣", 240, "light"], d1: "親衛隊の剣で敵1体を斬る。", s2: ["忠誠の突撃", 230, "battle"], d2: "忠誠を込めて敵1体に突撃する。" },
  { name: "ソリー", aliases: ["ソリー", "Sorii"], epithet: "城の若き騎士", classId: "knight", elementId: "battle", subElementId: "metal", hp: 160, atk: 30, spd: 25, form: "humanoid", species: "rksorii", s1: ["騎士の槍", 245, "battle"], d1: "騎士の槍で敵1体を突く。", s2: ["盾の連携", 100, "battle"], d2: "盾の連携で敵全体を攻撃する。" },
  { name: "キャプテン（冥府騎士団）", aliases: ["キャプテン（冥府騎士団）", "冥府騎士団長", "隊長（冥府騎士団）"], epithet: "冥府騎士団の長", classId: "knight", elementId: "dark", subElementId: "battle", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "rkcaptain", s1: ["冥府騎士の剣", 255, "dark"], d1: "冥府騎士の剣で敵1体を斬る。", s2: ["闇の号令", 100, "dark"], d2: "闇の号令で騎士団が敵全体を攻撃する。" },
  { name: "ブラック（冥府騎士団）", aliases: ["ブラック（冥府騎士団）", "ブラック（冥府）", "黒の騎士（冥府）"], epithet: "黒の冥府騎士", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 150, atk: 30, spd: 33, form: "humanoid", species: "rkblack", s1: ["闇討ち", 250, "dark"], d1: "闇に紛れて敵1体を討つ。", s2: ["影の恐怖", 150, "horror"], d2: "影の恐怖で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "レッド（冥府騎士団）", aliases: ["レッド（冥府騎士団）", "レッド（冥府）", "赤の騎士（冥府）"], epithet: "赤の冥府騎士", classId: "hero", elementId: "flame", subElementId: "battle", hp: 155, atk: 31, spd: 31, form: "humanoid", species: "rkred", s1: ["炎の剣", 250, "flame"], d1: "炎の剣で敵1体を斬る。", s2: ["烈火の突撃", 235, "flame"], d2: "烈火をまとって敵1体に突撃する。" },
  { name: "ババ（王様ランキング）", aliases: ["ババ（王様ランキング）", "ババ（王様）", "ギャクザのババ"], epithet: "ギャクザの魔女", classId: "mage", elementId: "horror", subElementId: "faker", hp: 130, atk: 28, spd: 24, form: "humanoid", species: "rkbaba", s1: ["魔女の呪い", 150, "horror"], d1: "魔女の呪いで敵1体を遠距離から蝕む。中確率で毒状態にする。", s2: ["鏡の予言", 235, "horror"], d2: "鏡の予言の力で敵1体を遠距離から攻める。" },
  { name: "ゲスラー", aliases: ["ゲスラー", "ゲスラン", "Gesler", "Geslan"], epithet: "裏切りの貴族", classId: "mage", elementId: "faker", subElementId: "dark", hp: 145, atk: 29, spd: 26, form: "humanoid", species: "rkgesler", s1: ["裏切りの刃", 240, "faker"], d1: "隠した刃で敵1体を斬る。", s2: ["闇の取引", 150, "faker"], d2: "闇の取引で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "フレン", aliases: ["フレン", "Fren"], epithet: "冥府の弓騎士", classId: "ranger", elementId: "thunder", subElementId: "wind", hp: 150, atk: 29, spd: 32, form: "humanoid", species: "rkfren", s1: ["雷矢", 235, "thunder"], d1: "雷の矢で敵1体を遠距離から射抜く。", s2: ["疾風の連射", 225, "wind"], d2: "疾風の連射で敵1体を遠距離から射る。" },
  { name: "魔神（王様ランキング）", aliases: ["魔神（王様ランキング）", "魔神（王様）", "契約の魔神"], epithet: "契約の小魔神", classId: "monster", elementId: "horror", subElementId: "dark", hp: 180, atk: 33, spd: 22, form: "ghost", species: "rkmajin", s1: ["力の契約", 190, "horror"], d1: "契約の力で敵1体を遠距離から蝕み、与えたダメージの半分を吸収する。", s2: ["魔神の炎", 250, "flame"], d2: "魔神の炎で敵1体を遠距離から焼く。中確率でやけど状態にする。" },
  { name: "ポイズ", aliases: ["ポイズ", "Poise"], epithet: "冥府騎士団の騎士", classId: "assassin", elementId: "creepy", subElementId: "dark", hp: 140, atk: 28, spd: 34, form: "humanoid", species: "rkpoise", s1: ["双短剣", 240, "creepy"], d1: "双短剣で敵1体を切り裂く。", s2: ["忍びの奇襲", 230, "dark"], d2: "忍び寄って敵1体を奇襲する。" }
];
export function generateRKBatchCard(name) {
  const def = RK_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of RK_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var HG_DEFS = [
  { name: "進藤ヒカル", aliases: ["進藤ヒカル", "ヒカル", "しんどうひかる", "Hikaru Shindo", "Hikaru"], epithet: "佐為を宿す少年", classId: "hero", elementId: "brave", subElementId: "light", hp: 170, atk: 32, spd: 33, form: "humanoid", species: "hghikaru", s1: ["秀策のコスミ", 255, "brave"], d1: "秀策の棋譜で覚えたコスミで敵1体を攻める。", s2: ["成長の一手", 240, "light"], d2: "自分の力で読み切った一手で敵1体を攻める。" },
  { name: "藤原佐為", aliases: ["藤原佐為", "佐為", "ふじわらのさい", "Fujiwara no Sai", "藤原の佐為"], epithet: "千年の棋士", classId: "mage", elementId: "light", subElementId: "horror", hp: 165, atk: 34, spd: 30, form: "ghost", species: "hgsai", s1: ["神の一手", 280, "light"], d1: "神の一手に迫る完璧な一手で敵1体を攻める。", s2: ["千年の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "塔矢アキラ", aliases: ["塔矢アキラ", "とうやあきら", "Akira Touya", "Akira Toya", "塔矢亮"], epithet: "名人の息子", classId: "hero", elementId: "brave", subElementId: "battle", hp: 170, atk: 33, spd: 31, form: "humanoid", species: "hgakira", s1: ["名人の血", 260, "brave"], d1: "名人の血を引く鋭い一手で敵1体を攻める。", s2: ["精密なヨセ", 240, "battle"], d2: "寸分の狂いもないヨセで敵1体を攻める。" },
  { name: "塔矢行洋", aliases: ["塔矢行洋", "塔矢名人", "とうやこうよう", "Kouyo Touya", "Koyo Toya"], epithet: "塔矢名人", classId: "knight", elementId: "battle", subElementId: "light", hp: 195, atk: 36, spd: 22, form: "humanoid", species: "hgkoyo", s1: ["名人の一手", 285, "battle"], d1: "タイトル保持者の重い一手で敵1体を攻める。", s2: ["盤上の王", 110, "light"], d2: "盤面全体を支配する打ち回しで敵全体を攻撃する。" },
  { name: "緒方精次", aliases: ["緒方精次", "おがたせいじ", "Seiji Ogata"], epithet: "冷徹な実力者", classId: "mage", elementId: "metal", subElementId: "faker", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "hgogata", s1: ["冷徹な読み", 255, "metal"], d1: "冷徹な読みで敵1体を遠距離から攻める。", s2: ["白の圧力", 150, "faker"], d2: "白の圧力で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "桑原仁", aliases: ["桑原仁", "桑原本因坊", "くわばら", "Kuwabara"], epithet: "桑原本因坊", classId: "mage", elementId: "horror", subElementId: "faker", hp: 150, atk: 30, spd: 20, form: "humanoid", species: "hgkuwabara", s1: ["本因坊の貫禄", 245, "horror"], d1: "老獪な貫禄の一手で敵1体を攻める。", s2: ["霊感のツケ", 150, "horror"], d2: "幽霊を感じる霊感のツケで敵1体を怯えさせる。中確率で恐怖状態にする。" },
  { name: "森下茂", aliases: ["森下茂", "もりしたしげる", "Shigeru Morishita"], epithet: "研究会の主宰", classId: "hero", elementId: "flame", subElementId: "battle", hp: 185, atk: 34, spd: 24, form: "humanoid", species: "hgmorishita", s1: ["豪腕の一手", 265, "flame"], d1: "豪腕で石を叩きつける一手で敵1体を攻める。", s2: ["盤上の嵐", 100, "flame"], d2: "嵐のような攻めで敵全体を攻撃する。" },
  { name: "和谷義高", aliases: ["和谷義高", "和谷", "わやよしたか", "Yoshitaka Waya", "Waya"], epithet: "院生の兄貴分", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 160, atk: 30, spd: 32, form: "humanoid", species: "hgwaya", s1: ["ネット碁の速攻", 245, "wind"], d1: "ネット碁で鍛えた速攻で敵1体を遠距離から攻める。", s2: ["和谷の悪手返し", 225, "wind"], d2: "悪手を好手に変える粘りで敵1体を攻める。" },
  { name: "伊角慎一郎", aliases: ["伊角慎一郎", "伊角", "いすみしんいちろう", "Shinichiro Isumi", "Isumi"], epithet: "真摯な院生", classId: "hero", elementId: "water", subElementId: "light", hp: 165, atk: 31, spd: 27, form: "humanoid", species: "hgisumi", s1: ["中国流布石", 250, "water"], d1: "中国で学んだ布石で敵1体を遠距離から攻める。", s2: ["伊角の好手", 190, "water"], d2: "敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "越智康介", aliases: ["越智康介", "越智", "おちこうすけ", "Kosuke Ochi"], epithet: "プライドの秀才", classId: "mage", elementId: "faker", subElementId: "metal", hp: 145, atk: 29, spd: 28, form: "humanoid", species: "hgochi", s1: ["棋譜暗記の一手", 240, "faker"], d1: "暗記した棋譜通りの一手で敵1体を攻める。", s2: ["プライドの読み", 150, "faker"], d2: "プライドをかけた読みで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "本田敏則", aliases: ["本田敏則", "本田", "ほんだとしのり", "Toshinori Honda"], epithet: "堅実な院生", classId: "knight", elementId: "earth", subElementId: "battle", hp: 180, atk: 32, spd: 23, form: "humanoid", species: "hghonda", s1: ["堅実な布石", 250, "earth"], d1: "堅実な布石の一手で敵1体を攻める。", s2: ["本田の粘り", 230, "earth"], d2: "最後まで粘る一手で敵1体を攻める。" },
  { name: "奈瀬明日美", aliases: ["奈瀬明日美", "奈瀬", "なせあすみ", "Asumi Nase"], epithet: "負けず嫌いの女院生", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 150, atk: 28, spd: 31, form: "humanoid", species: "hgnase", s1: ["明日美のアタリ", 240, "lovely"], d1: "気合いのアタリで敵1体を攻める。", s2: ["癒しの応援", 160, "light"], d2: "元気な応援で味方1人のHPを回復する。" },
  { name: "福井雄太", aliases: ["福井雄太", "福井", "ふくいゆうた", "Yuta Fukui"], epithet: "早碁の院生", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 155, atk: 29, spd: 35, form: "humanoid", species: "hgfukui", s1: ["早碁ラッシュ", 250, "thunder"], d1: "考えなしの速さで敵1体を連打する。", s2: ["秒読みの連打", 100, "thunder"], d2: "秒読みの連打で敵全体を攻撃する。" },
  { name: "佐伯光一", aliases: ["佐伯光一", "佐伯", "さえきこういち", "Koichi Saeki"], epithet: "温厚なプロ棋士", classId: "priest", elementId: "light", subElementId: "wind", hp: 165, atk: 30, spd: 28, form: "humanoid", species: "hgsaeki", s1: ["温厚な好手", 240, "light"], d1: "温厚な人柄から生まれる好手で敵1体を攻める。", s2: ["連帯の総打ち", 100, "light"], d2: "研究会の仲間との連帯で敵全体を攻撃する。" },
  { name: "真柴充", aliases: ["真柴充", "真柴", "ましばみつる", "Mitsuru Mashiba"], epithet: "自信家のプロ棋士", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 160, atk: 31, spd: 27, form: "humanoid", species: "hgmashiba", s1: ["真柴の挑発", 150, "faker"], d1: "挑発で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["実力の断言", 245, "faker"], d2: "断言通りの一手で敵1体を攻める。" },
  { name: "芦原弘幸", aliases: ["芦原弘幸", "芦原", "あしわらひろゆき", "Hiroyuki Ashiwara"], epithet: "塔矢門下の長兄", classId: "hero", elementId: "lovely", subElementId: "light", hp: 160, atk: 29, spd: 30, form: "humanoid", species: "hgashiwara", s1: ["明るい布石", 235, "lovely"], d1: "明るい打ち回しの布石で敵1体を攻める。", s2: ["塔矢門下の連携", 225, "light"], d2: "門下の連携の一手で敵1体を攻める。" },
  { name: "倉田厚", aliases: ["倉田厚", "倉田", "くらたあつし", "Atsushi Kurata"], epithet: "大らかな実力者", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 185, atk: 33, spd: 21, form: "humanoid", species: "hgkurata", s1: ["大らかな大場", 255, "earth"], d1: "大らかに大場を占める一手で敵1体を攻める。", s2: ["扇子の風", 150, "earth"], d2: "扇子の風で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "社清春", aliases: ["社清春", "社", "やしろきよはる", "Kiyoharu Yashiro"], epithet: "関西の若手プロ", classId: "hero", elementId: "flame", subElementId: "battle", hp: 165, atk: 32, spd: 30, form: "humanoid", species: "hgyashiro", s1: ["関西の攻め", 260, "flame"], d1: "関西仕込みの激しい攻めで敵1体を攻める。", s2: ["社の劫争い", 235, "battle"], d2: "劫争いを制する一手で敵1体を攻める。" },
  { name: "椿俊郎", aliases: ["椿俊郎", "椿", "つばきとしろう", "Toshiro Tsubaki"], epithet: "巨漢の試験官", classId: "knight", elementId: "battle", subElementId: "earth", hp: 190, atk: 34, spd: 19, form: "humanoid", species: "hgtsubaki", s1: ["巨漢の圧力", 270, "battle"], d1: "巨漢の圧力の一手で敵1体を攻める。", s2: ["優しい指導手", 220, "earth"], d2: "見た目に反して優しい指導手で敵1体を攻める。" },
  { name: "門脇龍彦", aliases: ["門脇龍彦", "門脇", "かどわきたつひこ", "Tatsuhiko Kadowaki"], epithet: "ネット碁の挑戦者", classId: "ranger", elementId: "metal", subElementId: "dark", hp: 175, atk: 32, spd: 26, form: "humanoid", species: "hgkadowaki", s1: ["プロの読み", 250, "metal"], d1: "プロの読みの一手で敵1体を攻める。", s2: ["幽玄の挑戦", 240, "dark"], d2: "謎の強者への挑戦の一手で敵1体を攻める。" },
  { name: "篠田八段", aliases: ["篠田八段", "篠田先生", "しのだ", "Shinoda"], epithet: "院生の指導者", classId: "knight", elementId: "normal", subElementId: "battle", hp: 170, atk: 31, spd: 24, form: "humanoid", species: "hgshinoda", s1: ["院生への指導手", 240, "normal"], d1: "長年の指導手で敵1体を攻める。", s2: ["院生の号令", 95, "normal"], d2: "院生たちの号令で敵全体を攻撃する。" },
  { name: "白川道夫", aliases: ["白川道夫", "白川先生", "しらかわみちお", "Michio Shirakawa"], epithet: "子ども碁教室の先生", classId: "priest", elementId: "lovely", subElementId: "light", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "hgshirakawa", s1: ["子ども教室の手本", 230, "lovely"], d1: "手本のような一手で敵1体を攻める。", s2: ["癒しの碁会", 150, "light"], d2: "碁会の和やかさで味方全員のHPを回復する。" },
  { name: "日高敏之", aliases: ["日高敏之", "日高", "ひだかとしゆき", "Toshiyuki Hidaka"], epithet: "試験場の院生", classId: "mage", elementId: "metal", subElementId: "normal", hp: 155, atk: 29, spd: 26, form: "humanoid", species: "hghidaka", s1: ["試験場の読み", 240, "metal"], d1: "試験場で鍛えた読みで敵1体を攻める。", s2: ["日高の粘着", 150, "metal"], d2: "粘着する一手で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "加賀鉄男", aliases: ["加賀鉄男", "加賀", "かがてつお", "Tetsuo Kaga"], epithet: "将棋部のエース", classId: "hero", elementId: "battle", subElementId: "flame", hp: 170, atk: 33, spd: 29, form: "humanoid", species: "hgkaga", s1: ["将棋仕込みの攻め", 255, "battle"], d1: "将棋仕込みの読みの攻めで敵1体を攻める。", s2: ["詰めの一手", 245, "flame"], d2: "詰め将棋のような一手で敵1体を攻める。" },
  { name: "三谷祐輝", aliases: ["三谷祐輝", "三谷", "みたにゆうき", "Yuki Mitani"], epithet: "碁会所の少年", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 145, atk: 29, spd: 30, form: "humanoid", species: "hgmitani", s1: ["サロンの悪手", 240, "dark"], d1: "碁会所で覚えた際どい一手で敵1体を攻める。", s2: ["悔しさの反撃", 230, "dark"], d2: "悔しさをぶつける反撃の一手で敵1体を攻める。" },
  { name: "藤崎あかり", aliases: ["藤崎あかり", "ふじさきあかり", "Akari Fujisaki"], epithet: "葉瀬中囲碁部員", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 140, atk: 26, spd: 29, form: "humanoid", species: "hgakari", s1: ["あかりの初手", 225, "lovely"], d1: "元気いっぱいの初手で敵1体を攻める。", s2: ["癒しの観戦", 150, "light"], d2: "応援の観戦で味方1人のHPを回復する。" },
  { name: "筒井公宏", aliases: ["筒井公宏", "筒井", "つついきみひろ", "Kimihiro Tsutsui"], epithet: "定石書の申し子", classId: "mage", elementId: "normal", subElementId: "metal", hp: 145, atk: 27, spd: 24, form: "humanoid", species: "hgtsutsui", s1: ["定石書の一手", 240, "normal"], d1: "定石書通りの一手で敵1体を遠距離から攻める。", s2: ["筒井の暗記力", 220, "metal"], d2: "暗記した変化で敵1体を攻める。" },
  { name: "金子正子", aliases: ["金子正子", "金子", "かねこまさこ", "Masako Kaneko"], epithet: "豪快な女子部員", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 155, atk: 30, spd: 27, form: "humanoid", species: "hgkaneko", s1: ["豪快なアタリ", 250, "battle"], d1: "豪快なアタリで敵1体を攻める。", s2: ["金子の勝負勘", 235, "lovely"], d2: "勝負勘の一手で敵1体を攻める。" },
  { name: "岸本薫", aliases: ["岸本薫", "岸本", "きしもとかおる", "Kaoru Kishimoto"], epithet: "海王中囲碁部主将", classId: "knight", elementId: "metal", subElementId: "battle", hp: 165, atk: 31, spd: 28, form: "humanoid", species: "hgkishimoto", s1: ["元院生の読み", 250, "metal"], d1: "元院生の読みの一手で敵1体を攻める。", s2: ["岸本の詰め", 240, "battle"], d2: "冷静な詰めの一手で敵1体を攻める。" },
  { name: "三谷佳子", aliases: ["三谷佳子", "佳子", "みたによしこ", "Yoshiko Mitani"], epithet: "三谷の姉", classId: "priest", elementId: "lovely", subElementId: "light", hp: 140, atk: 25, spd: 26, form: "humanoid", species: "hgyoshiko", s1: ["癒しの差し入れ", 170, "light"], d1: "弟への差し入れで味方1人のHPを回復する。", s2: ["佳子の応援手", 220, "lovely"], d2: "応援を込めた一手で敵1体を攻める。" },
  { name: "尹先生", aliases: ["尹先生", "ユン先生", "尹", "Yoon"], epithet: "韓国の碁の先生", classId: "knight", elementId: "earth", subElementId: "light", hp: 170, atk: 31, spd: 23, form: "humanoid", species: "hgyoon", s1: ["死活の指導", 250, "earth"], d1: "死活の指導の一手で敵1体を遠距離から攻める。", s2: ["道場の総稽古", 105, "earth"], d2: "道場の総稽古で敵全体を攻撃する。" },
  { name: "市河晴美", aliases: ["市河晴美", "市河", "いちかわはるみ", "Harumi Ichikawa"], epithet: "碁会所の看板娘", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 145, atk: 26, spd: 27, form: "humanoid", species: "hgichikawa", s1: ["サロンの笑顔", 225, "lovely"], d1: "看板娘の笑顔の一手で敵1体を攻める。", s2: ["癒しの接客", 155, "light"], d2: "温かい接客で味方1人のHPを回復する。" },
  { name: "塔矢明子", aliases: ["塔矢明子", "とうやあきこ", "Akiko Touya", "Akiko Toya"], epithet: "塔矢家の母", classId: "priest", elementId: "lovely", subElementId: "light", hp: 150, atk: 27, spd: 24, form: "humanoid", species: "hgakiko", s1: ["母の見守り", 190, "lovely"], d1: "敵1体を攻め、与えたダメージの半分を吸収する。", s2: ["明子の静かな一手", 230, "lovely"], d2: "静かな一手で敵1体を攻める。" },
  { name: "進藤美津子", aliases: ["進藤美津子", "美津子", "しんどうみつこ", "Mitsuko Shindo"], epithet: "ヒカルの母", classId: "priest", elementId: "normal", subElementId: "lovely", hp: 145, atk: 26, spd: 25, form: "humanoid", species: "hgmitsuko", s1: ["母の心配手", 220, "normal"], d1: "心配を込めた一手で敵1体を攻める。", s2: ["癒しの夕食", 165, "light"], d2: "手作りの夕食で味方1人のHPを回復する。" },
  { name: "進藤平八", aliases: ["進藤平八", "平八", "しんどうへいはち", "Heihachi Shindo"], epithet: "ヒカルの祖父", classId: "knight", elementId: "earth", subElementId: "normal", hp: 160, atk: 29, spd: 20, form: "humanoid", species: "hgheihachi", s1: ["蔵の古碁盤", 250, "earth"], d1: "蔵の古碁盤の重みの一手で敵1体を攻める。", s2: ["平八の自慢手", 230, "normal"], d2: "自慢の一手で敵1体を攻める。" },
  { name: "秋山次郎", aliases: ["秋山次郎", "秋山", "あきやまじろう", "Jiro Akiyama"], epithet: "囲碁記者の目", classId: "ranger", elementId: "faker", subElementId: "wind", hp: 150, atk: 28, spd: 29, form: "humanoid", species: "hgakiyama", s1: ["記者の速報手", 240, "faker"], d1: "記者の速報のような一手で敵1体を遠距離から攻める。", s2: ["棋譜の嵐", 100, "wind"], d2: "集めた棋譜の嵐で敵全体を攻撃する。" },
  { name: "洪秀英", aliases: ["洪秀英", "秀英", "ホン・スヨン", "Suyong Hong", "Hong Suyong"], epithet: "韓国の院生", classId: "hero", elementId: "wind", subElementId: "thunder", hp: 155, atk: 30, spd: 33, form: "humanoid", species: "hghong", s1: ["韓国の速攻", 250, "wind"], d1: "韓国で鍛えた速攻で敵1体を攻める。", s2: ["秀英の突進", 235, "thunder"], d2: "まっすぐな突進の一手で敵1体を攻める。" },
  { name: "安太善", aliases: ["安太善", "アン・テソン", "Taeseon An", "An Taeseon"], epithet: "韓国の実力者", classId: "knight", elementId: "earth", subElementId: "battle", hp: 190, atk: 35, spd: 21, form: "humanoid", species: "hgahn", s1: ["韓国棋院の圧力", 270, "earth"], d1: "韓国棋院の圧力の一手で敵1体を攻める。", s2: ["盤上の大波", 105, "water"], d2: "大波のような攻めで敵全体を攻撃する。" },
  { name: "高永夏", aliases: ["高永夏", "永夏", "コ・ヨンハ", "Yongha Ko", "Ko Yongha"], epithet: "韓国の天才棋士", classId: "mage", elementId: "dark", subElementId: "metal", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "hgko", s1: ["冷酷な好手", 275, "dark"], d1: "冷酷な好手で敵1体を攻める。", s2: ["永夏の読み", 150, "dark"], d2: "深い読みで敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "楽平信", aliases: ["楽平信", "楽平", "ルー・ピンフイ", "Ping Le", "Le Ping"], epithet: "中国の少年院生", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 140, atk: 28, spd: 34, form: "humanoid", species: "hgleping", s1: ["北京の元気手", 240, "flame"], d1: "元気いっぱいの一手で敵1体を攻める。", s2: ["楽平の突撃", 230, "lovely"], d2: "恐れ知らずの突撃の一手で敵1体を攻める。" },
  { name: "趙石", aliases: ["趙石", "チャオ・シー", "Shi Zhao", "Zhao Shi"], epithet: "中国の若き実力者", classId: "mage", elementId: "ice", subElementId: "metal", hp: 165, atk: 32, spd: 28, form: "humanoid", species: "hgzhao", s1: ["静寂の布石", 255, "ice"], d1: "静寂の布石の一手で敵1体を攻める。", s2: ["趙石の終盤力", 240, "metal"], d2: "終盤力の一手で敵1体を攻める。" },
  { name: "楊海", aliases: ["楊海", "ヤン・ハイ", "Hai Yang", "Yang Hai"], epithet: "中国の指導者", classId: "priest", elementId: "water", subElementId: "wind", hp: 165, atk: 30, spd: 27, form: "humanoid", species: "hgyanghai", s1: ["中国流の指導", 245, "water"], d1: "中国流の指導の一手で敵1体を攻める。", s2: ["楊海の定石", 230, "wind"], d2: "正確な定石の一手で敵1体を攻める。" },
  { name: "王世振", aliases: ["王世振", "ワン・シージェン", "Shizhen Wang", "Wang Shizhen"], epithet: "中国のプロ棋士", classId: "mage", elementId: "metal", subElementId: "earth", hp: 170, atk: 31, spd: 25, form: "humanoid", species: "hgwang", s1: ["終盤の計算", 250, "metal"], d1: "終盤の計算の一手で敵1体を遠距離から攻める。", s2: ["王世振の粘り", 235, "earth"], d2: "粘りの一手で敵1体を攻める。" },
  { name: "船越龍二", aliases: ["船越龍二", "船越", "ふなこしりゅうじ", "Ryuji Funakoshi"], epithet: "碁会所のアマ強豪", classId: "hero", elementId: "water", subElementId: "normal", hp: 160, atk: 29, spd: 24, form: "humanoid", species: "hgfunakoshi", s1: ["サロンの指導碁", 240, "water"], d1: "指導碁の余裕の一手で敵1体を攻める。", s2: ["船越の余裕手", 225, "normal"], d2: "余裕の一手で敵1体を攻める。" },
  { name: "村瀬悟郎", aliases: ["村瀬悟郎", "村瀬", "むらせごろう", "Goro Murase"], epithet: "碁会所の常連", classId: "hero", elementId: "earth", subElementId: "dark", hp: 165, atk: 30, spd: 22, form: "humanoid", species: "hgmurase", s1: ["常連の老獪手", 245, "earth"], d1: "常連の老獪な一手で敵1体を攻める。", s2: ["村瀬の笑い手", 150, "earth"], d2: "笑い飛ばす一手で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "本因坊秀策", aliases: ["本因坊秀策", "秀策", "ほんいんぼうしゅうさく", "Shusaku Honinbo", "Shusaku"], epithet: "棋聖・本因坊秀策", classId: "mage", elementId: "light", subElementId: "brave", hp: 180, atk: 35, spd: 27, form: "humanoid", species: "hgshusaku", s1: ["耳赤の一手", 280, "light"], d1: "耳赤の一手と呼ばれる天才の一手で敵1体を攻める。", s2: ["秀策流布石", 105, "light"], d2: "秀策流の布石で敵全体を攻撃する。" },
  { name: "虎次郎", aliases: ["虎次郎", "とらじろう", "Torajiro", "幼き秀策"], epithet: "幼き秀策", classId: "hero", elementId: "brave", subElementId: "wind", hp: 150, atk: 30, spd: 33, form: "humanoid", species: "hgtorajiro", s1: ["若き秀策の攻め", 250, "brave"], d1: "若き秀策の攻めで敵1体を攻める。", s2: ["虎次郎の好手", 235, "wind"], d2: "天才少年の好手で敵1体を攻める。" },
  { name: "座間王座", aliases: ["座間王座", "座間", "ざま", "Zama"], epithet: "王座保持者", classId: "knight", elementId: "dark", subElementId: "battle", hp: 190, atk: 35, spd: 23, form: "humanoid", species: "hgzama", s1: ["王座の威圧", 150, "dark"], d1: "王座の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。", s2: ["座間の一手", 270, "dark"], d2: "タイトル保持者の重い一手で敵1体を攻める。" }
];
export function generateHGBatchCard(name) {
  const def = HG_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of HG_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var ST_DEFS = [
  { name: "網代慎平", aliases: ["網代慎平", "あじろしんぺい", "Shinpei Ajiro"], epithet: "死に戻る観測者", classId: "hero", elementId: "brave", subElementId: "light", hp: 175, atk: 32, spd: 30, form: "humanoid", species: "stshinpei", s1: ["観測者の鉈", 245, "brave"], d1: "ループで見切った動きを読み、鉈で敵1体を斬りつける。", s2: ["ループの蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "小舟潮", aliases: ["小舟潮", "こふねうしお", "Ushio Kofune"], epithet: "島の太陽", classId: "hero", elementId: "water", subElementId: "lovely", hp: 170, atk: 31, spd: 34, form: "humanoid", species: "stushio", s1: ["全力キック", 250, "water"], d1: "助走をつけた全力のキックで敵1体を蹴り飛ばす。", s2: ["プリントショット", 105, "water"], d2: "プリントした無数の小物を遠距離から撃ち出し、敵全体を攻撃する。" },
  { name: "小舟澪", aliases: ["小舟澪", "こふねみお", "Mio Kofune"], epithet: "姉想いの妹", classId: "priest", elementId: "lovely", subElementId: "water", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "stmio", s1: ["渾身のビンタ", 230, "lovely"], d1: "感情を込めた渾身の平手打ちで敵1体を打つ。", s2: ["癒しの手料理", 160, "light"], d2: "手作りの料理で味方1人のHPを回復する。" },
  { name: "南方ひづる", aliases: ["南方ひづる", "みなかたひづる", "Hizuru Minakata"], epithet: "もう一人の私を宿す作家", classId: "mage", elementId: "dark", subElementId: "faker", hp: 165, atk: 33, spd: 26, form: "humanoid", species: "sthizuru", s1: ["大ハンマー", 260, "dark"], d1: "巨大なハンマーを振り下ろし、敵1体を叩き潰す。", s2: ["小説家の洞察", 150, "faker"], d2: "物語を読む目で敵1体を遠距離から見抜く。中確率で混乱状態にする。" },
  { name: "南方竜之介", aliases: ["南方竜之介", "みなかたりゅうのすけ", "Ryunosuke Minakata"], epithet: "姉に宿る弟の魂", classId: "hero", elementId: "battle", subElementId: "dark", hp: 160, atk: 34, spd: 28, form: "ghost", species: "stryunosuke", s1: ["竜之介の怪力", 270, "battle"], d1: "生身を超えた怪力の一撃で敵1体を殴り飛ばす。", s2: ["怪力の薙ぎ払い", 100, "battle"], d2: "怪力で周囲を薙ぎ払い、敵全体を攻撃する。" },
  { name: "菱形窓", aliases: ["菱形窓", "ひしがたそう", "Sou Hishigata"], epithet: "医者の息子", classId: "ranger", elementId: "metal", subElementId: "battle", hp: 175, atk: 31, spd: 25, form: "humanoid", species: "stsou", s1: ["猟銃の一射", 240, "metal"], d1: "猟銃で敵1体を遠距離から撃ち抜く。", s2: ["癒しの手当て", 170, "light"], d2: "医者の息子の応急手当てで味方1人のHPを回復する。" },
  { name: "菱形朱鷺子", aliases: ["菱形朱鷺子", "ひしがたときこ", "Tokiko Hishigata"], epithet: "影に仕える少女", classId: "mage", elementId: "horror", subElementId: "dark", hp: 145, atk: 29, spd: 27, form: "humanoid", species: "sttokiko", s1: ["影への命令", 150, "horror"], d1: "使役する影で敵1体を遠距離から襲わせる。中確率で恐怖状態にする。", s2: ["影の群れ", 100, "horror"], d2: "無数の影を放ち、敵全体を攻撃する。" },
  { name: "菱形青銅", aliases: ["菱形青銅", "ひしがたせいどう", "Seidou Hishigata"], epithet: "日都ヶ島の医師", classId: "alchemist", elementId: "dark", subElementId: "horror", hp: 185, atk: 32, spd: 22, form: "humanoid", species: "stseidou", s1: ["解剖医のメス", 250, "dark"], d1: "解剖医のメスで敵1体の急所を切り裂く。", s2: ["影の移植手術", 190, "dark"], d2: "敵1体を斬り、与えたダメージの半分を吸収する。" },
  { name: "菱形千登勢", aliases: ["菱形千登勢", "ひしがたちとせ", "Chitose Hishigata"], epithet: "シデの器", classId: "mage", elementId: "horror", subElementId: "dark", hp: 170, atk: 31, spd: 24, form: "humanoid", species: "stchitose", s1: ["千登勢の呪縛", 240, "horror"], d1: "古の呪縛で敵1体を締め上げる。", s2: ["器の祈り", 150, "horror"], d2: "神の器としての祈りで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "根津銀次郎", aliases: ["根津銀次郎", "ねづぎんじろう", "Ginjirou Nezu"], epithet: "島の狩人", classId: "ranger", elementId: "earth", subElementId: "battle", hp: 180, atk: 33, spd: 23, form: "humanoid", species: "stginjirou", s1: ["狩人の狙撃", 255, "earth"], d1: "長年の勘で敵1体を遠距離から狙撃する。", s2: ["狩りの罠", 150, "earth"], d2: "仕掛けた罠で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "凸村哲", aliases: ["凸村哲", "とつむらてつ", "Tetsu Totsumura"], epithet: "日都ヶ島の駐在", classId: "knight", elementId: "metal", subElementId: "normal", hp: 185, atk: 30, spd: 21, form: "humanoid", species: "sttetsu", s1: ["警棒の一撃", 235, "metal"], d1: "警棒で敵1体を力いっぱい打つ。", s2: ["癒しのパトロール", 140, "light"], d2: "島を見回るついでに味方全員のHPを回復する。" },
  { name: "雁木真砂人", aliases: ["雁木真砂人", "かりきまさひと", "Masahito Kariki"], epithet: "ひづるの担当編集", classId: "mage", elementId: "faker", subElementId: "normal", hp: 160, atk: 28, spd: 26, form: "humanoid", species: "stmasahito", s1: ["編集者の赤ペン", 230, "faker"], d1: "赤ペンの容赦ない指摘で敵1体を斬る。", s2: ["締切の圧力", 150, "faker"], d2: "締切の圧力で敵1体を遠距離から追い詰める。中確率で混乱状態にする。" },
  { name: "小舟アラン", aliases: ["小舟アラン", "アラン・コフネ", "Alan Kofune"], epithet: "食堂コフネの店主", classId: "hero", elementId: "flame", subElementId: "light", hp: 190, atk: 30, spd: 20, form: "humanoid", species: "stalan", s1: ["炎のフライパン", 245, "flame"], d1: "熱したフライパンで敵1体を叩く。", s2: ["癒しの島料理", 180, "light"], d2: "島の食材の料理で味方1人のHPを回復する。" },
  { name: "ハイネ", aliases: ["ハイネ", "Haine"], epithet: "影の母", classId: "mage", elementId: "horror", subElementId: "dark", hp: 195, atk: 35, spd: 29, form: "ghost", species: "sthaine", s1: ["影の触手", 260, "horror"], d1: "無数の影の触手で敵1体を絡め取る。", s2: ["母の呼び声", 105, "horror"], d2: "全ての影の母の呼び声で敵全体を攻撃する。中確率で恐怖状態にする。" },
  { name: "シデ", aliases: ["シデ", "四本手", "Shide"], epithet: "四本手の影", classId: "monster", elementId: "dark", subElementId: "horror", hp: 200, atk: 36, spd: 27, form: "golem", species: "stshide", s1: ["四本手の連撃", 280, "dark"], d1: "四本の腕で敵1体を休みなく連打する。", s2: ["大鎌の薙ぎ", 100, "dark"], d2: "巨大な鎌を薙ぎ、敵全体を攻撃する。" },
  { name: "ヒルコ", aliases: ["ヒルコ", "ヒルコ様", "蛭子", "Hiruko"], epithet: "日都ヶ島に祀られし神", classId: "mage", elementId: "horror", subElementId: "light", hp: 260, atk: 37, spd: 25, form: "ghost", species: "sthiruko", s1: ["神の触手", 290, "horror"], d1: "神の影の触手で敵1体を打ち据える。", s2: ["影を生む胎動", 110, "horror"], d2: "影を生み出す胎動の衝撃で敵全体を攻撃する。" },
  { name: "小舟潮の影", aliases: ["小舟潮の影", "影の潮", "影潮", "Ushio's Shadow"], epithet: "潮の影", classId: "monster", elementId: "water", subElementId: "horror", hp: 175, atk: 32, spd: 33, form: "humanoid", species: "stushiokage", s1: ["プリント鉈", 250, "water"], d1: "プリントした鉈で敵1体を斬りつける。", s2: ["プリントショットガン", 235, "water"], d2: "プリントした猟銃で敵1体を遠距離から撃つ。" }
];
export var ST_SPLR_NAMES = new Set(["ヒルコ"]);
export function generateSTBatchCard(name) {
  const def = ST_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return ST_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of ST_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var OT_DEFS = [
  { name: "小戸川宏", aliases: ["小戸川宏", "小戸川", "おどかわひろし", "Hiroshi Odokawa", "Odokawa", "オッドタクシー", "Odd Taxi"], epithet: "夜の街を走るタクシー運転手", classId: "ranger", elementId: "water", subElementId: "normal", hp: 185, atk: 30, spd: 26, form: "humanoid", species: "otodokawa", s1: ["タクシーダッシュ", 240, "water"], d1: "深夜の街を駆け抜け、タクシーで敵1体に突っ込む。", s2: ["鋭い観察眼", 150, "normal"], d2: "客の嘘を見抜く目で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "白川美桜", aliases: ["白川美桜", "白川", "しらかわみほ", "Miho Shirakawa"], epithet: "剛力医院の看護師", classId: "priest", elementId: "lovely", subElementId: "light", hp: 155, atk: 27, spd: 31, form: "humanoid", species: "otshirakawa", s1: ["カポエイラキック", 235, "lovely"], d1: "趣味のカポエイラの蹴りで敵1体を蹴り飛ばす。", s2: ["癒しの診察", 165, "light"], d2: "丁寧な診察で味方1人のHPを回復する。" },
  { name: "剛力歩", aliases: ["剛力歩", "剛力", "ごうりきあゆむ", "Ayumu Gouriki"], epithet: "剛力医院の院長", classId: "hero", elementId: "battle", subElementId: "earth", hp: 195, atk: 33, spd: 20, form: "humanoid", species: "otgouriki", s1: ["ゴリラパンチ", 260, "battle"], d1: "ゴリラの怪力パンチで敵1体を殴り飛ばす。", s2: ["命の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "柿花泰史", aliases: ["柿花泰史", "柿花", "かきはなたいち", "Taichi Kakihana"], epithet: "見栄っ張りな無職", classId: "mage", elementId: "faker", subElementId: "normal", hp: 145, atk: 26, spd: 28, form: "humanoid", species: "otkakihana", s1: ["盛った年収アピール", 150, "faker"], d1: "盛ったプロフィールで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["奇跡のマッチング", 225, "faker"], d2: "奇跡の出会いを信じて敵1体に突撃する。" },
  { name: "二階堂ルイ", aliases: ["二階堂ルイ", "二階堂", "にかいどうるい", "Rui Nikaidou"], epithet: "ミステリーキッスのリーダー", classId: "priest", elementId: "lovely", subElementId: "light", hp: 150, atk: 28, spd: 33, form: "humanoid", species: "otnikaidou", s1: ["センターの輝き", 240, "lovely"], d1: "センターの輝きを放ち、敵1体を圧倒する。", s2: ["アイドルの笑顔", 105, "lovely"], d2: "ステージの笑顔と歌で敵全体を攻撃する。" },
  { name: "市村しほ", aliases: ["市村しほ", "市村", "いちむらしほ", "Shiho Ichimura"], epithet: "ミステリーキッスの猫娘", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 140, atk: 27, spd: 35, form: "humanoid", species: "otichimura", s1: ["猫パンチ連打", 230, "lovely"], d1: "猫のような素早いパンチで敵1体を連打する。", s2: ["小悪魔の囁き", 150, "lovely"], d2: "小悪魔な囁きで敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "三矢ユキ", aliases: ["三矢ユキ", "三矢", "みつやゆき", "Yuki Mitsuya"], epithet: "謎多き黒猫アイドル", classId: "mage", elementId: "horror", subElementId: "dark", hp: 145, atk: 29, spd: 32, form: "humanoid", species: "otmitsuya", s1: ["黒猫の爪", 240, "horror"], d1: "黒猫の鋭い爪で敵1体を切り裂く。", s2: ["影のステージ", 100, "horror"], d2: "影に包まれたステージの圧力で敵全体を攻撃する。中確率で恐怖状態にする。" },
  { name: "田中徹", aliases: ["田中徹", "たなかとおる", "Tooru Tanaka", "Tanaka"], epithet: "復讐に燃える元ファン", classId: "ranger", elementId: "dark", subElementId: "horror", hp: 170, atk: 34, spd: 30, form: "humanoid", species: "ottanaka", s1: ["復讐の銃撃", 250, "dark"], d1: "復讐心を込めた銃撃で敵1体を遠距離から撃つ。", s2: ["消しゴムへの執念", 150, "dark"], d2: "ドードーの消しゴムへの執念で敵1体を惑わす。中確率で混乱状態にする。" },
  { name: "大門兄", aliases: ["大門兄", "だいもんあに", "Daimon Ani"], epithet: "練馬署の兄貴巡査", classId: "knight", elementId: "metal", subElementId: "battle", hp: 180, atk: 31, spd: 24, form: "humanoid", species: "otdaimonani", s1: ["職務質問", 150, "metal"], d1: "鋭い職務質問で敵1体を遠距離から足止めする。中確率で麻痺状態にする。", s2: ["逮捕の一撃", 245, "metal"], d2: "逮捕術の一撃で敵1体を打ち据える。" },
  { name: "大門弟", aliases: ["大門弟", "だいもんおとうと", "Daimon Otouto"], epithet: "兄貴思いの弟巡査", classId: "knight", elementId: "metal", subElementId: "faker", hp: 165, atk: 29, spd: 27, form: "humanoid", species: "otdaimonotouto", s1: ["賄賂の囁き", 150, "faker"], d1: "甘い囁きで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["弟の警棒", 230, "metal"], d2: "兄貴譲りの警棒さばきで敵1体を打つ。" },
  { name: "ドブ", aliases: ["ドブ", "Dobu"], epithet: "凶暴なマンドリル幹部", classId: "hero", elementId: "battle", subElementId: "dark", hp: 195, atk: 35, spd: 23, form: "humanoid", species: "otdobu", s1: ["ドブの鉄拳", 275, "battle"], d1: "マンドリルの鉄拳で敵1体を叩き潰す。", s2: ["威圧の咆哮", 105, "battle"], d2: "地響きのような咆哮で敵全体を攻撃する。中確率で恐怖状態にする。" },
  { name: "ヤノ", aliases: ["ヤノ", "Yano"], epithet: "韻を踏む極道", classId: "mage", elementId: "dark", subElementId: "faker", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "otyano", s1: ["ラップバトル", 150, "dark"], d1: "休みないライムで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["針の連撃", 250, "dark"], d2: "ヤマアラシの針のような連撃で敵1体を突く。" },
  { name: "関口", aliases: ["関口", "せきぐち", "Sekiguchi"], epithet: "ヤノの忠実な子分", classId: "assassin", elementId: "dark", subElementId: "normal", hp: 150, atk: 27, spd: 26, form: "humanoid", species: "otsekiguchi", s1: ["子分の突撃", 225, "dark"], d1: "兄貴分の命令で敵1体に突撃する。", s2: ["脅しの電話", 150, "dark"], d2: "震える声の脅し電話で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "今井", aliases: ["今井", "いまい", "Imai"], epithet: "億万長者の熱狂ファン", classId: "priest", elementId: "lovely", subElementId: "thunder", hp: 155, atk: 26, spd: 25, form: "humanoid", species: "otimai", s1: ["癒しの声援", 160, "light"], d1: "推しへの声援の温かさで味方1人のHPを回復する。", s2: ["スカンクガス", 100, "lovely"], d2: "スカンクのガスを放ち、敵全体を攻撃する。中確率で毒状態にする。" },
  { name: "樺沢太一", aliases: ["樺沢太一", "樺沢", "かばさわたいち", "Taichi Kabasawa"], epithet: "バズりたがりのカバ", classId: "mage", elementId: "normal", subElementId: "faker", hp: 190, atk: 28, spd: 18, form: "humanoid", species: "otkabasawa", s1: ["自撮りフラッシュ", 150, "normal"], d1: "自撮りのフラッシュで敵1体を遠距離から幻惑する。中確率で幻状態にする。", s2: ["拡散希望の一撃", 235, "normal"], d2: "バズりたい一心の一撃で敵1体を殴る。" },
  { name: "山本", aliases: ["山本", "やまもと", "Yamamoto"], epithet: "ミステリーキッスのマネージャー", classId: "mage", elementId: "faker", subElementId: "metal", hp: 160, atk: 28, spd: 27, form: "humanoid", species: "otyamamoto", s1: ["スケジュール管理", 150, "faker"], d1: "過密スケジュールで敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["裏側の工作", 190, "faker"], d2: "裏側の工作で敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "馬場", aliases: ["馬場", "ばば", "Baba"], epithet: "ホモサピエンスの馬面", classId: "hero", elementId: "normal", subElementId: "wind", hp: 170, atk: 29, spd: 30, form: "humanoid", species: "otbaba", s1: ["馬場のツッコミ", 240, "normal"], d1: "鋭いツッコミで敵1体を叩く。", s2: ["漫才の掛け合い", 100, "normal"], d2: "相方との掛け合いの勢いで敵全体を攻撃する。" },
  { name: "柴垣", aliases: ["柴垣", "しばがき", "Shibagaki"], epithet: "ホモサピエンスの柴犬", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 160, atk: 28, spd: 31, form: "humanoid", species: "otshibagaki", s1: ["柴垣のボケ", 150, "normal"], d1: "天然ボケで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["噛みつきツッコミ", 235, "normal"], d2: "噛みつくようなツッコミで敵1体を攻める。" },
  { name: "呑楽", aliases: ["呑楽", "どんらく", "Donraku"], epithet: "落語の真打", classId: "priest", elementId: "wind", subElementId: "lovely", hp: 165, atk: 30, spd: 22, form: "humanoid", species: "otdonraku", s1: ["扇子の粋", 245, "wind"], d1: "粋な扇子さばきで敵1体を打ち据える。", s2: ["癒しの高座", 140, "light"], d2: "高座の温かい笑いで味方全員のHPを回復する。" }
];
export function generateOTBatchCard(name) {
  const def = OT_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of OT_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var BT_DEFS = [
  { name: "レゴシ", aliases: ["レゴシ", "れごし", "Legoshi", "Legosi", "BEASTARS", "ビースターズ"], epithet: "本能と戦う灰色狼", classId: "hero", elementId: "battle", subElementId: "normal", hp: 195, atk: 34, spd: 28, form: "humanoid", species: "btlegoshi", s1: ["灰色狼の牙", 270, "battle"], d1: "鋭い牙と爪で敵1体を切り裂く。", s2: ["本能の咆哮", 105, "battle"], d2: "抑えきれない本能の咆哮で敵全体を攻撃する。中確率で恐怖状態にする。" },
  { name: "ハル", aliases: ["ハル", "はる", "Haru"], epithet: "小さな体のドワーフウサギ", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 140, atk: 26, spd: 34, form: "humanoid", species: "btharu", s1: ["小さな猛獣キック", 225, "lovely"], d1: "小柄な体から繰り出す意外なほど強い蹴りで敵1体を蹴る。", s2: ["癒しの園芸", 160, "light"], d2: "園芸部の花と緑の力で味方1人のHPを回復する。" },
  { name: "ルイ", aliases: ["ルイ", "るい", "Louis"], epithet: "チェリートンの花形スター", classId: "hero", elementId: "brave", subElementId: "battle", hp: 180, atk: 32, spd: 30, form: "humanoid", species: "btlouis", s1: ["赤鹿の角突き", 260, "brave"], d1: "立派な角で敵1体を突き上げる。", s2: ["主役の威圧", 150, "brave"], d2: "主役の威圧感で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "ジュノ（BEASTARS）", aliases: ["ジュノ（BEASTARS）", "BEASTARSのジュノ", "ビースターズのジュノ", "Juno (BEASTARS)"], epithet: "野心家の雌狼", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 170, atk: 30, spd: 32, form: "humanoid", species: "btjuno", s1: ["雌狼の爪", 250, "battle"], d1: "雌狼の鋭い爪で敵1体を切り裂く。", s2: ["野心の歌声", 105, "lovely"], d2: "舞台を奪う歌声の衝撃で敵全体を攻撃する。" },
  { name: "ジャック（BEASTARS）", aliases: ["ジャック（BEASTARS）", "BEASTARSのジャック", "ビースターズのジャック", "Jack (BEASTARS)"], epithet: "忠実なラブラドール", classId: "hero", elementId: "light", subElementId: "normal", hp: 175, atk: 29, spd: 27, form: "humanoid", species: "btjack", s1: ["忠犬の突進", 240, "light"], d1: "親友を守る一心で敵1体に突進する。", s2: ["癒しの寄り添い", 165, "light"], d2: "そっと寄り添う温かさで味方1人のHPを回復する。" },
  { name: "ゴーシャ", aliases: ["ゴーシャ", "ごーしゃ", "Gosha"], epithet: "毒を持つコモドドラゴン", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 190, atk: 33, spd: 22, form: "humanoid", species: "btgosha", s1: ["毒の牙", 255, "dragon"], d1: "毒を含む牙で敵1体に噛みつく。中確率で毒状態にする。", s2: ["コモドの睨み", 150, "dark"], d2: "爬虫類の冷たい睨みで敵1体を遠距離から金縛りにする。中確率で麻痺状態にする。" },
  { name: "ヤフヤ", aliases: ["ヤフヤ", "やふや", "Yafya", "Yahya"], epithet: "崇高なるビースター", classId: "hero", elementId: "brave", subElementId: "light", hp: 210, atk: 35, spd: 26, form: "humanoid", species: "btyafya", s1: ["ビースターの鉄拳", 280, "brave"], d1: "崇高なるビースターの鉄拳で敵1体を殴り飛ばす。", s2: ["正義の追跡", 235, "brave"], d2: "逃がさない追跡の末、敵1体を遠距離から捕らえる。" },
  { name: "メロン", aliases: ["メロン", "めろん", "Melon"], epithet: "豹とガゼルの混血", classId: "monster", elementId: "horror", subElementId: "dark", hp: 260, atk: 37, spd: 31, form: "humanoid", species: "btmelon", s1: ["混血の爪牙", 290, "horror"], d1: "豹の爪と牙で敵1体を残酷に切り裂く。", s2: ["味覚の狂気", 110, "horror"], d2: "味を求める狂気の衝撃で敵全体を攻撃する。" },
  { name: "ビル（BEASTARS）", aliases: ["ビル（BEASTARS）", "BEASTARSのビル", "ビースターズのビル", "Bill (BEASTARS)"], epithet: "自信家のベンガルトラ", classId: "hero", elementId: "battle", subElementId: "flame", hp: 200, atk: 35, spd: 25, form: "humanoid", species: "btbill", s1: ["ベンガルトラの猛爪", 275, "battle"], d1: "虎の猛爪で敵1体を切り裂く。", s2: ["血の味の覚醒", 190, "battle"], d2: "血の味に覚醒し敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "エルズ", aliases: ["エルズ", "えるず", "Els"], epithet: "アンゴラヤギの少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "btels", s1: ["アンゴラの頭突き", 230, "lovely"], d1: "ふわふわの毛の下から敵1体に頭突きする。", s2: ["手紙の想い", 150, "lovely"], d2: "託された手紙の想いで敵1体を遠距離から揺さぶる。中確率で幻状態にする。" },
  { name: "テム", aliases: ["テム", "てむ", "Tem"], epithet: "アルパカの生徒", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 145, atk: 26, spd: 30, form: "humanoid", species: "bttem", s1: ["アルパカの蹴り", 220, "wind"], d1: "アルパカの後ろ蹴りで敵1体を蹴る。", s2: ["残された手紙", 0, "normal"], d2: "ステージに手紙を残す。特に何も起きないが想いは届く。" },
  { name: "ピナ", aliases: ["ピナ", "ぴな", "Pina"], epithet: "ドールシープの色男", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 155, atk: 28, spd: 31, form: "humanoid", species: "btpina", s1: ["色男の囁き", 150, "faker"], d1: "甘い囁きで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["ドールシープの角", 240, "faker"], d2: "巻き角で敵1体を突く。" },
  { name: "レゴム", aliases: ["レゴム", "れごむ", "Legom"], epithet: "卵を産む雌鶏", classId: "priest", elementId: "normal", subElementId: "wind", hp: 135, atk: 25, spd: 28, form: "humanoid", species: "btlegom", s1: ["くちばし連打", 215, "normal"], d1: "くちばしで敵1体を素早く連打する。", s2: ["癒しの卵", 160, "light"], d2: "栄養満点の卵で味方1人のHPを回復する。" },
  { name: "ミズチ", aliases: ["ミズチ", "みずち", "Mizuchi"], epithet: "ハーレクインの兎", classId: "mage", elementId: "faker", subElementId: "horror", hp: 150, atk: 28, spd: 33, form: "humanoid", species: "btmizuchi", s1: ["ハーレクインの爪", 235, "faker"], d1: "斑模様の兎の爪で敵1体を引っかく。", s2: ["差別の毒舌", 150, "faker"], d2: "棘のある毒舌で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "リズ", aliases: ["リズ", "りず", "Riz"], epithet: "ヒグマの優等生", classId: "monster", elementId: "horror", subElementId: "battle", hp: 205, atk: 36, spd: 21, form: "humanoid", species: "btriz", s1: ["ヒグマの怪力", 285, "horror"], d1: "抑えていたヒグマの怪力で敵1体を叩き潰す。", s2: ["蜂蜜の誘惑", 150, "horror"], d2: "蜂蜜の甘い誘惑で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "サヌ", aliases: ["サヌ", "さぬ", "Sanu"], epithet: "演劇部部長のペリカン", classId: "ranger", elementId: "wind", subElementId: "light", hp: 160, atk: 28, spd: 27, form: "humanoid", species: "btsanu", s1: ["ペリカンの翼撃", 235, "wind"], d1: "大きな翼の一撃で敵1体を打つ。", s2: ["部長の号令", 100, "wind"], d2: "部長の号令と共に部員総出で敵全体を攻撃する。" },
  { name: "イブキ", aliases: ["イブキ", "いぶき", "Ibuki (BEASTARS)"], epithet: "獅子組の参謀", classId: "knight", elementId: "battle", subElementId: "brave", hp: 195, atk: 34, spd: 24, form: "humanoid", species: "btibuki", s1: ["獅子組の制裁", 270, "battle"], d1: "獅子組の制裁で敵1体を打ち据える。", s2: ["参謀の読み", 150, "battle"], d2: "参謀の読みで敵1体を遠距離から足止めする。中確率で麻痺状態にする。" },
  { name: "アガタ", aliases: ["アガタ", "あがた", "Agata"], epithet: "若き獅子組", classId: "hero", elementId: "battle", subElementId: "dark", hp: 180, atk: 32, spd: 29, form: "humanoid", species: "btagata", s1: ["若獅子の爪", 255, "battle"], d1: "若い獅子の爪で敵1体を切り裂く。", s2: ["裏社会の連撃", 105, "battle"], d2: "裏社会の連携で敵全体を攻撃する。" },
  { name: "ミグノ", aliases: ["ミグノ", "みぐの", "Miguno"], epithet: "ブチハイエナの音楽家", classId: "ranger", elementId: "earth", subElementId: "battle", hp: 170, atk: 30, spd: 30, form: "humanoid", species: "btmiguno", s1: ["ハイエナの顎", 250, "earth"], d1: "骨まで砕く顎で敵1体に噛みつく。", s2: ["ギターの音色", 150, "lovely"], d2: "バンドのギターの音色で敵1体を遠距離から幻惑する。中確率で幻状態にする。" },
  { name: "ダーラム", aliases: ["ダーラム", "だーらむ", "Durham"], epithet: "コヨーテの室友", classId: "hero", elementId: "earth", subElementId: "wind", hp: 175, atk: 31, spd: 32, form: "humanoid", species: "btdurham", s1: ["コヨーテの牙", 245, "earth"], d1: "コヨーテの牙で敵1体に噛みつく。", s2: ["疾走の遠吠え", 100, "earth"], d2: "疾走する群れの遠吠えで敵全体を攻撃する。" },
  { name: "コロ", aliases: ["コロ", "ころ", "Collot"], epithet: "穏やかなシープドッグ", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 185, atk: 29, spd: 20, form: "humanoid", species: "btcollot", s1: ["シープドッグの体当たり", 250, "normal"], d1: "大きな体で敵1体に体当たりする。", s2: ["癒しのもふもふ", 155, "light"], d2: "もふもふの毛並みの温かさで味方1人のHPを回復する。" },
  { name: "ヴォス", aliases: ["ヴォス", "ぼす", "Voss"], epithet: "フェネックの小兵", classId: "assassin", elementId: "wind", subElementId: "faker", hp: 130, atk: 27, spd: 36, form: "humanoid", species: "btvoss", s1: ["フェネックの奇襲", 230, "wind"], d1: "小柄さを活かした奇襲で敵1体を攻める。", s2: ["小兵の悪知恵", 150, "faker"], d2: "悪知恵の限りを尽くし敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "カイ（BEASTARS）", aliases: ["カイ（BEASTARS）", "BEASTARSのカイ", "ビースターズのカイ", "Kai (BEASTARS)"], epithet: "マングースの演劇部員", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 150, atk: 29, spd: 33, form: "humanoid", species: "btkai", s1: ["マングースの爪", 240, "faker"], d1: "素早い爪で敵1体を切り裂く。", s2: ["役への執念", 150, "faker"], d2: "奪われた役への執念で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "アオバ", aliases: ["アオバ", "あおば", "Aoba (BEASTARS)"], epithet: "ハクトウワシの生徒", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 165, atk: 30, spd: 34, form: "humanoid", species: "btaoba", s1: ["ワシの急降下", 260, "wind"], d1: "空から急降下し、敵1体を爪で掴む。", s2: ["空からの威嚇", 100, "wind"], d2: "上空からの威嚇の衝撃で敵全体を攻撃する。" },
  { name: "タオ", aliases: ["タオ", "たお", "Tao"], epithet: "クロヒョウの演劇部員", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 170, atk: 32, spd: 35, form: "humanoid", species: "bttao", s1: ["クロヒョウの爪", 265, "dark"], d1: "漆黒の豹の爪で敵1体を切り裂く。", s2: ["影縫いの爪", 150, "dark"], d2: "影を縫い止める爪で敵1体を遠距離から狙う。中確率で麻痺状態にする。" },
  { name: "キビ", aliases: ["キビ", "きび", "Kibi"], epithet: "アリクイの生徒", classId: "hero", elementId: "earth", subElementId: "normal", hp: 155, atk: 27, spd: 24, form: "humanoid", species: "btkibi", s1: ["アリクイの舌打ち", 225, "earth"], d1: "長い舌の一撃を遠距離から敵1体に放つ。", s2: ["蟻塚の守り", 0, "normal"], d2: "蟻塚のように身を固める。特に何も起きないが安心感がある。" },
  { name: "ゾーイ", aliases: ["ゾーイ", "ぞーい", "Zoe"], epithet: "ヤギの演劇部員", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 145, atk: 26, spd: 28, form: "humanoid", species: "btzoe", s1: ["ヤギの頭突き", 220, "lovely"], d1: "ヤギの頭突きで敵1体を打つ。", s2: ["演劇部の小道具", 100, "lovely"], d2: "小道具を総動員して敵全体を攻撃する。" },
  { name: "エレン（BEASTARS）", aliases: ["エレン（BEASTARS）", "BEASTARSのエレン", "ビースターズのエレン", "Ellen (BEASTARS)"], epithet: "シマウマの女子生徒", classId: "hero", elementId: "normal", subElementId: "faker", hp: 155, atk: 28, spd: 30, form: "humanoid", species: "btellen", s1: ["シマウマの蹴り", 245, "normal"], d1: "シマウマの力強い蹴りで敵1体を蹴る。", s2: ["縞模様の幻惑", 150, "normal"], d2: "縞模様の幻惑で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "サリー（BEASTARS）", aliases: ["サリー（BEASTARS）", "BEASTARSのサリー", "ビースターズのサリー", "Sally (BEASTARS)"], epithet: "リスの女子生徒", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 135, atk: 26, spd: 35, form: "humanoid", species: "btsally", s1: ["リスの素早い一撃", 225, "wind"], d1: "素早い動きで敵1体を攻める。", s2: ["癒しの木の実", 155, "light"], d2: "蓄えた木の実で味方1人のHPを回復する。" },
  { name: "シイラ", aliases: ["シイラ", "しいら", "Sheila"], epithet: "チーターのダンサー", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 160, atk: 30, spd: 36, form: "humanoid", species: "btsheila", s1: ["チーターの疾走爪", 255, "flame"], d1: "最速の疾走から敵1体を爪で切り裂く。", s2: ["情熱のダンス", 105, "flame"], d2: "情熱的なダンスの衝撃で敵全体を攻撃する。" },
  { name: "サゴン", aliases: ["サゴン", "さごん", "Sagwan"], epithet: "ゴマフアザラシの留学生", classId: "hero", elementId: "water", subElementId: "ice", hp: 175, atk: 29, spd: 23, form: "humanoid", species: "btsagwan", s1: ["アザラシの突進", 240, "water"], d1: "水しぶきと共に敵1体へ突進する。", s2: ["北海の歌声", 150, "water"], d2: "北の海の歌声で敵1体を遠距離から凍えさせる。中確率で凍結状態にする。" },
  { name: "セブン", aliases: ["セブン", "せぶん", "Sebun", "Seven"], epithet: "メリノ種の羊", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 150, atk: 26, spd: 25, form: "humanoid", species: "btsebun", s1: ["メリノの頭突き", 215, "lovely"], d1: "ふかふかの毛の下から敵1体に頭突きする。", s2: ["癒しの毛糸", 150, "light"], d2: "自慢の毛糸の温かさで味方全員のHPを回復する。" },
  { name: "オグマ", aliases: ["オグマ", "おぐま", "Oguma"], epithet: "ルイの父たる大富豪", classId: "alchemist", elementId: "metal", subElementId: "brave", hp: 190, atk: 31, spd: 22, form: "humanoid", species: "btoguma", s1: ["財閥の鉄槌", 250, "metal"], d1: "財閥の力そのものの一撃で敵1体を打ち据える。", s2: ["買収の囁き", 150, "faker"], d2: "甘い買収の囁きで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "トキ", aliases: ["トキ", "とき", "Toki"], epithet: "レゴシの祖母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 140, atk: 25, spd: 26, form: "humanoid", species: "bttoki", s1: ["祖母の愛の平手", 210, "light"], d1: "愛のこもった平手で敵1体を打つ。", s2: ["世代の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "キュー", aliases: ["キュー", "きゅー", "Kyu"], epithet: "兎の戦闘員", classId: "assassin", elementId: "horror", subElementId: "battle", hp: 155, atk: 31, spd: 34, form: "humanoid", species: "btkyu", s1: ["兎の連続蹴り", 260, "horror"], d1: "戦闘員の兎の連続蹴りで敵1体を蹴り続ける。", s2: ["戦闘員の眼光", 150, "horror"], d2: "鋭い眼光で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "ドルフィ", aliases: ["ドルフィ", "どるふぃ", "Dolph"], epithet: "獅子組の古参", classId: "knight", elementId: "battle", subElementId: "metal", hp: 200, atk: 34, spd: 21, form: "humanoid", species: "btdolph", s1: ["古参の重拳", 275, "battle"], d1: "古参の重い拳で敵1体を殴る。", s2: ["獅子組の結束", 105, "battle"], d2: "獅子組の結束の一斉攻撃で敵全体を攻撃する。" },
  { name: "フリー", aliases: ["フリー", "ふりー", "Free"], epithet: "自由奔放な獅子", classId: "hero", elementId: "battle", subElementId: "flame", hp: 185, atk: 33, spd: 30, form: "humanoid", species: "btfree", s1: ["奔放な獅子の爪", 265, "battle"], d1: "気ままな獅子の爪で敵1体を切り裂く。", s2: ["炎の鬣", 150, "flame"], d2: "燃える鬣の炎を遠距離から敵1体に放つ。中確率でやけど状態にする。" }
];
export var BT_SPLR_NAMES = new Set(["メロン"]);
export function generateBTBatchCard(name) {
  const def = BT_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return BT_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of BT_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var NJ_DEFS = [
  { name: "相生祐子", aliases: ["相生祐子", "相生", "あいおいゆうこ", "ゆうこ", "Yuuko Aioi", "Yuuko", "日常", "Nichijou"], epithet: "時定高校の元気娘", classId: "hero", elementId: "normal", subElementId: "battle", hp: 165, atk: 30, spd: 32, form: "humanoid", species: "njyuuko", s1: ["セロリパンチ", 240, "normal"], d1: "セロリを握りしめて敵1体を殴りつける。", s2: ["セロリの歌", 105, "normal"], d2: "セロリの歌の大合唱で敵全体を攻撃する。" },
  { name: "長野原みお", aliases: ["長野原みお", "長野原", "ながのはらみお", "みお", "Mio Naganohara", "Mio"], epithet: "漫画家志望のツッコミ役", classId: "hero", elementId: "water", subElementId: "normal", hp: 155, atk: 29, spd: 30, form: "humanoid", species: "njmio", s1: ["原稿投げ", 150, "water"], d1: "描きかけの原稿を遠距離から敵1体に投げつける。中確率で混乱状態にする。", s2: ["癒しのキューブ", 160, "light"], d2: "お気に入りのキューブの癒しで味方1人のHPを回復する。" },
  { name: "水上麻衣", aliases: ["水上麻衣", "水上", "みなかみまい", "Mai Minakami", "Mai"], epithet: "無口な読書家", classId: "mage", elementId: "normal", subElementId: "light", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "njmai", s1: ["無言の読書", 150, "normal"], d1: "静かな読書の集中力で敵1体を遠距離から圧倒する。中確率で幻状態にする。", s2: ["彫刻刀の一閃", 245, "normal"], d2: "木彫りの彫刻刀で敵1体を一閃する。" },
  { name: "東雲なの", aliases: ["東雲なの", "東雲", "しののめなの", "なの", "Nano Shinonome", "Nano"], epithet: "背中にねじのあるロボット", classId: "hero", elementId: "metal", subElementId: "normal", hp: 170, atk: 30, spd: 26, form: "robot", species: "njnano", s1: ["ロールケーキアーム", 230, "metal"], d1: "腕から出したロールケーキで敵1体を叩く。", s2: ["修理の蘇生", 0, "light"], d2: "倒れた味方1人を修理してHP半分で蘇生する。クールタイム3ターン。" },
  { name: "はかせ", aliases: ["はかせ", "東雲博士", "博士", "しののめはかせ", "Hakase", "Hakase Shinonome"], epithet: "東雲研究所の天才児", classId: "priest", elementId: "light", subElementId: "metal", hp: 135, atk: 27, spd: 29, form: "humanoid", species: "njhakase", s1: ["サメのお絵描き", 150, "light"], d1: "大好きなサメの絵を遠距離から敵1体に見せつける。中確率で混乱状態にする。", s2: ["発明品の大爆発", 110, "light"], d2: "自慢の発明品が大爆発し、敵全体を攻撃する。" },
  { name: "阪本", aliases: ["阪本", "阪本さん", "さかもと", "Sakamoto"], epithet: "関西弁を話す黒猫", classId: "monster", elementId: "normal", subElementId: "battle", hp: 130, atk: 28, spd: 33, form: "cat", species: "njsakamoto", s1: ["猫パンチ", 225, "normal"], d1: "素早い猫パンチで敵1体を連打する。", s2: ["阪本のお説教", 150, "normal"], d2: "関西弁のお説教で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "安中榛名", aliases: ["安中榛名", "安中", "あんなかはるな", "榛名", "Haruna Annaka"], epithet: "バドミントン部の天然娘", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 150, atk: 28, spd: 34, form: "humanoid", species: "njannaka", s1: ["バドミントン強打", 240, "wind"], d1: "バドミントンのスマッシュで敵1体を打ち抜く。", s2: ["疾風ラリー", 105, "wind"], d2: "目にも止まらぬラリーの連打で敵全体を攻撃する。" },
  { name: "笹原幸治郎", aliases: ["笹原幸治郎", "笹原", "ささはらこうじろう", "幸治郎", "Kojiro Sasahara"], epithet: "ヤギに乗る自称貴族", classId: "hero", elementId: "battle", subElementId: "earth", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "njsasahara", s1: ["貴族の剣戟", 250, "battle"], d1: "貴族の剣さばきで敵1体を斬りつける。", s2: ["ヤギの突進", 200, "earth"], d2: "愛ヤギと共に敵1体へ突進する。" },
  { name: "立花みさと", aliases: ["立花みさと", "立花", "たちばなみさと", "みさと", "Misato Tachibana"], epithet: "銃器を携えるツンデレ", classId: "hero", elementId: "flame", subElementId: "battle", hp: 160, atk: 31, spd: 31, form: "humanoid", species: "njmisato", s1: ["銃器乱射", 105, "flame"], d1: "取り出した銃器を乱射し、敵全体を攻撃する。", s2: ["照れ隠しパンチ", 235, "flame"], d2: "照れ隠しの渾身パンチで敵1体を殴る。" },
  { name: "中之条剛", aliases: ["中之条剛", "中之条", "なかのじょうつよし", "剛", "Tsuyoshi Nakanojo"], epithet: "モヒカンの理髪師の息子", classId: "hero", elementId: "normal", subElementId: "wind", hp: 165, atk: 30, spd: 28, form: "humanoid", species: "njnakanojo", s1: ["モヒカンの意地", 230, "normal"], d1: "モヒカンの意地を懸けた一撃で敵1体を殴る。", s2: ["ハサミ投げ", 150, "wind"], d2: "理容師のハサミを遠距離から敵1体に投げる。中確率で麻痺状態にする。" },
  { name: "高崎学", aliases: ["高崎学", "高崎", "たかさきまなぶ", "学", "Manabu Takasaki"], epithet: "一途な国語教師", classId: "hero", elementId: "normal", subElementId: "battle", hp: 170, atk: 29, spd: 23, form: "humanoid", species: "njtakasaki", s1: ["チョーク投げ", 150, "normal"], d1: "国語教師のチョークを遠距離から敵1体に投げる。", s2: ["一途な告白", 0, "normal"], d2: "一途な想いを叫ぶ。特に何も起きないが心は熱い。" },
  { name: "桜井泉", aliases: ["桜井泉", "桜井先生", "さくらいいずみ", "泉", "Izumi Sakurai"], epithet: "気弱な英語教師", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 145, atk: 26, spd: 25, form: "humanoid", species: "njsakurai", s1: ["どもりの号令", 150, "lovely"], d1: "緊張で震える号令で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["癒しの保健室", 165, "light"], d2: "保健室の安らぎで味方1人のHPを回復する。" },
  { name: "中村加奈", aliases: ["中村加奈", "中村先生", "中村", "なかむらかな", "加奈", "Kana Nakamura"], epithet: "ロボットを追う理科教師", classId: "mage", elementId: "metal", subElementId: "dark", hp: 155, atk: 30, spd: 27, form: "humanoid", species: "njnakamura", s1: ["科学の実験爆発", 110, "metal"], d1: "理科室の実験が爆発し、敵全体を攻撃する。", s2: ["ロボット解析", 150, "dark"], d2: "ロボットの解析データで敵1体を遠距離から狙う。中確率で麻痺状態にする。" },
  { name: "関口ユリア", aliases: ["関口ユリア", "関口", "せきぐちゆりあ", "ユリア", "Yuria Sekiguchi"], epithet: "占い好きな控えめ娘", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 145, atk: 27, spd: 28, form: "humanoid", species: "njsekiguchi", s1: ["占いのカード", 150, "faker"], d1: "占いのカードで敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["控えめな一撃", 215, "faker"], d2: "控えめながら芯のある一撃で敵1体を攻める。" },
  { name: "桜井誠", aliases: ["桜井誠", "誠", "さくらいまこと", "Makoto Sakurai"], epithet: "姉思いな弟", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 150, atk: 28, spd: 30, form: "humanoid", species: "njmakoto", s1: ["悪戯キック", 220, "normal"], d1: "悪戯好きの素早いキックで敵1体を蹴る。", s2: ["お菓子の誘惑", 150, "lovely"], d2: "お菓子の甘い誘惑で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "長野原よしの", aliases: ["長野原よしの", "よしの", "ながのはらよしの", "Yoshino Naganohara"], epithet: "悪戯好きなみおの姉", classId: "hero", elementId: "flame", subElementId: "battle", hp: 160, atk: 31, spd: 29, form: "humanoid", species: "njyoshino", s1: ["いたずら爆弾", 240, "flame"], d1: "悪戯の爆弾を遠距離から敵1体に投げ込む。", s2: ["姉の威圧パンチ", 250, "battle"], d2: "姉の威圧を込めたパンチで敵1体を殴る。" },
  { name: "立花みほし", aliases: ["立花みほし", "みほし", "たちばなみほし", "Mihoshi Tachibana"], epithet: "フェンシング部の妹", classId: "hero", elementId: "water", subElementId: "wind", hp: 150, atk: 29, spd: 33, form: "humanoid", species: "njmihoshi", s1: ["フェンシング突き", 245, "water"], d1: "フェンシングの鋭い突きで敵1体を刺す。", s2: ["剣道の気合", 100, "water"], d2: "気合の声と共に敵全体へ衝撃を放つ。" },
  { name: "ウェボシー", aliases: ["ウェボシー", "うぇぼしー", "Weboshi"], epithet: "ヘルベチカの素朴な少女", classId: "hero", elementId: "normal", subElementId: "wind", hp: 140, atk: 26, spd: 26, form: "humanoid", species: "njweboshi", s1: ["素朴な一撃", 215, "normal"], d1: "素朴でまっすぐな一撃を敵1体に放つ。", s2: ["田舎の風", 150, "wind"], d2: "故郷の風の幻影で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "フェっちゃん", aliases: ["フェっちゃん", "ふぇっちゃん", "Fecchan", "Fe-chan"], epithet: "ヘルベチカの元気娘", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 145, atk: 27, spd: 31, form: "humanoid", species: "njfecchan", s1: ["元気な挨拶", 150, "lovely"], d1: "元気すぎる挨拶の圧で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["フェっちゃんパンチ", 225, "lovely"], d2: "元気いっぱいのパンチで敵1体を殴る。" },
  { name: "ビスケット2号", aliases: ["ビスケット2号", "ビスケット", "Biscuit No.2", "Biscuit"], epithet: "中村が作ったロボット", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 180, atk: 31, spd: 21, form: "robot", species: "njbiscuit", s1: ["ビスケットアーム", 235, "metal"], d1: "頑丈なロボットアームで敵1体を殴る。", s2: ["エネルギー吸収", 190, "metal"], d2: "敵1体を掴んでエネルギーを奪い、与えたダメージの半分を吸収する。" },
  { name: "校長（日常）", aliases: ["校長（日常）", "日常の校長", "時定高校校長", "校長先生（日常）", "Principal (Nichijou)"], epithet: "鹿と死闘を繰り広げる校長", classId: "hero", elementId: "earth", subElementId: "battle", hp: 185, atk: 33, spd: 22, form: "humanoid", species: "njprincipal", s1: ["鹿との死闘", 260, "earth"], d1: "鹿と渡り合う格闘術で敵1体を打ち据える。", s2: ["威厳の咆哮", 105, "earth"], d2: "校長の威厳ある咆哮で敵全体を攻撃する。中確率で恐怖状態にする。" },
  { name: "鹿（日常）", aliases: ["鹿（日常）", "日常の鹿", "時定高校の鹿", "Deer (Nichijou)"], epithet: "校長と戦った鹿", classId: "monster", elementId: "earth", subElementId: "wind", hp: 175, atk: 32, spd: 30, form: "beast", species: "njdeer", s1: ["鹿の角突き", 250, "earth"], d1: "立派な角で敵1体を突き上げる。", s2: ["疾風の蹄", 200, "wind"], d2: "疾風のような蹄の連撃で敵1体を蹴る。" },
  { name: "前田（日常）", aliases: ["前田（日常）", "日常の前田", "前田", "Maeda (Nichijou)"], epithet: "工事現場の作業員", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 31, spd: 20, form: "humanoid", species: "njmaeda", s1: ["工事現場の一撃", 245, "earth"], d1: "工事現場で鍛えた一撃で敵1体を殴る。", s2: ["瓦礫の山", 100, "earth"], d2: "瓦礫の山を崩し、敵全体を攻撃する。" },
  { name: "大工（日常）", aliases: ["大工（日常）", "日常の大工", "大工", "Daiku (Nichijou)"], epithet: "ヘルベチカの大工", classId: "hero", elementId: "normal", subElementId: "earth", hp: 175, atk: 30, spd: 21, form: "humanoid", species: "njdaiku", s1: ["大工の金槌", 240, "normal"], d1: "大工の金槌で敵1体を打ち据える。", s2: ["癒しの棲家", 150, "light"], d2: "心安らぐ棲家の力で味方全員のHPを回復する。" }
];
export function generateNJBatchCard(name) {
  const def = NJ_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of NJ_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var HK_DEFS = [
  { name: "折木奉太郎", aliases: ["折木奉太郎", "折木", "奉太郎", "おりきほうたろう", "Houtarou Oreki", "Houtarou", "氷菓", "Hyouka"], epithet: "省エネ主義の名探偵", classId: "mage", elementId: "normal", subElementId: "faker", hp: 170, atk: 30, spd: 27, form: "humanoid", species: "hkhoutarou", s1: ["灰色の推理", 150, "faker"], d1: "灰色の頭脳で謎を解き明かし、敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["氷菓の真相", 270, "normal"], d2: "50年前の事件の真相を突きつけ、敵1体を打ちのめす。" },
  { name: "千反田える", aliases: ["千反田える", "千反田", "える", "ちたんだえる", "Eru Chitanda", "Eru"], epithet: "好奇心旺盛な千反田家の令嬢", classId: "priest", elementId: "lovely", subElementId: "light", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "hkchitanda", s1: ["気になります！", 150, "lovely"], d1: "「わたし、気になります！」と迫る瞳で敵1体を遠距離から見つめる。中確率で幻状態にする。", s2: ["千反田家のおもてなし", 165, "light"], d2: "千反田家のもてなしの心で味方1人のHPを回復する。" },
  { name: "福部里志", aliases: ["福部里志", "福部", "里志", "ふくべさとし", "Satoshi Fukube", "Fukube"], epithet: "歩くデータベース", classId: "mage", elementId: "faker", subElementId: "normal", hp: 155, atk: 28, spd: 30, form: "humanoid", species: "hkfukube", s1: ["データベース検索", 150, "faker"], d1: "膨大な雑学データで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["ジョークの連射", 105, "normal"], d2: "冗談を連射し、敵全体を攻撃する。" },
  { name: "伊原摩耶花", aliases: ["伊原摩耶花", "伊原", "摩耶花", "いばらまやか", "Mayaka Ibara", "Mayaka"], epithet: "漫画研究会の毒舌家", classId: "hero", elementId: "flame", subElementId: "battle", hp: 160, atk: 31, spd: 31, form: "humanoid", species: "hkibara", s1: ["摩耶花の説教", 150, "flame"], d1: "熱い説教で敵1体を遠距離から責め立てる。中確率でやけど状態にする。", s2: ["意地の一筆", 250, "flame"], d2: "漫画への情熱を込めた一筆で敵1体を突く。" },
  { name: "入須冬実", aliases: ["入須冬実", "入須", "冬実", "いりすふゆみ", "Fuyumi Irisu", "Irisu", "女帝"], epithet: "神山高校の女帝", classId: "mage", elementId: "dark", subElementId: "faker", hp: 165, atk: 32, spd: 28, form: "humanoid", species: "hkirisu", s1: ["女帝の操縦", 150, "dark"], d1: "人を操る話術で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["駒の進撃", 255, "dark"], d2: "盤上の駒のように静かに迫り、敵1体を打ち倒す。" },
  { name: "陸山宗芳", aliases: ["陸山宗芳", "陸山", "宗芳", "くがやまむねよし", "Muneyoshi Kugayama", "Kugayama"], epithet: "神山高校生徒会長", classId: "knight", elementId: "brave", subElementId: "battle", hp: 185, atk: 33, spd: 24, form: "humanoid", species: "hkkugayama", s1: ["会長の鉄拳", 265, "brave"], d1: "生徒会長の重い鉄拳で敵1体を殴り飛ばす。", s2: ["文化祭の号令", 100, "brave"], d2: "文化祭を仕切る号令と共に、敵全体を攻撃する。" },
  { name: "十文字かほ", aliases: ["十文字かほ", "十文字", "かほ", "じゅうもんじかほ", "Kaho Juumonji", "Kaho"], epithet: "占い研究会の会長", classId: "mage", elementId: "faker", subElementId: "light", hp: 145, atk: 27, spd: 28, form: "humanoid", species: "hkjuumonji", s1: ["タロットの予言", 150, "faker"], d1: "タロットの予言で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["運命の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "田名辺治朗", aliases: ["田名辺治朗", "田名辺", "治朗", "たなべじろう", "Jiro Tanabe", "Tanabe"], epithet: "壁新聞部の部長", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 160, atk: 30, spd: 29, form: "humanoid", species: "hktanabe", s1: ["十文字の模倣", 150, "faker"], d1: "十文字事件の模倣で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["壁新聞の暴露", 240, "faker"], d2: "壁新聞の記事で秘密を暴き、敵1体を打ちのめす。" },
  { name: "遠垣内将司", aliases: ["遠垣内将司", "遠垣内", "将司", "とおがいとまさし", "Masashi Toogaito", "Toogaito"], epithet: "総務委員会の委員長", classId: "knight", elementId: "battle", subElementId: "brave", hp: 180, atk: 32, spd: 25, form: "humanoid", species: "hktoogaito", s1: ["委員長の裁き", 260, "battle"], d1: "総務委員長の裁きで敵1体を打ち据える。", s2: ["粛清の一撃", 190, "battle"], d2: "敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "河内亞也子", aliases: ["河内亞也子", "河内亜也子", "河内", "亞也子", "亜也子", "こうちあやこ", "Ayako Kouchi", "Kouchi"], epithet: "漫画研究会の重鎮", classId: "mage", elementId: "normal", subElementId: "flame", hp: 155, atk: 29, spd: 26, form: "humanoid", species: "hkkouchi", s1: ["ボディ・トーク", 150, "normal"], d1: "往年の名作の台詞で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["先輩の原稿", 245, "normal"], d2: "伝説の原稿の重みで敵1体を打ち据える。" },
  { name: "沢木口美崎", aliases: ["沢木口美崎", "沢木口", "美崎", "さわきぐちみさき", "Misaki Sawakiguchi", "Sawakiguchi"], epithet: "漫画研究会のムードメーカー", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 150, atk: 28, spd: 32, form: "humanoid", species: "hksawakiguchi", s1: ["元気な突撃", 235, "lovely"], d1: "元気いっぱいに敵1体へ突撃する。", s2: ["癒しの差し入れ", 160, "light"], d2: "手作りの差し入れで味方1人のHPを回復する。" },
  { name: "羽場丈", aliases: ["羽場丈", "羽場", "丈", "はばじょう", "Jo Haba", "Haba"], epithet: "先輩に憧れる漫研部員", classId: "hero", elementId: "battle", subElementId: "normal", hp: 170, atk: 30, spd: 27, form: "humanoid", species: "hkhaba", s1: ["憧れの突進", 245, "battle"], d1: "憧れの先輩のために敵1体へ突進する。", s2: ["映画の演技", 150, "battle"], d2: "映画の熱演で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "糸魚川養子", aliases: ["糸魚川養子", "糸魚川", "養子", "いといがわようこ", "Youko Itoigawa", "Itoigawa"], epithet: "図書室の司書", classId: "priest", elementId: "light", subElementId: "normal", hp: 145, atk: 26, spd: 24, form: "humanoid", species: "hkitoigawa", s1: ["文集『氷菓』", 150, "light"], d1: "古典部の文集『氷菓』で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["癒しの図書室", 155, "light"], d2: "静かな図書室の安らぎで味方1人のHPを回復する。" },
  { name: "関谷純", aliases: ["関谷純", "関谷", "純", "せきやじゅん", "Jun Sekiya", "Sekiya"], epithet: "伝説の古典部員", classId: "hero", elementId: "horror", subElementId: "dark", hp: 175, atk: 31, spd: 26, form: "humanoid", species: "hksekiya", s1: ["インドの幻影", 150, "horror"], d1: "インドで行方知れずとなった幻影で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。", s2: ["叫びの真相", 260, "horror"], d2: "「助けて」と叫んだ真実の重みで敵1体を打ちのめす。" },
  { name: "折木供恵", aliases: ["折木供恵", "供恵", "おりきともえ", "Tomoe Oreki", "Tomoe"], epithet: "世界を旅する姉", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 160, atk: 30, spd: 33, form: "humanoid", species: "hktomoe", s1: ["世界旅行の土産", 105, "wind"], d1: "世界各地の土産を放ち、敵全体を攻撃する。", s2: ["姉の手紙", 240, "wind"], d2: "異国からの手紙でしたためた言葉で敵1体を遠距離から揺さぶる。" },
  { name: "大日向友子", aliases: ["大日向友子", "大日向", "友子", "おおひなたともこ", "Tomoko Ohinata", "Ohinata"], epithet: "えるの親友", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 150, atk: 27, spd: 31, form: "humanoid", species: "hkohinata", s1: ["親友の直感", 230, "lovely"], d1: "親友ならではの直感で敵1体の隙を突く。", s2: ["友情の応援", 160, "light"], d2: "親友への応援の温かさで味方1人のHPを回復する。" },
  { name: "江波倉子", aliases: ["江波倉子", "江波", "倉子", "えばくらこ", "Kurako Eba", "Eba"], epithet: "親友を想う映画の立役者", classId: "priest", elementId: "normal", subElementId: "lovely", hp: 148, atk: 26, spd: 27, form: "humanoid", species: "hkeba", s1: ["真相の告発", 150, "normal"], d1: "映画の真相を告発し、敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["親友への手紙", 160, "light"], d2: "親友への想いを込めた手紙で味方1人のHPを回復する。" },
  { name: "本郷真由", aliases: ["本郷真由", "本郷", "真由", "ほんごうまゆ", "Mayu Hongou", "Hongou"], epithet: "『夕べには骸に』の作者", classId: "mage", elementId: "horror", subElementId: "dark", hp: 152, atk: 29, spd: 25, form: "humanoid", species: "hkhongou", s1: ["骸の脚本", 250, "horror"], d1: "自作ミステリーの脚本で敵1体を追い詰める。", s2: ["夕べの幻影", 150, "horror"], d2: "夕べの幻影で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "安城春乃", aliases: ["安城春乃", "安城", "春乃", "あんじょうはるな", "Haruna Anjou", "Anjou"], epithet: "静かなる作画担当", classId: "mage", elementId: "water", subElementId: "normal", hp: 146, atk: 27, spd: 28, form: "humanoid", species: "hkanjou", s1: ["作画の筆", 240, "water"], d1: "作画の筆さばきで敵1体を突く。", s2: ["静かな集中", 150, "water"], d2: "静かな集中力で敵1体を遠距離から金縛りにする。中確率で麻痺状態にする。" },
  { name: "千反田鉄吾", aliases: ["千反田鉄吾", "鉄吾", "ちたんだてつご", "Tetsugo Chitanda", "Tetsugo"], epithet: "千反田家の当主", classId: "alchemist", elementId: "earth", subElementId: "light", hp: 185, atk: 31, spd: 21, form: "humanoid", species: "hktetsugo", s1: ["豪農の鎌", 255, "earth"], d1: "豪農の大鎌で敵1体を薙ぎ払う。", s2: ["豊作の恵み", 150, "light"], d2: "実り豊かな恵みで味方全員のHPを回復する。" }
];
export function generateHKBatchCard(name) {
  const def = HK_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of HK_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var KN_DEFS = [
  { name: "キノ", aliases: ["キノ", "きの", "Kino", "キノの旅", "Kino no Tabi"], epithet: "エルメスと旅する旅人", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 170, atk: 31, spd: 34, form: "humanoid", species: "knkino", s1: ["森の隠者", 260, "battle"], d1: "愛用のパースエイダー「森の隠者」で敵1体を撃ち抜く。", s2: ["カノンの咆哮", 105, "battle"], d2: "大型パースエイダー「カノン」の轟音で敵全体を攻撃する。" },
  { name: "エルメス", aliases: ["エルメス", "えるめす", "Hermes"], epithet: "おしゃべりなモトラド", classId: "alchemist", elementId: "metal", subElementId: "wind", hp: 165, atk: 28, spd: 36, form: "robot", species: "knhermes", s1: ["エンジンの唸り", 105, "metal"], d1: "エンジンの唸りと振動で敵全体を攻撃する。", s2: ["おしゃべりな相棒", 0, "normal"], d2: "軽妙なおしゃべりで場を和ませる。特に何も起きないが旅は賑やかになる。" },
  { name: "シズ", aliases: ["シズ", "しず", "Shizu"], epithet: "国を追われた元王子", classId: "knight", elementId: "brave", subElementId: "battle", hp: 180, atk: 33, spd: 29, form: "humanoid", species: "knshizu", s1: ["剣の舞", 265, "brave"], d1: "流れるような剣さばきで敵1体を斬りつける。", s2: ["王子の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "陸（キノの旅）", aliases: ["陸（キノの旅）", "キノの旅の陸", "キノの旅のリク", "Riku (Kino)"], epithet: "言葉を話す犬", classId: "monster", elementId: "earth", subElementId: "normal", hp: 155, atk: 29, spd: 31, form: "beast", species: "knriku", s1: ["鋭い嗅覚", 150, "earth"], d1: "鋭い嗅覚で敵の居場所を遠距離から暴く。中確率で混乱状態にする。", s2: ["犬の遠吠え", 100, "normal"], d2: "高らかな遠吠えの響きで敵全体を攻撃する。" },
  { name: "ティー", aliases: ["ティー", "てぃー", "ティファナ", "Tiphana", "Ti"], epithet: "シズに拾われた少女", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 140, atk: 27, spd: 30, form: "humanoid", species: "knti", s1: ["無垢な観察", 150, "faker"], d1: "無垢な瞳で敵1体を遠距離から見つめる。中確率で幻状態にする。", s2: ["小さな短剣", 220, "dark"], d2: "懐に忍ばせた短剣で敵1体を素早く斬る。" },
  { name: "師匠（キノの旅）", aliases: ["師匠（キノの旅）", "キノの旅の師匠", "キノの師匠", "Master (Kino)", "Shishou (Kino)"], epithet: "キノの銃の師匠", classId: "ranger", elementId: "battle", subElementId: "brave", hp: 175, atk: 34, spd: 28, form: "humanoid", species: "knshishou", s1: ["凄腕の狙撃", 250, "battle"], d1: "凄腕の狙撃で敵1体を遠距離から撃ち抜く。", s2: ["旅の教え", 160, "light"], d2: "長年の旅の教えで味方1人のHPを回復する。" },
  { name: "相棒（キノの旅）", aliases: ["相棒（キノの旅）", "キノの旅の相棒", "師匠の相棒", "Aibou (Kino)"], epithet: "師匠と旅した男", classId: "hero", elementId: "normal", subElementId: "earth", hp: 185, atk: 32, spd: 24, form: "humanoid", species: "knaibou", s1: ["相棒の怪力", 255, "normal"], d1: "鍛え抜かれた怪力で敵1体を殴り飛ばす。", s2: ["癒しの焚き火", 150, "light"], d2: "旅の焚き火の温もりで味方全員のHPを回復する。" },
  { name: "さくら（キノの旅）", aliases: ["さくら（キノの旅）", "キノの旅のさくら", "優しい国のさくら", "Sakura (Kino)"], epithet: "優しい国の宿屋の娘", classId: "priest", elementId: "lovely", subElementId: "water", hp: 145, atk: 26, spd: 27, form: "humanoid", species: "knsakura", s1: ["桜の微笑み", 150, "lovely"], d1: "桜のような微笑みで敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["優しい国の祈り", 165, "light"], d2: "優しい国の人々の祈りで味方1人のHPを回復する。" },
  { name: "大人のキノ", aliases: ["大人のキノ", "おとなのきの", "青年キノ", "Kino (adult)"], epithet: "名を授けた旅人", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 175, atk: 30, spd: 30, form: "humanoid", species: "knootonakino", s1: ["大人の助言", 150, "normal"], d1: "穏やかな助言の言葉で敵1体を遠距離から揺さぶる。中確率で混乱状態にする。", s2: ["旅人の地図", 235, "wind"], d2: "長年の旅で描いた地図を広げ、敵1体の隙を突く。" },
  { name: "フォト", aliases: ["フォト", "ふぉと", "Photo"], epithet: "伝説の鳥を追う写真家", classId: "ranger", elementId: "light", subElementId: "faker", hp: 150, atk: 28, spd: 26, form: "humanoid", species: "knphoto", s1: ["伝説の鳥を追って", 150, "light"], d1: "伝説の鳥を追う情熱で敵1体を遠距離から幻惑する。中確率で幻状態にする。", s2: ["フラッシュ撮影", 105, "light"], d2: "眩いフラッシュを焚き、敵全体を攻撃する。" },
  { name: "ソウ", aliases: ["ソウ", "そう", "Sou"], epithet: "フォトと旅する青年", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "knsou", s1: ["静かな裏切り", 150, "dark"], d1: "静かな笑みの裏切りで敵1体を遠距離から怯ませる。中確率で恐怖状態にする。", s2: ["影の短剣", 190, "dark"], d2: "敵1体を影の短剣で斬り、与えたダメージの半分を吸収する。" },
  { name: "ニーミア", aliases: ["ニーミア", "にーみあ", "Nimya"], epithet: "空飛ぶ機械を夢見る発明家", classId: "alchemist", elementId: "wind", subElementId: "metal", hp: 140, atk: 27, spd: 29, form: "humanoid", species: "knnimya", s1: ["飛行機械の夢", 150, "wind"], d1: "空飛ぶ機械への夢で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["大空への挑戦", 245, "wind"], d2: "自作の飛行機械で大空へ挑み、敵1体へ突進する。" },
  { name: "エミリー（キノの旅）", aliases: ["エミリー（キノの旅）", "キノの旅のエミリー", "機械人形エミリー", "Emily (Kino)"], epithet: "機械仕掛けの人形", classId: "monster", elementId: "metal", subElementId: "lovely", hp: 150, atk: 26, spd: 22, form: "robot", species: "knemily", s1: ["機械人形の微笑み", 150, "metal"], d1: "機械人形の微笑みで敵1体を遠距離から金縛りにする。中確率で麻痺状態にする。", s2: ["ゼンマイの心臓", 225, "metal"], d2: "ゼンマイ仕掛けの力を解放し、敵1体を打ち据える。" },
  { name: "コロシアムの王（キノの旅）", aliases: ["コロシアムの王（キノの旅）", "キノの旅のコロシアムの王", "闘技場の王（キノの旅）", "King of Coliseum (Kino)"], epithet: "闘技場を治める王", classId: "knight", elementId: "dark", subElementId: "battle", hp: 190, atk: 33, spd: 20, form: "humanoid", species: "knking", s1: ["王の号令", 105, "dark"], d1: "闘技場に響く王の号令で敵全体を攻撃する。", s2: ["闘技場の裁き", 260, "dark"], d2: "王の裁きで敵1体を断罪する。" },
  { name: "鉄道の男（キノの旅）", aliases: ["鉄道の男（キノの旅）", "キノの旅の鉄道の男", "線路の男（キノの旅）", "Railway Man (Kino)"], epithet: "線路を守り続ける男", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 31, spd: 21, form: "humanoid", species: "knrailman", s1: ["レール整備の槌", 245, "earth"], d1: "レール整備の槌で敵1体を打ち据える。", s2: ["線路の果て", 150, "earth"], d2: "果てなき線路の孤独で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "塔の男（キノの旅）", aliases: ["塔の男（キノの旅）", "キノの旅の塔の男", "塔を築く男（キノの旅）", "Tower Man (Kino)"], epithet: "塔を築き続ける男", classId: "hero", elementId: "earth", subElementId: "normal", hp: 185, atk: 30, spd: 19, form: "humanoid", species: "kntowerman", s1: ["塔の石積み", 100, "earth"], d1: "積み上げた石を崩し、敵全体を攻撃する。", s2: ["生涯の労働", 190, "normal"], d2: "敵1体を攻め、与えたダメージの半分を吸収する。" }
];
export function generateKNBatchCard(name) {
  const def = KN_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of KN_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var WJ_DEFS = [
  { name: "イレイナ", aliases: ["イレイナ", "いれいな", "Elaina", "灰の魔女", "灰の魔女イレイナ", "魔女の旅々", "Wandering Witch"], epithet: "灰の魔女", classId: "mage", elementId: "wind", subElementId: "light", hp: 175, atk: 32, spd: 35, form: "humanoid", species: "wjelaina", s1: ["旅の魔法弾", 150, "light"], d1: "旅先で磨いた魔法弾で敵1体を遠距離から撃つ。中確率で幻状態にする。", s2: ["灰の魔女の旋風", 110, "wind"], d2: "箒で巻き起こした旋風で敵全体を攻撃する。" },
  { name: "フラン（魔女の旅々）", aliases: ["フラン（魔女の旅々）", "魔女の旅々のフラン", "星屑の魔女", "星屑の魔女フラン", "Fran (Wandering Witch)"], epithet: "星屑の魔女", classId: "mage", elementId: "light", subElementId: "wind", hp: 180, atk: 33, spd: 30, form: "humanoid", species: "wjfran", s1: ["星屑の魔法", 245, "light"], d1: "星屑のように煌めく魔法で敵1体を遠距離から撃ち抜く。", s2: ["星屑の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "サヤ（魔女の旅々）", aliases: ["サヤ（魔女の旅々）", "魔女の旅々のサヤ", "炭の魔女", "炭の魔女サヤ", "Saya (Wandering Witch)"], epithet: "炭の魔女", classId: "mage", elementId: "flame", subElementId: "dark", hp: 150, atk: 28, spd: 29, form: "humanoid", species: "wjsaya", s1: ["炭の魔女の熱情", 150, "flame"], d1: "燃えるような熱情の炎で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["憧れの回復魔法", 160, "light"], d2: "イレイナへの憧れを力に変え、味方1人のHPを回復する。" },
  { name: "シーラ（魔女の旅々）", aliases: ["シーラ（魔女の旅々）", "魔女の旅々のシーラ", "Sheila (Wandering Witch)"], epithet: "魔法統括協会のエージェント", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 165, atk: 31, spd: 33, form: "humanoid", species: "wjsheila", s1: ["夜闇の追跡", 235, "dark"], d1: "夜闇に紛れて標的を追い詰め、敵1体を斬る。", s2: ["協会の拘束魔法", 150, "dark"], d2: "協会仕込みの拘束魔法で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "ミナ（魔女の旅々）", aliases: ["ミナ（魔女の旅々）", "魔女の旅々のミナ", "サヤの妹ミナ", "Mina (Wandering Witch)"], epithet: "炭の魔女の妹", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 140, atk: 26, spd: 27, form: "humanoid", species: "wjmina", s1: ["姉への対抗心", 215, "faker"], d1: "姉に負けたくない一心の一撃で敵1体を攻める。", s2: ["勉強の成果", 150, "faker"], d2: "猛勉強の成果で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "アムネシア", aliases: ["アムネシア", "あむねしあ", "Amnesia", "アムネシア（魔女の旅々）"], epithet: "朝に記憶を失う少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 145, atk: 25, spd: 24, form: "humanoid", species: "wjamnesia", s1: ["昨日の日記", 150, "lovely"], d1: "昨日の自分が残した日記で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["朝の癒し", 160, "light"], d2: "新しい朝の安らぎで味方1人のHPを回復する。" },
  { name: "アヴィリア", aliases: ["アヴィリア", "あゔぃりあ", "Avilia", "アヴィリア（魔女の旅々）"], epithet: "フランの妹弟子", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 150, atk: 29, spd: 32, form: "humanoid", species: "wjavilia", s1: ["悪戯な箒乗り", 225, "wind"], d1: "箒を自在に操り、敵1体へ風をまとって突っ込む。", s2: ["月夜の幻惑", 150, "faker"], d2: "月夜の幻影で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "エステル（魔女の旅々）", aliases: ["エステル（魔女の旅々）", "魔女の旅々のエステル", "時計郷のエステル", "Estelle (Wandering Witch)"], epithet: "時計郷の魔女", classId: "mage", elementId: "metal", subElementId: "light", hp: 160, atk: 30, spd: 26, form: "humanoid", species: "wjestelle", s1: ["時計郷の歯車", 105, "metal"], d1: "巨大な歯車の幻影を落とし、敵全体を攻撃する。", s2: ["巻き戻しの願い", 190, "light"], d2: "敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "セレナ（魔女の旅々）", aliases: ["セレナ（魔女の旅々）", "魔女の旅々のセレナ", "Selena (Wandering Witch)"], epithet: "虚ろな復讐者", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 155, atk: 31, spd: 31, form: "humanoid", species: "wjselena", s1: ["虚ろな笑み", 150, "horror"], d1: "虚ろな笑みで敵1体を遠距離から怯ませる。中確率で恐怖状態にする。", s2: ["復讐の刃", 260, "dark"], d2: "積年の復讐心を込めた刃で敵1体を斬る。" },
  { name: "ニノ（魔女の旅々）", aliases: ["ニノ（魔女の旅々）", "魔女の旅々のニノ", "Nino (Wandering Witch)"], epithet: "健気なメイドの少女", classId: "priest", elementId: "normal", subElementId: "lovely", hp: 140, atk: 24, spd: 26, form: "humanoid", species: "wjnino", s1: ["健気な一撃", 200, "normal"], d1: "健気に振るうトレイで敵1体を叩く。", s2: ["温かい癒しの給仕", 155, "light"], d2: "温かい給仕の心で味方全員のHPを回復する。" },
  { name: "エミル（魔女の旅々）", aliases: ["エミル（魔女の旅々）", "魔女の旅々のエミル", "Emil (Wandering Witch)"], epithet: "屋敷の心優しい息子", classId: "hero", elementId: "lovely", subElementId: "earth", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "wjemil", s1: ["花束の誓い", 220, "lovely"], d1: "大切な人への誓いを込め、敵1体を攻める。", s2: ["屋敷の庭の風", 100, "wind"], d2: "屋敷の庭を抜ける風の衝撃で敵全体を攻撃する。" },
  { name: "ミラロゼ", aliases: ["ミラロゼ", "みらろぜ", "Mirarose", "ミラロゼ（魔女の旅々）", "花畑のミラロゼ"], epithet: "花畑に魅入られた魔女", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 165, atk: 29, spd: 23, form: "humanoid", species: "wjmiraros", s1: ["花畑の蔦", 190, "wind"], d1: "敵1体を蔦で絡め取り、与えたダメージの半分を吸収する。", s2: ["咲き誇る花々", 105, "lovely"], d2: "一面に咲き誇る花々の幻影で敵全体を攻撃する。" },
  { name: "ローズマリー（魔女の旅々）", aliases: ["ローズマリー（魔女の旅々）", "魔女の旅々のローズマリー", "Rosemary (Wandering Witch)"], epithet: "薔薇園の魔女", classId: "mage", elementId: "lovely", subElementId: "flame", hp: 160, atk: 30, spd: 27, form: "humanoid", species: "wjrosemary", s1: ["薔薇の棘", 240, "lovely"], d1: "鋭い薔薇の棘で敵1体を突く。中確率で毒状態にする。", s2: ["薔薇園の香り", 150, "lovely"], d2: "薔薇園の甘い香りで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "もう一人のイレイナ", aliases: ["もう一人のイレイナ", "もうひとりのいれいな", "別のイレイナ", "Elaina (another)"], epithet: "荒ぶる灰の魔女", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 175, atk: 34, spd: 36, form: "humanoid", species: "wjanother", s1: ["荒ぶる箒撃", 265, "dark"], d1: "箒を武器のように振り回し、敵1体を叩き伏せる。", s2: ["嵐の魔法", 110, "wind"], d2: "荒れ狂う嵐の魔法で敵全体を攻撃する。" },
  { name: "イレイナの母（魔女の旅々）", aliases: ["イレイナの母（魔女の旅々）", "イレイナの母", "魔女の旅々のイレイナの母", "Elaina's Mother"], epithet: "旅を終えた元旅する魔女", classId: "mage", elementId: "light", subElementId: "normal", hp: 170, atk: 30, spd: 28, form: "humanoid", species: "wjmother", s1: ["旅日記の言葉", 150, "light"], d1: "旅日記に綴った言葉の力で敵1体を遠距離から揺さぶる。中確率で混乱状態にする。", s2: ["母の回復魔法", 170, "light"], d2: "母の温かな回復魔法で味方1人のHPを回復する。" },
  { name: "イレイナの箒（魔女の旅々）", aliases: ["イレイナの箒（魔女の旅々）", "イレイナの箒", "灰の魔女の箒", "Elaina's Broom"], epithet: "灰の魔女の相棒の箒", classId: "monster", elementId: "wind", subElementId: "metal", hp: 135, atk: 26, spd: 38, form: "bird", species: "wjbroom", s1: ["星屑ダッシュ", 230, "wind"], d1: "星屑をまとい、敵1体へ高速で突っ込む。", s2: ["旅の追い風", 0, "wind"], d2: "軽やかな追い風で旅を後押しする。特に何も起きないが旅は快適になる。" }
];
export function generateWJBatchCard(name) {
  const def = WJ_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of WJ_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SK_DEFS = [
  { name: "立花瀧", aliases: ["立花瀧", "たちはなたき", "瀧", "Taki Tachibana", "君の名は"], epithet: "三葉と入れ替わる少年", classId: "hero", elementId: "brave", subElementId: "water", hp: 175, atk: 31, spd: 30, form: "humanoid", species: "sktaki", s1: ["糸守の組紐", 230, "brave"], d1: "三葉と結ぶ組紐の力で敵1体を攻める。", s2: ["入れ替わりの日々", 150, "faker"], d2: "入れ替わった日常の混乱で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "宮水三葉", aliases: ["宮水三葉", "みやみずみつは", "三葉", "Mitsuha Miyamizu"], epithet: "糸守の宮司の娘", classId: "priest", elementId: "light", subElementId: "wind", hp: 160, atk: 29, spd: 28, form: "humanoid", species: "skmitsuha", s1: ["口噛み酒の祈り", 150, "light"], d1: "口噛み酒に込めた祈りで敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["彗星の軌跡", 245, "light"], d2: "落ちゆく彗星の軌跡で敵1体を撃ち抜く。" },
  { name: "宮水四葉", aliases: ["宮水四葉", "みやみずよつは", "四葉", "Yotsuha Miyamizu"], epithet: "三葉の妹", classId: "priest", elementId: "lovely", subElementId: "light", hp: 135, atk: 24, spd: 26, form: "humanoid", species: "skyotsuha", s1: ["四葉の回復祈り", 160, "light"], d1: "健気な祈りで味方1人のHPを回復する。", s2: ["組紐結び", 200, "lovely"], d2: "丁寧に結んだ組紐で敵1体を攻める。" },
  { name: "奥寺ミキ", aliases: ["奥寺ミキ", "おくでらみき", "ミキ", "Miki Okudera"], epithet: "瀧の憧れの先輩", classId: "ranger", elementId: "lovely", subElementId: "normal", hp: 145, atk: 27, spd: 27, form: "humanoid", species: "skokudera", s1: ["先輩の微笑み", 150, "lovely"], d1: "大人の微笑みで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["カフェの接客", 210, "normal"], d2: "洗練された接客の所作で敵1体を攻める。" },
  { name: "藤井司", aliases: ["藤井司", "ふじいつかさ", "Tsukasa Fujii"], epithet: "瀧の親友", classId: "hero", elementId: "normal", subElementId: "earth", hp: 155, atk: 28, spd: 24, form: "humanoid", species: "sktsukasa", s1: ["親友の助太刀", 225, "normal"], d1: "親友のために駆けつけ、敵1体を攻める。", s2: ["建築への夢", 0, "normal"], d2: "将来の建築への夢を語る。特に何も起きないが目は輝いている。" },
  { name: "宮水一葉", aliases: ["宮水一葉", "みやみずひとは", "一葉", "Hitoha Miyamizu"], epithet: "糸守宮司の祖母", classId: "priest", elementId: "light", subElementId: "earth", hp: 150, atk: 27, spd: 20, form: "humanoid", species: "skhitoha", s1: ["宮司の神楽", 150, "light"], d1: "宮司の神楽の鈴の音で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["組紐の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "勅使河原克彦", aliases: ["勅使河原克彦", "てしがわらかつひこ", "テッシー", "Katsuhiko Teshigawara"], epithet: "三葉の幼なじみ", classId: "hero", elementId: "earth", subElementId: "battle", hp: 165, atk: 29, spd: 23, form: "humanoid", species: "sktesshi", s1: ["爆破の決意", 105, "flame"], d1: "町を救う決意の爆破で敵全体を攻撃する。", s2: ["町を救う一撃", 240, "earth"], d2: "故郷を想う一撃で敵1体を叩く。" },
  { name: "名取早耶香", aliases: ["名取早耶香", "なとりさやか", "早耶香", "Sayaka Natori"], epithet: "三葉の親友", classId: "priest", elementId: "water", subElementId: "lovely", hp: 140, atk: 25, spd: 25, form: "humanoid", species: "sksayaka", s1: ["ラジオ体操の号令", 100, "water"], d1: "朝のラジオ体操の号令の波で敵全体を攻撃する。", s2: ["幼なじみの癒し", 165, "light"], d2: "幼なじみへの想いで味方1人のHPを回復する。" },
  { name: "森嶋帆高", aliases: ["森嶋帆高", "もりしまほだか", "帆高", "Hodaka Morishima", "天気の子"], epithet: "家出してきた少年", classId: "hero", elementId: "water", subElementId: "wind", hp: 160, atk: 28, spd: 29, form: "humanoid", species: "skhodaka", s1: ["空への願い", 150, "water"], d1: "雨空への切なる願いで敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["晴れを願う決意", 235, "water"], d2: "陽菜への想いを込め、敵1体を攻める。" },
  { name: "天野陽菜", aliases: ["天野陽菜", "あまのひな", "陽菜", "Hina Amano"], epithet: "100%の晴れ女", classId: "priest", elementId: "light", subElementId: "water", hp: 155, atk: 28, spd: 27, form: "humanoid", species: "skhina", s1: ["祈りの晴れ間", 155, "light"], d1: "晴れを呼ぶ祈りで味方全員のHPを回復する。", s2: ["雨上がりの光", 240, "light"], d2: "雨上がりの一条の光で敵1体を遠距離から撃ち抜く。" },
  { name: "天野凪", aliases: ["天野凪", "あまのなぎ", "凪", "Nagi Amano"], epithet: "陽菜の弟", classId: "ranger", elementId: "wind", subElementId: "water", hp: 130, atk: 24, spd: 31, form: "humanoid", species: "sknagi", s1: ["弟の助言", 150, "wind"], d1: "ませた助言で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["サッカーボールキック", 205, "wind"], d2: "鋭いキックで敵1体を攻める。" },
  { name: "須賀圭介", aliases: ["須賀圭介", "すがけいすけ", "圭介", "Keisuke Suga"], epithet: "オカルト雑誌の編集長", classId: "alchemist", elementId: "normal", subElementId: "dark", hp: 165, atk: 28, spd: 22, form: "humanoid", species: "sksuga", s1: ["編集長の采配", 215, "normal"], d1: "締切前の鬼采配で敵1体を攻める。", s2: ["オカルト記事の取材", 150, "dark"], d2: "都市伝説の取材で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "須賀夏美", aliases: ["須賀夏美", "すがなつみ", "夏美", "Natsumi Suga"], epithet: "圭介の姪の女子大生", classId: "ranger", elementId: "flame", subElementId: "wind", hp: 150, atk: 27, spd: 30, form: "humanoid", species: "sknatsumi", s1: ["バイクの疾走", 230, "flame"], d1: "愛車のバイクで敵1体へ突っ込む。", s2: ["取材の嗅覚", 150, "flame"], d2: "特ダネを嗅ぎ分ける嗅覚で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "岩戸鈴芽", aliases: ["岩戸鈴芽", "いわとすずめ", "鈴芽", "Suzume Iwato", "すずめの戸締まり"], epithet: "扉を閉める少女", classId: "hero", elementId: "brave", subElementId: "earth", hp: 170, atk: 30, spd: 32, form: "humanoid", species: "sksuzume", s1: ["戸締まりの鍵", 250, "brave"], d1: "閉じ師の鍵で敵1体を攻め、災いの扉を閉める。", s2: ["常世の扉", 150, "dark"], d2: "常世の扉の影で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "宗像草太", aliases: ["宗像草太", "むなかたそうた", "Souta Munakata"], epithet: "閉じ師の青年", classId: "mage", elementId: "dark", subElementId: "brave", hp: 165, atk: 30, spd: 26, form: "humanoid", species: "sksouta", s1: ["閉じ師の呪文", 150, "dark"], d1: "閉じ師の呪文で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["要石の封印", 240, "dark"], d2: "要石の力で敵1体を封じるように攻める。" },
  { name: "岩戸環", aliases: ["岩戸環", "いわとたまき", "環", "Tamaki Iwato"], epithet: "鈴芽の叔母", classId: "hero", elementId: "earth", subElementId: "normal", hp: 160, atk: 29, spd: 24, form: "humanoid", species: "sktamaki", s1: ["港町の叱咤", 225, "earth"], d1: "港町仕込みの叱咤で敵1体を攻める。", s2: ["姪への想い", 190, "normal"], d2: "敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "芹澤朋也", aliases: ["芹澤朋也", "せりざわともや", "朋也", "Tomoya Serizawa"], epithet: "草太の友人", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 155, atk: 28, spd: 28, form: "humanoid", species: "skserizawa", s1: ["オープンカーの疾走", 105, "wind"], d1: "赤いオープンカーの疾走の風で敵全体を攻撃する。", s2: ["軽妙な助言", 150, "wind"], d2: "軽妙な言葉で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "海部千果", aliases: ["海部千果", "かいべちか", "千果", "Chika Kaibe"], epithet: "愛媛のスナックの娘", classId: "priest", elementId: "lovely", subElementId: "water", hp: 140, atk: 25, spd: 26, form: "humanoid", species: "skchika", s1: ["スナックの歌声", 150, "lovely"], d1: "スナックに響く歌声で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["愛媛の癒し", 165, "light"], d2: "温かなもてなしで味方1人のHPを回復する。" },
  { name: "ダイジン", aliases: ["ダイジン", "だいじん", "Daijin"], epithet: "人の言葉を話す白猫", classId: "monster", elementId: "dark", subElementId: "light", hp: 145, atk: 29, spd: 34, form: "cat", species: "skdaijin", s1: ["要石の誘い", 150, "dark"], d1: "要石の誘いの言葉で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["猫神の跳躍", 235, "dark"], d2: "猫神の跳躍で敵1体へ飛びかかる。" },
  { name: "サダイジン", aliases: ["サダイジン", "さだいじん", "Sadaijin"], epithet: "黒き巨猫の要石", classId: "monster", elementId: "horror", subElementId: "dark", hp: 170, atk: 31, spd: 25, form: "cat", species: "sksadaijin", s1: ["常世の黒炎", 150, "flame"], d1: "常世の黒炎で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["巨猫の咆哮", 105, "horror"], d2: "巨猫の咆哮で敵全体を攻撃する。" },
  { name: "遠野貴樹", aliases: ["遠野貴樹", "とおのたかき", "貴樹", "Takaki Touno", "秒速5センチメートル"], epithet: "明里を想い続ける少年", classId: "hero", elementId: "ice", subElementId: "normal", hp: 150, atk: 26, spd: 24, form: "humanoid", species: "sktakaki", s1: ["桜の花弁", 150, "ice"], d1: "秒速5センチで舞う桜の花弁で敵1体を遠距離から凍らせる。中確率で凍結状態にする。", s2: ["十三年目の手紙", 220, "normal"], d2: "届かなかった手紙の想いを込め、敵1体を攻める。" },
  { name: "篠原明里", aliases: ["篠原明里", "しのはらあかり", "明里", "Akari Shinohara"], epithet: "桜の約束の少女", classId: "priest", elementId: "lovely", subElementId: "ice", hp: 145, atk: 25, spd: 25, form: "humanoid", species: "skakari", s1: ["桜の約束", 150, "lovely"], d1: "桜の木の下の約束で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["雪の駅の再会", 230, "lovely"], d2: "雪の駅での再会の想いで敵1体を攻める。" },
  { name: "澄田花苗", aliases: ["澄田花苗", "すみだかなえ", "花苗", "Kanae Sumida"], epithet: "サーファーの少女", classId: "ranger", elementId: "water", subElementId: "wind", hp: 150, atk: 27, spd: 28, form: "humanoid", species: "skkanae", s1: ["サーフボードの波", 230, "water"], d1: "乗りこなした波の勢いで敵1体を攻める。", s2: ["ロケットの打上げ", 105, "flame"], d2: "打ち上がるロケットの轟音と光で敵全体を攻撃する。" },
  { name: "秋月孝雄", aliases: ["秋月孝雄", "あきづきたかお", "孝雄", "Takao Akizuki", "言の葉の庭"], epithet: "靴職人を目指す少年", classId: "hero", elementId: "earth", subElementId: "water", hp: 155, atk: 27, spd: 25, form: "humanoid", species: "sktakao", s1: ["靴職人の槌", 225, "earth"], d1: "靴作りの槌で敵1体を打ち据える。", s2: ["雨の庭の短歌", 150, "water"], d2: "雨の庭で詠む短歌で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "雪野百香里", aliases: ["雪野百香里", "ゆきのゆかり", "百香里", "ユキちゃん先生", "Yukari Yukino"], epithet: "雨の庭の古典教師", classId: "mage", elementId: "water", subElementId: "dark", hp: 150, atk: 27, spd: 23, form: "humanoid", species: "skyukino", s1: ["古典の朗読", 150, "water"], d1: "万葉集の朗読で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["万葉の歌", 235, "water"], d2: "万葉の歌の言霊で敵1体を攻める。" },
  { name: "渡瀬明日菜", aliases: ["渡瀬明日菜", "わたせあすな", "明日菜", "アスナ", "Asuna Watase", "星を追う子ども"], epithet: "地底世界を目指す少女", classId: "hero", elementId: "light", subElementId: "wind", hp: 155, atk: 28, spd: 29, form: "humanoid", species: "skasuna", s1: ["クラヴィスの輝き", 240, "light"], d1: "歌う石クラヴィスの輝きで敵1体を撃ち抜く。", s2: ["アガルタへの憧れ", 150, "wind"], d2: "地底世界アガルタへの憧れで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "森崎竜司", aliases: ["森崎竜司", "もりさきりゅうじ", "森崎", "Ryuuji Morisaki"], epithet: "亡き妻を追う教師", classId: "mage", elementId: "dark", subElementId: "earth", hp: 170, atk: 30, spd: 22, form: "humanoid", species: "skmorisaki", s1: ["復活への執念", 150, "dark"], d1: "復活への執念で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。", s2: ["地底の剣", 245, "dark"], d2: "地底で振るう剣で敵1体を斬る。" },
  { name: "藤沢浩紀", aliases: ["藤沢浩紀", "ふじさわひろき", "浩紀", "Hiroki Fujisawa", "雲のむこう、約束の場所"], epithet: "塔を目指す少年", classId: "ranger", elementId: "ice", subElementId: "light", hp: 155, atk: 27, spd: 26, form: "humanoid", species: "skhiroki", s1: ["ヴェラシーラの飛行", 230, "ice"], d1: "自作の飛行機ヴェラシーラで敵1体へ遠距離から迫る。", s2: ["塔への憧れ", 150, "ice"], d2: "雲のむこうの塔への憧れで敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "沢渡佐由理", aliases: ["沢渡佐由理", "さわたりさゆり", "佐由理", "Sayuri Sawatari"], epithet: "眠り続ける少女", classId: "priest", elementId: "light", subElementId: "ice", hp: 140, atk: 25, spd: 23, form: "humanoid", species: "sksayuri", s1: ["眠りの夢", 150, "light"], d1: "長い眠りの夢で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["約束の場所の祈り", 170, "light"], d2: "約束の場所への祈りで味方1人のHPを回復する。" },
  { name: "長峰美加子", aliases: ["長峰美加子", "ながみねみかこ", "美加子", "Mikako Nagamine", "ほしのこえ"], epithet: "宇宙へ旅立つ少女", classId: "mage", elementId: "metal", subElementId: "light", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "skmikako", s1: ["トレーサーの光弾", 230, "light"], d1: "宇宙機トレーサーの光弾で敵1体を遠距離から撃ち抜く。", s2: ["携帯メールの想い", 150, "metal"], d2: "光年を越えるメールの想いで敵1体を遠距離から惑わす。中確率で混乱状態にする。" }
];
export function generateSKBatchCard(name) {
  const def = SK_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SK_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var JR_DEFS = [
  { name: "画眉丸", aliases: ["画眉丸", "がびまる", "Gabimaru", "がらんどうの画眉丸", "地獄楽"], epithet: "がらんどうの画眉丸", classId: "assassin", elementId: "flame", subElementId: "battle", hp: 185, atk: 34, spd: 36, form: "humanoid", species: "jrgabimaru", s1: ["火法師", 260, "flame"], d1: "炎をまとう忍術火法師で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["変化の術", 150, "faker"], d2: "変化の術の幻影で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "山田浅ェ門佐切", aliases: ["山田浅ェ門佐切", "佐切", "さぎり", "Sagiri", "山田浅ェ門佐切（地獄楽）"], epithet: "試一刀流の処刑人", classId: "knight", elementId: "metal", subElementId: "light", hp: 170, atk: 31, spd: 29, form: "humanoid", species: "jrsagiri", s1: ["処刑の太刀", 245, "metal"], d1: "試一刀流の太刀で敵1体を斬る。", s2: ["凪の癒し", 155, "light"], d2: "凪いだ心の力で味方1人のHPを回復する。" },
  { name: "結", aliases: ["結", "ゆい", "Yui", "画眉丸の妻", "結（画眉丸の妻）"], epithet: "里に待つ画眉丸の妻", classId: "priest", elementId: "lovely", subElementId: "light", hp: 140, atk: 24, spd: 22, form: "humanoid", species: "jryui", s1: ["祈りの癒し", 160, "light"], d1: "帰りを待つ祈りで味方1人のHPを回復する。", s2: ["里の結び目", 190, "lovely"], d2: "固く結んだ絆の力で敵1体を攻める。" },
  { name: "亜左弔兵衛", aliases: ["亜左弔兵衛", "弔兵衛", "ちょうべえ", "Chobe", "賊王"], epithet: "賊王", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 190, atk: 34, spd: 27, form: "humanoid", species: "jrchobe", s1: ["賊王の殴打", 255, "battle"], d1: "賊王の豪腕で敵1体を殴りつける。", s2: ["木化の腕", 105, "earth"], d2: "木化した腕を伸ばし、敵全体を攻撃する。" },
  { name: "山田浅ェ門桐馬", aliases: ["山田浅ェ門桐馬", "桐馬", "とうま", "Toma", "山田浅ェ門桐馬（地獄楽）"], epithet: "兄を慕う弟剣士", classId: "knight", elementId: "metal", subElementId: "battle", hp: 160, atk: 30, spd: 31, form: "humanoid", species: "jrtoma", s1: ["兄の背中", 235, "metal"], d1: "兄の背中を追う一太刀で敵1体を斬る。", s2: ["変装の剣", 150, "faker"], d2: "変装で油断させ、敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "杠（地獄楽）", aliases: ["杠（地獄楽）", "杠ゆずりは", "ゆずりは", "Yuzuriha", "傾国の忍"], epithet: "傾国のくノ一", classId: "assassin", elementId: "faker", subElementId: "water", hp: 155, atk: 30, spd: 35, form: "humanoid", species: "jryuzuriha", s1: ["粘糸の忍法", 150, "water"], d1: "粘液の糸で敵1体を遠距離から絡める。中確率で毒状態にする。", s2: ["命の吸収", 190, "water"], d2: "敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "山田浅ェ門仙汰", aliases: ["山田浅ェ門仙汰", "仙汰", "せんた", "Senta", "山田浅ェ門仙汰（地獄楽）"], epithet: "絵師の処刑人", classId: "ranger", elementId: "normal", subElementId: "wind", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "jrsenta", s1: ["画仙の筆", 210, "normal"], d1: "絵師の目で見切った急所を敵1体に突く。", s2: ["最期の肖像", 150, "wind"], d2: "描き上げた肖像の幻で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ヌルガイ", aliases: ["ヌルガイ", "ぬるがい", "Nurugai", "山の民の少女"], epithet: "山の民の少女", classId: "hero", elementId: "earth", subElementId: "wind", hp: 145, atk: 27, spd: 30, form: "humanoid", species: "jrnurugai", s1: ["山の民の弓", 230, "earth"], d1: "山で鍛えた弓で敵1体を遠距離から射る。", s2: ["山神の癒し", 150, "light"], d2: "山神への祈りで味方1人のHPを回復する。" },
  { name: "山田浅ェ門典太", aliases: ["山田浅ェ門典太", "典太", "てんた", "Tenta", "山田浅ェ門典太（地獄楽）"], epithet: "仏の心の処刑人", classId: "priest", elementId: "light", subElementId: "earth", hp: 165, atk: 28, spd: 24, form: "humanoid", species: "jrtenta", s1: ["仏の太刀", 225, "light"], d1: "仏の心を宿す太刀で敵1体を斬る。", s2: ["仏の蘇生", 0, "light"], d2: "倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "民谷巌鉄斎", aliases: ["民谷巌鉄斎", "巌鉄斎", "がんてつさい", "Gantetsusai", "剣龍"], epithet: "剣龍", classId: "knight", elementId: "battle", subElementId: "metal", hp: 180, atk: 33, spd: 26, form: "humanoid", species: "jrgantetsu", s1: ["龍の一閃", 265, "battle"], d1: "片腕で振るう大太刀の一閃で敵1体を斬る。", s2: ["剣龍の咆哮", 105, "battle"], d2: "剣龍の咆哮の衝撃で敵全体を攻撃する。" },
  { name: "山田浅ェ門付知", aliases: ["山田浅ェ門付知", "付知", "ふち", "Fuchi", "山田浅ェ門付知（地獄楽）"], epithet: "解剖学の処刑人", classId: "alchemist", elementId: "dark", subElementId: "metal", hp: 155, atk: 29, spd: 28, form: "humanoid", species: "jrfuchi", s1: ["解剖のメス", 240, "dark"], d1: "解剖学の知識で急所を狙い、敵1体を斬る。", s2: ["標本の毒", 150, "dark"], d2: "標本の毒液で敵1体を遠距離から蝕む。中確率で毒状態にする。" },
  { name: "山田浅ェ門士遠", aliases: ["山田浅ェ門士遠", "士遠", "しおん", "Shion", "山田浅ェ門士遠（地獄楽）"], epithet: "盲目の剣士", classId: "knight", elementId: "metal", subElementId: "wind", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "jrshion", s1: ["心眼の一閃", 255, "metal"], d1: "心眼で読み切った敵1体を一閃する。", s2: ["聞き分けの太刀", 150, "wind"], d2: "気配を聞き分け、敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "山田浅ェ門十禾", aliases: ["山田浅ェ門十禾", "十禾", "じっか", "Jikka", "山田浅ェ門十禾（地獄楽）"], epithet: "怠け者の処刑人", classId: "ranger", elementId: "normal", subElementId: "faker", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "jrjikka", s1: ["本気の一太刀", 250, "normal"], d1: "珍しく本気を出した一太刀で敵1体を斬る。", s2: ["面倒な仕事", 0, "normal"], d2: "やる気が出ない。特に何も起きないが目は死んでいる。" },
  { name: "山田浅ェ門期聖", aliases: ["山田浅ェ門期聖", "期聖", "きしょう", "Kisho", "山田浅ェ門期聖（地獄楽）"], epithet: "寡黙な大男の処刑人", classId: "knight", elementId: "earth", subElementId: "battle", hp: 185, atk: 32, spd: 20, form: "humanoid", species: "jrkisho", s1: ["巨漢の太刀", 250, "earth"], d1: "巨漢の膂力で敵1体を叩き斬る。", s2: ["岩の守り", 100, "earth"], d2: "岩のような体躯で押し潰し、敵全体を攻撃する。" },
  { name: "山田浅ェ門衛善", aliases: ["山田浅ェ門衛善", "衛善", "えいぜん", "Eizen", "山田浅ェ門衛善（地獄楽）"], epithet: "一番隊の処刑人", classId: "knight", elementId: "metal", subElementId: "normal", hp: 165, atk: 30, spd: 26, form: "humanoid", species: "jreizen", s1: ["試一刀流", 240, "metal"], d1: "試一刀流の正統な太刀で敵1体を斬る。", s2: ["隊長の采配", 150, "metal"], d2: "隊長の采配で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "山田浅ェ門清丸", aliases: ["山田浅ェ門清丸", "清丸", "きよまる", "Kiyomaru", "山田浅ェ門清丸（地獄楽）"], epithet: "最年少の処刑人", classId: "assassin", elementId: "wind", subElementId: "metal", hp: 140, atk: 27, spd: 33, form: "humanoid", species: "jrkiyomaru", s1: ["若さの太刀", 225, "wind"], d1: "若さ溢れる太刀で敵1体を斬る。", s2: ["無邪気な一閃", 150, "wind"], d2: "無邪気な笑顔のまま敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "山田浅ェ門威鈴", aliases: ["山田浅ェ門威鈴", "威鈴", "いすず", "Isuzu", "山田浅ェ門威鈴（地獄楽）"], epithet: "紅一点の処刑人", classId: "knight", elementId: "lovely", subElementId: "metal", hp: 150, atk: 28, spd: 29, form: "humanoid", species: "jrisuzu", s1: ["紅の太刀", 235, "lovely"], d1: "紅一点の太刀で敵1体を斬る。", s2: ["鈴の音色", 150, "lovely"], d2: "鈴の音色で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "陸郎太", aliases: ["陸郎太", "ろくろうた", "Rokurota", "人食いの巨漢"], epithet: "人食いの巨漢", classId: "monster", elementId: "horror", subElementId: "earth", hp: 195, atk: 34, spd: 18, form: "golem", species: "jrrokurota", s1: ["巨人の殴打", 270, "horror"], d1: "巨体の拳で敵1体を殴り潰す。", s2: ["地響き", 100, "earth"], d2: "巨体が地を踏み鳴らし、敵全体を攻撃する。" },
  { name: "法流", aliases: ["法流", "ほうる", "Horubo", "破戒僧"], epithet: "破戒僧の死罪人", classId: "priest", elementId: "dark", subElementId: "horror", hp: 160, atk: 29, spd: 23, form: "humanoid", species: "jrhorubo", s1: ["破戒の錫杖", 230, "dark"], d1: "破戒僧の錫杖で敵1体を打ち据える。", s2: ["読経の恐怖", 150, "horror"], d2: "不気味な読経で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "慶雲", aliases: ["慶雲", "けいうん", "Keun", "戦闘狂"], epithet: "戦闘狂の死罪人", classId: "assassin", elementId: "battle", subElementId: "flame", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "jrkeun", s1: ["戦狂の連撃", 245, "battle"], d1: "戦闘狂の連撃で敵1体を攻め続ける。", s2: ["闘争の炎", 150, "flame"], d2: "闘争心の炎で敵1体を遠距離から焼く。中確率でやけど状態にする。" },
  { name: "茂籠牧耶", aliases: ["茂籠牧耶", "牧耶", "まきや", "Makiya", "邪教の死罪人"], epithet: "邪教の死罪人", classId: "mage", elementId: "horror", subElementId: "dark", hp: 155, atk: 28, spd: 24, form: "humanoid", species: "jrmakiya", s1: ["邪教の儀式", 235, "horror"], d1: "邪教の儀式の力で敵1体を攻める。", s2: ["神への祈り", 150, "horror"], d2: "狂信の祈りで敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "あか絹", aliases: ["あか絹", "あかぎぬ", "Akaginu", "絹の死罪人"], epithet: "絹の死罪人", classId: "assassin", elementId: "lovely", subElementId: "faker", hp: 145, atk: 27, spd: 30, form: "humanoid", species: "jrakaginu", s1: ["絹の締め技", 225, "lovely"], d1: "絹布で敵1体を締め上げる。", s2: ["髪の束縛", 150, "faker"], d2: "長髪で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "蓮（天仙）", aliases: ["蓮（天仙）", "蓮", "りえん", "Rien", "天仙様", "蓮（地獄楽）"], epithet: "天仙様の長", classId: "mage", elementId: "light", subElementId: "horror", hp: 190, atk: 34, spd: 30, form: "humanoid", species: "jrrien", s1: ["蓮の丹田", 260, "light"], d1: "丹田に溜めた気で敵1体を遠距離から撃ち抜く。", s2: ["不老不死の誘い", 150, "horror"], d2: "不老不死の誘いで敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "朱槿", aliases: ["朱槿", "しゅきん", "Ju Fa", "朱槿（天仙）"], epithet: "陰陽を宿す天仙", classId: "mage", elementId: "flame", subElementId: "water", hp: 175, atk: 32, spd: 29, form: "humanoid", species: "jrjufa", s1: ["朱の丹", 245, "flame"], d1: "朱の丹の炎で敵1体を遠距離から焼く。", s2: ["陽の奔流", 105, "water"], d2: "陽の気の奔流で敵全体を攻撃する。" },
  { name: "陶花", aliases: ["陶花", "とうか", "Tao Fa", "陶花（天仙）"], epithet: "陰陽を宿す天仙", classId: "mage", elementId: "water", subElementId: "flame", hp: 175, atk: 32, spd: 29, form: "humanoid", species: "jrtaofa", s1: ["陶の水流", 245, "water"], d1: "陶の気の水流で敵1体を遠距離から撃つ。", s2: ["陰の奔流", 105, "flame"], d2: "陰の気の奔流で敵全体を攻撃する。" },
  { name: "牡丹（天仙）", aliases: ["牡丹（天仙）", "牡丹", "ぼたん", "Mu Dan", "牡丹（地獄楽）"], epithet: "植物を操る天仙", classId: "mage", elementId: "wind", subElementId: "dark", hp: 170, atk: 31, spd: 27, form: "humanoid", species: "jrmudan", s1: ["根の吸収", 200, "wind"], d1: "敵1体を蔦で絡め、与えたダメージの半分を吸収する。", s2: ["花粉の嵐", 100, "wind"], d2: "花粉の嵐を巻き起こし、敵全体を攻撃する。" },
  { name: "菊花", aliases: ["菊花", "きくか", "Gui Fa", "菊花（天仙）"], epithet: "静寂の天仙", classId: "mage", elementId: "ice", subElementId: "dark", hp: 165, atk: 30, spd: 26, form: "humanoid", species: "jrguihua", s1: ["菊の氷結", 240, "ice"], d1: "菊の気で敵1体を凍てつかせる。", s2: ["静寂の冷気", 150, "ice"], d2: "静寂の冷気で敵1体を遠距離から凍らせる。中確率で凍結状態にする。" },
  { name: "蘭（天仙）", aliases: ["蘭（天仙）", "蘭", "らん", "Ran", "蘭（地獄楽）"], epithet: "気の流れを読む天仙", classId: "mage", elementId: "wind", subElementId: "light", hp: 165, atk: 30, spd: 31, form: "humanoid", species: "jrran", s1: ["蘭の気功", 235, "wind"], d1: "研ぎ澄ました気功で敵1体を遠距離から撃つ。", s2: ["気流の乱れ", 150, "wind"], d2: "気の流れを乱し、敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "梅（地獄楽）", aliases: ["梅（地獄楽）", "梅", "めい", "Mei", "島の少女メイ"], epithet: "島に生きる少女", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 150, atk: 26, spd: 28, form: "humanoid", species: "jrmei", s1: ["梅の気", 220, "lovely"], d1: "天仙に学んだ気で敵1体を攻める。", s2: ["島の癒し", 165, "light"], d2: "島の花々の力で味方1人のHPを回復する。" },
  { name: "方古", aliases: ["方古", "ほうこ", "Hoko", "木人"], epithet: "梅を守る木人", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 180, atk: 29, spd: 20, form: "golem", species: "jrhoko", s1: ["木人の拳", 240, "earth"], d1: "樹木の拳で敵1体を殴る。", s2: ["大樹の回復", 150, "light"], d2: "大樹の恵みで味方全員のHPを回復する。" },
  { name: "シジャ", aliases: ["シジャ", "しじゃ", "Shija", "石隠れの追手"], epithet: "石隠れの追手", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 165, atk: 31, spd: 34, form: "humanoid", species: "jrshija", s1: ["追手の苦無", 250, "dark"], d1: "追手の苦無で敵1体を突く。", s2: ["里の掟", 150, "dark"], d2: "里の掟の重圧で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "石隠れの里長", aliases: ["石隠れの里長", "里長", "さとおさ", "石隠れの長", "Iwagakure Chief"], epithet: "石隠れの里の長", classId: "mage", elementId: "horror", subElementId: "dark", hp: 170, atk: 30, spd: 22, form: "humanoid", species: "jrsatoosa", s1: ["里長の呪い", 240, "horror"], d1: "里長の呪いの力で敵1体を攻める。", s2: ["不死の実験", 150, "horror"], d2: "不死の実験の毒で敵1体を遠距離から蝕む。中確率で毒状態にする。" }
];
export function generateJRBatchCard(name) {
  const def = JR_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of JR_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var HW_DEFS = [
  { name: "前原圭一", aliases: ["前原圭一", "圭一", "けいいち", "Keiichi", "K1", "前原圭一（ひぐらし）"], epithet: "雛見沢に転校してきた少年", classId: "hero", elementId: "battle", subElementId: "brave", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "hwkeiichi", s1: ["バットフルスイング", 255, "battle"], d1: "金属バットを思い切り振り抜き、敵1体を殴りつける。", s2: ["嘘だッ！", 150, "battle"], d2: "「嘘だッ！」と叫んで敵1体を遠距離から動揺させる。中確率で混乱状態にする。" },
  { name: "竜宮レナ", aliases: ["竜宮レナ", "竜宮礼奈", "りゅうぐうれな", "Rena Ryugu", "レナ（ひぐらし）"], epithet: "お持ち帰りの少女", classId: "assassin", elementId: "lovely", subElementId: "horror", hp: 155, atk: 30, spd: 33, form: "humanoid", species: "hwrena", s1: ["鉈の斬撃", 245, "horror"], d1: "大きな鉈で敵1体を斬りつける。", s2: ["お持ち帰り", 150, "lovely"], d2: "かぁいいものを見つけて敵1体を遠距離から魅入らせる。中確率で幻状態にする。" },
  { name: "園崎魅音", aliases: ["園崎魅音", "魅音", "みおん", "Mion", "部長", "園崎魅音（ひぐらし）"], epithet: "部活の部長", classId: "hero", elementId: "brave", subElementId: "battle", hp: 165, atk: 31, spd: 31, form: "humanoid", species: "hwmion", s1: ["部長のエアガン", 225, "brave"], d1: "エアガンで敵1体を遠距離から撃ち抜く。", s2: ["罰ゲームの号令", 100, "brave"], d2: "部長の号令で敵全体を攻撃する。" },
  { name: "園崎詩音", aliases: ["園崎詩音", "詩音", "しおん", "Shion", "園崎詩音（ひぐらし）"], epithet: "復讐に燃える双子の妹", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 160, atk: 31, spd: 32, form: "humanoid", species: "hwshion", s1: ["復讐の爪痕", 250, "dark"], d1: "悟史への想いを込め、敵1体を爪で引き裂く。", s2: ["電流の拷問", 150, "dark"], d2: "電流の拷問で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "北条沙都子", aliases: ["北条沙都子", "沙都子", "さとこ", "Satoko", "北条沙都子（ひぐらし）"], epithet: "トラップの名手", classId: "ranger", elementId: "faker", subElementId: "earth", hp: 145, atk: 27, spd: 34, form: "humanoid", species: "hwsatoko", s1: ["沙都子のトラップ", 105, "faker"], d1: "仕掛けた罠の数々で敵全体を攻撃する。", s2: ["高笑いの罠", 150, "faker"], d2: "高笑いと共に罠を発動し、敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "古手梨花", aliases: ["古手梨花", "ふるでりか", "Rika Furude", "梨花ちゃま", "古手梨花（ひぐらし）"], epithet: "輪廻する巫女", classId: "priest", elementId: "light", subElementId: "horror", hp: 150, atk: 27, spd: 26, form: "humanoid", species: "hwrika", s1: ["にぱーの癒し", 165, "light"], d1: "にぱーと微笑み、味方1人のHPを回復する。", s2: ["輪廻の蘇生", 0, "light"], d2: "輪廻の力で倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "羽入", aliases: ["羽入", "はにゅう", "Hanyu", "オヤシロさま", "羽入（ひぐらし）"], epithet: "オヤシロさま", classId: "mage", elementId: "light", subElementId: "lovely", hp: 145, atk: 26, spd: 27, form: "humanoid", species: "hwhanyu", s1: ["オヤシロさまの加護", 150, "light"], d1: "オヤシロさまの加護で味方全員のHPを回復する。", s2: ["欠片の導き", 210, "light"], d2: "欠片世界の力で敵1体を遠距離から撃つ。" },
  { name: "大石蔵人", aliases: ["大石蔵人", "大石", "おおいし", "Ooishi", "大石蔵人（ひぐらし）"], epithet: "雛見沢を追う刑事", classId: "knight", elementId: "metal", subElementId: "battle", hp: 175, atk: 31, spd: 24, form: "humanoid", species: "hwooishi", s1: ["刑事の取調べ", 150, "metal"], d1: "執拗な取調べで敵1体を遠距離から追い詰める。中確率で混乱状態にする。", s2: ["雛見沢の執念", 240, "battle"], d2: "刑事の執念の一撃で敵1体を殴る。" },
  { name: "富竹ジロウ", aliases: ["富竹ジロウ", "富竹", "とみたけ", "Tomitake", "富竹ジロウ（ひぐらし）"], epithet: "フリーランスカメラマン", classId: "ranger", elementId: "normal", subElementId: "wind", hp: 160, atk: 28, spd: 25, form: "humanoid", species: "hwtomitake", s1: ["渾身の一枚", 150, "normal"], d1: "渾身のシャッターで敵1体を遠距離から眩ませる。中確率で幻状態にする。", s2: ["フリーランスの脚", 215, "normal"], d2: "鍛えた脚の蹴りで敵1体を蹴りつける。" },
  { name: "鷹野三四", aliases: ["鷹野三四", "鷹野", "たかの", "Takano", "三四", "鷹野三四（ひぐらし）"], epithet: "終末作戦を企てる看護師", classId: "mage", elementId: "dark", subElementId: "horror", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "hwtakano", s1: ["終末作戦", 105, "dark"], d1: "終末作戦の毒ガスで敵全体を攻撃する。", s2: ["注射器の恐怖", 150, "horror"], d2: "注射器への恐怖で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "入江京介", aliases: ["入江京介", "入江", "いりえ", "Irie", "入江先生", "入江京介（ひぐらし）"], epithet: "入江診療所の所長", classId: "priest", elementId: "light", subElementId: "metal", hp: 155, atk: 27, spd: 25, form: "humanoid", species: "hwirie", s1: ["診療所の癒し", 170, "light"], d1: "診療所の治療で味方1人のHPを回復する。", s2: ["鎮静の注射", 150, "metal"], d2: "鎮静剤の注射で敵1体を遠距離から眠らせる。中確率で麻痺状態にする。" },
  { name: "知恵留美子", aliases: ["知恵留美子", "知恵", "ちえ", "Chie", "知恵先生", "知恵留美子（ひぐらし）"], epithet: "カレーを愛する担任", classId: "mage", elementId: "flame", subElementId: "wind", hp: 150, atk: 28, spd: 26, form: "humanoid", species: "hwchie", s1: ["カレーの極意", 200, "flame"], d1: "激辛カレーを敵1体に浴びせる。中確率でやけど状態にする。", s2: ["黒板消し投げ", 150, "wind"], d2: "黒板消しを敵1体に遠距離から投げつける。" },
  { name: "赤坂衛", aliases: ["赤坂衛", "赤坂", "あかさか", "Akasaka", "赤坂衛（ひぐらし）"], epithet: "公安の刑事", classId: "hero", elementId: "battle", subElementId: "normal", hp: 170, atk: 32, spd: 27, form: "humanoid", species: "hwakasaka", s1: ["正義の鉄拳", 245, "battle"], d1: "正義の鉄拳で敵1体を殴りつける。", s2: ["麻雀の読み", 150, "battle"], d2: "麻雀で鍛えた読みで敵1体を遠距離から翻弄する。中確率で混乱状態にする。" },
  { name: "園崎お魎", aliases: ["園崎お魎", "お魎", "おりょう", "Oryou", "鬼婆", "園崎お魎（ひぐらし）"], epithet: "園崎家の頭首", classId: "mage", elementId: "dark", subElementId: "battle", hp: 165, atk: 29, spd: 18, form: "humanoid", species: "hworyou", s1: ["鬼婆の威圧", 100, "dark"], d1: "園崎家頭首の威圧で敵全体を攻撃する。", s2: ["園崎家の睨み", 150, "dark"], d2: "頭首の睨みで敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "園崎茜", aliases: ["園崎茜", "園崎あかね", "Sonozaki Akane", "園崎茜（ひぐらし）"], epithet: "鬼の母", classId: "knight", elementId: "battle", subElementId: "dark", hp: 170, atk: 33, spd: 26, form: "humanoid", species: "hwakane", s1: ["居合の太刀", 260, "battle"], d1: "居合の一閃で敵1体を斬る。", s2: ["鬼の母の気迫", 150, "dark"], d2: "鬼の母の気迫で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "北条鉄平", aliases: ["北条鉄平", "鉄平", "てっぺい", "Teppei", "北条鉄平（ひぐらし）"], epithet: "沙都子を虐げる叔父", classId: "monster", elementId: "horror", subElementId: "dark", hp: 180, atk: 32, spd: 20, form: "humanoid", species: "hwteppei", s1: ["虐待の鉄拳", 250, "horror"], d1: "暴力の鉄拳で敵1体を殴りつける。", s2: ["威圧の怒声", 100, "horror"], d2: "怒声の威圧で敵全体を攻撃する。" },
  { name: "北条悟史", aliases: ["北条悟史", "悟史", "Satoshi Hojo", "北条悟史（ひぐらし）"], epithet: "失踪した沙都子の兄", classId: "hero", elementId: "normal", subElementId: "light", hp: 150, atk: 28, spd: 26, form: "humanoid", species: "hwsatoshi", s1: ["バットの素振り", 225, "normal"], d1: "野球で鍛えたスイングで敵1体を殴る。", s2: ["妹への想い", 160, "light"], d2: "妹を想う心で味方1人のHPを回復する。" },
  { name: "葛西辰由", aliases: ["葛西辰由", "葛西", "かさい", "Kasai", "辰由", "葛西辰由（ひぐらし）"], epithet: "園崎家の懐刀", classId: "knight", elementId: "battle", subElementId: "metal", hp: 175, atk: 33, spd: 27, form: "humanoid", species: "hwkasai", s1: ["懐刀の銃撃", 235, "metal"], d1: "懐刀の銃で敵1体を遠距離から撃つ。", s2: ["護衛の構え", 0, "normal"], d2: "護衛の構えを取る。特に何も起きないが隙がない。" },
  { name: "間宮リナ", aliases: ["間宮リナ", "間宮りな", "Mamiya Rina", "間宮リナ（ひぐらし）"], epithet: "美人局の女", classId: "assassin", elementId: "faker", subElementId: "lovely", hp: 140, atk: 26, spd: 29, form: "humanoid", species: "hwrina", s1: ["美人局の罠", 150, "faker"], d1: "美人局の罠で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["甘い罠", 190, "faker"], d2: "甘い罠で敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "小此木哲郎", aliases: ["小此木哲郎", "小此木", "おこのぎ", "Okonogi", "小此木哲郎（ひぐらし）"], epithet: "山狗の隊長", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "hwokonogi", s1: ["山狗の急襲", 250, "dark"], d1: "山狗の急襲で敵1体を襲う。", s2: ["山狗の狙撃", 230, "metal"], d2: "山狗の狙撃で敵1体を遠距離から撃つ。" },
  { name: "公由喜一郎", aliases: ["公由喜一郎", "喜一郎", "きいちろう", "Kimiyoshi", "公由喜一郎（ひぐらし）"], epithet: "雛見沢の村長", classId: "priest", elementId: "earth", subElementId: "normal", hp: 155, atk: 26, spd: 20, form: "humanoid", species: "hwkiichiro", s1: ["綿流しの采配", 100, "earth"], d1: "村長の采配で敵全体を攻撃する。", s2: ["村の掟", 150, "earth"], d2: "村の掟の重みで敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "北条玉枝", aliases: ["北条玉枝", "玉枝", "たまえ", "Tamae", "北条玉枝（ひぐらし）"], epithet: "沙都子を虐げる継母", classId: "monster", elementId: "horror", subElementId: "dark", hp: 155, atk: 28, spd: 21, form: "humanoid", species: "hwtamae", s1: ["継母の折檻", 235, "horror"], d1: "折檻の平手で敵1体を打ち据える。", s2: ["ヒステリーの叫び", 150, "horror"], d2: "甲高い叫びで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "鷹野一二三", aliases: ["鷹野一二三", "一二三", "ひふみ", "Hifumi", "高野一二三", "鷹野一二三（ひぐらし）"], epithet: "雛見沢症候群の研究者", classId: "mage", elementId: "horror", subElementId: "dark", hp: 140, atk: 26, spd: 22, form: "humanoid", species: "hwhifumi", s1: ["症候群の研究", 150, "horror"], d1: "雛見沢症候群の毒で敵1体を遠距離から蝕む。中確率で毒状態にする。", s2: ["意志の継承", 205, "dark"], d2: "孫娘へ受け継がれる意志で敵1体を攻める。" },
  { name: "熊谷勝也", aliases: ["熊谷勝也", "熊谷", "くまがい", "Kumagai", "熊谷勝也（ひぐらし）"], epithet: "大石の部下の刑事", classId: "ranger", elementId: "metal", subElementId: "normal", hp: 160, atk: 28, spd: 24, form: "humanoid", species: "hwkumagai", s1: ["聞き込み捜査", 150, "metal"], d1: "聞き込みで得た情報で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["若手刑事の突撃", 230, "normal"], d2: "若手刑事の突撃で敵1体に体当たりする。" },
  { name: "フレデリカ・ベルンカステル", aliases: ["フレデリカ・ベルンカステル", "ベルンカステル", "Bernkastel", "フレデリカ", "ベルン"], epithet: "絶対の魔女", classId: "mage", elementId: "horror", subElementId: "dark", hp: 165, atk: 31, spd: 29, form: "humanoid", species: "hwbern", s1: ["絶対の詩", 255, "horror"], d1: "絶対の魔女の詩で敵1体を遠距離から撃ち抜く。", s2: ["輪廻の観測", 105, "dark"], d2: "千年の輪廻の観測で敵全体を攻撃する。" },
  { name: "エウア", aliases: ["エウア", "Eua", "エウア（ひぐらし）"], epithet: "欠片を見守る神", classId: "mage", elementId: "horror", subElementId: "light", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "hweua", s1: ["欠片の奔流", 105, "horror"], d1: "欠片の奔流で敵全体を攻撃する。", s2: ["神の気まぐれ", 240, "light"], d2: "神の気まぐれな力で敵1体を遠距離から撃つ。" },
  { name: "田村媛乃", aliases: ["田村媛乃", "媛乃", "ひめの", "Tamura Himeno", "田村媛乃（ひぐらし）"], epithet: "もう一人の羽入に似た少女", classId: "priest", elementId: "lovely", subElementId: "horror", hp: 145, atk: 25, spd: 27, form: "humanoid", species: "hwhimeno", s1: ["媛乃の微笑み", 155, "light"], d1: "媛乃の微笑みで味方1人のHPを回復する。", s2: ["もう一人の羽入", 215, "lovely"], d2: "羽入に似た力で敵1体を攻める。" },
  { name: "公由夏美", aliases: ["公由夏美", "公由なつみ", "Kimiyoshi Natsumi", "公由夏美（ひぐらし）"], epithet: "鬼曝し編の少女", classId: "hero", elementId: "normal", subElementId: "horror", hp: 145, atk: 26, spd: 26, form: "humanoid", species: "hwnatsumi", s1: ["必死の抵抗", 220, "normal"], d1: "必死の抵抗で敵1体を殴る。", s2: ["雛見沢の影", 150, "horror"], d2: "雛見沢の影への恐怖で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "野村（ひぐらし）", aliases: ["野村（ひぐらし）", "野村", "のむら", "Nomura", "東京の野村"], epithet: "東京の謎の女", classId: "mage", elementId: "faker", subElementId: "dark", hp: 145, atk: 27, spd: 25, form: "humanoid", species: "hwnomura", s1: ["東京の指令", 150, "faker"], d1: "東京からの指令で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["裏の工作", 200, "dark"], d2: "裏の工作で敵1体を攻める。" }
];
export function generateHWBatchCard(name) {
  const def = HW_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of HW_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var BR_DEFS = [
  { name: "半田清舟", aliases: ["半田清舟", "半田清", "はんだせいしゅう", "Seishu Handa", "先生（ばらかもん）", "半田清舟（ばらかもん）"], epithet: "島に来た若き書道家", classId: "mage", elementId: "dark", subElementId: "normal", hp: 170, atk: 32, spd: 27, form: "humanoid", species: "brkseishu", s1: ["渾身の一筆", 250, "dark"], d1: "渾身の一筆で敵1体を打ち据える。", s2: ["墨の飛沫", 150, "dark"], d2: "墨の飛沫で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "琴石なる", aliases: ["琴石なる", "なる", "なーる", "Naru Kotoishi", "琴石なる（ばらかもん）"], epithet: "郷の元気な看板娘", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 150, atk: 28, spd: 36, form: "humanoid", species: "brknaru", s1: ["むしとりダッシュ", 220, "lovely"], d1: "虫とり網を振り回し、全力ダッシュで敵1体に突っ込む。", s2: ["げんきの応援", 160, "light"], d2: "元気いっぱいの応援で味方1人のHPを回復する。" },
  { name: "久保田陽菜", aliases: ["久保田陽菜", "陽菜", "ひな", "Hina Kubota", "久保田陽菜（ばらかもん）"], epithet: "泣き虫な女の子", classId: "priest", elementId: "water", subElementId: "lovely", hp: 135, atk: 24, spd: 25, form: "humanoid", species: "brkhina", s1: ["大泣きの洪水", 105, "water"], d1: "大泣きの涙の洪水で敵全体を攻撃する。", s2: ["なみだの癒し", 155, "light"], d2: "優しい涙の力で味方1人のHPを回復する。" },
  { name: "山村美咲", aliases: ["山村美咲", "美咲", "みさき", "Misaki Yamamura", "山村美咲（ばらかもん）"], epithet: "自称・伝説の番長", classId: "assassin", elementId: "faker", subElementId: "battle", hp: 155, atk: 30, spd: 31, form: "humanoid", species: "brkmisaki", s1: ["番長キック", 240, "battle"], d1: "伝説の番長を名乗る渾身の蹴りで敵1体を蹴りつける。", s2: ["悪戯の罠", 150, "faker"], d2: "悪戯の罠で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "神崎康介", aliases: ["神崎康介", "康介", "こうすけ", "Kosuke Kanzaki", "神崎康介（ばらかもん）"], epithet: "正統派の天才書道家", classId: "mage", elementId: "metal", subElementId: "light", hp: 160, atk: 31, spd: 28, form: "humanoid", species: "brkkosuke", s1: ["正統派の一筆", 245, "metal"], d1: "教科書通りの完璧な一筆で敵1体を打ち据える。", s2: ["憧れの模倣", 190, "normal"], d2: "憧れの書を模倣した一撃で敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "木戸浩志", aliases: ["木戸浩志", "浩志", "ひろし", "Hiroshi Kido", "木戸浩志（ばらかもん）"], epithet: "料理上手な凡人の高校生", classId: "hero", elementId: "normal", subElementId: "earth", hp: 165, atk: 29, spd: 27, form: "humanoid", species: "brkhiroshi", s1: ["郷の包丁さばき", 230, "normal"], d1: "鍛えた包丁さばきで敵1体を切りつける。", s2: ["凡人の努力", 150, "normal"], d2: "凡人なりの努力の一撃で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "新井珠子", aliases: ["新井珠子", "珠子", "たまこ", "タマ", "Tamako Arai", "新井珠子（ばらかもん）"], epithet: "漫画家志望の妄想少女", classId: "mage", elementId: "faker", subElementId: "dark", hp: 145, atk: 27, spd: 26, form: "humanoid", species: "brktama", s1: ["執筆の妄想", 150, "faker"], d1: "膨れ上がる妄想の世界で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["情熱の原稿", 235, "dark"], d2: "情熱を込めた原稿の束で敵1体を殴りつける。" },
  { name: "川藤鷹生", aliases: ["川藤鷹生", "鷹生", "たかお", "Takao Kawafuji", "川藤鷹生（ばらかもん）"], epithet: "清舟の幼なじみの画商", classId: "ranger", elementId: "metal", subElementId: "normal", hp: 165, atk: 30, spd: 29, form: "humanoid", species: "brktakao", s1: ["電話の催促", 150, "metal"], d1: "矢のような電話の催促で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["幼なじみの一喝", 240, "normal"], d2: "幼なじみならではの遠慮ない一喝で敵1体を殴る。" },
  { name: "大浜謙作", aliases: ["大浜謙作", "謙作", "けんさく", "Kensaku Oohama", "大浜謙作（ばらかもん）"], epithet: "郷の頼れる漁師", classId: "ranger", elementId: "water", subElementId: "earth", hp: 170, atk: 30, spd: 22, form: "humanoid", species: "brkkensaku", s1: ["大漁の一本釣り", 250, "water"], d1: "大物を引き上げる漁師の腕力で敵1体を殴る。", s2: ["潮風の衝撃", 100, "water"], d2: "潮風の衝撃波で敵全体を攻撃する。" },
  { name: "琴石耕作", aliases: ["琴石耕作", "耕作", "こうさく", "じっちゃん", "Kosaku Kotoishi", "琴石耕作（ばらかもん）"], epithet: "なるの祖父", classId: "priest", elementId: "earth", subElementId: "normal", hp: 175, atk: 28, spd: 18, form: "humanoid", species: "brkkosaku", s1: ["じっちゃんの杖", 225, "earth"], d1: "長年の農作業で鍛えた杖の一撃で敵1体を打ち据える。", s2: ["郷の見守り", 150, "light"], d2: "郷を見守る温かさで味方全員のHPを回復する。" },
  { name: "半田清", aliases: ["半田清", "清", "せい", "Sei Handa", "半田清（ばらかもん）"], epithet: "大家の書道家", classId: "mage", elementId: "metal", subElementId: "dark", hp: 180, atk: 33, spd: 24, form: "humanoid", species: "brksei", s1: ["大家の一筆", 265, "metal"], d1: "大家の重みある一筆で敵1体を打ち据える。", s2: ["書の威圧", 150, "dark"], d2: "書の放つ威圧で敵1体を遠距離から怯ませる。中確率で恐怖状態にする。" },
  { name: "木戸裕次郎", aliases: ["木戸裕次郎", "裕次郎", "ゆうじろう", "郷長", "Yujiro Kido", "木戸裕次郎（ばらかもん）"], epithet: "七ツ岳郷の郷長", classId: "knight", elementId: "earth", subElementId: "light", hp: 180, atk: 29, spd: 19, form: "humanoid", species: "brkyujiro", s1: ["郷長の采配", 100, "earth"], d1: "郷長の采配の衝撃で敵全体を攻撃する。", s2: ["村の掟の一喝", 235, "earth"], d2: "村の掟を背負う一喝で敵1体を殴る。" },
  { name: "あっきー", aliases: ["あっきー", "アッキー", "Akki", "あっきー（ばらかもん）"], epithet: "浩志に憧れる郷の少年", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 140, atk: 26, spd: 33, form: "humanoid", species: "brkakki", s1: ["真似っこ斬り", 215, "wind"], d1: "憧れの人の真似をして木の棒を敵1体に振り下ろす。", s2: ["虫かごダッシュ", 150, "wind"], d2: "虫かごを抱えて敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "館長（ばらかもん）", aliases: ["館長（ばらかもん）", "館長", "かんちょう", "美術館長", "Director (Barakamon)"], epithet: "清舟に殴られた美術館長", classId: "mage", elementId: "metal", subElementId: "faker", hp: 160, atk: 28, spd: 21, form: "humanoid", species: "brkkancho", s1: ["展覧会の酷評", 150, "faker"], d1: "手厳しい酷評の言葉で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["芸術の断罪", 240, "metal"], d2: "芸術への断罪の思いを込め、敵1体を殴る。" }
];
export function generateBRBatchCard(name) {
  const def = BR_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of BR_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SH_DEFS = [
  { name: "ケイト", aliases: ["ケイト", "けいと", "Kate", "ケイト（シャドーハウス）", "ケイト・シャドー"], epithet: "館の秘密に迫る令嬢", classId: "mage", elementId: "dark", subElementId: "horror", hp: 165, atk: 31, spd: 30, form: "humanoid", species: "shkate", s1: ["すすの鞭", 230, "dark"], d1: "すすを鞭のようにしならせ、敵1体を打ち据える。", s2: ["すすの嵐", 100, "dark"], d2: "大量のすすの嵐で敵全体を遠距離から攻撃する。" },
  { name: "エミリコ", aliases: ["エミリコ", "えみりこ", "Emilico", "エミリコ（シャドーハウス）"], epithet: "笑顔の生き人形", classId: "hero", elementId: "lovely", subElementId: "light", hp: 150, atk: 27, spd: 33, form: "humanoid", species: "shemilico", s1: ["渾身のタックル", 215, "lovely"], d1: "笑顔のまま全力で敵1体に体当たりする。", s2: ["お掃除の癒し", 150, "light"], d2: "丁寧なお掃除の心で味方1人のHPを回復する。" },
  { name: "ジョン", aliases: ["ジョン", "じょん", "John", "ジョン（シャドーハウス）", "ジョン・シャドー"], epithet: "熱血の若きシャドー", classId: "hero", elementId: "dark", subElementId: "battle", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "shjohn", s1: ["すすの拳", 250, "dark"], d1: "すすをまとった拳で敵1体を殴りつける。", s2: ["大量のすす", 150, "dark"], d2: "桁外れのすす量で敵1体を遠距離から包み込む。中確率で幻状態にする。" },
  { name: "ショーン", aliases: ["ショーン", "しょーん", "Shaun", "ショーン（シャドーハウス）"], epithet: "冷静な眼鏡の生き人形", classId: "mage", elementId: "normal", subElementId: "wind", hp: 155, atk: 28, spd: 29, form: "humanoid", species: "shshaun", s1: ["理知の指摘", 150, "normal"], d1: "冷静な指摘で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["護身の蹴り", 225, "battle"], d2: "いざという時の護身の蹴りで敵1体を蹴りつける。" },
  { name: "ルイーズ", aliases: ["ルイーズ", "るいーず", "Louise", "ルイーズ（シャドーハウス）", "ルイーズ・シャドー"], epithet: "高慢な薔薇のシャドー", classId: "mage", elementId: "dark", subElementId: "faker", hp: 160, atk: 32, spd: 26, form: "humanoid", species: "shlouise", s1: ["すすのフェロモン", 150, "faker"], d1: "他者を操るすすで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["薔薇の棘", 230, "dark"], d2: "薔薇の棘で敵1体を突き刺す。中確率で毒状態にする。" },
  { name: "ルウ", aliases: ["ルウ", "るう", "Lou", "ルウ（シャドーハウス）"], epithet: "無口な怪力の生き人形", classId: "hero", elementId: "lovely", subElementId: "earth", hp: 170, atk: 33, spd: 24, form: "humanoid", species: "shlou", s1: ["怪力の一撃", 255, "earth"], d1: "無言の怪力で敵1体を殴り飛ばす。", s2: ["無言の威圧", 150, "faker"], d2: "無言の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "パトリック（シャドーハウス）", aliases: ["パトリック（シャドーハウス）", "Patrick (Shadows House)", "パトリック・シャドー"], epithet: "誇り高き若きシャドー", classId: "knight", elementId: "dark", subElementId: "brave", hp: 170, atk: 30, spd: 27, form: "humanoid", species: "shpatrick", s1: ["誇りの剣", 235, "metal"], d1: "誇りを懸けた剣で敵1体を斬る。", s2: ["すすの弾丸", 190, "dark"], d2: "固めたすすの弾丸で敵1体を遠距離から撃つ。" },
  { name: "リッキー", aliases: ["リッキー", "りっきー", "Ricky", "リッキー（シャドーハウス）"], epithet: "策士な生き人形", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 150, atk: 29, spd: 34, form: "humanoid", species: "shricky", s1: ["裏工作の罠", 150, "faker"], d1: "裏工作の罠で敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["素早い一撃", 220, "battle"], d2: "目にも止まらぬ速さで敵1体を殴る。" },
  { name: "バーバラ", aliases: ["バーバラ", "ばーばら", "Barbara", "バーバラ（シャドーハウス）", "バーバラ・シャドー"], epithet: "星付きの長・薔薇園の主", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 175, atk: 33, spd: 25, form: "humanoid", species: "shbarbara", s1: ["薔薇園の支配", 105, "dark"], d1: "薔薇園に渦巻くすすで敵全体を遠距離から攻撃する。", s2: ["星付きの権威", 240, "dark"], d2: "星付きの長の権威を込めた一撃で敵1体を打ち据える。" },
  { name: "バービー", aliases: ["バービー", "ばーびー", "Barbie", "バービー（シャドーハウス）"], epithet: "毒舌な生き人形", classId: "assassin", elementId: "faker", subElementId: "horror", hp: 145, atk: 28, spd: 32, form: "humanoid", species: "shbarbie", s1: ["毒舌の棘", 150, "faker"], d1: "毒舌の棘で敵1体を遠距離から惑わす。中確率で毒状態にする。", s2: ["鋭い爪撃", 225, "horror"], d2: "鋭い爪で敵1体を切り裂く。" },
  { name: "サラ（シャドーハウス）", aliases: ["サラ（シャドーハウス）", "Sara (Shadows House)", "サラ・シャドー"], epithet: "野心家のシャドー", classId: "mage", elementId: "dark", subElementId: "faker", hp: 155, atk: 31, spd: 29, form: "humanoid", species: "shsara", s1: ["野心のすす", 235, "dark"], d1: "野心に燃えるすすで敵1体を打ち据える。", s2: ["冷たい囁き", 150, "horror"], d2: "冷たい囁きで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ミア（シャドーハウス）", aliases: ["ミア（シャドーハウス）", "Mia (Shadows House)"], epithet: "二面性の生き人形", classId: "assassin", elementId: "faker", subElementId: "lovely", hp: 145, atk: 27, spd: 33, form: "humanoid", species: "shmia", s1: ["猫かぶりの笑顔", 150, "faker"], d1: "猫かぶりの笑顔で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["裏の顔の一撃", 230, "dark"], d2: "裏の顔を見せ、敵1体を殴りつける。" },
  { name: "ローズマリー", aliases: ["ローズマリー", "ろーずまりー", "Rosemary", "ローズマリー（シャドーハウス）", "ローズマリー・シャドー"], epithet: "穏やかな薔薇のシャドー", classId: "priest", elementId: "lovely", subElementId: "light", hp: 150, atk: 26, spd: 24, form: "humanoid", species: "shrosemary", s1: ["薔薇の香り", 150, "lovely"], d1: "薔薇の香りで敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["穏やかな癒し", 160, "light"], d2: "穏やかな温もりで味方1人のHPを回復する。" },
  { name: "メアリーローズ", aliases: ["メアリーローズ", "めありーろーず", "Maryrose", "メアリーローズ（シャドーハウス）"], epithet: "反逆を企む生き人形", classId: "mage", elementId: "horror", subElementId: "dark", hp: 160, atk: 32, spd: 28, form: "humanoid", species: "shmaryrose", s1: ["すす病の霧", 105, "horror"], d1: "すす病の霧で敵全体を遠距離から攻撃する。中確率で毒状態にする。", s2: ["企みの炎", 240, "flame"], d2: "企みを秘めた炎で敵1体を焼く。中確率でやけど状態にする。" },
  { name: "エドワード（シャドーハウス）", aliases: ["エドワード（シャドーハウス）", "Edward (Shadows House)", "エドワード・シャドー"], epithet: "こども棟の管理者", classId: "mage", elementId: "dark", subElementId: "metal", hp: 185, atk: 34, spd: 27, form: "humanoid", species: "shedward", s1: ["管理者の裁き", 250, "dark"], d1: "こども棟の管理者の裁きで敵1体を打ち据える。", s2: ["洗脳のすす", 150, "dark"], d2: "洗脳のすすで敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ジェラルド", aliases: ["ジェラルド", "じぇらるど", "Gerald", "ジェラルド（シャドーハウス）", "ジェラルド・シャドー"], epithet: "付き人棟の穏健な大人", classId: "knight", elementId: "dark", subElementId: "normal", hp: 180, atk: 30, spd: 23, form: "humanoid", species: "shgerald", s1: ["大人の一太刀", 240, "metal"], d1: "大人の余裕ある一太刀で敵1体を斬る。", s2: ["すすの壁", 150, "dark"], d2: "すすの壁で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "アイリーン（シャドーハウス）", aliases: ["アイリーン（シャドーハウス）", "Aileen (Shadows House)", "アイリーン・シャドー"], epithet: "エドワードの腹心", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 165, atk: 31, spd: 31, form: "humanoid", species: "shaileen", s1: ["腹心の短剣", 235, "dark"], d1: "腹心の短剣で敵1体を素早く斬りつける。", s2: ["影の囁き", 150, "horror"], d2: "影の囁きで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "ソフィ", aliases: ["ソフィ", "そふぃ", "Sophie", "ソフィ（シャドーハウス）", "ソフィ・シャドー"], epithet: "すす能力の研究者", classId: "mage", elementId: "horror", subElementId: "dark", hp: 160, atk: 30, spd: 26, form: "humanoid", species: "shsophie", s1: ["すすの実験", 150, "horror"], d1: "すす能力の実験で敵1体を遠距離から惑わす。中確率で毒状態にする。", s2: ["研究成果の爆発", 245, "flame"], d2: "研究成果の大爆発で敵1体を焼く。中確率でやけど状態にする。" },
  { name: "ジョゼフ", aliases: ["ジョゼフ", "じょぜふ", "Joseph", "ジョゼフ（シャドーハウス）", "ジョゼフ・シャドー"], epithet: "謎多き大人のシャドー", classId: "ranger", elementId: "dark", subElementId: "wind", hp: 175, atk: 29, spd: 28, form: "humanoid", species: "shjoseph", s1: ["風のすす", 225, "wind"], d1: "風に乗せたすすで敵1体を遠距離から打つ。", s2: ["静かな観察", 150, "faker"], d2: "静かな観察の眼差しで敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ライアン（シャドーハウス）", aliases: ["ライアン（シャドーハウス）", "Ryan (Shadows House)", "ライアン・シャドー"], epithet: "おじいさまに仕える重鎮", classId: "knight", elementId: "dark", subElementId: "metal", hp: 190, atk: 33, spd: 21, form: "humanoid", species: "shryan", s1: ["重鎮の圧力", 105, "dark"], d1: "重鎮の圧力の衝撃で敵全体を遠距離から攻撃する。", s2: ["鉄の裁き", 245, "metal"], d2: "鉄の裁きで敵1体を斬る。" },
  { name: "ドロシー", aliases: ["ドロシー", "どろしー", "Dorothy", "ドロシー（シャドーハウス）", "ドロシー・シャドー"], epithet: "眠たげな大人のシャドー", classId: "mage", elementId: "horror", subElementId: "normal", hp: 155, atk: 28, spd: 20, form: "humanoid", species: "shdorothy", s1: ["眠りのすす", 150, "horror"], d1: "眠りのすすで敵1体を遠距離から縛る。中確率で麻痺状態にする。", s2: ["あくびの衝撃", 210, "normal"], d2: "大きなあくびの衝撃で敵1体を打つ。" },
  { name: "グランドファーザー", aliases: ["グランドファーザー", "ぐらんどふぁーざー", "Grandfather", "偉大なるおじいさま", "おじいさま", "グランドファーザー（シャドーハウス）"], epithet: "偉大なるおじいさま", classId: "mage", elementId: "dark", subElementId: "horror", hp: 200, atk: 36, spd: 22, form: "humanoid", species: "shgrandfather", s1: ["偉大なる圧力", 110, "dark"], d1: "偉大なる圧力で敵全体を遠距離から攻撃する。", s2: ["館の創造主", 265, "dark"], d2: "館の創造主の力で敵1体を打ち据える。" },
  { name: "アンソニー（シャドーハウス）", aliases: ["アンソニー（シャドーハウス）", "Anthony (Shadows House)"], epithet: "復讐を誓う生き人形", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 165, atk: 33, spd: 30, form: "humanoid", species: "shanthony", s1: ["復讐の短剣", 250, "dark"], d1: "復讐を誓う短剣で敵1体を斬りつける。", s2: ["操りの糸", 150, "faker"], d2: "操りの糸で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "クリストファー", aliases: ["クリストファー", "くりすとふぁー", "Christopher", "クリストファー（シャドーハウス）", "クリストファー・シャドー"], epithet: "かつての星付きの長", classId: "knight", elementId: "dark", subElementId: "light", hp: 175, atk: 32, spd: 27, form: "humanoid", species: "shchristopher", s1: ["星付きの剣", 245, "metal"], d1: "かつての星付きの長の剣で敵1体を斬る。", s2: ["導きの言葉", 150, "light"], d2: "導きの言葉で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "ダグラス", aliases: ["ダグラス", "だぐらす", "Douglas", "ダグラス（シャドーハウス）", "ダグラス・シャドー"], epithet: "研究班の班長", classId: "mage", elementId: "dark", subElementId: "thunder", hp: 160, atk: 29, spd: 26, form: "humanoid", species: "shdouglas", s1: ["研究班の雷撃", 230, "thunder"], d1: "研究班の装置の雷撃で敵1体を遠距離から撃つ。", s2: ["班長の采配", 150, "normal"], d2: "班長の采配で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ダグ（シャドーハウス）", aliases: ["ダグ（シャドーハウス）", "Doug (Shadows House)"], epithet: "寡黙な研究班の生き人形", classId: "ranger", elementId: "earth", subElementId: "normal", hp: 165, atk: 28, spd: 25, form: "humanoid", species: "shdoug", s1: ["黙々たる一撃", 230, "earth"], d1: "黙々と振るう一撃で敵1体を打ち据える。", s2: ["採取の網", 150, "wind"], d2: "採取の網で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "オリバー", aliases: ["オリバー", "おりばー", "Oliver", "オリバー（シャドーハウス）", "オリバー・シャドー"], epithet: "発明好きな研究班のシャドー", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 155, atk: 30, spd: 27, form: "humanoid", species: "sholiver", s1: ["発明品の放電", 235, "thunder"], d1: "発明品の放電で敵1体を遠距離から撃つ。中確率で麻痺状態にする。", s2: ["すす回収機", 190, "metal"], d2: "すす回収機で敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "オリー", aliases: ["オリー", "おりー", "Olly", "オリー（シャドーハウス）"], epithet: "元気な発明助手の生き人形", classId: "hero", elementId: "lovely", subElementId: "thunder", hp: 145, atk: 26, spd: 32, form: "humanoid", species: "sholly", s1: ["助手のタックル", 215, "lovely"], d1: "発明助手の元気なタックルで敵1体に体当たりする。", s2: ["感電の工具", 150, "thunder"], d2: "感電する工具で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "ベンジャミン（シャドーハウス）", aliases: ["ベンジャミン（シャドーハウス）", "Benjamin (Shadows House)", "ベンジャミン・シャドー"], epithet: "鍛錬を好むシャドー", classId: "knight", elementId: "battle", subElementId: "dark", hp: 185, atk: 34, spd: 24, form: "humanoid", species: "shbenjamin", s1: ["鍛錬の拳", 255, "battle"], d1: "日々の鍛錬で鍛えた拳で敵1体を殴る。", s2: ["すすの衝撃", 100, "battle"], d2: "すすの衝撃波で敵全体を遠距離から攻撃する。" },
  { name: "ベン（シャドーハウス）", aliases: ["ベン（シャドーハウス）", "ベン", "べん", "Ben", "ベン（シャドーハウス）"], epithet: "寡黙な怪力の生き人形", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 33, spd: 22, form: "humanoid", species: "shben", s1: ["怪力の投擲", 240, "earth"], d1: "怪力で大岩を敵1体へ遠距離から投げつける。", s2: ["無言の突進", 235, "battle"], d2: "無言の突進で敵1体に体当たりする。" },
  { name: "スージー（シャドーハウス）", aliases: ["スージー（シャドーハウス）", "Susie (Shadows House)", "スージー・シャドー"], epithet: "救護班のシャドー", classId: "priest", elementId: "lovely", subElementId: "water", hp: 150, atk: 25, spd: 26, form: "humanoid", species: "shsusie", s1: ["救護の癒し", 155, "light"], d1: "救護班の手当てで味方1人のHPを回復する。", s2: ["優しい水流", 205, "water"], d2: "優しい水流で敵1体を遠距離から打つ。" },
  { name: "スザンナ（シャドーハウス）", aliases: ["スザンナ（シャドーハウス）", "スザンナ", "すざんな", "Susanna", "スザンナ（シャドーハウス）"], epithet: "救護班の生き人形", classId: "priest", elementId: "water", subElementId: "lovely", hp: 145, atk: 24, spd: 27, form: "humanoid", species: "shsusanna", s1: ["みんなの回復", 140, "light"], d1: "救護班の手当てで味方全員のHPを回復する。", s2: ["水のしぶき", 195, "water"], d2: "水のしぶきで敵1体を遠距離から打つ。" },
  { name: "ラム（シャドーハウス）", aliases: ["ラム（シャドーハウス）", "Rum (Shadows House)"], epithet: "内気な生き人形", classId: "mage", elementId: "horror", subElementId: "lovely", hp: 130, atk: 24, spd: 23, form: "humanoid", species: "shrum", s1: ["おどおどした一撃", 185, "horror"], d1: "おどおどしながらも敵1体を殴る。", s2: ["小さなすす", 150, "dark"], d2: "小さなすすで敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "シャーリー（シャドーハウス）", aliases: ["シャーリー（シャドーハウス）", "シャーリー", "しゃーりー", "Shirley", "シャーリー（シャドーハウス）", "シャーリー・シャドー"], epithet: "小さなシャドー", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 120, atk: 22, spd: 21, form: "humanoid", species: "shshirley", s1: ["小さなすすの塊", 175, "dark"], d1: "小さなすすの塊で敵1体を打つ。", s2: ["か細い声", 150, "horror"], d2: "か細い声で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "エベリン", aliases: ["エベリン", "えべりん", "Evelyn", "エベリン（シャドーハウス）", "エベリン・シャドー"], epithet: "救護班を率いるシャドー", classId: "priest", elementId: "light", subElementId: "dark", hp: 165, atk: 28, spd: 25, form: "humanoid", species: "shevelyn", s1: ["救護班の癒し", 165, "light"], d1: "救護班を率いる手当てで味方1人のHPを回復する。", s2: ["冷静な診断", 150, "faker"], d2: "冷静な診断で敵1体を遠距離から惑わす。中確率で混乱状態にする。" },
  { name: "ベル（シャドーハウス）", aliases: ["ベル（シャドーハウス）", "Belle (Shadows House)", "双子のベル"], epithet: "双子の生き人形", classId: "assassin", elementId: "lovely", subElementId: "faker", hp: 140, atk: 26, spd: 35, form: "humanoid", species: "shbelle", s1: ["双子の連携", 230, "lovely"], d1: "双子の息の合った連携で敵1体を攻める。", s2: ["息ぴったりの罠", 150, "faker"], d2: "息ぴったりの罠で敵1体を遠距離から縛る。中確率で麻痺状態にする。" }
];
export function generateSHBatchCard(name) {
  const def = SH_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SH_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MP_DEFS = [
  { name: "影山茂夫", aliases: ["影山茂夫", "かげやましげお", "モブ", "Shigeo Kageyama", "Mob", "モブサイコ100", "Mob Psycho 100"], epithet: "静かなる最強の超能力者", classId: "mage", elementId: "faker", subElementId: "dark", hp: 200, atk: 38, spd: 30, form: "humanoid", species: "mpmob", s1: ["サイコキネシス", 280, "faker"], d1: "強大な超能力で敵1体を念動力で打ち据える。", s2: ["爆発の衝動", 110, "faker"], d2: "抑え込んだ感情の爆発で敵全体を遠距離から吹き飛ばす。" },
  { name: "霊幻新隆", aliases: ["霊幻新隆", "れいげんあらたか", "霊幻", "Arataka Reigen", "Reigen"], epithet: "霊とか相談所の所長", classId: "hero", elementId: "normal", subElementId: "faker", hp: 150, atk: 26, spd: 27, form: "humanoid", species: "mpreigen", s1: ["ソルトスプラッシュ", 230, "normal"], d1: "浄霊の塩をまぶした拳で敵1体を殴りつける。", s2: ["蘇生の口車", 0, "light"], d2: "天才的な口車で倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。" },
  { name: "影山律", aliases: ["影山律", "かげやまりつ", "律（モブサイコ100）", "Ritsu Kageyama", "Ritsu"], epithet: "目覚めた弟", classId: "mage", elementId: "faker", subElementId: "wind", hp: 170, atk: 33, spd: 31, form: "humanoid", species: "mprits", s1: ["念動力の刃", 250, "faker"], d1: "研ぎ澄ました念動力の刃で敵1体を斬る。", s2: ["超能力の渦", 105, "faker"], d2: "超能力の渦で敵全体を遠距離から巻き込む。" },
  { name: "花沢輝気", aliases: ["花沢輝気", "はなざわてるき", "テル", "Teruki Hanazawa", "Teru"], epithet: "黒酢中の裏番長", classId: "mage", elementId: "wind", subElementId: "faker", hp: 175, atk: 34, spd: 33, form: "humanoid", species: "mpteru", s1: ["空気の鞭", 240, "wind"], d1: "圧縮した空気の鞭で敵1体を遠距離から打ち据える。", s2: ["テレキネシスの嵐", 105, "wind"], d2: "テレキネシスの嵐で敵全体を遠距離から吹き飛ばす。" },
  { name: "エクボ", aliases: ["エクボ", "えくぼ", "Ekubo", "Dimple"], epithet: "上級悪霊の自称相棒", classId: "mage", elementId: "horror", subElementId: "dark", hp: 160, atk: 30, spd: 29, form: "ghost", species: "mpekubo", s1: ["憑依パンチ", 235, "horror"], d1: "憑依した肉体の力で敵1体を殴りつける。", s2: ["悪霊の囁き", 150, "horror"], d2: "不気味な囁きで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "小鳥遊雅", aliases: ["小鳥遊雅", "めざといち", "小鳥遊", "Ichi Mezato", "Mezato", "米里イチ", "よねざといち"], epithet: "塩中の新聞部員", classId: "ranger", elementId: "normal", subElementId: "wind", hp: 135, atk: 25, spd: 30, form: "humanoid", species: "mpmezato", s1: ["渾身のスクープ", 150, "normal"], d1: "渾身のスクープ記事で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["突撃取材", 215, "normal"], d2: "恐れ知らずの突撃取材で敵1体に詰め寄る。" },
  { name: "高嶺ツボミ", aliases: ["高嶺ツボミ", "たかねつぼみ", "ツボミ（モブサイコ100）", "Tsubomi Takane", "Tsubomi"], epithet: "モブの幼なじみ", classId: "hero", elementId: "lovely", subElementId: "light", hp: 140, atk: 26, spd: 28, form: "humanoid", species: "mptsubomi", s1: ["憧れの一撃", 220, "lovely"], d1: "凛とした一撃で敵1体を打つ。", s2: ["癒しのオーラ", 140, "light"], d2: "穏やかなオーラで味方全員のHPを回復する。" },
  { name: "鬼瓦天牙", aliases: ["鬼瓦天牙", "おにがわらてんが", "鬼瓦", "Tenga Onigawara", "Onigawara"], epithet: "塩中の番長", classId: "knight", elementId: "battle", subElementId: "normal", hp: 185, atk: 34, spd: 24, form: "humanoid", species: "mponigawara", s1: ["番長の鉄拳", 260, "battle"], d1: "番長の重い鉄拳で敵1体を殴り飛ばす。", s2: ["威圧の睨み", 150, "battle"], d2: "鋭い睨みで敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "神室真司", aliases: ["神室真司", "かむろしんじ", "神室", "Shinji Kamuro", "Kamuro"], epithet: "生徒会長", classId: "assassin", elementId: "faker", subElementId: "normal", hp: 155, atk: 30, spd: 29, form: "humanoid", species: "mpkamuro", s1: ["偽装工作", 150, "faker"], d1: "巧みな偽装工作で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["裏の顔の蹴り", 230, "battle"], d2: "裏の顔を見せ、素早い蹴りで敵1体を蹴りつける。" },
  { name: "徳川光", aliases: ["徳川光", "とくがわひかり", "徳川", "Hikari Tokugawa", "Tokugawa"], epithet: "前生徒会長", classId: "knight", elementId: "normal", subElementId: "light", hp: 160, atk: 29, spd: 26, form: "humanoid", species: "mptokugawa", s1: ["生徒会長の剣", 240, "metal"], d1: "竹刀を剣のように振るい、敵1体を斬る。", s2: ["規律の号令", 105, "normal"], d2: "規律正しい号令の一斉行動で敵全体を攻撃する。" },
  { name: "黒崎麗", aliases: ["黒崎麗", "くろさきれい", "黒崎", "Rei Kurosaki", "Kurosaki"], epithet: "覚醒ラボの少女", classId: "mage", elementId: "faker", subElementId: "ice", hp: 150, atk: 29, spd: 27, form: "humanoid", species: "mpkuro", s1: ["念力の投擲", 230, "faker"], d1: "念動力で周囲の物を敵1体へ遠距離から投げつける。", s2: ["覚醒ラボの連携", 105, "faker"], d2: "覚醒ラボの仲間との連携で敵全体を遠距離から攻撃する。" },
  { name: "芹沢克也", aliases: ["芹沢克也", "せりざわかつや", "芹沢", "Katsuya Serizawa", "Serizawa"], epithet: "元・爪の幹部", classId: "mage", elementId: "faker", subElementId: "light", hp: 180, atk: 33, spd: 25, form: "humanoid", species: "mpserizawa", s1: ["傘の超能力", 255, "faker"], d1: "超能力を込めた傘の一撃で敵1体を打ち据える。", s2: ["改心の癒し", 160, "light"], d2: "改心した穏やかな心で味方1人のHPを回復する。" },
  { name: "暗田トメ", aliases: ["暗田トメ", "くらたトメ", "トメ（モブサイコ100）", "Tome Kurata", "Tome"], epithet: "脳感電波部部長", classId: "mage", elementId: "horror", subElementId: "faker", hp: 140, atk: 26, spd: 26, form: "humanoid", species: "mptome", s1: ["テレパシー探知", 150, "horror"], d1: "テレパシー探知の念波で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["脳感電波部の号令", 100, "horror"], d2: "脳感電波部の号令で敵全体を遠距離から攻撃する。" },
  { name: "鈴木統一郎", aliases: ["鈴木統一郎", "すずきとういちろう", "統一郎", "Touichirou Suzuki", "Touichirou"], epithet: "爪のボス", classId: "mage", elementId: "faker", subElementId: "dark", hp: 200, atk: 38, spd: 28, form: "humanoid", species: "mptouichirou", s1: ["世界征服の拳", 275, "faker"], d1: "世界征服を掲げる圧倒的な超能力の拳で敵1体を殴る。", s2: ["爪の総攻撃", 110, "faker"], d2: "爪の総攻撃で敵全体を遠距離から吹き飛ばす。" },
  { name: "鈴木将", aliases: ["鈴木将", "すずきしょう", "将（モブサイコ100）", "Shou Suzuki", "Shou"], epithet: "ボスの息子", classId: "assassin", elementId: "faker", subElementId: "flame", hp: 175, atk: 34, spd: 34, form: "humanoid", species: "mpshou", s1: ["パイロキネシス", 245, "flame"], d1: "発火能力の炎で敵1体を遠距離から焼く。", s2: ["瞬間移動の一撃", 235, "faker"], d2: "瞬間移動で背後に回り込み、敵1体を打つ。" },
  { name: "島崎亮", aliases: ["島崎亮", "しまざきりょう", "島崎", "Ryou Shimazaki", "Shimazaki"], epithet: "爪の超5人衆・心眼", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 170, atk: 33, spd: 35, form: "humanoid", species: "mpshimazaki", s1: ["テレポート暗撃", 250, "dark"], d1: "テレポートで死角に回り込み、敵1体を暗撃する。", s2: ["心眼の威圧", 150, "dark"], d2: "心眼の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "峯岸松雄", aliases: ["峯岸松雄", "みねぎしとしき", "峯岸", "Toshiki Minegishi", "Minegishi", "峯岸稔樹", "峯岸棯樹"], epithet: "爪の超5人衆・植物使い", classId: "mage", elementId: "earth", subElementId: "faker", hp: 165, atk: 31, spd: 24, form: "humanoid", species: "mpminegishi", s1: ["植物の鞭", 240, "earth"], d1: "操る植物の鞭で敵1体を打ち据える。", s2: ["蔦の絡みつき", 150, "earth"], d2: "蔦を敵1体へ遠距離から絡みつかせる。中確率で麻痺状態にする。" },
  { name: "柴田裕", aliases: ["柴田裕", "しばたひろし", "柴田", "Hiroshi Shibata", "Shibata", "柴田清", "柴田宏", "しばたきよし"], epithet: "爪の超5人衆・筋肉", classId: "knight", elementId: "battle", subElementId: "faker", hp: 190, atk: 35, spd: 23, form: "humanoid", species: "mpshibata", s1: ["筋肉超能力の拳", 265, "battle"], d1: "超能力で強化した筋肉の拳で敵1体を殴る。", s2: ["マッスルの衝撃", 105, "battle"], d2: "マッスルの衝撃波で敵全体を攻撃する。" },
  { name: "羽鳥（モブサイコ100）", aliases: ["羽鳥（モブサイコ100）", "羽鳥", "はとり", "Hatori", "Hatori (Mob Psycho 100)", "羽鳥希", "はとりのぞむ", "ハトリノゾム"], epithet: "爪の超5人衆・機械使い", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 155, atk: 30, spd: 28, form: "humanoid", species: "mphatori", s1: ["テクノパシーの電撃", 235, "thunder"], d1: "機械を操る電撃で敵1体を遠距離から撃つ。", s2: ["機械の暴走", 105, "thunder"], d2: "暴走させた機械の群れで敵全体を遠距離から攻撃する。" },
  { name: "最上啓示", aliases: ["最上啓示", "もがみけいじ", "最上", "Keiji Mogami", "Mogami"], epithet: "最強の悪霊", classId: "mage", elementId: "horror", subElementId: "dark", hp: 195, atk: 37, spd: 27, form: "ghost", species: "mpmogami", s1: ["悪霊王の怨念", 270, "horror"], d1: "悪霊王の凄まじい怨念で敵1体を打ち据える。", s2: ["精神世界の支配", 110, "horror"], d2: "精神世界の支配力で敵全体を遠距離から攻撃する。" },
  { name: "浅桐みのり", aliases: ["浅桐みのり", "あさぎりみのり", "みのり", "Minori Asagiri", "Minori"], epithet: "浅桐家のお嬢様", classId: "mage", elementId: "horror", subElementId: "lovely", hp: 145, atk: 28, spd: 25, form: "humanoid", species: "mpminori", s1: ["憑依の爪", 230, "horror"], d1: "憑依された力の爪で敵1体を切り裂く。", s2: ["お嬢様の癒し", 150, "light"], d2: "お嬢様の穏やかな心で味方1人のHPを回復する。" },
  { name: "浅桐正志", aliases: ["浅桐正志", "あさぎりまさし", "浅桐", "Masashi Asagiri", "Asagiri"], epithet: "浅桐家の当主", classId: "knight", elementId: "normal", subElementId: "metal", hp: 165, atk: 29, spd: 22, form: "humanoid", species: "mpmasashi", s1: ["財力の鉄槌", 245, "metal"], d1: "莫大な財力そのものの一撃で敵1体を打ち据える。", s2: ["雇われ除霊師の号令", 100, "normal"], d2: "雇った除霊師たちの号令で敵全体を攻撃する。" },
  { name: "郷田武蔵", aliases: ["郷田武蔵", "ごうだむさし", "郷田", "Musashi Gouda", "Gouda"], epithet: "肉体改造部部長", classId: "hero", elementId: "battle", subElementId: "normal", hp: 190, atk: 34, spd: 25, form: "humanoid", species: "mpgouda", s1: ["肉体改造部の拳", 260, "battle"], d1: "鍛え抜いた肉体の拳で敵1体を殴る。", s2: ["筋肉の癒し", 155, "light"], d2: "プロテインと気合で味方1人のHPを回復する。" },
  { name: "竹中桃蔵", aliases: ["竹中桃蔵", "たけなかももぞう", "竹中", "Momozou Takenaka", "Takenaka"], epithet: "覚醒ラボのテレパス", classId: "mage", elementId: "faker", subElementId: "wind", hp: 150, atk: 28, spd: 29, form: "humanoid", species: "mptakenaka", s1: ["テレパスの暴露", 150, "faker"], d1: "読み取った心の秘密を暴露し、敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["心読みの連携", 220, "faker"], d2: "心を読んだ完璧な連携で敵1体を打つ。" },
  { name: "朝日豪", aliases: ["朝日豪", "あさひごう", "朝日", "Gou Asahi", "Asahi"], epithet: "覚醒ラボの発火能力者", classId: "mage", elementId: "flame", subElementId: "faker", hp: 160, atk: 31, spd: 27, form: "humanoid", species: "mpasahi", s1: ["発火能力の炎", 245, "flame"], d1: "発火能力の炎で敵1体を遠距離から焼く。", s2: ["炎の渦", 105, "flame"], d2: "炎の渦で敵全体を遠距離から焼く。" },
  { name: "遺志黒", aliases: ["遺志黒", "いしぐろ", "Ishiguro"], epithet: "爪・第7支部長", classId: "mage", elementId: "dark", subElementId: "faker", hp: 170, atk: 32, spd: 26, form: "humanoid", species: "mpishiguro", s1: ["第7支部の闇", 250, "dark"], d1: "第7支部長の闇の超能力で敵1体を打ち据える。", s2: ["傷跡の威圧", 150, "dark"], d2: "顔の傷跡の威圧で敵1体を遠距離から怯えさせる。中確率で恐怖状態にする。" },
  { name: "松尾", aliases: ["松尾", "まつお", "Matsuo", "松尾（モブサイコ100）"], epithet: "式神使いの除霊師", classId: "priest", elementId: "horror", subElementId: "light", hp: 155, atk: 28, spd: 24, form: "humanoid", species: "mpmatsuo", s1: ["除霊の札", 235, "light"], d1: "除霊の札を敵1体へ遠距離から放つ。", s2: ["式神の癒し", 160, "light"], d2: "式神の力で味方1人のHPを回復する。" },
  { name: "宮川", aliases: ["宮川", "みやがわ", "Miyagawa", "宮川（モブサイコ100）"], epithet: "爪・第7支部の人形使い", classId: "mage", elementId: "flame", subElementId: "horror", hp: 160, atk: 30, spd: 25, form: "humanoid", species: "mpmiyagawa", s1: ["人形の炎", 240, "flame"], d1: "操り人形の炎で敵1体を焼く。", s2: ["呪いの人形", 150, "horror"], d2: "呪いの人形で敵1体を遠距離から惑わす。中確率で毒状態にする。" },
  { name: "寺田", aliases: ["寺田", "てらだ", "Terada", "寺田（モブサイコ100）"], epithet: "爪・第7支部の空圧使い", classId: "mage", elementId: "wind", subElementId: "dark", hp: 155, atk: 29, spd: 28, form: "humanoid", species: "mpterada", s1: ["空圧の刃", 235, "wind"], d1: "圧縮空気の刃で敵1体を遠距離から斬る。", s2: ["第7支部の連携", 100, "wind"], d2: "第7支部の連携で敵全体を遠距離から攻撃する。" },
  { name: "筒井（モブサイコ100）", aliases: ["筒井（モブサイコ100）", "Tsutsui (Mob Psycho 100)", "つつい（モブサイコ100）"], epithet: "爪・第7支部の金属使い", classId: "mage", elementId: "metal", subElementId: "faker", hp: 155, atk: 29, spd: 26, form: "humanoid", species: "mptsutsui", s1: ["金属操作の刃", 240, "metal"], d1: "操る金属の刃で敵1体を遠距離から斬る。", s2: ["鉄の拘束", 150, "metal"], d2: "鉄の拘束で敵1体を遠距離から縛る。中確率で麻痺状態にする。" },
  { name: "村木", aliases: ["村木", "むらき", "Muraki", "村木（モブサイコ100）"], epithet: "爪・第7支部の氷使い", classId: "mage", elementId: "ice", subElementId: "dark", hp: 150, atk: 28, spd: 25, form: "humanoid", species: "mpmuraki", s1: ["氷結の爪", 230, "ice"], d1: "凍てつく爪で敵1体を切り裂く。", s2: ["吹雪の幻影", 150, "ice"], d2: "吹雪の幻影で敵1体を遠距離から惑わす。中確率で幻状態にする。" },
  { name: "エミ", aliases: ["エミ", "えみ", "Emi", "エミ（モブサイコ100）"], epithet: "文芸部の少女", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 135, atk: 25, spd: 29, form: "humanoid", species: "mpemi", s1: ["小説の世界", 150, "lovely"], d1: "自作小説の世界に引き込み、敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["勇気のタックル", 215, "lovely"], d2: "勇気を振り絞ったタックルで敵1体に体当たりする。" },
  { name: "猿田尻彦", aliases: ["猿田尻彦", "さるたしりひこ", "猿田", "Shirihiko Saruta", "Saruta"], epithet: "脳感電波部の部員", classId: "ranger", elementId: "normal", subElementId: "battle", hp: 145, atk: 27, spd: 30, form: "humanoid", species: "mpsaruta", s1: ["テレパシー受信", 150, "normal"], d1: "テレパシー受信の雑念で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["尻彦の突撃", 220, "battle"], d2: "勢いだけの突撃で敵1体に体当たりする。" },
  { name: "星野武史", aliases: ["星野武史", "ほしのたけし", "星野", "Takeshi Hoshino", "Hoshino"], epithet: "覚醒ラボの双子の兄", classId: "mage", elementId: "faker", subElementId: "thunder", hp: 150, atk: 28, spd: 28, form: "humanoid", species: "mphoshino", s1: ["双子のテレパシー", 235, "faker"], d1: "双子のテレパシーの念波で敵1体を遠距離から打つ。", s2: ["念力の吸収", 190, "faker"], d2: "念力で敵1体を攻め、与えたダメージの半分を吸収する。" },
  { name: "犬川", aliases: ["犬川", "いぬかわ", "Inukawa", "犬川（モブサイコ100）"], epithet: "脳感電波部の部員", classId: "ranger", elementId: "normal", subElementId: "wind", hp: 145, atk: 27, spd: 31, form: "humanoid", species: "mpinukawa", s1: ["犬のような嗅覚", 150, "normal"], d1: "犬のような嗅覚で敵1体を遠距離から惑わす。中確率で幻状態にする。", s2: ["猛ダッシュの噛みつき", 225, "battle"], d2: "猛ダッシュで敵1体に噛みつく。" },
  { name: "白Tポイズン", aliases: ["白Tポイズン", "しろてぃーぽいずん", "White T Poison", "白T"], epithet: "黒酢中の都市伝説", classId: "hero", elementId: "battle", subElementId: "dark", hp: 180, atk: 33, spd: 29, form: "humanoid", species: "mpshirot", s1: ["伝説の鉄拳", 255, "battle"], d1: "都市伝説と恐れられる鉄拳で敵1体を殴る。", s2: ["白Tの衝撃", 105, "battle"], d2: "白Tの衝撃波で敵全体を攻撃する。" }
];
export var MP_SPLR_NAMES = new Set(["影山茂夫", "鈴木統一郎", "最上啓示"]);
export function generateMPBatchCard(name) {
  const def = MP_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return MP_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of MP_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
