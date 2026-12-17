// @ts-nocheck
// 作品別DEFSテーブル（続き）
// カードデータ（作品別ファイル。旧 generate.ts L83979-L84965）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import { CLEFABLE_NAMES } from "./pokemon-22";
import { SCYTHER_NAMES } from "./pokemon-23";
import { ALIAS_CANONICAL } from "./alias-register";
import { FF_PALETTES } from "./series-defs";
import { POKEHUMAN_DEFS } from "./series-defs-8";

export function generatePokeHumanBatchCard(name) {
  const def = POKEHUMAN_DEFS.find((d) => d.name === name);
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
for (const def of POKEHUMAN_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SMT_DEFS = [
  // ジョーカー (fixed SSR, player spec 2026-12-17):
  // 心の怪盗団。リーダー, ダークネス・フェイカー, HP980
  // (pinned), こうげき43, すばやさ48. ワイルド: element
  // becomes the skill's element on attack, +20% damage into
  // a weakness (battle.tsx). エイガオン 260遠単 呪い30%;
  // 総攻撃（そうこうげき）140近全 CT2 すくみ30%
  // (game.ts species-keyed CT/range/scope, battle.tsx
  // riders). Art embedded-art/smtjoker-art.webp.
  { name: "ジョーカー", aliases: ["ジョーカー", "Joker", "雨宮蓮", "あまみやれん", "ペルソナ5のジョーカー"], epithet: "心の怪盗団。リーダー", classId: "hero", elementId: "dark", subElementId: "faker", hp: 980, atk: 43, spd: 48, form: "humanoid", species: "smtjoker", s1: ["エイガオン", 260, "dark"], d1: "アルセーヌの呪怨の力を遠距離から相手1体に放つ。命中した相手に30%の確率で呪いを付与する。", s2: ["総攻撃", 140, "battle"], d2: "仲間と連携して近距離から相手全員に一斉攻撃を仕掛ける。命中した相手に30%の確率ですくみを付与する。使った後は2ターン使えない。", ab: ["ワイルド", "攻撃する時、自身の属性がそのわざの属性に変わる。相手の弱点を突いた時、与ダメが20%アップする。"] },
  { name: "鳴上悠", aliases: ["鳴上悠", "Yu Narukami", "ペルソナ4の鳴上悠"], epithet: "自称特別捜査隊のリーダー", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 188, atk: 37, spd: 31, form: "humanoid", species: "smtnarukami", s1: ["イザナギのジオダイン", 270, "thunder"], d1: "イザナギのジオダインで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["稲羽の絆", 105, "thunder"], d2: "稲羽の絆で敵全体を包む。命中すると中確率で敵を麻痺状態にする。", ab: ["仲間との絆", "自分以外の味方が場にいる間、自分の技の威力が1.2倍になる。"] },
  { name: "結城理", aliases: ["結城理", "結城 理", "ゆうきまこと", "ユウキマコト", "Makoto Yuki", "ペルソナ3の結城理"], epithet: "ワイルドのペルソナ使い", classId: "hero", elementId: "psycho", subElementId: null, hp: 293, atk: 45, spd: 42, form: "humanoid", species: "smtyuki", s1: ["アギダイン", 240, "flame"], d1: "オルフェウスを召喚し、強力な炎で攻撃する。", s2: ["マハエイガオン", 140, "dark"], d2: "タナトスを召喚し、敵全体を強力な闇で包み込む。", ab: ["ワイルドカード", "自分のターン開始時、オルフェウスまたはタナトスを選択する。オルフェウス選択中はファイア属性のわざの威力が1.2倍、タナトス選択中はダークネス属性のわざの威力が1.2倍になる。"] }
];
export function generateSmtBatchCard(name) {
  const def = SMT_DEFS.find((d) => d.name === name);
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
for (const def of SMT_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SMT2_DEFS = [
  { name: "モルガナ", aliases: ["モルガナ", "Morgana", "ペルソナ5のモルガナ"], epithet: "心の怪盗団の先導役", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 186, atk: 36, spd: 35, form: "humanoid", species: "smtmorgana", s1: ["ゾロのガルーラ", 270, "wind"], d1: "ゾロのガルーラで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ゾロのマハガルーラ", 105, "wind"], d2: "ゾロのマハガルーラで敵全体を包む。命中すると中確率で敵を混乱状態にする。", ab: ["怪盗団の先導", "自分の技が命中したとき、20%の確率で味方全員のすばやさ段階が1上がる。"] },
  { name: "坂本竜司", aliases: ["坂本竜司", "Ryuji Sakamoto", "ペルソナ5の坂本竜司"], epithet: "心の怪盗団の特攻隊長", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "smtryuji", s1: ["キャプテン・キッドのジオダイン", 270, "thunder"], d1: "キャプテン・キッドのジオダインで敵1体を遠くから打つ。命中した敵のこうげき段階を1下げる。", s2: ["キャプテン・キッドのマハジオダイン", 105, "thunder"], d2: "キャプテン・キッドのマハジオダインで敵全体を包む。命中すると中確率で敵を麻痺状態にする。", ab: ["スカルの反骨", "攻撃を受けたとき、30%の確率で攻撃者に50のダメージを与える。"] },
  { name: "高巻杏", aliases: ["高巻杏", "Ann Takamaki", "ペルソナ5の高巻杏"], epithet: "心の怪盗団の紅一点", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 182, atk: 37, spd: 30, form: "humanoid", species: "smtann", s1: ["カルメンのアギダイン", 270, "flame"], d1: "カルメンのアギダインで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["カルメンのマハラギダイン", 105, "flame"], d2: "カルメンのマハラギダインで敵全体を包む。命中すると中確率で敵をやけど状態にする。", ab: ["カルメンの誘惑", "自分の技が命中したとき、20%の確率で敵のこうげき段階を1下げる。"] },
  { name: "喜多川祐介", aliases: ["喜多川祐介", "Yusuke Kitagawa", "ペルソナ5の喜多川祐介"], epithet: "美に生きる天才画家", classId: "hero", elementId: "ice", subElementId: "battle", hp: 184, atk: 38, spd: 32, form: "humanoid", species: "smtyusuke", s1: ["ゴエモンのブフダイン", 270, "ice"], d1: "ゴエモンのブフダインで敵1体を遠くから打つ。命中した敵のこうげき段階を1下げる。", s2: ["ゴエモンのマハブフダイン", 105, "ice"], d2: "ゴエモンのマハブフダインで敵全体を包む。命中すると中確率で敵を凍結状態にする。", ab: ["フォックスの美学", "自分の技で敵を倒したとき、敵全体のすばやさ段階が1下がる。"] },
  { name: "新島真", aliases: ["新島真", "Makoto Niijima", "ペルソナ5の新島真"], epithet: "心の怪盗団の生徒会長", classId: "hero", elementId: "battle", subElementId: "flame", hp: 188, atk: 37, spd: 29, form: "humanoid", species: "smtmakoto", s1: ["ヨハンナのフレイ", 270, "flame"], d1: "ヨハンナのフレイで核熱の力を敵1体に遠くから叩き込む。命中した敵のこうげき段階を1下げる。", s2: ["ヨハンナのマハフレイ", 105, "flame"], d2: "ヨハンナのマハフレイで敵全体を包む。命中すると中確率で敵を混乱状態にする。", ab: ["クイーンの采配", "自分が場にいる間、味方全員のぼうぎょが上がって受けるダメージが10%減る。"] },
  { name: "佐倉双葉", aliases: ["佐倉双葉", "Futaba Sakura", "ペルソナ5の佐倉双葉"], epithet: "心の怪盗団の天才ナビ", classId: "hero", elementId: "dark", subElementId: "faker", hp: 180, atk: 33, spd: 36, form: "humanoid", species: "smtfutaba", s1: ["ネクロノミコンのサイコキネシス", 270, "dark"], d1: "ネクロノミコンのサイコキネシスで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ネクロノミコンの呪いの波動", 105, "dark"], d2: "ネクロノミコンの呪いの波動で敵全体を包む。命中すると中確率で敵を呪い状態にする。", ab: ["ナビの解析", "毎ターン開始時、最もHPの低い敵1体のこうげき段階を1下げる。"] },
  { name: "奥村春", aliases: ["奥村春", "Haru Okumura", "ペルソナ5の奥村春"], epithet: "心の怪盗団の社長令嬢", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 184, atk: 35, spd: 28, form: "humanoid", species: "smtharu", s1: ["ミラディのサイコウェーブ", 270, "lovely"], d1: "ミラディのサイコウェーブで敵1体を遠くから打つ。命中した敵のこうげき段階を1下げる。", s2: ["ミラディの園芸の香り", 105, "lovely"], d2: "ミラディの園芸の香りで敵全体を包む。命中すると中確率で敵をねむけ状態にする。", ab: ["春の園芸", "攻撃を受けたとき、25%の確率で攻撃者を混乱状態にする。"] },
  { name: "明智吾郎", aliases: ["明智吾郎", "Goro Akechi", "ペルソナ5の明智吾郎"], epithet: "正義の仮面の名探偵", classId: "hero", elementId: "dark", subElementId: "battle", hp: 186, atk: 39, spd: 33, form: "humanoid", species: "smtakechi", s1: ["ロビンフッドのエイガオン", 270, "dark"], d1: "ロビンフッドのエイガオンで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ロビンフッドのマハエイガオン", 105, "dark"], d2: "ロビンフッドのマハエイガオンで敵全体を包む。命中すると中確率で敵を混乱状態にする。", ab: ["クロウの執念", "自分の技で敵を倒したとき、自分のこうげき段階が1上がる。"] },
  { name: "花村陽介", aliases: ["花村陽介", "Yosuke Hanamura", "ペルソナ4の花村陽介"], epithet: "自称特別捜査隊の参謀", classId: "hero", elementId: "wind", subElementId: "battle", hp: 186, atk: 36, spd: 34, form: "humanoid", species: "smtyosuke", s1: ["ジライヤのガルーラ", 270, "wind"], d1: "ジライヤのガルーラで敵1体を遠くから打つ。命中した敵のこうげき段階を1下げる。", s2: ["ジライヤのマハガルーラ", 105, "wind"], d2: "ジライヤのマハガルーラで敵全体を包む。命中すると中確率で敵を麻痺状態にする。", ab: ["陽介の勢い", "自分の技が命中したとき、25%の確率で自分のこうげき段階が1上がる。"] },
  { name: "里中千枝", aliases: ["里中千枝", "Chie Satonaka", "ペルソナ4の里中千枝"], epithet: "カンフー映画を愛する元気娘", classId: "hero", elementId: "ice", subElementId: "battle", hp: 188, atk: 38, spd: 31, form: "humanoid", species: "smtchie", s1: ["トモエのブフダイン", 270, "ice"], d1: "トモエのブフダインで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["トモエのマハブフダイン", 105, "ice"], d2: "トモエのマハブフダインで敵全体を包む。命中すると中確率で敵を凍結状態にする。", ab: ["トモエの闘志", "すばやさ段階が下がっている敵への自分の技の威力が1.3倍になる。"] },
  { name: "天城雪子", aliases: ["天城雪子", "Yukiko Amagi", "ペルソナ4の天城雪子"], epithet: "天城屋旅館の跡取り娘", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 182, atk: 34, spd: 27, form: "humanoid", species: "smtyukiko", s1: ["コノハナサクヤヒメのアギダイン", 270, "flame"], d1: "コノハナサクヤヒメのアギダインで敵1体を遠くから打つ。命中した敵のこうげき段階を1下げる。", s2: ["コノハナサクヤヒメのマハラギダイン", 105, "flame"], d2: "コノハナサクヤヒメのマハラギダインで敵全体を包む。命中すると中確率で敵をやけど状態にする。", ab: ["雪子の笑顔", "毎ターン開始時、15%の確率で味方全員のこうげき段階が1上がる。"] },
  { name: "白鐘直斗", aliases: ["白鐘直斗", "Naoto Shirogane", "ペルソナ4の白鐘直斗"], epithet: "若き探偵王子", classId: "hero", elementId: "dark", subElementId: "faker", hp: 180, atk: 35, spd: 35, form: "humanoid", species: "smtnaoto", s1: ["スクナヒコナのメギドラオン", 270, "dark"], d1: "スクナヒコナのメギドラオンで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["スクナヒコナのマハンマオン", 105, "dark"], d2: "スクナヒコナのマハンマオンで敵全体を包む。命中すると中確率で敵を封印状態にする。", ab: ["探偵王子の推理", "状態異常の敵への自分の技の威力が1.5倍になる。"] },
  { name: "岳羽ゆかり", aliases: ["岳羽ゆかり", "Yukari Takeba", "ペルソナ3の岳羽ゆかり"], epithet: "弓道部のエース", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 184, atk: 35, spd: 33, form: "humanoid", species: "smtyukari", s1: ["イオのガルーラ", 270, "wind"], d1: "イオのガルーラで敵1体を遠くから打つ。命中した敵のこうげき段階を1下げる。", s2: ["イオのマハガルーラ", 105, "wind"], d2: "イオのマハガルーラで敵全体を包む。命中すると中確率で敵を麻痺状態にする。", ab: ["イオの弓", "自分の技が命中したとき、20%の確率で敵を幻状態にする。"] },
  { name: "伊織順平", aliases: ["伊織順平", "Junpei Iori", "ペルソナ3の伊織順平"], epithet: "S.E.E.S.のムードメーカー", classId: "hero", elementId: "flame", subElementId: "battle", hp: 186, atk: 37, spd: 30, form: "humanoid", species: "smtjunpei", s1: ["ヘルメスのアギダイン", 270, "flame"], d1: "ヘルメスのアギダインで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ヘルメスのマハラギダイン", 105, "flame"], d2: "ヘルメスのマハラギダインで敵全体を包む。命中すると中確率で敵を毒状態にする。", ab: ["順平の勢い", "自分のすばやさ段階が上がっている間、自分の技の威力が1.2倍になる。"] },
  { name: "桐条美鶴", aliases: ["桐条美鶴", "Mitsuru Kirijo", "ペルソナ3の桐条美鶴"], epithet: "桐条グループの社長令嬢", classId: "hero", elementId: "ice", subElementId: "battle", hp: 188, atk: 36, spd: 26, form: "humanoid", species: "smtmitsuru", s1: ["ペンテシレアのブフダイン", 270, "ice"], d1: "ペンテシレアのブフダインで敵1体を遠くから打つ。命中した敵のこうげき段階を1下げる。", s2: ["ペンテシレアのマハブフダイン", 105, "ice"], d2: "ペンテシレアのマハブフダインで敵全体を包む。命中すると中確率で敵を幻状態にする。", ab: ["ペンテシレアの威厳", "敵のこうげき段階が上がっている間、ぼうぎょが上がって受けるダメージが30%減る。"] },
  { name: "真田明彦", aliases: ["真田明彦", "Akihiko Sanada", "ペルソナ3の真田明彦"], epithet: "ボクシング部の主将", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 188, atk: 39, spd: 29, form: "humanoid", species: "smtakihiko", s1: ["ポリデュークスのジオダイン", 270, "thunder"], d1: "ポリデュークスのジオダインで敵1体を遠くから打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ポリデュークスのマハジオダイン", 105, "thunder"], d2: "ポリデュークスのマハジオダインで敵全体を包む。命中すると中確率で敵を恐怖状態にする。", ab: ["明彦の闘魂", "自分の技で敵を倒したとき、味方全員のこうげき段階が1上がる。"] }
];
export function generateSmtBatchCard2(name) {
  const def = SMT2_DEFS.find((d) => d.name === name);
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
for (const def of SMT2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SMT3_DEFS = [
  { name: "アイギス", aliases: ["アイギス", "Aigis", "ペルソナ3のアイギス"], epithet: "対シャドウ特別制圧兵装七式", classId: "hero", elementId: "light", subElementId: "battle", hp: 186, atk: 36, spd: 33, form: "humanoid", species: "smtaigis", s1: ["パラディオンのハマオン", 270, "light"], d1: "パラディオンのハマオンで敵1体を光で貫く。命中した敵のすばやさ段階を1下げる。", s2: ["パラディオンのマハンマオン", 105, "light"], d2: "パラディオンのマハンマオンで敵全体を光で包む。命中すると中確率で敵を封印状態にする。", ab: ["機械仕掛けの心", "自分の技が命中したとき、20%の確率で味方全員のHPを10回復する。"] },
  { name: "荒垣真次郎", aliases: ["荒垣真次郎", "Shinjiro Aragaki", "ペルソナ3の荒垣真次郎"], epithet: "S.E.E.S.の創設メンバー", classId: "hero", elementId: "battle", subElementId: "earth", hp: 188, atk: 39, spd: 26, form: "humanoid", species: "smtshinjiro", s1: ["カストールのデスバウンド", 270, "battle"], d1: "カストールのデスバウンドで敵1体を薙ぎ払う。命中した敵のこうげき段階を1下げる。", s2: ["カストールの大地の咆哮", 105, "battle"], d2: "カストールの大地の咆哮で敵全体を震わせる。命中すると中確率で敵を恐怖状態にする。", ab: ["真次郎の覚悟", "毎ターン開始時、自分のこうげき段階が1上がる代わりに自分のHPを10失う（HPは1未満にならない）。"] },
  { name: "山岸風花", aliases: ["山岸風花", "Fuuka Yamagishi", "ペルソナ3の山岸風花"], epithet: "S.E.E.S.のナビゲーター", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 182, atk: 33, spd: 35, form: "humanoid", species: "smtfuuka", s1: ["ルキアのガルーラ", 270, "wind"], d1: "ルキアのガルーラで敵1体を風で切り裂く。命中した敵のすばやさ段階を1下げる。", s2: ["ルキアのマハガルーラ", 105, "wind"], d2: "ルキアのマハガルーラで敵全体を風で包む。命中すると中確率で敵を麻痺状態にする。", ab: ["風花の索敵", "自分の技が命中したとき、20%の確率で最もすばやさの高い敵1体のすばやさ段階を1下げる。"] },
  { name: "天田乾", aliases: ["天田乾", "Ken Amada", "ペルソナ3の天田乾"], epithet: "S.E.E.S.最年少の復讐者", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 184, atk: 37, spd: 30, form: "humanoid", species: "smtken", s1: ["ネメシスのジオダイン", 270, "thunder"], d1: "ネメシスのジオダインで敵1体に雷を落とす。命中した敵のこうげき段階を1下げる。", s2: ["ネメシスのマハジオダイン", 105, "thunder"], d2: "ネメシスのマハジオダインで敵全体に雷を落とす。命中すると中確率で敵を毒状態にする。", ab: ["乾の復讐", "味方が倒れたとき、敵全体のこうげき段階が1下がる。"] },
  { name: "コロマル", aliases: ["コロマル", "Koromaru", "ペルソナ3のコロマル"], epithet: "S.E.E.S.の忠犬", classId: "hero", elementId: "dark", subElementId: "flame", hp: 184, atk: 36, spd: 35, form: "beast", species: "smtkoromaru", s1: ["ケルベロスのエイガオン", 270, "dark"], d1: "ケルベロスの闇の炎で敵1体を遠距離から焼く。", s2: ["ケルベロスのマハエイガオン", 105, "dark"], d2: "ケルベロスの闇の炎で敵全体を遠距離から包む。", ab: ["ケルベロスの牙", "自分の技が命中したとき、20%の確率で敵をやけど状態にする。"] },
  { name: "望月綾時", aliases: ["望月綾時", "Ryoji Mochizuki", "ペルソナ3の望月綾時"], epithet: "13番目のシャドウ「デス」", classId: "hero", elementId: "dark", subElementId: "battle", hp: 186, atk: 38, spd: 32, form: "humanoid", species: "smtryoji", s1: ["アヌビスのエイガオン", 270, "dark"], d1: "アヌビスのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["アヌビスのマハエイガオン", 105, "dark"], d2: "アヌビスのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を呪い状態にする。", ab: ["デスの宣告", "毎ターン開始時、15%の確率で最もHPの低い敵1体を呪い状態にする。"] },
  { name: "足立透", aliases: ["足立透", "Tohru Adachi", "ペルソナ4の足立透"], epithet: "稲羽の裏切り刑事", classId: "hero", elementId: "dark", subElementId: "thunder", hp: 188, atk: 39, spd: 31, form: "humanoid", species: "smtadachi", s1: ["マガツイザナギのエイガオン", 270, "dark"], d1: "マガツイザナギのエイガオンで敵1体を闇で貫く。命中した敵のすばやさ段階を1下げる。", s2: ["マガツイザナギのマハエイガオン", 105, "dark"], d2: "マガツイザナギのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を混乱状態にする。", ab: ["足立の嘲笑", "攻撃を受けたとき、25%の確率で攻撃者のこうげき段階を1下げる。"] },
  { name: "久慈川りせ", aliases: ["久慈川りせ", "Rise Kujikawa", "ペルソナ4の久慈川りせ"], epithet: "人気アイドル「リセッチ」", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 182, atk: 34, spd: 34, form: "humanoid", species: "smtrise", s1: ["ヒミコのメギドラオン", 270, "lovely"], d1: "ヒミコのメギドラオンで敵1体を光の奔流で打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ヒミコのマハンマオン", 105, "lovely"], d2: "ヒミコのマハンマオンで敵全体を光で包む。命中すると中確率で敵を幻状態にする。", ab: ["リセッチの声援", "毎ターン開始時、最もHPの低い味方1体のHPを20回復する。"] },
  { name: "巽完二", aliases: ["巽完二", "Kanji Tatsumi", "ペルソナ4の巽完二"], epithet: "染物屋の一人息子の不良", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 188, atk: 39, spd: 27, form: "humanoid", species: "smtkanji", s1: ["タケミカヅチのジオダイン", 270, "thunder"], d1: "タケミカヅチのジオダインで敵1体に雷を落とす。命中した敵のこうげき段階を1下げる。", s2: ["タケミカヅチのマハジオダイン", 105, "thunder"], d2: "タケミカヅチのマハジオダインで敵全体に雷を落とす。命中すると中確率で敵を麻痺状態にする。", ab: ["完二の根性", "自分のHPが1/3以下になると、ぼうぎょが上がって受けるダメージが30%減る。"] },
  { name: "ペルソナ4のクマ", aliases: ["ペルソナ4のクマ", "Teddie", "クマ（ペルソナ4）"], epithet: "テレビの中の住人", classId: "hero", elementId: "ice", subElementId: "lovely", hp: 184, atk: 35, spd: 33, form: "humanoid", species: "smtkuma", s1: ["キントキドウジのブフダイン", 270, "ice"], d1: "キントキドウジのブフダインで敵1体を凍らせる。命中した敵のすばやさ段階を1下げる。", s2: ["キントキドウジのマハブフダイン", 105, "ice"], d2: "キントキドウジのマハブフダインで敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["クマのどや顔", "自分の技が命中したとき、20%の確率で敵全体のすばやさ段階が1下がる。"] },
  { name: "堂島菜々子", aliases: ["堂島菜々子", "Nanako Dojima", "ペルソナ4の堂島菜々子"], epithet: "堂島家の小さな主婦", classId: "hero", elementId: "light", subElementId: "lovely", hp: 180, atk: 33, spd: 36, form: "humanoid", species: "smtnanako", s1: ["スラオシャのハマオン", 270, "light"], d1: "スラオシャのハマオンで敵1体を光で貫く。命中した敵のこうげき段階を1下げる。", s2: ["スラオシャのマハンマオン", 105, "light"], d2: "スラオシャのマハンマオンで敵全体を光で包む。命中すると中確率で敵をねむけ状態にする。", ab: ["菜々子のお手伝い", "毎ターン開始時、最もHPの低い味方1体の状態異常を治す。"] },
  { name: "吉沢かすみ", aliases: ["吉沢かすみ", "Kasumi Yoshizawa", "ペルソナ5の吉沢かすみ"], epithet: "怪盗団の「ヴァイオレット」", classId: "hero", elementId: "light", subElementId: "wind", hp: 184, atk: 37, spd: 35, form: "humanoid", species: "smtkasumi", s1: ["サンドリヨンのハマオン", 270, "light"], d1: "サンドリヨンのハマオンで敵1体を光で貫く。命中した敵のすばやさ段階を1下げる。", s2: ["サンドリヨンのマハンマオン", 105, "light"], d2: "サンドリヨンのマハンマオンで敵全体を光で包む。命中すると中確率で敵を混乱状態にする。", ab: ["ヴァイオレットの舞", "自分の技で敵を倒したとき、自分のすばやさ段階が1上がる。"] },
  { name: "丸喜拓人", aliases: ["丸喜拓人", "Takuto Maruki", "ペルソナ5の丸喜拓人"], epithet: "秀尽学園のスクールカウンセラー", classId: "hero", elementId: "dark", subElementId: "faker", hp: 186, atk: 36, spd: 28, form: "humanoid", species: "smtmaruki", s1: ["アザトースのエイガオン", 270, "dark"], d1: "アザトースのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["アザトースのマハエイガオン", 105, "dark"], d2: "アザトースのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を恐怖状態にする。", ab: ["丸喜の現実改変", "毎ターン開始時、25%の確率でランダムな敵1体のこうげき段階とすばやさ段階を1ずつ下げる。"] },
  { name: "川上貞代", aliases: ["川上貞代", "Sadayo Kawakami", "ペルソナ5の川上貞代", "かわかみさだよ", "カワカミサダヨ", "かわかみ", "貞代"], epithet: "昼は教師、夜はメイド", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 182, atk: 34, spd: 29, form: "humanoid", species: "smtkawakami", s1: ["ミトラのアギダイン", 270, "flame"], d1: "ミトラのアギダインで敵1体を焼き尽くす。命中した敵のすばやさ段階を1下げる。", s2: ["ミトラのマハラギダイン", 105, "flame"], d2: "ミトラのマハラギダインで敵全体を焼き尽くす。命中すると中確率で敵をやけど状態にする。", ab: ["ベッキーの気配り", "攻撃を受けたとき、30%の確率で自分のHPを20回復する。"] },
  { name: "武見妙", aliases: ["武見妙", "Tae Takemi", "ペルソナ5の武見妙", "たけみたい", "タケミタイ", "たけみ"], epithet: "四軒茶屋の闇医者", classId: "hero", elementId: "dark", subElementId: "creepy", hp: 184, atk: 36, spd: 30, form: "humanoid", species: "smttakemi", s1: ["モートのエイガオン", 270, "dark"], d1: "モートのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["モートのマハエイガオン", 105, "dark"], d2: "モートのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を毒状態にする。", ab: ["武見の新薬", "自分の技が命中したとき、20%の確率で敵を毒状態にし、自分のHPを10回復する。"] },
  { name: "三島由輝", aliases: ["三島由輝", "Yuuki Mishima", "ペルソナ5の三島由輝", "みしまゆうき", "ミシマユウキ", "みしま"], epithet: "怪盗ファンサイトの管理人", classId: "hero", elementId: "dark", subElementId: "wind", hp: 182, atk: 35, spd: 32, form: "humanoid", species: "smtmishima", s1: ["ツクヨミのエイガオン", 270, "dark"], d1: "ツクヨミのエイガオンで敵1体を闇で貫く。命中した敵のすばやさ段階を1下げる。", s2: ["ツクヨミのマハエイガオン", 105, "dark"], d2: "ツクヨミのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を幻状態にする。", ab: ["三島の情報網", "毎ターン開始時、30%の確率でランダムな敵1体を混乱状態にする。"] },
  { name: "大宅一子", aliases: ["大宅一子", "Ichiko Ohya", "ペルソナ5の大宅一子", "おおやいちこ", "オオヤイチコ", "おおや"], epithet: "怪盗団を追う女記者", classId: "hero", elementId: "dark", subElementId: "lovely", hp: 184, atk: 35, spd: 31, form: "humanoid", species: "smtohya", s1: ["リリスのエイガオン", 270, "dark"], d1: "リリスのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["リリスのマハエイガオン", 105, "dark"], d2: "リリスのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を混乱状態にする。", ab: ["大宅の暴露", "自分の技が命中したとき、15%の確率で敵のこうげき段階とすばやさ段階を1ずつ下げる。"] }
];
export function generateSmtBatchCard3(name) {
  const def = SMT3_DEFS.find((d) => d.name === name);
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
for (const def of SMT3_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SMT4_DEFS = [
  { name: "幾月修司", aliases: ["幾月修司", "Shuji Ikutsuki", "ペルソナ3の幾月修司"], epithet: "月光館学園の理事長", classId: "hero", elementId: "dark", subElementId: "battle", hp: 186, atk: 36, spd: 30, form: "humanoid", species: "smtikutsuki", s1: ["オシリスのエイガオン", 270, "dark"], d1: "オシリスのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["オシリスのマハエイガオン", 105, "dark"], d2: "オシリスのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を呪い状態にする。", ab: ["月光の謀略", "毎ターン開始時、20%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "桐条武治", aliases: ["桐条武治", "Takeharu Kirijo", "ペルソナ3の桐条武治"], epithet: "桐条グループの総帥", classId: "hero", elementId: "thunder", subElementId: "light", hp: 188, atk: 38, spd: 28, form: "humanoid", species: "smttakeharu", s1: ["ゼウスのジオダイン", 270, "thunder"], d1: "ゼウスのジオダインで敵1体に雷を落とす。命中した敵のすばやさ段階を1下げる。", s2: ["ゼウスのマハジオダイン", 105, "thunder"], d2: "ゼウスのマハジオダインで敵全体に雷を落とす。命中すると中確率で敵を麻痺状態にする。", ab: ["桐条の威光", "自分が場にいる間、味方全体のぼうぎょが上がって受けるダメージが10%減る。"] },
  { name: "堂島遼太郎", aliases: ["堂島遼太郎", "Ryotaro Dojima", "ペルソナ4の堂島遼太郎"], epithet: "稲羽署の敏腕刑事", classId: "hero", elementId: "wind", subElementId: "battle", hp: 186, atk: 37, spd: 29, form: "humanoid", species: "smtryotaro", s1: ["スサノオのガルーラ", 270, "wind"], d1: "スサノオのガルーラで敵1体を風で切り裂く。命中した敵のこうげき段階を1下げる。", s2: ["スサノオのマハガルーラ", 105, "wind"], d2: "スサノオのマハガルーラで敵全体を風で包む。命中すると中確率で敵を混乱状態にする。", ab: ["堂島の追及", "自分の技が命中したとき、25%の確率で攻撃した敵のこうげき段階を1下げる。"] },
  { name: "小西早紀", aliases: ["小西早紀", "Saki Konishi", "ペルソナ4の小西早紀"], epithet: "陽介の憧れの先輩", classId: "hero", elementId: "light", subElementId: "lovely", hp: 182, atk: 33, spd: 35, form: "humanoid", species: "smtsaki", s1: ["アマテラスのハマオン", 270, "light"], d1: "アマテラスのハマオンで敵1体を光で貫く。命中した敵のすばやさ段階を1下げる。", s2: ["アマテラスのマハンマオン", 105, "light"], d2: "アマテラスのマハンマオンで敵全体を光で包む。命中すると中確率で敵を封印状態にする。", ab: ["早紀の声援", "味方が敵を倒したとき、自分のこうげき段階が1上がる。"] },
  { name: "久保美津雄", aliases: ["久保美津雄", "Mitsuo Kubo", "ペルソナ4の久保美津雄"], epithet: "モロキン殺しの模倣犯", classId: "hero", elementId: "creepy", subElementId: "faker", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "smtmitsuo", s1: ["ミミックのエイガオン", 270, "creepy"], d1: "ミミックのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["ミミックのマハエイガオン", 105, "creepy"], d2: "ミミックのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を恐怖状態にする。", ab: ["模倣犯の執念", "自分が倒れたとき、倒した敵のこうげき段階を2下げる。"] },
  { name: "佐倉惣治郎", aliases: ["佐倉惣治郎", "Sojiro Sakura", "ペルソナ5の佐倉惣治郎"], epithet: "純喫茶ルブランのマスター", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 184, atk: 35, spd: 27, form: "humanoid", species: "smtsojiro", s1: ["ヘスティアのアギダイン", 270, "flame"], d1: "ヘスティアのアギダインで敵1体を焼き尽くす。命中した敵のすばやさ段階を1下げる。", s2: ["ヘスティアのマハラギダイン", 105, "flame"], d2: "ヘスティアのマハラギダインで敵全体を焼き尽くす。命中すると中確率で敵をやけど状態にする。", ab: ["マスターの珈琲", "毎ターン開始時、自分のHPを15回復する。"] },
  { name: "奥村邦和", aliases: ["奥村邦和", "Kunikazu Okumura", "ペルソナ5の奥村邦和"], epithet: "オクムラフーズの社長", classId: "hero", elementId: "dark", subElementId: "earth", hp: 188, atk: 39, spd: 26, form: "humanoid", species: "smtkunikazu", s1: ["マモンのエイガオン", 270, "dark"], d1: "マモンのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["マモンのマハエイガオン", 105, "dark"], d2: "マモンのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を毒状態にする。", ab: ["社長の号令", "自分の技が命中したとき、20%の確率で味方全体のこうげき段階が1上がる。"] },
  { name: "新島冴", aliases: ["新島冴", "Sae Niijima", "ペルソナ5の新島冴"], epithet: "東京地検特捜部の検事", classId: "hero", elementId: "water", subElementId: "dark", hp: 184, atk: 36, spd: 31, form: "humanoid", species: "smtsae", s1: ["レヴィアタンのブフダイン", 270, "water"], d1: "レヴィアタンのブフダインで敵1体を凍らせる。命中した敵のすばやさ段階を1下げる。", s2: ["レヴィアタンのマハブフダイン", 105, "water"], d2: "レヴィアタンのマハブフダインで敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["検事の追及", "攻撃を受けたとき、30%の確率で攻撃者を封印状態にする。"] },
  { name: "葛葉ライドウ", aliases: ["葛葉ライドウ", "Raidou Kuzunoha", "デビルサマナーの葛葉ライドウ"], epithet: "帝都を守るデビルサマナー", classId: "hero", elementId: "battle", subElementId: "dark", hp: 188, atk: 39, spd: 36, form: "humanoid", species: "smtraidou", s1: ["ゴウトのデスバウンド", 270, "battle"], d1: "ゴウトのデスバウンドで敵1体を薙ぎ払う。命中した敵のこうげき段階を1下げる。", s2: ["ゴウトのマハジオダイン", 105, "battle"], d2: "ゴウトのマハジオダインで敵全体に雷を落とす。命中すると中確率で敵をねむけ状態にする。", ab: ["封魔管の封印", "自分の技が命中したとき、15%の確率で敵を封印状態にする。"] },
  { name: "デビルサマナーの鳴海", aliases: ["デビルサマナーの鳴海", "Shohei Narumi", "鳴海（デビルサマナー）"], epithet: "鳴海探偵社の所長", classId: "hero", elementId: "wind", subElementId: "light", hp: 182, atk: 34, spd: 32, form: "humanoid", species: "smtnarumi", s1: ["ヤタガラスのガルーラ", 270, "wind"], d1: "ヤタガラスのガルーラで敵1体を風で切り裂く。命中した敵のすばやさ段階を1下げる。", s2: ["ヤタガラスのマハガルーラ", 105, "wind"], d2: "ヤタガラスのマハガルーラで敵全体を風で包む。命中すると中確率で敵を幻状態にする。", ab: ["鳴海の推理", "毎ターン開始時、最もHPの低い敵1体のこうげき段階を1下げる。"] },
  { name: "大道寺伽耶", aliases: ["大道寺伽耶", "Kaya Daidoji", "デビルサマナーの大道寺伽耶"], epithet: "超力兵団に狙われた少女", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 180, atk: 33, spd: 34, form: "humanoid", species: "smtkaya", s1: ["アメノウズメのメギドラオン", 270, "lovely"], d1: "アメノウズメのメギドラオンで敵1体を光の奔流で打つ。命中した敵のこうげき段階を1下げる。", s2: ["アメノウズメのマハンマオン", 105, "lovely"], d2: "アメノウズメのマハンマオンで敵全体を光で包む。命中すると中確率で敵を幻状態にする。", ab: ["伽耶の祈り", "場にいる間、味方全体が受ける状態異常の確率が半分になる。"] },
  { name: "園村麻希", aliases: ["園村麻希", "Maki Sonomura", "ペルソナ1の園村麻希"], epithet: "聖エルミンの病弱な少女", classId: "hero", elementId: "ice", subElementId: "lovely", hp: 182, atk: 34, spd: 33, form: "humanoid", species: "smtmaki", s1: ["マソのブフダイン", 270, "ice"], d1: "マソのブフダインで敵1体を凍らせる。命中した敵のすばやさ段階を1下げる。", s2: ["マソのマハブフダイン", 105, "ice"], d2: "マソのマハブフダインで敵全体を凍らせる。命中すると中確率で敵を封印状態にする。", ab: ["マキの鏡", "攻撃を受けたとき、25%の確率で受けたダメージの半分を攻撃者に返す。"] },
  { name: "桐島英理子", aliases: ["桐島英理子", "Eriko Kirishima", "ペルソナ1の桐島英理子"], epithet: "オカルト好きの帰国子女", classId: "hero", elementId: "light", subElementId: "battle", hp: 184, atk: 37, spd: 35, form: "humanoid", species: "smteriko", s1: ["ニケのハマオン", 270, "light"], d1: "ニケのハマオンで敵1体を光で貫く。命中した敵のこうげき段階を1下げる。", s2: ["ニケのマハンマオン", 105, "light"], d2: "ニケのマハンマオンで敵全体を光で包む。命中すると中確率で敵を恐怖状態にする。", ab: ["エリコのオカルト", "自分の技が命中したとき、15%の確率で敵全体を混乱状態にする。"] },
  { name: "天野舞耶", aliases: ["天野舞耶", "Maya Amano", "ペルソナ2の天野舞耶"], epithet: "クーレストの敏腕記者", classId: "hero", elementId: "lovely", subElementId: "thunder", hp: 186, atk: 35, spd: 30, form: "humanoid", species: "smtmaya", s1: ["マイアのメギドラオン", 270, "lovely"], d1: "マイアのメギドラオンで敵1体を光の奔流で打つ。命中した敵のすばやさ段階を1下げる。", s2: ["マイアのマハンマオン", 105, "lovely"], d2: "マイアのマハンマオンで敵全体を光で包む。命中すると中確率で敵を毒状態にする。", ab: ["舞耶のスクープ", "自分の技で敵を倒したとき、味方全体のHPを15回復する。"] },
  { name: "ラヴェンツァ", aliases: ["ラヴェンツァ", "Lavenza", "ペルソナ5のラヴェンツァ"], epithet: "ベルベットルームの助手", classId: "hero", elementId: "light", subElementId: "wind", hp: 182, atk: 33, spd: 36, form: "humanoid", species: "smtlavenza", s1: ["プシュケのハマオン", 270, "light"], d1: "プシュケのハマオンで敵1体を光で貫く。命中した敵のこうげき段階を1下げる。", s2: ["プシュケのマハンマオン", 105, "light"], d2: "プシュケのマハンマオンで敵全体を光で包む。命中すると中確率で敵を混乱状態にする。", ab: ["蝶の導き", "自分の技が命中したとき、20%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "葛葉キョウジ", aliases: ["葛葉キョウジ", "Kyoji Kuzunoha", "真・女神転生の葛葉キョウジ"], epithet: "私立探偵デビルサマナー", classId: "hero", elementId: "dragon", subElementId: "light", hp: 186, atk: 38, spd: 34, form: "humanoid", species: "smtkyoji", s1: ["ビシュヌのメギドラオン", 270, "dragon"], d1: "ビシュヌのメギドラオンで敵1体を光の奔流で打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ビシュヌのマハンマオン", 105, "dragon"], d2: "ビシュヌのマハンマオンで敵全体を光で包む。命中すると中確率で敵を麻痺状態にする。", ab: ["キョウジの直感", "自分の技の威力が20%上がる。"] }
];
export function generateSmtBatchCard4(name) {
  const def = SMT4_DEFS.find((d) => d.name === name);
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
for (const def of SMT4_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SMT5_DEFS = [
  { name: "周防達哉", aliases: ["周防達哉", "Tatsuya Suou", "ペルソナ2の周防達哉"], epithet: "七姉妹学園の一匹狼", classId: "hero", elementId: "light", subElementId: "battle", hp: 188, atk: 38, spd: 34, form: "humanoid", species: "smttatsuya", s1: ["アポロのハマオン", 270, "light"], d1: "アポロのハマオンで敵1体を光で貫く。命中した敵のこうげき段階を1下げる。", s2: ["アポロのマハンマオン", 105, "light"], d2: "アポロのマハンマオンで敵全体を光で包む。命中すると中確率で敵を封印状態にする。", ab: ["アポロの加護", "自分の技が命中したとき、20%の確率で味方全体の状態異常を1つ治す。"] },
  { name: "リサ・シルバーマン", aliases: ["リサ・シルバーマン", "Lisa Silverman", "ペルソナ2のリサ・シルバーマン"], epithet: "カンフー好きの帰国子女", classId: "hero", elementId: "lovely", subElementId: "thunder", hp: 182, atk: 34, spd: 35, form: "humanoid", species: "smtlisa", s1: ["エロスのメギドラオン", 270, "lovely"], d1: "エロスのメギドラオンで敵1体を光の奔流で打つ。命中した敵のすばやさ段階を1下げる。", s2: ["エロスのマハンマオン", 105, "lovely"], d2: "エロスのマハンマオンで敵全体を光で包む。命中すると中確率で敵を幻状態にする。", ab: ["ギンコのカンフー", "自分の技が命中したとき、15%の確率で敵のすばやさ段階を2下げる。"] },
  { name: "黛ゆきの", aliases: ["黛ゆきの", "Yukino Mayuzumi", "ペルソナ1の黛ゆきの"], epithet: "聖エルミンの姉御", classId: "hero", elementId: "ice", subElementId: "wind", hp: 184, atk: 35, spd: 32, form: "humanoid", species: "smtyukino", s1: ["ヴェスタのブフダイン", 270, "ice"], d1: "ヴェスタのブフダインで敵1体を凍らせる。命中した敵のすばやさ段階を1下げる。", s2: ["ヴェスタのマハブフダイン", 105, "ice"], d2: "ヴェスタのマハブフダインで敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["姉御の庇護", "味方が攻撃を受けたとき、25%の確率で受けるダメージが半分になる。"] },
  { name: "城戸玲司", aliases: ["城戸玲司", "Reiji Kido", "ペルソナ1の城戸玲司"], epithet: "復讐に燃える転校生", classId: "hero", elementId: "dark", subElementId: "battle", hp: 186, atk: 37, spd: 30, form: "humanoid", species: "smtreiji", s1: ["ブレスのエイガオン", 270, "dark"], d1: "ブレスのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["ブレスのマハエイガオン", 105, "dark"], d2: "ブレスのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を呪い状態にする。", ab: ["復讐の沈黙", "攻撃を受けたとき、20%の確率で攻撃者を恐怖状態にする。"] },
  { name: "南条圭", aliases: ["南条圭", "Kei Nanjo", "ペルソナ1の南条圭"], epithet: "南条財閥の御曹司", classId: "hero", elementId: "thunder", subElementId: "light", hp: 186, atk: 36, spd: 31, form: "humanoid", species: "smtkei", s1: ["アイゼンミョウオウのジオダイン", 270, "thunder"], d1: "アイゼンミョウオウのジオダインで敵1体に雷を落とす。命中した敵のすばやさ段階を1下げる。", s2: ["アイゼンミョウオウのマハジオダイン", 105, "thunder"], d2: "アイゼンミョウオウのマハジオダインで敵全体に雷を落とす。命中すると中確率で敵を麻痺状態にする。", ab: ["合理の采配", "自分のHPが満タンのとき、自分の技の威力が1.3倍になる。"] },
  { name: "三科栄吉", aliases: ["三科栄吉", "Eikichi Mishina", "ペルソナ2の三科栄吉"], epithet: "死神番長のバンドマン", classId: "hero", elementId: "dark", subElementId: "creepy", hp: 184, atk: 37, spd: 29, form: "humanoid", species: "smteikichi", s1: ["ラダマンティスのエイガオン", 270, "dark"], d1: "ラダマンティスのエイガオンで敵1体を闇で貫く。命中した敵のこうげき段階を1下げる。", s2: ["ラダマンティスのマハエイガオン", 105, "dark"], d2: "ラダマンティスのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を恐怖状態にする。", ab: ["死神番長の絶叫", "自分の技で敵を倒したとき、敵全体を恐怖状態にする。"] },
  { name: "上杉秀彦", aliases: ["上杉秀彦", "Hidehiko Uesugi", "ペルソナ1の上杉秀彦"], epithet: "陽気なお調子者", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 182, atk: 33, spd: 36, form: "humanoid", species: "smthidehiko", s1: ["ネヴァンのガルーラ", 270, "wind"], d1: "ネヴァンのガルーラで敵1体を風で切り裂く。命中した敵のすばやさ段階を1下げる。", s2: ["ネヴァンのマハガルーラ", 105, "wind"], d2: "ネヴァンのマハガルーラで敵全体を風で包む。命中すると中確率で敵を混乱状態にする。", ab: ["ブラウンの陽気", "毎ターン開始時、30%の確率で味方全体のすばやさ段階が1上がる。"] },
  { name: "イゴール", aliases: ["イゴール", "Igor", "ペルソナのイゴール"], epithet: "ベルベットルームの主", classId: "hero", elementId: "light", subElementId: "faker", hp: 180, atk: 33, spd: 28, form: "humanoid", species: "smtigor", s1: ["メタトロンのハマオン", 270, "light"], d1: "メタトロンのハマオンで敵1体を光で貫く。命中した敵のこうげき段階を1下げる。", s2: ["メタトロンのマハンマオン", 105, "light"], d2: "メタトロンのマハンマオンで敵全体を光で包む。命中すると中確率で敵を封印状態にする。", ab: ["合体の管理者", "自分の技が命中したとき、15%の確率で敵の能力アップを1つ消す（こうげき→すばやさの順）。"] },
  { name: "ペルソナ4のマーガレット", aliases: ["ペルソナ4のマーガレット", "ベルベットルームのマーガレット", "女帝のマーガレット"], epithet: "ベルベットルームの女帝", classId: "hero", elementId: "battle", subElementId: "wind", hp: 188, atk: 39, spd: 32, form: "humanoid", species: "smtmargaret", s1: ["ヨシツネのデスバウンド", 270, "battle"], d1: "ヨシツネのデスバウンドで敵1体を薙ぎ払う。命中した敵のこうげき段階を1下げる。", s2: ["ヨシツネのマハジオダイン", 105, "battle"], d2: "ヨシツネのマハジオダインで敵全体に雷を落とす。命中すると中確率で敵を麻痺状態にする。", ab: ["力の支配者", "敵の状態異常の数だけ自分の技の威力が10%上がる（最大30%）。"] },
  { name: "ペルソナ3のエリザベス", aliases: ["ペルソナ3のエリザベス", "ベルベットルームのエリザベス", "死神のエリザベス"], epithet: "史上最凶のエレベーターガール", classId: "hero", elementId: "dark", subElementId: "faker", hp: 184, atk: 36, spd: 33, form: "humanoid", species: "smtelizabeth", s1: ["タナトスのエイガオン", 270, "dark"], d1: "タナトスのエイガオンで敵1体を闇で貫く。命中した敵のすばやさ段階を1下げる。", s2: ["タナトスのマハエイガオン", 105, "dark"], d2: "タナトスのマハエイガオンで敵全体を闇で包む。命中すると中確率で敵を呪い状態にする。", ab: ["史上最凶の案内", "自分の技が命中したとき、10%の確率で敵全体のこうげき段階とすばやさ段階を1ずつ下げる。"] },
  { name: "ワルター", aliases: ["ワルター", "混沌のワルター", "真・女神転生IVのワルター"], epithet: "混沌を掲げるサムライ", classId: "hero", elementId: "flame", subElementId: "dark", hp: 186, atk: 38, spd: 31, form: "humanoid", species: "smtwalter", s1: ["ルシファーのアギダイン", 270, "flame"], d1: "ルシファーのアギダインで敵1体を焼き尽くす。命中した敵のこうげき段階を1下げる。", s2: ["ルシファーのマハラギダイン", 105, "flame"], d2: "ルシファーのマハラギダインで敵全体を焼き尽くす。命中すると中確率で敵をやけど状態にする。", ab: ["混沌の先導", "自分の技が命中したとき、20%の確率で敵をやけど状態にする。"] },
  { name: "ヨナタン", aliases: ["ヨナタン", "秩序のヨナタン", "真・女神転生IVのヨナタン"], epithet: "秩序を掲げるサムライ", classId: "hero", elementId: "light", subElementId: "battle", hp: 184, atk: 35, spd: 30, form: "humanoid", species: "smtjonathan", s1: ["メルカバーのハマオン", 270, "light"], d1: "メルカバーのハマオンで敵1体を光で貫く。命中した敵のこうげき段階を1下げる。", s2: ["メルカバーのマハンマオン", 105, "light"], d2: "メルカバーのマハンマオンで敵全体を光で包む。命中すると中確率で敵を恐怖状態にする。", ab: ["秩序の守護", "毎ターン開始時、最もHPの低い味方1体の状態異常を治し、HPを15回復する。"] },
  { name: "イザボー", aliases: ["イザボー", "Isabeau", "真・女神転生IVのイザボー"], epithet: "中立を往くサムライ", classId: "hero", elementId: "water", subElementId: "lovely", hp: 182, atk: 34, spd: 34, form: "humanoid", species: "smtisabeau", s1: ["アルテミスのブフダイン", 270, "water"], d1: "アルテミスのブフダインで敵1体を凍らせる。命中した敵のすばやさ段階を1下げる。", s2: ["アルテミスのマハブフダイン", 105, "water"], d2: "アルテミスのマハブフダインで敵全体を凍らせる。命中すると中確率で敵を幻状態にする。", ab: ["中立の決意", "敵のこうげき段階が上がっている間、自分の技の威力が1.3倍になる。"] },
  { name: "人修羅", aliases: ["人修羅", "Demi-fiend", "真・女神転生IIIの人修羅"], epithet: "半人半魔の生存者", classId: "hero", elementId: "dragon", subElementId: "dark", hp: 188, atk: 39, spd: 35, form: "humanoid", species: "smtdemifiend", s1: ["ピクシーのメギドラオン", 270, "dragon"], d1: "ピクシーのメギドラオンで敵1体を光の奔流で打つ。命中した敵のこうげき段階を1下げる。", s2: ["ピクシーのマハンマオン", 105, "dragon"], d2: "ピクシーのマハンマオンで敵全体を光で包む。命中すると中確率で敵を毒状態にする。", ab: ["半魔の咆哮", "自分が倒れたとき、敵全体のすばやさ段階が2下がる。"] },
  { name: "フリン", aliases: ["フリン", "Flynn", "真・女神転生IVのフリン"], epithet: "ミカド国の救世主", classId: "hero", elementId: "wind", subElementId: "battle", hp: 186, atk: 36, spd: 34, form: "humanoid", species: "smtflynn", s1: ["マサカドのガルーラ", 270, "wind"], d1: "マサカドのガルーラで敵1体を風で切り裂く。命中した敵のすばやさ段階を1下げる。", s2: ["マサカドのマハガルーラ", 105, "wind"], d2: "マサカドのマハガルーラで敵全体を風で包む。命中すると中確率で敵を混乱状態にする。", ab: ["救世主の導き", "自分の技で敵を倒したとき、味方全体のすばやさ段階が1上がる。"] },
  { name: "須藤竜也", aliases: ["須藤竜也", "Tatsuya Sudou", "ペルソナ2の須藤竜也"], epithet: "仮面の結社のキングレオ", classId: "hero", elementId: "flame", subElementId: "dark", hp: 184, atk: 37, spd: 27, form: "humanoid", species: "smtsudou", s1: ["リバース・ヴォルカヌスのアギダイン", 270, "flame"], d1: "リバース・ヴォルカヌスのアギダインで敵1体を焼き尽くす。命中した敵のすばやさ段階を1下げる。", s2: ["リバース・ヴォルカヌスのマハラギダイン", 105, "flame"], d2: "リバース・ヴォルカヌスのマハラギダインで敵全体を焼き尽くす。命中すると中確率で敵をねむけ状態にする。", ab: ["放火魔の執念", "攻撃を受けたとき、30%の確率で攻撃者をやけど状態にする。"] }
];
export function generateSmtBatchCard5(name) {
  const def = SMT5_DEFS.find((d) => d.name === name);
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
for (const def of SMT5_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MTF1_DEFS = [
  { name: "メタファーのウィル", aliases: ["メタファーのウィル", "エルダのウィル", "王の資質のウィル"], epithet: "王を目指す少年", classId: "hero", elementId: "brave", subElementId: "light", hp: 188, atk: 38, spd: 34, form: "humanoid", species: "mrfwill", s1: ["シーカーの疾風斬", 270, "brave"], d1: "シーカーの疾風斬で敵1体を風のように斬る。命中した敵のこうげき段階を1下げる。", s2: ["シーカーの閃光乱舞", 105, "brave"], d2: "シーカーの閃光乱舞で敵全体を光で包む。命中すると中確率で敵を封印状態にする。", ab: ["王の資質", "自分の技の威力が、生きている味方1体につき10%上がる（最大20%）。"] },
  { name: "ガリカ", aliases: ["ガリカ", "Gallica", "メタファーのガリカ"], epithet: "主人公の相棒妖精", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 182, atk: 33, spd: 36, form: "humanoid", species: "mrfgallica", s1: ["マジシャンの妖精の火花", 270, "lovely"], d1: "マジシャンの妖精の火花で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["マジシャンの幻惑の粉", 105, "lovely"], d2: "マジシャンの幻惑の粉で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["妖精の案内", "毎ターン開始時、30%の確率で味方全体の状態異常を1つ治す。"] },
  { name: "ストロール", aliases: ["ストロール", "Strohl", "メタファーのストロール"], epithet: "ハリエイタスの貴公子", classId: "hero", elementId: "battle", subElementId: "brave", hp: 186, atk: 37, spd: 31, form: "humanoid", species: "mrfstrohl", s1: ["ウォリアーの大剣薙ぎ", 270, "battle"], d1: "ウォリアーの大剣薙ぎで敵1体を薙ぎ払う。命中した敵のこうげき段階を1下げる。", s2: ["ウォリアーの旋風大剣", 105, "battle"], d2: "ウォリアーの旋風大剣で敵全体を切り裂く。命中すると中確率で敵を混乱状態にする。", ab: ["貴族の誇り", "自分のこうげき段階が上がっている間、自分の技の威力が1.3倍になる。"] },
  { name: "ヒュルケンベルグ", aliases: ["ヒュルケンベルグ", "Hulkenberg", "メタファーのヒュルケンベルグ"], epithet: "王子の近衛騎士", classId: "hero", elementId: "brave", subElementId: "metal", hp: 184, atk: 36, spd: 30, form: "humanoid", species: "mrfhulkenberg", s1: ["ナイトの槍突き", 270, "brave"], d1: "ナイトの槍突きで敵1体を貫く。命中した敵のこうげき段階を1下げる。", s2: ["ナイトの毒槍乱舞", 105, "brave"], d2: "ナイトの毒槍乱舞で敵全体を刺す。命中すると中確率で敵を毒状態にする。", ab: ["近衛の誓い", "味方が攻撃を受けたとき、20%の確率で攻撃者のこうげき段階が1下がる。"] },
  { name: "ハイザメ", aliases: ["ハイザメ", "Heismay", "メタファーのハイザメ"], epithet: "冤罪の元騎士", classId: "hero", elementId: "dark", subElementId: "wind", hp: 182, atk: 34, spd: 35, form: "humanoid", species: "mrfheismay", s1: ["シーフの闇斬り", 270, "dark"], d1: "シーフの闇斬りで敵1体を闇から斬る。命中した敵のすばやさ段階を1下げる。", s2: ["シーフの幻影手裏剣", 105, "dark"], d2: "シーフの幻影手裏剣で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["夜の追跡者", "自分の技が命中したとき、15%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "ジュナ", aliases: ["ジュナ", "Junah", "メタファーのジュナ"], epithet: "王国の歌姫", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 184, atk: 35, spd: 34, form: "humanoid", species: "mrfjunah", s1: ["マスクドダンサーの仮面の舞", 270, "lovely"], d1: "マスクドダンサーの仮面の舞で敵1体を翻弄する。命中した敵のすばやさ段階を1下げる。", s2: ["マスクドダンサーの子守唄", 105, "lovely"], d2: "マスクドダンサーの子守唄で敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["歌姫の仮面", "毎ターン開始時、自分のこうげき段階とすばやさ段階のうち低い方を1上げる。"] },
  { name: "バジリオ", aliases: ["バジリオ", "Basilio", "メタファーのバジリオ"], epithet: "兄思いの大男", classId: "hero", elementId: "battle", subElementId: "flame", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "mrfbasilio", s1: ["ベルセルクの豪斧", 270, "battle"], d1: "ベルセルクの豪斧で敵1体を叩き潰す。命中した敵のこうげき段階を1下げる。", s2: ["ベルセルクの恐怖の咆哮", 105, "battle"], d2: "ベルセルクの恐怖の咆哮で敵全体を脅す。命中すると中確率で敵を恐怖状態にする。", ab: ["弟の怒り", "味方が倒れたとき、自分のこうげき段階が2上がる。"] },
  { name: "キャゼリナ", aliases: ["キャゼリナ", "Catherina", "メタファーのキャゼリナ"], epithet: "賞金稼ぎの王位候補", classId: "hero", elementId: "battle", subElementId: "earth", hp: 184, atk: 37, spd: 32, form: "humanoid", species: "mrfcatherina", s1: ["ブロウラーの爆裂拳", 270, "battle"], d1: "ブロウラーの爆裂拳で敵1体を打ち抜く。命中した敵のこうげき段階を1下げる。", s2: ["ブロウラーの灼熱連打", 105, "battle"], d2: "ブロウラーの灼熱連打で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["賞金稼ぎの執念", "自分の技で敵を倒したとき、自分のHPを最大HPの20%回復する。"] },
  { name: "ニューラス", aliases: ["ニューラス", "Neuras", "メタファーのニューラス"], epithet: "天才鎧戦車技師", classId: "hero", elementId: "metal", subElementId: "thunder", hp: 180, atk: 33, spd: 29, form: "humanoid", species: "mrfneuras", s1: ["ガンナーの狙撃", 270, "metal"], d1: "ガンナーの狙撃で敵1体を正確に撃ち抜く。命中した敵のすばやさ段階を1下げる。", s2: ["ガンナーの電撃銃弾", 105, "metal"], d2: "ガンナーの電撃銃弾で敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["鎧戦車の整備", "自分の技が命中したとき、10%の確率で敵のこうげき段階を2下げる。"] },
  { name: "メタファーのルイ", aliases: ["メタファーのルイ", "王位候補のルイ", "破壊者のルイ"], epithet: "王位最有力候補", classId: "hero", elementId: "dark", subElementId: "dragon", hp: 188, atk: 39, spd: 33, form: "humanoid", species: "mrflouis", s1: ["デストロイヤーの破壊剣", 270, "dark"], d1: "デストロイヤーの破壊剣で敵1体を砕く。命中した敵のこうげき段階を1下げる。", s2: ["デストロイヤーの恐怖の号令", 105, "dark"], d2: "デストロイヤーの恐怖の号令で敵全体を圧する。命中すると中確率で敵を恐怖状態にする。", ab: ["実力至上主義", "敵のこうげき段階が上がっている敵へのダメージが1.5倍になる。"] },
  { name: "ゾルバ", aliases: ["ゾルバ", "Zorba", "メタファーのゾルバ"], epithet: "ルイの右腕の死人使い", classId: "hero", elementId: "dark", subElementId: "horror", hp: 184, atk: 36, spd: 30, form: "humanoid", species: "mrfzorba", s1: ["死人使いの呪いの爪", 270, "dark"], d1: "死人使いの呪いの爪で敵1体を引き裂く。命中した敵のこうげき段階を1下げる。", s2: ["死人使いの死者の行進", 105, "dark"], d2: "死人使いの死者の行進で敵全体を包む。命中すると中確率で敵を呪い状態にする。", ab: ["死人使いの呪い", "自分の技が命中したとき、25%の確率で敵を呪い状態にする。"] },
  { name: "モア", aliases: ["モア", "More", "メタファーのモア"], epithet: "アカデメイアの主", classId: "hero", elementId: "light", subElementId: "faker", hp: 180, atk: 32, spd: 27, form: "humanoid", species: "mrfmore", s1: ["アカデメイアの真理の剣", 270, "light"], d1: "アカデメイアの真理の剣で敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["アカデメイアの封印の書", 105, "light"], d2: "アカデメイアの封印の書で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["幻想小説の力", "自分が倒れたとき、味方全体のこうげき段階が1上がる。"] },
  { name: "ユーファ", aliases: ["ユーファ", "Eupha", "メタファーのユーファ"], epithet: "ビルガ島の巫女", classId: "hero", elementId: "water", subElementId: "dragon", hp: 182, atk: 34, spd: 33, form: "humanoid", species: "mrfeupha", s1: ["サマナーの竜神の息吹", 270, "water"], d1: "サマナーの竜神の息吹で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["サマナーの氷結召喚", 105, "water"], d2: "サマナーの氷結召喚で敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["竜神の加護", "毎ターン開始時、20%の確率で自分のこうげき段階が1上がる。"] },
  { name: "フィデリオ", aliases: ["フィデリオ", "Fidelio", "メタファーのフィデリオ"], epithet: "ルイ軍の参謀", classId: "hero", elementId: "battle", subElementId: "dark", hp: 182, atk: 35, spd: 31, form: "humanoid", species: "mrffidelio", s1: ["参謀の冷徹な一撃", 270, "battle"], d1: "参謀の冷徹な一撃で敵1体を討つ。命中した敵のこうげき段階を1下げる。", s2: ["参謀の麻痺の策", 105, "battle"], d2: "参謀の麻痺の策で敵全体を絡め取る。命中すると中確率で敵を麻痺状態にする。", ab: ["参謀の冷徹", "毎ターン開始時、最もHPの高い敵1体のこうげき段階を1下げる。"] },
  { name: "グローデル", aliases: ["グローデル", "Glodell", "メタファーのグローデル"], epithet: "野心の代行者", classId: "hero", elementId: "dark", subElementId: "wind", hp: 184, atk: 37, spd: 29, form: "humanoid", species: "mrfglodell", s1: ["代行者の虚勢の斬撃", 270, "dark"], d1: "代行者の虚勢の斬撃で敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["代行者の呪いの号令", 105, "dark"], d2: "代行者の呪いの号令で敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["代行者の虚勢", "自分の技が命中したとき、15%の確率で敵を混乱状態にする。"] },
  { name: "ジョアンナ", aliases: ["ジョアンナ", "Joanna", "メタファーのジョアンナ"], epithet: "マルティラの司祭", classId: "hero", elementId: "light", subElementId: "dark", hp: 182, atk: 33, spd: 32, form: "humanoid", species: "mrfjoanna", s1: ["サントレスの祈りの光", 270, "light"], d1: "サントレスの祈りの光で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["サントレスの混乱の説教", 105, "light"], d2: "サントレスの混乱の説教で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["贖罪の祈り", "自分が倒れたとき、敵全体のこうげき段階が1下がる。"] }
];
export function generateMtfBatchCard1(name) {
  const def = MTF1_DEFS.find((d) => d.name === name);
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
for (const def of MTF1_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MTF2_DEFS = [
  { name: "レラ", aliases: ["レラ", "Rella", "メタファーのレラ"], epithet: "王国の聖女", classId: "hero", elementId: "light", subElementId: "horror", hp: 184, atk: 34, spd: 32, form: "humanoid", species: "mrfrella", s1: ["聖女の聖なる裁き", 270, "light"], d1: "聖女の聖なる裁きで敵1体を光で打つ。命中した敵のこうげき段階を1下げる。", s2: ["聖女の死の呪い", 105, "light"], d2: "聖女の死の呪いで敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["聖女の慈悲", "自分が倒れたとき、味方全体のHPを最大HPの15%回復する。"] },
  { name: "メタファーのヘクトル", aliases: ["メタファーのヘクトル", "グローデルのヘクトル", "黒犬のヘクトル"], epithet: "グローデルの忠犬", classId: "hero", elementId: "battle", subElementId: "wind", hp: 186, atk: 37, spd: 31, form: "humanoid", species: "mrfhector", s1: ["番犬の猛烈な噛みつき", 270, "battle"], d1: "番犬の猛烈な噛みつきで敵1体に噛みつく。命中した敵のこうげき段階を1下げる。", s2: ["番犬の唸り声", 105, "battle"], d2: "番犬の唸り声で敵全体を威嚇する。命中すると中確率で敵を麻痺状態にする。", ab: ["忠犬の庇護", "味方が攻撃を受けたとき、20%の確率で攻撃者のすばやさ段階が1下がる。"] },
  { name: "アロンゾ", aliases: ["アロンゾ", "Alonzo", "メタファーのアロンゾ"], epithet: "口先の詐欺師", classId: "hero", elementId: "faker", subElementId: "dark", hp: 182, atk: 35, spd: 35, form: "humanoid", species: "mrfalonzo", s1: ["詐欺師の騙しの短剣", 270, "faker"], d1: "詐欺師の騙しの短剣で敵1体を刺す。命中した敵のすばやさ段階を1下げる。", s2: ["詐欺師の幻の言葉", 105, "faker"], d2: "詐欺師の幻の言葉で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["詐欺師の罠", "自分の技が命中したとき、20%の確率で敵のこうげき段階とすばやさ段階を1ずつ下げる。"] },
  { name: "バードン", aliases: ["バードン", "Bardon", "メタファーのバードン"], epithet: "マルティラの衛兵隊長", classId: "hero", elementId: "brave", subElementId: "battle", hp: 186, atk: 36, spd: 29, form: "humanoid", species: "mrfbardon", s1: ["衛兵隊長の正義の剣", 270, "brave"], d1: "衛兵隊長の正義の剣で敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["衛兵隊長の封印の号令", 105, "brave"], d2: "衛兵隊長の封印の号令で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["衛兵の誇り", "毎ターン開始時、最もHPの低い味方1体のこうげき段階を1上げる。"] },
  { name: "ファビエンヌ", aliases: ["ファビエンヌ", "Fabienne", "メタファーのファビエンヌ"], epithet: "宿の優しい女主人", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 180, atk: 32, spd: 30, form: "humanoid", species: "mrffabienne", s1: ["宿の女主人の心尽くしの一撃", 270, "lovely"], d1: "宿の女主人の心尽くしの一撃で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["宿の女主人の子守唄", 105, "lovely"], d2: "宿の女主人の子守唄で敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["宿の温もり", "毎ターン開始時、20%の確率で味方全体のHPを最大HPの10%回復する。"] },
  { name: "フォーデン", aliases: ["フォーデン", "Forden", "メタファーのフォーデン"], epithet: "聖教の教皇", classId: "hero", elementId: "light", subElementId: "dark", hp: 188, atk: 38, spd: 28, form: "humanoid", species: "mrfforden", s1: ["教皇の神罰の杖", 270, "light"], d1: "教皇の神罰の杖で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["教皇の恐怖の説教", 105, "light"], d2: "教皇の恐怖の説教で敵全体を脅す。命中すると中確率で敵を恐怖状態にする。", ab: ["神権の威光", "自分の技が命中したとき、20%の確率で敵全体のこうげき段階を1下げる。"] },
  { name: "グリウス", aliases: ["グリウス", "Grius", "メタファーのグリウス"], epithet: "王子の剣術指南", classId: "hero", elementId: "battle", subElementId: "brave", hp: 188, atk: 39, spd: 30, form: "humanoid", species: "mrfgrius", s1: ["剣術指南の嘲りの斬撃", 270, "battle"], d1: "剣術指南の嘲りの斬撃で敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["剣術指南の幻惑の舞", 105, "battle"], d2: "剣術指南の幻惑の舞で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["師の遺志", "自分が倒れたとき、味方全体のすばやさ段階が1上がる。"] },
  { name: "メタファーのマリア", aliases: ["メタファーのマリア", "グリウスの娘マリア", "ヒーラーのマリア"], epithet: "宿に住む癒し手", classId: "hero", elementId: "light", subElementId: "lovely", hp: 180, atk: 32, spd: 33, form: "humanoid", species: "mrfmaria", s1: ["癒し手の清らかな光", 270, "light"], d1: "癒し手の清らかな光で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["癒し手の鎮静の冷気", 105, "light"], d2: "癒し手の鎮静の冷気で敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["純真な祈り", "毎ターン開始時、25%の確率で最もHPの低い味方1体のHPを最大HPの20%回復する。"] },
  { name: "エデンイ", aliases: ["エデンイ", "Edeni", "メタファーのエデンイ"], epithet: "信仰の自由の擁護者", classId: "hero", elementId: "water", subElementId: "faker", hp: 182, atk: 33, spd: 31, form: "humanoid", species: "mrfedeni", s1: ["異教の長の祈りの杖", 270, "water"], d1: "異教の長の祈りの杖で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["異教の長の古の呪い", 105, "water"], d2: "異教の長の古の呪いで敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["信仰の自由", "敵の状態異常の数だけ、自分の技の威力が10%上がる（最大30%）。"] },
  { name: "ギドー", aliases: ["ギドー", "Gideaux", "メタファーのギドー"], epithet: "僧兵隊の隊長", classId: "hero", elementId: "battle", subElementId: "light", hp: 186, atk: 37, spd: 27, form: "humanoid", species: "mrfgideaux", s1: ["僧兵隊長の鉄拳", 270, "battle"], d1: "僧兵隊長の鉄拳で敵1体を打ち抜く。命中した敵のこうげき段階を1下げる。", s2: ["僧兵隊長の威圧の号令", 105, "battle"], d2: "僧兵隊長の威圧の号令で敵全体を圧する。命中すると中確率で敵を恐怖状態にする。", ab: ["僧兵の鉄壁", "自分が攻撃を受けたとき、20%の確率で攻撃者のすばやさ段階が1下がる。"] },
  { name: "メタファーのミロ", aliases: ["メタファーのミロ", "美のミロ", "王位候補のミロ"], epithet: "美を説く王位候補", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 182, atk: 34, spd: 34, form: "humanoid", species: "mrfmilo", s1: ["美の候補者の魅惑の微笑み", 270, "lovely"], d1: "美の候補者の魅惑の微笑みで敵1体を惑わす。命中した敵のすばやさ段階を1下げる。", s2: ["美の候補者の幻の美貌", 105, "lovely"], d2: "美の候補者の幻の美貌で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["美の審判", "敵のすばやさ段階が上がっている敵へのダメージが1.5倍になる。"] },
  { name: "ラブレス", aliases: ["ラブレス", "Loveless", "メタファーのラブレス"], epithet: "享楽の王位候補", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 184, atk: 35, spd: 32, form: "humanoid", species: "mrfloveless", s1: ["享楽の候補者の酔いどれの一撃", 270, "flame"], d1: "享楽の候補者の酔いどれの一撃で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["享楽の候補者の燃える宴", 105, "flame"], d2: "享楽の候補者の燃える宴で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["酔いどれの宴", "自分の技が命中したとき、15%の確率で敵をやけど状態にする。"] },
  { name: "ルドルフ", aliases: ["ルドルフ", "Rudolf", "メタファーのルドルフ"], epithet: "軍事独裁の候補者", classId: "hero", elementId: "dark", subElementId: "battle", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "mrfrudolf", s1: ["軍事独裁の候補者の鉄槌", 270, "dark"], d1: "軍事独裁の候補者の鉄槌で敵1体を叩き潰す。命中した敵のこうげき段階を1下げる。", s2: ["軍事独裁の候補者の毒の戦術", 105, "dark"], d2: "軍事独裁の候補者の毒の戦術で敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["軍事独裁の鉄則", "自分のこうげき段階が下がっている間、自分の技の威力が1.3倍になる。"] },
  { name: "リナ", aliases: ["リナ", "Lina", "メタファーのリナ"], epithet: "鎧戦車工房の娘", classId: "hero", elementId: "metal", subElementId: "thunder", hp: 182, atk: 33, spd: 29, form: "humanoid", species: "mrflina", s1: ["工房の娘の鎧戦車砲", 270, "metal"], d1: "工房の娘の鎧戦車砲で敵1体を撃ち抜く。命中した敵のすばやさ段階を1下げる。", s2: ["工房の娘の冷却弾", 105, "metal"], d2: "工房の娘の冷却弾で敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["工房の整備", "自分の技が命中したとき、10%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "ゴダード", aliases: ["ゴダード", "Goddard", "メタファーのゴダード"], epithet: "高齢者の代表", classId: "hero", elementId: "earth", subElementId: "metal", hp: 184, atk: 36, spd: 27, form: "humanoid", species: "mrfgoddard", s1: ["解体屋の爆破槌", 270, "earth"], d1: "解体屋の爆破槌で敵1体を叩く。命中した敵のこうげき段階を1下げる。", s2: ["解体屋の衝撃爆破", 105, "earth"], d2: "解体屋の衝撃爆破で敵全体を吹き飛ばす。命中すると中確率で敵を麻痺状態にする。", ab: ["高齢者の知恵", "毎ターン開始時、自分のすばやさ段階が下がっている場合、それを1上げる。"] },
  { name: "ロジャー", aliases: ["ロジャー", "Roger", "メタファーのロジャー"], epithet: "自由を掲げる候補者", classId: "hero", elementId: "wind", subElementId: "faker", hp: 180, atk: 33, spd: 36, form: "humanoid", species: "mrfroger", s1: ["自由主義者の正義の拳", 270, "wind"], d1: "自由主義者の正義の拳で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["自由主義者の惑わせの演説", 105, "wind"], d2: "自由主義者の惑わせの演説で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["自由の叫び", "自分の技で敵を倒したとき、味方全体のすばやさ段階が1上がる。"] }
];
export function generateMtfBatchCard2(name) {
  const def = MTF2_DEFS.find((d) => d.name === name);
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
for (const def of MTF2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var KB1_DEFS = [
  { name: "デデデ大王", aliases: ["デデデ大王", "Dedede", "カービィのデデデ大王"], epithet: "プププランドの大王", classId: "hero", elementId: "battle", subElementId: "brave", hp: 188, atk: 39, spd: 27, form: "humanoid", species: "kbdedede", s1: ["大王のハンマー乱打", 270, "battle"], d1: "大王のハンマー乱打で敵1体を叩く。命中した敵のこうげき段階を1下げる。", s2: ["大王の混乱ハンマー", 105, "battle"], d2: "大王の混乱ハンマーで敵全体を叩く。命中すると中確率で敵を混乱状態にする。", ab: ["大王の威圧", "自分の技が命中したとき、20%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "メタナイト", aliases: ["メタナイト", "Meta Knight", "カービィのメタナイト"], epithet: "仮面の騎士", classId: "hero", elementId: "wind", subElementId: "battle", hp: 184, atk: 38, spd: 36, form: "humanoid", species: "kbmetaknight", s1: ["仮面の騎士のギャラクシア斬り", 270, "wind"], d1: "仮面の騎士のギャラクシア斬りで敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["仮面の騎士の封印の衝撃波", 105, "wind"], d2: "仮面の騎士の封印の衝撃波で敵全体を打つ。命中すると中確率で敵を封印状態にする。", ab: ["ギャラクシアの加護", "毎ターン開始時、自分のこうげき段階が下がっている場合、それを1上げる。"] },
  { name: "バンダナワドルディ", aliases: ["バンダナワドルディ", "Bandana Waddle Dee", "カービィのバンダナワドルディ"], epithet: "カービィの相棒", classId: "hero", elementId: "brave", subElementId: "battle", hp: 182, atk: 34, spd: 33, form: "humanoid", species: "kbbandana", s1: ["槍のワドルディのスピア乱舞", 270, "brave"], d1: "槍のワドルディのスピア乱舞で敵1体を突く。命中した敵のこうげき段階を1下げる。", s2: ["槍のワドルディの麻痺の槍投げ", 105, "brave"], d2: "槍のワドルディの麻痺の槍投げで敵全体を打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["カービィとの友情", "カービィが味方にいるとき、自分の技の威力が1.2倍になる。"] },
  { name: "ワドルディ", aliases: ["ワドルディ", "Waddle Dee", "カービィのワドルディ"], epithet: "プププの住民", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 180, atk: 32, spd: 30, form: "humanoid", species: "kbwaddledee", s1: ["プププの住民ののんびり体当たり", 270, "lovely"], d1: "プププの住民ののんびり体当たりで敵1体にぶつかる。命中した敵のすばやさ段階を1下げる。", s2: ["プププの住民のうとうとパラソル", 105, "lovely"], d2: "プププの住民のうとうとパラソルで敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["仲間の応援", "毎ターン開始時、最もHPの低い味方1体のすばやさ段階を1上げる。"] },
  { name: "カービィのマルク", aliases: ["カービィのマルク", "道化のマルク", "スーパーデラックスのマルク"], epithet: "いたずら好きの道化", classId: "hero", elementId: "dark", subElementId: "faker", hp: 182, atk: 35, spd: 34, form: "humanoid", species: "kbmarx", s1: ["道化の魔法使いのマルク砲", 270, "dark"], d1: "道化の魔法使いのマルク砲で敵1体を撃ち抜く。命中した敵のこうげき段階を1下げる。", s2: ["道化の魔法使いの呪いのブラックホール", 105, "dark"], d2: "道化の魔法使いの呪いのブラックホールで敵全体を吸い込む。命中すると中確率で敵を呪い状態にする。", ab: ["いたずら好きの罠", "自分の技が命中したとき、15%の確率で敵を混乱状態にする。"] },
  { name: "マホロア", aliases: ["マホロア", "Magolor", "カービィのマホロア"], epithet: "虚言の魔術師", classId: "hero", elementId: "faker", subElementId: "dark", hp: 184, atk: 36, spd: 32, form: "humanoid", species: "kbmagolor", s1: ["虚言の魔術師のマスタークラウンの光", 270, "faker"], d1: "虚言の魔術師のマスタークラウンの光で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["虚言の魔術師の幻のローア", 105, "faker"], d2: "虚言の魔術師の幻のローアで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["虚言の魔術", "敵のこうげき段階が下がっている敵へのダメージが1.5倍になる。"] },
  { name: "タランザ", aliases: ["タランザ", "Taranza", "カービィのタランザ"], epithet: "蜘蛛の魔法使い", classId: "hero", elementId: "wind", subElementId: "dark", hp: 182, atk: 33, spd: 35, form: "humanoid", species: "kbtaranza", s1: ["蜘蛛の魔法使いの操り糸", 270, "wind"], d1: "蜘蛛の魔法使いの操り糸で敵1体を縛る。命中した敵のすばやさ段階を1下げる。", s2: ["蜘蛛の魔法使いの恐怖の蜘蛛の巣", 105, "wind"], d2: "蜘蛛の魔法使いの恐怖の蜘蛛の巣で敵全体を絡め取る。命中すると中確率で敵を恐怖状態にする。", ab: ["操り人形の糸", "自分が攻撃を受けたとき、20%の確率で攻撃者を麻痺状態にする。"] },
  { name: "クィン・セクトニア", aliases: ["クィン・セクトニア", "Queen Sectonia", "カービィのセクトニア", "セクトニア"], epithet: "フロラルドの女王", classId: "hero", elementId: "flame", subElementId: "dark", hp: 186, atk: 37, spd: 31, form: "humanoid", species: "kbsectonia", s1: ["フロラルドの女王のフローラルファイア", 270, "flame"], d1: "フロラルドの女王のフローラルファイアで敵1体を焼く。命中した敵のこうげき段階を1下げる。", s2: ["フロラルドの女王の燃える美貌", 105, "flame"], d2: "フロラルドの女王の燃える美貌で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["ディメンションミラーの呪い", "毎ターン開始時、20%の確率で敵全体を呪い状態にする。"] },
  { name: "カービィのスージー", aliases: ["カービィのスージー", "秘書スージー", "ロボボのスージー"], epithet: "ハルトマンの社長秘書", classId: "hero", elementId: "metal", subElementId: "thunder", hp: 180, atk: 33, spd: 34, form: "humanoid", species: "kbsusie", s1: ["社長秘書の電撃オーダー", 270, "metal"], d1: "社長秘書の電撃オーダーで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["社長秘書の麻痺のハルトマン光線", 105, "metal"], d2: "社長秘書の麻痺のハルトマン光線で敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["ハルトマンの秘書", "毎ターン開始時、25%の確率で自分のHPを最大HPの15%回復する。"] },
  { name: "アドレーヌ", aliases: ["アドレーヌ", "Adeleine", "カービィのアドレーヌ"], epithet: "絵を描く少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 180, atk: 32, spd: 29, form: "humanoid", species: "kbadelene", s1: ["絵描きの少女の画筆乱舞", 270, "lovely"], d1: "絵描きの少女の画筆乱舞で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["絵描きの少女の幻の絵画", 105, "lovely"], d2: "絵描きの少女の幻の絵画で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["絵画実体化", "自分の技が命中したとき、10%の確率で自分のこうげき段階が1上がる。"] },
  { name: "カービィのリボン", aliases: ["カービィのリボン", "妖精のリボン", "リップルスターのリボン"], epithet: "リップルスターの妖精", classId: "hero", elementId: "light", subElementId: "lovely", hp: 180, atk: 32, spd: 36, form: "humanoid", species: "kbribbon", s1: ["リップルスターの妖精のリボンクリスタル", 270, "light"], d1: "リップルスターの妖精のリボンクリスタルで敵1体を撃ち抜く。命中した敵のすばやさ段階を1下げる。", s2: ["リップルスターの妖精の凍結の羽ばたき", 105, "light"], d2: "リップルスターの妖精の凍結の羽ばたきで敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["妖精の羽ばたき", "自分の技が命中したとき、15%の確率で敵のすばやさ段階を1下げる。"] },
  { name: "グーイ", aliases: ["グーイ", "Gooey", "カービィのグーイ"], epithet: "舌の長い友", classId: "hero", elementId: "water", subElementId: "dark", hp: 186, atk: 36, spd: 28, form: "humanoid", species: "kbgooey", s1: ["舌の長い相棒の舌ペロ攻撃", 270, "water"], d1: "舌の長い相棒の舌ペロ攻撃で敵1体を舐める。命中した敵のすばやさ段階を1下げる。", s2: ["舌の長い相棒の呪いのダークレーザー", 105, "water"], d2: "舌の長い相棒の呪いのダークレーザーで敵全体を撃つ。命中すると中確率で敵を呪い状態にする。", ab: ["ダークマターの血", "自分が攻撃を受けたとき、受けたダメージの20%を攻撃者に跳ね返す。"] },
  { name: "エフィリン", aliases: ["エフィリン", "Elfilin", "カービィのエフィリン"], epithet: "新世界の仲間", classId: "hero", elementId: "light", subElementId: "wind", hp: 182, atk: 33, spd: 35, form: "humanoid", species: "kbefilin", s1: ["新世界の仲間のワープアタック", 270, "light"], d1: "新世界の仲間のワープアタックで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["新世界の仲間の恐怖のワープホール", 105, "light"], d2: "新世界の仲間の恐怖のワープホールで敵全体を惑わす。命中すると中確率で敵を恐怖状態にする。", ab: ["ワープの導き", "自分の技が命中したとき、15%の確率で敵をねむけ状態にする。"] },
  { name: "レオンガルフ", aliases: ["レオンガルフ", "Leongar", "カービィのレオンガルフ"], epithet: "ビースト軍団の王", classId: "hero", elementId: "earth", subElementId: "battle", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "kbleongar", s1: ["ビースト軍団の王の獅子の爪", 270, "earth"], d1: "ビースト軍団の王の獅子の爪で敵1体を引き裂く。命中した敵のこうげき段階を1下げる。", s2: ["ビースト軍団の王の凍てつく咆哮", 105, "earth"], d2: "ビースト軍団の王の凍てつく咆哮で敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["獣王の雄叫び", "自分の技で敵を倒したとき、味方全体のこうげき段階が1上がる。"] },
  { name: "クラッコ", aliases: ["クラッコ", "Kracko", "カービィのクラッコ"], epithet: "空の暴れん坊", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 184, atk: 35, spd: 30, form: "humanoid", species: "kbkracko", s1: ["空の暴れん坊の雷雲落とし", 270, "thunder"], d1: "空の暴れん坊の雷雲落としで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["空の暴れん坊の混乱の稲妻", 105, "thunder"], d2: "空の暴れん坊の混乱の稲妻で敵全体を撃つ。命中すると中確率で敵を混乱状態にする。", ab: ["雷雲の怒り", "自分のHPが半分以下のとき、自分の技の威力が1.3倍になる。"] },
  { name: "ダークメタナイト", aliases: ["ダークメタナイト", "Dark Meta Knight", "カービィのダークメタナイト"], epithet: "鏡の国の騎士", classId: "hero", elementId: "dark", subElementId: "battle", hp: 186, atk: 38, spd: 33, form: "humanoid", species: "kbdarkmetaknight", s1: ["鏡の騎士のダークギャラクシア斬り", 270, "dark"], d1: "鏡の騎士のダークギャラクシア斬りで敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["鏡の騎士の毒の鏡像斬り", 105, "dark"], d2: "鏡の騎士の毒の鏡像斬りで敵全体を斬る。命中すると中確率で敵を毒状態にする。", ab: ["影の騎士", "自分が攻撃を受けたとき、20%の確率で攻撃者のこうげき段階が1下がる。攻撃で相手の能力を1段階下げるたび、自分のこうげきが1段階上がる。"] }
];
export function generateKirbyBatchCard1(name) {
  const def = KB1_DEFS.find((d) => d.name === name);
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
for (const def of KB1_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var KB2_DEFS = [
  { name: "ウィスピーウッズ", aliases: ["ウィスピーウッズ", "Whispy Woods", "カービィのウィスピーウッズ"], epithet: "グリーングリーンの大樹", classId: "hero", elementId: "earth", subElementId: "wind", hp: 188, atk: 34, spd: 27, form: "humanoid", species: "kb2wispy", s1: ["森の大樹のりんご落とし", 270, "earth"], d1: "森の大樹のりんご落としで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["森の大樹の眠りのりんご", 105, "earth"], d2: "森の大樹の眠りのりんごで敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["森の息吹", "毎ターン開始時、味方全体のHPを最大HPの5%回復する。"] },
  { name: "ダイナブレイド", aliases: ["ダイナブレイド", "Dyna Blade", "カービィのダイナブレイド"], epithet: "空を制する巨鳥", classId: "hero", elementId: "wind", subElementId: "battle", hp: 186, atk: 37, spd: 35, form: "humanoid", species: "kb2dynablade", s1: ["白き翼の巨鳥の鋼の翼", 270, "wind"], d1: "白き翼の巨鳥の鋼の翼で敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["白き翼の巨鳥の凍える突風", 105, "wind"], d2: "白き翼の巨鳥の凍える突風で敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["鋼の翼", "自分が攻撃を受けたとき、受けたダメージを20%軽減する。"] },
  { name: "ドロッチェ", aliases: ["ドロッチェ", "Daroach", "カービィのドロッチェ"], epithet: "お宝を狙う盗賊団の団長", classId: "hero", elementId: "faker", subElementId: "dark", hp: 182, atk: 35, spd: 36, form: "humanoid", species: "kb2daroach", s1: ["盗賊団の団長のトリプルスター", 270, "faker"], d1: "盗賊団の団長のトリプルスターで敵1体を撃ち抜く。命中した敵のすばやさ段階を1下げる。", s2: ["盗賊団の団長の混乱の爆弾", 105, "faker"], d2: "盗賊団の団長の混乱の爆弾で敵全体を爆発に巻き込む。命中すると中確率で敵を混乱状態にする。", ab: ["お宝強奪", "自分の技で敵を倒したとき、自分のHPを最大HPの20%回復する。"] },
  { name: "フラン・キッス", aliases: ["フラン・キッス", "Francisca", "カービィのフラン・キッス"], epithet: "災来する氷華", classId: "hero", elementId: "ice", subElementId: "water", hp: 184, atk: 33, spd: 32, form: "humanoid", species: "kb2francisca", s1: ["氷華の三魔官のフランキスカ斬り", 270, "ice"], d1: "氷華の三魔官のフランキスカ斬りで敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["氷華の三魔官の凍てつく氷結", 105, "ice"], d2: "氷華の三魔官の凍てつく氷結で敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["氷結コレクション", "自分の技が命中したとき、15%の確率で敵を凍結状態にする。"] },
  { name: "フラン・ルージュ", aliases: ["フラン・ルージュ", "Flamberge", "カービィのフラン・ルージュ"], epithet: "災来する業火", classId: "hero", elementId: "flame", subElementId: "battle", hp: 184, atk: 36, spd: 30, form: "humanoid", species: "kb2flamberge", s1: ["業火の三魔官のフランベルジュ斬り", 270, "flame"], d1: "業火の三魔官のフランベルジュ斬りで敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["業火の三魔官の燃える業火", 105, "flame"], d2: "業火の三魔官の燃える業火で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["業火の怒り", "敵がやけど状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ザン・パルルティザーヌ", aliases: ["ザン・パルルティザーヌ", "Zan Partizanne", "カービィのザン・パルルティザーヌ"], epithet: "災来する雷牙", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 186, atk: 38, spd: 33, form: "humanoid", species: "kb2zan", s1: ["雷牙の三魔官のパルチザン突き", 270, "thunder"], d1: "雷牙の三魔官のパルチザン突きで敵1体を突く。命中した敵のこうげき段階を1下げる。", s2: ["雷牙の三魔官の麻痺の雷", 105, "thunder"], d2: "雷牙の三魔官の麻痺の雷で敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["雷牙の裁き", "自分の技が命中したとき、20%の確率で敵全体のこうげき段階を1下げる。"] },
  { name: "ハイネス", aliases: ["ハイネス", "Hyness", "カービィのハイネス"], epithet: "破壊の神を呼ぶ魔神官", classId: "hero", elementId: "dark", subElementId: "horror", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "kb2hyness", s1: ["魔神官の破壊の杖", 270, "dark"], d1: "魔神官の破壊の杖で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["魔神官の呪いの儀式", 105, "dark"], d2: "魔神官の呪いの儀式で敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["破神の儀式", "毎ターン開始時、15%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "エンデ・ニル", aliases: ["エンデ・ニル", "Void Termina", "カービィのエンデ・ニル"], epithet: "破壊せし神", classId: "hero", elementId: "horror", subElementId: "dark", hp: 186, atk: 37, spd: 29, form: "humanoid", species: "kb2void", s1: ["破神の巨神の一撃", 270, "horror"], d1: "破神の巨神の一撃で敵1体を叩き潰す。命中した敵のすばやさ段階を1下げる。", s2: ["破神の呪いの波動", 105, "horror"], d2: "破神の呪いの波動で敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["破神の咆哮", "自分が倒れたとき、敵全体のこうげき段階とすばやさ段階を1ずつ下げる。"] },
  { name: "モルフォナイト", aliases: ["モルフォナイト", "Morpho Knight", "カービィのモルフォナイト"], epithet: "夢を狩る蝶", classId: "hero", elementId: "light", subElementId: "flame", hp: 182, atk: 35, spd: 34, form: "humanoid", species: "kb2morpho", s1: ["極楽の夢見鳥の審判の剣", 270, "light"], d1: "極楽の夢見鳥の審判の剣で敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["極楽の夢見鳥の幻の鱗粉", 105, "light"], d2: "極楽の夢見鳥の幻の鱗粉で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["審判の蝶", "自分の技が命中したとき、10%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "ギャラクティックナイト", aliases: ["ギャラクティックナイト", "Galacta Knight", "カービィのギャラクティックナイト"], epithet: "銀河最強の戦士", classId: "hero", elementId: "light", subElementId: "battle", hp: 188, atk: 39, spd: 34, form: "humanoid", species: "kb2galacta", s1: ["銀河最強の戦士のレボリューションソード", 270, "light"], d1: "銀河最強の戦士のレボリューションソードで敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["銀河最強の戦士の封印の衝撃波", 105, "light"], d2: "銀河最強の戦士の封印の衝撃波で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["銀河最強の誇り", "自分のこうげき段階が上がっている間、自分の技の威力が1.3倍になる。"] },
  { name: "バルフレイナイト", aliases: ["バルフレイナイト", "Morpho Knight EX", "カービィのバルフレイナイト"], epithet: "黒き冥蝶の騎士", classId: "hero", elementId: "flame", subElementId: "dark", hp: 186, atk: 38, spd: 31, form: "humanoid", species: "kb2aeon", s1: ["冥蝶の騎士の黒き大剣", 270, "flame"], d1: "冥蝶の騎士の黒き大剣で敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["冥蝶の騎士の毒の鱗粉", 105, "flame"], d2: "冥蝶の騎士の毒の鱗粉で敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["冥蝶の羽ばたき", "自分が攻撃を受けたとき、20%の確率で攻撃者を恐怖状態にする。"] },
  { name: "ゼロ", aliases: ["ゼロ", "０", "カービィのゼロ"], epithet: "ダークマター族の親玉", classId: "hero", elementId: "horror", subElementId: "dark", hp: 184, atk: 36, spd: 28, form: "humanoid", species: "kb2zero", s1: ["ダークマターの親玉の血の弾丸", 270, "horror"], d1: "ダークマターの親玉の血の弾丸で敵1体を撃ち抜く。命中した敵のこうげき段階を1下げる。", s2: ["ダークマターの親玉の恐怖の眼差し", 105, "horror"], d2: "ダークマターの親玉の恐怖の眼差しで敵全体を睨む。命中すると中確率で敵を恐怖状態にする。", ab: ["血の目玉", "自分の技が命中したとき、15%の確率で敵を毒状態にする。"] },
  { name: "ゼロツー", aliases: ["ゼロツー", "０\xB2", "カービィのゼロツー"], epithet: "涙する堕天使", classId: "hero", elementId: "light", subElementId: "horror", hp: 182, atk: 33, spd: 35, form: "humanoid", species: "kb2zero2", s1: ["堕ちた天使の涙の弾丸", 270, "light"], d1: "堕ちた天使の涙の弾丸で敵1体を撃ち抜く。命中した敵のすばやさ段階を1下げる。", s2: ["堕ちた天使の恐怖の笑顔", 105, "light"], d2: "堕ちた天使の恐怖の笑顔で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["堕天使の涙", "自分の技が命中したとき、15%の確率で敵を恐怖状態にする。"] },
  { name: "ダークマター", aliases: ["ダークマター", "Dark Matter", "カービィのダークマター"], epithet: "光を羨む暗黒物質", classId: "hero", elementId: "dark", subElementId: "wind", hp: 184, atk: 35, spd: 32, form: "humanoid", species: "kb2darkmatter", s1: ["暗黒物質の闇の剣", 270, "dark"], d1: "暗黒物質の闇の剣で敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["暗黒物質の麻痺の暗黒弾", 105, "dark"], d2: "暗黒物質の麻痺の暗黒弾で敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["暗黒への誘い", "敵のすばやさ段階が下がっている敵へのダメージが1.5倍になる。"] },
  { name: "ミラクルマター", aliases: ["ミラクルマター", "Miracle Matter", "カービィのミラクルマター"], epithet: "七つの姿を持つ者", classId: "hero", elementId: "water", subElementId: "ice", hp: 180, atk: 32, spd: 30, form: "humanoid", species: "kb2miraclematter", s1: ["七つの力の化身の七変化", 270, "water"], d1: "七つの力の化身の七変化で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["七つの力の化身の混乱の変身", 105, "water"], d2: "七つの力の化身の混乱の変身で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["ミラクルの加護", "自分の技が命中したとき、10%の確率で自分のHPを最大HPの10%回復する。"] },
  { name: "カービィのナイトメア", aliases: ["カービィのナイトメア", "ナイトメアウィザード", "星のカービィのナイトメア"], epithet: "夢の泉の悪夢", classId: "hero", elementId: "horror", subElementId: "flame", hp: 180, atk: 32, spd: 29, form: "humanoid", species: "kb2nightmare", s1: ["悪夢の魔法使いの星の魔法弾", 270, "horror"], d1: "悪夢の魔法使いの星の魔法弾で敵1体を撃ち抜く。命中した敵のすばやさ段階を1下げる。", s2: ["悪夢の魔法使いの幻の悪夢", 105, "horror"], d2: "悪夢の魔法使いの幻の悪夢で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["悪夢の支配", "毎ターン開始時、20%の確率で敵全体をねむけ状態にする。"] }
];
export function generateKirbyBatchCard2(name) {
  const def = KB2_DEFS.find((d) => d.name === name);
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
for (const def of KB2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MR1_DEFS = [
  { name: "デイジー姫", aliases: ["デイジー姫", "サラサランドのデイジー姫", "Princess Daisy"], epithet: "サラサランドのお転婆な姫", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 184, atk: 34, spd: 33, form: "humanoid", species: "mr1daisy", s1: ["サラサランドの姫のフラワーストライク", 270, "lovely"], d1: "サラサランドの姫のフラワーストライクで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["サラサランドの姫の花の眠り", 105, "lovely"], d2: "サラサランドの姫の花の眠りで敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["サラサの花園", "戦闘開始時、味方全体のこうげき段階を1上げる。"] },
  { name: "マリオのロゼッタ", aliases: ["マリオのロゼッタ", "Rosalina", "スーパーマリオギャラクシーのロゼッタ"], epithet: "星を観る者", classId: "hero", elementId: "light", subElementId: "wind", hp: 188, atk: 33, spd: 30, form: "humanoid", species: "mr1rosetta", s1: ["星の見守り人のスターワンド", 270, "light"], d1: "星の見守り人のスターワンドで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["星の見守り人の星の封印", 105, "light"], d2: "星の見守り人の星の封印で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["ほうき星の加護", "自分が攻撃を受けたとき、受けたダメージの20%をHPとして回復する。"] },
  { name: "キノピコ", aliases: ["キノピコ", "Toadette", "マリオのキノピコ"], epithet: "キノピオたちのアイドル", classId: "hero", elementId: "lovely", subElementId: "water", hp: 180, atk: 32, spd: 36, form: "humanoid", species: "mr1kinopico", s1: ["キノピオのアイドルのキノコダンス", 270, "lovely"], d1: "キノピオのアイドルのキノコダンスで敵1体を惑わす。命中した敵のすばやさ段階を1下げる。", s2: ["キノピオのアイドルの混乱のダンス", 105, "lovely"], d2: "キノピオのアイドルの混乱のダンスで敵全体を踊らせる。命中すると中確率で敵を混乱状態にする。", ab: ["キノコのアイドル", "自分の技が命中したとき、15%の確率で敵全体を混乱状態にする。"] },
  { name: "クッパJr.", aliases: ["クッパJr.", "Bowser Jr.", "マリオのクッパJr."], epithet: "クッパの息子", classId: "hero", elementId: "flame", subElementId: "dark", hp: 186, atk: 37, spd: 32, form: "humanoid", species: "mr1bowserjr", s1: ["クッパの息子のマジックブラシ", 270, "flame"], d1: "クッパの息子のマジックブラシで敵1体を描き斬る。命中した敵のこうげき段階を1下げる。", s2: ["クッパの息子のマジックブラシの炎", 105, "flame"], d2: "クッパの息子のマジックブラシの炎で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["マジックブラシの落書き", "自分の技が命中したとき、20%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "カメック", aliases: ["カメック", "Kamek", "マリオのカメック"], epithet: "伝説の魔法使い", classId: "hero", elementId: "dark", subElementId: "wind", hp: 182, atk: 35, spd: 34, form: "humanoid", species: "mr1kamek", s1: ["クッパの側近の魔法使いの魔法の杖", 270, "dark"], d1: "クッパの側近の魔法使いの魔法の杖で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["クッパの側近の魔法使いの呪いの魔法", 105, "dark"], d2: "クッパの側近の魔法使いの呪いの魔法で敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["カメックの魔法", "状態異常の敵へのダメージが1.5倍になる。"] },
  { name: "クリボー", aliases: ["クリボー", "Goomba", "マリオのクリボー"], epithet: "裏切りのわるいきのこ", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 32, spd: 27, form: "humanoid", species: "mr1goomba", s1: ["最初の敵の頭突き", 270, "earth"], d1: "最初の敵の頭突きで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["最初の敵の毒の胞子", 105, "earth"], d2: "最初の敵の毒の胞子で敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["クリボーの胞子", "自分が攻撃を受けたとき、25%の確率で攻撃者を毒状態にする。"] },
  { name: "ノコノコ", aliases: ["ノコノコ", "Koopa Troopa", "マリオのノコノコ"], epithet: "甲羅の兵士", classId: "hero", elementId: "metal", subElementId: "earth", hp: 182, atk: 33, spd: 35, form: "humanoid", species: "mr1koopa", s1: ["クッパ軍団の兵士のコウラアタック", 270, "metal"], d1: "クッパ軍団の兵士のコウラアタックで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["クッパ軍団の兵士の麻痺のコウラ", 105, "metal"], d2: "クッパ軍団の兵士の麻痺のコウラで敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["コウラスピン", "自分の技が命中したとき、10%の確率で敵全体に50のダメージを与える。"] },
  { name: "パックンフラワー", aliases: ["パックンフラワー", "Piranha Plant", "マリオのパックンフラワー"], epithet: "土管に潜む食虫植物", classId: "hero", elementId: "earth", subElementId: "wind", hp: 184, atk: 36, spd: 28, form: "humanoid", species: "mr1piranha", s1: ["土管の食虫植物の噛みつき", 270, "earth"], d1: "土管の食虫植物の噛みつきで敵1体を噛む。命中した敵のすばやさ段階を1下げる。", s2: ["土管の食虫植物の混乱の花粉", 105, "earth"], d2: "土管の食虫植物の混乱の花粉で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["土管の待ち伏せ", "戦闘開始時、敵全体のすばやさ段階を1下げる。"] },
  { name: "テレサ", aliases: ["テレサ", "Teresa", "マリオのテレサ"], epithet: "照れ屋の白いお化け", classId: "hero", elementId: "horror", subElementId: "wind", hp: 180, atk: 32, spd: 36, form: "humanoid", species: "mr1boo", s1: ["照れ屋のお化けの背後からの接近", 270, "horror"], d1: "照れ屋のお化けの背後からの接近で敵1体を襲う。命中した敵のすばやさ段階を1下げる。", s2: ["照れ屋のお化けの恐怖の笑い声", 105, "horror"], d2: "照れ屋のお化けの恐怖の笑い声で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["消えゆく笑い声", "自分が倒れたとき、敵全体を幻状態にする。"] },
  { name: "キングテレサ", aliases: ["キングテレサ", "King Boo", "マリオのキングテレサ"], epithet: "テレサたちの王", classId: "hero", elementId: "horror", subElementId: "dark", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "mr1kingboo", s1: ["テレサたちの王の王冠の一撃", 270, "horror"], d1: "テレサたちの王の王冠の一撃で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["テレサたちの王の王の呪い", 105, "horror"], d2: "テレサたちの王の王の呪いで敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["絵画のコレクション", "自分の技で敵を倒したとき、敵全体のこうげき段階を1下げる。"] },
  { name: "ヘイホー", aliases: ["ヘイホー", "Hey-Ho", "マリオのヘイホー"], epithet: "素顔は謎のシャイガイ", classId: "hero", elementId: "faker", subElementId: "wind", hp: 182, atk: 35, spd: 33, form: "humanoid", species: "mr1shyguy", s1: ["仮面のシャイガイの仮面アタック", 270, "faker"], d1: "仮面のシャイガイの仮面アタックで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["仮面のシャイガイの幻の仮面", 105, "faker"], d2: "仮面のシャイガイの幻の仮面で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["仮面の下の素顔", "自分の技が命中したとき、15%の確率で敵を封印状態にする。"] },
  { name: "マリオのジュゲム", aliases: ["マリオのジュゲム", "Lakitu", "スーパーマリオブラザーズのジュゲム"], epithet: "雲を操るナゾのカメ", classId: "hero", elementId: "wind", subElementId: "thunder", hp: 182, atk: 34, spd: 35, form: "humanoid", species: "mr1lakitu", s1: ["雲を操るカメのパイポ投げ", 270, "wind"], d1: "雲を操るカメのパイポ投げで敵1体を撃つ。命中した敵のすばやさ段階を1下げる。", s2: ["雲を操るカメの麻痺のパイポ", 105, "wind"], d2: "雲を操るカメの麻痺のパイポで敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["雲の上の追撃", "毎ターン開始時、30%の確率でランダムな敵1体に80のダメージを与える。"] },
  { name: "ハンマーブロス", aliases: ["ハンマーブロス", "Hammer Bro", "マリオのハンマーブロス"], epithet: "ハンマーを投げる双子の兄弟", classId: "hero", elementId: "battle", subElementId: "metal", hp: 186, atk: 38, spd: 30, form: "humanoid", species: "mr1hammerbro", s1: ["ハンマーを投げる双子のハンマー投げ", 270, "battle"], d1: "ハンマーを投げる双子のハンマー投げで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["ハンマーを投げる双子の凍えるハンマー", 105, "battle"], d2: "ハンマーを投げる双子の凍えるハンマーで敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["ハンマーの連投", "自分の技が命中したとき、20%の確率でもう一度同じ技で攻撃する。"] },
  { name: "ブンブン", aliases: ["ブンブン", "Boom Boom", "マリオのブンブン"], epithet: "砦を守る大柄なカメ", classId: "hero", elementId: "battle", subElementId: "earth", hp: 188, atk: 39, spd: 27, form: "humanoid", species: "mr1boomboom", s1: ["砦のボスの腕の振り回し", 270, "battle"], d1: "砦のボスの腕の振り回しで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["砦のボスの恐怖の突進", 105, "battle"], d2: "砦のボスの恐怖の突進で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["踏まれるたびの怒り", "自分が攻撃を受けたとき、自分のこうげき段階が1上がる（1ターンに1回まで）。"] },
  { name: "プンプン", aliases: ["プンプン", "Pom Pom", "マリオのプンプン"], epithet: "クッパ軍の紅一点", classId: "hero", elementId: "battle", subElementId: "wind", hp: 184, atk: 36, spd: 34, form: "humanoid", species: "mr1pompom", s1: ["クッパ軍のくノ一の手裏剣投げ", 270, "battle"], d1: "クッパ軍のくノ一の手裏剣投げで敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["クッパ軍のくノ一の幻の分身", 105, "battle"], d2: "クッパ軍のくノ一の幻の分身で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["プンプンの分身", "自分の技が命中したとき、20%の確率で分身を作り、次に受ける攻撃を1回だけ無効化する。"] },
  { name: "マリオのキャサリン", aliases: ["マリオのキャサリン", "Birdo", "スーパーマリオUSAのキャサリン"], epithet: "タマゴを吐くピンクの恐竜", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 186, atk: 37, spd: 31, form: "humanoid", species: "mr1birdo", s1: ["タマゴを吐くピンクの恐竜のタマゴ発射", 270, "lovely"], d1: "タマゴを吐くピンクの恐竜のタマゴ発射で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["タマゴを吐くピンクの恐竜の凍えるタマゴ", 105, "lovely"], d2: "タマゴを吐くピンクの恐竜の凍えるタマゴで敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["ピンクのタマゴ", "自分の技で敵を倒したとき、味方全体のHPを最大HPの10%回復する。"] }
];
export function generateMarioBatchCard1(name) {
  const def = MR1_DEFS.find((d) => d.name === name);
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
for (const def of MR1_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MR2_DEFS = [
  { name: "ワルイージ", aliases: ["ワルイージ", "Waluigi", "マリオのワルイージ"], epithet: "ルイージの宿敵", classId: "hero", elementId: "faker", subElementId: "dark", hp: 184, atk: 37, spd: 35, form: "humanoid", species: "mr2waluigi", s1: ["ルイージのライバルのワルイージスマッシュ", 270, "faker"], d1: "ルイージのライバルのワルイージスマッシュで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["ルイージのライバルのいたずらの罠", 105, "faker"], d2: "ルイージのライバルのいたずらの罠で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["ワルのいたずら", "自分の技が命中したとき、15%の確率で敵のすばやさ段階を1下げ、自分のすばやさ段階を1上げる。"] },
  { name: "ディディーコング", aliases: ["ディディーコング", "Diddy Kong", "マリオのディディーコング"], epithet: "ドンキーの良き相棒", classId: "hero", elementId: "battle", subElementId: "wind", hp: 186, atk: 36, spd: 36, form: "humanoid", species: "mr2diddy", s1: ["ドンキーコングの相棒のピーナッツ・ポップガン", 270, "battle"], d1: "ドンキーコングの相棒のピーナッツ・ポップガンで敵1体を撃ち抜く。命中した敵のこうげき段階を1下げる。", s2: ["ドンキーコングの相棒の恐怖のバレル", 105, "battle"], d2: "ドンキーコングの相棒の恐怖のバレルで敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["バナナの山", "戦闘開始時、味方全体のHPを最大HPの10%回復する。"] },
  { name: "キノピオ隊長", aliases: ["キノピオ隊長", "Captain Toad", "マリオのキノピオ隊長"], epithet: "宝探しの隊長", classId: "hero", elementId: "earth", subElementId: "light", hp: 182, atk: 32, spd: 30, form: "humanoid", species: "mr2captain", s1: ["キノピオ探検隊の隊長のつるはしアタック", 270, "earth"], d1: "キノピオ探検隊の隊長のつるはしアタックで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["キノピオ探検隊の隊長の幻のライト", 105, "earth"], d2: "キノピオ探検隊の隊長の幻のライトで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["探検隊の号令", "毎ターン開始時、20%の確率で味方全体のこうげき段階を1上げる。"] },
  { name: "ポリーン", aliases: ["ポリーン", "Pauline", "マリオのポリーン"], epithet: "歌う市長", classId: "hero", elementId: "lovely", subElementId: "light", hp: 180, atk: 33, spd: 34, form: "humanoid", species: "mr2pauline", s1: ["ニュードンクシティの市長のジャンプアップソング", 270, "lovely"], d1: "ニュードンクシティの市長のジャンプアップソングで敵1体を歌で打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ニュードンクシティの市長の眠りの歌声", 105, "lovely"], d2: "ニュードンクシティの市長の眠りの歌声で敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["ジャンプアップの歌声", "自分の技が命中したとき、15%の確率で味方全体のすばやさ段階を1上げる。"] },
  { name: "ボム兵", aliases: ["ボム兵", "Bob-omb", "マリオのボム兵"], epithet: "歩く爆弾", classId: "hero", elementId: "flame", subElementId: "metal", hp: 188, atk: 39, spd: 27, form: "humanoid", species: "mr2bobomb", s1: ["爆発する爆弾兵の自爆突進", 270, "flame"], d1: "爆発する爆弾兵の自爆突進で敵1体に突っ込む。命中した敵のこうげき段階を1下げる。", s2: ["爆発する爆弾兵の爆発の火花", 105, "flame"], d2: "爆発する爆弾兵の爆発の火花で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["ボム兵の自爆", "自分が倒れたとき、敵全体に100のダメージを与える。"] },
  { name: "トゲゾー", aliases: ["トゲゾー", "Spiny", "マリオのトゲゾー"], epithet: "トゲトゲの赤甲羅", classId: "hero", elementId: "metal", subElementId: "earth", hp: 184, atk: 35, spd: 28, form: "humanoid", species: "mr2spiny", s1: ["トゲ付きの赤甲羅のトゲアタック", 270, "metal"], d1: "トゲ付きの赤甲羅のトゲアタックで敵1体を刺す。命中した敵のこうげき段階を1下げる。", s2: ["トゲ付きの赤甲羅の麻痺のトゲ", 105, "metal"], d2: "トゲ付きの赤甲羅の麻痺のトゲで敵全体を刺す。命中すると中確率で敵を麻痺状態にする。", ab: ["トゲの反撃", "自分が攻撃を受けたとき、攻撃者に30のダメージを与える。"] },
  { name: "マリオのキラー", aliases: ["マリオのキラー", "Bullet Bill", "スーパーマリオブラザーズのキラー"], epithet: "空飛ぶ弾丸", classId: "hero", elementId: "wind", subElementId: "metal", hp: 182, atk: 38, spd: 36, form: "humanoid", species: "mr2bullet", s1: ["弾丸の敵の弾丸突進", 270, "wind"], d1: "弾丸の敵の弾丸突進で敵1体に突っ込む。命中した敵のすばやさ段階を1下げる。", s2: ["弾丸の敵の凍える弾丸", 105, "wind"], d2: "弾丸の敵の凍える弾丸で敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["弾丸の加速", "自分のすばやさ段階が上がっている間、自分の技の威力が1.3倍になる。"] },
  { name: "ボスパックン", aliases: ["ボスパックン", "Petey Piranha", "マリオのボスパックン"], epithet: "巨大な花の怪物", classId: "hero", elementId: "earth", subElementId: "flame", hp: 188, atk: 39, spd: 27, form: "humanoid", species: "mr2bosspiranha", s1: ["巨大な食虫植物の大きな噛みつき", 270, "earth"], d1: "巨大な食虫植物の大きな噛みつきで敵1体を噛む。命中した敵のこうげき段階を1下げる。", s2: ["巨大な食虫植物の毒の花粉", 105, "earth"], d2: "巨大な食虫植物の毒の花粉で敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["ドロドロパックン", "自分の技が命中したとき、20%の確率で敵全体を毒状態にする。"] },
  { name: "ゲッソー", aliases: ["ゲッソー", "Blooper", "マリオのゲッソー"], epithet: "海のしつこい追跡者", classId: "hero", elementId: "water", subElementId: "horror", hp: 182, atk: 34, spd: 33, form: "humanoid", species: "mr2blooper", s1: ["しつこいイカのインク弾", 270, "water"], d1: "しつこいイカのインク弾で敵1体を撃つ。命中した敵のすばやさ段階を1下げる。", s2: ["しつこいイカのインクの封印", 105, "water"], d2: "しつこいイカのインクの封印で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["イカスミの煙幕", "自分が攻撃を受けたとき、25%の確率で攻撃者を幻状態にする。"] },
  { name: "マリオのワンワン", aliases: ["マリオのワンワン", "Chain Chomp", "スーパーマリオブラザーズ3のワンワン"], epithet: "鎖の番犬", classId: "hero", elementId: "metal", subElementId: "battle", hp: 186, atk: 38, spd: 29, form: "humanoid", species: "mr2chainchomp", s1: ["鎖につながれた犬の鉄球の噛みつき", 270, "metal"], d1: "鎖につながれた犬の鉄球の噛みつきで敵1体を噛む。命中した敵のこうげき段階を1下げる。", s2: ["鎖につながれた犬の恐怖の噛みつき", 105, "metal"], d2: "鎖につながれた犬の恐怖の噛みつきで敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["鉄球の反撃", "自分が攻撃を受けたとき、受けたダメージの30%を攻撃者に返す。"] },
  { name: "ドッスン", aliases: ["ドッスン", "Thwomp", "マリオのドッスン"], epithet: "押し潰す石の顔", classId: "hero", elementId: "horror", subElementId: "earth", hp: 188, atk: 37, spd: 27, form: "humanoid", species: "mr2thwomp", s1: ["石のお化けの押し潰し", 270, "horror"], d1: "石のお化けの押し潰しで敵1体を潰す。命中した敵のこうげき段階を1下げる。", s2: ["石のお化けの呪いの落下", 105, "horror"], d2: "石のお化けの呪いの落下で敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["落下の衝撃", "戦闘開始時、敵全体に50のダメージを与える。"] },
  { name: "メット", aliases: ["メット", "Buzzy Beetle", "マリオのメット"], epithet: "火の玉を弾く甲羅", classId: "hero", elementId: "metal", subElementId: "earth", hp: 184, atk: 33, spd: 30, form: "humanoid", species: "mr2met", s1: ["硬い甲羅のカメの甲羅アタック", 270, "metal"], d1: "硬い甲羅のカメの甲羅アタックで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["硬い甲羅のカメの混乱の甲羅", 105, "metal"], d2: "硬い甲羅のカメの混乱の甲羅で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["甲羅の鉄壁", "自分が攻撃を受けたとき、15%の確率で受けるダメージを半分にする。"] },
  { name: "プクプク", aliases: ["プクプク", "Cheep Cheep", "マリオのプクプク"], epithet: "跳ねる赤い魚", classId: "hero", elementId: "water", subElementId: "wind", hp: 180, atk: 32, spd: 36, form: "humanoid", species: "mr2cheep", s1: ["水中の魚の体当たり", 270, "water"], d1: "水中の魚の体当たりで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["水中の魚の麻痺の跳ね", 105, "water"], d2: "水中の魚の麻痺の跳ねで敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["水中の跳躍", "毎ターン開始時、30%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "ハナチャン", aliases: ["ハナチャン", "Wiggler", "マリオのハナチャン"], epithet: "怒ると赤くなるイモムシ", classId: "hero", elementId: "lovely", subElementId: "earth", hp: 186, atk: 36, spd: 31, form: "humanoid", species: "mr2hanachan", s1: ["花のイモムシの体当たり", 270, "lovely"], d1: "花のイモムシの体当たりで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["花のイモムシの幻の花粉", 105, "lovely"], d2: "花のイモムシの幻の花粉で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["ハナチャンのまどろみ", "自分の技が命中したとき、15%の確率で敵をねむけ状態にする。"] },
  { name: "バッタン", aliases: ["バッタン", "Buster Beetle", "マリオのバッタン"], epithet: "白いブロックの投げ手", classId: "hero", elementId: "ice", subElementId: "metal", hp: 182, atk: 35, spd: 32, form: "humanoid", species: "mr2battan", s1: ["ブロックを投げるメットのブロック投げ", 270, "ice"], d1: "ブロックを投げるメットのブロック投げで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["ブロックを投げるメットの凍えるブロック", 105, "ice"], d2: "ブロックを投げるメットの凍えるブロックで敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["白いブロック", "自分の技が命中したとき、15%の確率で自分のこうげき段階が1上がる。"] },
  { name: "チョロプー", aliases: ["チョロプー", "Monty Mole", "マリオのチョロプー"], epithet: "ちょろちょろ追うモグラ", classId: "hero", elementId: "earth", subElementId: "wind", hp: 180, atk: 34, spd: 35, form: "humanoid", species: "mr2choropoo", s1: ["穴掘りのモグラの石投げ", 270, "earth"], d1: "穴掘りのモグラの石投げで敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["穴掘りのモグラの呪いの石つぶて", 105, "earth"], d2: "穴掘りのモグラの呪いの石つぶてで敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["モグラたたき", "自分の技で敵を倒したとき、敵全体のすばやさ段階を1下げる。"] }
];
export function generateMarioBatchCard2(name) {
  const def = MR2_DEFS.find((d) => d.name === name);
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
for (const def of MR2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MH1_DEFS = [
  { name: "モンスターハンターのリオレウス", aliases: ["モンスターハンターのリオレウス", "雄火竜", "火竜のリオレウス"], epithet: "天空の王者", classId: "hero", elementId: "flame", subElementId: "dragon", hp: 186, atk: 37, spd: 32, form: "humanoid", species: "mh1rathalos", s1: ["火竜の王の火球", 270, "flame"], d1: "火竜の王の火球で敵1体を焼く。命中した敵のこうげき段階を1下げる。", s2: ["火竜の王の爆炎ブレス", 105, "flame"], d2: "火竜の王の爆炎ブレスで敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["空の王の咆哮", "戦闘開始時、敵全体のこうげき段階を1下げる。"] },
  { name: "モンスターハンターのリオレイア", aliases: ["モンスターハンターのリオレイア", "雌火竜", "雌火竜のリオレイア"], epithet: "陸の女王", classId: "hero", elementId: "flame", subElementId: "earth", hp: 184, atk: 35, spd: 30, form: "humanoid", species: "mh1rathian", s1: ["雌火竜の女王のサマーソルト", 270, "flame"], d1: "雌火竜の女王のサマーソルトで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["雌火竜の女王の毒ブレス", 105, "flame"], d2: "雌火竜の女王の毒ブレスで敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["雌火竜の毒尾", "自分の技が命中したとき、20%の確率で敵を毒状態にする。"] },
  { name: "モンスターハンターのティガレックス", aliases: ["モンスターハンターのティガレックス", "轟竜", "轟竜のティガレックス"], epithet: "絶対強者", classId: "hero", elementId: "battle", subElementId: "earth", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "mh1tigrex", s1: ["轟竜の怒りの突進", 270, "battle"], d1: "轟竜の怒りの突進で敵1体に突っ込む。命中した敵のこうげき段階を1下げる。", s2: ["轟竜の咆哮", 105, "battle"], d2: "轟竜の咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["轟竜の怒り", "HPが半分以下になると、こうげきが1.4倍になる。"] },
  { name: "モンスターハンターのジンオウガ", aliases: ["モンスターハンターのジンオウガ", "雷狼竜", "雷狼竜のジンオウガ"], epithet: "雷狼の覇者", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 186, atk: 36, spd: 34, form: "humanoid", species: "mh1zinogre", s1: ["雷狼竜の帯電爪撃", 270, "thunder"], d1: "雷狼竜の帯電爪撃で敵1体を切り裂く。命中した敵のすばやさ段階を1下げる。", s2: ["雷狼竜の雷撃", 105, "thunder"], d2: "雷狼竜の雷撃で敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["超帯電状態", "自分の技が命中したとき、20%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "モンスターハンターのナルガクルガ", aliases: ["モンスターハンターのナルガクルガ", "迅竜", "迅竜のナルガクルガ"], epithet: "漆黒の疾風", classId: "hero", elementId: "wind", subElementId: "dark", hp: 182, atk: 35, spd: 38, form: "humanoid", species: "mh1nargacuga", s1: ["迅竜の棘尾回転", 270, "wind"], d1: "迅竜の棘尾回転で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["迅竜の隠密奇襲", 105, "wind"], d2: "迅竜の隠密奇襲で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["迅竜の隠密", "戦闘開始時、自分のすばやさ段階が1上がる。"] },
  { name: "ラギアクルス", aliases: ["ラギアクルス", "らぎあくるす", "Lagiacrus", "モンスターハンターのラギアクルス"], epithet: "海の王者", classId: "hero", elementId: "water", subElementId: "thunder", hp: 186, atk: 37, spd: 29, form: "humanoid", species: "mh1lagiacrus", s1: ["海竜の電撃ブレス", 270, "water"], d1: "海竜の電撃ブレスで敵1体を撃つ。命中した敵のすばやさ段階を1下げる。", s2: ["海竜の帯電", 105, "water"], d2: "海竜の帯電で敵全体を痺れさせる。命中すると中確率で敵を麻痺状態にする。", ab: ["海竜の帯電", "自分が攻撃を受けたとき、25%の確率で攻撃者を麻痺状態にする。"] },
  { name: "イビルジョー", aliases: ["イビルジョー", "Deviljho", "モンスターハンターのイビルジョー"], epithet: "喰らうもの", classId: "hero", elementId: "dragon", subElementId: "battle", hp: 188, atk: 39, spd: 27, form: "humanoid", species: "mh1deviljho", s1: ["恐暴竜の丸かじり", 270, "dragon"], d1: "恐暴竜の丸かじりで敵1体を喰らう。命中した敵のこうげき段階を1下げる。", s2: ["恐暴竜の龍属性ブレス", 105, "dragon"], d2: "恐暴竜の龍属性ブレスで敵全体を侵す。命中すると中確率で敵を呪い状態にする。", ab: ["恐暴竜の捕食", "自分の技で敵を倒したとき、自分のHPを最大HPの20%回復する。"] },
  { name: "ブラキディオス", aliases: ["ブラキディオス", "ぶらきでぃおす", "Brachydios", "モンスターハンターのブラキディオス"], epithet: "砕く拳の竜", classId: "hero", elementId: "earth", subElementId: "flame", hp: 186, atk: 38, spd: 28, form: "humanoid", species: "mh1brachydios", s1: ["砕竜の粘菌パンチ", 270, "earth"], d1: "砕竜の粘菌パンチで敵1体を殴る。命中した敵のこうげき段階を1下げる。", s2: ["砕竜の粘菌爆発", 105, "earth"], d2: "砕竜の粘菌爆発で敵全体を爆発に巻き込む。命中すると中確率で敵を混乱状態にする。", ab: ["粘菌の爆発", "自分が倒れたとき、敵全体に100のダメージを与える。"] },
  { name: "ゴア・マガラ", aliases: ["ゴア・マガラ", "ごあまがら", "Gore Magala", "モンスターハンターのゴア・マガラ"], epithet: "黒き蝕みの竜", classId: "hero", elementId: "horror", subElementId: "dark", hp: 184, atk: 36, spd: 31, form: "humanoid", species: "mh1goremagala", s1: ["黒蝕竜の狂竜波", 270, "horror"], d1: "黒蝕竜の狂竜波で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["黒蝕竜の狂竜ウイルス", 105, "horror"], d2: "黒蝕竜の狂竜ウイルスで敵全体を蝕む。命中すると中確率で敵を呪い状態にする。", ab: ["狂竜ウイルス", "自分の技が命中したとき、20%の確率で敵全体を呪い状態にする。"] },
  { name: "セルレギオス", aliases: ["セルレギオス", "せるれぎおす", "Seregios", "モンスターハンターのセルレギオス"], epithet: "千の刃を持つ竜", classId: "hero", elementId: "metal", subElementId: "wind", hp: 182, atk: 35, spd: 36, form: "humanoid", species: "mh1seregios", s1: ["千刃竜の刃鱗乱舞", 270, "metal"], d1: "千刃竜の刃鱗乱舞で敵1体を切り刻む。命中した敵のこうげき段階を1下げる。", s2: ["千刃竜の刃鱗の嵐", 105, "metal"], d2: "千刃竜の刃鱗の嵐で敵全体を切り刻む。命中すると中確率で敵を恐怖状態にする。", ab: ["千刃竜の刃鱗", "自分の技が命中したとき、15%の確率で敵のこうげき段階とすばやさ段階を1ずつ下げる。"] },
  { name: "ディノバルド", aliases: ["ディノバルド", "でぃのばるど", "Glavenus", "モンスターハンターのディノバルド"], epithet: "爆ぜる斬竜", classId: "hero", elementId: "battle", subElementId: "flame", hp: 186, atk: 38, spd: 29, form: "humanoid", species: "mh1glavenus", s1: ["斬竜の爆発斬り", 270, "battle"], d1: "斬竜の爆発斬りで敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["斬竜の爆発尾撃", 105, "battle"], d2: "斬竜の爆発尾撃で敵全体を爆発に巻き込む。命中すると中確率で敵を混乱状態にする。", ab: ["斬竜の研ぎ澄まし", "毎ターン開始時、20%の確率で自分のこうげき段階が1上がる。"] },
  { name: "タマミツネ", aliases: ["タマミツネ", "たまみつね", "Mizutsune", "モンスターハンターのタマミツネ"], epithet: "泡に舞う狐竜", classId: "hero", elementId: "water", subElementId: "lovely", hp: 180, atk: 33, spd: 36, form: "humanoid", species: "mh1mizutsune", s1: ["泡狐竜の泡の舞", 270, "water"], d1: "泡狐竜の泡の舞で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["泡狐竜の眠りの泡", 105, "water"], d2: "泡狐竜の眠りの泡で敵全体を包む。命中すると中確率で敵をねむけ状態にする。", ab: ["泡狐竜の泡", "自分が攻撃を受けたとき、20%の確率で攻撃者をねむけ状態にする。"] },
  { name: "アマツマガツチ", aliases: ["アマツマガツチ", "Amatsu", "モンスターハンターのアマツマガツチ"], epithet: "嵐を呼ぶ龍", classId: "hero", elementId: "dragon", subElementId: "wind", hp: 188, atk: 37, spd: 33, form: "humanoid", species: "mh1amatsu", s1: ["嵐龍の大嵐", 270, "dragon"], d1: "嵐龍の大嵐で敵1体を吹き飛ばす。命中した敵のすばやさ段階を1下げる。", s2: ["嵐龍の幻の嵐", 105, "dragon"], d2: "嵐龍の幻の嵐で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["嵐龍の嵐", "毎ターン開始時、20%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "クシャルダオラ", aliases: ["クシャルダオラ", "Kushala Daora", "モンスターハンターのクシャルダオラ"], epithet: "鋼の暴風", classId: "hero", elementId: "ice", subElementId: "wind", hp: 184, atk: 34, spd: 34, form: "humanoid", species: "mh1kushala", s1: ["鋼龍の暴風ブレス", 270, "ice"], d1: "鋼龍の暴風ブレスで敵1体を吹き飛ばす。命中した敵のすばやさ段階を1下げる。", s2: ["鋼龍の凍てつく竜巻", 105, "ice"], d2: "鋼龍の凍てつく竜巻で敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["鋼龍の風の鎧", "ぼうぎょが上がって受けるダメージが20%減る。"] },
  { name: "テオ・テスカトル", aliases: ["テオ・テスカトル", "Teostra", "モンスターハンターのテオ・テスカトル"], epithet: "炎の王", classId: "hero", elementId: "flame", subElementId: "dragon", hp: 188, atk: 38, spd: 30, form: "humanoid", species: "mh1teostra", s1: ["炎王龍の粉塵爆発", 270, "flame"], d1: "炎王龍の粉塵爆発で敵1体を爆発に巻き込む。命中した敵のこうげき段階を1下げる。", s2: ["炎王龍の爆塵の封印", 105, "flame"], d2: "炎王龍の爆塵の封印で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["炎王龍の粉塵", "自分の技が命中したとき、15%の確率で敵全体に50のダメージを与える。"] },
  { name: "キリン", aliases: ["キリン", "古龍キリン", "モンスターハンターのキリン"], epithet: "雷をまとう幻獣", classId: "hero", elementId: "thunder", subElementId: "ice", hp: 182, atk: 34, spd: 36, form: "humanoid", species: "mh1kirin", s1: ["幻獣の落雷", 270, "thunder"], d1: "幻獣の落雷で敵1体を撃つ。命中した敵のすばやさ段階を1下げる。", s2: ["幻獣の雷霆", 105, "thunder"], d2: "幻獣の雷霆で敵全体を撃つ。命中すると中確率で敵を麻痺状態にする。", ab: ["幻獣の雷衣", "自分のすばやさ段階が上がっている間、自分の技の威力が1.3倍になる。"] }
];
export function generateMonsterHunterBatchCard1(name) {
  const def = MH1_DEFS.find((d) => d.name === name);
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
for (const def of MH1_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MH2_DEFS = [
  { name: "ネルギガンテ", aliases: ["ネルギガンテ", "ねるぎがんて", "Nergigante", "モンスターハンターのネルギガンテ"], epithet: "古龍を喰らう龍", classId: "hero", elementId: "dragon", subElementId: "battle", hp: 186, atk: 38, spd: 31, form: "humanoid", species: "mh2nergigante", s1: ["滅尽龍の棘の乱撃", 270, "dragon"], d1: "滅尽龍の棘の乱撃で敵1体を刺す。命中した敵のこうげき段階を1下げる。", s2: ["滅尽龍の滅尽の棘雨", 105, "dragon"], d2: "滅尽龍の滅尽の棘雨で敵全体を刺す。命中すると中確率で敵を呪い状態にする。", ab: ["滅尽龍の再生", "HPが半分以下になると、自分の技の威力が1.3倍になる。"] },
  { name: "モンスターハンターのミラボレアス", aliases: ["モンスターハンターのミラボレアス", "黒龍ミラボレアス", "黒龍のミラボレアス"], epithet: "滅びの黒龍", classId: "hero", elementId: "flame", subElementId: "dragon", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "mh2fatalis", s1: ["黒龍の劫火", 270, "flame"], d1: "黒龍の劫火で敵1体を焼く。命中した敵のこうげき段階を1下げる。", s2: ["黒龍の黒炎ブレス", 105, "flame"], d2: "黒龍の黒炎ブレスで敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["禁忌の黒龍", "自分の技が命中したとき、25%の確率で敵全体のこうげき段階を1下げる。"] },
  { name: "アルバトリオン", aliases: ["アルバトリオン", "Alatreon", "モンスターハンターのアルバトリオン"], epithet: "破壊の象徴", classId: "hero", elementId: "ice", subElementId: "dragon", hp: 186, atk: 37, spd: 33, form: "humanoid", species: "mh2alatreon", s1: ["煌黒龍の属性変化斬", 270, "ice"], d1: "煌黒龍の属性変化斬で敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["煌黒龍の氷の審判", 105, "ice"], d2: "煌黒龍の氷の審判で敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["煌黒龍の属性変化", "毎ターン開始時、25%の確率で敵全体のこうげき段階を1下げる。"] },
  { name: "ラージャン", aliases: ["ラージャン", "Rajang", "モンスターハンターのラージャン"], epithet: "怒れる金獅子", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 184, atk: 38, spd: 34, form: "humanoid", species: "mh2rajang", s1: ["金獅子の金色の拳", 270, "thunder"], d1: "金獅子の金色の拳で敵1体を殴る。命中した敵のすばやさ段階を1下げる。", s2: ["金獅子の雷光咆哮", 105, "thunder"], d2: "金獅子の雷光咆哮で敵全体を怯えさせる。命中すると中確率で敵を麻痺状態にする。", ab: ["金獅子の怒り", "HPが半分以下になると、こうげきが1.5倍になる。"] },
  { name: "ディアブロス", aliases: ["ディアブロス", "Diablos", "モンスターハンターのディアブロス"], epithet: "砂漠を駆ける角竜", classId: "hero", elementId: "earth", subElementId: "battle", hp: 188, atk: 39, spd: 27, form: "humanoid", species: "mh2diablos", s1: ["角竜の角の突進", 270, "earth"], d1: "角竜の角の突進で敵1体に突っ込む。命中した敵のこうげき段階を1下げる。", s2: ["角竜の砂漠の咆哮", 105, "earth"], d2: "角竜の砂漠の咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["角竜の地中潜行", "自分が攻撃を受けたとき、30%の確率で攻撃者に30のダメージを与える。"] },
  { name: "イャンクック", aliases: ["イャンクック", "Yian Kut-Ku", "モンスターハンターのイャンクック"], epithet: "陽気な怪鳥", classId: "hero", elementId: "flame", subElementId: "wind", hp: 180, atk: 32, spd: 33, form: "humanoid", species: "mh2kutku", s1: ["怪鳥の火炎ブレス", 270, "flame"], d1: "怪鳥の火炎ブレスで敵1体を焼く。命中した敵のすばやさ段階を1下げる。", s2: ["怪鳥の耳をつんざく鳴き声", 105, "flame"], d2: "怪鳥の耳をつんざく鳴き声で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["怪鳥の耳", "自分の技が命中したとき、20%の確率で敵を混乱状態にする。"] },
  { name: "ゲリョス", aliases: ["ゲリョス", "Gypceros", "モンスターハンターのゲリョス"], epithet: "光る毒怪鳥", classId: "hero", elementId: "horror", subElementId: "wind", hp: 182, atk: 33, spd: 32, form: "humanoid", species: "mh2gypceros", s1: ["毒怪鳥の毒液ブレス", 270, "horror"], d1: "毒怪鳥の毒液ブレスで敵1体を侵す。命中した敵のこうげき段階を1下げる。", s2: ["毒怪鳥の毒の閃光", 105, "horror"], d2: "毒怪鳥の毒の閃光で敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["毒怪鳥の閃光", "自分が攻撃を受けたとき、30%の確率で攻撃者を混乱状態にする。"] },
  { name: "フルフル", aliases: ["フルフル", "Khezu", "モンスターハンターのフルフル"], epithet: "吸血の奇怪竜", classId: "hero", elementId: "thunder", subElementId: "water", hp: 180, atk: 32, spd: 30, form: "humanoid", species: "mh2khezu", s1: ["奇怪竜の放電", 270, "thunder"], d1: "奇怪竜の放電で敵1体を撃つ。命中した敵のすばやさ段階を1下げる。", s2: ["奇怪竜の帯電の霧", 105, "thunder"], d2: "奇怪竜の帯電の霧で敵全体を痺れさせる。命中すると中確率で敵を麻痺状態にする。", ab: ["奇怪竜の帯電", "自分の技が命中したとき、25%の確率で敵を麻痺状態にする。"] },
  { name: "バサルモス", aliases: ["バサルモス", "Basarios", "モンスターハンターのバサルモス"], epithet: "動く岩山", classId: "hero", elementId: "metal", subElementId: "earth", hp: 184, atk: 34, spd: 27, form: "humanoid", species: "mh2basarios", s1: ["岩竜の岩の体当たり", 270, "metal"], d1: "岩竜の岩の体当たりで敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["岩竜の岩の封圧", 105, "metal"], d2: "岩竜の岩の封圧で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["岩竜の硬い甲殻", "ぼうぎょが上がって受けるダメージが15%減る。"] },
  { name: "グラビモス", aliases: ["グラビモス", "Gravios", "モンスターハンターのグラビモス"], epithet: "灼熱の鎧竜", classId: "hero", elementId: "earth", subElementId: "flame", hp: 188, atk: 37, spd: 27, form: "humanoid", species: "mh2gravios", s1: ["鎧竜の熱線", 270, "earth"], d1: "鎧竜の熱線で敵1体を焼く。命中した敵のこうげき段階を1下げる。", s2: ["鎧竜の灼熱の熱線", 105, "earth"], d2: "鎧竜の灼熱の熱線で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["鎧竜の灼熱の鎧", "自分の技が命中したとき、20%の確率で敵全体に30のダメージを与える。"] },
  { name: "オオナズチ", aliases: ["オオナズチ", "Chameleos", "モンスターハンターのオオナズチ"], epithet: "霧に消える霞龍", classId: "hero", elementId: "wind", subElementId: "horror", hp: 182, atk: 34, spd: 35, form: "humanoid", species: "mh2chameleos", s1: ["霞龍の霧の奇襲", 270, "wind"], d1: "霞龍の霧の奇襲で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["霞龍の眠りの霧", 105, "wind"], d2: "霞龍の眠りの霧で敵全体を包む。命中すると中確率で敵をねむけ状態にする。", ab: ["霞龍の透明化", "戦闘開始時、自分のすばやさ段階が2上がる。"] },
  { name: "ナナ・テスカトリ", aliases: ["ナナ・テスカトリ", "Lunastra", "モンスターハンターのナナ・テスカトリ"], epithet: "炎の妃", classId: "hero", elementId: "flame", subElementId: "wind", hp: 186, atk: 36, spd: 34, form: "humanoid", species: "mh2lunastra", s1: ["炎妃龍の熱風", 270, "flame"], d1: "炎妃龍の熱風で敵1体を焼く。命中した敵のすばやさ段階を1下げる。", s2: ["炎妃龍の陽炎の舞", 105, "flame"], d2: "炎妃龍の陽炎の舞で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["炎妃龍の蒼炎", "自分の技が命中したとき、20%の確率で敵全体を幻状態にする。"] },
  { name: "シャガルマガラ", aliases: ["シャガルマガラ", "しゃがるまがら", "Shagaru Magala", "モンスターハンターのシャガルマガラ"], epithet: "天を廻る龍", classId: "hero", elementId: "horror", subElementId: "dark", hp: 188, atk: 38, spd: 32, form: "humanoid", species: "mh2shagaru", s1: ["天廻龍の狂竜の光", 270, "horror"], d1: "天廻龍の狂竜の光で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["天廻龍の狂竜の鱗粉", 105, "horror"], d2: "天廻龍の狂竜の鱗粉で敵全体を蝕む。命中すると中確率で敵を呪い状態にする。", ab: ["天廻龍の狂竜ウイルス", "自分の技が命中したとき、20%の確率で敵全体を恐怖状態にする。"] },
  { name: "バルファルク", aliases: ["バルファルク", "ばるふぁるく", "Valstrax", "モンスターハンターのバルファルク"], epithet: "彗星の如き龍", classId: "hero", elementId: "dragon", subElementId: "wind", hp: 184, atk: 36, spd: 38, form: "humanoid", species: "mh2valstrax", s1: ["天彗龍の彗星突撃", 270, "dragon"], d1: "天彗龍の彗星突撃で敵1体に突っ込む。命中した敵のすばやさ段階を1下げる。", s2: ["天彗龍の彗星の衝撃", 105, "dragon"], d2: "天彗龍の彗星の衝撃で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["天彗龍の龍気", "戦闘開始時、自分のこうげき段階が1上がる。"] },
  { name: "マガイマガド", aliases: ["マガイマガド", "まがいまがど", "Magnamalo", "モンスターハンターのマガイマガド"], epithet: "鬼火をまとう怨虎", classId: "hero", elementId: "battle", subElementId: "flame", hp: 186, atk: 37, spd: 35, form: "humanoid", species: "mh2magnamalo", s1: ["怨虎竜の鬼火斬り", 270, "battle"], d1: "怨虎竜の鬼火斬りで敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["怨虎竜の鬼火の爆裂", 105, "battle"], d2: "怨虎竜の鬼火の爆裂で敵全体を爆発に巻き込む。命中すると中確率で敵を混乱状態にする。", ab: ["怨虎竜の鬼火", "自分の技で敵を倒したとき、敵全体に50のダメージを与える。"] },
  { name: "メル・ゼナ", aliases: ["メル・ゼナ", "めるぜな", "Malzeno", "モンスターハンターのメル・ゼナ"], epithet: "精気を吸う銀龍", classId: "hero", elementId: "dark", subElementId: "dragon", hp: 184, atk: 35, spd: 36, form: "humanoid", species: "mh2malzeno", s1: ["爵銀龍の血の爪", 270, "dark"], d1: "爵銀龍の血の爪で敵1体を切り裂く。命中した敵のこうげき段階を1下げる。", s2: ["爵銀龍の精気吸収", 105, "dark"], d2: "爵銀龍の精気吸収で敵全体を侵す。命中すると中確率で敵を封印状態にする。", ab: ["爵銀龍の吸血", "自分の技で敵を倒したとき、自分のHPを最大HPの30%回復する。"] }
];
export function generateMonsterHunterBatchCard2(name) {
  const def = MH2_DEFS.find((d) => d.name === name);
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
for (const def of MH2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var WT1_DEFS = [
  { name: "ゲラルト", aliases: ["ゲラルト", "Geralt of Rivia", "ウィッチャーのゲラルト"], epithet: "白狼", classId: "hero", elementId: "battle", subElementId: "metal", hp: 188, atk: 39, spd: 34, form: "humanoid", species: "wt1geralt", s1: ["白狼の銀の剣舞", 270, "battle"], d1: "白狼の銀の剣舞で敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["白狼の狼の遠吠え", 105, "battle"], d2: "白狼の狼の遠吠えで敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["白狼の銀の剣", "自分の技が命中したとき、20%の確率で敵のすばやさ段階を1下げる。"] },
  { name: "シリ", aliases: ["シリ", "Ciri", "ウィッチャーのシリ"], epithet: "運命の子", classId: "hero", elementId: "wind", subElementId: "dark", hp: 186, atk: 37, spd: 38, form: "humanoid", species: "wt1ciri", s1: ["燕の時空斬り", 270, "wind"], d1: "燕の時空斬りで敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["燕の古き血脈の閃き", 105, "wind"], d2: "燕の古き血脈の閃きで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["時空の淑女の瞬間移動", "自分が攻撃を受けたとき、30%の確率で受けるダメージを0にする。"] },
  { name: "イェネファー", aliases: ["イェネファー", "Yennefer of Vengerberg", "ウィッチャーのイェネファー"], epithet: "紫瞳の魔女", classId: "hero", elementId: "dark", subElementId: "wind", hp: 184, atk: 36, spd: 33, form: "humanoid", species: "wt1yennefer", s1: ["紫の魔女の混沌の魔法", 270, "dark"], d1: "紫の魔女の混沌の魔法で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["紫の魔女のライラックの呪い", 105, "dark"], d2: "紫の魔女のライラックの呪いで敵全体を蝕む。命中すると中確率で敵を呪い状態にする。", ab: ["ライラックの魔女の願い", "毎ターン開始時、20%の確率で自分のHPを最大HPの10%回復する。"] },
  { name: "トリス・メリゴールド", aliases: ["トリス・メリゴールド", "Triss Merigold", "ウィッチャーのトリス・メリゴールド"], epithet: "丘の十四番目", classId: "hero", elementId: "flame", subElementId: "water", hp: 182, atk: 34, spd: 32, form: "humanoid", species: "wt1triss", s1: ["丘の魔女の火の矢", 270, "flame"], d1: "丘の魔女の火の矢で敵1体を焼く。命中した敵のすばやさ段階を1下げる。", s2: ["丘の魔女の燃える薬瓶", 105, "flame"], d2: "丘の魔女の燃える薬瓶で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["マリボルの魔女の回復薬", "自分の技が命中したとき、与えたダメージの15%を自分のHPとして回復する。"] },
  { name: "ヴェセミル", aliases: ["ヴェセミル", "Vesemir", "ウィッチャーのヴェセミル"], epithet: "狼流派の長老", classId: "hero", elementId: "battle", subElementId: "earth", hp: 186, atk: 35, spd: 27, form: "humanoid", species: "wt1vesemir", s1: ["狼の師匠の老練な一太刀", 270, "battle"], d1: "狼の師匠の老練な一太刀で敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["狼の師匠の印の封印", 105, "battle"], d2: "狼の師匠の印の封印で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["狼の師匠の教え", "戦闘開始時、味方全体のこうげき段階が1上がる。"] },
  { name: "ランバート", aliases: ["ランバート", "Lambert of Kaer Morhen", "ウィッチャーのランバート"], epithet: "毒舌の若狼", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 184, atk: 38, spd: 36, form: "humanoid", species: "wt1lambert", s1: ["毒舌の狼のアードの衝撃", 270, "thunder"], d1: "毒舌の狼のアードの衝撃で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["毒舌の狼の痺れる罵倒", 105, "thunder"], d2: "毒舌の狼の痺れる罵倒で敵全体を痺れさせる。命中すると中確率で敵を麻痺状態にする。", ab: ["毒舌の狼の逆上", "自分が攻撃を受けたとき、25%の確率で自分のこうげき段階が1上がる。"] },
  { name: "エスケル", aliases: ["エスケル", "Eskel", "ウィッチャーのエスケル"], epithet: "傷跡の狼", classId: "hero", elementId: "earth", subElementId: "battle", hp: 186, atk: 36, spd: 30, form: "humanoid", species: "wt1eskel", s1: ["傷跡の狼の重い斬撃", 270, "earth"], d1: "傷跡の狼の重い斬撃で敵1体を斬る。命中した敵のこうげき段階を1下げる。", s2: ["傷跡の狼の北風の爆弾", 105, "earth"], d2: "傷跡の狼の北風の爆弾で敵全体を冷やす。命中すると中確率で敵を凍結状態にする。", ab: ["傷跡の狼の魔法の手", "自分の技が命中したとき、15%の確率で敵を凍結状態にする。"] },
  { name: "ダンディライオン", aliases: ["ダンディライオン", "Dandelion", "ウィッチャーのダンディライオン"], epithet: "吟遊詩人の子爵", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 180, atk: 32, spd: 35, form: "humanoid", species: "wt1dandelion", s1: ["吟遊詩人の華麗な短剣", 270, "lovely"], d1: "吟遊詩人の華麗な短剣で敵1体を刺す。命中した敵のすばやさ段階を1下げる。", s2: ["吟遊詩人の惑わしの歌声", 105, "lovely"], d2: "吟遊詩人の惑わしの歌声で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["吟遊詩人の叙事詩", "味方にゲラルトがいるとき、自分の技の威力が1.3倍になる。"] },
  { name: "エミール・レジス", aliases: ["エミール・レジス", "Regis", "ウィッチャーのエミール・レジス"], epithet: "理髪外科医の吸血鬼", classId: "hero", elementId: "horror", subElementId: "dark", hp: 184, atk: 35, spd: 31, form: "humanoid", species: "wt1regis", s1: ["高等吸血鬼の血の爪", 270, "horror"], d1: "高等吸血鬼の血の爪で敵1体を切り裂く。命中した敵のこうげき段階を1下げる。", s2: ["高等吸血鬼の眠りの眼差し", 105, "horror"], d2: "高等吸血鬼の眠りの眼差しで敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["高等吸血鬼の霧化", "自分が攻撃を受けたとき、25%の確率で攻撃者をねむけ状態にする。"] },
  { name: "レソ", aliases: ["レソ", "Letho of Gulet", "ウィッチャーのレソ"], epithet: "蛇流派の暗殺者", classId: "hero", elementId: "metal", subElementId: "horror", hp: 188, atk: 39, spd: 28, form: "humanoid", species: "wt1letho", s1: ["王殺しの毒の短剣", 270, "metal"], d1: "王殺しの毒の短剣で敵1体を刺す。命中した敵のすばやさ段階を1下げる。", s2: ["王殺しの蛇の毒霧", 105, "metal"], d2: "王殺しの蛇の毒霧で敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["蛇流派の毒", "自分の技が命中したとき、20%の確率で敵を毒状態にする。"] },
  { name: "ミルヴァ", aliases: ["ミルヴァ", "Milva", "ウィッチャーのミルヴァ"], epithet: "赤い鳶の射手", classId: "hero", elementId: "wind", subElementId: "earth", hp: 182, atk: 33, spd: 37, form: "humanoid", species: "wt1milva", s1: ["赤い鳶の必中の矢", 270, "wind"], d1: "赤い鳶の必中の矢で敵1体を射抜く。命中した敵のすばやさ段階を1下げる。", s2: ["赤い鳶の痺れる矢の雨", 105, "wind"], d2: "赤い鳶の痺れる矢の雨で敵全体を射る。命中すると中確率で敵を麻痺状態にする。", ab: ["赤い鳶の矢の雨", "自分の技が命中したとき、25%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "フィリパ・エイルハート", aliases: ["フィリパ・エイルハート", "Philippa Eilhart", "ウィッチャーのフィリパ・エイルハート"], epithet: "フクロウの女主人", classId: "hero", elementId: "ice", subElementId: "dark", hp: 184, atk: 35, spd: 34, form: "humanoid", species: "wt1philippa", s1: ["フクロウの魔女の氷の爪", 270, "ice"], d1: "フクロウの魔女の氷の爪で敵1体を切り裂く。命中した敵のこうげき段階を1下げる。", s2: ["フクロウの魔女の幻の羽ばたき", 105, "ice"], d2: "フクロウの魔女の幻の羽ばたきで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["フクロウの魔女の変身", "自分が攻撃を受けたとき、30%の確率で攻撃者を幻状態にする。"] },
  { name: "エムヒル・ヴァル・エムレイス", aliases: ["エムヒル・ヴァル・エムレイス", "Emhyr var Emreis", "ウィッチャーのエムヒル・ヴァル・エムレイス"], epithet: "墓に踊る白炎", classId: "hero", elementId: "dark", subElementId: "flame", hp: 188, atk: 38, spd: 29, form: "humanoid", species: "wt1emhyr", s1: ["白炎の皇帝の黒き号令", 270, "dark"], d1: "白炎の皇帝の黒き号令で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["白炎の皇帝の恐怖の白炎", 105, "dark"], d2: "白炎の皇帝の恐怖の白炎で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["白炎の皇帝の勅命", "毎ターン開始時、25%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "ゾルタン・チヴェイ", aliases: ["ゾルタン・チヴェイ", "Zoltan Chivay", "ウィッチャーのゾルタン・チヴェイ"], epithet: "陽気なドワーフ", classId: "hero", elementId: "metal", subElementId: "earth", hp: 182, atk: 34, spd: 30, form: "humanoid", species: "wt1zoltan", s1: ["マハカムのドワーフのシヒルの斬撃", 270, "metal"], d1: "マハカムのドワーフのシヒルの斬撃で敵1体を斬る。命中した敵のすばやさ段階を1下げる。", s2: ["マハカムのドワーフの酔いどれの罵声", 105, "metal"], d2: "マハカムのドワーフの酔いどれの罵声で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["マハカムのドワーフのグウェント", "自分の技が命中したとき、20%の確率で自分のこうげき段階が1上がる。"] },
  { name: "ウィッチャーのプリシラ", aliases: ["ウィッチャーのプリシラ", "Priscilla", "カロネッタ"], epithet: "ノヴィグラドの歌姫", classId: "hero", elementId: "lovely", subElementId: "light", hp: 180, atk: 32, spd: 36, form: "humanoid", species: "wt1priscilla", s1: ["カロネッタの狼の嵐", 270, "lovely"], d1: "カロネッタの狼の嵐で敵1体を打つ。命中した敵のすばやさ段階を1下げる。", s2: ["カロネッタの子守唄", 105, "lovely"], d2: "カロネッタの子守唄で敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["カロネッタの歌声", "自分の技が命中したとき、20%の確率で敵をねむけ状態にする。"] },
  { name: "ヴィルゲフォルツ", aliases: ["ヴィルゲフォルツ", "Vilgefortz", "ウィッチャーのヴィルゲフォルツ"], epithet: "影の黒幕", classId: "hero", elementId: "flame", subElementId: "dark", hp: 186, atk: 37, spd: 32, form: "humanoid", species: "wt1vilgefortz", s1: ["裏切りの魔術師の杖の一撃", 270, "flame"], d1: "裏切りの魔術師の杖の一撃で敵1体を打つ。命中した敵のこうげき段階を1下げる。", s2: ["裏切りの魔術師の毒の実験", 105, "flame"], d2: "裏切りの魔術師の毒の実験で敵全体を侵す。命中すると中確率で敵を毒状態にする。", ab: ["影の黒幕の実験", "自分の技で敵を倒したとき、敵全体に80のダメージを与える。"] }
];
export function generateWitcherBatchCard1(name) {
  const def = WT1_DEFS.find((d) => d.name === name);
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
for (const def of WT1_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MAME_DEFS = [
  { name: "まめこ", aliases: ["まめこ", "Mameko"], epithet: "ペットと暮らす漫画家", classId: "hero", elementId: "lovely", subElementId: "earth", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "mkmameko", s1: ["渾身の一コマ", 250, "lovely"], d1: "渾身の一コマで敵1体を打ち抜く。命中した敵のすばやさ段階を1下げる。", s2: ["ペット自慢", 100, "lovely"], d2: "自慢のペットたちの写真を見せて敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["みんなの飼い主", "戦闘開始時、味方全員のこうげき段階が1上がる。ぼうぎょが上がって受けるダメージが15%減る。"] },
  { name: "こまち", aliases: ["こまち", "Komachi"], epithet: "元気な同居犬", classId: "hero", elementId: "earth", subElementId: "wind", hp: 168, atk: 32, spd: 33, form: "beast", species: "mkkomachi", s1: ["こまちラッシュ", 260, "earth"], d1: "元気いっぱいのラッシュで敵1体を攻撃する。命中すると自分のすばやさ段階が1上がる。", s2: ["おもちゃの雨", 105, "wind"], d2: "おもちゃをばらまいて敵全体を攻撃する。命中した敵のこうげき段階を1下げる。", ab: ["元気いっぱい", "自分のHPが半分以下になると、こうげきが1.4倍になる。"] },
  { name: "メロ", aliases: ["メロ", "Mero"], epithet: "マイペースな同居猫", classId: "hero", elementId: "creepy", subElementId: "lovely", hp: 155, atk: 29, spd: 36, form: "beast", species: "mkmero", s1: ["メロの猫パンチ", 240, "creepy"], d1: "気まぐれな猫パンチで敵1体を打つ。与えたダメージの半分を自分のHPとして回復する。", s2: ["のんびり毛づくろい", 110, "lovely"], d2: "のんびり毛づくろいして味方全員のHPを110回復する。", ab: ["マイペースな猫", "ぼうぎょが上がって受けるダメージが15%減る。自分の技が命中するたび、25%の確率で敵をねむけ状態にする。"] },
  { name: "タビ", aliases: ["タビ", "Tabi"], epithet: "おでかけ上手な同居猫", classId: "hero", elementId: "water", subElementId: "earth", hp: 163, atk: 31, spd: 33, form: "beast", species: "mktabi", s1: ["タビのおでかけダッシュ", 250, "water"], d1: "麦わら帽子を押さえて敵1体に全力ダッシュで体当たりする。命中すると自分のすばやさ段階が1上がる。", s2: ["水筒シャワー", 105, "water"], d2: "青い水筒の水をまき散らして敵全体を攻撃する。命中した敵のすばやさ段階を1下げる。", ab: ["おでかけ日和", "戦闘開始時、味方全員のすばやさ段階が1上がる。"] }
];
export function generateMameBatchCard(name) {
  const def = MAME_DEFS.find((d) => d.name === name);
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
for (const def of MAME_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var DQM_DEFS = [
  { name: "メタルスライム", aliases: ["メタルスライム", "Metal Slime"], epithet: "鋼のスライム", classId: "monster", elementId: "metal", subElementId: "wind", hp: 150, atk: 26, spd: 40, form: "slime", species: "dqmetalslime", s1: ["メタルボディの体当たり", 210, "metal"], d1: "鋼の体で敵1体に体当たりする。命中すると自分のすばやさ段階が1上がる。", s2: ["メラ", 150, "flame"], d2: "小さな火の玉で敵1体を遠距離から焼く。命中すると中確率でやけど状態にする。", ab: ["メタルの体", "ぼうぎょが上がって受けるダメージが40%減る。常に先手で攻撃する。"] },
  { name: "プラチナキング", aliases: ["プラチナキング", "Platinum King"], epithet: "宝石の王", classId: "monster", elementId: "metal", subElementId: "light", hp: 300, atk: 40, spd: 34, form: "slime", species: "dqplatinumking", s1: ["プラチナの圧殺", 270, "metal"], d1: "宝石の体で敵1体を押し潰す。命中すると敵のこうげき段階を1下げる。", s2: ["マヌーサの輝き", 110, "light"], d2: "まばゆい宝石の輝きで敵全体を包む。命中すると中確率で幻状態にする。", ab: ["宝石の王", "戦闘開始時、味方全員のすばやさ段階が1上がる。自分の技が命中するたび、与えたダメージの10%を自分のHPとして回復する。"] },
  { name: "メタルドラゴン", aliases: ["メタルドラゴン", "Metal Dragon"], epithet: "鋼鉄の竜", classId: "monster", elementId: "metal", subElementId: "dragon", hp: 190, atk: 36, spd: 22, form: "dragon", species: "dqmetaldragon", s1: ["メタルクロー", 250, "metal"], d1: "鋼鉄の爪で敵1体を切り裂く。命中すると敵のすばやさ段階を1下げる。", s2: ["かえんの息吹", 110, "flame"], d2: "炎の息吹で敵全体を焼く。命中すると中確率でやけど状態にする。", ab: ["鋼鉄の鱗", "ぼうぎょが上がって受けるダメージが20%減る。HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "キラーマジンガ", aliases: ["キラーマジンガ", "Overkilling Machine", "Killer Mazinga"], epithet: "伝説の機械戦士", classId: "monster", elementId: "metal", subElementId: "battle", hp: 185, atk: 37, spd: 30, form: "robot", species: "dqmazinger", s1: ["ミリオンキラーアタック", 260, "metal"], d1: "全身の武器で敵1体を攻撃する。敵のHPが半分以下のとき、威力が1.5倍になる。", s2: ["ボウガン連射", 110, "metal"], d2: "ボウガンを連射して敵全体を攻撃する。命中した敵のすばやさ段階を1下げる。", ab: ["伝説の機械戦士", "戦闘開始時、自分のこうげき段階が1上がる。自分の技が命中したとき、25%の確率で敵のバフを1つ消す。"] },
  { name: "ドラゴンキッズ", aliases: ["ドラゴンキッズ", "Dragon Kids"], epithet: "小さな竜の子", classId: "monster", elementId: "dragon", subElementId: "wind", hp: 160, atk: 30, spd: 32, form: "dragon", species: "dqdrakid", s1: ["かみつき", 230, "dragon"], d1: "小さな牙で敵1体に噛みつく。命中すると自分のこうげき段階が1上がる。", s2: ["ちいさなかえん", 105, "flame"], d2: "小さな炎の息吹で敵全体を焼く。命中すると中確率でやけど状態にする。", ab: ["ドラゴンの血", "自分の技が命中したとき、25%の確率で敵を恐怖状態にする。"] },
  { name: "ベホマスライム", aliases: ["ベホマスライム", "Cureslime"], epithet: "回復の触手", classId: "priest", elementId: "water", subElementId: "light", hp: 165, atk: 24, spd: 26, form: "octopus", species: "dqbehoma", s1: ["ベホマ", 150, "light"], d1: "回復の光で味方1体のHPを150回復する。", s2: ["触手のムチ", 200, "water"], d2: "無数の触手で敵1体を打つ。命中すると敵のすばやさ段階を1下げる。", ab: ["回復の触手", "毎ターン、味方全員のHPを最大HPの5%回復する。"] },
  { name: "スライムつむり", aliases: ["スライムつむり", "Shell Slime"], epithet: "殻持ちスライム", classId: "monster", elementId: "water", subElementId: "earth", hp: 175, atk: 27, spd: 18, form: "slime", species: "dqtsumuri", s1: ["つむりの体当たり", 220, "water"], d1: "殻ごと敵1体に体当たりする。自分のHPが半分より多いとき、威力が1.5倍になる。", s2: ["殻の反撃", 110, "earth"], d2: "硬い殻で敵全体を跳ね返す。命中した敵のこうげき段階を1下げる。", ab: ["かたい殻", "ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "しびれくらげ", aliases: ["しびれくらげ", "Shibire Kurage"], epithet: "感電くらげ", classId: "monster", elementId: "water", subElementId: "thunder", hp: 155, atk: 28, spd: 30, form: "octopus", species: "dqkurage", s1: ["しびれ触手", 230, "thunder"], d1: "電撃の触手で敵1体を打つ。命中すると中確率で麻痺状態にする。", s2: ["くらげの群れ", 105, "water"], d2: "くらげの群れで敵全体を包む。命中すると中確率で麻痺状態にする。", ab: ["感電体質", "自分の技が命中したとき、25%の確率で敵のすばやさ段階を1下げる。"] },
  { name: "おどるほうせき", aliases: ["おどるほうせき", "Gem Jamboree", "Dancing Jewel"], epithet: "踊る財宝袋", classId: "monster", elementId: "lovely", subElementId: "faker", hp: 160, atk: 29, spd: 33, form: "beast", species: "dqodoru", s1: ["宝石の体当たり", 240, "lovely"], d1: "宝石の詰まった体で敵1体に体当たりする。命中すると敵のこうげき段階を1下げる。", s2: ["ふしぎなおどり", 100, "faker"], d2: "ふしぎなおどりで敵全体を惑わす。命中すると中確率で混乱状態にする。", ab: ["きらめく宝石", "戦闘開始時、敵全員のすばやさ段階が1下がる。"] },
  { name: "アトラス", aliases: ["アトラス", "Atlas"], epithet: "ハーゴンのしもべ", classId: "monster", elementId: "battle", subElementId: "earth", hp: 195, atk: 38, spd: 20, form: "humanoid", species: "dqatlas", s1: ["痛恨の一撃", 270, "battle"], d1: "棍棒で敵1体を打つ。自分のHPが1/3以下のとき、威力が1.5倍になる。", s2: ["大地の轟き", 110, "earth"], d2: "大地を揺るがして敵全体を攻撃する。命中した敵のこうげき段階を1下げる。", ab: ["ハーゴンのしもべ", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "サイクロプス", aliases: ["サイクロプス", "Cyclops"], epithet: "一つ目の巨人", classId: "monster", elementId: "battle", subElementId: "earth", hp: 190, atk: 37, spd: 21, form: "humanoid", species: "dqcyclops", s1: ["巨大な棍棒", 260, "battle"], d1: "巨大な棍棒で敵1体を打つ。命中すると敵のこうげき段階を1下げる。", s2: ["巨人の足踏み", 110, "earth"], d2: "地面を踏み鳴らして敵全体を攻撃する。命中した敵のすばやさ段階を1下げる。", ab: ["一つ目の巨人", "自分の技が命中したとき、25%の確率で敵を恐怖状態にする。"] },
  { name: "トロル", aliases: ["トロル", "Troll"], epithet: "再生の棍棒使い", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 34, spd: 19, form: "humanoid", species: "dqtroll", s1: ["トロルの棍棒", 240, "battle"], d1: "重い棍棒で敵1体を打つ。命中すると与えたダメージの10%を自分のHPとして回復する。", s2: ["痛恨の連撃", 105, "battle"], d2: "棍棒の連撃で敵全体を攻撃する。命中した敵のすばやさ段階を1下げる。", ab: ["再生体質", "毎ターン終了時、自分のHPを最大HPの5%回復する。"] },
  { name: "ボストロル", aliases: ["ボストロル", "Boss Troll"], epithet: "トロルの王", classId: "monster", elementId: "battle", subElementId: "dark", hp: 195, atk: 38, spd: 22, form: "humanoid", species: "dqbosstroll", s1: ["ボストロルの鉄槌", 260, "battle"], d1: "巨大な鉄槌で敵1体を打つ。命中すると敵のこうげき段階を1下げる。", s2: ["闇の雄叫び", 110, "dark"], d2: "闇の雄叫びで敵全体を攻撃する。命中すると中確率で恐怖状態にする。", ab: ["トロルの王", "HPが半分以下になると、こうげきが1.5倍になる。毎ターン終了時、自分のHPを最大HPの5%回復する。"] },
  { name: "ストーンマン", aliases: ["ストーンマン", "Stoneman", "Stone Man"], epithet: "岩の巨人", classId: "monster", elementId: "earth", subElementId: "metal", hp: 190, atk: 33, spd: 15, form: "golem", species: "dqstoneman", s1: ["岩石の拳", 250, "earth"], d1: "岩の拳で敵1体を打つ。命中すると敵のすばやさ段階を1下げる。", s2: ["岩なだれ", 110, "earth"], d2: "岩を雪崩のように落として敵全体を攻撃する。命中した敵のこうげき段階を1下げる。", ab: ["石の体", "ぼうぎょが上がって受けるダメージが20%減る。"] },
  { name: "バズズ", aliases: ["バズズ", "Bazuzu"], epithet: "破壊神のしもべ", classId: "monster", elementId: "dark", subElementId: "horror", hp: 180, atk: 36, spd: 31, form: "beast", species: "dqbazuzu", s1: ["デビルクロー", 250, "dark"], d1: "鋭い爪で敵1体を切り裂く。命中すると与えたダメージの25%を自分のHPとして回復する。", s2: ["こごえるふぶき", 110, "ice"], d2: "凍てつく吹雪で敵全体を攻撃する。命中すると中確率で凍結状態にする。", ab: ["破壊神のしもべ", "自分の技が命中したとき、25%の確率で敵を呪い状態にする。"] },
  { name: "キングレオ", aliases: ["キングレオ", "King Leo", "Keeleon"], epithet: "四本腕の獣王", classId: "monster", elementId: "battle", subElementId: "horror", hp: 190, atk: 37, spd: 28, form: "beast", species: "dqkingleo", s1: ["レオの爪", 260, "battle"], d1: "四本腕の爪で敵1体を切り裂く。命中すると自分のこうげき段階が1上がる。", s2: ["獣王の咆哮", 110, "battle"], d2: "獣王の咆哮で敵全体を攻撃する。命中すると中確率で恐怖状態にする。", ab: ["四本腕の獣王", "敵のHPが半分以下のとき、自分の技の威力が1.5倍になる。"] },
  { name: "邪神ニズゼルファ", aliases: ["邪神ニズゼルファ", "ニズゼルファ", "Nizuzerufa", "Calasmos"], epithet: "大いなる暗黒の力", classId: "monster", elementId: "dark", subElementId: "dragon", hp: 780, atk: 45, spd: 25, form: "golem", species: "dqnizuzerufa", s1: ["巨大な腕でなぎはらう", 140, "dark"], d1: "巨大な腕で敵全体をなぎはらう。", s2: ["かがやくいき", 130, "dragon"], d2: "かがやく息吹で敵全体を遠距離から焼く。", ab: ["闇の衣", "ぼうぎょが上がって受けるダメージを20%減らす。ブレイブのわざを受けると闇の衣が解除される。HPが最大HPの2/3以下になると仮面が壊れ、こうげき段階が1上がる。第3の技「天に向かって魔力を放出」も持つ。"] },
  { name: "冥王ネルゲル", aliases: ["冥王ネルゲル", "ネルゲル", "Nelgel"], epithet: "冥府の王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 320, atk: 40, spd: 30, form: "humanoid", species: "dqnergel", s1: ["あやしいひとみ", 170, "dark"], d1: "あやしい瞳で敵1体を遠くから見つめ、ねむけ状態にする。", s2: ["冥府の縛鎖", 110, "dark"], d2: "冥府の縛鎖で敵全体を縛る。命中した敵を混乱状態にする。クールタイム3。", ab: ["冥獣王への変貌", "HPが0になったとき、1回だけ冥獣王ネルゲルに変身して復活する。復活時のHPは冥獣王ネルゲルの最大HPの1/2。第3の技「いてつくはどう」も持つ。"] },
  { name: "人食い火竜", aliases: ["人食い火竜", "人食い火竜（ドラクエ）"], epithet: "ヒノノギ火山の火竜", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 370, atk: 45, spd: 30, form: "dragon", species: "dqhitokui", s1: ["れんぞく火球", 100, "flame"], d1: "火球を3回連続で敵1体に撃ち込む。クールタイム2。", s2: ["おたけび", 120, "dragon"], d2: "おたけびで敵全体を遠距離から攻撃する。命中すると30%の確率ですくみ状態にする。", ab: ["火山の主", "HPが最大HPの1/2以下になると、毎ターン30%の確率で2回行動する。"] },
  { name: "おおきづち", aliases: ["おおきづち", "Ookizuchi"], epithet: "大木槌のもぐら", classId: "monster", elementId: "earth", subElementId: "battle", hp: 180, atk: 35, spd: 24, form: "beast", species: "dqokizuchi", s1: ["きづちの一撃", 250, "battle"], d1: "巨大な木槌で敵1体を打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["穴掘り奇襲", 110, "earth"], d2: "地中から奇襲して敵全体を攻撃する。命中すると中確率で恐怖状態にする。", ab: ["もぐら潜行", "戦闘開始時、自分のすばやさ段階が1上がる。"] },
  { name: "ばくだんいわ", aliases: ["ばくだんいわ", "Rockbomb", "Bakudan Iwa"], epithet: "爆発する岩", classId: "monster", elementId: "earth", subElementId: "flame", hp: 170, atk: 30, spd: 15, form: "golem", species: "dqbombrock", s1: ["ロック体当たり", 230, "earth"], d1: "岩の体で敵1体に体当たりする。命中すると敵のこうげき段階が1下がる。", s2: ["メガンテ", 130, "flame"], d2: "大爆発で敵全体を攻撃する。使用後、自分のHPが最大HPの1/4減る。クールタイム3。", ab: ["爆発体質", "HPが最大HPの1/4以下になると、こうげきが1.5倍になる。"] },
  { name: "メタルライダー", aliases: ["メタルライダー", "MetlRider", "Metal Rider"], epithet: "メタルスライムの騎士", classId: "knight", elementId: "metal", subElementId: "battle", hp: 160, atk: 32, spd: 38, form: "humanoid", species: "dqmetalrider", s1: ["メタルランス", 240, "metal"], d1: "鋼の槍で敵1体を突く。命中すると自分のすばやさ段階が1上がる。", s2: ["メラ", 150, "flame"], d2: "小さな火の玉で敵1体を遠距離から焼く。命中すると中確率でやけど状態にする。", ab: ["鋼の騎士", "ぼうぎょが上がって受けるダメージが30%減る。"] },
  { name: "キングヒドラ", aliases: ["キングヒドラ", "King Hydra"], epithet: "多頭の竜王", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 195, atk: 38, spd: 26, form: "dragon", species: "dqkinghydra", s1: ["多頭の噛みつき", 260, "dragon"], d1: "たくさんの首で敵1体に噛みつく。命中すると敵のこうげき段階が1下がる。", s2: ["炎の息吹", 115, "flame"], d2: "炎の息吹で敵全体を焼く。命中すると中確率でやけど状態にする。", ab: ["首の再生", "毎ターン終了時、自分のHPを最大HPの5%回復する。"] },
  { name: "スライムベス", aliases: ["スライムベス", "Slime Bess"], epithet: "オレンジの雫", classId: "monster", elementId: "lovely", subElementId: "water", hp: 155, atk: 25, spd: 29, form: "slime", species: "dqslimebess", s1: ["ベスの体当たり", 220, "lovely"], d1: "ぷるぷるの体で敵1体に体当たりする。与えたダメージの10%を自分のHPとして回復する。", s2: ["ホイミ", 120, "light"], d2: "回復の光で味方1体のHPを120回復する。", ab: ["いやしの香り", "毎ターン、味方全員のHPを最大HPの5%回復する。"] },
  { name: "マドハンド", aliases: ["マドハンド", "Mad Hand"], epithet: "泥の手", classId: "monster", elementId: "dark", subElementId: "earth", hp: 150, atk: 27, spd: 27, form: "beast", species: "dqmadhand", s1: ["泥の握撃", 230, "dark"], d1: "泥の手で敵1体を握りつぶす。命中すると中確率で麻痺状態にする。", s2: ["泥沼の手", 105, "dark"], d2: "泥沼から無数の手を伸ばして敵全体を掴む。命中すると中確率で混乱状態にする。", ab: ["仲間を呼ぶ声", "戦闘開始時、自分のこうげき段階が1上がる。"] },
  { name: "しりょうのきし", aliases: ["しりょうのきし", "死霊の騎士", "Dead Knight"], epithet: "死霊の騎士", classId: "knight", elementId: "dark", subElementId: "battle", hp: 175, atk: 34, spd: 20, form: "humanoid", species: "dqshiryo", s1: ["死霊の剣", 250, "dark"], d1: "死霊の剣で敵1体を斬る。与えたダメージの25%を自分のHPとして回復する。", s2: ["呪いの雄叫び", 110, "dark"], d2: "呪いの雄叫びで敵全体を脅す。命中すると中確率で呪い状態にする。", ab: ["不死の体", "HPが0になったとき、1回だけHP1で復活する。"] },
  { name: "ヘルコンドル", aliases: ["ヘルコンドル", "Hell Condor"], epithet: "地獄の翼", classId: "monster", elementId: "wind", subElementId: "dark", hp: 165, atk: 31, spd: 36, form: "beast", species: "dqhellcondor", s1: ["旋風の爪", 240, "wind"], d1: "旋風の爪で敵1体を切り裂く。命中すると自分のすばやさ段階が1上がる。", s2: ["旋風の嵐", 110, "wind"], d2: "旋風の嵐で敵全体を切り裂く。命中した敵のすばやさ段階が1下がる。", ab: ["上空の支配者", "自分のHPが最大HPの1/2より多い間、自分の技の威力が1.3倍になる。"] },
  { name: "ガメゴン", aliases: ["ガメゴン", "Gamegon"], epithet: "甲羅の竜", classId: "monster", elementId: "water", subElementId: "earth", hp: 185, atk: 29, spd: 14, form: "beast", species: "dqgamegon", s1: ["甲羅タックル", 240, "water"], d1: "硬い甲羅で敵1体に体当たりする。命中すると敵のこうげき段階が1下がる。", s2: ["渦巻く潮流", 110, "water"], d2: "渦巻く潮流で敵全体を巻き込む。命中した敵のすばやさ段階が1下がる。", ab: ["堅い甲羅", "ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ベビーサタン", aliases: ["ベビーサタン", "Baby Satan"], epithet: "小さな悪魔", classId: "monster", elementId: "dark", subElementId: "faker", hp: 150, atk: 28, spd: 33, form: "humanoid", species: "dqbabysatan", s1: ["ちいさなツメ", 230, "dark"], d1: "小さな爪で敵1体を引っかく。命中すると中確率で呪い状態にする。", s2: ["あくまのいたずら", 100, "faker"], d2: "悪魔のいたずらで敵全体を惑わす。命中すると中確率で混乱状態にする。", ab: ["こあくまの悪戯", "自分の技が命中するたび、25%の確率で相手のバフ（能力の段階アップ）を1つ奪って自分にかける。"] },
  { name: "デビルアーマー", aliases: ["デビルアーマー", "Devil Armour"], epithet: "呪いの魔鎧", classId: "knight", elementId: "dark", subElementId: "metal", hp: 180, atk: 33, spd: 17, form: "humanoid", species: "dqdevilarmor", s1: ["魔鎧の斬撃", 250, "metal"], d1: "魔鎧の剣で敵1体を斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["ルカナンの呪い", 105, "dark"], d2: "ルカナンの呪いで敵全体を弱らせる。命中した敵のこうげき段階が1下がる。", ab: ["呪われた鎧", "ぼうぎょが上がって受けるダメージが20%減る。"] },
  { name: "メタルブラザーズ", aliases: ["メタルブラザーズ", "メタルブラザー", "Metal Brothers"], epithet: "鋼の兄弟", classId: "monster", elementId: "metal", subElementId: "wind", hp: 155, atk: 27, spd: 39, form: "slime", species: "dqmetalbro", s1: ["ダブル体当たり", 240, "metal"], d1: "兄弟そろって敵1体に体当たりする。命中すると自分のすばやさ段階が1上がる。", s2: ["メラ", 150, "flame"], d2: "小さな火の玉で敵1体を遠距離から焼く。命中すると中確率でやけど状態にする。", ab: ["メタルの兄弟愛", "ぼうぎょが上がって受けるダメージが30%減る。自分の技が命中するたび、与えたダメージの10%を自分のHPとして回復する。"] },
  { name: "ドラゴンスライム", aliases: ["ドラゴンスライム", "Dragon Slime"], epithet: "翼持つスライム", classId: "monster", elementId: "dragon", subElementId: "water", hp: 165, atk: 30, spd: 31, form: "slime", species: "dqdraslime", s1: ["ドラゴンテール", 240, "dragon"], d1: "竜の尾で敵1体を打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["小さな炎", 105, "flame"], d2: "小さな炎の息吹で敵全体を焼く。命中すると中確率でやけど状態にする。", ab: ["竜の鱗粉", "自分の技が命中するたび、25%の確率で相手を恐怖状態にする。"] },
  { name: "ようがんまじん", aliases: ["ようがんまじん", "溶岩魔人", "Yogan Majin"], epithet: "溶岩の魔人", classId: "monster", elementId: "flame", subElementId: "earth", hp: 185, atk: 36, spd: 18, form: "humanoid", species: "dqyogan", s1: ["溶岩の拳", 260, "flame"], d1: "溶岩の拳で敵1体を打つ。命中すると中確率でやけど状態にする。", s2: ["マグマの噴火", 115, "flame"], d2: "マグマを噴き上げて敵全体を焼く。命中すると中確率でやけど状態にする。", ab: ["溶岩の体", "ぼうぎょが上がって受けるダメージが20%減る。HPが最大HPの1/2以下になると、こうげきが1.4倍になる。"] },
  { name: "ひょうがまじん", aliases: ["ひょうがまじん", "氷河魔人", "Hyoga Majin"], epithet: "氷河の魔人", classId: "monster", elementId: "ice", subElementId: "water", hp: 185, atk: 35, spd: 19, form: "humanoid", species: "dqhyoga", s1: ["氷河の鉄拳", 260, "ice"], d1: "氷河の鉄拳で敵1体を打つ。命中すると敵のこうげき段階が1下がる。", s2: ["こごえるふぶき", 120, "ice"], d2: "凍てつく吹雪で敵全体を凍らせる。命中すると中確率で凍結状態にする。", ab: ["氷河の体", "ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ブリザードマン", aliases: ["ブリザードマン", "Blizzardman"], epithet: "吹雪の化身", classId: "monster", elementId: "ice", subElementId: "wind", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "dqblizzardman", s1: ["氷の爪", 250, "ice"], d1: "氷の爪で敵1体を切り裂く。命中すると中確率で凍結状態にする。", s2: ["吹雪の嵐", 110, "ice"], d2: "吹雪の嵐で敵全体を凍らせる。命中した敵のすばやさ段階が1下がる。", ab: ["吹雪の威圧", "戦闘開始時、相手全員のすばやさ段階が1下がる。"] },
  { name: "リカント", aliases: ["リカント", "Lycanthrope", "ドラクエのリカント"], epithet: "月下の獣人", classId: "monster", elementId: "battle", subElementId: "wind", hp: 170, atk: 33, spd: 38, form: "beast", species: "dqm3lycanto", s1: ["リカントの月光爪", 260, "battle"], d1: "月光の下で爪で敵1体を切り裂く。命中すると自分のこうげき段階が1上がる。", s2: ["リカントの遠吠え", 105, "wind"], d2: "遠吠えで敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["月下の獣性", "敵が恐怖状態のとき、自分の技の威力が1.3倍になる。"] },
  { name: "マタンゴ", aliases: ["マタンゴ", "Matango", "ドラクエのマタンゴ"], epithet: "森の毒キノコ", classId: "monster", elementId: "horror", subElementId: "wind", hp: 160, atk: 28, spd: 24, form: "beast", species: "dqm3matango", s1: ["マタンゴの毒胞子弾", 240, "horror"], d1: "毒の胞子を敵1体に撃ち込む。命中すると中確率で敵を毒状態にする。", s2: ["マタンゴの眠り胞子", 100, "horror"], d2: "眠りの胞子で敵全体を包む。命中すると中確率で敵をねむけ状態にする。", ab: ["毒キノコの胞子", "自分の技が命中したとき、25%の確率で敵を毒状態にする。"] },
  { name: "おおめだま", aliases: ["おおめだま", "BigEye", "ドラクエのおおめだま"], epithet: "見つめる大目玉", classId: "monster", elementId: "horror", subElementId: "dark", hp: 155, atk: 27, spd: 22, form: "beast", species: "dqm3oomedama", s1: ["おおめだまの邪眼光線", 250, "horror"], d1: "邪眼から光線を敵1体に放つ。命中すると敵のすばやさ段階が1下がる。", s2: ["おおめだまのにらみ", 105, "dark"], d2: "大きな目でにらんで敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["大目玉の凝視", "戦闘開始時、敵全員のすばやさ段階が1下がる。"] },
  { name: "マーマン", aliases: ["マーマン", "Merman", "ドラクエのマーマン"], epithet: "海に歌う魚人", classId: "monster", elementId: "water", subElementId: "wind", hp: 165, atk: 29, spd: 30, form: "beast", species: "dqm3merman", s1: ["マーマンの潮の槍", 240, "water"], d1: "潮の槍で敵1体を突く。命中すると自分のすばやさ段階が1上がる。", s2: ["マーマンの誘う歌声", 105, "water"], d2: "誘う歌声で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["潮の歌声", "自分の技が命中したとき、20%の確率で敵全体のこうげき段階を1下げる。"] },
  { name: "シルバーデビル", aliases: ["シルバーデビル", "Silver Devil", "ドラクエのシルバーデビル"], epithet: "銀色の小悪魔", classId: "monster", elementId: "thunder", subElementId: "dark", hp: 160, atk: 30, spd: 34, form: "humanoid", species: "dqm3silverdevil", s1: ["シルバーデビルの銀の爪", 250, "thunder"], d1: "銀の爪で敵1体を切り裂く。命中すると中確率で敵を麻痺状態にする。", s2: ["シルバーデビルの銀の雷", 110, "thunder"], d2: "銀の雷で敵全体を打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["銀の悪魔の電撃", "自分の技が命中したとき、25%の確率で敵のすばやさ段階を1下げる。"] },
  { name: "しにがみのきし", aliases: ["しにがみのきし", "Grim Knight", "ドラクエのしにがみのきし"], epithet: "死を運ぶ騎士", classId: "knight", elementId: "dark", subElementId: "battle", hp: 180, atk: 36, spd: 26, form: "humanoid", species: "dqm3shinigami", s1: ["しにがみのきしの死神斬り", 270, "dark"], d1: "死神の剣で敵1体を斬る。与えたダメージの25%を自分のHPとして回復する。", s2: ["しにがみのきしの死の宣告", 105, "dark"], d2: "死の宣告で敵全体を脅す。命中すると中確率で敵を呪い状態にする。", ab: ["死神の断罪", "敵のHPが半分以下のとき、自分の技の威力が1.5倍になる。"] },
  { name: "スカルゴン", aliases: ["スカルゴン", "Skullgon", "ドラクエのスカルゴン"], epithet: "骨の竜", classId: "monster", elementId: "dragon", subElementId: "ice", hp: 175, atk: 34, spd: 25, form: "dragon", species: "dqm3skullgon", s1: ["スカルゴンの骨の噛みつき", 250, "dragon"], d1: "骨の牙で敵1体に噛みつく。命中すると敵のこうげき段階が1下がる。", s2: ["スカルゴンの冷たい息", 110, "ice"], d2: "冷たい息で敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["骨竜の再生", "毎ターン終了時、自分のHPを最大HPの5%回復する。"] },
  { name: "アンクルホーン", aliases: ["アンクルホーン", "Anklehorn", "ドラクエのアンクルホーン"], epithet: "ヒゲの悪魔戦士", classId: "monster", elementId: "battle", subElementId: "thunder", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "dqm3anklehorn", s1: ["アンクルホーンの角の突進", 260, "battle"], d1: "立派な角で敵1体に突っ込む。命中すると敵のすばやさ段階が1下がる。", s2: ["アンクルホーンの魔力の嵐", 105, "thunder"], d2: "魔力の嵐で敵全体を打つ。命中した敵のこうげき段階が1下がる。", ab: ["悪魔戦士の闘志", "HPが半分以下になると、こうげきが1.4倍になる。"] },
  { name: "あくまのツボ", aliases: ["あくまのツボ", "Demon Pot", "ドラクエのあくまのツボ"], epithet: "呪いの壺", classId: "monster", elementId: "dark", subElementId: "faker", hp: 170, atk: 28, spd: 20, form: "golem", species: "dqm3demonpot", s1: ["あくまのツボの呪いの火", 230, "dark"], d1: "呪いの火で敵1体を焼く。命中すると中確率で敵を呪い状態にする。", s2: ["あくまのツボの壺の封印", 100, "faker"], d2: "壺の力で敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["壺の中の呪い", "自分が攻撃を受けたとき、30%の確率で攻撃者を呪い状態にする。"] },
  { name: "エビルタートル", aliases: ["エビルタートル", "Evil Turtle", "ドラクエのエビルタートル"], epithet: "ワニ頭の海亀", classId: "monster", elementId: "water", subElementId: "earth", hp: 185, atk: 32, spd: 16, form: "beast", species: "dqm3evilturtle", s1: ["エビルタートルの噛みつき", 240, "water"], d1: "ワニのような口で敵1体に噛みつく。命中すると中確率で敵を麻痺状態にする。", s2: ["エビルタートルの大波", 105, "water"], d2: "大波で敵全体を押し流す。命中した敵のすばやさ段階が1下がる。", ab: ["海亀の甲羅", "ぼうぎょが上がって受けるダメージが20%減る。"] },
  { name: "シーゴーレム", aliases: ["シーゴーレム", "Sea Golem", "ドラクエのシーゴーレム"], epithet: "サンゴの破壊兵器", classId: "monster", elementId: "water", subElementId: "earth", hp: 190, atk: 35, spd: 14, form: "golem", species: "dqm3seagolem", s1: ["シーゴーレムのサンゴの拳", 260, "water"], d1: "サンゴの拳で敵1体を打つ。命中すると敵のこうげき段階が1下がる。", s2: ["シーゴーレムの海の怒り", 110, "water"], d2: "海の怒りで敵全体を打つ。命中すると中確率で敵を混乱状態にする。", ab: ["サンゴの鎧", "ぼうぎょが上がって受けるダメージが15%減る。HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "クイーンスライム", aliases: ["クイーンスライム", "Queen Slime", "ドラクエのクイーンスライム"], epithet: "スライムの女王", classId: "monster", elementId: "lovely", subElementId: "water", hp: 175, atk: 30, spd: 26, form: "slime", species: "dqm3queenslime", s1: ["クイーンスライムの女王の体当たり", 240, "lovely"], d1: "女王の巨体で敵1体に体当たりする。与えたダメージの10%を自分のHPとして回復する。", s2: ["クイーンスライムの魅惑の微笑み", 105, "lovely"], d2: "魅惑の微笑みで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["スライム女王の威光", "戦闘開始時、味方全員のこうげき段階が1上がる。"] },
  { name: "デュラン", aliases: ["デュラン", "Dhuran", "ドラクエのデュラン"], epithet: "魔界の剣士", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 38, spd: 32, form: "humanoid", species: "dqm3dhuran", s1: ["デュランの魔剣乱舞", 280, "dark"], d1: "魔剣で敵1体を乱れ斬る。命中すると自分のこうげき段階が1上がる。", s2: ["デュランの暗黒斬り", 110, "dark"], d2: "暗黒の斬撃で敵全体を斬る。命中すると中確率で敵を恐怖状態にする。", ab: ["魔剣の共鳴", "敵がバフ状態（こうげき・すばやさ段階が上がっている）のとき、自分の技の威力が1.5倍になる。"] },
  { name: "バラモスゾンビ", aliases: ["バラモスゾンビ", "Baramos Zombie", "ドラクエのバラモスゾンビ"], epithet: "蘇った魔王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 190, atk: 37, spd: 22, form: "dragon", species: "dqm3baramoszombie", s1: ["バラモスゾンビの腐敗の爪", 270, "dark"], d1: "腐敗した爪で敵1体を切り裂く。命中すると中確率で敵を毒状態にする。", s2: ["バラモスゾンビの死の吐息", 110, "horror"], d2: "死の吐息で敵全体を蝕む。命中すると中確率で敵を呪い状態にする。", ab: ["ゾンビの執念", "HPが0になったとき、1回だけHP1で復活し、こうげき段階が1上がる。"] },
  { name: "しんりゅう", aliases: ["しんりゅう", "Xenlon", "ドラクエのしんりゅう"], epithet: "願いを叶える神竜", classId: "monster", elementId: "dragon", subElementId: "light", hp: 195, atk: 39, spd: 30, form: "dragon", species: "dqm3shinryu", s1: ["しんりゅうの神竜の爪", 280, "dragon"], d1: "神竜の爪で敵1体を切り裂く。命中すると敵のすばやさ段階が1下がる。", s2: ["しんりゅうの天の裁き", 110, "light"], d2: "天の裁きの光で敵全体を打つ。命中すると中確率で敵を幻状態にする。", ab: ["神竜の恵み", "毎ターン終了時、自分のHPを最大HPの5%回復する。自分の技が命中したとき、25%の確率で敵を恐怖状態にする。"] },
  { name: "ラーミア", aliases: ["ラーミア", "Ramia", "ドラクエのラーミア"], epithet: "天空を舞う神鳥", classId: "monster", elementId: "light", subElementId: "wind", hp: 185, atk: 34, spd: 40, form: "beast", species: "dqm3ramia", s1: ["ラーミアの神鳥の翼撃", 260, "light"], d1: "神鳥の翼で敵1体を打つ。命中すると自分のすばやさ段階が1上がる。", s2: ["ラーミアの聖なる光", 105, "light"], d2: "聖なる光で敵全体を包む。命中すると中確率で敵を幻状態にする。", ab: ["神鳥の導き", "戦闘開始時、自分のすばやさ段階が2上がる。"] },
  { name: "スライムエンペラー", aliases: ["スライムエンペラー", "Slime Emperor", "ドラクエのスライムエンペラー"], epithet: "スライムの皇帝", classId: "monster", elementId: "lovely", subElementId: "light", hp: 190, atk: 34, spd: 28, form: "slime", species: "dqm4slimeemperor", s1: ["スライムエンペラーの皇帝の体当たり", 250, "lovely"], d1: "皇帝の巨体で敵1体に体当たりする。命中すると自分のこうげき段階が1上がる。", s2: ["スライムエンペラーの皇帝の号令", 105, "light"], d2: "皇帝の号令で敵全体を圧倒する。命中した敵のこうげき段階が1下がる。", ab: ["皇帝の慈悲", "毎ターン終了時、味方全体のHPを最大HPの3%回復する。"] },
  { name: "スライムマデュラ", aliases: ["スライムマデュラ", "Slime Madura", "ドラクエのスライムマデュラ"], epithet: "結晶のスライム", classId: "monster", elementId: "lovely", subElementId: "ice", hp: 185, atk: 36, spd: 26, form: "slime", species: "dqm4slimemadura", s1: ["スライムマデュラの結晶の槍", 260, "ice"], d1: "結晶の槍で敵1体を突く。命中すると敵のすばやさ段階が1下がる。", s2: ["スライムマデュラの結晶のきらめき", 110, "ice"], d2: "結晶のきらめきで敵全体を包む。命中すると中確率で敵を凍結状態にする。", ab: ["結晶の守り", "ぼうぎょが上がって受けるダメージが15%減る。自分の技が命中したとき、15%の確率で敵を麻痺状態にする。"] },
  { name: "ダークスライム", aliases: ["ダークスライム", "Dark Slime", "ドラクエのダークスライム"], epithet: "闇のスライム", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 165, atk: 30, spd: 30, form: "slime", species: "dqm4darkslime", s1: ["ダークスライムの闇の体当たり", 240, "dark"], d1: "闇の体で敵1体に体当たりする。命中すると中確率で敵を毒状態にする。", s2: ["ダークスライムの闇のうず", 105, "dark"], d2: "闇のうずで敵全体を飲み込む。命中すると中確率で敵を呪い状態にする。", ab: ["闇に溶ける", "HPが半分以下になると、1回だけ自分のHPを最大HPの20%回復する。"] },
  { name: "ダークキング", aliases: ["ダークキング", "Dark King", "ドラクエのダークキング"], epithet: "闇の王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 180, atk: 37, spd: 24, form: "slime", species: "dqm4darkking", s1: ["ダークキングの闇の体当たり", 270, "dark"], d1: "闇の王の巨体で敵1体に体当たりする。命中すると自分のこうげき段階が1上がる。", s2: ["ダークキングの王の威圧", 105, "dark"], d2: "王の威圧で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["暗黒王の支配", "戦闘開始時、敵全員のこうげき段階が1下がる。"] },
  { name: "バアルゼブブ", aliases: ["バアルゼブブ", "Baalzebub", "ドラクエのバアルゼブブ"], epithet: "蝿の王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 185, atk: 35, spd: 27, form: "humanoid", species: "dqm4baalzebub", s1: ["バアルゼブブの蝿の群れ", 250, "horror"], d1: "蝿の群れで敵1体を襲う。命中すると敵のこうげき段階が1下がる。", s2: ["バアルゼブブの邪悪な羽音", 110, "horror"], d2: "邪悪な羽音で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["蝿の王の呪い", "自分が攻撃を受けたとき、25%の確率で攻撃者のこうげき段階を1下げる。"] },
  { name: "ドラゴンガイア", aliases: ["ドラゴンガイア", "Dragon Gaia", "ドラクエのドラゴンガイア"], epithet: "大地の竜", classId: "monster", elementId: "dragon", subElementId: "earth", hp: 195, atk: 38, spd: 22, form: "dragon", species: "dqm4dragongaia", s1: ["ドラゴンガイアの大地の爪", 270, "earth"], d1: "大地の爪で敵1体を切り裂く。命中すると敵のすばやさ段階が1下がる。", s2: ["ドラゴンガイアの地響き", 110, "earth"], d2: "地響きで敵全体を揺らす。命中した敵のこうげき段階が1下がる。", ab: ["ガイアの怒り", "毎ターン終了時、敵全体に最大HPの3%のダメージを与える。"] },
  { name: "ゴールデンゴーレム", aliases: ["ゴールデンゴーレム", "Golden Golem", "ドラクエのゴールデンゴーレム"], epithet: "黄金の巨人", classId: "monster", elementId: "earth", subElementId: "light", hp: 190, atk: 36, spd: 14, form: "golem", species: "dqm4goldengolem", s1: ["ゴールデンゴーレムの黄金の拳", 260, "earth"], d1: "黄金の拳で敵1体を打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ゴールデンゴーレムの金の閃光", 105, "light"], d2: "金の閃光で敵全体を眩ませる。命中すると中確率で敵を幻状態にする。", ab: ["黄金の巨体", "ぼうぎょが上がって受けるダメージが25%減る。HPが半分以下になると、受けるダメージがさらに10%減る。"] },
  { name: "ゴールデントーテム", aliases: ["ゴールデントーテム", "Golden Totem", "ドラクエのゴールデントーテム"], epithet: "黄金のトーテム", classId: "monster", elementId: "earth", subElementId: "light", hp: 175, atk: 32, spd: 18, form: "slime", species: "dqm4goldentotem", s1: ["ゴールデントーテムの黄金の突進", 250, "earth"], d1: "黄金の塔で敵1体に突進する。命中すると中確率で敵を麻痺状態にする。", s2: ["ゴールデントーテムの金の呪い", 100, "light"], d2: "金の呪いで敵全体を封じる。命中すると中確率で敵を封印状態にする。", ab: ["黄金の祝福", "戦闘開始時、自分のこうげき段階が2上がる。"] },
  { name: "ワイトキング", aliases: ["ワイトキング", "Wight King", "ドラクエのワイトキング"], epithet: "不老不死の禁呪の王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 190, atk: 37, spd: 25, form: "humanoid", species: "dqm4wightking", s1: ["ワイトキングの死者の杖", 270, "dark"], d1: "死者の杖で敵1体を打つ。与えたダメージの25%を自分のHPとして回復する。", s2: ["ワイトキングの死の霧", 110, "horror"], d2: "死の霧で敵全体を蝕む。命中すると中確率で敵を呪い状態にする。", ab: ["不老不死の禁呪", "HPが0になったとき、1回だけ最大HPの50%で復活する。"] },
  { name: "ドラゴンライダー", aliases: ["ドラゴンライダー", "Dragon Rider", "ドラクエのドラゴンライダー"], epithet: "竜を駆る騎士", classId: "monster", elementId: "dragon", subElementId: "battle", hp: 180, atk: 36, spd: 32, form: "dragon", species: "dqm4dragonrider", s1: ["ドラゴンライダーの竜騎士の槍", 260, "dragon"], d1: "竜騎士の槍で敵1体を突く。命中すると自分のすばやさ段階が1上がる。", s2: ["ドラゴンライダーの竜の咆哮", 105, "dragon"], d2: "竜の咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["竜騎士の疾走", "自分のすばやさ段階が上がっているとき、自分の技の威力が1.3倍になる。"] },
  { name: "ひとくいサーベル", aliases: ["ひとくいサーベル", "Erazor Blade", "ドラクエのひとくいサーベル"], epithet: "人を食う魔剣", classId: "monster", elementId: "battle", subElementId: "metal", hp: 175, atk: 38, spd: 30, form: "golem", species: "dqm4hitokuisaberu", s1: ["ひとくいサーベルの鋭い牙", 270, "battle"], d1: "鋭い牙で敵1体に噛みつく。命中すると敵のこうげき段階が1下がる。", s2: ["ひとくいサーベルの魔剣斬り", 110, "battle"], d2: "魔剣の斬撃で敵全体を斬る。命中した敵のすばやさ段階が1下がる。", ab: ["人食いの牙", "自分の技が命中したとき、与えたダメージの15%を自分のHPとして回復する。"] },
  { name: "あばれザル", aliases: ["あばれザル", "Raving Ape", "ドラクエのあばれザル"], epithet: "暴れる大猿", classId: "monster", elementId: "battle", subElementId: "wind", hp: 170, atk: 35, spd: 33, form: "beast", species: "dqm4abarezaru", s1: ["あばれザルの暴れる拳", 250, "battle"], d1: "暴れる拳で敵1体を殴る。命中すると自分のこうげき段階が1上がる。", s2: ["あばれザルの大暴れ", 110, "wind"], d2: "大暴れで敵全体を襲う。命中すると中確率で敵を混乱状態にする。", ab: ["猿の暴走", "HPが半分以下になると、こうげきが1.5倍になるが、受けるダメージが10%増える。"] },
  { name: "デーモンキング", aliases: ["デーモンキング", "Demon King", "ドラクエのデーモンキング"], epithet: "紫の魔王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 37, spd: 26, form: "humanoid", species: "dqm4demonking", s1: ["デーモンキングの魔王の爪", 270, "dark"], d1: "魔王の爪で敵1体を切り裂く。命中すると中確率で敵を毒状態にする。", s2: ["デーモンキングの暗黒の波動", 110, "dark"], d2: "暗黒の波動で敵全体を打つ。命中すると中確率で敵を幻状態にする。", ab: ["魔王の顕現", "戦闘開始時、敵全員のすばやさ段階が1下がり、自分のこうげき段階が1上がる。"] },
  { name: "マージマタンゴ", aliases: ["マージマタンゴ", "Mage Matango", "ドラクエのマージマタンゴ"], epithet: "魔法の毒キノコ", classId: "monster", elementId: "horror", subElementId: "wind", hp: 165, atk: 29, spd: 25, form: "beast", species: "dqm4majimatango", s1: ["マージマタンゴの魔法の胞子弾", 240, "horror"], d1: "魔法の胞子弾を敵1体に撃ち込む。命中すると中確率で敵をねむけ状態にする。", s2: ["マージマタンゴの幻の胞子", 105, "horror"], d2: "幻の胞子で敵全体を包む。命中すると中確率で敵を幻状態にする。", ab: ["魔法キノコの胞子", "自分の技が命中したとき、25%の確率で敵をねむけ状態にする。"] },
  { name: "キングマーマン", aliases: ["キングマーマン", "King Merman", "ドラクエのキングマーマン"], epithet: "海の王", classId: "monster", elementId: "water", subElementId: "battle", hp: 180, atk: 33, spd: 28, form: "beast", species: "dqm4kingmerman", s1: ["キングマーマンの王の槍", 250, "water"], d1: "王の槍で敵1体を突く。命中すると自分のすばやさ段階が1上がる。", s2: ["キングマーマンの王の歌声", 105, "water"], d2: "王の歌声で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["海王の歌声", "自分の技が命中したとき、20%の確率で敵全体のすばやさ段階を1下げる。"] },
  { name: "ドラゴンゾンビ", aliases: ["ドラゴンゾンビ", "Dragon Zombie", "ドラクエのドラゴンゾンビ"], epithet: "蘇った骨の竜", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 185, atk: 36, spd: 21, form: "dragon", species: "dqm4dragonzombie", s1: ["ドラゴンゾンビの腐敗の噛みつき", 250, "dragon"], d1: "腐敗した牙で敵1体に噛みつく。命中すると中確率で敵を毒状態にする。", s2: ["ドラゴンゾンビの死の息", 110, "dark"], d2: "死の息で敵全体を蝕む。命中すると中確率で敵を呪い状態にする。", ab: ["ゾンビドラゴンの執念", "HPが0になったとき、1回だけHP1で復活し、すばやさ段階が1上がる。"] },
  { name: "メタルカイザー", aliases: ["メタルカイザー", "Metal Kaiser", "ドラクエのメタルカイザー"], epithet: "金属の皇帝", classId: "monster", elementId: "metal", subElementId: "light", hp: 195, atk: 34, spd: 26, form: "slime", species: "dqm5metalkaiser", s1: ["メタルカイザーの白銀の槍", 260, "metal"], d1: "白銀の槍で敵1体を突く。命中すると敵のすばやさ段階が1下がる。", s2: ["メタルカイザーのカイザーキャノン", 110, "metal"], d2: "カイザーキャノンで敵全体を撃つ。命中すると中確率で敵を幻状態にする。", ab: ["ハードメタルボディ", "ぼうぎょが上がって受けるダメージが45%減る。ただし自分の技の威力が10%下がる。"] },
  { name: "スライムタワー", aliases: ["スライムタワー", "Slime Stack", "ドラクエのスライムタワー"], epithet: "3匹の塔", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 170, atk: 30, spd: 28, form: "slime", species: "dqm5slimestack", s1: ["スライムタワーのスライムシャワー", 250, "lovely"], d1: "3匹が一体となってスライムのシャワーを敵1体に浴びせる。命中すると自分のこうげき段階が1上がる。", s2: ["スライムタワーの3匹の突撃", 105, "lovely"], d2: "3匹で敵全体に突撃する。命中すると中確率で敵を混乱状態にする。", ab: ["3匹の連携", "戦闘開始時、味方全体のすばやさ段階が1上がる。"] },
  { name: "ダークスライムナイト", aliases: ["ダークスライムナイト", "Dark Slime Knight", "ドラクエのダークスライムナイト"], epithet: "闇色の騎士", classId: "monster", elementId: "dark", subElementId: "battle", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "dqm5darkslimeknight", s1: ["ダークスライムナイトの闇の斧", 270, "dark"], d1: "闇の斧で敵1体を切り裂く。命中すると中確率で敵を毒状態にする。", s2: ["ダークスライムナイトの暗黒の突撃", 105, "dark"], d2: "暗黒の勢いで敵全体に突撃する。命中すると中確率で敵を呪い状態にする。", ab: ["闇の騎士道", "敵が毒状態のとき、自分の技の威力が1.3倍になる。"] },
  { name: "ベビル", aliases: ["ベビル", "Bebil", "ドラクエのベビル"], epithet: "薄紅の小悪魔", classId: "monster", elementId: "dark", subElementId: "horror", hp: 160, atk: 29, spd: 34, form: "humanoid", species: "dqm5bebil", s1: ["ベビルのベギラマの爪", 250, "dark"], d1: "ベギラマの爪で敵1体を切り裂く。命中すると中確率で敵をやけど状態にする。", s2: ["ベビルの邪悪な踊り", 105, "dark"], d2: "邪悪な踊りで敵全体を惑わす。命中すると中確率で敵を恐怖状態にする。", ab: ["小悪魔のいたずら", "自分の技が命中したとき、25%の確率で敵を混乱状態にする。"] },
  { name: "キラーデーモン", aliases: ["キラーデーモン", "Killer Demon", "ドラクエのキラーデーモン"], epithet: "黄金の上級悪魔", classId: "monster", elementId: "battle", subElementId: "dark", hp: 185, atk: 37, spd: 25, form: "humanoid", species: "dqm5killerdemon", s1: ["キラーデーモンの黄金の牙", 270, "battle"], d1: "黄金の牙で敵1体に噛みつく。命中すると敵のこうげき段階が1下がる。", s2: ["キラーデーモンの魔兵の咆哮", 110, "battle"], d2: "魔兵の咆哮で敵全体を圧倒する。命中すると中確率で敵を封印状態にする。", ab: ["魔兵の威圧", "戦闘開始時、敵全員のこうげき段階とすばやさ段階が1下がる。"] },
  { name: "ミニデーモン", aliases: ["ミニデーモン", "Mini Demon", "ドラクエのミニデーモン"], epithet: "緑衣の上級悪魔", classId: "monster", elementId: "horror", subElementId: "dark", hp: 165, atk: 30, spd: 32, form: "humanoid", species: "dqm5minidemon", s1: ["ミニデーモンのメラミの火球", 240, "horror"], d1: "メラミの火球を敵1体に撃ち込む。命中すると自分のすばやさ段階が1上がる。", s2: ["ミニデーモンの声真似の歌", 105, "horror"], d2: "声真似の歌で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["声真似の術", "自分が攻撃を受けたとき、25%の確率で攻撃者を混乱状態にする。"] },
  { name: "スカルドン", aliases: ["スカルドン", "Skulldon", "ドラクエのスカルドン"], epithet: "氷結の骨竜", classId: "monster", elementId: "dragon", subElementId: "ice", hp: 180, atk: 35, spd: 24, form: "dragon", species: "dqm5skulldon", s1: ["スカルドンの凍結の爪", 260, "dragon"], d1: "凍結の爪で敵1体を切り裂く。命中すると中確率で敵をねむけ状態にする。", s2: ["スカルドンの氷結の息", 110, "dragon"], d2: "氷結の息で敵全体を凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["氷結の亡者", "自分の技が命中したとき、20%の確率で敵を凍結状態にする。"] },
  { name: "ドラゴンコープス", aliases: ["ドラゴンコープス", "Dragon Corpse", "ドラクエのドラゴンコープス"], epithet: "蘇った悪竜", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 190, atk: 36, spd: 22, form: "dragon", species: "dqm5dragoncorpse", s1: ["ドラゴンコープスの腐敗の牙", 270, "dragon"], d1: "腐敗した牙で敵1体に噛みつく。命中すると中確率で敵を毒状態にする。", s2: ["ドラゴンコープスの亡者の吐息", 105, "dragon"], d2: "亡者の吐息で敵全体を蝕む。命中すると中確率で敵を混乱状態にする。", ab: ["死者の毒", "自分が攻撃を受けたとき、30%の確率で攻撃者を毒状態にする。"] },
  { name: "タイタニス", aliases: ["タイタニス", "Titanis", "ドラクエのタイタニス"], epithet: "巻角の大悪魔", classId: "monster", elementId: "battle", subElementId: "dark", hp: 185, atk: 37, spd: 26, form: "humanoid", species: "dqm5titanis", s1: ["タイタニスの巻角の突進", 270, "battle"], d1: "巻いた角で敵1体に突進する。命中すると自分のこうげき段階が1上がる。", s2: ["タイタニスの巻角の咆哮", 110, "battle"], d2: "巻角の咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["巻角の怒り", "HPが半分以下になると、自分の技の威力が1.5倍になり、ぼうぎょが上がって受けるダメージが10%減る。"] },
  { name: "コング", aliases: ["コング", "Kong", "ドラクエのコング"], epithet: "緑の大猿", classId: "monster", elementId: "battle", subElementId: "wind", hp: 175, atk: 35, spd: 27, form: "beast", species: "dqm5kong", s1: ["コングの緑の拳", 250, "battle"], d1: "緑の拳で敵1体を殴る。命中すると敵のこうげき段階が1下がる。", s2: ["コングの極楽鳥の呼び声", 105, "battle"], d2: "極楽鳥の呼び声で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["極楽鳥の加護", "自分の技が命中したとき、25%の確率で自分のHPを最大HPの5%回復する。"] },
  { name: "キラーエイプ", aliases: ["キラーエイプ", "Killer Ape", "ドラクエのキラーエイプ"], epithet: "紫の殺猿", classId: "monster", elementId: "battle", subElementId: "dark", hp: 170, atk: 36, spd: 30, form: "beast", species: "dqm5killerape", s1: ["キラーエイプの殺意の拳", 260, "battle"], d1: "殺意の拳で敵1体を殴る。命中すると敵のすばやさ段階が1下がる。", s2: ["キラーエイプの集団の雄叫び", 110, "battle"], d2: "集団の雄叫びで敵全体を襲う。命中すると中確率で敵を麻痺状態にする。", ab: ["集団の呼び声", "戦闘開始時、自分のこうげき段階とすばやさ段階が1上がる。"] },
  { name: "マントゴーア", aliases: ["マントゴーア", "Mantigor", "ドラクエのマントゴーア"], epithet: "伝説の魔獣", classId: "monster", elementId: "fire", subElementId: "battle", hp: 190, atk: 38, spd: 24, form: "beast", species: "dqm5mantigor", s1: ["マントゴーアの魔獣の爪", 280, "fire"], d1: "魔獣の爪で敵1体を切り裂く。命中すると自分のすばやさ段階が1上がる。", s2: ["マントゴーアの炎と嵐の咆哮", 110, "fire"], d2: "炎と嵐の咆哮で敵全体を打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["伝説の魔獣王", "敵が麻痺状態のとき、自分の技の威力が1.3倍になる。"] },
  { name: "スライムダーク", aliases: ["スライムダーク", "Shadow Slime", "ドラクエのスライムダーク"], epithet: "闇世界のスライム", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 165, atk: 31, spd: 36, form: "slime", species: "dqm5shadowslime", s1: ["スライムダークの漆黒の体当たり", 260, "dark"], d1: "漆黒の体で敵1体に体当たりする。与えたダメージの25%を自分のHPとして回復する。", s2: ["スライムダークの漆黒のシャワー", 105, "dark"], d2: "漆黒のシャワーで敵全体を打つ。命中した敵のこうげき段階が1下がる。", ab: ["闇の残り火", "自分の技が命中したとき、20%の確率で敵をやけど状態にする。"] },
  { name: "マーマンダイン", aliases: ["マーマンダイン", "Mermandine", "ドラクエのマーマンダイン"], epithet: "緑の人魚", classId: "monster", elementId: "water", subElementId: "battle", hp: 170, atk: 29, spd: 28, form: "beast", species: "dqm5mermandine", s1: ["マーマンダインの緑の槍", 250, "water"], d1: "緑の槍で敵1体を突く。命中すると敵のすばやさ段階が1下がる。", s2: ["マーマンダインのやすらぎの歌", 105, "water"], d2: "やすらぎの歌で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["潮騒の癒し", "毎ターン終了時、HPが最も低い味方1体のHPを最大HPの8%回復する。"] },
  { name: "キラーマシン2", aliases: ["キラーマシン2", "Killing Machine 2", "ドラクエのキラーマシン2"], epithet: "殺戮の機械", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 185, atk: 38, spd: 33, form: "golem", species: "dqm5killingmachine2", s1: ["キラーマシン2の電撃の剣", 270, "metal"], d1: "電撃の剣で敵1体を斬る。命中すると中確率で敵を麻痺状態にする。", s2: ["キラーマシン2の暴走の連撃", 110, "metal"], d2: "暴走の連撃で敵全体を斬る。命中した敵のすばやさ段階が1下がる。", ab: ["殺戮のプログラム", "敵が麻痺状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ヘルクラッシャー", aliases: ["ヘルクラッシャー", "Hell Crusher", "ドラクエのヘルクラッシャー"], epithet: "地獄の破壊者", classId: "monster", elementId: "dark", subElementId: "horror", hp: 190, atk: 37, spd: 20, form: "golem", species: "dqm5hellcrusher", s1: ["ヘルクラッシャーの地獄の鉄拳", 270, "dark"], d1: "地獄の鉄拳で敵1体を打つ。命中すると中確率で敵を呪い状態にする。", s2: ["ヘルクラッシャーの破壊の波動", 110, "dark"], d2: "破壊の波動で敵全体を打つ。命中すると中確率で敵を毒状態にする。", ab: ["地獄の執念", "HPが0になったとき、1回だけHP1で復活し、こうげき段階が2上がる。"] },
  { name: "デスプリースト", aliases: ["デスプリースト", "Death Priest", "ドラクエのデスプリースト"], epithet: "蘇生の司祭", classId: "monster", elementId: "dark", subElementId: "horror", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "dqm6deathpriest", s1: ["デスプリーストのドルマの杖", 260, "dark"], d1: "闇の杖で敵1体を打つ。命中すると敵のこうげき段階が1下がる。", s2: ["デスプリーストの冥府の祈り", 105, "dark"], d2: "冥府への祈りで敵全体を打つ。命中すると中確率で敵を呪い状態にする。", ab: ["死者の導き", "ターン終了時、たおれた味方がいるとき、バトル中1回だけ、その味方を最大HPの25%で復活させる。"] },
  { name: "バルザック", aliases: ["バルザック", "Balzack", "ドラクエのバルザック"], epithet: "変身の魔術師", classId: "monster", elementId: "horror", subElementId: "fire", hp: 185, atk: 36, spd: 24, form: "humanoid", species: "dqm6balzack", s1: ["バルザックの魔封じの杖", 260, "horror"], d1: "魔封じの杖で敵1体を打つ。命中すると中確率で敵を封印状態にする。", s2: ["バルザックのベギラゴンの炎", 110, "horror"], d2: "ベギラゴンの炎で敵全体を打つ。命中すると中確率で敵をやけど状態にする。", ab: ["変身の秘薬", "HPが半分以下になったとき、1回だけこうげき段階が2上がり、すばやさ段階が1上がる。"] },
  { name: "メタルカイザースライム", aliases: ["メタルカイザースライム", "Metal Kaiser Slime", "ドラクエのメタルカイザースライム"], epithet: "白銀の皇帝", classId: "monster", elementId: "metal", subElementId: "light", hp: 190, atk: 32, spd: 30, form: "slime", species: "dqm6metalkaiserslime", s1: ["メタルカイザースライムの白銀の体当たり", 250, "metal"], d1: "白銀の体で敵1体に体当たりする。命中すると自分のすばやさ段階が1上がる。", s2: ["メタルカイザースライムの皇帝の波動", 105, "metal"], d2: "皇帝の波動で敵全体を打つ。命中すると敵のこうげき段階が1下がる。", ab: ["白銀のメタルボディ", "ぼうぎょが上がって受けるダメージが30%減り、状態異常にならない。"] },
  { name: "キラーマシン3", aliases: ["キラーマシン3", "Killing Machine 3", "ドラクエのキラーマシン3"], epithet: "究極の殺戮機械", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 190, atk: 38, spd: 34, form: "golem", species: "dqm6killingmachine3", s1: ["キラーマシン3の超電撃の剣", 280, "metal"], d1: "超電撃の剣で敵1体を斬る。命中すると中確率で敵を麻痺状態にする。", s2: ["キラーマシン3のミサイル連射", 110, "metal"], d2: "ミサイルの連射で敵全体を打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["マシンの学習", "攻撃を受けるたび、受けるダメージの軽減が5%ずつ増える（最大30%）。"] },
  { name: "コングヘッド", aliases: ["コングヘッド", "Konghead", "ドラクエのコングヘッド"], epithet: "巨頭の大猿", classId: "monster", elementId: "battle", subElementId: "wind", hp: 180, atk: 36, spd: 22, form: "beast", species: "dqm6konghead", s1: ["コングヘッドの巨頭の一撃", 270, "battle"], d1: "巨大な頭で敵1体を打つ。命中すると自分のこうげき段階が1上がる。", s2: ["コングヘッドの咆哮", 105, "battle"], d2: "大音声の咆哮で敵全体を打つ。命中すると中確率で敵を恐怖状態にする。", ab: ["巨頭の重み", "近距離わざの威力が\xD71.2になり、遠距離わざの威力が\xD70.8になる。"] },
  { name: "マッスルウータン", aliases: ["マッスルウータン", "Muscle Orangutan", "ドラクエのマッスルウータン"], epithet: "筋肉自慢の猿", classId: "monster", elementId: "battle", subElementId: "earth", hp: 175, atk: 35, spd: 25, form: "beast", species: "dqm6muscleutan", s1: ["マッスルウータンのマッスルプレス", 260, "battle"], d1: "筋肉のプレスで敵1体を潰す。命中すると敵のすばやさ段階が1下がる。", s2: ["マッスルウータンの威嚇のポーズ", 100, "battle"], d2: "威嚇のポーズで敵全体を打つ。命中すると敵のこうげき段階が1下がる。", ab: ["マッスルポーズ", "戦闘開始時、自分のこうげき段階が1上がり、敵全員のすばやさ段階が1下がる。"] },
  { name: "スノーエイプ", aliases: ["スノーエイプ", "Snow Ape", "ドラクエのスノーエイプ"], epithet: "雪原の大猿", classId: "monster", elementId: "ice", subElementId: "wind", hp: 170, atk: 33, spd: 29, form: "beast", species: "dqm6snowape", s1: ["スノーエイプの雪玉の投げつけ", 250, "ice"], d1: "巨大な雪玉を敵1体に投げつける。命中すると中確率で敵を凍結状態にする。", s2: ["スノーエイプの吹雪の雄叫び", 110, "ice"], d2: "吹雪の雄叫びで敵全体を打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["雪原の狩人", "敵が凍結状態のとき、自分の技の威力が\xD71.5になる。"] },
  { name: "マンドリル", aliases: ["マンドリル", "Mandrill", "ドラクエのマンドリル"], epithet: "極彩色の猿", classId: "monster", elementId: "battle", subElementId: "horror", hp: 170, atk: 34, spd: 31, form: "beast", species: "dqm6mandrill", s1: ["マンドリルの極彩色の牙", 260, "battle"], d1: "極彩色の牙で敵1体を噛む。命中すると中確率で敵を毒状態にする。", s2: ["マンドリルの群れの奇声", 105, "battle"], d2: "群れの奇声で敵全体を打つ。命中すると中確率で敵を混乱状態にする。", ab: ["極彩色の威嚇", "自分が攻撃を受けたとき、30%の確率で攻撃者のすばやさ段階が1下がる。"] },
  { name: "バブーン", aliases: ["バブーン", "Baboon", "ドラクエのバブーン"], epithet: "荒野の猿", classId: "monster", elementId: "battle", subElementId: "wind", hp: 165, atk: 32, spd: 33, form: "beast", species: "dqm6baboon", s1: ["バブーンの跳躍の拳", 250, "battle"], d1: "跳躍の拳で敵1体を打つ。命中すると自分のすばやさ段階が1上がる。", s2: ["バブーンの砂煙の舞", 105, "battle"], d2: "砂煙の舞で敵全体を打つ。命中すると中確率で敵を幻状態にする。", ab: ["俊敏な身のこなし", "25%の確率で攻撃を回避する。"] },
  { name: "ヒババンゴ", aliases: ["ヒババンゴ", "Hibabango", "ドラクエのヒババンゴ"], epithet: "茶色の大猿", classId: "monster", elementId: "battle", subElementId: "earth", hp: 180, atk: 37, spd: 23, form: "beast", species: "dqm6hibabango", s1: ["ヒババンゴの怒りの拳", 270, "battle"], d1: "怒りの拳で敵1体を打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ヒババンゴの暴走", 110, "battle"], d2: "暴走して敵全体を打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["怒りの連打", "失ったHP10%ごとに、自分の技の威力が5%上がる（最大\xD71.5）。"] },
  { name: "グレイトマーマン", aliases: ["グレイトマーマン", "Great Merman", "ドラクエのグレイトマーマン"], epithet: "偉大なマーマン", classId: "monster", elementId: "water", subElementId: "battle", hp: 185, atk: 35, spd: 26, form: "beast", species: "dqm6greatmerman", s1: ["グレイトマーマンの偉大な槍", 270, "water"], d1: "偉大な槍で敵1体を突く。命中すると敵のすばやさ段階が1下がる。", s2: ["グレイトマーマンの潮流の波動", 110, "water"], d2: "潮流の波動で敵全体を打つ。命中すると敵のこうげき段階が1下がる。", ab: ["荒波の皮膚", "自分が攻撃を受けたとき、受けたダメージの10%を攻撃者に跳ね返す。"] },
  { name: "ザバン", aliases: ["ザバン", "Zaban", "ドラクエのザバン"], epithet: "深海の戦士", classId: "monster", elementId: "water", subElementId: "dark", hp: 170, atk: 34, spd: 28, form: "beast", species: "dqm6zaban", s1: ["ザバンの深海の顎", 260, "water"], d1: "深海の顎で敵1体を噛む。命中すると中確率で敵を毒状態にする。", s2: ["ザバンの暗流の渦", 105, "water"], d2: "暗流の渦で敵全体を打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["深海の奇襲", "自分が最初に与える攻撃の威力が\xD71.4になる（バトル中1回）。"] },
  { name: "キングミニデーモン", aliases: ["キングミニデーモン", "King Mini Demon", "ドラクエのキングミニデーモン"], epithet: "小さな悪魔の王", classId: "monster", elementId: "horror", subElementId: "dark", hp: 175, atk: 34, spd: 27, form: "humanoid", species: "dqm6kingminidemon", s1: ["キングミニデーモンの王のフォーク", 250, "horror"], d1: "王のフォークで敵1体を突く。命中すると自分のこうげき段階が1上がる。", s2: ["キングミニデーモンのメラゾーマの炎", 110, "horror"], d2: "メラゾーマの炎で敵全体を打つ。命中すると中確率で敵をやけど状態にする。", ab: ["小悪魔の王冠", "戦闘開始時、味方全員のこうげき段階が1上がり、敵全員のこうげき段階が1下がる。"] },
  { name: "ベビーゴイル", aliases: ["ベビーゴイル", "Baby Goyle", "ドラクエのベビーゴイル"], epithet: "小さなガーゴイル", classId: "monster", elementId: "horror", subElementId: "wind", hp: 165, atk: 30, spd: 30, form: "beast", species: "dqm6babygoyle", s1: ["ベビーゴイルの石の爪", 240, "horror"], d1: "石の爪で敵1体を引っかく。命中すると中確率で敵を麻痺状態にする。", s2: ["ベビーゴイルの石化の眼差し", 100, "horror"], d2: "石化の眼差しで敵全体を打つ。命中すると中確率で敵を封印状態にする。", ab: ["石化の体", "自分が攻撃を受けたとき、20%の確率で攻撃者をすくみ状態にする。"] },
  { name: "ベビーデビル", aliases: ["ベビーデビル", "Baby Devil", "ドラクエのベビーデビル"], epithet: "悪魔の赤子", classId: "monster", elementId: "dark", subElementId: "horror", hp: 160, atk: 29, spd: 32, form: "humanoid", species: "dqm6babydevil", s1: ["ベビーデビルのイオラの火球", 240, "dark"], d1: "イオラの火球を敵1体に投げる。命中すると中確率で敵をやけど状態にする。", s2: ["ベビーデビルの悪魔の子守唄", 105, "dark"], d2: "悪魔の子守唄で敵全体を打つ。命中すると敵をねむけ状態にすることがある。", ab: ["悪魔のささやき", "自分の技が命中したとき、25%の確率で敵のこうげき段階が1下がる。"] },
  { name: "スモールデッド", aliases: ["スモールデッド", "Small Dead", "ドラクエのスモールデッド"], epithet: "小さな亡者", classId: "monster", elementId: "dark", subElementId: "horror", hp: 165, atk: 31, spd: 21, form: "humanoid", species: "dqm6smalldead", s1: ["スモールデッドの腐った爪", 250, "dark"], d1: "腐った爪で敵1体を引っかく。命中すると中確率で敵を毒状態にする。", s2: ["スモールデッドの亡者の霧", 105, "dark"], d2: "亡者の霧で敵全体を打つ。命中すると中確率で敵を呪い状態にする。", ab: ["ゾンビの再生", "毎ターン終了時、自分のHPを最大HPの6%回復する。"] },
  { name: "ギガデーモン", aliases: ["ギガデーモン", "Giga Demon", "ドラクエのギガデーモン"], epithet: "結界の番人", classId: "monster", elementId: "dark", subElementId: "dragon", hp: 190, atk: 38, spd: 22, form: "beast", species: "dqm7gigademon", s1: ["ギガデーモンの巨棍の一撃", 280, "dark"], d1: "巨棍で敵1体を叩きつぶす。命中すると敵のこうげき段階が1下がる。", s2: ["ギガデーモンの結界の咆哮", 105, "dark"], d2: "結界の咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["結界の守り手", "味方全体のぼうぎょが上がって受けるダメージが10%減る。"] },
  { name: "妖魔ゲモン", aliases: ["妖魔ゲモン", "Gemon", "ドラクエの妖魔ゲモン"], epithet: "闇の神鳥の腹心", classId: "monster", elementId: "dark", subElementId: "wind", hp: 185, atk: 36, spd: 27, form: "bird", species: "dqm7gemon", s1: ["妖魔ゲモンの三本角の突撃", 270, "dark"], d1: "三本の角で敵1体に突進する。命中すると自分のこうげき段階が1上がる。", s2: ["妖魔ゲモンの闇の神鳥の呼び声", 110, "dark"], d2: "闇の神鳥の呼び声で敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["神鳥への忠誠", "味方にジャミラスがいるとき、自分の技の威力が1.3倍になる。"] },
  { name: "ジャミラス", aliases: ["ジャミラス", "Jamirus", "ドラクエのジャミラス"], epithet: "しあわせの国の魔王", classId: "monster", elementId: "wind", subElementId: "fire", hp: 185, atk: 37, spd: 30, form: "beast", species: "dqm7jamirus", s1: ["ジャミラスの鷲掴み", 260, "wind"], d1: "鷲の爪で敵1体を掴み上げる。命中すると敵のすばやさ段階が1下がる。", s2: ["ジャミラスの火炎の息", 110, "wind"], d2: "火炎の息で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["しあわせの国の誘い", "戦闘開始時、敵全体を50%の確率で幻状態にする。"] },
  { name: "しにがみ", aliases: ["しにがみ", "Mean Spirit", "ドラクエのしにがみ"], epithet: "死の使い", classId: "monster", elementId: "dark", subElementId: "horror", hp: 170, atk: 33, spd: 31, form: "ghost", species: "dqm7shinigami", s1: ["しにがみの冥府の鎌", 260, "dark"], d1: "冥府の鎌で敵1体を斬る。命中すると中確率で敵を呪い状態にする。", s2: ["しにがみの死の踊り", 105, "dark"], d2: "死の踊りで敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["冥府の宣告", "自分の技が命中したとき、15%の確率で敵のこうげき段階を2下げる。"] },
  { name: "マミー", aliases: ["マミー", "Mummy", "ドラクエのマミー"], epithet: "生者を憎む屍", classId: "monster", elementId: "dark", subElementId: "horror", hp: 165, atk: 31, spd: 24, form: "humanoid", species: "dqm7mummy", s1: ["マミーの眠りの腕", 250, "dark"], d1: "眠りの腕で敵1体を打つ。命中すると中確率で敵をねむけ状態にする。", s2: ["マミーの呪いの包帯", 100, "dark"], d2: "呪いの包帯で敵全体を絡めとる。命中すると中確率で敵を呪い状態にする。", ab: ["眠りの呪い", "自分が攻撃を受けたとき、20%の確率で攻撃者をねむけ状態にする。"] },
  { name: "メイジキメラ", aliases: ["メイジキメラ", "Hocus Chimaera", "ドラクエのメイジキメラ"], epithet: "魔女の使い魔", classId: "monster", elementId: "fire", subElementId: "wind", hp: 170, atk: 32, spd: 32, form: "beast", species: "dqm7hocuschimera", s1: ["メイジキメラの魔女の火炎", 250, "fire"], d1: "魔女の火炎を敵1体に浴びせる。命中すると中確率で敵をやけど状態にする。", s2: ["メイジキメラの呪文の嵐", 105, "fire"], d2: "呪文の嵐で敵全体を襲う。命中すると中確率で敵を混乱状態にする。", ab: ["魔女の呪文", "自分の技が命中したとき、20%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "ホークブリザード", aliases: ["ホークブリザード", "Snowbird", "ドラクエのホークブリザード"], epithet: "氷の猛禽", classId: "monster", elementId: "ice", subElementId: "wind", hp: 175, atk: 33, spd: 34, form: "bird", species: "dqm7snowbird", s1: ["ホークブリザードのこごえるくちばし", 260, "ice"], d1: "こごえるくちばしで敵1体をつつく。命中すると中確率で敵を凍結状態にする。", s2: ["ホークブリザードの凍える吹雪", 110, "ice"], d2: "凍える吹雪で敵全体を凍らせる。命中した敵のすばやさ段階が1下がる。", ab: ["氷の翼", "敵が凍結状態のとき、自分のすばやさが1.5倍になる。"] },
  { name: "じごくのよろい", aliases: ["じごくのよろい", "Infernal Armour", "ドラクエのじごくのよろい"], epithet: "地獄の鎧", classId: "monster", elementId: "dark", subElementId: "metal", hp: 185, atk: 36, spd: 21, form: "golem", species: "dqm7infernalarmour", s1: ["じごくのよろいの呪いの大剣", 270, "dark"], d1: "呪いの大剣で敵1体を斬る。命中すると敵のこうげき段階が1下がる。", s2: ["じごくのよろいの落雷の剣", 105, "dark"], d2: "落雷の剣で敵全体を打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["呪いの甲冑", "ぼうぎょが上がって受けるダメージが15%減り、受けたダメージの5%を攻撃者に跳ね返す。"] },
  { name: "くさった死体", aliases: ["くさった死体", "Walking Corpse", "ドラクエのくさった死体"], epithet: "さまよう屍", classId: "monster", elementId: "dark", subElementId: "earth", hp: 160, atk: 29, spd: 20, form: "humanoid", species: "dqm7walkingcorpse", s1: ["くさった死体の腐敗の腕", 240, "dark"], d1: "腐敗した腕で敵1体を殴る。命中すると中確率で敵を毒状態にする。", s2: ["くさった死体の腐敗の息", 105, "dark"], d2: "腐敗の息で敵全体を蝕む。命中すると中確率で敵を毒状態にする。", ab: ["腐敗の体", "毎ターン終了時、自分のHPを最大HPの4%回復し、隣接する味方のHPを最大HPの2%回復する。"] },
  { name: "ドロル", aliases: ["ドロル", "Drohl Drone", "ドラクエのドロル"], epithet: "謎の浮遊生物", classId: "monster", elementId: "horror", subElementId: "dark", hp: 165, atk: 30, spd: 29, form: "ghost", species: "dqm7drohldrone", s1: ["ドロルのねばつく舌", 250, "horror"], d1: "ねばつく舌で敵1体を舐める。命中すると中確率で敵を麻痺状態にする。", s2: ["ドロルの謎の胞子", 105, "horror"], d2: "謎の胞子で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["謎の粘液", "毎ラウンド開始時、自分の技の威力が5%上がる（最大\xD71.3）。"] },
  { name: "ブラッドハンド", aliases: ["ブラッドハンド", "Bloody Hand", "ドラクエのブラッドハンド"], epithet: "悪魔の招き手", classId: "monster", elementId: "dark", subElementId: "horror", hp: 170, atk: 34, spd: 26, form: "ghost", species: "dqm7bloodyhand", s1: ["ブラッドハンドの血の爪", 260, "dark"], d1: "血の爪で敵1体を切り裂く。与えたダメージの25%を自分のHPとして回復する。", s2: ["ブラッドハンドの血の呼び声", 100, "dark"], d2: "血の呼び声で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["血の招き", "自分が攻撃を受けたとき、30%の確率でHPが最も低い味方1体のHPを最大HPの5%回復する。"] },
  { name: "ドラキーマ", aliases: ["ドラキーマ", "Drackyma", "ドラクエのドラキーマ"], epithet: "月夜のコウモリ", classId: "monster", elementId: "dark", subElementId: "wind", hp: 165, atk: 31, spd: 36, form: "bird", species: "dqm7drackyma", s1: ["ドラキーマの血吸いの牙", 250, "dark"], d1: "血吸いの牙で敵1体に噛みつく。命中すると自分のすばやさ段階が1上がる。", s2: ["ドラキーマの夜の羽ばたき", 105, "dark"], d2: "夜の羽ばたきで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["月夜の吸血", "敵がねむけ状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ガチャコッコ", aliases: ["ガチャコッコ", "Clockwork Cuckoo", "ドラクエのガチャコッコ"], epithet: "機械仕掛けの鳥", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 170, atk: 32, spd: 33, form: "bird", species: "dqm7clockworkcuckoo", s1: ["ガチャコッコの刃の翼", 260, "metal"], d1: "刃の翼で敵1体を斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["ガチャコッコの羽の嵐", 110, "metal"], d2: "羽の嵐で敵全体を斬る。命中した敵のこうげき段階が1下がる。", ab: ["機械の反撃", "自分が攻撃を受けたとき、25%の確率で攻撃者に30ダメージを与える。"] },
  { name: "おおがらす", aliases: ["おおがらす", "Great Crow", "ドラクエのおおがらす"], epithet: "大きなカラス", classId: "monster", elementId: "wind", subElementId: "dark", hp: 160, atk: 30, spd: 35, form: "bird", species: "dqm7greatcrow", s1: ["おおがらすの鋭い嘴", 250, "wind"], d1: "鋭い嘴で敵1体をつつく。命中すると自分のこうげき段階が1上がる。", s2: ["おおがらすの黒い羽根", 105, "wind"], d2: "黒い羽根で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["黒い翼の疾風", "自分のすばやさ段階が上がっている間、自分の技の威力が1.3倍になる。"] },
  { name: "スターキメラ", aliases: ["スターキメラ", "Cosmic Chimaera", "ドラクエのスターキメラ"], epithet: "星のキメラ", classId: "monster", elementId: "light", subElementId: "wind", hp: 180, atk: 35, spd: 28, form: "beast", species: "dqm7cosmicchimera", s1: ["スターキメラの星の爪", 270, "light"], d1: "星の爪で敵1体を切り裂く。命中すると自分のすばやさ段階が1上がる。", s2: ["スターキメラの星屑の息", 110, "light"], d2: "星屑の息で敵全体を打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["星屑の輝き", "HPが半分以下になると、自分の技の威力が1.3倍になり、すばやさが1.3倍になる。"] },
  { name: "じんめんじゅ", aliases: ["じんめんじゅ", "Treeface", "ドラクエのじんめんじゅ"], epithet: "人面の樹", classId: "monster", elementId: "earth", subElementId: "wind", hp: 175, atk: 32, spd: 22, form: "plant", species: "dqm7treeface", s1: ["じんめんじゅの人面の睨み", 240, "earth"], d1: "人面の睨みで敵1体を怯えさせる。命中すると中確率で敵を封印状態にする。", s2: ["じんめんじゅの根の絡みつき", 100, "earth"], d2: "根の絡みつきで敵全体を縛る。命中した敵のすばやさ段階が1下がる。", ab: ["人面樹の根", "毎ターン終了時、敵全体に最大HPの3%のダメージを与える。"] },
  { name: "デスストーカー", aliases: ["デスストーカー", "Heavy Hood", "ドラクエのデスストーカー"], epithet: "赤い仮面の殺人鬼", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 37, spd: 26, form: "humanoid", species: "dqm8heavyhood", s1: ["デスストーカーの赤い斧の一撃", 270, "dark"], d1: "赤い斧で敵1体を斬りつける。命中すると敵のこうげき段階が1下がる。", s2: ["デスストーカーの殺気の咆哮", 105, "dark"], d2: "殺気の咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["赤い仮面の追跡", "自分の技が命中したとき、敵のHPが半分以下の場合、追加で30ダメージを与える。"] },
  { name: "シャドー", aliases: ["シャドー", "Shado", "ドラクエのシャドー"], epithet: "実体なき幻影", classId: "monster", elementId: "dark", subElementId: "horror", hp: 170, atk: 32, spd: 34, form: "ghost", species: "dqm8shadow", s1: ["シャドーのかぎ爪", 250, "dark"], d1: "かぎ爪で敵1体を切り裂く。命中すると中確率で敵を凍結状態にする。", s2: ["シャドーの凍てつく息", 105, "dark"], d2: "凍てつく息で敵全体を凍らせる。命中した敵のすばやさ段階が1下がる。", ab: ["実体なき体", "近距離技のダメージを30%軽減する。"] },
  { name: "おばけキノコ", aliases: ["おばけキノコ", "Funghoul", "ドラクエのおばけキノコ"], epithet: "眠りのキノコ", classId: "monster", elementId: "horror", subElementId: "wind", hp: 160, atk: 28, spd: 22, form: "plant", species: "dqm8funghoul", s1: ["おばけキノコの眠りの胞子", 240, "horror"], d1: "眠りの胞子を敵1体に浴びせる。命中すると中確率で敵をねむけ状態にする。", s2: ["おばけキノコの胞子の舞", 105, "horror"], d2: "胞子の舞で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["夢の胞子", "自分の技が命中したとき、30%の確率で敵をねむけ状態にする。ねむけ状態の敵に自分の技が命中したとき、与えたダメージの20%を自分のHPとして回復する。"] },
  { name: "デスフラッター", aliases: ["デスフラッター", "Raven Lunatic", "ドラクエのデスフラッター"], epithet: "災いの黒い鳥", classId: "monster", elementId: "wind", subElementId: "dark", hp: 165, atk: 31, spd: 38, form: "bird", species: "dqm8ravenlunatic", s1: ["デスフラッターの岩砕きの爪", 260, "wind"], d1: "岩をも砕く爪で敵1体を切り裂く。命中すると敵のすばやさ段階が1下がる。", s2: ["デスフラッターの災いの鳴き声", 110, "wind"], d2: "災いの鳴き声で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["二回行動の凶鳥", "毎ラウンド開始時、25%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "メガザルロック", aliases: ["メガザルロック", "Megazarock", "ドラクエのメガザルロック"], epithet: "赤い岩の長", classId: "monster", elementId: "earth", subElementId: "light", hp: 190, atk: 35, spd: 18, form: "golem", species: "dqm8megazarock", s1: ["メガザルロックの巨岩の体当たり", 250, "earth"], d1: "巨岩の体で敵1体に体当たりする。命中すると自分のこうげき段階が1上がる。", s2: ["メガザルロックの大地の鳴動", 105, "earth"], d2: "大地の鳴動で敵全体を揺らす。命中した敵のこうげき段階が1下がる。", ab: ["メガザルの加護", "HPが半分以下になると、1回だけ味方全体のHPを最大HPの15%回復する。"] },
  { name: "あくまのめだま", aliases: ["あくまのめだま", "Heyedra", "ドラクエのあくまのめだま"], epithet: "天井の赤い目玉", classId: "monster", elementId: "horror", subElementId: "dark", hp: 165, atk: 30, spd: 26, form: "ghost", species: "dqm8heyedra", s1: ["あくまのめだまの邪眼の光", 250, "horror"], d1: "邪眼の光で敵1体を射抜く。命中すると中確率で敵を封印状態にする。", s2: ["あくまのめだまの不思議な踊り", 105, "horror"], d2: "不思議な踊りで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["天井の目", "自分が攻撃を受けたとき、25%の確率で攻撃者を混乱状態にする。"] },
  { name: "スカルガルー", aliases: ["スカルガルー", "Guaardvark", "ドラクエのスカルガルー"], epithet: "どくろを抱くカンガルー", classId: "monster", elementId: "horror", subElementId: "ice", hp: 170, atk: 32, spd: 30, form: "beast", species: "dqm8guaardvark", s1: ["スカルガルーの混乱の爪", 250, "horror"], d1: "混乱の爪で敵1体を切り裂く。命中すると中確率で敵を混乱状態にする。", s2: ["スカルガルーのつめたい息", 105, "horror"], d2: "つめたい息で敵全体を凍らせる。命中した敵のすばやさ段階が1下がる。", ab: ["狂戦士の本能", "自分が混乱状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "まおうのつかい", aliases: ["まおうのつかい", "Demon-at-arms", "ドラクエのまおうのつかい"], epithet: "四本腕の魔人", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 37, spd: 28, form: "humanoid", species: "dqm8demonatarms", s1: ["まおうのつかいの四本腕の斬撃", 270, "dark"], d1: "四本の腕で敵1体を斬りつける。命中すると自分のこうげき段階が1上がる。", s2: ["まおうのつかいのメラゾーマの業火", 110, "dark"], d2: "メラゾーマの業火で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["四本腕の乱撃", "自分の技が命中したとき、20%の確率で敵全体に30ダメージを与える。"] },
  { name: "ハデスナイト", aliases: ["ハデスナイト", "Hades Knight", "ドラクエのハデスナイト"], epithet: "冥府の竜騎士", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 190, atk: 38, spd: 26, form: "dragon", species: "dqm8hadesknight", s1: ["ハデスナイトの冥府の槍", 270, "dragon"], d1: "冥府の槍で敵1体を突く。命中すると中確率で敵を麻痺状態にする。", s2: ["ハデスナイトの超こうねつガス", 110, "dragon"], d2: "超こうねつガスで敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["竜の逆鱗", "自分が攻撃を受けたとき、自分のこうげき段階が1上がる（バトル中最大2回）。"] },
  { name: "デスホール", aliases: ["デスホール", "Death Hole", "ドラクエのデスホール"], epithet: "井戸の底の魔人", classId: "monster", elementId: "dark", subElementId: "earth", hp: 180, atk: 33, spd: 22, form: "golem", species: "dqm8deathhole", s1: ["デスホールの引きずり込む手", 260, "dark"], d1: "井戸の底から伸びる手で敵1体を引きずり込む。命中すると中確率で敵を呪い状態にする。", s2: ["デスホールの絶望の底", 105, "dark"], d2: "絶望の底へ敵全体を引きずり込む。命中すると中確率で敵を恐怖状態にする。", ab: ["絶望の淵", "毎ターン終了時、25%の確率で敵全体のこうげき段階を1下げる。"] },
  { name: "あやしいかげ", aliases: ["あやしいかげ", "Shadower", "ドラクエのあやしいかげ"], epithet: "姿を写す影", classId: "monster", elementId: "dark", subElementId: "horror", hp: 160, atk: 29, spd: 30, form: "ghost", species: "dqm8shade", s1: ["あやしいかげの影の爪", 240, "dark"], d1: "影の爪で敵1体を切り裂く。命中すると自分のすばやさ段階が1上がる。", s2: ["あやしいかげの影の霧", 105, "dark"], d2: "影の霧で敵全体を包む。命中すると中確率で敵を呪い状態にする。", ab: ["姿写しの影", "戦闘開始時、敵全体のうち最もこうげきが高い敵1体のこうげき段階を1下げ、自分のこうげき段階を1上げる。"] },
  { name: "さまようたましい", aliases: ["さまようたましい", "Lost Soul", "ドラクエのさまようたましい"], epithet: "さまよう青い魂", classId: "monster", elementId: "dark", subElementId: "fire", hp: 155, atk: 28, spd: 24, form: "ghost", species: "dqm8lostsoul", s1: ["さまようたましいの青い火", 250, "dark"], d1: "青い火で敵1体を焼く。命中すると中確率で敵を混乱状態にする。", s2: ["さまようたましいの迷いの霧", 105, "dark"], d2: "迷いの霧で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["迷いの魂", "毎ラウンド開始時、20%の確率で敵全体を混乱状態にする。"] },
  { name: "メタルスコーピオン", aliases: ["メタルスコーピオン", "Metal Scorpion", "ドラクエのメタルスコーピオン"], epithet: "鋼鉄の大サソリ", classId: "monster", elementId: "metal", subElementId: "earth", hp: 185, atk: 36, spd: 28, form: "beast", species: "dqm8metalscorpion", s1: ["メタルスコーピオンの鋼鉄の針", 260, "metal"], d1: "鋼鉄の針で敵1体を刺す。命中すると中確率で敵を毒状態にする。", s2: ["メタルスコーピオンの鋼鉄のハサミ", 110, "metal"], d2: "鋼鉄のハサミで敵全体を切り裂く。命中した敵のすばやさ段階が1下がる。", ab: ["鋼鉄の甲羅", "ぼうぎょが上がって受けるダメージが20%減り、毒・麻痺状態にならない。"] },
  { name: "ミイラ男", aliases: ["ミイラ男", "Mummy Boy", "ドラクエのミイラ男"], epithet: "包帯の死者", classId: "monster", elementId: "dark", subElementId: "horror", hp: 165, atk: 31, spd: 20, form: "humanoid", species: "dqm8mummyboy", s1: ["ミイラ男のねじれた腕", 250, "dark"], d1: "ねじれた腕で敵1体を打つ。命中すると中確率で敵を呪い状態にする。", s2: ["ミイラ男の憎しみの玉", 105, "dark"], d2: "憎しみの玉で敵全体を打つ。命中すると中確率で敵を封印状態にする。", ab: ["怨念の包帯", "自分の技が命中したとき、20%の確率で敵を呪い状態にする。呪い状態の敵への自分の技の威力が1.3倍になる。"] },
  { name: "おおさそり", aliases: ["おおさそり", "Scorpion", "ドラクエのおおさそり"], epithet: "黄色い大サソリ", classId: "monster", elementId: "earth", subElementId: "battle", hp: 170, atk: 33, spd: 30, form: "beast", species: "dqm8scorpion", s1: ["おおさそりの毒の針", 260, "earth"], d1: "毒の針で敵1体を刺す。命中すると中確率で敵を毒状態にする。", s2: ["おおさそりの砂の嵐", 105, "earth"], d2: "砂の嵐で敵全体を包む。命中すると中確率で敵を幻状態にする。", ab: ["毒針の脅威", "敵が毒状態のとき、自分の技の威力が1.5倍になる。毒状態の敵に自分の技が命中したとき、与えたダメージの25%を自分のHPとして回復する。"] },
  { name: "キングリザード", aliases: ["キングリザード", "Liege Lizard", "ドラクエのキングリザード"], epithet: "王者の風格を持つ竜", classId: "monster", elementId: "dragon", subElementId: "fire", hp: 190, atk: 38, spd: 26, form: "dragon", species: "dqm8liegelizard", s1: ["キングリザードのしゃくねつ火球", 270, "dragon"], d1: "しゃくねつの火球で敵1体を焼く。命中すると中確率で敵をやけど状態にする。", s2: ["キングリザードの煉獄火炎", 110, "dragon"], d2: "煉獄の火炎で敵全体を焼く。命中した敵のこうげき段階が1下がる。", ab: ["竜眼の守り", "自分が攻撃を受けたとき、20%の確率で次の1ターン、受けるダメージを無効化する。"] },
  { name: "ギガミュータント", aliases: ["ギガミュータント", "Gigalumph", "ドラクエのギガミュータント"], epithet: "六枚の翼の魔獣", classId: "monster", elementId: "ice", subElementId: "battle", hp: 180, atk: 34, spd: 24, form: "beast", species: "dqm9gigalumph", s1: ["ギガミュータントのこごえる息", 260, "ice"], d1: "こごえる息で敵1体を凍らせる。命中すると中確率で敵を凍結状態にする。", s2: ["ギガミュータントの氷の嵐", 105, "ice"], d2: "氷の嵐で敵全体を凍らせる。命中した敵のすばやさ段階が1下がる。", ab: ["突然変異の体", "自分は凍結状態にならない。自分の技が命中したとき、15%の確率で敵を凍結状態にする。"] },
  { name: "マジックアーマー", aliases: ["マジックアーマー", "Magic Armour", "ドラクエのマジックアーマー"], epithet: "まほうの鎧の騎士", classId: "monster", elementId: "metal", subElementId: "light", hp: 185, atk: 33, spd: 22, form: "golem", species: "dqm9magicarmour", s1: ["マジックアーマーの魔法の斬撃", 270, "metal"], d1: "魔法の斬撃で敵1体を斬る。命中すると敵のこうげき段階が1下がる。", s2: ["マジックアーマーの魔力の波動", 105, "metal"], d2: "魔力の波動で敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["魔法鎧の守り", "自分が攻撃を受けたとき、受けたダメージの10%を自分のHPとして回復する。"] },
  { name: "ヒートギズモ", aliases: ["ヒートギズモ", "Hell Nino", "ドラクエのヒートギズモ"], epithet: "火の息を吐く赤い雲", classId: "monster", elementId: "fire", subElementId: "wind", hp: 160, atk: 30, spd: 30, form: "ghost", species: "dqm9hellnino", s1: ["ヒートギズモの火の息", 250, "fire"], d1: "火の息で敵1体を焼く。命中すると中確率で敵をやけど状態にする。", s2: ["ヒートギズモの灼熱の雲", 110, "fire"], d2: "灼熱の雲で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["灼熱の赤い雲", "自分の技が命中したとき、20%の確率で敵をやけど状態にする。やけど状態の敵への自分の技の威力が1.3倍になる。"] },
  { name: "ワイバーンドッグ", aliases: ["ワイバーンドッグ", "Wyvern Dog", "ドラクエのワイバーンドッグ"], epithet: "炎の犬竜", classId: "monster", elementId: "dragon", subElementId: "fire", hp: 175, atk: 36, spd: 38, form: "beast", species: "dqm9wyverndog", s1: ["ワイバーンドッグのもえさかる火球", 270, "dragon"], d1: "もえさかる火球で敵1体を焼く。命中すると中確率で敵をやけど状態にする。", s2: ["ワイバーンドッグの獰猛な咆哮", 105, "dragon"], d2: "獰猛な咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["猛犬の咆哮", "毎ラウンド開始時、20%の確率で自分のこうげき段階が1上がる。"] },
  { name: "くものきょじん", aliases: ["くものきょじん", "Cloud Surfer", "ドラクエのくものきょじん"], epithet: "上空の雲の巨人", classId: "monster", elementId: "wind", subElementId: "dark", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "dqm9cloudsurfer", s1: ["くものきょじんの巨体の踏みつけ", 260, "wind"], d1: "巨体で敵1体を踏みつける。命中すると敵のすばやさ段階が1下がる。", s2: ["くものきょじんの雲の鎌", 105, "wind"], d2: "雲の鎌で敵全体を切り裂く。命中した敵のこうげき段階が1下がる。", ab: ["上空の見張り", "戦闘開始時、敵全体のすばやさ段階を1下げ、自分のすばやさ段階を1上げる。"] },
  { name: "デーモンバウム", aliases: ["デーモンバウム", "Stump Champ", "ドラクエのデーモンバウム"], epithet: "怒りの赤い切り株", classId: "monster", elementId: "earth", subElementId: "dark", hp: 175, atk: 33, spd: 20, form: "plant", species: "dqm9stumpchamp", s1: ["デーモンバウムの怒りの枝", 250, "earth"], d1: "怒りの枝で敵1体を打つ。命中すると中確率で敵を呪い状態にする。", s2: ["デーモンバウムの眠りの踊り", 105, "earth"], d2: "眠りの踊りで敵全体を眠りに誘う。命中すると中確率で敵をねむけ状態にする。", ab: ["赤い怒りの樹", "HPが半分以下になると、自分の技の威力が1.3倍になり、受けるダメージが10%増える。"] },
  { name: "スライムベホマズン", aliases: ["スライムベホマズン", "King Cureslime", "ドラクエのスライムベホマズン"], epithet: "魔物界のトップセラピスト", classId: "monster", elementId: "lovely", subElementId: "light", hp: 180, atk: 28, spd: 26, form: "slime", species: "dqm9kingcureslime", s1: ["スライムベホマズンの王冠の体当たり", 250, "lovely"], d1: "王冠の体で敵1体に体当たりする。命中すると自分のこうげき段階が1上がる。", s2: ["スライムベホマズンの圧し潰し", 110, "lovely"], d2: "巨体で敵全体を圧し潰す。命中した敵のすばやさ段階が1下がる。", ab: ["王冠の加護", "自分の技が命中したとき、20%の確率で味方全体のHPを最大HPの3%回復する。"] },
  { name: "デビルロード", aliases: ["デビルロード", "Devil Road", "ドラクエのデビルロード"], epithet: "金の体毛の悪魔", classId: "monster", elementId: "dark", subElementId: "battle", hp: 175, atk: 35, spd: 30, form: "beast", species: "dqm9devilroad", s1: ["デビルロードの金色の爪", 260, "dark"], d1: "金色の爪で敵1体を切り裂く。命中すると中確率で敵を混乱状態にする。", s2: ["デビルロードのメガンテの火花", 110, "dark"], d2: "メガンテの火花で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["メガンテの覚悟", "自分のHPが1/4以下になると、自分の技の威力が1.5倍になる。"] },
  { name: "魔女グレイツェル", aliases: ["魔女グレイツェル", "Valencia", "ドラクエの魔女グレイツェル"], epithet: "食べ物に変える魔女", classId: "monster", elementId: "dark", subElementId: "faker", hp: 165, atk: 31, spd: 32, form: "humanoid", species: "dqm9valencia", s1: ["魔女グレイツェルの食べ物への変身", 240, "dark"], d1: "食べ物への変身で敵1体を呪う。命中すると中確率で敵を封印状態にする。", s2: ["魔女グレイツェルの誘惑の微笑み", 105, "dark"], d2: "誘惑の微笑みで敵全体を惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["食物変化の呪い", "自分の技が命中したとき、15%の確率で敵をすくみ状態にする。"] },
  { name: "マネマネ", aliases: ["マネマネ", "Float-o-copier", "ドラクエのマネマネ"], epithet: "姿を写す火の精", classId: "monster", elementId: "faker", subElementId: "dark", hp: 160, atk: 29, spd: 36, form: "ghost", species: "dqm9floatocopier", s1: ["マネマネのものまねの牙", 250, "faker"], d1: "ものまねの牙で敵1体に噛みつく。命中すると自分のすばやさ段階が1上がる。", s2: ["マネマネのまねっこの踊り", 105, "faker"], d2: "まねっこの踊りで敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["へんしんの術", "戦闘開始時、敵全体のうち最もすばやさが高い敵1体のすばやさ段階を1下げ、自分のすばやさ段階を1上げる。"] },
  { name: "ガーゴイル", aliases: ["ガーゴイル", "Gargoyle", "ドラクエのガーゴイル"], epithet: "空飛ぶ剣の番人", classId: "monster", elementId: "wind", subElementId: "dark", hp: 170, atk: 34, spd: 30, form: "bird", species: "dqm9gargoyle", s1: ["ガーゴイルの石像の剣", 260, "wind"], d1: "石像の剣で敵1体を斬る。命中すると中確率で敵を封印状態にする。", s2: ["ガーゴイルの鋭い翼", 110, "wind"], d2: "鋭い翼で敵全体を切り裂く。命中した敵のすばやさ段階が1下がる。", ab: ["封魔の翼", "自分の技が命中したとき、20%の確率で敵を封印状態にする。"] },
  { name: "フロストギズモ", aliases: ["フロストギズモ", "Freezing Fog", "ドラクエのフロストギズモ"], epithet: "凍てつく雪雲", classId: "monster", elementId: "ice", subElementId: "wind", hp: 155, atk: 28, spd: 26, form: "ghost", species: "dqm9freezingfog", s1: ["フロストギズモの冷たい霧", 250, "ice"], d1: "冷たい霧で敵1体を凍らせる。命中すると中確率で敵を凍結状態にする。", s2: ["フロストギズモの吹雪の渦", 110, "ice"], d2: "吹雪の渦で敵全体を凍らせる。命中した敵のこうげき段階が1下がる。", ab: ["凍てつく霧", "毎ターン終了時、20%の確率で敵全体を凍結状態にする。"] },
  { name: "ランプのまじん", aliases: ["ランプのまじん", "Low Djinks", "ドラクエのランプのまじん"], epithet: "雲に乗る魔人", classId: "monster", elementId: "wind", subElementId: "dark", hp: 165, atk: 31, spd: 28, form: "humanoid", species: "dqm9lowdjinks", s1: ["ランプのまじんの風の鎌", 260, "wind"], d1: "風の鎌で敵1体を切り裂く。命中すると敵のこうげき段階が1下がる。", s2: ["ランプのまじんのつむじ風", 105, "wind"], d2: "つむじ風で敵全体を巻き込む。命中すると中確率で敵を混乱状態にする。", ab: ["魔人の逆風", "自分が攻撃を受けたとき、20%の確率で攻撃者を幻状態にする。"] },
  { name: "アームライオン", aliases: ["アームライオン", "Arm Lion", "ドラクエのアームライオン"], epithet: "四本腕の魔界獅子", classId: "monster", elementId: "battle", subElementId: "wind", hp: 185, atk: 37, spd: 26, form: "beast", species: "dqm9armlion", s1: ["アームライオンの四本腕の牙", 270, "battle"], d1: "四本腕の牙で敵1体に噛みつく。命中すると敵のすばやさ段階が1下がる。", s2: ["アームライオンの四本腕の咆哮", 110, "battle"], d2: "四本腕の咆哮で敵全体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", ab: ["四腕の獅子王", "自分の近距離技の威力が1.2倍になる。"] },
  { name: "デビルパピヨン", aliases: ["デビルパピヨン", "Devilmoth", "ドラクエのデビルパピヨン"], epithet: "猛毒の蛾", classId: "monster", elementId: "horror", subElementId: "wind", hp: 160, atk: 30, spd: 34, form: "bird", species: "dqm9devilmoth", s1: ["デビルパピヨンのもうどくの鱗粉", 250, "horror"], d1: "もうどくの鱗粉で敵1体を蝕む。命中すると中確率で敵を毒状態にする。", s2: ["デビルパピヨンの毒蛾の鱗粉", 105, "horror"], d2: "毒蛾の鱗粉で敵全体を惑わす。命中すると中確率で敵を幻状態にする。", ab: ["猛毒の鱗粉", "自分の技が命中したとき、25%の確率で敵を毒状態にする。毒状態の敵への自分の技の威力が1.3倍になる。"] },
  { name: "うごくせきぞう", aliases: ["うごくせきぞう", "Living Statue", "ドラクエのうごくせきぞう"], epithet: "動く石の巨像", classId: "monster", elementId: "earth", subElementId: "metal", hp: 190, atk: 35, spd: 16, form: "golem", species: "dqm9livingstatue", s1: ["うごくせきぞうの石像の踏みつけ", 260, "earth"], d1: "石像の体で敵1体を踏みつける。命中すると自分のこうげき段階が1上がる。", s2: ["うごくせきぞうの石像の足音", 105, "earth"], d2: "石像の足音で敵全体を揺らす。命中した敵のすばやさ段階が1下がる。", ab: ["擬態の石像", "戦闘開始時、50%の確率で敵全体のうち最もこうげきが高い敵1体をすくみ状態にする。"] },
  { name: "なげきのきょじん", aliases: ["なげきのきょじん", "Sorrow Giant", "ドラクエのなげきのきょじん"], epithet: "嘆きの門番", classId: "monster", elementId: "dark", subElementId: "earth", hp: 185, atk: 34, spd: 18, form: "humanoid", species: "dqm10sorrowgiant", s1: ["なげきのきょじんの嘆きの雄叫び", 260, "dark"], d1: "嘆きの雄叫びで敵1体を怯えさせる。命中すると中確率で敵を恐怖状態にする。", s2: ["なげきのきょじんの悲しみの雨", 105, "dark"], d2: "悲しみの雨で敵全体を濡らす。命中すると中確率で敵を呪い状態にする。", ab: ["嘆きの門番", "自分が攻撃を受けたとき、25%の確率で攻撃者を恐怖状態にし、自分のHPを最大HPの3%回復する。"] },
  { name: "ダースギズモ", aliases: ["ダースギズモ", "Dark Gizmo", "ドラクエのダースギズモ"], epithet: "金色の呼び声", classId: "monster", elementId: "metal", subElementId: "fire", hp: 165, atk: 30, spd: 32, form: "ghost", species: "dqm10darkgizmo", s1: ["ダースギズモの熱風の呼び声", 250, "fire"], d1: "熱風の呼び声で敵1体を焼く。命中すると中確率で敵をやけど状態にする。", s2: ["ダースギズモの金の霧", 105, "metal"], d2: "金の霧で敵全体を包む。命中すると中確率で敵を混乱状態にする。", ab: ["金の呼び声", "毎ラウンド開始時、25%の確率で味方全体のこうげき段階が1上がる。"] },
  { name: "くもの大王", aliases: ["くもの大王", "Cumulus Rex", "ドラクエのくもの大王"], epithet: "空の王者", classId: "monster", elementId: "wind", subElementId: "thunder", hp: 185, atk: 35, spd: 30, form: "humanoid", species: "dqm10cumulusrex", s1: ["くもの大王の雷鳴の爪", 270, "thunder"], d1: "雷鳴の爪で敵1体を切り裂く。命中すると中確率で敵を麻痺状態にする。", s2: ["くもの大王の雲の嵐", 105, "wind"], d2: "雲の嵐で敵全体を巻き込む。命中した敵のすばやさ段階が1下がる。", ab: ["空の支配者", "自分の技が命中したとき、20%の確率で敵全体のすばやさ段階が1下がる。"] },
  { name: "ホースデビル", aliases: ["ホースデビル", "Horse Devil", "ドラクエのホースデビル"], epithet: "馬面の悪魔", classId: "monster", elementId: "fire", subElementId: "dark", hp: 170, atk: 33, spd: 28, form: "beast", species: "dqm10horsedevil", s1: ["ホースデビルのメラミの炎", 260, "fire"], d1: "メラミの炎で敵1体を焼く。命中すると中確率で敵をやけど状態にする。", s2: ["ホースデビルの悪魔の羽ばたき", 105, "fire"], d2: "悪魔の羽ばたきで敵全体を怯えさせる。命中すると中確率で敵を混乱状態にする。", ab: ["バフォメットの加護", "敵がやけど状態のとき、自分のすばやさが1.5倍になる。"] },
  { name: "メッサーラ", aliases: ["メッサーラ", "Samigina", "ドラクエのメッサーラ"], epithet: "知能犯の赤い悪魔", classId: "monster", elementId: "dark", subElementId: "fire", hp: 170, atk: 32, spd: 32, form: "beast", species: "dqm10samigina", s1: ["メッサーラのぶきみなひかり", 250, "dark"], d1: "ぶきみなひかりで敵1体を呪う。命中すると中確率で敵を封印状態にする。", s2: ["メッサーラのメラゾーマの炎", 110, "fire"], d2: "メラゾーマの炎で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["知能犯の罠", "戦闘開始時、敵全体のうち最もすばやさが高い敵1体のこうげき段階を1下げ、最もこうげきが高い敵1体のすばやさ段階を1下げる。"] },
  { name: "バルバロッサ", aliases: ["バルバロッサ", "Barbarossa", "ドラクエのバルバロッサ"], epithet: "青き上級悪魔", classId: "monster", elementId: "fire", subElementId: "light", hp: 180, atk: 34, spd: 26, form: "beast", species: "dqm10barbarossa", s1: ["バルバロッサの金のたてがみ", 260, "fire"], d1: "金のたてがみで敵1体を薙ぎ払う。命中すると自分のこうげき段階が1上がる。", s2: ["バルバロッサのメラミの炎", 105, "fire"], d2: "メラミの炎で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["世界樹の葉", "味方が倒れたとき、1回だけその味方を最大HPの25%で復活させる。"] },
  { name: "ミステリドール", aliases: ["ミステリドール", "Pocus Poppet", "ドラクエのミステリドール"], epithet: "呪いのまじない人形", classId: "monster", elementId: "dark", subElementId: "faker", hp: 160, atk: 29, spd: 30, form: "golem", species: "dqm10pocuspoppet", s1: ["ミステリドールのまじないのおどり", 240, "dark"], d1: "まじないのおどりで敵1体を惑わす。命中すると中確率で敵を混乱状態にする。", s2: ["ミステリドールの呪いの文様", 105, "dark"], d2: "呪いの文様で敵全体を呪う。命中すると中確率で敵を封印状態にする。", ab: ["魔法無効の文様", "自分は封印状態にならない。自分が攻撃を受けたとき、20%の確率で攻撃者を封印状態にする。"] },
  { name: "どぐうせんし", aliases: ["どぐうせんし", "Terracotta Warrior", "ドラクエのどぐうせんし"], epithet: "土偶の戦士", classId: "monster", elementId: "earth", subElementId: "metal", hp: 185, atk: 36, spd: 20, form: "golem", species: "dqm10terracotta", s1: ["どぐうせんしの土偶の拳", 270, "earth"], d1: "土偶の拳で敵1体を打つ。命中すると敵のこうげき段階が1下がる。", s2: ["どぐうせんしのザラキの呪い", 105, "earth"], d2: "ザラキの呪いで敵全体を呪う。命中すると中確率で敵を呪い状態にする。", ab: ["デスキャッスルの守護", "味方が倒れたとき、自分のこうげき段階が1上がり、最大HPの5%を回復する。"] },
  { name: "ドラゴスライム", aliases: ["ドラゴスライム", "Drake Slime", "ドラクエのドラゴスライム"], epithet: "竜になりきったスライム", classId: "monster", elementId: "dragon", subElementId: "fire", hp: 165, atk: 30, spd: 34, form: "slime", species: "dqm10drakeslime", s1: ["ドラゴスライムの竜の火の息", 250, "fire"], d1: "竜の火の息で敵1体を焼く。命中すると中確率で敵をやけど状態にする。", s2: ["ドラゴスライムの竜の羽ばたき", 105, "dragon"], d2: "竜の羽ばたきで敵全体を怯えさせる。命中した敵のこうげき段階が1下がる。", ab: ["竜の血", "自分の技が命中したとき、25%の確率で自分のこうげき段階とすばやさ段階が1ずつ上がる。"] },
  { name: "うごくひょうぞう", aliases: ["うごくひょうぞう", "Living Ice Statue", "ドラクエのうごくひょうぞう"], epithet: "動く氷の巨像", classId: "monster", elementId: "ice", subElementId: "earth", hp: 190, atk: 35, spd: 16, form: "golem", species: "dqm10livingicestatue", s1: ["うごくひょうぞうの氷像の踏みつけ", 260, "ice"], d1: "氷像の体で敵1体を踏みつける。命中すると自分のこうげき段階が1上がる。", s2: ["うごくひょうぞうの氷像の冷気", 105, "ice"], d2: "氷像の冷気で敵全体を凍らせる。命中した敵のすばやさ段階が1下がる。", ab: ["氷像の冷気", "自分が攻撃を受けたとき、20%の確率で攻撃者を凍結状態にする。"] },
  { name: "ゴーレム", aliases: ["ゴーレム", "Golem", "ドラクエのゴーレム"], epithet: "岩の守護者", classId: "monster", elementId: "earth", subElementId: "metal", hp: 195, atk: 36, spd: 12, form: "golem", species: "dqm11golem", s1: ["ゴーレムの岩鉄拳", 260, "earth"], d1: "岩の鉄拳で敵1体を打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["ゴーレムのいわなだれ", 110, "earth"], d2: "岩を雪崩のように落として敵全体を攻撃する。命中した敵のこうげき段階が1下がる。", ab: ["岩石の体", "ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "キラーパンサー", aliases: ["キラーパンサー", "Killer Panther", "ドラクエのキラーパンサー"], epithet: "疾風の黒豹", classId: "monster", elementId: "battle", subElementId: "wind", hp: 165, atk: 35, spd: 38, form: "beast", species: "dqm11killerpanther", s1: ["キラーパンサーの鋭い爪", 250, "battle"], d1: "鋭い爪で敵1体を切り裂く。命中すると自分のすばやさ段階が1上がる。", s2: ["キラーパンサーの疾風の連撃", 110, "wind"], d2: "疾風の連撃で敵全体を切り裂く。命中した敵のすばやさ段階が1下がる。", ab: ["疾風の獣", "戦闘開始時、自分のすばやさ段階が1上がる。"] },
  { name: "ベホイミスライム", aliases: ["ベホイミスライム", "Hoimi Slime", "ドラクエのベホイミスライム"], epithet: "癒しの雫", classId: "priest", elementId: "water", subElementId: "light", hp: 160, atk: 24, spd: 27, form: "slime", species: "dqm11hoimislime", s1: ["ベホイミ", 170, "light"], d1: "回復の光で味方1体のHPを170回復する。", s2: ["ベホイミスライムのしょくしゅ", 200, "water"], d2: "しょくしゅで敵1体を打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["いやしの触手", "毎ターン終了時、味方全員のHPを最大HPの5%回復する。"] },
  { name: "アークデーモン", aliases: ["アークデーモン", "Archdemon", "ドラクエのアークデーモン"], epithet: "上級悪魔", classId: "monster", elementId: "dark", subElementId: "fire", hp: 180, atk: 37, spd: 29, form: "beast", species: "dqm11archdemon", s1: ["アークデーモンの魔爪", 260, "dark"], d1: "魔の爪で敵1体を切り裂く。与えたダメージの25%を自分のHPとして回復する。", s2: ["アークデーモンのイオラの爆風", 110, "fire"], d2: "イオラの爆風で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["悪魔の威圧", "戦闘開始時、敵全員のこうげき段階が1下がる。"] },
  { name: "ギガンテス", aliases: ["ギガンテス", "Gigantes", "ドラクエのギガンテス"], epithet: "一つ目の巨神", classId: "monster", elementId: "battle", subElementId: "earth", hp: 195, atk: 39, spd: 18, form: "humanoid", species: "dqm11gigantes", s1: ["ギガンテスの痛恨の棍棒", 270, "battle"], d1: "巨大な棍棒で敵1体を打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ギガンテスの大地の怒り", 110, "earth"], d2: "大地を揺るがして敵全体を攻撃する。命中すると中確率で敵を恐怖状態にする。", ab: ["巨人の意地", "HPが半分以下になると、自分の技の威力が1.3倍になる。"] },
  { name: "スライムナイト", aliases: ["スライムナイト", "Slime Knight", "ドラクエのスライムナイト"], epithet: "スライムの騎士", classId: "knight", elementId: "battle", subElementId: "lovely", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "dqm11slimeknight", s1: ["スライムナイトの騎士の剣", 250, "battle"], d1: "騎士の剣で敵1体を斬る。命中すると自分のこうげき段階が1上がる。", s2: ["スライムナイトのスライムダッシュ", 105, "lovely"], d2: "スライムに乗って敵全体に突撃する。命中した敵のすばやさ段階が1下がる。", ab: ["騎士の誇り", "自分の技が命中したとき、25%の確率で自分のすばやさ段階が1上がる。"] },
  { name: "バブルスライム", aliases: ["バブルスライム", "Bubble Slime", "ドラクエのバブルスライム"], epithet: "毒あわスライム", classId: "monster", elementId: "horror", subElementId: "water", hp: 155, atk: 26, spd: 28, form: "slime", species: "dqm11bubbleslime", s1: ["バブルスライムの毒液", 230, "horror"], d1: "毒液を敵1体に浴びせる。命中すると中確率で敵を毒状態にする。", s2: ["バブルスライムの毒の泡", 105, "horror"], d2: "毒の泡で敵全体を包む。命中すると中確率で敵を毒状態にする。", ab: ["毒の体", "自分が攻撃を受けたとき、20%の確率で攻撃者を毒状態にする。"] },
  { name: "まほうつかい", aliases: ["まほうつかい", "Magician", "ドラクエのまほうつかい"], epithet: "呪文の使い手", classId: "mage", elementId: "dark", subElementId: "fire", hp: 150, atk: 30, spd: 26, form: "humanoid", species: "dqm11magician", s1: ["まほうつかいのギラの炎", 240, "fire"], d1: "ギラの炎で敵1体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", s2: ["まほうつかいのメラミ連弾", 110, "fire"], d2: "メラミの連弾で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["魔力暴走", "HPが最大HPの1/3以下になると、自分の技の威力が1.5倍になる。"] },
  { name: "キメラ（ドラクエ）", aliases: ["キメラ（ドラクエ）", "ドラクエのキメラ"], epithet: "合成獣", classId: "monster", elementId: "wind", subElementId: "flame", hp: 170, atk: 33, spd: 33, form: "beast", species: "dqm11chimera", s1: ["キメラの翼の爪", 250, "wind"], d1: "翼の爪で敵1体を切り裂く。命中すると自分のすばやさ段階が1上がる。", s2: ["キメラのかえんの息吹", 110, "flame"], d2: "炎の息吹で敵全体を焼く。命中すると中確率で敵をやけど状態にする。", ab: ["まやかしの翼", "自分が攻撃を受けたとき、20%の確率で攻撃者を混乱状態にする。"] },
  { name: "メタルハンター", aliases: ["メタルハンター", "Metal Hunter", "ドラクエのメタルハンター"], epithet: "鋼の狩人", classId: "robot", elementId: "metal", subElementId: "battle", hp: 175, atk: 34, spd: 27, form: "robot", species: "dqm11metalhunter", s1: ["メタルハンターの鋼の刃", 260, "metal"], d1: "鋼の刃で敵1体を切り裂く。命中すると敵のすばやさ段階が1下がる。", s2: ["メタルハンターのハンターボルト", 110, "metal"], d2: "電撃のボルトで敵全体を打つ。命中すると中確率で敵を麻痺状態にする。", ab: ["鋼の装甲", "ぼうぎょが上がって受けるダメージが20%減る。"] }
];
export var DQM_SPLR_NAMES = new Set(["プラチナキング", "邪神ニズゼルファ", "冥王ネルゲル"]);
export function generateDqmBatchCard(name) {
  const def = DQM_DEFS.find((d) => d.name === name);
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
  return DQM_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of DQM_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
for (const alias of SCYTHER_NAMES) {
  ALIAS_CANONICAL[alias] = SCYTHER_NAMES[0] ?? alias;
}
for (const alias of CLEFABLE_NAMES) {
  ALIAS_CANONICAL[alias] = CLEFABLE_NAMES[0] ?? alias;
}
ALIAS_CANONICAL["Heracles"] = "ヘラクレス";
ALIAS_CANONICAL["Son Goku"] = "孫悟空";
ALIAS_CANONICAL["カカロット"] = "孫悟空";
