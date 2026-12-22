// @ts-nocheck
// NARUTO
// カードデータ（作品別ファイル。旧 generate.ts L28410-L28875）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- NARUTO -----------------------------------------------------------------
// Fixed SP cards (100) with generated full-card art in sprite.tsx
// FULL_CARD_ART. HP stays at or below 200, atk at or below 40 and
// skill power at or below 300.
export const NARUTO_NAMES = ["うずまきナルト", "うずまきなると", "ナルト", "Naruto Uzumaki", "Naruto"];
export function narutoCard(name: string): GeneratedCard {
  // うずまきナルト (fixed SR, player spec 2026-12-16): 二つ名
  // 九尾の人柱力, ブレイブ, HP 850 (pinned), こうげき 39,
  // すばやさ 40. Ability 九尾のチャクラ: first time at/below
  // half HP he transforms into 暴走モード once, cannot revert
  // (battle.tsx; form in game.ts narutoBerserkForm).
  // 影分身の術 sweeps all foes at close range (game.ts).
  return extraFixedCard("うずまきナルト", { epithet: "九尾の人柱力", classId: "hero", elementId: "brave", subElementId: null, hp: 850, atk: 39, spd: 40, form: "humanoid", species: "naruto", skin: "#ffe0d0", hair: "#f4c92f", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["螺旋丸", 220, "brave"], d1: "チャクラを球状に圧縮し、近距離から相手1体に強烈な一撃を叩き込む。", s2: ["影分身の術", 120, "brave"], d2: "複数の影分身を生み出し、近距離から敵全体に一斉攻撃を仕掛ける。", ab: ["九尾のチャクラ", "HPが初めて最大HPの50%以下になった時、暴走モードに変身する。1試合に1回のみで、戻ることはできない。"] });
}
export const SASUKE_NAMES = ["うちはサスケ", "うちはさすけ", "サスケ", "Sasuke Uchiha", "Sasuke"];
export function sasukeCard(name: string): GeneratedCard {
  // うちはサスケ (fixed SR, player spec 2026-12-16): 二つ名
  // 復讐者, ダークネス, HP 890 (pinned), こうげき 38,
  // すばやさ 38. Ability 天の呪印 (replaces 写輪眼,
  // player spec 2026-12-16): first time at/below half HP
  // he transforms into 呪印状態2 once, cannot revert
  // (battle.tsx; fixed form in game.ts sasukeCurse2Form:
  // 天の呪印を解放した姿, ダークネス・ウィンド, こうげき42,
  // すばやさ42, 呪印状態2 与ダメ+30%, 忌まわしき千鳥260近単,
  // 鳳仙火爪紅70x3遠単).
  return extraFixedCard("うちはサスケ", { epithet: "復讐者", classId: "hero", elementId: "dark", subElementId: null, hp: 890, atk: 38, spd: 38, form: "humanoid", species: "sasuke", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a2f4a", secondary: "#ffffff", accent: "#2a2f4a", s1: ["千鳥", 220, "thunder"], d1: "雷遁チャクラを手に集中させ、近距離から雷鳴とともに相手1体を貫く。", s2: ["火遁・豪火球の術", 220, "flame"], d2: "口から巨大な火球を遠距離から放ち、相手1体を攻撃する。", ab: ["天の呪印", "自分のHPが50%以下になった時、一度だけ呪印状態2に変身する。戻ることはできない。"] });
}
export const SAKURA_NAMES = ["春野サクラ", "サクラ", "はるのさくら", "はるの さくら", "Sakura Haruno", "Sakura"];
export function sakuraCard(name: string): GeneratedCard {
  // 春野サクラ (fixed SP, player re-spec 2026-12-10): 二つ名
  // しゃーんなろー！, バトル/ホーリー, HP 450 (pinned in
  // remapHpForBalance), こうげき 36, すばやさ 30. Ability
  // 内なるサクラ： close-range skills run at 1.2x, and a
  // close-range KO mends 1/8 of her max HP (battle.tsx).
  // わざ2 医療忍術 is a single-target heal of 150.
  return extraFixedCard(name, { epithet: "しゃーんなろー！", classId: "hero", elementId: "brave", subElementId: "light", hp: 450, atk: 36, spd: 30, form: "humanoid", species: "sakura", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["百豪の術", 200, "brave"], s2: ["医療忍術", 150, "light"], d2: "医療忍術で味方1体を回復する。", ab: ["内なるサクラ", "近距離わざの威力が×1.2になる。近距離わざで相手をたおしたとき、最大HPの1/8回復する。"] });
}
export const KAKASHI_NAMES = ["はたけカカシ", "カカシ", "Kakashi Hatake", "Kakashi"];
export function kakashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コピー忍者", classId: "hero", elementId: "thunder", subElementId: "normal", hp: 172, atk: 33, spd: 31, form: "humanoid", species: "kakashi", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["雷切", 260, "thunder"], s2: ["神威", 270, "dark"] });
}
export const SHIKAMARU_NAMES = ["奈良シカマル", "ならしかまる", "シカマル", "Shikamaru Nara", "Shikamaru"];
export function shikamaruCard(name: string): GeneratedCard {
  // 奈良シカマル (fixed SR, player spec 2026-12-16): 二つ名
  // 木ノ葉の頭脳派忍者, ダークネス, HP 900 (pinned),
  // こうげき 32, すばやさ 40. Ability 天才的な頭脳: 30%
  // chance to cut an incoming attack's damage by 30%
  // (battle.tsx shikamaruGuard). 影真似の術 （遠・単・
  // ダークネス, 180) drops すばやさ 1 stage; 影首縛りの術
  // （遠・単・ダークネス, 230, CT1) drops こうげき 1 stage.
  return extraFixedCard("奈良シカマル", { epithet: "木ノ葉の頭脳派忍者", classId: "hero", elementId: "dark", subElementId: null, hp: 900, atk: 32, spd: 40, form: "humanoid", species: "shikamaru", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["影真似の術", 180, "dark"], d1: "影を伸ばして相手の影とつなぎ、遠距離から相手1体を攻撃する。相手のすばやさを1段階低下させる。", s2: ["影首縛りの術", 230, "dark"], d2: "影の手を相手の首へ伸ばし、遠距離から相手1体を締め上げる。相手のこうげきを1段階低下させる。使った後は1ターン使えない。", ab: ["天才的な頭脳", "相手の攻撃を受ける前に、30%の確率でその攻撃のダメージを30%軽減する。"] });
}
export const CHOJI_NAMES = ["秋道チョウジ", "チョウジ", "あきみちちょうじ", "Choji Akimichi", "Choji"];
export function chojiCard(name: string): GeneratedCard {
  return extraFixedCard("秋道チョウジ", { epithet: "木ノ葉の蝶", classId: "hero", elementId: "earth", subElementId: "brave", hp: 950, atk: 38, spd: 24, form: "humanoid", species: "choji", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["肉弾戦車", 240, "earth"], d1: "体を丸めて近距離から相手1体に突進する。30%の確率で相手をすくみ状態にする。", s2: ["部分倍化の術", 120, "brave"], d2: "巨大化させた拳で近距離の敵全体を薙ぎ払う。30%の確率で相手のこうげきを1段階低下させる。使った後は1ターン使えない。", ab: ["蝶モード", "HPが50%以下になった時、1試合に1回だけ蝶モードに変身する。残りHPを引き継ぎ、戻ることはできない。"] });
}
export const INO_NAMES = ["山中いの", "やまなかいの", "いの", "Ino Yamanaka", "Ino"];
export function inoCard(name: string): GeneratedCard {
  return extraFixedCard("山中いの", { epithet: "山中一族のくノ一", classId: "hero", elementId: "psycho", subElementId: "lovely", hp: 880, atk: 34, spd: 43, form: "humanoid", species: "ino", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["心転身の術", 200, "psycho"], d1: "精神を遠距離から相手1体に送り込み、動きを止める。30%の確率で相手をすくみ状態にする。", s2: ["忍法・心乱身の術", 0, "psycho"], d2: "遠距離から相手全体の精神をかき乱し、こうげきを1段階下げる。30%の確率で幻状態にする。使った後は2ターン使えない。", ab: ["山中一族の秘伝忍術", "攻撃が命中した時、20%の確率で相手を幻状態にする。"] });
}
export const SHINO_NAMES = ["油女シノ", "シノ", "Shino Aburame", "Shino"];
export function shinoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虫使い", classId: "hero", elementId: "dark", subElementId: "wind", hp: 152, atk: 27, spd: 25, form: "humanoid", species: "shino", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a4a3a", secondary: "#ffffff", accent: "#3a4a3a", s1: ["寄壊蟲", 230, "dark"], s2: ["蟲分身", 200, "wind"] });
}
export const KIBA_NAMES = ["犬塚キバ", "いぬづかきば", "キバ", "Kiba Inuzuka", "Kiba"];
export function kibaCard(name: string): GeneratedCard {
  // 犬塚キバ (fixed SR, player spec 2026-12-17):
  // 赤丸の相棒, バトル・グラウンド, HP 900 (pinned),
  // こうげき 36, すばやさ 46. 獣人分身: 赤丸 chases
  // at power 80 with 30% (battle.tsx kibaChaseHit);
  // 牙通牙 is 80x3 近・単, 10% すくみ per hit;
  // 牙狼牙 is 近・全体 CT1, 30% すばやさ -1.
  return extraFixedCard("犬塚キバ", { epithet: "赤丸の相棒", classId: "hero", elementId: "brave", subElementId: "earth", hp: 900, atk: 36, spd: 46, form: "humanoid", species: "kiba", skin: "#ffe0d0", hair: "#4a2c14", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["牙通牙", 80, "brave"], d1: "赤丸と共に回転しながら近距離で相手1体に3回突っ込む。命中した相手を10%の確率ですくみ状態にする。", s2: ["牙狼牙", 120, "brave"], d2: "赤丸と合体して巨大な狼となり、近距離から敵全体を薙ぎ払う。30%の確率で相手のすばやさを1段階低下させる。使った後は1ターン使えない。", ab: ["獣人分身", "攻撃が命中した時、30%の確率で赤丸が威力80の追撃を行う。"] });
}
export const HINATA_NAMES = ["日向ヒナタ", "ヒナタ", "ひゅうがひなた", "ひゅうが ひなた", "Hinata Hyuga", "Hinata"];
export function hinataCard(name: string): GeneratedCard {
  // 日向ヒナタ (fixed SR, player spec 2026-12-16): 二つ名
  // 一途な白眼のくノ一, バトル/ラブリー, HP 880 (pinned),
  // こうげき 33, すばやさ 38. Ability 白眼: 20% chance to
  // read an incoming attack and halve its damage
  // (battle.tsx damage paths). 柔歩双獅拳 drains 10% of
  // damage dealt; 守護八卦六十四掌 sweeps the whole foe
  // side at close range (CT1) and cuts her whole side's
  // taken damage by 20% for that round.
  return extraFixedCard("日向ヒナタ", { epithet: "一途な白眼のくノ一", classId: "hero", elementId: "brave", subElementId: "lovely", hp: 880, atk: 33, spd: 38, form: "humanoid", species: "hinata", skin: "#ffe0d0", hair: "#26355e", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["柔歩双獅拳", 220, "brave"], d1: "両手に獅子の形のチャクラを集中させ、近距離から相手1体を攻撃する。与えたダメージの10%分、自分のHPを回復する。", s2: ["守護八卦六十四掌", 130, "brave"], d2: "素早い掌打で近距離の敵全体を攻撃する。このターン中、味方全体のぼうぎょが上がって受けるダメージを20%減らす。使った後は1ターン使えない。", ab: ["白眼", "攻撃を受けた時、20%の確率で見切ってぼうぎょが上がって受けるダメージを50%減らす。"] });
}
export const KOTATSU_NAMES = ["環古達", "たまきこたつ", "たまき こたつ", "タマキ・コタツ", "Tamaki Kotatsu", "Kotatsu Tamaki"];
export function kotatsuCard(name: string): GeneratedCard {
  // 環古達 (fixed SP, player spec 2026-12-10): 二つ名
  // 第8の猫娘, ファイア/ホーリー, HP 400 (pinned in
  // remapHpForBalance), こうげき 35, すばやさ 35.
  // Ability ラッキースケベられ: when her move fails to
  // finish the foe, at the end of that turn her
  // すばやさ jumps 3 stages while the damage she
  // takes next turn grows by 20% (battle.tsx).
  // わざ2 鎮魂の祈り is an all-ally heal of 100.
  return extraFixedCard(name, { epithet: "第8の猫娘", classId: "hero", elementId: "flame", subElementId: "light", hp: 400, atk: 35, spd: 35, form: "humanoid", species: "kotatsu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#7cc7ff", accent: "#f279a8", s1: ["猫又の焔", 170, "flame"], d1: "猫又の焔で敵1体を遠距離から焼く。30%で相手を火傷にする。", s2: ["鎮魂の祈り", 100, "light"], d2: "鎮魂の祈りで味方全体を回復する。", ab: ["ラッキースケベられ", "自分のわざが相手をたおせなかったとき、そのターンの終わりに、次のターンのぼうぎょが下がって受けるダメージが20%増える代わりに、自分のすばやさが3段階アップする。"] });
}
export const GILGAMESHFF_NAMES = ["ギルガメッシュ（FF）", "FFのギルガメッシュ", "ぎるがめっしゅ", "ファイナルファンタジーのギルガメッシュ", "Gilgamesh (FF)"];
export function gilgameshffCard(name: string): GeneratedCard {
  // ギルガメッシュ (FF) (fixed SP, player spec
  // 2026-12-10): 二つ名 異次元の放浪者, バトル/ブレイブ,
  // HP 500 (pinned in remapHpForBalance), こうげき 42,
  // すばやさ 35. The bare name ギルガメッシュ still
  // summons the Fate hero king; this card is offered
  // beside it through the summon-collision registry
  // (collisions.ts) and answers to the FF-qualified
  // names and the reading ぎるがめっしゅ. Ability
  // にとうりゅう and the エクスカリパー morph live in
  // battle.tsx.
  return extraFixedCard(name, { epithet: "異次元の放浪者", classId: "swordsman", elementId: "brave", subElementId: "brave", hp: 500, atk: 42, spd: 35, form: "humanoid", species: "ffgilgamesh", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["秘剣エクスカリバー", 250, "light"], d1: "秘剣エクスカリバーで敵1体を斬る。ターンの開始時に1/3の確率でエクスカリパーになり、威力が100になる。", s2: ["秘剣正宗", 170, "brave"], d2: "秘剣正宗で敵1体を斬る。30%で相手をすくみにする。", ab: ["にとうりゅう", "自分の近距離わざで相手をたおしたとき、30%でもう一度同じわざをランダムな相手カードに使う。"] });
}
export const TERRYBOGARD_NAMES = ["テリー・ボガード", "てりー・ぼがーど", "てりーぼがーど", "Terry Bogard", "Bogard"];
export function terrybogardCard(name: string): GeneratedCard {
  // テリー・ボガード (fixed SP, player spec 2026-12-10):
  // 二つ名 伝説の餓狼, バトル, HP 400 (pinned in
  // remapHpForBalance), こうげき 45, すばやさ 30.
  // Ability ワイルドソウル: at or below half HP his
  // moves run at 1.2x (battle.tsx). わざ2 バーンナックル
  // strikes twice at 100 and can leave the foe すくみ
  // at 15%.
  return extraFixedCard(name, { epithet: "伝説の餓狼", classId: "hero", elementId: "brave", subElementId: null, hp: 400, atk: 45, spd: 30, form: "humanoid", species: "terrybogard", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#d92b3a", secondary: "#ffffff", accent: "#2a4d9b", s1: ["パワーウェイブ", 170, "brave"], s2: ["バーンナックル", 100, "brave"], d2: "燃える拳で敵1体を2回攻撃する。15%で相手をすくみにする。", ab: ["ワイルドソウル", "自分のHPが1/2以下のとき、自分のわざの威力が×1.2になる。"] });
}
export const HOMIKA_NAMES = ["ホミカ", "ほみか", "Roxie", "イッシュのホミカ"];
export function homikaCard(name: string): GeneratedCard {
  // ホミカ (fixed SP, player spec 2026-12-10): 二つ名
  // タチワキのジムリーダー, クリーピー, HP 400 (pinned in
  // remapHpForBalance), こうげき 33, すばやさ 35. She
  // supersedes the ポケモン人間 batch def of the same name
  // (species pkhuroxie, so her art wiring is unchanged).
  // Ability 理性ぶっ飛び： when she attacks, a 30% chance
  // lifts her own すばやさ a stage (battle.tsx).
  return extraFixedCard(name, { epithet: "タチワキのジムリーダー", classId: "trainer", elementId: "creepy", subElementId: null, hp: 400, atk: 33, spd: 35, form: "humanoid", species: "pkhuroxie", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#7a3ab0", secondary: "#2ad9c9", accent: "#7a3ab0", s1: ["どくづき", 150, "creepy"], d1: "ペンドラーを繰り出して攻撃する。30%で相手を毒にする。", s2: ["ポイズンテール", 170, "creepy"], d2: "ペンドラーを繰り出して攻撃する。相手が毒のとき威力が×1.5になる。", ab: ["理性ぶっ飛び", "自分の攻撃のとき、30%で自分のすばやさが1段階アップする。"] });
}
export const NEJI_NAMES = ["日向ネジ", "ひゅうがねじ", "ネジ", "Neji Hyuga", "Neji"];
export function nejiCard(name: string): GeneratedCard {
  return extraFixedCard("日向ネジ", { epithet: "日向始まって以来の天才", classId: "hero", elementId: "brave", subElementId: "psycho", hp: 900, atk: 35, spd: 40, form: "humanoid", species: "neji", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["柔拳法・八卦六十四掌", 45, "brave"], d1: "近距離から相手1体に5回連続で掌打を叩き込む。30%の確率で相手のこうげきを1段階下げる。", s2: ["八卦掌回天", 130, "brave"], d2: "回転しながら近距離の敵全体を弾き飛ばす。次に受ける攻撃のぼうぎょが上がって受けるダメージを30%減らす。使った後は1ターン使えない。", ab: ["白眼", "攻撃を受けた時、30%の確率で見切ってぼうぎょが上がって受けるダメージを50%減らす。"] });
}
export const LEE_NAMES = ["ロック・リー", "ろっくりー", "ロックリー", "リー", "Rock Lee", "Lee"];
export function leeCard(name: string): GeneratedCard {
  // ロック・リー (fixed SR, player spec 2026-12-17):
  // 木ノ葉の碧い野獣, バトル・ブレイブ, HP 920
  // (pinned), こうげき 38, すばやさ 48. 八門遁甲
  // transform form spec pending — base only for now.
  // 木ノ葉旋風 30% すくみ; 裏蓮華 CT1 costs 10% of
  // max HP (battle.tsx leeOnHit).
  return extraFixedCard("ロック・リー", { epithet: "木ノ葉の碧い野獣", classId: "hero", elementId: "brave", subElementId: "brave", hp: 920, atk: 38, spd: 48, form: "humanoid", species: "lee", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["木ノ葉旋風", 230, "brave"], d1: "鋭い回し蹴りを近距離から相手1体に叩き込む。30%の確率で相手をすくみ状態にする。", s2: ["裏蓮華", 260, "brave"], d2: "相手を蹴り上げて近距離から地面へ叩きつける。自身のHPが最大HPの10%減少する。使った後は1ターン使えない。", ab: ["八門遁甲", "HPが50%以下になった時、1試合に1回だけ八門遁甲・驚門に変身する。変身後のHPは残りHPを引き継ぐ。"] });
}
export const TENTEN_NAMES = ["テンテン", "Tenten", "てんてん（NARUTO）", "テンテン（NARUTO）"];
export function tentenCard(name: string): GeneratedCard {
  // テンテン (player spec 2026-12-17): 武器使いのくノ一,
  // メタル・ウィンド, HP 870 (pinned), こうげき 34,
  // すばやさ 43. 武器封印 counters at power 90
  // (battle.tsx tentenOnHit); 天鎖災 30% こうげき-1;
  // 爆龍撃 CT1 30% やけど.
  return extraFixedCard("テンテン", { epithet: "武器使いのくノ一", classId: "hero", elementId: "metal", subElementId: "wind", hp: 870, atk: 34, spd: 43, form: "humanoid", species: "tenten", skin: "#ffe0d0", hair: "#4a2c14", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["操具・天鎖災", 230, "metal"], d1: "封印巻物から無数の忍具を遠距離から相手1体に降らせる。30%の確率で相手のこうげきを1段階下げる。", s2: ["操具・爆龍撃", 120, "flame"], d2: "爆発する忍具を遠距離から相手全体に放つ。30%の確率で相手をやけど状態にする。使った後は1ターン使えない。", ab: ["武器封印", "攻撃を受けた時、30%の確率で威力90の反撃を行う。"] });
}
export const GAI_NAMES = ["マイト・ガイ", "ガイ", "Might Guy", "Guy", "まいとがい", "マイトガイ", "ガイ先生"];
export function gaiCard(name: string): GeneratedCard {
  // マイト・ガイ (player spec 2026-12-17): 木ノ葉の碧い
  // 猛獣, バトル・ブレイブ, HP 1000 (pinned), こうげき
  // 44, すばやさ 47. 八門遁甲 transforms once at/below
  // half HP into 死門 (game.ts gaiShimonForm; form art
  // pending instruction, reuses gai art). 木ノ葉大旋風
  // 30% すくみ (単 for gai; lee-kyomon's is 全);
  // 朝孔雀 CT2 30% やけど.
  return extraFixedCard("マイト・ガイ", { epithet: "木ノ葉の碧い猛獣", classId: "hero", elementId: "brave", subElementId: "brave", hp: 1000, atk: 44, spd: 47, form: "humanoid", species: "gai", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["木ノ葉大旋風", 250, "brave"], d1: "鋭い回し蹴りを近距離から相手1体に叩き込む。30%の確率で相手をすくみ状態にする。", s2: ["朝孔雀", 130, "flame"], d2: "高速の拳で炎を生み、遠距離から相手全体を焼く。30%の確率で相手をやけど状態にする。使った後は2ターン使えない。", ab: ["八門遁甲", "HPが50%以下になった時、1試合に1回だけ八門遁甲・死門に変身する。変身後のHPは残りHPを引き継ぐ。"] });
}
export const ASUMA_NAMES = ["猿飛アスマ", "さるとびあすま", "アスマ", "Asuma Sarutobi", "Asuma"];
export function asumaCard(name: string): GeneratedCard {
  // 猿飛アスマ (fixed SR, player spec 2026-12-16): 二つ名
  // 木ノ葉の守護忍十二士, ファイア, HP 920 (pinned),
  // こうげき 37, すばやさ 36. Ability チャクラ刀: 30%
  // chance to chase with 20% of the damage dealt
  // (battle.tsx asumaChaseHit). 風遁・風塵の術 （遠・単・
  // ウィンド, 225); 灰積焼 （遠・全体・ファイア, 130).
  return extraFixedCard("猿飛アスマ", { epithet: "木ノ葉の守護忍十二士", classId: "hero", elementId: "flame", subElementId: null, hp: 920, atk: 37, spd: 36, form: "humanoid", species: "asuma", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["風遁・風塵の術", 225, "wind"], d1: "風遁チャクラを込めた塵の嵐を遠距離から放ち、相手1体を攻撃する。", s2: ["灰積焼", 130, "flame"], d2: "火薬の灰を広げて引火させ、遠距離から敵全体を焼き払う。", ab: ["チャクラ刀", "30%の確率で、与えたダメージの20%のダメージで追撃する。"] });
}
export const KURENAI_NAMES = ["夕日紅", "ゆうひくれない", "紅", "Kurenai Yuhi", "Kurenai"];
export function kurenaiCard(name: string): GeneratedCard {
  // 夕日紅 (fixed SR, player spec 2026-12-16): 二つ名
  // 木ノ葉の幻術使い, サイコ, HP 850 (pinned), こうげき 30,
  // すばやさ 42. Ability 幻術の使い手: ranged hits leave
  // the foe すくみ at 30%. 魔幻・樹縛殺 （遠・単・サイコ,
  // 220) binds （拘束） at 30%; 霞幻術 （遠・全体・サイコ,
  // 100) drops すばやさ 1 stage at 50% (battle.tsx).
  return extraFixedCard("夕日紅", { epithet: "木ノ葉の幻術使い", classId: "mage", elementId: "psycho", subElementId: null, hp: 850, atk: 30, spd: 42, form: "humanoid", species: "kurenai", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["魔幻・樹縛殺", 220, "psycho"], d1: "幻術で大樹に縛り付け、遠距離から相手1体を攻撃する。30%の確率で相手を拘束状態にする。", s2: ["霞幻術", 100, "psycho"], d2: "霞のような幻術を広げ、遠距離から敵全体を攻撃する。50%の確率で相手のすばやさを1段階低下させる。", ab: ["幻術の使い手", "自分の遠距離わざが命中した時、30%の確率で相手をすくみ状態にする。"] });
}
export const JIRAIYA_NAMES = ["自来也", "じらいや", "Jiraiya"];
export function jiraiyaCard(name: string): GeneratedCard {
  // 自来也 (fixed UR, player spec 2026-12-16): 二つ名 白夜叉,
  // ファイア, HP 1050 (pinned), こうげき 44, すばやさ 38.
  // Ability 蝦蟇仙人: first time at/below half HP he enters
  // 仙人モード once — こうげき/すばやさ +1 stage and mend
  // 10% of max HP, with the ability cut-in (battle.tsx).
  // 火遁・蝦蟇油炎弾 sweeps all foes, 30% burn, CT3.
  return extraFixedCard("自来也", { epithet: "白夜叉", classId: "hero", elementId: "flame", subElementId: null, hp: 1050, atk: 44, spd: 38, form: "humanoid", species: "jiraiya", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["螺旋丸", 250, "brave"], d1: "チャクラを球状に圧縮し、近距離から相手1体に強烈な一撃を叩き込む。", s2: ["火遁・蝦蟇油炎弾", 135, "flame"], d2: "蝦蟇の油に火を放ち、遠距離から敵全体を焼く。命中した相手を30%でやけど状態にする。使った後は3ターン使えない。", ab: ["蝦蟇仙人", "自分のHPが50%以下になった時、仙人モードに変身する。1試合に1回のみで、戻ることはできない。"] });
}
export const TSUNADE_NAMES = ["綱手", "つなで", "五代目火影", "Tsunade"];
export function tsunadeCard(name: string): GeneratedCard {
  // 綱手 (fixed UR, player spec 2026-12-16): 二つ名
  // 伝説の三忍・五代目火影, ホーリー, HP 1050 (pinned
  // in remapHpForBalance), こうげき 46, すばやさ 32.
  // Ability 百豪の術: first time at/below half HP, heal
  // 20% once (battle.tsx). 蛞蝓大活劇 is an all-ally
  // heal of 120 with CT3 (battle.tsx / game.ts).
  return extraFixedCard("綱手", { epithet: "伝説の三忍・五代目火影", classId: "hero", elementId: "light", subElementId: null, hp: 1050, atk: 46, spd: 32, form: "humanoid", species: "tsunade", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["怪力", 280, "brave"], d1: "チャクラを拳に集中させ、近距離から強烈な一撃を叩き込む。", s2: ["蛞蝓大活劇", 120, "light"], d2: "カツユを召喚して味方全体を120回復する。使った後は3ターン使えない。", ab: ["百豪の術", "自分のHPが初めて最大HPの50%以下になった時、最大HPの20%を回復する。1試合に1回のみ。"] });
}
export const OROCHIMARU_NAMES = ["大蛇丸", "おろちまる", "Orochimaru"];
export function orochimaruCard(name: string): GeneratedCard {
  // 大蛇丸 (fixed SSR, player spec 2026-12-17): 二つ名
  // 伝説の三忍, クリーピー・ダークネス, HP 980
  // (pinned in remapHpForBalance), こうげき 42,
  // すばやさ 44. Ability 脱皮: at/below half HP once,
  // mend 30% and cure every status (battle.tsx).
  // 草薙の剣・空の太刀 poisons at 30%; 潜影多蛇手 is
  // 近・全体 CT2, binds at 30%.
  return extraFixedCard("大蛇丸", { epithet: "伝説の三忍", classId: "mage", elementId: "creepy", subElementId: "dark", hp: 980, atk: 42, spd: 44, form: "humanoid", species: "orochimaru", skin: "#ffe0d0", hair: "#1a1a22", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["草薙の剣・空の太刀", 260, "metal"], d1: "口から草薙の剣を伸ばして敵1体を近距離から貫く。命中した相手を30%の確率で毒状態にする。", s2: ["潜影多蛇手", 130, "creepy"], d2: "無数の蛇を放って敵全体を近距離から襲う。命中した相手を30%の確率で拘束状態にする。使った後は2ターン使えない。", ab: ["脱皮", "自分のHPが50%以下になった時、1試合に1回だけ最大HPの30%を回復し、状態異常を全て解除する。"] });
}
export const KABUTO_NARUTO_NAMES = ["薬師カブト", "Kabuto Yakushi"];
export function kabutoNarutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "間諜", classId: "mage", elementId: "dark", subElementId: "water", hp: 165, atk: 30, spd: 28, form: "humanoid", species: "yakushikabuto", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["チャクラの手術刀", 230, "dark"], s2: ["仙人モード", 260, "dark"] });
}
export const GAARA_NAMES = ["我愛羅", "Gaara"];
export function gaaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "五代目風影", classId: "hero", elementId: "earth", subElementId: "wind", hp: 168, atk: 32, spd: 24, form: "humanoid", species: "gaara", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["砂縛柩", 250, "earth"], s2: ["流砂瀑流", 260, "earth"] });
}
export const KANKURO_NAMES = ["カンクロウ", "Kankuro"];
export function kankuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傀儡師", classId: "hero", elementId: "dark", subElementId: "metal", hp: 165, atk: 28, spd: 23, form: "humanoid", species: "kankuro", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["烏の毒刃", 230, "dark"], s2: ["山椒魚", 220, "metal"] });
}
export const TEMARI_NAMES = ["テマリ", "Temari"];
export function temariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風のくノ一", classId: "hero", elementId: "wind", subElementId: "wind", hp: 160, atk: 29, spd: 29, form: "humanoid", species: "temari", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["カマイタチの術", 240, "wind"], s2: ["口寄せ・斬り斬り舞", 260, "wind"] });
}
export const ITACHI_NAMES = ["うちはイタチ", "イタチ", "Itachi Uchiha", "Itachi"];
export function itachiCard(name: string): GeneratedCard {
  // うちはイタチ (fixed UR, player spec 2026-12-16): 二つ名
  // 暁の天才・万華鏡写輪眼の使い手, ダークネス, HP 920
  // (pinned in remapHpForBalance), こうげき 46, すばやさ 47.
  // Ability 天照: landed attacks burn (battle.tsx riders);
  // 月読 drops こうげき, 十拳剣 seals 1 turn, CT3 (game.ts).
  return extraFixedCard("うちはイタチ", { epithet: "暁の天才・万華鏡写輪眼の使い手", classId: "hero", elementId: "dark", subElementId: null, hp: 920, atk: 46, spd: 47, form: "humanoid", species: "itachi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#c03a2a", s1: ["月読", 220, "dark"], d1: "相手1体を遠距離から幻術にかける。相手のこうげきを1段階低下させる。", s2: ["須佐能乎・十拳剣", 280, "light"], d2: "須佐能乎が近距離から十拳剣で相手を斬りつける。命中した相手を1ターン封印状態にする。使った後は3ターン使えない。", ab: ["天照", "自分の攻撃が命中した相手をやけど状態にする。"] });
}
export const KISAME_NAMES = ["干柿鬼鮫", "鬼鮫", "Kisame Hoshigaki", "Kisame"];
export function kisameCard(name: string): GeneratedCard {
  // 干柿鬼鮫 (fixed SSR, player spec 2026-12-16): 二つ名
  // 霧隠れの怪人, ウォータ, HP 1050 (pinned), こうげき 43,
  // すばやさ 34. Ability 鮫肌: close-range hits mend 20%
  // of damage dealt; 大鮫弾 strips 1 こうげき buff stage,
  // CT3 (battle.tsx / game.ts).
  return extraFixedCard("干柿鬼鮫", { epithet: "霧隠れの怪人", classId: "monster", elementId: "water", subElementId: null, hp: 1050, atk: 43, spd: 34, form: "humanoid", species: "kisame", skin: "#7fb2d9", hair: "#3a4a8a", primary: "#23232e", secondary: "#ffffff", accent: "#c03a2a", s1: ["水遁・水鮫弾の術", 220, "water"], d1: "水の鮫を遠距離から相手1体に襲いかからせる。", s2: ["水遁・大鮫弾の術", 120, "water"], d2: "巨大な水の鮫で遠距離から敵全体を攻撃する。相手のこうげき上昇を1段階解除する。使った後は3ターン使えない。", ab: ["鮫肌", "相手に近距離攻撃を命中させた時、自分のHPを与えたダメージの20%回復する。"] });
}
export const DEIDARA_NAMES = ["デイダラ", "でいだら", "Deidara"];
export function deidaraCard(name: string): GeneratedCard {
  // デイダラ (fixed SR, player spec 2026-12-16): 二つ名
  // 爆遁の芸術家, ファイア, HP 850 (pinned), こうげき 38,
  // すばやさ 41. Ability 起爆粘土: ranged hits leave the
  // foe すくみ (ひるみ) at 20% (battle.tsx rider);
  // C2・ドラゴン is all-target CT3 (game.ts).
  return extraFixedCard("デイダラ", { epithet: "爆遁の芸術家", classId: "hero", elementId: "flame", subElementId: null, hp: 850, atk: 38, spd: 41, form: "humanoid", species: "deidara", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#c03a2a", s1: ["C3", 280, "flame"], d1: "起爆粘土の爆発で相手1体を遠距離から攻撃する。", s2: ["C2・ドラゴン", 120, "flame"], d2: "粘土のドラゴンの爆発で敵全体を遠距離から攻撃する。使った後は3ターン使えない。", ab: ["起爆粘土", "自分の遠距離攻撃で相手にダメージを与えた時、20%で相手をひるみ状態にする。"] });
}
export const SASORI_NAMES = ["サソリ", "さそり", "赤砂のサソリ", "Sasori"];
export function sasoriCard(name: string): GeneratedCard {
  // 赤砂のサソリ (fixed SSR, player spec 2026-12-16):
  // 二つ名 赤砂のサソリ, ホラー/メタル, HP 1000
  // (pinned), こうげき 42, すばやさ 38. Ability
  // 人傀儡: hits poison at 20%. 傀儡の術・三代目風影
  // （遠・単・ホラー, 230) poisons at 30%;
  // 赤秘技・百機の操演 （遠・全体・メタル, 130, CT2)
  // drops every hit foe's こうげき 1 stage
  // (battle.tsx sasoriOnHit).
  return extraFixedCard("赤砂のサソリ", { epithet: "赤砂のサソリ", classId: "hero", elementId: "horror", subElementId: "metal", hp: 1000, atk: 42, spd: 38, form: "humanoid", species: "sasori", skin: "#ffe0d0", hair: "#c03a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["傀儡の術・三代目風影", 230, "horror"], d1: "人傀儡の三代目風影を操り、遠距離から相手1体を攻撃する。30%の確率で相手を毒状態にする。", s2: ["赤秘技・百機の操演", 130, "metal"], d2: "百体の傀儡を一斉に操り、遠距離から敵全体を攻撃する。命中した相手のこうげきを1段階低下させる。使った後は2ターン使えない。", ab: ["人傀儡", "攻撃が命中した時、20%の確率で相手を毒状態にする。"] });
}
export const HIDAN_NAMES = ["飛段", "Hidan"];
export function hidanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不死の狂信者", classId: "hero", elementId: "horror", subElementId: "dark", hp: 172, atk: 30, spd: 26, form: "humanoid", species: "hidan", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["呪術・死司憑血", 260, "horror"], s2: ["三刃大鎌", 230, "dark"] });
}
export const KAKUZU_NAMES = ["角都", "かくず", "Kakuzu"];
export function kakuzuCard(name: string): GeneratedCard {
  // 角都 (fixed SSR, player spec 2026-12-16): 二つ名
  // 暁の守銭奴, ダークネス/メタル, HP 1000 (pinned),
  // こうげき 43, すばやさ 32. Ability 地怨虞: first
  // time at/below half HP, spends a heart to mend 20%
  // of max HP, once per battle (battle.tsx kakuzuOnHit
  // + round-end sweep). 風遁・圧害 （遠・単・ウィンド,
  // 240) drops the foe's ぼうぎょ 1 stage — there is
  // no ぼうぎょ stat, so it lowers defStage and the foe
  // takes more damage; 雷遁・偽暗 （遠・全体・エレキ,
  // 130, CT2) paralyses each hit foe at 20%.
  return extraFixedCard("角都", { epithet: "暁の守銭奴", classId: "hero", elementId: "dark", subElementId: "metal", hp: 1000, atk: 43, spd: 32, form: "humanoid", species: "kakuzu", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["風遁・圧害", 240, "wind"], d1: "口から強烈な風圧を放ち、遠距離から相手1体を吹き飛ばす。相手のぼうぎょを1段階低下させ、受けるダメージが増える。", s2: ["雷遁・偽暗", 130, "thunder"], d2: "胸部から雷撃を放ち、遠距離から敵全体を貫く。20%の確率で相手を麻痺状態にする。使った後は2ターン使えない。", ab: ["地怨虞", "HPが50%以下になった時、1試合に1回だけ心臓を1つ消費してHPを最大HPの20%回復する。"] });
}
export const KONAN_NAMES = ["小南", "Konan"];
export function konanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天使", classId: "mage", elementId: "wind", subElementId: "light", hp: 162, atk: 29, spd: 28, form: "humanoid", species: "konan", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["紙分身", 230, "wind"], s2: ["神の紙者の術", 270, "light"] });
}
export const PAIN_NAMES = ["ペイン", "ぺいん", "天道ペイン", "Pain"];
export function painCard(name: string): GeneratedCard {
  // ペイン (fixed UR, player spec 2026-12-16): 二つ名
  // 暁のリーダー, ダークネス/サイコ, HP 1000 (pinned),
  // こうげき 44, すばやさ 42. Ability 輪廻眼: when hit,
  // 30% chance to drop the attacker's こうげき 1 stage.
  // 神羅天征 （遠・全体・ダークネス, 240) drops each hit
  // foe's すばやさ 1 stage at 30%; 地爆天星 （遠・単・
  // グラウンド, 280, CT3) leaves the foe すくみ
  // (battle.tsx painOnHit).
  return extraFixedCard("ペイン", { epithet: "暁のリーダー", classId: "hero", elementId: "dark", subElementId: "psycho", hp: 1000, atk: 44, spd: 42, form: "humanoid", species: "pain", skin: "#ffe0d0", hair: "#e8862a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["神羅天征", 240, "dark"], d1: "万象を弾き飛ばす斥力で、遠距離から敵全体を攻撃する。30%の確率で相手のすばやさを1段階低下させる。", s2: ["地爆天星", 280, "earth"], d2: "黒い球体を中心に周囲の地形を引き寄せ、遠距離から相手1体を封じ込める。命中した相手をすくみ状態にする。使った後は3ターン使えない。", ab: ["輪廻眼", "攻撃を受けた時、30%の確率で相手のこうげきを1段階低下させる。"] });
}
export const NAGATO_NAMES = ["長門", "Nagato"];
export function nagatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "輪廻眼の持ち主", classId: "mage", elementId: "dark", subElementId: "light", hp: 170, atk: 34, spd: 25, form: "humanoid", species: "nagato", skin: "#ffe0d0", hair: "#c03a2a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["外道魔像", 280, "dark"], s2: ["修羅の攻", 250, "brave"] });
}
export const OBITO_NAMES = ["うちはオビト", "オビト", "Obito Uchiha", "Obito", "うちはおびと"];
export function obitoCard(name: string): GeneratedCard {
  // うちはオビト (fixed UR, player spec 2026-12-17):
  // 絶望した男, ダークネス・ファイア, HP 1050
  // (pinned), こうげき 47, すばやさ 46. Ability
  // 十尾の人柱力 transforms once at/below half HP
  // into 十尾の人柱力 (game.ts obitoJuubiForm).
  // 火遁・爆風乱舞 （遠・単・ファイア, 270) burns at
  // 30% (battle.tsx obitoOnHit; トビ's is 210/20%);
  // 神威 (power -, 近・単・サイコ, CT2) binds the foe
  // and drops its すばやさ 1 stage (useObitoSupport;
  // species-gated so トビ's 神威 stays his self slip
  // and カカシ's stays an attack). Separate card
  // from トビ.
  return extraFixedCard("うちはオビト", { epithet: "絶望した男", classId: "hero", elementId: "dark", subElementId: "flame", hp: 1050, atk: 47, spd: 46, form: "humanoid", species: "obito", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f5e", secondary: "#ffffff", accent: "#c03a2a", s1: ["火遁・爆風乱舞", 270, "flame"], d1: "渦巻く火炎を遠距離から相手1体に放ち、焼き尽くす。30%の確率で相手をやけど状態にする。", s2: ["神威", 0, "psycho"], d2: "異空間へ吸い込む渦で近距離から相手1体を拘束し、すばやさを1段階低下させる。使った後は2ターン使えない。", ab: ["十尾の人柱力", "HPが50%以下になった時、1試合に1回だけ十尾の人柱力に変身する。変身後のHPは残りHPを引き継ぐ。"] });
}
export const TOBI_NAMES = ["トビ", "とび（NARUTO）", "トビ（NARUTO）", "Tobi"];
export function tobiCard(name: string): GeneratedCard {
  // トビ (fixed SR, player spec 2026-12-16): 二つ名
  // 暁の謎多き男, フェイカー/ダークネス, HP 900
  // (pinned), こうげき 35, すばやさ 48. Ability
  // 不死身の仮面: first time at/below half HP, mend
  // 10% of max HP, once per battle (battle.tsx
  // tobiOnHit + round-end sweep). 火遁・爆風乱舞
  // （遠・単・ファイア, 210) burns at 20%; 神威
  // (power -, self, CT2) slips into another dimension
  // and nullifies attacks on him through the end of
  // the next round (useTobiSupport; species-gated so
  // カカシ/オビト's 神威 stays an attack).
  return extraFixedCard("トビ", { epithet: "暁の謎多き男", classId: "hero", elementId: "faker", subElementId: "dark", hp: 900, atk: 35, spd: 48, form: "humanoid", species: "tobi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#e8862a", s1: ["火遁・爆風乱舞", 210, "flame"], d1: "渦巻く火炎を遠距離から相手1体に放ち、焼き尽くす。20%の確率で相手をやけど状態にする。", s2: ["神威", 0, "faker"], d2: "自身の体を異空間に転送して攻撃をすり抜ける。次の相手ターン終了時まで自身への攻撃を無効化する。使った後は2ターン使えない。", ab: ["不死身の仮面", "HPが50%以下になった時、1試合に1回だけ最大HPの10%を回復する。"] });
}
export const ZETSU_NAMES = ["ゼツ", "ぜつ", "Zetsu"];
export function zetsuCard(name: string): GeneratedCard {
  return extraFixedCard("ゼツ", { epithet: "暁の監視者", classId: "monster", elementId: "leaf", subElementId: "horror", hp: 900, atk: 34, spd: 45, form: "humanoid", species: "zetsu", skin: "#ffe0d0", hair: "#2e7d32", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["胞子の術", 190, "horror"], d1: "胞子を遠距離から相手1体に植え付けて養分を吸う。与えたダメージの20%分HPを回復する。", s2: ["地下潜航", 0, "earth"], d2: "地中へ潜って姿を消す。次のターン終了時まで相手の攻撃対象にならない。使った後は2ターン使えない。", ab: ["分裂", "HPが50%以下になった時、1試合に1回だけ、次に受ける攻撃のぼうぎょが上がって受けるダメージを30%減らす。"] });
}
export const CHOCHO_NAMES = ["秋道チョウチョウ", "あきみちちょうちょう", "チョウチョウ", "Chocho Akimichi", "Chocho"];
export function chochoCard(name: string): GeneratedCard {
  return extraFixedCard("秋道チョウチョウ", { epithet: "秋道一族の次世代", classId: "hero", elementId: "brave", subElementId: "brave", hp: 950, atk: 40, spd: 35, form: "humanoid", species: "chocho", skin: "#b07a52", hair: "#c65a2e", primary: "#ffffff", secondary: "#f2b705", accent: "#23232e", s1: ["部分倍化の術", 220, "brave"], d1: "巨大化させた拳で近距離から相手1体を叩き潰す。20%の確率で相手をすくみ状態にする。", s2: ["蝶弾爆撃", 130, "brave"], d2: "蝶の形のチャクラ弾を遠距離から敵全体に降り注ぐ。", ab: ["超チョウチョウ蝶モード", "HPが50%以下になった時、1試合に1回だけ秋道チョウチョウ（超蝶）に変身する。残りHPを引き継ぎ、戻ることはできない。"] });
}
export const MADARA_NAMES = ["うちはマダラ", "マダラ", "Madara Uchiha", "Madara"];
export function madaraCard(name: string): GeneratedCard {
  // うちはマダラ (fixed LR, player spec 2026-12-16): 二つ名
  // 伝説のうちは一族, ダークネス, HP 2700 (pinned in
  // remapHpForBalance), こうげき 48, すばやさ 43.
  // Ability うちはの伝説: first time at/below half HP,
  // こうげき +1 stage and 20% less damage that round
  // (battle.tsx riders).
  return extraFixedCard("うちはマダラ", { epithet: "伝説のうちは一族", classId: "hero", elementId: "dark", subElementId: null, hp: 2700, atk: 48, spd: 43, form: "humanoid", species: "madara", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["火遁・豪火滅却", 150, "flame"], d1: "広範囲に巨大な炎を放ち、遠距離から敵全体を攻撃する。", s2: ["須佐能乎・八坂ノ勾玉", 280, "dark"], d2: "須佐能乎から巨大な勾玉を遠距離から投げつけて攻撃する。", ab: ["うちはの伝説", "自分が初めてHP50%以下になった時、自分のこうげきを1段階上昇させる。さらに、そのターンに受けるダメージを20%軽減する。"] });
}
export const HASHIRAMA_NAMES = ["千手柱間", "千住柱間", "せんじゅはしらま", "せんじゅ はしらま", "初代火影", "柱間", "Hashirama Senju", "Hashirama"];
export function hashiramaCard(name: string): GeneratedCard {
  // 千手柱間 (fixed UR, player spec 2026-12-16): 二つ名
  // 忍の神・初代火影, リーフ, HP 1050 (pinned in
  // remapHpForBalance), こうげき 43, すばやさ 38.
  // Ability 木遁・生命の息吹: round-end regen 5% (8% at
  // or below half HP) in battle.tsx. わざ riders there too.
  return extraFixedCard("千手柱間", { epithet: "忍の神・初代火影", classId: "hero", elementId: "leaf", subElementId: null, hp: 1050, atk: 43, spd: 38, form: "humanoid", species: "hashirama", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#2e7d32", s1: ["木遁・木龍の術", 250, "leaf"], d1: "巨大な木龍を操って敵1体を遠距離から攻撃する。相手のこうげきを1段階低下させる。", s2: ["木遁・樹界降誕", 120, "leaf"], d2: "周囲一帯に樹木を発生させ、敵全体を遠距離から攻撃する。命中した相手のすばやさを1段階低下させる。", ab: ["木遁・生命の息吹", "自分のターン終了時、自分のHPを最大HPの5%回復する。HPが50%以下の場合は8%回復する。"] });
}
export const TOBIRAMA_NAMES = ["千手扉間", "千住扉間", "せんじゅとびらま", "せんじゅ とびらま", "二代目火影", "扉間", "Tobirama Senju", "Tobirama"];
export function tobiramaCard(name: string): GeneratedCard {
  // 千手扉間 (fixed UR, player spec 2026-12-16): 二つ名
  // 卑劣様, ウォータ, HP 950 (pinned in
  // remapHpForBalance), こうげき 44, すばやさ 48.
  // Ability 卑劣な戦術: KO heal 10% (battle.tsx).
  // 互乗起爆札 is 70x4 CT3 (game.ts).
  return extraFixedCard("千手扉間", { epithet: "卑劣様", classId: "hero", elementId: "water", subElementId: null, hp: 950, atk: 44, spd: 48, form: "humanoid", species: "tobirama", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["水遁・水龍弾の術", 250, "water"], d1: "水で巨大な龍を作り出し、相手1体に遠距離から襲いかからせる。", s2: ["互乗起爆札", 70, "flame"], d2: "起爆札を連続して召喚し、爆発を連鎖させて相手1体を遠距離から4回攻撃する。使った後は3ターン使えない。", ab: ["卑劣な戦術", "自分の攻撃で相手を倒した時、自分のHPを最大HPの10%回復する。"] });
}
export const HIRUZEN_NAMES = ["猿飛ヒルゼン", "さるとびひるぜん", "三代目火影", "ヒルゼン", "Hiruzen Sarutobi", "Hiruzen"];
export function hiruzenCard(name: string): GeneratedCard {
  // 猿飛ヒルゼン (fixed SSR, player spec 2026-12-17):
  // 三代目火影, ファイア・グラウンド, HP 960 (pinned),
  // こうげき 41, すばやさ 36. 忍の神 raises こうげき
  // 1 stage on every hit (max +3); 火遁・火龍炎弾
  // burns at 30%; 屍鬼封尽 is powerless 近・単 CT3,
  // seals the foe and costs 30% of current HP
  // (battle.tsx hiruzenOnHit / useHiruzenSupport).
  return extraFixedCard("猿飛ヒルゼン", { epithet: "三代目火影", classId: "hero", elementId: "flame", subElementId: "earth", hp: 960, atk: 41, spd: 36, form: "humanoid", species: "hiruzen", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["火遁・火龍炎弾", 250, "flame"], d1: "三方向から炎の龍を遠距離で放ち、相手1体を焼き尽くす。30%の確率で相手をやけど状態にする。", s2: ["屍鬼封尽", 0, "light"], d2: "死神を呼び、近距離で相手1体の魂を封じて封印状態にする。自身のHPが現在の30%減少する。使った後は3ターン使えない。", ab: ["忍の神", "攻撃が命中した時、こうげきを1段階上昇させる。上昇は最大3段階まで重なる。"] });
}
export const MINATO_NAMES = ["波風ミナト", "ミナト", "みなと", "なみかぜミナト", "四代目火影", "Minato Namikaze", "Minato"];
export function minatoCard(name: string): GeneratedCard {
  // 波風ミナト (fixed UR, player spec 2026-12-16): 二つ名
  // 木ノ葉の黄色い閃光, ウィンド, HP 950 (pinned in
  // remapHpForBalance), こうげき 44, すばやさ 50.
  // Ability 飛雷神の術: first attack taken deals 30% less
  // and raises すばやさ 1 stage (battle.tsx). 二の段 CT3.
  return extraFixedCard("波風ミナト", { epithet: "木ノ葉の黄色い閃光", classId: "hero", elementId: "wind", subElementId: null, hp: 950, atk: 44, spd: 50, form: "humanoid", species: "minato", skin: "#ffe0d0", hair: "#f4c92f", primary: "#ffffff", secondary: "#ffffff", accent: "#c03a2a", s1: ["光輪冷菓発起旋毛自来也双式ノ丸", 230, "brave"], d1: "螺旋丸を近距離から相手1体に叩き込む。", s2: ["飛雷神・二の段", 140, "wind"], d2: "飛雷神で瞬時に間合いを詰め、近距離から敵全体を攻撃する。使った後は3ターン使えない。", ab: ["飛雷神の術", "相手から攻撃を受ける時、1試合に1回だけ、その攻撃のダメージを30%軽減する。さらに、自分のすばやさを1段階上昇させる。"] });
}
export const KUSHINA_NAMES = ["うずまきクシナ", "クシナ", "Kushina Uzumaki", "Kushina"];
export function kushinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い血潮のハバネロ", classId: "hero", elementId: "brave", subElementId: "flame", hp: 165, atk: 30, spd: 27, form: "humanoid", species: "kushina", skin: "#ffe0d0", hair: "#d92b3a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["金剛封鎖", 250, "light"], s2: ["チャクラの鎖", 240, "light"] });
}
export const SAI_NAMES = ["サイ", "さい（NARUTO）", "サイ（NARUTO）", "Sai"];
export function saiCard(name: string): GeneratedCard {
  // サイ (fixed SR, player spec 2026-12-17): 二つ名
  // 根の暗部, フェイカー・ダークネス, HP 880 (pinned
  // in remapHpForBalance), こうげき 35, すばやさ 42.
  // Ability 超獣偽画: 30% ink-beast chase at power 80
  // (battle.tsx saiChaseHit). 虎視眈弾 frightens at
  // 30%; 超獣偽画・鷹 is 遠・全体 CT1, illusion 30%.
  return extraFixedCard("サイ", { epithet: "根の暗部", classId: "hero", elementId: "faker", subElementId: "dark", hp: 880, atk: 35, spd: 42, form: "humanoid", species: "sai", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["虎視眈弾", 230, "faker"], d1: "墨で描いた虎を放ち、敵1体を遠距離から攻撃する。命中した相手を30%の確率で恐怖状態にする。", s2: ["超獣偽画・鷹", 110, "wind"], d2: "墨で描いた鷹の群れで敵全体を遠距離から攻撃する。命中した相手を30%の確率で幻状態にする。使った後は1ターン使えない。", ab: ["超獣偽画", "自分の攻撃が命中した時、30%の確率で墨の獣が威力80の追加攻撃を行う。"] });
}
export const YAMATO_NARUTO_NAMES = ["ヤマト", "やまと（NARUTO）", "ヤマト（NARUTO）", "ヤマト（ナルト）", "テンゾウ"];
export function yamatoNarutoCard(name: string): GeneratedCard {
  // ヤマト (fixed SR, player spec 2026-12-17): 二つ名
  // 木遁使いの暗部, リーフ・グラウンド, HP 920
  // (pinned in remapHpForBalance), こうげき 37,
  // すばやさ 38. Ability 柱間の細胞: round-end regen
  // 4% + 30% status negation (battle.tsx). 大樹林の術
  // binds at 30%; 樹縛永葬 is 近・全体 CT1.
  return extraFixedCard("ヤマト", { epithet: "木遁使いの暗部", classId: "hero", elementId: "leaf", subElementId: "earth", hp: 920, atk: 37, spd: 38, form: "humanoid", species: "yamatonar", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["木遁・大樹林の術", 240, "leaf"], d1: "腕から木材を伸ばして敵1体を近距離から攻撃する。命中した相手を30%の確率で拘束状態にする。", s2: ["木遁・樹縛永葬", 120, "leaf"], d2: "木材で敵全体を近距離から締め上げる。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は1ターン使えない。", ab: ["柱間の細胞", "自分のターン終了時、自分のHPを最大HPの4%回復する。状態異常を受ける時、30%の確率で無効にする。"] });
}
export const DANZO_NAMES = ["志村ダンゾウ", "しむらだんぞう", "ダンゾウ", "Danzo Shimura", "Danzo"];
export function danzoCard(name: string): GeneratedCard {
  // 志村ダンゾウ (fixed SSR, player spec 2026-12-17):
  // 根の首領, ウィンド・ダークネス, HP 950 (pinned),
  // こうげき 40, すばやさ 40. イザナギ survives a
  // lethal blow once at 1 HP and raises こうげき 1
  // stage; 風遁・真空連波 drops foe こうげき at 30%;
  // 裏四象封印 is 遠・全体 CT3 and costs 30% of
  // current HP (battle.tsx danzoOnHit / revival).
  return extraFixedCard("志村ダンゾウ", { epithet: "根の首領", classId: "hero", elementId: "wind", subElementId: "dark", hp: 950, atk: 40, spd: 40, form: "humanoid", species: "danzo", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["風遁・真空連波", 250, "wind"], d1: "真空の刃を遠距離から連続で放ち、相手1体を切り裂く。30%の確率で相手のこうげきを1段階低下させる。", s2: ["裏四象封印", 170, "dark"], d2: "体内の封印を解放し、遠距離から敵全体を吸い込む。自身のHPが現在の30%減少する。使った後は3ターン使えない。", ab: ["イザナギ", "倒される攻撃を受けた時、1試合に1回だけHP1で耐え、こうげきを1段階上昇させる。"] });
}
export const IRUKA_NAMES = ["うみのイルカ", "イルカ", "Iruka Umino", "Iruka"];
export function irukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学院の先生", classId: "hero", elementId: "normal", subElementId: "water", hp: 170, atk: 24, spd: 22, form: "humanoid", species: "iruka", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["封印術", 200, "normal"], s2: ["先生の説教", 180, "normal"] });
}
export const SHIZUNE_NAMES = ["シズネ", "Shizune"];
export function shizuneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "綱手の弟子", classId: "mage", elementId: "water", subElementId: "dark", hp: 162, atk: 25, spd: 26, form: "humanoid", species: "shizune", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["毒霧", 230, "dark"], s2: ["チャクラの手術刀", 220, "water"] });
}
export const ZABUZA_NAMES = ["桃地再不斬", "ももちざぶざ", "再不斬", "Zabuza Momochi", "Zabuza"];
export function zabuzaCard(name: string): GeneratedCard {
  // 桃地再不斬 (fixed SR, player spec 2026-12-16): 二つ名
  // 霧隠れの鬼人, ウォータ/ダークネス, HP 920 (pinned),
  // こうげき 39, すばやさ 38. Ability 無音殺人術: +20%
  // damage vs a foe with a status ailment (battle.tsx
  // calcDamage). 水遁・水龍弾の術 （遠・単・ウォータ, 230)
  // drops すばやさ 1 stage at 20% (zabuzaOnHit);
  // 霧隠れの術 （全体・ウォータ, power -, CT2) wraps the
  // whole side in mist: taken damage -20% until the end
  // of the next round (useZabuzaSupport).
  return extraFixedCard("桃地再不斬", { epithet: "霧隠れの鬼人", classId: "hero", elementId: "water", subElementId: "dark", hp: 920, atk: 39, spd: 38, form: "humanoid", species: "zabuza", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["水遁・水龍弾の術", 230, "water"], d1: "水で巨大な龍を作り出し、遠距離から相手1体に襲いかからせる。20%の確率で相手のすばやさを1段階低下させる。", s2: ["霧隠れの術", 0, "water"], d2: "濃霧を発生させ、味方全体を霧に隠す。次のターン終了時まで味方全体のぼうぎょが上がって受けるダメージを20%減らす。使った後は2ターン使えない。", ab: ["無音殺人術", "相手が状態異常の時、与ダメが20%アップする。"] });
}
export const HAKU_NAMES = ["白（NARUTO）", "はく（NARUTO）", "白", "ハク", "Haku"];
export function hakuCard(name: string): GeneratedCard {
  // 白 (fixed SR, player spec 2026-12-16): 二つ名
  // 血継限界を持つ少年, アイス/ウォータ, HP 880
  // (pinned), こうげき 36, すばやさ 46. Ability
  // 氷遁の血継限界: hits freeze at 20%. 魔鏡氷晶
  // （遠・ランダム対象・アイス, 75x3) re-rolls its
  // target every hit (generic random-target mechanic)
  // and drops すばやさ 1 stage at 20% per hit;
  // 千殺水翔 （遠・全体・ウォータ, 130) freezes at
  // 20% (battle.tsx hakuOnHit).
  return extraFixedCard("白（NARUTO）", { epithet: "血継限界を持つ少年", classId: "hero", elementId: "ice", subElementId: "water", hp: 880, atk: 36, spd: 46, form: "humanoid", species: "haku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["魔鏡氷晶", 75, "ice"], d1: "氷の鏡に映り込み、ランダムな相手へ3回攻撃する。命中した相手のすばやさを20%の確率で1段階低下させる。", s2: ["千殺水翔", 130, "water"], d2: "無数の水の千本を生み出し、遠距離から敵全体を攻撃する。20%の確率で相手を凍結状態にする。", ab: ["氷遁の血継限界", "攻撃が命中した時、20%の確率で相手を凍結状態にする。"] });
}
export const KILLERBEE_NAMES = ["キラービー", "Killer Bee"];
export function killerbeeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "八尾の人柱力", classId: "hero", elementId: "thunder", subElementId: "brave", hp: 185, atk: 35, spd: 30, form: "humanoid", species: "killerbee", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["ラリアット", 260, "thunder"], s2: ["荒繰鷺伐刀", 250, "brave"] });
}
export const RAIKAGE_NAMES = ["エー", "四代目雷影", "A"];
export function raikageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四代目雷影", classId: "hero", elementId: "thunder", subElementId: "brave", hp: 190, atk: 36, spd: 34, form: "humanoid", species: "raikage", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["雷遁の鎧", 250, "thunder"], s2: ["雷我爆弾", 270, "brave"] });
}
export const DARUI_NAMES = ["ダルイ", "Darui"];
export function daruiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷影の右腕", classId: "hero", elementId: "thunder", subElementId: "water", hp: 178, atk: 30, spd: 28, form: "humanoid", species: "darui", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["嵐遁・励挫鎖苛素", 250, "thunder"], s2: ["黒い雷", 240, "thunder"] });
}
export const MEI_NAMES = ["照美メイ", "メイ", "Mei Terumi", "Mei"];
export function meiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "五代目水影", classId: "mage", elementId: "water", subElementId: "flame", hp: 172, atk: 31, spd: 27, form: "humanoid", species: "mei", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["溶遁・溶怪の術", 260, "water"], s2: ["沸遁・巧霧の術", 250, "flame"] });
}
export const CHOJURO_NAMES = ["長十郎", "Chojuro"];
export function chojuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "双刀の使い手", classId: "hero", elementId: "water", subElementId: "metal", hp: 165, atk: 27, spd: 27, form: "humanoid", species: "chojuro", skin: "#ffe0d0", hair: "#26355e", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["ヒラメカレイ解放", 250, "water"], s2: ["骨抜き", 220, "metal"] });
}
export const SUIGETSU_NAMES = ["鬼灯水月", "水月", "Suigetsu Hozuki", "Suigetsu"];
export function suigetsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の再来", classId: "hero", elementId: "water", subElementId: "dark", hp: 168, atk: 28, spd: 29, form: "humanoid", species: "suigetsu", skin: "#ffe0d0", hair: "#bcd2e8", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["水化の術", 230, "water"], s2: ["豪水腕の術", 240, "water"] });
}
export const KARIN_NARUTO_NAMES = ["香燐"];
export function karinNarutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "感知タイプ", classId: "hero", elementId: "lovely", subElementId: "dark", hp: 162, atk: 24, spd: 26, form: "humanoid", species: "karinnar", skin: "#ffe0d0", hair: "#c03a2a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["金剛封鎖", 240, "light"], s2: ["ヒールバイト", 60, "light"] });
}
export const JUGO_NAMES = ["重吾", "ジュウゴ", "Jugo"];
export function jugoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天秤", classId: "monster", elementId: "brave", subElementId: "dark", hp: 178, atk: 31, spd: 25, form: "humanoid", species: "jugo", skin: "#ffe0d0", hair: "#e8862a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["呪印暴走", 250, "brave"], s2: ["チャクラ砲", 240, "flame"] });
}
export const KAGUYA_NAMES = ["大筒木カグヤ", "カグヤ", "おおつつきかぐや", "Kaguya Otsutsuki", "Kaguya"];
export function kaguyaCard(name: string): GeneratedCard {
  // 大筒木カグヤ (fixed LR, player spec 2026-12-17): 二つ名
  // 卯の女神, ホーリー・サイコ, HP 2900 (pinned in
  // remapHpForBalance), こうげき 48, すばやさ 42.
  // Ability 不死身の神樹: 20% less damage taken and
  // 5% max-HP regen at round end (battle.tsx).
  return extraFixedCard("大筒木カグヤ", { epithet: "卯の女神", classId: "mage", elementId: "light", subElementId: "psycho", hp: 2900, atk: 48, spd: 42, form: "humanoid", species: "kaguya", skin: "#e8ecf2", hair: "#bcd2e8", primary: "#ffffff", secondary: "#ffffff", accent: "#c03a2a", s1: ["共殺の灰骨", 280, "dark"], d1: "灰色の骨を遠距離から相手1体に放つ。40%の確率で相手を石化状態にする。", s2: ["膨脹求道玉", 150, "psycho"], d2: "巨大な求道玉を遠距離から敵全体にぶつける。相手全員の能力上昇を解除する。使った後は3ターン使えない。", ab: ["不死身の神樹", "受けるダメージを20%軽減する。ターン終了時、最大HPの5%を回復する。"] });
}
export const HAGOROMO_NAMES = ["大筒木ハゴロモ", "ハゴロモ", "おおつつきはごろも", "はごろも", "六道仙人", "Hagoromo Otsutsuki", "Hagoromo"];
export function hagoromoCard(name: string): GeneratedCard {
  // 大筒木ハゴロモ (fixed UR, player photo 2026-12-19):
  // 六道仙人, ホーリー/サイコ, HP1080 pinned, こうげき48,
  // すばやさ38. 陰陽遁: ターン終了時味方全体5%回復+
  // 状態異常1つ解除 (battle.tsx). 求道玉280遠単30%封印CT1,
  // 地爆天星150遠全30%すくみCT3. nda-hagoromo-photo-v1
  return extraFixedCard("大筒木ハゴロモ", { epithet: "六道仙人", classId: "mage", elementId: "light", subElementId: "psycho", hp: 1080, atk: 48, spd: 38, form: "humanoid", species: "hagoromo", skin: "#e8ddc8", hair: "#d8d2c2", primary: "#ffffff", secondary: "#ffffff", accent: "#c03a2a", s1: ["求道玉", 280, "psycho"], d1: "黒い求道玉を遠距離から敵1体に放つ。30%の確率で相手を封印状態にする。使用後は1ターン休む。", s2: ["地爆天星", 150, "light"], d2: "大地を巻き上げて敵全体を遠距離から封じ込める。30%の確率で相手をすくみ状態にする。使用後は3ターン休む。", ab: ["陰陽遁", "ターン終了時、味方全体のHPを最大HPの5%回復し、状態異常を1つ解除する。"] });
}
export const SHISUI_NAMES = ["うちはシスイ", "シスイ", "Shisui Uchiha", "Shisui"];
export function shisuiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "瞬身のシスイ", classId: "hero", elementId: "dark", subElementId: "wind", hp: 175, atk: 32, spd: 35, form: "humanoid", species: "shisui", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["別天神", 280, "faker"], s2: ["瞬身の術", 240, "wind"] });
}
export const IZUNA_NAMES = ["うちはイズナ", "イズナ", "Izuna Uchiha", "Izuna"];
export function izunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マダラの弟", classId: "hero", elementId: "dark", subElementId: "flame", hp: 172, atk: 31, spd: 30, form: "humanoid", species: "izuna", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a2f4a", secondary: "#ffffff", accent: "#2a2f4a", s1: ["万華鏡写輪眼", 250, "dark"], s2: ["火遁・火龍炎弾", 240, "flame"] });
}
export const KONOHAMARU_NAMES = ["猿飛木ノ葉丸", "さるとびこのはまる", "木ノ葉丸", "Konohamaru Sarutobi", "Konohamaru"];
export function konohamaruCard(name: string): GeneratedCard {
  // 猿飛木ノ葉丸 (fixed SR, player spec 2026-12-16): 二つ名
  // 三代目火影の孫, ファイア, HP 900 (pinned), こうげき 35,
  // すばやさ 36. Ability 火影への憧れ: +20% damage vs a
  // higher-rarity foe (battle.tsx calcDamage). 螺旋丸
  // （近・単・バトル, 230); 火遁・豪炎の術 （遠・全体・
  // ファイア, 120).
  return extraFixedCard("猿飛木ノ葉丸", { epithet: "三代目火影の孫", classId: "hero", elementId: "flame", subElementId: null, hp: 900, atk: 35, spd: 36, form: "humanoid", species: "konohamaru", skin: "#ffe0d0", hair: "#5a4632", primary: "#7a8a5a", secondary: "#ffffff", accent: "#2a6a8a", s1: ["螺旋丸", 230, "brave"], d1: "チャクラを圧縮して作り出した螺旋丸を、近距離から相手1体に叩き込む。", s2: ["火遁・豪炎の術", 120, "flame"], d2: "口から炎を吐き出し、遠距離から敵全体を焼き払う。", ab: ["火影への憧れ", "自分よりレアリティが高い相手を攻撃する時、与えるダメージが20%上昇する。"] });
}
export const MOEGI_NAMES = ["風祭モエギ", "モエギ", "Moegi Kazamatsuri", "Moegi"];
export function moegiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "木ノ葉丸忍者隊", classId: "hero", elementId: "wind", subElementId: "earth", hp: 148, atk: 23, spd: 27, form: "humanoid", species: "moegi", skin: "#ffe0d0", hair: "#e8862a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["木遁・樹海", 220, "earth"], s2: ["突風", 200, "wind"] });
}
export const UDON_NAMES = ["伊勢ウドン", "ウドン", "Udon Ise", "Udon"];
export function udonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "木ノ葉丸忍者隊", classId: "hero", elementId: "water", subElementId: "normal", hp: 148, atk: 22, spd: 24, form: "humanoid", species: "udon", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["水遁・水霰", 200, "water"], s2: ["計算攻撃", 190, "normal"] });
}
export const SHIKAKU_NAMES = ["奈良シカク", "シカク", "Shikaku Nara", "Shikaku"];
export function shikakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "奈良一族の頭", classId: "hero", elementId: "dark", subElementId: "normal", hp: 175, atk: 28, spd: 24, form: "humanoid", species: "shikaku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["影縛りの術", 220, "dark"], s2: ["策士の采配", 200, "normal"] });
}
export const INOICHI_NAMES = ["山中いのいち", "いのいち", "Inoichi Yamanaka", "Inoichi"];
export function inoichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "感知部隊隊長", classId: "hero", elementId: "faker", subElementId: "dark", hp: 175, atk: 26, spd: 24, form: "humanoid", species: "inoichi", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["心転身の術", 230, "faker"], s2: ["情報収集", 200, "dark"] });
}
export const CHOUZA_NAMES = ["秋道チョウザ", "チョウザ", "Choza Akimichi", "Choza"];
export function chouzaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秋道一族の頭", classId: "hero", elementId: "brave", subElementId: "earth", hp: 185, atk: 32, spd: 20, form: "humanoid", species: "choza", skin: "#ffe0d0", hair: "#c03a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["倍化の術", 250, "brave"], s2: ["肉弾戦車", 240, "brave"] });
}
export const HIASHI_NAMES = ["日向ヒアシ", "ヒアシ", "Hiashi Hyuga", "Hiashi"];
export function hiashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日向宗家当主", classId: "hero", elementId: "brave", subElementId: "wind", hp: 178, atk: 32, spd: 27, form: "humanoid", species: "hiashi", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["八卦・空掌", 250, "brave"], s2: ["八卦掌回天", 230, "wind"] });
}
export const IBIKI_NAMES = ["森乃イビキ", "イビキ", "Ibiki Morino", "Ibiki"];
export function ibikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "拷問部隊隊長", classId: "hero", elementId: "horror", subElementId: "dark", hp: 185, atk: 29, spd: 22, form: "humanoid", species: "ibiki", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["拷問術", 230, "horror"], s2: ["召喚・拷問屋", 240, "dark"] });
}
export const ANKO_NAMES = ["みたらしアンコ", "アンコ", "Anko Mitarashi", "Anko"];
export function ankoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特別上忍", classId: "hero", elementId: "dark", subElementId: "flame", hp: 165, atk: 28, spd: 29, form: "humanoid", species: "anko", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["潜影蛇手", 240, "dark"], s2: ["双蛇相殺の術", 260, "dark"] });
}
export const HAYATE_NAMES = ["月光ハヤテ", "ハヤテ", "Hayate Gekko", "Hayate"];
export function hayateCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特別上忍", classId: "hero", elementId: "brave", subElementId: "wind", hp: 175, atk: 29, spd: 28, form: "humanoid", species: "hayate", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["木ノ葉流・三日月の舞", 250, "brave"], s2: ["秘剣・朧月夜", 240, "brave"] });
}
export const YUGAO_NAMES = ["卯月ユウガオ", "ユウガオ", "Yugao Uzuki", "Yugao"];
export function yugaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗部の剣士", classId: "hero", elementId: "brave", subElementId: "dark", hp: 165, atk: 28, spd: 30, form: "humanoid", species: "yugao", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["秘剣・月影", 250, "dark"], s2: ["朧月夜", 240, "brave"] });
}
export const GENMA_NARUTO_NAMES = ["不知火ゲンマ", "ゲンマ", "Genma Shiranui", "Genma"];
export function genmaNarutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特別上忍", classId: "hero", elementId: "wind", subElementId: "normal", hp: 175, atk: 27, spd: 29, form: "humanoid", species: "genmanar", skin: "#ffe0d0", hair: "#4a2c14", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["千本投げ", 220, "wind"], s2: ["風の刃", 230, "wind"] });
}
export const RAIDO_NAMES = ["並足ライドウ", "ライドウ", "Raido Namiashi", "Raido"];
export function raidoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特別上忍", classId: "hero", elementId: "dark", subElementId: "brave", hp: 178, atk: 28, spd: 28, form: "humanoid", species: "raido", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["黒刀・夜刃", 240, "dark"], s2: ["暗殺術", 230, "dark"] });
}
export const EBISU_NAMES = ["エビス", "Ebisu"];
export function ebisuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エリート家庭教師", classId: "hero", elementId: "normal", subElementId: "brave", hp: 172, atk: 23, spd: 24, form: "humanoid", species: "ebisu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["説教", 190, "normal"], s2: ["体術連撃", 220, "brave"] });
}
export const TEUCHI_NAMES = ["テウチ", "Teuchi"];
export function teuchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一楽の店主", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 170, atk: 20, spd: 18, form: "humanoid", species: "teuchi", skin: "#ffe0d0", hair: "#2a2018", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["特製ラーメン", 210, "lovely"], s2: ["一杯入魂", 200, "normal"] });
}
export const AYAME_NAMES = ["あやめ", "Ayame"];
export function ayameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一楽の看板娘", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 160, atk: 19, spd: 22, form: "humanoid", species: "ayame", skin: "#ffe0d0", hair: "#4a2c14", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["ラーメン配達", 190, "lovely"], s2: ["笑顔の接客", 180, "lovely"] });
}
export const KURAMA_NARUTO_NAMES = ["九喇嘛", "クラマ", "九尾", "Kurama"];
export function kuramaNarutoCard(_name: string): GeneratedCard {
  return {
    name: "九喇嘛", epithet: "最強の尾獣", classId: "monster", elementId: "flame", subElementId: "dark", rarity: "ultra",
    hp: 1050, atk: 44, intel: 40, def: 36, spd: 40,
    skill1Name: "尾獣玉", skill1Power: 280, skill1Desc: "チャクラを凝縮した尾獣玉を敵1体へ遠距離から放つ。使用後は1ターン休む。30%の確率で相手をやけど状態にする。", skill1Element: "flame",
    skill2Name: "九尾の咆哮", skill2Power: 140, skill2Desc: "九本の尾を振るい、咆哮で敵全体を遠距離から打つ。30%の確率で相手を恐怖状態にする。", skill2Element: "dark",
    abilityName: "九尾のチャクラ", abilityDesc: "自身のファイアの与ダメが20%アップする。",
    appearance: { species: "kuramanar", form: "beast", skin: "#e8862a", hairStyle: 0, hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#d92b3a", headgear: "none", weapon: "none", back: "none", eye: "#d92b3a" },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}
export const SHUKAKU_NAMES = ["守鶴", "Shukaku"];
export function shukakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一尾", classId: "monster", elementId: "earth", subElementId: "wind", hp: 190, atk: 34, spd: 24, form: "beast", species: "shukaku", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["風遁・練空弾", 260, "wind"], s2: ["絶対防御・砂の盾", 240, "earth"] });
}
export const MATATABI_NAMES = ["又旅", "Matatabi"];
export function matatabiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "二尾", classId: "monster", elementId: "flame", subElementId: "water", hp: 185, atk: 33, spd: 32, form: "beast", species: "matatabi", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["猫火鉢", 260, "flame"], s2: ["爪撃", 240, "brave"] });
}
export const ISOBU_NAMES = ["磯撫", "Isobu"];
export function isobuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三尾", classId: "monster", elementId: "water", subElementId: "earth", hp: 190, atk: 34, spd: 22, form: "beast", species: "isobu", skin: "#ffe0d0", hair: "#8a9a5b", primary: "#8a9a5b", secondary: "#ffffff", accent: "#8a9a5b", s1: ["水鏡の術", 240, "water"], s2: ["甲羅回転", 250, "earth"] });
}
export const GYUKI_NAMES = ["牛鬼", "Gyuki"];
export function gyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "八尾", classId: "monster", elementId: "thunder", subElementId: "water", hp: 195, atk: 36, spd: 26, form: "beast", species: "gyuki", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["尾獣玉", 280, "thunder"], s2: ["触手連打", 250, "brave"] });
}
export const CHOMEI_NAMES = ["重明", "Chomei"];
export function chomeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "七尾", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 180, atk: 32, spd: 30, form: "bird", species: "chomei", skin: "#ffe0d0", hair: "#7ed07e", primary: "#7ed07e", secondary: "#ffffff", accent: "#7ed07e", s1: ["鱗粉隠れの術", 240, "wind"], s2: ["角突き", 250, "brave"] });
}
export const SAIKEN_NAMES = ["犀犬", "Saiken"];
export function saikenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "六尾", classId: "monster", elementId: "water", subElementId: "dark", hp: 185, atk: 32, spd: 22, form: "slime", species: "saiken", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["知狼朽", 260, "water"], s2: ["酸の霧", 240, "dark"] });
}
export const KOKUOU_NAMES = ["穆王", "Kokuou"];
export function kokuouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "五尾", classId: "monster", elementId: "water", subElementId: "flame", hp: 190, atk: 34, spd: 28, form: "beast", species: "kokuou", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["沸遁・怪力無双", 250, "flame"], s2: ["角折り", 260, "brave"] });
}
export const FUGAKU_NAMES = ["うちはフガク", "フガク", "Fugaku Uchiha", "Fugaku"];
export function fugakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "うちは一族長", classId: "hero", elementId: "dark", subElementId: "flame", hp: 178, atk: 31, spd: 27, form: "humanoid", species: "fugaku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a2f4a", secondary: "#ffffff", accent: "#2a2f4a", s1: ["火遁・豪火球の術", 250, "flame"], s2: ["写輪眼", 240, "dark"] });
}
export const MIRAI_NAMES = ["猿飛ミライ", "ミライ", "Mirai Sarutobi", "Mirai"];
export function miraiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アスマの娘", classId: "hero", elementId: "wind", subElementId: "flame", hp: 162, atk: 27, spd: 29, form: "humanoid", species: "mirai", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["風魔手裏剣", 230, "wind"], s2: ["幻術・雷光", 220, "faker"] });
}
export const ASHURA_NAMES = ["大筒木アシュラ", "アシュラ", "Ashura Otsutsuki", "Ashura"];
export function ashuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "六道の後継者", classId: "hero", elementId: "light", subElementId: "earth", hp: 178, atk: 33, spd: 28, form: "humanoid", species: "ashura", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["六道の力", 270, "light"], s2: ["木遁", 250, "earth"] });
}
export const INDRA_NAMES = ["大筒木インドラ", "インドラ", "Indra Otsutsuki", "Indra"];
export function indraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "写輪眼の始祖", classId: "hero", elementId: "dark", subElementId: "thunder", hp: 178, atk: 34, spd: 30, form: "humanoid", species: "indra", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a2f4a", secondary: "#ffffff", accent: "#2a2f4a", s1: ["須佐能乎", 270, "dark"], s2: ["麒麟", 260, "thunder"] });
}
export const HANABI_NAMES = ["日向ハナビ", "ハナビ", "Hanabi Hyuga", "Hanabi"];
export function hanabiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヒナタの妹", classId: "hero", elementId: "brave", subElementId: "lovely", hp: 155, atk: 29, spd: 29, form: "humanoid", species: "hanabi", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["柔拳", 240, "brave"], s2: ["八卦六十四掌", 250, "brave"] });
}
export const HANA_NAMES = ["犬塚ハナ", "ハナ", "Hana Inuzuka", "Hana"];
export function hanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キバの姉", classId: "hero", elementId: "brave", subElementId: "wind", hp: 165, atk: 27, spd: 28, form: "humanoid", species: "hana", skin: "#ffe0d0", hair: "#4a2c14", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["三頭狼", 240, "brave"], s2: ["獣医術", 210, "brave"] });
}
export const SHIBI_NAMES = ["油女シビ", "シビ", "Shibi Aburame", "Shibi"];
export function shibiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シノの父", classId: "hero", elementId: "dark", subElementId: "wind", hp: 178, atk: 29, spd: 25, form: "humanoid", species: "shibi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a3a", secondary: "#ffffff", accent: "#3a4a3a", s1: ["寄壊蟲", 240, "dark"], s2: ["蟲壁の術", 220, "dark"] });
}
export const DAN_NAMES = ["加藤ダン", "ダン", "Dan Kato", "Dan"];
export function danCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "綱手の恋人", classId: "hero", elementId: "light", subElementId: "faker", hp: 175, atk: 28, spd: 27, form: "humanoid", species: "dan", skin: "#ffe0d0", hair: "#bcd2e8", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["霊化の術", 260, "faker"], s2: ["霊体攻撃", 240, "light"] });
}
export const GENGETSU_NAMES = ["鬼灯幻月", "幻月", "Gengetsu Hozuki", "Gengetsu"];
export function gengetsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "二代目水影", classId: "hero", elementId: "faker", subElementId: "water", hp: 178, atk: 32, spd: 29, form: "humanoid", species: "gengetsu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["蜃気楼の術", 260, "faker"], s2: ["水遁・水鉄砲の術", 250, "water"] });
}
export const MU_NAMES = ["無", "ムウ", "二代目土影", "Mu"];
export function muCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "塵遁の使い手", classId: "hero", elementId: "earth", subElementId: "light", hp: 172, atk: 32, spd: 28, form: "humanoid", species: "mu", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["塵遁・原界剥離の術", 280, "earth"], s2: ["分裂の術", 240, "faker"] });
}
export const THIRDRAIKAGE_NAMES = ["三代目雷影", "Third Raikage"];
export function thirdraikageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の矛と盾", classId: "hero", elementId: "thunder", subElementId: "brave", hp: 195, atk: 37, spd: 33, form: "humanoid", species: "thirdraikage", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["地獄突き・一本貫手", 280, "thunder"], s2: ["雷遁の鎧", 250, "thunder"] });
}
export const RASA_NAMES = ["羅砂", "四代目風影", "Rasa"];
export function rasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂金の使い手", classId: "hero", elementId: "earth", subElementId: "metal", hp: 178, atk: 31, spd: 25, form: "humanoid", species: "rasa", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["磁遁・砂金大葬", 260, "earth"], s2: ["磁遁・砂金正拳", 240, "metal"] });
}
export const HANZO_NARUTO_NAMES = ["半蔵", "山椒魚の半蔵", "Hanzo"];
export function hanzoNarutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山椒魚の半蔵", classId: "hero", elementId: "water", subElementId: "dark", hp: 178, atk: 32, spd: 27, form: "humanoid", species: "hanzo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["毒霧", 250, "dark"], s2: ["火遁・起爆札炎陣", 240, "flame"] });
}
export const CHIYO_NAMES = ["チヨ", "Chiyo"];
export function chiyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂隠れの顧問", classId: "mage", elementId: "dark", subElementId: "metal", hp: 150, atk: 29, spd: 24, form: "humanoid", species: "chiyo", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["白秘技・近松十人衆", 270, "metal"], s2: ["傀儡術", 240, "dark"] });
}
export const PAKURA_NAMES = ["パクラ", "Pakura"];
export function pakuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "灼遁の英雄", classId: "hero", elementId: "flame", subElementId: "wind", hp: 165, atk: 29, spd: 29, form: "humanoid", species: "pakura", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["灼遁・過蒸殺", 260, "flame"], s2: ["熱風", 240, "flame"] });
}
export const YASHAMARU_NAMES = ["夜叉丸", "Yashamaru"];
export function yashamaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "我愛羅の叔父", classId: "hero", elementId: "wind", subElementId: "dark", hp: 172, atk: 26, spd: 27, form: "humanoid", species: "yashamaru", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["起爆札自爆", 240, "flame"], s2: ["暗殺", 220, "dark"] });
}
export const MITO_NARUTO_NAMES = ["うずまきミト", "ミト", "Mito Uzumaki", "Mito"];
export function mitoNarutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "初代火影の妻", classId: "mage", elementId: "light", subElementId: "dark", hp: 165, atk: 30, spd: 25, form: "humanoid", species: "mitonar", skin: "#ffe0d0", hair: "#d92b3a", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["封印術・金剛封鎖", 260, "light"], s2: ["陰封印", 250, "light"] });
}
