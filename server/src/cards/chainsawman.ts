// @ts-nocheck
// チェンソーマン
// カードデータ（作品別ファイル。旧 generate.ts L10014-L10636）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- チェンソーマン ---------------------------------------------------
// Fixed SP cards (player request 2026-12-10): デンジ / ポチタ /
// マキマ / 早川アキ / パワー / 姫野 / 東山コベニ / 岸辺 / レゼ /
// 三鷹アサ, with generated full-card dot art in sprite.tsx
// FULL_CARD_ART (species csm*). HP sits in the renewed 400-600
// band, pinned exact in FINAL_HP_PIN. デンジ collides with the
// Pokémon gym leader of the same name, so the bare name floats
// the work choice (collisions.ts) and the canonical name here is
// デンジ（チェンソーマン）. Battle riders live in battle.tsx
// csmOnHit; ranged / all-target marks and the 爆発の雨 cooldown
// live in game.ts.
// The bare name デンジ is deliberately NOT in this list: it
// belongs to the Pokémon gym leader (POKEHUMAN_DEFS), and the
// summon screen's collision choice (collisions.ts) is what
// routes a bare デンジ to one work or the other. Listing it
// here shadowed the Pokémon card entirely — generateFromName
// answered the Chainsaw Man card for every デンジ, so the
// owned Pokémon デンジ row was re-synced into him on open
// (player report: ポケモンのデンジが消えてる). His aliases
// canonicalize to the qualified name below the alias table.
export const CSMDENJI_NAMES = ["デンジ（チェンソーマン）", "チェンソーマンのデンジ", "でんじ", "Denji"];
export function csmDenjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チェンソーの悪魔を宿す少年", classId: "hero", elementId: "battle", subElementId: "horror", hp: 560, atk: 38, spd: 36, form: "humanoid", species: "csmdenji", skin: "#f2c79b", hair: "#f6c945", primary: "#ffffff", secondary: "#1a1a22", accent: "#d92b3a", s1: ["チェーンソー乱斬", 235, "battle"], d1: "両腕のチェーンソーで敵1体を近距離から切り裂く。30%の確率で相手を毒状態にする。", s2: ["スターターロープ全開", 150, "horror"], d2: "胸のスターターロープを引き、唸るチェーンソーで敵全体を近距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["ポチタとの契約", "近距離わざが命中したとき、与えたダメージの20%だけHPを回復する。自分のHPが半分以下になったとき、こうげきが1段階アップする（バトル中1回のみ）。"] });
}
export const CSMPOCHITA_NAMES = ["ポチタ", "ぽちた", "Pochita"];
export function csmPochitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チェンソーの悪魔", classId: "monster", elementId: "lovely", subElementId: "metal", hp: 430, atk: 30, spd: 34, form: "beast", species: "csmpochita", skin: "#f28c28", hair: "#f28c28", primary: "#f28c28", secondary: "#c0c8d4", accent: "#d92b3a", s1: ["ポチタ突進", 190, "metal"], d1: "頭のチェーンソーを回しながら敵1体に近距離から突進する。30%の確率で相手をすくみ状態にする。", s2: ["ワンワンチェーンソー", 120, "lovely"], d2: "元気な鳴き声とチェーンソーの唸りで敵全体を近距離から驚かせる。20%の確率で相手を興奮状態にする。", ab: ["デンジの夢", "自分のHPが半分以下になったとき、味方全体のHPを最大HPの1/8回復する。バトル中1回のみ。"] });
}
export const CSMMAKIMA_NAMES = ["マキマ", "まきま", "Makima"];
export function csmMakimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "支配の悪魔", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 580, atk: 40, spd: 32, form: "humanoid", species: "csmmakima", skin: "#ffe0d0", hair: "#c94f4f", primary: "#ffffff", secondary: "#1a1a22", accent: "#f4a92f", s1: ["バン！", 260, "psycho"], d1: "指鉄砲の合図で見えない力が敵1体を遠距離から撃ち抜く。30%の確率で相手を恐怖状態にする。", s2: ["契約の力", 140, "dark"], d2: "契約した悪魔たちの力を借り、敵全体を遠距離から押し潰す。20%の確率で相手を封印状態にする。", ab: ["支配の悪魔", "自分の攻撃が命中したとき、25%の確率で相手のこうげきを1段階低下させる。"] });
}
export const CSMAKI_NAMES = ["早川アキ", "アキ", "はやかわあき", "Aki Hayakawa"];
export function csmAkiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "復讐に生きる公安デビルハンター", classId: "swordsman", elementId: "brave", subElementId: "dark", hp: 520, atk: 36, spd: 34, form: "humanoid", species: "csmaki", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["狐の悪魔「コン」", 220, "brave"], d1: "狐の悪魔の頭を召喚し、敵1体を遠距離から噛み砕く。30%の確率で相手をすくみ状態にする。", s2: ["呪いの釘", 180, "dark"], d2: "呪いの悪魔の釘で敵1体を近距離から刺す。40%の確率で相手を呪い状態にする。", ab: ["未来の悪魔", "攻撃を受けたとき、20%の確率で未来を見切り、攻撃した相手のすばやさを1段階低下させる。"] });
}
export const CSMPOWER_NAMES = ["パワー", "ぱわー", "Power (Chainsaw Man)"];
export function csmPowerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血の魔人", classId: "monster", elementId: "horror", subElementId: "battle", hp: 540, atk: 37, spd: 33, form: "humanoid", species: "csmpower", skin: "#ffe0d0", hair: "#f2c48d", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["血の槍", 230, "horror"], d1: "自分の血を固めた槍を敵1体に遠距離から投げつける。30%の確率で相手を毒状態にする。", s2: ["ブラッドハンマー", 160, "battle"], d2: "血のハンマーを振り回し、敵全体を近距離から殴りつける。20%の確率で相手を混乱状態にする。", ab: ["血の魔人", "出血状態の相手に攻撃が命中したとき、自分のHPを最大HPの1/16回復する。"] });
}
export const CSMHIMENO_NAMES = ["姫野", "ひめの", "Himeno"];
export function csmHimenoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴーストの悪魔と契約した先輩", classId: "hero", elementId: "faker", subElementId: "dark", hp: 470, atk: 34, spd: 36, form: "humanoid", species: "csmhimeno", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#3ecf8a", s1: ["ゴーストの右手", 210, "faker"], d1: "ゴーストの悪魔の見えない右手で敵1体を遠距離から掴み潰す。30%の確率で相手を幻状態にする。", s2: ["先輩のタバコ", 110, "dark"], d2: "タバコの煙を敵全体に遠距離から吹きかける。25%の確率で相手を混乱状態にする。", ab: ["ゴーストの悪魔", "攻撃を受けたとき、20%の確率でゴーストの手が攻撃した相手を幻状態にする。"] });
}
export const CSMKOBENI_NAMES = ["東山コベニ", "コベニ", "こべに", "Kobeni Higashiyama", "Kobeni"];
export function csmKobeniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "契約悪魔は秘密", classId: "assassin", elementId: "faker", subElementId: "brave", hp: 450, atk: 33, spd: 42, form: "humanoid", species: "csmkobeni", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["包丁の舞", 200, "faker"], d1: "泣きながら包丁を振り回し、敵1体を近距離から切りつける。30%の確率で相手をすくみ状態にする。", s2: ["車で轢く！", 170, "battle"], d2: "車を暴走させて敵全体に遠距離から突っ込む。20%の確率で相手をすくみ状態にするが、自分のすばやさが1段階低下する。", ab: ["生存本能", "自分のHPが半分以下になったとき、すばやさが2段階アップする。バトル中1回のみ。"] });
}
export const CSMKISHIBE_NAMES = ["岸辺", "きしべ", "Kishibe"];
export function csmKishibeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強のデビルハンター", classId: "hero", elementId: "battle", subElementId: "dark", hp: 550, atk: 39, spd: 35, form: "humanoid", species: "csmkishibe", skin: "#f2c79b", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#8a6a4a", s1: ["酔拳・一閃", 250, "battle"], d1: "酔ったような動きからナイフで敵1体を近距離から斬る。20%の確率で相手をすくみ状態にする。", s2: ["契約悪魔の総攻撃", 150, "dark"], d2: "契約した悪魔たちを一斉にけしかけ、敵全体を遠距離から襲わせる。20%の確率で相手を恐怖状態にする。", ab: ["最強の師匠", "すばやさ段階が自分より高い相手に攻撃が命中したとき、その相手のすばやさを1段階低下させる。変身後・合体後・メガシンカした相手へのダメージが2倍になる（オルギア・覚醒には効かない）。"] });
}
export const CSMREZE_NAMES = ["レゼ", "れぜ", "Reze"];
export function csmRezeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆弾の悪魔", classId: "monster", elementId: "flame", subElementId: "dark", hp: 540, atk: 38, spd: 38, form: "humanoid", species: "csmreze", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#1a1a22", secondary: "#ffffff", accent: "#f4532a", s1: ["爆弾パンチ", 240, "flame"], d1: "爆発する拳で敵1体を近距離から殴る。30%の確率で相手をやけど状態にする。", s2: ["爆発の雨", 140, "flame"], d2: "爆発を敵全体に遠距離から降らせる。20%の確率で相手をやけど状態にする。", ab: ["爆弾の悪魔", "やけど状態の相手に攻撃が命中したとき、爆発で追加の40ダメージを与える。"] });
}
export const CSMASA_NAMES = ["三鷹アサ", "アサ", "みたかあさ", "Asa Mitaka", "戦争の悪魔"];
export function csmAsaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦争の悪魔と同居する少女", classId: "hero", elementId: "dark", subElementId: "brave", hp: 500, atk: 35, spd: 34, form: "humanoid", species: "csmasa", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["脊髄剣", 230, "dark"], d1: "武器化した脊髄の剣で敵1体を近距離から斬る。30%の確率で相手のこうげきを1段階低下させる。", s2: ["制服の剣・投擲", 190, "brave"], d2: "武器化した制服の剣を敵1体に遠距離から投げつける。20%の確率で相手をすくみ状態にする。", ab: ["戦争の悪魔ヨル", "自分のHPが半分以下のとき、攻撃が命中するたび追加のダメージを与える（与えたダメージの15%）。"] });
}
// チェンソーマン batch 2 (auto queue batch 1, 2026-12-11):
// 黒瀬ユウタロウ / 天童ミチコ / 円 / 伏 / 三船フミコ /
// 飢餓の悪魔 / 死の悪魔 / 火の悪魔 / 落下の悪魔 /
// 闇の悪魔 / 永遠の悪魔 / 銃の悪魔 / 地獄の悪魔 /
// 罰の悪魔 / 呪いの悪魔 / 未来の悪魔 / 幽霊の悪魔 /
// 狐の悪魔 / サンタクロース / 田中脊髄剣. Fixed SP cards
// with generated full-card dot art (species csm* in sprite.tsx
// FULL_CARD_ART); HP pinned exact in FINAL_HP_PIN. 円 and 伏
// keep qualified canonical names; their readings まどか / ふし
// collide with 鹿目まどか / フシ, so collisions.ts floats the
// work choice. 飢餓の悪魔 is the true Fami; 死の悪魔 is the
// sister who borrowed her name (シーちゃん). Battle riders
// live in battle.tsx csmOnHit + STATUS_ON_HIT; ranged /
// all-target marks and cooldowns live in game.ts.
export const CSMKUROSE_NAMES = ["黒瀬ユウタロウ", "黒瀬", "くろせゆうたろう", "クロセユウタロウ", "くろせ", "Yutaro Kurose"];
export function csmKuroseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "京都支部の罰の契約者", classId: "hero", elementId: "brave", subElementId: "dark", hp: 480, atk: 34, spd: 32, form: "humanoid", species: "csmkurose", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#7a5af5", s1: ["罰の鉄槌", 205, "dark"], d1: "罰の悪魔の鉄槌で敵1体を近距離から打ち据える。30%の確率で相手をすくみ状態にする。", s2: ["京都式援護射撃", 125, "metal"], d2: "援護射撃で敵全体を遠距離から牽制する。20%の確率で相手を混乱状態にする。", ab: ["罰の報い", "攻撃を受けたとき、25%の確率で攻撃した相手のこうげきを1段階低下させる。"] });
}
export const CSMTENDO_NAMES = ["天童ミチコ", "天童", "てんどうみちこ", "テンドウミチコ", "てんどう", "Michiko Tendo"];
export function csmTendoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "京都支部の長身ハンター", classId: "hero", elementId: "battle", subElementId: "dark", hp: 515, atk: 36, spd: 29, form: "humanoid", species: "csmtendo", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#7a5af5", s1: ["罰の圧殺", 245, "dark"], d1: "罰の悪魔の重圧で敵1体を遠距離から押し潰す。30%の確率で相手を恐怖状態にする。", s2: ["歴戦の蹴撃", 160, "battle"], d2: "歴戦の蹴りで敵全体を近距離から薙ぎ払う。20%の確率で相手をすくみ状態にする。", ab: ["歴戦の傷", "近距離攻撃を受けたとき、25%の確率で攻撃した相手のすばやさを1段階低下させる。"] });
}
export const CSMMADOKA_NAMES = ["円（チェンソーマン）", "円", "チェンソーマンの円", "まどか（チェンソーマン）", "マドカ（チェンソーマン）"];
export function csmMadokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "甘いもの好きの生存者", classId: "hero", elementId: "normal", subElementId: "brave", hp: 455, atk: 31, spd: 33, form: "humanoid", species: "csmmadoka", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["眼鏡越しの狙撃", 190, "metal"], d1: "眼鏡越しに狙いを定め、敵1体を遠距離から撃つ。25%の確率で相手をすくみ状態にする。", s2: ["生存者の一撃", 150, "brave"], d2: "生き残った者の意地で敵1体を近距離から殴る。自分のHPが半分以下のとき、追加ダメージを与える。", ab: ["甘味補給", "自分のHPが半分以下になったとき、甘いものを食べて最大HPの1/6を回復する。バトル中1回のみ。"] });
}
export const CSMFUSHI_NAMES = ["伏（チェンソーマン）", "伏", "チェンソーマンの伏", "ふし（チェンソーマン）", "フシ（チェンソーマン）"];
export function csmFushiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "IQ134の知性派", classId: "hero", elementId: "psycho", subElementId: "brave", hp: 445, atk: 30, spd: 34, form: "humanoid", species: "csmfushi", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["知略の布石", 175, "psycho"], d1: "先の先を読んだ布石で敵1体を遠距離から追い詰める。30%の確率で相手のすばやさを1段階低下させる。", s2: ["丁寧な一撃", 210, "brave"], d2: "丁寧な物腰のまま敵1体を近距離から正確に打つ。20%の確率で相手を混乱状態にする。", ab: ["先読み", "攻撃を受けたとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const CSMFUMIKO_NAMES = ["三船フミコ", "フミコ", "みふねふみこ", "ミフネフミコ", "ふみこ", "Fumiko Mifune"];
export function csmFumikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勝ちそうな方につく女", classId: "hero", elementId: "faker", subElementId: "creepy", hp: 470, atk: 32, spd: 38, form: "humanoid", species: "csmfumiko", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["バットスイング", 185, "battle"], d1: "バットを思い切り振り、敵1体を近距離から殴る。25%の確率で相手をすくみ状態にする。", s2: ["フミコ増殖", 120, "faker"], d2: "もう一人のフミコたちが敵全体を遠距離から翻弄する。25%の確率で相手を混乱状態にする。", ab: ["もう一人のフミコ", "自分のHPが半分以下になったとき、別のフミコと入れ替わり最大HPの1/8を回復し、すばやさが1段階アップする。バトル中1回のみ。"] });
}
export const CSMFAMINE_NAMES = ["飢餓の悪魔", "キガ", "キガちゃん", "きがのあくま", "キガノアクマ", "きが", "きがちゃん", "Famine Devil", "Fami"];
export function csmFamineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "本物のキガちゃん", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 460, atk: 28, spd: 30, form: "humanoid", species: "csmfamine", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#26355e", secondary: "#ffffff", accent: "#3ecf8a", s1: ["生を吸う", 170, "dark"], d1: "相手の生を吸い取り、敵1体を近距離から弱らせる。与えたダメージの30%だけ自分のHPを回復する。", s2: ["泣きながら石投げ", 95, "earth"], d2: "泣きながら石を投げ、敵全体を遠距離から攻撃する。20%の確率で相手をすくみ状態にする。", ab: ["飢えの再生", "攻撃を受けたとき、20%の確率で周囲の生を吸って最大HPの1/16を回復する。"] });
}
export const CSMDEATH_NAMES = ["死の悪魔", "シーちゃん", "しーちゃん", "しのあくま", "シノアクマ", "Death Devil", "Shii"];
export function csmDeathCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四騎士の長姉", classId: "monster", elementId: "dark", subElementId: "horror", hp: 590, atk: 40, spd: 31, form: "humanoid", species: "csmdeath", skin: "#ffe0d0", hair: "#c9a0a8", primary: "#26355e", secondary: "#ffffff", accent: "#1a1a22", s1: ["死への招待", 260, "dark"], d1: "死そのものの招待で敵1体を遠距離から追い詰める。30%の確率で相手を恐怖状態にする。", s2: ["人形使役", 145, "horror"], d2: "使役する悪魔の人形たちが敵全体を遠距離から襲う。20%の確率で相手を封印状態にする。", ab: ["死を司る者", "HPが半分以下の相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
export const CSMFIRE_NAMES = ["火の悪魔", "ひのあくま", "ヒノアクマ", "Fire Devil", "正義の悪魔"];
export function csmFireCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義を騙る炎", classId: "monster", elementId: "flame", subElementId: "dark", hp: 540, atk: 37, spd: 27, form: "humanoid", species: "csmfire", skin: "#f2c79b", hair: "#f4532a", primary: "#3a2a1a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["正義の炎", 225, "flame"], d1: "正義を騙る炎で敵1体を遠距離から焼く。30%の確率で相手をやけど状態にする。", s2: ["燃え広がる契約", 135, "flame"], d2: "契約の炎が燃え広がり、敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["燃え広がる火", "攻撃が命中したとき、15%の確率で自分のこうげきが1段階アップする。"] });
}
export const CSMFALLING_NAMES = ["落下の悪魔", "らっかのあくま", "ラッカノアクマ", "Falling Devil"];
export function csmFallingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の料理人", classId: "monster", elementId: "dark", subElementId: "psycho", hp: 575, atk: 39, spd: 33, form: "humanoid", species: "csmfalling", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#23232e", accent: "#7cc7ff", s1: ["心を落とす前菜", 215, "psycho"], d1: "つらい記憶を掘り起こし、敵1体の心を遠距離から落とす。35%の確率で相手を混乱状態にする。", s2: ["空へ落とす重力", 150, "dark"], d2: "重力を反転させ、敵全体を空へ遠距離から落とす。20%の確率で相手を恐怖状態にする。", ab: ["落下の概念", "自分のすばやさ段階が相手より高いとき、攻撃が命中するたび追加ダメージを与える。"] });
}
export const CSMDARKNESS_NAMES = ["闇の悪魔", "やみのあくま", "ヤミノアクマ", "Darkness Devil"];
export function csmDarknessCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "根源的恐怖の超越者", classId: "monster", elementId: "dark", subElementId: "horror", hp: 585, atk: 40, spd: 28, form: "humanoid", species: "csmdarkness", skin: "#8a7a6a", hair: "#1a1a22", primary: "#1a1a22", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["闇の腕切り", 255, "dark"], d1: "触れることなく敵1体の腕を遠距離から切り裂く。25%の確率で相手を毒状態にする。", s2: ["鈴の剣", 185, "metal"], d2: "鈴の付いた剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", ab: ["闇の中の再生", "攻撃を受けたとき、闇の中で傷を癒し最大HPの1/20を回復する。"] });
}
export const CSMETERNITY_NAMES = ["永遠の悪魔", "えいえんのあくま", "エイエンノアクマ", "Eternity Devil"];
export function csmEternityCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "8時18分の監獄", classId: "monster", elementId: "psycho", subElementId: "horror", hp: 530, atk: 33, spd: 22, form: "beast", species: "csmeternity", skin: "#c9b48a", hair: "#8a7a4a", primary: "#a89878", secondary: "#5d4037", accent: "#d92b3a", s1: ["終わらない廊下", 180, "psycho"], d1: "終わらない廊下に敵全体を遠距離から閉じ込める。25%の確率で相手を幻状態にする。", s2: ["肉の波", 220, "horror"], d2: "融合した腕と頭の肉の波で敵1体を近距離から押し潰す。25%の確率で相手を恐怖状態にする。", ab: ["時間停止の胃袋", "自分のHPが半分以下になったとき、敵全体のすばやさを1段階低下させる。バトル中1回のみ。"] });
}
export const CSMGUN_NAMES = ["銃の悪魔", "じゅうのあくま", "ジュウノアクマ", "Gun Devil"];
export function csmGunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "13年前の災厄", classId: "monster", elementId: "metal", subElementId: "dark", hp: 580, atk: 40, spd: 26, form: "humanoid", species: "csmgun", skin: "#c0c8d4", hair: "#3a3f4a", primary: "#3a3f4a", secondary: "#1a1a22", accent: "#d92b3a", s1: ["条件射撃", 270, "metal"], d1: "条件に合った敵1体を遮蔽物越しに遠距離から狙い撃つ。20%の確率で相手をすくみ状態にする。", s2: ["弾幕の雨", 140, "metal"], d2: "無数の銃火器で敵全体を遠距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["狙撃条件", "すばやさ段階が上がっている相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
export const CSMHELL_NAMES = ["地獄の悪魔", "じごくのあくま", "ジゴクノアクマ", "Hell Devil"];
export function csmHellCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄へ落とす巨手", classId: "monster", elementId: "flame", subElementId: "dark", hp: 565, atk: 38, spd: 24, form: "beast", species: "csmhell", skin: "#8a4a2a", hair: "#f4532a", primary: "#5d2a1a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["地獄の巨手", 240, "dark"], d1: "空から現れた巨手で敵1体を遠距離から地獄へ落とす。30%の確率で相手を恐怖状態にする。", s2: ["炎の人馬突進", 175, "flame"], d2: "炎をまとった人馬の姿で敵全体に近距離から突進する。20%の確率で相手をやけど状態にする。", ab: ["地獄の門", "恐怖状態の相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
export const CSMPUNISHMENT_NAMES = ["罰の悪魔", "ばつのあくま", "バツノアクマ", "Punishment Devil"];
export function csmPunishmentCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "罪への鉄槌", classId: "monster", elementId: "dark", subElementId: "brave", hp: 550, atk: 37, spd: 25, form: "humanoid", species: "csmpunishment", skin: "#d8b25a", hair: "#8a6a2a", primary: "#d8b25a", secondary: "#5d4037", accent: "#d92b3a", s1: ["罰の執行", 235, "brave"], d1: "罪への罰として敵1体を近距離から処刑する。30%の確率で相手のこうげきを1段階低下させる。", s2: ["武器の雨", 145, "metal"], d2: "無数の武器を敵全体に遠距離から降らせる。20%の確率で相手をすくみ状態にする。", ab: ["罪の重さ", "こうげき段階が上がっている相手から攻撃を受けたとき、その相手のこうげきを1段階低下させる。"] });
}
export const CSMCURSE_NAMES = ["呪いの悪魔", "カース", "のろいのあくま", "ノロイノアクマ", "かーす", "Curse Devil"];
export function csmCurseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "釘打ちの呪殺者", classId: "monster", elementId: "horror", subElementId: "dark", hp: 520, atk: 35, spd: 27, form: "humanoid", species: "csmcurse", skin: "#e8e2d0", hair: "#e8e2d0", primary: "#3a3f4a", secondary: "#1a1a22", accent: "#d92b3a", s1: ["釘打ちの儀", 200, "dark"], d1: "釘を打ち込み、敵1体を近距離から呪う。40%の確率で相手を呪い状態にする。", s2: ["暗闇の唇", 130, "dark"], d2: "暗闇に浮かぶ唇が敵全体を遠距離から呪いの言葉で襲う。25%の確率で相手を幻状態にする。", ab: ["呪いの代償", "呪い状態の相手に攻撃が命中したとき、追加の35ダメージを与える。"] });
}
export const CSMFUTURE_NAMES = ["未来の悪魔", "みらいのあくま", "ミライノアクマ", "Future Devil", "未来最高"];
export function csmFutureCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来最高！", classId: "monster", elementId: "leaf", subElementId: "psycho", hp: 500, atk: 31, spd: 36, form: "humanoid", species: "csmfuture", skin: "#8a6a4a", hair: "#2e7d32", primary: "#5d4037", secondary: "#2e7d32", accent: "#f4c92f", s1: ["未来視の枝撃", 185, "leaf"], d1: "未来を見切った枝の一撃で敵1体を近距離から打つ。30%の確率で自分のすばやさが1段階アップする。", s2: ["最悪の死に方", 215, "psycho"], d2: "最悪の未来を見せつけ、敵1体を遠距離から追い詰める。25%の確率で相手を恐怖状態にする。", ab: ["未来最高！", "攻撃を受けたとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const CSMGHOST_NAMES = ["幽霊の悪魔", "ゆうれいのあくま", "ユウレイノアクマ", "Ghost Devil"];
export function csmGhostCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不可視の右手", classId: "monster", elementId: "faker", subElementId: "horror", hp: 505, atk: 34, spd: 30, form: "humanoid", species: "csmghost", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f2a0b5", secondary: "#ffffff", accent: "#3ecf8a", s1: ["見えない腕", 220, "faker"], d1: "不可視の腕で敵1体を遠距離から掴み潰す。30%の確率で相手を幻状態にする。", s2: ["花の腕乱舞", 145, "horror"], d2: "花の咲く無数の腕で敵全体を近距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["恐怖を探知", "幻状態の相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
export const CSMFOX_NAMES = ["狐の悪魔", "きつねのあくま", "キツネノアクマ", "Fox Devil"];
export function csmFoxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コン！", classId: "monster", elementId: "brave", subElementId: "earth", hp: 525, atk: 36, spd: 34, form: "beast", species: "csmfox", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["狐の頭・コン！", 230, "brave"], d1: "巨大な狐の頭を召喚し、敵1体を遠距離から噛み砕く。30%の確率で相手をすくみ状態にする。", s2: ["狐の爪撃", 175, "earth"], d2: "巨大な爪で敵1体を近距離から切り裂く。25%の確率で相手を毒状態にする。", ab: ["面食い", "近距離攻撃を受けたとき、20%の確率で攻撃した相手に30ダメージの反撃をする。"] });
}
export const CSMSANTA_NAMES = ["サンタクロース", "さんたくろーす", "サンタ", "さんた", "Santa Claus"];
export function csmSantaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人形使いの師匠", classId: "mage", elementId: "faker", subElementId: "dark", hp: 545, atk: 36, spd: 32, form: "humanoid", species: "csmsanta", skin: "#ffe0d0", hair: "#26355e", primary: "#e8862a", secondary: "#23232e", accent: "#3ecf8a", s1: ["人形化の接触", 210, "faker"], d1: "触れた敵1体を近距離から人形に変えかける。25%の確率で相手を封印状態にする。", s2: ["人形の群れ", 150, "dark"], d2: "世界中の人形の群れで敵全体を遠距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["世界中の人形", "自分のHPが半分以下になったとき、別の人形へ移り最大HPの1/6を回復し、こうげきが1段階アップする。バトル中1回のみ。"] });
}
export const CSMTANAKA_NAMES = ["田中脊髄剣", "たなかせきずいけん", "タナカセキズイケン", "田中先生", "Tanaka Spinal Cord Sword"];
export function csmTanakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武器化した担任", classId: "monster", elementId: "metal", subElementId: "horror", hp: 440, atk: 33, spd: 35, form: "humanoid", species: "csmtanaka", skin: "#ffe0d0", hair: "#1a1a22", primary: "#e8e2d0", secondary: "#ffffff", accent: "#d92b3a", s1: ["脊髄剣・一閃", 225, "metal"], d1: "脊柱の刃で敵1体を近距離から斬り抜ける。25%の確率で相手を毒状態にする。", s2: ["ギッ！アガガガ！", 135, "horror"], d2: "断末魔のような叫びで敵全体を近距離から驚かせる。25%の確率で相手を混乱状態にする。", ab: ["罪悪感の重さ", "混乱状態の相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
// ペルソナ5 + 七つの大罪 batch (auto queue batch 2,
// 2026-12-11): 岩井宗久 / 御船千早 / 東郷一二三 /
// 織田信也 / 吉田寅之助 / マダラメ・アザゼル・
// イチリュウサイ / カネシロ・バエル・ジュンヤ /
// オクムラ・マモン・クニカズ / シドウ・サマエル・
// マサヨシ / パレスの主・カモシダ / 金城の手下 /
// シャドウ冴 / シャドウ明智 / メリオダス /
// エリザベス（七つの大罪）/ ホーク. 武見妙 / 川上貞代 /
// 大宅一子 / 三島由輝 already exist (SMT3_DEFS) and only
// gained furigana aliases. Fixed SP cards with generated
// full-card dot art (species p5* / sds* in sprite.tsx
// FULL_CARD_ART); HP pinned exact in FINAL_HP_PIN.
// エリザベス keeps a qualified canonical name; the bare
// name floats the work choice in collisions.ts. Battle
// riders live in battle.tsx p5sdsOnHit + STATUS_ON_HIT;
// ranged / all-target marks and cooldowns live in game.ts.
export const P5IWAI_NAMES = ["岩井宗久", "岩井", "いわいむねひさ", "イワイムネヒサ", "いわい", "Munehisa Iwai"];
export function p5IwaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中央街の武器商人", classId: "hero", elementId: "metal", subElementId: "dark", hp: 505, atk: 35, spd: 30, form: "humanoid", species: "p5iwai", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#23232e", accent: "#f4c92f", s1: ["カスタムガン射撃", 215, "metal"], d1: "カスタムしたモデルガンで敵1体を遠距離から撃つ。25%の確率で相手をすくみ状態にする。", s2: ["刑死者の援護", 130, "metal"], d2: "援護射撃で敵全体を遠距離から牽制する。20%の確率で相手を混乱状態にする。", ab: ["裏社会の目利き", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const P5CHIHAYA_NAMES = ["御船千早", "みふねちはや", "ミフネチハヤ", "Chihaya Mifune"];
export function p5ChihayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "運命を見通す占い師", classId: "mage", elementId: "psycho", subElementId: "light", hp: 455, atk: 30, spd: 33, form: "humanoid", species: "p5chihaya", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#26355e", secondary: "#ffffff", accent: "#7a5af5", s1: ["運命のタロット", 185, "psycho"], d1: "運命のタロットで敵1体を遠距離から占い、惑わせる。30%の確率で相手を幻状態にする。", s2: ["星読みの警告", 140, "psycho"], d2: "星読みの警告で敵全体を遠距離から翻弄する。25%の確率で相手のすばやさを1段階低下させる。", ab: ["運命の改変", "自分のHPが半分以下になったとき、最大HPの1/6を回復し、すばやさが1段階アップする。バトル中1回のみ。"] });
}
export const P5HIFUMI_NAMES = ["東郷一二三", "とうごうひふみ", "トウゴウヒフミ", "Hifumi Togo"];
export function p5HifumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "棋界のヴィーナス", classId: "hero", elementId: "psycho", subElementId: "battle", hp: 470, atk: 32, spd: 36, form: "humanoid", species: "p5hifumi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["王手飛車取り", 205, "psycho"], d1: "王手飛車取りの読みで敵1体を遠距離から追い詰める。30%の確率で相手を封印状態にする。", s2: ["駒の乱舞", 145, "battle"], d2: "将棋の駒を乱舞させ、敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["先手の読み", "自分のすばやさ段階が相手より高いとき、攻撃が命中するたび追加ダメージを与える。"] });
}
export const P5SHINYA_NAMES = ["織田信也", "信也", "おだしんや", "オダシンヤ", "しんや", "Shinya Oda"];
export function p5ShinyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲーセンの帝王", classId: "hero", elementId: "metal", subElementId: "brave", hp: 445, atk: 31, spd: 38, form: "humanoid", species: "p5shinya", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["ヘッドショット", 225, "metal"], d1: "帝王の腕前で敵1体の頭を遠距離から狙い撃つ。25%の確率で相手をすくみ状態にする。", s2: ["乱射モード", 135, "metal"], d2: "乱射モードで敵全体を遠距離から撃ちまくる。20%の確率で相手を混乱状態にする。", ab: ["帝王の集中", "攻撃が命中したとき、15%の確率で自分のこうげきが1段階アップする。"] });
}
export const P5YOSHIDA_NAMES = ["吉田寅之助", "吉田", "よしだとらのすけ", "ヨシダトラノスケ", "よしだ", "Toranosuke Yoshida"];
export function p5YoshidaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "街頭演説の太陽", classId: "hero", elementId: "light", subElementId: "brave", hp: 490, atk: 33, spd: 28, form: "humanoid", species: "p5yoshida", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#2e7d32", s1: ["渾身の演説", 175, "light"], d1: "渾身の街頭演説で敵全体を遠距離から圧倒する。25%の確率で相手を混乱状態にする。", s2: ["太陽の鉄拳", 210, "brave"], d2: "太陽のような熱い拳で敵1体を近距離から殴る。20%の確率で相手のこうげきを1段階低下させる。", ab: ["よい社会を", "自分のHPが半分以下になったとき、味方全体のこうげきが1段階アップする。バトル中1回のみ。"] });
}
export const P5MADARAME_NAMES = ["マダラメ・アザゼル・イチリュウサイ", "マダラメ", "斑目一流斎", "まだらめ・あざぜる・いちりゅうさい", "マダラメ・アザゼル・イチリュウサイ（ペルソナ5）", "Ichiryusai Madarame"];
export function p5MadarameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虚飾の画家", classId: "monster", elementId: "dark", subElementId: "faker", hp: 560, atk: 38, spd: 24, form: "golem", species: "p5madarame", skin: "#d8b25a", hair: "#d8b25a", primary: "#d8b25a", secondary: "#5d4037", accent: "#7cc7ff", s1: ["贋作の目", 190, "dark"], d1: "額縁の目が敵1体を遠距離から見据え、惑わせる。35%の確率で相手を幻状態にする。", s2: ["黄金の額縁乱舞", 150, "faker"], d2: "黄金の額縁たちが敵全体を近距離から襲う。20%の確率で相手を恐怖状態にする。", ab: ["虚飾の再生", "攻撃を受けたとき、20%の確率で最大HPの1/12を回復する。"] });
}
export const P5KANESHIRO_NAMES = ["カネシロ・バエル・ジュンヤ", "シャドウ金城", "金城潤矢", "かねしろ・ばえる・じゅんや", "しゃどうきんじょう", "Junya Kaneshiro"];
export function p5KaneshiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴食の銀行家", classId: "monster", elementId: "dark", subElementId: "creepy", hp: 555, atk: 37, spd: 27, form: "humanoid", species: "p5kaneshiro", skin: "#b48ae0", hair: "#1a1a22", primary: "#c0c8d4", secondary: "#ffffff", accent: "#7a5af5", s1: ["守護神ピギィトロン", 240, "metal"], d1: "守護神の豚型ロボで敵1体を近距離から押し潰す。25%の確率で相手をすくみ状態にする。", s2: ["金の雨", 145, "dark"], d2: "金の雨を敵全体に遠距離から降らせる。20%の確率で相手を恐怖状態にする。", ab: ["暴食の吸収", "攻撃が命中したとき、与えたダメージの15%だけ自分のHPを回復する。"] });
}
export const P5OKUMURA_NAMES = ["オクムラ・マモン・クニカズ", "シャドウ奥村", "奥村邦和（シャドウ）", "おくむら・まもん・くにかず", "しゃどうおくむら", "Kunikazu Okumura Shadow"];
export function p5OkumuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "強欲の宇宙社長", classId: "monster", elementId: "dark", subElementId: "metal", hp: 565, atk: 38, spd: 25, form: "humanoid", species: "p5okumura", skin: "#7cc7c0", hair: "#1a1a22", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["社員ロボ総攻撃", 155, "metal"], d1: "社員ロボたちに敵全体を遠距離から総攻撃させる。20%の確率で相手を麻痺状態にする。", s2: ["ビッグバン・オーダー", 250, "dark"], d2: "ビッグバン・オーダーで敵1体を遠距離から爆破する。20%の確率で相手を恐怖状態にする。", ab: ["過労の号令", "自分のHPが半分以下になったとき、敵全体のすばやさを1段階低下させる。バトル中1回のみ。"] });
}
export const P5SHIDO_NAMES = ["シドウ・サマエル・マサヨシ", "シャドウ獅童", "獅童正義", "しどう・さまえる・まさよし", "しゃどうしどう", "Masayoshi Shido"];
export function p5ShidoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傲慢の獅子", classId: "monster", elementId: "dark", subElementId: "battle", hp: 585, atk: 40, spd: 29, form: "humanoid", species: "p5shido", skin: "#d94f3a", hair: "#1a1a22", primary: "#23232e", secondary: "#d8b25a", accent: "#d92b3a", s1: ["傲慢の咆哮", 180, "battle"], d1: "傲慢の咆哮で敵全体を近距離から威圧する。25%の確率で相手を恐怖状態にする。", s2: ["傲慢の拳", 260, "dark"], d2: "傲慢の拳で敵1体を近距離から打ち倒す。25%の確率で相手のこうげきを1段階低下させる。", ab: ["傲慢の支配", "HPが半分以下の相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
export const P5PALACEKAMOSHIDA_NAMES = ["パレスの主・カモシダ", "カモシダ・アズミデススグル", "シャドウ鴨志田", "ぱれすのあるじ・かもしだ", "かもしだ・あずみですすぐる", "しゃどうかもしだ", "Shadow Kamoshida"];
export function p5PalaceKamoshidaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "色欲の城主", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 550, atk: 39, spd: 23, form: "humanoid", species: "p5palacekamoshida", skin: "#f2a0b5", hair: "#1a1a22", primary: "#d8b25a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["王の剣戟", 235, "battle"], d1: "王の剣で敵1体を近距離から斬りつける。25%の確率で相手を毒状態にする。", s2: ["ワインの雨", 140, "dark"], d2: "ワインの雨を敵全体に遠距離から降らせる。20%の確率で相手を興奮状態にする。", ab: ["色欲の王", "興奮状態の相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
export const P5HENCHMAN_NAMES = ["金城の手下", "きんじょうのてした", "キンジョウノテシタ", "金城組の手下", "Kaneshiro Henchman"];
export function p5HenchmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀行パレスの用心棒", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 460, atk: 34, spd: 31, form: "humanoid", species: "p5henchman", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d8b25a", s1: ["金属バット", 200, "battle"], d1: "金属バットで敵1体を近距離から殴りつける。30%の確率で相手をすくみ状態にする。", s2: ["上納金の脅し", 125, "dark"], d2: "上納金の脅しで敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["上納金の意地", "自分のHPが半分以下になったとき、こうげきが1段階アップする。バトル中1回のみ。"] });
}
export const P5SHADOWSAE_NAMES = ["シャドウ冴", "サエ・リヴァイアサン・ニイジマ", "しゃどうさえ", "シャドウサエ", "さえ・りゔぁいあさん・にいじま", "Shadow Sae"];
export function p5ShadowSaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "嫉妬のカジノ女王", classId: "monster", elementId: "dark", subElementId: "metal", hp: 575, atk: 39, spd: 32, form: "humanoid", species: "p5shadowsae", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#d92b3a", accent: "#d8b25a", s1: ["ルーレット・ショット", 230, "metal"], d1: "ルーレット・ショットで敵1体を遠距離から撃つ。25%の確率で相手を封印状態にする。", s2: ["リヴァイアサンの剣", 165, "dark"], d2: "巨大な剣で敵全体を近距離から薙ぎ払う。20%の確率で相手を毒状態にする。", ab: ["不正ルーレット", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const P5SHADOWAKECHI_NAMES = ["シャドウ明智", "明智吾郎（シャドウ）", "しゃどうあけち", "シャドウアケチ", "Shadow Akechi"];
export function p5ShadowAkechiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "仮面の探偵王子", classId: "monster", elementId: "light", subElementId: "dark", hp: 570, atk: 40, spd: 37, form: "humanoid", species: "p5shadowakechi", skin: "#ffe0d0", hair: "#c9a06a", primary: "#ffffff", secondary: "#d92b3a", accent: "#d8b25a", s1: ["ロキの剣", 255, "light"], d1: "ロキの剣で敵1体を近距離から斬り裂く。20%の確率で相手を封印状態にする。", s2: ["メギドの光", 150, "dark"], d2: "メギドの光で敵全体を遠距離から焼き払う。20%の確率で相手を恐怖状態にする。", ab: ["狂気の仮面", "自分のHPが半分以下になったとき、こうげきとすばやさが1段階ずつアップする。バトル中1回のみ。"] });
}
export const SDSMELIODAS_NAMES = ["メリオダス", "めりおだす", "団長（七つの大罪）", "Meliodas"];
export function sdsMeliodasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "憤怒の罪", classId: "hero", elementId: "dark", subElementId: "brave", hp: 590, atk: 40, spd: 39, form: "humanoid", species: "sdsmeliodas", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#3ecf8a", s1: ["全反撃（フルカウンター）", 245, "dark"], d1: "全反撃で敵1体を近距離から斬り返す。25%の確率で相手をすくみ状態にする。", s2: ["神千斬り", 160, "brave"], d2: "神千斬りで敵全体を近距離から斬り刻む。20%の確率で相手を毒状態にする。", ab: ["魔神の血", "攻撃を受けたとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SDSELIZABETH_NAMES = ["エリザベス（七つの大罪）", "七つの大罪のエリザベス", "エリザベス・リオネス", "えりざべす（ななつのたいざい）", "Elizabeth Liones"];
export function sdsElizabethCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リオネスの王女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 520, atk: 30, spd: 34, form: "humanoid", species: "sdselizabeth", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#f2a0b5", secondary: "#23232e", accent: "#ffffff", s1: ["女神族の光", 195, "light"], d1: "女神族の光で敵1体を遠距離から浄化する。25%の確率で相手を幻状態にする。", s2: ["女神族の癒し", 150, "light"], d2: "味方全体のHPを回復する。", ab: ["女神の加護", "自分のHPが半分以下になったとき、味方全体のHPを最大HPの1/8回復する。バトル中1回のみ。"] });
}
export const SDSHAWK_NAMES = ["ホーク", "ほーく", "ホーク（七つの大罪）", "七つの大罪のホーク", "Hawk"];
export function sdsHawkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "残飯処理騎士団長", classId: "hero", elementId: "lovely", subElementId: "earth", hp: 450, atk: 28, spd: 35, form: "beast", species: "sdshawk", skin: "#f2a0b5", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#2e7d32", accent: "#d94f70", s1: ["残飯ダッシュ", 180, "earth"], d1: "残飯を求めて突進し、敵1体を近距離から体当たりする。25%の確率で相手をすくみ状態にする。", s2: ["豚の咆哮", 120, "lovely"], d2: "豚の咆哮で敵全体を近距離から驚かせる。25%の確率で相手を混乱状態にする。", ab: ["残飯処理", "自分のHPが半分以下になったとき、残飯を食べて最大HPの1/6を回復する。バトル中1回のみ。"] });
}
// 七つの大罪残り + プラチナエンド先頭 batch (auto queue
// batch 3, 2026-12-11): ディアンヌ / バン（七つの大罪）/
// キング（七つの大罪）/ ゴウセル / マーリン（七つの大罪）/
// エスカノール / エレイン / ゼルドリス / エスタロッサ /
// デリエリ / モンスピート / ガラン（七つの大罪）/
// メラスキュラ / グロキシニア / ドロール / チャンドラー /
// キューザック / 架橋明日 / 花籠咲 / ルベル. Fixed SP
// cards with generated full-card dot art (species sds* /
// pe* in sprite.tsx FULL_CARD_ART; メラスキュラ and
// グロキシニア have no generated art and render the
// procedural sprite); HP pinned exact in FINAL_HP_PIN.
// バン / キング / マーリン / ガラン keep qualified
// canonical names; their bare names and readings collide
// with 山野バン / ワンパンマンのキング / ファインディング・
// ニモのマーリン / シャドウバースのガラン, so
// collisions.ts floats the work choice. Battle riders
// live in battle.tsx sdspeOnHit + STATUS_ON_HIT; ranged /
// all-target marks and cooldowns live in game.ts.
export const SDSDIANE_NAMES = ["ディアンヌ", "でぃあんぬ", "ディアンヌ（七つの大罪）", "Diane"];
export function sdsDianeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "嫉妬の罪", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 575, atk: 39, spd: 27, form: "humanoid", species: "sdsdiane", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#e8862a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["大地の鉄槌", 240, "earth"], d1: "神器ギデオンで敵1体を近距離から叩き潰す。25%の確率で相手をすくみ状態にする。", s2: ["ラッシュロック", 145, "earth"], d2: "岩の塊を敵全体に遠距離から降らせる。20%の確率で相手を混乱状態にする。", ab: ["巨人族の怪力", "自分のHPが半分以下になったとき、こうげきが1段階アップする。バトル中1回のみ。"] });
}
export const SDSBAN_NAMES = ["バン（七つの大罪）", "七つの大罪のバン", "ばん（ななつのたいざい）", "Ban (Seven Deadly Sins)"];
export function sdsBanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "強欲の罪", classId: "hero", elementId: "dark", subElementId: "battle", hp: 560, atk: 38, spd: 38, form: "humanoid", species: "sdsban", skin: "#ffe0d0", hair: "#a8d8ea", primary: "#d92b3a", secondary: "#23232e", accent: "#7a5af5", s1: ["強奪（スナッチ）", 205, "dark"], d1: "強奪で敵1体の力を近距離から奪い取る。30%の確率で相手のこうげきを1段階低下させる。", s2: ["ファントムストライク", 255, "battle"], d2: "三節棍で敵1体を近距離から切り裂く。25%の確率で相手を毒状態にする。", ab: ["不死身の肉体", "攻撃を受けたとき、20%の確率で最大HPの1/12を回復する。"] });
}
export const SDSKING_NAMES = ["キング（七つの大罪）", "七つの大罪のキング", "ハーレクイン", "はーれくいん", "きんぐ（ななつのたいざい）", "King (Seven Deadly Sins)", "Harlequin"];
export function sdsKingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怠惰の罪", classId: "mage", elementId: "wind", subElementId: "leaf", hp: 520, atk: 36, spd: 34, form: "humanoid", species: "sdsking", skin: "#ffe0d0", hair: "#c96a2a", primary: "#26355e", secondary: "#e8862a", accent: "#3ecf8a", s1: ["霊槍シャスティフォル", 230, "wind"], d1: "霊槍シャスティフォルで敵1体を遠距離から貫く。25%の確率で相手を封印状態にする。", s2: ["サンフラワー", 150, "leaf"], d2: "サンフラワーの光線で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["妖精王の翼", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const SDSGOWTHER_NAMES = ["ゴウセル", "ごうせる", "ゴウセル（七つの大罪）", "Gowther"];
export function sdsGowtherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "色欲の罪", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 505, atk: 33, spd: 36, form: "humanoid", species: "sdsgowther", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#ffffff", secondary: "#b48ae0", accent: "#f06292", s1: ["インベイジョン（侵入）", 190, "psycho"], d1: "光の弓で敵1体の心に遠距離から侵入する。35%の確率で相手を幻状態にする。", s2: ["ナイトメア・テラー", 140, "psycho"], d2: "悪夢の記憶で敵全体を遠距離から怯えさせる。25%の確率で相手を恐怖状態にする。", ab: ["人形の心", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const SDSMERLIN_NAMES = ["マーリン（七つの大罪）", "七つの大罪のマーリン", "まーりん（ななつのたいざい）", "Merlin (Seven Deadly Sins)"];
export function sdsMerlinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴食の罪", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 555, atk: 39, spd: 33, form: "humanoid", species: "sdsmerlin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5e2a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["絶対強制解除（アブソリュートキャンセル）", 215, "psycho"], d1: "絶対強制解除で敵1体の魔法を遠距離から解き放つ。30%の確率で相手を封印状態にする。", s2: ["パーフェクトキューブ", 155, "dark"], d2: "パーフェクトキューブの結界で敵全体を遠距離から閉じ込める。20%の確率で相手を混乱状態にする。", ab: ["無限（インフィニティ）", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
// エスカノール固定カード (nda-escanor-spec-v2, 2026-12-18):
// プレイヤー指定仕様 UR・傲慢の罪・ファイア/ブレイブ・
// HP1080・こうげき42・すばやさ36。絵は添付準拠の生成
// ドット絵 embedded-art/sdsecanor-art.webp。
export const SDSESCANOR_NAMES = ["エスカノール", "えすかのーる", "エスカノール（七つの大罪）", "七つの大罪のエスカノール", "傲慢の罪エスカノール", "ライオン・シン", "Escanor"];
export function sdsEscanorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傲慢の罪", classId: "hero", elementId: "flame", subElementId: "brave", hp: 1080, atk: 42, spd: 36, form: "humanoid", species: "sdsecanor", skin: "#f2c79b", hair: "#e8862a", primary: "#2e7d32", secondary: "#d8b25a", accent: "#f47a2a", s1: ["無慈悲な太陽（むじひなたよう）", 270, "flame"], d1: "巨大な太陽を落として敵1体を遠距離から焼く。命中した相手のこうげきを30%の確率で1段階低下させる。", s2: ["チャージ・アンド・ファイア", 140, "flame"], d2: "神斧リッタに魔力を溜めて敵全体に遠距離から放つ。命中した相手に30%の確率でやけどを付与する。", ab: ["太陽（サンシャイン）", "ターンが進むごとに与ダメが10%アップする（最大30%まで）。HP50%以下では被ダメを20%軽減する。"] });
}
export const SDSELAINE_NAMES = ["エレイン", "えれいん", "エレイン（七つの大罪）", "Elaine"];
export function sdsElaineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精の聖女", classId: "priest", elementId: "leaf", subElementId: "light", hp: 470, atk: 30, spd: 37, form: "humanoid", species: "sdselaine", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#3ecf8a", accent: "#7cc7ff", s1: ["妖精の風", 175, "wind"], d1: "妖精の風で敵全体を遠距離から翻弄する。25%の確率で相手を混乱状態にする。", s2: ["妖精の癒しの雫", 150, "light"], d2: "生命の泉の雫で味方1人のHPを回復する。", ab: ["妖精の加護", "自分のHPが半分以下になったとき、味方全体のHPを最大HPの1/8回復する。バトル中1回のみ。"] });
}
export const SDSZELDRIS_NAMES = ["ゼルドリス", "ぜるどりす", "ゼルドリス（七つの大罪）", "Zeldris"];
export function sdsZeldrisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "敬神の戒禁", classId: "hero", elementId: "dark", subElementId: "brave", hp: 580, atk: 40, spd: 37, form: "humanoid", species: "sdszeldris", skin: "#ffe0d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#23232e", accent: "#f06292", s1: ["兇星雲（オミノスネビュラ）", 225, "dark"], d1: "兇星雲の闇で敵1体を遠距離から引き裂く。30%の確率で相手を恐怖状態にする。", s2: ["魔神王の号令", 150, "dark"], d2: "魔神王の号令で敵全体を遠距離から威圧する。25%の確率で相手のこうげきを1段階低下させる。", ab: ["魔神王の代理", "攻撃が命中したとき、15%の確率で自分のこうげきが1段階アップする。"] });
}
export const SDSESTAROSSA_NAMES = ["エスタロッサ", "えすたろっさ", "エスタロッサ（七つの大罪）", "Estarossa"];
export function sdsEstarossaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "慈愛の戒禁", classId: "monster", elementId: "dark", subElementId: "battle", hp: 585, atk: 40, spd: 28, form: "humanoid", species: "sdsestarossa", skin: "#f2c79b", hair: "#e8ecf2", primary: "#5a6b3a", secondary: "#23232e", accent: "#1a1a22", s1: ["慈愛の戒禁", 200, "dark"], d1: "慈愛の戒禁で敵1体を近距離から惑わせる。30%の確率で相手を興奮状態にする。", s2: ["黒炎の斬撃", 245, "dark"], d2: "黒炎を纏った斬撃で敵1体を近距離から切り裂く。20%の確率で相手をやけど状態にする。", ab: ["慈愛", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const SDSDERIERI_NAMES = ["デリエリ", "でりえり", "デリエリ（七つの大罪）", "Derieri"];
export function sdsDerieriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "純潔の戒禁", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 550, atk: 39, spd: 36, form: "humanoid", species: "sdsderieri", skin: "#ffe0d0", hair: "#f6c945", primary: "#23232e", secondary: "#5e2a8a", accent: "#b48ae0", s1: ["連撃星（コンボスター）", 235, "battle"], d1: "連撃星の拳で敵1体を近距離から殴り続ける。25%の確率で相手をすくみ状態にする。", s2: ["暗黒の連打", 155, "dark"], d2: "暗黒の腕で敵全体を近距離から薙ぎ払う。20%の確率で相手を毒状態にする。", ab: ["純潔", "自分のHPが半分以下になったとき、すばやさが1段階アップする。バトル中1回のみ。"] });
}
export const SDSMONSPEET_NAMES = ["モンスピート", "もんすぴーと", "モンスピート（七つの大罪）", "Monspeet"];
export function sdsMonspeetCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "沈黙の戒禁", classId: "mage", elementId: "flame", subElementId: "faker", hp: 540, atk: 37, spd: 35, form: "humanoid", species: "sdsmonspeet", skin: "#ffe0d0", hair: "#8a3a2a", primary: "#ffffff", secondary: "#5e2a8a", accent: "#f47a2a", s1: ["獄炎鳥（ヘルバード）", 220, "flame"], d1: "獄炎鳥の炎で敵1体を遠距離から焼き払う。30%の確率で相手をやけど状態にする。", s2: ["沈黙の炎", 140, "flame"], d2: "沈黙の炎で敵全体を遠距離から包み込む。20%の確率で相手を封印状態にする。", ab: ["沈黙", "攻撃が命中したとき、20%の確率で相手のすばやさを1段階低下させる。"] });
}
export const SDSGALAND_NAMES = ["ガラン（七つの大罪）", "七つの大罪のガラン", "がらん（ななつのたいざい）", "Galand"];
export function sdsGalandCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真実の戒禁", classId: "knight", elementId: "metal", subElementId: "earth", hp: 575, atk: 39, spd: 24, form: "humanoid", species: "sdsgaland", skin: "#3a3f4a", hair: "#23232e", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["真実の戒禁", 210, "metal"], d1: "真実の戒禁で敵1体を近距離から石化させる。25%の確率で相手を石化状態にする。", s2: ["クリティカルオーバー", 260, "earth"], d2: "クリティカルオーバーの一撃で敵1体を近距離から叩き潰す。20%の確率で相手をすくみ状態にする。", ab: ["真実", "攻撃を受けたとき、20%の確率で攻撃した相手のすばやさを1段階低下させる。"] });
}
export const SDSMELASCULA_NAMES = ["メラスキュラ", "めらすきゅら", "メラスキュラ（七つの大罪）", "Melascula"];
export function sdsMelasculaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "信仰の戒禁", classId: "mage", elementId: "dark", subElementId: "horror", hp: 530, atk: 36, spd: 34, form: "humanoid", species: "sdsmelascula", skin: "#ffe0d0", hair: "#c9a0e8", primary: "#ffffff", secondary: "#f2a0b5", accent: "#7a5af5", s1: ["怨反魂の術", 195, "dark"], d1: "怨反魂の術で敵1体の魂を遠距離から引きずり出す。35%の確率で相手を呪い状態にする。", s2: ["魂の捕食", 150, "horror"], d2: "魂の捕食で敵全体の魂を遠距離から喰らう。20%の確率で相手を恐怖状態にする。", ab: ["信仰", "攻撃が命中したとき、与えたダメージの15%だけ自分のHPを回復する。"] });
}
export const SDSGLOXINIA_NAMES = ["グロキシニア", "ぐろきしにあ", "グロキシニア（七つの大罪）", "Gloxinia"];
export function sdsGloxiniaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "安息の戒禁", classId: "mage", elementId: "leaf", subElementId: "wind", hp: 525, atk: 35, spd: 38, form: "humanoid", species: "sdsgloxinia", skin: "#ffe0d0", hair: "#d94f3a", primary: "#2e7d32", secondary: "#f6e3c0", accent: "#f06292", s1: ["霊槍バスキアス", 215, "leaf"], d1: "霊槍バスキアスで敵1体を遠距離から貫く。30%の確率で相手を毒状態にする。", s2: ["死の棘", 145, "leaf"], d2: "死の棘で敵全体を遠距離から刺し貫く。20%の確率で相手を麻痺状態にする。", ab: ["妖精王の安息", "自分のHPが半分以下になったとき、最大HPの1/6を回復する。バトル中1回のみ。"] });
}
export const SDSDROLE_NAMES = ["ドロール", "どろーる", "ドロール（七つの大罪）", "Drole"];
export function sdsDroleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍耐の戒禁", classId: "golem", elementId: "earth", subElementId: "battle", hp: 590, atk: 40, spd: 22, form: "golem", species: "sdsdrole", skin: "#3a9a9a", hair: "#6b4a2a", primary: "#d8b25a", secondary: "#5a6b3a", accent: "#f4c92f", s1: ["ドロールの舞踏", 185, "earth"], d1: "ドロールの舞踏で大地を揺らし、敵全体を近距離から震わせる。20%の確率で相手をすくみ状態にする。", s2: ["重金属の大地", 250, "metal"], d2: "重金属の大地で敵1体を遠距離から押し潰す。25%の確率で相手を麻痺状態にする。", ab: ["忍耐", "攻撃を受けたとき、20%の確率で最大HPの1/12を回復する。"] });
}
export const SDSCHANDLER_NAMES = ["チャンドラー", "ちゃんどらー", "チャンドラー（七つの大罪）", "Chandler"];
export function sdsChandlerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔神の大神官", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 565, atk: 38, spd: 29, form: "humanoid", species: "sdschandler", skin: "#ffe0d0", hair: "#2e7d32", primary: "#f4c92f", secondary: "#ffffff", accent: "#7a5af5", s1: ["隕石の雨（メテオワークス）", 160, "dark"], d1: "隕石の雨で敵全体を遠距離から焼き払う。20%の確率で相手を恐怖状態にする。", s2: ["全回復魔法", 110, "light"], d2: "全回復魔法で味方全体のHPを回復する。", ab: ["大神官の魔術", "自分のHPが半分以下になったとき、敵全体のすばやさを1段階低下させる。バトル中1回のみ。"] });
}
export const SDSCUSACK_NAMES = ["キューザック", "きゅーざっく", "キューザック（七つの大罪）", "Cusack"];
export function sdsCusackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "原初の魔神の欠片", classId: "swordsman", elementId: "battle", subElementId: "dark", hp: 570, atk: 40, spd: 34, form: "humanoid", species: "sdscusack", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#23232e", secondary: "#ffffff", accent: "#b48ae0", s1: ["斬撃の嵐", 155, "battle"], d1: "斬撃の嵐で敵全体を近距離から切り刻む。20%の確率で相手を毒状態にする。", s2: ["原初の斬撃", 255, "dark"], d2: "原初の斬撃で敵1体を近距離から両断する。20%の確率で相手を封印状態にする。", ab: ["原初の欠片", "HPが半分以下の相手に攻撃が命中したとき、追加ダメージを与える。"] });
}
export const PEMIRAI_NAMES = ["架橋明日", "かけはしみらい", "カケハシミライ", "架橋ミライ", "Mirai Kakehashi"];
export function peMiraiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神候補の少年", classId: "hero", elementId: "light", subElementId: "brave", hp: 485, atk: 32, spd: 36, form: "humanoid", species: "pemirai", skin: "#ffe0d0", hair: "#26355e", primary: "#e8e2d0", secondary: "#ffffff", accent: "#d92b3a", s1: ["明日の白の矢", 265, "light"], d1: "白の矢で敵1体を遠距離から射抜く。25%の確率で相手を恐怖状態にする。", s2: ["明日の赤の矢", 170, "lovely"], d2: "赤の矢で敵1体を遠距離から魅了する。40%の確率で相手を興奮状態にする。", ab: ["翼と矢", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const PESAKI_NAMES = ["花籠咲", "はなかごさき", "ハナカゴサキ", "Saki Hanakago"];
export function peSakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神候補の少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 460, atk: 29, spd: 33, form: "humanoid", species: "pesaki", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#e8e2d0", secondary: "#d92b3a", accent: "#f2a0b5", s1: ["咲の赤の矢", 185, "lovely"], d1: "赤の矢で敵1体を遠距離から魅了する。35%の確率で相手を興奮状態にする。", s2: ["咲の癒しの祈り", 110, "light"], d2: "癒しの祈りで味方全体のHPを回復する。", ab: ["贖罪の心", "自分のHPが半分以下になったとき、味方全体のこうげきが1段階アップする。バトル中1回のみ。"] });
}
export const PERUBEL_NAMES = ["ルベル", "るべる", "ルベル（プラチナエンド）", "Rubel", "Revel"];
export function peRubelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "感情の特級天使", classId: "priest", elementId: "light", subElementId: "faker", hp: 515, atk: 34, spd: 38, form: "humanoid", species: "perubel", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#ffffff", secondary: "#d8b25a", accent: "#f06292", s1: ["ルベルの赤の矢", 205, "lovely"], d1: "赤の矢で敵1体を遠距離から操る。30%の確率で相手を混乱状態にする。", s2: ["感情の翼", 140, "light"], d2: "感情の翼の光で敵全体を遠距離から翻弄する。25%の確率で相手を幻状態にする。", ab: ["感情の天使", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}

// プラチナエンド残り + 俺ガイル先頭 batch (auto queue
// batch 4, 2026-12-11): ナッセ / 六階堂七斗 / バレ /
// 生流奏 / メイザ / 底谷一 / バルタ / 中海修滋 /
// 山田美々々 / 結糸向 / ミライ（プラチナエンド）/
// 手毬由理 / 南河水清 / ロドリゲス頓馬 / 神保球場 /
// 米田我工 / ヤゼリ / 比企谷八幡 / 雪ノ下雪乃 /
// 由比ヶ浜結衣. ミライ is 架橋明日's reading, already
// summoned as 架橋明日 in batch 3, so this card is his
// childhood form under a qualified name (the bare name
// collides with 猿飛ミライ; collisions.ts floats the
// work choice). 神保球場 is the stadium where the god
// candidates gathered, fielded as a golem card. Fixed
// SP cards with generated full-card dot art (species
// pe* / og* in sprite.tsx FULL_CARD_ART); HP pinned
// exact in FINAL_HP_PIN. Battle riders live in
// battle.tsx peogOnHit + STATUS_ON_HIT; ranged /
// all-target marks and cooldowns live in game.ts.
export const PENASSE_NAMES = ["ナッセ", "なっせ", "ナッセ（プラチナエンド）", "Nasse"];
export function peNasseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "純真の特級天使", classId: "priest", elementId: "light", subElementId: "lovely", hp: 520, atk: 32, spd: 38, form: "humanoid", species: "penasse", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f2a0b5", accent: "#d92b3a", s1: ["ナッセの白の矢", 240, "light"], d1: "白の矢で敵1体を遠距離から射抜く。25%の確率で相手を恐怖状態にする。", s2: ["ナッセの赤の矢", 150, "lovely"], d2: "赤の矢を敵全体に遠距離から放ち魅了する。30%の確率で相手を興奮状態にする。", ab: ["純真無垢", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const PEMUKAIDO_NAMES = ["六階堂七斗", "むかいどうななと", "ムカイドウナナト", "六階堂", "むかいどう", "Nanato Mukaido"];
export function peMukaidoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "余命わずかな神候補", classId: "hero", elementId: "battle", subElementId: "brave", hp: 500, atk: 34, spd: 30, form: "humanoid", species: "pemukaido", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["六階堂の赤の矢", 200, "lovely"], d1: "赤の矢で敵1体を遠距離から操る。30%の確率で相手を混乱状態にする。", s2: ["自衛隊の銃撃", 145, "metal"], d2: "調達した銃器で敵全体を遠距離から撃つ。20%の確率で相手をすくみ状態にする。", ab: ["家族への執念", "自分のHPが半分以下になったとき、こうげきとすばやさが1段階ずつアップする。バトル中1回のみ。"] });
}
export const PEBARE_NAMES = ["バレ", "ばれ", "バレ（プラチナエンド）", "Baret"];
export function peBareCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "知識の天使", classId: "mage", elementId: "psycho", subElementId: "light", hp: 505, atk: 31, spd: 35, form: "humanoid", species: "pebare", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#d8b25a", accent: "#3ecf8a", s1: ["知識の赤の矢", 190, "psycho"], d1: "知識を込めた赤の矢で敵1体を遠距離から射抜く。30%の確率で相手を封印状態にする。", s2: ["天界の知識", 130, "psycho"], d2: "天界の知識で敵全体を遠距離から翻弄する。25%の確率で相手を混乱状態にする。", ab: ["ひけらかす知識", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const PEURYU_NAMES = ["生流奏", "うりゅうかなで", "ウリュウカナデ", "メトロポリマン", "めとろぽりまん", "Kanade Uryu", "Metropoliman"];
export function peUryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メトロポリマン", classId: "hero", elementId: "dark", subElementId: "brave", hp: 575, atk: 39, spd: 36, form: "humanoid", species: "peuryu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#d92b3a", accent: "#23232e", s1: ["メトロポリマンの白の矢", 265, "dark"], d1: "白の矢で敵1体を遠距離から射抜く。30%の確率で相手を恐怖状態にする。", s2: ["奪った翼の乱舞", 160, "dark"], d2: "奪った翼で敵全体を近距離から薙ぎ払う。20%の確率で相手を毒状態にする。", ab: ["妹を蘇らせる", "自分のHPが半分以下になったとき、こうげきが1段階アップし、最大HPの1/8を回復する。バトル中1回のみ。"] });
}
export const PEMEIZA_NAMES = ["メイザ", "めいざ", "メイザ（プラチナエンド）", "Meyza"];
export function peMeizaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "欲望の特級天使", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 545, atk: 36, spd: 34, form: "humanoid", species: "pemeiza", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#d8b25a", accent: "#f06292", s1: ["欲望の赤の矢", 215, "lovely"], d1: "欲望を煽る赤の矢で敵1体を遠距離から魅了する。35%の確率で相手を興奮状態にする。", s2: ["メイザの白の矢", 250, "light"], d2: "白の矢で敵1体を遠距離から射抜く。25%の確率で相手を封印状態にする。", ab: ["欲望の囁き", "攻撃が命中したとき、15%の確率で自分のこうげきが1段階アップする。"] });
}
export const PESOKOTANI_NAMES = ["底谷一", "そこたにはじめ", "ソコタニハジメ", "底谷", "Hajime Sokotani"];
export function peSokotaniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不幸な神候補", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 470, atk: 33, spd: 29, form: "humanoid", species: "pesokotani", skin: "#ffe0d0", hair: "#2e7d32", primary: "#5e2a8a", secondary: "#e8e2d0", accent: "#f2a0b5", s1: ["底谷の赤の矢", 185, "lovely"], d1: "赤の矢で敵1体を遠距離から操る。30%の確率で相手を混乱状態にする。", s2: ["鏡の迷路", 135, "psycho"], d2: "鏡の迷路に敵全体を近距離から閉じ込める。25%の確率で相手を幻状態にする。", ab: ["整形の自信", "自分のHPが半分以下になったとき、すばやさが1段階アップし、最大HPの1/6を回復する。バトル中1回のみ。"] });
}
export const PEBALTA_NAMES = ["バルタ", "ばるた", "バルタ（プラチナエンド）", "Balta"];
export function peBaltaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "直感の天使", classId: "priest", elementId: "light", subElementId: "psycho", hp: 510, atk: 32, spd: 37, form: "humanoid", species: "pebalta", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#d8b25a", accent: "#7cc7ff", s1: ["直感の赤の矢", 195, "psycho"], d1: "直感の赤の矢で敵1体を遠距離から射抜く。30%の確率で相手を幻状態にする。", s2: ["バルタの翼撃", 150, "wind"], d2: "翼撃で敵全体を近距離から吹き飛ばす。20%の確率で相手をすくみ状態にする。", ab: ["直感の回避", "攻撃を受けたとき、20%の確率で最大HPの1/12を回復する。"] });
}
export const PENAKAUMI_NAMES = ["中海修滋", "なかうみしゅうじ", "ナカウミシュウジ", "中海", "Shuji Nakaumi"];
export function peNakaumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "安楽死を信じる少年", classId: "mage", elementId: "dark", subElementId: "horror", hp: 460, atk: 30, spd: 28, form: "humanoid", species: "penakaumi", skin: "#ffe0d0", hair: "#26355e", primary: "#e8e2d0", secondary: "#23232e", accent: "#d92b3a", s1: ["中海の赤の矢", 175, "dark"], d1: "赤の矢で敵1体を遠距離から射抜く。30%の確率で相手を恐怖状態にする。", s2: ["死への同意", 220, "horror"], d2: "死への同意を迫り、敵1体を近距離から追い詰める。25%の確率で相手を呪い状態にする。", ab: ["生への問い", "自分のHPが半分以下になったとき、敵全体のこうげきが1段階低下する。バトル中1回のみ。"] });
}
export const PEYAMADA_NAMES = ["山田美々々", "やまだみみみ", "ヤマダミミミ", "やまだみみ", "ミスリン", "みすりん", "Mimimi Yamada", "Misurin"];
export function peYamadaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミスリン", classId: "assassin", elementId: "lovely", subElementId: "dark", hp: 455, atk: 34, spd: 36, form: "humanoid", species: "peyamada", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["ミスリンの赤の矢", 210, "lovely"], d1: "借りた赤の矢で敵1体を遠距離から魅了する。30%の確率で相手を興奮状態にする。", s2: ["モデルの殺意", 155, "dark"], d2: "モデルの殺意で敵全体を近距離から襲う。20%の確率で相手を毒状態にする。", ab: ["四次元的天然", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const PEYUITO_NAMES = ["結糸向", "ゆいとすすむ", "ユイトススム", "結糸", "Susumu Yuito"];
export function peYuitoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小学生の神候補", classId: "hero", elementId: "light", subElementId: "brave", hp: 445, atk: 28, spd: 34, form: "humanoid", species: "peyuito", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["結糸の赤の矢", 170, "lovely"], d1: "赤の矢で敵1体を遠距離から操る。30%の確率で相手を混乱状態にする。", s2: ["真実の告発", 125, "light"], d2: "神候補の真実を告発し、敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["子供の正義", "自分のHPが半分以下になったとき、味方全体のこうげきが1段階アップする。バトル中1回のみ。"] });
}
export const PECHILDMIRAI_NAMES = ["ミライ（プラチナエンド）", "プラチナエンドのミライ", "みらい（ぷらちなえんど）", "架橋明日（少年期）", "Mirai (Platinum End)"];
export function peChildMiraiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幸せを願う少年", classId: "hero", elementId: "light", subElementId: "brave", hp: 450, atk: 27, spd: 33, form: "humanoid", species: "pechildmirai", skin: "#ffe0d0", hair: "#26355e", primary: "#e8e2d0", secondary: "#ffffff", accent: "#d92b3a", s1: ["母の言葉", 140, "light"], d1: "母の言葉を思い出し、味方1人のHPを回復する。", s2: ["明日の翼", 180, "wind"], d2: "天使の翼で敵1体を近距離から突き飛ばす。25%の確率で相手をすくみ状態にする。", ab: ["普通の幸せ", "自分のHPが半分以下になったとき、最大HPの1/6を回復する。バトル中1回のみ。"] });
}
export const PETEMARI_NAMES = ["手毬由理", "てまりゆり", "テマリユリ", "手毬", "Yuri Temari"];
export function peTemariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "南の島の神候補", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 465, atk: 31, spd: 35, form: "humanoid", species: "petemari", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#7cc7ff", s1: ["手毬の赤の矢", 190, "lovely"], d1: "赤の矢で敵1体を遠距離から魅了する。35%の確率で相手を興奮状態にする。", s2: ["SNSの拡散", 130, "psycho"], d2: "SNSの拡散で敵全体を遠距離から翻弄する。25%の確率で相手を混乱状態にする。", ab: ["自由な心", "攻撃を受けたとき、20%の確率で最大HPの1/12を回復する。"] });
}
export const PEMINAMIKAWA_NAMES = ["南河水清", "みなみかわみずきよ", "ミナミカワミズキヨ", "南河", "Mizukiyo Minamikawa"];
export function peMinamikawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "奏の友達を自称する少年", classId: "hero", elementId: "normal", subElementId: "brave", hp: 450, atk: 29, spd: 31, form: "humanoid", species: "peminamikawa", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#e8e2d0", secondary: "#ffffff", accent: "#d92b3a", s1: ["友達の説得", 165, "normal"], d1: "友達として説得し、敵1体を近距離から動揺させる。30%の確率で相手を混乱状態にする。", s2: ["水清の赤面", 120, "lovely"], d2: "赤面するほどの想いで敵全体を遠距離から惑わせる。25%の確率で相手を興奮状態にする。", ab: ["普通の代表", "自分のHPが半分以下になったとき、味方全体のHPを最大HPの1/8回復する。バトル中1回のみ。"] });
}
export const PETONMA_NAMES = ["ロドリゲス頓馬", "ろどりげすとんま", "ロドリゲストンマ", "頓馬", "Tonma Rodriguez"];
export function peTonmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "売れない芸人", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 440, atk: 32, spd: 30, form: "humanoid", species: "petonma", skin: "#f2c79b", hair: "#1a1a22", primary: "#5e2a8a", secondary: "#23232e", accent: "#f06292", s1: ["頓馬の赤の矢", 180, "lovely"], d1: "赤の矢で敵1体を遠距離から魅了する。35%の確率で相手を興奮状態にする。", s2: ["滑るギャグ", 115, "faker"], d2: "滑るギャグで敵全体を近距離から凍りつかせる。30%の確率で相手を混乱状態にする。", ab: ["芸人の意地", "自分のHPが半分以下になったとき、こうげきが1段階アップする。バトル中1回のみ。"] });
}
export const PEJINBO_NAMES = ["神保球場", "じんぼきゅうじょう", "ジンボキュウジョウ", "Jinbo Stadium"];
export function peJinboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神候補集結の球場", classId: "golem", elementId: "earth", subElementId: "metal", hp: 580, atk: 35, spd: 18, form: "golem", species: "pejinbo", skin: "#3a9a9a", hair: "#2e7d32", primary: "#2e7d32", secondary: "#5d4037", accent: "#f4c92f", s1: ["球場の歓声", 140, "normal"], d1: "球場の歓声で敵全体を近距離から圧倒する。25%の確率で相手を混乱状態にする。", s2: ["スタジアムの圧", 235, "earth"], d2: "スタジアムの圧で敵1体を近距離から押し潰す。30%の確率で相手をすくみ状態にする。", ab: ["決戦の舞台", "攻撃を受けたとき、20%の確率で攻撃した相手のすばやさが1段階低下する。"] });
}
export const PEYONEDA_NAMES = ["米田我工", "よねだがく", "ヨネダガク", "米田教授", "Gaku Yoneda"];
export function peYonedaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ノーベル賞の教授", classId: "mage", elementId: "psycho", subElementId: "light", hp: 540, atk: 38, spd: 26, form: "humanoid", species: "peyoneda", skin: "#f2c79b", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["米田の白の矢", 255, "light"], d1: "白の矢で敵1体を遠距離から射抜く。30%の確率で相手を封印状態にする。", s2: ["神不在の証明", 165, "psycho"], d2: "神不在の証明で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["物理と文学", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const PEYAZERI_NAMES = ["ヤゼリ", "やぜり", "ヤゼリ（プラチナエンド）", "Yazeli"];
export function peYazeriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真実の天使", classId: "priest", elementId: "light", subElementId: "brave", hp: 515, atk: 34, spd: 32, form: "humanoid", species: "peyazeri", skin: "#e8ecf2", hair: "#ffffff", primary: "#ffffff", secondary: "#d8b25a", accent: "#7a5af5", s1: ["真実の赤の矢", 200, "light"], d1: "真実の赤の矢で敵1体を遠距離から射抜く。30%の確率で相手を幻状態にする。", s2: ["ヤゼリの翼撃", 155, "wind"], d2: "翼撃の風で敵全体を遠距離から吹き飛ばす。20%の確率で相手を恐怖状態にする。", ab: ["真実の目", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const OGHIKIGAYA_NAMES = ["比企谷八幡", "ひきがやはちまん", "ヒキガヤハチマン", "八幡", "はちまん", "Hachiman Hikigaya"];
export function ogHikigayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぼっちの奉仕部員", classId: "hero", elementId: "dark", subElementId: "psycho", hp: 475, atk: 32, spd: 30, form: "humanoid", species: "oghikigaya", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#ffffff", accent: "#7a5af5", s1: ["自爆の解決策", 215, "dark"], d1: "自分を犠牲にする解決策で敵1体を近距離から追い詰める。30%の確率で相手を恐怖状態にする。", s2: ["ぼっちの論破", 145, "psycho"], d2: "ぼっちの論破で敵全体を遠距離から言い負かす。25%の確率で相手を混乱状態にする。", ab: ["ひねくれ者の観察", "攻撃が命中したとき、20%の確率で相手のこうげきが1段階低下する。"] });
}
export const OGYUKINOSHITA_NAMES = ["雪ノ下雪乃", "ゆきのしたゆきの", "ユキノシタユキノ", "雪乃", "ゆきの", "Yukino Yukinoshita"];
export function ogYukinoshitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "奉仕部の部長", classId: "hero", elementId: "ice", subElementId: "brave", hp: 485, atk: 34, spd: 36, form: "humanoid", species: "ogyukinoshita", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["雪ノ下の毒舌", 205, "ice"], d1: "鋭い毒舌で敵1体を遠距離から凍りつかせる。20%の確率で相手を凍結状態にする。", s2: ["正しさの剣", 160, "brave"], d2: "正しさの剣で敵全体を近距離から薙ぎ払う。20%の確率で相手をすくみ状態にする。", ab: ["完璧主義", "攻撃が命中したとき、15%の確率で自分のこうげきが1段階アップする。"] });
}
export const OGYUIGAHAMA_NAMES = ["由比ヶ浜結衣", "ゆいがはまゆい", "ユイガハマユイ", "結衣", "ゆい", "Yui Yuigahama"];
export function ogYuigahamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "奉仕部のムードメーカー", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 470, atk: 30, spd: 34, form: "humanoid", species: "ogyuigahama", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#26355e", secondary: "#e8e2d0", accent: "#d92b3a", s1: ["結衣のクッキー", 150, "lovely"], d1: "手作りクッキーで味方全体のHPを回復する。", s2: ["やっはろー！", 175, "wind"], d2: "元気な挨拶で敵1体を近距離から驚かせる。35%の確率で相手を興奮状態にする。", ab: ["みんなの輪", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
// 俺ガイル残り + 俺物語!! batch (auto queue batch 5,
// 2026-12-11): 一色いろは / 比企谷小町 / 平塚静 /
// 戸塚彩加 / 葉山隼人 / 三浦優美子 / 海老名姫菜 /
// 川崎沙希 / 材木座義輝 / 折本かおり / 城廻めぐり /
// 雪ノ下陽乃 / 鶴見留美 / 相模南 / 川崎大志 /
// 戸部翔 / 剛田猛男 / 大和凜子 / 砂川誠 / 砂川愛.
// 平塚先生 is 平塚静 herself, so it is an alias of her
// card and the batch rolls up to 砂川愛 to reach 20.
// Fixed SP cards with generated full-card dot art
// (species og* / om* in sprite.tsx FULL_CARD_ART); HP
// pinned exact in FINAL_HP_PIN. Battle riders live in
// battle.tsx ogomOnHit + STATUS_ON_HIT; ranged /
// all-target marks and cooldowns live in game.ts.
export const OGISSHIKI_NAMES = ["一色いろは", "いっしきいろは", "イッシキイロハ", "一色", "Iroha Isshiki"];
export function ogIsshikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "あざとい生徒会長", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 465, atk: 31, spd: 37, form: "humanoid", species: "ogisshiki", skin: "#ffe0d0", hair: "#c98a4b", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["先輩、責任取ってください", 190, "lovely"], d1: "あざといお願い攻撃で敵1体を近距離から翻弄する。35%の確率で相手を興奮状態にする。", s2: ["生徒会長の根回し", 135, "faker"], d2: "裏側の根回しで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["あざとさ全開", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const OGKOMACHI_NAMES = ["比企谷小町", "ひきがやこまち", "ヒキガヤコマチ", "小町", "Komachi Hikigaya"];
export function ogKomachiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妹力MAX", classId: "hero", elementId: "lovely", subElementId: "light", hp: 455, atk: 29, spd: 36, form: "humanoid", species: "ogkomachi", skin: "#ffe0d0", hair: "#26355e", primary: "#1f6f6f", secondary: "#ffffff", accent: "#f2a0b5", s1: ["小町的にポイント高い", 175, "lovely"], d1: "妹力全開のアピールで敵1体を近距離から圧倒する。25%の確率で相手のすばやさが1段階低下する。", s2: ["妹の癒しの手料理", 150, "light"], d2: "妹の手料理で味方全体のHPを回復する。", ab: ["兄想いの妹", "自分のHPが半分以下になったとき、味方全体のこうげきが1段階アップする。バトル中1回のみ。"] });
}
export const OGHIRATSUKA_NAMES = ["平塚静", "ひらつかしずか", "ヒラツカシズカ", "平塚先生", "ひらつかせんせい", "ヒラツカセンセイ", "平塚", "Shizuka Hiratsuka"];
export function ogHiratsukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "奉仕部の顧問", classId: "hero", elementId: "battle", subElementId: "brave", hp: 510, atk: 38, spd: 30, form: "humanoid", species: "oghiratsuka", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["平塚先生の拳骨", 230, "battle"], d1: "教師の拳骨で敵1体を近距離から叩きのめす。30%の確率で相手をすくみ状態にする。", s2: ["平塚先生の説教", 150, "brave"], d2: "熱い説教で敵全体を遠距離から震え上がらせる。20%の確率で相手を恐怖状態にする。", ab: ["顧問の貫禄", "自分のHPが半分以下になったとき、こうげきが1段階アップし、最大HPの1/8だけHPを回復する。バトル中1回のみ。"] });
}
export const OGTOTSUKA_NAMES = ["戸塚彩加", "とつかさいか", "トツカサイカ", "戸塚", "彩加", "Saika Totsuka"];
export function ogTotsukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天使なテニス部員", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 450, atk: 28, spd: 42, form: "humanoid", species: "ogtotsuka", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#2e7d32", secondary: "#ffffff", accent: "#7fd8b8", s1: ["彩加のスマッシュ", 185, "wind"], d1: "テニスのスマッシュで敵1体を近距離から打ち抜く。", s2: ["彩加の癒しの応援", 140, "lovely"], d2: "天使の応援で味方1人のHPを回復する。", ab: ["天使の微笑み", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const OGHAYAMA_NAMES = ["葉山隼人", "はやまはやと", "ハヤマハヤト", "葉山", "隼人", "Hayato Hayama"];
export function ogHayamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "みんなの王子様", classId: "hero", elementId: "light", subElementId: "wind", hp: 490, atk: 33, spd: 38, form: "humanoid", species: "oghayama", skin: "#f2c79b", hair: "#f6c945", primary: "#26355e", secondary: "#ffffff", accent: "#d8b25a", s1: ["サッカー部のシュート", 200, "wind"], d1: "鋭いシュートで敵1体を遠距離から撃ち抜く。", s2: ["爽やかスマイル", 145, "light"], d2: "爽やかな笑顔で敵全体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", ab: ["調整役の気配り", "攻撃が命中したとき、15%の確率で相手のすばやさが1段階低下する。"] });
}
export const OGMIURA_NAMES = ["三浦優美子", "みうらゆみこ", "ミウラユミコ", "三浦", "優美子", "Yumiko Miura"];
export function ogMiuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の女王", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 485, atk: 36, spd: 32, form: "humanoid", species: "ogmiura", skin: "#ffe0d0", hair: "#f6d06b", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["女王様のビンタ", 215, "flame"], d1: "女王様のビンタで敵1体を近距離から張り倒す。25%の確率で相手を恐怖状態にする。", s2: ["炎の女王の睨み", 155, "flame"], d2: "燃える睨みで敵全体を遠距離から焼き尽くす。20%の確率で相手をやけど状態にする。", ab: ["優美子のオカン", "自分のHPが半分以下になったとき、こうげきが1段階アップする。バトル中1回のみ。"] });
}
export const OGEBINA_NAMES = ["海老名姫菜", "えびなひな", "エビナヒナ", "海老名", "姫菜", "Hina Ebina"];
export function ogEbinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "腐女子の妄想家", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 460, atk: 30, spd: 33, form: "humanoid", species: "ogebina", skin: "#ffe0d0", hair: "#4a3226", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["妄想の暴走", 195, "psycho"], d1: "暴走する妄想で敵1体を遠距離から惑わせる。30%の確率で相手を混乱状態にする。", s2: ["BL談義", 130, "faker"], d2: "熱いBL談義で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["腐女子の嗅覚", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const OGKAWASAKI_NAMES = ["川崎沙希", "かわさきさき", "カワサキサキ", "沙希", "Saki Kawasaki"];
export function ogKawasakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クールな姉御", classId: "hero", elementId: "ice", subElementId: "dark", hp: 495, atk: 35, spd: 34, form: "humanoid", species: "ogkawasaki", skin: "#ffe0d0", hair: "#7fb8e8", primary: "#26355e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["バイト帰りの蹴り", 220, "ice"], d1: "鋭い蹴りで敵1体を近距離から蹴り飛ばす。15%の確率で相手を凍結状態にする。", s2: ["冷たい視線", 150, "ice"], d2: "冷たい視線で敵全体を遠距離から凍りつかせる。30%の確率で相手のすばやさが1段階低下する。", ab: ["家族を支える姉", "自分のHPが半分以下になったとき、最大HPの1/5だけHPを回復する。バトル中1回のみ。"] });
}
export const OGZAIMOKUZA_NAMES = ["材木座義輝", "ざいもくざよしてる", "ザイモクザヨシテル", "材木座", "義輝", "Yoshiteru Zaimokuza"];
export function ogZaimokuzaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣豪将軍", classId: "hero", elementId: "dark", subElementId: "battle", hp: 520, atk: 34, spd: 24, form: "humanoid", species: "ogzaimokuza", skin: "#f2c79b", hair: "#1f3a2e", primary: "#23232e", secondary: "#ffffff", accent: "#d8b25a", s1: ["剣豪将軍の太刀", 235, "dark"], d1: "剣豪将軍の太刀で敵1体を近距離から斬りつける。20%の確率で相手を毒状態にする。", s2: ["ラノベの原稿投げ", 140, "dark"], d2: "原稿の束を敵全体に遠距離から投げつける。20%の確率で相手を混乱状態にする。", ab: ["中二病の妄想力", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const OGORIMOTO_NAMES = ["折本かおり", "おりもとかおり", "オリモトカオリ", "折本", "Kaori Orimoto"];
export function ogOrimotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "昔の同級生", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 455, atk: 29, spd: 35, form: "humanoid", species: "ogorimoto", skin: "#ffe0d0", hair: "#8a5a34", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["あれ、比企谷？", 180, "normal"], d1: "無自覚な一言で敵1体を遠距離から動揺させる。25%の確率で相手を混乱状態にする。", s2: ["友達の輪", 135, "lovely"], d2: "友達の輪の明るさで敵全体を遠距離から圧倒する。20%の確率で相手を興奮状態にする。", ab: ["天然の無自覚", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const OGSHIROMEGURI_NAMES = ["城廻めぐり", "しろめぐりめぐり", "シロメグリメグリ", "城廻", "めぐり", "Meguri Shiromeguri"];
export function ogShiromeguriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元生徒会長", classId: "hero", elementId: "light", subElementId: "brave", hp: 475, atk: 30, spd: 31, form: "humanoid", species: "ogshiromeguri", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["めぐりの采配", 185, "brave"], d1: "生徒会長の采配で敵1体を遠距離から封じ込める。20%の確率で相手を封印状態にする。", s2: ["めぐりの癒しの声", 145, "light"], d2: "優しい声かけで味方全体のHPを回復する。", ab: ["まとめ役の笑顔", "自分のHPが半分以下になったとき、味方全体のすばやさが1段階アップする。バトル中1回のみ。"] });
}
export const OGHARUNO_NAMES = ["雪ノ下陽乃", "ゆきのしたはるの", "ユキノシタハルノ", "陽乃", "はるの", "Haruno Yukinoshita"];
export function ogHarunoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完璧な姉", classId: "hero", elementId: "dark", subElementId: "ice", hp: 530, atk: 39, spd: 37, form: "humanoid", species: "ogharuno", skin: "#ffe0d0", hair: "#2a1a3a", primary: "#23232e", secondary: "#5e2a8a", accent: "#9a7bff", s1: ["陽乃の微笑みの圧", 240, "dark"], d1: "完璧な微笑みの圧で敵1体を遠距離から追い詰める。30%の確率で相手を恐怖状態にする。", s2: ["雪ノ下家の威光", 165, "ice"], d2: "雪ノ下家の威光で敵全体を遠距離から凍りつかせる。20%の確率で相手を凍結状態にする。", ab: ["仮面の完璧さ", "攻撃が命中したとき、25%の確率で相手のこうげきが1段階低下する。"] });
}
export const OGTSURUMI_NAMES = ["鶴見留美", "つるみるみ", "ツルミルミ", "留美", "るみ", "Rumi Tsurumi"];
export function ogTsurumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "林間学校の少女", classId: "hero", elementId: "water", subElementId: "normal", hp: 440, atk: 26, spd: 34, form: "humanoid", species: "ogtsurumi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#f2a0b5", accent: "#7fb8e8", s1: ["留美の睨み", 165, "water"], d1: "冷たい睨みで敵1体を遠距離から威圧する。20%の確率で相手を恐怖状態にする。", s2: ["一人ぼっちの意地", 190, "normal"], d2: "一人ぼっちの意地で敵1体を近距離から押し返す。20%の確率で相手をすくみ状態にする。", ab: ["孤独に慣れた心", "自分のHPが半分以下になったとき、すばやさが1段階アップし、最大HPの1/8だけHPを回復する。バトル中1回のみ。"] });
}
export const OGSAGAMI_NAMES = ["相模南", "さがみみなみ", "サガミミナミ", "相模", "Minami Sagami"];
export function ogSagamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "文化祭実行委員長", classId: "hero", elementId: "faker", subElementId: "dark", hp: 460, atk: 31, spd: 30, form: "humanoid", species: "ogsagami", skin: "#ffe0d0", hair: "#a83a3a", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["実行委員長の号令", 185, "faker"], d1: "実行委員長の号令で敵全体を遠距離から振り回す。20%の確率で相手を混乱状態にする。", s2: ["相模の泣き落とし", 200, "dark"], d2: "泣き落としで敵1体を近距離から追い詰める。25%の確率で相手を恐怖状態にする。", ab: ["責任転嫁", "攻撃を受けたとき、20%の確率で攻撃した相手のこうげきが1段階低下する。"] });
}
export const OGTAISHI_NAMES = ["川崎大志", "かわさきたいし", "カワサキタイシ", "大志", "たいし", "Taishi Kawasaki"];
export function ogTaishiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "姉思いの弟", classId: "hero", elementId: "battle", subElementId: "wind", hp: 450, atk: 30, spd: 36, form: "humanoid", species: "ogtaishi", skin: "#f2c79b", hair: "#c98a4b", primary: "#ffffff", secondary: "#2a4d9b", accent: "#e8862a", s1: ["大志のタックル", 195, "battle"], d1: "全力のタックルで敵1体を近距離から吹き飛ばす。25%の確率で相手をすくみ状態にする。", s2: ["姉ちゃんへの癒しの応援", 140, "wind"], d2: "姉を想う応援で味方1人のHPを回復する。", ab: ["弟の意地", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const OGTOBE_NAMES = ["戸部翔", "とべかける", "トベカケル", "戸部", "Kakeru Tobe"];
export function ogTobeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ムードメーカー", classId: "hero", elementId: "wind", subElementId: "flame", hp: 470, atk: 32, spd: 39, form: "humanoid", species: "ogtobe", skin: "#f2c79b", hair: "#8a5a34", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["戸部のノリ", 190, "wind"], d1: "陽キャのノリで敵1体を近距離から盛り上げる。30%の確率で相手を興奮状態にする。", s2: ["合コンの盛り上げ", 140, "flame"], d2: "合コンの盛り上げで敵全体を遠距離から翻弄する。25%の確率で相手を混乱状態にする。", ab: ["陽キャの空気", "攻撃が命中したとき、20%の確率で相手を興奮状態にする。"] });
}
export const OMTAKEO_NAMES = ["剛田猛男", "ごうだたけお", "ゴウダタケオ", "猛男", "たけお", "Takeo Gouda"];
export function omTakeoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "純情な巨漢", classId: "hero", elementId: "battle", subElementId: "brave", hp: 580, atk: 40, spd: 22, form: "humanoid", species: "omtakeo", skin: "#f2c79b", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#d8b25a", s1: ["猛男の全力パンチ", 260, "battle"], d1: "巨漢の全力パンチで敵1体を近距離から吹き飛ばす。30%の確率で相手をすくみ状態にする。", s2: ["巨漢の咆哮", 160, "brave"], d2: "巨漢の咆哮で敵全体を近距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["純情な心", "攻撃を受けたとき、20%の確率で攻撃した相手をすくみ状態にする。"] });
}
export const OMRINKO_NAMES = ["大和凜子", "やまとりんこ", "ヤマト" + "リンコ", "凜子", "りんこ", "Rinko Yamato"];
export function omRinkoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天使な彼女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 455, atk: 27, spd: 33, form: "humanoid", species: "omrinko", skin: "#ffe0d0", hair: "#c98a6b", primary: "#26355e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["凜子の癒しのケーキ", 155, "lovely"], d1: "手作りケーキで味方全体のHPを回復する。", s2: ["ときめきの微笑み", 175, "lovely"], d2: "ときめきの微笑みで敵1体を遠距離から魅了する。35%の確率で相手を興奮状態にする。", ab: ["猛男への一途さ", "攻撃が命中したとき、30%の確率で最大HPの1/16だけ自分のHPを回復する。"] });
}
export const OMSUNAGAWA_NAMES = ["砂川誠", "すなかわまこと", "スナカワマコト", "Makoto Sunagawa"];
export function omSunagawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クールな親友", classId: "hero", elementId: "ice", subElementId: "psycho", hp: 480, atk: 32, spd: 35, form: "humanoid", species: "omsunagawa", skin: "#ffe0d0", hair: "#e8a12a", primary: "#ffffff", secondary: "#26355e", accent: "#7fb8e8", s1: ["冷静なツッコミ", 205, "ice"], d1: "冷静なツッコミで敵1体を遠距離から凍りつかせる。20%の確率で相手を凍結状態にする。", s2: ["親友のフォロー", 150, "psycho"], d2: "親友のフォローで敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["女子人気の壁", "攻撃を受けたとき、20%の確率で攻撃した相手のすばやさが1段階低下する。"] });
}
export const OMAI_NAMES = ["砂川愛", "すなかわあい", "スナカワアイ", "愛さん", "砂川の姉", "すなかわのあね", "スナカワノアネ", "Ai Sunagawa"];
export function omAiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猛男を想う姉", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 475, atk: 31, spd: 32, form: "humanoid", species: "omai", skin: "#ffe0d0", hair: "#b84a3a", primary: "#f2e8dc", secondary: "#ffffff", accent: "#d92b3a", s1: ["愛の告白", 210, "lovely"], d1: "真っ直ぐな告白で敵1体を近距離から圧倒する。30%の確率で相手を興奮状態にする。", s2: ["愛さんの大人の余裕", 145, "flame"], d2: "大人の余裕で敵全体を遠距離から幻惑する。20%の確率で相手を幻状態にする。", ab: ["姉の包容力", "自分のHPが半分以下になったとき、味方全体のHPを最大HPの1/8だけ回復する。バトル中1回のみ。"] });
}
// 俺物語!!残り + 僕は友達が少ない batch (auto queue
// batch 6, 2026-12-11): 剛田ゆり子 / 剛田豊 /
// 山崎菜々子 / 栗原オリエ / 天海悠紀華 / 織田隼人 /
// 田中 / 加賀見 / 凜子の父 / 凜子の母 / 猛男の祖父 /
// 猛男の祖母 / 砂川の母 / 砂川の父 / 羽瀬川小鷹 /
// 三日月夜空 / 柏崎星奈 / 楠幸村 / 志熊理科 /
// 羽瀬川小鳩. 菜々子 is 山崎菜々子 herself and
// 砂川の姉 is 砂川愛 (batch 5), so both are aliases
// and the batch rolls up to 志熊理科 / 羽瀬川小鳩 to
// reach 20. Bare 菜々子 collides with 枷場菜々子, so
// it rides the collision registry (collisions.ts)
// instead of the alias list. Fixed SP cards with
// generated full-card dot art (species om* / hg* in
// sprite.tsx FULL_CARD_ART; 楠幸村 / 羽瀬川小鳩 art
// could not be generated, so they render the
// procedural sprite); HP pinned exact in
// FINAL_HP_PIN. Battle riders live in battle.tsx
// ogomOnHit + STATUS_ON_HIT; ranged / all-target
// marks and cooldowns live in game.ts.
export const OMYURIKO_NAMES = ["剛田ゆり子", "ごうだゆりこ", "ゴウダユリコ", "ゆり子", "Yuriko Gouda"];
export function omYurikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "肝っ玉母さん", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 540, atk: 36, spd: 24, form: "humanoid", species: "omyuriko", skin: "#f2c79b", hair: "#2a2018", primary: "#8a5aa8", secondary: "#f2a0b5", accent: "#d92b3a", s1: ["母ちゃんの豪快パンチ", 235, "battle"], d1: "肝っ玉母さんの豪快パンチで敵1体を近距離から吹き飛ばす。30%の確率で相手をすくみ状態にする。", s2: ["剛田家の食卓", 160, "lovely"], d2: "剛田家の豪快な食卓で味方全体のHPを回復する。", ab: ["母の肝っ玉", "自分のHPが半分以下になったとき、こうげきが1段階アップし、最大HPの1/6だけHPを回復する。バトル中1回のみ。"] });
}
export const OMYUTAKA_NAMES = ["剛田豊", "ごうだゆたか", "ゴウダユタカ", "豊", "Yutaka Gouda"];
export function omYutakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豪快な父", classId: "hero", elementId: "battle", subElementId: "brave", hp: 560, atk: 39, spd: 23, form: "humanoid", species: "omyutaka", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#d8b25a", s1: ["豊の男気パンチ", 250, "battle"], d1: "男気あふれるパンチで敵1体を近距離から吹き飛ばす。20%の確率で相手を恐怖状態にする。", s2: ["父の背中", 0, "brave"], d2: "頼もしい父の背中で味方全体のこうげきを1段階アップさせる。", ab: ["父の威厳", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const OMNANAKO_NAMES = ["山崎菜々子", "やまざきななこ", "ヤマザキナナコ", "菜々子（俺物語）", "ななこ（おれものがたり）", "Nanako Yamazaki"];
export function omNanakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "凜子の親友", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 450, atk: 28, spd: 36, form: "humanoid", species: "omnanako", skin: "#ffe0d0", hair: "#4a3226", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["菜々子の応援", 145, "lovely"], d1: "親友の恋を応援する声援で味方1人のHPを回復する。", s2: ["親友のツッコミ", 185, "wind"], d2: "親友ならではの鋭いツッコミで敵1体を遠距離からたじろがせる。25%の確率で相手を混乱状態にする。", ab: ["恋の相談役", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const OMORIE_NAMES = ["栗原オリエ", "くりはらおりえ", "クリハラオリエ", "オリエ", "Orie Kurihara"];
export function omOrieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小泉女学園の生徒", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 445, atk: 27, spd: 38, form: "humanoid", species: "omorie", skin: "#ffe0d0", hair: "#8a5a34", primary: "#26355e", secondary: "#ffffff", accent: "#7fd8b8", s1: ["オリエのダッシュ", 180, "wind"], d1: "元気いっぱいのダッシュで敵1体に近距離からぶつかる。25%の確率で自分のすばやさが1段階アップする。", s2: ["女子トーク", 135, "lovely"], d2: "賑やかな女子トークで敵全体を遠距離から翻弄する。25%の確率で相手を興奮状態にする。", ab: ["明るい笑顔", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const OMYUKIKA_NAMES = ["天海悠紀華", "あまみゆきか", "アマミユキカ", "悠紀華", "ゆきか", "Yukika Amami"];
export function omYukikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂川を想う少女", classId: "hero", elementId: "water", subElementId: "lovely", hp: 460, atk: 29, spd: 32, form: "humanoid", species: "omyukika", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["悠紀華の手紙", 200, "water"], d1: "想いを綴った手紙で敵1体を遠距離から動揺させる。30%の確率で相手を混乱状態にする。", s2: ["勇気の告白", 215, "lovely"], d2: "勇気を振り絞った告白で敵1体を近距離から圧倒する。35%の確率で相手を興奮状態にする。", ab: ["一途な想い", "攻撃が命中したとき、25%の確率で最大HPの1/12だけ自分のHPを回復する。"] });
}
export const OMODA_NAMES = ["織田隼人", "おだはやと", "オダハヤト", "織田", "Hayato Oda"];
export function omOdaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愛に片想いの大学生", classId: "hero", elementId: "flame", subElementId: "battle", hp: 500, atk: 35, spd: 33, form: "humanoid", species: "omoda", skin: "#f2c79b", hair: "#c98a4b", primary: "#3a4a2a", secondary: "#23232e", accent: "#e8862a", s1: ["織田の熱血パンチ", 230, "flame"], d1: "熱血漢の燃えるパンチで敵1体を近距離から殴り飛ばす。20%の確率で相手をやけど状態にする。", s2: ["愛へのアピール", 150, "flame"], d2: "熱いアピールで敵全体を遠距離から圧倒する。30%の確率で相手を興奮状態にする。", ab: ["熱血漢", "自分のHPが半分以下になったとき、こうげきが1段階アップし、最大HPの1/8だけHPを回復する。バトル中1回のみ。"] });
}
export const OMTANAKA_NAMES = ["田中（俺物語）", "たなか（おれものがたり）", "タナカ（オレモノガタリ）", "田中", "たなか", "タナカ"];
export function omTanakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "集英高校の生徒", classId: "hero", elementId: "normal", subElementId: "battle", hp: 470, atk: 31, spd: 34, form: "humanoid", species: "omtanaka", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#2a4d9b", s1: ["田中のタックル", 195, "battle"], d1: "全力のタックルで敵1体を近距離から吹き飛ばす。25%の確率で相手をすくみ状態にする。", s2: ["クラスメイトの声援", 140, "normal"], d2: "クラスメイトの声援で敵全体を遠距離から圧倒する。20%の確率で相手を混乱状態にする。", ab: ["猛男への信頼", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const OMKAGAMI_NAMES = ["加賀見", "かがみ", "カガミ", "Kagami"];
export function omKagamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猛男に惹かれる少女", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 455, atk: 28, spd: 35, form: "humanoid", species: "omkagami", skin: "#ffe0d0", hair: "#2a1a3a", primary: "#26355e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["加賀見の視線", 190, "lovely"], d1: "恋する視線で敵1体を遠距離から魅了する。30%の確率で相手を興奮状態にする。", s2: ["乙女の駆け引き", 140, "faker"], d2: "乙女の駆け引きで敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["乙女心", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const OMRINKODAD_NAMES = ["凜子の父", "りんこのちち", "リンコノチチ", "大和凜子の父", "やまとりんこのちち"];
export function omRinkoDadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "凜子の父", classId: "hero", elementId: "brave", subElementId: "normal", hp: 505, atk: 34, spd: 27, form: "humanoid", species: "omrinkodad", skin: "#f2c79b", hair: "#2a2018", primary: "#5e6a3a", secondary: "#ffffff", accent: "#7fb8e8", s1: ["父の説教", 205, "brave"], d1: "父親の説教で敵1体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", s2: ["家族の食卓", 150, "normal"], d2: "温かい家族の食卓で味方全体のHPを回復する。", ab: ["家族想い", "自分のHPが半分以下になったとき、味方全体のすばやさが1段階アップする。バトル中1回のみ。"] });
}
export const OMRINKOMOM_NAMES = ["凜子の母", "りんこのはは", "リンコノハハ", "大和凜子の母", "やまとりんこのはは"];
export function omRinkoMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "凜子の母", classId: "hero", elementId: "lovely", subElementId: "light", hp: 475, atk: 29, spd: 30, form: "humanoid", species: "omrinkomom", skin: "#ffe0d0", hair: "#c98a6b", primary: "#e8e2d0", secondary: "#7fae5a", accent: "#f2a0b5", s1: ["母の手料理", 155, "light"], d1: "母の手料理で味方全体のHPを回復する。", s2: ["優しい微笑み", 180, "lovely"], d2: "優しい微笑みで敵1体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", ab: ["母の包容力", "攻撃を受けたとき、20%の確率で攻撃した相手のすばやさが1段階低下する。"] });
}
export const OMGRANDPA_NAMES = ["猛男の祖父", "たけおのそふ", "タケオノソフ", "剛田猛男の祖父", "ごうだたけおのそふ"];
export function omGrandpaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猛男の祖父", classId: "hero", elementId: "earth", subElementId: "battle", hp: 530, atk: 37, spd: 20, form: "humanoid", species: "omgrandpa", skin: "#f2c79b", hair: "#e8e2d0", primary: "#2a4d7a", secondary: "#ffffff", accent: "#d8b25a", s1: ["祖父の拳骨", 240, "battle"], d1: "頑固な祖父の拳骨で敵1体を近距離から叩きのめす。30%の確率で相手をすくみ状態にする。", s2: ["昔話", 145, "earth"], d2: "長々と続く昔話で敵全体を遠距離から眠気で惑わせる。25%の確率で相手を混乱状態にする。", ab: ["頑固な爺ちゃん", "自分のHPが半分以下になったとき、最大HPの1/5だけHPを回復する。バトル中1回のみ。"] });
}
export const OMGRANDMA_NAMES = ["猛男の祖母", "たけおのそぼ", "タケオノソボ", "剛田猛男の祖母", "ごうだたけおのそぼ"];
export function omGrandmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猛男の祖母", classId: "hero", elementId: "light", subElementId: "lovely", hp: 465, atk: 27, spd: 26, form: "humanoid", species: "omgrandma", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a5a7a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["祖母の煮物", 160, "light"], d1: "祖母の煮物で味方全体のHPを回復する。", s2: ["昔ながらの知恵", 185, "psycho"], d2: "昔ながらの知恵で敵1体を遠距離から封じ込める。20%の確率で相手を封印状態にする。", ab: ["孫想い", "自分のHPが半分以下になったとき、味方全体のHPを最大HPの1/10だけ回復する。バトル中1回のみ。"] });
}
export const OMSUNAMOM_NAMES = ["砂川の母", "すなかわのはは", "スナカワノハハ", "砂川誠の母", "すなかわまことのはは"];
export function omSunaMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂川の母", classId: "hero", elementId: "ice", subElementId: "lovely", hp: 480, atk: 30, spd: 31, form: "humanoid", species: "omsunamom", skin: "#ffe0d0", hair: "#b84a3a", primary: "#5a7fb8", secondary: "#ffffff", accent: "#7fb8e8", s1: ["砂川家の紅茶", 150, "ice"], d1: "上品な紅茶でもてなし、味方1人のHPを回復する。", s2: ["上品な微笑み", 195, "lovely"], d2: "上品な微笑みで敵1体を遠距離から凍りつかせる。20%の確率で相手を凍結状態にする。", ab: ["上品な佇まい", "攻撃を受けたとき、25%の確率で攻撃した相手のすばやさが1段階低下する。"] });
}
export const OMSUNADAD_NAMES = ["砂川の父", "すなかわのちち", "スナカワノチチ", "砂川誠の父", "すなかわまことのちち"];
export function omSunaDadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂川の父", classId: "hero", elementId: "normal", subElementId: "brave", hp: 510, atk: 35, spd: 28, form: "humanoid", species: "omsunadad", skin: "#f2c79b", hair: "#8a6a4a", primary: "#5e6a3a", secondary: "#ffffff", accent: "#d8b25a", s1: ["父の威圧", 215, "brave"], d1: "静かな威圧で敵1体を近距離から震え上がらせる。30%の確率で相手を恐怖状態にする。", s2: ["砂川家の家訓", 0, "normal"], d2: "砂川家の家訓で味方全体のこうげきを1段階アップさせる。", ab: ["冷静沈着", "攻撃が命中したとき、20%の確率で相手のこうげきが1段階低下する。"] });
}
export const HGKODAKA_NAMES = ["羽瀬川小鷹", "はせがわこだか", "ハセガワコダカ", "小鷹", "こだか", "Kodaka Hasegawa"];
export function hgKodakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "隣人部の苦労人", classId: "hero", elementId: "normal", subElementId: "battle", hp: 495, atk: 34, spd: 36, form: "humanoid", species: "hgkodaka", skin: "#f2c79b", hair: "#e8c96b", primary: "#1f4d2e", secondary: "#ffffff", accent: "#2a4d9b", s1: ["小鷹の右ストレート", 225, "battle"], d1: "不良に見える鋭い右ストレートで敵1体を近距離から殴り飛ばす。25%の確率で相手をすくみ状態にする。", s2: ["料理男子の食卓", 155, "normal"], d2: "家庭的な手料理で味方全体のHPを回復する。", ab: ["面倒見の良さ", "自分のHPが半分以下になったとき、味方全体のHPを最大HPの1/8だけ回復する。バトル中1回のみ。"] });
}
export const HGYOZORA_NAMES = ["三日月夜空", "みかづきよぞら", "ミカヅキヨゾラ", "夜空", "よぞら", "Yozora Mikazuki"];
export function hgYozoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "隣人部の創設者", classId: "hero", elementId: "dark", subElementId: "psycho", hp: 485, atk: 33, spd: 38, form: "humanoid", species: "hgyozora", skin: "#ffe0d0", hair: "#3a2a22", primary: "#1f4d2e", secondary: "#ffffff", accent: "#7a5af5", s1: ["夜空の毒舌", 220, "dark"], d1: "容赦ない毒舌で敵1体を遠距離から追い詰める。30%の確率で相手を恐怖状態にする。", s2: ["残念な部長命令", 150, "psycho"], d2: "残念な部長命令で敵全体を遠距離から振り回す。30%の確率で相手を混乱状態にする。", ab: ["友達作りの計画", "攻撃が命中したとき、25%の確率で相手のすばやさが1段階低下する。"] });
}
export const HGSENA_NAMES = ["柏崎星奈", "かしわざきせな", "カシワザキセナ", "星奈", "せな", "Sena Kashiwazaki"];
export function hgSenaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "隣人部の女王", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 500, atk: 36, spd: 34, form: "humanoid", species: "hgsena", skin: "#ffe0d0", hair: "#f6d06b", primary: "#1f4d2e", secondary: "#ffffff", accent: "#d92b3a", s1: ["星奈のビンタ", 235, "flame"], d1: "女王様のビンタで敵1体を近距離から張り倒す。25%の確率で相手を恐怖状態にする。", s2: ["肉の女王様", 165, "lovely"], d2: "大好物の肉を頬張る女王様の姿で敵全体を遠距離から魅了する。30%の確率で相手を興奮状態にする。", ab: ["女王様気質", "自分のHPが半分以下になったとき、こうげきとすばやさが1段階ずつアップする。バトル中1回のみ。"] });
}
export const HGYUKIMURA_NAMES = ["楠幸村", "くすのきゆきむら", "クスノキユキムラ", "幸村", "ゆきむら", "Yukimura Kusunoki"];
export function hgYukimuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "男の娘メイド", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 460, atk: 29, spd: 40, form: "humanoid", species: "hgyukimura", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["幸村のメイド給仕", 150, "lovely"], d1: "健気なメイド給仕で味方1人のHPを回復する。", s2: ["男前修行", 200, "wind"], d2: "男前になるための修行で敵1体に近距離から挑む。30%の確率で自分のすばやさが1段階アップする。", ab: ["健気な奉仕", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const HGRICA_NAMES = ["志熊理科", "しぐまりか", "シグマリカ", "理科", "りか", "Rika Shiguma"];
export function hgRicaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才発明家", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 475, atk: 32, spd: 35, form: "humanoid", species: "hgrica", skin: "#ffe0d0", hair: "#8a5a34", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["理科の発明品", 230, "thunder"], d1: "天才の発明品で敵1体を遠距離から感電させる。30%の確率で相手をまひ状態にする。", s2: ["腐女子の実験", 155, "psycho"], d2: "暴走する実験と妄想で敵全体を遠距離から幻惑する。30%の確率で相手を幻状態にする。", ab: ["天才の閃き", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const HGKOBATO_NAMES = ["羽瀬川小鳩", "はせがわこばと", "ハセガワコバト", "小鳩", "こばと", "Kobato Hasegawa"];
export function hgKobatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吸血鬼を自称する妹", classId: "hero", elementId: "dark", subElementId: "lovely", hp: 450, atk: 30, spd: 37, form: "humanoid", species: "hgkobato", skin: "#ffe0d0", hair: "#f6d06b", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["レイシス・ヴィ・フェリシティ・煌", 240, "dark"], d1: "吸血鬼を自称する妹の必殺技で敵1体を近距離から襲う。30%の確率で相手を恐怖状態にする。", s2: ["闇の眷属ごっこ", 145, "dark"], d2: "闇の眷属ごっこで敵全体を遠距離から幻惑する。35%の確率で相手を幻状態にする。", ab: ["邪気眼の妹", "攻撃を受けたとき、25%の確率で攻撃した相手を幻状態にする。"] });
}
